// =====================================================================
// Shared tunables. Parts 2-5 reuse these values so physics, waves and
// collision rules stay in one place.
// =====================================================================
import * as THREE from 'three';

export const CFG = {
  eyeHeight: 1.7,
  walkSpeed: 5.6,
  sprintSpeed: 9.2,
  accel: 14,
  fovBase: 72,
  fovSprint: 82,
  mouseSens: 0.0022,
  playerRadius: 0.55,
  mapLimit: 86,
  // hangar footprint: capsule along X, centred at the origin. The curved
  // side walls block movement; the two ends along +-X stay open.
  bunker: { radius: 6.4, halfLen: 7.5, wallZ: 5.15 },
  tank: { pos: new THREE.Vector3(-13.2, 0, 0), radius: 2.35 },
  mortarPos: new THREE.Vector3(-5.4, 0, 8.4),
  // zombie pool limits (Part 2)
  maxZombiesAlive: 150,
  poolSize: 160,
};

// low sun ahead of the spawn point (spawn faces -Z)
export const SUN_DIR = new THREE.Vector3(0.28, 0.115, -1).normalize();

export const FOG_COLOR = new THREE.Color(0xe58a5c);
