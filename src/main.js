// =====================================================================
// Entry point: builds the renderer, scene, camera, lights, sky and world,
// wires UI and controls, then runs the main loop.
//
// Loop order each frame:
//   updatePlayer(dt)  ->  runUpdates(dt) [systems from Parts 2-5]
//   ->  updateCamera(dt)  ->  dust  ->  updateHUD()  ->  render
// Part 5 adds the session system (game over / restart / N skip) and an
// adaptive pixel-ratio cap that steps down 1.5 -> 1.25 -> 1.0 on slow
// frames during play and never goes back up.
// Gameplay updates run only while state.mode === 'playing' and the shop
// is closed; the camera and HUD run every frame so the menu shows the
// desert behind the start card.
// =====================================================================
import * as THREE from 'three';
import './styles/base.css';
import './styles/hud.css';

import { CFG, FOG_COLOR } from './config.js';
import { state } from './state.js';
import { createRenderer } from './core/renderer.js';
import { createSky } from './core/sky.js';
import { createLighting } from './core/lighting.js';
import { runUpdates, notifyResize } from './core/systems.js';
import { buildWorld } from './world/index.js';
import { initZombies } from './systems/zombies.js';
import { initWeapons } from './systems/weapons.js';
import { initEconomy } from './systems/economy.js';
import { initSession, restartRun } from './systems/session.js';
import { player } from './player/player.js';
import { initControls, startGame, resumeGame } from './player/controls.js';
import { updatePlayer } from './player/movement.js';
import { updateCamera } from './player/camera.js';
import { initHUD, updateHUD } from './ui/hud.js';
import { initScreens } from './ui/screens.js';

const renderer = createRenderer(document.body);
if (renderer) boot(renderer);

function boot(renderer) {
  // ---------------- scene + camera ----------------
  const scene = new THREE.Scene();
  scene.background = FOG_COLOR.clone();
  scene.fog = new THREE.Fog(FOG_COLOR, 55, 300);

  const camera = new THREE.PerspectiveCamera(CFG.fovBase, window.innerWidth / window.innerHeight, 0.08, 1400);
  camera.rotation.order = 'YXZ';

  // ---------------- lights, sky, world ----------------
  createLighting(scene);
  createSky(scene);
  const world = buildWorld(scene);
  initZombies({ scene, world });
  initWeapons({ scene, camera });
  initEconomy({ scene, world });
  initSession();

  // ---------------- input, UI ----------------
  initControls({ renderer, camera });
  initScreens({ onStart: startGame, onResume: resumeGame, onRestart: restartRun });
  initHUD();

  // ---------------- adaptive quality (Part 5) ----------------
  // Pixel-ratio cap: starts at 1.5, steps down to 1.25 then 1.0, never up.
  let qualityCap = 1.5;
  function applyQuality() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qualityCap));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  applyQuality();
  let frameEma = 1 / 60; // smoothed frame time in seconds
  let slowT = 0;         // seconds the smoothed frame time stayed > 26 ms

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    applyQuality();
    notifyResize();
  });

  // menu background: place the camera at the spawn point, looking at the bunker
  player.pos.y = world.groundHeight(player.pos.x, player.pos.z);
  updateCamera(0.016, camera);
  updateHUD();

  const loading = document.getElementById('loading');
  if (loading) loading.remove();

  // ---------------- main loop ----------------
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const rawDt = clock.getDelta();
    const dt = Math.min(rawDt, 0.05);

    if (state.mode === 'playing' && !state.shopOpen) {
      state.time += dt;
      updatePlayer(dt);
      runUpdates(dt);
    }

    // adaptive quality watcher: only during active play, after 2 s of run
    const sample = Math.min(rawDt, 0.25);
    frameEma += (sample - frameEma) * 0.05;
    if (state.mode === 'playing' && !state.shopOpen && state.time > 2 && qualityCap > 1.0) {
      if (frameEma > 0.026) {
        slowT += sample;
        if (slowT >= 3) {
          qualityCap = Math.max(1.0, qualityCap - 0.25);
          applyQuality();
          slowT = 0;
          frameEma = 1 / 60;
        }
      } else {
        slowT = 0;
      }
    } else {
      slowT = 0;
    }

    updateCamera(dt, camera);
    if (world.dust) world.dust.update(dt, camera.position.x, camera.position.z);
    updateHUD();
    renderer.render(scene, camera);
  }

  animate();
}
