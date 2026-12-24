// =====================================================================
// Terrain: shared height functions, vertex-coloured dune field and the
// hazy mountain / mesa ring on the horizon.
// =====================================================================
import * as THREE from 'three';
import { smoothstep, mulberry32, TAU } from '../utils/math.js';

// Smooth composite of a few sine terms (amplitude a few metres).
export function duneHeight(x, z) {
  return 3.0 * Math.sin(x * 0.042 + 1.3) * Math.cos(z * 0.036 - 0.7)
       + 1.4 * Math.sin(x * 0.105 + z * 0.07 + 0.4)
       + 0.6 * Math.sin(z * 0.21 - x * 0.13);
}

// Terrain height anywhere: flat play field inside r ~30, dunes fade in from
// 30 to 64, far terrain rises towards the mountains from 95 to 190.
export function groundHeight(x, z) {
  const r = Math.hypot(x, z);
  return duneHeight(x, z) * smoothstep(30, 64, r) + smoothstep(95, 190, r) * 7.0;
}

function buildDunes(scene) {
  const size = 760, seg = 150;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);

  const cTrough = new THREE.Color(0xa9683f);
  const cBase = new THREE.Color(0xd69a62);
  const cCrest = new THREE.Color(0xf3c68d);
  const cPacked = new THREE.Color(0xb98254);
  const cFar = new THREE.Color(0xc07a52);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const r = Math.hypot(x, z);
    // small extra ripple away from the play field
    const y = groundHeight(x, z) + (r < 40 ? 0 : Math.sin(x * 0.7 + z * 1.3) * 0.08);
    pos.setY(i, y);

    // colour by height: troughs darker, crests lighter, packed sand inside
    const t = smoothstep(-2.4, 3.4, duneHeight(x, z));
    tmp.copy(cTrough).lerp(cBase, smoothstep(0.0, 0.45, t)).lerp(cCrest, smoothstep(0.55, 1.0, t));
    // packed, trodden sand around the bunker
    const inside = 1 - smoothstep(18, 34, r);
    tmp.lerp(cPacked, inside * 0.55);
    // distance tint towards the haze
    tmp.lerp(cFar, smoothstep(120, 320, r) * 0.7);
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'dunes';
  scene.add(mesh);
}

function buildMountains(scene) {
  const wrng = mulberry32(4242);
  const group = new THREE.Group();
  group.name = 'mountains';

  const matA = new THREE.MeshStandardMaterial({ color: 0xb26a5a, roughness: 1, flatShading: true });
  const matB = new THREE.MeshStandardMaterial({ color: 0x9a5e70, roughness: 1, flatShading: true });
  const matC = new THREE.MeshStandardMaterial({ color: 0xc4805f, roughness: 1, flatShading: true });
  const mats = [matA, matB, matC];

  // jagged peaks in a broken ring
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU + (wrng() - 0.5) * 0.16;
    const r = 265 + wrng() * 120;
    const h = 48 + wrng() * 85;
    const w = 38 + wrng() * 52;
    const segs = 5 + ((wrng() * 3) | 0);
    const geo = new THREE.ConeGeometry(w, h, segs, 2);
    // roughen the silhouette a little
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const py = p.getY(k);
      if (py < h * 0.45) {
        p.setX(k, p.getX(k) * (0.86 + wrng() * 0.3));
        p.setZ(k, p.getZ(k) * (0.86 + wrng() * 0.3));
      }
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mats[i % 3]);
    m.position.set(Math.cos(a) * r, h * 0.5 + 2.0, Math.sin(a) * r);
    m.rotation.y = wrng() * TAU;
    group.add(m);
  }

  // flat-topped mesas between the peaks
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.35 + (wrng() - 0.5) * 0.3;
    const r = 250 + wrng() * 80;
    const h = 26 + wrng() * 34;
    const radTop = 16 + wrng() * 18;
    const radBot = radTop * (1.5 + wrng() * 0.5);
    const geo = new THREE.CylinderGeometry(radTop, radBot, h, 7, 2);
    const m = new THREE.Mesh(geo, mats[(i + 1) % 3]);
    m.position.set(Math.cos(a) * r, h * 0.5 + 3.0, Math.sin(a) * r);
    m.rotation.y = wrng() * TAU;
    group.add(m);
  }

  scene.add(group);
}

export function buildTerrain(scene) {
  buildDunes(scene);
  buildMountains(scene);
}
