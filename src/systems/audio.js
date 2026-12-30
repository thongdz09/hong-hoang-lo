/* ============================================================================
 * Hồng Hoang Lộ · V21 Studio Acoustic Audio Engine ("Thiên Âm Cổ Vận")
 * Thay thế hoàn toàn tiếng beep/oscillator thô bằng hệ thống âm thanh cổ phong:
 *   1. Stereo Hall Convolution Reverb + Stereo Delay + Master Dynamics Compressor
 *   2. Nhạc cụ mô phỏng vật lý (Karplus-Strong Cổ Cầm / Đàn Tranh, Sáo Trúc hơi thở
 *      có rung vibrato, Chuông Ngọc / Biên Chung FM, Trống Chiến Taiko & Chiêng Đồng,
 *      Đệm Nhị Hồ / Khí Quyển)
 *   3. 10 bản hòa âm ngũ cung riêng biệt (Màn hình chính, 7 Bí cảnh, Giao chiến, Boss)
 *   4. Âm thanh môi trường động theo 7 bí cảnh (gió rừng, băng tuyết, dung nham,
 *      hoang nguyên, huyết hải, lôi trì, hư không)
 *   5. Hiệu ứng chiến đấu & UI nhiều lớp (sfx) + bộ trộn âm lượng độc lập trong Cài đặt
 * ========================================================================== */
(() => {
  'use strict';

  if (window.__HHL_AUDIO_V21) return;
  window.__HHL_AUDIO_V21 = true;

  const PREF_KEY = 'hhl-v21-audio-prefs';
  const BGM_LEGACY_KEY = 'hong-hoang-lo-v20-bgm';

  const DEFAULT_PREFS = {
    bgmOn: true,
    ambOn: true,
    bgmVol: 0.72,
    ambVol: 0.55,
    sfxVol: 0.85
  };

  function loadPrefs() {
    const prefs = { ...DEFAULT_PREFS };
    try {
      const legacy = localStorage.getItem(BGM_LEGACY_KEY);
      if (legacy === 'off') prefs.bgmOn = false;
      const raw = localStorage.getItem(PREF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.bgmOn === 'boolean') prefs.bgmOn = parsed.bgmOn;
        if (typeof parsed.ambOn === 'boolean') prefs.ambOn = parsed.ambOn;
        if (Number.isFinite(parsed.bgmVol)) prefs.bgmVol = clamp(parsed.bgmVol, 0, 1);
        if (Number.isFinite(parsed.ambVol)) prefs.ambVol = clamp(parsed.ambVol, 0, 1);
        if (Number.isFinite(parsed.sfxVol)) prefs.sfxVol = clamp(parsed.sfxVol, 0, 1);
      }
    } catch (_) {}
    return prefs;
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
      localStorage.setItem(BGM_LEGACY_KEY, prefs.bgmOn ? 'on' : 'off');
    } catch (_) {}
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  const prefs = loadPrefs();

  // Audio Graph Nodes
  let ctx = null;
  let masterComp = null;
  let masterGain = null;
  let bgmBus = null;
  let ambBus = null;
  let sfxBus = null;
  let reverbNode = null;
  let reverbSend = null;
  let sfxReverbSend = null;
  let delayL = null;
  let delayR = null;
  let delayFeedback = null;
  let delaySend = null;
  let noiseBuffer = null;
  let pinkBuffer = null;

  // State
  let unlocked = false;
  let seqTimer = null;
  let currentKey = 'menu';
  let stepIndex = 0;
  let lastDialogueTick = 0;

  // Ambient Soundscape state
  let activeAmbKey = '';
  let ambNodes = [];
  let ambSparkTimer = null;

  /* --------------------------------------------------------------------------
   * 1. Audio Graph & Synthetic Stereo Hall Impulse Response
   * ------------------------------------------------------------------------*/
  function buildImpulseResponse(audioCtx, duration = 2.6, decay = 2.4) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * duration);
    const ir = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      // Early temple/mountain hall reflections
      const taps = ch === 0
        ? [[0.017, 0.34], [0.039, 0.24], [0.071, 0.17], [0.113, 0.11]]
        : [[0.023, 0.32], [0.047, 0.22], [0.083, 0.15], [0.127, 0.10]];
      for (const [sec, amp] of taps) {
        const idx = Math.floor(sec * rate);
        if (idx < len) data[idx] += amp;
      }
      // Smooth lush diffuse velvet tail with natural high-frequency damping
      let lp = 0;
      const damp = ch === 0 ? 0.24 : 0.21;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        const white = (Math.random() * 2 - 1) * env * 0.48;
        lp = lp + damp * (white - lp);
        data[i] += lp;
      }
    }
    return ir;
  }

  function buildNoiseBuffers(audioCtx) {
    const rate = audioCtx.sampleRate;
    const len = rate * 3;
    const white = audioCtx.createBuffer(1, len, rate);
    const wData = white.getChannelData(0);
    for (let i = 0; i < len; i++) wData[i] = Math.random() * 2 - 1;

    // Paul Kellet pink noise filter for warm organic breath & wind
    const pink = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const out = pink.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const x = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + x * 0.0555179;
        b1 = 0.99332 * b1 + x * 0.0750759;
        b2 = 0.96900 * b2 + x * 0.1538520;
        b3 = 0.86650 * b3 + x * 0.3104856;
        b4 = 0.55000 * b4 + x * 0.5329522;
        b5 = -0.7616 * b5 - x * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362) * 0.065;
        b6 = x * 0.115926;
      }
    }
    return { white, pink };
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    try {
      ctx = (typeof AC !== 'undefined' && AC && AC.state !== 'closed') ? AC : new AudioCtor();
      if (typeof AC !== 'undefined' && !AC) AC = ctx;

      masterComp = ctx.createDynamicsCompressor();
      masterComp.threshold.value = -14;
      masterComp.knee.value = 18;
      masterComp.ratio.value = 4;
      masterComp.attack.value = 0.008;
      masterComp.release.value = 0.18;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.92;

      bgmBus = ctx.createGain();
      ambBus = ctx.createGain();
      sfxBus = ctx.createGain();

      // Lush temple hall reverb
      reverbNode = ctx.createConvolver();
      reverbNode.buffer = buildImpulseResponse(ctx, 2.5, 2.5);
      const revFilter = ctx.createBiquadFilter();
      revFilter.type = 'lowpass';
      revFilter.frequency.value = 3400;

      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.42;

      sfxReverbSend = ctx.createGain();
      sfxReverbSend.gain.value = 0.24;

      // Subtle ping-pong stereo echo for guqin & jade chimes
      delayL = ctx.createDelay(1.0);
      delayR = ctx.createDelay(1.0);
      delayL.delayTime.value = 0.28;
      delayR.delayTime.value = 0.41;
      delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.22;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2100;
      delaySend = ctx.createGain();
      delaySend.gain.value = 0.18;

      const merger = ctx.createChannelMerger(2);
      delaySend.connect(delayL);
      delayL.connect(delayFilter);
      delayFilter.connect(delayR);
      delayR.connect(delayFeedback);
      delayFeedback.connect(delayL);
      delayL.connect(merger, 0, 0);
      delayR.connect(merger, 0, 1);
      merger.connect(masterComp);

      // Routing
      bgmBus.connect(masterComp);
      bgmBus.connect(reverbSend);
      bgmBus.connect(delaySend);

      ambBus.connect(masterComp);

      sfxBus.connect(masterComp);
      sfxBus.connect(sfxReverbSend);

      reverbSend.connect(reverbNode);
      sfxReverbSend.connect(reverbNode);
      reverbNode.connect(revFilter);
      revFilter.connect(masterComp);

      masterComp.connect(masterGain);
      masterGain.connect(ctx.destination);

      const bufs = buildNoiseBuffers(ctx);
      noiseBuffer = bufs.white;
      pinkBuffer = bufs.pink;

      applyBusGains(true);
    } catch (e) {
      console.warn('[AudioStudio V21] Init failed:', e);
      ctx = null;
    }
    return ctx;
  }

  function isGloballyMuted() {
    return typeof MUTE !== 'undefined' && !!MUTE;
  }

  function isBgmAudible() {
    return unlocked && !document.hidden && !isGloballyMuted() && prefs.bgmOn && prefs.bgmVol > 0.005;
  }

  function isAmbAudible() {
    return unlocked && !document.hidden && !isGloballyMuted() && prefs.ambOn && prefs.ambVol > 0.005;
  }

  function applyBusGains(immediate = false) {
    if (!ctx || !bgmBus || !ambBus || !sfxBus) return;
    const now = ctx.currentTime;
    const tc = immediate ? 0.02 : 0.22;
    const bTarget = isBgmAudible() ? prefs.bgmVol * 0.28 : 0.0001;
    const aTarget = isAmbAudible() ? prefs.ambVol * 0.22 : 0.0001;
    const sTarget = (!isGloballyMuted() && !document.hidden) ? prefs.sfxVol * 0.88 : 0.0001;
    bgmBus.gain.setTargetAtTime(bTarget, now, tc);
    ambBus.gain.setTargetAtTime(aTarget, now, tc * 1.4);
    sfxBus.gain.setTargetAtTime(sTarget, now, 0.03);
  }

  /* --------------------------------------------------------------------------
   * 2. Physical-Modeled & Multi-Harmonic Xianxia Instruments
   * ------------------------------------------------------------------------*/

  // Karplus-Strong plucked Guqin / Guzheng silk-string synthesis
  function playGuzheng(freq, dur = 1.9, vol = 0.28, opts = {}) {
    if (!ctx || !bgmBus) return;
    const delay = opts.delay || 0;
    const pan = opts.pan || 0;
    const bright = opts.bright ?? 0.56;
    const bend = opts.bend || 0; // semitone slide-in
    const dest = opts.dest || bgmBus;
    const t = ctx.currentTime + delay;

    // Synthesize a physical Karplus-Strong plucked string waveform directly into a buffer
    const sr = ctx.sampleRate;
    const len = Math.max(256, Math.floor(sr * Math.min(dur, 3.2)));
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    const startFreq = bend ? freq * Math.pow(2, bend / 12) : freq;
    const period = Math.max(16, Math.round(sr / startFreq));
    const ring = new Float32Array(period);

    // Filtered pluck excitation (soft silk/fingernail attack)
    let prev = 0;
    for (let i = 0; i < period; i++) {
      const r = (Math.random() * 2 - 1);
      prev = prev * (1 - bright * 0.6) + r * (bright * 0.6);
      // Add warm fundamental seed so low guqin strings sing richly
      ring[i] = prev * 0.68 + Math.sin((2 * Math.PI * i) / period) * 0.32;
    }

    const damping = clamp(0.992 + (1 - Math.min(1, freq / 900)) * 0.0058, 0.988, 0.9978);
    let idx = 0;
    for (let i = 0; i < len; i++) {
      const cur = ring[idx];
      const next = ring[(idx + 1) % period];
      // Lowpass averaged feedback loop
      ring[idx] = (cur * 0.52 + next * 0.48) * damping;
      // Soft attack envelope + gentle end fade
      const att = i < 45 ? i / 45 : 1;
      const rel = i > len - 1800 ? Math.max(0, (len - i) / 1800) : 1;
      out[i] = cur * att * rel;
      idx = (idx + 1) % period;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (bend) {
      src.playbackRate.setValueAtTime(1, t);
      src.playbackRate.exponentialRampToValueAtTime(freq / startFreq, t + 0.14);
    }

    // Wooden soundboard resonance EQ
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = Math.min(900, Math.max(220, freq * 1.15));
    body.Q.value = 1.6;
    body.gain.value = 3.5;

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);

    let last = body;
    src.connect(body);
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -0.85, 0.85);
      last.connect(p);
      last = p;
    }
    last.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  // Expressive Bamboo Flute (Sáo Trúc / Tiêu) with breath noise & delayed vibrato
  function playDizi(freq, dur = 1.6, vol = 0.16, opts = {}) {
    if (!ctx || !bgmBus || !pinkBuffer) return;
    const delay = opts.delay || 0;
    const pan = opts.pan ?? 0.18;
    const dest = opts.dest || bgmBus;
    const t = ctx.currentTime + delay;

    // Fundamental + airy 2nd & 3rd harmonics
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const o3 = ctx.createOscillator();
    o1.type = 'sine';
    o2.type = 'triangle';
    o3.type = 'sine';

    // Gentle bamboo scoop-in pitch bend
    o1.frequency.setValueAtTime(freq * 0.968, t);
    o1.frequency.exponentialRampToValueAtTime(freq, t + 0.13);
    o2.frequency.setValueAtTime(freq * 2 * 0.968, t);
    o2.frequency.exponentialRampToValueAtTime(freq * 2, t + 0.13);
    o3.frequency.setValueAtTime(freq * 3, t);

    // Expressive vibrato swells in gently after attack
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.1 + Math.random() * 0.7;
    lfoGain.gain.setValueAtTime(0.01, t);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.011, t + Math.min(0.45, dur * 0.45));
    lfo.connect(lfoGain);
    lfoGain.connect(o1.frequency);
    lfoGain.connect(o2.frequency);

    const g1 = ctx.createGain(); g1.gain.value = 0.76;
    const g2 = ctx.createGain(); g2.gain.value = 0.17;
    const g3 = ctx.createGain(); g3.gain.value = 0.06;

    // Breath air chiff through bandpass tuned to flute frequency
    const breath = ctx.createBufferSource();
    breath.buffer = pinkBuffer;
    breath.loop = true;
    const bFilt = ctx.createBiquadFilter();
    bFilt.type = 'bandpass';
    bFilt.frequency.value = Math.min(3600, freq * 2.1);
    bFilt.Q.value = 4.2;
    const bGain = ctx.createGain();
    bGain.gain.setValueAtTime(0.001, t);
    bGain.gain.linearRampToValueAtTime(0.14, t + 0.06);
    bGain.gain.exponentialRampToValueAtTime(0.045, t + Math.min(0.35, dur * 0.4));
    bGain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(vol, t + Math.min(0.24, dur * 0.25));
    env.gain.setValueAtTime(vol * 0.88, t + dur * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0008, t + dur);

    o1.connect(g1); g1.connect(env);
    o2.connect(g2); g2.connect(env);
    o3.connect(g3); g3.connect(env);
    breath.connect(bFilt); bFilt.connect(bGain); bGain.connect(env);

    let outNode = env;
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -0.8, 0.8);
      env.connect(p);
      outNode = p;
    }
    outNode.connect(dest);

    o1.start(t); o2.start(t); o3.start(t); lfo.start(t); breath.start(t);
    const stopAt = t + dur + 0.08;
    o1.stop(stopAt); o2.stop(stopAt); o3.stop(stopAt); lfo.stop(stopAt); breath.stop(stopAt);
  }

  // Warm Bowed Pad / Atmospheric Drone (Erhu & Mountain Mist Pad)
  function playPadChord(freqs, dur = 3.2, vol = 0.09, opts = {}) {
    if (!ctx || !bgmBus) return;
    const t = ctx.currentTime + (opts.delay || 0);
    const dest = opts.dest || bgmBus;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(opts.cutoff || 920, t);
    filter.Q.value = 0.9;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(vol, t + dur * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0006, t + dur);

    filter.connect(env);
    env.connect(dest);

    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(f * (i % 2 === 0 ? 0.998 : 1.002), t);
      const g = ctx.createGain();
      g.gain.value = 1 / freqs.length;
      o.connect(g);
      g.connect(filter);
      o.start(t);
      o.stop(t + dur + 0.06);
    });
  }

  // Jade Bell / Temple Bianzhong Chime (Inharmonic metallic partials)
  function playJadeChime(freq, dur = 1.6, vol = 0.14, opts = {}) {
    if (!ctx || !bgmBus) return;
    const t = ctx.currentTime + (opts.delay || 0);
    const dest = opts.dest || bgmBus;
    const partials = [
      [1.0, 1.0, dur],
      [2.756, 0.34, dur * 0.62],
      [5.404, 0.14, dur * 0.36]
    ];
    const master = ctx.createGain();
    master.gain.value = vol;
    if (typeof ctx.createStereoPanner === 'function' && opts.pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(opts.pan, -0.85, 0.85);
      master.connect(p);
      p.connect(dest);
    } else {
      master.connect(dest);
    }
    for (const [ratio, amp, pDur] of partials) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq * ratio, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0006, t + pDur);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + pDur + 0.05);
    }
  }

  // Resonant Taiko War Drum (Sub pitch-drop + transient skin slap)
  function playTaiko(freq = 92, vol = 0.36, opts = {}) {
    if (!ctx || !bgmBus || !noiseBuffer) return;
    const t = ctx.currentTime + (opts.delay || 0);
    const dest = opts.dest || bgmBus;
    const dur = opts.dur || 0.38;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.45, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(36, freq * 0.52), t + dur * 0.8);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.05);

    // Drum head slap transient
    const slap = ctx.createBufferSource();
    slap.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = opts.rim ? 1550 : 420;
    f.Q.value = 1.6;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(vol * (opts.rim ? 0.45 : 0.32), t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    slap.connect(f); f.connect(sg); sg.connect(dest);
    slap.start(t); slap.stop(t + 0.08);
  }

  // Deep Bronze Temple Gong (Metallic shimmer swell)
  function playBronzeGong(baseFreq = 110, dur = 2.6, vol = 0.24, opts = {}) {
    if (!ctx || !bgmBus) return;
    const t = ctx.currentTime + (opts.delay || 0);
    const dest = opts.dest || bgmBus;
    const ratios = [1, 1.41, 1.73, 2.24, 2.83, 3.61];
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2400, t);
    lp.frequency.exponentialRampToValueAtTime(520, t + dur);
    lp.connect(dest);

    ratios.forEach((r, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = idx < 2 ? 'sine' : 'triangle';
      o.frequency.setValueAtTime(baseFreq * r, t);
      o.frequency.exponentialRampToValueAtTime(baseFreq * r * 0.992, t + dur);
      const a = (vol / (idx + 1.2)) * 0.85;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(a, t + 0.025 + idx * 0.012);
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur * (1 - idx * 0.08));
      o.connect(g);
      g.connect(lp);
      o.start(t);
      o.stop(t + dur + 0.08);
    });
  }

  /* --------------------------------------------------------------------------
   * 3. 10 Rich Composed Xianxia Pentatonic Themes (Menu, 7 Realms, Battle, Boss)
   * ------------------------------------------------------------------------*/
  const THEMES = {
    menu: {
      stepMs: 620, mood: 'serene', drone: [146.83, 220.00], // D3 + A3
      scale: [293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99],
      melody: [0, -1, 2, 3, 5, -1, 4, 3,  2, -1, 3, 2, 0, -1, -1, 1],
      flute:  [-1, -1, -1, -1, 7, -1, 5, -1, -1, -1, 6, -1, 5, -1, 3, -1],
      bright: 0.50
    },
    ch0: { // Thanh Khâu Cổ Lâm (D Major Pentatonic — luminous jade forest)
      stepMs: 560, mood: 'forest', drone: [146.83, 220.00],
      scale: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99],
      melody: [0, 2, 3, -1, 5, 3, 2, 1,  0, 3, 4, -1, 5, 6, 5, -1],
      flute:  [-1, -1, 5, -1, -1, -1, 3, -1, -1, -1, 7, -1, 6, -1, 5, -1],
      bright: 0.58
    },
    ch1: { // Hàn Uyên Băng Cốc (E Minor Pentatonic — crystalline frozen gorge)
      stepMs: 680, mood: 'ice', drone: [164.81, 246.94],
      scale: [329.63, 392.00, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00],
      melody: [5, -1, 4, 3, -1, 2, 1, -1,  0, -1, 2, 3, 5, -1, 4, -1],
      flute:  [-1, -1, -1, 7, -1, -1, 5, -1, -1, -1, -1, 6, -1, -1, 4, -1],
      chime: true, bright: 0.72
    },
    ch2: { // Xích Viêm Hỏa Vực (A Minor / Phrygian pentatonic — volcanic furnace)
      stepMs: 500, mood: 'lava', drone: [110.00, 164.81],
      scale: [220.00, 246.94, 293.66, 329.63, 392.00, 440.00, 493.88, 587.33],
      melody: [0, 0, 3, 2, 4, -1, 3, 1,  0, 2, 3, 5, 4, 3, 2, -1],
      flute:  [-1, -1, -1, -1, 6, -1, 5, -1, -1, -1, -1, 7, -1, 5, -1, -1],
      perc: true, bright: 0.64
    },
    ch3: { // Vạn Cốt Hoang Nguyên (D Minor Pentatonic — elegiac battlefield)
      stepMs: 700, mood: 'ruins', drone: [146.83, 220.00],
      scale: [293.66, 349.23, 392.00, 440.00, 523.25, 587.33, 698.46, 783.99],
      melody: [3, -1, 2, 1, 0, -1, -1, 1,  2, -1, 4, 3, 2, -1, 0, -1],
      flute:  [-1, -1, -1, 5, -1, -1, 3, -1, -1, -1, 6, -1, 5, -1, 3, -1],
      bright: 0.42
    },
    ch4: { // U Minh Huyết Hải (C Minor Pentatonic — haunting crimson sea)
      stepMs: 630, mood: 'blood', drone: [130.81, 196.00],
      scale: [261.63, 311.13, 349.23, 392.00, 466.16, 523.25, 622.25, 698.46],
      melody: [0, -1, 1, 3, 4, -1, 3, 1,  2, -1, 1, 0, -1, 3, 1, -1],
      flute:  [-1, -1, 6, -1, -1, 5, -1, -1, -1, -1, 4, -1, 3, -1, -1, -1],
      bright: 0.46
    },
    ch5: { // Cửu Thiên Lôi Trì (F# Minor Pentatonic — storm citadel)
      stepMs: 480, mood: 'storm', drone: [185.00, 277.18],
      scale: [369.99, 440.00, 493.88, 554.37, 659.25, 739.99, 880.00, 987.77],
      melody: [0, 3, 4, 3, 5, -1, 4, 2,  0, 2, 4, 5, 6, 5, 3, -1],
      flute:  [-1, -1, -1, -1, 7, -1, -1, 5, -1, -1, -1, 6, -1, -1, 4, -1],
      perc: true, chime: true, bright: 0.68
    },
    ch6: { // Táng Tiên Cấm Địa (B Minor Ethereal — celestial void ruins)
      stepMs: 740, mood: 'void', drone: [123.47, 185.00],
      scale: [246.94, 293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25],
      melody: [5, -1, -1, 4, 3, -1, 1, -1,  0, -1, 3, -1, 5, -1, 6, -1],
      flute:  [-1, -1, 7, -1, -1, -1, 5, -1, -1, -1, -1, 6, -1, 4, -1, -1],
      chime: true, bright: 0.54
    },
    battle: {
      stepMs: 285, mood: 'battle', drone: [146.83, 220.00],
      scale: [293.66, 349.23, 392.00, 440.00, 523.25, 587.33, 698.46, 783.99],
      melody: [0, 3, 4, 3, 5, 4, 3, 2,  0, 2, 3, 5, 6, 5, 4, 3],
      flute:  [-1, -1, -1, -1, 7, -1, 6, -1, -1, -1, -1, -1, 7, -1, 5, -1],
      bright: 0.70
    },
    boss: {
      stepMs: 240, mood: 'boss', drone: [110.00, 164.81],
      scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33],
      melody: [0, 0, 3, 4, 5, 4, 3, 1,  0, 3, 5, 6, 7, 5, 4, 3],
      flute:  [5, -1, -1, -1, 7, -1, -1, -1, 6, -1, -1, -1, 7, -1, 5, -1],
      bright: 0.76
    }
  };

  function resolveThemeKey() {
    if (!document.body.classList.contains('game-started') || typeof S === 'undefined' || !S) return 'menu';
    if (typeof C !== 'undefined' && C && !C.over) {
      return C.foes && C.foes.some(f => f.boss && f.hp > 0) ? 'boss' : 'battle';
    }
    const ch = Math.max(0, Math.min(6, Number(S.v9?.chapter ?? ((S.week || 1) - 1)) || 0));
    return 'ch' + ch;
  }

  function resolveBiomeKey() {
    if (!document.body.classList.contains('game-started') || typeof S === 'undefined' || !S) return 'menu';
    try {
      if (typeof zoneAt === 'function') return zoneAt(S.floor || 1)?.terrain || 'forest';
    } catch (_) {}
    const terrains = ['forest', 'ice', 'lava', 'ruins', 'blood', 'storm', 'void'];
    const ch = Math.max(0, Math.min(6, Number(S.v9?.chapter ?? ((S.week || 1) - 1)) || 0));
    return terrains[ch] || 'forest';
  }

  function stepSequencer() {
    const nextKey = resolveThemeKey();
    if (nextKey !== currentKey) {
      currentKey = nextKey;
      stepIndex = 0;
      if (isBgmAudible() && ensureContext()) {
        if (nextKey === 'boss') playBronzeGong(98, 2.8, 0.24);
        else if (nextKey === 'battle') playTaiko(98, 0.34);
        else playJadeChime(THEMES[nextKey].scale[4], 2.0, 0.10, { pan: 0.1 });
      }
    }

    syncAmbientSoundscape();

    const theme = THEMES[currentKey] || THEMES.menu;
    if (isBgmAudible() && ensureContext()) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      applyBusGains(false);

      const bar = stepIndex % 16;
      const phrase = Math.floor(stepIndex / 16) % 4;
      const scale = theme.scale;

      // Lush low atmospheric pad on phrase downbeats
      if (bar === 0 || bar === 8) {
        const chord = bar === 0
          ? [theme.drone[0], theme.drone[1], scale[0]]
          : [theme.drone[0] * 1.122, theme.drone[1], scale[2]];
        playPadChord(chord, (theme.stepMs * 8) / 1000, theme.mood === 'boss' ? 0.13 : 0.095, {
          cutoff: theme.mood === 'ice' || theme.mood === 'void' ? 1250 : 860
        });
      }

      // Main Guqin / Guzheng melodic phrase with organic variation & occasional glissando
      const mNote = theme.melody[bar];
      if (mNote >= 0) {
        const shift = (phrase === 2 && bar >= 8) ? 1 : (phrase === 3 && bar === 14 ? -1 : 0);
        const idx = clamp(mNote + shift, 0, scale.length - 1);
        const bend = (bar % 4 === 0 && phrase % 2 === 1) ? -2 : 0;
        const durSec = theme.mood === 'battle' || theme.mood === 'boss' ? 0.65 : 1.75;
        playGuzheng(scale[idx], durSec, theme.mood === 'boss' ? 0.28 : 0.25, {
          pan: -0.26 + (idx / scale.length) * 0.52,
          bright: theme.bright,
          bend
        });
        // Delicate harmonic grace pluck on accented beats
        if ((bar === 4 || bar === 12) && theme.mood !== 'boss') {
          const graceIdx = clamp(idx + 2, 0, scale.length - 1);
          playGuzheng(scale[graceIdx], 1.2, 0.13, { delay: 0.11, pan: 0.34, bright: theme.bright + 0.1 });
        }
      }

      // Deep bass guqin anchor
      if (bar === 0 || (bar === 8 && phrase % 2 === 0)) {
        playGuzheng(theme.drone[0], 2.4, 0.22, { pan: -0.18, bright: 0.32 });
      }

      // Expressive Dizi / Xiao flute counterpoint on alternate phrases
      const fNote = theme.flute[bar];
      if (fNote >= 0 && (phrase % 2 === 1 || theme.mood === 'boss' || theme.mood === 'battle')) {
        const idx = clamp(fNote, 0, scale.length - 1);
        const fDur = (theme.mood === 'battle' || theme.mood === 'boss') ? 0.62 : 1.65;
        playDizi(scale[idx], fDur, theme.mood === 'boss' ? 0.14 : 0.125, { pan: 0.24 });
      }

      // Jade bell accents for crystalline/celestial realms
      if (theme.chime && (bar === 4 || bar === 12) && phrase % 2 === 0) {
        playJadeChime(scale[scale.length - 1] * 1.5, 2.2, 0.065, { pan: -0.4 });
      }

      // Battle / Boss / Lava / Storm Taiko Percussion & Gong
      if (theme.mood === 'boss') {
        if (bar % 4 === 0) playTaiko(82, 0.44);
        if (bar % 4 === 2) playTaiko(118, 0.26, { rim: true });
        if (bar === 7 || bar === 15) playTaiko(148, 0.22, { rim: true });
        if (bar === 0 && phrase % 2 === 0) playBronzeGong(110, 2.4, 0.16);
      } else if (theme.mood === 'battle') {
        if (bar === 0 || bar === 4 || bar === 8 || bar === 12) playTaiko(98, 0.32);
        if (bar === 6 || bar === 14) playTaiko(145, 0.18, { rim: true });
      } else if (theme.perc && (bar === 0 || bar === 8)) {
        playTaiko(88, 0.16, { dur: 0.45 });
      }

      stepIndex++;
    } else if (ctx) {
      applyBusGains(false);
    }

    seqTimer = setTimeout(stepSequencer, theme.stepMs);
  }

  /* --------------------------------------------------------------------------
   * 4. Continuous 7-Biome Ambient Soundscapes
   * ------------------------------------------------------------------------*/
  const AMBIENT_PROFILES = {
    menu:   { filter: 'bandpass', freq: 380, Q: 1.4, lfoHz: 0.09, lfoAmt: 140, gain: 0.22, drone: 73.42, spark: 'chime' },
    forest: { filter: 'bandpass', freq: 520, Q: 1.1, lfoHz: 0.14, lfoAmt: 220, gain: 0.28, drone: 0,     spark: 'bird'  },
    ice:    { filter: 'highpass', freq: 1450, Q: 0.8, lfoHz: 0.18, lfoAmt: 420, gain: 0.18, drone: 164.8, spark: 'ice'   },
    lava:   { filter: 'lowpass',  freq: 210, Q: 1.2, lfoHz: 0.22, lfoAmt: 75,  gain: 0.42, drone: 55.0,  spark: 'ember' },
    ruins:  { filter: 'bandpass', freq: 440, Q: 2.8, lfoHz: 0.11, lfoAmt: 190, gain: 0.30, drone: 73.42, spark: 'gust'  },
    blood:  { filter: 'lowpass',  freq: 310, Q: 1.6, lfoHz: 0.08, lfoAmt: 90,  gain: 0.34, drone: 65.41, spark: 'drip'  },
    storm:  { filter: 'bandpass', freq: 680, Q: 0.9, lfoHz: 0.26, lfoAmt: 340, gain: 0.32, drone: 92.5,  spark: 'thunder'},
    void:   { filter: 'bandpass', freq: 920, Q: 3.4, lfoHz: 0.07, lfoAmt: 280, gain: 0.20, drone: 123.47,spark: 'cosmic'}
  };

  function teardownAmbient() {
    if (ambSparkTimer) { clearTimeout(ambSparkTimer); ambSparkTimer = null; }
    for (const n of ambNodes) {
      try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
      try { n.disconnect(); } catch (_) {}
    }
    ambNodes = [];
    activeAmbKey = '';
  }

  function scheduleAmbientSpark(biome) {
    if (ambSparkTimer) clearTimeout(ambSparkTimer);
    const delayMs = 2600 + Math.random() * 4400;
    ambSparkTimer = setTimeout(() => {
      if (!isAmbAudible() || activeAmbKey !== biome || !ctx || !ambBus) return;
      const prof = AMBIENT_PROFILES[biome] || AMBIENT_PROFILES.forest;
      const t = ctx.currentTime;
      if (prof.spark === 'bird') {
        // Distant misty mountain bird/flute chirp
        const o = ctx.createOscillator(), g = ctx.createGain();
        const f0 = 1650 + Math.random() * 550;
        o.type = 'sine';
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f0 * 1.24, t + 0.09);
        o.frequency.exponentialRampToValueAtTime(f0 * 0.92, t + 0.22);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.038, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 0.26);
        o.connect(g); g.connect(reverbSend);
        o.start(t); o.stop(t + 0.28);
      } else if (prof.spark === 'ice' || prof.spark === 'cosmic') {
        const notes = prof.spark === 'ice' ? [1318.5, 1567.9, 1975.5] : [987.7, 1174.6, 1479.9];
        playJadeChime(notes[Math.floor(Math.random() * notes.length)], 1.9, 0.032, {
          pan: (Math.random() * 1.4) - 0.7, dest: ambBus
        });
      } else if (prof.spark === 'ember') {
        // Soft lava ember crackle pop
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 1800 + Math.random() * 1400; bp.Q.value = 3.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
        src.connect(bp); bp.connect(g); g.connect(ambBus);
        src.start(t); src.stop(t + 0.05);
      } else if (prof.spark === 'thunder') {
        // Rolling distant storm thunder swell
        const src = ctx.createBufferSource();
        src.buffer = pinkBuffer;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.setValueAtTime(165, t); lp.frequency.exponentialRampToValueAtTime(55, t + 1.9);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.32, t + 0.22); g.gain.exponentialRampToValueAtTime(0.001, t + 2.1);
        src.connect(lp); lp.connect(g); g.connect(ambBus);
        src.start(t); src.stop(t + 2.2);
      } else if (prof.spark === 'drip') {
        // Cavernous crimson water droplet
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        const f = 640 + Math.random() * 240;
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 1.65, t + 0.075);
        g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.0006, t + 0.14);
        o.connect(g); g.connect(reverbSend);
        o.start(t); o.stop(t + 0.16);
      } else if (prof.spark === 'chime') {
        playJadeChime(880, 2.4, 0.025, { pan: 0.35, dest: ambBus });
      }
      scheduleAmbientSpark(biome);
    }, delayMs);
  }

  function syncAmbientSoundscape() {
    if (!isAmbAudible() || !ensureContext() || !pinkBuffer) {
      if (activeAmbKey) teardownAmbient();
      return;
    }
    const biome = resolveBiomeKey();
    if (biome === activeAmbKey) return;
    teardownAmbient();
    activeAmbKey = biome;

    const prof = AMBIENT_PROFILES[biome] || AMBIENT_PROFILES.forest;
    const t = ctx.currentTime;

    // Continuous sculpted stereo wind/atmosphere bed
    const src = ctx.createBufferSource();
    src.buffer = pinkBuffer;
    src.loop = true;

    const filt = ctx.createBiquadFilter();
    filt.type = prof.filter;
    filt.frequency.value = prof.freq;
    filt.Q.value = prof.Q;

    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.frequency.value = prof.lfoHz;
    lfoG.gain.value = prof.lfoAmt;
    lfo.connect(lfoG);
    lfoG.connect(filt.frequency);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(prof.gain, t + 1.2);

    src.connect(filt);
    filt.connect(g);
    g.connect(ambBus);
    src.start(t);
    lfo.start(t);
    ambNodes.push(src, lfo, filt, lfoG, g);

    // Optional subtle deep harmonic realm resonance
    if (prof.drone > 0) {
      const dOsc = ctx.createOscillator();
      const dGain = ctx.createGain();
      dOsc.type = 'sine';
      dOsc.frequency.value = prof.drone;
      dGain.gain.setValueAtTime(0.0001, t);
      dGain.gain.linearRampToValueAtTime(0.055, t + 1.5);
      dOsc.connect(dGain);
      dGain.connect(ambBus);
      dOsc.start(t);
      ambNodes.push(dOsc, dGain);
    }

    scheduleAmbientSpark(biome);
  }

  /* --------------------------------------------------------------------------
   * 5. Layered Studio SFX Engine (Replaces Raw Oscillator Beeps!)
   * ------------------------------------------------------------------------*/
  function noiseBurst(dur, vol, filterType, freqStart, freqEnd, Q = 1.2, delay = 0) {
    if (!ctx || !sfxBus || !noiseBuffer) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.Q.value = Q;
    f.frequency.setValueAtTime(freqStart, t);
    if (freqEnd && freqEnd !== freqStart) {
      f.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.015, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    src.connect(f); f.connect(g); g.connect(sfxBus);
    src.start(t); src.stop(t + dur + 0.04);
  }

  function studioSfx(k) {
    if (isGloballyMuted() || prefs.sfxVol <= 0.005) return;
    if (!ensureContext()) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    applyBusGains(true);

    const t0 = ctx.currentTime;
    const biome = resolveBiomeKey();

    switch (k) {
      case 'ui': {
        // Tactile carved jade-tile click + delicate porcelain harmonic
        noiseBurst(0.022, 0.14, 'bandpass', 2400, 1200, 3.0);
        playJadeChime(1046.5 + (Math.random() * 60 - 30), 0.16, 0.065, { dest: sfxBus });
        break;
      }
      case 'hover': {
        noiseBurst(0.014, 0.04, 'highpass', 3200, 2600, 1.0);
        break;
      }
      case 'tick': {
        // Soft ink-brush / bamboo text scroll tick (rate limited)
        const now = performance.now();
        if (now - lastDialogueTick < 48) return;
        lastDialogueTick = now;
        noiseBurst(0.018, 0.055, 'bandpass', 1800 + Math.random() * 450, 900, 3.5);
        break;
      }
      case 'step': {
        // Biome-aware natural footstep!
        if (biome === 'ice') {
          noiseBurst(0.075, 0.16, 'highpass', 2600, 1400, 1.5);
          playJadeChime(1820 + Math.random() * 320, 0.09, 0.03, { dest: sfxBus });
        } else if (biome === 'lava' || biome === 'ruins') {
          noiseBurst(0.07, 0.19, 'bandpass', 620 + Math.random() * 180, 260, 1.4);
          playTaiko(105 + Math.random() * 20, 0.08, { dur: 0.08, dest: sfxBus });
        } else if (biome === 'blood') {
          noiseBurst(0.09, 0.16, 'bandpass', 950, 420, 2.2);
        } else {
          // Mossy forest / stone step
          noiseBurst(0.065, 0.15, 'bandpass', 780 + Math.random() * 220, 340, 1.3);
          playTaiko(122 + Math.random() * 22, 0.075, { dur: 0.07, dest: sfxBus });
        }
        break;
      }
      case 'swing': {
        // Crisp wind blade whoosh + faint steel shimmer
        noiseBurst(0.18, 0.24, 'bandpass', 1900, 420, 2.4);
        playJadeChime(1380, 0.22, 0.045, { dest: sfxBus });
        break;
      }
      case 'hit': {
        // Weighty martial impact thud + sharp crack
        playTaiko(118, 0.42, { dur: 0.22, dest: sfxBus });
        noiseBurst(0.11, 0.34, 'bandpass', 1100, 220, 1.0);
        break;
      }
      case 'crit': {
        // Piercing sword-bell ring + dramatic sub-bass strike + spark burst
        playTaiko(96, 0.48, { dur: 0.30, dest: sfxBus });
        noiseBurst(0.14, 0.36, 'bandpass', 2800, 600, 1.6);
        playJadeChime(1568, 0.65, 0.16, { dest: sfxBus });
        playJadeChime(2093, 0.55, 0.11, { delay: 0.03, dest: sfxBus });
        break;
      }
      case 'skill': {
        // Ascending Guzheng pentatonic sweep + spirit qi whoosh
        noiseBurst(0.30, 0.20, 'bandpass', 600, 2200, 1.8);
        [440, 523.25, 659.25, 783.99].forEach((f, i) => {
          playGuzheng(f, 0.75, 0.18, { delay: i * 0.045, bright: 0.72, dest: sfxBus });
        });
        break;
      }
      case 'ult': {
        // Epic Xianxia Ultimate: Bronze temple gong + swirling wind vortex + celestial guzheng cascade
        playBronzeGong(98, 2.2, 0.30, { dest: sfxBus });
        noiseBurst(0.65, 0.24, 'bandpass', 320, 2600, 2.0);
        playTaiko(74, 0.45, { dur: 0.5, delay: 0.05, dest: sfxBus });
        [293.66, 392.00, 440.00, 587.33, 659.25, 880.00].forEach((f, i) => {
          playGuzheng(f, 1.15, 0.17, { delay: 0.14 + i * 0.055, bright: 0.78, dest: sfxBus });
        });
        playJadeChime(1174.66, 1.4, 0.12, { delay: 0.42, dest: sfxBus });
        break;
      }
      case 'heal': {
        // Crystalline water-lotus jade arpeggio
        [587.33, 739.99, 880.00, 1174.66].forEach((f, i) => {
          playJadeChime(f, 0.9, 0.11, { delay: i * 0.075, pan: -0.3 + i * 0.2, dest: sfxBus });
        });
        break;
      }
      case 'brk': {
        // Shattering jade-shield break + resonant shockwave
        playTaiko(82, 0.44, { dur: 0.34, dest: sfxBus });
        noiseBurst(0.22, 0.32, 'highpass', 1800, 4200, 1.2);
        [1760, 2349, 2793].forEach((f, i) => {
          playJadeChime(f, 0.48, 0.10, { delay: i * 0.025, dest: sfxBus });
        });
        break;
      }
      case 'alert': {
        // Dramatic battle encounter: low gong pulse + sharp bamboo/wood clapper
        playBronzeGong(130.8, 1.2, 0.22, { dest: sfxBus });
        noiseBurst(0.05, 0.28, 'bandpass', 2100, 1500, 4.0);
        playTaiko(110, 0.30, { delay: 0.09, dest: sfxBus });
        break;
      }
      case 'death': {
        // Fading spirit sigh + muted low drum
        playTaiko(78, 0.28, { dur: 0.48, dest: sfxBus });
        noiseBurst(0.42, 0.16, 'bandpass', 900, 180, 1.5, 0.04);
        break;
      }
      case 'win': {
        // Victorious Guzheng cascade + resonant temple chime + Ogg stinger layer
        playStinger('victory');
        [392.00, 440.00, 587.33, 659.25, 880.00].forEach((f, i) => {
          playGuzheng(f, 1.35, 0.20, { delay: i * 0.085, bright: 0.72, pan: -0.35 + i * 0.17, dest: sfxBus });
        });
        playJadeChime(1174.66, 1.9, 0.13, { delay: 0.40, dest: sfxBus });
        break;
      }
      case 'breakthrough': {
        if (!playStinger('breakthrough')) {
          playBronzeGong(146.83, 2.2, 0.28, { dest: sfxBus });
          [293.66, 440.0, 587.33, 880.0].forEach((f, i) => playJadeChime(f, 1.4, 0.12, { delay: i * 0.09, dest: sfxBus }));
        }
        break;
      }
      case 'chapter': {
        if (!playStinger('chapter')) {
          playBronzeGong(130.81, 2.0, 0.22, { dest: sfxBus });
        }
        break;
      }
      case 'lose': {
        // Solemn descending Xiao flute + dying bronze gong
        playBronzeGong(82.4, 2.4, 0.24, { dest: sfxBus });
        [392.00, 349.23, 293.66, 220.00].forEach((f, i) => {
          playDizi(f, 0.7, 0.12, { delay: 0.12 + i * 0.24, dest: sfxBus });
        });
        break;
      }
      case 'stairs': {
        // Dimensional Dao portal swirl
        noiseBurst(0.45, 0.18, 'bandpass', 480, 1900, 2.6);
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          playJadeChime(f, 1.15, 0.10, { delay: i * 0.08, dest: sfxBus });
        });
        break;
      }
      default: {
        playJadeChime(659.25, 0.4, 0.08, { dest: sfxBus });
      }
    }
  }

  // Lazy-loaded compressed Ogg Vorbis acoustic stingers routed through Studio Web Audio sfxBus
  const STINGER_URLS = {
    breakthrough: 'assets/audio/stinger-breakthrough.ogg',
    ult:          'assets/audio/stinger-ult.ogg',
    chapter:      'assets/audio/stinger-chapter.ogg',
    victory:      'assets/audio/stinger-victory.ogg'
  };
  const stingerBuffers = {};
  const stingerLoading = {};
  let stingerFailedCount = 0;

  function playDecodedBuffer(buf) {
    if (!buf || !ctx || !sfxBus || isGloballyMuted() || prefs.sfxVol <= 0.005) return false;
    try {
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      src.buffer = buf;
      g.gain.value = 0.72;
      src.connect(g);
      g.connect(sfxBus);
      src.start(ctx.currentTime);
      return true;
    } catch (_) {
      return false;
    }
  }

  function playStinger(key) {
    if (isGloballyMuted() || prefs.sfxVol <= 0.005 || !unlocked || stingerFailedCount >= 4) return false;
    if (!ensureContext() || typeof fetch !== 'function') return false;
    const url = (window.HHL_STORY_REGISTRY?.AUDIO_STINGERS?.[key]) || STINGER_URLS[key];
    if (!url) return false;
    if (stingerBuffers[key]) return playDecodedBuffer(stingerBuffers[key]);
    if (!stingerLoading[key]) {
      stingerLoading[key] = fetch(url, { credentials: 'same-origin' })
        .then(res => (res && res.ok ? res.arrayBuffer() : null))
        .then(ab => (ab && ctx ? ctx.decodeAudioData(ab).catch(() => null) : null))
        .then(buf => {
          if (buf) {
            stingerBuffers[key] = buf;
            playDecodedBuffer(buf);
          } else {
            stingerFailedCount++;
          }
        })
        .catch(() => { stingerFailedCount++; })
        .finally(() => { delete stingerLoading[key]; });
    }
    return false;
  }

  /* --------------------------------------------------------------------------
   * 6. Public Controls, V20 Handover & Settings Audio Mixer UI
   * ------------------------------------------------------------------------*/
  function syncAudioButtons() {
    const muted = isGloballyMuted();
    const bgmActive = prefs.bgmOn && !muted;
    const topBtn = document.getElementById('v20-bgm-btn');
    if (topBtn) {
      topBtn.dataset.bgmState = bgmActive ? 'on' : 'off';
      topBtn.setAttribute('aria-pressed', String(bgmActive));
      topBtn.title = muted ? 'Đang tắt toàn bộ âm thanh' : 'Bật/tắt nhạc nền Thiên Âm Cổ Vận';
      const lbl = topBtn.querySelector('.hhl-btn-label');
      if (lbl) lbl.textContent = bgmActive ? 'Nhạc: Bật' : 'Nhạc: Tắt';
      else topBtn.textContent = bgmActive ? 'Nhạc: Bật' : 'Nhạc: Tắt';
    }
    const setBtn = document.getElementById('v20-settings-bgm');
    if (setBtn) setBtn.textContent = prefs.bgmOn ? 'Nhạc nền: Bật' : 'Nhạc nền: Tắt';
    const ambBtn = document.getElementById('v21-settings-amb');
    if (ambBtn) ambBtn.textContent = prefs.ambOn ? 'Khí quyển: Bật' : 'Khí quyển: Tắt';
  }

  function unlockAndStart() {
    if (unlocked) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      applyBusGains(false);
      syncAmbientSoundscape();
      return;
    }
    unlocked = true;
    ensureContext();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (!seqTimer) stepSequencer();
    applyBusGains(false);
    syncAmbientSoundscape();
    syncAudioButtons();
  }

  function setBgmEnabled(val) {
    prefs.bgmOn = !!val;
    savePrefs();
    if (prefs.bgmOn && !unlocked) unlockAndStart();
    applyBusGains(false);
    syncAudioButtons();
  }

  function setAmbEnabled(val) {
    prefs.ambOn = !!val;
    savePrefs();
    if (prefs.ambOn && !unlocked) unlockAndStart();
    syncAmbientSoundscape();
    applyBusGains(false);
    syncAudioButtons();
  }

  function toggleBgm() {
    if (isGloballyMuted() && !prefs.bgmOn && typeof setSoundMuted === 'function') {
      setSoundMuted(false);
    }
    setBgmEnabled(!prefs.bgmOn);
  }

  function installMixerInSettings() {
    const settingsBack = document.getElementById('settings-back');
    if (!settingsBack || document.getElementById('v21-audio-mixer')) return;

    const ambRow = document.createElement('div');
    ambRow.className = 'settings-row';
    ambRow.innerHTML = '<div><b>Khí quyển 7 bí cảnh</b><small>Gió rừng, tuyết lạnh, dung nham, lôi trì & hư không</small></div>';
    const ambBtn = document.createElement('button');
    ambBtn.id = 'v21-settings-amb';
    ambBtn.className = 'settings-toggle';
    ambBtn.type = 'button';
    ambBtn.onclick = () => setAmbEnabled(!prefs.ambOn);
    ambRow.appendChild(ambBtn);

    const mixer = document.createElement('div');
    mixer.id = 'v21-audio-mixer';
    mixer.className = 'v21-mixer';
    mixer.innerHTML = `
      <div class="v21-mixer-title">Cân chỉnh Thiên Âm</div>
      <label class="v21-slider-row">
        <span>Nhạc nền (Cổ Cầm · Sáo Trúc)</span>
        <input id="v21-vol-bgm" type="range" min="0" max="100" value="${Math.round(prefs.bgmVol * 100)}">
        <b id="v21-vol-bgm-v">${Math.round(prefs.bgmVol * 100)}%</b>
      </label>
      <label class="v21-slider-row">
        <span>Khí quyển bí cảnh</span>
        <input id="v21-vol-amb" type="range" min="0" max="100" value="${Math.round(prefs.ambVol * 100)}">
        <b id="v21-vol-amb-v">${Math.round(prefs.ambVol * 100)}%</b>
      </label>
      <label class="v21-slider-row">
        <span>Hiệu ứng & chiến đấu</span>
        <input id="v21-vol-sfx" type="range" min="0" max="100" value="${Math.round(prefs.sfxVol * 100)}">
        <b id="v21-vol-sfx-v">${Math.round(prefs.sfxVol * 100)}%</b>
      </label>
    `;

    settingsBack.before(ambRow, mixer);

    const bind = (id, key, preview) => {
      const inp = document.getElementById(id);
      const valEl = document.getElementById(id + '-v');
      if (!inp) return;
      inp.addEventListener('input', () => {
        const pct = clamp(Number(inp.value) || 0, 0, 100);
        prefs[key] = pct / 100;
        if (valEl) valEl.textContent = pct + '%';
        savePrefs();
        unlockAndStart();
        applyBusGains(false);
      });
      if (preview) {
        inp.addEventListener('change', () => studioSfx(preview));
      }
    };
    bind('v21-vol-bgm', 'bgmVol');
    bind('v21-vol-amb', 'ambVol');
    bind('v21-vol-sfx', 'sfxVol', 'skill');
  }

  function boot() {
    // 1. Replace global sfx() with Studio Acoustic SFX
    if (typeof sfx === 'function') {
      sfx = studioSfx;
    } else {
      window.sfx = studioSfx;
    }

    // 2. Gracefully take over V20 BGM so we never double-play
    if (window.HHLV20 && window.HHLV20.bgm) {
      try { window.HHLV20.bgm.setEnabled(false); } catch (_) {}
      // Restore user preference in localStorage after disabling V20 loop
      savePrefs();
      window.HHLV20.bgm.toggle = toggleBgm;
      window.HHLV20.bgm.setEnabled = setBgmEnabled;
      window.HHLV20.bgm.isEnabled = () => prefs.bgmOn;
      window.HHLV20.bgm.syncButtons = syncAudioButtons;
      window.HHLV20.bgm.theme = () => currentKey;
    }

    // Rebind BGM buttons directly to V21 Studio
    const topBtn = document.getElementById('v20-bgm-btn');
    if (topBtn) topBtn.onclick = toggleBgm;
    const setBtn = document.getElementById('v20-settings-bgm');
    if (setBtn) setBtn.onclick = toggleBgm;

    // Hook setSoundMuted so global mute smoothly fades all buses
    if (typeof setSoundMuted === 'function') {
      const baseMute = setSoundMuted;
      setSoundMuted = function (value) {
        const out = baseMute.apply(this, arguments);
        applyBusGains(false);
        syncAmbientSoundscape();
        syncAudioButtons();
        return out;
      };
    }

    // Hook paint() so theme & ambient biome stay synced immediately
    if (typeof paint === 'function') {
      const basePaint = paint;
      paint = function () {
        const out = basePaint.apply(this, arguments);
        try {
          if (unlocked) syncAmbientSoundscape();
          syncAudioButtons();
        } catch (_) {}
        return out;
      };
    }

    installMixerInSettings();
    syncAudioButtons();

    const unlockEvents = ['pointerdown', 'keydown'];
    const onFirstGesture = () => {
      unlockAndStart();
      unlockEvents.forEach(ev => window.removeEventListener(ev, onFirstGesture, true));
    };
    unlockEvents.forEach(ev => window.addEventListener(ev, onFirstGesture, true));

    document.addEventListener('visibilitychange', () => {
      applyBusGains(false);
      if (document.hidden) teardownAmbient();
      else if (unlocked) syncAmbientSoundscape();
    });

    if (window.HHL_HOOKS && typeof window.HHL_HOOKS.register === 'function') {
      window.HHL_HOOKS.register('onChapterChange', 'v23-chapter-stinger', () => {
        playStinger('chapter');
      }, 60);
    }

    window.HHLAudioV21 = {
      version: '23.0',
      sfx: studioSfx,
      playStinger,
      toggleBgm,
      setBgmEnabled,
      setAmbEnabled,
      setBgmVolume(v) {
        prefs.bgmVol = clamp(Number(v) || 0, 0, 1);
        const r = document.getElementById('v21-vol-bgm');
        const out = document.getElementById('v21-vol-bgm-v');
        if (r) r.value = String(Math.round(prefs.bgmVol * 100));
        if (out) out.textContent = Math.round(prefs.bgmVol * 100) + '%';
        savePrefs();
        applyBusGains(false);
      },
      setSfxVolume(v) {
        prefs.sfxVol = clamp(Number(v) || 0, 0, 1);
        const r = document.getElementById('v21-vol-sfx');
        const out = document.getElementById('v21-vol-sfx-v');
        if (r) r.value = String(Math.round(prefs.sfxVol * 100));
        if (out) out.textContent = Math.round(prefs.sfxVol * 100) + '%';
        savePrefs();
        applyBusGains(false);
      },
      unlock: unlockAndStart,
      syncButtons: syncAudioButtons,
      theme: () => currentKey,
      biome: resolveBiomeKey,
      prefs: () => ({ ...prefs })
    };
    console.info('Hồng Hoang Lộ Audio Studio (Thiên Âm Cổ Vận + Ogg Stingers) đã nạp.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
