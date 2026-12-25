// =====================================================================
// Procedural first-person weapon viewmodels (Part 3): pistol, machine
// gun and shotgun with rebuilt hands (palm, 4 two-segment fingers, thumb,
// knuckles, nails, cloth sleeve + cuff). Materials use the Part 1
// rusted metal / wood / cloth textures plus a canvas cross-hatch grip and
// a perforated heat shield. Still boxes + cylinders on shared unit
// geometry; < 60 meshes per gun. Attached to the camera via viewRoot.
// =====================================================================
import * as THREE from 'three';
import { WEAPON_DEFS } from './defs.js';
import {
  makeCanvasTex, rustedMetalTexture, woodTexture, clothTexture, skinTexture,
} from '../utils/textures.js';

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const HALF_PI = Math.PI / 2;

// ---------- texture helpers ----------
function texClone(set, rx, ry, ox = 0, oy = 0) {
  const m = set.map.clone();
  m.repeat.set(rx, ry);
  m.offset.set(ox, oy);
  m.needsUpdate = true;
  const b = set.bumpMap.clone();
  b.repeat.set(rx, ry);
  b.offset.set(ox, oy);
  b.needsUpdate = true;
  let r = null;
  if (set.roughnessMap) {
    r = set.roughnessMap.clone();
    r.repeat.set(rx, ry);
    r.offset.set(ox, oy);
    r.needsUpdate = true;
  }
  return { map: m, bumpMap: b, roughnessMap: r };
}

// Cross-hatch grip texture (canvas, 64 px, tiles on an 8 px pattern).
function makeGripTexture() {
  const t = makeCanvasTex(64, 64, (c, w, h) => {
    c.fillStyle = '#6f6152';
    c.fillRect(0, 0, w, h);
    c.lineWidth = 2;
    for (let i = -h; i < w + h; i += 8) {
      c.strokeStyle = 'rgba(22,16,12,0.9)';
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
      c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke();
    }
    c.lineWidth = 1;
    for (let i = -h; i < w + h; i += 8) {
      c.strokeStyle = 'rgba(196,176,146,0.35)';
      c.beginPath(); c.moveTo(i + 3, 0); c.lineTo(i + 3, h); c.stroke();
      c.beginPath(); c.moveTo(i + 3 + h, 0); c.lineTo(i + 3, h); c.stroke();
    }
    // knurled edge shade
    c.fillStyle = 'rgba(20,14,10,0.28)';
    c.fillRect(0, 0, w, 4);
    c.fillRect(0, h - 4, w, 4);
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

// Perforated heat-shield texture (canvas, 64 px): dark steel + hole rows.
function makeShieldTexture() {
  const t = makeCanvasTex(64, 64, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a3e46');
    g.addColorStop(0.5, '#565b66');
    g.addColorStop(1, '#2c2f36');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const cx = 8 + col * 16 + (row % 2) * 8;
        const cy = 20 + row * 24;
        c.fillStyle = 'rgba(8,8,10,0.95)';
        c.beginPath(); c.arc(cx, cy, 4.2, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(170,178,190,0.5)';
        c.lineWidth = 1.2;
        c.beginPath(); c.arc(cx, cy, 4.6, 0, Math.PI * 2); c.stroke();
      }
    }
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

const _rust = rustedMetalTexture();
const _wood = woodTexture();
const _cloth = clothTexture();
const _skin = skinTexture();
const STEEL_T = texClone(_rust, 0.4, 0.4, 0.08, 0.1);
const TRIM_T = texClone(_rust, 0.55, 0.55, 0.3, 0.22);
const DARK_T = texClone(_rust, 0.7, 0.7, 0.15, 0.4);
const WOOD_T = texClone(_wood, 0.6, 0.6, 0.1, 0.06);
const CLOTH_T = texClone(_cloth, 2.5, 2.5);
const SKIN_T = texClone(_skin, 1.6, 1.6);
const GRIP_TEX = makeGripTexture();
const SHIELD_TEX = makeShieldTexture();
SHIELD_TEX.repeat.set(2, 1);
SHIELD_TEX.needsUpdate = true;

const MAT = {
  steel: new THREE.MeshStandardMaterial({
    map: STEEL_T.map, bumpMap: STEEL_T.bumpMap, roughnessMap: STEEL_T.roughnessMap,
    bumpScale: 0.006, color: 0x9aa6bb, metalness: 0.85, roughness: 0.62,
  }),
  trim: new THREE.MeshStandardMaterial({
    map: TRIM_T.map, bumpMap: TRIM_T.bumpMap, roughnessMap: TRIM_T.roughnessMap,
    bumpScale: 0.006, color: 0xc4beb0, metalness: 0.8, roughness: 0.5,
  }),
  dark: new THREE.MeshStandardMaterial({
    map: DARK_T.map, bumpMap: DARK_T.bumpMap, roughnessMap: DARK_T.roughnessMap,
    bumpScale: 0.005, color: 0x5c5f66, metalness: 0.45, roughness: 0.66,
  }),
  wood: new THREE.MeshStandardMaterial({
    map: WOOD_T.map, bumpMap: WOOD_T.bumpMap, roughnessMap: WOOD_T.roughnessMap,
    bumpScale: 0.008, color: 0xd2a878, metalness: 0.02, roughness: 0.85,
  }),
  grip: new THREE.MeshStandardMaterial({
    map: GRIP_TEX, bumpMap: GRIP_TEX, bumpScale: 0.006,
    color: 0xa2907a, metalness: 0.05, roughness: 0.86,
  }),
  shield: new THREE.MeshStandardMaterial({
    map: SHIELD_TEX, bumpMap: SHIELD_TEX, bumpScale: 0.005,
    color: 0xb0b8c4, metalness: 0.8, roughness: 0.55,
  }),
  skin: new THREE.MeshStandardMaterial({
    map: SKIN_T.map, bumpMap: SKIN_T.bumpMap, bumpScale: 0.004,
    color: 0xb5947c, metalness: 0, roughness: 0.65,
  }),
  nails: new THREE.MeshStandardMaterial({ color: 0xdcc8b4, metalness: 0, roughness: 0.45 }),
  sleeve: new THREE.MeshStandardMaterial({
    map: CLOTH_T.map, bumpMap: CLOTH_T.bumpMap, bumpScale: 0.007,
    color: 0xcbb994, metalness: 0, roughness: 0.95,
  }),
  cuff: new THREE.MeshStandardMaterial({
    map: CLOTH_T.map, bumpMap: CLOTH_T.bumpMap, bumpScale: 0.006,
    color: 0x9c8968, metalness: 0, roughness: 0.95,
  }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc09a4a, metalness: 0.8, roughness: 0.35 }),
  shell: new THREE.MeshStandardMaterial({ color: 0xa82a1e, metalness: 0.1, roughness: 0.55 }),
  dot: new THREE.MeshBasicMaterial({ color: 0xff6a3a, toneMapped: false }),
};
// bright metal reflections (lighting.js reads userData.envIntensity)
MAT.steel.userData.envIntensity = 0.8;
MAT.trim.userData.envIntensity = 0.8;
MAT.shield.userData.envIntensity = 0.8;
MAT.brass.userData.envIntensity = 0.8;
MAT.dark.userData.envIntensity = 0.45;

// viewRoot pose in camera space (camera looks down -Z; +X right, +Y up)
export const VIEW_BASE = { x: 0.27, y: -0.25, z: -0.5, rx: 0.02, ry: 0.06, rz: 0 };

// One scaled primitive. geo: BOX (default) or CYL (unit: radius 0.5, height 1
// along Y; pass rx = PI/2 to lay it along Z).
function part(parent, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, geo = BOX) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.set(rx, ry, rz);
  m.castShadow = false;
  m.receiveShadow = false;
  m.frustumCulled = false;
  parent.add(m);
  return m;
}

function group(parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.set(rx, ry, rz);
  parent.add(g);
  return g;
}

// Merge box specs ({ w,h,d, x,y,z, rx,ry,rz }) into one geometry.
function mergeBoxes(list) {
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  const parts = [];
  let total = 0;
  for (const it of list) {
    const g = new THREE.BoxGeometry(it.w, it.h, it.d);
    e.set(it.rx || 0, it.ry || 0, it.rz || 0);
    q.setFromEuler(e);
    v.set(it.x || 0, it.y || 0, it.z || 0);
    m4.compose(v, q, one);
    g.applyMatrix4(m4);
    const ng = g.toNonIndexed();
    g.dispose();
    parts.push(ng);
    total += ng.attributes.position.count;
  }
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  let o = 0;
  for (const g of parts) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}

// Two-segment bent finger geometry: proximal along -Z from the knuckle,
// distal across the front of the grip toward the far side.
function makeFingerGeo(side) {
  return mergeBoxes([
    { w: 0.021, h: 0.021, d: 0.056, x: 0, y: 0, z: -0.028 },
    { w: 0.05, h: 0.021, d: 0.021, x: -side * 0.024, y: 0, z: -0.066 },
  ]);
}
// Two-segment thumb geometry: proximal along +Z (around the back).
function makeThumbGeo(side) {
  return mergeBoxes([
    { w: 0.023, h: 0.026, d: 0.05, x: 0, y: 0, z: 0.025 },
    { w: 0.052, h: 0.026, d: 0.023, x: -side * 0.024, y: 0, z: 0.056 },
  ]);
}
const FINGER_R = makeFingerGeo(1);
const FINGER_L = makeFingerGeo(-1);
const THUMB_R = makeThumbGeo(1);
const THUMB_L = makeThumbGeo(-1);

// Builds one hand wrapped around a vertical grip centred on its group
// origin (grip spans x +-w/2, z +-d/2). side: +1 right hand, -1 left.
// 9 meshes: palm, 4 fingers, thumb, nails, sleeve, cuff.
function buildHand(parent, o) {
  const side = o.side;
  const w = o.w, d = o.d;
  const fs = o.fscale || 1;
  const g = group(
    parent,
    o.pos[0], o.pos[1], o.pos[2],
    o.rot ? o.rot[0] : 0, o.rot ? o.rot[1] : 0, o.rot ? o.rot[2] : 0,
  );
  const ys = [0.036, 0.012, -0.012, -0.036].map(y => y * (o.spread || 1) * fs);
  const palmX = side * (w / 2 + 0.016);
  const knuckleX = side * (w / 2 + 0.006);
  const knuckleZ = Math.min(d / 2 - 0.004, -d / 2 + 0.068 * fs + 0.008);

  // palm + back wedge + knuckle bumps
  const palmGeo = mergeBoxes([
    { w: 0.034, h: 0.1, d: 0.082, x: palmX, y: 0, z: 0.008 },
    { w: 0.03, h: 0.06, d: 0.03, x: side * (w / 2 + 0.022), y: 0.044, z: 0.032, rx: 0.25 },
    ...ys.map(y => ({ w: 0.02, h: 0.02, d: 0.022, x: side * (w / 2 + 0.03), y, z: -0.026 })),
  ]);
  const palm = new THREE.Mesh(palmGeo, MAT.skin);
  g.add(palm);

  // 4 fingers with 2 segments each, wrapped around the grip front
  const fgeo = side > 0 ? FINGER_R : FINGER_L;
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(fgeo, MAT.skin);
    m.position.set(knuckleX, ys[i], knuckleZ);
    m.scale.setScalar(fs);
    g.add(m);
  }

  // thumb wrapping around the back of the grip
  const thumb = new THREE.Mesh(side > 0 ? THUMB_R : THUMB_L, MAT.skin);
  thumb.position.set(side * (w / 2 + 0.004), ys[0] + 0.05 * fs, -d / 2 + 0.006);
  thumb.scale.setScalar(fs);
  g.add(thumb);

  // pale fingernails + thumbnail (merged into one mesh)
  const nailItems = ys.map(y => ({
    w: 0.014, h: 0.013, d: 0.006,
    x: knuckleX - side * 0.046 * fs,
    y,
    z: knuckleZ - 0.066 * fs - 0.0125 * fs,
  }));
  nailItems.push({
    w: 0.014, h: 0.014, d: 0.006,
    x: side * (w / 2 + 0.004) - side * 0.046 * fs,
    y: ys[0] + 0.05 * fs + 0.006,
    z: -d / 2 + 0.006 + 0.056 * fs + 0.0125 * fs,
    rx: HALF_PI,
  });
  const nails = new THREE.Mesh(mergeBoxes(nailItems), MAT.nails);
  g.add(nails);

  // sleeve + cuff driven from the wrist toward the lower right / left
  const sl = o.sleeve;
  part(g, MAT.sleeve, sl.pos[0], sl.pos[1], sl.pos[2], 0.1, 0.1, sl.len, sl.rot[0], sl.rot[1], sl.rot[2]);
  part(
    g, MAT.cuff,
    sl.pos[0] * 0.46, sl.pos[1] * 0.52, sl.pos[2] * 0.46,
    0.106, 0.106, 0.075, sl.rot[0], sl.rot[1], sl.rot[2],
  );

  return g;
}

// =====================================================================
function buildPistol() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.pistol;

  // frame + slide rails
  part(gun, MAT.dark, 0, 0.012, -0.075, 0.046, 0.034, 0.18);
  part(gun, MAT.trim, 0, 0.031, -0.125, 0.034, 0.006, 0.1);            // worn rail top
  part(gun, MAT.steel, 0, 0.046, -0.2, 0.022, 0.04, 0.022, HALF_PI, 0, 0, CYL); // barrel
  part(gun, MAT.trim, 0, 0.046, -0.219, 0.016, 0.01, 0.016, HALF_PI, 0, 0, CYL); // muzzle crown
  // trigger guard (3 sides) + curved trigger (3 angled segments)
  part(gun, MAT.dark, 0, -0.012, -0.062, 0.038, 0.03, 0.008);
  part(gun, MAT.dark, 0, -0.03, -0.04, 0.036, 0.008, 0.09);
  part(gun, MAT.dark, 0, -0.028, -0.012, 0.036, 0.03, 0.007, 0.4);
  part(gun, MAT.trim, 0, -0.012, -0.052, 0.007, 0.02, 0.008, 0.35);
  part(gun, MAT.trim, 0, -0.022, -0.048, 0.007, 0.02, 0.008, -0.15);
  part(gun, MAT.trim, 0, -0.03, -0.04, 0.007, 0.012, 0.008, -0.5);
  // grip core + cross-hatch panels on both sides
  part(gun, MAT.dark, 0, -0.06, 0.035, 0.048, 0.14, 0.062, 0.22);
  part(gun, MAT.grip, 0.026, -0.062, 0.036, 0.006, 0.105, 0.048, 0.22);
  part(gun, MAT.grip, -0.026, -0.062, 0.036, 0.006, 0.105, 0.048, 0.22);
  part(gun, MAT.trim, 0.0295, -0.064, 0.036, 0.002, 0.075, 0.05, 0.22); // panel edge strip
  // mag release, hammer, slide stop
  part(gun, MAT.trim, 0.025, 0.004, -0.012, 0.008, 0.012, 0.016);
  part(gun, MAT.steel, 0, 0.058, 0.033, 0.012, 0.026, 0.018, -0.3);
  part(gun, MAT.steel, 0.026, 0.03, -0.04, 0.006, 0.008, 0.032);

  // slide (kicks back on each shot): body, narrower beveled top, worn edges,
  // 4 serrations, rear + front sight, emissive front dot, rear plate
  const slide = group(gun);
  part(slide, MAT.steel, 0, 0.046, -0.095, 0.052, 0.05, 0.215);
  part(slide, MAT.trim, 0, 0.073, -0.1, 0.034, 0.012, 0.2);
  part(slide, MAT.trim, 0.0265, 0.05, -0.085, 0.002, 0.008, 0.13);
  part(slide, MAT.trim, -0.0265, 0.05, -0.085, 0.002, 0.008, 0.13);
  for (let i = 0; i < 4; i++) {
    part(slide, MAT.dark, 0, 0.046, -0.004 - i * 0.012, 0.054, 0.044, 0.005);
  }
  part(slide, MAT.dark, 0, 0.084, -0.015, 0.03, 0.012, 0.018);        // rear sight
  part(slide, MAT.dark, 0, 0.084, -0.186, 0.008, 0.016, 0.018);       // front sight
  part(slide, MAT.dot, 0, 0.087, -0.1755, 0.005, 0.005, 0.002);       // glowing front dot
  part(slide, MAT.trim, 0, 0.046, 0.014, 0.04, 0.044, 0.004);         // rear plate

  // magazine (slides out / in during reload)
  const magRest = { x: 0, y: -0.1, z: 0.045 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z, 0.22);
  part(mag, MAT.steel, 0, 0, 0, 0.036, 0.12, 0.048);
  part(mag, MAT.dark, 0, -0.062, 0, 0.046, 0.014, 0.058);
  part(mag, MAT.brass, 0, 0.058, 0.004, 0.03, 0.008, 0.034);

  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);
  const eject = new THREE.Object3D();
  eject.position.fromArray(def.eject);
  gun.add(eject);

  // hands: right on the grip, left supporting under it (grabs the mag on reload)
  buildHand(gun, {
    side: 1, pos: [0.006, -0.06, 0.04], rot: [0.22, 0, 0], w: 0.052, d: 0.064,
    sleeve: { pos: [0.075, -0.17, 0.2], rot: [0.55, -0.15, 0.08], len: 0.32 },
  });
  const leftHand = buildHand(gun, {
    side: -1, pos: [-0.028, -0.082, 0.006], rot: [0.3, 0.22, -0.25], w: 0.05, d: 0.06,
    sleeve: { pos: [-0.12, -0.23, 0.22], rot: [0.55, 0.35, -0.1], len: 0.34 },
  });

  return {
    id: 'pistol', rig, gun, muzzle, eject,
    parts: {
      slide, mag, magRest, isShell: false,
      leftHand: { group: leftHand, rest: { x: leftHand.position.x, y: leftHand.position.y, z: leftHand.position.z } },
    },
  };
}

// =====================================================================
function buildMG() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.mg;

  // receiver + worn side plates + top cover
  part(gun, MAT.steel, 0, 0.025, -0.05, 0.062, 0.085, 0.34);
  part(gun, MAT.trim, 0.0325, 0.022, -0.06, 0.003, 0.06, 0.2);
  part(gun, MAT.trim, -0.0325, 0.022, -0.06, 0.003, 0.06, 0.2);
  part(gun, MAT.dark, 0, 0.072, -0.06, 0.05, 0.016, 0.22);
  part(gun, MAT.dark, 0.033, 0.048, -0.1, 0.004, 0.02, 0.06);         // ejection port
  // rear drum sight
  part(gun, MAT.dark, 0, 0.078, 0.025, 0.036, 0.014, 0.03);
  part(gun, MAT.trim, 0, 0.093, 0.02, 0.032, 0.028, 0.032, 0, 0, HALF_PI, CYL);
  // stock + comb + butt pad
  part(gun, MAT.dark, 0, 0.01, 0.2, 0.05, 0.08, 0.2, -0.08);
  part(gun, MAT.trim, 0, 0.053, 0.2, 0.04, 0.012, 0.17, -0.08);
  part(gun, MAT.dark, 0, -0.012, 0.31, 0.055, 0.11, 0.03);
  // barrel shroud, rings, barrel, muzzle brake
  part(gun, MAT.steel, 0, 0.034, -0.33, 0.055, 0.24, 0.055, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.25, 0.064, 0.016, 0.064, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.4, 0.064, 0.016, 0.064, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.49, 0.022, 0.09, 0.022, HALF_PI, 0, 0, CYL);
  part(gun, MAT.trim, 0, 0.034, -0.53, 0.034, 0.04, 0.034, HALF_PI, 0, 0, CYL);
  // front sight + emissive dot
  part(gun, MAT.dark, 0, 0.068, -0.5, 0.018, 0.01, 0.03);
  part(gun, MAT.dark, 0, 0.081, -0.5, 0.006, 0.024, 0.01);
  part(gun, MAT.dot, 0, 0.091, -0.4935, 0.004, 0.004, 0.002);
  // carry handle
  part(gun, MAT.trim, 0, 0.108, -0.09, 0.014, 0.008, 0.11);
  part(gun, MAT.dark, 0, 0.09, -0.14, 0.012, 0.03, 0.012);
  part(gun, MAT.dark, 0, 0.09, -0.04, 0.012, 0.03, 0.012);
  // folded bipod
  part(gun, MAT.dark, 0, 0.008, -0.44, 0.03, 0.02, 0.025);
  part(gun, MAT.steel, -0.018, 0.004, -0.36, 0.008, 0.008, 0.16, 0, 0.04, 0);
  part(gun, MAT.steel, 0.018, 0.004, -0.36, 0.008, 0.008, 0.16, 0, -0.04, 0);
  part(gun, MAT.dark, -0.024, 0.004, -0.445, 0.016, 0.012, 0.016);
  part(gun, MAT.dark, 0.024, 0.004, -0.445, 0.016, 0.012, 0.016);
  // grip + cross-hatch panels, trigger group, foregrip
  part(gun, MAT.dark, 0, -0.06, 0.06, 0.045, 0.11, 0.055, 0.25);
  part(gun, MAT.grip, 0.0245, -0.06, 0.06, 0.005, 0.085, 0.04, 0.25);
  part(gun, MAT.grip, -0.0245, -0.06, 0.06, 0.005, 0.085, 0.04, 0.25);
  part(gun, MAT.dark, 0, -0.028, 0.0, 0.03, 0.008, 0.075);
  part(gun, MAT.trim, 0, -0.012, -0.002, 0.008, 0.02, 0.008, 0.3);
  part(gun, MAT.trim, 0, -0.026, 0.0, 0.008, 0.02, 0.008, -0.3);
  part(gun, MAT.dark, 0, -0.03, -0.28, 0.042, 0.09, 0.05, -0.15);
  // ammo belt feed + links
  part(gun, MAT.brass, 0.034, -0.01, -0.08, 0.012, 0.09, 0.05);
  part(gun, MAT.dark, 0.036, -0.04, -0.105, 0.012, 0.04, 0.03);
  // box magazine (slides out / in during reload)
  const magRest = { x: 0, y: -0.095, z: -0.09 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z, -0.12);
  part(mag, MAT.steel, 0, 0, 0, 0.045, 0.14, 0.085);
  part(mag, MAT.dark, 0, -0.075, 0, 0.05, 0.014, 0.095);
  part(mag, MAT.trim, 0.024, 0.02, 0, 0.004, 0.09, 0.06);

  // charging handle (kicks on each shot)
  const boltRest = { x: 0.036, y: 0.04, z: -0.05 };
  const bolt = group(gun, boltRest.x, boltRest.y, boltRest.z);
  part(bolt, MAT.steel, 0, 0, 0, 0.03, 0.018, 0.04);
  part(bolt, MAT.dark, 0.022, 0, 0, 0.02, 0.024, 0.024);

  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);
  const eject = new THREE.Object3D();
  eject.position.fromArray(def.eject);
  gun.add(eject);

  // hands: right on the grip, left on the foregrip (grabs the mag on reload)
  buildHand(gun, {
    side: 1, pos: [0.006, -0.058, 0.062], rot: [0.25, 0, 0], w: 0.048, d: 0.058,
    sleeve: { pos: [0.07, -0.16, 0.22], rot: [0.55, -0.15, 0.08], len: 0.32 },
  });
  const leftHand = buildHand(gun, {
    side: -1, pos: [-0.004, -0.032, -0.278], rot: [-0.15, 0.1, -0.15], w: 0.046, d: 0.054,
    sleeve: { pos: [-0.09, -0.175, 0.15], rot: [0.62, 0.3, 0.16], len: 0.38 },
  });

  return {
    id: 'mg', rig, gun, muzzle, eject,
    parts: {
      bolt, boltRest, mag, magRest, isShell: false,
      leftHand: { group: leftHand, rest: { x: leftHand.position.x, y: leftHand.position.y, z: leftHand.position.z } },
    },
  };
}

// =====================================================================
function buildShotgun() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.shotgun;

  // receiver + worn side plates + pins
  part(gun, MAT.steel, 0, 0.02, -0.02, 0.058, 0.075, 0.21);
  part(gun, MAT.trim, 0.03, 0.02, -0.03, 0.003, 0.05, 0.12);
  part(gun, MAT.trim, -0.03, 0.02, -0.03, 0.003, 0.05, 0.12);
  part(gun, MAT.trim, 0.0305, 0.03, 0.03, 0.002, 0.008, 0.008);
  part(gun, MAT.trim, 0.0305, 0.03, -0.075, 0.002, 0.008, 0.008);
  // barrel, muzzle ring, tube magazine, cap, clamp
  part(gun, MAT.steel, 0, 0.046, -0.36, 0.032, 0.48, 0.032, HALF_PI, 0, 0, CYL);
  part(gun, MAT.trim, 0, 0.046, -0.605, 0.038, 0.02, 0.038, HALF_PI, 0, 0, CYL);
  part(gun, MAT.steel, 0, 0.014, -0.33, 0.03, 0.4, 0.03, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.014, -0.535, 0.034, 0.025, 0.034, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.03, -0.5, 0.075, 0.05, 0.02);
  // perforated heat shield around the rear barrel
  part(gun, MAT.shield, 0, 0.046, -0.36, 0.062, 0.062, 0.26);
  // bead sight + base
  part(gun, MAT.trim, 0, 0.062, -0.585, 0.014, 0.006, 0.014);
  part(gun, MAT.dot, 0, 0.068, -0.585, 0.01, 0.01, 0.01);
  // wood stock + comb + butt pad
  part(gun, MAT.wood, 0, -0.005, 0.21, 0.05, 0.085, 0.26, -0.14);
  part(gun, MAT.wood, 0, 0.033, 0.22, 0.044, 0.024, 0.18, -0.14);
  part(gun, MAT.dark, 0, -0.035, 0.345, 0.055, 0.12, 0.025);
  // sling swivels
  part(gun, MAT.trim, 0, -0.062, 0.31, 0.03, 0.012, 0.02);
  part(gun, MAT.trim, 0, -0.02, -0.52, 0.03, 0.012, 0.02);
  // trigger group + curved trigger
  part(gun, MAT.dark, 0, -0.026, 0.0, 0.03, 0.008, 0.08);
  part(gun, MAT.trim, 0, -0.014, -0.004, 0.008, 0.018, 0.008, 0.3);
  part(gun, MAT.trim, 0, -0.027, 0.0, 0.008, 0.018, 0.008, -0.3);

  // pump fore-end with the left hand attached (slides after each shot)
  const pumpRest = { x: 0, y: 0.014, z: -0.3 };
  const pump = group(gun, pumpRest.x, pumpRest.y, pumpRest.z);
  part(pump, MAT.wood, 0, 0, 0, 0.066, 0.06, 0.16);
  for (let i = 0; i < 4; i++) {
    part(pump, MAT.dark, 0, 0.031, 0.045 - i * 0.03, 0.068, 0.008, 0.012);
  }
  const pumpHand = buildHand(pump, {
    side: -1, pos: [-0.004, -0.012, 0.005], rot: [-HALF_PI, 0, 0], w: 0.066, d: 0.06,
    sleeve: { pos: [-0.09, -0.175, 0.2], rot: [0.75, 0.35, 0.1], len: 0.4 },
  });
  void pumpHand;

  // shell (visible only during the reload insert)
  const magRest = { x: 0, y: -0.01, z: -0.02 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z);
  part(mag, MAT.shell, 0, 0, -0.02, 0.024, 0.065, 0.024, HALF_PI, 0, 0, CYL);
  part(mag, MAT.brass, 0, 0, 0.035, 0.027, 0.016, 0.027, HALF_PI, 0, 0, CYL);
  mag.visible = false;

  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);
  const eject = new THREE.Object3D();
  eject.position.fromArray(def.eject);
  gun.add(eject);

  // right hand on the stock wrist
  buildHand(gun, {
    side: 1, pos: [0.006, -0.05, 0.075], rot: [0.22, 0, 0], w: 0.05, d: 0.06,
    sleeve: { pos: [0.075, -0.17, 0.2], rot: [0.55, -0.15, 0.08], len: 0.32 },
  });

  return {
    id: 'shotgun', rig, gun, muzzle, eject,
    parts: { pump, pumpRest, mag, magRest, isShell: true },
  };
}

// Builds the viewRoot with all three rigs; only the selected rig is shown.
export function buildViewModels() {
  const viewRoot = new THREE.Group();
  viewRoot.position.set(VIEW_BASE.x, VIEW_BASE.y, VIEW_BASE.z);
  viewRoot.rotation.set(VIEW_BASE.rx, VIEW_BASE.ry, VIEW_BASE.rz);
  viewRoot.visible = false;

  const pistol = buildPistol();
  const mg = buildMG();
  const shotgun = buildShotgun();
  const rigs = { pistol, mg, shotgun };
  for (const id in rigs) {
    rigs[id].rig.visible = false;
    viewRoot.add(rigs[id].rig);
  }
  rigs.pistol.rig.visible = true;

  return { viewRoot, rigs };
}
