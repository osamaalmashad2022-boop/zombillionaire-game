// =====================================================================
// Lighting: warm hemisphere fill, low directional sun with shadows that
// follow the player (snapped to a 2 m grid), a warm fill light from the
// camera side, an entrance lamp for the bunker facade, and a procedural
// PMREM environment built from the sunset gradient for soft reflections.
// =====================================================================
import * as THREE from 'three';
import { SUN_DIR, VISUAL } from '../config.js';

// Small gradient scene -> PMREM env (warm sunset dome + HDR sun spot).
function buildEnvTarget(renderer) {
  const envScene = new THREE.Scene();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x2f2366) },
      uMid: { value: new THREE.Color(0xd2567d) },
      uHorizon: { value: new THREE.Color(0xff9a5e) },
      uGround: { value: new THREE.Color(0x7a4c34) },
      uSunColor: { value: new THREE.Color(0xffe2b4) },
      uSunDir: { value: SUN_DIR.clone() },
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
      uniform vec3 uGround;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uTop, smoothstep(0.24, 0.85, h));
        vec3 col = mix(uGround, sky, smoothstep(-0.12, 0.02, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * pow(sd, 22.0) * 0.9;
        col += uSunColor * pow(sd, 180.0) * 3.0;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(18, 32, 16), mat);
  envScene.add(dome);

  // hot spot so metals and low-roughness surfaces catch a warm highlight
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 16, 10),
    new THREE.MeshBasicMaterial({ toneMapped: false })
  );
  sun.material.color.setRGB(7, 5, 3.2);
  sun.position.copy(SUN_DIR).multiplyScalar(16);
  envScene.add(sun);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.035, 0.1, 100);
  pmrem.dispose();
  dome.geometry.dispose();
  mat.dispose();
  sun.geometry.dispose();
  sun.material.dispose();
  return rt;
}

export function createLighting(scene, renderer) {
  // --- warm hemisphere fill (warmer ground bounce) ---
  const hemi = new THREE.HemisphereLight(VISUAL.hemiSky, VISUAL.hemiGround, VISUAL.hemiIntensity);
  scene.add(hemi);

  // --- low sun ahead of the player (backlight), shadow camera follows player ---
  const sunOffset = SUN_DIR.clone().multiplyScalar(110).add(new THREE.Vector3(0, 26, 0));
  const sunLight = new THREE.DirectionalLight(0xffb070, 2.6);
  sunLight.position.copy(sunOffset);
  sunLight.target.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(VISUAL.shadowMapSize, VISUAL.shadowMapSize);
  const sc = sunLight.shadow.camera;
  const ext = VISUAL.shadowExtent;
  sc.near = 10;
  sc.far = 260;
  sc.left = -ext;
  sc.right = ext;
  sc.top = ext;
  sc.bottom = -ext;
  sc.updateProjectionMatrix();
  sunLight.shadow.bias = -0.0008;
  sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight, sunLight.target);

  // --- warm fill from the camera side (south-east), lights the faces the sun leaves dark ---
  const fillLight = new THREE.DirectionalLight(VISUAL.fillColor, VISUAL.fillIntensity);
  fillLight.position.set(VISUAL.fillPos[0], VISUAL.fillPos[1], VISUAL.fillPos[2]);
  fillLight.target.position.set(0, 0, 0);
  fillLight.castShadow = false;
  scene.add(fillLight, fillLight.target);

  // --- soft warm lamp just outside the bunker front so facade + sandbags model ---
  const el = VISUAL.entranceLight;
  const entranceLight = new THREE.PointLight(el.color, el.intensity, el.distance, 2);
  entranceLight.position.set(el.pos[0], el.pos[1], el.pos[2]);
  entranceLight.castShadow = false;
  scene.add(entranceLight);

  // --- environment reflections from the sunset gradient ---
  let envRT = null;
  if (renderer) {
    envRT = buildEnvTarget(renderer);
    scene.environment = envRT.texture;
    scene.environmentIntensity = VISUAL.envIntensity;
  }

  // Light-space basis for snapping the shadow camera to a world-metre grid.
  const dir = sunOffset.clone().negate().normalize();      // travel direction of the sun
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  const up = new THREE.Vector3().crossVectors(right, dir).normalize();
  const snapTarget = new THREE.Vector3();
  const SNAP = VISUAL.shadowSnap;

  // one-time per-material env intensity tuning (keeps zombie skin / cloth / sand matte)
  function tuneEnvIntensity() {
    scene.traverse(o => {
      const m = o.material;
      if (!m) return;
      const list = Array.isArray(m) ? m : [m];
      for (const mat of list) {
        if (!mat || !mat.isMeshStandardMaterial || mat.userData.envTuned) continue;
        mat.userData.envTuned = true;
        const v = mat.userData.envIntensity != null
          ? mat.userData.envIntensity
          : (mat.metalness > 0.3 ? VISUAL.envIntensityMetal : VISUAL.envIntensityMatte);
        mat.envMapIntensity = v;
        // three r188 ignores per-material envMapIntensity for scene.environment,
        // so bind the PMREM texture directly to read the per-material value.
        if (envRT) mat.envMap = envRT.texture;
        mat.needsUpdate = true;
      }
    });
  }

  // Runs at the start of every main render, before objects are drawn.
  let tuned = false;
  scene.onBeforeRender = (r, _s, camera) => {
    if (!camera) return;
    if (!tuned) {
      tuned = true;
      tuneEnvIntensity();
    }
    // follow the player (camera) on the 2 m grid, expressed in shadow-camera axes
    const p = camera.position;
    const a = p.x * right.x + p.y * right.y + p.z * right.z;
    const b = p.x * up.x + p.y * up.y + p.z * up.z;
    const c = p.x * dir.x + p.y * dir.y + p.z * dir.z;
    snapTarget.copy(right).multiplyScalar(Math.round(a / SNAP) * SNAP)
      .addScaledVector(up, Math.round(b / SNAP) * SNAP)
      .addScaledVector(dir, c);
    sunLight.position.copy(snapTarget).add(sunOffset);
    sunLight.target.position.copy(snapTarget);
    sunLight.updateMatrixWorld();
    sunLight.target.updateMatrixWorld();
  };

  return { hemi, sunLight, fillLight, entranceLight, envRT };
}
