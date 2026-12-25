// =====================================================================
// Shooting effects (Part 3): crossed-plane muzzle flash + shared light,
// pooled smoke / impact dust / mist sprites, pooled brass + red shell
// casings with a bounce, thin bright tracers, hit chunks, the #hitmarker,
// floating damage numbers, ground / bunker impact dust and the short
// headshot-kill slow motion. Everything is created once in initEffects();
// updateEffects() allocates nothing.
// =====================================================================
import * as THREE from 'three';
import { makeCanvasTex } from '../utils/textures.js';
import { CFG } from '../config.js';
import { player } from '../player/player.js';
import { groundHeight } from '../world/terrain.js';
import { TAU, rand } from '../utils/math.js';
import { FIRE_TUNING } from './defs.js';

const TRACER_COUNT = 24;
const PARTICLE_COUNT = 64;
const NUMBER_COUNT = 32;
const FLASH_COUNT = 3;
const SMOKE_COUNT = 24;
const SHELL_COUNT = 32;

const FLASH_TIME = 0.05;
const LIGHT_TIME = 0.06;
const LIGHT_PEAK = 9;
const TRACER_TIME = 0.055;
const TRACER_WIDTH = 0.008;
const PARTICLE_TIME = 0.35;
const NUMBER_TIME = 0.7;
const MARK_TIME = 0.07;
const MARK_KILL_TIME = 0.14;
const SHELL_TIME = 1.4;

// puff kinds
const K_SMOKE = 0;
const K_DUST = 1;
const K_MIST = 2;

let scene = null;
let camera = null;

let flashRigs = [];
let flashT = 0;
let flashCursor = 0;
let flashLight = null;
let lightT = 0;

let tracers = [];
let tracerCursor = 0;

let particles = [];
let partCursor = 0;
let partRed = null;
let partGreen = null;

let puffs = [];
let puffCursor = 0;

let shells = [];
let shellCursor = 0;

let numbers = [];
let numberCursor = 0;

let markEl = null;
let markT = 0;
let markOn = false;

let slowEnd = 0;
let slowLast = -1e9;

const _v = new THREE.Vector3();
const _imp = { x: 0, y: 0, z: 0 };

// Time scale for the main loop: 0.85 briefly after a headshot kill.
export function getTimeScale() {
  if (typeof performance === 'undefined') return 1;
  return performance.now() < slowEnd ? FIRE_TUNING.slowMoScale : 1;
}

function triggerSlowMo() {
  if (typeof performance === 'undefined') return;
  const now = performance.now();
  if (now - slowLast < FIRE_TUNING.slowMoCooldown * 1000) return;
  slowLast = now;
  slowEnd = now + FIRE_TUNING.slowMoTime * 1000;
}

// ---------- canvas textures ----------
function makeFlashTexture() {
  return makeCanvasTex(64, 64, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const grd = g.createRadialGradient(cx, cy, 0, cx, cy, 30);
    grd.addColorStop(0, 'rgba(255,252,226,1)');
    grd.addColorStop(0.22, 'rgba(255,206,98,0.92)');
    grd.addColorStop(0.55, 'rgba(255,124,34,0.38)');
    grd.addColorStop(1, 'rgba(255,80,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    // short star spikes
    g.strokeStyle = 'rgba(255,226,150,0.85)';
    g.lineWidth = 3;
    g.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + 0.3;
      const r1 = i % 2 ? 24 : 30;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
      g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      g.stroke();
    }
  });
}

function makeSmokeTexture() {
  return makeCanvasTex(64, 64, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const grd = g.createRadialGradient(cx, cy, 0, cx, cy, 31);
    grd.addColorStop(0, 'rgba(255,255,255,0.9)');
    grd.addColorStop(0.4, 'rgba(255,255,255,0.55)');
    grd.addColorStop(0.75, 'rgba(255,255,255,0.2)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    // punch a few soft holes so the puff is not a clean disc
    g.globalCompositeOperation = 'destination-out';
    const holes = [[20, 24, 9], [44, 22, 8], [34, 44, 10], [16, 44, 7], [48, 42, 9]];
    for (let i = 0; i < holes.length; i++) {
      const hx = holes[i][0], hy = holes[i][1], hr = holes[i][2];
      const hg = g.createRadialGradient(hx, hy, 0, hx, hy, hr);
      hg.addColorStop(0, 'rgba(0,0,0,0.55)');
      hg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = hg;
      g.beginPath();
      g.arc(hx, hy, hr, 0, TAU);
      g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  });
}

// ---------- init ----------
export function initEffects({ scene: sc, camera: cam }) {
  scene = sc;
  camera = cam;

  // ---- muzzle flash: 3 pooled rigs of 2 crossed additive planes ----
  const flashTex = makeFlashTexture();
  const planeGeo = new THREE.PlaneGeometry(1, 1);
  flashRigs = [];
  for (let i = 0; i < FLASH_COUNT; i++) {
    const grp = new THREE.Group();
    for (let j = 0; j < 2; j++) {
      const mat = new THREE.MeshBasicMaterial({
        map: flashTex, color: 0xffd28a, transparent: true,
        blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
        side: THREE.DoubleSide, toneMapped: false,
      });
      // two planes crossing at 90 degrees around the view axis
      const m = new THREE.Mesh(planeGeo, mat);
      m.rotation.y = j === 0 ? 0 : Math.PI / 2;
      m.renderOrder = 20;
      m.frustumCulled = false;
      grp.add(m);
    }
    grp.visible = false;
    grp.renderOrder = 20;
    scene.add(grp);
    flashRigs.push(grp);
  }
  flashT = 0;
  flashCursor = 0;

  flashLight = new THREE.PointLight(0xffb060, 0, 9, 2);
  scene.add(flashLight);
  lightT = 0;

  // ---- tracer pool ----
  const tracerGeo = new THREE.BoxGeometry(1, 1, 1);
  tracers = [];
  for (let i = 0; i < TRACER_COUNT; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfff2c4, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(tracerGeo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    tracers.push({ mesh, t: 0 });
  }
  tracerCursor = 0;

  // ---- hit chunks (shared geometry, two shared materials) ----
  const partGeo = new THREE.TetrahedronGeometry(0.04);
  partRed = new THREE.MeshBasicMaterial({ color: 0x7a1d12 });
  partGreen = new THREE.MeshBasicMaterial({ color: 0x2f6b25 });
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const mesh = new THREE.Mesh(partGeo, partRed);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    particles.push({ mesh, vx: 0, vy: 0, vz: 0, t: 0, max: 1, size: 1 });
  }
  partCursor = 0;

  // ---- smoke / dust / mist puffs (shared sprite pool) ----
  const smokeTex = makeSmokeTexture();
  puffs = [];
  for (let i = 0; i < SMOKE_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: smokeTex, transparent: true, opacity: 0, depthWrite: false,
      color: 0xffffff, blending: THREE.NormalBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    scene.add(sp);
    puffs.push({ sp, t: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 0, s1: 0, op: 0, drag: 1.5 });
  }
  puffCursor = 0;

  // ---- shell casings (brass + red shotgun shells) ----
  const shellGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.024, 6);
  shells = [];
  for (let i = 0; i < SHELL_COUNT; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xc09a4a, metalness: 0.8, roughness: 0.35, transparent: true, opacity: 1,
    });
    mat.userData.envIntensity = 0.8;
    const mesh = new THREE.Mesh(shellGeo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    shells.push({
      mesh, t: 0, max: SHELL_TIME, vx: 0, vy: 0, vz: 0,
      sx: 0, sy: 0, sz: 0, bounced: false, groundY: 0, baseScale: 1,
    });
  }
  shellCursor = 0;

  // ---- floating damage number divs (inline styles, no CSS edits) ----
  numbers = [];
  numberCursor = 0;
  const layer = document.getElementById('dmgLayer');
  if (layer) {
    for (let i = 0; i < NUMBER_COUNT; i++) {
      const el = document.createElement('div');
      el.style.cssText =
        'position:absolute;left:0;top:0;transform:translate(-50%,-50%);' +
        'font-weight:bold;font-size:18px;color:#ffe14d;' +
        'text-shadow:0 1px 3px #000,0 0 6px rgba(0,0,0,0.65);' +
        'pointer-events:none;opacity:0;white-space:nowrap;' +
        'will-change:transform,opacity;direction:ltr;';
      layer.appendChild(el);
      numbers.push({ el, t: 0, max: NUMBER_TIME, x: 0, y: 0, rise: 40, head: false, active: false });
    }
  }

  markEl = document.getElementById('hitmarker');
  markT = 0;
  markOn = false;
  slowEnd = 0;
  slowLast = -1e9;
}

// ---------- individual spawners ----------
function spawnTracer(start, end) {
  const dx = end.x - start.x, dy = end.y - start.y, dz = end.z - start.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 0.05) return;
  const tr = tracers[tracerCursor++ % TRACER_COUNT];
  tr.t = TRACER_TIME;
  tr.mesh.visible = true;
  tr.mesh.position.set(start.x + dx * 0.5, start.y + dy * 0.5, start.z + dz * 0.5);
  tr.mesh.lookAt(end.x, end.y, end.z);
  tr.mesh.scale.set(TRACER_WIDTH, TRACER_WIDTH, len);
  tr.mesh.material.opacity = 0.95;
}

function spawnParticles(point, count) {
  for (let i = 0; i < count; i++) {
    const p = particles[partCursor++ % PARTICLE_COUNT];
    p.mesh.position.set(
      point.x + rand(-0.06, 0.06),
      point.y + rand(-0.06, 0.06),
      point.z + rand(-0.06, 0.06)
    );
    const a = Math.random() * TAU;
    const sp = rand(0.6, 2.4);
    p.vx = Math.cos(a) * sp;
    p.vz = Math.sin(a) * sp;
    p.vy = rand(1.0, 3.0);
    p.t = PARTICLE_TIME;
    p.max = PARTICLE_TIME;
    p.size = rand(0.7, 1.3);
    p.mesh.material = Math.random() < 0.35 ? partGreen : partRed;
    p.mesh.rotation.set(rand(0, TAU), rand(0, TAU), 0);
    p.mesh.scale.setScalar(p.size);
    p.mesh.visible = true;
  }
}

function spawnPuff(pos, kind, scale) {
  if (!puffs.length) return;
  const pf = puffs[puffCursor++ % SMOKE_COUNT];
  pf.t = pf.max = kind === K_SMOKE ? 0.55 : (kind === K_DUST ? 0.6 : 0.32);
  pf.vx = rand(-0.25, 0.25);
  pf.vy = kind === K_SMOKE ? rand(0.45, 0.8) : (kind === K_DUST ? rand(0.3, 0.6) : rand(0.1, 0.3));
  pf.vz = rand(-0.25, 0.25);
  pf.s0 = (kind === K_SMOKE ? 0.05 : (kind === K_DUST ? 0.08 : 0.1)) * scale;
  pf.s1 = (kind === K_SMOKE ? 0.4 : (kind === K_DUST ? 0.55 : 0.5)) * scale;
  pf.op = kind === K_SMOKE ? 0.42 : (kind === K_DUST ? 0.55 : 0.62);
  pf.drag = kind === K_MIST ? 2.2 : 1.6;
  pf.sp.position.set(pos.x, pos.y, pos.z);
  pf.sp.material.color.setHex(kind === K_SMOKE ? 0x8a7f72 : (kind === K_DUST ? 0xc29a6a : 0x4a1410));
  pf.sp.material.opacity = pf.op;
  pf.sp.scale.set(pf.s0, pf.s0, 1);
  pf.sp.visible = true;
}

// Part 4: small dust puff at the player's feet on landing.
export function spawnFootDust(x, y, z, scale) {
  if (!puffs.length) return;
  spawnPuff({ x, y: y + 0.04, z }, K_DUST, 0.75 * (scale || 1));
}

function spawnShell(pos, red) {
  if (!shells.length) return;
  const sh = shells[shellCursor++ % SHELL_COUNT];
  sh.t = sh.max = SHELL_TIME;
  sh.bounced = false;
  sh.groundY = player.pos.y + 0.012;
  sh.baseScale = red ? 1.3 : 1;
  sh.mesh.position.set(pos.x, pos.y, pos.z);
  // camera-relative basis (yaw only): right + forward
  const cy = Math.cos(player.yaw), sy = Math.sin(player.yaw);
  const vR = rand(1.6, 2.3), vU = rand(1.1, 1.7), vF = rand(0.2, 0.7);
  sh.vx = cy * vR + (-sy) * vF + player.vel.x;
  sh.vz = (-sy) * vR + (-cy) * vF + player.vel.z;
  sh.vy = vU;
  sh.sx = rand(-10, 10);
  sh.sy = rand(-7, 7);
  sh.sz = rand(-10, 10);
  sh.mesh.rotation.set(rand(0, TAU), rand(0, TAU), rand(0, TAU));
  const m = sh.mesh.material;
  if (red) {
    m.color.setHex(0xa82a1e);
    m.metalness = 0.1;
    m.roughness = 0.55;
  } else {
    m.color.setHex(0xc09a4a);
    m.metalness = 0.8;
    m.roughness = 0.35;
  }
  m.opacity = 1;
  sh.mesh.scale.setScalar(sh.baseScale);
  sh.mesh.visible = true;
}

function spawnNumber(point, dmg, headshot) {
  if (!camera || !numbers.length) return;
  _v.copy(point).project(camera);
  if (_v.z > 1) return; // behind the camera
  if (_v.x < -1.05 || _v.x > 1.05 || _v.y < -1.05 || _v.y > 1.05) return; // off screen
  const x = (_v.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-_v.y * 0.5 + 0.5) * window.innerHeight;
  const n = numbers[numberCursor++ % NUMBER_COUNT];
  n.t = NUMBER_TIME;
  n.max = NUMBER_TIME;
  n.x = x;
  n.y = y;
  n.rise = headshot ? 50 : 40;
  n.active = true;
  n.el.textContent = String(Math.round(dmg));
  if (n.head !== headshot) {
    n.head = headshot;
    n.el.style.fontSize = headshot ? '23px' : '18px';
    n.el.style.color = headshot ? '#ff8a3c' : '#ffe14d';
  }
  n.el.style.opacity = '1';
  n.el.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
}

function flashHitmarker(killed) {
  if (!markEl) return;
  markT = Math.max(markT, killed ? MARK_KILL_TIME : MARK_TIME);
  // Part 6: kill = bigger red X via the .kill class
  if (markEl._kill !== !!killed) {
    markEl._kill = !!killed;
    markEl.classList.toggle('kill', !!killed);
  }
  if (!markOn) {
    markOn = true;
    markEl.style.opacity = '1';
  }
}

// Coarse impact search for missed pellets: ground (dune height) or the
// bunker footprint. Writes into _imp and returns it, or null.
function findImpact(sx, sy, sz, ex, ey, ez) {
  const dx = ex - sx, dy = ey - sy, dz = ez - sz;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 0.5) return null;
  const B = CFG.bunker;
  const hx = B.halfLen + B.radius;
  const hz = B.radius + 0.5;
  const gh0 = groundHeight(sx, sz);
  const startInBunker = Math.abs(sx) < hx && Math.abs(sz) < hz && sy < 4.6 && sy > gh0;
  const steps = Math.min(48, Math.ceil(len / 3));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = sx + dx * t, y = sy + dy * t, z = sz + dz * t;
    const gh = groundHeight(x, z);
    if (y <= gh + 0.03) {
      _imp.x = x;
      _imp.y = gh + 0.02;
      _imp.z = z;
      return _imp;
    }
    if (!startInBunker && Math.abs(x) < hx && Math.abs(z) < hz && y > gh && y < 4.6) {
      _imp.x = x;
      _imp.y = y;
      _imp.z = z;
      return _imp;
    }
  }
  return null;
}

// Called once per trigger pull with the fireShot() result, the current
// muzzle / ejection-port world positions and the weapon id.
export function spawnShotFx({ muzzle, results, anyHit, anyKill, weaponId, eject }) {
  // ---- muzzle flash: crossed planes, random roll + scale ----
  for (let i = 0; i < flashRigs.length; i++) flashRigs[i].visible = false;
  const rig = flashRigs[flashCursor++ % FLASH_COUNT];
  rig.position.copy(muzzle);
  if (camera) rig.quaternion.copy(camera.quaternion);
  rig.rotateZ(rand(0, TAU));
  const sc = rand(0.28, 0.44);
  rig.scale.set(sc, sc, sc);
  for (let i = 0; i < rig.children.length; i++) rig.children[i].material.opacity = 1;
  rig.visible = true;
  flashT = FLASH_TIME;

  flashLight.position.copy(muzzle);
  flashLight.intensity = LIGHT_PEAK;
  lightT = LIGHT_TIME;

  // ---- muzzle smoke + shell casing ----
  spawnPuff(muzzle, K_SMOKE, rand(0.85, 1.15));
  if (eject) spawnShell(eject, weaponId === 'shotgun');

  // ---- pellets ----
  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    spawnTracer(muzzle, r.end);
    if (r.hit) {
      spawnParticles(r.point, r.headshot ? 14 : 5);
      spawnPuff(r.point, K_MIST, r.headshot ? 1.6 : 1);
      spawnNumber(r.point, r.dmg, r.headshot);
    } else {
      const imp = findImpact(muzzle.x, muzzle.y, muzzle.z, r.end.x, r.end.y, r.end.z);
      if (imp) spawnPuff(imp, K_DUST, rand(0.8, 1.15));
    }
  }
  if (anyHit) flashHitmarker(anyKill);

  // headshot kill: brief slow motion (cooldown inside triggerSlowMo)
  if (anyKill) {
    for (let i = 0; i < results.length; i++) {
      if (results[i].hit && results[i].killed && results[i].headshot) {
        triggerSlowMo();
        break;
      }
    }
  }
}

export function updateEffects(dt) {
  // flash
  if (flashT > 0) {
    flashT -= dt;
    if (flashT <= 0) {
      for (let i = 0; i < flashRigs.length; i++) flashRigs[i].visible = false;
    } else {
      const k = flashT / FLASH_TIME;
      for (let i = 0; i < flashRigs.length; i++) {
        const rig = flashRigs[i];
        if (!rig.visible) continue;
        for (let j = 0; j < rig.children.length; j++) rig.children[j].material.opacity = k;
      }
    }
  }
  // flash light
  if (lightT > 0) {
    lightT -= dt;
    flashLight.intensity = lightT > 0 ? LIGHT_PEAK * (lightT / LIGHT_TIME) : 0;
  }
  // tracers (thin, bright, fade fast)
  for (let i = 0; i < tracers.length; i++) {
    const tr = tracers[i];
    if (tr.t <= 0) continue;
    tr.t -= dt;
    if (tr.t <= 0) {
      tr.t = 0;
      tr.mesh.visible = false;
    } else {
      const k = tr.t / TRACER_TIME;
      tr.mesh.material.opacity = 0.95 * k;
      const w = TRACER_WIDTH * (0.55 + 0.45 * k);
      tr.mesh.scale.x = w;
      tr.mesh.scale.y = w;
    }
  }
  // hit chunks
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (p.t <= 0) continue;
    p.t -= dt;
    if (p.t <= 0) {
      p.t = 0;
      p.mesh.visible = false;
      continue;
    }
    p.vy -= 9.5 * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    p.mesh.scale.setScalar(p.size * (p.t / p.max));
  }
  // smoke / dust / mist puffs
  for (let i = 0; i < puffs.length; i++) {
    const pf = puffs[i];
    if (pf.t <= 0) continue;
    pf.t -= dt;
    if (pf.t <= 0) {
      pf.t = 0;
      pf.sp.visible = false;
      continue;
    }
    const k = 1 - pf.t / pf.max;
    const dk = Math.exp(-pf.drag * dt);
    pf.vx *= dk;
    pf.vz *= dk;
    pf.vy = pf.vy * dk + 0.12 * dt;
    pf.sp.position.x += pf.vx * dt;
    pf.sp.position.y += pf.vy * dt;
    pf.sp.position.z += pf.vz * dt;
    const s = pf.s0 + (pf.s1 - pf.s0) * Math.sqrt(k);
    pf.sp.scale.set(s, s, 1);
    const f = 1 - k;
    pf.sp.material.opacity = pf.op * f * f;
  }
  // shell casings
  for (let i = 0; i < shells.length; i++) {
    const sh = shells[i];
    if (sh.t <= 0) continue;
    sh.t -= dt;
    if (sh.t <= 0) {
      sh.t = 0;
      sh.mesh.visible = false;
      continue;
    }
    const m = sh.mesh;
    sh.vy -= 9.5 * dt;
    m.position.x += sh.vx * dt;
    m.position.y += sh.vy * dt;
    m.position.z += sh.vz * dt;
    if (m.position.y <= sh.groundY && sh.vy < 0) {
      m.position.y = sh.groundY;
      if (!sh.bounced) {
        sh.bounced = true;
        sh.vy = -sh.vy * 0.35;
        sh.vx *= 0.55;
        sh.vz *= 0.55;
        sh.sx *= 0.4;
        sh.sy *= 0.4;
        sh.sz *= 0.4;
      } else {
        sh.vy = 0;
        sh.vx *= 0.7;
        sh.vz *= 0.7;
        sh.sx *= 0.7;
        sh.sy *= 0.7;
        sh.sz *= 0.7;
        m.rotation.x += (Math.PI / 2 - (m.rotation.x % Math.PI)) * 0.25; // settle flat
      }
    }
    m.rotation.x += sh.sx * dt;
    m.rotation.y += sh.sy * dt;
    m.rotation.z += sh.sz * dt;
    m.material.opacity = sh.t < 0.3 ? sh.t / 0.3 : 1;
  }
  // floating damage numbers
  for (let i = 0; i < numbers.length; i++) {
    const n = numbers[i];
    if (!n.active) continue;
    n.t -= dt;
    if (n.t <= 0) {
      n.active = false;
      n.el.style.opacity = '0';
      continue;
    }
    const k = 1 - n.t / n.max;
    const y = n.y - n.rise * k;
    n.el.style.transform = `translate(-50%,-50%) translate(${n.x.toFixed(1)}px,${y.toFixed(1)}px)`;
    n.el.style.opacity = n.t < 0.25 ? (n.t / 0.25).toFixed(2) : '1';
  }
  // hitmarker
  if (markOn) {
    markT -= dt;
    if (markT <= 0) {
      markOn = false;
      if (markEl) {
        markEl.style.opacity = '0';
        if (markEl._kill) {
          markEl._kill = false;
          markEl.classList.remove('kill');
        }
      }
    }
  }
}

export function resetEffects() {
  for (let i = 0; i < flashRigs.length; i++) flashRigs[i].visible = false;
  flashT = 0;
  if (flashLight) flashLight.intensity = 0;
  lightT = 0;
  for (let i = 0; i < tracers.length; i++) {
    tracers[i].t = 0;
    tracers[i].mesh.visible = false;
  }
  for (let i = 0; i < particles.length; i++) {
    particles[i].t = 0;
    particles[i].mesh.visible = false;
  }
  for (let i = 0; i < puffs.length; i++) {
    puffs[i].t = 0;
    puffs[i].sp.visible = false;
  }
  for (let i = 0; i < shells.length; i++) {
    shells[i].t = 0;
    shells[i].mesh.visible = false;
  }
  for (let i = 0; i < numbers.length; i++) {
    numbers[i].active = false;
    numbers[i].t = 0;
    numbers[i].el.style.opacity = '0';
  }
  markT = 0;
  markOn = false;
  if (markEl) {
    markEl.style.opacity = '0';
    markEl.classList.remove('kill');
    markEl._kill = false;
  }
  slowEnd = 0;
  slowLast = -1e9;
}
