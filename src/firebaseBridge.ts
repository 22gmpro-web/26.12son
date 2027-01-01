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
  collection,
  query,
  where,
  orderBy,
  limit,
  getDoc,
  getDocs,
  getCountFromServer,
  onSnapshot,
  setDoc,
  updateDoc,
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
  costumeShards?: number;
  costumeShardGiftClaimed?: boolean;
}

export type LeaderboardMode = 'block_record' | 'arena_score';

export interface LiveLeaderboardRow {
  uid: string;
  weekId: string;
  username: string;
  avatarId: string;
  score: number;
  dailyCount?: number;
  dayKey?: string;
}

export interface LiveLeaderboardSnapshot {
  weekId: string;
  mode: LeaderboardMode;
  resetInMs: number;
  entries: LiveLeaderboardRow[];
  myEntry: LiveLeaderboardRow | null;
  myRank: number | null;
  errorCode?: 'no_auth' | 'permission_denied' | 'error';
}

export interface UnclaimedRewardRecord {
  id: string;
  uid: string;
  weekId: string;
  mode: LeaderboardMode;
  rank: number;
  rewards: {
    heart_elixir: number;
    summon: number;
    costume_shards: number;
  };
  claimed: boolean;
}

export interface WeeklyScoreRow {
  uid: string;
  weekId: string;
  nickname: string;
  hero: 'helaine' | 'ban';
  score: number;
}

export interface WeeklyArenaRow {
  uid: string;
  weekId: string;
  nickname: string;
  hero: 'helaine' | 'ban';
  points: number;
  wins: number;
  losses: number;
  dayKey: string;
  dailyCount: number;
}

export interface WeeklyArenaSubmitResult {
  counted: boolean;
  pointsAdded: number;
  totalPoints: number;
  dailyCount: number;
  wins: number;
  losses: number;
  weekId: string;
  reason?: 'no_auth' | 'no_nick' | 'daily_cap' | 'permission_denied' | 'error';
}

export interface WeeklyLeaderboardResult<T> {
  weekId: string;
  resetInMs: number;
  entries: T[];
  myEntry: T | null;
  myRank: number | null;
  errorCode?: 'no_auth' | 'permission_denied' | 'error';
}

const RESERVED_NICKNAMES = new Set(['BAN', 'HELAINE']);
const NICKNAME_REGEX = /^[A-Z0-9]{3,9}$/;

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
    costumeShards: clampInt(raw.costumeShards, 0, 100000, 0),
    costumeShardGiftClaimed: Boolean(raw.costumeShardGiftClaimed),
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
  if (upper.length < 3 || upper.length > 9) {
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
type SaveWriteMode = 'set_full' | 'set_no_shards' | 'update_full' | 'update_no_shards';
let preferredSaveWriteMode: SaveWriteMode = 'set_full';
let legacySaveFallbackWarned = false;

function stripOptionalShardFields(payload: CloudSavePayload): Omit<CloudSavePayload, 'costumeShards' | 'costumeShardGiftClaimed'> {
  const { costumeShards: _cs, costumeShardGiftClaimed: _csg, ...core } = payload;
  void _cs;
  void _csg;
  return core;
}

function isPermissionDeniedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = 'code' in err ? String((err as { code: unknown }).code) : '';
  return code === 'permission-denied';
}

function warnLegacyFallback(mode: SaveWriteMode): void {
  if (legacySaveFallbackWarned) return;
  legacySaveFallbackWarned = true;
  console.warn(
    `Cloud save switched to compatibility mode (${mode}) because deployed firestore.rules rejected the full save schema. Publish firestore.rules in Firebase Console to restore full cloud sync.`
  );
}

async function performWriteCloudSave(uid: string, rawPayload: Partial<CloudSavePayload>): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || user.uid !== uid) return false;
  await ensureUserProfile(user);

  const savePath = `users/${uid}/saves/main`;
  const saveRef = doc(db, 'users', uid, 'saves', 'main');
  const clean = sanitizeSavePayload(rawPayload);
  const core = stripOptionalShardFields(clean);

  const readExistingMeta = async (): Promise<{ exists: boolean; createdAt: Timestamp | null; existingKeys: string[]; createdAtIsTimestamp: boolean; uidMatches: boolean }> => {
    try {
      const snap = await getDoc(saveRef);
      if (!snap.exists()) {
        return { exists: false, createdAt: null, existingKeys: [], createdAtIsTimestamp: false, uidMatches: true };
      }
      const d = snap.data() || {};
      const existingCreated = d.createdAt;
      const isTs = existingCreated instanceof Timestamp;
      if (isTs) {
        knownCreatedAtSave.set(uid, existingCreated);
      }
      return {
        exists: true,
        createdAt: isTs ? existingCreated : null,
        existingKeys: Object.keys(d).sort(),
        createdAtIsTimestamp: isTs,
        uidMatches: !('uid' in d) || d.uid === uid,
      };
    } catch (readErr) {
      handleFirestoreError(readErr, OperationType.GET, savePath);
    }
  };

  let createdAt: Timestamp | null = knownCreatedAtSave.get(uid) || null;
  let usedCachedCreatedAt = Boolean(createdAt);
  let docMeta: { exists: boolean; createdAt: Timestamp | null; existingKeys: string[]; createdAtIsTimestamp: boolean; uidMatches: boolean } | null = null;

  if (!createdAt) {
    docMeta = await readExistingMeta();
    createdAt = docMeta.createdAt;
  }

  const executeMode = async (mode: SaveWriteMode): Promise<void> => {
    const body = mode === 'set_no_shards' || mode === 'update_no_shards' ? core : clean;
    if (mode === 'update_full' || mode === 'update_no_shards') {
      await updateDoc(saveRef, {
        ...body,
        updatedAt: serverTimestamp(),
      });
      return;
    }

    if (createdAt) {
      await setDoc(saveRef, {
        uid,
        ...body,
        createdAt,
        updatedAt: serverTimestamp(),
      });
      return;
    }

    await setDoc(saveRef, {
      uid,
      ...body,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    try {
      const createdSnap = await getDoc(saveRef);
      const val = createdSnap.data()?.createdAt;
      if (val instanceof Timestamp) {
        knownCreatedAtSave.set(uid, val);
      }
    } catch {
      // Non-fatal: the write itself succeeded; next write can re-read createdAt.
    }
  };

  const modesToTry: SaveWriteMode[] = [preferredSaveWriteMode];
  const fallbackOrder: SaveWriteMode[] = ['set_full', 'set_no_shards', 'update_full', 'update_no_shards'];
  for (const m of fallbackOrder) {
    if (!modesToTry.includes(m)) modesToTry.push(m);
  }

  let lastWriteErr: unknown = null;

  for (let i = 0; i < modesToTry.length; i++) {
    const mode = modesToTry[i];
    if ((mode === 'update_full' || mode === 'update_no_shards') && !(docMeta?.exists ?? usedCachedCreatedAt)) {
      continue;
    }
    try {
      await executeMode(mode);
      if (mode !== 'set_full') {
        preferredSaveWriteMode = mode;
        warnLegacyFallback(mode);
      }
      return true;
    } catch (writeErr) {
      lastWriteErr = writeErr;
      if (!isPermissionDeniedError(writeErr)) {
        handleFirestoreError(writeErr, OperationType.WRITE, savePath);
      }

      // If we relied on cached createdAt and got permission-denied, re-read the server doc once before continuing fallbacks.
      if (usedCachedCreatedAt || !docMeta) {
        usedCachedCreatedAt = false;
        knownCreatedAtSave.delete(uid);
        docMeta = await readExistingMeta();
        createdAt = docMeta.createdAt;
        if (docMeta.exists && (mode === 'set_full' || mode === 'set_no_shards')) {
          try {
            await executeMode(mode);
            if (mode !== 'set_full') {
              preferredSaveWriteMode = mode;
              warnLegacyFallback(mode);
            }
            return true;
          } catch (retryErr) {
            lastWriteErr = retryErr;
            if (!isPermissionDeniedError(retryErr)) {
              handleFirestoreError(retryErr, OperationType.WRITE, savePath);
            }
          }
        }
      }
    }
  }

  console.warn('Cloud save rejected by deployed firestore.rules (all non-destructive write modes failed). Publish firestore.rules in Firebase Console.', {
    docExists: docMeta?.exists ?? null,
    uidMatches: docMeta?.uidMatches ?? null,
    createdAtIsTimestamp: docMeta?.createdAtIsTimestamp ?? null,
    existingKeys: docMeta?.existingKeys ?? [],
    heroLevel: clean.heroLevel,
    helaineLevel: clean.heroProgress.helaine.level,
    banLevel: clean.heroProgress.ban.level,
    unlockedPetCount: Object.keys(clean.unlockedPets).length,
    pvpTeamLen: clean.pvpTeam.length,
    pvpTeamDefLen: clean.pvpTeamDef.length,
    seasonIdLen: clean.seasonId.length,
  });
  handleFirestoreError(lastWriteErr, OperationType.WRITE, savePath);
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
  }, 2800);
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
  preferredSaveWriteMode = 'set_full';
  legacySaveFallbackWarned = false;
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
    const scoreSnap = await getDoc(doc(db, 'weeklyLeaderboards', getCurrentWeekId(), 'scores', uid));
    if (scoreSnap.exists()) {
      await deleteDoc(scoreSnap.ref);
    }
  } catch (_) {
    // Non-fatal cleanup
  }
  try {
    const arenaSnap = await getDoc(doc(db, 'weeklyLeaderboards', getCurrentWeekId(), 'arena', uid));
    if (arenaSnap.exists()) {
      await deleteDoc(arenaSnap.ref);
    }
  } catch (_) {
    // Non-fatal cleanup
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

const WEEKLY_ARENA_DAILY_CAP = 10;
const lastSubmittedWeeklyScore = new Map<string, number>();

function getCurrentWeekId(date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getCurrentDayKey(date = new Date()): string {
  // 22:00 TRT (UTC+3) === 19:00 UTC => shift +5h so day key rolls at 22:00 Istanbul time
  const shifted = new Date(date.getTime() + 5 * 3600 * 1000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekResetRemainingMs(date = new Date()): number {
  const utcDay = date.getUTCDay() || 7; // 1=Mon..7=Sun
  const daysUntilNextMon = 8 - utcDay;
  const nextMon = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + daysUntilNextMon, 0, 0, 0, 0);
  return Math.max(0, nextMon - date.getTime());
}

async function submitWeeklyScore(rawScore: number, rawHero?: string): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  const nickname = (knownNicknames.get(user.uid) || currentUserSummary?.nickname || '').trim().toUpperCase();
  if (!validateNicknameFormat(nickname).ok) return false;

  const score = clampInt(rawScore, 0, 100000000, 0);
  if (score <= 0) return false;

  const weekId = getCurrentWeekId();
  const cacheKey = `${weekId}_${user.uid}`;
  const prevCached = lastSubmittedWeeklyScore.get(cacheKey) || 0;
  if (score <= prevCached) return false;

  const hero: 'helaine' | 'ban' = rawHero === 'ban' ? 'ban' : 'helaine';
  const entryPath = `weeklyLeaderboards/${weekId}/scores/${user.uid}`;
  const entryRef = doc(db, 'weeklyLeaderboards', weekId, 'scores', user.uid);

  try {
    await ensureUserProfile(user);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(entryRef);
      if (snap.exists()) {
        const d = snap.data();
        const existingScore = clampInt(d?.score, 0, 100000000, 0);
        if (score <= existingScore) {
          lastSubmittedWeeklyScore.set(cacheKey, existingScore);
          return;
        }
        tx.update(entryRef, {
          score,
          nickname,
          hero,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(entryRef, {
          uid: user.uid,
          weekId,
          nickname,
          hero,
          score,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      lastSubmittedWeeklyScore.set(cacheKey, score);
    });
    return true;
  } catch (err) {
    console.warn('Weekly score submit skipped:', entryPath, err);
    return false;
  }
}

async function recordWeeklyArenaResult(win: boolean, rawHero?: string, rawPoints?: number): Promise<WeeklyArenaSubmitResult> {
  const weekId = getCurrentWeekId();
  const dayKey = getCurrentDayKey();
  const user = auth.currentUser;
  if (!user) {
    return { counted: false, pointsAdded: 0, totalPoints: 0, dailyCount: 0, wins: 0, losses: 0, weekId, reason: 'no_auth' };
  }
  const nickname = (knownNicknames.get(user.uid) || currentUserSummary?.nickname || '').trim().toUpperCase();
  if (!validateNicknameFormat(nickname).ok) {
    return { counted: false, pointsAdded: 0, totalPoints: 0, dailyCount: 0, wins: 0, losses: 0, weekId, reason: 'no_nick' };
  }

  const hero: 'helaine' | 'ban' = rawHero === 'ban' ? 'ban' : 'helaine';
  const entryRef = doc(db, 'weeklyLeaderboards', weekId, 'arena', user.uid);
  const deltaPoints = win ? clampInt(rawPoints, 0, 500, 10) : 0;

  try {
    await ensureUserProfile(user);
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(entryRef);
      if (!snap.exists()) {
        tx.set(entryRef, {
          uid: user.uid,
          weekId,
          nickname,
          hero,
          points: deltaPoints,
          wins: win ? 1 : 0,
          losses: win ? 0 : 1,
          dayKey,
          dailyCount: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return {
          counted: true,
          pointsAdded: deltaPoints,
          totalPoints: deltaPoints,
          dailyCount: 1,
          wins: win ? 1 : 0,
          losses: win ? 0 : 1,
          weekId,
        };
      }

      const d = snap.data();
      const prevDay = typeof d?.dayKey === 'string' ? d.dayKey : '';
      const prevCount = clampInt(d?.dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0);
      const prevPoints = clampInt(d?.points, 0, 500000, 0);
      const prevWins = clampInt(d?.wins, 0, 500, 0);
      const prevLosses = clampInt(d?.losses, 0, 500, 0);

      if (prevDay === dayKey && prevCount >= WEEKLY_ARENA_DAILY_CAP) {
        return {
          counted: false,
          pointsAdded: 0,
          totalPoints: prevPoints,
          dailyCount: prevCount,
          wins: prevWins,
          losses: prevLosses,
          weekId,
          reason: 'daily_cap',
        };
      }

      const nextCount = prevDay === dayKey ? prevCount + 1 : 1;
      const nextPoints = prevPoints + deltaPoints;
      const nextWins = prevWins + (win ? 1 : 0);
      const nextLosses = prevLosses + (win ? 0 : 1);

      tx.update(entryRef, {
        points: nextPoints,
        wins: nextWins,
        losses: nextLosses,
        dayKey,
        dailyCount: nextCount,
        nickname,
        hero,
        updatedAt: serverTimestamp(),
      });

      return {
        counted: true,
        pointsAdded: deltaPoints,
        totalPoints: nextPoints,
        dailyCount: nextCount,
        wins: nextWins,
        losses: nextLosses,
        weekId,
      };
    });
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : '';
    const isPerm = code === 'permission-denied' || String(err).includes('permission');
    console.warn('Weekly arena submit failed:', err);
    return {
      counted: false,
      pointsAdded: 0,
      totalPoints: 0,
      dailyCount: 0,
      wins: 0,
      losses: 0,
      weekId,
      reason: isPerm ? 'permission_denied' : 'error',
    };
  }
}

async function fetchWeeklyLeaderboard(
  kind: 'score' | 'arena',
  maxRows = 50
): Promise<WeeklyLeaderboardResult<WeeklyScoreRow | WeeklyArenaRow>> {
  const weekId = getCurrentWeekId();
  const resetInMs = getWeekResetRemainingMs();
  const user = auth.currentUser;
  if (!user) {
    return { weekId, resetInMs, entries: [], myEntry: null, myRank: null, errorCode: 'no_auth' };
  }

  const subCol = kind === 'score' ? 'scores' : 'arena';
  const sortField = kind === 'score' ? 'score' : 'points';
  const safeLimit = clampInt(maxRows, 1, 50, 50);
  const path = `weeklyLeaderboards/${weekId}/${subCol}`;

  try {
    const q = query(collection(db, path), orderBy(sortField, 'desc'), limit(safeLimit));
    const snap = await getDocs(q);
    const entries: Array<WeeklyScoreRow | WeeklyArenaRow> = [];
    let myEntry: WeeklyScoreRow | WeeklyArenaRow | null = null;
    let myRank: number | null = null;

    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const rowHero: 'helaine' | 'ban' = d?.hero === 'ban' ? 'ban' : 'helaine';
      const row: WeeklyScoreRow | WeeklyArenaRow = kind === 'score'
        ? {
            uid: String(d?.uid || docSnap.id),
            weekId: String(d?.weekId || weekId),
            nickname: clampStr(d?.nickname, 15, 'PLAYER'),
            hero: rowHero,
            score: clampInt(d?.score, 0, 100000000, 0),
          }
        : {
            uid: String(d?.uid || docSnap.id),
            weekId: String(d?.weekId || weekId),
            nickname: clampStr(d?.nickname, 15, 'PLAYER'),
            hero: rowHero,
            points: clampInt(d?.points, 0, 500000, 0),
            wins: clampInt(d?.wins, 0, 500, 0),
            losses: clampInt(d?.losses, 0, 500, 0),
            dayKey: clampStr(d?.dayKey, 10, ''),
            dailyCount: clampInt(d?.dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0),
          };
      entries.push(row);
      if (row.uid === user.uid) {
        myEntry = row;
        myRank = entries.length;
      }
    });

    if (!myEntry) {
      try {
        const ownSnap = await getDoc(doc(db, path, user.uid));
        if (ownSnap.exists()) {
          const d = ownSnap.data();
          const rowHero: 'helaine' | 'ban' = d?.hero === 'ban' ? 'ban' : 'helaine';
          myEntry = kind === 'score'
            ? {
                uid: user.uid,
                weekId: String(d?.weekId || weekId),
                nickname: clampStr(d?.nickname, 15, 'PLAYER'),
                hero: rowHero,
                score: clampInt(d?.score, 0, 100000000, 0),
              }
            : {
                uid: user.uid,
                weekId: String(d?.weekId || weekId),
                nickname: clampStr(d?.nickname, 15, 'PLAYER'),
                hero: rowHero,
                points: clampInt(d?.points, 0, 500000, 0),
                wins: clampInt(d?.wins, 0, 500, 0),
                losses: clampInt(d?.losses, 0, 500, 0),
                dayKey: clampStr(d?.dayKey, 10, ''),
                dailyCount: clampInt(d?.dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0),
              };
        }
      } catch (_) {
        // Non-fatal
      }
    }

    return { weekId, resetInMs, entries, myEntry, myRank };
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : '';
    const isPerm = code === 'permission-denied' || String(err).includes('permission');
    if (isPerm) {
      console.warn('Leaderboard permission denied — deploy updated firestore.rules:', path);
      return { weekId, resetInMs, entries: [], myEntry: null, myRank: null, errorCode: 'permission_denied' };
    }
    console.warn('Leaderboard fetch failed:', path, err);
    return { weekId, resetInMs, entries: [], myEntry: null, myRank: null, errorCode: 'error' };
  }
}

// Unified weekly rewards table (Record rewards match Arena rewards per user request)
function computeWeeklyRewardForRank(rank: number): { heart_elixir: number; summon: number; costume_shards: number } | null {
  if (rank === 1) return { heart_elixir: 5, summon: 10, costume_shards: 3 };
  if (rank === 2) return { heart_elixir: 3, summon: 5, costume_shards: 2 };
  if (rank === 3) return { heart_elixir: 2, summon: 3, costume_shards: 1 };
  if (rank >= 4 && rank <= 10) return { heart_elixir: 1, summon: 2, costume_shards: 0 };
  return null;
}

function getPreviousWeekId(date = new Date()): string {
  return getCurrentWeekId(new Date(date.getTime() - 7 * 86400000));
}

let cachedMetaOffsetMs = 0;

function isNativeCapacitorApp(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    const cap = (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      return true;
    }
    return window.location?.protocol === 'capacitor:';
  } catch {
    return false;
  }
}

async function fetchLeaderboardMeta(): Promise<{ weekId: string; previousWeekId: string; resetInMs: number }> {
  if (!isNativeCapacitorApp()) {
    try {
      const resp = await fetch('/api/leaderboard/meta', { cache: 'no-store' });
      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('application/json')) {
        const data = await resp.json() as { nowMs?: number; weekId?: string; previousWeekId?: string; resetInMs?: number };
        if (typeof data.nowMs === 'number') cachedMetaOffsetMs = data.nowMs - Date.now();
        return {
          weekId: typeof data.weekId === 'string' ? data.weekId : getCurrentWeekId(),
          previousWeekId: typeof data.previousWeekId === 'string' ? data.previousWeekId : getPreviousWeekId(),
          resetInMs: typeof data.resetInMs === 'number' ? data.resetInMs : getWeekResetRemainingMs(),
        };
      }
    } catch {
      // Fallback to client UTC calculation when offline or serverless
    }
  }
  const adjusted = new Date(Date.now() + cachedMetaOffsetMs);
  return {
    weekId: getCurrentWeekId(adjusted),
    previousWeekId: getPreviousWeekId(adjusted),
    resetInMs: getWeekResetRemainingMs(adjusted),
  };
}

function getServerAdjustedResetMs(): number {
  return getWeekResetRemainingMs(new Date(Date.now() + cachedMetaOffsetMs));
}

async function submitLeaderboardValidated(
  mode: LeaderboardMode,
  rawScore: number,
  rawAvatarId?: string,
  dailyCount?: number
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  const maxVal = mode === 'block_record' ? 50000000 : 500000;
  const score = clampInt(rawScore, 0, maxVal, 0);
  if (score <= 0) return false;

  const avatarId = String(rawAvatarId || 'helaine').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'helaine';
  const dayKey = getCurrentDayKey();
  const safeDaily = clampInt(dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0);

  let weekId = getCurrentWeekId(new Date(Date.now() + cachedMetaOffsetMs));
  let validatedScore = score;

  let fetchedNick = '';
  try {
    fetchedNick = await ensureUserProfile(user);
  } catch (profileErr) {
    console.warn(`Live leaderboard profile check failed (leaderboards/${weekId}/${mode}):`, profileErr);
    return false;
  }

  const nicknameRaw = (knownNicknames.get(user.uid) || fetchedNick || currentUserSummary?.nickname || '').trim();
  const cleanUser = nicknameRaw.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20);
  const safeUsername = cleanUser.length >= 2 ? cleanUser : 'PLAYER';

  // Validate submission on server.ts when available (web). Native Capacitor APKs have no Express server,
  // so skip the dead fetch and rely on Firestore Security Rules validation directly.
  if (!isNativeCapacitorApp()) {
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/leaderboard/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          mode,
          score,
          username: safeUsername,
          avatarId,
        }),
      });
      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('application/json')) {
        const payload = (await resp.json()) as {
          ok?: boolean;
          weekId?: string;
          score?: number;
          resetInMs?: number;
        };
        if (!payload.ok) return false;
        if (typeof payload.weekId === 'string' && /^20\d{2}-W[0-5]\d$/.test(payload.weekId)) {
          weekId = payload.weekId;
        }
        if (typeof payload.score === 'number') {
          validatedScore = clampInt(payload.score, 0, maxVal, 0);
        }
      } else if (contentType.includes('application/json') && (resp.status === 400 || resp.status === 401 || resp.status === 429)) {
        // Explicit server rejection (bad input, unauth, or rate limit)
        return false;
      }
      // Note: if 404 or non-JSON SPA HTML fallback (static/Capacitor hosting), fall through to direct Firestore write.
    } catch {
      // Serverless/offline/Capacitor fallback: continue to Firestore write enforced by firestore.rules.
    }
  }

  const entryRef = doc(db, 'leaderboards', weekId, mode, user.uid);
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(entryRef);
      if (snap.exists()) {
        const prev = snap.data();
        const prevScore = clampInt(prev?.score, 0, maxVal, 0);
        if (validatedScore < prevScore) return;
        const patch: Record<string, unknown> = {
          score: validatedScore,
          username: safeUsername,
          avatarId,
          updatedAt: serverTimestamp(),
        };
        if (mode === 'arena_score') {
          patch.dailyCount = safeDaily;
          patch.dayKey = dayKey;
        }
        tx.update(entryRef, patch);
      } else {
        const docBody: Record<string, unknown> = {
          uid: user.uid,
          weekId,
          username: safeUsername,
          avatarId,
          score: validatedScore,
          updatedAt: serverTimestamp(),
        };
        if (mode === 'arena_score') {
          docBody.dailyCount = safeDaily;
          docBody.dayKey = dayKey;
        }
        tx.set(entryRef, docBody);
      }
    });
    return true;
  } catch (err) {
    console.warn(`Live leaderboard write skipped (leaderboards/${weekId}/${mode}):`, err);
    return false;
  }
}

function subscribeLiveLeaderboard(
  mode: LeaderboardMode,
  onUpdate: (snap: LiveLeaderboardSnapshot) => void
): () => void {
  const user = auth.currentUser;
  const weekId = getCurrentWeekId(new Date(Date.now() + cachedMetaOffsetMs));
  const resetInMs = getServerAdjustedResetMs();
  if (!user) {
    onUpdate({ weekId, mode, resetInMs, entries: [], myEntry: null, myRank: null, errorCode: 'no_auth' });
    return () => {};
  }

  const colPath = `leaderboards/${weekId}/${mode}`;
  const colRef = collection(db, 'leaderboards', weekId, mode);
  const topQuery = query(colRef, where('weekId', '==', weekId), orderBy('score', 'desc'), limit(10));
  let unsubscribed = false;

  const unsubscribe = onSnapshot(
    topQuery,
    (snapshot) => {
      if (unsubscribed) return;
      const entries: LiveLeaderboardRow[] = [];
      let myEntry: LiveLeaderboardRow | null = null;
      let myRank: number | null = null;

      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const row: LiveLeaderboardRow = {
          uid: String(d?.uid || docSnap.id),
          weekId: String(d?.weekId || weekId),
          username: clampStr(d?.username, 20, 'PLAYER'),
          avatarId: clampStr(d?.avatarId, 32, 'helaine'),
          score: clampInt(d?.score, 0, mode === 'block_record' ? 50000000 : 500000, 0),
          dailyCount: typeof d?.dailyCount === 'number' ? clampInt(d.dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0) : undefined,
          dayKey: typeof d?.dayKey === 'string' ? d.dayKey : undefined,
        };
        entries.push(row);
        if (row.uid === user.uid) {
          myEntry = row;
          myRank = entries.length;
        }
      });

      // Emit immediately with Top 10
      onUpdate({
        weekId,
        mode,
        resetInMs: getServerAdjustedResetMs(),
        entries,
        myEntry,
        myRank,
      });

      // If current player isn't in Top 10, fetch their own doc + count() exact rank dynamically
      if (!myEntry) {
        void (async () => {
          try {
            const ownSnap = await getDoc(doc(db, 'leaderboards', weekId, mode, user.uid));
            if (unsubscribed || !ownSnap.exists()) return;
            const d = ownSnap.data();
            const ownScore = clampInt(d?.score, 0, mode === 'block_record' ? 50000000 : 500000, 0);
            const resolvedOwn: LiveLeaderboardRow = {
              uid: user.uid,
              weekId: String(d?.weekId || weekId),
              username: clampStr(d?.username, 20, 'PLAYER'),
              avatarId: clampStr(d?.avatarId, 32, 'helaine'),
              score: ownScore,
              dailyCount: typeof d?.dailyCount === 'number' ? clampInt(d.dailyCount, 0, WEEKLY_ARENA_DAILY_CAP, 0) : undefined,
              dayKey: typeof d?.dayKey === 'string' ? d.dayKey : undefined,
            };
            let computedRank: number | null = null;
            try {
              const higherQ = query(colRef, where('weekId', '==', weekId), where('score', '>', ownScore));
              const countSnap = await getCountFromServer(higherQ);
              computedRank = Number(countSnap.data().count) + 1;
            } catch {
              computedRank = null;
            }
            if (!unsubscribed) {
              onUpdate({
                weekId,
                mode,
                resetInMs: getServerAdjustedResetMs(),
                entries,
                myEntry: resolvedOwn,
                myRank: computedRank,
              });
            }
          } catch {
            // Non-fatal
          }
        })();
      }
    },
    (err) => {
      if (unsubscribed) return;
      const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : '';
      const isPerm = code === 'permission-denied' || String(err).includes('permission');
      console.warn('Live leaderboard snapshot error:', colPath, err);
      onUpdate({
        weekId,
        mode,
        resetInMs: getServerAdjustedResetMs(),
        entries: [],
        myEntry: null,
        myRank: null,
        errorCode: isPerm ? 'permission_denied' : 'error',
      });
    }
  );

  return () => {
    unsubscribed = true;
    unsubscribe();
  };
}

async function fetchUnclaimedRewards(): Promise<UnclaimedRewardRecord[]> {
  const user = auth.currentUser;
  if (!user) return [];
  try {
    const q = query(
      collection(db, 'users', user.uid, 'unclaimed_rewards'),
      where('uid', '==', user.uid),
      where('claimed', '==', false),
      limit(20)
    );
    const snap = await getDocs(q);
    const items: UnclaimedRewardRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const rew = (d?.rewards && typeof d.rewards === 'object') ? (d.rewards as Record<string, unknown>) : {};
      items.push({
        id: docSnap.id,
        uid: String(d?.uid || user.uid),
        weekId: String(d?.weekId || ''),
        mode: d?.mode === 'arena_score' ? 'arena_score' : 'block_record',
        rank: clampInt(d?.rank, 1, 10, 10),
        rewards: {
          heart_elixir: clampInt(rew.heart_elixir, 0, 10, 0),
          summon: clampInt(rew.summon, 0, 20, 0),
          costume_shards: clampInt(rew.costume_shards, 0, 5, 0),
        },
        claimed: Boolean(d?.claimed),
      });
    });
    return items;
  } catch {
    return [];
  }
}

async function checkAndQueueWeeklyRewards(): Promise<UnclaimedRewardRecord[]> {
  const user = auth.currentUser;
  if (!user) return [];
  try {
    const meta = await fetchLeaderboardMeta();
    const prevWeek = meta.previousWeekId;
    if (!/^20\d{2}-W[0-5]\d$/.test(prevWeek)) return fetchUnclaimedRewards();

    await ensureUserProfile(user);
    for (const mode of ['block_record', 'arena_score'] as LeaderboardMode[]) {
      const rewardDocId = `${prevWeek}_${mode}`;
      const rewardRef = doc(db, 'users', user.uid, 'unclaimed_rewards', rewardDocId);
      try {
        const existingReward = await getDoc(rewardRef);
        if (existingReward.exists()) continue;
        const ownPrevSnap = await getDoc(doc(db, 'leaderboards', prevWeek, mode, user.uid));
        if (!ownPrevSnap.exists()) continue;
        const prevScore = clampInt(ownPrevSnap.data()?.score, 0, 50000000, 0);
        if (prevScore <= 0) continue;
        const higherQ = query(
          collection(db, 'leaderboards', prevWeek, mode),
          where('weekId', '==', prevWeek),
          where('score', '>', prevScore)
        );
        const countSnap = await getCountFromServer(higherQ);
        const rank = Number(countSnap.data().count) + 1;
        const tier = computeWeeklyRewardForRank(rank);
        if (!tier) continue;
        await setDoc(rewardRef, {
          uid: user.uid,
          weekId: prevWeek,
          mode,
          rank,
          rewards: tier,
          claimed: false,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Non-fatal if rules not yet published or previous week empty
      }
    }
  } catch {
    // Non-fatal
  }
  return fetchUnclaimedRewards();
}

async function claimUnclaimedReward(rewardId: string): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !/^[a-zA-Z0-9_-]{1,128}$/.test(rewardId)) return false;
  try {
    const rewardRef = doc(db, 'users', user.uid, 'unclaimed_rewards', rewardId);
    await updateDoc(rewardRef, { claimed: true });
    return true;
  } catch {
    return false;
  }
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
  getCurrentWeekId,
  getCurrentDayKey,
  getWeekResetRemainingMs: getServerAdjustedResetMs,
  submitWeeklyScore,
  recordWeeklyArenaResult,
  fetchWeeklyLeaderboard,
  fetchLeaderboardMeta,
  submitLeaderboardValidated,
  subscribeLiveLeaderboard,
  checkAndQueueWeeklyRewards,
  fetchUnclaimedRewards,
  claimUnclaimedReward,
  computeWeeklyRewardForRank,
};

declare global {
  interface Window {
    DragonsAuth?: typeof api;
  }
}

window.DragonsAuth = api;
window.dispatchEvent(new CustomEvent('dragons-auth-ready'));
