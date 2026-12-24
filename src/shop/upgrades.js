// =====================================================================
// Shop upgrades (Part 4): the ten upgrade definitions, per-level price
// scaling, availability checks, effects (through the Part 3 weapons API
// and the turret / mortar APIs) and reset logic that restores the base
// weapon stats and locks the MG / shotgun again for a new run.
// =====================================================================
import { state } from '../state.js';
import { audio } from '../audio/audio.js';
import { clamp } from '../utils/math.js';
import { weapons } from '../systems/weapons.js';
import { addTurret, countTurrets, maxTurrets } from '../systems/turrets.js';
import { upgrade as mortarUpgrade } from '../systems/mortar.js';
import { WEAPON_BASE } from '../economy/defs.js';

export const UPGRADES = [
  {
    id: 'pistolDamage', name: 'قوة المسدس',
    desc: 'يزيد ضرر المسدس 6 لكل مستوى.',
    base: 120, mult: 1.6, max: 6,
  },
  {
    id: 'magSize', name: 'سعة المخازن',
    desc: 'يزيد مخزن المسدس 3، الرشاش 8، والبندقية 1 لكل مستوى.',
    base: 140, mult: 1.55, max: 5,
  },
  {
    id: 'mg', name: 'رشاش آلي',
    desc: 'يفتح الرشاش الآلي (مفتاح 2).',
    base: 450, mult: 1, max: 1,
  },
  {
    id: 'shotgun', name: 'بندقية رش',
    desc: 'يفتح بندقية الرش (مفتاح 3).',
    base: 380, mult: 1, max: 1,
  },
  {
    id: 'turret', name: 'مدفع آلي',
    desc: 'ينصب مدفعًا آليًا على منصة فارغة حول المخبأ.',
    base: 300, mult: 1.5, max: 4,
  },
  {
    id: 'mortar', name: 'هاون',
    desc: 'يفعّل الهاون الدوري؛ كل مستوى يزيد الضرر ومدى الانفجار.',
    base: 600, mult: 1.6, max: 3,
  },
  {
    id: 'tankCap', name: 'سعة الخزان',
    desc: 'يزيد سعة الخزان 20 جالون.',
    base: 160, mult: 1.55, max: 5,
  },
  {
    id: 'sellRate', name: 'سرعة البيع',
    desc: 'يزيد سرعة البيع 2 جالون/ث.',
    base: 180, mult: 1.55, max: 6,
  },
  {
    id: 'bunkerRepair', name: 'إصلاح المخبأ',
    desc: 'يعيد 40 نقطة صحة للمخبأ (حتى الحد الأقصى).',
    base: 90, mult: 1.3, max: 0, repeat: true,
  },
  {
    id: 'playerHeal', name: 'علاج اللاعب',
    desc: 'يعيد 40 نقطة لصحة اللاعب (حتى الحد الأقصى).',
    base: 70, mult: 1.3, max: 0, repeat: true,
  },
];

const BY_ID = {};
const levels = {};
for (let i = 0; i < UPGRADES.length; i++) {
  BY_ID[UPGRADES[i].id] = UPGRADES[i];
  levels[UPGRADES[i].id] = 0;
}

export function priceOf(id) {
  const def = BY_ID[id];
  if (!def) return Infinity;
  return Math.round(def.base * Math.pow(def.mult, levels[id] || 0));
}

function isAvailable(id) {
  switch (id) {
    case 'turret':
      return countTurrets() < maxTurrets();
    case 'bunkerRepair':
      return state.bunkerHP < state.bunkerMax - 0.5;
    case 'playerHeal':
      return state.playerHP < state.playerMax - 0.5;
    default:
      return true;
  }
}

// Snapshot for the shop cards and for Part 5.
export function describeUpgrade(id) {
  const def = BY_ID[id];
  if (!def) return null;
  const level = levels[id] || 0;
  const maxed = def.repeat ? false : level >= def.max;
  const available = maxed ? false : isAvailable(id);
  const price = priceOf(id);
  const affordable = state.money >= price;
  return {
    id,
    name: def.name,
    desc: def.desc,
    level,
    max: def.max,
    repeat: !!def.repeat,
    price,
    maxed,
    available,
    affordable,
    canBuy: !maxed && available && affordable,
  };
}

export function getUpgrades() {
  const out = [];
  for (let i = 0; i < UPGRADES.length; i++) out.push(describeUpgrade(UPGRADES[i].id));
  return out;
}

function applyEffect(id) {
  switch (id) {
    case 'pistolDamage': {
      const d = weapons.getDef('pistol');
      if (d) {
        d.damage += 6;
        weapons.refresh();
      }
      break;
    }
    case 'magSize': {
      const p = weapons.getDef('pistol');
      const m = weapons.getDef('mg');
      const s = weapons.getDef('shotgun');
      if (p) p.magSize += 3;
      if (m) m.magSize += 8;
      if (s) s.magSize += 1;
      weapons.refresh();
      break;
    }
    case 'mg':
      weapons.unlock('mg');
      break;
    case 'shotgun':
      weapons.unlock('shotgun');
      break;
    case 'turret':
      addTurret();
      break;
    case 'mortar':
      mortarUpgrade();
      break;
    case 'tankCap':
      state.tankCap += 20;
      break;
    case 'sellRate':
      state.sellRate += 2;
      break;
    case 'bunkerRepair':
      state.bunkerHP = clamp(state.bunkerHP + 40, 0, state.bunkerMax);
      break;
    case 'playerHeal':
      state.playerHP = clamp(state.playerHP + 40, 0, state.playerMax);
      break;
    default:
      break;
  }
}

// Buys one level if allowed; returns true on success.
export function buyUpgrade(id) {
  const info = describeUpgrade(id);
  if (!info || !info.canBuy) return false;
  state.money -= info.price;
  levels[id] = info.level + 1;
  applyEffect(id);
  audio.play('buy');
  return true;
}

// Back to level 0 and base Part 3 weapon stats (MG / shotgun locked).
export function resetUpgrades() {
  for (let i = 0; i < UPGRADES.length; i++) levels[UPGRADES[i].id] = 0;

  for (const id in WEAPON_BASE) {
    const def = weapons.getDef(id);
    const base = WEAPON_BASE[id];
    if (!def || !base) continue;
    def.damage = base.damage;
    def.headMult = base.headMult;
    def.magSize = base.magSize;
    def.fireInterval = base.fireInterval;
    def.reloadTime = base.reloadTime;
    def.unlocked = base.unlocked;
  }
  weapons.refresh();
}
