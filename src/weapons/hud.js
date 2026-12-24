// =====================================================================
// Weapon HUD (Part 3): ammo readout in #hudAmmo and the three existing
// .slot divs in #weaponSlots (active class + <small> text). Only the
// DOM from index.html is used; comments in hud.css stay untouched. All
// writes are cached on the element (`_v` / `_act`).
// =====================================================================
import { WEAPON_DEFS, WEAPON_ORDER } from './defs.js';

const RELOAD_TEXT = 'تلقيم…';
let ammoEl = null;
let slots = null;

export function initWeaponHUD() {
  ammoEl = document.getElementById('hudAmmo');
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

  // top-left ammo line: "12 / ∞" or "تلقيم…"
  if (ammoEl) {
    const cur = WEAPON_DEFS[ws.currentId];
    const txt = ws.reloading
      ? RELOAD_TEXT
      : (cur ? ws.mags[ws.currentId] + ' / ∞' : '—');
    if (ammoEl._v !== txt) {
      ammoEl._v = txt;
      ammoEl.textContent = txt;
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
