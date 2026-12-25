// =====================================================================
// First-person movement (Parts 4): WASD/arrows, Shift sprint with a
// 0.25 s ramp, Ctrl/C crouch, Space jump with gravity, coyote time and
// jump buffer, separate acceleration and friction, strafe/backpedal
// slowdown, strafe lean, critically damped ground follow, step-cycle
// head-bob tied to distance travelled and sprint FOV.
// Collision rules and map limits are unchanged (world/collision.js).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { player } from './player.js';
import { keys, mouse } from './controls.js';
import { clamp, lerp, smoothstep, TAU } from '../utils/math.js';
import { groundHeight } from '../world/terrain.js';
import { collideWorld } from '../world/collision.js';
import { FIRE_TUNING } from '../weapons/defs.js';
import { audio } from '../audio/audio.js';
import { spawnFootDust } from '../weapons/effects.js';

const _wish = new THREE.Vector3();
const _next = { x: 0, z: 0 };
const _spring = { x: 0, v: 0 };

// Exact critically damped spring step (no overshoot, stable at any dt).
function damped(cur, vel, target, omega, dt) {
  const x = cur - target;
  const e = Math.exp(-omega * dt);
  const a = vel + omega * x;
  _spring.x = target + (x + a * dt) * e;
  _spring.v = (vel - omega * a * dt) * e;
  return _spring;
}

// Asymmetric step curve: t in 0..1 within one step. Quick dip after the
// foot plant (first 16% of the step), slow rise for the rest.
function stepCurve(t) {
  if (t < 0.16) return Math.sin((t / 0.16) * Math.PI * 0.5);
  return Math.cos(((t - 0.16) / 0.84) * Math.PI * 0.5);
}

// Crouch release: stand only when the head fits under the bunker roof.
// Outdoors there is no ceiling, so this is always true there.
function hasHeadroom() {
  const B = CFG.bunker;
  if (Math.abs(player.pos.x) < B.halfLen && Math.abs(player.pos.z) < B.radius) {
    const ceiling = Math.sqrt(Math.max(0, B.radius * B.radius - player.pos.z * player.pos.z));
    return player.pos.y + CFG.eyeHeight + 0.05 < ceiling;
  }
  return true;
}

function footstep() {
  // TODO(audio): audio.js has no step(surface) yet; hook stays silent.
  if (typeof audio.step === 'function') audio.step('sand');
}

function onLand(impact) {
  const f = clamp(impact / CFG.jumpVel, 0.35, 1);
  player.landDip = -CFG.landingDip * f;
  player.landDipV = 0;
  // landing thud hook (audio.js has no 'land' case yet; play() no-ops safely)
  if (typeof audio.thud === 'function') audio.thud(impact);
  else if (typeof audio.play === 'function') audio.play('land'); // TODO(audio): add a 'land' thud
  // dust puff at the feet when the effects pool is ready
  spawnFootDust(player.pos.x, player.pos.y, player.pos.z, f);
}

let prevSprint = false;

// Reset motion state for a new run (called on restart).
export function resetPlayerMotion() {
  player.vy = 0;
  player.grounded = true;
  player.coyoteT = 0;
  player.jumpBufT = 0;
  player.groundV = 0;
  player.landDip = 0;
  player.landDipV = 0;
  player.crouching = false;
  player.crouchK = 0;
  player.eyeHeight = CFG.eyeHeight;
  player.sprintK = 0;
  player.sprintBreakT = 0;
  player.sprinting = false;
  player.roll = 0;
  player.bobPhase = 0;
  player.bobAmp = 0;
  player.bobX = 0;
  player.bobY = 0;
  player.bobRoll = 0;
  player.stepSide = 1;
  player.damageT = 0;
  player.damageDir = 0;
  prevSprint = false;
}

export function updatePlayer(dt) {
  // ---- crouch: Ctrl or C hold, smooth eye height 1.7 -> 1.15 ----
  const crouchKey = !!(keys.ControlLeft || keys.ControlRight || keys.KeyC);
  if (crouchKey) player.crouching = true;
  else if (player.crouching && hasHeadroom()) player.crouching = false;
  const crouchTarget = player.crouching ? 1 : 0;
  player.crouchK = lerp(player.crouchK, crouchTarget, 1 - Math.exp(-12 * dt));
  if (Math.abs(player.crouchK - crouchTarget) < 0.001) player.crouchK = crouchTarget;
  player.eyeHeight = lerp(CFG.eyeHeight, CFG.crouchEyeHeight, player.crouchK);

  // ---- input direction (forward = (-sinY, -cosY), right = (cosY, -sinY)) ----
  const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
  const s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  _wish.set(-sinY * f + cosY * s, 0, -cosY * f - sinY * s);
  const hasInput = _wish.lengthSq() > 0.0001;
  if (hasInput) _wish.normalize();

  // ---- sprint: forward-ish only, 0.25 s ramp in/out, broken by firing ----
  if (player.sprintBreakT > 0) player.sprintBreakT = Math.max(0, player.sprintBreakT - dt);
  const shift = !!(keys.ShiftLeft || keys.ShiftRight);
  const canSprint = hasInput && shift && f > CFG.sprintMinForward
    && !player.crouching && player.adsK < 0.5 && player.sprintBreakT <= 0;
  player.sprinting = canSprint;
  const sprintTarget = canSprint ? 1 : 0;
  const rampStep = dt / CFG.sprintRamp;
  if (player.sprintK < sprintTarget) player.sprintK = Math.min(sprintTarget, player.sprintK + rampStep);
  else if (player.sprintK > sprintTarget) player.sprintK = Math.max(sprintTarget, player.sprintK - rampStep);
  if (player.sprinting !== prevSprint) {
    prevSprint = player.sprinting;
    // TODO(audio): no sprint breathing loop yet; hook stays silent.
    if (typeof audio.breath === 'function') audio.breath(player.sprinting);
  }
  const sprintEase = smoothstep(0, 1, player.sprintK);

  // ---- speed multipliers: ADS, crouch x0.5, strafe/backpedal x0.82 ----
  const adsMul = 1 - (1 - FIRE_TUNING.adsSpeed) * clamp(player.adsK, 0, 1);
  const crouchMul = 1 - (1 - CFG.crouchSpeedMul) * player.crouchK;
  const dirMul = (f < 0 || s !== 0) ? CFG.strafeSpeedMul : 1;
  const moveSpeed = lerp(CFG.walkSpeed, CFG.sprintSpeed, sprintEase) * adsMul * crouchMul * dirMul;

  // ---- jump buffering, coyote time and take-off ----
  if (player.jumpBufT > 0) player.jumpBufT = Math.max(0, player.jumpBufT - dt);
  if (player.grounded) player.coyoteT = CFG.coyoteTime;
  else if (player.coyoteT > 0) player.coyoteT = Math.max(0, player.coyoteT - dt);

  if (player.jumpBufT > 0 && (player.grounded || player.coyoteT > 0) && player.adsK < 0.5 && !mouse.right) {
    player.vy = CFG.jumpVel;
    player.grounded = false;
    player.coyoteT = 0;
    player.jumpBufT = 0;
    player.groundV = 0;
  }

  // ---- horizontal velocity: ground accel 18 / friction 22, air control 0.35 ----
  if (player.grounded) {
    if (hasInput) {
      const k = 1 - Math.exp(-CFG.accel * dt);
      player.vel.x = lerp(player.vel.x, _wish.x * moveSpeed, k);
      player.vel.z = lerp(player.vel.z, _wish.z * moveSpeed, k);
    } else {
      const sp = Math.hypot(player.vel.x, player.vel.z);
      if (sp > 0.0001) {
        const ns = Math.max(0, sp - CFG.friction * dt);
        const k = ns / sp;
        player.vel.x *= k;
        player.vel.z *= k;
      } else {
        player.vel.x = 0;
        player.vel.z = 0;
      }
    }
  } else if (hasInput) {
    const k = 1 - Math.exp(-CFG.accel * CFG.airControl * dt);
    player.vel.x = lerp(player.vel.x, _wish.x * moveSpeed, k);
    player.vel.z = lerp(player.vel.z, _wish.z * moveSpeed, k);
  }

  // ---- horizontal move + world collision (rules unchanged) ----
  const prevX = player.pos.x, prevZ = player.pos.z;
  _next.x = prevX + player.vel.x * dt;
  _next.z = prevZ + player.vel.z * dt;
  collideWorld(_next, prevZ, CFG.playerRadius);
  if (dt > 0) {
    player.vel.x = ((_next.x - prevX) / dt) * 0.6 + player.vel.x * 0.4;
    player.vel.z = ((_next.z - prevZ) / dt) * 0.6 + player.vel.z * 0.4;
  }
  player.pos.x = _next.x;
  player.pos.z = _next.z;
  const moved = Math.hypot(player.pos.x - prevX, player.pos.z - prevZ);

  // ---- vertical: critically damped ground follow, gravity and landing ----
  const gh = groundHeight(player.pos.x, player.pos.z);
  if (player.grounded) {
    if (player.pos.y - gh > 0.5) {
      // walked off a crest: start falling, coyote timer is already running
      player.grounded = false;
      player.vy = 0;
      player.groundV = 0;
    } else {
      const sp = damped(player.pos.y, player.groundV, gh, CFG.groundFollow, dt);
      player.pos.y = sp.x;
      player.groundV = sp.v;
      player.vy = 0;
    }
  }
  if (!player.grounded) {
    player.vy += CFG.gravity * dt;
    player.pos.y += player.vy * dt;
    if (player.pos.y <= gh && player.vy <= 0) {
      const impact = -player.vy;
      player.pos.y = gh;
      player.vy = 0;
      player.groundV = 0;
      player.grounded = true;
      if (impact > 1.5) onLand(impact);
    }
  }

  // landing dip spring back (~0.18 s settle, no overshoot)
  if (player.landDip !== 0 || player.landDipV !== 0) {
    const omega = 4.6 / Math.max(0.05, CFG.landingDipTime);
    const sp = damped(player.landDip, player.landDipV, 0, omega, dt);
    player.landDip = sp.x;
    player.landDipV = sp.v;
    if (Math.abs(player.landDip) < 0.0002 && Math.abs(player.landDipV) < 0.002) {
      player.landDip = 0;
      player.landDipV = 0;
    }
  }

  // ---- direction-change lean toward strafe (max 0.02 rad) ----
  const strafeInput = clamp(s, -1, 1);
  const targetRoll = -strafeInput * CFG.rollMax;
  player.roll = lerp(player.roll, targetRoll, 1 - Math.exp(-9 * dt));

  // ---- step-cycle head-bob tied to distance travelled ----
  const groundSpeed = dt > 0 ? moved / dt : 0;
  const moving = player.grounded && groundSpeed > 0.4;
  const stride = lerp(CFG.strideWalk, CFG.strideSprint, sprintEase);
  if (moving) {
    let ph = player.bobPhase + (TAU * moved) / stride;
    while (ph >= TAU) {
      ph -= TAU;
      player.stepSide = -player.stepSide;
      footstep();
    }
    player.bobPhase = ph;
  }
  const bobTarget = moving ? 1 : 0;
  player.bobAmp = lerp(player.bobAmp, bobTarget, 1 - Math.exp(-9 * dt));
  const adsBob = 1 - (1 - CFG.bobAdsMul) * clamp(player.adsK, 0, 1);
  const crouchBob = 1 - (1 - CFG.bobCrouchMul) * player.crouchK;
  const bobScale = player.bobAmp * adsBob * crouchBob;
  const ampV = lerp(CFG.bobAmpWalk, CFG.bobAmpSprint, sprintEase) * bobScale;
  const stepT = player.bobPhase / TAU;
  const ratio = ampV / CFG.bobAmpWalk;
  player.bobY = -ampV * stepCurve(stepT);
  const sway = Math.sin(stepT * Math.PI) * CFG.bobSway * ratio * player.stepSide;
  player.bobX = sway;
  player.bobRoll = -(sway / CFG.bobSway) * CFG.bobRoll;

  // ---- sprint FOV 72 -> 80 (eased; weapons may override while ADS) ----
  const targetFov = CFG.fovBase + (CFG.fovSprint - CFG.fovBase) * sprintEase;
  player.fov = lerp(player.fov, targetFov, 1 - Math.exp(-10 * dt));

  // ---- HUD damage indicator timer (0.8 s) ----
  if (player.damageT > 0) player.damageT = Math.max(0, player.damageT - dt);
}
