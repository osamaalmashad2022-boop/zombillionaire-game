// =====================================================================
// Oil drops (Part 4): a pooled set of glowing oil blobs. Deaths are
// detected by scanning zombies.aliveList for dying zombies with an
// unmarked _oilMark flag (works for player, turret and mortar kills
// without editing Part 2; the flag clears when a pooled zombie is alive
// again). Drops bob, drift toward the player when close, and fill the
// tank (state.oil) up to state.tankCap. Full tank = drops wait on the
// ground.
// =====================================================================
import * as THREE from 'three';
import { state } from '../state.js';
import { player } from '../player/player.js';
import { audio } from '../audio/audio.js';
import { zombies } from '../systems/zombies.js';
import { TAU } from '../utils/math.js';
import { makeCanvasTex } from '../utils/textures.js';
import { OIL_PER_KILL, OIL_FALLBACK, OIL_TUNING } from './defs.js';

const drops = [];
let cursor = 0;
let ground = null;
let ready = false;

export function initOil({ scene, groundHeight }) {
  ground = groundHeight || (() => 0);

  const blobGeo = new THREE.IcosahedronGeometry(0.26, 1);
  const blobMat = new THREE.MeshStandardMaterial({
    color: 0x121a10,
    emissive: 0x3fbf3a,
    emissiveIntensity: 0.85,
    roughness: 0.35,
    metalness: 0.15,
    flatShading: true,
  });
  const glowTex = makeCanvasTex(64, 64, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grd.addColorStop(0, 'rgba(190,255,150,0.95)');
    grd.addColorStop(0.35, 'rgba(110,255,110,0.55)');
    grd.addColorStop(1, 'rgba(40,180,60,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0x9dff8a,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  drops.length = 0;
  for (let i = 0; i < OIL_TUNING.poolSize; i++) {
    const group = new THREE.Group();
    const blob = new THREE.Mesh(blobGeo, blobMat);
    blob.scale.set(1.15, 0.78 + Math.random() * 0.12, 1.15);
    blob.position.y = 0.1;
    blob.castShadow = true;
    group.add(blob);
    const glow = new THREE.Sprite(glowMat);
    glow.scale.set(OIL_TUNING.glowSize, OIL_TUNING.glowSize, 1);
    glow.position.y = 0.1;
    group.add(glow);
    group.visible = false;
    scene.add(group);
    drops.push({ group, blob, active: false, amount: 0, x: 0, z: 0, age: 0, phase: 0 });
  }
  cursor = 0;
  ready = true;
  resetOil();
}

export function resetOil() {
  cursor = 0;
  for (let i = 0; i < drops.length; i++) {
    const d = drops[i];
    d.active = false;
    d.amount = 0;
    d.group.visible = false;
  }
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
  d.group.visible = true;
  d.group.position.set(x, y + 0.28, z);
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

  const px = player.pos.x, pz = player.pos.z;
  const magnet2 = OIL_TUNING.magnetRadius * OIL_TUNING.magnetRadius;
  const pick2 = OIL_TUNING.pickupRadius * OIL_TUNING.pickupRadius;

  for (let i = 0; i < drops.length; i++) {
    const d = drops[i];
    if (!d.active) continue;
    d.age += dt;

    // magnet drift toward the player while the tank has space
    let dx = px - d.x, dz = pz - d.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < magnet2 && state.oil < state.tankCap && d2 > 1e-6) {
      const dist = Math.sqrt(d2);
      const step = Math.min(dist, OIL_TUNING.magnetSpeed * dt);
      d.x += (dx / dist) * step;
      d.z += (dz / dist) * step;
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
  }
}
