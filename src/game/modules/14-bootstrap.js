      // =========================================================================
      // 13. BOOTSTRAP
      // =========================================================================
      loadProgress();
      applyLocalization();
      initAmbientMotes();
      computeLayout();
      if (typeof restoreMatchOrReset === 'function') restoreMatchOrReset();
      else resetGame();
      setScreen('TITLE');
      // Enable true edge-to-edge immersive StatusBar & reliable appStateChange lifecycle inside Capacitor Android APK
      try {
        const capStatusBar = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
        if (capStatusBar) {
          if (typeof capStatusBar.setOverlaysWebView === 'function') capStatusBar.setOverlaysWebView({ overlay: true });
          if (typeof capStatusBar.hide === 'function') capStatusBar.hide();
        }
        const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
        if (capApp && typeof capApp.addListener === 'function') {
          capApp.addListener('appStateChange', (ev) => {
            const active = Boolean(ev && ev.isActive);
            try { sound.setBackgroundPaused(!active); } catch (_) {}
            if (!active) {
              try {
                if (typeof flushScheduledSave === 'function') flushScheduledSave();
                if (typeof saveProgress === 'function') saveProgress();
              } catch (_) {}
              try {
                if (typeof pauseGameLoop === 'function') pauseGameLoop();
              } catch (_) {}
            } else {
              try {
                if (typeof resumeGameLoop === 'function') resumeGameLoop();
                computeLayout();
                setTimeout(computeLayout, 180);
              } catch (_) {}
            }
          });
        }
      } catch (_) {}

      const scheduleLayoutRefresh = () => {
        computeLayout();
        setTimeout(computeLayout, 180);
      };
      window.addEventListener('resize', scheduleLayoutRefresh);
      window.addEventListener('orientationchange', scheduleLayoutRefresh);
      if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
        window.visualViewport.addEventListener('resize', computeLayout);
      }
      setTimeout(computeLayout, 220);


