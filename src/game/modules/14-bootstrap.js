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
      // Enable true edge-to-edge immersive StatusBar inside Capacitor Android APK if plugin is installed
      try {
        const capStatusBar = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
        if (capStatusBar) {
          if (typeof capStatusBar.setOverlaysWebView === 'function') capStatusBar.setOverlaysWebView({ overlay: true });
          if (typeof capStatusBar.hide === 'function') capStatusBar.hide();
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

