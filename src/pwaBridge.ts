import { registerSW } from 'virtual:pwa-register';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type Lang = 'tr' | 'en' | 'de' | 'fr';

const COPY: Record<
  Lang,
  {
    offline: string;
    install: string;
    iosBtn: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    close: string;
  }
> = {
  tr: {
    offline: 'Çevrimdışı Mod — Önbellek kullanılıyor.',
    install: 'Uygulamayı Yükle',
    iosBtn: 'Ana Ekrana Ekle (iOS)',
    iosTitle: 'iPhone / iPad Kurulumu',
    iosStep1: '1. Safari alt çubuğundaki Paylaş simgesine dokun.',
    iosStep2: '2. Aşağı kaydırıp "Ana Ekrana Ekle" seçeneğini seç.',
    close: 'Kapat',
  },
  en: {
    offline: 'Offline Mode — Cached data is being used.',
    install: 'Install App',
    iosBtn: 'Add to Home Screen (iOS)',
    iosTitle: 'Install on iPhone / iPad',
    iosStep1: '1. Tap the Share button in Safari.',
    iosStep2: '2. Scroll down and tap "Add to Home Screen".',
    close: 'Close',
  },
  de: {
    offline: 'Offline-Modus — Cache wird verwendet.',
    install: 'App installieren',
    iosBtn: 'Zum Home-Bildschirm (iOS)',
    iosTitle: 'Auf iPhone / iPad installieren',
    iosStep1: '1. Tippe in Safari auf Teilen.',
    iosStep2: '2. Scrolle nach unten und wähle „Zum Home-Bildschirm“.',
    close: 'Schließen',
  },
  fr: {
    offline: 'Mode hors ligne — Cache utilisé.',
    install: "Installer l'app",
    iosBtn: "Ajouter à l'écran d'accueil (iOS)",
    iosTitle: 'Installer sur iPhone / iPad',
    iosStep1: '1. Appuyez sur Partager dans Safari.',
    iosStep2: "2. Faites défiler et touchez « Sur l'écran d'accueil ».",
    close: 'Fermer',
  },
};

function getLang(): Lang {
  const titleLang = document.getElementById('titleLangCode')?.textContent?.trim().toLowerCase();
  if (titleLang === 'tr' || titleLang === 'en' || titleLang === 'de' || titleLang === 'fr') {
    return titleLang;
  }
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('tr')) return 'tr';
  if (nav.startsWith('de')) return 'de';
  if (nav.startsWith('fr')) return 'fr';
  return 'en';
}

function isStandaloneMode(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function isIOSDevice(): boolean {
  return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
}

function injectPWAStyles(): void {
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
    #pwaInstallBtn {
      display: none;
      width: 100%;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-bottom: 10px;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255, 224, 138, 0.72);
      background: linear-gradient(180deg, #27d98c 0%, #0d9d62 100%);
      color: #062519;
      font-family: var(--font-ui, "Plus Jakarta Sans", sans-serif);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.03em;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(13, 157, 98, 0.35);
    }
    #pwaInstallBtn.visible {
      display: flex;
    }
    #pwaIOSModal {
      position: fixed;
      inset: 0;
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(4, 7, 18, 0.78);
    }
    #pwaIOSModal.open {
      display: flex;
    }
    #pwaIOSModal .pwa-ios-card {
      width: 100%;
      max-width: 320px;
      padding: 20px;
      border-radius: 16px;
      background: linear-gradient(180deg, #1b2248 0%, #0d1229 100%);
      border: 1px solid rgba(255, 214, 130, 0.55);
      color: #f4f7ff;
      font-family: var(--font-ui, "Plus Jakarta Sans", sans-serif);
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.7);
    }
    #pwaIOSModal h3 {
      font-family: var(--font-display, "Cinzel", Georgia, serif);
      font-size: 16px;
      color: #ffe89e;
      margin-bottom: 10px;
    }
    #pwaIOSModal p {
      font-size: 13px;
      line-height: 1.5;
      color: rgba(244, 247, 255, 0.9);
      margin-bottom: 8px;
    }
    #pwaIOSCloseBtn {
      width: 100%;
      margin-top: 10px;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid rgba(255, 214, 130, 0.45);
      background: rgba(255, 255, 255, 0.08);
      color: #fff6d6;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);
}

function initPWA(): void {
  if (import.meta.env.DEV) {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => {
          regs.forEach((reg) => {
            reg.unregister().catch(() => {});
          });
        })
        .catch(() => {});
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

  injectPWAStyles();

  const offlineBadge = document.createElement('div');
  offlineBadge.id = 'pwaOfflineBadge';
  offlineBadge.setAttribute('role', 'status');
  const dot = document.createElement('span');
  dot.className = 'pwa-dot';
  const offlineText = document.createElement('span');
  offlineBadge.appendChild(dot);
  offlineBadge.appendChild(offlineText);
  document.body.appendChild(offlineBadge);

  let deferredPrompt: BeforeInstallPromptEvent | null = null;
  let installed = isStandaloneMode();
  const ios = isIOSDevice();

  const installBtn = document.createElement('button');
  installBtn.id = 'pwaInstallBtn';
  installBtn.type = 'button';

  const privacyBtn = document.getElementById('privacyOpenBtn');
  if (privacyBtn && privacyBtn.parentElement) {
    privacyBtn.parentElement.insertBefore(installBtn, privacyBtn);
  }

  const iosModal = document.createElement('div');
  iosModal.id = 'pwaIOSModal';
  const iosCard = document.createElement('div');
  iosCard.className = 'pwa-ios-card';
  const iosTitle = document.createElement('h3');
  const iosStep1 = document.createElement('p');
  const iosStep2 = document.createElement('p');
  const iosCloseBtn = document.createElement('button');
  iosCloseBtn.id = 'pwaIOSCloseBtn';
  iosCloseBtn.type = 'button';
  iosCard.appendChild(iosTitle);
  iosCard.appendChild(iosStep1);
  iosCard.appendChild(iosStep2);
  iosCard.appendChild(iosCloseBtn);
  iosModal.appendChild(iosCard);
  document.body.appendChild(iosModal);

  iosCloseBtn.addEventListener('click', () => {
    iosModal.classList.remove('open');
  });
  iosModal.addEventListener('click', (ev) => {
    if (ev.target === iosModal) iosModal.classList.remove('open');
  });

  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        installed = true;
        deferredPrompt = null;
        updatePWAUI();
      }
      return;
    }
    if (ios && !installed) {
      iosModal.classList.add('open');
    }
  });

  const updatePWAUI = () => {
    const t = COPY[getLang()];
    offlineText.textContent = t.offline;
    offlineBadge.classList.toggle('visible', !navigator.onLine);
    iosTitle.textContent = t.iosTitle;
    iosStep1.textContent = t.iosStep1;
    iosStep2.textContent = t.iosStep2;
    iosCloseBtn.textContent = t.close;

    if (installed) {
      installBtn.classList.remove('visible');
    } else if (deferredPrompt) {
      installBtn.textContent = t.install;
      installBtn.classList.add('visible');
    } else if (ios) {
      installBtn.textContent = t.iosBtn;
      installBtn.classList.add('visible');
    } else {
      installBtn.classList.remove('visible');
    }
  };

  window.addEventListener('beforeinstallprompt', (ev) => {
    ev.preventDefault();
    deferredPrompt = ev as BeforeInstallPromptEvent;
    updatePWAUI();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    updatePWAUI();
  });

  window.addEventListener('online', updatePWAUI);
  window.addEventListener('offline', updatePWAUI);

  const langCode = document.getElementById('titleLangCode');
  if (langCode) {
    const langMo = new MutationObserver(updatePWAUI);
    langMo.observe(langCode, { childList: true, characterData: true, subtree: true });
  }

  updatePWAUI();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initPWA, { once: true });
} else {
  initPWA();
}
