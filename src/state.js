// =====================================================================
// Shared runtime state. Part 1 changes only mode, time and muted; the
// economy and combat fields are placeholders that the HUD reads and
// Parts 2-4 fill.
// =====================================================================
export const state = {
  mode: 'menu',          // 'menu' | 'playing' | 'paused' ('over' in Part 5)
  shopOpen: false,       // Part 4
  time: 0,
  muted: false,

  // economy (Parts 3-4)
  money: 0,
  totalEarned: 0,
  oil: 0,
  tankCap: 60,
  oilStored: 0,
  sellRate: 3,
  price: 3.2,

  // combat (Part 2)
  kills: 0,
  wave: 0,
  bunkerHP: 200, bunkerMax: 200,
  playerHP: 100, playerMax: 100,
};
