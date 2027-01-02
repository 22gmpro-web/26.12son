      // =========================================================================
      // 8. INPUT HANDLING
      // =========================================================================
      function getPoint(e) {
        const rect = cachedCanvasRect || (cachedCanvasRect = canvas.getBoundingClientRect());
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      function pointToBoardCell(x, y) {
        const step = layout.cellSize + layout.cellGap;
        const bx = layout.boardX + layout.boardPad;
        const by = layout.boardY + layout.boardPad;
        const c = Math.floor((x - bx) / step);
        const r = Math.floor((y - by) / step);
        if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) return { r, c };
        return null;
      }

      function computeSnap(piece, lx, ly) {
        const step = layout.cellSize + layout.cellGap;
        const pw = piece.cols * step - layout.cellGap;
        const ph = piece.rows * step - layout.cellGap;
        const tlx = lx - pw / 2;
        const tly = ly - ph / 2;
        const bx = layout.boardX + layout.boardPad;
        const by = layout.boardY + layout.boardPad;
        const bEnd = bx + GRID_SIZE * step;
        const bBot = by + GRID_SIZE * step;

        if (lx < bx - layout.cellSize * 1.05 || lx > bEnd + layout.cellSize * 1.05 ||
            ly < by - layout.cellSize * 1.05 || ly > bBot + layout.cellSize * 1.05) {
          return { snapR: -1, snapC: -1, valid: false, clearRows: [], clearCols: [] };
        }

        const rawC = Math.round((tlx - bx) / step);
        const rawR = Math.round((tly - by) / step);

        const directValid = canPlaceAt(piece, rawR, rawC);
        const directCl = directValid ? getAnticipatedClears(piece, rawR, rawC) : { rows: [], cols: [] };
        const directLines = directCl.rows.length + directCl.cols.length;

        const offsets = [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]];
        if (directValid) {
          let magBest = null;
          let magBestLines = directLines;
          let magBestDist = Infinity;
          for (const [dr, dc] of offsets) {
            const rr = rawR + dr;
            const cc = rawC + dc;
            if (!canPlaceAt(piece, rr, cc)) continue;
            const d = Math.hypot((bx + cc * step) - tlx, (by + rr * step) - tly);
            if (d > layout.cellSize * 0.56) continue;
            const cl = getAnticipatedClears(piece, rr, cc);
            const lc = cl.rows.length + cl.cols.length;
            if (lc > magBestLines || (lc === magBestLines && lc > 0 && d < magBestDist)) {
              magBestLines = lc;
              magBestDist = d;
              magBest = { rr, cc, cl };
            }
          }
          if (magBest && magBestLines > directLines) {
            return { snapR: magBest.rr, snapC: magBest.cc, valid: true, clearRows: magBest.cl.rows, clearCols: magBest.cl.cols };
          }
          return { snapR: rawR, snapC: rawC, valid: true, clearRows: directCl.rows, clearCols: directCl.cols };
        }

        // Exact Block Blast forgiving 8-direction magnetic snap (strongly prefers line-clearing slots!)
        let best = null;
        let bestScore = Infinity;
        for (const [dr, dc] of offsets) {
          const rr = rawR + dr;
          const cc = rawC + dc;
          if (!canPlaceAt(piece, rr, cc)) continue;
          const d = Math.hypot((bx + cc * step) - tlx, (by + rr * step) - tly);
          if (d >= layout.cellSize * 0.90) continue;
          const cl = getAnticipatedClears(piece, rr, cc);
          const lc = cl.rows.length + cl.cols.length;
          const clearBonus = lc > 0 ? Math.min(layout.cellSize * 0.44, layout.cellSize * (0.18 + lc * 0.14)) : 0;
          const score = d - clearBonus;
          if (score < bestScore) { bestScore = score; best = { rr, cc, cl }; }
        }
        if (best) {
          return { snapR: best.rr, snapC: best.cc, valid: true, clearRows: best.cl.rows, clearCols: best.cl.cols };
        }
        return { snapR: -1, snapC: -1, valid: false, clearRows: [], clearCols: [] };
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (state.screen !== 'PLAYING') return;
        sound.unlock();
        cachedCanvasRect = canvas.getBoundingClientRect();
        const pt = getPoint(e);

        // Hatch Reveal modal close
        if (state.modal === 'HATCH_REVEAL') {
          state.modal = 'NONE';
          state.hatchRevealData = null;
          sound.playPetChirp();
          return;
        }

        // Ignore canvas clicks while DOM overlays are open
        if (
          state.modal === 'ALBUM' || state.modal === 'HERO' || state.modal === 'SETTINGS' ||
          state.modal === 'AD' || state.modal === 'PROMO' || state.modal === 'SHOP' ||
          state.modal === 'PRIVACY' || state.modal === 'ARENA' || state.modal === 'QUESTS' ||
          state.modal === 'BADGES' || state.modal === 'BAG' || state.modal === 'RANKING' ||
          state.modal === 'BLOCK_PICKER' || state.modal === 'COSTUME_CRAFT' ||
          state.modal === 'COSTUME_GIFT' || state.modal === 'DELETE_ACCOUNT' ||
          state.modal === 'RESTART_CONFIRM'
        ) {
          return;
        }

        // Admin Panel modal clicks
        if (state.modal === 'ADMIN') {
          const am = layout.adminModal;
          if (Math.hypot(pt.x - am.closeBtn.x, pt.y - am.closeBtn.y) <= am.closeBtn.r + 8) {
            state.modal = 'NONE';
            sound.playPickup();
            return;
          }
          if (pt.x < am.x || pt.x > am.x + am.w || pt.y < am.y || pt.y > am.y + am.h) {
            state.modal = 'NONE';
            sound.playPickup();
            return;
          }
          for (const btn of am.btns) {
            if (pt.x >= btn.x && pt.x <= btn.x + btn.w && pt.y >= btn.y && pt.y <= btn.y + btn.h) {
              if (btn.id === 'add_gold') {
                state.gold += 10000;
                state.displayGold = state.gold;
                state.goldBump = 1;
                saveProgress();
                sound.playCoin();
                addFloatingText('+10,000 G', layout.w / 2, am.y + 42, '#FFE066', 16, '');
              } else if (btn.id === 'toggle_inf') {
                state.unlimitedGold = !state.unlimitedGold;
                if (state.unlimitedGold) {
                  state.gold = 999999;
                  state.displayGold = 999999;
                } else {
                  state.gold = 0;
                  state.displayGold = 0;
                }
                saveProgress();
                sound.playCoin();
              } else if (btn.id === 'fill_board') {
                fillBoardForAdmin();
              } else if (btn.id === 'hatch_egg') {
                state.modal = 'NONE';
                if (!state.hatchAnim && !state.dragonCine) {
                  state.eggCharge = state.eggMaxCharge;
                  startEggHatchSequence();
                }
              } else if (btn.id === 'unlock_all') {
                for (const p of PETS) {
                  if (!state.unlockedPets[p.id]) state.unlockedPets[p.id] = { level: 1, exp: 0, count: 1 };
                }
                state.hasNewPet = true;
                saveProgress();
                sound.playAchievement();
                showToast('ALL DRAGONS UNLOCKED', 'Open Dragons Album');
              } else if (btn.id === 'exp_all') {
                for (const p of PETS) {
                  awardDragonExp(p.id, 100, true);
                }
                saveProgress();
                sound.playAchievement();
                showToast('+100 EXP ALL', 'Dragon levels updated');
              } else if (btn.id === 'max_all') {
                for (const p of PETS) {
                  state.unlockedPets[p.id] = { level: 50, exp: 0, count: Math.max(1, (state.unlockedPets[p.id] && state.unlockedPets[p.id].count) || 1) };
                }
                state.hasNewPet = true;
                saveProgress();
                sound.playAchievement();
                showToast('ALL DRAGONS MAX LV.50', '◆ LEGEND Cards Ready');
              } else if (btn.id === 'stage_0' || btn.id === 'stage_1' || btn.id === 'stage_2') {
                state.adminTestStage = btn.stageVal;
                sound.playPickup();
              } else if (btn.id === 'reset_levels') {
                for (const p of PETS) {
                  if (state.unlockedPets[p.id]) {
                    state.unlockedPets[p.id] = { level: 1, exp: 0, count: 1 };
                  }
                }
                state.adminTestStage = 0;
                saveProgress();
                sound.playPickup();
                showToast('RESET TO LV.1', 'BABY Form');
              } else if (btn.id === 'watch_ad_test') {
                state.modal = 'NONE';
                startAirDragonAd();
              } else if (btn.id === 'reset_cooldowns') {
                state.foodAdNextAt = 0;
                state.foodBoughtToday = { berry: 0, steak: 0, elixir: 0 };
                state.arenaRefreshNextAt = 0;
                state.arenaRefreshUsedToday = 0;
                state.aiTacticsUsedToday = 0;
                state.adRevivesUsed = 0;
                state.arenaMatchesToday = 0;
                state.activeArenaElement = '';
                if (typeof PVP_DAILY_FREE_TICKETS === 'number') {
                  state.pvpTickets = Math.max(Number(state.pvpTickets) || 0, PVP_DAILY_FREE_TICKETS);
                }
                if (typeof arenaAiUsedBotIds !== 'undefined' && arenaAiUsedBotIds && typeof arenaAiUsedBotIds.clear === 'function') {
                  arenaAiUsedBotIds.clear();
                }
                if (typeof stopShopCooldownTimer === 'function') stopShopCooldownTimer();
                if (typeof renderArenaPicker === 'function') renderArenaPicker();
                if (typeof syncArenaRefreshBtn === 'function') syncArenaRefreshBtn();
                saveProgress();
                sound.playAchievement();
                showToast('ALL COOLDOWNS RESET', 'Market · Arena · AI Tactics · Ads');
              } else if (btn.id === 'test_arena_cap') {
                const cap = (typeof ARENA_DAILY_MATCH_LIMIT === 'number') ? ARENA_DAILY_MATCH_LIMIT : 10;
                state.arenaMatchesDate = (typeof getTodayKey === 'function') ? getTodayKey() : '';
                state.arenaMatchesToday = cap;
                saveProgress();
                if (typeof renderArenaPicker === 'function') renderArenaPicker();
                if (typeof syncArenaRefreshBtn === 'function') syncArenaRefreshBtn();
                sound.playPickup();
                showToast('ARENA 10/10', `${cap}/${cap}`);
              } else if (btn.id === 'reset_keep_account') {
                // Full Lv.1 & unpurchased reset WITHOUT logging out, WITHOUT exiting game, keeping admin unlocked
                state.gold = 0;
                state.displayGold = 0;
                state.unlimitedGold = false;
                state.score = 0;
                state.displayScore = 0;
                state.bestScore = 0;
                state.eggCharge = 0;
                state.eggDisplayCharge = 0;
                state.eggTotalHatched = 0;
                state.unlockedPets = {};
                state.activePetId = null;
                state.petSkillCounter = 0;
                state.lastDragonId = null;
                state.hasNewPet = false;
                state.pendingDragonExp = {};
                state.dragonBarFlash = {};
                state.dragonBarGain = {};
                state.heroLevel = 1;
                state.heroExp = 0;
                state.heroAlloc = { hp: 0, atk: 0, def: 0, spd: 0 };
                state.heroProgress = {
                  helaine: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } },
                  ban: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } }
                };
                state.freeBombs = 0;
                state.freeRefreshes = 0;
                state.freeSummons = 0;
                state.freeRevives = 0;
                state.adRevivesUsed = 0;
                state.redeemedCodes = {};
                state.foods = { berry: 0, steak: 0, elixir: 0, heart_elixir: 0 };
                state.foodBoughtDate = '';
                state.foodBoughtToday = { berry: 0, steak: 0, elixir: 0 };
                state.foodAdNextAt = 0;
                state.welcomePackPurchased = false;
                state.welcomePackStage = 0;
                state.noAdsPurchased = false;
                state.hasRoyalPass = false;
                state.seasonXp = 0;
                state.seasonClaimedFree = {};
                state.seasonClaimedRoyal = {};
                state.seasonRoyalFallback = {};
                state.seasonMissions = [];
                state.dailyDate = '';
                state.dailyQuestSalt = 0;
                state.dailyQuests = [];
                state.streakDay = 1;
                state.streakLastClaimDate = '';
                state.streakClaimedDays = {};
                state.claimedBadges = {};
                state.badgeTiers = {};
                state.maxLevelCleared = 0;
                state.pvpTeam = [];
                state.pvpTeamDef = [];
                state.arenaPoints = 0;
                if (typeof PVP_DAILY_FREE_TICKETS === 'number') {
                  state.pvpTickets = PVP_DAILY_FREE_TICKETS;
                  state.pvpDailyAllowance = PVP_DAILY_FREE_TICKETS;
                }
                state.pvpTicketDate = '';
                state.aiTacticsUsedToday = 0;
                state.aiTacticsDate = '';
                state.arenaRefreshUsedToday = 0;
                state.arenaRefreshNextAt = 0;
                state.arenaRefreshDate = '';
                state.arenaMatchesToday = 0;
                state.arenaMatchesDate = '';
                state.activeArenaElement = '';
                state.ownedCostumes = {};
                state.equippedCostumes = { helaine: 'default', ban: 'default' };
                state.adminTestStage = 0;
                state.adminUnlocked = true;
                state.stats = {
                  totalBlocks: 0,
                  totalLines: 0,
                  bestCombo: 0,
                  totalFrostBroken: 0,
                  totalDragons: 0,
                  totalBombs: 0,
                  totalFeeds: 0,
                  totalLegendCombos: 0,
                  bestStreak: 0,
                  arenaWins: 0,
                  heroMaxLevels: { helaine: 1, ban: 1 }
                };
                try { localStorage.removeItem('blok8x8_arena_lineup_v1'); } catch (_) {}
                if (typeof arenaAiUsedBotIds !== 'undefined' && arenaAiUsedBotIds && typeof arenaAiUsedBotIds.clear === 'function') {
                  arenaAiUsedBotIds.clear();
                }
                if (typeof stopShopCooldownTimer === 'function') stopShopCooldownTimer();
                resetGame();
                if (typeof applyTranslations === 'function') { try { applyTranslations(); } catch (_) {} }
                if (typeof syncHeroChangeBtnLabel === 'function') { try { syncHeroChangeBtnLabel(); } catch (_) {} }
                if (typeof syncArenaRefreshBtn === 'function') { try { syncArenaRefreshBtn(); } catch (_) {} }
                if (typeof updateHUD === 'function') { try { updateHUD(); } catch (_) {} }
                saveProgress();
                state.modal = 'ADMIN';
                sound.playAchievement();
                showToast('LV.1 FULL RESET', 'Account kept · All packs & stats reset');
              } else if (btn.id === 'reset_all') {
                // Full progress reset: Gold, score, best, dragons, EXP, egg, hero & board
                state.gold = 0;
                state.displayGold = 0;
                state.unlimitedGold = false;
                state.score = 0;
                state.displayScore = 0;
                state.bestScore = 0;
                state.eggCharge = 0;
                state.eggDisplayCharge = 0;
                state.eggTotalHatched = 0;
                state.unlockedPets = {};
                state.lastDragonId = null;
                state.selectedHero = null;
                state.heroDraftId = null;
                state.heroConfirmedV6 = false;
                state.heroLevel = 1;
                state.heroExp = 0;
                state.heroAlloc = { hp: 0, atk: 0, def: 0, spd: 0 };
                state.heroProgress = {
                  helaine: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } },
                  ban: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } }
                };
                state.heroSelectOrigin = 'ONBOARDING';
                state.freeBombs = 0;
                state.freeRefreshes = 0;
                state.freeSummons = 0;
                state.freeRevives = 0;
                state.adRevivesUsed = 0;
                state.adminUnlocked = false;
                state.redeemedCodes = {};
                state.hasNewPet = false;
                state.ownedCostumes = {};
                state.equippedCostumes = { helaine: 'default', ban: 'default' };
                state.adminTestStage = 0;
                resetGame();
                saveProgress();
                dom.heroQuoteBox.classList.remove('show');
                renderHeroSelectCards();
                setScreen('HERO_SELECT');
                sound.playPickup();
                showToast('GAME RESET', 'All progress & gold cleared');
              } else if (btn.id === 'unlock_costumes') {
                const prev = (state.ownedCostumes && typeof state.ownedCostumes === 'object') ? state.ownedCostumes : {};
                state.ownedCostumes = {
                  helaine: { ...(prev.helaine || {}), default: true, forest_guardian: true, mod_helaine: true, witch_helaine: true },
                  ban: { ...(prev.ban || {}), default: true, chef_ban: true, rider_ban: true, prince: true }
                };
                if (!state.equippedCostumes) state.equippedCostumes = { helaine: 'default', ban: 'default' };
                saveProgress();
                if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
                if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
                sound.playAchievement();
                showToast('KOSTÜMLER AÇILDI', 'Muhafız Helaine, MoD HELAINE, Cadı Helaine, Aşçı Ban, Süvari Ban & Prens Ban');
              } else if (btn.id === 'lock_costumes') {
                state.ownedCostumes = {
                  helaine: { default: true },
                  ban: { default: true }
                };
                state.equippedCostumes = { helaine: 'default', ban: 'default' };
                saveProgress();
                if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
                if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
                sound.playPickup();
                showToast('KOSTÜMLER KİLİTLENDİ', 'Varsayılan görünüme dönüldü');
              } else if (btn.id === 'toggle_equip_costumes') {
                const currentlyOn = Boolean(state.equippedCostumes && (state.equippedCostumes.helaine === 'forest_guardian' || state.equippedCostumes.ban === 'chef_ban' || state.equippedCostumes.ban === 'rider_ban' || state.equippedCostumes.ban === 'prince'));
                if (currentlyOn) {
                  state.equippedCostumes = { helaine: 'default', ban: 'default' };
                  showToast('KLASİK GÖRÜNÜM', 'Helaine & Ban');
                } else {
                  const prev = (state.ownedCostumes && typeof state.ownedCostumes === 'object') ? state.ownedCostumes : {};
                  state.ownedCostumes = {
                    helaine: { ...(prev.helaine || {}), default: true, forest_guardian: true },
                    ban: { ...(prev.ban || {}), default: true, chef_ban: true }
                  };
                  state.equippedCostumes = { helaine: 'forest_guardian', ban: 'chef_ban' };
                  showToast('KOSTÜMLER GİYİLDİ', 'Muhafız Helaine & Aşçı Ban');
                }
                saveProgress();
                if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
                if (typeof renderArenaPicker === 'function') { try { renderArenaPicker(); } catch (_) {} }
                sound.playPickup();
              } else if (btn.id === 'reset_pass_rewards') {
                if (typeof resetRoyalPassRewardsForAdmin === 'function') {
                  resetRoyalPassRewardsForAdmin();
                }
              } else if (btn.id === 'toggle_royal_pass') {
                state.hasRoyalPass = !state.hasRoyalPass;
                if (state.hasRoyalPass && typeof syncOwnedCostumesFromRoyalPass === 'function') {
                  syncOwnedCostumesFromRoyalPass();
                }
                saveProgress();
                if (typeof renderQuestsOverlay === 'function' && dom.questsOverlay && dom.questsOverlay.classList.contains('active')) {
                  try { renderQuestsOverlay(); } catch (_) {}
                }
                if (typeof renderHeroTab === 'function') { try { renderHeroTab(); } catch (_) {} }
                sound.playCoin();
                showToast('ROYAL PASS', state.hasRoyalPass ? 'AKTİF EDİLDİ' : 'KAPATILDI');
              } else if (btn.blockStyleVal) {
                setBlockStyle(btn.blockStyleVal, true);
                saveProgress();
                sound.playLineClear(1, 1);
              } else if (btn.petId) {
                state.modal = 'NONE';
                startDragonPowerCinematic(PET_MAP[btn.petId], true, state.adminTestStage, btn.petId === 'air_dragon');
              }
              return;
            }
          }
          return;
        }

        // Block distracting sanctuary/HUD buttons while onboarding flow is active
        if (state.introPhase === 'SUMMON_PROMPT' || state.introPhase === 'TRAP_WAIT' || state.introPhase === 'SUMMON_CINE') {
          return;
        }
        if (state.introPhase === 'TOUR_HERO' || state.introPhase === 'TOUR_BARS') {
          e.preventDefault();
          e.stopPropagation();
          if (state.introPhase === 'TOUR_HERO') {
            state.introPhase = 'TOUR_BARS';
            sound.playPickup();
          } else {
            state.introPhase = 'NONE';
            state.introDone = true;
            state.tutorialDone = true;
            state.hintMove = null;
            state.idleTime = 0;
            saveProgress();
            sound.playLineClear(1, 1);
            if (!state.heroConfirmedV6 && typeof window.openPostIntroHeroSelect === 'function') {
              syncIntroHUD();
              window.openPostIntroHeroSelect();
              return;
            }
          }
          syncIntroHUD();
          return;
        }
        if (state.introPhase === 'GUIDED' || state.introPhase === 'TRAP') {
          if (state.dragonCine) return;
          if (state.drag || state.hatchAnim || state.gameOverDelay > 0) return;
          for (let i = 0; i < 3; i++) {
            const slot = layout.slots[i];
            const piece = state.tray[i];
            if (!piece || piece.used) continue;
            if (state.introPhase === 'GUIDED' && (!state.hintMove || i !== state.hintMove.slotIndex)) continue;
            if (pt.x >= slot.x - 4 && pt.x <= slot.x + slot.w + 4 && pt.y >= slot.y - 10 && pt.y <= slot.y + slot.h + 14) {
              try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
              const liftY = getDragOffsetY();
              const lx = pt.x;
              const ly = pt.y - liftY;
              const snap = computeSnap(piece, lx, ly);
              state.drag = {
                slotIndex: i, piece, pointerId: e.pointerId,
                px: pt.x, py: pt.y, lx, ly, targetX: lx, targetY: ly,
                startX: pt.x, startY: pt.y, startTime: performance.now(), moved: false,
                snapR: snap.snapR, snapC: snap.snapC, valid: snap.valid,
                clearRows: snap.clearRows, clearCols: snap.clearCols,
                scale: 0.80,
                lift: 0
              };
              sound.playPickup();
              return;
            }
          }
          return;
        }

        // Left edge sanctuary pills: QUESTS and hidden ADMIN (SHOP is in bottom action bar, PROMO inside Shop)
        const shb = layout.shopBtn;
        if (shb && shb.w > 0 && shb.h > 0 && pt.x >= shb.x - 4 && pt.x <= shb.x + shb.w + 4 && pt.y >= shb.y - 4 && pt.y <= shb.y + shb.h + 4) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openShopOverlay();
          return;
        }
        const qsb = layout.questsBtn;
        const qsbMaxY = qsb ? (qsb.hideLabel ? qsb.y + qsb.h + 4 : qsb.y + qsb.h + 18) : 0;
        if (qsb && qsb.w > 0 && qsb.h > 0 && pt.x >= qsb.x - 4 && pt.x <= qsb.x + qsb.w + 2 && pt.y >= qsb.y - 4 && pt.y <= qsbMaxY) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openQuestsOverlay();
          return;
        }
        const rkb = layout.rankBtn;
        const rkbMaxY = rkb ? (rkb.hideLabel ? rkb.y + rkb.h + 4 : rkb.y + rkb.h + 18) : 0;
        if (rkb && rkb.w > 0 && rkb.h > 0 && pt.x >= rkb.x - 2 && pt.x <= rkb.x + rkb.w + 4 && pt.y >= rkb.y - 4 && pt.y <= rkbMaxY) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openRankingOverlay();
          return;
        }
        if (state.adminUnlocked) {
          const ab = layout.adminBtn;
          if (ab && ab.w > 0 && ab.h > 0 && pt.x >= ab.x - 4 && pt.x <= ab.x + ab.w + 4 && pt.y >= ab.y - 4 && pt.y <= ab.y + ab.h + 4) {
            e.preventDefault();
            state.modal = 'ADMIN';
            state.bombMode = false;
            sound.playPickup();
            return;
          }
        }

        // Right edge sanctuary crest: large 5-element liquid-filling Dragon Crest -> open Dragon Album
        const ds = layout.dragonStrip;
        const dsMaxY = ds
          ? (ds.hideLabel
              ? ds.y + ds.h + 4
              : Math.max(ds.y + ds.h + 20, (Number.isFinite(ds.labelY) ? ds.labelY : (ds.y + ds.h + 10)) + 8))
          : 0;
        if (state.modal === 'NONE' && ds && pt.x >= ds.x - 4 && pt.x <= ds.x + ds.w + 4 && pt.y >= ds.y - 6 && pt.y <= dsMaxY) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openAlbumOverlay();
          return;
        }

        // Reset idle timer on active gameplay touch
        state.idleTime = 0;
        state.hintMove = null;

        // Top HUD buttons (Settings, Restart)
        if (Math.hypot(pt.x - layout.soundBtn.x, pt.y - layout.soundBtn.y) <= layout.soundBtn.r + 6) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openSettingsOverlay();
          return;
        }
        if (Math.hypot(pt.x - layout.restartBtn.x, pt.y - layout.restartBtn.y) <= layout.restartBtn.r + 6) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          openRestartConfirmOverlay();
          return;
        }
        if (layout.bagBtn && layout.bagBtn.r > 0 && Math.hypot(pt.x - layout.bagBtn.x, pt.y - layout.bagBtn.y) <= layout.bagBtn.r + 6) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          if (typeof openBagOverlay === 'function') openBagOverlay();
          return;
        }
        if (layout.badgesBtn && layout.badgesBtn.r > 0 && Math.hypot(pt.x - layout.badgesBtn.x, pt.y - layout.badgesBtn.y) <= layout.badgesBtn.r + 6) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          if (typeof openBadgesOverlay === 'function') openBadgesOverlay();
          return;
        }
        if (layout.notifBtn && layout.notifBtn.r > 0 && Math.hypot(pt.x - layout.notifBtn.x, pt.y - layout.notifBtn.y) <= layout.notifBtn.r + 6) {
          e.preventDefault();
          e.stopPropagation();
          markCanvasOverlayOpened();
          if (typeof openNotificationsOverlay === 'function') openNotificationsOverlay();
          return;
        }

        // Game Over: 2-ad cap -> Revive token / 49.99 TL Revive pack / Play Again (single-tap immediate!)
        if (state.modal === 'GAME_OVER') {
          const b = layout.gameOverBtn;
          if (b && pt.x >= b.x - 10 && pt.x <= b.x + b.w + 10 && pt.y >= b.y - 6 && pt.y <= b.y + b.h + 6) {
            e.preventDefault();
            stopGameOverAnim();
            state.firstGameOverAuthTimer = 0;
            sound.playPickup();
            haptic(14);
            resetGame();
            saveProgress();
            return;
          }
          if (state.firstGameOverAuthTimer > 0) return;
          const adBtn = layout.adAirBtn;
          if (adBtn && state.adRevivesUsed < 2 &&
              pt.x >= adBtn.x - 10 && pt.x <= adBtn.x + adBtn.w + 10 && pt.y >= adBtn.y - 6 && pt.y <= adBtn.y + adBtn.h + 6) {
            stopGameOverAnim();
            startAirDragonAd(true);
            return;
          }
          const rtb = layout.reviveTokenBtn;
          if (rtb && state.freeRevives > 0 &&
              pt.x >= rtb.x - 10 && pt.x <= rtb.x + rtb.w + 10 && pt.y >= rtb.y - 6 && pt.y <= rtb.y + rtb.h + 6) {
            stopGameOverAnim();
            reviveRun(true);
            return;
          }
          const brb = layout.buyReviveBtn;
          if (brb &&
              pt.x >= brb.x - 10 && pt.x <= brb.x + brb.w + 10 && pt.y >= brb.y - 6 && pt.y <= brb.y + brb.h + 6) {
            e.preventDefault();
            e.stopPropagation();
            stopGameOverAnim();
            markCanvasOverlayOpened();
            openShopOverlay(true);
            return;
          }
          if (Array.isArray(layout.goUnlockBtns)) {
            for (const ub of layout.goUnlockBtns) {
              if (ub && pt.x >= ub.x - 4 && pt.x <= ub.x + ub.w + 4 && pt.y >= ub.y - 4 && pt.y <= ub.y + ub.h + 4) {
                e.preventDefault();
                e.stopPropagation();
                stopGameOverAnim();
                sound.playPickup();
                haptic(12);
                startUnlockDragonAd(ub.pid);
                return;
              }
            }
          }
          return;
        }

        // Tapping the held crystal egg pulses it mysteriously; tapping the hero portrait opens the AAA Hero screen; tapping the 5-element glass ring opens the Dragon Album!
        {
          const hr = layout.heroRing;
          if (hr && hr.enabled) {
            const dist = Math.hypot(pt.x - hr.cx, pt.y - hr.cy);
            const useEmpty = Boolean(
              (state.dragonCine ? state.dragonCine.pet : (state.lastDragonId ? PET_MAP[state.lastDragonId] : null))
            );
            const portraitSizeR = hr.rInner * 2.18;
            const pyR = hr.cy - portraitSizeR * 0.45;
            const eggCx = hr.cx;
            const eggCy = pyR + portraitSizeR * (useEmpty ? 0.675 : 0.69);
            const eggRx = Math.max(15, portraitSizeR * 0.11);
            const eggRy = Math.max(18, portraitSizeR * 0.14);
            const onEgg = Math.pow((pt.x - eggCx) / eggRx, 2) + Math.pow((pt.y - eggCy) / eggRy, 2) <= 1.0;
            if (onEgg && dist <= hr.rInner - 2 && state.gameOverDelay <= 0) {
              state.eggPulse = 1.05;
              sound.playCrack(1);
              return;
            }
            if (dist > hr.rInner && dist <= hr.rOuter + Math.max(8, (hr.badgeR || 0) + 6)) {
              e.preventDefault();
              e.stopPropagation();
              markCanvasOverlayOpened();
              openAlbumOverlay();
              return;
            }
            if (dist <= hr.rInner && !state.dragonCine && !state.hatchAnim) {
              e.preventDefault();
              e.stopPropagation();
              markCanvasOverlayOpened();
              openHeroOverlay();
              return;
            }
          } else {
            const stageBodyH = Math.max(122, layout.stageH - layout.headerH);
            const portraitSize = Math.min(layout.w * 0.62, stageBodyH * 1.18);
            const py = layout.eggY - portraitSize * 0.5 - 6;
            const useEmpty = Boolean(
              (state.dragonCine ? state.dragonCine.pet : (state.lastDragonId ? PET_MAP[state.lastDragonId] : null))
            );
            const eggCx = layout.eggX;
            const eggCy = py + portraitSize * (useEmpty ? 0.675 : 0.69);
            const eggRx = Math.max(18, portraitSize * 0.115);
            const eggRy = Math.max(22, portraitSize * 0.145);
            const onEgg = Math.pow((pt.x - eggCx) / eggRx, 2) + Math.pow((pt.y - eggCy) / eggRy, 2) <= 1.0;
            if (onEgg && state.gameOverDelay <= 0) {
              state.eggPulse = 1.05;
              sound.playCrack(1);
              return;
            }
            const hRx = portraitSize * 0.44;
            const hRy = portraitSize * 0.46;
            const onHeroPortrait = Math.pow((pt.x - layout.eggX) / hRx, 2) + Math.pow((pt.y - (layout.eggY - 2)) / hRy, 2) <= 1.0;
            if (onHeroPortrait && !state.dragonCine && !state.hatchAnim) {
              e.preventDefault();
              e.stopPropagation();
              markCanvasOverlayOpened();
              openHeroOverlay();
              return;
            }
          }
        }

        // AAA Action Bar: ARENA | MARKET | SUMMON
        for (const btn of layout.powerBtns) {
          if (pt.x >= btn.x && pt.x <= btn.x + btn.w && pt.y >= btn.y && pt.y <= btn.y + btn.h) {
            if (btn.id === 'arena') {
              e.preventDefault();
              e.stopPropagation();
              if (typeof getArenaUnlockStatus === 'function' && getArenaUnlockStatus().unlocked) {
                markCanvasOverlayOpened();
              }
              openArenaPicker();
            } else if (btn.id === 'market') {
              e.preventDefault();
              e.stopPropagation();
              markCanvasOverlayOpened();
              openShopOverlay(false);
            } else {
              if (state.gameOverDelay <= 0) activatePower(btn.id);
            }
            return;
          }
        }

        // Bomb targeting click on board
        if (state.bombMode) {
          const cell = pointToBoardCell(pt.x, pt.y);
          if (cell) {
            executeBombAt(cell.r, cell.c);
          } else {
            state.bombMode = false;
            state.bombHover = null;
          }
          return;
        }

        if (state.dragonCine) {
          if (state.dragonCine.t >= 0.65 || (state.dragonCine.isIntroGift && state.dragonCine.trayReplaced)) {
            state.dragonCine.fastSkip = true;
          }
          return;
        }
        if (state.drag || state.hatchAnim || state.gameOverDelay > 0) return;

        // Grab piece from dock
        for (let i = 0; i < 3; i++) {
          const slot = layout.slots[i];
          const piece = state.tray[i];
          if (!piece || piece.used) continue;
          if (pt.x >= slot.x - 4 && pt.x <= slot.x + slot.w + 4 && pt.y >= slot.y - 10 && pt.y <= slot.y + slot.h + 14) {
            try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
            const liftY = getDragOffsetY();
            const lx = pt.x;
            const ly = pt.y - liftY;
            const snap = computeSnap(piece, lx, ly);
            state.drag = {
              slotIndex: i, piece, pointerId: e.pointerId,
              px: pt.x, py: pt.y, lx, ly, targetX: lx, targetY: ly,
              startX: pt.x, startY: pt.y, startTime: performance.now(), moved: false,
              snapR: snap.snapR, snapC: snap.snapC, valid: snap.valid,
              clearRows: snap.clearRows, clearCols: snap.clearCols,
              scale: 0.80,
              lift: 0
            };
            sound.playPickup();
            return;
          }
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const pt = getPoint(e);
        if (state.bombMode) {
          state.bombHover = pointToBoardCell(pt.x, pt.y);
          return;
        }
        if (!state.drag || e.pointerId !== state.drag.pointerId) return;
        state.drag.px = pt.x;
        state.drag.py = pt.y;
        const moveThresh = state.drag.piece && state.drag.piece.rotatable ? 18 : 10;
        if (!state.drag.moved && Math.hypot(pt.x - state.drag.startX, pt.y - state.drag.startY) > moveThresh) {
          state.drag.moved = true;
        }
        state.drag.targetX = pt.x;
        state.drag.targetY = pt.y - getDragOffsetY();
        // Crisp 1:1 tracking (keeps vertical finger clearance getDragOffsetY(), zero rubber-band lag!)
        state.drag.lx = state.drag.targetX;
        state.drag.ly = state.drag.targetY;
        const snap = computeSnap(state.drag.piece, state.drag.targetX, state.drag.targetY);
        state.drag.snapR = snap.snapR;
        state.drag.snapC = snap.snapC;
        state.drag.valid = snap.valid;
        state.drag.clearRows = snap.clearRows;
        state.drag.clearCols = snap.clearCols;
      });

      function endDrag(e) {
        if (!state.drag || e.pointerId !== state.drag.pointerId) return;
        const drag = state.drag;
        state.drag = null;

        // Quick tap on a golden rotatable piece spins it 90° clockwise in place
        if (drag.piece.rotatable && !drag.moved && (performance.now() - drag.startTime) < 350 && state.modal === 'NONE') {
          rotatePieceCW(drag.piece);
          state.idleTime = 0;
          const slot = layout.slots[drag.slotIndex];
          spawnParticlesAt(slot.cx, slot.cy, ['#FFF2B8', '#F6D26A', '#FFB84D'], 10, 72);
          haptic(12);
          sound.playRotate();
          if (state.introPhase === 'GUIDED') {
            const curMove = getCurrentIntroMove();
            if (curMove && curMove.targetRows && curMove.targetCols) {
              const aligned = (drag.piece.rows === curMove.targetRows && drag.piece.cols === curMove.targetCols);
              drag.piece.requiresRotate = !aligned;
              state.hintMove = { slotIndex: drag.slotIndex, r: curMove.r, c: curMove.c };
              if (typeof syncIntroHUD === 'function') syncIntroHUD();
            }
          } else {
            state.hintMove = null;
          }
          return;
        }

        if (drag.valid && state.modal === 'NONE') {
          if (state.introPhase === 'GUIDED') {
            const curMove = getCurrentIntroMove();
            const wrongOrient = Boolean(drag.piece.requiresRotate) || (
              curMove && curMove.targetRows && curMove.targetCols &&
              (drag.piece.rows !== curMove.targetRows || drag.piece.cols !== curMove.targetCols)
            );
            if (!curMove || wrongOrient || drag.snapR !== curMove.r || drag.snapC !== curMove.c) {
              const slot = layout.slots[drag.slotIndex];
              state.returning = {
                slotIndex: drag.slotIndex, piece: drag.piece,
                x: drag.lx, y: drag.ly, tx: slot.cx, ty: slot.cy, t: 0
              };
              sound.playInvalid();
              return;
            }
          }
          placeDraggedPiece(drag);
        } else {
          const slot = layout.slots[drag.slotIndex];
          state.returning = {
            slotIndex: drag.slotIndex, piece: drag.piece,
            x: drag.lx, y: drag.ly, tx: slot.cx, ty: slot.cy, t: 0
          };
          if (drag.ly < layout.boardY + layout.boardW) sound.playInvalid();
        }
      }

      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

