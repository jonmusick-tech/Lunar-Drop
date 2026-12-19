import * as THREE from 'three';

export const WORLD = 4000;
export const SEG = 300;
export const HALF = WORLD / 2;
export const PLAY_RADIUS = 1480;
export const METERS = 4;
export const SEED = 2088;
export const TILE = 256;

// Low sun, slightly forward of the Earth-facing hemisphere so Earthrise is mostly lit.
export const SUN_DIR = new THREE.Vector3(0.846, 0.31, 0.433).normalize();
export const EARTH_POS = new THREE.Vector3(-4600, 1680, -5600);
export const EARTH_RADIUS = 1780;

export const COMMODITIES = [
  { key: 'o2', name: 'O2', unit: 'TANK' },
  { key: 'water', name: 'WATER', unit: 'DRUM' },
  { key: 'he3', name: 'HE-3', unit: 'CELL' },
  { key: 'ice', name: 'ICE', unit: 'CRYSTAL' },
  { key: 'meds', name: 'MED-PACK', unit: 'CASE' },
];

export const BASE_SELL = { o2: 24, water: 38, he3: 96, ice: 160, meds: 72 };
export const BASE_BUY = { o2: 34, water: 54, he3: 128, ice: 220, meds: 98 };
export const UPGRADE_COST = [260, 440, 700, 1040, 1480];

export const UPGRADES = [
  { key: 'thrusters', name: 'THRUSTERS', blurb: 'Engine thrust, boost, and hover authority' },
  { key: 'armor', name: 'ARMOR', blurb: 'Hull plating and hard-landing tolerance' },
  { key: 'shields', name: 'SHIELDS', blurb: 'Barrier capacity and recharge rate' },
  { key: 'weapons', name: 'WEAPONS', blurb: 'Plasma output, tubes, and lock range' },
  { key: 'cargo', name: 'CARGO BAY', blurb: 'Pressurized hold volume' },
  { key: 'tractor', name: 'TRACTOR', blurb: 'Salvage beam reach and couple speed' },
];
