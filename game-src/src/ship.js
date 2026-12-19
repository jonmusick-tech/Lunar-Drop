import * as THREE from 'three';
import { clamp } from './noise.js';

function hullTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#6a7380';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3500; i++) {
    g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.09)';
    g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  g.strokeStyle = 'rgba(210, 224, 232, 0.35)';
  g.lineWidth = 2;
  for (let y = 16; y < 500; y += 62) {
    for (let x = 12; x < 500; x += 78) {
      g.strokeRect(x, y, 66, 46);
      g.fillStyle = 'rgba(0,0,0,0.08)';
      g.fillRect(x + 4, y + 4, 58, 38);
    }
  }
  g.fillStyle = '#e0a020';
  g.fillRect(0, 470, 512, 20);
  g.fillStyle = '#141414';
  for (let x = 0; x < 512; x += 26) g.fillRect(x, 470, 13, 20);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function decalTexture(text, color) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 128);
  g.fillStyle = color;
  g.font = '700 54px "Share Tech Mono", ui-monospace, monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 256, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeLeg(side, front, metal, dark) {
  const pivot = new THREE.Group();
  pivot.position.set(side * 1.15, -0.45, front * 1.45);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.15, 0.16), metal);
  upper.position.y = -0.55;
  upper.castShadow = true;
  const lower = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 0.12), dark);
  lower.position.y = -1.45;
  lower.castShadow = true;
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.42), metal);
  foot.position.y = -2.0;
  foot.castShadow = true;
  const ankle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), dark);
  ankle.position.y = -1.95;
  pivot.add(upper, lower, foot, ankle);
  pivot.userData.side = side;
  pivot.userData.front = front;
  return pivot;
}

export class Ship {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'dropship';
    this.yaw = -0.69;
    this.pitch = 0;
    this.roll = 0;
    this.velocity = new THREE.Vector3();
    this.hoverLock = true;
    this.hoverAgl = 20;
    this.captureHover = false;
    this.landed = false;
    this.wasLanded = false;
    this.hull = 100;
    this.hullMax = 100;
    this.shield = 78;
    this.shieldMax = 78;
    this.shieldDelay = 0;
    this.shieldFlash = 0;
    this.invuln = 0;
    this.dead = false;
    this.engine = 0.35;
    this.upgrades = { thrusters: 0, armor: 0, shields: 0, weapons: 0, cargo: 0, tractor: 0 };
    this._forward = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._world = new THREE.Vector3();
    this.time = 0;
    this._build();
    this.group.rotation.order = 'YXZ';
  }

  _build() {
    const hullMap = hullTexture();
    const panel = new THREE.MeshStandardMaterial({
      map: hullMap,
      color: 0xd5dde6,
      metalness: 0.78,
      roughness: 0.36,
    });
    const metal = new THREE.MeshStandardMaterial({ color: 0x8d98a6, metalness: 0.84, roughness: 0.32 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b2129, metalness: 0.7, roughness: 0.46 });
    const glass = new THREE.MeshStandardMaterial({
      color: 0xb7ecff,
      metalness: 0.15,
      roughness: 0.06,
      transparent: true,
      opacity: 0.55,
      envMapIntensity: 1.4,
    });
    const stripe = new THREE.MeshStandardMaterial({
      color: 0x141414,
      emissive: 0xff8a1e,
      emissiveIntensity: 0.85,
      metalness: 0.4,
      roughness: 0.45,
    });
    this.glass = glass;

    const fuse = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.05, 4.7), panel);
    fuse.position.set(0, 0.15, 0.15);
    fuse.castShadow = true;
    fuse.receiveShadow = true;
    const belly = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.28, 3.4), dark);
    belly.position.set(0, -0.48, 0.2);
    belly.castShadow = true;
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.62, 1.7), metal);
    nose.position.set(0, -0.02, -2.85);
    nose.rotation.x = 0.28;
    nose.castShadow = true;
    const cheekL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 1.4), metal);
    cheekL.position.set(-0.95, 0.05, -2.15);
    const cheekR = cheekL.clone();
    cheekR.position.x = 0.95;
    const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.66, 20, 16), glass);
    cockpit.scale.set(1.05, 0.72, 1.35);
    cockpit.position.set(0, 0.78, -1.15);
    this.cockpit = cockpit;

    const wingGeo = new THREE.BoxGeometry(2.15, 0.08, 1.15);
    const wingL = new THREE.Mesh(wingGeo, dark);
    wingL.position.set(-2.05, 0.05, 0.35);
    wingL.rotation.z = 0.08;
    wingL.castShadow = true;
    const wingR = wingL.clone();
    wingR.position.x = 2.05;
    wingR.rotation.z = -0.08;
    const canardGeo = new THREE.BoxGeometry(0.85, 0.06, 0.42);
    const canL = new THREE.Mesh(canardGeo, metal);
    canL.position.set(-1.15, 0.02, -1.85);
    const canR = canL.clone();
    canR.position.x = 1.15;

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.7), metal);
    tail.position.set(0, 0.95, 1.85);
    tail.castShadow = true;
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.55), dark);
    tailL.position.set(-0.85, 0.55, 1.7);
    tailL.rotation.z = 0.45;
    const tailR = tailL.clone();
    tailR.position.x = 0.85;
    tailR.rotation.z = -0.45;

    const podGeo = new THREE.CylinderGeometry(0.4, 0.46, 2.15, 14);
    const podL = new THREE.Mesh(podGeo, dark);
    podL.rotation.x = Math.PI / 2;
    podL.position.set(-1.28, -0.08, 1.15);
    podL.castShadow = true;
    const podR = podL.clone();
    podR.position.x = 1.28;
    const nozzleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 0.85, 1.4) });
    const nozzleGeo = new THREE.CircleGeometry(0.28, 16);
    const nozzleL = new THREE.Mesh(nozzleGeo, nozzleMat);
    nozzleL.position.set(-1.28, -0.08, 2.24);
    const nozzleR = nozzleL.clone();
    nozzleR.position.x = 1.28;
    this.nozzleMat = nozzleMat;

    const stripeBox = new THREE.Mesh(new THREE.BoxGeometry(2.37, 0.08, 0.18), stripe);
    stripeBox.position.set(0, 0.15, 0.9);

    const decalMat = new THREE.MeshBasicMaterial({
      map: decalTexture('LD-2088', '#d7fbff'),
      transparent: true,
      depthWrite: false,
    });
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.38), decalMat);
    decal.position.set(0, 0.42, 1.18);
    decal.rotation.x = -0.35;
    const decalSide = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.34), decalMat);
    decalSide.position.set(1.19, 0.28, 0.2);
    decalSide.rotation.y = Math.PI / 2;

    const gunMat = new THREE.MeshStandardMaterial({ color: 0x2a3138, metalness: 0.6, roughness: 0.4 });
    const gunGeo = new THREE.BoxGeometry(0.1, 0.1, 0.85);
    const gunL = new THREE.Mesh(gunGeo, gunMat);
    gunL.position.set(-0.42, -0.42, -2.55);
    const gunR = gunL.clone();
    gunR.position.x = 0.42;
    this.muzzleLocal = [new THREE.Vector3(-0.42, -0.42, -3.05), new THREE.Vector3(0.42, -0.42, -3.05)];
    this.missileLocal = new THREE.Vector3(0, -0.62, -0.4);

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.8, 8), metal);
    mast.position.set(0, 1.15, 0.7);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8, 0, Math.PI), dark);
    dish.position.set(0, 1.5, 0.7);
    dish.rotation.x = Math.PI;

    const navGeo = new THREE.SphereGeometry(0.07, 8, 8);
    this.navRed = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.15, 0.12) }));
    this.navRed.position.set(-2.9, 0.12, 0.2);
    this.navGreen = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 2.0, 0.5) }));
    this.navGreen.position.set(2.9, 0.12, 0.2);

    const plumeGeo = new THREE.ConeGeometry(0.4, 1, 14, 1, true);
    plumeGeo.translate(0, 0.5, 0);
    const plumeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.35, 1.5, 2.4),
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const coreMat = plumeMat.clone();
    coreMat.color = new THREE.Color(1.6, 2.1, 2.6);
    this.plumeMat = plumeMat;
    this.coreMat = coreMat;
    this.plumeL = new THREE.Mesh(plumeGeo, plumeMat);
    this.plumeR = new THREE.Mesh(plumeGeo, plumeMat);
    this.coreL = new THREE.Mesh(plumeGeo, coreMat);
    this.coreR = new THREE.Mesh(plumeGeo, coreMat);
    for (const p of [this.plumeL, this.coreL]) {
      p.rotation.x = Math.PI / 2;
      p.position.set(-1.28, -0.08, 2.28);
    }
    for (const p of [this.plumeR, this.coreR]) {
      p.rotation.x = Math.PI / 2;
      p.position.set(1.28, -0.08, 2.28);
    }
    this.coreL.scale.set(0.45, 0.7, 0.45);
    this.coreR.scale.set(0.45, 0.7, 0.45);

    this.rcs = [];
    const rcsGeo = new THREE.ConeGeometry(0.08, 0.45, 8, 1, true);
    rcsGeo.translate(0, 0.22, 0);
    const rcsMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.4, 0.7, 0.2),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const rcsSpots = [
      { p: [-1.05, 0.55, -1.6], r: [0, 0, Math.PI], key: 'up' },
      { p: [1.05, 0.55, -1.6], r: [0, 0, Math.PI], key: 'up' },
      { p: [-1.05, -0.55, -1.2], r: [0, 0, 0], key: 'down' },
      { p: [1.05, -0.55, -1.2], r: [0, 0, 0], key: 'down' },
      { p: [-1.25, 0.1, 0.2], r: [0, 0, Math.PI / 2], key: 'left' },
      { p: [1.25, 0.1, 0.2], r: [0, 0, -Math.PI / 2], key: 'right' },
      { p: [-0.9, 0.2, 2.05], r: [-Math.PI / 2, 0, 0], key: 'yawL' },
      { p: [0.9, 0.2, 2.05], r: [-Math.PI / 2, 0, 0], key: 'yawR' },
    ];
    for (const s of rcsSpots) {
      const m = new THREE.Mesh(rcsGeo, rcsMat.clone());
      m.position.set(s.p[0], s.p[1], s.p[2]);
      m.rotation.set(s.r[0], s.r[1], s.r[2]);
      m.userData.key = s.key;
      this.group.add(m);
      this.rcs.push(m);
    }

    this.legs = [makeLeg(-1, -1, metal, dark), makeLeg(1, -1, metal, dark), makeLeg(-1, 1, metal, dark), makeLeg(1, 1, metal, dark)];

    const shieldGeo = new THREE.SphereGeometry(3.15, 28, 18);
    this.shieldMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.45, 1.8, 2.4),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
      toneMapped: false,
    });
    this.shieldMesh = new THREE.Mesh(shieldGeo, this.shieldMat);

    this.spot = new THREE.SpotLight(0xd7ecff, 0, 48, 0.62, 0.55, 1.4);
    this.spot.position.set(0, -0.4, -1.2);
    this.spot.target = new THREE.Object3D();
    this.spot.target.position.set(0, -18, -2);
    this.spot.castShadow = false;

    this.group.add(
      fuse, belly, nose, cheekL, cheekR, cockpit, wingL, wingR, canL, canR,
      tail, tailL, tailR, podL, podR, nozzleL, nozzleR, stripeBox, decal, decalSide,
      gunL, gunR, mast, dish, this.navRed, this.navGreen,
      this.plumeL, this.plumeR, this.coreL, this.coreR,
      this.shieldMesh, this.spot, this.spot.target,
      ...this.legs,
    );
  }

  recompute(fill) {
    const prevH = this.hullMax;
    const prevS = this.shieldMax;
    this.hullMax = 100 + this.upgrades.armor * 30;
    this.shieldMax = 70 + this.upgrades.shields * 32;
    if (fill) {
      this.hull += this.hullMax - prevH;
      this.shield += this.shieldMax - prevS;
    }
    this.hull = clamp(this.hull, 0, this.hullMax);
    this.shield = clamp(this.shield, 0, this.shieldMax);
  }

  applyDamage(amount) {
    if (this.invuln > 0 || this.dead || amount <= 0) return 0;
    this.shieldDelay = 4.4;
    let remain = amount;
    let dealt = 0;
    if (this.shield > 0) {
      const absorbed = Math.min(this.shield, remain);
      this.shield -= absorbed;
      remain -= absorbed;
      dealt += absorbed;
      this.shieldFlash = 1;
    }
    if (remain > 0) {
      this.hull = Math.max(0, this.hull - remain);
      dealt += remain;
    }
    if (this.hull <= 0) {
      this.hull = 0;
      this.dead = true;
    }
    return dealt;
  }

  forward(out) {
    return out.set(0, 0, -1).applyQuaternion(this.group.quaternion);
  }

  muzzle(index, out) {
    return out.copy(this.muzzleLocal[index]).applyQuaternion(this.group.quaternion).add(this.group.position);
  }

  update(dt, ctrl, terrain, blockers, simulate) {
    this.time += dt;
    if (this.invuln > 0) this.invuln = Math.max(0, this.invuln - dt);
    if (simulate && !this.dead) this._integrate(dt, ctrl, terrain, blockers);
    const ground = terrain.heightAt(this.group.position.x, this.group.position.z);
    const agl = this.group.position.y - ground;
    this._visuals(dt, ctrl, agl);
    this.group.updateMatrixWorld(true);
    return { agl, ground, impact: this._impact || 0 };
  }

  _integrate(dt, ctrl, terrain, blockers) {
    this._impact = 0;
    const thrust = 48 * (1 + this.upgrades.thrusters * 0.22);
    const boosting = ctrl.boost && ctrl.vertical >= 0;
    this.yaw += ctrl.lookX + ctrl.yawStick * 1.35 * dt;
    const pitching = Math.abs(ctrl.lookY) > 0.00005 || Math.abs(ctrl.pitchStick) > 0.05;
    this.pitch -= ctrl.lookY + ctrl.pitchStick * 0.95 * dt;
    this.pitch = clamp(this.pitch, -0.78, 0.92);
    if (!pitching) this.pitch += (0 - this.pitch) * (1 - Math.exp(-3.1 * dt));
    const targetRoll = clamp(-ctrl.yawStick * 0.55 - ctrl.strafe * 0.35 - ctrl.lookX * 8, -0.7, 0.7);
    this.roll += (targetRoll - this.roll) * (1 - Math.exp(-6 * dt));
    this.group.rotation.x = this.pitch;
    this.group.rotation.y = -this.yaw;
    this.group.rotation.z = this.roll;

    this.forward(this._forward);
    this._right.set(1, 0, 0).applyQuaternion(this.group.quaternion);
    const boostMul = boosting ? 2.2 : 1;
    this.velocity.addScaledVector(this._forward, ctrl.throttle * thrust * boostMul * dt);
    this.velocity.addScaledVector(this._right, ctrl.strafe * thrust * 0.68 * dt);

    const grav = 7.4;
    this.velocity.y -= grav * dt;
    const vThrust = 52 * (1 + this.upgrades.thrusters * 0.18);
    this.velocity.y += ctrl.vertical * vThrust * dt;
    if (boosting) this.velocity.y += 12 * dt;

    const horizDrag = Math.exp(-0.38 * dt);
    this.velocity.x *= horizDrag;
    this.velocity.z *= horizDrag;
    this.velocity.y *= Math.exp(-0.12 * dt);

    const cap = boosting ? 98 + this.upgrades.thrusters * 6 : 54 + this.upgrades.thrusters * 4;
    const sp = Math.hypot(this.velocity.x, this.velocity.z);
    if (sp > cap) {
      const s = cap / sp;
      this.velocity.x *= s;
      this.velocity.z *= s;
    }

    const hoverActive = this.hoverLock && Math.abs(ctrl.vertical) < 0.15 && !boosting;
    if (!hoverActive) this.captureHover = true;
    else if (this.captureHover) {
      const gNow = terrain.heightAt(this.group.position.x, this.group.position.z);
      this.hoverAgl = clamp(this.group.position.y - gNow, 6, 90);
      this.captureHover = false;
    }

    this.group.position.addScaledVector(this.velocity, dt);

    const x = this.group.position.x;
    const z = this.group.position.z;
    if (blockers) {
      for (let i = 0; i < blockers.length; i++) {
        const b = blockers[i];
        const dx = x - b.x;
        const dz = z - b.z;
        const d = Math.hypot(dx, dz);
        if (d < b.r && d > 0.001 && this.group.position.y < b.top) {
          const push = b.r - d;
          this.group.position.x += (dx / d) * push;
          this.group.position.z += (dz / d) * push;
        }
      }
    }

    const ground = terrain.heightAt(this.group.position.x, this.group.position.z);
    const agl = this.group.position.y - ground;
    if (hoverActive && agl < 160 && !this.landed) {
      const err = this.hoverAgl - agl;
      this.velocity.y += grav * dt;
      this.velocity.y += (err * 9.5 - this.velocity.y * 4.8) * dt;
    }

    const gear = 2.35;
    const onGround = this.group.position.y <= ground + gear;
    if (onGround) {
      const impact = Math.max(0, -this.velocity.y);
      this.group.position.y = ground + gear;
      this.velocity.y = Math.max(0, this.velocity.y);
      this._impact = impact;
      const slow = Math.hypot(this.velocity.x, this.velocity.z) < 8 && ctrl.throttle <= 0.08 && !boosting && ctrl.vertical <= 0;
      if (slow && impact < 36) {
        this.velocity.x *= Math.exp(-7 * dt);
        this.velocity.z *= Math.exp(-7 * dt);
        this.landed = true;
        if (Math.hypot(this.velocity.x, this.velocity.z) < 0.35) {
          this.velocity.x = 0;
          this.velocity.z = 0;
        }
      } else {
        this.landed = false;
        this.velocity.x *= Math.exp(-1.4 * dt);
        this.velocity.z *= Math.exp(-1.4 * dt);
      }
      if (this.landed && (ctrl.vertical > 0.2 || boosting || ctrl.throttle > 0.2)) {
        this.landed = false;
        this.hoverAgl = 14;
        this.captureHover = false;
      }
    } else {
      this.landed = false;
    }

    const armor = 1 - this.upgrades.armor * 0.08;
    if (this._impact > 24) {
      this.applyDamage((this._impact - 24) * 1.7 * armor);
    }

    if (this.shieldDelay > 0) this.shieldDelay -= dt;
    else if (!this.dead) {
      const regen = 5 + this.upgrades.shields * 2.4;
      this.shield = Math.min(this.shieldMax, this.shield + regen * dt);
    }

    const engineBase = this.landed ? 0.08 : 0.38;
    this.engine = clamp(
      engineBase + Math.abs(ctrl.throttle) * 0.55 + (boosting ? 0.7 : 0) + Math.abs(ctrl.vertical) * 0.4,
      0,
      1.7,
    );
  }

  _visuals(dt, ctrl, agl) {
    if (!this.engine && this.engine !== 0) this.engine = 0.3;
    const flicker = 0.86 + Math.random() * 0.28;
    const len = (0.25 + this.engine * 2.15) * flicker;
    const wide = 0.65 + this.engine * 0.55;
    this.plumeL.scale.set(wide, len, wide);
    this.plumeR.scale.set(wide, len, wide);
    this.coreL.scale.set(wide * 0.45, len * 0.72, wide * 0.45);
    this.coreR.scale.set(wide * 0.45, len * 0.72, wide * 0.45);
    const boost = ctrl && ctrl.boost;
    this.plumeMat.color.setRGB(boost ? 1.3 : 0.25, boost ? 0.75 : 1.45, boost ? 0.28 : 2.5);
    this.nozzleMat.color.setRGB(boost ? 1.5 : 0.2, boost ? 0.9 : 1.1, boost ? 0.3 : 1.8);
    const deploy = clamp(1 - (agl - 3) / 24, 0, 1);
    const squat = this.landed ? 0.12 : 0;
    for (const leg of this.legs) {
      const side = leg.userData.side;
      const front = leg.userData.front;
      const fold = 1 - deploy;
      leg.rotation.z = -side * (0.22 + fold * 1.05);
      leg.rotation.x = -front * fold * 0.5;
      leg.position.y = -0.45 - squat;
    }
    this.shieldMat.opacity = this.shieldFlash * 0.5;
    this.shieldFlash = Math.max(0, this.shieldFlash - dt * 1.7);
    const s = 1 + Math.sin(this.time * 28) * this.shieldFlash * 0.03;
    this.shieldMesh.scale.setScalar(s);
    const blink = Math.sin(this.time * 5.5) > 0;
    this.navRed.visible = blink;
    this.navGreen.visible = !blink || this.engine > 0.5;
    const aglFactor = clamp(1 - agl / 42, 0, 1);
    this.spot.intensity = aglFactor * (30 + this.engine * 50);
    if (ctrl) {
      const map = {
        up: ctrl.vertical > 0.2 || ctrl.boost ? 1 : 0,
        down: ctrl.vertical < -0.2 ? 1 : 0,
        left: ctrl.strafe < -0.2 ? 1 : 0,
        right: ctrl.strafe > 0.2 ? 1 : 0,
        yawL: ctrl.yawStick < -0.2 || ctrl.lookX < -0.01 ? 1 : 0,
        yawR: ctrl.yawStick > 0.2 || ctrl.lookX > 0.01 ? 1 : 0,
      };
      for (const r of this.rcs) {
        const k = map[r.userData.key] || 0;
        r.material.opacity = k ? 0.75 + Math.random() * 0.25 : 0;
        r.scale.setScalar(k ? 0.8 + Math.random() * 0.5 : 0.2);
      }
    }
  }
}
