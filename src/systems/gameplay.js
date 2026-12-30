/* ============================================================================
 * Hồng Hoang Lộ · Bản cập nhật V20 — "Tu Tiên Chiến Kỹ & Khí Vận"
 * Module độc lập (không làm phình index.html), giữ nguyên 100% luật story.md:
 *   1. Nhạc nền Cổ Phong động (Procedural Web Audio Guqin/Flute theo 7 vùng + trận/Boss)
 *   2. Tự đánh thông minh (Smart AI Auto-Battle) & Phím tắt chiến đấu (1–6, A, B)
 *   3. La bàn Đạo Lộ BFS (chỉ hướng + số bước tới N/G/W/P/S/名/Boss/D, tôn trọng Tịch Danh)
 *   4. Dự báo Khắc chế & Phản ứng Tứ Tượng trực tiếp trên thẻ quái + bảng tra cứu nhanh
 *   5. Túi đồ thông minh: Tự mặc tối ưu, Phân giải nhanh Phàm/Linh, huy hiệu so sánh ▲/▼
 *   6. Toast nổi Thành Tựu & Thống kê Chiến công trận Boss / Tinh Anh
 * ========================================================================== */
(() => {
  'use strict';

  const BGM_KEY = 'hong-hoang-lo-v20-bgm';
  const AUTO_KEY = 'hong-hoang-lo-v20-auto';
  const COMPASS_MODES = ['auto', 'story', 'social', 'portal', 'utility'];
  const COMPASS_LABELS = {
    auto: 'Tự động',
    story: 'Cốt truyện · NV',
    social: 'Kết giao · V16',
    portal: 'Lối xoáy · Boss',
    utility: 'Tiệm · Suối · Rương'
  };
  const REACT_DESC = {
    'Hỏa|Mộc': 'Thiêu Đốt 3 lượt (rút máu liên tục)',
    'Hỏa|Thủy': 'Nổ Hơi Nước gây 10% Máu tối đa lên toàn địch',
    'Hỏa|Thổ': 'Nham Hóa làm Lộ sơ hở (+25% sát thương nhận)',
    'Mộc|Thủy': 'Sinh Cơ hồi phục sinh lực cho toàn đội',
    'Mộc|Thổ': 'Trói Buộc làm Suy yếu (giảm công kẻ địch)',
    'Thủy|Thổ': 'Đông Cứng làm Choáng (mất lượt kế tiếp)'
  };
  const MARKER_META = {
    Q: { badge: 'N', label: 'Nhiệm vụ cá nhân', group: 'story' },
    E: { badge: 'S', label: 'Chính truyện / Dị tượng', group: 'story' },
    R: { badge: 'G', label: 'Gặp gỡ đồng hành', group: 'social' },
    U: { badge: 'W', label: 'Chứng kiến đồng hành', group: 'social' },
    V: { badge: 'P', label: 'Thử thách đồng hành', group: 'social' },
    Y: { badge: '名', label: 'Dấu tích V16', group: 'social' },
    D: { badge: 'D', label: 'Lối xoáy lên tầng', group: 'portal' },
    F: { badge: '🔥', label: 'Linh Tuyền hồi phục', group: 'utility' },
    S: { badge: '🏮', label: 'Tiệm Linh Bảo', group: 'utility' },
    C: { badge: '📦', label: 'Rương kho báu', group: 'utility' }
  };

  /* --------------------------------------------------------------------------
   * 0. Styles
   * ------------------------------------------------------------------------*/
  function injectStyles() {
    if (document.getElementById('hhl-v20-style')) return;
    const style = document.createElement('style');
    style.id = 'hhl-v20-style';
    style.textContent = `
/* V20 Compass Bar */
#v20-compass{
  order:2;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
  padding:5px 10px;border-radius:8px;border:1px solid #6b532f;
  background:linear-gradient(90deg,rgba(32,24,14,.94),rgba(19,25,22,.92));
  color:#f2dfba;font:600 11px/1.35 system-ui;cursor:pointer;user-select:none;
  transition:border-color .18s,background .18s;
}
#v20-compass:hover{border-color:#d6ad60;background:linear-gradient(90deg,rgba(45,33,19,.96),rgba(23,35,29,.95))}
#v20-compass[hidden]{display:none!important}
body:has(#battle:not([hidden])) #v20-compass{display:none!important}
.v20-compass-main{display:flex;align-items:center;gap:7px;min-width:0;flex:1}
.v20-compass-arrow{
  display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;flex:none;
  background:radial-gradient(circle,#4e3a1c,#24190d);border:1px solid #cfa355;
  color:#ffe6a3;font-size:13px;font-weight:800;box-shadow:0 0 8px rgba(214,173,96,.35);
}
.v20-compass-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.v20-compass-mode{
  font-size:10px;color:#d8be8a;background:rgba(0,0,0,.32);border:1px solid #6c5531;
  border-radius:99px;padding:2px 8px;white-space:nowrap;flex:none;
}
/* V20 Battle Controls (Auto-Battle, Element Chart, Hotkeys) */
#v20-auto-btn,#v20-elem-btn{
  border:1px solid #6b5431;border-radius:7px;padding:4px 9px;min-height:28px;
  background:linear-gradient(180deg,#2c2216,#1b140d);color:#f3dfb9;
  font:700 11px/1.2 system-ui;cursor:pointer;transition:.16s;
}
#v20-auto-btn:hover,#v20-elem-btn:hover{border-color:#dfb868;color:#fff3d1}
#v20-auto-btn.on{
  border-color:#6de0a8;background:linear-gradient(180deg,#1b4d38,#0f2a1f);
  color:#c8ffe3;box-shadow:0 0 12px rgba(92,224,158,.38);
}
#v20-bgm-btn{font-size:13px;padding:6px 10px;min-height:34px}
.acts button{position:relative}
.v20-keycap{
  position:absolute;top:4px;right:6px;padding:1px 5px;border-radius:4px;
  background:rgba(12,10,8,.72);border:1px solid rgba(214,173,96,.45);
  color:#e8cd96;font:700 9px/1.2 monospace;pointer-events:none;
}
@media(max-width:759px){.v20-keycap{display:none}}
/* V20 Elemental Preview Badges on Enemy Cards */
.v20-el-row{
  display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin-top:2px;
  max-width:100%;pointer-events:none;z-index:4;
}
.v20-el-chip{
  font:800 8px/1.15 system-ui;padding:1px 5px;border-radius:99px;letter-spacing:.03em;
  border:1px solid rgba(255,255,255,.22);background:rgba(15,12,10,.82);color:#f4e6cb;
  white-space:nowrap;text-shadow:none;
}
.v20-el-chip.weak{
  background:linear-gradient(180deg,#3d300d,#241a07);border-color:#ffd76a;
  color:#fff2b3;box-shadow:0 0 8px rgba(255,215,106,.45);
}
.v20-el-chip.resist{
  background:rgba(48,24,24,.78);border-color:#9e6262;color:#dfb0b0;
}
.v20-el-chip.react{
  background:linear-gradient(180deg,#1d3d4a,#10222b);border-color:#7be3ff;
  color:#d9f8ff;box-shadow:0 0 8px rgba(123,227,255,.45);
}
/* V20 Inventory Upgrade Badges & Quick Actions */
.v20-itile-diff{
  display:inline-block;margin-top:2px;padding:1px 5px;border-radius:4px;
  font:700 9px/1.2 system-ui;letter-spacing:.02em;
}
.v20-itile-diff.up{background:rgba(38,94,61,.55);border:1px solid #63cc8e;color:#c7ffe0}
.v20-itile-diff.down{background:rgba(98,37,32,.45);border:1px solid #b5655b;color:#f4beb6}
.v20-itile-diff.set{background:rgba(104,76,24,.55);border:1px solid #e0b458;color:#ffebc0}
.v20-elem-grid{display:grid;gap:7px;margin:8px 0}
.v20-elem-card{
  background:linear-gradient(135deg,#1d1915,#121418);border:1px solid #625036;
  border-radius:8px;padding:8px 10px;
}
/* V20 Achievement & Battle Toast */
#v20-toast-host{
  position:fixed;top:60px;right:14px;z-index:10090;display:flex;flex-direction:column;gap:8px;
  max-width:min(340px,calc(100vw - 28px));pointer-events:none;
}
.v20-toast{
  pointer-events:none;padding:10px 13px;border-radius:10px;
  border:1px solid #e0b861;background:linear-gradient(135deg,rgba(36,27,15,.97),rgba(19,24,20,.96));
  box-shadow:0 10px 28px rgba(0,0,0,.62),0 0 18px rgba(224,184,97,.26);
  color:#f7e7c4;font:600 12px/1.4 system-ui;
  animation:v20ToastIn .32s cubic-bezier(.2,.9,.3,1) both;
}
.v20-toast small{display:block;font-size:10px;letter-spacing:.08em;color:#e5bd66;text-transform:uppercase;margin-bottom:2px}
.v20-toast b{display:block;font-size:13px;color:#fff4d4}
.v20-toast p{margin:3px 0 0;font-size:11px;color:#d6c7a8;font-weight:400}
.v20-toast.out{opacity:0;transform:translateX(20px);transition:.35s ease}
@keyframes v20ToastIn{from{opacity:0;transform:translateX(24px) scale(.96)}to{opacity:1;transform:none}}
`;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 1. Toast Notification System
   * ------------------------------------------------------------------------*/
  function ensureToastHost() {
    let host = document.getElementById('v20-toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'v20-toast-host';
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    return host;
  }

  function showToast(kicker, title, detail, duration = 4400) {
    const host = ensureToastHost();
    const el = document.createElement('div');
    el.className = 'v20-toast';
    el.innerHTML = `<small></small><b></b><p></p>`;
    el.children[0].textContent = kicker;
    el.children[1].textContent = title;
    el.children[2].textContent = detail || '';
    if (!detail) el.children[2].remove();
    el.onclick = () => el.remove();
    host.appendChild(el);
    while (host.children.length > 3) host.firstElementChild.remove();
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 360);
    }, duration);
  }

  /* --------------------------------------------------------------------------
   * 2. Procedural Xianxia Guqin / Flute Web Audio BGM
   * ------------------------------------------------------------------------*/
  const BGM = (() => {
    let enabled = true;
    try {
      const saved = localStorage.getItem(BGM_KEY);
      if (saved === 'off') enabled = false;
    } catch (e) {}

    // Pentatonic frequency palettes (Hz) for Menu, 7 Regions, Battle, Boss
    const THEMES = {
      menu:   { tempo: 720,  drone: 146.83, notes: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25], mood: 'serene' },
      ch0:    { tempo: 660,  drone: 196.00, notes: [392.00, 440.00, 493.88, 587.33, 659.25, 783.99], mood: 'forest' },
      ch1:    { tempo: 760,  drone: 164.81, notes: [329.63, 392.00, 440.00, 493.88, 587.33, 659.25], mood: 'ice' },
      ch2:    { tempo: 590,  drone: 110.00, notes: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00], mood: 'flame' },
      ch3:    { tempo: 820,  drone: 146.83, notes: [293.66, 349.23, 392.00, 440.00, 523.25, 587.33], mood: 'ruin' },
      ch4:    { tempo: 700,  drone: 130.81, notes: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25], mood: 'sea' },
      ch5:    { tempo: 610,  drone: 185.00, notes: [369.99, 415.30, 493.88, 554.37, 659.25, 739.99], mood: 'sky' },
      ch6:    { tempo: 840,  drone: 123.47, notes: [246.94, 293.66, 329.63, 369.99, 440.00, 493.88], mood: 'abyss' },
      battle: { tempo: 340,  drone: 146.83, notes: [293.66, 349.23, 392.00, 440.00, 523.25, 587.33, 659.25], mood: 'battle' },
      boss:   { tempo: 265,  drone: 110.00, notes: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25], mood: 'boss' }
    };

    let ctx = null;
    let master = null;
    let filter = null;
    let timer = null;
    let step = 0;
    let unlocked = false;
    let currentKey = 'menu';

    function resolveThemeKey() {
      if (!document.body.classList.contains('game-started') || typeof S === 'undefined' || !S) return 'menu';
      if (typeof C !== 'undefined' && C && !C.over) {
        return C.foes && C.foes.some(f => f.boss && f.hp > 0) ? 'boss' : 'battle';
      }
      const ch = Math.max(0, Math.min(6, Number(S.v9?.chapter ?? ((S.week || 1) - 1)) || 0));
      return 'ch' + ch;
    }

    function ensureAudio() {
      if (ctx) return ctx;
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        ctx = (typeof AC !== 'undefined' && AC) ? AC : new AudioCtor();
        master = ctx.createGain();
        filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1850;
        filter.Q.value = 0.7;
        master.gain.value = 0.0001;
        filter.connect(master);
        master.connect(ctx.destination);
      } catch (e) {
        ctx = null;
      }
      return ctx;
    }

    function isAudible() {
      return enabled && unlocked && !document.hidden && !(typeof MUTE !== 'undefined' && MUTE);
    }

    function playPluck(freq, dur, vol, wave = 'triangle', delay = 0) {
      if (!ctx || !filter) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.996, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }

    function playFlute(freq, dur, vol) {
      if (!ctx || !filter) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 0.985, t);
      osc.frequency.linearRampToValueAtTime(freq, t + 0.14);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + dur * 0.28);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    }

    function playDrum(freq, dur, vol) {
      if (!ctx || !filter) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(36, freq * 0.42), t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }

    function tick() {
      if (window.__HHL_AUDIO_V21) return;
      const nextKey = resolveThemeKey();
      if (nextKey !== currentKey) {
        currentKey = nextKey;
        step = 0;
      }
      const theme = THEMES[currentKey] || THEMES.menu;
      if (isAudible() && ensureAudio()) {
        const bgmVol = (window.HHL_AUDIO && typeof window.HHL_AUDIO.getBgmVolume === 'function') ? window.HHL_AUDIO.getBgmVolume() : 0.72;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        if (master) master.gain.setTargetAtTime(Math.max(0.0001, 0.14 * bgmVol), ctx.currentTime, 0.2);
        if (bgmVol <= 0.01) { timer = setTimeout(tick, Math.round(60000 / theme.bpm / 2)); return; }
        const notes = theme.notes;
        const bar = step % 8;
        const phrase = Math.floor(step / 8) % 4;
        if (theme.mood === 'battle' || theme.mood === 'boss') {
          if (bar % 2 === 0) playDrum(theme.mood === 'boss' ? 92 : 108, 0.22, theme.mood === 'boss' ? 0.34 : 0.24);
          if (bar === 3 || bar === 7) playDrum(155, 0.11, 0.14);
          const idx = (bar * 2 + phrase) % notes.length;
          playPluck(notes[idx], 0.42, 0.16, 'triangle');
          if (bar === 0 || bar === 4) playPluck(theme.drone, 0.72, 0.14, 'sine');
          if (theme.mood === 'boss' && (bar === 2 || bar === 6)) {
            playFlute(notes[notes.length - 1], 0.55, 0.11);
          }
        } else {
          // Serene guqin + occasional bamboo flute phrase
          if (bar === 0) playPluck(theme.drone, 1.85, 0.16, 'sine');
          if (bar !== 3 && bar !== 7) {
            const pattern = [0, 2, 4, 2, 5, 4, 3, 1];
            const idx = (pattern[bar] + phrase) % notes.length;
            playPluck(notes[idx], 1.15, 0.15, 'triangle');
            if (bar === 4) playPluck(notes[(idx + 2) % notes.length], 0.9, 0.09, 'sine', 0.16);
          }
          if (bar === 2 && phrase % 2 === 1) {
            playFlute(notes[Math.min(notes.length - 1, 3 + (phrase % 3))], 1.35, 0.09);
          }
        }
        step++;
      } else if (ctx && master) {
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
      }
      timer = setTimeout(tick, theme.tempo);
    }

    function syncButtons() {
      if (window.HHLAudioV21 && typeof window.HHLAudioV21.syncButtons === 'function') {
        window.HHLAudioV21.syncButtons();
        return;
      }
      const mutedAll = typeof MUTE !== 'undefined' && MUTE;
      const on = enabled && !mutedAll;
      const topBtn = document.getElementById('v20-bgm-btn');
      if (topBtn) {
        topBtn.textContent = on ? '🎵 Nhạc: Bật' : '🎵 Nhạc: Tắt';
        topBtn.title = mutedAll ? 'Đang tắt toàn bộ âm thanh' : 'Bật/tắt nhạc nền cổ phong';
      }
      const setBtn = document.getElementById('v20-settings-bgm');
      if (setBtn) setBtn.textContent = enabled ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt';
    }

    function unlockAndStart() {
      if (window.__HHL_AUDIO_V21) return;
      unlocked = true;
      ensureAudio();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (!timer) tick();
      syncButtons();
    }

    function setEnabled(val) {
      enabled = !!val;
      try { localStorage.setItem(BGM_KEY, enabled ? 'on' : 'off'); } catch (e) {}
      if (enabled && !unlocked) unlockAndStart();
      if (!enabled && ctx && master) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
      syncButtons();
    }

    function toggle() {
      if (typeof MUTE !== 'undefined' && MUTE && !enabled) {
        if (typeof setSoundMuted === 'function') setSoundMuted(false);
      }
      setEnabled(!enabled);
    }

    function install() {
      const unlockEvents = ['pointerdown', 'keydown'];
      const onceUnlock = () => {
        unlockAndStart();
        unlockEvents.forEach(ev => window.removeEventListener(ev, onceUnlock, true));
      };
      unlockEvents.forEach(ev => window.addEventListener(ev, onceUnlock, true));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && ctx && master) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.1);
      });

      // Add BGM toggle to session bar
      const bar = document.getElementById('v12-session-tools');
      if (bar && !document.getElementById('v20-bgm-btn')) {
        const b = document.createElement('button');
        b.id = 'v20-bgm-btn';
        b.type = 'button';
        b.onclick = toggle;
        bar.prepend(b);
      }

      // Add BGM toggle row to Start Screen Settings
      const settingsBack = document.getElementById('settings-back');
      if (settingsBack && !document.getElementById('v20-settings-bgm')) {
        const row = document.createElement('div');
        row.className = 'settings-row';
        row.innerHTML = '<div><b>Nhạc nền cổ phong</b><small>Đàn tranh & sáo trúc đổi theo 7 bí cảnh và chiến trận</small></div>';
        const btn = document.createElement('button');
        btn.id = 'v20-settings-bgm';
        btn.className = 'settings-toggle';
        btn.type = 'button';
        btn.onclick = toggle;
        row.appendChild(btn);
        settingsBack.before(row);
      }

      // Hook setSoundMuted so BGM button reflects global mute
      if (typeof setSoundMuted === 'function') {
        const baseMute = setSoundMuted;
        setSoundMuted = function (value) {
          const out = baseMute.apply(this, arguments);
          syncButtons();
          if (value && ctx && master) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.1);
          return out;
        };
      }
      syncButtons();
    }

    return { install, toggle, setEnabled, isEnabled: () => enabled, syncButtons, theme: () => currentKey };
  })();

  /* --------------------------------------------------------------------------
   * 3. Objective Compass (La Bàn Đạo Lộ) with Real BFS Pathfinding
   * ------------------------------------------------------------------------*/
  const Compass = (() => {
    let modeIndex = 0;
    let el = null;

    function dirInfo(from, to) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      if (dx === 0 && dy === 0) return { arrow: '◎', text: 'Ngay tại đây' };
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      if (angle >= -22.5 && angle < 22.5) return { arrow: '→', text: 'Đông' };
      if (angle >= 22.5 && angle < 67.5) return { arrow: '↘', text: 'Đông Nam' };
      if (angle >= 67.5 && angle < 112.5) return { arrow: '↓', text: 'Nam' };
      if (angle >= 112.5 && angle < 157.5) return { arrow: '↙', text: 'Tây Nam' };
      if (angle >= 157.5 || angle < -157.5) return { arrow: '←', text: 'Tây' };
      if (angle >= -157.5 && angle < -112.5) return { arrow: '↖', text: 'Tây Bắc' };
      if (angle >= -112.5 && angle < -67.5) return { arrow: '↑', text: 'Bắc' };
      return { arrow: '↗', text: 'Đông Bắc' };
    }

    function firstStepDir(distGrid, target) {
      if (!S?.g || !distGrid) return dirInfo(S.p, target);
      // Trace backwards from target to a neighbor of S.p so compass points along real walkable corridor
      let cx = target.x, cy = target.y;
      let curD = distGrid[cy]?.[cx];
      if (!Number.isInteger(curD) || curD <= 0) return dirInfo(S.p, target);
      let guard = 0;
      while (curD > 1 && guard++ < 180) {
        let best = null;
        for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
          const nx = cx + dx, ny = cy + dy;
          const nd = distGrid[ny]?.[nx];
          if (Number.isInteger(nd) && nd >= 0 && nd < curD) {
            curD = nd;
            best = { x: nx, y: ny };
            break;
          }
        }
        if (!best) break;
        cx = best.x;
        cy = best.y;
      }
      return dirInfo(S.p, { x: cx, y: cy });
    }

    function collectTargets() {
      if (!S?.marks || !S?.g || !S?.p) return [];
      const distGrid = typeof v11Distances === 'function' ? v11Distances(S.g, S.p.x, S.p.y) : null;
      const targets = [];
      for (let y = 0; y < S.marks.length; y++) {
        const row = S.marks[y];
        if (!row) continue;
        for (let x = 0; x < row.length; x++) {
          const mk = row[x];
          if (!mk || !MARKER_META[mk]) continue;
          const meta = MARKER_META[mk];
          const d = distGrid?.[y]?.[x];
          const steps = (Number.isInteger(d) && d >= 0) ? d : Math.abs(x - S.p.x) + Math.abs(y - S.p.y);
          targets.push({ x, y, mk, badge: meta.badge, label: meta.label, group: meta.group, steps, distGrid });
        }
      }
      // Also include floor Boss if guarding the portal
      const boss = (S.mons || []).find(m => m.boss);
      if (boss) {
        const d = distGrid?.[boss.y]?.[boss.x];
        const steps = (Number.isInteger(d) && d >= 0) ? d : Math.abs(boss.x - S.p.x) + Math.abs(boss.y - S.p.y);
        targets.push({
          x: boss.x, y: boss.y, mk: 'BOSS', badge: '☠', label: 'Thủ lĩnh ' + boss.n,
          group: 'portal', steps, distGrid
        });
      }
      return targets;
    }

    function pickBest(targets, mode) {
      if (!targets.length) return null;
      if (mode !== 'auto') {
        const filtered = targets.filter(t => t.group === mode);
        if (filtered.length) return filtered.sort((a, b) => a.steps - b.steps)[0];
      }
      // Auto priority matches campaign progression: N -> G/W/P -> S -> 名 -> Boss -> D -> utility
      const prio = { Q: 1, R: 2, U: 2, V: 2, E: 3, Y: 4, BOSS: 5, D: 6, F: 7, C: 8, S: 9 };
      return targets.slice().sort((a, b) => (prio[a.mk] || 20) - (prio[b.mk] || 20) || a.steps - b.steps)[0];
    }

    function ensureEl() {
      if (el && el.isConnected) return el;
      el = document.createElement('div');
      el.id = 'v20-compass';
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
      el.title = 'Nhấn để đổi mục tiêu La Bàn Đạo Lộ';
      el.innerHTML = '<div class="v20-compass-main"><span class="v20-compass-arrow">🧭</span><span class="v20-compass-text"></span></div><span class="v20-compass-mode"></span>';
      const cycle = () => {
        modeIndex = (modeIndex + 1) % COMPASS_MODES.length;
        render();
      };
      el.onclick = cycle;
      el.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); }
      };
      const anchor = document.getElementById('v12-story-hud') || document.getElementById('worldline');
      if (anchor) anchor.after(el);
      return el;
    }

    function render() {
      const box = ensureEl();
      const show = !!(S && S.g && !(typeof C !== 'undefined' && C) && document.body.classList.contains('game-started'));
      box.hidden = !show;
      if (!show) return;

      const mode = COMPASS_MODES[modeIndex];
      const targets = collectTargets();
      const target = pickBest(targets, mode);
      const arrowEl = box.querySelector('.v20-compass-arrow');
      const textEl = box.querySelector('.v20-compass-text');
      const modeEl = box.querySelector('.v20-compass-mode');
      modeEl.textContent = '🧭 ' + COMPASS_LABELS[mode] + ' ↻';

      if (!target) {
        arrowEl.textContent = '✦';
        textEl.textContent = 'Tầng này đã sạch mục tiêu · Hãy kiểm tra bản đồ lớn (M).';
        return;
      }

      // Respect story.md Rule 7: Vạn Giới Tịch Danh blurs distant targets (>8 steps) after 5th fragment until Phản Danh
      const v12 = S.v12;
      const erased = !!(v12 && (v12.fragments?.length || 0) >= 5 && !v12.reverse_name_done);
      if (erased && target.steps > 8 && target.mk !== 'D' && target.mk !== 'BOSS') {
        const rough = dirInfo(S.p, target);
        arrowEl.textContent = rough.arrow;
        textEl.textContent = `Vạn Giới Tịch Danh · Dấu [${target.badge}] mờ nhòe hướng ${rough.text} (>8 bước · tiến gần hoặc dùng Truy Danh)`;
        return;
      }

      const nextDir = firstStepDir(target.distGrid, target);
      arrowEl.textContent = nextDir.arrow;
      textEl.textContent = `Mục tiêu [${target.badge}] ${target.label} · đi hướng ${nextDir.text} (${target.steps} bước)`;
    }

    return { render, setMode: i => { modeIndex = i % COMPASS_MODES.length; render(); } };
  })();

  /* --------------------------------------------------------------------------
   * 4. Elemental Weakness & Reaction Preview + Cheat Sheet Panel
   * ------------------------------------------------------------------------*/
  function getReaction(elA, elB) {
    if (!elA || !elB || elA === elB || typeof REACT === 'undefined') return null;
    const key1 = elA + '|' + elB;
    const key2 = elB + '|' + elA;
    if (REACT[key1]) return { key: key1, ...REACT[key1] };
    if (REACT[key2]) return { key: key2, ...REACT[key2] };
    return null;
  }

  function renderBattleElementHints() {
    if (typeof C === 'undefined' || !C || C.over || !C.foes) return;
    const foesEl = document.getElementById('foes');
    if (!foesEl) return;
    const hero = C.cur || (typeof S !== 'undefined' && S?.party?.[0]);
    const hEl = hero?.el;

    C.foes.forEach((f, idx) => {
      const card = foesEl.children[idx];
      if (!card) return;
      let row = card.querySelector('.v20-el-row');
      if (!row) {
        row = document.createElement('div');
        row.className = 'v20-el-row';
        const nm = card.querySelector('.nm');
        if (nm) nm.after(row);
        else card.appendChild(row);
      }
      row.innerHTML = '';
      if (f.hp <= 0) return;

      // Enemy element pill
      if (f.e) {
        const tag = document.createElement('span');
        tag.className = 'v20-el-chip';
        tag.textContent = f.e;
        if (typeof EL !== 'undefined' && EL[f.e]) {
          tag.style.borderColor = EL[f.e];
          tag.style.color = EL[f.e];
        }
        row.appendChild(tag);
      }

      // Weakness / Resistance vs current acting hero
      if (hEl && f.e && typeof BEATS !== 'undefined') {
        if (BEATS[hEl] === f.e) {
          const w = document.createElement('span');
          w.className = 'v20-el-chip weak';
          w.textContent = '⚡ KHẮC +50%';
          row.appendChild(w);
        } else if (BEATS[f.e] === hEl) {
          const r = document.createElement('span');
          r.className = 'v20-el-chip resist';
          r.textContent = '▼ -25%';
          row.appendChild(r);
        }
      }

      // Elemental Reaction preview if foe already holds an aura
      if (hEl && f.aura && f.aura !== hEl) {
        const rx = getReaction(f.aura, hEl);
        if (rx) {
          const b = document.createElement('span');
          b.className = 'v20-el-chip react';
          b.textContent = '✦ NỔ: ' + rx.n;
          row.appendChild(b);
        }
      }
    });
  }

  function openElementalChart() {
    if (typeof openPanel !== 'function' || typeof P_ !== 'function') return;
    const nodes = [
      P_('p', 'Vòng Tương Khắc Tứ Tượng: Hỏa ▶ Mộc ▶ Thổ ▶ Thủy ▶ Hỏa.', 'sm'),
      P_('p', 'Đánh đúng hệ khắc chế gây +50% sát thương và phá 1 tầng Thế (Toughness) của yêu thú; vỡ hết Thế khiến yêu thú bị Choáng mất lượt! Đánh ngược hệ giảm 25% sát thương.', 'sm')
    ];
    const grid = P_('div', undefined, 'v20-elem-grid');
    Object.entries(REACT_DESC).forEach(([pair, desc]) => {
      const [a, b] = pair.split('|');
      const r = (typeof REACT !== 'undefined' && REACT[pair]) ? REACT[pair].n : pair;
      const card = P_('div', undefined, 'v20-elem-card');
      card.innerHTML = `<b>✦ ${a} + ${b} → ${r}</b><div class="sm">${desc}</div>`;
      grid.appendChild(card);
    });
    nodes.push(grid);
    openPanel('BẢNG TƯƠNG KHẮC & PHẢN ỨNG TỨ TƯỢNG', nodes, [{ l: 'Đóng · Quay lại', f: closePanel }]);
  }

  /* --------------------------------------------------------------------------
   * 5. Smart Auto-Battle AI & Combat Hotkeys (1–6, A, B)
   * ------------------------------------------------------------------------*/
  const AutoBattle = (() => {
    let enabled = false;
    try { enabled = localStorage.getItem(AUTO_KEY) === 'on'; } catch (e) {}
    let pendingTimer = null;

    function isLockedByDifficulty() {
      try {
        return !!(window.HHL_CONFIG?.getDifficulty?.(typeof S !== 'undefined' ? S : null)?.lockAutoBattle);
      } catch (_) { return false; }
    }

    function syncButton() {
      const btn = document.getElementById('v20-auto-btn');
      if (!btn) return;
      const locked = isLockedByDifficulty();
      if (locked && enabled) {
        enabled = false;
        if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      }
      btn.disabled = locked;
      btn.classList.toggle('on', !locked && enabled);
      btn.textContent = locked ? '🔒 Tự đánh: Khóa (Vô Gian)' : (enabled ? '🤖 Tự đánh: BẬT (A)' : '🤖 Tự đánh: Tắt (A)');
      btn.title = locked ? 'Chế độ 💀 Vô Gian Luyện Ngục khóa Tự đánh — hãy tính toán thủ công từng lượt!' : 'Bật/Tắt Tự đánh thông minh (Phím A)';
      btn.setAttribute('aria-pressed', (!locked && enabled) ? 'true' : 'false');
    }

    function toggle() {
      if (isLockedByDifficulty()) {
        enabled = false;
        if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
        syncButton();
        if (typeof msg === 'function') msg('🔒 Chế độ 💀 Vô Gian Luyện Ngục khóa Tự đánh — phải tự điều khiển siêu kỹ càng!');
        return;
      }
      enabled = !enabled;
      try { localStorage.setItem(AUTO_KEY, enabled ? 'on' : 'off'); } catch (e) {}
      syncButton();
      if (enabled) schedule();
      else if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
      if (typeof msg === 'function' && typeof C !== 'undefined' && C) {
        msg(enabled ? '🤖 Đã bật Tự đánh thông minh (nhấn A hoặc nút Tự đánh để điều khiển lại).' : 'Đã tắt Tự đánh · Chuyển về điều khiển thủ công.');
      }
    }

    function scoreFoe(f, h) {
      let score = 0;
      if (h?.el && typeof BEATS !== 'undefined') {
        if (BEATS[h.el] === f.e) score += 60;
        else if (BEATS[f.e] === h.el) score -= 22;
      }
      if (h?.el && f.aura && getReaction(f.aura, h.el)) score += 45;
      if (f.intent === 'charge' || f.intent === 'support' || f.intent === 'aoe') score += 35;
      if (f.tough === 1 && h?.el && typeof BEATS !== 'undefined' && BEATS[h.el] === f.e) score += 30;
      score += Math.round((1 - f.hp / Math.max(1, f.max)) * 28);
      if (f.boss) score += 10;
      return score;
    }

    function chooseAction(h) {
      const livingAllies = S.party.filter(x => x.cur > 0);
      const lowestAlly = livingAllies.slice().sort((a, b) => (a.cur / a.max) - (b.cur / b.max))[0];
      const avgHp = livingAllies.reduce((sum, x) => sum + x.cur / Math.max(1, x.max), 0) / Math.max(1, livingAllies.length);

      // 1. Combo when Dao is full and >= 2 allies alive
      if ((C.dao || 0) >= 100 && livingAllies.length >= 2) return 'combo';

      // 2. Ultimate when EN >= 100
      if (h.en >= 100) {
        if (h.r === 'Y Tu') {
          if (livingAllies.length === 1 || (lowestAlly && lowestAlly.cur / lowestAlly.max < 0.62) || avgHp < 0.76) return 'ult';
        } else {
          return 'ult';
        }
      }

      // 3. Skill when SP >= 1
      if ((C.sp || 0) >= 1) {
        if (h.r === 'Y Tu') {
          if (livingAllies.length === 1 || (lowestAlly && lowestAlly.cur / lowestAlly.max < 0.70) || C.sp >= 3) return 'skill';
        } else if (h.r === 'Thể Tu') {
          if (!h.taunt || (livingAllies.length === 1 && C.sp >= 2)) return 'skill';
        } else if (h.r === 'Trận Tu') {
          if (!C.teamBuff || C.teamBuff.turns <= 1 || livingAllies.length === 1 || C.sp >= 3) return 'skill';
        } else {
          return 'skill';
        }
      }

      // 4. Low HP emergency guard if solo and boss charging
      if (livingAllies.length === 1 && h.cur / Math.max(1, h.max) < 0.32 && C.foes.some(f => f.hp > 0 && (f.intent === 'charge' || f.intent === 'aoe'))) {
        return 'guard';
      }
      return 'basic';
    }

    function stepAI() {
      pendingTimer = null;
      if (isLockedByDifficulty()) { syncButton(); return; }
      if (!enabled || typeof C === 'undefined' || !C || C.over) return;
      if (typeof S === 'undefined' || !S || S.open) return;
      if (document.querySelector('dialog[open]') || document.getElementById('hhl-talk-overlay') || document.getElementById('hhl-codex-modal')) return;

      if (C.tres && C.tmode) {
        const aliveFoes = C.foes.filter(f => f.hp > 0);
        if (aliveFoes.length) {
          const best = aliveFoes.slice().sort((a, b) => scoreFoe(b, C.cur) - scoreFoe(a, C.cur))[0];
          if (typeof doTgt === 'function') doTgt(best);
        } else if (typeof cancelTarget === 'function') {
          cancelTarget();
        }
        return;
      }

      if (C.hres && C.htmode) {
        const candidates = S.party.filter(x => x.cur > 0 && x !== C.htcaster);
        if (candidates.length) {
          let pick;
          if (C.htcaster?.r === 'Y Tu') {
            const injured = candidates.slice().sort((a, b) => (a.cur / a.max) - (b.cur / b.max))[0];
            pick = (injured.cur / injured.max < 0.78)
              ? injured
              : candidates.slice().sort((a, b) => b.atk - a.atk)[0];
          } else {
            pick = candidates.slice().sort((a, b) => b.atk - a.atk)[0];
          }
          if (typeof doHeroTgt === 'function') doHeroTgt(pick);
        }
        return;
      }

      if (C.res && C.cur) {
        try {
          if (window.HHL_DAO_V21 && typeof window.HHL_DAO_V21.autoPrepareTurn === 'function') {
            window.HHL_DAO_V21.autoPrepareTurn(C.cur);
          }
        } catch (err) {
          console.warn('[HHL] autoPrepareTurn', err);
        }
        const act = chooseAction(C.cur);
        if (typeof doAct === 'function') doAct(act);
      }
    }

    function schedule() {
      if (isLockedByDifficulty()) { syncButton(); return; }
      if (!enabled || pendingTimer) return;
      if (typeof C === 'undefined' || !C || C.over) return;
      if (!(C.res || C.tres || C.hres)) return;
      const delay = (globalThis.HHL9_SPEED || 2) >= 4 ? 130 : 280;
      pendingTimer = setTimeout(stepAI, delay);
    }

    function installUI() {
      const tools = document.querySelector('#battle .battle-tools');
      if (tools) {
        if (!document.getElementById('v20-auto-btn')) {
          const autoBtn = document.createElement('button');
          autoBtn.id = 'v20-auto-btn';
          autoBtn.type = 'button';
          autoBtn.onclick = toggle;
          tools.appendChild(autoBtn);
        }
        if (!document.getElementById('v20-elem-btn')) {
          const elBtn = document.createElement('button');
          elBtn.id = 'v20-elem-btn';
          elBtn.type = 'button';
          elBtn.textContent = '☯ Hỏa ▶ Mộc ▶ Thổ ▶ Thủy';
          elBtn.title = 'Xem bảng Tương Khắc & 6 Phản Ứng Tứ Tượng (không mất lượt)';
          elBtn.onclick = openElementalChart;
          tools.appendChild(elBtn);
        }
      }
      syncButton();
    }

    function injectKeycaps() {
      ['a0', 'a1', 'a2', 'a3', 'a4', 'a5'].forEach((id, i) => {
        const b = document.getElementById(id);
        if (!b || b.querySelector('.v20-keycap')) return;
        const cap = document.createElement('span');
        cap.className = 'v20-keycap';
        cap.textContent = String(i + 1);
        b.appendChild(cap);
      });
    }

    function installHotkeys() {
      window.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (typeof C === 'undefined' || !C || C.over || !S || S.open) return;
        if (document.querySelector('dialog[open]') || document.getElementById('hhl-talk-overlay') || document.getElementById('hhl-codex-modal')) return;

        const k = e.key.toLowerCase();
        if (k === 'a') { e.preventDefault(); toggle(); return; }
        if (k === 'b') {
          const bb = document.getElementById('battlebag');
          if (bb && !bb.disabled) { e.preventDefault(); bb.click(); }
          return;
        }
        if (C.tmode && C.tres) {
          const aliveFoes = C.foes.filter(f => f.hp > 0);
          if (/^[1-5]$/.test(k)) {
            const target = aliveFoes[Number(k) - 1];
            if (target) { e.preventDefault(); doTgt(target); }
          } else if (k === 'enter' || k === ' ') {
            const best = aliveFoes.slice().sort((a, b) => scoreFoe(b, C.cur) - scoreFoe(a, C.cur))[0];
            if (best) { e.preventDefault(); doTgt(best); }
          }
          return;
        }
        if (C.res && /^[1-6]$/.test(k)) {
          const btn = document.getElementById('a' + (Number(k) - 1));
          if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
        }
      });
    }

    return { installUI, injectKeycaps, installHotkeys, schedule, toggle, syncButton, isEnabled: () => enabled };
  })();

  /* --------------------------------------------------------------------------
   * 6. Smart Inventory: Auto-Equip Optimal Gear, Quick Salvage, Upgrade Diffs
   * ------------------------------------------------------------------------*/
  function scoreHeroStats(h, eq) {
    const st = calcStats(h, eq);
    const prefs = (typeof PREF !== 'undefined' && PREF[h.n]) || ['atk', 'hp', 'def', 'spd'];
    let score = st.atk * 2.1 + st.def * 1.45 + st.hp * 0.24 + st.spd * 2.6;
    if (h.r === 'Kiếm Tu' || h.r === 'Pháp Tu') score += st.atk * 1.6 + st.spd * 1.1;
    else if (h.r === 'Thể Tu') score += st.def * 2.1 + st.hp * 0.42;
    else if (h.r === 'Y Tu' || h.r === 'Trận Tu') score += st.spd * 2.2 + st.hp * 0.28;

    // Account for crit, critDmg, energy, lifesteal, guard, thorns + set 2/3 bonuses
    for (const it of Object.values(eq || {})) {
      if (!it) continue;
      score += it.r * 18;
      for (const sub of ensureSubs(it)) {
        const weight = prefs.includes(sub.k) ? 1.5 : 0.7;
        const val = subLevelValue(sub);
        if (['crit', 'critDmg', 'lifesteal', 'guard', 'thorns'].includes(sub.k)) score += val * 260 * weight;
        else if (sub.k === 'energy') score += val * 4.5 * weight;
      }
    }
    if (typeof GEAR_SET_IDS !== 'undefined' && typeof gearSetCount === 'function') {
      for (const id of GEAR_SET_IDS) {
        const cnt = gearSetCount(eq, id);
        if (cnt >= 2) score += 55;
        if (cnt >= 3) score += 130;
      }
    }
    return score;
  }

  function autoEquipHero(h) {
    if (!h || !S?.inv) return 0;
    let changed = 0;
    for (const slot of ['w', 'a', 'f']) {
      const candidates = S.inv.filter(it => it.s === slot);
      if (!candidates.length) continue;
      let bestItem = h.eq[slot] || null;
      let bestScore = scoreHeroStats(h, h.eq);
      for (const it of candidates) {
        const trial = { ...h.eq, [slot]: it };
        const sc = scoreHeroStats(h, trial);
        if (sc > bestScore + 1) {
          bestScore = sc;
          bestItem = it;
        }
      }
      if (bestItem && bestItem !== h.eq[slot]) {
        equipTo(h, bestItem);
        changed++;
      }
    }
    return changed;
  }

  function autoEquipParty() {
    let total = 0;
    for (const h of (S?.party || [])) total += autoEquipHero(h);
    if (total > 0) {
      msg(`⚡ Đã tự động trang bị ${total} món tối ưu hơn cho đội hình.`);
      if (typeof sfx === 'function') sfx('ui');
    } else {
      msg('⚡ Đội hình hiện tại đã mặc trang bị tối ưu nhất trong túi.');
    }
    invPanel();
  }

  function quickSalvageLowRarity() {
    if (!S?.inv) return;
    const targets = S.inv.filter(it => (it.r || 0) <= 1);
    if (!targets.length) {
      msg('Không còn trang bị Phàm hoặc Linh dư trong túi để phân giải.');
      invPanel();
      return;
    }
    let goldGain = 0;
    let matGain = 0;
    for (const it of targets) {
      goldGain += it.r === 1 ? 24 : 12;
      matGain += it.r === 1 ? 2 : 1;
    }
    if (typeof hhlConfirm === 'function' && !hhlConfirm(`Phân giải ${targets.length} món Phàm/Linh dư thành +${goldGain} linh thạch và +${matGain} vật liệu?`)) {
      return;
    }
    S.inv = S.inv.filter(it => (it.r || 0) > 1);
    S.gold += goldGain;
    S.mats += matGain;
    if (selI && !S.inv.includes(selI) && !S.party.some(h => Object.values(h.eq).includes(selI))) selI = null;
    msg(`♻ Đã phân giải ${targets.length} trang bị Phàm/Linh dư · +${goldGain} linh thạch, +${matGain} vật liệu.`);
    if (typeof sfx === 'function') sfx('win');
    paint();
    invPanel();
  }

  function enhanceInventoryPanel() {
    if (typeof invPanel !== 'function') return;
    const baseInvPanel = invPanel;
    invPanel = function () {
      const out = baseInvPanel.apply(this, arguments);
      try {
        const body = document.getElementById('pbody');
        if (!body || !S?.party?.[selH]) return out;
        const h = S.party[selH];
        const curScore = scoreHeroStats(h, h.eq);

        // Add Quick Actions (Auto-Equip + Quick Salvage) into inventory tools bar
        const tools = body.querySelector('.inv-l .btns');
        if (tools && !tools.dataset.v20Enhanced) {
          tools.dataset.v20Enhanced = '1';
          const autoBtn = BTN('⚡ Tự mặc tối ưu', autoEquipParty);
          const lowCount = (S.inv || []).filter(it => (it.r || 0) <= 1).length;
          const salvBtn = BTN(`♻ Phân giải Phàm/Linh (${lowCount})`, quickSalvageLowRarity, lowCount === 0);
          tools.prepend(autoBtn, salvBtn);
        }

        // Annotate each inventory item tile with quick upgrade ▲ / ▼ / Set badge for selected hero
        const list = S.inv
          .filter(it => filt === 'all' || (filt === 'fit' ? fitOf(h, it).length > 0 : it.s === filt))
          .sort((a, b) => (fitOf(h, b).length - fitOf(h, a).length) || (b.r - a.r));
        const tiles = body.querySelectorAll('.igrid .itile');
        tiles.forEach((tile, i) => {
          const it = list[i];
          if (!it || tile.querySelector('.v20-itile-diff')) return;
          const proposed = { ...h.eq, [it.s]: it };
          const delta = Math.round(scoreHeroStats(h, proposed) - curScore);
          const setId = ensureGearSet(it);
          const curSetCnt = gearSetCount(h.eq, setId);
          const nextSetCnt = gearSetCount(proposed, setId);
          const badge = document.createElement('span');
          if (nextSetCnt >= 2 && nextSetCnt > curSetCnt) {
            badge.className = 'v20-itile-diff set';
            badge.textContent = `✦ Kích Bộ ${nextSetCnt}` + (delta > 0 ? ` · ▲+${delta}` : '');
          } else if (delta > 3) {
            badge.className = 'v20-itile-diff up';
            badge.textContent = `▲ Mạnh hơn (+${delta})`;
          } else if (delta < -3) {
            badge.className = 'v20-itile-diff down';
            badge.textContent = `▼ Yếu hơn (${delta})`;
          } else {
            return;
          }
          tile.appendChild(badge);
        });
      } catch (e) {
        console.warn('[V20] invPanel enhance:', e);
      }
      return out;
    };
  }

  /* --------------------------------------------------------------------------
   * 7. Battle MVP Damage Tracker & Achievement Toasts
   * ------------------------------------------------------------------------*/
  function installStatsAndToasts() {
    // Track per-hero battle damage
    if (typeof startBattle === 'function') {
      const baseStart = startBattle;
      startBattle = function () {
        const out = baseStart.apply(this, arguments);
        if (typeof C !== 'undefined' && C) {
          C._v20Dmg = {};
        }
        return out;
      };
    }

    if (typeof hitFoe === 'function') {
      const baseHit = hitFoe;
      hitFoe = function (f, h) {
        const before = f ? f.hp : 0;
        const out = baseHit.apply(this, arguments);
        try {
          if (typeof C !== 'undefined' && C && h && f) {
            const dealt = Math.max(0, before - f.hp);
            if (dealt > 0) {
              C._v20Dmg = C._v20Dmg || {};
              C._v20Dmg[h.n] = (C._v20Dmg[h.n] || 0) + dealt;
            }
          }
        } catch (e) {}
        return out;
      };
    }

    if (typeof end === 'function') {
      const baseEnd = end;
      end = async function (code) {
        let mvpText = '';
        let notable = false;
        let rounds = 1;
        try {
          if (code === 'win' && typeof C !== 'undefined' && C) {
            notable = !!(C.foes && C.foes.some(f => f.boss || f.elite));
            rounds = C.round || 1;
            const entries = Object.entries(C._v20Dmg || {}).sort((a, b) => b[1] - a[1]);
            if (entries.length) {
              mvpText = entries.map(([n, d]) => `${n}: ${d.toLocaleString('vi-VN')} ST`).join(' · ');
            }
          }
        } catch (e) {}
        const out = await baseEnd.apply(this, arguments);
        if (notable && mvpText && typeof msg === 'function') {
          msg(`🏆 Chiến công (${rounds} vòng): ${mvpText}.`);
          showToast('CHIẾN THẮNG ĐẠI ĐỊCH', `Hạ gục trong ${rounds} vòng`, mvpText, 4800);
        }
        return out;
      };
    }

    // Achievement Toast Hook
    if (typeof v9Ach === 'function') {
      const baseAch = v9Ach;
      v9Ach = function (id) {
        const had = (typeof v9Meta !== 'undefined' && Array.isArray(v9Meta.ach)) ? v9Meta.ach.includes(id) : true;
        const out = baseAch.apply(this, arguments);
        if (!had && typeof V9Core !== 'undefined' && V9Core.achievements?.[id]) {
          const [name, desc] = V9Core.achievements[id];
          showToast('🏆 THÀNH TỰU MỚI', name, desc, 5000);
          if (typeof sfx === 'function') sfx('stairs');
        }
        return out;
      };
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Boot & Paint Integration
   * ------------------------------------------------------------------------*/
  function boot() {
    injectStyles();
    BGM.install();
    AutoBattle.installUI();
    AutoBattle.installHotkeys();
    enhanceInventoryPanel();
    installStatsAndToasts();

    if (typeof paint === 'function') {
      const basePaint = paint;
      paint = function () {
        const out = basePaint.apply(this, arguments);
        try {
          Compass.render();
          renderBattleElementHints();
          AutoBattle.injectKeycaps();
          AutoBattle.syncButton();
          AutoBattle.schedule();
          BGM.syncButtons();
        } catch (e) {
          console.warn('[V20] paint hook:', e);
        }
        return out;
      };
    }

    // Initial sync if game already active
    try {
      Compass.render();
      AutoBattle.injectKeycaps();
    } catch (e) {}

    window.HHLV20 = {
      version: '20.0',
      bgm: BGM,
      compass: Compass,
      autoBattle: AutoBattle,
      openElementalChart,
      showToast
    };
    console.info('Hồng Hoang Lộ V20 (Tu Tiên Chiến Kỹ & Khí Vận) đã nạp.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
