// =====================================================================
// Auto turrets (Part 4): built on the four mounting pads
// (world.turretAnchors). Each turret retargets the nearest living
// zombie within 32 m (~10 Hz total), turns smoothly, fires 9-damage
// hitscan shots every 0.16 s through zombies.damage with pooled tracer
// streaks + muzzle flashes, and sweeps slowly when idle. No kill
// counting here (damage() does that; oil drops come from the death scan).
// =====================================================================
import * as THREE from 'three';
import { player } from '../player/player.js';
import { audio } from '../audio/audio.js';
import { zombies } from './zombies.js';
import { angleDelta, clamp, rand, TAU } from '../utils/math.js';
import { makeCanvasTex } from '../utils/textures.js';

const TURRET = {
  range: 32,
  range2: 32 * 32,
  damage: 9,
  fireInterval: 0.16,
  retargetEvery: 0.2,
  turnRate: 9,
  soundRange: 30,
  soundGap: 0.09,
  tracerLife: 0.07,
  flashLife: 0.045,
};
const TRACER_COUNT = 16;
const FLASH_COUNT = 8;
const HALF_PI = Math.PI / 2;

const turrets = [];
let anchors = [];
let scene = null;
let ready = false;

let geoBox = null;
let geoCyl = null;
let geoSphere = null;
let matMetal = null;
let matDark = null;
let matAccent = null;
let matSensor = null;

let tracers = [];
let flashes = [];
let tracerCursor = 0;
let flashCursor = 0;
let soundT = 0;

const _hit = new THREE.Vector3();
const _mz = new THREE.Vector3();

function part(parent, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, geo = null, shadow = false) {
  const m = new THREE.Mesh(geo || geoBox, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.set(rx, ry, rz);
  m.castShadow = shadow;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function makeFlashTexture() {
  return makeCanvasTex(32, 32, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grd.addColorStop(0, 'rgba(255,250,220,1)');
    grd.addColorStop(0.35, 'rgba(255,200,90,0.85)');
    grd.addColorStop(1, 'rgba(255,90,20,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
}

export function initTurrets({ scene: sc, world }) {
  scene = sc;
  anchors = world && world.turretAnchors ? world.turretAnchors : [];

  geoBox = new THREE.BoxGeometry(1, 1, 1);
  geoCyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
  geoSphere = new THREE.SphereGeometry(0.5, 8, 6);
  matMetal = new THREE.MeshStandardMaterial({ color: 0x3b4148, metalness: 0.72, roughness: 0.42 });
  matDark = new THREE.MeshStandardMaterial({ color: 0x1d2024, metalness: 0.35, roughness: 0.7 });
  matAccent = new THREE.MeshStandardMaterial({
    color: 0xc9782a, metalness: 0.3, roughness: 0.55,
    emissive: 0x2a1504, emissiveIntensity: 0.5,
  });
  matSensor = new THREE.MeshStandardMaterial({
    color: 0x3a1210, emissive: 0xff3b2a, emissiveIntensity: 1.2, roughness: 0.4,
  });

  // pooled tracer streaks + muzzle flash sprites
  tracers = [];
  tracerCursor = 0;
  for (let i = 0; i < TRACER_COUNT; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe6a0, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geoBox, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    tracers.push({ mesh, t: 0 });
  }

  flashes = [];
  flashCursor = 0;
  const flashTex = makeFlashTexture();
  for (let i = 0; i < FLASH_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: flashTex, color: 0xffd28a, transparent: true,
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.renderOrder = 15;
    scene.add(sp);
    flashes.push(sp);
  }

  turrets.length = 0;
  soundT = 0;
  ready = true;
}

function restYawFor(anchor) {
  // face away from the bunker (origin)
  return Math.atan2(-anchor.x, -anchor.z);
}

function buildTurret(anchor) {
  const root = new THREE.Group();
  root.position.copy(anchor);

  // base drum + neck
  part(root, matMetal, 0, 0.12, 0, 0.4, 0.24, 0.4, 0, 0, 0, geoCyl, true);
  part(root, matDark, 0, 0.3, 0, 0.2, 0.18, 0.2, 0, 0, 0, geoCyl, false);

  // swivel head: yaw group -> pitch group -> body, armour, barrels, ammo, sensor
  const yawG = new THREE.Group();
  yawG.position.set(0, 0.56, 0);
  root.add(yawG);
  const pitchG = new THREE.Group();
  yawG.add(pitchG);

  part(pitchG, matMetal, 0, 0, 0.02, 0.42, 0.3, 0.5, 0, 0, 0, geoBox, true);      // body
  part(pitchG, matDark, 0, 0.17, 0.02, 0.34, 0.06, 0.42);                         // top plate
  part(pitchG, matDark, 0.235, -0.02, 0.02, 0.06, 0.24, 0.38);                    // left plate
  part(pitchG, matDark, -0.235, -0.02, 0.02, 0.06, 0.24, 0.38);                   // right plate
  part(pitchG, matDark, 0.105, 0.02, -0.48, 0.075, 0.62, 0.075, HALF_PI, 0, 0, geoCyl, true);  // barrel R
  part(pitchG, matDark, -0.105, 0.02, -0.48, 0.075, 0.62, 0.075, HALF_PI, 0, 0, geoCyl, true); // barrel L
  part(pitchG, matAccent, 0.105, 0.02, -0.79, 0.1, 0.07, 0.1, HALF_PI, 0, 0, geoCyl, false);   // muzzle brake R
  part(pitchG, matAccent, -0.105, 0.02, -0.79, 0.1, 0.07, 0.1, HALF_PI, 0, 0, geoCyl, false);  // muzzle brake L
  part(pitchG, matDark, 0.32, -0.1, 0.12, 0.16, 0.24, 0.3, 0, 0, 0, geoBox, true); // ammo box
  part(pitchG, matAccent, 0.25, 0.06, 0.06, 0.03, 0.06, 0.14);                    // belt hint
  part(pitchG, matMetal, -0.14, 0.25, 0.1, 0.03, 0.22, 0.03);                     // antenna
  part(pitchG, matSensor, -0.14, 0.37, 0.1, 0.055, 0.055, 0.055, 0, 0, 0, geoSphere); // sensor light

  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.02, -0.84);
  pitchG.add(muzzle);

  const restYaw = restYawFor(anchor);
  yawG.rotation.y = restYaw;

  scene.add(root);
  return {
    root, yawG, pitchG, muzzle,
    pos: anchor.clone(),
    yaw: restYaw,
    pitch: 0,
    restYaw,
    target: null,
    retargetT: Math.random() * TURRET.retargetEvery,
    fireT: 0,
  };
}

export function addTurret() {
  if (!ready || !scene || turrets.length >= maxTurrets()) return false;
  const anchor = anchors[turrets.length];
  if (!anchor) return false;
  turrets.push(buildTurret(anchor));
  return true;
}

export function countTurrets() {
  return turrets.length;
}

export function maxTurrets() {
  return Math.min(4, anchors ? anchors.length : 0);
}

export function resetTurrets() {
  for (let i = 0; i < turrets.length; i++) {
    const root = turrets[i].root;
    if (root.parent) root.parent.remove(root);
  }
  turrets.length = 0;
  for (let i = 0; i < tracers.length; i++) {
    tracers[i].t = 0;
    tracers[i].mesh.visible = false;
  }
  for (let i = 0; i < flashes.length; i++) {
    flashes[i].visible = false;
    flashes[i]._t = 0;
  }
  tracerCursor = 0;
  flashCursor = 0;
  soundT = 0;
}

// ---------------- targeting + effects ----------------
const _scan = { tx: 0, tz: 0, best: null, bestD: 0 };

function scanNearest(z) {
  const dx = z.pos.x - _scan.tx, dz = z.pos.z - _scan.tz;
  const d2 = dx * dx + dz * dz;
  if (d2 < _scan.bestD) {
    _scan.bestD = d2;
    _scan.best = z;
  }
}

function findTarget(t) {
  _scan.tx = t.pos.x;
  _scan.tz = t.pos.z;
  _scan.best = null;
  _scan.bestD = TURRET.range2;
  zombies.forEachAlive(scanNearest);
  return _scan.best;
}

function spawnTracer(start, end) {
  const dx = end.x - start.x, dy = end.y - start.y, dz = end.z - start.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 0.05) return;
  const tr = tracers[tracerCursor++ % TRACER_COUNT];
  tr.t = TURRET.tracerLife;
  tr.mesh.visible = true;
  tr.mesh.position.set(start.x + dx * 0.5, start.y + dy * 0.5, start.z + dz * 0.5);
  tr.mesh.lookAt(end.x, end.y, end.z);
  tr.mesh.scale.set(0.013, 0.013, len);
  tr.mesh.material.opacity = 0.85;
}

function spawnFlash(p) {
  const sp = flashes[flashCursor++ % FLASH_COUNT];
  sp.position.copy(p);
  const s = rand(0.16, 0.26);
  sp.scale.set(s, s, 1);
  sp.material.rotation = rand(0, TAU);
  sp.material.opacity = 1;
  sp.visible = true;
  sp._t = TURRET.flashLife;
}

function updateTurretFx(dt) {
  for (let i = 0; i < tracers.length; i++) {
    const tr = tracers[i];
    if (tr.t <= 0) continue;
    tr.t -= dt;
    if (tr.t <= 0) {
      tr.t = 0;
      tr.mesh.visible = false;
    } else {
      tr.mesh.material.opacity = 0.85 * (tr.t / TURRET.tracerLife);
    }
  }
  for (let i = 0; i < flashes.length; i++) {
    const sp = flashes[i];
    if (!sp.visible) continue;
    sp._t -= dt;
    if (sp._t <= 0) {
      sp.visible = false;
    } else {
      sp.material.opacity = sp._t / TURRET.flashLife;
    }
  }
}

export function updateTurrets(dt) {
  updateTurretFx(dt);
  if (!turrets.length) return;
  if (soundT > 0) soundT -= dt;
  const px = player.pos.x, pz = player.pos.z;
  const snd2 = TURRET.soundRange * TURRET.soundRange;

  for (let i = 0; i < turrets.length; i++) {
    const t = turrets[i];

    // retarget on a staggered timer
    t.retargetT -= dt;
    if (t.retargetT <= 0) {
      t.retargetT = TURRET.retargetEvery;
      t.target = findTarget(t);
    }

    // validate the current target
    let z = t.target;
    if (z && (!z.active || !z.alive || z.dying)) z = null;
    if (!z) t.target = null;

    // wanted aim
    let wantYaw = t.restYaw, wantPitch = 0, hasTarget = false;
    let chestY = 0;
    if (z) {
      const dx = z.pos.x - t.pos.x, dz = z.pos.z - t.pos.z;
      const hd = Math.hypot(dx, dz);
      if (hd <= TURRET.range) {
        hasTarget = true;
        chestY = z.pos.y + z.height * 0.55;
        wantYaw = Math.atan2(-dx, -dz);
        wantPitch = clamp(Math.atan2(chestY - (t.pos.y + 0.58), Math.max(0.1, hd)), -0.9, 1.1);
      } else {
        z = null;
        t.target = null;
      }
    }

    // smooth turn (shortest yaw path)
    const k = 1 - Math.exp(-TURRET.turnRate * dt);
    t.yaw += angleDelta(t.yaw, wantYaw) * k;
    t.pitch += (wantPitch - t.pitch) * k;
    t.yawG.rotation.y = t.yaw;
    t.pitchG.rotation.x = t.pitch;

    if (!hasTarget) {
      t.fireT = 0;
      continue;
    }

    // fire
    t.fireT -= dt;
    if (t.fireT <= 0) {
      t.fireT = TURRET.fireInterval;
      _hit.set(z.pos.x, chestY, z.pos.z);
      zombies.damage(z, TURRET.damage, _hit);
      t.muzzle.getWorldPosition(_mz);
      spawnTracer(_mz, _hit);
      spawnFlash(_mz);
      if (soundT <= 0) {
        const pdx = px - t.pos.x, pdz = pz - t.pos.z;
        if (pdx * pdx + pdz * pdz <= snd2) {
          audio.play('turret');
          soundT = TURRET.soundGap;
        }
      }
    }
  }
}
