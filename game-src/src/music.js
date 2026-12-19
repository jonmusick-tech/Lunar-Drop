const midiHz = (n) => 440 * (2 ** ((n - 69) / 12));

function makeHallIR(ctx, seconds = 2.4) {
  const rate = ctx.sampleRate;
  const len = Math.max(1, Math.floor(rate * seconds));
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = ((1 - t) ** 2.15) * Math.exp(-1.85 * t);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      data[i] = lp * env * (ch === 0 ? 1 : 0.9);
    }
    const taps = ch === 0
      ? [[0.011, 0.42], [0.019, 0.28], [0.031, 0.2], [0.047, 0.14], [0.073, 0.09]]
      : [[0.013, 0.38], [0.023, 0.26], [0.037, 0.18], [0.053, 0.12], [0.081, 0.08]];
    for (const [delay, amp] of taps) {
      const idx = Math.min(len - 1, Math.floor(delay * rate));
      data[idx] += amp;
    }
  }
  return buf;
}

function envGain(ctx, dest, t, peak, attack, hold, release) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + Math.max(0.012, attack));
  g.gain.setValueAtTime(Math.max(0.0002, peak), t + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
  g.connect(dest);
  return g;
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
    this.lookAhead = 0.18;
    this.voices = 0;
    this.maxVoices = 28;

    this.out = ctx.createGain();
    this.out.gain.value = 0.0001;
    this.dry = ctx.createGain();
    this.dry.gain.value = 0.78;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.46;
    this.hall = ctx.createConvolver();
    this.hall.buffer = makeHallIR(ctx, 2.45);
    this.eqLow = ctx.createBiquadFilter();
    this.eqLow.type = 'lowshelf';
    this.eqLow.frequency.value = 180;
    this.eqLow.gain.value = 2.4;
    this.eqHigh = ctx.createBiquadFilter();
    this.eqHigh.type = 'highshelf';
    this.eqHigh.frequency.value = 4200;
    this.eqHigh.gain.value = 1.1;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -18;
    this.comp.knee.value = 18;
    this.comp.ratio.value = 2.4;
    this.comp.attack.value = 0.012;
    this.comp.release.value = 0.22;

    this.dry.connect(this.eqLow);
    this.wet.connect(this.hall);
    this.hall.connect(this.eqLow);
    this.eqLow.connect(this.eqHigh);
    this.eqHigh.connect(this.comp);
    this.comp.connect(this.out);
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
    const audible = this.musicMuted ? 0.0001 : 0.22 * Math.max(0.0001, this.fade);
    this.out.gain.setTargetAtTime(audible, t, 0.08);
  }

  _makeBed(kind) {
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = kind === 'cello' ? 520 : kind === 'violin' ? 2400 : 1400;
    filter.Q.value = kind === 'cello' ? 1.1 : 0.7;
    const mix = ctx.createGain();
    mix.gain.value = 1;
    const oscs = [];
    const voices = kind === 'pad' ? 3 : 4;
    for (let i = 0; i < voices; i++) {
      const o = ctx.createOscillator();
      o.type = kind === 'pad' ? 'sine' : (i % 2 === 0 ? 'sawtooth' : 'triangle');
      o.frequency.value = 110;
      o.detune.value = (i - (voices - 1) / 2) * (kind === 'violin' ? 9 : 7);
      const g = ctx.createGain();
      g.gain.value = kind === 'pad' ? 0.18 : 0.12;
      o.connect(g);
      g.connect(mix);
      o.start();
      oscs.push(o);
    }
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = kind === 'violin' ? 5.4 : 4.6;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = kind === 'pad' ? 2.2 : 5.5;
    lfo.connect(lfoGain);
    for (const o of oscs) lfoGain.connect(o.frequency);
    lfo.start();
    mix.connect(filter);
    filter.connect(gain);
    gain.connect(this.dry);
    const send = ctx.createGain();
    send.gain.value = kind === 'pad' ? 0.7 : 0.42;
    gain.connect(send);
    send.connect(this.wet);
    return { oscs, gain, filter, lfo, lfoGain, notes: [50, 57, 62] };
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
      set(this.bed.cello, [38, 45, 50], 0.11, 680, 6.2);
      set(this.bed.violin, [62, 69, 74], 0.07, 2800, 6.4);
      set(this.bed.pad, [50, 57, 65], 0.03, 1200, 3.2);
    } else if (state === 'cruise') {
      this.targetBpm = 84;
      set(this.bed.cello, [38, 45, 50], 0.1, 540, 4.8);
      set(this.bed.violin, [62, 66, 69], 0.09, 2300, 5.3);
      set(this.bed.pad, [50, 57, 62], 0.045, 1100, 3.4);
    } else if (state === 'docked') {
      this.targetBpm = 68;
      set(this.bed.cello, [41, 48, 53], 0.07, 480, 4.2);
      set(this.bed.violin, [65, 68, 72], 0.045, 1900, 4.8);
      set(this.bed.pad, [53, 60, 65], 0.07, 980, 2.8);
    } else {
      this.targetBpm = 72;
      set(this.bed.cello, [38, 45, 50], 0.08, 500, 4.4);
      set(this.bed.violin, [62, 69, 74], 0.06, 2100, 5.0);
      set(this.bed.pad, [50, 57, 65], 0.06, 1050, 3.0);
    }
  }

  _updateBeds(now) {
    const swell = 0.92 + Math.sin(now * 0.35) * 0.08;
    this.bed.violin.gain.gain.setTargetAtTime(
      (this.state === 'cruise' ? 0.09 : this.state === 'combat' ? 0.07 : 0.05) * swell * this.fade,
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
    if (s % 4 === 0) this.cello(midiHz(cello[(bar * 4 + s / 4) % cello.length]), t, stepDur * 3.6, 0.11, false);
    const horn = [
      [0, 62, 6], [8, 69, 6], [16, 65, 4], [22, 64, 3], [26, 62, 8],
      [36, 57, 4], [40, 62, 6], [48, 69, 4], [52, 72, 6], [60, 69, 4],
    ];
    for (const [at, note, len] of horn) {
      if (at === step) this.horn(midiHz(note), t, stepDur * len, 0.09);
    }
    if (s === 0 && bar % 2 === 0) this.timpani(t, 0.1);
    if (s % 2 === 0) this.harp(midiHz([74, 77, 81, 77, 74, 69, 72, 77][(s / 2 + bar) % 8]), t, 0.07);
    if (s === 0) this.violin(midiHz([69, 72, 74, 77][bar % 4]), t, stepDur * 14, 0.05);
  }

  _cruiseStep(s, bar, t, stepDur) {
    const roots = [38, 38, 41, 36, 38, 43, 41, 36];
    if (s % 2 === 0) this.cello(midiHz(roots[(bar + Math.floor(s / 8)) % roots.length]), t, stepDur * 1.8, 0.1, false);
    if (s === 0) this.violin(midiHz([69, 72, 74, 72][bar % 4]), t, stepDur * 15, 0.055);
    const hornLine = [62, 0, 69, 0, 65, 64, 62, 0, 57, 0, 62, 65, 69, 0, 72, 69];
    const hn = hornLine[s];
    if (hn) this.horn(midiHz(hn), t, stepDur * (s % 4 === 0 ? 3.2 : 1.6), 0.085);
    if (s === 0) this.timpani(t, 0.08);
    if (s === 8 && bar % 2 === 1) this.timpani(t, 0.05);
    if (s % 4 === 2) this.harp(midiHz(74 + ((bar + s) % 5)), t, 0.045);
  }

  _combatStep(s, bar, t, stepDur) {
    const ost = [38, 38, 45, 38, 41, 38, 36, 33, 38, 38, 45, 41, 43, 41, 36, 33];
    this.cello(midiHz(ost[s]), t, stepDur * 0.82, 0.12, true);
    if (s === 0 || s === 8) this.horn(midiHz(s === 0 ? 62 : 65), t, stepDur * 1.4, 0.11);
    if (s === 4 || s === 12) this.horn(midiHz(69), t, stepDur * 1.1, 0.1);
    if (s === 0) this.timpani(t, 0.14);
    if (s === 6 || s === 14) this.timpani(t, 0.08);
    if (s % 2 === 1) this.snare(t, 0.035 + (s === 15 ? 0.03 : 0));
    if (s === 0 && bar % 2 === 0) this.cymbal(t, 0.05);
    if (s === 0) this.violin(midiHz(74 + (bar % 3)), t, stepDur * 7, 0.05);
    if (s === 8) this.violin(midiHz(77 - (bar % 2)), t, stepDur * 7, 0.048);
  }

  _dockedStep(s, bar, t, stepDur) {
    if (s === 0) this.cello(midiHz([41, 41, 36, 43][bar % 4]), t, stepDur * 14, 0.08, false);
    if (s === 0) this.violin(midiHz([65, 68, 67, 72][bar % 4]), t, stepDur * 15, 0.035);
    const harp = [72, 77, 80, 77, 72, 68, 72, 75];
    if (s % 2 === 0) this.harp(midiHz(harp[(s / 2 + bar) % harp.length]), t, 0.05);
    if (s === 4 || s === 12) this.celesta(midiHz(84 + (bar % 3)), t, 0.04);
    if (s === 0 && bar % 4 === 0) this.horn(midiHz(60), t, stepDur * 10, 0.045);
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
    body.gain.value = 4;
    const attack = marcato ? 0.018 : 0.09;
    const g = envGain(ctx, mix, t, vel, attack, Math.max(0.02, dur - attack - 0.12), 0.12);
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator();
      o.type = i === 1 ? 'triangle' : 'sawtooth';
      o.frequency.setValueAtTime(freq, t);
      o.detune.value = (i - 1) * 8;
      const og = ctx.createGain();
      og.gain.value = i === 1 ? 0.34 : 0.22;
      o.connect(og);
      og.connect(filter);
      o.start(t);
      o.stop(t + dur + 0.16);
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = marcato ? 6.1 : 4.8;
    const lg = ctx.createGain();
    lg.gain.value = marcato ? 2.4 : 4.2;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start(t);
    lfo.stop(t + dur + 0.16);
    filter.connect(body);
    body.connect(g);
    this._route(mix, 0.38);
    this._releaseVoice(mix, t + dur + 0.2);
  }

  violin(freq, t, dur, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, t);
    filter.frequency.linearRampToValueAtTime(2600, t + 0.25);
    const g = envGain(ctx, mix, t, vel, 0.2, Math.max(0.05, dur - 0.4), 0.22);
    for (let i = 0; i < 4; i++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(freq, t);
      o.detune.value = (i - 1.5) * 10;
      const og = ctx.createGain();
      og.gain.value = 0.16;
      o.connect(og);
      og.connect(filter);
      o.start(t);
      o.stop(t + dur + 0.28);
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.5;
    const lg = ctx.createGain();
    lg.gain.value = 6;
    lfo.connect(lg);
    lg.connect(filter.frequency);
    lfo.start(t);
    lfo.stop(t + dur + 0.28);
    filter.connect(g);
    this._route(mix, 0.5);
    this._releaseVoice(mix, t + dur + 0.3);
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
    const g = envGain(ctx, mix, t, vel, 0.05, Math.max(0.04, dur - 0.16), 0.14);
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator();
    o2.type = 'square';
    o2.frequency.setValueAtTime(freq, t);
    o2.detune.value = 6;
    const m1 = ctx.createGain();
    m1.gain.value = 0.28;
    const m2 = ctx.createGain();
    m2.gain.value = 0.08;
    o1.connect(m1);
    o2.connect(m2);
    m1.connect(filter);
    m2.connect(filter);
    filter.connect(g);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.18);
    o2.stop(t + dur + 0.18);
    this._route(mix, 0.44);
    this._releaseVoice(mix, t + dur + 0.22);
  }

  timpani(t, vel) {
    if (!this._canVoice()) return;
    const ctx = this.ctx;
    const mix = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(92, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.28);
    const g = envGain(ctx, mix, t, vel, 0.008, 0.04, 0.55);
    o.connect(g);
    const noise = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    noise.buffer = buf;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(vel * 0.35, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    const nf = ctx.createBiquadFilter();
    nf.type = 'lowpass';
    nf.frequency.value = 280;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(mix);
    o.start(t);
    noise.start(t);
    o.stop(t + 0.7);
    noise.stop(t + 0.14);
    this._route(mix, 0.72);
    this._releaseVoice(mix, t + 0.75);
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
    g.gain.setValueAtTime(vel, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    noise.connect(f);
    f.connect(g);
    g.connect(mix);
    noise.start(t);
    noise.stop(t + 0.11);
    this._route(mix, 0.4);
    this._releaseVoice(mix, t + 0.16);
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
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.68);
    noise.connect(f);
    f.connect(g);
    g.connect(mix);
    noise.start(t);
    noise.stop(t + 0.72);
    this._route(mix, 0.8);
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
    const g = envGain(ctx, mix, t, vel, 0.006, 0.02, 0.42);
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    o.start(t);
    o2.start(t);
    o.stop(t + 0.5);
    o2.stop(t + 0.5);
    this._route(mix, 0.55);
    this._releaseVoice(mix, t + 0.55);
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
    const g = envGain(ctx, mix, t, vel, 0.004, 0.03, 0.5);
    const hi = ctx.createGain();
    hi.gain.value = 0.22;
    o.connect(g);
    o2.connect(hi);
    hi.connect(g);
    o.start(t);
    o2.start(t);
    o.stop(t + 0.58);
    o2.stop(t + 0.58);
    this._route(mix, 0.62);
    this._releaseVoice(mix, t + 0.62);
  }
}
