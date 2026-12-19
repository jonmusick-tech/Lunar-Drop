import * as THREE from 'three';

const MAX = 520;

function flashTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,220,180,0.7)');
  grd.addColorStop(0.6, 'rgba(255,120,40,0.2)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.parts = Array.from({ length: MAX }, () => ({
      alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 1, r: 1, g: 1, b: 1,
    }));
    this.cursor = 0;
    const positions = new Float32Array(MAX * 3);
    const colors = new Float32Array(MAX * 3);
    const sizes = new Float32Array(MAX);
    const alphas = new Float32Array(MAX);
    this.positions = positions;
    this.colors = colors;
    this.sizes = sizes;
    this.alphas = alphas;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * clamp(220.0 / -mv.z, 0.0, 8.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.05, d) * vAlpha;
          gl_FragColor = vec4(vColor, a);
        }
      `,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    scene.add(this.points);

    this.tex = flashTexture();
    this.flashes = [];
    for (let i = 0; i < 8; i++) {
      const material = new THREE.SpriteMaterial({
        map: this.tex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        color: new THREE.Color(1, 1, 1),
      });
      const sprite = new THREE.Sprite(material);
      sprite.visible = false;
      sprite.renderOrder = 4;
      scene.add(sprite);
      this.flashes.push({ sprite, material, life: 0, max: 1, scale: 8 });
    }
    this.lights = [];
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xffb080, 0, 38, 2);
      light.visible = false;
      scene.add(light);
      this.lights.push({ light, life: 0 });
    }
  }

  spawn(x, y, z, vx, vy, vz, life, size, r, g, b) {
    const p = this.parts[this.cursor];
    this.cursor = (this.cursor + 1) % MAX;
    p.alive = true;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.life = life;
    p.max = life;
    p.size = size;
    p.r = r;
    p.g = g;
    p.b = b;
  }

  burst(pos, count, speed, life, size, color, up = 0.2) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.random() * Math.PI;
      const s = speed * (0.35 + Math.random() * 0.75);
      this.spawn(
        pos.x, pos.y, pos.z,
        Math.sin(b) * Math.cos(a) * s,
        Math.abs(Math.cos(b)) * s * 0.65 + up,
        Math.sin(b) * Math.sin(a) * s,
        life * (0.6 + Math.random() * 0.6),
        size * (0.6 + Math.random() * 0.8),
        color.r, color.g, color.b,
      );
    }
  }

  dust(x, y, z, vx, vz, amount) {
    const n = Math.min(6, 1 + (amount * 4) | 0);
    for (let i = 0; i < n; i++) {
      this.spawn(
        x + (Math.random() - 0.5) * 3.5,
        y + Math.random() * 0.4,
        z + (Math.random() - 0.5) * 3.5,
        vx * 0.15 + (Math.random() - 0.5) * 4,
        1.5 + Math.random() * 3.5,
        vz * 0.15 + (Math.random() - 0.5) * 4,
        0.45 + Math.random() * 0.45,
        5 + Math.random() * 6,
        0.72, 0.68, 0.58,
      );
    }
  }

  explode(pos, scale = 1, color = new THREE.Color(2.4, 1.15, 0.45)) {
    this.burst(pos, 28, 18 * scale, 0.7, 14 * scale, color, 4);
    this.burst(pos, 12, 8 * scale, 0.9, 10 * scale, new THREE.Color(0.9, 0.95, 1.0), 2);
    for (const f of this.flashes) {
      if (f.life > 0) continue;
      f.life = 0.45;
      f.max = 0.45;
      f.scale = 7 * scale;
      f.sprite.visible = true;
      f.sprite.position.copy(pos);
      f.material.color.copy(color);
      f.material.opacity = 1;
      break;
    }
    for (const L of this.lights) {
      if (L.life > 0) continue;
      L.life = 0.28;
      L.light.visible = true;
      L.light.color.copy(color);
      L.light.intensity = 80 * scale;
      L.light.position.copy(pos);
      break;
    }
  }

  update(dt) {
    const pos = this.positions;
    const col = this.colors;
    const sizes = this.sizes;
    const alphas = this.alphas;
    for (let i = 0; i < MAX; i++) {
      const p = this.parts[i];
      if (!p.alive) {
        alphas[i] = 0;
        sizes[i] = 0;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.alive = false;
        alphas[i] = 0;
        sizes[i] = 0;
        continue;
      }
      p.vy -= 2.2 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= 0.985;
      p.vz *= 0.985;
      const t = p.life / p.max;
      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r;
      col[i * 3 + 1] = p.g;
      col[i * 3 + 2] = p.b;
      sizes[i] = p.size * (0.5 + t);
      alphas[i] = Math.min(1, t * 1.4) * 0.85;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;
    this.points.geometry.attributes.aAlpha.needsUpdate = true;

    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      const t = Math.max(0, f.life / f.max);
      const grow = 1 - t;
      f.sprite.scale.setScalar(f.scale * (0.4 + grow * 2.2));
      f.material.opacity = t * t;
      if (f.life <= 0) f.sprite.visible = false;
    }
    for (const L of this.lights) {
      if (L.life <= 0) continue;
      L.life -= dt;
      L.light.intensity = Math.max(0, L.life / 0.28) * 70;
      if (L.life <= 0) L.light.visible = false;
    }
  }
}
