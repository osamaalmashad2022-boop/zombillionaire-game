// =====================================================================
// Terrain: shared height functions, vertex-coloured dune field with a
// tiling sand texture, ground detail (grass, pebbles, oil stains, tire
// tracks), static AO discs and the ridge mountain / mesa ring.
// =====================================================================
import * as THREE from 'three';
import { smoothstep, mulberry32, TAU } from '../utils/math.js';
import { CFG, VISUAL } from '../config.js';
import {
  sandTexture, concreteTexture, aoDiscTexture, grassTuftTexture,
} from '../utils/textures.js';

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

// ---------------------------------------------------------------------
// Shared static AO disc helper (soft dark ellipse lying on the ground)
// ---------------------------------------------------------------------
export function buildAODiscs(items, name = 'aoDiscs') {
  const geo = new THREE.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: aoDiscTexture(),
    color: 0x120a06,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const y = it.y != null ? it.y : groundHeight(it.x, it.z) + 0.025;
    p.set(it.x, y, it.z);
    s.set(it.sx, 1, it.sz);
    m4.compose(p, q, s);
    mesh.setMatrixAt(i, m4);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  mesh.name = name;
  return mesh;
}

// ---------------------------------------------------------------------
// Dunes: 760m plane with tiling sand map/bump/roughness + vertex colours
// ---------------------------------------------------------------------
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

  // 90 x 90 repeats of the 512px sand set across the 760m plane
  const sand = sandTexture();
  const rep = VISUAL.sandRepeat;
  for (const t of [sand.map, sand.bumpMap, sand.roughnessMap]) t.repeat.set(rep, rep);

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: sand.map,
    bumpMap: sand.bumpMap,
    bumpScale: 0.45,
    roughnessMap: sand.roughnessMap,
    roughness: 1,
    metalness: 0,
  });
  // the sand map is pale on purpose; lift it so the vertex-colour blend
  // keeps the original warm dune palette instead of going dark
  mat.color.setRGB(1.45, 1.65, 1.85);

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'dunes';
  scene.add(mesh);
}

// ---------------------------------------------------------------------
// Ground detail inside the play field (decor only, no collision)
// ---------------------------------------------------------------------
function keepClear(x, z) {
  // bunker footprint, oil tank and mortar keep-out zones
  if (Math.abs(x) < 9.8 && Math.abs(z) < 7.4) return false;
  const tx = x - CFG.tank.pos.x, tz = z - CFG.tank.pos.z;
  if (tx * tx + tz * tz < 5.2 * 5.2) return false;
  const mx = x - CFG.mortarPos.x, mz = z - CFG.mortarPos.z;
  if (mx * mx + mz * mz < 2.0 * 2.0) return false;
  return true;
}

function buildGrassTufts(scene) {
  const COUNT = VISUAL.grassCount;
  // crossed quads: two planes at 90 degrees, origin at the base
  const hw = 0.5, h = 1;
  const pos = new Float32Array([
    -hw, 0, 0, hw, 0, 0, hw, h, 0, -hw, h, 0,
    0, 0, -hw, 0, 0, hw, 0, h, hw, 0, h, -hw,
  ]);
  const norm = new Float32Array([
    0, 0.35, 1, 0, 0.35, 1, 0, 0.35, 1, 0, 0.35, 1,
    1, 0.35, 0, 1, 0.35, 0, 1, 0.35, 0, 1, 0.35, 0,
  ]);
  const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]);
  const idx = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();

  const mat = new THREE.MeshStandardMaterial({
    map: grassTuftTexture(),
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 1,
    metalness: 0,
  });
  mat.userData.envIntensity = VISUAL.envIntensityMatte;

  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  const rng = mulberry32(7101);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const c = new THREE.Color();
  let n = 0, guard = 0;
  while (n < COUNT && guard++ < COUNT * 12) {
    const a = rng() * TAU;
    // biased outward so the centre stays sparse and low
    const r = 11 + 73 * Math.pow(rng(), 0.62);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!keepClear(x, z)) continue;
    // sparse near centre
    if (r < 24 && rng() < 0.68) continue;
    const hh = (r < 24 ? 0.22 : 0.28) + rng() * 0.26;
    const ww = hh * (1.7 + rng() * 0.9);
    e.set((rng() - 0.5) * 0.16, rng() * TAU, (rng() - 0.5) * 0.16);
    q.setFromEuler(e);
    p.set(x, groundHeight(x, z) - 0.02, z);
    s.set(ww, hh, ww);
    m4.compose(p, q, s);
    mesh.setMatrixAt(n, m4);
    // dry-grass tint variation
    c.setRGB(0.86 + rng() * 0.28, 0.84 + rng() * 0.26, 0.78 + rng() * 0.22);
    mesh.setColorAt(n, c);
    n++;
  }
  mesh.count = n;
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.name = 'grassTufts';
  scene.add(mesh);
}

function buildPebbles(scene, rockMat) {
  const COUNT = VISUAL.pebbleCount;
  const geo = new THREE.DodecahedronGeometry(1, 0);
  const mesh = new THREE.InstancedMesh(geo, rockMat, COUNT);
  const rng = mulberry32(7207);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const c = new THREE.Color();
  let n = 0, guard = 0;
  while (n < COUNT && guard++ < COUNT * 10) {
    const a = rng() * TAU;
    const r = 9.5 + 74 * Math.pow(rng(), 0.7);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!keepClear(x, z)) continue;
    const sz = 0.07 + Math.pow(rng(), 1.6) * 0.17;
    e.set(rng() * 0.6, rng() * TAU, rng() * 0.6);
    q.setFromEuler(e);
    p.set(x, groundHeight(x, z) + sz * 0.22, z);
    s.set(sz * (0.8 + rng() * 0.4), sz * (0.5 + rng() * 0.3), sz * (0.8 + rng() * 0.4));
    m4.compose(p, q, s);
    mesh.setMatrixAt(n, m4);
    const v = 0.82 + rng() * 0.3;
    c.setRGB(v, v * 0.97, v * 0.93);
    mesh.setColorAt(n, c);
    n++;
  }
  mesh.count = n;
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.name = 'pebbles';
  scene.add(mesh);
}

function buildOilStains(scene) {
  const COUNT = VISUAL.oilStainCount;
  const geo = new THREE.CircleGeometry(1, 18);
  geo.rotateX(-Math.PI / 2);
  // dark oil: low roughness + slight green tint gives a wet green sheen
  // under the warm environment reflection
  const mat = new THREE.MeshStandardMaterial({
    color: 0x162018,
    roughness: 0.25,
    metalness: 0.28,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  mat.userData.envIntensity = 0.9; // wet sheen on the stains

  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  const rng = mulberry32(7333);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const spots = [];
  // 11 around the oil tank
  for (let i = 0; i < 11; i++) {
    const a = rng() * TAU, r = 2.6 + rng() * 6.0;
    spots.push({ x: CFG.tank.pos.x + Math.cos(a) * r, z: CFG.tank.pos.z + Math.sin(a) * r, s: 0.34 + rng() * 0.95 });
  }
  // 14 around the bunker front, pipes and mortar
  for (let i = 11; i < COUNT; i++) {
    let x = 0, z = 0;
    for (let tries = 0; tries < 10; tries++) {
      x = -11.5 + rng() * 16.5;      // beside tank / in front of hangar
      z = -4.5 + rng() * 13.0;
      if (!(Math.abs(x) < 7.4 && Math.abs(z) < 5.5)) break; // not inside the slab
    }
    spots.push({ x, z, s: 0.3 + rng() * 0.8 });
  }
  for (let i = 0; i < COUNT; i++) {
    const sp = spots[i];
    e.set(0, rng() * TAU, 0);
    q.setFromEuler(e);
    p.set(sp.x, groundHeight(sp.x, sp.z) + 0.014 + i * 0.0002, sp.z);
    s.set(sp.s, 1, sp.s * (0.7 + rng() * 0.5));
    m4.compose(p, q, s);
    mesh.setMatrixAt(i, m4);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.renderOrder = 0;
  mesh.name = 'oilStains';
  scene.add(mesh);
}

function buildTireTracks(scene) {
  // curved centerline from the spawn point to the bunker front
  const pts = [
    [0.2, 15.9], [-0.5, 14.3], [-1.2, 12.6], [-1.0, 10.9],
    [-0.1, 9.6], [0.9, 8.4], [1.4, 7.0],
  ].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(pts);
  const N = 40;
  const GAUGE = 0.74;      // half distance between the two tyre strips
  const HALF = 0.17;       // half width of each strip
  const positions = [];
  const indices = [];
  const P = new THREE.Vector3(), T = new THREE.Vector3();
  const perp = new THREE.Vector3();
  for (let side = -1; side <= 1; side += 2) {
    const base = positions.length / 3;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      curve.getPointAt(t, P);
      curve.getTangentAt(t, T);
      perp.set(-T.z, 0, T.x).normalize();
      for (let edge = -1; edge <= 1; edge += 2) {
        const off = side * GAUGE + edge * HALF;
        const x = P.x + perp.x * off, z = P.z + perp.z * off;
        positions.push(x, groundHeight(x, z) + 0.022, z);
      }
    }
    for (let i = 0; i < N; i++) {
      const a = base + i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();

  const mat = new THREE.MeshBasicMaterial({
    color: 0x4a2e1a,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'tireTracks';
  mesh.renderOrder = 0;
  scene.add(mesh);
}

function buildGroundDetail(scene) {
  // shared rock material for pebbles: concrete texture, warm tint
  const concrete = concreteTexture();
  concrete.map.repeat.set(1, 1);
  concrete.bumpMap.repeat.set(1, 1);
  concrete.roughnessMap.repeat.set(1, 1);
  const pebbleMat = new THREE.MeshStandardMaterial({
    map: concrete.map,
    bumpMap: concrete.bumpMap,
    bumpScale: 0.6,
    roughnessMap: concrete.roughnessMap,
    roughness: 0.95,
    metalness: 0,
    flatShading: true,
    color: 0xc09a78,
  });
  pebbleMat.userData.envIntensity = VISUAL.envIntensityMatte;

  buildGrassTufts(scene);
  buildPebbles(scene, pebbleMat);
  buildOilStains(scene);
  buildTireTracks(scene);
}

// static soft AO discs under the bunker, tank, turret pads and mortar
function buildStructureAO(scene) {
  const items = [
    { x: 0, z: 0, sx: 30, sz: 15.2 },                 // hangar footprint (capsule along X)
    { x: CFG.tank.pos.x, z: CFG.tank.pos.z, sx: 8.8, sz: 8.8 },
    { x: CFG.mortarPos.x, z: CFG.mortarPos.z, sx: 3.6, sz: 3.6 },
  ];
  const padR = VISUAL.turretPadRadius;
  for (const a of VISUAL.turretAngles) {
    items.push({ x: Math.cos(a) * padR, z: Math.sin(a) * padR, sx: 2.1, sz: 2.1 });
  }
  scene.add(buildAODiscs(items, 'structureAO'));
}

// ---------------------------------------------------------------------
// Mountains: jagged ridge peaks + strata-banded mesas (vertex colours)
// ---------------------------------------------------------------------
function buildPeakGeometry(rng, w, h, segs) {
  const positions = [];
  const colors = [];
  const indices = [];
  const cBase = new THREE.Color(0x58303f);
  const cMid = new THREE.Color(0xb56a50);
  const cRim = new THREE.Color(0xf0b48c);
  const tmp = new THREE.Color();
  const ringT = [0, 0.42, 0.78];
  const ringR = [1.0, 0.54, 0.24];

  for (let j = 0; j < 3; j++) {
    const t = ringT[j];
    for (let k = 0; k < segs; k++) {
      // per-ring angular jitter twists the ridges like real spurs
      const ang = ((k + (rng() - 0.5) * 0.55) / segs) * TAU;
      // ridge spurs: some radial sectors bulge out, others cut in
      const spur = 0.72 + rng() * 0.56;
      const r = w * ringR[j] * spur;
      const y = j === 0 ? 0 : h * (t + (rng() - 0.5) * 0.11);
      positions.push(Math.cos(ang) * r, y, Math.sin(ang) * r);

      const hf = j === 0 ? 0 : t + (rng() - 0.5) * 0.08;
      tmp.copy(cBase).lerp(cMid, smoothstep(0.08, 0.52, hf)).lerp(cRim, smoothstep(0.58, 0.95, hf));
      const v = 0.88 + rng() * 0.24;
      colors.push(tmp.r * v, tmp.g * v, tmp.b * v);
    }
  }
  // apex: pale rim rock, slightly off-centre
  positions.push((rng() - 0.5) * w * 0.22, h, (rng() - 0.5) * w * 0.22);
  tmp.copy(cMid).lerp(cRim, 0.92);
  colors.push(tmp.r * 1.06, tmp.g * 1.06, tmp.b * 1.06);
  const apex = 3 * segs;

  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < segs; k++) {
      const a = j * segs + k, b = j * segs + ((k + 1) % segs);
      const c = (j + 1) * segs + k, d = (j + 1) * segs + ((k + 1) % segs);
      if ((j * segs + k) & 1) indices.push(a, b, d, a, d, c);
      else indices.push(a, b, c, b, d, c);
    }
  }
  for (let k = 0; k < segs; k++) {
    indices.push(2 * segs + k, 2 * segs + ((k + 1) % segs), apex);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildMesaGeometry(rng, radTop, radBot, h, segs) {
  const geo0 = new THREE.CylinderGeometry(radTop, radBot, h, segs, 4, false);
  const p = geo0.attributes.position;
  const phase = rng() * TAU;
  // eroded ledges + slight angular wobble (function of angle so seams match)
  const ledge = [1.05, 0.95, 1.03, 0.95, 0.99];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 1e-4) continue;
    const t = (y + h * 0.5) / h;
    const ring = Math.min(4, Math.max(0, Math.round(t * 4)));
    const ang = Math.atan2(z, x);
    const wob = 0.93 + 0.09 * Math.sin(ang * 3 + t * 4 + phase) + 0.05 * Math.sin(ang * 5 - phase);
    const f = ledge[ring] * wob;
    p.setX(i, x * f);
    p.setZ(i, z * f);
  }
  geo0.computeVertexNormals();

  const geo = geo0.toNonIndexed();
  geo0.dispose();
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  // horizontal strata: dark base -> rust -> warm ochre -> maroon -> pale cap
  const bands = [0x52293c, 0x7e3f4a, 0xb96e52, 0x8a4448, 0xd08e64, 0xc27a58, 0xe0a273].map(hx => new THREE.Color(hx));
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const t = (y + h * 0.5) / h;
    // thin banding on the sides, capped pale on the flat top
    const bi = Math.min(bands.length - 1, Math.max(0, Math.floor(t * bands.length + 0.15 * Math.sin(x * 0.21 + z * 0.17))));
    tmp.copy(bands[bi]);
    const v = 0.9 + 0.14 * Math.abs(Math.sin(x * 0.37 + y * 0.41 + z * 0.29));
    col[i * 3] = tmp.r * v;
    col[i * 3 + 1] = tmp.g * v;
    col[i * 3 + 2] = tmp.b * v;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeBoundingSphere();
  return geo;
}

function buildMountains(scene) {
  const wrng = mulberry32(4242);
  const group = new THREE.Group();
  group.name = 'mountains';

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  mat.userData.envIntensity = VISUAL.envIntensityMatte;

  // jagged ridge peaks in a broken ring
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * TAU + (wrng() - 0.5) * 0.16;
    const r = 265 + wrng() * 120;
    const h = 48 + wrng() * 85;
    const w = 38 + wrng() * 52;
    const segs = 9 + ((wrng() * 5) | 0);     // 9..13 radial segments
    const geo = buildPeakGeometry(wrng, w, h, segs);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(Math.cos(a) * r, 2.0, Math.sin(a) * r);
    m.rotation.y = wrng() * TAU;
    group.add(m);
  }

  // flat-topped mesas with strata bands between the peaks
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.35 + (wrng() - 0.5) * 0.3;
    const r = 250 + wrng() * 80;
    const h = 26 + wrng() * 34;
    const radTop = 16 + wrng() * 18;
    const radBot = radTop * (1.5 + wrng() * 0.5);
    const segs = 7 + ((wrng() * 3) | 0);
    const geo = buildMesaGeometry(wrng, radTop, radBot, h, segs);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(Math.cos(a) * r, h * 0.5 + 3.0, Math.sin(a) * r);
    m.rotation.y = wrng() * TAU;
    group.add(m);
  }

  scene.add(group);
}

export function buildTerrain(scene) {
  buildDunes(scene);
  buildGroundDetail(scene);
  buildStructureAO(scene);
  buildMountains(scene);
}
