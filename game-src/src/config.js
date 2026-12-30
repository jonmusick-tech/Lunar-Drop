import * as THREE from 'three';

export const WORLD = 4000;
export const SEG = 300;
export const HALF = WORLD / 2;
export const PLAY_RADIUS = 1480;
export const DARK_SIDE_INNER = PLAY_RADIUS;
export const DARK_SIDE_LASER = PLAY_RADIUS + 90;
export const MOON_CURVE_R = 9800;
export const METERS = 4;
export const SEED = 2088;
export const TILE = 256;
export const LUNAR_G = 1.62;
export const COLONY_COUNT = 8;
export const GENESIS_BONUS_SCORE = 2400;
export const GENESIS_BONUS_CREDITS = 860;

// Low sun, slightly forward of the Earth-facing hemisphere so Earthrise is mostly lit.
export const SUN_DIR = new THREE.Vector3(0.846, 0.31, 0.433).normalize();
export const EARTH_POS = new THREE.Vector3(-4600, 1680, -5600);
export const EARTH_RADIUS = 1780;

export const DIFFICULTY_KEY = 'lunar-drop-2088-diff';

export const DIFFICULTIES = {
  easy: {
    id: 'easy',
    name: 'EASY',
    blurb: 'Flight assist, hover on stick release, dense salvage field, generous combat lock',
    wreckCount: 36,
    wreckFloor: 18,
    autoLevel: 9.4,
    linDampIdle: 4.6,
    linDampMove: 0.72,
    vertDamp: 2.4,
    lookSens: 0.00155,
    yawRate: 1.15,
    pitchRate: 0.82,
    alwaysHover: true,
    cushion: 28,
    cushionAlt: 14,
    padAssist: 1,
    padRadius: 46,
    aimAssist: 1,
    lockDot: 0.42,
    lockRange: 320,
    enemyDamage: 0.52,
    enemyFire: 1.35,
    hardLand: 42,
  },
  standard: {
    id: 'standard',
    name: 'STANDARD',
    blurb: 'Assisted flight with lighter damping and a full combat picture',
    wreckCount: 24,
    wreckFloor: 12,
    autoLevel: 5.2,
    linDampIdle: 2.1,
    linDampMove: 0.48,
    vertDamp: 1.1,
    lookSens: 0.00205,
    yawRate: 1.28,
    pitchRate: 0.92,
    alwaysHover: true,
    cushion: 16,
    cushionAlt: 10,
    padAssist: 0.62,
    padRadius: 32,
    aimAssist: 0.62,
    lockDot: 0.62,
    lockRange: 270,
    enemyDamage: 0.82,
    enemyFire: 1.08,
    hardLand: 32,
  },
  veteran: {
    id: 'veteran',
    name: 'VETERAN',
    blurb: 'Manual trim, thinner salvage field, sharper hostile fire',
    wreckCount: 14,
    wreckFloor: 8,
    autoLevel: 2.4,
    linDampIdle: 0.55,
    linDampMove: 0.32,
    vertDamp: 0.22,
    lookSens: 0.00235,
    yawRate: 1.38,
    pitchRate: 1.02,
    alwaysHover: false,
    cushion: 6,
    cushionAlt: 6,
    padAssist: 0.22,
    padRadius: 22,
    aimAssist: 0.28,
    lockDot: 0.78,
    lockRange: 240,
    enemyDamage: 1,
    enemyFire: 0.92,
    hardLand: 24,
  },
};

export function loadDifficulty() {
  try {
    const id = localStorage.getItem(DIFFICULTY_KEY);
    if (id && DIFFICULTIES[id]) return id;
  } catch {
    /* private mode */
  }
  return 'easy';
}

export function saveDifficulty(id) {
  try {
    localStorage.setItem(DIFFICULTY_KEY, DIFFICULTIES[id] ? id : 'easy');
  } catch {
    /* private mode */
  }
}

export const COMMODITIES = [
  { key: 'o2', name: 'O2', unit: 'TANK', blurb: 'Pressurized breathing stock for dome life support.' },
  { key: 'water', name: 'WATER', unit: 'DRUM', blurb: 'Bulk colony life-support trade commodity. Ice melt, hydroponics, drinking stores.' },
  { key: 'he3', name: 'HE-3', unit: 'CELL', blurb: 'Fusion fuel cells. Salvaged cells also top off ship power when recovered.' },
  { key: 'ice', name: 'ICE', unit: 'CRYSTAL', blurb: 'Rare exotic crystalline mission/power cores pulled from surface wrecks. Not water.' },
  { key: 'meds', name: 'MED-POD', unit: 'CASE', blurb: 'Trauma kits. A recovered pod auto-patches hull plating.' },
  { key: 'titanium', name: 'TITANIUM', unit: 'ALLOY', blurb: 'Structural alloy stripped from crashed hulls. High trade value at mines and ports.' },
  { key: 'shield', name: 'SHIELD', unit: 'CORE', blurb: 'Barrier cores. Recovering one recharges the dropship shield.' },
  { key: 'relic', name: 'RELIC', unit: 'TECH', blurb: 'Pre-collapse avionics and survey tech. Rare, valuable, sold intact.' },
  { key: 'genesis', name: 'GENESIS', unit: 'CRYSTAL', blurb: 'Rare gold-emerald colony core. Install at a dome to permanently stabilize it.' },
];

export const CARGO_KEYS = COMMODITIES.map((c) => c.key);

export const BASE_SELL = {
  o2: 24, water: 38, he3: 96, ice: 160, meds: 72, titanium: 88, shield: 124, relic: 210, genesis: 420,
};
export const BASE_BUY = {
  o2: 34, water: 54, he3: 128, ice: 220, meds: 98, titanium: 118, shield: 168, relic: 280, genesis: 640,
};
export const UPGRADE_COST = [260, 440, 700, 1040, 1480];

export const UPGRADES = [
  { key: 'thrusters', name: 'THRUSTERS', blurb: 'Engine thrust, boost, and hover authority' },
  { key: 'armor', name: 'ARMOR', blurb: 'Hull plating and hard-landing tolerance' },
  { key: 'shields', name: 'SHIELDS', blurb: 'Barrier capacity and recharge rate' },
  { key: 'weapons', name: 'WEAPONS', blurb: 'Pulse rate, plasma yield, missile tubes, EMP reach' },
  { key: 'cargo', name: 'CARGO BAY', blurb: 'Pressurized hold volume' },
  { key: 'tractor', name: 'TRACTOR', blurb: 'Salvage beam reach and couple speed' },
];

export const WEAPONS = [
  {
    id: 1, key: 'pulse', name: 'PULSE',
    blurb: 'Rapid autocannon · unlimited',
    interval: 0.09, heat: 0.028, damage: 5.4, speed: 280, life: 1.15, radius: 3.4,
    color: [1.4, 2.2, 2.6],
  },
  {
    id: 2, key: 'plasma', name: 'PLASMA',
    blurb: 'Twin heavy bolts · burst damage',
    interval: 0.22, heat: 0.11, damage: 16, speed: 210, life: 1.45, radius: 2.6,
    color: [0.45, 2.4, 3.2],
  },
  {
    id: 3, key: 'missile', name: 'MISSILE',
    blurb: 'Homing micro-missiles',
    interval: 0.48, heat: 0, damage: 38, speed: 52, life: 4.4, radius: 4.2,
    color: [2.2, 1.1, 0.35],
  },
  {
    id: 4, key: 'emp', name: 'EMP PULSE',
    blurb: 'Radial shockwave · stun & clear fire',
    interval: 2.4, heat: 0.18, damage: 22, speed: 0, life: 0.55, radius: 38,
    color: [0.7, 1.6, 2.8],
  },
];

export const WRECK_TYPES = [
  { key: 'hauler', name: 'HAULER', loot: { titanium: 3, he3: 1, ice: 1 } },
  { key: 'satellite', name: 'SAT', loot: { relic: 1, titanium: 1, ice: 1 } },
  { key: 'rover', name: 'ROVER', loot: { titanium: 2, meds: 1, he3: 1 } },
  { key: 'pod', name: 'POD', loot: { meds: 2, water: 2, o2: 1 } },
  { key: 'crystal', name: 'CRYSTAL', loot: { ice: 4, relic: 1 } },
];

export function emptyCargo() {
  const cargo = {};
  for (const key of CARGO_KEYS) cargo[key] = 0;
  return cargo;
}

export function cargoSum(cargo) {
  let n = 0;
  for (const key of CARGO_KEYS) n += cargo[key] || 0;
  return n;
}

export function moonCurve(x, z) {
  const r2 = x * x + z * z;
  return -(r2) / (2 * MOON_CURVE_R);
}

export function radialDist(x, z) {
  return Math.hypot(x, z);
}
