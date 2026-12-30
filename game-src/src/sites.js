import * as THREE from 'three';
import { clamp } from './noise.js';

const ACCENTS = [
  0x7ef0ff, 0xffb03a, 0xffd56a, 0x8ecbff, 0xff7a3c, 0xb6ffd8, 0x63e7d4, 0xc7b6ff,
];

function windowTexture(rngColor) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#070b10';
  g.fillRect(0, 0, 128, 128);
  for (let y = 8; y < 120; y += 16) {
    for (let x = 8; x < 120; x += 14) {
      if (Math.random() > 0.22) {
        g.fillStyle = Math.random() > 0.55 ? '#ffd7a8' : rngColor;
        g.fillRect(x, y, 8, 10);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function nameSprite(text) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 128);
  g.fillStyle = 'rgba(3, 10, 14, 0.62)';
  g.fillRect(36, 28, 440, 72);
  g.strokeStyle = 'rgba(150, 236, 255, 0.9)';
  g.lineWidth = 4;
  g.strokeRect(36, 28, 440, 72);
  g.fillStyle = '#e7fbff';
  g.font = '700 40px "Share Tech Mono", ui-monospace, monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.position.y = 24;
  sprite.scale.set(22, 5.5, 1);
  return sprite;
}

const domeVert = /* glsl */ `
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const domeFrag = /* glsl */ `
  varying vec3 vN;
  varying vec3 vW;
  uniform vec3 uColor;
  uniform vec3 uCam;
  uniform float uDistress;
  uniform float uPulse;
  void main() {
    vec3 V = normalize(uCam - vW);
    float fres = pow(1.0 - max(dot(normalize(vN), V), 0.0), 1.7);
    vec3 warn = mix(uColor, vec3(1.0, 0.18, 0.08), uDistress);
    float alpha = 0.06 + fres * 0.62 + uDistress * uPulse * 0.18;
    vec3 col = warn * (0.25 + fres * 1.65 + uDistress * uPulse);
    gl_FragColor = vec4(col, alpha);
  }
`;

function addMesh(group, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return m;
}

function buildPad(colony, accent) {
  const pad = new THREE.Group();
  pad.position.set(colony.padX - colony.x, 0.08, colony.padZ - colony.z);
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(12.5, 12.8, 0.18, 40),
    new THREE.MeshStandardMaterial({ color: 0x1a2128, metalness: 0.7, roughness: 0.42, emissive: accent, emissiveIntensity: 0.18 }),
  );
  disc.receiveShadow = true;
  pad.add(disc);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(11.2, 0.18, 8, 40),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(accent).multiplyScalar(1.4), toneMapped: false }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.16;
  pad.add(ring);
  const chev = new THREE.Mesh(
    new THREE.RingGeometry(3.2, 4.4, 4),
    new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide, toneMapped: false }),
  );
  chev.rotation.x = -Math.PI / 2;
  chev.rotation.z = Math.PI / 4;
  chev.position.y = 0.2;
  pad.add(chev);
  const lampGeo = new THREE.SphereGeometry(0.28, 8, 8);
  const lamps = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const lamp = new THREE.Mesh(lampGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(accent).multiplyScalar(1.8), toneMapped: false }));
    lamp.position.set(Math.cos(a) * 12.2, 0.45, Math.sin(a) * 12.2);
    pad.add(lamp);
    lamps.push(lamp);
  }
  colony.padMats = { disc: disc.material, ring: ring.material, lamps };
  return pad;
}

function variantDress(group, variant, accent, metal, dark) {
  const win = new THREE.MeshStandardMaterial({
    color: 0x0c1218,
    emissive: 0xffffff,
    emissiveMap: windowTexture(variant === 5 ? '#d8ffe8' : '#9be7ff'),
    emissiveIntensity: 1.6,
    roughness: 0.35,
    metalness: 0.2,
  });
  if (variant === 0) {
    addMesh(group, new THREE.BoxGeometry(4.2, 5.5, 4.2), win, 0, 3.1, 0);
    addMesh(group, new THREE.BoxGeometry(2.2, 3.2, 2.2), metal, -3.2, 1.8, 1.4);
    addMesh(group, new THREE.BoxGeometry(6.5, 1.4, 2.2), dark, 4.5, 0.8, -2);
  } else if (variant === 1) {
    addMesh(group, new THREE.CylinderGeometry(1.3, 1.5, 3.2, 12), metal, -2.5, 1.7, 1);
    addMesh(group, new THREE.CylinderGeometry(1.1, 1.2, 2.4, 12), metal, 2.4, 1.3, -1.2);
    const mast = addMesh(group, new THREE.CylinderGeometry(0.12, 0.18, 16, 8), dark, 0.5, 8, -0.4);
    mast.castShadow = true;
    addMesh(group, new THREE.SphereGeometry(0.35, 10, 10), new THREE.MeshBasicMaterial({ color: accent, toneMapped: false }), 0.5, 16.2, -0.4);
    addMesh(group, new THREE.BoxGeometry(3.4, 2.2, 3.4), win, 0, 1.4, 2.2);
  } else if (variant === 2) {
    addMesh(group, new THREE.SphereGeometry(4.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({
      color: 0xc8f5c4, emissive: 0x194028, emissiveIntensity: 0.4, transparent: true, opacity: 0.35, roughness: 0.1,
    }), 5.5, 0, 1.5);
    addMesh(group, new THREE.BoxGeometry(3, 2.4, 3), win, 0, 1.4, 0);
    addMesh(group, new THREE.BoxGeometry(5, 0.3, 1.2), dark, -4, 0.4, 3);
  } else if (variant === 3) {
    const panel = new THREE.MeshStandardMaterial({ color: 0x101820, emissive: 0x16324a, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.3 });
    for (let i = -1; i <= 1; i++) {
      addMesh(group, new THREE.BoxGeometry(7.5, 0.08, 2.2), panel, i * 0.2, 0.6, 8 + i * 2.6, -0.7, 0.2, 0);
    }
    addMesh(group, new THREE.BoxGeometry(3.2, 3.4, 3.2), win, 0, 1.9, 0);
  } else if (variant === 4) {
    addMesh(group, new THREE.BoxGeometry(7, 1.6, 4), dark, 0, 0.9, 2);
    addMesh(group, new THREE.BoxGeometry(0.25, 0.25, 8), metal, 3.2, 3.2, 1, 0, 0, 0.4);
    addMesh(group, new THREE.BoxGeometry(0.2, 2.4, 0.2), metal, 6.4, 1.8, 3.6);
    addMesh(group, new THREE.BoxGeometry(2.4, 2.8, 2.4), win, -2.2, 1.6, -1);
  } else if (variant === 5) {
    const cross = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.8, 2.2, 1.3), toneMapped: false });
    addMesh(group, new THREE.BoxGeometry(1.6, 0.2, 0.45), cross, 0, 4.2, 6.1);
    addMesh(group, new THREE.BoxGeometry(0.45, 0.2, 1.6), cross, 0, 4.2, 6.1);
    addMesh(group, new THREE.BoxGeometry(4, 3, 3.2), win, 0, 1.7, 0);
    addMesh(group, new THREE.BoxGeometry(2.2, 1.6, 2.2), metal, 3.4, 0.9, -1.5);
  } else if (variant === 6) {
    const colors = [0x3a4654, 0x8a5a32, 0x2c3e46, 0x55524a];
    for (let i = 0; i < 4; i++) {
      addMesh(group, new THREE.BoxGeometry(2.4, 1.5, 1.3), new THREE.MeshStandardMaterial({ color: colors[i], metalness: 0.5, roughness: 0.5 }), -6 + i * 1.6, 0.8, 4.5);
      addMesh(group, new THREE.BoxGeometry(2.2, 1.2, 1.2), new THREE.MeshStandardMaterial({ color: colors[(i + 1) % 4], metalness: 0.5, roughness: 0.55 }), 3, 0.7 + (i % 2) * 1.2, -4);
    }
    addMesh(group, new THREE.BoxGeometry(3, 3.6, 3), win, 0, 2, 0);
  } else {
    addMesh(group, new THREE.BoxGeometry(3.4, 2.6, 3.4), win, 0, 1.5, 0);
    for (let i = 0; i < 3; i++) {
      addMesh(group, new THREE.CylinderGeometry(0.05, 0.07, 8 + i, 6), dark, -2 + i * 2.1, 4 + i * 0.4, -2);
    }
    const dish = addMesh(group, new THREE.CylinderGeometry(1.6, 1.6, 0.12, 16), metal, 4.5, 3.2, 2.4, 0.6, 0.4, 0);
    dish.scale.set(1, 0.4, 1);
  }
}

function buildColony(colony) {
  const accent = ACCENTS[colony.variant % ACCENTS.length];
  const group = new THREE.Group();
  group.position.set(colony.x, colony.groundY, colony.z);
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa3ae, metalness: 0.72, roughness: 0.38 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x20262e, metalness: 0.55, roughness: 0.5 });
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(12.4, 32),
    new THREE.MeshStandardMaterial({ color: 0x12171c, metalness: 0.4, roughness: 0.7 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.02;
  floor.receiveShadow = true;
  group.add(floor);
  variantDress(group, colony.variant, accent, metal, dark);

  const radius = colony.variant === 0 ? 13.5 : 11.5;
  const domeMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(accent) },
      uCam: { value: new THREE.Vector3() },
      uDistress: { value: 0 },
      uPulse: { value: 0 },
    },
    vertexShader: domeVert,
    fragmentShader: domeFrag,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    domeMat,
  );
  dome.position.y = 0.05;
  dome.renderOrder = 2;
  group.add(dome);
  const seal = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.22, 8, 40),
    new THREE.MeshStandardMaterial({ color: 0xd7dde4, metalness: 0.8, roughness: 0.3 }),
  );
  seal.rotation.x = Math.PI / 2;
  seal.position.y = 0.2;
  group.add(seal);

  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 12, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.2, 2.0), toneMapped: false }),
  );
  beacon.position.set(radius * 0.72, 8.5, 0);
  group.add(beacon);
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 8.5, 6),
    dark,
  );
  pole.position.set(radius * 0.72, 4.2, 0);
  group.add(pole);

  const light = new THREE.PointLight(accent, 0, 36, 2);
  light.position.set(0, 6, 0);
  group.add(light);
  const beaconLight = new THREE.PointLight(accent, 0, 28, 2);
  beaconLight.position.copy(beacon.position);
  group.add(beaconLight);

  const label = nameSprite(colony.name);
  group.add(label);
  group.add(buildPad(colony, accent));

  colony.group = group;
  colony.domeMat = domeMat;
  colony.beacon = beacon;
  colony.light = light;
  colony.beaconLight = beaconLight;
  colony.label = label;
  colony.accent = accent;
  colony.radius = radius;
  return group;
}

const BEACON_COLORS = {
  hauler: 0xffb03a,
  satellite: 0x8ecbff,
  rover: 0x7dffa8,
  pod: 0xff7a8a,
  crystal: 0x9fffff,
};

function wreckMats() {
  return {
    metal: new THREE.MeshStandardMaterial({ color: 0x6a5e54, metalness: 0.7, roughness: 0.46, envMapIntensity: 0.8 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1a1614, metalness: 0.5, roughness: 0.62 }),
    rust: new THREE.MeshStandardMaterial({ color: 0x7a422c, metalness: 0.48, roughness: 0.64, emissive: 0x2a1008, emissiveIntensity: 0.18 }),
    panel: new THREE.MeshStandardMaterial({
      color: 0x1a2838, metalness: 0.62, roughness: 0.26, emissive: 0x163048, emissiveIntensity: 0.7,
    }),
    scorch: new THREE.MeshStandardMaterial({ color: 0x1a120e, metalness: 0.2, roughness: 0.92 }),
    ember: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.7, 0.18), toneMapped: false }),
    ice: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 2.4, 2.8), toneMapped: false }),
    genesis: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 2.15, 0.55), toneMapped: false }),
  };
}

function addWreckMesh(group, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return m;
}

function buildHauler(group, mats) {
  addWreckMesh(group, new THREE.BoxGeometry(8.4, 1.5, 2.8), mats.metal, 0, 0.45, 0, 0, 0, 0.22);
  addWreckMesh(group, new THREE.BoxGeometry(2.4, 1.2, 2.1), mats.dark, -4.2, 0.2, 0.35, 0, 0, 0.55);
  addWreckMesh(group, new THREE.BoxGeometry(2.2, 1.1, 1.8), mats.rust, 3.6, 0.7, -0.4, 0.2, 0.3, -0.4);
  addWreckMesh(group, new THREE.BoxGeometry(1.6, 1.4, 1.6), mats.metal, 1.2, 1.15, 0.8, 0.4, 0.2, 0.1);
  addWreckMesh(group, new THREE.BoxGeometry(0.12, 1.8, 1.3), mats.dark, 3.1, 1.4, 0, 0, 0, -0.5);
  addWreckMesh(group, new THREE.CylinderGeometry(0.35, 0.4, 1.4, 8), mats.dark, -1.4, 0.2, 1.5, 0.8, 0, 0.4);
  addWreckMesh(group, new THREE.BoxGeometry(3.2, 0.08, 1.6), mats.scorch, 0.4, 0.08, 0.2, 0, 0.2, 0.1);
  addWreckMesh(group, new THREE.CylinderGeometry(0.55, 0.7, 1.8, 10), mats.rust, -2.6, 0.55, -0.8, 1.1, 0.3, 0.2);
  addWreckMesh(group, new THREE.BoxGeometry(0.18, 0.18, 2.4), mats.metal, 2.2, 1.35, 0.6, 0.4, 0.5, 0.2);
  addWreckMesh(group, new THREE.SphereGeometry(0.16, 8, 8), mats.ember, 1.1, 1.55, 0.7);
}

function buildSatellite(group, mats) {
  addWreckMesh(group, new THREE.BoxGeometry(1.6, 1.2, 1.6), mats.metal, 0, 0.7, 0, 0.3, 0.4, 0.2);
  addWreckMesh(group, new THREE.CylinderGeometry(1.7, 1.7, 0.1, 16), mats.panel, 1.8, 1.1, 0.2, 0.9, 0.2, 0.3);
  addWreckMesh(group, new THREE.BoxGeometry(3.4, 0.06, 1.3), mats.panel, -2.1, 0.85, 0.4, 0.2, 0.5, -0.4);
  addWreckMesh(group, new THREE.BoxGeometry(3.1, 0.06, 1.2), mats.panel, 2.4, 0.4, -0.8, -0.5, -0.2, 0.6);
  addWreckMesh(group, new THREE.CylinderGeometry(0.06, 0.08, 2.4, 6), mats.dark, 0.2, 1.8, -0.3, 0.4, 0, 0.2);
  addWreckMesh(group, new THREE.SphereGeometry(0.22, 8, 8), mats.ice, 0.2, 2.9, -0.6);
  addWreckMesh(group, new THREE.BoxGeometry(0.9, 0.12, 0.7), mats.scorch, 0.2, 0.12, 0.3, 0.2, 0.4, 0);
  addWreckMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 1.6, 6), mats.metal, -0.8, 1.1, 0.4, 0.6, 0.2, 0.4);
}

function buildRover(group, mats) {
  addWreckMesh(group, new THREE.BoxGeometry(3.4, 0.7, 2.1), mats.metal, 0, 0.55, 0, 0.15, 0.3, 0.35);
  addWreckMesh(group, new THREE.BoxGeometry(1.3, 0.7, 1.4), mats.dark, -0.6, 1.05, 0.1, 0.2, 0, 0.2);
  const wheel = new THREE.CylinderGeometry(0.48, 0.48, 0.28, 10);
  addWreckMesh(group, wheel, mats.dark, -1.2, 0.35, 1.15, 0, 0, Math.PI / 2);
  addWreckMesh(group, wheel, mats.dark, 1.15, 0.28, 1.05, 0.4, 0, Math.PI / 2);
  addWreckMesh(group, wheel, mats.dark, -1.05, 0.55, -1.1, 0.8, 0.2, 1.2);
  addWreckMesh(group, new THREE.CylinderGeometry(0.05, 0.07, 1.8, 6), mats.metal, 0.8, 1.5, -0.2, 0.5, 0, 0.3);
  addWreckMesh(group, new THREE.BoxGeometry(1.4, 0.08, 0.9), mats.scorch, 0.2, 0.08, 0.1);
  addWreckMesh(group, new THREE.SphereGeometry(0.12, 8, 8), mats.ember, -0.4, 1.25, 0.2);
}

function buildPod(group, mats) {
  addWreckMesh(group, new THREE.CylinderGeometry(0.85, 0.95, 2.6, 12), mats.rust, 0, 0.7, 0, 0.9, 0.2, 0.4);
  addWreckMesh(group, new THREE.SphereGeometry(0.88, 12, 10), mats.metal, 0.9, 0.55, 0.7);
  addWreckMesh(group, new THREE.BoxGeometry(0.7, 0.18, 0.7), mats.dark, -1.1, 0.2, -0.4, 0.3, 0.4, 0);
  addWreckMesh(group, new THREE.TorusGeometry(0.7, 0.08, 8, 14), mats.metal, 0.1, 0.85, 0.1, 0.9, 0, 0.3);
}

function buildCrystal(group, mats) {
  addWreckMesh(group, new THREE.DodecahedronGeometry(1.5, 0), mats.dark, 0, 0.4, 0, 0.4, 0.6, 0.2);
  addWreckMesh(group, new THREE.DodecahedronGeometry(0.9, 0), mats.metal, 1.3, 0.25, 0.6, 0.2, 1.1, 0.4);
  addWreckMesh(group, new THREE.IcosahedronGeometry(0.7, 0), mats.dark, -1.1, 0.2, -0.5, 0.5, 0.3, 0.8);
}

function buildWreck(wreck, rngRot) {
  const group = new THREE.Group();
  group.position.set(wreck.x, wreck.groundY, wreck.z);
  group.rotation.y = rngRot;
  const mats = wreckMats();
  const kind = wreck.kind || 'hauler';
  if (kind === 'satellite') buildSatellite(group, mats);
  else if (kind === 'rover') buildRover(group, mats);
  else if (kind === 'pod') buildPod(group, mats);
  else if (kind === 'crystal') buildCrystal(group, mats);
  else buildHauler(group, mats);

  const crystals = new THREE.Group();
  const geo = new THREE.OctahedronGeometry(0.5, 0);
  const iceCount = kind === 'crystal' ? 7 : 3;
  for (let i = 0; i < iceCount; i++) {
    const m = new THREE.Mesh(geo, mats.ice);
    m.position.set((i - iceCount / 2) * 0.55, 0.85 + (i % 2) * 0.4, (i % 3) * 0.32);
    m.rotation.set(i, i * 0.6, 0.2);
    m.scale.setScalar(0.55 + (i % 3) * 0.22);
    crystals.add(m);
  }
  group.add(crystals);

  const genesis = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.72, 0),
    mats.genesis,
  );
  genesis.position.set(0.15, 1.35, -0.2);
  genesis.rotation.set(0.4, 0.7, 0.2);
  genesis.visible = Boolean(wreck.loot && wreck.loot.genesis);
  group.add(genesis);

  const smoke = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 8, 8),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.35, 0.32, 0.3),
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }),
  );
  smoke.position.set(0.4, 1.6, 0.2);
  group.add(smoke);

  const beaconColor = BEACON_COLORS[kind] || 0x9fffff;
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.55, 48, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(beaconColor).multiplyScalar(1.6),
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }),
  );
  beam.position.y = 24;
  group.add(beam);
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 10, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(beaconColor).multiplyScalar(2.1), toneMapped: false }),
  );
  cap.position.y = 2.4;
  group.add(cap);

  const light = new THREE.PointLight(beaconColor, 0, 22, 2);
  light.position.set(0, 2.2, 0);
  group.add(light);
  wreck.group = group;
  wreck.crystals = crystals;
  wreck.genesisMesh = genesis;
  wreck.light = light;
  wreck.beam = beam;
  wreck.cap = cap;
  wreck.smoke = smoke;
  wreck.beaconColor = beaconColor;
  wreck.impactFlash = 0;
  return group;
}

export class Sites {
  constructor(scene, data) {
    this.scene = scene;
    this.terrain = data;
    this.colonies = data.colonies;
    this.wrecks = data.wrecks;
    this.waypoint = null;
    this.respawnSeq = 0;
    this.wreckLights = true;
    this._cam = new THREE.Vector3();
    for (const c of this.colonies) scene.add(buildColony(c));
    this.wrecks.forEach((w, i) => scene.add(buildWreck(w, i * 0.7)));
    const beamGeo = new THREE.CylinderGeometry(0.22, 0.22, 1, 10, 1, true);
    beamGeo.translate(0, 0.5, 0);
    this.beam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(0.5, 2.2, 2.8),
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    this.beam.visible = false;
    this.beam.frustumCulled = false;
    scene.add(this.beam);
    this._dir = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
  }

  padUnder(x, z) {
    let best = null;
    let bestD = 13;
    for (const c of this.colonies) {
      const d = Math.hypot(x - c.padX, z - c.padZ);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }

  nearestWreck(x, z, range) {
    let best = null;
    let bestD = range;
    for (const w of this.wrecks) {
      if (w.salvaged || w.active === false) continue;
      const d = Math.hypot(x - w.x, z - w.z);
      if (d < bestD) {
        bestD = d;
        best = w;
      }
    }
    return best;
  }

  nearestFailedColony(x, z, range) {
    let best = null;
    let bestD = range;
    for (const c of this.colonies) {
      if (c.stabilized) continue;
      const failed = c.failed || c.o2 <= 0 || c.power <= 0 || c.supplies <= 0;
      if (!failed || c.plundered) continue;
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }

  liveWreckCount() {
    let n = 0;
    for (const w of this.wrecks) {
      if (w.active !== false && !w.salvaged && !w.darkSide) n += 1;
    }
    return n;
  }

  restyleWreck(wreck) {
    if (!wreck.group) return;
    wreck.group.position.set(wreck.x, wreck.groundY, wreck.z);
    wreck.group.visible = wreck.active !== false;
    if (wreck.genesisMesh) wreck.genesisMesh.visible = Boolean(wreck.loot && wreck.loot.genesis) && !wreck.salvaged;
    if (wreck.crystals) wreck.crystals.visible = !wreck.salvaged;
  }

  spawnFreshWreck(rng = Math.random) {
    const pool = this.wrecks.filter((w) => !w.darkSide && (w.salvaged || w.active === false));
    const wreck = pool[0] || this.wrecks.find((w) => !w.darkSide);
    if (!wreck) return null;
    let x = 0;
    let z = 0;
    for (let guard = 0; guard < 70; guard++) {
      const ang = rng() * Math.PI * 2;
      const rad = 160 + rng() * 1180;
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
      const nearColony = this.colonies.some((c) => Math.hypot(c.x - x, c.z - z) < 120);
      const nearWreck = this.wrecks.some((w) => w !== wreck && w.active !== false && !w.salvaged && Math.hypot(w.x - x, w.z - z) < 130);
      if (!nearColony && !nearWreck) break;
    }
    const kinds = ['hauler', 'satellite', 'rover', 'pod', 'crystal'];
    const kind = kinds[this.respawnSeq % kinds.length];
    this.respawnSeq += 1;
    const loot = kind === 'crystal'
      ? { ice: 3 + Math.floor(rng() * 3), relic: 1 }
      : kind === 'hauler'
        ? { titanium: 3, he3: 1, ice: 1 }
        : kind === 'satellite'
          ? { relic: 1, titanium: 1, ice: 1 }
          : kind === 'rover'
            ? { titanium: 2, meds: 1, he3: 1 }
            : { meds: 2, water: 2, o2: 1 };
    if (kind === 'crystal' || rng() > 0.78) loot.genesis = 1;
    wreck.kind = kind;
    wreck.name = `IMPACT ${String(this.respawnSeq).padStart(2, '0')}`;
    wreck.x = x;
    wreck.z = z;
    wreck.groundY = this.terrain.heightAt(x, z);
    wreck.loot = loot;
    wreck.ice = loot.ice || 0;
    wreck.salvaged = false;
    wreck.salvageTime = 0;
    wreck.active = true;
    wreck.fresh = true;
    wreck.impactFlash = 2.4;
    this.restyleWreck(wreck);
    return wreck;
  }

  update(dt, camera, decay) {
    const t = performance.now() * 0.001;
    this._cam.copy(camera.position);
    for (const c of this.colonies) {
      if (c.stabilized) {
        c.o2 = 100;
        c.power = 100;
        c.supplies = 100;
        c.failed = false;
        c.distress = 0;
      } else if (decay) {
        c.o2 = Math.max(0, c.o2 - c.rates.o2 * dt);
        c.power = Math.max(0, c.power - c.rates.power * dt);
        c.supplies = Math.max(0, c.supplies - c.rates.supplies * dt);
      }
      const vital = Math.min(c.o2, c.power, c.supplies);
      c.distress = c.stabilized ? 0 : clamp(1 - vital / 100, 0, 1);
      c.failed = !c.stabilized && vital <= 0;
      const pulse = 0.5 + 0.5 * Math.sin(t * (1.2 + c.distress * 7) + c.x);
      c.domeMat.uniforms.uCam.value.copy(this._cam);
      c.domeMat.uniforms.uDistress.value = c.stabilized ? 0 : c.distress;
      c.domeMat.uniforms.uPulse.value = pulse;
      const dist = Math.hypot(camera.position.x - c.x, camera.position.z - c.z);
      const near = dist < 260;
      const healthy = new THREE.Color(c.accent);
      const bad = new THREE.Color(0xff2a18);
      const stable = new THREE.Color(0.35, 1.85, 0.72);
      const gold = new THREE.Color(1.7, 1.35, 0.35);
      const col = c.stabilized
        ? stable.clone().lerp(gold, 0.45 + pulse * 0.2)
        : healthy.clone().lerp(bad, c.distress);
      if (c.stabilized) c.domeMat.uniforms.uColor.value.copy(stable).lerp(gold, 0.4);
      else c.domeMat.uniforms.uColor.value.set(c.accent);
      c.beacon.material.color.copy(col).multiplyScalar(c.failed ? 0.4 : c.stabilized ? 2.1 + pulse * 0.4 : 1.6 + pulse * c.distress);
      c.light.color.copy(col);
      c.beaconLight.color.copy(col);
      c.light.intensity = near ? (c.failed ? 4 : c.stabilized ? 42 : 36 * (1 - c.distress * 0.45)) : 0;
      c.beaconLight.intensity = near ? (c.failed ? 6 * pulse : c.stabilized ? 22 + pulse * 8 : 18 + pulse * 10) : (c.distress > 0.45 ? 10 : 0);
      const screen = clamp(dist * 0.045, 8, 26);
      c.label.scale.set(screen * 4, screen, 1);
      if (c.padMats) {
        const aligned = dist < 80;
        c.padMats.disc.emissive.set(c.stabilized ? 0x7dffb0 : aligned ? 0x39ffb0 : c.accent);
        c.padMats.disc.emissiveIntensity = c.stabilized ? 0.62 : aligned ? 0.45 : 0.16 + c.distress * 0.3;
      }
    }
    for (const w of this.wrecks) {
      const live = w.active !== false && !w.salvaged;
      if (w.group) w.group.visible = w.active !== false;
      if (w.impactFlash > 0) w.impactFlash = Math.max(0, w.impactFlash - dt);
      if (live) {
        w.crystals.rotation.y += dt * 0.6;
        w.crystals.visible = true;
        if (w.genesisMesh) {
          w.genesisMesh.visible = Boolean(w.loot && w.loot.genesis);
          w.genesisMesh.rotation.y += dt * 1.4;
          w.genesisMesh.position.y = 1.35 + Math.sin(t * 2.4 + w.x) * 0.12;
        }
        const d = Math.hypot(camera.position.x - w.x, camera.position.z - w.z);
        const pulse = 0.55 + 0.45 * Math.sin(t * 3.2 + w.x);
        const flash = w.impactFlash > 0 ? 1.8 + w.impactFlash : 1;
        w.light.intensity = this.wreckLights === false ? 0 : (d < 420 ? 14 + pulse * 12 : 5) * flash;
        if (w.beam) {
          w.beam.visible = true;
          w.beam.material.opacity = (0.22 + pulse * 0.28) * (w.darkSide ? 1.25 : 1) * flash;
          w.beam.rotation.y += dt * 0.4;
          if (w.loot && w.loot.genesis) w.beam.material.color.setRGB(1.6, 2.0, 0.45);
          else if (w.darkSide) w.beam.material.color.setRGB(1.8, 0.55, 0.25);
        }
        if (w.cap) {
          w.cap.visible = true;
          w.cap.scale.setScalar((0.9 + pulse * 0.25) * flash);
        }
        if (w.smoke) {
          w.smoke.position.y = 1.5 + Math.sin(t * 1.4 + w.z) * 0.25;
          w.smoke.material.opacity = 0.18 + pulse * 0.12;
        }
      } else {
        if (w.crystals) w.crystals.visible = false;
        if (w.genesisMesh) w.genesisMesh.visible = false;
        if (w.light) w.light.intensity = 0;
        if (w.beam) w.beam.visible = false;
        if (w.cap) w.cap.visible = !w.salvaged && w.active !== false;
      }
    }
  }

  setBeam(from, to, visible) {
    this.beam.visible = visible;
    if (!visible) return;
    this._dir.copy(to).sub(from);
    const len = this._dir.length();
    if (len < 0.1) {
      this.beam.visible = false;
      return;
    }
    this.beam.position.copy(from);
    this.beam.quaternion.setFromUnitVectors(this._up, this._dir.multiplyScalar(1 / len));
    this.beam.scale.set(1, len, 1);
    this.beam.material.opacity = 0.25 + Math.sin(performance.now() * 0.02) * 0.1;
  }
}
