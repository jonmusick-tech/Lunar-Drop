import * as THREE from 'three';
import { DARK_SIDE_INNER, DARK_SIDE_LASER } from './config.js';
import { clamp } from './noise.js';

export class DarkSideDefense {
  constructor(scene) {
    this.scene = scene;
    this.night = 0;
    this.grace = 0;
    this.armed = false;
    this.laserOn = false;
    this.warnShown = false;
    this.hitCd = 0;
    this.beams = [];
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.4, 0.12, 0.1),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    for (let i = 0; i < 3; i++) {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.8, 1, 10, 1, true), mat.clone());
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.beams.push({ mesh, phase: i * 1.7 });
    }
    this.warnMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.55, 1, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(2.2, 0.35, 0.18),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.warnMesh.visible = false;
    this.warnMesh.frustumCulled = false;
    scene.add(this.warnMesh);
    this.lockRing = new THREE.Mesh(
      new THREE.RingGeometry(5.5, 7.2, 32),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(2.4, 0.18, 0.12),
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.lockRing.rotation.x = -Math.PI / 2;
    this.lockRing.visible = false;
    scene.add(this.lockRing);
  }

  reset() {
    this.night = 0;
    this.grace = 0;
    this.armed = false;
    this.laserOn = false;
    this.warnShown = false;
    this.hitCd = 0;
    for (const b of this.beams) {
      b.mesh.visible = false;
      b.mesh.material.opacity = 0;
    }
    this.warnMesh.visible = false;
    if (this.lockRing) this.lockRing.visible = false;
  }

  update(dt, ship, terrain, time) {
    const p = ship.group.position;
    const r = Math.hypot(p.x, p.z);
    const depth = clamp((r - (DARK_SIDE_INNER - 40)) / 160, 0, 1);
    this.night += (depth - this.night) * (1 - Math.exp(-1.8 * dt));
    const beyond = r > DARK_SIDE_INNER;
    if (beyond) {
      if (!this.armed) {
        this.armed = true;
        this.grace = 4;
        this.warnShown = true;
      }
      this.grace = Math.max(0, this.grace - dt);
    } else {
      this.armed = false;
      this.grace = 0;
      this.warnShown = false;
      this.laserOn = false;
    }
    this.laserOn = beyond && this.grace <= 0 && r > DARK_SIDE_LASER - 40;
    this.hitCd = Math.max(0, this.hitCd - dt);

    const ground = terrain.heightAt(p.x, p.z);
    if (beyond) {
      this.warnMesh.visible = true;
      const h = Math.max(40, p.y - ground + 80);
      this.warnMesh.scale.set(1, h, 1);
      this.warnMesh.position.set(p.x, ground + h * 0.5, p.z);
      this.warnMesh.material.opacity = 0.22 + Math.sin(time * 9) * 0.12;
      this.lockRing.visible = true;
      this.lockRing.position.set(p.x, ground + 0.35, p.z);
      this.lockRing.material.opacity = 0.35 + Math.sin(time * 11) * 0.2;
      this.lockRing.scale.setScalar(1 + Math.sin(time * 6) * 0.08);
    } else {
      this.warnMesh.visible = false;
      this.lockRing.visible = false;
    }

    let damage = 0;
    for (let i = 0; i < this.beams.length; i++) {
      const beam = this.beams[i];
      if (!this.laserOn) {
        beam.mesh.visible = false;
        continue;
      }
      const sweep = time * 1.35 + beam.phase;
      const ox = p.x + Math.cos(sweep) * (10 + i * 6);
      const oz = p.z + Math.sin(sweep * 0.85) * (10 + i * 5);
      const top = p.y + 92;
      const bot = terrain.heightAt(ox, oz);
      const h = Math.max(8, top - bot);
      beam.mesh.visible = true;
      beam.mesh.position.set(ox, bot + h * 0.5, oz);
      beam.mesh.scale.set(1, h, 1);
      beam.mesh.material.opacity = 0.42 + Math.sin(time * 14 + i) * 0.18;
      const dist = Math.hypot(p.x - ox, p.z - oz);
      if (dist < 7.5 && this.hitCd <= 0 && !ship.dead) {
        damage += 11 + i * 3;
        this.hitCd = 0.28;
      }
    }
    return {
      night: this.night,
      warning: beyond
        ? (this.grace > 0
          ? 'WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED'
          : 'DARK SIDE — ORBITAL LASERS FIRING')
        : '',
      damage,
      laserOn: this.laserOn,
      grace: this.grace,
      radius: r,
    };
  }
}
