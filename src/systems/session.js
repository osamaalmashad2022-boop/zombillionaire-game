// =====================================================================
// Session system (Part 5): ends the run when the bunker or the player
// HP reaches 0 (score snapshot -> game-over screen), restarts a whole
// run without reloading, resumes from pause with Escape, and lets N
// skip the wave break. Registers one system ({ update }) with the
// Part 1 registry and imports the Part 5 stylesheet once.
// =====================================================================
import '../styles/part5.css';
import { registerSystem } from '../core/systems.js';
import { state } from '../state.js';
import { CFG } from '../config.js';
import { player } from '../player/player.js';
import { keys, mouse, startGame, resumeGame } from '../player/controls.js';
import { resetPlayerMotion } from '../player/movement.js';
import { groundHeight } from '../world/terrain.js';
import { zombies } from './zombies.js';
import { skipBreak } from '../zombies/waves.js';
import { economy } from './economy.js';
import { showGameOver } from '../ui/screens.js';
import { audio } from '../audio/audio.js';

let over = false;
let nPrev = false;
let ready = false;

function clearInput() {
  for (const k in keys) keys[k] = false;
  mouse.down = false;
}

// Score snapshot, taken BEFORE any reset.
function buildScore() {
  const bunkerDead = state.bunkerHP <= 0;
  const playerDead = state.playerHP <= 0;
  let reason = 'سقطت في المعركة';
  if (bunkerDead && playerDead) reason = 'دُمّر المخبأ وسقطت';
  else if (bunkerDead) reason = 'دُمّر المخبأ';
  return {
    waves: Math.max(0, state.wave - (zombies.isWaveActive() ? 1 : 0)),
    waveReached: state.wave,
    kills: state.kills,
    earned: state.totalEarned,
    time: state.time,
    reason,
  };
}

export function gameOver() {
  if (over) return;
  over = true;
  const score = buildScore();

  // set mode first: controls.js ignores pointer-lock loss outside 'playing'
  state.mode = 'over';
  clearInput();
  economy.closeShop();
  try {
    if (typeof document.exitPointerLock === 'function') document.exitPointerLock();
  } catch (e) { /* ignore */ }

  showGameOver(score);
  audio.play('gameover');
}

export function restartRun() {
  if (state.mode !== 'over') return;
  over = false;
  nPrev = false;
  economy.closeShop();
  clearInput();

  // player transform + view state back to the spawn point
  player.pos.set(0, groundHeight(0, 15.5), 15.5);
  player.vel.set(0, 0, 0);
  player.yaw = 0;
  player.pitch = 0;
  player.bobAmp = 0;
  player.bobPhase = 0;
  player.fov = CFG.fovBase;
  player.sprinting = false;
  player.recoil = 0;
  player.recoilApplied = 0;
  player.shake = 0;
  resetPlayerMotion();

  // run counters and HP (economy/weapons/zombies reset via onGameStart)
  state.time = 0;
  state.kills = 0;
  state.wave = 0;
  state.bunkerHP = state.bunkerMax;
  state.playerHP = state.playerMax;

  // startGame(): audio.init, mode 'playing', showPlaying (hides game over),
  // pointer lock, then notifyGameStart() -> zombies + weapons + economy reset
  startGame();
}

export const session = { gameOver, restartRun };

function update() {
  if (over) return;
  if (state.playerHP <= 0 || state.bunkerHP <= 0) {
    gameOver();
    return;
  }

  // N skips the wave break (edge-triggered)
  const nDown = !!keys.KeyN;
  const nPressed = nDown && !nPrev;
  nPrev = nDown;
  if (nPressed) skipBreak();
}

export function initSession() {
  if (ready) return;
  ready = true;

  // Escape resumes from pause only
  window.addEventListener('keydown', e => {
    if (e.code === 'Escape' && state.mode === 'paused') resumeGame();
  });

  registerSystem({ update });
}
