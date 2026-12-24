// =====================================================================
// Player transform and view state. Shared by movement, camera, weapons
// (Part 3) and the zombie AI (Part 2).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';

export const player = {
  pos: new THREE.Vector3(0, 0, 15.5),   // spawn south of the bunker, facing it (-Z)
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  bobPhase: 0,
  bobAmp: 0,
  fov: CFG.fovBase,
  sprinting: false,
  // reserved for Part 3 (weapon recoil) and Part 2/4 (hit and blast shake)
  recoil: 0,
  recoilApplied: 0,
  shake: 0,
};
