const midiHz = (n) => 440 * (2 ** ((n - 69) / 12));
const MIN_ATTACK = 0.015;
const SILENCE = 0.0001;

function makeHallIR(ctx, seconds = 1.6) {
  const rate = ctx.sampleRate;
  const len = Math.max(1, Math.floor(rate * seconds));
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = ((1 - t) ** 2.35) * Math.exp(-2.15 * t);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.78 + white * 0.22;
      data[i] = lp * env * (ch === 0 ? 1 : 0.92);
    }
    const taps = ch === 0
      ? [[0.011, 0.28], [0.023, 0.16], [0.041, 0.09]]
      : [[0.013, 0.24], [0.027, 0.14], [0.047, 0.08]];
    for (const [delay, amp] of taps) {
      const idx = Math.min(len - 1, Math.floor(delay * rate));
      data[idx] += amp;
    }
  }
  return buf;
}

function envGain(ctx, dest, t, peak, attack, hold, release) {
  const a = Math.max(MIN_ATTACK, attack);
  const g = ctx.createGain();
  g.gain.setValueAtTime(SILENCE, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
  g.gain.setValueAtTime(Math.max(0.0002, peak), t + a + hold);
  g.gain.exponentialRampToValueAtTime(SILENCE, t + a + hold + release);
  g.connect(dest);
  return { node: g, end: t + a + hold + release };
}

export class OrchestralScore {
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.state = 'menu';
    this.pending = 'menu';
    this.musicMuted = false;
    this.ready = false;
    this.bpm = 72;
    this.targetBpm = 72;
    this.step = 0;
    this.nextTime = 0;
    this.fade = 1;
    this.fadeTarget = 1;
    this.lookAhead = 0.16;
    this.voices = 0;
    this.maxVoices = 16;

    this.out = ctx.createGain();
    this.out.gain.value = SILENCE;
    this.dry = ctx.createGain();
    this.dry.gain.value = 0.72;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.28;
    this.hall = ctx.createConvolver();
    this.hall.buffer = makeHallIR(ctx, 1.6);
    this.eqLow = ctx.createBiquadFilter();
    this.eqLow.type = 'lowshelf';
    this.eqLow.frequency.value = 180;
    this.eqLow.gain.value = 1.2;
    this.eqHigh = ctx.createBiquadFilter();
    this.eqHigh.type = 'highshelf';
    this.eqHigh.frequency.value = 4200;
    this.eqHigh.gain.value = 0.4;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -22;
    this.comp.knee.value = 16;
    this.comp.ratio.value = 3.2;
    this.comp.attack.value = 0.01;
    this.comp.release.value = 0.18;
    this.limit = ctx.createDynamicsCompressor();
    this.limit.threshold.value = -6;
    this.limit.knee.value = 4;
    this.limit.ratio.value = 12;
    this.limit.attack.value = 0.003;
    this.limit.release.value = 0.08;

    this.dry.connect(this.eqLow);
    this.wet.connect(this.hall);
    this.hall.connect(this.eqLow);
    this.eqLow.connect(this.eqHigh);
    this.eqHigh.connect(this.comp);
    this.comp.connect(this.limit);
    this.limit.connect(this.out);
    this.out.connect(destination);

    this.bed = {
      cello: this._makeBed('cello'),
      violin: this._makeBed('violin'),
      pad: this._makeBed('pad'),
    };
    this._applyBed('menu', true);
    this.ready = true;
  }

  setMuted(muted) {
    this.musicMuted = Boolean(muted);
    this._syncOut();
  }

  setState(next) {
    if (!next || next === this.state) return;
    this.state = next;
    this.pending = next;
    this.step = 0;
    this.nextTime = this.ctx ? this.ctx.currentTime + 0.04 : 0;
    this.fade = 0.35;
    this.fadeTarget = 1;
    this._applyBed(this.state, false);
  }

  tick() {
    if (!this.ready || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.bpm += (this.targetBpm - this.bpm) * 0.08;
    this.fade += (this.fadeTarget - this.fade) * 0.12;
    this._syncOut();
    this._updateBeds(now);

    if (this.musicMuted) return;
    if (this.nextTime < now) this.nextTime = now + 0.03;
    const stepDur = 60 / this.bpm / 4;
    while (this.nextTime < now + this.lookAhead) {
      this._scheduleStep(this.step, this.nextTime, stepDur);
      this.nextTime += stepDur;
      this.step = (this.step + 1) % 64;
    }
  }

  _syncOut() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const audible = this.musicMuted ? SILENCE : 0.28 * Math.max(SILENCE, this.fade);
    this.out.gain.setTargetAtTime(audible, t, 0.08);
  }

  _makeBed(kind) {
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = SILENCE;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = kind === 'cello' ? 520 : kind === 'violin' ? 2400 : 1400;
    filter.Q.value = kind === 'cello' ? 1.1 : 0.7;
    const mix = ctx.createGain();
    mix.gain.value = 1;
    const oscs = [];
    const voices = 2;
    for (let i = 0; i < voices; i++) {
      const o = ctx.createOscillator();
      o.type = kind === 'pad' ? 'sine' : (i % 2 === 0 ? 'sawtooth' : 'triangle');
      o.frequency.value = 110;
      o.detune.value = (i - 0.5) * (kind === 'violin' ? 7 : 5);
      const g = ctx.createGain();
      g.gain.value = kind === 'pad' ? 0.08 : 0.055;
      o.connect(g);
      g.connect(mix);
      o.start();
      oscs.push(o);
    }
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = kind === 'violin' ? 5.4 : 4.6;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = kind === 'pad' ? 1.4 : 3.2;
    lfo.connect(lfoGain);
    for (const o of oscs) lfoGain.connect(o.frequency);
    lfo.start();
    mix.connect(filter);
    filter.connect(gain);
    gain.connect(this.dry);
    const send = ctx.createGain();
    send.gain.value = kind === 'pad' ? 0.42 : 0.26;
    gain.connect(send);
    send.connect(this.wet);
    return { oscs, gain, filter, lfo, lfoGain, notes: [50, 57] };
  }

  _applyBed(state, instant) {
    const t = this.ctx.currentTime;
    const fade = instant ? 0.02 : 0.55;
    const set = (bed, notes, level, cutoff, vib) => {
      bed.notes = notes;
      notes.forEach((n, i) => {
        if (bed.oscs[i]) bed.oscs[i].frequency.setTargetAtTime(midiHz(n), t, 0.12);
      });
      bed.gain.gain.setTargetAtTime(level, t, fade);
      bed.filter.frequency.setTargetAtTime(cutoff, t, fade);
      bed.lfo.frequency.setTargetAtTime(vib, t, 0.3);
    };
    if (state === 'combat') {
      this.targetBpm = 136;
      set(this.bed.cello, [38, 45], 0.055, 680, 6.2);
      set(this.bed.violin, [62, 69], 0.035, 2800, 6.4);
      set(this.bed.pad, [50, 57], 0.018, 1200, 3.2);
    } else if (state === 'cruise') {
      this.targetBpm = 84;
      set(this.bed.cello, [38, 45], 0.05, 540, 4.8);
      set(this.bed.violin, [62, 66], 0.042, 2300, 5.3);
      set(this.bed.pad, [50, 57], 0.024, 1100, 3.4);
    } else if (state === 'docked') {
      this.targetBpm = 68;
      set(this.bed.cello, [41, 48], 0.038, 480, 4.2);
      set(this.bed.violin, [65, 68], 0.024, 1900, 4.8);
      set(this.bed.pad, [53, 60], 0.036, 980, 2.8);
    } else {
      this.targetBpm = 72;
      set(this.bed.cello, [38, 45], 0.042, 500, 4.4);
      set(this.bed.violin, [62, 69], 0.03, 2100, 5.0);
      set(this.bed.pad, [50, 57], 0.03, 1050, 3.0);
    }
  }

  _updateBeds(now) {
    const swell = 0.94 + Math.sin(now * 0.35) * 0.06;
    this.bed.violin.gain.gain.setTargetAtTime(
      (this.state === 'cruise' ? 0.042 : this.state === 'combat' ? 0.035 : 0.026) * swell * this.fade,
      now,
      0.2,
    );
  }

  _scheduleStep(step, t, stepDur) {
    const bar = Math.floor(step / 16);
    const s = step % 16;
    if (this.state === 'combat') this._combatStep(s, bar, t, stepDur);
    else if (this.state === 'cruise') this._cruiseStep(s, bar, t, stepDur);
    else if (this.state === 'docked') this._dockedStep(s, bar, t, stepDur);
    else this._menuStep(step, s, bar, t, stepDur);
  }

  _menuStep(step, s, bar, t, stepDur) {
    const cello = [38, 38, 45, 41, 38, 36, 41, 45];
    if (s % 4 === 0) this.cello(midiHz(cello[(bar * 4 + s / 4) % cello.length]), t, stepDur * 3.6, 0.055, false);
    const horn = [
      [0, 62, 6], [8, 69, 6], [16, 65, 4], [22, 64, 3], [26, 62, 8],
      [36, 57, 4], [40, 62, 6], [48, 69, 4], [52, 72, 6], [60, 69, 4],
    ];
    for (const [at, note, len] of horn) {
      if (at === step) this.horn(midiHz(note), t, stepDur * len, 0.045);
    }
    if (s === 0 && bar % 2 === 0) this.timpani(t, 0.05);
    if (s % 2 === 0) this.harp(midiHz([74, 77, 81, 77, 74, 69, 72, 77][(s / 2 + bar) % 8]), t, 0.032);
    if (s === 0) this.violin(midiHz([69, 72, 74, 77][bar % 4]), t, stepDur * 14, 0.028);
  }

  _cruiseStep(s, bar, t, stepDur) {
    const roots = [38, 38, 41, 36, 38, 43, 41, 36];
    if (s % 2 === 0) this.cello(midiHz(roots[(bar + Math.floor(s / 8)) % roots.length]), t, stepDur * 1.8, 0.05, false);
    if (s === 0) this.violin(midiHz([69, 72, 74, 72][bar % 4]), t, stepDur * 15, 0.028);
    const hornLine = [62, 0, 69, 0, 65, 64, 62, 0, 57, 0, 62, 65, 69, 0, 72, 69];
    const hn = hornLine[s];
    if (hn) this.horn(midiHz(hn), t, stepDur * (s % 4 === 0 ? 3.2 : 1.6), 0.04);
    if (s === 0) this.timpani(t, 0.04);
    if (s === 8 && bar % 2 === 1) this.timpani(t, 0.028);
    if (s % 4 === 2) this.harp(midiHz(74 + ((bar + s) % 5)), t, 0.024);
  }

  _combatStep(s, bar, t, stepDur) {
    const ost = [38, 38, 45, 38, 41, 38, 36, 33, 38, 38, 45, 41, 43, 41, 36, 33];
    this.cello(midiHz(ost[s]), t, stepDur * 0.82, 0.058, true);
    if (s === 0 || s === 8) this.horn(midiHz(s === 0 ? 62 : 65), t, stepDur * 1.4, 0.05);
    if (s === 4 || s === 12) this.horn(midiHz(69), t, stepDur * 1.1, 0.046);
    if (s === 0) this.timpani(t, 0.06);
    if (s === 6 || s === 14) this.timpani(t, 0.036);
    if (s % 2 === 1) this.snare(t, 0.018 + (s === 15 ? 0.012 : 0));
    if (s === 0 && bar % 2 === 0) this.cymbal(t, 0.024);
    if (s === 0) this.violin(midiHz(74 + (bar % 3)), t, stepDur * 7, 0.026);
    if (s === 8) this.violin(midiHz(77 - (bar % 2)), t, stepDur * 7, 0.024);
  }

  _dockedStep(s, bar, t, stepDur) {
    if (s === 0) this.cello(midiHz([41, 41, 36, 43][bar % 4]), t, stepDur * 14, 0.04, false);
    if (s === 0) this.violin(midiHz([65, 68, 67, 72][bar % 4]), t, stepDur * 15, 0.02);
    const harp = [72, 77, 80, 77, 72, 68, 72, 75];
    if (s % 2 === 0) this.harp(midiHz(harp[(s / 2 + bar) % harp.length]), t, 0.026);
    if (s === 4 || s === 12) this.celesta(midiHz(84 + (bar % 3)), t, 0.02);
    if (s === 0 && bar % 4 === 0) this.horn(midiHz(60), t, stepDur * 10, 0.024);
  }

  _canVoice() {
    if (this.voices >= this.maxVoices) return false;
    this.voices += 1;
    return true;
  }

  _releaseVoice(node, when) {
    const wait = Math.max(0.05, (when - this.ctx.currentTime) * 1000 + 40);
    setTimeout(() => {
      this.voices = Math.max(0, this.voices - 1);
      try { node.disconnect(); } catch { /* already gone */ }
    }, wait);
  }

  _stopAfter(node, end) {
    const stopAt = end + 0.02;
    try { node.stop(stopAt); } catch { /* already stopped */ }
  }

  _route(node, sendAmt) {
    node.connect(this.dry);
    if (sendAmt > 0) {
      const send = this.ctx.createGain();
      send.gain.value = sendAmt;
      node.connect(send);
      send.connect(this.wet);
    }
  }

  cello(freq, t, dur, vel, marcato) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(marcato ? 900 : 480, t);
    filter.Q.value = 1.3;
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 280;
    body.Q.value = 1.4;
    body.gain.value = 2.2;
    const attack = Math.max(MIN_ATTACK, marcato ? 0.02 : 0.09);
    const env = envGain(ctx, mix, t, vel, attack, Math.max(0.02, dur - attack - 0.12), 0.12);
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator();
      o.type = i === 1 ? 'triangle' : 'sawtooth';
      o.frequency.setValueAtTime(freq, t);
      o.detune.value = (i - 0.5) * 7;
      const og = ctx.createGain();
      og.gain.value = i === 1 ? 0.22 : 0.14;
      o.connect(og);
      og.connect(filter);
      o.start(t);
      this._stopAfter(o, env.end);
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = marcato ? 6.1 : 4.8;
    const lg = ctx.createGain();
    lg.gain.value = marcato ? 1.6 : 2.6;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start(t);
    this._stopAfter(lfo, env.end);
    filter.connect(body);
    body.connect(env.node);
    this._route(mix, 0.28);
    this._releaseVoice(mix, env.end + 0.04);
  }

  violin(freq, t, dur, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, t);
    filter.frequency.linearRampToValueAtTime(2600, t + 0.25);
    const env = envGain(ctx, mix, t, vel, 0.2, Math.max(0.05, dur - 0.4), 0.22);
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(freq, t);
      o.detune.value = (i - 0.5) * 8;
      const og = ctx.createGain();
      og.gain.value = 0.1;
      o.connect(og);
      og.connect(filter);
      o.start(t);
      this._stopAfter(o, env.end);
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.5;
    const lg = ctx.createGain();
    lg.gain.value = 3.4;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start(t);
    this._stopAfter(lfo, env.end);
    filter.connect(env.node);
    this._route(mix, 0.34);
    this._releaseVoice(mix, env.end + 0.04);
  }

  horn(freq, t, dur, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.exponentialRampToValueAtTime(1750, t + 0.09);
    filter.frequency.exponentialRampToValueAtTime(780, t + dur);
    filter.Q.value = 0.9;
    const env = envGain(ctx, mix, t, vel, 0.05, Math.max(0.04, dur - 0.16), 0.14);
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(freq, t);
    o2.detune.value = 6;
    const m1 = ctx.createGain();
    m1.gain.value = 0.16;
    const m2 = ctx.createGain();
    m2.gain.value = 0.05;
    o1.connect(m1);
    o2.connect(m2);
    m1.connect(filter);
    m2.connect(filter);
    filter.connect(env.node);
    o1.start(t);
    o2.start(t);
    this._stopAfter(o1, env.end);
    this._stopAfter(o2, env.end);
    this._route(mix, 0.3);
    this._releaseVoice(mix, env.end + 0.04);
  }

  timpani(t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(92, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.28);
    const env = envGain(ctx, mix, t, vel, MIN_ATTACK, 0.04, 0.55);
    o.connect(env.node);
    const noise = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    noise.buffer = buf;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(SILENCE, t);
    ng.gain.exponentialRampToValueAtTime(Math.max(0.0002, vel * 0.22), t + MIN_ATTACK);
    ng.gain.exponentialRampToValueAtTime(SILENCE, t + 0.12);
    const nf = ctx.createBiquadFilter();
    nf.type = 'lowpass';
    nf.frequency.value = 280;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(mix);
    o.start(t);
    noise.start(t);
    this._stopAfter(o, env.end);
    noise.stop(t + 0.16);
    this._route(mix, 0.42);
    this._releaseVoice(mix, env.end + 0.04);
  }

  snare(t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const noise = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.1);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * ((1 - i / len) ** 1.4);
    noise.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    f.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(SILENCE, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vel), t + MIN_ATTACK);
    g.gain.exponentialRampToValueAtTime(SILENCE, t + 0.1);
    noise.connect(f);
    f.connect(g);
    g.connect(mix);
    noise.start(t);
    noise.stop(t + 0.13);
    this._route(mix, 0.26);
    this._releaseVoice(mix, t + 0.18);
  }

  cymbal(t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const noise = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.7);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * ((1 - i / len) ** 0.7);
    noise.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 4200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(SILENCE, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vel), t + 0.04);
    g.gain.exponentialRampToValueAtTime(SILENCE, t + 0.68);
    noise.connect(f);
    f.connect(g);
    g.connect(mix);
    noise.start(t);
    noise.stop(t + 0.72);
    this._route(mix, 0.46);
    this._releaseVoice(mix, t + 0.78);
  }

  harp(freq, t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 2, t);
    const env = envGain(ctx, mix, t, vel, MIN_ATTACK, 0.02, 0.42);
    const g2 = ctx.createGain();
    g2.gain.value = 0.12;
    o.connect(env.node);
    o2.connect(g2);
    g2.connect(env.node);
    o.start(t);
    o2.start(t);
    this._stopAfter(o, env.end);
    this._stopAfter(o2, env.end);
    this._route(mix, 0.34);
    this._releaseVoice(mix, env.end + 0.04);
  }

  celesta(freq, t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 3.01, t);
    const env = envGain(ctx, mix, t, vel, MIN_ATTACK, 0.03, 0.5);
    const hi = ctx.createGain();
    hi.gain.value = 0.14;
    o.connect(env.node);
    o2.connect(hi);
    hi.connect(env.node);
    o.start(t);
    o2.start(t);
    this._stopAfter(o, env.end);
    this._stopAfter(o2, env.end);
    this._route(mix, 0.38);
    this._releaseVoice(mix, env.end + 0.04);
  }
}
