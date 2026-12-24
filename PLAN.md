# Zombillionaire — proper multi-file project (restarted 24/12/2026 at Osama's order)
Single-file version cancelled. Build a real project: Vite + Three.js, ES modules under src/
(e.g. main, world, zombies, weapons, economy, shop, ui, audio, effects), index.html entry,
package.json with dev/build scripts, README. No external assets; procedural 3D models.
Quality bar: feel like playing the real game, even better — detailed models, animation,
lighting/shadows, particles, smooth movement. Arabic RTL UI.
Method: one part at a time. For each part: first write its execution prompt into PROMPTS.md,
stop; then execute that prompt alone, check, stop. Context ~256k, keep prompts compact.
Part 1 — Scaffold + world: Vite project, module structure, desert sunset scene, bunker/oil
tank/props, pointer-lock FPS movement, Arabic HUD/start screen.
Part 2 — Zombies + waves: detailed models, walk/attack/death animation, types, spawner, AI, damage.
Part 3 — Weapons: pistol/machine-gun/shotgun viewmodels, recoil/reload/swap, tracers, hit
markers, damage numbers, particles, WebAudio sounds.
Part 4 — Economy + shop: oil drops/tank/price chart/auto-sell, money, shop upgrades, turret, mortar.
Part 5 — Polish + verify: wave scaling, game over/restart/score, pause, performance, npm run build passes.
After Part 5: GitHub repo + deploy to a free host (Vercel/Cloudflare Pages) — Osama approves writes.
