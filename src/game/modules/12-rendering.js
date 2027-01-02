      // =========================================================================
      // 11. RENDERING (BACKGROUND, HUD, STAGE, BOARD, JOKERS, DOCK, MODALS)
      // =========================================================================
      let currentElementTheme = null;

      function hexToRgba(hex, alpha) {
        if (!hex || typeof hex !== 'string') return `rgba(255, 226, 122, ${alpha})`;
        const clean = hex.replace('#', '').trim();
        if (clean.length === 3) {
          const r = parseInt(clean[0] + clean[0], 16);
          const g = parseInt(clean[1] + clean[1], 16);
          const b = parseInt(clean[2] + clean[2], 16);
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        if (clean.length === 6) {
          const r = parseInt(clean.slice(0, 2), 16);
          const g = parseInt(clean.slice(2, 4), 16);
          const b = parseInt(clean.slice(4, 6), 16);
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        return `rgba(255, 226, 122, ${alpha})`;
      }

      function getCurrentElementTheme() {
        const pet = (state.dragonCine && state.dragonCine.pet)
          ? state.dragonCine.pet
          : (state.lastDragonId && PET_MAP[state.lastDragonId])
            ? PET_MAP[state.lastDragonId]
            : (state.selectedHero === 'ban' ? PET_MAP.lightning_dragon : PET_MAP.water_dragon);
        if (pet) {
          const ring = pet.ring || '#FFE27A';
          const core = pet.core || '#FFFCE0';
          const trim = pet.trim || core;
          const aura = pet.aura || hexToRgba(ring, 0.5);
          return {
            id: pet.id,
            pet,
            ring,
            accent: pet.accent || ring,
            core,
            trim,
            aura,
            bgTop: pet.bgTop || '#26305E',
            bgMid: pet.bgMid || '#182046',
            bgBot: pet.bgBot || '#0E142E',
            glow: (a) => aura.replace(/[\d.]+\)$/, `${Number(a).toFixed(3)})`),
            ringAlpha: (a) => hexToRgba(ring, a),
            trimAlpha: (a) => hexToRgba(trim, a)
          };
        }
        return {
          id: 'astral',
          pet: null,
          ring: '#FFE27A',
          accent: '#F6CC66',
          core: '#FFFCE0',
          trim: '#FFF4C4',
          aura: 'rgba(246, 204, 102, 0.45)',
          bgTop: '#26305E',
          bgMid: '#182046',
          bgBot: '#0E142E',
          glow: (a) => `rgba(246, 204, 102, ${Number(a).toFixed(3)})`,
          ringAlpha: (a) => `rgba(255, 226, 122, ${Number(a).toFixed(3)})`,
          trimAlpha: (a) => `rgba(255, 244, 196, ${Number(a).toFixed(3)})`
        };
      }

      function drawOuterElementalVFX(themePet, w, h, burst) {
        const bx = layout.boardX;
        const by = layout.boardY;
        const bw = layout.boardW;
        const id = themePet ? themePet.id : 'astral';
        const time = state.time;

        // 1. Soft atmospheric margin vignettes (glowing outer edges reacting to line clears / combos)
        ctx.save();
        const edgeColor =
          id === 'water_dragon' ? [38, 178, 240] :
          id === 'earth_dragon' ? [66, 212, 128] :
          id === 'fire_dragon' ? [255, 108, 38] :
          id === 'lightning_dragon' ? [255, 214, 72] :
          id === 'air_dragon' ? [188, 224, 255] :
          [82, 134, 255];
        const [cr, cg, cb] = edgeColor;
        const pulse = 0.78 + 0.22 * Math.sin(time * 1.45);
        const sideAlpha = (0.14 + burst * 0.24) * pulse;
        const botAlpha = (0.16 + burst * 0.22) * pulse;

        // Left & right ambient elemental edge washes
        const leftWash = ctx.createLinearGradient(0, 0, Math.max(44, bx + 48), 0);
        leftWash.addColorStop(0, `rgba(${cr},${cg},${cb},${sideAlpha})`);
        leftWash.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = leftWash;
        ctx.fillRect(0, layout.headerH * 0.6, Math.max(44, bx + 48), h - layout.headerH * 0.6);

        const rightStart = Math.min(w - 44, bx + bw - 48);
        const rightWash = ctx.createLinearGradient(w, 0, rightStart, 0);
        rightWash.addColorStop(0, `rgba(${cr},${cg},${cb},${sideAlpha})`);
        rightWash.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = rightWash;
        ctx.fillRect(rightStart, layout.headerH * 0.6, w - rightStart, h - layout.headerH * 0.6);

        // Bottom ambient glow rising gently beneath dock
        const botWash = ctx.createLinearGradient(0, h, 0, Math.max(by + bw * 0.6, h - 260));
        botWash.addColorStop(0, `rgba(${cr},${cg},${cb},${botAlpha})`);
        botWash.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = botWash;
        ctx.fillRect(0, Math.max(by + bw * 0.6, h - 260), w, 260);

        if (!REDUCED_MOTION) {
          // Helper to map an ambient particle strictly outside the central 8x8 board region
          const marginWidth = Math.max(26, bx - 4);
          const getFlankX = (fx) => {
            if (marginWidth >= 34) {
              return fx.side === 0
                ? 4 + fx.band * (marginWidth - 8)
                : bx + bw + 4 + fx.band * (marginWidth - 8);
            }
            // Narrow mobile portrait: hug left/right perimeter strips so board blocks stay untouched
            return fx.side === 0
              ? fx.band * Math.max(18, bx + 14)
              : w - fx.band * Math.max(18, w - (bx + bw) + 14);
          };

          if (id === 'water_dragon') {
            // Undulating caustic light ribbons behind outer flanks
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 4; i++) {
              const sideX = i % 2 === 0 ? Math.max(10, bx * 0.45) : Math.min(w - 10, bx + bw + (w - bx - bw) * 0.55);
              const waveY = ((time * 28 + i * 190) % (h + 180)) - 90;
              ctx.strokeStyle = `rgba(125, 232, 255, ${(0.08 + burst * 0.14) * pulse})`;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.moveTo(sideX + Math.sin(time * 1.8 + i) * 14, waveY);
              ctx.quadraticCurveTo(
                sideX - Math.cos(time * 1.5 + i) * 18, waveY + 65,
                sideX + Math.sin(time * 1.6 + i + 1.2) * 14, waveY + 130
              );
              ctx.stroke();
            }
            // Rising glassy water bubbles
            ctx.globalCompositeOperation = 'source-over';
            for (let i = 0; i < 20; i++) {
              const fx = state.elementalFx[i];
              const px = getFlankX(fx) + Math.sin(time * 1.8 + fx.sway) * 6;
              const py = fx.y * h;
              const r = 1.8 + fx.r * 0.85;
              const a = (fx.alpha * 0.65 + burst * 0.25) * (0.65 + 0.35 * Math.sin(time * 2.5 + fx.sway));
              ctx.strokeStyle = `rgba(170, 240, 255, ${a})`;
              ctx.lineWidth = 1.0;
              ctx.beginPath();
              ctx.arc(px, py, r, 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = `rgba(225, 250, 255, ${a * 0.7})`;
              ctx.beginPath();
              ctx.arc(px - r * 0.32, py - r * 0.32, r * 0.24, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (id === 'fire_dragon') {
            // Rising warm ember sparks & bright golden flare on combo
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 30; i++) {
              const fx = state.elementalFx[i];
              const inBottomZone = fx.y > 0.74;
              const px = inBottomZone
                ? fx.x * w + Math.sin(time * 3.1 + fx.sway) * 14
                : getFlankX(fx) + Math.sin(time * 2.9 + fx.sway) * 10;
              const py = fx.y * h;
              const flicker = 0.55 + 0.45 * Math.sin(time * 9 + fx.sway);
              const a = (fx.alpha * 0.82 + burst * 0.36) * flicker;
              const r = 1.2 + fx.r * 0.5;
              ctx.fillStyle = i % 3 === 0 ? `rgba(255, 232, 130, ${a})` : `rgba(255, 118, 42, ${a})`;
              ctx.beginPath();
              ctx.ellipse(px, py, r * 0.75, r * 1.45, Math.sin(time * 2 + fx.sway) * 0.3, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (id === 'earth_dragon') {
            // Floating emerald pollen motes & tiny curved leaf flecks
            for (let i = 0; i < 24; i++) {
              const fx = state.elementalFx[i];
              const px = getFlankX(fx) + Math.sin(time * 1.4 + fx.sway) * 9;
              const py = fx.y * h;
              const a = (fx.alpha * 0.72 + burst * 0.28) * (0.65 + 0.35 * Math.sin(time * 2.1 + fx.sway));
              if (i % 3 === 0) {
                ctx.save();
                ctx.translate(px, py);
                ctx.rotate(fx.rot);
                ctx.fillStyle = `rgba(116, 235, 152, ${a * 0.85})`;
                ctx.beginPath();
                ctx.ellipse(0, 0, 3.6 + fx.r * 0.35, 1.5 + fx.r * 0.14, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              } else {
                ctx.fillStyle = `rgba(218, 255, 178, ${a})`;
                ctx.beginPath();
                ctx.arc(px, py, 1.2 + fx.r * 0.34, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          } else if (id === 'lightning_dragon') {
            // Side crackling lightning arcs removed — keep subtle charged gold motes & button lightning arcs
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 16; i++) {
              const fx = state.elementalFx[i];
              const px = getFlankX(fx) + Math.sin(time * 6 + fx.sway) * 5;
              const py = fx.y * h;
              const flicker = 0.35 + 0.65 * Math.abs(Math.sin(time * 14 + fx.sway));
              ctx.fillStyle = `rgba(255, 234, 128, ${(fx.alpha * 0.55 + burst * 0.30) * flicker})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.2 + fx.r * 0.32, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (id === 'air_dragon') {
            // Silky diagonal wind streams sweeping across outer canvas
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 14; i++) {
              const fx = state.elementalFx[i];
              const sx = fx.x * w;
              const sy = fx.y * h;
              // Skip drawing bright segments directly behind center board to preserve contrast
              if (sx > bx + 8 && sx < bx + bw - 8 && sy > by + 8 && sy < by + bw - 8) continue;
              const len = fx.len * (0.9 + burst * 0.55);
              const g = ctx.createLinearGradient(sx - len, sy - len * 0.22, sx, sy);
              g.addColorStop(0, 'rgba(220, 240, 255, 0)');
              g.addColorStop(0.5, `rgba(226, 244, 255, ${(0.12 + burst * 0.20) * (0.7 + 0.3 * Math.sin(time * 3 + fx.sway))})`);
              g.addColorStop(1, 'rgba(255, 255, 255, 0)');
              ctx.strokeStyle = g;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(sx - len, sy - len * 0.22);
              ctx.lineTo(sx, sy);
              ctx.stroke();
            }
          } else {
            // Astral sapphire-gold default stardust ribbons framing the sanctuary before first summon
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 18; i++) {
              const fx = state.elementalFx[i];
              const px = getFlankX(fx) + Math.sin(time * 1.1 + fx.sway) * 7;
              const py = fx.y * h;
              const twinkle = 0.4 + 0.6 * Math.sin(time * 2.8 + fx.sway * 2);
              const a = (fx.alpha * 0.48 + burst * 0.28) * twinkle;
              ctx.fillStyle = i % 3 === 0 ? `rgba(255, 230, 152, ${a})` : `rgba(162, 212, 255, ${a})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.0 + fx.r * 0.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();
      }

      function drawCoverImg(img, w, h, zoom = 1, anchorY = 0.5) {
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        if (!iw || !ih) return;
        const scale = Math.max(w / iw, h / ih) * zoom;
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (w - dw) * 0.5;
        const dy = (h - dh) * anchorY;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      function drawBackground() {
        const w = layout.w;
        const h = layout.h;
        // Entire sanctuary background shifts to the active element theme!
        const elTheme = currentElementTheme || getCurrentElementTheme();
        const themePet = elTheme.pet;
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, elTheme.bgTop);
        bg.addColorStop(0.32, elTheme.bgMid);
        bg.addColorStop(0.7, elTheme.bgBot);
        bg.addColorStop(1, '#060812');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Realistic 9:16 elemental backdrop when available (Air Dragon pilot)
        const realBg = (themePet && typeof realisticBgImgs !== 'undefined') ? realisticBgImgs[themePet.id] : null;
        const hasRealBg = Boolean(realBg && realBg.complete && realBg.naturalWidth > 0);
        if (hasRealBg) {
          const gentleZoom = 1.02 + Math.sin(state.time * 0.25) * 0.012;
          ctx.save();
          ctx.globalAlpha = 0.92;
          drawCoverImg(realBg, w, h, gentleZoom, 0.22);
          ctx.restore();
          // Subtle readability scrim so top HUD, hero ring, and 8x8 board stay razor clear
          const scrim = ctx.createLinearGradient(0, 0, 0, h);
          scrim.addColorStop(0, 'rgba(6, 10, 24, 0.42)');
          scrim.addColorStop(0.26, 'rgba(8, 12, 30, 0.16)');
          scrim.addColorStop(0.55, 'rgba(6, 9, 22, 0.42)');
          scrim.addColorStop(1, 'rgba(4, 6, 16, 0.62)');
          ctx.fillStyle = scrim;
          ctx.fillRect(0, 0, w, h);
        }

        const aura = elTheme.aura;
        const spot = ctx.createRadialGradient(layout.eggX, layout.eggY, 8, layout.eggX, layout.eggY, w * 0.62);
        spot.addColorStop(0, hasRealBg ? elTheme.glow(0.24) : aura);
        spot.addColorStop(0.5, elTheme.glow(hasRealBg ? 0.08 : 0.16));
        spot.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, w, h * 0.68);

        // Soft behind-board aura ring pulsing on combos & dragon summons
        const burst = state.auraBurst || 0;
        if (burst > 0.01) {
          const bcx = layout.boardX + layout.boardW / 2;
          const bcy = layout.boardY + layout.boardW / 2;
          const halo = ctx.createRadialGradient(bcx, bcy, layout.boardW * 0.34, bcx, bcy, layout.boardW * (0.72 + burst * 0.18));
          halo.addColorStop(0, elTheme.glow(0.32 * burst));
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.fillRect(0, Math.max(0, layout.boardY - 120), w, layout.boardW + 240);
        }

        // Outer elemental ambient VFX (water caustics/bubbles, fire embers, earth leaves, lightning arcs, air streams)
        drawOuterElementalVFX(themePet, w, h, burst);

        for (const m of state.ambientMotes) {
          const mx = m.x * w + Math.sin(state.time * 1.1 + m.drift) * 7;
          const my = m.y * h;
          // Keep motes very faint if passing directly behind board area
          const inBoard = mx > layout.boardX && mx < layout.boardX + layout.boardW && my > layout.boardY && my < layout.boardY + layout.boardW;
          const pulse = (0.55 + 0.45 * Math.sin(state.time * 2.4 + m.drift * 2)) * (inBoard ? 0.25 : 1);
          ctx.fillStyle = elTheme.core;
          ctx.globalAlpha = m.alpha * pulse;
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      function drawHudCircleButton(x, y, r, badgeDot, drawIcon) {
        const g = ctx.createLinearGradient(x, y - r, x, y + r);
        g.addColorStop(0, 'rgba(34, 42, 78, 0.9)');
        g.addColorStop(1, 'rgba(12, 16, 36, 0.94)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(232, 196, 108, 0.48)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 244, 196, 0.16)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(x, y, r - 1.8, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        drawIcon();
        if (badgeDot) {
          ctx.fillStyle = '#FF4D6D';
          ctx.beginPath();
          ctx.arc(x + r * 0.68, y - r * 0.68, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      function drawHeaderHUD() {
        const y = layout.headerCenterY;
        const leftX = 14 + layout.safeLeft;
        const t = tr();
        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        // Sculpted fantasy SCORE label & beveled silver metallic value
        const hudBtnCandidates = [layout.notifBtn, layout.badgesBtn, layout.bagBtn, layout.restartBtn, layout.soundBtn].filter((b) => b && b.r > 0);
        const leftmostHudBtn = hudBtnCandidates.reduce((min, b) => (!min || b.x < min.x ? b : min), null);
        const hudRightLimit = leftmostHudBtn ? (leftmostHudBtn.x - leftmostHudBtn.r - 10) : (layout.w - 100);
        const availHudW = Math.max(120, hudRightLimit - leftX);
        const isNarrowHud = layout.w <= 380 || availHudW < 195;
        const scoreFontPx = isNarrowHud ? 18 : 22;
        const bestFontPx = isNarrowHud ? 16 : 19;
        const labelFontPx = isNarrowHud ? 8.8 : 9.4;
        const labelY = y - 6.5;
        const valY = y + 11.5;

        if (!_IS_MOBILE_TOUCH) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 1.2;
        }
        ctx.fillStyle = 'rgba(196, 218, 255, 0.88)';
        ctx.font = `800 ${labelFontPx}px "Cinzel", Georgia, serif`;
        ctx.fillText(t.score, leftX, labelY);
        const scoreStr = fmtNum(Math.round(state.displayScore));
        ctx.font = `900 ${scoreFontPx}px "Cinzel", Georgia, serif`;
        const measuredScoreW = ctx.measureText(scoreStr).width;
        const scoreGrad = ctx.createLinearGradient(0, valY - 9, 0, valY + 10);
        scoreGrad.addColorStop(0, '#FFFFFF');
        scoreGrad.addColorStop(0.55, '#E4EEFF');
        scoreGrad.addColorStop(1, '#9EB8E6');
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = 'rgba(8, 12, 30, 0.9)';
        ctx.strokeText(scoreStr, leftX, valY);
        ctx.fillStyle = scoreGrad;
        ctx.fillText(scoreStr, leftX, valY);

        // Sculpted fantasy BEST label & legendary inner-shimmering royal-gold numerals
        const minScoreGap = isNarrowHud ? 14 : 20;
        const scoreAdv = Math.min(availHudW * 0.56, Math.max(isNarrowHud ? 64 : 80, measuredScoreW + minScoreGap));
        const bestX = leftX + scoreAdv;
        const maxBestW = Math.max(46, hudRightLimit - bestX);
        ctx.fillStyle = 'rgba(255, 224, 134, 0.92)';
        ctx.font = `800 ${labelFontPx}px "Cinzel", Georgia, serif`;
        ctx.fillText(t.best, bestX, labelY);
        const bestStr = fmtNum(state.bestScore);
        ctx.font = `900 ${bestFontPx}px "Cinzel", Georgia, serif`;
        let effectiveBestPx = bestFontPx;
        let bestW = Math.ceil(ctx.measureText(bestStr).width);
        if (bestW > maxBestW && bestW > 0) {
          effectiveBestPx = Math.max(11, bestFontPx * (maxBestW / bestW));
          ctx.font = `900 ${effectiveBestPx.toFixed(1)}px "Cinzel", Georgia, serif`;
          bestW = Math.ceil(ctx.measureText(bestStr).width);
        }
        const bestGrad = ctx.createLinearGradient(0, valY - 8, 0, valY + 9);
        bestGrad.addColorStop(0, '#FFFDF0');
        bestGrad.addColorStop(0.38, '#FFE37A');
        bestGrad.addColorStop(0.72, '#E0A32A');
        bestGrad.addColorStop(1, '#9E620A');
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = 'rgba(28, 15, 2, 0.94)';
        ctx.strokeText(bestStr, bestX, valY);
        ctx.fillStyle = bestGrad;
        ctx.fillText(bestStr, bestX, valY);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Legendary card foil shimmer strictly INSIDE the BEST digits only
        if (bestW > 2 && !REDUCED_MOTION) {
          const padB = 4;
          const offW = bestW + padB * 2;
          const offH = 26;
          if (!drawHeaderHUD._bestOff) {
            drawHeaderHUD._bestOff = document.createElement('canvas');
          }
          const bOff = drawHeaderHUD._bestOff;
          const bScale = Math.min(2, layout.dpr || 2);
          const targetW = Math.ceil(offW * bScale);
          const targetH = Math.ceil(offH * bScale);
          if (bOff.width !== targetW || bOff.height !== targetH) {
            bOff.width = targetW;
            bOff.height = targetH;
          }
          const bxCtx = bOff.getContext('2d');
          bxCtx.setTransform(bScale, 0, 0, bScale, 0, 0);
          bxCtx.clearRect(0, 0, offW, offH);
          bxCtx.globalCompositeOperation = 'source-over';
          bxCtx.font = `900 ${effectiveBestPx.toFixed(1)}px "Cinzel", Georgia, serif`;
          bxCtx.textAlign = 'left';
          bxCtx.textBaseline = 'middle';
          bxCtx.fillStyle = '#FFFFFF';
          bxCtx.fillText(bestStr, padB, offH / 2);

          // Moving diagonal platinum-gold glint + gentle inner sparkle pulse
          bxCtx.globalCompositeOperation = 'source-atop';
          const cycle = (state.time % 3.2) / 3.2;
          const sweepX = -offW * 0.65 + Math.min(1, cycle / 0.58) * (offW * 2.3);
          if (cycle <= 0.58) {
            const sg = bxCtx.createLinearGradient(sweepX - 18, 0, sweepX + 18, offH);
            sg.addColorStop(0, 'rgba(255, 240, 170, 0)');
            sg.addColorStop(0.35, 'rgba(255, 248, 200, 0.55)');
            sg.addColorStop(0.5, 'rgba(255, 255, 255, 0.96)');
            sg.addColorStop(0.65, 'rgba(255, 224, 120, 0.55)');
            sg.addColorStop(1, 'rgba(255, 210, 80, 0)');
            bxCtx.fillStyle = sg;
            bxCtx.fillRect(0, 0, offW, offH);
          }
          // Subtle constant warm-gold inner luster so digits always read as legendary
          const luster = 0.14 + Math.sin(state.time * 3.1) * 0.08;
          const lg = bxCtx.createLinearGradient(0, 2, 0, offH - 2);
          lg.addColorStop(0, `rgba(255, 255, 240, ${luster.toFixed(3)})`);
          lg.addColorStop(0.5, 'rgba(255, 232, 130, 0)');
          lg.addColorStop(1, `rgba(255, 220, 96, ${(luster * 0.65).toFixed(3)})`);
          bxCtx.fillStyle = lg;
          bxCtx.fillRect(0, 0, offW, offH);
          bxCtx.globalCompositeOperation = 'source-over';

          if (targetW > 0 && targetH > 0 && bOff.width > 0 && bOff.height > 0) {
            ctx.drawImage(bOff, 0, 0, targetW, targetH, bestX - padB, valY - offH / 2, offW, offH);
          }
        }

        // Ornate Beveled Treasury Gold Plaque directly BELOW SCORE (shifted slightly down for breathing room)
        const pillX = 12 + layout.safeLeft;
        const pillY = layout.headerH + 17;
        const pillH = 26;
        const goldTxt = state.unlimitedGold
          ? '∞'
          : state.displayGold >= 100000
            ? `${(state.displayGold / 1000).toFixed(0)}K`
            : fmtNum(Math.round(state.displayGold));
        ctx.font = state.unlimitedGold ? '900 16px Georgia, serif' : '900 13.5px "Cinzel", Georgia, serif';
        const pillW = Math.max(78, ctx.measureText(goldTxt).width + 38);

        ctx.save();
        const pg = ctx.createLinearGradient(pillX, pillY, pillX, pillY + pillH);
        pg.addColorStop(0, 'rgba(54, 38, 14, 0.94)');
        pg.addColorStop(0.5, 'rgba(26, 18, 8, 0.95)');
        pg.addColorStop(1, 'rgba(14, 10, 5, 0.98)');
        ctx.fillStyle = pg;
        roundRectPath(ctx, pillX, pillY, pillW, pillH, 7);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 218, 108, 0.8)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 245, 198, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(pillX + 8, pillY + 1.8);
        ctx.lineTo(pillX + pillW - 8, pillY + 1.8);
        ctx.stroke();

        const coinX = pillX + 14;
        const coinY = pillY + pillH / 2;
        const coinScale = 1 + state.goldBump * 0.16;
        const coinR = 11.4;
        ctx.save();
        ctx.translate(coinX, coinY);
        ctx.scale(coinScale, coinScale);
        if (dragonCoinImg && dragonCoinImg.complete && dragonCoinImg.naturalWidth > 0) {
          if (!_IS_MOBILE_TOUCH) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetY = 1.6;
          }
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(dragonCoinImg, -coinR, -coinR, coinR * 2, coinR * 2);
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          // Subtle diagonal golden glint sweep on the forged Dragon Coin
          const coinCycle = (state.time % 4.6) / 4.6;
          if (coinCycle < 0.24) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(0, 0, coinR - 0.5, 0, Math.PI * 2);
            ctx.clip();
            const gxC = -coinR * 1.4 + (coinCycle / 0.24) * coinR * 2.8;
            const glintG = ctx.createLinearGradient(gxC - 6, -coinR, gxC + 6, coinR);
            glintG.addColorStop(0, 'rgba(255,255,255,0)');
            glintG.addColorStop(0.5, 'rgba(255,248,204,0.46)');
            glintG.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = glintG;
            ctx.fillRect(-coinR, -coinR, coinR * 2, coinR * 2);
            ctx.restore();
          }
        } else {
          const cg = ctx.createRadialGradient(-2.5, -2.5, 1, 0, 0, 9.2);
          cg.addColorStop(0, '#FFFBE0');
          cg.addColorStop(0.55, '#FFD240');
          cg.addColorStop(1, '#B86E08');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(0, 0, 9.2, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(255, 244, 190, 0.85)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();

        ctx.textAlign = 'left';
        const gTextGrad = ctx.createLinearGradient(0, pillY + 4, 0, pillY + pillH - 4);
        gTextGrad.addColorStop(0, '#FFFAD4');
        gTextGrad.addColorStop(0.55, '#FFE074');
        gTextGrad.addColorStop(1, '#D8961C');
        ctx.fillStyle = gTextGrad;
        ctx.font = state.unlimitedGold ? '900 16px Georgia, serif' : '900 13.5px "Cinzel", Georgia, serif';
        if (!_IS_MOBILE_TOUCH) {
          ctx.shadowColor = 'rgba(0,0,0,0.85)';
          ctx.shadowBlur = 3;
        }
        ctx.fillText(goldTxt, pillX + 30, pillY + pillH / 2 + 0.8);
        ctx.restore();
        ctx.restore();

        // Ornate dark-fantasy plaques beneath Gold counter: PROMO, SHOP, and conditional ADMIN
        const drawLeftPlaque = (rect, label, topBg, botBg, stroke, gemColor, fg) => {
          ctx.save();
          const lg = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
          lg.addColorStop(0, topBg);
          lg.addColorStop(1, botBg);
          ctx.fillStyle = lg;
          roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 5.5);
          ctx.fill();
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.15;
          ctx.stroke();
          // Subtle inner top bevel sheen
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(rect.x + 6, rect.y + 1.5);
          ctx.lineTo(rect.x + rect.w - 6, rect.y + 1.5);
          ctx.stroke();
          // Tiny faceted diamond jewel marker on the left
          const dx = rect.x + 9.5;
          const dy = rect.y + rect.h / 2;
          ctx.fillStyle = gemColor;
          if (!_IS_MOBILE_TOUCH) {
            ctx.shadowColor = gemColor;
            ctx.shadowBlur = 5;
          }
          ctx.beginPath();
          ctx.moveTo(dx, dy - 3.6);
          ctx.lineTo(dx + 3.2, dy);
          ctx.lineTo(dx, dy + 3.6);
          ctx.lineTo(dx - 3.2, dy);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;
          // Crisp Cinzel label
          ctx.fillStyle = fg;
          ctx.font = '800 8px "Cinzel", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          if (!_IS_MOBILE_TOUCH) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
            ctx.shadowBlur = 2.5;
          }
          ctx.fillText(label, rect.x + rect.w / 2 + 4, rect.y + rect.h / 2 + 0.6);
          ctx.restore();
        };
        // Transparent parchment scroll icon + localized Cinzel title (offscreen-cached for zero-loss mobile FPS!)
        const drawLeftStageEmblem = (box, label, imgEl, imgReady, cacheProp, isScroll, showDot) => {
          if (!box || box.w <= 0 || box.h <= 0) return;
          const hideEmblemLabel = Boolean(box.hideLabel);
          const qTitleY = Number.isFinite(box.labelY) ? box.labelY : (box.y + box.h + 10);
          const dCrestW = (layout.dragonStrip && layout.dragonStrip.w) ? layout.dragonStrip.w : 105;
          const qFontSize = box.narrow
            ? 6.6
            : (dCrestW >= 122 ? 9.2 : dCrestW >= 102 ? 8.4 : 7.6);
          const qMaxW = box.narrow ? Math.max(box.w + 2, 38) : Math.max(box.w + 22, 66);
          const qFontReady = (typeof document !== 'undefined' && document.fonts && document.fonts.status === 'loaded') ? 1 : 0;
          const qPadX = 14, qPadTop = 8, qPadBot = hideEmblemLabel ? 8 : 24;
          const qDrawW = box.w + qPadX * 2;
          const qDrawH = (hideEmblemLabel ? box.h : Math.max(box.h, Math.round(qTitleY - box.y))) + qPadTop + qPadBot;
          const qDpr = layout.dpr || 1;
          const qCacheKey = `${box.w}x${box.h}@${qDpr}|${hideEmblemLabel ? 'NOLABEL' : `${qFontSize}|${qMaxW}|${label}|${Math.round(qTitleY - box.y)}`}|${imgReady ? 1 : 0}|${qFontReady}`;
          if (!render[cacheProp] || render[cacheProp].key !== qCacheKey) {
            const qOff = document.createElement('canvas');
            qOff.width = Math.max(1, Math.ceil(qDrawW * qDpr));
            qOff.height = Math.max(1, Math.ceil(qDrawH * qDpr));
            const qc = qOff.getContext('2d');
            if (qc) {
              qc.scale(qDpr, qDpr);
              const ox = qPadX;
              const oy = qPadTop;
              qc.save();
              qc.shadowColor = 'rgba(0, 0, 0, 0.56)';
              qc.shadowBlur = 6;
              qc.shadowOffsetY = 2;
              if (imgReady && imgEl) {
                qc.imageSmoothingEnabled = true;
                qc.imageSmoothingQuality = 'high';
                const natW = imgEl.naturalWidth || 1;
                const natH = imgEl.naturalHeight || 1;
                const fit = Math.min(box.w / natW, box.h / natH);
                const dw = natW * fit;
                const dh = natH * fit;
                const dx = ox + (box.w - dw) * 0.5;
                const dy = oy + (box.h - dh) * 0.5;
                qc.drawImage(imgEl, dx, dy, dw, dh);
              } else if (isScroll) {
                const pg = qc.createLinearGradient(ox, oy, ox, oy + box.h);
                pg.addColorStop(0, '#FFF8E6');
                pg.addColorStop(1, '#DFC38D');
                qc.fillStyle = pg;
                roundRectPath(qc, ox + 5, oy + 4, box.w - 10, box.h - 8, 4);
                qc.fill();
              } else {
                const tg = qc.createLinearGradient(ox, oy, ox, oy + box.h);
                tg.addColorStop(0, '#FFE99A');
                tg.addColorStop(1, '#C47F12');
                qc.fillStyle = tg;
                qc.beginPath();
                qc.arc(ox + box.w / 2, oy + box.h / 2, Math.min(box.w, box.h) * 0.42, 0, Math.PI * 2);
                qc.fill();
              }
              qc.restore();
              if (!hideEmblemLabel) {
                const qCx = ox + box.w * 0.5;
                const qLy = oy + (qTitleY - box.y);
                qc.save();
                qc.font = `900 ${qFontSize}px "Cinzel", Georgia, serif`;
                qc.textAlign = 'center';
                qc.textBaseline = 'middle';
                qc.lineJoin = 'round';
                qc.lineWidth = box.narrow ? 2.4 : 3.0;
                qc.strokeStyle = 'rgba(4, 6, 16, 0.95)';
                qc.strokeText(label, qCx, qLy, qMaxW);
                const qtGrad = qc.createLinearGradient(0, qLy - qFontSize * 0.55, 0, qLy + qFontSize * 0.55);
                qtGrad.addColorStop(0, '#FFFBE0');
                qtGrad.addColorStop(0.5, '#FFE074');
                qtGrad.addColorStop(1, '#C98916');
                qc.fillStyle = qtGrad;
                qc.shadowColor = 'rgba(255, 204, 72, 0.42)';
                qc.shadowBlur = 4;
                qc.fillText(label, qCx, qLy, qMaxW);
                if (!box.narrow) {
                  const qMeasuredW = Math.min(qMaxW, qc.measureText(label).width);
                  const qSideOffset = qMeasuredW * 0.5 + 5;
                  if (box.x + box.w * 0.5 - qSideOffset - 3 >= 3) {
                    qc.shadowBlur = 0;
                    qc.fillStyle = '#FFE074';
                    [-1, 1].forEach((dir) => {
                      const dxQ = qCx + dir * qSideOffset;
                      qc.beginPath();
                      qc.moveTo(dxQ, qLy - 2.1);
                      qc.lineTo(dxQ + 2.1, qLy);
                      qc.lineTo(dxQ, qLy + 2.1);
                      qc.lineTo(dxQ - 2.1, qLy);
                      qc.closePath();
                      qc.fill();
                    });
                  }
                }
                qc.restore();
              }
            }
            render[cacheProp] = { key: qCacheKey, canvas: qOff, drawW: qDrawW, drawH: qDrawH, padX: qPadX, padTop: qPadTop };
          }
          const qCache = render[cacheProp];
          ctx.drawImage(qCache.canvas, box.x - qCache.padX, box.y - qCache.padTop, qCache.drawW, qCache.drawH);

          if (showDot) {
            const pulse = 0.72 + Math.sin(state.time * 6) * 0.28;
            ctx.save();
            ctx.fillStyle = '#FF5252';
            if (!_IS_MOBILE_TOUCH) {
              ctx.shadowColor = '#FF5252';
              ctx.shadowBlur = 7 * pulse;
            }
            ctx.beginPath();
            ctx.arc(box.x + box.w - 5, box.y + 7, 4.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFF0D6';
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.restore();
          }
        };

        const tHud = tr();
        const toUpperLoc = (s) => (state.lang === 'tr' ? String(s).toLocaleUpperCase('tr-TR') : String(s).toUpperCase());
        const questsLabel = (tHud && tHud.questsBtn) ? toUpperLoc(tHud.questsBtn) : 'QUESTS';
        const rankLabel = (tHud && tHud.rankBtn) ? toUpperLoc(tHud.rankBtn) : 'RANK';
        drawLeftStageEmblem(
          layout.questsBtn,
          questsLabel,
          questsScrollImg,
          Boolean(questsScrollImg && questsScrollImg.complete && questsScrollImg.naturalWidth > 0),
          '_questsScrollCache',
          true,
          hasClaimableMeta()
        );
        drawLeftStageEmblem(
          layout.rankBtn,
          rankLabel,
          rankingEmblemImg,
          Boolean(rankingEmblemImg && rankingEmblemImg.complete && rankingEmblemImg.naturalWidth > 0),
          '_rankEmblemCache',
          false,
          false
        );

        // Settings gear button (Language, Change Hero, Music, SFX, Vibration)
        drawHudCircleButton(layout.soundBtn.x, layout.soundBtn.y, layout.soundBtn.r, false, () => {
          const sx = layout.soundBtn.x;
          const sy = layout.soundBtn.y;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.fillStyle = '#FFFFFF';
          for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.rotate(ang);
            roundRectPath(ctx, -1.8, -8.8, 3.6, 4.2, 1);
            ctx.fill();
            ctx.restore();
          }
          ctx.beginPath();
          ctx.arc(0, 0, 5.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1C2452';
          ctx.beginPath();
          ctx.arc(0, 0, 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // Restart button
        drawHudCircleButton(layout.restartBtn.x, layout.restartBtn.y, layout.restartBtn.r, false, () => {
          const rx = layout.restartBtn.x;
          const ry = layout.restartBtn.y;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(rx, ry, 6.2, 0.35, Math.PI * 1.9);
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(rx + 3.5, ry - 6.5);
          ctx.lineTo(rx + 7.5, ry - 2);
          ctx.lineTo(rx + 1.5, ry - 1.5);
          ctx.closePath();
          ctx.fill();
        });

        // Bag / Inventory button (left of Restart -> Settings)
        if (layout.bagBtn && layout.bagBtn.r > 0) {
          drawHudCircleButton(layout.bagBtn.x, layout.bagBtn.y, layout.bagBtn.r, false, () => {
            const bx = layout.bagBtn.x;
            const by = layout.bagBtn.y;
            ctx.save();
            ctx.translate(bx, by);
            const pouchGrad = ctx.createLinearGradient(0, -8.5, 0, 8.5);
            pouchGrad.addColorStop(0, '#FFFFFF');
            pouchGrad.addColorStop(0.45, '#FFF2C8');
            pouchGrad.addColorStop(1, '#E8B852');
            // Back handle curve
            ctx.strokeStyle = '#FFF7DC';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, -5.2, 3.2, Math.PI, 0);
            ctx.stroke();
            // Rounded satchel / treasure pouch body
            ctx.fillStyle = pouchGrad;
            ctx.strokeStyle = '#5C3A0E';
            ctx.lineWidth = 1.25;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(-5.8, -5.6);
            ctx.quadraticCurveTo(0, -7.2, 5.8, -5.6);
            ctx.bezierCurveTo(8.2, -1.8, 8.9, 2.8, 7.6, 6.2);
            ctx.quadraticCurveTo(6.9, 7.9, 4.4, 7.9);
            ctx.lineTo(-4.4, 7.9);
            ctx.quadraticCurveTo(-6.9, 7.9, -7.6, 6.2);
            ctx.bezierCurveTo(-8.9, 2.8, -8.2, -1.8, -5.8, -5.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Top flap & side straps
            ctx.strokeStyle = '#7A4D12';
            ctx.lineWidth = 1.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-6.4, -2.4);
            ctx.quadraticCurveTo(0, 1.4, 6.4, -2.4);
            ctx.stroke();
            // Curved side seams
            ctx.strokeStyle = 'rgba(110, 70, 18, 0.55)';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(-4.6, -1.0);
            ctx.quadraticCurveTo(-6.2, 3.0, -5.0, 6.8);
            ctx.moveTo(4.6, -1.0);
            ctx.quadraticCurveTo(6.2, 3.0, 5.0, 6.8);
            ctx.stroke();
            // Center clasp buckle
            ctx.fillStyle = '#FFE392';
            ctx.strokeStyle = '#4A2B06';
            ctx.lineWidth = 1.1;
            roundRectPath(ctx, -2.0, -1.6, 4.0, 4.6, 1.1);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#4A2B06';
            ctx.beginPath();
            ctx.arc(0, 0.7, 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        }

        // Badges button (left of Bag) with red dot when a badge reward is ready
        if (layout.badgesBtn && layout.badgesBtn.r > 0) {
          const badgeReadyDot = typeof hasClaimableBadges === 'function' && hasClaimableBadges();
          drawHudCircleButton(layout.badgesBtn.x, layout.badgesBtn.y, layout.badgesBtn.r, badgeReadyDot, () => {
            const bx = layout.badgesBtn.x;
            const by = layout.badgesBtn.y;
            ctx.save();
            ctx.translate(bx, by);
            // Ribbon tails
            ctx.fillStyle = '#B83440';
            ctx.strokeStyle = '#4A1218';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-4.4, 2.2);
            ctx.lineTo(-5.8, 8.8);
            ctx.lineTo(-2.6, 6.9);
            ctx.lineTo(-0.4, 9.0);
            ctx.lineTo(-0.2, 2.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(4.4, 2.2);
            ctx.lineTo(5.8, 8.8);
            ctx.lineTo(2.6, 6.9);
            ctx.lineTo(0.4, 9.0);
            ctx.lineTo(0.2, 2.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Outer scalloped gold medal
            const medGrad = ctx.createLinearGradient(0, -8.5, 0, 4.5);
            medGrad.addColorStop(0, '#FFF8CC');
            medGrad.addColorStop(0.5, '#F5C446');
            medGrad.addColorStop(1, '#A66A0D');
            ctx.fillStyle = medGrad;
            ctx.strokeStyle = '#4F2E05';
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.arc(0, -2.0, 6.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // Inner dark ring
            ctx.strokeStyle = 'rgba(112, 68, 8, 0.72)';
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.arc(0, -2.0, 4.6, 0, Math.PI * 2);
            ctx.stroke();
            // Center star emblem
            ctx.fillStyle = '#FFFDF0';
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
              const rad = (i % 2 === 0) ? 3.2 : 1.45;
              const ang = -Math.PI / 2 + (i * Math.PI) / 5;
              const sx = Math.cos(ang) * rad;
              const sy = -2.0 + Math.sin(ang) * rad;
              if (i === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          });
        }

        // Notifications bell button (left of Badges) with red unread dot
        if (layout.notifBtn && layout.notifBtn.r > 0) {
          const notifUnread = typeof hasUnreadNotifications === 'function' && hasUnreadNotifications();
          drawHudCircleButton(layout.notifBtn.x, layout.notifBtn.y, layout.notifBtn.r, notifUnread, () => {
            const nx = layout.notifBtn.x;
            const ny = layout.notifBtn.y;
            ctx.save();
            ctx.translate(nx, ny);
            // Crown ring on top
            ctx.strokeStyle = '#F5C446';
            ctx.lineWidth = 1.45;
            ctx.beginPath();
            ctx.arc(0, -6.5, 1.8, Math.PI, 0, false);
            ctx.stroke();
            // Bell body (sculpted gold metallic silhouette)
            const bellGrad = ctx.createLinearGradient(0, -6, 0, 5.5);
            bellGrad.addColorStop(0, '#FFF8CC');
            bellGrad.addColorStop(0.45, '#F5C446');
            bellGrad.addColorStop(1, '#A66A0D');
            ctx.fillStyle = bellGrad;
            ctx.strokeStyle = '#4F2E05';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(0, -5.8);
            ctx.bezierCurveTo(-4.2, -5.8, -5.2, -2.0, -5.4, 1.8);
            ctx.lineTo(-6.9, 4.4);
            ctx.quadraticCurveTo(-7.1, 5.3, -6.1, 5.3);
            ctx.lineTo(6.1, 5.3);
            ctx.quadraticCurveTo(7.1, 5.3, 6.9, 4.4);
            ctx.lineTo(5.4, 1.8);
            ctx.bezierCurveTo(5.2, -2.0, 4.2, -5.8, 0, -5.8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Glossy inner highlight arc
            ctx.strokeStyle = 'rgba(255, 253, 232, 0.78)';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(-2.6, -2.8);
            ctx.quadraticCurveTo(-3.2, 0.4, -3.5, 2.8);
            ctx.stroke();
            // Bottom clapper sphere
            ctx.fillStyle = '#FFE89A';
            ctx.strokeStyle = '#4F2E05';
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.arc(0, 6.4, 2.0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });
        }

        // Server date (D.MM.YYYY) above Server clock (Europe/Istanbul, UTC+3)
        if (typeof formatServerClockHHmm === 'function' && layout.soundBtn) {
          const clockRightX = layout.soundBtn.x + layout.soundBtn.r;
          const dateY = layout.soundBtn.y + layout.soundBtn.r + 10;
          const clockY = dateY + 13;
          const dateStr = typeof formatServerDateDMY === 'function' ? formatServerDateDMY() : '';
          const clockShort = `${formatServerClockHHmm()} (UTC+3)`;
          ctx.save();
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 3.0;
          ctx.strokeStyle = 'rgba(5, 8, 18, 0.92)';
          if (dateStr) {
            ctx.font = '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.strokeText(dateStr, clockRightX, dateY);
            ctx.fillStyle = 'rgba(244, 214, 138, 0.95)';
            ctx.fillText(dateStr, clockRightX, dateY);
          }
          ctx.font = '800 11px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.strokeText(clockShort, clockRightX, clockY);
          ctx.fillStyle = 'rgba(255, 232, 166, 0.96)';
          ctx.fillText(clockShort, clockRightX, clockY);
          ctx.restore();
        }
      }

      function drawEggShape(cx, cy, r, wobbleRad, crackLevel, flash) {
        const tier = state.hatchAnim
          ? state.hatchAnim.hatchedPet
          : { shellTop: '#96FFD1', shellMid: '#18C97F', shellBot: '#085E45', trim: '#FFD86B', ring: '#45FFA8' };

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(wobbleRad);

        const traceEgg = () => {
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.12);
          ctx.bezierCurveTo(r * 0.68, -r * 1.04, r * 0.96, -r * 0.18, r * 0.86, r * 0.44);
          ctx.bezierCurveTo(r * 0.78, r * 0.96, r * 0.38, r * 1.05, 0, r * 1.05);
          ctx.bezierCurveTo(-r * 0.38, r * 1.05, -r * 0.78, r * 0.96, -r * 0.86, r * 0.44);
          ctx.bezierCurveTo(-r * 0.96, -r * 0.18, -r * 0.68, -r * 1.04, 0, -r * 1.12);
          ctx.closePath();
        };

        const sg = ctx.createLinearGradient(-r * 0.7, -r, r * 0.8, r);
        sg.addColorStop(0, tier.shellTop);
        sg.addColorStop(0.45, tier.shellMid);
        sg.addColorStop(1, tier.shellBot);
        ctx.fillStyle = sg;
        traceEgg();
        ctx.fill();

        ctx.save();
        traceEgg();
        ctx.clip();

        // Filigree band
        ctx.strokeStyle = tier.trim || '#FFD86B';
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.95, r * 0.25);
        ctx.lineTo(-r * 0.4, r * 0.04);
        ctx.lineTo(0, r * 0.3);
        ctx.lineTo(r * 0.4, r * 0.04);
        ctx.lineTo(r * 0.95, r * 0.25);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Glossy specular oval
        const spec = ctx.createLinearGradient(-r * 0.5, -r * 0.85, 0, -r * 0.1);
        spec.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
        spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(-r * 0.28, -r * 0.42, r * 0.19, r * 0.4, 0.34, 0, Math.PI * 2);
        ctx.fill();

        // Glowing crack lines during egg hatch animation!
        if (crackLevel > 0) {
          ctx.strokeStyle = '#FFFFFF';
          ctx.shadowColor = '#FFE678';
          ctx.shadowBlur = 12;
          ctx.lineWidth = 2.6;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.7);
          ctx.lineTo(-r * 0.16, -r * 0.35);
          ctx.lineTo(r * 0.14, -r * 0.05);
          ctx.lineTo(-r * 0.18, r * 0.25);
          if (crackLevel >= 2) {
            ctx.lineTo(r * 0.2, r * 0.58);
            ctx.moveTo(-r * 0.16, -r * 0.35);
            ctx.lineTo(-r * 0.58, -r * 0.12);
            ctx.moveTo(r * 0.14, -r * 0.05);
            ctx.lineTo(r * 0.62, -r * 0.2);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        if (flash > 0.01) {
          ctx.fillStyle = `rgba(255,255,255,${flash * 0.85})`;
          ctx.fillRect(-r, -r * 1.2, r * 2, r * 2.4);
        }
        ctx.restore();

        ctx.strokeStyle = 'rgba(255,255,255,0.52)';
        ctx.lineWidth = 1.6;
        traceEgg();
        ctx.stroke();
        ctx.restore();
      }

      function drawPerchedShoulderDragon(pet, x, y, portraitSize, time, stage, scaleBase = 0.285) {
        if (!pet) return;
        const meta = dragonPerchMeta[pet.id] || dragonPerchMeta.water_dragon;
        const img = typeof ensurePerchImg === 'function' ? ensurePerchImg(pet.id) : dragonPerchImages[pet.id];
        if (!img || !img.complete || img.naturalWidth <= 0) return;

        // Subtle breathing float so the exact painted dragon feels alive on the hero's shoulder
        const bob = Math.sin(time * 2.8) * (portraitSize * 0.008);
        const stageScale = stage >= 2 ? 1.08 : stage === 1 ? 1.04 : 1.0;
        const drawH = portraitSize * scaleBase * meta.scaleMul * stageScale;
        const aspect = img.naturalWidth / img.naturalHeight;
        const drawW = drawH * aspect;

        ctx.save();
        ctx.translate(x, y + bob);

        // Soft elemental aura behind evolved (Young/Adult) perched dragons (no frame or circle!)
        if (stage >= 1) {
          const glow = ctx.createRadialGradient(0, -drawH * 0.45, drawW * 0.12, 0, -drawH * 0.45, drawW * 0.72);
          glow.addColorStop(0, pet.aura);
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, -drawH * 0.45, drawW * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        // Grounded dark contact shadow directly onto the armor pauldron beneath the dragon's feet
        ctx.fillStyle = 'rgba(6, 10, 24, 0.46)';
        ctx.beginPath();
        ctx.ellipse(0, 2, drawW * 0.26, drawH * 0.045, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw the EXACT transparent cutout sprite matching the user's dragon card art!
        ctx.save();
        if (meta.flip) ctx.scale(-1, 1);
        ctx.drawImage(img, -drawW / 2, -drawH * meta.footRatio, drawW, drawH);
        ctx.restore();

        // Gentle floating sparkles for Young/Adult forms
        if (stage >= 1) {
          const sparkCol = stage >= 2 ? '#FFE678' : pet.ring;
          for (let i = 0; i < (stage >= 2 ? 3 : 2); i++) {
            const a = time * 2.0 + i * 2.1;
            const sx = Math.cos(a) * drawW * 0.44;
            const sy = -drawH * 0.52 + Math.sin(a * 1.4) * drawH * 0.34;
            ctx.fillStyle = sparkCol;
            ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 5 + i);
            ctx.beginPath();
            ctx.arc(sx, sy, stage >= 2 ? 2.2 : 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      }

      // Live elemental aura orbiting the guardian portrait (matches last hatched / active dragon!)
      function drawAvatarElementalAura(cx, cy, rx, ry, pet, t, flash, fallbackColor) {
        const id = pet ? pet.id : 'default';
        ctx.save();
        ctx.translate(cx, cy);

        // Refined softly-integrated elemental rim hugging the sculpted gold medallion bezel
        const rimCol = pet ? pet.ring : fallbackColor;
        ctx.strokeStyle = rimCol;
        ctx.globalAlpha = 0.44 + flash * 0.32;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = rimCol;
        ctx.shadowBlur = 10 + flash * 10;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx + 0.4, ry + 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;

        const ptOnRim = (ang, pad = 0) => ({
          x: Math.cos(ang) * (rx + pad),
          y: Math.sin(ang) * (ry + pad)
        });

        if (id === 'fire_dragon') {
          // AAA living dragonfire corona: volumetric crimson-to-gold halo + smooth closed billowing flame waves + molten ribbons + embers
          ctx.globalCompositeOperation = 'lighter';

          const pulse = 0.86 + 0.14 * Math.sin(t * 4.4);
          const hR = Math.max(rx, ry);

          // 1. Deep volumetric heat bloom hugging the medallion
          const haloGrad = ctx.createRadialGradient(0, 0, Math.max(1, hR - 7), 0, 0, hR + 22 + flash * 10);
          haloGrad.addColorStop(0, 'rgba(255, 224, 110, 0)');
          haloGrad.addColorStop(0.24, `rgba(255, 138, 32, ${(0.34 * pulse + flash * 0.18).toFixed(3)})`);
          haloGrad.addColorStop(0.56, `rgba(220, 42, 12, ${(0.20 * pulse + flash * 0.10).toFixed(3)})`);
          haloGrad.addColorStop(1, 'rgba(110, 8, 0, 0)');
          ctx.fillStyle = haloGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 22 + flash * 10, ry + 22 + flash * 10, 0, 0, Math.PI * 2);
          ctx.fill();

          // 2. Three stacked continuous liquid-flame contour envelopes (outer crimson, mid tangerine, inner white-gold)
          const layers = [
            { col0: 'rgba(200, 26, 8, 0.36)', col1: 'rgba(255, 92, 18, 0.08)', basePad: 2.0, amp: 8.5, spd: 3.1, freq: 7, phase: 0.0 },
            { col0: 'rgba(255, 132, 22, 0.48)', col1: 'rgba(255, 186, 48, 0.12)', basePad: 1.1, amp: 6.2, spd: -4.2, freq: 9, phase: 1.7 },
            { col0: 'rgba(255, 246, 184, 0.68)', col1: 'rgba(255, 210, 82, 0.14)', basePad: 0.4, amp: 3.6, spd: 5.4, freq: 11, phase: 3.2 }
          ];
          const steps = 64;
          for (let li = 0; li < layers.length; li++) {
            const L = layers[li];
            const pts = [];
            for (let s = 0; s < steps; s++) {
              const a = (s / steps) * Math.PI * 2;
              const ny = Math.sin(a);
              const topBias = Math.max(0.45, 1.0 - ny * 0.55); // flames naturally rise taller over the crown
              const w1 = Math.sin(a * L.freq + t * L.spd + L.phase);
              const w2 = Math.cos(a * (L.freq - 3) - t * (L.spd * 0.72) + L.phase * 1.4);
              const w3 = Math.sin(a * (L.freq + 4) + t * (L.spd * 1.35));
              const wave = Math.max(0, 0.52 + 0.30 * w1 + 0.22 * w2 + 0.14 * w3);
              const pad = L.basePad + wave * L.amp * topBias + flash * (4.5 - li * 1.0);
              pts.push(ptOnRim(a, pad));
            }
            const gF = ctx.createRadialGradient(0, -hR * 0.12, Math.max(1, hR - 3), 0, -hR * 0.06, hR + L.basePad + L.amp + 4);
            gF.addColorStop(0, L.col0);
            gF.addColorStop(0.62, L.col0);
            gF.addColorStop(1, L.col1);
            ctx.fillStyle = gF;
            ctx.beginPath();
            const firstMidX = (pts[steps - 1].x + pts[0].x) * 0.5;
            const firstMidY = (pts[steps - 1].y + pts[0].y) * 0.5;
            ctx.moveTo(firstMidX, firstMidY);
            for (let s = 0; s < steps; s++) {
              const cur = pts[s];
              const nxt = pts[(s + 1) % steps];
              ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + nxt.x) * 0.5, (cur.y + nxt.y) * 0.5);
            }
            ctx.closePath();
            // Hollow out inside the medallion bezel so flames strictly crown the outer edge
            ctx.ellipse(0, 0, rx - 1.2, ry - 1.2, 0, 0, Math.PI * 2, true);
            ctx.fill('evenodd');
          }

          // 3. Sweeping molten energy ribbons hugging the outer bezel
          for (let k = 0; k < 3; k++) {
            const dir = k % 2 === 0 ? 1 : -1;
            const start = t * (0.95 + k * 0.32) * dir + k * 2.09;
            const span = 1.45 + (k === 1 ? 0.35 : 0);
            const pad = 0.7 + k * 1.5;
            ctx.save();
            ctx.lineCap = 'round';
            ctx.strokeStyle = k === 2 ? 'rgba(255, 250, 206, 0.78)' : k === 1 ? 'rgba(255, 168, 42, 0.62)' : 'rgba(255, 76, 20, 0.48)';
            ctx.lineWidth = k === 2 ? 1.3 : k === 1 ? 2.1 : 2.9;
            ctx.shadowColor = k === 2 ? '#FFE98A' : '#FF5A16';
            ctx.shadowBlur = 7;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + pad, ry + pad, 0, start, start + span);
            ctx.stroke();
            ctx.restore();
          }

          // 4. Delicate rising incandescent embers with curved fade streaks
          for (let i = 0; i < 14; i++) {
            const seed = Math.sin(i * 41.7 + 9.3) * 18371.1;
            const frac = seed - Math.floor(seed);
            const cycle = (t * (0.48 + frac * 0.46) + i * 0.21) % 1;
            const ang = (i / 14) * Math.PI * 2 + (frac - 0.5) * 0.42;
            const p = ptOnRim(ang, 1.5 + cycle * 8);
            const driftX = Math.sin(t * (3.2 + frac * 2.4) + i * 2.1) * (3 + cycle * 7);
            const ex = p.x + driftX;
            const ey = p.y - cycle * (18 + frac * 20);
            const alpha = Math.sin(cycle * Math.PI) * (0.72 + frac * 0.26);
            const rDot = (0.9 + (1 - cycle) * 1.3) * (i % 3 === 0 ? 1.2 : 0.85);

            ctx.globalAlpha = alpha * 0.58;
            ctx.strokeStyle = i % 3 === 0 ? '#FFF6BE' : '#FF962E';
            ctx.lineWidth = rDot * 0.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(ex, ey);
            ctx.quadraticCurveTo(ex - driftX * 0.14, ey + 2.4, ex - driftX * 0.28, ey + 5.2 + frac * 3.5);
            ctx.stroke();

            ctx.globalAlpha = alpha;
            ctx.fillStyle = i % 4 === 0 ? '#FFFFFF' : i % 2 === 0 ? '#FFE888' : '#FF7E24';
            ctx.beginPath();
            ctx.arc(ex, ey, rDot, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        } else if (id === 'lightning_dragon') {
          // AAA Celestial Storm Corona: volumetric golden halo + fluid plasma ribbons + smooth forked energy arcs + ionized star sparks
          ctx.globalCompositeOperation = 'lighter';

          const pulse = 0.84 + 0.16 * Math.sin(t * 6.2);
          const hR = Math.max(rx, ry);

          // 1. Volumetric radiant golden-amber energy halo hugging the outer crystal bezel
          const haloGrad = ctx.createRadialGradient(0, 0, Math.max(1, hR - 6), 0, 0, hR + 20 + flash * 10);
          haloGrad.addColorStop(0, 'rgba(255, 240, 140, 0)');
          haloGrad.addColorStop(0.28, `rgba(255, 212, 64, ${(0.32 * pulse + flash * 0.20).toFixed(3)})`);
          haloGrad.addColorStop(0.62, `rgba(235, 162, 18, ${(0.16 * pulse + flash * 0.10).toFixed(3)})`);
          haloGrad.addColorStop(1, 'rgba(140, 88, 0, 0)');
          ctx.fillStyle = haloGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 20 + flash * 10, ry + 20 + flash * 10, 0, 0, Math.PI * 2);
          ctx.fill();

          // 2. Smooth counter-sweeping plasma energy ribbons with bright leading comet heads
          for (let k = 0; k < 3; k++) {
            const dir = k % 2 === 0 ? 1 : -1;
            const speed = 1.05 + k * 0.42;
            const start = t * speed * dir + k * 2.09;
            const span = k === 2 ? 0.95 : 1.55;
            const pad = 0.9 + k * 1.4;
            ctx.save();
            ctx.lineCap = 'round';
            // Outer soft glow ribbon
            ctx.strokeStyle = k === 2 ? 'rgba(255, 252, 214, 0.72)' : 'rgba(255, 208, 52, 0.46)';
            ctx.lineWidth = k === 2 ? 1.5 : 3.2;
            ctx.shadowColor = k === 2 ? '#FFFFFF' : '#FFD23F';
            ctx.shadowBlur = 9;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + pad, ry + pad, 0, start, start + span);
            ctx.stroke();
            // Thin white-hot energy spine
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(255, 255, 236, 0.85)';
            ctx.lineWidth = k === 2 ? 0.7 : 1.1;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + pad, ry + pad, 0, start + span * 0.25, start + span);
            ctx.stroke();
            // Leading energy comet bead
            const headAng = dir > 0 ? (start + span) : start;
            const hp = ptOnRim(headAng, pad);
            const bg = ctx.createRadialGradient(hp.x, hp.y, 0.2, hp.x, hp.y, 5.2);
            bg.addColorStop(0, '#FFFFFF');
            bg.addColorStop(0.4, 'rgba(255, 230, 108, 0.85)');
            bg.addColorStop(1, 'rgba(255, 190, 24, 0)');
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.arc(hp.x, hp.y, 5.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // 3. Organic curved plasma micro-arcs (smooth quadratic curves — zero ugly stick-figure polygons!)
          const bucket = Math.floor(t * 14);
          const arcCount = 4;
          for (let i = 0; i < arcCount; i++) {
            const seed = Math.sin(bucket * 17.31 + i * 91.7) * 43758.5453;
            const frac = seed - Math.floor(seed);
            const arcPhase = (t * 14) % 1;
            const fade = Math.sin(arcPhase * Math.PI * 0.85 + 0.15) * (0.65 + 0.35 * frac);
            const startAng = frac * Math.PI * 2 + t * (0.8 + i * 0.25);
            const span = 0.48 + (i % 2) * 0.28;
            const segs = 10;
            const pts = [];
            for (let s = 0; s <= segs; s++) {
              const u = s / segs;
              const env = Math.sin(u * Math.PI); // naturally tapers flush back into the ring at both ends!
              const a = startAng + u * span;
              const j1 = Math.sin(bucket * 6.7 + i * 23.1 + s * 19.3);
              const j2 = Math.cos(t * 19.0 + i * 11.4 + s * 4.7);
              const radialOff = 1.0 + env * (2.6 + (j1 * 0.65 + j2 * 0.35) * 4.8);
              pts.push(ptOnRim(a, radialOff));
            }
            const traceSmooth = () => {
              ctx.beginPath();
              ctx.moveTo(pts[0].x, pts[0].y);
              for (let s = 1; s < pts.length - 1; s++) {
                ctx.quadraticCurveTo(pts[s].x, pts[s].y, (pts[s].x + pts[s + 1].x) * 0.5, (pts[s].y + pts[s + 1].y) * 0.5);
              }
              ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
            };
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            // Wide soft golden corona bloom
            ctx.globalAlpha = fade * 0.36;
            ctx.strokeStyle = '#FFC82E';
            ctx.lineWidth = 5.4;
            traceSmooth();
            ctx.stroke();
            // Saturated electric gold arc body
            ctx.globalAlpha = fade * 0.78;
            ctx.strokeStyle = '#FFE46B';
            ctx.lineWidth = 2.0;
            traceSmooth();
            ctx.stroke();
            // Razor-thin white-hot core filament
            ctx.globalAlpha = fade * 0.96;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 0.85;
            traceSmooth();
            ctx.stroke();

            // Delicate tapered secondary micro-branch off arc midpoint
            if (frac > 0.35 && pts.length > 6) {
              const bStart = pts[4];
              const bAng = startAng + span * 0.42 + (frac > 0.65 ? 0.28 : -0.28);
              const bMid = ptOnRim(bAng, 7.0 + frac * 3.5);
              const bTip = ptOnRim(bAng + (frac > 0.65 ? 0.14 : -0.14), 10.5 + frac * 4.5);
              ctx.globalAlpha = fade * 0.52;
              ctx.strokeStyle = '#FFE888';
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(bStart.x, bStart.y);
              ctx.quadraticCurveTo(bMid.x, bMid.y, bTip.x, bTip.y);
              ctx.stroke();
            }
            ctx.restore();
          }

          // 4. Orbiting ionized star-sparks with delicate 4-point cross flares
          for (let i = 0; i < 8; i++) {
            const seed = Math.sin(i * 33.1 + 7.9) * 19412.3;
            const frac = seed - Math.floor(seed);
            const a = t * (0.9 + frac * 0.5) * (i % 2 === 0 ? 1 : -1) + (i / 8) * Math.PI * 2;
            const p = ptOnRim(a, 2.5 + Math.sin(t * 7 + i * 2.1) * 3.8);
            const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * (9 + frac * 7) + i * 3.1));
            const sz = (1.6 + frac * 1.8) * twinkle;
            ctx.globalAlpha = twinkle;
            ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#FFE878';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - sz * 1.45);
            ctx.lineTo(p.x + sz * 0.36, p.y - sz * 0.36);
            ctx.lineTo(p.x + sz * 1.45, p.y);
            ctx.lineTo(p.x + sz * 0.36, p.y + sz * 0.36);
            ctx.lineTo(p.x, p.y + sz * 1.45);
            ctx.lineTo(p.x - sz * 0.36, p.y + sz * 0.36);
            ctx.lineTo(p.x - sz * 1.45, p.y);
            ctx.lineTo(p.x - sz * 0.36, p.y - sz * 0.36);
            ctx.closePath();
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        } else if (id === 'water_dragon') {
          // Flowing counter-rotating aqua tidal arcs & luminous droplets
          ctx.globalCompositeOperation = 'lighter';
          for (let k = 0; k < 3; k++) {
            const start = t * (0.95 + k * 0.25) * (k % 2 === 0 ? 1 : -1) + k * 2.1;
            const pad = 2.5 + k * 2.2;
            ctx.strokeStyle = k === 1 ? 'rgba(210, 252, 255, 0.72)' : 'rgba(54, 204, 255, 0.62)';
            ctx.lineWidth = k === 1 ? 1.8 : 2.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + pad, ry + pad, 0, start, start + 1.45);
            ctx.stroke();
          }
          for (let i = 0; i < 9; i++) {
            const a = t * 0.72 + (i / 9) * Math.PI * 2;
            const p = ptOnRim(a, 4 + Math.sin(t * 3.8 + i * 1.4) * 3.2);
            ctx.globalAlpha = 0.62 + 0.3 * Math.sin(t * 4.5 + i);
            ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : '#7CE8FF';
            ctx.beginPath();
            ctx.arc(p.x, p.y, i % 3 === 0 ? 2.1 : 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (id === 'earth_dragon') {
          // Floating jade crystal/stone shards & emerald spore motes
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = 'rgba(110, 240, 152, 0.38)';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 2.5, ry + 2.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          for (let i = 0; i < 6; i++) {
            const a = t * 0.48 + (i / 6) * Math.PI * 2;
            const p = ptOnRim(a, 5.5 + Math.sin(t * 2.5 + i * 1.8) * 2.2);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(t * 1.4 + i);
            ctx.fillStyle = i % 2 === 0 ? '#6EF5A2' : '#E0B962';
            ctx.strokeStyle = '#0D2618';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -4);
            ctx.lineTo(3, 0);
            ctx.lineTo(0, 4);
            ctx.lineTo(-3, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 6; i++) {
            const a = -t * 0.35 + (i / 6) * Math.PI * 2 + 0.5;
            const p = ptOnRim(a, 3 + Math.cos(t * 3 + i) * 3);
            ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 4 + i * 2);
            ctx.fillStyle = '#B8FFD2';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (id === 'air_dragon') {
          // Mythic silver-cyan sweeping wind ribbons & starlight sparkles
          ctx.globalCompositeOperation = 'lighter';
          for (let k = 0; k < 4; k++) {
            const start = t * (1.25 + k * 0.18) + (k * Math.PI) / 2;
            const pad = 2 + (k % 2) * 3.8;
            ctx.strokeStyle = k % 2 === 0 ? 'rgba(232, 248, 255, 0.78)' : 'rgba(136, 206, 255, 0.55)';
            ctx.lineWidth = k % 2 === 0 ? 1.9 : 1.3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + pad, ry + pad, 0, start, start + 1.05);
            ctx.stroke();
          }
          for (let i = 0; i < 7; i++) {
            const a = t * 0.6 + (i / 7) * Math.PI * 2;
            const p = ptOnRim(a, 6 + Math.sin(t * 3.2 + i * 1.9) * 3);
            const sz = 1.6 + 1.4 * Math.abs(Math.sin(t * 4.2 + i * 2.3));
            ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5 + i);
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - sz);
            ctx.lineTo(p.x + sz * 0.4, p.y - sz * 0.4);
            ctx.lineTo(p.x + sz, p.y);
            ctx.lineTo(p.x + sz * 0.4, p.y + sz * 0.4);
            ctx.lineTo(p.x, p.y + sz);
            ctx.lineTo(p.x - sz * 0.4, p.y + sz * 0.4);
            ctx.lineTo(p.x - sz, p.y);
            ctx.lineTo(p.x - sz * 0.4, p.y - sz * 0.4);
            ctx.closePath();
            ctx.fill();
          }
        } else {
          // Refined default celestial shimmer arcs before first dragon hatches
          ctx.globalCompositeOperation = 'lighter';
          for (let k = 0; k < 2; k++) {
            const start = t * 0.65 + k * Math.PI;
            ctx.strokeStyle = 'rgba(255, 228, 138, 0.55)';
            ctx.lineWidth = 1.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.ellipse(0, 0, rx + 3, ry + 3, 0, start, start + 1.15);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Dragon-tinted radial Egg Charge Ring hugging the Hero medallion rim
      function drawHeroEggChargeRing(cx, cy, rx, ry, pct, themePet, heroId, eggTintColor, time, flash) {
        const startAng = -Math.PI * 0.5;
        const endAng = startAng + Math.max(0, Math.min(1, pct)) * Math.PI * 2;
        const cStart = themePet ? themePet.shellMid : (heroId === 'ban' ? '#C98A00' : '#18A8C9');
        const cMid = themePet ? themePet.ring : eggTintColor;
        const cEnd = '#FFF6C8';
        const nearFull = pct >= 0.82;
        const pulse = nearFull ? (0.5 + 0.5 * Math.sin(time * 7.5)) : (0.5 + 0.5 * Math.sin(time * 2.8));

        ctx.save();
        // 1. Subtle recessed dark-crystal ring track
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(6, 10, 26, 0.78)';
        ctx.lineWidth = 5.4;
        ctx.stroke();

        // Hairline beveled metallic track border
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx + 2.4, ry + 2.4, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 242, 198, 0.16)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx - 2.4, ry - 2.4, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // 2. Dragon-colored glowing liquid/energy progress arc
        if (pct > 0.008) {
          const arcGrad = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
          arcGrad.addColorStop(0, cStart);
          arcGrad.addColorStop(0.55, cMid);
          arcGrad.addColorStop(1, cEnd);

          // Soft ambient outer bloom pass
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, startAng, endAng);
          ctx.strokeStyle = cMid;
          ctx.globalAlpha = 0.28 + flash * 0.4 + (nearFull ? pulse * 0.26 : 0);
          ctx.lineWidth = 9.0 + (nearFull ? pulse * 2.2 : 0);
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();

          // Crisp primary gradient arc
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, startAng, endAng);
          ctx.strokeStyle = arcGrad;
          ctx.lineWidth = 4.2;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Inner glossy highlight core
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, startAng, endAng);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.52 + flash * 0.35 + (nearFull ? pulse * 0.24 : 0)).toFixed(3)})`;
          ctx.lineWidth = 1.45;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Glowing energy tip bead right at the leading edge of the charge ring
          if (pct < 0.995) {
            const tipX = cx + Math.cos(endAng) * rx;
            const tipY = cy + Math.sin(endAng) * ry;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const beadR = (nearFull ? 6.8 : 5.4) + pulse * 1.4;
            const beadG = ctx.createRadialGradient(tipX, tipY, 0.5, tipX, tipY, beadR);
            beadG.addColorStop(0, '#FFFFFF');
            beadG.addColorStop(0.4, cMid);
            beadG.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = beadG;
            ctx.beginPath();
            ctx.arc(tipX, tipY, beadR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(tipX, tipY, 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Tiny subtle top diamond marker indicating 12-o'clock start/complete notch
        const topY = cy - ry;
        ctx.fillStyle = pct >= 0.99 ? '#FFFFFF' : (themePet ? themePet.core : '#FFE89E');
        ctx.beginPath();
        ctx.moveTo(cx, topY - 3.6);
        ctx.lineTo(cx + 2.6, topY);
        ctx.lineTo(cx, topY + 3.6);
        ctx.lineTo(cx - 2.6, topY);
        ctx.closePath();
        ctx.fill();

        // Subtle hatch burst ring flash
        if (flash > 0.04) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx + 1.5, ry + 1.5, 0, 0, Math.PI * 2);
          ctx.strokeStyle = cEnd;
          ctx.globalAlpha = Math.min(0.9, flash * 0.72);
          ctx.lineWidth = 3.5 + flash * 4;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Vector elemental mini-glyphs for the sculpted gold ring medallions (crisp at any DPR!)
      function drawElementGlyph(c, petId, gx, gy, gr, color) {
        c.save();
        c.translate(gx, gy);
        c.fillStyle = color;
        c.strokeStyle = color;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        if (petId === 'water_dragon') {
          c.beginPath();
          c.moveTo(0, -gr * 0.92);
          c.bezierCurveTo(gr * 0.72, -gr * 0.05, gr * 0.78, gr * 0.85, 0, gr * 0.88);
          c.bezierCurveTo(-gr * 0.78, gr * 0.85, -gr * 0.72, -gr * 0.05, 0, -gr * 0.92);
          c.closePath();
          c.fill();
          c.fillStyle = 'rgba(255,255,255,0.78)';
          c.beginPath();
          c.ellipse(-gr * 0.22, gr * 0.14, gr * 0.16, gr * 0.30, -0.35, 0, Math.PI * 2);
          c.fill();
        } else if (petId === 'earth_dragon') {
          c.beginPath();
          c.moveTo(-gr * 0.72, gr * 0.72);
          c.quadraticCurveTo(-gr * 0.78, -gr * 0.52, gr * 0.74, -gr * 0.76);
          c.quadraticCurveTo(gr * 0.62, gr * 0.66, -gr * 0.72, gr * 0.72);
          c.closePath();
          c.fill();
          c.strokeStyle = 'rgba(10, 44, 18, 0.88)';
          c.lineWidth = Math.max(0.85, gr * 0.17);
          c.beginPath();
          c.moveTo(-gr * 0.62, gr * 0.62);
          c.quadraticCurveTo(-gr * 0.02, -gr * 0.04, gr * 0.50, -gr * 0.50);
          c.stroke();
        } else if (petId === 'fire_dragon') {
          c.beginPath();
          c.moveTo(0, -gr * 0.95);
          c.bezierCurveTo(gr * 0.52, -gr * 0.36, gr * 0.84, gr * 0.20, gr * 0.52, gr * 0.72);
          c.bezierCurveTo(gr * 0.26, gr * 0.96, -gr * 0.26, gr * 0.96, -gr * 0.52, gr * 0.72);
          c.bezierCurveTo(-gr * 0.84, gr * 0.22, -gr * 0.52, -gr * 0.28, -gr * 0.12, -gr * 0.58);
          c.quadraticCurveTo(-gr * 0.08, -gr * 0.26, 0, -gr * 0.95);
          c.closePath();
          c.fill();
          c.fillStyle = '#FFF6C8';
          c.beginPath();
          c.moveTo(0, -gr * 0.24);
          c.quadraticCurveTo(gr * 0.36, gr * 0.24, 0, gr * 0.68);
          c.quadraticCurveTo(-gr * 0.36, gr * 0.24, 0, -gr * 0.24);
          c.closePath();
          c.fill();
        } else if (petId === 'lightning_dragon') {
          c.beginPath();
          c.moveTo(gr * 0.18, -gr * 0.96);
          c.lineTo(-gr * 0.56, gr * 0.08);
          c.lineTo(-gr * 0.02, gr * 0.08);
          c.lineTo(-gr * 0.22, gr * 0.96);
          c.lineTo(gr * 0.58, -gr * 0.12);
          c.lineTo(gr * 0.04, -gr * 0.12);
          c.closePath();
          c.fill();
        } else if (petId === 'air_dragon') {
          c.lineWidth = Math.max(1.0, gr * 0.23);
          // Top wind curl
          c.beginPath();
          c.moveTo(-gr * 0.78, -gr * 0.28);
          c.lineTo(gr * 0.34, -gr * 0.28);
          c.arc(gr * 0.34, -gr * 0.54, gr * 0.26, Math.PI * 0.5, -Math.PI * 0.55, true);
          c.stroke();
          // Middle breeze
          c.beginPath();
          c.moveTo(-gr * 0.84, gr * 0.12);
          c.lineTo(gr * 0.52, gr * 0.12);
          c.arc(gr * 0.52, -gr * 0.08, gr * 0.20, Math.PI * 0.5, -Math.PI * 0.5, true);
          c.stroke();
          // Lower wind curl
          c.beginPath();
          c.moveTo(-gr * 0.58, gr * 0.48);
          c.lineTo(gr * 0.18, gr * 0.48);
          c.arc(gr * 0.18, gr * 0.68, gr * 0.20, -Math.PI * 0.5, Math.PI * 0.65, false);
          c.stroke();
        }
        c.restore();
      }

      // Unified frame renderer is defined inside drawUpperStage() for all 10 gold-sapphire silhouettes.


      const CRYSTAL_EGG_PALS = {
        water_dragon:     ['#062C85', '#159BFF', '#8CF0FF'],
        earth_dragon:     ['#053B1A', '#14B84A', '#8AFFA4'],
        fire_dragon:      ['#69060E', '#EB2A24', '#FF9B42'],
        lightning_dragon: ['#734B00', '#F5BC0B', '#FFF580'],
        air_dragon:       ['#2D4866', '#94B8DA', '#EEF8FF']
      };
      const _tintedEggCache = new Map();
      function hexToRgbTuple(hex) {
        const h = String(hex || '#FFFFFF').replace('#', '');
        return [
          parseInt(h.slice(0, 2), 16) / 255,
          parseInt(h.slice(2, 4), 16) / 255,
          parseInt(h.slice(4, 6), 16) / 255
        ];
      }
      function getTintedCrystalEgg(palKey, pal) {
        const img = (typeof crystalEggImg !== 'undefined') ? crystalEggImg : null;
        if (!img || !img.complete || !(img.naturalWidth > 0)) return null;
        const cached = _tintedEggCache.get(palKey);
        if (cached) return cached;
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0, w, h);
        const id = octx.getImageData(0, 0, w, h);
        const data = id.data;
        const d = hexToRgbTuple(pal[0]);
        const m = hexToRgbTuple(pal[1]);
        const b = hexToRgbTuple(pal[2]);
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] === 0) continue;
          const v = data[i] / 255;
          let r, g, bl;
          if (v < 0.42) {
            const u = v / 0.42;
            r = d[0] + (m[0] - d[0]) * u;
            g = d[1] + (m[1] - d[1]) * u;
            bl = d[2] + (m[2] - d[2]) * u;
          } else if (v < 0.78) {
            const u = (v - 0.42) / 0.36;
            r = m[0] + (b[0] - m[0]) * u;
            g = m[1] + (b[1] - m[1]) * u;
            bl = m[2] + (b[2] - m[2]) * u;
          } else {
            const u = (v - 0.78) / 0.22;
            r = b[0] + (1 - b[0]) * u;
            g = b[1] + (1 - b[1]) * u;
            bl = b[2] + (1 - b[2]) * u;
          }
          data[i] = Math.max(0, Math.min(255, Math.round(r * 255)));
          data[i + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
          data[i + 2] = Math.max(0, Math.min(255, Math.round(bl * 255)));
        }
        octx.putImageData(id, 0, 0);
        _tintedEggCache.set(palKey, off);
        return off;
      }

      function drawUpperStage() {
        const cx = layout.eggX;
        const cy = layout.eggY;
        const r = layout.eggRadius;
        const cinePet = state.dragonCine ? state.dragonCine.pet : null;
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const hero = HEROES[heroId];
        const ringColor = cinePet ? cinePet.ring : hero.ring;
        const t = tr();
        const elTheme = currentElementTheme || getCurrentElementTheme();
        const explicitPet = cinePet || (state.lastDragonId ? PET_MAP[state.lastDragonId] : null);
        const themePet = elTheme.pet;
        const eggTintColor = elTheme.ring;

        // Determine equipped hero costume (keeps signature costume baby dragon cleanly perched while egg still shifts color live!)
        const activeCos = (typeof getActiveHeroCostume === 'function') ? getActiveHeroCostume(heroId) : null;
        const isCustomCostume = Boolean(activeCos && !activeCos.isDefault);
        const costumeImgKey = activeCos && activeCos.handsFgKey ? activeCos.handsFgKey : heroId;
        const costumeEggImg = (isCustomCostume && heroEggImages[costumeImgKey]) ? heroEggImages[costumeImgKey] : null;
        const costumeImgReady = Boolean(costumeEggImg && costumeEggImg.complete && costumeEggImg.naturalWidth > 0);

        // Determine whether to show the hero's default baby shoulder dragon OR swap to clean empty-shoulder + perched dragon
        const defaultShoulderId = heroId === 'ban' ? 'lightning_dragon' : 'water_dragon';
        const lastRec = explicitPet ? getDragonRecord(explicitPet.id) : null;
        const lastStage = lastRec ? getDragonFormStage(lastRec.level) : 0;
        const swapShoulderDragon = !costumeImgReady && Boolean(explicitPet && (explicitPet.id !== defaultShoulderId || lastStage > 0));
        const emptyImg = heroId === 'ban' ? heroEggImages.banEmpty : heroEggImages.helaineEmpty;
        const perchImg = (swapShoulderDragon && explicitPet)
          ? (typeof ensurePerchImg === 'function' ? ensurePerchImg(explicitPet.id) : dragonPerchImages[explicitPet.id])
          : null;
        const perchReady = Boolean(perchImg && perchImg.complete && perchImg.naturalWidth > 0);
        const useEmptyImg = swapShoulderDragon && emptyImg && emptyImg.complete && emptyImg.naturalWidth > 0 && perchReady;
        const heroImg = costumeImgReady ? costumeEggImg : (useEmptyImg ? emptyImg : heroEggImages[heroId]);

      // Crisp AAA vector elemental glyph for crystal orbs (legible at 14-22px even when empty)
      function drawOrbElementGlyph(c, petId, gx, gy, r, color, alpha) {
        c.save();
        c.translate(gx, gy);
        c.globalAlpha = alpha;
        c.fillStyle = color;
        c.strokeStyle = color;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        const s = r * 0.52;
        if (petId === 'water_dragon') {
          c.beginPath();
          c.moveTo(0, -s * 1.05);
          c.bezierCurveTo(s * 0.75, -s * 0.15, s * 0.82, s * 0.85, 0, s * 0.98);
          c.bezierCurveTo(-s * 0.82, s * 0.85, -s * 0.75, -s * 0.15, 0, -s * 1.05);
          c.closePath();
          c.fill();
        } else if (petId === 'fire_dragon') {
          c.beginPath();
          c.moveTo(0, -s * 1.08);
          c.bezierCurveTo(s * 0.45, -s * 0.45, s * 0.92, -s * 0.05, s * 0.65, s * 0.58);
          c.bezierCurveTo(s * 0.42, s * 1.0, -s * 0.42, s * 1.0, -s * 0.65, s * 0.58);
          c.bezierCurveTo(-s * 0.95, 0.0, -s * 0.45, -s * 0.35, -s * 0.22, -s * 0.62);
          c.quadraticCurveTo(-s * 0.18, -s * 0.25, 0, -s * 1.08);
          c.closePath();
          c.fill();
        } else if (petId === 'earth_dragon') {
          c.beginPath();
          c.moveTo(s * 0.1, -s * 1.0);
          c.bezierCurveTo(s * 0.95, -s * 0.62, s * 0.9, s * 0.45, -s * 0.12, s * 0.92);
          c.bezierCurveTo(-s * 0.92, s * 0.42, -s * 0.85, -s * 0.62, s * 0.1, -s * 1.0);
          c.closePath();
          c.fill();
          c.strokeStyle = 'rgba(6, 40, 18, 0.72)';
          c.lineWidth = Math.max(1, r * 0.08);
          c.beginPath();
          c.moveTo(0, -s * 0.55);
          c.quadraticCurveTo(s * 0.06, s * 0.18, -s * 0.08, s * 0.75);
          c.stroke();
        } else if (petId === 'lightning_dragon') {
          c.beginPath();
          c.moveTo(s * 0.22, -s * 1.05);
          c.lineTo(-s * 0.58, s * 0.08);
          c.lineTo(s * 0.04, s * 0.08);
          c.lineTo(-s * 0.28, s * 1.05);
          c.lineTo(s * 0.62, -s * 0.14);
          c.lineTo(0.0, -s * 0.14);
          c.closePath();
          c.fill();
        } else {
          // Air triple breeze swirl
          c.lineWidth = Math.max(1.3, r * 0.13);
          c.beginPath();
          c.moveTo(-s * 0.78, -s * 0.25);
          c.lineTo(s * 0.35, -s * 0.25);
          c.arc(s * 0.35, -s * 0.54, s * 0.29, Math.PI * 0.5, -Math.PI * 0.7, true);
          c.stroke();
          c.beginPath();
          c.moveTo(-s * 0.85, s * 0.12);
          c.lineTo(s * 0.62, s * 0.12);
          c.arc(s * 0.62, s * 0.36, s * 0.24, -Math.PI * 0.5, Math.PI * 0.65, false);
          c.stroke();
          c.beginPath();
          c.moveTo(-s * 0.55, s * 0.52);
          c.lineTo(s * 0.16, s * 0.52);
          c.stroke();
        }
        c.restore();
      }

      const HUD_ELEM_PAL = {
        water_dragon:     { deep: '#063B9A', mid: '#1796FF', bright: '#80EBFF', crest: '#F2FDFF', glow: '#55D4FF', emptyTint: 'rgba(24, 128, 240, 0.28)', glyph: '#9CEBFF' },
        earth_dragon:     { deep: '#06451E', mid: '#169E46', bright: '#6CFF8A', crest: '#E6FFEC', glow: '#3EE66B', emptyTint: 'rgba(28, 168, 78, 0.28)',  glyph: '#92FFAC' },
        fire_dragon:      { deep: '#7A0D18', mid: '#EE322E', bright: '#FFA83E', crest: '#FFF4CE', glow: '#FF6A3A', emptyTint: 'rgba(232, 62, 42, 0.28)',  glyph: '#FFC275' },
        lightning_dragon: { deep: '#7E5600', mid: '#F5C116', bright: '#FFF57A', crest: '#FFFFF0', glow: '#FFE84D', emptyTint: 'rgba(236, 190, 28, 0.28)', glyph: '#FFF082' },
        air_dragon:       { deep: '#49637E', mid: '#BBD7F0', bright: '#F4FAFF', crest: '#FFFFFF', glow: '#E2F2FF', emptyTint: 'rgba(188, 218, 245, 0.24)', glyph: '#F4FAFF' }
      };

      function drawSmoothElementFill(petId) {
        if (!render._hudElemFill) render._hudElemFill = {};
        const rec = getDragonRecord(petId);
        const isUnlocked = Boolean(state.unlockedPets && state.unlockedPets[petId]);
        const isMax = isUnlocked && rec.level >= 50;
        const nextE = isMax ? 1 : (EXP_TO_NEXT[rec.level] || 1);
        const targetFill = !isUnlocked ? 0 : (isMax ? 1 : Math.min(1, Math.max(0, rec.exp / nextE)));
        const prevFill = Number.isFinite(render._hudElemFill[petId]) ? render._hudElemFill[petId] : targetFill;
        const smooth = targetFill <= 0
          ? (prevFill < 0.005 ? 0 : prevFill * 0.8)
          : (Math.abs(targetFill - prevFill) < 0.002 ? targetFill : (prevFill + (targetFill - prevFill) * 0.14));
        render._hudElemFill[petId] = smooth;
        return { smooth, isUnlocked, isMax, rec };
      }

      // Reversible toggle: set false to restore the original dark hero portrait background & disc
      const HERO_BLEND_WITHOUT_BG = false;
      const _heroCutoutCache = new Map();

      function getHeroCutoutCanvas(heroImg) {
        if (!HERO_BLEND_WITHOUT_BG || !heroImg || !heroImg.complete || !(heroImg.naturalWidth > 0)) {
          return heroImg;
        }
        const key = `${heroImg.currentSrc || heroImg.src || ''}|${heroImg.naturalWidth}x${heroImg.naturalHeight}`;
        const cached = _heroCutoutCache.get(key);
        if (cached) return cached;
        try {
          const w = heroImg.naturalWidth;
          const h = heroImg.naturalHeight;
          const off = document.createElement('canvas');
          off.width = w;
          off.height = h;
          const octx = off.getContext('2d', { willReadFrequently: true });
          octx.drawImage(heroImg, 0, 0, w, h);
          const imgData = octx.getImageData(0, 0, w, h);
          const d = imgData.data;

          // Sample average dark corner color from all 4 corners
          const samplePx = (sx, sy) => {
            const idx = (sy * w + sx) * 4;
            return [d[idx], d[idx + 1], d[idx + 2]];
          };
          const corners = [samplePx(2, 2), samplePx(w - 3, 2), samplePx(2, h - 3), samplePx(w - 3, h - 3)];
          const bgR = (corners[0][0] + corners[1][0] + corners[2][0] + corners[3][0]) / 4;
          const bgG = (corners[0][1] + corners[1][1] + corners[2][1] + corners[3][1]) / 4;
          const bgB = (corners[0][2] + corners[1][2] + corners[2][2] + corners[3][2]) / 4;

          const total = w * h;
          const visited = new Uint8Array(total);
          const isBg = new Uint8Array(total);
          const stack = new Int32Array(total);
          let sp = 0;

          const distFromBg = (p) => {
            const i = p * 4;
            const dr = d[i] - bgR;
            const dg = d[i + 1] - bgG;
            const db = d[i + 2] - bgB;
            return Math.sqrt(dr * dr + dg * dg + db * db);
          };
          const luma = (p) => {
            const i = p * 4;
            return d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
          };
          const pushIfBg = (x, y) => {
            if (x < 0 || y < 0 || x >= w || y >= h) return;
            const p = y * w + x;
            if (visited[p]) return;
            visited[p] = 1;
            const dist = distFromBg(p);
            const lm = luma(p);
            // Allow outer dark sky and tiny faint backdrop glow while stopping firmly at outlines/hair/armor
            if (dist < 42 && lm < 56) {
              isBg[p] = 1;
              stack[sp++] = p;
            }
          };

          for (let x = 0; x < w; x++) {
            pushIfBg(x, 0);
            pushIfBg(x, h - 1);
          }
          for (let y = 0; y < h; y++) {
            pushIfBg(0, y);
            pushIfBg(w - 1, y);
          }

          while (sp > 0) {
            const p = stack[--sp];
            const x = p % w;
            const y = (p - x) / w;
            pushIfBg(x + 1, y);
            pushIfBg(x - 1, y);
            pushIfBg(x, y + 1);
            pushIfBg(x, y - 1);
          }

          // Clear connected background pixels and softly feather 1px edge against background
          for (let y = 0; y < h; y++) {
            const row = y * w;
            for (let x = 0; x < w; x++) {
              const p = row + x;
              const i = p * 4;
              if (isBg[p]) {
                d[i + 3] = 0;
              } else if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
                const touchesBg = isBg[p - 1] || isBg[p + 1] || isBg[p - w] || isBg[p + w];
                if (touchesBg) {
                  const dist = distFromBg(p);
                  if (dist < 62) {
                    const alphaFactor = Math.max(0.28, Math.min(1, (dist - 28) / 34));
                    d[i + 3] = Math.round(d[i + 3] * alphaFactor);
                  }
                }
              }
            }
          }

          // Remove tiny isolated dim background stars floating outside the silhouette
          for (let y = 1; y < h - 1; y++) {
            const row = y * w;
            for (let x = 1; x < w - 1; x++) {
              const p = row + x;
              if (!isBg[p]) {
                const bgNeighbors = isBg[p - 1] + isBg[p + 1] + isBg[p - w] + isBg[p + w];
                if (bgNeighbors >= 3 && distFromBg(p) < 120) {
                  d[p * 4 + 3] = 0;
                }
              }
            }
          }

          octx.putImageData(imgData, 0, 0);
          _heroCutoutCache.set(key, off);
          return off;
        } catch (_) {
          return heroImg;
        }
      }

      function drawHeroInsideClip(heroImg, heroId, useEmptyImg, themePet, swapShoulderDragon, lastStage, cx, cy, pSize, breathY, flash, vigInner, vigOuter, pYOff = 0.45, pXOff = 0.50, isCircularRing = false) {
        if (!heroImg || !heroImg.complete || !(heroImg.naturalWidth > 0)) return;
        const px = cx - pSize * pXOff;
        const py = cy - pSize * pYOff + breathY;
        const drawSrc = HERO_BLEND_WITHOUT_BG ? getHeroCutoutCanvas(heroImg) : heroImg;
        ctx.drawImage(drawSrc, px, py, pSize, pSize);

        const palKey = themePet ? themePet.id : (heroId === 'ban' ? 'lightning_dragon' : 'water_dragon');
        const eggPal = CRYSTAL_EGG_PALS[palKey] || CRYSTAL_EGG_PALS.water_dragon;
        const tintedEgg = getTintedCrystalEgg(palKey, eggPal);
        const activeCosDraw = (typeof getActiveHeroCostume === 'function') ? getActiveHeroCostume(heroId) : null;
        const isCosDrawReady = Boolean(activeCosDraw && !activeCosDraw.isDefault && heroEggImages[activeCosDraw.handsFgKey] && heroEggImages[activeCosDraw.handsFgKey].complete && heroEggImages[activeCosDraw.handsFgKey].naturalWidth > 0);
        const handsFgKey = isCosDrawReady ? activeCosDraw.handsFgKey : heroId;
        const handsFg = (typeof heroHandsFgImgs !== 'undefined' && heroHandsFgImgs) ? heroHandsFgImgs[handsFgKey] : null;
        if (tintedEgg) {
          const isBan = heroId === 'ban';
          const eb = (isCosDrawReady && activeCosDraw.eggBox) ? activeCosDraw.eggBox : {
            ew: 136.8,
            eh: isBan ? 154.6 : 166.1,
            topY: isBan ? 287 : 283,
            handsX: 175,
            handsY: 270,
            handsW: 162,
            handsH: 175
          };
          // Exact pixel-matched egg box inside both palms (matched to 512x512 hero portraits & 192x240 crystal egg content margins)
          const ew = pSize * (eb.ew / 512);
          const eh = pSize * (eb.eh / 512);
          const ex = px + pSize * 0.5 - ew * 0.5;
          const ey = py + pSize * (eb.topY / 512) - eh * (16 / 240);
          // Subtle pulsing elemental aura around the crystal egg
          const pulse = 0.5 + 0.5 * Math.sin(state.time * 3.1);
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const haloG = ctx.createRadialGradient(ex + ew * 0.5, ey + eh * 0.5, ew * 0.12, ex + ew * 0.5, ey + eh * 0.5, ew * 0.78);
          haloG.addColorStop(0, eggPal[2]);
          haloG.addColorStop(0.55, eggPal[1]);
          haloG.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = 0.24 + pulse * 0.16 + flash * 0.34;
          ctx.fillStyle = haloG;
          ctx.beginPath();
          ctx.ellipse(ex + ew * 0.5, ey + eh * 0.5, ew * 0.68, eh * 0.60, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          ctx.drawImage(tintedEgg, ex, ey, ew, eh);
          if (flash > 0.02) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.globalAlpha = Math.min(0.65, flash * 0.55);
            ctx.drawImage(tintedEgg, ex, ey, ew, eh);
            ctx.restore();
          }
          // Restore hero's fingers / leather gloves naturally wrapping over the front of the egg
          if (handsFg && handsFg.complete && handsFg.naturalWidth > 0) {
            ctx.drawImage(handsFg, px + pSize * (eb.handsX / 512), py + pSize * (eb.handsY / 512), pSize * (eb.handsW / 512), pSize * (eb.handsH / 512));
          }
        } else if (themePet) {
          const eggCx = px + pSize * 0.50;
          const eggCy = py + pSize * (useEmptyImg ? 0.675 : 0.69);
          const eggRx = pSize * 0.094;
          const eggRy = pSize * 0.132;
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(eggCx, eggCy, eggRx, eggRy, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.globalCompositeOperation = 'color';
          ctx.fillStyle = themePet.ring;
          ctx.globalAlpha = 0.88;
          ctx.fillRect(eggCx - eggRx - 4, eggCy - eggRy - 4, eggRx * 2 + 8, eggRy * 2 + 8);
          ctx.globalCompositeOperation = 'screen';
          const egG = ctx.createRadialGradient(eggCx - eggRx * 0.25, eggCy - eggRy * 0.2, 2, eggCx, eggCy, eggRy * 1.15);
          egG.addColorStop(0, '#FFFFFF');
          egG.addColorStop(0.38, themePet.ring);
          egG.addColorStop(1, themePet.shellBot);
          ctx.globalAlpha = 0.56;
          ctx.fillStyle = egG;
          ctx.fillRect(eggCx - eggRx - 4, eggCy - eggRy - 4, eggRx * 2 + 8, eggRy * 2 + 8);
          ctx.restore();
        }
        if (flash > 0.02) {
          ctx.fillStyle = `rgba(255, 250, 220, ${flash * 0.34})`;
          ctx.fillRect(px - 8, py - 8, pSize + 16, pSize + 16);
        }
        if (!HERO_BLEND_WITHOUT_BG) {
          const vig = ctx.createRadialGradient(cx, cy, vigInner, cx, cy, vigOuter);
          vig.addColorStop(0, 'rgba(0,0,0,0)');
          vig.addColorStop(1, 'rgba(5, 8, 20, 0.52)');
          ctx.fillStyle = vig;
          ctx.fillRect(cx - vigOuter - 4, cy - vigOuter - 4, (vigOuter + 4) * 2, (vigOuter + 4) * 2);
        }
        if (swapShoulderDragon && useEmptyImg) {
          const perchX = px + pSize * (isCircularRing ? (heroId === 'ban' ? 0.708 : 0.715) : (heroId === 'ban' ? 0.742 : 0.752));
          const perchY = py + pSize * (heroId === 'ban' ? 0.525 : 0.538);
          drawPerchedShoulderDragon(themePet, perchX, perchY, pSize, state.time, lastStage, isCircularRing ? 0.252 : 0.285);
        }
      }

      function drawHudCineBanner(cinePet, npY, t) {
        if (!cinePet) return;
        const cLabel = `${(t.dragonNames[cinePet.id] || cinePet.enName).toUpperCase()} · ${getFormName(state.dragonCine.stage || 0)}`;
        const npH = 16;
        const npW = Math.min(layout.w * 0.56, 186);
        const npX = (layout.w - npW) / 2;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(npX + 8, npY);
        ctx.lineTo(npX + npW - 8, npY);
        ctx.lineTo(npX + npW, npY + npH / 2);
        ctx.lineTo(npX + npW - 8, npY + npH);
        ctx.lineTo(npX + 8, npY + npH);
        ctx.lineTo(npX, npY + npH / 2);
        ctx.closePath();
        const npG = ctx.createLinearGradient(npX, npY, npX, npY + npH);
        npG.addColorStop(0, 'rgba(32, 38, 72, 0.96)');
        npG.addColorStop(1, 'rgba(10, 12, 26, 0.98)');
        ctx.fillStyle = npG;
        ctx.fill();
        ctx.strokeStyle = cinePet.ring;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.font = '900 9px "Cinzel", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFCE0';
        ctx.fillText(cLabel, layout.w / 2, npY + npH / 2 + 0.6, npW - 22);
        ctx.restore();
      }

      function drawHudExpPop(x, y, th, gainObj) {
        const gAlpha = Math.min(1, gainObj.timer / 0.35);
        const gLift = (1 - Math.min(1, gainObj.timer / 0.92)) * 10;
        ctx.save();
        ctx.globalAlpha = gAlpha;
        ctx.font = '900 9.5px "Cinzel", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = 'rgba(4, 6, 16, 0.95)';
        ctx.strokeText(`+${gainObj.amount}`, x, y - gLift);
        ctx.fillStyle = th.crest;
        ctx.fillText(`+${gainObj.amount}`, x, y - gLift);
        ctx.restore();
      }

      function traceUnifiedHeroClip(c, hr, cx, cy) {
        const rx = hr.holeRx + 2.0;
        const ry = hr.holeRy + 2.0;
        const shape = hr.clipShape || 'circle';
        c.beginPath();
        if (shape === 'arch') {
          const topR = Math.min(rx, ry * 0.88);
          c.moveTo(cx - rx, cy + ry);
          c.lineTo(cx - rx, cy - ry + topR);
          c.arc(cx, cy - ry + topR, rx, Math.PI, 0, false);
          c.lineTo(cx + rx, cy + ry);
          c.closePath();
        } else if (shape === 'shield') {
          c.moveTo(cx, cy - ry * 0.96);
          c.quadraticCurveTo(cx + rx * 0.62, cy - ry * 0.84, cx + rx, cy - ry * 0.72);
          c.bezierCurveTo(cx + rx * 1.02, cy + ry * 0.14, cx + rx * 0.86, cy + ry * 0.62, cx, cy + ry * 1.02);
          c.bezierCurveTo(cx - rx * 0.86, cy + ry * 0.62, cx - rx * 1.02, cy + ry * 0.14, cx - rx, cy - ry * 0.72);
          c.quadraticCurveTo(cx - rx * 0.62, cy - ry * 0.84, cx, cy - ry * 0.96);
          c.closePath();
        } else if (shape === 'octagon') {
          const k = 0.42;
          c.moveTo(cx - rx * k, cy - ry);
          c.lineTo(cx + rx * k, cy - ry);
          c.lineTo(cx + rx, cy - ry * k);
          c.lineTo(cx + rx, cy + ry * k);
          c.lineTo(cx + rx * k, cy + ry);
          c.lineTo(cx - rx * k, cy + ry);
          c.lineTo(cx - rx, cy + ry * k);
          c.lineTo(cx - rx, cy - ry * k);
          c.closePath();
        } else if (shape === 'kite') {
          c.moveTo(cx, cy - ry * 0.99);
          c.quadraticCurveTo(cx + rx * 0.56, cy - ry * 0.78, cx + rx * 0.98, cy - ry * 0.62);
          c.lineTo(cx + rx * 0.99, cy + ry * 0.16);
          c.bezierCurveTo(cx + rx * 0.94, cy + ry * 0.62, cx + rx * 0.45, cy + ry * 0.88, cx, cy + ry * 1.02);
          c.bezierCurveTo(cx - rx * 0.45, cy + ry * 0.88, cx - rx * 0.94, cy + ry * 0.62, cx - rx * 0.99, cy + ry * 0.16);
          c.lineTo(cx - rx * 0.98, cy - ry * 0.62);
          c.quadraticCurveTo(cx - rx * 0.56, cy - ry * 0.78, cx, cy - ry * 0.99);
          c.closePath();
        } else if (shape === 'hexagon') {
          c.moveTo(cx, cy - ry * 1.04);
          c.lineTo(cx + rx * 1.02, cy - ry * 0.52);
          c.lineTo(cx + rx * 1.02, cy + ry * 0.52);
          c.lineTo(cx, cy + ry * 1.04);
          c.lineTo(cx - rx * 1.02, cy + ry * 0.52);
          c.lineTo(cx - rx * 1.02, cy - ry * 0.52);
          c.closePath();
        } else if (shape === 'diamond') {
          c.moveTo(cx, cy - ry * 1.02);
          c.lineTo(cx + rx * 1.02, cy);
          c.lineTo(cx, cy + ry * 1.02);
          c.lineTo(cx - rx * 1.02, cy);
          c.closePath();
        } else if (shape === 'roundrect') {
          const rad = Math.min(rx, ry) * 0.24;
          c.roundRect(cx - rx, cy - ry, rx * 2, ry * 2, rad);
        } else {
          c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        }
      }

      function traceDiamondPath(c, x, y, r) {
        c.beginPath();
        c.moveTo(x, y - r);
        c.lineTo(x + r * 0.86, y);
        c.lineTo(x, y + r);
        c.lineTo(x - r * 0.86, y);
        c.closePath();
      }

      // Reusable tiny offscreen buffer for subtle luxury diagonal gold specular gleam
      function getFrameSheenCanvas(frameImg, fw, fh, time) {
        const cycle = (time * 0.18) % 1;
        if (cycle > 0.28) return null; // calm rest between subtle luxury sweeps
        const p = cycle / 0.28;
        if (!render._frameSheenCv) {
          render._frameSheenCv = document.createElement('canvas');
        }
        const cv = render._frameSheenCv;
        const w = Math.max(16, Math.round(fw));
        const h = Math.max(16, Math.round(fh));
        if (cv.width !== w || cv.height !== h) {
          cv.width = w;
          cv.height = h;
        }
        const sc = cv.getContext('2d');
        if (!sc) return null;
        sc.clearRect(0, 0, w, h);
        sc.globalCompositeOperation = 'source-over';
        sc.drawImage(frameImg, 0, 0, w, h);
        sc.globalCompositeOperation = 'source-in';
        const sx = -w * 0.55 + p * (w * 2.1);
        const g = sc.createLinearGradient(sx - w * 0.18, 0, sx + w * 0.18, h);
        g.addColorStop(0, 'rgba(255, 246, 204, 0)');
        g.addColorStop(0.5, 'rgba(255, 250, 224, 0.52)');
        g.addColorStop(1, 'rgba(255, 246, 204, 0)');
        sc.fillStyle = g;
        sc.fillRect(0, 0, w, h);
        sc.globalCompositeOperation = 'source-over';
        return cv;
      }

      // Cohesive sculpted champagne-gold & deep midnight-sapphire 5-chamber crystal vial bar
      function drawRelicElementBar(hr, cx, eggTargetY, wobbleX, time) {
        const rb = hr.relicBar;
        const elems = hr.elems || [];
        if (!rb || elems.length === 0) return [];
        const bx = rb.x + wobbleX;
        const by = rb.y;
        const bw = rb.w;
        const bh = rb.h;
        const outerR = Math.min(7, bh * 0.34);
        const popQueue = [];

        // 1. Sculpted gold outer chamfered bezel with soft drop shadow
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
        ctx.shadowBlur = 9;
        ctx.shadowOffsetY = 2.5;
        const goldOuter = ctx.createLinearGradient(bx, by, bx, by + bh);
        goldOuter.addColorStop(0.00, '#FFF3BE');
        goldOuter.addColorStop(0.24, '#E8BE58');
        goldOuter.addColorStop(0.55, '#B27716');
        goldOuter.addColorStop(0.84, '#E5B952');
        goldOuter.addColorStop(1.00, '#6E4508');
        ctx.fillStyle = goldOuter;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, outerR);
        ctx.fill();
        ctx.restore();

        // Crisp dark-bronze outer rim outline
        ctx.save();
        ctx.strokeStyle = 'rgba(34, 19, 3, 0.92)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, outerR);
        ctx.stroke();

        // Delicate left & right gold diamond end-cap finials matching the sculpted portrait frames
        const finR = Math.min(5.2, bh * 0.25);
        [bx - 0.5, bx + bw + 0.5].forEach((fxCap) => {
          const fyCap = by + bh * 0.5;
          traceDiamondPath(ctx, fxCap, fyCap, finR);
          const fg = ctx.createLinearGradient(fxCap, fyCap - finR, fxCap, fyCap + finR);
          fg.addColorStop(0, '#FFF5C8');
          fg.addColorStop(0.5, '#D9A034');
          fg.addColorStop(1, '#784A09');
          ctx.fillStyle = fg;
          ctx.fill();
          ctx.strokeStyle = '#3B2305';
          ctx.lineWidth = 0.85;
          ctx.stroke();
          // Tiny sapphire rivet center
          ctx.fillStyle = '#1D5CD6';
          ctx.beginPath();
          ctx.arc(fxCap, fyCap, finR * 0.34, 0, Math.PI * 2);
          ctx.fill();
        });

        // Subtle inner recessed midnight-sapphire enamel trough
        const troughPad = 2.0;
        ctx.fillStyle = '#060E26';
        ctx.beginPath();
        ctx.roundRect(bx + troughPad, by + troughPad, bw - troughPad * 2, bh - troughPad * 2, Math.max(3, outerR - 2));
        ctx.fill();

        // Subtle top-rim specular gold catchlight
        ctx.strokeStyle = 'rgba(255, 251, 224, 0.55)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(bx + outerR, by + 0.9);
        ctx.lineTo(bx + bw - outerR, by + 0.9);
        ctx.stroke();
        ctx.restore();

        // 2. Five recessed liquid-crystal element chambers
        elems.forEach((el, idx) => {
          const petId = el.petId;
          const th = HUD_ELEM_PAL[petId] || HUD_ELEM_PAL.fire_dragon;
          const { smooth, isUnlocked, isMax } = drawSmoothElementFill(petId);
          const bf = isUnlocked && state.dragonBarFlash && state.dragonBarFlash[petId] ? state.dragonBarFlash[petId] : 0;
          const cxCell = el.cellX + wobbleX;
          const cyCell = el.cellY;
          const cwCell = el.cellW;
          const chCell = el.cellH;
          const ex = el.x + wobbleX;
          const ey = el.y;
          const cellR = Math.min(3.5, chCell * 0.24);
          const gainObj = isUnlocked && state.dragonBarGain && state.dragonBarGain[petId];
          if (gainObj && gainObj.timer > 0) popQueue.push({ x: ex, y: by - 6, th, gainObj });

          // Energy ribbon arcing gently upward to the hero's crystal egg when charging or Lv.50 MAX
          if (isUnlocked && (isMax || bf > 0.08)) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = th.bright;
            ctx.shadowColor = th.glow;
            ctx.shadowBlur = 6;
            ctx.globalAlpha = Math.min(0.75, bf * 0.72 + (isMax ? 0.18 + 0.1 * Math.sin(time * 3.5 + idx) : 0));
            ctx.lineWidth = isMax ? 1.2 : 1.8;
            ctx.beginPath();
            ctx.moveTo(ex, by);
            ctx.quadraticCurveTo((ex + cx) * 0.5 + Math.sin(time * 2.5 + idx) * 5, (by + eggTargetY) * 0.5, cx, eggTargetY);
            ctx.stroke();
            ctx.restore();
          }

          // Chamber background glass well
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cxCell, cyCell, cwCell, chCell, cellR);
          const wellG = ctx.createLinearGradient(cxCell, cyCell, cxCell, cyCell + chCell);
          wellG.addColorStop(0, '#050B1E');
          wellG.addColorStop(1, '#0E1C42');
          ctx.fillStyle = wellG;
          ctx.fill();
          ctx.clip();

          // Soft colored interior glass tint
          ctx.fillStyle = isUnlocked ? th.emptyTint : 'rgba(130, 158, 204, 0.10)';
          ctx.fillRect(cxCell, cyCell, cwCell, chCell);

          // Smooth vertical liquid-crystal fill rising bottom-to-top inside the glass vial
          if (smooth > 0.01) {
            const fillH = Math.max(2, chCell * smooth);
            const topY = cyCell + chCell - fillH;
            const liqG = ctx.createLinearGradient(cxCell, cyCell + chCell, cxCell, topY);
            liqG.addColorStop(0.0, th.deep);
            liqG.addColorStop(0.55, th.mid);
            liqG.addColorStop(1.0, th.bright);
            ctx.fillStyle = liqG;
            ctx.fillRect(cxCell, topY, cwCell, fillH + 1);

            // Luminous meniscus edge line right along the top liquid surface
            if (smooth < 0.985) {
              ctx.fillStyle = th.crest;
              ctx.globalAlpha = 0.85;
              ctx.fillRect(cxCell, topY, cwCell, 1.3);
              ctx.globalAlpha = 1;
            }
          }

          // Brief EXP gain flash inside chamber
          if (bf > 0.02) {
            ctx.fillStyle = `${th.crest}${Math.round(bf * 175).toString(16).padStart(2, '0')}`;
            ctx.fillRect(cxCell, cyCell, cwCell, chCell);
          }

          // Crisp centered elemental glyph
          if (isUnlocked) {
            const glyphCol = smooth > 0.42 ? '#FFFFFF' : th.glyph;
            const glyphAlpha = smooth > 0.42 ? 0.98 : 0.78;
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
            ctx.shadowBlur = 2.5;
            drawOrbElementGlyph(ctx, petId, ex, ey, Math.min(cwCell, chCell) * 0.72, glyphCol, glyphAlpha);
            ctx.restore();
          } else {
            // Clean subtle muted dot for locked dragons
            ctx.fillStyle = 'rgba(182, 204, 240, 0.38)';
            ctx.beginPath();
            ctx.arc(ex, ey, 2.0, 0, Math.PI * 2);
            ctx.fill();
          }

          // Top curved specular glass glare sheen across upper chamber
          const glassG = ctx.createLinearGradient(cxCell, cyCell, cxCell, cyCell + chCell * 0.46);
          glassG.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
          glassG.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = glassG;
          ctx.fillRect(cxCell + 0.5, cyCell + 0.5, cwCell - 1, chCell * 0.46);
          ctx.restore();

          // Subtle recessed chamber rim highlight (warm gold when charged/MAX)
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cxCell, cyCell, cwCell, chCell, cellR);
          ctx.strokeStyle = isUnlocked && (isMax || bf > 0.06)
            ? '#FFF4BA'
            : isUnlocked
              ? 'rgba(232, 192, 102, 0.42)'
              : 'rgba(140, 168, 214, 0.2)';
          ctx.lineWidth = isUnlocked && (isMax || bf > 0.06) ? 1.15 : 0.75;
          ctx.stroke();
          ctx.restore();

          // Thin vertical sculpted gold divider between chambers
          if (idx < elems.length - 1) {
            const dx = cxCell + cwCell + rb.divGap * 0.5;
            ctx.fillStyle = 'rgba(232, 190, 96, 0.65)';
            ctx.fillRect(dx - 0.5, cyCell + 1.5, 1, chCell - 3);
          }
        });

        return popQueue;
      }

      function drawElementalRingArcs(hr, fx, fy, fw, fh, cx, cy, time) {
        const popQueue = [];
        const elems = hr.elems || [];
        const arcsImg = (typeof hudElementalArcsImg !== 'undefined') ? hudElementalArcsImg : null;
        const arcsReady = Boolean(arcsImg && arcsImg.complete && arcsImg.naturalWidth > 0);
        const traceAnnularArc = (aDeg0, aDeg1, rInPx, rOutPx) => {
          const r0 = aDeg0 * Math.PI / 180;
          const r1 = aDeg1 * Math.PI / 180;
          const acw = r1 < r0;
          ctx.beginPath();
          ctx.arc(cx, cy, rOutPx, r0, r1, acw);
          ctx.arc(cx, cy, rInPx, r1, r0, !acw);
          ctx.closePath();
        };

        elems.forEach((el, idx) => {
          const arc = el.arc;
          if (!arc) return;
          const petId = el.petId;
          const th = HUD_ELEM_PAL[petId] || HUD_ELEM_PAL.water_dragon;
          const { smooth, isUnlocked, isMax } = drawSmoothElementFill(petId);
          const fillFrac = !isUnlocked ? 0 : (smooth <= 0.002 ? 0 : (isMax ? 1 : Math.max(0.08, Math.min(1, smooth))));
          const bf = isUnlocked && state.dragonBarFlash && state.dragonBarFlash[petId] ? state.dragonBarFlash[petId] : 0;
          const gainObj = isUnlocked && state.dragonBarGain && state.dragonBarGain[petId];
          if (gainObj && gainObj.timer > 0) {
            popQueue.push({ x: el.x, y: el.y, th, gainObj });
          }

          const rInPx = arc.rIn * fw - 2;
          const rOutPx = arc.rOut * fw + 2;
          const rMidPx = (rInPx + rOutPx) * 0.5;

          // 1. Recessed smoked element-tinted empty crystal glass chamber (crisp even at 0% EXP!)
          ctx.save();
          traceAnnularArc(arc.aStart, arc.aEnd, rInPx, rOutPx);
          ctx.clip();
          const emptyG = ctx.createRadialGradient(cx, cy, rInPx, cx, cy, rOutPx);
          emptyG.addColorStop(0, '#090F22');
          emptyG.addColorStop(0.55, '#131D38');
          emptyG.addColorStop(1, '#080D1C');
          ctx.fillStyle = emptyG;
          ctx.fillRect(fx, fy, fw, fh);
          ctx.fillStyle = th.emptyTint;
          ctx.globalAlpha = 0.55;
          ctx.fillRect(fx, fy, fw, fh);
          // Soft curved glass highlight inside empty tube so glass thickness reads immediately
          ctx.strokeStyle = 'rgba(230, 246, 255, 0.22)';
          ctx.lineWidth = Math.max(1.5, fw * 0.012);
          const gR0 = arc.aStart * Math.PI / 180;
          const gR1 = arc.aEnd * Math.PI / 180;
          ctx.beginPath();
          ctx.arc(cx, cy, rInPx + (rOutPx - rInPx) * 0.72, gR0, gR1, gR1 < gR0);
          ctx.stroke();
          ctx.restore();

          // 2. Original pixel-faithful glowing elemental arc art clipped to live EXP fill fraction!
          if (fillFrac > 0) {
            const curEnd = arc.aStart + (arc.aEnd - arc.aStart) * fillFrac;
            ctx.save();
            traceAnnularArc(arc.aStart, curEnd, rInPx, rOutPx);
            ctx.clip();
            if (arcsReady) {
              ctx.drawImage(arcsImg, fx, fy, fw, fh);
            } else {
              const fbG = ctx.createRadialGradient(cx, cy, rInPx, cx, cy, rOutPx);
              fbG.addColorStop(0, th.deep);
              fbG.addColorStop(0.5, th.mid);
              fbG.addColorStop(1, th.bright);
              ctx.fillStyle = fbG;
              ctx.fillRect(fx, fy, fw, fh);
            }

            // Subtle living glow pulse inside charged glass tube
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.globalAlpha = (isMax ? 0.14 : 0.08) + 0.05 * Math.sin(time * (2.5 + idx * 0.4)) + bf * 0.42;
            ctx.fillStyle = isMax ? '#FFFFFF' : th.glow;
            ctx.fillRect(fx, fy, fw, fh);
            ctx.restore();

            // LV.50 MAX: card-style diagonal holographic foil sweep across the original vivid artwork!
            if (isMax) {
              const holoCycle = (time * 0.36 + idx * 0.13) % 1;
              const diagShift = -fw * 0.45 + holoCycle * (fw * 1.9);
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              const hFoil = ctx.createLinearGradient(fx + diagShift - 20, fy, fx + diagShift + 26, fy + fh);
              hFoil.addColorStop(0.0, 'rgba(255,255,255,0)');
              hFoil.addColorStop(0.28, 'rgba(130,245,255,0.34)');
              hFoil.addColorStop(0.50, 'rgba(255,255,255,0.58)');
              hFoil.addColorStop(0.72, 'rgba(255,165,245,0.34)');
              hFoil.addColorStop(1.0, 'rgba(255,255,255,0)');
              ctx.fillStyle = hFoil;
              ctx.fillRect(fx, fy, fw, fh);
              ctx.restore();
            }

            // Impact flash pulse on EXP orb hit
            if (bf > 0.02) {
              ctx.fillStyle = th.crest;
              ctx.globalAlpha = bf * 0.55;
              ctx.fillRect(fx, fy, fw, fh);
            }
            ctx.restore();

            // 3. Crisp bright radial liquid meniscus edge right at the live fill front
            if (fillFrac < 0.985) {
              const mRad = curEnd * Math.PI / 180;
              const x1 = cx + Math.cos(mRad) * (rInPx + 1.5);
              const y1 = cy + Math.sin(mRad) * (rInPx + 1.5);
              const x2 = cx + Math.cos(mRad) * (rOutPx - 1.5);
              const y2 = cy + Math.sin(mRad) * (rOutPx - 1.5);
              ctx.save();
              ctx.strokeStyle = th.crest;
              ctx.shadowColor = th.glow;
              ctx.shadowBlur = 5;
              ctx.lineWidth = 2.0;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
              ctx.shadowBlur = 0;
              ctx.strokeStyle = '#FFFFFF';
              ctx.lineWidth = 0.9;
              ctx.stroke();
              ctx.restore();
            }
          }

          // Subtle active radial glint dot at chamber center on orb impact
          if (bf > 0.15) {
            const cRad = arc.midDeg * Math.PI / 180;
            ctx.save();
            ctx.globalAlpha = bf * 0.5;
            ctx.fillStyle = th.crest;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(cRad) * rMidPx, cy + Math.sin(cRad) * rMidPx, 4 + bf * 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });

        return popQueue;
      }

      function drawUnifiedHeroFrame(hr, heroImg, heroId, useEmptyImg, themePet, cinePet, eggTintColor, swapShoulderDragon, lastStage, time, flash, t) {
        const launchShake = (state.dragonCine && state.dragonCine.t / state.dragonCine.dur < 0.18) ? Math.sin(time * 58) * 3.0 : 0;
        const wobbleX = launchShake || (state.hatchAnim ? Math.sin(state.hatchAnim.t * 40) * (2.0 + (state.hatchAnim.t / state.hatchAnim.dur) * 3.2) : 0);
        const breathY = Math.sin(time * 2.1) * 1.3;
        const fx = hr.fx + wobbleX;
        const fy = hr.fy;
        const fw = hr.fw;
        const fh = hr.fh;
        const cx = hr.holeCx + wobbleX;
        const cy = hr.holeCy;
        const holeR = Math.min(hr.holeRx, hr.holeRy);
        const auraColor = themePet ? themePet.ring : eggTintColor;
        const isRingArcs = hr.elemLayout === 'ringArcs';

        // 1. Soft cohesive midnight-sapphire + active elemental volumetric aura behind frame
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const hR = Math.max(fw, fh) * 0.66;
        const auraG = ctx.createRadialGradient(cx, cy, holeR * 0.4, cx, cy, hR);
        auraG.addColorStop(0, themePet ? themePet.aura : 'rgba(90, 152, 255, 0.28)');
        auraG.addColorStop(0.55, 'rgba(42, 82, 185, 0.14)');
        auraG.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.globalAlpha = 0.48 + 0.12 * Math.sin(time * 2.2) + flash * 0.26;
        ctx.fillStyle = auraG;
        ctx.beginPath();
        ctx.arc(cx, cy, hR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Intro spotlight tour contrast: grey out whichever control is NOT currently spotlighted
        const isTourHero = state.introPhase === 'TOUR_HERO';
        const isTourBars = state.introPhase === 'TOUR_BARS';

        // 2. Crisp custom-shaped portrait clip seated tightly behind the sculpted gold inner lip
        ctx.save();
        if (isTourBars) {
          if (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) {
            ctx.globalAlpha = 0.36;
          } else {
            try { ctx.filter = 'grayscale(1) brightness(0.42)'; } catch (_) {}
          }
        }
        traceUnifiedHeroClip(ctx, hr, cx, cy);
        if (!HERO_BLEND_WITHOUT_BG) {
          ctx.fillStyle = '#081028';
          ctx.fill();
        }
        ctx.clip();
        const pSize = Math.max(hr.holeRx, hr.holeRy) * (hr.pScale || 2.24);
        const pXOff = isRingArcs ? 0.504 : 0.50;
        drawHeroInsideClip(
          heroImg, heroId, useEmptyImg, themePet, swapShoulderDragon, lastStage,
          cx, cy, pSize, breathY, flash,
          holeR * 0.62, Math.max(hr.holeRx, hr.holeRy) + 3,
          hr.pYOff || 0.46, pXOff, isRingArcs
        );
        if (isTourBars) {
          ctx.fillStyle = 'rgba(20, 24, 34, 0.56)';
          ctx.fillRect(cx - pSize, cy - pSize, pSize * 2, pSize * 2);
        }
        ctx.restore();

        // Subtle animated glowing edge inside inner lip reacting to active element / flash
        ctx.save();
        traceUnifiedHeroClip(ctx, hr, cx, cy);
        ctx.strokeStyle = isTourHero ? '#FFE478' : auraColor;
        ctx.shadowColor = isTourHero ? '#FFE478' : auraColor;
        ctx.shadowBlur = isTourHero ? (10 + Math.sin(time * 6) * 5) : (4 + flash * 8);
        ctx.globalAlpha = isTourHero ? 0.96 : (0.28 + 0.1 * Math.sin(time * 2.6) + flash * 0.28);
        ctx.lineWidth = isTourHero ? 3.0 : 1.25;
        ctx.stroke();
        ctx.restore();

        // 3A. For the 5-Element circular ring, draw the 5 live curved glass EXP chambers BEHIND the metal ring!
        let popQueue = [];
        if (isRingArcs) {
          ctx.save();
          if (isTourHero) {
            if (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) {
              ctx.globalAlpha = 0.34;
            } else {
              try { ctx.filter = 'grayscale(1) brightness(0.38)'; } catch (_) {}
            }
          }
          popQueue = drawElementalRingArcs(hr, fx, fy, fw, fh, cx, cy, time);
          ctx.restore();
        }

        // 3B. Sculpted 3D gold-and-sapphire frame WebP — 100% CLEAN & UNOBSTRUCTED
        const frameImg = (typeof hudFrameImgs !== 'undefined' && hudFrameImgs) ? hudFrameImgs[hr.mode] : null;
        if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
          ctx.shadowBlur = 13;
          ctx.shadowOffsetY = 3.5;
          ctx.drawImage(frameImg, fx, fy, fw, fh);
          ctx.restore();

          // Subtle diagonal luxury specular glint (gentle so gold shadows & navy enamel stay crisp)
          if (!isRingArcs) {
            const sheen = getFrameSheenCanvas(frameImg, fw, fh, time);
            if (sheen) {
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              ctx.globalAlpha = 0.16;
              ctx.drawImage(sheen, fx, fy, fw, fh);
              ctx.restore();
            }
          }
        }

        // 4. For legacy relic-bar frames, draw the horizontal 5-chamber crystal EXP bar beneath the frame
        if (!isRingArcs) {
          const eggTargetY = cy + holeR * 0.42;
          ctx.save();
          if (isTourHero) {
            if (typeof IS_MOBILE_PERF !== 'undefined' && IS_MOBILE_PERF) {
              ctx.globalAlpha = 0.34;
            } else {
              try { ctx.filter = 'grayscale(1) brightness(0.38)'; } catch (_) {}
            }
          }
          popQueue = drawRelicElementBar(hr, cx, eggTargetY, wobbleX, time);
          ctx.restore();
        }
        // Pulsing spotlight ring around element bars during TOUR_BARS
        if (isTourBars) {
          const pulseB = 0.5 + 0.5 * Math.sin(time * 6);
          ctx.save();
          ctx.strokeStyle = '#FFE478';
          ctx.shadowColor = '#FFD24D';
          ctx.shadowBlur = 10 + pulseB * 8;
          ctx.lineWidth = 2.6;
          if (isRingArcs) {
            const barOuterR = fw * 0.43;
            ctx.beginPath();
            ctx.arc(cx, cy, barOuterR, 0, Math.PI * 2);
            ctx.stroke();
          } else if (hr.relicBar) {
            roundRectPath(ctx, hr.relicBar.x - 4, hr.relicBar.y - 4, hr.relicBar.w + 8, hr.relicBar.h + 8, 9);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 5. Notification badge on upper-right corner when any dragon levels up / unlocks
        if (state.hasNewPet) {
          const pulse = 0.72 + Math.sin(time * 6) * 0.28;
          const dotX = isRingArcs ? (fx + fw * 0.80) : (fx + fw - 8);
          const dotY = isRingArcs ? (fy + fh * 0.16) : (fy + 10);
          ctx.save();
          ctx.fillStyle = '#FF5252';
          ctx.shadowColor = '#FF5252';
          ctx.shadowBlur = 7 * pulse;
          ctx.beginPath();
          ctx.arc(dotX, dotY, 4.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFF0D6';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();
        }

        popQueue.forEach((p) => drawHudExpPop(p.x, p.y, p.th, p.gainObj));
        drawHudCineBanner(cinePet, Math.round(Math.min(layout.boardY - 20, fy + fh - 4)), t);
      }

        // Integrated AAA 5-Element HUD modes (6 sculpted 3D gold-sapphire frames + unified crystal relic bar)
        if (layout.heroRing && layout.heroRing.enabled) {
          drawUnifiedHeroFrame(layout.heroRing, heroImg, heroId, useEmptyImg, themePet, cinePet, eggTintColor, swapShoulderDragon, lastStage, state.time, state.eggFlash, t);
          return;
        }

        // Draw selected Hero holding the unbroken glowing crystal egg seamlessly in the sanctuary
        if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
          const stageBodyH = Math.max(122, layout.stageH - layout.headerH);
          const portraitSize = Math.min(layout.w * 0.62, stageBodyH * 1.18);
          const launchShake = (state.dragonCine && state.dragonCine.t / state.dragonCine.dur < 0.18) ? Math.sin(state.time * 58) * 3.5 : 0;
          const wobbleX = launchShake || (state.hatchAnim ? Math.sin(state.hatchAnim.t * 40) * (2.5 + (state.hatchAnim.t / state.hatchAnim.dur) * 4) : 0);
          const breathY = Math.sin(state.time * 2.1) * 1.8;
          const px = cx - portraitSize / 2 + wobbleX;
          const py = cy - portraitSize * 0.5 + breathY - 6;

          ctx.save();
          // Soft arched medallion frame blended into sanctuary sky
          ctx.beginPath();
          ctx.ellipse(cx + wobbleX, cy - 2 + breathY, portraitSize * 0.44, portraitSize * 0.46, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(HERO_BLEND_WITHOUT_BG ? getHeroCutoutCanvas(heroImg) : heroImg, px, py, portraitSize, portraitSize);

          // Physically recolor the hero's held crystal egg to permanently stay the last summoned dragon's color!
          const eggCx = px + portraitSize * 0.50;
          const eggCy = py + portraitSize * (useEmptyImg ? 0.675 : 0.69);
          const eggRx = portraitSize * 0.094;
          const eggRy = portraitSize * 0.132;
          if (themePet) {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(eggCx, eggCy, eggRx, eggRy, 0, 0, Math.PI * 2);
            ctx.clip();
            ctx.globalCompositeOperation = 'color';
            ctx.fillStyle = themePet.ring;
            ctx.globalAlpha = 0.88;
            ctx.fillRect(eggCx - eggRx - 4, eggCy - eggRy - 4, eggRx * 2 + 8, eggRy * 2 + 8);
            ctx.globalCompositeOperation = 'screen';
            const egShell = ctx.createRadialGradient(eggCx - eggRx * 0.25, eggCy - eggRy * 0.2, 2, eggCx, eggCy, eggRy * 1.15);
            egShell.addColorStop(0, '#FFFFFF');
            egShell.addColorStop(0.38, themePet.ring);
            egShell.addColorStop(1, themePet.shellBot);
            ctx.globalAlpha = 0.56;
            ctx.fillStyle = egShell;
            ctx.fillRect(eggCx - eggRx - 4, eggCy - eggRy - 4, eggRx * 2 + 8, eggRy * 2 + 8);
            ctx.restore();
          }

          // Subtle flash & warm radiance inside the hero sanctuary during hatch/charge
          if (state.eggFlash > 0.02) {
            ctx.fillStyle = `rgba(255, 250, 220, ${state.eggFlash * 0.34})`;
            ctx.fillRect(px, py, portraitSize, portraitSize);
          }

          // Feathered edge vignette so portrait melts seamlessly into dragon-tinted background
          if (!HERO_BLEND_WITHOUT_BG) {
            const bgHex = themePet ? themePet.bgTop : '#12163A';
            const edge = ctx.createRadialGradient(cx + wobbleX, cy - 2 + breathY, portraitSize * 0.28, cx + wobbleX, cy - 2 + breathY, portraitSize * 0.47);
            edge.addColorStop(0, 'rgba(0,0,0,0)');
            edge.addColorStop(0.76, 'rgba(10, 12, 24, 0.24)');
            edge.addColorStop(1, bgHex);
            ctx.fillStyle = edge;
            ctx.fillRect(px, py, portraitSize, portraitSize);
          }
          ctx.restore();

          // Tinted glowing egg aura right over the unbroken crystal egg held in the hero's hands!
          const eggHandY = eggCy;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const egTint = ctx.createRadialGradient(eggCx, eggHandY, 2, eggCx, eggHandY, portraitSize * 0.22);
          egTint.addColorStop(0, themePet ? themePet.ring : 'rgba(180,245,255,0.4)');
          egTint.addColorStop(0.42, themePet ? themePet.aura : 'rgba(92,220,255,0.22)');
          egTint.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = cinePet ? 0.92 : (themePet ? 0.62 : 0.34);
          ctx.fillStyle = egTint;
          ctx.beginPath();
          ctx.ellipse(eggCx, eggHandY, portraitSize * 0.17, portraitSize * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Dynamic Elemental Aura Ring matching the last summoned / active dragon
          drawAvatarElementalAura(cx + wobbleX, cy - 2 + breathY, portraitSize * 0.445, portraitSize * 0.465, themePet, state.time, state.eggFlash, eggTintColor);

          // Dragon-tinted radial Egg Charge Ring hugging the outer rim of the hero medallion!
          const eggPctRing = Math.max(0, Math.min(1, state.eggDisplayCharge / state.eggMaxCharge));
          drawHeroEggChargeRing(
            cx + wobbleX,
            cy - 2 + breathY,
            portraitSize * 0.474,
            portraitSize * 0.494,
            eggPctRing,
            themePet,
            heroId,
            eggTintColor,
            state.time,
            state.eggFlash
          );

          // Draw exact painted dragon sprite cutout genuinely PERCHED on the hero's empty shoulder pauldron!
          if (swapShoulderDragon && useEmptyImg) {
            const perchX = px + portraitSize * (heroId === 'ban' ? 0.742 : 0.752);
            const perchY = py + portraitSize * (heroId === 'ban' ? 0.525 : 0.538);
            drawPerchedShoulderDragon(themePet, perchX, perchY, portraitSize, state.time, lastStage);
          }

          // Hatch crack fissures right over the hero's egg when hatching OR launching/returning a dragon!
          const cineU = state.dragonCine ? (state.dragonCine.t / state.dragonCine.dur) : -1;
          const showCrack = Boolean(state.hatchAnim) || (cineU >= 0 && (cineU < 0.22 || cineU > 0.78));
          if (showCrack) {
            const cu = state.hatchAnim
              ? state.hatchAnim.t / state.hatchAnim.dur
              : (cineU < 0.22 ? Math.min(1, cineU / 0.18) : Math.max(0, 1 - (cineU - 0.78) / 0.22));
            const crackLvl = cu > 0.55 ? 2 : cu > 0.15 ? 1 : 0;
            const eg = ctx.createRadialGradient(eggCx, eggHandY, 2, eggCx, eggHandY, 34 + cu * 28);
            eg.addColorStop(0, `rgba(255, 255, 240, ${0.42 + cu * 0.48})`);
            eg.addColorStop(0.5, themePet ? themePet.aura : 'rgba(92,240,200,0.45)');
            eg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = eg;
            ctx.beginPath();
            ctx.arc(eggCx, eggHandY, 34 + cu * 28, 0, Math.PI * 2);
            ctx.fill();
            if (crackLvl > 0) {
              ctx.save();
              ctx.strokeStyle = '#FFFFFF';
              ctx.shadowColor = eggTintColor;
              ctx.shadowBlur = 14;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.moveTo(eggCx, eggHandY - 15);
              ctx.lineTo(eggCx - 6, eggHandY - 4);
              ctx.lineTo(eggCx + 5, eggHandY + 4);
              ctx.lineTo(eggCx - 4, eggHandY + 15);
              if (crackLvl >= 2) {
                ctx.moveTo(eggCx - 6, eggHandY - 4);
                ctx.lineTo(eggCx - 19, eggHandY + 2);
                ctx.moveTo(eggCx + 5, eggHandY + 4);
                ctx.lineTo(eggCx + 19, eggHandY - 2);
              }
              ctx.stroke();
              ctx.restore();
            }
          }
        } else {
          // Fallback animated crystal egg before image finishes loading
          const breath = Math.sin(state.time * 2.4);
          drawEggShape(cx, cy + breath * 3.2, r * (1 + state.eggPulse * 0.12), Math.sin(state.time * 1.4) * 0.035, 0, state.eggFlash * 0.72);
        }

        // Large 5-Element Liquid-Filling Dragon Crest (Water, Earth, Fire, Lightning, Air)
        const dStrip = layout.dragonStrip || {
          x: layout.w - 148 - 5 - layout.safeRight,
          y: layout.headerH + 10,
          w: 148,
          h: 114
        };
        const crestX = dStrip.x;
        const crestY = dStrip.y;
        const crestW = dStrip.w;
        const crestH = dStrip.h;
        const CREST_LIQUID_THEME = {
          water_dragon:     { deep: '#0746A8', mid: '#1B9CFF', bright: '#7CE4FF', crest: '#F2FCFF', glow: '#55D0FF', glassTop: 'rgba(56, 166, 255, 0.24)', glassMid: 'rgba(20, 96, 204, 0.16)', glassBot: 'rgba(8, 42, 108, 0.22)', text: '#C4ECFF' },
          earth_dragon:     { deep: '#04381A', mid: '#147A3C', bright: '#46B868', crest: '#D8F5E0', glow: '#2B9E52', glassTop: 'rgba(38, 138, 72, 0.28)', glassMid: 'rgba(12, 82, 42, 0.20)', glassBot: 'rgba(4, 34, 16, 0.28)', text: '#B9E8C7' },
          fire_dragon:      { deep: '#6E0D1B', mid: '#F22E3C', bright: '#FF8E4D', crest: '#FFF4C8', glow: '#FF5E42', glassTop: 'rgba(255, 92, 74, 0.25)', glassMid: 'rgba(176, 28, 38, 0.16)', glassBot: 'rgba(72, 10, 18, 0.22)', text: '#FFD8D0' },
          lightning_dragon: { deep: '#7A5400', mid: '#F7C214', bright: '#FFF275', crest: '#FFFFF0', glow: '#FFEB45', glassTop: 'rgba(255, 226, 78, 0.25)', glassMid: 'rgba(188, 138, 12, 0.16)', glassBot: 'rgba(76, 54, 4, 0.22)', text: '#FFF4B8' },
          air_dragon:       { deep: '#3A5878', mid: '#A8CBEB', bright: '#EDF7FF', crest: '#FFFFFF', glow: '#E6F4FF', glassTop: 'rgba(200, 230, 255, 0.25)', glassMid: 'rgba(110, 152, 194, 0.16)', glassBot: 'rgba(42, 64, 92, 0.22)', text: '#EDF6FF' }
        };
        const CREST_ORDER = ['water_dragon', 'earth_dragon', 'fire_dragon', 'lightning_dragon', 'air_dragon'];
        if (dStrip.isEyeCrest) {
          // Circular 5-element Dragon Eye emblem with living purple iris pulse & occasional blink animation
          const eyeReady = Boolean(dragonEyeCrestImg && dragonEyeCrestImg.complete && dragonEyeCrestImg.naturalWidth > 0);
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 3;
          if (eyeReady) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(dragonEyeCrestImg, crestX, crestY, crestW, crestH);
          } else {
            ctx.fillStyle = 'rgba(20, 26, 52, 0.9)';
            ctx.beginPath();
            ctx.arc(crestX + crestW * 0.5, crestY + crestH * 0.5, crestW * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          // Compute organic blink factor (0 = wide open, 1 = fully shut) with occasional double-blink
          const tNow = state.time || 0;
          if (!render._eyeBlink) {
            render._eyeBlink = { nextAt: tNow + 2.6, startAt: -10, doubleLeft: 0 };
          }
          const eb = render._eyeBlink;
          if (tNow >= eb.nextAt) {
            eb.startAt = tNow;
            if (eb.doubleLeft > 0) {
              eb.doubleLeft -= 1;
              eb.nextAt = tNow + 0.36;
            } else {
              eb.doubleLeft = Math.random() < 0.22 ? 1 : 0;
              eb.nextAt = tNow + (eb.doubleLeft ? 0.36 : (3.6 + Math.random() * 3.4));
            }
          }
          let blinkAmt = 0;
          const bAge = tNow - eb.startAt;
          if (bAge >= 0 && bAge < 0.27) {
            if (bAge < 0.085) {
              const p = bAge / 0.085;
              blinkAmt = p * p;
            } else if (bAge < 0.13) {
              blinkAmt = 1;
            } else {
              const p = (bAge - 0.13) / 0.14;
              blinkAmt = 1 - (1 - Math.pow(1 - p, 2));
            }
          }

          // Almond-shaped purple dragon eye geometry aligned to trimmed 490x512 artwork
          const eyeCx = crestX + crestW * 0.495;
          const eyeCy = crestY + crestH * 0.482;
          const eyeRx = crestW * 0.148;
          const eyeRy = crestH * 0.102;
          const eyeTilt = -0.14;

          if (eyeReady) {
            ctx.save();
            ctx.translate(eyeCx, eyeCy);
            ctx.rotate(eyeTilt);
            // Clip strictly to the almond eye opening
            ctx.beginPath();
            ctx.moveTo(-eyeRx, 0);
            ctx.quadraticCurveTo(0, -eyeRy * 1.92, eyeRx, 0);
            ctx.quadraticCurveTo(0, eyeRy * 1.92, -eyeRx, 0);
            ctx.closePath();
            ctx.clip();

            // Subtle living amethyst iris glow when eye is open
            if (blinkAmt < 0.96) {
              const irisBreath = (0.14 + Math.sin(tNow * 2.4) * 0.06) * (1 - blinkAmt);
              ctx.globalCompositeOperation = 'screen';
              const pGlow = ctx.createRadialGradient(0, 0, eyeRx * 0.08, 0, 0, eyeRx * 0.95);
              pGlow.addColorStop(0, `rgba(225, 130, 255, ${irisBreath * 1.25})`);
              pGlow.addColorStop(0.55, `rgba(168, 52, 245, ${irisBreath * 0.7})`);
              pGlow.addColorStop(1, 'rgba(90, 12, 160, 0)');
              ctx.fillStyle = pGlow;
              ctx.fillRect(-eyeRx * 1.1, -eyeRy * 1.2, eyeRx * 2.2, eyeRy * 2.4);
              ctx.globalCompositeOperation = 'source-over';
            }

            // Smooth dark scaly eyelids closing together from top and bottom during blink
            if (blinkAmt > 0.01) {
              const meetY = eyeRy * 0.06;
              const topEdgeY = -eyeRy * 1.15 + (eyeRy * 1.15 + meetY) * blinkAmt;
              const botEdgeY = eyeRy * 1.15 - (eyeRy * 1.15 - meetY) * blinkAmt;

              // Upper eyelid
              const uGrad = ctx.createLinearGradient(0, -eyeRy * 1.1, 0, topEdgeY);
              uGrad.addColorStop(0, '#141d18');
              uGrad.addColorStop(0.68, '#233028');
              uGrad.addColorStop(1, '#090c0b');
              ctx.fillStyle = uGrad;
              ctx.beginPath();
              ctx.moveTo(-eyeRx * 1.1, -eyeRy * 1.2);
              ctx.lineTo(eyeRx * 1.1, -eyeRy * 1.2);
              ctx.lineTo(eyeRx * 1.1, topEdgeY - eyeRy * 0.08);
              ctx.quadraticCurveTo(0, topEdgeY + eyeRy * 0.32 * (1 - blinkAmt * 0.45), -eyeRx * 1.1, topEdgeY - eyeRy * 0.08);
              ctx.closePath();
              ctx.fill();

              // Lower eyelid
              const lGrad = ctx.createLinearGradient(0, botEdgeY, 0, eyeRy * 1.1);
              lGrad.addColorStop(0, '#0a0e0c');
              lGrad.addColorStop(0.32, '#222d26');
              lGrad.addColorStop(1, '#121915');
              ctx.fillStyle = lGrad;
              ctx.beginPath();
              ctx.moveTo(-eyeRx * 1.1, eyeRy * 1.2);
              ctx.lineTo(eyeRx * 1.1, eyeRy * 1.2);
              ctx.lineTo(eyeRx * 1.1, botEdgeY + eyeRy * 0.06);
              ctx.quadraticCurveTo(0, botEdgeY - eyeRy * 0.16 * (1 - blinkAmt * 0.45), -eyeRx * 1.1, botEdgeY + eyeRy * 0.06);
              ctx.closePath();
              ctx.fill();

              // Warm metallic seam glint when eyelids meet
              if (blinkAmt > 0.72) {
                const seamAlpha = Math.min(1, (blinkAmt - 0.72) / 0.28) * 0.58;
                ctx.strokeStyle = `rgba(196, 162, 108, ${seamAlpha})`;
                ctx.lineWidth = Math.max(0.8, crestW * 0.011);
                ctx.beginPath();
                ctx.moveTo(-eyeRx * 0.88, meetY);
                ctx.quadraticCurveTo(0, meetY + eyeRy * 0.16, eyeRx * 0.88, meetY);
                ctx.stroke();
              }
            }
            ctx.restore();
          }

          // Subtle outer elemental EXP hit flash & floating +N popups on the matching circular segment
          CREST_ORDER.forEach((petId) => {
            const anchor = DRAGON_EYE_SEGMENT_ANCHORS[petId];
            if (!anchor) return;
            const isUnlocked = Boolean(state.unlockedPets && state.unlockedPets[petId]);
            const th = CREST_LIQUID_THEME[petId];
            const barFlash = isUnlocked && state.dragonBarFlash && state.dragonBarFlash[petId] ? state.dragonBarFlash[petId] : 0;
            if (barFlash > 0.02) {
              const fx = crestX + anchor.cu * crestW;
              const fy = crestY + anchor.cv * crestH;
              const fr = crestW * 0.18;
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, fr);
              fg.addColorStop(0, `${th.crest}${Math.round(barFlash * 200).toString(16).padStart(2, '0')}`);
              fg.addColorStop(0.55, `${th.glow}${Math.round(barFlash * 115).toString(16).padStart(2, '0')}`);
              fg.addColorStop(1, 'rgba(255,255,255,0)');
              ctx.fillStyle = fg;
              ctx.beginPath();
              ctx.arc(fx, fy, fr, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            const gainObj = isUnlocked && state.dragonBarGain && state.dragonBarGain[petId];
            if (gainObj && gainObj.timer > 0) {
              const gAlpha = Math.min(1, gainObj.timer / 0.35);
              const gLift = (1 - Math.min(1, gainObj.timer / 0.92)) * 9;
              const pxPop = crestX + anchor.cu * crestW;
              const pyPop = crestY + anchor.vMin * crestH - 4 - gLift;
              ctx.save();
              ctx.globalAlpha = gAlpha;
              ctx.font = '900 9.5px "Cinzel", Georgia, serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.lineWidth = 2.6;
              ctx.strokeStyle = 'rgba(4, 6, 16, 0.95)';
              const gLabel = `+${gainObj.amount}`;
              ctx.strokeText(gLabel, pxPop, pyPop);
              ctx.fillStyle = th.crest;
              ctx.fillText(gLabel, pxPop, pyPop);
              ctx.restore();
            }
          });

          // Red notification dot when any dragon levels up or is newly unlocked
          if (state.hasNewPet) {
            const pulse = 0.72 + Math.sin(tNow * 6) * 0.28;
            const dotX = crestX + crestW * 0.82;
            const dotY = crestY + crestH * 0.14;
            ctx.save();
            ctx.fillStyle = '#FF5252';
            ctx.shadowColor = '#FF5252';
            ctx.shadowBlur = 7 * pulse;
            ctx.beginPath();
            ctx.arc(dotX, dotY, 4.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFF0D6';
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.restore();
          }
        } else {
        if (!render._crestFill) render._crestFill = {};
        if (!render._crestAreaLUT) render._crestAreaLUT = {};
        const getCrestHeightFrac = (petId, ch, fillFrac) => {
          if (fillFrac <= 0) return 0;
          if (fillFrac >= 1) return 1;
          let lut = render._crestAreaLUT[petId];
          if (!lut) {
            const poly = ch.poly;
            const samples = 40;
            const vSpan = Math.max(0.001, ch.vMax - ch.vMin);
            const widths = new Array(samples);
            let total = 0;
            for (let s = 0; s < samples; s++) {
              const v = ch.vMax - ((s + 0.5) / samples) * vSpan;
              let minU = Infinity;
              let maxU = -Infinity;
              for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
                const u1 = poly[j][0], v1 = poly[j][1];
                const u2 = poly[i][0], v2 = poly[i][1];
                if ((v1 <= v && v2 > v) || (v2 <= v && v1 > v)) {
                  const uInt = u1 + ((v - v1) / (v2 - v1)) * (u2 - u1);
                  if (uInt < minU) minU = uInt;
                  if (uInt > maxU) maxU = uInt;
                }
              }
              const w = maxU > minU ? (maxU - minU) : 0;
              widths[s] = w;
              total += w;
            }
            lut = new Array(samples + 1);
            lut[0] = 0;
            let acc = 0;
            for (let s = 0; s < samples; s++) {
              acc += widths[s];
              lut[s + 1] = total > 0 ? (acc / total) : ((s + 1) / samples);
            }
            render._crestAreaLUT[petId] = lut;
          }
          const n = lut.length - 1;
          let hFrac = fillFrac;
          for (let s = 1; s <= n; s++) {
            if (lut[s] >= fillFrac) {
              const a0 = lut[s - 1];
              const a1 = lut[s];
              const tSeg = a1 > a0 ? (fillFrac - a0) / (a1 - a0) : 0;
              hFrac = (s - 1 + tSeg) / n;
              break;
            }
          }
          return Math.max(0.08, Math.min(1, hFrac));
        };
        const drawCrestPoly = (c, poly, ox, oy, ow, oh) => {
          c.beginPath();
          for (let k = 0; k < poly.length; k++) {
            const pxP = ox + poly[k][0] * ow;
            const pyP = oy + poly[k][1] * oh;
            if (k === 0) c.moveTo(pxP, pyP);
            else c.lineTo(pxP, pyP);
          }
          c.closePath();
        };

        // Offscreen cache for static Dragon Crest back-glass cavities AND front glass bevel/facets/frame/title
        // Keeps 100% pixel-identical AAA glass quality while eliminating heavy per-frame mobile WebView work!
        const hideCrestLabel = Boolean(dStrip.hideLabel);
        const dragonsLabel = (t && t.dragonsTitle) ? String(t.dragonsTitle).toUpperCase() : 'DRAGONS';
        const dTitleY = Number.isFinite(dStrip.labelY) ? dStrip.labelY : (crestY + crestH + 10);
        const cFrameReady = Boolean(dragonCrestFrameImg && dragonCrestFrameImg.complete && dragonCrestFrameImg.naturalWidth > 0);
        const cFontReady = (typeof document !== 'undefined' && document.fonts && document.fonts.status === 'loaded') ? 1 : 0;
        const cPadX = 16, cPadTop = 14, cPadBot = hideCrestLabel ? 14 : 28;
        const cDrawW = crestW + cPadX * 2;
        const cDrawH = crestH + cPadTop + cPadBot;
        const cDpr = layout.dpr || 1;
        const cLabelRelY = dTitleY - crestY;
        const cCacheKey = `${crestW}x${crestH}@${cDpr}|${hideCrestLabel ? 'NOLABEL' : dragonsLabel}|${Math.round(cLabelRelY)}|${cFrameReady ? 1 : 0}|${cFontReady}`;

        if (!render._crestLayerCache || render._crestLayerCache.key !== cCacheKey) {
          const backOff = document.createElement('canvas');
          backOff.width = Math.max(1, Math.ceil(cDrawW * cDpr));
          backOff.height = Math.max(1, Math.ceil(cDrawH * cDpr));
          const bc = backOff.getContext('2d');

          const frontOff = document.createElement('canvas');
          frontOff.width = Math.max(1, Math.ceil(cDrawW * cDpr));
          frontOff.height = Math.max(1, Math.ceil(cDrawH * cDpr));
          const fc = frontOff.getContext('2d');

          if (bc && fc) {
            bc.scale(cDpr, cDpr);
            fc.scale(cDpr, cDpr);

            // --- BACK CANVAS: Ambient drop shadow + all 5 smoked crystal empty cavities ---
            bc.save();
            bc.shadowColor = 'rgba(0, 0, 0, 0.55)';
            bc.shadowBlur = 12;
            bc.shadowOffsetY = 3;
            bc.fillStyle = 'rgba(6, 10, 22, 0.01)';
            bc.beginPath();
            bc.ellipse(cPadX + crestW * 0.5, cPadTop + crestH * 0.54, crestW * 0.44, crestH * 0.34, 0, 0, Math.PI * 2);
            bc.fill();
            bc.restore();

            // --- FRONT CANVAS: Glass walls, bevels, facets, reflection blades, golden lotus frame & title ---
            CREST_ORDER.forEach((petId, idx) => {
              const ch = DRAGON_CREST_CHAMBERS[petId];
              if (!ch) return;
              const th = CREST_LIQUID_THEME[petId];
              const yTop = cPadTop + ch.vMin * crestH;
              const yBot = cPadTop + ch.vMax * crestH;
              const chH = Math.max(1, yBot - yTop);
              const cX = cPadX + ch.cu * crestW;
              const tipX = cPadX + ch.poly[0][0] * crestW;
              const tipY = cPadTop + ch.poly[0][1] * crestH;
              const spanW = crestW * 0.22;

              // Back cavity
              bc.save();
              drawCrestPoly(bc, ch.poly, cPadX, cPadTop, crestW, crestH);
              bc.clip();
              const emptyG = bc.createLinearGradient(cX - spanW * 0.45, yTop, cX + spanW * 0.45, yBot);
              emptyG.addColorStop(0, '#22314E');
              emptyG.addColorStop(0.28, '#141E36');
              emptyG.addColorStop(0.68, '#0B1224');
              emptyG.addColorStop(1, '#060A16');
              bc.fillStyle = emptyG;
              bc.fillRect(cPadX, yTop - 4, crestW, chH + 8);
              const glassTintG = bc.createLinearGradient(cX - spanW * 0.35, yTop, cX + spanW * 0.4, yBot);
              glassTintG.addColorStop(0, th.glassTop);
              glassTintG.addColorStop(0.5, th.glassMid);
              glassTintG.addColorStop(1, th.glassBot);
              bc.fillStyle = glassTintG;
              bc.fillRect(cPadX, yTop - 4, crestW, chH + 8);
              bc.beginPath();
              bc.moveTo(tipX, tipY);
              bc.lineTo(cX, cPadTop + ch.cv * crestH);
              bc.lineTo(cX - spanW * 0.9, yBot + 4);
              bc.lineTo(cPadX, yTop - 4);
              bc.closePath();
              bc.fillStyle = 'rgba(215, 238, 255, 0.08)';
              bc.fill();
              bc.restore();

              // Front glass overlay (beveled rims, facets, diagonal specular blades, catchlight)
              fc.save();
              drawCrestPoly(fc, ch.poly, cPadX, cPadTop, crestW, crestH);
              fc.clip();

              drawCrestPoly(fc, ch.poly, cPadX, cPadTop, crestW, crestH);
              fc.strokeStyle = 'rgba(4, 8, 20, 0.78)';
              fc.lineWidth = 4.6;
              fc.stroke();
              drawCrestPoly(fc, ch.poly, cPadX, cPadTop, crestW, crestH);
              fc.strokeStyle = 'rgba(224, 244, 255, 0.42)';
              fc.lineWidth = 1.9;
              fc.stroke();

              fc.save();
              fc.globalCompositeOperation = 'screen';
              const p0 = ch.poly[0], p1 = ch.poly[1], pLast = ch.poly[ch.poly.length - 1];
              let pBot = ch.poly[Math.floor(ch.poly.length / 2)];
              let maxDistSq = -1;
              for (let k = 1; k < ch.poly.length; k++) {
                const dxV = ch.poly[k][0] - p0[0];
                const dyV = ch.poly[k][1] - p0[1];
                const dSq = dxV * dxV + dyV * dyV;
                if (dSq > maxDistSq) { maxDistSq = dSq; pBot = ch.poly[k]; }
              }
              const tipPx = cPadX + p0[0] * crestW;
              const tipPy = cPadTop + p0[1] * crestH;
              const botPx = cPadX + pBot[0] * crestW;
              const botPy = cPadTop + pBot[1] * crestH;
              const midPtX = tipPx + (botPx - tipPx) * 0.34;
              const midPtY = tipPy + (botPy - tipPy) * 0.34;

              fc.beginPath();
              fc.moveTo(tipPx, tipPy);
              fc.lineTo(cPadX + pLast[0] * crestW, cPadTop + pLast[1] * crestH);
              fc.lineTo(midPtX, midPtY);
              fc.closePath();
              const facetLG = fc.createLinearGradient(cPadX + pLast[0] * crestW, cPadTop + pLast[1] * crestH, midPtX, midPtY);
              facetLG.addColorStop(0, 'rgba(255, 255, 255, 0.48)');
              facetLG.addColorStop(0.55, 'rgba(215, 242, 255, 0.18)');
              facetLG.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
              fc.fillStyle = facetLG;
              fc.fill();

              fc.beginPath();
              fc.moveTo(tipPx, tipPy);
              fc.lineTo(cPadX + p1[0] * crestW, cPadTop + p1[1] * crestH);
              fc.lineTo(midPtX, midPtY);
              fc.closePath();
              fc.fillStyle = 'rgba(220, 240, 255, 0.18)';
              fc.fill();

              fc.strokeStyle = 'rgba(255, 255, 255, 0.38)';
              fc.lineWidth = 0.9;
              fc.beginPath();
              fc.moveTo(tipPx, tipPy);
              fc.lineTo(midPtX, midPtY);
              fc.lineTo(botPx, botPy);
              fc.moveTo(cPadX + pLast[0] * crestW, cPadTop + pLast[1] * crestH);
              fc.lineTo(midPtX, midPtY);
              fc.lineTo(cPadX + p1[0] * crestW, cPadTop + p1[1] * crestH);
              fc.stroke();

              fc.save();
              fc.translate(cX, cPadTop + ch.cv * crestH);
              fc.rotate((idx - 2) * 0.28 - 0.18);
              const specBlade = fc.createLinearGradient(-spanW * 0.42, -chH * 0.4, -spanW * 0.18, chH * 0.4);
              specBlade.addColorStop(0, 'rgba(255, 255, 255, 0.68)');
              specBlade.addColorStop(0.45, 'rgba(230, 248, 255, 0.26)');
              specBlade.addColorStop(1, 'rgba(255, 255, 255, 0)');
              fc.fillStyle = specBlade;
              roundRectPath(fc, -spanW * 0.48, -chH * 0.44, Math.max(2.2, spanW * 0.20), chH * 0.82, 2);
              fc.fill();
              fc.fillStyle = 'rgba(255, 255, 255, 0.26)';
              roundRectPath(fc, spanW * 0.26, -chH * 0.30, Math.max(1.2, spanW * 0.08), chH * 0.50, 1.5);
              fc.fill();
              fc.restore();

              const gGlintX = tipPx + (midPtX - tipPx) * 0.52 - spanW * 0.12;
              const gGlintY = tipPy + (midPtY - tipPy) * 0.52;
              fc.fillStyle = 'rgba(255, 255, 255, 0.90)';
              fc.beginPath();
              fc.arc(gGlintX, gGlintY, Math.max(1.0, 1.45 * (crestH / 100)), 0, Math.PI * 2);
              fc.fill();
              fc.restore();

              fc.strokeStyle = 'rgba(255, 255, 255, 0.72)';
              fc.lineWidth = 1.1;
              fc.beginPath();
              fc.moveTo(cPadX + pLast[0] * crestW, cPadTop + pLast[1] * crestH);
              fc.lineTo(tipPx, tipPy);
              fc.lineTo(cPadX + p1[0] * crestW, cPadTop + p1[1] * crestH);
              fc.stroke();

              fc.restore();
            });

            // Royal golden lotus frame baked into front canvas
            if (cFrameReady) {
              fc.save();
              fc.imageSmoothingEnabled = true;
              fc.imageSmoothingQuality = 'high';
              fc.drawImage(dragonCrestFrameImg, cPadX, cPadTop, crestW, crestH);
              fc.restore();
            } else {
              CREST_ORDER.forEach((petId) => {
                const ch = DRAGON_CREST_CHAMBERS[petId];
                if (!ch) return;
                drawCrestPoly(fc, ch.poly, cPadX, cPadTop, crestW, crestH);
                fc.strokeStyle = 'rgba(248, 214, 118, 0.78)';
                fc.lineWidth = 1.4;
                fc.stroke();
              });
            }

            // Ornate localized title baked into front canvas (hidden when crest is in clean icon-only mode)
            if (!hideCrestLabel) {
              const dTitleCxC = cPadX + crestW * 0.5;
              const dTitleYC = cPadTop + cLabelRelY;
              const dFontSizeC = crestW >= 122 ? 10.5 : crestW >= 102 ? 9.5 : 8.5;
              fc.save();
              fc.font = `900 ${dFontSizeC}px "Cinzel", Georgia, serif`;
              fc.textAlign = 'center';
              fc.textBaseline = 'middle';
              fc.lineJoin = 'round';
              fc.lineWidth = 3.2;
              fc.strokeStyle = 'rgba(4, 6, 16, 0.94)';
              fc.strokeText(dragonsLabel, dTitleCxC, dTitleYC, crestW + 8);
              const dtGrad = fc.createLinearGradient(0, dTitleYC - dFontSizeC * 0.55, 0, dTitleYC + dFontSizeC * 0.55);
              dtGrad.addColorStop(0, '#FFFBE0');
              dtGrad.addColorStop(0.5, '#FFE074');
              dtGrad.addColorStop(1, '#C98916');
              fc.fillStyle = dtGrad;
              fc.shadowColor = 'rgba(255, 204, 72, 0.42)';
              fc.shadowBlur = 5;
              fc.fillText(dragonsLabel, dTitleCxC, dTitleYC, crestW + 8);
              const measuredW = Math.min(crestW + 4, fc.measureText(dragonsLabel).width);
              const sideOffset = measuredW * 0.5 + 6;
              if (crestW >= 96 && sideOffset + 3 < crestW * 0.56) {
                fc.shadowBlur = 0;
                fc.fillStyle = '#FFE074';
                [-1, 1].forEach((dir) => {
                  const dxD = dTitleCxC + dir * sideOffset;
                  fc.beginPath();
                  fc.moveTo(dxD, dTitleYC - 2.3);
                  fc.lineTo(dxD + 2.3, dTitleYC);
                  fc.lineTo(dxD, dTitleYC + 2.3);
                  fc.lineTo(dxD - 2.3, dTitleYC);
                  fc.closePath();
                  fc.fill();
                });
              }
              fc.restore();
            }
          }

          render._crestLayerCache = { key: cCacheKey, back: backOff, front: frontOff, drawW: cDrawW, drawH: cDrawH, padX: cPadX, padTop: cPadTop };
        }

        const cCache = render._crestLayerCache;
        // Single blit for ambient shadow + all 5 empty crystal cavities
        ctx.drawImage(cCache.back, crestX - cCache.padX, crestY - cCache.padTop, cCache.drawW, cCache.drawH);

        // Layer 2: Live animated sloshing elemental liquid (clipped only when liquid or flash is visible!)
        const flashPopQueue = [];
        CREST_ORDER.forEach((petId, idx) => {
          const ch = DRAGON_CREST_CHAMBERS[petId];
          if (!ch) return;
          const rec = getDragonRecord(petId);
          const isUnlocked = Boolean(state.unlockedPets && state.unlockedPets[petId]);
          const isMax = isUnlocked && rec.level >= 50;
          const displayExp = isUnlocked ? rec.exp : 0;
          const nextE = isMax ? 1 : (EXP_TO_NEXT[rec.level] || 1);
          const targetEp = !isUnlocked ? 0 : (isMax ? 1 : Math.min(1, Math.max(0, displayExp / nextE)));
          const targetHFrac = getCrestHeightFrac(petId, ch, targetEp);
          const prevHFrac = Number.isFinite(render._crestFill[petId]) ? render._crestFill[petId] : targetHFrac;
          const smoothH = targetHFrac <= 0
            ? (prevHFrac < 0.005 ? 0 : prevHFrac * 0.8)
            : (Math.abs(targetHFrac - prevHFrac) < 0.002 ? targetHFrac : (prevHFrac + (targetHFrac - prevHFrac) * 0.14));
          render._crestFill[petId] = smoothH;

          const th = CREST_LIQUID_THEME[petId];
          const barFlash = isUnlocked && state.dragonBarFlash && state.dragonBarFlash[petId] ? state.dragonBarFlash[petId] : 0;
          const gainObj = isUnlocked && state.dragonBarGain && state.dragonBarGain[petId];
          if (gainObj && gainObj.timer > 0) {
            flashPopQueue.push({ petId, ch, th, gainObj });
          }

          if (smoothH <= 0.008 && barFlash <= 0.02) return;

          ctx.save();
          drawCrestPoly(ctx, ch.poly, crestX, crestY, crestW, crestH);
          ctx.clip();

          const yTop = crestY + ch.vMin * crestH;
          const yBot = crestY + ch.vMax * crestH;
          const chH = Math.max(1, yBot - yTop);
          const cX = crestX + ch.cu * crestW;
          const spanW = crestW * 0.22;

          // === AAA CRYSTAL GLASS LAYER 2: Translucent Backlit Liquid + 3D Meniscus Pool ===
          if (smoothH > 0.008) {
            const sloshAmp = (isMax ? 1.55 : (1.25 + barFlash * 2.4)) * (crestH / 100);
            const baseLevelY = yBot - chH * smoothH;
            const wavePhase = state.time * (2.6 + idx * 0.35) + idx * 1.3;
            const xLeft = crestX;
            const xRight = crestX + crestW;
            const steps = 18;
            const liquidH = Math.max(4, yBot - baseLevelY);
            const poolRx = spanW * (0.62 + 0.25 * (1 - Math.abs(smoothH - 0.5) * 1.2));
            const poolRy = Math.max(2.0, Math.min(5.2, crestH * 0.044));

            // Back half of 3D elliptical liquid surface pool (gives real perspective looking into glass vial!)
            if (smoothH < 0.985) {
              ctx.save();
              ctx.beginPath();
              ctx.ellipse(cX, baseLevelY, poolRx * 1.15, poolRy, 0, 0, Math.PI * 2);
              const poolG = ctx.createRadialGradient(cX, baseLevelY, 0.5, cX, baseLevelY, poolRx * 1.15);
              poolG.addColorStop(0, th.crest);
              poolG.addColorStop(0.55, th.bright);
              poolG.addColorStop(1, th.mid);
              ctx.globalAlpha = 0.88;
              ctx.fillStyle = poolG;
              ctx.fill();
              ctx.restore();
            }

            // Build liquid body path with sinusoidal front meniscus wave
            ctx.beginPath();
            ctx.moveTo(xLeft, yBot + 4);
            for (let s = 0; s <= steps; s++) {
              const tW = s / steps;
              const wx = xLeft + tW * crestW;
              const wy = baseLevelY
                + Math.sin(wavePhase + tW * Math.PI * 5.2) * sloshAmp
                + Math.cos(wavePhase * 1.45 - tW * Math.PI * 3.1) * (sloshAmp * 0.42);
              ctx.lineTo(wx, wy);
            }
            ctx.lineTo(xRight, yBot + 4);
            ctx.closePath();

            // Rich translucent vertical liquid body gradient (bright glowing heart, deeper refractive base)
            const lg = ctx.createLinearGradient(cX, baseLevelY, cX, yBot);
            lg.addColorStop(0, th.bright);
            lg.addColorStop(0.24, th.mid);
            lg.addColorStop(0.72, th.deep);
            lg.addColorStop(1, th.mid);
            ctx.fillStyle = lg;
            ctx.fill();

            // Inner backlit glowing core + elemental particles clipped inside liquid
            ctx.save();
            ctx.clip();

            // Internal luminous backlight core (like light glowing through real potion liquid!)
            const coreG = ctx.createRadialGradient(cX, baseLevelY + liquidH * 0.46, 1, cX, baseLevelY + liquidH * 0.46, Math.max(spanW, liquidH) * 0.72);
            coreG.addColorStop(0, th.crest);
            coreG.addColorStop(0.28, `${th.bright}99`);
            coreG.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.globalAlpha = 0.65;
            ctx.fillStyle = coreG;
            ctx.fillRect(crestX, baseLevelY - 4, crestW, liquidH + 8);
            ctx.restore();

            // Subtle dark edge refraction hugging glass sides so liquid feels curved inside cylinder/crystal
            const sideRefrG = ctx.createLinearGradient(cX - spanW * 0.85, baseLevelY, cX + spanW * 0.85, baseLevelY);
            sideRefrG.addColorStop(0, 'rgba(0, 0, 0, 0.36)');
            sideRefrG.addColorStop(0.22, 'rgba(0, 0, 0, 0)');
            sideRefrG.addColorStop(0.78, 'rgba(0, 0, 0, 0)');
            sideRefrG.addColorStop(1, 'rgba(0, 0, 0, 0.36)');
            ctx.fillStyle = sideRefrG;
            ctx.fillRect(crestX, baseLevelY - 4, crestW, liquidH + 8);

            // Real elemental interior details
            if (petId === 'water_dragon' || petId === 'earth_dragon') {
              // Glossy rimmed translucent bubbles with crisp white specular dot
              for (let b = 0; b < 5; b++) {
                const bt = ((state.time * (0.34 + b * 0.08) + b * 0.27 + idx * 0.19) % 1);
                const bxP = cX + Math.sin(state.time * 1.8 + b * 2.1) * spanW * 0.38 + (b - 2) * (spanW * 0.13);
                const byP = yBot - bt * liquidH;
                const brP = Math.max(1.2, (1.55 + (b % 3) * 0.55) * (crestH / 100));
                ctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
                ctx.lineWidth = 0.65;
                ctx.beginPath();
                ctx.arc(bxP, byP, brP, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(bxP - brP * 0.34, byP - brP * 0.34, Math.max(0.45, brP * 0.32), 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (petId === 'fire_dragon') {
              // Swirling inner flame ribbon + rising embers
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              ctx.strokeStyle = 'rgba(255, 214, 94, 0.65)';
              ctx.lineWidth = 1.9 * (crestH / 100);
              ctx.beginPath();
              for (let s = 0; s <= 10; s++) {
                const ft = s / 10;
                const fyW = yBot - ft * liquidH;
                const fxW = cX + Math.sin(state.time * 5.2 + ft * 6.5) * (spanW * 0.24 * (1 - ft * 0.4));
                if (s === 0) ctx.moveTo(fxW, fyW);
                else ctx.lineTo(fxW, fyW);
              }
              ctx.stroke();
              ctx.restore();
              for (let f = 0; f < 5; f++) {
                const ft = ((state.time * (0.58 + f * 0.1) + f * 0.21) % 1);
                const fxP = cX + Math.sin(state.time * 4.1 + f * 2.6) * spanW * 0.32;
                const fyP = yBot - ft * liquidH;
                const frP = Math.max(0.9, (1.6 - ft * 0.7) * (crestH / 100));
                ctx.fillStyle = ft > 0.5 ? '#FFF8CC' : '#FFC454';
                ctx.beginPath();
                ctx.arc(fxP, fyP, frP, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (petId === 'lightning_dragon') {
              // Branched electric lightning arcs inside golden potion
              const boltFlick = Math.sin(state.time * 24 + idx) > -0.35;
              if (boltFlick) {
                ctx.save();
                ctx.shadowColor = '#FFFFFF';
                ctx.shadowBlur = 4;
                ctx.strokeStyle = 'rgba(255, 255, 240, 0.95)';
                ctx.lineWidth = 1.25;
                ctx.beginPath();
                ctx.moveTo(cX + Math.sin(state.time * 13) * 2.5, baseLevelY + 1);
                const mx1 = cX - 3.6 + Math.cos(state.time * 19) * 2.2;
                const my1 = baseLevelY + liquidH * 0.36;
                const mx2 = cX + 2.8 + Math.sin(state.time * 17) * 2.2;
                const my2 = baseLevelY + liquidH * 0.68;
                ctx.lineTo(mx1, my1);
                ctx.lineTo(mx2, my2);
                ctx.lineTo(cX - 1.2, yBot - 1);
                ctx.stroke();
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(mx1, my1);
                ctx.lineTo(mx1 - 4.2, my1 + liquidH * 0.2);
                ctx.moveTo(mx2, my2);
                ctx.lineTo(mx2 + 4.0, my2 + liquidH * 0.16);
                ctx.stroke();
                ctx.restore();
              }
            } else if (petId === 'air_dragon') {
              // Ethereal silver mist swirls + twinkling frost star glints
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
              ctx.lineWidth = 2.4 * (crestH / 100);
              ctx.beginPath();
              for (let s = 0; s <= 10; s++) {
                const at = s / 10;
                const ayW = yBot - at * liquidH;
                const axW = cX + Math.cos(state.time * 2.4 + at * 5.2) * spanW * 0.30;
                if (s === 0) ctx.moveTo(axW, ayW);
                else ctx.lineTo(axW, ayW);
              }
              ctx.stroke();
              ctx.restore();
              for (let a = 0; a < 5; a++) {
                const at = ((state.time * (0.3 + a * 0.06) + a * 0.31) % 1);
                const axP = cX + Math.cos(state.time * 1.9 + a * 1.8) * spanW * 0.38;
                const ayP = yBot - at * liquidH;
                const pulseA = 0.4 + 0.6 * Math.abs(Math.sin(state.time * 3.8 + a * 1.7));
                ctx.fillStyle = `rgba(255, 255, 255, ${pulseA.toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(axP, ayP, 1.3 * (crestH / 100), 0, Math.PI * 2);
                ctx.fill();
              }
            }

            // LV.50 MAX: subtle diagonal holographic card-foil sweep matching .album-card.stage-legend::before!
            if (isMax) {
              const holoCycle = (state.time * 0.38) % 1;
              const diagShift = -crestW * 0.45 + holoCycle * (crestW * 1.9);
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              const hFoil = ctx.createLinearGradient(
                crestX + diagShift - 24, yTop,
                crestX + diagShift + 30, yBot
              );
              hFoil.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
              hFoil.addColorStop(0.24, 'rgba(125, 247, 255, 0.36)');
              hFoil.addColorStop(0.46, 'rgba(255, 255, 255, 0.64)');
              hFoil.addColorStop(0.66, 'rgba(255, 160, 240, 0.38)');
              hFoil.addColorStop(0.84, 'rgba(255, 236, 130, 0.30)');
              hFoil.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
              ctx.fillStyle = hFoil;
              ctx.fillRect(crestX, yTop - 4, crestW, chH + 8);
              ctx.restore();

              const spPhase = state.time * 3.1 + idx * 1.6;
              const spAlpha = 0.28 + 0.72 * Math.pow(Math.abs(Math.sin(spPhase)), 2);
              const spX = cX + Math.sin(idx * 2.1 + 0.5) * (spanW * 0.24);
              const spY = yTop + chH * (0.28 + 0.32 * Math.abs(Math.cos(idx * 1.7)));
              const spR = (2.1 + spAlpha * 1.4) * (crestH / 100);
              ctx.save();
              ctx.globalAlpha = spAlpha;
              ctx.fillStyle = '#FFFFFF';
              ctx.shadowColor = '#8CF7FF';
              ctx.shadowBlur = 5;
              ctx.beginPath();
              ctx.moveTo(spX, spY - spR);
              ctx.lineTo(spX + spR * 0.32, spY - spR * 0.32);
              ctx.lineTo(spX + spR, spY);
              ctx.lineTo(spX + spR * 0.32, spY + spR * 0.32);
              ctx.lineTo(spX, spY + spR);
              ctx.lineTo(spX - spR * 0.32, spY + spR * 0.32);
              ctx.lineTo(spX - spR, spY);
              ctx.lineTo(spX - spR * 0.32, spY - spR * 0.32);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
            }
            ctx.restore();

            // Crisp bright front meniscus line right along the top of the liquid
            if (smoothH < 0.985) {
              ctx.beginPath();
              for (let s = 0; s <= steps; s++) {
                const tW = s / steps;
                const wx = xLeft + tW * crestW;
                const wy = baseLevelY
                  + Math.sin(wavePhase + tW * Math.PI * 5.2) * sloshAmp
                  + Math.cos(wavePhase * 1.45 - tW * Math.PI * 3.1) * (sloshAmp * 0.42);
                if (s === 0) ctx.moveTo(wx, wy);
                else ctx.lineTo(wx, wy);
              }
              ctx.strokeStyle = th.crest;
              ctx.lineWidth = 2.0;
              ctx.shadowColor = th.glow;
              ctx.shadowBlur = 5;
              ctx.stroke();
              ctx.shadowBlur = 0;
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }

          // Impact flash pulse when an EXP orb hits this chamber
          if (barFlash > 0.02) {
            ctx.fillStyle = `${th.crest}${Math.round(barFlash * 170).toString(16).padStart(2, '0')}`;
            ctx.fillRect(crestX, yTop - 4, crestW, chH + 8);
          }

          ctx.restore();
        });

        // Single blit for beveled glass walls, diamond facets, specular blades, golden lotus frame & localized title!
        ctx.drawImage(cCache.front, crestX - cCache.padX, crestY - cCache.padTop, cCache.drawW, cCache.drawH);

        // LV.50 MAX: subtle outer holographic foil sweep over the whole crest silhouette (card-style!)
        const anyMaxCrest = CREST_ORDER.some((id) => state.unlockedPets && state.unlockedPets[id] && getDragonRecord(id).level >= 50);
        if (anyMaxCrest) {
          const holoCycleFrame = (state.time * 0.34) % 1;
          const diagFrame = -crestW * 0.4 + holoCycleFrame * (crestW * 1.8);
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(crestX + crestW * 0.5, crestY + crestH * 0.48, crestW * 0.49, crestH * 0.46, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.globalCompositeOperation = 'screen';
          const fSheen = ctx.createLinearGradient(
            crestX + diagFrame - 18, crestY,
            crestX + diagFrame + 22, crestY + crestH
          );
          fSheen.addColorStop(0.0, 'rgba(255,255,255,0)');
          fSheen.addColorStop(0.32, 'rgba(130,244,255,0.22)');
          fSheen.addColorStop(0.50, 'rgba(255,255,255,0.34)');
          fSheen.addColorStop(0.68, 'rgba(220,150,255,0.20)');
          fSheen.addColorStop(1.0, 'rgba(255,255,255,0)');
          ctx.fillStyle = fSheen;
          ctx.fillRect(crestX, crestY, crestW, crestH);
          ctx.restore();
        }

        // Red notification dot (matching Quests button) when any dragon levels up or is newly unlocked
        if (state.hasNewPet) {
          const pulse = 0.72 + Math.sin(state.time * 6) * 0.28;
          const dotX = crestX + crestW * 0.84;
          const dotY = crestY + crestH * 0.16;
          ctx.save();
          ctx.fillStyle = '#FF5252';
          ctx.shadowColor = '#FF5252';
          ctx.shadowBlur = 7 * pulse;
          ctx.beginPath();
          ctx.arc(dotX, dotY, 4.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFF0D6';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();
        }

        // Floating +N EXP tick popping above the hit crystal chamber
        flashPopQueue.forEach(({ ch, th, gainObj }) => {
          const gAlpha = Math.min(1, gainObj.timer / 0.35);
          const gLift = (1 - Math.min(1, gainObj.timer / 0.92)) * 9;
          const pxPop = crestX + ch.cu * crestW;
          const pyPop = crestY + ch.vMin * crestH - 5 - gLift;
          ctx.save();
          ctx.globalAlpha = gAlpha;
          ctx.font = '900 9.5px "Cinzel", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 2.6;
          ctx.strokeStyle = 'rgba(4, 6, 16, 0.95)';
          const gLabel = `+${gainObj.amount}`;
          ctx.strokeText(gLabel, pxPop, pyPop);
          ctx.fillStyle = th.crest;
          ctx.fillText(gLabel, pxPop, pyPop);
          ctx.restore();
        });
        } // end lotus crest branch

        // Sculpted Hero Nameplate + integrated compact egg charge counter chip (no bulky rectangular bar!)
        const pct = Math.max(0, Math.min(1, state.eggDisplayCharge / state.eggMaxCharge));
        const nearFullEgg = pct >= 0.82;
        const counterText = `${Math.floor(state.eggCharge)}/${state.eggMaxCharge}`;
        const nameLabel = cinePet
          ? `${(t.dragonNames[cinePet.id] || cinePet.enName).toUpperCase()} · ${getFormName(state.dragonCine.stage || 0)}`
          : hero.name.toLocaleUpperCase('en-US');

        const npH = 16;
        const npW = Math.min(layout.w * 0.56, cinePet ? 186 : 122);
        const npX = (layout.w - npW) / 2;
        const npY = Math.round(layout.barY - 12);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(npX + 8, npY);
        ctx.lineTo(npX + npW - 8, npY);
        ctx.lineTo(npX + npW, npY + npH / 2);
        ctx.lineTo(npX + npW - 8, npY + npH);
        ctx.lineTo(npX + 8, npY + npH);
        ctx.lineTo(npX, npY + npH / 2);
        ctx.closePath();
        const npGrad = ctx.createLinearGradient(npX, npY, npX, npY + npH);
        npGrad.addColorStop(0, 'rgba(32, 38, 72, 0.96)');
        npGrad.addColorStop(1, 'rgba(10, 12, 26, 0.98)');
        ctx.fillStyle = npGrad;
        ctx.fill();
        ctx.strokeStyle = cinePet ? cinePet.ring : (themePet ? themePet.ring : 'rgba(238, 198, 102, 0.82)');
        ctx.lineWidth = 1.2;
        ctx.stroke();
        // Tiny side diamonds on nameplate wings
        ctx.fillStyle = cinePet ? cinePet.core : (themePet ? themePet.core : '#FFE68C');
        ctx.beginPath();
        ctx.arc(npX + 7, npY + npH / 2, 1.5, 0, Math.PI * 2);
        ctx.arc(npX + npW - 7, npY + npH / 2, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '900 9px "Cinzel", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const npTextGrad = ctx.createLinearGradient(0, npY + 2, 0, npY + npH - 2);
        npTextGrad.addColorStop(0, '#FFFCE0');
        npTextGrad.addColorStop(1, cinePet ? cinePet.ring : (themePet ? themePet.ring : '#F0C054'));
        ctx.fillStyle = npTextGrad;
        ctx.shadowColor = 'rgba(0,0,0,0.9)';
        ctx.shadowBlur = 3;
        ctx.fillText(nameLabel, layout.w / 2, npY + npH / 2 + 0.6, npW - 22);
        ctx.restore();

        // Enlarged dragon-tinted egg counter badge anchored cleanly above the 8x8 board (reclaiming the removed combo pip space)
        const npBottom = npY + npH;
        const maxAvailGap = Math.max(18, layout.boardY - npBottom);
        const chipH = Math.min(19, Math.max(15, maxAvailGap - 3));
        const isCompactChip = chipH < 17;
        const chipFont = `900 ${isCompactChip ? 9.5 : 11}px "Cinzel", Georgia, serif`;
        ctx.save();
        ctx.font = chipFont;
        const cTxtW = ctx.measureText(counterText).width;
        const iconPadLeft = isCompactChip ? 17 : 21;
        const chipW = Math.round(cTxtW + iconPadLeft + (isCompactChip ? 8 : 11));
        const chipX = Math.round((layout.w - chipW) / 2);
        const chipY = Math.min(
          Math.round(layout.boardY - chipH - 2),
          Math.max(npBottom + 1, Math.round(layout.boardY - chipH - 5))
        );
        const chipGrad = ctx.createLinearGradient(chipX, chipY, chipX, chipY + chipH);
        chipGrad.addColorStop(0, 'rgba(18, 25, 54, 0.96)');
        chipGrad.addColorStop(1, 'rgba(7, 11, 26, 0.98)');
        ctx.fillStyle = chipGrad;
        roundRectPath(ctx, chipX, chipY, chipW, chipH, chipH / 2);
        ctx.fill();
        ctx.strokeStyle = nearFullEgg ? '#FFF2A8' : eggTintColor;
        ctx.shadowColor = nearFullEgg ? 'rgba(255, 240, 150, 0.5)' : eggTintColor;
        ctx.shadowBlur = nearFullEgg ? 8 : 5;
        ctx.globalAlpha = nearFullEgg ? 0.98 : 0.88;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        // Glowing egg icon on left of chip matching last summoned dragon
        const eggScale = isCompactChip ? 0.92 : 1.15;
        const exI = chipX + (isCompactChip ? 9.5 : 11.5);
        const eyI = chipY + chipH * 0.5 + 0.2;
        ctx.fillStyle = themePet ? themePet.ring : eggTintColor;
        ctx.beginPath();
        ctx.moveTo(exI, eyI - 4.1 * eggScale);
        ctx.bezierCurveTo(
          exI + 3.0 * eggScale, eyI - 3.6 * eggScale,
          exI + 3.6 * eggScale, eyI + 0.6 * eggScale,
          exI + 3.0 * eggScale, eyI + 2.4 * eggScale
        );
        ctx.bezierCurveTo(
          exI + 2.2 * eggScale, eyI + 4.1 * eggScale,
          exI - 2.2 * eggScale, eyI + 4.1 * eggScale,
          exI - 3.0 * eggScale, eyI + 2.4 * eggScale
        );
        ctx.bezierCurveTo(
          exI - 3.6 * eggScale, eyI + 0.6 * eggScale,
          exI - 3.0 * eggScale, eyI - 3.6 * eggScale,
          exI, eyI - 4.1 * eggScale
        );
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.beginPath();
        ctx.ellipse(exI - 0.9 * eggScale, eyI - 1.1 * eggScale, 0.9 * eggScale, 1.6 * eggScale, 0.35, 0, Math.PI * 2);
        ctx.fill();

        // Crisp numeric egg charge readout
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(4, 6, 16, 0.85)';
        ctx.strokeText(counterText, chipX + iconPadLeft, chipY + chipH * 0.5 + 0.6);
        ctx.fillStyle = nearFullEgg ? '#FFF8C4' : '#FFFFFF';
        ctx.fillText(counterText, chipX + iconPadLeft, chipY + chipH * 0.5 + 0.6);
        ctx.restore();
      }

      function drawBoard() {
        const x = layout.boardX;
        const y = layout.boardY;
        const w = layout.boardW;
        const pad = layout.boardPad;
        const step = layout.cellSize + layout.cellGap;
        const cs = layout.cellSize;
        const elTheme = currentElementTheme || getCurrentElementTheme();
        const burst = state.auraBurst || 0;

        // Grounded deep shadow beneath board stone tray
        ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
        roundRectPath(ctx, x - 1, y + 7, w + 2, w + 2, 20);
        ctx.fill();

        // Outer elemental rim glow synced to currentElementTheme & line clears (softened 50%)
        ctx.save();
        if (!_IS_MOBILE_TOUCH) {
          ctx.shadowColor = state.bombMode ? '#FF6830' : elTheme.ring;
          ctx.shadowBlur = state.bombMode ? 7 : (5 + burst * 6);
        }
        ctx.strokeStyle = state.bombMode
          ? `rgba(255, 104, 48, ${(0.24 + burst * 0.22).toFixed(3)})`
          : elTheme.glow(0.15 + burst * 0.26);
        ctx.lineWidth = 2.2 + burst * 2.5;
        roundRectPath(ctx, x - 1.5, y - 1.5, w + 3, w + 3, 20);
        ctx.stroke();
        ctx.restore();

        // Recessed obsidian-slate tray body with subtle bevel
        const fg = ctx.createLinearGradient(x, y, x, y + w);
        fg.addColorStop(0, '#273164');
        fg.addColorStop(0.18, '#181F44');
        fg.addColorStop(0.84, '#10142F');
        fg.addColorStop(1, '#0B0E22');
        ctx.fillStyle = fg;
        roundRectPath(ctx, x, y, w, w, 18);
        ctx.fill();

        // Inner recessed basin shadow behind 8x8 sockets
        const innerPad = Math.max(3, pad - 3);
        ctx.fillStyle = 'rgba(4, 7, 18, 0.54)';
        roundRectPath(ctx, x + innerPad, y + innerPad, w - innerPad * 2, w - innerPad * 2, 13);
        ctx.fill();
        ctx.strokeStyle = elTheme.ringAlpha(0.08);
        ctx.lineWidth = 1;
        ctx.stroke();

        // Ornate elemental bezel synchronized to currentElementTheme (softened 50%)
        const borderGrad = ctx.createLinearGradient(x, y, x + w, y + w);
        if (state.bombMode) {
          borderGrad.addColorStop(0, '#FFD46B');
          borderGrad.addColorStop(0.5, '#FF6830');
          borderGrad.addColorStop(1, '#FFB84D');
        } else {
          borderGrad.addColorStop(0, elTheme.ringAlpha(0.46));
          borderGrad.addColorStop(0.32, elTheme.ringAlpha(0.54));
          borderGrad.addColorStop(0.68, elTheme.ringAlpha(0.46));
          borderGrad.addColorStop(1, elTheme.trimAlpha(0.44));
        }
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = state.bombMode ? 2.2 : 1.5;
        roundRectPath(ctx, x + 1, y + 1, w - 2, w - 2, 17);
        ctx.stroke();

        // Crisp top specular edge catchlight along tray rim
        ctx.strokeStyle = elTheme.trimAlpha(0.14);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 22, y + 2);
        ctx.lineTo(x + w - 22, y + 2);
        ctx.stroke();

        const drag = state.drag;
        const clearRows = drag && drag.valid ? drag.clearRows : [];
        const clearCols = drag && drag.valid ? drag.clearCols : [];
        let clearRowMask = 0;
        for (let i = 0; i < clearRows.length; i++) clearRowMask |= (1 << clearRows[i]);
        let clearColMask = 0;
        for (let i = 0; i < clearCols.length; i++) clearColMask |= (1 << clearCols[i]);
        const previewGemColor = drag && drag.valid ? GEMS[drag.piece.color].main : elTheme.ring;
        const previewLightColor = drag && drag.valid ? GEMS[drag.piece.color].light : elTheme.core;

        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            const cx = x + pad + c * step;
            const cy = y + pad + r * step;
            const rad = Math.max(4.5, cs * 0.19);
            const isGoldHint = Boolean((clearRowMask & (1 << r)) || (clearColMask & (1 << c)));

            // Sculpted recessed cell socket with inner top depth shadow + lower catchlight
            ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(6, 9, 25, 0.78)' : 'rgba(10, 14, 34, 0.78)';
            roundRectPath(ctx, cx, cy, cs, cs, rad);
            ctx.fill();
            ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
            roundRectPath(ctx, cx + 1, cy + 1, cs - 2, Math.max(4, cs * 0.22), Math.max(2, rad * 0.65));
            ctx.fill();
            ctx.strokeStyle = 'rgba(130, 160, 224, 0.12)';
            ctx.lineWidth = 0.9;
            roundRectPath(ctx, cx, cy, cs, cs, rad);
            ctx.stroke();

            if (isGoldHint) {
              const pulse = 0.58 + 0.36 * Math.sin(state.time * 11);
              ctx.fillStyle = elTheme.glow(0.26 * pulse);
              roundRectPath(ctx, cx, cy, cs, cs, rad);
              ctx.fill();
              ctx.strokeStyle = previewLightColor;
              ctx.globalAlpha = 0.78 * pulse;
              ctx.lineWidth = 1.6;
              ctx.stroke();
              ctx.globalAlpha = 1;
            }

            const val = state.grid[r][c];
            if (val !== -1) {
              const b = state.cellBounce[r][c];
              if (b > 0.01) {
                // Signature Block Blast elastic squash & stretch snap-lock bounce!
                const wave = Math.sin(b * Math.PI * 1.45) * b;
                const sx = 1 + wave * 0.11;
                const sy = 1 - wave * 0.07;
                ctx.save();
                ctx.translate(cx + cs / 2, cy + cs / 2);
                ctx.scale(sx, sy);
                drawGem(val, -cs / 2, -cs / 2, cs, 1);
                // Crisp brief landing lock sheen fading cleanly
                if (b > 0.58) {
                  const flashA = ((b - 0.58) / 0.42) * 0.42;
                  ctx.fillStyle = `rgba(255, 255, 255, ${flashA})`;
                  roundRectPath(ctx, -cs / 2, -cs / 2, cs, cs, rad);
                  ctx.fill();
                }
                ctx.restore();
              } else {
                drawGem(val, cx, cy, cs, 1);
              }
              if (isGoldHint) {
                const pulse = 0.48 + 0.42 * Math.sin(state.time * 12);
                ctx.fillStyle = `rgba(255, 244, 178, ${0.34 * pulse})`;
                roundRectPath(ctx, cx, cy, cs, cs, rad);
                ctx.fill();
              }
            }

            // Crystalline Frost Ice overlay for Adventure Levels (hp 2 = thick glacier, hp 1 = cracked frost)
            const fhp = state.gameMode === 'LEVEL' && state.frost[r] ? state.frost[r][c] : 0;
            if (fhp > 0) {
              ctx.save();
              ctx.fillStyle = fhp === 2 ? 'rgba(130, 224, 255, 0.38)' : 'rgba(182, 238, 255, 0.24)';
              roundRectPath(ctx, cx + 1, cy + 1, cs - 2, cs - 2, rad);
              ctx.fill();
              ctx.strokeStyle = fhp === 2 ? '#D9F8FF' : 'rgba(170, 235, 255, 0.85)';
              ctx.lineWidth = fhp === 2 ? 2.2 : 1.5;
              ctx.stroke();

              // Diagonal sheen & crack lines
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(cx + cs * 0.2, cy + cs * 0.78);
              ctx.lineTo(cx + cs * 0.75, cy + cs * 0.18);
              ctx.stroke();
              if (fhp === 1) {
                ctx.strokeStyle = 'rgba(12, 42, 74, 0.68)';
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.moveTo(cx + cs * 0.22, cy + cs * 0.28);
                ctx.lineTo(cx + cs * 0.52, cy + cs * 0.52);
                ctx.lineTo(cx + cs * 0.44, cy + cs * 0.8);
                ctx.moveTo(cx + cs * 0.52, cy + cs * 0.52);
                ctx.lineTo(cx + cs * 0.82, cy + cs * 0.62);
                ctx.stroke();
              }
              ctx.restore();
            }
          }
        }

        // Signature Block Blast cohesive row/col anticipated clear strip + moving highlight sweep
        if (clearRows.length > 0 || clearCols.length > 0) {
          const pulse = 0.58 + 0.42 * Math.sin(state.time * 10);
          const sweepU = (state.time * 1.65) % 1;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (const rr of clearRows) {
            const ry = y + pad + rr * step;
            const innerW = GRID_SIZE * step - layout.cellGap;
            const sweepX = x + pad + innerW * sweepU;
            const sg = ctx.createLinearGradient(sweepX - cs * 1.8, ry, sweepX + cs * 1.8, ry);
            sg.addColorStop(0, 'rgba(255, 255, 255, 0)');
            sg.addColorStop(0.5, 'rgba(255, 248, 200, 0.42)');
            sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = sg;
            roundRectPath(ctx, x + pad, ry, innerW, cs, Math.max(5, cs * 0.19));
            ctx.fill();
            ctx.strokeStyle = previewGemColor;
            ctx.globalAlpha = 0.62 * pulse;
            ctx.lineWidth = 2.2;
            roundRectPath(ctx, x + pad - 1, ry - 1, innerW + 2, cs + 2, Math.max(6, cs * 0.2));
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
          for (const cc of clearCols) {
            const rx = x + pad + cc * step;
            const innerH = GRID_SIZE * step - layout.cellGap;
            const sweepY = y + pad + innerH * sweepU;
            const sg = ctx.createLinearGradient(rx, sweepY - cs * 1.8, rx, sweepY + cs * 1.8);
            sg.addColorStop(0, 'rgba(255, 255, 255, 0)');
            sg.addColorStop(0.5, 'rgba(255, 248, 200, 0.42)');
            sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = sg;
            roundRectPath(ctx, rx, y + pad, cs, innerH, Math.max(5, cs * 0.19));
            ctx.fill();
            ctx.strokeStyle = previewGemColor;
            ctx.globalAlpha = 0.62 * pulse;
            ctx.lineWidth = 2.2;
            roundRectPath(ctx, rx - 1, y + pad - 1, cs + 2, innerH + 2, Math.max(6, cs * 0.2));
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
          ctx.restore();
        }

        // Smart idle hint / Onboarding target dashed golden outline + ghost piece
        if (state.hintMove && state.modal === 'NONE' && (state.introPhase === 'GUIDED' || !state.drag)) {
          const hm = state.hintMove;
          const hPiece = state.tray[hm.slotIndex];
          if (hPiece && !hPiece.used) {
            const isGuided = state.introPhase === 'GUIDED';
            const introMove = (isGuided && typeof getCurrentIntroMove === 'function') ? getCurrentIntroMove() : null;
            const ghostCells = (introMove && Array.isArray(introMove.cells)) ? introMove.cells : hPiece.cells;
            const pulse = 0.55 + 0.45 * Math.sin(state.time * 6.5);
            ctx.save();
            if (isGuided) {
              for (const [dr, dc] of ghostCells) {
                const rr = hm.r + dr;
                const cc = hm.c + dc;
                if (rr < 0 || rr >= GRID_SIZE || cc < 0 || cc >= GRID_SIZE) continue;
                const hx = x + pad + cc * step;
                const hy = y + pad + rr * step;
                drawGem(hPiece.color, hx, hy, cs, 0.28 + 0.14 * pulse);
              }
            }
            ctx.strokeStyle = isGuided ? `rgba(255, 232, 118, ${0.95 * (0.68 + 0.32 * pulse)})` : `rgba(255, 224, 96, ${0.88 * pulse})`;
            ctx.fillStyle = isGuided ? `rgba(255, 232, 118, ${0.20 * pulse})` : `rgba(255, 224, 96, ${0.14 * pulse})`;
            ctx.lineWidth = isGuided ? 2.8 : 2.2;
            ctx.setLineDash([5, 4]);
            for (const [dr, dc] of ghostCells) {
              const rr = hm.r + dr;
              const cc = hm.c + dc;
              if (rr < 0 || rr >= GRID_SIZE || cc < 0 || cc >= GRID_SIZE) continue;
              const hx = x + pad + cc * step;
              const hy = y + pad + rr * step;
              roundRectPath(ctx, hx + 1.5, hy + 1.5, cs - 3, cs - 3, Math.max(4.5, cs * 0.19));
              ctx.fill();
              ctx.stroke();
            }
            ctx.setLineDash([]);
            ctx.restore();
          }
        }

        // Fading elemental scorch / water sheen / plasma burn decals
        for (const sc of state.scorchedCells) {
          const cx = x + pad + sc.c * step;
          const cy = y + pad + sc.r * step;
          ctx.save();
          ctx.globalAlpha = Math.max(0, sc.alpha);
          ctx.fillStyle = sc.color;
          roundRectPath(ctx, cx, cy, cs, cs, Math.max(4.5, cs * 0.19));
          ctx.fill();
          ctx.restore();
        }

        // Bomb 3x3 Target Crosshair Preview
        if (state.bombMode && state.bombHover) {
          const hr = state.bombHover.r;
          const hc = state.bombHover.c;
          for (let r = hr - 1; r <= hr + 1; r++) {
            for (let c = hc - 1; c <= hc + 1; c++) {
              if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) continue;
              const cx = x + pad + c * step;
              const cy = y + pad + r * step;
              ctx.fillStyle = 'rgba(255, 92, 48, 0.32)';
              roundRectPath(ctx, cx, cy, cs, cs, cs * 0.2);
              ctx.fill();
              ctx.strokeStyle = '#FFAE42';
              ctx.lineWidth = 2;
              ctx.stroke();
            }
          }
        }

        // Crisp Block Blast snapped Ghost Preview synced to active element glow
        if (drag && drag.valid) {
          const piece = drag.piece;
          const willClearAny = clearRows.length > 0 || clearCols.length > 0;
          const frameColor = willClearAny ? elTheme.core : elTheme.ring;
          const pulse = 0.72 + 0.28 * Math.sin(state.time * 10);
          for (const [dr, dc] of piece.cells) {
            const gx = x + pad + (drag.snapC + dc) * step;
            const gy = y + pad + (drag.snapR + dr) * step;
            drawGem(piece.color, gx, gy, cs, willClearAny ? 0.48 : 0.40);
            ctx.save();
            if (!_IS_MOBILE_TOUCH) {
              ctx.shadowColor = elTheme.ring;
              ctx.shadowBlur = willClearAny ? 6 : 3.5;
            }
            ctx.strokeStyle = frameColor;
            ctx.globalAlpha = 0.48 * pulse;
            ctx.lineWidth = willClearAny ? 2.0 : 1.5;
            roundRectPath(ctx, gx + 1, gy + 1, cs - 2, cs - 2, Math.max(4.5, cs * 0.19));
            ctx.stroke();
            ctx.restore();
          }
        }

        // Dramatic board-lock warning rim during short pre-GAME_OVER pause
        if (state.gameOverDelay > 0 && state.modal === 'NONE') {
          const warnPulse = 0.5 + 0.5 * Math.sin(state.time * 18);
          const prog = 1 - Math.max(0, Math.min(1, state.gameOverDelay / 0.72));
          ctx.save();
          ctx.strokeStyle = `rgba(255, 78, 98, ${0.42 + prog * 0.35 + warnPulse * 0.18})`;
          ctx.lineWidth = 3.5;
          roundRectPath(ctx, x + 2, y + 2, w - 4, w - 4, Math.max(12, layout.boardPad * 1.4));
          ctx.stroke();
          ctx.fillStyle = `rgba(38, 6, 18, ${0.14 + prog * 0.18})`;
          ctx.fill();
          ctx.restore();
        }

        // Line-clear radial light beams expanding outward from placed piece
        for (const beam of state.beams) {
          const u = beam.t / beam.dur;
          const ease = 1 - Math.pow(1 - Math.min(1, u * 1.45), 3);
          const alpha = (1 - u) * 0.96;
          const bCol = beam.color || '#FFE888';
          const innerSpan = GRID_SIZE * step - layout.cellGap;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          if (beam.kind === 'row') {
            const by = y + pad + beam.index * step;
            const origX = x + pad + ((typeof beam.origin === 'number' ? beam.origin : 3.5) + 0.5) * step;
            const halfSpan = innerSpan * 0.58 * ease + cs * 0.5;
            const lx0 = Math.max(x + pad, origX - halfSpan);
            const lx1 = Math.min(x + pad + innerSpan, origX + halfSpan);
            const g = ctx.createLinearGradient(lx0, by, lx1, by);
            g.addColorStop(0, 'rgba(255,255,255,0)');
            g.addColorStop(0.28, bCol);
            g.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
            g.addColorStop(0.72, bCol);
            g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalAlpha = alpha;
            ctx.fillStyle = g;
            roundRectPath(ctx, lx0, by + cs * (0.14 * u), lx1 - lx0, cs * (1 - 0.28 * u), cs * 0.22);
            ctx.fill();
            // White razor core flash
            ctx.fillStyle = `rgba(255,255,255,${alpha * 0.85})`;
            ctx.fillRect(lx0, by + cs * 0.36, lx1 - lx0, cs * 0.28);
          } else {
            const bxCol = x + pad + beam.index * step;
            const origY = y + pad + ((typeof beam.origin === 'number' ? beam.origin : 3.5) + 0.5) * step;
            const halfSpan = innerSpan * 0.58 * ease + cs * 0.5;
            const ly0 = Math.max(y + pad, origY - halfSpan);
            const ly1 = Math.min(y + pad + innerSpan, origY + halfSpan);
            const g = ctx.createLinearGradient(bxCol, ly0, bxCol, ly1);
            g.addColorStop(0, 'rgba(255,255,255,0)');
            g.addColorStop(0.28, bCol);
            g.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
            g.addColorStop(0.72, bCol);
            g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.globalAlpha = alpha;
            ctx.fillStyle = g;
            roundRectPath(ctx, bxCol + cs * (0.14 * u), ly0, cs * (1 - 0.28 * u), ly1 - ly0, cs * 0.22);
            ctx.fill();
            ctx.fillStyle = `rgba(255,255,255,${alpha * 0.85})`;
            ctx.fillRect(bxCol + cs * 0.36, ly0, cs * 0.28, ly1 - ly0);
          }
          ctx.restore();
        }

        if (state.boardFlash > 0.01) {
          ctx.fillStyle = `rgba(255,246,204,${state.boardFlash * 0.20})`;
          roundRectPath(ctx, x, y, w, w, 18);
          ctx.fill();
        }

        // Subtle ornate antique-gold corner filigree brackets with tiny rivets (never overlap cells!)
        ctx.save();
        const cl = Math.max(14, Math.min(24, w * 0.056));
        const cr = 17;
        const corners = [
          { sx: 1, sy: 1, ox: x, oy: y },
          { sx: -1, sy: 1, ox: x + w, oy: y },
          { sx: 1, sy: -1, ox: x, oy: y + w },
          { sx: -1, sy: -1, ox: x + w, oy: y + w }
        ];
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const c of corners) {
          ctx.save();
          ctx.translate(c.ox, c.oy);
          ctx.scale(c.sx, c.sy);
          // Outer elemental L-bracket hugging rounded bezel (softened 50%)
          ctx.strokeStyle = state.bombMode ? '#FFCA68' : elTheme.ringAlpha(0.48);
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(1.5, cl + 8);
          ctx.lineTo(1.5, cr);
          ctx.arcTo(1.5, 1.5, cr, 1.5, cr);
          ctx.lineTo(cl + 8, 1.5);
          ctx.stroke();
          // Highlight diamond rivet synced to active element core
          ctx.fillStyle = state.bombMode ? '#FFF1B8' : elTheme.ringAlpha(0.56);
          ctx.beginPath();
          ctx.moveTo(6.5, 4.2);
          ctx.lineTo(8.8, 6.5);
          ctx.lineTo(6.5, 8.8);
          ctx.lineTo(4.2, 6.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      function drawArenaShieldIcon(ix, iy, s) {
        ctx.save();
        ctx.translate(ix, iy);
        // Radiant warm sunburst behind shield
        const halo = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 1.18);
        halo.addColorStop(0, 'rgba(255, 232, 138, 0.72)');
        halo.addColorStop(0.55, 'rgba(255, 194, 72, 0.22)');
        halo.addColorStop(1, 'rgba(255, 194, 72, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, s * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Heater shield body
        const sg = ctx.createLinearGradient(-s * 0.55, -s * 0.65, s * 0.55, s * 0.78);
        sg.addColorStop(0, '#FFF0B3');
        sg.addColorStop(0.32, '#E5AC3D');
        sg.addColorStop(0.75, '#A96B16');
        sg.addColorStop(1, '#5D3608');
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.68);
        ctx.lineTo(s * 0.62, -s * 0.44);
        ctx.quadraticCurveTo(s * 0.64, s * 0.24, 0, s * 0.76);
        ctx.quadraticCurveTo(-s * 0.64, s * 0.24, -s * 0.62, -s * 0.44);
        ctx.closePath();
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = '#FFF7CE';
        ctx.stroke();

        // Inner bevel shield ridge
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.5);
        ctx.lineTo(s * 0.44, -s * 0.32);
        ctx.quadraticCurveTo(s * 0.45, s * 0.16, 0, s * 0.56);
        ctx.quadraticCurveTo(-s * 0.45, s * 0.16, -s * 0.44, -s * 0.32);
        ctx.closePath();
        const ig = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.55);
        ig.addColorStop(0, '#D49A2E');
        ig.addColorStop(1, '#7D4E10');
        ctx.fillStyle = ig;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 240, 178, 0.45)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Crossed forged-steel broadswords
        const drawSword = (dir) => {
          ctx.save();
          ctx.scale(dir, 1);
          ctx.rotate(-0.68);
          // Steel blade
          const bg = ctx.createLinearGradient(-s * 0.12, -s * 0.9, s * 0.12, s * 0.1);
          bg.addColorStop(0, '#FFFFFF');
          bg.addColorStop(0.5, '#C8D8EE');
          bg.addColorStop(1, '#6C809F');
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.98);
          ctx.lineTo(s * 0.115, -s * 0.68);
          ctx.lineTo(s * 0.105, s * 0.36);
          ctx.lineTo(-s * 0.105, s * 0.36);
          ctx.lineTo(-s * 0.115, -s * 0.68);
          ctx.closePath();
          ctx.fillStyle = bg;
          ctx.fill();
          ctx.strokeStyle = '#33425E';
          ctx.lineWidth = 0.9;
          ctx.stroke();
          // Blade fuller highlight
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.82);
          ctx.lineTo(0, s * 0.28);
          ctx.stroke();
          // Gold crossguard
          ctx.fillStyle = '#F2C15A';
          ctx.strokeStyle = '#5E3808';
          ctx.lineWidth = 0.8;
          roundRectPath(ctx, -s * 0.24, s * 0.34, s * 0.48, s * 0.13, 2);
          ctx.fill();
          ctx.stroke();
          // Leather grip
          ctx.fillStyle = '#4B2814';
          ctx.fillRect(-s * 0.065, s * 0.47, s * 0.13, s * 0.28);
          // Gold pommel
          ctx.fillStyle = '#FFE078';
          ctx.beginPath();
          ctx.arc(0, s * 0.8, s * 0.09, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        };
        drawSword(-1);
        drawSword(1);
        ctx.restore();
      }

      function drawMarketChestIcon(ix, iy, s) {
        ctx.save();
        ctx.translate(ix, iy + s * 0.06);
        // Warm golden coin glow from inside open chest
        const glow = ctx.createRadialGradient(0, -s * 0.16, 1, 0, -s * 0.16, s * 0.95);
        glow.addColorStop(0, 'rgba(255, 232, 118, 0.72)');
        glow.addColorStop(0.55, 'rgba(255, 178, 42, 0.24)');
        glow.addColorStop(1, 'rgba(255, 178, 42, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, -s * 0.16, s * 0.95, 0, Math.PI * 2);
        ctx.fill();

        // Opened arched lid behind treasure
        const lidG = ctx.createLinearGradient(-s * 0.62, -s * 0.72, s * 0.55, -s * 0.18);
        lidG.addColorStop(0, '#A8622A');
        lidG.addColorStop(1, '#4C240E');
        ctx.beginPath();
        ctx.moveTo(-s * 0.62, -s * 0.14);
        ctx.lineTo(-s * 0.54, -s * 0.58);
        ctx.quadraticCurveTo(0, -s * 0.84, s * 0.54, -s * 0.58);
        ctx.lineTo(s * 0.62, -s * 0.14);
        ctx.closePath();
        ctx.fillStyle = lidG;
        ctx.fill();
        ctx.strokeStyle = '#F2C057';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Pile of glittering gold coins & gems inside chest
        const coinCoords = [[-0.36, -0.18], [-0.18, -0.26], [0, -0.3], [0.19, -0.25], [0.36, -0.16], [-0.26, -0.1], [0.12, -0.12], [-0.04, -0.14]];
        for (const [cx, cy] of coinCoords) {
          ctx.fillStyle = '#FFE36E';
          ctx.beginPath();
          ctx.arc(cx * s, cy * s, s * 0.14, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#C48112';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        // Ruby & sapphire gems
        ctx.fillStyle = '#4CE3FF';
        ctx.beginPath();
        ctx.moveTo(-s * 0.2, -s * 0.34); ctx.lineTo(-s * 0.08, -s * 0.22); ctx.lineTo(-s * 0.2, -s * 0.12); ctx.lineTo(-s * 0.32, -s * 0.22);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FF5288';
        ctx.beginPath();
        ctx.moveTo(s * 0.22, -s * 0.35); ctx.lineTo(s * 0.33, -s * 0.23); ctx.lineTo(s * 0.22, -s * 0.12); ctx.lineTo(s * 0.11, -s * 0.23);
        ctx.closePath(); ctx.fill();

        // Chest lower wooden body
        const bodyG = ctx.createLinearGradient(0, -s * 0.1, 0, s * 0.56);
        bodyG.addColorStop(0, '#9B5624');
        bodyG.addColorStop(1, '#4A220D');
        roundRectPath(ctx, -s * 0.62, -s * 0.1, s * 1.24, s * 0.66, s * 0.12);
        ctx.fillStyle = bodyG;
        ctx.fill();
        ctx.strokeStyle = '#F2C057';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Gold vertical straps & front lock clasp
        ctx.fillStyle = '#E8B347';
        ctx.fillRect(-s * 0.44, -s * 0.1, s * 0.11, s * 0.66);
        ctx.fillRect(s * 0.33, -s * 0.1, s * 0.11, s * 0.66);
        ctx.fillStyle = '#FFE480';
        ctx.strokeStyle = '#6A3F09';
        ctx.lineWidth = 1;
        roundRectPath(ctx, -s * 0.15, -s * 0.12, s * 0.3, s * 0.3, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#2B1606';
        ctx.beginPath(); ctx.arc(0, s * 0.02, s * 0.045, 0, Math.PI * 2); ctx.fill();

        // Spilled foreground coins
        for (const [scx, scy] of [[0.54, 0.52], [0.34, 0.58]]) {
          ctx.fillStyle = '#FFE164';
          ctx.strokeStyle = '#B2720C';
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.ellipse(scx * s, scy * s, s * 0.14, s * 0.08, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }

      function drawSummonMedallionIcon(ix, iy, s, themePet) {
        const heroId = state.selectedHero === 'ban' ? 'ban' : 'helaine';
        const palKey = themePet ? themePet.id : (heroId === 'ban' ? 'lightning_dragon' : 'water_dragon');
        const eggPal = CRYSTAL_EGG_PALS[palKey] || CRYSTAL_EGG_PALS.water_dragon;
        const tintedEgg = getTintedCrystalEgg(palKey, eggPal);
        const now = state.time;
        const pulse = 0.5 + 0.5 * Math.sin(now * 3.1);
        const bobY = Math.sin(now * 2.8) * 1.4;
        const tilt = Math.sin(now * 2.1) * 0.085;

        ctx.save();
        ctx.translate(ix, iy + bobY);

        // Pulsing elemental aura halo behind the crystal egg (matching hero's held egg)
        const glow = ctx.createRadialGradient(0, 0, s * 0.12, 0, 0, s * 1.18);
        glow.addColorStop(0, eggPal[2]);
        glow.addColorStop(0.5, eggPal[1]);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.42 + pulse * 0.28;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, s * 1.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.rotate(tilt);
        const eggH = s * 1.88;
        const eggW = eggH * (192 / 240);
        if (tintedEgg) {
          ctx.save();
          if (!_IS_MOBILE_TOUCH) {
            ctx.shadowColor = eggPal[2];
            ctx.shadowBlur = 7 + pulse * 5;
          }
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(tintedEgg, -eggW * 0.5, -eggH * 0.5, eggW, eggH);
          ctx.restore();
          // Subtle living shimmer pulse on the crystal egg
          if (pulse > 0.25) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.globalAlpha = (pulse - 0.25) * 0.34;
            ctx.drawImage(tintedEgg, -eggW * 0.5, -eggH * 0.5, eggW, eggH);
            ctx.restore();
          }
        } else {
          // Graceful fallback oval egg while asset loads
          const eg = ctx.createRadialGradient(-s * 0.18, -s * 0.24, s * 0.08, 0, 0, s * 0.92);
          eg.addColorStop(0, '#FFFFFF');
          eg.addColorStop(0.35, eggPal[2]);
          eg.addColorStop(0.75, eggPal[1]);
          eg.addColorStop(1, eggPal[0]);
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.ellipse(0, 0, s * 0.62, s * 0.84, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function drawPowerStrip() {
        const t = tr();
        const elTheme = currentElementTheme || getCurrentElementTheme();
        const themePet = elTheme.pet;
        const now = state.time;

        for (const btn of layout.powerBtns) {
          const rad = Math.min(18, btn.h * 0.42);
          const isSummon = btn.id === 'dragon';
          const isArena = btn.id === 'arena';
          const isMarket = !isArena && !isSummon;
          const dimForIntro = state.introPhase !== 'NONE' && (isArena || isMarket);
          const isFree = isSummon && state.freeSummons > 0;
          const affordable = !isSummon || isFree || state.unlimitedGold || state.gold >= btn.cost;
          const pulse = dimForIntro ? 0 : (0.5 + 0.5 * Math.sin(now * 3.4));

          ctx.save();

          // Outer aura glow (softened 50%; unified across ARENA, MARKET & SUMMON from currentElementTheme)
          if (!dimForIntro) {
            ctx.save();
            ctx.strokeStyle = elTheme.glow(affordable ? (0.15 + pulse * 0.09) : 0.07);
            ctx.lineWidth = affordable ? (2.4 + pulse * 0.8) : 1.6;
            roundRectPath(ctx, btn.x - 0.5, btn.y - 0.5, btn.w + 1, btn.h + 1, rad + 0.5);
            ctx.stroke();
            ctx.restore();
            if (!_IS_MOBILE_TOUCH) {
              ctx.shadowColor = elTheme.ring;
              ctx.shadowBlur = affordable ? (6 + pulse * 5) : 2.5;
            }
          }

          // Button body fill (unified currentElementTheme background on ARENA, MARKET & SUMMON)
          const bg = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.h);
          bg.addColorStop(0, elTheme.bgTop);
          bg.addColorStop(0.55, elTheme.bgMid);
          bg.addColorStop(1, elTheme.bgBot);
          ctx.fillStyle = bg;
          roundRectPath(ctx, btn.x, btn.y, btn.w, btn.h, rad);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Clipped interior gloss + LIVE elemental dragon VFX on ALL 3 buttons!
          ctx.save();
          roundRectPath(ctx, btn.x + 1, btn.y + 1, btn.w - 2, btn.h - 2, Math.max(4, rad - 1));
          ctx.clip();

          // Soft top specular bevel sheen
          const sheen = ctx.createLinearGradient(btn.x, btn.y, btn.x, btn.y + btn.h * 0.5);
          sheen.addColorStop(0, dimForIntro ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.16)');
          sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = sheen;
          ctx.fillRect(btn.x, btn.y, btn.w, btn.h * 0.5);

          // Full living elemental VFX inside ARENA, MARKET & SUMMON buttons (paused when dimmed during tutorial)
          const phaseOff = isArena ? 0.0 : isSummon ? 2.1 : 1.05;
          if (themePet && !dimForIntro) {
            const eid = themePet.id;
            const innerGlow = ctx.createRadialGradient(btn.x + btn.w * 0.28, btn.y + btn.h * 0.5, 4, btn.x + btn.w * 0.5, btn.y + btn.h * 0.5, btn.w * 0.72);
            innerGlow.addColorStop(0, themePet.aura);
            innerGlow.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 0.42 + pulse * 0.22;
            ctx.fillStyle = innerGlow;
            ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
            ctx.globalAlpha = 1;

            const tBtn = now + phaseOff;
            if (eid === 'fire_dragon') {
              for (let k = 0; k < 8; k++) {
                const ph = ((tBtn * (0.9 + (k % 3) * 0.25) + k * 0.37) % 1);
                const ex = btn.x + 8 + ((k * 23 + Math.sin(tBtn * 4 + k) * 6) % (btn.w - 16));
                const ey = btn.y + btn.h - ph * (btn.h + 4);
                ctx.fillStyle = k % 2 === 0 ? '#FFD966' : '#FF5A36';
                ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
                ctx.beginPath();
                ctx.arc(ex, ey, 1.3 + (k % 2) * 0.9, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (eid === 'water_dragon') {
              ctx.strokeStyle = 'rgba(130, 234, 255, 0.34)';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              for (let px = 0; px <= btn.w; px += 8) {
                const wy = btn.y + btn.h * 0.68 + Math.sin(px * 0.1 + tBtn * 3.8) * 3.5;
                if (px === 0) ctx.moveTo(btn.x + px, wy); else ctx.lineTo(btn.x + px, wy);
              }
              ctx.stroke();
              for (let k = 0; k < 6; k++) {
                const ph = ((tBtn * 0.55 + k * 0.29) % 1);
                const bx = btn.x + 12 + ((k * 27) % (btn.w - 24)) + Math.sin(tBtn * 2.5 + k) * 3;
                const by = btn.y + btn.h - ph * btn.h;
                ctx.strokeStyle = 'rgba(216, 248, 255, 0.7)';
                ctx.lineWidth = 0.9;
                ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
                ctx.beginPath();
                ctx.arc(bx, by, 1.8 + (k % 2) * 0.8, 0, Math.PI * 2);
                ctx.stroke();
              }
            } else if (eid === 'earth_dragon') {
              for (let k = 0; k < 7; k++) {
                const ph = ((tBtn * 0.42 + k * 0.41) % 1);
                const ex = btn.x + 10 + ((k * 25 + Math.sin(tBtn * 2 + k) * 5) % (btn.w - 20));
                const ey = btn.y + btn.h - ph * btn.h;
                ctx.fillStyle = k % 2 === 0 ? '#7DFFB2' : '#FFE074';
                ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.78;
                ctx.beginPath();
                ctx.moveTo(ex, ey - 2.3); ctx.lineTo(ex + 2.3, ey); ctx.lineTo(ex, ey + 2.3); ctx.lineTo(ex - 2.3, ey);
                ctx.closePath();
                ctx.fill();
              }
            } else if (eid === 'lightning_dragon') {
              const arcOn = Math.sin(tBtn * 19) > 0.45 || Math.sin(tBtn * 7.3) > 0.78;
              if (arcOn) {
                ctx.strokeStyle = '#FFFCE0';
                ctx.shadowColor = '#FFE31A';
                ctx.shadowBlur = 7;
                ctx.lineWidth = 1.3;
                ctx.globalAlpha = 0.9;
                ctx.beginPath();
                const sy = btn.y + (Math.sin(tBtn * 11) > 0 ? 5 : btn.h - 5);
                ctx.moveTo(btn.x + 10, sy);
                for (let sIdx = 1; sIdx <= 6; sIdx++) {
                  ctx.lineTo(btn.x + 10 + ((btn.w - 20) * sIdx) / 6, sy + (Math.sin(tBtn * 43 + sIdx * 3.1) * 4.5));
                }
                ctx.stroke();
                ctx.shadowBlur = 0;
              }
            } else if (eid === 'air_dragon') {
              for (let k = 0; k < 4; k++) {
                const ph = ((tBtn * 1.15 + k * 0.31) % 1);
                const sx = btn.x - 20 + ph * (btn.w + 40);
                const sy = btn.y + 8 + k * ((btn.h - 16) / 3);
                ctx.strokeStyle = 'rgba(242, 250, 255, 0.58)';
                ctx.lineWidth = 1.2;
                ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.75;
                ctx.beginPath();
                ctx.moveTo(sx - 18, sy);
                ctx.quadraticCurveTo(sx, sy - 3, sx + 18, sy);
                ctx.stroke();
              }
            }
            ctx.globalAlpha = 1;
          }

          // Shimmering metallic sweep glint on ALL 3 action buttons (suppressed while dimmed in tutorial)
          if (affordable && !dimForIntro) {
            const sweepPos = (((now + phaseOff * 0.35) * 0.42) % 1.8) - 0.3;
            if (sweepPos >= -0.2 && sweepPos <= 1.2) {
              const sx = btn.x + sweepPos * btn.w;
              const swg = ctx.createLinearGradient(sx - 20, btn.y, sx + 20, btn.y + btn.h);
              swg.addColorStop(0, 'rgba(255,255,255,0)');
              swg.addColorStop(0.5, 'rgba(255,255,255,0.22)');
              swg.addColorStop(1, 'rgba(255,255,255,0)');
              ctx.fillStyle = swg;
              ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
            }
          }
          ctx.restore();

          // Ornate forged frame border synced to currentElementTheme on ALL 3 buttons (softened 50%)
          ctx.strokeStyle = elTheme.ringAlpha(0.50);
          ctx.lineWidth = 1.4;
          roundRectPath(ctx, btn.x + 0.5, btn.y + 0.5, btn.w - 1, btn.h - 1, rad);
          ctx.stroke();

          // Subtle inner hairline rim synced to currentElementTheme (softened 50%)
          ctx.strokeStyle = elTheme.trimAlpha(0.45);
          ctx.lineWidth = 0.65;
          roundRectPath(ctx, btn.x + 2.2, btn.y + 2.2, btn.w - 4.4, btn.h - 4.4, Math.max(3, rad - 2));
          ctx.stroke();

          // High-relief generated emblems for ARENA & MARKET + animated hero Crystal Egg for SUMMON
          const iconS = Math.min(btn.h * 0.36, 17.5);
          const ix = btn.x + Math.max(19, iconS + 9);
          const iy = btn.y + btn.h * 0.5;
          ctx.save();
          ctx.globalAlpha = affordable ? 1 : 0.62;
          const drawFittedEmblem = (imgEl, fallbackFn) => {
            if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
              const targetBox = Math.min(btn.h - 8, 34);
              const fit = Math.min(targetBox / imgEl.naturalWidth, targetBox / imgEl.naturalHeight);
              const dw = imgEl.naturalWidth * fit;
              const dh = imgEl.naturalHeight * fit;
              if (!_IS_MOBILE_TOUCH) {
                ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
                ctx.shadowBlur = 5;
                ctx.shadowOffsetY = 1.5;
              }
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              ctx.drawImage(imgEl, ix - dw * 0.5, iy - dh * 0.5, dw, dh);
            } else {
              fallbackFn();
            }
          };
          if (isArena) {
            drawFittedEmblem(
              typeof arenaEmblemImg !== 'undefined' ? arenaEmblemImg : null,
              () => drawArenaShieldIcon(ix, iy, iconS)
            );
          } else if (!isSummon) {
            drawFittedEmblem(
              typeof marketEmblemImg !== 'undefined' ? marketEmblemImg : null,
              () => drawMarketChestIcon(ix, iy, iconS)
            );
          } else {
            drawSummonMedallionIcon(ix, iy, iconS, themePet);
          }
          ctx.restore();

          // AAA Engraved Gold Serif Typography ("Cinzel", Georgia, serif)
          const label = isArena ? 'ARENA' : !isSummon ? (t.shopTitle || 'MARKET') : (t.dragon || 'SUMMON');
          const textX = ix + iconS + 5;
          const availTextW = Math.max(32, btn.x + btn.w - textX - 6);
          const textCx = textX + availTextW * 0.5;
          const titleFontSize = Math.max(9.5, Math.min(13, Math.floor(btn.w * 0.112)));

          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.globalAlpha = affordable ? 1 : 0.68;
          const titleY = isSummon ? btn.y + btn.h * 0.40 : btn.y + btn.h * 0.51;
          ctx.font = `900 ${titleFontSize}px "Cinzel", Georgia, serif`;
          ctx.lineJoin = 'round';
          ctx.lineWidth = 2.8;
          ctx.strokeStyle = 'rgba(10, 12, 26, 0.92)';
          ctx.strokeText(label, textCx, titleY, availTextW);
          const tg = ctx.createLinearGradient(textCx, titleY - titleFontSize * 0.6, textCx, titleY + titleFontSize * 0.6);
          tg.addColorStop(0, '#FFFFFF');
          tg.addColorStop(0.52, elTheme.core);
          tg.addColorStop(1, elTheme.ring);
          ctx.fillStyle = tg;
          ctx.fillText(label, textCx, titleY, availTextW);

          // Compact clean cost / free indicator synced to currentElementTheme (no hardcoded green)
          if (isSummon) {
            const subText = isFree ? `${t.free} ×${state.freeSummons}` : `${btn.cost} G`;
            ctx.font = '800 9px -apple-system, sans-serif';
            ctx.fillStyle = isFree ? elTheme.core : elTheme.ring;
            ctx.fillText(subText, textCx, btn.y + btn.h * 0.74, availTextW);
          }
          ctx.restore();

          // Lock overlay on ARENA button until hero & all 5 dragons reach Lv.5
          if (isArena && typeof getArenaUnlockStatus === 'function' && !getArenaUnlockStatus().unlocked) {
            ctx.save();
            roundRectPath(ctx, btn.x + 1, btn.y + 1, btn.w - 2, btn.h - 2, Math.max(4, rad - 1));
            ctx.fillStyle = 'rgba(6, 8, 16, 0.36)';
            ctx.fill();
            const lcx = ix;
            const lcy = iy;
            // Badge circle tucked over the left emblem so the ARENA label stays unobstructed
            ctx.beginPath();
            ctx.arc(lcx, lcy, Math.min(12.5, btn.h * 0.31), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(18, 14, 8, 0.94)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(247, 197, 72, 0.94)';
            ctx.lineWidth = 1.4;
            ctx.stroke();
            // Padlock shackle
            ctx.beginPath();
            ctx.arc(lcx, lcy - 2.6, 3.4, Math.PI, 0, false);
            ctx.strokeStyle = '#ffe599';
            ctx.lineWidth = 1.6;
            ctx.lineCap = 'round';
            ctx.stroke();
            // Padlock body
            roundRectPath(ctx, lcx - 5.0, lcy - 2.6, 10.0, 7.2, 1.8);
            ctx.fillStyle = '#f5be48';
            ctx.fill();
            ctx.strokeStyle = '#6c4706';
            ctx.lineWidth = 0.9;
            ctx.stroke();
            // Keyhole
            ctx.beginPath();
            ctx.arc(lcx, lcy + 0.8, 1.2, 0, Math.PI * 2);
            ctx.fillStyle = '#2a1a04';
            ctx.fill();
            ctx.restore();
          }

          // Dim ARENA & MARKET cleanly while tutorial is active so focus stays on the board / Summon
          if (dimForIntro) {
            ctx.save();
            roundRectPath(ctx, btn.x, btn.y, btn.w, btn.h, rad);
            ctx.fillStyle = 'rgba(7, 10, 20, 0.64)';
            ctx.fill();
            ctx.restore();
          }

          ctx.restore();
        }
      }

      function drawPieceAt(piece, cx, cy, cellSize, gap, alpha = 1) {
        const step = cellSize + gap;
        const ox = cx - (piece.cols * step - gap) / 2;
        const oy = cy - (piece.rows * step - gap) / 2;
        for (const [dr, dc] of piece.cells) {
          drawGem(piece.color, ox + dc * step, oy + dr * step, cellSize, alpha);
        }
      }

      function drawRotateBadge(cx, cy, r, pulse) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        const bg = ctx.createLinearGradient(0, -r, 0, r);
        bg.addColorStop(0, `rgba(255, 224, 122, ${0.88 + pulse * 0.12})`);
        bg.addColorStop(1, 'rgba(198, 138, 34, 0.94)');
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(255, 248, 214, 0.9)';
        ctx.stroke();

        // Crisp clockwise circular arrow
        ctx.strokeStyle = '#1E1505';
        ctx.lineWidth = 1.7;
        ctx.lineCap = 'round';
        const ar = r * 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, ar, -Math.PI * 0.8, Math.PI * 0.85, false);
        ctx.stroke();
        const tipX = Math.cos(Math.PI * 0.85) * ar;
        const tipY = Math.sin(Math.PI * 0.85) * ar;
        ctx.beginPath();
        ctx.moveTo(tipX - 2.6, tipY - 0.6);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(tipX + 0.8, tipY - 2.8);
        ctx.stroke();
        ctx.restore();
      }

      function drawDock() {
        const elTheme = currentElementTheme || getCurrentElementTheme();
        for (let i = 0; i < 3; i++) {
          const slot = layout.slots[i];
          const piece = state.tray[i];
          const isRotatable = Boolean(piece && !piece.used && piece.rotatable);
          const fitsAny = Boolean(piece && !piece.used && canFitAnywhere(piece));
          const fitsCurrent = Boolean(piece && !piece.used && canCellsFitAnywhere(piece.cells));
          const isStuck = Boolean(piece && !piece.used && !fitsAny && !(state.dragonCine && state.dragonCine.isIntroGift));
          const needsRotate = Boolean(piece && !piece.used && isRotatable && fitsAny && !fitsCurrent);
          const g = ctx.createLinearGradient(slot.x, slot.y, slot.x, slot.y + slot.h);
          if (isStuck) {
            g.addColorStop(0, 'rgba(34, 24, 38, 0.54)');
            g.addColorStop(1, 'rgba(14, 12, 22, 0.72)');
          } else if (isRotatable) {
            g.addColorStop(0, 'rgba(72, 54, 22, 0.62)');
            g.addColorStop(1, 'rgba(32, 24, 14, 0.78)');
          } else {
            g.addColorStop(0, 'rgba(32, 41, 88, 0.56)');
            g.addColorStop(1, 'rgba(16, 20, 48, 0.74)');
          }
          ctx.fillStyle = g;
          roundRectPath(ctx, slot.x, slot.y, slot.w, slot.h, 15);
          ctx.fill();
          const isHinted = state.hintMove && state.hintMove.slotIndex === i && !state.drag && state.modal === 'NONE';
          const pulse = 0.5 + 0.5 * Math.sin(state.time * (needsRotate ? 9.5 : 4.2) + i);
          if (isStuck) {
            ctx.strokeStyle = state.gameOverDelay > 0
              ? `rgba(255, 86, 108, ${0.42 + 0.3 * Math.sin(state.time * 16)})`
              : 'rgba(168, 128, 142, 0.22)';
            ctx.lineWidth = state.gameOverDelay > 0 ? 1.8 : 1.1;
          } else if (isHinted) {
            ctx.strokeStyle = elTheme.ringAlpha(0.32 + 0.25 * Math.sin(state.time * 6.5));
            ctx.lineWidth = 2.0;
          } else if (isRotatable) {
            ctx.strokeStyle = `rgba(246, 206, 94, ${0.62 + pulse * 0.34})`;
            ctx.lineWidth = needsRotate ? 2.5 : 2.1;
          } else {
            ctx.strokeStyle = elTheme.ringAlpha(0.10);
            ctx.lineWidth = 1.0;
          }
          ctx.stroke();

          if (!piece || piece.used) continue;

          if (isRotatable) {
            drawRotateBadge(slot.x + slot.w - 13, slot.y + 13, needsRotate ? 9.4 : 8.5, pulse);
          }

          if (state.drag && state.drag.slotIndex === i) continue;
          if (state.returning && state.returning.slotIndex === i) continue;

          const maxDim = Math.max(piece.rows, piece.cols);
          const sc = Math.min(layout.cellSize * 0.62, (slot.w - 20) / maxDim, (slot.h - 20) / maxDim);
          const ease = 1 - Math.pow(1 - piece.spawnAnim, 3);
          const pieceAlpha = isStuck ? ease * 0.34 : ease;
          const rEase = piece.rotAnim < 1 ? (1 - Math.pow(1 - piece.rotAnim, 3)) : 1;
          if (rEase < 1) {
            ctx.save();
            ctx.translate(slot.cx, slot.cy);
            ctx.rotate((rEase - 1) * (Math.PI * 0.5));
            const pop = 1 + Math.sin(rEase * Math.PI) * 0.14;
            ctx.scale(pop, pop);
            drawPieceAt(piece, 0, 0, sc * (0.65 + 0.35 * ease), Math.max(1.5, sc * 0.08), pieceAlpha);
            ctx.restore();
          } else {
            drawPieceAt(piece, slot.cx, slot.cy, sc * (0.65 + 0.35 * ease), Math.max(1.5, sc * 0.08), pieceAlpha);
          }
        }
      }

      // Every dragon emerges from the hero's cracking egg -> performs its elemental attack -> curves BACK into the egg!
      function getDragonFlightPose(petId, u) {
        const stageBodyH = Math.max(122, layout.stageH - layout.headerH);
        const portraitSize = Math.min(layout.w * 0.62, stageBodyH * 1.18);
        const ex = layout.eggX;
        const ey = layout.eggY + portraitSize * 0.14;
        const bx = layout.boardX + layout.boardW / 2;
        const by = layout.boardY + layout.boardW / 2;
        const w = layout.w;

        const easeOut = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
        const easeInOut = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

        // 1. Grander emergence out of the cracking crystal egg in the hero's hands (0..0.20)
        if (u < 0.20) {
          const p = easeOut(u / 0.20);
          return {
            x: ex,
            y: ey + (by * 0.56 - ey) * p * 0.48,
            heading: Math.PI * 0.5,
            scale: 0.16 + p * 0.72,
            intensity: p * 0.88
          };
        }

        // 2. Final phase: fly gracefully BACK into the hero's crystal egg and shrink into light (0.85..1.0)
        if (u > 0.85) {
          const rp = easeInOut((u - 0.85) / 0.15);
          const startPose = getDragonFlightPose(petId, 0.85);
          const x = startPose.x + (ex - startPose.x) * rp;
          const y = startPose.y + (ey - startPose.y) * rp - Math.sin(rp * Math.PI) * 32;
          return {
            x,
            y,
            heading: Math.atan2(ey - startPose.y, ex - startPose.x + 0.01),
            scale: Math.max(0.12, startPose.scale * (1 - rp * 0.86)),
            intensity: Math.max(0.1, 1 - rp * 0.75)
          };
        }

        // 2b. Brief heroic victory linger before swooping back into the egg (0.76..0.85)
        if (u > 0.76) {
          const lp = (u - 0.76) / 0.09;
          const anchor = getDragonFlightPose(petId, 0.76);
          return {
            x: anchor.x,
            y: anchor.y - Math.sin(lp * Math.PI) * 10,
            heading: anchor.heading,
            scale: anchor.scale * (1 + Math.sin(lp * Math.PI) * 0.06),
            intensity: 0.92
          };
        }

        // 3. Smooth active attack flight choreography across the 8x8 board (0.20..0.76)
        const fu = (u - 0.20) / 0.56;

        if (petId === 'water_dragon') {
          if (fu < 0.5) {
            const p = fu / 0.5;
            return { x: ex + (w * 0.14 - ex) * (1 - p) + p * (w * 0.72), y: layout.boardY + layout.boardW * 0.3, heading: 0.1, scale: 0.82, intensity: 0.95 };
          }
          const p = (fu - 0.5) / 0.5;
          return { x: w * 0.86 - p * (w * 0.72), y: layout.boardY + layout.boardW * 0.64, heading: Math.PI - 0.1, scale: 0.82, intensity: 0.95 };
        }

        if (petId === 'air_dragon') {
          const ang = -Math.PI * 0.5 + fu * Math.PI * 3.0;
          const rad = layout.boardW * (0.24 + Math.sin(fu * Math.PI) * 0.24);
          return {
            x: bx + Math.cos(ang) * rad,
            y: by + Math.sin(ang) * rad * 0.85,
            heading: ang + Math.PI * 0.5,
            scale: 0.76 + Math.sin(fu * Math.PI) * 0.16,
            intensity: 0.9
          };
        }

        if (petId === 'earth_dragon') {
          if (fu < 0.45) {
            const p = fu / 0.45;
            return {
              x: ex + (bx - ex) * p,
              y: ey + (by - ey) * p * p,
              heading: Math.atan2(by - ey, bx - ex + 0.01),
              scale: 0.82 + p * 0.18,
              intensity: 0.85 + p * 0.15
            };
          }
          const p = (fu - 0.45) / 0.55;
          return {
            x: bx + Math.sin(p * Math.PI) * (layout.boardW * 0.26),
            y: by - p * 48,
            heading: -0.45,
            scale: 0.92,
            intensity: 0.75
          };
        }

        if (petId === 'fire_dragon') {
          const x = w * 0.12 + fu * (w * 0.76);
          const y = layout.boardY + layout.boardW * (0.76 - fu * 0.54) + Math.sin(fu * Math.PI * 2) * 18;
          return { x, y, heading: -0.34, scale: 0.86, intensity: 1 };
        }

        // Lightning dragon: sweeps overhead storm arc raining golden bolts
        const x = bx + Math.sin(fu * Math.PI * 2.1) * (layout.boardW * 0.34);
        const y = layout.stageH * 0.8 + Math.cos(fu * Math.PI * 2.1) * 20;
        const heading = Math.cos(fu * Math.PI * 2.1) > 0 ? 0.12 : Math.PI - 0.12;
        return { x, y, heading, scale: 0.84, intensity: 1 };
      }

      function drawDragonCinematic() {
        // Draw Air dragon vortex blocks even briefly after main timer if finishing
        if (state.vortexBlocks.length > 0) {
          for (const vb of state.vortexBlocks) {
            const u = vb.t / vb.dur;
            const px = vb.cx + Math.cos(vb.angle) * vb.radius;
            const py = vb.cy + Math.sin(vb.angle) * vb.radius * 0.72 + vb.yOffset;
            const s = layout.cellSize * Math.max(0.15, 1 - u * 0.78);
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(vb.rot);
            drawGem(vb.color, -s / 2, -s / 2, s, Math.max(0, 1 - u * 0.9));
            ctx.restore();
          }
        }

        const dc = state.dragonCine;
        if (!dc) return;
        const pet = dc.pet;
        const u = Math.min(1, dc.t / dc.dur);
        const w = layout.w;
        const h = layout.h;
        const bx = layout.boardX + layout.boardPad;
        const by = layout.boardY + layout.boardPad;
        const step = layout.cellSize + layout.cellGap;
        const innerW = GRID_SIZE * step - layout.cellGap;

        // Cinematic dark atmospheric vignette (deepens drama & removes childish brightness)
        const dim = u < 0.14 ? u / 0.14 : u > 0.84 ? (1 - u) / 0.16 : 1;
        ctx.save();
        ctx.fillStyle = `rgba(3, 4, 10, ${0.7 * dim})`;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();

        // Air Dragon attack backdrop swap removed per request (attacks play cleanly over the live game backdrop)

        // ---------------- WATER DRAGON: VERTICAL COLUMN TSUNAMIS + HELAINE DIAGONALS ----------------
        if (pet.id === 'water_dragon') {
          const cols = dc.cols || [];
          cols.forEach((colIdx, wi) => {
            const delay = wi * 0.14;
            const wu = (dc.t - (0.24 + delay)) / 0.85;
            if (wu < -0.1 || wu > 1.2) return;
            const dir = wi % 2 === 0 ? 1 : -1;
            const cxCol = bx + colIdx * step;
            const cwCol = layout.cellSize;
            const frontY = dir === 1
              ? by - 36 + wu * (innerW + 100)
              : by + innerW + 36 - wu * (innerW + 100);
            const alpha = wu > 0.92 ? Math.max(0, 1 - (wu - 0.92) / 0.28) : 1;

            ctx.save();
            ctx.globalAlpha = alpha;
            const tailLen = 210 + (dc.stage || 0) * 35;
            const y0 = dir === 1 ? frontY - tailLen : frontY;
            const wg = ctx.createLinearGradient(cxCol, y0, cxCol, y0 + tailLen);
            if (dir === 1) {
              wg.addColorStop(0, 'rgba(3, 20, 44, 0)');
              wg.addColorStop(0.5, 'rgba(10, 82, 148, 0.86)');
              wg.addColorStop(0.86, 'rgba(42, 178, 228, 0.94)');
              wg.addColorStop(1, 'rgba(225, 250, 255, 0.98)');
            } else {
              wg.addColorStop(0, 'rgba(225, 250, 255, 0.98)');
              wg.addColorStop(0.14, 'rgba(42, 178, 228, 0.94)');
              wg.addColorStop(0.5, 'rgba(10, 82, 148, 0.86)');
              wg.addColorStop(1, 'rgba(3, 20, 44, 0)');
            }
            ctx.fillStyle = wg;
            roundRectPath(ctx, cxCol - 2, y0, cwCol + 4, tailLen, 10);
            ctx.fill();

            ctx.strokeStyle = 'rgba(225, 248, 255, 0.72)';
            ctx.lineWidth = 1.4;
            for (let k = 0; k < 8; k++) {
              const sx = cxCol + (k / 7) * cwCol;
              const sy = frontY - dir * (k * 12 + ((dc.t * 250) % 26));
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.lineTo(sx + Math.sin(dc.t * 18 + k) * 3, sy - dir * 18);
              ctx.stroke();
            }
            ctx.restore();
          });

          // Horizontal Tsunami surges across chosen ROWS (Young/Adult)!
          const rows = dc.rows || [];
          rows.forEach((rowIdx, wi) => {
            const delay = wi * 0.14;
            const wu = (dc.t - (0.34 + delay)) / 0.85;
            if (wu < -0.1 || wu > 1.2) return;
            const dir = wi % 2 === 0 ? 1 : -1;
            const ryRow = by + rowIdx * step;
            const rhRow = layout.cellSize;
            const frontX = dir === 1
              ? bx - 36 + wu * (innerW + 100)
              : bx + innerW + 36 - wu * (innerW + 100);
            const alpha = wu > 0.92 ? Math.max(0, 1 - (wu - 0.92) / 0.28) : 1;

            ctx.save();
            ctx.globalAlpha = alpha;
            const tailLen = 210 + (dc.stage || 0) * 35;
            const x0 = dir === 1 ? frontX - tailLen : frontX;
            const wg = ctx.createLinearGradient(x0, ryRow, x0 + tailLen, ryRow);
            if (dir === 1) {
              wg.addColorStop(0, 'rgba(3, 20, 44, 0)');
              wg.addColorStop(0.5, 'rgba(10, 82, 148, 0.86)');
              wg.addColorStop(0.86, 'rgba(42, 178, 228, 0.94)');
              wg.addColorStop(1, 'rgba(225, 250, 255, 0.98)');
            } else {
              wg.addColorStop(0, 'rgba(225, 250, 255, 0.98)');
              wg.addColorStop(0.14, 'rgba(42, 178, 228, 0.94)');
              wg.addColorStop(0.5, 'rgba(10, 82, 148, 0.86)');
              wg.addColorStop(1, 'rgba(3, 20, 44, 0)');
            }
            ctx.fillStyle = wg;
            roundRectPath(ctx, x0, ryRow - 2, tailLen, rhRow + 4, 10);
            ctx.fill();

            ctx.strokeStyle = 'rgba(225, 248, 255, 0.72)';
            ctx.lineWidth = 1.4;
            for (let k = 0; k < 8; k++) {
              const sy = ryRow + (k / 7) * rhRow;
              const sx = frontX - dir * (k * 12 + ((dc.t * 250) % 26));
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.lineTo(sx - dir * 18, sy + Math.sin(dc.t * 18 + k) * 3);
              ctx.stroke();
            }
            ctx.restore();
          });

          // Helaine Bonus: Cinematic Hydro-Vortex Diagonal Tidal Ribbon Waves!
          const diags = dc.diagonals || [];
          diags.forEach((diag, di) => {
            const du = (dc.t - (0.52 + di * 0.16)) / 0.72;
            if (du < 0 || du > 1.24 || diag.length < 2) return;
            const alpha = du > 0.9 ? Math.max(0, 1 - (du - 0.9) / 0.34) : 1;
            const p0 = cellCenter(diag[0].r, diag[0].c);
            const p1 = cellCenter(diag[diag.length - 1].r, diag[diag.length - 1].c);
            const p = Math.min(1, du);
            const dx = p1.x - p0.x;
            const dy = p1.y - p0.y;
            const dist = Math.max(1, Math.hypot(dx, dy));
            const nx = -dy / dist;
            const ny = dx / dist;
            const steps = 18;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.lineCap = 'round';
            // Clip cleanly to the 8x8 board area
            roundRectPath(ctx, layout.boardX + 2, layout.boardY + 2, layout.boardW - 4, layout.boardW - 4, 14);
            ctx.clip();

            // Layer 1: Abyssal translucent water swell
            ctx.strokeStyle = 'rgba(12, 92, 168, 0.56)';
            ctx.lineWidth = layout.cellSize * 0.74;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p0.x + dx * p, p0.y + dy * p);
            ctx.stroke();

            // Layer 2: Intertwining sinusoidal cyan tidal ribbons
            ctx.globalCompositeOperation = 'lighter';
            for (const wave of [
              { col: 'rgba(42, 198, 255, 0.72)', w: 0.24, amp: 8, freq: 3.8, ph: 0 },
              { col: 'rgba(148, 244, 255, 0.85)', w: 0.13, amp: 11, freq: 5.0, ph: 2.1 },
              { col: 'rgba(255, 255, 255, 0.92)', w: 0.06, amp: 5, freq: 6.4, ph: 4.0 }
            ]) {
              ctx.strokeStyle = wave.col;
              ctx.lineWidth = layout.cellSize * wave.w;
              ctx.beginPath();
              for (let s = 0; s <= steps; s++) {
                const frac = (s / steps) * p;
                const off = Math.sin(frac * Math.PI * wave.freq - dc.t * 14 + wave.ph) * wave.amp * Math.sin(frac * Math.PI);
                const wx = p0.x + dx * frac + nx * off;
                const wy = p0.y + dy * frac + ny * off;
                if (s === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
              }
              ctx.stroke();
            }

            // Layer 3: Leading foamy wave crest flare & sparkling spray droplets
            const hx = p0.x + dx * p;
            const hy = p0.y + dy * p;
            const crest = ctx.createRadialGradient(hx, hy, 2, hx, hy, layout.cellSize * 0.65);
            crest.addColorStop(0, '#FFFFFF');
            crest.addColorStop(0.45, 'rgba(120, 236, 255, 0.85)');
            crest.addColorStop(1, 'rgba(16, 120, 220, 0)');
            ctx.fillStyle = crest;
            ctx.beginPath(); ctx.arc(hx, hy, layout.cellSize * 0.65, 0, Math.PI * 2); ctx.fill();
            for (let k = 0; k < 6; k++) {
              const df = Math.max(0, p - k * 0.11);
              const sOff = Math.sin(dc.t * 16 + k * 2.4 + di) * layout.cellSize * 0.36;
              ctx.fillStyle = '#E8FCFF';
              ctx.beginPath();
              ctx.arc(p0.x + dx * df + nx * sOff, p0.y + dy * df + ny * sOff, 2.2 + (k % 2), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          });
        }

        // ---------------- AIR DRAGON: SHARP WIND-SHEAR CYCLONE (STRICTLY CLIPPED INSIDE 8x8 BOARD!) ----------------
        if (pet.id === 'air_dragon') {
          const cx = layout.boardX + layout.boardW / 2;
          const cy = layout.boardY + layout.boardW / 2;
          const vAlpha = u < 0.14 ? u / 0.14 : u > 0.8 ? (1 - u) / 0.2 : 1;

          // Target cyclone area highlight (4x4, 6x6, or full 8x8)
          const areaSize = dc.areaSize || 4;
          const areaStart = dc.areaStart !== undefined ? dc.areaStart : 2;
          const ax = bx + areaStart * step;
          const ay = by + areaStart * step;
          const aw = areaSize * step - layout.cellGap;
          const maxBoardRad = Math.min(aw * 0.52, layout.boardW * 0.48);

          ctx.save();
          // Hard-clip ALL Air Dragon vortex visuals strictly inside the 8x8 game board!
          roundRectPath(ctx, layout.boardX + 2, layout.boardY + 2, layout.boardW - 4, layout.boardW - 4, 14);
          ctx.clip();

          ctx.strokeStyle = `rgba(210, 236, 255, ${0.82 * vAlpha})`;
          ctx.fillStyle = `rgba(130, 185, 240, ${0.16 * vAlpha})`;
          ctx.lineWidth = 2.4;
          roundRectPath(ctx, ax, ay, aw, aw, 10);
          ctx.fill();
          ctx.stroke();

          ctx.translate(cx, cy);
          const eye = ctx.createRadialGradient(0, 0, 8, 0, 0, maxBoardRad);
          eye.addColorStop(0, `rgba(218, 238, 255, ${0.28 * vAlpha})`);
          eye.addColorStop(0.58, `rgba(92, 134, 184, ${0.16 * vAlpha})`);
          eye.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = eye;
          ctx.beginPath(); ctx.arc(0, 0, maxBoardRad, 0, Math.PI * 2); ctx.fill();

          for (const wl of dc.windLines) {
            const rClamped = Math.min(maxBoardRad - 4, wl.rad * (0.76 + Math.sin(u * Math.PI) * 0.24));
            ctx.strokeStyle = `rgba(225, 240, 255, ${wl.alpha * vAlpha * 0.9})`;
            ctx.lineWidth = 1.6 + (dc.stage || 0) * 0.35;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(8, rClamped), wl.angle, wl.angle + wl.len);
            ctx.stroke();
          }
          ctx.restore();
        }

        // ---------------- EARTH DRAGON: EMERALD-GOLD RUNE & SEISMIC FRACTURE ----------------
        if (pet.id === 'earth_dragon') {
          const bc = dc.boardCenter;
          const runeAlpha = u < 0.45 ? Math.min(1, u / 0.22) : Math.max(0, 1 - (u - 0.45) / 0.4);
          if (!dc.detonated) {
            const pulse = 0.6 + 0.4 * Math.sin(dc.t * 24);
            ctx.save();
            ctx.strokeStyle = `rgba(104, 240, 162, ${0.84 * pulse})`;
            ctx.fillStyle = `rgba(38, 164, 92, ${0.22 * pulse})`;
            ctx.lineWidth = 2.2;
            if (dc.craterRect) {
              const cr = dc.craterRect;
              roundRectPath(ctx, bx + cr.c * step, by + cr.r * step, cr.w * step - layout.cellGap, cr.h * step - layout.cellGap, 8);
              ctx.fill(); ctx.stroke();
            }
            for (const line of (dc.completeLines || [])) {
              if (line.kind === 'row') {
                roundRectPath(ctx, bx, by + line.idx * step, innerW, layout.cellSize, 6);
              } else {
                roundRectPath(ctx, bx + line.idx * step, by, layout.cellSize, innerW, 6);
              }
              ctx.fill(); ctx.stroke();
            }
            ctx.strokeStyle = `rgba(232, 186, 84, ${0.82 * pulse})`;
            ctx.fillStyle = `rgba(162, 118, 32, ${0.2 * pulse})`;
            for (const c of (dc.destroyCols || [])) {
              roundRectPath(ctx, bx + c * step, by, layout.cellSize, innerW, 6);
              ctx.fill(); ctx.stroke();
            }
            for (const r of (dc.destroyRows || [])) {
              roundRectPath(ctx, bx, by + r * step, innerW, layout.cellSize, 6);
              ctx.fill(); ctx.stroke();
            }
            ctx.restore();
          }

          const crackReach = Math.min(1, u / 0.42);
          ctx.save();
          ctx.strokeStyle = `rgba(116, 245, 162, ${runeAlpha * 0.9})`;
          ctx.lineWidth = 2.4 + (dc.stage || 0) * 0.5;
          ctx.shadowColor = '#28C96B';
          ctx.shadowBlur = 10;
          for (const crack of dc.cracks) {
            const lim = Math.max(2, Math.floor(crack.length * crackReach));
            ctx.beginPath();
            ctx.moveTo(crack[0].x, crack[0].y);
            for (let i = 1; i < lim; i++) ctx.lineTo(crack[i].x, crack[i].y);
            ctx.stroke();
          }
          ctx.restore();

          ctx.save();
          ctx.translate(bc.x, bc.y);
          ctx.rotate(dc.t * 0.65);
          ctx.globalAlpha = runeAlpha * 0.9;
          const rr = 58 + (dc.stage || 0) * 14 + (dc.detonated ? (u - 0.45) * 90 : 0);
          ctx.strokeStyle = '#E6C262';
          ctx.lineWidth = 2.2;
          ctx.shadowColor = '#3AD97E';
          ctx.shadowBlur = 14;
          ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, rr * 0.72, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const a2 = ((i + 2) / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * rr * 0.72, Math.sin(a) * rr * 0.72);
            ctx.lineTo(Math.cos(a2) * rr * 0.72, Math.sin(a2) * rr * 0.72);
            ctx.stroke();
          }
          ctx.restore();

          for (const s of dc.shards) {
            const a = Math.max(0, 1 - s.t / s.dur);
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rot);
            ctx.globalAlpha = a;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.moveTo(-s.size, -s.size * 0.4);
            ctx.lineTo(s.size * 0.4, -s.size);
            ctx.lineTo(s.size, s.size * 0.3);
            ctx.lineTo(0, s.size * 0.9);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }

        // Compute realistic dragon emergence -> flight -> cast trajectory for ALL 5 DRAGONS
        const pose = getDragonFlightPose(pet.id, u);

        // ---------------- FIRE DRAGON: TARGET RECTS (3x3 / 2x3x3 / 5x5 / FULL 8x8) & BREATH JET ----------------
        if (pet.id === 'fire_dragon') {
          const fireRects = (dc.rects && dc.rects.length > 0) ? dc.rects : (dc.rect ? [dc.rect] : []);
          if (fireRects.length > 0) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 138, 42, 0.85)';
            ctx.fillStyle = 'rgba(182, 42, 8, 0.2)';
            ctx.lineWidth = 2.4;
            for (const rc of fireRects) {
              const rx = bx + rc.c * step;
              const ry = by + rc.r * step;
              const rw = rc.w * step - layout.cellGap;
              const rh = rc.h * step - layout.cellGap;
              roundRectPath(ctx, rx, ry, rw, rh, 10);
              ctx.fill(); ctx.stroke();
            }
            ctx.restore();
          } else {
            const cells = dc.cells || [];
            for (let i = dc.burnedCount; i < cells.length; i++) {
              const cell = cells[i];
              ctx.save();
              ctx.strokeStyle = 'rgba(255, 118, 42, 0.72)';
              ctx.fillStyle = 'rgba(180, 42, 8, 0.2)';
              ctx.lineWidth = 1.6;
              roundRectPath(ctx, bx + cell.c * step, by + cell.r * step, layout.cellSize, layout.cellSize, 6);
              ctx.fill(); ctx.stroke();
              ctx.restore();
            }
          }

          if (u > 0.18 && u < 0.8 && (dc.cells || []).length > 0) {
            const tIdx = Math.min(dc.cells.length - 1, Math.max(0, dc.burnedCount - 1));
            const tc = dc.cells[tIdx];
            const zc = cellCenter(tc.r, tc.c);
            const fireMeta = DRAGON_FLY_META.fire_dragon;
            const fireSt = dc.stage || 0;
            const fireMoveDir = Math.cos(pose.heading) >= -0.05 ? 1 : -1;
            const fireBaseH = fireMeta.basePx[fireSt] * pose.scale;
            const fireSpr = dragonFlyImages.fire_dragon && dragonFlyImages.fire_dragon[fireSt];
            const fireW = (fireSpr && fireSpr.naturalHeight > 0) ? fireBaseH * (fireSpr.naturalWidth / fireSpr.naturalHeight) : fireBaseH * 1.25;
            const [mxf, myf] = fireMeta.mouth[fireSt];
            const jawX = pose.x + mxf * fireW * fireMoveDir;
            const jawY = pose.y + myf * fireBaseH;
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const fg = ctx.createLinearGradient(jawX, jawY, zc.x, zc.y);
            fg.addColorStop(0, 'rgba(255, 246, 200, 0.96)');
            fg.addColorStop(0.35, 'rgba(255, 138, 28, 0.86)');
            fg.addColorStop(0.75, 'rgba(182, 34, 6, 0.5)');
            fg.addColorStop(1, 'rgba(40, 6, 2, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.moveTo(jawX, jawY);
            ctx.lineTo(zc.x - 42, zc.y + 26);
            ctx.lineTo(zc.x + 48, zc.y - 24);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          for (const em of dc.embers) {
            const a = Math.max(0, 1 - em.t / em.dur);
            ctx.save();
            ctx.globalAlpha = em.smoke ? a * 0.45 : a;
            ctx.fillStyle = em.smoke ? '#120D0C' : '#FFA834';
            ctx.beginPath();
            ctx.arc(em.x, em.y, em.smoke ? em.size * (2.6 + (1 - a) * 3) : em.size * 0.72, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // ---------------- LIGHTNING DRAGON: GOLDEN STORM DECK, ZONES & BRANCHING FORKS ----------------
        if (pet.id === 'lightning_dragon') {
          const cAlpha = u < 0.14 ? u / 0.14 : u > 0.85 ? (1 - u) / 0.15 : 1;
          for (const cl of dc.clouds) {
            const cg = ctx.createRadialGradient(cl.x, cl.y, 6, cl.x, cl.y, cl.r);
            cg.addColorStop(0, `rgba(28, 20, 4, ${0.9 * cAlpha})`);
            cg.addColorStop(0.55, `rgba(110, 78, 12, ${0.42 * cAlpha})`);
            cg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2); ctx.fill();
          }

          // Adult 4x(2x2) or 4x(3x3) golden target zones
          for (const z of (dc.zones || [])) {
            const rx = bx + z.c * step;
            const ry = by + z.r * step;
            const rw = z.w * step - layout.cellGap;
            const rh = z.h * step - layout.cellGap;
            ctx.save();
            ctx.strokeStyle = `rgba(255, 224, 96, ${0.78 * cAlpha})`;
            ctx.fillStyle = `rgba(240, 185, 24, ${0.16 * cAlpha})`;
            ctx.lineWidth = 2;
            roundRectPath(ctx, rx, ry, rw, rh, 8);
            ctx.fill(); ctx.stroke();
            ctx.restore();
          }

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (const bolt of dc.bolts) {
            const a = Math.max(0, 1 - bolt.t / bolt.dur);
            ctx.strokeStyle = `rgba(255, 210, 48, ${a * 0.88})`;
            ctx.lineWidth = 7 * a + 1.8;
            ctx.beginPath();
            ctx.moveTo(bolt.pts[0].x, bolt.pts[0].y);
            for (let i = 1; i < bolt.pts.length; i++) ctx.lineTo(bolt.pts[i].x, bolt.pts[i].y);
            ctx.stroke();

            ctx.strokeStyle = `rgba(255, 255, 255, ${a})`;
            ctx.lineWidth = 2 * a + 0.7;
            ctx.stroke();

            if (bolt.fork) {
              ctx.strokeStyle = `rgba(255, 240, 165, ${a * 0.9})`;
              ctx.lineWidth = 1.4 * a + 0.4;
              ctx.beginPath();
              ctx.moveTo(bolt.fork[0].x, bolt.fork[0].y);
              for (let i = 1; i < bolt.fork.length; i++) ctx.lineTo(bolt.fork[i].x, bolt.fork[i].y);
              ctx.stroke();
            }
          }
          ctx.restore();

          if (dc.flashAlpha > 0.01) {
            ctx.fillStyle = `rgba(255, 242, 185, ${dc.flashAlpha * 0.34})`;
            ctx.fillRect(0, 0, w, h);
          }
        }

        // Draw the flying articulated dragon emerging from the egg above the effects, scaled by form!
        drawRealFlightDragon(pet, pose.x, pose.y, pose.heading, pose.scale, dc.t, pose.intensity, dc.stage || 0);

        // Subtle dark-fantasy metallic English title banner + Evolution Stage tag
        const titleFade = u < 0.14 ? u / 0.14 : u > 0.82 ? Math.max(0, (1 - u) / 0.18) : 1;
        ctx.save();
        ctx.globalAlpha = titleFade;
        const ty = layout.stageH - 22;
        const barGrad = ctx.createLinearGradient(0, ty, w, ty);
        barGrad.addColorStop(0, 'rgba(0,0,0,0)');
        barGrad.addColorStop(0.5, pet.ring);
        barGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.strokeStyle = barGrad;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(36, ty - 19); ctx.lineTo(w - 36, ty - 19); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(36, ty + 16); ctx.lineTo(w - 36, ty + 16); ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.98)';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 18px Georgia, serif';
        const dName = (tr().dragonNames[pet.id] || pet.enName).toUpperCase();
        const fTag = getFormName(dc.stage || 0);
        ctx.fillText(`${dName}  ·  ${fTag}`, w / 2, ty - 1);
        ctx.restore();
      }

      function drawProjectilesAndLightnings() {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const pr of state.projectiles) {
          if (pr.t < 0 || pr.trail.length === 0) continue;
          for (let i = 0; i < pr.trail.length; i++) {
            const p = pr.trail[i];
            const ratio = (i + 1) / pr.trail.length;
            ctx.fillStyle = pr.color;
            ctx.globalAlpha = ratio * 0.75;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4 + ratio * 8, 0, Math.PI * 2);
            ctx.fill();
          }
          const head = pr.trail[pr.trail.length - 1];
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const l of state.lightnings) {
          if (l.t < 0) continue;
          const alpha = 1 - l.t / l.dur;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = l.color;
          ctx.lineWidth = 4.5 * alpha + 1.5;
          ctx.beginPath();
          ctx.moveTo(l.x1, l.y1);
          const segs = 5;
          for (let s = 1; s < segs; s++) {
            const f = s / segs;
            ctx.lineTo(
              l.x1 + (l.x2 - l.x1) * f + (Math.random() - 0.5) * 28,
              l.y1 + (l.y2 - l.y1) * f + (Math.random() - 0.5) * 14
            );
          }
          ctx.lineTo(l.x2, l.y2);
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawOrbs() {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const o of state.orbs) {
          if (o.t < 0 || o.trail.length === 0) continue;
          const isDragonOrb = o.target === 'dragon';
          for (let i = 0; i < o.trail.length; i++) {
            const p = o.trail[i];
            const ratio = (i + 1) / o.trail.length;
            ctx.fillStyle = o.coreColor;
            ctx.globalAlpha = ratio * (isDragonOrb ? 0.72 : 0.65);
            ctx.beginPath(); ctx.arc(p.x, p.y, (isDragonOrb ? 1.5 : 2.2) + ratio * (isDragonOrb ? 3.4 : 5), 0, Math.PI * 2); ctx.fill();
          }
          const h = o.trail[o.trail.length - 1];
          const orbR = isDragonOrb ? 10.5 : 14;
          ctx.globalAlpha = 1;
          const hg = ctx.createRadialGradient(h.x, h.y, 1, h.x, h.y, orbR);
          hg.addColorStop(0, '#FFFFFF');
          hg.addColorStop(0.35, o.color);
          hg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = hg;
          ctx.beginPath(); ctx.arc(h.x, h.y, orbR, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      function drawShockwaves() {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const sw of state.shockwaves) {
          if (sw.t < 0) continue;
          const u = sw.t / sw.dur;
          const ease = 1 - Math.pow(1 - u, 3);
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = (1 - u) * 0.85;
          ctx.lineWidth = Math.max(1.5, 8 * (1 - u));
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r + (sw.maxR - sw.r) * ease, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawParticles() {
        for (const p of state.particles) {
          const u = p.t / p.dur;
          const s = p.size * (1 - u * 0.48);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.pow(1 - u, 1.3);
          ctx.fillStyle = p.color;
          if (p.kind === 'diamond') {
            ctx.globalCompositeOperation = 'lighter';
            ctx.beginPath();
            ctx.moveTo(0, -s * 1.3); ctx.lineTo(s * 0.85, 0); ctx.lineTo(0, s * 1.3); ctx.lineTo(-s * 0.85, 0);
            ctx.closePath(); ctx.fill();
          } else {
            roundRectPath(ctx, -s / 2, -s / 2, s, s, Math.max(1.5, s * 0.24));
            ctx.fill();
          }
          ctx.restore();
        }
      }

      function drawReturningAndDragged() {
        ctx.save();
        try {
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;

          if (state.returning) {
            const r = state.returning;
            const ease = 1 - Math.pow(1 - Math.min(1, r.t), 3);
            const cx = r.x + (r.tx - r.x) * ease;
            const cy = r.y + (r.ty - r.y) * ease;
            const maxDim = Math.max(r.piece.rows, r.piece.cols);
            const endS = Math.min(layout.cellSize * 0.62, (layout.slots[r.slotIndex].w - 20) / maxDim);
            const cs = layout.cellSize + (endS - layout.cellSize) * ease;
            drawPieceAt(r.piece, cx, cy, cs, layout.cellGap * (cs / layout.cellSize), 0.96);
          }

          const drag = state.drag;
          if (!drag) return;
          const liftedSize = layout.cellSize * drag.scale;
          const liftedGap = layout.cellGap * drag.scale;
          const lift = drag.lift || 1;
          // Grounded black drop shadow directly underneath lifted piece (no colored dragon halo)
          const shStep = liftedSize + liftedGap;
          const shOx = drag.lx - (drag.piece.cols * shStep - liftedGap) / 2;
          const shOy = drag.ly - (drag.piece.rows * shStep - liftedGap) / 2 + 12 * lift;
          const shRad = Math.max(4.5, liftedSize * 0.19);
          ctx.save();
          ctx.fillStyle = `rgba(0, 0, 0, ${(0.36 * lift).toFixed(3)})`;
          for (const [dr, dc] of drag.piece.cells) {
            roundRectPath(ctx, shOx + dc * shStep + 2, shOy + dr * shStep + 2, liftedSize - 4, liftedSize - 2, shRad);
            ctx.fill();
          }
          ctx.restore();

          drawPieceAt(drag.piece, drag.lx, drag.ly, liftedSize, liftedGap, 0.98);
        } finally {
          ctx.restore();
        }
      }

      function drawFloatingTexts() {
        for (const ft of state.floatingTexts) {
          const u = ft.t / ft.dur;
          const scale = u < 0.16 ? 0.4 + (u / 0.16) * 0.82 : u < 0.28 ? 1.22 - ((u - 0.16) / 0.12) * 0.22 : 1;
          const alpha = u < 0.65 ? 1 : Math.max(0, 1 - (u - 0.65) / 0.35);
          ctx.save();
          ctx.translate(ft.x, ft.y - u * 48);
          ctx.scale(scale, scale);
          ctx.globalAlpha = alpha;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `900 ${ft.size}px -apple-system, sans-serif`;
          ctx.lineWidth = 5;
          ctx.lineJoin = 'round';
          ctx.strokeStyle = 'rgba(14, 10, 38, 0.9)';
          ctx.strokeText(ft.text, 0, 0);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, 0, 0);
          if (ft.subText) {
            ctx.font = '800 15px -apple-system, sans-serif';
            ctx.lineWidth = 4;
            ctx.strokeText(ft.subText, 0, 24);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(ft.subText, 0, 24);
          }
          ctx.restore();
        }
      }

      function drawAlbumModal() {
        if (state.modal !== 'ALBUM') return;
        const m = layout.albumModal;
        ctx.fillStyle = 'rgba(4, 6, 16, 0.86)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        const mg = ctx.createLinearGradient(m.x, m.y, m.x, m.y + m.h);
        mg.addColorStop(0, '#181E3B');
        mg.addColorStop(1, '#090C1A');
        ctx.fillStyle = mg;
        roundRectPath(ctx, m.x, m.y, m.w, m.h, 18);
        ctx.fill();
        ctx.strokeStyle = 'rgba(216, 182, 102, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#EAD088';
        ctx.font = '900 18px Georgia, serif';
        ctx.fillText('DRAGONS', m.x + 18, m.y + 30);

        // Close X button
        const cb = m.closeBtn;
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath(); ctx.arc(cb.x, cb.y, cb.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cb.x - 5, cb.y - 5); ctx.lineTo(cb.x + 5, cb.y + 5);
        ctx.moveTo(cb.x + 5, cb.y - 5); ctx.lineTo(cb.x - 5, cb.y + 5); ctx.stroke();

        // Clean museum-grade codex: locked silhouettes vs unlocked crests + English name ONLY (zero odds/powers/tiers/counts)
        for (const card of m.cards) {
          const pet = PET_MAP[card.petId];
          const unlocked = Boolean(state.unlockedPets[pet.id]);

          const cg = ctx.createLinearGradient(card.x, card.y, card.x, card.y + card.h);
          cg.addColorStop(0, unlocked ? '#1E2544' : '#101428');
          cg.addColorStop(1, unlocked ? '#0C1022' : '#070914');
          ctx.fillStyle = cg;
          roundRectPath(ctx, card.x, card.y, card.w, card.h, 14);
          ctx.fill();
          ctx.strokeStyle = unlocked ? pet.ring : 'rgba(120, 140, 180, 0.28)';
          ctx.globalAlpha = unlocked ? 0.65 : 0.45;
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.globalAlpha = 1;

          drawMonster(pet.id, card.x + card.w / 2, card.y + card.h * 0.43, Math.min(card.w, card.h) * 0.28, state.time, !unlocked);

          ctx.textAlign = 'center';
          ctx.fillStyle = unlocked ? '#F2F5FA' : 'rgba(165, 180, 210, 0.56)';
          ctx.font = '800 11.5px Georgia, serif';
          ctx.fillText(pet.enName, card.x + card.w / 2, card.y + card.h * 0.83);
        }
        ctx.restore();
      }

      function drawAdminPanel() {
        if (state.modal !== 'ADMIN') return;
        const am = layout.adminModal;
        ctx.fillStyle = 'rgba(2, 4, 12, 0.84)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        const mg = ctx.createLinearGradient(am.x, am.y, am.x, am.y + am.h);
        mg.addColorStop(0, '#1E2438');
        mg.addColorStop(1, '#0B0E18');
        ctx.fillStyle = mg;
        roundRectPath(ctx, am.x, am.y, am.w, am.h, 18);
        ctx.fill();
        ctx.strokeStyle = 'rgba(232, 194, 98, 0.52)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F5D576';
        ctx.font = '900 17px Georgia, serif';
        ctx.fillText('ADMIN PANEL', am.x + 18, am.y + 26);
        ctx.fillStyle = 'rgba(200, 212, 232, 0.7)';
        ctx.font = '700 11px -apple-system, sans-serif';
        ctx.fillText(state.unlimitedGold ? 'Gold: UNLIMITED (∞)' : `Gold: ${fmtNum(state.gold)} G`, am.x + 18, am.y + 46);

        // Close X
        const cb = am.closeBtn;
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath(); ctx.arc(cb.x, cb.y, cb.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cb.x - 5, cb.y - 5); ctx.lineTo(cb.x + 5, cb.y + 5);
        ctx.moveTo(cb.x + 5, cb.y - 5); ctx.lineTo(cb.x - 5, cb.y + 5); ctx.stroke();

        ctx.fillStyle = 'rgba(180, 196, 224, 0.7)';
        ctx.font = '800 9.5px -apple-system, sans-serif';
        ctx.fillText('TEST EVOLUTION FORM', am.x + 14, am.y + 166);
        ctx.fillText('BLOCK STYLE (8)', am.x + 14, am.y + 277);
        ctx.fillText('CAST DRAGON NOW', am.x + 14, am.y + 386);
        ctx.fillText('HERO COSTUMES (ROYAL PASS)', am.x + 14, am.y + 589);

        const hasOwnedCos = Boolean(state.ownedCostumes && ((state.ownedCostumes.helaine && (state.ownedCostumes.helaine.forest_guardian || state.ownedCostumes.helaine.mod_helaine || state.ownedCostumes.helaine.witch_helaine)) || (state.ownedCostumes.ban && (state.ownedCostumes.ban.chef_ban || state.ownedCostumes.ban.rider_ban || state.ownedCostumes.ban.prince))));
        const hasEquippedCos = Boolean(state.equippedCostumes && (state.equippedCostumes.helaine === 'forest_guardian' || state.equippedCostumes.helaine === 'mod_helaine' || state.equippedCostumes.helaine === 'witch_helaine' || state.equippedCostumes.ban === 'chef_ban' || state.equippedCostumes.ban === 'rider_ban' || state.equippedCostumes.ban === 'prince'));

        for (const btn of am.btns) {
          const isInfActive = btn.id === 'toggle_inf' && state.unlimitedGold;
          const isResetAll = btn.id === 'reset_all';
          const isResetCd = btn.id === 'reset_cooldowns';
          const isArenaCap = btn.id === 'test_arena_cap';
          const isResetKeep = btn.id === 'reset_keep_account';
          const isCosUnlock = btn.id === 'unlock_costumes';
          const isCosLock = btn.id === 'lock_costumes';
          const isCosWear = btn.id === 'toggle_equip_costumes';
          const isPassReset = btn.id === 'reset_pass_rewards';
          const isRoyalToggle = btn.id === 'toggle_royal_pass';
          const isStageActive = (btn.id === 'stage_0' || btn.id === 'stage_1' || btn.id === 'stage_2') && state.adminTestStage === btn.stageVal;
          const isStyleBtn = Boolean(btn.blockStyleVal);
          const isStyleActive = isStyleBtn && activeBlockStyle === btn.blockStyleVal;
          const pet = btn.petId ? PET_MAP[btn.petId] : null;
          ctx.fillStyle = isResetAll ? '#6E1824'
            : isResetKeep ? '#8A3412'
            : isArenaCap ? '#4E1D6E'
            : isResetCd ? '#165963'
            : isCosUnlock ? (hasOwnedCos ? '#1D5E3A' : '#5E4712')
            : isCosLock ? '#4A1F2B'
            : isCosWear ? (hasEquippedCos ? '#1A5E63' : '#26314A')
            : isPassReset ? '#6E3B10'
            : isRoyalToggle ? (state.hasRoyalPass ? '#175E42' : '#3A284A')
            : isInfActive ? '#8C6B14'
            : isStageActive ? '#1C6E8F'
            : isStyleActive ? '#26395E'
            : isStyleBtn ? '#12182B'
            : pet ? pet.shellBot : '#1B243D';
          roundRectPath(ctx, btn.x, btn.y, btn.w, btn.h, 9);
          ctx.fill();
          ctx.strokeStyle = isResetAll ? '#FF6B7B'
            : isResetKeep ? '#FFBA66'
            : isArenaCap ? '#C892FF'
            : isResetCd ? '#5CF2E0'
            : isCosUnlock ? (hasOwnedCos ? '#5CE89D' : '#F5C84B')
            : isCosLock ? '#FF7D92'
            : isCosWear ? (hasEquippedCos ? '#5CF2E0' : 'rgba(170, 194, 232, 0.36)')
            : isPassReset ? '#FFBA5C'
            : isRoyalToggle ? (state.hasRoyalPass ? '#5CE89D' : '#C892FF')
            : isInfActive ? '#FFE878'
            : isStageActive ? '#7CF2FF'
            : isStyleActive ? '#FFE066'
            : pet ? pet.ring : 'rgba(170, 194, 232, 0.32)';
          ctx.lineWidth = isInfActive || isStageActive || isResetAll || isResetCd || isArenaCap || isStyleActive || (isCosUnlock && hasOwnedCos) || (isCosWear && hasEquippedCos) || isPassReset || (isRoyalToggle && state.hasRoyalPass) ? 2.0 : 1.1;
          ctx.stroke();

          if (isStyleBtn) {
            const stInfo = BLOCK_STYLES.find((b) => b.id === btn.blockStyleVal);
            const stGem = stInfo ? (GEMS[stInfo.previewGemIdx] || GEMS[0]) : GEMS[0];
            const artImg = stGem ? blockArtImages.get(`${btn.blockStyleVal}_${stGem.id}`) : null;
            const pSize = 20;
            const px = btn.x + 5;
            const py = btn.y + (btn.h - pSize) / 2;
            if (artImg && artImg.complete && artImg.naturalWidth > 0) {
              const prevSmooth = ctx.imageSmoothingEnabled;
              const prevQual = ctx.imageSmoothingQuality;
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              ctx.drawImage(artImg, px, py, pSize, pSize);
              ctx.imageSmoothingEnabled = prevSmooth;
              ctx.imageSmoothingQuality = prevQual;
            } else {
              const spr = stylePreviewSprites.get(btn.blockStyleVal);
              if (spr) {
                const pScale = pSize / spr.size;
                ctx.drawImage(
                  spr.canvas,
                  px - spr.pad * pScale,
                  py - spr.pad * pScale,
                  (spr.size + spr.pad * 2) * pScale,
                  (spr.size + spr.pad * 2 + spr.depth) * pScale
                );
              }
            }
            ctx.textAlign = 'left';
            ctx.fillStyle = isStyleActive ? '#FFE985' : '#DCE6FA';
            ctx.font = '800 8px -apple-system, sans-serif';
            ctx.fillText(btn.label, px + pSize + 4, btn.y + btn.h / 2 + 0.5);
          } else {
            ctx.textAlign = 'center';
            ctx.fillStyle = isResetAll ? '#FFD6DB'
              : isCosUnlock ? (hasOwnedCos ? '#D2FFE6' : '#FFF1BD')
              : isCosLock ? '#FFD6DE'
              : isCosWear ? (hasEquippedCos ? '#D8FFFC' : '#DCE6FA')
              : isPassReset ? '#FFE6BD'
              : isRoyalToggle ? (state.hasRoyalPass ? '#D2FFE6' : '#E8D2FF')
              : isInfActive ? '#FFF9D6'
              : isStageActive ? '#E8FCFF' : '#FFFFFF';
            ctx.font = '800 10px -apple-system, sans-serif';
            const lbl = btn.id === 'toggle_inf'
              ? (state.unlimitedGold ? 'Unlimited: ON' : 'Unlimited: OFF')
              : isCosUnlock
                ? (hasOwnedCos ? 'SKINS: ON' : 'UNLOCK SKINS')
                : isCosWear
                  ? (hasEquippedCos ? 'WORN: ON' : 'WEAR SKINS')
                  : isRoyalToggle
                    ? (state.hasRoyalPass ? 'ROYAL: ON' : 'ROYAL: OFF')
                    : btn.label;
            ctx.fillText(lbl, btn.x + btn.w / 2, btn.y + btn.h / 2 + 0.5);
          }
        }
        ctx.restore();
      }

      function drawHatchRevealModal() {
        if (state.modal !== 'HATCH_REVEAL' || !state.hatchRevealData) return;
        const { pet, isDuplicate, bonusGold, count } = state.hatchRevealData;
        ctx.fillStyle = 'rgba(6, 9, 25, 0.78)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        const cw = Math.min(layout.w - 40, 300);
        const ch = 310;
        const cx = (layout.w - cw) / 2;
        const cy = (layout.h - ch) / 2;

        const cg = ctx.createLinearGradient(cx, cy, cx, cy + ch);
        cg.addColorStop(0, '#2F3B82');
        cg.addColorStop(1, '#121638');
        ctx.fillStyle = cg;
        roundRectPath(ctx, cx, cy, cw, ch, 24);
        ctx.fill();
        ctx.strokeStyle = pet.ring;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Glow behind newly hatched pet
        const spot = ctx.createRadialGradient(layout.w / 2, cy + 124, 6, layout.w / 2, cy + 124, 88);
        spot.addColorStop(0, pet.aura);
        spot.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spot;
        ctx.beginPath(); ctx.arc(layout.w / 2, cy + 124, 88, 0, Math.PI * 2); ctx.fill();

        drawMonster(pet.id, layout.w / 2, cy + 122, 46, state.time, false);

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFE46B';
        ctx.font = '900 17px -apple-system, sans-serif';
        ctx.fillText(isDuplicate ? `+1 HAK (${count}x) · ${pet.tierLabel}` : `YENİ EJDERHA · ${pet.tierLabel}`, layout.w / 2, cy + 36);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 22px -apple-system, sans-serif';
        ctx.fillText(pet.name, layout.w / 2, cy + 198);

        ctx.fillStyle = pet.ring;
        ctx.font = '700 12.5px -apple-system, sans-serif';
        ctx.fillText(pet.shortPower, layout.w / 2, cy + 224);

        ctx.fillStyle = '#FFE46B';
        ctx.font = '800 12px -apple-system, sans-serif';
        ctx.fillText(`+${bonusGold} G · Kullanınca Yumurtaya Döner`, layout.w / 2, cy + 248);

        const bx = cx + 44;
        const bw = cw - 88;
        const by = cy + 266;
        const bh = 32;
        const bg = ctx.createLinearGradient(bx, by, bx, by + bh);
        bg.addColorStop(0, '#44F5A4'); bg.addColorStop(1, '#0BB86E');
        ctx.fillStyle = bg;
        roundRectPath(ctx, bx, by, bw, bh, 12);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 14px -apple-system, sans-serif';
        ctx.fillText('DEVAM ET', layout.w / 2, by + bh / 2 + 1);
        ctx.restore();
      }

      function drawQuestsModal() {
        // Rendered via fantasy HTML overlay (#questsOverlay) in Phase 2
        return;
      }
      function _legacyDrawQuestsModalUnused() {
        if (state.modal !== 'QUESTS_LEGACY') return;
        const qm = layout.questsModal;
        qm.actionBtns = [];

        ctx.fillStyle = 'rgba(4, 6, 16, 0.86)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        const mg = ctx.createLinearGradient(qm.x, qm.y, qm.x, qm.y + qm.h);
        mg.addColorStop(0, '#1B2342');
        mg.addColorStop(1, '#0A0D1C');
        ctx.fillStyle = mg;
        roundRectPath(ctx, qm.x, qm.y, qm.w, qm.h, 18);
        ctx.fill();
        ctx.strokeStyle = 'rgba(222, 190, 102, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F2D678';
        ctx.font = '900 17px Georgia, serif';
        ctx.fillText('GÖREVLER & ROZETLER', qm.x + 18, qm.y + 27);

        // Close X
        const cb = qm.closeBtn;
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath(); ctx.arc(cb.x, cb.y, cb.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cb.x - 5, cb.y - 5); ctx.lineTo(cb.x + 5, cb.y + 5);
        ctx.moveTo(cb.x + 5, cb.y - 5); ctx.lineTo(cb.x - 5, cb.y + 5); ctx.stroke();

        // Tabs
        const drawTab = (rect, label, active) => {
          ctx.fillStyle = active ? '#2C3B72' : 'rgba(12, 16, 34, 0.72)';
          roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 9);
          ctx.fill();
          ctx.strokeStyle = active ? '#FFE074' : 'rgba(150, 174, 224, 0.2)';
          ctx.lineWidth = active ? 1.5 : 1;
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.fillStyle = active ? '#FFE88A' : 'rgba(198, 212, 238, 0.75)';
          ctx.font = '800 11.5px -apple-system, sans-serif';
          ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 0.5);
        };
        drawTab(qm.tabDaily, 'GÜNLÜK', state.questsTab === 'DAILY');
        drawTab(qm.tabBadges, 'ROZETLER', state.questsTab === 'BADGES');

        if (state.questsTab === 'DAILY') {
          // 7-Day Login Streak Card
          const sx = qm.x + 16;
          const sy = qm.y + 92;
          const sw = qm.w - 32;
          ctx.fillStyle = 'rgba(26, 36, 70, 0.78)';
          roundRectPath(ctx, sx, sy, sw, 82, 12);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 220, 120, 0.28)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = '#FFE487';
          ctx.font = '800 11.5px -apple-system, sans-serif';
          ctx.fillText(`GİRİŞ SERİSİ  ·  GÜN ${state.streakDay}/7`, sx + 12, sy + 18);

          const canClaimStreak = state.streakLastClaimDate !== getTodayKey();
          const sb = qm.streakBtn;
          ctx.fillStyle = canClaimStreak ? '#D99E18' : 'rgba(60, 76, 118, 0.55)';
          roundRectPath(ctx, sb.x, sb.y, sb.w, sb.h, 8);
          ctx.fill();
          ctx.textAlign = 'center';
          ctx.fillStyle = canClaimStreak ? '#FFFBE0' : 'rgba(200,212,235,0.55)';
          ctx.font = '800 10.5px -apple-system, sans-serif';
          ctx.fillText(canClaimStreak ? `AL +${STREAK_REWARDS[(state.streakDay - 1) % 7]}G` : 'ALINDI', sb.x + sb.w / 2, sb.y + sb.h / 2 + 0.5);

          // 7 day pills
          const dGap = 4;
          const dW = (sw - 24 - dGap * 6) / 7;
          for (let d = 1; d <= 7; d++) {
            const dx = sx + 12 + (d - 1) * (dW + dGap);
            const dy = sy + 38;
            const past = d < state.streakDay || (d === state.streakDay && !canClaimStreak);
            const today = d === state.streakDay && canClaimStreak;
            ctx.fillStyle = past ? '#145C46' : today ? '#8A6612' : 'rgba(8, 12, 28, 0.65)';
            roundRectPath(ctx, dx, dy, dW, 34, 7);
            ctx.fill();
            ctx.strokeStyle = today ? '#FFE878' : past ? '#45FFA8' : 'rgba(150,174,220,0.2)';
            ctx.lineWidth = today ? 1.6 : 1;
            ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '800 8.5px -apple-system, sans-serif';
            ctx.fillText(`G${d}`, dx + dW / 2, dy + 11);
            ctx.fillStyle = '#FFE478';
            ctx.font = '700 8px -apple-system, sans-serif';
            ctx.fillText(`${STREAK_REWARDS[d - 1]}`, dx + dW / 2, dy + 24);
          }

        } else {
          // 8 Achievements (compact 2-column grid)
          const gx = qm.x + 14;
          const gy = qm.y + 92;
          const colGap = 8;
          const rowGap = 8;
          const cw2 = (qm.w - 28 - colGap) / 2;
          const ch2 = 84;
          ACHIEVEMENTS.forEach((ach, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const ax = gx + col * (cw2 + colGap);
            const ay = gy + row * (ch2 + rowGap);
            const val = Math.min(ach.goal, getStatValue(ach.key));
            const done = val >= ach.goal;
            const claimed = Boolean(state.claimedBadges[ach.id]);

            ctx.fillStyle = claimed ? 'rgba(18, 48, 42, 0.72)' : 'rgba(20, 27, 54, 0.82)';
            roundRectPath(ctx, ax, ay, cw2, ch2, 10);
            ctx.fill();
            ctx.strokeStyle = claimed ? '#45FFA8' : done ? '#FFE066' : 'rgba(140,170,225,0.18)';
            ctx.lineWidth = done && !claimed ? 1.5 : 1;
            ctx.stroke();

            ctx.textAlign = 'left';
            ctx.fillStyle = claimed ? '#98FFD0' : '#FFFFFF';
            ctx.font = '800 10.5px -apple-system, sans-serif';
            ctx.fillText(ach.title, ax + 9, ay + 16);
            ctx.fillStyle = 'rgba(195,210,238,0.68)';
            ctx.font = '600 9px -apple-system, sans-serif';
            ctx.fillText(`${ach.desc} (${val}/${ach.goal})`, ax + 9, ay + 32);

            // Progress bar
            ctx.fillStyle = 'rgba(6, 9, 22, 0.8)';
            roundRectPath(ctx, ax + 9, ay + 44, cw2 - 18, 6, 3);
            ctx.fill();
            if (val > 0) {
              ctx.fillStyle = done ? '#45FFA8' : '#5EA8FF';
              roundRectPath(ctx, ax + 9, ay + 44, Math.max(6, (cw2 - 18) * (val / ach.goal)), 6, 3);
              ctx.fill();
            }

            const bx = ax + 9;
            const by = ay + 56;
            const bw = cw2 - 18;
            const bh = 21;
            ctx.fillStyle = claimed ? 'rgba(20, 72, 56, 0.5)' : done ? '#D99E18' : 'rgba(38, 48, 82, 0.55)';
            roundRectPath(ctx, bx, by, bw, bh, 6);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.fillStyle = claimed ? '#79E6B3' : done ? '#FFFBE0' : '#FFE487';
            ctx.font = '800 9.5px -apple-system, sans-serif';
            ctx.fillText(claimed ? '✓ TAMAMLANDI' : done ? `ÖDÜLÜ AL +${ach.reward}G` : `+${ach.reward} G`, bx + bw / 2, by + bh / 2 + 0.5);
            if (done && !claimed) qm.actionBtns.push({ kind: 'badge', idx, x: bx, y: by, w: bw, h: bh });
          });
        }
        ctx.restore();
      }

      function drawLevelWinModal() {
        if (state.modal !== 'LEVEL_WIN') return;
        ctx.fillStyle = 'rgba(4, 8, 22, 0.82)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        const cw = Math.min(layout.w - 40, 310);
        const ch = 268;
        const cx = (layout.w - cw) / 2;
        const cy = (layout.h - ch) / 2;

        const cg = ctx.createLinearGradient(cx, cy, cx, cy + ch);
        cg.addColorStop(0, '#2A3F7A');
        cg.addColorStop(1, '#101836');
        ctx.fillStyle = cg;
        roundRectPath(ctx, cx, cy, cw, ch, 22);
        ctx.fill();
        ctx.strokeStyle = '#FFE074';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFE678';
        ctx.font = '900 22px Georgia, serif';
        ctx.fillText(`BÖLÜM ${state.currentLevel} TAMAM!`, layout.w / 2, cy + 44);

        // 3 Golden Stars
        for (let i = -1; i <= 1; i++) {
          const sx = layout.w / 2 + i * 44;
          const sy = cy + 92 - (i === 0 ? 10 : 0);
          ctx.fillStyle = '#FFD94D';
          ctx.strokeStyle = '#FFF7C2';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let p = 0; p < 10; p++) {
            const ang = (p * Math.PI) / 5 - Math.PI / 2;
            const rad = p % 2 === 0 ? (i === 0 ? 19 : 15) : (i === 0 ? 8.5 : 6.5);
            const px = sx + Math.cos(ang) * rad;
            const py = sy + Math.sin(ang) * rad;
            if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.fillStyle = '#E8F2FF';
        ctx.font = '800 15px -apple-system, sans-serif';
        ctx.fillText(`+${state.levelReward} G  KAZANDIN`, layout.w / 2, cy + 148);
        ctx.fillStyle = 'rgba(200,220,255,0.75)';
        ctx.font = '700 12px -apple-system, sans-serif';
        ctx.fillText(`Skor: ${fmtNum(state.score)}`, layout.w / 2, cy + 174);

        const bx = cx + 32;
        const bw = cw - 64;
        const by = cy + 200;
        const bh = 48;
        layout.levelWinBtn = { x: bx, y: by, w: bw, h: bh };
        const bg = ctx.createLinearGradient(bx, by, bx, by + bh);
        bg.addColorStop(0, '#45FFA8'); bg.addColorStop(1, '#0BB86E');
        ctx.fillStyle = bg;
        roundRectPath(ctx, bx, by, bw, bh, 14);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 16px -apple-system, sans-serif';
        ctx.fillText(`BÖLÜM ${state.currentLevel + 1}  →`, layout.w / 2, by + bh / 2 + 1);
        ctx.restore();
      }

      function drawOnboardingHand() {
        const isGuidedIntro = state.introPhase === 'GUIDED';
        if ((!isGuidedIntro && state.tutorialDone) || !state.hintMove || state.drag || state.modal !== 'NONE') return;
        const hm = state.hintMove;
        const slot = layout.slots[hm.slotIndex];
        const piece = state.tray[hm.slotIndex];
        if (!slot || !piece || piece.used) return;

        const isTouchPointer = _IS_MOBILE_TOUCH || (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
        const pieceBelowOff = Math.round(layout.cellSize * ((piece.rows || 1) * 0.5) + 18);

        const drawPointerIcon = (tipX, tipY) => {
          ctx.save();
          ctx.translate(tipX, tipY);
          if (isTouchPointer) {
            // Stylized pointing hand/finger icon anchored at the fingertip (0, 0)
            ctx.fillStyle = 'rgba(8, 12, 26, 0.42)';
            ctx.beginPath();
            ctx.ellipse(3, 28, 11, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFDF7';
            ctx.strokeStyle = '#182046';
            ctx.lineWidth = 2.0;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.beginPath();
            // Index finger pointing upward
            ctx.moveTo(-3.2, 12);
            ctx.lineTo(-3.2, 2.5);
            ctx.quadraticCurveTo(-3.2, -1.2, 0.3, -1.2);
            ctx.quadraticCurveTo(3.8, -1.2, 3.8, 2.5);
            ctx.lineTo(3.8, 11.2);
            // Curled middle finger knuckle
            ctx.quadraticCurveTo(5.6, 9.2, 7.6, 10.6);
            ctx.quadraticCurveTo(8.8, 11.5, 8.6, 13.4);
            // Curled ring finger knuckle
            ctx.quadraticCurveTo(10.4, 11.8, 12.1, 13.2);
            ctx.quadraticCurveTo(13.2, 14.2, 12.9, 16.0);
            // Curled pinky + outer palm curve
            ctx.quadraticCurveTo(14.5, 15.0, 15.6, 16.6);
            ctx.quadraticCurveTo(16.6, 18.6, 15.2, 22.8);
            ctx.quadraticCurveTo(13.8, 27.0, 9.4, 28.4);
            // Base of palm to thumb
            ctx.lineTo(-2.6, 28.4);
            ctx.quadraticCurveTo(-6.8, 27.4, -8.8, 22.8);
            ctx.lineTo(-10.8, 17.6);
            ctx.quadraticCurveTo(-11.4, 15.4, -9.2, 14.4);
            ctx.quadraticCurveTo(-7.2, 13.8, -5.6, 16.0);
            ctx.lineTo(-3.2, 18.2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Subtle fingernail & knuckle crease lines for crisp readability
            ctx.fillStyle = 'rgba(220, 232, 255, 0.85)';
            roundRectPath(ctx, -2.0, 0.6, 4.4, 4.1, 1.8);
            ctx.fill();
            ctx.strokeStyle = 'rgba(24, 32, 70, 0.36)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(4.1, 12.5); ctx.lineTo(4.1, 17.2);
            ctx.moveTo(8.3, 13.8); ctx.lineTo(8.0, 18.1);
            ctx.moveTo(12.2, 16.0); ctx.lineTo(11.6, 19.6);
            ctx.stroke();
          } else {
            // Crisp stylized pointer arrow for desktop mouse users
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#182046';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(5, 23);
            ctx.lineTo(12, 17);
            ctx.lineTo(20, 15);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        };

        const needsRot = Boolean(isGuidedIntro && piece.rotatable && piece.requiresRotate);
        if (needsRot) {
          const pulse = 0.5 + 0.5 * Math.sin(state.time * 6.5);
          const tapOff = Math.sin(state.time * 6.5) * 4;
          const rx = slot.cx;
          const ry = slot.cy;
          const handY = Math.min(layout.h - 34, ry + Math.min(34, pieceBelowOff)) + tapOff;
          ctx.save();
          // Golden rotating arrow ring around the block
          const ringR = Math.max(28, layout.cellSize * 0.92);
          ctx.strokeStyle = `rgba(255, 224, 102, ${0.72 + pulse * 0.28})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(rx, ry, ringR, -Math.PI * 0.72 + state.time * 1.4, Math.PI * 0.45 + state.time * 1.4);
          ctx.stroke();
          // Arrowhead at leading end of arc
          const tipA = Math.PI * 0.45 + state.time * 1.4;
          const ax = rx + Math.cos(tipA) * ringR;
          const ay = ry + Math.sin(tipA) * ringR;
          ctx.fillStyle = '#FFE880';
          ctx.beginPath();
          ctx.moveTo(ax + Math.cos(tipA + 1.55) * 7, ay + Math.sin(tipA + 1.55) * 7);
          ctx.lineTo(ax + Math.cos(tipA - 0.55) * 6, ay + Math.sin(tipA - 0.55) * 6);
          ctx.lineTo(ax + Math.cos(tipA - 2.35) * 6, ay + Math.sin(tipA - 2.35) * 6);
          ctx.closePath();
          ctx.fill();
          // Tapping pulse circle + finger icon tucked cleanly below the block
          const ringY = Math.min(layout.h - 38, ry + Math.min(30, pieceBelowOff));
          ctx.strokeStyle = '#FFF3B0';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(rx, ringY, 12 + pulse * 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 240, 168, 0.24)';
          ctx.fill();
          drawPointerIcon(rx, handY);
          ctx.restore();
          return;
        }

        const target = cellCenter(hm.r + (piece.rows - 1) / 2, hm.c + (piece.cols - 1) / 2);
        const u = (state.time * (isGuidedIntro ? 0.72 : 0.65)) % 1;
        const moveU = Math.max(0, Math.min(1, (u - 0.12) / 0.68));
        const ease = moveU < 0.5 ? 2 * moveU * moveU : 1 - Math.pow(-2 * moveU + 2, 2) / 2;
        const hx = slot.cx + (target.x - slot.cx) * ease;
        const rawHy = slot.cy + (target.y - slot.cy) * ease - Math.sin(ease * Math.PI) * 28 + pieceBelowOff;
        const hy = Math.min(layout.h - 34, rawHy);
        const alpha = u < 0.12 ? u / 0.12 : u > 0.85 ? (1 - u) / 0.15 : 1;

        ctx.save();
        ctx.globalAlpha = (isGuidedIntro ? 0.98 : 0.9) * alpha;
        // Glowing touch ring positioned below the piece so the piece stays unobstructed
        ctx.strokeStyle = isGuidedIntro ? '#FFF09E' : '#FFE478';
        ctx.lineWidth = isGuidedIntro ? 2.8 : 2.3;
        if (isGuidedIntro && !_IS_MOBILE_TOUCH) {
          ctx.shadowColor = 'rgba(255, 224, 102, 0.95)';
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(hx, hy, (isGuidedIntro ? 14 : 12) + Math.sin(state.time * 8) * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = isGuidedIntro ? 'rgba(255, 240, 168, 0.30)' : 'rgba(255, 240, 168, 0.22)';
        ctx.fill();
        ctx.shadowBlur = 0;
        drawPointerIcon(hx, hy);
        ctx.restore();
      }

      function drawToast() {
        // Top drop-down toast disabled — notifications now live inside the Notifications menu
        return;
        const u = state.toast.t / state.toast.dur;
        const slide = u < 0.14 ? u / 0.14 : u > 0.84 ? (1 - u) / 0.16 : 1;
        const tw = Math.min(layout.w - 32, 290);
        const th = 44;
        const tx = (layout.w - tw) / 2;
        const ty = -th + slide * (th + 10);

        ctx.save();
        ctx.fillStyle = 'rgba(22, 30, 58, 0.95)';
        roundRectPath(ctx, tx, ty, tw, th, 12);
        ctx.fill();
        ctx.strokeStyle = '#FFE066';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFE678';
        ctx.font = '900 11.5px -apple-system, sans-serif';
        ctx.fillText(state.toast.title, layout.w / 2, ty + 16);
        ctx.fillStyle = '#D8E8FF';
        ctx.font = '700 10px -apple-system, sans-serif';
        ctx.fillText(state.toast.sub, layout.w / 2, ty + 31);
        ctx.restore();
      }

      function drawGameOverElementIcon(x, y, petId, accent, light) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = accent;
        if (petId === 'fire_dragon') {
          // AAA layered roaring flame with asymmetric tongues & incandescent core
          ctx.shadowColor = 'rgba(255, 68, 28, 0.58)';
          ctx.shadowBlur = 6;
          const fg = ctx.createLinearGradient(0, -6.8, 0, 6.2);
          fg.addColorStop(0, '#FF2040');
          fg.addColorStop(0.45, '#F52B2B');
          fg.addColorStop(0.85, '#FF6A14');
          fg.addColorStop(1, '#CC1028');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.moveTo(0, 6.2);
          ctx.bezierCurveTo(3.8, 6.2, 5.7, 3.4, 5.1, -0.4);
          ctx.bezierCurveTo(4.8, -1.9, 4.1, -2.6, 3.6, -2.9);
          ctx.bezierCurveTo(3.5, -1.4, 2.7, -0.6, 2.1, -0.9);
          ctx.bezierCurveTo(2.7, -3.2, 1.9, -5.6, 0.1, -6.9);
          ctx.bezierCurveTo(-0.3, -4.5, -1.7, -3.2, -2.2, -1.5);
          ctx.bezierCurveTo(-2.8, -2.0, -3.3, -2.6, -3.5, -3.2);
          ctx.bezierCurveTo(-5.4, -0.8, -5.7, 3.3, -2.8, 5.5);
          ctx.bezierCurveTo(-1.8, 6.1, -0.9, 6.2, 0, 6.2);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;

          // Inner blazing amber-orange tongue
          const mg = ctx.createLinearGradient(0, -2.4, 0, 5.4);
          mg.addColorStop(0, '#FFD43B');
          mg.addColorStop(0.6, '#FF8A14');
          mg.addColorStop(1, '#FF4D1A');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.moveTo(0, 5.4);
          ctx.bezierCurveTo(2.6, 5.3, 3.4, 3.0, 2.7, 0.6);
          ctx.bezierCurveTo(2.2, 1.3, 1.6, 1.4, 1.2, 0.9);
          ctx.bezierCurveTo(1.5, -0.8, 0.9, -2.2, -0.1, -2.9);
          ctx.bezierCurveTo(-0.7, -1.2, -1.7, -0.2, -2.1, 1.4);
          ctx.bezierCurveTo(-2.7, 3.6, -1.6, 5.3, 0, 5.4);
          ctx.closePath();
          ctx.fill();

          // White-gold hot core
          const cg = ctx.createLinearGradient(0, 1.2, 0, 4.9);
          cg.addColorStop(0, '#FFFDF0');
          cg.addColorStop(1, '#FFE26A');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.moveTo(0, 4.8);
          ctx.bezierCurveTo(1.4, 4.7, 1.8, 3.4, 1.1, 2.1);
          ctx.bezierCurveTo(0.6, 1.3, 0.1, 0.9, -0.1, 0.6);
          ctx.bezierCurveTo(-0.9, 1.7, -1.5, 3.0, -1.0, 4.1);
          ctx.bezierCurveTo(-0.7, 4.6, -0.4, 4.8, 0, 4.8);
          ctx.closePath();
          ctx.fill();
        } else if (petId === 'earth_dragon') {
          // AAA sculpted two-tone emerald leaf with curved stem & luminous veins
          ctx.shadowColor = 'rgba(28, 224, 122, 0.45)';
          ctx.shadowBlur = 5.5;

          // Short curved wooden-emerald stem
          ctx.strokeStyle = '#14A85C';
          ctx.lineWidth = 1.45;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-3.4, 3.5);
          ctx.quadraticCurveTo(-4.7, 4.8, -5.6, 5.9);
          ctx.stroke();

          // Full leaf outer silhouette (sunlit upper-left half)
          const lgTop = ctx.createLinearGradient(-4.5, 4.0, 5.2, -5.6);
          lgTop.addColorStop(0, '#10A85B');
          lgTop.addColorStop(0.5, '#34EE8E');
          lgTop.addColorStop(1, '#B8FFD6');
          ctx.fillStyle = lgTop;
          ctx.beginPath();
          ctx.moveTo(-3.8, 3.8);
          ctx.bezierCurveTo(-6.3, -0.8, -3.1, -5.5, 5.4, -5.7);
          ctx.quadraticCurveTo(0.8, -0.8, -3.8, 3.8);
          ctx.closePath();
          ctx.fill();

          // Shaded lower-right faceted half
          const lgBot = ctx.createLinearGradient(-3.5, 3.8, 5.4, -5.7);
          lgBot.addColorStop(0, '#096B3A');
          lgBot.addColorStop(0.55, '#11B862');
          lgBot.addColorStop(1, '#4FF5A0');
          ctx.fillStyle = lgBot;
          ctx.beginPath();
          ctx.moveTo(-3.8, 3.8);
          ctx.bezierCurveTo(1.2, 6.2, 5.8, 2.2, 5.4, -5.7);
          ctx.quadraticCurveTo(0.8, -0.8, -3.8, 3.8);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;

          // Subtle glossy upper rim highlight
          ctx.strokeStyle = 'rgba(232, 255, 242, 0.72)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(-3.7, 1.3);
          ctx.bezierCurveTo(-3.8, -2.1, -1.2, -4.3, 3.0, -4.8);
          ctx.stroke();

          // Crisp luminous central midrib & delicate side veins
          ctx.strokeStyle = '#E6FFF1';
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          ctx.moveTo(-3.6, 3.6);
          ctx.quadraticCurveTo(0.8, -0.8, 4.1, -4.4);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(218, 255, 235, 0.72)';
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(-0.8, 0.8);
          ctx.lineTo(-1.8, -1.4);
          ctx.moveTo(0.6, -0.6);
          ctx.lineTo(2.4, 0.1);
          ctx.moveTo(1.5, -1.6);
          ctx.lineTo(0.7, -3.2);
          ctx.stroke();
        } else if (petId === 'lightning_dragon') {
          ctx.beginPath();
          ctx.moveTo(1.2, -6.5);
          ctx.lineTo(-4.0, 0.6);
          ctx.lineTo(-0.3, 0.6);
          ctx.lineTo(-1.4, 6.5);
          ctx.lineTo(4.2, -0.8);
          ctx.lineTo(0.4, -0.8);
          ctx.closePath();
          ctx.fill();
        } else if (petId === 'air_dragon') {
          // AAA luminous multi-ribbon wind swirl emblem with crisp spiral curls
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          const drawWindPaths = (scaleW, stroke) => {
            ctx.strokeStyle = stroke;
            // Upper sweeping breeze curling upward-right
            ctx.lineWidth = 1.45 * scaleW;
            ctx.beginPath();
            ctx.moveTo(-5.2, -1.4);
            ctx.bezierCurveTo(-2.1, -1.4, 0.8, -1.4, 2.2, -2.5);
            ctx.bezierCurveTo(3.4, -3.5, 2.9, -5.2, 1.4, -5.2);
            ctx.bezierCurveTo(0.5, -5.2, -0.1, -4.6, 0.0, -3.9);
            ctx.stroke();

            // Main central gust curling gracefully downward-right
            ctx.lineWidth = 1.65 * scaleW;
            ctx.beginPath();
            ctx.moveTo(-6.0, 1.1);
            ctx.bezierCurveTo(-2.2, 1.1, 2.2, 1.1, 4.1, 1.5);
            ctx.bezierCurveTo(5.9, 1.9, 6.0, 4.4, 4.0, 5.0);
            ctx.bezierCurveTo(2.7, 5.4, 1.6, 4.6, 1.7, 3.6);
            ctx.stroke();

            // Sleek lower slipstream accent
            ctx.lineWidth = 1.2 * scaleW;
            ctx.beginPath();
            ctx.moveTo(-4.0, 3.6);
            ctx.bezierCurveTo(-2.0, 3.6, -0.4, 3.5, 0.5, 4.2);
            ctx.stroke();
          };

          // Soft icy sky aura pass
          ctx.shadowColor = 'rgba(162, 218, 255, 0.65)';
          ctx.shadowBlur = 5.5;
          drawWindPaths(1.38, 'rgba(130, 198, 248, 0.42)');
          ctx.shadowBlur = 0;

          // Silver-ice mid pass
          const wg = ctx.createLinearGradient(-6, -5, 6, 5);
          wg.addColorStop(0, '#CFE8FF');
          wg.addColorStop(0.5, '#F2F9FF');
          wg.addColorStop(1, '#A9D2F5');
          drawWindPaths(1.0, wg);

          // Razor-crisp bright white pearl core highlight
          drawWindPaths(0.46, '#FFFFFF');
        } else {
          // Water dragon droplet (default)
          ctx.beginPath();
          ctx.moveTo(0, -6.4);
          ctx.bezierCurveTo(4.4, -1.0, 4.9, 3.2, 0, 6.1);
          ctx.bezierCurveTo(-4.9, 3.2, -4.4, -1.0, 0, -6.4);
          ctx.fill();
          ctx.fillStyle = light;
          ctx.beginPath();
          ctx.ellipse(-1.4, 1.4, 1.1, 2.0, -0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function drawDoubleGoldPill(x, y, w, h, r) {
        // Outer metallic gold ring
        const og = ctx.createLinearGradient(x, y, x, y + h);
        og.addColorStop(0, '#FFF1B8');
        og.addColorStop(0.28, '#D7B04D');
        og.addColorStop(0.65, '#A97E25');
        og.addColorStop(1, '#E6C260');
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = og;
        roundRectPath(ctx, x, y, w, h, r);
        ctx.fill();
        ctx.restore();

        // Thin dark recessed groove between the two gold borders
        const g1 = 2.0;
        ctx.fillStyle = '#18140C';
        roundRectPath(ctx, x + g1, y + g1, w - g1 * 2, h - g1 * 2, Math.max(2, r - g1));
        ctx.fill();

        // Inner metallic gold ring
        const g2 = 3.1;
        const ig = ctx.createLinearGradient(x, y + g2, x, y + h - g2);
        ig.addColorStop(0, '#FFF6C8');
        ig.addColorStop(0.5, '#C99B35');
        ig.addColorStop(1, '#F2D378');
        ctx.fillStyle = ig;
        roundRectPath(ctx, x + g2, y + g2, w - g2 * 2, h - g2 * 2, Math.max(2, r - g2));
        ctx.fill();

        // Return inner fill bounds
        const pad = 4.5;
        return { x: x + pad, y: y + pad, w: w - pad * 2, h: h - pad * 2, r: Math.max(2, r - pad) };
      }

      function drawFilmstripVideoIcon(x, cy, color) {
        const w = 19;
        const h = 14;
        const y = cy - h / 2;
        ctx.save();
        ctx.fillStyle = color;
        roundRectPath(ctx, x, y, w, h, 2.2);
        ctx.fill();

        // Sprocket holes along left and right edges (matching reference icon)
        ctx.fillStyle = '#EAF2FF';
        const holeW = 2.1;
        const holeH = 2.1;
        const ys = [y + 2.0, y + 5.95, y + 9.9];
        for (let i = 0; i < ys.length; i++) {
          roundRectPath(ctx, x + 1.8, ys[i], holeW, holeH, 0.5);
          ctx.fill();
          roundRectPath(ctx, x + w - 1.8 - holeW, ys[i], holeW, holeH, 0.5);
          ctx.fill();
        }

        // Centered white play triangle
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(x + 7.4, cy - 3.3);
        ctx.lineTo(x + 7.4, cy + 3.3);
        ctx.lineTo(x + 12.9, cy);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      function drawMiniGoldCoin(cx, cy, r) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.shadowColor = 'rgba(255, 208, 64, 0.45)';
        ctx.shadowBlur = 6;
        if (dragonCoinImg && dragonCoinImg.complete && dragonCoinImg.naturalWidth > 0) {
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(dragonCoinImg, -r, -r, r * 2, r * 2);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(255, 226, 132, 0.65)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.restore();
          return;
        }
        // Fallback vector coin if image not ready yet
        const rg = ctx.createLinearGradient(-r, -r, r, r);
        rg.addColorStop(0, '#FFF5B8');
        rg.addColorStop(0.45, '#EBB83E');
        rg.addColorStop(1, '#9E6B0C');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Inner recessed gold face
        const ir = r * 0.72;
        const ig = ctx.createRadialGradient(-ir * 0.3, -ir * 0.35, 0.5, 0, 0, ir);
        ig.addColorStop(0, '#FFF9CC');
        ig.addColorStop(0.55, '#F5C142');
        ig.addColorStop(1, '#BD8212');
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.arc(0, 0, ir, 0, Math.PI * 2);
        ctx.fill();

        // Crisp inner bevel ring
        ctx.strokeStyle = 'rgba(130, 82, 0, 0.52)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(0, 0, ir, 0, Math.PI * 2);
        ctx.stroke();

        // Center diamond glint
        ctx.fillStyle = '#FFF7CE';
        ctx.beginPath();
        ctx.moveTo(0, -ir * 0.46);
        ctx.lineTo(ir * 0.32, 0);
        ctx.lineTo(0, ir * 0.46);
        ctx.lineTo(-ir * 0.32, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      function drawGameOverModal() {
        if (state.modal !== 'GAME_OVER') return;
        const t = tr();
        ctx.fillStyle = 'rgba(4, 6, 18, 0.86)';
        ctx.fillRect(0, 0, layout.w, layout.h);

        if (!state.goAnim) startGameOverAnim();
        const ga = state.goAnim;

        const adsAvailable = state.adRevivesUsed < 2;
        const hasReviveToken = state.freeRevives > 0;
        const extraBtns = (hasReviveToken ? 1 : 0) + (adsAvailable ? 1 : (!hasReviveToken ? 1 : 0));

        const earnedEntries = (ga && Array.isArray(ga.entries)) ? ga.entries : [];
        const totalRunExp = earnedEntries.length > 0
          ? earnedEntries.reduce((sum, e) => sum + (e.isOwned ? e.gain : 0), 0)
          : Math.max(0, Math.round(Number(state.runDragonExp) || 0));
        layout.goUnlockBtns = [];

        const cw = Math.min(layout.w - 28, 344);
        const padX = 18;
        const innerW = cw - padX * 2;
        const topPad = 76;
        const scoreBoxH = 74;
        const multiRow = earnedEntries.length > 0;
        const expHeaderH = 23;
        const expRowH = 34;
        const expBoxH = multiRow ? (expHeaderH + earnedEntries.length * expRowH + 8) : 60;
        const secH = 46;
        const primH = 48;
        const secGap = 11;
        const bottomPad = 18;
        const summaryTopGap = 19;
        const summaryBotGap = 19;
        const buttonsH = extraBtns * (secH + secGap) + primH;
        const ch = Math.min(layout.h - 14, topPad + scoreBoxH + 18 + expBoxH + summaryTopGap + summaryBotGap + buttonsH + bottomPad);

        const cx = (layout.w - cw) / 2;
        const cy = Math.max(7, (layout.h - ch) / 2);
        const midX = layout.w / 2;

        // Royal navy panel with golden rim + corner filigree accents
        ctx.save();
        const cg = ctx.createLinearGradient(cx, cy, cx, cy + ch);
        cg.addColorStop(0, '#12193d');
        cg.addColorStop(0.5, '#0b1029');
        cg.addColorStop(1, '#050816');
        ctx.fillStyle = cg;
        roundRectPath(ctx, cx, cy, cw, ch, 22);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 224, 130, 0.62)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Subtle inner corner curves in royal gold
        const fc = 16;
        ctx.strokeStyle = 'rgba(255, 224, 130, 0.34)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + 8, cy + 8 + fc); ctx.quadraticCurveTo(cx + 8, cy + 8, cx + 8 + fc, cy + 8);
        ctx.moveTo(cx + cw - 8 - fc, cy + 8); ctx.quadraticCurveTo(cx + cw - 8, cy + 8, cx + cw - 8, cy + 8 + fc);
        ctx.moveTo(cx + 8, cy + ch - 8 - fc); ctx.quadraticCurveTo(cx + 8, cy + ch - 8, cx + 8 + fc, cy + ch - 8);
        ctx.moveTo(cx + cw - 8 - fc, cy + ch - 8); ctx.quadraticCurveTo(cx + cw - 8, cy + ch - 8, cx + cw - 8, cy + ch - 8 - fc);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Metallic gold Cinzel title
        ctx.font = '900 26px "Cinzel", Georgia, serif';
        const titleGrad = ctx.createLinearGradient(0, cy + 18, 0, cy + 48);
        titleGrad.addColorStop(0, '#FFF7CC');
        titleGrad.addColorStop(0.5, '#F5C85B');
        titleGrad.addColorStop(1, '#B88424');
        ctx.fillStyle = titleGrad;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
        ctx.shadowBlur = 8;
        ctx.fillText(t.gameOver, midX, cy + 34);
        ctx.shadowBlur = 0;

        ctx.font = '600 11.5px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillStyle = adsAvailable ? 'rgba(220, 232, 255, 0.82)' : '#FFADBA';
        ctx.fillText(adsAvailable ? t.noMoves : t.adLimitReached, midX, cy + 58);

        // Score & Best inset card with overlapping badge on bottom border
        const px = cx + padX;
        const py = cy + topPad;
        ctx.fillStyle = 'rgba(3, 6, 18, 0.84)';
        roundRectPath(ctx, px, py, innerW, scoreBoxH, 14);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 218, 128, 0.42)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Vertical divider between Score and Best
        ctx.strokeStyle = 'rgba(255, 224, 130, 0.34)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(midX, py + 15);
        ctx.lineTo(midX, py + scoreBoxH - 18);
        ctx.stroke();

        ctx.font = '700 10.5px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillStyle = 'rgba(210, 224, 255, 0.86)';
        ctx.fillText(t.score, midX - innerW / 4, py + 20);
        ctx.fillStyle = '#FFE487';
        ctx.fillText(t.best, midX + innerW / 4, py + 20);

        ctx.font = '900 24px "Cinzel", Georgia, serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(fmtNum(Math.round(state.score)), midX - innerW / 4, py + 45);
        const bestGrad = ctx.createLinearGradient(0, py + 30, 0, py + 58);
        bestGrad.addColorStop(0, '#FFF6C8');
        bestGrad.addColorStop(1, '#E5B242');
        ctx.fillStyle = bestGrad;
        ctx.fillText(fmtNum(Math.round(state.bestScore)), midX + innerW / 4, py + 45);

        // Overlapping NEW BEST / gap pill on bottom border — show gap ONLY if score >= 70% of Best!
        const bestAtStart = Math.max(0, Number(state.runBestAtStart) || 0);
        const bestRef = Math.max(bestAtStart, Number(state.bestScore) || 0);
        const isNewBest = state.score > 0 && state.score >= bestAtStart && state.score >= state.bestScore;
        const gap = Math.max(0, state.bestScore - state.score);
        const showBestGapPill = !isNewBest && bestRef > 0 && state.score >= bestRef * 0.70;
        if (isNewBest || showBestGapPill) {
          const pillText = isNewBest ? `★ ${t.goNewBest}` : t.goBestGap(fmtNum(gap));
          ctx.font = '800 10.5px "Plus Jakarta Sans", -apple-system, sans-serif';
          const pillW = Math.min(innerW - 24, Math.max(118, ctx.measureText(pillText).width + 26));
          const pillH = 22;
          const pillX = midX - pillW / 2;
          const pillY = py + scoreBoxH - pillH / 2;
          ctx.save();
          if (isNewBest) {
            if (!REDUCED_MOTION) {
              ctx.shadowColor = 'rgba(255, 214, 92, 0.55)';
              ctx.shadowBlur = 10;
            }
            const nbGrad = ctx.createLinearGradient(pillX, pillY, pillX, pillY + pillH);
            nbGrad.addColorStop(0, '#FFF1A8');
            nbGrad.addColorStop(0.55, '#E4B13E');
            nbGrad.addColorStop(1, '#B88016');
            ctx.fillStyle = nbGrad;
            roundRectPath(ctx, pillX, pillY, pillW, pillH, 11);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(255, 248, 210, 0.78)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = '#241600';
          } else {
            ctx.fillStyle = '#101836';
            roundRectPath(ctx, pillX, pillY, pillW, pillH, 11);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 218, 128, 0.52)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = '#FFE496';
          }
          ctx.fillText(pillText, midX, pillY + pillH / 2 + 0.5);
          ctx.restore();
        }

        // Dynamic element theme matching GEMS palette
        const ELEM_THEME = {
          fire_dragon:      { main: '#F0183A', bright: '#FF6B81', light: '#FFD1DA', border: 'rgba(240, 24, 58, 0.44)' },
          water_dragon:     { main: '#148FFF', bright: '#45E6FF', light: '#D8F2FF', border: 'rgba(69, 210, 255, 0.42)' },
          earth_dragon:     { main: '#14CF6E', bright: '#52F5A2', light: '#D8FFEA', border: 'rgba(69, 255, 168, 0.42)' },
          lightning_dragon: { main: '#E6B800', bright: '#FFE659', light: '#FFFBD1', border: 'rgba(255, 224, 102, 0.46)' },
          air_dragon:       { main: '#92B1CC', bright: '#DCEEFF', light: '#FFFFFF', border: 'rgba(205, 226, 244, 0.46)' }
        };

        const dy = py + scoreBoxH + 18;
        ctx.fillStyle = 'rgba(4, 8, 22, 0.80)';
        roundRectPath(ctx, px, dy, innerW, expBoxH, 13);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 218, 128, 0.36)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const milestones = [10, 25, 50];
        const ebw = innerW - 28;
        const ebx = px + 14;

        const drawHoloMaxBar = (bx, by, bw, bh, rad, phaseOffset = 0) => {
          const phase = REDUCED_MOTION ? 0 : ((state.time * 0.36 + phaseOffset) % 1);
          const pulse = REDUCED_MOTION ? 0.5 : (0.5 + 0.5 * Math.sin(state.time * 2.8 + phaseOffset * 6.283));
          ctx.save();
          // Outer diamond-holo glow (cyan -> lavender matching stage-legend album cards)
          if (!REDUCED_MOTION) {
            ctx.shadowColor = pulse > 0.5 ? 'rgba(130, 244, 255, 0.80)' : 'rgba(200, 146, 255, 0.72)';
            ctx.shadowBlur = 7 + pulse * 3;
          }
          // Full-width holographic prism gradient
          const span = bw * 1.65;
          const gx0 = bx - phase * span * 0.6;
          const holoG = ctx.createLinearGradient(gx0, by, gx0 + span, by);
          holoG.addColorStop(0.00, '#5ef2ff');
          holoG.addColorStop(0.16, '#e8ffff');
          holoG.addColorStop(0.32, '#c892ff');
          holoG.addColorStop(0.48, '#ff8fe8');
          holoG.addColorStop(0.64, '#ffe97d');
          holoG.addColorStop(0.80, '#7effd4');
          holoG.addColorStop(1.00, '#5ef2ff');
          ctx.fillStyle = holoG;
          roundRectPath(ctx, bx, by, bw, bh, rad);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Clipped moving diagonal holographic sheen sweep + inner glass highlight
          ctx.save();
          roundRectPath(ctx, bx, by, bw, bh, rad);
          ctx.clip();

          if (!REDUCED_MOTION) {
            const sweepPhase = (state.time * 0.52 + phaseOffset * 0.9) % 1;
            const sx = bx - bw * 0.45 + sweepPhase * (bw * 1.9);
            const sw = Math.max(24, bw * 0.28);
            const shG = ctx.createLinearGradient(sx - sw, by, sx + sw, by + bh);
            shG.addColorStop(0.00, 'rgba(255, 255, 255, 0)');
            shG.addColorStop(0.28, 'rgba(125, 247, 255, 0.42)');
            shG.addColorStop(0.50, 'rgba(255, 255, 255, 0.88)');
            shG.addColorStop(0.72, 'rgba(255, 160, 240, 0.44)');
            shG.addColorStop(1.00, 'rgba(255, 236, 130, 0)');
            ctx.fillStyle = shG;
            ctx.fillRect(bx, by, bw, bh);
          }

          // Top crystalline highlight strip
          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
          ctx.fillRect(bx, by, bw, Math.max(1.2, bh * 0.26));
          ctx.restore();

          // Luminous diamond-holo rim
          const rimG = ctx.createLinearGradient(bx, by, bx + bw, by);
          rimG.addColorStop(0.0, 'rgba(232, 255, 255, 0.85)');
          rimG.addColorStop(0.5, 'rgba(200, 146, 255, 0.78)');
          rimG.addColorStop(1.0, 'rgba(255, 233, 125, 0.82)');
          ctx.strokeStyle = rimG;
          ctx.lineWidth = 0.85;
          roundRectPath(ctx, bx, by, bw, bh, rad);
          ctx.stroke();
          ctx.restore();
        };

        const drawHoloMaxText = (txt, rx, cy, maxW, font, phaseOffset = 0) => {
          ctx.save();
          ctx.textAlign = 'right';
          ctx.font = font;
          const tw = Math.min(maxW, Math.max(38, ctx.measureText(txt).width));
          const tx0 = rx - tw;
          const pulse = REDUCED_MOTION ? 0.6 : (0.5 + 0.5 * Math.sin(state.time * 3.1 + phaseOffset * 6.283));
          if (!REDUCED_MOTION) {
            ctx.shadowColor = pulse > 0.5 ? 'rgba(140, 247, 255, 0.92)' : 'rgba(215, 158, 255, 0.88)';
            ctx.shadowBlur = 7 + pulse * 3;
          }
          const shift = REDUCED_MOTION ? 0 : (((state.time * 0.42 + phaseOffset) % 1) * tw * 0.8);
          const tg = ctx.createLinearGradient(tx0 - shift, cy, rx + tw * 0.4 - shift, cy);
          tg.addColorStop(0.00, '#FFFFFF');
          tg.addColorStop(0.28, '#9DF8FF');
          tg.addColorStop(0.50, '#FFFFFF');
          tg.addColorStop(0.72, '#FFE98A');
          tg.addColorStop(0.88, '#F6B2FF');
          tg.addColorStop(1.00, '#FFFFFF');
          ctx.fillStyle = tg;
          ctx.fillText(txt, rx, cy, maxW);
          ctx.restore();
        };

        if (multiRow) {
          // Header row with total earned EXP (hidden when +0 EXP)
          ctx.textAlign = 'left';
          ctx.font = '800 10.2px "Plus Jakarta Sans", -apple-system, sans-serif';
          ctx.fillStyle = '#E8F0FF';
          ctx.fillText(t.goDragonExpLabel, px + 14, dy + 12.5);

          if (totalRunExp > 0) {
            ctx.textAlign = 'right';
            ctx.font = '800 11px "Plus Jakarta Sans", -apple-system, sans-serif';
            ctx.fillStyle = '#52F5A2';
            ctx.fillText(`+${fmtNum(totalRunExp)} EXP`, px + innerW - 14, dy + 12.5);
          }

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(ebx, dy + expHeaderH - 1);
          ctx.lineTo(ebx + ebw, dy + expHeaderH - 1);
          ctx.stroke();

          // Side-by-side bar + level/remaining EXP geometry (strictly fits 360px in all 4 languages)
          const infoW = Math.min(112, Math.max(96, Math.round(ebw * 0.41)));
          const barW = ebw - infoW - 8;

          for (let i = 0; i < earnedEntries.length; i++) {
            const entry = earnedEntries[i];
            const elT = ELEM_THEME[entry.pid] || ELEM_THEME.water_dragon;
            const dName = (t.dragonNames && t.dragonNames[entry.pid]) || PET_MAP[entry.pid].enName;
            const ry = dy + expHeaderH + i * expRowH;

            // Sequential per-dragon animation progress (<= 1.90s total)
            const t0 = ga.expStart + i * ga.perDragon;
            const rawU = ga.done ? 1 : (ga.perDragon > 0 ? Math.max(0, Math.min(1, (ga.elapsed - t0) / ga.perDragon)) : 1);
            const easeU = 1 - Math.pow(1 - rawU, 3);
            const curTotal = entry.startTotal + (entry.endTotal - entry.startTotal) * easeU;
            const activeFill = !ga.done && rawU > 0.01 && rawU < 0.99;

            let basePct = 0;
            let segPct = 0;
            let infoTxt = '';
            let didLevelUpNow = false;
            let lvFlash = 0;

            if (entry.isOwned) {
              const curDec = expTotalToLevelAndExp(curTotal);
              const curLv = curDec.level;
              const isMaxedNow = curLv >= 50;
              if (isMaxedNow) {
                basePct = 0;
                segPct = 1;
                infoTxt = t.goLvMax ? t.goLvMax(50) : 'Lv.50 · MAX';
              } else {
                const need = Math.max(1, curDec.need);
                basePct = curLv === entry.startLv ? Math.max(0, Math.min(1, entry.startExp / need)) : 0;
                segPct = Math.max(0, Math.min(1, curDec.exp / need));
                const remExp = Math.max(0, Math.ceil(need - curDec.exp));
                infoTxt = t.goLvExpLeft ? t.goLvExpLeft(curLv, fmtNum(remExp)) : `Lv.${curLv} · ${fmtNum(remExp)}`;
              }
              didLevelUpNow = entry.leveledUp && curLv > entry.startLv;
              if (didLevelUpNow && !REDUCED_MOTION) {
                const sinceEnd = ga.elapsed - (t0 + ga.perDragon * 0.65);
                if (sinceEnd >= 0 && sinceEnd < 0.65) {
                  lvFlash = 1 - sinceEnd / 0.65;
                }
              }

              // Subtle golden glow wash on the row when leveling up
              if (lvFlash > 0.02) {
                ctx.save();
                ctx.fillStyle = `rgba(255, 224, 102, ${(lvFlash * 0.14).toFixed(3)})`;
                roundRectPath(ctx, px + 6, ry + 1, innerW - 12, expRowH - 2, 7);
                ctx.fill();
                ctx.restore();
              }

              drawGameOverElementIcon(px + 20, ry + 11.5, entry.pid, elT.main, elT.light);

              const showGainTxt = entry.gain > 0 || !isMaxedNow;
              const gainTxt = `+${fmtNum(entry.gain)} EXP`;
              ctx.textAlign = 'left';
              ctx.font = '800 10.2px "Plus Jakarta Sans", -apple-system, sans-serif';
              const gainW = showGainTxt ? ctx.measureText(gainTxt).width : 0;
              ctx.font = '700 10.2px "Plus Jakarta Sans", -apple-system, sans-serif';

              const lvBadgeTxt = didLevelUpNow ? (t.goLvUpBadge ? t.goLvUpBadge(entry.endLv) : `↑ Lv.${entry.endLv}!`) : '';
              const badgeReserve = lvBadgeTxt ? (ctx.measureText(lvBadgeTxt).width + 8) : 0;
              const maxNameW = Math.max(58, innerW - 46 - gainW - badgeReserve - 8);
              ctx.fillStyle = isMaxedNow ? '#F4FAFF' : '#E8F0FF';
              ctx.fillText(dName, px + 32, ry + 11.5, maxNameW);

              if (lvBadgeTxt) {
                const nameShownW = Math.min(ctx.measureText(dName).width, maxNameW);
                const bxLv = px + 32 + nameShownW + 6;
                ctx.save();
                if (!REDUCED_MOTION && lvFlash > 0.05) {
                  ctx.shadowColor = 'rgba(255, 224, 102, 0.72)';
                  ctx.shadowBlur = 7 * lvFlash;
                }
                ctx.font = '800 9.6px "Plus Jakarta Sans", -apple-system, sans-serif';
                ctx.fillStyle = '#FFE46B';
                ctx.fillText(lvBadgeTxt, bxLv, ry + 11.5);
                ctx.restore();
              }

              // Right-aligned earned EXP for this dragon (hidden for LV.50 dragons with 0 gain)
              if (showGainTxt) {
                ctx.textAlign = 'right';
                ctx.font = '800 10.2px "Plus Jakarta Sans", -apple-system, sans-serif';
                ctx.fillStyle = entry.gain > 0 ? elT.bright : 'rgba(176, 192, 224, 0.56)';
                ctx.fillText(gainTxt, px + innerW - 14, ry + 11.5);
              }

              // Progress bar (left side)
              const barH = isMaxedNow ? 6.2 : 5.5;
              const barY = ry + (isMaxedNow ? 20.6 : 21);
              if (isMaxedNow) {
                drawHoloMaxBar(ebx, barY, barW, barH, barH / 2, i * 0.19);
                drawHoloMaxText(
                  infoTxt,
                  px + innerW - 14,
                  barY + barH / 2 + 0.3,
                  infoW,
                  '800 9.3px "Plus Jakarta Sans", -apple-system, sans-serif',
                  i * 0.21
                );
              } else {
                ctx.fillStyle = 'rgba(12, 18, 42, 0.94)';
                roundRectPath(ctx, ebx, barY, barW, barH, 2.75);
                ctx.fill();
                ctx.strokeStyle = lvFlash > 0.05 ? `rgba(255, 224, 102, ${(0.35 + lvFlash * 0.55).toFixed(2)})` : 'rgba(255, 255, 255, 0.09)';
                ctx.lineWidth = lvFlash > 0.05 ? 1.0 : 0.6;
                ctx.stroke();

                if (basePct > 0.01) {
                  ctx.save();
                  ctx.globalAlpha = 0.58;
                  ctx.fillStyle = elT.main;
                  roundRectPath(ctx, ebx, barY, Math.max(4, barW * basePct), barH, 2.75);
                  ctx.fill();
                  ctx.restore();
                }
                if (segPct > 0.01) {
                  ctx.save();
                  if (!REDUCED_MOTION && (activeFill || lvFlash > 0.05)) {
                    ctx.shadowColor = lvFlash > 0.05 ? 'rgba(255, 228, 107, 0.68)' : elT.bright;
                    ctx.shadowBlur = lvFlash > 0.05 ? 8 : 5;
                  }
                  const ebg = ctx.createLinearGradient(ebx, barY, ebx + barW, barY);
                  if (lvFlash > 0.15) {
                    ebg.addColorStop(0, elT.bright);
                    ebg.addColorStop(0.6, '#FFE678');
                    ebg.addColorStop(1, '#FFFFFF');
                  } else {
                    ebg.addColorStop(0, elT.main);
                    ebg.addColorStop(1, elT.bright);
                  }
                  ctx.fillStyle = ebg;
                  roundRectPath(ctx, ebx, barY, Math.max(4, barW * segPct), barH, 2.75);
                  ctx.fill();
                  ctx.restore();
                }

                // Level + remaining EXP right beside the bar
                ctx.textAlign = 'right';
                ctx.font = didLevelUpNow ? '800 9.1px "Plus Jakarta Sans", -apple-system, sans-serif' : '600 9.0px "Plus Jakarta Sans", -apple-system, sans-serif';
                ctx.fillStyle = didLevelUpNow ? '#FFE47A' : 'rgba(210, 226, 255, 0.86)';
                ctx.fillText(infoTxt, px + innerW - 14, barY + barH / 2 + 0.3, infoW);
              }
            } else {
              // Locked dragon: empty 0% bar, NO EXP gain, clickable UNLOCK THE DRAGON ad box on the right
              drawGameOverElementIcon(px + 20, ry + 11.5, entry.pid, elT.main, elT.light);

              const unlockLabel = t.goUnlockDragon || 'UNLOCK THE DRAGON';
              const ubW = Math.min(138, Math.max(106, Math.round(innerW * 0.45)));
              const ubH = 22;
              const ubX = px + innerW - 12 - ubW;
              const ubY = ry + (expRowH - ubH) / 2;
              const maxNameW = Math.max(54, ubX - (px + 32) - 8);

              ctx.textAlign = 'left';
              ctx.font = '700 10.2px "Plus Jakarta Sans", -apple-system, sans-serif';
              ctx.fillStyle = 'rgba(204, 216, 240, 0.72)';
              ctx.fillText(dName, px + 32, ry + 11.5, maxNameW);

              // Empty dark progress bar track (strictly 0% fill)
              const lockedBarW = Math.max(48, ubX - ebx - 10);
              const barY = ry + 21;
              const barH = 5.0;
              ctx.fillStyle = 'rgba(12, 18, 42, 0.78)';
              roundRectPath(ctx, ebx, barY, lockedBarW, barH, 2.5);
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
              ctx.lineWidth = 0.6;
              ctx.stroke();

              // Golden-rimmed clickable Unlock the Dragon pill button
              layout.goUnlockBtns.push({ pid: entry.pid, x: ubX, y: ubY, w: ubW, h: ubH });
              ctx.save();
              const ug = ctx.createLinearGradient(ubX, ubY, ubX, ubY + ubH);
              ug.addColorStop(0, '#FFF1A8');
              ug.addColorStop(0.55, '#E4B13E');
              ug.addColorStop(1, '#B37B12');
              ctx.fillStyle = ug;
              roundRectPath(ctx, ubX, ubY, ubW, ubH, 7);
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 247, 204, 0.85)';
              ctx.lineWidth = 0.9;
              ctx.stroke();

              // Mini video play triangle icon only when ads are active
              const hasNoAds = Boolean(state && state.noAdsPurchased);
              if (!hasNoAds) {
                const iconCx = ubX + 10;
                const iconCy = ubY + ubH / 2;
                ctx.fillStyle = '#241600';
                ctx.beginPath();
                ctx.moveTo(iconCx - 2.6, iconCy - 3.6);
                ctx.lineTo(iconCx - 2.6, iconCy + 3.6);
                ctx.lineTo(iconCx + 3.8, iconCy);
                ctx.closePath();
                ctx.fill();
              }

              ctx.textAlign = 'center';
              ctx.font = '800 8.2px "Plus Jakarta Sans", -apple-system, sans-serif';
              ctx.fillStyle = '#241600';
              if (hasNoAds) {
                ctx.fillText(unlockLabel, ubX + ubW / 2, ubY + ubH / 2 + 0.5, ubW - 10);
              } else {
                ctx.fillText(unlockLabel, ubX + 10 + (ubW - 14) / 2, ubY + ubH / 2 + 0.5, ubW - 22);
              }
              ctx.restore();
            }
          }
        } else {
          // Fallback single row when +0 EXP earned (shows closest non-maxed owned dragon or egg charge)
          let evoText = '';
          let evoPct = 1;
          let trackedPetId = 'water_dragon';
          const ownedIds = Object.keys(state.unlockedPets || {}).filter((id) => PET_MAP[id] && state.unlockedPets[id]);
          if (ownedIds.length === 0) {
            const maxEgg = Math.max(1, Number(state.eggMaxCharge) || 60);
            const rem = Math.max(0, maxEgg - (Number(state.eggCharge) || 0));
            evoText = t.goEggNext(rem);
            evoPct = Math.max(0, Math.min(1, (Number(state.eggCharge) || 0) / maxEgg));
            trackedPetId = 'air_dragon';
          } else {
            let bestCandidate = null;
            for (const pid of ownedIds) {
              const rec = state.unlockedPets[pid];
              const lv = Math.max(1, Math.min(50, Number(rec.level) || 1));
              const curExp = Math.max(0, Number(rec.exp) || 0);
              const targetLv = milestones.find((m) => lv < m);
              if (!targetLv) continue;
              let needTotal = Math.max(0, (EXP_TO_NEXT[lv] || 0) - curExp);
              for (let l = lv + 1; l < targetLv; l++) {
                needTotal += (EXP_TO_NEXT[l] || 0);
              }
              const segNeed = Math.max(1, EXP_TO_NEXT[lv] || 1);
              const segPct = Math.max(0, Math.min(1, curExp / segNeed));
              if (!bestCandidate || needTotal < bestCandidate.needTotal) {
                bestCandidate = { pid, needTotal, pct: segPct };
              }
            }
            if (bestCandidate) {
              trackedPetId = bestCandidate.pid;
              const dName = (t.dragonNames && t.dragonNames[bestCandidate.pid]) || PET_MAP[bestCandidate.pid].enName;
              evoText = t.goNextEvo(dName, fmtNum(bestCandidate.needTotal));
              evoPct = bestCandidate.pct;
            } else {
              trackedPetId = ownedIds[0];
              evoText = t.goAllMax;
              evoPct = 1;
            }
          }

          const elTheme = ELEM_THEME[trackedPetId] || ELEM_THEME.water_dragon;
          drawGameOverElementIcon(px + 20, dy + 17, trackedPetId, elTheme.main, elTheme.light);

          ctx.textAlign = 'left';
          ctx.font = '800 10.5px "Plus Jakarta Sans", -apple-system, sans-serif';
          ctx.fillStyle = '#E8F0FF';
          ctx.fillText(t.goDragonExpLabel, px + 33, dy + 17);

          const allOwnedMax = ownedIds.length > 0 && evoPct >= 1 && evoText === t.goAllMax;
          if (totalRunExp > 0) {
            ctx.textAlign = 'right';
            ctx.font = '800 11.5px "Plus Jakarta Sans", -apple-system, sans-serif';
            ctx.fillStyle = elTheme.bright;
            ctx.fillText(`+${fmtNum(totalRunExp)} EXP`, px + innerW - 14, dy + 17);
          }

          ctx.textAlign = 'left';
          ctx.font = '600 10.5px "Plus Jakarta Sans", -apple-system, sans-serif';
          ctx.fillStyle = allOwnedMax ? '#FFFFFF' : 'rgba(220, 232, 255, 0.88)';
          ctx.fillText(evoText, px + 14, dy + 34, innerW - 28);

          const eby = dy + 44;
          if (allOwnedMax) {
            drawHoloMaxBar(ebx, eby, ebw, 7, 3.5, 0);
          } else {
            ctx.fillStyle = 'rgba(12, 18, 42, 0.92)';
            roundRectPath(ctx, ebx, eby, ebw, 7, 3.5);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
            if (evoPct > 0.01) {
              const ebg = ctx.createLinearGradient(ebx, eby, ebx + ebw, eby);
              ebg.addColorStop(0, elTheme.main);
              ebg.addColorStop(1, elTheme.bright);
              ctx.fillStyle = ebg;
              roundRectPath(ctx, ebx, eby, Math.max(7, ebw * evoPct), 7, 3.5);
              ctx.fill();
            }
          }
        }

        // Gold summary (with dragon coin image counting 0 -> earned) OR centered enlarged Max Combo when no gold earned
        const sy = dy + expBoxH + summaryTopGap;
        const runGold = Math.max(0, Math.round(Number(state.runGoldEarned) || 0));
        const runMaxCombo = Math.max(0, Math.round(Number(state.runMaxCombo) || 0));
        let dispGold = runGold;
        let goldPop = 1;
        if (ga && !ga.done && runGold > 0 && ga.goldDur > 0 && !REDUCED_MOTION) {
          const gu = Math.max(0, Math.min(1, (ga.elapsed - ga.goldStart) / ga.goldDur));
          const ge = 1 - Math.pow(1 - gu, 2);
          dispGold = Math.round(runGold * ge);
          const sinceEnd = ga.elapsed - (ga.goldStart + ga.goldDur);
          if (sinceEnd >= 0 && sinceEnd < 0.22) {
            goldPop = 1 + 0.10 * Math.sin((sinceEnd / 0.22) * Math.PI);
          }
        }

        const showGold = runGold > 0;
        const showCombo = runMaxCombo >= 2;
        const comboLabel = t.goComboSummary ? t.goComboSummary(fmtNum(runMaxCombo)) : `Combo ×${fmtNum(runMaxCombo)}`;

        if (showGold) {
          const goldLabel = t.goGoldSummary ? t.goGoldSummary(fmtNum(dispGold)) : `+${fmtNum(dispGold)} Gold`;
          const coinR = 9.4;
          const coinGap = 6;
          let goldFontPx = 15.0;
          let comboFontPx = 11.0;
          ctx.font = `800 ${goldFontPx}px "Plus Jakarta Sans", -apple-system, sans-serif`;
          let goldTxtW = ctx.measureText(goldLabel).width;
          ctx.font = `700 ${comboFontPx}px "Plus Jakarta Sans", -apple-system, sans-serif`;
          const dotW = showCombo ? (ctx.measureText('·').width + 16) : 0;
          let comboTxtW = showCombo ? ctx.measureText(comboLabel).width : 0;
          const totalRowW = coinR * 2 + coinGap + goldTxtW + dotW + comboTxtW;
          if (totalRowW > innerW - 4) {
            const shrink = (innerW - 4) / Math.max(1, totalRowW);
            goldFontPx = Math.max(11.5, goldFontPx * shrink);
            comboFontPx = Math.max(9.2, comboFontPx * shrink);
            ctx.font = `800 ${goldFontPx.toFixed(1)}px "Plus Jakarta Sans", -apple-system, sans-serif`;
            goldTxtW = ctx.measureText(goldLabel).width;
            ctx.font = `700 ${comboFontPx.toFixed(1)}px "Plus Jakarta Sans", -apple-system, sans-serif`;
            comboTxtW = showCombo ? ctx.measureText(comboLabel).width : 0;
          }
          const goldBlockW = coinR * 2 + coinGap + goldTxtW;
          const finalTotalW = goldBlockW + (showCombo ? dotW + comboTxtW : 0);
          const rowLeftX = midX - finalTotalW / 2;

          ctx.save();
          const goldCenterX = rowLeftX + goldBlockW / 2;
          ctx.translate(goldCenterX, sy);
          ctx.scale(goldPop, goldPop);
          drawMiniGoldCoin(-goldBlockW / 2 + coinR, 0, coinR);
          ctx.textAlign = 'left';
          ctx.font = `800 ${goldFontPx.toFixed(1)}px "Plus Jakarta Sans", -apple-system, sans-serif`;
          ctx.shadowColor = 'rgba(255, 212, 72, 0.45)';
          ctx.shadowBlur = 7;
          ctx.fillStyle = '#FFE47A';
          ctx.fillText(goldLabel, -goldBlockW / 2 + coinR * 2 + coinGap, 0.8);
          ctx.restore();

          if (showCombo) {
            ctx.textAlign = 'center';
            ctx.font = '700 11px "Plus Jakarta Sans", -apple-system, sans-serif';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.fillText('·', rowLeftX + goldBlockW + dotW / 2, sy + 0.5);

            ctx.textAlign = 'left';
            ctx.font = `700 ${comboFontPx.toFixed(1)}px "Plus Jakarta Sans", -apple-system, sans-serif`;
            ctx.fillStyle = '#9CEEFF';
            ctx.fillText(comboLabel, rowLeftX + goldBlockW + dotW, sy + 0.5);
          }
        } else if (showCombo) {
          // No gold earned: center and enlarge Max Combo prominently
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = '800 16.5px "Cinzel", Georgia, serif';
          ctx.shadowColor = 'rgba(92, 224, 255, 0.45)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#A8F2FF';
          ctx.fillText(comboLabel, midX, sy + 0.5, innerW - 12);
          ctx.restore();
        }

        // Double gold-rimmed pill buttons matching reference image_52d7faf0.webp faithfully in Cinzel
        const bx = cx + padX;
        const bw = innerW;
        let nextY = sy + summaryBotGap;

        layout.adAirBtn = null;
        layout.reviveTokenBtn = null;
        layout.buyReviveBtn = null;
        layout.continueBtn = null;

        if (hasReviveToken) {
          layout.reviveTokenBtn = { x: bx, y: nextY, w: bw, h: secH };
          const inner = drawDoubleGoldPill(bx, nextY, bw, secH, secH / 2);
          const rtg = ctx.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h);
          rtg.addColorStop(0, '#5BF0B4');
          rtg.addColorStop(0.5, '#1CA16D');
          rtg.addColorStop(1, '#0F6B47');
          ctx.fillStyle = rtg;
          roundRectPath(ctx, inner.x, inner.y, inner.w, inner.h, inner.r);
          ctx.fill();
          ctx.textAlign = 'center';
          ctx.font = '800 12.5px "Cinzel", Georgia, serif';
          ctx.fillStyle = '#042617';
          ctx.fillText(t.useRevive(state.freeRevives), midX, nextY + secH / 2 + 0.5);
          nextY += secH + secGap;
        }

        if (adsAvailable) {
          layout.adAirBtn = { x: bx, y: nextY, w: bw, h: secH };
          const inner = drawDoubleGoldPill(bx, nextY, bw, secH, secH / 2);

          // Glossy silver-ice / pearl body
          ctx.save();
          roundRectPath(ctx, inner.x, inner.y, inner.w, inner.h, inner.r);
          ctx.clip();

          const ag = ctx.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h);
          ag.addColorStop(0, '#FFFFFF');
          ag.addColorStop(0.32, '#ECF3FC');
          ag.addColorStop(0.72, '#C8D9F1');
          ag.addColorStop(1, '#B3C8E7');
          ctx.fillStyle = ag;
          ctx.fillRect(inner.x, inner.y, inner.w, inner.h);

          // Soft misty air dragon wind swirl arcs inside right & lower edge
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(inner.x + inner.w * 0.64, inner.y + inner.h * 0.88);
          ctx.bezierCurveTo(inner.x + inner.w * 0.78, inner.y + inner.h * 0.25, inner.x + inner.w * 0.90, inner.y + inner.h * 0.72, inner.x + inner.w * 0.98, inner.y + inner.h * 0.34);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(inner.x + inner.w * 0.04, inner.y + inner.h * 0.78);
          ctx.quadraticCurveTo(inner.x + inner.w * 0.22, inner.y + inner.h * 0.94, inner.x + inner.w * 0.42, inner.y + inner.h * 0.72);
          ctx.stroke();

          // Upper glossy pearl specular arc
          const gloss = ctx.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h * 0.52);
          gloss.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
          gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = gloss;
          roundRectPath(ctx, inner.x + 6, inner.y + 1.5, inner.w - 12, inner.h * 0.46, inner.h * 0.24);
          ctx.fill();
          ctx.restore();

          // Exact filmstrip video icon (hidden when No Ads is owned) + Cinzel label
          const hasNoAds = Boolean(state && state.noAdsPurchased);
          const labelTxt = t.watchAdAir;
          let adFontPx = 12.8;
          ctx.font = `800 ${adFontPx}px "Cinzel", Georgia, serif`;
          let tw = ctx.measureText(labelTxt).width;
          const iconW = hasNoAds ? 0 : 19;
          const iconGap = hasNoAds ? 0 : 9;
          const maxTotalW = inner.w - 28;
          if (iconW + iconGap + tw > maxTotalW) {
            adFontPx = Math.max(9.6, adFontPx * ((maxTotalW - iconW - iconGap) / Math.max(1, tw)));
            ctx.font = `800 ${adFontPx.toFixed(1)}px "Cinzel", Georgia, serif`;
            tw = ctx.measureText(labelTxt).width;
          }
          const vy = nextY + secH / 2;
          if (hasNoAds) {
            ctx.textAlign = 'center';
            ctx.font = `800 ${adFontPx.toFixed(1)}px "Cinzel", Georgia, serif`;
            ctx.fillStyle = '#0D1C3A';
            ctx.fillText(labelTxt, midX, vy + 0.8);
          } else {
            const totalW = iconW + iconGap + tw;
            const startX = midX - totalW / 2;
            drawFilmstripVideoIcon(startX, vy, '#182747');
            ctx.textAlign = 'left';
            ctx.font = `800 ${adFontPx.toFixed(1)}px "Cinzel", Georgia, serif`;
            ctx.fillStyle = '#0D1C3A';
            ctx.fillText(labelTxt, startX + iconW + iconGap, vy + 0.8);
          }

          nextY += secH + secGap;
        } else if (!hasReviveToken) {
          layout.buyReviveBtn = { x: bx, y: nextY, w: bw, h: secH };
          const inner = drawDoubleGoldPill(bx, nextY, bw, secH, secH / 2);
          const brg = ctx.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h);
          brg.addColorStop(0, '#FFF1A8');
          brg.addColorStop(0.55, '#E4B13E');
          brg.addColorStop(1, '#B88016');
          ctx.fillStyle = brg;
          roundRectPath(ctx, inner.x, inner.y, inner.w, inner.h, inner.r);
          ctx.fill();
          ctx.textAlign = 'center';
          ctx.font = '800 12px "Cinzel", Georgia, serif';
          ctx.fillStyle = '#241700';
          ctx.fillText(t.buyRevivePack, midX, nextY + secH / 2 + 1);
          nextY += secH + secGap;
        }

        // PRIMARY HERO CTA: glossy emerald-jade jewel pill + double gold rim + dark emerald Cinzel text
        layout.gameOverBtn = { x: bx, y: nextY, w: bw, h: primH };
        ctx.save();
        if (!REDUCED_MOTION) {
          const pulse = 0.24 + 0.14 * Math.sin(state.time * 4.2);
          ctx.shadowColor = `rgba(41, 209, 140, ${pulse.toFixed(2)})`;
          ctx.shadowBlur = 14;
        }
        const gInner = drawDoubleGoldPill(bx, nextY, bw, primH, primH / 2);
        ctx.restore();

        ctx.save();
        roundRectPath(ctx, gInner.x, gInner.y, gInner.w, gInner.h, gInner.r);
        ctx.clip();

        const bg = ctx.createLinearGradient(gInner.x, gInner.y, gInner.x, gInner.y + gInner.h);
        bg.addColorStop(0, '#7EFFCA');
        bg.addColorStop(0.26, '#29D18C');
        bg.addColorStop(0.68, '#138F5E');
        bg.addColorStop(1, '#0A6642');
        ctx.fillStyle = bg;
        ctx.fillRect(gInner.x, gInner.y, gInner.w, gInner.h);

        // Luminous domed top jewel highlight
        const topGloss = ctx.createLinearGradient(gInner.x, gInner.y, gInner.x, gInner.y + gInner.h * 0.56);
        topGloss.addColorStop(0, 'rgba(218, 255, 240, 0.72)');
        topGloss.addColorStop(0.45, 'rgba(126, 255, 202, 0.24)');
        topGloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = topGloss;
        roundRectPath(ctx, gInner.x + 8, gInner.y + 1.5, gInner.w - 16, gInner.h * 0.48, gInner.h * 0.24);
        ctx.fill();

        // Subtle curved bottom rim bounce glow
        const botGlow = ctx.createLinearGradient(gInner.x, gInner.y + gInner.h * 0.72, gInner.x, gInner.y + gInner.h);
        botGlow.addColorStop(0, 'rgba(110, 255, 198, 0)');
        botGlow.addColorStop(1, 'rgba(110, 255, 198, 0.42)');
        ctx.fillStyle = botGlow;
        ctx.fillRect(gInner.x, gInner.y + gInner.h * 0.72, gInner.w, gInner.h * 0.28);

        // Subtle side specular dots on the curved ends
        const lDot = ctx.createRadialGradient(gInner.x + 16, gInner.y + gInner.h * 0.32, 1, gInner.x + 16, gInner.y + gInner.h * 0.32, 16);
        lDot.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
        lDot.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = lDot;
        ctx.fillRect(gInner.x, gInner.y, 38, gInner.h);

        const rDot = ctx.createRadialGradient(gInner.x + gInner.w - 16, gInner.y + gInner.h * 0.32, 1, gInner.x + gInner.w - 16, gInner.y + gInner.h * 0.32, 16);
        rDot.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
        rDot.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = rDot;
        ctx.fillRect(gInner.x + gInner.w - 38, gInner.y, 38, gInner.h);
        ctx.restore();

        // Dark emerald-black Cinzel text (faithful to image_52d7faf0.webp)
        ctx.textAlign = 'center';
        ctx.font = '900 16.5px "Cinzel", Georgia, serif';
        ctx.fillStyle = '#042617';
        ctx.fillText(t.playAgain, midX, nextY + primH / 2 + 1);

        ctx.restore();
      }

      function render() {
        if (!ctx) return;
        if (
          !layout.w || !layout.h || layout.w <= 1 || layout.h <= 1 ||
          !canvas || canvas.width <= 0 || canvas.height <= 0
        ) {
          if (typeof computeLayout === 'function') computeLayout();
        }
        ctx.save();
        try {
          ctx.setTransform(layout.dpr || 1, 0, 0, layout.dpr || 1, 0, 0);

          if (!REDUCED_MOTION && state.shakeTime > 0 && state.shakeDuration > 0) {
            const mag = state.shakePower * (state.shakeTime / state.shakeDuration);
            ctx.translate((Math.random() - 0.5) * 2 * mag, (Math.random() - 0.5) * 2 * mag);
          }

          // Centralized active element theme updated once per frame
          currentElementTheme = getCurrentElementTheme();

          drawBackground();
          drawHeaderHUD();
          drawShockwaves();
          drawBoard();
          drawPowerStrip();
          drawDock();
          if (state.introPhase === 'TOUR_HERO' || state.introPhase === 'TOUR_BARS') {
            ctx.save();
            ctx.fillStyle = 'rgba(4, 6, 16, 0.62)';
            ctx.fillRect(0, 0, layout.w, layout.h);
            ctx.restore();
          }
          drawUpperStage();
          drawOnboardingHand();
          drawReturningAndDragged();
          drawDragonCinematic();
          drawProjectilesAndLightnings();
          drawOrbs();
          drawParticles();
          drawFloatingTexts();
          drawComboBanner();
          drawIntroSpotlightTour();
          drawAdminPanel();
          drawHatchRevealModal();
          drawGameOverModal();
          drawToast();
        } finally {
          ctx.restore();
        }
      }

      function drawIntroSpotlightTour() {
        if (state.introPhase !== 'TOUR_HERO' && state.introPhase !== 'TOUR_BARS') return;
        const isHeroStep = state.introPhase === 'TOUR_HERO';
        const t = tr();
        const title = isHeroStep ? (t.introTourHeroTitle || 'GUARDIAN PROFILE') : (t.introTourBarsTitle || 'DRAGON CHARGE BARS');
        const sub = isHeroStep ? (t.introTourHeroSub || '') : (t.introTourBarsSub || '');
        const menuTag = isHeroStep ? (t.introTourHeroMenu || 'OPENS: HERO MENU') : (t.introTourBarsMenu || 'OPENS: DRAGON MENU');
        const btnLabel = isHeroStep ? (t.introTourHeroBtn || 'NEXT ›') : (t.introTourBarsBtn || 'START ›');

        const w = layout.w;
        const cw = Math.min(w - 28, 326);
        const cx = (w - cw) * 0.5;
        const cardY = Math.round(Math.min(layout.h - 178, layout.boardY + 18));
        const ch = 148;
        const pulse = 0.5 + 0.5 * Math.sin(state.time * 5.2);

        // Animated upward pointer arrow aimed straight at the spotlighted Hero / Bars
        const hr = layout.heroRing;
        const targetX = isHeroStep
          ? (hr ? hr.holeCx : layout.eggX)
          : (hr && hr.relicBar ? hr.relicBar.x + hr.relicBar.w * 0.5 : (hr ? hr.holeCx : (layout.dragonStrip ? layout.dragonStrip.x + layout.dragonStrip.w * 0.5 : w * 0.5)));
        const tipY = (hr ? hr.fy + hr.fh : layout.stageH) + 6 + Math.sin(state.time * 6) * 3;
        ctx.save();
        ctx.strokeStyle = '#FFE478';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(255, 212, 72, 0.72)';
        ctx.shadowBlur = 10;
        if (cardY > tipY + 10) {
          ctx.beginPath();
          ctx.moveTo(targetX, cardY - 4);
          ctx.lineTo(targetX, tipY);
          ctx.stroke();
          ctx.fillStyle = '#FFE478';
          ctx.beginPath();
          ctx.moveTo(targetX, tipY - 3);
          ctx.lineTo(targetX - 7, tipY + 8);
          ctx.lineTo(targetX + 7, tipY + 8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Ornate dark-sapphire & gold spotlight card
        ctx.save();
        const bg = ctx.createLinearGradient(cx, cardY, cx, cardY + ch);
        bg.addColorStop(0, 'rgba(24, 34, 72, 0.97)');
        bg.addColorStop(1, 'rgba(8, 12, 28, 0.99)');
        ctx.fillStyle = bg;
        roundRectPath(ctx, cx, cardY, cw, ch, 16);
        ctx.fill();
        ctx.strokeStyle = isHeroStep ? '#FFE074' : '#70EAFF';
        ctx.shadowColor = isHeroStep ? 'rgba(255, 218, 92, 0.45)' : 'rgba(92, 224, 255, 0.45)';
        ctx.shadowBlur = 12 + pulse * 6;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Menu destination badge pill
        ctx.font = '800 9.5px "Cinzel", Georgia, serif';
        const pillW = Math.min(cw - 32, ctx.measureText(menuTag).width + 22);
        const pillX = w * 0.5 - pillW * 0.5;
        const pillY = cardY + 12;
        ctx.fillStyle = isHeroStep ? 'rgba(255, 210, 72, 0.16)' : 'rgba(78, 220, 255, 0.16)';
        roundRectPath(ctx, pillX, pillY, pillW, 20, 10);
        ctx.fill();
        ctx.strokeStyle = isHeroStep ? 'rgba(255, 224, 120, 0.65)' : 'rgba(110, 232, 255, 0.65)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isHeroStep ? '#FFE999' : '#9EF0FF';
        ctx.fillText(menuTag, w * 0.5, pillY + 10.5);

        // Title
        ctx.font = '900 15.5px "Cinzel", Georgia, serif';
        ctx.fillStyle = '#FFF8DE';
        ctx.fillText(title, w * 0.5, cardY + 50, cw - 28);

        // Wrapped description
        ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillStyle = 'rgba(226, 236, 255, 0.92)';
        const words = String(sub).split(/\s+/);
        let line = '', lines = [];
        for (const word of words) {
          const test = line ? `${line} ${word}` : word;
          if (ctx.measureText(test).width > cw - 36 && line) {
            lines.push(line);
            line = word;
          } else {
            line = test;
          }
        }
        if (line) lines.push(line);
        lines.slice(0, 2).forEach((ln, idx) => {
          ctx.fillText(ln, w * 0.5, cardY + 74 + idx * 16, cw - 32);
        });

        // Step dots + Continue CTA button
        const btnW = 148, btnH = 34;
        const btnX = w * 0.5 - btnW * 0.5;
        const btnY = cardY + ch - btnH - 12;
        const btnG = ctx.createLinearGradient(btnX, btnY, btnX, btnY + btnH);
        btnG.addColorStop(0, isHeroStep ? '#FFE68A' : '#7BF0FF');
        btnG.addColorStop(1, isHeroStep ? '#C88918' : '#1E92C4');
        ctx.fillStyle = btnG;
        roundRectPath(ctx, btnX, btnY, btnW, btnH, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.font = '900 12px "Cinzel", Georgia, serif';
        ctx.fillStyle = '#0B1228';
        ctx.fillText(btnLabel, w * 0.5, btnY + btnH * 0.5 + 0.5);

        // Progress dots
        [0, 1].forEach((dIdx) => {
          const dx = w * 0.5 + (dIdx === 0 ? -7 : 7);
          const dy = cardY + ch - 5;
          ctx.fillStyle = (isHeroStep ? dIdx === 0 : dIdx === 1) ? '#FFE478' : 'rgba(255,255,255,0.28)';
          ctx.beginPath();
          ctx.arc(dx, dy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      function drawComboBanner() {
        const b = state.comboBanner;
        if (!b) return;
        const u = b.t / b.dur;
        // Elastic slam-in scale (1.8 -> 0.94 -> 1.0)
        let sc = 1;
        if (u < 0.14) {
          const p = u / 0.14;
          sc = 1.78 - 0.84 * (1 - Math.pow(1 - p, 3));
        } else if (u < 0.24) {
          const p = (u - 0.14) / 0.1;
          sc = 0.94 + 0.08 * Math.sin(p * Math.PI);
        } else if (u > 0.78) {
          sc = 1 + ((u - 0.78) / 0.22) * 0.18;
        }
        const alpha = u < 0.08 ? u / 0.08 : u > 0.72 ? Math.max(0, 1 - (u - 0.72) / 0.28) : 1;
        const cy = layout.boardY + layout.boardW * 0.36 - u * 22;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(layout.w / 2, cy);
        ctx.scale(sc, sc);

        // Radiant horizontal light flare behind title
        const fg = ctx.createRadialGradient(0, 0, 6, 0, 0, layout.w * 0.44);
        fg.addColorStop(0, b.glow);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.ellipse(0, 0, layout.w * 0.44, 34, 0, 0, Math.PI * 2);
        ctx.fill();

        // Main ranked word with thick outline + metallic gradient
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${b.size}px "Cinzel", Georgia, serif`;
        ctx.lineJoin = 'round';
        ctx.lineWidth = 8;
        ctx.strokeStyle = 'rgba(8, 12, 32, 0.94)';
        ctx.strokeText(b.title, 0, 0);

        const tg = ctx.createLinearGradient(0, -b.size * 0.55, 0, b.size * 0.55);
        tg.addColorStop(0, b.colorTop);
        tg.addColorStop(1, b.colorBot);
        ctx.shadowColor = b.glow;
        ctx.shadowBlur = 18;
        ctx.fillStyle = tg;
        ctx.fillText(b.title, 0, 0);

        // Crisp multiplier pill beneath title
        ctx.shadowBlur = 0;
        ctx.font = '800 12px -apple-system, sans-serif';
        const sw = Math.min(layout.w - 40, ctx.measureText(b.sub).width + 26);
        ctx.fillStyle = 'rgba(10, 14, 34, 0.86)';
        roundRectPath(ctx, -sw / 2, b.size * 0.56, sw, 23, 12);
        ctx.fill();
        ctx.strokeStyle = b.colorBot;
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(b.sub, 0, b.size * 0.56 + 12);
        ctx.restore();
      }

