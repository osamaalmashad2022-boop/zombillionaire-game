// =====================================================================
// Shared horizontal obstacle rules for the player and zombies: the bunker
// curved side walls (the +-X ends stay open), the oil tank, the mortar
// base and the circular map edge.
// =====================================================================
import { CFG } from '../config.js';

// Resolves one step of horizontal movement against the world obstacles.
// `pos` only needs x and z (Vector3 or plain { x, z }); `prevZ` is the z
// before this step (decides which side of the hangar wall to resolve to);
// `radius` is the mover's body radius.
export function collideWorld(pos, prevZ, radius) {
  const B = CFG.bunker;
  if (Math.abs(pos.x) < B.halfLen + 0.4) {
    const az = Math.abs(pos.z);
    if (az > B.wallZ && az < B.radius + 0.7) {
      const wasInside = Math.abs(prevZ) < B.wallZ;
      pos.z = Math.sign(prevZ || 1) * (wasInside ? B.wallZ : B.radius + 0.7);
    }
  }

  // oil tank cylinder
  const dx = pos.x - CFG.tank.pos.x, dz = pos.z - CFG.tank.pos.z;
  const minD = CFG.tank.radius + radius;
  const d = Math.hypot(dx, dz);
  if (d < minD && d > 0.0001) {
    const k = minD / d;
    pos.x = CFG.tank.pos.x + dx * k;
    pos.z = CFG.tank.pos.z + dz * k;
  }

  // mortar base
  const mdx = pos.x - CFG.mortarPos.x, mdz = pos.z - CFG.mortarPos.z;
  const mMin = 1.1 + radius;
  const md = Math.hypot(mdx, mdz);
  if (md < mMin && md > 0.0001) {
    const k = mMin / md;
    pos.x = CFG.mortarPos.x + mdx * k;
    pos.z = CFG.mortarPos.z + mdz * k;
  }

  // soft circular map edge
  const r = Math.hypot(pos.x, pos.z);
  if (r > CFG.mapLimit) {
    const k = CFG.mapLimit / r;
    pos.x *= k;
    pos.z *= k;
  }
}
