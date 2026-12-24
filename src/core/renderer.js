// =====================================================================
// WebGL renderer: quality settings, canvas append, safe failure path.
// =====================================================================
import * as THREE from 'three';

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

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  container.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());

  return renderer;
}
