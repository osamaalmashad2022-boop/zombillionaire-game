// =====================================================================
// Viewmodel animation (Part 3): idle sway + bob, recoil spring, moving
// weapon parts (slide / bolt / pump), reload choreography (left hand
// leaves the grip to grab the magazine, gun rolls toward the camera),
// swap raise / lower and the aim-down-sights blend to def.adsPos.
// Poses are procedural; no keyframes, no per-frame allocations.
// =====================================================================
import { VIEW_BASE } from './model.js';
import { player } from '../player/player.js';
import { clamp, lerp, smoothstep } from '../utils/math.js';

const SLIDE_TIME = 0.11;  // seconds for the pistol slide cycle
const BOLT_TIME = 0.08;   // seconds for the MG charging handle kick
const PUMP_TIME = 0.55;   // seconds for the shotgun pump cycle
const MAG_DROP = 0.28;    // metres the magazine travels out of the gun

const vm = {
  rec: 0,        // recoil envelope (accumulates on auto fire)
  slideT: 0,     // 1 -> 0
  boltT: 0,      // 1 -> 0
  pumpT: 0,      // 1 -> 0
  rlP: 0,        // smoothed reload progress 0..1
  swayX: 0,
  swayY: 0,
  lastYaw: 0,
  lastPitch: 0,
  time: 0,
};

export function resetVM() {
  vm.rec = 0;
  vm.slideT = 0;
  vm.boltT = 0;
  vm.pumpT = 0;
  vm.rlP = 0;
  vm.swayX = 0;
  vm.swayY = 0;
  vm.time = 0;
  vm.lastYaw = player.yaw;
  vm.lastPitch = player.pitch;
}

// Called once per trigger pull (not per pellet).
export function triggerFireVM(def) {
  vm.rec = Math.min(1.6, vm.rec + 1);
  if (def.id === 'pistol') vm.slideT = 1;
  else if (def.id === 'mg') vm.boltT = 1;
  else if (def.id === 'shotgun') vm.pumpT = 1;
}

// opts: { reloading: boolean, reloadP: 0..1, swapLower: 0..1, adsK: 0..1 }
export function updateVM(dt, viewRoot, rig, def, opts) {
  vm.time += dt;

  // ---- timers ----
  vm.rec *= Math.exp(-def.vmRecover * dt);
  if (vm.rec < 0.001) vm.rec = 0;
  vm.slideT = Math.max(0, vm.slideT - dt / SLIDE_TIME);
  vm.boltT = Math.max(0, vm.boltT - dt / BOLT_TIME);
  vm.pumpT = Math.max(0, vm.pumpT - dt / PUMP_TIME);
  vm.rlP = lerp(vm.rlP, opts.reloading ? clamp(opts.reloadP, 0, 1) : 0, 1 - Math.exp(-22 * dt));

  const p = clamp(vm.rlP, 0, 1);
  const env = smoothstep(0, 0.14, p) * (1 - smoothstep(0.86, 1, p));
  const ads = clamp(opts.adsK || 0, 0, 1);

  // ---- look lag + bob (fades out while aiming) ----
  const dy = player.yaw - vm.lastYaw;
  const dp = player.pitch - vm.lastPitch;
  vm.lastYaw = player.yaw;
  vm.lastPitch = player.pitch;
  const k = 1 - Math.exp(-10 * dt);
  vm.swayX = lerp(vm.swayX, clamp(dy * 9, -0.05, 0.05), k);
  vm.swayY = lerp(vm.swayY, clamp(-dp * 9, -0.04, 0.04), k);

  // Part 4: bob is synced to the camera step cycle (player.bobX / bobY
  // are the same offsets the camera uses), sprint ramp lowers the gun more
  const bobMul = 1 - 0.85 * ads;
  const swayMul = 1 - 0.82 * ads;
  const bobX = player.bobX * 0.44 * bobMul;
  const bobY = Math.max(0, -player.bobY) * 0.36 * bobMul;
  const sprintK = player.sprintK || 0;
  const sprintTilt = sprintK * 0.085;
  const sprintDrop = sprintK * 0.045;
  const breathe = (Math.sin(vm.time * 1.7) * 0.0025 + Math.sin(vm.time * 0.9) * 0.0015) * (1 - 0.8 * ads);

  // ---- recoil ----
  const rec = vm.rec;
  const recBack = def.vmKickBack * rec;
  const recUp = def.vmKickUp * rec;
  const recPitch = def.vmKickPitch * rec;
  const recRoll = def.vmKickRoll * rec;

  // ---- viewRoot pose: base (hip) -> ADS (sights on the crosshair) ----
  const adsPos = def.adsPos || [0, -0.086, -0.35];
  const bx = lerp(VIEW_BASE.x, adsPos[0], ads);
  const by = lerp(VIEW_BASE.y, adsPos[1], ads);
  const bz = lerp(VIEW_BASE.z, adsPos[2], ads);
  const swap = clamp(opts.swapLower || 0, 0, 1);

  viewRoot.position.set(
    bx + (vm.swayX * 0.6 + bobX) * swayMul,
    by + (vm.swayY * 0.5 - bobY + breathe) * swayMul - sprintDrop - swap * 0.34,
    bz + recBack * (0.25 + 0.25 * ads) + swap * 0.04
  );
  viewRoot.rotation.set(
    lerp(VIEW_BASE.rx + vm.swayY * 0.5, 0, ads) - swap * 0.55 + recPitch * 0.35,
    lerp(VIEW_BASE.ry - vm.swayX * 0.8, 0, ads),
    lerp(VIEW_BASE.rz + sprintTilt - player.roll * 0.7, 0, ads) + recRoll * 0.4
  );

  // ---- gun rig pose: recoil kick + reload tilt / roll toward the camera ----
  rig.gun.position.set(
    -0.04 * env,
    -0.09 * env + recUp,
    0.03 * env + recBack
  );
  rig.gun.rotation.set(
    -0.3 * env + recPitch,
    0,
    0.55 * env + recRoll
  );

  // ---- moving parts ----
  const parts = rig.parts;
  if (parts.slide) {
    parts.slide.position.z = 0.05 * Math.min(1, vm.slideT * 2.2);
  }
  if (parts.bolt) {
    const rb = parts.boltRest;
    const back = Math.min(1, vm.boltT * 2.5);
    const rack = p > 0.84 && p < 0.96 ? Math.sin(((p - 0.84) / 0.12) * Math.PI) : 0;
    parts.bolt.position.set(rb.x, rb.y, rb.z + 0.035 * back + 0.035 * rack);
  }

  // pump back offset: 0..1 (fire cycle, or a rack near the end of a reload)
  let pumpBack = 0;
  if (vm.pumpT > 0) {
    const q = 1 - vm.pumpT;
    pumpBack = q < 0.4 ? Math.sin((q / 0.4) * (Math.PI / 2)) : Math.cos(((q - 0.4) / 0.6) * (Math.PI / 2));
  }
  if (p > 0.66 && p < 0.86) pumpBack = Math.max(pumpBack, Math.sin(((p - 0.66) / 0.2) * Math.PI));
  if (parts.pump) {
    const pp = parts.pumpRest;
    parts.pump.position.set(pp.x, pp.y, pp.z + 0.075 * pumpBack);
  }

  // magazine / shell
  let magDY = 0, magDZ = 0, shellVis = false;
  if (p > 0.001) {
    if (parts.isShell) {
      // shotgun: a red shell rises into the receiver
      if (p > 0.16 && p < 0.56) {
        shellVis = true;
        const q = smoothstep(0.16, 0.5, p);
        magDY = lerp(-0.16, 0, q);
        magDZ = lerp(0.05, 0, q);
      }
    } else if (p > 0.12 && p < 0.34) {
      const q = smoothstep(0.12, 0.34, p);
      magDY = -MAG_DROP * q;
      magDZ = 0.05 * q;
    } else if (p >= 0.34 && p < 0.56) {
      magDY = -MAG_DROP;
      magDZ = 0.05;
    } else if (p >= 0.56 && p < 0.82) {
      const q = smoothstep(0.56, 0.82, p);
      magDY = -MAG_DROP * (1 - q);
      magDZ = 0.05 * (1 - q);
    }
  }
  if (parts.mag) {
    const r = parts.magRest;
    parts.mag.position.set(r.x, r.y + magDY, r.z + magDZ);
    if (parts.isShell) parts.mag.visible = shellVis;
  }

  // left hand leaves the grip and rides the magazine out, then back in
  if (parts.leftHand) {
    const lh = parts.leftHand;
    const lr = lh.rest;
    let lx = 0, ly = 0, lz = 0;
    if (p > 0.001) {
      if (p > 0.06 && p < 0.2) {
        const q = smoothstep(0.06, 0.2, p);
        ly = magDY * 0.3 * q;
        lx = -0.02 * q;
      } else if (p >= 0.2 && p < 0.56) {
        ly = magDY * 0.95;
        lx = -0.03;
        lz = magDZ * 0.4;
      } else if (p >= 0.56 && p < 0.84) {
        const q = smoothstep(0.56, 0.84, p);
        ly = magDY * 0.95;
        lx = -0.03 * q;
        lz = magDZ * 0.4;
      }
    }
    lh.group.position.set(lr.x + lx, lr.y + ly, lr.z + lz);
  }
}
