// =====================================================================
// HUD: money, oil, bunker bar, health bar, and (Part 5) low-HP / low
// bunker warnings: a pulsing `warn` class on the bar rows and a danger
// vignette whose opacity pulses while playing outside the shop.
// DOM writes are cached on the element (`_v`, `_warn`, `_cls`, `_op`)
// so unchanged values cost nothing per frame.
// Ammo, wave info, hit marker and damage numbers belong to Parts 2-3.
// =====================================================================
import { state } from '../state.js';
import { player } from '../player/player.js';
import { clamp } from '../utils/math.js';

const els = {};
let prevMoney = 0;

function el(id) {
  if (!els[id]) els[id] = document.getElementById(id);
  return els[id];
}

// Part 6: "+$x" floater near the money panel when auto-sell raises money.
function spawnMoneyFloat(delta) {
  const m = el('money');
  if (!m || !m.parentElement) return;
  if (m.parentElement.querySelectorAll('.moneyFloat').length >= 3) return;
  const d = document.createElement('span');
  d.className = 'moneyFloat';
  d.setAttribute('dir', 'ltr');
  d.textContent = '+$' + Math.max(1, Math.round(delta)).toLocaleString('en-US');
  d.addEventListener('animationend', () => { if (d.parentNode) d.parentNode.removeChild(d); });
  m.parentElement.appendChild(d);
  // safety cleanup if the tab is hidden and animationend never fires
  setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 1400);
}

export function initHUD() {
  for (const id of ['money', 'hudOil', 'bunkerFill', 'bunkerTxt', 'healthFill', 'healthTxt',
    'bunkerRow', 'healthRow', 'dangerVignette', 'damageArc', 'sprintVignette', 'heartbeatVignette']) el(id);
  prevMoney = state.money;
  updateHUD();
}

export function updateHUD() {
  // Part 6: money gain floater (auto-sell ticks); resets never show a floater
  const moneyNow = state.money;
  const moneyGain = moneyNow - prevMoney;
  if (state.mode === 'playing' && !state.shopOpen && moneyGain > 0.25) {
    spawnMoneyFloat(moneyGain);
  }
  prevMoney = moneyNow;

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

  // ---------------- Part 4 camera juice overlays ----------------
  const active = state.mode === 'playing' && !state.shopOpen;

  // red arc on the HUD edge toward the last attacker (0.8 s fade)
  const arc = el('damageArc');
  if (arc) {
    const t = active ? player.damageT : 0;
    const arcOp = t > 0 ? Math.round(Math.min(1, t / 0.8) * 100) / 100 : 0;
    if (arc._op !== arcOp) {
      arc._op = arcOp;
      arc.style.opacity = String(arcOp);
    }
    const dir = Math.round(player.damageDir * 100) / 100;
    if (arc._dir !== dir) {
      arc._dir = dir;
      arc.style.transform = `rotate(${dir}rad)`;
    }
  }

  // subtle speed lines / tightened vignette while sprinting
  const sv = el('sprintVignette');
  if (sv) {
    const svOp = active ? Math.round(clamp(player.sprintK, 0, 1) * 0.65 * 100) / 100 : 0;
    if (sv._op !== svOp) {
      sv._op = svOp;
      sv.style.opacity = String(svOp);
    }
  }

  // low-health heartbeat vignette pulse under 30 HP
  const hb = el('heartbeatVignette');
  if (hb) {
    const beat = active && state.playerHP > 0 && state.playerHP < 30;
    if (hb._beat !== beat) {
      hb._beat = beat;
      hb.classList.toggle('on', beat);
    }
  }
}
