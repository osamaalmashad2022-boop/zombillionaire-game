// =====================================================================
// Shooting effects (Part 3): pooled muzzle flash + one shared flash
// light, pooled tracer streaks, pooled hit particles, the #hitmarker
// flash and pooled floating damage numbers inside #dmgLayer. Every
// object is created once in initEffects(); shots only reuse them.
// =====================================================================
import * as THREE from 'three';
import { makeCanvasTex } from '../utils/textures.js';
import { TAU, rand } from '../utils/math.js';

const TRACER_COUNT = 24;
const PARTICLE_COUNT = 64;
const NUMBER_COUNT = 32;
const FLASH_COUNT = 3;

const FLASH_TIME = 0.05;
const LIGHT_TIME = 0.06;
const LIGHT_PEAK = 9;
const TRACER_TIME = 0.08;
const PARTICLE_TIME = 0.35;
const NUMBER_TIME = 0.7;
const MARK_TIME = 0.07;
const MARK_KILL_TIME = 0.14;

let scene = null;
let camera = null;

let flashSprites = [];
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

let numbers = [];
let numberCursor = 0;

let markEl = null;
let markT = 0;
let markOn = false;

const _v = new THREE.Vector3();

function makeFlashTexture() {
  return makeCanvasTex(64, 64, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const grd = g.createRadialGradient(cx, cy, 0, cx, cy, 30);
    grd.addColorStop(0, 'rgba(255,250,220,1)');
    grd.addColorStop(0.25, 'rgba(255,200,90,0.9)');
    grd.addColorStop(0.6, 'rgba(255,120,30,0.35)');
    grd.addColorStop(1, 'rgba(255,80,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    // short star spikes
    g.strokeStyle = 'rgba(255,220,140,0.85)';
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

export function initEffects({ scene: sc, camera: cam }) {
  scene = sc;
  camera = cam;

  // ---- muzzle flash sprites + shared flash light ----
  const flashTex = makeFlashTexture();
  flashSprites = [];
  for (let i = 0; i < FLASH_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: flashTex, color: 0xffd28a, transparent: true,
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.renderOrder = 20;
    scene.add(sp);
    flashSprites.push(sp);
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
      color: 0xffe6a0, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(tracerGeo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    tracers.push({ mesh, t: 0 });
  }
  tracerCursor = 0;

  // ---- hit particles (shared geometry, two shared materials) ----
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
}

// ---- individual spawners ----
function spawnTracer(start, end) {
  const dx = end.x - start.x, dy = end.y - start.y, dz = end.z - start.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 0.05) return;
  const tr = tracers[tracerCursor++ % TRACER_COUNT];
  tr.t = TRACER_TIME;
  tr.mesh.visible = true;
  tr.mesh.position.set(start.x + dx * 0.5, start.y + dy * 0.5, start.z + dz * 0.5);
  tr.mesh.lookAt(end.x, end.y, end.z);
  tr.mesh.scale.set(0.016, 0.016, len);
  tr.mesh.material.opacity = 0.85;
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
    const sp = rand(0.6, 2.2);
    p.vx = Math.cos(a) * sp;
    p.vz = Math.sin(a) * sp;
    p.vy = rand(1.0, 2.8);
    p.t = PARTICLE_TIME;
    p.max = PARTICLE_TIME;
    p.size = rand(0.7, 1.3);
    p.mesh.material = Math.random() < 0.35 ? partGreen : partRed;
    p.mesh.rotation.set(rand(0, TAU), rand(0, TAU), 0);
    p.mesh.scale.setScalar(p.size);
    p.mesh.visible = true;
  }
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
  if (!markOn) {
    markOn = true;
    markEl.style.opacity = '1';
  }
}

// Called once per trigger pull with the fireShot() result and the
// current muzzle world position.
export function spawnShotFx({ muzzle, results, anyHit, anyKill }) {
  // muzzle flash: one sprite at a time, random roll + scale
  for (let i = 0; i < flashSprites.length; i++) flashSprites[i].visible = false;
  const sp = flashSprites[flashCursor++ % FLASH_COUNT];
  sp.position.copy(muzzle);
  const sc = rand(0.26, 0.4);
  sp.scale.set(sc, sc, 1);
  sp.material.rotation = rand(0, TAU);
  sp.material.opacity = 1;
  sp.visible = true;
  flashT = FLASH_TIME;

  flashLight.position.copy(muzzle);
  flashLight.intensity = LIGHT_PEAK;
  lightT = LIGHT_TIME;

  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    spawnTracer(muzzle, r.end);
    if (r.hit) {
      spawnParticles(r.point, r.headshot ? 6 : 5);
      spawnNumber(r.point, r.dmg, r.headshot);
    }
  }
  if (anyHit) flashHitmarker(anyKill);
}

export function updateEffects(dt) {
  // flash
  if (flashT > 0) {
    flashT -= dt;
    if (flashT <= 0) {
      for (let i = 0; i < flashSprites.length; i++) flashSprites[i].visible = false;
    } else {
      const k = flashT / FLASH_TIME;
      for (let i = 0; i < flashSprites.length; i++) {
        if (flashSprites[i].visible) flashSprites[i].material.opacity = k;
      }
    }
  }
  // flash light
  if (lightT > 0) {
    lightT -= dt;
    flashLight.intensity = lightT > 0 ? LIGHT_PEAK * (lightT / LIGHT_TIME) : 0;
  }
  // tracers
  for (let i = 0; i < tracers.length; i++) {
    const tr = tracers[i];
    if (tr.t <= 0) continue;
    tr.t -= dt;
    if (tr.t <= 0) {
      tr.t = 0;
      tr.mesh.visible = false;
    } else {
      const k = tr.t / TRACER_TIME;
      tr.mesh.material.opacity = 0.85 * k;
      const w = 0.016 * (0.5 + 0.5 * k);
      tr.mesh.scale.x = w;
      tr.mesh.scale.y = w;
    }
  }
  // hit particles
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
      if (markEl) markEl.style.opacity = '0';
    }
  }
}

export function resetEffects() {
  for (let i = 0; i < flashSprites.length; i++) flashSprites[i].visible = false;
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
  for (let i = 0; i < numbers.length; i++) {
    numbers[i].active = false;
    numbers[i].t = 0;
    numbers[i].el.style.opacity = '0';
  }
  markT = 0;
  markOn = false;
  if (markEl) markEl.style.opacity = '0';
}
