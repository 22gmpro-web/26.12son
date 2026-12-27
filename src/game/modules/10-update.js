      // =========================================================================
      // 9. UPDATE LOOP
      // =========================================================================
      function update(dt) {
        state.time += dt;
        state.displayScore += (state.score - state.displayScore) * Math.min(1, dt * 11);
        if (Math.abs(state.score - state.displayScore) < 0.5) state.displayScore = state.score;
        state.displayGold += (state.gold - state.displayGold) * Math.min(1, dt * 12);
        if (Math.abs(state.gold - state.displayGold) < 0.5) state.displayGold = state.gold;

        state.eggDisplayCharge += (state.eggCharge - state.eggDisplayCharge) * Math.min(1, dt * 8);
        state.eggFlash = Math.max(0, state.eggFlash - dt * 2.6);
        state.eggPulse = Math.max(0, state.eggPulse - dt * 3.2);
        state.goldBump = Math.max(0, state.goldBump - dt * 3.5);
        state.boardFlash = Math.max(0, state.boardFlash - dt * 2.5);
        state.auraBurst = Math.max(0, state.auraBurst - dt * 1.9);
        if (state.dragonBarFlash) {
          for (const pid of Object.keys(state.dragonBarFlash)) {
            const nextV = Math.max(0, state.dragonBarFlash[pid] - dt * 3.1);
            if (nextV <= 0.001) delete state.dragonBarFlash[pid];
            else state.dragonBarFlash[pid] = nextV;
          }
        }
        if (state.dragonBarGain) {
          for (const pid of Object.keys(state.dragonBarGain)) {
            const gObj = state.dragonBarGain[pid];
            gObj.timer -= dt;
            if (gObj.timer <= 0) delete state.dragonBarGain[pid];
          }
        }

        if (state.toast) {
          state.toast.t += dt;
          if (state.toast.t >= state.toast.dur) state.toast = null;
        }
        if (state.comboBanner) {
          state.comboBanner.t += dt;
          if (state.comboBanner.t >= state.comboBanner.dur) state.comboBanner = null;
        }

        // First-launch guided onboarding timers & post-Game-Over mandatory auth gate
        if (state.introPhase === 'TRAP_WAIT' && state.introTrapTimer > 0) {
          state.introTrapTimer = Math.max(0, state.introTrapTimer - dt);
          if (state.introTrapTimer === 0) {
            beginIntroTrapPhase();
          }
          state.idleTime = 0;
        } else if (state.introPhase === 'TRAP' && state.introTrapPromptDelay > 0) {
          state.introTrapPromptDelay = Math.max(0, state.introTrapPromptDelay - dt);
          if (state.introTrapPromptDelay === 0 && !hasAnyValidMove()) {
            openIntroSummonPrompt();
          }
          state.idleTime = 0;
        } else if (state.modal === 'GAME_OVER' && state.firstGameOverAuthTimer > 0) {
          state.firstGameOverAuthTimer = Math.max(0, state.firstGameOverAuthTimer - dt);
          if (state.firstGameOverAuthTimer === 0 && !state.firstGameOverAuthShown && !hasActiveAuthUser() && !state.introPostAuthDone) {
            state.firstGameOverAuthShown = true;
            if (typeof window.openMandatoryPostGameOverAuth === 'function') {
              window.openMandatoryPostGameOverAuth();
            }
          }
        }

        // Smart idle hint + first-run interactive ghost hand
        if (state.gameOverDelay > 0) {
          if (state.modal === 'NONE' && !state.dragonCine && !state.hatchAnim) {
            state.gameOverDelay = Math.max(0, state.gameOverDelay - dt);
            if (state.gameOverDelay === 0) {
              if (state.introPhase !== 'NONE') {
                if (state.introPhase === 'TRAP' && !hasAnyValidMove()) openIntroSummonPrompt();
              } else if (!hasAnyValidMove()) {
                state.modal = 'GAME_OVER';
                trackQuestAndAchievements('games', 1);
                startGameOverAnim();
                if (state.introDone && !state.introPostAuthDone && !hasActiveAuthUser() && !state.firstGameOverAuthShown) {
                  state.firstGameOverAuthTimer = 1.85;
                }
                saveProgress();
                sound.playGameOver();
                haptic([35, 30, 50]);
                triggerShake(6, 0.35);
              }
            }
          }
          state.idleTime = 0;
        } else if (state.modal === 'GAME_OVER') {
          if (!state.goAnim) startGameOverAnim();
          const ga = state.goAnim;
          if (ga && !ga.done) {
            ga.elapsed = Math.min(ga.totalDur, ga.elapsed + dt);
            if (ga.runGold > 0 && ga.goldDur > 0 && !REDUCED_MOTION) {
              const gu = Math.max(0, Math.min(1, (ga.elapsed - ga.goldStart) / ga.goldDur));
              const ge = 1 - Math.pow(1 - gu, 2);
              const gInt = Math.round(ga.runGold * ge);
              if (gInt > ga.lastGoldInt && ga.elapsed <= ga.goldStart + ga.goldDur + 0.02) {
                ga.lastGoldInt = gInt;
                sound.playGoldTick(gu);
              }
            }
            if (!REDUCED_MOTION && ga.perDragon > 0 && Array.isArray(ga.entries)) {
              for (let i = 0; i < ga.entries.length; i++) {
                const en = ga.entries[i];
                if (!en.leveledUp || ga.leveledPlayed[en.pid]) continue;
                const t0 = ga.expStart + i * ga.perDragon;
                const u = Math.max(0, Math.min(1, (ga.elapsed - t0) / Math.max(0.01, ga.perDragon)));
                const e = 1 - Math.pow(1 - u, 3);
                const curTotal = en.startTotal + (en.endTotal - en.startTotal) * e;
                const curDec = expTotalToLevelAndExp(curTotal);
                if (curDec.level > en.startLv) {
                  ga.leveledPlayed[en.pid] = true;
                  sound.playCoinSoft();
                }
              }
            }
            if (ga.elapsed >= ga.totalDur) {
              stopGameOverAnim();
            }
          }
          state.idleTime = 0;
        } else if (state.goAnim && !state.goAnim.done) {
          stopGameOverAnim();
        }
        if (state.introPhase === 'GUIDED') {
          const curMove = getCurrentIntroMove();
          if (curMove && (!state.hintMove || state.hintMove.r !== curMove.r || state.hintMove.c !== curMove.c)) {
            state.hintMove = { slotIndex: 1, r: curMove.r, c: curMove.c };
          }
          state.idleTime = 0;
        } else if (state.introPhase === 'NONE' && state.modal === 'NONE' && !state.drag && !state.hatchAnim && !state.dragonCine && !state.bombMode) {
          state.idleTime += dt;
          const threshold = state.tutorialDone ? 5.2 : 0.6;
          if (state.idleTime >= threshold && !state.hintMove) {
            state.hintMove = computeBestMove();
          }
        } else {
          state.idleTime = 0;
        }

        if (state.shakeTime > 0) {
          state.shakeTime = Math.max(0, state.shakeTime - dt);
          if (state.shakeTime === 0) state.shakePower = 0;
        }

        // Egg crack & hatch sequence update
        if (state.hatchAnim) {
          state.hatchAnim.t += dt;
          const u = state.hatchAnim.t / state.hatchAnim.dur;
          if (u >= 0.35 && state.hatchAnim.lastCrack < 1) {
            state.hatchAnim.lastCrack = 1;
            sound.playCrack(2);
            triggerShake(6, 0.22);
          }
          if (u >= 0.68 && state.hatchAnim.lastCrack < 2) {
            state.hatchAnim.lastCrack = 2;
            sound.playCrack(3);
            triggerShake(8, 0.25);
          }
          if (u >= 1) {
            finishEggHatch();
          }
        }

        for (const m of state.ambientMotes) {
          m.y -= m.speedY * dt;
          if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
        }

        // Outer elemental VFX particles (strictly ambient outer flanks, 60fps light math)
        if (!REDUCED_MOTION) {
          const boost = 1 + state.auraBurst * 1.4;
          const activeElemId = state.dragonCine ? state.dragonCine.pet.id : (state.lastDragonId || 'astral');
          for (const fx of state.elementalFx) {
            if (activeElemId === 'air_dragon') {
              fx.x += fx.speed * 1.65 * boost * dt;
              fx.y += fx.speed * 0.38 * dt;
              if (fx.x > 1.08) { fx.x = -0.08; fx.y = Math.random() * 0.92; }
              if (fx.y > 1.06) { fx.y = -0.06; }
            } else if (activeElemId === 'earth_dragon') {
              fx.y -= fx.speed * 0.35 * boost * dt;
              fx.x += Math.sin(state.time * 1.4 + fx.sway) * 0.012 * dt;
              fx.rot += fx.spin * dt;
              if (fx.y < -0.05) { fx.y = 1.04; fx.x = Math.random(); }
            } else {
              // Water bubbles, fire embers, lightning motes, astral stardust drift upward
              const sp = activeElemId === 'fire_dragon' ? 1.55 : activeElemId === 'water_dragon' ? 0.72 : 0.45;
              fx.y -= fx.speed * sp * boost * dt;
              if (fx.y < -0.05) { fx.y = 1.04; fx.band = Math.random(); fx.x = Math.random(); }
            }
          }

          // Lightning outer margin crackling arcs
          if (activeElemId === 'lightning_dragon') {
            state.outerArcTimer -= dt * boost;
            if (state.outerArcTimer <= 0) {
              state.outerArcTimer = 0.55 + Math.random() * 1.15;
              const side = Math.random() < 0.5 ? 'left' : 'right';
              const bx = side === 'left'
                ? Math.max(8, layout.boardX * 0.46)
                : Math.min(layout.w - 8, layout.boardX + layout.boardW + (layout.w - (layout.boardX + layout.boardW)) * 0.54);
              const sy = layout.boardY + Math.random() * (layout.boardW * 0.55);
              const segs = [];
              const count = 6;
              let cx = bx, cy = sy;
              segs.push({ x: cx, y: cy });
              for (let i = 1; i <= count; i++) {
                cx += (Math.random() - 0.5) * 20;
                cy += 22 + Math.random() * 26;
                segs.push({ x: cx, y: cy });
              }
              state.outerArcs.push({ segs, t: 0, dur: 0.22 + Math.random() * 0.14 });
            }
          }
          for (let i = state.outerArcs.length - 1; i >= 0; i--) {
            state.outerArcs[i].t += dt;
            if (state.outerArcs[i].t >= state.outerArcs[i].dur) state.outerArcs.splice(i, 1);
          }
        }

        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.cellBounce[r][c] > 0) state.cellBounce[r][c] = Math.max(0, state.cellBounce[r][c] - dt * 6.2);
          }
        }

        for (const p of state.tray) {
          if (p && p.spawnAnim < 1) p.spawnAnim = Math.min(1, p.spawnAnim + dt * 5.2);
          if (p && p.rotAnim < 1) p.rotAnim = Math.min(1, p.rotAnim + dt * 6.5);
        }

        if (state.drag) {
          // 1:1 crisp follow while preserving smooth pickup scale & lift pop
          state.drag.lx = state.drag.targetX;
          state.drag.ly = state.drag.targetY;
          state.drag.scale += (1.03 - state.drag.scale) * Math.min(1, dt * 28);
          state.drag.lift = Math.min(1, (state.drag.lift || 0) + dt * 12);
        }
        if (state.returning) {
          state.returning.t += dt * 9.2;
          if (state.returning.t >= 1) state.returning = null;
        }

        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          p.t += dt;
          if (p.t >= p.dur) { state.particles.splice(i, 1); continue; }
          p.vy += 680 * dt;
          p.vx *= Math.pow(0.28, dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vRot * dt;
        }

        // Bezier orbs flying up to charge Egg / Pet Bar
        for (let i = state.orbs.length - 1; i >= 0; i--) {
          const o = state.orbs[i];
          o.t += dt;
          if (o.t < 0) continue;
          const u = Math.min(1, o.t / o.dur);
          const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          const inv = 1 - e;
          const x = inv * inv * o.sx + 2 * inv * e * o.cx + e * e * o.ex;
          const y = inv * inv * o.sy + 2 * inv * e * o.cy + e * e * o.ey;
          o.trail.push({ x, y });
          if (o.trail.length > 9) o.trail.shift();

          if (u >= 1) {
            state.orbs.splice(i, 1);
            if (o.target === 'dragon' && o.petId) {
              if (o.visualOnly) {
                const bRect = layout.dragonBars && layout.dragonBars[o.petId];
                const hitX = bRect ? bRect.gx : o.ex;
                const hitY = bRect ? bRect.gy : o.ey;
                if (!state.dragonBarFlash) state.dragonBarFlash = {};
                state.dragonBarFlash[o.petId] = 1.0;
                if (state.dragonBarGain && state.dragonBarGain[o.petId]) {
                  state.dragonBarGain[o.petId].timer = Math.max(state.dragonBarGain[o.petId].timer, 0.92);
                }
                spawnParticlesAt(hitX, hitY, [o.color, '#FFFFFF'], 4, 24);
                sound.playOrbHit(Math.max(1, state.combo || 1));
              } else if (!state.unlockedPets || !state.unlockedPets[o.petId]) {
                // Locked dragons never gain or accumulate EXP
              } else if (isDragonMaxLevel(o.petId)) {
                const gainHeroExp = Math.max(0, (Number(o.exp) || 1) / 5);
                if (gainHeroExp > 0) {
                  state.eggPulse = Math.min(0.85, state.eggPulse + 0.10);
                  spawnParticlesAt(layout.eggX, Math.max(layout.headerH + 18, layout.eggY - 26), ['#FFE88A', '#FFFFFF'], 3, 20);
                  awardHeroExp(gainHeroExp, false);
                }
              } else {
                const bRect = layout.dragonBars && layout.dragonBars[o.petId];
                const hitX = bRect ? bRect.gx : o.ex;
                const hitY = bRect ? bRect.gy : o.ey;
                if (!state.dragonBarFlash) state.dragonBarFlash = {};
                state.dragonBarFlash[o.petId] = 1.0;
                const gainExp = Math.max(1, Number(o.exp) || 1);
                state.runDragonExp = (Number(state.runDragonExp) || 0) + gainExp;
                if (!state.runDragonExpById || typeof state.runDragonExpById !== 'object') state.runDragonExpById = {};
                state.runDragonExpById[o.petId] = (Number(state.runDragonExpById[o.petId]) || 0) + gainExp;
                if (!state.dragonBarGain) state.dragonBarGain = {};
                const prevGain = state.dragonBarGain[o.petId];
                state.dragonBarGain[o.petId] = {
                  amount: (prevGain && prevGain.timer > 0 ? prevGain.amount : 0) + gainExp,
                  timer: 0.92
                };
                spawnParticlesAt(hitX, hitY, [o.color, '#FFFFFF'], 3, 22);
                awardDragonExp(o.petId, gainExp, false);
              }
            } else if (o.target === 'hero') {
              if (o.visualOnly) {
                state.eggPulse = Math.min(0.85, state.eggPulse + 0.16);
                spawnParticlesAt(o.ex, o.ey, [o.color || '#FFE88A', '#FFFFFF'], 4, 24);
              } else {
                const gainHeroExp = Math.max(0, Number(o.exp) || 0);
                if (gainHeroExp > 0) {
                  state.eggPulse = Math.min(0.85, state.eggPulse + 0.16);
                  spawnParticlesAt(o.ex, o.ey, [o.color || '#FFE88A', '#FFFFFF'], 4, 24);
                  awardHeroExp(gainHeroExp, false);
                }
              }
            } else {
              state.eggFlash = Math.min(1, state.eggFlash + 0.32);
              state.eggPulse = Math.min(0.85, state.eggPulse + 0.28);
              sound.playOrbHit(state.combo || 1);
              spawnParticlesAt(layout.eggX, layout.eggY, [o.color, '#FFFFFF'], 4, 20);

              if (!state.dragonCine) {
                state.eggCharge += 1;
                if (state.eggCharge >= state.eggMaxCharge && !state.hatchAnim) {
                  state.eggCharge -= state.eggMaxCharge;
                  startEggHatchSequence();
                }
                scheduleSaveProgress();
              }
            }
          }
        }

        // Step active full-board dragon cinematic
        updateDragonCinematic(dt);

        // Air dragon swirling torn-off gem blocks
        for (let i = state.vortexBlocks.length - 1; i >= 0; i--) {
          const vb = state.vortexBlocks[i];
          vb.t += dt;
          vb.angle += (5.5 + vb.t * 4.5) * dt;
          vb.radius += 75 * dt;
          vb.yOffset -= 130 * dt;
          vb.rot += vb.spin * dt;
          if (vb.t >= vb.dur) state.vortexBlocks.splice(i, 1);
        }

        // Fading elemental scorch/frost/crack marks on cleared tiles
        for (let i = state.scorchedCells.length - 1; i >= 0; i--) {
          state.scorchedCells[i].alpha -= dt * 0.95;
          if (state.scorchedCells[i].alpha <= 0) state.scorchedCells.splice(i, 1);
        }

        for (let i = state.beams.length - 1; i >= 0; i--) {
          state.beams[i].t += dt;
          if (state.beams[i].t >= state.beams[i].dur) state.beams.splice(i, 1);
        }
        for (let i = state.shockwaves.length - 1; i >= 0; i--) {
          state.shockwaves[i].t += dt;
          if (state.shockwaves[i].t >= state.shockwaves[i].dur) state.shockwaves.splice(i, 1);
        }
        for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
          state.floatingTexts[i].t += dt;
          if (state.floatingTexts[i].t >= state.floatingTexts[i].dur) state.floatingTexts.splice(i, 1);
        }
      }

