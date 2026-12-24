// =====================================================================
// Shop panel (Part 4): builds the upgrade cards once, opens on B
// (notifyShopToggle -> toggleShop), pauses the game by setting
// state.shopOpen before releasing the pointer lock, and closes with B,
// the close button or a backdrop click (closing re-locks the pointer).
// Card state is refreshed on open and after each purchase.
// =====================================================================
import { state } from '../state.js';
import { keys, mouse, lockPointer } from '../player/controls.js';
import { UPGRADES, describeUpgrade, buyUpgrade } from './upgrades.js';

let panel = null;
let itemsEl = null;
let moneyEl = null;
let closeBtn = null;
const cards = {};
let built = false;

function clearInput() {
  for (const k in keys) keys[k] = false;
  mouse.down = false;
}

function levelText(info) {
  if (info.repeat) return 'الاستخدامات: ' + info.level;
  if (info.id === 'mg' || info.id === 'shotgun') return info.level > 0 ? 'مفتوح' : 'مغلق';
  if (info.id === 'turret') return 'المركّب: ' + info.level + ' / ' + info.max;
  return 'المستوى ' + info.level + ' / ' + info.max;
}

export function refreshShop() {
  if (moneyEl) {
    const txt = '$' + Math.floor(state.money).toLocaleString('en-US');
    if (moneyEl._v !== txt) {
      moneyEl._v = txt;
      moneyEl.textContent = txt;
    }
  }
  for (let i = 0; i < UPGRADES.length; i++) {
    const id = UPGRADES[i].id;
    const c = cards[id];
    const info = describeUpgrade(id);
    if (!c || !info) continue;

    const lvlTxt = levelText(info);
    if (c.lvl._v !== lvlTxt) {
      c.lvl._v = lvlTxt;
      c.lvl.textContent = lvlTxt;
    }
    const priceTxt = '$' + info.price.toLocaleString('en-US');
    if (c.price._v !== priceTxt) {
      c.price._v = priceTxt;
      c.price.textContent = priceTxt;
    }
    let label, disabled;
    if (info.maxed) {
      label = 'مكتمل';
      disabled = true;
    } else if (!info.available) {
      label = 'غير متاح';
      disabled = true;
    } else if (!info.affordable) {
      label = 'لا يكفي';
      disabled = true;
    } else {
      label = 'شراء';
      disabled = false;
    }
    if (c.btn._v !== label) {
      c.btn._v = label;
      c.btn.textContent = label;
    }
    if (c.btn.disabled !== disabled) c.btn.disabled = disabled;
  }
}

function buildCards() {
  if (!itemsEl) return;
  for (let i = 0; i < UPGRADES.length; i++) {
    const u = UPGRADES[i];
    const card = document.createElement('div');
    card.className = 'shopItem';

    const name = document.createElement('h3');
    name.textContent = u.name;
    const desc = document.createElement('div');
    desc.className = 'shopDesc';
    desc.textContent = u.desc;
    const meta = document.createElement('div');
    meta.className = 'shopMeta';
    const lvl = document.createElement('span');
    lvl.className = 'shopLvl';
    const price = document.createElement('b');
    price.className = 'shopPrice';
    meta.appendChild(lvl);
    meta.appendChild(price);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shopBuy';
    btn.addEventListener('click', e => {
      if (e && e.stopPropagation) e.stopPropagation();
      if (buyUpgrade(u.id)) refreshShop();
    });

    card.appendChild(name);
    card.appendChild(desc);
    card.appendChild(meta);
    card.appendChild(btn);
    itemsEl.appendChild(card);
    cards[u.id] = { card, lvl, price, btn };
  }
  built = true;
}

export function initShop() {
  panel = document.getElementById('shopPanel');
  itemsEl = document.getElementById('shopItems');
  moneyEl = document.getElementById('shopMoney');
  closeBtn = document.getElementById('shopClose');

  if (panel) {
    panel.addEventListener('click', e => {
      if (e && e.target === panel) closeShop();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', e => {
      if (e && e.stopPropagation) e.stopPropagation();
      closeShop();
    });
  }
  if (!built) buildCards();
  refreshShop();
}

export function openShop() {
  if (state.mode !== 'playing' || state.shopOpen) return;
  // set shopOpen BEFORE releasing the pointer lock: controls.js only
  // pauses on pointer-lock loss while shopOpen is false
  state.shopOpen = true;
  clearInput();
  try {
    if (typeof document.exitPointerLock === 'function') document.exitPointerLock();
  } catch (e) { /* ignore */ }
  if (panel) panel.classList.remove('hidden');
  refreshShop();
}

export function closeShop() {
  if (!state.shopOpen) return;
  if (panel) panel.classList.add('hidden');
  state.shopOpen = false;
  clearInput();
  try {
    lockPointer();
  } catch (e) { /* ignore */ }
}

export function toggleShop() {
  if (state.shopOpen) closeShop();
  else if (state.mode === 'playing') openShop();
}
