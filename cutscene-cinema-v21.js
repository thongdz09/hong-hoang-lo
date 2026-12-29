/* Hồng Hoang Lộ V21 — Hệ Thống Cutscene Chiến Đấu Điện Ảnh 2.5D (Đồng Bộ Đạo Pháp 14 Đại Cảnh Giới)
 * Mỗi nhân vật có dàn dựng máy quay, hiệu ứng đặc trưng theo trạng thái Đạo Pháp hiện tại & cảnh giới:
 *  - Hàn Phong: Kiếm Nhãn khóa Hư/Động/Tử Môn, vòng Phi Kiếm Thanh Liên (3→18 kiếm), chém xé khung hình & Thiên Kiếm
 *  - Liễu Nguyệt: Thủy Kính Nguyệt Ảnh, Bình Hồi Âm phát cầu Chiến/Sinh/Hộ/Phúc Âm, Liên Hoa Cộng Minh
 *  - Thạch Cương: Trấn Nhạc Pháp Thân khổng lồ sau lưng, vòng Khiên Lục Giác theo Tam Thức, Địa Chấn Thái Sơn
 *  - Diệm Linh: Vòng Lò Tam Muội đo Nhiệt/Áp trực tiếp, Hỏa Ấn bùng nổ, Liệt Diễm Xé Trời
 *  - Tạ Vân Chi: Tinh Bàn Cửu Cung Thiên Đồ xoay 3D, sợi dây Thiên Cơ nối các cung & cắt quỹ đạo địch
 */
(() => {
  'use strict';
  if (window.__HHL_CUTSCENE_V21__) return;
  window.__HHL_CUTSCENE_V21__ = true;

  const TAU = Math.PI * 2;
  const cl = v => Math.max(0, Math.min(1, v));
  const sm = v => { v = cl(v); return v * v * (3 - 2 * v); };
  const mix = (a, b, u) => a + (b - a) * u;
  const rand = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const PAL = [
    ['#041312', '#0e3631', '#5bf0b8', '#e6fff6'], // Hàn Phong (Thanh Liên Ngọc Bích)
    ['#071422', '#173854', '#72d2ff', '#eaf8ff'], // Liễu Nguyệt (Thủy Nguyệt Lam Ngọc)
    ['#161009', '#3d2a15', '#f0bf62', '#fff3d4'], // Thạch Cương (Trấn Nhạc Hoàng Kim)
    ['#1a0806', '#4a180d', '#ff793b', '#ffe6b8'], // Diệm Linh (Tam Muội Xích Viêm)
    ['#0d0a1f', '#281e4f', '#b89eff', '#f2ebff']  // Tạ Vân Chi (Cửu Cung Tử Vi)
  ];

  function blank(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  }

  function sil(src, col, out) {
    const c = out || blank(src.width, src.height);
    const q = c.getContext('2d');
    q.globalCompositeOperation = 'source-over';
    q.clearRect(0, 0, c.width, c.height);
    q.drawImage(src, 0, 0);
    q.globalCompositeOperation = 'source-in';
    q.fillStyle = col;
    q.fillRect(0, 0, c.width, c.height);
    return c;
  }

  function glow(g, x, y, r, col, alpha = 1) {
    if (r <= 0.5) return;
    g.save();
    g.globalAlpha *= alpha;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col);
    gr.addColorStop(0.45, col + '77');
    gr.addColorStop(1, col + '00');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
    g.restore();
  }

  function line(g, x1, y1, x2, y2, col, w) {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  }

  function polyRing(g, x, y, rad, col, w, sides, rot, squash = 1) {
    if (rad <= 1) return;
    g.save();
    g.translate(x, y);
    g.scale(1, squash);
    g.rotate(rot || 0);
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    if (!sides || sides < 3) {
      g.arc(0, 0, rad, 0, TAU);
    } else {
      for (let k = 0; k <= sides; k++) {
        const a = (k / sides) * TAU;
        const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
        if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
    }
    g.stroke();
    g.restore();
  }

  function drawFlyingSword(g, x, y, len, ang, col, white) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    // Blade glow
    g.shadowColor = col;
    g.shadowBlur = 14;
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(-len * 0.55, 0);
    g.lineTo(len * 0.25, -len * 0.085);
    g.lineTo(len * 0.65, 0);
    g.lineTo(len * 0.25, len * 0.085);
    g.closePath();
    g.fill();
    // Inner core
    g.fillStyle = white;
    g.beginPath();
    g.moveTo(-len * 0.35, 0);
    g.lineTo(len * 0.52, 0);
    g.lineTo(len * 0.22, -len * 0.032);
    g.closePath();
    g.fill();
    // Crossguard
    line(g, -len * 0.34, -len * 0.14, -len * 0.34, len * 0.14, white, Math.max(2, len * 0.04));
    g.restore();
  }

  function drawSlashTear(g, x, y, len, ang, p, col, white) {
    if (p <= 0 || p >= 1) return;
    const ease = sm(Math.min(1, p * 2.2)) * (1 - sm(Math.max(0, (p - 0.55) / 0.45)));
    if (ease <= 0.02) return;
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.globalAlpha *= ease;
    g.globalCompositeOperation = 'lighter';
    const w = len * (0.3 + 0.85 * sm(p * 1.6));
    const h = len * 0.13 * (1 - p * 0.5);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(-w * 0.5, 0);
    g.quadraticCurveTo(0, -h, w * 0.5, 0);
    g.quadraticCurveTo(0, h, -w * 0.5, 0);
    g.fill();
    g.fillStyle = white;
    g.beginPath();
    g.moveTo(-w * 0.44, 0);
    g.quadraticCurveTo(0, -h * 0.42, w * 0.44, 0);
    g.quadraticCurveTo(0, h * 0.42, -w * 0.44, 0);
    g.fill();
    g.restore();
  }

  function drawDaoHeroEffect(g, heroIdx, mode, t, ax, ay, tx, ty, pts, r, pal, snap) {
    const [, , col, white] = pal;
    const tier = snap?.tier || 0;
    const st = snap?.state || {};
    const big = mode !== 'basic';
    const I = big ? 0.68 : 0.52;
    const charge = sm(t / I);
    const fly = sm((t - 0.36) / (I - 0.32));
    const impact = cl((t - I) / (1 - I));

    g.save();
    g.globalCompositeOperation = 'lighter';

    if (heroIdx === 0) {
      // === HÀN PHONG: Thanh Liên Kiếm Đạo (Phi Kiếm · Kiếm Nhãn · Kiếm Vực · Thiên Kiếm) ===
      const formColor = st.selectedForm === 'pha' ? '#ffd978' : st.selectedForm === 'ho' ? '#79f0d8' : col;
      const bladeCount = mode === 'ult' ? Math.min(18, 9 + tier) : (mode === 'skill' ? Math.min(12, 3 + Math.floor(tier / 2)) : 3);

      // Orbiting Lotus Sword Halo behind Hàn Phong
      polyRing(g, ax, ay - r * 0.04, r * (0.24 + 0.08 * charge), formColor, 2.5, 6, t * 2.2);
      polyRing(g, ax, ay - r * 0.04, r * (0.31 + 0.06 * charge), white, 1.2, 12, -t * 1.4);
      for (let k = 0; k < bladeCount; k++) {
        const a = (k / bladeCount) * TAU + t * 2.5;
        const startX = ax + Math.cos(a) * r * 0.30;
        const startY = ay - r * 0.05 + Math.sin(a) * r * 0.22;
        const p = cl(fly * 1.35 - (k / bladeCount) * 0.32);
        const cx = (startX + tx) * 0.5;
        const cy = Math.min(startY, ty) - r * (0.18 + (k % 3) * 0.07);
        const u = 1 - p;
        const bx = u * u * startX + 2 * u * p * cx + p * p * tx;
        const by = u * u * startY + 2 * u * p * cy + p * p * ty;
        const ang = p > 0.02 ? Math.atan2(ty - cy, tx - cx) : a + Math.PI / 2;
        if (p < 0.98) drawFlyingSword(g, bx, by, r * (mode === 'ult' ? 0.24 : 0.19), ang, formColor, white);
      }

      // Kiếm Nhãn Target Reticle locking onto enemy Sơ Hở (Trúc Cơ+ or any skill)
      if (big && t > 0.24) {
        const lockR = r * mix(0.32, 0.14, sm((t - 0.24) / 0.36));
        polyRing(g, tx, ty, lockR, '#ffd878', 2.4, 4, t * 3.5);
        polyRing(g, tx, ty, lockR * 1.25, formColor, 1.5, 0, 0);
        line(g, tx - lockR * 1.4, ty, tx - lockR * 0.7, ty, white, 2);
        line(g, tx + lockR * 0.7, ty, tx + lockR * 1.4, ty, white, 2);
        line(g, tx, ty - lockR * 1.4, tx, ty - lockR * 0.7, white, 2);
        line(g, tx, ty + lockR * 0.7, tx, ty + lockR * 1.4, white, 2);
      }

      // Multi-angle Anime Sword Tear Slashes across target!
      const slashCount = mode === 'ult' ? 5 : 3;
      for (let k = 0; k < slashCount; k++) {
        const sp = cl((t - (I - 0.08) - k * 0.045) / 0.26);
        const ang = -0.68 + k * 0.52;
        drawSlashTear(g, tx, ty + (k - 1) * r * 0.04, r * (0.78 + (mode === 'ult' ? 0.25 : 0)), ang, sp, formColor, white);
      }

      // Heavenly Giant Sword descent on Ultimate or Tier >= 5!
      if (mode === 'ult' && t > 0.50) {
        const dp = sm((t - 0.50) / 0.26);
        const sy = mix(-r * 0.5, ty + r * 0.08, dp);
        drawFlyingSword(g, tx, sy, r * 0.85, Math.PI / 2, formColor, white);
        glow(g, tx, ty + r * 0.12, r * 0.36 * dp, formColor, 0.75);
      }
    } else if (heroIdx === 1) {
      // === LIỄU NGUYỆT: Thủy Nguyệt Hồi Âm (Bình Hồi Âm · Cầu 4 Âm · Nguyệt Kính Liên Hoa) ===
      // Luminous Crescent Moon Halo behind Liễu Nguyệt
      const moonR = r * (0.26 + 0.06 * charge);
      glow(g, ax, ay - r * 0.12, moonR * 1.5, col, 0.55);
      polyRing(g, ax, ay - r * 0.12, moonR, white, 2.5, 0, 0);

      // Orbiting Echo Orbs matching her actual stored Echoes!
      const echoes = st.echoes?.length ? st.echoes : [{ type: 'sinh' }, { type: 'chien' }, { type: 'ho' }];
      const eCol = { chien: '#ff8266', sinh: '#6ef2b2', ho: '#73ccff', phuc: '#d6a4ff', nghich: '#ff9ce6' };
      echoes.forEach((ec, idx) => {
        const a = (idx / Math.max(1, echoes.length)) * TAU + t * 3.4;
        const orbX = mix(ax + Math.cos(a) * r * 0.25, tx, fly);
        const orbY = mix(ay - r * 0.08 + Math.sin(a) * r * 0.14, ty, fly);
        const ecC = eCol[ec.type] || col;
        glow(g, orbX, orbY, r * 0.11, ecC, 0.9);
        polyRing(g, orbX, orbY, r * 0.045, white, 2, 0, 0);
      });

      // Expanding Water-Mirror Ripples & Sacred Lotus Mandala at target
      for (let k = 0; k < 4; k++) {
        const rp = (t * 1.4 + k * 0.25) % 1;
        polyRing(g, tx, ty + r * 0.16, r * (0.08 + rp * 0.44), k % 2 ? col : white, 2.4 * (1 - rp) + 0.8, 0, 0, 0.36);
      }
      if (big) {
        g.save();
        g.translate(tx, ty);
        g.rotate(t * 1.2);
        const lr = r * (0.28 * charge + 0.12 * impact);
        for (let k = 0; k < 8; k++) {
          g.rotate(Math.PI / 4);
          g.strokeStyle = k % 2 ? col : white;
          g.lineWidth = 2.4;
          g.beginPath();
          g.moveTo(0, 0);
          g.bezierCurveTo(-lr * 0.38, -lr * 0.36, -lr * 0.18, -lr * 0.86, 0, -lr);
          g.bezierCurveTo(lr * 0.18, -lr * 0.86, lr * 0.38, -lr * 0.36, 0, 0);
          g.stroke();
        }
        g.restore();
      }
    } else if (heroIdx === 2) {
      // === THẠCH CƯƠNG: Trấn Nhạc Thể Đạo (Pháp Thân Khổng Lồ · Tam Thức · Thái Sơn Áp Đỉnh) ===
      const stCol = st.stance === 'phanChan' ? '#ff8b52' : st.stance === 'khaiSon' ? '#ffd878' : col;
      // Colossal Golden-Obsidian Trấn Nhạc Pháp Thân Silhouette rising behind Thạch Cương!
      if (big) {
        const rise = sm(t / 0.45);
        g.save();
        g.globalAlpha = 0.52 * rise;
        const fx = ax - r * 0.05, fy = ay + r * 0.26;
        const sh = r * (0.85 + 0.18 * (tier >= 3 ? 1 : 0)) * rise;
        const gr = g.createLinearGradient(fx, fy - sh, fx, fy);
        gr.addColorStop(0, white);
        gr.addColorStop(0.4, stCol);
        gr.addColorStop(1, '#3d281000');
        g.fillStyle = gr;
        // Towering mountain guardian torso + crown silhouette
        g.beginPath();
        g.moveTo(fx - r * 0.38, fy);
        g.lineTo(fx - r * 0.32, fy - sh * 0.62);
        g.lineTo(fx - r * 0.16, fy - sh * 0.78);
        g.lineTo(fx, fy - sh);
        g.lineTo(fx + r * 0.16, fy - sh * 0.78);
        g.lineTo(fx + r * 0.32, fy - sh * 0.62);
        g.lineTo(fx + r * 0.38, fy);
        g.closePath();
        g.fill();
        g.restore();
      }
      // Hexagonal Obsidian-Gold Shield Dome
      for (let k = 0; k < 3; k++) {
        polyRing(g, ax, ay, r * (0.20 + k * 0.09) * charge, k === 0 ? white : stCol, 3 - k * 0.6, 6, t * (k % 2 ? 1.5 : -1.5));
      }
      // Descending Mount Tai Monolith + Tectonic Shockwave!
      if (mode === 'ult') {
        const drop = sm((t - 0.34) / 0.36);
        const my = mix(-r * 0.35, ty + r * 0.06, drop);
        g.save();
        g.fillStyle = '#5e4429cc';
        g.strokeStyle = stCol;
        g.lineWidth = 3.5;
        g.beginPath();
        g.moveTo(tx - r * 0.38, my + r * 0.1);
        g.lineTo(tx - r * 0.24, my - r * 0.20);
        g.lineTo(tx - r * 0.06, my - r * 0.42);
        g.lineTo(tx + r * 0.14, my - r * 0.26);
        g.lineTo(tx + r * 0.38, my + r * 0.1);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
      }
      if (impact > 0) {
        for (let k = 0; k < 3; k++) {
          polyRing(g, tx, ty + r * 0.15, r * (0.12 + impact * (0.36 + k * 0.16)), stCol, 4 * (1 - impact) + 1, 8, k * 0.4, 0.34);
        }
      }
    } else if (heroIdx === 3) {
      // === DIỆM LINH: Tam Muội Tân Lô (Vòng Lò Nhiệt/Áp · Hỏa Ấn · Liệt Diễm Phần Thiên) ===
      const heatPct = (st.heat ?? 55) / 100;
      const pressPct = (st.pressure ?? 30) / 100;

      // Alchemy Cauldron Magic Circle with live Heat & Pressure arcs!
      polyRing(g, ax, ay, r * 0.28 * charge, col, 2.5, 6, t * 2.4);
      g.save();
      g.strokeStyle = '#ff4f24';
      g.lineWidth = 5;
      g.beginPath();
      g.arc(ax, ay, r * 0.34 * charge, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.18, heatPct));
      g.stroke();
      g.strokeStyle = '#ffd26b';
      g.lineWidth = 3.5;
      g.beginPath();
      g.arc(ax, ay, r * 0.22 * charge, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.18, pressPct));
      g.stroke();
      g.restore();

      // Spiraling Fire-Phoenix Vortex streams flying to targets!
      const streams = mode === 'ult' ? 22 : 12;
      for (let k = 0; k < streams; k++) {
        const p = cl(fly * 1.4 - rand(k) * 0.35);
        if (p <= 0 || p >= 1) continue;
        const a = k * 2.399 + t * 14;
        const spread = r * (0.04 + 0.11 * rand(k + 3)) * Math.sin(p * Math.PI);
        const px = mix(ax, tx, p) + Math.cos(a) * spread;
        const py = mix(ay, ty, p) + Math.sin(a) * spread - Math.sin(p * Math.PI) * r * 0.12;
        glow(g, px, py, r * 0.075, k % 2 ? col : '#ffd26b', 0.9);
      }

      // Igniting Hỏa Ấn Pillars on every target!
      const targetList = pts?.length ? pts : [[tx, ty]];
      targetList.forEach(([px, py]) => {
        polyRing(g, px, py, r * 0.16 * charge, '#ffae42', 2.4, 5, -t * 3.2);
        if (t > I - 0.08) {
          const pH = r * (mode === 'ult' ? 1.15 : 0.72) * (1 - impact * 0.45);
          const pW = r * (mode === 'ult' ? 0.18 : 0.12) * (1 - impact * 0.4);
          const gr = g.createLinearGradient(px - pW, py, px + pW, py);
          gr.addColorStop(0, '#ff551400');
          gr.addColorStop(0.3, '#ff6a22cc');
          gr.addColorStop(0.5, '#fff4cc');
          gr.addColorStop(0.7, '#ff6a22cc');
          gr.addColorStop(1, '#ff551400');
          g.fillStyle = gr;
          g.fillRect(px - pW, py - pH * 0.78, pW * 2, pH);
        }
      });
    } else if (heroIdx === 4) {
      // === TẠ VÂN CHI: Cửu Cung Thiên Đồ (Tinh Bàn 9 Cung · Sợi Thiên Cơ · Cắt Quỹ Đạo) ===
      const cx = mix(ax, tx, 0.5), cy = mix(ay, ty, 0.5);
      const rad = r * (mode === 'ult' ? 0.56 : 0.42) * charge;

      // Rotating Multi-Ring Nine-Palace Bagua Astrolabe!
      polyRing(g, cx, cy, rad, col, 2.6, 8, t * 1.1, 0.56);
      polyRing(g, cx, cy, rad * 0.76, white, 1.8, 9, -t * 1.6, 0.56);
      polyRing(g, cx, cy, rad * 0.44, col, 2, 3, t * 2.4, 0.56);

      // 9 Constellation Nodes + luminous Fate Threads connecting active Palaces
      const activeCount = Math.max(2, st.gates?.length || 3);
      const nodes = [];
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * TAU + t * 0.7;
        const nx = cx + Math.cos(a) * rad * 0.88;
        const ny = cy + Math.sin(a) * rad * 0.50;
        nodes.push([nx, ny]);
        const lit = k < activeCount || mode === 'ult';
        glow(g, nx, ny, r * (lit ? 0.065 : 0.03), lit ? white : col, lit ? 0.95 : 0.4);
      }
      // Destiny threads linking nodes + target
      for (let k = 0; k < activeCount; k++) {
        const [x1, y1] = nodes[k], [x2, y2] = nodes[(k + 1) % activeCount];
        line(g, x1, y1, x2, y2, white, 2.2);
        line(g, x1, y1, tx, ty, col, 1.8 * fly);
      }
      // Destiny-Cutting Slash at Impact
      if (t > I - 0.06) {
        drawSlashTear(g, tx, ty, r * 0.85, -0.35, cl((t - (I - 0.06)) / 0.30), col, white);
        drawSlashTear(g, tx, ty, r * 0.85, 0.42, cl((t - (I - 0.02)) / 0.30), white, col);
      }
    }

    // Impact Radial Burst Sparks (All Heroes)
    if (impact > 0) {
      for (let k = 0; k < 2; k++) {
        polyRing(g, tx, ty, r * (0.06 + (impact + k * 0.14) * 0.52), k === 0 ? white : col, 5 * (1 - impact) + 1, 0, 0);
      }
      const spN = LOW_POWER_VISUAL ? 14 : 26;
      for (let k = 0; k < spN; k++) {
        const a = k * 2.399 + rand(k) * 0.5;
        const dist = r * (0.08 + 0.48 * rand(k + 5)) * impact;
        const px = tx + Math.cos(a) * dist;
        const py = ty + Math.sin(a) * dist * 0.72;
        g.globalAlpha = 1 - impact;
        line(g, px, py, px + Math.cos(a) * r * 0.06 * (1 - impact), py + Math.sin(a) * r * 0.06 * (1 - impact), k % 3 ? col : white, 3 * (1 - impact) + 1);
      }
    }

    g.restore();
  }

  function buildDaoCallout(heroObj, skillName, mode) {
    const snap = window.HHL_DAO_V21?.getHeroDaoSnapshot?.(heroObj);
    if (!snap) return { kicker: heroObj?.n || '', sub: skillName };
    const st = snap.state || {};
    let detail = snap.realmName;
    if (snap.hero === 'Hàn Phong') {
      const fLbl = { truy: 'TRUY KIẾM', pha: 'PHÁ KIẾM', ho: 'HỘ KIẾM' }[st.selectedForm] || 'KIẾM Ý';
      detail += ` · ${fLbl}`;
    } else if (snap.hero === 'Liễu Nguyệt') {
      detail += ` · BÌNH HỒI ÂM (${st.echoes?.length || 0})`;
    } else if (snap.hero === 'Thạch Cương') {
      const sLbl = { batDong: 'BẤT ĐỘNG THẾ', phanChan: 'PHẢN CHẤN THẾ', khaiSon: 'KHAI SƠN THẾ' }[st.stance] || 'TRẤN NHẠC';
      detail += ` · ${sLbl} · SƠN THẾ ${st.sonThe || 0}`;
    } else if (snap.hero === 'Diệm Linh') {
      detail += ` · NHIỆT ${st.heat ?? 55} · ÁP ${st.pressure ?? 30}`;
    } else if (snap.hero === 'Tạ Vân Chi') {
      detail += ` · THIÊN CƠ ${st.thienCo ?? 25} · CỬU CUNG`;
    }
    return {
      kicker: `${snap.hero.toUpperCase()} · ${detail}`,
      sub: skillName,
      snap
    };
  }

  function installCinematicCutIn() {
    if (typeof cutIn !== 'function') return;
    const prevCutIn = cutIn;

    cutIn = async function (src, name, skill, col, ms, target, mode) {
      const heroIdx = typeof HEROES !== 'undefined' ? HEROES.findIndex(h => h.n === name) : -1;
      if (heroIdx < 0 || !['basic', 'skill', 'ult'].includes(mode) || String(skill || '').includes('HỢP KÍCH') || !SPR?.['h' + heroIdx]) {
        return prevCutIn.apply(this, arguments);
      }
      const spd = globalThis.HHL9_SPEED || 2;
      // Fast speed skips basic cutscenes cleanly BEFORE creating any DOM overlay!
      if (spd >= 4 && mode === 'basic') return Promise.resolve();

      const heroObj = (S?.party || []).find(u => u.n === name) || HEROES[heroIdx];
      const { kicker, sub, snap } = buildDaoCallout(heroObj, skill, mode);
      const hDef = HEROES[heroIdx];
      const kind = mode === 'basic' ? 'single' : (mode === 'skill' ? hDef.sk : hDef.ul).k;
      const ally = ['heal', 'healall', 'teamBuff', 'teamUlt', 'taunt'].includes(kind);
      const list = (ally
        ? (kind === 'heal' ? [target || S?.party?.[0]] : kind === 'taunt' ? [heroObj] : (S?.party || []).filter(alive))
        : (kind === 'aoe' ? (C?.foes || []).filter(alive) : [target || (C?.foes || []).find(alive)])
      ).filter(Boolean);

      // 1.4 Record cutscene into persistent Cutscene Log (viewable via hotkey L or button)
      window.HHL_CUTSCENE_LOG = window.HHL_CUTSCENE_LOG || [];
      window.HHL_CUTSCENE_LOG.push({
        ts: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        hero: name,
        skill: skill,
        mode: mode,
        kicker: kicker,
        sub: sub
      });
      if (window.HHL_CUTSCENE_LOG.length > 50) window.HHL_CUTSCENE_LOG.shift();

      const openCutsceneLogModal = (ev) => {
        if (ev) ev.stopPropagation();
        document.getElementById('v22-cutscene-log-modal')?.remove();
        const modal = document.createElement('div');
        modal.id = 'v22-cutscene-log-modal';
        modal.style.cssText = 'position:fixed;inset:0;z-index:2147482900;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(4,7,10,.86);backdrop-filter:blur(5px)';
        const rows = (window.HHL_CUTSCENE_LOG || []).slice().reverse().map(it =>
          '<div style="padding:7px 9px;border-bottom:1px solid rgba(255,255,255,.08);font-size:12.5px">' +
            '<b style="color:#f5dca0">' + it.hero + ' · ' + it.skill + '</b> <span style="color:#9eb3a8">(' + it.ts + ')</span>' +
            '<div style="color:#cfc6b4;font-size:11.5px;margin-top:2px">' + (it.kicker || '') + (it.sub ? ' — ' + it.sub : '') + '</div>' +
          '</div>'
        ).join('') || '<p style="color:#aaa;font-size:12px">Chưa có cắt cảnh chiến đấu nào trong phiên này.</p>';
        modal.innerHTML =
          '<div style="max-width:520px;width:100%;max-height:80vh;overflow:auto;padding:18px;border-radius:12px;border:1px solid rgba(212,175,99,.5);background:#141719;color:#f2e6cf">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;font-family:serif;color:#f6dfa6">📜 NHẬT KÝ CẮT CẢNH (L)</h3><button type="button" id="v22-clog-close" style="padding:5px 10px;border-radius:7px;border:1px solid #c9a45c;background:#262119;color:#f5e5c0;cursor:pointer">Đóng</button></div>' +
            rows +
          '</div>';
        document.body.appendChild(modal);
        modal.onclick = e => { if (e.target === modal) modal.remove(); };
        modal.querySelector('#v22-clog-close').onclick = () => modal.remove();
      };
      window.HHL_OPEN_CUTSCENE_LOG = openCutsceneLogModal;

      document.getElementById('v11-cinema')?.remove();
      const root = document.createElement('div');
      root.id = 'v11-cinema';
      root.className = 'v13-' + mode;
      root.innerHTML = '<canvas></canvas><div class="v11-cinema-title"><small></small><strong></strong></div><div style="position:fixed;top:14px;right:14px;z-index:5;display:flex;gap:8px"><button class="v11-log-btn" type="button" style="padding:6px 11px;border-radius:8px;border:1px solid rgba(212,175,99,.55);background:rgba(14,18,17,.88);color:#f3e2bc;font-size:12px;cursor:pointer">📜 Nhật ký (L)</button><button class="v11-skip" type="button" style="position:static">Bỏ qua (Esc) ⏭</button></div>';
      document.body.append(root);

      const cv = root.firstChild;
      const title = root.children[1];
      title.children[0].textContent = kicker;
      title.children[1].textContent = sub;

      const W = innerWidth, H = innerHeight, r = Math.min(W, H);
      const dpr = Math.min(LOW_POWER_VISUAL ? 1.25 : 1.5, devicePixelRatio || 1);
      const big = mode !== 'basic';
      const reducedMotion = document.body.classList.contains('hhl-reduced-motion');
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const g = cv.getContext('2d');
      const pal = PAL[heroIdx] || PAL[0];
      const img = SPR['h' + heroIdx];

      const x = W * 0.28, y = H * 0.53;
      const self = ally && list.every(u => u.n === name);
      const X = self ? x : W * 0.74, Y = self ? y : H * 0.44;
      const z = r * (mode === 'ult' ? 0.78 : 0.68);
      const pts = list.map((u, k) => (ally && u.n === name)
        ? [x, y]
        : [X + (k - (list.length - 1) / 2) * Math.min(r * 0.18, W * 0.30 / Math.max(1, list.length)), Y + (k % 2) * r * 0.08]);
      const fs0 = r * (list.length > 2 ? 0.24 : 0.34);

      const A = blank(z * 2 * dpr, z * 2 * dpr), ag = A.getContext('2d');
      const RIM = blank(A.width, A.height), INK = blank(A.width, A.height);
      const foes = list.map(u => {
        const im = SPR[u.spr];
        if (!im || (ally && u.n === name)) return null;
        const c = blank(256, 256);
        c.getContext('2d').drawImage(im, 0, 0, 256, 256);
        return { c, w: sil(c, '#fff'), k: sil(c, '#000') };
      });

      const minDur = reducedMotion ? 420 : (spd >= 4 ? (mode === 'ult' ? 900 : 620) : (big ? 1550 : 520));
      const dur = reducedMotion ? 560 : Math.max(minDur, ({ basic: 980, skill: 3100, ult: 4600 }[mode] || 2000) / spd);
      const I = big ? 0.68 : 0.52;
      const cutAudio = { intro: false, dash: false, impact: false, after: false };
      const cutSound = k => { if (typeof MUTE !== 'undefined' && MUTE) return; try { if (typeof sfx === 'function') sfx(k); } catch (_) {} };

      return new Promise(resolve => {
        let frame = 0, over = false;
        const t0 = performance.now();
        const finish = () => {
          if (over) return;
          over = true;
          cancelAnimationFrame(frame);
          clearTimeout(guard);
          removeEventListener('keydown', onKey, true);
          root.remove();
          resolve();
        };
        const onKey = e => {
          if (e.key === 'Escape') { e.stopPropagation(); finish(); }
          else if ((e.key === 'l' || e.key === 'L') && !e.ctrlKey && !e.metaKey) {
            e.stopPropagation();
            openCutsceneLogModal();
          }
        };
        root.querySelector('.v11-log-btn').onclick = openCutsceneLogModal;
        root.querySelector('.v11-skip').onclick = e => { e.stopPropagation(); finish(); };
        root.onclick = finish;
        addEventListener('keydown', onKey, true);
        const guard = setTimeout(finish, dur + 950);

        const draw = now => {
          if (over) return;
          const t = cl((now - t0) / dur);
          if (t >= 1) return finish();

          if (!cutAudio.intro && t >= 0.08) { cutAudio.intro = true; cutSound(ally ? 'heal' : mode === 'ult' ? 'alert' : 'swing'); }
          if (!cutAudio.dash && t >= 0.38) { cutAudio.dash = true; if (!ally) cutSound(mode === 'basic' ? 'swing' : 'skill'); }
          if (!cutAudio.impact && t >= I) { cutAudio.impact = true; cutSound(ally ? 'heal' : mode === 'ult' ? 'crit' : 'brk'); }
          if (!cutAudio.after && mode === 'ult' && t >= Math.min(0.94, I + 0.12)) { cutAudio.after = true; if (!ally) cutSound('crit'); }

          try {
            const hit = cl((t - I) / 0.22);
            const shk = reducedMotion ? 0 : (t > I ? (1 - hit) * r * (mode === 'ult' ? 0.045 : 0.028) : 0);
            const sx = Math.sin(t * 210) * shk, sy = Math.cos(t * 245) * shk;
            const zoom = reducedMotion ? 1.0 : (big ? (t < 0.16 ? 1.15 : t < 0.45 ? mix(1.22, 1.05, (t - 0.16) / 0.29) : t < I ? mix(1.05, 1.16, (t - 0.45) / (I - 0.45)) : mix(1.22, 1.02, hit)) : 1.04);
            const roll = reducedMotion ? 0 : (big ? Math.sin(t * Math.PI * 2) * (mode === 'ult' ? 0.045 : 0.025) : 0);

            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            // Rich atmospheric gradient backdrop
            const bg = g.createLinearGradient(0, 0, W * 0.85, H);
            bg.addColorStop(0, pal[0]);
            bg.addColorStop(0.52, pal[1]);
            bg.addColorStop(1, pal[0]);
            g.fillStyle = bg;
            g.fillRect(0, 0, W, H);

            // Dynamic Camera Transform
            g.save();
            g.translate(W * 0.5 + sx, H * 0.5 + sy);
            g.rotate(roll);
            g.scale(zoom, zoom);
            g.translate(-W * 0.5, -H * 0.5);

            // Distant parallax xianxia mountain silhouettes
            for (let L = 0; L < 3; L++) {
              g.fillStyle = L === 1 ? pal[1] : pal[0];
              g.globalAlpha = 0.42 + L * 0.18;
              g.beginPath();
              g.moveTo(-W * 0.3, H * 1.4);
              for (let k = -4; k <= 18; k++) {
                const px = k * (W / 12) - t * W * (0.04 * (L + 1));
                const py = H * (0.54 + L * 0.07) - rand(k * 7 + L * 29) * H * (0.22 - L * 0.05);
                g.lineTo(px, py);
              }
              g.lineTo(W * 1.4, H * 1.4);
              g.fill();
            }
            g.globalAlpha = 1;

            // Perspective ground plane + luminous energy grid
            const hz = y + r * 0.07;
            const fl = g.createLinearGradient(0, hz, 0, H);
            fl.addColorStop(0, pal[1]);
            fl.addColorStop(1, pal[0]);
            g.fillStyle = fl;
            g.fillRect(-W * 0.3, hz, W * 1.6, H);
            g.globalAlpha = 0.28;
            for (let k = -10; k <= 10; k++) line(g, W * 0.5 + k * W * 0.032, hz, W * 0.5 + k * W * 0.30, H * 1.25, pal[2], 1);
            for (let k = 0; k < 7; k++) {
              const q = ((k + t * 5) % 7) / 7;
              line(g, -W * 0.3, hz + q * q * H * 0.58, W * 1.3, hz + q * q * H * 0.58, pal[2], 1);
            }
            g.globalAlpha = 1;

            // Draw Target Sprites with hit knockback & white flash
            foes.forEach((f, k) => {
              if (!f) return;
              const [u, v] = pts[k];
              const kn = (t > I && !ally) ? Math.sin(hit * Math.PI) * r * 0.065 : 0;
              g.fillStyle = '#0008';
              g.beginPath(); g.ellipse(u, v + fs0 * 0.46, fs0 * 0.38, fs0 * 0.09, 0, 0, TAU); g.fill();
              g.drawImage(f.c, u - fs0 * 0.5 + kn, v - fs0 * 0.48, fs0, fs0);
              if (t > I && !ally) {
                g.globalAlpha = 1 - cl(hit * 2.2);
                g.drawImage(f.w, u - fs0 * 0.5 + kn, v - fs0 * 0.48, fs0, fs0);
                g.globalAlpha = 1;
              }
            });

            // Render Hero with afterimages & luminous rim silhouette
            const pose = typeof v11Pose === 'function' ? v11Pose(heroIdx, mode, t) : [0, 0, 0, 0, 0, 0];
            const lunge = big ? Math.sin(sm((t - 0.34) / 0.34) * Math.PI) * r * 0.07 : Math.sin(sm((t - 0.12) / 0.55) * Math.PI) * r * 0.15;
            const ax = x + lunge, ay = y + r * 0.20;
            g.fillStyle = '#0009';
            g.beginPath(); g.ellipse(ax, ay + z * 0.20, z * 0.28, z * 0.055, 0, 0, TAU); g.fill();
            ag.setTransform(1, 0, 0, 1, 0, 0);
            ag.clearRect(0, 0, A.width, A.height);
            ag.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (typeof v11Actor === 'function') v11Actor(ag, heroIdx, pose, z, z * 1.3, z, t);
            else ag.drawImage(img, z * 0.5, z * 0.52, z, z);
            sil(A, pal[2], RIM);
            const put = (c, ox, oy, al) => { g.globalAlpha = al; g.drawImage(c, ax - z + ox, ay - z * 1.3 + oy, z * 2, z * 2); g.globalAlpha = 1; };
            for (let k = 3; k >= 1; k--) put(RIM, -k * z * 0.055, 0, 0.22 / k);
            put(RIM, -3, -3, 0.82);
            put(A, 0, 0, 1);

            // Dao-Specific Signature Choreography Layer!
            drawDaoHeroEffect(g, heroIdx, mode, t, ax, y, X, Y, pts, r, pal, snap);

            // Floating foreground spirit embers
            g.globalCompositeOperation = 'lighter';
            const pN = LOW_POWER_VISUAL ? 14 : 26;
            for (let k = 0; k < pN; k++) {
              const q = (rand(k + 31) + t * (0.55 + rand(k))) % 1;
              glow(g, rand(k + 7) * W, H * (1.05 - q * 1.15), r * (0.008 + rand(k + 13) * 0.025), pal[2], Math.sin(q * Math.PI) * 0.45);
            }
            g.globalCompositeOperation = 'source-over';
            g.restore();

            // Speedlines pre-impact & vignette
            if (big && t > 0.44 && t < I + 0.06) {
              const al = 0.48 * sm((t - 0.44) / 0.14);
              g.save();
              g.globalAlpha = al;
              g.fillStyle = pal[3];
              const R = Math.hypot(W, H);
              for (let k = 0; k < 38; k++) {
                const q = k * TAU / 38 + rand(k + Math.floor(t * 50)) * 0.08;
                const d0 = r * (0.40 + rand(k * 7) * 0.26);
                g.beginPath();
                g.moveTo(W * 0.5 + Math.cos(q) * d0, H * 0.5 + Math.sin(q) * d0);
                g.lineTo(W * 0.5 + Math.cos(q - 0.015) * R, H * 0.5 + Math.sin(q - 0.015) * R);
                g.lineTo(W * 0.5 + Math.cos(q + 0.015) * R, H * 0.5 + Math.sin(q + 0.015) * R);
                g.fill();
              }
              g.restore();
            }

            // Chromatic RGB split right on hit!
            if (t > I && hit < 0.75) {
              g.save();
              g.setTransform(1, 0, 0, 1, 0, 0);
              g.globalCompositeOperation = 'screen';
              g.globalAlpha = 0.36 * (1 - hit / 0.75);
              const off = (1 - hit / 0.75) * 12 * dpr;
              g.drawImage(cv, off, 0);
              g.drawImage(cv, -off, 0);
              g.restore();
            }

            // Stark Manga Black/White Impact Frame!
            if (big && !ally && t >= I && t < I + 0.042) {
              const inv = t < I + 0.021;
              g.fillStyle = inv ? '#ffffff' : '#09060d';
              g.fillRect(0, 0, W, H);
              g.drawImage(sil(A, inv ? '#000' : '#fff', INK), ax - z, ay - z * 1.3, z * 2, z * 2);
              foes.forEach((f, k) => { if (f) g.drawImage(inv ? f.k : f.w, pts[k][0] - fs0 * 0.5, pts[k][1] - fs0 * 0.48, fs0, fs0); });
            }

            // Diagonal Anime Eye Close-Up Cut-In (t < 0.17)
            if (big && t < 0.17) {
              const q = t / 0.17;
              const bH = Math.min(W * 0.44, H * 0.34), bW = bH * 2.35, top = H * 0.5 - bH * 0.5, sk = bH * 0.18;
              g.fillStyle = '#040307'; g.fillRect(0, 0, W, H);
              g.save();
              g.beginPath();
              g.moveTo(0, top + sk); g.lineTo(W, top - sk * 0.3); g.lineTo(W, top + bH - sk); g.lineTo(0, top + bH + sk * 0.3);
              g.clip();
              g.fillStyle = pal[1]; g.fillRect(0, 0, W, H);
              const s = 1.06 + q * 0.14, dw = bW * s, dh = bH * s;
              const ex = (W - dw) * 0.5 + (1 - sm(q * 3)) * W * 0.55, ey = (H - dh) * 0.5;
              g.drawImage(img, img.width * 0.385, img.height * 0.265, img.width * 0.23, img.height * 0.10, ex, ey, dw, dh);
              g.globalAlpha = 0.38;
              for (let k = 0; k < 14; k++) {
                const ly = top + rand(k) * bH, lx = W - ((rand(k + 5) + t * 16) % 1) * W * 1.6;
                line(g, lx, ly, lx + W * 0.34, ly, pal[3], 1.6);
              }
              g.globalAlpha = 1;
              if (q > 0.50) {
                const f = Math.sin(cl((q - 0.50) / 0.50) * Math.PI);
                g.globalCompositeOperation = 'lighter';
                for (const n of [0.31, 0.70]) {
                  const u = ex + dw * n, v = ey + dh * 0.52;
                  glow(g, u, v, bH * 0.18 * f, pal[2], 1);
                  line(g, u - bW * 0.22 * f, v, u + bW * 0.22 * f, v, '#fff', 2.2);
                  line(g, u, v - bH * 0.30 * f, u, v + bH * 0.30 * f, '#fff', 1.6);
                }
                g.globalCompositeOperation = 'source-over';
              }
              g.restore();
              line(g, 0, top + sk, W, top - sk * 0.3, pal[3], 3);
              line(g, 0, top + bH + sk * 0.3, W, top + bH - sk, pal[3], 3);
            }

            // Slamming Calligraphic Title Stamp after Impact
            if (big && t > I + 0.05) {
              const q = sm((t - I - 0.05) / 0.10);
              const fs = Math.min(W * 0.088, 52);
              g.save();
              g.translate(W * 0.5, H * 0.80);
              g.scale(2.2 - 1.2 * q, 2.2 - 1.2 * q);
              g.globalAlpha = q * cl((1 - t) * 11);
              g.font = `900 ${fs}px Georgia,serif`;
              g.textAlign = 'center';
              g.textBaseline = 'middle';
              g.lineWidth = fs * 0.16;
              g.strokeStyle = pal[0];
              g.strokeText(sub, 0, 0, W * 0.90);
              g.shadowColor = pal[2];
              g.shadowBlur = 24;
              g.fillStyle = pal[3];
              g.fillText(sub, 0, 0, W * 0.90);
              g.restore();
            }

            // 2.39:1 Anamorphic Letterbox Cinema Bars + Gilded Accent Line
            if (big) {
              const barH = H * 0.088 * sm(t * 10) * sm((1 - t) * 9);
              g.fillStyle = '#050508';
              g.fillRect(0, 0, W, barH);
              g.fillRect(0, H - barH, W, barH);
              if (barH > 4) {
                line(g, 0, barH, W, barH, pal[2] + 'aa', 1.8);
                line(g, 0, H - barH, W, H - barH, pal[2] + 'aa', 1.8);
              }
            }

            title.style.opacity = String(big ? cl((t - 0.18) * 11) * cl((I - t) * 11) : cl(t * 9) * cl((1 - t) * 8));
            frame = requestAnimationFrame(draw);
          } catch (err) {
            console.warn('[CutsceneV21] Fallback due to render error:', err);
            finish();
          }
        };
        frame = requestAnimationFrame(draw);
      });
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installCinematicCutIn, { once: true });
  else installCinematicCutIn();
})();
