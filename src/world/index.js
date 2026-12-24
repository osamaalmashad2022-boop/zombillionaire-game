// =====================================================================
// World assembly: builds terrain, scenery, bunker, oil tank, defenses
// and returns the shared `world` object used by movement and later parts.
// =====================================================================
import { CFG } from '../config.js';
import { buildTerrain, groundHeight, duneHeight } from './terrain.js';
import { buildScenery } from './scenery.js';
import { buildBunker } from './bunker.js';
import { buildOilTank } from './oilTank.js';
import { buildDefenses } from './defenses.js';

export function buildWorld(scene) {
  buildTerrain(scene);
  const { dust } = buildScenery(scene);
  const { group: bunkerGroup } = buildBunker(scene);
  const { group: tankGroup } = buildOilTank(scene);

  const world = {
    groundHeight,
    duneHeight,
    bunkerGroup,
    tankGroup,
    mortarPos: CFG.mortarPos.clone(),
    mortarGroup: null,
    turretAnchors: [],
    dust,
  };

  buildDefenses(scene, world);
  return world;
}
