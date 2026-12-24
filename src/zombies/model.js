// =====================================================================
// Procedural zombie model: shared geometries, shared cloth/pants/eye/bone
// materials, and one skin material per pooled zombie (colour variation +
// hit flash). 13 meshes per zombie. Root sits at the feet; local +Z is
// the facing direction.
// =====================================================================
import * as THREE from 'three';
import { ZOMBIE_TYPES } from './types.js';

function box(w, h, d, x, y, z) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return g;
}

// Hangs down from its pivot at y = 0.
function limb(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, -h / 2, 0);
  return g;
}

// Merges boxes into one geometry (position + normal only).
function merge(list) {
  const parts = list.map(g => (g.index ? g.toNonIndexed() : g));
  list.forEach(g => g.dispose());
  let total = 0;
  for (const g of parts) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  let o = 0;
  for (const g of parts) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  parts.forEach(g => g.dispose());
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}

// ---------- shared geometries (built once) ----------
const GEO = {
  // exposed torso
  torso: box(0.46, 0.6, 0.26, 0, 1.16, 0),
  // exposed ribcage detail on the chest front
  ribs: merge([
    box(0.3, 0.035, 0.035, 0, 1.2, 0.136),
    box(0.28, 0.035, 0.035, 0, 1.13, 0.136),
    box(0.24, 0.035, 0.035, 0, 1.06, 0.136),
    box(0.035, 0.2, 0.035, 0, 1.13, 0.14),
  ]),
  // torn shirt: box body + ragged hanging strips of different lengths
  shirt: merge([
    box(0.5, 0.4, 0.3, 0, 1.29, 0),
    box(0.12, 0.2, 0.025, -0.13, 0.99, 0.152),
    box(0.1, 0.12, 0.025, 0.12, 1.03, 0.152),
    box(0.08, 0.09, 0.025, 0.0, 1.04, 0.152),
    box(0.16, 0.26, 0.025, 0.05, 0.96, -0.152),
    box(0.025, 0.18, 0.14, 0.252, 1.0, 0.0),
    box(0.025, 0.13, 0.1, -0.252, 1.03, 0.02),
  ]),
  pelvis: box(0.4, 0.22, 0.26, 0, 0.85, 0),
  // leg: thigh + shin + foot + ragged torn cuff strips (pivot at the hip)
  leg: merge([
    limb(0.17, 0.52, 0.19),
    box(0.145, 0.28, 0.165, 0, -0.64, 0),
    box(0.15, 0.08, 0.26, 0, -0.82, 0.05),
    box(0.05, 0.11, 0.025, -0.05, -0.76, 0.09),
    box(0.04, 0.07, 0.025, 0.045, -0.78, 0.09),
    box(0.03, 0.1, 0.03, 0.08, -0.6, -0.075),
  ]),
  // arm: upper arm + forearm + blocky hand (pivot at the shoulder)
  arm: merge([
    limb(0.12, 0.3, 0.14),
    box(0.105, 0.28, 0.12, 0, -0.44, 0.01),
    box(0.13, 0.13, 0.15, 0, -0.65, 0.02),
  ]),
  // torn sleeve with two hanging strips
  sleeve: merge([
    limb(0.185, 0.2, 0.195),
    box(0.035, 0.12, 0.03, -0.07, -0.22, 0.075),
    box(0.035, 0.09, 0.03, 0.06, -0.2, -0.075),
  ]),
  // skull + heavy brow ridge + nose bridge
  head: merge([
    box(0.28, 0.3, 0.28, 0, 0, 0),
    box(0.3, 0.055, 0.1, 0, 0.085, 0.115),
    box(0.05, 0.06, 0.05, 0, -0.01, 0.155),
  ]),
  // lower jaw (hinge at the back top; positive rotation.x opens it)
  jaw: box(0.22, 0.08, 0.2, 0, -0.04, 0.08),
  // pair of sunken glowing eyes
  eyes: merge([
    box(0.06, 0.045, 0.03, -0.065, 0.03, 0.148),
    box(0.06, 0.045, 0.03, 0.065, 0.03, 0.148),
  ]),
};

// ---------- shared materials ----------
const MAT = {
  cloth: new THREE.MeshStandardMaterial({ color: 0x53475c, roughness: 0.95 }),
  pants: new THREE.MeshStandardMaterial({ color: 0x2f2b3a, roughness: 0.95 }),
  bone: new THREE.MeshStandardMaterial({ color: 0xcfc6b0, roughness: 0.8 }),
  eye: new THREE.MeshBasicMaterial({ color: 0xffe14d, toneMapped: false }),
};

// Per-type proportions (beyond scale/width from the type table).
const PART_SCALES = {
  normal: { arm: [1, 1, 1], head: [1, 1, 1] },
  fast: { arm: [0.92, 1.12, 0.92], head: [0.95, 0.95, 0.95] },
  tank: { arm: [1.2, 1.05, 1.2], head: [1.12, 1.02, 1.12] },
};

export function applyTypeProportions(z) {
  const s = PART_SCALES[z.type] || PART_SCALES.normal;
  z.armL.scale.set(s.arm[0], s.arm[1], s.arm[2]);
  z.armR.scale.set(s.arm[0], s.arm[1], s.arm[2]);
  z.head.scale.set(s.head[0], s.head[1], s.head[2]);
}

export function createZombieModel(poolIndex) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // own skin material so each zombie can vary in colour and flash on hit
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x6fae54, roughness: 0.82, metalness: 0,
    emissive: 0xff2a12, emissiveIntensity: 0,
  });

  const torso = new THREE.Mesh(GEO.torso, skinMat);
  const ribs = new THREE.Mesh(GEO.ribs, MAT.bone);
  const shirt = new THREE.Mesh(GEO.shirt, MAT.cloth);
  const pelvis = new THREE.Mesh(GEO.pelvis, MAT.pants);

  const legL = new THREE.Group();
  legL.position.set(-0.13, 0.86, 0);
  const legR = new THREE.Group();
  legR.position.set(0.13, 0.86, 0);
  legL.add(new THREE.Mesh(GEO.leg, MAT.pants));
  legR.add(new THREE.Mesh(GEO.leg, MAT.pants));

  const armL = new THREE.Group();
  armL.position.set(-0.33, 1.44, 0);
  const armR = new THREE.Group();
  armR.position.set(0.33, 1.44, 0);
  armL.add(new THREE.Mesh(GEO.arm, skinMat), new THREE.Mesh(GEO.sleeve, MAT.cloth));
  armR.add(new THREE.Mesh(GEO.arm, skinMat), new THREE.Mesh(GEO.sleeve, MAT.cloth));

  const head = new THREE.Group();
  head.position.set(0, 1.64, 0);
  const headMesh = new THREE.Mesh(GEO.head, skinMat);
  const jaw = new THREE.Mesh(GEO.jaw, skinMat);
  jaw.position.set(0, -0.11, 0);
  const eyes = new THREE.Mesh(GEO.eyes, MAT.eye);
  head.add(headMesh, jaw, eyes);

  body.add(torso, ribs, shirt, pelvis, legL, legR, armL, armR, head);

  // everything solid casts shadows; the glowing eyes do not
  const castMeshes = [torso, ribs, shirt, pelvis];
  for (const m of legL.children) castMeshes.push(m);
  for (const m of legR.children) castMeshes.push(m);
  for (const m of armL.children) castMeshes.push(m);
  for (const m of armR.children) castMeshes.push(m);
  castMeshes.push(headMesh, jaw);
  for (const m of castMeshes) m.castShadow = true;

  root.visible = false;

  return {
    poolIndex, root, body, head, jaw, armL, armR, legL, legR, skinMat, castMeshes,
    shadowOn: true,
    active: false, alive: false, dying: false,
    type: 'normal', def: ZOMBIE_TYPES.normal,
    hp: 0, maxHp: 0,
    speed: 1, dmgPlayer: 0, dmgBunker: 0, atkInterval: 1,
    pos: new THREE.Vector3(),
    yaw: 0,
    scale: 1, radius: 0.45, height: 1.8,
    phase: 0, moveAmt: 0, seed: 0, headTilt: 0,
    state: 'walk',
    attackT: 0, atkCd: 0, struck: false,
    target: 'bunker', retargetT: 0,
    flash: 0, flinch: 0, staggerT: 0,
    deathT: 0, deathRoll: 0, deathLean: 1.45,
    moving: false,
  };
}
