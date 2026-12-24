// =====================================================================
// Weapons system glue (Part 3): owns the selected weapon, magazines,
// fire cooldown, reload and swap timers, input (1/2/3, R, click/hold),
// and calls fire / effects / viewmodel animation / weapon HUD each
// frame. Registers one system with the Part 1 registry and exports the
// `weapons` API for Part 4 (unlock / getDef / refresh) and Part 5.
// =====================================================================
import * as THREE from 'three';
import { registerSystem } from '../core/systems.js';
import { keys, mouse } from '../player/controls.js';
import { audio } from '../audio/audio.js';
import { WEAPON_DEFS, WEAPON_ORDER, FIRE_TUNING } from '../weapons/defs.js';
import { buildViewModels } from '../weapons/model.js';
import { resetVM, triggerFireVM, updateVM } from '../weapons/animation.js';
import { computeSpread, fireShot, applyRecoil } from '../weapons/fire.js';
import { initEffects, resetEffects, spawnShotFx, updateEffects } from '../weapons/effects.js';
import { initWeaponHUD, updateWeaponHUD } from '../weapons/hud.js';

const SWAP_LOWER = FIRE_TUNING.swapLower;
const SWAP_RAISE = FIRE_TUNING.swapRaise;
const SWAP_TOTAL = SWAP_LOWER + SWAP_RAISE;
const DIGIT_KEYS = ['Digit1', 'Digit2', 'Digit3'];
const NUMPAD_KEYS = ['Numpad1', 'Numpad2', 'Numpad3'];

let viewRoot = null;
let rigs = null;
const _muzzle = new THREE.Vector3();
const digitPrev = [false, false, false];
let rPrev = false;

// Live state. hud.js reads { currentId, reloading, mags } from here.
const ws = {
  currentId: 'pistol',
  mags: { pistol: 12, mg: 30, shotgun: 6 },
  cooldown: 0,        // seconds until the next shot
  emptyCd: 0,         // dry-fire click cooldown
  reloading: false,
  reloadT: 0,
  reloadDur: 0,
  reloadSnd: false,   // the "mag in" click has played
  swapping: false,
  swapT: 0,
  swapTo: '',
  swapLower: 0,       // 0..1 pose for the viewmodel
  semiQueued: false,  // a semi-auto click arrived via onFire()
};

// ---------------- internal helpers ----------------
function showRig(id) {
  if (!rigs) return;
  for (const k in rigs) rigs[k].rig.visible = k === id;
}

function magSizeOf(def) {
  return Math.max(0, Math.floor(def.magSize));
}

function fillMags() {
  for (let i = 0; i < WEAPON_ORDER.length; i++) {
    const id = WEAPON_ORDER[i];
    ws.mags[id] = magSizeOf(WEAPON_DEFS[id]);
  }
}

function resetState() {
  fillMags();
  ws.currentId = 'pistol';
  ws.cooldown = 0;
  ws.emptyCd = 0;
  ws.reloading = false;
  ws.reloadT = 0;
  ws.reloadDur = 0;
  ws.reloadSnd = false;
  ws.swapping = false;
  ws.swapT = 0;
  ws.swapTo = '';
  ws.swapLower = 0;
  ws.semiQueued = false;
  for (let i = 0; i < 3; i++) digitPrev[i] = false;
  rPrev = false;
  showRig('pistol');
  resetVM();
  resetEffects();
  updateWeaponHUD(ws);
}

function startReload() {
  if (ws.swapping || ws.reloading) return false;
  const id = ws.currentId;
  const def = WEAPON_DEFS[id];
  if (!def || ws.mags[id] >= magSizeOf(def)) return false;
  ws.reloading = true;
  ws.reloadDur = Math.max(0.2, def.reloadTime);
  ws.reloadT = ws.reloadDur;
  ws.reloadSnd = false;
  audio.play('reload', { stage: 'out' });
  return true;
}

function startSwap(id) {
  if (ws.swapping || id === ws.currentId) return false;
  const def = WEAPON_DEFS[id];
  if (!def) return false;
  if (!def.unlocked) {
    if (ws.emptyCd <= 0) {
      audio.play('empty');
      ws.emptyCd = FIRE_TUNING.emptyCooldown;
    }
    return false;
  }
  // switching cancels a reload without refilling ammo
  ws.reloading = false;
  ws.reloadT = 0;
  ws.swapping = true;
  ws.swapT = 0;
  ws.swapTo = id;
  ws.swapLower = 0;
  ws.semiQueued = false;
  audio.play('swap');
  return true;
}

function tryFire() {
  if (!viewRoot) return false;
  if (ws.swapping || ws.reloading) return false;
  if (ws.cooldown > 0) return false;
  const id = ws.currentId;
  const def = WEAPON_DEFS[id];
  if (!def || !def.unlocked) return false;

  if (ws.mags[id] <= 0) {
    if (ws.emptyCd <= 0) {
      audio.play('empty');
      ws.emptyCd = FIRE_TUNING.emptyCooldown;
    }
    return false;
  }

  ws.mags[id]--;
  ws.cooldown = Math.max(0.01, def.fireInterval);

  const spread = computeSpread(def);
  const shot = fireShot(def, spread);
  applyRecoil(def);
  triggerFireVM(def);
  audio.play(def.sound);

  // muzzle world position from the current viewmodel pose
  viewRoot.updateMatrixWorld(true);
  rigs[id].muzzle.getWorldPosition(_muzzle);
  spawnShotFx({
    muzzle: _muzzle,
    results: shot.results,
    anyHit: shot.anyHit,
    anyKill: shot.anyKill,
  });

  if (shot.anyHit) audio.play(shot.anyHead ? 'headshot' : 'hit');
  return true;
}

// ---------------- public API ----------------
function getDef(id) {
  return WEAPON_DEFS[id] || null;
}

function isUnlocked(id) {
  const d = WEAPON_DEFS[id];
  return !!(d && d.unlocked);
}

// Part 4 shop: unlocks 'mg' or 'shotgun'. Returns false for unknown ids.
function unlock(id) {
  const def = WEAPON_DEFS[id];
  if (!def) return false;
  def.unlocked = true;
  updateWeaponHUD(ws);
  return true;
}

function getCurrent() {
  return ws.currentId;
}

// Part 4 shop: call after editing def fields (damage, magSize, ...).
function refresh() {
  for (let i = 0; i < WEAPON_ORDER.length; i++) {
    const id = WEAPON_ORDER[i];
    const size = magSizeOf(WEAPON_DEFS[id]);
    if (ws.mags[id] > size) ws.mags[id] = size;
    if (ws.mags[id] < 0) ws.mags[id] = 0;
  }
  const cur = WEAPON_DEFS[ws.currentId];
  if (!cur || !cur.unlocked) {
    ws.currentId = 'pistol';
    ws.reloading = false;
    ws.reloadT = 0;
    showRig(ws.currentId);
  }
  if (ws.reloading && ws.mags[ws.currentId] >= magSizeOf(WEAPON_DEFS[ws.currentId])) {
    ws.reloading = false;
    ws.reloadT = 0;
  }
  updateWeaponHUD(ws);
}

// Full combat reset for a game start / restart.
function reset() {
  if (!viewRoot) return;
  resetState();
  viewRoot.visible = true;
}

export const weapons = { getDef, isUnlocked, unlock, getCurrent, refresh, reset };

// ---------------- system callbacks ----------------
function update(dt) {
  if (!viewRoot) return;
  viewRoot.visible = true;

  if (ws.cooldown > 0) ws.cooldown = Math.max(0, ws.cooldown - dt);
  if (ws.emptyCd > 0) ws.emptyCd = Math.max(0, ws.emptyCd - dt);

  // ---- swap: lower the old gun, switch the rig at the bottom, raise ----
  if (ws.swapping) {
    ws.swapT += dt;
    if (ws.swapT >= SWAP_LOWER && ws.currentId !== ws.swapTo) {
      ws.currentId = ws.swapTo;
      showRig(ws.currentId);
    }
    if (ws.swapT >= SWAP_TOTAL) {
      ws.swapping = false;
      ws.swapT = 0;
      ws.swapLower = 0;
    } else if (ws.swapT < SWAP_LOWER) {
      ws.swapLower = ws.swapT / SWAP_LOWER;
    } else {
      ws.swapLower = 1 - (ws.swapT - SWAP_LOWER) / SWAP_RAISE;
    }
  } else {
    ws.swapLower = 0;
  }

  // ---- input ----
  for (let i = 0; i < WEAPON_ORDER.length; i++) {
    const down = !!(keys[DIGIT_KEYS[i]] || keys[NUMPAD_KEYS[i]]);
    const pressed = down && !digitPrev[i];
    digitPrev[i] = down;
    if (pressed && !ws.swapping) startSwap(WEAPON_ORDER[i]);
  }
  const rDown = !!keys.KeyR;
  const rPressed = rDown && !rPrev;
  rPrev = rDown;

  if (!ws.swapping) {
    const def = WEAPON_DEFS[ws.currentId];
    if (ws.semiQueued) {
      ws.semiQueued = false;
      if (def.mode === 'semi') tryFire();
    }
    if (def.mode === 'auto' && mouse.down) tryFire();
    if (rPressed) startReload();
  } else {
    ws.semiQueued = false;
  }

  // ---- reload timer (ammo fills only when it completes) ----
  if (ws.reloading) {
    ws.reloadT -= dt;
    const def = WEAPON_DEFS[ws.currentId];
    const dur = ws.reloadDur || def.reloadTime;
    const p = 1 - ws.reloadT / dur;
    if (!ws.reloadSnd && p >= 0.58) {
      ws.reloadSnd = true;
      audio.play('reload', { stage: 'in' });
    }
    if (ws.reloadT <= 0) {
      ws.reloading = false;
      ws.reloadT = 0;
      ws.mags[ws.currentId] = magSizeOf(def);
    }
  }

  // ---- effects, viewmodel, HUD ----
  updateEffects(dt);
  const def = WEAPON_DEFS[ws.currentId];
  const reloadP = ws.reloading && ws.reloadDur > 0 ? 1 - ws.reloadT / ws.reloadDur : 0;
  updateVM(dt, viewRoot, rigs[ws.currentId], def, {
    reloading: ws.reloading,
    reloadP,
    swapLower: ws.swapLower,
  });
  updateWeaponHUD(ws);
}

// Left mouse pressed while playing + pointer-locked (one click = one shot).
function onFire() {
  if (!viewRoot) return;
  const def = WEAPON_DEFS[ws.currentId];
  if (def && def.mode === 'semi') ws.semiQueued = true;
}

function onGameStart() {
  if (!viewRoot) return;
  resetState();
  viewRoot.visible = true;
}

export function initWeapons({ scene, camera }) {
  // the viewmodel is a child of the camera, so the camera must be in the scene
  if (!camera.parent) scene.add(camera);

  const built = buildViewModels();
  viewRoot = built.viewRoot;
  rigs = built.rigs;
  camera.add(viewRoot);

  initEffects({ scene, camera });
  initWeaponHUD();
  resetState();
  viewRoot.visible = false; // stays hidden in the menu

  registerSystem({ update, onFire, onGameStart });
}
