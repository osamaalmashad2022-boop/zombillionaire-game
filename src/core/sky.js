// =====================================================================
// Sky: gradient dome shader (orange -> pink -> purple sunset), low sun
// disc with additive glow, and soft cloud sprites. The whole rig follows
// the camera so the horizon never gets closer.
// =====================================================================
import * as THREE from 'three';
import { SUN_DIR } from '../config.js';
import { makeCanvasTex } from '../utils/textures.js';

let rig = null;
let sunDisc = null;
let skyMat = null;
let clouds = [];
let skyTime = 0;
let lastNow = 0;

// soft sun disc with a thin, bright rim at its edge
function makeSunDiscTex() {
  return makeCanvasTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0.0, 'rgba(255,246,216,1)');
    g.addColorStop(0.78, 'rgba(255,242,206,1)');
    g.addColorStop(0.885, 'rgba(255,250,226,1)');
    g.addColorStop(0.935, 'rgba(255,255,246,1)');
    g.addColorStop(0.968, 'rgba(255,244,214,0.92)');
    g.addColorStop(1.0, 'rgba(255,226,180,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

// radial glow sprite with a crisp core
function makeGlowTex() {
  return makeCanvasTex(256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0.0, 'rgba(255,245,215,1)');
    g.addColorStop(0.16, 'rgba(255,220,150,0.95)');
    g.addColorStop(0.38, 'rgba(255,160,80,0.42)');
    g.addColorStop(0.7, 'rgba(255,110,70,0.12)');
    g.addColorStop(1.0, 'rgba(255,90,60,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

// soft stretched cloud made of overlapping ellipses
function makeCloudTex(seed) {
  return makeCanvasTex(256, 96, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) {
      const px = w * (0.14 + 0.72 * ((i * 37 + seed * 53) % 100) / 100);
      const py = h * (0.42 + 0.22 * Math.sin(i * 1.7 + seed));
      const rx = 26 + 24 * ((i * 17 + seed * 11) % 10) / 10;
      const ry = 10 + 10 * ((i * 29 + seed * 7) % 10) / 10;
      const g = c.createRadialGradient(px, py, 0, px, py, rx);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.38)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.save();
      c.translate(px, py);
      c.scale(1, ry / rx);
      c.translate(-px, -py);
      c.beginPath();
      c.arc(px, py, rx, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  });
}

export function createSky(scene) {
  rig = new THREE.Group();
  rig.name = 'skyRig';

  // --- gradient dome (rendered from the inside, no fog, no depth write) ---
  skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x2f2366) },
      uMid: { value: new THREE.Color(0xd2567d) },
      uHorizon: { value: new THREE.Color(0xff9a5e) },
      uSunColor: { value: new THREE.Color(0xffd49a) },
      uSunDir: { value: SUN_DIR.clone() },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;

      float hash13(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        // below the horizon: fog-coloured haze so no dark gap shows
        vec3 col = mix(uHorizon, uMid, smoothstep(0.01, 0.26, h));
        col = mix(col, uTop, smoothstep(0.22, 0.82, h));
        col = mix(uHorizon, col, smoothstep(-0.08, 0.02, h));
        // faint stars in the upper dome (hash sparkle above h > 0.45)
        if (h > 0.45) {
          vec3 sp = d * 170.0;
          vec3 cell = floor(sp);
          vec3 fp = fract(sp) - 0.5;
          float rnd = hash13(cell);
          float starOn = step(0.9935, rnd);
          float tw = 0.65 + 0.35 * sin(uTime * (1.2 + rnd * 4.0) + rnd * 60.0);
          float core = 1.0 - smoothstep(0.02, 0.34, length(fp));
          float star = starOn * core * tw * smoothstep(0.45, 0.78, h);
          col += vec3(1.0, 0.94, 0.86) * star * 0.5;
        }
        // warm scatter around the sun
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * pow(sd, 9.0) * 0.42;
        col += uSunColor * pow(sd, 70.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), skyMat);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  rig.add(dome);

  // --- sun disc + additive glow, far along SUN_DIR ---
  const sunPos = SUN_DIR.clone().multiplyScalar(640);
  sunDisc = new THREE.Mesh(
    new THREE.CircleGeometry(52, 40),
    new THREE.MeshBasicMaterial({
      map: makeSunDiscTex(), color: 0xffffff, transparent: true,
      fog: false, toneMapped: false, depthWrite: false,
    })
  );
  sunDisc.renderOrder = -9;
  sunDisc.position.copy(sunPos);
  rig.add(sunDisc);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTex(),
    color: 0xffc98a,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    toneMapped: false,
    opacity: 0.95,
  }));
  glow.position.copy(sunPos);
  glow.scale.set(620, 620, 1);
  glow.renderOrder = -8;
  rig.add(glow);

  // --- high cloud sprites (follow the sky rig, tinted by the sunset) ---
  const cloudDefs = [
    { x: -300, y: 205, z: -560, sx: 560, sy: 140, color: 0xffb48a, opacity: 0.5, seed: 3 },
    { x: 320, y: 250, z: -500, sx: 480, sy: 120, color: 0xffa3a8, opacity: 0.42, seed: 5 },
    { x: -460, y: 175, z: 180, sx: 520, sy: 130, color: 0xffc09a, opacity: 0.34, seed: 7 },
    { x: 400, y: 215, z: 320, sx: 500, sy: 125, color: 0xd89ad0, opacity: 0.32, seed: 9 },
    { x: 40, y: 310, z: 520, sx: 620, sy: 150, color: 0xff9e8c, opacity: 0.36, seed: 11 },
  ];
  clouds = [];
  for (const cd of cloudDefs) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeCloudTex(cd.seed),
      color: cd.color,
      transparent: true,
      opacity: cd.opacity,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }));
    s.position.set(cd.x, cd.y, cd.z);
    s.scale.set(cd.sx, cd.sy, 1);
    s.renderOrder = -7;
    s.userData.baseX = cd.x;
    rig.add(s);
    clouds.push(s);
  }

  scene.add(rig);
  skyTime = 0;
  lastNow = performance.now() * 0.001;
  return { rig, dome, sunDisc, glow };
}

// Keeps the sky, sun and glow centred on the camera (called every frame).
// Also drifts the cloud sprites slowly and wraps them around.
export function updateSky(camera) {
  if (!rig) return;
  const now = performance.now() * 0.001;
  const dt = Math.min(0.1, Math.max(0, now - lastNow));
  lastNow = now;
  skyTime += dt;

  rig.position.copy(camera.position);
  if (sunDisc) sunDisc.lookAt(camera.position);
  if (skyMat) skyMat.uniforms.uTime.value = skyTime;

  // slow cloud drift: offset sprite x by time * 0.6, wrap inside a 1400 m span
  if (clouds.length) {
    const SPAN = 1400, HALF = SPAN * 0.5;
    const drift = skyTime * 0.6;
    for (let i = 0; i < clouds.length; i++) {
      const s = clouds[i];
      let x = s.userData.baseX + drift;
      x = (((x + HALF) % SPAN) + SPAN) % SPAN - HALF;
      s.position.x = x;
    }
  }
}
