// =====================================================================
// Procedural zombie animation: walk cycle, attack (windup -> strike ->
// recover), hit flinch and the death fall + sink. No keyframes.
// =====================================================================
import { clamp, lerp, smoothstep } from '../utils/math.js';
import { ZOMBIE_TUNING } from './types.js';

// Walk / attack / flinch pose for one living zombie.
export function animateZombie(z, dt) {
  const def = z.def;

  // blend the walk amplitude from actual movement
  z.moveAmt = lerp(z.moveAmt, z.moving ? 1 : 0, 1 - Math.exp(-10 * dt));
  if (z.moving) z.phase += dt * (1.4 + z.speed * 3.2);

  const amp = z.moveAmt;
  const sw = Math.sin(z.phase);
  const isTank = z.type === 'tank';
  const isFast = z.type === 'fast';

  // ---- walk pose ----
  const legA = sw * def.stride * amp;
  z.legL.rotation.x = legA;
  z.legR.rotation.x = -legA;

  let armLx = -sw * 0.45 * amp - 0.18;
  let armRx = sw * 0.45 * amp - 0.18;
  let bodyX = def.lean - 0.16 * z.flinch;
  let bodyZ = sw * (isTank ? 0.085 : 0.055) * amp;
  let jawX = 0.08 + 0.06 * Math.abs(Math.sin(z.phase * 0.5 + z.seed));
  const bob = Math.abs(Math.cos(z.phase)) * (isTank ? 0.035 : 0.045) * amp;

  // ---- attack pose: windup -> strike -> recover ----
  if (z.state === 'attack') {
    const t = z.attackT;
    const w = def.atkWindup;
    const strike = ZOMBIE_TUNING.attackStrike;
    if (t < w) {
      // arms rise back and up, torso leans back, jaw opens
      const p = smoothstep(0, 1, t / w);
      armLx = lerp(-0.18, -2.55, p);
      armRx = lerp(-0.18, -2.5, p);
      bodyX = def.lean - 0.2 * p;
      jawX = 0.15 + 0.65 * p;
      bodyZ *= 0.3;
    } else if (t < w + strike) {
      // slam down and forward
      const p = (t - w) / strike;
      armLx = lerp(-2.55, -0.45, p);
      armRx = lerp(-2.5, -0.4, p);
      bodyX = def.lean + 0.32 * p;
      jawX = 0.8 - 0.35 * p;
      bodyZ *= 0.3;
    } else {
      // recover to the walk pose
      const p = clamp((t - w - strike) / ZOMBIE_TUNING.attackRecover, 0, 1);
      armLx = lerp(-0.45, -0.18, p);
      armRx = lerp(-0.4, -0.18, p);
      bodyX = lerp(def.lean + 0.32, def.lean, p);
      jawX = lerp(0.45, 0.1, p);
      bodyZ *= 0.3;
    }
  }

  // fast zombies keep their arms slightly forward even when idle
  if (isFast && z.state !== 'attack') {
    armLx -= 0.12 * amp;
    armRx -= 0.12 * amp;
  }

  z.armL.rotation.x = armLx;
  z.armR.rotation.x = armRx;
  z.body.rotation.x = bodyX;
  z.body.rotation.z = bodyZ;
  z.body.position.y = bob;
  z.jaw.rotation.x = jawX;
  z.head.rotation.z = z.headTilt + Math.sin(z.phase + z.seed) * 0.05 * amp;
}

// Death: fall over in a random direction, then sink into the sand.
export function animateDying(z, dt) {
  z.deathT += dt;
  const t = z.deathT;
  const fall = smoothstep(0, 0.55, t);

  z.body.rotation.x = z.deathLean * fall;
  z.body.rotation.z = z.deathRoll * fall;
  z.body.position.y = 0;

  // limbs go limp
  z.legL.rotation.x = 0.18 * fall;
  z.legR.rotation.x = -0.12 * fall;
  z.armL.rotation.x = 0.35 * fall;
  z.armR.rotation.x = 0.2 * fall;
  z.jaw.rotation.x = 0.5 * fall;

  // sink from 0.85 s to 1.35 s, release at 1.4 s
  const sink = 0.9 * clamp((t - 0.85) / 0.5, 0, 1);
  z.root.position.set(z.pos.x, z.pos.y - sink, z.pos.z);
}
