// =====================================================================
// Wave spawner: named hordes with scaling counts/HP/speed/damage, mixed
// types, a short break between waves, and the top-centre wave HUD
// (#waveInfo, #waveName, #waveLeft).
// Part 5 (additive): the #waveBanner shows the wave-start horde banner
// for 2.4 s and, during a break, the next horde name + countdown; plus
// breakRemaining(), nextWaveName() and skipBreak() for the N key.
// =====================================================================
import { CFG } from '../config.js';
import { state } from '../state.js';
import { player } from '../player/player.js';
import { TAU, rand } from '../utils/math.js';
import { ZOMBIE_TUNING, waveConfig } from './types.js';
import { spawnZombie, countAlive } from './pool.js';

const waves = {
  active: false,
  number: 0,
  name: '',
  cfg: null,
  total: 0,
  toSpawn: 0,
  spawnIndex: 0,
  spawnT: 0,
  breakT: 0,
  bannerT: 0,
};

const _point = { x: 0, z: 0 };
const _dom = { info: null, name: null, left: null, banner: null, bTitle: null, bSub: null };

function dom(id) {
  if (id === 'info') return _dom.info || (_dom.info = document.getElementById('waveInfo'));
  if (id === 'name') return _dom.name || (_dom.name = document.getElementById('waveName'));
  if (id === 'left') return _dom.left || (_dom.left = document.getElementById('waveLeft'));
  if (id === 'banner') return _dom.banner || (_dom.banner = document.getElementById('waveBanner'));
  if (id === 'bTitle') return _dom.bTitle || (_dom.bTitle = document.getElementById('waveBannerTitle'));
  return _dom.bSub || (_dom.bSub = document.getElementById('waveBannerSub'));
}

// Random point on the spawn ring, avoiding the area within 20 m of the player.
function pickSpawnPoint() {
  const min2 = ZOMBIE_TUNING.minSpawnDist * ZOMBIE_TUNING.minSpawnDist;
  let x = 0, z = 0;
  for (let tries = 0; tries < 8; tries++) {
    const a = Math.random() * TAU;
    const r = rand(ZOMBIE_TUNING.spawnRingMin, ZOMBIE_TUNING.spawnRingMax);
    x = Math.cos(a) * r;
    z = Math.sin(a) * r;
    const dx = x - player.pos.x, dz = z - player.pos.z;
    if (dx * dx + dz * dz >= min2) break;
  }
  _point.x = x;
  _point.z = z;
  return _point;
}

function pickType(cfg, idx) {
  if (cfg.tankEvery > 0 && idx % cfg.tankEvery === 4) return 'tank';
  if (cfg.fastChance > 0 && Math.random() < cfg.fastChance) return 'fast';
  return 'normal';
}

export function beginWave(n) {
  const cfg = waveConfig(n);
  waves.active = true;
  waves.number = n;
  waves.name = cfg.name;
  waves.cfg = cfg;
  waves.total = cfg.total;
  waves.toSpawn = cfg.total;
  waves.spawnIndex = 0;
  waves.spawnT = ZOMBIE_TUNING.firstSpawnDelay;
  waves.breakT = 0;
  waves.bannerT = 1.6; // Part 6: shorter banner display
  state.wave = n;
}

// Wave banner: start banner (1.6 s) or break countdown, whichever applies.
function updateBannerHUD(dt) {
  const banner = dom('banner');
  if (!banner) return;
  const titleEl = dom('bTitle');
  const subEl = dom('bSub');

  let show = false;
  let titleTxt = '';
  let subTxt = '';

  if (!waves.active && waves.breakT > 0) {
    // break: next horde name + countdown in tenths
    show = true;
    titleTxt = nextWaveName();
    subTxt = 'الموجة القادمة خلال ' + Math.max(0, waves.breakT).toFixed(1) + ' ث · اضغط N للبدء الآن';
  } else if (waves.bannerT > 0 && waves.active) {
    waves.bannerT -= dt;
    if (waves.bannerT > 0) {
      show = true;
      titleTxt = waves.name;
      subTxt = 'الموجة ' + waves.number + ' · ' + waves.total + ' زومبي';
    }
  }

  if (banner._show !== show) {
    banner._show = show;
    banner.classList.toggle('hidden', !show);
  }
  if (!show) return;
  if (titleEl && titleEl._v !== titleTxt) {
    titleEl._v = titleTxt;
    titleEl.textContent = titleTxt;
  }
  if (subEl && subEl._v !== subTxt) {
    subEl._v = subTxt;
    subEl.textContent = subTxt;
  }
}

function updateWaveHUD() {
  const info = dom('info');
  const disp = waves.active ? 'block' : 'none';
  if (info._v !== disp) {
    info._v = disp;
    info.style.display = disp;
  }
  if (!waves.active) return;

  const nameEl = dom('name');
  if (nameEl._v !== waves.name) {
    nameEl._v = waves.name;
    nameEl.textContent = waves.name;
  }
  const leftEl = dom('left');
  const leftTxt = (waves.toSpawn + countAlive()) + ' LEFT';
  if (leftEl._v !== leftTxt) {
    leftEl._v = leftTxt;
    leftEl.textContent = leftTxt;
  }
}

export function updateWaves(dt) {
  if (!waves.active) {
    if (waves.breakT > 0) {
      waves.breakT -= dt;
      if (waves.breakT <= 0) beginWave(waves.number + 1);
    }
  } else if (waves.toSpawn > 0) {
    waves.spawnT -= dt;
    if (waves.spawnT <= 0) {
      if (countAlive() >= CFG.maxZombiesAlive) {
        // alive cap reached: wait a moment and retry (never busy-loop)
        waves.spawnT = ZOMBIE_TUNING.capRetry;
      } else {
        const type = pickType(waves.cfg, waves.spawnIndex);
        const p = pickSpawnPoint();
        const z = spawnZombie(type, p.x, p.z, waves.cfg);
        if (z) {
          waves.spawnIndex++;
          waves.toSpawn--;
          waves.spawnT = waves.cfg.spawnInterval * rand(0.7, 1.3);
        } else {
          waves.spawnT = ZOMBIE_TUNING.capRetry;
        }
      }
    }
  } else if (countAlive() === 0) {
    // all zombies spawned and none left: short break, then the next wave
    waves.active = false;
    waves.breakT = ZOMBIE_TUNING.waveBreak;
  }
  updateWaveHUD();
  updateBannerHUD(dt);
}

export function resetWaves() {
  waves.active = false;
  waves.number = 0;
  waves.name = '';
  waves.cfg = null;
  waves.total = 0;
  waves.toSpawn = 0;
  waves.spawnIndex = 0;
  waves.spawnT = 0;
  waves.breakT = 0;
  waves.bannerT = 0;
  state.wave = 0;
  const banner = dom('banner');
  if (banner) {
    banner._show = false;
    banner.classList.add('hidden');
  }
  updateWaveHUD();
}

export function isWaveActive() {
  return waves.active;
}

// Part 5 helpers -----------------------------------------------------

// Seconds left in the wave break; 0 when a wave is active or none runs.
export function breakRemaining() {
  return !waves.active && waves.breakT > 0 ? waves.breakT : 0;
}

// Name of the next horde (the one that starts after the current break).
export function nextWaveName() {
  return waveConfig(waves.number + 1).name;
}

// Start the next wave now during a break, if the field is clear.
export function skipBreak() {
  if (waves.active || waves.breakT <= 0) return false;
  if (countAlive() > 0) return false;
  waves.breakT = 0;
  beginWave(waves.number + 1);
  return true;
}
