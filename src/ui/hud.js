// =====================================================================
// HUD: money, oil, bunker bar, health bar, and (Part 5) low-HP / low
// bunker warnings: a pulsing `warn` class on the bar rows and a danger
// vignette whose opacity pulses while playing outside the shop.
// DOM writes are cached on the element (`_v`, `_warn`, `_cls`, `_op`)
// so unchanged values cost nothing per frame.
// Ammo, wave info, hit marker and damage numbers belong to Parts 2-3.
// =====================================================================
import { state } from '../state.js';
import { clamp } from '../utils/math.js';

const els = {};

function el(id) {
  if (!els[id]) els[id] = document.getElementById(id);
  return els[id];
}

export function initHUD() {
  for (const id of ['money', 'hudOil', 'bunkerFill', 'bunkerTxt', 'healthFill', 'healthTxt',
    'bunkerRow', 'healthRow', 'dangerVignette']) el(id);
  updateHUD();
}

export function updateHUD() {
  const m = el('money');
  if (m._v !== state.money) {
    m._v = state.money;
    m.textContent = '$' + Math.floor(state.money).toLocaleString('en-US');
  }

  const o = el('hudOil');
  const oil = Math.floor(state.oil);
  if (o._v !== oil) {
    o._v = oil;
    o.textContent = String(oil);
  }

  const bf = el('bunkerFill');
  const bp = clamp(state.bunkerHP / state.bunkerMax, 0, 1) * 100;
  if (bf._v !== bp) {
    bf._v = bp;
    bf.style.width = bp + '%';
    el('bunkerTxt').textContent = Math.max(0, Math.ceil(state.bunkerHP)) + ' / ' + state.bunkerMax;
  }

  const hf = el('healthFill');
  const hp = clamp(state.playerHP / state.playerMax, 0, 1) * 100;
  if (hf._v !== hp) {
    hf._v = hp;
    hf.style.width = hp + '%';
    el('healthTxt').textContent = Math.max(0, Math.ceil(state.playerHP)) + ' / ' + state.playerMax;
  }

  // ---------------- warnings (Part 5) ----------------
  const playerWarn = state.playerMax > 0 && state.playerHP / state.playerMax <= 0.35;
  const bunkerWarn = state.bunkerMax > 0 && state.bunkerHP / state.bunkerMax <= 0.30;

  const hr = el('healthRow');
  if (hr && hr._warn !== playerWarn) {
    hr._warn = playerWarn;
    hr.classList.toggle('warn', playerWarn);
  }
  const br = el('bunkerRow');
  if (br && br._warn !== bunkerWarn) {
    br._warn = bunkerWarn;
    br.classList.toggle('warn', bunkerWarn);
  }

  const vg = el('dangerVignette');
  if (vg) {
    const show = state.mode === 'playing' && !state.shopOpen;
    const cls = show && playerWarn ? 'player' : (show && bunkerWarn ? 'bunker' : '');
    if (vg._cls !== cls) {
      vg._cls = cls;
      vg.classList.toggle('player', cls === 'player');
      vg.classList.toggle('bunker', cls === 'bunker');
    }
    let op = 0;
    if (cls) {
      const now = (typeof performance !== 'undefined' && performance.now)
        ? performance.now()
        : Date.now();
      op = Math.round((0.30 + 0.22 * Math.sin(now * 0.006)) * 100) / 100;
    }
    if (vg._op !== op) {
      vg._op = op;
      vg.style.opacity = String(op);
    }
  }
}
