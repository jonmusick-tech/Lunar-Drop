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
    this._bindKeys();
    this._bindMouse();
    this._bindTouch();
  }

  consume() {
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.missileQueued = false;
    this.pressed.clear();
    this.touchPressed.clear();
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
    });
  }

  _uiTarget(target) {
    return target && target.closest && target.closest('button, a, input, .stick, #terminal, #map-screen, #menu, #help, #pause-screen');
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
    window.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindTouch() {
    const left = document.getElementById('stick-left');
    const right = document.getElementById('stick-right');
    if (left) this._stick(left, this.stickL);
    if (right) this._stick(right, this.stickR);
    document.querySelectorAll('[data-touch]').forEach((btn) => {
      const name = btn.dataset.touch;
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.touchHeld.add(name);
        this.touchPressed.add(name);
      };
      const up = (e) => {
        e.preventDefault();
        this.touchHeld.delete(name);
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', (e) => {
        if (e.pressure === 0) up(e);
      });
    });
  }

  _stick(el, target) {
    const knob = el.querySelector('.knob');
    let pid = null;
    const apply = (e) => {
      const r = el.getBoundingClientRect();
      let x = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.38);
      let y = (e.clientY - (r.top + r.height / 2)) / (r.height * 0.38);
      const m = Math.hypot(x, y) || 1;
      if (m > 1) {
        x /= m;
        y /= m;
      }
      target.x = x;
      target.y = y;
      if (knob) knob.style.transform = `translate(${x * 32}px, ${y * 32}px)`;
    };
    const end = (e) => {
      if (pid !== null && e.pointerId !== pid) return;
      pid = null;
      target.x = 0;
      target.y = 0;
      if (knob) knob.style.transform = 'translate(0px, 0px)';
    };
    el.addEventListener('pointerdown', (e) => {
      pid = e.pointerId;
      el.setPointerCapture(pid);
      apply(e);
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId === pid) apply(e);
    });
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
}
