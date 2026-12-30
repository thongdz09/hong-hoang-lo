/* ============================================================================
 * Hồng Hoang Lộ · V22 — HỆ THỐNG ĐIỆN ẢNH TUYỆT KỸ & ĐẠO PHÁP (CINEMA ENGINE)
 * Cutscene 3 hồi chuẩn điện ảnh (Anamorphic 2.39:1, cận cảnh đôi mắt, chân dung
 * thủy mặc V21, biên đạo cơ chế Đạo Pháp trực tiếp theo từng nhân vật & cảnh giới,
 * Hit-Stop Impact Frame kiểu Donghua/Anime, lệch sắc cầu vồng & thư pháp danh chiêu).
 * ========================================================================== */
(() => {
  'use strict';

  if (window.__HHL_CINEMA_V22) return;
  window.__HHL_CINEMA_V22 = true;

  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOut = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const seg = (t, a, b) => clamp((t - a) / Math.max(0.0001, b - a));
  const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // Cinematic palettes per hero index (0 Hàn Phong, 1 Liễu Nguyệt, 2 Thạch Cương, 3 Diệm Linh, 4 Tạ Vân Chi)
  const HERO_THEMES = [
    { bg: '#04120e', mid: '#0d3b2d', primary: '#5cf4b8', secondary: '#ffcf66', accent: '#7de6ff', seal: '劍', ink: '#03100c' },
    { bg: '#050d18', mid: '#123452', primary: '#7ce0ff', secondary: '#b9ffe2', accent: '#f3d98c', seal: '月', ink: '#040a14' },
    { bg: '#130e07', mid: '#463218', primary: '#f0c463', secondary: '#ff9654', accent: '#fff0c4', seal: '山', ink: '#0e0a05' },
    { bg: '#180705', mid: '#5a1b0e', primary: '#ff7b3b', secondary: '#ffe07d', accent: '#ff3b26', seal: '炎', ink: '#120403' },
    { bg: '#0b0716', mid: '#2f1e54', primary: '#c59eff', secondary: '#ffe394', accent: '#78e6ff', seal: '卦', ink: '#080512' }
  ];

  const BIOME_CACHE = {};
  function getBiomeImage() {
    try {
      const terrain = (typeof zoneAt === 'function' && typeof S !== 'undefined' && S)
        ? zoneAt(S.floor || 1).terrain
        : 'forest';
      const src = (window.HHL_BIOME_ART && window.HHL_BIOME_ART[terrain]) || 'assets/bg/biome-forest.webp';
      if (!BIOME_CACHE[src]) {
        const im = new Image();
        im.decoding = 'async';
        im.src = src;
        BIOME_CACHE[src] = im;
      }
      return BIOME_CACHE[src];
    } catch (e) { return null; }
  }

  function getHeroPortraitImg(idx) {
    if (window.HHL_PORTRAIT_CACHE && window.HHL_PORTRAIT_CACHE[idx]) return window.HHL_PORTRAIT_CACHE[idx];
    const src = typeof window.HHL_HERO_PORTRAIT === 'function' ? window.HHL_HERO_PORTRAIT(idx) : '';
    if (!src) return null;
    const im = new Image();
    im.src = src;
    if (window.HHL_PORTRAIT_CACHE) window.HHL_PORTRAIT_CACHE[idx] = im;
    return im;
  }

  function playCue(key) {
    if (typeof MUTE !== 'undefined' && MUTE) return;
    try { if (typeof sfx === 'function') sfx(key); } catch (e) {}
  }

  /* --------------------------------------------------------------------------
   * Drawing Primitives (Crisp Film Quality)
   * ------------------------------------------------------------------------*/
  function drawLine(g, x1, y1, x2, y2, w, col, cap = 'round') {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = cap;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  }

  function drawGlow(g, x, y, r, col, alpha = 1) {
    if (r <= 1) return;
    g.save();
    g.globalAlpha *= alpha;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col);
    gr.addColorStop(0.45, col + '66');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
    g.restore();
  }

  function drawEllipseRing(g, x, y, rx, ry, w, col, rot = 0, dash = null) {
    if (rx <= 0.5 || ry <= 0.5) return;
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    if (dash) g.setLineDash(dash);
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, 0, TAU);
    g.stroke();
    g.restore();
  }

  function drawAnamorphicFlare(g, x, y, len, thick, col, alpha = 1) {
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha *= alpha;
    const gr = g.createLinearGradient(x - len, y, x + len, y);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(0.35, col + 'aa');
    gr.addColorStop(0.5, '#ffffff');
    gr.addColorStop(0.65, col + 'aa');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.ellipse(x, y, len, thick, 0, 0, TAU);
    g.fill();
    g.restore();
  }

  function drawSealStamp(g, x, y, size, ch, col, alpha = 1) {
    if (alpha <= 0.01) return;
    g.save();
    g.globalAlpha *= alpha;
    g.translate(x, y);
    g.fillStyle = 'rgba(138,26,22,0.88)';
    g.strokeStyle = '#f2ce7c';
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(-size / 2, -size / 2, size, size, 6);
    g.fill();
    g.stroke();
    g.strokeStyle = 'rgba(255,232,184,0.45)';
    g.lineWidth = 1;
    g.strokeRect(-size / 2 + 4, -size / 2 + 4, size - 8, size - 8);
    g.fillStyle = '#fff3d4';
    g.font = `700 ${Math.round(size * 0.58)}px "Cormorant Garamond","Noto Serif",serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(ch, 0, 1);
    g.restore();
  }

  function drawSpiritSword(g, x, y, len, angle, col, alpha = 1, active = false) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.globalAlpha *= alpha;
    if (active) {
      g.shadowColor = col;
      g.shadowBlur = 22;
    }
    // Blade silhouette
    const w = len * (active ? 0.11 : 0.085);
    const gr = g.createLinearGradient(-w, 0, w, 0);
    gr.addColorStop(0, col);
    gr.addColorStop(0.48, '#ffffff');
    gr.addColorStop(1, col);
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, -len * 0.62);
    g.lineTo(w, -len * 0.36);
    g.lineTo(w * 0.72, len * 0.24);
    g.lineTo(0, len * 0.32);
    g.lineTo(-w * 0.72, len * 0.24);
    g.lineTo(-w, -len * 0.36);
    g.closePath();
    g.fill();
    // Guard & hilt
    g.fillStyle = '#e7c676';
    g.fillRect(-w * 2.1, len * 0.22, w * 4.2, Math.max(3, len * 0.045));
    g.fillStyle = '#251a10';
    g.fillRect(-w * 0.45, len * 0.26, w * 0.9, len * 0.16);
    // Center ridge gleam
    drawLine(g, 0, -len * 0.54, 0, len * 0.20, Math.max(1.2, w * 0.22), '#ffffff');
    g.restore();
  }

  function drawLetterbox(g, W, H, openAmt, col) {
    const barH = Math.round(H * 0.095 * openAmt);
    if (barH <= 1) return;
    g.fillStyle = '#040507';
    g.fillRect(0, 0, W, barH);
    g.fillRect(0, H - barH, W, barH);
    g.fillStyle = col + '77';
    g.fillRect(0, barH - 1.5, W, 1.5);
    g.fillRect(0, H - barH, W, 1.5);
  }

  function drawBackdrop(g, W, H, theme, biomeImg, t, ult) {
    // Deep cinema ink grade
    const bg = g.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.08, W * 0.5, H * 0.5, Math.hypot(W, H) * 0.72);
    bg.addColorStop(0, theme.mid);
    bg.addColorStop(0.58, theme.bg);
    bg.addColorStop(1, '#020305');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle tinted painted biome texture
    if (biomeImg && biomeImg.complete && biomeImg.naturalWidth) {
      g.save();
      g.globalAlpha = ult ? 0.22 : 0.18;
      const sc = Math.max(W / biomeImg.naturalWidth, H / biomeImg.naturalHeight) * (1.06 + t * 0.06);
      const dw = biomeImg.naturalWidth * sc, dh = biomeImg.naturalHeight * sc;
      g.drawImage(biomeImg, (W - dw) / 2 - t * 18, (H - dh) / 2, dw, dh);
      g.restore();
    }

    // Diagonal volumetric god-rays
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const rx = W * (0.1 + i * 0.17) + Math.sin(t * 2.2 + i) * 30;
      const rw = W * (0.04 + hash(i + 2) * 0.06);
      const gr = g.createLinearGradient(rx, 0, rx - H * 0.35, H);
      gr.addColorStop(0, theme.primary + '1c');
      gr.addColorStop(0.6, theme.secondary + '0a');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(rx - rw, 0);
      g.lineTo(rx + rw, 0);
      g.lineTo(rx + rw - H * 0.4, H);
      g.lineTo(rx - rw - H * 0.4, H);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  /* --------------------------------------------------------------------------
   * Act I: Dramatic Eye Close-Up Strip & Painted Donghua Portrait Entrance
   * ------------------------------------------------------------------------*/
  function drawActOneEyeStrip(g, W, H, img, theme, t, ctx) {
    const q = seg(t, 0, 0.22);
    if (q <= 0 || q >= 1) return;
    const enter = easeOut(seg(q, 0, 0.32));
    const exit = 1 - easeInOut(seg(q, 0.78, 1));
    const vis = enter * exit;
    const S = Math.min(W, H);
    const bandH = Math.min(H * 0.34, W * 0.34);
    const cy = H * 0.48;
    const skew = bandH * 0.16;

    g.save();
    g.globalAlpha = vis;
    g.beginPath();
    g.moveTo(0, cy - bandH / 2 + skew);
    g.lineTo(W, cy - bandH / 2 - skew * 0.45);
    g.lineTo(W, cy + bandH / 2 - skew);
    g.lineTo(0, cy + bandH / 2 + skew * 0.45);
    g.closePath();
    g.clip();

    g.fillStyle = theme.ink;
    g.fillRect(0, 0, W, H);

    // High-res painted portrait cropped cleanly on eyes/upper face
    if (img && img.complete && img.naturalWidth) {
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const zoom = 1.04 + q * 0.12;
      const dw = Math.max(W * 1.02, bandH * 2.5) * zoom;
      const dh = bandH * 1.25 * zoom;
      const slide = (1 - enter) * W * 0.24;
      g.drawImage(img, iw * 0.14, ih * 0.21, iw * 0.72, ih * 0.26, (W - dw) / 2 + slide, cy - dh / 2, dw, dh);
      // Cinema tint wash
      const wash = g.createLinearGradient(0, cy - bandH / 2, W, cy + bandH / 2);
      wash.addColorStop(0, theme.bg + '88');
      wash.addColorStop(0.5, 'rgba(0,0,0,0)');
      wash.addColorStop(1, theme.primary + '44');
      g.fillStyle = wash;
      g.fillRect(0, cy - bandH, W, bandH * 2);
    }

    // Horizontal cinema speed-lines inside eye strip
    for (let i = 0; i < 18; i++) {
      const ly = cy - bandH * 0.46 + hash(i + 3) * bandH * 0.92;
      const lx = W - ((hash(i + 9) + q * 4.5) % 1.4) * W;
      drawLine(g, lx, ly, lx + W * 0.26, ly, 1 + hash(i) * 1.6, theme.secondary + '66');
    }

    // Piercing eye anamorphic flare at peak of Act I
    if (q > 0.34 && q < 0.88) {
      const fPulse = Math.sin(seg(q, 0.34, 0.88) * Math.PI);
      drawAnamorphicFlare(g, W * 0.45, cy - bandH * 0.02, W * 0.48 * fPulse, 3.2 * fPulse, theme.primary, 0.92);
      drawAnamorphicFlare(g, W * 0.56, cy - bandH * 0.02, W * 0.36 * fPulse, 2.4 * fPulse, '#ffffff', 0.85);
    }
    g.restore();

    // Crisp gold-accent borders framing the diagonal eye strip
    g.save();
    g.globalAlpha = vis;
    drawLine(g, 0, cy - bandH / 2 + skew, W, cy - bandH / 2 - skew * 0.45, 2.5, theme.secondary);
    drawLine(g, 0, cy + bandH / 2 + skew * 0.45, W, cy + bandH / 2 - skew, 2.5, theme.primary);
    g.restore();

    // Realm & Dao Path Kicker right above strip
    if (ctx && vis > 0.2) {
      g.save();
      g.globalAlpha = vis;
      g.font = `700 ${Math.max(12, Math.round(S * 0.026))}px "Be Vietnam Pro",sans-serif`;
      g.textAlign = 'center';
      g.fillStyle = '#f6dfb0';
      g.letterSpacing = '0.2em';
      const realmHeader = `${ctx.realmName.toUpperCase()} · ${ctx.phaseName.toUpperCase()} — ${ctx.path.title.toUpperCase()}`;
      g.fillText(realmHeader, W * 0.5, cy - bandH / 2 - 18);
      g.restore();
    }
  }

  /* --------------------------------------------------------------------------
   * Act II & III: Hero-Specific Live Dao Evolution Choreography!
   * ------------------------------------------------------------------------*/
  function drawPaintedHeroFrame(g, W, H, img, theme, t, ult, rightShift = 0) {
    if (!img || !img.complete || !img.naturalWidth) return;
    const S = Math.min(W, H);
    const enter = easeOut(seg(t, 0.20, 0.40));
    const exit = 1 - seg(t, 0.90, 1);
    const alpha = enter * exit;
    if (alpha <= 0.01) return;

    const h = S * (ult ? 0.66 : 0.58);
    const w = h * (img.naturalWidth / img.naturalHeight);
    const cx = W * 0.24 + rightShift - (1 - enter) * W * 0.18;
    const cy = H * 0.50;

    g.save();
    g.globalAlpha = alpha;
    // Radiant Dao aura behind painted hero
    drawGlow(g, cx, cy, h * 0.66, theme.primary, 0.48);

    // Tilted ink-gold card frame
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.045 + Math.sin(t * 5) * 0.008);
    g.beginPath();
    g.roundRect(-w / 2, -h / 2, w, h, 16);
    g.clip();
    g.drawImage(img, -w / 2, -h / 2, w, h);
    const grad = g.createLinearGradient(0, -h / 2, 0, h / 2);
    grad.addColorStop(0, 'rgba(6,8,12,0.12)');
    grad.addColorStop(0.65, 'rgba(6,8,12,0)');
    grad.addColorStop(1, 'rgba(4,5,8,0.78)');
    g.fillStyle = grad;
    g.fillRect(-w / 2, -h / 2, w, h);
    g.restore();

    // Outer double gold-ink rim
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.045 + Math.sin(t * 5) * 0.008);
    g.strokeStyle = theme.primary;
    g.lineWidth = 2.6;
    g.shadowColor = theme.primary;
    g.shadowBlur = 16;
    g.beginPath();
    g.roundRect(-w / 2, -h / 2, w, h, 16);
    g.stroke();
    g.restore();

    // Seal stamp at top-left of portrait
    drawSealStamp(g, cx - w * 0.42, cy - h * 0.40, Math.max(30, S * 0.056), theme.seal, theme.primary, alpha);
    g.restore();
  }

  // --- HERO 0: HÀN PHONG (Kiếm Ý Luân Hồi · Tam Kiếm · Kiếm Nhãn · Kiếm Phổ · Thiên Kiếm Vực) ---
  function drawHanPhongChoreo(g, W, H, t, ult, ctx, targetFoe) {
    const S = Math.min(W, H), cx = W * 0.62, cy = H * 0.48;
    const evo = ctx ? ctx.evoRank : 0;
    const b = ctx?.battle || { swords: [{ form: 'truy', ready: true }, { form: 'pha', ready: true }, { form: 'ho', ready: true }], activeForm: 'truy' };
    const formColors = { truy: '#5cf4b8', pha: '#ffcf66', ho: '#7de6ff' };
    const formNames = { truy: 'TRUY', pha: 'PHÁ', ho: 'HỘ' };
    const activeCol = formColors[b.activeForm] || '#5cf4b8';
    const act2 = seg(t, 0.22, 0.68);
    const impact = seg(t, 0.68, 1.0);

    // 1. Nguyên Anh+ (evo >= 5) Kiếm Vực giant sky-parting Heavenly Sword
    if (evo >= 5 || ult) {
      const drop = easeOut(seg(t, 0.34, 0.72));
      const sy = -H * 0.4 + drop * (cy + H * 0.34);
      g.save();
      g.globalAlpha = clamp(act2 * 1.4) * (1 - impact * 0.4);
      drawGlow(g, cx, sy, S * 0.36, '#5cf4b8', 0.45);
      drawSpiritSword(g, cx, sy, S * (ult ? 0.76 : 0.56), Math.PI, '#5cf4b8', 0.92, true);
      g.restore();
    }

    // 2. Kim Đan+ (evo >= 3) Kiếm Phổ rotating golden Dao-scroll ring
    if (evo >= 3) {
      const rScroll = S * 0.33 * easeOut(act2);
      drawEllipseRing(g, cx, cy, rScroll, rScroll * 0.42, 2.2, '#ffcf66aa', -0.18, [10, 6]);
      drawEllipseRing(g, cx, cy, rScroll * 1.15, rScroll * 0.48, 1.4, '#5cf4b877', -0.18);
      g.save();
      g.fillStyle = '#ffeab0';
      g.font = `700 ${Math.round(S * 0.032)}px "Cormorant Garamond","Noto Serif",serif`;
      g.textAlign = 'center';
      ['劍', '破', '追', '護', '道', '虛', '命', '斬'].forEach((ch, idx) => {
        const ang = idx * TAU / 8 + t * 2.4;
        g.globalAlpha = 0.75 * easeOut(act2);
        g.fillText(ch, cx + Math.cos(ang) * rScroll * 1.06, cy + Math.sin(ang) * rScroll * 0.44);
      });
      g.restore();
    }

    // 3. The 3 Carved Spirit Swords (Truy / Phá / Hộ) orbiting in 3D perspective!
    const swords = b.swords || [{ form: 'truy', ready: true }, { form: 'pha', ready: true }, { form: 'ho', ready: true }];
    const orbitR = S * (ult ? 0.28 : 0.24) * easeOut(act2) * (1 - impact * 0.55);
    swords.forEach((sw, idx) => {
      const ang = idx * (TAU / 3) + t * 3.8 - 0.8;
      const sx = cx + Math.cos(ang) * orbitR;
      const sy = cy + Math.sin(ang) * orbitR * 0.48;
      const col = formColors[sw.form] || '#5cf4b8';
      const isActive = sw.form === b.activeForm;
      const alpha = sw.ready ? (isActive ? 1 : 0.82) : 0.34;
      const bladeAngle = Math.atan2(cy - sy, cx - sx) + Math.PI / 2;
      drawSpiritSword(g, sx, sy, S * (isActive ? 0.29 : 0.22), bladeAngle, col, alpha, isActive);
      // Floating form calligraphy pill placed cleanly outside the orbit to prevent overlap
      const lx = cx + Math.cos(ang) * (orbitR + S * 0.12);
      const ly = cy + Math.sin(ang) * (orbitR * 0.56 + S * 0.08);
      g.save();
      g.globalAlpha = alpha * easeOut(act2);
      const lbl = formNames[sw.form] || '';
      g.font = `800 ${Math.round(S * 0.021)}px "Be Vietnam Pro",sans-serif`;
      const tw = g.measureText(lbl).width + 14;
      g.fillStyle = 'rgba(6,10,12,0.78)';
      g.strokeStyle = col + 'aa';
      g.lineWidth = 1.2;
      g.beginPath();
      g.roundRect(lx - tw / 2, ly - 10, tw, 20, 10);
      g.fill();
      g.stroke();
      g.fillStyle = col;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(lbl, lx, ly + 0.5);
      g.restore();
    });

    // 4. Trúc Cơ+ (evo >= 1) Kiếm Nhãn Target Weak Point Reticle!
    if (evo >= 1 && act2 > 0.12 && impact < 0.5) {
      const wp = (window.HHLDaoV22 && targetFoe) ? window.HHLDaoV22.weakPointOf(targetFoe) : { name: 'HƯ MÔN', cls: 'hu' };
      const wpCol = wp?.cls === 'tu' ? '#5cf4b8' : wp?.cls === 'dong' ? '#ff7e52' : '#ffcf66';
      const rr = S * 0.13 * easeOut(seg(t, 0.26, 0.52));
      drawEllipseRing(g, cx, cy, rr, rr, 2.2, wpCol, t * 3, [8, 6]);
      drawLine(g, cx - rr * 1.35, cy, cx - rr * 0.7, cy, 2, wpCol);
      drawLine(g, cx + rr * 0.7, cy, cx + rr * 1.35, cy, 2, wpCol);
      drawLine(g, cx, cy - rr * 1.35, cx, cy - rr * 0.7, 2, wpCol);
      drawLine(g, cx, cy + rr * 0.7, cx, cy + rr * 1.35, 2, wpCol);
      g.save();
      g.font = `800 ${Math.round(S * 0.024)}px "Be Vietnam Pro",sans-serif`;
      g.fillStyle = wpCol;
      g.textAlign = 'center';
      g.fillText(`◉ KIẾM NHÃN · ${(wp?.name || 'HƯ MÔN').toUpperCase()}`, cx, cy - rr - 14);
      g.restore();
    }

    // 5. Hóa Thần+ (evo >= 8) Kiếm Kiếp lightning & Đăng Thiên (evo >= 12) Vạn Kiếm rain
    const swarmCount = evo >= 11 ? 48 : evo >= 5 ? 28 : ult ? 24 : 10;
    for (let i = 0; i < swarmCount; i++) {
      const p = seg(t, 0.30 + hash(i) * 0.25, 0.85);
      if (p <= 0 || p >= 1) continue;
      const a = hash(i + 11) * TAU;
      const dist = S * (0.68 - p * 0.62);
      const px = cx + Math.cos(a) * dist;
      const py = cy + Math.sin(a) * dist * 0.65;
      drawLine(g, px, py, px + Math.cos(a) * S * 0.08, py + Math.sin(a) * S * 0.05, 2.4, i % 3 === 0 ? '#ffcf66' : '#5cf4b8');
    }

    // 6. Climax Impact Triple Cross-Screen Sword Cleave!
    if (impact > 0) {
      const q = easeOut(impact);
      const slashAngles = [-0.55, 0.42, -0.06];
      slashAngles.forEach((ang, idx) => {
        const sp = easeOut(seg(impact, idx * 0.08, 0.45 + idx * 0.08));
        if (sp <= 0) return;
        const L = Math.hypot(W, H) * 0.65 * sp;
        const c = Math.cos(ang) * L, s = Math.sin(ang) * L;
        const col = idx === 1 ? '#ffcf66' : activeCol;
        g.save();
        g.globalCompositeOperation = 'lighter';
        drawLine(g, cx - c, cy - s, cx + c, cy + s, (26 - idx * 4) * (1 - q * 0.82) + 2, col);
        drawLine(g, cx - c, cy - s, cx + c, cy + s, (9 - idx * 2) * (1 - q * 0.82) + 1, '#ffffff');
        g.restore();
      });
      drawEllipseRing(g, cx, cy, S * 0.68 * q, S * 0.68 * q, 8 * (1 - q), activeCol);
    }
  }

  // --- HERO 1: LIỄU NGUYỆT (Thủy Nguyệt Hồi Âm · Bình Hồi Âm · Song Bình · Vạn Linh Liên) ---
  function drawLieuNguyetChoreo(g, W, H, t, ult, ctx) {
    const S = Math.min(W, H), cx = W * 0.62, cy = H * 0.46;
    const evo = ctx ? ctx.evoRank : 0;
    const b = ctx?.battle || { echoSlots: [], duAm: 0, phanChan: 0 };
    const act2 = seg(t, 0.20, 0.68);
    const impact = seg(t, 0.68, 1.0);

    // 1. Giant Luminous Moon & Mirror Lake Surface
    const moonR = S * (ult ? 0.25 : 0.20) * easeOut(act2);
    drawGlow(g, cx, cy - S * 0.04, moonR * 1.9, '#7ce0ff', 0.42);
    g.save();
    const mg = g.createRadialGradient(cx - moonR * 0.2, cy - S * 0.08, moonR * 0.1, cx, cy - S * 0.04, moonR);
    mg.addColorStop(0, '#ffffff');
    mg.addColorStop(0.65, '#c9f3ff');
    mg.addColorStop(1, '#4ea8d6');
    g.fillStyle = mg;
    g.globalAlpha = 0.88 * easeOut(act2);
    g.beginPath();
    g.arc(cx, cy - S * 0.04, moonR, 0, TAU);
    g.fill();
    g.restore();

    // Water ripples below
    const lakeY = cy + S * 0.24;
    for (let i = 0; i < 6; i++) {
      const rp = (t * 1.4 + i / 6) % 1;
      drawEllipseRing(g, cx, lakeY, S * 0.46 * rp, S * 0.11 * rp, 2.2 * (1 - rp), '#9beeff' + Math.round((1 - rp) * 180).toString(16).padStart(2, '0'));
    }

    // 2. Porcelain-Jade Bình Hồi Âm (Echo Bottle) floating center-stage
    const bob = Math.sin(t * 7) * 6;
    const bh = S * 0.20 * easeOut(act2);
    const bw = bh * 0.56;
    g.save();
    g.translate(cx, cy + bob);
    g.shadowColor = '#7ce0ff';
    g.shadowBlur = 22;
    const bg = g.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
    bg.addColorStop(0, '#e8fbff');
    bg.addColorStop(0.5, '#6cc7e6');
    bg.addColorStop(1, '#265c82');
    g.fillStyle = bg;
    g.beginPath();
    g.moveTo(-bw * 0.22, -bh * 0.52);
    g.lineTo(bw * 0.22, -bh * 0.52);
    g.bezierCurveTo(bw * 0.22, -bh * 0.22, bw * 0.58, -bh * 0.10, bw * 0.46, bh * 0.34);
    g.quadraticCurveTo(0, bh * 0.54, -bw * 0.46, bh * 0.34);
    g.bezierCurveTo(-bw * 0.58, -bh * 0.10, -bw * 0.22, -bh * 0.22, -bw * 0.22, -bh * 0.52);
    g.closePath();
    g.fill();
    g.strokeStyle = '#fff5d1';
    g.lineWidth = 2;
    g.stroke();
    g.restore();

    // 3. LIVE Echo Orbs orbiting the bottle (Chiến / Sinh / Hộ / Phúc Âm)
    const echoColors = { chien: '#ff7e66', sinh: '#69e5a8', ho: '#70c6ff', phuc: '#f0c665' };
    const slots = (b.echoSlots && b.echoSlots.length)
      ? b.echoSlots
      : [{ type: 'sinh' }, { type: 'ho' }, ...(evo >= 3 ? [{ type: 'chien' }] : [])];
    const orbR = S * 0.26 * easeOut(act2);
    const orbCoords = [];
    slots.forEach((sl, idx) => {
      const ang = idx * (TAU / slots.length) + t * 2.6;
      const ox = cx + Math.cos(ang) * orbR;
      const oy = cy + Math.sin(ang) * orbR * 0.45;
      const col = echoColors[sl.type] || '#7ce0ff';
      orbCoords.push([ox, oy, col]);
      drawGlow(g, ox, oy, S * 0.08, col, 0.9);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ox, oy, S * 0.018, 0, TAU);
      g.fill();
    });
    // Song Bình / Vạn Linh harmonic threads connecting orbs
    if (orbCoords.length >= 2) {
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < orbCoords.length; i++) {
        const a = orbCoords[i], c = orbCoords[(i + 1) % orbCoords.length];
        drawLine(g, a[0], a[1], c[0], c[1], 2.4, '#b8f4ffaa');
      }
      g.restore();
    }

    // 4. Climax Water-Lotus Bloom + Rising Healing Petals
    if (impact > 0) {
      const q = easeOut(impact);
      for (let layer = 2; layer >= 0; layer--) {
        const petals = ult ? 12 : 8;
        for (let i = 0; i < petals; i++) {
          const ang = i * TAU / petals + layer * 0.25 + q * 0.7;
          const L = S * (0.16 + layer * 0.11) * q;
          g.save();
          g.globalAlpha = (1 - q * 0.55) * 0.82;
          g.fillStyle = ['#ffffff', '#9beeff', '#58c9b9'][layer];
          g.beginPath();
          g.ellipse(cx + Math.cos(ang) * L * 0.55, cy + Math.sin(ang) * L * 0.34, L * 0.52, L * 0.16, ang, 0, TAU);
          g.fill();
          g.restore();
        }
      }
      drawEllipseRing(g, cx, cy, S * 0.62 * q, S * 0.62 * q, 6 * (1 - q), '#b9ffe2');
    }
  }

  // --- HERO 2: THẠCH CƯƠNG (Trấn Nhạc Bất Động · Lời Thề Mở · Tam Thức · Trấn Nhạc Pháp Thân) ---
  function drawThachCuongChoreo(g, W, H, t, ult, ctx) {
    const S = Math.min(W, H), cx = W * 0.62, cy = H * 0.52;
    const evo = ctx ? ctx.evoRank : 0;
    const b = ctx?.battle || { stance: 'bat_dong', sonThe: 20, khiHuyet: 0 };
    const act2 = seg(t, 0.20, 0.68);
    const impact = seg(t, 0.68, 1.0);
    const stanceCol = b.stance === 'phan_chan' ? '#ff9654' : b.stance === 'khai_son' ? '#ffe07d' : '#e5b85c';

    // 1. Kim Đan+ (evo >= 3) or Ult: Towering Trấn Nhạc Pháp Thân Mountain Colossus rising!
    if (evo >= 3 || ult) {
      const rise = easeOut(act2);
      const mh = S * (ult ? 0.68 : 0.52);
      const my = cy + S * 0.22 + (1 - rise) * S * 0.35;
      g.save();
      g.globalAlpha = 0.85 * rise;
      const mg = g.createLinearGradient(cx, my - mh, cx, my + S * 0.18);
      mg.addColorStop(0, '#f3ca6b');
      mg.addColorStop(0.45, '#7c5d32');
      mg.addColorStop(1, '#23180c');
      g.fillStyle = mg;
      g.beginPath();
      g.moveTo(cx - mh * 0.72, my + S * 0.15);
      g.lineTo(cx - mh * 0.44, my - mh * 0.42);
      g.lineTo(cx - mh * 0.22, my - mh * 0.30);
      g.lineTo(cx, my - mh * 0.92);
      g.lineTo(cx + mh * 0.24, my - mh * 0.32);
      g.lineTo(cx + mh * 0.46, my - mh * 0.45);
      g.lineTo(cx + mh * 0.72, my + S * 0.15);
      g.closePath();
      g.fill();
      g.strokeStyle = stanceCol;
      g.lineWidth = 2.5;
      g.stroke();
      // Glowing golden Pháp Thân eyes / core fissure
      drawGlow(g, cx, my - mh * 0.50, S * 0.12, '#ffe594', 0.9);
      if (evo >= 8) {
        // Sơn Băng magma cracks!
        drawLine(g, cx, my - mh * 0.80, cx - mh * 0.18, my - mh * 0.25, 3, '#ff6a33');
        drawLine(g, cx, my - mh * 0.75, cx + mh * 0.22, my - mh * 0.20, 3, '#ff6a33');
      }
      g.restore();
    }

    // 2. Lời Thề Mở Golden Oath Chains stretching from left-side hero toward center fortress
    g.save();
    g.globalAlpha = easeOut(act2) * 0.9;
    const links = 9;
    for (let i = 0; i < links; i++) {
      const u = i / links;
      const lx = W * 0.32 + (cx - W * 0.32) * u;
      const ly = cy + Math.sin(u * Math.PI) * S * 0.08 + Math.sin(t * 14 + i) * 3;
      drawEllipseRing(g, lx, ly, S * 0.028, S * 0.014, 3, '#ffd978', u * 0.6);
    }
    g.restore();

    // 3. Stance Sacred Hexagonal Mountain Seal (Bất Động / Phản Chấn / Khai Sơn)
    const hexR = S * 0.24 * easeOut(act2);
    g.save();
    g.translate(cx, cy);
    g.rotate(t * (b.stance === 'khai_son' ? 1.8 : 0.6));
    g.strokeStyle = stanceCol;
    g.lineWidth = 3.2;
    g.shadowColor = stanceCol;
    g.shadowBlur = 18;
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6;
      const px = Math.cos(a) * hexR, py = Math.sin(a) * hexR;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.stroke();
    g.restore();

    // 4. Climax Impact: Tectonic Crater Slam & Flying Rock Shards!
    if (impact > 0) {
      const q = easeOut(impact);
      for (let i = 0; i < 12; i++) {
        const a = i * TAU / 12;
        const len = S * 0.55 * q;
        drawLine(g, cx, cy + S * 0.14, cx + Math.cos(a) * len, cy + S * 0.14 + Math.sin(a) * len * 0.34, 6 * (1 - q) + 1, '#ffd46b');
      }
      drawEllipseRing(g, cx, cy + S * 0.14, S * 0.66 * q, S * 0.22 * q, 10 * (1 - q), '#ffe394');
      for (let i = 0; i < 28; i++) {
        const a = -hash(i) * Math.PI;
        const dist = S * (0.18 + hash(i + 4) * 0.52) * q;
        const rx = cx + Math.cos(a) * dist;
        const ry = cy + S * 0.14 + Math.sin(a) * dist + q * q * S * 0.28;
        g.fillStyle = i % 2 ? '#e5b85c' : '#856c4b';
        g.fillRect(rx, ry, 5 + hash(i + 2) * 7, 5 + hash(i + 5) * 7);
      }
    }
  }

  // --- HERO 3: DIỆM LINH (Tam Muội Tân Lô · Nhiệt/Áp Live Gauges · Hỏa Ấn · Kiếp Hỏa) ---
  function drawDiemLinhChoreo(g, W, H, t, ult, ctx) {
    const S = Math.min(W, H), cx = W * 0.62, cy = H * 0.48;
    const evo = ctx ? ctx.evoRank : 0;
    const b = ctx?.battle || { heat: 55, pressure: 40, mode: 'tu', kiepHoaActive: false };
    const act2 = seg(t, 0.20, 0.68);
    const impact = seg(t, 0.68, 1.0);
    const isKiep = !!b.kiepHoaActive || (evo >= 8 && b.heat >= 90);

    // 1. Tam Muội Tân Lô Spinning Bronze-Gold Furnace Core + LIVE Heat & Pressure Ring Gauges!
    const rOuter = S * 0.27 * easeOut(act2);
    const rInner = S * 0.20 * easeOut(act2);
    drawGlow(g, cx, cy, rOuter * 1.8, isKiep ? '#ff3a1f' : '#ff7b3b', 0.52);

    // Base tracks
    drawEllipseRing(g, cx, cy, rOuter, rOuter, 5, 'rgba(255,210,140,0.18)');
    drawEllipseRing(g, cx, cy, rInner, rInner, 5, 'rgba(255,120,60,0.20)');

    // LIVE Heat arc (inner ring)
    const heatPct = clamp((b.heat || 30) / 100) * easeOut(act2);
    g.save();
    g.strokeStyle = '#ff6a2b';
    g.lineWidth = 7;
    g.shadowColor = '#ff5a1f';
    g.shadowBlur = 16;
    g.beginPath();
    g.arc(cx, cy, rInner, -Math.PI / 2, -Math.PI / 2 + TAU * heatPct);
    g.stroke();
    // LIVE Pressure arc (outer ring)
    const pressPct = clamp((b.pressure || 20) / 100) * easeOut(act2);
    g.strokeStyle = '#ffe27a';
    g.lineWidth = 6;
    g.shadowColor = '#ffd04d';
    g.beginPath();
    g.arc(cx, cy, rOuter, -Math.PI / 2, -Math.PI / 2 + TAU * pressPct);
    g.stroke();
    g.restore();

    // Live gauge readout text inside furnace
    g.save();
    g.globalAlpha = easeOut(act2) * (1 - impact * 0.7);
    g.textAlign = 'center';
    g.font = `800 ${Math.round(S * 0.023)}px "Be Vietnam Pro",sans-serif`;
    g.fillStyle = '#ffeab0';
    g.fillText(`NHIỆT ${b.heat || 0}% · ÁP ${b.pressure || 0}%`, cx, cy - rOuter - 14);
    g.restore();

    // 2. Furnace inner flame vortex (compressing in Tụ Hỏa, expanding wings in Tán Hỏa)
    const swirl = b.mode === 'tu' ? (1 - act2 * 0.45) : (0.7 + act2 * 0.45);
    for (let i = 0; i < (ult ? 36 : 22); i++) {
      const a = i * (TAU / 12) + t * 5.2;
      const dist = rInner * (0.25 + hash(i) * 0.75) * swirl;
      const fx = cx + Math.cos(a) * dist;
      const fy = cy + Math.sin(a) * dist;
      drawGlow(g, fx, fy, S * 0.045, i % 2 ? '#ffe07d' : '#ff5a1f', 0.85);
    }

    // 3. Three Blazing Hỏa Ấn Fire Seals orbiting and converging!
    for (let i = 0; i < 3; i++) {
      const a = i * (TAU / 3) - t * 3.1;
      const d = S * 0.34 * (1 - impact * 0.8) * easeOut(act2);
      const sx = cx + Math.cos(a) * d, sy = cy + Math.sin(a) * d * 0.65;
      drawSealStamp(g, sx, sy, S * 0.052, '印', '#ff7b3b', easeOut(act2) * (1 - impact * 0.8));
    }

    // 4. Kiếp Hỏa black-gold tribulation arcs
    if (isKiep) {
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 6; i++) {
        let px = cx, py = cy;
        const baseA = i * TAU / 6 + t * 4;
        for (let step = 1; step <= 5; step++) {
          const nx = cx + Math.cos(baseA) * step * S * 0.075 + (hash(i * 11 + step + Math.floor(t * 24)) - 0.5) * 26;
          const ny = cy + Math.sin(baseA) * step * S * 0.075 + (hash(i * 7 + step + Math.floor(t * 24)) - 0.5) * 26;
          drawLine(g, px, py, nx, ny, 2.6, '#ffe58f');
          px = nx; py = ny;
        }
      }
      g.restore();
    }

    // 5. Climax Impact: Blazing Phoenix Supernova Pillar!
    if (impact > 0) {
      const q = easeOut(impact);
      const pw = S * (ult ? 0.42 : 0.28) * q * (1 + Math.sin(t * 50) * 0.06);
      const gr = g.createLinearGradient(cx - pw, 0, cx + pw, 0);
      gr.addColorStop(0, 'rgba(255,60,0,0)');
      gr.addColorStop(0.25, '#ff5a1fcc');
      gr.addColorStop(0.5, '#fff8cf');
      gr.addColorStop(0.75, '#ff5a1fcc');
      gr.addColorStop(1, 'rgba(255,60,0,0)');
      g.save();
      g.globalAlpha = 1 - q * 0.4;
      g.fillStyle = gr;
      g.fillRect(cx - pw, 0, pw * 2, H);
      g.restore();
      drawEllipseRing(g, cx, cy, S * 0.72 * q, S * 0.72 * q, 9 * (1 - q), '#ffe07d');
    }
  }

  // --- HERO 4: TẠ VÂN CHI (Cửu Cung Thiên Đồ · Trận Môn · Thiên Đồ Dự Nét · Tam Thiên Phân Nhánh) ---
  function drawTaVanChiChoreo(g, W, H, t, ult, ctx) {
    const S = Math.min(W, H), cx = W * 0.62, cy = H * 0.50;
    const evo = ctx ? ctx.evoRank : 0;
    const b = ctx?.battle || { gates: ['thien', 'dia'], thienCo: 20, tranVan: 0 };
    const act2 = seg(t, 0.20, 0.68);
    const impact = seg(t, 0.68, 1.0);

    // 1. Expanding Celestial Bagua Ring & 3D Tilted 9-Palace Lo Shu Grid!
    const outerR = S * (ult ? 0.38 : 0.32) * easeOut(act2);
    drawEllipseRing(g, cx, cy, outerR, outerR * 0.64, 2.8, '#c59eff', 0);
    drawEllipseRing(g, cx, cy, outerR * 0.82, outerR * 0.52, 1.6, '#ffe394aa', 0, [8, 5]);

    // Rotating 8 Bagua Trigrams
    g.save();
    g.fillStyle = '#ffe8a8';
    g.font = `700 ${Math.round(S * 0.042)}px serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    [...'☰☱☲☳☴☵☶☷'].forEach((ch, idx) => {
      const a = idx * TAU / 8 + t * 1.4;
      g.globalAlpha = 0.85 * easeOut(act2);
      g.fillText(ch, cx + Math.cos(a) * outerR * 0.91, cy + Math.sin(a) * outerR * 0.58);
    });
    g.restore();

    // 3x3 Nine Palaces nodes with active gate highlight!
    const sp = S * 0.135 * easeOut(act2);
    const activeIds = new Set(evo >= 4 ? (b.palaces || ['thien', 'dia', 'nhan']) : (b.gates || ['thien', 'dia']));
    const palaceIds = ['thien', 'dia', 'nhan', 'phong', 'loi', 'thuy', 'son', 'anh', 'hu'];
    const palaceLabels = ['天', '地', '人', '風', '雷', '水', '山', '影', '虛'];
    const pts = [];
    for (let i = 0; i < 9; i++) {
      const gx = (i % 3) - 1, gy = Math.floor(i / 3) - 1;
      const px = cx + gx * sp, py = cy + gy * sp * 0.66;
      const lit = activeIds.has(palaceIds[i]);
      pts.push({ px, py, lit });
      drawEllipseRing(g, px, py, S * 0.036, S * 0.024, lit ? 2.8 : 1.4, lit ? '#ffe394' : '#c59eff88');
      if (lit) drawGlow(g, px, py, S * 0.065, '#ffe394', 0.72);
      g.save();
      g.fillStyle = lit ? '#fff8df' : '#d8c2ff';
      g.font = `700 ${Math.round(S * 0.024)}px serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(palaceLabels[i], px, py);
      g.restore();
    }

    // Constellation fate threads linking active palaces
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (Math.hypot(pts[i].px - pts[j].px, pts[i].py - pts[j].py) < sp * 1.35) {
          const both = pts[i].lit || pts[j].lit;
          drawLine(g, pts[i].px, pts[i].py, pts[j].px, pts[j].py, both ? 2.2 : 1, both ? '#ffe394cc' : '#a884f055');
        }
      }
    }
    g.restore();

    // 2. Thiên Đồ Branching Future Fate Lines (Trúc Cơ+ / Nguyên Anh+)
    if (act2 > 0.25) {
      const bp = easeOut(seg(t, 0.30, 0.68));
      const branches = evo >= 11 ? 3 : evo >= 3 ? 2 : 1;
      for (let k = 0; k < branches; k++) {
        const yOff = (k - (branches - 1) / 2) * S * 0.14;
        g.save();
        g.strokeStyle = k === 0 ? '#78e6ff' : '#ffe394';
        g.lineWidth = 2.4;
        g.setLineDash([10, 6]);
        g.beginPath();
        g.moveTo(W * 0.34, cy);
        g.quadraticCurveTo(cx - S * 0.1, cy + yOff, cx + S * 0.28 * bp, cy + yOff * 0.8);
        g.stroke();
        g.restore();
      }
    }

    // 3. Climax Impact: Heavenly Starfall Pillars descending onto all 9 Palaces!
    if (impact > 0) {
      const q = easeOut(impact);
      pts.forEach((pt, idx) => {
        if (!ult && idx % 2 === 1 && !pt.lit) return;
        g.save();
        g.globalCompositeOperation = 'lighter';
        drawLine(g, pt.px, 0, pt.px, pt.py, (pt.lit ? 9 : 4.5) * (1 - q * 0.8) + 1, pt.lit ? '#fff3c4' : '#c59eff');
        drawGlow(g, pt.px, pt.py, S * 0.11 * (1 - q * 0.5), '#78e6ff', 0.85);
        g.restore();
      });
      drawEllipseRing(g, cx, cy, S * 0.68 * q, S * 0.44 * q, 7 * (1 - q), '#ffe394');
    }
  }

  /* --------------------------------------------------------------------------
   * Act III: Hit-Stop Impact Frame + Calligraphic Title Slam
   * ------------------------------------------------------------------------*/
  function drawImpactFlashFrame(g, W, H, t, theme) {
    // Crisp 2-beat Donghua / Manga high-contrast hit-stop right at t = 0.68..0.725
    if (t < 0.68 || t > 0.728) return;
    const inv = t < 0.703;
    g.save();
    g.fillStyle = inv ? '#fff9ea' : theme.ink;
    g.fillRect(0, 0, W, H);
    // Razor radial speed lines
    const cx = W * 0.58, cy = H * 0.49, R = Math.hypot(W, H);
    g.fillStyle = inv ? '#07080b' : theme.primary;
    for (let k = 0; k < 44; k++) {
      const ang = k * TAU / 44 + hash(k) * 0.08;
      const r0 = Math.min(W, H) * (0.28 + hash(k + 5) * 0.26);
      g.beginPath();
      g.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      g.lineTo(cx + Math.cos(ang - 0.016) * R, cy + Math.sin(ang - 0.016) * R);
      g.lineTo(cx + Math.cos(ang + 0.016) * R, cy + Math.sin(ang + 0.016) * R);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function drawCalligraphyTitle(g, W, H, name, skill, subtitle, theme, t, ult) {
    const enter = easeOut(seg(t, 0.71, 0.81));
    const exit = 1 - seg(t, 0.93, 1.0);
    const alpha = enter * exit;
    if (alpha <= 0.01) return;
    const S = Math.min(W, H);
    const ty = H * 0.80;

    g.save();
    g.globalAlpha = alpha;
    // Ink brush ribbon behind skill name
    const ribW = Math.min(W * 0.88, S * 1.15) * enter;
    const rg = g.createLinearGradient(W / 2 - ribW / 2, ty, W / 2 + ribW / 2, ty);
    rg.addColorStop(0, 'rgba(0,0,0,0)');
    rg.addColorStop(0.18, 'rgba(6,8,12,0.88)');
    rg.addColorStop(0.82, 'rgba(6,8,12,0.88)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(W / 2 - ribW / 2, ty - S * 0.068, ribW, S * 0.138);
    drawLine(g, W / 2 - ribW * 0.42, ty - S * 0.068, W / 2 + ribW * 0.42, ty - S * 0.068, 1.5, theme.secondary + '99');
    drawLine(g, W / 2 - ribW * 0.42, ty + S * 0.070, W / 2 + ribW * 0.42, ty + S * 0.070, 1.5, theme.primary + '99');

    // Slam-scale skill calligraphy
    const sc = 1.65 - 0.65 * enter;
    const fs = Math.min(S * (ult ? 0.082 : 0.068), W * 1.35 / Math.max(8, String(skill).length));
    g.save();
    g.translate(W / 2, ty - S * 0.012);
    g.scale(sc, sc);
    g.font = `700 ${Math.round(fs)}px "Cormorant Garamond","Noto Serif",serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = Math.max(4, fs * 0.14);
    g.strokeStyle = '#050608';
    g.strokeText(skill, 0, 0, W * 0.88);
    g.shadowColor = theme.primary;
    g.shadowBlur = 22;
    const tg = g.createLinearGradient(0, -fs / 2, 0, fs / 2);
    tg.addColorStop(0, '#fffbf0');
    tg.addColorStop(0.55, '#ffe7a8');
    tg.addColorStop(1, theme.primary);
    g.fillStyle = tg;
    g.fillText(skill, 0, 0, W * 0.88);
    g.restore();

    // Active Dao Mechanism Subtitle
    g.font = `700 ${Math.max(11, Math.round(S * 0.023))}px "Be Vietnam Pro",sans-serif`;
    g.textAlign = 'center';
    g.fillStyle = '#e8d4a6';
    g.fillText(`${name.toUpperCase()} · ${subtitle}`, W / 2, ty + S * 0.044, W * 0.9);
    g.restore();
  }

  /* --------------------------------------------------------------------------
   * Multi-Hero LỤC ĐẠO HỢP KÍCH Combo Cinema (Slanted Multi-Portrait Montage!)
   * ------------------------------------------------------------------------*/
  function playComboCinema(casterName, skillName, speed) {
    const team = (typeof S !== 'undefined' && S?.party) ? S.party.filter(h => h && h.cur > 0) : [];
    const dur = Math.max(750, Math.round(2500 / Math.max(1, speed * 0.65)));
    return runCanvasCinema(dur, (g, W, H, t, cues) => {
      const Smin = Math.min(W, H);
      if (!cues.a && t >= 0.05) { cues.a = true; playCue('alert'); }
      if (!cues.b && t >= 0.45) { cues.b = true; playCue('skill'); }
      if (!cues.c && t >= 0.70) { cues.c = true; playCue('ult'); }

      g.fillStyle = '#040509';
      g.fillRect(0, 0, W, H);

      // Slanted portrait strips for every living party member!
      const n = Math.max(1, team.length);
      const enter = easeOut(seg(t, 0, 0.36));
      const stripW = W / n;
      team.forEach((h, idx) => {
        const hi = typeof HEROES !== 'undefined' ? HEROES.findIndex(x => x.n === h.n) : idx;
        const th = HERO_THEMES[Math.max(0, hi)] || HERO_THEMES[0];
        const im = getHeroPortraitImg(Math.max(0, hi));
        const x0 = idx * stripW;
        const sl = W * 0.04;
        const drop = (1 - easeOut(seg(t, idx * 0.05, 0.32 + idx * 0.05))) * (idx % 2 ? -H : H);

        g.save();
        g.translate(0, drop);
        g.beginPath();
        g.moveTo(x0 + sl, 0);
        g.lineTo(x0 + stripW + sl, 0);
        g.lineTo(x0 + stripW - sl, H);
        g.lineTo(x0 - sl, H);
        g.closePath();
        g.clip();
        g.fillStyle = th.mid;
        g.fillRect(x0 - sl, 0, stripW + sl * 2, H);
        if (im && im.complete && im.naturalWidth) {
          const sc = Math.max((stripW + sl * 2) / im.naturalWidth, H / im.naturalHeight) * 1.08;
          const dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
          g.drawImage(im, x0 + stripW / 2 - dw / 2, H * 0.44 - dh * 0.44, dw, dh);
        }
        g.fillStyle = th.primary + '28';
        g.fillRect(x0 - sl, 0, stripW + sl * 2, H);
        g.restore();
        drawLine(g, x0 + sl, 0, x0 - sl, H, 2.5, '#f4d382');
      });

      // Center Five-Element Convergence Taiji Vortex
      const conv = easeOut(seg(t, 0.42, 0.85));
      if (conv > 0) {
        drawGlow(g, W / 2, H / 2, Smin * 0.52 * conv, '#ffe08a', 0.8);
        for (let k = 0; k < 5; k++) {
          const a = k * TAU / 5 + t * 4.5;
          drawEllipseRing(g, W / 2, H / 2, Smin * (0.14 + k * 0.06) * conv, Smin * (0.09 + k * 0.04) * conv, 3, HERO_THEMES[k].primary, a);
        }
      }
      drawImpactFlashFrame(g, W, H, t, HERO_THEMES[0]);
      drawCalligraphyTitle(g, W, H, team.map(x => x.n).join(' · ') || casterName, skillName, 'NGŨ ĐẠO HỢP NHẤT · CỘNG MINH THIÊN ĐỊA', HERO_THEMES[0], t, true);
      drawLetterbox(g, W, H, easeOut(seg(t, 0, 0.14)) * (1 - seg(t, 0.92, 1)), '#f2cf7a');
    });
  }

  /* --------------------------------------------------------------------------
   * Boss / Enemy Dramatic Cut-In
   * ------------------------------------------------------------------------*/
  function playEnemyCinema(src, name, skill, col, speed) {
    const dur = Math.max(600, Math.round(1450 / Math.max(1, speed * 0.7)));
    const bossTheme = { bg: '#160408', mid: '#4b0f18', primary: col || '#ff5247', secondary: '#ffbd6e', accent: '#ff2f3d', seal: '妖', ink: '#0d0204' };
    const im = new Image();
    if (src) im.src = src;
    return runCanvasCinema(dur, (g, W, H, t, cues) => {
      if (!cues.a && t >= 0.06) { cues.a = true; playCue('alert'); }
      if (!cues.b && t >= 0.65) { cues.b = true; playCue('brk'); }
      const Smin = Math.min(W, H);
      drawBackdrop(g, W, H, bossTheme, getBiomeImage(), t, true);
      const pulse = easeOut(seg(t, 0.08, 0.65));
      drawGlow(g, W / 2, H * 0.46, Smin * 0.45 * pulse, bossTheme.primary, 0.75);
      if (im.complete && im.naturalWidth) {
        const z = Smin * (0.50 + pulse * 0.16);
        g.save();
        g.shadowColor = bossTheme.primary;
        g.shadowBlur = 28;
        g.drawImage(im, W / 2 - z / 2, H * 0.46 - z / 2, z, z);
        g.restore();
      }
      drawImpactFlashFrame(g, W, H, t, bossTheme);
      drawCalligraphyTitle(g, W, H, name, skill, 'YÊU KHÍ TRÙM ÁP · PHÒNG NGỰ CHUẨN BỊ', bossTheme, t, true);
      drawLetterbox(g, W, H, easeOut(seg(t, 0, 0.14)) * (1 - seg(t, 0.9, 1)), bossTheme.primary);
    });
  }

  /* --------------------------------------------------------------------------
   * Main Hero 3-Act Cinematic Player
   * ------------------------------------------------------------------------*/
  function playHeroCinema(heroIdx, name, skill, target, mode, speed) {
    const ult = mode === 'ult';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || !!document.body?.classList?.contains('hhl-reduced-motion');
    const theme = HERO_THEMES[heroIdx] || HERO_THEMES[0];
    const portrait = getHeroPortraitImg(heroIdx);
    const biomeImg = getBiomeImage();
    const ctx = window.HHLDaoV22 ? window.HHLDaoV22.getHeroContext(name) : null;
    const subtitle = ctx ? ctx.cinemaTag : (ult ? 'TUYỆT KỸ ĐẠO PHÁP' : 'ĐẠO THUẬT KHAI TRIỂN');
    if (mode !== 'basic') recordCinemaLog({ speaker: name, title: skill, subtitle });

    if (reduced) {
      return runCanvasCinema(520, (g, W, H, t) => {
        drawBackdrop(g, W, H, theme, biomeImg, 0.5, ult);
        drawPaintedHeroFrame(g, W, H, portrait, theme, 0.5, ult, W * 0.24);
        drawCalligraphyTitle(g, W, H, name, skill, subtitle, theme, 0.84, ult);
        drawLetterbox(g, W, H, 1, theme.secondary);
      });
    }

    // Snappy micro-cut for basic attacks (skipped at speed >= 4)
    if (mode === 'basic') {
      if (speed >= 4) return Promise.resolve();
      const bDur = Math.max(240, Math.round(420 / Math.max(1, speed * 0.65)));
      return runCanvasCinema(bDur, (g, W, H, t) => {
        const Smin = Math.min(W, H);
        const vis = Math.sin(t * Math.PI);
        g.save();
        g.globalAlpha = vis * 0.85;
        const bandH = Smin * 0.22;
        const cy = H * 0.5;
        g.fillStyle = theme.ink + 'dd';
        g.fillRect(0, cy - bandH / 2, W, bandH);
        drawLine(g, 0, cy - bandH / 2, W, cy - bandH / 2, 2, theme.primary);
        drawLine(g, 0, cy + bandH / 2, W, cy + bandH / 2, 2, theme.secondary);
        if (portrait && portrait.complete && portrait.naturalWidth) {
          const ph = bandH * 1.18, pw = ph * (portrait.naturalWidth / portrait.naturalHeight);
          g.drawImage(portrait, W * 0.16 + t * 24, cy - ph / 2, pw, ph);
        }
        drawAnamorphicFlare(g, W * (0.3 + t * 0.5), cy, W * 0.34, 4, theme.primary, 0.9);
        g.font = `700 ${Math.round(Smin * 0.044)}px "Cormorant Garamond","Noto Serif",serif`;
        g.fillStyle = '#fff3d4';
        g.textAlign = 'right';
        g.textBaseline = 'middle';
        g.fillText(`${name} · ${ctx?.battle?.activeForm ? (window.HHLDaoV22?.SWORD_META?.[ctx.battle.activeForm]?.n || skill) : skill}`, W * 0.90, cy);
        g.restore();
      });
    }

    // V27.1.1: Combat speed must not collapse skill/ultimate cinematics into a sub-second flash.
    // Only the explicit reduced-motion preference uses the short 520ms presentation above.
    const baseDur = ult ? 2850 : 1900;
    const speedScale = Math.max(1, Math.min(1.35, speed * 0.62));
    const dur = Math.max(ult ? 2200 : 1500, Math.round(baseDur / speedScale));
    const isSupport = heroIdx === 1 || heroIdx === 4;

    return runCanvasCinema(dur, (g, W, H, t, cues) => {
      // Layered audio synced precisely to visual beats
      if (!cues.eye && t >= 0.05) { cues.eye = true; playCue(ult ? 'alert' : 'tick'); }
      if (!cues.charge && t >= 0.30) { cues.charge = true; playCue(isSupport ? 'skill' : 'swing'); }
      if (!cues.hit && t >= 0.68) {
        cues.hit = true;
        playCue(ult ? 'ult' : (isSupport ? 'heal' : 'brk'));
      }
      if (!cues.after && ult && t >= 0.80) { cues.after = true; playCue(isSupport ? 'win' : 'crit'); }

      const Smin = Math.min(W, H);
      // Dynamic camera rig: dolly zoom + impact damped spring shake!
      const impact = seg(t, 0.68, 1.0);
      const shakeAmp = impact > 0 ? Math.pow(1 - impact, 2) * Smin * (ult ? 0.032 : 0.018) : 0;
      const sx = Math.sin(t * 210) * shakeAmp;
      const sy = Math.cos(t * 265) * shakeAmp;
      const zoom = 1 + Math.sin(seg(t, 0.22, 0.72) * Math.PI) * (ult ? 0.075 : 0.04);

      g.save();
      g.translate(W / 2 + sx, H / 2 + sy);
      g.scale(zoom, zoom);
      g.translate(-W / 2, -H / 2);

      // Background + atmospheric ink motes
      drawBackdrop(g, W, H, theme, biomeImg, t, ult);

      // Drifting foreground/midground spirit motes
      const moteCount = ult ? 38 : 22;
      for (let i = 0; i < moteCount; i++) {
        const mx = (hash(i + 1) * W + Math.sin(t * 5 + i) * 28 + W) % W;
        const my = (H - ((t * (0.45 + hash(i + 2) * 0.5) + hash(i + 3)) % 1) * H);
        g.fillStyle = i % 3 === 0 ? theme.secondary + '99' : theme.primary + '88';
        g.beginPath();
        g.arc(mx, my, 1.4 + hash(i + 4) * 2.8, 0, TAU);
        g.fill();
      }

      // Act I: Dramatic diagonal Eye Close-Up Strip (0.00 -> 0.22)
      if (t < 0.24) {
        drawActOneEyeStrip(g, W, H, portrait, theme, t, ctx);
      }

      // Act II & III: Painted Hero Bust + Hero-Specific LIVE Dao Choreography!
      if (t >= 0.19) {
        drawPaintedHeroFrame(g, W, H, portrait, theme, t, ult);
        if (heroIdx === 0) drawHanPhongChoreo(g, W, H, t, ult, ctx, target);
        else if (heroIdx === 1) drawLieuNguyetChoreo(g, W, H, t, ult, ctx);
        else if (heroIdx === 2) drawThachCuongChoreo(g, W, H, t, ult, ctx);
        else if (heroIdx === 3) drawDiemLinhChoreo(g, W, H, t, ult, ctx);
        else drawTaVanChiChoreo(g, W, H, t, ult, ctx);
      }

      g.restore();

      // Post-processing: Hit-stop Impact Frame + RGB Chromatic Split glow
      drawImpactFlashFrame(g, W, H, t, theme);
      if (impact > 0.04 && impact < 0.42) {
        g.save();
        g.globalCompositeOperation = 'lighter';
        g.globalAlpha = (1 - seg(impact, 0.04, 0.42)) * 0.25;
        g.fillStyle = theme.primary;
        g.fillRect(0, 0, W, H);
        g.restore();
      }

      // Soft cinema vignette
      const vg = g.createRadialGradient(W / 2, H / 2, Smin * 0.34, W / 2, H / 2, Math.hypot(W, H) * 0.62);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.68)');
      g.fillStyle = vg;
      g.fillRect(0, 0, W, H);

      // Calligraphic Skill Title + Live Dao Mechanism Subtitle
      drawCalligraphyTitle(g, W, H, name, skill, subtitle, theme, t, ult);

      // Anamorphic 2.39:1 Widescreen Letterbox Bars
      const lb = easeOut(seg(t, 0, 0.10)) * (1 - seg(t, 0.93, 1.0));
      drawLetterbox(g, W, H, lb, theme.secondary);
    });
  }

  function recordCinemaLog(entry) {
    window.HHL_CUTSCENE_LOG = window.HHL_CUTSCENE_LOG || [];
    window.HHL_CUTSCENE_LOG.push({
      ts: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      ...entry
    });
    if (window.HHL_CUTSCENE_LOG.length > 60) window.HHL_CUTSCENE_LOG.shift();
  }

  function openCinemaLogModal() {
    document.getElementById('v22-cinema-log-modal')?.remove();
    const list = (window.HHL_CUTSCENE_LOG || []).slice().reverse();
    const wrap = document.createElement('div');
    wrap.id = 'v22-cinema-log-modal';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483200;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,8,10,.84);backdrop-filter:blur(5px)';
    const rows = list.length
      ? list.map(r => `<div style="padding:7px 9px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,99,.25)"><b style="color:#f6dfa6">[${r.ts}] ${r.speaker || 'Cảnh'}</b> — <span>${r.title || ''}</span>${r.subtitle ? `<div style="font-size:11.5px;color:#cfc5b1;margin-top:2px">${r.subtitle}</div>` : ''}</div>`).join('')
      : '<p style="color:#b8ad99;font-size:13px">Chưa có hoạt cảnh nào được ghi nhận trong phiên chơi này.</p>';
    wrap.innerHTML =
      '<div style="max-width:560px;width:100%;max-height:80vh;overflow:auto;padding:20px;border-radius:14px;border:1px solid rgba(212,175,99,.52);background:linear-gradient(165deg,#1d1914,#111517);color:#f0e4cd">' +
        '<h3 style="margin:0 0 10px;font-family:serif;color:#f6dfa6">📜 NHẬT KÝ HOẠT CẢNH (L)</h3>' +
        '<div style="display:grid;gap:8px">' + rows + '</div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:14px"><button type="button" id="v22-cl-close" style="padding:8px 14px;border-radius:8px;border:1px solid #f6df9d;background:linear-gradient(180deg,#d8af5b,#9d742b);color:#181209;font-weight:700;cursor:pointer">Đóng (Esc)</button></div>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.querySelector('#v22-cl-close').onclick = () => wrap.remove();
    wrap.addEventListener('click', e => { if (e.target === wrap) wrap.remove(); });
  }

  /* --------------------------------------------------------------------------
   * Canvas Stage Runner (Guaranteed Cleanup + Instant Skip on Click/Esc/Space + Log L)
   * ------------------------------------------------------------------------*/
  function runCanvasCinema(durMs, renderFn, logMeta) {
    if (logMeta) recordCinemaLog(logMeta);
    return new Promise(resolve => {
      document.getElementById('v22-cinema-stage')?.remove();
      const root = document.createElement('div');
      root.id = 'v22-cinema-stage';
      root.style.cssText = 'position:fixed;inset:0;z-index:2147483100;background:transparent;cursor:pointer;touch-action:none;user-select:none';

      const cv = document.createElement('canvas');
      cv.style.cssText = 'display:block;width:100%;height:100%';
      const logBtn = document.createElement('button');
      logBtn.type = 'button';
      logBtn.className = 'v22-cinema-log';
      logBtn.textContent = '📜 Nhật ký (L)';
      logBtn.style.cssText = 'position:fixed;top:auto;left:auto;right:126px;bottom:14px;width:auto;height:auto;z-index:2147483110;padding:6px 12px;border-radius:99px;border:1px solid rgba(186,162,110,.55);background:rgba(12,11,10,.84);color:#e8d8b5;font:700 11px/1.2 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;letter-spacing:.03em';
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'v22-cinema-skip';
      skipBtn.textContent = 'Bỏ qua (Esc)';
      skipBtn.style.cssText = 'position:fixed;top:auto;left:auto;right:16px;bottom:14px;width:auto;height:auto;z-index:2147483110;padding:6px 14px;border-radius:99px;border:1px solid rgba(235,198,118,.68);background:rgba(12,11,10,.84);color:#f7e4bc;font:700 11px/1.2 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;letter-spacing:.04em';

      root.append(cv, logBtn, skipBtn);
      document.body.appendChild(root);

      const dpr = Math.min((typeof LOW_POWER_VISUAL !== 'undefined' && LOW_POWER_VISUAL) ? 1.25 : 2, window.devicePixelRatio || 1);
      let W = window.innerWidth, H = window.innerHeight;
      cv.width = Math.max(1, Math.floor(W * dpr));
      cv.height = Math.max(1, Math.floor(H * dpr));
      const g = cv.getContext('2d');

      let done = false, raf = 0;
      const cues = {};
      const t0 = performance.now();

      const finish = () => {
        if (done) return;
        done = true;
        cancelAnimationFrame(raf);
        clearTimeout(guard);
        window.removeEventListener('keydown', onKey, true);
        root.remove();
        resolve();
      };
      const onKey = e => {
        if (e.key === 'l' || e.key === 'L') {
          e.preventDefault();
          e.stopPropagation();
          finish();
          openCinemaLogModal();
          return;
        }
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          finish();
        }
      };
      root.addEventListener('click', finish);
      logBtn.addEventListener('click', e => { e.stopPropagation(); finish(); openCinemaLogModal(); });
      skipBtn.addEventListener('click', e => { e.stopPropagation(); finish(); });
      window.addEventListener('keydown', onKey, true);
      const guard = setTimeout(finish, durMs + 650);

      const step = now => {
        if (done || !root.isConnected) return finish();
        const t = clamp((now - t0) / durMs);
        if (t >= 1) return finish();
        try {
          if (window.innerWidth !== W || window.innerHeight !== H) {
            W = window.innerWidth; H = window.innerHeight;
            cv.width = Math.max(1, Math.floor(W * dpr));
            cv.height = Math.max(1, Math.floor(H * dpr));
          }
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.clearRect(0, 0, W, H);
          renderFn(g, W, H, t, cues);
        } catch (err) {
          console.warn('[V22 Cinema] frame fallback:', err);
          return finish();
        }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
  }

  /* --------------------------------------------------------------------------
   * V27: Full 3-Act Anamorphic 2.39:1 Đại Cảnh Giới Breakthrough Cutscene
   * ------------------------------------------------------------------------*/
  const REALM_CINEMA_PRESETS = [
    {
      tier: 0, realm: 'Luyện Khí', motto: 'ĐẠO MẠCH SƠ KHAI', seal: '氣',
      bg: '#04120f', mid: '#0e3c30', primary: '#72e6c8', secondary: '#ffe18c', accent: '#aef7ff',
      runes: ['氣', '靈', '脈', '初', '開', '元', '清', '道']
    },
    {
      tier: 1, realm: 'Trúc Cơ', motto: 'TRÚC CƠ ĐỊNH ĐẠO', seal: '基',
      bg: '#041410', mid: '#124a38', primary: '#5cf4b8', secondary: '#ffe088', accent: '#8df5ff',
      runes: ['基', '蓮', '定', '道', '靈', '台', '固', '本']
    },
    {
      tier: 2, realm: 'Kim Đan', motto: 'KIM ĐAN TỤ THẾ', seal: '丹',
      bg: '#160e04', mid: '#56360c', primary: '#ffd166', secondary: '#ff9b42', accent: '#fff2b8',
      runes: ['丹', '金', '乾', '坤', '離', '坎', '震', '巽']
    },
    {
      tier: 3, realm: 'Nguyên Anh', motto: 'NGUYÊN ANH XUẤT KHIẾU', seal: '嬰',
      bg: '#060c1a', mid: '#173664', primary: '#7de6ff', secondary: '#d6b3ff', accent: '#fff4d6',
      runes: ['嬰', '元', '神', '魂', '星', '辰', '破', '殼']
    },
    {
      tier: 4, realm: 'Hóa Thần', motto: 'HÓA THẦN NGỰ ĐẠO', seal: '神',
      bg: '#0d0618', mid: '#3a1a66', primary: '#cf9eff', secondary: '#ffe28a', accent: '#7ce8ff',
      runes: ['神', '化', '域', '御', '天', '機', '法', '相']
    },
    {
      tier: 5, realm: 'Đăng Thiên', motto: 'ĐĂNG THIÊN HỢP ĐẠO', seal: '天',
      bg: '#140f06', mid: '#5c4514', primary: '#fff1b8', secondary: '#7de6ff', accent: '#ffcf66',
      runes: ['天', '登', '合', '道', '九', '霄', '劫', '聖']
    }
  ];

  function drawTribulationBolt(g, x1, y1, x2, y2, col, width, seed) {
    const steps = 9;
    g.save();
    g.strokeStyle = col;
    g.lineWidth = width;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.shadowColor = col;
    g.shadowBlur = 18;
    g.beginPath();
    g.moveTo(x1, y1);
    for (let i = 1; i < steps; i++) {
      const f = i / steps;
      const jitter = (hash(seed + i * 7.3) - 0.5) * 64;
      g.lineTo(x1 + (x2 - x1) * f + jitter, y1 + (y2 - y1) * f + jitter * 0.25);
    }
    g.lineTo(x2, y2);
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = Math.max(1, width * 0.36);
    g.stroke();
    g.restore();
  }

  function drawRealmAscensionChoreo(g, W, H, t, tier, preset, heroTheme) {
    const Smin = Math.min(W, H);
    const cx = W * 0.62;
    const cy = H * 0.47;
    const act2 = seg(t, 0.24, 0.64);
    const impact = seg(t, 0.64, 1.0);
    const charge = easeOut(act2);
    const burst = easeOut(impact);

    // 1. Expanding sacred Dao-ring mandala behind focal point
    const baseR = Smin * (0.20 + charge * 0.14 + burst * 0.08);
    drawGlow(g, cx, cy, baseR * 1.9, preset.primary, 0.42 + burst * 0.35);
    drawEllipseRing(g, cx, cy, baseR * 1.24, baseR * 1.24, 1.8, preset.secondary + '99', t * 0.8, [12, 8]);
    drawEllipseRing(g, cx, cy, baseR * 0.96, baseR * 0.96, 2.4, preset.primary + 'cc', -t * 1.2);
    drawEllipseRing(g, cx, cy, baseR * 1.48, baseR * 0.52, 1.6, preset.accent + '88', -0.22);

    // 2. Orbiting realm calligraphy runes
    g.save();
    g.font = `700 ${Math.max(14, Math.round(Smin * 0.036))}px "Cormorant Garamond","Noto Serif",serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const runes = preset.runes || ['道', '天', '元', '靈', '破', '境', '昇', '華'];
    runes.forEach((ch, idx) => {
      const ang = idx * TAU / runes.length + t * (2.2 + tier * 0.35);
      const rx = cx + Math.cos(ang) * baseR * 1.12;
      const ry = cy + Math.sin(ang) * baseR * 1.12;
      g.globalAlpha = (0.35 + charge * 0.6) * (1 - seg(t, 0.92, 1));
      g.fillStyle = idx % 2 === 0 ? preset.secondary : '#fff7e0';
      g.shadowColor = preset.primary;
      g.shadowBlur = 10;
      g.fillText(ch, rx, ry);
    });
    g.restore();

    // 3. Realm-specific centerpiece choreography
    if (tier <= 1) {
      // Luyện Khí / Trúc Cơ: Rising Jade Dao Foundation Pillar + Blooming Spirit Lotus
      const pillarH = H * (0.25 + charge * 0.65);
      const pillarW = Smin * (0.08 + burst * 0.08);
      const pGr = g.createLinearGradient(cx - pillarW, cy, cx + pillarW, cy);
      pGr.addColorStop(0, 'rgba(0,0,0,0)');
      pGr.addColorStop(0.5, preset.primary + 'cc');
      pGr.addColorStop(1, 'rgba(0,0,0,0)');
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.fillStyle = pGr;
      g.fillRect(cx - pillarW, cy - pillarH * 0.55, pillarW * 2, pillarH);
      // 8-petal glowing lotus base
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU + t * 0.7;
        g.save();
        g.translate(cx, cy + baseR * 0.22);
        g.rotate(a);
        g.strokeStyle = i % 2 === 0 ? preset.primary : preset.secondary;
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(0, -baseR * 0.36 * charge, baseR * 0.14, baseR * 0.38 * charge, 0, 0, TAU);
        g.stroke();
        g.restore();
      }
      g.restore();
    } else if (tier === 2) {
      // Kim Đan: Twin Yin-Yang streams condensing into a blazing Golden Core orb
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (let arm = 0; arm < 2; arm++) {
        for (let k = 0; k < 18; k++) {
          const frac = k / 18;
          const dist = baseR * (1.5 - charge * 1.15) * (1 - frac * 0.65);
          const ang = arm * Math.PI + frac * 4.2 + t * 6.5;
          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist;
          drawGlow(g, px, py, Smin * 0.032, arm === 0 ? '#ffd166' : '#ff8c42', 0.75);
        }
      }
      const coreR = Smin * (0.06 + charge * 0.08 + burst * 0.05);
      const cGr = g.createRadialGradient(cx, cy, 0, cx, cy, coreR);
      cGr.addColorStop(0, '#ffffff');
      cGr.addColorStop(0.45, '#ffe588');
      cGr.addColorStop(0.8, '#ff9c38');
      cGr.addColorStop(1, 'rgba(255,140,40,0)');
      g.fillStyle = cGr;
      g.beginPath();
      g.arc(cx, cy, coreR, 0, TAU);
      g.fill();
      g.restore();
    } else if (tier === 3) {
      // Nguyên Anh: Cracking Golden Core shell -> Luminous Astral Nascent Soul emerging
      g.save();
      g.globalCompositeOperation = 'lighter';
      if (impact < 0.25) {
        // Golden shell vibrating & cracking
        const vib = Math.sin(t * 95) * 4 * act2;
        drawEllipseRing(g, cx + vib, cy, Smin * 0.14, Smin * 0.14, 4, '#ffd166', t);
      } else {
        // Shattered gold fragments flying outward
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * TAU + 0.3;
          const dist = Smin * (0.14 + burst * 0.36);
          g.fillStyle = '#ffd166cc';
          g.beginPath();
          g.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4 * (1 - burst * 0.6), 0, TAU);
          g.fill();
        }
      }
      // Astral Nascent Soul silhouette & twin starlight halos
      const soulR = Smin * (0.08 + burst * 0.08);
      drawGlow(g, cx, cy, soulR * 2.5, '#7de6ff', 0.85);
      drawEllipseRing(g, cx, cy, soulR * 1.6, soulR * 0.55, 2.2, '#d6b3ff', 0.35 + t * 1.6);
      drawEllipseRing(g, cx, cy, soulR * 1.6, soulR * 0.55, 2.2, '#7de6ff', -0.35 - t * 1.6);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(cx, cy - soulR * 0.35, soulR * 0.32, 0, TAU);
      g.ellipse(cx, cy + soulR * 0.25, soulR * 0.36, soulR * 0.52, 0, 0, TAU);
      g.fill();
      g.restore();
    } else if (tier === 4) {
      // Hóa Thần: Sky-rending purple-gold Divine Domain + lightning rifts
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 6; i++) {
        const ang = i * (TAU / 6) + t * 0.45;
        const len = baseR * (1.2 + burst * 0.8);
        drawLine(g, cx, cy, cx + Math.cos(ang) * len, cy + Math.sin(ang) * len, 2.4, preset.primary + 'aa');
      }
      if (t > 0.40 && t < 0.88) {
        drawTribulationBolt(g, cx - Smin * 0.28, 0, cx, cy, '#d59eff', 3.4, Math.floor(t * 24));
        drawTribulationBolt(g, cx + Smin * 0.26, 0, cx, cy, '#7ce8ff', 2.6, Math.floor(t * 24) + 17);
      }
      drawGlow(g, cx, cy, Smin * (0.16 + burst * 0.14), '#ffe28a', 0.78);
      g.restore();
    } else {
      // Đăng Thiên (tier >= 5): Golden Heavenly Gate + Nine-Heavens Tribulation Lightning
      g.save();
      g.globalCompositeOperation = 'lighter';
      const gateW = Smin * 0.34 * charge;
      const gateH = Smin * 0.44 * charge;
      // Twin golden celestial pillars
      g.strokeStyle = '#fff1b8';
      g.lineWidth = 4;
      g.shadowColor = '#ffd166';
      g.shadowBlur = 20;
      g.strokeRect(cx - gateW, cy - gateH * 0.55, gateW * 0.16, gateH);
      g.strokeRect(cx + gateW * 0.84, cy - gateH * 0.55, gateW * 0.16, gateH);
      // Curved Heavenly Arch beam
      g.beginPath();
      g.moveTo(cx - gateW * 1.25, cy - gateH * 0.52);
      g.quadraticCurveTo(cx, cy - gateH * 0.86, cx + gateW * 1.25, cy - gateH * 0.52);
      g.stroke();
      // Sky-splitting lightning bolts converging on the gate
      if (t > 0.32 && t < 0.90) {
        drawTribulationBolt(g, cx - Smin * 0.34, 0, cx, cy - gateH * 0.15, '#7de6ff', 4.2, Math.floor(t * 26) + 3);
        drawTribulationBolt(g, cx + Smin * 0.34, 0, cx, cy - gateH * 0.15, '#ffe896', 3.8, Math.floor(t * 26) + 19);
        if (impact > 0.02) {
          drawTribulationBolt(g, cx, 0, cx, cy, '#ffffff', 5.2, Math.floor(t * 30) + 41);
        }
      }
      drawGlow(g, cx, cy, Smin * (0.20 + burst * 0.22), '#fff1b8', 0.9);
      g.restore();
    }

    // 4. Giant central Seal Stamp pulsing at breakthrough climax
    const sealScale = 0.65 + burst * 0.45;
    const sealAlpha = clamp(seg(t, 0.44, 0.64)) * (1 - seg(t, 0.92, 1));
    if (sealAlpha > 0.01) {
      drawSealStamp(g, cx, cy, Math.max(46, Smin * 0.11 * sealScale), preset.seal, preset.primary, sealAlpha * 0.92);
    }

    // 5. Act III Breaking-Chains Radial Shockwave Rings
    if (impact > 0) {
      for (let r = 0; r < 3; r++) {
        const rp = clamp((impact - r * 0.08) / 0.72);
        if (rp <= 0 || rp >= 1) continue;
        const rad = Smin * (0.10 + easeOut(rp) * (0.62 + r * 0.16));
        g.save();
        g.globalAlpha = (1 - rp) * 0.85;
        drawEllipseRing(g, cx, cy, rad, rad, Math.max(1.5, (1 - rp) * 6), r === 0 ? '#ffffff' : (r === 1 ? preset.primary : preset.secondary));
        g.restore();
      }
      // Horizontal anamorphic breakthrough lens flare
      const flareVis = Math.sin(seg(impact, 0, 0.62) * Math.PI);
      if (flareVis > 0.02) {
        drawAnamorphicFlare(g, cx, cy, W * 0.56 * flareVis, 5 * flareVis, preset.primary, 0.95);
        drawAnamorphicFlare(g, cx, cy, W * 0.34 * flareVis, 2.8 * flareVis, heroTheme.primary, 0.8);
      }
    }
  }

  function drawRealmBreakthroughTitle(g, W, H, heroName, fromRealm, toRealm, motto, effectText, statLine, preset, t) {
    const enter = easeOut(seg(t, 0.62, 0.76));
    const exit = 1 - seg(t, 0.93, 1.0);
    const vis = enter * exit;
    if (vis <= 0.01) return;
    const Smin = Math.min(W, H);
    const yBase = H * 0.77;

    g.save();
    g.globalAlpha = vis;

    // Translucent imperial ink ribbon behind calligraphy
    const ribH = Math.max(106, Smin * 0.21);
    const rib = g.createLinearGradient(0, yBase - ribH * 0.55, W, yBase - ribH * 0.55);
    rib.addColorStop(0, 'rgba(6,8,12,0)');
    rib.addColorStop(0.18, 'rgba(6,8,12,0.86)');
    rib.addColorStop(0.82, 'rgba(6,8,12,0.86)');
    rib.addColorStop(1, 'rgba(6,8,12,0)');
    g.fillStyle = rib;
    g.fillRect(0, yBase - ribH * 0.52, W, ribH);
    drawLine(g, W * 0.14, yBase - ribH * 0.52, W * 0.86, yBase - ribH * 0.52, 1.8, preset.secondary + 'cc');
    drawLine(g, W * 0.14, yBase + ribH * 0.48, W * 0.86, yBase + ribH * 0.48, 1.8, preset.primary + 'aa');

    // Kicker: HERO · OLD -> NEW
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `800 ${Math.max(11, Math.round(Smin * 0.021))}px "Be Vietnam Pro",sans-serif`;
    g.fillStyle = preset.secondary;
    g.fillText(`✦ ĐỘT PHÁ ĐẠI CẢNH GIỚI · ${heroName.toUpperCase()} · ${fromRealm.toUpperCase()} → ${toRealm.toUpperCase()} ✦`, W * 0.5, yBase - ribH * 0.30);

    // Grand Realm Calligraphy
    const titleSize = Math.max(30, Math.round(Smin * 0.076));
    g.font = `700 ${titleSize}px "Cormorant Garamond","Noto Serif",Georgia,serif`;
    g.shadowColor = preset.primary;
    g.shadowBlur = 24;
    g.fillStyle = '#fff7e0';
    g.fillText(`${toRealm.toUpperCase()} · ${motto}`, W * 0.5, yBase + 2);
    g.shadowBlur = 0;

    // Effect & stat surge line
    g.font = `600 ${Math.max(12, Math.round(Smin * 0.022))}px "Be Vietnam Pro",sans-serif`;
    g.fillStyle = '#e7d9bc';
    const detailLine = [effectText, statLine].filter(Boolean).join('  ·  ');
    if (detailLine) {
      g.fillText(detailLine.slice(0, 96), W * 0.5, yBase + ribH * 0.31);
    }
    g.restore();
  }

  const _realmBreakQueue = [];
  let _realmBreakActive = false;

  function drainRealmBreakQueue() {
    if (_realmBreakActive || !_realmBreakQueue.length) return;
    const item = _realmBreakQueue.shift();
    _realmBreakActive = true;
    runSingleRealmBreakthroughCinema(item.hero, item.fromTier, item.toTier, item.opts)
      .catch(err => console.warn('[V27 RealmCinema] error:', err))
      .finally(() => {
        _realmBreakActive = false;
        item.resolve();
        if (_realmBreakQueue.length) setTimeout(drainRealmBreakQueue, 120);
      });
  }

  function playRealmBreakthroughCinema(hero, fromTier, toTier, opts = {}) {
    if (!hero) return Promise.resolve();
    return new Promise(resolve => {
      _realmBreakQueue.push({ hero, fromTier, toTier, opts, resolve });
      drainRealmBreakQueue();
    });
  }

  function runSingleRealmBreakthroughCinema(hero, fromTier, toTier, opts = {}) {
    const safeTo = Math.max(0, Math.min(5, Number(toTier) || 0));
    const safeFrom = Math.max(0, Math.min(5, Number(fromTier != null ? fromTier : Math.max(0, safeTo - 1))));
    const preset = REALM_CINEMA_PRESETS[safeTo] || REALM_CINEMA_PRESETS[1];
    const fromPreset = REALM_CINEMA_PRESETS[safeFrom] || REALM_CINEMA_PRESETS[0];
    const heroIdx = typeof HEROES !== 'undefined' ? HEROES.findIndex(x => x.n === hero.n) : 0;
    const heroTheme = HERO_THEMES[Math.max(0, heroIdx)] || HERO_THEMES[0];
    const mergedTheme = {
      bg: preset.bg,
      mid: preset.mid,
      primary: preset.primary,
      secondary: preset.secondary,
      accent: preset.accent,
      seal: preset.seal,
      ink: heroTheme.ink
    };
    const portrait = getHeroPortraitImg(Math.max(0, heroIdx));
    const biomeImg = getBiomeImage();
    const milestone = typeof CULT_MILESTONES !== 'undefined' ? CULT_MILESTONES[safeTo] : null;
    const effectName = opts.effect || (milestone ? (milestone.theme?.[hero.r] || milestone.theme?.['Mặc định'] || milestone.name) : preset.motto);
    const evoName = opts.evoData?.name ? `Khai ngộ: ${opts.evoData.name}` : `Khai mở: ${effectName}`;
    let statLine = '';
    if (opts.statsBefore && opts.statsAfter) {
      const dHp = (opts.statsAfter.hp || 0) - (opts.statsBefore.hp || 0);
      const dAtk = (opts.statsAfter.atk || 0) - (opts.statsBefore.atk || 0);
      const dDef = (opts.statsAfter.def || 0) - (opts.statsBefore.def || 0);
      const dSpd = (opts.statsAfter.spd || 0) - (opts.statsBefore.spd || 0);
      const parts = [];
      if (dHp > 0) parts.push(`+${dHp} Máu`);
      if (dAtk > 0) parts.push(`+${dAtk} Công`);
      if (dDef > 0) parts.push(`+${dDef} Thủ`);
      if (dSpd > 0) parts.push(`+${dSpd} Tốc`);
      statLine = parts.join(' · ');
    }

    const logMeta = {
      speaker: hero.n,
      title: `Đột Phá Đại Cảnh Giới · ${fromPreset.realm} → ${preset.realm}`,
      subtitle: [evoName, statLine].filter(Boolean).join(' · ')
    };

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || !!document.body?.classList?.contains('hhl-reduced-motion');
    if (reduced) {
      try { window.HHLAudioV21?.playStinger?.('breakthrough'); } catch (_) {}
      return runCanvasCinema(1150, (g, W, H) => {
        drawBackdrop(g, W, H, mergedTheme, biomeImg, 0.5, true);
        drawPaintedHeroFrame(g, W, H, portrait, mergedTheme, 0.55, true, 0);
        drawRealmAscensionChoreo(g, W, H, 0.78, safeTo, preset, heroTheme);
        drawRealmBreakthroughTitle(g, W, H, hero.n, fromPreset.realm, preset.realm, preset.motto, evoName, statLine, preset, 0.80);
        drawLetterbox(g, W, H, 1, preset.secondary);
      }, logMeta);
    }

    const speed = Number(globalThis.HHL9_SPEED) || 2;
    const dur = speed >= 4 ? 1750 : Math.max(2400, Math.round(3400 / Math.max(1, speed * 0.55)));
    const eyeCtx = {
      realmName: 'ĐỘT PHÁ ĐẠI CẢNH GIỚI',
      phaseName: `${fromPreset.realm} → ${preset.realm}`,
      path: { title: preset.motto }
    };

    return runCanvasCinema(dur, (g, W, H, t, cues) => {
      if (!cues.open && t >= 0.03) { cues.open = true; playCue('alert'); }
      if (!cues.charge && t >= 0.28) { cues.charge = true; playCue('skill'); }
      if (!cues.peak && t >= 0.63) {
        cues.peak = true;
        try { window.HHLAudioV21?.playStinger?.('breakthrough'); } catch (_) {}
        playCue('ult');
      }
      if (!cues.after && t >= 0.76) { cues.after = true; playCue('win'); }

      const Smin = Math.min(W, H);
      const impact = seg(t, 0.64, 1.0);
      const shakeAmp = impact > 0 ? Math.pow(1 - impact, 2) * Smin * 0.036 : 0;
      const sx = Math.sin(t * 220) * shakeAmp;
      const sy = Math.cos(t * 275) * shakeAmp;
      const zoom = 1 + Math.sin(seg(t, 0.22, 0.68) * Math.PI) * 0.085;

      g.save();
      g.translate(W / 2 + sx, H / 2 + sy);
      g.scale(zoom, zoom);
      g.translate(-W / 2, -H / 2);

      // Deep realm sky backdrop
      drawBackdrop(g, W, H, mergedTheme, biomeImg, t, true);

      // Converging spirit particles (inward vortex Act I-II, upward ascension Act III)
      for (let i = 0; i < 46; i++) {
        const ang = hash(i + 1) * TAU + t * (2.6 + hash(i + 5));
        const baseD = (0.15 + hash(i + 2) * 0.55) * Math.max(W, H);
        const dist = impact > 0
          ? baseD * (0.25 + easeOut(impact) * 0.95)
          : baseD * (1 - easeInOut(seg(t, 0, 0.64)) * 0.78);
        const px = W * 0.62 + Math.cos(ang) * dist;
        const py = H * 0.47 + Math.sin(ang) * dist * 0.72 - impact * H * 0.18 * hash(i + 3);
        g.fillStyle = i % 3 === 0 ? preset.secondary + 'cc' : (i % 2 === 0 ? preset.primary + 'aa' : '#ffffffaa');
        g.beginPath();
        g.arc(px, py, 1.6 + hash(i + 4) * 3.1, 0, TAU);
        g.fill();
      }

      // Act I (0.00 -> 0.26): Dramatic Eye Close-Up Strip
      if (t < 0.27) {
        drawActOneEyeStrip(g, W, H, portrait, mergedTheme, t * 0.85, eyeCtx);
      }

      // Act II & III (0.22 -> 1.00): Painted Hero Bust + Realm Ascension Choreography
      if (t >= 0.21) {
        drawPaintedHeroFrame(g, W, H, portrait, mergedTheme, t, true);
        drawRealmAscensionChoreo(g, W, H, t, safeTo, preset, heroTheme);
      }

      g.restore();

      // Hit-Stop Donghua Impact Flash right at breakthrough climax (0.64)
      if (t >= 0.63 && t <= 0.70) {
        const fVis = Math.sin(seg(t, 0.63, 0.70) * Math.PI);
        g.save();
        g.globalAlpha = fVis * 0.92;
        g.fillStyle = t < 0.665 ? '#ffffff' : preset.primary;
        g.fillRect(0, 0, W, H);
        g.restore();
      }

      // Soft cinema vignette
      const vg = g.createRadialGradient(W / 2, H / 2, Smin * 0.34, W / 2, H / 2, Math.hypot(W, H) * 0.64);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.72)');
      g.fillStyle = vg;
      g.fillRect(0, 0, W, H);

      // Act III Grand Realm Title + Stat Surge
      drawRealmBreakthroughTitle(g, W, H, hero.n, fromPreset.realm, preset.realm, preset.motto, evoName, statLine, preset, t);

      // Anamorphic 2.39:1 Letterbox Bars
      const lb = easeOut(seg(t, 0, 0.09)) * (1 - seg(t, 0.93, 1.0));
      drawLetterbox(g, W, H, lb, preset.secondary);
    }, logMeta);
  }

  /* --------------------------------------------------------------------------
   * Breakthrough Ceremony Flourish (Major Realm -> Full Cutscene; Sub-Layer -> Banner)
   * ------------------------------------------------------------------------*/
  function playBreakthrough(hero, realmLabel, evoData, opts) {
    if (!hero) return;
    if (opts && opts.isMajorRealm && opts.toTier != null) {
      return playRealmBreakthroughCinema(hero, opts.fromTier, opts.toTier, { ...opts, evoData });
    }
    if (!evoData) return;
    if (document.getElementById('v22-breakthrough-fx')) return;
    try { window.HHLAudioV21?.playStinger?.('breakthrough'); } catch (_) {}
    recordCinemaLog({ speaker: hero.n, title: 'Khai Ngộ · ' + (realmLabel || ''), subtitle: evoData.name || '' });
    const idx = typeof HEROES !== 'undefined' ? HEROES.findIndex(x => x.n === hero.n) : 0;
    const th = HERO_THEMES[Math.max(0, idx)] || HERO_THEMES[0];
    const portrait = typeof window.HHL_HERO_PORTRAIT === 'function' ? window.HHL_HERO_PORTRAIT(hero) : '';

    const el = document.createElement('div');
    el.id = 'v22-breakthrough-fx';
    el.style.cssText = [
      'position:fixed;inset:0;z-index:2147483050;display:grid;place-items:center;pointer-events:auto;cursor:pointer',
      `background:radial-gradient(ellipse at 50% 45%, ${th.mid}e6, rgba(5,6,9,0.92))`,
      'animation:v22BreakIn .45s ease both'
    ].join(';');
    el.innerHTML =
      `<div style="max-width:min(540px,90vw);padding:20px 24px;border-radius:14px;border:1.5px solid ${th.primary};background:linear-gradient(160deg,rgba(18,16,14,.96),rgba(10,14,16,.96));box-shadow:0 18px 50px rgba(0,0,0,.8),0 0 36px ${th.primary}44;text-align:center;color:#f8ebd0">` +
        `<div style="font:800 11px/1.2 'Be Vietnam Pro',sans-serif;letter-spacing:.26em;color:${th.secondary};margin-bottom:8px">✦ TIẾN HÓA ĐẠO PHÁP · KHAI NGỘ CƠ CHẾ MỚI ✦</div>` +
        (portrait ? `<img src="${portrait}" alt="" style="width:86px;height:86px;border-radius:50%;object-fit:cover;object-position:50% 18%;border:2px solid ${th.primary};box-shadow:0 0 22px ${th.primary}66;margin-bottom:10px">` : '') +
        `<div style="font:700 24px/1.2 'Cormorant Garamond','Noto Serif',serif;color:#fff6dc;margin-bottom:4px">${hero.n} · ${realmLabel}</div>` +
        `<div style="font:800 14px/1.3 'Be Vietnam Pro',sans-serif;color:${th.primary};margin-bottom:8px">${evoData.name}</div>` +
        `<div style="font:500 12px/1.5 'Be Vietnam Pro',sans-serif;color:#e0d3b6">${evoData.khaiNgo}</div>` +
        `<div style="margin-top:10px;font:600 10px/1.2 'Be Vietnam Pro',sans-serif;color:#b8a888;letter-spacing:.08em">Chạm bất kỳ đâu để tiếp tục</div>` +
      `</div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.onclick = close;
    setTimeout(close, 2800);
  }

  /* --------------------------------------------------------------------------
   * Upgrade Legacy Hàn Phong Awakening DOM Overlay to Use Painted V21 Art & 3 Colored Swords
   * ------------------------------------------------------------------------*/
  function watchHanAwakeningOverlay() {
    if (typeof MutationObserver === 'undefined') return;
    new MutationObserver(muts => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node && node.id === 'han-sword-awakening') {
            const pSrc = typeof window.HHL_HERO_PORTRAIT === 'function' ? window.HHL_HERO_PORTRAIT(0) : '';
            if (pSrc) {
              const faceImg = node.querySelector('.han-awake-face img');
              const fullImg = node.querySelector('.han-awake-full');
              if (faceImg) {
                faceImg.src = pSrc;
                faceImg.style.transform = 'scale(1.65)';
                faceImg.style.top = '0';
                faceImg.style.objectFit = 'cover';
                faceImg.style.objectPosition = '50% 18%';
              }
              if (fullImg) {
                fullImg.src = pSrc;
                fullImg.style.borderRadius = '18px';
                fullImg.style.border = '2px solid #5cf4b8';
                fullImg.style.maxHeight = '64vh';
                fullImg.style.bottom = '10%';
              }
            }
            // Tint the 3 floating awakening swords into Truy / Phá / Hộ colors!
            const blades = node.querySelectorAll('.han-awake-floating i');
            const tints = ['#5cf4b8', '#ffcf66', '#7de6ff'];
            blades.forEach((bl, idx) => {
              bl.style.filter = `drop-shadow(0 0 12px ${tints[idx % 3]})`;
            });
          }
        }
      }
    }).observe(document.body, { childList: true });
  }

  /* --------------------------------------------------------------------------
   * Install CutIn Wrapper (Sits cleanly on top of V12 / cutscene.js / hanPhongV2)
   * ------------------------------------------------------------------------*/
  function enhanceCultivationPanel() {
    if (typeof openCultivation !== 'function' || openCultivation.__v27CinemaWrapped) return;
    const prevOpenCult = openCultivation;
    const wrapped = function () {
      const out = prevOpenCult.apply(this, arguments);
      try {
        const body = document.getElementById('pbody');
        if (!body || typeof S === 'undefined' || !S?.party) return out;
        const cards = body.querySelectorAll('.cult-char-card');
        cards.forEach((card, idx) => {
          const hero = S.party[idx];
          if (!hero || card.querySelector('.v27-realm-cinema-bar')) return;
          const info = typeof cultInfo === 'function' ? cultInfo(hero.lv) : { tier: 0, realm: 'Luyện Khí' };
          const bar = document.createElement('div');
          bar.className = 'v27-realm-cinema-bar';
          bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 6px;align-items:center';
          const label = document.createElement('span');
          label.style.cssText = 'font-size:11px;color:#cbb992';
          label.textContent = '🎬 Hoạt cảnh Đại Cảnh Giới:';
          bar.appendChild(label);
          // Unlocked breakthroughs (tier 1..info.tier), plus preview of next tier (Trúc Cơ when tier===0)
          const tiers = [];
          for (let t = 1; t <= Math.min(5, info.tier); t++) tiers.push({ tier: t, preview: false });
          if (!tiers.length) tiers.push({ tier: 1, preview: true });
          tiers.forEach(item => {
            const p = REALM_CINEMA_PRESETS[item.tier];
            if (!p) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.style.cssText = 'padding:4px 9px;border-radius:7px;border:1px solid rgba(224,186,106,.55);background:rgba(46,34,18,.78);color:#fae6b8;font-size:11px;font-weight:700;cursor:pointer';
            btn.textContent = item.preview ? `▶ Xem thử ${p.realm}` : `▶ ${p.realm}`;
            btn.onclick = () => {
              const step = typeof CULT_MILESTONES !== 'undefined' ? CULT_MILESTONES[item.tier] : null;
              const eff = step ? (step.theme?.[hero.r] || step.theme?.['Mặc định']) : p.motto;
              playRealmBreakthroughCinema(hero, Math.max(0, item.tier - 1), item.tier, { effect: eff });
            };
            bar.appendChild(btn);
          });
          const xpEl = card.querySelector('.cult-milestones');
          if (xpEl) card.insertBefore(bar, xpEl);
          else card.appendChild(bar);
        });
      } catch (err) {
        console.warn('[V27 Cinema] enhanceCultivationPanel:', err);
      }
      return out;
    };
    wrapped.__v27CinemaWrapped = true;
    openCultivation = wrapped;
  }

  function installCinema() {
    watchHanAwakeningOverlay();
    enhanceCultivationPanel();

    if (typeof cutIn !== 'function') return;
    const prevCutIn = cutIn;
    cutIn = async function (src, name, skill, col, ms, target, mode) {
      try {
        const speed = Number(globalThis.HHL9_SPEED) || 2;
        const skillStr = String(skill || '');
        if (skillStr.includes('HỢP KÍCH')) {
          return await playComboCinema(name, skillStr, speed);
        }
        const heroIdx = typeof HEROES !== 'undefined' ? HEROES.findIndex(h => h.n === name) : -1;
        if (heroIdx >= 0 && (mode === 'skill' || mode === 'ult' || mode === 'basic')) {
          return await playHeroCinema(heroIdx, name, skillStr, target, mode, speed);
        }
        if (heroIdx < 0 && (mode === 'skill' || mode === 'ult')) {
          return await playEnemyCinema(src, name, skillStr, col, speed);
        }
      } catch (err) {
        console.warn('[V22 Cinema] fallback to previous cutIn:', err);
      }
      return prevCutIn.apply(this, arguments);
    };
  }

  window.HHLCinemaV22 = {
    playHeroCinema,
    playComboCinema,
    playEnemyCinema,
    playBreakthrough,
    playRealmBreakthroughCinema,
    REALM_CINEMA_PRESETS,
    openCinemaLogModal,
    recordCinemaLog,
    HERO_THEMES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installCinema, { once: true });
  } else {
    installCinema();
  }
})();
