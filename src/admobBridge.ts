import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  MaxAdContentRating,
  RewardAdPluginEvents,
  type AdMobRewardItem,
} from '@capacitor-community/admob';

export interface RewardedAdResult {
  handled: boolean;
  rewarded: boolean;
  error?: string;
}

export interface DragonsAdMobBridge {
  isNative: () => boolean;
  isReady: () => boolean;
  isTestMode: () => boolean;
  init: () => Promise<void>;
  preloadRewarded: () => Promise<boolean>;
  showRewarded: (placement?: string) => Promise<RewardedAdResult>;
}

declare global {
  interface Window {
    dragonsAdMob?: DragonsAdMobBridge;
  }
}

// Official Google AdMob test Rewarded Ad Unit IDs (safe for testing, zero invalid traffic risk).
// Replace via environment variables (VITE_ADMOB_REWARDED_ID_ANDROID / _IOS) when going live.
const TEST_REWARDED_ID_ANDROID = 'ca-app-pub-3940256099942544/5224354917';
const TEST_REWARDED_ID_IOS = 'ca-app-pub-3940256099942544/1712485313';

const env = import.meta.env as Record<string, string | undefined>;
const ENV_ANDROID_REWARDED = (env.VITE_ADMOB_REWARDED_ID_ANDROID || '').trim();
const ENV_IOS_REWARDED = (env.VITE_ADMOB_REWARDED_ID_IOS || '').trim();
const ENV_TEST_MODE = (env.VITE_ADMOB_TEST_MODE || '').trim().toLowerCase();

function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

function getRewardedAdUnitId(): string {
  const platform = Capacitor.getPlatform();
  if (platform === 'ios') return ENV_IOS_REWARDED || TEST_REWARDED_ID_IOS;
  return ENV_ANDROID_REWARDED || TEST_REWARDED_ID_ANDROID;
}

function isUsingTestMode(): boolean {
  if (ENV_TEST_MODE === 'true' || ENV_TEST_MODE === '1') return true;
  if (ENV_TEST_MODE === 'false' || ENV_TEST_MODE === '0') {
    const id = getRewardedAdUnitId();
    // Safety guard: never disable test mode when using Google's sample unit IDs.
    return id === TEST_REWARDED_ID_ANDROID || id === TEST_REWARDED_ID_IOS;
  }
  const id = getRewardedAdUnitId();
  return id === TEST_REWARDED_ID_ANDROID || id === TEST_REWARDED_ID_IOS;
}

let initPromise: Promise<void> | null = null;
let initialized = false;
let rewardedPrepared = false;
let preparing = false;
let showing = false;
let retryAttempt = 0;
let retryTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleRetryPreload(): void {
  if (!isNativePlatform() || retryTimer) return;
  const delays = [4000, 12000, 30000];
  const delay = delays[Math.min(retryAttempt, delays.length - 1)];
  retryAttempt += 1;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    if (!rewardedPrepared && !preparing && !showing) {
      void preloadRewarded();
    }
  }, delay);
}

async function init(): Promise<void> {
  if (!isNativePlatform()) return;
  if (initialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      await AdMob.initialize({
        initializeForTesting: isUsingTestMode(),
        maxAdContentRating: MaxAdContentRating.ParentalGuidance,
      });

      // Handle EU/EEA UMP consent gracefully when required by Play Store.
      try {
        const consent = await AdMob.requestConsentInfo();
        if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
          await AdMob.showConsentForm();
        }
      } catch {
        // Consent form may be unavailable in non-EEA regions or before AdMob console setup.
      }

      if (Capacitor.getPlatform() === 'ios') {
        try {
          await AdMob.requestTrackingAuthorization();
        } catch {
          // Ignore ATT lookup errors outside supported iOS versions.
        }
      }

      initialized = true;
      void preloadRewarded();
    } catch (err) {
      console.warn('[AdMob] init failed:', err);
      initPromise = null;
    }
  })();

  return initPromise;
}

async function preloadRewarded(): Promise<boolean> {
  if (!isNativePlatform()) return false;
  if (rewardedPrepared) return true;
  if (preparing) return false;

  preparing = true;
  try {
    if (!initialized) {
      await init();
      if (!initialized) return false;
    }
    await AdMob.prepareRewardVideoAd({
      adId: getRewardedAdUnitId(),
      isTesting: isUsingTestMode(),
      immersiveMode: true,
    });
    rewardedPrepared = true;
    retryAttempt = 0;
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
    return true;
  } catch (err) {
    rewardedPrepared = false;
    console.warn('[AdMob] preload failed:', err);
    scheduleRetryPreload();
    return false;
  } finally {
    preparing = false;
  }
}

async function showRewarded(placement = 'rewarded'): Promise<RewardedAdResult> {
  if (!isNativePlatform()) {
    return { handled: false, rewarded: false };
  }
  if (showing) {
    return { handled: true, rewarded: false, error: 'busy' };
  }

  showing = true;
  const handles: PluginListenerHandle[] = [];
  let earned = false;
  let settled = false;

  try {
    if (!initialized) {
      await init();
    }
    if (!initialized) {
      return { handled: true, rewarded: false, error: 'init_failed' };
    }

    if (!rewardedPrepared) {
      const ok = await preloadRewarded();
      if (!ok) {
        return { handled: true, rewarded: false, error: 'not_loaded' };
      }
    }

    return await new Promise<RewardedAdResult>((resolve) => {
      let safetyTimer: ReturnType<typeof setTimeout> | null = null;

      const finish = (result: RewardedAdResult) => {
        if (settled) return;
        settled = true;
        if (safetyTimer) clearTimeout(safetyTimer);
        rewardedPrepared = false;
        void Promise.allSettled(handles.map((h) => h.remove()));
        resolve(result);
        // Pre-cache the next rewarded ad immediately after close.
        setTimeout(() => {
          void preloadRewarded();
        }, 600);
      };

      const attach = async () => {
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.Rewarded, (_item: AdMobRewardItem) => {
            earned = true;
          }),
        );
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
            finish({ handled: true, rewarded: earned });
          }),
        );
        handles.push(
          await AdMob.addListener(RewardAdPluginEvents.FailedToShow, (err) => {
            console.warn(`[AdMob] failed to show (${placement}):`, err);
            finish({ handled: true, rewarded: false, error: 'failed_to_show' });
          }),
        );

        safetyTimer = setTimeout(() => {
          finish({ handled: true, rewarded: earned, error: earned ? undefined : 'timeout' });
        }, 90000);

        try {
          await AdMob.showRewardVideoAd({ adId: getRewardedAdUnitId() });
        } catch (err) {
          console.warn(`[AdMob] show error (${placement}):`, err);
          finish({ handled: true, rewarded: earned, error: 'show_error' });
        }
      };

      void attach().catch((err) => {
        console.warn(`[AdMob] listener setup error (${placement}):`, err);
        finish({ handled: true, rewarded: false, error: 'listener_error' });
      });
    });
  } finally {
    showing = false;
  }
}

const bridge: DragonsAdMobBridge = {
  isNative: isNativePlatform,
  isReady: () => rewardedPrepared,
  isTestMode: isUsingTestMode,
  init,
  preloadRewarded,
  showRewarded,
};

window.dragonsAdMob = bridge;

if (isNativePlatform()) {
  void init();
}

export default bridge;
