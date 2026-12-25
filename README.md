# Zombillionaire

A single-player browser 3D first-person shooter: defend a desert bunker against zombie hordes, turn the zombies into oil, and sell it at a live market price.

Built with [Vite](https://vite.dev/) and [Three.js](https://threejs.org/). No external assets: every model, texture, sound and effect is procedural (WebAudio synthesis, canvas textures, Three.js geometry).

## Status

**Complete** — all 6 parts are done:

1. Scaffold, desert sunset world, bunker complex, pointer-lock FPS movement, Arabic RTL HUD and start screen.
2. Zombies, named scaling horde waves and the wave HUD.
3. Weapons: pistol, machine gun and shotgun with viewmodels, fire effects, ammo HUD and synthesised sound.
4. Economy and shop: oil drops, tank, live market price chart, auto-sell, upgrades, turrets and mortar.
5. Polish: game over + score + restart, pause stats, wave-break countdown / next-wave banner, low-HP and bunker warnings, performance pass.
6. Performance + polish: instanced world, zombie culling and distance LOD, adaptive quality v2, fixed-step game loop, HUD polish (dynamic crosshair, kill marker, low-ammo pulse, money floaters), live menu camera drift, blurred pause screen and counting game-over stats.

## Features

- **Desert sunset world**: dune field, mesas, bunker, oil tank, sandbags, barbed wire, four turret pads, mortar and drifting dust. Scenery is instanced (cacti in 3 draws, rocks + pebbles in 1, grass, sandbags, wire posts and barbs each in 1) to keep draw calls low.
- **Performance**: zombies share geometry and materials, are frustum-culled per root sphere and use distance LOD (small detail hidden past 45 m, head/jaw noise frozen past 70 m, shadows gated at 30 m, contact shadows always on). The main loop uses a fixed 1/60 s step (max 4 steps) so slow frames do not turn into slow motion. Adaptive quality lowers pixel ratio (1.5 → 1.25 → 1.0 → 0.85), shadow map size (2048 → 1024), dust density and grass visibility when frames stay slow for 2 s, and restores one step after 10 s of fast frames.
- **Zombies**: normal, fast and tank types, each with its own stats, model, animation and groans. Waves are named hordes (for example `DALLAS HORDE`) with scaling counts, HP, speed, damage and spawn speed.
- **Weapons**: PISTOL (start), MACHINE GUN and SHOTGUN (unlocked in the shop). Viewmodels, recoil, muzzle flash, tracers, shells, hit markers, damage numbers and reloads.
- **Oil economy**: every killed zombie drops oil. Oil is collected into the truck tank (60 gal at start), shown on the `ChevExxon.co` market panel with a live price chart (price walks between $2.20 and $5.80), and sold automatically at the current rate (3.0 gal/s at start). Oil above the tank cap stays on the ground until there is room.
- **Shop** (`B`): 10 upgrades — weapon damage/rate, machine gun, shotgun, two turrets, mortar, tank capacity, sell rate, oil value.
- **Turrets and mortar**: placeable auto-turrets on the four bunker pads and a periodic area-of-effect mortar shell.
- **Game over**: ends when the bunker or the player HP reaches 0. Shows reason, waves survived, kills, total money earned, run time and wave reached. One button starts a fresh run from wave 1 without a page reload.
- **Feedback**: wave banner at wave start, wave-break countdown with `N` to start the next wave now, pulsing HP bars and a screen-edge vignette when the player or bunker HP is low. HUD extras: dynamic crosshair spread (grows with movement/spread, tightens in ADS), bigger red X hit marker on kills, pulsing low-ammo counter and `+$x` floaters near the money panel.
- **Screens**: the start screen shows the live world with a slow camera drift, the pause screen dims and blurs the scene, and game-over stats count up.
- **Audio**: all sounds are synthesised with WebAudio (weapons, zombies, hits, sales, shop, turrets, mortar, game over) with a mute button.
- **Arabic RTL interface with Latin numbers**; desktop mouse + keyboard.

## How to play

1. Click the start button. The mouse is locked for aiming.
2. Zombies walk from the desert ring to the bunker. Shoot them before they reach it: they damage the bunker (and you, when close).
3. Collect the oil they drop, watch the price on the market panel, and spend money in the shop (`B`).
4. Between waves you have a short break. Clear the field and press `N` to call the next horde early.
5. Keep the bunker HP (200) and your HP (100) above zero. If either reaches 0, the run ends and the score screen appears.

## Controls

| Input | Action |
| --- | --- |
| Click canvas / start button | Lock the mouse and play |
| `W A S D` or arrow keys | Move |
| `Shift` | Sprint (FOV widens; shooting briefly breaks the sprint) |
| Mouse | Aim |
| Right mouse button (hold) | Aim down sights (tighter spread, slower look/move) |
| `Space` | Jump |
| `Ctrl` or `C` | Crouch (hold; lower eye height, slower, tighter spread) |
| Left click | Shoot (hold for the machine gun) |
| `R` | Reload |
| `1` / `2` / `3` | Pistol / Machine gun / Shotgun |
| `B` | Open or close the shop (game pauses while shopping) |
| `N` | Start the next wave during a wave break |
| `Esc` | Pause and release the mouse (resume with the button, a click on the dark area, or `Esc`) |
| Mute button (top corner) | Toggle sound on/off |

The mouse must be locked (pointer lock) for aiming and shooting. Click the canvas again if the browser releases it.

## Graphics quality

The renderer caps the pixel ratio at 1.5; on screens whose native `devicePixelRatio` is already below 1.5, the native ratio is used.

Adaptive quality has four steps. Step 0 is the original quality:

| Step | Pixel ratio cap | Shadow map | Dust | Grass |
| --- | --- | --- | --- | --- |
| 0 | 1.5 | 2048 | 100% | on |
| 1 | 1.25 | 2048 | 75% | on |
| 2 | 1.0 | 1024 | 50% | on |
| 3 | 0.85 | 1024 | 35% | off |

The average frame time (EMA) is checked during play. If it stays above 26 ms (below about 38 fps) for 2 s, quality drops one step. If it stays below 17.5 ms (above about 57 fps) for 10 s, quality rises one step, never above step 0. Step changes are logged with `console.debug` only. The loop never drops below step 3.

## Requirements

- Node.js **20.19+** (tested on Node 24) and npm.
- A desktop browser with WebGL2 and pointer lock (Chrome, Edge, Firefox, Safari).

## Run

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
```

## Project layout

```
index.html            entry page: Arabic RTL HUD, start / pause / game-over screens, shop, market panel
vite.config.js        Vite config (relative base './', chunk size limit)
package.json          scripts: dev, build, preview; deps: three, vite
README.md             this file
src/
  main.js             boot, fixed-step main loop (1/60 s, max 4), adaptive quality v2, menu camera drift
  config.js           shared tunables (CFG, SUN_DIR, FOG_COLOR)
  state.js            shared runtime state (mode, money, oil, HP, wave, ...)
  styles/
    base.css          palette, panels, overlays, cards, buttons
    hud.css           top-left stats, market panel, HP bars, wave HUD, crosshair, weapon slots
    shop.css          market chart extras and shop panel
    part5.css         game over + score tiles, pause stats, wave banner, danger vignette, warning pulses
  utils/
    math.js           clamp, lerp, smoothstep, rand, mulberry32, TAU
    textures.js       procedural canvas textures
  core/
    renderer.js       WebGL renderer, pixel-ratio cap 1.5, ACES tone mapping, soft shadows
    sky.js            gradient sky dome and sun disc
    lighting.js       hemisphere, sun (shadows) and fill lights
    systems.js        system registry (update / fire / game-start / pause / resize / shop hooks)
  world/
    terrain.js        shared height functions, dunes, distant mesas and mountains
    scenery.js        instanced rocks + pebbles, instanced cacti (3 draws), dust particles with density control
    bunker.js         bunker walls, roof, door, oil tank
    oilTank.js        oil tank model
    defenses.js       sandbags, barbed wire, turret pads, mortar
    collision.js      ground and obstacle helpers
    index.js          buildWorld(): assembles the world and exposes groundHeight
  player/
    player.js         player state object (position, velocity, yaw, pitch, recoil, ...)
    controls.js       keyboard + mouse, pointer lock, startGame / pauseGame / resumeGame
    movement.js       walking, sprinting, gravity, head bob
    camera.js         first-person camera (bob, recoil, shake, FOV)
  zombies/
    types.js          ZOMBIE_TUNING (shadowDist 30, waveBreak 4.5 s, ...), HORDE_NAMES, waveConfig(n)
    model.js          procedural zombie meshes (normal / fast / tank)
    animation.js      walk, attack, hit and death animation
    pool.js           pooled zombie instances (no per-spawn allocation), root frustum culling, distance LOD, shadows
    ai.js             chase, attack, damage reactions, defensive target logic, shadow toggle, culling + LOD calls
    waves.js          spawner, wave HUD, wave banner + countdown, skipBreak()
  weapons/
    defs.js           pistol / machine gun / shotgun stats
    model.js          procedural viewmodels
    animation.js      sway, recoil, reload and swap animation
    fire.js           hitscan shots, spread, pellets, damage
    effects.js        muzzle flash, tracers, shells, hit markers, damage numbers (pooled)
    hud.js            ammo, weapon slots
  economy/
    defs.js           starting economy values, weapon base stats, upgrade table
    oil.js            oil drops on the ground (pooled), pickup, tank flow
    market.js         price walk, chart drawing, auto-sell, market panel HUD
  shop/
    upgrades.js       upgrade state, buying, weapon unlock side effects
    shop.js           shop panel rendering and input
  systems/
    zombies.js        registers the zombie system (spawn, AI update, damage, raycast)
    weapons.js        registers weapons (fire, reload, swaps) and exposes the weapons API
    economy.js        registers economy (oil, market, turrets, mortar) and exposes the economy API
    turrets.js        placed auto-turrets on the pads
    mortar.js         periodic area-of-effect mortar shell
    session.js        game over + score, restart, Esc resume, N skip, imports part5.css
  ui/
    hud.js            money, oil, bunker / health bars, low-HP + bunker warnings, vignette
    screens.js        start, pause and game-over overlays, pause stats, mute button
  audio/
    audio.js          WebAudio synth: weapon, zombie, hit, sale, shop, turret, explosion, game over sounds
```

## Deploy notes

`npm run build` outputs a fully static site into `dist/` (HTML, hashed CSS/JS). The Vite `base` is `./`, so the build works at the domain root or any sub-path. There is **no server code, no database, no environment variables and no API keys**; all assets are bundled or procedural.

### Vercel

1. Push the project to a Git repository and import it in Vercel.
2. Framework preset: **Vite** (or **Other**).
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy. No environment variables are needed.

### Cloudflare Pages

1. Connect the Git repository in Cloudflare Pages.
2. Framework preset: **Vite** (or **None**).
3. Build command: `npm run build`.
4. Build output directory: `dist`.
5. Deploy. No environment variables are needed.

Alternatively, upload the contents of `dist/` to any static host (Netlify, GitHub Pages, S3 + CDN, a plain web server).

## Verification note

On the development machine this game was checked with `node --check` on every source file, a clean `npm run build`, and headless Node logic checks with a stubbed DOM (state, waves, economy, HUD and screen wiring). For Part 6, the static world draw objects were counted by importing `buildWorld` in Node with a stubbed canvas (224 plain meshes + 20 instanced meshes + 2 point clouds = 246 draw objects). No real browser run was done during development, so visuals, shaders, pointer-lock flow, audio output, screen readers/RTL rendering and real frame-rate behaviour still need a check in a desktop browser.
