// =====================================================================
// Oil drops (Part 5 visuals): a pooled set of glossy black oil blobs
// (squashed sphere, roughness 0.15, green rim via emissive 0.25), a
// smaller soft glow, a pooled drip-trail sprite while a drop flies to
// the player, and a pooled splash ring on collect. Death detection,
// magnet drift and tank fill (state.oil) are unchanged.
// =====================================================================
import * as THREE from 'three';
import { state } from '../state.js';
import { player } from '../player/player.js';
import { audio } from '../audio/audio.js';
import { zombies } from '../systems/zombies.js';
import { TAU } from '../utils/math.js';
import { makeCanvasTex } from '../utils/textures.js';
import { OIL_PER_KILL, OIL_FALLBACK, OIL_TUNING } from './defs.js';

const TRAIL_COUNT = 40;
const RING_COUNT = 8;
const TRAIL_LIFE = 0.34;
const RING_LIFE = 0.4;
const GLOW_SIZE = OIL_TUNING.glowSize * 0.62;
const TRAIL_EVERY = 0.045;

const drops = [];
let cursor = 0;
let ground = null;
let ready = false;

let trails = [];
let trailCursor = 0;
let rings = [];
let ringCursor = 0;

export function initOil({ scene, groundHeight }) {
  ground = groundHeight || (() => 0);

  // glossy black blob with a faint green rim
  const blobGeo = new THREE.SphereGeometry(0.24, 12, 10);
  const blobMat = new THREE.MeshStandardMaterial({
    color: 0x0c120d,
    emissive: 0x2f9a3a,
    emissiveIntensity: 0.25,
    roughness: 0.15,
    metalness: 0.25,
  });
  blobMat.envMapIntensity = 1.2;
  blobMat.userData.envIntensity = 1.2;

  // smaller, softer glow (readability, not neon)
  const glowTex = makeCanvasTex(64, 64, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grd.addColorStop(0, 'rgba(160,220,130,0.65)');
    grd.addColorStop(0.4, 'rgba(90,190,90,0.3)');
    grd.addColorStop(1, 'rgba(40,120,50,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0x9fd890,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });

  drops.length = 0;
  for (let i = 0; i < OIL_TUNING.poolSize; i++) {
    const group = new THREE.Group();
    const blob = new THREE.Mesh(blobGeo, blobMat);
    blob.scale.set(1.15, 0.76 + Math.random() * 0.12, 1.15);
    blob.position.y = 0.1;
    blob.castShadow = true;
    group.add(blob);
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(GLOW_SIZE, GLOW_SIZE, 1);
    glow.position.y = 0.1;
    group.add(glow);
    group.visible = false;
    scene.add(group);
    drops.push({
      group, blob, active: false, amount: 0, x: 0, z: 0, age: 0, phase: 0, trailT: 0,
    });
  }
  cursor = 0;

  // pooled drip-trail sprites (dark drop with a green rim)
  const trailTex = makeCanvasTex(48, 48, (g, w, h) => {
    const cx = w / 2, cy = h / 2;
    const grd = g.createRadialGradient(cx, cy, 0, cx, cy, cx);
    grd.addColorStop(0, 'rgba(10,14,10,0.95)');
    grd.addColorStop(0.45, 'rgba(22,32,18,0.85)');
    grd.addColorStop(0.72, 'rgba(70,170,70,0.55)');
    grd.addColorStop(1, 'rgba(40,140,50,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(cx, cy, cx, 0, TAU);
    g.fill();
  });
  trails = [];
  trailCursor = 0;
  for (let i = 0; i < TRAIL_COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: trailTex, transparent: true, opacity: 0, depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.2, 0.2, 1);
    sp.visible = false;
    scene.add(sp);
    trails.push({ sp, t: 0, max: TRAIL_LIFE });
  }

  // pooled splash rings on collect
  const ringGeo = new THREE.RingGeometry(0.52, 0.68, 20);
  ringGeo.rotateX(-Math.PI / 2);
  rings = [];
  ringCursor = 0;
  for (let i = 0; i < RING_COUNT; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2d6b2a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    mesh.renderOrder = 3;
    scene.add(mesh);
    rings.push({ mesh, t: 0, max: RING_LIFE });
  }

  ready = true;
  resetOil();
}

export function resetOil() {
  cursor = 0;
  for (let i = 0; i < drops.length; i++) {
    const d = drops[i];
    d.active = false;
    d.amount = 0;
    d.trailT = 0;
    d.group.visible = false;
  }
  for (let i = 0; i < trails.length; i++) {
    trails[i].t = 0;
    trails[i].sp.visible = false;
  }
  for (let i = 0; i < rings.length; i++) {
    rings[i].t = 0;
    rings[i].mesh.visible = false;
  }
  trailCursor = 0;
  ringCursor = 0;
}

function spawnDrop(x, z, amount) {
  if (!ready || !drops.length) return;
  // reuse an inactive drop first, else overwrite the oldest (FIFO cursor)
  let d = null;
  for (let i = 0; i < drops.length; i++) {
    const k = (cursor + i) % drops.length;
    if (!drops[k].active) {
      d = drops[k];
      cursor = (k + 1) % drops.length;
      break;
    }
  }
  if (!d) {
    d = drops[cursor];
    cursor = (cursor + 1) % drops.length;
  }
  const y = ground(x, z);
  d.active = true;
  d.amount = amount;
  d.x = x;
  d.z = z;
  d.age = 0;
  d.phase = Math.random() * TAU;
  d.trailT = 0;
  d.group.visible = true;
  d.group.position.set(x, y + 0.28, z);
}

function spawnTrail(x, y, z) {
  if (!trails.length) return;
  const tr = trails[trailCursor++ % TRAIL_COUNT];
  tr.t = tr.max;
  tr.sp.position.set(x, y, z);
  tr.sp.scale.set(0.2, 0.28, 1);
  tr.sp.material.opacity = 0.85;
  tr.sp.visible = true;
}

function spawnRing(x, y, z) {
  if (!rings.length) return;
  const r = rings[ringCursor++ % RING_COUNT];
  r.t = r.max;
  r.mesh.position.set(x, y + 0.04, z);
  r.mesh.scale.setScalar(0.45);
  r.mesh.material.opacity = 0.8;
  r.mesh.visible = true;
}

function updateFx(dt) {
  for (let i = 0; i < trails.length; i++) {
    const tr = trails[i];
    if (tr.t <= 0) continue;
    tr.t -= dt;
    if (tr.t <= 0) {
      tr.t = 0;
      tr.sp.visible = false;
      continue;
    }
    const k = tr.t / tr.max;
    tr.sp.material.opacity = 0.85 * k;
    // shrink as the drip thins out
    const s = 0.2 * (0.55 + 0.45 * k);
    tr.sp.scale.set(s, s * 1.3, 1);
  }
  for (let i = 0; i < rings.length; i++) {
    const r = rings[i];
    if (r.t <= 0) continue;
    r.t -= dt;
    if (r.t <= 0) {
      r.t = 0;
      r.mesh.visible = false;
      continue;
    }
    const k = 1 - r.t / r.max;
    const sc = 0.45 + k * 1.15;
    r.mesh.scale.set(sc, 1, sc);
    r.mesh.material.opacity = 0.8 * (1 - k);
  }
}

// Scans aliveList for new deaths (all damage sources).
function scanDeaths() {
  const list = zombies.aliveList;
  for (let i = 0; i < list.length; i++) {
    const z = list[i];
    if (!z.active) continue;
    if (z.dying) {
      if (!z._oilMark) {
        z._oilMark = true;
        spawnDrop(z.pos.x, z.pos.z, OIL_PER_KILL[z.type] || OIL_FALLBACK);
      }
    } else if (z._oilMark) {
      z._oilMark = false;
    }
  }
}

export function updateDrops(dt) {
  if (!ready) return;
  scanDeaths();
  updateFx(dt);

  const px = player.pos.x, pz = player.pos.z;
  const magnet2 = OIL_TUNING.magnetRadius * OIL_TUNING.magnetRadius;
  const pick2 = OIL_TUNING.pickupRadius * OIL_TUNING.pickupRadius;

  for (let i = 0; i < drops.length; i++) {
    const d = drops[i];
    if (!d.active) continue;
    d.age += dt;

    // magnet drift toward the player while the tank has space
    let flying = false;
    let dx = px - d.x, dz = pz - d.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < magnet2 && state.oil < state.tankCap && d2 > 1e-6) {
      const dist = Math.sqrt(d2);
      const step = Math.min(dist, OIL_TUNING.magnetSpeed * dt);
      d.x += (dx / dist) * step;
      d.z += (dz / dist) * step;
      flying = step > 0.0001;
      dx = px - d.x;
      dz = pz - d.z;
    }

    // collect when close enough and the tank has room
    if (dx * dx + dz * dz <= pick2) {
      const space = state.tankCap - state.oil;
      if (space > 0.001) {
        const take = Math.min(d.amount, space);
        state.oil += take;
        state.oilStored = state.oil;
        d.amount -= take;
        audio.play('pickup');
        if (d.amount <= 0.001) {
          spawnRing(d.x, ground(d.x, d.z), d.z);
          d.active = false;
          d.group.visible = false;
          continue;
        }
      }
    }

    const gy = ground(d.x, d.z);
    d.group.position.set(
      d.x,
      gy + 0.28 + Math.sin(d.age * 2.6 + d.phase) * OIL_TUNING.bobAmp,
      d.z
    );
    d.blob.rotation.y += dt * 1.6;
    d.blob.rotation.x = Math.sin(d.age * 1.3 + d.phase) * 0.25;

    // Part 5 visual: drip trail while flying to the player
    if (flying) {
      d.trailT -= dt;
      if (d.trailT <= 0) {
        d.trailT = TRAIL_EVERY;
        spawnTrail(d.x, d.group.position.y - 0.06, d.z);
      }
    } else {
      d.trailT = 0;
    }
  }
}
