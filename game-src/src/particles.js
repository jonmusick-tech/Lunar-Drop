import * as THREE from 'three';

const MAX = 1100;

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
          gl_PointSize = aSize * clamp(280.0 / -mv.z, 0.0, 16.0);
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
          float core = smoothstep(0.5, 0.0, d);
          float a = core * core * vAlpha;
          gl_FragColor = vec4(vColor * (0.75 + core * 0.7), a);
        }
      `,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    scene.add(this.points);

    this.budget = MAX;
    this.dustCap = 16;
    this.tex = flashTexture();
    this.flashes = [];
    for (let i = 0; i < 12; i++) {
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
    for (let i = 0; i < 6; i++) {
      const light = new THREE.PointLight(0xffb080, 0, 38, 2);
      light.visible = false;
      scene.add(light);
      this.lights.push({ light, life: 0 });
    }
  }

  setBudget(n, dustCap) {
    this.budget = Math.max(120, Math.min(MAX, n || MAX));
    this.dustCap = dustCap || 16;
  }

  spawn(x, y, z, vx, vy, vz, life, size, r, g, b) {
    const p = this.parts[this.cursor];
    this.cursor = (this.cursor + 1) % this.budget;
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
    const n = Math.min(this.dustCap, 4 + (amount * 8) | 0);
    for (let i = 0; i < n; i++) {
      this.spawn(
        x + (Math.random() - 0.5) * 5.4,
        y + Math.random() * 0.45,
        z + (Math.random() - 0.5) * 5.4,
        vx * 0.16 + (Math.random() - 0.5) * 6.4,
        0.7 + Math.random() * 2.6,
        vz * 0.16 + (Math.random() - 0.5) * 6.4,
        0.85 + Math.random() * 0.9,
        7 + Math.random() * 10,
        0.8, 0.74, 0.62,
      );
    }
  }

  engineTrail(x, y, z, vx, vz, amount) {
    const n = Math.min(6, 2 + (amount * 3) | 0);
    for (let i = 0; i < n; i++) {
      this.spawn(
        x + (Math.random() - 0.5) * 0.6,
        y + (Math.random() - 0.5) * 0.3,
        z + (Math.random() - 0.5) * 0.6,
        vx * 0.1 + (Math.random() - 0.5) * 1.4,
        (Math.random() - 0.2) * 0.8,
        vz * 0.1 + (Math.random() - 0.5) * 1.4,
        0.22 + Math.random() * 0.18,
        5 + Math.random() * 6,
        0.45, 1.6, 2.2,
      );
    }
  }

  muzzle(pos, dir, color = new THREE.Color(1.6, 2.1, 2.6)) {
    this.burst(pos, 12, 12, 0.14, 8, color, 0.2);
    for (const f of this.flashes) {
      if (f.life > 0) continue;
      f.life = 0.08;
      f.max = 0.08;
      f.scale = 3.4;
      f.sprite.visible = true;
      f.sprite.position.copy(pos);
      f.material.color.copy(color);
      f.material.opacity = 1;
      break;
    }
  }

  trail(x, y, z, color) {
    this.spawn(x, y, z, 0, 0, 0, 0.18, 4.5, color.r, color.g, color.b);
  }

  shockwave(pos, scale = 1) {
    this.burst(pos, 36, 22 * scale, 0.55, 12 * scale, new THREE.Color(0.6, 1.7, 2.6), 1.2);
    this.explode(pos, 0.85 * scale, new THREE.Color(0.7, 1.8, 2.8));
  }

  genesisPulse(pos) {
    this.burst(pos, 48, 18, 0.9, 14, new THREE.Color(0.55, 2.2, 0.85), 2.4);
    this.burst(pos, 28, 12, 1.1, 16, new THREE.Color(2.1, 1.7, 0.35), 1.6);
    this.explode(pos, 1.35, new THREE.Color(1.4, 2.1, 0.55));
    this.shockwave(pos, 1.6);
  }

  debris(pos, scale = 1) {
    this.burst(pos, 22, 16 * scale, 0.7, 9 * scale, new THREE.Color(1.8, 0.7, 0.25), 2.2);
    this.burst(pos, 14, 11 * scale, 0.85, 7 * scale, new THREE.Color(0.7, 0.72, 0.78), 1.1);
    this.burst(pos, 8, 7 * scale, 0.5, 5 * scale, new THREE.Color(2.2, 1.8, 0.6), 0.6);
  }

  explode(pos, scale = 1, color = new THREE.Color(2.4, 1.15, 0.45)) {
    this.burst(pos, 38, 22 * scale, 0.75, 16 * scale, color, 5);
    this.burst(pos, 16, 10 * scale, 0.95, 12 * scale, new THREE.Color(0.9, 0.95, 1.0), 2);
    this.burst(pos, 10, 6 * scale, 1.1, 18 * scale, new THREE.Color(1.4, 0.7, 0.25), 1);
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
      p.vy -= 0.72 * dt;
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
