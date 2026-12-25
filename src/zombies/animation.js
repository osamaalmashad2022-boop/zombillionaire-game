// =====================================================================
// Procedural zombie animation (Part 2). Phase-driven walk with reaching
// arms, knees / ankles, spine hunch + counter twist, head loll, irregular
// jaw chomp; attack keeps windup -> strike -> recover timing with a torso
// lunge, head snap and claw swipe; directional hit flinch; death fall with
// random limb sprawl, one small bounce, 2.2 s on the ground, 1 s sink.
// No per-frame allocations: scalar math only.
// =====================================================================
import { clamp, lerp, smoothstep } from '../utils/math.js';
import { ZOMBIE_TUNING } from './types.js';
import { updateContactShadow, updateEyeHalo } from './pool.js';

const TAU = Math.PI * 2;
const ATTACK_STRIKE = ZOMBIE_TUNING.attackStrike;
const ATTACK_RECOVER = ZOMBIE_TUNING.attackRecover;
const DEATH_FALL = 0.62;        // tip over
const DEATH_LAND = 0.62;        // bounce starts
const DEATH_BOUNCE_END = 0.88;  // settled on the ground
const SINK_START = 2.2;         // lies still until here
const SINK_TIME = 1.0;          // then sinks for 1 s (total 3.2 = deathDuration)

// Walk / attack / flinch pose for one living zombie.
export function animateZombie(z, dt) {
  const def = z.def;
  const isTank = z.type === 'tank';
  const isFast = z.type === 'fast';

  // ---- locomotion: phase rate from real ground speed / stride length ----
  const moving = z.moving;
  const stagger = z.staggerT > 0 ? 0.45 : 1;
  const groundSpeed = moving ? z.speed * stagger : 0;
  const cycleLen = def.cycleLen * z.scale;          // world metres per cycle
  if (groundSpeed > 0.01) {
    z.phase += dt * TAU * groundSpeed / cycleLen;
  } else if (z.state !== 'attack') {
    z.phase += dt * 2.2;                            // blocked: shuffle in place
  }
  const ampTarget = moving ? 1 : (z.state === 'attack' ? 0 : 0.4);
  z.moveAmt = lerp(z.moveAmt, ampTarget, 1 - Math.exp(-9 * dt));
  const amp = z.moveAmt;

  const ph = z.phase;
  const sw = Math.sin(ph);                          // left leg forward (+)
  const cw = Math.cos(ph);
  const seed = z.seed;

  // ---- legs: hip swing, knee flex on the swing, ankle / toe roll ----
  const limpL = z.limp ? (z.limpSide < 0 ? 0.45 : 1.05) : 1;
  const limpR = z.limp ? (z.limpSide > 0 ? 0.45 : 1.05) : 1;
  const stride = def.stride * amp;
  const hipL = -sw * stride * limpL;
  const hipR = sw * stride * limpR;
  const kneeBase = isTank ? 0.1 : 0.06;
  const bend = (isTank ? 0.7 : 0.9) * amp;
  const sL = cw > 0 ? cw : 0;                       // left leg passing forward
  const sR = cw < 0 ? -cw : 0;                      // right leg passing forward
  const kneeL = kneeBase + bend * sL * sL * (3 - 2 * sL) * (z.limp && z.limpSide < 0 ? 0.5 : 1);
  const kneeR = kneeBase + bend * sR * sR * (3 - 2 * sR) * (z.limp && z.limpSide > 0 ? 0.5 : 1);
  const pushL = sw < 0 ? -sw : 0;                   // toe-off on the back leg
  const pushR = sw > 0 ? sw : 0;
  z.legL.rotation.x = hipL;
  z.legR.rotation.x = hipR;
  z.kneeL.rotation.x = kneeL;
  z.kneeR.rotation.x = kneeR;
  z.footL.rotation.x = clamp(-(hipL + kneeL) * 0.8 + 0.5 * amp * pushL, -0.65, 0.65);
  z.footR.rotation.x = clamp(-(hipR + kneeR) * 0.8 + 0.5 * amp * pushR, -0.65, 0.65);

  // limp: one shortened side and a body dip on the bad leg
  const limpStep = z.limp ? (z.limpSide < 0 ? sw : -sw) : 0;
  const limpDip = z.limp ? amp * (0.035 + 0.06 * (limpStep > 0 ? limpStep : 0)) : 0;

  // ---- arms: reach forward, elbows bent, hands clawing ----
  const reach = z.shoulderBase;                     // -1.15 .. -1.45 per zombie / type
  const elbow = -z.elbowBase;                       // -0.25 .. -0.6
  const bobL = Math.sin(ph + Math.PI) * 0.16 * amp;
  const bobR = Math.sin(ph) * 0.16 * amp;
  let armLx = reach + z.armOffL + bobL;
  let armRx = reach + z.armOffR + bobR;
  let armLy = 0, armRy = 0;
  let armLz = -def.armSpread - Math.sin(ph + 0.5) * 0.05 * amp;
  let armRz = def.armSpread + Math.sin(ph + 0.5) * 0.05 * amp;
  let elbowLx = elbow + Math.sin(ph + Math.PI + 0.7) * 0.1 * amp;
  let elbowRx = elbow + Math.sin(ph + 0.7) * 0.1 * amp;
  let handLx = -(0.35 + 0.35 * Math.sin(ph * 2 + seed));
  let handRx = -(0.35 + 0.35 * Math.sin(ph * 2 + seed + 2.1));
  if (isFast) { armLx -= 0.08; armRx -= 0.08; }
  if (isTank) { armLx += 0.08; armRx += 0.08; }

  // broken arm: hangs, elbow locked, swings passively with the steps
  if (z.broken < 0) {
    armLx = -0.22 + Math.sin(ph - 0.5) * 0.2 * amp;
    armLy = 0.08; armLz = -0.16;
    elbowLx = -0.22;
    handLx = 0.15 + Math.sin(ph + seed) * 0.08;
  } else if (z.broken > 0) {
    armRx = -0.22 + Math.sin(ph - 0.5 + Math.PI) * 0.2 * amp;
    armRy = -0.08; armRz = 0.16;
    elbowRx = -0.22;
    handRx = 0.15 + Math.sin(ph + seed + 1.3) * 0.08;
  }

  // ---- spine, twist, head loll, irregular jaw chomp ----
  // Part 6 LOD: beyond 70 m freeze the head loll / jaw chomp timers.
  const farLod = z.lodFar === true;
  if (!farLod) {
    z.lollT += dt;
    z.jawT += dt;
  }
  const hunch = def.hunch;
  let bodyX = def.lean * 0.5 + hunch;
  let bodyY = sw * 0.12 * amp;                      // torso twist with the stride
  let bodyZ = sw * def.bodyRoll * amp;
  let bodyYPos = -amp * def.bob * (0.5 - 0.5 * Math.cos(2 * ph)) - limpDip;
  let bodyZPos = 0;
  let headX = (isFast ? 0.18 : 0.04) + (farLod ? 0 : Math.sin(z.lollT * 0.9 + seed * 0.7) * 0.05);
  let headY = -bodyY * 0.8;                         // head counters the torso twist
  let headZ = z.headTilt + Math.sin(ph * 0.5 + seed) * 0.07 * amp
    + (farLod ? 0 : Math.sin(z.lollT * 1.3 + seed * 1.7) * 0.06);
  let jawX = 0.07 + (farLod ? 0 :
    0.10 * Math.max(0, Math.sin(z.jawT * 3.1 + seed))
    + 0.07 * Math.max(0, Math.sin(z.jawT * 4.9 + seed * 2.3 + 1.1)));

  // ---- attack: windup -> strike (lunge + head snap + claw arc) -> recover ----
  if (z.state === 'attack') {
    const t = z.attackT;
    const w = def.atkWindup;
    if (t < w) {
      const p = smoothstep(0, 1, t / w);
      armLx = lerp(armLx, -2.35, p);
      armRx = lerp(armRx, -2.3, p);
      armLy = lerp(armLy, 0.3, p);
      armRy = lerp(armRy, -0.3, p);
      armLz = lerp(armLz, -0.3, p);
      armRz = lerp(armRz, 0.3, p);
      elbowLx = lerp(elbowLx, -0.85, p);
      elbowRx = lerp(elbowRx, -0.8, p);
      bodyX = def.lean * 0.5 + hunch - 0.22 * p;    // lean back
      bodyY = lerp(bodyY, 0.16, p);                 // wind up the torso
      bodyZ *= 0.3;
      bodyZPos = -0.04 * p;
      headX = lerp(headX, -0.2, p);
      jawX = 0.15 + 0.65 * p;
    } else if (t < w + ATTACK_STRIKE) {
      const p = (t - w) / ATTACK_STRIKE;
      const e = p * p;
      armLx = lerp(-2.35, -0.55, e);
      armRx = lerp(-2.3, -0.45, e);
      armLy = lerp(0.3, -0.45, p);                  // horizontal claw swipe
      armRy = lerp(-0.3, 0.45, p);
      armLz = lerp(-0.3, 0.22, p);                  // arms cross slightly
      armRz = lerp(0.3, -0.22, p);
      elbowLx = lerp(-0.85, -0.1, e);
      elbowRx = lerp(-0.8, -0.1, e);
      handLx = -0.7;
      handRx = -0.7;
      bodyX = def.lean * 0.5 + hunch + 0.36 * e;    // torso lunge
      bodyY = lerp(0.16, -0.18, e);
      bodyZPos = 0.13 * e;
      headX = lerp(-0.2, 0.3, e);                   // head snap
      jawX = 0.8 - 0.55 * e;
    } else {
      const p = clamp((t - w - ATTACK_STRIKE) / ATTACK_RECOVER, 0, 1);
      const back = smoothstep(0, 0.45, p) * (1 - smoothstep(0.5, 1, p));
      armLx = lerp(-0.55, reach + z.armOffL + bobL, p);
      armRx = lerp(-0.45, reach + z.armOffR + bobR, p);
      armLy = lerp(-0.45, 0, p);
      armRy = lerp(0.45, 0, p);
      armLz = lerp(0.22, -def.armSpread, p);
      armRz = lerp(-0.22, def.armSpread, p);
      elbowLx = lerp(-0.1, elbowLx, p);
      elbowRx = lerp(-0.1, elbowRx, p);
      bodyX = lerp(def.lean * 0.5 + hunch + 0.36, def.lean * 0.5 + hunch, p) - 0.08 * back;
      bodyY = lerp(-0.18, 0, p);
      bodyZPos = lerp(0.13, 0, p) - 0.08 * back;   // stagger step back
      headX = lerp(0.3, isFast ? 0.18 : 0.04, p);
      jawX = lerp(0.25, jawX, p);
    }
    // the broken arm stays passive through the attack
    if (z.broken < 0) {
      armLx = -0.22 + Math.sin(ph - 0.5) * 0.2 * amp - 0.2 * Math.sin(t * 6);
      armLy = 0.08; armLz = -0.16; elbowLx = -0.22; handLx = 0.15;
    } else if (z.broken > 0) {
      armRx = -0.22 + Math.sin(ph - 0.5 + Math.PI) * 0.2 * amp - 0.2 * Math.sin(t * 6);
      armRy = -0.08; armRz = 0.16; elbowRx = -0.22; handRx = 0.15;
    }
  }

  // ---- hit flinch: twist away from the hit side, head snap ----
  if (z.flinch > 0) {
    const f = z.flinch;
    const side = z.hitSide !== 0 ? z.hitSide : (seed > 5 ? 0.35 : -0.35);
    bodyX -= 0.24 * f;
    bodyY -= side * 0.2 * f;
    bodyZ += side * 0.26 * f;
    bodyZPos -= 0.05 * f;
    headX -= 0.32 * f;
    headZ += side * 0.24 * f;
    armLx -= 0.2 * f;
    armRx -= 0.2 * f;
  }

  z.body.rotation.x = bodyX;
  z.body.rotation.y = bodyY;
  z.body.rotation.z = bodyZ;
  z.body.position.y = bodyYPos;
  z.body.position.z = bodyZPos;
  z.head.rotation.x = headX;
  z.head.rotation.y = headY;
  z.head.rotation.z = headZ;
  z.jaw.rotation.x = jawX;
  z.armL.rotation.set(armLx, armLy, armLz);
  z.armR.rotation.set(armRx, armRy, armRz);
  z.elbowL.rotation.x = elbowLx;
  z.elbowR.rotation.x = elbowRx;
  z.handL.rotation.x = handLx;
  z.handR.rotation.x = handRx;

  // pooled contact shadow always on; eye halo only inside 25 m
  updateContactShadow(z, 1, 0);
  updateEyeHalo(z, true);
}

// Death: fall with limb sprawl, one small bounce, lie 2.2 s, sink 1 s.
export function animateDying(z, dt) {
  z.deathT += dt;
  const t = z.deathT;

  const fallT = clamp(t / DEATH_FALL, 0, 1);
  const fall = fallT * fallT;                       // accelerate into the ground
  let bounce = 0;
  if (t > DEATH_LAND && t < DEATH_BOUNCE_END) {
    const bt = (t - DEATH_LAND) / (DEATH_BOUNCE_END - DEATH_LAND);
    bounce = Math.sin(bt * Math.PI) * 0.09;
  }
  const settle = smoothstep(DEATH_LAND, DEATH_BOUNCE_END, t);
  const sprawl = smoothstep(DEATH_FALL * 0.55, DEATH_BOUNCE_END, t);

  z.body.rotation.x = z.deathLean * (fall - bounce * 0.4);
  z.body.rotation.y = 0;
  z.body.rotation.z = z.deathRoll * fall;
  z.body.position.y = bounce;
  z.body.position.z = 0;

  z.armL.rotation.set(lerp(-1.3, z.deathArmL, sprawl), 0, lerp(-0.12, -z.deathSpreadL, sprawl));
  z.armR.rotation.set(lerp(-1.3, z.deathArmR, sprawl), 0, lerp(0.12, z.deathSpreadR, sprawl));
  z.elbowL.rotation.x = lerp(-0.4, z.deathElbowL, sprawl);
  z.elbowR.rotation.x = lerp(-0.4, z.deathElbowR, sprawl);
  z.handL.rotation.x = -0.15 - 0.2 * sprawl;
  z.handR.rotation.x = -0.15 - 0.2 * sprawl;
  z.legL.rotation.x = lerp(0, z.deathLegL, sprawl);
  z.legR.rotation.x = lerp(0, z.deathLegR, sprawl);
  z.kneeL.rotation.x = lerp(0.1, z.deathKneeL, sprawl);
  z.kneeR.rotation.x = lerp(0.1, z.deathKneeR, sprawl);
  z.footL.rotation.x = lerp(0, z.deathFootL, sprawl);
  z.footR.rotation.x = lerp(0, z.deathFootR, sprawl);
  z.head.rotation.set(lerp(0, 0.25 * (z.deathLean > 0 ? 1 : -1), sprawl), 0, z.headTilt + z.deathRoll * 0.4);
  z.jaw.rotation.x = 0.12 + 0.5 * sprawl;

  // lie still until 2.2 s, then sink over 1 s (release at 3.2 s, no pop-out)
  const sinkU = clamp((t - SINK_START) / SINK_TIME, 0, 1);
  const sink = 1.05 * sinkU * sinkU * (3 - 2 * sinkU);
  z.root.position.set(z.pos.x, z.pos.y - sink, z.pos.z);

  // contact shadow fades out with the sink; halo off
  updateContactShadow(z, 1 - sinkU, bounce > 0 ? 0.55 : Math.min(0.35, settle * 0.25));
  updateEyeHalo(z, false);
}
