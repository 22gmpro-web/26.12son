import { registerSW } from 'virtual:pwa-register';

const OFFLINE_TEXT = {
  tr: 'Çevrimdışı Mod — Önbellek kullanılıyor.',
  en: 'Offline Mode — Cached data is being used.',
} as const;

function getLang(): 'tr' | 'en' {
  const titleLang = document.getElementById('titleLangCode')?.textContent?.trim().toLowerCase();
  if (titleLang === 'tr') return 'tr';
  if (titleLang === 'en') return 'en';
  return (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

function injectOfflineStyles(): void {
  if (document.getElementById('pwa-offline-styles')) return;
  const style = document.createElement('style');
  style.id = 'pwa-offline-styles';
  style.textContent = `
    #pwaOfflineBadge {
      position: fixed;
      bottom: calc(14px + env(safe-area-inset-bottom, 0px));
      left: calc(14px + env(safe-area-inset-left, 0px));
      z-index: 9980;
      display: none;
      align-items: center;
      gap: 8px;
      padding: 7px 12px;
      border-radius: 10px;
      background: rgba(180, 100, 12, 0.94);
      border: 1px solid rgba(255, 214, 130, 0.55);
      color: #fff9eb;
      font-family: var(--font-ui, "Plus Jakarta Sans", sans-serif);
      font-size: 11.5px;
      font-weight: 700;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
      pointer-events: none;
    }
    #pwaOfflineBadge.visible {
      display: inline-flex;
    }
    #pwaOfflineBadge .pwa-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #fff3c4;
      flex-shrink: 0;
    }
  `;
  document.head.appendChild(style);
}

function initPWA(): void {
  if (import.meta.env.DEV) {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => {
          reg.unregister().catch(() => {});
        });
      }).catch(() => {});
    }
  } else {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          registration.update().catch(() => {});
        }
      },
      onRegisterError(error) {
        console.warn('[PWA] Service worker registration skipped:', error);
      },
    });
  }

  injectOfflineStyles();

  const offlineBadge = document.createElement('div');
  offlineBadge.id = 'pwaOfflineBadge';
  offlineBadge.setAttribute('role', 'status');
  const dot = document.createElement('span');
  dot.className = 'pwa-dot';
  const offlineText = document.createElement('span');
  offlineBadge.appendChild(dot);
  offlineBadge.appendChild(offlineText);
  document.body.appendChild(offlineBadge);

  const updateOfflineUI = () => {
    offlineText.textContent = OFFLINE_TEXT[getLang()];
    offlineBadge.classList.toggle('visible', !navigator.onLine);
  };

  window.addEventListener('online', updateOfflineUI);
  window.addEventListener('offline', updateOfflineUI);

  const langCode = document.getElementById('titleLangCode');
  if (langCode) {
    const langMo = new MutationObserver(updateOfflineUI);
    langMo.observe(langCode, { childList: true, characterData: true, subtree: true });
  }

  updateOfflineUI();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initPWA, { once: true });
} else {
  initPWA();
}
