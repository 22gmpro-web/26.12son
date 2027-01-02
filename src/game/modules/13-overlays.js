      // =========================================================================
      // 12. DOM OVERLAYS (TITLE, HERO SELECT, ALBUM, SETTINGS, AD AIR DRAGON)
      // =========================================================================
      const dom = {
        titleScreen: document.getElementById('titleScreen'),
        titlePlayBtn: document.getElementById('titlePlayBtn'),
        titleSignInBtn: document.getElementById('titleSignInBtn'),
        titleSignInLabel: document.getElementById('titleSignInLabel'),
        heroSelectScreen: document.getElementById('heroSelectScreen'),
        heroSelectTitle: document.getElementById('heroSelectTitle'),
        heroSelectSub: document.getElementById('heroSelectSub'),
        pickHelaineBtn: document.getElementById('pickHelaineBtn'),
        pickBanBtn: document.getElementById('pickBanBtn'),
        helaineBuffTitle: document.getElementById('helaineBuffTitle'),
        helaineBuffSub: document.getElementById('helaineBuffSub'),
        banBuffTitle: document.getElementById('banBuffTitle'),
        banBuffSub: document.getElementById('banBuffSub'),
        heroQuoteBox: document.getElementById('heroQuoteBox'),
        heroEnterBtn: document.getElementById('heroEnterBtn'),
        albumOverlay: document.getElementById('albumOverlay'),
        albumTitle: document.getElementById('albumTitle'),
        albumCloseBtn: document.getElementById('albumCloseBtn'),
        albumGrid: document.getElementById('albumGrid'),
        dragonDetail: document.getElementById('dragonDetail'),
        tabDragonsBtn: document.getElementById('tabDragonsBtn'),
        tabTeamBtn: document.getElementById('tabTeamBtn'),
        teamTabPane: document.getElementById('teamTabPane'),
        heroOverlay: document.getElementById('heroOverlay'),
        heroModalPanel: document.getElementById('heroModalPanel'),
        heroModalTitle: document.getElementById('heroModalTitle'),
        heroCrestGem: document.getElementById('heroCrestGem'),
        heroCloseBtn: document.getElementById('heroCloseBtn'),
        heroModalBody: document.getElementById('heroModalBody'),
        settingsOverlay: document.getElementById('settingsOverlay'),
        settingsTitle: document.getElementById('settingsTitle'),
        settingsCloseBtn: document.getElementById('settingsCloseBtn'),
        settingsHeroThumb: document.getElementById('settingsHeroThumb'),
        settingsHeroName: document.getElementById('settingsHeroName'),
        settingsHeroBuff: document.getElementById('settingsHeroBuff'),
        changeHeroBtn: document.getElementById('changeHeroBtn'),
        watchAdGoldRow: document.getElementById('watchAdGoldRow'),
        watchAdGoldSub: document.getElementById('watchAdGoldSub'),
        watchAdGoldBtn: document.getElementById('watchAdGoldBtn'),
        settingsLangLabel: document.getElementById('settingsLangLabel'),
        settingsBlockStyleLabel: document.getElementById('settingsBlockStyleLabel'),
        settingsStyleWrap: document.getElementById('settingsStyleWrap'),
        settingsStyleBtn: document.getElementById('settingsStyleBtn'),
        settingsStyleIcon: document.getElementById('settingsStyleIcon'),
        settingsStyleName: document.getElementById('settingsStyleName'),
        settingsStyleMenu: document.getElementById('settingsStyleMenu'),
        settingsHudFrameLabel: document.getElementById('settingsHudFrameLabel'),
        blockStylePickerOverlay: document.getElementById('blockStylePickerOverlay'),
        bspTitle: document.getElementById('bspTitle'),
        bspSub: document.getElementById('bspSub'),
        bspGrid: document.getElementById('bspGrid'),
        bspConfirmBtn: document.getElementById('bspConfirmBtn'),
        settingsMusicLabel: document.getElementById('settingsMusicLabel'),
        settingsSfxLabel: document.getElementById('settingsSfxLabel'),
        settingsVibLabel: document.getElementById('settingsVibLabel'),
        toggleMusicBtn: document.getElementById('toggleMusicBtn'),
        toggleSfxBtn: document.getElementById('toggleSfxBtn'),
        toggleVibBtn: document.getElementById('toggleVibBtn'),
        adOverlay: document.getElementById('adOverlay'),
        adTitle: document.getElementById('adTitle'),
        adProgressBar: document.getElementById('adProgressBar'),
        adTimerText: document.getElementById('adTimerText'),
        adSubText: document.getElementById('adSubText'),
        promoOverlay: document.getElementById('promoOverlay'),
        promoTitle: document.getElementById('promoTitle'),
        promoCloseBtn: document.getElementById('promoCloseBtn'),
        promoSub: document.getElementById('promoSub'),
        promoInput: document.getElementById('promoInput'),
        promoRedeemBtn: document.getElementById('promoRedeemBtn'),
        promoFeedback: document.getElementById('promoFeedback'),
        shopOverlay: document.getElementById('shopOverlay'),
        shopTitle: document.getElementById('shopTitle'),
        shopFoodTitle: document.getElementById('shopFoodTitle'),
        shopFoodGrid: document.getElementById('shopFoodGrid'),
        shopPackTitle: document.getElementById('shopPackTitle'),
        shopSoonNote: document.getElementById('shopSoonNote'),
        shopCloseBtn: document.getElementById('shopCloseBtn'),
        shopGrid: document.getElementById('shopGrid'),
        shopPromoBtn: document.getElementById('shopPromoBtn'),
        shopPromoBtnLabel: document.getElementById('shopPromoBtnLabel'),
        shopAdminBtn: document.getElementById('shopAdminBtn'),
        loadingScreen: document.getElementById('loadingScreen'),
        privacyOpenBtn: document.getElementById('privacyOpenBtn'),
        privacyOverlay: document.getElementById('privacyOverlay'),
        privacyTitle: document.getElementById('privacyTitle'),
        privacyCloseBtn: document.getElementById('privacyCloseBtn'),
        privacyBody: document.getElementById('privacyBody'),
        questsOverlay: document.getElementById('questsOverlay'),
        questsTitle: document.getElementById('questsTitle'),
        questsCloseBtn: document.getElementById('questsCloseBtn'),
        qTabDailyBtn: document.getElementById('qTabDailyBtn'),
        qTabSeasonBtn: document.getElementById('qTabSeasonBtn'),
        qDailyPane: document.getElementById('qDailyPane'),
        qSeasonPane: document.getElementById('qSeasonPane'),
        badgesOverlay: document.getElementById('badgesOverlay'),
        badgesTitle: document.getElementById('badgesTitle'),
        badgesCloseBtn: document.getElementById('badgesCloseBtn'),
        qBadgesPane: document.getElementById('qBadgesPane'),
        notificationsOverlay: document.getElementById('notificationsOverlay'),
        notificationsTitle: document.getElementById('notificationsTitle'),
        notificationsCloseBtn: document.getElementById('notificationsCloseBtn'),
        notifClearBtn: document.getElementById('notifClearBtn'),
        notifListPane: document.getElementById('notifListPane'),
        rankingOverlay: document.getElementById('rankingOverlay'),
        rankTitle: document.getElementById('rankTitle'),
        rankCloseBtn: document.getElementById('rankCloseBtn'),
        rankWeekBadge: document.getElementById('rankWeekBadge'),
        rankResetTimer: document.getElementById('rankResetTimer'),
        rankTabScoreBtn: document.getElementById('rankTabScoreBtn'),
        rankTabArenaBtn: document.getElementById('rankTabArenaBtn'),
        rankUnclaimedBar: document.getElementById('rankUnclaimedBar'),
        rankBody: document.getElementById('rankBody'),
        rankFooterMe: document.getElementById('rankFooterMe'),
        costumeShardGiftOverlay: document.getElementById('costumeShardGiftOverlay'),
        shardGiftKicker: document.getElementById('shardGiftKicker'),
        shardGiftTitle: document.getElementById('shardGiftTitle'),
        shardGiftDesc: document.getElementById('shardGiftDesc'),
        shardGiftNote: document.getElementById('shardGiftNote'),
        shardGiftClaimBtn: document.getElementById('shardGiftClaimBtn'),
        costumeCraftOverlay: document.getElementById('costumeCraftOverlay'),
        costumeCraftTitle: document.getElementById('costumeCraftTitle'),
        costumeCraftSub: document.getElementById('costumeCraftSub'),
        costumeCraftGrid: document.getElementById('costumeCraftGrid'),
        costumeCraftCloseBtn: document.getElementById('costumeCraftCloseBtn'),
        costumeCraftConfirmBtn: document.getElementById('costumeCraftConfirmBtn'),
        heroBackBtn: document.getElementById('heroBackBtn'),
        heroEnterHint: document.getElementById('heroEnterHint'),
        helaineCardMeta: document.getElementById('helaineCardMeta'),
        banCardMeta: document.getElementById('banCardMeta'),
        authScreen: document.getElementById('authScreen'),
        authTitle: document.getElementById('authTitle'),
        authSubtitle: document.getElementById('authSubtitle'),
        authSelectedSummary: document.getElementById('authSelectedSummary'),
        authHeroThumb: document.getElementById('authHeroThumb'),
        authHeroLabel: document.getElementById('authHeroLabel'),
        authTabSignIn: document.getElementById('authTabSignIn'),
        authTabSignUp: document.getElementById('authTabSignUp'),
        authEmailForm: document.getElementById('authEmailForm'),
        authEmailInput: document.getElementById('authEmailInput'),
        authPasswordInput: document.getElementById('authPasswordInput'),
        authPasswordToggleBtn: document.getElementById('authPasswordToggleBtn'),
        authForgotRow: document.getElementById('authForgotRow'),
        authForgotBtn: document.getElementById('authForgotBtn'),
        authEmailSubmitBtn: document.getElementById('authEmailSubmitBtn'),
        authDividerText: document.getElementById('authDividerText'),
        authGoogleBtn: document.getElementById('authGoogleBtn'),
        authGoogleBtnText: document.getElementById('authGoogleBtnText'),
        authErrorBox: document.getElementById('authErrorBox'),
        authInfoBox: document.getElementById('authInfoBox'),
        authFootnote: document.getElementById('authFootnote'),
        authGuestBtn: document.getElementById('authGuestBtn'),
        authBackToHeroBtn: document.getElementById('authBackToHeroBtn'),
        introGuideBar: document.getElementById('introGuideBar'),
        introSkipBtn: document.getElementById('introSkipBtn'),
        introStepPill: document.getElementById('introStepPill'),
        introSummonOverlay: document.getElementById('introSummonOverlay'),
        introSummonTitle: document.getElementById('introSummonTitle'),
        introSummonSub: document.getElementById('introSummonSub'),
        introSummonBtn: document.getElementById('introSummonBtn'),
        introSummonBtnLabel: document.getElementById('introSummonBtnLabel'),
        nicknameScreen: document.getElementById('nicknameScreen'),
        nickHeroBg: document.getElementById('nickHeroBg'),
        nickHeroAvatar: document.getElementById('nickHeroAvatar'),
        nickSpeaker: document.getElementById('nickSpeaker'),
        nickLangWrap: document.getElementById('nickLangWrap'),
        nickLangBtn: document.getElementById('nickLangBtn'),
        nickLangCode: document.getElementById('nickLangCode'),
        nickLangMenu: document.getElementById('nickLangMenu'),
        nickReplayBtn: document.getElementById('nickReplayBtn'),
        nickDialogue: document.getElementById('nickDialogue'),
        nickInput: document.getElementById('nickInput'),
        nickCount: document.getElementById('nickCount'),
        nickRandomBtn: document.getElementById('nickRandomBtn'),
        nickRulesText: document.getElementById('nickRulesText'),
        nickStatusBox: document.getElementById('nickStatusBox'),
        nickConfirmBtn: document.getElementById('nickConfirmBtn'),
        nickBackToHeroBtn: document.getElementById('nickBackToHeroBtn'),
        settingsAccountCard: document.getElementById('settingsAccountCard'),
        settingsAccountAvatar: document.getElementById('settingsAccountAvatar'),
        settingsAccountName: document.getElementById('settingsAccountName'),
        settingsAccountEmail: document.getElementById('settingsAccountEmail'),
        switchAccountBtn: document.getElementById('switchAccountBtn'),
        logoutBtn: document.getElementById('logoutBtn'),
        deleteAccountBtn: document.getElementById('deleteAccountBtn'),
        deleteAccountOverlay: document.getElementById('deleteAccountOverlay'),
        delTitle: document.getElementById('delTitle'),
        delCloseBtn: document.getElementById('delCloseBtn'),
        delWarnText: document.getElementById('delWarnText'),
        delCaptchaLabel: document.getElementById('delCaptchaLabel'),
        delCaptchaExpr: document.getElementById('delCaptchaExpr'),
        delCaptchaRefreshBtn: document.getElementById('delCaptchaRefreshBtn'),
        delCaptchaInput: document.getElementById('delCaptchaInput'),
        delErrorText: document.getElementById('delErrorText'),
        delCancelBtn: document.getElementById('delCancelBtn'),
        delConfirmBtn: document.getElementById('delConfirmBtn'),
        restartConfirmOverlay: document.getElementById('restartConfirmOverlay'),
        restartConfirmTitle: document.getElementById('restartConfirmTitle'),
        restartConfirmBody: document.getElementById('restartConfirmBody'),
        restartConfirmCloseBtn: document.getElementById('restartConfirmCloseBtn'),
        restartConfirmNoBtn: document.getElementById('restartConfirmNoBtn'),
        restartConfirmYesBtn: document.getElementById('restartConfirmYesBtn'),
        bagOverlay: document.getElementById('bagOverlay'),
        bagTitle: document.getElementById('bagTitle'),
        bagCloseBtn: document.getElementById('bagCloseBtn'),
        bagGrid: document.getElementById('bagGrid'),
        bagInfoPanel: document.getElementById('bagInfoPanel')
      };

      let adIntervalTimer = null;
      let loadingIntervalTimer = null;
      let loadingPhaseTimer = null;
      let loadingFlashTimer = null;
      let shopOpenedFromGameOver = false;
      let promoOpenedFromShop = false;

      // Bulletproof ghost-click shield for Android APK WebView:
      // Canvas buttons open DOM overlays on pointerdown, so when the user lifts their finger
      // (whether 50ms later or 1s later), WebView synthesizes a click directly onto the newly
      // visible overlay backdrop/buttons, immediately closing the modal unless blocked.
      let overlayOpenedAt = 0;
      let suppressClickAfterCanvasOpen = false;
      let suppressClickUntil = 0;
      let suppressOpeningReleased = false;
      let clearSuppressTimer = null;
      let suppressSafetyTimer = null;

      function clearGhostClickShield() {
        suppressClickAfterCanvasOpen = false;
        suppressClickUntil = 0;
        suppressOpeningReleased = false;
        if (clearSuppressTimer) { clearTimeout(clearSuppressTimer); clearSuppressTimer = null; }
        if (suppressSafetyTimer) { clearTimeout(suppressSafetyTimer); suppressSafetyTimer = null; }
      }

      function markCanvasOverlayOpened() {
        overlayOpenedAt = performance.now();
        suppressClickAfterCanvasOpen = true;
        suppressOpeningReleased = false;
        suppressClickUntil = overlayOpenedAt + 380;
        if (clearSuppressTimer) { clearTimeout(clearSuppressTimer); clearSuppressTimer = null; }
        if (suppressSafetyTimer) clearTimeout(suppressSafetyTimer);
        suppressSafetyTimer = setTimeout(() => {
          suppressClickAfterCanvasOpen = false;
          suppressOpeningReleased = false;
          suppressSafetyTimer = null;
        }, 650);
      }

      function markOverlayOpened() {
        overlayOpenedAt = performance.now();
      }

      function canBackdropCloseOverlay() {
        if (suppressClickAfterCanvasOpen) return false;
        const now = performance.now();
        return now >= suppressClickUntil && (now - overlayOpenedAt) >= 280;
      }

      function releaseGhostClickShield() {
        if (!suppressClickAfterCanvasOpen || suppressOpeningReleased) return;
        suppressOpeningReleased = true;
        suppressClickUntil = Math.max(suppressClickUntil, performance.now() + 200);
        if (clearSuppressTimer) clearTimeout(clearSuppressTimer);
        clearSuppressTimer = setTimeout(() => {
          suppressClickAfterCanvasOpen = false;
          suppressOpeningReleased = false;
          clearSuppressTimer = null;
        }, 200);
      }

      // A new deliberate pointerdown inside an open menu proves the opening finger is gone,
      // so immediately disarm the ghost-click shield and never eat real button/reward taps.
      window.addEventListener('pointerdown', () => {
        if ((suppressClickAfterCanvasOpen || suppressClickUntil > 0) && (performance.now() - overlayOpenedAt) >= 70) {
          clearGhostClickShield();
        }
      }, true);
      window.addEventListener('pointerup', releaseGhostClickShield, true);
      window.addEventListener('pointercancel', releaseGhostClickShield, true);
      window.addEventListener('touchend', releaseGhostClickShield, true);

      document.addEventListener('click', (e) => {
        if (suppressClickAfterCanvasOpen || performance.now() < suppressClickUntil) {
          const tgt = e.target;
          if (tgt && typeof tgt.closest === 'function' && tgt.closest('#heroEnterBtn, #pickHelaineBtn, #pickBanBtn, #heroSelectScreen .hero-enter-btn')) {
            return;
          }
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
        }
      }, true);

      function applyLocalization() {
        const t = tr();
        document.documentElement.lang = state.lang;
        const TITLE_PLAY_LABELS = { tr: 'OYNA', en: 'PLAY', de: 'SPIELEN', fr: 'JOUER' };
        const TITLE_ART_BY_LANG = {
          en: './assets/aistudio/image_576f319d_4b0b92b7.jpg',
          tr: './assets/aistudio/title_screen_tr.webp',
          de: './assets/aistudio/title_screen_de.webp',
          fr: './assets/aistudio/title_screen_fr.webp',
        };
        const TITLE_BTN_TEXT_BY_LANG = {
          en: './assets/aistudio/btn_text_en.png',
          tr: './assets/aistudio/btn_text_tr.png',
          de: './assets/aistudio/btn_text_de.png',
          fr: './assets/aistudio/btn_text_fr.png',
        };
        const targetArt = TITLE_ART_BY_LANG[state.lang] || TITLE_ART_BY_LANG.en;
        const targetBtnText = TITLE_BTN_TEXT_BY_LANG[state.lang] || TITLE_BTN_TEXT_BY_LANG.en;
        const titleArtNode = document.querySelector('#titleScreen .title-art');
        const currentArtBase = (titleArtNode?.getAttribute('src') || '').replace(/[?&]_rt=\d+/, '');
        if (titleArtNode && currentArtBase !== targetArt) {
          titleArtNode.setAttribute('src', targetArt);
        }
        const titleArtBgNode = document.getElementById('titleArtBg');
        const currentBgBase = (titleArtBgNode?.getAttribute('src') || '').replace(/[?&]_rt=\d+/, '');
        if (titleArtBgNode && currentBgBase !== targetArt) {
          titleArtBgNode.setAttribute('src', targetArt);
        }
        const titlePlayTextCutout = document.getElementById('titlePlayTextCutout');
        const currentBtnBase = (titlePlayTextCutout?.getAttribute('src') || '').replace(/[?&]_rt=\d+/, '');
        if (titlePlayTextCutout && currentBtnBase !== targetBtnText) {
          titlePlayTextCutout.setAttribute('src', targetBtnText);
        }
        const playWord = TITLE_PLAY_LABELS[state.lang] || 'PLAY';
        if (dom.titlePlayBtn) {
          dom.titlePlayBtn.setAttribute('aria-label', playWord);
          dom.titlePlayBtn.setAttribute('data-play-label', playWord);
        }
        const langUpper = String(state.lang || 'en').toUpperCase();
        const titleLangCode = document.getElementById('titleLangCode');
        if (titleLangCode) titleLangCode.textContent = langUpper;
        const heroLangCode = document.getElementById('heroLangCode');
        if (heroLangCode) heroLangCode.textContent = langUpper;
        document.querySelectorAll('[data-title-lang]').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-title-lang') === state.lang);
        });
        document.querySelectorAll('[data-hero-lang]').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-hero-lang') === state.lang);
        });
        if (typeof layoutTitlePlayHotspot === 'function') layoutTitlePlayHotspot();
        if (dom.heroSelectTitle) dom.heroSelectTitle.textContent = t.chooseHero;
        if (dom.heroSelectSub) dom.heroSelectSub.textContent = t.chooseHeroSub;
        if (dom.helaineBuffTitle) dom.helaineBuffTitle.textContent = t.helaineBuff;
        if (dom.helaineBuffSub) dom.helaineBuffSub.textContent = t.buffSub;
        if (dom.banBuffTitle) dom.banBuffTitle.textContent = t.banBuff;
        if (dom.banBuffSub) dom.banBuffSub.textContent = t.buffSub;
        if (dom.heroEnterBtn) dom.heroEnterBtn.textContent = t.enterGame;
        if (dom.albumTitle) dom.albumTitle.textContent = t.dragonsTitle;
        if (dom.tabDragonsBtn) dom.tabDragonsBtn.textContent = t.tabs.dragons;
        if (dom.tabTeamBtn) dom.tabTeamBtn.textContent = t.tabs.team;
        if (dom.settingsTitle) dom.settingsTitle.textContent = t.settingsTitle;
        if (dom.changeHeroBtn) dom.changeHeroBtn.textContent = t.change;
        if (dom.watchAdGoldBtn) {
          dom.watchAdGoldBtn.textContent = (state && state.noAdsPurchased && typeof t.watchAdBtnNoAds === 'function')
            ? t.watchAdBtnNoAds(AD_GOLD_REWARD)
            : t.watchAdBtn;
        }
        if (dom.watchAdGoldSub) dom.watchAdGoldSub.textContent = t.notEnoughForHero;
        if (dom.promoTitle) dom.promoTitle.textContent = t.promoTitle;
        if (dom.promoSub) dom.promoSub.textContent = t.promoSub;
        if (dom.promoRedeemBtn) dom.promoRedeemBtn.textContent = t.promoRedeem;
        if (dom.shopPromoBtnLabel) dom.shopPromoBtnLabel.textContent = t.promoTitle;
        if (dom.shopTitle) dom.shopTitle.textContent = t.shopTitle;
        if (dom.shopFoodTitle) dom.shopFoodTitle.textContent = t.shopFoodTitle;
        if (dom.shopPackTitle) dom.shopPackTitle.textContent = t.shopPackTitle;
        if (dom.shopSoonNote) dom.shopSoonNote.textContent = t.shopSoonNote;
        if (dom.privacyOpenBtn) dom.privacyOpenBtn.textContent = t.privacyBtn;
        if (dom.privacyTitle) dom.privacyTitle.textContent = t.privacyTitle;
        if (dom.privacyBody) dom.privacyBody.textContent = t.privacyBody;
        if (dom.settingsLangLabel) dom.settingsLangLabel.textContent = t.language;
        if (dom.settingsBlockStyleLabel) dom.settingsBlockStyleLabel.textContent = t.blockStyle;
        if (dom.settingsStyleMenu) dom.settingsStyleMenu.setAttribute('aria-label', t.blockStyle);
        if (dom.settingsHudFrameLabel) dom.settingsHudFrameLabel.textContent = t.hudFrameStyle || 'Portrait Frame';
        if (typeof syncHudFrameUI === 'function') syncHudFrameUI();
        if (dom.bspTitle) dom.bspTitle.textContent = t.pickBlockStyleTitle;
        if (dom.bspSub) dom.bspSub.textContent = t.pickBlockStyleSub;
        if (dom.bspConfirmBtn) dom.bspConfirmBtn.textContent = t.pickBlockStyleConfirm;
        if (dom.settingsMusicLabel) dom.settingsMusicLabel.textContent = t.music;
        if (dom.settingsSfxLabel) dom.settingsSfxLabel.textContent = t.sfx;
        if (dom.settingsVibLabel) dom.settingsVibLabel.textContent = t.vibration;
        if (dom.adTitle) dom.adTitle.textContent = t.adTitle;
        if (dom.adSubText) dom.adSubText.textContent = t.adSub;
        if (dom.questsTitle) dom.questsTitle.textContent = t.questsTitle;
        if (dom.qTabDailyBtn) dom.qTabDailyBtn.textContent = t.questTabs.daily;
        if (dom.qTabSeasonBtn) dom.qTabSeasonBtn.textContent = t.questTabs.season;
        if (dom.badgesTitle) dom.badgesTitle.textContent = t.badgesTitle;
        if (dom.notificationsTitle) dom.notificationsTitle.textContent = t.notifTitle || 'BİLDİRİMLER';
        if (dom.notifClearBtn) dom.notifClearBtn.textContent = t.notifClear || 'TEMİZLE';
        if (dom.heroBackBtn) dom.heroBackBtn.textContent = `← ${t.backBtn}`;
        if (dom.heroEnterHint) dom.heroEnterHint.textContent = t.enterGameHint;
        if (dom.switchAccountBtn) dom.switchAccountBtn.textContent = t.switchAccount;
        if (dom.logoutBtn) dom.logoutBtn.textContent = t.logOut;
        if (dom.deleteAccountBtn) dom.deleteAccountBtn.textContent = t.deleteAccount;
        if (dom.delTitle) dom.delTitle.textContent = t.delTitle;
        if (dom.delWarnText) dom.delWarnText.textContent = t.delWarn;
        if (dom.delCaptchaLabel) dom.delCaptchaLabel.textContent = t.delCaptchaLabel;
        if (dom.delCancelBtn) dom.delCancelBtn.textContent = t.delCancelBtn;
        if (dom.delConfirmBtn) dom.delConfirmBtn.textContent = delBusy ? t.delDeleting : t.delConfirmBtn;
        if (dom.restartConfirmTitle) dom.restartConfirmTitle.textContent = t.restartConfirmTitle;
        if (dom.restartConfirmBody) dom.restartConfirmBody.textContent = t.restartConfirmBody;
        if (dom.restartConfirmNoBtn) dom.restartConfirmNoBtn.textContent = t.restartNo;
        if (dom.restartConfirmYesBtn) dom.restartConfirmYesBtn.textContent = t.restartYes;
        if (dom.authBackToHeroBtn) {
          dom.authBackToHeroBtn.textContent = `← ${state.authReturnTo === 'TITLE' ? t.authBackToTitle : t.authBackToHero}`;
        }
        if (dom.titleSignInLabel) dom.titleSignInLabel.textContent = t.titleSignInBtn;
        if (dom.titleSignInBtn) {
          dom.titleSignInBtn.setAttribute('aria-label', t.titleSignInBtn);
          dom.titleSignInBtn.style.display = hasActiveAuthUser() ? 'none' : 'inline-flex';
        }
        if (dom.authGuestBtn) dom.authGuestBtn.textContent = t.authGuestBtn;
        if (dom.nickBackToHeroBtn) dom.nickBackToHeroBtn.textContent = `← ${t.authBackToHero}`;
        if (dom.authFootnote) dom.authFootnote.textContent = state.introMandatoryAuth ? t.authGuestNote : t.authFootnote;
        if (typeof syncIntroOverlayUI === 'function') syncIntroOverlayUI();
        if (dom.authTabSignIn) dom.authTabSignIn.textContent = t.authTabSignIn;
        if (dom.authTabSignUp) dom.authTabSignUp.textContent = t.authTabSignUp;
        if (dom.authEmailInput) dom.authEmailInput.placeholder = t.authEmailPlaceholder;
        if (dom.authPasswordInput) dom.authPasswordInput.placeholder = t.authPasswordPlaceholder;
        if (dom.authForgotBtn) dom.authForgotBtn.textContent = t.authForgotBtn;
        if (dom.authDividerText) dom.authDividerText.textContent = t.authDivider;
        if (dom.authPasswordToggleBtn && dom.authPasswordInput) {
          const isShown = dom.authPasswordInput.type === 'text';
          dom.authPasswordToggleBtn.setAttribute('aria-label', isShown ? t.authHidePassword : t.authShowPassword);
        }
        if (dom.nickReplayBtn) {
          dom.nickReplayBtn.setAttribute('title', t.nickVoiceTitle);
          dom.nickReplayBtn.setAttribute('aria-label', t.nickVoiceAria);
        }
        if (dom.nickLangBtn) dom.nickLangBtn.setAttribute('aria-label', t.authLangAria);
        if (dom.nickLangMenu) dom.nickLangMenu.setAttribute('aria-label', t.authSelectLangAria);
        const titleLangBtnEl = document.getElementById('titleLangBtn');
        const titleLangMenuEl = document.getElementById('titleLangMenu');
        const heroLangBtnEl = document.getElementById('heroLangBtn');
        const heroLangMenuEl = document.getElementById('heroLangMenu');
        if (titleLangBtnEl) titleLangBtnEl.setAttribute('aria-label', t.authLangAria);
        if (titleLangMenuEl) titleLangMenuEl.setAttribute('aria-label', t.authSelectLangAria);
        if (heroLangBtnEl) heroLangBtnEl.setAttribute('aria-label', t.authLangAria);
        if (heroLangMenuEl) heroLangMenuEl.setAttribute('aria-label', t.authSelectLangAria);
        const PORTRAIT_LOCK_COPY = {
          tr: { title: 'DİKEY MODA ÇEVİR', sub: '8×8 Dragons dikey kullanım için tasarlandı. Lütfen cihazını dik konuma getir.' },
          en: { title: 'ROTATE TO PORTRAIT', sub: '8×8 Dragons is designed for vertical play. Please rotate your device upright.' },
          de: { title: 'HOCHFORMAT DREHEN', sub: '8×8 Dragons ist für das Hochformat optimiert. Bitte drehe dein Gerät senkrecht.' },
          fr: { title: 'MODE PORTRAIT', sub: '8×8 Dragons est conçu pour jouer à la verticale. Veuillez tourner votre appareil.' },
        };
        const plCopy = PORTRAIT_LOCK_COPY[state.lang] || PORTRAIT_LOCK_COPY.en;
        const plTitle = document.getElementById('portraitLockTitle');
        const plSub = document.getElementById('portraitLockSub');
        if (plTitle) plTitle.textContent = plCopy.title;
        if (plSub) plSub.textContent = plCopy.sub;
        document.querySelectorAll('.auth-lang-bar').forEach((el) => el.setAttribute('aria-label', t.authLangAria));
        document.querySelectorAll('.auth-lang-btn').forEach((btn) => {
          const isAct = btn.getAttribute('data-auth-lang') === state.lang;
          btn.classList.toggle('active', isAct);
          btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        renderHeroSelectCards();
        syncAuthScreenUI();
        syncNicknameScreenUI();
        if (state.modal === 'QUESTS') renderQuestsOverlay();
        syncSettingsUI();
      }

      const VALID_SCREENS = new Set(['TITLE', 'LOADING', 'HERO_SELECT', 'AUTH', 'NICKNAME', 'PLAYING']);
      function setScreen(screenName) {
        const nextScreen = VALID_SCREENS.has(screenName) ? screenName : 'TITLE';
        state.screen = nextScreen;
        clearGhostClickShield();
        dom.titleScreen.classList.toggle('active', nextScreen === 'TITLE');
        if (nextScreen === 'TITLE' && typeof layoutTitlePlayHotspot === 'function') layoutTitlePlayHotspot();
        if (nextScreen === 'TITLE' && dom.titleSignInBtn) {
          dom.titleSignInBtn.style.display = hasActiveAuthUser() ? 'none' : 'inline-flex';
        }
        if (nextScreen !== 'TITLE') dom.titleScreen.classList.remove('title-leaving');
        if (nextScreen !== 'TITLE' && nextScreen !== 'LOADING' && titlePlayTimer) {
          clearTimeout(titlePlayTimer);
          titlePlayTimer = null;
          titlePlayTransitioning = false;
        }
        if (dom.loadingScreen) {
          dom.loadingScreen.classList.toggle('active', nextScreen === 'LOADING');
          if (nextScreen !== 'LOADING') {
            dom.loadingScreen.classList.remove('loading-cinematic-enter', 'is-surging');
          }
        }
        dom.heroSelectScreen.classList.toggle('active', nextScreen === 'HERO_SELECT');
        if (nextScreen !== 'HERO_SELECT') dom.heroSelectScreen.classList.remove('cinematic-reveal');
        if (dom.authScreen) dom.authScreen.classList.toggle('active', nextScreen === 'AUTH');
        if (dom.nicknameScreen) {
          dom.nicknameScreen.classList.toggle('active', nextScreen === 'NICKNAME');
          if (nextScreen !== 'NICKNAME') dom.nicknameScreen.classList.remove('cinematic-reveal');
        }
        if (nextScreen !== 'PLAYING') {
          state.drag = null;
          state.bombMode = false;
        }
        if (nextScreen !== 'NICKNAME') {
          if (typeof setNickLangMenuOpen === 'function') setNickLangMenuOpen(false);
          if (typeof detachNickAutoplayRetry === 'function') detachNickAutoplayRetry();
          try { sound.stopNickVoice(); } catch (_) {}
        }
        if (nextScreen === 'HERO_SELECT') {
          renderHeroSelectCards();
        }
        if (nextScreen === 'AUTH') {
          try { sound.stopNickVoice(); } catch (_) {}
          syncAuthScreenUI();
          try {
            const hId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
            sound.preloadNickVoices(hId, state.lang);
          } catch (_) {}
        }
        if (nextScreen === 'NICKNAME') {
          try { sound.stopNickVoice(); } catch (_) {}
          const hId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
          pickAndPlayNickLine(hId, false);
        }
        if (nextScreen === 'LOADING' || nextScreen === 'PLAYING') {
          if (nextScreen === 'PLAYING' && _pendingShardGiftPopup && state.introPhase === 'NONE') {
            setTimeout(() => { if (state.screen === 'PLAYING') openCostumeShardGiftOverlay(); }, 350);
          }
          try { ensureGameplaySpritesPreloaded(); } catch (_) {}
        }
        if (nextScreen === 'PLAYING') {
          if (typeof computeLayout === 'function') {
            try { computeLayout(); } catch (_) {}
            requestAnimationFrame(() => {
              if (state.screen === 'PLAYING') {
                try { computeLayout(); } catch (_) {}
              }
            });
          }
          try { sound.preloadVoices(); } catch (_) {}
          if (state.introPhase === 'NONE' && state.introDone && !state.introPendingBlockPicker && !hasChosenBlockStyle() && state.introPostAuthDone) {
            setTimeout(() => {
              if (state.screen === 'PLAYING' && state.introPhase === 'NONE' && !hasChosenBlockStyle() && state.modal === 'NONE') {
                openBlockStylePicker();
              }
            }, 90);
          }
        }
        if (typeof syncIntroOverlayUI === 'function') syncIntroOverlayUI();
      }

      let _lastIntroBarVisible = null;
      function syncIntroOverlayUI() {
        const t = tr();
        const isPlayingIntro = state.screen === 'PLAYING' && state.introPhase !== 'NONE';
        const showSkip = isPlayingIntro && state.introPhase !== 'SUMMON_CINE';
        const showStep = isPlayingIntro && (state.introPhase === 'GUIDED' || state.introPhase === 'TRAP');
        const showBar = showSkip || showStep;
        if (dom.introGuideBar) {
          dom.introGuideBar.classList.toggle('active', showBar);
        }
        if (dom.introSkipBtn) {
          dom.introSkipBtn.classList.toggle('active', showSkip);
          dom.introSkipBtn.textContent = t.introSkip;
        }
        if (dom.introStepPill) {
          if (isPlayingIntro && state.introPhase === 'GUIDED') {
            const p1 = state.tray && state.tray[1];
            const needsRot = Boolean(p1 && !p1.used && p1.rotatable && p1.requiresRotate);
            const stepNo = Math.min(5, state.introStep + 1);
            dom.introStepPill.textContent = needsRot && typeof t.introRotateHint === 'function'
              ? t.introRotateHint(stepNo, 5)
              : t.introStepHint(stepNo, 5);
            dom.introStepPill.classList.add('active');
          } else if (isPlayingIntro && state.introPhase === 'TRAP') {
            dom.introStepPill.textContent = t.introTrapHint;
            dom.introStepPill.classList.add('active');
          } else {
            dom.introStepPill.classList.remove('active');
          }
        }
        if (_lastIntroBarVisible !== showBar) {
          _lastIntroBarVisible = showBar;
          if (typeof computeLayout === 'function') computeLayout();
        }
        if (dom.introSummonOverlay) {
          const showPrompt = isPlayingIntro && state.introPhase === 'SUMMON_PROMPT';
          dom.introSummonOverlay.classList.toggle('active', showPrompt);
          if (dom.introSummonTitle) dom.introSummonTitle.textContent = t.introSummonTitle;
          if (dom.introSummonSub) dom.introSummonSub.textContent = t.introSummonSub;
          if (dom.introSummonBtnLabel) dom.introSummonBtnLabel.textContent = t.introSummonBtn;
        }
      }
      window.syncIntroOverlayUI = syncIntroOverlayUI;

      function openMandatoryPostGameOverAuth() {
        state.introMandatoryAuth = true;
        state.authMode = 'signup';
        setAuthError('');
        setAuthInfo('');
        state.modal = 'NONE';
        setScreen('AUTH');
        syncAuthScreenUI();
      }
      window.openMandatoryPostGameOverAuth = openMandatoryPostGameOverAuth;

      function openPostIntroHeroSelect() {
        state.modal = 'NONE';
        state.heroSelectOrigin = 'POST_INTRO';
        state.heroDraftId = null;
        if (dom.heroQuoteBox) dom.heroQuoteBox.classList.remove('show');
        if (dom.heroSelectScreen) dom.heroSelectScreen.classList.add('cinematic-reveal');
        renderHeroSelectCards();
        setScreen('HERO_SELECT');
      }
      window.openPostIntroHeroSelect = openPostIntroHeroSelect;

      function getHeroEntryForSelect(heroId) {
        syncActiveHeroToProgress();
        const key = heroId === 'ban' ? 'ban' : 'helaine';
        const saved = state.heroProgress && state.heroProgress[key];
        const lv = Math.max(1, Math.min(100, Number(saved?.level) || 1));
        const exp = Math.max(0, Number(saved?.exp) || 0);
        const alloc = normalizeAlloc(saved?.alloc, HERO_STAT_SOFT_CAP);
        const stats = computeHeroStats(key, lv, alloc);
        const base = HERO_STAT_BASE[key];
        const need = getHeroExpToNext(lv);
        const xpPct = lv >= 100 ? 100 : (need > 0 ? Math.min(100, Math.round((exp / need) * 100)) : 0);
        return { key, lv, exp, need, xpPct, alloc, stats, base };
      }

      function buildHeroCardDossierHtml(heroId) {
        const t = tr();
        const isBan = heroId === 'ban';
        const info = getHeroEntryForSelect(heroId);
        const { lv, xpPct, alloc, stats, base } = info;
        const hero = HEROES[heroId];
        const role = isBan ? t.banRole : t.helaineRole;
        const buffTitle = isBan ? t.banBuff : t.helaineBuff;
        const synTxt = isBan ? t.synergyAtk : t.synergyHp;
        const isCurrentActive = state.heroSelectOrigin === 'SETTINGS' && state.selectedHero === heroId;
        const statMax = { hp: 13500, atk: 1800, def: 1450, spd: 760 };
        const statMeta = [
          { k: 'hp',  label: 'HP',  val: stats.hp,  growth: base.hp[1],  pt: alloc.hp },
          { k: 'atk', label: 'ATK', val: stats.atk, growth: base.atk[1], pt: alloc.atk },
          { k: 'def', label: 'DEF', val: stats.def, growth: base.def[1], pt: alloc.def },
          { k: 'spd', label: 'SPD', val: stats.spd, growth: base.spd[1], pt: alloc.spd }
        ];
        return `
          ${isCurrentActive ? `<div class="hero-state-note">${t.activeHeroTag}</div>` : ''}
          <div class="hero-dossier-top">
            <span class="hero-role-kicker">${role}</span>
          </div>
          <div class="hero-name-row">
            <span class="hero-card-name" lang="en">${hero.name.toLocaleUpperCase('en-US')}</span>
            <span class="hero-card-lv">Lv. ${lv}</span>
          </div>
          <div class="hero-card-xp"><div class="hero-card-xp-fill" style="width:${xpPct}%"></div></div>
          <div class="hero-stats-grid">
            ${statMeta.map((s) => {
              const pct = Math.max(12, Math.min(100, Math.round((s.val / statMax[s.k]) * 100)));
              const ptTag = s.pt > 0 ? ` (+${s.pt})` : '';
              const drTag = s.k === 'def' ? ` <small style="opacity:0.78;font-weight:800;">(${Math.round((s.val / (500 + s.val)) * 100)}%)</small>` : '';
              return `
                <div class="hero-stat-item">
                  <div class="hero-stat-head">
                    <span class="hero-stat-key ${s.k}">${s.label}</span>
                    <span class="hero-stat-val">${s.val}${drTag}${ptTag}</span>
                  </div>
                  <div class="hero-stat-track"><div class="hero-stat-fill ${s.k}" style="width:${pct}%"></div></div>
                  <div class="hero-stat-growth">+${s.growth}${t.perLevel}</div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="hero-cp-row">
            <div class="hero-buff-line">${buffTitle}</div>
            <div class="hero-cp-val">CP ${stats.cp}</div>
          </div>
          <div class="hero-buff-sub">${t.buffSub} · ${synTxt}</div>
        `;
      }

      function renderHeroSelectCards() {
        const activeDraft = state.heroDraftId;
        if (dom.pickHelaineBtn) dom.pickHelaineBtn.classList.toggle('selected', activeDraft === 'helaine');
        if (dom.pickBanBtn) dom.pickBanBtn.classList.toggle('selected', activeDraft === 'ban');
        const cardsWrap = dom.pickHelaineBtn && dom.pickHelaineBtn.parentElement;
        if (cardsWrap) cardsWrap.classList.toggle('has-selection', Boolean(activeDraft));
        if (dom.heroEnterBtn) {
          dom.heroEnterBtn.disabled = !activeDraft;
          if (activeDraft) dom.heroEnterBtn.removeAttribute('disabled');
        }
        if (dom.heroEnterHint) dom.heroEnterHint.style.display = activeDraft ? 'none' : 'block';
        if (dom.heroBackBtn) dom.heroBackBtn.classList.toggle('show', state.heroSelectOrigin !== 'POST_INTRO');
        if (dom.helaineCardMeta) dom.helaineCardMeta.innerHTML = buildHeroCardDossierHtml('helaine');
        if (dom.banCardMeta) dom.banCardMeta.innerHTML = buildHeroCardDossierHtml('ban');
      }

      function syncAuthScreenUI() {
        const t = tr();
        const isSignUp = state.authMode === 'signup';
        const authApi = window.DragonsAuth;
        const curUser = authApi && typeof authApi.getUser === 'function' ? authApi.getUser() : null;
        if (dom.authTitle) dom.authTitle.textContent = isSignUp ? t.authTitleSignUp : t.authTitleSignIn;
        if (dom.authSubtitle) dom.authSubtitle.textContent = isSignUp ? t.authSubSignUp : t.authSubSignIn;
        if (dom.authTabSignIn) {
          dom.authTabSignIn.classList.toggle('active', !isSignUp);
          dom.authTabSignIn.setAttribute('aria-selected', String(!isSignUp));
        }
        if (dom.authTabSignUp) {
          dom.authTabSignUp.classList.toggle('active', isSignUp);
          dom.authTabSignUp.setAttribute('aria-selected', String(isSignUp));
        }
        if (dom.authEmailSubmitBtn) {
          dom.authEmailSubmitBtn.disabled = state.authBusy;
          dom.authEmailSubmitBtn.textContent = state.authBusy
            ? t.authConnecting
            : (isSignUp ? t.authEmailSubmitSignUp : t.authEmailSubmitSignIn);
        }
        if (dom.authPasswordInput) {
          dom.authPasswordInput.setAttribute('autocomplete', isSignUp ? 'new-password' : 'current-password');
        }
        if (dom.authForgotRow) dom.authForgotRow.style.display = isSignUp ? 'none' : 'flex';
        if (dom.authForgotBtn) dom.authForgotBtn.disabled = state.authBusy;
        if (dom.authGoogleBtn) dom.authGoogleBtn.disabled = state.authBusy;
        if (dom.authGoogleBtnText) {
          dom.authGoogleBtnText.textContent = state.authBusy
            ? t.authConnecting
            : (isSignUp ? t.authGoogleSignUp : t.authGoogleSignIn);
        }
        document.querySelectorAll('.auth-lang-btn').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-auth-lang') === state.lang);
        });
        if (dom.authSelectedSummary) {
          if (state.selectedHero === 'helaine' || state.selectedHero === 'ban') {
            const hero = HEROES[state.selectedHero];
            const info = getHeroEntryForSelect(state.selectedHero);
            dom.authSelectedSummary.style.display = 'flex';
            if (dom.authHeroThumb) dom.authHeroThumb.src = (typeof getHeroDisplayImg === 'function' ? getHeroDisplayImg(state.selectedHero) : hero.eggImg);
            if (dom.authHeroLabel) dom.authHeroLabel.textContent = `${hero.name} · Lv. ${info.lv} · CP ${info.stats.cp}`;
          } else {
            dom.authSelectedSummary.style.display = 'none';
          }
        }
        if (dom.authScreen) dom.authScreen.classList.toggle('auth-mandatory', Boolean(state.introMandatoryAuth));
        if (state.introMandatoryAuth && dom.authSubtitle) {
          dom.authSubtitle.textContent = t.authMandatorySub;
        }
        if (dom.authFootnote) {
          dom.authFootnote.textContent = state.introMandatoryAuth ? t.authGuestNote : t.authFootnote;
        }
        if (dom.authGuestBtn) {
          dom.authGuestBtn.textContent = t.authGuestBtn;
          dom.authGuestBtn.style.display = state.introMandatoryAuth ? 'block' : 'none';
          dom.authGuestBtn.disabled = state.authBusy;
        }
        if (dom.authBackToHeroBtn) {
          dom.authBackToHeroBtn.style.display = state.introMandatoryAuth ? 'none' : 'inline-block';
          dom.authBackToHeroBtn.textContent = `← ${state.authReturnTo === 'TITLE' ? t.authBackToTitle : t.authBackToHero}`;
        }
      }

      function setAuthError(msg) {
        if (dom.authInfoBox) { dom.authInfoBox.textContent = ''; dom.authInfoBox.classList.remove('show'); }
        if (!dom.authErrorBox) return;
        if (msg) {
          dom.authErrorBox.textContent = msg;
          dom.authErrorBox.classList.add('show');
        } else {
          dom.authErrorBox.textContent = '';
          dom.authErrorBox.classList.remove('show');
        }
      }

      function setAuthInfo(msg) {
        if (dom.authErrorBox) { dom.authErrorBox.textContent = ''; dom.authErrorBox.classList.remove('show'); }
        if (!dom.authInfoBox) return;
        if (msg) {
          dom.authInfoBox.textContent = msg;
          dom.authInfoBox.classList.add('show');
        } else {
          dom.authInfoBox.textContent = '';
          dom.authInfoBox.classList.remove('show');
        }
      }

      let nickCheckTimer = null;
      let nickVerifiedValue = '';
      let nickBusy = false;
      let nickDialogueIdx = 1;

      function getCurrentNickDialogueText(isBan, idx) {
        const t = tr();
        const arr = isBan ? t.nickBanDialogues : t.nickHelaineDialogues;
        if (Array.isArray(arr) && arr[idx - 1]) return arr[idx - 1];
        return isBan ? t.nickBanDialogue : t.nickHelaineDialogue;
      }

      let nickAutoplayCleanup = null;
      function detachNickAutoplayRetry() {
        if (nickAutoplayCleanup) {
          nickAutoplayCleanup();
          nickAutoplayCleanup = null;
        }
      }
      function attachNickAutoplayRetry(hId, langCode, idx) {
        detachNickAutoplayRetry();
        const handler = () => {
          detachNickAutoplayRetry();
          if (state.screen === 'NICKNAME') {
            try { sound.playNickVoice(hId, langCode, idx); } catch (_) {}
          }
        };
        document.addEventListener('pointerdown', handler, { once: true, capture: true });
        document.addEventListener('keydown', handler, { once: true, capture: true });
        nickAutoplayCleanup = () => {
          document.removeEventListener('pointerdown', handler, { capture: true });
          document.removeEventListener('keydown', handler, { capture: true });
        };
      }

      let nickPreloadTimer = null;
      function pickAndPlayNickLine(heroId, cycleNext) {
        const hId = heroId === 'ban' ? 'ban' : 'helaine';
        const lang = state.lang;
        if (cycleNext) {
          nickDialogueIdx = (nickDialogueIdx % 3) + 1;
        } else {
          nickDialogueIdx = Math.floor(Math.random() * 3) + 1;
        }
        const chosenIdx = nickDialogueIdx;
        syncNicknameScreenUI();
        detachNickAutoplayRetry();
        if (nickPreloadTimer) clearTimeout(nickPreloadTimer);
        try {
          sound.playNickVoice(hId, lang, chosenIdx, () => {
            if (state.screen === 'NICKNAME') {
              attachNickAutoplayRetry(hId, lang, chosenIdx);
            }
          });
        } catch (_) {}
        nickPreloadTimer = setTimeout(() => {
          if (state.screen === 'NICKNAME' && state.lang === lang) {
            try { sound.preloadNickVoices(hId, lang); } catch (_) {}
          }
        }, 180);
      }

      function syncNicknameScreenUI() {
        const t = tr();
        const isBan = state.selectedHero === 'ban';
        const hero = HEROES[isBan ? 'ban' : 'helaine'];
        if (dom.nicknameScreen) {
          dom.nicknameScreen.classList.toggle('hero-ban', isBan);
          dom.nicknameScreen.classList.toggle('hero-helaine', !isBan);
        }
        if (dom.nickHeroBg) dom.nickHeroBg.src = hero.cardImg;
        if (dom.nickHeroAvatar) dom.nickHeroAvatar.src = hero.cardImg;
        if (dom.nickSpeaker) dom.nickSpeaker.textContent = hero.name.toLocaleUpperCase('en-US');
        if (dom.nickDialogue) dom.nickDialogue.textContent = `"${getCurrentNickDialogueText(isBan, nickDialogueIdx)}"`;
        if (dom.nickInput) dom.nickInput.placeholder = t.nickPlaceholder;
        if (dom.nickRandomBtn) {
          dom.nickRandomBtn.textContent = t.nickRandom;
          dom.nickRandomBtn.disabled = nickBusy;
        }
        if (dom.nickRulesText) dom.nickRulesText.textContent = t.nickRules;
        if (dom.nickConfirmBtn) {
          dom.nickConfirmBtn.textContent = nickBusy ? t.nickClaiming : t.nickConfirm;
          const cur = (dom.nickInput ? dom.nickInput.value : '').trim().toUpperCase();
          const isReservedTry = cur === 'BAN' || cur === 'HELAINE';
          dom.nickConfirmBtn.disabled = nickBusy || !cur || (!isReservedTry && cur !== nickVerifiedValue);
        }
        if (dom.nickCount && dom.nickInput) {
          dom.nickCount.textContent = `${dom.nickInput.value.length}/9`;
        }
        if (dom.nickLangCode) {
          dom.nickLangCode.textContent = String(state.lang || 'en').toUpperCase();
        }
        document.querySelectorAll('.nick-lang-option').forEach((opt) => {
          const isActive = opt.getAttribute('data-nick-lang') === state.lang;
          opt.classList.toggle('active', isActive);
          opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }

      function setNickLangMenuOpen(open) {
        if (!dom.nickLangWrap || !dom.nickLangBtn) return;
        const isOpen = Boolean(open);
        dom.nickLangWrap.classList.toggle('open', isOpen);
        dom.nickLangBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }

      function setNickStatus(msg, kind) {
        if (!dom.nickStatusBox) return;
        dom.nickStatusBox.textContent = msg || '';
        dom.nickStatusBox.className = `nick-status${kind ? ' ' + kind : ''}`;
      }

      const lastHeroQuoteIdx = { helaine: 0, ban: 0 };
      function selectHero(heroId) {
        sound.unlock();
        const hero = HEROES[heroId];
        if (!hero) return;
        // Click ONLY highlights/previews and unlocks the Enter Game button — NEVER auto-starts!
        state.heroDraftId = heroId;
        renderHeroSelectCards();
        const t = tr();
        const qList = heroId === 'ban' ? t.heroBanQuotes : t.heroHelaineQuotes;
        const prev = lastHeroQuoteIdx[heroId] || 0;
        const candidates = [1, 2, 3].filter((n) => n !== prev);
        const idx = candidates[Math.floor(Math.random() * candidates.length)];
        lastHeroQuoteIdx[heroId] = idx;
        const quoteText = (Array.isArray(qList) && qList[idx - 1]) ? qList[idx - 1] : hero.quotes[0];
        dom.heroQuoteBox.textContent = `"${quoteText}"`;
        dom.heroQuoteBox.classList.add('show');
        sound.playHeroVoice(heroId, idx, state.lang);
        setTimeout(() => {
          if (state.screen === 'HERO_SELECT' && state.heroDraftId === heroId) {
            try { sound.preloadNickVoices(heroId, state.lang); } catch (_) {}
          }
        }, 220);
        haptic(22);
      }

      function confirmSelectedHero() {
        const chosen = state.heroDraftId;
        if (chosen !== 'helaine' && chosen !== 'ban') return;
        try { sound.stopNickVoice(); } catch (_) {}
        const previousHero = state.selectedHero;
        const isSwitchingFromSettings = state.heroSelectOrigin === 'SETTINGS' && previousHero && previousHero !== chosen;
        if (isSwitchingFromSettings && !state.unlimitedGold && state.gold < HERO_CHANGE_COST) {
          sound.playInvalid();
          const actHint = (state && state.noAdsPurchased && typeof tr().watchAdBtnNoAds === 'function')
            ? tr().watchAdBtnNoAds(AD_GOLD_REWARD)
            : tr().watchAdBtn;
          showToast(tr().needGold(HERO_CHANGE_COST), actHint);
          return;
        }
        if (isSwitchingFromSettings && !state.unlimitedGold) {
          spendGold(HERO_CHANGE_COST);
          showToast(`-${HERO_CHANGE_COST} G`, HEROES[chosen].name);
        }
        // Snapshot old hero progress and restore new hero's own level/EXP/alloc
        syncActiveHeroToProgress();
        state.selectedHero = chosen;
        const targetEntry = state.heroProgress && state.heroProgress[chosen];
        if (targetEntry) {
          state.heroLevel = Math.max(1, Math.min(100, Math.floor(Number(targetEntry.level) || 1)));
          state.heroExp = Math.max(0, Math.floor(Number(targetEntry.exp) || 0));
          state.heroAlloc = normalizeAlloc(targetEntry.alloc, HERO_STAT_SOFT_CAP);
        }
        if (!state.stats || typeof state.stats !== 'object') state.stats = {};
        if (!state.stats.heroMaxLevels) state.stats.heroMaxLevels = { helaine: 1, ban: 1 };
        state.stats.heroMaxLevels[chosen] = Math.max(Number(state.stats.heroMaxLevels[chosen]) || 1, state.heroLevel);
        state.heroConfirmedV6 = true;
        ensureHeroStarterDragons(chosen);
        saveProgress();
        syncSettingsUI();
        sound.playPickup();

        const authApi = window.DragonsAuth;
        const signedInUser = authApi && typeof authApi.getUser === 'function' ? authApi.getUser() : null;
        if (state.heroSelectOrigin === 'POST_INTRO') {
          state.heroSelectOrigin = 'ONBOARDING';
          state.introPendingBlockPicker = true;
          const needsNick = signedInUser ? !signedInUser.nickname : !state.guestNickname;
          if (needsNick) {
            state.nickOrigin = 'POST_INTRO';
            nickVerifiedValue = '';
            const prefill = (signedInUser && state.guestNickname) ? String(state.guestNickname).toUpperCase() : '';
            if (dom.nickInput) dom.nickInput.value = prefill;
            setNickStatus('', '');
            setScreen('NICKNAME');
            if (prefill) void evaluateNicknameInput(prefill);
          } else {
            state.nickOrigin = '';
            setScreen('PLAYING');
            setTimeout(() => {
              if (state.screen === 'PLAYING' && state.introPendingBlockPicker) {
                openBlockStylePicker();
              }
            }, 80);
          }
          return;
        }
        if (!signedInUser) {
          setAuthError('');
          state.authMode = 'signup';
          setScreen('AUTH');
        } else if (!signedInUser.nickname) {
          state.heroSelectOrigin = 'ONBOARDING';
          nickVerifiedValue = '';
          if (dom.nickInput) dom.nickInput.value = '';
          setNickStatus('', '');
          setScreen('NICKNAME');
        } else {
          state.heroSelectOrigin = 'ONBOARDING';
          setScreen('PLAYING');
        }
      }

      function runCustomRewardedAd(titleText, subText, returnModal, onComplete) {
        sound.unlock();
        if (state && state.noAdsPurchased) {
          state.modal = returnModal || 'NONE';
          if (typeof onComplete === 'function') onComplete();
          return;
        }
        if (adIntervalTimer) return;
        const admob = window.dragonsAdMob;
        if (admob && typeof admob.isNative === 'function' && admob.isNative()) {
          if (runCustomRewardedAd._nativeBusy) return;
          runCustomRewardedAd._nativeBusy = true;
          Promise.resolve(admob.showRewarded(String(returnModal || 'rewarded')))
            .then((res) => {
              runCustomRewardedAd._nativeBusy = false;
              state.modal = returnModal || 'NONE';
              if (res && res.rewarded) {
                if (typeof onComplete === 'function') onComplete();
              } else if (res && res.handled) {
                const msg = res.error === 'not_loaded'
                  ? 'Reklam şu an hazır değil, birazdan tekrar dene.'
                  : 'Ödül için reklamı sonuna kadar izlemelisin.';
                if (typeof showToast === 'function') showToast('REKLAM', msg);
              }
            })
            .catch(() => {
              runCustomRewardedAd._nativeBusy = false;
              state.modal = returnModal || 'NONE';
            });
          return;
        }
        const t = tr();
        state.modal = 'AD';
        dom.adTitle.textContent = titleText;
        dom.adSubText.textContent = subText;
        dom.adProgressBar.style.width = '0%';
        dom.adTimerText.textContent = '3s';
        dom.adOverlay.classList.add('active');
        const start = performance.now();
        const totalMs = 2400;
        adIntervalTimer = setInterval(() => {
          const elapsed = performance.now() - start;
          dom.adProgressBar.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;
          dom.adTimerText.textContent = `${Math.max(0, Math.ceil((totalMs - elapsed) / 1000))}s`;
          if (elapsed >= totalMs) {
            clearInterval(adIntervalTimer);
            adIntervalTimer = null;
            dom.adOverlay.classList.remove('active');
            dom.adTitle.textContent = t.adTitle;
            dom.adSubText.textContent = t.adSub;
            state.modal = returnModal || 'NONE';
            if (typeof onComplete === 'function') onComplete();
          }
        }, 60);
      }

      function buildStatRowsHtml(stats, alloc, cap, availPts, btnPrefix, editable) {
        const t = tr();
        const maxRefs = { hp: 13500, atk: 2100, def: 1450, spd: 850 };
        const keys = ['hp', 'atk', 'def', 'spd'];
        return keys.map((k) => {
          const val = stats[k];
          const pct = Math.max(8, Math.min(100, Math.round((val / maxRefs[k]) * 100)));
          const pts = alloc[k] || 0;
          const canAdd = editable && availPts > 0 && pts < cap;
          const drPct = k === 'def' ? Math.round((val / (500 + val)) * 100) : 0;
          const drTag = k === 'def' ? `<small style="opacity:0.82;margin-left:3px;">(${drPct}%)</small>` : '';
          return `
            <div class="stat-row ${editable ? '' : 'readonly'}">
              <div class="stat-key ${k}">${t.statNames[k]}</div>
              <div class="stat-bar-track"><div class="stat-bar-fill ${k}" style="width:${pct}%"></div></div>
              <div class="stat-val">${val}${drTag}${pts > 0 ? `<small>+${pts}/${cap}</small>` : ''}</div>
              ${editable ? `<button class="stat-plus-btn" type="button" data-${btnPrefix}-stat="${k}" ${canAdd ? '' : 'disabled'}>+</button>` : ''}
            </div>
          `;
        }).join('');
      }

      function setSanctumTab(tabName) {
        if (tabName === 'hero') {
          closeAlbumOverlay();
          openHeroOverlay();
          return;
        }
        state.sanctumTab = tabName;
        state.activeDetailPetId = null;
        if (dom.tabDragonsBtn) dom.tabDragonsBtn.classList.toggle('active', tabName === 'dragons');
        if (dom.tabTeamBtn) dom.tabTeamBtn.classList.toggle('active', tabName === 'team');
        if (dom.teamTabPane) dom.teamTabPane.classList.toggle('active', tabName === 'team');
        dom.dragonDetail.classList.remove('active');
        if (tabName === 'dragons') {
          renderAlbumGrid();
        } else {
          dom.albumGrid.style.display = 'none';
          if (tabName === 'team') renderTeamTab();
        }
      }

      function renderAlbumGrid() {
        const t = tr();
        ensureValidTeam();
        state.activeDetailPetId = null;
        dom.dragonDetail.classList.remove('active');
        if (dom.teamTabPane) dom.teamTabPane.classList.remove('active');
        if (dom.tabDragonsBtn) dom.tabDragonsBtn.classList.add('active');
        if (dom.tabTeamBtn) dom.tabTeamBtn.classList.remove('active');
        dom.albumGrid.style.display = 'flex';
        dom.albumGrid.innerHTML = '';

        PETS.forEach((pet) => {
          const unlocked = Boolean(state.unlockedPets[pet.id]);
          const rec = getDragonRecord(pet.id);
          const stage = getDragonFormStage(rec.level);
          const tier = getDragonTier(rec.level);
          const stageClass = tier >= 3 ? 'stage-legend' : tier === 2 ? 'stage-adult' : tier === 1 ? 'stage-young' : 'stage-baby';
          const buffed = isDragonBuffed(pet.id);
          const inAtk = state.pvpTeam.includes(pet.id);
          const inDef = state.pvpTeamDef.includes(pet.id);
          const teamBadgeHtml = unlocked && (inAtk || inDef)
            ? `<span class="album-team-mark ${inAtk && inDef ? 'both' : inDef ? 'def' : 'atk'}">${inAtk && inDef ? `${t.teamAtkBadge}·${t.teamDefBadge}` : inDef ? t.teamDefBadge : t.teamAtkBadge}</span>`
            : '';
          const nextExp = rec.level >= 50 ? 1 : (EXP_TO_NEXT[rec.level] || 1);
          const pct = rec.level >= 50 ? 100 : Math.min(100, Math.round((rec.exp / nextExp) * 100));
          const cardSrc = getDragonCardImg(pet, unlocked ? stage : 0);

          const card = document.createElement('button');
          card.type = 'button';
          card.className = `album-card ${unlocked ? stageClass : 'locked'} ${buffed ? 'buffed' : ''}`;
          card.innerHTML = `
            <img src="${cardSrc}" alt="${t.dragonNames[pet.id] || pet.enName}" referrerpolicy="no-referrer" />
            ${teamBadgeHtml}
            ${unlocked && tier >= 3 ? '<span class="legend-sparkle s1">✦</span><span class="legend-sparkle s2">◆</span><span class="legend-sparkle s3">✦</span>' : ''}
            ${unlocked ? '' : '<div class="album-card-lock-mark">?</div>'}
            <div class="album-card-foot">
              <div class="album-card-row">
                <span style="color:${unlocked ? (tier >= 3 ? '#b8fbff' : '#fff') : 'rgba(185,202,235,0.62)'}">${unlocked ? `LV.${rec.level}` : (pet.adOnly ? ((state && state.noAdsPurchased) ? (t.freeTag || 'FREE') : t.adOnlyTag) : t.lockedTag)}</span>
                <span class="album-form-tag">${unlocked ? getFormName(tier) : '—'}</span>
              </div>
              <div class="album-exp-bar"><div class="album-exp-fill" style="width:${unlocked ? pct : 0}%"></div></div>
            </div>
          `;
          card.addEventListener('click', () => {
            sound.playPickup();
            openDragonDetail(pet.id);
          });
          dom.albumGrid.appendChild(card);
        });
      }

      function openDragonDetail(petId) {
        const pet = PET_MAP[petId];
        if (!pet) return;
        state.activeDetailPetId = petId;
        const t = tr();
        const unlocked = Boolean(state.unlockedPets[petId]);
        const rec = getDragonRecord(petId);
        const stage = getDragonFormStage(rec.level);
        const tier = getDragonTier(rec.level);
        const stageClass = tier >= 3 ? 'stage-legend' : tier === 2 ? 'stage-adult' : tier === 1 ? 'stage-young' : 'stage-baby';
        const nextExp = rec.level >= 50 ? 0 : (EXP_TO_NEXT[rec.level] || 0);
        const pct = rec.level >= 50 ? 100 : Math.min(100, Math.round((rec.exp / Math.max(1, nextExp)) * 100));
        const skills = t.skills[petId] || [];
        const dStats = computeDragonStats(petId, rec.level, rec.alloc);
        const availPts = unlocked ? getDragonAvailablePoints(petId) : 0;
        const spentPts = getSpentPoints(dStats.alloc);
        let buffLine = t.noHeroBuff;
        if (pet.buffedBy) {
          const hName = HEROES[pet.buffedBy].name;
          buffLine = isDragonBuffed(petId) ? t.buffActive(hName) : t.buffInactive(hName);
        }
        const detailSrc = getDragonCardImg(pet, unlocked ? stage : 0);

        dom.albumGrid.style.display = 'none';
        if (dom.teamTabPane) dom.teamTabPane.classList.remove('active');
        dom.dragonDetail.classList.add('active');
        dom.dragonDetail.innerHTML = `
          <div class="detail-top">
            <div class="detail-art-wrap ${stageClass}">
              <img src="${detailSrc}" alt="${t.dragonNames[petId] || pet.enName}" style="${unlocked ? '' : 'filter:brightness(0.22) grayscale(1)'}" referrerpolicy="no-referrer" />
              ${unlocked && tier >= 3 ? '<span class="legend-sparkle s1">✦</span><span class="legend-sparkle s2">◆</span><span class="legend-sparkle s3">✦</span>' : ''}
            </div>
            <div class="detail-stats">
              <div class="detail-name" style="font-family:'Cinzel',Georgia,serif;font-size:15.5px;">${t.dragonNames[petId] || pet.enName}</div>
              <div class="detail-sub">${unlocked ? `LV.${rec.level} · ${getFormName(tier)}` : (pet.adOnly ? ((state && state.noAdsPurchased) ? (t.freeTag || 'FREE') : t.adOnlyTag) : 'LV.1')}</div>
              <div class="element-chip" style="border-color:${pet.ring}88;align-self:flex-start;">
                <span style="width:7px;height:7px;border-radius:50%;background:${pet.ring};display:inline-block;"></span>
                ${t.elemNames[petId]}
              </div>
              <div class="detail-buff">${buffLine}</div>
              <div class="album-exp-bar" style="height:7px;margin-top:2px;"><div class="album-exp-fill" style="width:${unlocked ? pct : 0}%"></div></div>
              <div class="setting-sub">${rec.level >= 50 ? t.maxLevel : `${Math.floor(rec.exp)} / ${nextExp} EXP`}</div>
            </div>
          </div>

          <div class="rpg-card">
            <div class="detail-lore">${t.dragonLore[petId] || ''}</div>
            <div class="matchup-line">⚔ ${t.elemMatchup[petId] || ''}</div>
          </div>

          <div class="rpg-card">
            <div class="rpg-card-head">
              <span class="rpg-sec-title">${t.combatStatsTitle}</span>
              <span class="cp-badge">${t.cpLabel(fmtNum(dStats.cp))}</span>
            </div>
            ${unlocked ? `
              <div class="points-banner ${availPts > 0 ? '' : 'zero'}">
                <span>✦ ${t.statPointsLeft(availPts)}</span>
                <span style="font-size:8.5px;opacity:0.8;">${t.statPointsMax(availPts, DRAGON_STAT_SOFT_CAP)}</span>
              </div>
            ` : `<div class="setting-sub" style="color:#a8c0ee;">${t.unlockToManage}</div>`}
            <div class="stat-grid">
              ${buildStatRowsHtml(dStats, dStats.alloc, DRAGON_STAT_SOFT_CAP, availPts, 'dstat', unlocked)}
            </div>
            ${unlocked && spentPts > 0 ? `
              <div class="respec-row">
                <button id="dragonResetGoldBtn" class="mini-act-btn gold" type="button">${t.resetGold(DRAGON_RESPEC_GOLD)}</button>
                <button id="dragonResetAdBtn" class="mini-act-btn ad" type="button">${(state && state.noAdsPurchased) ? (t.resetFreeNoAds || t.resetAd) : t.resetAd}</button>
              </div>
            ` : ''}
          </div>

          ${unlocked ? `
            <div class="rpg-card">
              <div class="rpg-card-head">
                <span class="rpg-sec-title">${t.foodTitle}</span>
                <button id="detailOpenShopBtn" class="mini-act-btn gold" type="button" style="flex:0 0 auto;padding:3px 8px;">${t.shopBtn}</button>
              </div>
              <div class="food-grid">
                ${FOOD_ITEMS.map((f) => {
                  const owned = state.foods[f.id] || 0;
                  const dis = owned <= 0 || rec.level >= 50;
                  return `
                    <button class="food-btn${f.adOnly ? ' is-heart' : ''}" type="button" data-feed-id="${f.id}" ${dis ? 'disabled' : ''}>
                      <span class="fi"><img class="food-art-img" src="${f.img}" alt="${t.foodNames[f.id]}" referrerpolicy="no-referrer" /></span>
                      <span class="fn">${t.foodNames[f.id]}</span>
                      <span class="fx">+${f.exp} EXP</span>
                      <span class="fc">${t.foodOwned(owned)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="detail-tiers">
            ${skills.map((txt, i) => `
              <div class="tier-box ${unlocked && stage === i ? 'current' : ''}">
                <strong>${i === 0 ? t.baby : i === 1 ? t.young : (tier >= 3 ? `${t.adult} / ${t.legend}` : t.adult)}</strong>
                <span>${txt}</span>
              </div>
            `).join('')}
          </div>
          <button id="detailBackBtn" class="detail-back-btn" type="button">${t.backToAlbum}</button>
        `;

        dom.dragonDetail.querySelectorAll('[data-dstat-stat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (allocateDragonStat(petId, btn.getAttribute('data-dstat-stat'))) openDragonDetail(petId);
          });
        });
        dom.dragonDetail.querySelectorAll('[data-feed-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (feedDragon(petId, btn.getAttribute('data-feed-id'))) openDragonDetail(petId);
          });
        });
        const rgBtn = document.getElementById('dragonResetGoldBtn');
        if (rgBtn) rgBtn.addEventListener('click', () => { if (resetDragonStats(petId, false)) openDragonDetail(petId); });
        const raBtn = document.getElementById('dragonResetAdBtn');
        if (raBtn) raBtn.addEventListener('click', () => {
          runCustomRewardedAd(t.adResetTitle, t.adResetSub, 'ALBUM', () => {
            resetDragonStats(petId, true);
            openDragonDetail(petId);
          });
        });
        const openShopBtn = document.getElementById('detailOpenShopBtn');
        if (openShopBtn) openShopBtn.addEventListener('click', () => {
          closeAlbumOverlay();
          openShopOverlay(false);
        });
        const backBtn = document.getElementById('detailBackBtn');
        if (backBtn) {
          backBtn.addEventListener('click', () => {
            sound.playPickup();
            renderAlbumGrid();
          });
        }
      }

      function renderHeroTab() {
        const t = tr();
        if (typeof syncOwnedCostumesFromRoyalPass === 'function') syncOwnedCostumesFromRoyalPass();
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hero = HEROES[heroId];
        const activeCos = (typeof getActiveHeroCostume === 'function') ? getActiveHeroCostume(heroId) : null;
        const heroImgSrc = (activeCos && !activeCos.isDefault && activeCos.cardImg)
          ? activeCos.cardImg
          : ((typeof getHeroDisplayImg === 'function') ? getHeroDisplayImg(heroId) : hero.eggImg);
        const cosList = (typeof getHeroCostumeList === 'function') ? getHeroCostumeList(heroId) : [];
        const hStats = computeHeroStats(heroId, state.heroLevel, state.heroAlloc);
        const availPts = getHeroAvailablePoints();
        const spentPts = getSpentPoints(hStats.alloc);
        const nextExp = state.heroLevel >= 100 ? 0 : getHeroExpToNext(state.heroLevel);
        const pct = state.heroLevel >= 100 ? 100 : Math.min(100, Math.round((state.heroExp / Math.max(1, nextExp)) * 100));
        const activeCosName = (activeCos && !activeCos.isDefault && t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][activeCos.id])
          ? t.costumeNames[heroId][activeCos.id]
          : hero.name;

        // Eagerly warm active hero's costume images in memory to eliminate any blank frame on switch
        cosList.forEach((c) => {
          [c.cardImg, c.showcaseImg, c.avatarImg].forEach((u) => {
            if (!u) return;
            const im = new Image();
            im.decoding = 'sync';
            im.src = u;
          });
        });

        const costumeCardsHtml = cosList.map((cos) => {
          const owned = typeof isHeroCostumeOwned === 'function' ? isHeroCostumeOwned(heroId, cos.id) : cos.isDefault;
          const equipped = activeCos ? activeCos.id === cos.id : cos.isDefault;
          const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cos.id]) || hero.name;
          const statLine = (cos.atkPct > 0 || cos.defPct > 0 || cos.hpPct > 0)
            ? t.costumeStatBadge(Math.round((cos.atkPct || 0) * 100), Math.round((cos.defPct || 0) * 100), Math.round((cos.hpPct || 0) * 100))
            : t.costumeNoBonus;
          const isMaster = cos.rarity === 'master' || cos.unlockSource === 'hero_level_100';
          const isEpic = cos.rarity === 'epic' || cos.unlockSource === 'costume_shards_50';
          const shardCost = Number(cos.shardCost) || 50;
          const curShards = Math.max(0, Math.floor(Number(state.costumeShards) || 0));
          const canBuyWithShards = isEpic && !owned && curShards >= shardCost;
          const tagCls = cos.isDefault ? 'classic' : isEpic ? 'epic' : isMaster ? 'master' : 'royal';
          const tagTxt = cos.isDefault ? t.costumeClassicTag : isEpic ? (t.costumeEpicTag || `${shardCost} PARÇA`) : isMaster ? (t.costumeMasterTag || 'LV. 100') : t.costumeRoyalTag;
          const lockedBtnTxt = isEpic
            ? (canBuyWithShards
              ? (t.costumeShardUnlockBtn ? t.costumeShardUnlockBtn(shardCost) : `${shardCost} PARÇA İLE AÇ`)
              : (t.costumeShardLockedBtn ? t.costumeShardLockedBtn(curShards, shardCost) : `${curShards}/${shardCost} PARÇA`))
            : isMaster
              ? (t.costumeLockedBtn100 || 'LV. 100 ONLY')
              : (cos.unlockSource === 'royal_pass_15' ? (t.costumeLockedBtn15 || t.costumeLockedBtn) : t.costumeLockedBtn);
          const btnTxt = equipped ? t.costumeEquippedBtn : owned ? t.costumeEquipBtn : lockedBtnTxt;
          const btnCls = equipped ? 'equipped' : owned ? 'equip' : canBuyWithShards ? 'shard-unlock' : 'locked';
          const thumbSrc = cos.showcaseImg || cos.cardImg || cos.eggImg;
          return `
            <div class="cos-card ${equipped ? 'is-equipped' : ''} ${!owned ? 'is-locked' : ''} ${cos.isDefault ? 'is-classic' : isEpic ? 'is-epic' : isMaster ? 'is-master' : 'is-royal'}">
              <img class="cos-full-art" src="${thumbSrc}" alt="${cName}" loading="eager" decoding="sync" draggable="false" referrerpolicy="no-referrer" />
              ${cos.hasHolo ? '<div class="cos-holo-foil" aria-hidden="true"></div>' : ''}
              <div class="cos-scrim" aria-hidden="true"></div>
              <span class="cos-rarity-tag ${tagCls}">${tagTxt}</span>
              ${!owned && !canBuyWithShards ? `<span class="cos-lock-pill">${qfSvg('lock', 12)}</span>` : ''}
              ${equipped ? `<span class="cos-eq-check">${qfSvg('check', 12)}</span>` : ''}
              <div class="cos-meta">
                <div class="cos-name">${wrapHeroNameLang(cName)}</div>
                <div class="cos-stat ${(cos.atkPct > 0 || cos.hpPct > 0) ? 'has-bonus' : ''}">${statLine}</div>
                <button class="cos-btn ${btnCls}" type="button" data-cos-id="${cos.id}">
                  ${btnTxt}
                </button>
              </div>
            </div>
          `;
        }).join('');
        const cosHasCarousel = cosList.length > 2;
        const cosDotsHtml = cosHasCarousel
          ? `<div class="cos-dots" aria-hidden="true">${cosList.map((_, idx) => `<span class="cos-dot${idx === 0 ? ' active' : ''}" data-cos-dot="${idx}"></span>`).join('')}</div>`
          : '';

        if (dom.heroModalPanel) {
          dom.heroModalPanel.classList.toggle('hero-theme-ban', heroId === 'ban');
          dom.heroModalPanel.classList.toggle('hero-theme-helaine', heroId !== 'ban');
        }
        if (dom.heroModalTitle) dom.heroModalTitle.textContent = hero.name.toLocaleUpperCase('en-US');
        if (dom.heroCrestGem) {
          dom.heroCrestGem.setAttribute('fill', heroId === 'ban' ? '#FFE14D' : '#58F0D8');
          dom.heroCrestGem.setAttribute('stroke', heroId === 'ban' ? '#FF6A33' : '#3CE6FF');
        }
        const target = dom.heroModalBody;
        if (!target) return;

        target.innerHTML = `
          <div class="detail-top">
            <div class="hero-art-frame${activeCos && activeCos.id === 'mod_helaine' ? ' is-mod-helaine' : ''}${activeCos && activeCos.id === 'witch_helaine' ? ' is-witch-helaine' : ''}${activeCos && activeCos.id === 'chef_ban' ? ' is-chef-ban' : ''}${activeCos && activeCos.id === 'rider_ban' ? ' is-rider-ban' : ''}">
              <img src="${heroImgSrc}" alt="${activeCosName}" loading="eager" decoding="sync" referrerpolicy="no-referrer" />
            </div>
            <div class="detail-stats">
              <div class="detail-name" style="font-family:'Cinzel',Georgia,serif;">${wrapHeroNameLang(formatCostumePlaqueText(activeCosName, activeCos && activeCos.id))}</div>
              <div class="detail-sub hero-sub-accent" style="font-family:'Cinzel',Georgia,serif;font-weight:800;">LV.${state.heroLevel} / 100</div>
              <div class="detail-buff hero-role-accent">${t.heroRole[heroId]}</div>
              <div class="album-exp-bar" style="height:8px;margin-top:4px;"><div class="album-exp-fill" style="width:${pct}%"></div></div>
              <div class="setting-sub" style="margin-top:2px;">${state.heroLevel >= 100 ? t.heroMaxLevel : `${Math.floor(state.heroExp)} / ${nextExp} EXP`}</div>
            </div>
          </div>

          <div class="rpg-card hero-rpg-card cos-section-card">
            <div class="rpg-card-head">
              <span class="rpg-sec-title" style="font-family:'Cinzel',Georgia,serif;">${qfSvg('crown', 14)} ${t.costumeSectionTitle}</span>
              <span style="display:inline-flex;align-items:center;gap:6px;">
                ${(Number(state.costumeShards) || 0) >= COSTUME_SHARD_CRAFT_COST ? `<button id="heroShardCraftBtn" class="mini-act-btn gold" type="button" style="flex:0 0 auto;padding:3px 8px;">BİRLEŞTİR (${Math.floor(Number(state.costumeShards) || 0)}/${COSTUME_SHARD_CRAFT_COST})</button>` : ''}
                ${state.adminUnlocked ? `<button id="heroAdminUnlockCosBtn" class="mini-act-btn gold" type="button" style="flex:0 0 auto;padding:3px 8px;">${t.costumeAdminUnlock}</button>` : ''}
              </span>
            </div>
            <div class="cos-carousel-wrap">
              <div class="cos-grid ${cosHasCarousel ? 'is-carousel' : 'is-pair'}">${costumeCardsHtml}</div>
              ${cosDotsHtml}
            </div>
          </div>

          <div class="rpg-card hero-rpg-card">
            <div class="detail-lore hero-sub-accent" style="font-style:normal;font-weight:700;">✦ ${t.heroPassiveNote[heroId]}</div>
            <div class="detail-lore hero-synergy-accent" style="font-style:normal;font-weight:800;margin-top:3px;">⚔ ${t.heroSynergyLine[heroId]}</div>
          </div>

          <div class="rpg-card hero-rpg-card">
            <div class="rpg-card-head">
              <span class="rpg-sec-title" style="font-family:'Cinzel',Georgia,serif;">${t.foodTitle}</span>
              <button id="heroOpenShopBtn" class="mini-act-btn gold" type="button" style="flex:0 0 auto;padding:3px 8px;">${t.shopBtn}</button>
            </div>
            <div class="food-grid" style="grid-template-columns:1fr;">
              <button id="heroFeedHeartBtn" class="food-btn is-heart" type="button" style="flex-direction:row;justify-content:space-between;padding:8px 12px;gap:10px;" ${(state.foods.heart_elixir || 0) <= 0 || state.heroLevel >= 100 ? 'disabled' : ''}>
                <span style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <span class="fi" style="width:36px;height:36px;flex-shrink:0;"><img class="food-art-img" src="${REWARD_ART.heart_elixir}" alt="${t.foodNames.heart_elixir}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;" /></span>
                  <span style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;">
                    <span class="fn" style="font-size:10.5px;text-align:left;">${t.foodNames.heart_elixir}</span>
                    <span class="fx" style="font-size:10px;">+1500 EXP</span>
                  </span>
                </span>
                <span class="fc" style="font-size:10.5px;font-weight:800;color:#e4f8ff;">${t.foodOwned(state.foods.heart_elixir || 0)}</span>
              </button>
            </div>
          </div>

          <div class="rpg-card hero-rpg-card">
            <div class="rpg-card-head">
              <span class="rpg-sec-title" style="font-family:'Cinzel',Georgia,serif;">${t.combatStatsTitle}</span>
              <span class="cp-badge">${t.cpLabel(fmtNum(hStats.cp))}</span>
            </div>
            <div class="points-banner ${availPts > 0 ? '' : 'zero'}">
              <span>✦ ${t.statPointsLeft(availPts)}</span>
              <span style="font-size:8.5px;opacity:0.8;">${t.statPointsMax(availPts, HERO_STAT_SOFT_CAP)}</span>
            </div>
            <div class="stat-grid">
              ${buildStatRowsHtml(hStats, hStats.alloc, HERO_STAT_SOFT_CAP, availPts, 'hstat', true)}
            </div>
            ${spentPts > 0 ? `
              <div class="respec-row">
                <button id="heroResetGoldBtn" class="mini-act-btn gold" type="button">${t.resetGold(HERO_RESPEC_GOLD)}</button>
                <button id="heroResetAdBtn" class="mini-act-btn ad" type="button">${(state && state.noAdsPurchased) ? (t.resetFreeNoAds || t.resetAd) : t.resetAd}</button>
              </div>
            ` : ''}
          </div>
        `;

        const heroFrame = target.querySelector('.hero-art-frame');
        if (heroFrame) {
          heroFrame.setAttribute('role', 'button');
          heroFrame.setAttribute('tabindex', '0');
          heroFrame.setAttribute('aria-label', activeCosName);
          const openLightbox = () => {
            const fullSrc = (activeCos && activeCos.showcaseImg) ? activeCos.showcaseImg : heroImgSrc;
            const cosTheme = (activeCos && !activeCos.isDefault)
              ? activeCos.id
              : (heroId === 'ban' ? 'ban_classic' : 'helaine_classic');
            const labelText = (activeCos && !activeCos.isDefault && !activeCos.hasBakedNameplate) ? formatCostumePlaqueText(activeCosName, activeCos.id) : '';
            let lb = document.getElementById('heroPortraitLightbox');
            if (!lb) {
              lb = document.createElement('div');
              lb.id = 'heroPortraitLightbox';
              lb.className = 'hero-portrait-lightbox';
              lb.setAttribute('role', 'dialog');
              lb.setAttribute('aria-modal', 'true');
              lb.innerHTML = '<div class="hero-lightbox-stage"><img class="hero-lightbox-img" alt="" decoding="sync" loading="eager" referrerpolicy="no-referrer" /><div class="hero-lightbox-holo" aria-hidden="true"></div><div class="hero-lightbox-nameplate" aria-hidden="true"><span></span></div></div>';
              const closeLb = () => {
                lb.classList.remove('active');
                document.removeEventListener('keydown', onKey);
              };
              const onKey = (ev) => {
                if (ev.key === 'Escape') closeLb();
              };
              lb.addEventListener('click', closeLb);
              lb._onKey = onKey;
              document.body.appendChild(lb);
            }
            const stageEl = lb.querySelector('.hero-lightbox-stage');
            const imgEl = lb.querySelector('img');
            const npSpan = lb.querySelector('.hero-lightbox-nameplate span');
            const npBox = lb.querySelector('.hero-lightbox-nameplate');
            if (cosTheme) {
              lb.setAttribute('data-cos-theme', cosTheme);
            } else {
              lb.removeAttribute('data-cos-theme');
            }
            if (stageEl) {
              stageEl.classList.toggle('has-nameplate', Boolean(labelText));
            }
            if (imgEl) {
              imgEl.src = fullSrc;
              imgEl.alt = activeCosName;
            }
            if (npSpan) {
              const langAttr = state.lang === 'tr' ? 'tr' : (state.lang || 'en');
              const html = wrapHeroNameLang(labelText);
              npSpan.setAttribute('lang', langAttr);
              npSpan.innerHTML = labelText
                ? `<span class="np-layer np-stroke" aria-hidden="true">${html}</span><span class="np-layer np-fill">${html}</span>`
                : '';
            }
            requestAnimationFrame(() => {
              lb.classList.add('active');
              if (labelText && stageEl && npBox && npSpan) {
                fitCostumeNameplate(stageEl, npBox, npSpan);
              }
            });
            if (lb._onKey) document.addEventListener('keydown', lb._onKey);
            sound.playPickup();
          };
          heroFrame.addEventListener('click', openLightbox);
          heroFrame.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              openLightbox();
            }
          });
        }

        const cosGridEl = target.querySelector('.cos-grid');
        let cosDragged = false;
        if (cosGridEl) {
          const dotEls = Array.from(target.querySelectorAll('[data-cos-dot]'));
          const syncCosDots = () => {
            if (!dotEls.length) return;
            const maxScroll = Math.max(0, cosGridEl.scrollWidth - cosGridEl.clientWidth);
            if (maxScroll <= 2) {
              dotEls.forEach((d, i) => d.classList.toggle('active', i === 0));
              return;
            }
            const ratio = Math.max(0, Math.min(1, cosGridEl.scrollLeft / maxScroll));
            const activeIdx = Math.round(ratio * (dotEls.length - 1));
            dotEls.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
          };
          cosGridEl.addEventListener('scroll', syncCosDots, { passive: true });
          dotEls.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
              const cards = cosGridEl.querySelectorAll('.cos-card');
              const card = cards[idx];
              if (!card) return;
              cosGridEl.scrollTo({ left: Math.max(0, card.offsetLeft - 4), behavior: 'smooth' });
            });
          });
          let isDown = false;
          let startX = 0;
          let startScroll = 0;
          let pointerId = null;
          cosGridEl.addEventListener('pointerdown', (ev) => {
            if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
            isDown = true;
            cosDragged = false;
            startX = ev.clientX;
            startScroll = cosGridEl.scrollLeft;
            pointerId = ev.pointerId;
          });
          cosGridEl.addEventListener('pointermove', (ev) => {
            if (!isDown || ev.pointerId !== pointerId) return;
            const dx = ev.clientX - startX;
            if (!cosDragged && Math.abs(dx) > 6) {
              cosDragged = true;
              cosGridEl.classList.add('is-dragging');
              try { cosGridEl.setPointerCapture(pointerId); } catch (_) {}
            }
            if (cosDragged) {
              cosGridEl.scrollLeft = startScroll - dx;
            }
          });
          const endDrag = () => {
            if (!isDown) return;
            isDown = false;
            if (pointerId !== null) {
              try { cosGridEl.releasePointerCapture(pointerId); } catch (_) {}
              pointerId = null;
            }
            cosGridEl.classList.remove('is-dragging');
            if (cosDragged) {
              setTimeout(() => { cosDragged = false; }, 60);
            }
          };
          cosGridEl.addEventListener('pointerup', endDrag);
          cosGridEl.addEventListener('pointercancel', endDrag);
          cosGridEl.addEventListener('pointerleave', endDrag);
          syncCosDots();
        }

        target.querySelectorAll('[data-cos-id]').forEach((btn) => {
          btn.addEventListener('click', (ev) => {
            if (cosDragged) {
              ev.preventDefault();
              ev.stopPropagation();
              return;
            }
            const cosId = btn.getAttribute('data-cos-id');
            if (!cosId) return;
            const owned = isHeroCostumeOwned(heroId, cosId);
            if (!owned) {
              const cosDef = cosList.find((c) => c.id === cosId);
              if (cosDef && (cosDef.unlockSource === 'costume_shards_50' || cosId === 'witch_helaine')) {
                const shardCost = Number(cosDef.shardCost) || 50;
                const curShards = Math.max(0, Math.floor(Number(state.costumeShards) || 0));
                if (curShards >= shardCost) {
                  state.costumeShards = curShards - shardCost;
                  if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
                    state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
                  }
                  if (!state.ownedCostumes[heroId] || typeof state.ownedCostumes[heroId] !== 'object') {
                    state.ownedCostumes[heroId] = { default: true };
                  }
                  state.ownedCostumes[heroId][cosId] = true;
                  if (!state.equippedCostumes || typeof state.equippedCostumes !== 'object') {
                    state.equippedCostumes = { helaine: 'default', ban: 'default' };
                  }
                  state.equippedCostumes[heroId] = cosId;
                  saveProgress();
                  const authApi = window.DragonsAuth;
                  if (authApi && authApi.getUser() && typeof authApi.saveCloudSaveNow === 'function') {
                    authApi.saveCloudSaveNow(authApi.getUser().uid, buildCloudSavePayload()).catch(() => {});
                  }
                  sound.playAchievement();
                  haptic([28, 16, 40]);
                  const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cosId]) || hero.name;
                  const aP = Math.round((cosDef.atkPct || 0) * 100);
                  const dP = Math.round((cosDef.defPct || 0) * 100);
                  const hP = Math.round((cosDef.hpPct || 0) * 100);
                  showToast(cName, t.costumeStatBadge ? t.costumeStatBadge(aP, dP, hP) : `+${aP}% ATK · +${dP}% DEF${hP > 0 ? ` · +${hP}% HP` : ''}`);
                  if (typeof syncSettingsUI === 'function') syncSettingsUI();
                  renderHeroTab();
                  if (typeof openSingleCostumeReveal === 'function') openSingleCostumeReveal(heroId, cosId);
                  return;
                }
                sound.playInvalid();
                showToast(
                  t.costumeEpicTag || `${shardCost} PARÇA`,
                  t.costumeShardLockedToast ? t.costumeShardLockedToast(curShards, shardCost) : `${curShards}/${shardCost} Kostüm Parçası`
                );
                return;
              }
              sound.playInvalid();
              if (cosDef && (cosDef.unlockSource === 'hero_level_100' || cosId === 'mod_helaine' || cosId === 'rider_ban')) {
                const lvl = typeof getHeroSavedLevel === 'function' ? getHeroSavedLevel(heroId) : (Number(state.heroLevel) || 1);
                showToast(t.costumeMasterTag || 'LV. 100', t.costumeLocked100Toast ? t.costumeLocked100Toast(lvl) : t.costumeLockedToast);
              } else {
                showToast(t.costumeRoyalTag, t.costumeLockedToast);
              }
              return;
            }
            if (!state.equippedCostumes || typeof state.equippedCostumes !== 'object') {
              state.equippedCostumes = { helaine: 'default', ban: 'default' };
            }
            if (state.equippedCostumes[heroId] === cosId) return;
            state.equippedCostumes[heroId] = cosId;
            saveProgress();
            sound.playCoin();
            haptic([16, 10, 22]);
            const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cosId]) || hero.name;
            showToast(t.costumeSectionTitle, t.costumeEquippedToast(cName));
            if (typeof syncSettingsUI === 'function') syncSettingsUI();
            if (dom.qSeasonPane) {
              if (typeof getRoyalPassThemeKey === 'function') {
                const nextRpTheme = getRoyalPassThemeKey();
                const liveRpShell = dom.qSeasonPane.querySelector('.rp-shell');
                if (liveRpShell) liveRpShell.setAttribute('data-rp-theme', nextRpTheme);
                const liveRpMissions = dom.qSeasonPane.querySelector('.rp-missions-wrap');
                if (liveRpMissions) liveRpMissions.setAttribute('data-rp-theme', nextRpTheme);
              }
              if (dom.questsOverlay && dom.questsOverlay.classList.contains('active')) {
                try { renderQuestsOverlay(); } catch (_) {}
              }
            }
            renderHeroTab();
          });
        });

        const admCosBtn = document.getElementById('heroAdminUnlockCosBtn');
        if (admCosBtn) {
          admCosBtn.addEventListener('click', () => {
            if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
              state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
            }
            if (!state.ownedCostumes.helaine || typeof state.ownedCostumes.helaine !== 'object') {
              state.ownedCostumes.helaine = { default: true };
            }
            if (!state.ownedCostumes.ban || typeof state.ownedCostumes.ban !== 'object') {
              state.ownedCostumes.ban = { default: true };
            }
            state.ownedCostumes.helaine.forest_guardian = true;
            state.ownedCostumes.helaine.mod_helaine = true;
            state.ownedCostumes.helaine.witch_helaine = true;
            state.ownedCostumes.ban.chef_ban = true;
            state.ownedCostumes.ban.rider_ban = true;
            state.ownedCostumes.ban.prince = true;
            saveProgress();
            sound.playCoin();
            haptic([20, 12, 26]);
            renderHeroTab();
            openCostumeRewardReveal(0);
          });
        }
        const heroShardCraftBtn = document.getElementById('heroShardCraftBtn');
        if (heroShardCraftBtn) {
          heroShardCraftBtn.addEventListener('click', () => {
            openCostumeCraftModal();
          });
        }

        target.querySelectorAll('[data-hstat-stat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (allocateHeroStat(btn.getAttribute('data-hstat-stat'))) renderHeroTab();
          });
        });
        const hfh = document.getElementById('heroFeedHeartBtn');
        if (hfh) hfh.addEventListener('click', () => { if (feedHero('heart_elixir')) renderHeroTab(); });
        const hos = document.getElementById('heroOpenShopBtn');
        if (hos) hos.addEventListener('click', () => {
          closeHeroOverlay();
          openShopOverlay(false);
        });
        const hrg = document.getElementById('heroResetGoldBtn');
        if (hrg) hrg.addEventListener('click', () => { if (resetHeroStats(false)) renderHeroTab(); });
        const hra = document.getElementById('heroResetAdBtn');
        if (hra) hra.addEventListener('click', () => {
          runCustomRewardedAd(t.adResetTitle, t.adResetSub, 'HERO', () => {
            resetHeroStats(true);
            renderHeroTab();
          });
        });
      }

      function openHeroOverlay() {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        state.modal = 'HERO';
        state.bombMode = false;
        renderHeroTab();
        if (dom.heroOverlay) dom.heroOverlay.classList.add('active');
      }

      function closeHeroOverlay() {
        if (dom.heroOverlay) dom.heroOverlay.classList.remove('active');
        if (state.modal === 'HERO') state.modal = 'NONE';
        sound.playPickup();
      }

      function renderTeamTab() {
        const t = tr();
        ensureValidTeam();
        const mode = state.teamMode === 'def' ? 'def' : 'atk';
        const isDef = mode === 'def';
        const activeTeam = isDef ? state.pvpTeamDef : state.pvpTeam;
        const otherMode = isDef ? 'atk' : 'def';
        const otherTeam = isDef ? state.pvpTeam : state.pvpTeamDef;
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hero = HEROES[heroId];
        const hStats = computeHeroStatsWithSynergy(heroId, state.heroLevel, state.heroAlloc, activeTeam);
        const atkCp = computeSquadCp(state.pvpTeam);
        const defCp = computeSquadCp(state.pvpTeamDef);
        const totalCp = isDef ? defCp : atkCp;
        const synStatLabel = t.statNames[hStats.synergyStat] || hStats.synergyStat.toUpperCase();
        const synPctInt = Math.round(hStats.synergyPct * 100);
        const synBadgeHtml = hStats.synergyActive
          ? `<div style="margin-top:3px;font-size:8.5px;font-weight:900;color:${heroId === 'ban' ? '#ffbc7a' : '#7ef5b4'};letter-spacing:0.03em;">${t.synergyActiveTag(synStatLabel, synPctInt, hStats.synergyBonus)}</div>`
          : `<div style="margin-top:3px;font-size:8px;font-weight:700;color:rgba(196,214,244,0.68);">${t.synergyInactiveTag[heroId]}</div>`;

        const slotHtml = [0, 1, 2].map((idx) => {
          const pid = activeTeam[idx];
          if (!pid || !state.unlockedPets[pid]) {
            return `<button class="team-slot" type="button" disabled>＋<span>${t.teamEmptySlot}</span></button>`;
          }
          const pet = PET_MAP[pid];
          const rec = getDragonRecord(pid);
          const stage = getDragonFormStage(rec.level);
          return `
            <button class="team-slot filled ${isDef ? 'def' : 'atk'}" type="button" data-remove-team="${pid}">
              <img src="${getDragonCardImg(pet, stage)}" alt="${t.dragonNames[pid]}" referrerpolicy="no-referrer" />
              <div class="team-slot-cap">${t.shortNames[pid]} · ${rec.level}</div>
            </button>
          `;
        }).join('');

        dom.teamTabPane.innerHTML = `
          <div class="team-mode-bar">
            <button class="team-mode-btn atk ${!isDef ? 'active' : ''}" type="button" data-team-mode="atk">
              <span class="tmb-title">${t.teamAtkTab}</span>
              <span class="tmb-cp">${t.cpLabel(fmtNum(atkCp))}</span>
            </button>
            <button class="team-mode-btn def ${isDef ? 'active' : ''}" type="button" data-team-mode="def">
              <span class="tmb-title">${t.teamDefTab}</span>
              <span class="tmb-cp">${t.cpLabel(fmtNum(defCp))}</span>
            </button>
          </div>

          <div class="rpg-card">
            <div class="rpg-card-head">
              <span class="rpg-sec-title">${isDef ? t.teamDefTab : t.teamAtkTab}</span>
              <span class="cp-badge">${t.teamTotalCp(fmtNum(totalCp))}</span>
            </div>
            <div class="team-hero-banner ${isDef ? 'def' : 'atk'}">
              <img src="${(typeof getHeroDisplayImg === 'function' ? getHeroDisplayImg(heroId) : hero.eggImg)}" alt="${hero.name}" referrerpolicy="no-referrer" />
              <div style="flex:1;min-width:0;">
                <div style="font-family:'Cinzel',Georgia,serif;font-size:13px;font-weight:900;color:${isDef ? '#b8f0ff' : '#ffe68c'};">${hero.name.toLocaleUpperCase('en-US')} · LV.${state.heroLevel}</div>
                <div style="font-size:9.5px;color:#b8d6ff;font-weight:700;">${t.heroRole[heroId]}</div>
                <div style="font-size:9px;color:#eef4ff;font-weight:800;margin-top:2px;">
                  <span style="${hStats.synergyActive && hStats.synergyStat === 'hp' ? 'color:#7ef5b4;' : ''}">${t.statNames.hp} ${hStats.hp}</span> ·
                  <span style="${hStats.synergyActive && hStats.synergyStat === 'atk' ? 'color:#ffbc7a;' : ''}">${t.statNames.atk} ${hStats.atk}</span> ·
                  ${t.statNames.def} ${hStats.def} (${Math.round((hStats.def / (500 + hStats.def)) * 100)}%) · ${t.statNames.spd} ${hStats.spd}
                </div>
                ${synBadgeHtml}
              </div>
            </div>
            <div class="setting-sub" style="text-align:center;">${isDef ? t.teamDefHint : t.teamAtkHint}</div>
            <div class="team-slots">${slotHtml}</div>
            ${otherTeam.length > 0 ? `
              <div class="team-copy-row">
                <button id="teamCopyBtn" class="mini-act-btn ${isDef ? 'gold' : 'ad'}" type="button" style="flex:0 0 auto;padding:4px 10px;">
                  ${isDef ? t.teamCopyFromAtk : t.teamCopyFromDef}
                </button>
              </div>
            ` : ''}
          </div>

          <div class="rpg-card">
            <div class="team-roster">
              ${PETS.map((p) => {
                const unl = Boolean(state.unlockedPets[p.id]);
                const sel = activeTeam.includes(p.id);
                const rec = getDragonRecord(p.id);
                return `
                  <button class="team-pick-btn ${sel ? `selected ${isDef ? 'def' : 'atk'}` : ''}" type="button" data-toggle-team="${p.id}" ${unl ? '' : 'disabled'}>
                    <span class="team-pick-dot" style="background:${p.ring};"></span>
                    <span>${t.shortNames[p.id]} ${unl ? `L${rec.level}` : '🔒'}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <button id="teamOpenArenaBtn" class="arena-launch-btn" type="button">${t.enterArenaBtn}</button>
          </div>
        `;

        const teamArenaBtn = document.getElementById('teamOpenArenaBtn');
        if (teamArenaBtn) {
          teamArenaBtn.addEventListener('click', () => {
            if (typeof window.openArenaPicker === 'function') window.openArenaPicker();
          });
        }

        dom.teamTabPane.querySelectorAll('[data-team-mode]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const m = btn.getAttribute('data-team-mode') === 'def' ? 'def' : 'atk';
            if (state.teamMode !== m) {
              state.teamMode = m;
              sound.playPickup();
              renderTeamTab();
            }
          });
        });
        const copyBtn = document.getElementById('teamCopyBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            copyTeamSquad(otherMode, mode);
            renderTeamTab();
          });
        }
        dom.teamTabPane.querySelectorAll('[data-remove-team]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (toggleTeamDragon(btn.getAttribute('data-remove-team'), mode)) renderTeamTab();
          });
        });
        dom.teamTabPane.querySelectorAll('[data-toggle-team]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (toggleTeamDragon(btn.getAttribute('data-toggle-team'), mode)) renderTeamTab();
          });
        });
      }

      function openAlbumOverlay() {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        state.modal = 'ALBUM';
        state.bombMode = false;
        state.hasNewPet = false;
        saveProgress();
        renderAlbumGrid();
        dom.albumOverlay.classList.add('active');
      }

      function closeAlbumOverlay() {
        dom.albumOverlay.classList.remove('active');
        if (state.modal === 'ALBUM') state.modal = 'NONE';
        sound.playPickup();
      }

      function syncSettingsUI() {
        const t = tr();
        const hId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hero = HEROES[hId];
        dom.settingsHeroThumb.src = (typeof getHeroDisplayImg === 'function' ? getHeroDisplayImg(hId) : hero.eggImg);
        dom.settingsHeroName.textContent = hero.name;
        dom.settingsHeroBuff.textContent = `${hId === 'ban' ? t.banBuff : t.helaineBuff} (+10% EXP)`;

        document.querySelectorAll('.lang-btn:not(.hud-frame-btn)').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
        });
        if (typeof syncHudFrameUI === 'function') syncHudFrameUI();

        const setToggle = (el, isOn) => {
          el.classList.toggle('on', isOn);
          el.textContent = isOn ? t.on : t.off;
        };
        setToggle(dom.toggleMusicBtn, !sound.musicMuted);
        setToggle(dom.toggleSfxBtn, !sound.muted);
        setToggle(dom.toggleVibBtn, state.vibrationEnabled);
        syncHeroChangeBtnLabel();

        // Sync Account card inside Settings
        const user = window.DragonsAuth && typeof window.DragonsAuth.getUser === 'function'
          ? window.DragonsAuth.getUser()
          : null;
        if (dom.settingsAccountName) {
          if (user) {
            dom.settingsAccountName.textContent = user.nickname
              ? `${user.nickname} · ${user.displayName || 'Guardian'}`
              : (user.displayName || user.email || 'Guardian');
          } else {
            dom.settingsAccountName.textContent = t.guestLabel;
          }
        }
        if (dom.settingsAccountEmail) {
          dom.settingsAccountEmail.textContent = user ? (user.email || '') : t.notSignedIn;
        }
        if (dom.settingsAccountAvatar) {
          dom.settingsAccountAvatar.textContent = '';
          if (user && user.photoURL && /^https:\/\//i.test(user.photoURL)) {
            const img = document.createElement('img');
            img.src = user.photoURL;
            img.alt = '';
            img.referrerPolicy = 'no-referrer';
            img.onerror = () => {
              const label = user ? (user.displayName || user.email || 'G') : 'G';
              dom.settingsAccountAvatar.textContent = label.charAt(0).toUpperCase();
            };
            dom.settingsAccountAvatar.appendChild(img);
          } else {
            const label = user ? (user.displayName || user.email || 'G') : 'G';
            dom.settingsAccountAvatar.textContent = label.charAt(0).toUpperCase();
          }
        }
        if (dom.switchAccountBtn) dom.switchAccountBtn.disabled = state.authBusy || delBusy;
        if (dom.logoutBtn) dom.logoutBtn.disabled = state.authBusy || delBusy;
        if (dom.deleteAccountBtn) {
          dom.deleteAccountBtn.style.display = user ? '' : 'none';
          dom.deleteAccountBtn.disabled = state.authBusy || delBusy;
        }
      }

      function renderBlockStyleMenus() {
        const previewElems = ['fire', 'water', 'earth', 'lightning', 'air'];
        if (dom.settingsStyleMenu && !dom.settingsStyleMenu.children.length) {
          dom.settingsStyleMenu.innerHTML = '';
          BLOCK_STYLES.forEach((st) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'settings-style-option';
            btn.setAttribute('role', 'option');
            btn.setAttribute('data-block-style', st.id);

            const left = document.createElement('span');
            left.className = 'settings-style-opt-left';
            const ico = document.createElement('img');
            ico.className = 'settings-style-ico';
            ico.loading = 'lazy';
            ico.decoding = 'async';
            ico.src = `./assets/game/blocks/${st.id}_${(GEMS[st.previewGemIdx] || GEMS[0]).id}.webp?v=6`;
            ico.alt = '';
            ico.style.width = '20px';
            ico.style.height = '20px';
            const label = document.createElement('span');
            label.textContent = st.label;
            left.appendChild(ico);
            left.appendChild(label);

            const strip = document.createElement('span');
            strip.className = 'settings-style-opt-strip';
            previewElems.forEach((el) => {
              const pImg = document.createElement('img');
              pImg.loading = 'lazy';
              pImg.decoding = 'async';
              pImg.src = `./assets/game/blocks/${st.id}_${el}.webp?v=6`;
              pImg.alt = '';
              strip.appendChild(pImg);
            });

            btn.appendChild(left);
            btn.appendChild(strip);
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              sound.unlock();
              setBlockStyle(st.id, false);
              saveProgress();
              sound.playLineClear(1, 1);
              setSettingsStyleMenuOpen(false);
            });
            dom.settingsStyleMenu.appendChild(btn);
          });
        }
        if (dom.bspGrid && !dom.bspGrid.children.length) {
          dom.bspGrid.innerHTML = '';
          BLOCK_STYLES.forEach((st) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'bsp-card';
            card.setAttribute('role', 'radio');
            card.setAttribute('data-bsp-style', st.id);

            const strip = document.createElement('div');
            strip.className = 'bsp-card-strip';
            previewElems.forEach((el) => {
              const pImg = document.createElement('img');
              pImg.loading = 'lazy';
              pImg.decoding = 'async';
              pImg.src = `./assets/game/blocks/${st.id}_${el}.webp?v=6`;
              pImg.alt = '';
              strip.appendChild(pImg);
            });

            const name = document.createElement('div');
            name.className = 'bsp-card-name';
            name.textContent = st.label;

            card.appendChild(strip);
            card.appendChild(name);
            card.addEventListener('click', () => {
              sound.unlock();
              setBlockStyle(st.id, false);
              sound.playLineClear(1, 1);
            });
            dom.bspGrid.appendChild(card);
          });
        }
      }

      function syncBlockStyleUI() {
        renderBlockStyleMenus();
        const cur = BLOCK_STYLES.find((b) => b.id === activeBlockStyle) || BLOCK_STYLES[0];
        const curGem = GEMS[cur.previewGemIdx] || GEMS[0];
        if (dom.settingsStyleIcon) {
          dom.settingsStyleIcon.src = `./assets/game/blocks/${cur.id}_${curGem.id}.webp?v=6`;
        }
        if (dom.settingsStyleName) {
          dom.settingsStyleName.textContent = cur.label;
        }
        if (dom.settingsStyleMenu) {
          dom.settingsStyleMenu.querySelectorAll('.settings-style-option').forEach((opt) => {
            const active = opt.getAttribute('data-block-style') === activeBlockStyle;
            opt.classList.toggle('active', active);
            opt.setAttribute('aria-selected', active ? 'true' : 'false');
          });
        }
        if (dom.bspGrid) {
          dom.bspGrid.querySelectorAll('.bsp-card').forEach((card) => {
            const active = card.getAttribute('data-bsp-style') === activeBlockStyle;
            card.classList.toggle('active', active);
            card.setAttribute('aria-checked', active ? 'true' : 'false');
          });
        }
      }

      function setSettingsStyleMenuOpen(open) {
        if (!dom.settingsStyleWrap || !dom.settingsStyleBtn) return;
        const isOpen = Boolean(open);
        dom.settingsStyleWrap.classList.toggle('open', isOpen);
        dom.settingsStyleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }

      function openBlockStylePicker() {
        if (!dom.blockStylePickerOverlay) return;
        sound.unlock();
        markOverlayOpened();
        state.modal = 'BLOCK_PICKER';
        state.bombMode = false;
        syncBlockStyleUI();
        dom.blockStylePickerOverlay.classList.add('active');
      }

      function confirmBlockStylePicker() {
        sound.unlock();
        const shouldStartFresh = Boolean(state.introPendingBlockPicker);
        state.introPendingBlockPicker = false;
        markBlockStyleChosen();
        saveProgress();
        if (dom.blockStylePickerOverlay) dom.blockStylePickerOverlay.classList.remove('active');
        if (state.modal === 'BLOCK_PICKER') state.modal = 'NONE';
        if (shouldStartFresh) resetGame();
        sound.playPlace();
        const cur = BLOCK_STYLES.find((b) => b.id === activeBlockStyle);
        if (cur) showToast(tr().blockStyle, cur.label);
      }

      function openSettingsOverlay() {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        state.modal = 'SETTINGS';
        state.bombMode = false;
        setSettingsStyleMenuOpen(false);
        if (dom.watchAdGoldRow) dom.watchAdGoldRow.classList.remove('show');
        syncSettingsUI();
        syncBlockStyleUI();
        syncHudFrameUI();
        dom.settingsOverlay.classList.add('active');
      }

      function syncHudFrameUI() {}

      function closeSettingsOverlay() {
        setSettingsStyleMenuOpen(false);
        dom.settingsOverlay.classList.remove('active');
        if (dom.watchAdGoldRow) dom.watchAdGoldRow.classList.remove('show');
        if (state.modal === 'SETTINGS') state.modal = 'NONE';
        sound.playPickup();
      }

      function openPromoOverlay(fromShop = false) {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        promoOpenedFromShop = Boolean(fromShop);
        if (fromShop && dom.shopOverlay) {
          stopShopCooldownTimer();
          dom.shopOverlay.classList.remove('active');
        }
        state.modal = 'PROMO';
        state.bombMode = false;
        if (dom.promoInput) dom.promoInput.value = '';
        if (dom.promoFeedback) {
          dom.promoFeedback.textContent = '';
          dom.promoFeedback.className = 'promo-feedback';
        }
        dom.promoOverlay.classList.add('active');
        setTimeout(() => { if (dom.promoInput) dom.promoInput.focus(); }, 180);
      }

      function closePromoOverlay() {
        dom.promoOverlay.classList.remove('active');
        const returnToShop = promoOpenedFromShop;
        promoOpenedFromShop = false;
        if (state.modal === 'PROMO') {
          if (returnToShop) {
            openShopOverlay(shopOpenedFromGameOver);
            return;
          }
          state.modal = 'NONE';
        }
        sound.playPickup();
      }

      function redeemPromoCode() {
        const t = tr();
        const raw = (dom.promoInput ? dom.promoInput.value : '').trim().toUpperCase();
        const setMsg = (txt, isOk) => {
          if (!dom.promoFeedback) return;
          dom.promoFeedback.textContent = txt;
          dom.promoFeedback.className = `promo-feedback ${isOk ? 'success' : 'error'}`;
        };

        if (!raw) {
          setMsg(t.promoInvalid, false);
          sound.playInvalid();
          return;
        }

        if (raw === 'FREEEXP') {
          if (state.redeemedCodes.FREEEXP) {
            setMsg(t.promoUsed, false);
            sound.playInvalid();
            return;
          }
          state.redeemedCodes.FREEEXP = true;
          for (const p of PETS) {
            const cur = state.unlockedPets[p.id];
            if (!cur || cur.level < 3) {
              state.unlockedPets[p.id] = { level: 3, exp: 0, count: Math.max(1, cur ? cur.count : 1) };
            }
          }
          state.hasNewPet = true;
          saveProgress();
          sound.playAchievement();
          setMsg(t.promoFreeExpOk, true);
          showToast('PROMO: FREEEXP', t.promoFreeExpOk);
          if (dom.promoInput) dom.promoInput.value = '';
          return;
        }

        if (raw === 'INEEDSUMMON') {
          if (state.redeemedCodes.INEEDSUMMON) {
            setMsg(t.promoUsed, false);
            sound.playInvalid();
            return;
          }
          state.redeemedCodes.INEEDSUMMON = true;
          state.freeSummons += 10;
          saveProgress();
          sound.playAchievement();
          setMsg(t.promoSummonOk, true);
          showToast('PROMO: INEEDSUMMON', t.promoSummonOk);
          if (dom.promoInput) dom.promoInput.value = '';
          return;
        }

        if (raw === 'HELLBACK2409') {
          state.adminUnlocked = true;
          promoOpenedFromShop = false;
          saveProgress();
          sound.playAchievement();
          dom.promoOverlay.classList.remove('active');
          state.modal = 'ADMIN';
          showToast('ADMIN', t.promoAdminOn);
          return;
        }

        if (raw === 'BYEBYE') {
          if (!state.adminUnlocked) {
            setMsg(t.promoInvalid, false);
            sound.playInvalid();
            return;
          }
          state.adminUnlocked = false;
          promoOpenedFromShop = false;
          saveProgress();
          sound.playPickup();
          dom.promoOverlay.classList.remove('active');
          state.modal = 'NONE';
          showToast('ADMIN', t.promoAdminOff);
          return;
        }

        setMsg(t.promoInvalid, false);
        sound.playInvalid();
      }

      function getWelcomePackStage() {
        const raw = Number(state.welcomePackStage);
        if (Number.isFinite(raw) && raw >= 0) return Math.min(2, Math.floor(raw));
        return state.welcomePackPurchased ? 1 : 0;
      }

      const WELCOME_STAGE_CONFIGS = [
        {
          stage: 0,
          billingId: 'welcome_pack',
          qtyKey: 'packWelcome',
          tagKey: 'packOneTime',
          descKey: 'packWelcomeDesc',
          oldPrice: '199.99 TL',
          price: '59.99 TL',
          discountPct: 70,
          badgeKey: 'packSaleBadge',
          pillKey: 'packSalePill',
          oneTime: true
        },
        {
          stage: 1,
          billingId: 'starter_pack',
          qtyKey: 'packStarter',
          tagKey: 'packStarterTag',
          descKey: 'packStarterDesc',
          oldPrice: '199.99 TL',
          price: '99.99 TL',
          discountPct: 50,
          badgeKey: 'packStarterSaleBadge',
          pillKey: 'packStarterSalePill',
          oneTime: true
        },
        {
          stage: 2,
          billingId: 'treasure_chest',
          qtyKey: 'packTreasure',
          tagKey: 'packTreasureTag',
          descKey: 'packTreasureDesc',
          oldPrice: '',
          price: '199.99 TL',
          discountPct: 0,
          badgeKey: '',
          pillKey: '',
          oneTime: false
        }
      ];

      const ROYAL_PASS_PRICE_TL = '299.99 TL';

      function getRoyalPassSeasonNumber() {
        const seasonIdStr = String(state.seasonId || (typeof getCurrentSeasonId === 'function' ? getCurrentSeasonId() : '') || '');
        const sParts = seasonIdStr.split('-').map((n) => parseInt(n, 10));
        return (sParts.length >= 2 && Number.isFinite(sParts[0]) && Number.isFinite(sParts[1]))
          ? Math.max(1, (sParts[0] - 2026) * 12 + (sParts[1] - 11))
          : 1;
      }

      function buildRoyalPassContents() {
        const t = tr();
        let totalGold = 0;
        let totalSummons = 0;
        const foodTotals = {};
        const costumes = [];
        for (const entry of ROYAL_PASS_TIERS) {
          const r = entry && entry.royal;
          if (!r) continue;
          if (r.gold) totalGold += Number(r.gold) || 0;
          if (r.summons) totalSummons += Number(r.summons) || 0;
          if (r.foodId) {
            foodTotals[r.foodId] = (foodTotals[r.foodId] || 0) + (Number(r.qty) || 1);
          }
          if (r.costumeId) {
            costumes.push({ costumeId: r.costumeId, tier: entry.tier });
          }
        }
        const rows = [];
        for (const c of costumes) {
          const isHel = c.costumeId === 'helaine_forest';
          const name = isHel
            ? ((t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Muhafız Helaine')
            : ((t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Aşçı Ban');
          rows.push({
            img: isHel
              ? './assets/game/costumes/helaine_forest_avatar.webp?v=3'
              : './assets/game/costumes/chef_ban_avatar.webp?v=1',
            customName: name,
            customSub: t.packRoyalPassCostumeBonus || '+%5 ATK · +%5 DEF',
            customSub2: t.packRoyalPassCostumeTag || 'Kalıcı Destansı Kostüm',
            badgeText: typeof t.packRoyalPassTierBadge === 'function' ? t.packRoyalPassTierBadge(c.tier) : `SVY ${c.tier}`,
            isCostume: true
          });
        }
        if (totalGold > 0) {
          rows.push({
            img: REWARD_ART.gold,
            qty: totalGold,
            isGold: true,
            labelKey: 'packGoldGift',
            customSub: t.packRoyalPassGoldSub || ''
          });
        }
        if (totalSummons > 0) {
          rows.push({
            img: './assets/game/rewards/quest_summon_egg.webp',
            qty: totalSummons,
            labelKey: 'packSummonUnit',
            customSub: t.packRoyalPassSummonSub || ''
          });
        }
        ['heart_elixir', 'elixir', 'steak', 'berry'].forEach((fid) => {
          if (foodTotals[fid] > 0) {
            rows.push({ img: REWARD_ART[fid], qty: foodTotals[fid], foodId: fid });
          }
        });
        return rows;
      }

      const ROYAL_PASS_PACKAGE = {
        id: 'royal_pass',
        isRoyalPass: true,
        iconImg: './assets/game/rewards/rp_crest_emblem_v2.webp?v=2',
        qtyKey: 'packRoyalPassTitle',
        descKey: 'packRoyalPassDesc',
        contentsTitleKey: 'packRoyalPassContentsTitle',
        noteKey: 'packRoyalPassInstantNote',
        price: ROYAL_PASS_PRICE_TL,
        cls: 'royalpass',
        oneTime: false,
        bg: './assets/game/packs/bg_welcome.webp',
        getContents: buildRoyalPassContents,
        grant: () => {
          state.hasRoyalPass = true;
          if (typeof syncOwnedCostumesFromRoyalPass === 'function') syncOwnedCostumesFromRoyalPass();
        }
      };

      function getResolvedPackView(pkg) {
        if (!pkg) return null;
        if (pkg.isRoyalPass) {
          return {
            pkg,
            billingId: pkg.id,
            qtyKey: pkg.qtyKey,
            subKey: pkg.subKey,
            descKey: pkg.descKey,
            tagKey: '',
            price: pkg.price,
            oldPrice: pkg.oldPrice || '',
            discountPct: pkg.discountPct || 0,
            badgeKey: '',
            pillKey: '',
            oneTime: true,
            isOwned: Boolean(state.hasRoyalPass),
            stage: null
          };
        }
        if (pkg.id !== 'welcome_pack') {
          return {
            pkg,
            billingId: pkg.id,
            qtyKey: pkg.qtyKey,
            subKey: pkg.subKey,
            descKey: pkg.descKey,
            tagKey: '',
            price: pkg.price,
            oldPrice: pkg.oldPrice || '',
            discountPct: pkg.discountPct || 0,
            badgeKey: '',
            pillKey: '',
            oneTime: Boolean(pkg.oneTime),
            isOwned: Boolean(pkg.oneTime && pkg.purchasedKey && state[pkg.purchasedKey]),
            stage: null
          };
        }
        const st = getWelcomePackStage();
        const cfg = WELCOME_STAGE_CONFIGS[st] || WELCOME_STAGE_CONFIGS[0];
        return {
          pkg,
          billingId: cfg.billingId,
          qtyKey: cfg.qtyKey,
          subKey: pkg.subKey,
          descKey: cfg.descKey,
          tagKey: cfg.tagKey,
          price: cfg.price,
          oldPrice: cfg.oldPrice,
          discountPct: cfg.discountPct,
          badgeKey: cfg.badgeKey,
          pillKey: cfg.pillKey,
          oneTime: cfg.oneTime,
          isOwned: false,
          stage: cfg.stage
        };
      }

      const SHOP_PACKAGES = [
        {
          id: 'welcome_pack',
          isStagedWelcome: true,
          iconImg: './assets/game/packs/welcome_chest_clean.webp?v=2',
          iconFit: 'cover',
          qtyKey: 'packWelcome',
          subKey: 'packWelcomeShort',
          descKey: 'packWelcomeDesc',
          oldPrice: '199.99 TL',
          price: '59.99 TL',
          discountPct: 70,
          cls: 'welcome',
          oneTime: false,
          bg: './assets/game/packs/bg_welcome.webp',
          cardArt: './assets/game/packs/pack_welcome.webp',
          contents: [
            { img: './assets/aistudio/image_78345340_7023af3c.webp', qty: 1000, isGold: true, labelKey: 'packGoldGift', subKey: 'packGoldGiftDesc' },
            { img: './assets/game/rewards/quest_summon_egg.webp', qty: 10, labelKey: 'packSummonUnit', subKey: 'packSummonUnitDesc' },
            { img: REWARD_ART.heart_elixir, qty: 3, foodId: 'heart_elixir' },
            { img: REWARD_ART.elixir, qty: 5, foodId: 'elixir' },
            { img: REWARD_ART.berry, qty: 10, foodId: 'berry' },
            { img: REWARD_ART.costume_shard, qty: 3, labelKey: 'packCostumeShard', subKey: 'packCostumeShardSub' }
          ],
          grant: () => {
            if (typeof addGold === 'function') addGold(1000);
            else state.gold = (Number(state.gold) || 0) + 1000;
            state.freeSummons = (state.freeSummons || 0) + 10;
            state.foods.heart_elixir = (state.foods.heart_elixir || 0) + 3;
            state.foods.elixir = (state.foods.elixir || 0) + 5;
            state.foods.berry = (state.foods.berry || 0) + 10;
            state.costumeShards = (Number(state.costumeShards) || 0) + 3;
            const curStage = getWelcomePackStage();
            if (curStage === 0) {
              state.welcomePackPurchased = true;
              state.welcomePackStage = 1;
            } else if (curStage === 1) {
              state.welcomePackPurchased = true;
              state.welcomePackStage = 2;
            } else {
              state.welcomePackStage = 2;
            }
          }
        },
        {
          id: 'summon10',
          iconImg: './assets/game/rewards/quest_summon_egg.webp',
          iconFit: 'cover',
          qtyKey: 'packSummon10',
          descKey: 'packSummonDesc',
          price: '99.99 TL',
          cls: 'summon',
          bg: './assets/game/packs/bg_summon.webp',
          cardArt: './assets/game/packs/pack_summon10.jpg',
          directPurchase: true,
          ownedFn: () => state.freeSummons || 0,
          contents: [
            { img: './assets/game/rewards/quest_summon_egg.webp', qty: 10, labelKey: 'packSummonUnit', subKey: 'packSummonUnitDesc' }
          ],
          grant: () => {
            state.freeSummons = (state.freeSummons || 0) + 10;
          }
        },
        {
          id: 'elixir_pack',
          iconImg: './assets/game/rewards/dragonheart_elixir.webp',
          iconFit: 'cover',
          qtyKey: 'packElixir',
          subKey: 'packElixirSub',
          descKey: 'packElixirDesc',
          price: '99.99 TL',
          cls: 'elixir',
          bg: './assets/game/packs/bg_elixir.webp',
          cardArt: './assets/game/packs/pack_elixir.webp?v=2',
          contents: [
            { img: REWARD_ART.heart_elixir, qty: 3, foodId: 'heart_elixir' },
            { img: REWARD_ART.elixir, qty: 5, foodId: 'elixir' },
            { img: REWARD_ART.berry, qty: 10, foodId: 'berry' }
          ],
          grant: () => {
            state.foods.heart_elixir = (state.foods.heart_elixir || 0) + 3;
            state.foods.elixir = (state.foods.elixir || 0) + 5;
            state.foods.berry = (state.foods.berry || 0) + 10;
          }
        },
        {
          id: 'no_ads',
          iconImg: './assets/game/packs/ico_noads.webp',
          iconFit: 'cover',
          qtyKey: 'packNoAds',
          subKey: 'packNoAdsSub',
          descKey: 'packNoAdsDesc',
          price: '149.99 TL',
          cls: 'noads',
          oneTime: true,
          permanent: true,
          purchasedKey: 'noAdsPurchased',
          bg: './assets/game/packs/bg_noads.webp',
          cardArt: './assets/game/packs/pack_noads.webp',
          benefitsKey: 'packNoAdsBenefits',
          grant: () => {
            state.noAdsPurchased = true;
          }
        }
      ];

      let activePackDetail = null;

      function buildStarburstPolygon(points, outerR, innerR, cx = 50, cy = 50, offsetDeg = -90) {
        const coords = [];
        const total = points * 2;
        for (let i = 0; i < total; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = ((offsetDeg + (i * 360) / total) * Math.PI) / 180;
          coords.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
        }
        return coords.join(' ');
      }

      function splitSaleBadgeLabel(raw) {
        const str = String(raw || '%70 İNDİRİM').trim();
        const parts = str.split(/\s+/);
        if (parts.length >= 2) return { top: parts[0], bottom: parts.slice(1).join(' ') };
        return { top: str, bottom: '' };
      }

      function buildStarburstSealSvg(topText, bottomText, uid, compact = false) {
        const outerPts = buildStarburstPolygon(14, 48, 37.5, 50, 50, -90);
        const rimPts = buildStarburstPolygon(14, 43.2, 34.0, 50, 50, -90);
        const innerPts = buildStarburstPolygon(14, 38.6, 30.8, 50, 50, -90);
        const safeTop = String(topText || '').replace(/[<>&]/g, '');
        const safeBot = String(bottomText || '').replace(/[<>&]/g, '');
        const botFontSize = safeBot.length >= 7 ? 11.4 : (safeBot.length >= 5 ? 12.6 : 13.6);
        const textMarkup = compact || !safeBot
          ? `<text x="50" y="58.5" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="${safeTop.length >= 4 ? '26.5' : '29'}" fill="url(#sbTxt_${uid})" stroke="#3f060a" stroke-width="2.4" paint-order="stroke">${safeTop}</text>`
          : `<text x="50" y="46.5" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="27.5" fill="url(#sbTxt_${uid})" stroke="#3e060a" stroke-width="2.3" paint-order="stroke">${safeTop}</text>
             <text x="50" y="63.5" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="${botFontSize}" letter-spacing="0.2" fill="#fff1cc" stroke="#3e060a" stroke-width="1.7" paint-order="stroke">${safeBot}</text>`;
        return `<svg class="starburst-seal-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id="sbGold_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff4b8" />
              <stop offset="32%" stop-color="#f2c451" />
              <stop offset="68%" stop-color="#a86d16" />
              <stop offset="100%" stop-color="#e8b648" />
            </linearGradient>
            <linearGradient id="sbRim_${uid}" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stop-color="#6b3e06" />
              <stop offset="50%" stop-color="#ffe793" />
              <stop offset="100%" stop-color="#5c3405" />
            </linearGradient>
            <radialGradient id="sbRed_${uid}" cx="45%" cy="32%" r="64%">
              <stop offset="0%" stop-color="#e12d31" />
              <stop offset="58%" stop-color="#a51119" />
              <stop offset="100%" stop-color="#5a070c" />
            </radialGradient>
            <linearGradient id="sbTxt_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffbe6" />
              <stop offset="65%" stop-color="#f6d586" />
              <stop offset="100%" stop-color="#d29c3a" />
            </linearGradient>
          </defs>
          <polygon points="${outerPts}" fill="url(#sbGold_${uid})" stroke="#4c2c04" stroke-width="2" stroke-linejoin="round" />
          <polygon points="${rimPts}" fill="url(#sbRim_${uid})" opacity="0.82" stroke-linejoin="round" />
          <polygon points="${innerPts}" fill="url(#sbRed_${uid})" stroke="#f7cf6c" stroke-width="1.35" stroke-linejoin="round" />
          <circle cx="50" cy="50" r="29.5" fill="none" stroke="rgba(255,222,140,0.22)" stroke-width="0.9" />
          <ellipse cx="50" cy="33" rx="20" ry="10.5" fill="rgba(255,190,150,0.16)" />
          ${textMarkup}
        </svg>`;
      }

      function buildWelcomeCornerFlourishSvg(posClass) {
        return `<svg class="wc-corner ${posClass}" viewBox="0 0 36 36" aria-hidden="true">
          <path d="M2,2 L20,2 L16,5.5 L6.5,5.5 L5.5,6.5 L5.5,16 L2,20 Z" fill="url(#wcCornerGrad)" stroke="#5b3b09" stroke-width="0.7" />
          <path d="M5,5 Q12,5 12,12 Q5,12 5,5 Z" fill="#f7da83" opacity="0.85" />
          <path d="M2,22 C5,22 7,25 5.5,29 C4.5,31.5 2,33 2,34" fill="none" stroke="#e4b64c" stroke-width="1.5" stroke-linecap="round" />
          <path d="M22,2 C22,5 25,7 29,5.5 C31.5,4.5 33,2 34,2" fill="none" stroke="#e4b64c" stroke-width="1.5" stroke-linecap="round" />
          <path d="M7,15 C11,15 15,11 15,7" fill="none" stroke="#fff0b0" stroke-width="1" stroke-linecap="round" opacity="0.82" />
          <circle cx="10.5" cy="10.5" r="1.4" fill="#fff5c4" />
        </svg>`;
      }

      function getDynamicPackPrices(pkgView) {
        const input = {
          id: pkgView.billingId || pkgView.id,
          price: pkgView.price,
          oldPrice: pkgView.oldPrice || '',
          discountPct: pkgView.discountPct || 0
        };
        if (window.DragonsBillingPricing && typeof window.DragonsBillingPricing.resolvePackPrices === 'function') {
          return window.DragonsBillingPricing.resolvePackPrices(input);
        }
        return { price: input.price, oldPrice: input.oldPrice, currencyCode: 'TRY', isDynamic: false };
      }

      let billingPriceSubBound = false;
      function ensureBillingPriceUpdatesBound() {
        if (billingPriceSubBound) return;
        const bp = window.DragonsBillingPricing;
        if (!bp || typeof bp.onPricesUpdated !== 'function') return;
        billingPriceSubBound = true;
        bp.onPricesUpdated(() => {
          if (state.modal === 'SHOP') renderShopCards();
          if (activePackDetail) {
            const ov = document.getElementById('packDetailOverlay');
            if (ov && ov.classList.contains('active')) {
              const t = tr();
              const view = getResolvedPackView(activePackDetail);
              const resolved = getDynamicPackPrices(view);
              const oldEl = document.getElementById('packDetailOldPrice');
              const newEl = document.getElementById('packDetailNewPrice');
              const buyBtn = document.getElementById('packDetailBuyBtn');
              const buyLabel = document.getElementById('packDetailBuyBtnLabel');
              const hasOld = Boolean(resolved.oldPrice && !view.isOwned && view.discountPct > 0);
              if (oldEl) { oldEl.textContent = resolved.oldPrice; oldEl.hidden = !hasOld; }
              if (newEl) newEl.hidden = true;
              const priceRowEl = oldEl ? oldEl.parentElement : null;
              if (priceRowEl) priceRowEl.hidden = !hasOld;
              if (buyBtn && !view.isOwned) {
                const labelTxt = t.packBuyBtn(resolved.price);
                if (buyLabel) buyLabel.textContent = labelTxt;
                else buyBtn.textContent = labelTxt;
              }
            }
          }
        });
      }

      function closePackDetailModal() {
        const ov = document.getElementById('packDetailOverlay');
        if (ov) ov.classList.remove('active');
        activePackDetail = null;
      }

      function completePackPurchase(pkg, view, resolved) {
        const t = tr();
        pkg.grant();
        if (pkg.oneTime && pkg.purchasedKey) state[pkg.purchasedKey] = true;
        saveProgress();
        if (typeof updateHUD === 'function') {
          try { updateHUD(); } catch (_) {}
        }
        if (pkg.id === 'no_ads') {
          try { applyTranslations(); } catch (_) {}
          try { syncHeroChangeBtnLabel(); } catch (_) {}
        }
        sound.playAchievement();
        if (pkg.isRoyalPass) {
          haptic([24, 14, 34]);
          if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
          showToast(t.packRoyalPassTitle || 'ROYAL PASS', t.seasonRoyalActive || 'BİLET AKTİF');
          closePackDetailModal();
          if (typeof renderQuestsOverlay === 'function') renderQuestsOverlay();
          return;
        }
        showToast(t.packPurchaseSuccess(t[view.qtyKey]), resolved.price);
        closePackDetailModal();
        renderShopCards();
      }

      async function purchaseStorePack(pkg) {
        if (!pkg) return;
        const t = tr();
        sound.unlock();
        const view = getResolvedPackView(pkg);
        if (view.isOwned) {
          showToast(t.packAlreadyOwned, t[view.qtyKey]);
          sound.playInvalid();
          return;
        }
        const resolved = getDynamicPackPrices(view);

        // When Admin panel is unlocked, treat Buy clicks as completed purchases for testing
        if (state.adminUnlocked) {
          completePackPurchase(pkg, view, resolved);
          return;
        }

        const billing = window.dragonsBilling;
        if (billing && typeof billing.purchase === 'function') {
          try {
            const res = await billing.purchase(view.billingId);
            if (res && res.purchased) {
              completePackPurchase(pkg, view, resolved);
            } else {
              sound.playInvalid();
              showToast(t[view.qtyKey], t.packPurchasePending);
            }
          } catch (_) {
            sound.playInvalid();
            showToast(t[view.qtyKey], t.packPurchasePending);
          }
          return;
        }
        // Billing not connected: keep one-time packs active and do NOT mark purchased
        sound.playInvalid();
        showToast(t[view.qtyKey], t.packPurchasePending);
      }

      function openPackDetailModal(pkg) {
        if (!pkg) return;
        const t = tr();
        activePackDetail = pkg;
        const ov = document.getElementById('packDetailOverlay');
        const panelEl = document.getElementById('packDetailPanel');
        const bannerImg = document.getElementById('packDetailBannerImg');
        const iconImg = document.getElementById('packDetailIconImg');
        const saleBanner = document.getElementById('packDetailSaleBanner');
        const discountPill = document.getElementById('packDetailDiscountPill');
        const titleEl = document.getElementById('packDetailTitle');
        const tagEl = document.getElementById('packDetailTag');
        const descEl = document.getElementById('packDetailDesc');
        const secLabelEl = document.getElementById('packDetailContentsLabel');
        const itemsEl = document.getElementById('packDetailItems');
        const oldEl = document.getElementById('packDetailOldPrice');
        const newEl = document.getElementById('packDetailNewPrice');
        const buyBtn = document.getElementById('packDetailBuyBtn');
        const buyBtnLabel = document.getElementById('packDetailBuyBtnLabel');
        if (!ov || !itemsEl || !buyBtn) return;

        const view = getResolvedPackView(pkg);
        const resolved = getDynamicPackPrices(view);
        const isOwned = view.isOwned;
        const hasSale = Boolean(resolved.oldPrice && !isOwned && view.discountPct > 0);
        const pillText = view.pillKey && t[view.pillKey] ? t[view.pillKey] : (view.discountPct > 0 ? `-%${view.discountPct}` : '');

        if (panelEl) {
          panelEl.className = `market-aaa-panel pack-detail-panel theme-${pkg.cls}${hasSale ? ' has-sale' : ''}${isOwned ? ' is-owned' : ''}`;
        }
        if (bannerImg) bannerImg.src = pkg.bg || './assets/game/packs/bg_welcome.webp';
        if (iconImg) {
          iconImg.src = pkg.iconImg || './assets/game/packs/welcome_chest_clean.webp?v=2';
          iconImg.alt = t[view.qtyKey] || '';
        }
        if (saleBanner) {
          saleBanner.innerHTML = '';
          saleBanner.hidden = true;
        }
        if (discountPill) {
          discountPill.innerHTML = hasSale ? buildStarburstSealSvg(pillText, '', 'pdPrice', true) : '';
          discountPill.setAttribute('aria-label', pillText);
          discountPill.hidden = !hasSale;
        }
        if (titleEl) titleEl.textContent = String(t[view.qtyKey] || '').toLocaleUpperCase(state.lang === 'tr' ? 'tr-TR' : undefined);
        if (tagEl) {
          if (pkg.isRoyalPass) {
            const sNum = getRoyalPassSeasonNumber();
            const dLeft = typeof getSeasonDaysLeft === 'function' ? getSeasonDaysLeft() : 1;
            tagEl.textContent = typeof t.packRoyalPassTag === 'function' ? t.packRoyalPassTag(sNum, dLeft) : `Sezon ${sNum} · ${dLeft} Gün`;
          } else if (isOwned) tagEl.textContent = t.packPurchased;
          else if (view.tagKey && t[view.tagKey]) tagEl.textContent = t[view.tagKey];
          else if (pkg.permanent) tagEl.textContent = t.packPermanent;
          else if (view.oneTime) tagEl.textContent = t.packOneTime;
          else tagEl.textContent = t.packRepeatable;
        }
        if (descEl) {
          descEl.textContent = (view.descKey && t[view.descKey]) || '';
          descEl.hidden = !descEl.textContent;
        }
        if (secLabelEl) {
          secLabelEl.textContent = (pkg.contentsTitleKey && t[pkg.contentsTitleKey])
            ? t[pkg.contentsTitleKey]
            : (pkg.benefitsKey ? t.packBenefitsTitle : t.packContentsTitle);
        }
        if (oldEl) {
          oldEl.textContent = hasSale ? resolved.oldPrice : '';
          oldEl.hidden = !hasSale;
        }
        if (newEl) {
          newEl.textContent = resolved.price;
          newEl.hidden = true;
        }
        const priceRowEl = oldEl ? oldEl.parentElement : null;
        if (priceRowEl) {
          priceRowEl.hidden = !hasSale;
        }

        if (pkg.benefitsKey && Array.isArray(t[pkg.benefitsKey])) {
          const checkSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
          itemsEl.innerHTML = t[pkg.benefitsKey].map((b) => `
            <div class="pack-detail-row is-benefit">
              <span class="pdr-check" aria-hidden="true">${checkSvg}</span>
              <span class="pdr-meta">
                <span class="pdr-name">${b.title}</span>
                <span class="pdr-sub">${b.desc}</span>
              </span>
            </div>
          `).join('');
        } else {
          const list = typeof pkg.getContents === 'function' ? pkg.getContents() : (pkg.contents || []);
          const rowsHtml = list.map((c) => {
            const name = c.customName || (c.foodId ? t.foodNames[c.foodId] : t[c.labelKey]);
            const foodObj = c.foodId ? FOOD_MAP[c.foodId] : null;
            const sub = c.customSub || (foodObj
              ? `+${foodObj.exp} EXP`
              : (c.subKey && t[c.subKey] ? t[c.subKey] : ''));
            const qtyText = c.badgeText || (c.isGold ? `+${fmtNum(c.qty)}` : `×${c.qty}`);
            const rowCls = c.isCostume ? ' is-costume-bonus' : (c.isGold ? ' is-gold-bonus' : '');
            const subCls = c.isCostume ? ' is-costume' : (foodObj ? ' is-exp' : (c.isGold ? ' is-gold' : ''));
            return `
              <div class="pack-detail-row${rowCls}">
                <span class="pdr-ico${c.isCostume ? ' is-costume' : ''}"><img src="${c.img}" alt="${name}" loading="eager" decoding="sync" referrerpolicy="no-referrer" /></span>
                <span class="pdr-meta">
                  <span class="pdr-name">${name}</span>
                  ${sub ? `<span class="pdr-sub${subCls}">${sub}</span>` : ''}
                  ${c.customSub2 ? `<span class="pdr-sub is-costume-tag">${c.customSub2}</span>` : ''}
                </span>
                <span class="pdr-qty${c.isCostume ? ' is-tier-badge' : ''}">${qtyText}</span>
              </div>
            `;
          }).join('');
          const noteHtml = (pkg.noteKey && t[pkg.noteKey])
            ? `<div class="pack-detail-note">${t[pkg.noteKey]}</div>`
            : '';
          itemsEl.innerHTML = rowsHtml + noteHtml;
        }

        buyBtn.disabled = isOwned;
        const buyLabelTxt = isOwned
          ? (pkg.isRoyalPass ? (t.packRoyalPassActiveBtn || t.seasonRoyalActive || 'BİLET AKTİF') : t.packPurchased)
          : t.packBuyBtn(resolved.price);
        if (buyBtnLabel) buyBtnLabel.textContent = buyLabelTxt;
        else buyBtn.textContent = buyLabelTxt;
        sound.playPickup();
        ov.classList.add('active');
      }

      document.getElementById('packDetailCloseBtn')?.addEventListener('click', closePackDetailModal);
      document.getElementById('packDetailOverlay')?.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'packDetailOverlay') closePackDetailModal();
      });
      document.getElementById('packDetailBuyBtn')?.addEventListener('click', () => {
        if (activePackDetail) purchaseStorePack(activePackDetail);
      });

      let shopCooldownTimer = null;

      function stopShopCooldownTimer() {
        if (shopCooldownTimer) {
          clearInterval(shopCooldownTimer);
          shopCooldownTimer = null;
        }
      }

      function renderShopCards() {
        const t = tr();
        ensureFoodDailyReset();
        const goldBalEl = document.getElementById('shopGoldBalance');
        if (goldBalEl) {
          goldBalEl.textContent = state.unlimitedGold ? '∞' : fmtNum(Math.max(0, Math.floor(Number(state.gold) || 0)));
        }
        if (typeof updateServerClockDOM === 'function') updateServerClockDOM();
        if (dom.shopFoodTitle) dom.shopFoodTitle.textContent = t.shopFoodTitle;
        if (dom.shopPackTitle) dom.shopPackTitle.textContent = t.shopPackTitle;
        if (dom.shopFoodGrid) {
          dom.shopFoodGrid.innerHTML = '';
          const foodBgMap = {
            berry: './assets/game/bg/fire_bg.webp',
            steak: './assets/game/bg/water_bg.webp',
            elixir: './assets/game/bg/lightning_bg_gold.webp'
          };
          const aiPlaySvg = `<svg class="ai-ico" width="14" height="10.5" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.2 1H20.8C22.567 1 24 2.343 24 4V14C24 15.657 22.567 17 20.8 17H3.2C1.433 17 0 15.657 0 14V4C0 2.343 1.433 1 3.2 1ZM2.5 3V5.3H4.8V3H2.5ZM2.5 7.85V10.15H4.8V7.85H2.5ZM2.5 12.7V15H4.8V12.7H2.5ZM19.2 3V5.3H21.5V3H19.2ZM19.2 7.85V10.15H21.5V7.85H19.2ZM19.2 12.7V15H21.5V12.7H19.2ZM9.4 4.9L16.2 9L9.4 13.1V4.9Z"/></svg>`;
          FOOD_ITEMS.filter((f) => !f.adOnly).forEach((f) => {
            const rem = getFoodRemainingToday(f.id);
            const card = document.createElement('div');
            card.className = `shop-food-card food-${f.id}${rem <= 0 ? ' is-soldout' : ''}`;
            card.innerHTML = `
              <span class="sfi"><img class="food-art-img" src="${f.img}" alt="${t.foodNames[f.id]}" referrerpolicy="no-referrer" /></span>
              <span class="sfn">${t.foodNames[f.id]}</span>
              <span class="sfx">+${f.exp} EXP</span>
              <span class="sf-owned">${t.foodOwned(state.foods[f.id] || 0)}</span>
              <span class="sfl ${rem <= 0 ? 'empty' : ''}">${t.foodLeftToday(rem, f.dailyLimit)}</span>
              <button class="sfp" type="button" ${rem <= 0 ? 'disabled' : ''}><img class="sfp-coin" src="./assets/aistudio/image_78345340_7023af3c.webp" alt="" referrerpolicy="no-referrer" />${f.cost}</button>
            `;
            const buyBtn = card.querySelector('.sfp');
            if (buyBtn) {
              buyBtn.addEventListener('click', () => {
                if (buyFoodItem(f.id)) renderShopCards();
              });
            }
            dom.shopFoodGrid.appendChild(card);
          });

          const cdMs = getFoodAdCooldownMs();
          const onCd = cdMs > 0;
          const adFoodCard = document.createElement('div');
          adFoodCard.className = `shop-food-card ad${onCd ? ' is-cooldown' : ''}`;
          adFoodCard.innerHTML = `
            <span class="sfa-left">
              <span class="sfi"><img class="food-art-img" src="${REWARD_ART.heart_elixir}" alt="${t.foodNames.heart_elixir}" referrerpolicy="no-referrer" /></span>
              <span class="sfa-meta">
                <span class="sfn">${t.foodAdBtn}</span>
                <span class="sfa-sub">+1500 EXP</span>
              </span>
            </span>
            <button class="sfp" id="shopFoodAdTimer" type="button" ${onCd ? 'disabled' : ''}>${onCd ? formatCooldownHMS(cdMs) : ((state && state.noAdsPurchased) ? `<span>${t.foodAdNoAdsShort || 'AL'}</span>` : `${aiPlaySvg}<span>${t.foodAdShort}</span>`)}</button>
          `;
          const adBtn = adFoodCard.querySelector('#shopFoodAdTimer');
          if (adBtn) {
            adBtn.addEventListener('click', () => {
              if (getFoodAdCooldownMs() > 0) return;
              runCustomRewardedAd(t.foodAdBtn, t.foodAdSub, 'SHOP', () => {
                state.foods.heart_elixir = (state.foods.heart_elixir || 0) + 1;
                const nowSrv = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
                state.foodAdNextAt = nowSrv + FOOD_AD_COOLDOWN_MS;
                saveProgress();
                sound.playCoin();
                showToast(t.foodBought(t.foodNames.heart_elixir), '+1500 EXP');
                renderShopCards();
              });
            });
          }
          dom.shopFoodGrid.appendChild(adFoodCard);

          stopShopCooldownTimer();
          if (onCd && state.modal === 'SHOP') {
            shopCooldownTimer = setInterval(() => {
              if (state.modal !== 'SHOP') { stopShopCooldownTimer(); return; }
              const left = getFoodAdCooldownMs();
              const timerEl = document.getElementById('shopFoodAdTimer');
              if (left <= 0) {
                stopShopCooldownTimer();
                renderShopCards();
              } else if (timerEl) {
                timerEl.textContent = formatCooldownHMS(left);
              }
            }, 1000);
          }
        }

        if (!dom.shopGrid) return;
        dom.shopGrid.innerHTML = '';
        if (dom.shopSoonNote) dom.shopSoonNote.textContent = t.shopSoonNote;
        SHOP_PACKAGES.forEach((pkg) => {
          const view = getResolvedPackView(pkg);
          const resolved = getDynamicPackPrices(view);
          const isPurchased = view.isOwned;
          const hasSale = Boolean(resolved.oldPrice && !isPurchased && view.discountPct > 0);
          const card = document.createElement('div');
          card.setAttribute('role', 'button');
          card.tabIndex = isPurchased ? -1 : 0;
          if (isPurchased) card.setAttribute('aria-disabled', 'true');
          card.className = `shop-card ${pkg.cls}${hasSale ? ' has-sale' : ''}${isPurchased ? ' is-purchased disabled' : ''}`;
          const titleUpper = String(t[view.qtyKey] || '').toLocaleUpperCase(state.lang === 'tr' ? 'tr-TR' : undefined);
          const subText = view.subKey
            ? t[view.subKey]
            : (pkg.ownedFn ? t.ownedLabel(pkg.ownedFn()) : t.packInspectHint);
          const badgeLabel = view.badgeKey && t[view.badgeKey] ? t[view.badgeKey] : '';
          const saleBadgeHtml = hasSale && pkg.id === 'welcome_pack' && badgeLabel
            ? (() => {
                const split = splitSaleBadgeLabel(badgeLabel);
                return `<span class="welcome-starburst-badge" aria-label="${badgeLabel}">${buildStarburstSealSvg(split.top, split.bottom, `wpCard_s${view.stage ?? 0}`, false)}</span>`;
              })()
            : '';
          const priceInner = isPurchased
            ? `<span class="wp-btn-main is-owned">${t.packPurchased}</span>`
            : (hasSale
              ? `<span class="wp-btn-old">${resolved.oldPrice}</span><span class="wp-btn-main">${resolved.price}</span>`
              : `<span class="wp-btn-main">${resolved.price}</span>`);

          card.innerHTML = `
            <img class="shop-art-img" src="${pkg.cardArt || pkg.iconImg}" alt="" decoding="async" referrerpolicy="no-referrer" />
            ${saleBadgeHtml}
            <span class="shop-card-scrim" aria-hidden="true"></span>
            <div class="shop-card-footer">
              <span class="shop-card-title">${titleUpper}</span>
              <span class="shop-card-sub">${subText}</span>
              <button type="button" class="wp-price-plaque shop-card-price-btn${isPurchased ? ' is-owned' : ''}" ${isPurchased ? 'disabled' : ''}>
                <span class="wp-rivet tl" aria-hidden="true"></span>
                <span class="wp-rivet tr" aria-hidden="true"></span>
                <span class="wp-rivet bl" aria-hidden="true"></span>
                <span class="wp-rivet br" aria-hidden="true"></span>
                ${priceInner}
              </button>
            </div>
          `;

          const priceBtn = card.querySelector('.wp-price-plaque, .shop-price');
          if (priceBtn) {
            priceBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              if (isPurchased) return;
              purchaseStorePack(pkg);
            });
          }

          const onCardActivate = () => {
            if (isPurchased) return;
            if (pkg.directPurchase) {
              purchaseStorePack(pkg);
            } else {
              openPackDetailModal(pkg);
            }
          };
          card.addEventListener('click', onCardActivate);
          card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onCardActivate();
            }
          });
          dom.shopGrid.appendChild(card);
        });
      }

      function openShopOverlay(fromGameOver = false) {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        ensureBillingPriceUpdatesBound();
        shopOpenedFromGameOver = Boolean(fromGameOver);
        state.modal = 'SHOP';
        state.bombMode = false;
        renderShopCards();
        if (window.DragonsBillingPricing && typeof window.DragonsBillingPricing.refreshStorePrices === 'function') {
          window.DragonsBillingPricing.refreshStorePrices([
            'welcome_pack',
            'starter_pack',
            'treasure_chest',
            'royal_pass',
            ...SHOP_PACKAGES.filter((p) => p.id !== 'welcome_pack').map((p) => p.id)
          ]);
        }
        if (typeof syncServerClock === 'function') {
          syncServerClock().then(() => {
            if (state.modal === 'SHOP') renderShopCards();
          });
        }
        if (dom.shopAdminBtn) dom.shopAdminBtn.hidden = !state.adminUnlocked;
        dom.shopOverlay.classList.add('active');
      }

      function closeShopOverlay() {
        stopShopCooldownTimer();
        closePackDetailModal();
        dom.shopOverlay.classList.remove('active');
        if (state.modal === 'SHOP') {
          state.modal = shopOpenedFromGameOver ? 'GAME_OVER' : 'NONE';
        }
        shopOpenedFromGameOver = false;
        sound.playPickup();
      }

      function syncHeroChangeBtnLabel() {
        const t = tr();
        if (dom.changeHeroBtn) dom.changeHeroBtn.textContent = t.change;
        if (dom.watchAdGoldBtn) {
          dom.watchAdGoldBtn.textContent = (state && state.noAdsPurchased && typeof t.watchAdBtnNoAds === 'function')
            ? t.watchAdBtnNoAds(AD_GOLD_REWARD)
            : t.watchAdBtn;
        }
        if (dom.watchAdGoldRow) {
          const canAfford = state.unlimitedGold || state.gold >= HERO_CHANGE_COST;
          if (canAfford) dom.watchAdGoldRow.classList.remove('show');
        }
      }

      function startRewardedGoldAd() {
        sound.unlock();
        if (state && state.noAdsPurchased) {
          addGold(AD_GOLD_REWARD);
          sound.playCoin();
          state.modal = 'SETTINGS';
          syncHeroChangeBtnLabel();
          showToast(`+${AD_GOLD_REWARD} G`, `${Math.round(state.gold)} / ${HERO_CHANGE_COST} G`);
          return;
        }
        if (adIntervalTimer) return;
        const t = tr();
        state.modal = 'AD';
        dom.adTitle.textContent = t.adGoldTitle;
        dom.adSubText.textContent = t.adGoldSub;
        dom.adProgressBar.style.width = '0%';
        dom.adTimerText.textContent = '3s';
        dom.adOverlay.classList.add('active');

        const start = performance.now();
        const totalMs = 2600;
        adIntervalTimer = setInterval(() => {
          const elapsed = performance.now() - start;
          dom.adProgressBar.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;
          dom.adTimerText.textContent = `${Math.max(0, Math.ceil((totalMs - elapsed) / 1000))}s`;
          if (elapsed >= totalMs) {
            clearInterval(adIntervalTimer);
            adIntervalTimer = null;
            dom.adOverlay.classList.remove('active');
            dom.adTitle.textContent = t.adTitle;
            dom.adSubText.textContent = t.adSub;
            addGold(AD_GOLD_REWARD);
            sound.playCoin();
            state.modal = 'SETTINGS';
            syncHeroChangeBtnLabel();
            showToast(`+${AD_GOLD_REWARD} G`, `${Math.round(state.gold)} / ${HERO_CHANGE_COST} G`);
          }
        }, 60);
      }

      function startAirDragonAd(fromGameOver = false) {
        sound.unlock();
        if (adIntervalTimer) return;
        if (fromGameOver && state.adRevivesUsed >= 2) return;
        if (state && state.noAdsPurchased) {
          state.modal = 'NONE';
          if (fromGameOver) state.adRevivesUsed += 1;
          const rolledStage = Math.random() < 0.50 ? 1 : 2;
          showToast(`AIR DRAGON · ${getFormName(rolledStage)}`, rolledStage === 2 ? '8×8!' : '6×6!');
          startDragonPowerCinematic(PET_MAP.air_dragon, false, rolledStage, true);
          return;
        }
        const t = tr();
        state.modal = 'AD';
        dom.adTitle.textContent = t.adTitle;
        dom.adSubText.textContent = t.adSub;
        dom.adProgressBar.style.width = '0%';
        dom.adTimerText.textContent = '3s';
        dom.adOverlay.classList.add('active');

        const start = performance.now();
        const totalMs = 2800;
        adIntervalTimer = setInterval(() => {
          const elapsed = performance.now() - start;
          const pct = Math.min(100, (elapsed / totalMs) * 100);
          dom.adProgressBar.style.width = `${pct}%`;
          const left = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
          dom.adTimerText.textContent = `${left}s`;
          if (elapsed >= totalMs) {
            clearInterval(adIntervalTimer);
            adIntervalTimer = null;
            dom.adOverlay.classList.remove('active');
            state.modal = 'NONE';
            if (fromGameOver) state.adRevivesUsed += 1;
            // Exact odds: 0% Baby / 50% Young (6x6) / 50% Adult (8x8)
            const rolledStage = Math.random() < 0.50 ? 1 : 2;
            showToast(`AIR DRAGON · ${getFormName(rolledStage)}`, rolledStage === 2 ? '8×8!' : '6×6!');
            startDragonPowerCinematic(PET_MAP.air_dragon, false, rolledStage, true);
          }
        }, 60);
      }

      function startUnlockDragonAd(petId) {
        if (!petId || !PET_MAP[petId]) return;
        if (state.unlockedPets && state.unlockedPets[petId]) return;
        sound.unlock();
        if (state && state.noAdsPurchased) {
          if (!state.unlockedPets || typeof state.unlockedPets !== 'object') state.unlockedPets = {};
          state.unlockedPets[petId] = { level: 1, exp: 0, count: 1 };
          state.hasNewPet = true;
          if (state.pendingDragonExp) delete state.pendingDragonExp[petId];
          if (state.goAnim && Array.isArray(state.goAnim.entries)) {
            const target = state.goAnim.entries.find((e) => e.pid === petId);
            if (target) {
              target.isOwned = true;
              target.gain = 0;
              target.startLv = 1;
              target.endLv = 1;
              target.startExp = 0;
              target.endExp = 0;
              target.startTotal = 0;
              target.endTotal = 0;
            }
          }
          saveProgress();
          sound.playCoin();
          const t = tr();
          const dName = (t.dragonNames && t.dragonNames[petId]) || PET_MAP[petId].enName;
          showToast(t.goDragonUnlocked(dName), '');
          return;
        }
        if (adIntervalTimer) return;
        const t = tr();
        const dName = (t.dragonNames && t.dragonNames[petId]) || PET_MAP[petId].enName;
        state.modal = 'AD';
        dom.adTitle.textContent = t.adUnlockTitle || 'Unlocking Dragon';
        dom.adSubText.textContent = t.adUnlockSub || dName;
        dom.adProgressBar.style.width = '0%';
        dom.adTimerText.textContent = '3s';
        dom.adOverlay.classList.add('active');

        const start = performance.now();
        const totalMs = 2600;
        adIntervalTimer = setInterval(() => {
          const elapsed = performance.now() - start;
          dom.adProgressBar.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;
          dom.adTimerText.textContent = `${Math.max(0, Math.ceil((totalMs - elapsed) / 1000))}s`;
          if (elapsed >= totalMs) {
            clearInterval(adIntervalTimer);
            adIntervalTimer = null;
            dom.adOverlay.classList.remove('active');
            dom.adTitle.textContent = t.adTitle;
            dom.adSubText.textContent = t.adSub;
            if (!state.unlockedPets || typeof state.unlockedPets !== 'object') state.unlockedPets = {};
            state.unlockedPets[petId] = { level: 1, exp: 0, count: 1 };
            state.hasNewPet = true;
            if (state.pendingDragonExp) delete state.pendingDragonExp[petId];
            if (state.goAnim && Array.isArray(state.goAnim.entries)) {
              const target = state.goAnim.entries.find((e) => e.pid === petId);
              if (target) {
                target.isOwned = true;
                target.gain = 0;
                target.startLv = 1;
                target.endLv = 1;
                target.startExp = 0;
                target.endExp = 0;
                target.startTotal = 0;
                target.endTotal = 0;
              }
            }
            saveProgress();
            sound.playCoin();
            state.modal = 'GAME_OVER';
            showToast(t.goDragonUnlocked ? t.goDragonUnlocked(dName) : `${dName} Unlocked!`, 'Lv.1');
          }
        }, 60);
      }

      function openPrivacyOverlay() {
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        const t = tr();
        if (dom.privacyTitle) dom.privacyTitle.textContent = t.privacyTitle;
        if (dom.privacyBody) dom.privacyBody.textContent = t.privacyBody;
        if (dom.privacyOverlay) dom.privacyOverlay.classList.add('active');
        state.modal = 'PRIVACY';
      }

      function closePrivacyOverlay() {
        if (dom.privacyOverlay) dom.privacyOverlay.classList.remove('active');
        if (state.modal === 'PRIVACY') state.modal = 'SETTINGS';
        sound.playPickup();
      }

      // =========================================================================
      // PHASE 2: DAILY LOGIN REWARDS, QUESTS, BADGES & PVP TICKETS
      // =========================================================================
      let rrQueue = [];
      let rrIdx = 0;
      let rrCountRaf = 0;
      let rrLastCoinSfx = 0;
      let rrCanAdvance = false;
      let rrReadyTimer = 0;
      let rrOverlayBound = false;

      function setRewardRevealReady(ready, isLast) {
        rrCanAdvance = Boolean(ready);
        const ov = document.getElementById('rewardRevealOverlay');
        const hintEl = document.getElementById('rrTapHint');
        if (ov) ov.classList.toggle('is-ready', rrCanAdvance);
        if (hintEl) {
          const t = tr();
          hintEl.textContent = rrCanAdvance ? (isLast ? (t.rrTapClose || 'TAP TO CLOSE') : (t.rrTapNext || 'TAP TO CONTINUE')) : '';
        }
      }

      function closeRewardRevealStep() {
        if (rrCountRaf) {
          cancelAnimationFrame(rrCountRaf);
          rrCountRaf = 0;
        }
        if (rrReadyTimer) {
          clearTimeout(rrReadyTimer);
          rrReadyTimer = 0;
        }
        setRewardRevealReady(false, false);
        rrIdx += 1;
        if (rrIdx < rrQueue.length) {
          showRewardRevealStep(rrIdx);
        } else {
          const ov = document.getElementById('rewardRevealOverlay');
          if (ov) ov.classList.remove('active', 'is-ready', 'is-costume-showcase');
          rrQueue = [];
          rrIdx = 0;
          renderQuestsOverlay();
        }
      }

      function showRewardRevealStep(idx) {
        const step = rrQueue[idx];
        if (!step) return;
        const isLast = idx >= rrQueue.length - 1;
        const ov = document.getElementById('rewardRevealOverlay');
        const kicker = document.getElementById('rrDayKicker');
        const img = document.getElementById('rrArtImg');
        const valEl = document.getElementById('rrValue');
        const subEl = document.getElementById('rrSub');
        const dotsEl = document.getElementById('rrDots');
        const sparksEl = document.getElementById('rrSparks');
        if (!ov || !img || !valEl) return;

        if (!rrOverlayBound) {
          rrOverlayBound = true;
          ov.addEventListener('click', (e) => {
            if (!ov.classList.contains('active')) return;
            if (e.target && e.target.closest && e.target.closest('#rrCloseBtn')) return;
            if (!rrCanAdvance) return;
            closeRewardRevealStep();
          });
        }

        if (rrReadyTimer) {
          clearTimeout(rrReadyTimer);
          rrReadyTimer = 0;
        }
        setRewardRevealReady(false, isLast);

        // Re-trigger card pop & stage-specific art animation cleanly
        const card = ov.querySelector('.rr-card');
        if (card) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        }
        const artFrame = document.getElementById('rrArtFrame');
        const nameplateEl = document.getElementById('rrNameplate');
        const nameplateSpan = nameplateEl ? nameplateEl.querySelector('span') : null;
        const costumeBanner = document.getElementById('rrCostumeBanner');
        const isCostumeStep = step.kind === 'costume';
        ov.classList.toggle('is-costume-showcase', isCostumeStep);
        ov.setAttribute('data-rr-kind', isCostumeStep ? 'costume' : (step.isGold ? 'gold' : (step.kind || 'gold')));
        if (isCostumeStep && step.cosTheme) {
          ov.setAttribute('data-cos-theme', step.cosTheme);
        } else {
          ov.removeAttribute('data-cos-theme');
        }
        if (artFrame) {
          artFrame.className = 'rr-art-frame';
          void artFrame.offsetWidth;
          if (isCostumeStep) {
            artFrame.classList.add('is-costume');
            const npText = (step.label || '').trim();
            if (npText && !step.hasBakedNameplate) {
              artFrame.classList.add('has-nameplate');
              const dispNp = formatCostumePlaqueText(npText, step.cosTheme);
              if (nameplateSpan) {
                const langAttr = state.lang === 'tr' ? 'tr' : (state.lang || 'en');
                const html = wrapHeroNameLang(dispNp);
                nameplateSpan.setAttribute('lang', langAttr);
                nameplateSpan.innerHTML = `<span class="np-layer np-stroke" aria-hidden="true">${html}</span><span class="np-layer np-fill">${html}</span>`;
              }
              requestAnimationFrame(() => {
                if (nameplateEl && nameplateSpan) fitCostumeNameplate(artFrame, nameplateEl, nameplateSpan);
              });
            } else {
              artFrame.style.removeProperty('--np-cqw');
              if (nameplateSpan) {
                nameplateSpan.style.fontSize = '';
                nameplateSpan.textContent = '';
              }
            }
          } else {
            artFrame.style.removeProperty('--np-cqw');
            if (nameplateSpan) nameplateSpan.textContent = '';
            if (step.isGold) artFrame.classList.add('is-gold');
            else if (step.kind === 'food') artFrame.classList.add('is-food');
            else if (step.kind === 'elixir') artFrame.classList.add('is-elixir');
            else if (step.kind === 'summon') artFrame.classList.add('is-summon');
          }
        }
        if (costumeBanner) {
          if (isCostumeStep) {
            const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'tr';
            costumeBanner.textContent = lang === 'en' ? 'NEW COSTUME UNLOCKED!'
              : lang === 'de' ? 'NEUES KOSTÜM FREIGESCHALTET!'
                : lang === 'fr' ? 'NOUVEAU COSTUME DÉBLOQUÉ !'
                  : 'YENİ KOSTÜM KAZANILDI!';
            costumeBanner.hidden = false;
          } else {
            costumeBanner.hidden = true;
            costumeBanner.textContent = '';
          }
        }
        if (kicker) kicker.textContent = step.kicker || '';
        img.src = step.img;
        img.alt = step.label || '';
        if (subEl) subEl.textContent = step.sub || '';
        if (dotsEl) {
          dotsEl.innerHTML = rrQueue.length > 1
            ? rrQueue.map((_, i) => `<span class="rr-dot ${i === idx ? 'active' : ''}"></span>`).join('')
            : '';
        }
        if (sparksEl) {
          sparksEl.innerHTML = '';
          const sparkCount = step.isGold ? 16 : step.kind === 'summon' ? 18 : 10;
          for (let i = 0; i < sparkCount; i++) {
            const ang = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.28;
            const dist = (step.isGold || step.kind === 'summon' ? 98 : 78) + Math.random() * 68;
            const sp = document.createElement('span');
            sp.className = 'rr-coin-spark';
            sp.style.left = '50%';
            sp.style.top = '42%';
            sp.style.setProperty('--tx', `${Math.round(Math.cos(ang) * dist)}px`);
            sp.style.setProperty('--ty', `${Math.round(Math.sin(ang) * dist - 14)}px`);
            const baseDelay = step.kind === 'summon' ? 880 : 0;
            sp.style.animationDelay = `${baseDelay + Math.round(Math.random() * 260)}ms`;
            sparksEl.appendChild(sp);
          }
        }

        if (rrCountRaf) {
          cancelAnimationFrame(rrCountRaf);
          rrCountRaf = 0;
        }

        if (step.isGold && step.amount > 0) {
          valEl.className = 'rr-value gold-count';
          valEl.textContent = `1 GOLD`;
          const start = performance.now();
          const dur = 1050;
          const target = step.amount;
          rrLastCoinSfx = 0;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 2.4);
            const cur = Math.max(1, Math.min(target, Math.round(1 + (target - 1) * eased)));
            valEl.textContent = `${cur} GOLD`;
            if (now - rrLastCoinSfx > 105 && p < 0.98) {
              rrLastCoinSfx = now;
              sound.playCoin();
            }
            if (p < 1) {
              rrCountRaf = requestAnimationFrame(tick);
            } else {
              valEl.textContent = `${target} GOLD`;
              sound.playAchievement();
              rrCountRaf = 0;
              setRewardRevealReady(true, isLast);
            }
          };
          rrCountRaf = requestAnimationFrame(tick);
        } else {
          valEl.className = 'rr-value';
          valEl.innerHTML = wrapHeroNameLang(step.label);
          if (step.kind === 'summon' || step.kind === 'costume') sound.playEggHatchReveal();
          else if (step.kind === 'elixir') sound.playElixirReward();
          else if (step.kind === 'food') sound.playFoodReward();
          else sound.playCoin();
          const readyDelay = step.kind === 'summon' ? 1450 : step.kind === 'costume' ? 520 : 320;
          rrReadyTimer = setTimeout(() => {
            rrReadyTimer = 0;
            setRewardRevealReady(true, isLast);
          }, readyDelay);
        }

        ov.classList.add('active');
        const closeBtn = document.getElementById('rrCloseBtn');
        if (closeBtn) {
          closeBtn.onclick = (e) => {
            if (e && e.stopPropagation) e.stopPropagation();
            closeRewardRevealStep();
          };
        }
      }

      function openLoginRewardReveal(entry) {
        const t = tr();
        const kicker = t.loginDayLabel(entry.day);
        const queue = [];
        if (entry.foodId && entry.foodQty > 0 && FOOD_MAP[entry.foodId]) {
          const f = FOOD_MAP[entry.foodId];
          queue.push({
            kicker,
            kind: (entry.foodId === 'elixir' || entry.foodId === 'heart_elixir') ? 'elixir' : 'food',
            img: f.img,
            label: `×${entry.foodQty} ${t.foodNames[entry.foodId]}`,
            sub: `+${f.exp * entry.foodQty} EXP`
          });
        }
        if (entry.summons > 0) {
          queue.push({
            kicker,
            kind: 'summon',
            img: REWARD_ART.questSummon,
            label: `×${entry.summons} SUMMON`,
            sub: ''
          });
        }
        if (entry.gold > 0) {
          queue.push({
            kicker,
            kind: 'gold',
            img: REWARD_ART.gold,
            isGold: true,
            amount: entry.gold,
            label: `${entry.gold} GOLD`,
            sub: ''
          });
        }
        if (!queue.length) return;
        rrQueue = queue;
        rrIdx = 0;
        showRewardRevealStep(0);
      }

      const SERVER_TIME_ERR_COPY = {
        tr: { title: 'SUNUCU SAATİ DOĞRULANAMADI', sub: 'Yeni gün ödülü için internet bağlantını kontrol et.' },
        en: { title: 'SERVER TIME UNVERIFIED', sub: 'Check your connection to claim daily rewards.' },
        de: { title: 'SERVERZEIT NICHT VERIFIZIERT', sub: 'Prüfe deine Verbindung für tägliche Belohnungen.' },
        fr: { title: 'HEURE SERVEUR NON VÉRIFIÉE', sub: 'Vérifiez votre connexion pour récupérer la récompense.' }
      };

      function applyStreakDayReward(entry, isRetroactive = false) {
        if (!entry) return;
        if (!state.streakClaimedDays || typeof state.streakClaimedDays !== 'object') {
          state.streakClaimedDays = {};
        }
        if (state.streakClaimedDays[entry.day]) return;
        if (entry.gold > 0) addGold(entry.gold);
        if (entry.foodId && entry.foodQty > 0) {
          state.foods[entry.foodId] = (state.foods[entry.foodId] || 0) + entry.foodQty;
        }
        if (entry.summons > 0) {
          state.freeSummons = (state.freeSummons || 0) + entry.summons;
        }
        state.streakClaimedDays[entry.day] = true;
        if (!isRetroactive) {
          state.streakLastClaimDate = getTodayKey();
          state.stats.bestStreak = Math.max(Number(state.stats.bestStreak) || 0, Number(state.streakDay) || 1);
        }
        saveProgress();
        haptic([20, 16, 28]);
        renderQuestsOverlay();
        openLoginRewardReveal(entry);
      }

      let streakClaimVerifying = false;
      function grantStreakDayReward(entry, isRetroactive = false) {
        if (!entry) return;
        if (isRetroactive) {
          applyStreakDayReward(entry, true);
          return;
        }
        if (streakClaimVerifying) return;
        streakClaimVerifying = true;
        const claimBtns = document.querySelectorAll('#qDailyPane button[data-sday-today]');
        claimBtns.forEach((b) => { b.disabled = true; });
        const verifyPromise = typeof syncServerClock === 'function' ? syncServerClock() : Promise.resolve(true);
        Promise.resolve(verifyPromise).then((verified) => {
          streakClaimVerifying = false;
          if (!verified) {
            const msg = SERVER_TIME_ERR_COPY[state.lang] || SERVER_TIME_ERR_COPY.en;
            showToast(msg.title, msg.sub);
            renderQuestsOverlay();
            try {
              const existingNote = document.getElementById('lcalErrorBanner');
              if (existingNote) existingNote.remove();
              const pane = document.getElementById('qDailyPane');
              if (pane) {
                const note = document.createElement('div');
                note.id = 'lcalErrorBanner';
                note.style.cssText = 'margin:8px auto 0;max-width:340px;padding:7px 12px;border-radius:10px;background:rgba(120,24,24,0.92);border:1px solid rgba(255,130,110,0.65);color:#ffe8e2;font-size:12px;font-weight:700;text-align:center;';
                note.textContent = msg.sub;
                pane.prepend(note);
                setTimeout(() => { note.remove(); }, 3400);
              }
            } catch (_) {}
            return;
          }
          ensureDailyMeta();
          const today = getTodayKey();
          if (state.streakLastClaimDate === today) {
            renderQuestsOverlay();
            return;
          }
          const activeEntry = STREAK_CALENDAR[Math.max(0, Math.min(6, state.streakDay - 1))];
          if (!activeEntry || (state.streakClaimedDays && state.streakClaimedDays[activeEntry.day])) {
            renderQuestsOverlay();
            return;
          }
          applyStreakDayReward(activeEntry, false);
        }).catch(() => {
          streakClaimVerifying = false;
          renderQuestsOverlay();
        });
      }

      let missedCatchupInFlight = false;
      function triggerMissedDayCatchup(entry) {
        if (!entry || missedCatchupInFlight) return;
        if (state && state.noAdsPurchased) {
          grantStreakDayReward(entry, true);
          return;
        }
        const t = tr();
        missedCatchupInFlight = true;
        runCustomRewardedAd(t.adTitle, '1 / 2', 'QUESTS', () => {
          setTimeout(() => {
            runCustomRewardedAd(t.adTitle, '2 / 2', 'QUESTS', () => {
              missedCatchupInFlight = false;
              grantStreakDayReward(entry, true);
            });
          }, 220);
        });
      }

      function claimSeasonMission(idx) {
        ensureDailyMeta();
        const m = state.seasonMissions[idx];
        if (!m || m.claimed || m.progress < m.target) return;
        const t = tr();
        m.claimed = true;
        addSeasonXp(m.rewardPassXp || 0);
        saveProgress();
        sound.playCoin();
        haptic([20, 14, 28]);
        showToast(t.seasonMissionsTitle, `+${m.rewardPassXp} PASS XP`);
        renderQuestsOverlay();
      }

      // Unified real cinematic artwork icons + clean UI chrome SVGs (no emojis)
      function qfSvg(name, size = 18) {
        if (REWARD_ART[name]) {
          if (name === 'revive') {
            return `<span class="qf-art-clip" style="width:${size}px;height:${size}px;" aria-hidden="true"><img src="${REWARD_ART[name]}" alt="" referrerpolicy="no-referrer" /></span>`;
          }
          const extraCls = name === 'gold' ? ' is-gold-pouch' : '';
          return `<img class="qf-art${extraCls}" src="${REWARD_ART[name]}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;" referrerpolicy="no-referrer" />`;
        }
        const s = `class="qf-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"`;
        switch (name) {
          case 'lock':
            return `<svg ${s}><rect x="5.2" y="10.5" width="13.6" height="10" rx="2.4" fill="#2c3a62" stroke="#b6caee" stroke-width="1.3"/><path d="M8.5 10.5V7.8a3.5 3.5 0 017 0v2.7" stroke="#d4e2ff" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="15.3" r="1.5" fill="#ffe694"/></svg>`;
          case 'check':
            return `<svg ${s}><path d="M5 12.6l4.6 4.6L19.2 7.5" stroke="#5effb4" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
          case 'blocks':
            return `<svg ${s}><rect x="3.5" y="3.5" width="7.4" height="7.4" rx="1.8" fill="#46c8ff" stroke="#d8f6ff" stroke-width="1.1"/><rect x="13.1" y="3.5" width="7.4" height="7.4" rx="1.8" fill="#ffce45" stroke="#fff3be" stroke-width="1.1"/><rect x="3.5" y="13.1" width="7.4" height="7.4" rx="1.8" fill="#a875ff" stroke="#e8d6ff" stroke-width="1.1"/><rect x="13.1" y="13.1" width="7.4" height="7.4" rx="1.8" fill="#3ee89e" stroke="#ccffea" stroke-width="1.1"/></svg>`;
          case 'lines':
            return `<svg ${s}><rect x="2.5" y="5.5" width="19" height="3.8" rx="1.9" fill="url(#qfGoldG)"/><rect x="2.5" y="11" width="19" height="3.8" rx="1.9" fill="#4ee4ff"/><rect x="2.5" y="16.5" width="19" height="3.2" rx="1.6" fill="#ffae42" opacity="0.82"/></svg>`;
          case 'combo':
            return `<svg ${s}><path d="M13.5 2L4.8 13.2h6.3L10 22l9.2-11.5h-6.4z" fill="url(#qfGoldG)" stroke="#fff6c8" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
          case 'score':
            return `<svg ${s}><path d="M7 4h10v5a5 5 0 01-10 0z" fill="url(#qfGoldG)" stroke="#fff2b8" stroke-width="1.2"/><path d="M7 6H4.2a2.4 2.4 0 002.4 3.6M17 6h2.8a2.4 2.4 0 01-2.4 3.6" stroke="#ffe07a" stroke-width="1.3" stroke-linecap="round"/><path d="M12 14v4M8.5 20h7" stroke="#ffe694" stroke-width="1.8" stroke-linecap="round"/></svg>`;
          case 'squad':
            return `<svg ${s}><path d="M12 2.8l7.5 3.1v5.6c0 4.8-3.1 8.4-7.5 9.8-4.4-1.4-7.5-5-7.5-9.8V5.9z" fill="url(#qfTicketG)" stroke="#ffe89c" stroke-width="1.2"/><path d="M9 12.2l2.1 2.2 4.2-4.6" stroke="#ffe89c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
          case 'calendar':
            return `<svg ${s}><rect x="3.2" y="5" width="17.6" height="15.8" rx="2.6" fill="#18244a" stroke="#ffe28c" stroke-width="1.3"/><rect x="3.2" y="5" width="17.6" height="4.8" rx="2" fill="url(#qfGoldG)"/><path d="M8 3v3.5M16 3v3.5" stroke="#fff2be" stroke-width="1.8" stroke-linecap="round"/><circle cx="8.5" cy="14" r="1.3" fill="#7ee8ff"/><circle cx="12" cy="14" r="1.3" fill="#ffe07a"/><circle cx="15.5" cy="14" r="1.3" fill="#5effb4"/></svg>`;
          case 'badge':
            return `<svg ${s}><circle cx="12" cy="10" r="6.8" fill="url(#qfElixirG)" stroke="#ffe89c" stroke-width="1.3"/><path d="M8.5 15.8L7.2 21.5l4.8-2.3 4.8 2.3-1.3-5.7" fill="#e5a928" stroke="#fff0b8" stroke-width="0.9"/><path d="M12 6.8l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#fff5c8"/></svg>`;
          case 'dragon':
          default:
            return `<svg ${s}><path d="M4 16.5c2.2-5 5.4-10 11.2-11.2-.8 2-1.4 3.4-1.2 4.8 2.2-.8 4.4-.5 6 1.2-2.4.7-3.8 1.9-4.5 3.6 1.2.4 2.2 1.2 2.8 2.4-2.8.8-6.4.8-9.5-.8-1.6.6-3.2 1.1-4.8 0z" fill="url(#qfGoldG)" stroke="#fff4c4" stroke-width="1" stroke-linejoin="round"/></svg>`;
        }
      }

      function openCostumeRewardReveal(goldBonus = 0, singleCostumeId = null) {
        const t = tr();
        const tierLabel = singleCostumeId === 'helaine_forest' ? '15' : '30';
        const kicker = `ROYAL PASS · ${t.seasonLevelWord || 'LVL'} ${tierLabel}`;
        const statSub = t.costumeStatBadge(5, 5);
        const queue = [];
        if (!singleCostumeId || singleCostumeId === 'helaine_forest') {
          queue.push({
            kicker,
            kind: 'costume',
            cosTheme: 'helaine_forest',
            hasBakedNameplate: false,
            img: './assets/game/costumes/helaine_forest_full.webp?v=11',
            label: (t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Guardian Helaine',
            sub: statSub
          });
        }
        if (!singleCostumeId || singleCostumeId === 'ban_chef') {
          queue.push({
            kicker,
            kind: 'costume',
            cosTheme: 'ban_chef',
            hasBakedNameplate: false,
            img: './assets/game/costumes/chef_ban_full.webp?v=3',
            label: (t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Chef Ban',
            sub: statSub
          });
        }
        if (goldBonus > 0) {
          queue.push({
            kicker,
            kind: 'gold',
            img: REWARD_ART.gold,
            isGold: true,
            amount: goldBonus,
            label: `${fmtNum(goldBonus)} ${t.seasonGoldWord || 'GOLD'}`,
            sub: ''
          });
        }
        rrQueue = queue;
        rrIdx = 0;
        showRewardRevealStep(0);
      }

      function openSingleCostumeReveal(heroId, cosId) {
        const t = tr();
        const cosList = typeof getHeroCostumeList === 'function' ? getHeroCostumeList(heroId) : [];
        const cos = cosList.find((c) => c.id === cosId);
        if (!cos) return;
        const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cosId]) || cosId;
        const statSub = t.costumeStatBadge(Math.round((cos.atkPct || 0) * 100), Math.round((cos.defPct || 0) * 100), Math.round((cos.hpPct || 0) * 100));
        const cosTheme = cosId === 'witch_helaine' ? 'helaine_witch' : cosId === 'forest_guardian' ? 'helaine_forest' : cosId === 'chef_ban' ? 'ban_chef' : cosId === 'rider_ban' ? 'ban_rider' : cosId === 'prince' ? 'ban_prince' : cosId;
        rrQueue = [{
          kicker: cos.unlockSource === 'costume_shards_50' ? (t.costumeEpicTag || '50 PARÇA') : t.costumeSectionTitle,
          kind: 'costume',
          cosTheme,
          hasBakedNameplate: Boolean(cos.hasBakedNameplate),
          img: cos.showcaseImg || cos.cardImg || cos.avatarImg,
          label: cName,
          sub: statSub
        }];
        rrIdx = 0;
        showRewardRevealStep(0);
      }

      function openPassRewardsReveal(bundles, kicker) {
        if (!Array.isArray(bundles) || bundles.length === 0) return;
        const t = tr();
        const statSub = t.costumeStatBadge(5, 5);
        let totalGold = 0;
        let totalSummons = 0;
        let totalTickets = 0;
        let totalBombs = 0;
        let totalRevives = 0;
        const foodTotals = {};
        const costumes = [];
        for (const rew of bundles) {
          if (!rew) continue;
          if (rew.costumeId === 'helaine_forest' || rew.costumeId === 'ban_chef') {
            if (!costumes.includes(rew.costumeId)) costumes.push(rew.costumeId);
          }
          if (rew.costumeBundle) {
            if (!costumes.includes('helaine_forest')) costumes.push('helaine_forest');
            if (!costumes.includes('ban_chef')) costumes.push('ban_chef');
          }
          if (rew.gold) totalGold += rew.gold;
          if (rew.summons) totalSummons += rew.summons;
          if (rew.tickets) totalTickets += rew.tickets;
          if (rew.bombs) totalBombs += rew.bombs;
          if (rew.revives) totalRevives += rew.revives;
          if (rew.foodId && rew.qty) {
            foodTotals[rew.foodId] = (foodTotals[rew.foodId] || 0) + rew.qty;
          }
        }
        const queue = [];
        for (const cid of costumes) {
          const isHel = cid === 'helaine_forest';
          queue.push({
            kicker: `ROYAL PASS · ${t.seasonLevelWord || 'LVL'} ${isHel ? '15' : '30'}`,
            kind: 'costume',
            cosTheme: isHel ? 'helaine_forest' : 'ban_chef',
            hasBakedNameplate: false,
            img: isHel ? './assets/game/costumes/helaine_forest_full.webp?v=11' : './assets/game/costumes/chef_ban_full.webp?v=3',
            label: isHel
              ? ((t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Guardian Helaine')
              : ((t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Chef Ban'),
            sub: statSub
          });
        }
        if (totalGold > 0) {
          queue.push({
            kicker,
            kind: 'gold',
            img: REWARD_ART.gold,
            isGold: true,
            amount: totalGold,
            label: `${fmtNum(totalGold)} ${t.seasonGoldWord || 'GOLD'}`,
            sub: ''
          });
        }
        if (totalSummons > 0) {
          queue.push({
            kicker,
            kind: 'summon',
            img: REWARD_ART.summon,
            label: `${totalSummons}x ${t.seasonSummonWord || 'SUMMON'}`,
            sub: ''
          });
        }
        for (const fid of Object.keys(foodTotals)) {
          const qty = foodTotals[fid];
          if (qty <= 0) continue;
          queue.push({
            kicker,
            kind: (fid === 'elixir' || fid === 'heart_elixir') ? 'elixir' : 'food',
            img: REWARD_ART[fid] || REWARD_ART.berry,
            label: `${qty}x ${(t.foodNames && t.foodNames[fid]) || fid}`,
            sub: ''
          });
        }
        if (totalTickets > 0) {
          queue.push({ kicker, kind: 'food', img: REWARD_ART.ticket, label: `${totalTickets}x ARENA`, sub: '' });
        }
        if (totalBombs > 0) {
          queue.push({ kicker, kind: 'elixir', img: REWARD_ART.bomb, label: `${totalBombs}x BOMB`, sub: '' });
        }
        if (totalRevives > 0) {
          queue.push({ kicker, kind: 'elixir', img: REWARD_ART.revive, label: `${totalRevives}x REVIVE`, sub: '' });
        }
        if (queue.length === 0) return;
        rrQueue = queue;
        rrIdx = 0;
        showRewardRevealStep(0);
      }

      function getRoyalPassThemeKey() {
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const cosId = getEquippedCostumeId(heroId);
        if (heroId === 'helaine') return cosId === 'forest_guardian' ? 'helaine-forest' : 'helaine-classic';
        return cosId === 'prince' ? 'ban-prince' : 'ban-classic';
      }

      function formatCostumePlaqueText(str, cosId) {
        const raw = String(str || '').trim();
        if (!raw) return '';
        if (cosId === 'mod_helaine' || /mod\s+helaine/i.test(raw)) return 'MoD HELAINE';
        const isTr = (typeof state !== 'undefined' && state && state.lang === 'tr');
        return raw
          .toLocaleUpperCase(isTr ? 'tr-TR' : 'en-US')
          .replace(/HELAİNE/g, 'HELAINE');
      }

      function fitCostumeNameplate(stageEl, plaqueEl, spanEl) {
        if (!stageEl || !plaqueEl || !spanEl) return;
        const applyFit = () => {
          if (!plaqueEl.isConnected || !spanEl.textContent) return;
          const stageW = stageEl.clientWidth;
          // Exact inner clear span between left/right diamonds is 54% of card width
          const maxW = (plaqueEl.clientWidth || (stageW * 0.54)) * 0.96;
          const plaqueH = plaqueEl.clientHeight || (stageW * 0.09);
          if (!stageW || !maxW) return;
          // Refined Helaine Classic engraved cap height (~6.8cqw target, never chunky or overflowing)
          let size = Math.min(40, plaqueH * 0.96, stageW * 0.068);
          spanEl.style.fontSize = size.toFixed(2) + 'px';
          const measureEl = spanEl.querySelector('.np-fill') || spanEl;
          const prevW = measureEl.scrollWidth || spanEl.scrollWidth || spanEl.offsetWidth;
          if (prevW > maxW && prevW > 0) {
            size = Math.max(9.5, size * (maxW / prevW) * 0.985);
            spanEl.style.fontSize = size.toFixed(2) + 'px';
            const checkW = measureEl.scrollWidth || spanEl.scrollWidth || spanEl.offsetWidth;
            if (checkW > maxW && checkW > 0) {
              size = Math.max(9, size * (maxW / checkW) * 0.98);
              spanEl.style.fontSize = size.toFixed(2) + 'px';
            }
          }
        };
        applyFit();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            if (plaqueEl.isConnected) requestAnimationFrame(applyFit);
          }).catch(() => {});
        }
        if (!fitCostumeNameplate._resizeBound) {
          fitCostumeNameplate._resizeBound = true;
          window.addEventListener('resize', () => {
            const lb = document.getElementById('heroPortraitLightbox');
            if (lb && lb.classList.contains('active')) {
              const s = lb.querySelector('.hero-lightbox-stage.has-nameplate');
              const p = lb.querySelector('.hero-lightbox-nameplate');
              const sp = lb.querySelector('.hero-lightbox-nameplate span');
              if (s && p && sp) fitCostumeNameplate(s, p, sp);
            }
            const rr = document.getElementById('rewardRevealOverlay');
            if (rr && rr.classList.contains('active')) {
              const s = rr.querySelector('.rr-art-frame.has-nameplate');
              const p = document.getElementById('rrNameplate');
              const sp = p ? p.querySelector('span') : null;
              if (s && p && sp) fitCostumeNameplate(s, p, sp);
            }
          });
        }
      }

      function wrapHeroNameLang(str) {
        const esc = String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        return esc.replace(/(helaine)/gi, '<span lang="en">$1</span>');
      }

      function resolveEffectiveRoyalPassReward(entry, isRoyal) {
        if (!entry) return { reward: null, isFallback: false };
        const raw = isRoyal ? entry.royal : entry.free;
        return { reward: raw, isFallback: false };
      }

      function getRoyalPassRewardVisual(rew, t) {
        if (!rew) return { img: REWARD_ART.gold, qty: '', label: '', shortLabel: '', isCostume: false, isGold: false };
        const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
        if (rew.costumeId === 'helaine_forest') {
          const name = (t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Orman Muhafızı Helaine';
          return { img: './assets/game/costumes/helaine_forest_full.webp?v=11', qty: '', label: name, shortLabel: 'Helaine', isCostume: true, isGold: false };
        }
        if (rew.costumeId === 'ban_chef') {
          const name = (t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Chef Ban';
          return { img: './assets/game/costumes/chef_ban_full.webp?v=3', qty: '', label: name, shortLabel: name, isCostume: true, isGold: false };
        }
        if (rew.foodId && rew.qty) {
          const art = REWARD_ART[rew.foodId] || REWARD_ART.berry;
          const name = (t.foodNames && t.foodNames[rew.foodId]) || rew.foodId;
          const shortMap = {
            berry: lang === 'tr' ? 'Güveç' : lang === 'de' ? 'Eintopf' : lang === 'fr' ? 'Ragoût' : 'Stew',
            steak: lang === 'tr' ? 'Kuyruk' : lang === 'de' ? 'Schwanz' : lang === 'fr' ? 'Queue' : 'Tail',
            elixir: lang === 'tr' ? 'İksir' : lang === 'de' ? 'Elixier' : lang === 'fr' ? 'Élixir' : 'Elixir',
            heart_elixir: lang === 'tr' ? 'Kalp' : lang === 'de' ? 'Herz' : lang === 'fr' ? 'Cœur' : 'Heart'
          };
          const shortWord = shortMap[rew.foodId] || name;
          return { img: art, qty: `${rew.qty}x`, label: name, shortLabel: `${rew.qty}x ${shortWord}`, isCostume: false, isGold: false };
        }
        if (rew.summons) {
          const sWord = lang === 'tr' ? 'Çağrı' : lang === 'de' ? 'Ruf' : lang === 'fr' ? 'Invoc.' : 'Summon';
          return { img: REWARD_ART.summon, qty: `${rew.summons}x`, label: t.seasonSummonWord || 'SUMMON', shortLabel: `${rew.summons}x ${sWord}`, isCostume: false, isGold: false };
        }
        if (rew.gold) {
          return { img: REWARD_ART.gold, qty: '', label: `${fmtNum(rew.gold)} ${t.seasonGoldWord || 'GOLD'}`, shortLabel: `${rew.gold}G`, isCostume: false, isGold: true };
        }
        if (rew.tickets) {
          return { img: REWARD_ART.ticket, qty: `${rew.tickets}x`, label: 'ARENA', shortLabel: `${rew.tickets}x Arena`, isCostume: false, isGold: false };
        }
        if (rew.bombs) {
          return { img: REWARD_ART.bomb, qty: `${rew.bombs}x`, label: 'BOMB', shortLabel: `${rew.bombs}x Bomb`, isCostume: false, isGold: false };
        }
        if (rew.revives) {
          return { img: REWARD_ART.revive, qty: `${rew.revives}x`, label: 'REVIVE', shortLabel: `${rew.revives}x Revive`, isCostume: false, isGold: false };
        }
        return { img: REWARD_ART.gold, qty: '', label: '', shortLabel: '', isCostume: false, isGold: false };
      }

      function formatPassRewardHtml(rew, iconSize = 18) {
        if (!rew) return '';
        const t = tr();
        const items = [];
        if (rew.costumeId === 'helaine_forest' || rew.costumeId === 'ban_chef') {
          const isHel = rew.costumeId === 'helaine_forest';
          const lbl = isHel
            ? ((t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Guardian Helaine')
            : ((t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Chef Ban');
          items.push(`<span class="pr-item">${lbl}</span>`);
        }
        if (rew.costumeBundle) {
          items.push(`
            <span class="pr-item pr-costume-bundle">
              <span class="pr-cos-pair">
                <img src="./assets/game/costumes/helaine_forest_avatar.webp" alt="Helaine" referrerpolicy="no-referrer" />
                <img src="./assets/game/costumes/chef_ban_avatar.webp?v=1" alt="Ban" referrerpolicy="no-referrer" />
              </span>
              <span class="pr-cos-lbl">${t.costumeBundleTag || '2 SKINS'}</span>
            </span>
          `);
        }
        if (rew.gold) items.push(`<span class="pr-item">${qfSvg('gold', iconSize)}<span>${fmtNum(rew.gold)}G</span></span>`);
        if (rew.foodId && rew.qty) items.push(`<span class="pr-item">${qfSvg(rew.foodId, iconSize)}<span>×${rew.qty}</span></span>`);
        if (rew.tickets) items.push(`<span class="pr-item">${qfSvg('ticket', iconSize)}<span>×${rew.tickets}</span></span>`);
        if (rew.bombs) items.push(`<span class="pr-item">${qfSvg('bomb', iconSize)}<span>×${rew.bombs}</span></span>`);
        if (rew.summons) items.push(`<span class="pr-item">${qfSvg('summon', iconSize)}<span>×${rew.summons}</span></span>`);
        if (rew.revives) items.push(`<span class="pr-item">${qfSvg('revive', iconSize)}<span>×${rew.revives}</span></span>`);
        return `<div class="pr-items">${items.join('')}</div>`;
      }

      function grantPassBundle(rew) {
        const t = tr();
        const parts = [];
        if (rew.costumeId === 'helaine_forest') {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          if (!state.ownedCostumes.helaine) state.ownedCostumes.helaine = { default: true };
          state.ownedCostumes.helaine.forest_guardian = true;
          parts.push((t.costumeNames && t.costumeNames.helaine && t.costumeNames.helaine.forest_guardian) || 'Orman Muhafızı Helaine');
        } else if (rew.costumeId === 'ban_chef') {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          if (!state.ownedCostumes.ban) state.ownedCostumes.ban = { default: true };
          state.ownedCostumes.ban.chef_ban = true;
          parts.push((t.costumeNames && t.costumeNames.ban && t.costumeNames.ban.chef_ban) || 'Chef Ban');
        }
        if (rew.costumeBundle) {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          state.ownedCostumes.helaine.forest_guardian = true;
          state.ownedCostumes.ban.chef_ban = true;
          parts.push(t.costumeBundleTag || '2 SKINS');
        }
        if (rew.gold) { addGold(rew.gold); parts.push(`+${fmtNum(rew.gold)}G`); }
        if (rew.foodId && rew.qty) {
          state.foods[rew.foodId] = (state.foods[rew.foodId] || 0) + rew.qty;
          parts.push(`+${rew.qty}× ${t.foodNames[rew.foodId]}`);
        }
        if (rew.tickets) {
          state.pvpTickets = Math.min(PVP_TICKET_BONUS_CAP, (state.pvpTickets || 0) + rew.tickets);
          parts.push(`+${rew.tickets} Ticket`);
        }
        if (rew.bombs) { state.freeBombs = (state.freeBombs || 0) + rew.bombs; parts.push(`+${rew.bombs} Bomb`); }
        if (rew.summons) { state.freeSummons = (state.freeSummons || 0) + rew.summons; parts.push(`+${rew.summons} Summon`); }
        if (rew.revives) { state.freeRevives = (state.freeRevives || 0) + rew.revives; parts.push(`+${rew.revives} Revive`); }
        return parts;
      }

      function syncOwnedCostumesFromRoyalPass() {
        if (!state || !state.hasRoyalPass) return false;
        let changed = false;
        const ensureBucket = () => {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          if (!state.ownedCostumes.helaine || typeof state.ownedCostumes.helaine !== 'object') {
            state.ownedCostumes.helaine = { default: true };
          }
          if (!state.ownedCostumes.ban || typeof state.ownedCostumes.ban !== 'object') {
            state.ownedCostumes.ban = { default: true };
          }
        };
        if (state.seasonClaimedRoyal && state.seasonClaimedRoyal[15] && !(state.seasonRoyalFallback && state.seasonRoyalFallback[15])) {
          ensureBucket();
          if (!state.ownedCostumes.helaine.forest_guardian) {
            state.ownedCostumes.helaine.forest_guardian = true;
            changed = true;
          }
        }
        if (state.seasonClaimedRoyal && state.seasonClaimedRoyal[30] && !(state.seasonRoyalFallback && state.seasonRoyalFallback[30])) {
          ensureBucket();
          if (!state.ownedCostumes.ban.chef_ban) {
            state.ownedCostumes.ban.chef_ban = true;
            changed = true;
          }
        }
        if (changed) saveProgress();
        return changed;
      }

      function resetRoyalPassRewardsForAdmin() {
        state.seasonClaimedFree = {};
        state.seasonClaimedRoyal = {};
        state.seasonRoyalFallback = {};
        if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
          state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
        }
        state.ownedCostumes.helaine = {
          ...(state.ownedCostumes.helaine && typeof state.ownedCostumes.helaine === 'object' ? state.ownedCostumes.helaine : {}),
          default: true,
          forest_guardian: false
        };
        state.ownedCostumes.ban = {
          ...(state.ownedCostumes.ban && typeof state.ownedCostumes.ban === 'object' ? state.ownedCostumes.ban : {}),
          default: true,
          chef_ban: false
        };
        if (state.equippedCostumes && typeof state.equippedCostumes === 'object') {
          if (state.equippedCostumes.helaine === 'forest_guardian') state.equippedCostumes.helaine = 'default';
          if (state.equippedCostumes.ban === 'chef_ban') state.equippedCostumes.ban = 'default';
        } else {
          state.equippedCostumes = { helaine: 'default', ban: 'default' };
        }
        saveProgress();
        sound.playPickup();
        haptic([18, 12, 24]);
        if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
        if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
        if (dom.questsOverlay && dom.questsOverlay.classList.contains('active')) {
          try { renderQuestsOverlay(); } catch (_) {}
        }
        showToast(tr().seasonRoyalCol || 'ROYAL PASS', 'Ödüller ve kostümler sıfırlandı — tekrar alabilirsin!');
      }

      function claimPassTierReward(tier, isRoyal) {
        ensureDailyMeta();
        const entry = ROYAL_PASS_TIERS.find((x) => x.tier === tier);
        if (!entry) return;
        if (getSeasonTier() < tier) return;
        if (isRoyal) {
          if (!state.hasRoyalPass || state.seasonClaimedRoyal[tier]) return;
        } else {
          if (state.seasonClaimedFree[tier]) return;
        }
        const resolved = resolveEffectiveRoyalPassReward(entry, isRoyal);
        const bundle = resolved.reward;
        if (isRoyal) {
          state.seasonClaimedRoyal[tier] = true;
          if (resolved.isFallback) {
            if (!state.seasonRoyalFallback || typeof state.seasonRoyalFallback !== 'object') {
              state.seasonRoyalFallback = {};
            }
            state.seasonRoyalFallback[tier] = true;
          }
        } else {
          state.seasonClaimedFree[tier] = true;
        }
        grantPassBundle(bundle);
        saveProgress();
        haptic([22, 14, 30]);
        if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
        if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
        renderQuestsOverlay();
        const t = tr();
        openPassRewardsReveal([bundle], `${t.seasonRoyalCol || 'ROYAL PASS'} · ${t.seasonLevelWord || 'LVL'} ${tier}`);
      }

      function claimAllPassRewards() {
        ensureDailyMeta();
        const curTier = getSeasonTier();
        const claimedBundles = [];
        for (const entry of ROYAL_PASS_TIERS) {
          if (entry.tier > curTier) break;
          if (!state.seasonClaimedFree[entry.tier]) {
            state.seasonClaimedFree[entry.tier] = true;
            grantPassBundle(entry.free);
            claimedBundles.push(entry.free);
          }
          if (state.hasRoyalPass && !state.seasonClaimedRoyal[entry.tier]) {
            const resolved = resolveEffectiveRoyalPassReward(entry, true);
            const bundle = resolved.reward;
            state.seasonClaimedRoyal[entry.tier] = true;
            if (resolved.isFallback) {
              if (!state.seasonRoyalFallback || typeof state.seasonRoyalFallback !== 'object') {
                state.seasonRoyalFallback = {};
              }
              state.seasonRoyalFallback[entry.tier] = true;
            }
            grantPassBundle(bundle);
            claimedBundles.push(bundle);
          }
        }
        if (claimedBundles.length <= 0) {
          sound.playInvalid();
          return;
        }
        saveProgress();
        haptic([24, 14, 34]);
        if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
        if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
        renderQuestsOverlay();
        openPassRewardsReveal(claimedBundles, tr().seasonRoyalCol || 'ROYAL PASS');
      }

      const _badgeClaimLocks = {};
      function buildBadgeCardInnerHtml(cat, t) {
        const claimedCount = Math.max(0, Math.min(5, Math.floor(Number(state.badgeTiers[cat.id]) || 0)));
        const mastered = claimedCount >= 5;
        const activeTierIdx = mastered ? 4 : claimedCount;
        const tierKey = BADGE_TIER_KEYS[activeTierIdx] || 'bronze';
        const goal = cat.goals[activeTierIdx];
        const val = getBadgeProgressValue(cat);
        const done = !mastered && val >= goal;
        const reward = cat.rewards[activeTierIdx];
        const prevGoal = activeTierIdx === 0 ? 0 : cat.goals[activeTierIdx - 1];
        const tierSpan = Math.max(1, goal - prevGoal);
        const pct = mastered
          ? 100
          : Math.max(0, Math.min(100, Math.round(((Math.max(0, Math.min(val, goal) - (val > prevGoal ? prevGoal : 0))) / tierSpan) * 100)));
        const dispPct = val >= goal ? 100 : (val <= 0 ? 0 : Math.max(2, pct));
        const title = (t.badgeCatNames && t.badgeCatNames[cat.id]) || cat.id;
        const descFn = t.badgeCatDesc && t.badgeCatDesc[cat.id];
        const desc = mastered ? '' : (typeof descFn === 'function' ? descFn(goal) : `${val}/${goal}`);
        let pips = '';
        for (let i = 0; i < 5; i++) {
          pips += `<span class="bt-pip ${i < claimedCount ? `done t${i}` : ''}"></span>`;
        }
        const sparkles = activeTierIdx === 4
          ? `<span class="badge-sparkle s1">✦</span><span class="badge-sparkle s2">✧</span><span class="badge-sparkle s3">✦</span>`
          : '';
        const rowCls = `quest-row badge-card tier-${tierKey} ${mastered ? 'mastered claimed' : done ? 'ready' : ''}`;
        const btnCls = `quest-btn ${mastered ? 'claimed' : done ? 'ready' : ''}`;
        const btnTxt = mastered ? (t.badgeMasterBtn || 'MAX ★') : done ? t.badgeClaimBtn : t.badgeLockedBtn;
        return {
          claimedCount,
          tierKey,
          mastered,
          done,
          rowCls,
          btnCls,
          btnTxt,
          sparkles,
          title,
          pips,
          desc,
          reward,
          dispPct,
          progTxt: `${fmtNum(Math.min(val, goal))}/${fmtNum(goal)}`
        };
      }

      function updateBadgeCardInPlace(catId) {
        if (!dom.qBadgesPane) return false;
        const card = dom.qBadgesPane.querySelector(`.badge-card[data-bcard="${catId}"]`);
        const cat = BADGE_CATEGORIES.find((x) => x.id === catId);
        if (!card || !cat) return false;
        const t = tr();
        const vm = buildBadgeCardInnerHtml(cat, t);
        card.className = `${vm.rowCls} badge-pop`;
        // Update sparkles without tearing down existing icon <img>
        card.querySelectorAll('.badge-sparkle').forEach((n) => n.remove());
        if (vm.sparkles) card.insertAdjacentHTML('afterbegin', vm.sparkles);
        const nameEl = card.querySelector('.quest-name');
        if (nameEl) nameEl.innerHTML = `${vm.title}<span class="badge-tier-pips">${vm.pips}</span>`;
        const rewEl = card.querySelector('.quest-rew-line');
        if (rewEl) {
          rewEl.innerHTML = vm.mastered
            ? ''
            : `<span class="quest-rew-chip">${vm.desc}</span><span class="quest-rew-chip">${qfSvg('gold', 12)} +${vm.reward}G</span>`;
        }
        const fillEl = card.querySelector('.quest-prog-fill');
        if (fillEl) fillEl.style.width = `${vm.mastered ? 100 : vm.dispPct}%`;
        const txtEl = card.querySelector('.quest-prog-txt');
        if (txtEl) txtEl.textContent = vm.progTxt;
        const btn = card.querySelector(`button[data-bcat="${catId}"]`);
        if (btn) {
          btn.className = vm.btnCls;
          btn.textContent = vm.btnTxt;
          btn.disabled = !vm.done;
        }
        // Update header counter pill in-place
        const pill = dom.qBadgesPane.querySelector('.q-sec-pill');
        if (pill) {
          let totalClaimed = 0;
          for (const c of BADGE_CATEGORIES) {
            totalClaimed += Math.max(0, Math.min(5, Math.floor(Number(state.badgeTiers[c.id]) || 0)));
          }
          pill.textContent = `${totalClaimed} / ${BADGE_CATEGORIES.length * 5}`;
        }
        setTimeout(() => card.classList.remove('badge-pop'), 220);
        return true;
      }

      function claimBadge(catId) {
        if (!catId) return;
        const nowMs = performance.now();
        if (_badgeClaimLocks[catId] && nowMs - _badgeClaimLocks[catId] < 120) return;
        const cat = BADGE_CATEGORIES.find((x) => x.id === catId);
        if (!cat) return;
        const curTier = Math.max(0, Math.min(5, Math.floor(Number(state.badgeTiers[catId]) || 0)));
        if (curTier >= 5) return;
        const goal = cat.goals[curTier];
        const val = getBadgeProgressValue(cat);
        if (val < goal) return;
        _badgeClaimLocks[catId] = nowMs;
        const t = tr();
        const reward = cat.rewards[curTier] || 50;
        state.badgeTiers[catId] = curTier + 1;
        addGold(reward);
        if (typeof scheduleSaveProgress === 'function') scheduleSaveProgress(350);
        else saveProgress();
        if (curTier >= 3) sound.playAchievement();
        else sound.playCoin();
        haptic([18, 12, 22]);
        const title = (t.badgeCatNames && t.badgeCatNames[catId]) || catId;
        const tierLabel = (t.badgeTierLabels && t.badgeTierLabels[curTier]) || '';
        showToast(`${title} · ${tierLabel}`, `+${reward} G`);
        if (!updateBadgeCardInPlace(catId)) {
          renderBadgesOverlay();
        }
      }

      function formatShortRewardHtml(entry) {
        const parts = [];
        const icoSize = entry.day === 7 ? 20 : 15;
        if (entry.gold > 0) parts.push(`<span class="pr-item">${qfSvg('gold', icoSize)}${entry.gold}G</span>`);
        if (entry.foodId && entry.foodQty > 0) parts.push(`<span class="pr-item">${qfSvg(entry.foodId, icoSize)}×${entry.foodQty}</span>`);
        if (entry.summons > 0) parts.push(`<span class="pr-item">${qfSvg('questSummon', icoSize)}×${entry.summons}</span>`);
        return parts.join('');
      }

      function getStreakHeroArt(entry) {
        if (entry.summons > 0) return REWARD_ART.questSummon;
        if (entry.foodId && REWARD_ART[entry.foodId]) return REWARD_ART[entry.foodId];
        return REWARD_ART.gold;
      }

      function getSeasonMissionIconHtml(m) {
        if (m.type === 'dragon_lvl' && m.petId && PET_MAP[m.petId]) {
          const pet = PET_MAP[m.petId];
          const src = m.target >= 30 ? pet.adultCardImg : pet.youngCardImg;
          return `<img src="${src}" alt="${pet.enName}" referrerpolicy="no-referrer" />`;
        }
        if (m.type === 'blocks') return qfSvg('blocks', 22);
        if (m.type === 'lines') return qfSvg('lines', 22);
        if (m.type === 'combo') return qfSvg('combo', 22);
        if (m.type === 'score') return qfSvg('score', 22);
        if (m.type === 'feed') return qfSvg('steak', 22);
        if (m.type === 'squad_cp') return qfSvg('squad', 22);
        return qfSvg('dragon', 22);
      }

      function renderQuestsOverlay() {
        ensureDailyMeta();
        const t = tr();
        const today = getTodayKey();
        if (dom.questsTitle) dom.questsTitle.textContent = t.questsTitle;
        const curTab = state.questsTab === 'DAILY' ? 'DAILY' : 'SEASON';
        const canClaimStreakTab = state.streakLastClaimDate !== today;
        const seasonReadyTab = (Array.isArray(state.seasonMissions) && state.seasonMissions.some((m) => !m.claimed && m.progress >= m.target))
          || (typeof getSeasonTier === 'function' && ROYAL_PASS_TIERS.some((e) => {
            const unlocked = getSeasonTier() >= e.tier;
            if (!unlocked) return false;
            if (!state.seasonClaimedFree[e.tier]) return true;
            if (state.hasRoyalPass && !state.seasonClaimedRoyal[e.tier]) return true;
            return false;
          }));
        if (dom.qTabDailyBtn) {
          dom.qTabDailyBtn.textContent = t.questTabs.daily;
          dom.qTabDailyBtn.classList.toggle('active', curTab === 'DAILY');
          dom.qTabDailyBtn.classList.toggle('has-dot', canClaimStreakTab);
        }
        if (dom.qTabSeasonBtn) {
          dom.qTabSeasonBtn.textContent = t.questTabs.season;
          dom.qTabSeasonBtn.classList.toggle('active', curTab === 'SEASON');
          dom.qTabSeasonBtn.classList.toggle('has-dot', seasonReadyTab);
        }

        if (dom.qDailyPane) dom.qDailyPane.style.display = curTab === 'DAILY' ? 'flex' : 'none';
        if (dom.qSeasonPane) dom.qSeasonPane.style.display = curTab === 'SEASON' ? 'flex' : 'none';
        if (dom.questsOverlay) {
          dom.questsOverlay.classList.toggle('is-calendar-view', curTab === 'DAILY');
        }
        const qPanelEl = dom.questsOverlay ? dom.questsOverlay.querySelector('.fantasy-panel') : null;
        if (qPanelEl) {
          qPanelEl.classList.remove('badges-theme');
          qPanelEl.classList.toggle('season-theme', curTab === 'SEASON');
          qPanelEl.classList.toggle('calendar-theme', curTab === 'DAILY');
        }
        const isOverlayActive = Boolean(dom.questsOverlay && dom.questsOverlay.classList.contains('active'));
        const sameTab = isOverlayActive && renderQuestsOverlay._lastTab === curTab;
        const savedPanelScroll = (sameTab && dom.qSeasonPane && curTab === 'SEASON') ? dom.qSeasonPane.scrollTop : ((sameTab && qPanelEl) ? qPanelEl.scrollTop : 0);
        const prevPassRailEl = (sameTab && dom.qSeasonPane) ? dom.qSeasonPane.querySelector('.rp-rail-scroll') : null;
        const savedPassRailLeft = prevPassRailEl ? prevPassRailEl.scrollLeft : -1;
        renderQuestsOverlay._lastTab = curTab;

        if (curTab === 'DAILY' && dom.qDailyPane) {
          const canClaimStreak = canClaimStreakTab;
          const claimedMap = (state.streakClaimedDays && typeof state.streakClaimedDays === 'object') ? state.streakClaimedDays : {};
          const lcalCutArt = {
            berry: './assets/game/rewards/cut/berry.webp',
            steak: './assets/game/rewards/cut/steak.webp',
            elixir: './assets/game/rewards/cut/elixir.webp',
            heart_elixir: './assets/game/rewards/cut/heart_elixir.webp',
            summon: './assets/game/rewards/cut/summon.webp',
            gold: './assets/game/rewards/cut/gold_pouch.webp'
          };
          const lcalCheckSvg = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.4 8.4l3 3 6.2-6.4" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

          const buildRewardItemsHtml = (entry) => {
            const items = [];
            if (entry.foodId && entry.foodQty > 0 && lcalCutArt[entry.foodId]) {
              const altName = (t.foodNames && t.foodNames[entry.foodId]) || entry.foodId;
              items.push(`
                <div class="lcal-rew-item">
                  <img class="lcal-rew-img" src="${lcalCutArt[entry.foodId]}" alt="${altName}" draggable="false" />
                  <span class="lcal-rew-qty">x${entry.foodQty}</span>
                </div>
              `);
            }
            if (entry.gold > 0) {
              items.push(`
                <div class="lcal-rew-item">
                  <img class="lcal-rew-img" src="${lcalCutArt.gold}" alt="${t.seasonGoldWord || 'GOLD'}" draggable="false" />
                  <span class="lcal-rew-qty is-gold">${entry.gold}G</span>
                </div>
              `);
            }
            if (entry.summons > 0) {
              items.push(`
                <div class="lcal-rew-item">
                  <img class="lcal-rew-img" src="${lcalCutArt.summon}" alt="Summon" draggable="false" />
                  <span class="lcal-rew-qty">x${entry.summons}</span>
                </div>
              `);
            }
            return items.join('');
          };

          const buildCardHtml = (entry) => {
            const isClaimed = Boolean(claimedMap[entry.day]);
            const isToday = entry.day === state.streakDay && canClaimStreak && !isClaimed;
            const isMissed = entry.day < state.streakDay && !isClaimed;
            const isDay7 = entry.day === 7;
            const cls = `lcal-card ${isDay7 ? 'is-day7' : ''} ${isClaimed ? 'is-claimed' : ''} ${isToday ? 'is-today' : ''} ${isMissed ? 'is-missed' : ''}`;
            const tag = (isToday || isMissed) ? 'button' : 'div';
            const attrs = isToday
              ? `type="button" data-sday-today="${entry.day}" aria-label="${t.loginDayLabel(entry.day)}"`
              : isMissed
                ? `type="button" data-sday-missed="${entry.day}" aria-label="${t.loginDayLabel(entry.day)}"`
                : `aria-label="${t.loginDayLabel(entry.day)}"`;
            return `
              <${tag} class="${cls}" ${attrs}>
                <span class="lcal-card-ribbon">${t.loginDayLabel(entry.day)}</span>
                ${isClaimed ? `<span class="lcal-check-badge">${lcalCheckSvg}</span>` : ''}
                ${isToday ? `<span class="lcal-tap-glow" aria-hidden="true"></span>` : ''}
                <div class="lcal-rew-row">${buildRewardItemsHtml(entry)}</div>
              </${tag}>
            `;
          };

          const gridEntries = STREAK_CALENDAR.filter((e) => e.day < 7);
          const day7Entry = STREAK_CALENDAR.find((e) => e.day === 7);

          dom.qDailyPane.innerHTML = `
            <div class="lcal-wrap">
              <div class="lcal-frame">
                <div class="lcal-header" aria-hidden="true">
                  <img class="lcal-motif-img" src="./assets/game/ui/qo_ruby_crest.webp" alt="" draggable="false" />
                </div>
                <div class="lcal-grid">
                  ${gridEntries.map(buildCardHtml).join('')}
                </div>
                ${day7Entry ? `<div class="lcal-day7-wrap">${buildCardHtml(day7Entry)}</div>` : ''}
              </div>
              ${state.adminUnlocked ? `
                <div class="admin-quest-bar" style="margin-top:8px;">
                  <span class="aq-tag">ADMIN</span>
                  <button id="admNextDayBtn" type="button">GÜN +1</button>
                  <button id="admResetCalBtn" type="button">SIFIRLA</button>
                </div>
              ` : ''}
            </div>
          `;

          dom.qDailyPane.querySelectorAll('button[data-sday-today]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const d = Number(btn.getAttribute('data-sday-today'));
              const entry = STREAK_CALENDAR.find((x) => x.day === d);
              if (entry && canClaimStreak) grantStreakDayReward(entry, false);
            });
          });

          dom.qDailyPane.querySelectorAll('button[data-sday-missed]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const d = Number(btn.getAttribute('data-sday-missed'));
              const entry = STREAK_CALENDAR.find((x) => x.day === d);
              if (entry && !claimedMap[d]) triggerMissedDayCatchup(entry);
            });
          });

          if (state.adminUnlocked) {
            const admNextDayBtn = document.getElementById('admNextDayBtn');
            if (admNextDayBtn) admNextDayBtn.addEventListener('click', () => {
              if (state.streakDay >= 7) {
                state.streakDay = 1;
                state.streakClaimedDays = {};
              } else {
                state.streakDay += 1;
              }
              state.streakLastClaimDate = '';
              saveProgress();
              sound.playPickup();
              renderQuestsOverlay();
            });
            const admResetCalBtn = document.getElementById('admResetCalBtn');
            if (admResetCalBtn) admResetCalBtn.addEventListener('click', () => {
              state.streakDay = 1;
              state.streakClaimedDays = {};
              state.streakLastClaimDate = '';
              saveProgress();
              sound.playPickup();
              renderQuestsOverlay();
            });
          }
        } else if (curTab === 'SEASON' && dom.qSeasonPane) {
          syncOwnedCostumesFromRoyalPass();
          const curTier = getSeasonTier();
          const maxTier = ROYAL_PASS_TIERS.length;
          const isMaxTier = curTier >= maxTier;
          const xpInTier = isMaxTier ? SEASON_XP_PER_TIER : (state.seasonXp % SEASON_XP_PER_TIER);
          const xpPct = Math.max(0, Math.min(100, Math.round((xpInTier / SEASON_XP_PER_TIER) * 100)));
          const rpTheme = getRoyalPassThemeKey();
          const showMissions = Boolean(renderQuestsOverlay._showSeasonMissions);

          const rpCheckSvg = `<svg class="rp-check-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.6 8.3l2.9 2.9 5.9-6.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
          const rpReadyGemSvg = `<svg class="rp-ready-gem" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5l5.5 6.5L8 14.5 2.5 8 8 1.5z" fill="currentColor" stroke="rgba(255,255,255,0.85)" stroke-width="1"/></svg>`;
          const rpMiniCrownSvg = `<svg class="rp-mini-crown" viewBox="0 0 24 16" fill="none" aria-hidden="true"><path d="M2 13L1 4l5.2 3.8L12 1.5l5.8 6.3L23 4l-1 9H2z" fill="url(#rpStarGold)" stroke="#4f2d05" stroke-width="1.2" stroke-linejoin="round"/><rect x="2.6" y="13" width="18.8" height="2" rx="0.8" fill="url(#rpStarGold)" stroke="#4f2d05" stroke-width="0.9"/></svg>`;
          const rpLockSvg = `<svg class="rp-lock-svg" viewBox="0 0 20 22" fill="none" aria-hidden="true"><path d="M5.5 9V6.6a4.5 4.5 0 0 1 9 0V9" stroke="url(#rpLockG)" stroke-width="2.5" stroke-linecap="round"/><rect x="2.8" y="8.6" width="14.4" height="11.2" rx="2.4" fill="url(#rpLockG)" stroke="#5c3b09" stroke-width="0.9"/><circle cx="10" cy="13.4" r="1.55" fill="#1e1304"/><path d="M9.1 14.3h1.8l.45 3h-2.7l.45-3z" fill="#1e1304"/></svg>`;
          const rpCornerSvg = `<svg class="rp-card-corners" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4 18C5 10 10 5 18 4C11 7 8 11 6 18M4 12c3.2 0 5.5 1.8 6.5 4.2M12 4c0 3.2 1.8 5.5 4.2 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M96 18C95 10 90 5 82 4C89 7 92 11 94 18M96 12c-3.2 0-5.5 1.8-6.5 4.2M88 4c0 3.2-1.8 5.5-4.2 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M4 82C5 90 10 95 18 96C11 93 8 89 6 82M4 88c3.2 0 5.5-1.8 6.5-4.2M12 96c0-3.2 1.8-5.5 4.2-6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M96 82C95 90 90 95 82 96C89 93 92 89 94 82M96 88c-3.2 0-5.5-1.8-6.5-4.2M88 96c0-3.2-1.8-5.5-4.2-6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>`;
          const rpStarNodeSvg = `<svg class="rp-node-star" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M22 1.2L26.8 8.2L35.4 6.6L35.8 15.2L42.8 22L35.8 28.8L35.4 37.4L26.8 35.8L22 42.8L17.2 35.8L8.6 37.4L8.2 28.8L1.2 22L8.2 15.2L8.6 6.6L17.2 8.2L22 1.2Z" fill="url(#rpStarGold)" stroke="#4f2f08" stroke-width="1.2" stroke-linejoin="round"/><circle cx="22" cy="22" r="14.2" fill="#4b1016" stroke="#f6d884" stroke-width="1.2"/></svg>`;
          const rpShellCornerSvg = (cls) => `<svg class="rp-shell-corner ${cls}" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M2 26V8C2 4.7 4.7 2 8 2H26" stroke="#d8ab54" stroke-width="1.3"/><path d="M5 17C5.8 10 10 5.8 17 5M5 11.5c3.5 0 5.5 2 6.5 4.8M11.5 5c0 3.5 2 5.5 4.8 6.5" stroke="#f0cd7a" stroke-width="1.15" stroke-linecap="round"/><circle cx="6.2" cy="6.2" r="1.4" fill="#fff0b0"/></svg>`;
          const rpPlaqueOrnament = `<span class="rp-plaque-inner" aria-hidden="true"></span><span class="rp-rivet tl" aria-hidden="true"></span><span class="rp-rivet tr" aria-hidden="true"></span><span class="rp-rivet bl" aria-hidden="true"></span><span class="rp-rivet br" aria-hidden="true"></span><span class="rp-stud-side l" aria-hidden="true"></span><span class="rp-stud-side r" aria-hidden="true"></span>`;

          let readyToClaimCount = 0;
          const freeCardsHtml = ROYAL_PASS_TIERS.map((entry) => {
            const unlocked = curTier >= entry.tier;
            const claimed = Boolean(state.seasonClaimedFree[entry.tier]);
            const ready = unlocked && !claimed;
            if (ready) readyToClaimCount += 1;
            const isGrandCol = entry.tier === 15 || entry.tier === 30;
            const vis = getRoyalPassRewardVisual(entry.free, t);
            const bgCls = vis.isGold ? 'is-gold-bg' : 'is-navy-bg';
            const stateCls = claimed ? 'is-check' : ready ? 'is-ready-dot' : !unlocked ? 'is-lock' : '';
            const stateHtml = claimed ? rpCheckSvg : ready ? rpReadyGemSvg : !unlocked ? rpLockSvg : '';
            return `
              <button class="rp-card rp-free-card ${bgCls} ${isGrandCol ? 'is-grand-col' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'} ${ready ? 'is-ready' : ''} ${claimed ? 'is-claimed' : ''}" type="button" data-ptier="${entry.tier}" data-proyal="0" title="${vis.label}" ${ready ? '' : 'disabled'}>
                <span class="rp-card-state ${stateCls}" aria-hidden="true">${stateHtml}</span>
                <div class="rp-card-art">
                  <img class="${vis.isGold ? 'is-gold-pouch' : ''}" src="${vis.img}" alt="${vis.label}" loading="lazy" referrerpolicy="no-referrer" />
                </div>
                ${rpCornerSvg}
                <div class="rp-card-label">${vis.shortLabel || vis.label}</div>
              </button>
            `;
          }).join('');

          const nodesHtml = ROYAL_PASS_TIERS.map((entry) => {
            const unlocked = curTier >= entry.tier;
            const isCurrent = curTier === entry.tier || (curTier === 0 && entry.tier === 1);
            const isGrand = entry.tier === 15 || entry.tier === 30;
            const segPct = entry.tier < curTier ? 100 : (entry.tier === curTier ? xpPct : 0);
            const isTip = entry.tier < maxTier && segPct > 0 && segPct < 100;
            const segCls = `rp-line-seg ${entry.tier < maxTier && segPct > 0 ? 'is-filled' : ''} ${isTip ? 'is-tip' : ''}`;
            return `
              <div class="rp-node-cell ${unlocked ? 'is-unlocked' : ''} ${isCurrent ? 'is-current' : ''} ${isGrand ? 'is-grand is-grand-col' : ''}">
                <span class="${segCls}"><i style="width:${entry.tier < maxTier ? segPct : 0}%;"></i></span>
                <span class="rp-node-circle">${isGrand ? `<span class="rp-node-crown" aria-hidden="true">${rpMiniCrownSvg}</span>` : ''}${rpStarNodeSvg}<span class="rp-node-num">${entry.tier}</span></span>
              </div>
            `;
          }).join('');

          const royalCardsHtml = ROYAL_PASS_TIERS.map((entry) => {
            const unlocked = curTier >= entry.tier;
            const claimed = Boolean(state.seasonClaimedRoyal[entry.tier]);
            const ready = unlocked && state.hasRoyalPass && !claimed;
            if (ready) readyToClaimCount += 1;
            const isGrandCol = entry.tier === 15 || entry.tier === 30;
            const effective = resolveEffectiveRoyalPassReward(entry, true).reward;
            const vis = getRoyalPassRewardVisual(effective, t);
            const isGrand = Boolean(vis.isCostume);
            const bgCls = vis.isGold ? 'is-gold-bg' : 'is-navy-bg';
            const stateCls = claimed ? 'is-check' : ready ? 'is-ready-dot' : (!state.hasRoyalPass || !unlocked) ? 'is-lock' : '';
            const stateHtml = claimed ? rpCheckSvg : ready ? rpReadyGemSvg : (!state.hasRoyalPass || !unlocked) ? rpLockSvg : '';
            const costumeCrown = isGrand ? `<span class="rp-grand-crown-badge" aria-hidden="true">${rpMiniCrownSvg}</span>` : '';
            return `
              <button class="rp-card rp-royal-card ${bgCls} ${isGrandCol ? 'is-grand-col' : ''} ${isGrand ? 'is-grand-costume' : ''} ${unlocked && state.hasRoyalPass ? 'is-unlocked' : 'is-locked'} ${ready ? 'is-ready' : ''} ${claimed ? 'is-claimed' : ''}" type="button" data-ptier="${entry.tier}" data-proyal="1" title="${vis.label}" ${ready ? '' : 'disabled'}>
                ${costumeCrown}
                <span class="rp-card-state ${stateCls}" aria-hidden="true">${stateHtml}</span>
                <div class="rp-card-art ${isGrand ? 'is-portrait' : ''}">
                  <img class="${vis.isGold ? 'is-gold-pouch' : ''}" src="${vis.img}" alt="${vis.label}" loading="lazy" referrerpolicy="no-referrer" />
                  ${isGrand ? '<span class="rp-grand-shimmer" aria-hidden="true"></span>' : ''}
                </div>
                ${rpCornerSvg}
                <div class="rp-card-label">${wrapHeroNameLang(vis.shortLabel || vis.label)}</div>
              </button>
            `;
          }).join('');

          const sMissionsHtml = state.seasonMissions.map((m, idx) => {
            const done = m.progress >= m.target;
            const pct = Math.max(0, Math.min(100, Math.round((m.progress / Math.max(1, m.target)) * 100)));
            const rowCls = `quest-row ${m.isBonus ? 'bonus-air' : ''} ${m.claimed ? 'claimed' : done ? 'ready' : ''}`;
            const btnCls = `quest-btn ${m.claimed ? 'claimed' : done ? 'ready' : ''}`;
            const btnLbl = m.claimed ? t.questClaimedBtn : done ? t.questClaimBtn : t.questGoBtn;
            const title = typeof t.seasonMissionLabel === 'function' ? t.seasonMissionLabel(m, t) : m.id;
            return `
              <div class="${rowCls}">
                <div class="quest-ico">${getSeasonMissionIconHtml(m)}</div>
                <div class="quest-body">
                  <div class="quest-name">${title}${m.isBonus ? `<span class="quest-tag-bonus">${t.seasonBonusTag}</span>` : ''}</div>
                  <div class="quest-rew-line"><span class="quest-rew-chip" style="color:#ffe47a;">${qfSvg('crown', 12)} +${m.rewardPassXp} PASS XP</span></div>
                  <div class="quest-prog-wrap">
                    <div class="quest-prog-track"><div class="quest-prog-fill" style="width:${pct}%"></div></div>
                    <span class="quest-prog-txt">${fmtNum(m.progress)}/${fmtNum(m.target)}</span>
                  </div>
                </div>
                <button class="${btnCls}" type="button" data-smidx="${idx}" ${done && !m.claimed ? '' : 'disabled'}>${btnLbl}</button>
              </div>
            `;
          }).join('');

          const readyMissionsCount = state.seasonMissions.filter((m) => !m.claimed && m.progress >= m.target).length;
          const totalMissionsCount = Array.isArray(state.seasonMissions) ? state.seasonMissions.length : 0;
          const seasonIdStr = String(state.seasonId || getCurrentSeasonId() || '');
          const sParts = seasonIdStr.split('-').map((n) => parseInt(n, 10));
          const seasonNum = (sParts.length >= 2 && Number.isFinite(sParts[0]) && Number.isFinite(sParts[1]))
            ? Math.max(1, (sParts[0] - 2026) * 12 + (sParts[1] - 11))
            : 1;
          const daysLeft = typeof getSeasonDaysLeft === 'function' ? getSeasonDaysLeft() : 1;
          const seasonTimeLabel = typeof t.seasonTimeLeft === 'function' ? t.seasonTimeLeft(daysLeft) : `Kalan Süre: ${daysLeft} Gün`;
          const crownSvg = `<img class="rp-crown-ico" src="./assets/game/rewards/rp_btn_crown.webp?v=1" alt="" loading="eager" decoding="sync" referrerpolicy="no-referrer" />`;
          const clockSvg = `<svg class="rp-clock-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`;
          const rpTitleFlourishImg = (side) => `<img class="rp-title-flourish ${side}" src="./assets/game/rewards/rp_flourish_left.webp?v=1" alt="" loading="eager" decoding="sync" referrerpolicy="no-referrer" />`;

          const rpTitleText = t.seasonRoyalCol || 'ROYAL PASS';
          dom.qSeasonPane.innerHTML = `
            <div class="rp-shell" data-rp-theme="${rpTheme}">
              <svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true"><defs><linearGradient id="rpLockG" x1="0" y1="0" x2="20" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0a8"/><stop offset="0.5" stop-color="#e3b652"/><stop offset="1" stop-color="#9e6d1e"/></linearGradient><linearGradient id="rpStarGold" x1="6" y1="4" x2="38" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0a6"/><stop offset="0.48" stop-color="#d9a441"/><stop offset="1" stop-color="#875814"/></linearGradient></defs></svg>
              <div class="rp-title-wrap">${rpTitleFlourishImg('left')}<div class="rp-title" data-text="${rpTitleText}">${rpTitleText}</div>${rpTitleFlourishImg('right')}</div>

              <div class="rp-header">
                <div class="rp-profile">
                  <div class="rp-crest-col">
                    <div class="rp-season-kicker">${t.seasonWord || 'SEZON'} ${seasonNum}</div>
                    <div class="rp-crest-wrap" aria-hidden="true">
                      <img class="rp-crest-emblem-img" src="./assets/game/rewards/rp_crest_emblem_v2.webp?v=2" alt="" loading="eager" decoding="sync" referrerpolicy="no-referrer" />
                    </div>
                  </div>
                  <div class="rp-lvl-meta">
                    <div class="rp-lvl-text">${t.seasonLevelWord || 'SEVİYE'} ${curTier}</div>
                    <div class="rp-xp-bar"><span style="width:${xpPct}%"></span></div>
                    <div class="rp-xp-num">${fmtNum(xpInTier)} / ${fmtNum(SEASON_XP_PER_TIER)} XP</div>
                    <div class="rp-time-left">${clockSvg}<span>${seasonTimeLabel}</span></div>
                  </div>
                </div>
                <button id="rpActivateBtn" class="rp-activate-btn ${state.hasRoyalPass ? 'is-active' : ''}" type="button" title="${state.hasRoyalPass ? (t.seasonRoyalActive || 'BİLET AKTİF') : (t.seasonBuyBtn || 'BİLET AL')}">
                  ${rpPlaqueOrnament}
                  <span class="rp-btn-content">${crownSvg}<span>${state.hasRoyalPass ? (t.seasonRoyalActiveShort || 'BİLET AKTİF') : (t.seasonBuyBtn || t.seasonActivateBtn || 'BİLET AL')}</span></span>
                </button>
              </div>

              ${state.adminUnlocked ? `
                <div class="admin-quest-bar rp-admin-bar">
                  <span class="aq-tag">ADMIN</span>
                  <button id="admPassXpBtn" type="button">+1000 XP</button>
                  <button id="admFillSeasonBtn" type="button">SEZON %100</button>
                  <button id="admToggleRoyalBtn" type="button">${state.hasRoyalPass ? 'ROYAL KAPAT' : 'ROYAL AÇ'}</button>
                  <button id="admResetPassRewardsBtn" type="button">ÖDÜL SIFIRLA</button>
                </div>
              ` : ''}

              <div class="rp-track-area">
                <div class="rp-rail-scroll" id="rpRailScroll">
                  <div class="rp-rail-inner">
                    <div class="rp-row-band rp-band-free">
                      <div class="rp-band-head"><div class="rp-band-tag">${t.seasonFreeCol || 'ÜCRETSİZ'}</div><span class="rp-band-rule" aria-hidden="true"></span></div>
                      <div class="rp-cards-row">${freeCardsHtml}</div>
                    </div>

                    <div class="rp-timeline-row">${nodesHtml}</div>

                    <div class="rp-row-band rp-band-royal">
                      <div class="rp-band-head"><div class="rp-band-tag is-royal">${t.seasonRoyalCol || 'ROYAL PASS'}</div><span class="rp-band-rule is-royal" aria-hidden="true"></span></div>
                      <div class="rp-cards-row">${royalCardsHtml}</div>
                    </div>
                  </div>
                </div>
                <div class="rp-scrollbar-wrap" id="rpScrollbarTrack" aria-hidden="true">
                  <div class="rp-scrollbar-thumb" id="rpScrollbarThumb"></div>
                </div>
              </div>

              <div class="rp-footer-actions">
                <button id="rpMissionsToggleBtn" class="rp-sec-btn ${showMissions ? 'is-open' : ''}" type="button">
                  <span class="rp-sec-inner" aria-hidden="true"></span><span class="rp-stud-side l" aria-hidden="true"></span><span class="rp-stud-side r" aria-hidden="true"></span>
                  <span class="rp-btn-content">${t.seasonMissionsTitle || 'SEZON GÖREVLERİ'} (${totalMissionsCount})</span>
                  ${readyMissionsCount > 0 ? '<span class="rp-missions-red-dot" aria-hidden="true"></span>' : ''}
                </button>
                <button id="rpClaimAllBtn" class="rp-pri-btn" type="button" ${readyToClaimCount > 0 ? '' : 'disabled'}>
                  ${rpPlaqueOrnament}
                  <span class="rp-btn-content">${t.seasonClaimAllBtn || 'ÖDÜLLERİ TOPLA'}${readyToClaimCount > 0 ? ` (${readyToClaimCount})` : ''}</span>
                </button>
              </div>
            </div>

            ${showMissions ? `
              <div class="q-section rp-missions-wrap" data-rp-theme="${rpTheme}">
                <div class="q-sec-head">
                  <span class="q-sec-title">${qfSvg('score', 16)} ${t.seasonMissionsTitle}</span>
                  <span class="q-sec-pill">${state.seasonMissions.filter((m) => m.claimed).length}/${state.seasonMissions.length}</span>
                </div>
                <div class="quest-list">${sMissionsHtml}</div>
              </div>
            ` : ''}
          `;

          const rpActivateBtn = document.getElementById('rpActivateBtn');
          if (rpActivateBtn) {
            rpActivateBtn.addEventListener('click', () => {
              if (state.hasRoyalPass) {
                const healed = syncOwnedCostumesFromRoyalPass();
                sound.playPickup();
                if (healed) {
                  if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
                  showToast(rpTitleText, 'Kostümlerin açıldı!');
                } else if (readyToClaimCount > 0) {
                  showToast(rpTitleText, `${readyToClaimCount} ödül alınmaya hazır! (ÖDÜLLERİ TOPLA)`);
                } else {
                  showToast(t.seasonRoyalActive || 'BİLET AKTİF', t.costumeLockedToast);
                }
                return;
              }
              ensureBillingPriceUpdatesBound();
              if (window.DragonsBillingPricing && typeof window.DragonsBillingPricing.refreshStorePrices === 'function') {
                window.DragonsBillingPricing.refreshStorePrices(['royal_pass']);
              }
              openPackDetailModal(ROYAL_PASS_PACKAGE);
            });
          }
          const rpClaimAllBtn = document.getElementById('rpClaimAllBtn');
          if (rpClaimAllBtn) {
            rpClaimAllBtn.addEventListener('click', claimAllPassRewards);
          }
          const rpMissionsToggleBtn = document.getElementById('rpMissionsToggleBtn');
          if (rpMissionsToggleBtn) {
            rpMissionsToggleBtn.addEventListener('click', () => {
              sound.playPickup();
              renderQuestsOverlay._showSeasonMissions = !renderQuestsOverlay._showSeasonMissions;
              renderQuestsOverlay();
              if (renderQuestsOverlay._showSeasonMissions) {
                requestAnimationFrame(() => {
                  const mw = dom.qSeasonPane && dom.qSeasonPane.querySelector('.rp-missions-wrap');
                  if (mw && typeof mw.scrollIntoView === 'function') mw.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                });
              }
            });
          }

          dom.qSeasonPane.querySelectorAll('button[data-ptier]').forEach((btn) => {
            btn.addEventListener('click', () => {
              claimPassTierReward(Number(btn.getAttribute('data-ptier')), btn.getAttribute('data-proyal') === '1');
            });
          });
          dom.qSeasonPane.querySelectorAll('button[data-smidx]').forEach((btn) => {
            btn.addEventListener('click', () => claimSeasonMission(Number(btn.getAttribute('data-smidx'))));
          });
          if (state.adminUnlocked) {
            const admPassXpBtn = document.getElementById('admPassXpBtn');
            if (admPassXpBtn) admPassXpBtn.addEventListener('click', () => {
              addSeasonXp(1000);
              saveProgress();
              sound.playCoin();
              renderQuestsOverlay();
            });
            const admFillSeasonBtn = document.getElementById('admFillSeasonBtn');
            if (admFillSeasonBtn) admFillSeasonBtn.addEventListener('click', () => {
              state.seasonMissions.forEach((m) => { m.progress = m.target; });
              saveProgress();
              sound.playAchievement();
              renderQuestsOverlay();
            });
            const admToggleRoyalBtn = document.getElementById('admToggleRoyalBtn');
            if (admToggleRoyalBtn) admToggleRoyalBtn.addEventListener('click', () => {
              state.hasRoyalPass = !state.hasRoyalPass;
              if (state.hasRoyalPass) syncOwnedCostumesFromRoyalPass();
              saveProgress();
              sound.playCoin();
              renderQuestsOverlay();
            });
            const admResetPassRewardsBtn = document.getElementById('admResetPassRewardsBtn');
            if (admResetPassRewardsBtn) admResetPassRewardsBtn.addEventListener('click', () => {
              resetRoyalPassRewardsForAdmin();
            });
          }
          // Smoothly focus current level on first open & sync custom emerald scrollbar
          const newRailEl = document.getElementById('rpRailScroll');
          const sbTrackEl = document.getElementById('rpScrollbarTrack');
          const sbThumbEl = document.getElementById('rpScrollbarThumb');
          const syncRpScrollbar = () => {
            if (!newRailEl || !sbTrackEl || !sbThumbEl) return;
            const maxScroll = Math.max(0, newRailEl.scrollWidth - newRailEl.clientWidth);
            const trackW = sbTrackEl.clientWidth || 1;
            const ratio = newRailEl.scrollWidth > 0 ? Math.min(1, newRailEl.clientWidth / newRailEl.scrollWidth) : 1;
            const thumbW = Math.max(44, Math.min(trackW, Math.round(trackW * Math.max(0.24, ratio))));
            const progress = maxScroll > 0 ? Math.min(1, Math.max(0, newRailEl.scrollLeft / maxScroll)) : 0;
            const left = Math.round((trackW - thumbW) * progress);
            sbThumbEl.style.width = `${thumbW}px`;
            sbThumbEl.style.transform = `translateX(${left}px)`;
          };
          if (newRailEl) {
            newRailEl.addEventListener('scroll', syncRpScrollbar, { passive: true });
            newRailEl.addEventListener('wheel', (e) => {
              if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                const maxScroll = Math.max(0, newRailEl.scrollWidth - newRailEl.clientWidth);
                if (maxScroll > 0) {
                  e.preventDefault();
                  newRailEl.scrollLeft += e.deltaY;
                }
              }
            }, { passive: false });
            if (sbTrackEl && sbThumbEl) {
              sbTrackEl.addEventListener('pointerdown', (e) => {
                const maxScroll = Math.max(0, newRailEl.scrollWidth - newRailEl.clientWidth);
                if (maxScroll <= 0) return;
                const rect = sbTrackEl.getBoundingClientRect();
                const moveTo = (clientX) => {
                  const pct = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
                  newRailEl.scrollLeft = pct * maxScroll;
                };
                moveTo(e.clientX);
                const onMove = (ev) => moveTo(ev.clientX);
                const onUp = () => {
                  window.removeEventListener('pointermove', onMove);
                  window.removeEventListener('pointerup', onUp);
                  window.removeEventListener('pointercancel', onUp);
                };
                window.addEventListener('pointermove', onMove);
                window.addEventListener('pointerup', onUp);
                window.addEventListener('pointercancel', onUp);
              });
            }
            if (savedPassRailLeft < 0) {
              const focusTier = Math.max(1, curTier);
              requestAnimationFrame(() => {
                const nodes = newRailEl.querySelectorAll('.rp-node-cell');
                const targetIdx = Math.max(0, Math.min(nodes.length - 1, focusTier - 2));
                newRailEl.scrollLeft = nodes[targetIdx] ? Math.max(0, nodes[targetIdx].offsetLeft - 6) : 0;
                syncRpScrollbar();
              });
            } else {
              requestAnimationFrame(syncRpScrollbar);
            }
          }
        }

        // Restore scroll positions when re-rendering the same active tab (e.g. claiming rewards)
        const vScrollEl = (curTab === 'SEASON' && dom.qSeasonPane) ? dom.qSeasonPane : qPanelEl;
        if (vScrollEl) {
          if (sameTab) {
            const newPassRailEl = dom.qSeasonPane ? dom.qSeasonPane.querySelector('.rp-rail-scroll') : null;
            vScrollEl.scrollTop = savedPanelScroll;
            if (newPassRailEl && savedPassRailLeft >= 0) newPassRailEl.scrollLeft = savedPassRailLeft;
            requestAnimationFrame(() => {
              if (renderQuestsOverlay._lastTab !== curTab) return;
              vScrollEl.scrollTop = savedPanelScroll;
              if (newPassRailEl && newPassRailEl.isConnected && savedPassRailLeft >= 0) {
                newPassRailEl.scrollLeft = savedPassRailLeft;
              }
            });
          } else {
            vScrollEl.scrollTop = 0;
          }
        }
      }

      function renderBadgesOverlay() {
        if (!dom.qBadgesPane) return;
        const t = tr();
        if (dom.badgesTitle) dom.badgesTitle.textContent = t.badgesTitle;
        const bPanelEl = dom.badgesOverlay ? dom.badgesOverlay.querySelector('.fantasy-panel') : null;
        const savedScroll = (dom.badgesOverlay && dom.badgesOverlay.classList.contains('active') && bPanelEl) ? bPanelEl.scrollTop : 0;

        let totalClaimedTiers = 0;
        const totalPossibleTiers = BADGE_CATEGORIES.length * 5;

        const getBadgeIconHtml = (cat) => {
          if (cat.kind === 'dragon') {
            const p = PET_MAP[cat.petId];
            const lv = state.unlockedPets[cat.petId] ? getDragonRecord(cat.petId).level : 1;
            const img = p ? (lv >= 30 ? p.adultCardImg : lv >= 15 ? p.youngCardImg : p.cardImg) : REWARD_ART.summon;
            return `<img src="${img}" alt="" referrerpolicy="no-referrer" />`;
          }
          if (cat.kind === 'hero') {
            const h = HEROES[cat.heroId];
            return `<img src="${h ? h.cardImg : REWARD_ART.crown}" alt="" referrerpolicy="no-referrer" />`;
          }
          if (BADGE_ART[cat.id]) {
            return `<img src="${BADGE_ART[cat.id]}" alt="" referrerpolicy="no-referrer" />`;
          }
          return `<img src="${REWARD_ART.crown || REWARD_ART.summon}" alt="" referrerpolicy="no-referrer" />`;
        };

        const badgesHtml = BADGE_CATEGORIES.map((cat) => {
          const vm = buildBadgeCardInnerHtml(cat, t);
          totalClaimedTiers += vm.claimedCount;
          return `
            <div class="${vm.rowCls}" data-bcard="${cat.id}">
              ${vm.sparkles}
              <div class="quest-ico">${getBadgeIconHtml(cat)}</div>
              <div class="quest-body">
                <div class="quest-name">${vm.title}<span class="badge-tier-pips">${vm.pips}</span></div>
                <div class="quest-rew-line">
                  ${vm.mastered ? '' : `<span class="quest-rew-chip">${vm.desc}</span>`}
                  ${vm.mastered ? '' : `<span class="quest-rew-chip">${qfSvg('gold', 12)} +${vm.reward}G</span>`}
                </div>
                <div class="quest-prog-wrap">
                  <div class="quest-prog-track"><div class="quest-prog-fill" style="width:${vm.mastered ? 100 : vm.dispPct}%"></div></div>
                  <span class="quest-prog-txt">${vm.progTxt}</span>
                </div>
              </div>
              <button class="${vm.btnCls}" type="button" data-bcat="${cat.id}" ${vm.done ? '' : 'disabled'}>${vm.btnTxt}</button>
            </div>
          `;
        }).join('');

        dom.qBadgesPane.innerHTML = `
          <div class="q-section q-section-badges">
            <div class="badges-sanctum-bg" aria-hidden="true">
              <span class="badges-ember e1"></span>
              <span class="badges-ember e2"></span>
              <span class="badges-ember e3"></span>
              <span class="badges-ember e4"></span>
              <span class="badges-ember e5"></span>
            </div>
            <div class="q-sec-head">
              <span class="q-sec-title">${qfSvg('badge', 16)} ${t.badgesTitle}</span>
              <span class="q-sec-pill">${totalClaimedTiers} / ${totalPossibleTiers}</span>
            </div>
            ${state.adminUnlocked ? `
              <div class="admin-quest-bar" style="margin-bottom:10px;">
                <span class="aq-tag">ADMIN</span>
                <button id="admBlocks500Btn" type="button">+500 BLOK</button>
                <button id="admBlocks5kBtn" type="button">+5000 BLOK</button>
                <button id="admResetBadgesBtn" type="button">ROZET SIFIRLA</button>
              </div>
            ` : ''}
            <div class="quest-list">${badgesHtml}</div>
          </div>
        `;

        dom.qBadgesPane.querySelectorAll('button[data-bcat]').forEach((btn) => {
          btn.addEventListener('click', () => claimBadge(btn.getAttribute('data-bcat')));
        });

        if (state.adminUnlocked) {
          const b500 = document.getElementById('admBlocks500Btn');
          if (b500) b500.addEventListener('click', () => {
            state.stats.totalBlocks = (state.stats.totalBlocks || 0) + 500;
            saveProgress();
            sound.playPickup();
            renderBadgesOverlay();
          });
          const b5k = document.getElementById('admBlocks5kBtn');
          if (b5k) b5k.addEventListener('click', () => {
            state.stats.totalBlocks = (state.stats.totalBlocks || 0) + 5000;
            saveProgress();
            sound.playAchievement();
            renderBadgesOverlay();
          });
          const bReset = document.getElementById('admResetBadgesBtn');
          if (bReset) bReset.addEventListener('click', () => {
            state.badgeTiers = {};
            saveProgress();
            sound.playPickup();
            renderBadgesOverlay();
          });
        }

        if (bPanelEl) {
          bPanelEl.scrollTop = savedScroll;
        }
      }

      function openBadgesOverlay() {
        sound.unlock();
        sound.playPageFlip();
        markOverlayOpened();
        state.modal = 'BADGES';
        state.bombMode = false;
        renderBadgesOverlay();
        if (dom.badgesOverlay) dom.badgesOverlay.classList.add('active');
      }

      function closeBadgesOverlay() {
        if (dom.badgesOverlay) dom.badgesOverlay.classList.remove('active');
        if (state.modal === 'BADGES') state.modal = 'NONE';
        sound.playPickup();
      }

      function formatNotifTimestamp(timeMs) {
        const ts = Number.isFinite(Number(timeMs)) ? Number(timeMs) : Date.now();
        const hhmm = typeof formatServerClockHHmm === 'function'
          ? formatServerClockHHmm(ts)
          : new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        if (typeof formatServerDateDMY !== 'function') return { time: hhmm, date: '' };
        const todayStr = formatServerDateDMY();
        const itemDate = formatServerDateDMY(ts);
        return {
          time: hhmm,
          date: itemDate !== todayStr ? itemDate : ''
        };
      }

      function renderNotificationsOverlay() {
        const t = tr();
        if (dom.notificationsTitle) dom.notificationsTitle.textContent = t.notifTitle || 'BİLDİRİMLER';
        if (dom.notifClearBtn) dom.notifClearBtn.textContent = t.notifClear || 'TEMİZLE';
        const pane = dom.notifListPane;
        if (!pane) return;
        const list = typeof loadNotifications === 'function' ? loadNotifications() : [];
        if (dom.notifClearBtn) {
          dom.notifClearBtn.disabled = list.length === 0;
        }
        const escHtml = (val) => String(val ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');

        if (!list.length) {
          pane.innerHTML = `
            <div class="notif-empty-card">
              <div class="notif-empty-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <div class="notif-empty-title">${escHtml(t.notifEmpty || 'Henüz bildirim yok')}</div>
              <div class="notif-empty-sub">${escHtml(t.notifEmptySub || 'Önemli ödüller ve oyun içi bildirimler burada görünecektir.')}</div>
            </div>
          `;
          return;
        }

        const bellSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
        pane.innerHTML = list.map((item) => {
          const ts = formatNotifTimestamp(item.timeMs);
          const unreadCls = item.read ? '' : ' is-unread';
          return `
            <div class="notif-card${unreadCls}">
              <div class="notif-ico" aria-hidden="true">${bellSvg}</div>
              <div class="notif-meta">
                <div class="notif-title">${escHtml(item.title || '')}</div>
                ${item.sub ? `<div class="notif-sub">${escHtml(item.sub)}</div>` : ''}
              </div>
              <div class="notif-time-col">
                <span class="notif-time">${escHtml(ts.time)}</span>
                ${ts.date ? `<span class="notif-date">${escHtml(ts.date)}</span>` : ''}
              </div>
            </div>
          `;
        }).join('');
      }

      function openNotificationsOverlay() {
        sound.unlock();
        sound.playPageFlip();
        markOverlayOpened();
        state.modal = 'NOTIFICATIONS';
        state.bombMode = false;
        renderNotificationsOverlay();
        if (dom.notificationsOverlay) dom.notificationsOverlay.classList.add('active');
        if (typeof markNotificationsRead === 'function') markNotificationsRead();
      }

      function closeNotificationsOverlay() {
        if (dom.notificationsOverlay) dom.notificationsOverlay.classList.remove('active');
        if (state.modal === 'NOTIFICATIONS') state.modal = 'NONE';
        sound.playPickup();
      }

      function openQuestsOverlay() {
        sound.unlock();
        sound.playPageFlip();
        markOverlayOpened();
        ensureDailyMeta();
        state.modal = 'QUESTS';
        state.bombMode = false;
        renderQuestsOverlay();
        if (typeof updateServerClockDOM === 'function') updateServerClockDOM();
        if (typeof syncServerClock === 'function') {
          syncServerClock().then(() => {
            if (state.modal === 'QUESTS') {
              ensureDailyMeta();
              renderQuestsOverlay();
              if (typeof updateServerClockDOM === 'function') updateServerClockDOM();
            }
          });
        }
        if (dom.questsOverlay) dom.questsOverlay.classList.add('active');
      }

      function closeQuestsOverlay() {
        if (dom.questsOverlay) dom.questsOverlay.classList.remove('active');
        if (state.modal === 'QUESTS') state.modal = 'NONE';
        sound.playPickup();
      }

      let _rankingTab = 'score';
      let _rankingFetchSeq = 0;
      let _rankUnsub = null;
      let _rankTimerInterval = null;
      let _rankResetTargetMs = 0;
      let _rankUnclaimedList = [];
      let _pendingShardGiftPopup = false;
      let _craftSelectedKey = '';

      function formatResetCountdown(ms) {
        const totalMin = Math.max(0, Math.floor(ms / 60000));
        const d = Math.floor(totalMin / 1440);
        const h = Math.floor((totalMin % 1440) / 60);
        const m = totalMin % 60;
        if (d > 0) return `${d}g ${h}s`;
        if (h > 0) return `${h}s ${m}dk`;
        return `${m}dk`;
      }

      function escapeRankHtml(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      }

      function getRankAvatarSrc(avatarId) {
        const id = String(avatarId || 'helaine').toLowerCase();
        if (id === 'helaine_forest' || id === 'forest_guardian') return './assets/game/costumes/helaine_forest_avatar.webp?v=3';
        if (id === 'helaine_mod' || id === 'mod_helaine') return './assets/game/costumes/mod_helaine_avatar.webp?v=1';
        if (id === 'helaine_witch' || id === 'witch_helaine') return './assets/game/costumes/witch_helaine_avatar.webp?v=1';
        if (id === 'ban_chef' || id === 'chef_ban') return './assets/game/costumes/chef_ban_avatar.webp?v=1';
        if (id === 'ban_rider' || id === 'rider_ban') return './assets/game/costumes/rider_ban_avatar.webp?v=1';
        if (id === 'ban_prince' || id === 'prince') return './assets/game/costumes/ban_prince_avatar.webp?v=3';
        if (id === 'ban') return './assets/game/ban_holding_egg.webp';
        return './assets/game/helaine_holding_egg.webp';
      }

      function getMyRankAvatarId() {
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const eq = (state.equippedCostumes && state.equippedCostumes[heroId]) || 'default';
        if (heroId === 'helaine' && eq === 'forest_guardian') return 'helaine_forest';
        if (heroId === 'helaine' && eq === 'mod_helaine') return 'helaine_mod';
        if (heroId === 'helaine' && eq === 'witch_helaine') return 'helaine_witch';
        if (heroId === 'ban' && eq === 'chef_ban') return 'ban_chef';
        if (heroId === 'ban' && eq === 'rider_ban') return 'ban_rider';
        if (heroId === 'ban' && eq === 'prince') return 'ban_prince';
        return heroId;
      }

      function getUnifiedRankRewardTier(rankNum) {
        if (rankNum === 1) return WEEKLY_RANK_REWARDS.r1;
        if (rankNum === 2) return WEEKLY_RANK_REWARDS.r2;
        if (rankNum === 3) return WEEKLY_RANK_REWARDS.r3;
        if (rankNum >= 4 && rankNum <= 10) return WEEKLY_RANK_REWARDS.r4_10;
        return null;
      }

      function renderRankRewardChips(rankNum) {
        const tier = getUnifiedRankRewardTier(rankNum);
        if (!tier) return '';
        const items = [];
        if (tier.heart_elixir > 0) {
          items.push(`<div class="rr-rew-item" title="Ejderha Yüreği İksiri"><img src="${REWARD_ART.heart_elixir}" alt="Ejderha Yüreği İksiri" referrerpolicy="no-referrer" /><span>x${tier.heart_elixir}</span></div>`);
        }
        if (tier.summon > 0) {
          items.push(`<div class="rr-rew-item" title="Çağır"><img src="${REWARD_ART.summon}" alt="Çağır" referrerpolicy="no-referrer" /><span>x${tier.summon}</span></div>`);
        }
        if (tier.costume_shards > 0) {
          items.push(`<div class="rr-rew-item is-shard" title="Kostüm Parçası"><img src="${REWARD_ART.costume_shard}" alt="Kostüm Parçası" referrerpolicy="no-referrer" /><span>x${tier.costume_shards}</span></div>`);
        }
        return `<div class="rr-rewards-col">${items.join('')}</div>`;
      }

      function renderRankMedalSvg(rankNum) {
        const safeRank = rankNum === 1 || rankNum === 2 || rankNum === 3 ? rankNum : 3;
        return `<img class="rr-medal-img m${safeRank}" src="./assets/game/ranks/rank_${safeRank}.webp?v=1" alt="${safeRank}" referrerpolicy="no-referrer" />`;
      }

      function buildRankTableMarkup(rows, opts) {
        const t = tr();
        const user = opts && opts.user ? opts.user : null;
        const unitLabel = state.lang === 'tr' ? 'Puan' : 'Pts';
        const openSlotTxt = state.lang === 'tr' ? 'Açık Sıra' : 'Open Slot';

        let html = `<section class="rank-top3-box">
          <div class="rank-top3-header">
            <span class="rt3h-line"></span>
            <span class="rt3h-title">SIRALAMA &amp; ÖDÜLLER</span>
            <span class="rt3h-line"></span>
          </div>
          <div class="rank-top3-list">`;

        for (let rankNum = 1; rankNum <= 3; rankNum++) {
          const entry = rows[rankNum - 1] || null;
          if (entry) {
            const isMe = user && entry.uid === user.uid;
            const val = Number(entry.score) || 0;
            html += `
              <div class="rank-row-top r${rankNum} ${isMe ? 'is-me' : ''}">
                <div class="rr-medal-wrap">${renderRankMedalSvg(rankNum)}</div>
                <div class="rr-avatar r${rankNum}"><img src="${getRankAvatarSrc(entry.avatarId)}" alt="" referrerpolicy="no-referrer" /></div>
                <div class="rr-player-top">
                  <div class="rr-nick-top">${escapeRankHtml(entry.username)}</div>
                  <div class="rr-score-top">${fmtNum(val)} <span>${unitLabel}</span></div>
                </div>
                ${renderRankRewardChips(rankNum)}
              </div>`;
          } else {
            html += `
              <div class="rank-row-top r${rankNum} is-empty">
                <div class="rr-medal-wrap">${renderRankMedalSvg(rankNum)}</div>
                <div class="rr-avatar r${rankNum} is-empty"><span>?</span></div>
                <div class="rr-player-top">
                  <div class="rr-nick-top is-muted">${openSlotTxt}</div>
                  <div class="rr-score-top is-muted">—</div>
                </div>
                ${renderRankRewardChips(rankNum)}
              </div>`;
          }
        }
        html += `</div></section>`;

        // Single thin ornate gold horizontal divider (no extra header text)
        html += `<div class="rank-mid-divider" aria-hidden="true"><span class="rmd-line"></span><span class="rmd-emblem"></span><span class="rmd-line"></span></div>`;
        html += `<div class="rank-rest-list">`;

        for (let rankNum = 4; rankNum <= 10; rankNum++) {
          const entry = rows[rankNum - 1] || null;
          if (entry) {
            const isMe = user && entry.uid === user.uid;
            const val = Number(entry.score) || 0;
            html += `
              <div class="rank-row-compact ${isMe ? 'is-me' : ''}">
                <div class="rr-pos-num">${rankNum}</div>
                <div class="rr-avatar-sm"><img src="${getRankAvatarSrc(entry.avatarId)}" alt="" referrerpolicy="no-referrer" /></div>
                <div class="rr-player-sm">
                  <div class="rr-nick-sm">${escapeRankHtml(entry.username)}</div>
                  <div class="rr-score-sm">${fmtNum(val)} <span>${unitLabel}</span></div>
                </div>
                ${renderRankRewardChips(rankNum)}
              </div>`;
          } else {
            html += `
              <div class="rank-row-compact is-empty">
                <div class="rr-pos-num">${rankNum}</div>
                <div class="rr-avatar-sm is-empty"><span>·</span></div>
                <div class="rr-player-sm">
                  <div class="rr-nick-sm is-muted">${openSlotTxt}</div>
                  <div class="rr-score-sm is-muted">—</div>
                </div>
                ${renderRankRewardChips(rankNum)}
              </div>`;
          }
        }
        html += `</div>`;
        return html;
      }

      function renderRankUnclaimedBar() {
        if (!dom.rankUnclaimedBar) return;
        const list = Array.isArray(_rankUnclaimedList) ? _rankUnclaimedList.filter((r) => r && !r.claimed) : [];
        if (!list.length) {
          dom.rankUnclaimedBar.hidden = true;
          dom.rankUnclaimedBar.innerHTML = '';
          return;
        }
        const first = list[0];
        const modeTxt = first.mode === 'arena_score' ? 'ARENA' : 'REKOR';
        const parts = [];
        if (first.rewards?.heart_elixir) parts.push(`${first.rewards.heart_elixir}× İksir`);
        if (first.rewards?.summon) parts.push(`${first.rewards.summon}× Çağır`);
        if (first.rewards?.costume_shards) parts.push(`${first.rewards.costume_shards}× Parça`);
        dom.rankUnclaimedBar.hidden = false;
        dom.rankUnclaimedBar.innerHTML = `
          <div class="rub-info">
            <span class="rub-title">${escapeRankHtml(first.weekId)} ${modeTxt} #${first.rank}</span>
            <span class="rub-sub">${escapeRankHtml(parts.join(' · '))}</span>
          </div>
          <button id="rankClaimUnclaimedBtn" class="rub-btn" type="button">ÖDÜLÜ AL</button>
        `;
        const btn = document.getElementById('rankClaimUnclaimedBtn');
        if (btn) {
          btn.addEventListener('click', async () => {
            btn.disabled = true;
            const authApi = window.DragonsAuth;
            const ok = authApi && typeof authApi.claimUnclaimedReward === 'function'
              ? await authApi.claimUnclaimedReward(first.id)
              : false;
            if (ok) {
              if (!state.foods) state.foods = { berry: 0, steak: 0, elixir: 0, heart_elixir: 0 };
              if (first.rewards?.heart_elixir) state.foods.heart_elixir = (Number(state.foods.heart_elixir) || 0) + first.rewards.heart_elixir;
              if (first.rewards?.summon) state.freeSummons = (Number(state.freeSummons) || 0) + first.rewards.summon;
              if (first.rewards?.costume_shards) state.costumeShards = (Number(state.costumeShards) || 0) + first.rewards.costume_shards;
              saveProgress();
              if (authApi && typeof authApi.saveCloudSaveNow === 'function' && authApi.getUser()) {
                authApi.saveCloudSaveNow(authApi.getUser().uid, buildCloudSavePayload()).catch(() => {});
              }
              sound.playCoin();
              haptic([20, 12, 26]);
              showToast('HAFTALIK ÖDÜL ALINDI!', parts.join(' · '));
              _rankUnclaimedList = _rankUnclaimedList.filter((it) => it.id !== first.id);
              renderRankUnclaimedBar();
            } else {
              btn.disabled = false;
            }
          });
        }
      }

      function renderRankFooterBar(user, ownEntry, myRank) {
        if (!dom.rankFooterMe) return;
        const isArena = _rankingTab === 'arena';
        const unitLabel = state.lang === 'tr' ? 'Puan' : 'Pts';
        const ownScore = ownEntry
          ? Number(ownEntry.score) || 0
          : (isArena ? Math.max(0, Math.floor(Number(state.arenaPoints) || 0)) : Math.max(typeof getLocalWeeklyBestScore === 'function' ? getLocalWeeklyBestScore() : 0, Math.floor(Number(state.bestScore) || 0)));
        const ownRankTxt = myRank ? `${myRank}.` : '—';
        const ownName = (ownEntry && ownEntry.username) || (user && user.nickname) || (state.guestNickname || 'OYUNCU');
        const ownAvatar = getRankAvatarSrc((ownEntry && ownEntry.avatarId) || getMyRankAvatarId());
        dom.rankFooterMe.hidden = false;
        dom.rankFooterMe.innerHTML = `
          <div class="rfm-rank-col">
            <span class="rfm-pos">${ownRankTxt}</span>
            ${myRank ? '' : '<span class="rfm-sub">Yakında</span>'}
          </div>
          <div class="rfm-avatar"><img src="${ownAvatar}" alt="" referrerpolicy="no-referrer" /></div>
          <div class="rfm-name">${escapeRankHtml(ownName)}</div>
          <div class="rfm-score">${fmtNum(ownScore)} <span>${unitLabel}</span></div>
        `;
      }

      function renderLiveLeaderboardView(snap) {
        const t = tr();
        const authApi = window.DragonsAuth;
        const user = authApi && authApi.getUser ? authApi.getUser() : null;

        if (dom.rankWeekBadge && snap.weekId) dom.rankWeekBadge.textContent = snap.weekId;
        if (Number.isFinite(snap.resetInMs) && snap.resetInMs > 0) {
          _rankResetTargetMs = Date.now() + snap.resetInMs;
          if (dom.rankResetTimer) {
            dom.rankResetTimer.textContent = `${t.rankResetLabel || 'Sıfırlanmaya'}: ${formatResetCountdown(snap.resetInMs)}`;
          }
        }

        const rows = Array.isArray(snap.entries) ? snap.entries.slice(0, 10) : [];
        let noticeHtml = '';

        if (snap.errorCode === 'permission_denied') {
          noticeHtml = `
            <div class="rank-inline-strip warn">
              <span>Canlı sıralama için güncel Firestore kurallarını yayınlayın.</span>
              <button id="rankRetryBtn" class="rank-inline-btn" type="button">YENİLE</button>
            </div>`;
        } else if (snap.errorCode === 'error') {
          noticeHtml = `
            <div class="rank-inline-strip warn">
              <span>${escapeRankHtml(t.rankLoadErr || 'Canlı bağlantı kurulamadı.')}</span>
              <button id="rankRetryBtn" class="rank-inline-btn" type="button">YENİLE</button>
            </div>`;
        } else if (user && (!user.nickname || user.nickname.length < 3)) {
          noticeHtml = `<div class="rank-inline-strip warn"><span>${escapeRankHtml(t.rankNoNickNotice || 'Sıralamaya girmek için takma ad belirle.')}</span></div>`;
        }

        if (dom.rankBody) {
          dom.rankBody.innerHTML = noticeHtml + buildRankTableMarkup(rows, { user });
          const rb = document.getElementById('rankRetryBtn');
          if (rb) rb.addEventListener('click', () => startRankingStream());
        }

        renderRankFooterBar(user, snap.myEntry || null, snap.myRank || null);
      }

      function stopRankingStream() {
        if (typeof _rankUnsub === 'function') {
          try { _rankUnsub(); } catch (_) {}
          _rankUnsub = null;
        }
      }

      async function startRankingStream() {
        stopRankingStream();
        const t = tr();
        const isArena = _rankingTab === 'arena';
        if (dom.rankingOverlay) {
          dom.rankingOverlay.classList.toggle('is-arena', isArena);
          dom.rankingOverlay.classList.toggle('is-record', !isArena);
        }
        if (dom.rankTitle) dom.rankTitle.textContent = 'SIRALAMALAR';
        if (dom.rankTabScoreBtn) {
          dom.rankTabScoreBtn.textContent = (t.rankTabs && t.rankTabs.score) || 'HAFTALIK REKOR';
          dom.rankTabScoreBtn.classList.toggle('active', !isArena);
          dom.rankTabScoreBtn.setAttribute('aria-selected', String(!isArena));
        }
        if (dom.rankTabArenaBtn) {
          dom.rankTabArenaBtn.textContent = (t.rankTabs && t.rankTabs.arena) || 'HAFTALIK ARENA';
          dom.rankTabArenaBtn.classList.toggle('active', isArena);
          dom.rankTabArenaBtn.setAttribute('aria-selected', String(isArena));
        }

        const authApi = window.DragonsAuth;
        const weekId = (authApi && typeof authApi.getCurrentWeekId === 'function') ? authApi.getCurrentWeekId() : '—';
        const resetMs = (authApi && typeof authApi.getWeekResetRemainingMs === 'function') ? authApi.getWeekResetRemainingMs() : 0;
        _rankResetTargetMs = Date.now() + Math.max(0, resetMs);
        if (dom.rankWeekBadge) dom.rankWeekBadge.textContent = weekId;
        if (dom.rankResetTimer) dom.rankResetTimer.textContent = `${t.rankResetLabel || 'Sıfırlanmaya'}: ${formatResetCountdown(resetMs)}`;

        const user = authApi && authApi.getUser ? authApi.getUser() : null;
        if (!user) {
          if (dom.rankUnclaimedBar) dom.rankUnclaimedBar.hidden = true;
          if (dom.rankBody) {
            dom.rankBody.innerHTML = `
              <div class="rank-inline-strip">
                <span>${escapeRankHtml(t.rankGuestNotice || 'Sıralamaya katılmak için giriş yap!')}</span>
                <button id="rankSignInCta" class="rank-inline-btn gold" type="button">${escapeRankHtml(t.rankSignInBtn || 'GİRİŞ YAP')}</button>
              </div>
              ${buildRankTableMarkup([], { user: null })}
            `;
            const cta = document.getElementById('rankSignInCta');
            if (cta) {
              cta.addEventListener('click', () => {
                closeRankingOverlay();
                openSettingsOverlay();
              });
            }
          }
          renderRankFooterBar(null, null, null);
          return;
        }

        // Paint the full 10-slot mockup frame immediately while live snapshot arrives
        if (dom.rankBody) {
          dom.rankBody.innerHTML = buildRankTableMarkup([], { user });
        }
        renderRankFooterBar(user, null, null);

        const seq = ++_rankingFetchSeq;
        const mode = isArena ? 'arena_score' : 'block_record';

        // Sync server UTC clock, unclaimed rewards, and local score in background
        if (authApi && typeof authApi.fetchLeaderboardMeta === 'function') {
          authApi.fetchLeaderboardMeta().then((meta) => {
            if (seq !== _rankingFetchSeq || state.modal !== 'RANKING') return;
            if (meta.weekId && dom.rankWeekBadge) dom.rankWeekBadge.textContent = meta.weekId;
            if (Number.isFinite(meta.resetInMs)) {
              _rankResetTargetMs = Date.now() + meta.resetInMs;
              if (dom.rankResetTimer) dom.rankResetTimer.textContent = `${t.rankResetLabel || 'Sıfırlanmaya'}: ${formatResetCountdown(meta.resetInMs)}`;
            }
          }).catch(() => {});
        }

        if (authApi && typeof authApi.submitLeaderboardValidated === 'function') {
          const heroAvatar = getMyRankAvatarId();
          if (isArena && state.arenaPoints > 0) {
            authApi.submitLeaderboardValidated('arena_score', state.arenaPoints, heroAvatar, state.arenaMatchesToday || 0).catch(() => {});
          } else if (!isArena) {
            const localSc = typeof getLocalWeeklyBestScore === 'function' ? getLocalWeeklyBestScore() : 0;
            const syncVal = Math.max(localSc, Math.floor(Number(state.bestScore) || 0));
            if (syncVal > 0) {
              authApi.submitLeaderboardValidated('block_record', syncVal, heroAvatar).catch(() => {});
            }
          }
        }

        if (authApi && typeof authApi.checkAndQueueWeeklyRewards === 'function') {
          authApi.checkAndQueueWeeklyRewards().then((items) => {
            if (seq !== _rankingFetchSeq || state.modal !== 'RANKING') return;
            _rankUnclaimedList = Array.isArray(items) ? items : [];
            renderRankUnclaimedBar();
          }).catch(() => {});
        }

        // Subscribe real-time Top 10 + dynamic own rank
        if (authApi && typeof authApi.subscribeLiveLeaderboard === 'function') {
          _rankUnsub = authApi.subscribeLiveLeaderboard(mode, (snap) => {
            if (seq !== _rankingFetchSeq || state.modal !== 'RANKING') return;
            renderLiveLeaderboardView(snap);
          });
        }
      }

      function renderRankingOverlay() {
        startRankingStream();
      }

      function openRankingOverlay() {
        sound.unlock();
        sound.playPageFlip();
        markOverlayOpened();
        state.modal = 'RANKING';
        state.bombMode = false;
        if (dom.rankingOverlay) dom.rankingOverlay.classList.add('active');
        if (_rankTimerInterval) clearInterval(_rankTimerInterval);
        _rankTimerInterval = setInterval(() => {
          if (state.modal !== 'RANKING' || !dom.rankResetTimer) return;
          const left = Math.max(0, _rankResetTargetMs - Date.now());
          const t = tr();
          dom.rankResetTimer.textContent = `${t.rankResetLabel || 'Sıfırlanmaya'}: ${formatResetCountdown(left)}`;
        }, 30000);
        startRankingStream();
      }

      function closeRankingOverlay() {
        _rankingFetchSeq++;
        stopRankingStream();
        if (_rankTimerInterval) {
          clearInterval(_rankTimerInterval);
          _rankTimerInterval = null;
        }
        if (dom.rankingOverlay) dom.rankingOverlay.classList.remove('active');
        if (state.modal === 'RANKING') state.modal = 'NONE';
        sound.playPickup();
      }

      // ── Costume Shard 1× Login Gift Popup ──
      function openCostumeShardGiftOverlay() {
        if (!dom.costumeShardGiftOverlay) return;
        _pendingShardGiftPopup = false;
        sound.playCoin();
        haptic([24, 14, 30]);
        state.modal = 'COSTUME_GIFT';
        dom.costumeShardGiftOverlay.classList.add('active');
      }

      function closeCostumeShardGiftOverlay() {
        if (dom.costumeShardGiftOverlay) dom.costumeShardGiftOverlay.classList.remove('active');
        if (state.modal === 'COSTUME_GIFT') state.modal = 'NONE';
        sound.playPickup();
      }

      function maybeGrantCostumeShardLoginGift(showImmediately = true) {
        const authApi = window.DragonsAuth;
        const user = authApi && authApi.getUser ? authApi.getUser() : null;
        if (!user || !user.uid) return false;
        if (state.costumeShardGiftClaimed) return false;
        state.costumeShardGiftClaimed = true;
        state.costumeShards = Math.max(0, Math.floor(Number(state.costumeShards) || 0)) + 1;
        saveProgress();
        if (typeof authApi.saveCloudSaveNow === 'function') {
          authApi.saveCloudSaveNow(user.uid, buildCloudSavePayload()).catch(() => {});
        }
        if (showImmediately && state.screen === 'PLAYING' && state.introPhase === 'NONE') {
          setTimeout(() => openCostumeShardGiftOverlay(), 320);
        } else {
          _pendingShardGiftPopup = true;
        }
        return true;
      }

      // ── Costume Shard Crafting Modal (10/10 BİRLEŞTİR) ──
      function getUnownedCraftableCostumes() {
        const list = [];
        ['helaine', 'ban'].forEach((heroId) => {
          const hero = HEROES[heroId];
          const cosList = typeof getHeroCostumeList === 'function' ? getHeroCostumeList(heroId) : [];
          cosList.forEach((cos) => {
            if (cos.isDefault || cos.unlockSource === 'hero_level_100' || cos.unlockSource === 'costume_shards_50') return;
            const owned = typeof isHeroCostumeOwned === 'function' ? isHeroCostumeOwned(heroId, cos.id) : false;
            if (!owned) {
              list.push({ heroId, heroName: hero.name, cos });
            }
          });
        });
        return list;
      }

      function closeCostumeCraftModal() {
        _craftSelectedKey = '';
        if (dom.costumeCraftOverlay) dom.costumeCraftOverlay.classList.remove('active');
        if (state.modal === 'COSTUME_CRAFT') state.modal = 'NONE';
        sound.playPickup();
      }

      function openCostumeCraftModal() {
        const shards = Math.max(0, Math.floor(Number(state.costumeShards) || 0));
        if (shards < COSTUME_SHARD_CRAFT_COST) {
          showToast('YETERSİZ PARÇA', `${shards}/${COSTUME_SHARD_CRAFT_COST} Kostüm Parçası`);
          return;
        }
        if (!dom.costumeCraftOverlay || !dom.costumeCraftGrid) return;
        const t = tr();
        const unowned = getUnownedCraftableCostumes();
        _craftSelectedKey = unowned.length === 0 ? '__fallback__' : `${unowned[0].heroId}:${unowned[0].cos.id}`;

        if (unowned.length === 0) {
          if (dom.costumeCraftSub) dom.costumeCraftSub.textContent = 'Tüm kostümlere zaten sahipsin! 10 parçayı takas ödülüne dönüştür:';
          dom.costumeCraftGrid.innerHTML = `
            <button type="button" class="shard-craft-card is-selected is-fallback" data-craft-key="__fallback__">
              <div class="scc-fallback-icons">
                <img src="${REWARD_ART.gold}" alt="" referrerpolicy="no-referrer" />
                <img src="${REWARD_ART.summon}" alt="" referrerpolicy="no-referrer" />
              </div>
              <div class="scc-name">3.000 Altın + 5× Çağır</div>
              <div class="scc-stat">Takas Ödülü</div>
            </button>
          `;
        } else {
          if (dom.costumeCraftSub) dom.costumeCraftSub.textContent = '10× Kostüm Parçası harcayarak sahip olmadığın 1 kostümü seç ve aç!';
          dom.costumeCraftGrid.innerHTML = unowned.map(({ heroId, heroName, cos }, idx) => {
            const key = `${heroId}:${cos.id}`;
            const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cos.id]) || cos.id;
            const imgSrc = cos.cardImg || cos.showcaseImg || cos.avatarImg;
            const bonus = (cos.atkPct > 0 || cos.defPct > 0) ? `+${Math.round(cos.atkPct * 100)}% ATK · +${Math.round(cos.defPct * 100)}% DEF` : '';
            return `
              <button type="button" class="shard-craft-card${idx === 0 ? ' is-selected' : ''}" data-craft-key="${key}">
                <img class="scc-img" src="${imgSrc}" alt="${escapeRankHtml(cName)}" referrerpolicy="no-referrer" />
                <div class="scc-hero">${escapeRankHtml(heroName)}</div>
                <div class="scc-name">${escapeRankHtml(cName)}</div>
                ${bonus ? `<div class="scc-stat">${bonus}</div>` : ''}
              </button>
            `;
          }).join('');
        }

        if (dom.costumeCraftConfirmBtn) {
          dom.costumeCraftConfirmBtn.disabled = !_craftSelectedKey;
          dom.costumeCraftConfirmBtn.textContent = unowned.length === 0 ? 'ÖDÜLÜ AL (10 PARÇA)' : 'SEÇ VE AÇ (10 PARÇA)';
        }

        dom.costumeCraftGrid.querySelectorAll('[data-craft-key]').forEach((btn) => {
          btn.addEventListener('click', () => {
            _craftSelectedKey = btn.getAttribute('data-craft-key') || '';
            dom.costumeCraftGrid.querySelectorAll('[data-craft-key]').forEach((el) => {
              el.classList.toggle('is-selected', el.getAttribute('data-craft-key') === _craftSelectedKey);
            });
            if (dom.costumeCraftConfirmBtn) dom.costumeCraftConfirmBtn.disabled = !_craftSelectedKey;
            sound.playPickup();
          });
        });

        sound.unlock();
        sound.playPageFlip();
        markOverlayOpened();
        state.modal = 'COSTUME_CRAFT';
        dom.costumeCraftOverlay.classList.add('active');
      }

      function confirmCostumeCraft() {
        const shards = Math.max(0, Math.floor(Number(state.costumeShards) || 0));
        if (shards < COSTUME_SHARD_CRAFT_COST || !_craftSelectedKey) return;
        state.costumeShards = shards - COSTUME_SHARD_CRAFT_COST;

        if (_craftSelectedKey === '__fallback__') {
          state.gold = (Number(state.gold) || 0) + 3000;
          state.displayGold = state.gold;
          state.freeSummons = (Number(state.freeSummons) || 0) + 5;
          saveProgress();
          const authApi = window.DragonsAuth;
          if (authApi && authApi.getUser() && typeof authApi.saveCloudSaveNow === 'function') {
            authApi.saveCloudSaveNow(authApi.getUser().uid, buildCloudSavePayload()).catch(() => {});
          }
          closeCostumeCraftModal();
          renderBagModal();
          sound.playCoin();
          haptic([24, 14, 30]);
          showToast('TAKAS ÖDÜLÜ!', '+3.000 Altın · +5× Çağır');
          return;
        }

        const [heroId, cosId] = _craftSelectedKey.split(':');
        if (!heroId || !cosId || (heroId === 'helaine' && (cosId === 'mod_helaine' || cosId === 'witch_helaine')) || (heroId === 'ban' && (cosId === 'rider_ban' || cosId === 'prince'))) return;
        if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
          state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
        }
        if (!state.ownedCostumes[heroId]) state.ownedCostumes[heroId] = { default: true };
        state.ownedCostumes[heroId][cosId] = true;
        saveProgress();
        const authApi = window.DragonsAuth;
        if (authApi && authApi.getUser() && typeof authApi.saveCloudSaveNow === 'function') {
          authApi.saveCloudSaveNow(authApi.getUser().uid, buildCloudSavePayload()).catch(() => {});
        }
        const t = tr();
        const cName = (t.costumeNames && t.costumeNames[heroId] && t.costumeNames[heroId][cosId]) || cosId;
        closeCostumeCraftModal();
        renderBagModal();
        if (dom.heroOverlay && dom.heroOverlay.classList.contains('active')) renderHeroTab();
        sound.playCoin();
        haptic([24, 14, 34]);
        showToast('KOSTÜM AÇILDI!', cName);
      }

      function handleBackAction() {
        if (state.introMandatoryAuth && state.screen === 'AUTH') return true;
        if (state.screen === 'PLAYING' && state.introPhase !== 'NONE') return true;
        if (state.modal === 'COSTUME_GIFT') { closeCostumeShardGiftOverlay(); return true; }
        if (state.modal === 'COSTUME_CRAFT') { closeCostumeCraftModal(); return true; }
        if (state.modal === 'PRIVACY') { closePrivacyOverlay(); return true; }
        if (state.modal === 'PROMO') { closePromoOverlay(); return true; }
        const packOv = document.getElementById('packDetailOverlay');
        if (activePackDetail || (packOv && packOv.classList.contains('active'))) {
          closePackDetailModal();
          sound.playPickup();
          return true;
        }
        if (state.modal === 'SHOP') { closeShopOverlay(); return true; }
        if (state.modal === 'RANKING') { closeRankingOverlay(); return true; }
        if (state.modal === 'QUESTS') { closeQuestsOverlay(); return true; }
        if (state.modal === 'BADGES') { closeBadgesOverlay(); return true; }
        if (state.modal === 'HERO') { closeHeroOverlay(); return true; }
        if (state.modal === 'ALBUM') { closeAlbumOverlay(); return true; }
        if (state.modal === 'DELETE_ACCOUNT') { closeDeleteAccountOverlay(); return true; }
        if (state.modal === 'BAG') { closeBagOverlay(); return true; }
        if (state.modal === 'SETTINGS') { closeSettingsOverlay(); return true; }
        if (state.modal === 'ARENA') {
          const aiModal = document.getElementById('aiTacticsModal');
          if (aiModal && aiModal.classList.contains('active')) {
            if (typeof closeAiTacticsModal === 'function') closeAiTacticsModal();
            else aiModal.classList.remove('active');
            return true;
          }
          const radOv = document.getElementById('rewardedAdOverlay');
          if (radOv && radOv.classList.contains('active')) {
            document.getElementById('radCancelBtn')?.click();
            return true;
          }
          if (typeof closeArenaOverlay === 'function') {
            const pv = document.getElementById('arenaPickerView');
            const resModal = document.getElementById('arenaResultModal');
            if ((pv && !pv.classList.contains('hidden')) || (resModal && resModal.classList.contains('active'))) {
              closeArenaOverlay();
              return true;
            }
          }
          return true;
        }
        if (state.modal === 'ADMIN') { state.modal = 'NONE'; sound.playPickup(); return true; }
        if (state.bombMode) { state.bombMode = false; state.bombHover = null; return true; }
        return false;
      }

      function startLoadingSequence() {
        if (loadingIntervalTimer) return;
        if (loadingPhaseTimer) { clearTimeout(loadingPhaseTimer); loadingPhaseTimer = null; }
        if (loadingFlashTimer) { clearTimeout(loadingFlashTimer); loadingFlashTimer = null; }
        const staleFlash = document.getElementById('loadingCinematicFlash');
        if (staleFlash) staleFlash.classList.remove('is-active', 'phase-in', 'phase-out');
        setScreen('LOADING');

        // Unlock audio context silently
        try { sound.unlock(); } catch (_) {}

        // Gather ALL game images so nothing downloads or hitches mid-match
        const liveImgs = [];
        const seenSrc = new Set();
        const canonicalSrc = (raw) => {
          if (!raw) return '';
          try { return new URL(raw, window.location.href).href; } catch (_) { return raw; }
        };
        const pushLiveImg = (im) => {
          if (!im) return;
          const srcKey = canonicalSrc(im.currentSrc || im.src || '');
          if (srcKey && seenSrc.has(srcKey)) return;
          if (srcKey) seenSrc.add(srcKey);
          liveImgs.push(im);
        };
        const pushUrl = (url) => {
          if (!url) return;
          const srcKey = canonicalSrc(url);
          if (seenSrc.has(srcKey)) return;
          seenSrc.add(srcKey);
          const im = new Image();
          im.decoding = 'async';
          im.src = url;
          liveImgs.push(im);
        };

        // 1. ALL 9 block styles (54 block WebP assets)
        if (typeof ensureBlockStyleLoaded === 'function') {
          if (typeof BLOCK_STYLES !== 'undefined' && Array.isArray(BLOCK_STYLES)) {
            BLOCK_STYLES.forEach((st) => ensureBlockStyleLoaded(st.id));
          } else {
            ensureBlockStyleLoaded(activeBlockStyle);
          }
        }
        if (typeof blockArtImages !== 'undefined' && blockArtImages && typeof BLOCK_ART_ELEMS !== 'undefined') {
          const styleList = (typeof BLOCK_STYLES !== 'undefined' && Array.isArray(BLOCK_STYLES))
            ? BLOCK_STYLES.map((st) => st.id)
            : [normalizeBlockStyle(activeBlockStyle)];
          styleList.forEach((sid) => {
            BLOCK_ART_ELEMS.forEach((el) => pushLiveImg(blockArtImages.get(`${sid}_${el}`)));
          });
        }

        // 2. HUD emblems & dragon coin
        if (typeof questsScrollImg !== 'undefined') pushLiveImg(questsScrollImg);
        if (typeof rankingEmblemImg !== 'undefined') pushLiveImg(rankingEmblemImg);
        if (typeof dragonCoinImg !== 'undefined') pushLiveImg(dragonCoinImg);
        if (typeof dragonEyeCrestImg !== 'undefined') pushLiveImg(dragonEyeCrestImg);
        if (typeof hudFrameImgs !== 'undefined' && hudFrameImgs) {
          Object.values(hudFrameImgs).forEach(pushLiveImg);
        }
        if (typeof hudElementalArcsImg !== 'undefined') pushLiveImg(hudElementalArcsImg);

        // 3. Hero portraits, perches, all 15 dragon cards, and all 15 flying dragon animation sprites
        if (typeof ensureAllGameplaySpritesStarted === 'function') {
          ensureAllGameplaySpritesStarted().forEach(pushLiveImg);
        }
        [
          './assets/game/costumes/helaine_classic_full.webp?v=1',
          './assets/game/costumes/ban_classic_full.webp?v=1',
          './assets/aistudio/image_576f319d_4b0b92b7.jpg',
          './assets/game/helaine_holding_egg.webp',
          './assets/game/ban_holding_egg.webp',
          './assets/game/costumes/helaine_forest_egg.webp',
          './assets/game/costumes/mod_helaine_egg.webp?v=1',
          './assets/game/costumes/witch_helaine_egg.webp?v=1',
          './assets/game/costumes/chef_ban_egg.webp?v=1',
          './assets/game/costumes/rider_ban_egg.webp?v=1',
          './assets/game/costumes/ban_prince_egg.webp',
          './assets/game/costumes/helaine_forest_full.webp?v=11',
          './assets/game/costumes/mod_helaine_full.webp?v=4',
          './assets/game/costumes/witch_helaine_full.webp?v=4',
          './assets/game/costumes/chef_ban_full.webp?v=3',
          './assets/game/costumes/rider_ban_full.webp?v=2',
          './assets/game/costumes/ban_prince_full.webp?v=5',
          './assets/game/costumes/helaine_forest_card.webp?v=3',
          './assets/game/costumes/ban_prince_card.webp?v=3',
          './assets/game/costumes/helaine_forest_avatar.webp?v=3',
          './assets/game/costumes/mod_helaine_avatar.webp?v=1',
          './assets/game/costumes/mod_helaine_hands_fg.webp?v=1',
          './assets/game/costumes/witch_helaine_avatar.webp?v=1',
          './assets/game/costumes/witch_helaine_hands_fg.webp?v=1',
          './assets/game/costumes/chef_ban_avatar.webp?v=1',
          './assets/game/costumes/chef_ban_hands_fg.webp?v=2',
          './assets/game/costumes/rider_ban_avatar.webp?v=1',
          './assets/game/costumes/rider_ban_hands_fg.webp?v=1',
          './assets/game/costumes/ban_prince_avatar.webp?v=3',
          './assets/game/costumes/ban_prince_hands_fg.webp?v=2',
          './assets/game/loading_splash_hd.webp'
        ].forEach(pushUrl);

        // 4. All 8 badge icons
        [
          'badge_arena_champion.webp?v=2',
          'badge_block_breaker.webp?v=2',
          'badge_combo_sovereign.webp?v=2',
          'badge_dragon_caretaker.webp?v=2',
          'badge_dragon_summoner.webp?v=2',
          'badge_line_master.webp?v=2',
          'badge_loyal_keeper.webp?v=2',
          'badge_score_legend.webp?v=2'
        ].forEach((f) => pushUrl(`./assets/game/badges/${f}`));

        // 5. Reward / shop icons & verbatim 7-day login calendar
        [
          'astral_elixir_vial.webp?v=2',
          'calendar_bg.webp',
          'dragon_feast_steak.webp?v=2',
          'dragon_food_bowl.webp?v=2',
          'dragonheart_elixir.webp',
          'icon_arcane_bomb.webp',
          'icon_arena_ticket.webp',
          'icon_revive_crystal.webp',
          'icon_royal_crown.webp',
          'quest_summon_egg.webp',
          'summon_eggs_pack.webp'
        ].forEach((f) => pushUrl(`./assets/game/rewards/${f}`));
        pushUrl('./assets/aistudio/image_78345340_7023af3c.webp');
        pushUrl('./assets/aistudio/image_cd1a7fe7_e2bb7af0.webp');

        // 6. All 17 arena images, VFX sheets, and VS portraits
        [
          'arena_colosseum_bg.webp',
          'ban_sprite.webp',
          'ban_prince_sprite.webp',
          'chef_ban_sprite.webp',
          'rider_ban_sprite.webp',
          'helaine_sprite.webp',
          'helaine_forest_sprite.webp',
          'mod_helaine_sprite.webp',
          'witch_helaine_sprite.webp',
          'vfx/fire_blast.webp',
          'vfx/lightning_bolt.webp',
          'vfx/tornado_vortex.webp',
          'vfx/tsunami_surge.webp',
          'vs/air_s.webp',
          'vs/air_v.webp',
          'vs/earth_s.webp',
          'vs/earth_v.webp',
          'vs/fire_s.webp',
          'vs/fire_v.webp',
          'vs/lightning_s.webp',
          'vs/lightning_v.webp',
          'vs/water_s.webp',
          'vs/water_v.webp'
        ].forEach((f) => pushUrl(`./assets/game/arena/${f}`));

        // Keep strong references so decoded bitmaps stay warm throughout gameplay
        try { window.__preloadedGameImages = liveImgs; } catch (_) {}

        const waitForImgDecoded = (im) => new Promise((resolve) => {
          let settled = false;
          const done = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          const finalizeDecode = () => {
            if (typeof im.decode === 'function' && im.naturalWidth > 0) {
              im.decode().then(done, done);
            } else {
              done();
            }
          };
          if (im.complete) {
            finalizeDecode();
            return;
          }
          const onLoad = () => {
            im.removeEventListener('load', onLoad);
            im.removeEventListener('error', onErr);
            finalizeDecode();
          };
          const onErr = () => {
            im.removeEventListener('load', onLoad);
            im.removeEventListener('error', onErr);
            done();
          };
          im.addEventListener('load', onLoad, { once: true });
          im.addEventListener('error', onErr, { once: true });
          // Per-asset safety timeout so a single broken image never hangs loading
          setTimeout(done, 4500);
        });

        const AUDIO_ASSET_COUNT = 21; // 6 combo WAVs + 15 dragon roar WAVs
        let doneAssets = 0;
        const totalAssets = liveImgs.length + AUDIO_ASSET_COUNT + 2; // + fonts + hero select voices
        let assetsFinished = false;
        const markOneDone = () => {
          doneAssets = Math.min(totalAssets, doneAssets + 1);
          if (doneAssets >= totalAssets) {
            assetsFinished = true;
          }
        };

        // Hard safety fallback (8.5s) strictly for offline / broken network resilience
        const assetsSafetyTimer = setTimeout(() => { assetsFinished = true; }, 8500);

        liveImgs.forEach((im) => {
          waitForImgDecoded(im).then(markOneDone, markOneDone);
        });

        // Preload all 6 combo WAVs + all 15 dragon roar WAVs with per-file progress tracking
        let audioTicks = 0;
        const onAudioTick = () => {
          if (audioTicks < AUDIO_ASSET_COUNT) {
            audioTicks++;
            markOneDone();
          }
        };
        const audioCapTimer = setTimeout(() => {
          while (audioTicks < AUDIO_ASSET_COUNT) onAudioTick();
        }, 4500);
        try {
          if (typeof sound.preloadCoreAudioWithProgress === 'function') {
            const ap = sound.preloadCoreAudioWithProgress(onAudioTick);
            if (ap && typeof ap.finally === 'function') {
              ap.finally(() => {
                clearTimeout(audioCapTimer);
                while (audioTicks < AUDIO_ASSET_COUNT) onAudioTick();
              });
            }
          } else {
            clearTimeout(audioCapTimer);
            while (audioTicks < AUDIO_ASSET_COUNT) onAudioTick();
          }
        } catch (_) {
          clearTimeout(audioCapTimer);
          while (audioTicks < AUDIO_ASSET_COUNT) onAudioTick();
        }

        // Wait for Cinzel & Plus Jakarta Sans fonts (capped at 2s)
        try {
          if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
            let fontDone = false;
            const finFont = () => { if (!fontDone) { fontDone = true; markOneDone(); } };
            const fontCap = setTimeout(finFont, 2000);
            document.fonts.ready.then(() => { clearTimeout(fontCap); finFont(); }, () => { clearTimeout(fontCap); finFont(); });
          } else {
            markOneDone();
          }
        } catch (_) {
          markOneDone();
        }

        // Preload hero-select voices (capped at 2.5s so slow audio never stalls gameplay)
        try {
          let voiceDone = false;
          const finVoice = () => { if (!voiceDone) { voiceDone = true; markOneDone(); } };
          const voiceCap = setTimeout(finVoice, 2500);
          const vp = sound.preloadHeroSelectVoices(state.lang);
          if (vp && typeof vp.finally === 'function') vp.finally(() => { clearTimeout(voiceCap); finVoice(); });
          else { clearTimeout(voiceCap); finVoice(); }
        } catch (_) {
          markOneDone();
        }

        const progressBarEl = document.getElementById('loadingProgressBar');
        let visualPct = 2;
        if (progressBarEl) progressBarEl.style.width = '2%';
        let finished = false;
        let spritesRebuilt = false;

        const start = performance.now();
        const minMs = 900;
        const hardMaxMs = 9500;
        // Do NOT allow skipping before real assets have finished loading & minimum pacing completes
        const onLoadingSkipTap = () => {
          if (!finished && assetsFinished && performance.now() - start >= minMs) {
            completeLoading();
          }
        };
        if (dom.loadingScreen) {
          dom.loadingScreen.addEventListener('click', onLoadingSkipTap, { passive: true });
        }
        const completeLoading = () => {
          if (finished) return;
          finished = true;
          clearTimeout(assetsSafetyTimer);
          clearTimeout(audioCapTimer);
          if (loadingIntervalTimer) {
            clearInterval(loadingIntervalTimer);
            loadingIntervalTimer = null;
          }

          // Rebuild crisp offscreen sprites & layout BEFORE hiding the loading screen
          try {
            if (!spritesRebuilt) {
              spritesRebuilt = true;
              computeLayout();
              if (typeof rebuildSprites === 'function' && layout.cellSize > 0) rebuildSprites();
            }
          } catch (_) {}

          const loadingScreenEl = dom.loadingScreen;
          const flashEl = document.getElementById('loadingCinematicFlash');

          // Phase 1: Surge camera into the 100% golden clash + launch shockwave bloom
          if (loadingScreenEl) {
            loadingScreenEl.removeEventListener('click', onLoadingSkipTap);
            loadingScreenEl.classList.remove('loading-cinematic-enter');
            loadingScreenEl.classList.add('is-surging');
          }
          if (progressBarEl) progressBarEl.style.width = '100%';
          if (flashEl) {
            flashEl.classList.remove('phase-out');
            flashEl.classList.add('is-active', 'phase-in');
          }
          try { sound.playCinematicBurst(); } catch (_) {}

          // Phase 2: At peak golden light, swap screen seamlessly & melt bloom away
          loadingPhaseTimer = setTimeout(() => {
            loadingPhaseTimer = null;
            try {
              if (loadingScreenEl) loadingScreenEl.classList.remove('is-surging');

              const authUser = window.DragonsAuth && typeof window.DragonsAuth.getUser === 'function'
                ? window.DragonsAuth.getUser()
                : null;
              if (!authUser && !state.introDone) {
                // First-launch onboarding: jump directly to the 8x8 board (no Hero Select / Auth / Block Picker)
                startGuidedIntro();
                setScreen('PLAYING');
              } else if (!authUser && state.introDone && !state.introPostAuthDone) {
                // Guest completed/skipped intro earlier: ask guardian choice once if not confirmed yet
                if (!state.heroConfirmedV6) {
                  openPostIntroHeroSelect();
                } else {
                  setScreen('PLAYING');
                }
              } else if (!authUser && state.introDone && state.introPostAuthDone) {
                if (!state.selectedHero) state.selectedHero = 'helaine';
                setScreen('PLAYING');
              } else if (authUser && !authUser.nickname && state.selectedHero) {
                nickVerifiedValue = '';
                if (dom.nickInput) dom.nickInput.value = '';
                setNickStatus('', '');
                const targetEl = dom.nicknameScreen || document.getElementById('nicknameScreen');
                if (targetEl) targetEl.classList.add('cinematic-reveal');
                setScreen('NICKNAME');
              } else if (authUser && state.selectedHero && state.heroConfirmedV6) {
                setScreen('PLAYING');
              } else {
                state.heroSelectOrigin = 'ONBOARDING';
                state.heroDraftId = state.selectedHero || null;
                if (dom.heroQuoteBox) dom.heroQuoteBox.classList.remove('show');
                if (dom.heroSelectScreen) dom.heroSelectScreen.classList.add('cinematic-reveal');
                setScreen('HERO_SELECT');
              }
            } catch (err) {
              console.error('[LoadingTransition]', err);
              try {
                if (loadingScreenEl) loadingScreenEl.classList.remove('active', 'loading-cinematic-enter', 'is-surging');
                setScreen('PLAYING');
              } catch (_) {
                try { setScreen('TITLE'); } catch (__) {}
              }
            } finally {
              if (loadingScreenEl && state.screen !== 'LOADING') {
                loadingScreenEl.classList.remove('active', 'loading-cinematic-enter', 'is-surging');
              }
              if (flashEl) {
                flashEl.classList.remove('phase-in');
                flashEl.classList.add('phase-out');
                loadingFlashTimer = setTimeout(() => {
                  loadingFlashTimer = null;
                  flashEl.classList.remove('is-active', 'phase-out');
                }, 760);
              }
            }
          }, 360);
        };

        loadingIntervalTimer = setInterval(() => {
          const now = performance.now();
          const elapsed = now - start;
          const realFrac = totalAssets > 0 ? (doneAssets / totalAssets) : 1;
          const targetPct = assetsFinished ? 100 : Math.min(97, 2 + realFrac * 95);
          // Smooth, responsive capped glide toward real loaded progress
          const maxStep = assetsFinished ? 7.5 : 2.8;
          const delta = targetPct - visualPct;
          if (delta > 0) visualPct += Math.min(maxStep, Math.max(0.45, delta * 0.22));
          if (progressBarEl) {
            progressBarEl.style.width = `${Math.min(100, Math.round(visualPct))}%`;
          }
          if (assetsFinished && !spritesRebuilt) {
            spritesRebuilt = true;
            try {
              computeLayout();
              if (typeof rebuildSprites === 'function' && layout.cellSize > 0) rebuildSprites();
            } catch (_) {}
          }
          if ((assetsFinished && elapsed >= minMs && visualPct >= 99.2) || elapsed >= hardMaxMs) {
            completeLoading();
          }
        }, 50);
      }

      // Wire DOM Events
      let titlePlayTransitioning = false;
      let titlePlayTimer = null;
      const triggerTitlePlay = () => {
        if (loadingIntervalTimer) return;
        if (titlePlayTransitioning && titlePlayTimer) return;
        if (titlePlayTransitioning && !titlePlayTimer && state.screen === 'TITLE') {
          titlePlayTransitioning = false;
        }
        if (titlePlayTransitioning) return;
        titlePlayTransitioning = true;
        try { sound.unlock(); } catch (_) {}
        try { sound.playPickup(); } catch (_) {}
        haptic(18);
        if (dom.titleScreen) dom.titleScreen.classList.add('title-leaving');
        titlePlayTimer = setTimeout(() => {
          titlePlayTimer = null;
          titlePlayTransitioning = false;
          try {
            if (dom.loadingScreen) dom.loadingScreen.classList.add('loading-cinematic-enter');
            startLoadingSequence();
          } catch (err) {
            console.error('[TitlePlay]', err);
            if (dom.titleScreen) dom.titleScreen.classList.remove('title-leaving');
            if (dom.loadingScreen) dom.loadingScreen.classList.remove('active', 'loading-cinematic-enter', 'is-surging');
            try { setScreen('PLAYING'); } catch (_) {}
          }
        }, 280);
      };
      if (dom.titlePlayBtn) {
        dom.titlePlayBtn.addEventListener('click', triggerTitlePlay);
      }
      try {
        window.__titlePlayReady = true;
        if (window.__pendingTitlePlay) {
          window.__pendingTitlePlay = false;
          setTimeout(() => {
            if (state.screen === 'TITLE') triggerTitlePlay();
          }, 0);
        }
      } catch (_) {}

      if (dom.privacyOpenBtn) dom.privacyOpenBtn.addEventListener('click', openPrivacyOverlay);
      if (dom.privacyCloseBtn) dom.privacyCloseBtn.addEventListener('click', closePrivacyOverlay);
      if (dom.privacyOverlay) {
        dom.privacyOverlay.addEventListener('click', (e) => {
          if (e.target === dom.privacyOverlay && canBackdropCloseOverlay()) closePrivacyOverlay();
        });
      }

      // Android hardware Back button (Capacitor App plugin) + Keyboard Escape + Browser popstate
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') handleBackAction();
      });
      window.addEventListener('popstate', () => {
        if (handleBackAction()) {
          try { history.pushState({ app: '8x8dragons' }, ''); } catch (_) {}
        }
      });
      try { history.pushState({ app: '8x8dragons' }, ''); } catch (_) {}
      try {
        const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
        if (capApp && typeof capApp.addListener === 'function') {
          capApp.addListener('backButton', () => {
            const handled = handleBackAction();
            if (!handled && state.screen === 'PLAYING') {
              openSettingsOverlay();
            }
          });
        }
      } catch (_) {}

      dom.pickHelaineBtn.addEventListener('click', () => selectHero('helaine'));
      dom.pickBanBtn.addEventListener('click', () => selectHero('ban'));
      dom.heroEnterBtn.addEventListener('click', () => {
        confirmSelectedHero();
      });
      if (dom.heroBackBtn) {
        dom.heroBackBtn.addEventListener('click', () => {
          if (state.heroSelectOrigin === 'POST_INTRO') return;
          sound.playPickup();
          if (state.heroSelectOrigin === 'SETTINGS') {
            state.heroSelectOrigin = 'ONBOARDING';
            setScreen('PLAYING');
          } else {
            try { sound.stopNickVoice(); } catch (_) {}
            setScreen('TITLE');
          }
        });
      }

      // Keyboard navigation on Hero Select (ArrowLeft/Right switches Helaine/Ban, Enter confirms)
      window.addEventListener('keydown', (e) => {
        if (state.screen !== 'HERO_SELECT') return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); selectHero('helaine'); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); selectHero('ban'); }
        else if (e.key === 'Enter' && (state.heroDraftId === 'helaine' || state.heroDraftId === 'ban')) {
          const active = document.activeElement;
          if (!active || active.tagName !== 'BUTTON') {
            e.preventDefault();
            confirmSelectedHero();
          }
        }
      });

      function mapAuthErrorMessage(err) {
        const t = tr();
        const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return t.authErrPopupClosed;
        if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') return t.authErrInvalidCreds;
        if (code === 'auth/email-already-in-use') return t.authErrEmailInUse;
        if (code === 'auth/weak-password') return t.authErrWeakPassword;
        if (code === 'auth/invalid-email') return t.authErrInvalidEmail;
        if (code === 'auth/operation-not-allowed') return t.authErrEmailDisabled;
        if (code === 'auth/too-many-requests') return t.authErrTooMany;
        return t.authErrGeneric;
      }

      let hydratedAuthUid = null;
      async function completePostAuthNavigation(user, origin) {
        const t = tr();
        const authApi = window.DragonsAuth;
        hydratedAuthUid = user.uid;

        // Capture onboarding hero choice + guest snapshot ONLY while signed out
        const wasMandatoryAuth = Boolean(state.introMandatoryAuth);
        const guestSnapshot = (typeof getGuestSave === 'function') ? getGuestSave() : null;
        const onboardingDraftHero = (state.selectedHero === 'ban' || state.selectedHero === 'helaine')
          ? state.selectedHero
          : (guestSnapshot && (guestSnapshot.selectedHero === 'ban' || guestSnapshot.selectedHero === 'helaine') ? guestSnapshot.selectedHero : null);

        // Isolate state strictly for this account, then hydrate its own per-UID local backup first
        let hasLocalSave = false;
        try {
          hasLocalSave = Boolean(localStorage.getItem(`${SAVE_KEY}_${user.uid}`));
        } catch (_) {}
        resetLocalProgressForAccountSwitch();
        state.introMandatoryAuth = false;
        if (hasLocalSave) {
          loadProgress();
        } else if (origin !== 'switch' && onboardingDraftHero) {
          state.selectedHero = onboardingDraftHero;
        }

        let cloud = null;
        let cloudLoadFailed = false;
        try {
          cloud = await authApi.loadCloudSave(user.uid);
        } catch (loadErr) {
          cloudLoadFailed = true;
          console.warn('Could not load cloud save:', loadErr);
        }

        if (cloud) {
          // Existing account: apply cloud save, then non-destructively merge any unsynced guest progress!
          applyCloudSaveToState(cloud);
          let cloudMergedOk = true;
          if (origin !== 'switch' && guestSnapshot && typeof mergeGuestProgressIntoCurrentState === 'function') {
            const merged = mergeGuestProgressIntoCurrentState(guestSnapshot);
            if (merged && typeof authApi.saveCloudSaveNow === 'function') {
              cloudMergedOk = false;
              try {
                cloudMergedOk = Boolean(await authApi.saveCloudSaveNow(user.uid, buildCloudSavePayload()));
              } catch (_) {}
            }
          }
          state.introDone = true;
          state.introPostAuthDone = true;
          state.introGuestMode = false;
          if (typeof restoreMatchOrReset === 'function') restoreMatchOrReset();
          else if (typeof resetGame === 'function') resetGame();
          saveProgress();
          if (origin !== 'switch' && cloudMergedOk && typeof clearGuestSave === 'function') clearGuestSave();
          closeSettingsOverlay();
          if (origin === 'switch') {
            showToast(t.switchedAccountToast, user.nickname || user.email || user.displayName);
          }
          maybeGrantCostumeShardLoginGift(!wasMandatoryAuth && Boolean(user.nickname && state.selectedHero && state.heroConfirmedV6));
          if (authApi && typeof authApi.checkAndQueueWeeklyRewards === 'function') {
            authApi.checkAndQueueWeeklyRewards().catch(() => {});
          }
          if (wasMandatoryAuth) {
            applyLocalization();
            if (state.heroConfirmedV6 && user.nickname) {
              setScreen('PLAYING');
            } else if (state.heroConfirmedV6 && !user.nickname) {
              nickVerifiedValue = '';
              const prefill = state.guestNickname ? String(state.guestNickname).toUpperCase() : '';
              if (dom.nickInput) dom.nickInput.value = prefill;
              setNickStatus('', '');
              state.nickOrigin = 'POST_INTRO';
              setScreen('NICKNAME');
              if (prefill) void evaluateNicknameInput(prefill);
            } else {
              state.heroSelectOrigin = 'POST_INTRO';
              state.heroDraftId = state.selectedHero || onboardingDraftHero || 'helaine';
              setScreen('HERO_SELECT');
            }
            return;
          }
          if (!user.nickname) {
            if (!state.selectedHero) state.selectedHero = 'helaine';
            nickVerifiedValue = '';
            if (dom.nickInput) dom.nickInput.value = '';
            setNickStatus('', '');
            setScreen('NICKNAME');
            return;
          }
          applyLocalization();
          if (state.selectedHero && state.heroConfirmedV6) {
            setScreen('PLAYING');
          } else {
            state.heroSelectOrigin = 'ONBOARDING';
            state.heroDraftId = state.selectedHero || null;
            setScreen('HERO_SELECT');
          }
          return;
        }

        // CRITICAL: Never overwrite Firestore with empty state if loading the cloud save failed!
        if (cloudLoadFailed) {
          if (typeof restoreMatchOrReset === 'function') restoreMatchOrReset();
          else if (typeof resetGame === 'function') resetGame();
          closeSettingsOverlay();
          applyLocalization();
          if (origin === 'switch') {
            showToast(t.switchedAccountToast, user.nickname || user.email || user.displayName);
          }
          if (hasLocalSave) {
            if (!user.nickname) {
              if (!state.selectedHero) state.selectedHero = 'helaine';
              setScreen('NICKNAME');
            } else if (state.selectedHero && state.heroConfirmedV6) {
              setScreen('PLAYING');
            } else {
              state.heroSelectOrigin = 'ONBOARDING';
              state.heroDraftId = state.selectedHero || null;
              setScreen('HERO_SELECT');
            }
          } else {
            state.heroSelectOrigin = 'ONBOARDING';
            state.heroDraftId = state.selectedHero || null;
            setScreen('HERO_SELECT');
          }
          return;
        }

        // Cloud save truly does not exist yet
        if (hasLocalSave) {
          // Non-destructively merge unsynced guest progress when signing in (never on account switch)
          if (origin !== 'switch' && guestSnapshot && typeof mergeGuestProgressIntoCurrentState === 'function') {
            mergeGuestProgressIntoCurrentState(guestSnapshot);
          }
          if (typeof restoreMatchOrReset === 'function') restoreMatchOrReset();
          else if (typeof resetGame === 'function') resetGame();
          saveProgress();
          // Recover this UID's existing local progress back to Firestore; only clear guest backup if cloud write succeeded!
          let localCloudOk = false;
          try {
            localCloudOk = Boolean(await authApi.saveCloudSaveNow(user.uid, buildCloudSavePayload()));
          } catch (saveErr) {
            console.warn('Local-to-cloud recovery save failed:', saveErr);
          }
          if (origin !== 'switch' && localCloudOk && typeof clearGuestSave === 'function') clearGuestSave();
          closeSettingsOverlay();
          applyLocalization();
          if (origin === 'switch') {
            showToast(t.switchedAccountToast, user.nickname || user.email || user.displayName);
          }
          if (!user.nickname) {
            if (!state.selectedHero) state.selectedHero = 'helaine';
            setScreen('NICKNAME');
          } else if (state.selectedHero && state.heroConfirmedV6) {
            setScreen('PLAYING');
          } else {
            state.heroSelectOrigin = 'ONBOARDING';
            state.heroDraftId = state.selectedHero || null;
            setScreen('HERO_SELECT');
          }
          return;
        }

        // Brand-new account with neither cloud nor local save yet:
        // Migrate guest progress (bestScore, gold, selectedHero, introDone, blockStyle) into this new account!
        if (origin === 'switch') {
          if (typeof resetGame === 'function') resetGame();
          closeSettingsOverlay();
          applyLocalization();
          showToast(t.switchedAccountToast, user.email || user.displayName);
          state.heroSelectOrigin = 'ONBOARDING';
          state.heroDraftId = null;
          dom.heroQuoteBox.classList.remove('show');
          setScreen('HERO_SELECT');
          return;
        }
        if (guestSnapshot) {
          if (typeof mergeGuestProgressIntoCurrentState === 'function') {
            mergeGuestProgressIntoCurrentState(guestSnapshot);
          } else {
            state.bestScore = Math.max(state.bestScore, Math.max(0, Math.floor(Number(guestSnapshot.bestScore) || 0)));
            state.gold = Math.max(state.gold, Math.max(0, Math.floor(Number(guestSnapshot.gold) || 0)));
            state.displayGold = state.gold;
          }
          if (typeof restoreMatchOrReset === 'function') restoreMatchOrReset();
          state.introDone = true;
          state.introPostAuthDone = true;
          state.introGuestMode = false;
        }
        if (wasMandatoryAuth) {
          saveProgress();
          let migratedOk = false;
          try {
            migratedOk = Boolean(await authApi.saveCloudSaveNow(user.uid, buildCloudSavePayload()));
          } catch (saveErr) {
            console.warn('Initial migrated cloud save failed:', saveErr);
          }
          if (guestSnapshot && migratedOk && typeof clearGuestSave === 'function') clearGuestSave();
          maybeGrantCostumeShardLoginGift(false);
          applyLocalization();
          if (state.heroConfirmedV6 && user.nickname) {
            setScreen('PLAYING');
          } else if (state.heroConfirmedV6 && !user.nickname) {
            nickVerifiedValue = '';
            const prefill = state.guestNickname ? String(state.guestNickname).toUpperCase() : '';
            if (dom.nickInput) dom.nickInput.value = prefill;
            setNickStatus('', '');
            state.nickOrigin = 'POST_INTRO';
            setScreen('NICKNAME');
            if (prefill) void evaluateNicknameInput(prefill);
          } else {
            state.heroSelectOrigin = 'POST_INTRO';
            state.heroDraftId = state.selectedHero || onboardingDraftHero || 'helaine';
            setScreen('HERO_SELECT');
          }
          return;
        }
        state.heroConfirmedV6 = true;
        saveProgress();
        maybeGrantCostumeShardLoginGift(Boolean(user.nickname));
        if (authApi && typeof authApi.checkAndQueueWeeklyRewards === 'function') {
          authApi.checkAndQueueWeeklyRewards().catch(() => {});
        }
        let initialOk = false;
        try {
          initialOk = Boolean(await authApi.saveCloudSaveNow(user.uid, buildCloudSavePayload()));
        } catch (saveErr) {
          console.warn('Initial cloud save failed:', saveErr);
        }
        if (guestSnapshot && initialOk && typeof clearGuestSave === 'function') clearGuestSave();
        if (!user.nickname) {
          nickVerifiedValue = '';
          if (dom.nickInput) dom.nickInput.value = '';
          setNickStatus('', '');
          setScreen('NICKNAME');
        } else {
          setScreen('PLAYING');
        }
      }

      let authRetryInjected = false;
      function waitForDragonsAuth(timeoutMs = 6000) {
        if (window.DragonsAuth) return Promise.resolve(window.DragonsAuth);
        return new Promise((resolve) => {
          let settled = false;
          const finish = (api) => {
            if (settled) return;
            settled = true;
            window.removeEventListener('dragons-auth-ready', onReady);
            clearTimeout(retryTimer);
            clearTimeout(timer);
            resolve(api || window.DragonsAuth || null);
          };
          const onReady = () => finish(window.DragonsAuth || null);
          window.addEventListener('dragons-auth-ready', onReady, { once: true });
          const retryTimer = setTimeout(() => {
            if (!window.DragonsAuth && !authRetryInjected) {
              authRetryInjected = true;
              const s = document.createElement('script');
              s.type = 'module';
              s.src = `/src/firebaseBridge.ts?retry=${Date.now()}`;
              s.onerror = () => finish(null);
              document.body.appendChild(s);
            }
          }, 1200);
          const timer = setTimeout(() => finish(null), timeoutMs);
        });
      }

      async function runGoogleAuthFlow(origin) {
        if (state.authBusy) return;
        state.authBusy = true;
        setAuthError('');
        syncAuthScreenUI();
        syncSettingsUI();
        try {
          const authApi = await waitForDragonsAuth(6000);
          if (!authApi) {
            setAuthError(state.lang === 'tr'
              ? 'Giriş servisi henüz hazır değil. Sayfayı yenileyip tekrar dene.'
              : 'Sign-in service is not ready yet. Please refresh and try again.');
            return;
          }
          const prevUser = authApi.getUser();
          if (origin === 'switch' && prevUser) {
            try { await authApi.flushCloudSave(buildCloudSavePayload()); } catch (_) {}
          }
          const user = await authApi.signInWithGoogle(true);
          await completePostAuthNavigation(user, origin);
        } catch (err) {
          setAuthError(mapAuthErrorMessage(err));
        } finally {
          state.authBusy = false;
          syncAuthScreenUI();
          syncSettingsUI();
        }
      }

      function formatNickError(reason) {
        const t = tr();
        if (reason === 'empty') return t.nickErrEmpty;
        if (reason === 'chars') return t.nickErrChars;
        if (reason === 'length') return t.nickErrLength;
        if (reason === 'reserved') return t.nickErrReserved;
        if (reason === 'taken') return t.nickErrTaken;
        return t.nickErrChars;
      }

      function validateNicknameLocal(raw) {
        if (!raw || raw.length === 0) return { ok: false, normalized: '', reason: 'empty' };
        const upper = String(raw).toUpperCase();
        if (/[^A-Z0-9]/.test(upper)) return { ok: false, normalized: upper, reason: 'chars' };
        if (upper.length < 3 || upper.length > 9) return { ok: false, normalized: upper, reason: 'length' };
        if (upper === 'BAN' || upper === 'HELAINE') return { ok: false, normalized: upper, reason: 'reserved' };
        return { ok: true, normalized: upper, reason: null };
      }

      async function evaluateNicknameInput(val) {
        const t = tr();
        const authApi = window.DragonsAuth;
        const v = (authApi && typeof authApi.validateNicknameFormat === 'function')
          ? authApi.validateNicknameFormat(val)
          : validateNicknameLocal(val);
        nickVerifiedValue = '';
        if (!v.ok) {
          if (v.reason === 'reserved') {
            // Do NOT show an error while typing BAN or HELAINE — only scold with Air Dragon voice on Confirm!
            setNickStatus('', '');
          } else {
            setNickStatus(val ? formatNickError(v.reason) : '', val ? 'err' : '');
          }
          syncNicknameScreenUI();
          return;
        }
        const curUser = (authApi && typeof authApi.getUser === 'function') ? authApi.getUser() : null;
        if (!authApi || !curUser || typeof authApi.checkNicknameAvailable !== 'function') {
          nickVerifiedValue = v.normalized;
          setNickStatus(t.nickAvailable, 'ok');
          syncNicknameScreenUI();
          return;
        }
        setNickStatus(t.nickChecking, 'checking');
        syncNicknameScreenUI();
        try {
          const res = await authApi.checkNicknameAvailable(v.normalized);
          if ((dom.nickInput ? dom.nickInput.value : '').trim() !== v.normalized) return;
          if (res.available) {
            nickVerifiedValue = v.normalized;
            setNickStatus(t.nickAvailable, 'ok');
          } else {
            nickVerifiedValue = '';
            setNickStatus(formatNickError(res.reason || 'taken'), 'err');
          }
        } catch (_) {
          setNickStatus(t.nickErrSave, 'err');
        }
        syncNicknameScreenUI();
      }

      const NICK_PREFIXES = ['DRAKE', 'PYRO', 'FROST', 'VOLT', 'AETHER', 'STORM', 'NOVA', 'ONYX', 'BLAZE', 'ASTRAL', 'TITAN', 'FLAME', 'IRON', 'SOLAR', 'VOID', 'CRYSTAL', 'SHADOW', 'APEX', 'RUNE', 'MYTH'];
      const NICK_SUFFIXES = ['CLAW', 'WING', 'FANG', 'FURY', 'SOUL', 'BANE', 'KING', 'HERO', 'BORN', 'FIRE', 'STAR', 'BOLT', 'CORE', 'SAGE', 'EDGE', 'LORD'];

      async function generateRandomAvailableNickname() {
        const authApi = window.DragonsAuth;
        if (nickBusy) return;
        nickBusy = true;
        setNickStatus(tr().nickChecking, 'checking');
        syncNicknameScreenUI();
        try {
          const curUser = (authApi && typeof authApi.getUser === 'function') ? authApi.getUser() : null;
          for (let attempt = 0; attempt < 8; attempt++) {
            const p = NICK_PREFIXES[Math.floor(Math.random() * NICK_PREFIXES.length)];
            const s = NICK_SUFFIXES[Math.floor(Math.random() * NICK_SUFFIXES.length)];
            const num = Math.floor(Math.random() * 90 + 10);
            const candidate = ((p.length + s.length <= 9) ? (p + s) : (p + num)).replace(/[^A-Z0-9]/g, '').slice(0, 9);
            const v = (authApi && typeof authApi.validateNicknameFormat === 'function')
              ? authApi.validateNicknameFormat(candidate)
              : validateNicknameLocal(candidate);
            if (!v.ok) continue;
            const res = (authApi && curUser && typeof authApi.checkNicknameAvailable === 'function')
              ? await authApi.checkNicknameAvailable(v.normalized)
              : { available: true };
            if (res.available) {
              if (dom.nickInput) dom.nickInput.value = v.normalized;
              nickVerifiedValue = v.normalized;
              setNickStatus(tr().nickAvailable, 'ok');
              break;
            }
          }
        } catch (_) {
          setNickStatus(tr().nickErrSave, 'err');
        } finally {
          nickBusy = false;
          syncNicknameScreenUI();
        }
      }

      const titleFxState = {
        offX: 0, offY: 0, rw: 864, rh: 1152, scale: 1, fw: 0, fh: 0, dpr: 1,
        rafId: 0, lastTs: 0, t: 0,
        boltTimer: 0, bolts: [],
        waterDrops: [], swordSparks: []
      };

      function titleArtToPx(ax, ay) {
        return {
          x: titleFxState.offX + (ax / 864) * titleFxState.rw,
          y: titleFxState.offY + (ay / 1152) * titleFxState.rh
        };
      }

      function titleBuildBolt(x1, y1, x2, y2, segs, jitter) {
        const pts = [{ x: x1, y: y1 }];
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len;
        const ny = dx / len;
        for (let i = 1; i < segs; i++) {
          const u = i / segs;
          const off = (Math.random() - 0.5) * 2 * jitter * Math.sin(u * Math.PI);
          pts.push({ x: x1 + dx * u + nx * off, y: y1 + dy * u + ny * off });
        }
        pts.push({ x: x2, y: y2 });
        return pts;
      }

      function layoutTitlePlayHotspot() {
        const frame = document.querySelector('#titleScreen .title-frame');
        const img = document.querySelector('#titleScreen .title-art');
        const btn = dom.titlePlayBtn;
        if (!frame || !img || !btn) return;
        const fw = frame.clientWidth;
        const fh = frame.clientHeight;
        if (!fw || !fh) return;
        const natW = img.naturalWidth || 864;
        const natH = img.naturalHeight || 1152;
        const useContain = (fw / fh) > ((natW / natH) + 0.01);
        frame.classList.toggle('fit-contain', useContain);
        const scale = useContain
          ? Math.min(fw / natW, fh / natH)
          : Math.max(fw / natW, fh / natH);
        const rw = natW * scale;
        const rh = natH * scale;
        const offX = (fw - rw) * 0.5;
        const offY = (fh - rh) * 0.5;
        // Exact emerald crystal coordinates measured on 864x1152 title art
        const left = offX + 0.3565 * rw;
        const top = offY + 0.8725 * rh;
        const width = 0.2870 * rw;
        const height = 0.0650 * rh;
        btn.style.left = `${left.toFixed(1)}px`;
        btn.style.top = `${top.toFixed(1)}px`;
        btn.style.width = `${width.toFixed(1)}px`;
        btn.style.height = `${height.toFixed(1)}px`;

        // Sync DPR-aware living FX canvas
        const fxCanvas = document.getElementById('titleFxCanvas');
        const maxDpr = typeof MOBILE_MAX_DPR !== 'undefined' ? MOBILE_MAX_DPR : ((typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) ? 1.5 : 2);
        const dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
        titleFxState.offX = offX;
        titleFxState.offY = offY;
        titleFxState.rw = rw;
        titleFxState.rh = rh;
        titleFxState.scale = scale;
        titleFxState.fw = fw;
        titleFxState.fh = fh;
        titleFxState.dpr = dpr;
        if (fxCanvas) {
          const tw = Math.max(1, Math.round(fw * dpr));
          const th = Math.max(1, Math.round(fh * dpr));
          if (fxCanvas.width !== tw || fxCanvas.height !== th) {
            fxCanvas.width = tw;
            fxCanvas.height = th;
          }
        }
        ensureTitleFxLoop();
      }

      function renderTitleFxFrame(now) {
        titleFxState.rafId = 0;
        const tsEl = dom.titleScreen;
        const fxCanvas = document.getElementById('titleFxCanvas');
        if (!tsEl || !tsEl.classList.contains('active') || !fxCanvas || REDUCED_MOTION || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) {
          if (fxCanvas && (!tsEl || !tsEl.classList.contains('active'))) {
            const c0 = fxCanvas.getContext('2d');
            if (c0) c0.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
          }
          return;
        }
        const elapsedMs = now - (titleFxState.lastTs || 0);
        if (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF && elapsedMs > 0 && elapsedMs < 15.2) {
          titleFxState.rafId = requestAnimationFrame(renderTitleFxFrame);
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - (titleFxState.lastTs || now)) / 1000));
        titleFxState.lastTs = now;
        titleFxState.t += dt;
        const t = titleFxState.t;
        const s = titleFxState.scale;
        const dpr = titleFxState.dpr;

        const ctx = fxCanvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, titleFxState.fw, titleFxState.fh);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        // 1. HELAINE'S WATER STAFF — pulsing sapphire core, swirling liquid water ribbons & rising droplets
        const orb = titleArtToPx(408, 496);
        const orbR = 18.5 * s;
        const orbPulse = 0.78 + 0.22 * Math.sin(t * 3.1);

        // Luminous sapphire/aqua breathing aura on the crystal sphere
        const orbGrad = ctx.createRadialGradient(orb.x, orb.y, orbR * 0.12, orb.x, orb.y, orbR * 2.35);
        orbGrad.addColorStop(0, `rgba(215, 252, 255, ${(0.42 * orbPulse).toFixed(3)})`);
        orbGrad.addColorStop(0.35, `rgba(56, 204, 255, ${(0.34 * orbPulse).toFixed(3)})`);
        orbGrad.addColorStop(0.7, `rgba(14, 128, 255, ${(0.12 * orbPulse).toFixed(3)})`);
        orbGrad.addColorStop(1, 'rgba(14, 128, 255, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orbR * 2.35, 0, Math.PI * 2);
        ctx.fill();

        // Delicate expanding water ripple rings
        for (let ri = 0; ri < 2; ri++) {
          const phase = ((t * 0.48 + ri * 0.5) % 1);
          const rr = orbR * (0.85 + phase * 1.65);
          ctx.globalAlpha = (1 - phase) * (1 - phase) * 0.42;
          ctx.strokeStyle = '#9ef0ff';
          ctx.lineWidth = Math.max(1, (1.8 - phase * 1.1) * s);
          ctx.beginPath();
          ctx.arc(orb.x, orb.y, rr, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Two counter-swirling liquid water ribbons wrapping the orb in 3D tilted ellipses
        for (let w = 0; w < 2; w++) {
          const tilt = w === 0 ? -0.46 : 0.62;
          const dir = w === 0 ? 1 : -1;
          const startAng = t * (w === 0 ? 2.15 : 1.72) * dir + w * 2.3;
          const arcLen = Math.PI * 1.08;
          const rx = orbR * (w === 0 ? 1.62 : 1.44);
          const ry = orbR * (w === 0 ? 0.68 : 0.92);
          const segs = 22;
          for (let i = 0; i < segs; i++) {
            const f0 = i / segs;
            const f1 = (i + 1) / segs;
            const a0 = startAng + f0 * arcLen * dir;
            const a1 = startAng + f1 * arcLen * dir;
            const x0 = Math.cos(a0) * rx, y0 = Math.sin(a0) * ry;
            const x1 = Math.cos(a1) * rx, y1 = Math.sin(a1) * ry;
            const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
            const sx0 = orb.x + x0 * cosT - y0 * sinT;
            const sy0 = orb.y + x0 * sinT + y0 * cosT;
            const sx1 = orb.x + x1 * cosT - y1 * sinT;
            const sy1 = orb.y + x1 * sinT + y1 * cosT;
            const taper = Math.sin(f1 * Math.PI);
            ctx.globalAlpha = taper * 0.72;
            ctx.strokeStyle = f1 > 0.75 ? '#e8fcff' : '#4ad6ff';
            ctx.lineWidth = Math.max(1, (1.0 + f1 * 2.6) * s);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(sx0, sy0);
            ctx.lineTo(sx1, sy1);
            ctx.stroke();
          }
          // Bright water droplet pearl leading each ribbon tip
          const tipA = startAng + arcLen * dir;
          const tx0 = Math.cos(tipA) * rx, ty0 = Math.sin(tipA) * ry;
          const tipX = orb.x + tx0 * Math.cos(tilt) - ty0 * Math.sin(tilt);
          const tipY = orb.y + tx0 * Math.sin(tilt) + ty0 * Math.cos(tilt);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = '#e8fbff';
          ctx.beginPath();
          ctx.arc(tipX, tipY, Math.max(1.4, 2.5 * s), 0, Math.PI * 2);
          ctx.fill();
        }

        // Rising crystal mist droplets floating up from the orb
        if (titleFxState.waterDrops.length < 18 && Math.random() < 0.45) {
          const ang = Math.random() * Math.PI * 2;
          const rad = orbR * (0.45 + Math.random() * 1.15);
          titleFxState.waterDrops.push({
            x: orb.x + Math.cos(ang) * rad,
            y: orb.y + Math.sin(ang) * rad * 0.65,
            vx: (Math.random() - 0.5) * 14 * s,
            vy: (-20 - Math.random() * 28) * s,
            phase: Math.random() * 6.28,
            sz: (1.2 + Math.random() * 2.1) * s,
            life: 0, max: 0.95 + Math.random() * 0.9
          });
        }
        for (let i = titleFxState.waterDrops.length - 1; i >= 0; i--) {
          const d = titleFxState.waterDrops[i];
          d.life += dt;
          if (d.life >= d.max) { titleFxState.waterDrops.splice(i, 1); continue; }
          d.x += (d.vx + Math.sin(t * 4.5 + d.phase) * 10 * s) * dt;
          d.y += d.vy * dt;
          const k = d.life / d.max;
          const a = Math.sin(k * Math.PI);
          ctx.globalAlpha = a * 0.55;
          ctx.fillStyle = '#38d2ff';
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.sz * 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = a * 0.95;
          ctx.fillStyle = '#e8fbff';
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.sz * 0.78, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. BAN'S LIGHTNING SWORD — golden aura, jagged crackling lightning arcs, sweeping glint & tip sparks
        const hilt = titleArtToPx(652, 778);
        const tip = titleArtToPx(720, 872);
        const bdx = tip.x - hilt.x;
        const bdy = tip.y - hilt.y;
        const bLen = Math.max(1, Math.hypot(bdx, bdy));
        const bnx = -bdy / bLen;
        const bny = bdx / bLen;
        const bladePulse = 0.72 + 0.28 * Math.sin(t * 4.6) * Math.sin(t * 1.9 + 0.6);

        // Breathing electric-gold aura hugging the exact blade silhouette
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.24 * bladePulse;
        ctx.strokeStyle = '#ffbf24';
        ctx.lineWidth = Math.max(6, 28 * s);
        ctx.beginPath();
        ctx.moveTo(hilt.x, hilt.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();

        ctx.globalAlpha = 0.34 * bladePulse;
        ctx.strokeStyle = '#fff080';
        ctx.lineWidth = Math.max(3, 12 * s);
        ctx.beginPath();
        ctx.moveTo(hilt.x, hilt.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();

        // Sweeping golden plasma glint racing from crossguard to tip
        const sweepCycle = (t * 0.46) % 1;
        if (sweepCycle < 0.42) {
          const u = sweepCycle / 0.42;
          const easeU = u * u * (3 - 2 * u);
          const gx = hilt.x + bdx * easeU;
          const gy = hilt.y + bdy * easeU;
          const gGrad = ctx.createRadialGradient(gx, gy, 1, gx, gy, 18 * s);
          gGrad.addColorStop(0, `rgba(255, 255, 235, ${(0.88 * Math.sin(u * Math.PI)).toFixed(3)})`);
          gGrad.addColorStop(0.45, `rgba(255, 224, 72, ${(0.55 * Math.sin(u * Math.PI)).toFixed(3)})`);
          gGrad.addColorStop(1, 'rgba(255, 190, 20, 0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = gGrad;
          ctx.beginPath();
          ctx.arc(gx, gy, 18 * s, 0, Math.PI * 2);
          ctx.fill();
          // Sharp 4-point star glint
          const glR = (10 + 6 * Math.sin(u * Math.PI)) * s;
          ctx.globalAlpha = 0.85 * Math.sin(u * Math.PI);
          ctx.fillStyle = '#fffde6';
          ctx.beginPath();
          ctx.moveTo(gx, gy - glR);
          ctx.lineTo(gx + glR * 0.16, gy - glR * 0.16);
          ctx.lineTo(gx + glR, gy);
          ctx.lineTo(gx + glR * 0.16, gy + glR * 0.16);
          ctx.lineTo(gx, gy + glR);
          ctx.lineTo(gx - glR * 0.16, gy + glR * 0.16);
          ctx.lineTo(gx - glR, gy);
          ctx.lineTo(gx - glR * 0.16, gy - glR * 0.16);
          ctx.closePath();
          ctx.fill();
        }

        // Regenerate crackling lightning arcs along the blade
        titleFxState.boltTimer -= dt;
        if (titleFxState.boltTimer <= 0) {
          titleFxState.boltTimer = 0.085 + Math.random() * 0.095;
          titleFxState.bolts = [];
          const count = Math.random() < 0.45 ? 3 : 2;
          for (let bi = 0; bi < count; bi++) {
            const u0 = bi === 0 ? 0.02 : Math.random() * 0.42;
            const u1 = bi === 0 ? 0.98 + Math.random() * 0.06 : Math.min(1.08, u0 + 0.35 + Math.random() * 0.4);
            const side = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 9) * s;
            const x1 = hilt.x + bdx * u0 + bnx * side * 0.5;
            const y1 = hilt.y + bdy * u0 + bny * side * 0.5;
            const x2 = hilt.x + bdx * u1 + bnx * (Math.random() - 0.5) * 16 * s;
            const y2 = hilt.y + bdy * u1 + bny * (Math.random() - 0.5) * 16 * s;
            titleFxState.bolts.push({
              pts: titleBuildBolt(x1, y1, x2, y2, 6 + Math.floor(Math.random() * 3), (7 + Math.random() * 8) * s),
              alpha: 0.72 + Math.random() * 0.28,
              w: (bi === 0 ? 1.7 : 1.15) * s
            });
          }
          // Occasional sharp fork leaping out from the blade edge
          if (Math.random() < 0.58) {
            const uf = 0.3 + Math.random() * 0.6;
            const dirF = Math.random() < 0.5 ? -1 : 1;
            const fx0 = hilt.x + bdx * uf;
            const fy0 = hilt.y + bdy * uf;
            const reach = (18 + Math.random() * 20) * s;
            const fx1 = fx0 + (bnx * dirF + (bdx / bLen) * 0.45) * reach;
            const fy1 = fy0 + (bny * dirF + (bdy / bLen) * 0.45) * reach;
            titleFxState.bolts.push({
              pts: titleBuildBolt(fx0, fy0, fx1, fy1, 4, 6.5 * s),
              alpha: 0.65,
              w: 1.0 * s
            });
          }
        }
        for (const bolt of titleFxState.bolts) {
          const pts = bolt.pts;
          if (pts.length < 2) continue;
          ctx.lineJoin = 'round';
          // Outer electric gold glow
          ctx.globalAlpha = bolt.alpha * 0.55;
          ctx.strokeStyle = '#ffd229';
          ctx.lineWidth = Math.max(2, bolt.w * 3.1);
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
          // Hot white-canary lightning core
          ctx.globalAlpha = bolt.alpha;
          ctx.strokeStyle = '#fffbe0';
          ctx.lineWidth = Math.max(0.9, bolt.w * 0.95);
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }

        // Electric sparks bursting off the blade & glowing tip
        if (titleFxState.swordSparks.length < 18 && Math.random() < 0.6) {
          const us = Math.random() < 0.35 ? 0.96 : 0.1 + Math.random() * 0.88;
          const sx = hilt.x + bdx * us + (Math.random() - 0.5) * 8 * s;
          const sy = hilt.y + bdy * us + (Math.random() - 0.5) * 8 * s;
          const side = Math.random() < 0.5 ? -1 : 1;
          const sp = (26 + Math.random() * 44) * s;
          titleFxState.swordSparks.push({
            x: sx, y: sy,
            vx: (bnx * side * 0.85 + (Math.random() - 0.5) * 0.8) * sp,
            vy: (bny * side * 0.65 - 0.55 + Math.random() * 0.4) * sp,
            life: 0, max: 0.28 + Math.random() * 0.34,
            sz: (1.1 + Math.random() * 1.6) * s
          });
        }
        for (let i = titleFxState.swordSparks.length - 1; i >= 0; i--) {
          const p = titleFxState.swordSparks[i];
          p.life += dt;
          if (p.life >= p.max) { titleFxState.swordSparks.splice(i, 1); continue; }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.94;
          p.vy *= 0.94;
          const a = 1 - p.life / p.max;
          ctx.globalAlpha = a * 0.85;
          ctx.strokeStyle = '#ffdf4d';
          ctx.lineWidth = Math.max(1, p.sz);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.045, p.y - p.vy * 0.045);
          ctx.stroke();
          ctx.globalAlpha = a;
          ctx.fillStyle = '#fffef0';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.sz * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        titleFxState.rafId = requestAnimationFrame(renderTitleFxFrame);
      }

      function ensureTitleFxLoop() {
        if (REDUCED_MOTION) return;
        const tsEl = dom.titleScreen;
        if (!tsEl || !tsEl.classList.contains('active')) return;
        if (!titleFxState.rafId) {
          titleFxState.lastTs = performance.now();
          titleFxState.rafId = requestAnimationFrame(renderTitleFxFrame);
        }
      }

      window.addEventListener('resize', layoutTitlePlayHotspot);
      window.addEventListener('orientationchange', layoutTitlePlayHotspot);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') ensureTitleFxLoop();
      });
      if (window.visualViewport) window.visualViewport.addEventListener('resize', layoutTitlePlayHotspot);
      const titleFrameEl = document.querySelector('#titleScreen .title-frame');
      if (titleFrameEl && typeof ResizeObserver === 'function') {
        new ResizeObserver(layoutTitlePlayHotspot).observe(titleFrameEl);
      }
      const titleArtEl = document.querySelector('#titleScreen .title-art');
      if (titleArtEl) titleArtEl.addEventListener('load', layoutTitlePlayHotspot);
      layoutTitlePlayHotspot();
      requestAnimationFrame(layoutTitlePlayHotspot);

      const titleLangWrap = document.getElementById('titleLangWrap');
      const titleLangBtn = document.getElementById('titleLangBtn');
      if (titleLangBtn && titleLangWrap) {
        titleLangBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !titleLangWrap.classList.contains('open');
          titleLangWrap.classList.toggle('open', willOpen);
          titleLangBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
        document.addEventListener('click', (e) => {
          if (titleLangWrap.classList.contains('open') && !titleLangWrap.contains(e.target)) {
            titleLangWrap.classList.remove('open');
            titleLangBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
      document.querySelectorAll('[data-title-lang]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = btn.getAttribute('data-title-lang');
          if (code && I18N[code]) {
            state.lang = code;
            try { localStorage.setItem('blok8x8_lang_pref', code); } catch (_) {}
            sound.playPickup();
            applyLocalization();
          }
          if (titleLangWrap && titleLangBtn) {
            titleLangWrap.classList.remove('open');
            titleLangBtn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      const heroLangWrap = document.getElementById('heroLangWrap');
      const heroLangBtn = document.getElementById('heroLangBtn');
      if (heroLangBtn && heroLangWrap) {
        heroLangBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !heroLangWrap.classList.contains('open');
          heroLangWrap.classList.toggle('open', willOpen);
          heroLangBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
        document.addEventListener('click', (e) => {
          if (heroLangWrap.classList.contains('open') && !heroLangWrap.contains(e.target)) {
            heroLangWrap.classList.remove('open');
            heroLangBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
      document.querySelectorAll('[data-hero-lang]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = btn.getAttribute('data-hero-lang');
          if (code && I18N[code]) {
            state.lang = code;
            try { localStorage.setItem('blok8x8_lang_pref', code); } catch (_) {}
            sound.playPickup();
            applyLocalization();
            try { sound.preloadHeroSelectVoices(code); } catch (_) {}
            try { sound.preloadDragonVoices(code); } catch (_) {}
            if (state.heroDraftId === 'helaine' || state.heroDraftId === 'ban') {
              const t = tr();
              const qList = state.heroDraftId === 'ban' ? t.heroBanQuotes : t.heroHelaineQuotes;
              const qIdx = Math.max(1, Math.min(3, lastHeroQuoteIdx[state.heroDraftId] || 1));
              if (dom.heroQuoteBox && Array.isArray(qList) && qList[qIdx - 1]) {
                dom.heroQuoteBox.textContent = `"${qList[qIdx - 1]}"`;
              }
            }
          }
          if (heroLangWrap && heroLangBtn) {
            heroLangWrap.classList.remove('open');
            heroLangBtn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      document.querySelectorAll('.auth-lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-auth-lang');
          if (code && I18N[code]) {
            state.lang = code;
            try { localStorage.setItem('blok8x8_lang_pref', code); } catch (_) {}
            sound.playPickup();
            applyLocalization();
          }
        });
      });

      if (dom.authTabSignIn) {
        dom.authTabSignIn.addEventListener('click', () => {
          sound.playPickup();
          state.authMode = 'signin';
          setAuthError('');
          syncAuthScreenUI();
        });
      }
      if (dom.authTabSignUp) {
        dom.authTabSignUp.addEventListener('click', () => {
          sound.playPickup();
          state.authMode = 'signup';
          setAuthError('');
          syncAuthScreenUI();
        });
      }
      if (dom.authEmailForm) {
        dom.authEmailForm.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          try {
            sound.unlock();
            sound.preloadNickVoices(state.selectedHero === 'ban' ? 'ban' : 'helaine', state.lang);
          } catch (_) {}
          if (state.authBusy) return;
          const email = (dom.authEmailInput ? dom.authEmailInput.value : '').trim();
          const password = dom.authPasswordInput ? dom.authPasswordInput.value : '';
          if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setAuthError(tr().authErrInvalidEmail);
            if (dom.authEmailInput) dom.authEmailInput.focus();
            return;
          }
          if (password.length < 6) {
            setAuthError(tr().authErrWeakPassword);
            if (dom.authPasswordInput) dom.authPasswordInput.focus();
            return;
          }
          state.authBusy = true;
          setAuthError('');
          syncAuthScreenUI();
          try {
            const authApi = await waitForDragonsAuth(6000);
            if (!authApi) {
              setAuthError(state.lang === 'tr'
                ? 'Giriş servisi henüz hazır değil. Sayfayı yenileyip tekrar dene.'
                : 'Sign-in service is not ready yet. Please refresh and try again.');
              return;
            }
            if (state.authMode === 'signup') {
              const user = await authApi.signUpWithEmail(email, password);
              await completePostAuthNavigation(user, 'auth');
            } else {
              const user = await authApi.signInWithEmail(email, password);
              await completePostAuthNavigation(user, 'auth');
            }
          } catch (err) {
            setAuthError(mapAuthErrorMessage(err));
          } finally {
            state.authBusy = false;
            syncAuthScreenUI();
            syncSettingsUI();
          }
        });
      }
      if (dom.authPasswordToggleBtn && dom.authPasswordInput) {
        dom.authPasswordToggleBtn.addEventListener('click', () => {
          const isHidden = dom.authPasswordInput.type === 'password';
          dom.authPasswordInput.type = isHidden ? 'text' : 'password';
          dom.authPasswordToggleBtn.classList.toggle('shown', isHidden);
          dom.authPasswordToggleBtn.setAttribute('aria-pressed', String(isHidden));
          dom.authPasswordToggleBtn.setAttribute('aria-label', isHidden ? tr().authHidePassword : tr().authShowPassword);
        });
      }
      if (dom.authForgotBtn) {
        dom.authForgotBtn.addEventListener('click', async () => {
          if (state.authBusy) return;
          const email = (dom.authEmailInput ? dom.authEmailInput.value : '').trim();
          if (!email) {
            setAuthError(tr().authForgotNeedEmail);
            if (dom.authEmailInput) dom.authEmailInput.focus();
            return;
          }
          sound.playPickup();
          state.authBusy = true;
          setAuthError('');
          syncAuthScreenUI();
          try {
            const authApi = await waitForDragonsAuth(6000);
            if (!authApi) {
              setAuthError(state.lang === 'tr'
                ? 'Giriş servisi henüz hazır değil. Sayfayı yenileyip tekrar dene.'
                : 'Sign-in service is not ready yet. Please refresh and try again.');
              return;
            }
            await authApi.sendPasswordReset(email, state.lang);
            setAuthInfo(tr().authForgotSent);
          } catch (err) {
            setAuthError(mapAuthErrorMessage(err));
          } finally {
            state.authBusy = false;
            syncAuthScreenUI();
          }
        });
      }
      if (dom.authGoogleBtn) {
        dom.authGoogleBtn.addEventListener('click', () => {
          try {
            sound.unlock();
            sound.preloadNickVoices(state.selectedHero === 'ban' ? 'ban' : 'helaine', state.lang);
            sound.playPickup();
          } catch (_) {}
          void runGoogleAuthFlow('auth');
        });
      }
      if (dom.authGuestBtn) {
        dom.authGuestBtn.addEventListener('click', () => {
          if (state.authBusy) return;
          sound.unlock();
          sound.playPickup();
          state.introMandatoryAuth = false;
          state.introPostAuthDone = true;
          state.introGuestMode = true;
          if (state.selectedHero !== 'helaine' && state.selectedHero !== 'ban') {
            state.selectedHero = Math.random() < 0.5 ? 'helaine' : 'ban';
          }
          saveProgress();
          if (state.heroConfirmedV6 && state.guestNickname) {
            setScreen('PLAYING');
          } else if (state.heroConfirmedV6 && !state.guestNickname) {
            state.nickOrigin = 'POST_INTRO';
            nickVerifiedValue = '';
            if (dom.nickInput) dom.nickInput.value = '';
            setNickStatus('', '');
            setScreen('NICKNAME');
          } else {
            state.heroSelectOrigin = 'POST_INTRO';
            state.heroDraftId = state.selectedHero;
            setScreen('HERO_SELECT');
          }
        });
      }
      if (dom.introSkipBtn) {
        dom.introSkipBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          skipGuidedIntro();
        });
      }
      if (dom.introSummonBtn) {
        dom.introSummonBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (state.introPhase !== 'SUMMON_PROMPT') return;
          sound.unlock();
          sound.playPickup();
          state.introPhase = 'SUMMON_CINE';
          state.introGiftCine = true;
          syncIntroOverlayUI();
          // Exact free Adult Air Dragon board-clear cinematic (no ads, no gold, zero progression mutation)
          startDragonPowerCinematic(PET_MAP.air_dragon, false, 2, false);
        });
      }
      if (dom.titleSignInBtn) {
        dom.titleSignInBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          sound.unlock();
          sound.playPickup();
          setAuthError('');
          setAuthInfo('');
          state.introMandatoryAuth = false;
          state.authMode = 'signin';
          state.authReturnTo = 'TITLE';
          setScreen('AUTH');
        });
      }
      if (dom.authBackToHeroBtn) {
        dom.authBackToHeroBtn.addEventListener('click', () => {
          if (state.introMandatoryAuth) return;
          sound.playPickup();
          if (state.authReturnTo === 'TITLE') {
            state.authReturnTo = '';
            setScreen('TITLE');
            return;
          }
          state.heroSelectOrigin = 'ONBOARDING';
          state.heroDraftId = state.selectedHero || null;
          setScreen('HERO_SELECT');
        });
      }
      if (dom.nickBackToHeroBtn) {
        dom.nickBackToHeroBtn.addEventListener('click', () => {
          sound.playPickup();
          try { sound.stopNickVoice(); } catch (_) {}
          state.heroSelectOrigin = state.nickOrigin === 'POST_INTRO' ? 'POST_INTRO' : 'ONBOARDING';
          state.heroDraftId = state.selectedHero || null;
          renderHeroSelectCards();
          setScreen('HERO_SELECT');
        });
      }
      if (dom.nickInput) {
        dom.nickInput.addEventListener('input', () => {
          const raw = dom.nickInput.value;
          const upper = raw.toUpperCase();
          if (dom.nickInput.value !== upper) {
            dom.nickInput.value = upper;
          }
          if (nickCheckTimer) clearTimeout(nickCheckTimer);
          nickVerifiedValue = '';
          if (dom.nickCount) dom.nickCount.textContent = `${upper.length}/9`;
          if (/[^A-Z0-9]/.test(upper)) {
            setNickStatus(tr().nickErrChars, 'err');
            syncNicknameScreenUI();
            return;
          }
          syncNicknameScreenUI();
          nickCheckTimer = setTimeout(() => {
            void evaluateNicknameInput(upper);
          }, 320);
        });
        dom.nickInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && dom.nickConfirmBtn && !dom.nickConfirmBtn.disabled) {
            e.preventDefault();
            dom.nickConfirmBtn.click();
          }
        });
      }
      if (dom.nickReplayBtn) {
        dom.nickReplayBtn.addEventListener('click', () => {
          setNickLangMenuOpen(false);
          const hId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
          pickAndPlayNickLine(hId, true);
        });
      }
      if (dom.nickLangBtn) {
        dom.nickLangBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.playPickup();
          const willOpen = dom.nickLangWrap && !dom.nickLangWrap.classList.contains('open');
          setNickLangMenuOpen(willOpen);
        });
      }
      document.querySelectorAll('.nick-lang-option').forEach((opt) => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const code = opt.getAttribute('data-nick-lang');
          setNickLangMenuOpen(false);
          if (!code || !I18N[code] || code === state.lang) return;
          state.lang = code;
          try { localStorage.setItem('blok8x8_lang_pref', code); } catch (_) {}
          sound.playPickup();
          applyLocalization();
          const curVal = dom.nickInput ? dom.nickInput.value.trim().toUpperCase() : '';
          if (dom.nickStatusBox && dom.nickStatusBox.textContent) {
            if (!curVal) {
              setNickStatus('', '');
            } else if (curVal === 'BAN' || curVal === 'HELAINE') {
              setNickStatus(tr().nickErrReserved, 'err');
            } else {
              void evaluateNicknameInput(curVal);
            }
          }
          const hId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
          pickAndPlayNickLine(hId, false);
        });
      });
      document.addEventListener('click', (e) => {
        if (dom.nickLangWrap && dom.nickLangWrap.classList.contains('open') && !dom.nickLangWrap.contains(e.target)) {
          setNickLangMenuOpen(false);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dom.nickLangWrap && dom.nickLangWrap.classList.contains('open')) {
          setNickLangMenuOpen(false);
        }
      });
      if (dom.nickRandomBtn) {
        dom.nickRandomBtn.addEventListener('click', () => {
          sound.playPickup();
          void generateRandomAvailableNickname();
        });
      }
      if (dom.nickConfirmBtn) {
        dom.nickConfirmBtn.addEventListener('click', async () => {
          const authApi = window.DragonsAuth;
          if (nickBusy) return;
          const val = (dom.nickInput ? dom.nickInput.value : '').trim().toUpperCase();
          const v = (authApi && typeof authApi.validateNicknameFormat === 'function')
            ? authApi.validateNicknameFormat(val)
            : validateNicknameLocal(val);
          if (!v.ok) {
            setNickStatus(formatNickError(v.reason), 'err');
            if (v.reason === 'reserved') {
              try { sound.playAirReservedVoice(state.lang); } catch (_) {}
              haptic([40, 30, 60]);
              if (dom.nickInput) {
                dom.nickInput.classList.remove('air-shake');
                void dom.nickInput.offsetWidth;
                dom.nickInput.classList.add('air-shake');
              }
            }
            syncNicknameScreenUI();
            return;
          }
          const curUser = (authApi && typeof authApi.getUser === 'function') ? authApi.getUser() : null;
          if (!curUser || !authApi || typeof authApi.claimNickname !== 'function') {
            // Guest mode: save nickname locally and proceed to block picker / game!
            state.guestNickname = v.normalized;
            state.nickOrigin = '';
            saveProgress();
            syncSettingsUI();
            showToast(v.normalized, HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name);
            sound.playCoin();
            setScreen('PLAYING');
            if (state.introPendingBlockPicker) {
              setTimeout(() => {
                if (state.screen === 'PLAYING' && state.introPendingBlockPicker) {
                  openBlockStylePicker();
                }
              }, 80);
            }
            return;
          }
          nickBusy = true;
          syncNicknameScreenUI();
          try {
            const claimed = await authApi.claimNickname(v.normalized);
            const cur = authApi.getUser();
            if (cur) {
              try {
                await authApi.saveCloudSaveNow(cur.uid, buildCloudSavePayload());
              } catch (_) {}
            }
            state.guestNickname = '';
            state.nickOrigin = '';
            saveProgress();
            syncSettingsUI();
            showToast(claimed, HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name);
            sound.playCoin();
            setScreen('PLAYING');
            if (state.introPendingBlockPicker) {
              setTimeout(() => {
                if (state.screen === 'PLAYING' && state.introPendingBlockPicker) {
                  openBlockStylePicker();
                }
              }, 80);
            }
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            if (msg.includes('NICKNAME_TAKEN')) {
              nickVerifiedValue = '';
              setNickStatus(tr().nickErrTaken, 'err');
            } else if (msg.includes('NICKNAME_ALREADY_SET')) {
              setNickStatus(tr().nickErrAlreadySet, 'err');
            } else {
              setNickStatus(tr().nickErrSave, 'err');
            }
          } finally {
            nickBusy = false;
            syncNicknameScreenUI();
          }
        });
      }
      if (dom.switchAccountBtn) {
        dom.switchAccountBtn.addEventListener('click', () => {
          sound.playPickup();
          void runGoogleAuthFlow('switch');
        });
      }
      if (dom.logoutBtn) {
        dom.logoutBtn.addEventListener('click', async () => {
          const authApi = window.DragonsAuth;
          if (!authApi || state.authBusy) return;
          state.authBusy = true;
          syncSettingsUI();
          try {
            const cur = authApi.getUser();
            if (cur && cur.uid) {
              // Persist latest full progress locally under this user's UID key before signing out
              saveProgress();
              try { await authApi.flushCloudSave(buildCloudSavePayload()); } catch (_) {}
            }
            // Do NOT delete `${SAVE_KEY}_${cur.uid}` on logout — only Account Delete should erase it!
            try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
            hydratedAuthUid = null;
            await authApi.signOutUser();
            resetLocalProgressForAccountSwitch();
            nickVerifiedValue = '';
            if (dom.nickInput) dom.nickInput.value = '';
            setNickStatus('', '');
            setAuthError('');
            setAuthInfo('');
            if (typeof resetGame === 'function') resetGame();
            closeSettingsOverlay();
            applyLocalization();
            state.introMandatoryAuth = false;
            state.authReturnTo = '';
            state.heroSelectOrigin = 'ONBOARDING';
            state.heroDraftId = null;
            if (dom.heroQuoteBox) dom.heroQuoteBox.classList.remove('show');
            showToast(tr().loggedOutToast, '');
            // Log out returns directly to the start (TITLE) screen where Sign In is readily available
            setScreen('TITLE');
          } finally {
            state.authBusy = false;
            syncSettingsUI();
            syncAuthScreenUI();
          }
        });
      }

      // Delete Account Modal + Simple Math Captcha
      let delCaptchaA = 2;
      let delCaptchaB = 2;
      let delBusy = false;

      function generateDeleteCaptcha() {
        delCaptchaA = Math.floor(Math.random() * 9) + 1;
        delCaptchaB = Math.floor(Math.random() * 9) + 1;
        if (dom.delCaptchaExpr) dom.delCaptchaExpr.textContent = `${delCaptchaA} + ${delCaptchaB} = ?`;
        if (dom.delCaptchaInput) dom.delCaptchaInput.value = '';
        if (dom.delErrorText) dom.delErrorText.textContent = '';
        if (dom.delConfirmBtn) dom.delConfirmBtn.disabled = true;
      }

      function syncDeleteConfirmState() {
        if (!dom.delConfirmBtn || !dom.delCaptchaInput) return;
        const val = dom.delCaptchaInput.value.trim();
        const ans = delCaptchaA + delCaptchaB;
        dom.delConfirmBtn.disabled = delBusy || val === '' || Number(val) !== ans;
        dom.delConfirmBtn.textContent = delBusy ? tr().delDeleting : tr().delConfirmBtn;
      }

      function openDeleteAccountOverlay() {
        const authApi = window.DragonsAuth;
        if (!authApi || !authApi.getUser()) return;
        sound.playPickup();
        markOverlayOpened();
        generateDeleteCaptcha();
        state.modal = 'DELETE_ACCOUNT';
        if (dom.deleteAccountOverlay) dom.deleteAccountOverlay.classList.add('active');
        setTimeout(() => {
          try { if (dom.delCaptchaInput) dom.delCaptchaInput.focus(); } catch (_) {}
        }, 60);
      }

      function closeDeleteAccountOverlay() {
        if (delBusy) return;
        if (dom.deleteAccountOverlay) dom.deleteAccountOverlay.classList.remove('active');
        if (state.modal === 'DELETE_ACCOUNT') {
          state.modal = dom.settingsOverlay && dom.settingsOverlay.classList.contains('active') ? 'SETTINGS' : 'NONE';
        }
      }

      if (dom.deleteAccountBtn) {
        dom.deleteAccountBtn.addEventListener('click', openDeleteAccountOverlay);
      }
      if (dom.delCloseBtn) dom.delCloseBtn.addEventListener('click', closeDeleteAccountOverlay);
      if (dom.delCancelBtn) dom.delCancelBtn.addEventListener('click', closeDeleteAccountOverlay);
      if (dom.deleteAccountOverlay) {
        dom.deleteAccountOverlay.addEventListener('click', (e) => {
          if (e.target === dom.deleteAccountOverlay && canBackdropCloseOverlay()) closeDeleteAccountOverlay();
        });
      }

      function openRestartConfirmOverlay() {
        if (!dom.restartConfirmOverlay) {
          sound.playPickup();
          resetGame();
          return;
        }
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        state.modal = 'RESTART_CONFIRM';
        state.bombMode = false;
        const t = tr();
        if (dom.restartConfirmTitle) dom.restartConfirmTitle.textContent = t.restartConfirmTitle;
        if (dom.restartConfirmBody) dom.restartConfirmBody.textContent = t.restartConfirmBody;
        if (dom.restartConfirmNoBtn) dom.restartConfirmNoBtn.textContent = t.restartNo;
        if (dom.restartConfirmYesBtn) dom.restartConfirmYesBtn.textContent = t.restartYes;
        dom.restartConfirmOverlay.classList.add('active');
      }

      function closeRestartConfirmOverlay() {
        if (dom.restartConfirmOverlay) dom.restartConfirmOverlay.classList.remove('active');
        if (state.modal === 'RESTART_CONFIRM') state.modal = 'NONE';
      }

      if (dom.restartConfirmCloseBtn) {
        dom.restartConfirmCloseBtn.addEventListener('click', () => {
          sound.playPickup();
          closeRestartConfirmOverlay();
        });
      }
      if (dom.restartConfirmNoBtn) {
        dom.restartConfirmNoBtn.addEventListener('click', () => {
          sound.playPickup();
          closeRestartConfirmOverlay();
        });
      }
      if (dom.restartConfirmYesBtn) {
        dom.restartConfirmYesBtn.addEventListener('click', () => {
          sound.playPickup();
          closeRestartConfirmOverlay();
          resetGame();
        });
      }
      if (dom.restartConfirmOverlay) {
        dom.restartConfirmOverlay.addEventListener('click', (e) => {
          if (e.target === dom.restartConfirmOverlay && canBackdropCloseOverlay()) {
            sound.playPickup();
            closeRestartConfirmOverlay();
          }
        });
      }

      const BAG_TOTAL_SLOTS = 12;
      let bagSelectedItemId = '';
      const BAG_I18N = {
        tr: {
          title: 'ÇANTA',
          qty: (n) => `x${n}`,
          empty: 'Çantanda henüz eşya bulunmuyor.',
          items: {
            costume_shard:{ name: 'Kostüm Parçası', desc: 'Destansı ya da Efsanevi Kostüm alabilmek için gerekli parça' },
            heart_elixir: { name: 'Ejderha Yüreği İksiri', desc: 'Seçili kahraman ya da ejderhana +1.500 EXP kazandıran nadir iksir.' },
            elixir:       { name: 'Astral İksir', desc: 'Seçili ejderhana +650 EXP kazandıran mistik iksir.' },
            steak:        { name: 'Leviathan Kuyruğu', desc: 'Seçili ejderhana +260 EXP kazandıran yemek.' },
            berry:        { name: 'Kabuk Güveci', desc: 'Seçili ejderhana +100 EXP kazandıran yemek.' },
            summon:       { name: 'Ejderha Çağrı Bileti', desc: 'Ejderha çağrısı yapmanı sağlar. 8x8 Blockta kullanılır.' },
            ticket:       { name: 'Arena Bileti', desc: '4v4 Ejderha Arenasında düelloya girmek için kullanılır.' },
            revive:       { name: 'Diriliş Kristali', desc: 'Oyun bittiğinde tahtaya kaldığın yerden devam etmeni sağlar.' },
            bomb:         { name: 'Büyü Bombası', desc: 'Oyun tahtasındaki blok alanını temizlemek için kullanılır.' },
            refresh:      { name: 'Yenileme Hakkı', desc: 'Mevcut blok tepsisini yeni parçalarla ücretsiz değiştirir.' }
          }
        },
        en: {
          title: 'BAG',
          qty: (n) => `x${n}`,
          empty: 'Your bag is currently empty.',
          items: {
            costume_shard:{ name: 'Costume Shard', desc: 'Required shard to craft an Epic or Legendary Costume.' },
            heart_elixir: { name: 'Dragonheart Elixir', desc: 'Rare elixir granting +1,500 EXP to the selected hero or dragon.' },
            elixir:       { name: 'Astral Elixir', desc: 'Mystic elixir granting +650 EXP to the selected dragon.' },
            steak:        { name: 'Leviathan Tail', desc: 'Meal granting +260 EXP to the selected dragon.' },
            berry:        { name: 'Shell Stew', desc: 'Meal granting +100 EXP to the selected dragon.' },
            summon:       { name: 'Dragon Summon Ticket', desc: 'Lets you summon a dragon. Used in 8x8 Block.' },
            ticket:       { name: 'Arena Ticket', desc: 'Required to enter a 4v4 Dragon Arena duel.' },
            revive:       { name: 'Revive Crystal', desc: 'Lets you continue your board run after a game over.' },
            bomb:         { name: 'Arcane Bomb', desc: 'Clears a cluster of blocks on the puzzle board.' },
            refresh:      { name: 'Refresh Charge', desc: 'Free swap for the current tray of puzzle blocks.' }
          }
        },
        de: {
          title: 'TASCHE',
          qty: (n) => `x${n}`,
          empty: 'Deine Tasche ist derzeit leer.',
          items: {
            costume_shard:{ name: 'Kostümsplitter', desc: 'Benötigtes Fragment für ein episches oder legendäres Kostüm.' },
            heart_elixir: { name: 'Drachenherz-Elixier', desc: 'Seltenes Elixier: +1.500 EXP für deinen ausgewählten Helden oder Drachen.' },
            elixir:       { name: 'Astral-Elixier', desc: 'Mystisches Elixier: +650 EXP für deinen ausgewählten Drachen.' },
            steak:        { name: 'Leviathanschwanz', desc: 'Mahlzeit: +260 EXP für deinen ausgewählten Drachen.' },
            berry:        { name: 'Panzereintopf', desc: 'Mahlzeit: +100 EXP für deinen ausgewählten Drachen.' },
            summon:       { name: 'Drachenruf-Ticket', desc: 'Ermöglicht eine Drachenbeschwörung. Wird in 8x8 Block verwendet.' },
            ticket:       { name: 'Arena-Ticket', desc: 'Wird für ein 4v4-Duell in der Drachenarena benötigt.' },
            revive:       { name: 'Wiederbelebungs-Kristall', desc: 'Setzt dein Spiel nach einem Game Over fort.' },
            bomb:         { name: 'Arkane Bombe', desc: 'Entfernt eine Blockgruppe vom Spielfeld.' },
            refresh:      { name: 'Tausch-Aufladung', desc: 'Ersetzt deine aktuellen Blöcke kostenlos.' }
          }
        },
        fr: {
          title: 'SAC',
          qty: (n) => `x${n}`,
          empty: 'Ton sac est actuellement vide.',
          items: {
            costume_shard:{ name: 'Fragment de Costume', desc: 'Fragment nécessaire pour obtenir un Costume Épique ou Légendaire.' },
            heart_elixir: { name: 'Élixir Cœur-de-Dragon', desc: 'Élixir rare donnant +1 500 EXP au héros ou dragon sélectionné.' },
            elixir:       { name: 'Élixir Astral', desc: 'Élixir mystique donnant +650 EXP au dragon sélectionné.' },
            steak:        { name: 'Queue de Léviathan', desc: 'Repas donnant +260 EXP au dragon sélectionné.' },
            berry:        { name: 'Ragoût d’Écaille', desc: 'Repas donnant +100 EXP au dragon sélectionné.' },
            summon:       { name: 'Ticket d’Invocation', desc: 'Permet d’invoquer un dragon. Utilisé dans 8x8 Block.' },
            ticket:       { name: 'Ticket d’Arène', desc: 'Permet de disputer un duel 4v4 en Arène des Dragons.' },
            revive:       { name: 'Cristal de Résurrection', desc: 'Permet de continuer la partie après une défaite.' },
            bomb:         { name: 'Bombe Arcanique', desc: 'Détruit une zone de blocs sur le plateau.' },
            refresh:      { name: 'Charge de Relance', desc: 'Remplace gratuitement les blocs actuels.' }
          }
        }
      };

      function getBagLocale() {
        const raw = (state && state.lang ? state.lang : 'tr').toLowerCase().slice(0, 2);
        return BAG_I18N[raw] || BAG_I18N.en;
      }

      const BAG_REFRESH_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5" stroke="#8de8ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 3.5v5h-5" stroke="#8de8ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

      function collectBagItems() {
        const foods = (state && state.foods) || {};
        const defs = [
          { id: 'costume_shard', count: Math.max(0, Math.floor(Number(state && state.costumeShards) || 0)), img: REWARD_ART.costume_shard },
          { id: 'heart_elixir', count: Math.max(0, Math.floor(Number(foods.heart_elixir) || 0)), img: REWARD_ART.heart_elixir },
          { id: 'elixir',       count: Math.max(0, Math.floor(Number(foods.elixir) || 0)),       img: REWARD_ART.elixir },
          { id: 'steak',        count: Math.max(0, Math.floor(Number(foods.steak) || 0)),        img: REWARD_ART.steak },
          { id: 'berry',        count: Math.max(0, Math.floor(Number(foods.berry) || 0)),        img: REWARD_ART.berry },
          { id: 'summon',       count: Math.max(0, Math.floor(Number(state && state.freeSummons) || 0)),   img: REWARD_ART.summon },
          { id: 'ticket',       count: Math.max(0, Math.floor(Number(state && state.pvpTickets) || 0)),    img: REWARD_ART.ticket },
          { id: 'revive',       count: Math.max(0, Math.floor(Number(state && state.freeRevives) || 0)),   img: REWARD_ART.revive },
          { id: 'bomb',         count: Math.max(0, Math.floor(Number(state && state.freeBombs) || 0)),     img: REWARD_ART.bomb },
          { id: 'refresh',      count: Math.max(0, Math.floor(Number(state && state.freeRefreshes) || 0)), svg: BAG_REFRESH_ICON_SVG }
        ];
        return defs.filter((it) => it.count > 0);
      }

      function renderBagInfo(item, bt) {
        if (!dom.bagInfoPanel) return;
        if (!item) {
          dom.bagInfoPanel.innerHTML = `<div class="bag-empty-note">${bt.empty}</div>`;
          return;
        }
        const meta = (bt.items && bt.items[item.id]) || { name: item.id, desc: '' };
        const iconHtml = item.img
          ? `<img src="${item.img}" alt="" referrerpolicy="no-referrer" />`
          : (item.svg || '');
        const craftReady = item.id === 'costume_shard' && item.count >= COSTUME_SHARD_CRAFT_COST;
        const craftCtaHtml = item.id === 'costume_shard'
          ? `<button id="bagCraftShardBtn" type="button" class="bag-craft-btn${craftReady ? ' is-ready' : ''}"${craftReady ? '' : ' disabled'}>BİRLEŞTİR (${item.count}/${COSTUME_SHARD_CRAFT_COST})</button>`
          : '';
        dom.bagInfoPanel.innerHTML = `
          <div class="bag-info-icon">${iconHtml}</div>
          <div class="bag-info-body">
            <div class="bag-info-head">
              <div class="bag-info-name">${meta.name}</div>
              <div class="bag-info-qty">${bt.qty(item.count)}</div>
            </div>
            <div class="bag-info-desc">${meta.desc}</div>
            ${craftCtaHtml}
          </div>
        `;
        const craftBtn = document.getElementById('bagCraftShardBtn');
        if (craftBtn && craftReady) {
          craftBtn.addEventListener('click', () => {
            openCostumeCraftModal();
          });
        }
      }

      function renderBagModal() {
        const bt = getBagLocale();
        if (dom.bagTitle) dom.bagTitle.textContent = bt.title;
        if (!dom.bagGrid) return;
        const items = collectBagItems();
        if (!items.length) {
          bagSelectedItemId = '';
        } else if (!items.some((it) => it.id === bagSelectedItemId)) {
          bagSelectedItemId = items[0].id;
        }
        const selectedItem = items.find((it) => it.id === bagSelectedItemId) || null;

        let html = '';
        for (let i = 0; i < BAG_TOTAL_SLOTS; i++) {
          const item = items[i];
          if (item) {
            const isSel = item.id === bagSelectedItemId;
            const iconHtml = item.img
              ? `<img class="bag-slot-img" src="${item.img}" alt="" referrerpolicy="no-referrer" />`
              : `<span class="bag-slot-svg">${item.svg || ''}</span>`;
            const meta = (bt.items && bt.items[item.id]) || { name: item.id };
            html += `<button type="button" class="bag-slot is-filled${isSel ? ' is-selected' : ''}" data-bag-id="${item.id}" aria-label="${meta.name} ${bt.qty(item.count)}" aria-pressed="${isSel ? 'true' : 'false'}">${iconHtml}<span class="bag-qty">${bt.qty(item.count)}</span></button>`;
          } else {
            html += `<div class="bag-slot is-empty" aria-hidden="true"></div>`;
          }
        }
        dom.bagGrid.innerHTML = html;
        renderBagInfo(selectedItem, bt);

        dom.bagGrid.querySelectorAll('[data-bag-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-bag-id');
            const picked = items.find((it) => it.id === id);
            if (!picked) return;
            bagSelectedItemId = picked.id;
            sound.playPickup();
            dom.bagGrid.querySelectorAll('[data-bag-id]').forEach((el) => {
              const sel = el.getAttribute('data-bag-id') === bagSelectedItemId;
              el.classList.toggle('is-selected', sel);
              el.setAttribute('aria-pressed', sel ? 'true' : 'false');
            });
            renderBagInfo(picked, bt);
          });
        });
      }

      function openBagOverlay() {
        if (!dom.bagOverlay) return;
        sound.unlock();
        sound.playPickup();
        markOverlayOpened();
        state.modal = 'BAG';
        state.bombMode = false;
        const items = collectBagItems();
        bagSelectedItemId = items.length ? items[0].id : '';
        renderBagModal();
        dom.bagOverlay.classList.add('active');
      }

      function closeBagOverlay() {
        if (dom.bagOverlay) dom.bagOverlay.classList.remove('active');
        if (state.modal === 'BAG') state.modal = 'NONE';
        sound.playPickup();
      }

      if (dom.bagCloseBtn) {
        dom.bagCloseBtn.addEventListener('click', closeBagOverlay);
      }
      if (dom.bagOverlay) {
        dom.bagOverlay.addEventListener('click', (e) => {
          if (e.target === dom.bagOverlay && canBackdropCloseOverlay()) {
            closeBagOverlay();
          }
        });
      }
      if (dom.delCaptchaRefreshBtn) {
        dom.delCaptchaRefreshBtn.addEventListener('click', () => {
          sound.playPickup();
          generateDeleteCaptcha();
        });
      }
      if (dom.delCaptchaInput) {
        dom.delCaptchaInput.addEventListener('input', () => {
          dom.delCaptchaInput.value = dom.delCaptchaInput.value.replace(/[^0-9]/g, '');
          if (dom.delErrorText) dom.delErrorText.textContent = '';
          syncDeleteConfirmState();
        });
        dom.delCaptchaInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && dom.delConfirmBtn && !dom.delConfirmBtn.disabled) {
            e.preventDefault();
            dom.delConfirmBtn.click();
          }
        });
      }
      if (dom.delConfirmBtn) {
        dom.delConfirmBtn.addEventListener('click', async () => {
          const authApi = window.DragonsAuth;
          if (!authApi || delBusy) return;
          const val = (dom.delCaptchaInput ? dom.delCaptchaInput.value : '').trim();
          if (val === '' || Number(val) !== delCaptchaA + delCaptchaB) {
            if (dom.delErrorText) dom.delErrorText.textContent = tr().delWrongCaptcha;
            return;
          }
          delBusy = true;
          syncDeleteConfirmState();
          syncSettingsUI();
          try {
            const cur = authApi.getUser();
            const uidToClear = cur ? cur.uid : '';
            await authApi.deleteAccountAndData();
            if (uidToClear) {
              try { localStorage.removeItem(`${SAVE_KEY}_${uidToClear}`); } catch (_) {}
            }
            try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
            resetLocalProgressForAccountSwitch();
            nickVerifiedValue = '';
            if (dom.nickInput) dom.nickInput.value = '';
            setNickStatus('', '');
            setAuthError('');
            setAuthInfo('');
            if (typeof resetGame === 'function') resetGame();
            delBusy = false;
            closeDeleteAccountOverlay();
            closeSettingsOverlay();
            applyLocalization();
            state.heroSelectOrigin = 'ONBOARDING';
            state.heroDraftId = null;
            if (dom.heroQuoteBox) dom.heroQuoteBox.classList.remove('show');
            showToast(tr().delSuccessToast, '');
            renderHeroSelectCards();
            setScreen('HERO_SELECT');
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            if (dom.delErrorText) {
              dom.delErrorText.textContent = msg.includes('REQUIRES_RECENT_LOGIN')
                ? tr().delRequiresRecentLogin
                : tr().delErrorGeneric;
            }
          } finally {
            delBusy = false;
            syncDeleteConfirmState();
            syncSettingsUI();
            syncAuthScreenUI();
          }
        });
      }

      // Sync UI whenever Firebase auth state finishes initializing
      function bindAuthListener() {
        const authApi = window.DragonsAuth;
        if (!authApi || typeof authApi.onAuthChange !== 'function') return false;
        authApi.onAuthChange(async (user) => {
          syncSettingsUI();
          syncAuthScreenUI();
          if (user && state.screen === 'TITLE' && hydratedAuthUid !== user.uid) {
            hydratedAuthUid = user.uid;
            // Hydrate per-UID local backup first (preserves items, badges, quests, stats, promo codes, streak)
            let hasLocalSave = false;
            try {
              hasLocalSave = Boolean(
                localStorage.getItem(`${SAVE_KEY}_${user.uid}`) ||
                localStorage.getItem(`${SAVE_KEY}_${user.uid}_bak`)
              );
            } catch (_) {}
            resetLocalProgressForAccountSwitch();
            if (hasLocalSave) {
              loadProgress();
            }
            try {
              const cloud = await authApi.loadCloudSave(user.uid);
              if (authApi.getUser()?.uid !== user.uid) return;
              if (cloud) {
                applyCloudSaveToState(cloud);
                applyLocalization();
              } else if (hasLocalSave) {
                applyLocalization();
              }
              maybeGrantCostumeShardLoginGift(false);
            } catch (_) {
              if (hasLocalSave) applyLocalization();
            }
          } else if (!user) {
            hydratedAuthUid = null;
          }
        });
        return true;
      }
      if (!bindAuthListener()) {
        window.addEventListener('dragons-auth-ready', bindAuthListener, { once: true });
      }

      dom.albumCloseBtn.addEventListener('click', closeAlbumOverlay);
      if (dom.tabDragonsBtn) dom.tabDragonsBtn.addEventListener('click', () => { sound.playPickup(); setSanctumTab('dragons'); });
      if (dom.tabTeamBtn) dom.tabTeamBtn.addEventListener('click', () => { sound.playPickup(); setSanctumTab('team'); });
      if (dom.heroCloseBtn) dom.heroCloseBtn.addEventListener('click', closeHeroOverlay);
      if (dom.heroOverlay) dom.heroOverlay.addEventListener('click', (e) => {
        if (e.target === dom.heroOverlay && canBackdropCloseOverlay()) closeHeroOverlay();
      });
      dom.albumOverlay.addEventListener('click', (e) => {
        if (e.target === dom.albumOverlay && canBackdropCloseOverlay()) closeAlbumOverlay();
      });

      dom.settingsCloseBtn.addEventListener('click', closeSettingsOverlay);
      dom.settingsOverlay.addEventListener('click', (e) => {
        if (dom.settingsStyleWrap && !dom.settingsStyleWrap.contains(e.target)) {
          setSettingsStyleMenuOpen(false);
        }
        if (e.target === dom.settingsOverlay && canBackdropCloseOverlay()) closeSettingsOverlay();
      });
      if (dom.settingsStyleBtn) {
        dom.settingsStyleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.unlock();
          sound.playPickup();
          const willOpen = !dom.settingsStyleWrap.classList.contains('open');
          setSettingsStyleMenuOpen(willOpen);
        });
      }
      if (dom.bspConfirmBtn) {
        dom.bspConfirmBtn.addEventListener('click', confirmBlockStylePicker);
      }
      syncBlockStyleUI();

      dom.promoCloseBtn.addEventListener('click', closePromoOverlay);
      dom.promoOverlay.addEventListener('click', (e) => {
        if (e.target === dom.promoOverlay && canBackdropCloseOverlay()) closePromoOverlay();
      });
      dom.promoRedeemBtn.addEventListener('click', redeemPromoCode);
      dom.promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') redeemPromoCode();
      });

      dom.shopCloseBtn.addEventListener('click', closeShopOverlay);
      dom.shopOverlay.addEventListener('click', (e) => {
        if (e.target === dom.shopOverlay && canBackdropCloseOverlay()) closeShopOverlay();
      });
      if (dom.shopPromoBtn) {
        dom.shopPromoBtn.addEventListener('click', () => {
          openPromoOverlay(true);
        });
      }
      if (dom.shopAdminBtn) {
        dom.shopAdminBtn.addEventListener('click', () => {
          if (!state.adminUnlocked) return;
          stopShopCooldownTimer();
          dom.shopOverlay.classList.remove('active');
          shopOpenedFromGameOver = false;
          state.modal = 'ADMIN';
          state.bombMode = false;
          sound.playPickup();
        });
      }

      if (dom.questsCloseBtn) dom.questsCloseBtn.addEventListener('click', closeQuestsOverlay);
      if (dom.questsOverlay) {
        dom.questsOverlay.addEventListener('click', (e) => {
          if (e.target === dom.questsOverlay && canBackdropCloseOverlay()) closeQuestsOverlay();
        });
      }
      if (dom.badgesCloseBtn) dom.badgesCloseBtn.addEventListener('click', closeBadgesOverlay);
      if (dom.badgesOverlay) {
        dom.badgesOverlay.addEventListener('click', (e) => {
          if (e.target === dom.badgesOverlay && canBackdropCloseOverlay()) closeBadgesOverlay();
        });
      }
      if (dom.notificationsCloseBtn) dom.notificationsCloseBtn.addEventListener('click', closeNotificationsOverlay);
      if (dom.notifClearBtn) {
        dom.notifClearBtn.addEventListener('click', () => {
          if (typeof clearNotifications === 'function') clearNotifications();
          sound.playPickup();
          renderNotificationsOverlay();
        });
      }
      if (dom.notificationsOverlay) {
        dom.notificationsOverlay.addEventListener('click', (e) => {
          if (e.target === dom.notificationsOverlay && canBackdropCloseOverlay()) closeNotificationsOverlay();
        });
      }
      if (dom.shardGiftClaimBtn) dom.shardGiftClaimBtn.addEventListener('click', closeCostumeShardGiftOverlay);
      if (dom.costumeShardGiftOverlay) {
        dom.costumeShardGiftOverlay.addEventListener('click', (e) => {
          if (e.target === dom.costumeShardGiftOverlay) closeCostumeShardGiftOverlay();
        });
      }
      if (dom.costumeCraftCloseBtn) dom.costumeCraftCloseBtn.addEventListener('click', closeCostumeCraftModal);
      if (dom.costumeCraftConfirmBtn) dom.costumeCraftConfirmBtn.addEventListener('click', confirmCostumeCraft);
      if (dom.costumeCraftOverlay) {
        dom.costumeCraftOverlay.addEventListener('click', (e) => {
          if (e.target === dom.costumeCraftOverlay && canBackdropCloseOverlay()) closeCostumeCraftModal();
        });
      }
      if (dom.rankCloseBtn) dom.rankCloseBtn.addEventListener('click', closeRankingOverlay);
      if (dom.rankingOverlay) {
        dom.rankingOverlay.addEventListener('click', (e) => {
          if (e.target === dom.rankingOverlay && canBackdropCloseOverlay()) closeRankingOverlay();
        });
      }
      if (dom.rankTabScoreBtn) {
        dom.rankTabScoreBtn.addEventListener('click', () => {
          if (_rankingTab === 'score') return;
          _rankingTab = 'score';
          sound.playPickup();
          renderRankingOverlay();
        });
      }
      if (dom.rankTabArenaBtn) {
        dom.rankTabArenaBtn.addEventListener('click', () => {
          if (_rankingTab === 'arena') return;
          _rankingTab = 'arena';
          sound.playPickup();
          renderRankingOverlay();
        });
      }
      if (dom.qTabDailyBtn) {
        dom.qTabDailyBtn.addEventListener('click', () => {
          state.questsTab = 'DAILY';
          sound.playPickup();
          renderQuestsOverlay();
        });
      }
      if (dom.qTabSeasonBtn) {
        dom.qTabSeasonBtn.addEventListener('click', () => {
          state.questsTab = 'SEASON';
          sound.playPickup();
          renderQuestsOverlay();
        });
      }

      dom.changeHeroBtn.addEventListener('click', () => {
        // Open Character Select in inspection mode showing both heroes' full live stats & levels!
        // Gold is ONLY deducted when confirming a switch to a different hero.
        closeSettingsOverlay();
        state.heroSelectOrigin = 'SETTINGS';
        state.heroDraftId = state.selectedHero || 'helaine';
        dom.heroQuoteBox.classList.remove('show');
        renderHeroSelectCards();
        setScreen('HERO_SELECT');
      });

      dom.watchAdGoldBtn.addEventListener('click', () => {
        startRewardedGoldAd();
      });

      document.querySelectorAll('.lang-btn:not(.hud-frame-btn)').forEach((btn) => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-lang');
          if (I18N[code]) {
            state.lang = code;
            saveProgress();
            applyLocalization();
            try { sound.preloadDragonVoices(code); } catch (_) {}
            sound.playPickup();
          }
        });
      });

      dom.toggleMusicBtn.addEventListener('click', () => {
        sound.musicMuted = !sound.musicMuted;
        saveProgress();
        syncSettingsUI();
        sound.playPickup();
      });

      dom.toggleSfxBtn.addEventListener('click', () => {
        sound.muted = !sound.muted;
        saveProgress();
        syncSettingsUI();
        if (!sound.muted) sound.playPickup();
      });

      dom.toggleVibBtn.addEventListener('click', () => {
        state.vibrationEnabled = !state.vibrationEnabled;
        saveProgress();
        syncSettingsUI();
        haptic(20);
        sound.playPickup();
      });

