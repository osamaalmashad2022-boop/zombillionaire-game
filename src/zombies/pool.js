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
import {
  ZOMBIE_TYPES, ZOMBIE_TUNING, Z_SKIN_PALETTES,
  Z_SHIRT_PALETTE, Z_PANTS_PALETTE, Z_HAIR_VARIANTS,
} from './types.js';
import {
  createZombieModel, applyTypeProportions, resetZombiePose, setFabricTint, setSkinTint,
} from './model.js';
import { aoDiscTexture, softDiscTexture } from '../utils/textures.js';

const Z_POOL = [];
const Z_ALIVE = [];
const _free = [];
let _scene = null;
let _ground = null;
let _groanCd = 0;

export const aliveList = Z_ALIVE;

const _ring = { x: 0, z: 0 };

// ---------- Part 6: root-level frustum cull + distance LOD ----------
const _cullSphere = new THREE.Sphere();
const _cullCenter = new THREE.Vector3();
const _cullFrustum = new THREE.Frustum();
const _cullProjView = new THREE.Matrix4();
let _zCamera = null;
const LOD_DETAIL_D2 = 45 * 45;   // beyond 45 m hide fingers / ribs / teeth
const LOD_FAR_D2 = 70 * 70;      // beyond 70 m stop jaw / head noise

export function setZombieCamera(cam) {
  _zCamera = cam;
}

// Refresh the camera frustum once per frame before the zombie loop.
export function beginZombieCull() {
  if (!_zCamera) return;
  _zCamera.updateMatrixWorld();
  _cullProjView.multiplyMatrices(_zCamera.projectionMatrix, _zCamera.matrixWorldInverse);
  _cullFrustum.setFromProjectionMatrix(_cullProjView);
}

// One sphere test per zombie root; the cached centre / radius are set at spawn.
export function cullZombie(z) {
  if (!_zCamera) return;
  _cullCenter.set(
    z.root.position.x,
    z.root.position.y + z.cullCY,
    z.root.position.z
  );
  _cullSphere.center.copy(_cullCenter);
  _cullSphere.radius = z.cullRadius;
  z.root.visible = _cullFrustum.intersectsSphere(_cullSphere);
}

// Distance LOD: 0 full, 1 hide small detail parts, 2 also stop head/jaw noise.
export function updateZombieLod(z, d2) {
  const far = d2 > LOD_FAR_D2;
  z.lodFar = far;
  const level = far ? 2 : (d2 > LOD_DETAIL_D2 ? 1 : 0);
  if (z.lodDetail === level) return;
  z.lodDetail = level;
  const detail = level === 0;
  z.handL.visible = detail;
  z.handR.visible = detail;
  z.ribsMesh.visible = detail;
  if (z.teethMesh) z.teethMesh.visible = detail;
}

// ---------- contact shadows + eye halos (one InstancedMesh + one Points) ----------
const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v3 = new THREE.Vector3();
const _s3 = new THREE.Vector3();
const _UP = new THREE.Vector3(0, 1, 0);
const _colS = new THREE.Color();
const SHADOW_DARK = [0.04, 0.028, 0.02];     // linear shadow colour on the ground
const SHADOW_SAND = [0.6, 0.33, 0.18];       // blends toward sand as the body lifts
let _shadowMesh = null;
let _haloPts = null;
let _haloPos = null;

function initBlobs(scene) {
  if (!scene) return;
  if (_shadowMesh) {
    scene.remove(_shadowMesh, _haloPts);
    _shadowMesh.dispose();
    _haloPts.geometry.dispose();
  }

  // soft ellipse under every pooled zombie (always on, even beyond 30 m)
  const plane = new THREE.PlaneGeometry(1, 1);
  plane.rotateX(-Math.PI / 2);
  const smat = new THREE.MeshBasicMaterial({
    map: aoDiscTexture(), transparent: true, opacity: 0.6, depthWrite: false,
    color: 0xffffff, toneMapped: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  _shadowMesh = new THREE.InstancedMesh(plane, smat, CFG.poolSize);
  _shadowMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  _shadowMesh.frustumCulled = false;
  _shadowMesh.renderOrder = 1;
  _shadowMesh.castShadow = false;
  _shadowMesh.receiveShadow = false;
  _m4.makeScale(0, 0, 0);
  _colS.setRGB(SHADOW_DARK[0], SHADOW_DARK[1], SHADOW_DARK[2]);
  for (let i = 0; i < CFG.poolSize; i++) {
    _shadowMesh.setMatrixAt(i, _m4);
    _shadowMesh.setColorAt(i, _colS);
  }
  _shadowMesh.instanceMatrix.needsUpdate = true;
  _shadowMesh.instanceColor.needsUpdate = true;
  scene.add(_shadowMesh);

  // eye glow halos: one additive Points draw for the whole pool (25 m gate)
  const geo = new THREE.BufferGeometry();
  _haloPos = new Float32Array(CFG.poolSize * 3);
  for (let i = 0; i < CFG.poolSize; i++) _haloPos[i * 3 + 1] = -999;
  geo.setAttribute('position', new THREE.BufferAttribute(_haloPos, 3).setUsage(THREE.DynamicDrawUsage));
  const hmat = new THREE.PointsMaterial({
    map: softDiscTexture(), size: 0.5, sizeAttenuation: true,
    transparent: true, opacity: 0.5, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xffd24a, toneMapped: false,
  });
  _haloPts = new THREE.Points(geo, hmat);
  _haloPts.frustumCulled = false;
  _haloPts.renderOrder = 2;
  scene.add(_haloPts);
}

// Per-frame: place the zombie's contact shadow. fade = footprint (1 normal,
// 0 gone), lift = 0..1 lightens the blob when the body is off the ground.
// No allocations: shared matrix / quaternion / vector / colour.
export function updateContactShadow(z, fade, lift) {
  if (!_shadowMesh) return;
  const s = z.radius * 2;
  _v3.set(z.root.position.x, z.root.position.y + 0.03, z.root.position.z);
  _q.setFromAxisAngle(_UP, z.yaw);
  _s3.set(s * 1.0 * fade + 0.0001, 1, s * 1.25 * fade + 0.0001);
  _m4.compose(_v3, _q, _s3);
  _shadowMesh.setMatrixAt(z.poolIndex, _m4);
  const k = lift < 0 ? 0 : (lift > 1 ? 1 : lift);
  _colS.setRGB(
    SHADOW_DARK[0] + (SHADOW_SAND[0] - SHADOW_DARK[0]) * k,
    SHADOW_DARK[1] + (SHADOW_SAND[1] - SHADOW_DARK[1]) * k,
    SHADOW_DARK[2] + (SHADOW_SAND[2] - SHADOW_DARK[2]) * k,
  );
  _shadowMesh.setColorAt(z.poolIndex, _colS);
  _shadowMesh.instanceMatrix.needsUpdate = true;
  _shadowMesh.instanceColor.needsUpdate = true;
}

// Per-frame: eye halo only inside 25 m of the player; others park below ground.
export function updateEyeHalo(z, on) {
  if (!_haloPos) return;
  const i = z.poolIndex * 3;
  if (on) {
    const dx = z.pos.x - player.pos.x, dz = z.pos.z - player.pos.z;
    if (dx * dx + dz * dz <= 625) {
      const sc = z.scale;
      _haloPos[i] = z.pos.x + Math.sin(z.yaw) * 0.14 * sc;
      _haloPos[i + 1] = z.pos.y + 1.74 * sc;
      _haloPos[i + 2] = z.pos.z + Math.cos(z.yaw) * 0.14 * sc;
      _haloPts.geometry.attributes.position.needsUpdate = true;
      return;
    }
  }
  if (_haloPos[i + 1] !== -999) {
    _haloPos[i + 1] = -999;
    _haloPts.geometry.attributes.position.needsUpdate = true;
  }
}

function hideBlob(z) {
  if (_shadowMesh) {
    _m4.makeScale(0, 0, 0);
    _shadowMesh.setMatrixAt(z.poolIndex, _m4);
    _shadowMesh.instanceMatrix.needsUpdate = true;
  }
  if (_haloPos) {
    const i = z.poolIndex * 3;
    if (_haloPos[i + 1] !== -999) {
      _haloPos[i + 1] = -999;
      _haloPts.geometry.attributes.position.needsUpdate = true;
    }
  }
}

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
  initBlobs(scene);
  for (let i = 0; i < Z_POOL.length; i++) hideBlob(Z_POOL[i]);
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
  hideBlob(z);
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

  // +-6% height variation (0.94 .. 1.06)
  const varS = 0.94 + Math.random() * 0.12;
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
  // Part 6: cull sphere computed once per spawn (height / scale are fixed)
  z.cullCY = z.height * 0.5;
  z.cullRadius = z.height * 0.95;
  z.lodDetail = -1;
  z.lodFar = false;

  // reset the rig and apply type silhouette (shared geometry swaps)
  resetZombiePose(z);
  z.hairVariant = (Math.random() * Z_HAIR_VARIANTS) | 0;
  applyTypeProportions(z);

  // ---- per-zombie visual variation (set once here, zero per-frame cost) ----
  setFabricTint(z.shirtMat, Z_SHIRT_PALETTE[(Math.random() * Z_SHIRT_PALETTE.length) | 0]);
  setFabricTint(z.pantsMat, Z_PANTS_PALETTE[(Math.random() * Z_PANTS_PALETTE.length) | 0], 2.4);
  // skin colour from the type palette; clear any flash
  const palette = Z_SKIN_PALETTES[z.type] || Z_SKIN_PALETTES.normal;
  setSkinTint(z.skinMat, palette[(Math.random() * palette.length) | 0]);
  z.skinMat.emissiveIntensity = 0;

  // arm / leg / head personality
  z.broken = Math.random() < 0.28 ? (Math.random() < 0.5 ? -1 : 1) : 0; // -1 left, 1 right
  z.limp = Math.random() < 0.22 ? 1 : 0;
  z.limpSide = Math.random() < 0.5 ? -1 : 1;
  z.headTilt = rand(-0.15, 0.15);
  z.shoulderBase = -rand(def.reachMin, def.reachMax);
  z.armOffL = rand(-0.12, 0.12);
  z.armOffR = rand(-0.12, 0.12);
  z.elbowBase = rand(def.elbowMin, def.elbowMax);
  z.hitSide = 0;

  // state / AI / animation fields
  z.phase = Math.random() * TAU;
  z.moveAmt = 0;
  z.seed = Math.random() * 10;
  z.lollT = Math.random() * 10;
  z.jawT = Math.random() * 10;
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
  z.deathRoll = 0;
  z.deathLean = 1.45;
  z.moving = false;

  setZombieShadow(z, nearPlayer(x, zz, ZOMBIE_TUNING.shadowDist));
  updateContactShadow(z, 1, 0);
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

  // directional flinch: side of the hit in the zombie's local space (+1 right)
  if (hitPoint) {
    const dx = hitPoint.x - z.pos.x, dz = hitPoint.z - z.pos.z;
    const lx = dx * Math.cos(z.yaw) - dz * Math.sin(z.yaw);
    z.hitSide = Math.max(-1, Math.min(1, lx / (z.radius + 0.15)));
  } else {
    z.hitSide = 0;
  }

  if (z.hp <= 0) {
    z.hp = 0;
    z.alive = false;
    z.dying = true;
    z.state = 'dying';
    z.deathT = 0;
    z.deathRoll = (Math.random() - 0.5) * 1.1;
    z.deathLean = Math.random() < 0.5 ? 1.45 : -1.45;
    // random final sprawl pose (read by animateDying)
    z.deathArmL = -0.3 - Math.random() * 2.0;
    z.deathArmR = -0.3 - Math.random() * 2.0;
    z.deathElbowL = -Math.random() * 0.9;
    z.deathElbowR = -Math.random() * 0.9;
    z.deathSpreadL = 0.2 + Math.random() * 0.9;
    z.deathSpreadR = 0.2 + Math.random() * 0.9;
    z.deathLegL = -0.7 + Math.random() * 1.3;
    z.deathLegR = -0.7 + Math.random() * 1.3;
    z.deathKneeL = Math.random() * 0.9;
    z.deathKneeR = Math.random() * 0.9;
    z.deathFootL = (Math.random() - 0.5) * 0.8;
    z.deathFootR = (Math.random() - 0.5) * 0.8;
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
