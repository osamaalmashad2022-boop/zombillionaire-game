// =====================================================================
// Weapon definitions (Part 3). One object per weapon with combat stats
// and viewmodel animation values. `unlocked` gates the machine gun and
// shotgun; Part 4's shop calls weapons.unlock(id), edits fields on the
// def (via weapons.getDef) and then weapons.refresh().
// =====================================================================
export const WEAPON_ORDER = ['pistol', 'mg', 'shotgun'];

export const FIRE_TUNING = {
  swapLower: 0.16,      // seconds to lower the old gun
  swapRaise: 0.18,      // seconds to raise the new gun
  emptyCooldown: 0.25,  // dry-fire click cooldown
  pitchLimit: 1.45,     // same clamp as mouse look in controls.js
  pelletMax: 16,        // hard cap for def.pellets
};

export const WEAPON_DEFS = {
  pistol: {
    id: 'pistol',
    name: 'PISTOL',
    shortName: 'PISTOL',
    unlocked: true,
    mode: 'semi',
    magSize: 12,
    damage: 26,
    pellets: 1,
    headMult: 2.0,
    fireInterval: 0.22,
    reloadTime: 1.1,
    range: 120,
    spread: 0.004,
    moveSpreadPenalty: 0,
    sprintSpreadPenalty: 0,
    recoilPitch: 0.012,
    recoilYaw: 0.004,
    sound: 'pistol',
    // viewmodel animation (metres / radians)
    vmKickBack: 0.055,
    vmKickUp: 0.012,
    vmKickPitch: 0.16,
    vmKickRoll: 0.05,
    vmRecover: 16,
    muzzle: [0, 0.046, -0.215],
  },

  mg: {
    id: 'mg',
    name: 'MACHINE GUN',
    shortName: 'MG',
    unlocked: false,
    mode: 'auto',
    magSize: 30,
    damage: 15,
    pellets: 1,
    headMult: 2.0,
    fireInterval: 0.085,
    reloadTime: 1.9,
    range: 120,
    spread: 0.014,
    moveSpreadPenalty: 0.012,
    sprintSpreadPenalty: 0.02,
    recoilPitch: 0.005,
    recoilYaw: 0.004,
    sound: 'mg',
    vmKickBack: 0.035,
    vmKickUp: 0.008,
    vmKickPitch: 0.08,
    vmKickRoll: 0.03,
    vmRecover: 14,
    muzzle: [0, 0.034, -0.55],
  },

  shotgun: {
    id: 'shotgun',
    name: 'SHOTGUN',
    shortName: 'SHOTGUN',
    unlocked: false,
    mode: 'semi',
    magSize: 6,
    damage: 9,
    pellets: 8,
    headMult: 1.5,
    fireInterval: 0.85,
    reloadTime: 2.0,
    range: 40,
    spread: 0.07,
    moveSpreadPenalty: 0,
    sprintSpreadPenalty: 0,
    recoilPitch: 0.038,
    recoilYaw: 0.008,
    sound: 'shotgun',
    vmKickBack: 0.085,
    vmKickUp: 0.02,
    vmKickPitch: 0.26,
    vmKickRoll: 0.09,
    vmRecover: 9,
    muzzle: [0, 0.046, -0.61],
  },
};
