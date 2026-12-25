// =====================================================================
// Scenery: instanced saguaro cacti (rib texture + per-instance colour),
// instanced boulders (rock texture + vertex-colour crevices with AO
// discs), and two layers of drifting dust motes that recycle around the
// camera. Pebbles / grass / oil stains live in terrain.js.
// =====================================================================
import * as THREE from 'three';
import { groundHeight, buildAODiscs } from './terrain.js';
import { mulberry32, TAU } from '../utils/math.js';
import { CFG, VISUAL } from '../config.js';
import { concreteTexture, cactusTexture, softDiscTexture } from '../utils/textures.js';

function buildInstanced(geo, mat, list, name, castShadow) {
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  for (let i = 0; i < list.length; i++) {
    mesh.setMatrixAt(i, list[i].matrix);
    if (list[i].color) mesh.setColorAt(i, list[i].color);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.name = name;
  return mesh;
}

// ---------------------------------------------------------------------
// Cacti (Part 6): three InstancedMeshes — trunks, arms (stub + forearm
// share the unit cylinder) and caps (cap + tip share the unit sphere),
// each with per-instance matrix + colour. Placement math is unchanged.
// ---------------------------------------------------------------------
function buildCacti(scene, wrng) {
  const group = new THREE.Group();
  group.name = 'cacti';

  const trunkGeo = new THREE.CylinderGeometry(1, 1.06, 1, 8, 1, false);
  const armGeo = new THREE.CylinderGeometry(1, 1, 1, 7, 1, false);
  const capGeo = new THREE.SphereGeometry(1, 8, 6);
  const tex = cactusTexture();
  const mat = new THREE.MeshStandardMaterial({
    map: tex.map,
    bumpMap: tex.bumpMap,
    bumpScale: 0.55,
    roughness: 0.85,
    metalness: 0,
    color: 0xffffff,
  });
  mat.userData.envIntensity = VISUAL.envIntensityMatte;

  const trunks = [], arms = [], caps = [];
  const mRoot = new THREE.Matrix4();
  const mPart = new THREE.Matrix4();
  const mWorld = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const crng = mulberry32(907); // colour-only rng so placement math stays unchanged

  for (let i = 0; i < 52; i++) {
    // outside the play field (r > 33) and inside the map area
    const a = wrng() * TAU;
    const r = 34 + wrng() * 48;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const y = groundHeight(x, z);
    const rotY = wrng() * TAU;
    e.set(0, rotY, 0);
    q.setFromEuler(e);
    mRoot.compose(p.set(x, y - 0.08, z), q, s.set(1, 1, 1));

    // slight per-instance colour variation (olive / deep green drift)
    const v = 0.8 + crng() * 0.34;
    const col = new THREE.Color(
      v * (0.92 + crng() * 0.14),
      v * (0.96 + crng() * 0.1),
      v * (0.86 + crng() * 0.16)
    );

    const h = 2.5 + wrng() * 2.2;          // 2.5 .. 4.7 m tall
    const tr = 0.24 + wrng() * 0.12;

    // trunk
    q.identity();
    mPart.compose(p.set(0, h / 2, 0), q, s.set(tr, h, tr));
    trunks.push({ matrix: mWorld.multiplyMatrices(mRoot, mPart).clone(), color: col });

    // cap
    mPart.compose(p.set(0, h, 0), q, s.set(tr, tr * 0.7, tr));
    caps.push({ matrix: mWorld.multiplyMatrices(mRoot, mPart).clone(), color: col });

    // one or two arms: a short side stub plus an upward forearm
    const armCount = 1 + (wrng() < 0.55 ? 1 : 0);
    for (let k = 0; k < armCount; k++) {
      const side = k === 0 ? (wrng() < 0.5 ? -1 : 1) : (wrng() < 0.5 ? -1 : 1);
      const ay = h * (0.38 + wrng() * 0.22);
      const ar = tr * (0.62 + wrng() * 0.16);
      const out = 0.5 + wrng() * 0.35;
      const up = 0.7 + wrng() * 0.8;

      // stub (horizontal cylinder) -> arm instancing
      e.set(0, 0, side * Math.PI / 2);
      q.setFromEuler(e);
      mPart.compose(p.set(side * (tr + out * 0.5 - 0.06), ay, 0), q, s.set(ar, out, ar));
      arms.push({ matrix: mWorld.multiplyMatrices(mRoot, mPart).clone(), color: col });

      // forearm (vertical) -> arm instancing
      q.identity();
      mPart.compose(p.set(side * (tr + out - 0.08), ay + up * 0.5 - 0.02, 0), q, s.set(ar, up, ar));
      arms.push({ matrix: mWorld.multiplyMatrices(mRoot, mPart).clone(), color: col });

      // tip -> cap instancing
      mPart.compose(p.set(side * (tr + out - 0.08), ay + up - 0.02, 0), q, s.set(ar, ar * 0.7, ar));
      caps.push({ matrix: mWorld.multiplyMatrices(mRoot, mPart).clone(), color: col });
    }
  }

  group.add(buildInstanced(trunkGeo, mat, trunks, 'cactusTrunks', true));
  group.add(buildInstanced(armGeo, mat, arms, 'cactusArms', true));
  group.add(buildInstanced(capGeo, mat, caps, 'cactusCaps', false));
  scene.add(group);
  return group;
}

// ---------------------------------------------------------------------
// Rocks (boulders): concrete rock texture + darker crevices via vertex
// colours, converted to one InstancedMesh. Static AO discs under big ones.
// ---------------------------------------------------------------------
function hash3(x, y, z) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
}

function makeCreviceRockGeometry() {
  const geo = new THREE.DodecahedronGeometry(1, 0);
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    // quantise so duplicated corner vertices deform identically (no cracks)
    const h = hash3(Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000, Math.round(z * 1000) / 1000);
    const crevice = h < 0.34;
    const f = crevice ? 0.8 : 0.97 + (h - 0.34) * 0.12;
    p.setXYZ(i, x * f, y * f, z * f);
    // dark crevices, slightly brighter on the upper faces
    const v = (crevice ? 0.46 : 0.86) + (y > 0.25 ? 0.1 : 0);
    col[i * 3] = v;
    col[i * 3 + 1] = v;
    col[i * 3 + 2] = v;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildRocks(scene, wrng) {
  const group = new THREE.Group();
  group.name = 'rocks';

  const rockTex = concreteTexture();
  rockTex.map.repeat.set(1, 1);
  rockTex.bumpMap.repeat.set(1, 1);
  rockTex.roughnessMap.repeat.set(1, 1);
  const rockMat = new THREE.MeshStandardMaterial({
    map: rockTex.map,
    bumpMap: rockTex.bumpMap,
    bumpScale: 0.9,
    roughnessMap: rockTex.roughnessMap,
    roughness: 0.95,
    metalness: 0,
    flatShading: true,
    vertexColors: true,
    color: 0xba9272,
  });
  rockMat.userData.envIntensity = VISUAL.envIntensityMatte;

  const geo = makeCreviceRockGeometry();
  const list = [];
  const aoItems = [];

  const crng = mulberry32(911); // colour-only rng so placement stays unchanged
  // boulders outside the play field
  for (let i = 0; i < 32; i++) {
    const a = wrng() * TAU;
    const r = 31 + wrng() * 52;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const s = 0.45 + wrng() * 1.4;
    const sx = s * (0.8 + wrng() * 0.5), sy = s * (0.55 + wrng() * 0.5), sz = s * (0.8 + wrng() * 0.5);
    const e = new THREE.Euler(wrng() * 0.6, wrng() * TAU, wrng() * 0.6);
    const q = new THREE.Quaternion().setFromEuler(e);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, groundHeight(x, z) + s * 0.28, z),
      q,
      new THREE.Vector3(sx, sy, sz)
    );
    const v = 0.82 + crng() * 0.3;
    list.push({
      matrix: m,
      color: new THREE.Color(v, v * 0.96, v * 0.92),
    });
    // soft AO disc under the bigger boulders
    if (s > 0.78) aoItems.push({ x, z, sx: s * 2.7, sz: s * 2.7 });
  }

  // Part 6: merge the terrain pebbles into this single instanced draw.
  // Same placement math / rng seed (7207) as terrain.buildPebbles so the
  // scattered pebbles stay in the same places; the old mesh is removed.
  const oldPebbles = scene.getObjectByName('pebbles');
  if (oldPebbles) {
    if (oldPebbles.parent) oldPebbles.parent.remove(oldPebbles);
    oldPebbles.geometry.dispose();
    oldPebbles.material.dispose();
  }
  const pen = (x, z) => {
    if (Math.abs(x) < 9.8 && Math.abs(z) < 7.4) return false;
    const tx = x - CFG.tank.pos.x, tz = z - CFG.tank.pos.z;
    if (tx * tx + tz * tz < 5.2 * 5.2) return false;
    const mx = x - CFG.mortarPos.x, mz = z - CFG.mortarPos.z;
    if (mx * mx + mz * mz < 2.0 * 2.0) return false;
    return true;
  };
  const prng = mulberry32(7207);
  let pn = 0, pguard = 0;
  while (pn < VISUAL.pebbleCount && pguard++ < VISUAL.pebbleCount * 10) {
    const a = prng() * TAU;
    const r = 9.5 + 74 * Math.pow(prng(), 0.7);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!pen(x, z)) continue;
    const sz = 0.07 + Math.pow(prng(), 1.6) * 0.17;
    const e = new THREE.Euler(prng() * 0.6, prng() * TAU, prng() * 0.6);
    const q = new THREE.Quaternion().setFromEuler(e);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, groundHeight(x, z) + sz * 0.22, z),
      q,
      new THREE.Vector3(sz * (0.8 + prng() * 0.4), sz * (0.5 + prng() * 0.3), sz * (0.8 + prng() * 0.4))
    );
    const v = 0.82 + prng() * 0.3;
    list.push({ matrix: m, color: new THREE.Color(v, v * 0.97, v * 0.93) });
    pn++;
  }

  group.add(buildInstanced(geo, rockMat, list, 'rocksAndPebbles', true));
  if (aoItems.length) {
    const ao = buildAODiscs(aoItems, 'rockAO');
    group.add(ao);
  }
  scene.add(group);
}

// ---------------------------------------------------------------------
// Dust: two additive point layers with a soft round sprite (no squares).
// Layer 1: 700 fine motes. Layer 2: 120 larger, slower sun-catching motes.
// ---------------------------------------------------------------------
function makeMoteLayer(scene, { count, box, yMin, yMax, size, opacity, color, speedMin, speedMax, bob, name }) {
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() * 2 - 1) * box;
    positions[i * 3 + 1] = yMin + Math.random() * (yMax - yMin);
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * box;
    phases[i] = Math.random() * TAU;
    speeds[i] = speedMin + Math.random() * (speedMax - speedMin);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color,
    map: softDiscTexture(),
    size,
    sizeAttenuation: true,
    transparent: true,
    opacity,
    alphaTest: 0.01,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.name = name;
  scene.add(points);
  return { points, geo, positions, phases, speeds, count, activeCount: count, box };
}

function buildDust(scene) {
  const fine = makeMoteLayer(scene, {
    count: VISUAL.dust.count, box: VISUAL.dust.box, yMin: 0.2, yMax: 11,
    size: VISUAL.dust.size, opacity: VISUAL.dust.opacity, color: 0xffd7a8,
    speedMin: 0.5, speedMax: 1.5, bob: 0.8, name: 'dust',
  });
  const motes = makeMoteLayer(scene, {
    count: VISUAL.motes.count, box: VISUAL.motes.box, yMin: 0.6, yMax: 14,
    size: VISUAL.motes.size, opacity: VISUAL.motes.opacity, color: 0xffe2b8,
    speedMin: 0.16, speedMax: 0.42, bob: 0.35, name: 'sunMotes',
  });
  const layers = [fine, motes];
  let t = 0;

  function step(L, dt, cx, cz) {
    const { positions, phases, speeds, box } = L;
    const count = L.activeCount;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      // slow warm wind towards +X and slightly +Z, with a gentle bob
      positions[ix] += (0.5 + speeds[i] * 0.7) * dt;
      positions[ix + 1] += Math.sin(phases[i] + t * 0.8) * 0.16 * dt;
      positions[ix + 2] += 0.22 * speeds[i] * dt;

      // keep every mote inside a box around the camera
      const dx = positions[ix] - cx;
      if (dx < -box) positions[ix] += box * 2;
      else if (dx > box) positions[ix] -= box * 2;
      const dz = positions[ix + 2] - cz;
      if (dz < -box) positions[ix + 2] += box * 2;
      else if (dz > box) positions[ix + 2] -= box * 2;
    }
    L.geo.attributes.position.needsUpdate = true;
  }

  const dust = {
    points: fine.points,
    motes: motes.points,
    update(dt, cx, cz) {
      t += dt;
      for (const L of layers) step(L, dt, cx, cz);
    },
    // Part 6 adaptive quality: fraction 0.1..1 sets how many motes draw.
    setDensity(fraction) {
      const f = fraction < 0.1 ? 0.1 : (fraction > 1 ? 1 : fraction);
      for (const L of layers) {
        const n = Math.max(1, Math.floor(L.count * f));
        L.activeCount = n;
        L.geo.setDrawRange(0, n);
      }
    },
  };
  return dust;
}

export function buildScenery(scene) {
  const wrng = mulberry32(1337);
  buildCacti(scene, wrng);
  buildRocks(scene, wrng);
  const dust = buildDust(scene);
  return { dust };
}
