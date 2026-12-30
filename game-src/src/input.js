export function prefersTouchUi() {
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const fine = typeof matchMedia === 'function' && matchMedia('(pointer: fine)').matches;
  const points = navigator.maxTouchPoints || 0;
  const width = window.innerWidth || 0;
  const height = window.innerHeight || 0;
  if (width >= 1100 && !coarse) return false;
  const narrow = Math.min(width, height) <= 820 || width <= 900;
  if (coarse) return true;
  if (narrow && (points > 0 || !fine)) return true;
  if (width <= 900) return true;
  return false;
}

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.fireHeld = false;
    this.missileQueued = false;
    this.stickL = { x: 0, y: 0 };
    this.stickR = { x: 0, y: 0 };
    this.touchHeld = new Set();
    this.touchPressed = new Set();
    this.tractorLatch = false;
    this._tractorDownAt = 0;
    this.tiltOn = false;
    this.tiltYaw = 0;
    this.tiltPitch = 0;
    this._tiltNeutral = null;
    this._tiltSample = null;
    this._tiltFiltX = 0;
    this._tiltFiltY = 0;
    this._orientHandler = (e) => this._onOrient(e);
    this.canLock = () => false;
    this.onTouchUsed = null;
    this._bindKeys();
    this._bindMouse();
    this._bindGuards();
    this._bindTouch();
  }

  consume() {
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.missileQueued = false;
    this.pressed.clear();
    this.touchPressed.clear();
  }

  _scrollUi(target) {
    return Boolean(target && target.closest && target.closest('#terminal, #map-screen, #help, #menu, #howto, #pause-screen, .modal'));
  }

  _controlTarget(target) {
    return Boolean(target && target.closest && target.closest(
      'button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, #weapon-bar, #map-screen, #terminal, #help, #menu, #pause-screen, .touch-actions',
    ));
  }

  _uiTarget(target) {
    return Boolean(target && target.closest && target.closest(
      'button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, .stick, .stick-zone, .look-zone, .touch-actions, #touch, #weapon-bar, #terminal, #map-screen, #menu, #help, #pause-screen',
    ));
  }

  _bindKeys() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      this.pressed.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.fireHeld = false;
      this.tractorLatch = false;
      this.touchHeld.clear();
      this.stickL.x = 0;
      this.stickL.y = 0;
      this.stickR.x = 0;
      this.stickR.y = 0;
    });
  }

  _bindGuards() {
    const block = (e) => {
      if (this._scrollUi(e.target)) return;
      e.preventDefault();
    };
    window.addEventListener('contextmenu', block);
    window.addEventListener('selectstart', block);
    window.addEventListener('dragstart', block);
    const flightTouch = (e) => {
      if (this._scrollUi(e.target) || this._controlTarget(e.target)) return;
      const t = e.target;
      if (!t) return;
      if (t === this.canvas || t.closest?.('#c, #touch, .stick, .stick-zone, .look-zone')) {
        if (e.cancelable) e.preventDefault();
      }
    };
    window.addEventListener('touchstart', flightTouch, { passive: false });
    window.addEventListener('touchmove', flightTouch, { passive: false });
    window.addEventListener('gesturestart', (e) => {
      if (this._controlTarget(e.target) || this._scrollUi(e.target)) return;
      e.preventDefault();
    });
  }

  _bindMouse() {
    window.addEventListener('mousedown', (e) => {
      if (this._uiTarget(e.target)) return;
      if (e.button === 0) {
        this.fireHeld = true;
        if (this.canLock() && document.pointerLockElement !== this.canvas) {
          this.canvas.requestPointerLock();
          this.fireHeld = false;
        }
      }
      if (e.button === 2) this.missileQueued = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.fireHeld = false;
    });
    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === this.canvas) {
        this.mouseDX += e.movementX || 0;
        this.mouseDY += e.movementY || 0;
      }
    });
  }

  _markTouchUsed() {
    if (typeof this.onTouchUsed === 'function') this.onTouchUsed();
  }

  _bindTouch() {
    const zone = document.getElementById('stick-zone');
    const stick = document.getElementById('stick-left');
    if (zone && stick) this._moveStick(zone, stick);
    const look = document.getElementById('look-zone');
    if (look) this._lookPad(look);
    document.querySelectorAll('[data-touch]').forEach((btn) => {
      const name = btn.dataset.touch;
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        try { btn.setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
        btn.classList.add('held');
        this.touchHeld.add(name);
        this.touchPressed.add(name);
        if (name === 'tractor') this._tractorDownAt = performance.now();
        this._markTouchUsed();
      };
      const release = (e, allowToggle) => {
        e.preventDefault();
        btn.classList.remove('held');
        this.touchHeld.delete(name);
        if (name === 'tractor') {
          const heldMs = performance.now() - (this._tractorDownAt || 0);
          if (allowToggle && heldMs < 280) this.tractorLatch = !this.tractorLatch;
          else if (!allowToggle || heldMs >= 280) this.tractorLatch = false;
        }
      };
      const up = (e) => release(e, true);
      const cancel = (e) => release(e, false);
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', cancel);
      btn.addEventListener('lostpointercapture', () => {
        btn.classList.remove('held');
        this.touchHeld.delete(name);
      });
    });
  }

  _moveStick(zone, stick) {
    const knob = stick.querySelector('.knob');
    zone.setAttribute('draggable', 'false');
    stick.setAttribute('draggable', 'false');
    if (knob) knob.setAttribute('draggable', 'false');

    let active = false;
    let pid = null;
    let touchId = null;
    let originX = 0;
    let originY = 0;

    const radius = () => Math.max(42, stick.getBoundingClientRect().width * 0.36);

    const restick = () => {
      stick.classList.remove('active');
      stick.style.left = '';
      stick.style.top = '';
      stick.style.right = '';
      stick.style.bottom = '';
      if (knob) knob.style.transform = 'translate(0px, 0px)';
    };

    const place = (clientX, clientY) => {
      const zr = zone.getBoundingClientRect();
      const size = stick.getBoundingClientRect().width || 156;
      const half = size / 2;
      const left = Math.min(Math.max(clientX - zr.left, half + 6), zr.width - half - 6);
      const top = Math.min(Math.max(clientY - zr.top, half + 6), zr.height - half - 6);
      stick.style.left = `${left - half}px`;
      stick.style.top = `${top - half}px`;
      stick.style.right = 'auto';
      stick.style.bottom = 'auto';
    };

    const applyPoint = (clientX, clientY) => {
      const r = radius();
      let x = (clientX - originX) / r;
      let y = (clientY - originY) / r;
      const m = Math.hypot(x, y) || 1;
      if (m > 1) {
        x /= m;
        y /= m;
      }
      this.stickL.x = x;
      this.stickL.y = y;
      if (knob) knob.style.transform = `translate(${x * r * 0.72}px, ${y * r * 0.72}px)`;
    };

    const touchById = (list) => {
      if (!list) return null;
      if (touchId === null) return list[0] || null;
      for (let i = 0; i < list.length; i++) {
        if (list[i].identifier === touchId) return list[i];
      }
      return null;
    };

    const begin = (clientX, clientY) => {
      active = true;
      originX = clientX;
      originY = clientY;
      stick.classList.add('active');
      place(clientX, clientY);
      applyPoint(clientX, clientY);
      this._markTouchUsed();
    };

    const finish = () => {
      if (!active) return;
      active = false;
      pid = null;
      touchId = null;
      this.stickL.x = 0;
      this.stickL.y = 0;
      restick();
    };

    const onPointerDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (active) {
        if (pid === null) pid = e.pointerId;
        return;
      }
      pid = e.pointerId;
      try { zone.setPointerCapture(pid); } catch { /* capture is optional */ }
      begin(e.clientX, e.clientY);
    };

    const onPointerMove = (e) => {
      if (!active) return;
      if (pid !== null && e.pointerId !== pid) return;
      applyPoint(e.clientX, e.clientY);
    };

    const onPointerUp = (e) => {
      if (!active) return;
      if (pid !== null && e.pointerId !== pid) return;
      finish();
    };

    const onTouchStart = (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      if (active) {
        if (touchId === null) touchId = t.identifier;
        return;
      }
      touchId = t.identifier;
      begin(t.clientX, t.clientY);
    };

    const onTouchMove = (e) => {
      if (!active) return;
      if (e.cancelable) e.preventDefault();
      const t = touchById(e.touches) || touchById(e.changedTouches);
      if (t) applyPoint(t.clientX, t.clientY);
    };

    const onTouchEnd = (e) => {
      if (!active) return;
      if (touchId === null) return;
      if (touchById(e.touches)) return;
      finish();
    };

    zone.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    zone.addEventListener('touchstart', onTouchStart, { passive: false });
    zone.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    zone.addEventListener('dragstart', (e) => e.preventDefault());
  }

  _lookPad(look) {
    let pid = null;
    let lastX = 0;
    let lastY = 0;
    const start = (e) => {
      if (pid !== null) return;
      if (e.target.closest && e.target.closest('button, .touch-actions')) return;
      e.preventDefault();
      pid = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      try { look.setPointerCapture(pid); } catch { /* capture is optional */ }
      look.classList.add('active');
      this._markTouchUsed();
    };
    const move = (e) => {
      if (e.pointerId !== pid) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      this.mouseDX += dx * 1.15;
      this.mouseDY += dy * 1.15;
      this.stickR.x = Math.max(-1, Math.min(1, dx / 18));
      this.stickR.y = Math.max(-1, Math.min(1, dy / 18));
    };
    const end = (e) => {
      if (pid !== null && e.pointerId !== pid) return;
      pid = null;
      this.stickR.x = 0;
      this.stickR.y = 0;
      look.classList.remove('active');
    };
    look.addEventListener('pointerdown', start);
    look.addEventListener('pointermove', move);
    look.addEventListener('pointerup', end);
    look.addEventListener('pointercancel', end);
    look.addEventListener('lostpointercapture', (e) => {
      if (pid !== null && e.pointerId === pid) end(e);
    });
  }

  _screenTilt(beta, gamma) {
    const raw = (screen.orientation && Number.isFinite(screen.orientation.angle))
      ? screen.orientation.angle
      : (Number.isFinite(window.orientation) ? window.orientation : 0);
    const angle = ((raw % 360) + 360) % 360;
    if (angle === 90) return { x: beta, y: -gamma };
    if (angle === 270) return { x: -beta, y: gamma };
    if (angle === 180) return { x: -gamma, y: -beta };
    return { x: gamma, y: beta };
  }

  _onOrient(e) {
    if (!this.tiltOn || e.beta == null || e.gamma == null) return;
    const mapped = this._screenTilt(e.beta, e.gamma);
    if (!this._tiltNeutral) this._tiltNeutral = mapped;
    this._tiltSample = mapped;
  }

  updateTilt(dt) {
    // Tilt only writes yaw/pitch. MOVE stick axes stay owned by the touch joystick.
    if (!this.tiltOn || !this._tiltNeutral || !this._tiltSample) {
      this.tiltYaw = 0;
      this.tiltPitch = 0;
      return;
    }
    const wrap = (v) => ((v + 540) % 360) - 180;
    const dead = 4.5;
    const span = 22;
    const applyDead = (v) => {
      const a = Math.abs(v);
      if (a <= dead) return 0;
      return Math.sign(v) * Math.min(1, (a - dead) / span);
    };
    const tx = applyDead(wrap(this._tiltSample.x - this._tiltNeutral.x));
    const ty = applyDead(wrap(this._tiltSample.y - this._tiltNeutral.y));
    const k = 1 - Math.exp(-8 * Math.min(0.05, Math.max(0.001, dt || 0.016)));
    this._tiltFiltX += (tx - this._tiltFiltX) * k;
    this._tiltFiltY += (ty - this._tiltFiltY) * k;
    this.tiltYaw = this._tiltFiltX;
    this.tiltPitch = this._tiltFiltY;
  }

  async setTilt(on) {
    if (!on) {
      this.tiltOn = false;
      this.tiltYaw = 0;
      this.tiltPitch = 0;
      this._tiltNeutral = null;
      this._tiltSample = null;
      this._tiltFiltX = 0;
      this._tiltFiltY = 0;
      window.removeEventListener('deviceorientation', this._orientHandler);
      return { ok: true, on: false };
    }
    const DOE = window.DeviceOrientationEvent;
    if (!DOE) return { ok: false, reason: 'unavailable' };
    if (typeof DOE.requestPermission === 'function') {
      try {
        const perm = await DOE.requestPermission();
        if (perm !== 'granted') return { ok: false, reason: 'denied' };
      } catch {
        return { ok: false, reason: 'denied' };
      }
    }
    this.tiltOn = true;
    this._tiltNeutral = null;
    this._tiltSample = null;
    this._tiltFiltX = 0;
    this._tiltFiltY = 0;
    window.addEventListener('deviceorientation', this._orientHandler);
    return { ok: true, on: true };
  }
}
