import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  deleteUser,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  runTransaction,
  getDocFromServer,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export interface AuthUserSummary {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
  nickname: string;
}

export interface HeroAllocMap {
  hp: number;
  atk: number;
  def: number;
  spd: number;
}

export interface HeroProgressEntry {
  level: number;
  exp: number;
  alloc: HeroAllocMap;
}

export interface CloudSavePayload {
  selectedHero: 'helaine' | 'ban';
  heroConfirmedV6: boolean;
  heroLevel: number;
  heroExp: number;
  heroAlloc: HeroAllocMap;
  heroProgress: {
    helaine: HeroProgressEntry;
    ban: HeroProgressEntry;
  };
  bestScore: number;
  gold: number;
  unlockedPets: Record<string, { level: number; exp: number; count: number; alloc: HeroAllocMap }>;
  eggCharge: number;
  eggTotalHatched: number;
  lang: 'en' | 'tr' | 'de' | 'fr';
  pvpTeam: string[];
  pvpTeamDef: string[];
  foods: { berry: number; steak: number; elixir: number };
  maxLevelCleared: number;
  pvpTickets: number;
  seasonId: string;
  seasonXp: number;
}

const RESERVED_NICKNAMES = new Set(['BAN', 'HELAINE']);
const NICKNAME_REGEX = /^[A-Z0-9]{3,15}$/;

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

function clampInt(val: unknown, min: number, max: number, fallback = 0): number {
  const n = Math.floor(Number(val));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.slice(0, maxLen);
}

function sanitizeAlloc(raw: unknown): HeroAllocMap {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  return {
    hp: clampInt(src.hp, 0, 40, 0),
    atk: clampInt(src.atk, 0, 40, 0),
    def: clampInt(src.def, 0, 40, 0),
    spd: clampInt(src.spd, 0, 40, 0),
  };
}

function sanitizeHeroEntry(raw: unknown): HeroProgressEntry {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  return {
    level: clampInt(src.level, 1, 100, 1),
    exp: clampInt(src.exp, 0, 10000000, 0),
    alloc: sanitizeAlloc(src.alloc),
  };
}

function sanitizeSavePayload(raw: Partial<CloudSavePayload>): CloudSavePayload {
  const hero: 'helaine' | 'ban' = raw.selectedHero === 'ban' ? 'ban' : 'helaine';
  const langRaw = raw.lang;
  const lang: 'en' | 'tr' | 'de' | 'fr' =
    langRaw === 'tr' || langRaw === 'de' || langRaw === 'fr' ? langRaw : 'en';

  const cleanPets: Record<string, { level: number; exp: number; count: number; alloc: HeroAllocMap }> = {};
  if (raw.unlockedPets && typeof raw.unlockedPets === 'object') {
    const entries = Object.entries(raw.unlockedPets).slice(0, 10);
    for (const [k, v] of entries) {
      if (typeof k !== 'string' || k.length > 32 || !v || typeof v !== 'object') continue;
      const pv = v as unknown as Record<string, unknown>;
      cleanPets[k] = {
        level: clampInt(pv.level, 1, 50, 1),
        exp: clampInt(pv.exp, 0, 10000000, 0),
        count: clampInt(pv.count, 1, 100000, 1),
        alloc: sanitizeAlloc(pv.alloc),
      };
    }
  }

  const sanitizeTeam = (arr: unknown): string[] => {
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((id): id is string => typeof id === 'string' && id.length > 0 && id.length <= 32)
      .slice(0, 3);
  };

  const foodsRaw = raw.foods && typeof raw.foods === 'object' ? (raw.foods as unknown as Record<string, unknown>) : {};
  const hpRaw = raw.heroProgress && typeof raw.heroProgress === 'object'
    ? (raw.heroProgress as unknown as Record<string, unknown>)
    : {};

  return {
    selectedHero: hero,
    heroConfirmedV6: Boolean(raw.heroConfirmedV6),
    heroLevel: clampInt(raw.heroLevel, 1, 100, 1),
    heroExp: clampInt(raw.heroExp, 0, 10000000, 0),
    heroAlloc: sanitizeAlloc(raw.heroAlloc),
    heroProgress: {
      helaine: sanitizeHeroEntry(hpRaw.helaine),
      ban: sanitizeHeroEntry(hpRaw.ban),
    },
    bestScore: clampInt(raw.bestScore, 0, 100000000, 0),
    gold: clampInt(raw.gold, 0, 100000000, 0),
    unlockedPets: cleanPets,
    eggCharge: clampInt(raw.eggCharge, 0, 1000, 0),
    eggTotalHatched: clampInt(raw.eggTotalHatched, 0, 100000, 0),
    lang,
    pvpTeam: sanitizeTeam(raw.pvpTeam),
    pvpTeamDef: sanitizeTeam(raw.pvpTeamDef),
    foods: {
      berry: clampInt(foodsRaw.berry, 0, 100000, 1),
      steak: clampInt(foodsRaw.steak, 0, 100000, 0),
      elixir: clampInt(foodsRaw.elixir, 0, 100000, 0),
    },
    maxLevelCleared: clampInt(raw.maxLevelCleared, 0, 10000, 0),
    pvpTickets: clampInt(raw.pvpTickets, 0, 1000, 5),
    seasonId: clampStr(raw.seasonId, 32, ''),
    seasonXp: clampInt(raw.seasonXp, 0, 1000000, 0),
  };
}

function validateNicknameFormat(raw: string): { ok: boolean; normalized: string; reason: 'empty' | 'chars' | 'length' | 'reserved' | null } {
  if (!raw || raw.length === 0) {
    return { ok: false, normalized: '', reason: 'empty' };
  }
  const upper = raw.toUpperCase();
  if (/[^A-Z0-9]/.test(upper)) {
    return { ok: false, normalized: upper, reason: 'chars' };
  }
  if (upper.length < 3 || upper.length > 15) {
    return { ok: false, normalized: upper, reason: 'length' };
  }
  if (RESERVED_NICKNAMES.has(upper)) {
    return { ok: false, normalized: upper, reason: 'reserved' };
  }
  if (!NICKNAME_REGEX.test(upper)) {
    return { ok: false, normalized: upper, reason: 'chars' };
  }
  return { ok: true, normalized: upper, reason: null };
}

function toSummary(user: User | null, nickname = ''): AuthUserSummary | null {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || (user.email ? user.email.split('@')[0] : 'Guardian'),
    photoURL: user.photoURL || '',
    emailVerified: Boolean(user.emailVerified),
    nickname,
  };
}

let isAuthReady = false;
let currentUserSummary: AuthUserSummary | null = null;
const authListeners = new Set<(user: AuthUserSummary | null, ready: boolean) => void>();
const knownCreatedAtProfile = new Map<string, Timestamp>();
const knownCreatedAtSave = new Map<string, Timestamp>();
const knownNicknames = new Map<string, string>();
let saveTimer: number | null = null;
let pendingSavePayload: Partial<CloudSavePayload> | null = null;
let pendingSaveUid: string | null = null;

function notifyAuthListeners(): void {
  authListeners.forEach((cb) => {
    try {
      cb(currentUserSummary, isAuthReady);
    } catch (err) {
      console.error('Auth listener error:', err);
    }
  });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    currentUserSummary = null;
    isAuthReady = true;
    notifyAuthListeners();
    return;
  }
  let nick = knownNicknames.get(user.uid) || '';
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const d = snap.data();
      if (d?.createdAt instanceof Timestamp) knownCreatedAtProfile.set(user.uid, d.createdAt);
      if (typeof d?.nickname === 'string') {
        nick = d.nickname;
        knownNicknames.set(user.uid, nick);
      }
    }
  } catch (_) {
    // Profile might not exist yet or user just signed up
  }
  currentUserSummary = toSummary(user, nick);
  isAuthReady = true;
  notifyAuthListeners();
});

async function ensureUserProfile(user: User): Promise<string> {
  const profilePath = `users/${user.uid}`;
  const profileRef = doc(db, 'users', user.uid);
  const email = clampStr(user.email, 254, '');
  const displayName = clampStr(user.displayName || (email ? email.split('@')[0] : 'Guardian'), 100, 'Guardian');
  const photoURL = clampStr(user.photoURL, 512, '');

  try {
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      await setDoc(profileRef, {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        nickname: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const createdSnap = await getDoc(profileRef);
      const createdVal = createdSnap.data()?.createdAt;
      if (createdVal instanceof Timestamp) {
        knownCreatedAtProfile.set(user.uid, createdVal);
      }
      knownNicknames.set(user.uid, '');
      return '';
    } else {
      const existingData = snap.data();
      if (existingData?.createdAt instanceof Timestamp) {
        knownCreatedAtProfile.set(user.uid, existingData.createdAt);
      }
      const existingNick = typeof existingData?.nickname === 'string' ? existingData.nickname : '';
      knownNicknames.set(user.uid, existingNick);
      const needsUpdate =
        existingData?.email !== email ||
        existingData?.displayName !== displayName ||
        existingData?.photoURL !== photoURL;
      if (needsUpdate && existingData?.createdAt) {
        await setDoc(profileRef, {
          uid: user.uid,
          email,
          displayName,
          photoURL,
          nickname: existingNick,
          createdAt: existingData.createdAt,
          updatedAt: serverTimestamp(),
        });
      }
      return existingNick;
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, profilePath);
  }
}

async function checkNicknameAvailable(rawNick: string): Promise<{ available: boolean; reason: string | null }> {
  const v = validateNicknameFormat(rawNick);
  if (!v.ok) {
    return { available: false, reason: v.reason };
  }
  const user = auth.currentUser;
  if (!user) {
    return { available: true, reason: null };
  }
  const path = `nicknames/${v.normalized}`;
  try {
    const snap = await getDoc(doc(db, 'nicknames', v.normalized));
    if (snap.exists()) {
      return { available: false, reason: 'taken' };
    }
    return { available: true, reason: null };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

async function claimNickname(rawNick: string): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('NOT_SIGNED_IN');
  const v = validateNicknameFormat(rawNick);
  if (!v.ok) throw new Error(`INVALID_NICKNAME_${v.reason}`);
  const nick = v.normalized;

  await ensureUserProfile(user);

  const profileRef = doc(db, 'users', user.uid);
  const nickRef = doc(db, 'nicknames', nick);

  try {
    await runTransaction(db, async (tx) => {
      const profileSnap = await tx.get(profileRef);
      if (!profileSnap.exists()) throw new Error('PROFILE_MISSING');
      const pData = profileSnap.data();
      if (typeof pData?.nickname === 'string' && pData.nickname.length >= 3) {
        throw new Error('NICKNAME_ALREADY_SET');
      }
      const nickSnap = await tx.get(nickRef);
      if (nickSnap.exists()) {
        throw new Error('NICKNAME_TAKEN');
      }
      tx.set(nickRef, {
        nickname: nick,
        uid: user.uid,
        createdAt: serverTimestamp(),
      });
      tx.update(profileRef, {
        nickname: nick,
        updatedAt: serverTimestamp(),
      });
    });

    knownNicknames.set(user.uid, nick);
    currentUserSummary = toSummary(user, nick);
    notifyAuthListeners();
    return nick;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg === 'NICKNAME_TAKEN' || msg === 'NICKNAME_ALREADY_SET' || msg === 'PROFILE_MISSING') {
      throw err;
    }
    handleFirestoreError(err, OperationType.WRITE, `nicknames/${nick}`);
  }
}

async function loadCloudSave(uid: string): Promise<CloudSavePayload | null> {
  const user = auth.currentUser;
  if (!user || user.uid !== uid) return null;
  const savePath = `users/${uid}/saves/main`;
  const saveRef = doc(db, 'users', uid, 'saves', 'main');
  try {
    const snap = await getDoc(saveRef);
    if (!snap.exists()) return null;
    const data = snap.data();
    if (data?.createdAt instanceof Timestamp) {
      knownCreatedAtSave.set(uid, data.createdAt);
    }
    return sanitizeSavePayload(data as Partial<CloudSavePayload>);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, savePath);
  }
}

const inFlightSaveByUid = new Map<string, Promise<boolean>>();

async function performWriteCloudSave(uid: string, rawPayload: Partial<CloudSavePayload>): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || user.uid !== uid) return false;
  await ensureUserProfile(user);

  const savePath = `users/${uid}/saves/main`;
  const saveRef = doc(db, 'users', uid, 'saves', 'main');
  const clean = sanitizeSavePayload(rawPayload);

  try {
    let docExists = false;
    let createdAt: Timestamp | null = knownCreatedAtSave.get(uid) || null;
    if (!createdAt) {
      const snap = await getDoc(saveRef);
      if (snap.exists()) {
        docExists = true;
        const existingCreated = snap.data()?.createdAt;
        if (existingCreated instanceof Timestamp) {
          knownCreatedAtSave.set(uid, existingCreated);
          createdAt = existingCreated;
        }
      }
    } else {
      docExists = true;
    }

    if (createdAt) {
      await setDoc(saveRef, {
        uid,
        ...clean,
        createdAt,
        updatedAt: serverTimestamp(),
      });
    } else if (docExists) {
      // Legacy save document missing a valid Timestamp createdAt: update atomically with serverTimestamp
      await setDoc(saveRef, {
        uid,
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const createdSnap = await getDoc(saveRef);
      const val = createdSnap.data()?.createdAt;
      if (val instanceof Timestamp) {
        knownCreatedAtSave.set(uid, val);
      }
    } else {
      await setDoc(saveRef, {
        uid,
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const createdSnap = await getDoc(saveRef);
      const val = createdSnap.data()?.createdAt;
      if (val instanceof Timestamp) {
        knownCreatedAtSave.set(uid, val);
      }
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, savePath);
  }
}

async function writeCloudSaveNow(uid: string, rawPayload: Partial<CloudSavePayload>): Promise<boolean> {
  const prev = inFlightSaveByUid.get(uid) || Promise.resolve(true);
  const next = prev
    .catch(() => true)
    .then(() => performWriteCloudSave(uid, rawPayload));
  inFlightSaveByUid.set(uid, next);
  try {
    return await next;
  } finally {
    if (inFlightSaveByUid.get(uid) === next) {
      inFlightSaveByUid.delete(uid);
    }
  }
}

function scheduleCloudSave(rawPayload: Partial<CloudSavePayload>): void {
  const user = auth.currentUser;
  if (!user) return;
  pendingSaveUid = user.uid;
  pendingSavePayload = rawPayload;
  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
  }
  saveTimer = window.setTimeout(() => {
    saveTimer = null;
    if (pendingSaveUid && pendingSavePayload) {
      const uid = pendingSaveUid;
      const payload = pendingSavePayload;
      pendingSavePayload = null;
      void writeCloudSaveNow(uid, payload).catch((err) => {
        console.warn('Cloud save failed:', err);
      });
    }
  }, 1500);
}

async function flushCloudSave(rawPayload?: Partial<CloudSavePayload>): Promise<boolean> {
  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
  }
  const user = auth.currentUser;
  if (!user) return false;
  const payload = rawPayload || pendingSavePayload;
  pendingSavePayload = null;
  if (!payload) return false;
  return writeCloudSaveNow(user.uid, payload);
}

async function signInWithGoogle(promptSelect = true): Promise<AuthUserSummary> {
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  if (promptSelect) {
    provider.setCustomParameters({ prompt: 'select_account' });
  }
  const cred = await signInWithPopup(auth, provider);
  const nick = await ensureUserProfile(cred.user);
  const summary = toSummary(cred.user, nick);
  if (!summary) {
    throw new Error('Authentication did not return a user.');
  }
  currentUserSummary = summary;
  notifyAuthListeners();
  return summary;
}

async function signUpWithEmail(email: string, password: string): Promise<AuthUserSummary> {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const nick = await ensureUserProfile(cred.user);
  const summary = toSummary(cred.user, nick);
  if (!summary) throw new Error('Account creation failed.');
  currentUserSummary = summary;
  notifyAuthListeners();
  return summary;
}

async function signInWithEmail(email: string, password: string): Promise<AuthUserSummary> {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  const nick = await ensureUserProfile(cred.user);
  const summary = toSummary(cred.user, nick);
  if (!summary) throw new Error('Sign in failed.');
  currentUserSummary = summary;
  notifyAuthListeners();
  return summary;
}

async function resendVerificationEmail(): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('NOT_SIGNED_IN');
  await sendEmailVerification(user);
}

async function sendPasswordReset(email: string, langCode?: string): Promise<void> {
  const clean = email.trim();
  if (!clean) throw new Error('EMPTY_EMAIL');
  const lang = (langCode === 'tr' || langCode === 'de' || langCode === 'fr') ? langCode : 'en';
  auth.languageCode = lang;
  await sendPasswordResetEmail(auth, clean);
}

async function reloadCurrentUser(): Promise<AuthUserSummary | null> {
  const user = auth.currentUser;
  if (!user) return null;
  await user.reload();
  await user.getIdToken(true);
  const nick = await ensureUserProfile(user);
  currentUserSummary = toSummary(user, nick);
  notifyAuthListeners();
  return currentUserSummary;
}

async function signOutUser(): Promise<void> {
  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
  }
  const user = auth.currentUser;
  if (user && pendingSaveUid === user.uid && pendingSavePayload) {
    const payloadToFlush = pendingSavePayload;
    pendingSavePayload = null;
    pendingSaveUid = null;
    try {
      await writeCloudSaveNow(user.uid, payloadToFlush);
    } catch (err) {
      console.warn('Final cloud save flush before sign-out failed:', err);
    }
  } else {
    pendingSavePayload = null;
    pendingSaveUid = null;
  }
  knownCreatedAtProfile.clear();
  knownCreatedAtSave.clear();
  knownNicknames.clear();
  await signOut(auth);
  currentUserSummary = null;
  notifyAuthListeners();
}

async function deleteAccountAndData(): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('NOT_SIGNED_IN');

  // Guard against stale auth sessions before deleting Firestore docs so we don't orphan the Auth user.
  const lastSignInMs = user.metadata?.lastSignInTime ? Date.parse(user.metadata.lastSignInTime) : NaN;
  if (Number.isFinite(lastSignInMs) && Date.now() - lastSignInMs > 4 * 60 * 1000) {
    throw new Error('REQUIRES_RECENT_LOGIN');
  }

  if (saveTimer !== null) {
    window.clearTimeout(saveTimer);
    saveTimer = null;
  }
  pendingSavePayload = null;
  pendingSaveUid = null;

  const uid = user.uid;
  const profileRef = doc(db, 'users', uid);
  const saveRef = doc(db, 'users', uid, 'saves', 'main');

  let nickToDelete = knownNicknames.get(uid) || '';
  try {
    const profileSnap = await getDoc(profileRef);
    if (profileSnap.exists()) {
      const data = profileSnap.data();
      if (typeof data?.nickname === 'string' && data.nickname.length >= 3) {
        nickToDelete = data.nickname;
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}`);
  }

  try {
    const saveSnap = await getDoc(saveRef);
    if (saveSnap.exists()) {
      await deleteDoc(saveRef);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${uid}/saves/main`);
  }

  if (nickToDelete && validateNicknameFormat(nickToDelete).ok) {
    const nickRef = doc(db, 'nicknames', nickToDelete);
    try {
      const nickSnap = await getDoc(nickRef);
      if (nickSnap.exists() && nickSnap.data()?.uid === uid) {
        await deleteDoc(nickRef);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `nicknames/${nickToDelete}`);
    }
  }

  try {
    const profileSnap = await getDoc(profileRef);
    if (profileSnap.exists()) {
      await deleteDoc(profileRef);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${uid}`);
  }

  try {
    await deleteUser(user);
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : '';
    if (code === 'auth/requires-recent-login') {
      throw new Error('REQUIRES_RECENT_LOGIN');
    }
    throw err;
  }

  knownCreatedAtProfile.clear();
  knownCreatedAtSave.clear();
  knownNicknames.clear();
  currentUserSummary = null;
  notifyAuthListeners();
}

const api = {
  isReady: () => isAuthReady,
  getUser: () => currentUserSummary,
  onAuthChange: (cb: (user: AuthUserSummary | null, ready: boolean) => void) => {
    authListeners.add(cb);
    if (isAuthReady) {
      try {
        cb(currentUserSummary, true);
      } catch (err) {
        console.error('Auth initial callback error:', err);
      }
    }
    return () => {
      authListeners.delete(cb);
    };
  },
  validateNicknameFormat,
  checkNicknameAvailable,
  claimNickname,
  signInWithGoogle,
  signUpWithEmail,
  signInWithEmail,
  sendPasswordReset,
  resendVerificationEmail,
  reloadCurrentUser,
  signOutUser,
  deleteAccountAndData,
  loadCloudSave,
  saveCloudSaveNow: writeCloudSaveNow,
  scheduleCloudSave,
  flushCloudSave,
};

declare global {
  interface Window {
    DragonsAuth?: typeof api;
  }
}

window.DragonsAuth = api;
window.dispatchEvent(new CustomEvent('dragons-auth-ready'));
