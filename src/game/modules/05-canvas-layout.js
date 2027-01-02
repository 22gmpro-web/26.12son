      // =========================================================================
      // 3. CANVAS, LAYOUT & 3D JEWEL SPRITE CACHE
      // =========================================================================
      const canvas = document.getElementById('gameCanvas');
      const ctx = canvas.getContext('2d');

      const IS_MOBILE_PERF = (() => {
        try {
          if (typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) {
            return true;
          }
          return Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        } catch (_) {
          return false;
        }
      })();
      const MOBILE_MAX_DPR = (() => {
        if (!IS_MOBILE_PERF) return 2.0;
        try {
          const mem = Number(navigator.deviceMemory || 0);
          const cores = Number(navigator.hardwareConcurrency || 0);
          if ((mem > 0 && mem <= 4) || (cores > 0 && cores <= 4)) return 1.25;
        } catch (_) {}
        return 1.5;
      })();

      // On mobile GPUs (e.g. Mali-G57), per-frame Canvas 2D shadowBlur triggers expensive multi-pass blur.
      // Keep full shadowBlur for detached offscreen sprite caches, skip it only on live DOM animation canvases.
      if (IS_MOBILE_PERF && typeof CanvasRenderingContext2D !== 'undefined') {
        try {
          const sbDesc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'shadowBlur');
          if (sbDesc && typeof sbDesc.set === 'function' && typeof sbDesc.get === 'function') {
            Object.defineProperty(CanvasRenderingContext2D.prototype, 'shadowBlur', {
              configurable: true,
              enumerable: sbDesc.enumerable,
              get() {
                return sbDesc.get.call(this);
              },
              set(v) {
                if (this && this.canvas && this.canvas.isConnected) {
                  sbDesc.set.call(this, 0);
                } else {
                  sbDesc.set.call(this, v);
                }
              }
            });
          }
        } catch (_) {}
      }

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
        bagBtn: { x: 0, y: 0, r: 17 },
        badgesBtn: { x: 0, y: 0, r: 17 },
        notifBtn: { x: 0, y: 0, r: 17 },
        promoBtn: { x: 0, y: 0, w: 58, h: 20 },
        shopBtn: { x: 0, y: 0, w: 58, h: 20 },
        adminBtn: { x: 0, y: 0, w: 58, h: 20 },
        adAirBtn: null,
        reviveTokenBtn: null,
        buyReviveBtn: null,
        continueBtn: null,
        goUnlockBtns: [],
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
        const safeW = Math.max(0, w);
        const safeH = Math.max(0, h);
        const rad = Math.max(0, Math.min(r || 0, safeW / 2, safeH / 2));
        c.beginPath();
        c.moveTo(x + rad, y);
        c.arcTo(x + safeW, y, x + safeW, y + safeH, rad);
        c.arcTo(x + safeW, y + safeH, x, y + safeH, rad);
        c.arcTo(x, y + safeH, x, y, rad);
        c.arcTo(x, y, x + safeW, y, rad);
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
      dragonCoinImg.src = './assets/game/dragon_coin.webp?v=3';

      const dragonCrestFrameImg = new Image();
      dragonCrestFrameImg.decoding = 'async';
      dragonCrestFrameImg.src = './assets/aistudio/dragon_crest_frame.webp?v=1';

      // Reversible trial: set to false to restore the separate right-side emblem + radial egg charge ring
      const USE_HERO_ELEMENT_RING = true;
      const HUD_FRAME_STORAGE_KEY = 'blok8x8_hud_frame_v4';
      const HUD_FRAME_STYLES = [
        { id: 'elemental', aspect: 1.000, holeCx: 0.4902, holeCy: 0.4824, holeRx: 0.291, holeRy: 0.296, clipShape: 'circle',  elemLayout: 'ringArcs', pScale: 2.30, pYOff: 0.455, labelKey: 'hudFrameElemental' }
      ];
      const ELEMENTAL_RING_ARCS = [
        { petId: 'water_dragon',     aStart: -158.0, aEnd:  -92.8, rIn: 0.316, rOut: 0.412, midDeg: -125.4 },
        { petId: 'air_dragon',       aStart:  -87.2, aEnd:  -21.0, rIn: 0.316, rOut: 0.412, midDeg:  -54.1 },
        { petId: 'fire_dragon',      aStart:  -14.2, aEnd:   49.0, rIn: 0.318, rOut: 0.418, midDeg:   17.4 },
        { petId: 'lightning_dragon', aStart:   53.2, aEnd:  126.8, rIn: 0.316, rOut: 0.418, midDeg:   90.0 },
        { petId: 'earth_dragon',     aStart:  131.0, aEnd:  195.8, rIn: 0.318, rOut: 0.422, midDeg:  163.4 }
      ];
      const HUD_FRAME_MAP = {};
      HUD_FRAME_STYLES.forEach((s) => { HUD_FRAME_MAP[s.id] = s; });
      function normalizeHudFrameStyle(val) {
        return HUD_FRAME_MAP[val] ? val : 'elemental';
      }
      function loadHudFrameStylePref() {
        try {
          return normalizeHudFrameStyle(localStorage.getItem(HUD_FRAME_STORAGE_KEY));
        } catch (_) {
          return 'elemental';
        }
      }
      let activeHudFrame = loadHudFrameStylePref();

      const hudFrameImgs = {};
      HUD_FRAME_STYLES.forEach((s) => {
        const im = new Image();
        im.decoding = 'async';
        const baseSrc = `./assets/game/frames/${s.id}.webp?v=${s.id === 'elemental' ? 2 : 3}`;
        let retries = 0;
        im.onerror = () => {
          if (retries < 3) {
            retries += 1;
            setTimeout(() => {
              im.src = `${baseSrc}&retry=${retries}_${Date.now()}`;
            }, 350 * retries);
          }
        };
        im.src = baseSrc;
        hudFrameImgs[s.id] = im;
      });
      const hudElementalArcsImg = new Image();
      hudElementalArcsImg.decoding = 'async';
      {
        const baseArcsSrc = './assets/game/frames/elemental_arcs.webp?v=2';
        let arcRetries = 0;
        hudElementalArcsImg.onerror = () => {
          if (arcRetries < 3) {
            arcRetries += 1;
            setTimeout(() => {
              hudElementalArcsImg.src = `${baseArcsSrc}&retry=${arcRetries}_${Date.now()}`;
            }, 350 * arcRetries);
          }
        };
        hudElementalArcsImg.src = baseArcsSrc;
      }

      // Neutral luminance crystal dragon-emblem egg + hero foreground finger masks (for crisp multi-element egg tinting)
      const crystalEggImg = new Image();
      crystalEggImg.src = './assets/game/crystal_dragon_egg.webp?v=1';
      const heroHandsFgImgs = {
        helaine: new Image(),
        ban: new Image(),
        helaine_forest: new Image(),
        helaine_mod: new Image(),
        helaine_witch: new Image(),
        ban_chef: new Image(),
        ban_rider: new Image(),
        ban_prince: new Image()
      };
      heroHandsFgImgs.helaine.src = './assets/game/helaine_hands_fg.webp?v=1';
      heroHandsFgImgs.ban.src = './assets/game/ban_hands_fg.webp?v=2';
      heroHandsFgImgs.helaine_forest.src = './assets/game/costumes/helaine_forest_hands_fg.webp?v=1';
      heroHandsFgImgs.helaine_mod.src = './assets/game/costumes/mod_helaine_hands_fg.webp?v=1';
      heroHandsFgImgs.helaine_witch.src = './assets/game/costumes/witch_helaine_hands_fg.webp?v=1';
      heroHandsFgImgs.ban_chef.src = './assets/game/costumes/chef_ban_hands_fg.webp?v=2';
      heroHandsFgImgs.ban_rider.src = './assets/game/costumes/rider_ban_hands_fg.webp?v=1';
      heroHandsFgImgs.ban_prince.src = './assets/game/costumes/ban_prince_hands_fg.webp?v=2';

      // Realistic 9:16 AAA elemental game backdrops (all 5 dragons)
      const REALISTIC_BG_ASSETS = {
        air_dragon: './assets/game/bg/air_bg.webp?v=1',
        water_dragon: './assets/game/bg/water_bg.webp?v=1',
        earth_dragon: './assets/game/bg/earth_bg.webp?v=1',
        fire_dragon: './assets/game/bg/fire_bg.webp?v=1',
        lightning_dragon: './assets/game/bg/lightning_bg_gold.webp'
      };
      const REALISTIC_BG_FALLBACKS = {
        lightning_dragon: './assets/game/bg/lightning_bg_gold.jpg'
      };
      // Removed full-screen Air Dragon summon backdrop swap during attacks
      const REALISTIC_SUMMON_ASSETS = {};
      const realisticBgImgs = {};
      Object.keys(REALISTIC_BG_ASSETS).forEach((id) => {
        const im = new Image();
        let tries = 0;
        const primarySrc = REALISTIC_BG_ASSETS[id];
        const fallbackSrc = REALISTIC_BG_FALLBACKS[id] || primarySrc;
        im.onerror = () => {
          tries += 1;
          if (tries === 1 && fallbackSrc !== primarySrc) {
            im.src = fallbackSrc;
          } else if (tries <= 3) {
            const sep = fallbackSrc.includes('?') ? '&' : '?';
            setTimeout(() => {
              im.src = `${fallbackSrc}${sep}retry=${tries}_${Date.now()}`;
            }, 400 * tries);
          }
        };
        im.src = primarySrc;
        realisticBgImgs[id] = im;
      });
      const realisticSummonImgs = {};
      Object.keys(REALISTIC_SUMMON_ASSETS).forEach((id) => {
        const im = new Image();
        im.decoding = 'async';
        im.src = REALISTIC_SUMMON_ASSETS[id];
        realisticSummonImgs[id] = im;
      });

      function setHudFrameStyle(styleId, showNotice = false) {
        const next = normalizeHudFrameStyle(styleId);
        activeHudFrame = next;
        try { localStorage.setItem(HUD_FRAME_STORAGE_KEY, next); } catch (_) {}
        if (typeof render !== 'undefined') render._heroRingCache = null;
        if (typeof computeLayout === 'function') computeLayout();
        if (typeof syncHudFrameUI === 'function') syncHudFrameUI();
        if (showNotice && typeof showToast === 'function' && typeof tr === 'function') {
          const t = tr();
          const spec = HUD_FRAME_MAP[next];
          showToast(t.hudFrameStyle || 'Portrait Frame', (spec && t[spec.labelKey]) || next);
        }
      }

      const HERO_RING_SEGMENTS = [
        { petId: 'air_dragon',       a0: -Math.PI * 0.5,        a1: -Math.PI * 0.5 + (Math.PI * 2) / 5 },
        { petId: 'fire_dragon',      a0: -Math.PI * 0.5 + (Math.PI * 2) / 5, a1: -Math.PI * 0.5 + (Math.PI * 4) / 5 },
        { petId: 'lightning_dragon', a0: -Math.PI * 0.5 + (Math.PI * 4) / 5, a1: -Math.PI * 0.5 + (Math.PI * 6) / 5 },
        { petId: 'earth_dragon',     a0: -Math.PI * 0.5 + (Math.PI * 6) / 5, a1: -Math.PI * 0.5 + (Math.PI * 8) / 5 },
        { petId: 'water_dragon',     a0: -Math.PI * 0.5 + (Math.PI * 8) / 5, a1: -Math.PI * 0.5 + Math.PI * 2 }
      ];

      // Reversible trial: set to false to instantly restore the previous lotus Dragon Crest
      const USE_DRAGON_EYE_CREST = true;
      const dragonEyeCrestImg = new Image();
      dragonEyeCrestImg.decoding = 'async';
      dragonEyeCrestImg.src = './assets/game/dragon_eye_crest.webp?v=1';
      const DRAGON_EYE_CREST_ASPECT = 490 / 512;
      const DRAGON_EYE_SEGMENT_ANCHORS = {
        water_dragon:     { cu: 0.27, cv: 0.19, vMin: 0.08 },
        air_dragon:       { cu: 0.73, cv: 0.19, vMin: 0.08 },
        earth_dragon:     { cu: 0.11, cv: 0.56, vMin: 0.36 },
        fire_dragon:      { cu: 0.89, cv: 0.56, vMin: 0.36 },
        lightning_dragon: { cu: 0.50, cv: 0.88, vMin: 0.74 }
      };

      const questsScrollImg = new Image();
      questsScrollImg.decoding = 'async';
      questsScrollImg.src = './assets/game/quests_scroll.webp?v=1';
      const QUESTS_SCROLL_ASPECT = 296 / 241;

      const rankingEmblemImg = new Image();
      rankingEmblemImg.decoding = 'async';
      rankingEmblemImg.src = './assets/game/ranking_emblem.webp?v=1';
      const RANKING_EMBLEM_ASPECT = 296 / 300;

      const arenaEmblemImg = new Image();
      arenaEmblemImg.decoding = 'async';
      arenaEmblemImg.src = './assets/game/arena_emblem.webp?v=1';

      const marketEmblemImg = new Image();
      marketEmblemImg.decoding = 'async';
      marketEmblemImg.src = './assets/game/market_emblem.webp?v=1';

      // Exact pixel-verified interior crystal chamber polygons (528x406 aspect ratio)
      const DRAGON_CREST_ASPECT = 528 / 406;
      const DRAGON_CREST_CHAMBERS = {
        water_dragon: {
          poly: [[0.060,0.448],[0.216,0.448],[0.312,0.585],[0.398,0.754],[0.220,0.706],[0.104,0.620],[0.066,0.512]],
          cu: 0.218, cv: 0.592, vMin: 0.448, vMax: 0.754, labelU: 0.145, labelV: 0.790
        },
        earth_dragon: {
          poly: [[0.250,0.200],[0.342,0.268],[0.405,0.348],[0.452,0.728],[0.365,0.648],[0.270,0.535],[0.222,0.442],[0.222,0.300]],
          cu: 0.326, cv: 0.448, vMin: 0.200, vMax: 0.728, labelU: 0.272, labelV: 0.165
        },
        fire_dragon: {
          poly: [[0.500,0.088],[0.558,0.192],[0.592,0.288],[0.554,0.555],[0.532,0.642],[0.500,0.676],[0.468,0.642],[0.446,0.555],[0.408,0.288],[0.442,0.192]],
          cu: 0.500, cv: 0.375, vMin: 0.088, vMax: 0.676, labelU: 0.500, labelV: 0.015
        },
        lightning_dragon: {
          poly: [[0.750,0.200],[0.778,0.300],[0.778,0.442],[0.730,0.535],[0.635,0.648],[0.548,0.728],[0.595,0.348],[0.658,0.268]],
          cu: 0.674, cv: 0.448, vMin: 0.200, vMax: 0.728, labelU: 0.728, labelV: 0.165
        },
        air_dragon: {
          poly: [[0.940,0.448],[0.934,0.512],[0.896,0.620],[0.780,0.706],[0.602,0.754],[0.688,0.585],[0.784,0.448]],
          cu: 0.782, cv: 0.592, vMin: 0.448, vMax: 0.754, labelU: 0.855, labelV: 0.790
        }
      };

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
          try {
            return buildStyleFromArt(artImg, gem, sizePx, dpr, style);
          } catch (_) {}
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
          try {
            ctx.drawImage(artImg, x - bleed, y - bleed, size + bleed * 2, size + bleed * 2);
            ctx.globalAlpha = prev;
            ctx.imageSmoothingEnabled = prevSmooth;
            ctx.imageSmoothingQuality = prevQual;
            return;
          } catch (_) {
            ctx.globalAlpha = prev;
            ctx.imageSmoothingEnabled = prevSmooth;
            ctx.imageSmoothingQuality = prevQual;
          }
        }
        const sprite = gemSprites.get(gemIndex);
        if (!sprite || !sprite.canvas || sprite.canvas.width <= 0 || sprite.canvas.height <= 0 || !(sprite.size > 0)) return;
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
        const vwRaw = Math.round((shellRect && shellRect.width > 0) ? shellRect.width : (window.innerWidth || document.documentElement.clientWidth || 0));
        const vhRaw = Math.round((shellRect && shellRect.height > 0) ? shellRect.height : (window.innerHeight || document.documentElement.clientHeight || 0));
        const vw = Math.max(1, vwRaw || 405);
        const vh = Math.max(1, vhRaw || 720);
        const safe = getSafeAreaInsets();

        // Fill 100% of every phone/tablet portrait screen edge-to-edge (zero black bars!).
        // Only cap width on wide landscape desktop screens so the 8x8 board stays well-proportioned.
        let cw = vw;
        let ch = vh;
        if (vw / Math.max(1, vh) > 0.78) {
          ch = vh;
          cw = Math.max(1, Math.min(vw, Math.round(ch * 0.62)));
        }

        const isFullWidth = Math.abs(cw - vw) <= 2;
        const safeTop = safe.top;
        const safeBottom = safe.bottom;
        const safeLeft = isFullWidth ? safe.left : 0;
        const safeRight = isFullWidth ? safe.right : 0;

        // Adaptive DPR: 1.25 on budget phones, 1.5 on modern phones, 2.0 on desktop
        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), MOBILE_MAX_DPR);
        canvas.style.width = cw + 'px';
        canvas.style.height = ch + 'px';
        canvas.width = Math.max(1, Math.round(cw * dpr));
        canvas.height = Math.max(1, Math.round(ch * dpr));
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
        const introBarH = isIntroBarActive ? 62 : 0;
        layout.headerTop = safeTop;
        layout.headerRowH = headerRowH;
        layout.headerCenterY = safeTop + headerRowH * 0.5;
        layout.introBarTop = safeTop + headerRowH + 22;
        layout.introBarH = introBarH;
        layout.headerH = safeTop + headerRowH + introBarH;

        // Sync tutorial overlay bar coordinates cleanly via CSS custom properties
        if (typeof document !== 'undefined' && document.documentElement) {
          document.documentElement.style.setProperty('--intro-bar-top', `${Math.round(layout.introBarTop)}px`);
          document.documentElement.style.setProperty('--intro-bar-w', `${Math.round(cw)}px`);
        }

        // Sanctuary Stage spans from top edge through hero + radial egg ring + nameplate
        const stageBodyH = USE_HERO_ELEMENT_RING
          ? Math.max(134, Math.min(Math.round((usableH - introBarH) * 0.252), 252))
          : Math.max(116, Math.min(Math.round((usableH - introBarH) * 0.205), 198));
        layout.stageH = Math.round(layout.headerH + stageBodyH);

        const stageMidTop = layout.headerH;
        const stageMidH = layout.stageH - stageMidTop;
        layout.eggX = cw / 2;
        layout.eggRadius = Math.max(24, Math.min(cw * 0.095, stageMidH * 0.34));
        layout.eggY = stageMidTop + stageMidH * 0.45;

        // Compact anchor under hero medallion for nameplate + mini egg counter chip
        layout.barW = Math.min(cw * 0.44, 152);
        layout.barH = 14;
        layout.barX = (cw - layout.barW) / 2;
        layout.barY = layout.stageH - layout.barH - Math.max(2, usableH * 0.004);

        // Top-right HUD buttons (Settings far right, Restart, Bag, Badges, Notifications)
        const btnR = cw <= 365 ? 13 : (cw <= 400 ? 14 : Math.max(15, Math.min(18, cw * 0.043)));
        const gap = cw <= 400 ? 4 : 6;
        layout.soundBtn = { x: cw - 12 - safeRight - btnR, y: layout.headerCenterY, r: btnR }; // Settings Gear (far right)
        layout.restartBtn = { x: layout.soundBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR }; // Restart (left of Settings)
        layout.bagBtn = { x: layout.restartBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR }; // Bag (left of Restart)
        layout.badgesBtn = { x: layout.bagBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR }; // Badges (left of Bag)
        layout.notifBtn = { x: layout.badgesBtn.x - btnR * 2 - gap, y: layout.headerCenterY, r: btnR }; // Notifications (left of Badges)
        layout.albumBtn = { x: -999, y: -999, r: 0 };

        // Bottom regions: 3-Joker Power Strip + 3-Piece Dock (keep safeBottom clear for gesture bar)
        layout.powerH = Math.max(42, Math.round(usableH * 0.062));
        const dockMinH = USE_HERO_ELEMENT_RING
          ? Math.max(86, Math.round(usableH * 0.145))
          : Math.max(94, Math.round(usableH * 0.155));
        const bottomPad = safeBottom + 10;
        const middleAvailH = Math.max(120, ch - layout.stageH - layout.powerH - dockMinH - bottomPad - (USE_HERO_ELEMENT_RING ? 14 : 18));
        const maxBoardW = Math.max(120, cw - 20 - safeLeft - safeRight);
        const boardOuter = Math.max(120, Math.floor(Math.min(maxBoardW, middleAvailH)));

        layout.boardW = boardOuter;
        layout.boardX = Math.floor((cw - boardOuter) / 2);
        layout.boardY = Math.floor(layout.stageH + (USE_HERO_ELEMENT_RING ? 4 : 6) + Math.max(0, (middleAvailH - boardOuter) / 2));
        layout.boardPad = Math.max(7, Math.round(boardOuter * 0.025));
        layout.cellGap = Math.max(2, Math.round(boardOuter * 0.008));
        layout.cellSize = Math.max(8, (boardOuter - layout.boardPad * 2 - layout.cellGap * (GRID_SIZE - 1)) / GRID_SIZE);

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

        if (USE_HERO_ELEMENT_RING) {
          const topPad = 4;
          const botPad = 6;
          const availForRing = Math.max(114, layout.boardY - (layout.headerH + topPad) - botPad);
          const ringCx = layout.eggX;
          const frameMode = normalizeHudFrameStyle(activeHudFrame);
          const spec = HUD_FRAME_MAP[frameMode] || HUD_FRAME_STYLES[0];
          const aspect = spec.aspect || 1;
          const elemLayout = spec.elemLayout;

          const isRingArcs = elemLayout === 'ringArcs';
          const ringTopPad = isRingArcs ? 2 : topPad;
          const ringBotPad = isRingArcs ? 2 : botPad;
          const availForRingScaled = isRingArcs
            ? Math.max(114, layout.boardY - (layout.headerH + ringTopPad) - ringBotPad)
            : availForRing;
          // Reserve clean dedicated strip beneath relic-bar frames; 5-Element ring fills only the existing free space above the 8x8 board!
          const botElemReserve = isRingArcs ? 0 : Math.round(Math.max(24, Math.min(30, availForRing * 0.175)));
          const maxFwByW = isRingArcs
            ? Math.round(cw * 0.68)
            : frameMode === 'seraph'
              ? Math.min(cw * 0.56, 224)
              : Math.min(cw * 0.48, 200);
          const maxFhByH = isRingArcs
            ? Math.max(112, availForRingScaled)
            : Math.max(88, Math.min(availForRing - botElemReserve - 2, 168));
          let fh = maxFhByH;
          let fw = fh * aspect;
          if (fw > maxFwByW) {
            fw = maxFwByW;
            fh = fw / aspect;
          }
          fw = Math.round(fw);
          fh = Math.round(fh);
          const fx = Math.round(ringCx - fw * 0.5);
          const fy = Math.round(layout.headerH + ringTopPad + Math.max(0, (availForRingScaled - botElemReserve - fh) * (isRingArcs ? 0.50 : 0.42)));
          const holeCx = fx + fw * spec.holeCx;
          const holeCy = fy + fh * spec.holeCy;
          const holeRx = fw * spec.holeRx;
          const holeRy = fh * spec.holeRy;
          const holeR = Math.min(holeRx, holeRy);
          const baseOrder = ['water_dragon', 'earth_dragon', 'lightning_dragon', 'fire_dragon', 'air_dragon'];
          const elems = [];
          let relicBar = null;
          let ringFootprint = Math.round(fw * 0.48 + 4);

          if (isRingArcs) {
            ELEMENTAL_RING_ARCS.forEach((arc) => {
              const rad = arc.midDeg * Math.PI / 180;
              const midR = ((arc.rIn + arc.rOut) * 0.5) * fw;
              const ex = holeCx + Math.cos(rad) * midR;
              const ey = holeCy + Math.sin(rad) * midR;
              elems.push({
                petId: arc.petId,
                x: ex,
                y: ey,
                r: Math.max(12, fw * 0.048),
                w: Math.max(24, fw * 0.095),
                h: Math.max(24, fw * 0.095),
                ang: arc.midDeg,
                arc
              });
            });
          } else {
            // Unified sculpted 5-chamber liquid-crystal relic bar docked cleanly beneath the portrait
            const barH = Math.round(Math.max(18, Math.min(22, botElemReserve - 6)));
            const barW = Math.round(Math.min(cw * 0.54, Math.max(152, Math.min(198, fw * 1.18))));
            const barX = Math.round(ringCx - barW * 0.5);
            const barY = Math.round(Math.min(layout.boardY - barH - 5, fy + fh + Math.max(4, (botElemReserve - barH) * 0.5)));
            const padX = 4;
            const padY = 3;
            const divGap = 3;
            const cellW = (barW - padX * 2 - divGap * 4) / 5;
            const cellH = barH - padY * 2;
            baseOrder.forEach((petId, i) => {
              const cxCell = barX + padX + i * (cellW + divGap);
              const cyCell = barY + padY;
              elems.push({
                petId,
                x: cxCell + cellW * 0.5,
                y: cyCell + cellH * 0.5,
                cellX: cxCell,
                cellY: cyCell,
                cellW,
                cellH,
                r: Math.min(cellW, cellH) * 0.5,
                w: cellW,
                h: cellH,
                ang: 0
              });
            });
            relicBar = { x: barX, y: barY, w: barW, h: barH, padX, padY, divGap, cellW, cellH };
            ringFootprint = Math.round(Math.max(fw * 0.5, barW * 0.5 + 8) + 4);
          }

          layout.eggY = holeCy;
          layout.heroRing = {
            enabled: true,
            mode: frameMode,
            clipShape: spec.clipShape,
            elemLayout,
            pScale: spec.pScale || 2.26,
            pYOff: spec.pYOff || 0.46,
            cx: ringCx,
            cy: holeCy,
            fx,
            fy,
            fw,
            fh,
            holeCx,
            holeCy,
            holeRx,
            holeRy,
            rOuter: Math.round(Math.max(fw, fh) * 0.5),
            rInner: Math.round(holeR),
            thick: 12,
            badgeR: 0,
            relicBar,
            elems,
            segments: HERO_RING_SEGMENTS
          };
          layout.dragonStrip = { x: -999, y: -999, w: 0, h: 0, isCrest: false, hidden: true };
          layout.dragonBars = {};
          elems.forEach((el) => {
            const hw = Math.max(14, el.w * 0.65);
            const hh = Math.max(14, el.h * 0.65);
            layout.dragonBars[el.petId] = { x: el.x - hw, y: el.y - hh, w: hw * 2, h: hh * 2, gx: el.x, gy: el.y };
          });

          // Symmetrical flanking icons flush above the 8x8 board: Quests (left) & Ranking (right) — equal size, aligned baseline, Cinzel labels below
          const sideGapW = Math.max(30, Math.floor((ringCx - ringFootprint) - 8 - safeLeft - 5));
          const emblemLabelReserve = 14;
          const sideMaxH = Math.max(30, layout.boardY - (layout.headerH + 46) - emblemLabelReserve - 6);
          const iconBox = Math.round(Math.max(32, Math.min(58, sideGapW, sideMaxH)));
          const sideY = Math.round(layout.boardY - emblemLabelReserve - 5 - iconBox);
          const leftAvailEnd = ringCx - ringFootprint - 5;
          const scrollX = Math.round(Math.max(5 + safeLeft, leftAvailEnd - iconBox - Math.min(20, Math.max(2, (leftAvailEnd - 5 - safeLeft - iconBox) * 0.42))));
          const rankX = Math.round(cw - scrollX - iconBox);
          const emblemLabelY = sideY + iconBox + 9;

          layout.promoBtn = { x: -999, y: -999, w: 0, h: 0 };
          layout.shopBtn = { x: -999, y: -999, w: 0, h: 0 };
          layout.questsBtn = { x: scrollX, y: sideY, w: iconBox, h: iconBox, hideLabel: false, labelY: emblemLabelY, narrow: iconBox < 42 };
          layout.rankBtn = { x: rankX, y: sideY, w: iconBox, h: iconBox, hideLabel: false, labelY: emblemLabelY, narrow: iconBox < 42 };
          layout.adminBtn = { x: -999, y: -999, w: 0, h: 0 };
          layout.modeBtn = { x: -999, y: -999, w: 0, h: 0 };
          layout.musicBtn = { x: -999, y: -999, w: 0, h: 0 };
        } else {
        layout.heroRing = null;
        // Right-side large 5-element liquid-filling Dragon Crest nestled down-left clear of hero ring + nameplate, flush above the 8x8 board
        const stageBodyHCrest = Math.max(122, layout.stageH - layout.headerH);
        const portraitSizeCrest = Math.min(cw * 0.62, stageBodyHCrest * 1.18);
        const heroCenterY = layout.eggY - 2;
        const heroRingRx = portraitSizeCrest * 0.474;
        const heroRingRy = portraitSizeCrest * 0.494;
        const heroRightEdge = layout.eggX + portraitSizeCrest * 0.472 + 9;
        const stageBodyAvail = Math.max(102, layout.stageH - layout.headerH - 12);
        const labelReserveH = 19;
        const availRightW = Math.max(78, cw - heroRightEdge - 5 - safeRight);
        const maxCrestHOld = Math.max(62, stageBodyAvail - labelReserveH);
        const prevCrestW = Math.round(Math.min(availRightW, maxCrestHOld * DRAGON_CREST_ASPECT, 152));
        const prevCrestH = Math.round(prevCrestW / DRAGON_CREST_ASPECT);
        const prevCrestY = Math.round(Math.max(layout.headerH + 4, Math.min(layout.barY - prevCrestH - labelReserveH + 10, heroCenterY - prevCrestH * 0.46)));
        const scrollLabelY = prevCrestY + prevCrestH + 10;

        // Place upright textless Dragon Crest flush above the top edge of the 8x8 board, sized generously clear of hero ring & nameplate
        const npWEst = Math.min(cw * 0.56, 122);
        const npRightEdge = layout.eggX + npWEst * 0.5;
        const npTopY = Math.round(layout.barY - 12);
        const npBottomY = npTopY + 16;
        const crestBottomTarget = Math.round(layout.boardY - 4);
        const maxHFromHeader = Math.max(52, crestBottomTarget - (layout.headerH + 4));
        const rightEdgeLimit = cw - 5 - safeRight;
        const ringRightAtY = (y) => {
          const dy = (y - heroCenterY) / heroRingRy;
          return Math.abs(dy) < 1 ? (layout.eggX + heroRingRx * Math.sqrt(1 - dy * dy)) : layout.eggX;
        };
        const crestAspectActive = USE_DRAGON_EYE_CREST ? DRAGON_EYE_CREST_ASPECT : DRAGON_CREST_ASPECT;
        const crestMaxWCap = USE_DRAGON_EYE_CREST ? 138 : 164;
        const maxCrestWSearch = Math.min(crestMaxWCap, Math.floor(Math.min(rightEdgeLimit - (layout.eggX + heroRingRx * 0.28), maxHFromHeader * crestAspectActive)));
        let crestW = Math.max(58, Math.min(prevCrestW, maxCrestWSearch));
        let crestH = Math.round(crestW / crestAspectActive);
        let crestY = crestBottomTarget - crestH;
        let crestX = rightEdgeLimit - crestW;
        for (let w = Math.max(72, maxCrestWSearch); w >= 58; w--) {
          const h = Math.round(w / crestAspectActive);
          if (h > maxHFromHeader) continue;
          const y = crestBottomTarget - h;
          const maxRingX = Math.max(
            ringRightAtY(USE_DRAGON_EYE_CREST ? y + h * 0.14 : y),
            ringRightAtY(y + h * (USE_DRAGON_EYE_CREST ? 0.34 : 0.25)),
            ringRightAtY(y + h * 0.55),
            ringRightAtY(y + h * (USE_DRAGON_EYE_CREST ? 0.78 : 0.80))
          );
          const minLeftRing = Math.ceil(maxRingX + 5);
          const minLeftNp = (y + h * 0.88 > npTopY && y < npBottomY) ? Math.ceil(npRightEdge + 5) : 0;
          const minLeft = Math.max(minLeftRing, minLeftNp);
          if (minLeft + w <= rightEdgeLimit) {
            crestW = w;
            crestH = h;
            crestY = y;
            crestX = Math.round(minLeft + (rightEdgeLimit - (minLeft + w)) * 0.5);
            break;
          }
        }
        layout.dragonStrip = { x: crestX, y: crestY, w: crestW, h: crestH, gap: 0, isCrest: true, isEyeCrest: USE_DRAGON_EYE_CREST, hideLabel: true, labelY: crestY + crestH };
        layout.dragonBars = {};
        PETS.forEach((p) => {
          const ch = USE_DRAGON_EYE_CREST
            ? (DRAGON_EYE_SEGMENT_ANCHORS[p.id] || DRAGON_EYE_SEGMENT_ANCHORS.fire_dragon)
            : (DRAGON_CREST_CHAMBERS[p.id] || DRAGON_CREST_CHAMBERS.fire_dragon);
          const gx = crestX + ch.cu * crestW;
          const gy = crestY + ch.cv * crestH;
          layout.dragonBars[p.id] = { x: gx - 16, y: gy - 16, w: 32, h: 32, gx, gy };
        });

        // Left edge of sanctuary stage: equal-sized QUESTS + RANKINGS icons aligned flush above the 8x8 board with Cinzel labels below
        const leftPad = 6 + safeLeft;
        const legacyLabelReserve = 14;
        const emblemBottomTarget = Math.round(layout.boardY - legacyLabelReserve - 5);
        const maxHFromScore = Math.max(30, emblemBottomTarget - (layout.headerH + 46));
        const npLeftEdge = layout.eggX - npWEst * 0.5;
        const ringLeftAtY = (y) => {
          const dy = (y - heroCenterY) / heroRingRy;
          return Math.abs(dy) < 1 ? (layout.eggX - heroRingRx * Math.sqrt(1 - dy * dy)) : layout.eggX;
        };
        let boxSz = 34;
        let iconGap = 6, leftGroupStart = leftPad;
        let emblemY = emblemBottomTarget - boxSz;
        for (let sz = Math.min(58, Math.floor(maxHFromScore)); sz >= 28; sz--) {
          const yCand = emblemBottomTarget - sz;
          const gCand = cw >= 700 ? 14 : (sz >= 46 ? 9 : 6);
          const totalW = sz + gCand + sz;
          const minRingX = Math.min(
            ringLeftAtY(yCand),
            ringLeftAtY(yCand + sz * 0.25),
            ringLeftAtY(yCand + sz * 0.55),
            ringLeftAtY(yCand + sz * 0.85)
          );
          const maxRightRing = Math.floor(minRingX - 5);
          const maxRightNp = (yCand + sz * 0.92 > npTopY && yCand < npBottomY) ? Math.floor(npLeftEdge - 5) : cw;
          const maxRight = Math.min(maxRightRing, maxRightNp);
          if (leftPad + totalW <= maxRight) {
            boxSz = sz;
            iconGap = gCand;
            emblemY = yCand;
            leftGroupStart = Math.round(leftPad + (maxRight - (leftPad + totalW)) * 0.5);
            break;
          }
        }
        const scrollX = leftGroupStart;
        const rankX = leftGroupStart + boxSz + iconGap;
        const legacyLabelY = emblemY + boxSz + 9;
        layout.promoBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.shopBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.questsBtn = { x: scrollX, y: emblemY, w: boxSz, h: boxSz, hideLabel: false, labelY: legacyLabelY, narrow: boxSz < 40 };
        layout.rankBtn = { x: rankX, y: emblemY, w: boxSz, h: boxSz, hideLabel: false, labelY: legacyLabelY, narrow: boxSz < 40 };
        layout.adminBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.modeBtn = { x: -999, y: -999, w: 0, h: 0 };
        layout.musicBtn = { x: -999, y: -999, w: 0, h: 0 };
        } // end USE_HERO_ELEMENT_RING else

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
        const amh = 678;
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
          { id: 'reset_all', label: 'RESET ALL', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 207, w: thirdW, h: 25 },
          { id: 'reset_cooldowns', label: 'RESET CD', x: amx + abPad, y: amy + 238, w: thirdW, h: 26 },
          { id: 'test_arena_cap', label: 'ARENA 10/10', x: amx + abPad + thirdW + abGap, y: amy + 238, w: thirdW, h: 26 },
          { id: 'reset_keep_account', label: 'RESET LV.1', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 238, w: thirdW, h: 26 }
        ];
        BLOCK_STYLES.forEach((st, idx) => {
          const col = idx % styleCols;
          const row = Math.floor(idx / styleCols);
          adminBtns.push({
            id: `bstyle_${st.id}`,
            blockStyleVal: st.id,
            label: st.label,
            x: amx + abPad + col * (styleW + styleGapX),
            y: amy + 288 + row * (styleH + styleGapY),
            w: styleW,
            h: styleH
          });
        });
        PETS.forEach((p, idx) => {
          const rowY = amy + 398 + idx * 36;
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
        adminBtns.push(
          { id: 'unlock_costumes', label: 'UNLOCK SKINS', x: amx + abPad, y: amy + 600, w: thirdW, h: 28 },
          { id: 'lock_costumes', label: 'LOCK SKINS', x: amx + abPad + thirdW + abGap, y: amy + 600, w: thirdW, h: 28 },
          { id: 'toggle_equip_costumes', label: 'WEAR SKINS', x: amx + abPad + (thirdW + abGap) * 2, y: amy + 600, w: thirdW, h: 28 },
          { id: 'reset_pass_rewards', label: 'RESET PASS REW', x: amx + abPad, y: amy + 635, w: halfW, h: 28 },
          { id: 'toggle_royal_pass', label: 'ROYAL PASS', x: amx + abPad + halfW + abGap, y: amy + 635, w: halfW, h: 28 }
        );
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

