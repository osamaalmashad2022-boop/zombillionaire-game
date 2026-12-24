# Zombillionaire — browser copy (inspired by the video, original code/assets)

Build a complete playable 3D FPS game in ONE file: `index.html` (Three.js from CDN, no build step, no external assets).

## Core loop (from the video "كيف تحول الزومبي الى نفط" / ZOMBILLIONAIRE)
- First-person shooter in a desert at sunset: sand dunes, cacti, mountains, big low sun, orange/pink sky.
- Player defends a bunker (half-cylinder hangar) in the middle of the map.
- Waves ("hordes") of zombies walk toward the bunker/player. Shooting zombies drops OIL (glowing green/black barrels/drops) that the player collects by walking over it, or it auto-collects into a TANK.
- Oil is SOLD automatically over time at a fluctuating market price ($/gal) with a live price chart (canvas) like the video's ChevExxon.co panel: price walks randomly between a floor and peak, tank capacity, selling rate per second, money balance.
- Money buys upgrades between/during waves from a shop panel (key B or button): pistol damage, magazine/ammo, machine gun unlock, auto turret (placeable, shoots zombies), mortar (periodic AoE shells), tank capacity, selling rate, bunker repair, player heal.
- HUD like the video: top-left money $, oil carried, ammo; top-right BUNKER bar + HEALTH bar; bottom-center weapon slots; horde name + zombies left at top center during waves.
- Zombies: simple low-poly humanoids (green skin), walk animation (limb swing), HP bars or hit flash, types: normal, fast, tank (big), spitter optional. They attack bunker when close, damaging bunker HP; player HP damaged on contact.
- Weapons: pistol (semi-auto, 12 mag), machine gun (auto, unlockable), shotgun optional. Viewmodel gun at bottom-right, recoil, muzzle flash, tracer lines, hit markers, damage numbers floating.
- Waves scale: more zombies, more HP/speed, named hordes (e.g. "DALLAS HORDE - 132 LEFT"). Short break between waves with "next wave" button/timer.
- Game over when bunker or player HP reaches 0, with restart. Win/score screen showing money earned, zombies killed, wave reached.
- Controls: click to pointer-lock, WASD move, Shift sprint, mouse aim, click shoot, R reload, 1/2/3 weapons, B shop, Esc pause. Also a start screen with title, how to play (Arabic), and start button. Arabic RTL UI text is preferred, numbers Latin.
- Sound: WebAudio synthesized shots, hits, oil pickup, sale tick, zombie groans (simple oscillators/noise), mute button.
- Performance: pool zombies (max ~150 alive), reuse geometries/materials, cap pixel ratio, works full-screen, resize handling.
- Must run by opening index.html or a static server. No console errors. Test by loading the page headlessly if possible, or at least syntax-check the JS.

Write the whole game, then briefly report what was built and any controls.
