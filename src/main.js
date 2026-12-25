// =====================================================================
// Entry point (Parts 1-6): builds the renderer, scene, camera, lights,
// sky and world, wires UI and controls, then runs the main loop.
//
// Loop order each frame:
//   fixed gameplay steps (1/60 s, max 4) [updatePlayer -> runUpdates]
//   -> adaptive quality watcher -> menu drift -> updateCamera -> dust
//   -> updateHUD -> render
// Part 6 changes:
//   - fixed-step accumulator for gameplay (real-time down to ~15 fps,
//     backlog clamped to one step so there is no spiral of death);
//   - adaptive quality v2: 4 levels adjust pixel ratio 1.5/1.25/1.0/0.85,
//     shadow map 2048/1024, dust density and grass visibility; down after
//     2 s slow, up after 10 s fast (one step, capped at the original);
//   - the start screen camera drifts slowly (yaw / pitch sway) over the
//     live scene instead of showing a static frame.
// Gameplay updates run only while state.mode === 'playing' and the shop
// is closed; the camera and HUD run every frame.
// =====================================================================
import * as THREE from 'three';
import './styles/base.css';
import './styles/hud.css';

import { CFG, FOG_COLOR, VISUAL } from './config.js';
import { state } from './state.js';
import { createRenderer, setPixelCap } from './core/renderer.js';
import { createSky } from './core/sky.js';
import { createLighting } from './core/lighting.js';
import { runUpdates, notifyResize } from './core/systems.js';
import { buildWorld } from './world/index.js';
import { initZombies } from './systems/zombies.js';
import { setZombieCamera } from './zombies/pool.js';
import { initWeapons } from './systems/weapons.js';
import { initEconomy } from './systems/economy.js';
import { initSession, restartRun } from './systems/session.js';
import { player } from './player/player.js';
import { initControls, startGame, resumeGame } from './player/controls.js';
import { updatePlayer } from './player/movement.js';
import { updateCamera } from './player/camera.js';
import { initHUD, updateHUD } from './ui/hud.js';
import { initScreens } from './ui/screens.js';
import { getTimeScale } from './weapons/effects.js';

const renderer = createRenderer(document.body);
if (renderer) boot(renderer);

function boot(renderer) {
  // ---------------- scene + camera ----------------
  const scene = new THREE.Scene();
  scene.background = FOG_COLOR.clone();
  scene.fog = new THREE.Fog(FOG_COLOR, VISUAL.fogNear, VISUAL.fogFar);

  const camera = new THREE.PerspectiveCamera(CFG.fovBase, window.innerWidth / window.innerHeight, 0.08, 1400);
  camera.rotation.order = 'YXZ';

  // ---------------- lights, sky, world ----------------
  createLighting(scene, renderer);
  createSky(scene);
  const world = buildWorld(scene);
  initZombies({ scene, world });
  initWeapons({ scene, camera });
  initEconomy({ scene, world });
  initSession();
  setZombieCamera(camera);

  // ---------------- input, UI ----------------
  initControls({ renderer, camera });
  initScreens({ onStart: startGame, onResume: resumeGame, onRestart: restartRun });
  initHUD();

  // ---------------- adaptive quality v2 (Part 6) ----------------
  // Step 0 = original quality. Each step trades sharpness / shadows / dust /
  // grass. Down after 2 s of slow frames, up after 10 s of fast frames.
  const QUALITY = [
    { pr: 1.5, shadow: 2048, dust: 1.0, grass: true },
    { pr: 1.25, shadow: 2048, dust: 0.75, grass: true },
    { pr: 1.0, shadow: 1024, dust: 0.5, grass: true },
    { pr: 0.85, shadow: 1024, dust: 0.35, grass: false },
  ];
  const MAX_QUALITY_LEVEL = QUALITY.length - 1;
  const MIN_PIXEL_CAP = QUALITY[MAX_QUALITY_LEVEL].pr;
  let qLevel = 0;
  let shadowLights = [];
  scene.traverse(o => {
    if (o.isLight && o.castShadow && o.shadow) shadowLights.push(o);
  });
  const grassMesh = scene.getObjectByName('grassTufts');

  function applyQualityLevel(level, initial) {
    qLevel = Math.max(0, Math.min(MAX_QUALITY_LEVEL, level));
    const q = QUALITY[qLevel];
    setPixelCap(renderer, Math.max(MIN_PIXEL_CAP, q.pr));
    for (let i = 0; i < shadowLights.length; i++) {
      const sh = shadowLights[i].shadow;
      if (sh.mapSize.x !== q.shadow || sh.mapSize.y !== q.shadow) {
        sh.mapSize.set(q.shadow, q.shadow);
        if (sh.map) {
          sh.map.dispose();
          sh.map = null;
        }
        sh.needsUpdate = true;
      }
    }
    renderer.shadowMap.needsUpdate = true;
    if (world.dust && world.dust.setDensity) world.dust.setDensity(q.dust);
    if (grassMesh) grassMesh.visible = q.grass;
    if (!initial) {
      console.debug('[quality] step', qLevel, 'pixelCap', q.pr, 'shadow', q.shadow, 'dust', q.dust, 'grass', q.grass);
    }
  }
  applyQualityLevel(0, true);

  let frameEma = 1 / 60; // smoothed frame time in seconds
  let slowT = 0;         // seconds the frame time stayed > 26 ms (< ~38 fps)
  let fastT = 0;         // seconds the frame time stayed < 17.5 ms (> ~57 fps)

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    setPixelCap(renderer, QUALITY[qLevel].pr);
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
  const FIXED_STEP = 1 / 60;
  const MAX_STEPS = 4;   // max 66.7 ms of gameplay per frame -> no death spiral
  let acc = 0;
  let menuDrift = false;

  function animate() {
    requestAnimationFrame(animate);
    const rawDt = clock.getDelta();
    const realDt = Math.min(rawDt, 0.25);
    const active = state.mode === 'playing' && !state.shopOpen;

    // ---- fixed-step gameplay accumulator (Part 6 frame pacing) ----
    if (active) {
      acc += realDt * getTimeScale();
      let steps = 0;
      while (acc >= FIXED_STEP && steps < MAX_STEPS) {
        state.time += FIXED_STEP;
        updatePlayer(FIXED_STEP);
        runUpdates(FIXED_STEP);
        acc -= FIXED_STEP;
        steps++;
        if (state.mode !== 'playing' || state.shopOpen) break;
      }
      // drop any leftover backlog beyond one step so slow frames never bank time
      if (acc > FIXED_STEP) acc = FIXED_STEP;
    } else {
      acc = 0;
    }

    // ---- adaptive quality watcher (only during active play, after 2 s) ----
    const sample = Math.min(rawDt, 0.25);
    frameEma += (sample - frameEma) * 0.05;
    if (active && state.time > 2) {
      if (frameEma > 0.026) {
        // slow: step down fast (2 s)
        fastT = 0;
        slowT += sample;
        if (slowT >= 2 && qLevel < MAX_QUALITY_LEVEL) {
          applyQualityLevel(qLevel + 1, false);
          slowT = 0;
          frameEma = 1 / 60;
        }
      } else if (frameEma < 0.0175) {
        // fast: step up slowly (10 s, one step, never above original)
        slowT = 0;
        fastT += sample;
        if (fastT >= 10 && qLevel > 0) {
          applyQualityLevel(qLevel - 1, false);
          fastT = 0;
          frameEma = 1 / 60;
        }
      } else {
        slowT = 0;
        fastT = 0;
      }
    } else {
      slowT = 0;
      fastT = 0;
    }

    // ---- start screen: live scene with a slow camera drift ----
    if (state.mode === 'menu') {
      const t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) * 0.001;
      player.yaw = Math.sin(t * 0.12) * 0.24;
      player.pitch = 0.03 + Math.sin(t * 0.19 + 1.3) * 0.02;
      menuDrift = true;
    } else if (menuDrift) {
      // leave the drift and face the bunker at the real spawn orientation
      player.yaw = 0;
      player.pitch = 0;
      menuDrift = false;
    }

    const frameDt = Math.min(rawDt, 0.05);
    updateCamera(frameDt, camera);
    if (world.dust) world.dust.update(frameDt, camera.position.x, camera.position.z);
    updateHUD();
    renderer.render(scene, camera);
  }

  animate();
}
