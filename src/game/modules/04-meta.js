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
        { day: 1, gold: 20,  foodId: 'berry',  foodQty: 1, summons: 0 },
        { day: 2, gold: 30,  foodId: 'berry',  foodQty: 1, summons: 0 },
        { day: 3, gold: 45,  foodId: 'steak',  foodQty: 1, summons: 0 },
        { day: 4, gold: 60,  foodId: 'berry',  foodQty: 2, summons: 0 },
        { day: 5, gold: 75,  foodId: 'steak',  foodQty: 1, summons: 0 },
        { day: 6, gold: 95,  foodId: 'berry',  foodQty: 2, summons: 0 },
        { day: 7, gold: 120, foodId: 'elixir', foodQty: 1, summons: 1 }
      ];

      const DAILY_QUEST_VERSION = 5;
      const SEASON_MISSION_VERSION = 3;
      const SEASON_XP_PER_TIER = 500;
      // 30-Tier Royal Pass balanced for 90-hour MAX progression (1h/day×90d = 3h/day×30d) & fair PvP:
      // Free Pass totals: 900G, 10× Berry, 2× Steak, 1× Elixir, 5× Ticket, 2× Bomb, 1× Summon
      // Royal Pass totals: 1850G, 8× Berry, 5× Steak, 2× Elixir, 8× Ticket, 5× Bomb, 3× Summon, 3× Revive
      const ROYAL_PASS_TIERS = [
        { tier: 1,  rarity: 'common',    free: { gold: 30 },                                         royal: { gold: 60, foodId: 'berry', qty: 1 } },
        { tier: 2,  rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { tickets: 1 } },
        { tier: 3,  rarity: 'common',    free: { gold: 35 },                                         royal: { gold: 70, bombs: 1 } },
        { tier: 4,  rarity: 'rare',      free: { tickets: 1 },                                       royal: { foodId: 'berry', qty: 2 } },
        { tier: 5,  rarity: 'rare',      free: { gold: 45 },                                         royal: { gold: 80, foodId: 'steak', qty: 1 } },
        { tier: 6,  rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { tickets: 1, foodId: 'berry', qty: 1 } },
        { tier: 7,  rarity: 'rare',      free: { gold: 40 },                                         royal: { gold: 75, revives: 1 } },
        { tier: 8,  rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { foodId: 'berry', qty: 2 } },
        { tier: 9,  rarity: 'rare',      free: { gold: 45 },                                         royal: { gold: 80, bombs: 1 } },
        { tier: 10, rarity: 'legendary', milestone: true, free: { tickets: 1, foodId: 'steak', qty: 1 }, royal: { gold: 100, summons: 1, tickets: 1 } },
        { tier: 11, rarity: 'common',    free: { gold: 35 },                                         royal: { foodId: 'steak', qty: 1 } },
        { tier: 12, rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { gold: 85, tickets: 1 } },
        { tier: 13, rarity: 'rare',      free: { gold: 45 },                                         royal: { bombs: 1, foodId: 'berry', qty: 1 } },
        { tier: 14, rarity: 'epic',      free: { foodId: 'berry', qty: 2 },                          royal: { foodId: 'steak', qty: 1 } },
        { tier: 15, rarity: 'epic',      free: { tickets: 1, gold: 55 },                           royal: { gold: 120, revives: 1, tickets: 1 } },
        { tier: 16, rarity: 'common',    free: { gold: 40 },                                         royal: { foodId: 'berry', qty: 1 } },
        { tier: 17, rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { gold: 90, bombs: 1 } },
        { tier: 18, rarity: 'rare',      free: { gold: 50 },                                         royal: { summons: 1 } },
        { tier: 19, rarity: 'epic',      free: { bombs: 1 },                                         royal: { foodId: 'steak', qty: 1 } },
        { tier: 20, rarity: 'legendary', milestone: true, free: { gold: 90, foodId: 'steak', qty: 1 }, royal: { gold: 180, foodId: 'elixir', qty: 1 } },
        { tier: 21, rarity: 'common',    free: { gold: 45 },                                         royal: { tickets: 1 } },
        { tier: 22, rarity: 'rare',      free: { tickets: 1 },                                       royal: { gold: 100, bombs: 1 } },
        { tier: 23, rarity: 'common',    free: { foodId: 'berry', qty: 1 },                          royal: { gold: 90, foodId: 'steak', qty: 1 } },
        { tier: 24, rarity: 'rare',      free: { gold: 55 },                                         royal: { tickets: 1 } },
        { tier: 25, rarity: 'epic',      free: { foodId: 'berry', qty: 2, gold: 55 },                royal: { gold: 140, revives: 1 } },
        { tier: 26, rarity: 'common',    free: { gold: 55 },                                         royal: { gold: 80 } },
        { tier: 27, rarity: 'rare',      free: { tickets: 1 },                                       royal: { tickets: 1 } },
        { tier: 28, rarity: 'epic',      free: { bombs: 1 },                                         royal: { gold: 100 } },
        { tier: 29, rarity: 'epic',      free: { gold: 60 },                                         royal: { gold: 100 } },
        { tier: 30, rarity: 'legendary', milestone: true, free: { gold: 120, foodId: 'elixir', qty: 1, summons: 1 }, royal: { gold: 300, foodId: 'elixir', qty: 1, summons: 1 } }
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

      function getCurrentSeasonId() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      }

      function getSeasonDaysLeft() {
        const now = new Date();
        const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        return Math.max(1, Math.ceil((nextMonth - now) / 86400000));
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

      function formatServerClockText(nowMs) {
        return `${formatServerClockHHmm(nowMs)} (UTC+3)`;
      }

      function updateServerClockDOM() {
        if (typeof document === 'undefined') return;
        const label = formatServerClockText();
        ['questsServerClock', 'arenaServerClock', 'shopServerClock'].forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.textContent !== label) el.textContent = label;
        });
        const curDay = getTodayKey();
        if (_lastKnownServerDayKey && _lastKnownServerDayKey !== curDay) {
          _lastKnownServerDayKey = curDay;
          if (typeof ensureDailyMeta === 'function') ensureDailyMeta();
          if (typeof ensureFoodDailyReset === 'function') ensureFoodDailyReset();
          if (typeof state !== 'undefined' && state) {
            if (state.modal === 'ARENA' && typeof renderArenaPicker === 'function') renderArenaPicker();
            if (state.modal === 'QUESTS' && typeof renderQuestsOverlay === 'function') renderQuestsOverlay();
            if (state.modal === 'SHOP' && typeof renderShopCards === 'function') renderShopCards();
          }
        } else if (!_lastKnownServerDayKey) {
          _lastKnownServerDayKey = curDay;
        }
      }

      function syncServerClock() {
        if (typeof fetch !== 'function') return Promise.resolve();
        const reqStarted = Date.now();
        return fetch('/api/server-time', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data && Number.isFinite(Number(data.nowMs))) {
              const rtt = Math.max(0, Date.now() - reqStarted);
              const serverNow = Number(data.nowMs) + Math.round(rtt * 0.5);
              _serverClockOffsetMs = serverNow - Date.now();
              _serverClockSynced = true;
              updateServerClockDOM();
            }
          })
          .catch(() => {});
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

      function buildQuestSeries(tier, type, values, baseGold, goldStep, foodFn, ticketCount, passXp) {
        return values.map((target, idx) => ({
          id: `dq_${tier[0]}_${type}_${target}`,
          tier,
          type,
          target,
          rewardGold: baseGold + Math.round((idx / Math.max(1, values.length - 1)) * goldStep),
          rewardFood: foodFn ? foodFn(idx, values.length) : null,
          rewardTickets: ticketCount,
          rewardPassXp: passXp
        }));
      }

      function rangeStep(start, count, step) {
        const out = [];
        for (let i = 0; i < count; i++) out.push(start + i * step);
        return out;
      }

      // 600 unique daily quests (200 Bronze + 200 Silver + 200 Gold), strictly zero overlap across tiers
      // Rebalanced for 90-hour MAX progression (1h/day×90d = 3h/day×30d): ~197G/day, ~660 food EXP/day, 600 PASS XP/day
      const DAILY_QUEST_POOL = {
        bronze: [
          ...buildQuestSeries('bronze', 'blocks',      rangeStep(30, 30, 5),     25, 20, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'score',       rangeStep(800, 25, 200),  25, 20, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'lines',       rangeStep(6, 20, 2),      25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'combo_great', rangeStep(2, 20, 1),      28, 17, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'multi_line',  rangeStep(2, 15, 1),      25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'gold_earn',   rangeStep(100, 20, 20),   25, 20, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'gold_spend',  rangeStep(100, 15, 20),   28, 17, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'xp_gain',     rangeStep(300, 15, 100),  25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'dragon',      rangeStep(1, 8, 1),       28, 17, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'feed',        rangeStep(1, 8, 1),       25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'bomb',        rangeStep(1, 8, 1),       25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'refresh',     rangeStep(1, 8, 1),       25, 15, () => ({ id: 'berry', qty: 1 }), 0, 150),
          ...buildQuestSeries('bronze', 'games',       rangeStep(1, 8, 1),       25, 18, () => ({ id: 'berry', qty: 1 }), 0, 150)
        ],
        silver: [
          ...buildQuestSeries('silver', 'blocks',       rangeStep(180, 30, 10),   50, 25, (i, n) => ({ id: 'berry', qty: i >= n / 2 ? 2 : 1 }), 0, 200),
          ...buildQuestSeries('silver', 'score',        rangeStep(6000, 25, 500), 50, 25, (i, n) => ({ id: 'berry', qty: i >= n / 2 ? 2 : 1 }), 0, 200),
          ...buildQuestSeries('silver', 'lines',        rangeStep(46, 20, 3),     50, 22, (i, n) => ({ id: 'berry', qty: i >= n / 2 ? 2 : 1 }), 0, 200),
          ...buildQuestSeries('silver', 'combo_legend', rangeStep(5, 20, 1),      55, 20, () => ({ id: 'berry', qty: 2 }), 0, 200),
          ...buildQuestSeries('silver', 'multi_line',   rangeStep(17, 20, 1),     52, 22, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'combo_great',  rangeStep(22, 15, 2),     50, 22, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'gold_earn',    rangeStep(500, 20, 50),   50, 25, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'gold_spend',   rangeStep(400, 12, 50),   55, 20, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'xp_gain',      rangeStep(1800, 14, 200), 50, 25, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'dragon',       rangeStep(9, 6, 1),       52, 22, () => ({ id: 'berry', qty: 2 }), 0, 200),
          ...buildQuestSeries('silver', 'feed',         rangeStep(9, 6, 1),       50, 22, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'bomb',         rangeStep(9, 6, 1),       52, 22, () => ({ id: 'berry', qty: 1 }), 0, 200),
          ...buildQuestSeries('silver', 'refresh',      rangeStep(9, 6, 1),       50, 20, () => ({ id: 'berry', qty: 1 }), 0, 200)
        ],
        gold: [
          ...buildQuestSeries('gold', 'blocks',       rangeStep(480, 30, 20),    80, 35, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'score',        rangeStep(19000, 25, 1000),85, 35, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'lines',        rangeStep(105, 20, 5),     82, 33, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'combo_legend', rangeStep(25, 25, 2),      90, 30, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'multi_line',   rangeStep(38, 20, 2),      85, 30, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'combo_great',  rangeStep(52, 15, 2),      82, 33, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'gold_earn',    rangeStep(1500, 20, 100),  80, 35, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'gold_spend',   rangeStep(1000, 15, 100),  90, 30, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'xp_gain',      rangeStep(4500, 12, 500),  85, 35, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'dragon',       rangeStep(15, 6, 2),       90, 30, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'feed',         rangeStep(15, 6, 2),       82, 30, () => ({ id: 'steak', qty: 1 }), 1, 250),
          ...buildQuestSeries('gold', 'triple_line',  rangeStep(3, 6, 2),        92, 28, () => ({ id: 'elixir', qty: 1 }), 1, 250)
        ]
      };

      function hashQuestSeed(str) {
        let h = 2166136261 >>> 0;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619) >>> 0;
        }
        return h >>> 0;
      }

      function generateDailyQuests(dateStr, salt = 0) {
        const sKey = `${dateStr}#${salt}`;
        const h1 = hashQuestSeed(`${sKey}:bronze`);
        const h2 = hashQuestSeed(`${sKey}:silver`);
        const h3 = hashQuestSeed(`${sKey}:gold`);
        const bronze = DAILY_QUEST_POOL.bronze[h1 % DAILY_QUEST_POOL.bronze.length];
        let silverCandidates = DAILY_QUEST_POOL.silver.filter((q) => q.type !== bronze.type);
        if (!silverCandidates.length) silverCandidates = DAILY_QUEST_POOL.silver;
        const silver = silverCandidates[h2 % silverCandidates.length];
        let goldCandidates = DAILY_QUEST_POOL.gold.filter((q) => q.type !== bronze.type && q.type !== silver.type);
        if (!goldCandidates.length) goldCandidates = DAILY_QUEST_POOL.gold;
        const gold = goldCandidates[h3 % goldCandidates.length];

        return [bronze, silver, gold].map((tpl) => ({
          ...tpl,
          rewardFood: tpl.rewardFood ? { ...tpl.rewardFood } : null,
          v: DAILY_QUEST_VERSION,
          progress: 0,
          claimed: false
        }));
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

