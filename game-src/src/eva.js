import * as THREE from 'three';
import { clamp } from './noise.js';

function makeAstronaut() {
  const g = new THREE.Group();
  const suit = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, metalness: 0.18, roughness: 0.42 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd4a24a, metalness: 0.72, roughness: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a222c, metalness: 0.4, roughness: 0.5 });
  const visor = new THREE.MeshStandardMaterial({
    color: 0x7ad7ff, metalness: 0.2, roughness: 0.08, emissive: 0x3ec8ff, emissiveIntensity: 1.4,
    transparent: true, opacity: 0.82,
  });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.42, 6, 10), suit);
  torso.position.y = 1.12;
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.18), gold);
  chest.position.set(0, 1.22, 0.22);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.52, 0.22), dark);
  pack.position.set(0, 1.18, -0.28);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.42, 8), gold);
  tank.position.set(0.12, 1.2, -0.4);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), suit);
  helmet.position.y = 1.68;
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), visor);
  glass.position.set(0, 1.68, 0.08);
  glass.rotation.x = 0.35;
  const lamp = new THREE.SpotLight(0xfff1c8, 0, 22, 0.38, 0.42, 1.15);
  lamp.position.set(0.12, 1.72, 0.18);
  lamp.target = new THREE.Object3D();
  lamp.target.position.set(0.4, 0.4, 2.4);
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 3.4, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.6, 1.45, 0.85),
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }),
  );
  cone.rotation.x = Math.PI / 2;
  cone.position.set(0.12, 1.55, 1.7);
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.38, 4, 8), suit);
  armL.position.set(-0.34, 1.12, 0.04);
  armL.rotation.z = 0.35;
  const armR = armL.clone();
  armR.position.x = 0.34;
  armR.rotation.z = -0.35;
  const cutter = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.42, 8), gold);
  cutter.position.set(0.42, 0.92, 0.28);
  cutter.rotation.x = 1.1;
  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.42, 4, 8), suit);
  legL.position.set(-0.12, 0.42, 0);
  const legR = legL.clone();
  legR.position.x = 0.12;
  const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.26), gold);
  bootL.position.set(-0.12, 0.08, 0.04);
  const bootR = bootL.clone();
  bootR.position.x = 0.12;
  const crate = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.28, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x7dffa8, emissive: 0x1a6a40, emissiveIntensity: 0.8, metalness: 0.3, roughness: 0.4 }),
  );
  crate.position.set(0.28, 0.72, 0.32);
  crate.visible = false;
  g.add(torso, chest, pack, tank, helmet, glass, lamp, lamp.target, cone, armL, armR, cutter, legL, legR, bootL, bootR, crate);
  g.scale.setScalar(1.7);
  g.userData = { armL, armR, legL, legR, cutter, crate, lamp, visor, cone };
  g.visible = false;
  return g;
}

export class EvaSequence {
  constructor(scene) {
    this.scene = scene;
    this.astro = makeAstronaut();
    scene.add(this.astro);
    this.active = false;
    this.t = 0;
    this.duration = 3.5;
    this.target = null;
    this.kind = 'wreck';
    this.shipPos = new THREE.Vector3();
    this.goal = new THREE.Vector3();
    this.camFrom = new THREE.Vector3();
    this.lookFrom = new THREE.Vector3();
    this.done = false;
    this.sparks = false;
  }

  start(ship, target, kind) {
    this.active = true;
    this.done = false;
    this.t = 0;
    this.kind = kind;
    this.target = target;
    this.shipPos.copy(ship.group.position);
    this.goal.set(target.x, target.groundY || 0, target.z);
    this.astro.visible = true;
    const gy = target.groundY || ship.group.position.y - 2.4;
    this.astro.position.set(ship.group.position.x + 3.2, gy + 0.08, ship.group.position.z + 2.4);
    this.astro.userData.crate.visible = false;
    this.astro.userData.lamp.intensity = 22;
    this.sparks = false;
    this.camReady = false;
  }

  stop() {
    this.active = false;
    this.astro.visible = false;
    this.astro.userData.lamp.intensity = 0;
    this.done = false;
  }

  update(dt, camera, terrain, fx) {
    if (!this.active) return false;
    this.t += dt;
    const u = clamp(this.t / this.duration, 0, 1);
    const ground = terrain.heightAt(this.astro.position.x, this.astro.position.z);
    const ship = this.shipPos;
    const goal = this.goal;
    const hop = Math.abs(Math.sin(this.t * 7.4)) * 0.55;
    let px;
    let pz;
    if (u < 0.18) {
      const k = u / 0.18;
      px = ship.x + 1.6;
      pz = ship.z + 0.8;
      this.astro.position.set(px, ground + 0.05 + hop * 0.3, pz);
    } else if (u < 0.48) {
      const k = (u - 0.18) / 0.3;
      px = THREE.MathUtils.lerp(ship.x + 1.6, goal.x, k);
      pz = THREE.MathUtils.lerp(ship.z + 0.8, goal.z, k);
      const g = terrain.heightAt(px, pz);
      this.astro.position.set(px, g + 0.05 + hop, pz);
      if (fx && hop > 0.42) fx.dust(px, g, pz, 0, 0, 0.7);
    } else if (u < 0.7) {
      px = goal.x;
      pz = goal.z;
      const g = terrain.heightAt(px, pz);
      this.astro.position.set(px, g + 0.08, pz);
      this.sparks = true;
      if (fx) {
        fx.burst(
          new THREE.Vector3(goal.x, (this.target.groundY || g) + 1.1, goal.z),
          8, 11, 0.2, 6, new THREE.Color(2.4, 1.55, 0.28), 0.5,
        );
        fx.burst(
          new THREE.Vector3(goal.x + 0.2, (this.target.groundY || g) + 0.9, goal.z),
          4, 6, 0.16, 4, new THREE.Color(2.6, 2.2, 1.2), 0.2,
        );
      }
      this.astro.userData.cutter.rotation.z = Math.sin(this.t * 28) * 0.4;
    } else if (u < 0.92) {
      const k = (u - 0.7) / 0.22;
      px = THREE.MathUtils.lerp(goal.x, ship.x + 1.2, k);
      pz = THREE.MathUtils.lerp(goal.z, ship.z + 0.6, k);
      const g = terrain.heightAt(px, pz);
      this.astro.position.set(px, g + 0.05 + hop, pz);
      this.astro.userData.crate.visible = true;
      this.sparks = false;
    } else {
      this.astro.position.set(ship.x + 1.2, terrain.heightAt(ship.x, ship.z) + 0.05, ship.z + 0.6);
      this.astro.userData.crate.visible = false;
    }
    const faceX = (u < 0.7 ? goal.x : ship.x) - this.astro.position.x;
    const faceZ = (u < 0.7 ? goal.z : ship.z) - this.astro.position.z;
    this.astro.rotation.y = Math.atan2(faceX, faceZ);
    this.astro.userData.legL.rotation.x = Math.sin(this.t * 9) * 0.55;
    this.astro.userData.legR.rotation.x = -Math.sin(this.t * 9) * 0.55;
    this.astro.userData.lamp.target.position.set(
      this.astro.position.x + Math.sin(this.astro.rotation.y) * 4,
      this.astro.position.y + 0.4,
      this.astro.position.z + Math.cos(this.astro.rotation.y) * 4,
    );
    this.astro.userData.lamp.target.updateMatrixWorld();

    const look = new THREE.Vector3(
      THREE.MathUtils.lerp(ship.x, this.astro.position.x, 0.7),
      this.astro.position.y + 1.45,
      THREE.MathUtils.lerp(ship.z, this.astro.position.z, 0.7),
    );
    const dx = this.goal.x - ship.x;
    const dz = this.goal.z - ship.z;
    const len = Math.hypot(dx, dz) || 1;
    const sideX = -dz / len;
    const sideZ = dx / len;
    const swing = Math.sin(u * Math.PI) * 2.2;
    const side = new THREE.Vector3(
      ship.x + sideX * 14.5 + (dx / len) * swing,
      0,
      ship.z + sideZ * 14.5 + (dz / len) * swing,
    );
    const sideGround = terrain.heightAt(side.x, side.z);
    side.y = Math.max(sideGround + 2.6, this.astro.position.y + 2.8, ship.y + 2.2);
    camera.position.copy(side);
    camera.up.set(0, 1, 0);
    camera.lookAt(look);
    this.camReady = true;

    if (this.t >= this.duration) {
      this.done = true;
      this.active = false;
      this.astro.visible = false;
      this.astro.userData.lamp.intensity = 0;
      return true;
    }
    return false;
  }
}
