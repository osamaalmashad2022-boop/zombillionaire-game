// =====================================================================
// Procedural first-person weapon viewmodels: pistol, machine gun and
// shotgun, each with blocky hands + forearms. Built only from a shared
// unit box and cylinder plus a few shared materials, and attached to
// the camera through one viewRoot group (bottom-right of the screen).
// =====================================================================
import * as THREE from 'three';
import { WEAPON_DEFS } from './defs.js';

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
const HALF_PI = Math.PI / 2;

const MAT = {
  metal: new THREE.MeshStandardMaterial({
    color: 0x34373f, metalness: 0.75, roughness: 0.38,
    emissive: 0x121419, emissiveIntensity: 0.5,
  }),
  dark: new THREE.MeshStandardMaterial({
    color: 0x1e1c1b, metalness: 0.35, roughness: 0.7,
    emissive: 0x0e0c0b, emissiveIntensity: 0.5,
  }),
  wood: new THREE.MeshStandardMaterial({
    color: 0x5e3b22, metalness: 0.05, roughness: 0.8,
    emissive: 0x1c1008, emissiveIntensity: 0.5,
  }),
  accent: new THREE.MeshStandardMaterial({
    color: 0x9a6a2e, metalness: 0.5, roughness: 0.5,
    emissive: 0x241608, emissiveIntensity: 0.45,
  }),
  skin: new THREE.MeshStandardMaterial({
    color: 0xb9825f, metalness: 0.0, roughness: 0.85,
    emissive: 0x3a2418, emissiveIntensity: 0.45,
  }),
  sleeve: new THREE.MeshStandardMaterial({
    color: 0x4b4337, metalness: 0.0, roughness: 0.95,
    emissive: 0x161310, emissiveIntensity: 0.4,
  }),
  shell: new THREE.MeshStandardMaterial({
    color: 0xa82a1e, metalness: 0.1, roughness: 0.6,
  }),
};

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

// ---------- shared hand / forearm blocks ----------
function rightArm(rig, hx, hy, hz, rx) {
  part(rig, MAT.skin, hx, hy, hz, 0.085, 0.11, 0.085, rx);              // palm on grip
  part(rig, MAT.skin, hx + 0.048, hy + 0.035, hz - 0.02, 0.032, 0.03, 0.075, rx + 0.1, 0, -0.3); // thumb
  part(rig, MAT.skin, hx - 0.045, hy + 0.01, hz - 0.03, 0.03, 0.075, 0.06, rx); // fingers
  part(rig, MAT.sleeve, hx + 0.07, hy - 0.14, hz + 0.19, 0.1, 0.1, 0.32, 0.55, -0.15, 0.08);
}

// =====================================================================
function buildPistol() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.pistol;

  // frame, barrel, trigger group
  part(gun, MAT.dark, 0, 0.012, -0.075, 0.046, 0.034, 0.18);
  part(gun, MAT.metal, 0, 0.046, -0.2, 0.022, 0.04, 0.022, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.046, -0.219, 0.016, 0.008, 0.016, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, -0.028, -0.04, 0.036, 0.008, 0.085);
  part(gun, MAT.dark, 0, -0.012, -0.08, 0.036, 0.03, 0.008);
  part(gun, MAT.metal, 0, -0.02, -0.045, 0.008, 0.03, 0.012, 0.25);
  // grip
  part(gun, MAT.dark, 0, -0.06, 0.035, 0.048, 0.14, 0.062, 0.22);
  part(gun, MAT.accent, 0.026, -0.06, 0.035, 0.004, 0.1, 0.045, 0.22);

  // slide (kicks back on each shot)
  const slide = group(gun);
  part(slide, MAT.metal, 0, 0.046, -0.095, 0.052, 0.056, 0.215);
  part(slide, MAT.dark, 0, 0.08, 0.0, 0.03, 0.012, 0.02);
  part(slide, MAT.dark, 0, 0.08, -0.19, 0.008, 0.014, 0.02);
  part(slide, MAT.dark, 0.027, 0.052, -0.09, 0.004, 0.02, 0.06);

  // magazine (slides out / in during reload)
  const magRest = { x: 0, y: -0.1, z: 0.045 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z, 0.22);
  part(mag, MAT.metal, 0, 0, 0, 0.036, 0.12, 0.048);
  part(mag, MAT.dark, 0, -0.062, 0, 0.046, 0.014, 0.058);

  // muzzle anchor
  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);

  // hands: right on the grip, left supporting under it
  rightArm(rig, 0.01, -0.075, 0.055, 0.22);
  part(rig, MAT.skin, -0.048, -0.07, 0.01, 0.075, 0.08, 0.1, 0.15);
  part(rig, MAT.skin, -0.028, -0.088, 0.02, 0.07, 0.04, 0.1, 0.2);
  part(rig, MAT.skin, -0.066, -0.03, -0.03, 0.03, 0.07, 0.055, 0.1, 0, 0.2);
  part(rig, MAT.sleeve, -0.12, -0.22, 0.19, 0.1, 0.1, 0.32, 0.55, 0.35, -0.1);

  return {
    id: 'pistol', rig, gun, muzzle,
    parts: { slide, mag, magRest, isShell: false },
  };
}

// =====================================================================
function buildMG() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.mg;

  // receiver + top cover + stock
  part(gun, MAT.metal, 0, 0.025, -0.05, 0.062, 0.085, 0.34);
  part(gun, MAT.dark, 0, 0.072, -0.06, 0.05, 0.016, 0.22);
  part(gun, MAT.dark, 0, 0.075, 0.02, 0.03, 0.02, 0.025);   // rear sight
  part(gun, MAT.dark, 0, 0.01, 0.2, 0.05, 0.08, 0.2, -0.08);
  part(gun, MAT.dark, 0, -0.012, 0.31, 0.055, 0.11, 0.03);
  // barrel shroud, rings, barrel, muzzle brake, front sight
  part(gun, MAT.metal, 0, 0.034, -0.33, 0.055, 0.24, 0.055, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.25, 0.064, 0.016, 0.064, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.4, 0.064, 0.016, 0.064, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.034, -0.49, 0.022, 0.09, 0.022, HALF_PI, 0, 0, CYL);
  part(gun, MAT.metal, 0, 0.034, -0.53, 0.034, 0.04, 0.034, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.072, -0.5, 0.01, 0.03, 0.02);
  // grip, trigger guard, trigger, foregrip
  part(gun, MAT.dark, 0, -0.06, 0.06, 0.045, 0.11, 0.055, 0.25);
  part(gun, MAT.dark, 0, -0.028, 0.0, 0.03, 0.008, 0.075);
  part(gun, MAT.metal, 0, -0.022, 0.0, 0.008, 0.028, 0.012, 0.2);
  part(gun, MAT.dark, 0, -0.03, -0.28, 0.042, 0.09, 0.05, -0.15);

  // box magazine (slides out / in during reload)
  const magRest = { x: 0, y: -0.095, z: -0.09 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z, -0.12);
  part(mag, MAT.metal, 0, 0, 0, 0.045, 0.14, 0.085);
  part(mag, MAT.dark, 0, -0.075, 0, 0.05, 0.014, 0.095);
  part(mag, MAT.accent, 0.024, 0.02, 0, 0.004, 0.09, 0.06);

  // charging handle (kicks on each shot)
  const boltRest = { x: 0.036, y: 0.04, z: -0.05 };
  const bolt = group(gun, boltRest.x, boltRest.y, boltRest.z);
  part(bolt, MAT.metal, 0, 0, 0, 0.03, 0.018, 0.04);
  part(bolt, MAT.dark, 0.022, 0, 0, 0.02, 0.024, 0.024);

  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);

  // hands: right on the grip, left on the foregrip
  rightArm(rig, 0.01, -0.065, 0.075, 0.25);
  part(rig, MAT.skin, -0.006, -0.075, -0.275, 0.08, 0.09, 0.1);
  part(rig, MAT.skin, 0.024, -0.05, -0.275, 0.05, 0.07, 0.08);
  part(rig, MAT.skin, -0.04, -0.05, -0.275, 0.03, 0.07, 0.08);
  part(rig, MAT.sleeve, -0.09, -0.175, -0.15, 0.1, 0.1, 0.38, 0.62, 0.3, 0.16);

  return {
    id: 'mg', rig, gun, muzzle,
    parts: { bolt, boltRest, mag, magRest, isShell: false },
  };
}

// =====================================================================
function buildShotgun() {
  const rig = new THREE.Group();
  const gun = group(rig);
  const def = WEAPON_DEFS.shotgun;

  // receiver
  part(gun, MAT.metal, 0, 0.02, -0.02, 0.058, 0.075, 0.21);
  // barrel + tube magazine + clamp + bead sight
  part(gun, MAT.metal, 0, 0.046, -0.36, 0.032, 0.48, 0.032, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.046, -0.605, 0.038, 0.02, 0.038, HALF_PI, 0, 0, CYL);
  part(gun, MAT.metal, 0, 0.014, -0.33, 0.03, 0.4, 0.03, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.014, -0.535, 0.034, 0.025, 0.034, HALF_PI, 0, 0, CYL);
  part(gun, MAT.dark, 0, 0.03, -0.5, 0.075, 0.05, 0.02);
  part(gun, MAT.accent, 0, 0.068, -0.575, 0.012, 0.012, 0.012);
  // wood stock + butt pad
  part(gun, MAT.wood, 0, -0.005, 0.21, 0.05, 0.085, 0.26, -0.14);
  part(gun, MAT.dark, 0, -0.035, 0.345, 0.055, 0.12, 0.025);
  // trigger group
  part(gun, MAT.dark, 0, -0.026, 0.0, 0.03, 0.008, 0.08);
  part(gun, MAT.metal, 0, -0.02, 0.01, 0.008, 0.028, 0.012, 0.2);

  // pump fore-end with the left hand attached (slides after each shot)
  const pumpRest = { x: 0, y: 0.014, z: -0.3 };
  const pump = group(gun, pumpRest.x, pumpRest.y, pumpRest.z);
  part(pump, MAT.wood, 0, 0, 0, 0.062, 0.055, 0.15);
  part(pump, MAT.dark, 0, 0.028, 0.045, 0.064, 0.008, 0.012);
  part(pump, MAT.dark, 0, 0.028, 0.0, 0.064, 0.008, 0.012);
  part(pump, MAT.dark, 0, 0.028, -0.045, 0.064, 0.008, 0.012);
  part(pump, MAT.skin, 0, -0.04, 0, 0.078, 0.06, 0.115);
  part(pump, MAT.skin, -0.036, 0.012, 0, 0.03, 0.075, 0.105);
  part(pump, MAT.skin, 0.038, -0.018, 0.01, 0.02, 0.06, 0.09);
  part(pump, MAT.sleeve, -0.09, -0.175, 0.2, 0.1, 0.1, 0.4, 0.75, 0.35, 0.1);

  // shell (visible only during the reload insert)
  const magRest = { x: 0, y: -0.01, z: -0.02 };
  const mag = group(gun, magRest.x, magRest.y, magRest.z);
  part(mag, MAT.shell, 0, 0, -0.02, 0.024, 0.065, 0.024, HALF_PI, 0, 0, CYL);
  part(mag, MAT.accent, 0, 0, 0.035, 0.027, 0.016, 0.027, HALF_PI, 0, 0, CYL);
  mag.visible = false;

  const muzzle = new THREE.Object3D();
  muzzle.position.fromArray(def.muzzle);
  gun.add(muzzle);

  // right hand on the stock wrist
  rightArm(rig, 0.012, -0.05, 0.07, 0.22);

  return {
    id: 'shotgun', rig, gun, muzzle,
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
