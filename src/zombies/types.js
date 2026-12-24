// =====================================================================
// Zombie data: base stats per type, tuning constants, skin palettes and
// the wave table (names + scaling). Part 5 tunes balance from here.
// =====================================================================

export const ZOMBIE_TYPES = {
  normal: {
    key: 'normal', hp: 45, speed: 1.7, scale: 1.0, width: 1.0,
    dmgPlayer: 8, dmgBunker: 6, atkInterval: 1.0, atkReach: 1.6, atkWindup: 0.3,
    stride: 0.5, lean: 0.08,
  },
  fast: {
    key: 'fast', hp: 28, speed: 3.3, scale: 0.9, width: 0.92,
    dmgPlayer: 5, dmgBunker: 3, atkInterval: 0.75, atkReach: 1.5, atkWindup: 0.2,
    stride: 0.72, lean: 0.24,
  },
  tank: {
    key: 'tank', hp: 170, speed: 1.15, scale: 1.55, width: 1.3,
    dmgPlayer: 20, dmgBunker: 15, atkInterval: 1.4, atkReach: 2.1, atkWindup: 0.45,
    stride: 0.38, lean: 0.05,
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
  deathDuration: 1.4,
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
