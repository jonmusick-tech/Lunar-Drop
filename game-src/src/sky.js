import * as THREE from 'three';
import { EARTH_POS, EARTH_RADIUS, SUN_DIR } from './config.js';
import { mulberry32 } from './noise.js';

const earthVertex = /* glsl */ `
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vObj = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const earthFragment = /* glsl */ `
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  uniform vec3 uSun;
  uniform vec3 uCam;
  uniform float uTime;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(1.7, 9.2, 2.4);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 sp = normalize(vObj);
    float cont = fbm(sp * 2.15 + vec3(1.4, 0.2, 2.2));
    float detail = fbm(sp * 6.4 + vec3(4.0));
    float land = smoothstep(0.455, 0.57, cont);
    float coast = smoothstep(0.44, 0.5, cont) * (1.0 - land);
    float ice = smoothstep(0.62, 0.9, abs(sp.y));
    ice *= smoothstep(0.35, 0.7, fbm(sp * 3.0 + 4.0));
    vec3 deep = vec3(0.012, 0.045, 0.13);
    vec3 shallow = vec3(0.05, 0.28, 0.38);
    vec3 ocean = mix(deep, shallow, smoothstep(0.36, 0.52, cont));
    vec3 lowland = vec3(0.09, 0.24, 0.09);
    vec3 dry = vec3(0.40, 0.32, 0.18);
    vec3 forest = vec3(0.07, 0.18, 0.08);
    vec3 ground = mix(lowland, dry, smoothstep(0.4, 0.75, detail));
    ground = mix(ground, forest, smoothstep(0.55, 0.8, 1.0 - detail) * land);
    vec3 albedo = mix(ocean, ground, land);
    albedo = mix(albedo, vec3(0.16, 0.42, 0.4), coast);
    albedo = mix(albedo, vec3(0.9, 0.93, 0.96), ice);

    float clouds = fbm(sp * 3.6 + vec3(uTime * 0.008, uTime * 0.003, -uTime * 0.005));
    float cloud = smoothstep(0.56, 0.76, clouds);
    albedo = mix(albedo, vec3(0.9, 0.93, 0.97), cloud * 0.28);

    float ndl = dot(sp, normalize(uSun));
    float day = smoothstep(-0.12, 0.28, ndl);
    float wrap = day * 1.15 + 0.035;

    vec3 viewDir = normalize(uCam - vWorld);
    vec3 halfV = normalize(normalize(uSun) + viewDir);
    float spec = pow(max(dot(sp, halfV), 0.0), 55.0) * day * (1.0 - land) * (1.0 - cloud) * 0.85;

    float cities = pow(land, 1.5) * (1.0 - ice) * smoothstep(0.62, 0.86, noise3(sp * 26.0));
    float cityB = smoothstep(0.72, 0.92, noise3(sp * 48.0 + 3.0));
    vec3 night = vec3(1.0, 0.72, 0.38) * cities * (0.35 + cityB) * (1.0 - day) * 2.4;

    float fres = pow(1.0 - max(dot(sp, viewDir), 0.0), 2.2);
    vec3 atm = vec3(0.38, 0.64, 1.0) * fres * (0.18 + day * 0.72);

    vec3 color = albedo * wrap + vec3(spec) + night + atm;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmoFragment = /* glsl */ `
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  uniform vec3 uSun;
  uniform vec3 uCam;
  void main() {
    vec3 sp = normalize(vNormalW);
    vec3 viewDir = normalize(uCam - vWorld);
    float fres = pow(1.0 - abs(dot(normalize(vNormalW), viewDir)), 2.35);
    float lit = smoothstep(-0.25, 0.55, dot(sp, normalize(uSun)));
    vec3 glow = mix(vec3(1.0, 0.42, 0.22), vec3(0.32, 0.58, 1.0), lit);
    float alpha = fres * (0.38 + lit * 0.82);
    gl_FragColor = vec4(glow * (1.35 + fres * 1.2), alpha);
  }
`;

function starMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {},
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aBright;
      attribute vec3 aColor;
      varying float vBright;
      varying vec3 vColor;
      void main() {
        vBright = aBright;
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vBright;
      varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.0, d);
        float spike = smoothstep(0.18, 0.0, abs(p.x)) * smoothstep(0.5, 0.05, abs(p.y));
        spike += smoothstep(0.18, 0.0, abs(p.y)) * smoothstep(0.5, 0.05, abs(p.x));
        float alpha = core * 0.85 + spike * 0.55;
        gl_FragColor = vec4(vColor * vBright, alpha);
      }
    `,
  });
}

function buildStars(count = 8600) {
  const rng = mulberry32(2088 * 3 + 11);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const brights = new Float32Array(count);
  const earthDir = EARTH_POS.clone().normalize();
  const bandN = new THREE.Vector3(0.22, 0.62, 0.75).normalize();
  let n = 0;
  let guard = 0;
  while (n < count && guard < count * 8) {
    guard++;
    const theta = Math.acos(2 * rng() - 1);
    const phi = rng() * Math.PI * 2;
    const dir = new THREE.Vector3(
      Math.sin(theta) * Math.cos(phi),
      Math.cos(theta),
      Math.sin(theta) * Math.sin(phi),
    );
    const milky = n > 4200;
    if (milky && Math.abs(dir.dot(bandN)) > 0.16 + rng() * 0.08) continue;
    if (dir.dot(earthDir) > 0.955) continue;
    const r = 12500;
    positions[n * 3] = dir.x * r;
    positions[n * 3 + 1] = dir.y * r;
    positions[n * 3 + 2] = dir.z * r;
    const warm = rng();
    if (warm > 0.92) {
      colors[n * 3] = 1.0;
      colors[n * 3 + 1] = 0.86;
      colors[n * 3 + 2] = 0.7;
    } else if (warm > 0.8) {
      colors[n * 3] = 0.75;
      colors[n * 3 + 1] = 0.86;
      colors[n * 3 + 2] = 1.0;
    } else {
      colors[n * 3] = 0.92;
      colors[n * 3 + 1] = 0.95;
      colors[n * 3 + 2] = 1.0;
    }
    const bright = milky ? 0.25 + rng() * 0.45 : rng();
    sizes[n] = (bright > 0.97 ? 3.6 : bright > 0.85 ? 2.35 : 1.38) * (milky ? 0.9 : 1);
    brights[n] = milky ? 0.48 + bright * 0.7 : 0.62 + bright * 1.85;
    n++;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions.subarray(0, n * 3), 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors.subarray(0, n * 3), 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes.subarray(0, n), 1));
  geo.setAttribute('aBright', new THREE.BufferAttribute(brights.subarray(0, n), 1));
  const points = new THREE.Points(geo, starMaterial());
  points.frustumCulled = false;
  points.renderOrder = -10;
  points.name = 'stars';
  return points;
}

function buildMilkyWay() {
  const geo = new THREE.SphereGeometry(12400, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {},
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec3 n = normalize(vec3(0.22, 0.62, 0.75));
        float band = exp(-pow(dot(vDir, n) * 4.6, 2.0));
        float dust = 0.55 + 0.45 * sin(vDir.x * 18.0 + vDir.z * 11.0);
        vec3 col = mix(vec3(0.18, 0.22, 0.42), vec3(0.72, 0.58, 0.42), dust);
        gl_FragColor = vec4(col * band * 0.55, band * 0.42);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -12;
  mesh.name = 'milky-way';
  return mesh;
}

function buildHorizonHaze() {
  const geo = new THREE.SphereGeometry(1, 24, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uSun: { value: SUN_DIR.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      uniform vec3 uSun;
      void main() {
        float horizon = pow(1.0 - abs(vDir.y), 3.4);
        float sun = pow(max(dot(normalize(vDir), normalize(uSun)), 0.0), 8.0);
        vec3 col = mix(vec3(0.04, 0.05, 0.08), vec3(0.55, 0.38, 0.22), sun);
        gl_FragColor = vec4(col, horizon * 0.28 + sun * 0.08);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.setScalar(11800);
  mesh.frustumCulled = false;
  mesh.renderOrder = -8;
  mesh.name = 'horizon-haze';
  return mesh;
}

function buildEarth(seg = 96) {
  const geo = new THREE.SphereGeometry(EARTH_RADIUS, seg, Math.round(seg * 0.66));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: SUN_DIR.clone() },
      uCam: { value: new THREE.Vector3() },
      uTime: { value: 0 },
    },
    vertexShader: earthVertex,
    fragmentShader: earthFragment,
  });
  const earth = new THREE.Mesh(geo, mat);
  earth.position.copy(EARTH_POS);
  earth.name = 'earth';

  const atmoGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.07, Math.max(32, seg - 16), Math.max(24, Math.round(seg * 0.5)));
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: SUN_DIR.clone() },
      uCam: { value: new THREE.Vector3() },
    },
    vertexShader: earthVertex,
    fragmentShader: atmoFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
  const atmo = new THREE.Mesh(atmoGeo, atmoMat);
  atmo.position.copy(EARTH_POS);
  atmo.renderOrder = 1;
  atmo.name = 'atmosphere';

  const cloudGeo = new THREE.SphereGeometry(EARTH_RADIUS * 1.018, Math.max(32, seg - 16), Math.max(24, Math.round(seg * 0.5)));
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: SUN_DIR.clone() },
      uCam: { value: new THREE.Vector3() },
      uTime: { value: 0 },
    },
    vertexShader: earthVertex,
    fragmentShader: /* glsl */ `
      varying vec3 vObj;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      uniform vec3 uSun;
      uniform vec3 uCam;
      uniform float uTime;
      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
              mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
              mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
          f.z);
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise3(p);
          p = p * 2.05 + vec3(1.7, 9.2, 2.4);
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec3 sp = normalize(vObj);
        float n = fbm(sp * 3.8 + vec3(uTime * 0.018, uTime * 0.006, -uTime * 0.011));
        float n2 = fbm(sp * 8.0 + vec3(2.0, uTime * 0.03, 1.0));
        float cloud = smoothstep(0.5, 0.74, n) * 0.85 + smoothstep(0.66, 0.88, n2) * 0.3;
        vec3 viewDir = normalize(uCam - vWorld);
        float ndl = dot(normalize(vNormalW), normalize(uSun));
        float day = smoothstep(-0.15, 0.32, ndl);
        float fres = pow(1.0 - max(dot(normalize(vNormalW), viewDir), 0.0), 2.0);
        vec3 col = vec3(0.92, 0.95, 0.99) * (0.18 + day * 0.95) + vec3(0.4, 0.62, 1.0) * fres * 0.25;
        gl_FragColor = vec4(col, clamp(cloud, 0.0, 0.78));
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  const clouds = new THREE.Mesh(cloudGeo, cloudMat);
  clouds.position.copy(EARTH_POS);
  clouds.renderOrder = 1;
  clouds.name = 'earth-clouds';
  return { earth, atmo, clouds, mat, atmoMat, cloudMat };
}

function buildSun() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.18, 'rgba(255,244,220,0.95)');
  grd.addColorStop(0.42, 'rgba(255,186,96,0.35)');
  grd.addColorStop(1, 'rgba(255,140,40,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    color: new THREE.Color(2.4, 1.7, 1.05),
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.copy(SUN_DIR).multiplyScalar(9800);
  sprite.scale.set(780, 780, 1);
  sprite.renderOrder = -5;
  sprite.name = 'sun';
  return sprite;
}

export function createSky(scene, quality = {}) {
  const stars = buildStars(quality.stars || 8600);
  const milky = buildMilkyWay();
  const haze = buildHorizonHaze();
  haze.visible = quality.haze !== false;
  const { earth, atmo, clouds, mat, atmoMat, cloudMat } = buildEarth(quality.earthSeg || 96);
  const sun = buildSun();
  scene.add(stars, milky, haze, earth, clouds, atmo, sun);

  const rim = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.18, 0.22, 0.32),
      transparent: true,
      opacity: 0.0,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  rim.visible = false;
  scene.add(rim);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 6.35);
  sunLight.name = 'sun-light';
  sunLight.castShadow = quality.shadows !== false;
  const shadowSize = quality.shadowSize || 2048;
  sunLight.shadow.mapSize.set(shadowSize, shadowSize);
  sunLight.shadow.bias = -0.00022;
  sunLight.shadow.normalBias = 0.038;
  sunLight.shadow.camera.near = 12;
  sunLight.shadow.camera.far = 520;
  const extent = quality.shadowExtent || 120;
  sunLight.shadow.camera.left = -extent;
  sunLight.shadow.camera.right = extent;
  sunLight.shadow.camera.top = extent;
  sunLight.shadow.camera.bottom = -extent;
  sunLight.shadow.camera.updateProjectionMatrix();
  scene.add(sunLight);
  scene.add(sunLight.target);

  const earthShine = new THREE.DirectionalLight(0x8eb8ee, 0.58);
  earthShine.name = 'earthshine';
  earthShine.position.copy(EARTH_POS);
  scene.add(earthShine);
  scene.add(earthShine.target);

  const hemi = new THREE.HemisphereLight(0x3a4c6c, 0x1a1612, 0.34);
  scene.add(hemi);
  const rimLight = new THREE.DirectionalLight(0xb7c8ea, 0.52);
  rimLight.position.set(-0.4, 0.15, -0.8);
  scene.add(rimLight);

  return {
    stars,
    milky,
    haze,
    earth,
    clouds,
    atmo,
    sun,
    sunLight,
    earthShine,
    hemi,
    rimLight,
    update(camera, time) {
      mat.uniforms.uCam.value.copy(camera.position);
      mat.uniforms.uTime.value = time;
      atmoMat.uniforms.uCam.value.copy(camera.position);
      cloudMat.uniforms.uCam.value.copy(camera.position);
      cloudMat.uniforms.uTime.value = time;
      clouds.rotation.y = time * 0.012;
      stars.rotation.y = time * 0.002;
      milky.rotation.y = time * 0.0014;
    },
    follow(target) {
      sunLight.position.set(
        target.x + SUN_DIR.x * 200,
        target.y + SUN_DIR.y * 200,
        target.z + SUN_DIR.z * 200,
      );
      sunLight.target.position.set(target.x, target.y, target.z);
      earthShine.target.position.set(target.x, target.y, target.z);
    },
    setNight(amount) {
      const n = Math.max(0, Math.min(1, amount || 0));
      sunLight.intensity = 6.35 * (1 - n * 0.92);
      hemi.intensity = 0.34 * (1 - n * 0.55) + n * 0.08;
      rimLight.intensity = 0.52 * (1 - n * 0.4);
      earthShine.intensity = 0.58 + n * 0.32;
      sun.material.opacity = 1 - n * 0.75;
      haze.material.opacity = 1 - n * 0.35;
    },
    applyQuality(next) {
      sunLight.castShadow = next.shadows !== false;
      const size = next.shadowSize || 2048;
      if (sunLight.shadow.mapSize.x !== size) {
        sunLight.shadow.mapSize.set(size, size);
        if (sunLight.shadow.map) {
          sunLight.shadow.map.dispose();
          sunLight.shadow.map = null;
        }
      }
      const ext = next.shadowExtent || 120;
      sunLight.shadow.camera.left = -ext;
      sunLight.shadow.camera.right = ext;
      sunLight.shadow.camera.top = ext;
      sunLight.shadow.camera.bottom = -ext;
      sunLight.shadow.camera.updateProjectionMatrix();
      haze.visible = next.haze !== false;
    },
  };
}

export function installEnvironment(renderer, scene) {
  const size = 32;
  const dirs = [
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 0, -1),
  ];
  const earthDir = EARTH_POS.clone().normalize();
  const images = dirs.map((dir) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    g.fillStyle = '#000000';
    g.fillRect(0, 0, size, size);
    const sd = dir.dot(SUN_DIR);
    if (sd > 0.55) {
      const grd = g.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size * 0.48);
      grd.addColorStop(0, '#fff6e8');
      grd.addColorStop(0.25, '#ffc27a');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
    }
    const ed = dir.dot(earthDir);
    if (ed > 0.45) {
      const grd = g.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size * 0.5);
      grd.addColorStop(0, '#b9dcff');
      grd.addColorStop(0.4, '#1d4f86');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
    }
    if (dir.y < -0.6) {
      g.fillStyle = '#2c2b30';
      g.fillRect(0, 0, size, size);
    }
    return c;
  });
  const cube = new THREE.CubeTexture(images);
  cube.colorSpace = THREE.SRGBColorSpace;
  cube.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromCubemap(cube);
  pmrem.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.92;
  return env.texture;
}
