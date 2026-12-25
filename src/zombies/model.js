// =====================================================================
// Procedural zombie model (Part 2). Shared geometries per part, shared
// bone / eye / socket-hair materials and per-zombie skin + fabric tints.
// Rig: root -> body -> { torso, shirt, ribs, pelvis, head(skull, eyes,
// jaw(teeth)), armL/R(upper, sleeve, elbow(forearm, fingers)),
// legL/R(thigh, knee(shin, foot)), pad }.
// 22 meshes per zombie (normal, fast and tank). Root sits at the feet;
// local +Z is the facing direction.
// =====================================================================
import * as THREE from 'three';
import { ZOMBIE_TYPES, Z_HAIR_VARIANTS } from './types.js';
import { clothTexture, skinTexture, rustedMetalTexture } from '../utils/textures.js';

// ---------- geometry helpers ----------
const _m4 = new THREE.Matrix4();
const WHITE = [1, 1, 1];
// linear RGB multiplied into the tinted skin: reads near-black on green skin
const DARK = [0.1, 0.075, 0.06];

function xform(g, x, y, z, rx, ry, rz) {
  if (rx || ry || rz) {
    _m4.makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
    g.applyMatrix4(_m4);
  }
  if (x || y || z) g.translate(x, y, z);
  return g;
}

function box(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  return xform(new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz);
}

// Box whose top / bottom faces have their own width + depth (tapered limb
// or torso section). Centre at (x, y, z), height h.
function taper(wBot, dBot, wTop, dTop, h, x = 0, y = 0, z = 0, topShiftZ = 0, botShiftZ = 0) {
  const g = new THREE.BoxGeometry(wBot, h, dBot);
  const p = g.attributes.position;
  const kx = wTop / wBot, kz = dTop / dBot;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) {
      p.setX(i, p.getX(i) * kx);
      p.setZ(i, p.getZ(i) * kz + topShiftZ);
    } else if (botShiftZ) {
      p.setZ(i, p.getZ(i) + botShiftZ);
    }
  }
  if (x || y || z) g.translate(x, y, z);
  g.computeVertexNormals();
  return g;
}

// Hanging limb section: pivot at y = 0, extends down by h.
function limb(topW, topD, botW, botD, h, z = 0) {
  return taper(botW, botD, topW, topD, h, 0, -h / 2, z);
}

// Curled finger hanging from the knuckle pivot at y = 0.
function finger(w, h, d, x, curl) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, -h / 2, 0);
  _m4.makeRotationX(-curl);
  g.applyMatrix4(_m4);
  g.translate(x, 0, 0);
  return g;
}

// Merge parts (position + normal, optionally one colour per part and
// one material group per part index) into one non-indexed geometry.
// Parts are geometries or { g, c, m } (c = vertex colour, m = material).
function merge(list, useColor = false, grouped = false) {
  const parts = [];
  let total = 0;
  for (const item of list) {
    let g = item.isBufferGeometry ? item : item.g;
    const c = item.isBufferGeometry ? null : item.c;
    const m = item.isBufferGeometry ? 0 : (item.m || 0);
    if (g.index) {
      const ng = g.toNonIndexed();
      g.dispose();
      g = ng;
    }
    parts.push(g, c, m);
    total += g.attributes.position.count;
  }
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  const col = useColor ? new Float32Array(total * 3) : null;
  const out = new THREE.BufferGeometry();
  let o = 0, runStart = 0, runMat = -1;
  for (let i = 0; i < parts.length; i += 3) {
    const g = parts[i], c = parts[i + 1] || WHITE, m = parts[i + 2];
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (useColor) {
      for (let k = 0; k < n; k++) {
        col[(o + k) * 3] = c[0];
        col[(o + k) * 3 + 1] = c[1];
        col[(o + k) * 3 + 2] = c[2];
      }
    }
    if (grouped) {
      if (runMat === -1) { runMat = m; runStart = o; }
      else if (m !== runMat) { out.addGroup(runStart, o - runStart, runMat); runMat = m; runStart = o; }
    }
    o += n;
    g.dispose();
  }
  if (grouped) out.addGroup(runStart, total - runStart, runMat);
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  if (useColor) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}

// ---------- skull variants (skull + sockets + one of 3 hair patches) ----------
function makeSkull(hair) {
  const parts = [
    { g: taper(0.24, 0.235, 0.2, 0.205, 0.28, 0, 0.16, 0), c: WHITE }, // tapered cranium
    { g: box(0.25, 0.045, 0.07, 0, 0.245, 0.112), c: WHITE },           // brow ridge
    { g: box(0.042, 0.075, 0.05, 0, 0.15, 0.128, 0.28), c: WHITE },     // nose
    { g: box(0.025, 0.07, 0.05, -0.125, 0.18, 0), c: WHITE },           // ear L
    { g: box(0.025, 0.07, 0.05, 0.125, 0.18, 0), c: WHITE },            // ear R
    { g: box(0.078, 0.055, 0.03, -0.06, 0.195, 0.122), c: DARK },       // socket L
    { g: box(0.078, 0.055, 0.03, 0.06, 0.195, 0.122), c: DARK },        // socket R
  ];
  if (hair === 0) {
    parts.push(
      { g: box(0.2, 0.04, 0.21, 0, 0.31, -0.01), c: DARK },
      { g: box(0.2, 0.14, 0.035, 0, 0.19, -0.112), c: DARK },
      { g: box(0.03, 0.09, 0.14, -0.115, 0.24, -0.01), c: DARK },
      { g: box(0.03, 0.09, 0.14, 0.115, 0.24, -0.01), c: DARK },
    );
  } else if (hair === 1) {
    parts.push(
      { g: box(0.21, 0.035, 0.07, 0, 0.3, 0.075), c: DARK },
      { g: box(0.13, 0.03, 0.15, 0, 0.305, -0.05), c: DARK },
      { g: box(0.032, 0.12, 0.15, -0.122, 0.22, -0.015), c: DARK },
      { g: box(0.032, 0.12, 0.15, 0.122, 0.22, -0.015), c: DARK },
    );
  } else {
    parts.push(
      { g: box(0.05, 0.075, 0.22, 0, 0.33, -0.01), c: DARK },
      { g: box(0.045, 0.05, 0.08, -0.095, 0.305, -0.05), c: DARK },
      { g: box(0.045, 0.05, 0.08, 0.095, 0.305, -0.05), c: DARK },
      { g: box(0.16, 0.1, 0.03, 0, 0.21, -0.112), c: DARK },
    );
  }
  return merge(parts, true);
}

// ---------- shared geometries (built once) ----------
const GEO = {
  torso: {
    normal: merge([
      taper(0.34, 0.22, 0.48, 0.27, 0.46, 0, 1.13, 0),           // waist -> chest
      taper(0.48, 0.27, 0.2, 0.17, 0.14, 0, 1.43, 0, -0.01, 0),  // trapezius slope
      box(0.14, 0.14, 0.14, 0, 1.53, 0),                         // neck
    ], true),
    fast: merge([
      taper(0.3, 0.2, 0.4, 0.23, 0.48, 0, 1.12, 0),
      taper(0.4, 0.23, 0.17, 0.15, 0.12, 0, 1.42, 0, -0.015, 0),
      box(0.12, 0.12, 0.12, 0, 1.51, 0),
    ], true),
    // tank: heavy torso + belly + neck, plus the scrap shoulder plate merged
    // as a second material group (keeps the model at 22 meshes)
    tank: merge([
      { g: taper(0.42, 0.3, 0.66, 0.36, 0.44, 0, 1.17, 0), c: WHITE },            // broad chest
      { g: box(0.44, 0.24, 0.3, 0, 1.02, 0.065), c: WHITE },                      // belly
      { g: taper(0.66, 0.36, 0.3, 0.25, 0.16, 0, 1.47, 0, -0.01, 0), c: WHITE },  // traps
      { g: box(0.24, 0.16, 0.24, 0, 1.57, 0), c: WHITE },                         // thick neck
      { g: box(0.26, 0.08, 0.34, 0.39, 1.5, 0.01, 0, 0, -0.35), c: WHITE, m: 1 }, // scrap plate
      { g: box(0.21, 0.065, 0.28, 0.45, 1.43, 0.01, 0, 0, -0.5), c: WHITE, m: 1 },
      { g: box(0.055, 0.04, 0.035, 0.37, 1.55, 0.14), c: WHITE, m: 1 },
      { g: box(0.055, 0.04, 0.035, 0.37, 1.55, -0.12), c: WHITE, m: 1 },
      { g: box(0.05, 0.035, 0.035, 0.48, 1.53, 0.13), c: WHITE, m: 1 },
    ], true, true),
  },
  shirt: {
    normal: merge([
      taper(0.38, 0.25, 0.5, 0.3, 0.36, 0, 1.2, 0),
      box(0.12, 0.2, 0.025, -0.11, 0.93, 0.13),
      box(0.1, 0.13, 0.025, 0.1, 0.97, 0.125),
      box(0.08, 0.1, 0.025, 0, 0.98, 0.13),
      box(0.16, 0.24, 0.025, 0.05, 0.91, -0.13),
      box(0.025, 0.19, 0.14, 0.245, 0.97, 0),
      box(0.025, 0.14, 0.1, -0.245, 1, 0.02),
      box(0.06, 0.03, 0.02, 0.17, 1.31, 0.135),
    ]),
    fast: merge([
      taper(0.3, 0.21, 0.42, 0.26, 0.32, 0, 1.21, 0),
      box(0.11, 0.15, 0.025, -0.09, 0.99, 0.105),
      box(0.09, 0.1, 0.025, 0.09, 1.02, 0.1),
      box(0.12, 0.17, 0.025, 0.04, 0.98, -0.105),
      box(0.025, 0.16, 0.12, 0.205, 1.02, 0),
      box(0.05, 0.028, 0.02, -0.12, 1.3, 0.12),
    ]),
    tank: merge([
      taper(0.5, 0.33, 0.68, 0.39, 0.32, 0, 1.3, 0),             // vest over the chest
      box(0.15, 0.22, 0.03, -0.16, 1.07, 0.175),
      box(0.12, 0.16, 0.03, 0.14, 1.1, 0.18),
      box(0.2, 0.2, 0.03, 0.02, 1.06, -0.18),
      box(0.03, 0.2, 0.2, 0.335, 1.12, 0),
      box(0.03, 0.16, 0.16, -0.335, 1.14, 0.02),
      box(0.08, 0.035, 0.025, 0.22, 1.42, 0.175),
    ]),
  },
  ribs: merge([
    box(0.26, 0.032, 0.03, 0, 1.09, 0.145),
    box(0.24, 0.032, 0.03, 0, 1.15, 0.145),
    box(0.2, 0.03, 0.03, 0, 1.21, 0.145),
    box(0.035, 0.18, 0.03, 0, 1.15, 0.148),
  ]),
  pelvis: merge([taper(0.34, 0.22, 0.4, 0.25, 0.22, 0, 0.88, 0)]),
  // skull variants: 0 short, 1 fringe + sides, 2 mohawk
  skull: [makeSkull(0), makeSkull(1), makeSkull(2)],
  eyes: merge([
    box(0.045, 0.03, 0.024, -0.06, 0.195, 0.132),
    box(0.045, 0.03, 0.024, 0.06, 0.195, 0.132),
  ]),
  jaw: merge([
    box(0.2, 0.06, 0.16, 0, -0.025, 0.045),
    box(0.14, 0.05, 0.05, 0, -0.045, 0.1),
    box(0.05, 0.06, 0.12, -0.085, -0.01, 0.01),
    box(0.05, 0.06, 0.12, 0.085, -0.01, 0.01),
  ]),
  teeth: merge([0, 1, 2, 3, 4, 5].map(i => box(0.022, 0.024, 0.022, -0.075 + i * 0.03, 0.008, 0.108))),
  // arms (pivot at the shoulder)
  upperArm: merge([
    limb(0.14, 0.155, 0.115, 0.13, 0.32),
    box(0.155, 0.1, 0.17, 0, -0.03, 0),
  ]),
  sleeve: merge([
    box(0.185, 0.19, 0.2, 0, -0.095, 0),
    box(0.04, 0.11, 0.03, -0.065, -0.245, 0.08),
    box(0.035, 0.08, 0.03, 0.065, -0.23, -0.08),
  ]),
  sleeveTorn: merge([
    box(0.185, 0.11, 0.2, 0, -0.055, 0),
    box(0.045, 0.15, 0.03, -0.07, -0.18, 0.085),
    box(0.04, 0.12, 0.03, 0.06, -0.165, -0.085),
    box(0.035, 0.09, 0.03, 0.075, -0.15, 0.075),
  ]),
  // forearm + wrist + palm + thumb (pivot at the elbow); side +1 = left arm
  forearmL: merge([
    limb(0.115, 0.13, 0.09, 0.105, 0.27),
    box(0.085, 0.055, 0.095, 0, -0.29, 0.005),
    box(0.1, 0.095, 0.075, 0, -0.355, 0.008),
    box(0.03, 0.075, 0.035, 0.06, -0.34, 0.02, 0, 0, -0.5),
  ]),
  forearmR: merge([
    limb(0.115, 0.13, 0.09, 0.105, 0.27),
    box(0.085, 0.055, 0.095, 0, -0.29, 0.005),
    box(0.1, 0.095, 0.075, 0, -0.355, 0.008),
    box(0.03, 0.075, 0.035, -0.06, -0.34, 0.02, 0, 0, 0.5),
  ]),
  // 4 curled fingers (pivot at the knuckles)
  fingers: merge([
    finger(0.022, 0.08, 0.028, -0.038, 0.35),
    finger(0.023, 0.09, 0.028, -0.012, 0.45),
    finger(0.023, 0.085, 0.028, 0.013, 0.4),
    finger(0.02, 0.07, 0.026, 0.037, 0.3),
  ]),
  // legs
  thigh: merge([limb(0.17, 0.2, 0.14, 0.17, 0.44)]),
  shin: merge([
    limb(0.135, 0.155, 0.115, 0.13, 0.4),
    box(0.05, 0.085, 0.03, -0.045, -0.375, 0.068),
    box(0.04, 0.065, 0.03, 0.04, -0.385, -0.072),
    box(0.035, 0.075, 0.03, 0.06, -0.365, 0.055),
  ]),
  // foot + toe (pivot at the ankle)
  foot: merge([
    box(0.125, 0.07, 0.2, 0, -0.035, 0.045),
    box(0.115, 0.05, 0.07, 0, -0.045, 0.165),
  ]),
};

// ---------- shared materials + texture clones ----------
function tilingClone(tex, rx, ry) {
  const t = tex.clone();
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

const _clothTex = clothTexture();
const _skinTex = skinTexture();
const _rustTex = rustedMetalTexture();
const CLOTH_MAP = tilingClone(_clothTex.map, 2, 2);
const CLOTH_BUMP = tilingClone(_clothTex.bumpMap, 2, 2);
const SKIN_MAP = tilingClone(_skinTex.map, 2, 2);
const SKIN_BUMP = tilingClone(_skinTex.bumpMap, 2, 2);
const PAD_MAP = tilingClone(_rustTex.map, 1, 1);
const PAD_BUMP = tilingClone(_rustTex.bumpMap, 1, 1);

const MAT = {
  clothBase: new THREE.MeshStandardMaterial({
    map: CLOTH_MAP, bumpMap: CLOTH_BUMP, bumpScale: 0.015, roughness: 0.95, metalness: 0,
  }),
  pantsBase: new THREE.MeshStandardMaterial({
    map: CLOTH_MAP, bumpMap: CLOTH_BUMP, bumpScale: 0.015, roughness: 0.95, metalness: 0,
  }),
  bone: new THREE.MeshStandardMaterial({ color: 0xcfc6b0, roughness: 0.8 }),
  eye: new THREE.MeshBasicMaterial({ color: 0xffe14d, toneMapped: false }),
  pad: new THREE.MeshStandardMaterial({
    map: PAD_MAP, bumpMap: PAD_BUMP, bumpScale: 0.02,
    color: 0x9a8f7e, roughness: 0.55, metalness: 0.55,
  }),
};
MAT.pad.userData.envIntensity = 0.7;

// Cloth / pants / skin tint helpers (linear multiply, boosted to offset the
// brownish woven map so the chosen palette colour still reads).
const _col = new THREE.Color();
export function setFabricTint(mat, hex, boost = 2.2) {
  _col.setHex(hex);
  mat.color.setRGB(
    Math.min(1, _col.r * boost),
    Math.min(1, _col.g * boost),
    Math.min(1, _col.b * boost),
  );
}
export function setSkinTint(mat, hex, boost = 1.35) {
  _col.setHex(hex);
  mat.color.setRGB(
    Math.min(1, _col.r * boost),
    Math.min(1, _col.g * boost),
    Math.min(1, _col.b * boost),
  );
}

// ---------- per-type proportions + part swaps (visual only) ----------
const TYPE_POSE = {
  normal: {
    armPX: 0.29, arm: [1, 1, 1], head: [1, 1, 1], headY: 1.56, headZ: 0.02,
    sleeve: 'both', ribScale: [1, 1, 1], ribPos: [0, 0, 0.004],
  },
  fast: {
    armPX: 0.26, arm: [0.88, 1.18, 0.88], head: [0.95, 0.95, 0.95], headY: 1.53, headZ: 0.075,
    sleeve: 'torn', ribScale: [0.85, 0.9, 1], ribPos: [0, 0.02, -0.022],
  },
  tank: {
    armPX: 0.37, arm: [1.22, 1.02, 1.22], head: [1.08, 1.04, 1.08], headY: 1.62, headZ: 0.02,
    sleeve: 'left', ribScale: [1.32, 1.12, 1], ribPos: [0, 0.07, 0.038],
  },
};

export function setHairVariant(z, v) {
  z.hairVariant = ((v | 0) % Z_HAIR_VARIANTS + Z_HAIR_VARIANTS) % Z_HAIR_VARIANTS;
  z.skullMesh.geometry = GEO.skull[z.hairVariant];
}

export function applyTypeProportions(z) {
  const p = TYPE_POSE[z.type] || TYPE_POSE.normal;
  const key = TYPE_POSE[z.type] ? z.type : 'normal';

  z.torsoMesh.geometry = GEO.torso[key];
  z.shirtMesh.geometry = GEO.shirt[key];

  z.ribsMesh.scale.set(p.ribScale[0], p.ribScale[1], p.ribScale[2]);
  z.ribsMesh.position.set(p.ribPos[0], p.ribPos[1], p.ribPos[2]);

  z.head.scale.set(p.head[0], p.head[1], p.head[2]);
  z.head.position.set(0, p.headY, p.headZ);

  z.armL.position.set(-p.armPX, 1.42, 0);
  z.armR.position.set(p.armPX, 1.42, 0);
  z.armL.scale.set(p.arm[0], p.arm[1], p.arm[2]);
  z.armR.scale.set(p.arm[0], p.arm[1], p.arm[2]);

  // sleeves: normal full, fast torn, tank one sleeve + scrap pad on the other
  if (p.sleeve === 'torn') {
    z.sleeveL.geometry = GEO.sleeveTorn;
    z.sleeveR.geometry = GEO.sleeveTorn;
    z.sleeveL.visible = true;
    z.sleeveR.visible = true;
  } else if (p.sleeve === 'left') {
    z.sleeveL.geometry = GEO.sleeve;
    z.sleeveR.geometry = GEO.sleeve;
    z.sleeveL.visible = true;
    z.sleeveR.visible = false;
  } else {
    z.sleeveL.geometry = GEO.sleeve;
    z.sleeveR.geometry = GEO.sleeve;
    z.sleeveL.visible = true;
    z.sleeveR.visible = true;
  }
  setHairVariant(z, z.hairVariant || 0);
}

// Reset the rig to its spawn pose (also used before each spawn).
export function resetZombiePose(z) {
  z.body.position.set(0, 0, 0);
  z.body.rotation.set(0, 0, 0);
  z.head.rotation.set(0, 0, 0);
  z.jaw.rotation.set(0.08, 0, 0);
  z.armL.rotation.set(0, 0, 0);
  z.armR.rotation.set(0, 0, 0);
  z.elbowL.rotation.set(0, 0, 0);
  z.elbowR.rotation.set(0, 0, 0);
  z.handL.rotation.set(0, 0, 0);
  z.handR.rotation.set(0, 0, 0);
  z.legL.rotation.set(0, 0, 0);
  z.legR.rotation.set(0, 0, 0);
  z.kneeL.rotation.set(0, 0, 0);
  z.kneeR.rotation.set(0, 0, 0);
  z.footL.rotation.set(0, 0, 0);
  z.footR.rotation.set(0, 0, 0);
}

// ---------- per-zombie model ----------
export function createZombieModel(poolIndex) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // own skin material (colour variation + hit flash); vertex colours drive
  // the dark eye sockets and hair patches inside the shared skull geometry
  const skinMat = new THREE.MeshStandardMaterial({
    map: SKIN_MAP, bumpMap: SKIN_BUMP, bumpScale: 0.012,
    color: 0x6fae54, roughness: 0.82, metalness: 0,
    vertexColors: true,
    emissive: 0xff2a12, emissiveIntensity: 0,
  });
  // per-zombie cloth + pants clones so each one can be tinted
  const shirtMat = MAT.clothBase.clone();
  const pantsMat = MAT.pantsBase.clone();

  // body core (torso uses material 1 only in the tank geometry: scrap plate)
  const torsoMesh = new THREE.Mesh(GEO.torso.normal, [skinMat, MAT.pad]);
  const shirtMesh = new THREE.Mesh(GEO.shirt.normal, shirtMat);
  const ribsMesh = new THREE.Mesh(GEO.ribs, MAT.bone);
  const pelvis = new THREE.Mesh(GEO.pelvis, pantsMat);

  // legs: hip -> thigh -> knee -> shin, ankle/foot mesh
  const legL = new THREE.Group();
  legL.position.set(-0.115, 0.92, 0);
  const legR = new THREE.Group();
  legR.position.set(0.115, 0.92, 0);
  const thighL = new THREE.Mesh(GEO.thigh, pantsMat);
  const thighR = new THREE.Mesh(GEO.thigh, pantsMat);
  const kneeL = new THREE.Group();
  kneeL.position.set(0, -0.44, 0);
  const kneeR = new THREE.Group();
  kneeR.position.set(0, -0.44, 0);
  const shinL = new THREE.Mesh(GEO.shin, pantsMat);
  const shinR = new THREE.Mesh(GEO.shin, pantsMat);
  const footL = new THREE.Mesh(GEO.foot, pantsMat);
  footL.position.set(0, -0.405, 0.015);
  const footR = new THREE.Mesh(GEO.foot, pantsMat);
  footR.position.set(0, -0.405, 0.015);
  legL.add(thighL, kneeL);
  legR.add(thighR, kneeR);
  kneeL.add(shinL, footL);
  kneeR.add(shinR, footR);

  // arms: shoulder -> upper arm(+sleeve) -> elbow -> forearm(+palm) + fingers
  const armL = new THREE.Group();
  armL.position.set(-0.29, 1.42, 0);
  const armR = new THREE.Group();
  armR.position.set(0.29, 1.42, 0);
  const upperL = new THREE.Mesh(GEO.upperArm, skinMat);
  const upperR = new THREE.Mesh(GEO.upperArm, skinMat);
  const sleeveL = new THREE.Mesh(GEO.sleeve, shirtMat);
  const sleeveR = new THREE.Mesh(GEO.sleeve, shirtMat);
  const elbowL = new THREE.Group();
  elbowL.position.set(0, -0.32, 0);
  const elbowR = new THREE.Group();
  elbowR.position.set(0, -0.32, 0);
  const foreL = new THREE.Mesh(GEO.forearmL, skinMat);
  const foreR = new THREE.Mesh(GEO.forearmR, skinMat);
  const handL = new THREE.Mesh(GEO.fingers, skinMat);
  handL.position.set(0, -0.4, 0.008);
  const handR = new THREE.Mesh(GEO.fingers, skinMat);
  handR.position.set(0, -0.4, 0.008);
  armL.add(upperL, sleeveL, elbowL);
  armR.add(upperR, sleeveR, elbowR);
  elbowL.add(foreL, handL);
  elbowR.add(foreR, handR);

  // head: skull (+ sockets/hair), glowing eyes, jaw with teeth
  const head = new THREE.Group();
  head.position.set(0, 1.56, 0.02);
  const skullMesh = new THREE.Mesh(GEO.skull[0], skinMat);
  const eyes = new THREE.Mesh(GEO.eyes, MAT.eye);
  const jaw = new THREE.Group();
  jaw.position.set(0, 0.055, 0.02);
  const jawMesh = new THREE.Mesh(GEO.jaw, skinMat);
  const teeth = new THREE.Mesh(GEO.teeth, MAT.bone);
  jaw.add(jawMesh, teeth);
  head.add(skullMesh, eyes, jaw);

  body.add(torsoMesh, shirtMesh, ribsMesh, pelvis, legL, legR, armL, armR, head);

  // everything solid casts shadows; the glowing eyes do not
  const castMeshes = [
    torsoMesh, shirtMesh, ribsMesh, pelvis,
    thighL, thighR, shinL, shinR, footL, footR,
    upperL, upperR, sleeveL, sleeveR, foreL, foreR, handL, handR,
    skullMesh, jawMesh, teeth,
  ];
  for (let i = 0; i < castMeshes.length; i++) castMeshes[i].castShadow = true;

  // Part 6: per-mesh frustum culling is replaced by one root-level sphere
  // test per zombie (pool.cullZombie); disable the 22 per-mesh tests.
  root.traverse(o => { if (o.isMesh) o.frustumCulled = false; });

  root.visible = false;

  return {
    poolIndex, root, body, head, jaw, armL, armR, legL, legR,
    elbowL, elbowR, handL, handR, kneeL, kneeR, footL, footR,
    sleeveL, sleeveR,
    torsoMesh, shirtMesh, ribsMesh, skullMesh, teethMesh: teeth,
    skinMat, shirtMat, pantsMat, castMeshes,
    shadowOn: true,
    active: false, alive: false, dying: false,
    type: 'normal', def: ZOMBIE_TYPES.normal,
    hp: 0, maxHp: 0,
    speed: 1, dmgPlayer: 0, dmgBunker: 0, atkInterval: 1,
    pos: new THREE.Vector3(),
    yaw: 0,
    scale: 1, radius: 0.45, height: 1.8,
    // ---- Part 6 LOD / culling state ----
    lodFar: false, lodDetail: -1, cullRadius: 1.6, cullCY: 0.9,
    // ---- animation + variation state (set at spawn, no per-frame allocs) ----
    phase: 0, moveAmt: 0, seed: 0, headTilt: 0, lollT: 0, jawT: 0,
    hairVariant: 0, broken: 0, limp: 0, limpSide: 1,
    shoulderBase: -1.3, armOffL: 0, armOffR: 0, elbowBase: 0.4,
    hitSide: 0,
    state: 'walk',
    attackT: 0, atkCd: 0, struck: false,
    target: 'bunker', retargetT: 0,
    flash: 0, flinch: 0, staggerT: 0,
    deathT: 0, deathRoll: 0, deathLean: 1.45,
    deathArmL: 0, deathArmR: 0, deathLegL: 0, deathLegR: 0,
    deathElbowL: 0, deathElbowR: 0, deathKneeL: 0, deathKneeR: 0,
    deathSpreadL: 0, deathSpreadR: 0, deathFootL: 0, deathFootR: 0,
    moving: false,
  };
}
