import * as THREE from 'three';
import { WEAPONS } from './config.js';
import { clamp, mulberry32 } from './noise.js';

function droneMesh() {
  const g = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({
    color: 0x4a3030, metalness: 0.72, roughness: 0.34, emissive: 0x3a1010, emissiveIntensity: 0.55,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x14181e, metalness: 0.6, roughness: 0.45 });
  const body = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 2), hull);
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), dark);
  belly.scale.set(1.1, 0.55, 1.2);
  belly.position.y = -0.35;
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.22, 0.16), toneMapped: false }),
  );
  eye.position.set(0, 0.08, -0.72);
  const eyeRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.04, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x8a3030, metalness: 0.5, roughness: 0.4, emissive: 0x661010, emissiveIntensity: 0.8 }),
  );
  eyeRing.position.copy(eye.position);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.07, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0x8a939e, metalness: 0.82, roughness: 0.28 }),
  );
  ring.rotation.x = Math.PI / 2;
  const rotorA = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.04, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x6a7380, metalness: 0.7, roughness: 0.35 }),
  );
  rotorA.position.y = 0.55;
  const rotorB = rotorA.clone();
  rotorB.rotation.y = Math.PI / 2;
  const gunL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.7), dark);
  gunL.position.set(-0.55, -0.15, -0.7);
  const gunR = gunL.clone();
  gunR.position.x = 0.55;
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.28, 0.12), toneMapped: false }),
  );
  glow.position.y = -0.72;
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.7), hull);
  fin.position.set(0, 0.55, 0.55);
  g.add(body, belly, eye, eyeRing, ring, rotorA, rotorB, gunL, gunR, glow, fin);
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.85, 12, 10),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.6, 0.18, 0.12),
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  g.add(halo);
  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.25, 0.15), toneMapped: false }),
  );
  marker.position.y = 1.7;
  g.add(marker);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.9, 6), dark);
  antenna.position.set(0, 1.15, 0.1);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6, 0, Math.PI), hull);
  dish.position.set(0, 1.55, 0.1);
  g.add(antenna, dish);
  g.scale.setScalar(1.85);
  g.userData.ring = ring;
  g.userData.rotorA = rotorA;
  g.userData.rotorB = rotorB;
  g.userData.eye = eye;
  g.userData.halo = halo;
  return g;
}

function raiderMesh() {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x6a4036, metalness: 0.66, roughness: 0.4, emissive: 0x2a100c, emissiveIntensity: 0.4,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2220, metalness: 0.55, roughness: 0.46 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.62, 4.4), hullMat);
  hull.castShadow = true;
  const spine = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.38, 3.2), dark);
  spine.position.y = 0.42;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.5, 6), dark);
  nose.rotation.x = -Math.PI / 2;
  nose.position.set(0, -0.04, -2.85);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.07, 1.35), dark);
  wing.position.set(0, 0, 0.35);
  const podL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 1.6, 10), hullMat);
  podL.rotation.x = Math.PI / 2;
  podL.position.set(-1.7, -0.12, 0.6);
  const podR = podL.clone();
  podR.position.x = 1.7;
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.15, 0.28), toneMapped: false }),
  );
  lamp.position.set(0, 0.18, -2.95);
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.3, 0.2), toneMapped: false }),
  );
  eye.position.set(0, 0.28, -1.6);
  g.add(hull, spine, nose, wing, podL, podR, lamp, eye);
  g.scale.setScalar(1.18);
  return g;
}

export class Combat {
  constructor(scene, colonies) {
    this.scene = scene;
    this.enemies = [];
    this.bolts = [];
    this.missiles = [];
    this.hostile = [];
    this.aimAssist = 1;
    this.lockDot = 0.42;
    this.lockRange = 320;
    this.enemyDamage = 0.52;
    this.enemyFire = 1.35;
    this.combatMode = false;
    this._tmp = new THREE.Vector3();
    this._tmp2 = new THREE.Vector3();
    this._fwd = new THREE.Vector3();
    this._aim = new THREE.Vector3();
    const rng = mulberry32(90210);
    const spots = [
      [220, 180], [-260, 420], [640, -120], [-480, -360], [300, -560], [-900, 420], [860, 480],
      [140, 640], [-700, 40], [520, 760], [-200, -900], [980, 120], [-1040, -220], [40, 980],
    ];
    spots.forEach((s, i) => {
      const kind = i % 3 === 2 ? 'raider' : 'drone';
      const mesh = kind === 'drone' ? droneMesh() : raiderMesh();
      scene.add(mesh);
      this.enemies.push({
        id: kind === 'drone' ? `DRN-${11 + i}` : `RDR-${2 + i}`,
        kind,
        mesh,
        x: s[0],
        z: s[1],
        y: 0,
        vx: 0,
        vz: 0,
        yaw: rng() * Math.PI * 2,
        hp: kind === 'drone' ? 64 : 150,
        maxHp: kind === 'drone' ? 64 : 150,
        alive: true,
        radius: kind === 'drone' ? 3.4 : 4.2,
        cooldown: 1 + rng() * 2,
        respawn: 0,
        stun: 0,
        phase: rng() * 10,
        home: s.slice(),
        patrol: s.slice(),
        orbit: kind === 'drone' ? 22 : 30,
        aggro: kind === 'drone' ? 230 : 280,
      });
    });

    const boltGeo = new THREE.BoxGeometry(0.14, 0.14, 1.7);
    this.boltGeo = boltGeo;
    const makeBolt = (color) => {
      const mesh = new THREE.Mesh(
        boltGeo,
        new THREE.MeshBasicMaterial({ color, toneMapped: false }),
      );
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      return {
        mesh, alive: false, life: 0, damage: 0, vx: 0, vy: 0, vz: 0, x: 0, y: 0, z: 0,
        hostile: false, radius: 2.2, kind: 'pulse',
      };
    };
    for (let i = 0; i < 56; i++) this.bolts.push(makeBolt(new THREE.Color(0.7, 2.4, 3.2)));
    for (let i = 0; i < 24; i++) this.hostile.push(makeBolt(new THREE.Color(2.6, 0.35, 0.2)));

    const missileGeo = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.14, 1.3, 8),
      new THREE.MeshStandardMaterial({ color: 0xd0d6de, metalness: 0.7, roughness: 0.35 }),
    );
    body.rotation.x = Math.PI / 2;
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.4, 8),
      new THREE.MeshStandardMaterial({ color: 0xffb25a, metalness: 0.4, roughness: 0.4 }),
    );
    tip.rotation.x = -Math.PI / 2;
    tip.position.z = -0.8;
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.7, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(1.6, 0.7, 0.25),
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    flame.geometry.translate(0, 0.35, 0);
    flame.rotation.x = Math.PI / 2;
    flame.position.z = 0.7;
    missileGeo.add(body, tip, flame);
    this.missileProto = missileGeo;
    for (let i = 0; i < 12; i++) {
      const mesh = missileGeo.clone(true);
      mesh.visible = false;
      scene.add(mesh);
      this.missiles.push({
        mesh, alive: false, life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, speed: 40, target: null, damage: 40,
      });
    }

    this.empFlash = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 14),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(0.55, 1.6, 2.6),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.BackSide,
        toneMapped: false,
      }),
    );
    this.empFlash.visible = false;
    scene.add(this.empFlash);
    this.empT = 0;
  }

  applyDifficulty(diff, combatMode) {
    this.aimAssist = diff.aimAssist;
    this.lockDot = combatMode ? Math.min(diff.lockDot, 0.28) : diff.lockDot;
    this.lockRange = combatMode ? diff.lockRange + 40 : diff.lockRange;
    this.enemyDamage = diff.enemyDamage;
    this.enemyFire = diff.enemyFire;
    this.combatMode = combatMode;
  }

  _alloc(pool) {
    for (let i = 0; i < pool.length; i++) if (!pool[i].alive) return pool[i];
    return null;
  }

  _aimDir(ship, target, assist) {
    this._fwd.set(0, 0, -1).applyQuaternion(ship.group.quaternion);
    this._aim.copy(this._fwd);
    if (!target || !target.alive || assist <= 0) return this._aim;
    this._tmp.set(target.x - ship.group.position.x, target.y - ship.group.position.y, target.z - ship.group.position.z);
    const dist = this._tmp.length() || 1;
    const speed = 240;
    const lead = dist / speed;
    this._tmp.x += (target.vx || 0) * lead;
    this._tmp.z += (target.vz || 0) * lead;
    this._tmp.normalize();
    const mag = this.combatMode ? Math.min(1, assist + 0.28) : assist;
    this._aim.lerp(this._tmp, mag * (this.combatMode ? 0.94 : 0.82)).normalize();
    return this._aim;
  }

  firePulse(ship, damage, target) {
    const spec = WEAPONS[0];
    const dir = this._aimDir(ship, target, this.aimAssist);
    const bolt = this._alloc(this.bolts);
    if (!bolt) return;
    ship.muzzle(Math.random() > 0.5 ? 1 : 0, this._tmp);
    bolt.alive = true;
    bolt.life = spec.life;
    bolt.damage = damage;
    bolt.radius = spec.radius + (this.combatMode ? 0.8 : 0);
    bolt.kind = 'pulse';
    bolt.x = this._tmp.x;
    bolt.y = this._tmp.y;
    bolt.z = this._tmp.z;
    bolt.vx = dir.x * spec.speed + ship.velocity.x;
    bolt.vy = dir.y * spec.speed + ship.velocity.y;
    bolt.vz = dir.z * spec.speed + ship.velocity.z;
    bolt.mesh.material.color.setRGB(spec.color[0], spec.color[1], spec.color[2]);
    bolt.mesh.scale.set(0.7, 0.7, 0.85);
    bolt.mesh.visible = true;
    bolt.mesh.position.set(bolt.x, bolt.y, bolt.z);
  }

  firePlasma(ship, damage, target) {
    const spec = WEAPONS[1];
    const dir = this._aimDir(ship, target, this.aimAssist * 0.85);
    for (let m = 0; m < 2; m++) {
      const bolt = this._alloc(this.bolts);
      if (!bolt) return;
      ship.muzzle(m, this._tmp);
      bolt.alive = true;
      bolt.life = spec.life;
      bolt.damage = damage;
      bolt.radius = spec.radius + (this.combatMode ? 0.5 : 0);
      bolt.kind = 'plasma';
      bolt.x = this._tmp.x;
      bolt.y = this._tmp.y;
      bolt.z = this._tmp.z;
      bolt.vx = dir.x * spec.speed + ship.velocity.x;
      bolt.vy = dir.y * spec.speed + ship.velocity.y;
      bolt.vz = dir.z * spec.speed + ship.velocity.z;
      bolt.mesh.material.color.setRGB(spec.color[0], spec.color[1], spec.color[2]);
      bolt.mesh.scale.set(1.35, 1.35, 1.25);
      bolt.mesh.visible = true;
      bolt.mesh.position.set(bolt.x, bolt.y, bolt.z);
    }
  }

  fireMissile(ship, target, damage) {
    const missile = this._alloc(this.missiles);
    if (!missile) return false;
    this._tmp.copy(ship.missileLocal).applyQuaternion(ship.group.quaternion).add(ship.group.position);
    this._fwd.set(0, 0, -1).applyQuaternion(ship.group.quaternion);
    missile.alive = true;
    missile.life = 4.6;
    missile.damage = damage;
    missile.target = target && target.alive ? target : this.nearestHostile(ship, 280);
    missile.x = this._tmp.x;
    missile.y = this._tmp.y;
    missile.z = this._tmp.z;
    missile.speed = 52;
    missile.vx = this._fwd.x * 52 + ship.velocity.x;
    missile.vy = this._fwd.y * 52 + ship.velocity.y;
    missile.vz = this._fwd.z * 52 + ship.velocity.z;
    missile.mesh.visible = true;
    missile.mesh.position.set(missile.x, missile.y, missile.z);
    return true;
  }

  fireEmp(ship, damage, radius) {
    const origin = ship.group.position;
    const hits = [];
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dist = Math.hypot(e.x - origin.x, e.y - origin.y, e.z - origin.z);
      if (dist > radius) continue;
      const falloff = 1 - dist / radius;
      e.hp -= damage * (0.45 + falloff * 0.7);
      e.stun = 2.4 + falloff * 1.4;
      hits.push(e);
    }
    for (const b of this.hostile) {
      if (!b.alive) continue;
      const dist = Math.hypot(b.x - origin.x, b.y - origin.y, b.z - origin.z);
      if (dist < radius * 1.05) {
        b.alive = false;
        b.mesh.visible = false;
      }
    }
    this.empFlash.visible = true;
    this.empFlash.position.copy(origin);
    this.empFlash.scale.setScalar(2);
    this.empFlash.material.opacity = 0.28;
    this.empT = 0.38;
    this._empRadius = radius;
    return hits;
  }

  fireHostile(enemy, playerPos) {
    const bolt = this._alloc(this.hostile);
    if (!bolt) return;
    bolt.alive = true;
    bolt.life = 2.4;
    bolt.damage = (enemy.kind === 'drone' ? 8 : 13) * this.enemyDamage;
    bolt.radius = 2.4;
    bolt.x = enemy.x;
    bolt.y = enemy.y;
    bolt.z = enemy.z;
    this._tmp.set(playerPos.x - enemy.x, playerPos.y - enemy.y, playerPos.z - enemy.z);
    const len = this._tmp.length() || 1;
    const speed = enemy.kind === 'drone' ? 78 : 64;
    bolt.vx = (this._tmp.x / len) * speed;
    bolt.vy = (this._tmp.y / len) * speed;
    bolt.vz = (this._tmp.z / len) * speed;
    bolt.mesh.visible = true;
    bolt.mesh.scale.set(1, 1, 1);
  }

  nearestHostile(ship, range = 420) {
    let best = null;
    let bestD = range;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.x - ship.group.position.x, e.y - ship.group.position.y, e.z - ship.group.position.z);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  update(dt, ship, terrain, onKill, onPlayerHit, simulate) {
    const t = performance.now() * 0.001;
    if (this.empT > 0) {
      this.empT -= dt;
      const u = 1 - Math.max(0, this.empT) / 0.45;
      this.empFlash.scale.setScalar(2 + u * (this._empRadius || 36));
      this.empFlash.material.opacity = Math.max(0, this.empT / 0.45) * 0.5;
      if (this.empT <= 0) this.empFlash.visible = false;
    }
    if (simulate) {
      for (const e of this.enemies) {
        if (!e.alive) {
          e.respawn -= dt;
          if (e.respawn <= 0) {
            e.alive = true;
            e.hp = e.maxHp;
            e.stun = 0;
            const ang = Math.random() * Math.PI * 2;
            const rad = 250 + Math.random() * 900;
            e.x = Math.cos(ang) * rad;
            e.z = Math.sin(ang) * rad;
            e.patrol[0] = e.x;
            e.patrol[1] = e.z;
            e.mesh.visible = true;
          }
          continue;
        }
        if (e.stun > 0) {
          e.stun -= dt;
          e.vx = 0;
          e.vz = 0;
          e.mesh.position.set(e.x, e.y, e.z);
          e.mesh.rotation.z = Math.sin(t * 18) * 0.25;
          continue;
        }
        e.mesh.rotation.z *= 0.9;
        const dx = ship.group.position.x - e.x;
        const dz = ship.group.position.z - e.z;
        const dist = Math.hypot(dx, dz);
        let tx;
        let tz;
        if (dist < e.aggro && !ship.dead) {
          const ang = Math.atan2(dx, dz) + t * (e.kind === 'drone' ? 0.7 : 0.35) + e.phase;
          const orbit = dist < e.orbit + 8 ? e.orbit : dist * 0.65;
          tx = ship.group.position.x - Math.sin(ang) * orbit;
          tz = ship.group.position.z - Math.cos(ang) * orbit;
          e.cooldown -= dt;
          if (e.cooldown <= 0 && dist < e.aggro * 0.85) {
            e.cooldown = (e.kind === 'drone' ? 1.35 : 1.8) * this.enemyFire;
            this.fireHostile(e, ship.group.position);
          }
        } else {
          tx = e.patrol[0] + Math.sin(t * 0.25 + e.phase) * 40;
          tz = e.patrol[1] + Math.cos(t * 0.22 + e.phase) * 40;
        }
        const mx = tx - e.x;
        const mz = tz - e.z;
        const md = Math.hypot(mx, mz) || 1;
        const speed = e.kind === 'drone' ? 26 : 18;
        e.vx = (mx / md) * speed;
        e.vz = (mz / md) * speed;
        e.x += e.vx * dt;
        e.z += e.vz * dt;
        e.yaw = Math.atan2(mx, mz);
        const ground = terrain.heightAt(e.x, e.z);
        const alt = e.kind === 'drone' ? 24 + Math.sin(t * 1.5 + e.phase) * 2.4 : 12 + Math.sin(t * 0.8 + e.phase) * 1.1;
        e.y = ground + alt;
        e.mesh.position.set(e.x, e.y, e.z);
        e.mesh.rotation.y = e.yaw;
        if (e.mesh.userData.ring) e.mesh.userData.ring.rotation.z += dt * 2.4;
        if (e.mesh.userData.rotorA) {
          e.mesh.userData.rotorA.rotation.y += dt * 14;
          e.mesh.userData.rotorB.rotation.y += dt * 14;
        }
        if (e.mesh.userData.eye) {
          const pulse = 1.8 + Math.sin(t * 8 + e.phase) * 0.7;
          e.mesh.userData.eye.material.color.setRGB(pulse, 0.18, 0.12);
        }
      }
    } else {
      for (const e of this.enemies) {
        if (!e.alive) continue;
        e.mesh.position.set(e.x, e.y, e.z);
        if (e.mesh.userData.ring) e.mesh.userData.ring.rotation.z += dt;
      }
    }

    const pools = [this.bolts, this.hostile];
    for (const pool of pools) {
      for (const b of pool) {
        if (!b.alive) continue;
        b.life -= dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        if (b.life <= 0 || b.y < terrain.heightAt(b.x, b.z) + 0.3) {
          b.alive = false;
          b.mesh.visible = false;
          continue;
        }
        b.mesh.position.set(b.x, b.y, b.z);
        b.mesh.lookAt(b.x + b.vx, b.y + b.vy, b.z + b.vz);
        if (pool === this.bolts) {
          for (const e of this.enemies) {
            if (!e.alive) continue;
            const hitR = (b.radius || 2.2) + e.radius * 0.35;
            const d2 = (e.x - b.x) ** 2 + (e.y - b.y) ** 2 + (e.z - b.z) ** 2;
            if (d2 < hitR * hitR) {
              e.hp -= b.damage;
              b.alive = false;
              b.mesh.visible = false;
              if (e.hp <= 0) {
                e.alive = false;
                e.mesh.visible = false;
                e.respawn = 36;
                onKill(e);
              } else onKill(null, e);
              break;
            }
          }
        } else if (!ship.dead) {
          const d2 = (ship.group.position.x - b.x) ** 2 + (ship.group.position.y - b.y) ** 2 + (ship.group.position.z - b.z) ** 2;
          if (d2 < 3.1 * 3.1) {
            b.alive = false;
            b.mesh.visible = false;
            onPlayerHit(b.damage, b);
          }
        }
      }
    }

    for (const m of this.missiles) {
      if (!m.alive) continue;
      m.life -= dt;
      m.speed = Math.min(128, m.speed + 54 * dt);
      if ((!m.target || !m.target.alive) && this.combatMode) m.target = this.nearestHostile(ship, 300);
      if (m.target && m.target.alive) {
        this._tmp.set(m.target.x - m.x, m.target.y - m.y, m.target.z - m.z);
        const len = this._tmp.length() || 1;
        this._tmp.multiplyScalar(1 / len);
        const vx = m.vx;
        const vy = m.vy;
        const vz = m.vz;
        const vlen = Math.hypot(vx, vy, vz) || 1;
        const cx = vx / vlen;
        const cy = vy / vlen;
        const cz = vz / vlen;
        const turn = clamp((this.combatMode ? 3.6 : 2.8) * dt, 0, 1);
        const nx = cx + (this._tmp.x - cx) * turn;
        const ny = cy + (this._tmp.y - cy) * turn;
        const nz = cz + (this._tmp.z - cz) * turn;
        const nl = Math.hypot(nx, ny, nz) || 1;
        m.vx = (nx / nl) * m.speed;
        m.vy = (ny / nl) * m.speed;
        m.vz = (nz / nl) * m.speed;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.z += m.vz * dt;
      m.mesh.position.set(m.x, m.y, m.z);
      m.mesh.lookAt(m.x + m.vx, m.y + m.vy, m.z + m.vz);
      let boom = m.life <= 0 || m.y < terrain.heightAt(m.x, m.z);
      if (!boom && m.target && m.target.alive) {
        const d2 = (m.target.x - m.x) ** 2 + (m.target.y - m.y) ** 2 + (m.target.z - m.z) ** 2;
        if (d2 < 16) {
          m.target.hp -= m.damage;
          boom = true;
          if (m.target.hp <= 0) {
            m.target.alive = false;
            m.target.mesh.visible = false;
            m.target.respawn = 36;
            onKill(m.target);
          }
        }
      }
      if (boom) {
        m.alive = false;
        m.mesh.visible = false;
        m._explode = true;
      }
    }
  }

  consumeExplosions() {
    const hits = [];
    for (const m of this.missiles) {
      if (m._explode) {
        hits.push({ x: m.x, y: m.y, z: m.z, scale: 1.15 });
        m._explode = false;
      }
    }
    return hits;
  }

  bestLock(ship, forward, current = null) {
    const range = this.lockRange + ship.upgrades.weapons * 18;
    if (this.combatMode && current && current.alive) {
      const dx = current.x - ship.group.position.x;
      const dy = current.y - ship.group.position.y;
      const dz = current.z - ship.group.position.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist <= range * 1.35 && dist >= 1) return current;
    }
    let best = null;
    let bestDot = this.lockDot;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.x - ship.group.position.x;
      const dy = e.y - ship.group.position.y;
      const dz = e.z - ship.group.position.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > range || dist < 2) continue;
      const dot = (dx * forward.x + dy * forward.y + dz * forward.z) / dist;
      if (dot > bestDot) {
        bestDot = dot;
        best = e;
      }
    }
    if (!best && this.combatMode) best = this.nearestHostile(ship, range);
    return best;
  }
}
