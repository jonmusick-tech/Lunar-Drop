export function prefersTouchUi() {
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const fine = typeof matchMedia === 'function' && matchMedia('(pointer: fine)').matches;
  const points = navigator.maxTouchPoints || 0;
  const narrow = Math.min(window.innerWidth || 0, window.innerHeight || 0) <= 820
    || (window.innerWidth || 0) <= 900;
  if (coarse) return true;
  if (narrow && (points > 0 || !fine)) return true;
  if ((window.innerWidth || 0) <= 900) return true;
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
    return Boolean(target && target.closest && target.closest('#terminal, #map-screen, #help, #menu'));
  }

  _uiTarget(target) {
    return Boolean(target && target.closest && target.closest(
      'button, a, input, .stick, .stick-zone, .look-zone, .touch-actions, #touch, #weapon-bar, #terminal, #map-screen, #menu, #help, #pause-screen',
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
      if (this._scrollUi(e.target)) return;
      const t = e.target;
      if (!t) return;
      if (t === this.canvas || t.closest?.('#c, #touch, #hud, .stick, .stick-zone, .look-zone, .touch-actions')) {
        if (e.cancelable) e.preventDefault();
      }
    };
    window.addEventListener('touchstart', flightTouch, { passive: false });
    window.addEventListener('touchmove', flightTouch, { passive: false });
    window.addEventListener('gesturestart', (e) => e.preventDefault());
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
        this._markTouchUsed();
      };
      const up = (e) => {
        e.preventDefault();
        btn.classList.remove('held');
        this.touchHeld.delete(name);
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('lostpointercapture', () => {
        btn.classList.remove('held');
        this.touchHeld.delete(name);
      });
    });
  }

  _moveStick(zone, stick) {
    const knob = stick.querySelector('.knob');
    let pid = null;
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

    const apply = (e) => {
      const r = radius();
      let x = (e.clientX - originX) / r;
      let y = (e.clientY - originY) / r;
      const m = Math.hypot(x, y) || 1;
      if (m > 1) {
        x /= m;
        y /= m;
      }
      this.stickL.x = x;
      this.stickL.y = y;
      if (knob) knob.style.transform = `translate(${x * r * 0.72}px, ${y * r * 0.72}px)`;
    };

    const end = (e) => {
      if (pid !== null && e.pointerId !== pid) return;
      pid = null;
      this.stickL.x = 0;
      this.stickL.y = 0;
      restick();
    };

    const start = (e) => {
      if (pid !== null) return;
      e.preventDefault();
      e.stopPropagation();
      pid = e.pointerId;
      try { zone.setPointerCapture(pid); } catch { /* capture is optional */ }
      originX = e.clientX;
      originY = e.clientY;
      stick.classList.add('active');
      place(e.clientX, e.clientY);
      apply(e);
      this._markTouchUsed();
    };

    zone.addEventListener('pointerdown', start);
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId === pid) apply(e);
    });
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', (e) => {
      if (pid !== null && e.pointerId === pid) end(e);
    });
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
}
