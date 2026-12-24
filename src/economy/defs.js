// =====================================================================
// Economy tunables (Part 4): oil per kill, drop collection, market price
// walk, initial economy values and the base Part 3 weapon stats that
// the shop restores on every game start.
// =====================================================================
export const OIL_PER_KILL = { normal: 2, fast: 1, tank: 8 };
export const OIL_FALLBACK = 2;

export const OIL_TUNING = {
  poolSize: 48,
  pickupRadius: 1.6,
  magnetRadius: 3.2,
  magnetSpeed: 7.5,   // m/s drift toward the player
  bobAmp: 0.07,
  glowSize: 1.15,
};

export const MARKET = {
  floor: 2.2,
  peak: 5.8,
  start: 3.2,
  revert: 0.1,        // pull toward the middle of the range (1/s)
  vol: 0.9,           // random drift strength ($/s)
  sampleEvery: 0.5,   // seconds between chart samples
  history: 120,       // 60 s of samples
  redrawEvery: 0.1,   // chart + panel DOM refresh (~10 Hz)
  saleTickEvery: 0.45,
};

// Starting values for one run (match src/state.js defaults).
export const ECONOMY_INIT = {
  money: 0,
  totalEarned: 0,
  oil: 0,
  oilStored: 0,
  tankCap: 60,
  sellRate: 3,
  price: MARKET.start,
};

// Base weapon stats from Part 3. Restored on game start before
// weapons.refresh(), so upgrades never carry over between runs.
export const WEAPON_BASE = {
  pistol: { damage: 26, headMult: 2.0, magSize: 12, fireInterval: 0.22, reloadTime: 1.1, unlocked: true },
  mg: { damage: 15, headMult: 2.0, magSize: 30, fireInterval: 0.085, reloadTime: 1.9, unlocked: false },
  shotgun: { damage: 9, headMult: 1.5, magSize: 6, fireInterval: 0.85, reloadTime: 2.0, unlocked: false },
};
