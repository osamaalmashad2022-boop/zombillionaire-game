// =====================================================================
// First-person movement: WASD/arrows, Shift sprint, collision against the
// bunker, oil tank, mortar and the map edge, ground following, head-bob
// and sprint FOV kick. The collision rules are reused by zombies (Part 2).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { player } from './player.js';
import { keys } from './controls.js';
import { clamp, lerp } from '../utils/math.js';
import { groundHeight } from '../world/terrain.js';
import { collideWorld } from '../world/collision.js';

const _wish = new THREE.Vector3();
const _next = { x: 0, z: 0 };

export function updatePlayer(dt) {
  const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
  const s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  // forward = (-sinY, 0, -cosY), right = (cosY, 0, -sinY)
  _wish.set(-sinY * f + cosY * s, 0, -cosY * f - sinY * s);
  const hasInput = _wish.lengthSq() > 0.0001;
  if (hasInput) _wish.normalize();

  player.sprinting = hasInput && (keys.ShiftLeft || keys.ShiftRight) && f > 0;
  const maxSpeed = player.sprinting ? CFG.sprintSpeed : CFG.walkSpeed;
  const k = 1 - Math.exp(-CFG.accel * dt);
  player.vel.x = lerp(player.vel.x, _wish.x * maxSpeed, k);
  player.vel.z = lerp(player.vel.z, _wish.z * maxSpeed, k);

  const prevX = player.pos.x, prevZ = player.pos.z;
  _next.x = prevX + player.vel.x * dt;
  _next.z = prevZ + player.vel.z * dt;
  collideWorld(_next, prevZ, CFG.playerRadius);

  // if a collision changed the move, kill most of the velocity into the wall
  // so the player slides along it instead of sticking
  if (dt > 0) {
    player.vel.x = ((_next.x - prevX) / dt) * 0.6 + player.vel.x * 0.4;
    player.vel.z = ((_next.z - prevZ) / dt) * 0.6 + player.vel.z * 0.4;
  }

  player.pos.x = _next.x;
  player.pos.z = _next.z;
  player.pos.y = lerp(player.pos.y, groundHeight(player.pos.x, player.pos.z), 1 - Math.exp(-12 * dt));

  // head-bob: phase and amplitude from ground speed
  const speed = Math.hypot(player.vel.x, player.vel.z);
  const moving = speed > 0.4;
  const targetAmp = moving ? (player.sprinting ? 1.45 : 1.0) * clamp(speed / CFG.walkSpeed, 0, 1.3) : 0;
  player.bobAmp = lerp(player.bobAmp, targetAmp, 1 - Math.exp(-9 * dt));
  if (moving) player.bobPhase += dt * (6.4 + speed * 0.62);

  // sprint FOV kick (applied to the camera by updateCamera)
  const targetFov = player.sprinting && moving ? CFG.fovSprint : CFG.fovBase;
  player.fov = lerp(player.fov, targetFov, 1 - Math.exp(-8 * dt));
}
