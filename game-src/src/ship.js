import * as THREE from 'three';
import { DIFFICULTIES, LUNAR_G } from './config.js';
import { clamp } from './noise.js';

function canvasTex(draw, w = 512, h = 512, colorSpace = THREE.SRGBColorSpace) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = colorSpace;
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function hullMaps() {
  const albedo = canvasTex((g, w, h) => {
    g.fillStyle = '#8b96a4';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.1)';
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    g.strokeStyle = 'rgba(20, 28, 36, 0.55)';
    g.lineWidth = 2;
    for (let y = 10; y < h; y += 48) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
      for (let x = 8; x < w; x += 64) {
        g.strokeRect(x, y + 6, 52, 34);
        g.fillStyle = 'rgba(255,255,255,0.04)';
        g.fillRect(x + 3, y + 9, 46, 28);
      }
    }
    g.fillStyle = '#d08920';
    g.fillRect(0, h - 36, w, 18);
    g.fillStyle = '#161616';
    for (let x = 0; x < w; x += 22) g.fillRect(x, h - 36, 11, 18);
  });
  const normal = canvasTex((g, w, h) => {
    g.fillStyle = '#8080ff';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#6a6ae0';
    g.lineWidth = 3;
    for (let y = 10; y < h; y += 48) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
      for (let x = 8; x < w; x += 64) g.strokeRect(x, y + 6, 52, 34);
    }
  }, 512, 512, THREE.NoColorSpace);
  const rough = canvasTex((g, w, h) => {
    g.fillStyle = '#6a6a6a';
    g.fillRect(0, 0, w, h);
    for (let y = 10; y < h; y += 48) {
      g.fillStyle = '#8a8a8a';
      g.fillRect(0, y, w, 3);
    }
    for (let i = 0; i < 1800; i++) {
      const v = 90 + Math.random() * 50;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 512, 512, THREE.NoColorSpace);
  return { albedo, normal, rough };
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

function add(group, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return m;
}

function makeLeg(side, front, metal, dark) {
  const pivot = new THREE.Group();
  pivot.position.set(side * 1.22, -0.42, front * 1.52);
  const hip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.28), metal);
  hip.position.y = -0.08;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.18), metal);
  upper.position.y = -0.62;
  upper.castShadow = true;
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.92, 8), dark);
  piston.position.set(side * 0.08, -0.7, 0.08);
  const lower = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.14), dark);
  lower.position.y = -1.48;
  lower.castShadow = true;
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.09, 0.48), metal);
  foot.position.y = -2.02;
  foot.castShadow = true;
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 10), dark);
  pad.position.y = -2.08;
  pivot.add(hip, upper, piston, lower, foot, pad);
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
    this.difficulty = DIFFICULTIES.easy;
    this._forward = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._world = new THREE.Vector3();
    this.time = 0;
    this._build();
    this.group.rotation.order = 'YXZ';
  }

  _build() {
    const maps = hullMaps();
    const panel = new THREE.MeshStandardMaterial({
      map: maps.albedo,
      normalMap: maps.normal,
      roughnessMap: maps.rough,
      color: 0xd8e0ea,
      metalness: 0.82,
      roughness: 0.34,
      envMapIntensity: 1.15,
    });
    panel.normalScale.set(0.85, 0.85);
    const metal = new THREE.MeshStandardMaterial({
      color: 0x9aa6b4, metalness: 0.88, roughness: 0.28, envMapIntensity: 1.2,
    });
    const dark = new THREE.MeshStandardMaterial({ color: 0x171d24, metalness: 0.72, roughness: 0.42 });
    const armor = new THREE.MeshStandardMaterial({
      color: 0x5c6774, metalness: 0.8, roughness: 0.38, envMapIntensity: 1.05,
    });
    const glass = new THREE.MeshStandardMaterial({
      color: 0xc8f4ff,
      metalness: 0.18,
      roughness: 0.05,
      transparent: true,
      opacity: 0.58,
      envMapIntensity: 1.85,
    });
    const stripe = new THREE.MeshStandardMaterial({
      color: 0x141414,
      emissive: 0xff8a1e,
      emissiveIntensity: 1.05,
      metalness: 0.4,
      roughness: 0.4,
    });
    this.glass = glass;

    add(this.group, new THREE.BoxGeometry(2.15, 0.92, 4.15), panel, 0, 0.18, 0.12);
    add(this.group, new THREE.BoxGeometry(1.72, 0.38, 3.55), armor, 0, 0.72, 0.18);
    add(this.group, new THREE.BoxGeometry(1.55, 0.26, 3.2), dark, 0, -0.42, 0.22);
    add(this.group, new THREE.BoxGeometry(0.22, 0.55, 3.6), armor, -1.12, 0.22, 0.2);
    add(this.group, new THREE.BoxGeometry(0.22, 0.55, 3.6), armor, 1.12, 0.22, 0.2);
    add(this.group, new THREE.BoxGeometry(1.18, 0.48, 1.55), metal, 0, 0.02, -2.72, 0.32);
    add(this.group, new THREE.ConeGeometry(0.42, 1.15, 8), metal, 0, -0.08, -3.42, Math.PI / 2);
    add(this.group, new THREE.BoxGeometry(0.32, 0.38, 1.35), metal, -0.92, 0.08, -2.05);
    add(this.group, new THREE.BoxGeometry(0.32, 0.38, 1.35), metal, 0.92, 0.08, -2.05);

    const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.72, 28, 20), glass);
    cockpit.scale.set(1.08, 0.7, 1.42);
    cockpit.position.set(0, 0.82, -1.12);
    this.cockpit = cockpit;
    this.group.add(cockpit);
    add(this.group, new THREE.TorusGeometry(0.62, 0.045, 8, 24), metal, 0, 0.78, -1.12, Math.PI / 2, 0, 0, 1.05, 1.35, 1);
    add(this.group, new THREE.BoxGeometry(0.08, 0.08, 1.15), dark, 0, 1.18, -1.05);

    add(this.group, new THREE.BoxGeometry(2.35, 0.07, 1.22), dark, -2.18, 0.04, 0.42, 0, 0, 0.1);
    add(this.group, new THREE.BoxGeometry(2.35, 0.07, 1.22), dark, 2.18, 0.04, 0.42, 0, 0, -0.1);
    add(this.group, new THREE.BoxGeometry(0.95, 0.05, 0.46), metal, -1.22, 0.04, -1.82);
    add(this.group, new THREE.BoxGeometry(0.95, 0.05, 0.46), metal, 1.22, 0.04, -1.82);
    add(this.group, new THREE.BoxGeometry(0.07, 0.92, 0.78), metal, 0, 1.02, 1.78);
    add(this.group, new THREE.BoxGeometry(0.07, 0.58, 0.58), dark, -0.92, 0.58, 1.68, 0, 0, 0.48);
    add(this.group, new THREE.BoxGeometry(0.07, 0.58, 0.58), dark, 0.92, 0.58, 1.68, 0, 0, -0.48);

    const nacelle = (x) => {
      add(this.group, new THREE.CylinderGeometry(0.38, 0.46, 2.35, 16), dark, x, -0.06, 1.12, Math.PI / 2);
      add(this.group, new THREE.TorusGeometry(0.4, 0.055, 8, 18), metal, x, -0.06, 0.02, Math.PI / 2);
      add(this.group, new THREE.TorusGeometry(0.34, 0.04, 8, 18), metal, x, -0.06, 2.18, Math.PI / 2);
      add(this.group, new THREE.CylinderGeometry(0.22, 0.28, 0.28, 14), metal, x, -0.06, 2.28, Math.PI / 2);
    };
    nacelle(-1.38);
    nacelle(1.38);

    const intakeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.4, 2.2), toneMapped: false });
    this.intakeMat = intakeMat;
    add(this.group, new THREE.CircleGeometry(0.26, 16), intakeMat, -1.38, -0.06, -0.08);
    add(this.group, new THREE.CircleGeometry(0.26, 16), intakeMat, 1.38, -0.06, -0.08);
    const nozzleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 0.85, 1.4), toneMapped: false });
    this.nozzleMat = nozzleMat;
    add(this.group, new THREE.CircleGeometry(0.3, 16), nozzleMat, -1.38, -0.06, 2.42);
    add(this.group, new THREE.CircleGeometry(0.3, 16), nozzleMat, 1.38, -0.06, 2.42);

    add(this.group, new THREE.BoxGeometry(2.18, 0.07, 0.16), stripe, 0, 0.18, 0.95);

    const decalMat = new THREE.MeshBasicMaterial({
      map: decalTexture('LD-2088', '#d7fbff'),
      transparent: true,
      depthWrite: false,
    });
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.36), decalMat);
    decal.position.set(0, 0.48, 1.22);
    decal.rotation.x = -0.42;
    this.group.add(decal);
    const decalSide = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.32), decalMat);
    decalSide.position.set(1.24, 0.3, 0.18);
    decalSide.rotation.y = Math.PI / 2;
    this.group.add(decalSide);

    const gunMat = new THREE.MeshStandardMaterial({ color: 0x2a3138, metalness: 0.7, roughness: 0.35 });
    add(this.group, new THREE.BoxGeometry(0.12, 0.12, 0.95), gunMat, -0.46, -0.4, -2.62);
    add(this.group, new THREE.BoxGeometry(0.12, 0.12, 0.95), gunMat, 0.46, -0.4, -2.62);
    add(this.group, new THREE.CylinderGeometry(0.045, 0.05, 0.55, 8), gunMat, -0.46, -0.4, -3.18, Math.PI / 2);
    add(this.group, new THREE.CylinderGeometry(0.045, 0.05, 0.55, 8), gunMat, 0.46, -0.4, -3.18, Math.PI / 2);
    this.muzzleLocal = [new THREE.Vector3(-0.46, -0.4, -3.42), new THREE.Vector3(0.46, -0.4, -3.42)];
    this.missileLocal = new THREE.Vector3(0, -0.58, -0.35);

    add(this.group, new THREE.CylinderGeometry(0.035, 0.05, 0.85, 8), metal, 0, 1.22, 0.62);
    add(this.group, new THREE.SphereGeometry(0.15, 12, 10, 0, Math.PI), dark, 0, 1.62, 0.62, Math.PI);
    add(this.group, new THREE.BoxGeometry(0.55, 0.08, 0.22), dark, 0, 0.95, -0.15);

    const greeble = new THREE.MeshStandardMaterial({
      color: 0x6d7886, metalness: 0.84, roughness: 0.3, envMapIntensity: 1.25,
    });
    add(this.group, new THREE.BoxGeometry(0.42, 0.16, 0.72), greeble, -0.62, 0.92, 0.55);
    add(this.group, new THREE.BoxGeometry(0.42, 0.16, 0.72), greeble, 0.62, 0.92, 0.55);
    add(this.group, new THREE.BoxGeometry(1.55, 0.08, 0.18), dark, 0, 0.92, 0.95);
    add(this.group, new THREE.CylinderGeometry(0.18, 0.22, 0.55, 12), metal, -2.55, 0.08, 0.42, 0, 0, Math.PI / 2);
    add(this.group, new THREE.CylinderGeometry(0.18, 0.22, 0.55, 12), metal, 2.55, 0.08, 0.42, 0, 0, Math.PI / 2);
    add(this.group, new THREE.BoxGeometry(0.08, 0.42, 1.55), armor, -1.22, 0.08, 0.15);
    add(this.group, new THREE.BoxGeometry(0.08, 0.42, 1.55), armor, 1.22, 0.08, 0.15);
    add(this.group, new THREE.TorusGeometry(0.28, 0.035, 8, 16), metal, -1.38, -0.06, 2.42, Math.PI / 2);
    add(this.group, new THREE.TorusGeometry(0.28, 0.035, 8, 16), metal, 1.38, -0.06, 2.42, Math.PI / 2);
    add(this.group, new THREE.BoxGeometry(0.7, 0.06, 0.22), stripe, 0, -0.18, -2.15);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI), metal);
    dish.position.set(0.38, 1.42, 0.62);
    dish.rotation.x = -0.7;
    this.group.add(dish);
    const cabinGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 10),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 1.4, 1.8), toneMapped: false, transparent: true, opacity: 0.55 }),
    );
    cabinGlow.position.set(0, 0.78, -1.05);
    this.group.add(cabinGlow);
    this.engineLightL = new THREE.PointLight(0x66e7ff, 1.6, 10, 2);
    this.engineLightR = new THREE.PointLight(0x66e7ff, 1.6, 10, 2);
    this.engineLightL.position.set(-1.38, -0.06, 2.5);
    this.engineLightR.position.set(1.38, -0.06, 2.5);
    this.group.add(this.engineLightL, this.engineLightR);

    const navGeo = new THREE.SphereGeometry(0.075, 10, 10);
    this.navRed = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.12, 0.1), toneMapped: false }));
    this.navRed.position.set(-3.15, 0.1, 0.28);
    this.navGreen = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 2.2, 0.55), toneMapped: false }));
    this.navGreen.position.set(3.15, 0.1, 0.28);
    this.strobe = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.6, 2.8), toneMapped: false }));
    this.strobe.position.set(0, 1.48, 1.78);
    this.strobeTail = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.2, 1.6), toneMapped: false }));
    this.strobeTail.position.set(0, 0.55, 2.15);
    this.group.add(this.navRed, this.navGreen, this.strobe, this.strobeTail);

    const plumeGeo = new THREE.ConeGeometry(0.42, 1, 16, 1, true);
    plumeGeo.translate(0, 0.5, 0);
    const plumeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.35, 1.5, 2.4),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const coreMat = plumeMat.clone();
    coreMat.color = new THREE.Color(1.7, 2.2, 2.7);
    this.plumeMat = plumeMat;
    this.coreMat = coreMat;
    this.plumeL = new THREE.Mesh(plumeGeo, plumeMat);
    this.plumeR = new THREE.Mesh(plumeGeo, plumeMat);
    this.coreL = new THREE.Mesh(plumeGeo, coreMat);
    this.coreR = new THREE.Mesh(plumeGeo, coreMat);
    for (const p of [this.plumeL, this.coreL]) {
      p.rotation.x = Math.PI / 2;
      p.position.set(-1.38, -0.06, 2.46);
    }
    for (const p of [this.plumeR, this.coreR]) {
      p.rotation.x = Math.PI / 2;
      p.position.set(1.38, -0.06, 2.46);
    }
    this.coreL.scale.set(0.45, 0.7, 0.45);
    this.coreR.scale.set(0.45, 0.7, 0.45);
    this.group.add(this.plumeL, this.plumeR, this.coreL, this.coreR);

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
      { p: [-1.05, 0.58, -1.55], r: [0, 0, Math.PI], key: 'up' },
      { p: [1.05, 0.58, -1.55], r: [0, 0, Math.PI], key: 'up' },
      { p: [-1.05, -0.52, -1.15], r: [0, 0, 0], key: 'down' },
      { p: [1.05, -0.52, -1.15], r: [0, 0, 0], key: 'down' },
      { p: [-1.28, 0.12, 0.18], r: [0, 0, Math.PI / 2], key: 'left' },
      { p: [1.28, 0.12, 0.18], r: [0, 0, -Math.PI / 2], key: 'right' },
      { p: [-0.9, 0.22, 2.02], r: [-Math.PI / 2, 0, 0], key: 'yawL' },
      { p: [0.9, 0.22, 2.02], r: [-Math.PI / 2, 0, 0], key: 'yawR' },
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

    const shieldGeo = new THREE.SphereGeometry(3.25, 28, 18);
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

    this.spot = new THREE.SpotLight(0xd7ecff, 0, 52, 0.58, 0.5, 1.35);
    this.spot.position.set(0, -0.38, -1.25);
    this.spot.target = new THREE.Object3D();
    this.spot.target.position.set(0, -18, -2);
    this.spot.castShadow = false;

    this.group.add(this.shieldMesh, this.spot, this.spot.target, ...this.legs);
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

  update(dt, ctrl, terrain, blockers, simulate, assist) {
    this.time += dt;
    if (this.invuln > 0) this.invuln = Math.max(0, this.invuln - dt);
    if (simulate && !this.dead) this._integrate(dt, ctrl, terrain, blockers, assist || {});
    const ground = terrain.heightAt(this.group.position.x, this.group.position.z);
    const agl = this.group.position.y - ground;
    this._visuals(dt, ctrl, agl);
    this.group.updateMatrixWorld(true);
    return { agl, ground, impact: this._impact || 0 };
  }

  _integrate(dt, ctrl, terrain, blockers, assist) {
    this._impact = 0;
    const d = this.difficulty || DIFFICULTIES.easy;
    const thrust = 52 * (1 + this.upgrades.thrusters * 0.22);
    const boosting = ctrl.boost && ctrl.vertical >= 0;
    this.yaw += ctrl.lookX * (d.lookSens / 0.00225) + ctrl.yawStick * d.yawRate * dt;
    const pitching = Math.abs(ctrl.lookY) > 0.00005 || Math.abs(ctrl.pitchStick) > 0.05;
    this.pitch -= ctrl.lookY * (d.lookSens / 0.00225) * 0.78 + ctrl.pitchStick * d.pitchRate * dt;
    this.pitch = clamp(this.pitch, -0.72, 0.86);
    if (!pitching) this.pitch += (0 - this.pitch) * (1 - Math.exp(-d.autoLevel * dt));
    const targetRoll = clamp(-ctrl.yawStick * 0.48 - ctrl.strafe * 0.28 - ctrl.lookX * 6.2, -0.62, 0.62);
    const rollRate = d.autoLevel * 0.85;
    this.roll += (targetRoll - this.roll) * (1 - Math.exp(-rollRate * dt));
    if (Math.abs(ctrl.yawStick) < 0.08 && Math.abs(ctrl.strafe) < 0.08 && Math.abs(ctrl.lookX) < 0.0004) {
      this.roll += (0 - this.roll) * (1 - Math.exp(-d.autoLevel * 0.7 * dt));
    }
    this.group.rotation.x = this.pitch;
    this.group.rotation.y = -this.yaw;
    this.group.rotation.z = this.roll;

    this.forward(this._forward);
    this._right.set(1, 0, 0).applyQuaternion(this.group.quaternion);
    const boostMul = boosting ? 2.05 : 1;
    this.velocity.addScaledVector(this._forward, ctrl.throttle * thrust * boostMul * dt);
    this.velocity.addScaledVector(this._right, ctrl.strafe * thrust * 0.7 * dt);

    const grav = LUNAR_G;
    this.velocity.y -= grav * dt;
    const vThrust = 22 * (1 + this.upgrades.thrusters * 0.18);
    this.velocity.y += ctrl.vertical * vThrust * dt;
    if (boosting) this.velocity.y += 6.5 * dt;

    const translating = Math.abs(ctrl.throttle) > 0.08 || Math.abs(ctrl.strafe) > 0.08 || boosting;
    const damp = translating ? d.linDampMove * 0.72 : d.linDampIdle * 0.78;
    const horizDrag = Math.exp(-damp * dt);
    this.velocity.x *= horizDrag;
    this.velocity.z *= horizDrag;
    this.velocity.y *= Math.exp(-d.vertDamp * 0.7 * dt);
    if (!translating && Math.abs(ctrl.vertical) < 0.08) {
      const idle = Math.hypot(this.velocity.x, this.velocity.z);
      if (idle > 0.001) {
        const drop = Math.min(idle, (d.id === 'easy' ? 26 : d.id === 'standard' ? 12 : 4) * dt);
        this.velocity.x -= (this.velocity.x / idle) * drop;
        this.velocity.z -= (this.velocity.z / idle) * drop;
      }
      if (Math.hypot(this.velocity.x, this.velocity.z) < (d.id === 'easy' ? 0.55 : 0.35)) {
        this.velocity.x = 0;
        this.velocity.z = 0;
      }
    }

    const cap = boosting ? 92 + this.upgrades.thrusters * 6 : 50 + this.upgrades.thrusters * 4;
    const sp = Math.hypot(this.velocity.x, this.velocity.z);
    if (sp > cap) {
      const s = cap / sp;
      this.velocity.x *= s;
      this.velocity.z *= s;
    }

    const hoverWanted = (this.hoverLock || d.alwaysHover) && Math.abs(ctrl.vertical) < 0.15 && !boosting;
    if (!hoverWanted) this.captureHover = true;
    else if (this.captureHover) {
      const gNow = terrain.heightAt(this.group.position.x, this.group.position.z);
      this.hoverAgl = clamp(this.group.position.y - gNow, 6, 90);
      this.captureHover = false;
    }

    const pad = assist.pad;
    if (pad && d.padAssist > 0 && !this.landed) {
      const dx = pad.padX - this.group.position.x;
      const dz = pad.padZ - this.group.position.z;
      const dist = Math.hypot(dx, dz);
      const aglNow = this.group.position.y - terrain.heightAt(this.group.position.x, this.group.position.z);
      if (dist < d.padRadius && aglNow < 28 && ctrl.vertical < -0.05) {
        const pull = d.padAssist * (1 - dist / d.padRadius);
        this.velocity.x += dx * pull * 2.4 * dt;
        this.velocity.z += dz * pull * 2.4 * dt;
        if (this.velocity.y < -6) this.velocity.y += 18 * pull * dt;
        this.hoverAgl = Math.min(this.hoverAgl, Math.max(8, aglNow));
      }
    }

    this.group.position.addScaledVector(this.velocity, dt);

    const x = this.group.position.x;
    const z = this.group.position.z;
    if (blockers) {
      for (let i = 0; i < blockers.length; i++) {
        const b = blockers[i];
        const dx = x - b.x;
        const dz = z - b.z;
        const dist = Math.hypot(dx, dz);
        if (dist < b.r && dist > 0.001 && this.group.position.y < b.top) {
          const push = b.r - dist;
          this.group.position.x += (dx / dist) * push;
          this.group.position.z += (dz / dist) * push;
        }
      }
    }

    const ground = terrain.heightAt(this.group.position.x, this.group.position.z);
    const agl = this.group.position.y - ground;
    if (agl < d.cushionAlt && this.velocity.y < 0 && !this.landed) {
      const t = 1 - agl / d.cushionAlt;
      this.velocity.y += d.cushion * t * dt;
      if (this.velocity.y < -10) this.velocity.y *= Math.exp(-d.cushion * 0.08 * dt);
    }
    if (hoverWanted && agl < 160 && !this.landed) {
      const err = this.hoverAgl - agl;
      this.velocity.y += grav * dt;
      this.velocity.y += (err * 11.5 - this.velocity.y * 6.2) * dt;
    }

    const gear = 2.35;
    const onGround = this.group.position.y <= ground + gear;
    if (onGround) {
      const impact = Math.max(0, -this.velocity.y);
      this.group.position.y = ground + gear;
      this.velocity.y = Math.max(0, this.velocity.y);
      this._impact = impact;
      const landSpeed = d.id === 'easy' ? 12 : d.id === 'standard' ? 9 : 8;
      const slow = Math.hypot(this.velocity.x, this.velocity.z) < landSpeed && ctrl.throttle <= 0.1 && !boosting && ctrl.vertical <= 0;
      if (slow && impact < d.hardLand + 10) {
        this.velocity.x *= Math.exp(-8 * dt);
        this.velocity.z *= Math.exp(-8 * dt);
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
    if (this._impact > d.hardLand) {
      this.applyDamage((this._impact - d.hardLand) * 1.55 * armor);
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
    const len = (0.28 + this.engine * 2.35) * flicker;
    const wide = 0.68 + this.engine * 0.58;
    this.plumeL.scale.set(wide, len, wide);
    this.plumeR.scale.set(wide, len, wide);
    this.coreL.scale.set(wide * 0.45, len * 0.72, wide * 0.45);
    this.coreR.scale.set(wide * 0.45, len * 0.72, wide * 0.45);
    const boost = ctrl && ctrl.boost;
    this.plumeMat.color.setRGB(boost ? 1.35 : 0.28, boost ? 0.78 : 1.5, boost ? 0.3 : 2.55);
    this.nozzleMat.color.setRGB(boost ? 1.55 : 0.22, boost ? 0.92 : 1.15, boost ? 0.32 : 1.85);
    this.intakeMat.color.setRGB(0.2 + this.engine * 0.25, 1.1 + this.engine * 0.4, 1.8 + this.engine * 0.5);
    const deploy = clamp(1 - (agl - 3) / 24, 0, 1);
    const squat = this.landed ? 0.12 : 0;
    for (const leg of this.legs) {
      const side = leg.userData.side;
      const front = leg.userData.front;
      const fold = 1 - deploy;
      leg.rotation.z = -side * (0.18 + fold * 1.08);
      leg.rotation.x = -front * fold * 0.52;
      leg.position.y = -0.42 - squat;
    }
    this.shieldMat.opacity = this.shieldFlash * 0.5;
    this.shieldFlash = Math.max(0, this.shieldFlash - dt * 1.7);
    const s = 1 + Math.sin(this.time * 28) * this.shieldFlash * 0.03;
    this.shieldMesh.scale.setScalar(s);
    const blink = Math.sin(this.time * 5.5) > 0;
    this.navRed.visible = blink;
    this.navGreen.visible = !blink || this.engine > 0.5;
    const strobeOn = Math.sin(this.time * 9.5) > 0.72;
    this.strobe.visible = strobeOn;
    this.strobeTail.visible = Math.sin(this.time * 7.2 + 1.2) > 0.55;
    const aglFactor = clamp(1 - agl / 42, 0, 1);
    this.spot.intensity = aglFactor * (38 + this.engine * 62);
    if (this.engineLightL) {
      const glow = 0.8 + this.engine * 3.4;
      this.engineLightL.intensity = glow;
      this.engineLightR.intensity = glow;
    }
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
