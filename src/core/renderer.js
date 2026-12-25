// =====================================================================
// WebGL renderer: quality settings, canvas append, safe failure path.
// =====================================================================
import * as THREE from 'three';
import { VISUAL } from '../config.js';

function showFatal(message) {
  const loading = document.getElementById('loading');
  if (!loading) return;
  const spinner = loading.querySelector('.spinner');
  if (spinner) spinner.remove();
  const txt = document.getElementById('loadingTxt');
  if (txt) txt.textContent = message;
  else loading.textContent = message;
}

/**
 * Creates the WebGL renderer and appends its canvas to `container`.
 * Returns null when WebGL is not available (shows an Arabic message in
 * #loading instead of throwing).
 */
export function createRenderer(container) {
  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    showFatal('تعذر تشغيل الرسوميات (WebGL). جرّب متصفحًا أحدث أو فعّل تسارع العتاد.');
    return null;
  }

  setPixelCap(renderer, 1.5);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = VISUAL.exposure;

  container.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());

  return renderer;
}

// Part 6: pixel-ratio cap used by the adaptive quality steps. Uses the native
// device pixel ratio when it is already below the cap (min(dpr, cap)).
export function setPixelCap(renderer, cap) {
  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
  renderer.setPixelRatio(Math.min(dpr, cap));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
