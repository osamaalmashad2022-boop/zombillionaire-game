// =====================================================================
// Economy system glue (Part 4): owns the market price + auto-sell far
// from the market panel, oil drops, turrets, the mortar and the shop.
// Registers one system ({ update, onGameStart, onShopToggle }) with the
// Part 1 registry and exports `economy` for Part 5 (reset, closeShop,
// getUpgrades, turrets, mortar). Imports the new shop.css once.
// =====================================================================
import '../styles/shop.css';
import { registerSystem } from '../core/systems.js';
import { state } from '../state.js';
import { ECONOMY_INIT } from '../economy/defs.js';
import { initOil, updateDrops, resetOil } from '../economy/oil.js';
import { initMarket, updateMarket, resetMarket } from '../economy/market.js';
import {
  initTurrets, updateTurrets, resetTurrets, addTurret, countTurrets, maxTurrets,
} from './turrets.js';
import {
  initMortar, updateMortar, resetMortar, level as mortarLevel, upgrade as mortarUpgrade,
} from './mortar.js';
import { initShop, toggleShop, closeShop, refreshShop } from '../shop/shop.js';
import { resetUpgrades, getUpgrades } from '../shop/upgrades.js';

// Full economy reset for a game start / restart and for the initial state.
function resetEconomy() {
  state.money = ECONOMY_INIT.money;
  state.totalEarned = ECONOMY_INIT.totalEarned;
  state.oil = ECONOMY_INIT.oil;
  state.oilStored = ECONOMY_INIT.oilStored;
  state.tankCap = ECONOMY_INIT.tankCap;
  state.sellRate = ECONOMY_INIT.sellRate;
  state.price = ECONOMY_INIT.price;

  resetUpgrades();  // upgrade levels 0 + base weapon stats + weapons.refresh()
  resetOil();
  resetMarket();
  resetTurrets();
  resetMortar();
  refreshShop();
}

export const economy = {
  reset: resetEconomy,
  closeShop,
  getUpgrades,
  turrets: { addTurret, count: countTurrets, max: maxTurrets, reset: resetTurrets },
  mortar: { level: mortarLevel, upgrade: mortarUpgrade, reset: resetMortar },
};

function update(dt) {
  updateMarket(dt);   // price walk, auto-sell, cached DOM + chart (~10 Hz)
  updateDrops(dt);    // death scan, magnet, collection
  updateTurrets(dt);
  updateMortar(dt);   // shell flight + explosions
}

function onGameStart() {
  closeShop();
  resetEconomy();
}

function onShopToggle() {
  toggleShop();
}

export function initEconomy({ scene, world }) {
  initOil({ scene, groundHeight: world.groundHeight });
  initMarket();
  initTurrets({ scene, world });
  initMortar({ scene, world });
  initShop();
  resetEconomy();
  registerSystem({ update, onGameStart, onShopToggle });
}
