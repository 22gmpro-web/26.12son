      // =========================================================================
      // 4 DIFFICULTY TIERS (Strict top-to-bottom order: Green -> Blue -> Red -> Gold)
      // 100 Unique Bots (25 per tier) with distinct levels, stat efficiency & AI IQ
      // =========================================================================
      const ARENA_UNLOCK_MIN_LEVEL = 5;
      const ARENA_ALL_DRAGON_IDS = ['fire_dragon', 'water_dragon', 'earth_dragon', 'lightning_dragon', 'air_dragon'];
      const ARENA_ELEMENT_IDS = ['fire_dragon', 'water_dragon', 'earth_dragon', 'lightning_dragon', 'air_dragon'];
      const ARENA_ELEMENT_THEMES = {
        fire_dragon: {
          accent: '#ff9a52', bg1: 'rgba(116, 32, 12, 0.90)', bg2: 'rgba(42, 12, 8, 0.95)',
          border: 'rgba(255, 124, 62, 0.72)', glow: 'rgba(255, 92, 34, 0.42)',
          tintTop: 'rgba(255, 102, 38, 0.40)', tintBot: 'rgba(196, 48, 18, 0.32)'
        },
        water_dragon: {
          accent: '#7cd8ff', bg1: 'rgba(12, 66, 112, 0.90)', bg2: 'rgba(6, 26, 52, 0.95)',
          border: 'rgba(72, 188, 255, 0.72)', glow: 'rgba(56, 178, 255, 0.42)',
          tintTop: 'rgba(56, 188, 255, 0.38)', tintBot: 'rgba(18, 102, 184, 0.30)'
        },
        earth_dragon: {
          accent: '#7cf2a6', bg1: 'rgba(16, 74, 42, 0.90)', bg2: 'rgba(8, 32, 18, 0.95)',
          border: 'rgba(78, 222, 128, 0.72)', glow: 'rgba(52, 211, 153, 0.40)',
          tintTop: 'rgba(62, 212, 122, 0.36)', tintBot: 'rgba(26, 118, 56, 0.28)'
        },
        lightning_dragon: {
          accent: '#ffe878', bg1: 'rgba(98, 76, 14, 0.90)', bg2: 'rgba(38, 28, 6, 0.95)',
          border: 'rgba(255, 216, 78, 0.74)', glow: 'rgba(255, 208, 56, 0.42)',
          tintTop: 'rgba(255, 214, 68, 0.36)', tintBot: 'rgba(176, 124, 18, 0.28)'
        },
        air_dragon: {
          accent: '#d6f0ff', bg1: 'rgba(34, 64, 88, 0.90)', bg2: 'rgba(16, 28, 42, 0.95)',
          border: 'rgba(186, 226, 255, 0.72)', glow: 'rgba(168, 220, 255, 0.38)',
          tintTop: 'rgba(196, 232, 255, 0.34)', tintBot: 'rgba(82, 134, 174, 0.26)'
        }
      };

      function getValidArenaElement(id) {
        return ARENA_ELEMENT_IDS.includes(id) ? id : '';
      }

      function ensureActiveArenaElement() {
        const existing = getValidArenaElement(state && state.activeArenaElement);
        if (existing) return existing;
        const picked = ARENA_ELEMENT_IDS[Math.floor(Math.random() * ARENA_ELEMENT_IDS.length)];
        if (state) {
          state.activeArenaElement = picked;
          if (typeof saveProgress === 'function') saveProgress();
        }
        return picked;
      }

      function applyArenaElementCssVars(el, elemId) {
        if (!el) return;
        const valid = getValidArenaElement(elemId);
        if (!valid) {
          el.classList.remove('has-arena-elem');
          ['--arena-accent', '--arena-bg1', '--arena-bg2', '--arena-border', '--arena-glow', '--arena-tint-top', '--arena-tint-bot'].forEach((k) => el.style.removeProperty(k));
          return;
        }
        const th = ARENA_ELEMENT_THEMES[valid];
        el.classList.add('has-arena-elem');
        el.style.setProperty('--arena-accent', th.accent);
        el.style.setProperty('--arena-bg1', th.bg1);
        el.style.setProperty('--arena-bg2', th.bg2);
        el.style.setProperty('--arena-border', th.border);
        el.style.setProperty('--arena-glow', th.glow);
        el.style.setProperty('--arena-tint-top', th.tintTop);
        el.style.setProperty('--arena-tint-bot', th.tintBot);
      }

      // All 7 uploaded 9:16 floating rune platform arenas (Light & Darkness are visual-only test themes; no Light/Dark dragons added!)
      const ARENA_STAGE_BG_ORDER = [
        'fire_dragon',
        'water_dragon',
        'earth_dragon',
        'air_dragon',
        'lightning_dragon',
        'light_preview',
        'darkness_preview'
      ];
      const ARENA_STAGE_BGS = {
        fire_dragon:      { url: './assets/game/arena/bg_fire.webp',      label: 'ATEŞ',     accent: '#ff9a52', glow: 'rgba(255,92,34,0.42)' },
        water_dragon:     { url: './assets/game/arena/bg_water.webp',     label: 'SU',       accent: '#7cd8ff', glow: 'rgba(56,178,255,0.42)' },
        earth_dragon:     { url: './assets/game/arena/bg_earth.webp',     label: 'TOPRAK',   accent: '#7cf2a6', glow: 'rgba(52,211,153,0.40)' },
        air_dragon:       { url: './assets/game/arena/bg_air.webp',       label: 'HAVA',     accent: '#d6f0ff', glow: 'rgba(168,220,255,0.38)' },
        lightning_dragon: { url: './assets/game/arena/bg_lightning.webp', label: 'YILDIRIM', accent: '#ffe878', glow: 'rgba(255,208,56,0.42)' },
        light_preview:    { url: './assets/game/arena/bg_light.webp',     label: 'IŞIK',     accent: '#fff3b0', glow: 'rgba(255,232,128,0.45)' },
        darkness_preview: { url: './assets/game/arena/bg_darkness.webp',  label: 'KARANLIK', accent: '#d8b4fe', glow: 'rgba(168,85,247,0.45)' }
      };

      function arenaApplyStageBg(bgKey) {
        const key = (bgKey && ARENA_STAGE_BGS[bgKey]) ? bgKey : 'fire_dragon';
        const info = ARENA_STAGE_BGS[key];
        if (typeof arenaState === 'object' && arenaState) arenaState.bgPreviewKey = key;
        const plat = document.getElementById('arenaPlatformBg');
        if (plat) plat.src = info.url;
        const amb = document.querySelector('#arenaCamera .arena-bg-img');
        if (amb) amb.src = info.url;
        const btn = document.getElementById('abArenaThemeBtn');
        if (btn) {
          const isAdmin = Boolean(state && state.adminUnlocked);
          btn.hidden = !isAdmin;
          btn.style.display = isAdmin ? '' : 'none';
          btn.textContent = info.label;
          btn.style.borderColor = info.accent;
          btn.style.color = info.accent;
          btn.style.boxShadow = `0 0 10px ${info.glow}`;
        }
        const ov = document.getElementById('arenaOverlay');
        if (ov) ov.classList.add('battle-25d');
      }

      function arenaRestorePickerBg() {
        const ov = document.getElementById('arenaOverlay');
        if (ov) ov.classList.remove('battle-25d');
        const amb = document.querySelector('#arenaCamera .arena-bg-img');
        if (amb) amb.src = './assets/game/arena/arena_colosseum_bg.webp';
      }

      function getArenaDailyMatchesStatus() {
        const prevDay = state && state.arenaMatchesDate;
        if (typeof ensureDailyMeta === 'function') ensureDailyMeta();
        const today = typeof getTodayKey === 'function' ? getTodayKey() : '';
        const dayRolled = Boolean(prevDay && today && prevDay !== today);
        const now = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
        const limit = (typeof ARENA_DAILY_MATCH_LIMIT === 'number' && ARENA_DAILY_MATCH_LIMIT > 0) ? ARENA_DAILY_MATCH_LIMIT : 10;
        const used = Math.max(0, Math.min(limit, Number(state && state.arenaMatchesToday) || 0));
        const reached = used >= limit;
        const resetMs = typeof getNextDailyResetMs === 'function' ? getNextDailyResetMs(now) : (now + 86400000);
        return {
          used,
          limit,
          reached,
          remainingMs: reached ? Math.max(0, resetMs - now) : 0,
          dayRolled
        };
      }

      const ARENA_TIERS = [
        {
          tier: 0, key: 'easy', label: 'KOLAY',
          accent: '#32d399', glow: 'rgba(50, 211, 153, 0.30)', border: '#32d399',
          lvMin: -4, lvMax: 2, statEff: 0.38, scale: 0.86, aiLevel: 'easy',
          goldMin: 15, goldMax: 24, ptsMin: 15, ptsMax: 16
        },
        {
          tier: 1, key: 'medium', label: 'ORTA',
          accent: '#3ea6ff', glow: 'rgba(62, 166, 255, 0.30)', border: '#3ea6ff',
          lvMin: -2, lvMax: 3, statEff: 0.68, scale: 0.95, aiLevel: 'medium',
          goldMin: 25, goldMax: 34, ptsMin: 17, ptsMax: 18
        },
        {
          tier: 2, key: 'hard', label: 'ZOR',
          accent: '#d46256', glow: 'rgba(212, 98, 86, 0.30)', border: '#d46256',
          lvMin: 0, lvMax: 4, statEff: 0.96, scale: 1.03, aiLevel: 'hard',
          goldMin: 35, goldMax: 49, ptsMin: 19, ptsMax: 20
        },
        {
          tier: 3, key: 'master', label: 'USTA',
          accent: '#ddb953', glow: 'rgba(221, 185, 83, 0.32)', border: '#ddb953',
          lvMin: 2, lvMax: 5, statEff: 1.00, scale: 1.08, aiLevel: 'master',
          goldMin: 50, goldMax: 63, ptsMin: 22, ptsMax: 23
        }
      ];

      const ARENA_BOT_NAMES_BY_TIER = [
        // Tier 0 (Easy / Green) — 25 unique bots (A-Z0-9, 3-9 chars, no underscores/punctuation)
        ['MARK', 'CEMIL14', 'NOVAKID', 'EFECAN', 'TOBI99', 'MERT34', 'PIPPA', 'KUZEY01', 'ZEKIBOY', 'LINAX', 'BATU34', 'NICOJR', 'ARAS22', 'SUDEK', 'POYRAZ', 'MILOG', 'EKIN07', 'DORAPLAY', 'SAMETX', 'TUNAB', 'KAAN06', 'MAYAR', 'OZAN11', 'CANSUT', 'LUKASV'],
        // Tier 1 (Medium / Blue) — 25 unique bots (A-Z0-9, 3-9 chars, no underscores/punctuation)
        ['SORABLADE', 'BORA07', 'KIRAX', 'DENIZHAN', 'RYUJI', 'SELINPRO', 'KEREM35', 'VEX91', 'ATLASTR', 'MERVEV', 'TARIKS', 'HANAGG', 'ERENK', 'SARP16', 'NORAZ', 'CINAR09', 'AYLAQ', 'KORAYM', 'JACE04', 'DEFNEX', 'ONUR41', 'TESSAL', 'ILGAZ', 'BURAKC', 'LIOSTORM'],
        // Tier 2 (Hard / Red) — 25 unique bots (A-Z0-9, 3-9 chars, no underscores/punctuation)
        ['KAANTR', 'DEMIRKLC', 'NYXVALE', 'VOLKANX', 'KAEL99', 'ALPARSLAN', 'VALKYRIE', 'EMIRBEY', 'DRACOTR', 'SABLE7', 'FIRTINA', 'RAVENNA', 'BARAN88', 'ASTRAEA', 'YAVUZ06', 'KRATOSTR', 'SERENX', 'GOKHANP', 'AKIRAZ', 'PARS19', 'MELISPRO', 'TARGUS', 'DIYARX', 'IGNISR', 'ZEYN01'],
        // Tier 3 (Master / Gold) — 25 unique bots (A-Z0-9, 3-9 chars, no underscores/punctuation)
        ['LUNAVAL', 'ARESPRIME', 'GOKTURK', 'VORTEXTR', 'SOVEREIGN', 'EJDERBEY', 'ZEPHYROS', 'EGEAPEX', 'SOLSTICE', 'SHADOWX', 'TUGRA01', 'MYTHOSK', 'BOZKURTX', 'CHRONOS', 'KUZGUNS', 'VALERIAN', 'ALTAYTR', 'TEMPEST', 'HUKUMDAR', 'AETHERIS', 'KARTALX', 'OBSIDIAN', 'KIYAMET', 'TITANTR', 'EMPERORX']
      ];

      const ARENA_TIER_TEAMS = [
        // Easy — mixed beginner compositions
        [
          ['earth_dragon', 'water_dragon', 'fire_dragon'],
          ['water_dragon', 'earth_dragon', 'fire_dragon'],
          ['fire_dragon', 'water_dragon', 'earth_dragon'],
          ['earth_dragon', 'fire_dragon', 'water_dragon']
        ],
        // Medium — balanced elemental trios
        [
          ['fire_dragon', 'earth_dragon', 'water_dragon'],
          ['lightning_dragon', 'water_dragon', 'earth_dragon'],
          ['water_dragon', 'fire_dragon', 'lightning_dragon'],
          ['earth_dragon', 'lightning_dragon', 'water_dragon'],
          ['air_dragon', 'water_dragon', 'earth_dragon']
        ],
        // Hard — strong tank/DPS/support synergies
        [
          ['lightning_dragon', 'fire_dragon', 'earth_dragon'],
          ['earth_dragon', 'lightning_dragon', 'air_dragon'],
          ['fire_dragon', 'lightning_dragon', 'water_dragon'],
          ['air_dragon', 'fire_dragon', 'earth_dragon'],
          ['earth_dragon', 'water_dragon', 'lightning_dragon']
        ],
        // Master — elite meta lineups
        [
          ['air_dragon', 'lightning_dragon', 'water_dragon'],
          ['air_dragon', 'lightning_dragon', 'earth_dragon'],
          ['lightning_dragon', 'air_dragon', 'fire_dragon'],
          ['earth_dragon', 'air_dragon', 'lightning_dragon'],
          ['air_dragon', 'fire_dragon', 'water_dragon']
        ]
      ];

      const ARENA_UNIT_ROLE_BIAS = {
        earth_dragon: 'tank',
        fire_dragon: 'atk',
        lightning_dragon: 'atk',
        ban: 'atk',
        air_dragon: 'spd',
        water_dragon: 'support',
        helaine: 'support'
      };

      const ARENA_BOTS = (() => {
        const list = [];
        const biases = ['tank', 'bal', 'atk', 'spd'];
        ARENA_TIERS.forEach((tierCfg) => {
          const names = ARENA_BOT_NAMES_BY_TIER[tierCfg.tier];
          const teams = ARENA_TIER_TEAMS[tierCfg.tier];
          names.forEach((name, idx) => {
            const hero = (tierCfg.tier >= 2)
              ? ((idx % 3 === 0) ? 'helaine' : 'ban')
              : ((idx % 2 === 0) ? 'helaine' : 'ban');
            const id = `t${tierCfg.tier}_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${idx}`;
            const goldWin = Math.round((tierCfg.goldMin + tierCfg.goldMax) * 0.5);
            const pointsWin = Math.round((tierCfg.ptsMin + tierCfg.ptsMax) * 0.5);
            // Higher tiers frequently wear signature Royal Pass costumes so players see costumed rivals
            const wearsCostume = tierCfg.tier >= 3 || (tierCfg.tier === 2 && idx % 2 === 0) || (tierCfg.tier <= 1 && idx % 3 === 1);
            const helSkins = ['forest_guardian', 'mod_helaine', 'witch_helaine'];
            const banSkins = ['chef_ban', 'rider_ban', 'prince'];
            const heroSkin = wearsCostume
              ? (hero === 'helaine' ? helSkins[(idx + tierCfg.tier) % helSkins.length] : banSkins[(idx + tierCfg.tier) % banSkins.length])
              : 'default';
            list.push({
              id,
              name,
              tier: tierCfg.tier,
              tierKey: tierCfg.key,
              tierLabel: tierCfg.label,
              accent: tierCfg.accent,
              glow: tierCfg.glow,
              border: tierCfg.border,
              hero,
              heroSkin,
              team: teams[idx % teams.length].slice(),
              bias: biases[(idx + tierCfg.tier) % biases.length],
              statEff: tierCfg.statEff,
              scale: tierCfg.scale,
              aiLevel: tierCfg.aiLevel,
              goldMin: tierCfg.goldMin,
              goldMax: tierCfg.goldMax,
              ptsMin: tierCfg.ptsMin,
              ptsMax: tierCfg.ptsMax,
              goldWin,
              pointsWin,
              lvMin: tierCfg.lvMin,
              lvMax: tierCfg.lvMax
            });
          });
        });
        return list;
      })();

      let arenaCurrentLineup = [];

      function arenaRandInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      function getArenaUnlockStatus() {
        const reqs = [];
        const activeId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hp = state.heroProgress || {};
        const helaineLv = Math.max(1, Number(activeId === 'helaine' ? state.heroLevel : (hp.helaine && hp.helaine.level)) || 1);
        const banLv = Math.max(1, Number(activeId === 'ban' ? state.heroLevel : (hp.ban && hp.ban.level)) || 1);
        const bestHeroLv = Math.max(helaineLv, banLv);
        const bestHeroId = banLv > helaineLv ? 'ban' : (helaineLv > banLv ? 'helaine' : activeId);
        const heroOk = helaineLv >= ARENA_UNLOCK_MIN_LEVEL || banLv >= ARENA_UNLOCK_MIN_LEVEL;
        reqs.push({
          id: bestHeroId,
          name: 'Helaine / Ban',
          level: bestHeroLv,
          unlocked: true,
          ok: heroOk,
          isHero: true
        });
        ARENA_ALL_DRAGON_IDS.forEach((pid) => {
          const isUnlocked = Boolean(state.unlockedPets && state.unlockedPets[pid]);
          const rec = isUnlocked ? getDragonRecord(pid) : { level: 0 };
          const lv = isUnlocked ? Math.max(1, Number(rec.level) || 1) : 0;
          reqs.push({
            id: pid,
            name: arenaUnitShortName(pid),
            level: lv,
            unlocked: isUnlocked,
            ok: isUnlocked && lv >= ARENA_UNLOCK_MIN_LEVEL,
            isHero: false
          });
        });
        const allOk = reqs.every((r) => r.ok);
        return {
          unlocked: Boolean(allOk),
          allOk,
          reqs
        };
      }

      function arenaRollBotInstance(baseBot, ref) {
        const heroLv = Math.max(1, Math.min(100, ref.hLv + arenaRandInt(baseBot.lvMin, baseBot.lvMax)));
        const baseDLv = Math.max(1, Math.min(50, Math.round(ref.dLv + (heroLv - ref.hLv) * 0.7)));
        const dragonLevels = baseBot.team.map((_, i) => {
          const jitter = baseBot.tier === 0 ? arenaRandInt(-1, 1) : (baseBot.tier === 3 ? arenaRandInt(0, 2) : arenaRandInt(-1, 1));
          return Math.max(1, Math.min(50, baseDLv + (i === 0 ? 0 : jitter)));
        });
        const goldWin = arenaRandInt(baseBot.goldMin, baseBot.goldMax);
        const pointsWin = arenaRandInt(baseBot.ptsMin, baseBot.ptsMax);
        return {
          ...baseBot,
          heroLevel: heroLv,
          dragonLevels,
          pointsWin,
          goldWin
        };
      }

      const ARENA_LINEUP_STORAGE_KEY = 'blok8x8_arena_lineup_v1';
      let arenaLineupResults = {};

      function arenaSaveLineupState() {
        try {
          localStorage.setItem(ARENA_LINEUP_STORAGE_KEY, JSON.stringify({
            lineup: arenaCurrentLineup,
            results: arenaLineupResults
          }));
        } catch (_) {}
      }

      function arenaLoadLineupState() {
        try {
          const raw = localStorage.getItem(ARENA_LINEUP_STORAGE_KEY);
          if (!raw) return false;
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.lineup) && parsed.lineup.length === 4) {
            arenaCurrentLineup = parsed.lineup.map((b) => {
              if (!b || b.heroSkin) return b;
              const def = ARENA_BOTS.find((d) => d.id === b.id);
              return def ? { ...b, heroSkin: def.heroSkin } : b;
            });
            arenaLineupResults = (parsed.results && typeof parsed.results === 'object') ? parsed.results : {};
            return true;
          }
        } catch (_) {}
        return false;
      }

      function arenaGetBotResult(botId) {
        if (!botId) return '';
        const res = arenaLineupResults && arenaLineupResults[botId];
        return res === 'win' || res === 'loss' ? res : '';
      }

      function arenaSetBotResult(botId, outcome) {
        if (!botId || (outcome !== 'win' && outcome !== 'loss')) return;
        arenaLineupResults[botId] = outcome;
        arenaSaveLineupState();
      }

      function arenaRefreshLineup() {
        const ref = arenaGetBotLevelRef();
        const picks = [];
        for (let tier = 0; tier < 4; tier++) {
          const pool = ARENA_BOTS.filter((b) => b.tier === tier);
          if (!pool.length) continue;
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          picks.push(arenaRollBotInstance(chosen, ref));
        }
        arenaCurrentLineup = picks;
        arenaLineupResults = {};
        arenaSaveLineupState();
        return arenaCurrentLineup;
      }

      function arenaGetCurrentLineup() {
        if (!arenaCurrentLineup || arenaCurrentLineup.length !== 4) {
          if (!arenaLoadLineupState()) return arenaRefreshLineup();
        }
        return arenaCurrentLineup;
      }

      const ARENA_KIT = {
        fire_dragon: {
          color: '#ff6424', basic: 'Alev Nefesi', skill: 'Ejderha Ateşi', skillSub: 'Tek+Yanık', ulti: 'INFERNO', ultiSub: 'Alan+Yanık',
          basicDesc: 'Seçili düşmana alev püskürtür (%100 ATK).',
          skillDesc: 'Seçili düşmana yoğun ateş (%138 ATK) vurur ve 2 tur Yanık bırakır.',
          ultiDesc: 'Tüm düşmanlara dev alev fırtınası (%138 ATK) yağdırır ve 2 tur Yanık bırakır.'
        },
        water_dragon: {
          color: '#38bdf8', basic: 'Su Oku', skill: 'Gelgit Dalgası', skillSub: '2 Hedef+Yavaş', ulti: 'TSUNAMI', ultiSub: 'Alan+Şifa',
          basicDesc: 'Seçili düşmana yüksek basınçlı su oku (%100 ATK) atar.',
          skillDesc: 'Seçili hedef + 1 düşmana dalga vurur (%96 ATK) ve 2 tur Yavaşlatır.',
          ultiDesc: 'Tüm düşmanlara tsunami vurur (%122 ATK + Yavaş) ve takımı %12 iyileştirir.'
        },
        earth_dragon: {
          color: '#4ade80', basic: 'Kaya Darbesi', skill: 'Taş Kalkan', skillSub: 'Kışkırt+Kalkan', ulti: 'QUAKE', ultiSub: 'Alan+Kalkan',
          basicDesc: 'Hedefe atılır ve kaya darbesi (%100 ATK) indirir.',
          skillDesc: 'Hedefe %115 ATK vurur, 2 tur Kışkırtır ve kendine %15 MaxHP kalkan açar.',
          ultiDesc: 'Tüm düşmanları sarsar (%115 ATK), takıma %14 kalkan ve 2 tur DEF+ verir.'
        },
        lightning_dragon: {
          color: '#facc15', basic: 'Kıvılcım', skill: 'Zincir Şimşek', skillSub: '2 Hedef Şok', ulti: 'THUNDERSTORM', ultiSub: '3 Hedef İnfaz',
          basicDesc: 'Seçili düşmana şimşek çarpar (%100 ATK, +6% Kritik).',
          skillDesc: 'Seçili hedefe %128 ATK ve 1 düşmana %78 ATK zincir şimşek vurur.',
          ultiDesc: 'Seçili hedefe %182 ATK ve diğer 2 düşmana %112 ATK yıldırım indirir.'
        },
        air_dragon: {
          color: '#93c5fd', basic: 'Rüzgar Pençesi', skill: 'Hortum', skillSub: '2 Hedef+Hız', ulti: 'CYCLONE', ultiSub: 'Alan+Hız+',
          basicDesc: 'Seçili düşmanı keskin rüzgârla (%100 ATK) biçer.',
          skillDesc: 'Seçili hedef + 1 düşmana hortum (%95 ATK) vurur, kendine 2 tur SPD+ verir.',
          ultiDesc: 'Tüm düşmanları kasırgayla vurur (%122 ATK + Yavaş), takıma 2 tur SPD+ verir.'
        },
        helaine: {
          color: '#59d7ff', basic: 'Işık Mızrağı', skill: 'İlahi Şifa', skillSub: 'Şifa+Kalkan', ulti: 'CELESTIAL AEGIS', ultiSub: 'Takım Şifa+ATK+',
          basicDesc: 'Seçili düşmana kutsal ışık mızrağı (%100 ATK) fırlatır.',
          skillDesc: 'En yaralı müttefike %16 şifa + %8 kalkan verir, seçili hedefe %88 ATK vurur.',
          ultiDesc: 'Tüm takıma %16 şifa + %8 kalkan + ATK+ verir, düşmanlara %72 ATK vurur.'
        },
        ban: {
          color: '#ff4f5e', basic: 'Kızıl Kılıç', skill: 'Keskin Çizik', skillSub: 'Zırh Del+ATK+', ulti: 'CRIMSON EXECUTE', ultiSub: 'Tek İnfaz+ATK+',
          basicDesc: 'Hedefe koşup kızıl kılıç (%100 ATK, +10% Kritik) indirir.',
          skillDesc: 'Seçili hedefin zırhını %18 deler (%162 ATK) ve kendine 2 tur ATK+ verir.',
          ultiDesc: 'Seçili hedefi infaz eder (%255 ATK, %25 zırh delme), takıma 2 tur ATK+ verir.'
        }
      };

      const ARENA_TIER_NAMES = ['BABY', 'YOUNG', 'ADULT', 'LEGEND'];

      function arenaSkillTier(unit) {
        if (!unit) return 0;
        if (unit.isHero) return 3;
        return Math.max(0, Math.min(3, getDragonTier(unit.level)));
      }

      // Evolving crisp SVG elemental skill emblems (Baby -> Young -> Adult -> Legendary!)
      function arenaSkillIconSvg(unitId, move, tier = 0, colorOverride = '') {
        const kit = ARENA_KIT[unitId] || ARENA_KIT.fire_dragon;
        const c = colorOverride || kit.color;
        const isBig = move === 'ulti' || move === 'skill';
        // Progressive frame ornaments by dragon form tier
        let deco = '';
        if (tier >= 1) {
          deco += `<circle cx="32" cy="32" r="27" fill="none" stroke="${c}" stroke-width="1.4" opacity="0.55" stroke-dasharray="4 4"/>`;
        }
        if (tier >= 2) {
          deco += `<path d="M6 32L11 26M58 32L53 26M32 4L36 10H28Z" stroke="${c}" stroke-width="2" fill="${c}" stroke-linecap="round"/>`;
        }
        if (tier >= 3) {
          deco += `<path d="M18 11L23 5L32 10L41 5L46 11" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                   <circle cx="32" cy="32" r="29" fill="none" stroke="${c}" stroke-width="1.2" opacity="0.82"/>`;
        }
        const hi = tier >= 2 ? '#fff8d4' : '#ffffff';
        let core = '';
        if (unitId === 'fire_dragon') {
          if (move === 'basic') core = `<path d="M32 14C39 22 44 28 44 37C44 45 38 50 32 50C26 50 20 45 20 37C20 30 25 25 28 21C29 25 32 25 32 14Z" fill="${c}" stroke="${hi}" stroke-width="1.6"/>`;
          else if (move === 'skill') core = `<path d="M32 10C41 20 48 27 48 38C48 47 41 53 32 53C23 53 16 47 16 38C16 29 23 23 27 18C27 24 31 24 32 10Z" fill="${c}" stroke="${hi}" stroke-width="1.8"/><path d="M32 26C36 31 38 35 38 40C38 44 35 47 32 47C29 47 26 44 26 40C26 35 29 31 32 26Z" fill="#fff09c"/>`;
          else core = `<path d="M32 8L40 20L52 17L46 31L54 41L41 44L32 56L23 44L10 41L18 31L12 17L24 20Z" fill="${c}" stroke="#fff4b8" stroke-width="1.8"/><circle cx="32" cy="34" r="9" fill="#fff7cc"/>`;
        } else if (unitId === 'water_dragon') {
          if (move === 'basic') core = `<path d="M32 12C40 24 46 31 46 39C46 47 40 52 32 52C24 52 18 47 18 39C18 31 24 24 32 12Z" fill="${c}" stroke="${hi}" stroke-width="1.6"/><path d="M26 38C26 42 29 45 33 45" fill="none" stroke="#e8fbff" stroke-width="2" stroke-linecap="round"/>`;
          else if (move === 'skill') core = `<path d="M10 38C17 24 28 22 36 29C42 34 49 32 54 24C52 39 42 48 26 48C17 48 12 43 10 38Z" fill="${c}" stroke="${hi}" stroke-width="1.8"/><path d="M16 36C24 28 32 28 40 35" fill="none" stroke="#e8fbff" stroke-width="2.2" stroke-linecap="round"/>`;
          else core = `<path d="M8 42C14 19 32 10 50 22C42 24 37 29 37 35C44 35 50 32 56 26C52 46 37 54 22 52C14 51 9 47 8 42Z" fill="${c}" stroke="#fff" stroke-width="1.8"/><path d="M18 32C26 22 36 21 44 26" fill="none" stroke="#e0fbff" stroke-width="2.4" stroke-linecap="round"/>`;
        } else if (unitId === 'earth_dragon') {
          if (move === 'basic') core = `<polygon points="32,12 48,26 42,50 22,50 16,26" fill="${c}" stroke="${hi}" stroke-width="1.6"/><polygon points="32,12 38,28 28,44 22,50 16,26" fill="#166534" opacity="0.55"/>`;
          else if (move === 'skill') core = `<path d="M32 10L50 18V32C50 44 41 51 32 55C23 51 14 44 14 32V18Z" fill="${c}" stroke="${hi}" stroke-width="1.8"/><path d="M32 18V48M22 28H42" stroke="#0b3b1e" stroke-width="2.5" stroke-linecap="round"/>`;
          else core = `<polygon points="32,8 42,48 22,48" fill="${c}" stroke="#e8fff0" stroke-width="1.8"/><polygon points="18,22 26,48 10,48" fill="#15803d" stroke="#b6ffd0" stroke-width="1.5"/><polygon points="46,22 54,48 38,48" fill="#15803d" stroke="#b6ffd0" stroke-width="1.5"/><path d="M8 50H56" stroke="#d8ffe6" stroke-width="2.6" stroke-linecap="round"/>`;
        } else if (unitId === 'lightning_dragon') {
          if (move === 'basic') core = `<polygon points="36,10 18,35 31,35 27,54 46,28 33,28" fill="${c}" stroke="${hi}" stroke-width="1.5" stroke-linejoin="round"/>`;
          else if (move === 'skill') core = `<polygon points="28,10 12,33 24,33 20,52 38,26 26,26" fill="${c}" stroke="${hi}" stroke-width="1.5" stroke-linejoin="round"/><polygon points="46,14 34,34 44,34 40,50 54,28 45,28" fill="#fff59d" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>`;
          else core = `<polygon points="36,8 14,34 30,34 24,56 50,26 34,26" fill="#fff7b0" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 18L20 22M52 16L44 22M12 46L20 42M52 46L44 42" stroke="#ffe866" stroke-width="2.4" stroke-linecap="round"/>`;
        } else if (unitId === 'air_dragon') {
          if (move === 'basic') core = `<path d="M14 26C24 18 38 18 48 26M18 36C26 30 38 30 46 36M22 46C28 42 36 42 42 46" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>`;
          else if (move === 'skill') core = `<path d="M14 16H50M18 25H46M22 34H42M26 43H38M29 51H35" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`;
          else core = `<path d="M10 15C24 10 40 10 54 15C46 21 18 21 10 15ZM15 26C26 22 38 22 49 26M20 36C28 33 36 33 44 36M25 45C30 43 34 43 39 45M32 49V56" fill="none" stroke="#e4f8ff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
        } else if (unitId === 'helaine') {
          if (move === 'basic') core = `<path d="M32 10L39 28L32 54L25 28Z" fill="${c}" stroke="#fff" stroke-width="1.6"/>`;
          else if (move === 'skill') core = `<path d="M27 12H37V27H52V37H37V52H27V37H12V27H27Z" fill="${c}" stroke="#fff6cf" stroke-width="1.8"/>`;
          else core = `<circle cx="32" cy="32" r="14" fill="#fff7cc" stroke="${c}" stroke-width="2.4"/><path d="M32 6V16M32 48V58M6 32H16M48 32H58M13 13L20 20M44 44L51 51M51 13L44 20M20 44L13 51" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
        } else {
          // Ban
          if (move === 'basic') core = `<path d="M16 48L46 14M40 14H48V22M20 38L26 44" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
          else if (move === 'skill') core = `<path d="M14 48L50 14M18 18L46 46" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M14 48L50 14" stroke="#fff3c4" stroke-width="1.6" stroke-linecap="round"/>`;
          else core = `<path d="M10 52L54 12M10 12L54 52" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/><path d="M10 52L54 12M10 12L54 52" stroke="#fff7d6" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#fff9e2"/>`;
        }
        return `<svg class="orb-ico" viewBox="0 0 64 64" aria-hidden="true">${deco}<g>${core}</g>${tier >= 3 && isBig ? `<circle cx="32" cy="32" r="4" fill="#fff" opacity="0.28"/>` : ''}</svg>`;
      }

      const ARENA_DMG_SCALE = 2.08;
      const ARENA_SKILL_CD = 3;
      const ARENA_CRIT_BASE = 0.14;
      const ARENA_CRIT_MULT = 1.50;

      function arenaAllocByBias(pts, cap, bias) {
        const weights = bias === 'atk' ? [0.14, 0.48, 0.12, 0.26]
          : bias === 'tank' ? [0.42, 0.12, 0.38, 0.08]
          : bias === 'spd' ? [0.14, 0.30, 0.12, 0.44]
          : bias === 'support' ? [0.36, 0.14, 0.22, 0.28]
          : [0.25, 0.28, 0.24, 0.23];
        const keys = ['hp', 'atk', 'def', 'spd'];
        const a = { hp: 0, atk: 0, def: 0, spd: 0 };
        let rem = Math.max(0, Math.floor(pts));
        for (let i = 0; i < 4; i++) {
          const v = Math.min(cap, Math.round(rem > 0 ? Math.max(0, pts) * weights[i] : 0));
          a[keys[i]] = v;
        }
        let used = a.hp + a.atk + a.def + a.spd;
        rem = Math.max(0, Math.floor(pts) - used);
        for (let i = 0; rem > 0 && i < 160; i++) {
          const k = keys[i % 4];
          if (a[k] < cap) { a[k]++; rem--; }
        }
        return a;
      }

      function arenaAllocForBotUnit(unitId, level, bot) {
        const cap = (unitId === 'helaine' || unitId === 'ban') ? HERO_STAT_SOFT_CAP : DRAGON_STAT_SOFT_CAP;
        const maxPts = Math.max(0, (Math.max(1, Number(level) || 1) - 1));
        const eff = Math.max(0.2, Math.min(1, Number(bot && bot.statEff) || 0.7));
        const spendPts = Math.round(maxPts * eff);
        let roleBias = 'bal';
        if (bot && bot.tier >= 2) {
          roleBias = ARENA_UNIT_ROLE_BIAS[unitId] || bot.bias || 'bal';
        } else if (bot && bot.tier === 1) {
          const seedStr = `${bot.id || ''}:${unitId}`;
          let hash = 0;
          for (let i = 0; i < seedStr.length; i++) hash = ((hash * 31) + seedStr.charCodeAt(i)) >>> 0;
          roleBias = (ARENA_UNIT_ROLE_BIAS[unitId] && (hash % 4 !== 0)) ? ARENA_UNIT_ROLE_BIAS[unitId] : (bot.bias || 'bal');
        }
        return arenaAllocByBias(spendPts, cap, roleBias);
      }

      function arenaUnitDisplayName(id) {
        const t = tr();
        if (id === 'helaine') return 'Helaine';
        if (id === 'ban') return 'Ban';
        return (t.dragonNames && t.dragonNames[id]) || (PET_MAP[id] && PET_MAP[id].name) || id;
      }

      function arenaUnitShortName(id) {
        const t = tr();
        if (id === 'helaine') return 'Helaine';
        if (id === 'ban') return 'Ban';
        return (t.shortNames && t.shortNames[id]) || (PET_MAP[id] && PET_MAP[id].name) || id;
      }

      const ARENA_FLY_PREFIX = {
        fire_dragon: 'fire',
        water_dragon: 'water',
        earth_dragon: 'earth',
        lightning_dragon: 'lightning',
        air_dragon: 'air'
      };

      /*
       * Future-Ready Dragon & Hero Costume (Skin) Registry.
       * Add entries keyed by skinId to automatically override sprite art,
       * VS loading screen elemental theme, 3D V/S glyph VFX, and costume label!
       * Example:
       *   ice_monarch: {
       *     label: 'Buz Hükümdarı',
       *     art: './assets/game/skins/water_ice_monarch.png',
       *     elementOverride: 'water',
       *     badgeColor: '#bae6fd',
       *     theme: { label: 'BUZ', bg1: '#041f3d', bg2: '#0c73a8', accent: '#7dd3fc', glow: 'rgba(125,211,252,0.78)', rim: '#e0f7ff' }
       *   }
       */
      const ARENA_SKIN_REGISTRY = {
        default: { label: '', art: null, elementOverride: null, badgeColor: null, theme: null },
        forest_guardian: {
          label: 'Muhafız Helaine',
          art: './assets/game/arena/helaine_forest_sprite.webp',
          elementOverride: null,
          badgeColor: '#6ee7b7',
          theme: { label: 'ORMAN', bg1: '#052319', bg2: '#0f6a44', accent: '#6ee7b7', glow: 'rgba(110,231,183,0.72)', rim: '#d1fae5' }
        },
        mod_helaine: {
          label: 'MoD HELAINE',
          art: './assets/game/arena/mod_helaine_sprite.webp',
          elementOverride: null,
          badgeColor: '#fde68a',
          theme: { label: 'MASTER', bg1: '#24180d', bg2: '#8a5a2b', accent: '#fde68a', glow: 'rgba(253,230,138,0.75)', rim: '#fffbeb' }
        },
        witch_helaine: {
          label: 'Cadı Helaine',
          art: './assets/game/arena/witch_helaine_sprite.webp',
          elementOverride: null,
          badgeColor: '#67e8f9',
          theme: { label: 'CADI', bg1: '#190b2e', bg2: '#4c1d95', accent: '#67e8f9', glow: 'rgba(103,232,249,0.72)', rim: '#ecfeff' }
        },
        chef_ban: {
          label: 'Aşçı Ban',
          art: './assets/game/arena/chef_ban_sprite.webp',
          elementOverride: null,
          badgeColor: '#fdba74',
          theme: { label: 'ATEŞ', bg1: '#2b0d09', bg2: '#9a3412', accent: '#fb923c', glow: 'rgba(251,146,60,0.76)', rim: '#ffedd5' }
        },
        rider_ban: {
          label: 'Süvari Ban',
          art: './assets/game/arena/rider_ban_sprite.webp',
          elementOverride: null,
          badgeColor: '#fde047',
          theme: { label: 'YILDIRIM', bg1: '#161b2e', bg2: '#854d0e', accent: '#fde047', glow: 'rgba(253,224,71,0.78)', rim: '#fef9c3' }
        },
        prince: {
          label: 'Prens Ban',
          art: './assets/game/arena/ban_prince_sprite.webp',
          elementOverride: null,
          badgeColor: '#fda4af',
          theme: { label: 'PRENS', bg1: '#2a0912', bg2: '#7f1d28', accent: '#fb7185', glow: 'rgba(251,113,133,0.72)', rim: '#ffe4e6' }
        }
      };

      function arenaResolveSkin(skinId) {
        const key = (skinId && ARENA_SKIN_REGISTRY[skinId]) ? skinId : 'default';
        return { id: key, ...ARENA_SKIN_REGISTRY[key] };
      }

      function arenaActorThemeColor(actor) {
        const kit = ARENA_KIT[actor?.id] || ARENA_KIT.fire_dragon;
        if (actor?.isHero) {
          const skin = arenaResolveSkin(actor.skinId);
          if (skin?.theme?.accent) return skin.theme.accent;
          if (skin?.badgeColor) return skin.badgeColor;
        }
        return kit.color;
      }

      function arenaUnitArt(id, level, isHero, skinId = 'default') {
        const skin = arenaResolveSkin(skinId);
        if (skin.art) return skin.art;
        if (isHero || id === 'helaine' || id === 'ban') {
          return id === 'ban'
            ? './assets/game/arena/ban_sprite.webp'
            : './assets/game/arena/helaine_sprite.webp';
        }
        const prefix = ARENA_FLY_PREFIX[id] || 'water';
        const stage = getDragonFormStage(level); // 0=Baby, 1=Young, 2=Adult/Legend
        return `./assets/game/fly/${prefix}_${stage}.webp`;
      }

      const ARENA_HERO_FILE_MAP = {
        helaine: {
          default: 'helaine_classic',
          forest_guardian: 'forest_guardian',
          mod_helaine: 'mod_helaine',
          witch_helaine: 'witch_helaine'
        },
        ban: {
          default: 'ban_classic',
          chef_ban: 'chef_ban',
          rider_ban: 'rider_ban',
          prince: 'prince'
        }
      };

      function arenaBattleSpriteInfo(id, level, isHero, skinId = 'default', side = 'p', slot = 1) {
        if (isHero || id === 'helaine' || id === 'ban') {
          const heroId = id === 'ban' ? 'ban' : 'helaine';
          const map = ARENA_HERO_FILE_MAP[heroId];
          const key = (skinId && map[skinId]) ? map[skinId] : map.default;
          const view = side === 'b' ? 'front' : 'back';
          return {
            url: `./assets/game/arena/heroes/${key}_${view}.webp?v=2`,
            flip: false
          };
        }
        const prefix = ARENA_FLY_PREFIX[id] || 'water';
        const stage = getDragonFormStage(level); // 0=Baby, 1=Young, 2=Adult/Legend
        let view = side === 'b' ? 'front' : 'back';
        let flip = false;
        if (slot === 0) {
          view = side === 'b' ? 'front34' : 'back34';
          flip = false; // All exported 3/4 views face RIGHT inward toward center!
        } else if (slot === 2) {
          view = side === 'b' ? 'front34' : 'back34';
          flip = true; // Flip right-side flankers horizontally to face LEFT inward!
        }
        return {
          url: `./assets/game/arena/dragons/${prefix}_${stage}_${view}.webp?v=2`,
          flip
        };
      }

      const arenaPreloadedUrls = new Set();
      function arenaPreloadAssets() {
        const urls = [
          ...Object.values(ARENA_STAGE_BGS).map((b) => b.url),
          ...Object.values(ARENA_HERO_FILE_MAP.helaine).flatMap((k) => [
            `./assets/game/arena/heroes/${k}_front.webp?v=2`,
            `./assets/game/arena/heroes/${k}_back.webp?v=2`
          ]),
          ...Object.values(ARENA_HERO_FILE_MAP.ban).flatMap((k) => [
            `./assets/game/arena/heroes/${k}_front.webp?v=2`,
            `./assets/game/arena/heroes/${k}_back.webp?v=2`
          ]),
          './assets/game/arena/ui/red_potion.webp?v=1'
        ];
        Object.values(ARENA_FLY_PREFIX).forEach((prefix) => {
          [0, 1, 2].forEach((st) => {
            ['front', 'back', 'front34', 'back34'].forEach((v) => {
              urls.push(`./assets/game/arena/dragons/${prefix}_${st}_${v}.webp?v=2`);
            });
          });
        });
        urls.forEach((url) => {
          if (arenaPreloadedUrls.has(url)) return;
          arenaPreloadedUrls.add(url);
          const img = new Image();
          img.decoding = 'async';
          img.src = url;
        });
      }

      function arenaBindImgFallbacks(rootEl) {
        if (!rootEl) return;
        rootEl.querySelectorAll('img').forEach((img) => {
          if (img.dataset.apFbBound === '1') return;
          img.dataset.apFbBound = '1';
          img.addEventListener('error', () => {
            const cur = img.getAttribute('src') || '';
            const step = Number(img.dataset.apFbStep || 0);
            if (step === 0 && /\.webp(\?.*)?$/i.test(cur) && (cur.includes('/fly/') || cur.includes('/arena/'))) {
              img.dataset.apFbStep = '1';
              img.setAttribute('src', cur.replace(/\.webp(\?.*)?$/i, '.png'));
            } else if (step <= 1 && cur) {
              img.dataset.apFbStep = '2';
              const clean = cur.split('?')[0];
              img.setAttribute('src', `${clean}?r=1`);
            }
          });
        });
      }

      function arenaEvoClass(level, isHero) {
        if (isHero) return { cls: 'is-hero', badge: 'HERO' };
        const tier = getDragonTier(level);
        if (tier >= 3) return { cls: 'evo-legend', badge: '👑 LEG' };
        if (tier === 2) return { cls: 'evo-adult', badge: 'ADULT' };
        if (tier === 1) return { cls: 'evo-young', badge: 'YOUNG' };
        return { cls: 'evo-baby', badge: 'BABY' };
      }

      function arenaGetBotLevelRef() {
        ensureValidTeam();
        const team = (state.pvpTeam && state.pvpTeam.length) ? state.pvpTeam : ['water_dragon'];
        const levels = team.map((pid) => (state.unlockedPets[pid] ? getDragonRecord(pid).level : 1));
        const avgD = Math.max(1, Math.min(50, Math.round(levels.reduce((s, n) => s + n, 0) / levels.length)));
        const hLv = Math.max(1, Math.min(100, Number(state.heroLevel) || 1));
        return { hLv, dLv: avgD };
      }

      function arenaGetBotLevels(bot) {
        const ref = arenaGetBotLevelRef();
        const hLv = (bot && Number.isFinite(bot.heroLevel)) ? bot.heroLevel : ref.hLv;
        const dLvs = (bot && Array.isArray(bot.dragonLevels) && bot.dragonLevels.length === 3)
          ? bot.dragonLevels
          : [ref.dLv, ref.dLv, ref.dLv];
        return { hLv, dLvs };
      }

      function arenaComputeBotCp(bot) {
        const { hLv, dLvs } = arenaGetBotLevels(bot);
        const hStats = computeHeroStatsWithSynergy(bot.hero, hLv, arenaAllocForBotUnit(bot.hero, hLv, bot), bot.team);
        let cp = Math.round(hStats.cp * bot.scale);
        bot.team.forEach((pid, idx) => {
          const dLv = dLvs[idx] || 1;
          const d = computeDragonStats(pid, dLv, arenaAllocForBotUnit(pid, dLv, bot));
          cp += Math.round(d.cp * bot.scale);
        });
        return cp;
      }

      // Hollywood Cinema VFX Engine — TRUE Alpha-Transparent RGBA PNGs (ZERO Black Boxes!)
      const ARENA_VFX_URLS = {
        fire:      './assets/game/arena/vfx/fire_blast.webp',
        water:     './assets/game/arena/vfx/tsunami_surge.webp',
        air:       './assets/game/arena/vfx/tornado_vortex.webp',
        lightning: './assets/game/arena/vfx/lightning_bolt.webp'
      };

      const ARENA_AURA_COLORS = {
        fire_dragon:      ['#ffae34', '#ff5412', '#fff0a6'],
        water_dragon:     ['#5ce2ff', '#1ea2f0', '#e4fbff'],
        earth_dragon:     ['#62f598', '#22b858', '#d4ffe2'],
        lightning_dragon: ['#fff284', '#ffc428', '#ffffff'],
        air_dragon:       ['#d8f3ff', '#8cd3f5', '#ffffff'],
        helaine:          ['#ffe894', '#7ee6ff', '#ffffff'],
        ban:              ['#ff4860', '#ffae30', '#ffe8be']
      };

      function arenaScreenFlash(color) {
        const el = document.getElementById('arenaScreenFlash');
        if (!el) return;
        el.style.setProperty('--flash-col', color);
        el.classList.remove('flash');
        void el.offsetWidth;
        el.classList.add('flash');
      }

      function arenaHitstop(_ms = 65) {
        // Arena board kept visually steady with no contrast/hitstop flicker
      }

      let _arenaCamTimer = 0;
      function arenaCameraFocus(_x, _y, _zoom = 1, _holdMs = 0, _dimSky = false) {
        // Arena board locked steady: no zoom, pan, or cropping on skills/ultimates
        clearTimeout(_arenaCamTimer);
        arenaCameraReset();
      }

      function arenaCameraReset() {
        const cam = document.getElementById('arenaCamera');
        const st = document.getElementById('arenaStage');
        if (cam) {
          cam.classList.remove('zoom-focus', 'sky-dim');
          cam.style.transform = 'none';
        }
        if (st) st.style.transform = 'none';
      }

      let _arenaBarTimer = 0;
      function arenaLetterbox(_ms = 0) {
        // Top/bottom black cinema bars disabled so the arena is never cropped on Ultimates
        clearTimeout(_arenaBarTimer);
        document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
      }

      function arenaSpawnGroundDecal(kind, x, y, size = 140, durSec = 5.2) {
        const layer = document.getElementById('arenaGroundDecals');
        if (!layer) return;
        const type = kind.replace('_dragon', '');
        const el = document.createElement('div');
        el.className = `arena-decal ${type}`;
        el.style.left = `${x}px`;
        el.style.top = `${y + 30}px`;
        el.style.width = `${size}px`;
        el.style.height = `${Math.round(size * 0.34)}px`;
        el.style.setProperty('--decal-dur', `${durSec}s`);
        layer.appendChild(el);
        setTimeout(() => el.remove(), Math.round(durSec * 1000) + 120);
      }

      function arenaMouthPoint(uid) {
        const el = document.querySelector(`[data-auid="${uid}"] .aunit-sprite`);
        const unitEl = document.querySelector(`[data-auid="${uid}"]`);
        if (!el || !unitEl) return arenaUnitCenter(uid);
        const r = el.getBoundingClientRect();
        const isEnemy = unitEl.classList.contains('enemy');
        const isHero = unitEl.classList.contains('is-hero');
        return {
          x: r.left + r.width * 0.5,
          y: r.top + r.height * (isEnemy ? (isHero ? 0.56 : 0.62) : (isHero ? 0.36 : 0.34))
        };
      }

      function arenaTryLockLandscape() {
        // Vertical 9:16 2.5D floating platform arena plays natively in portrait.
      }

      function arenaUnlockOrientation() {
        try {
          if (screen.orientation && typeof screen.orientation.unlock === 'function') {
            screen.orientation.unlock();
          }
        } catch (_) {}
      }

      const arenaVfx = {
        canvas: null,
        ctx: null,
        imgs: {},
        imgsLoaded: false,
        fx: [],
        charges: [],
        particles: [],
        embers: [],
        auraTick: 0,
        rafId: 0,
        lastTs: 0,
        running: false,
        preload() {
          if (this.imgsLoaded) return;
          this.imgsLoaded = true;
          Object.entries(ARENA_VFX_URLS).forEach(([k, src]) => {
            const img = new Image();
            img.referrerPolicy = 'no-referrer';
            img.src = src;
            this.imgs[k] = img;
          });
        },
        ensure() {
          this.preload();
          if (!this.canvas) {
            this.canvas = document.getElementById('arenaVfxCanvas');
            if (this.canvas) this.ctx = this.canvas.getContext('2d');
          }
          if (!this.canvas) return false;
          const maxDpr = typeof MOBILE_MAX_DPR !== 'undefined' ? MOBILE_MAX_DPR : ((typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) ? 1.5 : 2);
          const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
          const w = window.innerWidth;
          const h = window.innerHeight;
          if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
            this.canvas.width = Math.round(w * dpr);
            this.canvas.height = Math.round(h * dpr);
          }
          if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          return true;
        },
        initEmbers() {
          this.embers = [];
          const W = window.innerWidth;
          const H = window.innerHeight;
          for (let i = 0; i < 32; i++) {
            this.embers.push({
              x: Math.random() * W,
              y: Math.random() * H,
              r: 1 + Math.random() * 2.4,
              vy: -16 - Math.random() * 34,
              vx: (Math.random() - 0.5) * 16,
              a: 0.25 + Math.random() * 0.55,
              ph: Math.random() * Math.PI * 2
            });
          }
        },
        start() {
          if (!this.ensure()) return;
          if (!this.embers.length) this.initEmbers();
          if (this.running) return;
          this.running = true;
          this.lastTs = performance.now();
          const tick = (now) => {
            if (!this.running) return;
            const elapsedMs = now - this.lastTs;
            if (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF && elapsedMs > 0 && elapsedMs < 15.2) {
              this.rafId = requestAnimationFrame(tick);
              return;
            }
            const dt = Math.min(0.05, Math.max(0.001, elapsedMs / 1000));
            this.lastTs = now;
            this.draw(dt);
            if (arenaState.active || this.fx.length || this.charges.length || this.particles.length) {
              this.rafId = requestAnimationFrame(tick);
            } else {
              this.running = false;
              if (this.ctx) this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            }
          };
          this.rafId = requestAnimationFrame(tick);
        },
        stop() {
          this.running = false;
          this.fx = [];
          this.charges = [];
          this.particles = [];
          this.embers = [];
          if (this.rafId) cancelAnimationFrame(this.rafId);
          if (this.ctx) this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          const decals = document.getElementById('arenaGroundDecals');
          if (decals) decals.innerHTML = '';
        },
        burst(x, y, color, count = 24, speed = 280, size = 4.4, additive = true) {
          if (!this.ensure()) return;
          for (let i = 0; i < count; i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = (0.28 + Math.random() * 0.92) * speed;
            this.particles.push({
              x, y,
              vx: Math.cos(ang) * sp,
              vy: Math.sin(ang) * sp - 42,
              life: 0,
              maxLife: 0.38 + Math.random() * 0.50,
              color,
              size: size * (0.55 + Math.random() * 0.95),
              additive,
              gravity: additive ? 105 : 330,
              spark: additive && Math.random() < 0.45
            });
          }
          this.start();
        },
        spawnCharge(uid, kind, durMs = 260) {
          if (!this.ensure()) return;
          this.charges.push({ uid, kind, t: 0, dur: Math.max(0.15, durMs / 1000) });
          this.start();
        },
        spawnAttack(kind, fromPt, toPts, isUlti, attackerSide = 'p') {
          if (!this.ensure()) return;
          const dur = isUlti ? 1.08 : 0.72;
          this.fx.push({
            kind,
            from: fromPt,
            targets: toPts,
            isUlti: Boolean(isUlti),
            side: attackerSide,
            t: 0,
            dur,
            seed: Math.random() * 999
          });
          // Leave lingering ground decals at impact points
          const decalSize = isUlti ? 210 : 124;
          toPts.forEach((tp) => {
            if (kind !== 'ban') arenaSpawnGroundDecal(kind, tp.x, tp.y, decalSize, isUlti ? 6.2 : 4.2);
          });
          // Dramatic element screen flash & hitstop
          if (isUlti) {
            const fcols = {
              fire_dragon: 'rgba(255,108,24,0.88)',
              water_dragon: 'rgba(42,196,255,0.82)',
              lightning_dragon: 'rgba(255,244,148,0.96)',
              air_dragon: 'rgba(182,228,255,0.84)',
              earth_dragon: 'rgba(72,232,128,0.78)',
              helaine: 'rgba(255,238,162,0.88)',
              ban: 'rgba(255,48,72,0.88)'
            };
            arenaScreenFlash(fcols[kind] || 'rgba(255,210,110,0.8)');
            arenaHitstop(80);
          }
          this.start();
        },
        drawLightningArc(ctx, x1, y1, x2, y2, segs, amp, width, color) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          for (let s = 1; s < segs; s++) {
            const t = s / segs;
            const px = x1 + (x2 - x1) * t + (Math.random() - 0.5) * amp;
            const py = y1 + (y2 - y1) * t + (Math.random() - 0.5) * amp;
            ctx.lineTo(px, py);
          }
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = color;
          ctx.shadowColor = color;
          ctx.shadowBlur = 18;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(1.2, width * 0.36);
          ctx.stroke();
          ctx.restore();
        },
        emitUnitAuras(dt) {
          if (!arenaState.active) return;
          this.auraTick += dt;
          if (this.auraTick < 0.14) return;
          this.auraTick = 0;
          // Rising crystal/diamond sparkles on Legend dragons removed for visual clarity
          return;
        },
        draw(dt) {
          const ctx = this.ctx;
          if (!ctx) return;
          const W = window.innerWidth;
          const H = window.innerHeight;
          ctx.clearRect(0, 0, W, H);

          // 0) Continuous living elemental & Shiny Lv.50 prismatic aura motes
          this.emitUnitAuras(dt);

          // 1) Ambient rising colosseum embers
          if (arenaState.active && this.embers.length) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (const em of this.embers) {
              em.y += em.vy * dt;
              em.x += (em.vx + Math.sin(em.y * 0.02 + em.ph) * 10) * dt;
              if (em.y < -12) { em.y = H + 12; em.x = Math.random() * W; }
              if (em.x < -12) em.x = W + 12;
              if (em.x > W + 12) em.x = -12;
              const pulse = em.a * (0.65 + 0.35 * Math.sin(performance.now() * 0.004 + em.ph));
              ctx.globalAlpha = pulse;
              ctx.fillStyle = '#ffbc5a';
              ctx.beginPath();
              ctx.arc(em.x, em.y, em.r, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          // 1b) Anticipation mouth/weapon charge orbs before firing
          for (let i = this.charges.length - 1; i >= 0; i--) {
            const c = this.charges[i];
            c.t += dt;
            const p = Math.min(1, c.t / c.dur);
            const pt = arenaMouthPoint(c.uid);
            const pal = ARENA_AURA_COLORS[c.kind] || ARENA_AURA_COLORS.fire_dragon;
            const rad = 14 + p * 38;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const rg = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, rad);
            rg.addColorStop(0, '#ffffff');
            rg.addColorStop(0.32, pal[0]);
            rg.addColorStop(0.7, pal[1]);
            rg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 0.92 * Math.sin(Math.min(1, p * 1.15) * Math.PI * 0.85);
            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
            ctx.fill();
            // Converging intake streaks
            ctx.strokeStyle = pal[0];
            ctx.lineWidth = 2;
            for (let k = 0; k < 5; k++) {
              const ang = (k / 5) * Math.PI * 2 + p * 6;
              const dist = (1 - p) * 56 + 10;
              ctx.beginPath();
              ctx.moveTo(pt.x + Math.cos(ang) * dist, pt.y + Math.sin(ang) * dist);
              ctx.lineTo(pt.x + Math.cos(ang) * (dist * 0.35), pt.y + Math.sin(ang) * (dist * 0.35));
              ctx.stroke();
            }
            ctx.restore();
            if (p >= 1) this.charges.splice(i, 1);
          }

          // 2) Active Multi-Layer Hollywood VFX (TRUE alpha-transparent RGBA PNGs — zero black borders!)
          for (let i = this.fx.length - 1; i >= 0; i--) {
            const f = this.fx[i];
            f.t += dt;
            const p = Math.min(1, f.t / f.dur);
            const fadeOut = p < 0.66 ? 1 : Math.max(0, (1 - p) / 0.34);

            ctx.save();

            if (f.kind === 'fire_dragon') {
              const img = this.imgs.fire;
              const mouthX = f.from.x;
              const mouthY = f.from.y;
              f.targets.forEach((tp, idx) => {
                const dx = tp.x - mouthX;
                const dy = tp.y - mouthY;
                const dist = Math.max(130, Math.hypot(dx, dy));
                const ang = Math.atan2(dy, dx);
                const reach = Math.min(1.12, p * (f.isUlti ? 2.2 : 2.5));
                const beamLen = dist * reach * 1.24;
                const beamH = (f.isUlti ? 235 : 142) * (0.88 + Math.sin(p * 24 + idx) * 0.14);

                ctx.save();
                ctx.translate(mouthX, mouthY);
                ctx.rotate(ang);
                if (img && img.complete && img.naturalWidth > 0) {
                  // Base solid roaring fire body (source-over keeps crisp silhouette & zero box!)
                  ctx.globalCompositeOperation = 'source-over';
                  ctx.globalAlpha = fadeOut * Math.min(1, p * 5.5);
                  ctx.drawImage(img, -20, -beamH * 0.5, beamLen, beamH);
                  // Pulsing white-gold incandescent heat core
                  ctx.globalCompositeOperation = 'lighter';
                  ctx.globalAlpha = fadeOut * (f.isUlti ? 0.85 : 0.52);
                  const shift = Math.sin(p * 28 + idx) * 14;
                  ctx.drawImage(img, -12 + shift, -beamH * 0.36, beamLen * 1.04, beamH * 0.72);
                }
                ctx.restore();

                // Intense explosion flash right on target body
                if (p > 0.22) {
                  const r = (f.isUlti ? 140 : 80) * Math.min(1, (p - 0.22) / 0.3);
                  const rg = ctx.createRadialGradient(tp.x, tp.y, 4, tp.x, tp.y, r);
                  rg.addColorStop(0, 'rgba(255,254,220,0.96)');
                  rg.addColorStop(0.36, 'rgba(255,112,18,0.8)');
                  rg.addColorStop(1, 'rgba(255,32,0,0)');
                  ctx.globalCompositeOperation = 'lighter';
                  ctx.globalAlpha = fadeOut * 0.92;
                  ctx.fillStyle = rg;
                  ctx.beginPath();
                  ctx.arc(tp.x, tp.y, r, 0, Math.PI * 2);
                  ctx.fill();
                }
              });
              // Live glowing embers + subtle billowing dark smoke puffs
              if (Math.random() < 0.85 && f.targets.length) {
                const tp = f.targets[Math.floor(Math.random() * f.targets.length)];
                this.particles.push({
                  x: tp.x + (Math.random() - 0.5) * 48,
                  y: tp.y + (Math.random() - 0.5) * 32,
                  vx: (Math.random() - 0.5) * 230,
                  vy: -90 - Math.random() * 170,
                  life: 0, maxLife: 0.45 + Math.random() * 0.4,
                  color: Math.random() < 0.5 ? '#ffe684' : '#ff5e12',
                  size: 2.6 + Math.random() * 3.4, additive: true, gravity: 85, spark: true
                });
                if (Math.random() < 0.35) {
                  this.particles.push({
                    x: tp.x + (Math.random() - 0.5) * 44,
                    y: tp.y - 10,
                    vx: (Math.random() - 0.5) * 50,
                    vy: -55 - Math.random() * 50,
                    life: 0, maxLife: 0.65 + Math.random() * 0.35,
                    color: 'rgba(42,30,24,0.6)',
                    size: 16 + Math.random() * 16, additive: false, gravity: -30
                  });
                }
              }
            } else if (f.kind === 'water_dragon') {
              const img = this.imgs.water;
              const avgTx = f.targets.reduce((s, t) => s + t.x, 0) / Math.max(1, f.targets.length);
              const avgTy = f.targets.reduce((s, t) => s + t.y, 0) / Math.max(1, f.targets.length);
              const dir = f.side === 'p' ? 1 : -1;
              const waveW = f.isUlti ? Math.min(W * 0.96, 690) : Math.min(W * 0.62, 380);
              const waveH = f.isUlti ? Math.min(H * 0.62, 390) : Math.min(H * 0.42, 240);
              const startX = f.from.x - dir * 50;
              const endX = avgTx + dir * 105;
              const cx = startX + (endX - startX) * Math.min(1, Math.pow(p, 0.72));
              const cy = avgTy + 22;

              if (img && img.complete && img.naturalWidth > 0) {
                // Trailing translucent echo wave
                if (f.isUlti) {
                  ctx.save();
                  ctx.globalCompositeOperation = 'source-over';
                  ctx.globalAlpha = fadeOut * 0.44 * Math.min(1, p * 4);
                  ctx.translate(cx - dir * 68, cy - 12);
                  ctx.scale(dir, 1);
                  ctx.drawImage(img, -waveW * 0.52, -waveH * 0.66, waveW * 0.88, waveH * 0.9);
                  ctx.restore();
                }
                // Primary roaring tsunami wall (crisp RGBA source-over)
                ctx.save();
                ctx.globalCompositeOperation = 'source-over';
                ctx.globalAlpha = fadeOut * Math.min(1, p * 4.5);
                ctx.translate(cx, cy);
                ctx.scale(dir, 1);
                ctx.drawImage(img, -waveW * 0.54, -waveH * 0.66, waveW, waveH);
                // Luminous turquoise crest highlight
                ctx.globalCompositeOperation = 'lighter';
                ctx.globalAlpha = fadeOut * 0.36;
                ctx.drawImage(img, -waveW * 0.52, -waveH * 0.68, waveW, waveH * 0.95);
                ctx.restore();
              }

              // Procedural expanding sea-spray foam arcs
              ctx.save();
              ctx.globalCompositeOperation = 'lighter';
              ctx.strokeStyle = 'rgba(182,244,255,0.65)';
              ctx.lineWidth = (f.isUlti ? 5 : 3) * fadeOut;
              ctx.globalAlpha = fadeOut * 0.75;
              ctx.beginPath();
              ctx.ellipse(cx, cy + 32, waveW * 0.36 * (0.65 + p * 0.45), 24, 0, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();

              if (Math.random() < 0.85) {
                this.particles.push({
                  x: cx + (Math.random() - 0.5) * waveW * 0.5,
                  y: cy + (Math.random() - 0.5) * 90,
                  vx: dir * (80 + Math.random() * 170),
                  vy: -110 - Math.random() * 140,
                  life: 0, maxLife: 0.45 + Math.random() * 0.35,
                  color: Math.random() < 0.5 ? '#e6faff' : '#38bdf8',
                  size: 2.8 + Math.random() * 3.8, additive: true, gravity: 240
                });
              }
            } else if (f.kind === 'air_dragon') {
              // BOX-FREE colossal multi-layered spinning hurricane tornado!
              const img = this.imgs.air;
              f.targets.forEach((tp, idx) => {
                const grow = 0.62 + 0.52 * Math.sin(Math.min(1, p * 1.45) * Math.PI * 0.5);
                const tw = (f.isUlti ? 285 : 178) * grow;
                const th = (f.isUlti ? 430 : 275);
                const wobble = Math.sin(p * 34 + idx * 2) * (f.isUlti ? 15 : 8);
                const flipA = Math.cos(p * 20 + idx) >= 0 ? 1 : -1;

                // Ground swirling dust vortex rings beneath tornado
                ctx.save();
                ctx.globalCompositeOperation = 'source-over';
                for (let ri = 0; ri < 3; ri++) {
                  const rp = (p * 3 + ri * 0.33) % 1;
                  const rx = tw * (0.28 + rp * 0.46);
                  ctx.strokeStyle = ri === 0 ? 'rgba(220,248,255,0.75)' : 'rgba(186,216,228,0.45)';
                  ctx.lineWidth = (f.isUlti ? 4.5 : 2.8) * (1 - rp * 0.6);
                  ctx.globalAlpha = fadeOut * (1 - rp * 0.7);
                  ctx.beginPath();
                  ctx.ellipse(tp.x + wobble * 0.5, tp.y + 38 - rp * (f.isUlti ? 190 : 120), rx, rx * 0.28, 0, 0, Math.PI * 2);
                  ctx.stroke();
                }
                ctx.restore();

                // Crisp true-RGBA tornado funnel layers (zero black edges!)
                if (img && img.complete && img.naturalWidth > 0) {
                  ctx.save();
                  ctx.translate(tp.x + wobble, tp.y + 44);
                  ctx.scale(flipA, 1);
                  ctx.globalCompositeOperation = 'source-over';
                  ctx.globalAlpha = fadeOut * Math.min(1, p * 4.8);
                  ctx.drawImage(img, -tw * 0.5, -th * 0.88, tw, th);
                  // Counter-rotating luminous outer wind veil
                  ctx.scale(-1, 1);
                  ctx.globalCompositeOperation = 'lighter';
                  ctx.globalAlpha = fadeOut * (f.isUlti ? 0.52 : 0.32);
                  ctx.drawImage(img, -tw * 0.56, -th * 0.92, tw * 1.12, th * 1.02);
                  ctx.restore();
                }

                // Procedural whipping silver razor wind ribbons spiraling upward
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                ctx.strokeStyle = '#dff8ff';
                ctx.lineWidth = f.isUlti ? 3.2 : 2.0;
                ctx.globalAlpha = fadeOut * 0.75;
                for (let b = 0; b < 3; b++) {
                  const baseAng = p * 18 + b * 2.1 + idx;
                  const ry = tp.y + 30 - (((p * 1.8 + b * 0.34) % 1) * th * 0.72);
                  const rad = tw * (0.28 + 0.14 * b);
                  ctx.beginPath();
                  ctx.ellipse(tp.x + wobble * 0.7, ry, rad, rad * 0.26, 0, baseAng, baseAng + Math.PI * 0.95);
                  ctx.stroke();
                }
                ctx.restore();
              });
              // Flying stone & glowing wind debris
              if (Math.random() < 0.88 && f.targets.length) {
                const tp = f.targets[Math.floor(Math.random() * f.targets.length)];
                this.particles.push({
                  x: tp.x + (Math.random() - 0.5) * 110,
                  y: tp.y + (Math.random() - 0.5) * 130,
                  vx: (Math.random() - 0.5) * 300,
                  vy: -160 - Math.random() * 170,
                  life: 0, maxLife: 0.42 + Math.random() * 0.32,
                  color: Math.random() < 0.55 ? '#e4f8ff' : '#ffd994',
                  size: 2.2 + Math.random() * 3.4, additive: true, gravity: 35, spark: true
                });
              }
            } else if (f.kind === 'lightning_dragon') {
              const img = this.imgs.lightning;
              f.targets.forEach((tp, idx) => {
                const delay = idx * 0.08;
                const lp = Math.max(0, Math.min(1, (p - delay) / (1 - delay)));
                if (lp <= 0) return;
                const flicker = (Math.sin(performance.now() * 0.09 + idx * 3) > -0.35) ? 1 : 0.48;
                const bw = (f.isUlti ? 285 : 185) * (1 - lp * 0.12);
                const bh = tp.y + 100;

                if (img && img.complete && img.naturalWidth > 0) {
                  // Crisp plasma body
                  ctx.save();
                  ctx.globalCompositeOperation = 'source-over';
                  ctx.globalAlpha = Math.max(0, (1 - lp * 0.88)) * flicker;
                  ctx.translate(tp.x, 0);
                  if (idx % 2 === 1) ctx.scale(-1, 1);
                  ctx.drawImage(img, -bw * 0.5, -18, bw, bh);
                  // Blinding additive plasma core
                  ctx.globalCompositeOperation = 'lighter';
                  ctx.globalAlpha = Math.max(0, (1 - lp * 0.92)) * flicker * 0.85;
                  ctx.drawImage(img, -bw * 0.42, -18, bw * 0.84, bh);
                  ctx.restore();
                }

                // Chain plasma arcs jumping between hit targets!
                if (idx > 0 && lp < 0.72) {
                  const prev = f.targets[idx - 1];
                  this.drawLightningArc(ctx, prev.x, prev.y, tp.x, tp.y, 7, 36, f.isUlti ? 6 : 4, '#ffe975');
                }
                // Extra crackling branch arcs down from sky on Ulti
                if (f.isUlti && lp < 0.6 && Math.random() < 0.65) {
                  this.drawLightningArc(
                    ctx,
                    tp.x + (Math.random() - 0.5) * 160,
                    0,
                    tp.x + (Math.random() - 0.5) * 28,
                    tp.y + 24,
                    6, 42, 3.2, '#ffd942'
                  );
                }

                // Radial white-gold ground shockwave rings
                const ringR = (f.isUlti ? 128 : 74) * lp;
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                ctx.strokeStyle = 'rgba(255,246,168,0.95)';
                ctx.lineWidth = (f.isUlti ? 8.5 : 4.5) * (1 - lp);
                ctx.globalAlpha = Math.max(0, 1 - lp);
                ctx.beginPath();
                ctx.ellipse(tp.x, tp.y + 34, ringR, ringR * 0.34, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
              });
            } else if (f.kind === 'earth_dragon') {
              f.targets.forEach((tp) => {
                const rise = Math.sin(Math.min(1, p * 1.48) * Math.PI);
                const baseY = tp.y + 44;
                // Glowing emerald fault fissure aura
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                ctx.globalAlpha = fadeOut * 0.92;
                const fg = ctx.createRadialGradient(tp.x, baseY, 4, tp.x, baseY, f.isUlti ? 126 : 78);
                fg.addColorStop(0, 'rgba(154,255,186,0.92)');
                fg.addColorStop(0.5, 'rgba(34,197,94,0.52)');
                fg.addColorStop(1, 'rgba(16,120,56,0)');
                ctx.fillStyle = fg;
                ctx.beginPath();
                ctx.ellipse(tp.x, baseY, f.isUlti ? 126 : 78, f.isUlti ? 38 : 24, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                // Jagged obsidian-emerald crystalline monolith spires
                ctx.save();
                ctx.globalAlpha = fadeOut;
                const spikes = f.isUlti ? [-62, -32, 0, 34, 64] : [-30, 0, 30];
                spikes.forEach((ox, sIdx) => {
                  const h = (f.isUlti ? 178 : 112) * (sIdx === Math.floor(spikes.length / 2) ? 1.24 : 0.72 + (sIdx % 2) * 0.18) * Math.max(0.12, rise);
                  const w = f.isUlti ? 28 : 20;
                  const bx = tp.x + ox;
                  const sg = ctx.createLinearGradient(bx, baseY - h, bx, baseY);
                  sg.addColorStop(0, '#d8ffe4');
                  sg.addColorStop(0.28, '#22e068');
                  sg.addColorStop(0.68, '#144d2d');
                  sg.addColorStop(1, '#091a10');
                  ctx.fillStyle = sg;
                  ctx.strokeStyle = '#7dffaf';
                  ctx.lineWidth = 2.2;
                  ctx.beginPath();
                  ctx.moveTo(bx - w, baseY);
                  ctx.lineTo(bx + (ox * 0.18), baseY - h);
                  ctx.lineTo(bx + w * 0.85, baseY);
                  ctx.closePath();
                  ctx.fill();
                  ctx.stroke();
                  ctx.fillStyle = 'rgba(232,255,240,0.44)';
                  ctx.beginPath();
                  ctx.moveTo(bx - w * 0.22, baseY);
                  ctx.lineTo(bx + (ox * 0.18), baseY - h);
                  ctx.lineTo(bx + w * 0.4, baseY);
                  ctx.closePath();
                  ctx.fill();
                });
                ctx.restore();
                // Shockwave ring
                ctx.save();
                ctx.strokeStyle = 'rgba(134,255,172,0.9)';
                ctx.lineWidth = (f.isUlti ? 8 : 4.5) * (1 - p);
                ctx.globalAlpha = fadeOut;
                ctx.beginPath();
                ctx.ellipse(tp.x, baseY, 20 + p * (f.isUlti ? 156 : 96), 8 + p * 40, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
              });
              if (Math.random() < 0.72 && f.targets.length) {
                const tp = f.targets[Math.floor(Math.random() * f.targets.length)];
                this.particles.push({
                  x: tp.x + (Math.random() - 0.5) * 80,
                  y: tp.y + 30,
                  vx: (Math.random() - 0.5) * 240,
                  vy: -140 - Math.random() * 190,
                  life: 0, maxLife: 0.52 + Math.random() * 0.35,
                  color: Math.random() < 0.45 ? '#7dffab' : '#574636',
                  size: 3.5 + Math.random() * 4.5, additive: false, gravity: 480
                });
              }
            } else if (f.kind === 'helaine') {
              ctx.globalCompositeOperation = 'lighter';
              f.targets.forEach((tp) => {
                const bw = (f.isUlti ? 102 : 62) * (1 - p * 0.24);
                const bg = ctx.createLinearGradient(tp.x - bw, tp.y, tp.x + bw, tp.y);
                bg.addColorStop(0, 'rgba(120,226,255,0)');
                bg.addColorStop(0.32, 'rgba(120,226,255,0.48)');
                bg.addColorStop(0.5, 'rgba(255,254,224,0.96)');
                bg.addColorStop(0.68, 'rgba(255,224,116,0.52)');
                bg.addColorStop(1, 'rgba(255,224,116,0)');
                ctx.globalAlpha = fadeOut;
                ctx.fillStyle = bg;
                ctx.fillRect(tp.x - bw, 0, bw * 2, tp.y + 50);

                // Expanding radiant celestial rune rings
                ctx.strokeStyle = '#ffe994';
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                ctx.ellipse(tp.x, tp.y + 38, 42 + p * 38, 14 + p * 12, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.strokeStyle = 'rgba(136,238,255,0.8)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.ellipse(tp.x, tp.y + 38 - p * 90, 34 + p * 18, 10 + p * 6, 0, 0, Math.PI * 2);
                ctx.stroke();
              });
            } else if (f.kind === 'ban') {
              // Blazing crimson-gold cinema X-slash arcs + blinding cross-flare!
              ctx.globalCompositeOperation = 'lighter';
              f.targets.forEach((tp) => {
                const len = (f.isUlti ? 230 : 140) * Math.min(1, p * 2.7);
                const drawSlash = (ax, ay, bx, by, w, col, glow) => {
                  ctx.save();
                  ctx.strokeStyle = glow;
                  ctx.shadowColor = glow;
                  ctx.shadowBlur = 32;
                  ctx.lineWidth = w * 2.0 * (1 - p * 0.52);
                  ctx.lineCap = 'round';
                  ctx.globalAlpha = fadeOut * 0.94;
                  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();

                  ctx.strokeStyle = col;
                  ctx.lineWidth = w * 0.72 * (1 - p * 0.52);
                  ctx.globalAlpha = fadeOut;
                  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
                  ctx.restore();
                };
                drawSlash(tp.x - len * 0.72, tp.y - len * 0.62, tp.x + len * 0.72, tp.y + len * 0.62, f.isUlti ? 19 : 11, '#fff9e6', '#ff1e3e');
                if (f.isUlti || p > 0.12) {
                  drawSlash(tp.x + len * 0.68, tp.y - len * 0.58, tp.x - len * 0.68, tp.y + len * 0.58, f.isUlti ? 15 : 8, '#fff4b8', '#ff9918');
                }
                if (f.isUlti && p > 0.2 && p < 0.78) {
                  const fg = ctx.createRadialGradient(tp.x, tp.y, 4, tp.x, tp.y, 110 * (1 - p * 0.4));
                  fg.addColorStop(0, 'rgba(255,255,240,0.92)');
                  fg.addColorStop(0.35, 'rgba(255,60,60,0.65)');
                  fg.addColorStop(1, 'rgba(255,20,20,0)');
                  ctx.fillStyle = fg;
                  ctx.globalAlpha = fadeOut;
                  ctx.beginPath();
                  ctx.arc(tp.x, tp.y, 110, 0, Math.PI * 2);
                  ctx.fill();
                }
              });
            }

            ctx.restore();
            if (p >= 1) this.fx.splice(i, 1);
          }

          // 3) Sparks, embers, star-glints, smoke & boulder debris particles
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const pt = this.particles[i];
            pt.life += dt;
            if (pt.life >= pt.maxLife) { this.particles.splice(i, 1); continue; }
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.vy += (pt.gravity ?? 180) * dt;
            const a = 1 - pt.life / pt.maxLife;
            ctx.save();
            if (pt.additive) ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = a;
            ctx.fillStyle = pt.color;
            if (pt.spark) {
              // Crisp diamond star sparkle for embers & Shiny Lv.50 aura motes
              const sz = pt.size * (0.45 + 0.7 * a);
              ctx.translate(pt.x, pt.y);
              ctx.beginPath();
              ctx.moveTo(0, -sz * 1.6);
              ctx.lineTo(sz * 0.5, 0);
              ctx.lineTo(0, sz * 1.6);
              ctx.lineTo(-sz * 0.5, 0);
              ctx.closePath();
              ctx.fill();
            } else {
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, pt.size * (0.4 + 0.6 * a), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      };

      const ARENA_VS_DURATION_MS = 10000;
      let _arenaVsTimer = 0;
      let _arenaVsExitTimer = 0;
      let _arenaVsOnDone = null;
      let _arenaVsRafId = 0;
      let _arenaVsStartTs = 0;
      let _arenaVsState = null;

      const ARENA_VS_THEMES = {
        fire: {
          label: 'ALEV', bg1: '#4d0802', bg2: '#b31f06', accent: '#ff7714', glow: 'rgba(255, 110, 20, 0.8)', rim: '#ffd996',
          faceTop: '#fff7c2', faceMid: '#ff7a14', faceBot: '#b91c04', sideHi: '#7f1204', sideLo: '#260401', stroke: '#3a0601'
        },
        water: {
          label: 'BUZ · SU', bg1: '#031d3d', bg2: '#07619c', accent: '#48c8ff', glow: 'rgba(72, 200, 255, 0.78)', rim: '#d9f6ff',
          faceTop: '#f0fdff', faceMid: '#4bcaff', faceBot: '#025b96', sideHi: '#063d73', sideLo: '#02152b', stroke: '#041f3d'
        },
        lightning: {
          label: 'YILDIRIM', bg1: '#150d3a', bg2: '#3f2ea8', accent: '#facc15', glow: 'rgba(250, 204, 21, 0.78)', rim: '#fef08a',
          faceTop: '#fffef0', faceMid: '#fde047', faceBot: '#9333ea', sideHi: '#4c1d95', sideLo: '#170933', stroke: '#1c103d'
        },
        air: {
          label: 'RÜZGÂR', bg1: '#072230', bg2: '#0c708e', accent: '#9be7ff', glow: 'rgba(155, 231, 255, 0.72)', rim: '#e8f8ff',
          faceTop: '#f6fcff', faceMid: '#7dd3fc', faceBot: '#0e7490', sideHi: '#0b475c', sideLo: '#041922', stroke: '#072836'
        },
        earth: {
          label: 'TOPRAK', bg1: '#14200f', bg2: '#395a16', accent: '#a3e635', glow: 'rgba(163, 230, 53, 0.65)', rim: '#e5fca8',
          faceTop: '#ecfccb', faceMid: '#65a30d', faceBot: '#3a2b17', sideHi: '#2c2012', sideLo: '#140e07', stroke: '#1b140b'
        },
        light: {
          label: 'IŞIK', bg1: '#0d264a', bg2: '#2d6aa3', accent: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.74)', rim: '#fef3c7',
          faceTop: '#fffef2', faceMid: '#7dd3fc', faceBot: '#1d4ed8', sideHi: '#1e3a8a', sideLo: '#0b183d', stroke: '#0d1f47'
        },
        crimson: {
          label: 'KIZIL', bg1: '#2e0612', bg2: '#8f1137', accent: '#fb7185', glow: 'rgba(244, 63, 94, 0.76)', rim: '#fecdd3',
          faceTop: '#ffe4e6', faceMid: '#f43f5e', faceBot: '#881337', sideHi: '#4c0519', sideLo: '#1d020a', stroke: '#2c0310'
        }
      };

      function arenaUnitElementKey(unitOrId) {
        if (unitOrId && typeof unitOrId === 'object') {
          const skin = arenaResolveSkin(unitOrId.skinId);
          if (skin.elementOverride) return skin.elementOverride;
          return arenaUnitElementKey(unitOrId.id);
        }
        const id = unitOrId;
        if (id === 'fire_dragon') return 'fire';
        if (id === 'water_dragon') return 'water';
        if (id === 'lightning_dragon') return 'lightning';
        if (id === 'air_dragon') return 'air';
        if (id === 'earth_dragon') return 'earth';
        if (id === 'ban') return 'crimson';
        return 'light';
      }

      function arenaUnitTheme(unit) {
        const key = arenaUnitElementKey(unit);
        const base = ARENA_VS_THEMES[key] || ARENA_VS_THEMES.fire;
        const skin = arenaResolveSkin(unit?.skinId);
        return { key, skin, theme: skin.theme ? { ...base, ...skin.theme } : base };
      }

      function arenaPickBestDragon(side) {
        const dragons = arenaState.units.filter((u) => u.side === side && !u.isHero);
        const pool = dragons.length ? dragons : arenaState.units.filter((u) => u.side === side);
        if (!pool.length) return null;
        return pool.slice().sort((a, b) => {
          const sa = a.level * 10000 + a.maxHp * 0.25 + a.atk * 2.2 + a.def * 1.4 + a.spd * 6;
          const sb = b.level * 10000 + b.maxHp * 0.25 + b.atk * 2.2 + b.def * 1.4 + b.spd * 6;
          return sb - sa;
        })[0];
      }

      function arenaBuildStatsHtml(u) {
        const critBonus = u.id === 'ban' ? 0.10 : (u.id === 'lightning_dragon' ? 0.06 : 0);
        const critPct = Math.round((ARENA_CRIT_BASE + critBonus) * 100);
        const cp = computeCombatPower({ hp: u.maxHp, atk: u.atk, def: u.def, spd: u.spd });
        const fmt = (n) => fmtNum(Math.round(n));
        return `
          <span class="avi-stat is-cp"><span class="avi-stat-k">CP</span><span class="avi-stat-v">${fmt(cp)}</span></span>
          <span class="avi-stat"><span class="avi-stat-k">HP</span><span class="avi-stat-v">${fmt(u.maxHp)}</span></span>
          <span class="avi-stat"><span class="avi-stat-k">ATK</span><span class="avi-stat-v">${fmt(u.atk)}</span></span>
          <span class="avi-stat"><span class="avi-stat-k">DEF</span><span class="avi-stat-v">${fmt(u.def)}</span></span>
          <span class="avi-stat"><span class="avi-stat-k">SPD</span><span class="avi-stat-v">${fmt(u.spd)}</span></span>
          <span class="avi-stat"><span class="avi-stat-k">KRİT</span><span class="avi-stat-v">%${critPct}</span></span>
        `;
      }

      /* Photorealistic 3D elemental V & S renderer with costume/skin glyph override hook */
      function arenaVsResolveGlyphSpec(letter, elKey, skin) {
        const isV = letter === 'V';
        const suffix = isV ? 'v' : 's';
        const customUrl = skin ? (isV ? skin.vsGlyphV : skin.vsGlyphS) : '';
        if (customUrl) {
          return {
            src: customUrl,
            blendCls: skin?.vsGlyphBlend === 'lighten' ? 'blend-lighten' : 'blend-screen',
            tintCls: ''
          };
        }
        let assetEl = elKey;
        let tintCls = '';
        let blendCls = 'blend-screen';
        if (elKey === 'earth') {
          blendCls = 'blend-lighten';
        } else if (elKey === 'light') {
          assetEl = 'air';
          tintCls = 'tint-light';
        } else if (elKey === 'crimson') {
          assetEl = 'fire';
          tintCls = 'tint-crimson';
        } else if (assetEl !== 'fire' && assetEl !== 'water' && assetEl !== 'lightning' && assetEl !== 'air') {
          assetEl = 'fire';
        }
        return {
          src: `./assets/game/arena/vs/${assetEl}_${suffix}.webp`,
          blendCls,
          tintCls
        };
      }

      /* Live 60 FPS Dual-Canvas Cinema VFX Engine (clean clash bloom + restrained micro-particles) */
      function arenaVsDrawBolt(ctx, x1, y1, x2, y2, depth) {
        if (depth <= 0) {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          return;
        }
        const mx = (x1 + x2) * 0.5 + (Math.random() - 0.5) * depth * 12;
        const my = (y1 + y2) * 0.5 + (Math.random() - 0.5) * depth * 12;
        arenaVsDrawBolt(ctx, x1, y1, mx, my, depth - 1);
        arenaVsDrawBolt(ctx, mx, my, x2, y2, depth - 1);
        if (depth >= 2 && Math.random() < 0.34) {
          const bx = mx + (Math.random() - 0.5) * 44;
          const by = my + (Math.random() - 0.5) * 44;
          arenaVsDrawBolt(ctx, mx, my, bx, by, depth - 2);
        }
      }

      function arenaVsSpawnParticle(list, side, elKey, cx, cy) {
        const dir = side === 'left' ? 1 : -1;
        if (elKey === 'fire' || elKey === 'crimson') {
          list.push({
            side, elKey,
            x: cx + (Math.random() - 0.5) * 116,
            y: cy + 56 + (Math.random() - 0.4) * 58,
            vx: (Math.random() - 0.5) * 34 + dir * 10,
            vy: -(78 + Math.random() * 145),
            len: 5 + Math.random() * 11,
            w: 1.0 + Math.random() * 1.4,
            life: 0, max: 0.55 + Math.random() * 0.65
          });
        } else if (elKey === 'water') {
          list.push({
            side, elKey,
            x: cx + (Math.random() - 0.5) * 122,
            y: cy + (Math.random() - 0.5) * 136,
            vx: (Math.random() - 0.5) * 18,
            vy: 14 + Math.random() * 32,
            r: 1.8 + Math.random() * 3.4,
            rot: Math.random() * Math.PI,
            life: 0, max: 0.9 + Math.random() * 0.9
          });
        } else if (elKey === 'lightning') {
          list.push({
            side, elKey,
            x: cx + (Math.random() - 0.5) * 118,
            y: cy + (Math.random() - 0.5) * 124,
            vx: (Math.random() - 0.5) * 130,
            vy: (Math.random() - 0.5) * 130,
            len: 4 + Math.random() * 8,
            life: 0, max: 0.18 + Math.random() * 0.24
          });
        } else if (elKey === 'air' || elKey === 'light') {
          list.push({
            side, elKey,
            cx,
            cy: cy + (Math.random() - 0.5) * 118,
            rx: 56 + Math.random() * 44,
            ry: 14 + Math.random() * 18,
            ang: Math.random() * Math.PI * 2,
            arcLen: 0.45 + Math.random() * 0.65,
            spd: (side === 'left' ? 1 : -1) * (2.6 + Math.random() * 2.4),
            w: 0.9 + Math.random() * 1.1,
            life: 0, max: 0.85 + Math.random() * 0.75
          });
        } else if (elKey === 'earth') {
          list.push({
            side, elKey,
            x: cx + (Math.random() - 0.5) * 126,
            y: cy + 52 + Math.random() * 58,
            vx: (Math.random() - 0.5) * 24,
            vy: -(18 + Math.random() * 46),
            r: 1.6 + Math.random() * 2.8,
            isCrystal: Math.random() < 0.48,
            isAmber: Math.random() < 0.5,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 3.2,
            life: 0, max: 1.1 + Math.random() * 0.9
          });
        }
      }

      function arenaVsRenderElementRimFx(ctx, elKey, theme, cx, cy, t, power) {
        if (elKey === 'lightning' && Math.random() < 0.16 + power * 0.14) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const a1 = Math.random() * Math.PI * 2;
          const a2 = a1 + (Math.random() - 0.5) * 1.5;
          const x1 = cx + Math.cos(a1) * (46 + Math.random() * 20);
          const y1 = cy + Math.sin(a1) * (54 + Math.random() * 22);
          const x2 = cx + Math.cos(a2) * (76 + Math.random() * 24);
          const y2 = cy + Math.sin(a2) * (88 + Math.random() * 24);
          ctx.strokeStyle = theme.accent;
          ctx.lineWidth = 2.8;
          ctx.globalAlpha = 0.5;
          arenaVsDrawBolt(ctx, x1, y1, x2, y2, 2);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.1;
          ctx.globalAlpha = 0.92;
          arenaVsDrawBolt(ctx, x1, y1, x2, y2, 2);
          ctx.restore();
        } else if (elKey === 'air') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.lineCap = 'round';
          for (let i = 0; i < 2; i++) {
            const ang0 = t * (1.8 + i * 0.65) + i * Math.PI;
            const span = 1.05;
            ctx.strokeStyle = i === 0 ? 'rgba(220,246,255,0.34)' : 'rgba(125,211,252,0.24)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.ellipse(cx, cy + (i === 0 ? -18 : 22), 78 + i * 16, 18 + i * 4, -0.18 + i * 0.34, ang0, ang0 + span);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      function arenaVsStopCanvas() {
        if (_arenaVsRafId) {
          cancelAnimationFrame(_arenaVsRafId);
          _arenaVsRafId = 0;
        }
        _arenaVsState = null;
      }

      function arenaVsStartCanvas(pKey, bKey, pTheme, bTheme) {
        arenaVsStopCanvas();
        const backC = document.getElementById('arenaVsCanvas');
        const frontC = document.getElementById('arenaVsFrontCanvas');
        if (!backC || !frontC) return;
        const bCtx = backC.getContext('2d');
        const fCtx = frontC.getContext('2d');
        if (!bCtx || !fCtx) return;

        _arenaVsState = {
          pKey, bKey, pTheme, bTheme,
          frontP: [],
          lastTs: performance.now()
        };
        _arenaVsStartTs = performance.now();

        const tick = (now) => {
          const st = _arenaVsState;
          if (!st || !arenaState.active) return;
          const el = document.getElementById('arenaVsIntro');
          if (!el || !el.classList.contains('active')) return;

          const dt = Math.min(0.05, Math.max(0.008, (now - st.lastTs) / 1000));
          st.lastTs = now;
          const elapsed = now - _arenaVsStartTs;
          const pct = Math.max(0, Math.min(1, elapsed / ARENA_VS_DURATION_MS));
          const t = elapsed / 1000;
          const power = Math.min(1, 0.3 + pct * 0.7);

          const fill = document.getElementById('aviLoaderFill');
          const pctEl = document.getElementById('aviLoaderPct');
          const txtEl = document.getElementById('aviLoaderTxt');
          if (fill) fill.style.transform = `scaleX(${pct.toFixed(4)})`;
          if (pctEl) pctEl.textContent = `${Math.floor(pct * 100)}%`;
          if (txtEl) {
            if (pct < 0.24) txtEl.textContent = `${st.pTheme.label} VE ${st.bTheme.label} KARŞI KARŞIYA`;
            else if (pct < 0.56) txtEl.textContent = 'ELEMENT GÜÇLERİ ÇARPIŞIYOR...';
            else if (pct < 0.85) txtEl.textContent = 'ARENA SAHASI MÜHÜRLENİYOR...';
            else txtEl.textContent = 'DÜELLO BAŞLAMAK ÜZERE!';
          }

          const w = window.innerWidth;
          const h = window.innerHeight;
          const maxDpr = typeof MOBILE_MAX_DPR !== 'undefined' ? MOBILE_MAX_DPR : ((typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) ? 1.5 : 2);
          const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
          [backC, frontC].forEach((c, idx) => {
            if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
              c.width = Math.round(w * dpr);
              c.height = Math.round(h * dpr);
            }
            const cx = idx === 0 ? bCtx : fCtx;
            cx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cx.clearRect(0, 0, w, h);
          });

          const isPortrait = h > w;
          const bottomPad = isPortrait ? 184 : 92;
          const cy = (h - bottomPad) * 0.5;
          const offsetX = isPortrait ? Math.min(68, w * 0.14) : Math.min(108, h * 0.125);
          const vx = w * 0.5 - offsetX;
          const sx = w * 0.5 + offsetX;
          const midX = w * 0.5;

          // Deep atmospheric dark cradle behind center V/S so obsidian/rock/ice 3D renders stay 100% solid & crisp
          bCtx.save();
          const cradleR = Math.max(195, Math.min(340, Math.min(w, h) * 0.44));
          const cradle = bCtx.createRadialGradient(midX, cy, 18, midX, cy, cradleR);
          cradle.addColorStop(0, 'rgba(3, 2, 6, 0.82)');
          cradle.addColorStop(0.55, 'rgba(5, 3, 9, 0.44)');
          cradle.addColorStop(1, 'rgba(5, 3, 9, 0)');
          bCtx.fillStyle = cradle;
          bCtx.beginPath();
          bCtx.arc(midX, cy, cradleR, 0, Math.PI * 2);
          bCtx.fill();

          // Soft dual elemental ambient halos behind V and S (smooth volumetric clash, zero zigzag seam!)
          bCtx.globalCompositeOperation = 'lighter';
          const haloR = isPortrait ? 132 : 178;
          const pulse = 0.88 + Math.sin(t * 2.8) * 0.12;
          const drawHalo = (hx, col, alpha) => {
            const g = bCtx.createRadialGradient(hx, cy, 8, hx, cy, haloR * pulse);
            g.addColorStop(0, col);
            g.addColorStop(0.42, col);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            bCtx.globalAlpha = alpha;
            bCtx.fillStyle = g;
            bCtx.beginPath();
            bCtx.arc(hx, cy, haloR * pulse, 0, Math.PI * 2);
            bCtx.fill();
          };
          drawHalo(vx, st.pTheme.accent, 0.18 + power * 0.1);
          drawHalo(sx, st.bTheme.accent, 0.18 + power * 0.1);

          // Delicate warm center energy bloom where the two letters meet
          const clashR = isPortrait ? 52 : 76;
          const cg = bCtx.createRadialGradient(midX, cy, 2, midX, cy, clashR * (0.94 + Math.sin(t * 5.2) * 0.08));
          cg.addColorStop(0, 'rgba(255,250,224,0.42)');
          cg.addColorStop(0.4, 'rgba(255,220,140,0.12)');
          cg.addColorStop(1, 'rgba(0,0,0,0)');
          bCtx.globalAlpha = 0.65 + power * 0.25;
          bCtx.fillStyle = cg;
          bCtx.beginPath();
          bCtx.arc(midX, cy, clashR, 0, Math.PI * 2);
          bCtx.fill();
          bCtx.restore();

          // Restrained crisp edge-only VFX on front canvas (never obscures dragon faces!)
          arenaVsRenderElementRimFx(fCtx, st.pKey, st.pTheme, vx, cy, t, power);
          arenaVsRenderElementRimFx(fCtx, st.bKey, st.bTheme, sx, cy, t, power);

          if (st.frontP.length < 76) {
            if (Math.random() < 0.58) arenaVsSpawnParticle(st.frontP, 'left', st.pKey, vx, cy);
            if (Math.random() < 0.58) arenaVsSpawnParticle(st.frontP, 'right', st.bKey, sx, cy);
          }

          for (let i = st.frontP.length - 1; i >= 0; i--) {
            const p = st.frontP[i];
            p.life += dt;
            if (p.life >= p.max) {
              st.frontP.splice(i, 1);
              continue;
            }
            const a = Math.sin((p.life / p.max) * Math.PI);
            const th = p.side === 'left' ? st.pTheme : st.bTheme;
            fCtx.save();
            if (p.elKey === 'fire' || p.elKey === 'crimson') {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              const spd = Math.hypot(p.vx, p.vy) || 1;
              const nx = (p.vx / spd) * p.len;
              const ny = (p.vy / spd) * p.len;
              fCtx.globalCompositeOperation = 'lighter';
              fCtx.lineCap = 'round';
              fCtx.strokeStyle = p.elKey === 'crimson'
                ? `rgba(255, 118, 152, ${a * 0.85})`
                : `rgba(255, 186, 78, ${a * 0.9})`;
              fCtx.lineWidth = p.w;
              fCtx.beginPath();
              fCtx.moveTo(p.x - nx, p.y - ny);
              fCtx.lineTo(p.x, p.y);
              fCtx.stroke();
            } else if (p.elKey === 'water') {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.rot += dt * 1.4;
              fCtx.globalCompositeOperation = 'lighter';
              fCtx.translate(p.x, p.y);
              fCtx.rotate(p.rot);
              fCtx.fillStyle = `rgba(220, 248, 255, ${a * 0.8})`;
              fCtx.beginPath();
              fCtx.moveTo(0, -p.r * 1.35);
              fCtx.lineTo(p.r * 0.55, 0);
              fCtx.lineTo(0, p.r * 1.35);
              fCtx.lineTo(-p.r * 0.55, 0);
              fCtx.closePath();
              fCtx.fill();
            } else if (p.elKey === 'lightning') {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              const spd = Math.hypot(p.vx, p.vy) || 1;
              const nx = (p.vx / spd) * p.len;
              const ny = (p.vy / spd) * p.len;
              fCtx.globalCompositeOperation = 'lighter';
              fCtx.strokeStyle = `rgba(255, 250, 196, ${a * 0.92})`;
              fCtx.lineWidth = 1.4;
              fCtx.beginPath();
              fCtx.moveTo(p.x - nx, p.y - ny);
              fCtx.lineTo(p.x, p.y);
              fCtx.stroke();
            } else if (p.elKey === 'air' || p.elKey === 'light') {
              p.ang += p.spd * dt;
              fCtx.globalCompositeOperation = 'lighter';
              fCtx.lineCap = 'round';
              fCtx.strokeStyle = p.elKey === 'light'
                ? `rgba(255, 244, 196, ${a * 0.48})`
                : `rgba(218, 245, 255, ${a * 0.46})`;
              fCtx.lineWidth = p.w;
              fCtx.beginPath();
              fCtx.ellipse(p.cx, p.cy, p.rx, p.ry, -0.18, p.ang, p.ang + p.arcLen);
              fCtx.stroke();
            } else if (p.elKey === 'earth') {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.rot += p.vrot * dt;
              fCtx.translate(p.x, p.y);
              fCtx.rotate(p.rot);
              if (p.isCrystal) {
                fCtx.globalCompositeOperation = 'lighter';
                fCtx.fillStyle = p.isAmber ? `rgba(251, 191, 36, ${a * 0.76})` : `rgba(110, 231, 183, ${a * 0.76})`;
                fCtx.beginPath();
                fCtx.moveTo(0, -p.r * 1.2);
                fCtx.lineTo(p.r * 0.65, 0);
                fCtx.lineTo(0, p.r * 1.2);
                fCtx.lineTo(-p.r * 0.65, 0);
                fCtx.closePath();
                fCtx.fill();
              } else {
                fCtx.fillStyle = `rgba(154, 146, 134, ${a * 0.65})`;
                fCtx.fillRect(-p.r * 0.5, -p.r * 0.4, p.r, p.r * 0.7);
              }
            } else {
              fCtx.fillStyle = th.accent;
              fCtx.globalAlpha = a * 0.5;
              fCtx.fillRect(p.x, p.y, 2, 2);
            }
            fCtx.restore();
          }

          _arenaVsRafId = requestAnimationFrame(tick);
        };
        _arenaVsRafId = requestAnimationFrame(tick);
      }

      function arenaDismissVsIntro() {
        const el = document.getElementById('arenaVsIntro');
        if (!el || !el.classList.contains('active')) return;
        clearTimeout(_arenaVsTimer);
        clearTimeout(_arenaVsExitTimer);
        _arenaVsTimer = 0;
        arenaVsStopCanvas();
        el.classList.add('exiting');
        const cb = _arenaVsOnDone;
        _arenaVsOnDone = null;
        _arenaVsExitTimer = setTimeout(() => {
          el.classList.remove('active', 'exiting');
          if (cb && arenaState.active) cb();
        }, 520);
      }

      function arenaPlayVsIntro(bot, onDone) {
        const el = document.getElementById('arenaVsIntro');
        const pBest = arenaPickBestDragon('p');
        const bBest = arenaPickBestDragon('b');
        if (!el || !pBest || !bBest) {
          if (onDone) onDone();
          return;
        }
        const pMeta = arenaUnitTheme(pBest);
        const bMeta = arenaUnitTheme(bBest);

        const applySide = (idPrefix, unit, meta, ownerLabel) => {
          const { theme, skin } = meta;
          const sideEl = document.getElementById(`${idPrefix}Side`);
          const wrapEl = document.getElementById(`${idPrefix}DragonWrap`);
          const auraEl = document.getElementById(`${idPrefix}Aura`);
          const imgEl = document.getElementById(`${idPrefix}Img`);
          const plateEl = document.getElementById(`${idPrefix}Plate`);
          const skinEl = document.getElementById(`${idPrefix}Skin`);
          const statsEl = document.getElementById(`${idPrefix}Stats`);
          const vars = [
            ['--vs-bg1', theme.bg1],
            ['--vs-bg2', theme.bg2],
            ['--vs-accent', theme.accent],
            ['--vs-glow', theme.glow],
            ['--vs-rim', theme.rim]
          ];
          [sideEl, wrapEl, plateEl].forEach((node) => {
            if (!node) return;
            vars.forEach(([k, v]) => node.style.setProperty(k, v));
          });
          const isLegend = !unit.isHero && getDragonTier(unit.level) >= 3;
          if (wrapEl) wrapEl.classList.toggle('is-legend', isLegend);
          if (auraEl) auraEl.classList.toggle('legend', isLegend);
          if (imgEl) {
            imgEl.src = skin.art || unit.art;
            imgEl.alt = arenaUnitShortName(unit.id);
          }
          if (skinEl) {
            if (skin.id !== 'default' && skin.label) {
              skinEl.textContent = `KOSTÜM: ${skin.label}`;
              if (skin.badgeColor) skinEl.style.setProperty('--vs-skin-col', skin.badgeColor);
              skinEl.classList.add('show');
            } else {
              skinEl.textContent = '';
              skinEl.classList.remove('show');
            }
          }
          const oEl = document.getElementById(`${idPrefix}Owner`);
          const nEl = document.getElementById(`${idPrefix}Name`);
          const lEl = document.getElementById(`${idPrefix}Lv`);
          const mEl = document.getElementById(`${idPrefix}Meta`);
          if (oEl) oEl.textContent = ownerLabel;
          if (nEl) nEl.textContent = arenaUnitShortName(unit.id);
          if (lEl) lEl.textContent = `Lv.${unit.level}`;
          const formLbl = unit.isHero ? 'GUARDIAN' : (ARENA_TIER_NAMES[arenaSkillTier(unit)] || 'BABY');
          if (mEl) mEl.textContent = `${theme.label} · ${formLbl}${isLegend ? ' ★' : ''}`;
          if (statsEl) statsEl.innerHTML = arenaBuildStatsHtml(unit);
        };

        applySide('aviLeft', pBest, pMeta, 'TAKIMIN');
        applySide('aviRight', bBest, bMeta, bot.name);

        el.style.setProperty('--vs-left-col', pMeta.theme.accent);
        el.style.setProperty('--vs-right-col', bMeta.theme.accent);

        const arenaElemId = getValidArenaElement(arenaState.arenaElement || state.activeArenaElement);
        applyArenaElementCssVars(el, arenaElemId);
        const bannerEl = document.getElementById('aviArenaBanner');
        if (bannerEl) {
          if (arenaElemId) {
            const { t: tacT } = getTacticsLocale();
            const weakId = (typeof ELEMENT_BEATS === 'object' && ELEMENT_BEATS[arenaElemId]) ? ELEMENT_BEATS[arenaElemId] : '';
            const titleEl = document.getElementById('aviArenaTitle');
            const buffEl = document.getElementById('aviArenaBuff');
            const debuffEl = document.getElementById('aviArenaDebuff');
            if (titleEl) titleEl.textContent = (tacT.arenaNames && tacT.arenaNames[arenaElemId]) || '';
            if (buffEl) buffEl.textContent = `▲ ${(tacT.arenaShortNames && tacT.arenaShortNames[arenaElemId]) || ''}`;
            if (debuffEl) debuffEl.textContent = `▼ ${(tacT.arenaShortNames && tacT.arenaShortNames[weakId]) || ''}`;
            bannerEl.hidden = false;
          } else {
            bannerEl.hidden = true;
          }
        }

        const gV = document.getElementById('aviGlyphV');
        const gS = document.getElementById('aviGlyphS');
        if (gV) {
          const vSpec = arenaVsResolveGlyphSpec('V', pMeta.key, pMeta.skin);
          gV.className = `avi-3d-slot v ${vSpec.blendCls}`;
          gV.innerHTML = `<img class="avi-3d-img ${vSpec.tintCls}" src="${vSpec.src}" alt="V" referrerpolicy="no-referrer" />`;
        }
        if (gS) {
          const sSpec = arenaVsResolveGlyphSpec('S', bMeta.key, bMeta.skin);
          gS.className = `avi-3d-slot s ${sSpec.blendCls}`;
          gS.innerHTML = `<img class="avi-3d-img ${sSpec.tintCls}" src="${sSpec.src}" alt="S" referrerpolicy="no-referrer" />`;
        }

        el.classList.remove('active', 'exiting');
        void el.offsetWidth;
        _arenaVsOnDone = onDone;
        el.classList.add('active');
        clearTimeout(_arenaVsTimer);
        clearTimeout(_arenaVsExitTimer);
        arenaVsStartCanvas(pMeta.key, bMeta.key, pMeta.theme, bMeta.theme);
        _arenaVsTimer = setTimeout(() => arenaDismissVsIntro(), ARENA_VS_DURATION_MS);
      }

      const arenaState = {
        active: false,
        bot: null,
        arenaElement: '',
        units: [],
        actorUid: null,
        selectedTargetUid: null,
        speed: 1.0,
        auto: false,
        busy: false,
        waitingForPlayer: false,
        actions: 0,
        round: 1,
        startedAt: 0,
        timers: [],
        lastLog: '',
        potionCharges: 2,
        potionCd: 0
      };

      function arenaSchedule(fn, ms) {
        const scaled = Math.max(16, Math.round(ms / (arenaState.speed || 1)));
        const id = setTimeout(() => {
          arenaState.timers = arenaState.timers.filter((t) => t !== id);
          if (arenaState.active) fn();
        }, scaled);
        arenaState.timers.push(id);
        return id;
      }

      function arenaClearTimers() {
        arenaState.timers.forEach((id) => clearTimeout(id));
        arenaState.timers = [];
        clearTimeout(_arenaVsTimer);
        clearTimeout(_arenaVsExitTimer);
        _arenaVsTimer = 0;
        _arenaVsExitTimer = 0;
        _arenaVsOnDone = null;
        arenaVsStopCanvas();
        document.getElementById('arenaVsIntro')?.classList.remove('active', 'exiting');
      }

      function arenaUnitCenter(uid) {
        const el = document.querySelector(`[data-auid="${uid}"]`);
        if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }

      function arenaSpawnFloat(uid, text, cls = '') {
        const layer = document.getElementById('arenaFloatLayer');
        if (!layer) return;
        const pt = arenaUnitCenter(uid);
        const el = document.createElement('div');
        el.className = `afloat ${cls}`;
        el.textContent = text;
        el.style.left = `${pt.x + (Math.random() - 0.5) * 28}px`;
        el.style.top = `${pt.y - 16 + (Math.random() - 0.5) * 14}px`;
        layer.appendChild(el);
        setTimeout(() => el.remove(), 950);
      }

      function arenaShake(_kind = 'sm') {
        // Arena board shake disabled for clean, consistent framing
        const bv = document.getElementById('arenaBattleView');
        const st = document.getElementById('arenaStage');
        bv?.classList.remove('shake-sm', 'shake-lg');
        st?.classList.remove('shake-sm', 'shake-lg');
      }

      function arenaHitFlash(uid) {
        const el = document.querySelector(`[data-auid="${uid}"]`);
        if (!el) return;
        el.classList.remove('hit-flash', 'recoil-hit');
        void el.offsetWidth;
        el.classList.add('hit-flash', 'recoil-hit');
        setTimeout(() => el.classList.remove('hit-flash', 'recoil-hit'), 210);
      }

      const ARENA_SFX_MUTED = true;
      function arenaSfx(method, ...args) {
        if (ARENA_SFX_MUTED) return;
        try {
          if (typeof sound !== 'undefined' && sound && typeof sound[method] === 'function') {
            sound[method](...args);
          }
        } catch (_) {}
      }

      function arenaPlayVoice(unit, isUlti) {
        if (ARENA_SFX_MUTED) return;
        try {
          if (unit.isHero) {
            sound.playHeroVoice(unit.id, isUlti ? 1 : 2, state.lang);
          } else {
            const st = getDragonFormStage(unit.level);
            if (isUlti) sound.playDragonAttackVoice(unit.id, st);
            else sound.playDragonWhoosh(st);
          }
        } catch (_) {}
      }

      function arenaShowCutin(unit) {
        const ov = document.getElementById('arenaOverlay');
        const ci = document.getElementById('arenaCutin');
        const band = document.getElementById('acBand');
        const img = document.getElementById('acPortrait');
        const kicker = document.getElementById('acKicker');
        const title = document.getElementById('acTitle');
        if (!ci || !band || !img || !kicker || !title) return;

        const kit = ARENA_KIT[unit.id] || ARENA_KIT.fire_dragon;
        band.style.setProperty('--ac-color', kit.color);
        img.src = unit.art;
        kicker.textContent = `${arenaUnitShortName(unit.id).toLocaleUpperCase('en-US')} • ULTIMATE`;
        title.textContent = kit.ulti;

        if (ov) ov.classList.add('cutin-on');
        ci.classList.remove('active');
        void ci.offsetWidth;
        ci.classList.add('active');
        arenaPlayVoice(unit, true);
        arenaSchedule(() => {
          ci.classList.remove('active');
          if (ov) ov.classList.remove('cutin-on');
        }, 1050);
      }

      function arenaEffSpd(u) {
        let s = u.spd;
        if (u.slow > 0) s *= 0.80;
        if (u.spdBuff > 0) s *= 1.18;
        return Math.pow(Math.max(50, s), 0.78) * 2.1;
      }

      function arenaBuildUnits(bot, arenaElemId = '') {
        ensureValidTeam();
        const ref = arenaGetBotLevelRef();
        const units = [];
        const pHeroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const pTeam = state.pvpTeam.slice(0, 3);
        const pHStats = computeHeroStatsWithSynergy(pHeroId, state.heroLevel, state.heroAlloc, pTeam);

        const pHeroSkin = (typeof getEquippedCostumeId === 'function')
          ? getEquippedCostumeId(pHeroId)
          : (state.equippedHeroSkin || 'default');
        const pHeroBS = arenaBattleSpriteInfo(pHeroId, state.heroLevel, true, pHeroSkin, 'p', 3);
        units.push({
          uid: 'p_hero', side: 'p', id: pHeroId, isHero: true, slot: 3, level: state.heroLevel,
          skinId: pHeroSkin, art: arenaUnitArt(pHeroId, state.heroLevel, true, pHeroSkin),
          battleArt: pHeroBS.url, flipX: pHeroBS.flip,
          maxHp: pHStats.hp, hp: pHStats.hp, atk: pHStats.atk, def: pHStats.def, spd: pHStats.spd,
          shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
          burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
          dmgDone: 0, healDone: 0
        });
        pTeam.forEach((pid, idx) => {
          const rec = getDragonRecord(pid);
          const s = computeDragonStats(pid, rec.level, rec.alloc);
          const dSkin = rec.equippedSkin || 'default';
          const dBS = arenaBattleSpriteInfo(pid, rec.level, false, dSkin, 'p', idx);
          units.push({
            uid: `p_d${idx}`, side: 'p', id: pid, isHero: false, slot: idx, level: rec.level,
            skinId: dSkin, art: arenaUnitArt(pid, rec.level, false, dSkin),
            battleArt: dBS.url, flipX: dBS.flip,
            maxHp: s.hp, hp: s.hp, atk: s.atk, def: s.def, spd: s.spd,
            shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
            burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
            dmgDone: 0, healDone: 0
          });
        });

        const { hLv: botHLv, dLvs: botDLvs } = arenaGetBotLevels(bot);
        const bHStats = computeHeroStatsWithSynergy(bot.hero, botHLv, arenaAllocForBotUnit(bot.hero, botHLv, bot), bot.team);
        const bHeroSkin = bot.heroSkin || 'default';
        const bHeroBS = arenaBattleSpriteInfo(bot.hero, botHLv, true, bHeroSkin, 'b', 3);
        units.push({
          uid: 'b_hero', side: 'b', id: bot.hero, isHero: true, slot: 3, level: botHLv,
          skinId: bHeroSkin, art: arenaUnitArt(bot.hero, botHLv, true, bHeroSkin),
          battleArt: bHeroBS.url, flipX: bHeroBS.flip,
          maxHp: Math.round(bHStats.hp * bot.scale), hp: Math.round(bHStats.hp * bot.scale),
          atk: Math.round(bHStats.atk * bot.scale), def: Math.round(bHStats.def * bot.scale), spd: Math.round(bHStats.spd * bot.scale),
          shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
          burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
          dmgDone: 0, healDone: 0
        });
        bot.team.forEach((pid, idx) => {
          const dLv = botDLvs[idx] || 1;
          const s = computeDragonStats(pid, dLv, arenaAllocForBotUnit(pid, dLv, bot));
          const bSkin = (Array.isArray(bot.teamSkins) && bot.teamSkins[idx]) ? bot.teamSkins[idx] : 'default';
          const bBS = arenaBattleSpriteInfo(pid, dLv, false, bSkin, 'b', idx);
          units.push({
            uid: `b_d${idx}`, side: 'b', id: pid, isHero: false, slot: idx, level: dLv,
            skinId: bSkin, art: arenaUnitArt(pid, dLv, false, bSkin),
            battleArt: bBS.url, flipX: bBS.flip,
            maxHp: Math.round(s.hp * bot.scale), hp: Math.round(s.hp * bot.scale),
            atk: Math.round(s.atk * bot.scale), def: Math.round(s.def * bot.scale), spd: Math.round(s.spd * bot.scale),
            shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
            burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
            dmgDone: 0, healDone: 0
          });
        });

        // Apply Element Arena modifiers to BOTH teams (dragons only, after bot.scale, never modifying saved stats)
        const validArena = getValidArenaElement(arenaElemId);
        if (validArena) {
          const weakId = (typeof ELEMENT_BEATS === 'object' && ELEMENT_BEATS[validArena]) ? ELEMENT_BEATS[validArena] : '';
          units.forEach((u) => {
            if (u.isHero) return;
            if (u.id === validArena) {
              u.maxHp = Math.round(u.maxHp * 1.15);
              u.hp = u.maxHp;
              u.atk = Math.round(u.atk * 1.10);
            } else if (weakId && u.id === weakId) {
              u.maxHp = Math.round(u.maxHp * 0.85);
              u.hp = u.maxHp;
              u.atk = Math.round(u.atk * 0.90);
            }
          });
        }
        return units;
      }

      function renderArenaUnitCard(u) {
        const evo = arenaEvoClass(u.level, u.isHero);
        const hpPct = Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100));
        const shPct = Math.max(0, Math.min(100, (u.shield / u.maxHp) * 100));
        const ragePct = Math.max(0, Math.min(100, u.rage));
        const statuses = [];
        if (u.burn > 0) statuses.push(`<span class="astatus burn">YAN ${u.burn}</span>`);
        if (u.slow > 0) statuses.push(`<span class="astatus slow">YAV ${u.slow}</span>`);
        if (u.stun > 0) statuses.push(`<span class="astatus stun">SER</span>`);
        if (u.taunt > 0) statuses.push(`<span class="astatus taunt">KIŞ</span>`);
        if (u.atkBuff > 0) statuses.push(`<span class="astatus atk">ATK+</span>`);
        if (u.defBuff > 0) statuses.push(`<span class="astatus def">DEF+</span>`);
        if (u.spdBuff > 0) statuses.push(`<span class="astatus spd">SPD+</span>`);
        const isActing = arenaState.actorUid === u.uid && u.hp > 0;
        const enemyTaunters = arenaState.units.filter((e) => e.side === 'b' && e.hp > 0 && e.taunt > 0);
        const effTargetUid = enemyTaunters.length ? enemyTaunters[0].uid : arenaState.selectedTargetUid;
        const isTargeted = effTargetUid === u.uid && u.hp > 0 && u.side === 'b';
        const isTauntLock = isTargeted && enemyTaunters.length > 0;
        const stateCls = u.gone ? 'gone' : (u.exiting ? 'dying' : '');
        const isLegend = !u.isHero && getDragonTier(u.level) >= 3;
        const spriteSrc = u.battleArt || u.art;
        return `
          <div class="aunit ${u.side === 'b' ? 'enemy' : 'player'} ${evo.cls} ${stateCls} ${isActing ? 'acting' : ''} ${isTargeted ? 'targeted' : ''} ${isTauntLock ? 'taunt-locked' : ''}" data-auid="${u.uid}" data-slot="${u.slot}" data-flip="${u.flipX ? '1' : '0'}" style="--unit-art:url('${spriteSrc}');">
            ${u.side === 'b' ? `<svg class="aunit-target-arrow" viewBox="0 0 28 28" aria-hidden="true"><polygon points="14,26 3,8 14,13 25,8" fill="${isTauntLock ? '#4ade80' : '#ff5538'}" stroke="#fff4cc" stroke-width="2" stroke-linejoin="round"/></svg>` : ''}
            <div class="aunit-overhead">
              <div class="aunit-status-row">${statuses.slice(0, 3).join('')}</div>
              <div class="aunit-hp-bar">
                <div class="aunit-hp-fill" style="width:${hpPct}%;"></div>
                ${shPct > 0 ? `<div class="aunit-shield-fill" style="width:${shPct}%;"></div>` : ''}
              </div>
              <div class="aunit-mini-meta">
                ${isLegend ? `<span class="aunit-apex-tag">★50</span>` : ''}
                <div class="aunit-rage-bar"><div class="aunit-rage-fill ${ragePct >= 100 ? 'full' : ''}" style="width:${ragePct}%;"></div></div>
                ${!u.isHero ? `
                  <div class="aunit-break-pips">
                    <span class="aunit-break-pip ${u.breakHits >= 1 ? 'filled' : ''}"></span>
                    <span class="aunit-break-pip ${u.breakHits >= 2 || u.broken > 0 ? 'filled' : ''}"></span>
                  </div>
                ` : ''}
              </div>
            </div>
            <div class="aunit-sprite-wrap">
              <img class="aunit-sprite" src="${spriteSrc}" alt="${arenaUnitShortName(u.id)}" referrerpolicy="no-referrer" />
              <div class="aunit-shiny-gloss" aria-hidden="true"></div>
            </div>
            <div class="aunit-ground-ring"></div>
            <div class="aunit-ground-shadow"></div>
          </div>
        `;
      }

      function arenaUpdateUnitInPlace(el, u) {
        const hpPct = Math.max(0, Math.min(100, (u.hp / u.maxHp) * 100));
        const shPct = Math.max(0, Math.min(100, (u.shield / u.maxHp) * 100));
        const ragePct = Math.max(0, Math.min(100, u.rage));
        const statuses = [];
        if (u.burn > 0) statuses.push(`<span class="astatus burn">YAN ${u.burn}</span>`);
        if (u.slow > 0) statuses.push(`<span class="astatus slow">YAV ${u.slow}</span>`);
        if (u.stun > 0) statuses.push(`<span class="astatus stun">SER</span>`);
        if (u.taunt > 0) statuses.push(`<span class="astatus taunt">KIŞ</span>`);
        if (u.atkBuff > 0) statuses.push(`<span class="astatus atk">ATK+</span>`);
        if (u.defBuff > 0) statuses.push(`<span class="astatus def">DEF+</span>`);
        if (u.spdBuff > 0) statuses.push(`<span class="astatus spd">SPD+</span>`);

        const enemyTaunters = arenaState.units.filter((e) => e.side === 'b' && e.hp > 0 && e.taunt > 0);
        const effTargetUid = enemyTaunters.length ? enemyTaunters[0].uid : arenaState.selectedTargetUid;
        const isTargeted = effTargetUid === u.uid && u.hp > 0 && u.side === 'b';
        el.classList.toggle('acting', arenaState.actorUid === u.uid && u.hp > 0);
        el.classList.toggle('targeted', isTargeted);
        el.classList.toggle('taunt-locked', isTargeted && enemyTaunters.length > 0);
        const arrowPoly = el.querySelector('.aunit-target-arrow polygon');
        if (arrowPoly) arrowPoly.setAttribute('fill', enemyTaunters.length > 0 ? '#4ade80' : '#ff5538');
        el.classList.toggle('dying', Boolean(u.exiting && !u.gone));
        el.classList.toggle('gone', Boolean(u.gone));

        const sRow = el.querySelector('.aunit-status-row');
        if (sRow) sRow.innerHTML = statuses.slice(0, 3).join('');
        const hpFill = el.querySelector('.aunit-hp-fill');
        if (hpFill) hpFill.style.width = `${hpPct}%`;
        const hpBar = el.querySelector('.aunit-hp-bar');
        if (hpBar) {
          let shFill = hpBar.querySelector('.aunit-shield-fill');
          if (shPct > 0) {
            if (!shFill) {
              shFill = document.createElement('div');
              shFill.className = 'aunit-shield-fill';
              hpBar.appendChild(shFill);
            }
            shFill.style.width = `${shPct}%`;
          } else if (shFill) {
            shFill.remove();
          }
        }
        const rageFill = el.querySelector('.aunit-rage-fill');
        if (rageFill) {
          rageFill.style.width = `${ragePct}%`;
          rageFill.classList.toggle('full', ragePct >= 100);
        }
        const pips = el.querySelectorAll('.aunit-break-pip');
        if (pips.length >= 2) {
          pips[0].classList.toggle('filled', u.breakHits >= 1);
          pips[1].classList.toggle('filled', u.breakHits >= 2 || u.broken > 0);
        }
      }

      function renderArenaBattlefield(forceRebuild = false) {
        const pTeamEl = document.getElementById('arenaPlayerTeam');
        const eTeamEl = document.getElementById('arenaEnemyTeam');
        if (!pTeamEl || !eTeamEl) return;

        const pUnits = arenaState.units.filter((u) => u.side === 'p');
        const eUnits = arenaState.units.filter((u) => u.side === 'b');

        const canPatch = !forceRebuild &&
          pTeamEl.querySelectorAll('.aunit').length === pUnits.length &&
          eTeamEl.querySelectorAll('.aunit').length === eUnits.length &&
          pUnits.every((u) => pTeamEl.querySelector(`[data-auid="${u.uid}"]`)) &&
          eUnits.every((u) => eTeamEl.querySelector(`[data-auid="${u.uid}"]`));

        if (canPatch) {
          pUnits.forEach((u) => arenaUpdateUnitInPlace(pTeamEl.querySelector(`[data-auid="${u.uid}"]`), u));
          eUnits.forEach((u) => arenaUpdateUnitInPlace(eTeamEl.querySelector(`[data-auid="${u.uid}"]`), u));
        } else {
          pTeamEl.innerHTML = pUnits.map(renderArenaUnitCard).join('');
          eTeamEl.innerHTML = eUnits.map(renderArenaUnitCard).join('');
          eTeamEl.querySelectorAll('.aunit').forEach((el) => {
            el.addEventListener('click', (ev) => {
              ev.stopPropagation();
              const uid = el.getAttribute('data-auid');
              const clicked = arenaState.units.find((u) => u.uid === uid && u.hp > 0 && u.side === 'b');
              if (!clicked) return;
              const taunter = arenaState.units.find((u) => u.side === 'b' && u.hp > 0 && u.taunt > 0);
              if (taunter && taunter.uid !== clicked.uid) {
                arenaState.selectedTargetUid = taunter.uid;
                arenaState.lastLog = `Kışkırtma aktif! Önce ${arenaUnitShortName(taunter.id)} vurulmalı.`;
              } else {
                arenaState.selectedTargetUid = clicked.uid;
                arenaState.lastLog = `Hedef kilitlendi: ${arenaUnitDisplayName(clicked.id)}`;
              }
              arenaSfx('playPickup');
              renderArenaBattlefield();
            });
          });
        }

        // Update round badge & turn order strip
        const roundBadge = document.getElementById('abRoundBadge');
        if (roundBadge) {
          const isSudden = arenaState.round > 3;
          roundBadge.className = `ab-round-badge ${isSudden ? 'sudden' : ''}`;
          roundBadge.textContent = isSudden ? `ÖLÜM TURU ${arenaState.round}` : `TUR ${arenaState.round}`;
        }
        const strip = document.getElementById('abTurnStrip');
        if (strip) {
          const alive = arenaState.units.filter((u) => u.hp > 0)
            .sort((a, b) => (b.uid === arenaState.actorUid ? 999 : b.atb) - (a.uid === arenaState.actorUid ? 999 : a.atb));
          strip.innerHTML = alive.map((u) => `
            <div class="ab-turn-pip ${u.side === 'b' ? 'enemy' : ''} ${u.uid === arenaState.actorUid ? 'active' : ''}">
              <img src="${u.art}" alt="" referrerpolicy="no-referrer" />
            </div>
          `).join('');
        }

        const speedBtn = document.getElementById('abSpeedBtn');
        if (speedBtn) {
          speedBtn.textContent = `${arenaState.speed.toFixed(1)}×`;
          speedBtn.classList.toggle('on', arenaState.speed > 1.0);
        }
        const autoBtn = document.getElementById('abAutoBtn');
        if (autoBtn) autoBtn.classList.toggle('on', arenaState.auto);

        const logEl = document.getElementById('abLogLine');
        if (logEl && arenaState.lastLog) logEl.textContent = arenaState.lastLog;

        renderArenaActionDock();
      }

      function arenaShowSkillTooltip(move) {
        const actor = arenaState.units.find((u) => u.uid === arenaState.actorUid);
        const tt = document.getElementById('abSkillTooltip');
        if (!actor || !tt) return;
        const kit = ARENA_KIT[actor.id] || ARENA_KIT.fire_dragon;
        const tier = arenaSkillTier(actor);
        const tierLbl = actor.isHero ? 'GUARDIAN' : ARENA_TIER_NAMES[tier];
        const nEl = document.getElementById('attName');
        const tEl = document.getElementById('attTier');
        const dEl = document.getElementById('attDesc');
        const mEl = document.getElementById('attMeta');
        if (move === 'potion') {
          if (nEl) nEl.textContent = 'Kırmızı İksir';
          if (tEl) tEl.textContent = `KALAN: ${arenaState.potionCharges}/2`;
          if (dEl) dEl.textContent = 'Tüm yaşayan takımın eksik canının %40 kadarını yeniler. Kullanıldığında sıra geçmez!';
          if (mEl) {
            if (arenaState.potionCharges <= 0) mEl.textContent = 'Bu maçta tüm haklar kullanıldı';
            else if (arenaState.potionCd > 0) mEl.textContent = `Beklemede: ${arenaState.potionCd} Tur • Sıra geçmez`;
            else mEl.textContent = 'Hazır! • Kendi sıranda kullanılabilir • 4 Tur Bekleme';
          }
          tt.classList.add('show');
          return;
        }
        if (move === 'basic') {
          if (nEl) nEl.textContent = kit.basic;
          if (dEl) dEl.textContent = kit.basicDesc;
          if (mEl) mEl.textContent = 'Temel Saldırı • +28 Öfke • Bekleme Yok';
        } else if (move === 'skill') {
          if (nEl) nEl.textContent = kit.skill;
          if (dEl) dEl.textContent = kit.skillDesc;
          if (mEl) mEl.textContent = actor.cd > 0 ? `Beklemede: ${actor.cd} Tur` : `Hazır • +30 Öfke • ${ARENA_SKILL_CD} Tur Bekleme`;
        } else {
          if (nEl) nEl.textContent = kit.ulti;
          if (dEl) dEl.textContent = kit.ultiDesc;
          if (mEl) mEl.textContent = actor.rage >= 100 ? 'HAZIR! • Öfke 100%' : `Öfke: ${Math.round(actor.rage)} / 100`;
        }
        if (tEl) tEl.textContent = tierLbl;
        tt.classList.add('show');
      }

      function arenaHideSkillTooltip() {
        document.getElementById('abSkillTooltip')?.classList.remove('show');
      }

      function renderArenaActionDock() {
        const actor = arenaState.units.find((u) => u.uid === arenaState.actorUid);
        const nameEl = document.getElementById('abActorName');
        const rageEl = document.getElementById('abActorRage');
        const bBasic = document.getElementById('abBtnBasic');
        const bSkill = document.getElementById('abBtnSkill');
        const bUlti = document.getElementById('abBtnUlti');
        if (!actor || !nameEl || !bBasic || !bSkill || !bUlti) return;

        const themeColor = arenaActorThemeColor(actor);
        const tier = arenaSkillTier(actor);
        const canCmd = arenaState.waitingForPlayer && actor.side === 'p' && !arenaState.busy;
        nameEl.textContent = actor.side === 'p'
          ? arenaUnitShortName(actor.id)
          : `${arenaUnitShortName(actor.id)} · ${arenaState.bot.name}`;
        rageEl.textContent = `ÖFKE ${Math.round(actor.rage)}%`;

        const dockEl = bBasic.closest('.ab-dock');
        const actionsEl = bBasic.closest('.ab-actions');
        if (dockEl) dockEl.style.setProperty('--orb-col', themeColor);
        if (actionsEl) actionsEl.style.setProperty('--orb-col', themeColor);

        const setOrb = (btn, slotId, tagId, move, tagTxt) => {
          btn.style.setProperty('--orb-col', themeColor);
          btn.classList.remove('tier-0', 'tier-1', 'tier-2', 'tier-3');
          btn.classList.add(`tier-${tier}`);
          const slot = document.getElementById(slotId);
          if (slot) {
            const key = `${actor.id}:${actor.skinId || 'default'}:${move}:${tier}:${themeColor}`;
            if (slot.dataset.icoKey !== key) {
              slot.dataset.icoKey = key;
              slot.innerHTML = arenaSkillIconSvg(actor.id, move, tier, themeColor);
            }
          }
          const tag = document.getElementById(tagId);
          if (tag) tag.textContent = tagTxt;
        };

        const tierBadge = actor.isHero ? '★' : ['B', 'Y', 'A', 'L'][tier];
        setOrb(bBasic, 'abIcoBasic', 'abTagBasic', 'basic', `I·${tierBadge}`);
        setOrb(bSkill, 'abIcoSkill', 'abTagSkill', 'skill', actor.cd > 0 ? `${actor.cd}T` : `II·${tierBadge}`);
        setOrb(bUlti,  'abIcoUlti',  'abTagUlti',  'ulti',  actor.rage >= 100 ? 'HAZIR!' : `${Math.round(actor.rage)}%`);

        const cdVeil = document.getElementById('abCdSkill');
        if (cdVeil) cdVeil.textContent = actor.cd > 0 ? String(actor.cd) : '';
        bSkill.classList.toggle('on-cd', actor.cd > 0);

        const arc = document.getElementById('abRageArc');
        if (arc) {
          const pct = Math.max(0, Math.min(1, actor.rage / 100));
          arc.setAttribute('stroke-dashoffset', (251.33 * (1 - pct)).toFixed(2));
          arc.setAttribute('stroke', themeColor);
        }

        const setLocked = (btn, locked) => {
          btn.disabled = false;
          btn.classList.toggle('is-locked', locked);
          btn.setAttribute('aria-disabled', locked ? 'true' : 'false');
        };
        setLocked(bBasic, !canCmd);
        setLocked(bSkill, !canCmd || actor.cd > 0);
        setLocked(bUlti,  !canCmd || actor.rage < 100);
        bUlti.classList.toggle('ready', canCmd && actor.rage >= 100);

        const bPotion = document.getElementById('abBtnPotion');
        if (bPotion) {
          const charges = Math.max(0, Number(arenaState.potionCharges) || 0);
          const pCd = Math.max(0, Number(arenaState.potionCd) || 0);
          const potionCdVeil = document.getElementById('abCdPotion');
          const potionTag = document.getElementById('abTagPotion');
          if (potionCdVeil) potionCdVeil.textContent = (charges > 0 && pCd > 0) ? String(pCd) : '';
          if (potionTag) potionTag.textContent = charges <= 0 ? '0/2' : (pCd > 0 ? `${pCd}T` : `×${charges}`);
          bPotion.classList.toggle('on-cd', charges > 0 && pCd > 0);
          bPotion.classList.toggle('is-empty', charges <= 0);
          setLocked(bPotion, !canCmd || charges <= 0 || pCd > 0);
        }
      }

      function arenaUsePotion() {
        const actor = arenaState.units.find((u) => u.uid === arenaState.actorUid);
        if (!arenaState.active || !arenaState.waitingForPlayer || arenaState.busy || !actor || actor.side !== 'p') return;
        if (arenaState.potionCharges <= 0 || arenaState.potionCd > 0) {
          arenaSfx('playInvalid');
          return;
        }
        const allies = arenaState.units.filter((u) => u.side === 'p' && u.hp > 0);
        const injured = allies.filter((u) => u.hp < u.maxHp);
        if (!injured.length) {
          arenaSfx('playInvalid');
          arenaState.lastLog = 'Tüm takım zaten tam canda!';
          const logEl = document.getElementById('abLogLine');
          if (logEl) logEl.textContent = arenaState.lastLog;
          return;
        }
        let totalHealed = 0;
        injured.forEach((u) => {
          const missing = Math.max(0, u.maxHp - u.hp);
          const healAmt = Math.round(missing * 0.40);
          if (healAmt <= 0) return;
          u.hp = Math.min(u.maxHp, u.hp + healAmt);
          u.healDone = (u.healDone || 0) + healAmt;
          totalHealed += healAmt;
          arenaSpawnFloat(u.uid, `+${healAmt}`, 'heal');
          const pt = arenaUnitCenter(u.uid);
          arenaVfx.burst(pt.x, pt.y, '#4ade80', 14, 150, 3.8, true);
        });
        arenaState.potionCharges = Math.max(0, arenaState.potionCharges - 1);
        arenaState.potionCd = 4;
        arenaState.lastLog = `Kırmızı İksir! +${totalHealed} can yenilendi (kalan: ${arenaState.potionCharges}) • Sıra sende!`;
        arenaSfx('playCoin');
        // Do NOT consume the turn — player can immediately cast a skill
        renderArenaBattlefield();
        renderArenaActionDock();
      }

      function arenaScoreTarget(att, tgt, aiLevel) {
        const em = getElementMultiplier(att.id, tgt.id);
        const effHp = tgt.hp + tgt.shield;
        const hpRatio = tgt.hp / Math.max(1, tgt.maxHp);
        const estDmg = att.atk * (500 / (500 + Math.max(0, tgt.def))) * em * ARENA_DMG_SCALE * (tgt.broken > 0 ? 1.25 : 1);
        let score = 0;
        if (em > 1.05) score += 28;
        else if (em < 0.95) score -= 18;
        score += (1 - hpRatio) * 32;
        if (aiLevel === 'master') {
          if (estDmg * 1.25 >= effHp) score += 75; // Execute lethal target!
          if (tgt.id === 'helaine') score += 34;   // Snipe enemy healer
          else if (tgt.id === 'water_dragon' || tgt.id === 'ban' || tgt.id === 'lightning_dragon') score += 22;
          if (tgt.breakHits === 1 && em > 1.05 && !tgt.broken) score += 42; // Trigger stun break!
        } else if (aiLevel === 'hard') {
          if (estDmg * 1.15 >= effHp) score += 48;
          if (tgt.id === 'helaine') score += 18;
          if (tgt.breakHits === 1 && em > 1.05 && !tgt.broken) score += 20;
        }
        return score;
      }

      function arenaChooseSmartMove(actor) {
        const aiLevel = (actor.side === 'b' && arenaState.bot && arenaState.bot.aiLevel) ? arenaState.bot.aiLevel : 'hard';
        const allies = arenaState.units.filter((u) => u.side === actor.side && u.hp > 0);
        const minAllyRatio = Math.min(...allies.map((a) => a.hp / Math.max(1, a.maxHp)));
        const canUlti = actor.rage >= 100;
        const canSkill = actor.cd === 0;

        if (actor.side === 'b') {
          if (aiLevel === 'easy') {
            if (canUlti && Math.random() < 0.58) return 'ulti';
            if (canSkill && Math.random() < 0.52) return 'skill';
            return 'basic';
          }
          if (aiLevel === 'medium') {
            if (canUlti && Math.random() < 0.85) return 'ulti';
            if (canSkill && Math.random() < 0.78) return 'skill';
            return 'basic';
          }
          if (aiLevel === 'master' || aiLevel === 'hard') {
            if (canUlti) {
              if (actor.id === 'helaine' && minAllyRatio > (aiLevel === 'master' ? 0.76 : 0.88)) {
                return canSkill ? 'skill' : 'basic';
              }
              return 'ulti';
            }
            if (canSkill) {
              if (actor.id === 'helaine' && minAllyRatio > 0.88 && aiLevel === 'master') return 'basic';
              return 'skill';
            }
            return 'basic';
          }
        }
        return canUlti ? 'ulti' : (canSkill ? 'skill' : 'basic');
      }

      function arenaPickAutoTarget(actor) {
        const enemies = arenaState.units.filter((u) => u.side !== actor.side && u.hp > 0);
        if (!enemies.length) return null;
        const taunts = enemies.filter((e) => e.taunt > 0);
        if (taunts.length) return taunts[0];
        if (actor.side === 'p' && arenaState.selectedTargetUid) {
          const sel = enemies.find((e) => e.uid === arenaState.selectedTargetUid);
          if (sel) return sel;
        }
        if (actor.side === 'b') {
          const aiLevel = (arenaState.bot && arenaState.bot.aiLevel) ? arenaState.bot.aiLevel : 'medium';
          if (aiLevel === 'easy') {
            return Math.random() < 0.70
              ? enemies[Math.floor(Math.random() * enemies.length)]
              : [...enemies].sort((a, b) => b.hp - a.hp)[0];
          }
          if (aiLevel === 'medium') {
            if (Math.random() < 0.45) return enemies[Math.floor(Math.random() * enemies.length)];
            return [...enemies].sort((a, b) => arenaScoreTarget(actor, b, 'medium') - arenaScoreTarget(actor, a, 'medium'))[0];
          }
          const ranked = [...enemies].sort((a, b) => arenaScoreTarget(actor, b, aiLevel) - arenaScoreTarget(actor, a, aiLevel));
          if (aiLevel === 'master') {
            return (Math.random() < 0.95 || ranked.length < 2) ? ranked[0] : ranked[1];
          }
          return (Math.random() < 0.82 || ranked.length < 2) ? ranked[0] : ranked[1];
        }
        enemies.sort((a, b) => (a.slot < 2 ? 0 : 1) - (b.slot < 2 ? 0 : 1) || a.hp - b.hp);
        return Math.random() < 0.78 ? enemies[0] : enemies[Math.floor(Math.random() * enemies.length)];
      }

      function arenaApplyDamage(att, tgt, mult, suddenMult, isAoe = false, defIgnore = 0) {
        if (!tgt || tgt.hp <= 0) return 0;
        const em = getElementMultiplier(att.id, tgt.id);
        const atk = att.atk * (att.atkBuff > 0 ? 1.22 : 1);
        const def = tgt.def * (tgt.defBuff > 0 ? 1.22 : 1) * (1 - defIgnore);
        let dmg = Math.max(90, Math.round(atk * (500 / (500 + Math.max(0, def))) * em * mult * ARENA_DMG_SCALE * suddenMult));
        if (tgt.broken > 0) dmg = Math.round(dmg * 1.25);

        const critBonus = att.id === 'ban' ? 0.10 : (att.id === 'lightning_dragon' ? 0.06 : 0);
        const isCrit = Math.random() < (ARENA_CRIT_BASE + critBonus);
        if (isCrit) dmg = Math.round(dmg * ARENA_CRIT_MULT);

        let triggeredBreak = false;
        if (em > 1.05 && !tgt.broken) {
          tgt.breakHits++;
          if (tgt.breakHits >= 2) {
            tgt.breakHits = 0;
            tgt.broken = 1;
            tgt.stun = 1;
            triggeredBreak = true;
          }
        }

        let rem = dmg;
        if (tgt.shield > 0) {
          const abs = Math.min(tgt.shield, rem);
          tgt.shield -= abs;
          rem -= abs;
        }
        tgt.hp = Math.max(0, tgt.hp - rem);
        tgt.rage = Math.min(100, tgt.rage + (isAoe ? 8 : 13));
        att.dmgDone += dmg;

        const pt = arenaUnitCenter(tgt.uid);
        arenaHitFlash(tgt.uid);
        arenaVfx.burst(pt.x, pt.y, isCrit ? '#ffe066' : (ARENA_KIT[att.id]?.color || '#fff'), isCrit ? 28 : 14, isCrit ? 300 : 200, isCrit ? 5.2 : 3.6);
        arenaSpawnFloat(tgt.uid, isCrit ? `CRIT ${dmg}!` : `-${dmg}`, isCrit ? 'crit' : '');
        if (em > 1.05) arenaSpawnFloat(tgt.uid, 'GÜÇLÜ!', 'elem');
        if (triggeredBreak) arenaSpawnFloat(tgt.uid, 'BREAK! SERSEM', 'break');
        if (isCrit) { arenaShake('lg'); arenaHitstop(55); }
        else if (!isAoe) arenaShake('sm');

        // True arena exit when defeated — bursts into elemental embers & leaves the arena!
        if (tgt.hp <= 0 && !tgt.exiting && !tgt.gone) {
          tgt.exiting = true;
          arenaVfx.burst(pt.x, pt.y, '#ffaa44', 34, 320, 5.5, true);
          arenaVfx.burst(pt.x, pt.y, '#2a201b', 18, 170, 6.5, false);
          arenaSpawnFloat(tgt.uid, 'ELENDİ!', 'break');
          arenaShake('lg');
          setTimeout(() => {
            tgt.exiting = false;
            tgt.gone = true;
            if (arenaState.active) renderArenaBattlefield();
          }, 840);
        }
        return dmg;
      }

      function arenaApplyHeal(caster, ally, amount) {
        if (!ally || ally.hp <= 0) return;
        const actual = Math.min(ally.maxHp - ally.hp, Math.max(0, Math.round(amount)));
        ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(amount));
        caster.healDone += actual;
        const pt = arenaUnitCenter(ally.uid);
        arenaVfx.burst(pt.x, pt.y, '#7dffb0', 12, 130, 3.5);
        arenaSpawnFloat(ally.uid, `+${Math.round(amount)}`, 'heal');
      }

      function arenaApplyShield(ally, amount) {
        if (!ally || ally.hp <= 0) return;
        ally.shield += Math.round(amount);
        arenaSpawnFloat(ally.uid, `🛡+${Math.round(amount)}`, 'shield');
      }

      function arenaExecuteMove(actor, move) {
        if (!arenaState.active || arenaState.busy) return;
        arenaState.busy = true;
        arenaState.waitingForPlayer = false;
        renderArenaActionDock();

        const allies = arenaState.units.filter((u) => u.side === actor.side && u.hp > 0);
        const enemies = arenaState.units.filter((u) => u.side !== actor.side && u.hp > 0);
        const tgt = arenaPickAutoTarget(actor);
        if (!tgt) { arenaFinishBattle(); return; }

        const suddenMult = arenaState.round > 3 ? (1 + (arenaState.round - 3) * 0.22) : 1.0;
        const kit = ARENA_KIT[actor.id] || ARENA_KIT.fire_dragon;
        const actorEl = document.querySelector(`[data-auid="${actor.uid}"]`);
        const isUlti = move === 'ulti';
        const isMelee = actor.id === 'ban' || actor.id === 'earth_dragon';

        const performImpact = () => {
          const fromPt = arenaMouthPoint(actor.uid);
          const tgtPt = arenaUnitCenter(tgt.uid);

          // Cinema camera focus & movie letterbox bars on heavy moments
          if (isUlti) {
            const avgX = (actor.id === 'helaine' ? allies : enemies).reduce((s, u) => s + arenaUnitCenter(u.uid).x, 0) / Math.max(1, (actor.id === 'helaine' ? allies : enemies).length);
            const avgY = (actor.id === 'helaine' ? allies : enemies).reduce((s, u) => s + arenaUnitCenter(u.uid).y, 0) / Math.max(1, (actor.id === 'helaine' ? allies : enemies).length);
            arenaCameraFocus(avgX, avgY, 1.15, 920, actor.id !== 'helaine');
            arenaLetterbox(1220);
          } else if (move === 'skill') {
            arenaCameraFocus(tgtPt.x, tgtPt.y, 1.06, 540, actor.id === 'lightning_dragon');
          }

          if (isUlti) {
            actor.rage = 0;
            arenaState.lastLog = `${arenaUnitShortName(actor.id)} • ${kit.ulti}!`;
            if (actor.id === 'fire_dragon') {
              arenaVfx.spawnAttack('fire_dragon', fromPt, enemies.map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              enemies.forEach((e) => { arenaApplyDamage(actor, e, 1.38, suddenMult, true); e.burn = 2; });
            } else if (actor.id === 'water_dragon') {
              arenaVfx.spawnAttack('water_dragon', fromPt, enemies.map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              enemies.forEach((e) => { arenaApplyDamage(actor, e, 1.22, suddenMult, true); e.slow = 2; });
              allies.forEach((a) => arenaApplyHeal(actor, a, a.maxHp * 0.12));
            } else if (actor.id === 'earth_dragon') {
              arenaVfx.spawnAttack('earth_dragon', fromPt, enemies.map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              enemies.forEach((e) => arenaApplyDamage(actor, e, 1.15, suddenMult, true));
              allies.forEach((a) => { arenaApplyShield(a, a.maxHp * 0.14); a.defBuff = 2; });
            } else if (actor.id === 'lightning_dragon') {
              const rest = enemies.filter((e) => e !== tgt).sort((a, b) => a.hp - b.hp).slice(0, 2);
              const picks = [tgt, ...rest];
              arenaVfx.spawnAttack('lightning_dragon', fromPt, picks.map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              picks.forEach((e, i) => arenaApplyDamage(actor, e, i === 0 ? 1.82 : 1.12, suddenMult, i > 0));
            } else if (actor.id === 'air_dragon') {
              arenaVfx.spawnAttack('air_dragon', fromPt, enemies.map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              enemies.forEach((e) => { arenaApplyDamage(actor, e, 1.22, suddenMult, true); e.slow = 2; });
              allies.forEach((a) => { a.spdBuff = 2; });
            } else if (actor.id === 'helaine') {
              arenaVfx.spawnAttack('helaine', fromPt, allies.map((a) => arenaUnitCenter(a.uid)), true, actor.side);
              allies.forEach((a) => {
                arenaApplyHeal(actor, a, a.maxHp * 0.16);
                arenaApplyShield(a, a.maxHp * 0.08);
                a.atkBuff = 1;
              });
              enemies.forEach((e) => arenaApplyDamage(actor, e, 0.72, suddenMult, true));
            } else if (actor.id === 'ban') {
              const other = enemies.find((e) => e !== tgt);
              arenaVfx.spawnAttack('ban', fromPt, [tgt, other].filter(Boolean).map((e) => arenaUnitCenter(e.uid)), true, actor.side);
              arenaApplyDamage(actor, tgt, 2.55, suddenMult, false, 0.25);
              if (other) arenaApplyDamage(actor, other, 0.72, suddenMult, true, 0.15);
              allies.forEach((a) => { a.atkBuff = 2; });
            }
            arenaShake('lg');
            arenaSfx('playBomb');
          } else if (move === 'skill') {
            actor.cd = ARENA_SKILL_CD;
            actor.rage = Math.min(100, actor.rage + 30);
            arenaState.lastLog = `${arenaUnitShortName(actor.id)} → ${kit.skill}`;
            arenaPlayVoice(actor, false);
            if (actor.id === 'fire_dragon') {
              arenaVfx.spawnAttack('fire_dragon', fromPt, [tgtPt], false, actor.side);
              arenaApplyDamage(actor, tgt, 1.38, suddenMult);
              tgt.burn = 2;
            } else if (actor.id === 'water_dragon') {
              const other = enemies.find((e) => e !== tgt);
              const picks = [tgt, other].filter(Boolean);
              arenaVfx.spawnAttack('water_dragon', fromPt, picks.map((e) => arenaUnitCenter(e.uid)), false, actor.side);
              picks.forEach((e) => { arenaApplyDamage(actor, e, 0.96, suddenMult, true); e.slow = 2; });
            } else if (actor.id === 'earth_dragon') {
              arenaVfx.spawnAttack('earth_dragon', fromPt, [tgtPt], false, actor.side);
              arenaApplyDamage(actor, tgt, 1.15, suddenMult);
              actor.taunt = 2;
              arenaApplyShield(actor, actor.maxHp * 0.15);
            } else if (actor.id === 'lightning_dragon') {
              const other = enemies.find((e) => e !== tgt);
              const picks = [tgt, other].filter(Boolean);
              arenaVfx.spawnAttack('lightning_dragon', fromPt, picks.map((e) => arenaUnitCenter(e.uid)), false, actor.side);
              arenaApplyDamage(actor, tgt, 1.28, suddenMult);
              if (other) arenaApplyDamage(actor, other, 0.78, suddenMult, true);
            } else if (actor.id === 'air_dragon') {
              const other = enemies.find((e) => e !== tgt);
              const picks = [tgt, other].filter(Boolean);
              arenaVfx.spawnAttack('air_dragon', fromPt, picks.map((e) => arenaUnitCenter(e.uid)), false, actor.side);
              picks.forEach((e) => { arenaApplyDamage(actor, e, 0.95, suddenMult, true); });
              actor.spdBuff = 2;
            } else if (actor.id === 'helaine') {
              const lowAlly = [...allies].sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp))[0];
              arenaVfx.spawnAttack('helaine', fromPt, [arenaUnitCenter(lowAlly.uid)], false, actor.side);
              arenaApplyHeal(actor, lowAlly, lowAlly.maxHp * 0.16);
              arenaApplyShield(lowAlly, lowAlly.maxHp * 0.08);
              arenaApplyDamage(actor, tgt, 0.88, suddenMult);
            } else if (actor.id === 'ban') {
              arenaVfx.spawnAttack('ban', fromPt, [tgtPt], false, actor.side);
              arenaApplyDamage(actor, tgt, 1.62, suddenMult, false, 0.18);
              actor.atkBuff = 2;
            }
          } else {
            actor.rage = Math.min(100, actor.rage + 28);
            arenaState.lastLog = `${arenaUnitShortName(actor.id)} → ${kit.basic}`;
            arenaPlayVoice(actor, false);
            arenaVfx.spawnAttack(actor.id, fromPt, [tgtPt], false, actor.side);
            arenaApplyDamage(actor, tgt, 1.00, suddenMult);
          }

          // Return dashing melee fighter cleanly back to formation
          if (actorEl && isMelee) {
            setTimeout(() => {
              actorEl.classList.remove('dashing');
              actorEl.style.setProperty('--dash-x', '0px');
              actorEl.style.setProperty('--dash-y', '0px');
            }, isUlti ? 320 : 210);
          } else if (actorEl) {
            setTimeout(() => actorEl.classList.remove('lunge-right', 'lunge-left'), 260);
          }

          renderArenaBattlefield();
          arenaSchedule(() => {
            arenaState.busy = false;
            arenaNextTurn();
          }, isUlti ? 820 : 560);
        };

        const launchAction = () => {
          if (isMelee && actorEl) {
            // REAL full-arena dash right in front of the target!
            const fromC = arenaUnitCenter(actor.uid);
            const toC = arenaUnitCenter(tgt.uid);
            const gap = actor.side === 'p' ? -92 : 92;
            const dx = Math.round(toC.x - fromC.x + gap);
            const dy = Math.round((toC.y - fromC.y) * 0.88);
            actorEl.classList.remove('charging');
            actorEl.style.setProperty('--dash-x', `${dx}px`);
            actorEl.style.setProperty('--dash-y', `${dy}px`);
            actorEl.classList.add('dashing');
            // Golden speed trail burst behind sprinter
            arenaVfx.burst(fromC.x, fromC.y, actor.id === 'ban' ? '#ff6440' : '#6ef59a', 14, 170, 3.6, true);
            arenaSchedule(performImpact, 200);
          } else {
            // Ranged anticipation pullback + mouth energy charge orb → blast!
            if (actorEl) actorEl.classList.add('charging');
            arenaVfx.spawnCharge(actor.uid, actor.id, 250);
            arenaSchedule(() => {
              if (actorEl) {
                actorEl.classList.remove('charging');
                actorEl.classList.add(actor.side === 'p' ? 'lunge-right' : 'lunge-left');
              }
              performImpact();
            }, 240);
          }
        };

        if (isUlti) {
          arenaLetterbox(1850);
          arenaShowCutin(actor);
          arenaSchedule(launchAction, 720);
        } else {
          arenaSchedule(launchAction, 90);
        }
      }

      function arenaNextTurn() {
        if (!arenaState.active) return;
        const pAlive = arenaState.units.filter((u) => u.side === 'p' && u.hp > 0);
        const bAlive = arenaState.units.filter((u) => u.side === 'b' && u.hp > 0);
        if (!pAlive.length || !bAlive.length || arenaState.actions >= 90) {
          arenaFinishBattle();
          return;
        }
        // Keep a valid selected enemy target
        if (!bAlive.some((e) => e.uid === arenaState.selectedTargetUid)) {
          arenaState.selectedTargetUid = bAlive[0].uid;
        }

        // Advance ATB bars until someone hits 100
        let minDt = 9999;
        arenaState.units.forEach((u) => {
          if (u.hp <= 0) return;
          const dt = Math.max(0, (100 - u.atb) / arenaEffSpd(u));
          if (dt < minDt) minDt = dt;
        });
        arenaState.units.forEach((u) => {
          if (u.hp > 0) u.atb += arenaEffSpd(u) * minDt;
        });
        const actor = arenaState.units.filter((u) => u.hp > 0).sort((a, b) => b.atb - a.atb)[0];
        actor.atb = 0;
        actor.uid && (arenaState.actorUid = actor.uid);
        arenaState.actions++;
        arenaState.round = Math.floor(arenaState.actions / 8) + 1;

        // Tick turn statuses
        if (actor.burn > 0) {
          const bDmg = Math.max(60, Math.round(actor.maxHp * 0.045));
          actor.hp = Math.max(0, actor.hp - bDmg);
          actor.burn--;
          arenaSpawnFloat(actor.uid, `YAN -${bDmg}`, 'elem');
          if (actor.hp <= 0) {
            if (!actor.exiting && !actor.gone) {
              actor.exiting = true;
              const bpt = arenaUnitCenter(actor.uid);
              arenaVfx.burst(bpt.x, bpt.y, '#ff6a18', 28, 280, 5.2, true);
              arenaSpawnFloat(actor.uid, 'ELENDİ!', 'break');
              setTimeout(() => {
                actor.exiting = false;
                actor.gone = true;
                if (arenaState.active) renderArenaBattlefield();
              }, 840);
            }
            renderArenaBattlefield();
            arenaSchedule(arenaNextTurn, 880);
            return;
          }
        }
        if (actor.cd > 0) actor.cd--;
        if (actor.side === 'p' && arenaState.potionCd > 0) arenaState.potionCd--;
        if (actor.slow > 0) actor.slow--;
        if (actor.taunt > 0) actor.taunt--;
        if (actor.atkBuff > 0) actor.atkBuff--;
        if (actor.defBuff > 0) actor.defBuff--;
        if (actor.spdBuff > 0) actor.spdBuff--;
        if (actor.broken > 0) actor.broken--;

        if (actor.stun > 0) {
          actor.stun--;
          arenaState.lastLog = `${arenaUnitShortName(actor.id)} sersemledi! Tur atlandı.`;
          arenaSpawnFloat(actor.uid, 'SERSEM!', 'break');
          renderArenaBattlefield();
          arenaSchedule(arenaNextTurn, 520);
          return;
        }

        renderArenaBattlefield();

        if (actor.side === 'p' && !arenaState.auto) {
          arenaState.waitingForPlayer = true;
          renderArenaActionDock();
        } else {
          const move = arenaChooseSmartMove(actor);
          arenaSchedule(() => arenaExecuteMove(actor, move), 360);
        }
      }

      function arenaFinishBattle() {
        arenaClearTimers();
        arenaState.waitingForPlayer = false;
        arenaState.busy = false;
        const pAlive = arenaState.units.filter((u) => u.side === 'p' && u.hp > 0).length;
        const win = pAlive > 0;
        const durSec = Math.max(1, Math.round((Date.now() - arenaState.startedAt) / 1000));
        const goldReward = win ? (arenaState.bot ? arenaState.bot.goldWin : 25) : 8;
        const pointsReward = win ? (arenaState.bot ? (arenaState.bot.pointsWin || 10) : 10) : 0;

        state.gold = (Number(state.gold) || 0) + goldReward;
        if (win && pointsReward > 0) {
          state.arenaPoints = Math.max(0, (Number(state.arenaPoints) || 0) + pointsReward);
        }
        const finishedArenaElem = getValidArenaElement(arenaState.arenaElement || state.activeArenaElement);
        state.activeArenaElement = '';
        arenaState.arenaElement = '';
        if (win) {
          trackQuestAndAchievements('arena_win', 1);
          arenaSfx('playAchievement');
        } else {
          saveProgress();
          arenaSfx('playCoin');
        }
        try { updateHUD(); } catch (_) {}

        const playerUnits = arenaState.units.filter((u) => u.side === 'p');
        const mvp = [...playerUnits].sort((a, b) => (b.dmgDone + b.healDone) - (a.dmgDone + a.healDone))[0];

        if (arenaState.bot && arenaState.bot.id) {
          arenaSetBotResult(arenaState.bot.id, win ? 'win' : 'loss');
        }

        const { t: tacT } = getTacticsLocale();
        const modal = document.getElementById('arenaResultModal');
        const card = document.getElementById('arCard');
        const crestImg = document.getElementById('arCrestImg');
        const title = document.getElementById('arTitle');
        const sub = document.getElementById('arSub');
        const arenaTag = document.getElementById('arArenaTag');
        const mvpImg = document.getElementById('arMvpImg');
        const mvpName = document.getElementById('arMvpName');
        const mvpStat = document.getElementById('arMvpStat');
        const sGold = document.getElementById('arStatGold');
        const sGoldLbl = document.getElementById('arStatGoldLbl');
        const sPoints = document.getElementById('arStatPoints');
        const sPointsLbl = document.getElementById('arStatPointsLbl');
        const sTime = document.getElementById('arStatTime');
        const sTimeLbl = document.getElementById('arStatTimeLbl');
        const sWins = document.getElementById('arStatWins');
        const sWinsLbl = document.getElementById('arStatWinsLbl');
        const pickBtnLbl = document.getElementById('arPickerBtnLabel');
        const oppName = arenaState.bot ? arenaState.bot.name : '';

        if (card) {
          card.classList.toggle('defeat', !win);
          applyArenaElementCssVars(card, finishedArenaElem);
        }
        if (arenaTag) {
          arenaTag.textContent = '';
          arenaTag.hidden = true;
        }
        if (crestImg) {
          crestImg.src = win ? './assets/game/arena/victory_crown.webp?v=3' : './assets/game/arena/defeat_shield.webp?v=2';
        }
        if (title) title.textContent = win ? tacT.victoryTitle : tacT.defeatTitle;
        if (sub) sub.textContent = win ? tacT.victorySub(oppName) : tacT.defeatSub(oppName);
        if (mvp && mvpImg && mvpName && mvpStat) {
          mvpImg.src = mvp.art;
          const dispName = String(arenaUnitDisplayName(mvp.id) || '').toLocaleUpperCase('en-US');
          mvpName.textContent = dispName;
          const nameLen = dispName.length;
          mvpName.style.fontSize = nameLen >= 20 ? '13px' : (nameLen >= 16 ? '14.5px' : (nameLen >= 12 ? '16.5px' : (nameLen >= 9 ? '18px' : '20px')));
          const swSvg = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>`;
          const healSvg = `<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/></svg>`;
          mvpStat.innerHTML = `<span class="ar-ms-item">${swSvg}<span>${tacT.mvpDmg}: <strong>${fmtNum(mvp.dmgDone)}</strong></span></span><span class="ar-ms-dot" aria-hidden="true">•</span><span class="ar-ms-item">${healSvg}<span>${tacT.mvpHeal}: <strong>${fmtNum(mvp.healDone)}</strong></span></span>`;
        }
        if (sGold) sGold.textContent = `+${goldReward}G`;
        if (sGoldLbl) sGoldLbl.textContent = win ? tacT.statReward : tacT.statConsolation;
        if (sPoints) sPoints.textContent = win ? `+${pointsReward}P` : '0P';
        if (sPointsLbl) sPointsLbl.textContent = tacT.statPoints;
        if (sTime) sTime.textContent = `${durSec}s`;
        if (sTimeLbl) sTimeLbl.textContent = tacT.statTime;
        if (sWins) sWins.textContent = String((state.stats && state.stats.arenaWins) || 0);
        if (sWinsLbl) sWinsLbl.textContent = tacT.statWins;
        if (pickBtnLbl) pickBtnLbl.textContent = tacT.chooseRivalBtn;
        const rankLine = document.getElementById('arRankLine');
        if (rankLine) {
          rankLine.hidden = true;
          rankLine.textContent = '';
          const authApi = window.DragonsAuth;
          if (authApi && authApi.getUser && authApi.getUser()) {
            const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
            if (typeof authApi.recordWeeklyArenaResult === 'function') {
              authApi.recordWeeklyArenaResult(win, heroId, pointsReward).catch(() => {});
            }
            if (typeof authApi.submitLeaderboardValidated === 'function') {
              authApi.submitLeaderboardValidated(
                'arena_score',
                Math.max(0, Math.floor(Number(state.arenaPoints) || 0)),
                heroId,
                Math.max(0, Math.floor(Number(state.arenaMatchesToday) || 0))
              ).catch(() => {});
            }
          }
        }
        if (modal) modal.classList.add('active');
      }

      const AI_TACTICS_DAILY_LIMIT = 10;
      const arenaAiUsedBotIds = new Set();
      let arenaAiActiveBot = null;
      let arenaAdInProgress = false;

      const TACTICS_I18N = {
        tr: {
          btn: 'AI Taktik Analizi',
          btnUsed: 'Analiz Kullanıldı',
          btnLimit: 'Günlük Limit Doldu',
          modalTitle: 'AI Taktik Analizi',
          adBadge: 'ÖDÜLLÜ REKLAM',
          adSub: 'Tavsiyeyi açmak için reklam tamamlanıyor...',
          adCancel: 'İptal Et',
          adAborted: 'Reklam tamamlanmadığı için taktik analizi açılmadı.',
          limitReached: 'Günlük 10/10 AI taktik analiz limitine ulaştın.',
          loading: 'Ejderha sinerjileri ve statlar analiz ediliyor...',
          errGeneric: 'Taktik analizi alınamadı. Lütfen daha sonra tekrar dene.',
          close: 'Kapat',
          fight: 'SAVAŞ',
          aiShort: 'AI Taktik',
          arenaTitle: '4v4 EJDERHA ARENASI',
          mySquad: 'TAKIMIM',
          editSquad: 'DÜZENLE',
          rivals: 'RAKİPLER',
          refreshRivals: 'RAKİPLERİ YENİLE',
          myPoints: 'PUANIM',
          rewardLabel: 'Ödül',
          lockTitle: 'ARENA KİLİTLİ',
          lockDesc: (lv) => `Arenayı aktif etmek için karakterin ve tüm ejderhaların en az <strong>Lv.${lv}</strong> olması gerekir.`,
          lockedWord: 'Kilitli',
          lockGoBtn: 'EJDERHALARA GİT',
          lockToastSub: (lv) => `Karakter ve tüm ejderhalar en az Lv.${lv} olmalı!`,
          noTicketsTitle: 'Bilet Yetersiz',
          noTicketsSub: 'Üstteki Arena Bileti kartından reklam ile +1 bilet alabilirsin!',
          duelStarted: (name) => `${name} ile 4v4 düello başladı!`,
          victoryTitle: 'ZAFER!',
          defeatTitle: 'YENİLGİ!',
          victorySub: (name) => `${name} mağlup edildi!`,
          defeatSub: (name) => `${name} karşısında düşüldü!`,
          mvpDmg: 'Hasar',
          mvpHeal: 'Şifa',
          statReward: 'ÖDÜL',
          statConsolation: 'TESELLİ',
          statPoints: 'PUAN',
          statTime: 'SÜRE',
          statWins: 'ZAFER',
          chooseRivalBtn: 'RAKİP SEÇ',
          wonBadge: 'ZAFER',
          lostBadge: 'MAĞLUP',
          alreadyFoughtTitle: 'Bu rakiple savaşıldı',
          alreadyFoughtSub: 'Tekrar savaşmak için rakipleri yenile.',
          refreshAdTitle: 'Geri Sayımı 1 Saat Hızlandır',
          refreshAdSub: 'Reklam tamamlanınca yenileme süresi 1 saat kısalır.',
          refreshAdReduced: 'Yenileme süresi -1 saat kısaldı!',
          refreshAdReady: 'Rakipleri Yenile aktif!',
          arenaNames: {
            fire_dragon: 'Ateş Arenası',
            water_dragon: 'Su Arenası',
            earth_dragon: 'Toprak Arenası',
            lightning_dragon: 'Yıldırım Arenası',
            air_dragon: 'Hava Arenası',
          },
          arenaShortNames: {
            fire_dragon: 'Ateş',
            water_dragon: 'Su',
            earth_dragon: 'Toprak',
            lightning_dragon: 'Yıldırım',
            air_dragon: 'Hava',
          },
        },
        en: {
          btn: 'AI Tactical Analysis',
          btnUsed: 'Analysis Used',
          btnLimit: 'Daily Limit Reached',
          modalTitle: 'AI Tactical Analysis',
          adBadge: 'REWARDED AD',
          adSub: 'Completing short ad to unlock advice...',
          adCancel: 'Cancel',
          adAborted: 'Ad was not completed — tactical analysis cancelled.',
          limitReached: 'Daily 10/10 AI analysis limit reached.',
          loading: 'Analyzing dragon synergies and stats...',
          errGeneric: 'Could not load tactical analysis. Please try again later.',
          close: 'Close',
          fight: 'FIGHT',
          aiShort: 'AI Tactics',
          arenaTitle: '4v4 DRAGON ARENA',
          mySquad: 'MY SQUAD',
          editSquad: 'EDIT',
          rivals: 'RIVALS',
          refreshRivals: 'REFRESH RIVALS',
          myPoints: 'POINTS',
          rewardLabel: 'Reward',
          lockTitle: 'ARENA LOCKED',
          lockDesc: (lv) => `Your hero and all dragons must be at least <strong>Lv.${lv}</strong> to unlock the Arena.`,
          lockedWord: 'Locked',
          lockGoBtn: 'GO TO DRAGONS',
          lockToastSub: (lv) => `Hero and all dragons must be at least Lv.${lv}!`,
          noTicketsTitle: 'Not Enough Tickets',
          noTicketsSub: 'Watch an ad in the Arena Ticket banner above to claim +1 ticket!',
          duelStarted: (name) => `4v4 duel vs ${name} started!`,
          victoryTitle: 'VICTORY!',
          defeatTitle: 'DEFEAT!',
          victorySub: (name) => `${name} defeated!`,
          defeatSub: (name) => `Fell to ${name}!`,
          mvpDmg: 'Damage',
          mvpHeal: 'Heal',
          statReward: 'REWARD',
          statConsolation: 'CONSOLATION',
          statPoints: 'POINTS',
          statTime: 'TIME',
          statWins: 'WINS',
          chooseRivalBtn: 'CHOOSE RIVAL',
          wonBadge: 'VICTORY',
          lostBadge: 'DEFEAT',
          alreadyFoughtTitle: 'Already fought',
          alreadyFoughtSub: 'Refresh rivals to challenge new opponents.',
          refreshAdTitle: 'Speed Up Refresh by 1h',
          refreshAdSub: 'Completing the ad cuts 1 hour from the refresh timer.',
          refreshAdReduced: 'Refresh cooldown -1 hour!',
          refreshAdReady: 'Refresh Rivals is ready!',
          arenaNames: {
            fire_dragon: 'Fire Arena',
            water_dragon: 'Water Arena',
            earth_dragon: 'Earth Arena',
            lightning_dragon: 'Lightning Arena',
            air_dragon: 'Air Arena',
          },
          arenaShortNames: {
            fire_dragon: 'Fire',
            water_dragon: 'Water',
            earth_dragon: 'Earth',
            lightning_dragon: 'Lightning',
            air_dragon: 'Air',
          },
        },
        de: {
          btn: 'KI-Taktikanalyse',
          btnUsed: 'Verwendet',
          btnLimit: 'Tageslimit erreicht',
          modalTitle: 'KI-Taktikanalyse',
          adBadge: 'WERBUNG',
          adSub: 'Kurze Werbung läuft zur Freischaltung...',
          adCancel: 'Abbrechen',
          adAborted: 'Werbung abgebrochen — keine Analyse freigeschaltet.',
          limitReached: 'Tageslimit (10/10) für KI-Analysen erreicht.',
          loading: 'Drachensynergien und Werte werden analysiert...',
          errGeneric: 'Taktikanalyse konnte nicht geladen werden.',
          close: 'Schließen',
          fight: 'KAMPF',
          aiShort: 'KI-Taktik',
          arenaTitle: '4v4 DRACHEN-ARENA',
          mySquad: 'MEIN TEAM',
          editSquad: 'ÄNDERN',
          rivals: 'GEGNER',
          refreshRivals: 'GEGNER NEU',
          myPoints: 'PUNKTE',
          rewardLabel: 'Belohnung',
          lockTitle: 'ARENA GESPERRT',
          lockDesc: (lv) => `Dein Held und alle Drachen müssen mindestens <strong>Lv.${lv}</strong> sein, um die Arena freizuschalten.`,
          lockedWord: 'Gesperrt',
          lockGoBtn: 'ZU DEN DRACHEN',
          lockToastSub: (lv) => `Held und alle Drachen müssen mindestens Lv.${lv} sein!`,
          noTicketsTitle: 'Zu wenig Tickets',
          noTicketsSub: 'Sieh oben im Ticket-Banner ein Video für +1 Arena-Ticket!',
          duelStarted: (name) => `4v4-Duell gegen ${name} gestartet!`,
          victoryTitle: 'SIEG!',
          defeatTitle: 'NIEDERLAGE!',
          victorySub: (name) => `${name} besiegt!`,
          defeatSub: (name) => `Gegen ${name} gefallen!`,
          mvpDmg: 'Schaden',
          mvpHeal: 'Heilung',
          statReward: 'LOHN',
          statConsolation: 'TROST',
          statPoints: 'PUNKTE',
          statTime: 'ZEIT',
          statWins: 'SIEGE',
          chooseRivalBtn: 'GEGNER WÄHLEN',
          wonBadge: 'SIEG',
          lostBadge: 'NIEDERLAGE',
          alreadyFoughtTitle: 'Bereits gekämpft',
          alreadyFoughtSub: 'Aktualisiere die Gegner für neue Duelle.',
          refreshAdTitle: 'Timer um 1 Std. verkürzen',
          refreshAdSub: 'Die Werbung verkürzt die Wartezeit um 1 Stunde.',
          refreshAdReduced: 'Wartezeit -1 Stunde!',
          refreshAdReady: 'Gegner aktualisieren bereit!',
          arenaNames: {
            fire_dragon: 'Feuer-Arena',
            water_dragon: 'Wasser-Arena',
            earth_dragon: 'Erd-Arena',
            lightning_dragon: 'Blitz-Arena',
            air_dragon: 'Luft-Arena',
          },
          arenaShortNames: {
            fire_dragon: 'Feuer',
            water_dragon: 'Wasser',
            earth_dragon: 'Erde',
            lightning_dragon: 'Blitz',
            air_dragon: 'Luft',
          },
        },
        fr: {
          btn: 'Analyse IA',
          btnUsed: 'Utilisée',
          btnLimit: 'Limite atteinte',
          modalTitle: 'Analyse Tactique IA',
          adBadge: 'PUB RÉCOMPENSÉE',
          adSub: 'Lecture de la courte pub pour débloquer...',
          adCancel: 'Annuler',
          adAborted: 'Publicité interrompue — analyse annulée.',
          limitReached: 'Limite quotidienne d’analyse IA (10/10) atteinte.',
          loading: 'Analyse des synergies et statistiques...',
          errGeneric: 'Impossible de charger l\'analyse tactique.',
          close: 'Fermer',
          fight: 'COMBAT',
          aiShort: 'Tactique IA',
          arenaTitle: 'ARÈNE DES DRAGONS 4v4',
          mySquad: 'MON ÉQUIPE',
          editSquad: 'MODIFIER',
          rivals: 'RIVAUX',
          refreshRivals: 'ACTUALISER',
          myPoints: 'SCORE',
          rewardLabel: 'Récompense',
          lockTitle: 'ARÈNE VERROUILLÉE',
          lockDesc: (lv) => `Ton héros et tous les dragons doivent atteindre au moins <strong>Niv.${lv}</strong> pour débloquer l’Arène.`,
          lockedWord: 'Verrouillé',
          lockGoBtn: 'VOIR LES DRAGONS',
          lockToastSub: (lv) => `Le héros et tous les dragons doivent être au moins Niv.${lv} !`,
          noTicketsTitle: 'Tickets insuffisants',
          noTicketsSub: 'Regarde une pub dans la bannière ci-dessus pour +1 ticket !',
          duelStarted: (name) => `Duel 4v4 contre ${name} lancé !`,
          victoryTitle: 'VICTOIRE !',
          defeatTitle: 'DÉFAITE !',
          victorySub: (name) => `${name} vaincu !`,
          defeatSub: (name) => `Vaincu par ${name} !`,
          mvpDmg: 'Dégâts',
          mvpHeal: 'Soin',
          statReward: 'PRIME',
          statConsolation: 'CONSOL.',
          statPoints: 'POINTS',
          statTime: 'TEMPS',
          statWins: 'VICTOIRES',
          chooseRivalBtn: 'CHOISIR RIVAL',
          wonBadge: 'VICTOIRE',
          lostBadge: 'DÉFAITE',
          alreadyFoughtTitle: 'Déjà affronté',
          alreadyFoughtSub: 'Actualisez les rivaux pour de nouveaux défis.',
          refreshAdTitle: 'Avancer de 1h',
          refreshAdSub: 'La pub réduit le temps d’attente d’une heure.',
          refreshAdReduced: 'Temps d’attente -1 heure !',
          refreshAdReady: 'Actualisation prête !',
          arenaNames: {
            fire_dragon: 'Arène de Feu',
            water_dragon: 'Arène d’Eau',
            earth_dragon: 'Arène de Terre',
            lightning_dragon: 'Arène de Foudre',
            air_dragon: 'Arène d’Air',
          },
          arenaShortNames: {
            fire_dragon: 'Feu',
            water_dragon: 'Eau',
            earth_dragon: 'Terre',
            lightning_dragon: 'Foudre',
            air_dragon: 'Air',
          },
        },
      };

      const DRAGON_ELEMENT_KEY = {
        water_dragon: 'Water',
        earth_dragon: 'Earth',
        fire_dragon: 'Fire',
        lightning_dragon: 'Lightning',
        air_dragon: 'Air',
      };

      function getTacticsLocale() {
        const raw = (state && state.lang ? state.lang : (navigator.language || 'en')).toLowerCase().slice(0, 2);
        return TACTICS_I18N[raw] ? { code: raw, t: TACTICS_I18N[raw] } : { code: 'en', t: TACTICS_I18N.en };
      }

      /**
       * Standalone rewarded ad trigger (currently 2s simulation).
       * Replace the internals with Android AdMob rewarded ad callback later;
       * resolves true ONLY if the ad completes uninterrupted.
       */
      async function triggerRewardedAd(opts) {
        if (state && state.noAdsPurchased) return true;
        if (arenaAdInProgress) return false;
        arenaAdInProgress = true;
        const admob = window.dragonsAdMob;
        if (admob && typeof admob.isNative === 'function' && admob.isNative()) {
          try {
            const res = await admob.showRewarded((opts && opts.placement) || 'arena');
            if (res && res.handled) {
              arenaAdInProgress = false;
              if (!res.rewarded && typeof showToast === 'function') {
                const msg = res.error === 'not_loaded'
                  ? 'Reklam şu an hazır değil, birazdan tekrar dene.'
                  : 'Ödül için reklamı sonuna kadar izlemelisin.';
                showToast('REKLAM', msg);
              }
              return Boolean(res.rewarded);
            }
          } catch {
            arenaAdInProgress = false;
            return false;
          }
        }
        const { t } = getTacticsLocale();
        const overlay = document.getElementById('rewardedAdOverlay');
        const badgeEl = document.getElementById('radBadgeText');
        const titleEl = document.getElementById('radTitleText');
        const subEl = document.getElementById('radSubText');
        const barEl = document.getElementById('radBarFill');
        const countEl = document.getElementById('radCountText');
        const cancelBtn = document.getElementById('radCancelBtn');

        if (!overlay || !barEl || !countEl || !cancelBtn) {
          arenaAdInProgress = false;
          return Promise.resolve(false);
        }

        if (badgeEl) badgeEl.textContent = (opts && opts.badge) ? opts.badge : t.adBadge;
        if (titleEl) titleEl.textContent = (opts && opts.title) ? opts.title : t.modalTitle;
        if (subEl) subEl.textContent = (opts && opts.sub) ? opts.sub : t.adSub;
        cancelBtn.textContent = t.adCancel;
        barEl.style.width = '0%';
        countEl.textContent = '2s';
        overlay.classList.add('active');

        const DURATION_MS = 2000;
        const startTs = performance.now();

        return new Promise((resolve) => {
          let settled = false;
          let rafId = 0;
          let timerId = 0;

          const cleanup = () => {
            if (rafId) cancelAnimationFrame(rafId);
            if (timerId) clearTimeout(timerId);
            cancelBtn.removeEventListener('click', onCancel);
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('pagehide', onPageHide);
            overlay.classList.remove('active');
            arenaAdInProgress = false;
          };

          const finish = (completed) => {
            if (settled) return;
            settled = true;
            cleanup();
            resolve(completed);
          };

          const onCancel = () => finish(false);
          const onVisibility = () => {
            if (document.hidden) finish(false);
          };
          const onPageHide = () => finish(false);

          cancelBtn.addEventListener('click', onCancel);
          document.addEventListener('visibilitychange', onVisibility);
          window.addEventListener('pagehide', onPageHide);

          const tick = () => {
            if (settled) return;
            const elapsed = performance.now() - startTs;
            const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
            barEl.style.width = `${pct.toFixed(1)}%`;
            const leftSec = Math.max(0, Math.ceil((DURATION_MS - elapsed) / 1000));
            countEl.textContent = `${leftSec}s`;
            if (elapsed < DURATION_MS) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
          timerId = setTimeout(() => {
            if (document.hidden) {
              finish(false);
            } else {
              barEl.style.width = '100%';
              countEl.textContent = '0s';
              finish(true);
            }
          }, DURATION_MS);
        });
      }

      function buildTacticalMatchupPayload(bot) {
        ensureValidTeam();
        const ref = arenaGetBotLevelRef();
        const pHeroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const pTeam = state.pvpTeam.slice(0, 3);
        const pHStats = computeHeroStatsWithSynergy(pHeroId, state.heroLevel, state.heroAlloc, pTeam);
        const { hLv: botHLv, dLvs: botDLvs } = arenaGetBotLevels(bot);
        const bHStats = computeHeroStatsWithSynergy(
          bot.hero,
          botHLv,
          arenaAllocForBotUnit(bot.hero, botHLv, bot),
          bot.team
        );
        const { code } = getTacticsLocale();
        const tDragonNames = (tr() && tr().dragonNames) || {};

        return {
          language: code,
          enemyName: bot.name,
          playerHero: {
            id: pHeroId,
            level: state.heroLevel,
            hp: pHStats.hp,
            atk: pHStats.atk,
            def: pHStats.def,
            spd: pHStats.spd,
            synergyActive: Boolean(pHStats.synergyActive),
          },
          playerDragons: pTeam.map((pid) => {
            const rec = getDragonRecord(pid);
            const s = computeDragonStats(pid, rec.level, rec.alloc);
            return {
              id: pid,
              name: tDragonNames[pid] || pid,
              element: DRAGON_ELEMENT_KEY[pid] || 'Unknown',
              level: rec.level,
              hp: s.hp,
              atk: s.atk,
              def: s.def,
              spd: s.spd,
            };
          }),
          enemyHero: {
            id: bot.hero === 'ban' ? 'ban' : 'helaine',
            level: botHLv,
            hp: Math.round(bHStats.hp * bot.scale),
            atk: Math.round(bHStats.atk * bot.scale),
            def: Math.round(bHStats.def * bot.scale),
            spd: Math.round(bHStats.spd * bot.scale),
            synergyActive: Boolean(bHStats.synergyActive),
          },
          enemyDragons: bot.team.slice(0, 3).map((pid, idx) => {
            const dLv = botDLvs[idx] || 1;
            const s = computeDragonStats(pid, dLv, arenaAllocForBotUnit(pid, dLv, bot));
            return {
              id: pid,
              name: tDragonNames[pid] || pid,
              element: DRAGON_ELEMENT_KEY[pid] || 'Unknown',
              level: dLv,
              hp: Math.round(s.hp * bot.scale),
              atk: Math.round(s.atk * bot.scale),
              def: Math.round(s.def * bot.scale),
              spd: Math.round(s.spd * bot.scale),
            };
          }),
        };
      }

      function closeAiTacticsModal() {
        document.getElementById('aiTacticsModal')?.classList.remove('active');
        arenaAiActiveBot = null;
      }

      function openAiTacticsModal(bot, stateKind, message) {
        const { t } = getTacticsLocale();
        const modal = document.getElementById('aiTacticsModal');
        const titleEl = document.getElementById('aiTacticsTitle');
        const vsEl = document.getElementById('aiTacticsVs');
        const bodyEl = document.getElementById('aiTacticsBody');
        const closeBtn = document.getElementById('aiTacticsCloseBtn');
        const fightBtn = document.getElementById('aiTacticsFightBtn');
        if (!modal || !bodyEl) return;

        const ref = arenaGetBotLevelRef();
        arenaAiActiveBot = bot;
        if (titleEl) titleEl.textContent = t.modalTitle;
        if (vsEl) vsEl.textContent = `vs ${bot.name} • LV.${ref.hLv}`;
        if (closeBtn) closeBtn.textContent = t.close;
        if (fightBtn) fightBtn.textContent = t.fight;
        bodyEl.className = `ait-body${stateKind === 'loading' ? ' loading' : (stateKind === 'error' ? ' error' : '')}`;
        bodyEl.textContent = message;
        modal.classList.add('active');
      }

      async function requestAiTacticalAnalysis(bot) {
        ensureDailyMeta();
        if (!bot || arenaAiUsedBotIds.has(bot.id) || arenaAdInProgress) return;
        const { t } = getTacticsLocale();
        const usedToday = Math.max(0, Number(state.aiTacticsUsedToday) || 0);
        if (usedToday >= AI_TACTICS_DAILY_LIMIT) {
          showToast(t.modalTitle, t.limitReached);
          return;
        }

        // Strictly gate advice behind full completion of the rewarded ad
        const adCompleted = await triggerRewardedAd();
        if (!adCompleted) {
          showToast(t.modalTitle, t.adAborted);
          return;
        }

        // Count toward daily 10/10 AI cap & lock this matchup until next Arena visit
        state.aiTacticsUsedToday = Math.min(AI_TACTICS_DAILY_LIMIT, usedToday + 1);
        saveProgress();
        arenaAiUsedBotIds.add(bot.id);
        renderArenaPicker();
        openAiTacticsModal(bot, 'loading', t.loading);

        try {
          const payload = buildTacticalMatchupPayload(bot);
          const resp = await fetch('/api/tactical-analysis', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.analysis) {
            openAiTacticsModal(bot, 'error', data.error || t.errGeneric);
            return;
          }
          openAiTacticsModal(bot, 'ok', String(data.analysis));
        } catch (_) {
          openAiTacticsModal(bot, 'error', t.errGeneric);
        }
      }

      document.getElementById('aiTacticsXBtn')?.addEventListener('click', closeAiTacticsModal);
      document.getElementById('aiTacticsCloseBtn')?.addEventListener('click', closeAiTacticsModal);
      document.getElementById('aiTacticsFightBtn')?.addEventListener('click', () => {
        const target = arenaAiActiveBot;
        closeAiTacticsModal();
        if (target) startArenaBattle(target);
      });

      function buildArenaVsEmblemSvg() {
        return `
          <svg class="avb-vs-svg" viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="vsSilvBright" x1="20" y1="28" x2="148" y2="146" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="32%" stop-color="#d9eef9"/>
                <stop offset="68%" stop-color="#8eb2c7"/>
                <stop offset="100%" stop-color="#4e6f84"/>
              </linearGradient>
              <linearGradient id="vsSilvMid" x1="18" y1="40" x2="112" y2="148" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#edf9ff"/>
                <stop offset="48%" stop-color="#9cc0d4"/>
                <stop offset="100%" stop-color="#45657a"/>
              </linearGradient>
              <linearGradient id="vsSilvDark" x1="40" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#7fa1b5"/>
                <stop offset="55%" stop-color="#466375"/>
                <stop offset="100%" stop-color="#1e313e"/>
              </linearGradient>
              <linearGradient id="vsGoldBright" x1="88" y1="48" x2="198" y2="168" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff8c4"/>
                <stop offset="28%" stop-color="#ffd966"/>
                <stop offset="65%" stop-color="#df9a1f"/>
                <stop offset="100%" stop-color="#9b5f08"/>
              </linearGradient>
              <linearGradient id="vsGoldMid" x1="115" y1="52" x2="180" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffed99"/>
                <stop offset="50%" stop-color="#e3a62e"/>
                <stop offset="100%" stop-color="#8a5205"/>
              </linearGradient>
              <linearGradient id="vsGoldDark" x1="72" y1="88" x2="188" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#c9891b"/>
                <stop offset="55%" stop-color="#7e4a07"/>
                <stop offset="100%" stop-color="#3c2002"/>
              </linearGradient>
            </defs>

            <!-- Sculpted 3D Metallic Silver V with sweeping top-right blade -->
            <g class="avb-vs-v">
              <!-- Outer dark steel shell -->
              <path d="M18 52 L68 52 L57 67 L73 108 L99 58 L148 16 L120 63 L80 144 L63 144 L36 74 L22 57 Z" fill="#172a36" stroke="#0d1921" stroke-width="2.4" stroke-linejoin="round"/>
              <!-- Left serif top bright bevel -->
              <polygon points="22,55 64,55 54,67 34,64" fill="url(#vsSilvBright)"/>
              <!-- Left serif underside shadow -->
              <polygon points="34,64 54,67 42,76 26,59" fill="url(#vsSilvDark)"/>
              <!-- Left stem outer bright chrome facet -->
              <polygon points="54,67 42,76 66,141 72,118" fill="url(#vsSilvMid)"/>
              <!-- Left stem inner dark steel facet -->
              <polygon points="54,67 72,118 73,108 64,55" fill="url(#vsSilvDark)"/>
              <!-- V vertex & inner shaded face -->
              <polygon points="73,108 72,118 66,141 79,141 117,62 98,64" fill="url(#vsSilvDark)"/>
              <!-- Right sweeping blade upper razor facet -->
              <polygon points="73,108 99,60 145,19 109,62 79,134" fill="url(#vsSilvBright)"/>
              <!-- Right sweeping blade lower steel facet -->
              <polygon points="109,62 145,19 117,62 79,141 79,134" fill="url(#vsSilvMid)"/>
              <!-- Crisp ridge specular highlights -->
              <path d="M54 67 L72 118 L109 62 L145 19" stroke="#ffffff" stroke-opacity="0.88" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
              <path d="M22 55 L64 55" stroke="#ffffff" stroke-opacity="0.82" stroke-width="1.2" stroke-linecap="round"/>
            </g>

            <!-- Sculpted 3D Metallic Gold S with sweeping bottom-left blade -->
            <g class="avb-vs-s">
              <!-- Outer dark bronze shell (separated cleanly along diagonal seam from V) -->
              <path d="M126 62 C131 52 144 48 164 48 L199 48 L178 76 L151 74 C139 74 134 78 135 83 C136 89 147 93 161 99 C179 106 186 117 180 132 C173 146 155 153 128 152 L106 150 L66 170 L98 112 L106 118 C113 126 123 129 135 129 C145 129 151 125 152 120 C153 114 145 110 131 104 C114 97 108 86 114 73 Z" fill="#3a1e02" stroke="#221001" stroke-width="2.4" stroke-linejoin="round"/>
              <!-- Top bar bright gold bevel -->
              <polygon points="132,52 194,51 177,63 139,63" fill="url(#vsGoldBright)"/>
              <!-- Top bar right fold shadow -->
              <polygon points="194,51 177,63 175,72 180,73" fill="url(#vsGoldDark)"/>
              <!-- Main S mid-gold body -->
              <path d="M139 63 C127 63 120 68 119 77 C118 87 129 93 147 100 C165 107 173 116 168 128 C163 139 148 145 127 145 L112 144 L108 129 L129 131 C146 131 156 126 157 118 C158 110 148 105 131 98 C114 91 109 82 114 71 C119 59 130 53 146 52 Z" fill="url(#vsGoldMid)"/>
              <!-- Lower curved bronze shadow bevel -->
              <path d="M150 96 C168 103 177 114 173 129 C169 142 153 149 127 149 L106 147 L69 167 L110 139 C119 142 129 143 140 142 C154 140 163 134 166 125 C168 115 160 107 144 101 Z" fill="url(#vsGoldDark)"/>
              <!-- Sweeping bottom-left blade upper bright edge -->
              <polygon points="99,115 104,129 93,142 69,167" fill="url(#vsGoldBright)"/>
              <!-- Sweeping bottom-left blade lower gold plane -->
              <polygon points="104,129 112,144 106,147 69,167 93,142" fill="url(#vsGoldMid)"/>
              <!-- Spine & blade razor specular highlights -->
              <path d="M142 62 C131 63 124 68 124 75 C124 83 135 89 151 95 C167 101 174 111 170 123 C167 131 160 137 149 140" stroke="#fff7bc" stroke-width="2" stroke-linecap="round" opacity="0.88"/>
              <path d="M99 115 L69 167" stroke="#fffacc" stroke-width="1.6" stroke-linecap="round" opacity="0.95"/>
              <path d="M132 52 L194 51" stroke="#fffacc" stroke-width="1.5" stroke-linecap="round" opacity="0.9"/>
            </g>
          </svg>
        `;
      }

      function renderArenaPicker() {
        ensureValidTeam();
        ensureDailyMeta();
        const t = tr();
        const { t: tacT } = getTacticsLocale();
        const apTitleEl = document.getElementById('apTitleText');
        if (apTitleEl) apTitleEl.textContent = tacT.arenaTitle;
        const apSquadEl = document.getElementById('apMySquadLabel');
        if (apSquadEl) apSquadEl.textContent = tacT.mySquad;
        const apEditSpan = document.querySelector('#apEditSquadBtn span');
        if (apEditSpan) apEditSpan.textContent = tacT.editSquad;
        const apRivalsEl = document.getElementById('apRivalsTitleText');
        if (apRivalsEl) apRivalsEl.textContent = tacT.rivals;

        const banner = document.getElementById('apTicketBanner');
        if (banner) {
          const dailyTickets = Math.max(PVP_DAILY_FREE_TICKETS, Math.min(PVP_TICKET_AD_MAX, Number(state.pvpDailyAllowance) || PVP_DAILY_FREE_TICKETS));
          const heldTickets = Number(state.pvpTickets) || 0;
          const adDisabled = dailyTickets >= PVP_TICKET_AD_MAX;
          let pipsHtml = '';
          for (let i = 0; i < PVP_TICKET_AD_MAX; i++) {
            const cls = i < dailyTickets ? (i >= PVP_DAILY_FREE_TICKETS ? 'bonus' : 'filled') : '';
            pipsHtml += `<span class="ticket-pip ${cls}"></span>`;
          }
          banner.innerHTML = `
            <div class="q-section q-section-arena">
              <div class="arena-vs-bg" aria-hidden="true">
                <img class="avb-banner-art" src="./assets/game/arena/arena_ticket_banner_bg.jpg" alt="" />
                <div class="avb-scrim"></div>
              </div>
              <div class="q-sec-head ap-tb-head">
                <span class="q-sec-title">${qfSvg('ticket', 16)} ${t.pvpTicketTitle}</span>
              </div>
              <div class="ticket-card ap-tb-body">
                <div class="ticket-info">
                  <div class="ticket-count-row">
                    <span class="ticket-big">${state.adminUnlocked ? '∞' : heldTickets}</span>
                    <span class="ticket-cap">/ ${PVP_TICKET_AD_MAX}</span>
                  </div>
                  <div class="ticket-sub">${(state && state.noAdsPurchased) ? (t.pvpTicketSubNoAds || t.pvpTicketSub) : t.pvpTicketSub}</div>
                </div>
              </div>
              <div class="ap-tb-foot">
                <div class="ticket-pips">${pipsHtml}</div>
                <div class="ap-tb-right">
                  <div class="ap-points-badge">${tacT.myPoints} : <strong>${fmtNum(Number(state.arenaPoints) || 0)}</strong></div>
                  <button id="apTicketAdBtn" class="ap-ticket-ad-btn" type="button" ${adDisabled ? 'disabled' : ''}>
                    <span class="tad-top">
                      ${(adDisabled || (state && state.noAdsPurchased)) ? '' : `<svg class="tad-play-ico" width="15" height="11" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.2 1H20.8C22.567 1 24 2.343 24 4V14C24 15.657 22.567 17 20.8 17H3.2C1.433 17 0 15.657 0 14V4C0 2.343 1.433 1 3.2 1ZM2.5 3V5.3H4.8V3H2.5ZM2.5 7.85V10.15H4.8V7.85H2.5ZM2.5 12.7V15H4.8V12.7H2.5ZM19.2 3V5.3H21.5V3H19.2ZM19.2 7.85V10.15H21.5V7.85H19.2ZM19.2 12.7V15H21.5V12.7H19.2ZM9.4 4.9L16.2 9L9.4 13.1V4.9Z"/></svg>`}
                      <span>${adDisabled ? t.pvpTicketMax : t.pvpTicketAdBtn}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          `;

          const adBtn = document.getElementById('apTicketAdBtn');
          if (adBtn && !adDisabled) {
            adBtn.addEventListener('click', async () => {
              const curDaily = Math.max(PVP_DAILY_FREE_TICKETS, Math.min(PVP_TICKET_AD_MAX, Number(state.pvpDailyAllowance) || PVP_DAILY_FREE_TICKETS));
              if (curDaily >= PVP_TICKET_AD_MAX) return;
              const { t: tacT } = getTacticsLocale();
              const ok = await triggerRewardedAd({
                badge: tacT.adBadge,
                title: t.pvpTicketAdBtn,
                sub: t.pvpTicketAdSub
              });
              if (!ok) return;
              state.pvpDailyAllowance = Math.min(PVP_TICKET_AD_MAX, (Number(state.pvpDailyAllowance) || PVP_DAILY_FREE_TICKETS) + 1);
              state.pvpTickets = Math.min(PVP_TICKET_BONUS_CAP, (Number(state.pvpTickets) || 0) + 1);
              saveProgress();
              arenaSfx('playCoin');
              showToast(t.pvpTicketAdded, `${state.pvpDailyAllowance} / ${PVP_TICKET_AD_MAX}`);
              renderArenaPicker();
            });
          }
        }

        const pHeroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const pTeam = state.pvpTeam.slice(0, 3);
        const myCp = computeSquadCp(pTeam);
        const thumbs = document.getElementById('apMySquadThumbs');
        if (thumbs) {
          const pHeroSkin = (typeof getEquippedCostumeId === 'function')
            ? getEquippedCostumeId(pHeroId)
            : (state.equippedHeroSkin || 'default');
          const heroCosCls = pHeroSkin !== 'default' ? ' is-costumed' : '';
          const heroThumb = `<div class="ap-sq-slot is-hero${heroCosCls}"><img src="${arenaUnitArt(pHeroId, state.heroLevel, true, pHeroSkin)}" alt="" loading="eager" decoding="async" /></div>`;
          const dragonThumbs = pTeam.map((pid) => `<div class="ap-sq-slot"><img src="${arenaUnitArt(pid, getDragonRecord(pid).level, false)}" alt="" loading="eager" decoding="async" /></div>`).join('');
          const emptyCount = Math.max(0, 3 - pTeam.length);
          const emptyThumbs = Array.from({ length: emptyCount }, () =>
            `<button class="ap-sq-slot is-empty" type="button" data-open-team-edit="1" aria-label="${tacT.editSquad}" title="${tacT.editSquad}">+</button>`
          ).join('');
          const thumbsKey = `${pHeroId}:${pHeroSkin}:${state.heroLevel}|${pTeam.map((pid) => `${pid}:${getDragonRecord(pid).level}`).join(',')}|e${emptyCount}|${state.lang || 'tr'}`;
          if (thumbs.dataset.renderKey !== thumbsKey) {
            thumbs.dataset.renderKey = thumbsKey;
            thumbs.innerHTML = heroThumb + dragonThumbs + emptyThumbs;
            arenaBindImgFallbacks(thumbs);
            thumbs.querySelectorAll('[data-open-team-edit]').forEach((btn) => {
              btn.addEventListener('click', () => {
                closeArenaOverlay();
                if (typeof openAlbumOverlay === 'function') {
                  openAlbumOverlay();
                  if (typeof setSanctumTab === 'function') setSanctumTab('team');
                }
              });
            });
          }
        }
        const myHeroLv = Math.max(1, Math.min(100, Number(state.heroLevel) || 1));
        const lvlEl = document.getElementById('apMySquadLvl');
        if (lvlEl) lvlEl.textContent = `Lv.${myHeroLv}`;
        const cpEl = document.getElementById('apMySquadCp');
        if (cpEl) cpEl.innerHTML = `CP <strong>${fmtNum(myCp)}</strong>`;

        const lockStatus = getArenaUnlockStatus();
        const lockEl = document.getElementById('apLockOverlay');
        if (lockEl) {
          if (!lockStatus.unlocked) {
            lockEl.hidden = false;
            lockEl.innerHTML = `
              <div class="ap-lock-card">
                <div class="ap-lock-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="11" width="16" height="10" rx="2.5" fill="rgba(247,197,72,0.2)" stroke="#f7c548" stroke-width="2"/>
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#ffe599" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="12" cy="16" r="1.4" fill="#ffe599"/>
                  </svg>
                </div>
                <div class="ap-lock-title">${tacT.lockTitle}</div>
                <div class="ap-lock-desc">${tacT.lockDesc(ARENA_UNLOCK_MIN_LEVEL)}</div>
                <div class="ap-lock-reqs">
                  ${lockStatus.reqs.map((r) => `
                    <div class="ap-lock-req ${r.ok ? 'ok' : 'need'}">
                      <span class="alr-name">${r.name}</span>
                      <span class="alr-lv">${r.unlocked ? `Lv.${r.level}/${ARENA_UNLOCK_MIN_LEVEL}` : tacT.lockedWord}</span>
                      <span class="alr-mark">${r.ok ? '✓' : '✕'}</span>
                    </div>
                  `).join('')}
                </div>
                <button id="apLockGoBtn" class="ap-lock-btn" type="button">${tacT.lockGoBtn}</button>
              </div>
            `;
            document.getElementById('apLockGoBtn')?.addEventListener('click', () => {
              closeArenaOverlay();
              if (typeof openAlbumOverlay === 'function') {
                openAlbumOverlay();
                if (typeof setSanctumTab === 'function') setSanctumTab('dragons');
              }
            });
          } else {
            lockEl.hidden = true;
            lockEl.innerHTML = '';
          }
        }

        const list = document.getElementById('apBotList');
        if (!list) return;
        const lineup = arenaGetCurrentLineup();
        const usedToday = Math.max(0, Number(state.aiTacticsUsedToday) || 0);
        const aiLeft = Math.max(0, AI_TACTICS_DAILY_LIMIT - usedToday);
        const aiCapReached = aiLeft <= 0;
        const swordSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19L19 5M19 5H14M19 5V10M19 19L5 5M5 5H10M5 5V10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const sparkSvg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3L14.6 9.4L21 12L14.6 14.6L12 21L9.4 14.6L3 12L9.4 9.4L12 3Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.25" stroke-linejoin="round"/></svg>`;

        const aiShortLabel = tacT.aiShort;

        const tierBgAssets = [
          './assets/game/bg/earth_bg.webp',
          './assets/game/bg/water_bg.webp',
          './assets/game/bg/fire_bg.webp',
          './assets/game/bg/lightning_bg_gold.webp'
        ];
        const fightFrameSvg = `<svg class="ap-fight-frame" viewBox="0 0 140 42" preserveAspectRatio="none" aria-hidden="true">
          <path d="M9 3 H131 Q131 9 137 9 V33 Q131 33 131 39 H9 Q9 33 3 33 V9 Q9 9 9 3 Z" fill="none" stroke="rgba(255,228,144,0.88)" stroke-width="1.6"/>
          <path d="M12 6 H128 Q128 11.5 134 11.5 V30.5 Q128 30.5 128 36 H12 Q12 30.5 6 30.5 V11.5 Q12 11.5 12 6 Z" fill="none" stroke="rgba(255,244,196,0.42)" stroke-width="0.9"/>
        </svg>`;
        const swordCrestSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19L19 5M19 5H14M19 5V10M19 19L5 5M5 5H10M5 5V10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const hasNoAds = Boolean(state && state.noAdsPurchased);
        const aiPlaySvg = hasNoAds
          ? ''
          : `<svg class="ai-ico" width="14" height="10.5" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.2 1H20.8C22.567 1 24 2.343 24 4V14C24 15.657 22.567 17 20.8 17H3.2C1.433 17 0 15.657 0 14V4C0 2.343 1.433 1 3.2 1ZM2.5 3V5.3H4.8V3H2.5ZM2.5 7.85V10.15H4.8V7.85H2.5ZM2.5 12.7V15H4.8V12.7H2.5ZM19.2 3V5.3H21.5V3H19.2ZM19.2 7.85V10.15H21.5V7.85H19.2ZM19.2 12.7V15H21.5V12.7H19.2ZM9.4 4.9L16.2 9L9.4 13.1V4.9Z"/></svg>`;

        const capStatus = getArenaDailyMatchesStatus();
        const renderKey = [
          lockStatus.unlocked ? 1 : 0,
          hasNoAds ? 1 : 0,
          aiLeft,
          capStatus.reached ? 1 : 0,
          myCp,
          state.lang || 'tr',
          ...lineup.map((bot) => {
            const { hLv, dLvs } = arenaGetBotLevels(bot);
            const bCp = arenaComputeBotCp(bot);
            const aiUsed = arenaAiUsedBotIds.has(bot.id) ? 1 : 0;
            const res = arenaGetBotResult(bot.id) || '';
            return `${bot.id}:${bot.heroSkin || 'default'}:${hLv}:${dLvs.join('-')}:${bCp}:${bot.goldWin}:${bot.pointsWin}:${aiUsed}:${res}`;
          })
        ].join('|');

        if (list.dataset.renderKey === renderKey && list.children.length === lineup.length) {
          return;
        }
        list.dataset.renderKey = renderKey;

        list.innerHTML = lineup.map((bot) => {
          const { hLv, dLvs } = arenaGetBotLevels(bot);
          const bCp = arenaComputeBotCp(bot);
          const aiUsed = arenaAiUsedBotIds.has(bot.id);
          const aiDisabled = aiUsed || aiCapReached || !lockStatus.unlocked;
          const result = arenaGetBotResult(bot.id);
          const isWon = result === 'win';
          const isLost = result === 'loss';
          const isFought = isWon || isLost;
          const stateCls = isWon ? ' is-fought is-won' : (isLost ? ' is-fought is-lost' : '');
          const cpRiskCls = bCp > myCp * 1.15 ? ' is-danger' : (bCp > myCp ? ' is-warn' : '');
          const bgSrc = tierBgAssets[bot.tier] || tierBgAssets[0];
          const bHeroSkin = bot.heroSkin || 'default';
          const botCosCls = bHeroSkin !== 'default' ? ' is-costumed' : '';
          const unitImgs = `<div class="ap-bot-unit hero${botCosCls}"><img src="${arenaUnitArt(bot.hero, hLv, true, bHeroSkin)}" alt="" loading="eager" decoding="async" /></div>` +
            bot.team.map((pid, idx) => `<div class="ap-bot-unit"><img src="${arenaUnitArt(pid, dLvs[idx] || 1, false)}" alt="" loading="eager" decoding="async" /></div>`).join('');
          const rewardHtml = isLost
            ? `<div class="ap-bot-reward is-hidden" aria-hidden="true"></div>`
            : `<div class="ap-bot-reward" aria-label="${tacT.rewardLabel}">
                <span class="ap-rew-gold">+${bot.goldWin} G</span>
                <span class="ap-rew-pts">+${bot.pointsWin} P</span>
              </div>`;
          const fightBtnHtml = capStatus.reached
            ? `<button class="ap-fight-btn is-cap-timer" type="button" disabled aria-disabled="true">
                <span class="btn-line">${ARENA_CLOCK_ICON_SVG}<span class="ap-cap-timer">${arenaFormatCountdown(capStatus.remainingMs)}</span></span>
              </button>`
            : `<button class="ap-fight-btn" type="button" data-arena-bot="${bot.id}" ${lockStatus.unlocked ? '' : 'disabled'}>
                <span class="ap-btn-fx" aria-hidden="true"><img src="${bgSrc}" alt="" decoding="async" /></span>
                ${fightFrameSvg}
                <span class="btn-line">${swordCrestSvg}<span>${tacT.fight}</span></span>
              </button>`;
          const actionsHtml = isFought
            ? `<div class="ap-card-actions is-result">
                <button class="ap-result-btn ${isWon ? 'is-win' : 'is-loss'}" type="button" disabled aria-disabled="true">
                  <span class="arb-inner">${isWon ? tacT.wonBadge : tacT.lostBadge}</span>
                </button>
              </div>`
            : `<div class="ap-card-actions">
                ${fightBtnHtml}
                <button class="ap-ai-btn" type="button" data-arena-ai="${bot.id}" title="${aiCapReached ? tacT.btnLimit : (aiUsed ? tacT.btnUsed : tacT.btn)}" ${aiDisabled ? 'disabled' : ''}>
                  ${aiPlaySvg}<span>${aiShortLabel}</span><span class="ai-sep" aria-hidden="true">|</span><span class="ai-quota">${aiLeft}/${AI_TACTICS_DAILY_LIMIT}</span>
                </button>
              </div>`;
          return `
            <div class="ap-bot-card tier-${bot.tier}${stateCls}">
              <div class="ap-card-fx" aria-hidden="true">
                <img class="ap-card-bg-img" src="${bgSrc}" alt="" decoding="async" />
                <div class="ap-card-aura"></div>
              </div>
              <div class="ap-bot-left">
                <div class="ap-bot-head">
                  <span class="ap-bot-name">${bot.name}</span>
                  <span class="ap-bot-lvl">Lv.${hLv}</span>
                  <span class="ap-bot-cp${cpRiskCls}">CP <strong>${fmtNum(bCp)}</strong></span>
                </div>
                <div class="ap-bot-units">${unitImgs}</div>
              </div>
              ${rewardHtml}
              ${actionsHtml}
            </div>
          `;
        }).join('');

        arenaBindImgFallbacks(list);
        // Auto-scale wide nicknames (e.g. "WWWWWWWWW") so full name fits beside Lv. and CP without clipping
        const fitArenaBotNames = () => {
          list.querySelectorAll('.ap-bot-head').forEach((head) => {
            const nameEl = head.querySelector('.ap-bot-name');
            if (!nameEl) return;
            nameEl.style.fontSize = '';
            const basePx = parseFloat(window.getComputedStyle(nameEl).fontSize) || 13;
            let cur = basePx;
            while (nameEl.scrollWidth > nameEl.clientWidth + 1 && cur > 8.5) {
              cur = Math.max(8.5, cur - 0.5);
              nameEl.style.fontSize = `${cur}px`;
            }
          });
        };
        requestAnimationFrame(fitArenaBotNames);

        list.querySelectorAll('[data-arena-bot]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const bid = btn.getAttribute('data-arena-bot');
            const bot = lineup.find((b) => b.id === bid);
            if (bot) {
              closeAiTacticsModal();
              startArenaBattle(bot);
            }
          });
        });

        list.querySelectorAll('[data-arena-ai]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const bid = btn.getAttribute('data-arena-ai');
            const bot = lineup.find((b) => b.id === bid);
            if (bot) requestAiTacticalAnalysis(bot);
          });
        });
      }

      function startArenaBattle(bot) {
        const { t: tacT } = getTacticsLocale();
        const unlock = getArenaUnlockStatus();
        if (!unlock.unlocked) {
          showToast(tacT.lockTitle, tacT.lockToastSub(ARENA_UNLOCK_MIN_LEVEL));
          return;
        }
        if (bot && arenaGetBotResult(bot.id)) {
          arenaSfx('playInvalid');
          showToast(tacT.alreadyFoughtTitle, tacT.alreadyFoughtSub);
          return;
        }
        const capStatus = getArenaDailyMatchesStatus();
        if (capStatus.reached) {
          arenaSfx('playInvalid');
          renderArenaPicker();
          return;
        }
        if (!state.adminUnlocked && (Number(state.pvpTickets) || 0) <= 0) {
          showToast(tacT.noTicketsTitle, tacT.noTicketsSub);
          return;
        }
        if (!state.adminUnlocked) {
          state.pvpTickets = Math.max(0, (Number(state.pvpTickets) || 0) - 1);
        }
        state.arenaMatchesDate = typeof getTodayKey === 'function' ? getTodayKey() : state.arenaMatchesDate;
        state.arenaMatchesToday = Math.min(capStatus.limit, (Number(state.arenaMatchesToday) || 0) + 1);
        const arenaElemId = ensureActiveArenaElement();
        saveProgress();

        if (!ARENA_SFX_MUTED) sound.unlock();
        arenaSfx('playPickup');
        arenaClearTimers();
        arenaVfx.stop();

        arenaState.bot = bot;
        arenaState.arenaElement = arenaElemId;
        arenaState.units = arenaBuildUnits(bot, arenaElemId);
        arenaState.actorUid = null;
        arenaState.selectedTargetUid = arenaState.units.find((u) => u.side === 'b')?.uid || null;
        arenaState.actions = 0;
        arenaState.round = 1;
        arenaState.auto = false;
        arenaState.busy = false;
        arenaState.waitingForPlayer = false;
        arenaState.startedAt = Date.now();
        arenaState.active = true;
        arenaState.potionCharges = 2;
        arenaState.potionCd = 0;
        arenaState.lastLog = tacT.duelStarted(bot.name);
        arenaVfx.start();
        arenaCameraReset();
        arenaHideSkillTooltip();
        arenaTryLockLandscape();

        document.getElementById('arenaResultModal')?.classList.remove('active');
        document.getElementById('arenaPickerView')?.classList.add('hidden');
        const bvEl = document.getElementById('arenaBattleView');
        if (bvEl) {
          bvEl.classList.add('active');
          applyArenaElementCssVars(bvEl, arenaElemId);
        }
        const eLbl = document.getElementById('abEnemyLabel');
        if (eLbl) eLbl.textContent = `vs ${bot.name}`;
        const abArenaBadge = document.getElementById('abArenaBadge');
        if (abArenaBadge) {
          abArenaBadge.textContent = (tacT.arenaNames && tacT.arenaNames[arenaElemId]) || '';
          abArenaBadge.hidden = !abArenaBadge.textContent;
        }
        arenaApplyStageBg(arenaElemId);

        renderArenaBattlefield(true);
        arenaPlayVsIntro(bot, () => {
          if (arenaState.active) arenaSchedule(arenaNextTurn, 220);
        });
      }

      const ARENA_REFRESH_DAILY_LIMIT = 3;
      const ARENA_REFRESH_COOLDOWN_MS = 2 * 60 * 60 * 1000;
      const ARENA_REFRESH_ICON_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const ARENA_CLOCK_ICON_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      let arenaRefreshTickerId = null;

      function arenaFormatCountdown(ms) {
        const totalSec = Math.max(0, Math.ceil(ms / 1000));
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }

      function getArenaRefreshStatus() {
        const prevDay = state.pvpTicketDate;
        if (typeof ensureDailyMeta === 'function') ensureDailyMeta();
        const dayRolled = Boolean(prevDay && prevDay !== state.pvpTicketDate);
        const now = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
        const used = Math.max(0, Math.min(ARENA_REFRESH_DAILY_LIMIT, Number(state.arenaRefreshUsedToday) || 0));
        if (used >= ARENA_REFRESH_DAILY_LIMIT) {
          const resetMs = typeof getNextDailyResetMs === 'function' ? getNextDailyResetMs(now) : (now + ARENA_REFRESH_COOLDOWN_MS);
          return { canRefresh: false, remainingMs: Math.max(0, resetMs - now), exhausted: true, used, dayRolled };
        }
        const nextAt = Math.max(0, Number(state.arenaRefreshNextAt) || 0);
        if (nextAt > now) {
          return { canRefresh: false, remainingMs: Math.max(0, nextAt - now), exhausted: false, used, dayRolled };
        }
        return { canRefresh: true, remainingMs: 0, exhausted: false, used, dayRolled };
      }

      function syncArenaRefreshBtn() {
        const btn = document.getElementById('apRefreshBtn');
        const adBtn = document.getElementById('apRefreshAdBtn');
        const group = document.getElementById('apRefreshGroup');
        if (!btn) return;
        const st = getArenaRefreshStatus();
        const capSt = getArenaDailyMatchesStatus();
        if (st.dayRolled || capSt.dayRolled) {
          renderArenaPicker();
          return;
        }
        const capTimers = document.querySelectorAll('.ap-cap-timer');
        if (capTimers.length > 0) {
          if (!capSt.reached) {
            renderArenaPicker();
            return;
          }
          const txt = arenaFormatCountdown(capSt.remainingMs);
          capTimers.forEach((node) => { node.textContent = txt; });
        }
        const showAdSpeedup = !st.canRefresh && !st.exhausted && st.remainingMs > 0;
        if (group) group.classList.toggle('has-ad', showAdSpeedup);
        if (adBtn) {
          adBtn.hidden = !showAdSpeedup;
          const { t: tacT } = getTacticsLocale();
          const hasNoAds = Boolean(state && state.noAdsPurchased);
          const modeKey = hasNoAds ? 'noads' : 'ad';
          if (adBtn.dataset.iconMode !== modeKey) {
            adBtn.dataset.iconMode = modeKey;
            adBtn.innerHTML = hasNoAds
              ? `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/><path d="M12 8v4l2.5 1.8"/></svg>`
              : `<svg viewBox="0 0 36 32" width="24" height="21" fill="none" aria-hidden="true"><rect x="2" y="4" width="26" height="20" rx="3" stroke="currentColor" stroke-width="2.3" fill="rgba(68,36,2,0.16)"/><line x1="7.5" y1="4.5" x2="7.5" y2="23.5" stroke="currentColor" stroke-width="1.6"/><line x1="22.5" y1="4.5" x2="22.5" y2="23.5" stroke="currentColor" stroke-width="1.6"/><line x1="2.5" y1="9.5" x2="7.5" y2="9.5" stroke="currentColor" stroke-width="1.6"/><line x1="2.5" y1="14" x2="7.5" y2="14" stroke="currentColor" stroke-width="1.6"/><line x1="2.5" y1="18.5" x2="7.5" y2="18.5" stroke="currentColor" stroke-width="1.6"/><line x1="22.5" y1="9.5" x2="27.5" y2="9.5" stroke="currentColor" stroke-width="1.6"/><line x1="22.5" y1="14" x2="27.5" y2="14" stroke="currentColor" stroke-width="1.6"/><line x1="22.5" y1="18.5" x2="27.5" y2="18.5" stroke="currentColor" stroke-width="1.6"/><path d="M12.5 9.8 L19.2 14 L12.5 18.2 Z" fill="currentColor"/><circle cx="26.5" cy="22.5" r="7.2" fill="#d99a1e" stroke="#4f2903" stroke-width="1.6"/><path d="M23.5 21.8 a3.4 3.4 0 0 1 5.6 -1.1 M29.5 23.2 a3.4 3.4 0 0 1 -5.6 1.1" stroke="#fff7d4" stroke-width="1.9" stroke-linecap="round"/><path d="M29.4 18.6 v2.5 h-2.5 M23.6 26.4 v-2.5 h2.5" stroke="#fff7d4" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
          }
          adBtn.setAttribute('aria-label', tacT.refreshAdTitle);
          adBtn.setAttribute('title', tacT.refreshAdTitle);
        }
        if (st.canRefresh) {
          const { t: tacT } = getTacticsLocale();
          btn.disabled = false;
          btn.classList.remove('is-timer');
          btn.innerHTML = `${ARENA_REFRESH_ICON_SVG}<span>${tacT.refreshRivals}</span>`;
        } else {
          btn.disabled = true;
          btn.classList.add('is-timer');
          btn.innerHTML = `${ARENA_CLOCK_ICON_SVG}<span class="ap-ref-timer">${arenaFormatCountdown(st.remainingMs)}</span>`;
        }
      }

      function stopArenaRefreshTicker() {
        if (arenaRefreshTickerId !== null) {
          clearInterval(arenaRefreshTickerId);
          arenaRefreshTickerId = null;
        }
      }

      function startArenaRefreshTicker() {
        stopArenaRefreshTicker();
        syncArenaRefreshBtn();
        arenaRefreshTickerId = setInterval(() => {
          const ov = document.getElementById('arenaOverlay');
          const pv = document.getElementById('arenaPickerView');
          if (!ov || !ov.classList.contains('active') || !pv || pv.classList.contains('hidden')) {
            stopArenaRefreshTicker();
            return;
          }
          syncArenaRefreshBtn();
        }, 1000);
      }

      function openArenaPicker() {
        const unlock = getArenaUnlockStatus();
        if (!unlock.unlocked) {
          const { t: tacT } = getTacticsLocale();
          if (!ARENA_SFX_MUTED) sound.unlock();
          arenaSfx('playInvalid');
          showToast(tacT.lockTitle, tacT.lockToastSub(ARENA_UNLOCK_MIN_LEVEL));
          return;
        }
        if (!ARENA_SFX_MUTED) sound.unlock();
        arenaSfx('playPickup');
        arenaClearTimers();
        arenaVfx.stop();
        arenaCameraReset();
        arenaHideSkillTooltip();
        closeAiTacticsModal();
        arenaAiUsedBotIds.clear();
        if (!arenaCurrentLineup || arenaCurrentLineup.length !== 4) arenaRefreshLineup();
        document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
        arenaState.active = false;
        arenaState.auto = false;
        arenaState.waitingForPlayer = false;
        document.getElementById('arenaResultModal')?.classList.remove('active');
        document.getElementById('arenaBattleView')?.classList.remove('active');
        document.getElementById('arenaPickerView')?.classList.remove('hidden');
        document.getElementById('arenaOverlay')?.classList.add('active');
        state.modal = 'ARENA';
        arenaPreloadAssets();
        if (typeof updateServerClockDOM === 'function') updateServerClockDOM();
        if (typeof syncServerClock === 'function') {
          const prevDay = state.pvpTicketDate;
          syncServerClock().then(() => {
            if (typeof ensureDailyMeta === 'function') ensureDailyMeta();
            if (state.modal === 'ARENA') {
              if (prevDay !== state.pvpTicketDate) {
                renderArenaPicker();
              }
              syncArenaRefreshBtn();
              if (typeof updateServerClockDOM === 'function') updateServerClockDOM();
            }
          });
        }
        renderArenaPicker();
        startArenaRefreshTicker();
      }

      function closeArenaOverlay() {
        stopArenaRefreshTicker();
        arenaClearTimers();
        arenaVfx.stop();
        arenaCameraReset();
        arenaHideSkillTooltip();
        closeAiTacticsModal();
        arenaAiUsedBotIds.clear();
        arenaUnlockOrientation();
        document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
        arenaState.active = false;
        arenaState.auto = false;
        arenaState.waitingForPlayer = false;
        document.getElementById('arenaResultModal')?.classList.remove('active');
        document.getElementById('arenaOverlay')?.classList.remove('active');
        if (state.modal === 'ARENA') {
          if (dom.questsOverlay && dom.questsOverlay.classList.contains('active')) state.modal = 'QUESTS';
          else if (dom.albumOverlay && dom.albumOverlay.classList.contains('active')) state.modal = 'ALBUM';
          else state.modal = 'NONE';
        }
        try {
          if (state.modal === 'QUESTS') renderQuestsOverlay();
          if (state.modal === 'ALBUM' && typeof renderTeamTab === 'function') renderTeamTab();
        } catch (_) {}
        arenaSfx('playPickup');
      }

      // Wire Arena static UI controls once (including Hold-to-Read Circular Skill Medallions!)
      (function bindArenaUI() {
        document.getElementById('apCloseBtn')?.addEventListener('click', closeArenaOverlay);
        document.getElementById('apRefreshBtn')?.addEventListener('click', () => {
          const st = getArenaRefreshStatus();
          if (!st.canRefresh) {
            syncArenaRefreshBtn();
            return;
          }
          const now = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
          const nextUsed = Math.min(ARENA_REFRESH_DAILY_LIMIT, st.used + 1);
          state.arenaRefreshDate = getTodayKey(now);
          state.arenaRefreshUsedToday = nextUsed;
          if (nextUsed >= ARENA_REFRESH_DAILY_LIMIT) {
            state.arenaRefreshNextAt = typeof getNextDailyResetMs === 'function' ? getNextDailyResetMs(now) : (now + ARENA_REFRESH_COOLDOWN_MS);
          } else {
            state.arenaRefreshNextAt = now + ARENA_REFRESH_COOLDOWN_MS;
          }
          saveProgress();
          arenaSfx('playPickup');
          arenaAiUsedBotIds.clear();
          arenaRefreshLineup();
          renderArenaPicker();
          syncArenaRefreshBtn();
        });
        document.getElementById('apRefreshAdBtn')?.addEventListener('click', async () => {
          const st = getArenaRefreshStatus();
          if (st.canRefresh || st.exhausted || st.remainingMs <= 0) {
            syncArenaRefreshBtn();
            return;
          }
          const { t: tacT } = getTacticsLocale();
          const ok = await triggerRewardedAd({
            badge: tacT.adBadge,
            title: tacT.refreshAdTitle,
            sub: tacT.refreshAdSub
          });
          if (!ok) return;
          const now = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
          const nextAt = Math.max(0, Number(state.arenaRefreshNextAt) || 0) - (60 * 60 * 1000);
          if (nextAt <= now) {
            state.arenaRefreshNextAt = 0;
            showToast(tacT.refreshRivals, tacT.refreshAdReady);
          } else {
            state.arenaRefreshNextAt = nextAt;
            showToast(tacT.refreshAdReduced, arenaFormatCountdown(nextAt - now));
          }
          saveProgress();
          arenaSfx('playCoin');
          syncArenaRefreshBtn();
        });
        document.getElementById('apEditSquadBtn')?.addEventListener('click', () => {
          closeArenaOverlay();
          if (typeof openAlbumOverlay === 'function') {
            openAlbumOverlay();
            if (typeof setSanctumTab === 'function') setSanctumTab('team');
          }
        });
        document.getElementById('arenaRotateHint')?.addEventListener('click', () => {
          arenaTryLockLandscape();
          showToast('Yatay Sinema Modu', 'En büyük ve gerçekçi arena görünümü için telefonu yan çevir!');
        });
        document.getElementById('abRetreatBtn')?.addEventListener('click', () => {
          arenaClearTimers();
          arenaVfx.stop();
          arenaCameraReset();
          arenaHideSkillTooltip();
          arenaUnlockOrientation();
          arenaRestorePickerBg();
          document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
          arenaState.active = false;
          arenaState.auto = false;
          document.getElementById('arenaBattleView')?.classList.remove('active');
          document.getElementById('arenaPickerView')?.classList.remove('hidden');
          renderArenaPicker();
        });
        document.getElementById('abArenaThemeBtn')?.addEventListener('click', () => {
          if (!state || !state.adminUnlocked) return;
          const cur = arenaState.bgPreviewKey || getValidArenaElement(arenaState.arenaElement) || 'fire_dragon';
          const idx = ARENA_STAGE_BG_ORDER.indexOf(cur);
          const next = ARENA_STAGE_BG_ORDER[(idx + 1) % ARENA_STAGE_BG_ORDER.length];
          arenaApplyStageBg(next);
          arenaSfx('playPickup');
        });
        document.getElementById('abSpeedBtn')?.addEventListener('click', () => {
          arenaState.speed = arenaState.speed > 1.0 ? 1.0 : 1.5;
          arenaSfx('playPickup');
          renderArenaBattlefield();
        });
        document.getElementById('abAutoBtn')?.addEventListener('click', () => {
          arenaState.auto = !arenaState.auto;
          arenaSfx('playPickup');
          renderArenaBattlefield();
          if (arenaState.auto && arenaState.waitingForPlayer && !arenaState.busy) {
            const actor = arenaState.units.find((u) => u.uid === arenaState.actorUid);
            if (actor) {
              const mv = actor.rage >= 100 ? 'ulti' : (actor.cd === 0 ? 'skill' : 'basic');
              arenaExecuteMove(actor, mv);
            }
          }
        });

        const wireOrb = (btnId, move, canCast) => {
          const btn = document.getElementById(btnId);
          if (!btn) return;
          let holdTimer = 0;
          let held = false;
          const endHold = (ev, fireClick) => {
            if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0; }
            arenaHideSkillTooltip();
            if (fireClick && !held) {
              const actor = arenaState.units.find((u) => u.uid === arenaState.actorUid);
              if (actor && actor.side === 'p' && arenaState.waitingForPlayer && !arenaState.busy && canCast(actor)) {
                arenaExecuteMove(actor, move);
              }
            }
            held = false;
          };
          btn.addEventListener('pointerdown', () => {
            held = false;
            if (holdTimer) clearTimeout(holdTimer);
            holdTimer = setTimeout(() => {
              held = true;
              arenaShowSkillTooltip(move);
            }, 200);
          });
          btn.addEventListener('pointerup', (ev) => endHold(ev, true));
          btn.addEventListener('pointercancel', (ev) => endHold(ev, false));
          btn.addEventListener('pointerleave', (ev) => endHold(ev, false));
          btn.addEventListener('mouseenter', () => { if (!('ontouchstart' in window)) arenaShowSkillTooltip(move); });
          btn.addEventListener('mouseleave', () => { if (!('ontouchstart' in window)) arenaHideSkillTooltip(); });
          btn.addEventListener('contextmenu', (ev) => ev.preventDefault());
        };
        wireOrb('abBtnBasic', 'basic', () => true);
        wireOrb('abBtnSkill', 'skill', (a) => a.cd === 0);
        wireOrb('abBtnUlti',  'ulti',  (a) => a.rage >= 100);

        const potionBtn = document.getElementById('abBtnPotion');
        if (potionBtn) {
          let pHoldTimer = 0;
          let pHeld = false;
          const endPotionHold = (fireClick) => {
            if (pHoldTimer) { clearTimeout(pHoldTimer); pHoldTimer = 0; }
            arenaHideSkillTooltip();
            if (fireClick && !pHeld) arenaUsePotion();
            pHeld = false;
          };
          potionBtn.addEventListener('pointerdown', () => {
            pHeld = false;
            if (pHoldTimer) clearTimeout(pHoldTimer);
            pHoldTimer = setTimeout(() => {
              pHeld = true;
              arenaShowSkillTooltip('potion');
            }, 200);
          });
          potionBtn.addEventListener('pointerup', () => endPotionHold(true));
          potionBtn.addEventListener('pointercancel', () => endPotionHold(false));
          potionBtn.addEventListener('pointerleave', () => endPotionHold(false));
          potionBtn.addEventListener('mouseenter', () => { if (!('ontouchstart' in window)) arenaShowSkillTooltip('potion'); });
          potionBtn.addEventListener('mouseleave', () => { if (!('ontouchstart' in window)) arenaHideSkillTooltip(); });
          potionBtn.addEventListener('contextmenu', (ev) => ev.preventDefault());
        }

        document.getElementById('arRematchBtn')?.addEventListener('click', () => {
          if (arenaState.bot) startArenaBattle(arenaState.bot);
        });
        document.getElementById('arPickerBtn')?.addEventListener('click', () => {
          arenaState.auto = false;
          arenaRestorePickerBg();
          document.getElementById('arenaResultModal')?.classList.remove('active');
          document.getElementById('arenaBattleView')?.classList.remove('active');
          document.getElementById('arenaPickerView')?.classList.remove('hidden');
          renderArenaPicker();
          startArenaRefreshTicker();
        });
        // Smooth mouse drag-to-scroll for Arena menu (native touch keeps OS momentum!)
        (function bindArenaMouseDragScroll() {
          const getScrollHost = () => {
            const listEl = document.getElementById('apBotList');
            const pickerEl = document.getElementById('arenaPickerView');
            if (listEl && listEl.scrollHeight > listEl.clientHeight + 2) return listEl;
            if (pickerEl && pickerEl.scrollHeight > pickerEl.clientHeight + 2) return pickerEl;
            return null;
          };
          const pickerRoot = document.getElementById('arenaPickerView');
          if (!pickerRoot) return;
          let activeHost = null;
          let startY = 0;
          let startScrollTop = 0;
          let dragged = false;
          let activePointerId = null;

          const finishDrag = () => {
            if (activeHost) activeHost.classList.remove('is-dragging');
            activeHost = null;
            activePointerId = null;
          };

          pickerRoot.addEventListener('pointerdown', (ev) => {
            if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
            const host = getScrollHost();
            if (!host) return;
            const rect = host.getBoundingClientRect();
            if (ev.clientX >= rect.left + host.clientWidth && ev.clientX <= rect.right) return;
            activeHost = host;
            activePointerId = ev.pointerId;
            startY = ev.clientY;
            startScrollTop = host.scrollTop;
            dragged = false;
          });

          window.addEventListener('pointermove', (ev) => {
            if (!activeHost || ev.pointerId !== activePointerId) return;
            const dy = ev.clientY - startY;
            if (!dragged && Math.abs(dy) >= 6) {
              dragged = true;
              activeHost.classList.add('is-dragging');
            }
            if (dragged) {
              activeHost.scrollTop = startScrollTop - dy;
            }
          });

          window.addEventListener('pointerup', (ev) => {
            if (ev.pointerId !== activePointerId) return;
            if (dragged) {
              const swallowClick = (clickEv) => {
                clickEv.preventDefault();
                clickEv.stopPropagation();
              };
              pickerRoot.addEventListener('click', swallowClick, { capture: true, once: true });
              setTimeout(() => pickerRoot.removeEventListener('click', swallowClick, true), 40);
            }
            finishDrag();
          });

          window.addEventListener('pointercancel', finishDrag);
        })();

        window.openArenaPicker = openArenaPicker;
        setTimeout(() => { try { arenaPreloadAssets(); } catch (_) {} }, 1500);
      })();
