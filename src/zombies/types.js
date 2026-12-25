// =====================================================================
// Zombie data: base stats per type, tuning constants, skin palettes and
// the wave table (names + scaling). Part 5 tunes balance from here.
// =====================================================================

export const ZOMBIE_TYPES = {
  normal: {
    key: 'normal', hp: 45, speed: 1.7, scale: 1.0, width: 1.0,
    dmgPlayer: 8, dmgBunker: 6, atkInterval: 1.0, atkReach: 1.6, atkWindup: 0.3,
    stride: 0.5, lean: 0.08,
    // visual-only fields (Part 2): spine hunch, arm reach / elbow ranges (rad),
    // metres of ground covered by one full stride cycle at scale 1, sway amounts.
    hunch: 0.08, reachMin: 1.15, reachMax: 1.45, elbowMin: 0.25, elbowMax: 0.6,
    cycleLen: 1.45, armSpread: 0.12, bodyRoll: 0.055, bob: 0.04, stepHeavy: 0,
  },
  fast: {
    key: 'fast', hp: 28, speed: 3.3, scale: 0.9, width: 0.92,
    dmgPlayer: 5, dmgBunker: 3, atkInterval: 0.75, atkReach: 1.5, atkWindup: 0.2,
    stride: 0.72, lean: 0.24,
    hunch: 0.2, reachMin: 1.2, reachMax: 1.45, elbowMin: 0.3, elbowMax: 0.55,
    cycleLen: 1.55, armSpread: 0.16, bodyRoll: 0.07, bob: 0.045, stepHeavy: 0,
  },
  tank: {
    key: 'tank', hp: 170, speed: 1.15, scale: 1.55, width: 1.3,
    dmgPlayer: 20, dmgBunker: 15, atkInterval: 1.4, atkReach: 2.1, atkWindup: 0.45,
    stride: 0.38, lean: 0.05,
    hunch: 0.06, reachMin: 1.02, reachMax: 1.3, elbowMin: 0.35, elbowMax: 0.6,
    cycleLen: 1.3, armSpread: 0.22, bodyRoll: 0.09, bob: 0.06, stepHeavy: 1,
  },
};

export const ZOMBIE_TUNING = {
  spawnRingMin: 64,
  spawnRingMax: 84,
  aggroDist: 14,
  minSpawnDist: 20,
  retargetInterval: 0.5,
  shadowDist: 30,
  waveBreak: 4.5,
  // visual death timing (Part 2): fall, lie 2.2 s, sink 1 s -> ai releases at 3.2 s
  deathDuration: 3.2,
  hitFlash: 0.2,
  flinchTime: 0.15,
  attackRecover: 0.42,
  attackStrike: 0.12,
  separation: 0.9,
  groanCooldown: 0.35,
  groanRadius: 30,
  maxWaveTotal: 240,
  firstSpawnDelay: 0.6,
  capRetry: 0.2,
};

// Skin colours: greens for normal, paler yellow-green for fast, grey-green for tank.
export const Z_SKIN_PALETTES = {
  normal: [0x6fae54, 0x7db85e, 0x5e9a4a, 0x86b06a],
  fast: [0x9ab56a, 0xa7bd75, 0x8aa95e, 0xb0b98a],
  tank: [0x5b7a52, 0x667e58, 0x52704a, 0x6e7f60],
};

// Part 2 visual-only per-zombie variation palettes (no stat effect).
// 8 dusty shirt colours and 6 dark pants colours.
export const Z_SHIRT_PALETTE = [
  0x8c4a42, 0x4f6278, 0xa8863c, 0x6b7a52,
  0x9a5a32, 0x6a4a66, 0x3f6a68, 0xb8ab90,
];
export const Z_PANTS_PALETTE = [
  0x3d4254, 0x4a4038, 0x2f3a33, 0x453a3f, 0x3a3540, 0x52483a,
];
export const Z_HAIR_VARIANTS = 3;

export const HORDE_NAMES = [
  'DALLAS HORDE',
  'EL PASO HORDE',
  'LUBBOCK HORDE',
  'AMARILLO HORDE',
  'ABILENE HORDE',
  'ODESSA HORDE',
  'MIDLAND HORDE',
  'PECOS HORDE',
  'RIO GRANDE HORDE',
  'MOJAVE HORDE',
  'SONORA HORDE',
  'DEATH VALLEY HORDE',
];

const ROMAN = ['', ' II', ' III', ' IV', ' V', ' VI', ' VII', ' VIII', ' IX', ' X'];

// Wave table: one place for names, counts and all per-wave scaling.
export function waveConfig(n) {
  const k = Math.max(0, n - 1);
  const idx = (n - 1) % HORDE_NAMES.length;
  const cycle = Math.floor((n - 1) / HORDE_NAMES.length);
  const suffix = cycle === 0 ? '' : (cycle < ROMAN.length ? ROMAN[cycle] : ' ' + (cycle + 1));
  return {
    name: HORDE_NAMES[idx] + suffix,
    total: Math.min(ZOMBIE_TUNING.maxWaveTotal, Math.round(10 + 6 * k + 0.8 * k * k)),
    hpMul: 1 + 0.12 * k,
    speedMul: Math.min(1.4, 1 + 0.025 * k),
    dmgMul: Math.min(1.8, 1 + 0.08 * k),
    spawnInterval: Math.max(0.18, 1.0 - 0.06 * k),
    fastChance: n <= 1 ? 0 : Math.min(0.5, 0.10 + 0.05 * (n - 2)),
    tankEvery: n >= 3 ? 9 : 0,
  };
}
