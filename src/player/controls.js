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

export const keys = Object.create(null);
export const mouse = { dx: 0, dy: 0, down: false };

let dom = null;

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
    } else if (state.mode === 'paused') {
      // the mouse was locked again: continue
      state.mode = 'playing';
      showPlaying();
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
    if ([
      'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight',
      'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    ].includes(e.code)) e.preventDefault();
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });
  window.addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
    mouse.down = false;
  });

  document.addEventListener('mousemove', e => {
    if (!isLocked() || state.mode !== 'playing') return;
    mouse.dx = e.movementX || 0;
    mouse.dy = e.movementY || 0;
    player.yaw -= mouse.dx * CFG.mouseSens;
    player.pitch -= mouse.dy * CFG.mouseSens;
    player.pitch = clamp(player.pitch, -1.45, 1.45);
  });

  document.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    if (state.mode === 'playing' && isLocked()) {
      mouse.down = true;
      runFire();
    }
  });
  document.addEventListener('mouseup', e => {
    if (e.button === 0) mouse.down = false;
  });
}
