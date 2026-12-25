// =====================================================================
// Input and session flow: keyboard/mouse state, pointer lock, and the
// start / pause / resume transitions. Gameplay systems stay decoupled:
// they are told about start, pause, fire and resize through the systems
// registry (src/core/systems.js).
// =====================================================================
import { state } from '../state.js';
import { CFG } from '../config.js';
import { player } from './player.js';
import { clamp } from '../utils/math.js';
import { audio } from '../audio/audio.js';
import { showPlaying, showPause } from '../ui/screens.js';
import { runFire, notifyGameStart, notifyPause, notifyShopToggle } from '../core/systems.js';
import { FIRE_TUNING } from '../weapons/defs.js';

export const keys = Object.create(null);
// down = left button (fire), right = right button (aim down sights)
export const mouse = { dx: 0, dy: 0, down: false, right: false };

let dom = null;
// Part 4: ignore the first mousemove after each pointer lock (the browser
// can deliver one huge delta when the pointer locks) and clamp every delta.
let skipFirstMove = true;
const MOVE_CLAMP = CFG.mouseClampPx;

export function isLocked() {
  return !!dom && document.pointerLockElement === dom;
}

export function lockPointer() {
  if (!dom || typeof dom.requestPointerLock !== 'function') return;
  try {
    const p = dom.requestPointerLock();
    // newer browsers return a Promise that rejects when the request is refused
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (err) {
    // pointer lock refused: the player can click the canvas to try again
  }
}

export function startGame() {
  if (state.mode === 'playing') return;
  audio.init();
  state.mode = 'playing';
  showPlaying();
  lockPointer();
  notifyGameStart();
}

export function pauseGame() {
  if (state.mode !== 'playing' || state.shopOpen) return;
  state.mode = 'paused';
  mouse.down = false;
  mouse.right = false;
  player.jumpBufT = 0;
  for (const k in keys) keys[k] = false;
  showPause();
  notifyPause();
}

export function resumeGame() {
  if (state.mode !== 'paused') return;
  state.mode = 'playing';
  showPlaying();
  lockPointer();
}

export function initControls({ renderer }) {
  dom = renderer.domElement;

  document.addEventListener('pointerlockchange', () => {
    if (!isLocked()) {
      // Esc or focus loss released the mouse while playing: pause the game
      if (state.mode === 'playing' && !state.shopOpen) pauseGame();
      skipFirstMove = true;
    } else {
      // a fresh lock always discards its first (often huge) mousemove
      skipFirstMove = true;
      if (state.mode === 'paused') {
        // the mouse was locked again: continue
        state.mode = 'playing';
        showPlaying();
      }
    }
  });
  // a refused lock request must not spam the console
  document.addEventListener('pointerlockerror', () => {});

  // clicking the canvas while playing and unlocked re-locks the mouse
  dom.addEventListener('click', () => {
    if (state.mode === 'playing' && !state.shopOpen && !isLocked()) lockPointer();
  });

  window.addEventListener('keydown', e => {
    if (e.code === 'Tab') e.preventDefault();
    if (state.mode === 'playing' || state.mode === 'paused') {
      if (e.code === 'KeyB') {
        e.preventDefault();
        notifyShopToggle();
        return;
      }
    }
    keys[e.code] = true;
    if (e.code === 'Space' && state.mode === 'playing' && !state.shopOpen && !e.repeat) {
      player.jumpBufT = CFG.jumpBuffer;
    }
    if ([
      'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyC', 'ControlLeft', 'ControlRight',
      'Space', 'ShiftLeft', 'ShiftRight',
      'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    ].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });
  window.addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
    mouse.down = false;
    mouse.right = false;
    player.jumpBufT = 0;
  });

  document.addEventListener('mousemove', e => {
    // ignore look deltas during pause / shop transitions and before lock
    if (!isLocked() || state.mode !== 'playing' || state.shopOpen) return;
    if (skipFirstMove) {
      skipFirstMove = false;
      mouse.dx = 0;
      mouse.dy = 0;
      return;
    }
    // clamp each event so one wild delta cannot snap the camera
    const dx = clamp(e.movementX || 0, -MOVE_CLAMP, MOVE_CLAMP);
    const dy = clamp(e.movementY || 0, -MOVE_CLAMP, MOVE_CLAMP);
    mouse.dx = dx;
    mouse.dy = dy;
    // aim down sights lowers the look sensitivity (Part 3 ADS blend)
    const adsMul = 1 - (1 - FIRE_TUNING.adsSens) * clamp(player.adsK, 0, 1);
    const sens = CFG.mouseSens * adsMul;
    player.yaw -= dx * sens;
    player.pitch -= dy * sens;
    player.pitch = clamp(player.pitch, -FIRE_TUNING.pitchLimit, FIRE_TUNING.pitchLimit);
  });

  document.addEventListener('mousedown', e => {
    if (state.mode !== 'playing' || !isLocked()) return;
    if (e.button === 0) {
      mouse.down = true;
      runFire();
    } else if (e.button === 2) {
      mouse.right = true; // right mouse hold = ADS (weapons system reads it)
    }
  });
  document.addEventListener('mouseup', e => {
    if (e.button === 0) mouse.down = false;
    else if (e.button === 2) mouse.right = false;
  });
  document.addEventListener('contextmenu', e => e.preventDefault());
}
