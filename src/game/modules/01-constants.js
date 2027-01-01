
      // =========================================================================
      // 1. CONSTANTS, GEMS, MONSTERS & JOKER POWERS
      // =========================================================================
      const GRID_SIZE = 8;
      const DRAG_OFFSET_Y = 58;
      const REDUCED_MOTION = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      function getDragOffsetY() {
        return Math.round(Math.max(DRAG_OFFSET_Y, Math.min(96, layout.cellSize * 1.18 + 8)));
      }
      function getNumLocale() {
        const lang = (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
        if (lang === 'tr') return 'tr-TR';
        if (lang === 'de') return 'de-DE';
        if (lang === 'fr') return 'fr-FR';
        return 'en-US';
      }
      function fmtNum(val) {
        const n = Number(val);
        if (!Number.isFinite(n)) return '0';
        const loc = getNumLocale();
        const out = Math.round(n).toLocaleString(loc);
        return loc === 'fr-FR' ? out.replace(/[\u202f\u00a0]/g, ' ') : out;
      }
      const SAVE_KEY = 'blok8x8_dragons_v5';
      const LEGACY_SAVE_KEY = 'blok8x8_dragons_v4';
      const LEGACY_BEST_KEY = 'blok8x8_aaa_best_v1';

      const POWER_COSTS = {
        bomb: 90,
        refresh: 40,
        dragon: 200
      };
      const HERO_CHANGE_COST = 250;
      const AD_GOLD_REWARD = 100;

      const DRAGON_GEM_COUNT = 5;
      const GEMS = [
        { // 0: Fire Dragon (Pure Crimson Ruby — NO orange)
          id: 'fire', petId: 'fire_dragon',
          main: '#F0183A', light: '#FF9EB2', mid: '#B50A26', dark: '#5C0312', lip: '#38010A',
          spec: '#FFD6DF', bounce: '#FF5978',
          glow: 'rgba(240, 24, 58, 0.78)', particle: ['#FF5C77', '#FFD1DA', '#E01234', '#FFFFFF']
        },
        { // 1: Water Dragon (Pure Azure Sky-Sapphire)
          id: 'water', petId: 'water_dragon',
          main: '#148FFF', light: '#A6DBFF', mid: '#0A5BC9', dark: '#05296E', lip: '#021742',
          spec: '#D8F2FF', bounce: '#4DBEFF',
          glow: 'rgba(20, 143, 255, 0.78)', particle: ['#64C2FF', '#D4F4FF', '#1270EB', '#FFFFFF']
        },
        { // 2: Earth Dragon (Pure Emerald Jade)
          id: 'earth', petId: 'earth_dragon',
          main: '#14CF6E', light: '#A8FFD2', mid: '#069950', dark: '#024E28', lip: '#013319',
          spec: '#D8FFEA', bounce: '#4CF09C',
          glow: 'rgba(20, 207, 110, 0.76)', particle: ['#54F5A2', '#D4FFE7', '#08AE5C', '#FFFFFF']
        },
        { // 3: Lightning Dragon (Pure Electric Canary-Gold Yellow — ZERO orange)
          id: 'lightning', petId: 'lightning_dragon',
          main: '#FFD914', light: '#FFF8A6', mid: '#E0BA00', dark: '#7F6800', lip: '#4D3F00',
          spec: '#FFFCE0', bounce: '#FFEB5E',
          glow: 'rgba(255, 220, 24, 0.82)', particle: ['#FFEC5C', '#FFFBD1', '#E6C200', '#FFFFFF']
        },
        { // 4: Air Dragon (Pure Silver-Ice Frost Diamond)
          id: 'air', petId: 'air_dragon',
          main: '#CDE2F4', light: '#FFFFFF', mid: '#92B1CC', dark: '#4E6B86', lip: '#2E4357',
          spec: '#F6FBFF', bounce: '#AED8FF',
          glow: 'rgba(196, 228, 255, 0.82)', particle: ['#FFFFFF', '#E0F2FF', '#A4C8E8', '#F0F8FF']
        },
        { // 5: Legacy alias for Air (safe for older saved boards containing index 5)
          id: 'air', petId: 'air_dragon',
          main: '#CDE2F4', light: '#FFFFFF', mid: '#92B1CC', dark: '#4E6B86', lip: '#2E4357',
          spec: '#F6FBFF', bounce: '#AED8FF',
          glow: 'rgba(196, 228, 255, 0.82)', particle: ['#FFFFFF', '#E0F2FF', '#A4C8E8', '#F0F8FF']
        },
        // Special joker Royal Amethyst prism gem (index 6)
        {
          id: 'joker', petId: null,
          main: '#A855F7', light: '#F0D4FF', mid: '#7E22CE', dark: '#3B0764', lip: '#22033D',
          spec: '#F8ECFF', bounce: '#C084FC',
          glow: 'rgba(168, 85, 247, 0.88)', particle: ['#E8B8FF', '#A855F7', '#D8B4FE', '#FFFFFF']
        }
      ];

      // Exact EXP required to advance FROM level L TO level L+1 (index = L, 1..49)
      // Target pacing: 45 days × 2-3 hours/day (active play + daily feasts + 200G summons) => Lv.50 LEGEND (390,000 total EXP)
      // Lv.1-14 BABY (11,825 EXP -> ~1.4 days), Lv.15-34 YOUNG (98,400 EXP -> ~11.4 days), Lv.35-49 ADULT (279,775 EXP -> ~32.2 days), Lv.50 LEGEND
      const EXP_TO_NEXT = [
        0,
        200, 250, 300, 420, 480, 600, 725, 825, 950, 1125, 1250, 1425, 1550, 1725,
        1925, 2100, 2275, 2500, 2800, 3000, 3300, 3600, 3900, 4300, 4700, 5100, 5600, 6000, 6500, 7100, 7600, 8100, 8700, 9300,
        9900, 10750, 11500, 12500, 13500, 14750, 16000, 17500, 19000, 20750, 22500, 24500, 26500, 28750, 31375
      ];

      function getDragonFormStage(level) {
        // Maps to artwork/voice stage index (0=Baby, 1=Young, 2=Adult/Legend)
        if (level >= 35) return 2; // Adult (35-49) & Legend (50)
        if (level >= 15) return 1; // Young (15-34)
        return 0;                  // Baby (1-14)
      }

      function getDragonTier(level) {
        if (level >= 50) return 3; // LEGEND
        if (level >= 35) return 2; // ADULT
        if (level >= 15) return 1; // YOUNG
        return 0;                  // BABY
      }

      // =========================================================================
      // PHASE 1 PvP / RPG ENGINE (Balanced 1 Hero Lv.1-100 + 3 Dragons Lv.1-50)
      // =========================================================================
      const DRAGON_RESPEC_GOLD = 250;
      const HERO_RESPEC_GOLD = 300;
      const DRAGON_STAT_SOFT_CAP = 25; // max 25 of 49 manual pts into any single stat
      const HERO_STAT_SOFT_CAP = 40;   // max 40 of 99 manual pts into any single stat
      const DRAGON_PT_GAIN = { hp: 105, atk: 12.5, def: 12, spd: 4.5 };
      const HERO_PT_GAIN   = { hp: 70, atk: 7.5, def: 8.25, spd: 2.5 };

      const ELEMENT_BEATS = {
        lightning_dragon: 'water_dragon',
        water_dragon: 'fire_dragon',
        fire_dragon: 'air_dragon',
        air_dragon: 'earth_dragon',
        earth_dragon: 'lightning_dragon'
      };

      const DRAGON_STAT_BASE = {
        water_dragon:     { hp: [2525, 151.5], atk: [300, 21.5], def: [220, 14],   spd: [230, 6.5] },
        earth_dragon:     { hp: [2455, 147.5], atk: [225, 16],   def: [270, 15],   spd: [180, 5] },
        fire_dragon:      { hp: [2220, 133],   atk: [390, 28],   def: [170, 11],   spd: [240, 6.5] },
        lightning_dragon: { hp: [2035, 130],   atk: [325, 24.5], def: [180, 11.5], spd: [300, 8.5] },
        air_dragon:       { hp: [2250, 135],   atk: [300, 21.5], def: [250, 16],   spd: [250, 7] }
      };

      const HERO_STAT_BASE = {
        helaine: { hp: [2400, 82.5], atk: [280, 10.75], def: [230, 8.75], spd: [230, 3.6] },
        ban:     { hp: [2275, 79],   atk: [310, 11.6],  def: [210, 8.1],  spd: [250, 4] }
      };

      const FOOD_AD_COOLDOWN_MS = 3 * 60 * 60 * 1000;
      const REWARD_ART = {
        calendarBg: './assets/game/rewards/calendar_bg.webp',
        loginCalendarImg: './assets/aistudio/image_cd1a7fe7_e2bb7af0.webp',
        gold: './assets/aistudio/image_78345340_7023af3c.webp',
        berry: './assets/game/rewards/dragon_food_bowl.webp?v=2',
        steak: './assets/game/rewards/dragon_feast_steak.webp?v=2',
        elixir: './assets/game/rewards/astral_elixir_vial.webp?v=2',
        heart_elixir: './assets/game/rewards/cut/heart_elixir.webp?v=2',
        summon: './assets/game/rewards/cut/summon.webp?v=2',
        questSummon: './assets/game/rewards/quest_summon_egg.webp',
        ticket: './assets/game/rewards/icon_arena_ticket.webp',
        bomb: './assets/game/rewards/icon_arcane_bomb.webp',
        revive: './assets/game/rewards/icon_revive_crystal.webp',
        crown: './assets/game/rewards/icon_royal_crown.webp',
        costume_shard: './assets/game/rewards/cut/costume_shard.webp?v=1'
      };
      // Unified weekly reward tiers (user requested Record rewards match Arena rewards)
      const WEEKLY_RANK_REWARDS = {
        r1: { heart_elixir: 5, summon: 10, costume_shards: 3 },
        r2: { heart_elixir: 3, summon: 5,  costume_shards: 2 },
        r3: { heart_elixir: 2, summon: 3,  costume_shards: 1 },
        r4_10: { heart_elixir: 1, summon: 2, costume_shards: 0 }
      };
      const COSTUME_SHARD_CRAFT_COST = 10;
      const BADGE_ART = {
        blocks: './assets/game/badges/badge_block_breaker.webp?v=2',
        lines: './assets/game/badges/badge_line_master.webp?v=2',
        summons: './assets/game/badges/badge_dragon_summoner.webp?v=2',
        streak: './assets/game/badges/badge_loyal_keeper.webp?v=2',
        arena_wins: './assets/game/badges/badge_arena_champion.webp?v=2',
        best_score: './assets/game/badges/badge_score_legend.webp?v=2',
        legend_combo: './assets/game/badges/badge_combo_sovereign.webp?v=2',
        feed: './assets/game/badges/badge_dragon_caretaker.webp?v=2'
      };
      const FOOD_ITEMS = [
        { id: 'berry',        img: REWARD_ART.berry,        icon: '🍖', exp: 100,  cost: 300,  dailyLimit: 5 },
        { id: 'steak',        img: REWARD_ART.steak,        icon: '🥩', exp: 260,  cost: 700,  dailyLimit: 2 },
        { id: 'elixir',       img: REWARD_ART.elixir,       icon: '🧪', exp: 650,  cost: 1600, dailyLimit: 1 },
        { id: 'heart_elixir', img: REWARD_ART.heart_elixir, icon: '💖', exp: 1500, cost: 0,    dailyLimit: 0, adOnly: true }
      ];
      const FOOD_MAP = Object.fromEntries(FOOD_ITEMS.map((f) => [f.id, f]));

      function getHeroExpToNext(level) {
        const l = Math.max(1, Math.min(100, Number(level) || 1));
        if (l >= 100) return 0;
        // Total Lv.1->100: ~386,826 EXP (matches Dragon 390,000 EXP => ~45 days × 2.5 hrs/day)
        return Math.round(250 + l * 36 + l * l * 0.56);
      }

      function normalizeAlloc(raw, cap) {
        const src = raw && typeof raw === 'object' ? raw : {};
        return {
          hp:  Math.max(0, Math.min(cap, Math.floor(Number(src.hp)  || 0))),
          atk: Math.max(0, Math.min(cap, Math.floor(Number(src.atk) || 0))),
          def: Math.max(0, Math.min(cap, Math.floor(Number(src.def) || 0))),
          spd: Math.max(0, Math.min(cap, Math.floor(Number(src.spd) || 0)))
        };
      }

      function getElementMultiplier(atkId, defId) {
        if (!atkId || !defId || atkId === defId) return 1.00;
        const atkIsDragon = Boolean(DRAGON_STAT_BASE[atkId]);
        const defIsDragon = Boolean(DRAGON_STAT_BASE[defId]);
        // Humans (Heroes) have no elemental advantage or weakness against dragons
        if (!atkIsDragon || !defIsDragon) return 1.00;
        if (ELEMENT_BEATS[atkId] === defId) return 1.18;
        if (ELEMENT_BEATS[defId] === atkId) return 0.88;
        return 1.00;
      }

      // Diminishing-return damage curve guarantees zero one-shots in 4v4 Arena
      function computePvpDamage(atk, def, elemMult = 1.0) {
        return Math.max(75, Math.round(atk * (500 / (500 + Math.max(0, def))) * elemMult));
      }

      function computeCombatPower(s) {
        return Math.round(s.hp * 0.09 + s.atk * 0.76 + s.def * 0.64 + s.spd * 0.48);
      }

      function computeDragonStats(petId, level, alloc) {
        const b = DRAGON_STAT_BASE[petId] || DRAGON_STAT_BASE.water_dragon;
        const lv = Math.max(1, Math.min(50, Number(level) || 1)) - 1;
        const a = normalizeAlloc(alloc, DRAGON_STAT_SOFT_CAP);
        const stats = {
          hp:  Math.round(b.hp[0]  + lv * b.hp[1]  + a.hp  * DRAGON_PT_GAIN.hp),
          atk: Math.round(b.atk[0] + lv * b.atk[1] + a.atk * DRAGON_PT_GAIN.atk),
          def: Math.round(b.def[0] + lv * b.def[1] + a.def * DRAGON_PT_GAIN.def),
          spd: Math.round(b.spd[0] + lv * b.spd[1] + a.spd * DRAGON_PT_GAIN.spd)
        };
        return { ...stats, cp: computeCombatPower(stats), alloc: a };
      }

      function computeHeroStats(heroId, level, alloc) {
        const key = heroId === 'ban' ? 'ban' : 'helaine';
        const b = HERO_STAT_BASE[key];
        const lv = Math.max(1, Math.min(100, Number(level) || 1)) - 1;
        const a = normalizeAlloc(alloc, HERO_STAT_SOFT_CAP);
        const cBonus = (typeof getActiveCostumeBonus === 'function')
          ? getActiveCostumeBonus(key)
          : { atkPct: 0, defPct: 0, hpPct: 0 };
        const baseHp  = b.hp[0]  + lv * b.hp[1]  + a.hp  * HERO_PT_GAIN.hp;
        const baseAtk = b.atk[0] + lv * b.atk[1] + a.atk * HERO_PT_GAIN.atk;
        const baseDef = b.def[0] + lv * b.def[1] + a.def * HERO_PT_GAIN.def;
        const stats = {
          hp:  Math.round(baseHp  * (1 + (cBonus.hpPct  || 0))),
          atk: Math.round(baseAtk * (1 + (cBonus.atkPct || 0))),
          def: Math.round(baseDef * (1 + (cBonus.defPct || 0))),
          spd: Math.round(b.spd[0] + lv * b.spd[1] + a.spd * HERO_PT_GAIN.spd)
        };
        return { ...stats, cp: computeCombatPower(stats), alloc: a };
      }

      const HERO_SYNERGY = {
        helaine: { dragons: ['water_dragon', 'earth_dragon'], stat: 'hp', pct: 0.07 },
        ban:     { dragons: ['fire_dragon', 'lightning_dragon'], stat: 'atk', pct: 0.12 }
      };

      function isHeroSynergyActive(heroId, teamArr) {
        const key = heroId === 'ban' ? 'ban' : 'helaine';
        const syn = HERO_SYNERGY[key];
        if (!syn || !Array.isArray(teamArr)) return false;
        return syn.dragons.every((id) => teamArr.includes(id));
      }

      function computeHeroStatsWithSynergy(heroId, level, alloc, teamArr) {
        const key = heroId === 'ban' ? 'ban' : 'helaine';
        const base = computeHeroStats(key, level, alloc);
        const syn = HERO_SYNERGY[key];
        const active = isHeroSynergyActive(key, teamArr);
        if (!active || !syn) {
          return { ...base, baseCp: base.cp, synergyActive: false, synergyStat: syn.stat, synergyPct: syn.pct, synergyBonus: 0 };
        }
        const boostedVal = Math.round(base[syn.stat] * (1 + syn.pct));
        const bonus = boostedVal - base[syn.stat];
        const next = { ...base, [syn.stat]: boostedVal };
        return {
          ...next,
          cp: computeCombatPower(next),
          baseCp: base.cp,
          synergyActive: true,
          synergyStat: syn.stat,
          synergyPct: syn.pct,
          synergyBonus: bonus
        };
      }

      function getSpentPoints(alloc) {
        if (!alloc) return 0;
        return (alloc.hp || 0) + (alloc.atk || 0) + (alloc.def || 0) + (alloc.spd || 0);
      }

