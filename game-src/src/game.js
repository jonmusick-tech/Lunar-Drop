import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { AudioBus } from './audio.js';
import { Combat } from './combat.js';
import {
  BASE_BUY, BASE_SELL, CARGO_KEYS, COLONY_COUNT, DIFFICULTIES, GENESIS_BONUS_CREDITS, GENESIS_BONUS_SCORE,
  METERS, PLAY_RADIUS, UPGRADE_COST, WEAPONS, cargoSum, emptyCargo, loadDifficulty, radialDist, saveDifficulty,
} from './config.js';
import { DarkSideDefense } from './darkside.js';
import { EvaSequence } from './eva.js';
import { FX } from './particles.js';
import { HUD } from './hud.js';
import { Input, prefersTouchUi } from './input.js';
import { clamp } from './noise.js';
import { num, peekSave, writeSave } from './save.js';
import { Ship } from './ship.js';
import { Sites } from './sites.js';
import { createSky, installEnvironment } from './sky.js';
import { createTerrain } from './terrain.js';
import {
  loadQualityPref, nextQualityPref, qualityLabel, resolveQuality, saveQualityPref,
} from './quality.js';

const HOWTO_KEY = 'lunar-drop-2088-howto';

function haptic(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
  } catch {
    /* vibration is optional */
  }
}

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uStrength: { value: 0.78 },
    uTime: { value: 0 },
    uGrain: { value: 0 },
    uGrade: { value: 1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uTime;
    uniform float uGrain;
    uniform float uGrade;
    varying vec2 vUv;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec3 c = color.rgb;
      if (uGrade > 0.5) {
        c = (c - 0.5) * 1.08 + 0.5;
        c.r *= 1.04;
        c.b *= 1.06;
        float luma = dot(c, vec3(0.22, 0.67, 0.11));
        c = mix(vec3(luma), c, 1.12);
      }
      vec2 p = vUv * 2.0 - 1.0;
      float v = smoothstep(0.42, 1.22, dot(p, p));
      c *= mix(1.0, 1.0 - v * 0.66, uStrength);
      if (uGrain > 0.001) {
        float g = hash(vUv * vec2(1920.0, 1080.0) + uTime) - 0.5;
        c += g * uGrain;
      }
      gl_FragColor = vec4(c, color.a);
    }
  `,
};

const IDLE = {
  throttle: 0, strafe: 0, vertical: 0, boost: false,
  lookX: 0, lookY: 0, yawStick: 0, pitchStick: 0,
  fire: false, missile: false, tractor: false,
};

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = 'boot';
    this.ready = false;
    this.halt = false;
    this.paused = false;
    this.mapOpen = false;
    this.terminalOpen = false;
    this.helpOpen = false;
    this.howtoOpen = false;
    this.victoryOpen = false;
    this.victoryAck = false;
    this.evaActive = false;
    this.focusColony = null;
    this.focusHold = 0;
    this.wreckRespawnT = 8;
    this.time = 0;
    this.missionTime = 0;
    this.score = 0;
    this.highScore = 0;
    this.credits = 320;
    this.cargo = { ...emptyCargo(), o2: 6, water: 2, meds: 2 };
    this.upgrades = { thrusters: 0, armor: 0, shields: 0, weapons: 0, cargo: 0, tractor: 0 };
    this.missiles = 8;
    this.difficultyId = loadDifficulty();
    this.difficulty = DIFFICULTIES[this.difficultyId];
    this.qualityPref = loadQualityPref();
    this.quality = resolveQuality(this.qualityPref);
    this.combatMode = false;
    this.combatCue = false;
    this.weapon = 1;
    this.empCd = 0;
    this.stats = { rescues: 0, revives: 0, kills: 0, salvage: 0, deliveries: 0, stabilized: 0, evas: 0 };
    this.cameraMode = 0;
    this.shake = 0;
    this.heat = 0;
    this.overheated = false;
    this.fireCd = 0;
    this.missileCd = 0;
    this.lock = null;
    this.waypointId = 'nyx';
    this.prompt = '';
    this.warning = '';
    this.hitFlash = 0;
    this.radioT = 6;
    this.saveT = 12;
    this.deathT = 0;
    this.pendingPad = null;
    this.pendingT = 0;
    this.docked = null;
    this.lastAgl = 20;
    this.glErrors = [];
    this.glCheck = 0;
    this.debugCtrl = null;
    this.debugMissile = false;
    this.touchOverride = null;
    this.touchHintOn = false;
    this.touchHintFade = 0;
    this._fwd = new THREE.Vector3();
    this._camPos = new THREE.Vector3(0, 40, 80);
    this._look = new THREE.Vector3();
    this._lookSmooth = new THREE.Vector3();
    this._desired = new THREE.Vector3();
    this._nose = new THREE.Vector3(0, 1.22, -2.55);
    this._heading = new THREE.Vector3(0, 0, -1);
    this._snapCam = false;
    this._lookReady = false;
    this.audio = new AudioBus();
    this.input = new Input(canvas);
    this.input.canLock = () => this.mode === 'fly' && !this.terminalOpen && !this.mapOpen && !this.helpOpen && !this.howtoOpen && !this.paused && !this.victoryOpen && !this.evaActive;
    this.input.onTouchUsed = () => {
      this.audio.unlock();
      this._fadeTouchHint();
    };
    const unlockAudio = () => this.audio.unlock();
    window.addEventListener('pointerdown', unlockAudio, true);
    window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
    window.addEventListener('keydown', unlockAudio, true);
    this.hud = new HUD(this);
    this._bindUi();
    this._syncTouchUi();
    const existing = peekSave();
    if (existing) this.highScore = num(existing.highScore, 0);
    this._refreshMenu();
  }

  _bindTap(el, fn) {
    if (!el) return;
    let last = 0;
    let lastPointer = 0;
    const fire = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      const now = performance.now();
      if (now - last < 450) return;
      last = now;
      fn(e);
    };
    el.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      lastPointer = performance.now();
      fire(e);
    });
    el.addEventListener('click', (e) => {
      if (performance.now() - lastPointer < 700) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      fire(e);
    });
  }

  _bindUi() {
    this._bindTap(document.getElementById('btn-launch'), () => this.startMission(false));
    this._bindTap(document.getElementById('btn-continue'), () => this.startMission(true));
    document.querySelectorAll('[data-diff]').forEach((btn) => {
      this._bindTap(btn, () => this.setDifficulty(btn.dataset.diff));
    });
    this._bindTap(document.getElementById('btn-combat'), () => this.toggleCombat());
    this._bindTap(document.getElementById('btn-cam'), () => this.cycleCamera());
    this._bindTap(document.getElementById('btn-map'), () => this.toggleMap());
    this._bindTap(document.getElementById('btn-tilt'), () => this.toggleTilt());
    this._bindTap(document.getElementById('btn-help'), () => {
      this.helpOpen = !this.helpOpen;
      this.hud.syncChrome(this);
    });
    this._bindTap(document.getElementById('btn-pause'), () => this.togglePause());
    this._bindTap(document.getElementById('btn-gfx'), () => this.cycleQuality());
    this._bindTap(document.getElementById('btn-quality'), () => this.cycleQuality());
    this._bindTap(document.getElementById('btn-howto-skip'), () => this.closeHowto(true));
    this._bindTap(document.getElementById('btn-howto-go'), () => this.closeHowto(true));
    this._bindTap(document.getElementById('btn-pause-help'), () => {
      this.paused = false;
      this.helpOpen = true;
      this.hud.syncChrome(this);
    });
    this._bindTap(document.getElementById('btn-pause-menu'), () => this.returnToMenu());
    this._bindTap(document.getElementById('help-close'), () => {
      this.helpOpen = false;
      this.hud.syncChrome(this);
    });
    this._bindTap(document.getElementById('map-close'), () => {
      this.mapOpen = false;
      this.hud.syncChrome(this);
    });
    this._bindTap(document.getElementById('btn-resume'), () => {
      this.paused = false;
      this.hud.syncChrome(this);
    });
    this._bindTap(document.getElementById('btn-freeroam'), () => {
      this.victoryOpen = false;
      this.victoryAck = true;
      this.hud.syncChrome(this);
      this.hud.toast('FREE ROAM — KEEP FLYING');
    });
    this._bindTap(document.getElementById('btn-new-mission'), () => {
      this.victoryOpen = false;
      this.victoryAck = false;
      this.startMission(false);
    });
    this._bindTap(document.getElementById('btn-touch'), () => {
      const on = document.body.classList.contains('touch-ui');
      this.touchOverride = !on;
      this._syncTouchUi();
    });
    document.querySelectorAll('[data-mute]').forEach((btn) => {
      this._bindTap(btn, () => {
        this.audio.unlock();
        this.audio.cycle();
        this.hud.syncChrome(this);
        this.hud.toast(this.audio.toastText());
      });
    });
    window.addEventListener('pagehide', () => this.saveGame());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.mode === 'fly' && !this.terminalOpen) {
        this.paused = true;
        this.hud.syncChrome(this);
        this.saveGame();
      }
    });
  }

  async boot() {
    const status = (text) => { document.getElementById('loader-status').textContent = text; };
    status('SCULPTING REGOLITH');
    await frame();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    this.terrain = createTerrain(this.quality);
    status('RAISING COLONY DOMES');
    await frame();
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: this.quality.id === 'high' || this.quality.id === 'ultra',
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality.pixelRatio));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;
    this.renderer.shadowMap.enabled = this.quality.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    if (this.quality.haze) this.scene.fog = new THREE.FogExp2(0x07090e, 0.00011);
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.2, 22000);
    this.sky = createSky(this.scene, this.quality);
    try {
      installEnvironment(this.renderer, this.scene);
    } catch {
      /* reflections are optional */
    }
    this.scene.add(this.terrain.abyss, this.terrain.mesh, this.terrain.rocks);
    this.sites = new Sites(this.scene, this.terrain);
    this.eva = new EvaSequence(this.scene);
    this.darkSide = new DarkSideDefense(this.scene);
    this.combat = new Combat(this.scene, this.sites.colonies);
    for (const e of this.combat.enemies) {
      e.y = this.terrain.heightAt(e.x, e.z) + (e.kind === 'drone' ? 24 : 12);
      e.mesh.position.set(e.x, e.y, e.z);
    }
    this.fx = new FX(this.scene);
    this.ship = new Ship();
    this.ship.upgrades = this.upgrades;
    this.ship.recompute(false);
    this.scene.add(this.ship.group);
    this.colonySnap = this.sites.colonies.map((c) => ({
      id: c.id, o2: c.o2, power: c.power, supplies: c.supplies, stock: { ...c.stock },
      failed: false, stabilized: false, plundered: false,
    }));
    this.wreckSnap = this.sites.wrecks.map((w) => ({
      id: w.id, ice: w.ice, loot: { ...w.loot }, x: w.x, z: w.z, kind: w.kind, name: w.name, darkSide: w.darkSide,
    }));
    this.applyDifficulty(this.difficultyId);
    this.placeShip(true);
    status('CALIBRATING LENSES');
    await frame();
    this._setupPost();
    window.addEventListener('resize', () => this._resize());
    window.addEventListener('orientationchange', () => {
      this._resize();
      if (this.mode === 'fly') {
        this.paused = true;
        this.hud.syncChrome(this);
      }
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => this._resize());
    }
    this.mode = 'menu';
    this.ready = true;
    document.getElementById('loader').hidden = true;
    document.getElementById('menu').hidden = false;
    this._refreshMenu();
    this._refreshQualityButtons();
    this.clock = new THREE.Clock();
    this._loop();
  }

  _setupPost() {
    const size = new THREE.Vector2();
    this.renderer.getSize(size);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(size, this.quality.bloomStrength, this.quality.bloomRadius, this.quality.bloomThreshold);
    this.bloom.enabled = this.quality.bloom;
    this.composer.addPass(this.bloom);
    this.gradePass = new ShaderPass(GradeShader);
    this.composer.addPass(this.gradePass);
    this.composer.addPass(new OutputPass());
    this._applyQualityLive();
  }

  _applyQualityLive() {
    const q = this.quality;
    const dpr = Math.min(window.devicePixelRatio || 1, q.pixelRatio);
    if (this.renderer) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.shadowMap.enabled = q.shadows;
      this.renderer.toneMappingExposure = q.id === 'low' ? 1.08 : 1.16;
    }
    if (this.composer) this.composer.setPixelRatio(dpr);
    if (this.bloom) {
      this.bloom.enabled = q.bloom;
      this.bloom.strength = q.bloomStrength;
      this.bloom.radius = q.bloomRadius;
      this.bloom.threshold = q.bloomThreshold;
    }
    if (this.gradePass) {
      this.gradePass.uniforms.uGrade.value = q.grade ? 1 : 0;
      this.gradePass.uniforms.uGrain.value = q.grain ? 0.035 : 0;
      this.gradePass.uniforms.uStrength.value = q.id === 'low' ? 0.62 : 0.8;
    }
    if (this.sky && this.sky.applyQuality) this.sky.applyQuality(q);
    if (this.fx) this.fx.setBudget(q.particles, q.dust);
    if (this.sites) this.sites.wreckLights = q.wreckLights;
    if (this.scene) this.scene.fog = q.haze ? new THREE.FogExp2(0x07090e, 0.00011) : null;
    this._refreshQualityButtons();
  }

  cycleQuality() {
    this.qualityPref = nextQualityPref(this.qualityPref);
    saveQualityPref(this.qualityPref);
    this.quality = resolveQuality(this.qualityPref);
    this._applyQualityLive();
    this._resize();
    this.hud.toast(`GRAPHICS ${qualityLabel(this.qualityPref, this.quality)}`);
  }

  _refreshQualityButtons() {
    const label = `GFX ${qualityLabel(this.qualityPref, this.quality)}`;
    const menuBtn = document.getElementById('btn-quality');
    const hudBtn = document.getElementById('btn-gfx');
    if (menuBtn) menuBtn.textContent = label;
    if (hudBtn) hudBtn.textContent = this.quality.label;
  }

  togglePause() {
    if (this.mode !== 'fly' || this.howtoOpen) return;
    this.paused = !this.paused;
    this.hud.syncChrome(this);
  }

  returnToMenu() {
    this.saveGame();
    this.paused = false;
    this.mapOpen = false;
    this.helpOpen = false;
    this.terminalOpen = false;
    this.howtoOpen = false;
    this.mode = 'menu';
    this.hud.setPlaying(false);
    this._refreshMenu();
    document.getElementById('menu').hidden = false;
  }

  closeHowto(mark) {
    this.howtoOpen = false;
    const el = document.getElementById('howto');
    if (el) el.hidden = true;
    if (mark) {
      try { localStorage.setItem(HOWTO_KEY, '1'); } catch { /* private mode */ }
    }
    this.hud.syncChrome(this);
  }

  _maybeShowHowto() {
    let seen = false;
    try { seen = localStorage.getItem(HOWTO_KEY) === '1'; } catch { seen = false; }
    const el = document.getElementById('howto');
    if (!el) return;
    if (seen) {
      el.hidden = true;
      this.howtoOpen = false;
      return;
    }
    const touch = document.body.classList.contains('touch-ui');
    const copy = document.getElementById('howto-copy');
    if (copy) {
      copy.innerHTML = touch
        ? '<p><b>MOVE</b> — drag the left stick to fly.</p><p><b>STEER</b> — drag the right side of the screen.</p><p><b>FIRE</b> — tap FIRE. Weapons 1–4 sit on the bar. TRACTOR pulls salvage.</p><p><b>MISSION</b> — follow the light beams, land on a glowing pad, stabilize 8 colonies.</p>'
        : '<p><b>MOVE</b> — WASD thrust and strafe. Mouse or arrows steer.</p><p><b>FIRE</b> — F or click. 1–4 select Pulse, Plasma, Missile, EMP. V is Combat Mode.</p><p><b>ALTITUDE</b> — Space climbs, Shift descends. E toggles hover.</p><p><b>MISSION</b> — follow the light beams, land on a glowing pad, stabilize 8 colonies.</p>';
    }
    el.hidden = false;
    this.howtoOpen = true;
  }

  _resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this._syncTouchUi();
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality.pixelRatio);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
  }

  _loop() {
    if (this.halt) return;
    requestAnimationFrame(() => this._loop());
    const dt = Math.min(0.05, Math.max(0, this.clock.getDelta() || 0));
    try {
      this.tick(dt);
    } catch (err) {
      this.halt = true;
      console.error(err);
      const loader = document.getElementById('loader');
      loader.hidden = false;
      loader.textContent = err && err.stack ? err.stack : String(err);
    }
  }

  tick(dt) {
    this.time += dt;
    this.input.updateTilt(dt);
    this._hotkeys();
    const sim = this.mode === 'fly' && !this.paused && !this.mapOpen && !this.terminalOpen && !this.helpOpen && !this.howtoOpen && !this.victoryOpen && !this.evaActive;
    const decay = this.mode === 'fly' && !this.paused && !this.helpOpen && !this.howtoOpen && !this.victoryOpen;
    if (this.mode === 'fly' && !this.paused) this.missionTime += dt;
    if (this.touchHintOn) {
      this.touchHintFade -= dt;
      if (this.touchHintFade <= 0) this._fadeTouchHint();
    }
    const ctrl = sim && !this.ship.dead ? this._gather() : IDLE;
    const blockers = this.sites.colonies.map((c) => ({
      x: c.x, z: c.z, r: (c.radius || 12) * 0.92, top: c.groundY + (c.radius || 12),
    }));
    const padAssist = this.sites.padUnder(this.ship.group.position.x, this.ship.group.position.z)
      || this.sites.colonies.find((c) => Math.hypot(c.padX - this.ship.group.position.x, c.padZ - this.ship.group.position.z) < this.difficulty.padRadius);
    const flight = this.ship.update(dt, ctrl, this.terrain, blockers, sim && !this.ship.dead, { pad: padAssist });
    this.lastAgl = flight.agl;
    if (sim) this._boundary(dt);
    if (sim) this._landing(dt, flight);
    if (sim) this._salvage(dt, ctrl);
    if (sim) this._weapons(dt, ctrl);
    if (this.evaActive) {
      if (this.ship.spot) this.ship.spot.intensity *= 0.05;
      if (this.bloom) this.bloom.strength = 0.12;
      this.renderer.toneMappingExposure = 0.78;
      const finished = this.eva.update(dt, this.camera, this.terrain, this.fx);
      if (finished) this._finishEva();
    } else if (this.bloom) {
      this.bloom.strength = 0.34;
      this.renderer.toneMappingExposure = 1.08;
    }
    if (sim || this.evaActive) this._darkSide(dt);
    if (sim) this._wreckRespawn(dt);
    this._trackColonyFocus(dt);
    this._combatCue();
    this.combat.update(
      dt,
      this.ship,
      this.terrain,
      (killed, hit) => this._onKill(killed, hit),
      (dmg, bolt) => this._onPlayerHit(dmg, bolt),
      sim && this.mode !== 'dead',
    );
    for (const hit of this.combat.consumeExplosions()) {
      this.fx.explode(hit, hit.scale);
      this.shake = Math.min(this.combatMode ? 0.16 : 1.2, this.shake + (this.combatMode ? 0.06 : 0.45));
      this.audio.explosion();
    }
    if (sim && this.ship.engine > 0.45) {
      const back = this.ship.group.position;
      this.fx.engineTrail(back.x, back.y - 0.1, back.z, this.ship.velocity.x, this.ship.velocity.z, this.ship.engine);
    }
    if ((sim || this.mode === 'fly') && flight.agl < 16 && (this.ship.engine > 0.22 || this.ship.hoverLock || this.ship.landed)) {
      this.fx.dust(
        this.ship.group.position.x,
        this.terrain.heightAt(this.ship.group.position.x, this.ship.group.position.z),
        this.ship.group.position.z,
        this.ship.velocity.x,
        this.ship.velocity.z,
        Math.max(0.55, this.ship.engine),
      );
    }
    this.sites.update(dt, this.camera, decay && this.mode !== 'dead');
    this.fx.update(dt);
    if (this.mode === 'dead') {
      this.deathT -= dt;
      if (this.deathT <= 0) this._respawn();
    }
    if (!this.evaActive) this._camera(dt);
    this.sky.update(this.camera, this.time);
    this.sky.follow(this.ship.group.position);
    if (this.sky.setNight) this.sky.setNight(this.darkSide ? this.darkSide.night : 0);
    this._checkVictory();
    this._prompts();
    if (decay) this._radio(dt);
    const speed = this.ship.velocity.length() * METERS;
    this.audio.engine(this.mode === 'menu' ? 0.25 : this.ship.engine, speed);
    this._syncMusic();
    this.audio.tick(dt);
    if (this.hitFlash > 0) this.hitFlash -= dt;
    if (this.score > this.highScore) this.highScore = this.score;
    if (this.mode === 'fly') {
      this.saveT -= dt;
      if (this.saveT <= 0) {
        this.saveT = 20;
        this.saveGame();
      }
    }
    this.hud.syncChrome(this);
    if (this.mode !== 'boot') this.hud.update(this);
    if (this.gradePass) this.gradePass.uniforms.uTime.value = this.time;
    this.composer.render();
    this.glCheck -= dt;
    if (this.glCheck <= 0) {
      this.glCheck = 1;
      const gl = this.renderer.getContext();
      const err = gl.getError();
      if (err) this.glErrors.push(err);
    }
    this.input.consume();
  }

  _hotkeys() {
    const pressed = this.input.pressed;
    const touch = this.input.touchPressed;
    if (pressed.has('KeyP')) this.togglePause();
    if (pressed.has('KeyH') || pressed.has('F1')) this.helpOpen = !this.helpOpen;
    if (pressed.has('Escape')) {
      if (this.helpOpen) this.helpOpen = false;
      else if (this.terminalOpen) this.terminalOpen = false;
      else if (this.mapOpen) this.mapOpen = false;
      else if (this.howtoOpen) this.closeHowto(true);
      else if (this.paused) this.paused = false;
    }
    if (this.terminalOpen && (pressed.has('Enter') || pressed.has('Space'))) this.launchFromPad();
    if (this.victoryOpen && pressed.has('Escape')) {
      this.victoryOpen = false;
      this.victoryAck = true;
    }
    if (this.mode !== 'fly' || this.terminalOpen || this.evaActive || this.victoryOpen) return;
    if (pressed.has('KeyC') || touch.has('cam')) this.cycleCamera();
    if (pressed.has('KeyV') || touch.has('combat')) this.toggleCombat();
    if (pressed.has('Digit1') || pressed.has('Numpad1')) this.selectWeapon(1);
    if (pressed.has('Digit2') || pressed.has('Numpad2')) this.selectWeapon(2);
    if (pressed.has('Digit3') || pressed.has('Numpad3')) this.selectWeapon(3);
    if (pressed.has('Digit4') || pressed.has('Numpad4')) this.selectWeapon(4);
    if (pressed.has('KeyM') || touch.has('map')) this.toggleMap();
    if (pressed.has('KeyE') || touch.has('eva') || touch.has('hover')) {
      if (this.evaTarget()) this.startEva();
      else {
        this.ship.hoverLock = !this.ship.hoverLock;
        this.ship.captureHover = true;
        this.hud.toast(this.ship.hoverLock ? 'HOVER LOCK' : 'HOVER RELEASED');
      }
    }
  }

  _gather() {
    const i = this.input;
    const dz = (v) => (Math.abs(v) < 0.14 ? 0 : v);
    const throttle = (i.keys.has('KeyW') ? 1 : 0) - (i.keys.has('KeyS') ? 1 : 0) - dz(i.stickL.y);
    const strafe = (i.keys.has('KeyD') ? 1 : 0) - (i.keys.has('KeyA') ? 1 : 0) + dz(i.stickL.x);
    const yawKey = (i.keys.has('ArrowRight') ? 1 : 0) - (i.keys.has('ArrowLeft') ? 1 : 0);
    const pitchKey = (i.keys.has('ArrowDown') ? 1 : 0) - (i.keys.has('ArrowUp') ? 1 : 0);
    const down = i.keys.has('ShiftLeft') || i.keys.has('ShiftRight') || i.touchHeld.has('down') || i.touchHeld.has('land');
    const boost = i.keys.has('Space') || i.touchHeld.has('boost');
    const ctrl = {
      throttle: clamp(throttle, -1, 1),
      strafe: clamp(strafe, -1, 1),
      vertical: clamp((boost ? 1 : 0) + (down ? -1 : 0), -1, 1),
      boost,
      lookX: i.mouseDX * 0.00225,
      lookY: i.mouseDY * 0.00165,
      yawStick: clamp(yawKey + dz(i.stickR.x) + dz(i.stickL.x) * 0.72 + (i.tiltYaw || 0), -1, 1),
      pitchStick: clamp(pitchKey + dz(i.stickR.y) + (i.tiltPitch || 0), -1, 1),
      fire: i.fireHeld || i.keys.has('KeyF') || i.touchHeld.has('fire'),
      missile: i.pressed.has('KeyQ') || i.missileQueued || i.touchPressed.has('missile'),
      emp: i.pressed.has('KeyR'),
      tractor: i.keys.has('KeyT') || i.touchHeld.has('tractor') || i.tractorLatch,
    };
    if (this.debugCtrl) Object.assign(ctrl, this.debugCtrl);
    if (this.debugMissile) {
      ctrl.missile = true;
      this.debugMissile = false;
    }
    return ctrl;
  }

  _boundary(dt) {
    const p = this.ship.group.position;
    const r = radialDist(p.x, p.z);
    if (r > PLAY_RADIUS + 220) {
      const pull = (r - (PLAY_RADIUS + 220)) * 0.08;
      this.ship.velocity.x += (-p.x / r) * (18 + pull) * dt;
      this.ship.velocity.z += (-p.z / r) * (18 + pull) * dt;
    }
  }

  _darkSide(dt) {
    if (!this.darkSide) return;
    const info = this.darkSide.update(dt, this.ship, this.terrain, this.time);
    if (info.warning) this.warning = info.warning;
    if (info.damage > 0) {
      this._onPlayerHit(info.damage, this.ship.group.position);
      this.hud.toast('ORBITAL LASER HIT');
    }
  }

  _wreckRespawn(dt) {
    this.wreckRespawnT -= dt;
    if (this.wreckRespawnT > 0) return;
    this.wreckRespawnT = 7.5;
    const floor = this.difficulty.wreckFloor || 6;
    if (this.sites.liveWreckCount() >= floor) return;
    const wreck = this.sites.spawnFreshWreck();
    if (!wreck) return;
    this.fx.explode(new THREE.Vector3(wreck.x, wreck.groundY + 8, wreck.z), 0.7, new THREE.Color(1.8, 1.4, 0.4));
    this.hud.radio('ORBITAL DEBRIS IMPACT DETECTED');
    this.hud.toast(`NEW WRECK — ${wreck.name}`);
    this.audio.explosion();
  }

  _trackColonyFocus(dt) {
    const ship = this.ship;
    let best = null;
    let bestD = 520;
    this.ship.forward(this._fwd);
    for (const c of this.sites.colonies) {
      const dx = c.x - ship.group.position.x;
      const dz = c.z - ship.group.position.z;
      const d = Math.hypot(dx, dz);
      if (d > bestD) continue;
      const facing = d < 1 ? 1 : (dx * this._fwd.x + dz * this._fwd.z) / d;
      if (d < 90 || facing > 0.18) {
        bestD = d;
        best = c;
      }
    }
    if (best) {
      this.focusColony = best;
      this.focusHold = 4.5;
    } else if (this.focusHold > 0) {
      this.focusHold -= dt;
      if (this.focusHold <= 0) this.focusColony = null;
    }
  }

  evaTarget() {
    if (!this.ship || !this.ship.landed || this.evaActive) return null;
    const x = this.ship.group.position.x;
    const z = this.ship.group.position.z;
    const wreck = this.sites.nearestWreck(x, z, 24);
    if (wreck) return { kind: 'wreck', target: wreck, name: wreck.name };
    const ruin = this.sites.nearestFailedColony(x, z, 24);
    if (ruin) return { kind: 'ruin', target: ruin, name: ruin.name };
    return null;
  }

  startEva() {
    const hit = this.evaTarget();
    if (!hit) return;
    this.evaActive = true;
    this._fadeTouchHint();
    this.eva.start(this.ship, hit.target, hit.kind);
    this.hud.toast('EVA SPACEWALK — PLUNDER');
    this.hud.radio(`EVA — ${hit.name}`);
    this.audio.ui();
    haptic([18, 30, 18]);
  }

  _finishEva() {
    const hit = this.eva.target;
    const kind = this.eva.kind;
    this.evaActive = false;
    this.eva.stop();
    this.snapCamera();
    haptic([12, 40, 28, 40, 18]);
    this.stats.evas += 1;
    if (kind === 'wreck' && hit) {
      this.collect(hit, true);
    } else if (kind === 'ruin' && hit) {
      hit.plundered = true;
      const bonus = { titanium: 2, ice: 1, relic: 1, meds: 1 };
      if (Math.random() > 0.42) bonus.genesis = 1;
      this._grantLoot(bonus, `${hit.name} RUIN`);
      this.credits += 90;
      this.score += 220;
      this.hud.toast('RUIN PLUNDERED');
    }
    this.saveGame();
  }

  _grantLoot(loot, label) {
    const taken = [];
    for (const key of CARGO_KEYS) {
      const have = loot[key] || 0;
      if (have <= 0) continue;
      const room = this.cargoCap() - this.cargoUsed();
      if (room <= 0) break;
      const take = Math.min(room, have);
      this.cargo[key] = (this.cargo[key] || 0) + take;
      taken.push(`${take} ${key.toUpperCase()}`);
    }
    if (taken.length) {
      this.hud.toast(`SALVAGED ${taken.join(' · ')}`);
      this.hud.radio(`${label} — ${taken.join(', ')} ABOARD`);
      this.audio.salvage();
    }
  }

  _landing(dt, flight) {
    const ship = this.ship;
    const landedEdge = ship.landed && !ship.wasLanded;
    ship.wasLanded = ship.landed;
    if (landedEdge) {
      this.audio.touchdown();
      this.fx.dust(ship.group.position.x, flight.ground, ship.group.position.z, 0, 0, 1.4);
      if (flight.impact > 18) this.shake = Math.min(1, flight.impact / 40);
      const pad = this.sites.padUnder(ship.group.position.x, ship.group.position.z);
      if (pad && flight.impact < 34) {
        this.pendingPad = pad;
        this.pendingT = 0.7;
        this.hud.radio(`TOUCHDOWN — ${pad.name}`);
      }
    }
    if (!ship.landed) {
      this.pendingPad = null;
      this.pendingT = 0;
      if (this.terminalOpen) this.terminalOpen = false;
      this.docked = null;
    }
    if (this.pendingT > 0) {
      this.pendingT -= dt;
      if (this.pendingT <= 0 && ship.landed && this.pendingPad) this.openTerminal(this.pendingPad);
    }
    if (ship.dead && this.mode !== 'dead') this._beginDeath();
  }

  _salvage(dt, ctrl) {
    const ship = this.ship;
    const range = 16 + this.upgrades.tractor * 7;
    const wreck = this.sites.nearestWreck(ship.group.position.x, ship.group.position.z, range + 10);
    const close = wreck && Math.hypot(wreck.x - ship.group.position.x, wreck.z - ship.group.position.z) <= range;
    if (this.input.tractorLatch && !close) this.input.tractorLatch = false;
    const pulling = close && (ctrl.tractor || ship.landed);
    if (pulling) {
      wreck.salvageTime = (wreck.salvageTime || 0) + dt * (0.72 + this.upgrades.tractor * 0.08);
      const from = this._desired.copy(ship.group.position);
      from.y -= 0.4;
      this.sites.setBeam(from, new THREE.Vector3(wreck.x, wreck.groundY + 1.2, wreck.z), !ship.landed);
      if (wreck.salvageTime >= 1.65) this.collect(wreck);
    } else {
      this.sites.setBeam(ship.group.position, ship.group.position, false);
      if (wreck && wreck.salvageTime > 0 && !wreck.salvaged) wreck.salvageTime = Math.max(0, wreck.salvageTime - dt);
    }
  }

  collect(wreck) {
    const space = this.cargoCap() - this.cargoUsed();
    if (space <= 0) {
      this.hud.toast('CARGO BAY FULL');
      return;
    }
    const loot = wreck.loot || { ice: wreck.ice || 0 };
    const taken = [];
    let units = 0;
    for (const key of CARGO_KEYS) {
      const have = loot[key] || 0;
      if (have <= 0) continue;
      const room = this.cargoCap() - this.cargoUsed();
      if (room <= 0) break;
      const take = Math.min(room, have);
      this.cargo[key] = (this.cargo[key] || 0) + take;
      loot[key] = have - take;
      units += take;
      taken.push(`${take} ${key.toUpperCase()}`);
      if (key === 'meds') this.ship.hull = Math.min(this.ship.hullMax, this.ship.hull + 18 * take);
      if (key === 'shield') this.ship.shield = Math.min(this.ship.shieldMax, this.ship.shield + 22 * take);
      if (key === 'he3') this.ship.shield = Math.min(this.ship.shieldMax, this.ship.shield + 8 * take);
    }
    wreck.loot = loot;
    wreck.ice = loot.ice || 0;
    wreck.salvageTime = 0;
    const remain = CARGO_KEYS.reduce((n, key) => n + (loot[key] || 0), 0);
    if (remain <= 0) wreck.salvaged = true;
    if (this.sites.restyleWreck) this.sites.restyleWreck(wreck);
    if (units <= 0) {
      this.hud.toast('CARGO BAY FULL');
      return;
    }
    this.score += 70 * units;
    this.stats.salvage += units;
    this.audio.salvage();
    this.hud.toast(`SALVAGED ${taken.join(' · ')}`);
    this.hud.radio(`${wreck.name} — ${taken.join(', ')} ABOARD`);
    this.fx.explode(new THREE.Vector3(wreck.x, wreck.groundY + 1, wreck.z), 0.45, new THREE.Color(0.6, 1.8, 2.2));
    this.saveGame();
  }

  _weapons(dt, ctrl) {
    this.fireCd = Math.max(0, this.fireCd - dt);
    this.missileCd = Math.max(0, this.missileCd - dt);
    this.empCd = Math.max(0, this.empCd - dt);
    this.heat = Math.max(0, this.heat - dt * (this.overheated ? 0.32 : 0.22));
    if (this.overheated && this.heat < 0.3) this.overheated = false;
    this.ship.forward(this._fwd);
    this.combat.applyDifficulty(this.difficulty, this.combatMode);
    const next = this.combat.bestLock(this.ship, this._fwd, this.lock);
    if (next !== this.lock) {
      this.lock = next;
      if (next) this.audio.lock();
    }
    const spec = WEAPONS[this.weapon - 1] || WEAPONS[0];
    const wantFire = ctrl.fire || (this.weapon === 3 && ctrl.missile);
    if (this.weapon === 3 && ctrl.missile && !ctrl.fire) {
      this._fireMissile();
    } else if (wantFire) {
      if (spec.key === 'pulse' && !this.overheated && this.fireCd <= 0) {
        this.fireCd = Math.max(0.06, spec.interval - this.upgrades.weapons * 0.006);
        this.heat = Math.min(1.3, this.heat + spec.heat);
        if (this.heat >= 1) this.overheated = true;
        this.combat.firePulse(this.ship, spec.damage + this.upgrades.weapons * 0.8, this.lock);
        this.audio.plasma();
        haptic(6);
        this.shake = Math.min(this.combatMode ? 0.08 : 0.5, this.shake + (this.combatMode ? 0.006 : 0.03));
        this.ship.muzzle(0, this._desired);
        this.fx.muzzle(this._desired, this._fwd, new THREE.Color(1.4, 2.1, 2.6));
      } else if (spec.key === 'plasma' && !this.overheated && this.fireCd <= 0) {
        this.fireCd = Math.max(0.12, spec.interval - this.upgrades.weapons * 0.012);
        this.heat = Math.min(1.3, this.heat + spec.heat);
        if (this.heat >= 1) this.overheated = true;
        this.combat.firePlasma(this.ship, spec.damage + this.upgrades.weapons * 2.2, this.lock);
        this.audio.plasma();
        this.shake = Math.min(this.combatMode ? 0.1 : 0.65, this.shake + (this.combatMode ? 0.01 : 0.06));
        this.ship.muzzle(0, this._desired);
        this.fx.muzzle(this._desired, this._fwd, new THREE.Color(0.5, 2.2, 3));
      } else if (spec.key === 'missile') {
        this._fireMissile();
      } else if (spec.key === 'emp') {
        this._fireEmp();
      }
    }
    if (ctrl.missile && this.weapon !== 3) this._fireMissile();
    if (ctrl.emp) this._fireEmp();
    for (const b of this.combat.bolts) {
      if (b.alive && b.kind === 'plasma') this.fx.trail(b.x, b.y, b.z, { r: 0.4, g: 1.6, b: 2.2 });
    }
  }

  _fireMissile() {
    if (this.missileCd > 0) return;
    if (this.missiles <= 0) {
      this.hud.toast('MISSILE RACK EMPTY');
      return;
    }
    this.missiles -= 1;
    this.missileCd = 0.45;
    this.combat.fireMissile(this.ship, this.lock, 36 + this.upgrades.weapons * 6);
    this.audio.missile();
  }

  _fireEmp() {
    if (this.empCd > 0) return;
    this.empCd = Math.max(1.4, 2.4 - this.upgrades.weapons * 0.12);
    const radius = 34 + this.upgrades.weapons * 4 + (this.combatMode ? 6 : 0);
    const hits = this.combat.fireEmp(this.ship, 20 + this.upgrades.weapons * 4, radius);
    this.fx.shockwave(this.ship.group.position.clone(), 0.7);
    this.audio.explosion();
    this.shake = Math.min(this.combatMode ? 0.16 : 1, this.shake + (this.combatMode ? 0.08 : 0.4));
    this.heat = Math.min(1.3, this.heat + 0.18);
    for (const e of hits) {
      if (e.hp <= 0 && e.alive) {
        e.alive = false;
        e.mesh.visible = false;
        e.respawn = 36;
        this._onKill(e);
      } else this._onKill(null, e);
    }
    this.hud.toast(hits.length ? `EMP PULSE  ${hits.length} HIT` : 'EMP PULSE');
  }

  _combatCue() {
    if (this.mode !== 'fly' || this.ship.dead) {
      this.combatCue = false;
      return;
    }
    const near = this.combat.nearestHostile(this.ship, this.combatMode ? 360 : 240);
    const was = this.combatCue;
    this.combatCue = Boolean(near);
    if (near && !was && !this.combatMode) {
      this.hud.toast('HOSTILE IN RANGE — PRESS V / COMBAT');
      this.hud.radio(`CONTACT — ${near.id}`);
    }
  }

  toggleTilt() {
    if (this.input.tiltOn) {
      this.input.setTilt(false);
      this.hud.toast('TILT OFF');
      this.hud.syncChrome(this);
      return;
    }
    const DOE = window.DeviceOrientationEvent;
    const start = () => {
      this.input.setTilt(true).then((result) => {
        if (!result || !result.ok) {
          this.hud.toast('TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)');
        } else {
          this.hud.toast('TILT STEER ON — CALIBRATED');
        }
        this.hud.syncChrome(this);
      });
    };
    if (DOE && typeof DOE.requestPermission === 'function') {
      DOE.requestPermission().then((perm) => {
        if (perm !== 'granted') {
          this.hud.toast('TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)');
          return;
        }
        start();
      }).catch(() => this.hud.toast('TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)'));
      return;
    }
    if (!DOE) {
      this.hud.toast('TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)');
      return;
    }
    start();
  }

  toggleCombat() {
    if (this.mode !== 'fly' || this.terminalOpen) return;
    this.combatMode = !this.combatMode;
    if (this.combatMode) {
      this.ship.forward(this._fwd);
      this.combat.applyDifficulty(this.difficulty, true);
      this.lock = this.combat.bestLock(this.ship, this._fwd, this.lock);
    }
    this.hud.toast(this.combatMode ? 'COMBAT MODE' : 'FLIGHT MODE');
    this.audio.ui();
  }

  selectWeapon(n) {
    const id = Math.max(1, Math.min(4, n | 0));
    this.weapon = id;
    const spec = WEAPONS[id - 1];
    this.hud.toast(`${spec.id}  ${spec.name}`);
    this.audio.ui();
  }

  setDifficulty(id) {
    this.difficultyId = DIFFICULTIES[id] ? id : 'easy';
    this.difficulty = DIFFICULTIES[this.difficultyId];
    saveDifficulty(this.difficultyId);
    this.applyDifficulty(this.difficultyId);
    this._refreshMenu();
  }

  applyDifficulty(id) {
    this.difficultyId = DIFFICULTIES[id] ? id : 'easy';
    this.difficulty = DIFFICULTIES[this.difficultyId];
    if (this.ship) this.ship.difficulty = this.difficulty;
    if (this.combat) this.combat.applyDifficulty(this.difficulty, this.combatMode);
    if (this.sites) {
      let n = 0;
      this.sites.wrecks.forEach((w) => {
        if (w.darkSide) w.active = true;
        else {
          w.active = n < this.difficulty.wreckCount;
          if (w.active) n += 1;
        }
        if (w.group) w.group.visible = w.active;
      });
    }
  }

  _onKill(killed, hit) {
    if (killed) {
      const pos = new THREE.Vector3(killed.x, killed.y, killed.z);
      this.fx.explode(pos, killed.kind === 'raider' ? 1.5 : 1);
      this.audio.explosion();
      this.shake = Math.min(this.combatMode ? 0.18 : 1.2, this.shake + (this.combatMode ? 0.08 : 0.55));
      const pts = killed.kind === 'raider' ? 260 : 120;
      const pay = killed.kind === 'raider' ? 95 : 45;
      this.score += pts;
      this.credits += pay;
      this.stats.kills += 1;
      this.hud.toast(`${killed.id} DOWN  +${pts}`);
      if (this.lock === killed) this.lock = null;
      this.hitFlash = 0.16;
      this.fx.debris(pos, killed.kind === 'raider' ? 1.4 : 1);
      haptic(killed.kind === 'raider' ? [16, 24, 22] : [12, 18, 12]);
    } else if (hit) {
      this.fx.burst(new THREE.Vector3(hit.x, hit.y, hit.z), 10, 8, 0.28, 7, new THREE.Color(1.6, 1.9, 2.2));
      this.hitFlash = 0.1;
      haptic(8);
    }
  }

  _onPlayerHit(dmg, bolt) {
    const dealt = this.ship.applyDamage(dmg);
    if (!dealt) return;
    this.audio.hit();
    haptic([20, 30, 18]);
    this.shake = Math.min(this.combatMode ? 0.14 : 1, this.shake + (this.combatMode ? 0.05 : 0.28));
    this.fx.burst(new THREE.Vector3(bolt.x, bolt.y, bolt.z), 8, 7, 0.3, 7, new THREE.Color(1.5, 0.5, 0.3));
    if (this.ship.dead) this._beginDeath();
  }

  _beginDeath() {
    if (this.mode === 'dead') return;
    this.mode = 'dead';
    this.deathT = 2.5;
    this.terminalOpen = false;
    this.mapOpen = false;
    this.fx.explode(this.ship.group.position.clone(), 1.8, new THREE.Color(2.6, 0.7, 0.3));
    this.audio.explosion();
    this.shake = 1.2;
    this.hud.radio('HULL FAILURE — SAR BEACON LIT');
  }

  _respawn() {
    this.ship.dead = false;
    this.ship.hull = this.ship.hullMax * 0.48;
    this.ship.shield = this.ship.shieldMax * 0.4;
    this.ship.invuln = 2.8;
    this.ship.velocity.set(0, 0, 0);
    this.credits = Math.max(0, this.credits - Math.round(this.credits * 0.08));
    this.score = Math.max(0, this.score - 80);
    this.placeShip(true);
    this.mode = 'fly';
    this.hud.radio('BACKUP AVIONICS ONLINE — VESPER PAD');
    this.hud.toast('SHIP RESTORED');
  }

  _prompts() {
    if (this.mode !== 'fly' || this.terminalOpen) {
      this.prompt = '';
      if (!this.warning || this.warning.startsWith('GRID')) this.warning = '';
      return;
    }
    const ship = this.ship;
    const wreck = this.sites.nearestWreck(ship.group.position.x, ship.group.position.z, 28 + this.upgrades.tractor * 7);
    const pad = this.sites.padUnder(ship.group.position.x, ship.group.position.z)
      || this.sites.colonies.find((c) => Math.hypot(c.padX - ship.group.position.x, c.padZ - ship.group.position.z) < 28);
    const eva = this.evaTarget();
    if (this.evaActive) this.prompt = 'EVA SPACEWALK IN PROGRESS';
    else if (this.overheated) this.prompt = 'PLASMA OVERHEAT';
    else if (eva) this.prompt = 'E — EVA SPACEWALK — PLUNDER';
    else if (wreck && !ship.landed) this.prompt = `HOLD T — TRACTOR ${wreck.name}`;
    else if (wreck && ship.landed) this.prompt = `SALVAGING ${wreck.name}`;
    else if (pad && !ship.landed && this.lastAgl < 28) this.prompt = `DESCEND — ${pad.name} PAD`;
    else if (ship.landed && this.pendingPad) this.prompt = 'DOCKING CLAMPS';
    else this.prompt = ship.hoverLock ? '' : 'HOVER OFF';
    const worst = this.worstColony();
    const darkWarn = this.darkSide && radialDist(ship.group.position.x, ship.group.position.z) > PLAY_RADIUS
      ? (this.darkSide.grace > 0
        ? 'WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED'
        : 'DARK SIDE — ORBITAL LASERS FIRING')
      : '';
    if (darkWarn) this.warning = darkWarn;
    else if (worst && !worst.stabilized && Math.min(worst.o2, worst.power, worst.supplies) < 28) {
      this.warning = `DISTRESS — ${worst.name}`;
    } else this.warning = '';
  }

  _radio(dt) {
    this.radioT -= dt;
    if (this.radioT > 0) return;
    const worst = this.worstColony();
    if (worst && worst.distress > 0.6) {
      this.hud.radio(`MAYDAY — ${worst.name} — ${this.needText(worst)}`);
      this.audio.distress();
      this.radioT = 18;
    } else this.radioT = 6;
  }

  needText(c) {
    const stats = [['O2', c.o2], ['POWER', c.power], ['SUPPLIES', c.supplies]];
    stats.sort((a, b) => a[1] - b[1]);
    return `${stats[0][0]} ${Math.round(stats[0][1])}%`;
  }

  worstColony() {
    let best = null;
    let vital = 101;
    for (const c of this.sites.colonies) {
      if (c.stabilized) continue;
      const v = Math.min(c.o2, c.power, c.supplies);
      if (v < vital) {
        vital = v;
        best = c;
      }
    }
    return best;
  }

  waypointColony() {
    return this.sites.colonies.find((c) => c.id === this.waypointId) || null;
  }

  setWaypoint(id) {
    this.waypointId = id;
    const c = this.waypointColony();
    if (c) this.hud.toast(`WAYPOINT ${c.name}`);
  }

  pickMap(x, z) {
    let best = null;
    let bestD = 180;
    for (const c of this.sites.colonies) {
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    if (best) this.setWaypoint(best.id);
  }

  _yawHeading(out) {
    const yaw = this.ship.yaw;
    return out.set(Math.sin(yaw), 0, -Math.cos(yaw));
  }

  _clampLookPitch(from, to, maxPitch) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    const horiz = Math.hypot(dx, dz);
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.001) {
      to.copy(from).add(this._heading);
      return;
    }
    const pitch = Math.atan2(dy, Math.max(0.001, horiz));
    const clamped = clamp(pitch, -maxPitch, maxPitch);
    if (Math.abs(clamped - pitch) < 1e-5 && horiz > 0.05) return;
    const newHoriz = Math.cos(clamped) * dist;
    if (horiz > 0.001) {
      const scale = newHoriz / horiz;
      to.x = from.x + dx * scale;
      to.z = from.z + dz * scale;
    } else {
      this._yawHeading(this._heading);
      to.x = from.x + this._heading.x * newHoriz;
      to.z = from.z + this._heading.z * newHoriz;
    }
    to.y = from.y + Math.sin(clamped) * dist;
  }

  _finiteVec(v) {
    return Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
  }

  _camera(dt) {
    dt = Math.min(0.05, Math.max(0, dt || 0));
    const ship = this.ship;
    const pos = ship.group.position;
    ship.forward(this._fwd);
    this._yawHeading(this._heading);
    const boost = ship.engine > 1.05;
    let fov = 64;
    const combatCam = this.combatMode && this.mode === 'fly' && this.cameraMode !== 1;
    if (this.mode === 'menu' || this.mode === 'boot') {
      const a = Math.sin(this.time * 0.18) * 0.1;
      this._desired.set(
        pos.x - this._fwd.x * 28 + Math.cos(a) * 4,
        pos.y + 9,
        pos.z - this._fwd.z * 28 + Math.sin(a) * 4,
      );
      this._look.copy(pos).addScaledVector(this._fwd, 18);
      this._look.y += 2;
      fov = 58;
    } else if (this.cameraMode === 1) {
      this._nose.set(0, 1.22, -2.55);
      this.camera.position.copy(ship.group.localToWorld(this._nose));
      this.camera.quaternion.copy(ship.group.quaternion);
      fov = 76;
      this._applyFov(fov, dt);
      this._shake(dt);
      return;
    } else if (combatCam) {
      this._desired.set(
        pos.x - this._heading.x * 16.5,
        pos.y + 7.2,
        pos.z - this._heading.z * 16.5,
      );
      this._look.set(
        pos.x + this._heading.x * 26,
        pos.y + 1.8,
        pos.z + this._heading.z * 26,
      );
      const tgt = this.lock && this.lock.alive ? this.lock : null;
      if (tgt) {
        this._nose.set(
          tgt.x + (tgt.vx || 0) * 0.18,
          tgt.y + 0.35,
          tgt.z + (tgt.vz || 0) * 0.18,
        );
        this._look.lerp(this._nose, 0.28);
      }
      fov = 68;
    } else if (this.cameraMode === 2) {
      this._desired.copy(pos).addScaledVector(this._fwd, -24);
      this._desired.y += 72;
      this._look.copy(pos).addScaledVector(this._fwd, 8);
      fov = 54;
    } else {
      this._desired.copy(pos).addScaledVector(this._fwd, -15.5);
      this._desired.y += 4.4;
      this._look.copy(pos).addScaledVector(this._fwd, 36);
      this._look.y += 5.2;
      fov = boost ? 74 : 62;
    }
    const ground = this.terrain.heightAt(this._desired.x, this._desired.z) + 2.4;
    if (this._desired.y < ground) this._desired.y = ground;
    const snap = this._snapCam || this.mode === 'menu' || !this._lookReady;
    const posK = snap ? 1 : 1 - Math.exp(-(combatCam ? 4.6 : 3.4) * dt);
    const lookK = snap ? 1 : 1 - Math.exp(-(combatCam ? 3.2 : 6.4) * dt);
    this._camPos.lerp(this._desired, posK);
    if (!this._finiteVec(this._lookSmooth) || snap) this._lookSmooth.copy(this._look);
    else this._lookSmooth.lerp(this._look, lookK);
    this._lookReady = true;
    this._clampLookPitch(this._camPos, this._lookSmooth, combatCam ? 0.62 : 0.92);
    if (!this._finiteVec(this._camPos) || !this._finiteVec(this._lookSmooth)) {
      this._camPos.copy(this._desired);
      this._lookSmooth.copy(this._look);
    }
    this.camera.position.copy(this._camPos);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(this._lookSmooth);
    if (this.cameraMode === 0 && this.mode === 'fly' && !combatCam) this.camera.rotateZ(ship.roll * 0.45);
    this._applyFov(fov, dt);
    this._shake(dt);
  }

  snapCamera() {
    this._snapCam = true;
    for (let i = 0; i < 24; i++) this._camera(0.08);
    this._snapCam = false;
  }

  _applyFov(fov, dt) {
    this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-5 * dt));
    this.camera.updateProjectionMatrix();
  }

  _shake(dt) {
    if (this.shake <= 0) return;
    const amp = this.combatMode ? this.shake * 0.12 : this.shake;
    this.camera.position.x += (Math.random() - 0.5) * amp * 0.28;
    this.camera.position.y += (Math.random() - 0.5) * amp * 0.16;
    this.shake = Math.max(0, this.shake - Math.max(0.001, dt) * 3.4);
  }

  cycleCamera() {
    this.cameraMode = (this.cameraMode + 1) % 3;
    this.hud.toast(['CHASE CAM', 'NOSE CAM', 'TACTICAL CAM'][this.cameraMode]);
  }

  toggleMap() {
    if (this.terminalOpen) {
      this.terminalOpen = false;
      this.hud.syncChrome(this);
      return;
    }
    if (this.ship.landed) {
      const pad = this.sites.padUnder(this.ship.group.position.x, this.ship.group.position.z);
      if (pad) {
        this.openTerminal(pad);
        return;
      }
    }
    this.mapOpen = !this.mapOpen;
    if (this.mapOpen) this.hud.renderMapList();
    this.hud.syncChrome(this);
  }

  openTerminal(colony) {
    this.docked = colony;
    this.terminalOpen = true;
    this.mapOpen = false;
    document.getElementById('terminal').hidden = false;
    this.hud.renderTerminal(this);
    this.audio.ui();
    this.saveGame();
  }

  launchFromPad() {
    this.terminalOpen = false;
    document.getElementById('terminal').hidden = true;
    this.docked = null;
    this.pendingPad = null;
    this.ship.landed = false;
    this.ship.wasLanded = false;
    this.ship.hoverLock = true;
    this.ship.captureHover = false;
    this.ship.hoverAgl = 16;
    this.ship.velocity.y = Math.max(this.ship.velocity.y, 9);
    this.audio.ensure();
  }

  terminalAction(act, key) {
    const c = this.docked;
    if (act === 'close') {
      this.terminalOpen = false;
      return;
    }
    if (act === 'launch') {
      this.launchFromPad();
      return;
    }
    if (!c) return;
    if (act === 'buy') this._buy(c, key);
    else if (act === 'sell') this._sell(c, key);
    else if (act === 'relief') this._relief(c, key);
    else if (act === 'genesis') this._installGenesis(c);
    else if (act === 'upgrade') this._upgrade(key);
    else if (act === 'repair-hull') this._repair('hull');
    else if (act === 'repair-shield') this._repair('shield');
    else if (act === 'rearm') this._rearm();
    if (this.terminalOpen) this.hud.renderTerminal(this);
    this.audio.ui();
    this.saveGame();
  }

  demand(colony, key) {
    if (key === 'o2') return 1 + clamp((58 - colony.o2) / 26, 0, 2.4);
    if (key === 'water') return 1 + clamp((52 - colony.supplies) / 36, 0, 1.6);
    if (key === 'he3') return 1 + clamp((50 - colony.power) / 28, 0, 2.2);
    if (key === 'meds') return 1 + clamp((48 - colony.supplies) / 30, 0, 1.8);
    if (key === 'ice') return colony.variant === 1 || colony.variant === 4 ? 1.65 : 0.9;
    if (key === 'titanium') return colony.variant === 4 || colony.variant === 6 ? 1.45 : 1;
    if (key === 'shield') return 1.1;
    if (key === 'relic') return colony.variant === 7 ? 1.7 : 1.05;
    return 1;
  }

  sellPrice(colony, key) {
    return Math.round(BASE_SELL[key] * this.demand(colony, key));
  }

  buyPrice(colony, key) {
    return Math.round(BASE_BUY[key] * (0.72 + this.demand(colony, key) * 0.5));
  }

  cargoUsed() {
    return cargoSum(this.cargo);
  }

  cargoCap() {
    return 16 + this.upgrades.cargo * 8;
  }

  missileMax() {
    return 8 + this.upgrades.weapons * 2;
  }

  _buy(c, key) {
    const price = this.buyPrice(c, key);
    if ((c.stock[key] || 0) < 1) return this.hud.toast('OUT OF STOCK');
    if (this.credits < price) return this.hud.toast('INSUFFICIENT CREDITS');
    if (this.cargoUsed() + 1 > this.cargoCap()) return this.hud.toast('CARGO BAY FULL');
    this.credits -= price;
    c.stock[key] -= 1;
    this.cargo[key] += 1;
    this.hud.toast(`BOUGHT ${key.toUpperCase()}  -${price}`);
  }

  _sell(c, key) {
    if (this.cargo[key] < 1) return this.hud.toast('NOT IN HOLD');
    const price = this.sellPrice(c, key);
    this.cargo[key] -= 1;
    c.stock[key] = (c.stock[key] || 0) + 1;
    this.credits += price;
    this.score += 8;
    this.hud.toast(`SOLD ${key.toUpperCase()}  +${price}`);
  }

  _installGenesis(c) {
    if (!c || c.stabilized) return this.hud.toast('COLONY ALREADY STABILIZED');
    if ((this.cargo.genesis || 0) < 1) return this.hud.toast('NO GENESIS CRYSTAL IN HOLD');
    this.cargo.genesis -= 1;
    c.o2 = 100;
    c.power = 100;
    c.supplies = 100;
    c.stabilized = true;
    c.failed = false;
    this.score += GENESIS_BONUS_SCORE;
    this.credits += GENESIS_BONUS_CREDITS;
    this.stats.stabilized = this.sites.colonies.filter((item) => item.stabilized).length;
    this.fx.shockwave(new THREE.Vector3(c.x, c.groundY + 4, c.z), 1.8);
    this.fx.genesisPulse(new THREE.Vector3(c.x, c.groundY + 6, c.z));
    this.audio.genesis();
    haptic([24, 40, 18, 40, 36]);
    this.hud.toast(`GENESIS CORE ONLINE — ${c.name} STABILIZED`);
    this.hud.radio(`${c.name} PERMANENTLY RESTORED`);
    this._checkVictory();
  }

  _checkVictory() {
    if (this.victoryAck || this.victoryOpen || this.mode !== 'fly') return;
    const n = this.sites.colonies.filter((c) => c.stabilized).length;
    if (n < COLONY_COUNT) return;
    this.victoryOpen = true;
    this.stats.stabilized = n;
    const stats = document.getElementById('victory-stats');
    const score = document.getElementById('victory-score');
    if (stats) {
      stats.textContent = `SCORE ${this.score}  ·  CREDITS ${this.credits}  ·  KILLS ${this.stats.kills}  ·  SALVAGE ${this.stats.salvage}  ·  EVA ${this.stats.evas || 0}`;
    }
    if (score) score.textContent = `HIGH SCORE ${String(this.highScore).padStart(6, '0')}`;
    this.hud.radio('LUNAR RESCUE COMPLETE — VICTORY');
    this.audio.success();
    haptic([30, 40, 30, 40, 50]);
    this.saveGame();
  }

  _relief(c, key) {
    if (c.stabilized) return this.hud.toast('COLONY ALREADY STABILIZED');
    if (this.cargo[key] < 1) return this.hud.toast('NOT IN HOLD');
    const table = {
      o2: { o2: 14, power: 0, supplies: 2, score: 55, pay: 18 },
      water: { o2: 4, power: 0, supplies: 11, score: 48, pay: 14 },
      he3: { o2: 0, power: 16, supplies: 1, score: 70, pay: 26 },
      ice: { o2: 0, power: 9, supplies: 2, score: 40, pay: 12 },
      meds: { o2: 5, power: 1, supplies: 13, score: 64, pay: 20 },
      titanium: { o2: 0, power: 2, supplies: 6, score: 36, pay: 16 },
      shield: { o2: 0, power: 8, supplies: 2, score: 44, pay: 18 },
      relic: { o2: 1, power: 6, supplies: 4, score: 80, pay: 28 },
    }[key];
    if (!table) return;
    const before = Math.min(c.o2, c.power, c.supplies);
    const failed = c.o2 <= 0 || c.power <= 0 || c.supplies <= 0;
    this.cargo[key] -= 1;
    c.o2 = clamp(c.o2 + table.o2, 0, 100);
    c.power = clamp(c.power + table.power, 0, 100);
    c.supplies = clamp(c.supplies + table.supplies, 0, 100);
    this.credits += table.pay;
    this.score += table.score;
    this.stats.deliveries += 1;
    const after = Math.min(c.o2, c.power, c.supplies);
    if (failed && c.o2 > 12 && c.power > 12 && c.supplies > 12) {
      this.score += 650;
      this.stats.revives += 1;
      this.hud.toast(`REVIVED ${c.name}  +650`);
      this.audio.success();
    } else if (before < 30 && after >= 55) {
      this.score += 280;
      this.credits += 160;
      this.stats.rescues += 1;
      this.hud.toast(`COLONY STABLE  +280`);
      this.audio.success();
    } else this.hud.toast(`RELIEF  +${table.score}`);
  }

  _upgrade(key) {
    const lv = this.upgrades[key];
    if (lv >= 5) return;
    const cost = UPGRADE_COST[lv];
    if (this.credits < cost) return this.hud.toast('INSUFFICIENT CREDITS');
    this.credits -= cost;
    this.upgrades[key] += 1;
    this.ship.recompute(true);
    this.hud.toast(`${key.toUpperCase()} MK ${this.upgrades[key]}`);
    this.audio.success();
  }

  _repair(which) {
    if (which === 'hull') {
      const missing = Math.ceil(this.ship.hullMax - this.ship.hull);
      const cost = missing * 2;
      if (missing <= 0) return;
      if (this.credits < cost) return this.hud.toast('INSUFFICIENT CREDITS');
      this.credits -= cost;
      this.ship.hull = this.ship.hullMax;
      this.hud.toast(`HULL PATCHED  -${cost}`);
    } else {
      const missing = Math.ceil(this.ship.shieldMax - this.ship.shield);
      const cost = missing;
      if (missing <= 0) return;
      if (this.credits < cost) return this.hud.toast('INSUFFICIENT CREDITS');
      this.credits -= cost;
      this.ship.shield = this.ship.shieldMax;
      this.hud.toast(`SHIELD CHARGED  -${cost}`);
    }
  }

  _rearm() {
    const need = this.missileMax() - this.missiles;
    if (need <= 0) return this.hud.toast('RACKS FULL');
    const cost = need * 42;
    if (this.credits < cost) return this.hud.toast('INSUFFICIENT CREDITS');
    this.credits -= cost;
    this.missiles += need;
    this.hud.toast(`REARMED  -${cost}`);
  }

  placeShip(air) {
    const hub = this.sites.colonies[0];
    const y = hub.groundY + (air ? 22 : 2.4);
    this.ship.group.position.set(hub.padX, y, hub.padZ);
    this.ship.yaw = -0.69;
    this.ship.pitch = 0;
    this.ship.roll = 0;
    this.ship.velocity.set(0, 0, 0);
    this.ship.landed = !air;
    this.ship.wasLanded = !air;
    this.ship.hoverLock = true;
    this.ship.hoverAgl = air ? 22 : 8;
    this.ship.captureHover = false;
    this.ship.group.rotation.order = 'YXZ';
    this.ship.group.rotation.set(0, -this.ship.yaw, 0);
  }

  startMission(load) {
    this.audio.ensure();
    const save = load ? peekSave() : null;
    if (save) this.applySave(save);
    else this.resetMission();
    const worst = this.worstColony();
    if (worst) this.waypointId = worst.id;
    this.mode = 'fly';
    this.paused = false;
    this.mapOpen = false;
    this.terminalOpen = false;
    this.helpOpen = false;
    this.hud.setPlaying(true);
    this.applyDifficulty(this.difficultyId);
    this.combatMode = false;
    this.victoryOpen = false;
    this.evaActive = false;
    if (!load) this.weapon = 1;
    this.hud.radio('DROP COMMENCING — YOU HAVE THE BALL');
    this.hud.radio(`${this.difficulty.name} FLIGHT ASSIST`);
    if (worst) this.hud.radio(`PRIORITY — ${worst.name} — ${this.needText(worst)}`);
    this.hud.toast('HOVER LOCK ON');
    this._showTouchHint();
    this._maybeShowHowto();
    this.saveGame();
  }

  _touchUiWanted() {
    if (this.touchOverride === true) return true;
    if (this.touchOverride === false) return false;
    return prefersTouchUi();
  }

  _syncTouchUi() {
    const on = this._touchUiWanted();
    document.body.classList.toggle('touch-ui', on);
    const btn = document.getElementById('btn-touch');
    if (btn) btn.textContent = on ? 'TOUCH' : 'KEYS';
  }

  _syncMusic() {
    let state = 'menu';
    if (this.terminalOpen) state = 'docked';
    else if (this.mode === 'fly' || this.mode === 'dead') {
      state = (this.combatMode || this.combatCue) ? 'combat' : 'cruise';
    }
    this.audio.setMusicState(state);
  }

  _showTouchHint() {
    const hint = document.getElementById('touch-hint');
    if (!hint) return;
    if (!document.body.classList.contains('touch-ui')) {
      hint.hidden = true;
      this.touchHintOn = false;
      return;
    }
    hint.hidden = false;
    hint.classList.remove('fade');
    this.touchHintOn = true;
    this.touchHintFade = 4.2;
  }

  _fadeTouchHint() {
    const hint = document.getElementById('touch-hint');
    if (!hint || hint.hidden) return;
    hint.classList.add('fade');
    this.touchHintOn = false;
    clearTimeout(this._hintHideT);
    this._hintHideT = setTimeout(() => { hint.hidden = true; }, 380);
  }

  resetMission() {
    if (!this.colonySnap || !this.wreckSnap) return;
    for (const snap of this.colonySnap) {
      const c = this.sites.colonies.find((item) => item.id === snap.id);
      c.o2 = snap.o2;
      c.power = snap.power;
      c.supplies = snap.supplies;
      c.stock = { ...snap.stock };
      c.failed = false;
      c.stabilized = false;
      c.plundered = false;
    }
    for (const snap of this.wreckSnap) {
      const w = this.sites.wrecks.find((item) => item.id === snap.id);
      w.ice = snap.ice;
      w.loot = { ...(snap.loot || { ice: snap.ice }) };
      w.x = snap.x;
      w.z = snap.z;
      w.kind = snap.kind;
      w.name = snap.name;
      w.darkSide = snap.darkSide;
      w.groundY = this.terrain.heightAt(w.x, w.z);
      w.salvaged = false;
      w.salvageTime = 0;
      if (w.crystals) w.crystals.visible = true;
      if (this.sites.restyleWreck) this.sites.restyleWreck(w);
    }
    this.victoryOpen = false;
    this.victoryAck = false;
    this.evaActive = false;
    if (this.eva) this.eva.stop();
    if (this.darkSide) this.darkSide.reset();
    this.score = 0;
    this.credits = 320;
    this.cargo = { ...emptyCargo(), o2: 6, water: 2, meds: 2 };
    this.weapon = 1;
    this.combatMode = false;
    this.empCd = 0;
    for (const key of Object.keys(this.upgrades)) this.upgrades[key] = 0;
    this.applyDifficulty(this.difficultyId);
    this.ship.recompute(false);
    this.ship.hull = this.ship.hullMax
    this.ship.shield = this.ship.shieldMax;
    this.ship.dead = false;
    this.ship.invuln = 1.2;
    this.missiles = 8;
    this.heat = 0;
    this.stats = { rescues: 0, revives: 0, kills: 0, salvage: 0, deliveries: 0, stabilized: 0, evas: 0 };
    this.missionTime = 0;
    this.placeShip(true);
    for (const e of this.combat.enemies) {
      e.alive = true;
      e.hp = e.maxHp;
      e.x = e.home[0];
      e.z = e.home[1];
      e.patrol[0] = e.home[0];
      e.patrol[1] = e.home[1];
      e.y = this.terrain.heightAt(e.x, e.z) + (e.kind === 'drone' ? 24 : 12);
      e.mesh.visible = true;
      e.mesh.position.set(e.x, e.y, e.z);
    }
  }

  applySave(data) {
    this.resetMission();
    this.score = num(data.score, 0);
    this.highScore = Math.max(this.highScore, num(data.highScore, 0));
    this.credits = num(data.credits, this.credits);
    this.missiles = num(data.missiles, this.missiles);
    this.missionTime = num(data.missionTime, 0);
    if (data.cargo) {
      for (const key of Object.keys(this.cargo)) this.cargo[key] = num(data.cargo[key], this.cargo[key]);
    }
    if (data.upgrades) {
      for (const key of Object.keys(this.upgrades)) this.upgrades[key] = clamp(num(data.upgrades[key], 0), 0, 5);
    }
    if (data.stats) Object.assign(this.stats, data.stats);
    this.ship.recompute(false);
    this.ship.hull = clamp(num(data.hull, this.ship.hullMax), 1, this.ship.hullMax);
    this.ship.shield = clamp(num(data.shield, this.ship.shieldMax), 0, this.ship.shieldMax);
    const elapsed = Math.min(480, Math.max(0, (Date.now() - (data.savedAt || Date.now())) / 1000));
    if (data.colonies) {
      for (const c of this.sites.colonies) {
        const saved = data.colonies[c.id];
        if (!saved) continue;
        c.stabilized = Boolean(saved.stabilized);
        c.plundered = Boolean(saved.plundered);
        if (c.stabilized) {
          c.o2 = 100;
          c.power = 100;
          c.supplies = 100;
          c.failed = false;
        } else {
          c.o2 = clamp(num(saved.o2, c.o2) - c.rates.o2 * elapsed, 0, 100);
          c.power = clamp(num(saved.power, c.power) - c.rates.power * elapsed, 0, 100);
          c.supplies = clamp(num(saved.supplies, c.supplies) - c.rates.supplies * elapsed, 0, 100);
          c.failed = Boolean(saved.failed) || c.o2 <= 0 || c.power <= 0 || c.supplies <= 0;
        }
        if (saved.stock) c.stock = { ...c.stock, ...saved.stock };
      }
    }
    if (data.wrecks) {
      for (const w of this.sites.wrecks) {
        const saved = data.wrecks[w.id];
        if (!saved) continue;
        w.ice = num(saved.ice, w.ice);
        if (saved.loot) w.loot = { ...w.loot, ...saved.loot };
        else if (Number.isFinite(saved.ice)) w.loot = { ...(w.loot || {}), ice: saved.ice };
        if (Number.isFinite(saved.x) && Number.isFinite(saved.z)) {
          w.x = saved.x;
          w.z = saved.z;
          w.groundY = this.terrain.heightAt(w.x, w.z);
        }
        if (saved.kind) w.kind = saved.kind;
        if (saved.name) w.name = saved.name;
        if (typeof saved.active === 'boolean') w.active = saved.active;
        const remain = CARGO_KEYS.reduce((n, key) => n + ((w.loot && w.loot[key]) || 0), 0);
        w.salvaged = Boolean(saved.salvaged) || remain <= 0;
        if (this.sites.restyleWreck) this.sites.restyleWreck(w);
      }
    }
    this.victoryAck = Boolean(data.victoryAck);
    this.stats.stabilized = this.sites.colonies.filter((c) => c.stabilized).length;
    if (Number.isFinite(data.x) && Number.isFinite(data.z)) {
      const y = Number.isFinite(data.y) ? data.y : this.terrain.heightAt(data.x, data.z) + 20;
      this.ship.group.position.set(data.x, y, data.z);
      this.ship.yaw = num(data.yaw, this.ship.yaw);
      this.ship.hoverAgl = clamp(y - this.terrain.heightAt(data.x, data.z), 8, 80);
      this.ship.landed = false;
    }
    if (data.waypointId) this.waypointId = data.waypointId;
    if (data.difficulty) this.applyDifficulty(data.difficulty);
    if (data.weapon) this.weapon = clamp(num(data.weapon, 1), 1, 4);
  }

  saveGame() {
    if (!this.ready || this.mode === 'boot' || this.mode === 'menu') return;
    const colonies = {};
    for (const c of this.sites.colonies) {
      colonies[c.id] = {
        o2: c.o2, power: c.power, supplies: c.supplies, stock: c.stock,
        failed: Boolean(c.failed), stabilized: Boolean(c.stabilized), plundered: Boolean(c.plundered),
      };
    }
    const wrecks = {};
    for (const w of this.sites.wrecks) {
      wrecks[w.id] = {
        ice: w.ice, salvaged: w.salvaged, loot: w.loot, x: w.x, z: w.z,
        kind: w.kind, name: w.name, active: w.active !== false,
      };
    }
    writeSave({
      score: this.score,
      highScore: this.highScore,
      credits: this.credits,
      cargo: this.cargo,
      upgrades: this.upgrades,
      missiles: this.missiles,
      hull: this.ship.hull,
      shield: this.ship.shield,
      x: this.ship.group.position.x,
      y: this.ship.group.position.y,
      z: this.ship.group.position.z,
      yaw: this.ship.yaw,
      colonies,
      wrecks,
      stats: this.stats,
      waypointId: this.waypointId,
      missionTime: this.missionTime,
      difficulty: this.difficultyId,
      weapon: this.weapon,
      victoryAck: this.victoryAck,
    });
  }

  _refreshMenu() {
    const save = peekSave();
    const btn = document.getElementById('btn-continue');
    btn.disabled = !save;
    const hi = Math.max(this.highScore, save ? num(save.highScore, 0) : 0, save ? num(save.score, 0) : 0);
    document.getElementById('menu-score').textContent = `HIGH SCORE ${String(hi).padStart(6, '0')}`;
    document.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.diff === this.difficultyId);
    });
    const blurb = document.getElementById('diff-blurb');
    if (blurb) blurb.textContent = this.difficulty.blurb;
    this.hud.syncChrome(this);
    this._refreshQualityButtons();
  }

  api() {
    const game = this;
    return {
      get ready() { return game.ready; },
      launch: () => game.startMission(false),
      setDifficulty: (id) => game.setDifficulty(id),
      combat: (on) => {
        if (typeof on === 'boolean') {
          if (game.combatMode !== on) game.toggleCombat();
        } else game.toggleCombat();
      },
      weapon: (n) => game.selectWeapon(n),
      setPose: (x, y, z, yaw = 0, pitch = 0) => {
        game.mode = 'fly';
        game.paused = false;
        game.mapOpen = false;
        game.terminalOpen = false;
        game.helpOpen = false;
        game.evaActive = false;
        if (game.eva) game.eva.stop();
        game.hud.setPlaying(true);
        game.ship.dead = false;
        game.ship.group.position.set(x, y, z);
        game.ship.yaw = yaw;
        game.ship.pitch = pitch;
        game.ship.roll = 0;
        game.ship.velocity.set(0, 0, 0);
        game.ship.landed = false;
        game.ship.wasLanded = false;
        const g = game.terrain.heightAt(x, z);
        game.ship.hoverLock = true;
        game.ship.hoverAgl = Math.max(6, y - g);
        game.ship.captureHover = false;
        game.ship.group.rotation.order = 'YXZ';
        game.ship.group.rotation.set(pitch, -yaw, 0);
        game.snapCamera();
      },
      lookAt: (x, z) => {
        const dx = x - game.ship.group.position.x;
        const dz = z - game.ship.group.position.z;
        const len = Math.hypot(dx, dz) || 1;
        game.ship.yaw = Math.atan2(dx / len, -(dz / len));
        game.ship.group.rotation.y = game.ship.yaw;
        game.snapCamera();
      },
      setControls: (ctrl) => { game.debugCtrl = { ...(game.debugCtrl || {}), ...ctrl }; },
      clearControls: () => { game.debugCtrl = null; },
      snap: () => game.snapCamera(),
      fire: (on) => { game.debugCtrl = { ...(game.debugCtrl || {}), fire: on }; },
      missile: () => { game.debugMissile = true; },
      cycleCamera: () => game.cycleCamera(),
      openTerminal: () => {
        const pad = game.sites.padUnder(game.ship.group.position.x, game.ship.group.position.z) || game.sites.colonies[0];
        const ground = game.terrain.heightAt(pad.padX, pad.padZ);
        game.mode = 'fly';
        game.paused = false;
        game.mapOpen = false;
        game.helpOpen = false;
        game.debugCtrl = { throttle: 0, boost: false, vertical: 0, strafe: 0, fire: false, missile: false };
        game.hud.setPlaying(true);
        game.ship.dead = false;
        game.ship.velocity.set(0, 0, 0);
        game.ship.group.position.set(pad.padX, ground + 2.35, pad.padZ);
        game.ship.landed = true;
        game.ship.wasLanded = true;
        game.ship.hoverLock = true;
        game.openTerminal(pad);
        game.snapCamera();
      },
      giveGenesis: (n = 1) => {
        game.cargo.genesis = (game.cargo.genesis || 0) + n;
      },
      landAt: (x, z) => {
        const g = game.terrain.heightAt(x, z);
        game.mode = 'fly';
        game.paused = false;
        game.hud.setPlaying(true);
        game.ship.dead = false;
        game.ship.velocity.set(0, 0, 0);
        game.ship.group.position.set(x, g + 2.35, z);
        game.ship.landed = true;
        game.ship.wasLanded = true;
        game.ship.hoverLock = true;
        game.ship.hoverAgl = 2.4;
        game.snapCamera();
      },
      startEva: () => game.startEva(),
      installGenesis: (id) => {
        const colony = game.sites.colonies.find((c) => c.id === id) || game.sites.colonies[0];
        game.docked = colony;
        game._installGenesis(colony);
      },
      save: () => game.saveGame(),
      state: () => ({
        mode: game.mode,
        score: game.score,
        credits: game.credits,
        camera: game.cameraMode,
        pos: game.ship.group.position.toArray(),
        yaw: game.ship.yaw,
        speed: game.ship.velocity.length(),
        vel: game.ship.velocity.toArray(),
        stick: { x: game.input.stickL.x, y: game.input.stickL.y },
        colonies: game.sites.colonies.map((c) => ({
          id: c.id, name: c.name, x: c.x, z: c.z, padX: c.padX, padZ: c.padZ,
          o2: c.o2, power: c.power, supplies: c.supplies, distress: c.distress,
          failed: Boolean(c.failed), stabilized: Boolean(c.stabilized),
        })),
        enemies: game.combat.enemies.map((e) => ({
          id: e.id, kind: e.kind, x: e.x, y: e.y, z: e.z, alive: e.alive, hp: e.hp,
        })),
        difficulty: game.difficultyId,
        combatMode: game.combatMode,
        weapon: game.weapon,
        lockId: game.lock && game.lock.alive ? game.lock.id : null,
        cam: game.camera.position.toArray(),
        camQuat: game.camera.quaternion.toArray(),
        look: game._lookSmooth.toArray(),
        wrecks: game.sites.wrecks.filter((w) => w.active !== false).map((w) => ({
          id: w.id, name: w.name, kind: w.kind, x: w.x, z: w.z, ice: w.ice, loot: w.loot, salvaged: w.salvaged,
          salvageTime: w.salvageTime || 0, darkSide: Boolean(w.darkSide),
        })),
        tractorLatch: game.input.tractorLatch,
        tiltOn: game.input.tiltOn,
        mapOpen: game.mapOpen,
        paused: game.paused,
        howtoOpen: game.howtoOpen,
        quality: game.quality.id,
        qualityPref: game.qualityPref,
        touchUi: document.body.classList.contains('touch-ui'),
        audioMuted: game.audio.muted,
        audioMode: game.audio.mode,
        audioLabel: game.audio.label(),
        musicState: game.audio.score ? game.audio.score.state : null,
        musicReady: Boolean(game.audio.score && game.audio.score.ready),
        audioState: game.audio.ctx ? game.audio.ctx.state : 'none',
        earth: game.sky.earth.position.toArray(),
        glErrors: game.glErrors.slice(),
        terminal: game.terminalOpen,
        cargo: { ...game.cargo },
        evaActive: game.evaActive,
        warning: game.warning,
        prompt: game.prompt,
        darkNight: game.darkSide ? game.darkSide.night : 0,
        laserOn: game.darkSide ? game.darkSide.laserOn : false,
        stabilized: game.sites.colonies.filter((c) => c.stabilized).length,
        victoryOpen: game.victoryOpen,
        liveWrecks: game.sites.liveWreckCount(),
        radarVisible: Boolean(document.getElementById('sphere-radar')),
      }),
    };
  }
}

function frame() {
  return new Promise((resolve) => requestAnimationFrame(resolve));
}
