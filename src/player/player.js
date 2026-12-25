// =====================================================================
// Player transform and view state. Shared by movement, camera, weapons
// (Part 3) and the zombie AI (Part 2). Part 4 adds jump, crouch, sprint
// ramp, landing spring, step-cycle bob and damage-direction state.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';

export const player = {
  pos: new THREE.Vector3(0, 0, 15.5),   // spawn south of the bunker, facing it (-Z)
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  bobPhase: 0,          // step-cycle phase in radians (one step = TAU)
  bobAmp: 0,            // smoothed bob envelope (0..~1.25), viewmodel sync
  bobX: 0,              // current lateral bob offset in metres (Part 4)
  bobY: 0,              // current vertical bob offset in metres (Part 4)
  bobRoll: 0,           // current bob roll in radians (Part 4)
  stepSide: 1,          // alternates +1 / -1 each foot plant (Part 4)
  eyeHeight: CFG.eyeHeight, // smoothed current eye height (Part 4)
  fov: CFG.fovBase,
  sprinting: false,
  sprintK: 0,           // 0..1 sprint ramp (Part 4)
  sprintBreakT: 0,      // sprint locked out after firing (Part 4)
  crouching: false,
  crouchK: 0,           // 0..1 crouch blend (Part 4)
  adsK: 0,              // 0..1 aim-down-sights blend (Part 3 weapons system)
  // Part 4: jump / gravity / ground spring
  vy: 0,
  grounded: true,
  coyoteT: 0,
  jumpBufT: 0,
  groundY: 0,
  groundV: 0,
  landDip: 0,           // landing dip offset, negative = camera down (Part 4)
  landDipV: 0,
  roll: 0,              // strafe camera lean in radians (Part 4)
  // Part 4: HUD damage direction indicator
  damageT: 0,           // seconds of indicator left (0.8 on hit)
  damageDir: 0,         // attacker bearing relative to view yaw (0 = ahead)
  // reserved for Part 3 (weapon recoil) and Part 2/4 (hit and blast shake)
  recoil: 0,
  recoilApplied: 0,
  shake: 0,
};
