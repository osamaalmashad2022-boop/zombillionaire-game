// =====================================================================
// Shared tunables. Parts 2-5 reuse these values so physics, waves and
// collision rules stay in one place.
// =====================================================================
import * as THREE from 'three';

// Part 4: look sensitivity setting (0.0022 default).
export const SENSITIVITY = 0.0022;

export const CFG = {
  eyeHeight: 1.7,
  crouchEyeHeight: 1.15,      // eye height while crouched (Part 4)
  walkSpeed: 5.6,
  sprintSpeed: 9.2,
  accel: 18,                  // ground acceleration (Part 4: was 14)
  friction: 22,               // ground stop deceleration m/s^2 (Part 4)
  strafeSpeedMul: 0.82,       // strafe / backpedal speed multiplier (Part 4)
  crouchSpeedMul: 0.5,        // crouch speed multiplier (Part 4)
  crouchSpreadMul: 0.6,       // crouch spread multiplier (Part 4)
  airControl: 0.35,           // air acceleration share (Part 4)
  jumpVel: 4.6,               // jump take-off speed m/s (Part 4)
  gravity: -13,               // gravity m/s^2 (Part 4)
  coyoteTime: 0.1,            // seconds of coyote jump grace (Part 4)
  jumpBuffer: 0.12,           // seconds of jump input buffer (Part 4)
  landingDip: 0.09,           // landing camera dip in metres (Part 4)
  landingDipTime: 0.18,       // landing spring settle time in seconds (Part 4)
  fovBase: 72,
  fovSprint: 80,              // Part 4: was 82
  mouseSens: SENSITIVITY,
  mouseClampPx: 70,           // max mouse delta per event (Part 4)
  sprintRamp: 0.25,           // sprint in / out ramp in seconds (Part 4)
  sprintMinForward: 0.3,      // sprint needs forward input above this (Part 4)
  sprintBreakTime: 0.4,       // sprint locked out after firing in seconds (Part 4)
  strideWalk: 2.1,            // metres per foot step at walk (Part 4)
  strideSprint: 2.9,          // metres per foot step at sprint (Part 4)
  bobAmpWalk: 0.035,          // vertical head-bob at walk in metres (Part 4)
  bobAmpSprint: 0.06,         // vertical head-bob at sprint in metres (Part 4)
  bobSway: 0.025,             // lateral head-bob sway in metres (Part 4)
  bobRoll: 0.006,             // head-bob camera roll in radians (Part 4)
  bobAdsMul: 0.3,             // head-bob scale while ADS (Part 4)
  bobCrouchMul: 0.5,          // head-bob scale while crouched (Part 4)
  rollMax: 0.02,              // strafe camera lean in radians (Part 4)
  groundFollow: 18,           // critically damped ground-follow omega (Part 4)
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

// Part 1 visual tunables (no gameplay values here).
export const VISUAL = {
  exposure: 1.12,
  fogNear: 70,
  fogFar: 380,
  hemiIntensity: 1.05,
  hemiSky: 0xffb98a,
  hemiGround: 0x6a3c2a,          // warmer bounce than the old purple ground
  fillIntensity: 0.55,
  fillColor: 0xffd9b0,
  fillPos: [55, 32, 70],         // south-east, camera side, warm, no shadow
  entranceLight: { pos: [0, 3.1, 7.8], color: 0xffc48a, intensity: 18, distance: 16 },
  envIntensity: 0.35,
  envIntensityMetal: 0.7,
  envIntensityMatte: 0.15,
  shadowExtent: 38,              // was 46
  shadowSnap: 2,                 // metres per snap cell (anti-shimmer)
  shadowMapSize: 2048,
  dust: { count: 700, box: 36, size: 0.09, opacity: 0.35 },
  motes: { count: 120, box: 42, size: 0.4, opacity: 0.24 },
  sandRepeat: 90,
  grassCount: 250,
  pebbleCount: 120,
  oilStainCount: 25,
  // same angles as the turret pads in world/defenses.js (static AO only)
  turretAngles: [0.98, 2.18, 4.10, 5.30],
  turretPadRadius: 9.26,
};
