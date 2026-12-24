// =====================================================================
// Zombie system glue: builds the pool, registers the Part 2 system with
// the Part 1 registry (waves + AI update, wave start on game start) and
// exports the public `zombies` API for Parts 3-5.
// =====================================================================
import { registerSystem } from '../core/systems.js';
import {
  initPool, aliveList, spawnZombie, damageZombie, raycastZombies,
  forEachAlive, resetPool,
} from '../zombies/pool.js';
import { updateWaves, resetWaves, isWaveActive, beginWave } from '../zombies/waves.js';
import { updateZombies } from '../zombies/ai.js';

function reset() {
  resetPool();
  resetWaves();
}

// Public API: Part 3 uses raycast + damage; Part 4 uses forEachAlive + damage.
export const zombies = {
  aliveList,
  spawn: spawnZombie,
  damage: damageZombie,
  raycast: raycastZombies,
  forEachAlive,
  reset,
  isWaveActive,
};

export function initZombies({ scene, world }) {
  initPool({ scene, groundHeight: world.groundHeight });
  resetWaves();

  registerSystem({
    update(dt) {
      // waves first so new spawns are already in the world for this frame's AI
      updateWaves(dt);
      updateZombies(dt);
    },
    onGameStart() {
      zombies.reset();
      beginWave(1);
    },
    onPause() {
      // the main loop stops calling update while paused; nothing to do
    },
  });
}
