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

      const LOOP_MIN_FRAME_MS = (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) ? 15.2 : 0;
      const LOOP_OPAQUE_MODALS = new Set([
        'RANKING', 'ARENA', 'SETTINGS', 'SHOP', 'BAG', 'ALBUM', 'QUESTS',
        'BADGES', 'HERO', 'BLOCK_PICKER', 'COSTUME_CRAFT', 'COSTUME_GIFT',
        'PRIVACY', 'PROMO', 'DELETE_ACCOUNT', 'ADMIN'
      ]);
      let loopWasOccluded = false;

      function isMainCanvasOccluded() {
        try {
          if (typeof state === 'undefined' || !state) return false;
          if (state.screen && state.screen !== 'PLAYING') return true;
          if (state.modal && LOOP_OPAQUE_MODALS.has(state.modal)) return true;
        } catch (_) {}
        return false;
      }

      function loop(now) {
        rafId = 0;
        if (loopPaused || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) {
          loopPaused = true;
          return;
        }
        const elapsedMs = now - lastTime;
        if (LOOP_MIN_FRAME_MS > 0 && elapsedMs < LOOP_MIN_FRAME_MS) {
          if (!loopPaused) rafId = requestAnimationFrame(loop);
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, elapsedMs / 1000));
        lastTime = now;
        try {
          const occluded = isMainCanvasOccluded();
          if (occluded) {
            loopWasOccluded = true;
          } else {
            if (state.hitStopTimer > 0) {
              state.hitStopTimer = Math.max(0, state.hitStopTimer - dt);
            } else {
              update(dt);
            }
            if (loopWasOccluded) {
              loopWasOccluded = false;
            }
            render();
          }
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

