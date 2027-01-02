      // =========================================================================
      // 4. GAME STATE & PERSISTENT SAVE (localStorage)
      // =========================================================================
      const state = {
        grid: [],
        tray: [],
        score: 0,
        displayScore: 0,
        bestScore: 0,
        gold: 0,
        displayGold: 0,
        combo: 0,
        comboBestRank: 0,
        streakTurnsLeft: 0,
        petSkillCounter: 0,
        runDragonExp: 0,
        runDragonExpById: {},
        runDragonStartById: {},
        goAnim: null,
        runBestAtStart: 0,
        runGoldEarned: 0,
        runMaxCombo: 0,
        savedMatch: null,

        // Collection & Companion Progression
        heroConfirmedV6: false,
        unlockedPets: {}, // { [petId]: { level: number, count: number } }
        pendingDragonExp: {}, // { [petId]: number } EXP earned from cleared blocks before dragon hatches
        dragonBarFlash: {}, // { [petId]: 0..1 } reactive glow when EXP orb hits bar
        dragonBarGain: {}, // { [petId]: { amount: number, timer: number } } coalesced +N tick
        activePetId: null,
        hasNewPet: false,
        eggCharge: 0,
        eggDisplayCharge: 0,
        eggMaxCharge: 60,
        eggTotalHatched: 0,
        eggFlash: 0,
        eggPulse: 0,

        // Egg Hatching Sequence
        hatchAnim: null, // { t, dur, phase, lastCrack, hatchedPet, isDuplicate, bonusGold }

        // Mode & Overlays
        screen: 'TITLE', // 'TITLE' | 'HERO_SELECT' | 'PLAYING'
        selectedHero: null, // null | 'helaine' | 'ban'
        lastDragonId: null, // tints sanctuary background & egg aura to the last summoned dragon
        lang: 'en', // 'en' | 'tr' | 'de' | 'fr'
        vibrationEnabled: true,
        freeBombs: 0,
        freeRefreshes: 0,
        freeSummons: 0,
        freeRevives: 0,
        adRevivesUsed: 0,
        adminUnlocked: false,
        redeemedCodes: {},
        adminTestStage: 0,
        blockStyle: activeBlockStyle,
        blockStyleChosen: blockStyleChosenCache,
        modal: 'NONE', // 'NONE' | 'ALBUM' | 'HERO' | 'ADMIN' | 'SETTINGS' | 'AD' | 'PROMO' | 'SHOP' | 'PRIVACY' | 'GAME_OVER'
        gameOverDelay: 0,
        questsTab: 'SEASON',
        gameMode: 'ENDLESS', // Single endless mode only (LVL mode removed)
        currentLevel: 1,
        maxLevelCleared: 0,
        frost: [],
        levelLinesCleared: 0,
        levelLineGoal: 4,
        levelFrostTotal: 4,
        levelReward: 60,
        revivesUsed: 0,
        tutorialDone: false,
        introDone: false,
        introPostAuthDone: false,
        introPhase: 'NONE', // 'NONE' | 'GUIDED' | 'TRAP_WAIT' | 'TRAP' | 'SUMMON_PROMPT' | 'SUMMON_CINE'
        introStep: 0,
        introEasyUntil: 0,
        introGiftCine: false,
        introGuestMode: false,
        guestNickname: '',
        nickOrigin: '',
        introMandatoryAuth: false,
        introPendingBlockPicker: false,
        introTrapTimer: 0,
        introTrapPromptDelay: 0,
        firstGameOverAuthTimer: 0,
        firstGameOverAuthShown: false,
        idleTime: 0,
        hintMove: null, // { slotIndex, r, c }

        // Daily Quests, Login Streak, PvP Tickets & Lifetime Stats / Achievements
        dailyDate: '',
        dailyQuestSalt: 0,
        dailyQuests: [],
        streakDay: 1,
        streakLastClaimDate: '',
        streakClaimedDays: {},
        pvpTickets: 5,
        pvpDailyAllowance: 5,
        pvpTicketDate: '',
        aiTacticsUsedToday: 0,
        aiTacticsDate: '',
        arenaRefreshUsedToday: 0,
        arenaRefreshNextAt: 0,
        arenaRefreshDate: '',
        arenaMatchesToday: 0,
        arenaMatchesDate: '',
        activeArenaElement: '',
        // Royal Pass / Season State
        seasonId: '',
        seasonXp: 0,
        hasRoyalPass: false,
        seasonClaimedFree: {},
        seasonClaimedRoyal: {},
        seasonRoyalFallback: {},
        seasonMissions: [],
        stats: {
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
        },
        // Phase 1 PvP / RPG progression
        heroLevel: 1,
        heroExp: 0,
        heroAlloc: { hp: 0, atk: 0, def: 0, spd: 0 },
        heroProgress: {
          helaine: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } },
          ban: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } }
        },
        ownedCostumes: {
          helaine: { default: true },
          ban: { default: true }
        },
        equippedCostumes: {
          helaine: 'default',
          ban: 'default'
        },
        costumeShards: 0,
        costumeShardGiftClaimed: false,
        heroSelectOrigin: 'ONBOARDING', // 'ONBOARDING' | 'SETTINGS'
        heroDraftId: null,
        authMode: 'signin', // 'signin' | 'signup'
        authBusy: false,
        foods: { berry: 1, steak: 0, elixir: 0, heart_elixir: 0 },
        foodBoughtDate: '',
        foodBoughtToday: { berry: 0, steak: 0, elixir: 0 },
        foodAdNextAt: 0,
        welcomePackPurchased: false,
        welcomePackStage: 0,
        noAdsPurchased: false,
        pvpTeam: [],     // Attack squad (3 dragons)
        pvpTeamDef: [],  // Defense squad (3 dragons)
        arenaPoints: 0,  // Arena ranking points earned from battles
        teamMode: 'atk', // 'atk' | 'def'
        sanctumTab: 'dragons', // 'dragons' | 'hero' | 'team'
        activeDetailPetId: null,
        claimedBadges: {}, // legacy { [badgeId]: true }
        badgeTiers: {}, // { [categoryId]: 0..5 claimed tiers }
        toast: null, // { title, sub, t, dur }

        unlimitedGold: false,
        bombMode: false,
        bombHover: null, // { r, c }

        // FX pools
        // Instant-Cast Dragon Cinematic state
        dragonCine: null, // Active full-board elemental spectacle
        vortexBlocks: [], // Air dragon swirling torn-off gem blocks
        scorchedCells: [], // { r, c, alpha, color } temporary glowing embers/cracks
        particles: [],
        orbs: [],
        projectiles: [],
        lightnings: [],
        beams: [],
        shockwaves: [],
        floatingTexts: [],
        comboBanner: null, // { title, sub, colorTop, colorBot, glow, size, t, dur }
        ambientMotes: [],
        elementalFx: [],
        outerArcs: [],
        outerArcTimer: 0.9,
        auraBurst: 0,
        hitStopTimer: 0,
        cellBounce: [],
        shakeTime: 0,
        shakeDuration: 0,
        shakePower: 0,
        boardFlash: 0,
        goldBump: 0,
        time: 0,

        drag: null,
        returning: null
      };

      function getEggMaxCharge() {
        // Much slower, rewarding egg progression: 60 -> 85 -> 110 -> 135 -> ... -> 180 EXP
        return Math.min(180, 60 + state.eggTotalHatched * 25);
      }

      const GUEST_SAVE_KEY = 'blok8x8_guest_save_v1';

      function hasActiveAuthUser() {
        const activeUser = window.DragonsAuth && typeof window.DragonsAuth.getUser === 'function'
          ? window.DragonsAuth.getUser()
          : null;
        return Boolean(activeUser && activeUser.uid);
      }

      function isPlainObj(v) {
        return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
      }

      function safeInt(v, fallback = 0, min = 0, max = 999999999) {
        const n = Number(v);
        if (!Number.isFinite(n)) return fallback;
        return Math.max(min, Math.min(max, Math.floor(n)));
      }

      function safeParseSaveKey(storageKey) {
        try {
          const raw = localStorage.getItem(storageKey);
          if (!raw) return null;
          const parsed = JSON.parse(raw);
          if (!isPlainObj(parsed)) {
            throw new Error('Save root is not an object');
          }
          return parsed;
        } catch (err) {
          console.warn(`[save] Corrupted save detected at "${storageKey}", backing up and resetting safely:`, err);
          try {
            const bad = localStorage.getItem(storageKey);
            if (bad !== null) localStorage.setItem(`${storageKey}_corrupt_bak`, bad.slice(0, 4096));
            localStorage.removeItem(storageKey);
          } catch (_) {}
          return null;
        }
      }

      function sanitizePetsMap(raw) {
        const cleanPets = {};
        if (!isPlainObj(raw)) return cleanPets;
        for (const [k, v] of Object.entries(raw)) {
          if (PET_MAP[k] && isPlainObj(v)) {
            cleanPets[k] = {
              level: safeInt(v.level, 1, 1, 50),
              exp: safeInt(v.exp, 0, 0, 10000000),
              count: safeInt(v.count, 1, 1, 99999),
              alloc: normalizeAlloc(v.alloc, DRAGON_STAT_SOFT_CAP)
            };
          }
        }
        return cleanPets;
      }

      function sanitizePendingExpMap() {
        return {};
      }

      function ensureHeroStarterDragons(heroId) {
        const h = heroId === 'ban' ? 'ban' : 'helaine';
        const starters = h === 'ban'
          ? ['lightning_dragon', 'fire_dragon']
          : ['water_dragon', 'earth_dragon'];
        if (!isPlainObj(state.unlockedPets)) state.unlockedPets = {};
        let changed = false;
        for (const pid of starters) {
          if (!state.unlockedPets[pid] && PET_MAP[pid]) {
            state.unlockedPets[pid] = { level: 1, exp: 0, count: 1 };
            changed = true;
          }
        }
        return changed;
      }

      function sanitizeFoodsMap(raw) {
        if (!isPlainObj(raw)) return { berry: 1, steak: 0, elixir: 0, heart_elixir: 0 };
        return {
          berry: safeInt(raw.berry, 0, 0, 99999),
          steak: safeInt(raw.steak, 0, 0, 99999),
          elixir: safeInt(raw.elixir, 0, 0, 99999),
          heart_elixir: safeInt(raw.heart_elixir, 0, 0, 99999)
        };
      }

      function sanitizeGrid(raw) {
        if (!Array.isArray(raw) || raw.length !== GRID_SIZE) return null;
        const out = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          const row = raw[r];
          if (!Array.isArray(row) || row.length !== GRID_SIZE) return null;
          const cleanRow = [];
          for (let c = 0; c < GRID_SIZE; c++) {
            const val = Number(row[c]);
            if (!Number.isFinite(val)) return null;
            const iv = Math.floor(val);
            cleanRow.push(iv >= 0 && iv < GEMS.length ? iv : -1);
          }
          out.push(cleanRow);
        }
        return out;
      }

      function sanitizePiece(raw) {
        if (!isPlainObj(raw) || !Array.isArray(raw.cells) || raw.cells.length === 0 || raw.cells.length > 25) return null;
        const cells = [];
        let maxR = 0;
        let maxC = 0;
        for (const pt of raw.cells) {
          if (!Array.isArray(pt) || pt.length < 2) return null;
          const rr = safeInt(pt[0], -1, 0, 4);
          const cc = safeInt(pt[1], -1, 0, 4);
          if (rr < 0 || cc < 0) return null;
          cells.push([rr, cc]);
          if (rr > maxR) maxR = rr;
          if (cc > maxC) maxC = cc;
        }
        const color = safeInt(raw.color, 0, 0, GEMS.length - 1);
        return {
          cells,
          color,
          rows: maxR + 1,
          cols: maxC + 1,
          used: Boolean(raw.used),
          rotatable: raw.rotatable !== false,
          spawnAnim: 1,
          rotAnim: 1
        };
      }

      function sanitizeActiveMatch(raw) {
        if (!isPlainObj(raw)) return null;
        const grid = sanitizeGrid(raw.grid);
        if (!grid) return null;
        if (!Array.isArray(raw.tray) || raw.tray.length !== 3) return null;
        const tray = raw.tray.map((p) => sanitizePiece(p));
        if (tray.some((p) => p === null)) return null;
        const score = safeInt(raw.score, 0, 0, 999999999);
        const hasBlocks = grid.some((row) => row.some((cell) => cell !== -1));
        const hasUnusedPiece = tray.some((p) => !p.used);
        if (!hasBlocks && score === 0 && !hasUnusedPiece) return null;
        return {
          grid,
          tray,
          score,
          combo: safeInt(raw.combo, 0, 0, 999),
          comboBestRank: safeInt(raw.comboBestRank, 0, 0, 10),
          streakTurnsLeft: safeInt(raw.streakTurnsLeft, 0, 0, 10),
          handsDealt: safeInt(raw.handsDealt, 0, 0, 999999),
          revivesUsed: safeInt(raw.revivesUsed, 0, 0, 10),
          adRevivesUsed: safeInt(raw.adRevivesUsed, 0, 0, 10),
          runDragonExp: safeInt(raw.runDragonExp, 0, 0, 10000000),
          runDragonExpById: sanitizeRunDragonExpById(raw.runDragonExpById),
          runDragonStartById: sanitizeRunDragonStartById(raw.runDragonStartById),
          runBestAtStart: safeInt(raw.runBestAtStart, 0, 0, 999999999),
          runGoldEarned: safeInt(raw.runGoldEarned, 0, 0, 999999999),
          runMaxCombo: safeInt(raw.runMaxCombo, 0, 0, 999),
          isGameOver: Boolean(raw.isGameOver)
        };
      }

      function sanitizeRunDragonExpById(raw) {
        const out = {};
        if (!isPlainObj(raw)) return out;
        for (const k of Object.keys(raw)) {
          if (!PET_MAP[k]) continue;
          const v = safeInt(raw[k], 0, 0, 10000000);
          if (v > 0) out[k] = v;
        }
        return out;
      }

      function sanitizeRunDragonStartById(raw) {
        const out = {};
        if (!isPlainObj(raw)) return out;
        for (const k of Object.keys(raw)) {
          if (!PET_MAP[k] || !isPlainObj(raw[k])) continue;
          out[k] = {
            level: safeInt(raw[k].level, 1, 1, 50),
            exp: Math.max(0, Number(raw[k].exp) || 0)
          };
        }
        return out;
      }

      function captureRunDragonStartSnapshot() {
        const out = {};
        const pets = state.unlockedPets || {};
        for (const k of Object.keys(pets)) {
          if (!PET_MAP[k] || !pets[k]) continue;
          out[k] = {
            level: safeInt(pets[k].level, 1, 1, 50),
            exp: Math.max(0, Number(pets[k].exp) || 0)
          };
        }
        return out;
      }

      function calcTotalDragonExp(level, exp) {
        const lv = Math.max(1, Math.min(50, Math.round(Number(level) || 1)));
        let total = 0;
        for (let l = 1; l < lv; l++) total += (EXP_TO_NEXT[l] || 0);
        if (lv < 50) total += Math.max(0, Number(exp) || 0);
        return total;
      }

      function expTotalToLevelAndExp(total) {
        let rem = Math.max(0, Number(total) || 0);
        let lv = 1;
        while (lv < 50) {
          const need = Math.max(1, EXP_TO_NEXT[lv] || 1);
          if (rem + 1e-6 >= need) {
            rem = Math.max(0, rem - need);
            lv += 1;
          } else {
            break;
          }
        }
        if (lv >= 50) return { level: 50, exp: 0, need: 1 };
        return { level: lv, exp: rem, need: Math.max(1, EXP_TO_NEXT[lv] || 1) };
      }

      function isDragonMaxLevel(petId) {
        const rec = state.unlockedPets && state.unlockedPets[petId];
        return Boolean(rec && Math.round(Number(rec.level) || 1) >= 50);
      }

      function startGameOverAnim() {
        const runExpMap = (state.runDragonExpById && typeof state.runDragonExpById === 'object') ? state.runDragonExpById : {};
        const startMap = (state.runDragonStartById && typeof state.runDragonStartById === 'object') ? state.runDragonStartById : {};
        const petsObj = (state.unlockedPets && typeof state.unlockedPets === 'object') ? state.unlockedPets : {};

        // Show all 5 dragons: unlocked dragons sorted by earned EXP desc, then locked dragons (0 EXP, unlock box)
        const allIds = PETS.map((p) => p.id);
        const ownedIds = allIds
          .filter((pid) => Boolean(petsObj[pid]))
          .sort((a, b) => (Number(runExpMap[b]) || 0) - (Number(runExpMap[a]) || 0));
        const lockedIds = allIds.filter((pid) => !petsObj[pid]);
        const orderedIds = [...ownedIds, ...lockedIds];

        const entries = orderedIds.map((pid) => {
          const rec = petsObj[pid];
          if (rec) {
            const wasAlreadyMax = Boolean(startMap[pid] && Math.round(Number(startMap[pid].level) || 1) >= 50);
            const gain = wasAlreadyMax ? 0 : Math.max(0, Math.round(Number(runExpMap[pid]) || 0));
            const endLv = Math.max(1, Math.min(50, Math.round(Number(rec.level) || 1)));
            const endExp = endLv >= 50 ? 0 : Math.max(0, Number(rec.exp) || 0);
            const endTotal = calcTotalDragonExp(endLv, endExp);
            let startTotal = endTotal;
            let startLv = endLv;
            let startExp = endExp;
            if (gain > 0 && startMap[pid]) {
              startLv = Math.max(1, Math.min(50, Math.round(Number(startMap[pid].level) || 1)));
              startExp = startLv >= 50 ? 0 : Math.max(0, Number(startMap[pid].exp) || 0);
              startTotal = Math.min(endTotal, calcTotalDragonExp(startLv, startExp));
              const sDecoded = expTotalToLevelAndExp(startTotal);
              startLv = sDecoded.level;
              startExp = sDecoded.exp;
            } else if (gain > 0 && endLv < 50) {
              const approxAdded = Math.max(0, gain * (typeof isDragonBuffed === 'function' && isDragonBuffed(pid) ? 1.1 : 1));
              startTotal = Math.max(0, endTotal - approxAdded);
              const sDecoded = expTotalToLevelAndExp(startTotal);
              startLv = sDecoded.level;
              startExp = sDecoded.exp;
            }
            return {
              pid,
              gain,
              isOwned: true,
              startLv,
              startExp,
              endLv,
              endExp,
              startTotal,
              endTotal,
              leveledUp: endLv > startLv
            };
          } else {
            return {
              pid,
              gain: 0,
              isOwned: false,
              startLv: 1,
              startExp: 0,
              endLv: 1,
              endExp: 0,
              startTotal: 0,
              endTotal: 0,
              leveledUp: false
            };
          }
        });

        const n = entries.length;
        const expStart = 0.10;
        const expWindow = n > 0 ? Math.min(1.48, Math.max(0.42, n * 0.32)) : 0;
        const perDragon = n > 0 ? expWindow / n : 0;
        const runGold = Math.max(0, Math.round(Number(state.runGoldEarned) || 0));
        const goldStart = 0.08;
        const goldDur = runGold <= 0 ? 0 : Math.min(1.12, Math.max(0.42, 0.32 + runGold * 0.015));
        const totalDur = 1.90;
        const instant = Boolean(REDUCED_MOTION);

        state.goAnim = {
          elapsed: instant ? totalDur : 0,
          done: instant,
          totalDur,
          expStart,
          perDragon,
          expWindow,
          goldStart,
          goldDur,
          runGold,
          lastGoldInt: instant ? runGold : 0,
          leveledPlayed: {},
          entries
        };
      }

      function stopGameOverAnim() {
        try { sound.stopGoldTick(); } catch (_) {}
        if (!state.goAnim) return;
        state.goAnim.done = true;
        state.goAnim.elapsed = state.goAnim.totalDur || 1.90;
        state.goAnim.lastGoldInt = state.goAnim.runGold || 0;
      }

      function serializeActiveMatch() {
        if (state.introPhase !== 'NONE' || !Array.isArray(state.grid) || state.grid.length !== GRID_SIZE) {
          return null;
        }
        if (!Array.isArray(state.tray) || state.tray.length !== 3 || state.tray.some((p) => !p || !Array.isArray(p.cells))) {
          return null;
        }
        // Do not overwrite ongoing match with a blank finished board when Game Over modal is shown
        if (state.modal === 'GAME_OVER') return null;
        const hasBlocks = state.grid.some((row) => Array.isArray(row) && row.some((c) => c !== -1));
        if (!hasBlocks && state.score === 0) return null;
        return {
          grid: state.grid.map((row) => row.slice()),
          tray: state.tray.map((p) => ({
            cells: p.cells.map((pt) => [pt[0], pt[1]]),
            color: p.color,
            rows: p.rows,
            cols: p.cols,
            used: Boolean(p.used),
            rotatable: p.rotatable !== false
          })),
          score: safeInt(state.score, 0, 0, 999999999),
          combo: safeInt(state.combo, 0, 0, 999),
          comboBestRank: safeInt(state.comboBestRank, 0, 0, 10),
          streakTurnsLeft: safeInt(state.streakTurnsLeft, 0, 0, 10),
          handsDealt: safeInt(state.handsDealt, 0, 0, 999999),
          revivesUsed: safeInt(state.revivesUsed, 0, 0, 10),
          adRevivesUsed: safeInt(state.adRevivesUsed, 0, 0, 10),
          runDragonExp: safeInt(state.runDragonExp, 0, 0, 10000000),
          runDragonExpById: sanitizeRunDragonExpById(state.runDragonExpById),
          runDragonStartById: sanitizeRunDragonStartById(state.runDragonStartById),
          runBestAtStart: safeInt(state.runBestAtStart, 0, 0, 999999999),
          runGoldEarned: safeInt(state.runGoldEarned, 0, 0, 999999999),
          runMaxCombo: safeInt(state.runMaxCombo, 0, 0, 999),
          isGameOver: false
        };
      }

      function restoreMatchOrReset() {
        const snap = sanitizeActiveMatch(state.savedMatch);
        state.savedMatch = null;
        if (!snap) {
          resetGame();
          return false;
        }
        state.grid = snap.grid;
        state.frost = emptyFrost();
        state.cellBounce = emptyBounce();
        state.tray = snap.tray;
        state.score = snap.score;
        state.displayScore = snap.score;
        state.combo = snap.combo;
        state.comboBestRank = snap.comboBestRank;
        state.streakTurnsLeft = snap.streakTurnsLeft;
        state.handsDealt = snap.handsDealt;
        state.revivesUsed = snap.revivesUsed;
        state.adRevivesUsed = snap.adRevivesUsed;
        state.runDragonExp = snap.runDragonExp;
        state.runDragonExpById = sanitizeRunDragonExpById(snap.runDragonExpById);
        state.runDragonStartById = sanitizeRunDragonStartById(snap.runDragonStartById);
        state.goAnim = null;
        state.runBestAtStart = Math.max(snap.runBestAtStart, 0);
        state.runGoldEarned = snap.runGoldEarned || 0;
        state.runMaxCombo = snap.runMaxCombo || 0;
        state.petSkillCounter = 0;
        state.idleTime = 0;
        state.hintMove = null;
        state.modal = 'NONE';
        state.gameOverDelay = 0;
        state.bombMode = false;
        state.bombHover = null;
        state.particles = [];
        state.orbs = [];
        state.dragonCine = null;
        state.vortexBlocks = [];
        state.scorchedCells = [];
        state.projectiles = [];
        state.lightnings = [];
        state.beams = [];
        state.shockwaves = [];
        state.floatingTexts = [];
        state.outerArcs = [];
        state.auraBurst = 0;
        state.hitStopTimer = 0;
        state.drag = null;
        state.returning = null;
        state.shakeTime = 0;
        // If every piece in restored tray was already used, deal a fresh hand cleanly
        if (state.tray.every((p) => p.used)) {
          refillTray(false);
        }
        return true;
      }

      function getGuestSave() {
        return safeParseSaveKey(GUEST_SAVE_KEY) || safeParseSaveKey(`${GUEST_SAVE_KEY}_bak`);
      }

      function clearGuestSave() {
        try { localStorage.removeItem(GUEST_SAVE_KEY); } catch (_) {}
        try { localStorage.removeItem(`${GUEST_SAVE_KEY}_bak`); } catch (_) {}
      }

      function _writeSaveWithBackup(key, obj) {
        const json = JSON.stringify(obj);
        localStorage.setItem(key, json);
        try { localStorage.setItem(`${key}_bak`, json); } catch (_) {}
      }

      function loadGuestProgress() {
        try {
          const data = getGuestSave();
          if (!data) return false;
          state.introGuestMode = true;
          state.bestScore = safeInt(data.bestScore, 0, 0, 999999999);
          state.gold = safeInt(data.gold, 0, 0, 999999999);
          state.displayGold = state.gold;
          const cleanPets = sanitizePetsMap(data.unlockedPets);
          state.unlockedPets = cleanPets;
          state.pendingDragonExp = sanitizePendingExpMap(data.pendingDragonExp, cleanPets);
          state.eggCharge = safeInt(data.eggCharge, 0, 0, 10000);
          state.eggDisplayCharge = state.eggCharge;
          state.eggTotalHatched = safeInt(data.eggTotalHatched, 0, 0, 99999);
          state.foods = sanitizeFoodsMap(data.foods);
          state.savedMatch = sanitizeActiveMatch(data.activeMatch);
          if (data.selectedHero === 'helaine' || data.selectedHero === 'ban') {
            state.selectedHero = data.selectedHero;
          }
          state.heroConfirmedV6 = Boolean(data.heroConfirmedV6);
          if (state.heroConfirmedV6 || Object.keys(state.unlockedPets).length > 0) {
            ensureHeroStarterDragons(state.selectedHero);
          }
          if (data.lastDragonId && PET_MAP[data.lastDragonId]) state.lastDragonId = data.lastDragonId;
          state.hasNewPet = Boolean(data.hasNewPet);
          state.freeBombs = safeInt(data.freeBombs, 0, 0, 99999);
          state.freeRefreshes = safeInt(data.freeRefreshes, 0, 0, 99999);
          state.freeSummons = safeInt(data.freeSummons, 0, 0, 99999);
          state.freeRevives = safeInt(data.freeRevives, 0, 0, 99999);
          state.redeemedCodes = isPlainObj(data.redeemedCodes) ? data.redeemedCodes : {};
          state.tutorialDone = Boolean(data.tutorialDone);
          state.introDone = Boolean(data.introDone);
          state.introPostAuthDone = Boolean(data.introPostAuthDone);
          if (typeof data.guestNickname === 'string') state.guestNickname = data.guestNickname.slice(0, 32);
          if (typeof data.blockStyle === 'string') setBlockStyle(data.blockStyle, false);
          if (data.blockStyleChosen) markBlockStyleChosen();
          if (data.lang && I18N[data.lang]) state.lang = data.lang;
          sound.muted = Boolean(data.muted);
          sound.musicMuted = Boolean(data.musicMuted);
          state.vibrationEnabled = data.vibrationEnabled !== false;
          state.dailyDate = typeof data.dailyDate === 'string' ? data.dailyDate : '';
          state.dailyQuestSalt = safeInt(data.dailyQuestSalt, 0, 0, 999999);
          state.dailyQuests = Array.isArray(data.dailyQuests) ? data.dailyQuests : [];
          state.streakDay = Math.max(1, Math.min(7, safeInt(data.streakDay, 1, 1, 7)));
          state.streakLastClaimDate = typeof data.streakLastClaimDate === 'string' ? data.streakLastClaimDate : '';
          state.streakClaimedDays = isPlainObj(data.streakClaimedDays) ? data.streakClaimedDays : {};
          state.pvpTickets = safeInt(data.pvpTickets, PVP_DAILY_FREE_TICKETS, 0, PVP_TICKET_BONUS_CAP);
          state.pvpDailyAllowance = Math.max(PVP_DAILY_FREE_TICKETS, Math.min(PVP_TICKET_AD_MAX, safeInt(data.pvpDailyAllowance, PVP_DAILY_FREE_TICKETS)));
          state.pvpTicketDate = typeof data.pvpTicketDate === 'string' ? data.pvpTicketDate : '';
          state.aiTacticsUsedToday = safeInt(data.aiTacticsUsedToday, 0, 0, 10);
          state.aiTacticsDate = typeof data.aiTacticsDate === 'string' ? data.aiTacticsDate : '';
          state.arenaRefreshUsedToday = safeInt(data.arenaRefreshUsedToday, 0, 0, 3);
          state.arenaRefreshNextAt = Math.max(0, Number(data.arenaRefreshNextAt) || 0);
          state.arenaRefreshDate = typeof data.arenaRefreshDate === 'string' ? data.arenaRefreshDate : '';
          state.arenaMatchesToday = safeInt(data.arenaMatchesToday, 0, 0, ARENA_DAILY_MATCH_LIMIT);
          state.arenaMatchesDate = typeof data.arenaMatchesDate === 'string' ? data.arenaMatchesDate : '';
          state.activeArenaElement = typeof data.activeArenaElement === 'string' ? data.activeArenaElement : '';
          state.seasonId = typeof data.seasonId === 'string' ? data.seasonId : '';
          state.seasonXp = safeInt(data.seasonXp, 0, 0, 10000000);
          state.hasRoyalPass = Boolean(data.hasRoyalPass);
          state.seasonClaimedFree = isPlainObj(data.seasonClaimedFree) ? data.seasonClaimedFree : {};
          state.seasonClaimedRoyal = isPlainObj(data.seasonClaimedRoyal) ? data.seasonClaimedRoyal : {};
          state.seasonRoyalFallback = isPlainObj(data.seasonRoyalFallback) ? data.seasonRoyalFallback : {};
          state.seasonMissions = Array.isArray(data.seasonMissions) ? data.seasonMissions : [];
          {
            const rawOwned = isPlainObj(data.ownedCostumes) ? data.ownedCostumes : {};
            const rawEq = isPlainObj(data.equippedCostumes) ? data.equippedCostumes : {};
            state.ownedCostumes = {
              helaine: { default: true, ...(isPlainObj(rawOwned.helaine) ? rawOwned.helaine : {}) },
              ban: { default: true, ...(isPlainObj(rawOwned.ban) ? rawOwned.ban : {}) }
            };
            state.equippedCostumes = {
              helaine: typeof rawEq.helaine === 'string' && rawEq.helaine ? rawEq.helaine : 'default',
              ban: typeof rawEq.ban === 'string' && rawEq.ban ? rawEq.ban : 'default'
            };
          }
          state.costumeShards = safeInt(data.costumeShards, 0, 0, 100000);
          state.costumeShardGiftClaimed = Boolean(data.costumeShardGiftClaimed);
          state.foodBoughtDate = typeof data.foodBoughtDate === 'string' ? data.foodBoughtDate : '';
          state.foodBoughtToday = sanitizeFoodsMap(data.foodBoughtToday);
          state.foodAdNextAt = Math.max(0, Number(data.foodAdNextAt) || 0);
          state.welcomePackPurchased = Boolean(data.welcomePackPurchased);
          {
            const rawSt = Number(data.welcomePackStage);
            state.welcomePackStage = Number.isFinite(rawSt) && rawSt >= 0
              ? Math.min(2, Math.floor(rawSt))
              : (state.welcomePackPurchased ? 1 : 0);
          }
          state.noAdsPurchased = Boolean(data.noAdsPurchased);
          if (isPlainObj(data.stats)) {
            const rawHeroMax = isPlainObj(data.stats.heroMaxLevels) ? data.stats.heroMaxLevels : {};
            state.stats = {
              totalBlocks: safeInt(data.stats.totalBlocks, 0),
              totalLines: safeInt(data.stats.totalLines, 0),
              bestCombo: safeInt(data.stats.bestCombo, 0),
              totalFrostBroken: safeInt(data.stats.totalFrostBroken, 0),
              totalDragons: safeInt(data.stats.totalDragons, 0),
              totalBombs: safeInt(data.stats.totalBombs, 0),
              totalFeeds: safeInt(data.stats.totalFeeds, 0),
              totalLegendCombos: safeInt(data.stats.totalLegendCombos, 0),
              bestStreak: safeInt(data.stats.bestStreak, 0),
              arenaWins: safeInt(data.stats.arenaWins, 0),
              heroMaxLevels: {
                helaine: Math.max(1, safeInt(rawHeroMax.helaine, 1, 1, 100)),
                ban: Math.max(1, safeInt(rawHeroMax.ban, 1, 1, 100))
              }
            };
          }
          state.heroLevel = Math.max(1, Math.min(100, safeInt(data.heroLevel, 1, 1, 100)));
          state.heroExp = safeInt(data.heroExp, 0, 0, 100000000);
          state.heroAlloc = normalizeAlloc(data.heroAlloc, HERO_STAT_SOFT_CAP);
          if (isPlainObj(data.heroProgress)) {
            const hp = data.heroProgress;
            state.heroProgress = {
              helaine: {
                level: Math.max(1, Math.min(100, safeInt(hp.helaine && hp.helaine.level, 1, 1, 100))),
                exp: safeInt(hp.helaine && hp.helaine.exp, 0, 0, 100000000),
                alloc: normalizeAlloc(hp.helaine && hp.helaine.alloc, HERO_STAT_SOFT_CAP)
              },
              ban: {
                level: Math.max(1, Math.min(100, safeInt(hp.ban && hp.ban.level, 1, 1, 100))),
                exp: safeInt(hp.ban && hp.ban.exp, 0, 0, 100000000),
                alloc: normalizeAlloc(hp.ban && hp.ban.alloc, HERO_STAT_SOFT_CAP)
              }
            };
          }
          if (state.stats && state.stats.heroMaxLevels) {
            if (state.stats.heroMaxLevels.helaine >= 100 || (state.heroProgress && state.heroProgress.helaine && state.heroProgress.helaine.level >= 100)) {
              state.ownedCostumes.helaine.mod_helaine = true;
            }
            if (state.stats.heroMaxLevels.ban >= 100 || (state.heroProgress && state.heroProgress.ban && state.heroProgress.ban.level >= 100)) {
              state.ownedCostumes.ban.rider_ban = true;
            }
          }
          state.equippedCostumes = {
            helaine: state.equippedCostumes.helaine !== 'default' && (state.ownedCostumes.helaine[state.equippedCostumes.helaine] || (typeof isHeroCostumeOwned === 'function' && isHeroCostumeOwned('helaine', state.equippedCostumes.helaine))) ? state.equippedCostumes.helaine : 'default',
            ban: state.equippedCostumes.ban !== 'default' && (state.ownedCostumes.ban[state.equippedCostumes.ban] || (typeof isHeroCostumeOwned === 'function' && isHeroCostumeOwned('ban', state.equippedCostumes.ban))) ? state.equippedCostumes.ban : 'default'
          };
          if (Array.isArray(data.pvpTeam)) {
            state.pvpTeam = data.pvpTeam.filter((id) => PET_MAP[id] && state.unlockedPets[id]).slice(0, 3);
          }
          if (Array.isArray(data.pvpTeamDef)) {
            state.pvpTeamDef = data.pvpTeamDef.filter((id) => PET_MAP[id] && state.unlockedPets[id]).slice(0, 3);
          }
          state.claimedBadges = isPlainObj(data.claimedBadges) ? data.claimedBadges : {};
          state.badgeTiers = isPlainObj(data.badgeTiers) ? data.badgeTiers : {};
          return true;
        } catch (_) {
          return false;
        }
      }

      function mergeGuestProgressIntoCurrentState(guest) {
        if (!isPlainObj(guest)) return false;
        const guestPets = sanitizePetsMap(guest.unlockedPets);
        const guestMatch = sanitizeActiveMatch(guest.activeMatch);
        const guestBest = safeInt(guest.bestScore, 0, 0, 999999999);
        const guestGold = safeInt(guest.gold, 0, 0, 999999999);
        const guestEgg = safeInt(guest.eggCharge, 0, 0, 10000);
        const guestHatched = safeInt(guest.eggTotalHatched, 0, 0, 99999);
        const hasMeaningfulGuestData = Boolean(
          guest.guestHasProgress ||
          guestBest > 0 ||
          guestGold > 0 ||
          Object.keys(guestPets).length > 0 ||
          guestEgg > 0 ||
          guestHatched > 0 ||
          guestMatch
        );
        if (!hasMeaningfulGuestData) return false;

        state.bestScore = Math.max(safeInt(state.bestScore, 0), guestBest);
        if (!state.unlimitedGold) {
          state.gold = safeInt(state.gold, 0) + guestGold;
          state.displayGold = state.gold;
        }
        // Merge unlocked dragons non-destructively (keep highest level / exp / count per dragon)
        if (!isPlainObj(state.unlockedPets)) state.unlockedPets = {};
        for (const [pid, gRec] of Object.entries(guestPets)) {
          const cur = state.unlockedPets[pid];
          if (!cur) {
            state.unlockedPets[pid] = gRec;
          } else {
            const curScore = safeInt(cur.level, 1, 1, 50) * 1000000 + safeInt(cur.exp, 0);
            const gScore = safeInt(gRec.level, 1, 1, 50) * 1000000 + safeInt(gRec.exp, 0);
            state.unlockedPets[pid] = {
              level: gScore >= curScore ? gRec.level : cur.level,
              exp: gScore >= curScore ? gRec.exp : cur.exp,
              count: Math.max(safeInt(cur.count, 1, 1), safeInt(gRec.count, 1, 1)),
              alloc: gScore >= curScore ? gRec.alloc : normalizeAlloc(cur.alloc, DRAGON_STAT_SOFT_CAP)
            };
          }
        }
        // Merge pending dragon EXP
        const guestPending = sanitizePendingExpMap(guest.pendingDragonExp, state.unlockedPets);
        if (!isPlainObj(state.pendingDragonExp)) state.pendingDragonExp = {};
        for (const [pid, expVal] of Object.entries(guestPending)) {
          if (!state.unlockedPets[pid]) {
            state.pendingDragonExp[pid] = safeInt(state.pendingDragonExp[pid], 0) + expVal;
          }
        }
        state.eggCharge = Math.max(safeInt(state.eggCharge, 0), guestEgg);
        state.eggDisplayCharge = state.eggCharge;
        state.eggTotalHatched = Math.max(safeInt(state.eggTotalHatched, 0), guestHatched);
        // Merge foods additively
        if (isPlainObj(guest.foods)) {
          const gf = sanitizeFoodsMap(guest.foods);
          if (!isPlainObj(state.foods)) state.foods = { berry: 0, steak: 0, elixir: 0, heart_elixir: 0 };
          state.foods.berry = safeInt(state.foods.berry, 0) + gf.berry;
          state.foods.steak = safeInt(state.foods.steak, 0) + gf.steak;
          state.foods.elixir = safeInt(state.foods.elixir, 0) + gf.elixir;
          state.foods.heart_elixir = safeInt(state.foods.heart_elixir, 0) + gf.heart_elixir;
        }
        // Merge hero progress (keep highest level/exp per hero)
        if (isPlainObj(guest.heroProgress)) {
          if (!isPlainObj(state.heroProgress)) {
            state.heroProgress = {
              helaine: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } },
              ban: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } }
            };
          }
          for (const hKey of ['helaine', 'ban']) {
            const gH = guest.heroProgress[hKey];
            if (!isPlainObj(gH)) continue;
            const cH = state.heroProgress[hKey] || { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } };
            const gScore = safeInt(gH.level, 1, 1, 100) * 10000000 + safeInt(gH.exp, 0);
            const cScore = safeInt(cH.level, 1, 1, 100) * 10000000 + safeInt(cH.exp, 0);
            if (gScore > cScore) {
              state.heroProgress[hKey] = {
                level: safeInt(gH.level, 1, 1, 100),
                exp: safeInt(gH.exp, 0),
                alloc: normalizeAlloc(gH.alloc, HERO_STAT_SOFT_CAP)
              };
            }
          }
        }
        // Merge badge tiers & stats non-destructively (keep max)
        if (isPlainObj(guest.badgeTiers)) {
          if (!isPlainObj(state.badgeTiers)) state.badgeTiers = {};
          for (const [bKey, bVal] of Object.entries(guest.badgeTiers)) {
            state.badgeTiers[bKey] = Math.max(safeInt(state.badgeTiers[bKey], 0, 0, 5), safeInt(bVal, 0, 0, 5));
          }
        }
        if (isPlainObj(guest.claimedBadges)) {
          if (!isPlainObj(state.claimedBadges)) state.claimedBadges = {};
          Object.assign(state.claimedBadges, guest.claimedBadges);
        }
        if (isPlainObj(guest.stats)) {
          if (!isPlainObj(state.stats)) state.stats = { heroMaxLevels: { helaine: 1, ban: 1 } };
          for (const sk of ['totalBlocks', 'totalLines', 'bestCombo', 'totalFrostBroken', 'totalDragons', 'totalBombs', 'totalFeeds', 'totalLegendCombos', 'bestStreak', 'arenaWins']) {
            state.stats[sk] = Math.max(safeInt(state.stats[sk], 0), safeInt(guest.stats[sk], 0));
          }
        }
        // Merge consumables & season progress
        state.freeBombs = Math.max(safeInt(state.freeBombs, 0), safeInt(guest.freeBombs, 0));
        state.freeRefreshes = Math.max(safeInt(state.freeRefreshes, 0), safeInt(guest.freeRefreshes, 0));
        state.freeSummons = Math.max(safeInt(state.freeSummons, 0), safeInt(guest.freeSummons, 0));
        state.freeRevives = Math.max(safeInt(state.freeRevives, 0), safeInt(guest.freeRevives, 0));
        state.costumeShards = Math.max(safeInt(state.costumeShards, 0), safeInt(guest.costumeShards, 0));
        state.seasonXp = Math.max(safeInt(state.seasonXp, 0), safeInt(guest.seasonXp, 0));
        // Preserve ongoing guest match if the target account has no saved match
        if (!state.savedMatch && guestMatch) {
          state.savedMatch = guestMatch;
        }
        if (!state.selectedHero && (guest.selectedHero === 'ban' || guest.selectedHero === 'helaine')) {
          state.selectedHero = guest.selectedHero;
        }
        if (guest.blockStyle && typeof setBlockStyle === 'function' && !hasChosenBlockStyle()) {
          setBlockStyle(guest.blockStyle, false);
        }
        return true;
      }

      function saveProgress() {
        try {
          // Always persist harmless UI language choice separately
          try { localStorage.setItem('blok8x8_lang_pref', state.lang); } catch (_) {}
          const activeMatch = serializeActiveMatch();
          const activeUser = window.DragonsAuth && typeof window.DragonsAuth.getUser === 'function'
            ? window.DragonsAuth.getUser()
            : null;
          if (!activeUser || !activeUser.uid) {
            // Persist FULL guest progress locally with backup snapshot (never lose progress on Android WebView kill)
            const hasPets = isPlainObj(state.unlockedPets) && Object.keys(state.unlockedPets).length > 0;
            const hasBadges = isPlainObj(state.badgeTiers) && Object.values(state.badgeTiers).some((v) => Number(v) > 0);
            const hasProgress = Boolean(
              state.introGuestMode || state.introDone || state.bestScore > 0 || state.gold > 0 || hasPets || activeMatch || hasBadges || state.eggCharge > 0 || state.heroLevel > 1 || state.heroExp > 0
            );
            if (hasProgress) {
              if (typeof syncActiveHeroToProgress === 'function') syncActiveHeroToProgress();
              const guestPayload = {
                guestHasProgress: Boolean(state.bestScore > 0 || state.gold > 0 || hasPets || activeMatch || state.eggCharge > 0 || hasBadges || state.heroLevel > 1),
                bestScore: safeInt(state.bestScore, 0, 0, 999999999),
                gold: safeInt(state.gold, 0, 0, 999999999),
                unlockedPets: sanitizePetsMap(state.unlockedPets),
                pendingDragonExp: sanitizePendingExpMap(state.pendingDragonExp, state.unlockedPets),
                eggCharge: safeInt(state.eggCharge, 0, 0, 10000),
                eggTotalHatched: safeInt(state.eggTotalHatched, 0, 0, 99999),
                hasNewPet: Boolean(state.hasNewPet),
                lastDragonId: state.lastDragonId || null,
                freeBombs: safeInt(state.freeBombs, 0, 0, 99999),
                freeRefreshes: safeInt(state.freeRefreshes, 0, 0, 99999),
                freeSummons: safeInt(state.freeSummons, 0, 0, 99999),
                freeRevives: safeInt(state.freeRevives, 0, 0, 99999),
                redeemedCodes: state.redeemedCodes || {},
                foods: sanitizeFoodsMap(state.foods),
                foodBoughtDate: state.foodBoughtDate || '',
                foodBoughtToday: sanitizeFoodsMap(state.foodBoughtToday),
                foodAdNextAt: Math.max(0, Number(state.foodAdNextAt) || 0),
                welcomePackPurchased: Boolean(state.welcomePackPurchased),
                welcomePackStage: Math.min(2, Math.max(0, Math.floor(Number(state.welcomePackStage) || 0))),
                noAdsPurchased: Boolean(state.noAdsPurchased),
                activeMatch,
                selectedHero: (state.selectedHero === 'helaine' || state.selectedHero === 'ban') ? state.selectedHero : null,
                heroConfirmedV6: Boolean(state.heroConfirmedV6),
                heroLevel: safeInt(state.heroLevel, 1, 1, 100),
                heroExp: safeInt(state.heroExp, 0, 0, 100000000),
                heroAlloc: state.heroAlloc,
                heroProgress: state.heroProgress,
                dailyDate: state.dailyDate || '',
                dailyQuestSalt: safeInt(state.dailyQuestSalt, 0),
                dailyQuests: Array.isArray(state.dailyQuests) ? state.dailyQuests : [],
                streakDay: state.streakDay || 1,
                streakLastClaimDate: state.streakLastClaimDate || '',
                streakClaimedDays: state.streakClaimedDays || {},
                pvpTickets: safeInt(state.pvpTickets, PVP_DAILY_FREE_TICKETS, 0, PVP_TICKET_BONUS_CAP),
                pvpDailyAllowance: state.pvpDailyAllowance || PVP_DAILY_FREE_TICKETS,
                pvpTicketDate: state.pvpTicketDate || '',
                aiTacticsUsedToday: safeInt(state.aiTacticsUsedToday, 0, 0, 10),
                aiTacticsDate: state.aiTacticsDate || '',
                arenaRefreshUsedToday: safeInt(state.arenaRefreshUsedToday, 0, 0, 3),
                arenaRefreshNextAt: Math.max(0, Number(state.arenaRefreshNextAt) || 0),
                arenaRefreshDate: state.arenaRefreshDate || '',
                arenaMatchesToday: safeInt(state.arenaMatchesToday, 0, 0, ARENA_DAILY_MATCH_LIMIT),
                arenaMatchesDate: state.arenaMatchesDate || '',
                activeArenaElement: typeof state.activeArenaElement === 'string' ? state.activeArenaElement : '',
                seasonId: state.seasonId || '',
                seasonXp: safeInt(state.seasonXp, 0),
                hasRoyalPass: Boolean(state.hasRoyalPass),
                seasonClaimedFree: state.seasonClaimedFree || {},
                seasonClaimedRoyal: state.seasonClaimedRoyal || {},
                seasonRoyalFallback: state.seasonRoyalFallback || {},
                seasonMissions: Array.isArray(state.seasonMissions) ? state.seasonMissions : [],
                ownedCostumes: state.ownedCostumes || { helaine: { default: true }, ban: { default: true } },
                equippedCostumes: state.equippedCostumes || { helaine: 'default', ban: 'default' },
                costumeShards: safeInt(state.costumeShards, 0, 0, 100000),
                costumeShardGiftClaimed: Boolean(state.costumeShardGiftClaimed),
                stats: state.stats || {},
                pvpTeam: Array.isArray(state.pvpTeam) ? state.pvpTeam.slice(0, 3) : [],
                pvpTeamDef: Array.isArray(state.pvpTeamDef) ? state.pvpTeamDef.slice(0, 3) : [],
                arenaPoints: safeInt(state.arenaPoints, 0),
                claimedBadges: state.claimedBadges || {},
                badgeTiers: state.badgeTiers || {},
                tutorialDone: Boolean(state.tutorialDone),
                introDone: Boolean(state.introDone),
                introPostAuthDone: Boolean(state.introPostAuthDone),
                guestNickname: state.guestNickname || '',
                blockStyle: activeBlockStyle,
                blockStyleChosen: Boolean(state.blockStyleChosen || hasChosenBlockStyle()),
                lang: state.lang,
                muted: sound.muted,
                musicMuted: sound.musicMuted,
                vibrationEnabled: state.vibrationEnabled,
                updatedAt: Date.now()
              };
              _writeSaveWithBackup(GUEST_SAVE_KEY, guestPayload);
            }
            return;
          }
          const payload = {
            bestScore: state.bestScore,
            gold: state.gold,
            unlimitedGold: state.unlimitedGold,
            unlockedPets: state.unlockedPets,
            pendingDragonExp: state.pendingDragonExp || {},
            activePetId: state.activePetId,
            petSkillCounter: state.petSkillCounter,
            eggCharge: state.eggCharge,
            eggTotalHatched: state.eggTotalHatched,
            muted: sound.muted,
            musicMuted: sound.musicMuted,
            vibrationEnabled: state.vibrationEnabled,
            lang: state.lang,
            selectedHero: state.selectedHero,
            heroConfirmedV6: state.heroConfirmedV6,
            lastDragonId: state.lastDragonId,
            freeBombs: state.freeBombs,
            freeRefreshes: state.freeRefreshes,
            freeSummons: state.freeSummons,
            freeRevives: state.freeRevives,
            adminUnlocked: state.adminUnlocked,
            blockStyle: activeBlockStyle,
            blockStyleChosen: Boolean(state.blockStyleChosen || hasChosenBlockStyle()),
            redeemedCodes: state.redeemedCodes,
            hasNewPet: state.hasNewPet,
            gameMode: 'ENDLESS',
            currentLevel: state.currentLevel,
            maxLevelCleared: state.maxLevelCleared,
            tutorialDone: state.tutorialDone,
            introDone: Boolean(state.introDone),
            introPostAuthDone: Boolean(state.introPostAuthDone),
            dailyDate: state.dailyDate,
            dailyQuestSalt: state.dailyQuestSalt,
            dailyQuests: state.dailyQuests,
            streakDay: state.streakDay,
            streakLastClaimDate: state.streakLastClaimDate,
            streakClaimedDays: state.streakClaimedDays,
            pvpTickets: state.pvpTickets,
            pvpDailyAllowance: state.pvpDailyAllowance,
            pvpTicketDate: state.pvpTicketDate,
            aiTacticsUsedToday: state.aiTacticsUsedToday,
            aiTacticsDate: state.aiTacticsDate,
            arenaRefreshUsedToday: state.arenaRefreshUsedToday,
            arenaRefreshNextAt: state.arenaRefreshNextAt,
            arenaRefreshDate: state.arenaRefreshDate,
            arenaMatchesToday: state.arenaMatchesToday,
            arenaMatchesDate: state.arenaMatchesDate,
            activeArenaElement: state.activeArenaElement,
            seasonId: state.seasonId,
            seasonXp: state.seasonXp,
            hasRoyalPass: state.hasRoyalPass,
            seasonClaimedFree: state.seasonClaimedFree,
            seasonClaimedRoyal: state.seasonClaimedRoyal,
            seasonRoyalFallback: state.seasonRoyalFallback,
            seasonMissions: state.seasonMissions,
            ownedCostumes: state.ownedCostumes,
            equippedCostumes: state.equippedCostumes,
            costumeShards: safeInt(state.costumeShards, 0, 0, 100000),
            costumeShardGiftClaimed: Boolean(state.costumeShardGiftClaimed),
            stats: state.stats,
            heroLevel: state.heroLevel,
            heroExp: state.heroExp,
            heroAlloc: state.heroAlloc,
            heroProgress: state.heroProgress,
            foods: state.foods,
            foodBoughtDate: state.foodBoughtDate,
            foodBoughtToday: state.foodBoughtToday,
            foodAdNextAt: state.foodAdNextAt,
            welcomePackPurchased: Boolean(state.welcomePackPurchased),
            welcomePackStage: Math.min(2, Math.max(0, Math.floor(Number(state.welcomePackStage) || 0))),
            noAdsPurchased: Boolean(state.noAdsPurchased),
            pvpTeam: state.pvpTeam,
            pvpTeamDef: state.pvpTeamDef,
            arenaPoints: Math.max(0, Math.floor(Number(state.arenaPoints) || 0)),
            claimedBadges: state.claimedBadges,
            badgeTiers: state.badgeTiers,
            activeMatch
          };
          _writeSaveWithBackup(`${SAVE_KEY}_${activeUser.uid}`, payload);
          if (typeof syncActiveHeroToProgress === 'function') syncActiveHeroToProgress();
          window.DragonsAuth.scheduleCloudSave(buildCloudSavePayload());
        } catch (_) {}
      }

      let _saveProgressTimer = null;
      let _saveProgressDirty = false;
      function scheduleSaveProgress(delayMs = 1200) {
        _saveProgressDirty = true;
        if (_saveProgressTimer) return;
        _saveProgressTimer = setTimeout(() => {
          _saveProgressTimer = null;
          if (_saveProgressDirty) {
            _saveProgressDirty = false;
            saveProgress();
          }
        }, delayMs);
      }
      function flushScheduledSave() {
        if (_saveProgressTimer) {
          clearTimeout(_saveProgressTimer);
          _saveProgressTimer = null;
        }
        if (_saveProgressDirty) {
          _saveProgressDirty = false;
          saveProgress();
        }
      }
      window.addEventListener('beforeunload', flushScheduledSave);
      window.addEventListener('pagehide', flushScheduledSave);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushScheduledSave();
      });

      function buildCloudSavePayload() {
        syncActiveHeroToProgress();
        const activeId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        return {
          selectedHero: activeId,
          heroConfirmedV6: Boolean(state.heroConfirmedV6),
          heroLevel: Math.max(1, Math.min(100, Math.floor(Number(state.heroLevel) || 1))),
          heroExp: Math.max(0, Math.floor(Number(state.heroExp) || 0)),
          heroAlloc: normalizeAlloc(state.heroAlloc, HERO_STAT_SOFT_CAP),
          heroProgress: {
            helaine: {
              level: Math.max(1, Math.min(100, Math.floor(Number(state.heroProgress.helaine?.level) || 1))),
              exp: Math.max(0, Math.floor(Number(state.heroProgress.helaine?.exp) || 0)),
              alloc: normalizeAlloc(state.heroProgress.helaine?.alloc, HERO_STAT_SOFT_CAP)
            },
            ban: {
              level: Math.max(1, Math.min(100, Math.floor(Number(state.heroProgress.ban?.level) || 1))),
              exp: Math.max(0, Math.floor(Number(state.heroProgress.ban?.exp) || 0)),
              alloc: normalizeAlloc(state.heroProgress.ban?.alloc, HERO_STAT_SOFT_CAP)
            }
          },
          bestScore: Math.max(0, Math.floor(Number(state.bestScore) || 0)),
          gold: Math.max(0, Math.floor(Number(state.gold) || 0)),
          unlockedPets: state.unlockedPets || {},
          eggCharge: Math.max(0, Math.floor(Number(state.eggCharge) || 0)),
          eggTotalHatched: Math.max(0, Math.floor(Number(state.eggTotalHatched) || 0)),
          lang: I18N[state.lang] ? state.lang : 'en',
          pvpTeam: Array.isArray(state.pvpTeam) ? state.pvpTeam.slice(0, 3) : [],
          pvpTeamDef: Array.isArray(state.pvpTeamDef) ? state.pvpTeamDef.slice(0, 3) : [],
          arenaPoints: Math.max(0, Math.floor(Number(state.arenaPoints) || 0)),
          foods: {
            berry: Math.max(0, Math.floor(Number(state.foods?.berry) || 0)),
            steak: Math.max(0, Math.floor(Number(state.foods?.steak) || 0)),
            elixir: Math.max(0, Math.floor(Number(state.foods?.elixir) || 0)),
            heart_elixir: Math.max(0, Math.floor(Number(state.foods?.heart_elixir) || 0))
          },
          maxLevelCleared: Math.max(0, Math.floor(Number(state.maxLevelCleared) || 0)),
          pvpTickets: Math.max(0, Math.floor(Number(state.pvpTickets) || 0)),
          seasonId: String(state.seasonId || '').slice(0, 32),
          seasonXp: Math.max(0, Math.floor(Number(state.seasonXp) || 0)),
          welcomePackPurchased: Boolean(state.welcomePackPurchased),
          welcomePackStage: Math.min(2, Math.max(0, Math.floor(Number(state.welcomePackStage) || 0))),
          noAdsPurchased: Boolean(state.noAdsPurchased),
          costumeShards: Math.max(0, Math.floor(Number(state.costumeShards) || 0)),
          costumeShardGiftClaimed: Boolean(state.costumeShardGiftClaimed)
        };
      }

      function syncActiveHeroToProgress() {
        if (!state.heroProgress) {
          state.heroProgress = {
            helaine: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } },
            ban: { level: 1, exp: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } }
          };
        }
        const activeId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        if (state.selectedHero === 'helaine' || state.selectedHero === 'ban') {
          state.heroProgress[activeId] = {
            level: Math.max(1, Math.min(100, Math.floor(Number(state.heroLevel) || 1))),
            exp: Math.max(0, Math.floor(Number(state.heroExp) || 0)),
            alloc: normalizeAlloc(state.heroAlloc, HERO_STAT_SOFT_CAP)
          };
        }
      }

      function applyCloudSaveToState(cloud) {
        if (!cloud || typeof cloud !== 'object') return;
        state.selectedHero = cloud.selectedHero === 'ban' ? 'ban' : 'helaine';
        state.heroConfirmedV6 = Boolean(cloud.heroConfirmedV6);
        state.heroLevel = Math.max(1, Math.min(100, Math.floor(Number(cloud.heroLevel) || 1)));
        state.heroExp = Math.max(0, Math.floor(Number(cloud.heroExp) || 0));
        state.heroAlloc = normalizeAlloc(cloud.heroAlloc, HERO_STAT_SOFT_CAP);
        const hp = cloud.heroProgress && typeof cloud.heroProgress === 'object' ? cloud.heroProgress : {};
        state.heroProgress = {
          helaine: {
            level: Math.max(1, Math.min(100, Math.floor(Number(hp.helaine?.level) || (state.selectedHero === 'helaine' ? state.heroLevel : 1)))),
            exp: Math.max(0, Math.floor(Number(hp.helaine?.exp) || (state.selectedHero === 'helaine' ? state.heroExp : 0))),
            alloc: normalizeAlloc(hp.helaine?.alloc || (state.selectedHero === 'helaine' ? state.heroAlloc : null), HERO_STAT_SOFT_CAP)
          },
          ban: {
            level: Math.max(1, Math.min(100, Math.floor(Number(hp.ban?.level) || (state.selectedHero === 'ban' ? state.heroLevel : 1)))),
            exp: Math.max(0, Math.floor(Number(hp.ban?.exp) || (state.selectedHero === 'ban' ? state.heroExp : 0))),
            alloc: normalizeAlloc(hp.ban?.alloc || (state.selectedHero === 'ban' ? state.heroAlloc : null), HERO_STAT_SOFT_CAP)
          }
        };
        state.bestScore = Math.max(0, Math.floor(Number(cloud.bestScore) || 0));
        state.gold = Math.max(0, Math.floor(Number(cloud.gold) || 0));
        state.displayGold = state.gold;
        state.unlockedPets = (cloud.unlockedPets && typeof cloud.unlockedPets === 'object') ? cloud.unlockedPets : {};
        state.pendingDragonExp = {};
        if (state.heroConfirmedV6 || Object.keys(state.unlockedPets).length > 0) {
          ensureHeroStarterDragons(state.selectedHero);
        }
        state.eggCharge = Math.max(0, Math.floor(Number(cloud.eggCharge) || 0));
        state.eggDisplayCharge = state.eggCharge;
        state.eggTotalHatched = Math.max(0, Math.floor(Number(cloud.eggTotalHatched) || 0));
        if (cloud.lang && I18N[cloud.lang]) state.lang = cloud.lang;
        state.pvpTeam = Array.isArray(cloud.pvpTeam) ? cloud.pvpTeam.slice(0, 3) : [];
        state.pvpTeamDef = Array.isArray(cloud.pvpTeamDef) ? cloud.pvpTeamDef.slice(0, 3) : [];
        state.arenaPoints = Math.max(0, Math.floor(Number(cloud.arenaPoints) || 0));
        if (cloud.foods && typeof cloud.foods === 'object') {
          state.foods = {
            berry: Math.max(0, Math.floor(Number(cloud.foods.berry) || 0)),
            steak: Math.max(0, Math.floor(Number(cloud.foods.steak) || 0)),
            elixir: Math.max(0, Math.floor(Number(cloud.foods.elixir) || 0)),
            heart_elixir: Math.max(0, Math.floor(Number(cloud.foods.heart_elixir) || 0))
          };
        }
        state.maxLevelCleared = Math.max(0, Math.floor(Number(cloud.maxLevelCleared) || 0));
        state.pvpTickets =
          cloud.pvpTickets != null && Number.isFinite(Number(cloud.pvpTickets))
            ? Math.max(0, Math.floor(Number(cloud.pvpTickets)))
            : PVP_DAILY_FREE_TICKETS;
        state.seasonId = typeof cloud.seasonId === 'string' ? cloud.seasonId : '';
        state.seasonXp = Math.max(0, Math.floor(Number(cloud.seasonXp) || 0));
        state.welcomePackPurchased = Boolean(state.welcomePackPurchased || cloud.welcomePackPurchased);
        {
          const localSt = Math.min(2, Math.max(0, Math.floor(Number(state.welcomePackStage) || 0)));
          const rawCloudSt = Number(cloud.welcomePackStage);
          const cloudSt = Number.isFinite(rawCloudSt) && rawCloudSt >= 0
            ? Math.min(2, Math.floor(rawCloudSt))
            : (cloud.welcomePackPurchased ? 1 : 0);
          state.welcomePackStage = Math.max(localSt, cloudSt, state.welcomePackPurchased ? 1 : 0);
        }
        state.noAdsPurchased = Boolean(state.noAdsPurchased || cloud.noAdsPurchased);
        state.costumeShards = Math.max(
          Math.max(0, Math.floor(Number(state.costumeShards) || 0)),
          Math.max(0, Math.floor(Number(cloud.costumeShards) || 0))
        );
        state.costumeShardGiftClaimed = Boolean(state.costumeShardGiftClaimed || cloud.costumeShardGiftClaimed);
        if (!state.stats || typeof state.stats !== 'object') {
          state.stats = {
            totalBlocks: 0, totalLines: 0, bestCombo: 0, totalFrostBroken: 0,
            totalDragons: 0, totalBombs: 0, totalFeeds: 0, totalLegendCombos: 0,
            bestStreak: 0, arenaWins: 0, heroMaxLevels: { helaine: 1, ban: 1 }
          };
        }
        if (!state.stats.heroMaxLevels) state.stats.heroMaxLevels = { helaine: 1, ban: 1 };
        state.stats.heroMaxLevels.helaine = Math.max(state.stats.heroMaxLevels.helaine || 1, state.heroProgress.helaine.level);
        state.stats.heroMaxLevels.ban = Math.max(state.stats.heroMaxLevels.ban || 1, state.heroProgress.ban.level);
        if (state.unlimitedGold) {
          state.gold = 999999;
          state.displayGold = 999999;
        }
        // Any existing cloud account has already passed onboarding — never show the first-launch intro.
        state.introDone = true;
        state.introPostAuthDone = true;
        state.introGuestMode = false;
        state.introPhase = 'NONE';
      }

      function resetLocalProgressForAccountSwitch() {
        state.bestScore = 0;
        state.gold = 0;
        state.displayGold = 0;
        state.unlimitedGold = false;
        state.score = 0;
        state.displayScore = 0;
        state.runDragonExp = 0;
        state.runDragonExpById = {};
        state.runDragonStartById = {};
        state.goAnim = null;
        state.runBestAtStart = 0;
        state.runGoldEarned = 0;
        state.runMaxCombo = 0;
        state.savedMatch = null;
        state.unlockedPets = {};
        state.activePetId = null;
        state.petSkillCounter = 0;
        state.lastDragonId = null;
        state.hasNewPet = false;
        state.eggCharge = 0;
        state.eggDisplayCharge = 0;
        state.eggTotalHatched = 0;
        state.eggMaxCharge = getEggMaxCharge();
        state.pendingDragonExp = {};
        state.dragonBarFlash = {};
        state.dragonBarGain = {};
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
        state.freeBombs = 0;
        state.freeRefreshes = 0;
        state.freeSummons = 0;
        state.freeRevives = 0;
        state.adminUnlocked = false;
        state.redeemedCodes = {};
        state.tutorialDone = false;
        state.introDone = false;
        state.introPostAuthDone = false;
        state.introPhase = 'NONE';
        state.introStep = 0;
        state.introEasyUntil = 0;
        state.introGiftCine = false;
        state.introMandatoryAuth = false;
        state.introPendingBlockPicker = false;
        state.guestNickname = '';
        state.nickOrigin = '';
        state.introTrapTimer = 0;
        state.introTrapPromptDelay = 0;
        state.firstGameOverAuthTimer = 0;
        state.firstGameOverAuthShown = false;
        state.dailyDate = '';
        state.dailyQuestSalt = 0;
        state.dailyQuests = [];
        state.streakDay = 1;
        state.streakLastClaimDate = '';
        state.streakClaimedDays = {};
        state.foods = { berry: 1, steak: 0, elixir: 0, heart_elixir: 0 };
        state.foodBoughtDate = '';
        state.foodBoughtToday = { berry: 0, steak: 0, elixir: 0 };
        state.foodAdNextAt = 0;
        state.welcomePackPurchased = false;
        state.welcomePackStage = 0;
        state.noAdsPurchased = false;
        state.pvpTeam = [];
        state.pvpTeamDef = [];
        state.arenaPoints = 0;
        state.pvpTickets = PVP_DAILY_FREE_TICKETS;
        state.pvpDailyAllowance = PVP_DAILY_FREE_TICKETS;
        state.pvpTicketDate = '';
        state.aiTacticsUsedToday = 0;
        state.aiTacticsDate = '';
        state.arenaRefreshUsedToday = 0;
        state.arenaRefreshNextAt = 0;
        state.arenaRefreshDate = '';
        state.arenaMatchesToday = 0;
        state.arenaMatchesDate = '';
        state.activeArenaElement = '';
        state.seasonId = '';
        state.seasonXp = 0;
        state.hasRoyalPass = false;
        state.seasonClaimedFree = {};
        state.seasonClaimedRoyal = {};
        state.seasonRoyalFallback = {};
        state.seasonMissions = [];
        state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
        state.equippedCostumes = { helaine: 'default', ban: 'default' };
        state.costumeShards = 0;
        state.costumeShardGiftClaimed = false;
        state.claimedBadges = {};
        state.badgeTiers = {};
        state.maxLevelCleared = 0;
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
        try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
      }

      function getSeasonTier() {
        return Math.min(ROYAL_PASS_TIERS.length, Math.floor((Number(state.seasonXp) || 0) / SEASON_XP_PER_TIER));
      }

      function addSeasonXp(amount) {
        if (!amount || amount <= 0) return;
        const maxXp = ROYAL_PASS_TIERS.length * SEASON_XP_PER_TIER;
        state.seasonXp = Math.min(maxXp, (Number(state.seasonXp) || 0) + amount);
      }

      function syncDynamicSeasonMissions() {
        if (!Array.isArray(state.seasonMissions)) return;
        for (const m of state.seasonMissions) {
          if (m.claimed) continue;
          if (m.type === 'dragon_lvl' && m.petId) {
            const rec = state.unlockedPets && state.unlockedPets[m.petId];
            const lvl = rec ? Math.max(1, Number(rec.level) || 1) : 0;
            m.progress = Math.min(m.target, Math.max(m.progress || 0, lvl));
          } else if (m.type === 'squad_cp') {
            let cp = 0;
            try { cp = typeof computeSquadCp === 'function' ? computeSquadCp(state.pvpTeam) : 0; } catch (_) {}
            m.progress = Math.min(m.target, Math.max(m.progress || 0, cp));
          } else if (m.type === 'score') {
            m.progress = Math.min(m.target, Math.max(m.progress || 0, state.bestScore || 0));
          } else if (m.type === 'combo') {
            m.progress = Math.min(m.target, Math.max(m.progress || 0, (state.stats && state.stats.bestCombo) || 0));
          }
        }
      }

      function ensureDailyMeta() {
        const today = getTodayKey();
        const curSeason = getCurrentSeasonId();
        let dirty = false;
        const hasExistingDailyDate = Boolean(state.dailyDate);
        const dayChanged = hasExistingDailyDate && state.dailyDate !== today;
        const serverVerified = typeof _serverClockSynced !== 'undefined' && _serverClockSynced;
        const canAdvanceDay = !dayChanged || serverVerified;

        if ((dayChanged && canAdvanceDay) || !hasExistingDailyDate) {
          const effectiveDate = canAdvanceDay ? today : state.dailyDate;
          // Advance login streak ONLY after server time confirms the new day
          if (canAdvanceDay && state.streakLastClaimDate && state.streakLastClaimDate !== today) {
            const prev = new Date(state.streakLastClaimDate + 'T00:00:00Z');
            const curr = new Date(today + 'T00:00:00Z');
            const diffDays = Math.round((curr - prev) / 86400000);
            if (diffDays === 1) {
              if (state.streakDay >= 7) {
                state.streakDay = 1;
                state.streakClaimedDays = {};
              } else {
                state.streakDay = state.streakDay + 1;
              }
            } else if (diffDays > 1) {
              state.streakDay = 1;
              state.streakClaimedDays = {};
            }
          }
          state.dailyDate = effectiveDate;
          state.dailyQuests = [];
          dirty = true;
        } else if (Array.isArray(state.dailyQuests) && state.dailyQuests.length > 0) {
          state.dailyQuests = [];
          dirty = true;
        }

        // Daily Arena PvP allowance & tickets reset strictly to 5 at 22:00 TRT (server-verified)
        if (!state.pvpTicketDate || (state.pvpTicketDate !== today && serverVerified)) {
          state.pvpTicketDate = today;
          state.pvpDailyAllowance = PVP_DAILY_FREE_TICKETS;
          state.pvpTickets = PVP_DAILY_FREE_TICKETS;
          dirty = true;
        } else if (!Number.isFinite(Number(state.pvpDailyAllowance)) || state.pvpDailyAllowance < PVP_DAILY_FREE_TICKETS) {
          state.pvpDailyAllowance = PVP_DAILY_FREE_TICKETS;
          dirty = true;
        }

        // Daily Arena match cap (10 matches/day independent of tickets) resets at 22:00 TRT (server-verified)
        if (!state.arenaMatchesDate || (state.arenaMatchesDate !== today && serverVerified)) {
          state.arenaMatchesDate = today;
          state.arenaMatchesToday = 0;
          dirty = true;
        }

        // Daily AI Tactical Analysis cap resets cleanly to 0/10 each day at 22:00 TRT (server-verified)
        if (!state.aiTacticsDate || (state.aiTacticsDate !== today && serverVerified)) {
          state.aiTacticsDate = today;
          state.aiTacticsUsedToday = 0;
          dirty = true;
        }

        // Daily Arena Rival Refresh quota resets cleanly to 0/3 each day at 22:00 TRT (server-verified)
        if (!state.arenaRefreshDate || (state.arenaRefreshDate !== today && serverVerified)) {
          state.arenaRefreshDate = today;
          state.arenaRefreshUsedToday = 0;
          state.arenaRefreshNextAt = 0;
          dirty = true;
        }

        // Monthly 30-tier Royal Pass cycle with server-verified rollover (continues with current ROYAL_PASS_TIERS rewards)
        const validSeasonMissions =
          Array.isArray(state.seasonMissions) &&
          state.seasonMissions.length === 8 &&
          state.seasonMissions.every((m) => m.v === SEASON_MISSION_VERSION);

        const seasonChanged = Boolean(state.seasonId) && state.seasonId !== curSeason;
        const canAdvanceSeason = !seasonChanged || serverVerified;
        if ((seasonChanged && canAdvanceSeason) || !state.seasonId || !validSeasonMissions) {
          if (!state.seasonId || (seasonChanged && canAdvanceSeason)) {
            const wasChanged = seasonChanged && canAdvanceSeason;
            state.seasonId = curSeason;
            state.seasonXp = 0;
            state.seasonClaimedFree = {};
            state.seasonClaimedRoyal = {};
            state.seasonRoyalFallback = {};
            if (wasChanged) {
              state.hasRoyalPass = false;
            }
          }
          state.seasonMissions = generateSeasonMissions(curSeason);
          dirty = true;
        }

        syncDynamicSeasonMissions();
        if (dirty) saveProgress();
      }

      function getStatValue(key) {
        if (key === 'bestScore') return state.bestScore;
        if (key === 'maxLevelCleared') return state.maxLevelCleared;
        return state.stats[key] || 0;
      }

      function getBadgeProgressValue(cat) {
        if (cat.kind === 'dragon') {
          return state.unlockedPets[cat.petId] ? getDragonRecord(cat.petId).level : 0;
        }
        if (cat.kind === 'hero') {
          const hm = (state.stats && state.stats.heroMaxLevels) || {};
          const activeId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
          const savedMax = Math.max(1, Number(hm[cat.heroId]) || 1);
          return activeId === cat.heroId ? Math.max(savedMax, state.heroLevel || 1) : savedMax;
        }
        if (cat.key === 'bestStreak') {
          const claimedAny = state.streakClaimedDays && Object.keys(state.streakClaimedDays).length > 0;
          return Math.max(Number(state.stats.bestStreak) || 0, claimedAny ? (state.streakDay || 1) : 0);
        }
        return getStatValue(cat.key);
      }

      function hasClaimableBadges() {
        return BADGE_CATEGORIES.some((cat) => {
          const claimedCount = Math.max(0, Math.min(5, Math.floor(Number(state.badgeTiers[cat.id]) || 0)));
          if (claimedCount >= 5) return false;
          return getBadgeProgressValue(cat) >= cat.goals[claimedCount];
        });
      }

      function hasClaimableMeta() {
        const today = state.dailyDate || getTodayKey();
        if (state.streakLastClaimDate !== today) return true;
        if (state.seasonMissions.some((m) => m.progress >= m.target && !m.claimed)) return true;
        const tier = getSeasonTier();
        for (let i = 1; i <= tier; i++) {
          if (!state.seasonClaimedFree[i]) return true;
          if (state.hasRoyalPass && !state.seasonClaimedRoyal[i]) return true;
        }
        return false;
      }

      const NOTIF_STORAGE_KEY = 'dragons_notifications_v1';
      const NOTIF_MAX_ITEMS = 50;
      let _notifCache = null;

      function loadNotifications() {
        if (Array.isArray(_notifCache)) return _notifCache;
        try {
          const raw = localStorage.getItem(NOTIF_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          _notifCache = Array.isArray(parsed)
            ? parsed.filter((n) => n && (n.title || n.sub)).slice(0, NOTIF_MAX_ITEMS)
            : [];
        } catch (_) {
          _notifCache = [];
        }
        return _notifCache;
      }

      function saveNotifications(list) {
        _notifCache = Array.isArray(list) ? list.slice(0, NOTIF_MAX_ITEMS) : [];
        try {
          localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(_notifCache));
        } catch (_) {}
      }

      function hasUnreadNotifications() {
        const list = loadNotifications();
        return list.some((n) => n && !n.read);
      }

      function getUnreadNotificationCount() {
        const list = loadNotifications();
        let cnt = 0;
        for (const n of list) {
          if (n && !n.read) cnt++;
        }
        return cnt;
      }

      function markNotificationsRead() {
        const list = loadNotifications();
        let changed = false;
        for (const n of list) {
          if (n && !n.read) {
            n.read = true;
            changed = true;
          }
        }
        if (changed) saveNotifications(list);
      }

      function clearNotifications() {
        saveNotifications([]);
      }

      function pushNotification(title, sub) {
        const cleanTitle = String(title || '').trim();
        const cleanSub = String(sub || '').trim();
        if (!cleanTitle && !cleanSub) return;
        const nowMs = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
        const list = loadNotifications();
        const last = list[0];
        if (last && last.title === cleanTitle && last.sub === cleanSub && Math.abs(nowMs - (Number(last.timeMs) || 0)) < 10000) {
          return;
        }
        const entry = {
          id: `n_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
          title: cleanTitle,
          sub: cleanSub,
          timeMs: nowMs,
          read: (typeof state !== 'undefined' && state && state.modal === 'NOTIFICATIONS')
        };
        list.unshift(entry);
        if (list.length > NOTIF_MAX_ITEMS) list.length = NOTIF_MAX_ITEMS;
        saveNotifications(list);
        if (typeof state !== 'undefined' && state && state.modal === 'NOTIFICATIONS' && typeof renderNotificationsOverlay === 'function') {
          renderNotificationsOverlay();
        }
      }

      function showToast(title, sub) {
        // Top drop-down toast disabled; store in AAA Notifications inbox instead
        state.toast = null;
        pushNotification(title, sub);
      }

      function trackQuestAndAchievements(kind, amount) {
        ensureDailyMeta();
        let newlyReady = false;
        for (const m of state.seasonMissions) {
          if (m.claimed || m.type !== kind) continue;
          const wasDone = m.progress >= m.target;
          if (kind === 'combo') m.progress = Math.max(m.progress, amount);
          else if (kind === 'score') m.progress = Math.max(m.progress, state.bestScore);
          else m.progress = Math.min(m.target, m.progress + amount);
          if (!wasDone && m.progress >= m.target) newlyReady = true;
        }
        if (kind === 'blocks') {
          state.stats.totalBlocks = (state.stats.totalBlocks || 0) + amount;
          addSeasonXp(amount);
        } else if (kind === 'lines') {
          state.stats.totalLines += amount;
          addSeasonXp(amount * 3);
        } else if (kind === 'combo') {
          state.stats.bestCombo = Math.max(state.stats.bestCombo, amount);
        } else if (kind === 'frost') {
          state.stats.totalFrostBroken += amount;
        } else if (kind === 'dragon') {
          state.stats.totalDragons += amount;
          addSeasonXp(amount * 15);
        } else if (kind === 'bomb') {
          state.stats.totalBombs += amount;
        } else if (kind === 'feed') {
          state.stats.totalFeeds = (state.stats.totalFeeds || 0) + amount;
        } else if (kind === 'combo_legend') {
          state.stats.totalLegendCombos = (state.stats.totalLegendCombos || 0) + amount;
        } else if (kind === 'arena_win') {
          state.stats.arenaWins = (state.stats.arenaWins || 0) + amount;
        }
        syncDynamicSeasonMissions();

        if (newlyReady) {
          const t = tr();
          showToast(t.dailyQuestsTitle, t.questClaimBtn + '!');
        }
        if (state.modal === 'QUESTS') renderQuestsOverlay();
        scheduleSaveProgress();
      }

      function loadProgress() {
        try {
          const savedLang = localStorage.getItem('blok8x8_lang_pref');
          if (savedLang && I18N[savedLang]) state.lang = savedLang;
          // Do NOT load saved game progress while unauthenticated — progress belongs strictly to signed-in accounts!
          const activeUser = window.DragonsAuth && typeof window.DragonsAuth.getUser === 'function'
            ? window.DragonsAuth.getUser()
            : null;
          if (!activeUser || !activeUser.uid) {
            loadGuestProgress();
            return;
          }
          const data = safeParseSaveKey(`${SAVE_KEY}_${activeUser.uid}`) || safeParseSaveKey(`${SAVE_KEY}_${activeUser.uid}_bak`);
          if (data) {
            state.bestScore = safeInt(data.bestScore, 0, 0, 999999999);
            state.unlimitedGold = Boolean(data.unlimitedGold);
            state.gold = state.unlimitedGold ? 999999 : safeInt(data.gold, 0, 0, 999999999);
            state.displayGold = state.gold;
            const cleanPets = sanitizePetsMap(data.unlockedPets);
            state.unlockedPets = cleanPets;
            state.pendingDragonExp = sanitizePendingExpMap(data.pendingDragonExp, cleanPets);
            state.savedMatch = sanitizeActiveMatch(data.activeMatch);
            state.activePetId = null;
            state.petSkillCounter = 0;
            state.eggCharge = safeInt(data.eggCharge, 0, 0, 10000);
            state.eggDisplayCharge = state.eggCharge;
            state.eggTotalHatched = safeInt(data.eggTotalHatched, 0, 0, 99999);
            state.hasNewPet = Boolean(data.hasNewPet);
            sound.muted = Boolean(data.muted);
            sound.musicMuted = Boolean(data.musicMuted);
            state.vibrationEnabled = data.vibrationEnabled !== false;
            if (data.lang && I18N[data.lang]) state.lang = data.lang;
            if (data.selectedHero === 'helaine' || data.selectedHero === 'ban') state.selectedHero = data.selectedHero;
            state.heroConfirmedV6 = Boolean(data.heroConfirmedV6);
            if (state.heroConfirmedV6 || Object.keys(state.unlockedPets).length > 0) {
              ensureHeroStarterDragons(state.selectedHero);
            }
            if (data.lastDragonId && PET_MAP[data.lastDragonId]) state.lastDragonId = data.lastDragonId;
            state.freeBombs = Math.max(0, Number(data.freeBombs) || 0);
            state.freeRefreshes = Math.max(0, Number(data.freeRefreshes) || 0);
            state.freeSummons = Math.max(0, Number(data.freeSummons) || 0);
            state.freeRevives = Math.max(0, Number(data.freeRevives) || 0);
            state.adminUnlocked = Boolean(data.adminUnlocked);
            if (data.blockStyle) setBlockStyle(data.blockStyle, false);
            if (data.blockStyleChosen) markBlockStyleChosen();
            state.redeemedCodes = (data.redeemedCodes && typeof data.redeemedCodes === 'object') ? data.redeemedCodes : {};
            state.gameMode = 'ENDLESS';
            state.currentLevel = 1;
            state.maxLevelCleared = Math.max(0, Number(data.maxLevelCleared) || 0);
            state.tutorialDone = Boolean(data.tutorialDone);
            // Existing local saves created before introDone existed must NOT see onboarding.
            state.introDone = data.introDone !== undefined ? Boolean(data.introDone) : true;
            state.introPostAuthDone = data.introPostAuthDone !== undefined ? Boolean(data.introPostAuthDone) : true;
            state.dailyDate = data.dailyDate || '';
            state.dailyQuestSalt = Math.max(0, Math.floor(Number(data.dailyQuestSalt) || 0));
            state.dailyQuests = Array.isArray(data.dailyQuests) ? data.dailyQuests : [];
            state.streakDay = Math.max(1, Math.min(7, Number(data.streakDay) || 1));
            state.streakLastClaimDate = data.streakLastClaimDate || '';
            state.streakClaimedDays = (data.streakClaimedDays && typeof data.streakClaimedDays === 'object') ? data.streakClaimedDays : {};
            if (state.streakLastClaimDate === getTodayKey()) {
              state.streakClaimedDays[state.streakDay] = true;
            }
            state.pvpTickets = Math.max(0, Math.min(PVP_TICKET_BONUS_CAP, Number.isFinite(Number(data.pvpTickets)) ? Math.floor(Number(data.pvpTickets)) : PVP_DAILY_FREE_TICKETS));
            state.pvpDailyAllowance = Math.max(PVP_DAILY_FREE_TICKETS, Math.min(PVP_TICKET_AD_MAX, Number.isFinite(Number(data.pvpDailyAllowance)) ? Math.floor(Number(data.pvpDailyAllowance)) : PVP_DAILY_FREE_TICKETS));
            state.pvpTicketDate = typeof data.pvpTicketDate === 'string' ? data.pvpTicketDate : '';
            state.aiTacticsUsedToday = Math.max(0, Math.min(10, Number.isFinite(Number(data.aiTacticsUsedToday)) ? Math.floor(Number(data.aiTacticsUsedToday)) : 0));
            state.aiTacticsDate = typeof data.aiTacticsDate === 'string' ? data.aiTacticsDate : '';
            state.arenaRefreshUsedToday = Math.max(0, Math.min(3, Number.isFinite(Number(data.arenaRefreshUsedToday)) ? Math.floor(Number(data.arenaRefreshUsedToday)) : 0));
            state.arenaRefreshNextAt = Math.max(0, Number(data.arenaRefreshNextAt) || 0);
            state.arenaRefreshDate = typeof data.arenaRefreshDate === 'string' ? data.arenaRefreshDate : '';
            state.arenaMatchesToday = Math.max(0, Math.min(ARENA_DAILY_MATCH_LIMIT, Number.isFinite(Number(data.arenaMatchesToday)) ? Math.floor(Number(data.arenaMatchesToday)) : 0));
            state.arenaMatchesDate = typeof data.arenaMatchesDate === 'string' ? data.arenaMatchesDate : '';
            state.activeArenaElement = typeof data.activeArenaElement === 'string' ? data.activeArenaElement : '';
            state.seasonId = typeof data.seasonId === 'string' ? data.seasonId : '';
            state.seasonXp = Math.max(0, Math.floor(Number(data.seasonXp) || 0));
            state.hasRoyalPass = Boolean(data.hasRoyalPass);
            state.seasonClaimedFree = (data.seasonClaimedFree && typeof data.seasonClaimedFree === 'object') ? data.seasonClaimedFree : {};
            state.seasonClaimedRoyal = (data.seasonClaimedRoyal && typeof data.seasonClaimedRoyal === 'object') ? data.seasonClaimedRoyal : {};
            state.seasonRoyalFallback = (data.seasonRoyalFallback && typeof data.seasonRoyalFallback === 'object') ? data.seasonRoyalFallback : {};
            state.seasonMissions = Array.isArray(data.seasonMissions) ? data.seasonMissions : [];
            {
              const rawOwned = (data.ownedCostumes && typeof data.ownedCostumes === 'object') ? data.ownedCostumes : {};
              const rawEq = (data.equippedCostumes && typeof data.equippedCostumes === 'object') ? data.equippedCostumes : {};
              state.ownedCostumes = {
                helaine: { default: true, ...(rawOwned.helaine && typeof rawOwned.helaine === 'object' ? rawOwned.helaine : {}) },
                ban: { default: true, ...(rawOwned.ban && typeof rawOwned.ban === 'object' ? rawOwned.ban : {}) }
              };
              state.equippedCostumes = {
                helaine: typeof rawEq.helaine === 'string' && rawEq.helaine ? rawEq.helaine : 'default',
                ban: typeof rawEq.ban === 'string' && rawEq.ban ? rawEq.ban : 'default'
              };
            }
            state.costumeShards = safeInt(data.costumeShards, 0, 0, 100000);
            state.costumeShardGiftClaimed = Boolean(data.costumeShardGiftClaimed);
            if (data.stats && typeof data.stats === 'object') {
              const rawHeroMax = (data.stats.heroMaxLevels && typeof data.stats.heroMaxLevels === 'object') ? data.stats.heroMaxLevels : {};
              state.stats = {
                totalBlocks: Number(data.stats.totalBlocks) || 0,
                totalLines: Number(data.stats.totalLines) || 0,
                bestCombo: Number(data.stats.bestCombo) || 0,
                totalFrostBroken: Number(data.stats.totalFrostBroken) || 0,
                totalDragons: Number(data.stats.totalDragons) || 0,
                totalBombs: Number(data.stats.totalBombs) || 0,
                totalFeeds: Number(data.stats.totalFeeds) || 0,
                totalLegendCombos: Number(data.stats.totalLegendCombos) || 0,
                bestStreak: Number(data.stats.bestStreak) || 0,
                arenaWins: Number(data.stats.arenaWins) || 0,
                heroMaxLevels: {
                  helaine: Math.max(1, Number(rawHeroMax.helaine) || 1),
                  ban: Math.max(1, Number(rawHeroMax.ban) || 1)
                }
              };
            }
            state.heroLevel = Math.max(1, Math.min(100, Number(data.heroLevel) || 1));
            state.heroExp = Math.max(0, Number(data.heroExp) || 0);
            state.heroAlloc = normalizeAlloc(data.heroAlloc, HERO_STAT_SOFT_CAP);
            const rawHP = (data.heroProgress && typeof data.heroProgress === 'object') ? data.heroProgress : {};
            const activeH = state.selectedHero === 'ban' ? 'ban' : 'helaine';
            const fallbackMaxH = (state.stats && state.stats.heroMaxLevels) || { helaine: 1, ban: 1 };
            state.heroProgress = {
              helaine: {
                level: Math.max(1, Math.min(100, Number(rawHP.helaine?.level) || (activeH === 'helaine' ? state.heroLevel : (fallbackMaxH.helaine || 1)))),
                exp: Math.max(0, Number(rawHP.helaine?.exp) || (activeH === 'helaine' ? state.heroExp : 0)),
                alloc: normalizeAlloc(rawHP.helaine?.alloc || (activeH === 'helaine' ? state.heroAlloc : null), HERO_STAT_SOFT_CAP)
              },
              ban: {
                level: Math.max(1, Math.min(100, Number(rawHP.ban?.level) || (activeH === 'ban' ? state.heroLevel : (fallbackMaxH.ban || 1)))),
                exp: Math.max(0, Number(rawHP.ban?.exp) || (activeH === 'ban' ? state.heroExp : 0)),
                alloc: normalizeAlloc(rawHP.ban?.alloc || (activeH === 'ban' ? state.heroAlloc : null), HERO_STAT_SOFT_CAP)
              }
            };
            if (state.stats && state.stats.heroMaxLevels) {
              if (state.stats.heroMaxLevels.helaine >= 100 || (state.heroProgress && state.heroProgress.helaine && state.heroProgress.helaine.level >= 100)) {
                state.ownedCostumes.helaine.mod_helaine = true;
              }
              if (state.stats.heroMaxLevels.ban >= 100 || (state.heroProgress && state.heroProgress.ban && state.heroProgress.ban.level >= 100)) {
                state.ownedCostumes.ban.rider_ban = true;
              }
            }
            state.equippedCostumes = {
              helaine: state.equippedCostumes.helaine !== 'default' && (state.ownedCostumes.helaine[state.equippedCostumes.helaine] || (typeof isHeroCostumeOwned === 'function' && isHeroCostumeOwned('helaine', state.equippedCostumes.helaine))) ? state.equippedCostumes.helaine : 'default',
              ban: state.equippedCostumes.ban !== 'default' && (state.ownedCostumes.ban[state.equippedCostumes.ban] || (typeof isHeroCostumeOwned === 'function' && isHeroCostumeOwned('ban', state.equippedCostumes.ban))) ? state.equippedCostumes.ban : 'default'
            };
            if (data.foods && typeof data.foods === 'object') {
              state.foods = {
                berry:        Math.max(0, Math.floor(Number(data.foods.berry)        || 0)),
                steak:        Math.max(0, Math.floor(Number(data.foods.steak)        || 0)),
                elixir:       Math.max(0, Math.floor(Number(data.foods.elixir)       || 0)),
                heart_elixir: Math.max(0, Math.floor(Number(data.foods.heart_elixir) || 0))
              };
            } else {
              state.foods = { berry: 1, steak: 0, elixir: 0, heart_elixir: 0 };
            }
            state.foodBoughtDate = typeof data.foodBoughtDate === 'string' ? data.foodBoughtDate : '';
            if (data.foodBoughtToday && typeof data.foodBoughtToday === 'object') {
              state.foodBoughtToday = {
                berry:  Math.max(0, Math.floor(Number(data.foodBoughtToday.berry)  || 0)),
                steak:  Math.max(0, Math.floor(Number(data.foodBoughtToday.steak)  || 0)),
                elixir: Math.max(0, Math.floor(Number(data.foodBoughtToday.elixir) || 0))
              };
            } else {
              state.foodBoughtToday = { berry: 0, steak: 0, elixir: 0 };
            }
            state.foodAdNextAt = Math.max(0, Number(data.foodAdNextAt) || 0);
            state.welcomePackPurchased = Boolean(data.welcomePackPurchased);
            {
              const rawSt = Number(data.welcomePackStage);
              state.welcomePackStage = Number.isFinite(rawSt) && rawSt >= 0
                ? Math.min(2, Math.floor(rawSt))
                : (state.welcomePackPurchased ? 1 : 0);
            }
            state.noAdsPurchased = Boolean(data.noAdsPurchased);
            if (Array.isArray(data.pvpTeam)) {
              const uniq = [];
              for (const id of data.pvpTeam) {
                if (PET_MAP[id] && state.unlockedPets[id] && !uniq.includes(id) && uniq.length < 3) uniq.push(id);
              }
              state.pvpTeam = uniq;
            }
            if (Array.isArray(data.pvpTeamDef)) {
              const uniqDef = [];
              for (const id of data.pvpTeamDef) {
                if (PET_MAP[id] && state.unlockedPets[id] && !uniqDef.includes(id) && uniqDef.length < 3) uniqDef.push(id);
              }
              state.pvpTeamDef = uniqDef;
            } else {
              state.pvpTeamDef = [...state.pvpTeam];
            }
            state.arenaPoints = Math.max(0, Math.floor(Number(data.arenaPoints) || 0));
            state.claimedBadges = (data.claimedBadges && typeof data.claimedBadges === 'object') ? data.claimedBadges : {};
            state.badgeTiers = (data.badgeTiers && typeof data.badgeTiers === 'object') ? data.badgeTiers : {};
          } else {
            // Migrate score, gold & egg progress from previous version
            const oldRaw = localStorage.getItem(LEGACY_SAVE_KEY);
            if (oldRaw) {
              const oldData = JSON.parse(oldRaw);
              state.bestScore = Math.max(0, Number(oldData.bestScore) || 0);
              state.gold = Math.max(0, Number(oldData.gold) || 0);
              state.displayGold = state.gold;
              state.eggCharge = Math.max(0, Number(oldData.eggCharge) || 0);
              state.eggDisplayCharge = state.eggCharge;
              state.eggTotalHatched = Math.max(0, Number(oldData.eggTotalHatched) || 0);
              sound.muted = Boolean(oldData.muted);
            } else {
              const legacyBest = parseInt(localStorage.getItem(LEGACY_BEST_KEY) || '0', 10) || 0;
              state.bestScore = legacyBest;
            }
          }
        } catch (_) {}
        state.eggMaxCharge = getEggMaxCharge();
        ensureDailyMeta();
      }

      function initAmbientMotes() {
        state.ambientMotes = [];
        for (let i = 0; i < 28; i++) {
          state.ambientMotes.push({
            x: Math.random(),
            y: Math.random(),
            r: 0.9 + Math.random() * 2,
            speedY: 0.008 + Math.random() * 0.018,
            drift: Math.random() * Math.PI * 2,
            alpha: 0.2 + Math.random() * 0.45
          });
        }
        state.elementalFx = [];
        for (let i = 0; i < 36; i++) {
          state.elementalFx.push({
            x: Math.random(),
            y: Math.random(),
            side: i % 2 === 0 ? 0 : 1,
            band: Math.random(), // distance within outer flank
            r: 1.4 + Math.random() * 4.2,
            speed: 0.045 + Math.random() * 0.11,
            sway: Math.random() * Math.PI * 2,
            swayAmp: 0.008 + Math.random() * 0.022,
            len: 28 + Math.random() * 68,
            alpha: 0.18 + Math.random() * 0.34,
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 2.2
          });
        }
        state.outerArcs = [];
      }

      function emptyGrid() { return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(-1)); }
      function emptyBounce() { return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0)); }

      function pickWeightedTemplate() {
        const total = PIECE_TEMPLATES.reduce((s, t) => s + t.w, 0);
        let r = Math.random() * total;
        for (const t of PIECE_TEMPLATES) {
          r -= t.w;
          if (r <= 0) return t;
        }
        return PIECE_TEMPLATES[0];
      }

      function rotateCellsCW(cells) {
        let maxR = 0;
        for (const [r] of cells) if (r > maxR) maxR = r;
        const rot = cells.map(([r, c]) => [c, maxR - r]);
        let minR = Infinity;
        let minC = Infinity;
        for (const [r, c] of rot) {
          if (r < minR) minR = r;
          if (c < minC) minC = c;
        }
        return rot.map(([r, c]) => [r - minR, c - minC]);
      }

      function isShapeRotatable(cells) {
        const norm = (arr) => arr.map(([r, c]) => `${r},${c}`).sort().join('|');
        return norm(cells) !== norm(rotateCellsCW(cells));
      }

      function getCellsBounds(cells) {
        let maxR = 0;
        let maxC = 0;
        for (const [r, c] of cells) {
          if (r > maxR) maxR = r;
          if (c > maxC) maxC = c;
        }
        return { rows: maxR + 1, cols: maxC + 1 };
      }

      function rotatePieceCW(piece) {
        piece.cells = rotateCellsCW(piece.cells);
        const b = getCellsBounds(piece.cells);
        piece.rows = b.rows;
        piece.cols = b.cols;
        piece.rotAnim = 0;
      }

      function makePiece(template, colorIdx, allowRotate = false) {
        const cells = template.cells.map(([r, c]) => [r, c]);
        const b = getCellsBounds(cells);
        const rotatable = Boolean(allowRotate && isShapeRotatable(cells) && Math.random() < 0.10);
        return {
          cells,
          rows: b.rows,
          cols: b.cols,
          color: colorIdx,
          used: false,
          spawnAnim: 0,
          rotatable,
          rotAnim: 1
        };
      }

      function canPlaceCellsAt(cells, row, col) {
        for (const [dr, dc] of cells) {
          const r = row + dr;
          const c = col + dc;
          if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return false;
          if (state.grid[r][c] !== -1) return false;
        }
        return true;
      }

      function canPlaceAt(piece, row, col) {
        return canPlaceCellsAt(piece.cells, row, col);
      }

      function canCellsFitAnywhere(cells) {
        const b = getCellsBounds(cells);
        for (let r = 0; r <= GRID_SIZE - b.rows; r++) {
          for (let c = 0; c <= GRID_SIZE - b.cols; c++) {
            if (canPlaceCellsAt(cells, r, c)) return true;
          }
        }
        return false;
      }

      function canFitAnywhere(piece) {
        if (canCellsFitAnywhere(piece.cells)) return true;
        if (piece.rotatable) {
          let cur = piece.cells;
          for (let k = 0; k < 3; k++) {
            cur = rotateCellsCW(cur);
            if (canCellsFitAnywhere(cur)) return true;
          }
        }
        return false;
      }

      function hasAnyValidMove() {
        return state.tray.some((p) => !p.used && canFitAnywhere(p));
      }

      function emptyFrost() { return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0)); }

      function getRemainingFrost() {
        let count = 0;
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.frost[r] && state.frost[r][c] > 0) count++;
          }
        }
        return count;
      }

      function damageFrostAt(r, c) {
        if (!state.frost[r] || state.frost[r][c] <= 0) return false;
        state.frost[r][c] -= 1;
        const broke = state.frost[r][c] === 0;
        const pt = cellCenter(r, c);
        spawnParticlesAt(pt.x, pt.y, ['#FFFFFF', '#D4F5FF', '#62C8FF'], broke ? 16 : 8, 95);
        sound.playIceCrack(broke);
        if (broke) {
          trackQuestAndAchievements('frost', 1);
          return true;
        }
        return false;
      }

      function checkLevelComplete() {
        if (state.gameMode !== 'LEVEL' || state.modal === 'LEVEL_WIN') return;
        const frostLeft = getRemainingFrost();
        if (frostLeft === 0 && state.levelLinesCleared >= state.levelLineGoal) {
          state.modal = 'LEVEL_WIN';
          state.hintMove = null;
          state.maxLevelCleared = Math.max(state.maxLevelCleared, state.currentLevel);
          addGold(state.levelReward);
          sound.playLevelWin();
          haptic([25, 25, 50, 25, 80]);
          spawnParticlesAt(layout.w / 2, layout.boardY + layout.boardW / 2, ['#FFE678', '#FFFFFF', '#45FFA8', '#4CF6FF'], 55, 160);
          trackQuestAndAchievements('score', 0); // check lvl_5 achievement
          saveProgress();
        }
      }

      function computeBoardFillRatio() {
        let filled = 0;
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) if (state.grid[r][c] !== -1) filled++;
        }
        return filled / (GRID_SIZE * GRID_SIZE);
      }

      function computeBestMove() {
        let best = null;
        let bestScore = -1e9;
        for (let i = 0; i < state.tray.length; i++) {
          const piece = state.tray[i];
          if (!piece || piece.used) continue;
          for (let r = 0; r <= GRID_SIZE - piece.rows; r++) {
            for (let c = 0; c <= GRID_SIZE - piece.cols; c++) {
              if (!canPlaceAt(piece, r, c)) continue;
              const cl = getAnticipatedClears(piece, r, c);
              const lineCount = cl.rows.length + cl.cols.length;
              let frostHit = 0;
              if (state.gameMode === 'LEVEL') {
                const seen = new Set();
                for (const rr of cl.rows) {
                  for (let cc = 0; cc < GRID_SIZE; cc++) {
                    if (state.frost[rr][cc] > 0) { seen.add(`${rr},${cc}`); frostHit++; }
                  }
                }
                for (const cc of cl.cols) {
                  for (let rr = 0; rr < GRID_SIZE; rr++) {
                    if (state.frost[rr][cc] > 0 && !seen.has(`${rr},${cc}`)) frostHit++;
                  }
                }
              }
              // Prefer clearing lines, shattering frost, compacting corners & placing larger pieces
              const centerDist = Math.abs(r + piece.rows / 2 - 4) + Math.abs(c + piece.cols / 2 - 4);
              const sc = lineCount * 120 + frostHit * 55 + piece.cells.length * 4 - centerDist * 1.4;
              if (sc > bestScore) {
                bestScore = sc;
                best = { slotIndex: i, r, c, clears: lineCount };
              }
            }
          }
        }
        return best;
      }

      function countTemplateLineClears(tpl) {
        const piece = makePiece(tpl, 0);
        let bestClears = 0;
        let fits = 0;
        for (let r = 0; r <= GRID_SIZE - piece.rows; r++) {
          for (let c = 0; c <= GRID_SIZE - piece.cols; c++) {
            if (!canPlaceAt(piece, r, c)) continue;
            fits++;
            const cl = getAnticipatedClears(piece, r, c);
            const tot = cl.rows.length + cl.cols.length;
            if (tot > bestClears) bestClears = tot;
          }
        }
        return { fits, bestClears };
      }

      // Fast 8-row bitmask helpers for Block Blast!-style solvable 3-piece dealing
      const FULL_ROW_MASK = (1 << GRID_SIZE) - 1;
      const TEMPLATE_META = PIECE_TEMPLATES.map((tpl, idx) => {
        let maxR = 0;
        let maxC = 0;
        const rowMasks = [];
        for (const [r, c] of tpl.cells) {
          if (r > maxR) maxR = r;
          if (c > maxC) maxC = c;
          rowMasks[r] = (rowMasks[r] || 0) | (1 << c);
        }
        return {
          idx,
          tpl,
          rows: maxR + 1,
          cols: maxC + 1,
          rowMasks,
          size: tpl.cells.length,
          w: tpl.w,
          isZS: Boolean(tpl.isZS),
          isDiag: Boolean(tpl.isDiag)
        };
      });

      function gridToRowMasks() {
        const masks = new Array(GRID_SIZE).fill(0);
        for (let r = 0; r < GRID_SIZE; r++) {
          let m = 0;
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] !== -1) m |= (1 << c);
          }
          masks[r] = m;
        }
        return masks;
      }

      function canPlaceMetaOnMask(masks, meta, r, c) {
        for (let dr = 0; dr < meta.rows; dr++) {
          if ((masks[r + dr] & (meta.rowMasks[dr] << c)) !== 0) return false;
        }
        return true;
      }

      function placeAndClearOnMask(masks, meta, r, c) {
        const next = masks.slice();
        for (let dr = 0; dr < meta.rows; dr++) {
          next[r + dr] |= (meta.rowMasks[dr] << c);
        }
        let clearedRows = 0;
        let fullRowMaskBits = 0;
        for (let rr = 0; rr < GRID_SIZE; rr++) {
          if (next[rr] === FULL_ROW_MASK) {
            fullRowMaskBits |= (1 << rr);
            clearedRows++;
          }
        }
        let fullColBits = FULL_ROW_MASK;
        for (let rr = 0; rr < GRID_SIZE; rr++) fullColBits &= next[rr];
        let clearedCols = 0;
        if (fullColBits !== 0) {
          let cb = fullColBits;
          while (cb) { cb &= cb - 1; clearedCols++; }
        }
        if (fullRowMaskBits !== 0 || fullColBits !== 0) {
          const invCol = ~fullColBits & FULL_ROW_MASK;
          for (let rr = 0; rr < GRID_SIZE; rr++) {
            next[rr] = (fullRowMaskBits & (1 << rr)) ? 0 : (next[rr] & invCol);
          }
        }
        return { next, lines: clearedRows + clearedCols };
      }

      function getTopPlacementsOnMask(masks, meta, maxKeep = 3) {
        const found = [];
        for (let r = 0; r <= GRID_SIZE - meta.rows; r++) {
          for (let c = 0; c <= GRID_SIZE - meta.cols; c++) {
            if (!canPlaceMetaOnMask(masks, meta, r, c)) continue;
            const res = placeAndClearOnMask(masks, meta, r, c);
            const score = res.lines * 100 - (Math.abs(r + meta.rows / 2 - 4) + Math.abs(c + meta.cols / 2 - 4));
            if (found.length < maxKeep) {
              found.push({ r, c, lines: res.lines, next: res.next, score });
              found.sort((a, b) => b.score - a.score);
            } else if (score > found[found.length - 1].score) {
              found[found.length - 1] = { r, c, lines: res.lines, next: res.next, score };
              found.sort((a, b) => b.score - a.score);
            }
          }
        }
        return found;
      }

      function analyzeHandOnMask(baseMasks, handMetas) {
        const perms = [
          [0, 1, 2], [0, 2, 1],
          [1, 0, 2], [1, 2, 0],
          [2, 0, 1], [2, 1, 0]
        ];
        let solvable = false;
        let maxClears = 0;
        let firstClearCount = 0;
        for (const p of perms) {
          const p0 = getTopPlacementsOnMask(baseMasks, handMetas[p[0]], 3);
          for (const m0 of p0) {
            if (m0.lines > firstClearCount) firstClearCount = m0.lines;
            const p1 = getTopPlacementsOnMask(m0.next, handMetas[p[1]], 2);
            for (const m1 of p1) {
              const p2 = getTopPlacementsOnMask(m1.next, handMetas[p[2]], 1);
              if (p2.length > 0) {
                solvable = true;
                const tot = m0.lines + m1.lines + p2[0].lines;
                if (tot > maxClears) maxClears = tot;
                if (maxClears >= 2) return { solvable: true, maxClears, firstClearCount };
              }
            }
          }
        }
        return { solvable, maxClears, firstClearCount };
      }

      function pickFlowTemplate(fill, hasCombo, usedIndices, giantCount, zsCount, diagCount, restrictMaxSize, pressure) {
        let total = 0;
        const pool = [];
        const giantMaxFill = 0.56 + pressure * 0.14;
        const maxGiants = pressure >= 0.72 && fill < 0.50 ? 2 : 1;
        const zsMaxFill = 0.52 + pressure * 0.18;
        for (const m of TEMPLATE_META) {
          if (usedIndices.has(m.idx) && fill < 0.72 && pressure < 0.65) continue;
          if (m.size >= 6 && (fill > giantMaxFill || giantCount >= maxGiants)) continue;
          if (m.size > restrictMaxSize) continue;
          if (m.isZS && (fill > zsMaxFill || zsCount >= 1)) continue;
          if (m.isDiag && (fill >= 0.45 || pressure <= 0.25 || diagCount >= 1)) continue;
          let wt = m.w;
          if (fill > 0.55) {
            const smallBoost = 2.0 - pressure * 1.0;
            if (m.size <= 3) wt *= Math.max(1.0, smallBoost);
            else if (m.size === 4) wt *= 1.2 - pressure * 0.2;
            else wt *= 0.45 + pressure * 0.55;
          } else if (hasCombo && pressure < 0.6) {
            if (m.size <= 4) wt *= 1.28;
          }
          if (pressure > 0.35 && m.size >= 5) {
            wt *= 1 + (pressure - 0.35) * 1.5;
          }
          if (m.isZS && pressure < 0.45 && fill > 0.35) wt *= 0.6;
          total += wt;
          pool.push({ m, wt });
        }
        if (pool.length === 0) return TEMPLATE_META[Math.floor(Math.random() * Math.min(TEMPLATE_META.length, 6))];
        let r = Math.random() * total;
        for (const item of pool) {
          r -= item.wt;
          if (r <= 0) return item.m;
        }
        return pool[0].m;
      }

      // True Block Blast!-style flow tray generator with calibrated wave pressure:
      // Juicy high-combo opening -> rhythmic escalation (breather every 6th hand) -> tense 3-6 min endgame
      function refillTray(playSfx) {
        // Post-intro easy window (first 60-90 seconds): deal small, friendly pieces only!
        if (state.introEasyUntil && Date.now() < state.introEasyUntil && state.introPhase === 'NONE') {
          const easyPool = TEMPLATE_META.filter((m) => m.size <= 4 && !m.isZS && !m.isDiag);
          const baseMasksEasy = gridToRowMasks();
          const easyFitters = easyPool.filter((m) => getTopPlacementsOnMask(baseMasksEasy, m, 1).length > 0);
          const easyClearers = easyPool
            .map((m) => {
              const top = getTopPlacementsOnMask(baseMasksEasy, m, 1);
              return top.length > 0 && top[0].lines > 0 ? { m, lines: top[0].lines } : null;
            })
            .filter(Boolean)
            .sort((a, b) => b.lines - a.lines);
          const usedColorsEasy = new Set();
          const pickEasyColor = () => {
            let color = Math.floor(Math.random() * DRAGON_GEM_COUNT);
            let guard = 0;
            while (usedColorsEasy.has(color) && guard < 10) { color = Math.floor(Math.random() * DRAGON_GEM_COUNT); guard++; }
            usedColorsEasy.add(color);
            return color;
          };
          const picked = [];
          if (easyClearers.length > 0) {
            picked.push(easyClearers[Math.floor(Math.random() * Math.min(3, easyClearers.length))].m);
          } else if (easyFitters.length > 0) {
            picked.push(easyFitters[Math.floor(Math.random() * easyFitters.length)]);
          }
          const smallSrc = easyFitters.length >= 2 ? easyFitters : easyPool;
          while (picked.length < 3) {
            picked.push(smallSrc[Math.floor(Math.random() * smallSrc.length)]);
          }
          state.tray = picked.map((m) => makePiece(m.tpl, pickEasyColor(), false));
          state.handsDealt = (state.handsDealt || 0) + 1;
          state.hintMove = null;
          if (playSfx) sound.playRefill();
          return;
        }
        const fill = computeBoardFillRatio();
        const baseMasks = gridToRowMasks();
        const hasHotCombo = state.combo >= 2 || state.streakTurnsLeft > 0;
        const hands = state.handsDealt || 0;

        const pHands = Math.min(1, Math.max(0, (hands - 7) / 22));
        const pScore = Math.min(1, Math.max(0, (state.score - 1200) / 10000));
        const pressure = Math.min(1, Math.max(pHands, pScore));

        // Breather wave every 6th hand keeps rhythm thrilling instead of frustrating
        const isBreather = pressure > 0.25 && hands > 0 && hands % 6 === 0;
        const effP = isBreather ? Math.max(0.15, pressure - 0.35) : pressure;

        const baseAssist = 0.66 * (1 - effP) + 0.08 * effP;
        const comboAssist = 0.76 * (1 - effP) + 0.14 * effP;
        const rescueAssist = 0.82 * (1 - effP) + 0.12 * effP;
        const isRescue = fill >= (0.58 + effP * 0.12);
        const assistChance = isRescue ? rescueAssist : hasHotCombo ? comboAssist : baseAssist;
        const wantClear = Math.random() < assistChance;

        const usedColors = new Set();
        const pickUniqueColor = () => {
          let color = Math.floor(Math.random() * DRAGON_GEM_COUNT);
          let guard = 0;
          while (usedColors.has(color) && guard < 10) { color = Math.floor(Math.random() * DRAGON_GEM_COUNT); guard++; }
          usedColors.add(color);
          return color;
        };

        const immediateFitters = [];
        const immediateClearers = [];
        for (const m of TEMPLATE_META) {
          const top = getTopPlacementsOnMask(baseMasks, m, 1);
          if (top.length > 0) {
            immediateFitters.push({ m, lines: top[0].lines });
            if (top[0].lines > 0) immediateClearers.push({ m, lines: top[0].lines });
          }
        }
        immediateClearers.sort((a, b) => b.lines - a.lines);

        const attempts = Math.max(1, Math.round(14 * (1 - effP) + 1 * effP));
        const restrictMaxSize = effP > 0.65 ? 9 : (fill > 0.68 ? 4 : fill > 0.56 ? 5 : 9);
        const guaranteeSolvable = Math.random() < (0.95 * (1 - effP) + 0.12 * effP);

        let bestHand = null;
        let bestHandScore = -1e9;

        for (let attempt = 0; attempt < attempts; attempt++) {
          const usedIdx = new Set();
          let giantCount = 0;
          let zsCount = 0;
          let diagCount = 0;
          const hand = [];

          if (wantClear && immediateClearers.length > 0 && attempt < Math.max(1, attempts - 2)) {
            const topPool = immediateClearers.slice(0, Math.min(immediateClearers.length, isRescue ? 5 : 8));
            const chosen = topPool[Math.floor(Math.random() * topPool.length)].m;
            hand.push(chosen);
            usedIdx.add(chosen.idx);
            if (chosen.size >= 6) giantCount++;
            if (chosen.isZS) zsCount++;
            if (chosen.isDiag) diagCount++;
          } else if (guaranteeSolvable && immediateFitters.length > 0 && attempt < attempts) {
            const smallPool = (isRescue && effP < 0.7)
              ? immediateFitters.filter((x) => x.m.size <= 4)
              : immediateFitters;
            const src = smallPool.length > 0 ? smallPool : immediateFitters;
            const chosen = src[Math.floor(Math.random() * src.length)].m;
            hand.push(chosen);
            usedIdx.add(chosen.idx);
            if (chosen.size >= 6) giantCount++;
            if (chosen.isZS) zsCount++;
            if (chosen.isDiag) diagCount++;
          }

          while (hand.length < 3) {
            const m = pickFlowTemplate(fill, hasHotCombo, usedIdx, giantCount, zsCount, diagCount, restrictMaxSize, effP);
            hand.push(m);
            usedIdx.add(m.idx);
            if (m.size >= 6) giantCount++;
            if (m.isZS) zsCount++;
            if (m.isDiag) diagCount++;
          }

          if (!guaranteeSolvable && attempts <= 3) {
            bestHand = hand;
            break;
          }

          const res = analyzeHandOnMask(baseMasks, hand);
          let handScore = 0;
          if (guaranteeSolvable && res.solvable) handScore += 1000;
          if (wantClear && res.maxClears > 0) handScore += 220 + Math.min(res.maxClears, 4) * 50;
          else if (res.maxClears > 0) handScore += Math.min(res.maxClears, 3) * 24;
          if (hasHotCombo && effP < 0.65 && res.maxClears === 0) handScore -= 140;
          if (isRescue && effP < 0.7) {
            const totalCells = hand[0].size + hand[1].size + hand[2].size;
            handScore -= Math.max(0, totalCells - 10) * 16;
          }
          if (usedIdx.size === 3) handScore += 35;
          handScore += Math.random() * 25;

          if (handScore > bestHandScore) {
            bestHandScore = handScore;
            bestHand = hand;
          }
          if (guaranteeSolvable && res.solvable && (!wantClear || res.maxClears > 0) && attempt >= 2) break;
        }

        state.handsDealt = hands + 1;

        if (bestHand && bestHand.length === 3) {
          for (let i = bestHand.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = bestHand[i];
            bestHand[i] = bestHand[j];
            bestHand[j] = tmp;
          }
          state.tray = bestHand.map((m) => makePiece(m.tpl, pickUniqueColor(), true));
        } else {
          state.tray = [0, 1, 2].map(() => makePiece(pickWeightedTemplate(), pickUniqueColor(), true));
        }

        // Protect opening/mid-game from unfair instant dead hands while letting endgame tension end runs
        if (effP < 0.65 && !hasAnyValidMove() && immediateFitters.length > 0) {
          const safeList = immediateClearers.length > 0 ? immediateClearers : immediateFitters;
          const pick = safeList[Math.floor(Math.random() * Math.min(safeList.length, 4))].m;
          state.tray[0] = makePiece(pick.tpl, state.tray[0].color, true);
        }

        state.hintMove = null;
        if (playSfx) sound.playRefill();
      }

      function setupLevelBoard(lvl) {
        const cfg = getLevelConfig(lvl);
        state.frost = emptyFrost();
        state.levelLinesCleared = 0;
        state.levelLineGoal = cfg.lineGoal;
        state.levelReward = cfg.reward;
        state.levelFrostTotal = cfg.frostCells.length;
        for (const fc of cfg.frostCells) {
          state.frost[fc.r][fc.c] = fc.hp;
          // Seed a matching crystal block under every frosted cell so clearing feels immediate
          state.grid[fc.r][fc.c] = (fc.r + fc.c + lvl) % DRAGON_GEM_COUNT;
        }
      }

      function reviveRun(useToken = false) {
        if (useToken) {
          if (state.freeRevives <= 0) {
            sound.playInvalid();
            return false;
          }
          state.freeRevives -= 1;
        } else {
          const cost = 100;
          if (!state.unlimitedGold && state.gold < cost) {
            sound.playInvalid();
            haptic([12, 30, 12]);
            return false;
          }
          if (!state.unlimitedGold) {
            state.gold -= cost;
            state.displayGold = state.gold;
          }
          trackQuestAndAchievements('gold_spend', cost);
          state.revivesUsed += 1;
        }
        state.modal = 'NONE';
        state.idleTime = 0;
        state.hintMove = null;
        sound.playRevive();
        haptic([30, 20, 45]);

        // Sanctuary Purge: clear up to 14 occupied blocks closest to center
        const occupied = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] !== -1) {
              const dist = Math.hypot(r - 3.5, c - 3.5);
              occupied.push({ r, c, dist });
            }
          }
        }
        occupied.sort((a, b) => a.dist - b.dist);
        const purge = occupied.slice(0, 14);
        const bc = { x: layout.boardX + layout.boardW / 2, y: layout.boardY + layout.boardW / 2 };
        state.shockwaves.push({ x: bc.x, y: bc.y, r: 10, maxR: layout.boardW * 0.72, color: '#FFE678', t: 0, dur: 0.56 });
        for (const cell of purge) {
          const col = state.grid[cell.r][cell.c];
          state.grid[cell.r][cell.c] = -1;
          spawnBlockParticles(cell.r, cell.c, col, 10);
          if (state.gameMode === 'LEVEL') damageFrostAt(cell.r, cell.c);
        }
        refillTray(false);
        addFloatingText(tr().continueFree, bc.x, bc.y - 10, '#FFE678', 24, '');
        saveProgress();
        return true;
      }

      function resetGame() {
        state.grid = emptyGrid();
        state.frost = emptyFrost();
        state.cellBounce = emptyBounce();
        state.score = 0;
        state.displayScore = 0;
        state.runDragonExp = 0;
        state.runDragonExpById = {};
        state.runDragonStartById = captureRunDragonStartSnapshot();
        state.goAnim = null;
        state.runBestAtStart = Math.max(0, Number(state.bestScore) || 0);
        state.runGoldEarned = 0;
        state.runMaxCombo = 0;
        state.savedMatch = null;
        state.combo = 0;
        state.comboBestRank = 0;
        state.streakTurnsLeft = 0;
        state.handsDealt = 0;
        state.petSkillCounter = 0;
        state.revivesUsed = 0;
        state.adRevivesUsed = 0;
        state.idleTime = 0;
        state.hintMove = null;
        state.modal = 'NONE';
        state.gameOverDelay = 0;
        state.bombMode = false;
        state.bombHover = null;
        state.particles = [];
        state.orbs = [];
        state.dragonCine = null;
        state.vortexBlocks = [];
        state.scorchedCells = [];
        state.projectiles = [];
        state.lightnings = [];
        state.beams = [];
        state.shockwaves = [];
        state.floatingTexts = [];
        state.outerArcs = [];
        state.auraBurst = 0;
        state.hitStopTimer = 0;
        state.drag = null;
        state.returning = null;
        state.shakeTime = 0;
        if (state.gameMode === 'LEVEL') {
          setupLevelBoard(state.currentLevel);
        }
        refillTray(false);
      }

      function cellCenter(r, c) {
        return {
          x: layout.boardX + layout.boardPad + c * (layout.cellSize + layout.cellGap) + layout.cellSize / 2,
          y: layout.boardY + layout.boardPad + r * (layout.cellSize + layout.cellGap) + layout.cellSize / 2
        };
      }

      function triggerShake(power, duration) {
        if (REDUCED_MOTION) return;
        state.shakePower = Math.max(state.shakePower, power);
        state.shakeDuration = Math.max(state.shakeDuration, duration);
        state.shakeTime = Math.max(state.shakeTime, duration);
      }

      function addFloatingText(text, x, y, color, size, subText) {
        state.floatingTexts.push({ text, subText: subText || '', x, y, color, size, t: 0, dur: 1.1 });
      }

      let _weeklyScoreTimer = null;
      function _getWeeklyScoreStorageKey() {
        const weekId = (window.DragonsAuth && typeof window.DragonsAuth.getCurrentWeekId === 'function')
          ? window.DragonsAuth.getCurrentWeekId()
          : 'local';
        return `8x8_weekly_best_${weekId}`;
      }
      function getLocalWeeklyBestScore() {
        try {
          const val = Number(localStorage.getItem(_getWeeklyScoreStorageKey()) || 0);
          return Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
        } catch (_) {
          return 0;
        }
      }
      function saveLocalWeeklyBestScore(sc) {
        const clean = Math.max(0, Math.floor(Number(sc) || 0));
        if (clean <= 0) return;
        try {
          const prev = getLocalWeeklyBestScore();
          if (clean > prev) localStorage.setItem(_getWeeklyScoreStorageKey(), String(clean));
        } catch (_) {}
      }
      function flushWeeklyScoreSync(explicitScore) {
        if (_weeklyScoreTimer) {
          clearTimeout(_weeklyScoreTimer);
          _weeklyScoreTimer = null;
        }
        const sc = Math.max(getLocalWeeklyBestScore(), Math.floor(Number(explicitScore != null ? explicitScore : state.score) || 0));
        if (sc <= 0) return;
        saveLocalWeeklyBestScore(sc);
        if (window.DragonsAuth && window.DragonsAuth.getUser()) {
          const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
          if (typeof window.DragonsAuth.submitWeeklyScore === 'function') {
            window.DragonsAuth.submitWeeklyScore(sc, heroId).catch(() => {});
          }
          if (typeof window.DragonsAuth.submitLeaderboardValidated === 'function') {
            window.DragonsAuth.submitLeaderboardValidated('block_record', sc, heroId).catch(() => {});
          }
        }
      }
      function scheduleWeeklyScoreSync(sc) {
        const clean = Math.max(0, Math.floor(Number(sc) || 0));
        if (clean <= 0) return;
        const prev = getLocalWeeklyBestScore();
        if (clean > prev) {
          saveLocalWeeklyBestScore(clean);
        } else {
          return;
        }
        if (_weeklyScoreTimer) clearTimeout(_weeklyScoreTimer);
        _weeklyScoreTimer = setTimeout(() => {
          _weeklyScoreTimer = null;
          flushWeeklyScoreSync(clean);
        }, 4200);
      }

      function addScore(points) {
        if (points <= 0) return;
        state.score += points;
        if (state.score > state.bestScore) {
          state.bestScore = state.score;
          scheduleSaveProgress();
        }
        scheduleWeeklyScoreSync(state.score);
      }

      function triggerGameOverSoon() {
        if (state.modal !== 'NONE' || state.gameOverDelay > 0) return;
        state.gameOverDelay = 0.72;
        state.hintMove = null;
        state.idleTime = 0;
        flushWeeklyScoreSync(state.score);
        haptic([18, 22, 18]);
      }

      function addGold(amount, popupX, popupY) {
        if (amount <= 0) return;
        if (state.unlimitedGold) {
          state.gold = 999999;
          state.displayGold = 999999;
        } else {
          state.gold += amount;
          if (state.screen === 'PLAYING' && state.modal === 'NONE') {
            state.runGoldEarned = (Number(state.runGoldEarned) || 0) + amount;
          }
        }
        state.goldBump = 1;
        scheduleSaveProgress();
        trackQuestAndAchievements('gold_earn', amount);
        if (popupX !== undefined && popupY !== undefined && !state.unlimitedGold) {
          addFloatingText(`+${amount} G`, popupX, popupY, '#FFE066', 16, '');
        }
      }

      function spendGold(amount) {
        if (state.unlimitedGold) {
          if (amount > 0) trackQuestAndAchievements('gold_spend', amount);
          return true;
        }
        if (state.gold < amount) return false;
        state.gold -= amount;
        saveProgress();
        if (amount > 0) trackQuestAndAchievements('gold_spend', amount);
        return true;
      }

      function fillBoardForAdmin() {
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            state.grid[r][c] = Math.random() < 0.72 ? Math.floor(Math.random() * DRAGON_GEM_COUNT) : -1;
          }
        }
        sound.playRefill();
        triggerShake(5, 0.2);
      }

      const _IS_MOBILE_TOUCH = typeof window !== 'undefined' && Boolean(
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
        ('ontouchstart' in window && (window.innerWidth || 0) <= 900)
      );
      function spawnParticlesAt(x, y, palette, count, upward = 120) {
        if (REDUCED_MOTION) return;
        const cap = _IS_MOBILE_TOUCH ? 110 : 200;
        const effCount = _IS_MOBILE_TOUCH ? Math.max(1, Math.ceil(count * 0.65)) : count;
        for (let i = 0; i < effCount; i++) {
          if (state.particles.length >= cap) state.particles.shift();
          const a = Math.random() * Math.PI * 2;
          const sp = 65 + Math.random() * 255;
          state.particles.push({
            x: x + (Math.random() - 0.5) * 20,
            y: y + (Math.random() - 0.5) * 20,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - (upward * (0.6 + Math.random() * 0.7)),
            size: i % 3 === 0 ? 3 + Math.random() * 3.8 : 4 + Math.random() * 5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 14,
            color: palette[i % palette.length],
            t: 0,
            dur: 0.48 + Math.random() * 0.42,
            kind: i % 3 === 0 ? 'diamond' : 'shard'
          });
        }
      }

      function spawnBlockParticles(r, c, colorIdx, count) {
        const gem = GEMS[colorIdx] || GEMS[0];
        const pt = cellCenter(r, c);
        spawnParticlesAt(pt.x, pt.y, gem.particle, count, 130);
      }

      function spawnEnergyOrb(r, c, colorIdx, delay) {
        const start = cellCenter(r, c);
        const end = { x: layout.eggX, y: layout.eggY };
        const side = start.x < layout.w / 2 ? -1 : 1;
        const cp = {
          x: (start.x + end.x) / 2 + side * (55 + Math.random() * 90),
          y: Math.min(start.y, end.y) - 8 + Math.random() * 125
        };
        const gem = GEMS[colorIdx] || GEMS[0];
        state.orbs.push({
          target: 'egg',
          sx: start.x, sy: start.y, cx: cp.x, cy: cp.y, ex: end.x, ey: end.y,
          color: gem.light, coreColor: gem.main, t: -delay, dur: 0.56 + Math.random() * 0.16, trail: []
        });

        // Color-matched Dragon EXP orb (4 main colors: x2 EXP/block, Air Dragon white: x1 EXP/block)
        // If that dragon is already LV.50, redirect EXP to the Hero at 1/5 rate instead!
        const petId = gem && gem.petId;
        const barTarget = (petId && layout.dragonBars && layout.dragonBars[petId]) ? layout.dragonBars[petId] : null;
        if (petId && barTarget) {
          const orbExp = petId === 'air_dragon' ? 1 : 2;
          if (isDragonMaxLevel(petId)) {
            const heroTargetX = layout.eggX;
            const heroTargetY = Math.max(layout.headerH + 18, layout.eggY - 26);
            const sideH = start.x < layout.w / 2 ? -1 : 1;
            state.orbs.push({
              target: 'hero',
              exp: orbExp / 5,
              sx: start.x, sy: start.y,
              cx: (start.x + heroTargetX) * 0.5 + sideH * (38 + Math.random() * 44),
              cy: Math.min(start.y, heroTargetY) - 8 + Math.random() * 48,
              ex: heroTargetX, ey: heroTargetY,
              color: '#FFF0A6', coreColor: '#F2B93B', t: -(delay + 0.045), dur: 0.46 + Math.random() * 0.14, trail: []
            });
          } else {
            const endD = { x: barTarget.gx, y: barTarget.gy };
            const cpD = {
              x: Math.min(layout.w - 14, start.x + (endD.x - start.x) * 0.55 + 26 + Math.random() * 34),
              y: Math.min(start.y, endD.y) + (start.y - endD.y) * 0.25 - 12 + Math.random() * 44
            };
            state.orbs.push({
              target: 'dragon',
              petId,
              exp: orbExp,
              sx: start.x, sy: start.y, cx: cpD.x, cy: cpD.y, ex: endD.x, ey: endD.y,
              color: gem.light, coreColor: gem.main, t: -(delay + 0.045), dur: 0.44 + Math.random() * 0.12, trail: []
            });
          }
        }
      }

      // =========================================================================
      // 4b. FIRST-LAUNCH GUIDED ONBOARDING (mathematically verified 5-move + trap)
      // =========================================================================
      const INTRO_INITIAL_GRID = [
        [-1, -1, -1, -1, -1, -1, -1, -1],
        [-1, -1, -1,  0,  4,  0,  3, -1],
        [ 1,  2,  3,  4,  0,  1,  2, -1],
        [ 0,  0,  0, -1, -1,  1,  1,  1],
        [ 2,  2,  2, -1, -1,  3,  3,  3],
        [ 2,  3,  4,  0,  1, -1, -1, -1],
        [-1, -1,  2,  1,  2, -1, -1, -1],
        [-1, -1, -1, -1, -1, -1, -1, -1]
      ];
      // Verified results:
      // 1) 1x3 horiz at (1,0) -> 0 clears
      // 2) 2x1 vert  at (1,7) -> clears rows 1 & 2 (combo 1)
      // 3) 1x2 horiz at (6,0) -> 0 clears (streak 3 -> 2)
      // 4) 2x3 block at (5,5) -> clears rows 5 & 6 (combo 2)
      // 5) 2x2 block at (3,3) -> clears rows 3 & 4 -> 64/64 EMPTY (ALL CLEAR!)
      const INTRO_MOVES = [
        { cells: [[0, 0], [0, 1], [0, 2]], color: 0, r: 1, c: 0 },
        { cells: [[0, 0], [1, 0]], spawnCells: [[0, 0], [0, 1]], rotatable: true, targetRows: 2, targetCols: 1, color: 3, r: 1, c: 7 },
        { cells: [[0, 0], [0, 1]], color: 2, r: 6, c: 0 },
        { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], color: 4, r: 5, c: 5 },
        { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: 1, r: 3, c: 3 }
      ];
      // Verified trap board (24/64 cells, max row/col fill 3 -> impossible to clear a line in 2 moves,
      // 1x2 and 2x1 each have 14 valid spots, 3x3 has 0 valid spots!)
      const INTRO_TRAP_BOARD = [
        [-1,  0, -1, -1,  3, -1,  1, -1],
        [-1, -1,  2, -1, -1,  4, -1,  0],
        [ 1, -1, -1,  0, -1, -1,  2, -1],
        [-1,  4, -1, -1,  1, -1, -1,  3],
        [ 2, -1,  3, -1, -1,  0, -1, -1],
        [-1,  1, -1,  4, -1, -1,  3, -1],
        [-1, -1,  0, -1,  2, -1, -1,  4],
        [ 3, -1, -1,  1, -1,  2, -1, -1]
      ];

      function getCurrentIntroMove() {
        if (state.introPhase !== 'GUIDED') return null;
        return INTRO_MOVES[state.introStep] || null;
      }

      function loadIntroStepTray(stepIdx) {
        const move = INTRO_MOVES[stepIdx];
        if (!move) return;
        const dummy = { cells: [[0, 0]], color: 0, rows: 1, cols: 1, used: true, rotatable: false };
        const initCells = (move.spawnCells || move.cells).map((pt) => [pt[0], pt[1]]);
        const piece = makePiece({ cells: initCells }, move.color, Boolean(move.rotatable));
        piece.rotatable = Boolean(move.rotatable);
        piece.requiresRotate = Boolean(
          move.rotatable && move.targetRows && move.targetCols &&
          (piece.rows !== move.targetRows || piece.cols !== move.targetCols)
        );
        state.tray = [dummy, piece, { ...dummy }];
        state.hintMove = { slotIndex: 1, r: move.r, c: move.c };
        state.idleTime = 0;
        syncIntroHUD();
      }

      function syncIntroHUD() {
        if (typeof window.syncIntroOverlayUI === 'function') {
          window.syncIntroOverlayUI();
        }
      }

      function startGuidedIntro() {
        // Random 50/50 hero assignment & classic block style (without interrupting player)
        const assignedHero = Math.random() < 0.5 ? 'helaine' : 'ban';
        state.selectedHero = assignedHero;
        state.heroDraftId = assignedHero;
        state.heroConfirmedV6 = false;
        state.introGuestMode = true;
        state.introDone = false;
        state.introPostAuthDone = false;
        state.introPhase = 'GUIDED';
        state.introStep = 0;
        state.introEasyUntil = 0;
        state.introGiftCine = false;
        state.introMandatoryAuth = false;
        state.introPendingBlockPicker = false;
        state.introTrapTimer = 0;
        state.introTrapPromptDelay = 0;
        state.firstGameOverAuthTimer = 0;
        state.firstGameOverAuthShown = false;
        if (typeof setBlockStyle === 'function') setBlockStyle('classic', false);

        state.grid = INTRO_INITIAL_GRID.map((row) => row.slice());
        state.frost = emptyFrost();
        state.cellBounce = emptyBounce();
        state.score = 0;
        state.displayScore = 0;
        state.combo = 0;
        state.comboBestRank = 0;
        state.streakTurnsLeft = 0;
        state.handsDealt = 0;
        state.petSkillCounter = 0;
        state.revivesUsed = 0;
        state.adRevivesUsed = 0;
        state.modal = 'NONE';
        state.gameOverDelay = 0;
        state.bombMode = false;
        state.bombHover = null;
        state.particles = [];
        state.orbs = [];
        state.dragonCine = null;
        state.vortexBlocks = [];
        state.scorchedCells = [];
        state.projectiles = [];
        state.lightnings = [];
        state.beams = [];
        state.shockwaves = [];
        state.floatingTexts = [];
        state.outerArcs = [];
        state.drag = null;
        state.returning = null;
        state.shakeTime = 0;
        loadIntroStepTray(0);
        // Note: do NOT save introDone=true yet — if user exits mid-intro, restart from step 1!
        syncIntroHUD();
      }

      function beginIntroTrapPhase() {
        state.introPhase = 'TRAP';
        state.introTrapTimer = 0;
        state.introTrapPromptDelay = 0;
        state.grid = INTRO_TRAP_BOARD.map((row) => row.slice());
        state.cellBounce = emptyBounce();
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] !== -1) state.cellBounce[r][c] = 0.72;
          }
        }
        const p1 = makePiece({ cells: [[0, 0], [0, 1]] }, 1, false);
        const p2 = makePiece({ cells: [[0, 0], [1, 0]] }, 2, false);
        const p3 = makePiece({ cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]] }, 0, false);
        p1.rotatable = false;
        p2.rotatable = false;
        p3.rotatable = false;
        state.tray = [p1, p2, p3];
        state.hintMove = null;
        state.idleTime = 0;
        sound.playRefill();
        triggerShake(5, 0.22);
        syncIntroHUD();
      }

      function openIntroSummonPrompt() {
        if (state.introPhase !== 'TRAP') return;
        state.introPhase = 'SUMMON_PROMPT';
        state.introTrapPromptDelay = 0;
        state.drag = null;
        state.hintMove = null;
        sound.playCrack(2);
        syncIntroHUD();
      }

      function skipGuidedIntro() {
        state.introPhase = 'NONE';
        state.introDone = true;
        state.tutorialDone = true;
        state.introGuestMode = !hasActiveAuthUser();
        state.introGiftCine = false;
        state.introTrapTimer = 0;
        state.introTrapPromptDelay = 0;
        state.introEasyUntil = 0;
        state.hintMove = null;
        state.idleTime = 0;
        if (state.selectedHero !== 'helaine' && state.selectedHero !== 'ban') {
          state.selectedHero = Math.random() < 0.5 ? 'helaine' : 'ban';
        }
        saveProgress();
        resetGame();
        syncIntroHUD();
        sound.playPickup();
        if (!state.heroConfirmedV6 && typeof window.openPostIntroHeroSelect === 'function') {
          window.openPostIntroHeroSelect();
        }
      }



