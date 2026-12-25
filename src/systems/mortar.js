// =====================================================================
// Periodic AoE mortar (Part 4). Level 0 = inactive; levels 1-3 tune
// cooldown / damage / blast radius. When the cooldown is 0 and zombies
// are alive it picks the densest cluster (living zombies within 65 m of
// the emplacement), launches a pooled shell on a parabolic arc (~1.5 s,
// smoke trail) and on impact damages every zombie in the blast radius
// through zombies.damage with distance falloff. Explosions are pooled
// (fireball, sparks, smoke, scorch decal, one shared flash light) with
// camera shake and a throttled sound. No kill counting here.
// =====================================================================
import * as THREE from 'three';
import { player } from '../player/player.js';
import { audio } from '../audio/audio.js';
import { zombies } from './zombies.js';
import { clamp, lerp, rand, TAU } from '../utils/math.js';
import { makeCanvasTex } from '../utils/textures.js';

// tuned per level (index = level - 1)
const TUNE = [
  { cooldown: 6.0, damage: 130, radius: 6.5 },
  { cooldown: 5.5, damage: 180, radius: 7.25 },
  { cooldown: 5.0, damage: 230, radius: 8.0 },
];
const SHELL_FLIGHT = 1.5;
const ARC_HEIGHT = 14;
const RANGE = 65;
const RANGE2 = RANGE * RANGE;
const RETRY = 0.5;

const SHELL_POOL = 2;
const FIREBALL_POOL = 2;
const SCORCH_POOL = 6;
const SPARK_COUNT = 32;
const SMOKE_COUNT = 40;
const SPARKS_PER_BLAST = 18;
const SMOKE_PER_BLAST = 8;

const FIREBALL_TIME = 0.45;
const SCORCH_TIME = 8;
const SPARK_TIME = 0.8;
const LIGHT_TIME = 0.3;
const LIGHT_PEAK = 100;
const SHAKE_RADIUS = 28;
const SHAKE_AMOUNT = 0.7;
const SND_GAP = 0.15;
const HALF_PI = Math.PI / 2;

let lvl = 0;
let cooldownT = 0;
let retryT = 0;
let ready = false;

let scene = null;
let ground = null;
let mortarX = 0, mortarY = 0, mortarZ = 0;
// Part 5 visual only: tube recoil slide on launch (no ballistic change)
let mortarTube = null;
let mortarRest = null;
let mortarAxis = null;
let recoilT = 0;
const RECOIL_TIME = 0.24;
const RECOIL_KICK = 0.14;

let shells = [];
let smoke = [];
let smokeCursor = 0;
let fireballs = [];
let fireballCursor = 0;
let sparks = [];
let sparkCursor = 0;
let scorches = [];
let scorchCursor = 0;
let shellCursor = 0;
let light = null;
let lightT = 0;
let sndT = 0;

const _p = new THREE.Vector3();
const _n = new THREE.Vector3();
const _hitPt = new THREE.Vector3();
const _living = [];
const _blast = { x: 0, y: 0, z: 0, r: 1, r2: 1, dmg: 0 };
let _targetX = 0, _targetZ = 0;

// ---------------- model helpers ----------------
function makeSoftTexture() {
  return makeCanvasTex(64, 64, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grd.addColorStop(0, 'rgba(215,205,195,0.75)');
    grd.addColorStop(0.55, 'rgba(170,160,150,0.4)');
    grd.addColorStop(1, 'rgba(120,110,100,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
}

function buildShell(geo) {
  const g = new THREE.Group();
  // built along +Z so lookAt() points the nose along the flight path
  const body = new THREE.Mesh(geo.cyl, geo.matShell);
  body.rotation.x = HALF_PI;
  body.scale.set(0.18, 0.4, 0.18);
  g.add(body);
  const nose = new THREE.Mesh(geo.cone, geo.matShell);
  nose.rotation.x = HALF_PI;
  nose.position.z = 0.27;
  nose.scale.set(0.18, 0.16, 0.18);
  g.add(nose);
  for (let i = 0; i < 2; i++) {
    const fin = new THREE.Mesh(geo.box, geo.matFin);
    fin.position.z = -0.22;
    fin.rotation.z = i === 0 ? 0 : HALF_PI;
    fin.scale.set(0.02, 0.24, 0.1);
    g.add(fin);
  }
  g.visible = false;
  return g;
}

export function initMortar({ scene: sc, world }) {
  scene = sc;
  ground = world && world.groundHeight ? world.groundHeight : (() => 0);
  const mp = world && world.mortarPos ? world.mortarPos : null;
  mortarX = mp ? mp.x : -5.4;
  mortarY = mp ? mp.y : 0;
  mortarZ = mp ? mp.z : 8.4;
  mortarTube = world && world.mortarTube ? world.mortarTube : null;
  mortarRest = mortarTube && mortarTube.userData.rest ? mortarTube.userData.rest : null;
  mortarAxis = mortarTube && mortarTube.userData.axis ? mortarTube.userData.axis : null;
  recoilT = 0;

  // shared geometries / materials
  const geo = {
    box: new THREE.BoxGeometry(1, 1, 1),
    cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 10),
    cone: new THREE.ConeGeometry(0.5, 1, 10),
    sphere: new THREE.SphereGeometry(1, 16, 12),
    tetra: new THREE.TetrahedronGeometry(0.07),
    disc: new THREE.CircleGeometry(1, 24),
    matShell: new THREE.MeshStandardMaterial({ color: 0x4a4f45, metalness: 0.6, roughness: 0.5 }),
    matFin: new THREE.MeshStandardMaterial({ color: 0xd07a2a, metalness: 0.3, roughness: 0.6 }),
  };

  // pooled shells
  shells = [];
  shellCursor = 0;
  for (let i = 0; i < SHELL_POOL; i++) {
    const group = buildShell(geo);
    scene.add(group);
    shells.push({
      group, active: false, t: 0, dur: SHELL_FLIGHT, trailT: 0,
      from: new THREE.Vector3(), to: new THREE.Vector3(), arcH: ARC_HEIGHT, tune: TUNE[0],
    });
  }

  // pooled smoke puffs (shell trail + explosion smoke)
  smoke = [];
  smokeCursor = 0;
  const smokeTex = makeSoftTexture();
  for (let i = 0; i < SMOKE_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: smokeTex, color: 0xcfc4b8, transparent: true, opacity: 0.5,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    scene.add(sp);
    smoke.push({ sp, active: false, t: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 0.3, s1: 0.9 });
  }

  // pooled fireballs
  fireballs = [];
  fireballCursor = 0;
  for (let i = 0; i < FIREBALL_POOL; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffb24a, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo.sphere, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    fireballs.push({ mesh, active: false, t: 0, max: FIREBALL_TIME, radius: 6.5 });
  }

  // pooled sparks
  sparks = [];
  sparkCursor = 0;
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffc46a });
  for (let i = 0; i < SPARK_COUNT; i++) {
    const mesh = new THREE.Mesh(geo.tetra, sparkMat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    sparks.push({ mesh, active: false, t: 0, vx: 0, vy: 0, vz: 0, size: 1 });
  }

  // pooled scorch decals
  scorches = [];
  scorchCursor = 0;
  for (let i = 0; i < SCORCH_POOL; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x1a120c, transparent: true, opacity: 0.75, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo.disc, mat);
    mesh.rotation.x = -HALF_PI;
    mesh.visible = false;
    mesh.renderOrder = 2;
    scene.add(mesh);
    scorches.push({ mesh, active: false, t: 0 });
  }

  // one shared explosion flash light
  light = new THREE.PointLight(0xffa050, 0, 30, 2);
  scene.add(light);
  lightT = 0;

  ready = true;
  resetMortar();
}

export function level() {
  return lvl;
}

export function upgrade() {
  if (lvl < TUNE.length) lvl++;
  return lvl;
}

export function resetMortar() {
  lvl = 0;
  cooldownT = 0;
  retryT = 0;
  lightT = 0;
  sndT = 0;
  shellCursor = 0;
  recoilT = 0;
  if (mortarTube && mortarRest) mortarTube.position.copy(mortarRest);
  for (let i = 0; i < shells.length; i++) {
    shells[i].active = false;
    shells[i].group.visible = false;
  }
  for (let i = 0; i < smoke.length; i++) {
    smoke[i].active = false;
    smoke[i].sp.visible = false;
  }
  for (let i = 0; i < fireballs.length; i++) {
    fireballs[i].active = false;
    fireballs[i].mesh.visible = false;
  }
  for (let i = 0; i < sparks.length; i++) {
    sparks[i].active = false;
    sparks[i].mesh.visible = false;
  }
  for (let i = 0; i < scorches.length; i++) {
    scorches[i].active = false;
    scorches[i].mesh.visible = false;
  }
  if (light) light.intensity = 0;
}

// ---------------- pooled spawners ----------------
function spawnSmoke(x, y, z, s0, s1, life, up, drift) {
  const m = smoke[smokeCursor++ % SMOKE_COUNT];
  m.active = true;
  m.sp.position.set(x + rand(-0.15, 0.15), y + rand(-0.1, 0.1), z + rand(-0.15, 0.15));
  m.s0 = s0;
  m.s1 = s1;
  m.t = life;
  m.max = life;
  m.vx = rand(-drift, drift);
  m.vy = up;
  m.vz = rand(-drift, drift);
  m.sp.material.opacity = 0.55;
  m.sp.scale.set(s0, s0, 1);
  m.sp.visible = true;
}

function spawnSpark(x, y, z, vx, vy, vz) {
  const s = sparks[sparkCursor++ % SPARK_COUNT];
  s.active = true;
  s.t = SPARK_TIME;
  s.vx = vx;
  s.vy = vy;
  s.vz = vz;
  s.size = rand(0.7, 1.4);
  s.mesh.position.set(x + rand(-0.4, 0.4), y + rand(0.1, 0.6), z + rand(-0.4, 0.4));
  s.mesh.rotation.set(rand(0, TAU), rand(0, TAU), 0);
  s.mesh.scale.setScalar(s.size);
  s.mesh.visible = true;
}

function launch(tune, tx, tz) {
  let s = null;
  for (let i = 0; i < shells.length; i++) {
    if (!shells[i].active) { s = shells[i]; break; }
  }
  if (!s) s = shells[shellCursor++ % shells.length];
  s.active = true;
  s.t = 0;
  s.dur = SHELL_FLIGHT;
  s.tune = tune;
  s.trailT = 0;
  s.from.set(mortarX + 0.46, mortarY + 2.0, mortarZ + 1.02);
  s.to.set(tx, ground(tx, tz), tz);
  // parabola height so the peak is ARC_HEIGHT above the launch point
  s.arcH = Math.max(1, s.from.y + ARC_HEIGHT - (s.from.y + s.to.y) * 0.5);
  s.group.position.copy(s.from);
  s.group.visible = true;
  recoilT = RECOIL_TIME;   // Part 5 visual: kick the tube back
  spawnSmoke(s.from.x, s.from.y, s.from.z, 0.35, 0.9, 0.6, 0.8, 0.3);
}

function blastHit(z) {
  const dx = z.pos.x - _blast.x, dz = z.pos.z - _blast.z;
  const d2 = dx * dx + dz * dz;
  if (d2 > _blast.r2) return;
  const d = Math.sqrt(d2);
  const falloff = lerp(1, 0.45, clamp(d / _blast.r, 0, 1));
  const dmg = Math.max(1, Math.round(_blast.dmg * falloff));
  _hitPt.set(z.pos.x, z.pos.y + z.height * 0.55, z.pos.z);
  zombies.damage(z, dmg, _hitPt);
}

function explode(point, tune) {
  const r = tune.radius;

  // damage every living zombie within the blast radius (XZ distance)
  _blast.x = point.x;
  _blast.y = point.y;
  _blast.z = point.z;
  _blast.r = r;
  _blast.r2 = r * r;
  _blast.dmg = tune.damage;
  zombies.forEachAlive(blastHit);

  // fireball
  const fb = fireballs[fireballCursor++ % FIREBALL_POOL];
  fb.active = true;
  fb.t = FIREBALL_TIME;
  fb.max = FIREBALL_TIME;
  fb.radius = r;
  fb.mesh.position.set(point.x, point.y + 1.2, point.z);
  fb.mesh.scale.setScalar(0.5);
  fb.mesh.material.opacity = 0.9;
  fb.mesh.visible = true;

  // sparks
  for (let i = 0; i < SPARKS_PER_BLAST; i++) {
    const a = Math.random() * TAU;
    const sp = rand(3, 9);
    spawnSpark(point.x, point.y, point.z, Math.cos(a) * sp, rand(4, 10), Math.sin(a) * sp);
  }

  // smoke puffs
  for (let i = 0; i < SMOKE_PER_BLAST; i++) {
    const a = Math.random() * TAU;
    const rr = rand(0.5, r * 0.55);
    spawnSmoke(
      point.x + Math.cos(a) * rr,
      point.y + rand(0.4, 1.6),
      point.z + Math.sin(a) * rr,
      0.7, rand(1.6, 2.6), rand(1.1, 1.8), rand(0.5, 1.2), 0.4
    );
  }

  // scorch decal
  const sc = scorches[scorchCursor++ % SCORCH_POOL];
  sc.active = true;
  sc.t = SCORCH_TIME;
  sc.mesh.position.set(point.x, point.y + 0.05, point.z);
  sc.mesh.scale.set(r, r, 1);
  sc.mesh.material.opacity = 0.75;
  sc.mesh.visible = true;

  // one shared flash light
  if (light) {
    light.position.set(point.x, point.y + 1.5, point.z);
    light.intensity = LIGHT_PEAK;
    lightT = LIGHT_TIME;
  }

  // camera shake + sound
  const pdx = player.pos.x - point.x, pdz = player.pos.z - point.z;
  if (pdx * pdx + pdz * pdz <= SHAKE_RADIUS * SHAKE_RADIUS) {
    player.shake = Math.max(player.shake, SHAKE_AMOUNT);
  }
  if (sndT <= 0) {
    audio.play('explosion');
    sndT = SND_GAP;
  }
}

// ---------------- target picking ----------------
function collectLiving(z) {
  _living.push(z);
}

function pickTarget(radius) {
  _living.length = 0;
  zombies.forEachAlive(collectLiving);
  const n = _living.length;
  if (!n) return false;

  const r2 = radius * radius;
  let best = -1, bestScore = 0;
  for (let i = 0; i < n; i++) {
    const a = _living[i];
    const mx = a.pos.x - mortarX, mz = a.pos.z - mortarZ;
    if (mx * mx + mz * mz > RANGE2) continue;
    let score = 0;
    for (let j = 0; j < n; j++) {
      const b = _living[j];
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
      if (dx * dx + dz * dz <= r2) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  }
  if (best < 0) return false;
  _targetX = _living[best].pos.x;
  _targetZ = _living[best].pos.z;
  return true;
}

// ---------------- per-frame updates ----------------
function updateShells(dt) {
  for (let i = 0; i < shells.length; i++) {
    const s = shells[i];
    if (!s.active) continue;
    s.t += dt / s.dur;
    const tt = Math.min(1, s.t);
    const x = lerp(s.from.x, s.to.x, tt);
    const z = lerp(s.from.z, s.to.z, tt);
    const y = lerp(s.from.y, s.to.y, tt) + 4 * tt * (1 - tt) * s.arcH;
    _p.set(x, y, z);
    s.group.position.copy(_p);

    // orient along the flight path
    const t2 = Math.min(1, tt + 0.02);
    _n.set(
      lerp(s.from.x, s.to.x, t2),
      lerp(s.from.y, s.to.y, t2) + 4 * t2 * (1 - t2) * s.arcH,
      lerp(s.from.z, s.to.z, t2)
    );
    if (_n.distanceToSquared(_p) > 1e-6) s.group.lookAt(_n);

    // smoke trail
    s.trailT -= dt;
    if (s.trailT <= 0) {
      s.trailT = 0.055;
      spawnSmoke(x, y, z, 0.3, 0.85, 0.8, 0.35, 0.25);
    }

    if (s.t >= 1) {
      s.active = false;
      s.group.visible = false;
      explode(s.to, s.tune);
    }
  }
}

function updateFx(dt) {
  if (sndT > 0) sndT -= dt;

  // Part 5 visual only: mortar tube recoil slide (quick kick, slow return)
  if (mortarTube && mortarRest && mortarAxis) {
    if (recoilT > 0) {
      recoilT = Math.max(0, recoilT - dt);
      const q = 1 - recoilT / RECOIL_TIME;
      const d = q < 0.2 ? (q / 0.2) : 1 - (q - 0.2) / 0.8;
      mortarTube.position.copy(mortarRest).addScaledVector(mortarAxis, -RECOIL_KICK * d);
    } else {
      mortarTube.position.copy(mortarRest);
    }
  }

  // light decay
  if (light) {
    if (lightT > 0) {
      lightT -= dt;
      light.intensity = lightT > 0 ? LIGHT_PEAK * (lightT / LIGHT_TIME) : 0;
    }
  }

  // smoke puffs
  for (let i = 0; i < smoke.length; i++) {
    const m = smoke[i];
    if (!m.active) continue;
    m.t -= dt;
    if (m.t <= 0) {
      m.active = false;
      m.sp.visible = false;
      continue;
    }
    m.sp.position.x += m.vx * dt;
    m.sp.position.y += m.vy * dt;
    m.sp.position.z += m.vz * dt;
    const k = 1 - m.t / m.max;
    const sz = lerp(m.s0, m.s1, k);
    m.sp.scale.set(sz, sz, 1);
    m.sp.material.opacity = 0.55 * (m.t / m.max);
  }

  // fireballs
  for (let i = 0; i < fireballs.length; i++) {
    const fb = fireballs[i];
    if (!fb.active) continue;
    fb.t -= dt;
    if (fb.t <= 0) {
      fb.active = false;
      fb.mesh.visible = false;
      continue;
    }
    const k = 1 - fb.t / fb.max;
    fb.mesh.scale.setScalar(0.5 + (fb.radius - 0.5) * Math.sqrt(k));
    fb.mesh.material.opacity = 0.9 * (fb.t / fb.max);
  }

  // sparks
  for (let i = 0; i < sparks.length; i++) {
    const s = sparks[i];
    if (!s.active) continue;
    s.t -= dt;
    if (s.t <= 0) {
      s.active = false;
      s.mesh.visible = false;
      continue;
    }
    s.vy -= 12 * dt;
    s.mesh.position.x += s.vx * dt;
    s.mesh.position.y += s.vy * dt;
    s.mesh.position.z += s.vz * dt;
    s.mesh.scale.setScalar(s.size * (s.t / SPARK_TIME));
  }

  // scorch decals
  for (let i = 0; i < scorches.length; i++) {
    const sc = scorches[i];
    if (!sc.active) continue;
    sc.t -= dt;
    if (sc.t <= 0) {
      sc.active = false;
      sc.mesh.visible = false;
      continue;
    }
    sc.mesh.material.opacity = 0.75 * (sc.t / SCORCH_TIME);
  }
}

export function updateMortar(dt) {
  if (!ready) return;
  updateFx(dt);
  updateShells(dt);
  if (lvl <= 0) return;

  if (cooldownT > 0) cooldownT -= dt;
  if (retryT > 0) retryT -= dt;
  if (cooldownT > 0 || retryT > 0) return;

  const tune = TUNE[lvl - 1];
  if (!pickTarget(tune.radius)) {
    retryT = RETRY;
    return;
  }
  launch(tune, _targetX, _targetZ);
  cooldownT = tune.cooldown;
}
