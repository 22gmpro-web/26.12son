      // =========================================================================
      // 6. JOKER POWERS (Bomb 3x3, Refresh Dock, 200 G Mystery Dragon Power)
      // =========================================================================
      function activatePower(id) {
        if (state.modal !== 'NONE' || state.dragonCine || state.hatchAnim) return;

        if (id === 'bomb') {
          if (state.bombMode) {
            state.bombMode = false;
            state.bombHover = null;
            sound.playPickup();
            return;
          }
          if (state.freeBombs <= 0 && !state.unlimitedGold && state.gold < POWER_COSTS.bomb) {
            sound.playInvalid();
            addFloatingText(tr().notEnoughGold, layout.w / 2, layout.powerY - 22, '#FF7D93', 17, '');
            return;
          }
          state.bombMode = true;
          sound.playPickup();
          return;
        }

        if (id === 'refresh') {
          if (state.freeRefreshes > 0) {
            state.freeRefreshes -= 1;
            saveProgress();
          } else if (!spendGold(POWER_COSTS.refresh)) {
            sound.playInvalid();
            addFloatingText(tr().notEnoughGold, layout.w / 2, layout.powerY - 22, '#FF7D93', 17, '');
            return;
          }
          state.bombMode = false;
          trackQuestAndAchievements('refresh', 1);
          refillTray(true);
          layout.slots.forEach((slot) => spawnParticlesAt(slot.cx, slot.cy, ['#9CEEFF', '#FFFFFF', '#FFE066'], 10, 80));
          addFloatingText(tr().refreshed, layout.w / 2, layout.dockY - 8, '#8CF2FF', 19, '');
          if (!hasAnyValidMove()) {
            triggerGameOverSoon();
          }
          return;
        }

        if (id === 'dragon') {
          if (state.freeSummons > 0) {
            state.freeSummons -= 1;
            saveProgress();
          } else if (!spendGold(POWER_COSTS.dragon)) {
            sound.playInvalid();
            addFloatingText(tr().needGold(POWER_COSTS.dragon), layout.w / 2, layout.powerY - 22, '#FF7D93', 17, '');
            return;
          }
          const chosen = pickWeightedDragon();
          const rolledStage = rollMysteryDragonStage(); // 0% Baby / 50% Young / 50% Adult
          startDragonPowerCinematic(chosen, false, rolledStage, false);
        }
      }

      function executeBombAt(centerR, centerC) {
        if (state.freeBombs > 0) {
          state.freeBombs -= 1;
          saveProgress();
        } else if (!spendGold(POWER_COSTS.bomb)) {
          state.bombMode = false;
          return;
        }
        state.bombMode = false;
        state.bombHover = null;

        const centerPt = cellCenter(centerR, centerC);
        sound.playBomb();
        haptic([40, 20, 30]);
        triggerShake(13, 0.36);
        state.shockwaves.push({ x: centerPt.x, y: centerPt.y, r: 10, maxR: layout.cellSize * 2.8, color: '#FF9840', t: 0, dur: 0.42 });
        spawnParticlesAt(centerPt.x, centerPt.y, ['#FFE066', '#FF6833', '#FFFFFF', '#FF3B5C'], 38, 120);

        let cleared = 0;
        for (let r = centerR - 1; r <= centerR + 1; r++) {
          for (let c = centerC - 1; c <= centerC + 1; c++) {
            if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) continue;
            if (state.grid[r][c] !== -1) {
              const col = state.grid[r][c];
              state.grid[r][c] = -1;
              spawnBlockParticles(r, c, col, 15);
              spawnEnergyOrb(r, c, col, cleared * 0.025);
              cleared += 1;
            }
          }
        }
        if (cleared > 0) {
          // Block Blast style score: +1 per blasted block
          addScore(cleared);
          trackQuestAndAchievements('score', cleared);
          addFloatingText('BLAST!', centerPt.x, centerPt.y, '#FFE169', 26, `+${cleared}`);
        }
        trackQuestAndAchievements('bomb', 1);
      }

      // =========================================================================
      // 7. CORE PLACEMENT & LINE CLEAR LOGIC
      // =========================================================================
      function getAnticipatedClears(piece, row, col) {
        const tempSet = new Set();
        for (const [dr, dc] of piece.cells) tempSet.add(`${row + dr},${col + dc}`);
        const rows = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          let full = true;
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] === -1 && !tempSet.has(`${r},${c}`)) { full = false; break; }
          }
          if (full) rows.push(r);
        }
        const cols = [];
        for (let c = 0; c < GRID_SIZE; c++) {
          let full = true;
          for (let r = 0; r < GRID_SIZE; r++) {
            if (state.grid[r][c] === -1 && !tempSet.has(`${r},${c}`)) { full = false; break; }
          }
          if (full) cols.push(c);
        }
        return { rows, cols };
      }

      function placeDraggedPiece(drag) {
        const piece = drag.piece;
        const sumPos = { r: 0, c: 0 };
        for (const [dr, dc] of piece.cells) {
          const r = drag.snapR + dr;
          const c = drag.snapC + dc;
          sumPos.r += r;
          sumPos.c += c;
          state.grid[r][c] = piece.color;
          state.cellBounce[r][c] = 1.0;
          const cc = cellCenter(r, c);
          spawnParticlesAt(cc.x, cc.y, GEMS[piece.color].particle, 6, 48);
        }
        const dropCenterR = sumPos.r / Math.max(1, piece.cells.length);
        const dropCenterC = sumPos.c / Math.max(1, piece.cells.length);
        state.auraBurst = Math.min(1, Math.max(state.auraBurst, 0.16));

        state.tray[drag.slotIndex].used = true;
        state.idleTime = 0;
        state.hintMove = null;
        if (!state.tutorialDone && state.introPhase === 'NONE') {
          state.tutorialDone = true;
          saveProgress();
        }
        // Crisp Block Blast! placement score: +1 per placed cell (spotlights explosive combos!)
        addScore(piece.cells.length);
        trackQuestAndAchievements('score', piece.cells.length);
        trackQuestAndAchievements('blocks', 1);
        sound.playPlace();
        haptic(14);

        const fullRows = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          if (state.grid[r].every((v) => v !== -1)) fullRows.push(r);
        }
        const fullCols = [];
        for (let c = 0; c < GRID_SIZE; c++) {
          let all = true;
          for (let r = 0; r < GRID_SIZE; r++) {
            if (state.grid[r][c] === -1) { all = false; break; }
          }
          if (all) fullCols.push(c);
        }

        const totalLines = fullRows.length + fullCols.length;
        if (totalLines > 0) {
          state.combo += 1;
          state.runMaxCombo = Math.max(Number(state.runMaxCombo) || 0, state.combo);
          state.streakTurnsLeft = 3;
          if (state.gameMode === 'LEVEL') state.levelLinesCleared += totalLines;

          const clearedKeys = new Set();
          const clearedList = [];
          const beamColor = GEMS[piece.color].main;

          for (const r of fullRows) {
            state.beams.push({ kind: 'row', index: r, origin: dropCenterC, color: beamColor, t: 0, dur: 0.36 });
            for (let c = 0; c < GRID_SIZE; c++) {
              const k = `${r},${c}`;
              if (!clearedKeys.has(k)) { clearedKeys.add(k); clearedList.push({ r, c, color: state.grid[r][c] }); }
            }
          }
          for (const c of fullCols) {
            state.beams.push({ kind: 'col', index: c, origin: dropCenterR, color: beamColor, t: 0, dur: 0.36 });
            for (let r = 0; r < GRID_SIZE; r++) {
              const k = `${r},${c}`;
              if (!clearedKeys.has(k)) { clearedKeys.add(k); clearedList.push({ r, c, color: state.grid[r][c] }); }
            }
          }

          clearedList.forEach((item, idx) => {
            if (state.gameMode === 'LEVEL' && state.frost[item.r] && state.frost[item.r][item.c] > 0) {
              damageFrostAt(item.r, item.c);
            }
            spawnBlockParticles(item.r, item.c, item.color, state.combo >= 3 ? 13 : 10);
            spawnEnergyOrb(item.r, item.c, item.color, Math.min(0.26, idx * 0.018));
            state.grid[item.r][item.c] = -1;
          });

          // Explosive Block Blast!-style scoring curve:
          // Multi-line base: 1=20, 2=60, 3=120, 4=220, 5+=360+(L-5)*160
          // Quadratic combo ramp: 1.0x, 1.5x, 2.5x, 4.0x, 6.0x, 8.5x, 11.5x, 15.0x...
          const baseClear = totalLines === 1
            ? 20
            : totalLines === 2
              ? 60
              : totalLines === 3
                ? 120
                : totalLines === 4
                  ? 220
                  : 360 + (totalLines - 5) * 160;
          const comboMult = getComboMultiplier(state.combo);
          let clearPoints = Math.round(baseClear * comboMult);
          // All-clear board jackpot scales with current combo!
          const isBoardEmpty = state.grid.every((row) => row.every((cell) => cell === -1));
          const introAllClearBonus = (state.introPhase === 'GUIDED' && state.introStep === 4 && isBoardEmpty) ? 1200 : 0;
          if (isBoardEmpty) clearPoints += introAllClearBonus || (800 * Math.max(1, Math.floor(comboMult * 0.5)));
          addScore(clearPoints);
          awardHeroExp(Math.max(3, totalLines * 3), false);
          trackQuestAndAchievements('lines', totalLines);
          trackQuestAndAchievements('score', clearPoints);
          trackQuestAndAchievements('combo', state.combo);
          if (state.combo >= 3) trackQuestAndAchievements('combo_great', 1);
          if (state.combo >= 7) trackQuestAndAchievements('combo_legend', 1);
          if (totalLines >= 2) trackQuestAndAchievements('multi_line', 1);
          if (totalLines >= 3) trackQuestAndAchievements('triple_line', 1);

          // Balanced Gold economy (2x harder): steady skillful combo play required!
          const earnedGold = Math.max(1, totalLines * 2 + (state.combo >= 2 ? Math.min(5, state.combo - 1) : 0)) + (isBoardEmpty ? 6 : 0);

          sound.playLineClear(state.combo, totalLines);
          haptic(state.combo >= 3 ? [28, 16, 40] : state.combo >= 2 ? [22, 16, 30] : [16, 12, 20]);
          triggerShake(Math.min(14, 3.8 + totalLines * 2.1 + state.combo * 1.15), 0.28);
          state.boardFlash = Math.min(0.76, 0.28 + totalLines * 0.12 + Math.min(0.22, state.combo * 0.05));
          // Outer elemental ambient flare + crisp Block Blast 2-3 frame hit-stop punch!
          state.auraBurst = Math.min(1.0, 0.45 + totalLines * 0.16 + Math.min(0.32, state.combo * 0.07));
          if (!REDUCED_MOTION) {
            state.hitStopTimer = totalLines >= 3 || state.combo >= 4 ? 0.036 : totalLines >= 2 ? 0.026 : 0.018;
          }

          let fx = layout.boardX + layout.boardW / 2;
          let fy = layout.boardY + layout.boardW / 2;
          if (fullRows.length > 0) fy = cellCenter(fullRows.reduce((a, b) => a + b, 0) / fullRows.length, 3.5).y;
          else if (fullCols.length > 0) fx = cellCenter(3.5, fullCols.reduce((a, b) => a + b, 0) / fullCols.length).x;

          addGold(earnedGold, fx, fy + 34);
          // Slight delay & softer chime so gold twinkle doesn't clash with line-clear/combo audio
          setTimeout(() => {
            if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
            if (sound.bgPaused) return;
            if (state.screen === 'PLAYING' && !sound.muted) sound.playCoinSoft();
          }, 180);

          const prevBestRank = state.comboBestRank || 0;
          const tier = getComboTier(state.combo, totalLines, prevBestRank);
          if (tier) {
            const isNewHighRank = tier.rank > prevBestRank;
            state.comboBestRank = Math.max(prevBestRank, tier.rank);
            // Only celebrate with the full "LEGENDARY!" word when first reaching it or on milestones (x10, x15, x20...);
            // otherwise show sleek "COMBO ×8" style title so it stays exciting and never spams!
            const isLegendMilestone = state.combo >= 10 && state.combo % 5 === 0;
            const isIntroAllClear = Boolean(state.introPhase === 'GUIDED' && state.introStep === 4 && isBoardEmpty);
            const bannerTitle = isIntroAllClear
              ? tr().introAllClearTitle
              : isBoardEmpty
                ? tr().introAllClearTitle
                : (tier.rank >= 6 && prevBestRank >= 6 && !isLegendMilestone)
                  ? `COMBO ×${state.combo}`
                  : (!isNewHighRank && prevBestRank >= 2 && state.combo >= 2 && !isLegendMilestone)
                    ? `COMBO ×${state.combo}`
                    : tier.title;
            state.comboBanner = {
              title: bannerTitle,
              sub: isIntroAllClear
                ? tr().introAllClearSub(fmtNum(clearPoints))
                : state.combo >= 2
                  ? tr().comboLabel(state.combo, comboMult, fmtNum(clearPoints))
                  : tr().linesLabel(totalLines, fmtNum(clearPoints)),
              colorTop: isIntroAllClear ? '#FFFBE8' : tier.top,
              colorBot: isIntroAllClear ? '#FFD43B' : tier.bot,
              glow: isIntroAllClear ? 'rgba(255, 224, 102, 0.96)' : tier.glow,
              size: isIntroAllClear ? 44 : (bannerTitle.startsWith('COMBO') ? Math.max(30, tier.size - 4) : tier.size),
              t: 0,
              dur: isIntroAllClear ? 1.55 : 1.18
            };
            if (!REDUCED_MOTION && (state.combo >= 2 || totalLines >= 2)) {
              state.shockwaves.push({
                x: fx, y: fy, r: 10, maxR: layout.boardW * (state.combo >= 4 || totalLines >= 3 ? 0.58 : 0.42),
                color: tier.bot, t: 0, dur: 0.44
              });
            }
            if (isNewHighRank || isLegendMilestone) {
              sound.playComboSting(tier.rank, state.combo, isLegendMilestone);
            } else {
              sound.playClearChime(state.combo);
            }
          } else {
            sound.playClearChime(state.combo);
            addFloatingText(`+${fmtNum(clearPoints)}`, fx, fy - 4, '#FFFFFF', 24, '');
          }
        } else if (state.streakTurnsLeft > 0) {
          state.streakTurnsLeft -= 1;
          if (state.streakTurnsLeft === 0) {
            state.combo = 0;
            state.comboBestRank = 0;
          }
        }

        // Guided onboarding state machine (strictly isolated from normal play)
        if (state.introPhase === 'GUIDED') {
          if (state.introStep >= 4) {
            state.introStep = 5;
            state.introPhase = 'TRAP_WAIT';
            state.introTrapTimer = 1.4;
            state.hintMove = null;
            const cx = layout.boardX + layout.boardW / 2;
            const cy = layout.boardY + layout.boardW / 2;
            spawnParticlesAt(cx, cy, ['#FFFFFF', '#FFE066', '#6CEEFF', '#FF9EE2'], 48, 175);
            if (!REDUCED_MOTION) {
              state.shockwaves.push({ x: cx, y: cy, r: 16, maxR: layout.boardW * 0.72, color: '#FFE066', t: 0, dur: 0.62 });
            }
            syncIntroHUD();
          } else {
            state.introStep += 1;
            loadIntroStepTray(state.introStep);
            syncIntroHUD();
          }
          return;
        }
        if (state.introPhase === 'TRAP') {
          if (!hasAnyValidMove()) {
            state.introTrapPromptDelay = 0.55;
            state.hintMove = null;
          }
          return;
        }

        if (state.tray.every((p) => p.used)) refillTray(true);
        scheduleSaveProgress();

        checkLevelComplete();
        if (state.modal === 'NONE' && !hasAnyValidMove()) {
          triggerGameOverSoon();
        }
      }

      function getComboMultiplier(combo) {
        const c = Math.max(1, Math.floor(Number(combo) || 1));
        if (c === 1) return 1;
        if (c === 2) return 1.5;
        if (c === 3) return 2.5;
        if (c === 4) return 4;
        if (c === 5) return 6;
        if (c === 6) return 8.5;
        if (c === 7) return 11.5;
        return 11.5 + (c - 7) * 3.5;
      }

      function getComboTier(combo, totalLines, minRank = 0) {
        let rank = 0;
        if (combo >= 7) rank = 6;
        else if (combo === 6) rank = 5;
        else if (combo === 5) rank = 4;
        else if (combo === 4) rank = 3;
        else if (combo === 3) rank = 2;
        else if (combo === 2) rank = 1;
        else if (totalLines >= 3) rank = 3;
        else if (totalLines === 2) rank = 2;
        // Monotonic progression during active streaks: NEVER regress (e.g. AMAZING -> GOOD)!
        if (combo >= 2 && minRank > rank) rank = Math.min(6, minRank);
        if (rank === 0) return null;

        const tiers = {
          1: { rank: 1, title: 'GOOD!', voice: 'Good!', top: '#E8FCFF', bot: '#3AE8FF', glow: 'rgba(58, 232, 255, 0.72)', size: 36 },
          2: { rank: 2, title: 'GREAT!', voice: 'Great!', top: '#EAFFF5', bot: '#3EFFA4', glow: 'rgba(62, 255, 164, 0.75)', size: 40 },
          3: { rank: 3, title: 'AMAZING!', voice: 'Amazing!', top: '#FFFBE0', bot: '#FFD43B', glow: 'rgba(255, 212, 59, 0.8)', size: 42 },
          4: { rank: 4, title: 'PERFECT!', voice: 'Perfect!', top: '#FFF4D8', bot: '#FF7C29', glow: 'rgba(255, 124, 41, 0.85)', size: 45 },
          5: { rank: 5, title: 'UNBELIEVABLE!', voice: 'Unbelievable!', top: '#FCE8FF', bot: '#D25BFF', glow: 'rgba(210, 91, 255, 0.88)', size: 34 },
          6: { rank: 6, title: 'LEGENDARY!', voice: 'Legendary!', top: '#FFFFFF', bot: '#FFE066', glow: 'rgba(255, 224, 102, 0.96)', size: 42 }
        };
        return tiers[rank];
      }

