import { OrchestralScore } from './music.js';

const AUDIO_KEY = 'lunar-drop-2088-audio';
const MUTE_KEY = 'lunar-drop-2088-mute';
const MODES = ['all', 'sfx', 'muted'];

function loadMode() {
  const saved = localStorage.getItem(AUDIO_KEY);
  if (MODES.includes(saved)) return saved;
  return localStorage.getItem(MUTE_KEY) === '1' ? 'muted' : 'all';
}

export class AudioBus {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.mode = loadMode();
    this.muted = this.mode === 'muted';
    this.engineGain = null;
    this.hissGain = null;
    this.musicGain = null;
    this.score = null;
  }

  get musicOn() {
    return this.mode === 'all';
  }

  label() {
    if (this.mode === 'sfx') return 'SFX';
    if (this.mode === 'muted') return 'MUTED';
    return 'AUDIO';
  }

  toastText() {
    if (this.mode === 'sfx') return 'AUDIO: SFX ONLY';
    if (this.mode === 'muted') return 'AUDIO: MUTED';
    return 'AUDIO: MUSIC + SFX';
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this._syncGains();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : 0.72;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 14;
    comp.ratio.value = 3.4;
    comp.attack.value = 0.008;
    comp.release.value = 0.16;
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -3;
    limit.knee.value = 2;
    limit.ratio.value = 16;
    limit.attack.value = 0.002;
    limit.release.value = 0.06;
    master.connect(comp);
    comp.connect(limit);
    limit.connect(ctx.destination);
    this.master = master;
    this.comp = comp;
    this.limit = limit;

    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 220;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    noise.connect(low);
    low.connect(this.engineGain);
    this.engineGain.connect(master);

    const hiss = ctx.createBufferSource();
    hiss.buffer = noiseBuffer;
    hiss.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1400;
    band.Q.value = 0.6;
    this.hissGain = ctx.createGain();
    this.hissGain.gain.value = 0;
    hiss.connect(band);
    band.connect(this.hissGain);
    this.hissGain.connect(master);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = 42;
    this.subGain = ctx.createGain();
    this.subGain.gain.value = 0;
    sub.connect(this.subGain);
    this.subGain.connect(master);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = this.musicOn ? 0.28 : 0.0001;
    this.musicGain.connect(master);

    try {
      this.score = new OrchestralScore(ctx, this.musicGain);
      this.score.setMuted(!this.musicOn);
    } catch (err) {
      console.warn('Orchestral score failed to start', err);
      this.score = null;
    }

    noise.start();
    hiss.start();
    sub.start();
    if (ctx.state === 'suspended') ctx.resume();
  }

  unlock() {
    this.ensure();
    if (this.ctx && this.ctx.state === 'suspended') {
      const resumed = this.ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
  }

  cycle() {
    this.unlock();
    const idx = MODES.indexOf(this.mode);
    this.mode = MODES[(idx + 1) % MODES.length];
    this.muted = this.mode === 'muted';
    localStorage.setItem(AUDIO_KEY, this.mode);
    localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
    this._syncGains();
    if (!this.muted) this.unlock();
    return this.mode;
  }

  toggle() {
    return this.cycle() === 'muted';
  }

  _syncGains() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, t, 0.04);
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.musicOn && !this.muted ? 0.28 : 0.0001, t, 0.08);
    if (this.score) this.score.setMuted(!this.musicOn || this.muted);
  }

  setMusicState(state) {
    if (this.score) this.score.setState(state);
  }

  engine(amount, speed) {
    if (!this.ctx || !this.engineGain) return;
    const t = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(Math.max(0, amount) * 0.14, t, 0.08);
    this.subGain.gain.setTargetAtTime(Math.max(0, amount) * 0.07, t, 0.08);
    this.hissGain.gain.setTargetAtTime(Math.min(0.03, speed * 0.00025), t, 0.1);
  }

  tick() {
    if (!this.ctx) return;
    if (this.score) this.score.tick();
  }

  tone(freq, dur, type, gainVal, filterFreq) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, t);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainVal), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  blip(freq, dur, gainVal) {
    this.tone(freq, dur, 'triangle', gainVal, 2400);
  }

  plasma() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.12);
    const n = this.ctx.createBufferSource();
    const len = Math.floor(this.ctx.sampleRate * 0.12);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    n.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.016);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    const f = this.ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 200;
    o.connect(g);
    n.connect(f);
    f.connect(g);
    g.connect(this.master);
    o.start(t);
    n.start(t);
    o.stop(t + 0.15);
    n.stop(t + 0.15);
  }

  missile() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(640, t + 0.28);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.08, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(400, t);
    f.frequency.linearRampToValueAtTime(1800, t + 0.28);
    o.connect(f);
    f.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + 0.42);
  }

  lock() {
    this.blip(1320, 0.07, 0.04);
    setTimeout(() => this.blip(1760, 0.09, 0.045), 70);
  }

  distress() {
    this.tone(880, 0.16, 'sine', 0.05, 2000);
    setTimeout(() => this.tone(660, 0.22, 'sine', 0.05, 2000), 170);
  }

  touchdown() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(92, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.28);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    o.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + 0.38);
    this.tone(140, 0.08, 'triangle', 0.03, 400);
  }

  explosion() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.45);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 0.6;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1400, t);
    f.frequency.exponentialRampToValueAtTime(120, t + 0.4);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 0.46);
  }

  ui() {
    this.blip(520, 0.05, 0.03);
  }

  success() {
    this.tone(523, 0.1, 'triangle', 0.05, 2200);
    setTimeout(() => this.tone(784, 0.16, 'triangle', 0.05, 2200), 90);
  }

  salvage() {
    this.tone(360, 0.12, 'sine', 0.04, 1600);
    setTimeout(() => this.tone(540, 0.14, 'sine', 0.04, 1800), 100);
  }

  hit() {
    this.tone(180, 0.1, 'triangle', 0.04, 600);
  }

  genesis() {
    this.tone(392, 0.18, 'sine', 0.045, 1800);
    setTimeout(() => this.tone(523, 0.2, 'triangle', 0.04, 2200), 110);
    setTimeout(() => this.tone(784, 0.28, 'sine', 0.038, 2600), 230);
    setTimeout(() => this.tone(1046, 0.34, 'triangle', 0.03, 2800), 360);
  }

  cutter() {
    this.tone(1480, 0.06, 'sawtooth', 0.025, 3200);
  }
}
