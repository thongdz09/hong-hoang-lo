/* ============================================================================
 * Hồng Hoang Lộ · V21 Presentation Engine ("Hắc Sơn Mặc Ngọc")
 * Nâng cấp toàn diện Trình bày (UI/UX, hình ảnh sơn thủy & chân dung đồng hành):
 *   1. Chân dung thủy mặc vẽ tay cho 5 nhân vật chính, Người dẫn chuyện, Nhân chứng & Cổ nhân
 *   2. 7 nền chiến trường vẽ tay 16:9 + lớp hạt khí quyển Canvas 2D động theo từng bí cảnh
 *   3. Thư viện icon SVG cổ phong đồng bộ thay toàn bộ emoji hệ thống lệch tông
 *   4. Nâng cấp bản đồ 2.5D (vân đá/rêu/tinh thể/dung nham, cột cảnh quan, đèn linh hồn,
 *      ký hiệu đạo ấn phát sáng) & Bản đồ nhỏ / Bản đồ lớn sắc nét có chú giải
 *   5. Biểu tượng trang bị pháp bảo có ánh sáng phẩm chất & khung cổ phong
 *   6. Tối ưu bố cục Chọn nhân vật, Đối thoại Visual Novel, Thẻ Đạo Ấn & Đội hình
 * ========================================================================== */
(() => {
  'use strict';

  if (window.__HHL_PRESENTATION_V21) return;
  window.__HHL_PRESENTATION_V21 = true;

  const REDUCED_MOTION = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!document.body?.classList?.contains('hhl-reduced-motion');
  const TAU = Math.PI * 2;

  /* --------------------------------------------------------------------------
   * 1. Painted Asset Registry
   * ------------------------------------------------------------------------*/
  const HERO_PORTRAITS_BY_INDEX = [
    'assets/portraits/han-phong.webp',
    'assets/portraits/lieu-nguyet.webp',
    'assets/portraits/thach-cuong.webp',
    'assets/portraits/diem-linh.webp',
    'assets/portraits/ta-van-chi.webp'
  ];

  const HERO_PORTRAITS_BY_NAME = {
    'Hàn Phong': 'assets/portraits/han-phong.webp',
    'Liễu Nguyệt': 'assets/portraits/lieu-nguyet.webp',
    'Thạch Cương': 'assets/portraits/thach-cuong.webp',
    'Diệm Linh': 'assets/portraits/diem-linh.webp',
    'Tạ Vân Chi': 'assets/portraits/ta-van-chi.webp'
  };

  const FOUNDER_NAMES = new Set([
    'Thiên Khắc', 'Kỷ Trầm', 'Vân Tịch', 'Bạch Tố Cầm', 'Xích Ly',
    'Mặc Thư', 'Tố Hà', 'Lôi Quân Hạo', 'Tạ Huyền', 'Chấp Danh Sứ',
    'Huyết Long Ma Tôn', 'Táng Tiên Cổ Đế'
  ]);

  const NARRATOR_NAMES = new Set([
    'Người dẫn chuyện', 'Dẫn chuyện', 'Hệ thống', 'Biên Niên',
    'Thiên Danh Đại Trận', 'Thiên Danh', 'Bia Cổ', 'Hồ Sơ Cổ'
  ]);

  const BIOME_BACKDROPS = {
    forest: 'assets/bg/biome-forest.webp',
    ice:    'assets/bg/biome-ice.webp',
    lava:   'assets/bg/biome-lava.webp',
    ruins:  'assets/bg/biome-ruins.webp',
    blood:  'assets/bg/biome-blood.webp',
    storm:  'assets/bg/biome-storm.webp',
    void:   'assets/bg/biome-void.webp'
  };

  function portraitForSpeaker(speaker) {
    const cleanName = String(speaker || '').trim();
    if (!cleanName) return 'assets/portraits/narrator.webp';
    if (HERO_PORTRAITS_BY_NAME[cleanName]) return HERO_PORTRAITS_BY_NAME[cleanName];
    for (const [heroName, path] of Object.entries(HERO_PORTRAITS_BY_NAME)) {
      if (cleanName.includes(heroName)) return path;
    }
    if (NARRATOR_NAMES.has(cleanName) || /dẫn chuyện|hồ sơ|bia đá|thiên danh|biên niên/i.test(cleanName)) {
      return 'assets/portraits/narrator.webp';
    }
    if (FOUNDER_NAMES.has(cleanName) || /thiên khắc|kỷ trầm|sáng lập|tạ huyền|ma tôn|cổ đế/i.test(cleanName)) {
      return 'assets/portraits/founder.webp';
    }
    return 'assets/portraits/witness.webp';
  }

  function portraitForHero(unitOrIndex) {
    if (typeof unitOrIndex === 'number') return HERO_PORTRAITS_BY_INDEX[unitOrIndex] || HERO_PORTRAITS_BY_INDEX[0];
    if (!unitOrIndex) return HERO_PORTRAITS_BY_INDEX[0];
    if (HERO_PORTRAITS_BY_NAME[unitOrIndex.n]) return HERO_PORTRAITS_BY_NAME[unitOrIndex.n];
    if (HERO_PORTRAITS_BY_NAME[unitOrIndex.heroId]) return HERO_PORTRAITS_BY_NAME[unitOrIndex.heroId];
    const m = String(unitOrIndex.spr || '').match(/^h(\d+)$/);
    if (m && HERO_PORTRAITS_BY_INDEX[Number(m[1])]) return HERO_PORTRAITS_BY_INDEX[Number(m[1])];
    return HERO_PORTRAITS_BY_INDEX[0];
  }

  window.HHL_PORTRAIT_OF = portraitForSpeaker;
  window.HHL_HERO_PORTRAIT = portraitForHero;
  window.HHL_BIOME_ART = BIOME_BACKDROPS;

  // Chapter-lazy asset warm-up (only load hero portraits + Chapter 1 biome initially;
  // later biome WebPs are lazy-loaded on demand by HHL_ASSETS when entering each chapter).
  window.HHL_PORTRAIT_CACHE = [];
  function preloadCoreArt() {
    HERO_PORTRAITS_BY_INDEX.forEach((src, i) => {
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
      window.HHL_PORTRAIT_CACHE[i] = im;
    });
    const firstBiome = new Image();
    firstBiome.decoding = 'async';
    firstBiome.src = BIOME_BACKDROPS.forest;
  }

  /* --------------------------------------------------------------------------
   * 2. Custom Crisp SVG Xianxia Icon Library (Replaces Raw Emojis)
   * ------------------------------------------------------------------------*/
  const SVG_ICONS = {
    sword:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',
    scroll:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M10 8h5"/><path d="M10 12h5"/></svg>',
    book:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6"/><path d="M9 11h4"/></svg>',
    settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    bag:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1.5 13H4.5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M12 11v4"/><path d="M10 13h4"/></svg>',
    lotus:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3.2 3 6.2 3 9a3 3 0 0 1-6 0c0-2.8 1-5.8 3-9z"/><path d="M12 15c-3.5 0-6.5-1.8-8-5 2.8-.2 5.4.8 7 2.8"/><path d="M12 15c3.5 0 6.5-1.8 8-5-2.8-.2-5.4.8-7 2.8"/><path d="M5 19c2.5 1.4 11.5 1.4 14 0"/></svg>',
    party:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3.2"/><path d="M3 20c.4-3.4 2.8-5.5 6-5.5s5.6 2.1 6 5.5"/><circle cx="17" cy="8.5" r="2.5"/><path d="M16 14.2c2.4.4 4.4 2 5 4.8"/></svg>',
    map:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    sound:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',
    music:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    save:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    home:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
    lantern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6"/><path d="M10 4v2h4V4"/><rect x="7" y="6" width="10" height="12" rx="4"/><path d="M12 10v4"/><path d="M9 18l-1 3h8l-1-3"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    spark:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>',
    resume:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    auto:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    forge:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    recycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>'
  };

  function stripLeadingEmoji(text) {
    return String(text || '')
      .replace(/^[\s\uFE0F📖⚙▤🎒🧘👥🗺🔊🔇🎵💾⌂🕯🤖⚔✧✦◈⟳📜⚡♻📚⚒🌓🌘☯🧭🔥📦🏮]+/gu, '')
      .trim();
  }

  function applyIcon(btn, iconKey, customText) {
    if (!btn || !SVG_ICONS[iconKey]) return;
    const raw = customText !== undefined ? customText : stripLeadingEmoji(btn.textContent);
    btn.innerHTML = `<span class="hhl-btn-inner"><span class="hhl-ico" aria-hidden="true">${SVG_ICONS[iconKey]}</span><span class="hhl-btn-label"></span></span>`;
    btn.querySelector('.hhl-btn-label').textContent = raw;
    btn.dataset.v21Icon = iconKey;
  }

  function decorateUIButtons() {
    applyIcon(document.getElementById('menu-continue'), 'resume');
    applyIcon(document.getElementById('menu-codex'), 'book', 'Giới thiệu thế giới');
    applyIcon(document.getElementById('menu-settings'), 'settings', 'Cài đặt');

    // Home "Sổ Hồng Hoang" button
    document.querySelectorAll('#start-home .start-menu-actions button').forEach(b => {
      if (!b.id && /Sổ Hồng Hoang/i.test(b.textContent)) applyIcon(b, 'scroll', 'Sổ Hồng Hoang');
    });

    // Save screen buttons
    applyIcon(document.getElementById('save-continue'), 'resume');

    // Exploration side buttons
    applyIcon(document.getElementById('bag'), 'bag', 'Túi đồ');
    applyIcon(document.getElementById('cultb'), 'lotus', 'Tu vi');
    applyIcon(document.getElementById('rosterb'), 'party', 'Đội hình');
    applyIcon(document.getElementById('mapb'), 'map', 'Bản đồ');
    applyIcon(document.getElementById('snd'), 'sound');
    applyIcon(document.getElementById('battlebag'), 'bag', 'Túi đồ');

    // Dynamic story/V16 buttons in .side
    document.querySelectorAll('.side button').forEach(b => {
      if (b.dataset.v21Icon) return;
      const t = b.textContent || '';
      if (/Biên niên|Hồ sơ/i.test(t)) applyIcon(b, 'scroll');
      else if (/Dấu tích|V16/i.test(t)) applyIcon(b, 'lantern');
      else if (/Sổ Hồng Hoang/i.test(t)) applyIcon(b, 'book');
    });

    // Session tools bar (#v12-session-tools)
    applyIcon(document.getElementById('v20-bgm-btn'), 'music');
    document.querySelectorAll('#v12-session-tools button').forEach(b => {
      if (b.id === 'v20-bgm-btn') return;
      const t = b.textContent || '';
      if (/Lưu/i.test(t)) applyIcon(b, 'save', 'Lưu');
      else if (/màn hình chờ/i.test(t)) applyIcon(b, 'home', 'Màn hình chờ');
    });

    // Battle auto & element buttons
    const autoBtn = document.getElementById('v20-auto-btn');
    if (autoBtn && !autoBtn.querySelector('.hhl-ico')) applyIcon(autoBtn, 'auto');
    const elemBtn = document.getElementById('v20-elem-btn');
    if (elemBtn && !elemBtn.querySelector('.hhl-ico')) applyIcon(elemBtn, 'compass');
  }

  /* --------------------------------------------------------------------------
   * 3. Start Screen Ambient Particle Canvas (Gold Embers & Ink Mist)
   * ------------------------------------------------------------------------*/
  function initStartParticles() {
    const startScreen = document.getElementById('start-screen');
    if (!startScreen || document.getElementById('v21-start-particles')) return;

    const cv = document.createElement('canvas');
    cv.id = 'v21-start-particles';
    cv.setAttribute('aria-hidden', 'true');
    startScreen.prepend(cv);
    const g = cv.getContext('2d');

    const count = 34;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.3,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -(0.00014 + Math.random() * 0.00032),
      phase: i * 0.7,
      jade: i % 5 === 0
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      cv.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let running = false;
    function frame(now) {
      if (startScreen.hidden || document.body.classList.contains('game-started') || document.hidden || REDUCED_MOTION()) {
        running = false;
        return;
      }
      const W = window.innerWidth, H = window.innerHeight;
      g.clearRect(0, 0, W, H);
      for (const m of motes) {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
        const px = m.x * W + Math.sin(now * 0.0008 + m.phase) * 14;
        const py = m.y * H;
        const alpha = (0.22 + 0.52 * (0.5 + 0.5 * Math.sin(now * 0.0016 + m.phase)));
        const col = m.jade ? `rgba(155, 224, 200, ${alpha})` : `rgba(244, 214, 140, ${alpha})`;
        const rad = g.createRadialGradient(px, py, 0, px, py, m.r * 3.4);
        rad.addColorStop(0, col);
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rad;
        g.beginPath();
        g.arc(px, py, m.r * 3.4, 0, TAU);
        g.fill();
      }
      requestAnimationFrame(frame);
    }

    function checkStart() {
      if (!running && !startScreen.hidden && !document.body.classList.contains('game-started') && !REDUCED_MOTION()) {
        running = true;
        requestAnimationFrame(frame);
      }
    }
    new MutationObserver(checkStart).observe(startScreen, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(checkStart).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    checkStart();
  }

  /* --------------------------------------------------------------------------
   * 4. Character Selection Showcase Upgrade
   * ------------------------------------------------------------------------*/
  function upgradeCharacterSelection() {
    const sel = document.getElementById('start-selection');
    if (sel && !sel.querySelector('.v21-pick-actions')) {
      const begin = document.getElementById('start-begin');
      const back = document.getElementById('roster-back');
      if (begin && back) {
        const wrap = document.createElement('div');
        wrap.className = 'v21-pick-actions';
        begin.before(wrap);
        wrap.append(begin, back);
      }
    }

    if (typeof renderOpeningScreen === 'function') {
      const baseRender = renderOpeningScreen;
      renderOpeningScreen = function () {
        const out = baseRender.apply(this, arguments);
        try {
          const cards = document.querySelectorAll('#start-heroes .start-hero');
          cards.forEach((card, i) => {
            const hero = (typeof HEROES !== 'undefined' && HEROES[i]) ? HEROES[i] : null;
            if (!hero) return;
            const elColor = (typeof EL !== 'undefined' && EL[hero.el]) ? EL[hero.el] : '#d9b56a';
            card.style.setProperty('--hero-el', elColor);

            // Replace chibi with lush painted Donghua bust portrait!
            const img = card.querySelector('.start-portrait img');
            if (img) {
              img.src = portraitForHero(i);
              img.loading = 'eager';
            }
            if (!card.querySelector('.v21-hero-el-pill')) {
              const pill = document.createElement('span');
              pill.className = 'v21-hero-el-pill';
              pill.textContent = hero.el;
              card.prepend(pill);
            }
          });
          // Deduplicate notice text so we don't repeat the instruction block above the cards
          const notice = document.getElementById('start-notice');
          if (notice) {
            const txt = (notice.textContent || '').trim();
            const chosenIdx = (typeof openingRoster !== 'undefined' && openingRoster.size === 1) ? [...openingRoster][0] : 0;
            const chosenHero = (typeof HEROES !== 'undefined' && HEROES[chosenIdx]) ? HEROES[chosenIdx] : null;
            const hasWarn = /ghi đè bản lưu cũ/i.test(txt);
            if (chosenHero) {
              const summary = `Đang chọn: ${chosenHero.n} (${chosenHero.r} · ${chosenHero.path}) — Tuyệt kỹ: ${chosenHero.ul.n}.`;
              notice.textContent = hasWarn ? `⚠ Khởi hành mới sẽ ghi đè bản lưu cũ. ${summary}` : summary;
            }
          }
        } catch (err) {
          console.warn('[V21] renderOpeningScreen enhance error:', err);
        }
        return out;
      };
      renderOpeningScreen();
    }
  }

  /* --------------------------------------------------------------------------
   * 5. Painted 7-Biome Battle Backdrops + Live Atmospheric Particle Canvas
   * ------------------------------------------------------------------------*/
  function initBattleBiomeStage() {
    const field = document.getElementById('battlefield');
    if (!field || field.querySelector('.v21-biome-layer')) return;

    const layer = document.createElement('div');
    layer.className = 'v21-biome-layer';
    layer.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.className = 'v21-biome-art';
    img.alt = '';
    const vig = document.createElement('div');
    vig.className = 'v21-biome-vignette';
    layer.append(img, vig);

    const atmoCv = document.createElement('canvas');
    atmoCv.id = 'v21-battle-atmo';
    atmoCv.setAttribute('aria-hidden', 'true');

    field.prepend(atmoCv);
    field.prepend(layer);

    const g = atmoCv.getContext('2d');
    let currentBiome = 'forest';
    let running = false;

    const particles = Array.from({ length: 36 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      sz: 1.2 + Math.random() * 2.8,
      spd: 0.4 + Math.random() * 0.9,
      phase: i * 0.91
    }));

    function syncBiome() {
      const b = field.dataset.biome || 'forest';
      currentBiome = BIOME_BACKDROPS[b] ? b : 'forest';
      const targetSrc = BIOME_BACKDROPS[currentBiome];
      if (img.getAttribute('src') !== targetSrc) {
        img.src = targetSrc;
      }
      const wl = document.getElementById('worldline');
      if (wl) wl.style.setProperty('--v21-zone-bg', `url("${new URL(targetSrc, document.baseURI).href}")`);
    }

    function resize() {
      const rect = field.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      atmoCv.width = Math.max(1, Math.floor(rect.width * dpr));
      atmoCv.height = Math.max(1, Math.floor(rect.height * dpr));
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let stormFlash = 0;
    function drawAtmo(now) {
      const battle = document.getElementById('battle');
      if (!battle || battle.hidden || document.hidden || REDUCED_MOTION()) {
        running = false;
        return;
      }
      const W = field.clientWidth || 900;
      const H = field.clientHeight || 340;
      if (atmoCv.width < 10) resize();
      g.clearRect(0, 0, W, H);

      for (const p of particles) {
        if (currentBiome === 'ice') {
          p.y = (p.y + 0.0012 * p.spd) % 1;
          p.x = (p.x + Math.sin(now * 0.001 + p.phase) * 0.0004 + 1) % 1;
          g.fillStyle = `rgba(218, 246, 255, ${0.32 + 0.4 * Math.sin(now * 0.002 + p.phase)})`;
          g.beginPath(); g.arc(p.x * W, p.y * H, p.sz * 0.9, 0, TAU); g.fill();
        } else if (currentBiome === 'lava') {
          p.y = (p.y - 0.0018 * p.spd + 1) % 1;
          p.x = (p.x + Math.sin(now * 0.002 + p.phase) * 0.0005 + 1) % 1;
          const glow = 0.45 + 0.5 * Math.sin(now * 0.005 + p.phase);
          g.fillStyle = `rgba(255, ${Math.round(130 + glow * 85)}, 55, ${glow * 0.85})`;
          g.beginPath(); g.arc(p.x * W, p.y * H, p.sz, 0, TAU); g.fill();
        } else if (currentBiome === 'blood') {
          p.y = (p.y + 0.0006 * p.spd) % 1;
          p.x = (p.x - 0.00045 * p.spd + 1) % 1;
          g.save();
          g.translate(p.x * W, p.y * H);
          g.rotate(now * 0.001 + p.phase);
          g.fillStyle = 'rgba(226, 94, 112, 0.52)';
          g.beginPath(); g.ellipse(0, 0, p.sz * 1.8, p.sz * 0.75, 0, 0, TAU); g.fill();
          g.restore();
        } else if (currentBiome === 'storm') {
          p.y = (p.y + 0.007 * p.spd) % 1;
          p.x = (p.x - 0.0022 * p.spd + 1) % 1;
          g.strokeStyle = 'rgba(185, 224, 255, 0.28)';
          g.lineWidth = 1;
          g.beginPath(); g.moveTo(p.x * W, p.y * H); g.lineTo(p.x * W - 6, p.y * H + 15); g.stroke();
        } else if (currentBiome === 'void') {
          p.y = (p.y - 0.0005 * p.spd + 1) % 1;
          const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(now * 0.0018 + p.phase));
          g.fillStyle = `rgba(240, 214, 146, ${a})`;
          const px = p.x * W, py = p.y * H, r = p.sz * 1.1;
          g.beginPath();
          g.moveTo(px, py - r * 1.6); g.lineTo(px + r, py); g.lineTo(px, py + r * 1.6); g.lineTo(px - r, py);
          g.closePath(); g.fill();
        } else if (currentBiome === 'ruins') {
          p.x = (p.x + 0.0009 * p.spd) % 1;
          p.y = (p.y + Math.sin(now * 0.001 + p.phase) * 0.0003 + 1) % 1;
          g.fillStyle = 'rgba(232, 206, 152, 0.28)';
          g.beginPath(); g.arc(p.x * W, p.y * H, p.sz * 0.9, 0, TAU); g.fill();
        } else {
          // Thanh Khâu Cổ Lâm: luminous golden-jade fireflies
          p.y = (p.y - 0.00045 * p.spd + 1) % 1;
          p.x = (p.x + Math.sin(now * 0.0009 + p.phase) * 0.0004 + 1) % 1;
          const pulse = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0024 + p.phase));
          const px = p.x * W, py = p.y * H;
          const grad = g.createRadialGradient(px, py, 0, px, py, p.sz * 3.5);
          grad.addColorStop(0, `rgba(236, 245, 165, ${pulse})`);
          grad.addColorStop(1, 'rgba(130, 200, 120, 0)');
          g.fillStyle = grad;
          g.beginPath(); g.arc(px, py, p.sz * 3.5, 0, TAU); g.fill();
        }
      }

      // Occasional subtle atmospheric lightning flash in Storm realm
      if (currentBiome === 'storm') {
        if (Math.random() < 0.004) stormFlash = 0.22;
        if (stormFlash > 0.005) {
          g.fillStyle = `rgba(195, 232, 255, ${stormFlash})`;
          g.fillRect(0, 0, W, H);
          stormFlash *= 0.84;
        }
      }

      requestAnimationFrame(drawAtmo);
    }

    function ensureAtmoRunning() {
      const battle = document.getElementById('battle');
      if (battle && !battle.hidden && !running && !REDUCED_MOTION()) {
        resize();
        running = true;
        requestAnimationFrame(drawAtmo);
      }
    }

    new MutationObserver(syncBiome).observe(field, { attributes: true, attributeFilter: ['data-biome'] });
    const battleEl = document.getElementById('battle');
    if (battleEl) new MutationObserver(ensureAtmoRunning).observe(battleEl, { attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('resize', resize, { passive: true });
    syncBiome();
    ensureAtmoRunning();
  }

  /* --------------------------------------------------------------------------
   * 6. Painted Portraits in Visual Novel Dialogue, Party Strip, Turn Bar & Inventory
   * ------------------------------------------------------------------------*/
  function syncDialoguePortrait(overlay) {
    if (!overlay) return;
    try {
      const z = (typeof S !== 'undefined' && S && typeof zoneAt === 'function') ? zoneAt(S.floor || 1) : null;
      const bg = BIOME_BACKDROPS[z?.terrain || 'forest'] || BIOME_BACKDROPS.forest;
      overlay.style.setProperty('--v21-vn-bg', `url("${new URL(bg, document.baseURI).href}")`);
    } catch (_) {}
    const portraitBox = overlay.querySelector('.hhl-talk-portrait');
    const nameEl = overlay.querySelector('.hhl-talk-name');
    if (!portraitBox || !nameEl) return;

    const speaker = nameEl.textContent || '';
    const artSrc = portraitForSpeaker(speaker);
    portraitBox.classList.add('v21-has-art');
    let img = portraitBox.querySelector('.v21-talk-img');
    if (!img) {
      img = document.createElement('img');
      img.className = 'v21-talk-img';
      img.alt = speaker;
      portraitBox.prepend(img);
    }
    if (img.dataset.art !== artSrc) {
      img.dataset.art = artSrc;
      img.src = artSrc;
      img.alt = speaker;
      // Trigger smooth cross-entrance animation
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    }
  }

  function installDialoguePortraitObserver() {
    let innerObserver = null;
    const attach = overlay => {
      if (!overlay) return;
      syncDialoguePortrait(overlay);
      innerObserver?.disconnect();
      const nameEl = overlay.querySelector('.hhl-talk-name');
      const textEl = overlay.querySelector('.hhl-talk-text');
      if (nameEl) {
        innerObserver = new MutationObserver(() => syncDialoguePortrait(overlay));
        innerObserver.observe(nameEl, { childList: true, characterData: true, subtree: true });
      }
      // Subtle soft ink-brush tick during typewriter when voice-over is muted
      if (textEl) {
        let lastLen = 0;
        const tickObs = new MutationObserver(() => {
          const curLen = (textEl.textContent || '').length;
          if (textEl.dataset.typing === '1' && curLen > lastLen + 2) {
            const voiceBtn = overlay.querySelector('.hhl-talk-voice');
            const voiceOn = voiceBtn && voiceBtn.getAttribute('aria-pressed') === 'true';
            if (!voiceOn && typeof sfx === 'function') sfx('tick');
          }
          lastLen = curLen;
        });
        tickObs.observe(textEl, { childList: true, characterData: true, subtree: true });
      }
    };

    new MutationObserver(muts => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n instanceof Element && n.id === 'hhl-talk-overlay') attach(n);
        }
      }
    }).observe(document.body, { childList: true });

    const existing = document.getElementById('hhl-talk-overlay');
    if (existing) attach(existing);
  }

  function injectExplorationPartyAvatars() {
    if (typeof S === 'undefined' || !S || !Array.isArray(S.party)) return;
    const host = document.getElementById('party');
    if (!host) return;
    S.party.forEach((h, i) => {
      const card = host.children[i];
      if (!card) return;
      const src = portraitForHero(h);
      let av = card.querySelector('.v21-exp-avatar');
      if (!av) {
        av = document.createElement('img');
        av.className = 'v21-exp-avatar';
        av.alt = h.n || '';
        card.prepend(av);
      }
      if (av.getAttribute('src') !== src) av.src = src;
    });
  }

  function upgradeTurnOrderAndInventoryPortraits() {
    if (typeof renderTurns === 'function') {
      const baseRenderTurns = renderTurns;
      renderTurns = function () {
        const out = baseRenderTurns.apply(this, arguments);
        try {
          if (typeof C !== 'undefined' && C) {
            const current = C.q.slice(C.qi).filter(alive);
            const used = new Set(current);
            const next = orderUnits().filter(u => !used.has(u));
            const line = [...current, ...next].slice(0, 10);
            const imgs = document.querySelectorAll('#tb .turn-entry img.tt');
            imgs.forEach((im, idx) => {
              const u = line[idx];
              if (u && u.hero) im.src = portraitForHero(u);
            });
          }
        } catch (_) {}
        return out;
      };
    }

    if (typeof invPanel === 'function') {
      const baseInv = invPanel;
      invPanel = function () {
        const out = baseInv.apply(this, arguments);
        try {
          if (typeof S !== 'undefined' && S && Array.isArray(S.party)) {
            document.querySelectorAll('#panel .htabs .htab img').forEach((im, idx) => {
              if (S.party[idx]) im.src = portraitForHero(S.party[idx]);
            });
          }
          document.querySelectorAll('#panel .inv button').forEach(b => {
            if (b.classList.contains('htab') || b.classList.contains('itile') || b.dataset.v21Icon) return;
            const t = b.textContent || '';
            if (/Xem chi tiết|Chi tiết tu vi/i.test(t)) applyIcon(b, 'scroll');
            else if (/Tự mặc tối ưu/i.test(t)) applyIcon(b, 'auto');
            else if (/Phân giải/i.test(t)) applyIcon(b, 'recycle');
            else if (/Thư viện/i.test(t)) applyIcon(b, 'book');
            else if (/Hợp luyện/i.test(t)) applyIcon(b, 'forge');
          });
        } catch (_) {}
        return out;
      };
    }

    if (typeof rebuildPartyCards === 'function') {
      const baseRebuild = rebuildPartyCards;
      rebuildPartyCards = function () {
        const out = baseRebuild.apply(this, arguments);
        injectExplorationPartyAvatars();
        return out;
      };
    }
  }

  /* --------------------------------------------------------------------------
   * 7. Dock Minimap cleanly inside 2.5D Map Stage + Upgraded Map & Terrain Visuals
   * ------------------------------------------------------------------------*/
  function dockMapStageAndMinimap() {
    const mapCanvas = document.getElementById('map');
    const mini = document.getElementById('v10-mini');
    if (!mapCanvas) return;

    let stage = mapCanvas.closest('.v21-map-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'v21-map-stage';
      mapCanvas.before(stage);
      stage.appendChild(mapCanvas);
    }
    if (mini && mini.parentElement !== stage) {
      stage.appendChild(mini);
    }
  }

  // Upgrade bakeMap() for rich stone flagstones, organic biome textures & depth!
  function upgradeMapTerrainAndGlyphs() {
    if (typeof bakeMap === 'function' && typeof MA !== 'undefined') {
      bakeMap = function () {
        const m = MA.getContext('2d');
        const zone = zoneAt(S.floor);
        const P = zone.pal;
        const terrain = zone.terrain;
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            const X = x * T, Y = y * T, r = hsh(x, y);
            if (!S.g[y][x]) {
              // Textured cliff / canopy / crystal wall top
              const wg = m.createLinearGradient(X, Y, X + T, Y + T);
              wg.addColorStop(0, P.w2);
              wg.addColorStop(1, P.w);
              m.fillStyle = wg;
              m.fillRect(X, Y, T, T);

              // Sculpted rock / canopy clusters
              const bx = X + T * 0.5 + ((r % 5) - 2);
              const by = Y + T * 0.5 + (((r >>> 3) % 5) - 2);
              m.fillStyle = 'rgba(0,0,0,0.42)';
              m.beginPath(); m.arc(bx + 1, by + 1.5, T * 0.40, 0, TAU); m.fill();
              m.fillStyle = P.w2;
              m.beginPath(); m.arc(bx, by, T * 0.38, 0, TAU); m.fill();
              m.fillStyle = 'rgba(255,244,210,0.09)';
              m.beginPath(); m.arc(bx - 2.5, by - 2.5, T * 0.16, 0, TAU); m.fill();

              if (terrain === 'forest' && r % 3 === 0) {
                m.fillStyle = 'rgba(92, 138, 72, 0.34)';
                m.beginPath(); m.arc(X + T * 0.35, Y + T * 0.38, T * 0.25, 0, TAU); m.fill();
              } else if (terrain === 'ice' && r % 3 === 0) {
                m.fillStyle = 'rgba(180, 238, 255, 0.28)';
                m.beginPath(); m.moveTo(X + T * 0.5, Y + 3); m.lineTo(X + T - 4, Y + T * 0.65); m.lineTo(X + 4, Y + T * 0.65); m.closePath(); m.fill();
              } else if (terrain === 'lava' && r % 4 === 0) {
                m.strokeStyle = 'rgba(255, 118, 42, 0.45)';
                m.lineWidth = 1.2;
                m.beginPath(); m.moveTo(X + 4, Y + T - 4); m.lineTo(X + T * 0.55, Y + T * 0.45); m.lineTo(X + T - 3, Y + 5); m.stroke();
              }
              continue;
            }

            // Walkable ground: hand-crafted stone flagstone + mossy/elemental biome layer
            const gg = m.createLinearGradient(X, Y, X + T * 0.4, Y + T);
            gg.addColorStop(0, r % 2 ? P.a : P.b);
            gg.addColorStop(1, P.d);
            m.fillStyle = gg;
            m.fillRect(X, Y, T, T);

            // Organic flagstone seam & subtle highlight
            m.strokeStyle = 'rgba(0, 0, 0, 0.22)';
            m.lineWidth = 1;
            m.strokeRect(X + 0.5, Y + 0.5, T - 1, T - 1);
            m.fillStyle = (r % 5 === 0) ? 'rgba(255, 245, 214, 0.06)' : 'rgba(0, 0, 0, 0.06)';
            m.fillRect(X + 2, Y + 2, T - 4, T - 4);

            // Soft stone crack or corner bevel
            if (r % 3 === 0) {
              m.strokeStyle = 'rgba(255, 244, 215, 0.11)';
              m.beginPath(); m.moveTo(X + 2, Y + 2.5); m.lineTo(X + T - 3, Y + 2.5); m.stroke();
            }

            if (terrain === 'forest') {
              // Moss tufts & golden fallen petals instead of harsh \/\/ zigzags
              if (r % 2 === 0) {
                m.fillStyle = 'rgba(130, 178, 86, 0.26)';
                m.beginPath(); m.ellipse(X + 6 + (r % 11), Y + 7 + ((r >>> 3) % 10), 4.2, 2.4, (r % 4) * 0.6, 0, TAU); m.fill();
              }
              if (r % 6 === 0) {
                m.fillStyle = 'rgba(232, 218, 128, 0.62)';
                m.beginPath(); m.arc(X + 5 + (r % 14), Y + 5 + ((r >>> 4) % 13), 1.5, 0, TAU); m.fill();
              }
            } else if (terrain === 'ice') {
              m.strokeStyle = 'rgba(216, 248, 255, 0.34)';
              m.lineWidth = 0.9;
              m.beginPath(); m.moveTo(X + 3, Y + 4); m.lineTo(X + T * 0.52, Y + T * 0.45); m.lineTo(X + T - 3, Y + T * 0.28); m.stroke();
              if (r % 4 === 0) {
                m.fillStyle = 'rgba(225, 252, 255, 0.35)';
                m.beginPath(); m.arc(X + 6 + (r % 12), Y + 6 + ((r >>> 4) % 12), 1.6, 0, TAU); m.fill();
              }
            } else if (terrain === 'lava') {
              if (r % 3 === 0) {
                m.strokeStyle = 'rgba(255, 130, 48, 0.58)';
                m.lineWidth = 1.4;
                m.beginPath(); m.moveTo(X + 3, Y + 5); m.lineTo(X + T * 0.4, Y + T * 0.52); m.lineTo(X + T - 4, Y + T - 4); m.stroke();
              }
            } else if (terrain === 'ruins') {
              m.strokeStyle = 'rgba(228, 206, 160, 0.24)';
              m.strokeRect(X + 4, Y + 4, T - 8, T - 8);
              if (r % 4 === 0) {
                m.fillStyle = 'rgba(242, 224, 182, 0.16)';
                m.fillRect(X + 7, Y + 7, T - 14, T - 14);
              }
            } else if (terrain === 'blood') {
              if (r % 3 === 0) {
                m.strokeStyle = 'rgba(228, 86, 112, 0.34)';
                m.beginPath(); m.arc(X + T * 0.5, Y + T * 0.5, 5 + (r % 4), 0, Math.PI * 1.4); m.stroke();
              }
            } else if (terrain === 'storm') {
              if (r % 4 === 0) {
                m.strokeStyle = 'rgba(176, 222, 255, 0.42)';
                m.lineWidth = 1.1;
                m.beginPath(); m.moveTo(X + 4, Y + T * 0.5); m.lineTo(X + T * 0.45, Y + T * 0.3); m.lineTo(X + T - 4, Y + T * 0.65); m.stroke();
              }
            } else {
              // Void starlight jade tiles
              if (r % 3 === 0) {
                m.strokeStyle = 'rgba(228, 196, 128, 0.28)';
                m.beginPath(); m.arc(X + T * 0.5, Y + T * 0.5, 6, 0, Math.PI * 1.3); m.stroke();
              }
              if (r % 5 === 0) {
                m.fillStyle = 'rgba(244, 218, 155, 0.45)';
                m.beginPath(); m.arc(X + 6 + (r % 12), Y + 6 + ((r >>> 3) % 12), 1.3, 0, TAU); m.fill();
              }
            }

            // Ambient occlusion along edges adjacent to walls
            m.fillStyle = 'rgba(0, 0, 0, 0.26)';
            if (y > 0 && !S.g[y - 1][x]) m.fillRect(X, Y, T, 4);
            if (x > 0 && !S.g[y][x - 1]) m.fillRect(X, Y, 3, T);
            if (x < COLS - 1 && !S.g[y][x + 1]) m.fillRect(X + T - 3, Y, 3, T);
          }
        }
      };
      if (typeof S !== 'undefined' && S && S.g) bakeMap();
    }

    // Luminous Xianxia Medallion Map Markers (preserves S, N, G, W, P, 名, D, F, S, C, L, M)
    if (typeof glyph === 'function') {
      const SEAL_META = {
        E: { ch: 'S', bg: '#7b2a22', rim: '#f4c878', glow: 'rgba(232, 110, 82, 0.55)' },
        Q: { ch: 'N', bg: '#1e5245', rim: '#9fe8ce', glow: 'rgba(116, 224, 186, 0.55)' },
        R: { ch: 'G', bg: '#254a68', rim: '#9ad8ff', glow: 'rgba(112, 198, 255, 0.55)' },
        U: { ch: 'W', bg: '#5a431b', rim: '#ffe092', glow: 'rgba(255, 210, 114, 0.55)' },
        V: { ch: 'P', bg: '#682b3a', rim: '#ffb3c0', glow: 'rgba(240, 122, 146, 0.55)' },
        Y: { ch: '名', bg: '#3e2d14', rim: '#ffe79e', glow: 'rgba(255, 224, 130, 0.62)' }
      };

      glyph = function (k, x, y, s) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (SEAL_META[k]) {
          const m = SEAL_META[k];
          const rad = s * 0.36;
          const halo = ctx.createRadialGradient(x, y, rad * 0.2, x, y, rad * 1.9);
          halo.addColorStop(0, m.glow);
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(x, y, rad * 1.9, 0, TAU); ctx.fill();

          // Ornate diamond-seal backdrop
          ctx.fillStyle = m.bg;
          ctx.strokeStyle = m.rim;
          ctx.lineWidth = Math.max(1.5, s * 0.055);
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, TAU);
          ctx.fill(); ctx.stroke();

          ctx.fillStyle = '#fff7e0';
          ctx.font = `700 ${Math.round(s * 0.42)}px "Cormorant Garamond", "Noto Serif", serif`;
          ctx.fillText(m.ch, x, y + 0.5);
        } else if (k === 'L') {
          // Luminous Spirit Stone Crystal
          const halo = ctx.createRadialGradient(x, y, 1, x, y, s * 0.55);
          halo.addColorStop(0, 'rgba(244, 212, 120, 0.58)');
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(x, y, s * 0.55, 0, TAU); ctx.fill();
          ctx.fillStyle = '#f2cc6e';
          ctx.strokeStyle = '#fff5cc';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x, y - s * 0.34); ctx.lineTo(x + s * 0.24, y);
          ctx.lineTo(x, y + s * 0.34); ctx.lineTo(x - s * 0.24, y);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (k === 'M') {
          // Spirit Jade Ore
          ctx.fillStyle = '#7bb0a6';
          ctx.strokeStyle = '#d4f5ee';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x - s * 0.26, y + s * 0.22);
          ctx.lineTo(x - s * 0.14, y - s * 0.28);
          ctx.lineTo(x + s * 0.18, y - s * 0.18);
          ctx.lineTo(x + s * 0.28, y + s * 0.22);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (k === 'C') {
          // Gilded Treasure Coffer
          const halo = ctx.createRadialGradient(x, y, 2, x, y, s * 0.62);
          halo.addColorStop(0, 'rgba(244, 200, 100, 0.45)');
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, s * 0.62, 0, TAU); ctx.fill();
          ctx.fillStyle = '#6e4220';
          ctx.strokeStyle = '#e5bc68';
          ctx.lineWidth = 1.4;
          ctx.fillRect(x - s * 0.30, y - s * 0.14, s * 0.60, s * 0.36);
          ctx.strokeRect(x - s * 0.30, y - s * 0.14, s * 0.60, s * 0.36);
          ctx.fillStyle = '#f8d784';
          ctx.fillRect(x - s * 0.30, y - s * 0.02, s * 0.60, s * 0.07);
          ctx.fillRect(x - s * 0.06, y - s * 0.05, s * 0.12, s * 0.14);
        } else if (k === 'S') {
          // Spirit Pavilion Lantern Shop
          const halo = ctx.createRadialGradient(x, y, 2, x, y, s * 0.68);
          halo.addColorStop(0, 'rgba(255, 184, 92, 0.5)');
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, s * 0.68, 0, TAU); ctx.fill();
          ctx.fillStyle = '#a83424';
          ctx.strokeStyle = '#f4d284';
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.ellipse(x, y, s * 0.24, s * 0.30, 0, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffe59c';
          ctx.fillRect(x - s * 0.16, y - s * 0.34, s * 0.32, s * 0.07);
          ctx.fillRect(x - s * 0.14, y + s * 0.28, s * 0.28, s * 0.07);
        } else if (k === 'F') {
          // Healing Spirit Spring / Lotus Flame
          const halo = ctx.createRadialGradient(x, y, 2, x, y, s * 0.66);
          halo.addColorStop(0, 'rgba(130, 236, 195, 0.55)');
          halo.addColorStop(0.55, 'rgba(244, 170, 82, 0.30)');
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, s * 0.66, 0, TAU); ctx.fill();
          ctx.fillStyle = '#ff9848';
          ctx.beginPath();
          ctx.moveTo(x - s * 0.22, y + s * 0.22);
          ctx.quadraticCurveTo(x, y - s * 0.48, x + s * 0.22, y + s * 0.22);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff2be';
          ctx.beginPath();
          ctx.moveTo(x - s * 0.10, y + s * 0.20);
          ctx.quadraticCurveTo(x, y - s * 0.18, x + s * 0.10, y + s * 0.20);
          ctx.closePath(); ctx.fill();
        } else {
          // Dimensional Dao Vortex Portal (D)
          const halo = ctx.createRadialGradient(x, y, 2, x, y, s * 0.65);
          halo.addColorStop(0, 'rgba(235, 252, 255, 0.92)');
          halo.addColorStop(0.45, 'rgba(104, 206, 196, 0.68)');
          halo.addColorStop(1, 'rgba(24, 72, 92, 0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, s * 0.65, 0, TAU); ctx.fill();
          ctx.strokeStyle = '#d2fff5';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(x, y, s * 0.34, s * 0.18, 0, 0, TAU); ctx.stroke();
          ctx.strokeStyle = '#ffe59c';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.ellipse(x, y, s * 0.22, s * 0.11, 0.3, 0, TAU); ctx.stroke();
        }
        ctx.restore();
      };
    }

    // Crisp Tactile Minimap & Full Map with Biome Palette & Legend
    function renderStyledMapCanvas(cv, cellSize) {
      if (!S || !S.g) return;
      const g = cv.getContext('2d');
      const W = COLS * cellSize, H = ROWS * cellSize;
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const zone = zoneAt(S.floor);
      const P = zone.pal;

      g.fillStyle = '#090b0c';
      g.fillRect(0, 0, W, H);

      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (!S.seen[y][x]) continue;
          const X = x * cellSize, Y = y * cellSize;
          if (S.g[y][x]) {
            g.fillStyle = P.a;
            g.fillRect(X, Y, cellSize, cellSize);
            g.fillStyle = 'rgba(255, 240, 200, 0.12)';
            g.fillRect(X, Y, cellSize - 0.5, cellSize - 0.5);
          } else {
            g.fillStyle = '#1c1915';
            g.fillRect(X, Y, cellSize, cellSize);
          }
          const mk = S.marks[y][x];
          if (mk) {
            const col = mk === 'D' ? '#7ce8da'
              : mk === 'E' ? '#f06b54'
              : mk === 'Q' ? '#6de0a8'
              : (mk === 'R' || mk === 'U' || mk === 'V') ? '#82c8ff'
              : mk === 'Y' ? '#ffe082'
              : '#e6b85c';
            g.fillStyle = col;
            g.beginPath();
            g.arc(X + cellSize * 0.5, Y + cellSize * 0.5, Math.max(1.8, cellSize * 0.36), 0, TAU);
            g.fill();
          }
        }
      }

      for (const m of S.mons) {
        if (!S.seen[m.y][m.x]) continue;
        g.fillStyle = m.boss ? '#ff4a3d' : '#d97652';
        g.beginPath();
        g.arc((m.x + 0.5) * cellSize, (m.y + 0.5) * cellSize, m.boss ? cellSize * 0.52 : cellSize * 0.34, 0, TAU);
        g.fill();
      }

      // Glowing player halo
      const px = (S.p.x + 0.5) * cellSize, py = (S.p.y + 0.5) * cellSize;
      g.fillStyle = 'rgba(255, 232, 160, 0.35)';
      g.beginPath(); g.arc(px, py, cellSize * 0.95, 0, TAU); g.fill();
      g.fillStyle = '#fff7d6';
      g.beginPath(); g.arc(px, py, Math.max(2.2, cellSize * 0.45), 0, TAU); g.fill();
    }

    if (typeof v10Minimap === 'function') {
      const baseMini = v10Minimap;
      v10Minimap = function () {
        const out = baseMini.apply(this, arguments);
        const mini = document.getElementById('v10-mini');
        if (mini && !mini.hidden) renderStyledMapCanvas(mini, 4);
        return out;
      };
    }

    if (typeof v10FullMap === 'function') {
      const upgradedFullMap = function () {
        if (typeof window.__hhlReconcileUI === 'function') window.__hhlReconcileUI();
        if (!S || C || !S.g) return;
        if (S.open && (S.v9?.pending || document.getElementById('hhl-talk-overlay'))) return;
        const zone = zoneAt(S.floor);
        const wrap = document.createElement('div');
        wrap.className = 'v21-fullmap-wrap';
        const cv = document.createElement('canvas');
        cv.className = 'v21-fullmap-canvas';
        renderStyledMapCanvas(cv, 10);
        const legend = document.createElement('div');
        legend.className = 'v21-map-legend';
        legend.innerHTML = `
          <span><i style="background:#fff7d6"></i>Đội hình</span>
          <span><i style="background:#f06b54"></i>Chính truyện (S)</span>
          <span><i style="background:#6de0a8"></i>Nhiệm vụ (N)</span>
          <span><i style="background:#82c8ff"></i>Kết giao (G/W/P)</span>
          <span><i style="background:#7ce8da"></i>Lối xoáy (D)</span>
          <span><i style="background:#ff4a3d"></i>Thủ lĩnh / Yêu thú</span>
        `;
        wrap.append(cv, legend);
        openPanel(`BẢN ĐỒ · ${zone.name} · TẦNG ${S.floor}`, [wrap], [{ l: 'Trở lại hành trình', f: closePanel }]);
      };
      v10FullMap = upgradedFullMap;
      openMap = upgradedFullMap;
      const mapBtn = document.getElementById('mapb');
      if (mapBtn) mapBtn.onclick = () => openMap();
      const mini = document.getElementById('v10-mini');
      if (mini) mini.onclick = upgradedFullMap;
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Richly Shaded Xianxia Equipment Icons (Replaces Tiny 4-Line Polygons)
   * ------------------------------------------------------------------------*/
  function upgradeEquipmentIcons() {
    if (typeof itemIcon !== 'function') return;
    const V21_ICONS = {};
    itemIcon = function (it) {
      const key = 'v21_' + it.s + '_' + it.r + '_' + it.n + '_' + ensureSubs(it).length;
      if (V21_ICONS[key]) return V21_ICONS[key];

      const cv = document.createElement('canvas');
      cv.width = cv.height = 128;
      const g = cv.getContext('2d');
      const rarCol = (RAR[it.r] || RAR[0]).c;

      // Ornate lacquer medallion backdrop with rarity radial glow
      const bg = g.createRadialGradient(64, 52, 6, 64, 64, 58);
      bg.addColorStop(0, rarCol + '44');
      bg.addColorStop(0.58, '#231b13');
      bg.addColorStop(1, '#0c0e0f');
      g.fillStyle = bg;
      g.beginPath(); g.roundRect(6, 6, 116, 116, 20); g.fill();

      // Double antique rim
      g.strokeStyle = rarCol;
      g.lineWidth = 3;
      g.beginPath(); g.roundRect(7, 7, 114, 114, 19); g.stroke();
      g.strokeStyle = 'rgba(255, 240, 200, 0.16)';
      g.lineWidth = 1;
      g.beginPath(); g.roundRect(13, 13, 102, 102, 14); g.stroke();

      const idx = (BASE[it.s] || []).indexOf(it.n);
      g.save();
      g.shadowColor = rarCol;
      g.shadowBlur = 12;

      if (it.s === 'w') {
        if (idx === 2) {
          // Pháp Trượng (Spirit Staff with luminous orb)
          g.strokeStyle = '#9c6e3b'; g.lineWidth = 6; g.lineCap = 'round';
          g.beginPath(); g.moveTo(36, 102); g.lineTo(86, 36); g.stroke();
          g.strokeStyle = '#e5be6a'; g.lineWidth = 3;
          g.beginPath(); g.arc(88, 32, 14, 0.3, Math.PI * 1.9); g.stroke();
          const orb = g.createRadialGradient(88, 32, 2, 88, 32, 11);
          orb.addColorStop(0, '#fff9de'); orb.addColorStop(0.55, rarCol); orb.addColorStop(1, 'transparent');
          g.fillStyle = orb; g.beginPath(); g.arc(88, 32, 11, 0, TAU); g.fill();
        } else if (idx === 3) {
          // Cung (Spirit Recurve Bow)
          g.strokeStyle = '#c59852'; g.lineWidth = 5; g.lineCap = 'round';
          g.beginPath(); g.moveTo(46, 24); g.bezierCurveTo(96, 36, 96, 92, 46, 104); g.stroke();
          g.strokeStyle = '#f2e8d4'; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(46, 24); g.lineTo(46, 104); g.stroke();
          g.strokeStyle = rarCol; g.lineWidth = 3;
          g.beginPath(); g.moveTo(34, 64); g.lineTo(94, 64); g.stroke();
        } else if (idx === 1) {
          // Đao (Curved Saber)
          const bl = g.createLinearGradient(34, 96, 98, 24);
          bl.addColorStop(0, '#a6b6c4'); bl.addColorStop(0.5, '#f2f8ff'); bl.addColorStop(1, rarCol);
          g.fillStyle = bl;
          g.beginPath(); g.moveTo(42, 84); g.quadraticCurveTo(64, 34, 98, 24); g.quadraticCurveTo(86, 56, 50, 90); g.closePath(); g.fill();
          g.strokeStyle = '#e0b35a'; g.lineWidth = 5;
          g.beginPath(); g.moveTo(36, 78); g.lineTo(56, 94); g.stroke();
          g.strokeStyle = '#4e2f1d'; g.lineWidth = 6;
          g.beginPath(); g.moveTo(44, 88); g.lineTo(28, 104); g.stroke();
        } else {
          // Kiếm (Xianxia Spirit Sword)
          const bl = g.createLinearGradient(32, 98, 98, 26);
          bl.addColorStop(0, '#9fc4c0'); bl.addColorStop(0.5, '#f5fffc'); bl.addColorStop(1, rarCol);
          g.fillStyle = bl;
          g.beginPath(); g.moveTo(46, 82); g.lineTo(96, 26); g.lineTo(100, 30); g.lineTo(52, 88); g.closePath(); g.fill();
          g.strokeStyle = '#e5be6a'; g.lineWidth = 5; g.lineCap = 'round';
          g.beginPath(); g.moveTo(38, 72); g.lineTo(60, 94); g.stroke();
          g.strokeStyle = '#3b2416'; g.lineWidth = 6;
          g.beginPath(); g.moveTo(46, 86); g.lineTo(30, 102); g.stroke();
          g.fillStyle = rarCol; g.beginPath(); g.arc(28, 104, 4.5, 0, TAU); g.fill();
        }
      } else if (it.s === 'a') {
        // Layered Xianxia Daoist Robe / Lamellar Armor
        const robeCol = idx === 1 ? '#7d6649' : idx === 2 ? '#c5d7e0' : '#2d6658';
        const robeShade = idx === 1 ? '#453828' : idx === 2 ? '#597f99' : '#183a32';
        const rg = g.createLinearGradient(34, 24, 94, 106);
        rg.addColorStop(0, robeCol); rg.addColorStop(1, robeShade);
        g.fillStyle = rg;
        g.beginPath();
        g.moveTo(46, 26); g.lineTo(82, 26); g.lineTo(100, 50); g.lineTo(88, 60);
        g.lineTo(84, 52); g.lineTo(92, 102); g.lineTo(36, 102); g.lineTo(44, 52);
        g.lineTo(40, 60); g.lineTo(28, 50); g.closePath();
        g.fill();
        g.strokeStyle = '#e5be6a'; g.lineWidth = 2.4; g.stroke();
        // Crossed collar & waist sash
        g.strokeStyle = '#f4e6c6'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(50, 26); g.lineTo(68, 56); g.moveTo(78, 26); g.lineTo(58, 58); g.stroke();
        g.fillStyle = rarCol; g.fillRect(42, 64, 44, 9);
      } else {
        if (idx === 0) {
          // Ngọc Bội (Jade Pendant with tassel)
          g.strokeStyle = '#e5be6a'; g.lineWidth = 2.5;
          g.beginPath(); g.moveTo(64, 18); g.lineTo(64, 34); g.stroke();
          const jg = g.createRadialGradient(58, 54, 4, 64, 62, 28);
          jg.addColorStop(0, '#c8ffea'); jg.addColorStop(0.55, '#4aa888'); jg.addColorStop(1, '#1d4d3e');
          g.fillStyle = jg; g.strokeStyle = '#f2d99b'; g.lineWidth = 2.5;
          g.beginPath(); g.ellipse(64, 62, 22, 27, 0, 0, TAU); g.fill(); g.stroke();
          g.fillStyle = '#0e1614'; g.beginPath(); g.arc(64, 62, 6, 0, TAU); g.fill();
          g.strokeStyle = '#d95a42'; g.lineWidth = 3;
          g.beginPath(); g.moveTo(64, 89); g.lineTo(59, 108); g.moveTo(64, 89); g.lineTo(69, 108); g.stroke();
        } else if (idx === 1) {
          // Chuông Đồng (Antique Dao Bell)
          const bg2 = g.createLinearGradient(40, 32, 88, 96);
          bg2.addColorStop(0, '#f5d98c'); bg2.addColorStop(0.55, '#b88535'); bg2.addColorStop(1, '#5e4016');
          g.fillStyle = bg2; g.strokeStyle = '#fff0be'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(46, 36); g.quadraticCurveTo(64, 22, 82, 36); g.lineTo(94, 90); g.lineTo(34, 90); g.closePath(); g.fill(); g.stroke();
          g.fillStyle = '#ffe59c'; g.beginPath(); g.arc(64, 96, 6, 0, TAU); g.fill();
        } else {
          // Phù Triện (Cinnabar Spirit Talisman)
          g.fillStyle = '#f2e2b8'; g.strokeStyle = '#b88c42'; g.lineWidth = 2.5;
          g.beginPath(); g.roundRect(42, 20, 44, 88, 6); g.fill(); g.stroke();
          g.strokeStyle = '#c43a27'; g.lineWidth = 3; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(54, 36); g.lineTo(74, 36); g.moveTo(64, 30); g.lineTo(64, 86);
          g.moveTo(52, 54); g.quadraticCurveTo(64, 46, 76, 54);
          g.moveTo(54, 72); g.quadraticCurveTo(64, 82, 74, 72);
          g.stroke();
        }
      }
      g.restore();

      // Rarity star pips along bottom-right
      const stars = Math.min(5, (it.r || 0) + 1);
      for (let i = 0; i < stars; i++) {
        g.fillStyle = rarCol;
        g.beginPath();
        g.arc(106 - i * 10, 111, 3, 0, TAU);
        g.fill();
      }

      V21_ICONS[key] = cv.toDataURL();
      return V21_ICONS[key];
    };
  }

  /* --------------------------------------------------------------------------
   * 9. Upgrade Post-Battle Đạo Ấn Boon Modal Cards (Clickable Integrated Cards!)
   * ------------------------------------------------------------------------*/
  function upgradeBoonModalCards() {
    if (typeof openPanel !== 'function') return;
    const baseOpen = openPanel;
    openPanel = function (title, nodes, buttons) {
      const out = baseOpen.apply(this, arguments);
      try {
        const pbody = document.getElementById('pbody');
        const pbtns = document.getElementById('pbtns');
        if (!pbody || !pbtns) return out;
        const cards = [...pbody.querySelectorAll('.boon-card')];
        const actionBtns = [...pbtns.querySelectorAll('button')];
        if (cards.length >= 2 && actionBtns.length >= cards.length) {
          const grid = document.createElement('div');
          grid.className = 'v21-boon-grid';
          cards.forEach((card, idx) => {
            const btn = actionBtns[idx];
            if (!btn) return;
            const opt = document.createElement('button');
            opt.type = 'button';
            opt.className = 'v21-boon-option';
            const titleTxt = card.querySelector('b')?.textContent || btn.textContent;
            const descTxt = card.querySelector('.sm')?.textContent || '';
            const ctaTxt = /Nâng bậc/i.test(btn.textContent) ? '✦ Nâng bậc' : '✦ Lĩnh ngộ';
            opt.innerHTML = `<b></b><p></p><span class="v21-boon-cta"></span>`;
            opt.querySelector('b').textContent = titleTxt;
            opt.querySelector('p').textContent = descTxt;
            opt.querySelector('.v21-boon-cta').textContent = ctaTxt;
            opt.onclick = () => btn.click();
            grid.appendChild(opt);
            card.remove();
            btn.style.display = 'none';
          });
          pbody.appendChild(grid);
        }
      } catch (_) {}
      return out;
    };
  }

  function injectBattleBossSprites() {
    try {
      if (typeof C === 'undefined' || !C || !Array.isArray(C.foes)) return;
      const host = document.getElementById('foes');
      if (!host) return;
      const terrain = (typeof S !== 'undefined' && S && typeof zoneAt === 'function')
        ? (zoneAt(S.floor || 1)?.terrain || 'forest') : 'forest';
      const resolveBoss = window.HHL_STORY_REGISTRY && typeof window.HHL_STORY_REGISTRY.resolveBossSprite === 'function'
        ? window.HHL_STORY_REGISTRY.resolveBossSprite : null;
      if (!resolveBoss) return;
      C.foes.forEach((f, idx) => {
        if (!f || !f.boss) return;
        const card = host.children[idx];
        const rig = card && card.querySelector('.rig');
        if (!card || !rig) return;
        const src = resolveBoss(f.n, terrain);
        let img = rig.querySelector('img.v23-boss-sprite');
        if (!img) {
          img = document.createElement('img');
          img.className = 'v23-boss-sprite';
          img.loading = 'lazy';
          img.decoding = 'async';
          img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;border-radius:10px;filter:drop-shadow(0 8px 18px rgba(0,0,0,.78));pointer-events:none;z-index:4';
          img.onerror = () => { img.remove(); };
          rig.style.position = 'relative';
          rig.appendChild(img);
        }
        if (img.dataset.src !== src) {
          img.dataset.src = src;
          img.src = src;
          img.alt = f.n || 'Thủ Lĩnh';
        }
      });
    } catch (_) {}
  }

  /* --------------------------------------------------------------------------
   * 10. Sync Biome Banner, Boss Sprites & Exploration Avatars on Every paint()
   * ------------------------------------------------------------------------*/
  function syncWorldlineAndIcons() {
    try {
      if (typeof S !== 'undefined' && S && typeof zoneAt === 'function') {
        const z = zoneAt(S.floor || 1);
        const bg = BIOME_BACKDROPS[z?.terrain || 'forest'] || BIOME_BACKDROPS.forest;
        const wl = document.getElementById('worldline');
        if (wl) wl.style.setProperty('--v21-zone-bg', `url("${new URL(bg, document.baseURI).href}")`);
      }
      injectExplorationPartyAvatars();
      injectBattleBossSprites();
      dockMapStageAndMinimap();
      decorateUIButtons();
    } catch (_) {}
  }

  function boot() {
    preloadCoreArt();
    initStartParticles();
    upgradeCharacterSelection();
    initBattleBiomeStage();
    installDialoguePortraitObserver();
    upgradeTurnOrderAndInventoryPortraits();
    dockMapStageAndMinimap();
    upgradeMapTerrainAndGlyphs();
    upgradeEquipmentIcons();
    upgradeBoonModalCards();
    decorateUIButtons();

    if (typeof paint === 'function') {
      const basePaint = paint;
      paint = function () {
        const out = basePaint.apply(this, arguments);
        syncWorldlineAndIcons();
        return out;
      };
    }

    // Also refresh SVG icons if setSoundMuted updates #snd text
    if (typeof setSoundMuted === 'function') {
      const baseMute = setSoundMuted;
      setSoundMuted = function () {
        const out = baseMute.apply(this, arguments);
        setTimeout(() => applyIcon(document.getElementById('snd'), 'sound'), 0);
        return out;
      };
    }

    // Observe dynamic buttons added by V15/V16 or V20
    const sideEl = document.querySelector('.side');
    if (sideEl) {
      new MutationObserver(() => decorateUIButtons()).observe(sideEl, { childList: true });
    }
    const barEl = document.getElementById('v12-session-tools');
    if (barEl) {
      new MutationObserver(() => decorateUIButtons()).observe(barEl, { childList: true });
    }

    syncWorldlineAndIcons();
    window.HHLPresentationV21 = {
      version: '21.0',
      portraitForSpeaker,
      portraitForHero,
      biomes: BIOME_BACKDROPS,
      sync: syncWorldlineAndIcons
    };
    console.info('Hồng Hoang Lộ V21 Presentation (Hắc Sơn Mặc Ngọc) đã nạp.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
