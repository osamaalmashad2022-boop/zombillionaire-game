// =====================================================================
// First-person camera (Parts 4): smoothed eye height (crouch), step-cycle
// head-bob (vertical dip, lateral sway, roll), strafe lean, landing dip,
// hit / blast shake and FOV. Runs every frame (also in the menu, so the
// world is framed behind the start screen) and keeps the sky rig centred
// on the camera. Pitch is owned by the player aim only (no auto-level).
// =====================================================================
import { player } from './player.js';
import { updateSky } from '../core/sky.js';

let shakeX = 0;
let shakeY = 0;

export function updateCamera(dt, camera) {
  const bobY = player.bobY;
  const bobX = player.bobX;
  const roll = player.roll + player.bobRoll;

  // hit / blast shake (player.shake is raised by Parts 2 and 4)
  if (player.shake > 0.001) {
    shakeX = (Math.random() - 0.5) * player.shake * 0.25;
    shakeY = (Math.random() - 0.5) * player.shake * 0.25;
    player.shake = Math.max(0, player.shake - dt * 2.4);
  } else {
    shakeX = 0;
    shakeY = 0;
    player.shake = 0;
  }

  camera.position.set(
    player.pos.x + bobX * Math.cos(player.yaw),
    player.pos.y + player.eyeHeight + bobY + player.landDip + shakeY,
    player.pos.z - bobX * Math.sin(player.yaw)
  );
  // rotation order is 'YXZ' (set on the camera in main.js)
  camera.rotation.set(player.pitch + shakeX, player.yaw, roll);

  // FOV value is owned by updatePlayer (sprint 72 -> 80, ADS per weapon)
  if (Math.abs(camera.fov - player.fov) > 0.01) {
    camera.fov = player.fov;
    camera.updateProjectionMatrix();
  }

  updateSky(camera);
}
