      // =========================================================================
      // 2B. OFFLINE META: ADVENTURE LEVELS, DAILY QUESTS, STREAK & ACHIEVEMENTS
      // =========================================================================
      const STREAK_REWARDS = [20, 30, 45, 60, 80, 100, 150];

      const BADGE_TIER_KEYS = ['bronze', 'silver', 'gold', 'diamond', 'sparkle'];
      // 15 Evolving 5-Tier Categories (Bronze -> Silver -> Gold -> Diamond -> Sparkling Diamond)
      // Rewards tuned to 1/5th (20%) for balanced game economy
      const BADGE_CATEGORIES = [
        { id: 'blocks',           key: 'totalBlocks',        kind: 'stat',   icon: 'blocks',    goals: [1, 500, 2500, 10000, 50000],     rewards: [6, 24, 52, 110, 240] },
        { id: 'lines',            key: 'totalLines',         kind: 'stat',   icon: 'lines',     goals: [1, 100, 500, 2000, 10000],       rewards: [6, 24, 52, 110, 240] },
        { id: 'summons',          key: 'totalDragons',       kind: 'stat',   icon: 'summon',    goals: [1, 15, 60, 200, 750],            rewards: [8, 28, 60, 124, 280] },
        { id: 'streak',           key: 'bestStreak',         kind: 'stat',   icon: 'calendar',  goals: [1, 7, 30, 100, 365],             rewards: [7, 32, 76, 170, 400] },
        { id: 'arena_wins',       key: 'arenaWins',          kind: 'stat',   icon: 'ticket',    goals: [1, 15, 50, 150, 500],            rewards: [10, 36, 76, 160, 360] },
        { id: 'best_score',       key: 'bestScore',          kind: 'stat',   icon: 'score',     goals: [500, 5000, 20000, 60000, 150000],rewards: [7, 26, 56, 120, 270] },
        { id: 'legend_combo',     key: 'totalLegendCombos',  kind: 'stat',   icon: 'combo',     goals: [1, 10, 35, 100, 300],            rewards: [9, 32, 68, 144, 320] },
        { id: 'feed',             key: 'totalFeeds',         kind: 'stat',   icon: 'steak',     goals: [1, 15, 60, 200, 600],            rewards: [6, 22, 48, 104, 220] },
        { id: 'dragon_water',     petId: 'water_dragon',     kind: 'dragon', goals: [5, 15, 30, 40, 50],                                rewards: [8, 26, 56, 110, 240] },
        { id: 'dragon_earth',     petId: 'earth_dragon',     kind: 'dragon', goals: [5, 15, 30, 40, 50],                                rewards: [8, 26, 56, 110, 240] },
        { id: 'dragon_fire',      petId: 'fire_dragon',      kind: 'dragon', goals: [5, 15, 30, 40, 50],                                rewards: [8, 26, 56, 110, 240] },
        { id: 'dragon_lightning', petId: 'lightning_dragon', kind: 'dragon', goals: [5, 15, 30, 40, 50],                                rewards: [8, 26, 56, 110, 240] },
        { id: 'dragon_air',       petId: 'air_dragon',       kind: 'dragon', goals: [5, 15, 30, 40, 50],                                rewards: [11, 32, 68, 136, 300] },
        { id: 'hero_helaine',     heroId: 'helaine',         kind: 'hero',   goals: [5, 20, 45, 75, 100],                               rewards: [10, 30, 64, 140, 300] },
        { id: 'hero_ban',         heroId: 'ban',             kind: 'hero',   goals: [5, 20, 45, 75, 100],                               rewards: [10, 30, 64, 140, 300] }
      ];

      const ACHIEVEMENTS = [
        { id: 'first_clear', title: 'İlk Kıvılcım', desc: '1 satır temizle', goal: 1, reward: 5, key: 'totalLines' },
        { id: 'line_25', title: 'Blok Avcısı', desc: '25 satır temizle', goal: 25, reward: 12, key: 'totalLines' },
        { id: 'combo_4', title: 'Kombo Ustası', desc: 'x4 komboya ulaş', goal: 4, reward: 15, key: 'bestCombo' },
        { id: 'ice_15', title: 'Buz Kıran', desc: '15 buz karesi kır', goal: 15, reward: 14, key: 'totalFrostBroken' },
        { id: 'dragon_3', title: 'Ejderha Terbiyecisi', desc: '3 ejderha çağır', goal: 3, reward: 17, key: 'totalDragons' },
        { id: 'score_5k', title: 'Efsane Skor', desc: '5.000 skora ulaş', goal: 5000, reward: 20, key: 'bestScore' },
        { id: 'bomb_5', title: 'Yıkım Uzmanı', desc: '5 bomba kullan', goal: 5, reward: 13, key: 'totalBombs' },
        { id: 'lvl_5', title: 'Sefer Fatihi', desc: '5. bölümü tamamla', goal: 5, reward: 24, key: 'maxLevelCleared' }
      ];

      const PVP_DAILY_FREE_TICKETS = 5;
      const PVP_TICKET_AD_MAX = 10;
      const PVP_TICKET_BONUS_CAP = 99;
      const ARENA_DAILY_MATCH_LIMIT = 10;
      const STREAK_CALENDAR = [
        { day: 1, gold: 30, foodId: 'berry',        foodQty: 2, summons: 0 },
        { day: 2, gold: 50, foodId: 'berry',        foodQty: 2, summons: 0 },
        { day: 3, gold: 60, foodId: 'steak',        foodQty: 1, summons: 0 },
        { day: 4, gold: 75, foodId: 'steak',        foodQty: 2, summons: 0 },
        { day: 5, gold: 0,  foodId: 'elixir',       foodQty: 1, summons: 1 },
        { day: 6, gold: 0,  foodId: 'elixir',       foodQty: 2, summons: 2 },
        { day: 7, gold: 0,  foodId: 'heart_elixir', foodQty: 1, summons: 5 }
      ];

      const SEASON_MISSION_VERSION = 3;
      const SEASON_XP_PER_TIER = 500;
      // 30-Tier Royal Pass using strictly real in-game items & costumes:
      // Free Track: Gold, Kabuk Güveci (berry), Leviathan Kuyruğu (steak), basic Summon
      // Royal Pass Track: High Gold, Astral İksir (elixir), Ejderha Yüreği İksiri (heart_elixir), Multi-Summon,
      //                   Tier 15 Grand Reward: Orman Muhafızı Helaine, Tier 30 Grand Reward: Aşçı Ban
      const ROYAL_PASS_TIERS = [
        { tier: 1,  rarity: 'common',    free: { gold: 100 },                          royal: { gold: 350 } },
        { tier: 2,  rarity: 'common',    free: { foodId: 'berry', qty: 1 },            royal: { foodId: 'elixir', qty: 1 } },
        { tier: 3,  rarity: 'common',    free: { gold: 120 },                          royal: { summons: 1 } },
        { tier: 4,  rarity: 'rare',      free: { foodId: 'berry', qty: 2 },            royal: { gold: 450 } },
        { tier: 5,  rarity: 'rare',      free: { summons: 1 },                         royal: { foodId: 'heart_elixir', qty: 1 } },
        { tier: 6,  rarity: 'common',    free: { gold: 150 },                          royal: { gold: 500 } },
        { tier: 7,  rarity: 'rare',      free: { foodId: 'steak', qty: 1 },            royal: { foodId: 'elixir', qty: 2 } },
        { tier: 8,  rarity: 'common',    free: { gold: 180 },                          royal: { summons: 2 } },
        { tier: 9,  rarity: 'rare',      free: { foodId: 'berry', qty: 2 },            royal: { gold: 650 } },
        { tier: 10, rarity: 'epic',      milestone: true, free: { summons: 1 },        royal: { foodId: 'heart_elixir', qty: 2 } },
        { tier: 11, rarity: 'common',    free: { gold: 200 },                          royal: { gold: 750 } },
        { tier: 12, rarity: 'common',    free: { foodId: 'berry', qty: 3 },            royal: { foodId: 'elixir', qty: 2 } },
        { tier: 13, rarity: 'rare',      free: { gold: 240 },                          royal: { summons: 2 } },
        { tier: 14, rarity: 'epic',      free: { foodId: 'steak', qty: 1 },            royal: { foodId: 'elixir', qty: 3 } },
        { tier: 15, rarity: 'legendary', milestone: true, free: { summons: 1 },        royal: { costumeId: 'helaine_forest' } },
        { tier: 16, rarity: 'common',    free: { gold: 260 },                          royal: { gold: 900 } },
        { tier: 17, rarity: 'common',    free: { foodId: 'berry', qty: 3 },            royal: { foodId: 'elixir', qty: 2 } },
        { tier: 18, rarity: 'rare',      free: { gold: 300 },                          royal: { summons: 2 } },
        { tier: 19, rarity: 'epic',      free: { foodId: 'steak', qty: 2 },            royal: { gold: 1100 } },
        { tier: 20, rarity: 'epic',      milestone: true, free: { summons: 1 },        royal: { foodId: 'heart_elixir', qty: 2 } },
        { tier: 21, rarity: 'common',    free: { gold: 320 },                          royal: { foodId: 'elixir', qty: 3 } },
        { tier: 22, rarity: 'rare',      free: { foodId: 'berry', qty: 4 },            royal: { summons: 3 } },
        { tier: 23, rarity: 'common',    free: { gold: 360 },                          royal: { gold: 1250 } },
        { tier: 24, rarity: 'rare',      free: { foodId: 'steak', qty: 2 },            royal: { foodId: 'heart_elixir', qty: 2 } },
        { tier: 25, rarity: 'epic',      milestone: true, free: { summons: 1 },        royal: { foodId: 'heart_elixir', qty: 3 } },
        { tier: 26, rarity: 'common',    free: { gold: 400 },                          royal: { gold: 1500 } },
        { tier: 27, rarity: 'rare',      free: { foodId: 'berry', qty: 5 },            royal: { foodId: 'elixir', qty: 3 } },
        { tier: 28, rarity: 'epic',      free: { foodId: 'steak', qty: 2 },            royal: { summons: 3 } },
        { tier: 29, rarity: 'epic',      free: { gold: 500 },                          royal: { summons: 3 } },
        { tier: 30, rarity: 'legendary', milestone: true, free: { summons: 2 },        royal: { costumeId: 'ban_chef' } }
      ];

      // Pool for randomized monthly Season Missions (8 chosen deterministically per YYYY-MM)
      const SEASON_MISSION_POOL = {
        blocks: [
          { id: 'sp_blk_2500', type: 'blocks', target: 2500, rewardPassXp: 460 },
          { id: 'sp_blk_3200', type: 'blocks', target: 3200, rewardPassXp: 540 }
        ],
        lines: [
          { id: 'sp_lin_600', type: 'lines', target: 600, rewardPassXp: 480 },
          { id: 'sp_lin_850', type: 'lines', target: 850, rewardPassXp: 560 }
        ],
        combo: [
          { id: 'sp_cmb_6', type: 'combo', target: 6, rewardPassXp: 400 },
          { id: 'sp_cmb_7', type: 'combo', target: 7, rewardPassXp: 480 }
        ],
        score: [
          { id: 'sp_scr_25k', type: 'score', target: 25000, rewardPassXp: 440 },
          { id: 'sp_scr_40k', type: 'score', target: 40000, rewardPassXp: 540 }
        ],
        dragonLvlCore: [
          { id: 'sp_dl_fire35',  type: 'dragon_lvl', petId: 'fire_dragon',      target: 35, rewardPassXp: 580 },
          { id: 'sp_dl_fire25',  type: 'dragon_lvl', petId: 'fire_dragon',      target: 25, rewardPassXp: 480 },
          { id: 'sp_dl_water30', type: 'dragon_lvl', petId: 'water_dragon',     target: 30, rewardPassXp: 520 },
          { id: 'sp_dl_earth30', type: 'dragon_lvl', petId: 'earth_dragon',     target: 30, rewardPassXp: 520 },
          { id: 'sp_dl_bolt35',  type: 'dragon_lvl', petId: 'lightning_dragon', target: 35, rewardPassXp: 580 },
          { id: 'sp_dl_bolt20',  type: 'dragon_lvl', petId: 'lightning_dragon', target: 20, rewardPassXp: 460 }
        ],
        dragonLvlBonus: [
          { id: 'sp_dl_air20',   type: 'dragon_lvl', petId: 'air_dragon',   target: 20, rewardPassXp: 640, isBonus: true },
          { id: 'sp_dl_air15',   type: 'dragon_lvl', petId: 'air_dragon',   target: 15, rewardPassXp: 540, isBonus: true },
          { id: 'sp_dl_water20', type: 'dragon_lvl', petId: 'water_dragon', target: 20, rewardPassXp: 460 },
          { id: 'sp_dl_earth20', type: 'dragon_lvl', petId: 'earth_dragon', target: 20, rewardPassXp: 460 }
        ],
        summonOrFeed: [
          { id: 'sp_sum_45',  type: 'dragon', target: 45, rewardPassXp: 520 },
          { id: 'sp_sum_60',  type: 'dragon', target: 60, rewardPassXp: 600 },
          { id: 'sp_feed_20', type: 'feed',   target: 20, rewardPassXp: 440 },
          { id: 'sp_feed_30', type: 'feed',   target: 30, rewardPassXp: 520 }
        ],
        squadCp: [
          { id: 'sp_cp_3500', type: 'squad_cp', target: 3500, rewardPassXp: 460 },
          { id: 'sp_cp_5000', type: 'squad_cp', target: 5000, rewardPassXp: 560 }
        ]
      };

      function getServerDateParts(nowMs) {
        const ts = Number.isFinite(Number(nowMs)) ? Number(nowMs) : (typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now());
        const d = new Date(ts + 3 * 3600 * 1000);
        return {
          year: d.getUTCFullYear(),
          month: d.getUTCMonth() + 1,
          day: d.getUTCDate()
        };
      }

      function getCurrentSeasonId(nowMs) {
        const { year, month } = getServerDateParts(nowMs);
        return `${year}-${String(month).padStart(2, '0')}`;
      }

      function getSeasonDaysLeft(nowMs) {
        const { year, month, day } = getServerDateParts(nowMs);
        const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
        return Math.max(1, daysInMonth - day + 1);
      }

      function seededPick(arr, seedVal) {
        return arr[Math.abs(seedVal) % arr.length];
      }

      function generateSeasonMissions(seasonStr = getCurrentSeasonId()) {
        let seed = 0;
        for (let i = 0; i < seasonStr.length; i++) seed = (seed * 37 + seasonStr.charCodeAt(i)) >>> 0;
        const m1 = seededPick(SEASON_MISSION_POOL.blocks, seed + 1);
        const m2 = seededPick(SEASON_MISSION_POOL.lines, seed + 3);
        const m3 = seededPick(SEASON_MISSION_POOL.combo, seed + 5);
        const m4 = seededPick(SEASON_MISSION_POOL.score, seed + 7);
        const m5 = seededPick(SEASON_MISSION_POOL.dragonLvlCore, seed + 11);
        // Ensure second dragon-level mission targets a different dragon
        const altPool = SEASON_MISSION_POOL.dragonLvlBonus.filter((x) => x.petId !== m5.petId);
        const m6 = seededPick(altPool.length ? altPool : SEASON_MISSION_POOL.dragonLvlBonus, seed + 13);
        const m7 = seededPick(SEASON_MISSION_POOL.summonOrFeed, seed + 17);
        const m8 = seededPick(SEASON_MISSION_POOL.squadCp, seed + 19);
        return [m1, m2, m3, m4, m5, m6, m7, m8].map((tpl) => ({
          ...tpl,
          v: SEASON_MISSION_VERSION,
          progress: 0,
          claimed: false
        }));
      }

      const DAILY_RESET_SHIFT_MS = 5 * 3600 * 1000; // 22:00 TRT (UTC+3) === 19:00 UTC
      const SERVER_CLOCK_TZ = 'Europe/Istanbul';
      let _serverClockOffsetMs = 0;
      let _serverClockSynced = false;
      let _lastKnownServerDayKey = '';
      let _lastKnownServerSeasonId = '';

      function getServerNowMs() {
        return Date.now() + _serverClockOffsetMs;
      }

      function formatServerClockHHmm(nowMs) {
        const ts = Number.isFinite(Number(nowMs)) ? Number(nowMs) : getServerNowMs();
        try {
          return new Intl.DateTimeFormat('en-GB', {
            timeZone: SERVER_CLOCK_TZ,
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(new Date(ts));
        } catch (_) {
          const d = new Date(ts + 3 * 3600 * 1000);
          return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
        }
      }

      function formatServerDateDMY(nowMs) {
        const ts = Number.isFinite(Number(nowMs)) ? Number(nowMs) : getServerNowMs();
        try {
          const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: SERVER_CLOCK_TZ,
            day: 'numeric',
            month: '2-digit',
            year: 'numeric'
          }).formatToParts(new Date(ts));
          const day = parts.find((p) => p.type === 'day')?.value || '1';
          const month = parts.find((p) => p.type === 'month')?.value || '01';
          const year = parts.find((p) => p.type === 'year')?.value || '2027';
          return `${Number(day)}.${month}.${year}`;
        } catch (_) {
          const d = new Date(ts + 3 * 3600 * 1000);
          return `${d.getUTCDate()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`;
        }
      }

      function formatServerClockText(nowMs) {
        return `${formatServerDateDMY(nowMs)} · ${formatServerClockHHmm(nowMs)} (UTC+3)`;
      }

      function updateServerClockDOM() {
        if (typeof document === 'undefined') return;
        const label = formatServerClockText();
        ['questsServerClock', 'arenaServerClock', 'shopServerClock'].forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.textContent !== label) el.textContent = label;
        });
        const curDay = getTodayKey();
        const curSeason = getCurrentSeasonId();
        const dayFlipped = Boolean(_lastKnownServerDayKey && _lastKnownServerDayKey !== curDay);
        const seasonFlipped = Boolean(_lastKnownServerSeasonId && _lastKnownServerSeasonId !== curSeason);
        if (dayFlipped || seasonFlipped) {
          _lastKnownServerDayKey = curDay;
          _lastKnownServerSeasonId = curSeason;
          if (typeof ensureDailyMeta === 'function') ensureDailyMeta();
          if (typeof ensureFoodDailyReset === 'function') ensureFoodDailyReset();
          if (typeof state !== 'undefined' && state) {
            if (state.modal === 'ARENA' && typeof renderArenaPicker === 'function') renderArenaPicker();
            if (state.modal === 'QUESTS' && typeof renderQuestsOverlay === 'function') renderQuestsOverlay();
            if (state.modal === 'SHOP' && typeof renderShopCards === 'function') renderShopCards();
          }
        } else {
          if (!_lastKnownServerDayKey) _lastKnownServerDayKey = curDay;
          if (!_lastKnownServerSeasonId) _lastKnownServerSeasonId = curSeason;
        }
      }

      function syncServerClock() {
        const isNativeCap = (() => {
          try {
            return typeof window !== 'undefined' && (
              (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) ||
              window.location?.protocol === 'capacitor:'
            );
          } catch (_) {
            return false;
          }
        })();
        if (isNativeCap || typeof fetch !== 'function') {
          _serverClockSynced = true;
          updateServerClockDOM();
          return Promise.resolve(true);
        }
        const reqStarted = Date.now();
        return fetch('/api/server-time', { cache: 'no-store' })
          .then((r) => {
            const ct = r.headers.get('content-type') || '';
            if (r.status === 404 || (r.ok && !ct.includes('application/json'))) {
              // Static/serverless host without /api/server-time — fall back cleanly
              _serverClockSynced = true;
              updateServerClockDOM();
              return { _fallback: true };
            }
            return r.ok && ct.includes('application/json') ? r.json() : null;
          })
          .then((data) => {
            if (data && data._fallback) return true;
            if (data && Number.isFinite(Number(data.nowMs))) {
              const rtt = Math.max(0, Date.now() - reqStarted);
              const serverNow = Number(data.nowMs) + Math.round(rtt * 0.5);
              _serverClockOffsetMs = serverNow - Date.now();
              _serverClockSynced = true;
              updateServerClockDOM();
              return true;
            }
            return false;
          })
          .catch(() => false);
      }

      syncServerClock();
      if (typeof window !== 'undefined' && !window._serverClockTimersInit) {
        window._serverClockTimersInit = true;
        setInterval(updateServerClockDOM, 15000);
        setInterval(() => { void syncServerClock(); }, 60000);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            void syncServerClock();
          }
        });
      }

      function getTodayKey(nowMs) {
        const ts = Number.isFinite(Number(nowMs)) ? Number(nowMs) : getServerNowMs();
        const d = new Date(ts + DAILY_RESET_SHIFT_MS);
        return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
      }

      function getNextDailyResetMs(nowMs) {
        const ts = Number.isFinite(Number(nowMs)) ? Number(nowMs) : getServerNowMs();
        const shifted = new Date(ts + DAILY_RESET_SHIFT_MS);
        const nextShiftedStart = Date.UTC(
          shifted.getUTCFullYear(),
          shifted.getUTCMonth(),
          shifted.getUTCDate() + 1,
          0, 0, 0, 0
        );
        return nextShiftedStart - DAILY_RESET_SHIFT_MS;
      }

      function getLevelConfig(lvl) {
        // 10 handcrafted layouts, then infinite escalating procedural levels
        const presetFrost = [
          [[3, 3], [3, 4], [4, 3], [4, 4]],
          [[2, 2], [2, 5], [3, 3], [3, 4], [4, 3], [4, 4]],
          [[1, 3], [1, 4], [3, 1], [3, 6], [4, 1], [4, 6], [6, 3], [6, 4]],
          [[2, 2], [2, 3], [2, 4], [2, 5], [5, 2], [5, 3], [5, 4], [5, 5]],
          [[1, 1], [2, 2], [3, 3], [3, 4], [4, 3], [4, 4], [5, 5], [6, 6]],
          [[2, 2], [2, 3], [2, 4], [3, 2], [3, 4], [4, 2], [4, 3], [4, 4], [5, 3]],
          [[1, 2], [1, 5], [2, 3], [2, 4], [3, 1], [3, 6], [4, 1], [4, 6], [5, 3], [5, 4]],
          [[0, 3], [0, 4], [2, 2], [2, 5], [3, 3], [3, 4], [4, 3], [4, 4], [5, 2], [5, 5], [7, 3], [7, 4]],
          [[1, 1], [1, 6], [2, 2], [2, 5], [3, 3], [3, 4], [4, 3], [4, 4], [5, 2], [5, 5], [6, 1], [6, 6]],
          [[1, 2], [1, 3], [1, 4], [1, 5], [3, 1], [3, 2], [3, 5], [3, 6], [5, 2], [5, 3], [5, 4], [5, 5]]
        ];
        const idx = lvl - 1;
        let coords;
        if (idx < presetFrost.length) {
          coords = presetFrost[idx];
        } else {
          coords = [];
          const count = Math.min(18, 10 + Math.floor((lvl - 10) / 2));
          let s = lvl * 7919;
          const used = new Set();
          while (coords.length < count) {
            s = (s * 48271) % 2147483647;
            const r = 1 + (s % 6);
            s = (s * 48271) % 2147483647;
            const c = 1 + (s % 6);
            const k = `${r},${c}`;
            if (!used.has(k)) { used.add(k); coords.push([r, c]); }
          }
        }
        const frostCells = coords.map(([r, c], i) => ({
          r, c,
          hp: lvl >= 4 && i % 3 === 0 ? 2 : 1
        }));
        const lineGoal = Math.min(20, 3 + Math.floor(lvl * 1.15));
        const reward = 45 + lvl * 15;
        return { level: lvl, frostCells, lineGoal, reward };
      }

