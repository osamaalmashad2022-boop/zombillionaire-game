// =====================================================================
// Systems registry — the extension point for Parts 2-5.
//
// A system is a plain object with any of these optional methods:
//   update(dt)                 per-frame gameplay update (playing only)
//   onFire()                   left mouse button pressed while locked
//   onGameStart()              the player started or restarted the game
//   onPause()                  the game was paused
//   onResize()                 the window was resized
//   onShopToggle()             the B key was pressed (Part 4)
//
// Later parts register their systems here (registerSystem), so the main
// loop and the controls never need to know about them.
// =====================================================================
const systems = [];

function call(name, arg) {
  for (let i = 0; i < systems.length; i++) {
    const fn = systems[i][name];
    if (typeof fn === 'function') fn(arg);
  }
}

export function registerSystem(system) {
  if (!system || typeof system !== 'object') return;
  systems.push(system);
}

export function runUpdates(dt) {
  for (let i = 0; i < systems.length; i++) {
    const fn = systems[i].update;
    if (typeof fn === 'function') fn(dt);
  }
}

export function runFire() { call('onFire'); }
export function notifyGameStart() { call('onGameStart'); }
export function notifyPause() { call('onPause'); }
export function notifyResize() { call('onResize'); }
export function notifyShopToggle() { call('onShopToggle'); }
