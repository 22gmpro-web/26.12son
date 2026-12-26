
      let lastTime = performance.now();
      function loop(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        if (state.hitStopTimer > 0) {
          state.hitStopTimer = Math.max(0, state.hitStopTimer - dt);
        } else {
          update(dt);
        }
        render();
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
