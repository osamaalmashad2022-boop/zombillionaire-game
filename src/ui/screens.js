// =====================================================================
// Screens: start, pause and game-over overlays, pause stats, and the
// mute button wiring. Buttons call back into the handlers passed by
// main.js so this module does not depend on the controls module.
// =====================================================================
import { state } from '../state.js';
import { audio } from '../audio/audio.js';
import { waveConfig } from '../zombies/types.js';

const el = {};

// M:SS (seconds always two digits, minutes unpadded)
function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + (r < 10 ? '0' + r : String(r));
}

export function initScreens(handlers) {
  el.start = document.getElementById('startScreen');
  el.pause = document.getElementById('pauseScreen');
  el.over = document.getElementById('gameOverScreen');
  el.mute = document.getElementById('muteBtn');
  el.pauseStats = document.getElementById('pauseStats');

  const startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', e => {
      e.stopPropagation();
      handlers.onStart();
    });
  }

  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', e => {
      e.stopPropagation();
      handlers.onResume();
    });
  }

  const restartBtn = document.getElementById('restartBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (typeof handlers.onRestart === 'function') handlers.onRestart();
    });
  }

  // clicking the dark area around the pause card also resumes
  if (el.pause) {
    el.pause.addEventListener('click', e => {
      if (e.target === el.pause) handlers.onResume();
    });
  }

  if (el.mute) {
    el.mute.addEventListener('click', () => {
      state.muted = !state.muted;
      el.mute.textContent = state.muted ? '🔇' : '🔊';
      el.mute.title = state.muted ? 'تشغيل الصوت' : 'كتم الصوت';
      el.mute.setAttribute('aria-label', el.mute.title);
      audio.setMuted(state.muted);
    });
  }
}

let countRaf = 0;

function stopCountUp() {
  if (countRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(countRaf);
  countRaf = 0;
}

// Part 6: game-over stats count up (ease-out cubic). Reduced motion = final values.
function runCountUp(targets, duration) {
  stopCountUp();
  const reduce = typeof window !== 'undefined' && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof requestAnimationFrame !== 'function') {
    for (let i = 0; i < targets.length; i++) targets[i].el.textContent = targets[i].fmt(targets[i].val);
    return;
  }
  const start = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const tick = now => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const p = 1 - Math.pow(1 - t, 3);
    for (let i = 0; i < targets.length; i++) {
      const s = targets[i];
      s.el.textContent = s.fmt(s.val * p);
    }
    if (t < 1) {
      countRaf = requestAnimationFrame(tick);
    } else {
      countRaf = 0;
      for (let i = 0; i < targets.length; i++) targets[i].el.textContent = targets[i].fmt(targets[i].val);
    }
  };
  countRaf = requestAnimationFrame(tick);
}

export function showMenu() {
  stopCountUp();
  if (el.start) el.start.classList.remove('hidden');
  if (el.pause) el.pause.classList.add('hidden');
  if (el.over) el.over.classList.add('hidden');
}

export function showPlaying() {
  stopCountUp();
  if (el.start) el.start.classList.add('hidden');
  if (el.pause) el.pause.classList.add('hidden');
  if (el.over) el.over.classList.add('hidden');
}

function fillPauseStats() {
  if (!el.pauseStats) return;
  const waveTxt = state.wave >= 1
    ? 'الموجة ' + state.wave + ' · ' + waveConfig(state.wave).name
    : '—';
  const txt = waveTxt
    + ' · القتلى: ' + state.kills
    + ' · الوقت: ' + fmtTime(state.time)
    + ' · المال: $' + Math.floor(state.money).toLocaleString('en-US');
  if (el.pauseStats._v !== txt) {
    el.pauseStats._v = txt;
    el.pauseStats.textContent = txt;
  }
}

export function showPause() {
  fillPauseStats();
  if (el.pause) el.pause.classList.remove('hidden');
}

// score: { waves, waveReached, kills, earned, time, reason }
export function showGameOver(score) {
  const set = (id, txt) => {
    const e = document.getElementById(id);
    if (e) e.textContent = txt;
  };
  set('goReason', score.reason || '');
  set('goWave', 'وصلت إلى الموجة: ' + Math.max(0, score.waveReached | 0));

  const waves = Math.max(0, score.waves | 0);
  const kills = Math.max(0, score.kills | 0);
  const earned = Math.max(0, score.earned || 0);
  const time = Math.max(0, score.time || 0);
  const targets = [];
  const add = (id, val, fmt) => {
    const e = document.getElementById(id);
    if (!e) return;
    e.textContent = fmt(0);
    targets.push({ el: e, val, fmt });
  };
  add('goWaves', waves, v => String(Math.round(v)));
  add('goKills', kills, v => String(Math.round(v)));
  add('goEarned', earned, v => '$' + Math.floor(v).toLocaleString('en-US'));
  add('goTime', time, v => fmtTime(v));
  runCountUp(targets, 1100);

  if (el.over) el.over.classList.remove('hidden');
}
