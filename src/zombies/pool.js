// =====================================================================
// Zombie pool and public API for later parts: spawn/release, damage
// (with kill count and death start), pure-math raycast for weapons (Part 3)
// and alive-list helpers for turrets/mortar (Part 4).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { state } from '../state.js';
import { player } from '../player/player.js';
import { audio } from '../audio/audio.js';
import { TAU, rand } from '../utils/math.js';
import { ZOMBIE_TYPES, ZOMBIE_TUNING, Z_SKIN_PALETTES } from './types.js';
import { createZombieModel, applyTypeProportions } from './model.js';

const Z_POOL = [];
const Z_ALIVE = [];
const _free = [];
let _scene = null;
let _ground = null;
let _groanCd = 0;

export const aliveList = Z_ALIVE;

const _ring = { x: 0, z: 0 };

export function initPool({ scene, groundHeight }) {
  _scene = scene;
  _ground = groundHeight || (() => 0);
  Z_ALIVE.length = 0;
  _free.length = 0;
  Z_POOL.length = 0;
  _groanCd = 0;
  for (let i = CFG.poolSize - 1; i >= 0; i--) {
    Z_POOL[i] = createZombieModel(i);
    _free.push(i);
  }
}

export function groundAt(x, z) {
  return _ground ? _ground(x, z) : 0;
}

function nearPlayer(x, z, dist) {
  const dx = x - player.pos.x, dz = z - player.pos.z;
  return dx * dx + dz * dz < dist * dist;
}

export function setZombieShadow(z, on) {
  if (z.shadowOn === on) return;
  z.shadowOn = on;
  const list = z.castMeshes;
  for (let i = 0; i < list.length; i++) list[i].castShadow = on;
}

// Random point on the spawn ring (64-84 m), avoiding the area near the player.
function pickRingPoint() {
  let x = 0, z = 0;
  const min2 = ZOMBIE_TUNING.minSpawnDist * ZOMBIE_TUNING.minSpawnDist;
  for (let tries = 0; tries < 8; tries++) {
    const a = Math.random() * TAU;
    const r = rand(ZOMBIE_TUNING.spawnRingMin, ZOMBIE_TUNING.spawnRingMax);
    x = Math.cos(a) * r;
    z = Math.sin(a) * r;
    const dx = x - player.pos.x, dz = z - player.pos.z;
    if (dx * dx + dz * dz >= min2) break;
  }
  _ring.x = x;
  _ring.z = z;
  return _ring;
}

export function releaseZombie(i) {
  const z = Z_ALIVE[i];
  const last = Z_ALIVE.pop();
  if (i < Z_ALIVE.length) Z_ALIVE[i] = last;
  z.active = false;
  z.alive = false;
  z.dying = false;
  z.root.visible = false;
  if (z.root.parent) z.root.parent.remove(z.root);
  _free.push(z.poolIndex);
}

// spawn(type, x, z, scaling): unknown type falls back to normal; x/z are
// optional (ring spawn). `scaling` is passed only by the wave spawner;
// public spawns use base stats.
export function spawnZombie(type, sx, sz, scaling) {
  if (Z_ALIVE.length >= CFG.maxZombiesAlive || _free.length === 0) return null;
  const def = ZOMBIE_TYPES[type] || ZOMBIE_TYPES.normal;
  const z = Z_POOL[_free.pop()];

  const hpMul = scaling ? scaling.hpMul : 1;
  const speedMul = scaling ? scaling.speedMul : 1;
  const dmgMul = scaling ? scaling.dmgMul : 1;

  z.type = def.key;
  z.def = def;
  z.active = true;
  z.alive = true;
  z.dying = false;
  z.maxHp = Math.max(1, Math.round(def.hp * hpMul));
  z.hp = z.maxHp;
  z.speed = def.speed * speedMul;
  z.dmgPlayer = Math.max(1, Math.round(def.dmgPlayer * dmgMul));
  z.dmgBunker = Math.max(1, Math.round(def.dmgBunker * dmgMul));
  z.atkInterval = def.atkInterval;

  // +-5% height variation
  const varS = 0.95 + Math.random() * 0.1;
  z.scale = def.scale * varS;
  z.radius = 0.45 * z.scale * def.width;
  z.height = 1.8 * z.scale;

  let x = sx, zz = sz;
  if (x === undefined || zz === undefined) {
    const p = pickRingPoint();
    x = p.x;
    zz = p.z;
  }
  z.pos.set(x, groundAt(x, zz), zz);
  z.yaw = Math.atan2(-x, -zz);       // face the bunker at the origin

  z.root.position.copy(z.pos);
  z.root.rotation.set(0, z.yaw, 0);
  z.root.scale.set(z.scale * def.width, z.scale, z.scale * def.width);
  z.root.visible = true;

  // reset the rig
  z.body.position.set(0, 0, 0);
  z.body.rotation.set(0, 0, 0);
  z.armL.rotation.set(0, 0, 0);
  z.armR.rotation.set(0, 0, 0);
  z.legL.rotation.set(0, 0, 0);
  z.legR.rotation.set(0, 0, 0);
  z.jaw.rotation.set(0.08, 0, 0);
  z.headTilt = rand(-0.12, 0.12);
  z.head.rotation.set(rand(-0.05, 0.08), 0, z.headTilt);
  applyTypeProportions(z);

  // skin colour from the type palette; clear any flash
  const palette = Z_SKIN_PALETTES[z.type] || Z_SKIN_PALETTES.normal;
  z.skinMat.color.setHex(palette[(Math.random() * palette.length) | 0]);
  z.skinMat.emissiveIntensity = 0;

  // state / AI / animation fields
  z.phase = Math.random() * TAU;
  z.moveAmt = 0;
  z.seed = Math.random() * 10;
  z.state = 'walk';
  z.attackT = 0;
  z.atkCd = rand(0, 0.4);
  z.struck = false;
  z.target = 'bunker';
  z.retargetT = rand(0, 0.25);
  z.flash = 0;
  z.flinch = 0;
  z.staggerT = 0;
  z.deathT = 0;
  z.moving = false;

  setZombieShadow(z, nearPlayer(x, zz, ZOMBIE_TUNING.shadowDist));
  if (_scene && !z.root.parent) _scene.add(z.root);
  Z_ALIVE.push(z);
  tryGroan(x, zz);
  return z;
}

// damage(z, amount, hitPoint): flash + flinch; returns true only on a kill.
// hitPoint is optional and reserved for Part 3 hit effects.
export function damageZombie(z, amount, hitPoint) {
  if (!z || !z.active || !z.alive || z.dying || !(amount > 0)) return false;
  z.hp -= amount;
  z.flash = 1;
  z.flinch = 1;
  z.skinMat.emissiveIntensity = 1;
  if (z.hp <= 0) {
    z.hp = 0;
    z.alive = false;
    z.dying = true;
    z.state = 'dying';
    z.deathT = 0;
    z.deathRoll = (Math.random() - 0.5) * 0.8;
    z.deathLean = Math.random() < 0.5 ? 1.45 : -1.45;
    z.moving = false;
    state.kills++;
    return true;
  }
  // brief stagger after a non-lethal hit (less for tanks)
  z.staggerT = ZOMBIE_TUNING.flinchTime * (z.type === 'tank' ? 0.4 : 1);
  return false;
}

// ---------- shared groan hook ----------
export function tickGroan(dt) {
  if (_groanCd > 0) _groanCd -= dt;
}

export function tryGroan(x, z) {
  if (_groanCd > 0) return false;
  const dx = x - player.pos.x, dz = z - player.pos.z;
  const d2 = dx * dx + dz * dz;
  if (d2 > ZOMBIE_TUNING.groanRadius * ZOMBIE_TUNING.groanRadius) return false;
  _groanCd = ZOMBIE_TUNING.groanCooldown;
  audio.play('groan', { dist: Math.sqrt(d2) });
  return true;
}

// ---------- pure-math raycast against live zombies (Part 3 weapons) ----------
function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const ocx = cx - ox, ocy = cy - oy, ocz = cz - oz;
  const t = ocx * dx + ocy * dy + ocz * dz;
  if (t < 0) return -1;
  const d2 = ocx * ocx + ocy * ocy + ocz * ocz - t * t;
  const r2 = r * r;
  if (d2 > r2) return -1;
  const th = t - Math.sqrt(r2 - d2);
  return th < 0 ? 0 : th;
}

export function raycastZombies(origin, dir, maxDist) {
  let bestT = maxDist, bestZ = null, bestHead = false;
  const ox = origin.x, oy = origin.y, oz = origin.z;
  const dx = dir.x, dy = dir.y, dz = dir.z;
  for (let i = 0; i < Z_ALIVE.length; i++) {
    const z = Z_ALIVE[i];
    if (!z.alive || z.dying) continue;
    const px = z.pos.x, py = z.pos.y, pz = z.pos.z;
    const ht = raySphere(ox, oy, oz, dx, dy, dz, px, py + z.height * 0.91, pz, 0.2 * z.scale);
    if (ht >= 0 && ht < bestT) {
      bestT = ht;
      bestZ = z;
      bestHead = true;
    }
    const bt = raySphere(ox, oy, oz, dx, dy, dz, px, py + z.height * 0.55, pz, z.radius);
    if (bt >= 0 && bt < bestT) {
      bestT = bt;
      bestZ = z;
      bestHead = false;
    }
  }
  if (!bestZ) return null;
  return {
    zombie: bestZ,
    point: new THREE.Vector3(ox + dx * bestT, oy + dy * bestT, oz + dz * bestT),
    dist: bestT,
    headshot: bestHead,
  };
}

export function forEachAlive(fn) {
  for (let i = 0; i < Z_ALIVE.length; i++) {
    const z = Z_ALIVE[i];
    if (z.alive && !z.dying) fn(z);
  }
}

export function countAlive() {
  let n = 0;
  for (let i = 0; i < Z_ALIVE.length; i++) {
    const z = Z_ALIVE[i];
    if (z.alive && !z.dying) n++;
  }
  return n;
}

export function resetPool() {
  while (Z_ALIVE.length) releaseZombie(Z_ALIVE.length - 1);
  _groanCd = 0;
}
