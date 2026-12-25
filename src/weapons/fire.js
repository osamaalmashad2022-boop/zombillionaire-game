// =====================================================================
// Ballistics for Part 3: aim ray from player state, cone spread per
// pellet, hit resolution through the Part 2 zombies API (raycast +
// damage, headshot multiplier) and the small camera recoil kick. No
// world hit detection and no kill counting here (damage() does that).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { player } from '../player/player.js';
import { clamp, TAU } from '../utils/math.js';
import { FIRE_TUNING } from './defs.js';
import { zombies } from '../systems/zombies.js';

const _origin = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

// Eye position (player.pos is at the feet; Part 4 crouch lowers the eye).
export function aimOrigin(out) {
  const eye = player.eyeHeight || CFG.eyeHeight;
  return out.set(player.pos.x, player.pos.y + eye, player.pos.z);
}

// Forward vector from player.yaw / player.pitch (camera rotation order YXZ).
export function aimForward(out) {
  const cp = Math.cos(player.pitch);
  return out.set(-Math.sin(player.yaw) * cp, Math.sin(player.pitch), -Math.cos(player.yaw) * cp);
}

// Effective cone half-angle for the current movement state.
export function computeSpread(def) {
  let s = def.spread;
  if (Math.hypot(player.vel.x, player.vel.z) > 0.6) s += def.moveSpreadPenalty || 0;
  if (player.sprinting) s += def.sprintSpreadPenalty || 0;
  // Part 4: crouch tightens the cone to x0.6
  s *= 1 - (1 - CFG.crouchSpreadMul) * clamp(player.crouchK || 0, 0, 1);
  return s;
}

// Random direction inside a cone of half-angle `spread` around `forward`.
export function spreadDirection(forward, spread, out) {
  _right.crossVectors(forward, UP);
  if (_right.lengthSq() < 1e-6) _right.set(1, 0, 0);
  _right.normalize();
  _up.crossVectors(_right, forward).normalize();

  const ang = spread * Math.sqrt(Math.random());
  const phi = Math.random() * TAU;
  const tan = Math.tan(ang);
  const cx = Math.cos(phi) * tan;
  const sy = Math.sin(phi) * tan;
  out.set(
    forward.x + _right.x * cx + _up.x * sy,
    forward.y + _right.y * cx + _up.y * sy,
    forward.z + _right.z * cx + _up.z * sy
  );
  return out.normalize();
}

// One trigger pull. Returns:
//   { origin, results: [{ hit, end, point?, dmg?, killed?, headshot? }],
//     anyHit, anyHead, anyKill }
// `end` is a fresh Vector3 per pellet: the hit point or origin + dir * range.
export function fireShot(def, spread) {
  aimOrigin(_origin);
  aimForward(_fwd);
  const origin = _origin.clone();
  const results = [];
  let anyHit = false, anyHead = false, anyKill = false;

  const n = clamp(Math.round(def.pellets) || 1, 1, FIRE_TUNING.pelletMax);
  for (let i = 0; i < n; i++) {
    spreadDirection(_fwd, spread, _dir);
    const hit = zombies.raycast(_origin, _dir, def.range);
    if (hit) {
      const dmg = Math.max(1, Math.round(def.damage * (hit.headshot ? def.headMult : 1)));
      const killed = zombies.damage(hit.zombie, dmg, hit.point);
      results.push({ hit: true, end: hit.point, point: hit.point, dmg, killed, headshot: hit.headshot });
      anyHit = true;
      if (hit.headshot) anyHead = true;
      if (killed) anyKill = true;
    } else {
      const end = new THREE.Vector3(
        _origin.x + _dir.x * def.range,
        _origin.y + _dir.y * def.range,
        _origin.z + _dir.z * def.range
      );
      results.push({ hit: false, end });
    }
  }
  return { origin, results, anyHit, anyHead, anyKill };
}

// Small upward camera kick + random side kick. updateCamera applies
// player.pitch / player.yaw every frame.
export function applyRecoil(def) {
  player.pitch = clamp(player.pitch + def.recoilPitch, -FIRE_TUNING.pitchLimit, FIRE_TUNING.pitchLimit);
  player.yaw += (Math.random() - 0.5) * 2 * def.recoilYaw;
}
