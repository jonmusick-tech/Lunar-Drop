import * as THREE from 'three';
import {
  EARTH_POS, HALF, MOON_CURVE_R, PLAY_RADIUS, SEED, SEG, SUN_DIR, TILE, WORLD, WRECK_TYPES, moonCurve,
} from './config.js';
import { clamp, fbm, hash2, lerp, mulberry32, ridged, smoothstep } from './noise.js';

const COLONY_DEFS = [
  {
    id: 'vesper', name: 'VESPER DOME', role: 'ORBITAL TRADE HUB', variant: 0,
    o2: 88, power: 92, supplies: 80, rates: [0.012, 0.01, 0.011],
    stock: { o2: 30, water: 18, he3: 8, ice: 2, meds: 12, titanium: 10, shield: 4, relic: 1 },
  },
  {
    id: 'kite', name: 'KITE STATION', role: 'HELIUM RELAY', variant: 1,
    o2: 34, power: 17, supplies: 29, rates: [0.048, 0.072, 0.044],
    stock: { o2: 2, water: 2, he3: 1, ice: 0, meds: 1, titanium: 1, shield: 0, relic: 0 },
  },
  {
    id: 'helios', name: 'HELIOS BASIN', role: 'AGRICULTURE', variant: 2,
    o2: 46, power: 41, supplies: 19, rates: [0.038, 0.032, 0.058],
    stock: { o2: 6, water: 10, he3: 1, ice: 0, meds: 2, titanium: 2, shield: 0, relic: 0 },
  },
  {
    id: 'marlowe', name: 'MARLOWE CRATER', role: 'SOLAR ARRAY', variant: 3,
    o2: 24, power: 51, supplies: 28, rates: [0.064, 0.02, 0.04],
    stock: { o2: 1, water: 3, he3: 5, ice: 0, meds: 2, titanium: 3, shield: 1, relic: 0 },
  },
  {
    id: 'icarus', name: 'ICARUS RIDGE', role: 'REGOLITH MINE', variant: 4,
    o2: 55, power: 22, supplies: 36, rates: [0.03, 0.06, 0.038],
    stock: { o2: 4, water: 2, he3: 2, ice: 7, meds: 1, titanium: 8, shield: 1, relic: 0 },
  },
  {
    id: 'nyx', name: 'NYX HOLLOW', role: 'TRAUMA WARD', variant: 5,
    o2: 20, power: 28, supplies: 14, rates: [0.058, 0.042, 0.066],
    stock: { o2: 1, water: 1, he3: 0, ice: 0, meds: 4, titanium: 1, shield: 1, relic: 0 },
  },
  {
    id: 'brack', name: 'BRACK ANCHOR', role: 'FREIGHT PORT', variant: 6,
    o2: 64, power: 57, supplies: 72, rates: [0.026, 0.022, 0.018],
    stock: { o2: 16, water: 12, he3: 6, ice: 4, meds: 7, titanium: 9, shield: 3, relic: 1 },
  },
  {
    id: 'sable', name: 'SABLE MESA', role: 'DEEP SURVEY', variant: 7,
    o2: 30, power: 25, supplies: 27, rates: [0.05, 0.052, 0.046],
    stock: { o2: 3, water: 2, he3: 3, ice: 1, meds: 2, titanium: 2, shield: 1, relic: 1 },
  },
];

const LAYOUT = [
  { x: 0, z: 0 },
  { x: 520, z: 280 },
  { x: -180, z: 760 },
  { x: -900, z: 160 },
  { x: -680, z: -640 },
  { x: 140, z: -820 },
  { x: 980, z: -240 },
  { x: 780, z: 690 },
];

const WRECK_NAMES = [
  'HAULER CINDER', 'POD OAS-4', 'ROVER MERRIN', 'SAT LARK-19', 'CRYSTAL RIME',
  'BARGE MOTT', 'HAULER BLUE ASH', 'POD KITE-2', 'ROVER DUST', 'SAT VESPER-7',
  'CRYSTAL HELIOS', 'HAULER BRACK', 'POD NYX-9', 'ROVER ICARUS', 'SAT SABLE',
  'CRYSTAL MARLOWE', 'HAULER TETHYS', 'POD OAS-11', 'ROVER KEPLER', 'SAT RELAY-3',
  'CRYSTAL SHADE', 'HAULER ORCUS',
  'POD LYRA-6', 'ROVER ATLAS', 'SAT KEEL-4', 'CRYSTAL VESPER',
  'HAULER NIOBE', 'BARGE PALLAS', 'POD RHEA-8', 'ROVER SOLON',
  'SAT ION-22', 'CRYSTAL CINDER', 'HAULER MANTLE', 'POD OAS-19',
  'ROVER HADES', 'SAT RELAY-9', 'CRYSTAL UMBRA', 'HAULER FORGE',
];

function makeCraters(rng, colonies) {
  const craters = [];
  const specs = [
    [22, 34, 78],
    [34, 80, 190],
    [8, 200, 340],
  ];
  for (const [count, rMin, rMax] of specs) {
    for (let i = 0; i < count; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 120 + rng() * 1450;
      const r = rMin + rng() * (rMax - rMin);
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      const blocked = colonies.some((c) => Math.hypot(c.x - x, c.z - z) < r * 0.9 + 70);
      if (blocked) continue;
      craters.push({
        x,
        z,
        r,
        depth: r * (0.2 + rng() * 0.16),
        reach: r * 1.32,
      });
    }
  }
  return craters;
}

function craterHeight(x, z, craters) {
  let h = 0;
  for (let i = 0; i < craters.length; i++) {
    const c = craters[i];
    const dx = x - c.x;
    const dz = z - c.z;
    if (dx > c.reach || dx < -c.reach || dz > c.reach || dz < -c.reach) continue;
    const d2 = dx * dx + dz * dz;
    if (d2 > c.reach * c.reach) continue;
    const nd = Math.sqrt(d2) / c.r;
    if (nd < 1) h -= (1 - nd * nd) * c.depth;
    const rim = nd - 1;
    h += Math.exp(-rim * rim * 18) * c.depth * 0.48;
  }
  return h;
}

function macro(x, z, craters) {
  const n = fbm(x * 0.00078 + 3.2, z * 0.00078 - 1.4, 5);
  const ridge = ridged(x * 0.00155 + 12.0, z * 0.00155 - 4.0);
  let h = (n - 0.42) * 78 + (ridge - 0.38) * 34;
  h += craterHeight(x, z, craters);
  const basin = smoothstep(0.5, 0.28, n);
  h = lerp(h, -22 + n * 8, basin * 0.8);
  return h;
}

function planColonies() {
  return COLONY_DEFS.map((def, i) => {
    const p = LAYOUT[i];
    const len = Math.hypot(p.x, p.z) || 1;
    const ox = p.x === 0 && p.z === 0 ? 0 : p.x / len;
    const oz = p.x === 0 && p.z === 0 ? 1 : p.z / len;
    return {
      ...def,
      rates: { o2: def.rates[0], power: def.rates[1], supplies: def.rates[2] },
      stock: { ...def.stock },
      x: p.x,
      z: p.z,
      padX: p.x + ox * 36,
      padZ: p.z + oz * 36,
      groundY: 0,
      distress: 0,
      failed: false,
      stabilized: false,
      plundered: false,
    };
  });
}

function planWrecks(rng, colonies) {
  const wrecks = [];
  for (let i = 0; i < WRECK_NAMES.length; i++) {
    let x = 0;
    let z = 0;
    for (let guard = 0; guard < 80; guard++) {
      const ang = rng() * Math.PI * 2;
      const rad = 140 + rng() * 1220;
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
      const nearColony = colonies.some((c) => Math.hypot(c.x - x, c.z - z) < 130);
      const nearWreck = wrecks.some((w) => Math.hypot(w.x - x, w.z - z) < 112);
      if (!nearColony && !nearWreck) break;
    }
    const type = WRECK_TYPES[i % WRECK_TYPES.length];
    const loot = { ...type.loot };
    if (type.key === 'crystal') loot.ice = 3 + Math.floor(rng() * 4);
    if (type.key === 'hauler' && rng() > 0.45) loot.ice = (loot.ice || 0) + 1;
    const highValue = type.key === 'crystal' || type.key === 'satellite' || type.key === 'hauler';
    if (highValue && rng() > (type.key === 'crystal' ? 0.58 : 0.82)) loot.genesis = 1;
    wrecks.push({
      id: `wreck-${i}`,
      name: WRECK_NAMES[i],
      kind: type.key,
      x,
      z,
      groundY: 0,
      loot,
      ice: loot.ice || 0,
      salvaged: false,
      salvageTime: 0,
      active: true,
      darkSide: false,
      fresh: false,
    });
  }
  const darkNames = ['DARK METEOR NYX', 'TERMINATOR SHARD', 'UMBRA CORE'];
  for (let i = 0; i < 3; i++) {
    const ang = -0.55 + i * 0.72 + rng() * 0.18;
    const rad = PLAY_RADIUS + 28 + rng() * 70;
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad;
    wrecks.push({
      id: `dark-${i}`,
      name: darkNames[i],
      kind: 'crystal',
      x,
      z,
      groundY: 0,
      loot: { ice: 3, relic: 1, genesis: 1, titanium: 2 },
      ice: 3,
      salvaged: false,
      salvageTime: 0,
      active: true,
      darkSide: true,
      fresh: false,
    });
  }
  return wrecks;
}

function wrapUnit(v, period) {
  const t = v % period;
  return t < 0 ? t + period : t;
}

function toroidalNoise(x, y, period) {
  const cells = TILE / period;
  const nx = x / period;
  const ny = y / period;
  const ix = Math.floor(nx);
  const iy = Math.floor(ny);
  const fx = nx - ix;
  const fy = ny - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const w = (i) => ((i % cells) + cells) % cells;
  const a = hash2(w(ix), w(iy));
  const b = hash2(w(ix + 1), w(iy));
  const c = hash2(w(ix), w(iy + 1));
  const d = hash2(w(ix + 1), w(iy + 1));
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function microHeight(x, y) {
  x = wrapUnit(x, TILE);
  y = wrapUnit(y, TILE);
  let h = (toroidalNoise(x, y, 32) - 0.5) * 0.2;
  h += (toroidalNoise(x, y, 16) - 0.5) * 0.09;
  h += (toroidalNoise(x, y, 8) - 0.5) * 0.04;
  h += (toroidalNoise(x, y, 4) - 0.5) * 0.018;
  const cell = 64;
  const cells = TILE / cell;
  const ix = Math.floor(x / cell);
  const iy = Math.floor(y / cell);
  const wrap = (i) => ((i % cells) + cells) % cells;
  for (let j = -1; j <= 1; j++) {
    for (let i = -1; i <= 1; i++) {
      const cx = wrap(ix + i);
      const cy = wrap(iy + j);
      const gate = hash2(cx + 11, cy + 3);
      if (gate > 0.62) continue;
      const px = (cx + hash2(cx + 2, cy + 8)) * cell;
      const py = (cy + hash2(cx + 6, cy + 1)) * cell;
      let dx = x - px;
      let dy = y - py;
      dx -= TILE * Math.round(dx / TILE);
      dy -= TILE * Math.round(dy / TILE);
      const rad = 7 + hash2(cx + 4, cy + 9) * 16;
      const nd = Math.hypot(dx, dy) / rad;
      if (nd < 1) h -= (1 - nd * nd) * (0.07 + (1 - gate) * 0.08);
      const rim = nd - 1;
      if (rim > -0.4 && rim < 0.55) h += Math.exp(-rim * rim * 22) * 0.028;
    }
  }
  return h;
}

function makeDetailTextures(N = 512, anisotropy = 8) {
  const field = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    const wz = (y / N) * TILE;
    for (let x = 0; x < N; x++) {
      field[y * N + x] = microHeight((x / N) * TILE, wz);
    }
  }
  const albedo = new Uint8Array(N * N * 4);
  const normal = new Uint8Array(N * N * 4);
  const rough = new Uint8Array(N * N * 4);
  const at = (x, y) => field[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const h = at(x, y);
      const hL = at(x - 1, y);
      const hR = at(x + 1, y);
      const hD = at(x, y - 1);
      const hU = at(x, y + 1);
      let nx = (hL - hR) * 11.5;
      let ny = (hD - hU) * 11.5;
      let nz = (TILE / N) * 1.35;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const i = (y * N + x) * 4;
      const grit = hash2(x, y);
      const vein = hash2(x * 0.37, y * 0.41);
      let shade = 128 + h * 168 + (grit - 0.5) * 30;
      shade = clamp(shade, 78, 210);
      const warm = vein > 0.72 ? 10 : vein < 0.18 ? -6 : 0;
      albedo[i] = clamp(shade + warm, 70, 220);
      albedo[i + 1] = clamp(shade - 2 + warm * 0.4, 68, 214);
      albedo[i + 2] = clamp(shade + 6 - warm * 0.5, 74, 224);
      albedo[i + 3] = 255;
      normal[i] = (nx * 0.5 + 0.5) * 255;
      normal[i + 1] = (ny * 0.5 + 0.5) * 255;
      normal[i + 2] = (nz * 0.5 + 0.5) * 255;
      normal[i + 3] = 255;
      const r = clamp(228 - Math.max(0, h) * 380 + (grit - 0.5) * 12, 90, 250);
      rough[i] = rough[i + 1] = rough[i + 2] = r;
      rough[i + 3] = 255;
    }
  }
  const mk = (data, colorSpace) => {
    const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
    tex.colorSpace = colorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.anisotropy = anisotropy;
    tex.needsUpdate = true;
    tex.generateMipmaps = true;
    return tex;
  };
  return {
    albedo: mk(albedo, THREE.SRGBColorSpace),
    normal: mk(normal, THREE.NoColorSpace),
    rough: mk(rough, THREE.NoColorSpace),
  };
}

function buildMesh(heightAt, textures, seg = SEG) {
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const heights = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = heightAt(x, z);
    heights[i] = y;
    pos.setY(i, y);
    uv.setXY(i, x / TILE, z / TILE);
  }
  const stride = seg + 1;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const col = i % stride;
    const row = (i / stride) | 0;
    const iL = row * stride + Math.max(0, col - 1);
    const iR = row * stride + Math.min(seg, col + 1);
    const iD = Math.max(0, row - 1) * stride + col;
    const iU = Math.min(seg, row + 1) * stride + col;
    const slope = Math.abs(heights[iL] - heights[iR]) + Math.abs(heights[iD] - heights[iU]);
    const h = heights[i];
    const t = smoothstep(-24, 36, h);
    const maria = [0.34, 0.36, 0.42];
    const high = [0.9, 0.86, 0.78];
    const basin = [0.28, 0.3, 0.36];
    let r = lerp(maria[0], high[0], t);
    let g = lerp(maria[1], high[1], t);
    let b = lerp(maria[2], high[2], t);
    const deep = smoothstep(-8, -42, h);
    r = lerp(r, basin[0], deep);
    g = lerp(g, basin[1], deep);
    b = lerp(b, basin[2], deep);
    const rock = clamp(slope / 8.5, 0, 1);
    r = lerp(r, Math.min(1, r + 0.18), rock);
    g = lerp(g, Math.min(1, g + 0.14), rock);
    b = lerp(b, Math.min(1, b + 0.1), rock);
    const speck = 0.9 + hash2(i, i * 3) * 0.16;
    colors[i * 3] = r * speck;
    colors[i * 3 + 1] = g * speck;
    colors[i * 3 + 2] = b * speck;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: textures.albedo,
    normalMap: textures.normal,
    roughnessMap: textures.rough,
    roughness: 1,
    metalness: 0.04,
    vertexColors: true,
  });
  mat.normalScale.set(1.72, -1.72);
  mat.envMapIntensity = 0.42;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  mesh.name = 'regolith';
  return mesh;
}

function buildRocks(heightAt, craters, colonies, rng, count = 420) {
  const geo = new THREE.DodecahedronGeometry(1, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x8a8680, roughness: 0.86, metalness: 0.08, envMapIntensity: 0.35,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  const dummy = new THREE.Object3D();
  let n = 0;
  const blocked = (x, z, rad) => colonies.some((c) => Math.hypot(c.x - x, c.z - z) < rad || Math.hypot(c.padX - x, c.padZ - z) < rad);
  const place = (x, z, scale, bury) => {
    if (n >= count) return;
    if (Math.hypot(x, z) > PLAY_SAFE) return;
    dummy.position.set(x, heightAt(x, z) - bury, z);
    dummy.rotation.set(rng() * 0.6, rng() * Math.PI * 2, rng() * 0.5);
    dummy.scale.set(scale * (0.7 + rng() * 0.6), scale * (0.45 + rng() * 0.5), scale * (0.7 + rng() * 0.7));
    dummy.updateMatrix();
    mesh.setMatrixAt(n, dummy.matrix);
    const shade = 0.45 + rng() * 0.4;
    mesh.setColorAt(n, new THREE.Color(shade, shade * 0.98, shade * 0.94));
    n++;
  };
  const PLAY_SAFE = 1560;
  for (let i = 0; i < craters.length && n < count * 0.55; i++) {
    const c = craters[i];
    const rocks = c.r > 140 ? 7 : 3;
    for (let k = 0; k < rocks; k++) {
      const a = rng() * Math.PI * 2;
      const rr = c.r * (0.82 + rng() * 0.28);
      place(c.x + Math.cos(a) * rr, c.z + Math.sin(a) * rr, c.r > 140 ? 2.4 + rng() * 2.2 : 1.1 + rng(), 0.35);
    }
  }
  while (n < count) {
    const ang = rng() * Math.PI * 2;
    const rad = 40 + rng() * 1450;
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad;
    if (blocked(x, z, 70)) continue;
    place(x, z, 0.8 + rng() * 2.4, 0.25);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.count = n;
  return mesh;
}

function buildMap(heightAt) {
  const N = 320;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = N;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = ctx.createImageData(N, N);
  const span = WORLD * 0.86;
  for (let y = 0; y < N; y++) {
    const z = (y / (N - 1) - 0.5) * span;
    for (let x = 0; x < N; x++) {
      const wx = (x / (N - 1) - 0.5) * span;
      const h = heightAt(wx, z);
      const hx = heightAt(wx + 18, z);
      const hz = heightAt(wx, z + 18);
      const slope = Math.abs(hx - h) + Math.abs(hz - h);
      const t = smoothstep(-28, 42, h);
      let v = lerp(58, 186, t) + clamp(slope * 4.5, 0, 36);
      if (h < -80) v = 18;
      v = clamp(v, 0, 255);
      const i = (y * N + x) * 4;
      img.data[i] = v * 0.78;
      img.data[i + 1] = v * 0.8;
      img.data[i + 2] = v * 0.74;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function buildAbyss() {
  const geo = new THREE.CircleGeometry(14000, 72);
  const mat = new THREE.MeshBasicMaterial({ color: 0x010103 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = -230;
  mesh.receiveShadow = false;
  return mesh;
}

export function createTerrain(quality = {}) {
  const rng = mulberry32(SEED);
  const colonies = planColonies();
  const craters = makeCraters(rng, colonies);
  const wrecks = planWrecks(rng, colonies);
  const seg = quality.terrainSeg || SEG;
  const texSize = quality.texSize || 512;
  const anisotropy = quality.anisotropy || 8;
  const rockCount = quality.rocks || 420;
  const raw = (x, z) => macro(x, z, craters) + moonCurve(x, z);
  for (const c of colonies) c.groundY = raw(c.x, c.z);
  for (const w of wrecks) w.groundY = raw(w.x, w.z);

  const heightAt = (x, z) => {
    let h = raw(x, z);
    for (let i = 0; i < colonies.length; i++) {
      const c = colonies[i];
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < 92) h = lerp(h, c.groundY, smoothstep(92, 52, d));
    }
    for (let i = 0; i < wrecks.length; i++) {
      const w = wrecks[i];
      const d = Math.hypot(x - w.x, z - w.z);
      if (d < 18) h = lerp(h, w.groundY, smoothstep(18, 7, d) * 0.7);
    }
    const edge = Math.max(Math.abs(x), Math.abs(z)) / HALF;
    if (edge > 0.8) h = lerp(h, -220 + moonCurve(x, z), smoothstep(0.8, 1.02, edge) ** 2);
    return h;
  };

  const textures = makeDetailTextures(texSize, anisotropy);
  const mesh = buildMesh(heightAt, textures, seg);
  const rocks = buildRocks(heightAt, craters, colonies, rng, rockCount);
  const mapCanvas = buildMap(heightAt);
  const abyss = buildAbyss();
  const refreshSiteHeights = () => {
    for (const c of colonies) c.groundY = heightAt(c.x, c.z);
    for (const w of wrecks) w.groundY = heightAt(w.x, w.z);
  };

  return {
    mesh, rocks, abyss, heightAt, colonies, wrecks, mapCanvas, craters,
    sunDir: SUN_DIR, earthPos: EARTH_POS, moonCurveR: MOON_CURVE_R, refreshSiteHeights,
  };
}
