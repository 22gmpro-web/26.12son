      // =========================================================================
      // 5. INSTANT-CAST 5-DRAGON CINEMATIC SYSTEM (FIXED 25% EQUAL ODDS; AIR AD-ONLY)
      // =========================================================================
      function pickWeightedDragon() {
        // Equal 25% probability across Water, Earth, Fire, Lightning (Air Dragon is AD-ONLY)
        const pool = PETS.filter((p) => !p.adOnly && p.weight > 0);
        return pool[Math.floor(Math.random() * pool.length)];
      }

      function rollEggDragonStage() {
        // Egg hatch odds across entire game: 50% Baby / 30% Young / 20% Adult
        const r = Math.random();
        if (r < 0.50) return 0; // Baby
        if (r < 0.80) return 1; // Young
        return 2;               // Adult
      }

      function rollMysteryDragonStage() {
        // Exact 200 G Dragon summon odds: 0% Baby / 50% Young / 50% Adult
        return Math.random() < 0.50 ? 1 : 2;
      }

      function getDragonRecord(petId) {
        if (!state.unlockedPets[petId]) {
          return { level: 1, exp: 0, count: 0, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } };
        }
        const rec = state.unlockedPets[petId];
        return {
          level: Math.max(1, Math.min(50, Number(rec.level) || 1)),
          exp: Math.max(0, Number(rec.exp) || 0),
          count: Math.max(0, Number(rec.count) || 0),
          alloc: normalizeAlloc(rec.alloc, DRAGON_STAT_SOFT_CAP)
        };
      }

      function getDragonAvailablePoints(petId) {
        if (!state.unlockedPets[petId]) return 0;
        const rec = getDragonRecord(petId);
        return Math.max(0, (rec.level - 1) - getSpentPoints(rec.alloc));
      }

      function getHeroAvailablePoints() {
        return Math.max(0, (state.heroLevel - 1) - getSpentPoints(state.heroAlloc));
      }

      function awardHeroExp(amount, silent = false) {
        if (!amount || amount <= 0 || state.heroLevel >= 100) return;
        const prev = state.heroLevel;
        state.heroExp = (Number(state.heroExp) || 0) + amount;
        while (state.heroLevel < 100) {
          const need = getHeroExpToNext(state.heroLevel);
          if (state.heroExp + 1e-6 >= need) {
            state.heroExp = Math.max(0, state.heroExp - need);
            state.heroLevel += 1;
          } else {
            break;
          }
        }
        if (state.heroLevel >= 100) {
          state.heroLevel = 100;
          state.heroExp = 0;
        }
        if (!silent && state.heroLevel > prev) {
          const hName = HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name;
          showToast(tr().heroLevelUp(hName, state.heroLevel), `+${state.heroLevel - prev} PTS`);
          sound.playCoin();
        }
        const activeHeroKey = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        if (!state.stats.heroMaxLevels) state.stats.heroMaxLevels = { helaine: 1, ban: 1 };
        state.stats.heroMaxLevels[activeHeroKey] = Math.max(Number(state.stats.heroMaxLevels[activeHeroKey]) || 1, state.heroLevel);
        if (activeHeroKey === 'helaine' && prev < 100 && state.heroLevel >= 100) {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          if (!state.ownedCostumes.helaine || typeof state.ownedCostumes.helaine !== 'object') {
            state.ownedCostumes.helaine = { default: true };
          }
          state.ownedCostumes.helaine.mod_helaine = true;
          if (!silent) {
            const tNow = tr();
            showToast('MoD HELAINE', tNow.costumeStatBadge ? tNow.costumeStatBadge(10, 10) : '+10% ATK · +10% DEF');
            if (typeof sound !== 'undefined' && sound && typeof sound.playAchievement === 'function') sound.playAchievement();
          }
        }
        if (activeHeroKey === 'ban' && prev < 100 && state.heroLevel >= 100) {
          if (!state.ownedCostumes || typeof state.ownedCostumes !== 'object') {
            state.ownedCostumes = { helaine: { default: true }, ban: { default: true } };
          }
          if (!state.ownedCostumes.ban || typeof state.ownedCostumes.ban !== 'object') {
            state.ownedCostumes.ban = { default: true };
          }
          state.ownedCostumes.ban.rider_ban = true;
          if (!silent) {
            const tNow = tr();
            const rName = (tNow.costumeNames && tNow.costumeNames.ban && tNow.costumeNames.ban.rider_ban) || 'Rider Ban';
            showToast(rName, tNow.costumeStatBadge ? tNow.costumeStatBadge(10, 10) : '+10% ATK · +10% DEF');
            if (typeof sound !== 'undefined' && sound && typeof sound.playAchievement === 'function') sound.playAchievement();
          }
        }
        scheduleSaveProgress();
      }

      function ensureValidTeam() {
        const sanitize = (arr) => {
          const clean = [];
          if (Array.isArray(arr)) {
            for (const id of arr) {
              if (PET_MAP[id] && state.unlockedPets[id] && !clean.includes(id) && clean.length < 3) clean.push(id);
            }
          }
          return clean;
        };
        state.pvpTeam = sanitize(state.pvpTeam);
        state.pvpTeamDef = sanitize(state.pvpTeamDef);
        return state.teamMode === 'def' ? state.pvpTeamDef : state.pvpTeam;
      }

      function computeSquadCp(teamArr) {
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hStats = computeHeroStatsWithSynergy(heroId, state.heroLevel, state.heroAlloc, teamArr);
        let total = hStats.cp;
        for (const pid of (teamArr || [])) {
          if (!state.unlockedPets[pid]) continue;
          const rec = getDragonRecord(pid);
          total += computeDragonStats(pid, rec.level, rec.alloc).cp;
        }
        return total;
      }

      function copyTeamSquad(fromMode, toMode) {
        ensureValidTeam();
        const src = fromMode === 'def' ? state.pvpTeamDef : state.pvpTeam;
        if (toMode === 'def') state.pvpTeamDef = [...src];
        else state.pvpTeam = [...src];
        saveProgress();
        sound.playCoin();
        showToast(tr().teamCopiedToast, toMode === 'def' ? tr().teamDefTab : tr().teamAtkTab);
      }

      function allocateDragonStat(petId, statKey) {
        if (!state.unlockedPets[petId]) return false;
        if (getDragonAvailablePoints(petId) <= 0) return false;
        const rec = state.unlockedPets[petId];
        rec.alloc = normalizeAlloc(rec.alloc, DRAGON_STAT_SOFT_CAP);
        if (rec.alloc[statKey] >= DRAGON_STAT_SOFT_CAP) {
          showToast(tr().statMaxed(DRAGON_STAT_SOFT_CAP), tr().statNames[statKey]);
          sound.playInvalid();
          return false;
        }
        rec.alloc[statKey] += 1;
        saveProgress();
        sound.playPickup();
        return true;
      }

      function allocateHeroStat(statKey) {
        if (getHeroAvailablePoints() <= 0) return false;
        state.heroAlloc = normalizeAlloc(state.heroAlloc, HERO_STAT_SOFT_CAP);
        if (state.heroAlloc[statKey] >= HERO_STAT_SOFT_CAP) {
          showToast(tr().statMaxed(HERO_STAT_SOFT_CAP), tr().statNames[statKey]);
          sound.playInvalid();
          return false;
        }
        state.heroAlloc[statKey] += 1;
        saveProgress();
        sound.playPickup();
        return true;
      }

      function resetDragonStats(petId, freeViaAd = false) {
        if (!state.unlockedPets[petId]) return false;
        const rec = state.unlockedPets[petId];
        if (getSpentPoints(rec.alloc) <= 0) return false;
        if (!freeViaAd) {
          if (!state.unlimitedGold && state.gold < DRAGON_RESPEC_GOLD) {
            showToast(tr().notEnoughGold, tr().needGold(DRAGON_RESPEC_GOLD));
            sound.playInvalid();
            return false;
          }
          if (!state.unlimitedGold) {
            state.gold -= DRAGON_RESPEC_GOLD;
            state.displayGold = state.gold;
          }
          trackQuestAndAchievements('gold_spend', DRAGON_RESPEC_GOLD);
        }
        rec.alloc = { hp: 0, atk: 0, def: 0, spd: 0 };
        saveProgress();
        sound.playAchievement();
        showToast(tr().resetDone, tr().dragonNames[petId] || petId);
        return true;
      }

      function resetHeroStats(freeViaAd = false) {
        if (getSpentPoints(state.heroAlloc) <= 0) return false;
        if (!freeViaAd) {
          if (!state.unlimitedGold && state.gold < HERO_RESPEC_GOLD) {
            showToast(tr().notEnoughGold, tr().needGold(HERO_RESPEC_GOLD));
            sound.playInvalid();
            return false;
          }
          if (!state.unlimitedGold) {
            state.gold -= HERO_RESPEC_GOLD;
            state.displayGold = state.gold;
          }
          trackQuestAndAchievements('gold_spend', HERO_RESPEC_GOLD);
        }
        state.heroAlloc = { hp: 0, atk: 0, def: 0, spd: 0 };
        saveProgress();
        sound.playAchievement();
        showToast(tr().resetDone, HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name);
        return true;
      }

      function ensureFoodDailyReset() {
        const today = getTodayKey();
        if (state.foodBoughtDate !== today) {
          state.foodBoughtDate = today;
          state.foodBoughtToday = { berry: 0, steak: 0, elixir: 0 };
        }
      }

      function getFoodRemainingToday(foodId) {
        ensureFoodDailyReset();
        const item = FOOD_MAP[foodId];
        if (!item) return 0;
        const used = Math.max(0, Math.floor(Number(state.foodBoughtToday[foodId]) || 0));
        return Math.max(0, item.dailyLimit - used);
      }

      function getFoodAdCooldownMs() {
        const now = typeof getServerNowMs === 'function' ? getServerNowMs() : Date.now();
        return Math.max(0, (Number(state.foodAdNextAt) || 0) - now);
      }

      function formatCooldownHMS(ms) {
        const total = Math.max(0, Math.ceil(ms / 1000));
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }

      function buyFoodItem(foodId) {
        const item = FOOD_MAP[foodId];
        if (!item || item.adOnly) return false;
        const t = tr();
        if (getFoodRemainingToday(foodId) <= 0) {
          showToast(t.foodDailyLimitReached, t.foodNames[foodId]);
          sound.playInvalid();
          return false;
        }
        if (!state.unlimitedGold && state.gold < item.cost) {
          showToast(t.notEnoughGold, t.needGold(item.cost));
          sound.playInvalid();
          return false;
        }
        if (!state.unlimitedGold) {
          state.gold -= item.cost;
          state.displayGold = state.gold;
        }
        trackQuestAndAchievements('gold_spend', item.cost);
        state.foodBoughtToday[foodId] = (state.foodBoughtToday[foodId] || 0) + 1;
        state.foods[foodId] = (state.foods[foodId] || 0) + 1;
        saveProgress();
        sound.playCoin();
        showToast(t.foodBought(t.foodNames[foodId]), `+${item.exp} EXP`);
        return true;
      }

      function feedDragon(petId, foodId) {
        const item = FOOD_MAP[foodId];
        if (!item || !state.unlockedPets[petId]) return false;
        if ((state.foods[foodId] || 0) <= 0) return false;
        const rec = getDragonRecord(petId);
        if (rec.level >= 50) return false;
        state.foods[foodId] -= 1;
        awardDragonExp(petId, item.exp, false);
        awardHeroExp(Math.max(8, Math.round(item.exp * 0.6)), false);
        trackQuestAndAchievements('feed', 1);
        const t = tr();
        showToast(t.foodFed(t.dragonNames[petId] || petId, Math.round(item.exp * (isDragonBuffed(petId) ? 1.1 : 1))), t.foodNames[foodId]);
        sound.playCoin();
        saveProgress();
        return true;
      }

      function feedHero(foodId) {
        const item = FOOD_MAP[foodId];
        if (!item || !item.adOnly) return false;
        if ((state.foods[foodId] || 0) <= 0) return false;
        if (state.heroLevel >= 100) return false;
        state.foods[foodId] -= 1;
        awardHeroExp(item.exp, false);
        trackQuestAndAchievements('feed', 1);
        const t = tr();
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hName = (HEROES[heroId] && HEROES[heroId].name) || 'Hero';
        showToast(t.foodFed(hName, item.exp), t.foodNames[foodId]);
        sound.playCoin();
        saveProgress();
        return true;
      }

      function toggleTeamDragon(petId, mode = state.teamMode) {
        const t = tr();
        if (!state.unlockedPets[petId]) {
          showToast(t.teamLocked, t.dragonNames[petId] || petId);
          sound.playInvalid();
          return false;
        }
        ensureValidTeam();
        const arr = mode === 'def' ? state.pvpTeamDef : state.pvpTeam;
        const idx = arr.indexOf(petId);
        if (idx >= 0) {
          arr.splice(idx, 1);
          sound.playPickup();
        } else {
          if (arr.length >= 3) {
            showToast(t.teamFull, '');
            sound.playInvalid();
            return false;
          }
          arr.push(petId);
          sound.playCoin();
        }
        syncDynamicSeasonMissions();
        saveProgress();
        return true;
      }

      function awardDragonExp(petId, baseExp, silent = false) {
        const pet = PET_MAP[petId];
        if (!pet || baseExp <= 0) return;
        if (!state.unlockedPets[petId]) {
          state.unlockedPets[petId] = { level: 1, exp: 0, count: 1, alloc: { hp: 0, atk: 0, def: 0, spd: 0 } };
        }
        const rec = state.unlockedPets[petId];
        rec.alloc = normalizeAlloc(rec.alloc, DRAGON_STAT_SOFT_CAP);
        const prevLevel = Math.max(1, Math.min(50, Number(rec.level) || 1));
        if (prevLevel >= 50) {
          rec.level = 50;
          rec.exp = 0;
          return;
        }
        const prevTier = getDragonTier(prevLevel);
        const buffed = isDragonBuffed(petId);
        const gained = buffed ? baseExp * 1.1 : baseExp;
        rec.exp = (Number(rec.exp) || 0) + gained;
        trackQuestAndAchievements('xp_gain', Math.round(gained));
        rec.level = prevLevel;

        while (rec.level < 50) {
          const need = EXP_TO_NEXT[rec.level];
          if (rec.exp + 1e-6 >= need) {
            rec.exp = Math.max(0, rec.exp - need);
            rec.level += 1;
          } else {
            break;
          }
        }
        if (rec.level >= 50) {
          rec.level = 50;
          rec.exp = 0;
        }

        const newTier = getDragonTier(rec.level);
        if (!silent && rec.level > prevLevel) {
          const dName = tr().dragonNames[petId] || pet.enName;
          if (prevTier < 3 && newTier === 3) {
            showToast(tr().evolvedLegend(dName), `Lv.50 · ${tr().legend}`);
            sound.playAchievement();
          } else if (prevTier < 2 && newTier === 2) {
            showToast(tr().evolvedAdult(dName), `Lv.${rec.level}`);
            sound.playAchievement();
          } else if (prevTier < 1 && newTier === 1) {
            showToast(tr().evolvedYoung(dName), `Lv.${rec.level}`);
            sound.playAchievement();
          } else {
            showToast(tr().levelUp(dName, rec.level), buffed ? '+10% EXP' : '');
            sound.playCoin();
          }
          state.hasNewPet = true;
        }
        syncDynamicSeasonMissions();
        scheduleSaveProgress();
      }

      function countOccupiedInRect(r0, c0, h, w) {
        let n = 0;
        for (let r = r0; r < r0 + h; r++) {
          for (let c = c0; c < c0 + w; c++) {
            if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE && state.grid[r][c] !== -1) n += 1;
          }
        }
        return n;
      }

      function pickWaterCols(count) {
        const cols = [];
        for (let c = 0; c < GRID_SIZE; c++) {
          cols.push({ c, occ: countOccupiedInRect(0, c, GRID_SIZE, 1), tie: Math.random() });
        }
        cols.sort((a, b) => (b.occ - a.occ) || (b.tie - a.tie));
        return cols.slice(0, Math.min(GRID_SIZE, count)).map((x) => x.c);
      }

      function pickWaterRows(count) {
        const rows = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          rows.push({ r, occ: countOccupiedInRect(r, 0, 1, GRID_SIZE), tie: Math.random() });
        }
        rows.sort((a, b) => (b.occ - a.occ) || (b.tie - a.tie));
        return rows.slice(0, Math.min(GRID_SIZE, count)).map((x) => x.r);
      }

      function pickWaterDiagonals(count) {
        // Distinct diagonals across the 8x8 board (main, anti, and adjacent long diagonals)
        const candidates = [
          { type: 'main', offset: 0 },
          { type: 'anti', sum: 7 },
          { type: 'main', offset: 1 },
          { type: 'main', offset: -1 },
          { type: 'anti', sum: 6 },
          { type: 'anti', sum: 8 }
        ];
        const scored = candidates.map((d) => {
          const cells = [];
          for (let r = 0; r < GRID_SIZE; r++) {
            const c = d.type === 'main' ? r + d.offset : d.sum - r;
            if (c >= 0 && c < GRID_SIZE) cells.push({ r, c });
          }
          const occ = cells.reduce((s, p) => s + (state.grid[p.r][p.c] !== -1 ? 1 : 0), 0);
          return { cells, occ, tie: Math.random() };
        });
        scored.sort((a, b) => (b.occ - a.occ) || (b.tie - a.tie));
        return scored.slice(0, count).map((x) => x.cells);
      }

      function pickBestLinesToComplete(count) {
        // Score every row & column by missing cells (prefer fullest incomplete lines)
        const lines = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          let empty = 0;
          const cells = [];
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] === -1) empty++;
            cells.push({ r, c });
          }
          lines.push({ kind: 'row', idx: r, empty, cells, tie: Math.random() });
        }
        for (let c = 0; c < GRID_SIZE; c++) {
          let empty = 0;
          const cells = [];
          for (let r = 0; r < GRID_SIZE; r++) {
            if (state.grid[r][c] === -1) empty++;
            cells.push({ r, c });
          }
          lines.push({ kind: 'col', idx: c, empty, cells, tie: Math.random() });
        }
        // Only incomplete lines (empty > 0), preferring lines that already have blocks
        const partial = lines.filter((l) => l.empty > 0 && l.empty < GRID_SIZE);
        const incomplete = lines.filter((l) => l.empty > 0);
        const pool = partial.length >= count ? partial : (incomplete.length > 0 ? incomplete : lines);
        pool.sort((a, b) => (a.empty - b.empty) || (b.tie - a.tie));
        return pool.slice(0, Math.min(pool.length, count));
      }

      function pickBestFireRects(h, w, count) {
        const all = [];
        for (let r = 0; r <= GRID_SIZE - h; r++) {
          for (let c = 0; c <= GRID_SIZE - w; c++) {
            all.push({ r, c, h, w, occ: countOccupiedInRect(r, c, h, w), tie: Math.random() });
          }
        }
        if (count <= 1) {
          all.sort((a, b) => (b.occ - a.occ) || (b.tie - a.tie));
          return all.length > 0 ? [{ r: all[0].r, c: all[0].c, h, w }] : [];
        }
        // Exact optimal non-overlapping pair selection for 2 regions (never overlaps)
        if (count === 2) {
          let bestScore = -1;
          let bestTie = -1;
          let bestPair = null;
          for (let i = 0; i < all.length; i++) {
            const a = all[i];
            for (let j = i + 1; j < all.length; j++) {
              const b = all[j];
              const overlaps = !(a.r + h <= b.r || a.r >= b.r + h || a.c + w <= b.c || a.c >= b.c + w);
              if (overlaps) continue;
              const score = a.occ + b.occ;
              const tie = a.tie + b.tie;
              if (score > bestScore || (score === bestScore && tie > bestTie)) {
                bestScore = score;
                bestTie = tie;
                bestPair = [{ r: a.r, c: a.c, h, w }, { r: b.r, c: b.c, h, w }];
              }
            }
          }
          if (bestPair) return bestPair;
        }
        all.sort((a, b) => (b.occ - a.occ) || (b.tie - a.tie));
        const picked = [];
        for (const cand of all) {
          if (picked.length >= count) break;
          const overlaps = picked.some((p) =>
            !(cand.r + h <= p.r || cand.r >= p.r + h || cand.c + w <= p.c || cand.c >= p.c + w)
          );
          if (!overlaps) picked.push({ r: cand.r, c: cand.c, h, w });
        }
        return picked;
      }

      function computeCappedDragonCounts(petId, stage, buffed, rawTotal, rawByColor) {
        const zero = [0, 0, 0, 0, 0];
        const safeRaw = Math.max(0, Math.floor(Number(rawTotal) || 0));
        if (safeRaw <= 0) return { countedTotal: 0, countedByColor: zero };

        const cap = petId === 'air_dragon'
          ? (stage === 2 ? 24 : stage === 1 ? 16 : 9)
          : ((stage === 2 ? 18 : stage === 1 ? 13 : 7) + (buffed ? 4 : 0));

        const srcColors = Array.isArray(rawByColor)
          ? Array.from({ length: DRAGON_GEM_COUNT }, (_, i) => Math.max(0, Math.floor(Number(rawByColor[i]) || 0)))
          : zero.slice();

        if (safeRaw <= cap) {
          return { countedTotal: safeRaw, countedByColor: srcColors };
        }

        const colorSum = srcColors.reduce((a, b) => a + b, 0);
        if (colorSum <= 0) {
          return { countedTotal: cap, countedByColor: zero };
        }

        const items = srcColors.map((cnt, idx) => {
          const exact = (cnt / colorSum) * cap;
          const floored = Math.floor(exact);
          return { idx, cnt, floored, frac: exact - floored };
        });
        let rem = cap - items.reduce((s, it) => s + it.floored, 0);
        const order = items.slice().sort((a, b) => (b.frac - a.frac) || (b.cnt - a.cnt));
        for (let i = 0; i < order.length && rem > 0; i++) {
          if (order[i].cnt > 0) {
            order[i].floored += 1;
            rem -= 1;
          }
        }
        const out = zero.slice();
        for (const it of items) out[it.idx] = it.floored;
        return { countedTotal: cap, countedByColor: out };
      }

      function pickDistinctCells(count) {
        const occ = [];
        const empty = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] !== -1) occ.push({ r, c });
            else empty.push({ r, c });
          }
        }
        const shuffle = (arr) => {
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
          }
          return arr;
        };
        shuffle(occ);
        shuffle(empty);
        return occ.concat(empty).slice(0, count);
      }

      function pickRandomOccupiedCells(count) {
        const list = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (state.grid[r][c] !== -1) list.push({ r, c });
          }
        }
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [list[i], list[j]] = [list[j], list[i]];
        }
        return list.slice(0, count);
      }

      function makeLightningBoltPoints(x1, y1, x2, y2, depth = 4, disp = 44) {
        let pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
        let d = disp;
        for (let iter = 0; iter < depth; iter++) {
          const next = [pts[0]];
          for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i];
            const b = pts[i + 1];
            const mx = (a.x + b.x) / 2 + (Math.random() - 0.5) * d;
            const my = (a.y + b.y) / 2 + (Math.random() - 0.5) * d * 0.4;
            next.push({ x: mx, y: my }, b);
          }
          pts = next;
          d *= 0.54;
        }
        return pts;
      }

      function clearCellForDragon(r, c, colorPalette, scorePerCell, scorchColor, burstCount = 14) {
        if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return false;
        const val = state.grid[r][c];
        if (val === -1) return false;
        state.grid[r][c] = -1;
        if (state.dragonCine && state.dragonCine.clearedByColor && val >= 0) {
          const elemIdx = val === 5 ? 4 : val;
          if (elemIdx >= 0 && elemIdx < DRAGON_GEM_COUNT) {
            state.dragonCine.clearedByColor[elemIdx] += 1;
          }
        }
        const pt = cellCenter(r, c);
        spawnBlockParticles(r, c, val, Math.max(8, burstCount - 4));
        spawnParticlesAt(pt.x, pt.y, colorPalette, 6, 95);
        if (scorchColor) {
          state.scorchedCells.push({ r, c, alpha: 0.92, color: scorchColor });
        }
        if (scorePerCell > 0) addScore(scorePerCell);
        return true;
      }

      function recordDragonSummon(pet) {
        const isFirstUnlock = !state.unlockedPets[pet.id];
        if (isFirstUnlock) {
          state.unlockedPets[pet.id] = { level: 1, exp: 0, count: 1 };
        } else {
          state.unlockedPets[pet.id].count = (Number(state.unlockedPets[pet.id].count) || 0) + 1;
        }
        // Drain any block-clear EXP earned while this dragon was still locked
        if (isFirstUnlock && state.pendingDragonExp && state.pendingDragonExp[pet.id] > 0) {
          const banked = state.pendingDragonExp[pet.id];
          delete state.pendingDragonExp[pet.id];
          awardDragonExp(pet.id, banked, true);
          if (!state.dragonBarFlash) state.dragonBarFlash = {};
          state.dragonBarFlash[pet.id] = 1.0;
          if (!state.dragonBarGain) state.dragonBarGain = {};
          const prevBankGain = state.dragonBarGain[pet.id];
          state.dragonBarGain[pet.id] = {
            amount: (prevBankGain && prevBankGain.timer > 0 ? prevBankGain.amount : 0) + Math.round(banked),
            timer: 1.65
          };
        }
        state.hasNewPet = true;
        haptic([30, 25, 60]);
        trackQuestAndAchievements('dragon', 1);
      }

      function startDragonPowerCinematic(pet, fromEgg, forcedStage = null, fromAd = false) {
        if (!pet) return;
        const isIntroGift = Boolean(state.introGiftCine);
        if (isIntroGift) state.introGiftCine = false;
        state.bombMode = false;
        state.bombHover = null;
        state.drag = null;
        state.modal = 'NONE';
        state.eggFlash = 1.0;
        state.eggPulse = 1.35;
        state.auraBurst = 1.0;
        if (!isIntroGift) {
          // Immediately lock egg tint & shoulder companion to the newly hatched/summoned dragon!
          state.lastDragonId = pet.id;
          recordDragonSummon(pet);
          saveProgress();
        }

        const rec = getDragonRecord(pet.id);
        const stage = forcedStage !== null ? forcedStage : getDragonFormStage(rec.level);
        const buffed = isIntroGift ? false : isDragonBuffed(pet.id);

        const base = {
          pet,
          stage,
          buffed,
          fromAd: Boolean(fromAd),
          isIntroGift,
          t: 0,
          hitStop: 0,
          clearedCount: 0,
          clearedByColor: [0, 0, 0, 0, 0],
          titleAlpha: 0,
          fromEgg: Boolean(fromEgg),
          soundPlayed: false,
          bonusBadge: '',
          trayReplaced: false,
          airOrbExpQueued: 0,
          heroOrbExpQueued: 0
        };

        // Fire the dragon's unique stage-specific comedic/epic attack shout right as it bursts out!
        setTimeout(() => {
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
          if (sound.bgPaused) return;
          if (state.dragonCine && state.dragonCine.pet && state.dragonCine.pet.id === pet.id) {
            sound.playDragonAttackVoice(pet.id, stage);
          }
        }, 120);

        const getDragonCineDuration = (lvl, extra = 0) => {
          const tNow = getDragonTier(lvl);
          const baseDur = tNow >= 3 ? 4.5 : tNow === 2 ? 4.2 : tNow === 1 ? 3.7 : 3.2;
          return baseDur + extra;
        };

        if (pet.id === 'water_dragon') {
          // Baby: 2 cols | Young: 2 cols + 2 rows | Adult: 3 cols + 3 rows (prefer fullest). Helaine: +1 / +2 / +3 diagonals!
          const colCount = stage === 2 ? 3 : 2;
          const rowCount = stage === 2 ? 3 : stage === 1 ? 2 : 0;
          const diagCount = buffed ? (stage + 1) : 0;
          const cols = pickWaterCols(colCount);
          const rows = rowCount > 0 ? pickWaterRows(rowCount) : [];
          const diagonals = diagCount > 0 ? pickWaterDiagonals(diagCount) : [];
          state.dragonCine = {
            ...base,
            dur: getDragonCineDuration(rec.level, (diagCount > 0 || rowCount > 0) ? 0.2 : 0),
            cols,
            sweptCols: cols.map(() => new Set()),
            rows,
            sweptRows: rows.map(() => new Set()),
            diagonals,
            sweptDiags: diagonals.map(() => new Set()),
            waveSfxPlayed: false
          };
          sound.playDragonWhoosh(stage);
          triggerShake(8 + stage * 3, 0.7);
        } else if (pet.id === 'air_dragon') {
          // AD-ONLY Air Dragon: Baby 4x4 center | Young 6x6 center | Adult full 8x8 board!
          const size = stage === 2 ? 8 : stage === 1 ? 6 : 4;
          const startIdx = stage === 2 ? 0 : stage === 1 ? 1 : 2; // 4x4 = [2..5], 6x6 = [1..6], 8x8 = [0..7]
          const targets = [];
          for (let r = startIdx; r < startIdx + size; r++) {
            for (let c = startIdx; c < startIdx + size; c++) {
              targets.push({ r, c });
            }
          }
          // Spiral order from center outward looks super dramatic
          const mid = startIdx + (size - 1) / 2;
          targets.sort((a, b) => Math.hypot(a.r - mid, a.c - mid) - Math.hypot(b.r - mid, b.c - mid));
          state.dragonCine = {
            ...base,
            dur: isIntroGift ? 2.55 : getDragonCineDuration(rec.level, 0.1),
            areaStart: startIdx,
            areaSize: size,
            targets,
            lifted: new Set(),
            windLines: Array.from({ length: 24 + stage * 10 }, (_, i) => {
              const maxRad = (size / GRID_SIZE) * layout.boardW * 0.46;
              return {
                angle: (i / (24 + stage * 10)) * Math.PI * 2,
                rad: 16 + Math.random() * Math.max(24, maxRad - 16),
                speed: 3.8 + Math.random() * 3.0 + stage * 0.8,
                len: 0.42 + Math.random() * 0.65,
                alpha: 0.28 + Math.random() * 0.52
              };
            })
          };
          sound.playTornado(stage);
          triggerShake(8 + stage * 4, 0.85);
        } else if (pet.id === 'earth_dragon') {
          // Baby: 1 line | Young: 2 lines | Adult: 3 lines (fullest incomplete). Helaine: +1 line!
          // Old random column/row/4x4 crater modes & Helaine bomb/refresh/combo rewards removed.
          const lineCount = (stage === 2 ? 3 : stage === 1 ? 2 : 1) + (buffed ? 1 : 0);
          const completeLines = pickBestLinesToComplete(lineCount);
          const boardCenter = { x: layout.boardX + layout.boardW / 2, y: layout.boardY + layout.boardW / 2 };
          const cracks = [];
          const numCracks = 7 + stage * 3;
          for (let i = 0; i < numCracks; i++) {
            const ang = (i / numCracks) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
            const reach = layout.boardW * (0.34 + stage * 0.08 + Math.random() * 0.16);
            cracks.push(makeLightningBoltPoints(
              boardCenter.x, boardCenter.y,
              boardCenter.x + Math.cos(ang) * reach,
              boardCenter.y + Math.sin(ang) * reach,
              3, 28
            ));
          }
          state.dragonCine = {
            ...base,
            dur: getDragonCineDuration(rec.level, 0.05),
            mode: 'complete',
            completeLines,
            destroyCols: [],
            destroyRows: [],
            craterRect: null,
            bonusBadge: '',
            boardCenter,
            cracks,
            detonated: false,
            shards: []
          };
          sound.playEarthquake(stage);
          triggerShake(7 + stage * 4, 0.9);
        } else if (pet.id === 'fire_dragon') {
          // Baby: 1x (3x3) | Young: 2x non-overlapping (3x3) | Adult: 1x (5x5) + 1x non-overlapping (3x3) + 1 free Refresh (Ban: full 8x8 board)
          let rects = [];
          let cells = [];
          let bonusBadge = '';
          if (stage === 0) {
            rects = pickBestFireRects(3, 3, 1);
          } else if (stage === 1) {
            rects = pickBestFireRects(3, 3, 2);
          } else {
            if (buffed) {
              rects = [{ r: 0, c: 0, h: GRID_SIZE, w: GRID_SIZE }];
            } else {
              let bestScore = -1;
              let bestTie = -1;
              let bestPair = null;
              for (let r5 = 0; r5 <= GRID_SIZE - 5; r5++) {
                for (let c5 = 0; c5 <= GRID_SIZE - 5; c5++) {
                  const occ5 = countOccupiedInRect(r5, c5, 5, 5);
                  const tie5 = Math.random();
                  for (let r3 = 0; r3 <= GRID_SIZE - 3; r3++) {
                    for (let c3 = 0; c3 <= GRID_SIZE - 3; c3++) {
                      const overlaps = !(r5 + 5 <= r3 || r5 >= r3 + 3 || c5 + 5 <= c3 || c5 >= c3 + 3);
                      if (overlaps) continue;
                      const score = occ5 + countOccupiedInRect(r3, c3, 3, 3);
                      const tie = tie5 + Math.random();
                      if (score > bestScore || (score === bestScore && tie > bestTie)) {
                        bestScore = score;
                        bestTie = tie;
                        bestPair = [
                          { r: r5, c: c5, h: 5, w: 5 },
                          { r: r3, c: c3, h: 3, w: 3 }
                        ];
                      }
                    }
                  }
                }
              }
              rects = bestPair || pickBestFireRects(5, 5, 1);
            }
            state.freeRefreshes += 1;
            bonusBadge = tr().bonusRefresh;
            scheduleSaveProgress();
          }
          const seen = new Set();
          const occCells = [];
          const allRectCells = [];
          for (const rc of rects) {
            for (let r = rc.r; r < rc.r + rc.h; r++) {
              for (let c = rc.c; c < rc.c + rc.w; c++) {
                const key = `${r},${c}`;
                if (seen.has(key)) continue;
                seen.add(key);
                allRectCells.push({ r, c });
                if (state.grid[r][c] !== -1) occCells.push({ r, c });
              }
            }
          }
          cells = occCells.length > 0 ? occCells : allRectCells;
          state.dragonCine = {
            ...base,
            dur: getDragonCineDuration(rec.level, 0.15),
            cells,
            rect: rects[0] || null,
            rects,
            bonusBadge,
            burnedCount: 0,
            embers: []
          };
          sound.playDragonWhoosh(stage);
          triggerShake(9 + stage * 4, 0.65);
        } else {
          // Lightning Dragon:
          // Baby: 7 occupied | Young: 13 occupied | Adult: 24 occupied. Ban: +5 occupied!
          const strikeCount = (stage === 2 ? 24 : stage === 1 ? 13 : 7) + (buffed ? 5 : 0);
          const cells = pickRandomOccupiedCells(strikeCount);
          state.dragonCine = {
            ...base,
            dur: getDragonCineDuration(rec.level, 0.12),
            zones: [],
            cells,
            struckIdx: 0,
            bolts: [],
            flashAlpha: 0,
            clouds: Array.from({ length: 7 + stage * 2 }, (_, i) => ({
              x: (i / (6 + stage * 2)) * layout.w + (Math.random() - 0.5) * 40,
              y: Math.random() * layout.stageH * 0.9,
              r: 68 + Math.random() * 58 + stage * 14
            }))
          };
          sound.playThunderStrike(stage);
          triggerShake(10 + stage * 4, 0.7);
        }
      }

      function startEggHatchSequence() {
        if (state.hatchAnim || state.dragonCine) return;
        if (state.introPhase && state.introPhase !== 'NONE') return;
        const chosen = pickWeightedDragon();
        state.hatchAnim = {
          t: 0,
          dur: 0.92,
          lastCrack: 0,
          hatchedPet: chosen
        };
        state.eggFlash = 0.72;
        triggerShake(7, 0.35);
        sound.playCrack(1);
      }

      function finishEggHatch() {
        const h = state.hatchAnim;
        if (!h) return;
        const pet = h.hatchedPet;
        state.hatchAnim = null;

        state.eggTotalHatched += 1;
        state.eggMaxCharge = getEggMaxCharge();
        state.eggCharge = 0;
        state.eggDisplayCharge = 0;
        addGold(pet.bonusGold);
        addScore(100);
        awardHeroExp(10, false);
        saveProgress();

        sound.playHatch();
        state.shockwaves.push({ x: layout.eggX, y: layout.eggY, r: 14, maxR: layout.w * 0.72, color: pet.ring, t: 0, dur: 0.68 });
        spawnParticlesAt(layout.eggX, layout.eggY, ['#FFFFFF', pet.core, pet.ring, pet.accent], 48, 120);

        startDragonPowerCinematic(pet, true, rollEggDragonStage());
      }

      function updateDragonCinematic(dt) {
        const dc = state.dragonCine;
        if (!dc) return;

        if (dc.hitStop > 0) {
          dc.hitStop = Math.max(0, dc.hitStop - dt);
          return;
        }

        const stepDt = dc.fastSkip ? dt * 8.0 : dt;
        dc.t += stepDt;
        const u = Math.min(1, dc.t / dc.dur);
        const pet = dc.pet;
        const stage = dc.stage || 0;

        if (pet.id === 'water_dragon') {
          // Vertical Tsunami surges down chosen COLUMNS! (Synced smoothly to longer cinematic window)
          dc.cols.forEach((colIdx, wi) => {
            const delayU = wi * 0.07;
            const wu = (u - (0.18 + delayU)) / 0.36;
            if (wu >= 0 && wi === 0 && !dc.waveSfxPlayed) {
              dc.waveSfxPlayed = true;
              sound.playTsunami(stage);
            }
            if (wu >= 0 && wu <= 1.05) {
              const dir = wi % 2 === 0 ? 1 : -1;
              const frontRow = dir === 1 ? Math.floor(wu * GRID_SIZE) : Math.floor((1 - wu) * GRID_SIZE);
              for (let r = 0; r < GRID_SIZE; r++) {
                const passed = dir === 1 ? r <= frontRow : r >= frontRow;
                if (passed && !dc.sweptCols[wi].has(r)) {
                  dc.sweptCols[wi].add(r);
                  const pt = cellCenter(r, colIdx);
                  spawnParticlesAt(pt.x, pt.y, ['#E8FCFF', '#3AD4FF', '#0C79E0', '#FFFFFF'], 9 + stage * 3, 105);
                  const cleared = clearCellForDragon(r, colIdx, ['#E8FCFF', '#32CCFF', '#0B63CC'], 0, 'rgba(32, 188, 255, 0.55)', 12);
                  if (cleared) dc.clearedCount += 1;
                }
              }
            }
          });
          // Horizontal Tsunami surges across chosen ROWS (Young/Adult)!
          (dc.rows || []).forEach((rowIdx, wi) => {
            const delayU = wi * 0.07;
            const wu = (u - (0.26 + delayU)) / 0.36;
            if (wu >= 0 && wu <= 1.05) {
              const dir = wi % 2 === 0 ? 1 : -1;
              const frontCol = dir === 1 ? Math.floor(wu * GRID_SIZE) : Math.floor((1 - wu) * GRID_SIZE);
              for (let c = 0; c < GRID_SIZE; c++) {
                const passed = dir === 1 ? c <= frontCol : c >= frontCol;
                if (passed && !dc.sweptRows[wi].has(c)) {
                  dc.sweptRows[wi].add(c);
                  const pt = cellCenter(rowIdx, c);
                  spawnParticlesAt(pt.x, pt.y, ['#E8FCFF', '#3AD4FF', '#0C79E0', '#FFFFFF'], 9 + stage * 3, 105);
                  const cleared = clearCellForDragon(rowIdx, c, ['#E8FCFF', '#32CCFF', '#0B63CC'], 0, 'rgba(32, 188, 255, 0.55)', 12);
                  if (cleared) dc.clearedCount += 1;
                }
              }
            }
          });
          // Helaine Bonus: Sweeping diagonal hydro slashes!
          dc.diagonals.forEach((diag, di) => {
            const du = (u - (0.34 + di * 0.08)) / 0.30;
            if (du >= 0 && du <= 1.08) {
              const limit = Math.floor(du * diag.length);
              for (let i = 0; i <= limit && i < diag.length; i++) {
                if (!dc.sweptDiags[di].has(i)) {
                  dc.sweptDiags[di].add(i);
                  const cell = diag[i];
                  const pt = cellCenter(cell.r, cell.c);
                  spawnParticlesAt(pt.x, pt.y, ['#FFFFFF', '#98F2FF', '#1CA4FF'], 10, 110);
                  const cleared = clearCellForDragon(cell.r, cell.c, ['#FFFFFF', '#98F2FF', '#1285F5'], 0, 'rgba(110, 232, 255, 0.7)', 12);
                  if (cleared) dc.clearedCount += 1;
                }
              }
            }
          });
        } else if (pet.id === 'air_dragon') {
          // AD-ONLY Air Cyclone sweeps center 4x4 (Baby), 6x6 (Young), or FULL 8x8 (Adult)!
          const liftStart = dc.dur * 0.19;
          const liftSpan = dc.dur * 0.54;
          dc.targets.forEach((cell, idx) => {
            const triggerT = liftStart + (idx / Math.max(1, dc.targets.length)) * liftSpan;
            if (dc.t >= triggerT && !dc.lifted.has(idx)) {
              dc.lifted.add(idx);
              const val = state.grid[cell.r][cell.c];
              if (val !== -1) {
                if (dc.clearedByColor && val >= 0) {
                  const elemIdx = val === 5 ? 4 : val;
                  if (elemIdx >= 0 && elemIdx < DRAGON_GEM_COUNT) {
                    dc.clearedByColor[elemIdx] += 1;
                  }
                }
                const pt = cellCenter(cell.r, cell.c);
                const bcx = layout.boardX + layout.boardW / 2;
                const bcy = layout.boardY + layout.boardW / 2;
                state.grid[cell.r][cell.c] = -1;
                state.vortexBlocks.push({
                  color: val,
                  angle: Math.atan2(pt.y - bcy, pt.x - bcx),
                  radius: Math.max(10, Math.hypot(pt.x - bcx, pt.y - bcy)),
                  cx: bcx,
                  cy: bcy,
                  yOffset: 0,
                  rot: 0,
                  spin: (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 6),
                  t: 0,
                  dur: 0.85
                });
                spawnParticlesAt(pt.x, pt.y, ['#FFFFFF', '#CFE2FF', '#7DA4DB'], 7 + stage * 2, 95);
                sound.playWindPop();
                dc.clearedCount += 1;

                // Free tutorial Air Dragon gift: send real EXP orbs to BOTH Air Dragon & Hero!
                // If Air Dragon is already LV.50, redirect its share to Hero at 1/5 rate.
                if (dc.isIntroGift) {
                  const heroTargetX = layout.eggX;
                  const heroTargetY = Math.max(layout.headerH + 18, layout.eggY - 26);
                  const sideH = pt.x < layout.w / 2 ? -1 : 1;
                  const airMaxed = isDragonMaxLevel('air_dragon');
                  const barTarget = layout.dragonBars && layout.dragonBars.air_dragon;
                  if (barTarget && !airMaxed) {
                    const endD = { x: barTarget.gx, y: barTarget.gy };
                    const cpD = {
                      x: Math.min(layout.w - 14, pt.x + (endD.x - pt.x) * 0.55 + 24 + Math.random() * 28),
                      y: Math.min(pt.y, endD.y) + (pt.y - endD.y) * 0.25 - 10 + Math.random() * 34
                    };
                    state.orbs.push({
                      target: 'dragon',
                      petId: 'air_dragon',
                      exp: 2,
                      sx: pt.x, sy: pt.y, cx: cpD.x, cy: cpD.y, ex: endD.x, ey: endD.y,
                      color: '#DCEEFF', coreColor: '#7CA3CC', t: 0, dur: 0.44 + Math.random() * 0.12, trail: []
                    });
                    dc.airOrbExpQueued = (dc.airOrbExpQueued || 0) + 2;
                  } else if (airMaxed) {
                    state.orbs.push({
                      target: 'hero',
                      exp: 2 / 5,
                      sx: pt.x, sy: pt.y,
                      cx: (pt.x + heroTargetX) * 0.5 + sideH * (34 + Math.random() * 38),
                      cy: Math.min(pt.y, heroTargetY) - 6 + Math.random() * 42,
                      ex: heroTargetX, ey: heroTargetY,
                      color: '#FFF0A6', coreColor: '#F2B93B', t: 0, dur: 0.46 + Math.random() * 0.12, trail: []
                    });
                    dc.heroOrbExpQueued = (dc.heroOrbExpQueued || 0) + (2 / 5);
                  }
                  state.orbs.push({
                    target: 'hero',
                    exp: 1,
                    sx: pt.x, sy: pt.y,
                    cx: (pt.x + heroTargetX) * 0.5 + sideH * (38 + Math.random() * 44),
                    cy: Math.min(pt.y, heroTargetY) - 8 + Math.random() * 48,
                    ex: heroTargetX, ey: heroTargetY,
                    color: '#FFF0A6', coreColor: '#F2B93B', t: -0.04, dur: 0.48 + Math.random() * 0.14, trail: []
                  });
                  dc.heroOrbExpQueued = (dc.heroOrbExpQueued || 0) + 1;
                }
              }
            }
          });
          // Replace the stale trap tray (lone 3x3) right as the board empties so the player immediately sees 3 bright easy blocks!
          if (dc.isIntroGift && !dc.trayReplaced && dc.lifted.size >= dc.targets.length) {
            dc.trayReplaced = true;
            state.introEasyUntil = Date.now() + 75000;
            refillTray(false);
            syncIntroHUD();
          }
          for (const wl of dc.windLines) {
            wl.angle += wl.speed * dt;
          }
        } else if (pet.id === 'earth_dragon') {
          if (u >= 0.44 && !dc.detonated) {
            dc.detonated = true;
            dc.hitStop = 0.055;
            sound.playEarthImpact(stage);
            triggerShake(16 + stage * 4, 0.58);
            const bc = dc.boardCenter;
            state.shockwaves.push({ x: bc.x, y: bc.y, r: 10, maxR: layout.cellSize * (3.2 + stage * 1.1), color: '#62E89B', t: 0, dur: 0.55 });

            // Explode completeLines: originally filled cells clear & count; newly filled empty cells ONLY explode visually!
            const visualFilledEmpty = new Set();
            for (const line of dc.completeLines) {
              for (const p of line.cells) {
                if (state.grid[p.r][p.c] !== -1) {
                  const cleared = clearCellForDragon(p.r, p.c, ['#9CFFBD', '#2AD46F', '#E3B75A', '#FFFFFF'], 0, 'rgba(98, 232, 155, 0.65)', 14);
                  if (cleared) dc.clearedCount += 1;
                } else {
                  const key = `${p.r},${p.c}`;
                  if (!visualFilledEmpty.has(key)) {
                    visualFilledEmpty.add(key);
                    const pt = cellCenter(p.r, p.c);
                    spawnBlockParticles(p.r, p.c, 2, 10);
                    spawnParticlesAt(pt.x, pt.y, ['#9CFFBD', '#2AD46F', '#E3B75A', '#FFFFFF'], 6, 95);
                    state.scorchedCells.push({ r: p.r, c: p.c, alpha: 0.92, color: 'rgba(98, 232, 155, 0.65)' });
                  }
                }
              }
            }

            if (dc.bonusBadge) {
              addFloatingText(dc.bonusBadge, bc.x, bc.y - 36, '#A6FFD0', 18, '');
            }

            const shardCount = 28 + stage * 18;
            for (let i = 0; i < shardCount; i++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 90 + Math.random() * 270;
              dc.shards.push({
                x: bc.x + (Math.random() - 0.5) * layout.cellSize * 3,
                y: bc.y + (Math.random() - 0.5) * layout.cellSize * 2,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 90,
                size: 5 + Math.random() * 9,
                rot: Math.random() * Math.PI,
                vRot: (Math.random() - 0.5) * 14,
                t: 0,
                dur: 0.75 + Math.random() * 0.4,
                color: i % 3 === 0 ? '#74F0A0' : i % 2 === 0 ? '#C9A452' : '#2C4A33'
              });
            }
          }
          for (let i = dc.shards.length - 1; i >= 0; i--) {
            const s = dc.shards[i];
            s.t += dt;
            s.vy += 620 * dt;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.rot += s.vRot * dt;
            if (s.t >= s.dur) dc.shards.splice(i, 1);
          }
        } else if (pet.id === 'fire_dragon') {
          const burnStart = 0.22;
          const burnEnd = 0.76;
          if (u >= burnStart && dc.burnedCount < dc.cells.length) {
            const frac = Math.min(1, (u - burnStart) / (burnEnd - burnStart));
            const targetIdx = Math.min(dc.cells.length, Math.ceil(frac * dc.cells.length));
            while (dc.burnedCount < targetIdx) {
              const cell = dc.cells[dc.burnedCount++];
              const pt = cellCenter(cell.r, cell.c);
              const cleared = clearCellForDragon(cell.r, cell.c, ['#FFF1A6', '#FF8021', '#E62E0D', '#3D150D'], 0, 'rgba(255, 92, 26, 0.78)', 14);
              if (cleared) dc.clearedCount += 1;
              if (dc.burnedCount === 1 || dc.burnedCount % (stage === 2 ? 6 : 2) === 0) {
                sound.playFireBreath(stage);
                triggerShake(10 + stage * 3, 0.26);
                state.shockwaves.push({ x: pt.x, y: pt.y, r: 8, maxR: layout.cellSize * (1.8 + stage * 0.6), color: '#FF7029', t: 0, dur: 0.42 });
              }
              for (let i = 0; i < 4 + stage; i++) {
                dc.embers.push({
                  x: pt.x + (Math.random() - 0.5) * layout.cellSize,
                  y: pt.y + (Math.random() - 0.5) * layout.cellSize,
                  vx: (Math.random() - 0.5) * 60,
                  vy: -70 - Math.random() * 140,
                  size: 2.5 + Math.random() * 5,
                  smoke: i === 0,
                  t: 0,
                  dur: 0.7 + Math.random() * 0.5
                });
              }
            }
            if (stage === 2 && dc.bonusBadge && dc.burnedCount === dc.cells.length) {
              addFloatingText(dc.bonusBadge, layout.boardX + layout.boardW / 2, layout.boardY + layout.boardW * 0.4, '#FFE078', 18, '');
            }
          }
          for (let i = dc.embers.length - 1; i >= 0; i--) {
            const em = dc.embers[i];
            em.t += dt;
            em.x += em.vx * dt + Math.sin(em.t * 8 + i) * 14 * dt;
            em.y += em.vy * dt;
            if (em.t >= em.dur) dc.embers.splice(i, 1);
          }
        } else if (pet.id === 'lightning_dragon') {
          dc.flashAlpha = Math.max(0, dc.flashAlpha - dt * 3.8);
          const strikeWindowStart = 0.2;
          const strikeWindowEnd = 0.76;
          if (u >= strikeWindowStart && dc.struckIdx < dc.cells.length) {
            const frac = Math.min(1, (u - strikeWindowStart) / (strikeWindowEnd - strikeWindowStart));
            const targetIdx = Math.min(dc.cells.length, Math.ceil(frac * dc.cells.length));
            while (dc.struckIdx < targetIdx) {
              const cell = dc.cells[dc.struckIdx++];
              const pt = cellCenter(cell.r, cell.c);
              const startX = pt.x + (Math.random() - 0.5) * 120;
              dc.bolts.push({
                pts: makeLightningBoltPoints(startX, -20, pt.x, pt.y, 4, 46),
                fork: Math.random() < 0.72 ? makeLightningBoltPoints(pt.x, pt.y - 70, pt.x + (Math.random() - 0.5) * 76, pt.y + 12, 3, 28) : null,
                t: 0,
                dur: 0.22 + Math.random() * 0.14
              });
              const cleared = clearCellForDragon(cell.r, cell.c, ['#FFFFFF', '#FFF3A8', '#FFD429', '#FFE97A'], 0, 'rgba(255, 224, 96, 0.72)', 11);
              if (cleared) dc.clearedCount += 1;
              if (dc.struckIdx === 1 || dc.struckIdx % (stage === 2 ? 4 : 2) === 0) {
                dc.flashAlpha = 0.45 + stage * 0.12;
                sound.playZap(stage);
                triggerShake(12 + stage * 3, 0.26);
                state.shockwaves.push({ x: pt.x, y: pt.y, r: 8, maxR: layout.cellSize * 2.1, color: '#FFE066', t: 0, dur: 0.36 });
              }
            }
          }
          for (let i = dc.bolts.length - 1; i >= 0; i--) {
            dc.bolts[i].t += dt;
            if (dc.bolts[i].t >= dc.bolts[i].dur) dc.bolts.splice(i, 1);
          }
        }

        if (u >= 1) {
          const totalCleared = dc.clearedCount;
          const petId = dc.pet.id;
          const petName = tr().dragonNames[petId] || dc.pet.enName;
          const petRing = dc.pet.ring;
          const wasAd = dc.fromAd;
          const wasIntroGift = Boolean(dc.isIntroGift);
          state.dragonCine = null;
          state.eggPulse = 0.95;
          state.eggFlash = 0.72;
          spawnParticlesAt(layout.eggX, layout.eggY, ['#FFFFFF', dc.pet.core, petRing], 22, 90);

          if (wasIntroGift) {
            // Free onboarding Air Dragon gift: keep collection unlocks (unlockedPets), quests,
            // achievements, stats, lastDragonId, gold, and score clean, while giving real EXP flow
            // to BOTH the Air Dragon (pendingDragonExp / bar flash if locked) and the Hero!
            state.introPhase = 'TOUR_HERO';
            state.introDone = true;
            state.introGuestMode = !hasActiveAuthUser();
            state.introEasyUntil = Date.now() + 75000; // 75s of small, easy pieces
            state.hintMove = null;
            state.drag = null;
            state.returning = null;
            state.gameOverDelay = 0;
            state.combo = 0;
            state.comboBestRank = 0;
            state.streakTurnsLeft = 0;

            const expectedAirExp = totalCleared * 2;
            const airRem = Math.max(0, expectedAirExp - (dc.airOrbExpQueued || 0));
            if (airRem > 0 && state.unlockedPets && state.unlockedPets.air_dragon) {
              if (isDragonMaxLevel('air_dragon')) {
                awardHeroExp(airRem / 5, false);
              } else {
                state.runDragonExp = (Number(state.runDragonExp) || 0) + airRem;
                if (!state.runDragonExpById || typeof state.runDragonExpById !== 'object') state.runDragonExpById = {};
                state.runDragonExpById.air_dragon = (Number(state.runDragonExpById.air_dragon) || 0) + airRem;
                awardDragonExp('air_dragon', airRem, false);
                if (!state.dragonBarFlash) state.dragonBarFlash = {};
                state.dragonBarFlash.air_dragon = 1.0;
                if (!state.dragonBarGain) state.dragonBarGain = {};
                const prevAirGain = state.dragonBarGain.air_dragon;
                state.dragonBarGain.air_dragon = {
                  amount: (prevAirGain && prevAirGain.timer > 0 ? prevAirGain.amount : 0) + airRem,
                  timer: 1.15
                };
              }
            }

            const expectedHeroExp = Math.max(totalCleared, 12);
            const heroRem = Math.max(0, expectedHeroExp - (dc.heroOrbExpQueued || 0));
            if (heroRem > 0) {
              awardHeroExp(heroRem, false);
            }

            if (!dc.trayReplaced) {
              refillTray(false);
            }
            saveProgress();
            syncIntroHUD();

            const airShort = (tr().dragonNames.air_dragon || 'Air').split(' ')[0];
            const heroShort = HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name;
            const xpParts = [];
            if (expectedAirExp > 0) xpParts.push(`+${expectedAirExp} ${airShort}`);
            if (expectedHeroExp > 0) xpParts.push(`+${expectedHeroExp} ${heroShort}`);
            addFloatingText(
              xpParts.length > 0 ? xpParts.join(' · ') : (totalCleared > 0 ? tr().blocksCleared(totalCleared) : petName),
              layout.boardX + layout.boardW / 2,
              layout.boardY + layout.boardW * 0.38,
              petRing,
              17,
              tr().introAllClearTitle || 'ALL CLEAR!'
            );
            return;
          }

          state.lastDragonId = petId;

          // Balanced 1-50 EXP pacing (45 days × 2-3 hrs/day => 300,000 total EXP):
          // - Ad Air Dragon: 0 Gold, Legendary combo + All Clear score, white blocks x20 EXP (max 20 blocks => 400 base EXP)
          // - Unified 200G Summon & Egg Hatch (dc.stage):
          //   Base XP per counted block to summoned dragon: Baby 3, Young 4, Adult 8
          //   Color-owner bonus per counted block: Baby 1, Young 1, Adult 2 (locked owner rolls to summoned dragon)
          const isAdAir = Boolean(wasAd && petId === 'air_dragon');
          const shares = new Map();
          const addShare = (pid, amt) => {
            if (amt <= 0) return;
            shares.set(pid, (shares.get(pid) || 0) + amt);
          };
          let expGain = 0;

          if (isAdAir) {
            // 0 Gold! White (Air) blocks only: max 20 blocks × 20 EXP = 400 base EXP
            const whiteCleared = Math.min(20, (dc.clearedByColor && dc.clearedByColor[4]) || 0);
            expGain = whiteCleared * 20;
            if (expGain > 0) addShare('air_dragon', expGain);

            // Force LEGENDARY combo + All Clear score bonus
            state.combo = 7;
            state.comboBestRank = 6;
            state.streakTurnsLeft = 3;
            trackQuestAndAchievements('combo_great', 1);
            trackQuestAndAchievements('combo_legend', 1);
            const legTier = getComboTier(7, 2, 0);
            if (legTier) {
              state.comboBanner = {
                title: legTier.title,
                sub: tr().comboLabel(7, getComboMultiplier(7), 0),
                colorTop: legTier.top,
                colorBot: legTier.bot,
                glow: legTier.glow,
                size: legTier.size,
                t: 0,
                dur: 1.5
              };
              sound.playComboSting(6, 7, false);
            }
            const allClearMult = getComboMultiplier(7);
            const allClearScore = totalCleared > 0 ? 800 * Math.max(1, Math.floor(allClearMult * 0.5)) : 0;
            if (allClearScore > 0) addScore(allClearScore);
            awardHeroExp(10 + Math.round(expGain * 0.15), false);
          } else {
            // Shared rule for both 200G summon and egg hatch (board removal remains uncapped)
            const { countedTotal, countedByColor } = computeCappedDragonCounts(
              petId, dc.stage, Boolean(dc.buffed), totalCleared, dc.clearedByColor
            );
            const baseRate = dc.stage === 2 ? 8 : dc.stage === 1 ? 4 : 3;
            const colorBonusRate = dc.stage === 2 ? 2 : 1;
            if (countedTotal > 0) {
              const baseAmt = countedTotal * baseRate;
              expGain += baseAmt;
              addShare(petId, baseAmt);
              for (let cIdx = 0; cIdx < DRAGON_GEM_COUNT; cIdx++) {
                const cnt = countedByColor[cIdx] || 0;
                if (cnt <= 0) continue;
                const ownerPetId = GEMS[cIdx].petId;
                const bonusAmt = cnt * colorBonusRate;
                expGain += bonusAmt;
                const recipient = (ownerPetId === petId || state.unlockedPets[ownerPetId]) ? ownerPetId : petId;
                addShare(recipient, bonusAmt);
              }
            }
            awardHeroExp(10 + Math.round(expGain * 0.12), false);

            const ptsPerBlock = dc.stage === 2 ? 12 : dc.stage === 1 ? 10 : 8;
            const dragonScore = countedTotal > 0 ? (120 + countedTotal * ptsPerBlock) : 0;
            if (dragonScore > 0) addScore(dragonScore);
          }

          const xpSummaryParts = [];
          let redirectedHeroExp = 0;
          const orbOriginX = layout.boardX + layout.boardW / 2;
          const orbOriginY = layout.boardY + layout.boardW * 0.45;
          const heroTargetX = layout.eggX;
          const heroTargetY = Math.max(layout.headerH + 18, layout.eggY - 26);
          const spawnVisualExpOrbs = (pid, totalAmt, orbColor, coreColor, countHint = 0) => {
            if (!totalAmt || totalAmt <= 0) return;
            const bRect = layout.dragonBars && layout.dragonBars[pid];
            const ex = bRect ? bRect.gx : (layout.w - 38);
            const ey = bRect ? bRect.gy : (layout.headerH + 56);
            const nOrbs = Math.max(2, Math.min(8, countHint || Math.round(Math.sqrt(totalAmt) * 0.75) + 2));
            for (let k = 0; k < nOrbs; k++) {
              const jx = (Math.random() - 0.5) * layout.boardW * 0.44;
              const jy = (Math.random() - 0.5) * layout.boardW * 0.34;
              const sx = orbOriginX + jx;
              const sy = orbOriginY + jy;
              const cpX = Math.min(layout.w - 14, sx + (ex - sx) * 0.55 + (Math.random() - 0.2) * 56);
              const cpY = Math.min(sy, ey) - 18 + Math.random() * 48;
              state.orbs.push({
                target: 'dragon',
                visualOnly: true,
                petId: pid,
                exp: k === nOrbs - 1 ? totalAmt : 0,
                sx, sy, cx: cpX, cy: cpY, ex, ey,
                color: orbColor,
                coreColor,
                t: -k * 0.055,
                dur: 0.52 + Math.random() * 0.16,
                trail: []
              });
            }
          };

          let totalHeroOrbShown = 0;
          for (const [pid, amt] of shares.entries()) {
            const safeAmt = Math.max(0, Math.round(Number(amt) || 0));
            if (safeAmt <= 0) continue;
            if (isDragonMaxLevel(pid)) {
              redirectedHeroExp += safeAmt / 5;
              continue;
            }
            const actualAmt = Math.round(isDragonBuffed(pid) ? amt * 1.1 : amt);
            if (PET_MAP[pid]) {
              state.runDragonExp = (Number(state.runDragonExp) || 0) + actualAmt;
              if (!state.runDragonExpById || typeof state.runDragonExpById !== 'object') state.runDragonExpById = {};
              state.runDragonExpById[pid] = (Number(state.runDragonExpById[pid]) || 0) + actualAmt;
            }
            awardDragonExp(pid, amt, false);
            if (!state.dragonBarFlash) state.dragonBarFlash = {};
            state.dragonBarFlash[pid] = 1.0;
            if (!state.dragonBarGain) state.dragonBarGain = {};
            const prevG = state.dragonBarGain[pid];
            state.dragonBarGain[pid] = {
              amount: (prevG && prevG.timer > 0 ? prevG.amount : 0) + actualAmt,
              timer: 1.55
            };
            const pMeta = PET_MAP[pid];
            spawnVisualExpOrbs(
              pid,
              actualAmt,
              (pMeta && (pMeta.ring || pMeta.color)) || '#FFE066',
              (pMeta && pMeta.color) || '#FFFFFF',
              Math.max(3, Math.min(8, Math.ceil(totalCleared / 5)))
            );
            const dShort = (tr().dragonNames[pid] || (pMeta && pMeta.enName) || pid).split(' ')[0];
            xpSummaryParts.push(`+${actualAmt} ${dShort}`);
          }
          if (redirectedHeroExp > 0) {
            awardHeroExp(redirectedHeroExp, false);
            totalHeroOrbShown += Math.round(redirectedHeroExp);
            const heroShort = HEROES[state.selectedHero === 'ban' ? 'ban' : 'helaine'].name;
            const roundedHero = Math.round(redirectedHeroExp);
            if (roundedHero > 0) xpSummaryParts.push(`+${roundedHero} ${heroShort}`);
          }
          // Send matching golden EXP orbs toward the Hero crest as well
          const heroGainOrbs = totalHeroOrbShown > 0 ? 4 : (expGain > 0 ? 3 : 0);
          for (let hk = 0; hk < heroGainOrbs; hk++) {
            const sx = orbOriginX + (Math.random() - 0.5) * layout.boardW * 0.36;
            const sy = orbOriginY + (Math.random() - 0.5) * layout.boardW * 0.28;
            const sideH = sx < layout.w / 2 ? -1 : 1;
            state.orbs.push({
              target: 'hero',
              visualOnly: true,
              exp: 0,
              sx, sy,
              cx: (sx + heroTargetX) * 0.5 + sideH * (28 + Math.random() * 34),
              cy: Math.min(sy, heroTargetY) - 10 + Math.random() * 36,
              ex: heroTargetX, ey: heroTargetY,
              color: '#FFF0A6', coreColor: '#F2B93B',
              t: -0.06 - hk * 0.06,
              dur: 0.54 + Math.random() * 0.14,
              trail: []
            });
          }
          saveProgress();

          // If summoned via Ad (Air Dragon), refresh tray with guaranteed playable pieces so player resumes smoothly!
          if (wasAd) {
            refillTray(false);
          }

          addFloatingText(
            totalCleared > 0 ? tr().blocksCleared(totalCleared) : petName,
            layout.boardX + layout.boardW / 2,
            layout.boardY + layout.boardW * 0.38,
            petRing,
            17,
            xpSummaryParts.length > 0 ? xpSummaryParts.join(' · ') : tr().returnedToEgg
          );
          if (state.modal === 'NONE' && !hasAnyValidMove()) {
            triggerGameOverSoon();
          }
        }
      }

