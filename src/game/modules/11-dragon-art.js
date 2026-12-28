      // =========================================================================
      // 10. REALISTIC DARK-FANTASY DRAGON CRESTS & SILHOUETTES
      // =========================================================================
      function drawMysteryDragonIcon(cx, cy, s, alpha = 1) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalAlpha = alpha;
        // Sharp horned dark dragon silhouette
        ctx.fillStyle = '#0D1329';
        ctx.strokeStyle = '#FFD96B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        // Swept left & right horns + angular head
        ctx.moveTo(0, -s * 0.92);
        ctx.lineTo(s * 0.42, -s * 0.56);
        ctx.lineTo(s * 0.98, -s * 1.02);
        ctx.lineTo(s * 0.72, -s * 0.24);
        ctx.lineTo(s * 0.92, s * 0.14);
        ctx.lineTo(s * 0.42, s * 0.72);
        ctx.lineTo(0, s * 0.96);
        ctx.lineTo(-s * 0.42, s * 0.72);
        ctx.lineTo(-s * 0.92, s * 0.14);
        ctx.lineTo(-s * 0.72, -s * 0.24);
        ctx.lineTo(-s * 0.98, -s * 1.02);
        ctx.lineTo(-s * 0.42, -s * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Glowing golden ? rune inside silhouette
        ctx.fillStyle = '#FFE373';
        ctx.shadowColor = 'rgba(255, 210, 80, 0.85)';
        ctx.shadowBlur = 7;
        ctx.font = `900 ${Math.round(s * 1.15)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', 0, s * 0.08);
        ctx.restore();
      }

      function drawMonster(petId, cx, cy, r, t, silhouette = false) {
        const pet = PET_MAP[petId] || PETS[0];
        const pulse = 0.88 + 0.12 * Math.sin(t * 2.8);

        ctx.save();
        ctx.translate(cx, cy);

        // Elemental rim halo behind crest
        if (!silhouette) {
          const halo = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.15);
          halo.addColorStop(0, pet.aura);
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }

        // Sharp outer wing-crest plates
        const baseFill = silhouette ? '#0A0E22' : pet.shellBot;
        const midFill = silhouette ? '#121833' : pet.shellMid;
        const edgeCol = silhouette ? 'rgba(130, 150, 195, 0.25)' : pet.ring;

        ctx.save();
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.scale(side, 1);
          // Upper swept jagged horns
          ctx.fillStyle = silhouette ? '#141B38' : (petId === 'earth_dragon' ? '#C4A064' : petId === 'lightning_dragon' ? '#D6D9FF' : pet.core);
          ctx.globalAlpha = silhouette ? 0.65 : 0.92;
          ctx.beginPath();
          ctx.moveTo(r * 0.18, -r * 0.42);
          ctx.lineTo(r * 0.56, -r * 1.06);
          ctx.lineTo(r * 0.92, -r * 0.88);
          ctx.lineTo(r * 0.58, -r * 0.56);
          ctx.lineTo(r * 0.48, -r * 0.28);
          ctx.closePath();
          ctx.fill();

          // Lateral spiked jaw / frill blades
          const fg = ctx.createLinearGradient(r * 0.2, -r * 0.2, r * 1.05, r * 0.4);
          fg.addColorStop(0, midFill);
          fg.addColorStop(1, baseFill);
          ctx.fillStyle = fg;
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.moveTo(r * 0.36, -r * 0.28);
          ctx.lineTo(r * 1.06, -r * 0.36);
          ctx.lineTo(r * 0.78, -r * 0.04);
          ctx.lineTo(r * 0.98, r * 0.24);
          ctx.lineTo(r * 0.52, r * 0.48);
          ctx.lineTo(r * 0.26, r * 0.22);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = edgeCol;
          ctx.lineWidth = Math.max(0.8, r * 0.04);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        // Main angular obsidian/metallic dragon skull
        const sg = ctx.createLinearGradient(0, -r * 0.75, 0, r * 0.85);
        sg.addColorStop(0, silhouette ? '#1B2344' : pet.shellMid);
        sg.addColorStop(0.55, silhouette ? '#0D132B' : pet.shellBot);
        sg.addColorStop(1, silhouette ? '#060916' : '#080B14');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.74);
        ctx.lineTo(r * 0.42, -r * 0.44);
        ctx.lineTo(r * 0.52, -r * 0.06);
        ctx.lineTo(r * 0.34, r * 0.44);
        ctx.lineTo(r * 0.14, r * 0.78);
        ctx.lineTo(0, r * 0.9);
        ctx.lineTo(-r * 0.14, r * 0.78);
        ctx.lineTo(-r * 0.34, r * 0.44);
        ctx.lineTo(-r * 0.52, -r * 0.06);
        ctx.lineTo(-r * 0.42, -r * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = edgeCol;
        ctx.lineWidth = Math.max(1.1, r * 0.055);
        ctx.stroke();

        // Armored brow & nasal ridge highlight
        ctx.fillStyle = silhouette ? 'rgba(120,140,190,0.12)' : pet.accent;
        ctx.globalAlpha = silhouette ? 0.4 : 0.45;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(r * 0.16, -r * 0.12);
        ctx.lineTo(0, r * 0.74);
        ctx.lineTo(-r * 0.16, -r * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        if (silhouette) {
          ctx.fillStyle = 'rgba(180, 200, 240, 0.45)';
          ctx.font = `900 ${Math.round(r * 0.65)}px Georgia, serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', 0, r * 0.05);
          ctx.restore();
          return;
        }

        // Fierce glowing slit dragon eyes
        ctx.save();
        ctx.shadowColor = pet.ring;
        ctx.shadowBlur = Math.max(4, r * 0.25 * pulse);
        ctx.fillStyle = petId === 'earth_dragon' ? '#FFE178' : petId === 'lightning_dragon' ? '#FFFFFF' : pet.core;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(side * r * 0.11, -r * 0.02);
          ctx.lineTo(side * r * 0.37, -r * 0.18);
          ctx.lineTo(side * r * 0.3, -r * 0.01);
          ctx.lineTo(side * r * 0.13, r * 0.06);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Forehead elemental sigil gem
        ctx.fillStyle = pet.core;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.5);
        ctx.lineTo(r * 0.09, -r * 0.34);
        ctx.lineTo(0, -r * 0.2);
        ctx.lineTo(-r * 0.09, -r * 0.34);
        ctx.closePath();
        ctx.fill();

        // Distinct subtle element aura accents (nostril embers / lightning arcs / water mist)
        if (petId === 'lightning_dragon') {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1, r * 0.045);
          ctx.globalAlpha = 0.72 * pulse;
          ctx.beginPath();
          ctx.moveTo(-r * 0.65, -r * 0.52);
          ctx.lineTo(-r * 0.44, -r * 0.36);
          ctx.lineTo(-r * 0.55, -r * 0.16);
          ctx.moveTo(r * 0.65, -r * 0.52);
          ctx.lineTo(r * 0.44, -r * 0.36);
          ctx.lineTo(r * 0.55, -r * 0.16);
          ctx.stroke();
        } else if (petId === 'fire_dragon') {
          ctx.fillStyle = '#FFAE38';
          ctx.globalAlpha = 0.85 * pulse;
          ctx.beginPath();
          ctx.arc(-r * 0.1, r * 0.56, r * 0.045, 0, Math.PI * 2);
          ctx.arc(r * 0.1, r * 0.56, r * 0.045, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Cinematic flying dragon renderer using exact transparent Baby/Young/Adult artwork sprites
      function drawRealFlightDragon(pet, cx, cy, heading, scale, t, actionIntensity, stage = 0) {
        const st = Math.max(0, Math.min(2, stage | 0));
        const meta = DRAGON_FLY_META[pet.id];
        const spr = dragonFlyImages[pet.id] && dragonFlyImages[pet.id][st];
        const hasSprite = spr && spr.complete && spr.naturalWidth > 0;

        const evoMult = st === 2 ? 1.44 : st === 1 ? 1.2 : 0.96;
        const effScale = scale * evoMult;
        ctx.save();
        ctx.translate(cx, cy);

        // Deep dramatic elemental halo + wind-wake glow
        const auraR = (st === 2 ? 148 : st === 1 ? 114 : 84) * scale;
        const ag = ctx.createRadialGradient(0, 0, 8, 0, 0, auraR);
        ag.addColorStop(0, pet.aura);
        ag.addColorStop(0.5, pet.aura.replace(/[\d.]+\)$/, '0.22)'));
        ag.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Young/Adult swirling arcane energy rings + orbiting elemental sparks
        if (st >= 1) {
          ctx.save();
          ctx.rotate(t * (st >= 2 ? 2.6 : 1.9));
          ctx.strokeStyle = pet.ring;
          ctx.globalAlpha = (st >= 2 ? 0.68 : 0.42) + Math.sin(t * 8) * 0.16;
          ctx.lineWidth = st >= 2 ? 2.4 : 1.6;
          ctx.setLineDash(st >= 2 ? [16, 7, 4, 7] : [10, 8]);
          ctx.beginPath();
          ctx.arc(0, 0, (st >= 2 ? 116 : 90) * scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          const orbCount = st >= 2 ? 6 : 3;
          for (let oi = 0; oi < orbCount; oi++) {
            const oa = (oi / orbCount) * Math.PI * 2;
            const orad = (st >= 2 ? 116 : 90) * scale;
            ctx.fillStyle = '#FFFFFF';
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            ctx.arc(Math.cos(oa) * orad, Math.sin(oa) * orad, st >= 2 ? 3.2 : 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Expanding elemental shockwave pulse during active attack
        if (actionIntensity > 0.35) {
          const waveP = (t * 2.1) % 1;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = pet.ring;
          ctx.globalAlpha = (1 - waveP) * 0.46 * actionIntensity;
          ctx.lineWidth = 2.8 - waveP * 2;
          ctx.beginPath();
          ctx.arc(0, 0, (36 + waveP * (st === 2 ? 128 : st === 1 ? 98 : 74)) * scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Ground contact shadow giving real altitude depth over the 8x8 board
        ctx.save();
        ctx.translate(10 * effScale, (hasSprite ? 68 : 46) * effScale);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.40)';
        ctx.beginPath();
        ctx.ellipse(0, 0, (hasSprite ? 64 : 86) * effScale, 18 * effScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Render exact high-resolution card-matched transparent dragon sprite!
        if (hasSprite && meta) {
          const natFace = meta.facing[st] || 1;
          const moveDir = Math.cos(heading) >= -0.05 ? 1 : -1;
          const flipX = moveDir * natFace;
          // Gentle aerodynamic banking tilt (never flips upside down!)
          const bankTilt = Math.max(-0.28, Math.min(0.28, Math.sin(heading) * 0.24)) * moveDir;
          // Lively wing-flap / hover breathing animation (faster/bouncier for Baby, majestic for Adult)
          const flapFreq = st === 0 ? 12.5 : st === 1 ? 9.2 : 6.8;
          const bobY = Math.sin(t * flapFreq) * (st === 0 ? 7.5 : st === 1 ? 5.5 : 4.2) * scale;
          const flapScaleX = 1 + Math.sin(t * flapFreq) * (st === 0 ? 0.055 : 0.04);
          const flapScaleY = 1 - Math.sin(t * flapFreq) * (st === 0 ? 0.045 : 0.032);
          const attackPop = actionIntensity > 0.6 ? 1 + Math.sin(t * 18) * 0.032 : 1;

          const baseH = meta.basePx[st] * scale * attackPop;
          const aspect = spr.naturalWidth / Math.max(1, spr.naturalHeight);
          const drawH = baseH;
          const drawW = baseH * aspect;

          // Trailing luminous speed streaks behind the dragon
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.lineCap = 'round';
          for (let li = -1; li <= 1; li++) {
            const ly = bobY + li * drawH * 0.22;
            const len = (52 + st * 26) * scale * (0.75 + Math.sin(t * 16 + li) * 0.25);
            const lg = ctx.createLinearGradient(-moveDir * drawW * 0.2, ly, -moveDir * (drawW * 0.2 + len), ly);
            lg.addColorStop(0, pet.ring);
            lg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.strokeStyle = lg;
            ctx.globalAlpha = 0.42 * actionIntensity;
            ctx.lineWidth = (st === 2 ? 4.2 : 2.8) * scale;
            ctx.beginPath();
            ctx.moveTo(-moveDir * drawW * 0.12, ly);
            ctx.lineTo(-moveDir * (drawW * 0.18 + len), ly + Math.sin(t * 9 + li * 2) * 8);
            ctx.stroke();
          }
          ctx.restore();

          ctx.save();
          ctx.translate(0, bobY);
          ctx.rotate(bankTilt);
          ctx.scale(flipX * flapScaleX, flapScaleY);
          // Crisp elemental rim-glow shadow so silhouette pops heroically over the dark arena
          ctx.shadowColor = pet.ring;
          ctx.shadowBlur = (st === 2 ? 28 : st === 1 ? 20 : 14) * scale;
          ctx.drawImage(spr, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();

          // Luminous elemental mouth flare when unleashing attack power!
          if (actionIntensity > 0.45) {
            const [mxFrac, myFrac] = meta.mouth[st];
            const mx = mxFrac * drawW * moveDir;
            const my = bobY + myFrac * drawH;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const fgR = (st === 2 ? 32 : st === 1 ? 24 : 18) * scale * (0.85 + Math.sin(t * 24) * 0.25);
            const fg = ctx.createRadialGradient(mx, my, 1, mx, my, fgR);
            fg.addColorStop(0, '#FFFFFF');
            fg.addColorStop(0.45, pet.ring);
            fg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(mx, my, fgR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Comic/cinematic voiced battle shout caption synced right above the dragon!
          const loc = (typeof tr === 'function') ? tr() : null;
          const localizedList = loc && loc.dragonShouts && loc.dragonShouts[pet.id];
          const shout = (Array.isArray(localizedList) && localizedList[st]) ? localizedList[st] : meta.shouts[st];
          if (shout && t > 0.12 && t < 2.35) {
            const sAlpha = t < 0.24 ? (t - 0.12) / 0.12 : t > 1.9 ? Math.max(0, (2.35 - t) / 0.45) : 1;
            const popS = t < 0.26 ? 0.65 + ((t - 0.12) / 0.14) * 0.42 : 1.0 + Math.sin(t * 14) * 0.02;
            ctx.save();
            ctx.font = st === 2 ? '800 12px "Cinzel", Georgia, serif' : st === 0 ? '800 12px -apple-system, sans-serif' : '800 11.5px "Cinzel", Georgia, serif';
            const maxBubbleW = Math.min(270, Math.max(150, layout.w - 28));
            const maxTextW = maxBubbleW - 22;
            const words = String(shout).split(/\s+/);
            const lines = [];
            let cur = '';
            for (const word of words) {
              const test = cur ? `${cur} ${word}` : word;
              if (ctx.measureText(test).width > maxTextW && cur) {
                lines.push(cur);
                cur = word;
              } else {
                cur = test;
              }
            }
            if (cur) lines.push(cur);
            const lineH = 15;
            const longestW = lines.reduce((m, ln) => Math.max(m, ctx.measureText(ln).width), 0);
            const tw = Math.min(maxBubbleW, Math.max(76, longestW + 22));
            const th = lines.length * lineH + 10;
            const halfW = tw / 2;
            const clampedX = Math.max(-cx + halfW + 10, Math.min(layout.w - cx - halfW - 10, moveDir * 14));
            const sy = Math.max(-cy + th / 2 + 12, -drawH * 0.52 - 14 + bobY * 0.35);
            ctx.globalAlpha = sAlpha;
            ctx.translate(clampedX, sy);
            ctx.scale(popS, popS);
            ctx.fillStyle = st === 2 ? 'rgba(18, 8, 12, 0.92)' : st === 0 ? 'rgba(255, 250, 224, 0.96)' : 'rgba(12, 18, 42, 0.92)';
            roundRectPath(ctx, -tw / 2, -th / 2, tw, th, st === 0 ? 12 : 8);
            ctx.fill();
            ctx.strokeStyle = st === 2 ? '#FFE066' : pet.ring;
            ctx.lineWidth = st === 2 ? 2 : 1.6;
            ctx.stroke();
            ctx.fillStyle = st === 0 ? '#18141c' : '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const startY = -((lines.length - 1) * lineH) / 2 + 0.5;
            lines.forEach((ln, idx) => {
              ctx.fillText(ln, 0, startY + idx * lineH, maxTextW);
            });
            ctx.restore();
          }

          ctx.restore();
          return;
        }

        // Vector fallback only if sprite image hasn't finished decoding yet
        ctx.rotate(heading);
        ctx.scale(effScale, effScale);

        const flap = Math.sin(t * 10.6);
        const wingSwing = flap * (28 + stage * 6);
        const wingLag = Math.sin(t * 10.6 - 0.55) * (18 + stage * 4);
        const tailWave = Math.sin(t * 8.2) * 24;
        const wingSpan = stage === 2 ? 1.28 : stage === 1 ? 1.12 : 0.94;

        // Trailing luminous elemental energy ribbons from wingtips & tail
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.42;
        for (const side of [-1, 1]) {
          ctx.strokeStyle = pet.ring;
          ctx.lineWidth = 2.6 + stage;
          ctx.beginPath();
          ctx.moveTo(-22, side * 98 * wingSpan + wingLag * side * 0.5);
          ctx.quadraticCurveTo(-88, side * 112 * wingSpan + Math.sin(t * 9 + side) * 16, -155, side * 86 * wingSpan);
          ctx.stroke();
        }
        ctx.restore();

        // Tapered serpentine armored tail with layered ridge spines & signature elemental blade/plume
        ctx.save();
        const tailPts = [];
        for (let i = 0; i <= 10; i++) {
          const f = i / 10;
          const x = -22 - f * 136;
          const y = Math.sin(t * 8.2 - f * 2.8) * (20 * f + 3);
          tailPts.push({ x, y, r: (1 - f * 0.82) * (11.5 + stage * 1.5) });
        }
        ctx.beginPath();
        for (let i = 0; i < tailPts.length; i++) {
          const p = tailPts[i];
          if (i === 0) ctx.moveTo(p.x, p.y - p.r);
          else ctx.lineTo(p.x, p.y - p.r);
        }
        for (let i = tailPts.length - 1; i >= 0; i--) {
          const p = tailPts[i];
          ctx.lineTo(p.x, p.y + p.r);
        }
        ctx.closePath();
        const tg = ctx.createLinearGradient(-22, 0, -158, 0);
        tg.addColorStop(0, pet.shellMid);
        tg.addColorStop(0.55, pet.wingDark);
        tg.addColorStop(1, pet.accent);
        ctx.fillStyle = tg;
        ctx.fill();
        ctx.strokeStyle = pet.ring;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Glowing dorsal tail ridge spines
        for (let i = 1; i < tailPts.length - 1; i++) {
          const p = tailPts[i];
          ctx.fillStyle = pet.core;
          ctx.beginPath();
          ctx.moveTo(p.x + 4, p.y);
          ctx.lineTo(p.x - 2, p.y - p.r * 0.72);
          ctx.lineTo(p.x - 7, p.y);
          ctx.lineTo(p.x - 2, p.y + p.r * 0.72);
          ctx.closePath();
          ctx.fill();
        }
        // Signature spear / flame / feather tail finial
        const tip = tailPts[tailPts.length - 1];
        ctx.fillStyle = pet.id === 'fire_dragon' ? '#FFE26A' : pet.ring;
        ctx.shadowColor = pet.ring;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        if (pet.id === 'fire_dragon') {
          ctx.moveTo(tip.x + 12, tip.y);
          ctx.quadraticCurveTo(tip.x - 8, tip.y - 19, tip.x - 38, tip.y + Math.sin(t * 18) * 5);
          ctx.quadraticCurveTo(tip.x - 10, tip.y + 19, tip.x + 12, tip.y);
        } else if (pet.id === 'air_dragon') {
          ctx.moveTo(tip.x + 10, tip.y);
          ctx.bezierCurveTo(tip.x - 8, tip.y - 18, tip.x - 32, tip.y - 12, tip.x - 42, tip.y);
          ctx.bezierCurveTo(tip.x - 32, tip.y + 12, tip.x - 8, tip.y + 18, tip.x + 10, tip.y);
        } else {
          ctx.moveTo(tip.x + 12, tip.y);
          ctx.lineTo(tip.x - 14, tip.y - 14);
          ctx.lineTo(tip.x - 36, tip.y);
          ctx.lineTo(tip.x - 14, tip.y + 14);
        }
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();

        // Swept articulated double-jointed elemental wings with translucent membranes & finger bones
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.scale(1, side * wingSpan);
          const shoulder = [18, -12];
          const elbow = [-8, -58 + wingSwing * 0.55];
          const wrist = [22, -96 + wingSwing * 0.92];
          const tip1 = [-16, -148 + wingLag * 0.85];
          const tip2 = [-58, -124 + wingLag * 0.72];
          const tip3 = [-78, -82 + wingLag * 0.48];
          const tip4 = [-64, -38 + wingLag * 0.24];

          const wg = ctx.createLinearGradient(12, -14, -48, -142 + wingSwing * 0.8);
          wg.addColorStop(0, pet.wingDark);
          wg.addColorStop(0.45, pet.wingMid);
          wg.addColorStop(0.82, pet.accent);
          wg.addColorStop(1, pet.wingTip);
          ctx.fillStyle = wg;
          ctx.globalAlpha = pet.id === 'air_dragon' ? 0.94 : 0.92;

          ctx.beginPath();
          ctx.moveTo(shoulder[0], shoulder[1]);
          ctx.quadraticCurveTo(6, -34 + wingSwing * 0.25, elbow[0], elbow[1]);
          ctx.quadraticCurveTo(10, -76 + wingSwing * 0.74, wrist[0], wrist[1]);
          ctx.quadraticCurveTo(8, -128 + wingLag * 0.82, tip1[0], tip1[1]);
          ctx.quadraticCurveTo(-28, -108 + wingLag * 0.7, tip2[0], tip2[1]);
          ctx.quadraticCurveTo(-50, -86 + wingLag * 0.52, tip3[0], tip3[1]);
          ctx.quadraticCurveTo(-48, -52 + wingLag * 0.32, tip4[0], tip4[1]);
          ctx.quadraticCurveTo(-36, -24, -22, -8);
          ctx.closePath();
          ctx.fill();

          // Luminous wing membrane edge glow
          ctx.strokeStyle = pet.wingTip;
          ctx.lineWidth = 1.9;
          ctx.globalAlpha = 0.72;
          ctx.stroke();

          // Sculpted bone spars & inner veins
          ctx.strokeStyle = pet.shellTop;
          ctx.lineWidth = 3.2;
          ctx.globalAlpha = 0.92;
          ctx.beginPath();
          ctx.moveTo(shoulder[0], shoulder[1]);
          ctx.lineTo(elbow[0], elbow[1]);
          ctx.lineTo(wrist[0], wrist[1]);
          ctx.stroke();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = pet.core;
          ctx.globalAlpha = 0.65;
          for (const tipPt of [tip1, tip2, tip3, tip4]) {
            ctx.beginPath();
            ctx.moveTo(wrist[0], wrist[1]);
            ctx.lineTo(tipPt[0], tipPt[1]);
            ctx.stroke();
          }
          // Wrist claw spike
          ctx.fillStyle = pet.core;
          ctx.beginPath();
          ctx.moveTo(wrist[0] - 2, wrist[1]);
          ctx.lineTo(wrist[0] + 15, wrist[1] - 11);
          ctx.lineTo(wrist[0] + 4, wrist[1] + 2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Sleek sculpted metallic-scale torso & fierce angular wyvern head
        const bg = ctx.createLinearGradient(-34, -20, 122, 20);
        bg.addColorStop(0, pet.wingDark);
        bg.addColorStop(0.32, pet.shellMid);
        bg.addColorStop(0.7, pet.accent);
        bg.addColorStop(1, pet.shellTop);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(-36, 0);
        ctx.quadraticCurveTo(-6, -23, 36, -16);
        ctx.quadraticCurveTo(64, -10, 78, -14);
        ctx.lineTo(106, -9);
        ctx.lineTo(124, 0); // chiseled dragon snout
        ctx.lineTo(106, 9);
        ctx.lineTo(78, 14);
        ctx.quadraticCurveTo(64, 10, 36, 16);
        ctx.quadraticCurveTo(-6, 23, -36, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pet.trim;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Overlapping armored dorsal plates along spine
        const plateCount = stage >= 2 ? 7 : 5;
        for (let i = 0; i < plateCount; i++) {
          const sx = -20 + i * 14.5;
          const pw = 8 - i * 0.4;
          const ph = 5 + stage * 0.8 - i * 0.3;
          ctx.fillStyle = i % 2 === 0 ? pet.core : pet.ring;
          ctx.beginPath();
          ctx.moveTo(sx + pw, 0);
          ctx.lineTo(sx - 2, -ph);
          ctx.lineTo(sx - pw, 0);
          ctx.lineTo(sx - 2, ph);
          ctx.closePath();
          ctx.fill();
        }

        // Dramatic swept-back obsidian/gold/crystal horns (evolve longer & double-pronged!)
        const hornLen = stage === 2 ? 48 : stage === 1 ? 36 : 24;
        ctx.fillStyle = pet.id === 'fire_dragon' ? '#2A0F0A' : pet.id === 'earth_dragon' ? '#8C6B3C' : pet.id === 'lightning_dragon' ? '#FFF199' : pet.core;
        ctx.strokeStyle = pet.ring;
        ctx.lineWidth = 1.1;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(86, side * 7);
          ctx.quadraticCurveTo(72, side * (16 + stage * 4), 84 - hornLen, side * (22 + stage * 5));
          ctx.quadraticCurveTo(72, side * 12, 74, side * 10);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (stage >= 1) {
            ctx.beginPath();
            ctx.moveTo(78, side * 11);
            ctx.lineTo(54 - stage * 6, side * (26 + stage * 5));
            ctx.lineTo(66, side * 13);
            ctx.closePath();
            ctx.fill();
          }
        }

        // Fierce narrow glowing dragon eyes with dark brow ridge (NO goofy round cartoon eyes!)
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.shadowColor = pet.ring;
          ctx.shadowBlur = 10;
          ctx.fillStyle = pet.id === 'fire_dragon' || pet.id === 'lightning_dragon' ? '#FFF59D' : '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(104, side * 4.2);
          ctx.lineTo(95, side * 8.2);
          ctx.lineTo(89, side * 5.2);
          ctx.lineTo(96, side * 3.8);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#090B14';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(105, side * 4.0);
          ctx.lineTo(88, side * 5.8);
          ctx.stroke();
          ctx.restore();
        }

        // Glowing maw energy flare during breath/attack
        if (actionIntensity > 0.16) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const jg = ctx.createRadialGradient(124, 0, 1, 124, 0, 24 * actionIntensity);
          jg.addColorStop(0, '#FFFFFF');
          jg.addColorStop(0.45, pet.ring);
          jg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = jg;
          ctx.beginPath();
          ctx.arc(124, 0, 24 * actionIntensity, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.restore();
      }

