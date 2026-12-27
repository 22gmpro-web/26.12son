      // =========================================================================
      // 4v4 CINEMATIC TACTICAL ARENA ENGINE (Pure 4v4 • NO 8x8 Mini-Puzzle)
      // Simulated & balanced across 10 human-named bots (avg match 65–97s)
      // =========================================================================
      const ARENA_DMG_SCALE = 2.08;
      const ARENA_SKILL_CD = 3;
      const ARENA_CRIT_BASE = 0.14;
      const ARENA_CRIT_MULT = 1.50;

      const ARENA_BOTS = [
        { id: 'mark',      name: 'MARK',      accent: '#59df8e', glow: 'rgba(89, 223, 142, 0.20)',  hero: 'helaine', team: ['earth_dragon', 'water_dragon', 'fire_dragon'],      bias: 'tank', scale: 0.88, goldWin: 20 },
        { id: 'sorablade', name: 'SoraBlade', accent: '#f7c552', glow: 'rgba(247, 197, 82, 0.20)',  hero: 'ban',     team: ['fire_dragon', 'earth_dragon', 'water_dragon'],      bias: 'atk',  scale: 0.94, goldWin: 28 },
        { id: 'kaan_tr',   name: 'Kaan_TR',   accent: '#ff7d47', glow: 'rgba(255, 125, 71, 0.22)',  hero: 'ban',     team: ['lightning_dragon', 'fire_dragon', 'earth_dragon'],  bias: 'spd',  scale: 0.99, goldWin: 38 },
        { id: 'lunaval',   name: 'LunaVal',   accent: '#78d8ff', glow: 'rgba(120, 216, 255, 0.24)', hero: 'helaine', team: ['air_dragon', 'lightning_dragon', 'water_dragon'],   bias: 'bal',  scale: 1.02, goldWin: 52 }
      ];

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
      function arenaSkillIconSvg(unitId, move, tier = 0) {
        const kit = ARENA_KIT[unitId] || ARENA_KIT.fire_dragon;
        const c = kit.color;
        const isBig = move === 'ulti' || move === 'skill';
        // Progressive frame ornaments by dragon form tier
        let deco = '';
        if (tier >= 1) {
          deco += `<circle cx="32" cy="32" r="27" fill="none" stroke="${c}" stroke-width="1.4" opacity="0.55" stroke-dasharray="4 4"/>`;
        }
        if (tier >= 2) {
          deco += `<path d="M6 32L11 26M58 32L53 26M32 4L36 10H28Z" stroke="#ffe28a" stroke-width="2" fill="#ffe28a" stroke-linecap="round"/>`;
        }
        if (tier >= 3) {
          deco += `<path d="M18 11L23 5L32 10L41 5L46 11" fill="none" stroke="#fff2a8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                   <circle cx="32" cy="32" r="29" fill="none" stroke="#ffe88a" stroke-width="1.2" opacity="0.8"/>`;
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
          else core = `<circle cx="32" cy="32" r="14" fill="#fff7cc" stroke="${c}" stroke-width="2.4"/><path d="M32 6V16M32 48V58M6 32H16M48 32H58M13 13L20 20M44 44L51 51M51 13L44 20M20 44L13 51" stroke="#ffe988" stroke-width="2.5" stroke-linecap="round"/>`;
        } else {
          // Ban
          if (move === 'basic') core = `<path d="M16 48L46 14M40 14H48V22M20 38L26 44" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
          else if (move === 'skill') core = `<path d="M14 48L50 14M18 18L46 46" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M14 48L50 14" stroke="#fff3c4" stroke-width="1.6" stroke-linecap="round"/>`;
          else core = `<path d="M10 52L54 12M10 12L54 52" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/><path d="M10 52L54 12M10 12L54 52" stroke="#fff7d6" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#fff9e2"/>`;
        }
        return `<svg class="orb-ico" viewBox="0 0 64 64" aria-hidden="true">${deco}<g>${core}</g>${tier >= 3 && isBig ? `<circle cx="32" cy="32" r="4" fill="#fff" opacity="0.28"/>` : ''}</svg>`;
      }

      function arenaAllocByBias(pts, cap, bias) {
        const weights = bias === 'atk' ? [0.15, 0.45, 0.15, 0.25]
          : bias === 'tank' ? [0.40, 0.12, 0.38, 0.10]
          : bias === 'spd' ? [0.15, 0.30, 0.12, 0.43]
          : [0.25, 0.28, 0.24, 0.23];
        const keys = ['hp', 'atk', 'def', 'spd'];
        const a = { hp: 0, atk: 0, def: 0, spd: 0 };
        let rem = pts;
        for (let i = 0; i < 4; i++) {
          const v = Math.min(cap, Math.round(pts * weights[i]));
          a[keys[i]] = v;
          rem -= v;
        }
        for (let i = 0; rem > 0 && i < 120; i++) {
          const k = keys[i % 4];
          if (a[k] < cap) { a[k]++; rem--; }
        }
        return a;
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
        default: { label: '', art: null, elementOverride: null, badgeColor: null, theme: null }
      };

      function arenaResolveSkin(skinId) {
        const key = (skinId && ARENA_SKIN_REGISTRY[skinId]) ? skinId : 'default';
        return { id: key, ...ARENA_SKIN_REGISTRY[key] };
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

      function arenaComputeBotCp(bot) {
        const ref = arenaGetBotLevelRef();
        const hStats = computeHeroStatsWithSynergy(bot.hero, ref.hLv, arenaAllocByBias(ref.hLv - 1, HERO_STAT_SOFT_CAP, bot.bias), bot.team);
        let cp = Math.round(hStats.cp * bot.scale);
        bot.team.forEach((pid) => {
          const d = computeDragonStats(pid, ref.dLv, arenaAllocByBias(ref.dLv - 1, DRAGON_STAT_SOFT_CAP, bot.bias));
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

      function arenaHitstop(ms = 65) {
        const st = document.getElementById('arenaStage');
        if (!st) return;
        st.classList.add('hitstop');
        setTimeout(() => st.classList.remove('hitstop'), ms);
      }

      let _arenaCamTimer = 0;
      function arenaCameraFocus(x, y, zoom = 1.12, holdMs = 700, dimSky = false) {
        const cam = document.getElementById('arenaCamera');
        const st = document.getElementById('arenaStage');
        if (!cam && !st) return;
        const W = window.innerWidth || 1;
        const H = window.innerHeight || 1;
        const maxPanX = Math.min(54, W * 0.06);
        const maxPanY = Math.min(34, H * 0.05);
        const tx = Math.max(-maxPanX, Math.min(maxPanX, (W * 0.5 - x) * 0.14 * (zoom - 1) * 4));
        const ty = Math.max(-maxPanY, Math.min(maxPanY, (H * 0.52 - y) * 0.14 * (zoom - 1) * 4));
        const tf = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
        if (cam) {
          cam.classList.add('zoom-focus');
          cam.style.transform = tf;
          if (dimSky) cam.classList.add('sky-dim');
        }
        if (st) st.style.transform = tf;
        clearTimeout(_arenaCamTimer);
        _arenaCamTimer = setTimeout(arenaCameraReset, holdMs);
      }

      function arenaCameraReset() {
        const cam = document.getElementById('arenaCamera');
        const st = document.getElementById('arenaStage');
        if (cam) {
          cam.classList.remove('zoom-focus', 'sky-dim');
          cam.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
        if (st) st.style.transform = 'translate3d(0, 0, 0) scale(1)';
      }

      let _arenaBarTimer = 0;
      function arenaLetterbox(ms = 1500) {
        const ov = document.getElementById('arenaOverlay');
        if (!ov) return;
        ov.classList.add('cinema-bars');
        clearTimeout(_arenaBarTimer);
        _arenaBarTimer = setTimeout(() => ov.classList.remove('cinema-bars'), ms);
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
          x: r.left + r.width * (isEnemy ? (isHero ? 0.28 : 0.16) : (isHero ? 0.72 : 0.84)),
          y: r.top + r.height * (isHero ? 0.44 : 0.42)
        };
      }

      function arenaTryLockLandscape() {
        try {
          if (screen.orientation && typeof screen.orientation.lock === 'function') {
            screen.orientation.lock('landscape').catch(() => {});
          }
        } catch (_) {}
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
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
            const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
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
          if (this.auraTick < 0.085) return;
          this.auraTick = 0;
          const alive = arenaState.units.filter((u) => u.hp > 0 && !u.gone && !u.exiting);
          for (const u of alive) {
            const isLegend = !u.isHero && getDragonTier(u.level) >= 3;
            const chance = isLegend ? 0.88 : 0.24;
            if (Math.random() > chance) continue;
            const el = document.querySelector(`[data-auid="${u.uid}"] .aunit-sprite`);
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 10) continue;
            const pal = ARENA_AURA_COLORS[u.id] || ARENA_AURA_COLORS.fire_dragon;
            const count = isLegend ? 2 : 1;
            for (let k = 0; k < count; k++) {
              const col = isLegend && Math.random() < 0.58
                ? (Math.random() < 0.5 ? '#ffe878' : '#b8f8ff')
                : pal[Math.floor(Math.random() * pal.length)];
              this.particles.push({
                x: r.left + r.width * (0.16 + Math.random() * 0.68),
                y: r.top + r.height * (0.25 + Math.random() * 0.68),
                vx: (Math.random() - 0.5) * (isLegend ? 32 : 18),
                vy: -26 - Math.random() * (isLegend ? 62 : 34),
                life: 0,
                maxLife: isLegend ? (0.55 + Math.random() * 0.55) : (0.42 + Math.random() * 0.35),
                color: col,
                size: isLegend ? (2.6 + Math.random() * 2.8) : (1.5 + Math.random() * 1.8),
                additive: true,
                gravity: -28,
                spark: isLegend
              });
            }
          }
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
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
        lastLog: ''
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

      function arenaShake(kind = 'sm') {
        const bv = document.getElementById('arenaBattleView') || document.getElementById('arenaStage');
        if (!bv) return;
        bv.classList.remove('shake-sm', 'shake-lg');
        void bv.offsetWidth;
        bv.classList.add(kind === 'lg' ? 'shake-lg' : 'shake-sm');
      }

      function arenaHitFlash(uid) {
        const el = document.querySelector(`[data-auid="${uid}"]`);
        if (!el) return;
        el.classList.remove('hit-flash', 'recoil-hit');
        void el.offsetWidth;
        el.classList.add('hit-flash', 'recoil-hit');
        setTimeout(() => el.classList.remove('hit-flash', 'recoil-hit'), 210);
      }

      function arenaPlayVoice(unit, isUlti) {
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
        kicker.textContent = `${arenaUnitShortName(unit.id).toUpperCase()} • ULTIMATE`;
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
        return Math.pow(Math.max(10, s), 0.78) * 2.1;
      }

      function arenaBuildUnits(bot) {
        ensureValidTeam();
        const ref = arenaGetBotLevelRef();
        const units = [];
        const pHeroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const pTeam = state.pvpTeam.slice(0, 3);
        const pHStats = computeHeroStatsWithSynergy(pHeroId, state.heroLevel, state.heroAlloc, pTeam);

        const pHeroSkin = state.equippedHeroSkin || 'default';
        units.push({
          uid: 'p_hero', side: 'p', id: pHeroId, isHero: true, slot: 3, level: state.heroLevel,
          skinId: pHeroSkin, art: arenaUnitArt(pHeroId, state.heroLevel, true, pHeroSkin),
          maxHp: pHStats.hp, hp: pHStats.hp, atk: pHStats.atk, def: pHStats.def, spd: pHStats.spd,
          shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
          burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
          dmgDone: 0, healDone: 0
        });
        pTeam.forEach((pid, idx) => {
          const rec = getDragonRecord(pid);
          const s = computeDragonStats(pid, rec.level, rec.alloc);
          const dSkin = rec.equippedSkin || 'default';
          units.push({
            uid: `p_d${idx}`, side: 'p', id: pid, isHero: false, slot: idx, level: rec.level,
            skinId: dSkin, art: arenaUnitArt(pid, rec.level, false, dSkin),
            maxHp: s.hp, hp: s.hp, atk: s.atk, def: s.def, spd: s.spd,
            shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
            burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
            dmgDone: 0, healDone: 0
          });
        });

        const bHStats = computeHeroStatsWithSynergy(bot.hero, ref.hLv, arenaAllocByBias(ref.hLv - 1, HERO_STAT_SOFT_CAP, bot.bias), bot.team);
        const bHeroSkin = bot.heroSkin || 'default';
        units.push({
          uid: 'b_hero', side: 'b', id: bot.hero, isHero: true, slot: 3, level: ref.hLv,
          skinId: bHeroSkin, art: arenaUnitArt(bot.hero, ref.hLv, true, bHeroSkin),
          maxHp: Math.round(bHStats.hp * bot.scale), hp: Math.round(bHStats.hp * bot.scale),
          atk: Math.round(bHStats.atk * bot.scale), def: Math.round(bHStats.def * bot.scale), spd: Math.round(bHStats.spd * bot.scale),
          shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
          burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
          dmgDone: 0, healDone: 0
        });
        bot.team.forEach((pid, idx) => {
          const s = computeDragonStats(pid, ref.dLv, arenaAllocByBias(ref.dLv - 1, DRAGON_STAT_SOFT_CAP, bot.bias));
          const bSkin = (Array.isArray(bot.teamSkins) && bot.teamSkins[idx]) ? bot.teamSkins[idx] : 'default';
          units.push({
            uid: `b_d${idx}`, side: 'b', id: pid, isHero: false, slot: idx, level: ref.dLv,
            skinId: bSkin, art: arenaUnitArt(pid, ref.dLv, false, bSkin),
            maxHp: Math.round(s.hp * bot.scale), hp: Math.round(s.hp * bot.scale),
            atk: Math.round(s.atk * bot.scale), def: Math.round(s.def * bot.scale), spd: Math.round(s.spd * bot.scale),
            shield: 0, rage: 20, cd: 0, atb: Math.random() * 14,
            burn: 0, slow: 0, stun: 0, breakHits: 0, broken: 0, taunt: 0, atkBuff: 0, defBuff: 0, spdBuff: 0,
            dmgDone: 0, healDone: 0
          });
        });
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
        return `
          <div class="aunit ${u.side === 'b' ? 'enemy' : 'player'} ${evo.cls} ${stateCls} ${isActing ? 'acting' : ''} ${isTargeted ? 'targeted' : ''} ${isTauntLock ? 'taunt-locked' : ''}" data-auid="${u.uid}" data-slot="${u.slot}" style="--unit-art:url('${u.art}');">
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
              <img class="aunit-sprite" src="${u.art}" alt="${arenaUnitShortName(u.id)}" referrerpolicy="no-referrer" />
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
              sound.playPickup();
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

        const kit = ARENA_KIT[actor.id] || ARENA_KIT.fire_dragon;
        const tier = arenaSkillTier(actor);
        const canCmd = arenaState.waitingForPlayer && actor.side === 'p' && !arenaState.busy;
        nameEl.textContent = actor.side === 'p'
          ? arenaUnitShortName(actor.id)
          : `${arenaUnitShortName(actor.id)} · ${arenaState.bot.name}`;
        rageEl.textContent = `ÖFKE ${Math.round(actor.rage)}%`;

        const setOrb = (btn, slotId, tagId, move, tagTxt) => {
          btn.style.setProperty('--orb-col', kit.color);
          btn.classList.remove('tier-0', 'tier-1', 'tier-2', 'tier-3');
          btn.classList.add(`tier-${tier}`);
          const slot = document.getElementById(slotId);
          if (slot) {
            const key = `${actor.id}:${move}:${tier}`;
            if (slot.dataset.icoKey !== key) {
              slot.dataset.icoKey = key;
              slot.innerHTML = arenaSkillIconSvg(actor.id, move, tier);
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
          arc.setAttribute('stroke', pct >= 1 ? '#fff4a8' : kit.color);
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
        enemies.sort((a, b) => (a.slot < 2 ? 0 : 1) - (b.slot < 2 ? 0 : 1) || a.hp - b.hp);
        return Math.random() < 0.72 ? enemies[0] : enemies[Math.floor(Math.random() * enemies.length)];
      }

      function arenaApplyDamage(att, tgt, mult, suddenMult, isAoe = false, defIgnore = 0) {
        if (!tgt || tgt.hp <= 0) return 0;
        const em = getElementMultiplier(att.id, tgt.id);
        const atk = att.atk * (att.atkBuff > 0 ? 1.22 : 1);
        const def = tgt.def * (tgt.defBuff > 0 ? 1.22 : 1) * (1 - defIgnore);
        let dmg = Math.max(18, Math.round(atk * (100 / (100 + Math.max(0, def))) * em * mult * ARENA_DMG_SCALE * suddenMult));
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
            try { sound.playBomb(); } catch (_) {}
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
          const bDmg = Math.max(12, Math.round(actor.maxHp * 0.045));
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
          const move = actor.rage >= 100 ? 'ulti' : (actor.cd === 0 ? 'skill' : 'basic');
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

        state.gold = (Number(state.gold) || 0) + goldReward;
        if (win) {
          trackQuestAndAchievements('arena_win', 1);
          try { sound.playAchievement(); } catch (_) {}
        } else {
          saveProgress();
          try { sound.playCoin(); } catch (_) {}
        }
        try { updateHUD(); } catch (_) {}

        const playerUnits = arenaState.units.filter((u) => u.side === 'p');
        const mvp = [...playerUnits].sort((a, b) => (b.dmgDone + b.healDone) - (a.dmgDone + a.healDone))[0];

        const modal = document.getElementById('arenaResultModal');
        const card = document.getElementById('arCard');
        const title = document.getElementById('arTitle');
        const sub = document.getElementById('arSub');
        const mvpImg = document.getElementById('arMvpImg');
        const mvpName = document.getElementById('arMvpName');
        const mvpStat = document.getElementById('arMvpStat');
        const sGold = document.getElementById('arStatGold');
        const sTime = document.getElementById('arStatTime');
        const sWins = document.getElementById('arStatWins');
        if (card) card.classList.toggle('defeat', !win);
        if (title) title.textContent = win ? 'ZAFER!' : 'YENİLGİ';
        if (sub) sub.textContent = win ? `${arenaState.bot.name} mağlup edildi!` : `${arenaState.bot.name} bu sefer üstün geldi.`;
        if (mvp && mvpImg && mvpName && mvpStat) {
          mvpImg.src = mvp.art;
          mvpName.textContent = arenaUnitDisplayName(mvp.id);
          mvpStat.textContent = `Hasar: ${fmtNum(mvp.dmgDone)} • Şifa: ${fmtNum(mvp.healDone)}`;
        }
        if (sGold) sGold.textContent = `+${goldReward}G`;
        if (sTime) sTime.textContent = `${durSec}s`;
        if (sWins) sWins.textContent = String((state.stats && state.stats.arenaWins) || 0);
        const rankLine = document.getElementById('arRankLine');
        if (rankLine) {
          const authApi = window.DragonsAuth;
          const tRank = tr();
          if (authApi && authApi.getUser && authApi.getUser() && typeof authApi.recordWeeklyArenaResult === 'function') {
            rankLine.hidden = false;
            rankLine.className = 'ar-rank-line pending';
            rankLine.textContent = tRank.rankLoading || '...';
            authApi.recordWeeklyArenaResult(win, state.selectedHero === 'ban' ? 'ban' : 'helaine').then((res) => {
              if (!rankLine) return;
              if (res && res.counted) {
                rankLine.className = win ? 'ar-rank-line win' : 'ar-rank-line loss';
                rankLine.textContent = typeof tRank.rankArenaEarned === 'function'
                  ? tRank.rankArenaEarned(res.pointsAdded, res.dailyCount)
                  : `+${res.pointsAdded} PUAN (${res.dailyCount}/10)`;
              } else if (res && res.reason === 'daily_cap') {
                rankLine.className = 'ar-rank-line muted';
                rankLine.textContent = tRank.rankArenaCapHit || 'Günlük 10/10 limit doldu';
              } else if (res && res.reason === 'no_nick') {
                rankLine.className = 'ar-rank-line muted';
                rankLine.textContent = tRank.rankNoNickNotice || '';
              } else if (res && res.reason === 'permission_denied') {
                rankLine.hidden = true;
              } else {
                rankLine.hidden = true;
              }
            }).catch(() => {
              if (rankLine) rankLine.hidden = true;
            });
          } else {
            rankLine.hidden = true;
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
      function triggerRewardedAd() {
        if (arenaAdInProgress) return Promise.resolve(false);
        arenaAdInProgress = true;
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

        if (badgeEl) badgeEl.textContent = t.adBadge;
        if (titleEl) titleEl.textContent = t.modalTitle;
        if (subEl) subEl.textContent = t.adSub;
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
        const bHStats = computeHeroStatsWithSynergy(
          bot.hero,
          ref.hLv,
          arenaAllocByBias(ref.hLv - 1, HERO_STAT_SOFT_CAP, bot.bias),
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
            level: ref.hLv,
            hp: Math.round(bHStats.hp * bot.scale),
            atk: Math.round(bHStats.atk * bot.scale),
            def: Math.round(bHStats.def * bot.scale),
            spd: Math.round(bHStats.spd * bot.scale),
            synergyActive: Boolean(bHStats.synergyActive),
          },
          enemyDragons: bot.team.slice(0, 3).map((pid) => {
            const s = computeDragonStats(pid, ref.dLv, arenaAllocByBias(ref.dLv - 1, DRAGON_STAT_SOFT_CAP, bot.bias));
            return {
              id: pid,
              name: tDragonNames[pid] || pid,
              element: DRAGON_ELEMENT_KEY[pid] || 'Unknown',
              level: ref.dLv,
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

      function renderArenaPicker() {
        ensureValidTeam();
        ensureDailyMeta();
        const tCount = document.getElementById('apTicketCount');
        if (tCount) tCount.textContent = state.adminUnlocked ? '∞' : String(Number(state.pvpTickets) || 0);

        const pHeroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const pTeam = state.pvpTeam.slice(0, 3);
        const myCp = computeSquadCp(pTeam);
        const thumbs = document.getElementById('apMySquadThumbs');
        if (thumbs) {
          const imgs = [arenaUnitArt(pHeroId, state.heroLevel, true)]
            .concat(pTeam.map((pid) => arenaUnitArt(pid, getDragonRecord(pid).level, false)));
          thumbs.innerHTML = imgs.map((s) => `<img src="${s}" alt="" referrerpolicy="no-referrer" />`).join('');
        }
        const cpEl = document.getElementById('apMySquadCp');
        if (cpEl) cpEl.textContent = `CP ${fmtNum(myCp)}`;

        const list = document.getElementById('apBotList');
        if (!list) return;
        const { t: tacT } = getTacticsLocale();
        const ref = arenaGetBotLevelRef();
        const usedToday = Math.max(0, Number(state.aiTacticsUsedToday) || 0);
        const aiLeft = Math.max(0, AI_TACTICS_DAILY_LIMIT - usedToday);
        const aiCapReached = aiLeft <= 0;
        const swordSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19L19 5M19 5H14M19 5V10M19 19L5 5M5 5H10M5 5V10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const sparkSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3L14.6 9.4L21 12L14.6 14.6L12 21L9.4 14.6L3 12L9.4 9.4L12 3Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.22" stroke-linejoin="round"/></svg>`;

        list.innerHTML = ARENA_BOTS.slice(0, 4).map((bot) => {
          const bCp = arenaComputeBotCp(bot);
          const aiUsed = arenaAiUsedBotIds.has(bot.id);
          const aiDisabled = aiUsed || aiCapReached;
          const aiLabel = aiCapReached ? tacT.btnLimit : (aiUsed ? tacT.btnUsed : tacT.btn);
          const unitImgs = `<div class="ap-bot-unit hero"><img src="${arenaUnitArt(bot.hero, ref.hLv, true)}" alt="" referrerpolicy="no-referrer" /></div>` +
            bot.team.map((pid) => `<div class="ap-bot-unit"><img src="${arenaUnitArt(pid, ref.dLv, false)}" alt="" referrerpolicy="no-referrer" /></div>`).join('');
          return `
            <div class="ap-bot-card" style="--card-accent:${bot.accent || '#f0ba52'};--card-glow:${bot.glow || 'rgba(242,186,82,0.18)'}">
              <div>
                <div class="ap-bot-head">
                  <span class="ap-bot-name">${bot.name}</span>
                  <span class="ap-bot-lvl">LV.${ref.hLv}</span>
                </div>
                <div class="ap-bot-row">
                  ${unitImgs}
                  <span class="ap-bot-cp">CP <strong>${fmtNum(bCp)}</strong></span>
                </div>
              </div>
              <div class="ap-card-actions">
                <button class="ap-fight-btn" type="button" data-arena-bot="${bot.id}">
                  <span class="btn-line">${swordSvg}<span>${tacT.fight}</span></span>
                  <span class="rew">+${bot.goldWin} G</span>
                </button>
                <button class="ap-ai-btn" type="button" data-arena-ai="${bot.id}" ${aiDisabled ? 'disabled' : ''}>
                  ${sparkSvg}<span>${aiLabel}</span><span class="ai-quota">${aiLeft}/${AI_TACTICS_DAILY_LIMIT}</span>
                </button>
              </div>
            </div>
          `;
        }).join('');

        list.querySelectorAll('[data-arena-bot]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const bid = btn.getAttribute('data-arena-bot');
            const bot = ARENA_BOTS.find((b) => b.id === bid);
            if (bot) {
              closeAiTacticsModal();
              startArenaBattle(bot);
            }
          });
        });

        list.querySelectorAll('[data-arena-ai]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const bid = btn.getAttribute('data-arena-ai');
            const bot = ARENA_BOTS.find((b) => b.id === bid);
            if (bot) requestAiTacticalAnalysis(bot);
          });
        });
      }

      function startArenaBattle(bot) {
        if (!state.adminUnlocked && (Number(state.pvpTickets) || 0) <= 0) {
          showToast('Bilet Yetersiz', 'Günlük sekmesinden reklam ile Arena bileti alabilirsin!');
          return;
        }
        if (!state.adminUnlocked) {
          state.pvpTickets = Math.max(0, (Number(state.pvpTickets) || 0) - 1);
          saveProgress();
        }
        sound.unlock();
        sound.playPickup();
        arenaClearTimers();
        arenaVfx.stop();

        arenaState.bot = bot;
        arenaState.units = arenaBuildUnits(bot);
        arenaState.actorUid = null;
        arenaState.selectedTargetUid = arenaState.units.find((u) => u.side === 'b')?.uid || null;
        arenaState.actions = 0;
        arenaState.round = 1;
        arenaState.auto = false;
        arenaState.busy = false;
        arenaState.waitingForPlayer = false;
        arenaState.startedAt = Date.now();
        arenaState.active = true;
        arenaState.lastLog = `${bot.name} ile 4v4 düello başladı!`;
        arenaVfx.start();
        arenaCameraReset();
        arenaHideSkillTooltip();
        arenaTryLockLandscape();

        document.getElementById('arenaResultModal')?.classList.remove('active');
        document.getElementById('arenaPickerView')?.classList.add('hidden');
        document.getElementById('arenaBattleView')?.classList.add('active');
        const eLbl = document.getElementById('abEnemyLabel');
        if (eLbl) eLbl.textContent = `vs ${bot.name}`;

        renderArenaBattlefield(true);
        arenaPlayVsIntro(bot, () => {
          if (arenaState.active) arenaSchedule(arenaNextTurn, 220);
        });
      }

      function openArenaPicker() {
        sound.unlock();
        sound.playPickup();
        arenaClearTimers();
        arenaVfx.stop();
        arenaCameraReset();
        arenaHideSkillTooltip();
        closeAiTacticsModal();
        arenaAiUsedBotIds.clear();
        document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
        arenaState.active = false;
        arenaState.auto = false;
        arenaState.waitingForPlayer = false;
        document.getElementById('arenaResultModal')?.classList.remove('active');
        document.getElementById('arenaBattleView')?.classList.remove('active');
        document.getElementById('arenaPickerView')?.classList.remove('hidden');
        document.getElementById('arenaOverlay')?.classList.add('active');
        // Hide underlying modal backdrop cleanly if open
        state.modal = 'ARENA';
        renderArenaPicker();
      }

      function closeArenaOverlay() {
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
        sound.playPickup();
      }

      // Wire Arena static UI controls once (including Hold-to-Read Circular Skill Medallions!)
      (function bindArenaUI() {
        document.getElementById('apCloseBtn')?.addEventListener('click', closeArenaOverlay);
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
          document.getElementById('arenaOverlay')?.classList.remove('cinema-bars');
          arenaState.active = false;
          arenaState.auto = false;
          document.getElementById('arenaBattleView')?.classList.remove('active');
          document.getElementById('arenaPickerView')?.classList.remove('hidden');
          renderArenaPicker();
        });
        document.getElementById('abSpeedBtn')?.addEventListener('click', () => {
          arenaState.speed = arenaState.speed > 1.0 ? 1.0 : 1.5;
          sound.playPickup();
          renderArenaBattlefield();
        });
        document.getElementById('abAutoBtn')?.addEventListener('click', () => {
          arenaState.auto = !arenaState.auto;
          sound.playPickup();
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

        document.getElementById('arRematchBtn')?.addEventListener('click', () => {
          if (arenaState.bot) startArenaBattle(arenaState.bot);
        });
        document.getElementById('arPickerBtn')?.addEventListener('click', () => {
          arenaState.auto = false;
          document.getElementById('arenaResultModal')?.classList.remove('active');
          document.getElementById('arenaBattleView')?.classList.remove('active');
          document.getElementById('arenaPickerView')?.classList.remove('hidden');
          renderArenaPicker();
        });
        window.openArenaPicker = openArenaPicker;
      })();
