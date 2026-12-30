const KEY = 'lunar-drop-2088-quality';

export const QUALITY_ORDER = ['auto', 'low', 'medium', 'high', 'ultra'];

export const QUALITY_TIERS = {
  low: {
    id: 'low',
    label: 'LOW',
    pixelRatio: 1,
    shadows: true,
    shadowSize: 1024,
    shadowExtent: 100,
    bloom: true,
    bloomStrength: 0.28,
    bloomRadius: 0.38,
    bloomThreshold: 1.02,
    stars: 4800,
    terrainSeg: 260,
    texSize: 512,
    rocks: 300,
    particles: 420,
    dust: 10,
    wreckLights: false,
    anisotropy: 4,
    haze: true,
    grade: true,
    grain: false,
    extraGreebles: true,
    earthSeg: 64,
  },
  medium: {
    id: 'medium',
    label: 'MED',
    pixelRatio: 1.15,
    shadows: true,
    shadowSize: 1536,
    shadowExtent: 110,
    bloom: true,
    bloomStrength: 0.38,
    bloomRadius: 0.46,
    bloomThreshold: 0.92,
    stars: 6400,
    terrainSeg: 300,
    texSize: 512,
    rocks: 460,
    particles: 620,
    dust: 14,
    wreckLights: true,
    anisotropy: 4,
    haze: true,
    grade: true,
    grain: false,
    extraGreebles: true,
    earthSeg: 64,
  },
  high: {
    id: 'high',
    label: 'HIGH',
    pixelRatio: 1.5,
    shadows: true,
    shadowSize: 2048,
    shadowExtent: 130,
    bloom: true,
    bloomStrength: 0.52,
    bloomRadius: 0.55,
    bloomThreshold: 0.82,
    stars: 9800,
    terrainSeg: 360,
    texSize: 1024,
    rocks: 680,
    particles: 860,
    dust: 18,
    wreckLights: true,
    anisotropy: 8,
    haze: true,
    grade: true,
    grain: true,
    extraGreebles: true,
    earthSeg: 96,
  },
  ultra: {
    id: 'ultra',
    label: 'ULTRA',
    pixelRatio: 2,
    shadows: true,
    shadowSize: 4096,
    shadowExtent: 150,
    bloom: true,
    bloomStrength: 0.62,
    bloomRadius: 0.62,
    bloomThreshold: 0.74,
    stars: 12800,
    terrainSeg: 400,
    texSize: 1024,
    rocks: 820,
    particles: 1100,
    dust: 22,
    wreckLights: true,
    anisotropy: 8,
    haze: true,
    grade: true,
    grain: true,
    extraGreebles: true,
    earthSeg: 96,
  },
};

export function detectQualityId() {
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const mem = Number(navigator.deviceMemory) || 4;
  const cores = Number(navigator.hardwareConcurrency) || 4;
  const mobile = coarse || (window.innerWidth || 0) <= 900;
  if (mobile) {
    if (mem <= 2) return 'low';
    return 'medium';
  }
  if (cores >= 10 && mem >= 8) return 'ultra';
  return 'high';
}

export function loadQualityPref() {
  try {
    const id = localStorage.getItem(KEY);
    if (id && QUALITY_ORDER.includes(id)) return id;
  } catch {
    /* private mode */
  }
  return 'auto';
}

export function saveQualityPref(id) {
  try {
    localStorage.setItem(KEY, QUALITY_ORDER.includes(id) ? id : 'auto');
  } catch {
    /* private mode */
  }
}

export function resolveQuality(pref = loadQualityPref()) {
  const id = pref === 'auto' ? detectQualityId() : (QUALITY_TIERS[pref] ? pref : detectQualityId());
  return { pref, ...QUALITY_TIERS[id] };
}

export function nextQualityPref(pref) {
  const i = QUALITY_ORDER.indexOf(pref);
  return QUALITY_ORDER[(i + 1) % QUALITY_ORDER.length];
}

export function qualityLabel(pref, resolved) {
  if (pref === 'auto') return `AUTO · ${resolved.label}`;
  return resolved.label;
}
