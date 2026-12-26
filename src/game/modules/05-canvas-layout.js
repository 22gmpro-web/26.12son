      // =========================================================================
      // 3. CANVAS, LAYOUT & 3D JEWEL SPRITE CACHE
      // =========================================================================
      const canvas = document.getElementById('gameCanvas');
      const ctx = canvas.getContext('2d');

      const layout = {
        w: 405,
        h: 720,
        dpr: 1,
        safeTop: 0,
        safeBottom: 0,
        safeLeft: 0,
        safeRight: 0,
        headerTop: 0,
        headerCenterY: 24,
        headerH: 48,
        stageH: 174,
        eggX: 202.5,
        eggY: 94,
        eggRadius: 31,
        barX: 80,
        barY: 146,
        barW: 245,
        barH: 14,
        boardX: 20,
        boardY: 180,
        boardW: 365,
        boardPad: 9,
        cellGap: 3,
        cellSize: 40,
        powerY: 548,
        powerH: 46,
        powerBtns: [], // [{ id, x, y, w, h, cost, label }]
        dockY: 604,
        dockH: 104,
        slots: [],
        albumBtn: { x: 0, y: 0, r: 17 },
        soundBtn: { x: 0, y: 0, r: 17 },
        restartBtn: { x: 0, y: 0, r: 17 },
        promoBtn: { x: 0, y: 0, w: 58, h: 20 },
        shopBtn: { x: 0, y: 0, w: 58, h: 20 },
        adminBtn: { x: 0, y: 0, w: 58, h: 20 },
        adAirBtn: null,
        reviveTokenBtn: null,
        buyReviveBtn: null,
        continueBtn: null,
        gameOverBtn: { x: 0, y: 0, w: 0, h: 0 },
        albumModal: { x: 0, y: 0, w: 0, h: 0, closeBtn: { x: 0, y: 0, r: 18 }, cards: [] },
        adminModal: { x: 0, y: 0, w: 0, h: 0, closeBtn: { x: 0, y: 0, r: 16 }, btns: [] },
        hatchOverlayBtn: { x: 0, y: 0, w: 0, h: 0 }
      };

      const gemSprites = new Map();
      const stylePreviewSprites = new Map();
      const BLOCK_STYLE_STORAGE_KEY = 'blok8x8_block_style_v2';
      const BLOCK_STYLE_CHOSEN_KEY = 'blok8x8_block_style_chosen_v1';
      const BLOCK_STYLES = [
        { id: 'classic', label: 'CLASSIC', previewGemIdx: 0 },
        { id: 'gem',     label: 'GEM',     previewGemIdx: 0 },
        { id: 'jelly',   label: 'JELLY',   previewGemIdx: 1 },
        { id: 'royal',   label: 'ROYAL',   previewGemIdx: 2 },
        { id: 'arcane',  label: 'ARCANE',  previewGemIdx: 3 },
        { id: 'pure',    label: 'PURE',    previewGemIdx: 0 },
        { id: 'soft',    label: 'SOFT',    previewGemIdx: 0 },
        { id: 'element', label: 'ELEMENT', previewGemIdx: 0 },
        { id: 'neon',    label: 'NEON',    previewGemIdx: 1 }
      ];
      function normalizeBlockStyle(val) {
        return BLOCK_STYLES.some((s) => s.id === val) ? val : 'classic';
      }
      function loadBlockStylePref() {
        try {
          return normalizeBlockStyle(localStorage.getItem(BLOCK_STYLE_STORAGE_KEY));
        } catch (_) {
          return 'classic';
        }
      }
      function loadBlockStyleChosenPref() {
        try {
          return localStorage.getItem(BLOCK_STYLE_CHOSEN_KEY) === '1';
        } catch (_) {
          return false;
        }
      }
      let blockStyleChosenCache = loadBlockStyleChosenPref();
      function hasChosenBlockStyle() {
        if (blockStyleChosenCache) return true;
        try {
          if (typeof state === 'object' && state && state.blockStyleChosen) return true;
        } catch (_) {}
        return loadBlockStyleChosenPref();
      }
      function markBlockStyleChosen() {
        blockStyleChosenCache = true;
        try {
          if (typeof state === 'object' && state) state.blockStyleChosen = true;
        } catch (_) {}
        try { localStorage.setItem(BLOCK_STYLE_CHOSEN_KEY, '1'); } catch (_) {}
      }
      let activeBlockStyle = loadBlockStylePref();

      function roundRectPath(c, x, y, w, h, r) {
        const rad = Math.min(r, w / 2, h / 2);
        c.beginPath();
        c.moveTo(x + rad, y);
        c.arcTo(x + w, y, x + w, y + h, rad);
        c.arcTo(x + w, y + h, x, y + h, rad);
        c.arcTo(x, y + h, x, y, rad);
        c.arcTo(x, y, x + w, y, rad);
        c.closePath();
      }

      function getOctagonPts(x, y, s, ch) {
        return [
          [x + ch, y],
          [x + s - ch, y],
          [x + s, y + ch],
          [x + s, y + s - ch],
          [x + s - ch, y + s],
          [x + ch, y + s],
          [x, y + s - ch],
          [x, y + ch]
        ];
      }

      function tracePoly(c, pts) {
        c.beginPath();
        c.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
        c.closePath();
      }

      function drawGemGlint(c, cx, cy, r) {
        const bloom = c.createRadialGradient(cx, cy, 0.1, cx, cy, r * 1.55);
        bloom.addColorStop(0, 'rgba(255, 255, 255, 1)');
        bloom.addColorStop(0.26, 'rgba(255, 255, 255, 0.62)');
        bloom.addColorStop(1, 'rgba(255, 255, 255, 0)');
        c.fillStyle = bloom;
        c.beginPath();
        c.arc(cx, cy, r * 1.55, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#FFFFFF';
        c.beginPath();
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r * 1.25 : r * 0.15;
          const a = (i * Math.PI) / 4;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad;
          if (i === 0) c.moveTo(px, py);
          else c.lineTo(px, py);
        }
        c.closePath();
        c.fill();
      }

      function drawJokerStar(g, cx, cy, s, tint) {
        const sr = s * 0.21;
        g.save();
        g.shadowColor = tint || 'rgba(255, 255, 255, 0.85)';
        g.shadowBlur = Math.max(3, s * 0.12);
        g.fillStyle = '#FFFFFF';
        g.beginPath();
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? sr : sr * 0.34;
          const a = (i * Math.PI) / 4 - Math.PI / 2;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad;
          if (i === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.closePath();
        g.fill();
        g.restore();
      }

      // Style 1: Clean Plain Faceted Crystal (inspired by Asscher/radiant-cut ruby reference)
      function buildStyleGem(gem, sizePx, dpr) {
        const pad = 4;
        const depth = Math.max(2.2, Math.round(sizePx * 0.055));
        const off = document.createElement('canvas');
        off.width = Math.ceil((sizePx + pad * 2) * dpr);
        off.height = Math.ceil((sizePx + pad * 2 + depth) * dpr);
        const g = off.getContext('2d');
        g.scale(dpr, dpr);

        const x = pad;
        const y = pad;
        const s = sizePx;
        const cx = x + s * 0.5;
        const cy = y + s * 0.5;
        const chOuter = s * 0.165;
        const outerPts = getOctagonPts(x, y, s, chOuter);

        // Soft glowing drop shadow under crystal
        g.save();
        g.shadowColor = gem.glow;
        g.shadowBlur = Math.max(3, s * 0.11);
        g.fillStyle = 'rgba(0, 0, 0, 0.45)';
        tracePoly(g, getOctagonPts(x, y + depth * 0.85, s, chOuter));
        g.fill();
        g.restore();

        // Subtle dark crystal bottom seat
        const lipGrad = g.createLinearGradient(x, y + s * 0.65, x, y + s + depth);
        lipGrad.addColorStop(0, gem.dark);
        lipGrad.addColorStop(1, gem.lip);
        g.fillStyle = lipGrad;
        tracePoly(g, getOctagonPts(x, y + depth * 0.65, s, chOuter));
        g.fill();

        g.save();
        tracePoly(g, outerPts);
        g.clip();

        // Rich clear crystal body (no clutter/patterns)
        const bodyGrad = g.createLinearGradient(x, y, x + s, y + s);
        bodyGrad.addColorStop(0, gem.light);
        bodyGrad.addColorStop(0.22, gem.main);
        bodyGrad.addColorStop(0.72, gem.mid);
        bodyGrad.addColorStop(1, gem.dark);
        g.fillStyle = bodyGrad;
        g.fillRect(x, y, s, s);

        // Single clean crown bevel -> crisp open crystal table
        const tabInset = s * 0.185;
        const tabPts = getOctagonPts(x + tabInset, y + tabInset, s - tabInset * 2, (s - tabInset * 2) * 0.17);
        const crownShades = [
          'rgba(255, 255, 255, 0.42)', // top
          'rgba(255, 255, 255, 0.24)', // top-right
          'rgba(0, 0, 0, 0.16)',       // right
          'rgba(0, 0, 0, 0.36)',       // bottom-right
          'rgba(0, 0, 0, 0.28)',       // bottom
          'rgba(255, 255, 255, 0.10)', // bottom-left
          'rgba(255, 255, 255, 0.28)', // left
          'rgba(255, 255, 255, 0.56)'  // top-left key specular
        ];
        for (let i = 0; i < 8; i++) {
          const j = (i + 1) % 8;
          g.fillStyle = crownShades[i];
          g.beginPath();
          g.moveTo(outerPts[i][0], outerPts[i][1]);
          g.lineTo(outerPts[j][0], outerPts[j][1]);
          g.lineTo(tabPts[j][0], tabPts[j][1]);
          g.lineTo(tabPts[i][0], tabPts[i][1]);
          g.closePath();
          g.fill();
        }

        // Clean inner radiant table: translucent depth + subtle 8 broad glass reflections
        const innerGrad = g.createRadialGradient(cx - s * 0.08, cy - s * 0.10, s * 0.02, cx, cy, s * 0.38);
        innerGrad.addColorStop(0, gem.bounce || gem.light);
        innerGrad.addColorStop(0.42, gem.main);
        innerGrad.addColorStop(0.84, gem.mid);
        innerGrad.addColorStop(1, gem.dark);
        g.fillStyle = innerGrad;
        tracePoly(g, tabPts);
        g.fill();

        // Subtle broad internal diamond planes (low alpha so it reads crisp and plain, not noisy!)
        const subShades = [
          'rgba(255,255,255,0.16)', 'rgba(0,0,0,0.08)',
          'rgba(255,255,255,0.06)', 'rgba(0,0,0,0.18)',
          'rgba(255,255,255,0.08)', 'rgba(0,0,0,0.12)',
          'rgba(255,255,255,0.18)', 'rgba(255,255,255,0.28)'
        ];
        for (let i = 0; i < 8; i++) {
          const j = (i + 1) % 8;
          g.fillStyle = subShades[i];
          g.beginPath();
          g.moveTo(cx, cy);
          g.lineTo(tabPts[i][0], tabPts[i][1]);
          g.lineTo(tabPts[j][0], tabPts[j][1]);
          g.closePath();
          g.fill();
        }

        // Soft glossy upper-left window sheen across crystal face
        const sheen = g.createLinearGradient(x, y, x + s * 0.68, y + s * 0.68);
        sheen.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
        sheen.addColorStop(0.42, 'rgba(255, 255, 255, 0.06)');
        sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = sheen;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + s * 0.72, y);
        g.lineTo(x, y + s * 0.72);
        g.closePath();
        g.fill();

        // Crisp subtle facet ridge lines
        g.lineWidth = Math.max(0.55, s * 0.015);
        for (let i = 0; i < 8; i++) {
          g.strokeStyle = (i <= 1 || i >= 6) ? 'rgba(255, 255, 255, 0.44)' : 'rgba(0, 0, 0, 0.22)';
          g.beginPath();
          g.moveTo(outerPts[i][0], outerPts[i][1]);
          g.lineTo(tabPts[i][0], tabPts[i][1]);
          g.stroke();
        }
        g.strokeStyle = 'rgba(255, 255, 255, 0.46)';
        tracePoly(g, tabPts);
        g.stroke();

        // Tiny bright center depth point
        g.fillStyle = 'rgba(255, 255, 255, 0.32)';
        g.beginPath();
        g.arc(cx, cy, Math.max(0.7, s * 0.022), 0, Math.PI * 2);
        g.fill();

        if (gem.id === 'joker') drawJokerStar(g, cx, cy, s, '#FFF6BF');
        g.restore();

        // Crisp beveled outer rim
        g.strokeStyle = 'rgba(255, 255, 255, 0.50)';
        g.lineWidth = Math.max(0.75, s * 0.020);
        tracePoly(g, getOctagonPts(x + 0.7, y + 0.7, s - 1.4, chOuter * 0.96));
        g.stroke();

        g.strokeStyle = 'rgba(0, 0, 0, 0.42)';
        g.lineWidth = Math.max(0.8, s * 0.022);
        tracePoly(g, outerPts);
        g.stroke();

        // Signature dual star glints (upper-left & lower-right)
        drawGemGlint(g, x + s * 0.24, y + s * 0.24, Math.max(2.6, s * 0.11));
        drawGemGlint(g, x + s * 0.77, y + s * 0.76, Math.max(1.8, s * 0.072));

        return { canvas: off, pad, depth, size: s };
      }

      // Style 2: Glossy Liquid Jelly / Bubble Cube (ref: left tile in image_4c960c18)
      function buildStyleJelly(gem, sizePx, dpr) {
        const pad = 4;
        const depth = Math.max(2.0, Math.round(sizePx * 0.048));
        const off = document.createElement('canvas');
        off.width = Math.ceil((sizePx + pad * 2) * dpr);
        off.height = Math.ceil((sizePx + pad * 2 + depth) * dpr);
        const g = off.getContext('2d');
        g.scale(dpr, dpr);

        const x = pad;
        const y = pad;
        const s = sizePx;
        const cx = x + s * 0.5;
        const cy = y + s * 0.5;
        const r = s * 0.27;

        // Soft glowing drop shadow
        g.save();
        g.shadowColor = gem.glow;
        g.shadowBlur = Math.max(3, s * 0.11);
        g.fillStyle = 'rgba(0, 0, 0, 0.42)';
        roundRectPath(g, x + 0.5, y + depth * 0.9, s - 1, s, r);
        g.fill();
        g.restore();

        // Translucent squishy base depth lip
        g.fillStyle = gem.dark;
        roundRectPath(g, x, y + depth * 0.55, s, s, r);
        g.fill();

        g.save();
        roundRectPath(g, x, y, s, s, r);
        g.clip();

        // Luminous jelly interior gradient (brighter center-diagonal, rich saturated edges)
        const base = g.createRadialGradient(cx - s * 0.12, cy - s * 0.06, s * 0.04, cx, cy, s * 0.72);
        base.addColorStop(0, gem.spec);
        base.addColorStop(0.28, gem.bounce || gem.light);
        base.addColorStop(0.68, gem.main);
        base.addColorStop(0.92, gem.mid);
        base.addColorStop(1, gem.dark);
        g.fillStyle = base;
        g.fillRect(x, y, s, s);

        // Soft diagonal translucent caustics swell
        const midSwell = g.createLinearGradient(x, y, x + s, y + s);
        midSwell.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
        midSwell.addColorStop(0.45, 'rgba(255, 255, 255, 0.0)');
        midSwell.addColorStop(0.85, 'rgba(0, 0, 0, 0.16)');
        midSwell.addColorStop(1, 'rgba(0, 0, 0, 0.30)');
        g.fillStyle = midSwell;
        g.fillRect(x, y, s, s);

        // Inner thick gel cushion rim (bottom-right luminous bounce)
        const innerRim = g.createLinearGradient(x, y, x + s, y + s);
        innerRim.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
        innerRim.addColorStop(0.45, 'rgba(255, 255, 255, 0.12)');
        innerRim.addColorStop(0.85, gem.light);
        innerRim.addColorStop(1, gem.spec);
        g.strokeStyle = innerRim;
        g.lineWidth = Math.max(2.2, s * 0.095);
        roundRectPath(g, x + s * 0.045, y + s * 0.045, s * 0.91, s * 0.91, r * 0.88);
        g.globalAlpha = 0.55;
        g.stroke();
        g.globalAlpha = 1;

        // Big glossy upper-left sweeping liquid specular dome
        const dome = g.createLinearGradient(x + s * 0.08, y + s * 0.06, x + s * 0.55, y + s * 0.52);
        dome.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
        dome.addColorStop(0.45, 'rgba(255, 255, 255, 0.24)');
        dome.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = dome;
        g.beginPath();
        g.moveTo(x + s * 0.08, y + s * 0.42);
        g.quadraticCurveTo(x + s * 0.06, y + s * 0.08, x + s * 0.44, y + s * 0.08);
        g.quadraticCurveTo(x + s * 0.82, y + s * 0.08, x + s * 0.62, y + s * 0.24);
        g.quadraticCurveTo(x + s * 0.30, y + s * 0.28, x + s * 0.18, y + s * 0.56);
        g.quadraticCurveTo(x + s * 0.10, y + s * 0.60, x + s * 0.08, y + s * 0.42);
        g.closePath();
        g.fill();

        // Crisp pill-shaped wet specular dot (top-left)
        g.save();
        g.translate(x + s * 0.23, y + s * 0.20);
        g.rotate(-0.68);
        g.fillStyle = 'rgba(255, 255, 255, 0.94)';
        g.beginPath();
        g.ellipse(0, 0, s * 0.095, s * 0.042, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Tiny secondary glossy droplet (mid-left edge)
        g.fillStyle = 'rgba(255, 255, 255, 0.78)';
        g.beginPath();
        g.arc(x + s * 0.15, y + s * 0.34, Math.max(1.0, s * 0.028), 0, Math.PI * 2);
        g.fill();

        // Soft bottom-right translucent rim sheen
        g.strokeStyle = 'rgba(255, 255, 255, 0.52)';
        g.lineWidth = Math.max(1.0, s * 0.032);
        g.lineCap = 'round';
        g.beginPath();
        g.arc(cx, cy, s * 0.39, 0.18 * Math.PI, 0.46 * Math.PI);
        g.stroke();

        // Clean right vertical wet streak
        g.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        g.lineWidth = Math.max(1.0, s * 0.028);
        g.beginPath();
        g.moveTo(x + s * 0.87, y + s * 0.30);
        g.quadraticCurveTo(x + s * 0.91, y + s * 0.52, x + s * 0.85, y + s * 0.72);
        g.stroke();

        if (gem.id === 'joker') drawJokerStar(g, cx, cy, s, '#FFFFFF');
        g.restore();

        // Subtle crisp outer rim
        g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        g.lineWidth = Math.max(0.8, s * 0.022);
        roundRectPath(g, x + 0.6, y + 0.6, s - 1.2, s - 1.2, r * 0.98);
        g.stroke();

        g.strokeStyle = 'rgba(0, 0, 0, 0.28)';
        g.lineWidth = Math.max(0.7, s * 0.018);
        roundRectPath(g, x, y, s, s, r);
        g.stroke();

        return { canvas: off, pad, depth, size: s };
      }

      // Style 3: Royal Gold-Framed Enamel / Jade Tile (ref: center tile in image_4c960c18)
      function buildStyleRoyal(gem, sizePx, dpr) {
        const pad = 4;
        const depth = Math.max(2.4, Math.round(sizePx * 0.056));
        const off = document.createElement('canvas');
        off.width = Math.ceil((sizePx + pad * 2) * dpr);
        off.height = Math.ceil((sizePx + pad * 2 + depth) * dpr);
        const g = off.getContext('2d');
        g.scale(dpr, dpr);

        const x = pad;
        const y = pad;
        const s = sizePx;
        const cx = x + s * 0.5;
        const cy = y + s * 0.5;
        const chOuter = s * 0.165;
        const outerPts = getOctagonPts(x, y, s, chOuter);

        // Grounded dark drop shadow
        g.fillStyle = 'rgba(0, 0, 0, 0.54)';
        tracePoly(g, getOctagonPts(x, y + depth + 0.8, s, chOuter));
        g.fill();

        // Dark bronze bottom bezel thickness
        const botGold = g.createLinearGradient(x, y + s * 0.7, x, y + s + depth);
        botGold.addColorStop(0, '#8A5E14');
        botGold.addColorStop(1, '#3D2605');
        g.fillStyle = botGold;
        tracePoly(g, getOctagonPts(x, y + depth * 0.65, s, chOuter));
        g.fill();

        // Brushed metallic gold beveled frame
        const frameW = s * 0.115;
        const innerPts = getOctagonPts(x + frameW, y + frameW, s - frameW * 2, (s - frameW * 2) * 0.14);
        g.save();
        tracePoly(g, outerPts);
        g.clip();
        const goldBase = g.createLinearGradient(x, y, x + s, y + s);
        goldBase.addColorStop(0, '#FFF1B3');
        goldBase.addColorStop(0.28, '#E0AC3A');
        goldBase.addColorStop(0.62, '#B67F1F');
        goldBase.addColorStop(1, '#6E470A');
        g.fillStyle = goldBase;
        g.fillRect(x, y, s, s);

        // Directional metallic bevel faces around the 8-sided gold bezel
        const bevelShades = [
          'rgba(255, 250, 214, 0.58)', // top
          'rgba(255, 238, 178, 0.30)', // top-right
          'rgba(60, 34, 4, 0.22)',     // right
          'rgba(40, 22, 2, 0.44)',     // bottom-right
          'rgba(30, 16, 2, 0.38)',     // bottom
          'rgba(255, 228, 150, 0.12)', // bottom-left
          'rgba(255, 240, 180, 0.34)', // left
          'rgba(255, 255, 230, 0.72)'  // top-left highlight
        ];
        for (let i = 0; i < 8; i++) {
          const j = (i + 1) % 8;
          g.fillStyle = bevelShades[i];
          g.beginPath();
          g.moveTo(outerPts[i][0], outerPts[i][1]);
          g.lineTo(outerPts[j][0], outerPts[j][1]);
          g.lineTo(innerPts[j][0], innerPts[j][1]);
          g.lineTo(innerPts[i][0], innerPts[i][1]);
          g.closePath();
          g.fill();
        }
        // Gold corner seam creases
        g.lineWidth = Math.max(0.55, s * 0.014);
        for (let i = 0; i < 8; i++) {
          g.strokeStyle = (i <= 1 || i >= 6) ? 'rgba(255, 252, 225, 0.55)' : 'rgba(65, 36, 4, 0.35)';
          g.beginPath();
          g.moveTo(outerPts[i][0], outerPts[i][1]);
          g.lineTo(innerPts[i][0], innerPts[i][1]);
          g.stroke();
        }
        g.restore();

        // Dark recessed inner seat for crisp dragon-color contrast (especially Lightning & Air!)
        const enamelMap = {
          fire:      ['#F24864', '#B80C2B', '#540615'],
          water:     ['#4BAEFF', '#0E5BC9', '#052259'],
          earth:     ['#3EE08B', '#0E7D4A', '#053B22'],
          lightning: ['#E08814', '#9E4D04', '#4A1F02'],
          air:       ['#BFD8F0', '#5E82AA', '#2B425E'],
          joker:     ['#5D4B8C', '#2B1F4F', '#140E29']
        };
        const en = enamelMap[gem.id] || [gem.main, gem.mid, gem.dark];

        g.save();
        tracePoly(g, innerPts);
        g.clip();

        // Smooth patternless dragon-colored enamel / jade body
        const plateGrad = g.createLinearGradient(x + frameW, y + frameW, x + s - frameW, y + s - frameW);
        plateGrad.addColorStop(0, en[0]);
        plateGrad.addColorStop(0.52, en[1]);
        plateGrad.addColorStop(1, en[2]);
        g.fillStyle = plateGrad;
        g.fillRect(x + frameW, y + frameW, s - frameW * 2, s - frameW * 2);

        // Subtle diagonal royal glass sheen (clean, no clutter)
        const dSheen = g.createLinearGradient(x, y, x + s, y + s);
        dSheen.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
        dSheen.addColorStop(0.38, 'rgba(255, 255, 255, 0.14)');
        dSheen.addColorStop(0.42, 'rgba(255, 255, 255, 0.0)');
        dSheen.addColorStop(0.68, 'rgba(255, 255, 255, 0.08)');
        dSheen.addColorStop(0.76, 'rgba(0, 0, 0, 0.12)');
        dSheen.addColorStop(1, 'rgba(0, 0, 0, 0.28)');
        g.fillStyle = dSheen;
        g.fillRect(x + frameW, y + frameW, s - frameW * 2, s - frameW * 2);

        // Inner dark shadow vignette around enamel edge for jewel depth
        g.strokeStyle = 'rgba(0, 0, 0, 0.42)';
        g.lineWidth = Math.max(1.8, s * 0.065);
        tracePoly(g, innerPts);
        g.stroke();

        // Delicate gold corner filigree double-arcs (signature detail from center reference!)
        const ix = x + frameW;
        const iy = y + frameW;
        const is = s - frameW * 2;
        const filR = is * 0.17;
        const filR2 = is * 0.22;
        const corners = [
          { cx: ix + 0.5, cy: iy + 0.5, a0: 0, a1: Math.PI * 0.5 },
          { cx: ix + is - 0.5, cy: iy + 0.5, a0: Math.PI * 0.5, a1: Math.PI },
          { cx: ix + is - 0.5, cy: iy + is - 0.5, a0: Math.PI, a1: Math.PI * 1.5 },
          { cx: ix + 0.5, cy: iy + is - 0.5, a0: Math.PI * 1.5, a1: Math.PI * 2 }
        ];
        g.strokeStyle = '#F5CE67';
        g.lineWidth = Math.max(0.7, s * 0.020);
        for (const cr of corners) {
          g.beginPath();
          g.arc(cr.cx, cr.cy, filR, cr.a0, cr.a1);
          g.stroke();
        }
        g.strokeStyle = 'rgba(255, 224, 130, 0.65)';
        g.lineWidth = Math.max(0.55, s * 0.014);
        for (const cr of corners) {
          g.beginPath();
          g.arc(cr.cx, cr.cy, filR2, cr.a0, cr.a1);
          g.stroke();
        }

        // Delicate thin gold inner border line
        g.strokeStyle = 'rgba(245, 206, 103, 0.85)';
        g.lineWidth = Math.max(0.6, s * 0.017);
        const trimPad = Math.max(1.2, s * 0.03);
        tracePoly(g, getOctagonPts(ix + trimPad, iy + trimPad, is - trimPad * 2, (is - trimPad * 2) * 0.13));
        g.stroke();

        if (gem.id === 'joker') drawJokerStar(g, cx, cy, s, '#FFE878');
        g.restore();

        // Crisp dark outline around inner recess & outer gold silhouette
        g.strokeStyle = 'rgba(40, 22, 2, 0.72)';
        g.lineWidth = Math.max(0.75, s * 0.020);
        tracePoly(g, innerPts);
        g.stroke();

        g.strokeStyle = 'rgba(0, 0, 0, 0.52)';
        g.lineWidth = Math.max(0.85, s * 0.024);
        tracePoly(g, outerPts);
        g.stroke();

        // Top-left gold frame crisp gleam
        g.fillStyle = 'rgba(255, 255, 240, 0.82)';
        g.beginPath();
        g.arc(x + chOuter * 1.1, y + s * 0.06, Math.max(1.0, s * 0.024), 0, Math.PI * 2);
        g.fill();

        return { canvas: off, pad, depth, size: s };
      }

      // Style 4: Armored Cyber / Arcane Energy Core (ref: right tile in image_4c960c18)
      function buildStyleArcane(gem, sizePx, dpr) {
        const pad = 4;
        const depth = Math.max(2.4, Math.round(sizePx * 0.056));
        const off = document.createElement('canvas');
        off.width = Math.ceil((sizePx + pad * 2) * dpr);
        off.height = Math.ceil((sizePx + pad * 2 + depth) * dpr);
        const g = off.getContext('2d');
        g.scale(dpr, dpr);

        const x = pad;
        const y = pad;
        const s = sizePx;
        const cx = x + s * 0.5;
        const cy = y + s * 0.5;
        const chOuter = s * 0.21;
        const outerPts = getOctagonPts(x, y, s, chOuter);

        // Energy core palette harmonized to each of the 5 dragons
        const coreMap = {
          fire:      { bright: '#FFD2D8', mid: '#FF2D55', deep: '#6E051B', halo: 'rgba(255, 45, 85, 0.85)' },
          water:     { bright: '#D4FAFF', mid: '#14A8FF', deep: '#06336B', halo: 'rgba(20, 168, 255, 0.85)' },
          earth:     { bright: '#D4FFE8', mid: '#1EE87A', deep: '#054D27', halo: 'rgba(30, 232, 122, 0.85)' },
          lightning: { bright: '#FFF6D0', mid: '#FFC414', deep: '#6E4200', halo: 'rgba(255, 196, 20, 0.90)' },
          air:       { bright: '#FFFFFF', mid: '#9CCEFF', deep: '#2B4A70', halo: 'rgba(180, 224, 255, 0.90)' },
          joker:     { bright: '#FFFFFF', mid: '#C875FF', deep: '#3C126E', halo: 'rgba(200, 117, 255, 0.92)' }
        };
        const ec = coreMap[gem.id] || { bright: gem.spec, mid: gem.main, deep: gem.dark, halo: gem.glow };

        // Grounded dark shadow
        g.fillStyle = 'rgba(0, 0, 0, 0.62)';
        tracePoly(g, getOctagonPts(x, y + depth + 0.8, s, chOuter));
        g.fill();

        // Gunmetal armored base thickness
        g.fillStyle = '#181A22';
        tracePoly(g, getOctagonPts(x, y + depth * 0.7, s, chOuter));
        g.fill();

        g.save();
        tracePoly(g, outerPts);
        g.clip();

        // Deep obsidian recessed core chamber
        const chamber = g.createRadialGradient(cx, cy, s * 0.04, cx, cy, s * 0.56);
        chamber.addColorStop(0, ec.mid);
        chamber.addColorStop(0.45, ec.deep);
        chamber.addColorStop(1, '#12131A');
        g.fillStyle = chamber;
        g.fillRect(x, y, s, s);

        // Glowing outer energy conduit tracks (top, right, bottom, left edges)
        const trackW = Math.max(1.8, s * 0.058);
        g.strokeStyle = ec.mid;
        g.lineWidth = trackW;
        g.lineCap = 'round';
        g.beginPath();
        // Top/bottom/left/right glowing edge slots
        g.moveTo(x + s * 0.28, y + s * 0.09); g.lineTo(x + s * 0.72, y + s * 0.09);
        g.moveTo(x + s * 0.28, y + s * 0.91); g.lineTo(x + s * 0.72, y + s * 0.91);
        g.moveTo(x + s * 0.09, y + s * 0.28); g.lineTo(x + s * 0.09, y + s * 0.72);
        g.moveTo(x + s * 0.91, y + s * 0.28); g.lineTo(x + s * 0.91, y + s * 0.72);
        // 4 diagonal glowing conduits connecting ring to corner armor
        g.moveTo(cx - s * 0.14, cy - s * 0.14); g.lineTo(x + s * 0.16, y + s * 0.16);
        g.moveTo(cx + s * 0.14, cy - s * 0.14); g.lineTo(x + s * 0.84, y + s * 0.16);
        g.moveTo(cx - s * 0.14, cy + s * 0.14); g.lineTo(x + s * 0.16, y + s * 0.84);
        g.moveTo(cx + s * 0.14, cy + s * 0.14); g.lineTo(x + s * 0.84, y + s * 0.84);
        g.stroke();

        // Inner white-hot filaments inside the energy conduits
        g.strokeStyle = ec.bright;
        g.lineWidth = Math.max(0.75, s * 0.022);
        g.stroke();

        // Glowing central containment ring
        const ringR = s * 0.22;
        const orbHalo = g.createRadialGradient(cx, cy, s * 0.02, cx, cy, s * 0.34);
        orbHalo.addColorStop(0, '#FFFFFF');
        orbHalo.addColorStop(0.28, ec.bright);
        orbHalo.addColorStop(0.56, ec.mid);
        orbHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        g.fillStyle = orbHalo;
        g.beginPath();
        g.arc(cx, cy, s * 0.34, 0, Math.PI * 2);
        g.fill();

        g.strokeStyle = ec.bright;
        g.lineWidth = Math.max(1.1, s * 0.036);
        g.beginPath();
        g.arc(cx, cy, ringR, 0, Math.PI * 2);
        g.stroke();

        // Crackling energy arcs inside the center orb
        g.strokeStyle = '#FFFFFF';
        g.lineWidth = Math.max(0.75, s * 0.022);
        g.beginPath();
        g.moveTo(cx - ringR * 0.82, cy - ringR * 0.35);
        g.lineTo(cx - ringR * 0.22, cy - ringR * 0.06);
        g.lineTo(cx + ringR * 0.10, cy + ringR * 0.24);
        g.lineTo(cx + ringR * 0.82, cy + ringR * 0.32);
        g.moveTo(cx - ringR * 0.65, cy + ringR * 0.56);
        g.lineTo(cx - ringR * 0.08, cy + ringR * 0.06);
        g.lineTo(cx + ringR * 0.28, cy - ringR * 0.18);
        g.lineTo(cx + ringR * 0.68, cy - ringR * 0.52);
        g.stroke();

        // Dark armor cross-frame bars flanking the core conduits
        const drawCornerArmor = (rotIdx) => {
          g.save();
          g.translate(cx, cy);
          g.rotate(rotIdx * Math.PI * 0.5);
          const ox = -s * 0.5;
          const oy = -s * 0.5;
          const bPts = [
            [ox, oy],
            [ox + s * 0.32, oy],
            [ox + s * 0.32, oy + s * 0.13],
            [ox + s * 0.23, oy + s * 0.23],
            [ox + s * 0.13, oy + s * 0.32],
            [ox, oy + s * 0.32]
          ];
          const metalGrad = g.createLinearGradient(ox, oy, ox + s * 0.32, oy + s * 0.32);
          if (rotIdx === 0) {
            metalGrad.addColorStop(0, '#8E97AA');
            metalGrad.addColorStop(0.55, '#525969');
            metalGrad.addColorStop(1, '#262A35');
          } else if (rotIdx === 1 || rotIdx === 3) {
            metalGrad.addColorStop(0, '#727A8D');
            metalGrad.addColorStop(0.55, '#424756');
            metalGrad.addColorStop(1, '#1F222C');
          } else {
            metalGrad.addColorStop(0, '#596070');
            metalGrad.addColorStop(0.55, '#333745');
            metalGrad.addColorStop(1, '#181B24');
          }
          g.fillStyle = metalGrad;
          tracePoly(g, bPts);
          g.fill();

          // Crisp bevel inner ridge & glowing energy bounce edge
          g.strokeStyle = 'rgba(255, 255, 255, 0.30)';
          g.lineWidth = Math.max(0.6, s * 0.016);
          g.beginPath();
          g.moveTo(ox + s * 0.04, oy + s * 0.28);
          g.lineTo(ox + s * 0.04, oy + s * 0.04);
          g.lineTo(ox + s * 0.28, oy + s * 0.04);
          g.stroke();

          // Subtle diagonal armor seam notch
          g.strokeStyle = 'rgba(10, 12, 18, 0.65)';
          g.lineWidth = Math.max(0.65, s * 0.018);
          g.beginPath();
          g.moveTo(ox + s * 0.05, oy + s * 0.05);
          g.lineTo(ox + s * 0.21, oy + s * 0.21);
          g.stroke();

          // Outer dark bracket border + subtle energy tint along inner jaw
          g.strokeStyle = ec.bright;
          g.lineWidth = Math.max(0.6, s * 0.015);
          g.globalAlpha = 0.55;
          g.beginPath();
          g.moveTo(ox + s * 0.32, oy + s * 0.13);
          g.lineTo(ox + s * 0.23, oy + s * 0.23);
          g.lineTo(ox + s * 0.13, oy + s * 0.32);
          g.stroke();
          g.globalAlpha = 1;

          g.strokeStyle = 'rgba(0, 0, 0, 0.65)';
          g.lineWidth = Math.max(0.7, s * 0.018);
          tracePoly(g, bPts);
          g.stroke();
          g.restore();
        };
        for (let rIdx = 0; rIdx < 4; rIdx++) drawCornerArmor(rIdx);

        if (gem.id === 'joker') drawJokerStar(g, cx, cy, s * 0.85, '#FFFFFF');
        g.restore();

        // Crisp armored outer silhouette outline
        g.strokeStyle = 'rgba(200, 212, 232, 0.28)';
        g.lineWidth = Math.max(0.75, s * 0.018);
        tracePoly(g, getOctagonPts(x + 0.6, y + 0.6, s - 1.2, chOuter * 0.96));
        g.stroke();

        g.strokeStyle = 'rgba(0, 0, 0, 0.68)';
        g.lineWidth = Math.max(0.85, s * 0.022);
        tracePoly(g, outerPts);
        g.stroke();

        return { canvas: off, pad, depth, size: s };
      }

      const BLOCK_ART_ELEMS = ['fire', 'water', 'earth', 'lightning', 'air', 'joker'];
      const blockArtImages = new Map();
      const loadedBlockStyles = new Set();
      let blockArtRebuildTimer = null;
      function scheduleBlockArtRebuild() {
        if (blockArtRebuildTimer !== null) return;
        blockArtRebuildTimer = window.setTimeout(() => {
          blockArtRebuildTimer = null;
          if (typeof rebuildSprites === 'function' && layout.cellSize > 0) rebuildSprites();
        }, 30);
      }
      function ensureBlockStyleLoaded(styleId) {
        const sid = normalizeBlockStyle(styleId);
        if (loadedBlockStyles.has(sid)) return;
        loadedBlockStyles.add(sid);
        BLOCK_ART_ELEMS.forEach((el) => {
          const key = `${sid}_${el}`;
          if (blockArtImages.has(key)) return;
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => scheduleBlockArtRebuild();
          img.src = `./assets/game/blocks/${key}.webp?v=6`;
          blockArtImages.set(key, img);
        });
      }
      // Backwards-compatible alias: loads ONLY the active style upfront (lazy per-style loading!)
      function preloadAllBlockArt(styleId) {
        ensureBlockStyleLoaded(styleId || activeBlockStyle);
      }
      ensureBlockStyleLoaded(activeBlockStyle);

      const dragonCoinImg = new Image();
      dragonCoinImg.decoding = 'async';
      dragonCoinImg.src = './assets/game/dragon_coin.webp?v=2';

      function buildStyleFromArt(img, gem, sizePx, dpr, style) {
        const pad = 0;
        const depth = 0;
        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.ceil(sizePx * dpr));
        off.height = Math.max(1, Math.ceil(sizePx * dpr));
        const g = off.getContext('2d');
        g.scale(dpr, dpr);
        g.imageSmoothingEnabled = true;
        g.imageSmoothingQuality = 'high';
        g.drawImage(img, 0, 0, sizePx, sizePx);

        return { canvas: off, pad, depth, size: sizePx };
      }

      function buildGemSprite(gem, sizePx, dpr, styleOverride) {
        const style = styleOverride || activeBlockStyle;
        const artKey = `${style}_${gem.id}`;
        const artImg = blockArtImages.get(artKey);
        if (artImg && artImg.complete && artImg.naturalWidth > 0) {
          return buildStyleFromArt(artImg, gem, sizePx, dpr, style);
        }
        if (style === 'jelly')  return buildStyleJelly(gem, sizePx, dpr);
        if (style === 'royal')  return buildStyleRoyal(gem, sizePx, dpr);
        if (style === 'arcane') return buildStyleArcane(gem, sizePx, dpr);
        return buildStyleGem(gem, sizePx, dpr);
      }

      function rebuildSprites() {
        gemSprites.clear();
        const s = Math.max(22, Math.round(layout.cellSize));
        GEMS.forEach((gem, idx) => {
          gemSprites.set(idx, buildGemSprite(gem, s, layout.dpr, activeBlockStyle));
        });
        stylePreviewSprites.clear();
        BLOCK_STYLES.forEach((st) => {
          const gem = GEMS[st.previewGemIdx] || GEMS[0];
          stylePreviewSprites.set(st.id, buildGemSprite(gem, 26, layout.dpr, st.id));
        });
      }

      function setBlockStyle(styleId, showNotice = false) {
        const next = normalizeBlockStyle(styleId);
        activeBlockStyle = next;
        ensureBlockStyleLoaded(next);
        if (typeof state === 'object' && state) state.blockStyle = next;
        try { localStorage.setItem(BLOCK_STYLE_STORAGE_KEY, next); } catch (_) {}
        rebuildSprites();
        if (typeof syncBlockStyleUI === 'function') syncBlockStyleUI();
        if (showNotice) {
          const info = BLOCK_STYLES.find((b) => b.id === next);
          showToast('BLOCK STYLE', info ? info.label : next.toUpperCase());
        }
      }

      function drawGem(gemIndex, x, y, size, alpha = 1) {
        const gem = GEMS[gemIndex];
        const artImg = gem ? blockArtImages.get(`${activeBlockStyle}_${gem.id}`) : null;
        if (artImg && artImg.complete && artImg.naturalWidth > 0) {
          const prev = ctx.globalAlpha;
          const prevSmooth = ctx.imageSmoothingEnabled;
          const prevQual = ctx.imageSmoothingQuality;
          ctx.globalAlpha = prev * alpha;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          const bleed = 0.4;
          ctx.drawImage(artImg, x - bleed, y - bleed, size + bleed * 2, size + bleed * 2);
          ctx.globalAlpha = prev;
          ctx.imageSmoothingEnabled = prevSmooth;
          ctx.imageSmoothingQuality = prevQual;
          return;
        }
        const sprite = gemSprites.get(gemIndex);
        if (!sprite) return;
        const scale = size / sprite.size;
        const prev = ctx.globalAlpha;
        ctx.globalAlpha = prev * alpha;
        ctx.drawImage(
          sprite.canvas,
          x - sprite.pad * scale,
          y - sprite.pad * scale,
          (sprite.size + sprite.pad * 2) * scale,
          (sprite.size + sprite.pad * 2 + sprite.depth) * scale
        );
        ctx.globalAlpha = prev;
      }

      let safeAreaProbe = null;
      function getSafeAreaInsets() {
        if (!safeAreaProbe) {
          safeAreaProbe = document.createElement('div');
          safeAreaProbe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
          document.body.appendChild(safeAreaProbe);
        }
        const cs = window.getComputedStyle(safeAreaProbe);
        return {
          top: parseFloat(cs.paddingTop) || 0,
          right: parseFloat(cs.paddingRight) || 0,
          bottom: parseFloat(cs.paddingBottom) || 0,
          left: parseFloat(cs.paddingLeft) || 0
        };
      }

      let cachedCanvasRect = null;
      function computeLayout() {
        const appShell = document.getElementById('appShell');
        const shellRect = appShell ? appShell.getBoundingClientRect() : null;
        const vw = Math.round((shellRect && shellRect.width > 0) ? shellRect.width : (window.innerWidth || document.documentElement.clientWidth));
        const vh = Math.round((shellRect && shellRect.height > 0) ? shellRect.height : (window.innerHeight || document.documentElement.clientHeight));
        const safe = getSafeAreaInsets();

        // Fill 100% of every phone/tablet portrait screen edge-to-edge (zero black bars!).
        // Only cap width on wide landscape desktop screens so the 8x8 board stays well-proportioned.
        let cw = vw;
        let ch = vh;
        if (vw / Math.max(1, vh) > 0.78) {
          ch = vh;
          cw = Math.min(vw, Math.round(ch * 0.62));
        }

        const isFullWidth = Math.abs(cw - vw) <= 2;
        const safeTop = safe.top;
        const safeBottom = safe.bottom;
        const safeLeft = isFullWidth ? safe.left : 0;
        const safeRight = isFullWidth ? safe.right : 0;

        // Cap DPR at 2.0 to maintain crisp visuals while hitting smooth 60 FPS on mobile GPUs
        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2.0);
        canvas.style.width = cw + 'px';
        canvas.style.height = ch + 'px';
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        cachedCanvasRect = null;

        layout.w = cw;
        layout.h = ch;
        layout.dpr = dpr;
        layout.safeTop = safeTop;
        layout.safeBottom = safeBottom;
        layout.safeLeft = safeLeft;
        layout.safeRight = safeRight;

        // Usable vertical span inside notches & Android gesture bar
        const usableH = Math.max(420, ch - safeTop - safeBottom);

        // Top HUD sits cleanly below camera cutout/notch while background paints edge-to-edge
        const headerRowH = Math.round(Math.max(44, usableH * 0.064));
        const isIntroBarActive = (
          typeof state === 'object' && state &&
          state.screen === 'PLAYING' &&
          state.introPhase !== 'NONE' &&
          state.introPhase !== 'SUMMON_CINE'
        );
        const introBarH = isIntroBarActive ? 42 : 0;
        layout.headerTop = safeTop;
        layout.headerRowH = headerRowH;
        layout.headerCenterY = safeTop + headerRowH * 0.5;
        layout.introBarTop = safeTop + headerRowH + 2;
        layout.introBarH = introBarH;
        layout.headerH = safeTop + headerRowH + introBarH;

        // Sync tutorial overlay bar coordinates cleanly via CSS custom properties
        if (typeof document !== 'undefined' && document.documentElement) {
          document.documentElement.style.setProperty('--intro-bar-top', `${Math.round(layout.introBarTop)}px`);
          document.documentElement.style.setProperty('--intro-bar-w', `${Math.round(cw)}px`);
        }

        // Sanctuary Stage spans from top edge through hero + egg + EXP strips
        const stageBodyH = Math.max(120, Math.min(Math.round((usableH - introBarH) * 0.215), 210));
        layout.stageH = Math.round(layout.headerH + stageBodyH);

        const stageMidTop = layout.headerH;
        const stageMidH = layout.stageH - stageMidTop;
        layout.eggX = cw / 2;
        layout.eggRadius = Math.max(24, Math.min(cw * 0.095, stageMidH * 0.34));
        layout.eggY = stageMidTop + stageMidH * 0.41;

        layout.barW = Math.min(cw * 0.62, 236);
        layout.barH = Math.max(14, Math.round(usableH * 0.022));
        layout.barX = (cw - layout.barW) / 2;
        layout.barY = layout.stageH - layout.barH - Math.max(4, usableH * 0.006);

        // Top-right HUD buttons (Album, Settings, Restart)
        const btnR = Math.max(15, Math.min(18, cw * 0.043));
        const gap = 7;
        layout.restartBtn = { x: cw - 12 - safeRight - btnR, y: layout.headerCenterY, r: btnR };
        layout.soundBtn = { x: layout.restartBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR }; // Settings Gear
        layout.albumBtn = { x: layout.soundBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR };

        // Bottom regions: 3-Joker Power Strip + 3-Piece Dock (keep safeBottom clear for gesture bar)
        layout.powerH = Math.max(42, Math.round(usableH * 0.062));
        const dockMinH = Math.max(94, Math.round(usableH * 0.155));
        const bottomPad = safeBottom + 10;
        const middleAvailH = ch - layout.stageH - layout.powerH - dockMinH - bottomPad - 18;
        const maxBoardW = cw - 20 - safeLeft - safeRight;
        const boardOuter = Math.floor(Math.min(maxBoardW, middleAvailH));

        layout.boardW = boardOuter;
        layout.boardX = Math.floor((cw - boardOuter) / 2);
        layout.boardY = Math.floor(layout.stageH + 6 + Math.max(0, (middleAvailH - boardOuter) / 2));
        layout.boardPad = Math.max(7, Math.round(boardOuter * 0.025));
        layout.cellGap = Math.max(2, Math.round(boardOuter * 0.008));
        layout.cellSize = (boardOuter - layout.boardPad * 2 - layout.cellGap * (GRID_SIZE - 1)) / GRID_SIZE;

        // AAA Action Bar: ARENA | MARKET | SUMMON (themed to the last summoned dragon)
        layout.powerY = layout.boardY + layout.boardW + 9;
        const pwTotalW = Math.min(maxBoardW, boardOuter);
        const pwX = (cw - pwTotalW) / 2;
        const pwGap = 9;
        const pwBtnW = (pwTotalW - pwGap * 2) / 3;
        layout.powerBtns = [
          { id: 'arena',  x: pwX,                      y: layout.powerY, w: pwBtnW, h: layout.powerH, cost: 0 },
          { id: 'market', x: pwX + pwBtnW + pwGap,     y: layout.powerY, w: pwBtnW, h: layout.powerH, cost: 0 },
          { id: 'dragon', x: pwX + (pwBtnW + pwGap) * 2, y: layout.powerY, w: pwBtnW, h: layout.powerH, cost: POWER_COSTS.dragon }
        ];

        // 3-Piece Dock
        layout.dockY = layout.powerY + layout.powerH + 9;
        layout.dockH = Math.max(88, ch - layout.dockY - bottomPad);
        layout.slots = [];
        const slotGap = 9;
        const slotW = (pwTotalW - slotGap * 2) / 3;
        for (let i = 0; i < 3; i++) {
          const sx = pwX + i * (slotW + slotGap);
          layout.slots.push({
            x: sx,
            y: layout.dockY,
            w: slotW,
            h: layout.dockH,
            cx: sx + slotW / 2,
            cy: layout.dockY + layout.dockH / 2
          });
        }

        // Collection (Album) Modal geometry (3 top + 2 bottom for 5 dragons)
        const mw = Math.min(cw - 20, 380);
        const mh = Math.min(ch - 82, 466);
        const mx = (cw - mw) / 2;
        const my = (ch - mh) / 2;
        const cardPad = 12;
        const cardGap = 9;
        const cardsTop = my + 68;
        const cardsAreaW = mw - cardPad * 2;
        const cardsAreaH = mh - 84;
        const cardH = (cardsAreaH - cardGap) / 2;
        const topW = (cardsAreaW - cardGap * 2) / 3;
        const botW = (cardsAreaW - cardGap) / 2;
        const cards = [];
        PETS.forEach((pet, i) => {
          if (i < 3) {
            cards.push({
              petId: pet.id,
              x: mx + cardPad + i * (topW + cardGap),
              y: cardsTop,
              w: topW,
              h: cardH
            });
          } else {
            const j = i - 3;
            cards.push({
              petId: pet.id,
              x: mx + cardPad + j * (botW + cardGap),
              y: cardsTop + cardH + cardGap,
              w: botW,
              h: cardH
            });
          }
        });
        layout.albumModal = {
          x: mx,
          y: my,
          w: mw,
          h: mh,
          closeBtn: { x: mx + mw - 26, y: my + 26, r: 16 },
          cards
        };

        // Right-side 5 Dragon EXP bars geometry (shared by renderer, click hit-test, and flying EXP orbs)
        const dStripW = 112;
        const dStripGap = 2.8;
        const dAvailStripH = Math.max(102, layout.stageH - layout.headerH - 12);
        const dStripH = Math.max(17.5, Math.min(20.5, Math.floor((dAvailStripH - dStripGap * 4) / 5)));
        const dStripX = cw - dStripW - 8 - safeRight;
        const dStripStartY = layout.headerH + 6;
        layout.dragonStrip = { x: dStripX, y: dStripStartY, w: dStripW, h: dStripH, gap: dStripGap };
        layout.dragonBars = {};
        PETS.forEach((p, idx) => {
          const ry = dStripStartY + idx * (dStripH + dStripGap);
          layout.dragonBars[p.id] = { x: dStripX, y: ry, w: dStripW, h: dStripH, gx: dStripX + 10, gy: ry + dStripH / 2 };
        });

        // Left edge of sanctuary stage: SHOP, QUESTS, and hidden ADMIN (PROMO moved to bottom of Shop)
        const leftPillX = 12 + safeLeft;
        layout.promoBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.shopBtn = { x: leftPillX, y: layout.headerH + 41, w: 74, h: 20 };
        layout.questsBtn = { x: leftPillX, y: layout.headerH + 64, w: 74, h: 20 };
        layout.adminBtn = { x: leftPillX, y: layout.headerH + 87, w: 74, h: 19 };
        layout.modeBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.musicBtn = { x: -999, y: -999, w: 0, h: 0 };

        // Quests modal rendered via fantasy HTML overlay (#questsOverlay)
        layout.questsModal = {
          x: 0, y: 0, w: 0, h: 0,
          closeBtn: { x: -999, y: -999, r: 0 },
          tabDaily: { x: -999, y: -999, w: 0, h: 0 },
          tabBadges: { x: -999, y: -999, w: 0, h: 0 },
          streakBtn: { x: -999, y: -999, w: 0, h: 0 },
          actionBtns: []
        };

        // Admin Panel modal layout (Gold, Board, Reset All, EXP/Level controls, Stage picker, 8 Block Styles 4x2 grid, 5 Dragon instant casts)
        const amw = Math.min(cw - 20, 360);
        const amh = 562;
        const amx = (cw - amw) / 2;
        const amy = Math.max(8, (ch - amh) / 2);
        const abPad = 14;
        const abGap = 7;
        const fullW = amw - abPad * 2;
        const halfW = (fullW - abGap) / 2;
        const thirdW = (fullW - abGap * 2) / 3;
        const styleCols = 4;
        const styleGapX = 5;
        const styleGapY = 5;
        const styleW = (fullW - styleGapX * (styleCols - 1)) / styleCols;
        const styleH = 38;
        const adminBtns = [
          { id: 'add_gold', label: '+10,000 Gold', x: amx + abPad, y: amy + 60, w: halfW, h: 28 },
          { id: 'toggle_inf', label: 'Unlimited Gold', x: amx + abPad + halfW + abGap, y: amy + 60, w: halfW, h: 28 },
          { id: 'fill_board', label: 'Fill Board', x: amx + abPad, y: amy + 94, w: halfW, h: 28 },
          { id: 'hatch_egg', label: 'Hatch Egg Now', x: amx + abPad + halfW + abGap, y: amy + 94, w: halfW, h: 28 },
          { id: 'unlock_all', label: 'Unlock All', x: amx + abPad, y: amy + 128, w: thirdW, h: 26 },
          { id: 'exp_all', label: '+100 EXP All', x: amx + abPad + thirdW + abGap, y: amy + 128, w: thirdW, h: 26 },
          { id: 'max_all', label: 'Max Lv.50', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 128, w: thirdW, h: 26 },
          { id: 'stage_0', stageVal: 0, label: 'BABY', x: amx + abPad, y: amy + 176, w: thirdW, h: 25 },
          { id: 'stage_1', stageVal: 1, label: 'YOUNG', x: amx + abPad + thirdW + abGap, y: amy + 176, w: thirdW, h: 25 },
          { id: 'stage_2', stageVal: 2, label: 'ADULT', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 176, w: thirdW, h: 25 },
          { id: 'reset_levels', label: 'Reset Lv.1', x: amx + abPad, y: amy + 207, w: thirdW, h: 25 },
          { id: 'watch_ad_test', label: 'Test Ad Air', x: amx + abPad + thirdW + abGap, y: amy + 207, w: thirdW, h: 25 },
          { id: 'reset_all', label: 'RESET ALL', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 207, w: thirdW, h: 25 }
        ];
        BLOCK_STYLES.forEach((st, idx) => {
          const col = idx % styleCols;
          const row = Math.floor(idx / styleCols);
          adminBtns.push({
            id: `bstyle_${st.id}`,
            blockStyleVal: st.id,
            label: st.label,
            x: amx + abPad + col * (styleW + styleGapX),
            y: amy + 256 + row * (styleH + styleGapY),
            w: styleW,
            h: styleH
          });
        });
        PETS.forEach((p, idx) => {
          const rowY = amy + 366 + idx * 36;
          adminBtns.push({
            id: `cast_${p.id}`,
            petId: p.id,
            label: `${p.enName}${p.adOnly ? ' (Ad)' : ''}`,
            x: amx + abPad,
            y: rowY,
            w: fullW,
            h: 30
          });
        });
        layout.adminModal = {
          x: amx,
          y: amy,
          w: amw,
          h: amh,
          closeBtn: { x: amx + amw - 24, y: amy + 24, r: 16 },
          btns: adminBtns
        };

        rebuildSprites();
      }

