// =====================================================================
// Lighting: warm hemisphere fill, low directional sun with shadows, and
// a cool rim/fill light from the opposite side of the sun.
// =====================================================================
import * as THREE from 'three';
import { SUN_DIR } from '../config.js';

export function createLighting(scene) {
  const hemi = new THREE.HemisphereLight(0xffb98a, 0x4a2630, 0.85);
  scene.add(hemi);

  const sunLight = new THREE.DirectionalLight(0xffb070, 2.6);
  sunLight.position.copy(SUN_DIR).multiplyScalar(110).add(new THREE.Vector3(0, 26, 0));
  sunLight.target.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  const sc = sunLight.shadow.camera;
  sc.near = 10;
  sc.far = 260;
  sc.left = -46;
  sc.right = 46;
  sc.top = 46;
  sc.bottom = -46;
  sc.updateProjectionMatrix();
  sunLight.shadow.bias = -0.0008;
  sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight, sunLight.target);

  const fillLight = new THREE.DirectionalLight(0x7a6cff, 0.35);
  fillLight.position.set(-40, 30, 60);
  scene.add(fillLight);

  return { hemi, sunLight, fillLight };
}
