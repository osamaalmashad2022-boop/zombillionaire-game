// =====================================================================
// Weapon HUD (Part 3 + Part 6 polish): ammo readout in #hudAmmo and the
// three existing .slot divs in #weaponSlots (active class + <small>).
// Part 6: low-ammo pulse class on #hudAmmo and dynamic crosshair spread
// (sets --gap on #crosshair from the current weapon spread, movement and
// ADS blend). All writes are cached on the element (`_v` / `_act` / `_gap`)
// so unchanged values cost nothing per frame.
// =====================================================================
import { WEAPON_DEFS, WEAPON_ORDER, FIRE_TUNING } from './defs.js';
import { computeSpread } from './fire.js';
import { player } from '../player/player.js';
import { clamp } from '../utils/math.js';

const RELOAD_TEXT = 'تلقيم…';
let ammoEl = null;
let crossEl = null;
let slots = null;

export function initWeaponHUD() {
  ammoEl = document.getElementById('hudAmmo');
  crossEl = document.getElementById('crosshair');
  slots = [];
  const root = document.getElementById('weaponSlots');
  if (root) {
    const list = root.querySelectorAll('.slot');
    for (let i = 0; i < WEAPON_ORDER.length && i < list.length; i++) {
      slots.push({ el: list[i], small: list[i].querySelector('small'), act: null });
    }
  }
}

// ws: { currentId, reloading, mags }
export function updateWeaponHUD(ws) {
  const order = WEAPON_ORDER;
  const cur = WEAPON_DEFS[ws.currentId];

  // top-left ammo line: "12 / ∞" or "تلقيم…"
  if (ammoEl) {
    const txt = ws.reloading
      ? RELOAD_TEXT
      : (cur ? ws.mags[ws.currentId] + ' / ∞' : '—');
    if (ammoEl._v !== txt) {
      ammoEl._v = txt;
      ammoEl.textContent = txt;
    }
    // Part 6: pulse the ammo counter when the magazine is at 25% or less
    const low = !!cur && !ws.reloading
      && ws.mags[ws.currentId] <= Math.max(1, Math.ceil((cur.magSize || 0) * 0.25));
    if (ammoEl._low !== low) {
      ammoEl._low = low;
      ammoEl.classList.toggle('low', low);
    }
  }

  // Part 6: dynamic crosshair gap — grows with spread + movement, shrinks in ADS
  if (crossEl && cur) {
    const ads = clamp(player.adsK || 0, 0, 1);
    const spread = computeSpread(cur) * (1 - (1 - FIRE_TUNING.adsSpread) * ads);
    let gap = 3 + spread * 520;
    const speed = Math.hypot(player.vel.x, player.vel.z);
    if (speed > 0.6) gap += Math.min(6, speed * 0.4) * (1 - ads * 0.6);
    if (ws.reloading) gap += 5;
    gap = Math.round(clamp(gap, 3, 36) * 10) / 10;
    if (crossEl._gap !== gap) {
      crossEl._gap = gap;
      crossEl.style.setProperty('--gap', gap + 'px');
    }
  }

  // bottom-centre weapon slots
  if (!slots) return;
  for (let i = 0; i < slots.length; i++) {
    const id = order[i];
    const def = WEAPON_DEFS[id];
    const slot = slots[i];
    const active = id === ws.currentId;
    if (slot.act !== active) {
      slot.act = active;
      slot.el.classList.toggle('active', active);
    }
    const st = !def.unlocked ? 'LOCKED' : ws.mags[id] + ' / ∞';
    if (slot.small && slot.small._v !== st) {
      slot.small._v = st;
      slot.small.textContent = st;
    }
  }
}
