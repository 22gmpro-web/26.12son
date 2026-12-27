      let lastTime = performance.now();
      let loopErrorCount = 0;
      let rafId = 0;
      let loopPaused = (typeof document !== 'undefined' && document.visibilityState === 'hidden');

      function forceCanvasRepaint() {
        try {
          if (typeof computeLayout === 'function') computeLayout();
          if (typeof render === 'function') render();
        } catch (err) {
          console.error('[ResumeRepaint]', err);
        }
      }

      function pauseGameLoop() {
        loopPaused = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        try {
          if (typeof state !== 'undefined') state.drag = null;
        } catch (_) {}
      }

      function resumeGameLoop() {
        if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
        const wasPaused = loopPaused;
        loopPaused = false;
        lastTime = performance.now();
        if (wasPaused) {
          try {
            // Clear any stuck transition veil/flash if WebView paused mid-transition
            const flashEl = document.getElementById('loadingCinematicFlash');
            if (flashEl && state.screen !== 'LOADING') {
              flashEl.classList.remove('is-active', 'phase-in', 'phase-out');
            }
            const titleEl = document.getElementById('titleScreen');
            if (titleEl && state.screen === 'TITLE') {
              titleEl.classList.remove('title-leaving');
            }
          } catch (_) {}
          forceCanvasRepaint();
          setTimeout(() => {
            if (!loopPaused) forceCanvasRepaint();
          }, 120);
        }
        if (!rafId) {
          rafId = requestAnimationFrame(loop);
        }
      }

      function loop(now) {
        rafId = 0;
        if (loopPaused || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) {
          loopPaused = true;
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        try {
          if (state.hitStopTimer > 0) {
            state.hitStopTimer = Math.max(0, state.hitStopTimer - dt);
          } else {
            update(dt);
          }
          render();
          loopErrorCount = 0;
        } catch (err) {
          loopErrorCount++;
          if (loopErrorCount <= 3) {
            console.error('[GameLoop]', err);
          }
        } finally {
          if (!loopPaused) {
            rafId = requestAnimationFrame(loop);
          }
        }
      }

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') pauseGameLoop();
        else resumeGameLoop();
      });
      window.addEventListener('pagehide', pauseGameLoop);
      window.addEventListener('freeze', pauseGameLoop);
      window.addEventListener('pageshow', (e) => {
        if (e && e.persisted) forceCanvasRepaint();
        resumeGameLoop();
      });
      window.addEventListener('focus', resumeGameLoop);
      document.addEventListener('resume', resumeGameLoop);

      if (!loopPaused) {
        rafId = requestAnimationFrame(loop);
      }

