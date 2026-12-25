# Zombillionaire — مراجعة وبرومبتات تحسين شاملة (جرافيك / نماذج / حركة)

> التاريخ: 24/12/2026. الهدف: إحساس «كأني بلعب اللعبة الحقيقية بل وأحسن».
> الطريقة: جزء واحد في كل مرة (تخطيط → شيك → تنفيذ لوحده → شيك)، DeepSeek Balanced على أقصى تفكير، سياق ~256k.
> البرومبتات اللي تحت جاهزة للنسخ والإرسال كما هي كخطوة تنفيذ لكل جزء.

## إزاي اتراجعت اللعبة (بصراحة)

- **قراءة كود كاملة** للملفات المؤثرة بصريًا: `core/renderer+lighting+sky`، `world/terrain+scenery+bunker+oilTank+defenses`،
  `zombies/model+animation+ai+types`، `weapons/model+animation+effects+defs`، `player/movement+camera+controls`،
  ولمحة على `systems/turrets+mortar` و`economy/oil` وستايلات الـHUD.
- **تجربة فعلية headless**: ثبّتّ Chrome headless shell + puppeteer-core في `/tmp/shot`، شغّلت نسخة `dist` محليًا،
  وصوّرت: شاشة البداية، بداية اللعب (DALLAS HORDE)، والمشي بـW. الـPointer Lock اشتغل headless فعلًا.
  كمان صوّرت النماذج نفسها (الزومبي بأنواعه الثلاثة والمسدس) بتحميل موديولات اللعبة في مشهد استوديو عبر Vite dev.
- **حدود التجربة**: الرسم كان SwiftShader (سوفتوير، من غير GPU) فالأداء ~2 FPS عند 854×480، وكل لقطة بتاخد وقت طويل.
  عشان كده ما قدرتش أكمّل لقطات المتجر وإطلاق النار ووصول الزومبي للاعب في الجلسة دي، وأخطاء الكونسول ما اتجمعتش
  لنهايتها. أرقام الـFPS دي **مش** مقياس لأداء جهاز حقيقي؛ هي مقياس لبيئة الاختبار بس.
  لكن ملحوظة مهمة: `dt` مقصوص عند 0.05 ثانية في `main.js`، فعلى أي جهاز بطيء اللعبة بتمشي Slow-motion بدل ما تعوّض.

## الحكم العام

اللعبة أساسها سليم ومنظم (50 ملف، بناء بيعدي، HUD عربي، موجات/نفط/متجر شغالين منطقيًا)،
لكن بصريًا هي لسه «نموذج أولي نضيف» مش «لعبة حقيقية»: كل حاجة صناديق مسطحة اللون من غير خامات،
والإضاءة بتخلي أهم عنصرين (المخزن والزومبي) يظهروا كظلال سودا تقريبًا لأن الشمس وراهم.
التحسين الأكبر مش إضافة محتوى، هو: خامات إجرائية + إضاءة/ظل أذكى + نماذج أقل «ماينكرافت» + حركة فيها وزن.

### 1) الجرافيك والعالم — أهم المشاكل

1. **مفيش خامات أصلًا**: كل المواد `MeshStandardMaterial` بلون ثابت (`world/*`، `zombies/model.js`، `weapons/model.js`).
   الأرض برتقالي مسطح تمامًا في اللقطة، والمخزن بني غامق مسطح. `utils/textures.js` موجودة (canvas) لكن مستخدمة بس
   للافتات والسحاب والوهج، مش لخامات أسطح (رمل، معدن مصدّي، قماش، خشب).
2. **المخزن والزومبي ضد الشمس = سيلويت أسود**: `SUN_DIR` من ناحية ‎-Z‎ واللاعب بيبدأ جنوب المخزن بيبص شمال،
   فوش المخزن في الضل. في اللقطة المخزن شبه أسود رغم إن لونه 0x77655a. الإضاءة الداخلية (نقطتين) مش باينة من بره،
   والـfill البنفسجي 0.35 ضعيف. نفس المشكلة في لقطة الزومبي: الهدوم شبه سودا والجلد أخضر غامق.
3. **الغبار مربعات**: `scenery.js` بيستخدم `PointsMaterial` من غير `map`، فكل ذرة غبار مربع وردي واضح في اللقطات.
   دي أوضح «غلطة» بصرية في اللعب الفعلي.
4. **الجبال مخاريط ناعمة**: `terrain.js` مخاريط 5-7 أضلاع بارتفاعات عشوائية، باينة في اللقطة كأهرامات برتقالية
   منتظمة. مفيش طبقات صخر، ولا تدرج لوني بالارتفاع، والضباب (55→300) بيغسلها وردي.
5. **الأرض القريبة فاضية**: منطقة اللعب (r<30) مسطحة ولون واحد، 16 حصوة بس. مفيش آثار عجل، بقع زيت، عشب صحراوي،
   شقوق، أو تنويع لوني دقيق. اللاعب بيقضي 90% من وقته بيبص على الأرض دي.
6. **الظلال**: خريطة 2048 على مربع 92×92م حوالين الأصل وثابتة — بعيد عن المركز الظل بيختفي/يبهت، وقريب الحواف
   ناعمة زيادة. مفيش ظل تلامس (contact shadow) تحت الزومبي لما ظل الشمس يطفي بعد 30م (`shadowDist`)،
   فالزومبي البعيد «بيطفو» بصريًا.
7. **السماء حلوة بس فاضية**: تدرج الغروب والشمس والسحاب شغالين، لكن مفيش نجوم طالعة فوق، ولا طيور، ولا حركة سحاب،
   وقرص الشمس دايرة مسطحة. الوهج sprite واحد كبير 620.
8. **مفيش Post-processing**: لا Bloom للعيون المتوهجة/النفط/فلاش الفوهة، لا Vignette سينمائي، لا Color grading
   غير ACES + exposure 1.08. الصورة «نضيفة زيادة» ومفيهاش عمق.

### 2) النماذج — أهم المشاكل

1. **الزومبي ماينكرافت**: كل حاجة صناديق (`zombies/model.js`): راس مكعب، جسم صندوق، دراعات ورجلين صناديق.
   في لقطة الاستوديو التلاتة باينين كشخصيات بلوكية بهدوم سودا. مفيش رقبة، كتف، كوع، ركبة، صوابع، شعر،
   ولا تنويع بين الأفراد غير لون الجلد (الهدوم والبنطلون لون واحد لكل الزومبي في اللعبة كلها!).
2. **الدراعات نازلة لتحت**: وضع المشي بيأرجح الدراعات حوالين ‎-0.18‎ راديان بس، فالزومبي ماشي زي إنسان عادي
   مش دراعاته ممدودة لقدام زي الزومبي الكلاسيكي. دي أكبر خسارة «إحساس» في النموذج.
3. **مفيش مفاصل**: الرجل قطعة واحدة من الورك للقدم، فالمشية «بندول» من غير ثني ركبة ولا رفع قدم؛
   الدراع قطعة واحدة من غير كوع. الجسم بيتمايل (roll 0.055) وبيعمل bob صغير، بس مفيش التواء جذع ولا ميل راس جانبي حقيقي.
4. **الأنواع نسخ مكبرة**: التانك = نفس النموذج ×1.55 ودراعات أعرض 20%، السريع ×0.9. مفيش سيلويت مختلف:
   لا حدبة، لا بطن، لا درع، لا عضلات، لا طول دراع مبالغ فيه للسريع.
5. **الأسلحة كتل سودا**: المسدس في اللقطة كتلة سودا فوق إيدين برتقالي مكعبة؛ الصوابع مش مقروءة،
   مفيش ملمس قبضة، لا نقوش، لا لمعة معدن حقيقية لأن مفيش خريطة بيئة (environment map) فالمعدن بيبان مطفي/أسود.
   نفس الكلام للرشاش والشوتجن (كودهم أنضف من شكلهم).
6. **الإيدين**: كتل جلد بلون واحد وإصبع إبهام صندوق. مفيش أظافر، مفاصل صوابع، أو كمّ بملمس.
7. **المخزن والخزان والدفاعات**: تفاصيل موجودة (أضلاع، سلم، صمام أحمر، أكياس رمل، سلك شائك) لكن كلها ألوان مسطحة
   من غير صدأ/خدوش/ملصقات، وأكياس الرمل كبسولات ناعمة مفيهاش خياطة ولا تراب. الأبراج والهاون أشكال وظيفية بسيطة.

### 3) الحركة والإحساس — أهم المشاكل

1. **قفزة بداية اللعب**: في أول تجربة، الكاميرا طلعت باصة للسما بعد الضغط على «ابدأ اللعب» لأن أول حدث
   `mousemove` بعد الـPointer Lock جاب `movementY` كبير واتطبق كله (`controls.js` من غير clamp ولا تجاهل أول حدث).
   ده ممكن يحصل للاعب حقيقي لو مؤشره بعيد عن النص. إصلاحه سطرين وأثره كبير.
2. **مفيش قفز أصلًا**: Space متعطلة بس (`preventDefault`) ومفيش Jump/Crouch. لعبة FPS من غير قفز بتحس إنها «لزقة في الأرض».
3. **المشي انزلاقي**: التسارع exponential واحد (accel 14) للبداية والوقوف والاتجاهات كلها؛ مفيش احتكاك أرضي
   مختلف، ولا ميلان جسم مع الستراف (strafe lean)، ولا إحساس وزن عند تغيير الاتجاه.
4. **Head-bob ميكانيكي**: جيبي منتظم (bobY 0.055 / bobX 0.045) من غير تنويع، ومفيش صوت خطوات مربوط بيه،
   ولا هبوط (landing dip) لأنه مفيش قفز، ولا اهتزاز عند النزول من كثبان.
5. **السبرنت**: FOV من 72 لـ82 وميل سلاح بسيط، بس مفيش اهتزاز سلاح مع الجري، ولا صوت نفس، ولا منع إطلاق أثناء السبرنت
   أو عقوبة انتشار حقيقية للمسدس/الشوتجن (`sprintSpreadPenalty: 0`).
6. **الارتداد من غير رجوع**: `fire.js` بيزود `player.pitch` مباشرة ومفيش recovery، فالتصويب بيهاجر لفوق مع الإطلاق المستمر
   خصوصًا الرشاش. ومفيش ADS (تصويب بالمنظار/النيشان) أصلًا — كليك يمين مش مستخدم.
7. **الزومبي بيتحرك زي الروبوت**: سرعة ثابتة، دوران ناعم زيادة (yawK ‏8/s)، مفيش عرجة (limp) ولا تفاوت سرعة/إيقاع
   بين الأفراد، والموت سقوط + غوص في الرمل بعد 0.85ث — باين إنه «بيختفي» مش بيتحلل/يقع بجثث متراكمة.
8. **مفيش إحساس إصابة للاعب** غير shake عشوائي وvignette؛ مفيش اتجاه ضربة (damage direction indicator).

### 4) أداء (مخاطر، مش أرقام جهاز حقيقي)

- مفيش Instancing خالص: 52 صبارة × ~6 قطع + 32 صخرة + ~58 كيس رمل + أعمدة وأسلاك وشوك (68 شوكة لوحدها)
  + 150 زومبي × 13 mesh = آلاف الـdraw calls المحتملة في أسوأ لحظة، وكلها بتدخل Shadow pass كمان.
- الجودة التكيفية بتنزل بس (1.5→1.0) ومبترجعش، ومبتلمسش الظلال/الغبار/المسافة.
- `pixelRatio` لحد 1.5 على شاشة كبيرة = حمل عالي من غير داعي مع MSAA شغال.

## خطة التحسين (6 أجزاء بترتيب الأثر البصري)

| # | الجزء | الأثر |
|---|-------|-------|
| 1 | العالم والإضاءة والخامات (أرض، سماء، غبار، ظل، بيئة) | الأعلى — بيغير كل لقطة |
| 2 | نماذج الزومبي وحركتها (مفاصل، دراعات لقدام، تنويع، أنواع) | عالي جدًا — وش اللعبة |
| 3 | الأسلحة والإيدين والمؤثرات + ADS | عالي — قدام عين اللاعب طول الوقت |
| 4 | حركة اللاعب والكاميرا والإدخال (قفز، وزن، إصلاح قفزة البداية) | عالي — الإحساس |
| 5 | المخزن والخزان والدفاعات والأبراج (تفاصيل وخامات وملصقات) | متوسط-عالي |
| 6 | أداء وتلميع أخير (Instancing، جودة تكيفية، HUD) | بيحمي كل اللي فوق |

قواعد ثابتة لكل جزء: جزء واحد بس، كتابة على دفعات، `npm run build` يعدي، من غير أصول خارجية
(كل الخامات إجرائية canvas)، من غير كسر التوازن/الحفظ/المتجر، والتوقف والتقرير بعد كل جزء.

---

## برومبتات التنفيذ (جاهزة للإرسال — واحد في كل مرة)

### Part 1 — World, lighting, procedural textures

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Quality bar: it must feel like playing the real game, even better. Do ONLY Part 1 below.
Write files in chunks, keep `npm run build` passing, stop and report "PART 1 DONE" with
what changed. No external assets — every texture is procedural canvas. Do not touch
gameplay balance, waves, shop, or save logic.

PART 1 — WORLD, LIGHTING, TEXTURES. Files you may touch: src/utils/textures.js,
src/core/renderer.js, src/core/lighting.js, src/core/sky.js, src/world/terrain.js,
src/world/scenery.js, src/main.js (fog/quality only), src/config.js (visual constants).

1. Procedural texture library in textures.js: add makeNoiseTexture helpers producing
   tileable canvas textures with matching bump/roughness variation:
   - sand (512px, warm grain + darker speckles + faint wind ripples)
   - rustedMetal (512px, base panels, rust streaks, scratches, rivet rows)
   - concrete (256px, stains + cracks)
   - cloth (256px, weave + dirt blotches)
   - wood (256px, planks + grain)
   All repeat-wrapped, anisotropy 4-8, sRGB for color maps. Cache them; build once.
2. Terrain: apply sand texture (repeat ~90x90 over the 760m plane, plus a second
   detail repeat via vertex-color blend kept as-is), add subtle normal/bump from the
   same canvas. Scatter ground detail inside the play field: 250 instanced dry grass
   tufts (crossed alpha planes, canvas-drawn blades), 120 instanced pebbles, 25 dark
   oil stains (flat circles, roughness 0.25, slight green sheen) near the bunker/tank,
   and faint tire tracks (two dark curved strips) from spawn to bunker. Nothing with
   collision; keep zombie paths clear visually (low, sparse near center).
3. Mountains: replace smooth cones with ridge geometry — each peak gets 9-13 radial
   segments, 3 height rings, per-vertex jitter, vertex colors by height (dark base ->
   warm mid -> pale rim), flatShading. Mesas get strata bands via vertex colors.
   Push fog to 70..380 so silhouettes read instead of washing pink.
4. Lighting: the bunker front and zombies face the player backlit and read near-black.
   Fix without moving the sun: hemisphere 0.85 -> 1.05 with warmer ground bounce,
   fill directional 0.35 -> 0.55 from camera side (south-east, warm 0xffd9b0, no shadow),
   and add a soft warm PointLight just outside the bunker entrance (intensity 18,
   distance 16) so the facade and sandbags model properly. Exposure 1.08 -> 1.12.
5. Environment reflections: generate a small procedural PMREM env from the sky gradient
   (THREE.PMREMGenerator + a gradient scene or RoomEnvironment tinted warm) and set
   scene.environment with low intensity (0.35) so metals stop reading black. Verify
   zombie skin/cloth do not wash out; if needed set envMapIntensity per material
   (metal 0.7, cloth/skin/sand 0.15).
6. Shadows: keep 2048 map but make the shadow camera follow the player (snap to 2m
   texel grid to avoid shimmer), extent 46 -> 38 for sharper near shadows. Add cheap
   blob contact shadows: one instanced dark ellipse under each zombie is Part 2 — here
   only add static soft AO discs under bunker, tank, turret pads, mortar, big rocks.
7. Dust: give PointsMaterial a soft round sprite map (canvas radial), size 0.14 -> 0.09,
   opacity 0.5 -> 0.35. Currently dust renders as visible pink SQUARES — this must go.
   Add a second sparse layer of larger, slower motes catching the sun (additive, 120 pts).
8. Sky: add faint stars in the upper dome (shader hash sparkle above h>0.45, subtle),
   slow cloud drift (offset sprite x by time*0.6, wrap), and a thin bright rim on the
   sun disc edge. Keep the sunset palette exactly.
9. Cacti/rocks: cactus material gets vertical rib stripes via canvas texture + slight
   color variation per instance; rocks get the concrete/rock texture and darker crevices
   via vertex colors. Convert cacti parts and rocks to InstancedMesh if simple without
   changing placement; otherwise leave for Part 6 and say so in the report.

Verify: npm run build passes. Report: files changed, texture list, draw-call delta if
known, and anything you skipped. Stop after Part 1.
```

### Part 2 — Zombie models + animation

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Part 1 (world/lighting/textures) is done. Do ONLY Part 2 below. Write in chunks, keep
`npm run build` passing, stop and report "PART 2 DONE". No external assets. Keep the
pool API (createZombieModel, applyTypeProportions, animateZombie, animateDying) and all
stats/balance unchanged; max 150 alive must stay smooth.

PART 2 — ZOMBIE MODELS + ANIMATION. Files: src/zombies/model.js, src/zombies/animation.js,
src/zombies/types.js (visual fields only), src/zombies/pool.js (per-instance variation),
src/utils/textures.js (reuse Part 1 cloth/skin textures).

Current problem: zombies are Minecraft boxes — cube head, one-piece arms hanging down,
one-piece legs, identical purple shirt + black pants for every zombie, types are just
scaled copies. Fix the silhouette and the motion, not the stats.

1. Rebuild the model with joints (still shared geometries, merged where static):
   - Head: tapered skull (box with scaled top / two stacked boxes), sunken eye sockets
     (dark inset boxes) with glowing eyes inside, nose, jaw with teeth strip (small pale
     boxes), ears optional, hair patches (dark flattened boxes, 3 variants).
   - Neck + trapezius slope into shoulders; torso tapered (wider chest, narrower waist),
     belly for tank. Torn shirt uses Part 1 cloth texture; keep ribcage detail.
   - Arms: shoulder -> upper arm -> elbow group -> forearm -> wrist -> hand with 4 finger
     boxes slightly curled. Sleeve on upper arm only.
   - Legs: hip -> thigh -> knee group -> shin -> foot with toe. Torn pant cuffs.
   Mesh budget: <= 22 meshes per zombie, shared geometry/materials except skin+cloth tint.
2. Per-zombie variation (set at spawn in pool.js, zero per-frame cost): shirt color from
   8-color palette, pants from 6, skin from existing palettes, hair variant, height
   jitter 0.94-1.06, one arm sometimes hanging broken (elbow locked, sway), head tilt
   seed. Cloth/pants materials: clone per zombie only if needed for tint (pool is 160 —
   acceptable) or use vertex-color tint trick; state which you chose.
3. Type silhouettes: normal = classic; fast = lean, longer arms (x1.18), hunched spine,
   head forward, torn sleeves; tank = broad shoulders, belly, thicker neck, one shoulder
   pad / scrap plate, slower heavy steps. Proportions via applyTypeProportions + parts.
4. Animation rewrite (procedural, phase-driven):
   - Arms REACH FORWARD: shoulders -1.15..-1.45 rad with per-zombie offset, elbows bent
     0.25-0.6, hands clawing (finger curl oscillation), arms bob out of phase with steps.
     Broken arm hangs and swings passively.
   - Legs: hip swing + knee bend (knee flexes when leg swings forward, straightens at
     plant), ankle/toe roll, one leg may drag (limp variant: shorter stride, body dip).
   - Spine: forward hunch + torso twist counter to hips, head loll (roll+pitch noise
     from seed), jaw chomp irregular (not pure sine — use two summed sines + seed).
   - Speed lines up with ground speed (no foot skating): phase rate from actual velocity
     and stride length per type; when blocked/attacking, shuffle in place.
   - Attack: keep windup/strike/recover timing, add torso lunge + head snap + claw swipe
     arc (arms cross slightly), recover with stagger step back.
   - Hit flinch: directional — torso twists away from hit side if hit info available,
     else current flinch + head snap. Death: fall with limb sprawl (arms/legs random
     final pose), bounce once small, stay 2.2s, then sink 1s. No pop-out.
5. Contact shadow: instanced soft ellipse under every active zombie (one InstancedMesh
   for the pool, updated per frame, opacity by height) so zombies never float when the
   sun shadow is off beyond 30m.
6. Eyes: keep glow, add tiny additive sprite halo per zombie only within 25m (pool of
   sprites or shader-free scale trick) — skip if it costs FPS, say so.

Verify: npm run build passes; spawn a full wave mentally — no per-frame allocations in
animate/pool paths. Report mesh count per zombie, variation count, skipped items. Stop.
```

### Part 3 — Weapons, hands, effects, ADS

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Parts 1-2 are done. Do ONLY Part 3 below. Write in chunks, keep `npm run build` passing,
stop and report "PART 3 DONE". No external assets. Keep weapon stats/balance and the
rig API (buildViewModels, triggerFireVM, updateVM, parts.slide/bolt/pump/mag) intact.

PART 3 — WEAPONS, HANDS, EFFECTS, ADS. Files: src/weapons/model.js, src/weapons/animation.js,
src/weapons/effects.js, src/weapons/defs.js (visual/ADS fields only), src/player/controls.js
(right-mouse), src/systems/weapons.js (ADS state + spread), src/config.js if needed.

Current problem: guns read as black slabs over orange block hands; no ADS; recoil climbs
forever; muzzle flash is one flat sprite; no shell ejection; tracers are boxes.

1. Materials: use Part 1 rustedMetal/wood textures on receivers/stocks, grip texture
   (canvas cross-hatch), envMapIntensity metal 0.8. Two-tone each gun (blued steel +
   worn edges via lighter trim parts). Sights get a tiny emissive front dot.
2. Model detail (still boxes/cylinders, shared unit geo): pistol — beveled slide look
   (top strip narrower), serrations (4 thin boxes), hammer, mag release, grip panels
   both sides, trigger curve; MG — carry handle, bipod folded, belt/box details, rear
   drum sight, charging handle; shotgun — ribbed pump (already), heat shield holes
   (dark dots texture), sling swivels, wood grain stock. Keep part counts sane (<60/gun).
3. Hands: rebuild with palm + 4 fingers (2 segments each on grip fingers) + thumb,
   knuckle bumps, fingernails (pale tips), sleeve with cloth texture and cuff. Fingers
   wrap the grip/foregrip/pump — no floating blocks. Skin tone slightly desaturated
   (current orange reads plastic), roughness 0.65.
4. ADS (right mouse hold): viewmodel lerps to center (x 0.27->0, y -0.25->-0.148 tuned
   per gun so sights align with crosshair), FOV 72->58 (pistol 62), look sensitivity
   x0.55, move speed x0.55, spread x0.35, sprint cancels ADS. Smooth in/out 0.16s with
   slight overshoot settle. Crosshair fades out while ADS. Add defs fields: adsPos,
   adsFov per weapon. Touch/mobile: ignore, desktop only.
5. Recoil with recovery: camera kick applies as offset that recovers 70% over 0.25s
   (player.pitch base unchanged), viewmodel kick keeps current values; MG gets growing
   horizontal wander while spraying. Shotgun: bigger FOV punch (72->76 for 0.12s).
6. Effects: muzzle flash = crossed planes (2) with flash texture + point light (keep),
   random roll/scale per shot, smoke puff sprite rising+expanding 0.5s after each shot
   (pool 24). Shell ejection: pooled tiny cylinders with brass/red materials, physics
   arc + bounce once + fade (pool 32). Tracers: keep pool, thinner (0.008) + brighter
   core color, fade faster. Hit particles: add dark oil/blood mist sprite + keep chunks;
   headshot = bigger burst + brief slow-mo 0.85x for 0.12s (only on kill, cooldown 1s).
   Impact dust where bullets hit ground/bunker (tan puff, pool shared with smoke).
7. Reload/swap feel: keep choreography, add hand leaves grip to grab mag (left hand
   group animates down/up with mag), slight gun roll toward camera at mag-out, bolt/slide
   rack sound hooks already exist — do not change audio API.

Verify: npm run build passes; ADS sight alignment numbers reported per gun; no per-frame
allocations. Report skipped items honestly. Stop after Part 3.
```

---

## برومبتات التنفيذ (تكملة)

### Part 4 — Player movement, camera, input feel

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Parts 1-3 are done. Do ONLY Part 4 below. Write in chunks, keep `npm run build` passing,
stop and report "PART 4 DONE". Keep collision rules, map limits and balance; movement
numbers may change only where stated.

PART 4 — PLAYER MOVEMENT + CAMERA + INPUT. Files: src/player/movement.js,
src/player/camera.js, src/player/controls.js, src/player/player.js, src/config.js,
src/weapons/animation.js (bob sync only).

Current problems: camera pitches to the sky on game start (first pointer-lock mousemove
applied whole); no jump or crouch; movement slides with one exponential for everything;
head-bob is a metronome; sprint is only an FOV change.

1. Input fix (do first): clamp movementX/Y per event to +-70px, ignore the first
   mousemove after each pointer lock, and ignore deltas while shop/pause transitions.
   Add sensitivity setting constant in config (keep 0.0022 default).
2. Jump + gravity: Space jumps (v0 4.6 m/s, gravity -13), grounded check vs groundHeight,
   coyote time 0.1s, jump buffer 0.12s, air control 0.35, landing dip (camera -0.09m
   spring back 0.18s) + landing thud hook + dust puff at feet if effects pool reachable.
   Cannot jump while ADS/shop. Zombie collision unchanged.
3. Crouch: Ctrl or C hold — eye height 1.7->1.15 smooth, speed x0.5, spread x0.6,
   cannot sprint; release stands if headroom (always true outdoors, still implement).
4. Ground movement feel: separate accel (ground 14 -> snappier start 18) and friction
   (stop decel ~22, so stopping feels planted not icy); strafe/backpedal speed x0.82;
   direction-change lean: camera roll toward strafe (max 0.02 rad) + viewmodel sway
   already exists — sync phases. Sprint: only forward-ish (f>0.3), 0.25s ramp in/out,
   FOV 72->80 (not 82) with ease, weapon lowers more + bob amplitude up, breathing audio
   hook if present; firing while sprinting: spread penalty pistol 0.01 / shotgun 0.03
   (MG already 0.02) and sprint breaks for 0.4s after shot.
5. Head-bob: replace pure sine with step-cycle bob tied to distance travelled (stride
   2.1m walk / 2.9m sprint), asymmetric curve (quick dip at foot plant, slow rise),
   amplitude walk 0.035 / sprint 0.06, lateral sway 0.025, roll 0.006. Footstep hooks
   at each plant (audio.step(surface) if exists; else TODO comment, no new audio system).
   Bob fades when ADS (x0.3) and crouched (x0.5).
6. Camera juice: landing dip (above), damage direction indicator (red arc on HUD edge
   toward attacker for 0.8s — needs last damage source dir; wire from zombie attack if
   available, else skip and report), low-health heartbeat vignette pulse under 30 HP,
   subtle speed lines/vignette tighten while sprinting (CSS overlay opacity).
7. Slope handling: ground follow already lerps y; make it critically damped so dune
   crests do not bounce the camera; camera pitch auto-levels nothing — player owns aim.

Verify: npm run build passes; start the game and confirm no pitch jump on lock (state
how you verified); jump/crouch/sprint numbers reported. Stop after Part 4.
```

### Part 5 — Bunker, tank, defenses, turrets, mortar detail

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Parts 1-4 are done. Do ONLY Part 5 below. Write in chunks, keep `npm run build` passing,
stop and report "PART 5 DONE". No external assets; reuse Part 1 textures. No gameplay,
collision, economy or turret/mortar balance changes — visuals and readability only.

PART 5 — BASE + PROPS DETAIL. Files: src/world/bunker.js, src/world/oilTank.js,
src/world/defenses.js, src/systems/turrets.js (visual build only),
src/systems/mortar.js (visual build only), src/economy/oil.js (drop visuals).

Current problem: base reads as flat dark shapes; sandbags are smooth capsules; turrets
and mortar are functional blocks; oil drops are green glowing icosahedrons.

1. Bunker shell: rustedMetal texture (repeat along length), panel seams via texture,
   darker grime gradient near ground (vertex colors or second transparent strip),
   interior: hanging work lamps (emissive bulbs + existing point lights moved to match),
   wall shelves, ammo crates with stenciled canvas labels ("AMMO", "OIL", Arabic
   "ذخيرة" on one), a cot, a map board with canvas-drawn desert map + pins, floor oil
   stains, hanging cables (TubeGeometry catenary, 3 runs). Entrance frame gets hazard
   stripes texture + two small floodlights (emissive + fake light cone sprite, no new
   real lights beyond Part 1). "OIL CO." sign: add backplate + slight emissive so it
   reads at dusk; add smaller Arabic sign "شركة النفط" under it.
2. Oil tank: rustedMetal + vertical rust streak texture, rivet bands (texture), top
   hatch + railing arc, gauge dial on side (canvas face + needle that rotates with
   state.oil/tankCap — read state, do not change economy), pipes get flange rings +
   valve wheel spokes, small drip stain + puddle under valve (dark glossy disc).
3. Sandbags: cloth texture with seam line, per-bag color jitter, squash variation
   (non-uniform scale), second row offset already exists — add a third partial row at
   the two entrances and a few burst bags (flattened, sand spill cone). Barbed wire:
   posts get wood texture + slight lean variety; coils keep geometry, add rust color
   variation; barbs stay.
4. Turrets: rebuild visual — armored base ring, rotating head with twin barrels or
   single heavy barrel per tier look, ammo belt box, sensor eye (emissive red, pulses
   when acquiring — hook into existing target state if exposed, else constant pulse),
   muzzle flash reuse, recoil kick of head on fire if fire event reachable. Keep anchors,
   range, damage, fire rate identical.
5. Mortar: baseplate with spade, bipod with adjustment wheel, tube with cooling fins
   (torus rings), sight unit, shell stack with painted tips, scorch decal under muzzle
   arc, recoil slide animation on fire if event reachable. Keep ballistics identical.
6. Oil drops: replace icosahedron with glossy black blob (sphere squashed, roughness
   0.15, envMapIntensity 1.2, green rim via emissive 0.25) + drip trail sprite while
   flying to player + splash ring on collect. Glow sprite smaller (readability, not neon).
7. Ambient props (sparse, no collision change): 6 barrels (rust texture, one tipped),
   4 crates outside, a dead tree (branch cylinders), 2 wrecked car silhouettes far
   outside play field (r 55-75, simple shapes, rust), distant oil pumpjack silhouette
   animated slowly at r~120 (visual only, fog-faded). Keep draw calls in check — merge
   static prop geometry per material where easy.

Verify: npm run build passes; gauge needle + sign readability stated; draw-call delta
reported. Stop after Part 5.
```

### Part 6 — Performance + final polish + HUD

```text
You are improving the Zombillionaire game in this folder (Vite + Three.js, src/ modules).
Parts 1-5 are done. Do ONLY Part 6 below. Write in chunks, keep `npm run build` passing,
stop and report "PART 6 DONE" with before/after numbers. No gameplay/balance changes.

PART 6 — PERFORMANCE + POLISH. Files: src/world/scenery.js, src/world/defenses.js,
src/zombies/pool.js, src/main.js, src/core/renderer.js, src/styles/*.css, index.html
(HUD structure only if needed), src/ui/hud.js.

1. Instancing: cacti (trunk/arm/cap as 3 InstancedMesh with per-instance matrix+color),
   rocks+pebbles (1), sandbags (1, per-instance color), wire posts (1), barbs (1),
   grass tufts/pebbles from Part 1 (already instanced — verify). Target: static world
   draw calls down by at least 60%. Shadows: instanced meshes castShadow true, same look.
2. Zombie render cost: verify shared geo/materials; frustum-cull per zombie root with
   correct bounding sphere (compute once); distance LOD — beyond 45m hide fingers/ribs/
   teeth detail meshes (visible=false per part group), beyond 70m also stop jaw/head
   noise updates. Shadow casting already distance-gated (30m) — keep, plus contact
   shadows from Part 2 always on.
3. Adaptive quality v2: measure frame EMA; steps adjust pixelRatio (1.5/1.25/1.0/0.85),
   shadow map (2048/1024), dust count, and grass visibility — down fast (2s slow),
   up slow (10s fast, one step, max original). Never below playable. Log step changes
   to console.debug only. Also cap pixelRatio at 1.5 but use min(dpr,1.5) already —
   on dpr<1.5 screens prefer native.
4. Frame pacing: dt clamp 0.05 causes slow-motion on weak devices — switch to fixed-step
   accumulator for gameplay (step 1/60, max 4 steps, render interpolation not required)
   OR clamp 0.1 with substeps for zombie/player movement. State which, prove no spiral
   of death, keep input responsive.
5. HUD polish: scale panels with clamp() so 854px-wide windows are not crowded (market
   panel collapses to price+tank only under 900px), wave banner smaller + fades faster,
   crosshair dynamic spread (gap grows with spread/movement, shrinks ADS), hitmarker
   kill = red X bigger, low-ammo ammo counter pulses, money gain "+$x" floater near
   money panel. Arabic RTL stays correct; numbers Latin.
6. Menu/pause: start screen shows live scene with slow camera drift (yaw sin sway)
   instead of static frame; pause screen dims + blur. Game-over screen: stats count-up.
7. Final sweep: remove console noise, ensure no per-frame allocations in hot loops
   (grep for new Vector3/new Color inside update functions and hoist), dispose nothing
   needed at runtime, README updated with controls incl. ADS/jump/crouch + quality notes.

Verify: npm run build passes; report draw calls before/after (renderer.info.render.calls
at spawn and at wave 5 if measurable, else estimate from scene traversal and say so),
and list anything skipped. Stop after Part 6 — project complete, ready to redeploy
(rebuild dist, push source to main, push dist to gh-pages).
```

## ملحوظات تنفيذ للمشرف (مش للمنفذ)

- كل جزء: ابعت البرومبت لوحده، شيك على البناء والملفات، وبعدين الجزء اللي بعده. ما تبعتش جزئين مع بعض.
- بعد كل جزء بصري (1/2/3/5) الأفضل لقطة شاشة قبل/بعد من نفس الزاوية للمقارنة.
- إعادة النشر بعد أي جزء: `npm run build` ثم دفع المصدر لـ`main` و`dist` لفرع `gh-pages`
  (مفيش CI لأن صلاحية الـworkflows مش متاحة؛ ملف `deploy.yml` جاهز محليًا لو أسامة ضافه من واجهة GitHub).
- لو جزء طلع تقيل على السياق، قسّمه: (1أ خامات+أرض، 1ب إضاءة+سماء)، (2أ نموذج، 2ب أنيميشن).
