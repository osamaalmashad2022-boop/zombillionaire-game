// =====================================================================
// Zombie AI: target choice (player under 14 m, else the bunker), steering,
// world collision, light separation (spatial hash), attacks and damage to
// the player and the bunker. Runs inside the Part 2 system update.
// =====================================================================
import { CFG } from '../config.js';
import { state } from '../state.js';
import { player } from '../player/player.js';
import { angleDelta, clamp } from '../utils/math.js';
import { ZOMBIE_TUNING } from './types.js';
import {
  aliveList, releaseZombie, setZombieShadow, groundAt, tickGroan, tryGroan,
  beginZombieCull, cullZombie, updateZombieLod,
} from './pool.js';
import { collideWorld } from '../world/collision.js';
import { animateZombie, animateDying } from './animation.js';

// ---------- separation: spatial hash grid (cell 2 m) with reused arrays ----------
const CELL = 2;
const GRID_MIN = -CFG.mapLimit - 4;
const GRID_W = Math.ceil((CFG.mapLimit * 2 + 8) / CELL) + 1;
const _head = new Int32Array(GRID_W * GRID_W);
const _next = new Int32Array(CFG.poolSize + 1);
const _cellX = new Int16Array(CFG.poolSize + 1);
const _cellZ = new Int16Array(CFG.poolSize + 1);

function cellOf(v) {
  return clamp(Math.floor((v - GRID_MIN) / CELL), 0, GRID_W - 1);
}

function separateZombies() {
  const n = aliveList.length;
  if (n < 2) return;
  _head.fill(-1);

  // insert living zombies into the grid (dying ones are skipped)
  for (let i = 0; i < n; i++) {
    const z = aliveList[i];
    if (z.dying) continue;
    const cx = cellOf(z.pos.x), cz = cellOf(z.pos.z);
    _cellX[i] = cx;
    _cellZ[i] = cz;
    const c = cx * GRID_W + cz;
    _next[i] = _head[c];
    _head[c] = i;
  }

  // push overlapping pairs apart by half the overlap each
  for (let i = 0; i < n; i++) {
    const a = aliveList[i];
    if (a.dying) continue;
    const cx = _cellX[i], cz = _cellZ[i];
    for (let ox = -1; ox <= 1; ox++) {
      const nx = cx + ox;
      if (nx < 0 || nx >= GRID_W) continue;
      for (let oz = -1; oz <= 1; oz++) {
        const nz = cz + oz;
        if (nz < 0 || nz >= GRID_W) continue;
        let j = _head[nx * GRID_W + nz];
        while (j !== -1) {
          if (j > i) {
            const b = aliveList[j];
            if (!b.dying) {
              const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
              const minD = (a.radius + b.radius) * ZOMBIE_TUNING.separation;
              const d2 = dx * dx + dz * dz;
              if (d2 < minD * minD && d2 > 0.0001) {
                const d = Math.sqrt(d2);
                const push = (minD - d) * 0.5;
                const px = dx / d * push, pz = dz / d * push;
                a.pos.x -= px; a.pos.z -= pz;
                b.pos.x += px; b.pos.z += pz;
                a.root.position.x = a.pos.x; a.root.position.z = a.pos.z;
                b.root.position.x = b.pos.x; b.root.position.z = b.pos.z;
              }
            }
          }
          j = _next[j];
        }
      }
    }
  }
}

// ---------- per-frame zombie update ----------
export function updateZombies(dt) {
  tickGroan(dt);
  beginZombieCull();
  const yawK = 1 - Math.exp(-8 * dt);
  const aggro2 = ZOMBIE_TUNING.aggroDist * ZOMBIE_TUNING.aggroDist;
  const shadow2 = ZOMBIE_TUNING.shadowDist * ZOMBIE_TUNING.shadowDist;

  for (let i = aliveList.length - 1; i >= 0; i--) {
    const z = aliveList[i];

    // Part 6: one root sphere frustum test + distance LOD per zombie
    const ldx = z.pos.x - player.pos.x, ldz = z.pos.z - player.pos.z;
    updateZombieLod(z, ldx * ldx + ldz * ldz);
    cullZombie(z);

    // hit flash, flinch and stagger decay
    if (z.flash > 0) {
      z.flash = Math.max(0, z.flash - dt / ZOMBIE_TUNING.hitFlash);
      z.skinMat.emissiveIntensity = z.flash;
    }
    if (z.flinch > 0) z.flinch = Math.max(0, z.flinch - dt / ZOMBIE_TUNING.flinchTime);
    if (z.staggerT > 0) z.staggerT = Math.max(0, z.staggerT - dt);

    // dying: play the fall, give the slot back when finished
    if (z.dying) {
      animateDying(z, dt);
      if (z.deathT >= ZOMBIE_TUNING.deathDuration) releaseZombie(i);
      continue;
    }

    const def = z.def;

    // target + shadow choice every 0.5 s
    z.retargetT -= dt;
    if (z.retargetT <= 0) {
      z.retargetT = ZOMBIE_TUNING.retargetInterval;
      const dpx = player.pos.x - z.pos.x, dpz = player.pos.z - z.pos.z;
      const d2 = dpx * dpx + dpz * dpz;
      z.target = d2 < aggro2 ? 'player' : 'bunker';
      setZombieShadow(z, d2 < shadow2);
    }

    // steering goal, facing and attack range
    let goalX = z.pos.x, goalZ = z.pos.z, hasGoal = false;
    let faceX = 0, faceZ = 0, atkInRange = false;

    if (z.target === 'player') {
      const dx = player.pos.x - z.pos.x, dz = player.pos.z - z.pos.z;
      faceX = dx; faceZ = dz;
      atkInRange = dx * dx + dz * dz <= def.atkReach * def.atkReach;
      if (!atkInRange) { goalX = player.pos.x; goalZ = player.pos.z; hasGoal = true; }
    } else {
      // nearest point on the hangar capsule shell (axis along X) + stand-off
      const B = CFG.bunker;
      const qx = clamp(z.pos.x, -B.halfLen, B.halfLen);
      let nx = z.pos.x - qx, nz = z.pos.z;
      let nl = Math.hypot(nx, nz);
      if (nl < 0.0001) { nx = 0; nz = 1; nl = 1; }
      nx /= nl; nz /= nl;
      const stand = Math.max(B.radius + z.radius + 0.15, B.radius + 0.72);
      goalX = qx + nx * stand;
      goalZ = nz * stand;
      const dg = Math.hypot(goalX - z.pos.x, goalZ - z.pos.z);
      hasGoal = dg > 0.4;
      faceX = -nx; faceZ = -nz;                 // face the shell
      const az = Math.abs(z.pos.z);
      const insideX = Math.abs(z.pos.x) < B.halfLen + 0.4;
      // at the outer stand-off goal, or inside the hangar at the inner wall
      atkInRange = dg <= 0.5 || (insideX && az >= B.wallZ - 0.7 && az <= B.wallZ + 0.05);
    }

    // attack state machine: windup -> strike -> recover
    if (z.atkCd > 0) z.atkCd -= dt;
    const atkTotal = def.atkWindup + ZOMBIE_TUNING.attackStrike + ZOMBIE_TUNING.attackRecover;
    if (z.state === 'attack') {
      z.attackT += dt;
      if (!z.struck && z.attackT >= def.atkWindup) {
        z.struck = true;
        if (z.target === 'player') {
          const dx = player.pos.x - z.pos.x, dz = player.pos.z - z.pos.z;
          const reach = def.atkReach + 0.3;
          if (dx * dx + dz * dz <= reach * reach) {
            state.playerHP = Math.max(0, state.playerHP - z.dmgPlayer);
            player.shake = Math.min(1.4, player.shake + 0.5);
            // Part 4: damage direction for the HUD arc (angle relative to view)
            const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
            const ax = -dx, az = -dz;   // player -> attacker
            const fwd = ax * (-sinY) + az * (-cosY);
            const right = ax * cosY + az * (-sinY);
            player.damageDir = Math.atan2(right, fwd);
            player.damageT = 0.8;
          }
        } else if (atkInRange) {
          state.bunkerHP = Math.max(0, state.bunkerHP - z.dmgBunker);
        }
      }
      if (z.attackT >= atkTotal) {
        z.state = 'walk';
        z.attackT = 0;
        z.atkCd = z.atkInterval;
      }
    } else if (atkInRange && z.atkCd <= 0) {
      z.state = 'attack';
      z.attackT = 0;
      z.struck = false;
      tryGroan(z.pos.x, z.pos.z);
    }

    // movement (stand still while attacking)
    z.moving = false;
    if (z.state !== 'attack' && hasGoal) {
      const dx = goalX - z.pos.x, dz = goalZ - z.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.0001) {
        const stagger = z.staggerT > 0 ? 0.45 : 1;
        const step = Math.min(d, z.speed * stagger * dt);
        const prevZ = z.pos.z;
        z.pos.x += dx / d * step;
        z.pos.z += dz / d * step;
        collideWorld(z.pos, prevZ, z.radius);
        z.moving = true;
        faceX = dx; faceZ = dz;
      }
    }
    z.pos.y = groundAt(z.pos.x, z.pos.z);

    // turn toward the facing direction on the shortest arc
    if (faceX !== 0 || faceZ !== 0) {
      z.yaw += angleDelta(z.yaw, Math.atan2(faceX, faceZ)) * yawK;
    }
    z.root.position.copy(z.pos);
    z.root.rotation.y = z.yaw;

    animateZombie(z, dt);
  }

  separateZombies();
}
