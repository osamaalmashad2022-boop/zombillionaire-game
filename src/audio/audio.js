// =====================================================================
// WebAudio synthesis (Part 3). One `audio` export with init(), play()
// and setMuted(). Every sound is built from oscillators and one shared
// white-noise buffer: no audio files. If the AudioContext is missing,
// blocked or suspended, calls are silent no-ops and never throw.
//
// Sounds: pistol, mg, shotgun, reload (stage out/in or both),
// empty, swap, hit, headshot, groan ({ dist } lowers the gain).
// =====================================================================
import { state } from '../state.js';

const MASTER = 0.5;

let master = null;
let noiseBuf = null;
let muted = false;

function makeNoise(ctx) {
  const len = Math.floor(ctx.sampleRate * 1);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// Oscillator blip with a fast attack and an exponential decay.
function tone(ctx, out, type, f0, f1, dur, gain, delay = 0, attack = 0.004) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  const t0 = ctx.currentTime + 0.004 + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(1, f0), t0);
  if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + Math.min(attack, dur * 0.5));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(out || master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

// Filtered noise burst from the shared white-noise buffer.
function noise(ctx, out, dur, gain, type, f0, f1, q, delay = 0, attack = 0.002) {
  if (!noiseBuf) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const flt = ctx.createBiquadFilter();
  flt.type = type;
  flt.Q.value = q;
  const t0 = ctx.currentTime + 0.004 + delay;
  flt.frequency.setValueAtTime(Math.max(20, f0), t0);
  if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + Math.min(attack, dur * 0.5));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(flt);
  flt.connect(g);
  g.connect(out || master);
  src.start(t0, Math.random() * 0.9);
  src.stop(t0 + dur + 0.03);
}

function reloadClick(ctx, out, stage, delay) {
  if (stage === 'in') {
    noise(ctx, out, 0.045, 0.3, 'bandpass', 900, 600, 1.0, delay);
    tone(ctx, out, 'square', 210, 140, 0.035, 0.14, delay);
  } else {
    noise(ctx, out, 0.035, 0.28, 'highpass', 1800, 1800, 0.7, delay);
    tone(ctx, out, 'square', 320, 180, 0.03, 0.12, delay);
  }
}

export const audio = {
  ctx: null,

  init() {
    if (audio.ctx) {
      try {
        if (audio.ctx.state === 'suspended') {
          const p = audio.ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (e) { /* silent */ }
      return;
    }
    try {
      if (typeof window === 'undefined') return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const m = ctx.createGain();
      m.gain.value = (muted || state.muted) ? 0 : MASTER;
      m.connect(ctx.destination);
      audio.ctx = ctx;
      master = m;
      noiseBuf = makeNoise(ctx);
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) {
      audio.ctx = null;
      master = null;
      noiseBuf = null;
    }
  },

  play(name, opts) {
    const ctx = audio.ctx;
    if (!ctx || !master) return;
    if (ctx.state !== 'running') {
      try {
        if (ctx.state === 'suspended') {
          const p = ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (e) { /* silent */ }
      return;
    }
    const o = opts || {};
    try {
      switch (name) {
        case 'pistol':
          noise(ctx, master, 0.12, 0.55, 'lowpass', 2600, 480, 0.7);
          tone(ctx, master, 'sine', 170, 55, 0.09, 0.42);
          noise(ctx, master, 0.02, 0.2, 'bandpass', 1900, 1900, 1.0, 0.005);
          break;

        case 'mg':
          noise(ctx, master, 0.07, 0.34, 'bandpass', 1500, 700, 0.8);
          tone(ctx, master, 'triangle', 190, 80, 0.055, 0.26);
          break;

        case 'shotgun':
          noise(ctx, master, 0.34, 0.75, 'lowpass', 1900, 220, 0.6);
          tone(ctx, master, 'sine', 110, 36, 0.22, 0.7);
          noise(ctx, master, 0.03, 0.35, 'highpass', 2200, 2200, 0.7);
          break;

        case 'reload': {
          const stage = o.stage || 'both';
          if (stage === 'both') {
            reloadClick(ctx, master, 'out', 0);
            reloadClick(ctx, master, 'in', 0.28);
          } else {
            reloadClick(ctx, master, stage, 0);
          }
          break;
        }

        case 'empty':
          noise(ctx, master, 0.022, 0.2, 'bandpass', 3200, 3200, 1.5);
          tone(ctx, master, 'square', 1100, 700, 0.018, 0.08);
          break;

        case 'swap':
          noise(ctx, master, 0.1, 0.16, 'bandpass', 650, 650, 1.2);
          tone(ctx, master, 'triangle', 240, 150, 0.07, 0.12, 0.01);
          break;

        case 'hit':
          noise(ctx, master, 0.075, 0.34, 'bandpass', 500, 280, 1.3);
          tone(ctx, master, 'sine', 140, 70, 0.06, 0.18);
          break;

        case 'headshot':
          noise(ctx, master, 0.025, 0.38, 'highpass', 2400, 2400, 0.7);
          noise(ctx, master, 0.06, 0.3, 'bandpass', 1000, 450, 1.0, 0.006);
          tone(ctx, master, 'sine', 175, 60, 0.08, 0.3);
          break;

        case 'groan': {
          const dist = typeof o.dist === 'number' ? o.dist : 0;
          const g = Math.max(0.12, Math.min(1, 1 - dist / 34));
          const t0 = ctx.currentTime + 0.004;
          const dur = 0.5;
          const base = 76 + Math.random() * 28;

          const osc = ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(base * 1.08, t0);
          osc.frequency.exponentialRampToValueAtTime(base * 0.68, t0 + dur);

          const lfo = ctx.createOscillator();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(6 + Math.random() * 3, t0);
          const lfoGain = ctx.createGain();
          lfoGain.gain.value = 6;
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);

          const flt = ctx.createBiquadFilter();
          flt.type = 'lowpass';
          flt.frequency.setValueAtTime(560, t0);
          flt.frequency.exponentialRampToValueAtTime(300, t0 + dur);
          flt.Q.value = 1.4;

          const env = ctx.createGain();
          env.gain.setValueAtTime(0.0001, t0);
          env.gain.exponentialRampToValueAtTime(0.17 * g, t0 + 0.07);
          env.gain.setValueAtTime(0.17 * g, t0 + 0.28);
          env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

          osc.connect(flt);
          flt.connect(env);
          env.connect(master);
          osc.start(t0);
          lfo.start(t0);
          osc.stop(t0 + dur + 0.05);
          lfo.stop(t0 + dur + 0.05);

          noise(ctx, master, 0.4, 0.085 * g, 'bandpass', 340, 210, 2, 0.04, 0.05);
          break;
        }

        case 'pickup':
          tone(ctx, master, 'sine', 520, 880, 0.09, 0.16);
          noise(ctx, master, 0.04, 0.12, 'bandpass', 1400, 900, 1.2, 0.01);
          break;

        case 'sale':
          tone(ctx, master, 'triangle', 1250, 1500, 0.045, 0.1);
          noise(ctx, master, 0.025, 0.07, 'highpass', 3000, 3000, 0.7, 0.005);
          break;

        case 'buy':
          noise(ctx, master, 0.03, 0.22, 'highpass', 1700, 1700, 0.8);
          tone(ctx, master, 'square', 300, 200, 0.035, 0.1);
          noise(ctx, master, 0.03, 0.2, 'highpass', 1500, 1500, 0.8, 0.09);
          tone(ctx, master, 'triangle', 660, 990, 0.16, 0.16, 0.1);
          break;

        case 'turret':
          noise(ctx, master, 0.05, 0.2, 'bandpass', 1300, 650, 0.9);
          tone(ctx, master, 'triangle', 170, 75, 0.045, 0.15);
          break;

        case 'explosion':
          tone(ctx, master, 'sine', 62, 25, 0.55, 0.9);
          noise(ctx, master, 0.7, 0.8, 'lowpass', 700, 90, 0.6);
          noise(ctx, master, 0.05, 0.45, 'highpass', 1800, 1800, 0.7);
          break;

        case 'gameover':
          // low descending two-tone (~0.74 s) with a soft noise tail
          tone(ctx, master, 'sine', 165, 110, 0.3, 0.38);
          tone(ctx, master, 'sine', 110, 62, 0.48, 0.3, 0.26);
          tone(ctx, master, 'sawtooth', 110, 62, 0.48, 0.14, 0.26);
          noise(ctx, master, 0.5, 0.12, 'lowpass', 650, 110, 0.6, 0.14, 0.06);
          break;

        default:
          break;
      }
    } catch (e) {
      // a failed sound must never break gameplay
    }
  },

  setMuted(m) {
    muted = !!m;
    if (!master || !audio.ctx) return;
    try {
      master.gain.setTargetAtTime(muted ? 0 : MASTER, audio.ctx.currentTime, 0.02);
    } catch (e) {
      try { master.gain.value = muted ? 0 : MASTER; } catch (e2) { /* silent */ }
    }
  },
};
