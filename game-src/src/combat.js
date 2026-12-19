import * as THREE from 'three';
import { clamp, mulberry32 } from './noise.js';

function droneMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.15, 0),
    new THREE.MeshStandardMaterial({ color: 0x2a3038, metalness: 0.75, roughness: 0.35 }),
  );
  body.castShadow = true;
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.25, 0.18), toneMapped: false }),
  );
  eye.position.z = -0.2;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.07, 8, 20),
    new THREE.MeshStandardMaterial({ color: 0x8a939e, metalness: 0.8, roughness: 0.3 }),
  );
  ring.rotation.x = Math.PI / 2;
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.3, 0.15), toneMapped: false }),
  );
  glow.position.y = -0.7;
  g.add(body, eye, ring, glow);
  g.userData.ring = ring;
  return g;
}

function raiderMesh() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.7, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x5a3a32, metalness: 0.62, roughness: 0.42 }),
  );
  hull.castShadow = true;
  const nose = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.45, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x2a2424, metalness: 0.5, roughness: 0.45 }),
  );
  nose.position.set(0, -0.05, -2.6);
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(5.4, 0.08, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x3a2a28, metalness: 0.5, roughness: 0.5 }),
  );
  wing.position.set(0, 0, 0.4);
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.1, 0.3), toneMapped: false }),
  );
  lamp.position.set(0, 0.2, -2.9);
  g.add(hull, nose, wing, lamp);
  return g;
}

export class Combat {
  constructor(scene, colonies) {
    this.scene = scene;
    this.enemies = [];
    this.bolts = [];
    this.missiles = [];
    this.hostile = [];
    this._tmp = new THREE.Vector3();
    this._tmp2 = new THREE.Vector3();
    this._fwd = new THREE.Vector3();
    const rng = mulberry32(90210);
    const spots = [
      [220, 180], [-260, 420], [640, -120], [-480, -360], [300, -560], [-900, 420], [860, 480],
      [140, 640], [-700, 40], [520, 760], [-200, -900],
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
        yaw: rng() * Math.PI * 2,
        hp: kind === 'drone' ? 64 : 150,
        maxHp: kind === 'drone' ? 64 : 150,
        alive: true,
        radius: kind === 'drone' ? 2.3 : 3.6,
        cooldown: 1 + rng() * 2,
        respawn: 0,
        phase: rng() * 10,
        home: s.slice(),
        patrol: s.slice(),
        orbit: kind === 'drone' ? 22 : 30,
        aggro: kind === 'drone' ? 210 : 260,
      });
    });

    const boltGeo = new THREE.BoxGeometry(0.12, 0.12, 1.5);
    this.boltGeo = boltGeo;
    const makeBolt = (color) => {
      const mesh = new THREE.Mesh(
        boltGeo,
        new THREE.MeshBasicMaterial({ color, toneMapped: false }),
      );
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { mesh, alive: false, life: 0, damage: 0, vx: 0, vy: 0, vz: 0, x: 0, y: 0, z: 0, hostile: false };
    };
    for (let i = 0; i < 36; i++) this.bolts.push(makeBolt(new THREE.Color(0.7, 2.4, 3.2)));
    for (let i = 0; i < 20; i++) this.hostile.push(makeBolt(new THREE.Color(2.6, 0.35, 0.2)));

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
    for (let i = 0; i < 10; i++) {
      const mesh = missileGeo.clone(true);
      mesh.visible = false;
      scene.add(mesh);
      this.missiles.push({
        mesh, alive: false, life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, speed: 40, target: null, damage: 40,
      });
    }
  }

  _alloc(pool) {
    for (let i = 0; i < pool.length; i++) if (!pool[i].alive) return pool[i];
    return null;
  }

  firePlasma(ship, damage) {
    this._fwd.set(0, 0, -1).applyQuaternion(ship.group.quaternion);
    for (let m = 0; m < 2; m++) {
      const bolt = this._alloc(this.bolts);
      if (!bolt) return;
      ship.muzzle(m, this._tmp);
      bolt.alive = true;
      bolt.life = 1.35;
      bolt.damage = damage;
      bolt.x = this._tmp.x;
      bolt.y = this._tmp.y;
      bolt.z = this._tmp.z;
      const speed = 230;
      bolt.vx = this._fwd.x * speed + ship.velocity.x;
      bolt.vy = this._fwd.y * speed + ship.velocity.y;
      bolt.vz = this._fwd.z * speed + ship.velocity.z;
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
    missile.life = 4.2;
    missile.damage = damage;
    missile.target = target && target.alive ? target : null;
    missile.x = this._tmp.x;
    missile.y = this._tmp.y;
    missile.z = this._tmp.z;
    missile.speed = 48;
    missile.vx = this._fwd.x * 48 + ship.velocity.x;
    missile.vy = this._fwd.y * 48 + ship.velocity.y;
    missile.vz = this._fwd.z * 48 + ship.velocity.z;
    missile.mesh.visible = true;
    missile.mesh.position.set(missile.x, missile.y, missile.z);
    return true;
  }

  fireHostile(enemy, playerPos) {
    const bolt = this._alloc(this.hostile);
    if (!bolt) return;
    bolt.alive = true;
    bolt.life = 2.4;
    bolt.damage = enemy.kind === 'drone' ? 8 : 13;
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
  }

  update(dt, ship, terrain, onKill, onPlayerHit, simulate) {
    const t = performance.now() * 0.001;
    if (simulate) {
      for (const e of this.enemies) {
        if (!e.alive) {
          e.respawn -= dt;
          if (e.respawn <= 0) {
            e.alive = true;
            e.hp = e.maxHp;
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
            e.cooldown = e.kind === 'drone' ? 1.35 : 1.8;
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
        e.x += (mx / md) * speed * dt;
        e.z += (mz / md) * speed * dt;
        e.yaw = Math.atan2(mx, mz);
        const ground = terrain.heightAt(e.x, e.z);
        const alt = e.kind === 'drone' ? 16 + Math.sin(t * 1.5 + e.phase) * 2.2 : 8.5 + Math.sin(t * 0.8 + e.phase) * 1.1;
        e.y = ground + alt;
        e.mesh.position.set(e.x, e.y, e.z);
        e.mesh.rotation.y = e.yaw;
        if (e.mesh.userData.ring) e.mesh.userData.ring.rotation.z += dt * 2.4;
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
            const d2 = (e.x - b.x) ** 2 + (e.y - b.y) ** 2 + (e.z - b.z) ** 2;
            if (d2 < e.radius * e.radius) {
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
      m.speed = Math.min(120, m.speed + 50 * dt);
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
        const turn = clamp(2.6 * dt, 0, 1);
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
        if (d2 < 12) {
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

  bestLock(ship, forward) {
    let best = null;
    let bestDot = 0.86;
    const range = 240 + ship.upgrades.weapons * 18;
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
    return best;
  }
}
