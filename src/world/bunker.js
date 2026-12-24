// =====================================================================
// Bunker: half-cylinder hangar (the player's base). The curved side walls
// and roof are solid; the two ends along +-X are open.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { makeCanvasTex } from '../utils/textures.js';

export function buildBunker(scene) {
  const g = new THREE.Group();
  g.name = 'bunker';
  const R = CFG.bunker.radius;
  const L = CFG.bunker.halfLen * 2;

  // --- half-cylinder hangar shell (arch on top, axis along X) ---
  const shellGeo = new THREE.CylinderGeometry(R, R, L, 32, 1, true, 0, Math.PI);
  shellGeo.rotateZ(Math.PI / 2);
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x77655a, metalness: 0.55, roughness: 0.6, side: THREE.DoubleSide,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.castShadow = true;
  shell.receiveShadow = true;
  g.add(shell);

  // --- structural ribs along the roof + heavier door frames at both ends ---
  const ribMat = new THREE.MeshStandardMaterial({ color: 0x4a3d35, metalness: 0.6, roughness: 0.55 });
  for (let i = 0; i <= 8; i++) {
    const isEnd = i === 0 || i === 8;
    const ribGeo = new THREE.TorusGeometry(R + 0.04, isEnd ? 0.22 : 0.11, 6, 28, Math.PI);
    ribGeo.rotateY(Math.PI / 2);
    const rib = new THREE.Mesh(ribGeo, ribMat);
    rib.position.x = -L / 2 + (i / 8) * L;
    rib.castShadow = true;
    g.add(rib);
  }

  // --- roof seam strips (panel lines) ---
  for (let i = 1; i < 8; i++) {
    const a = (i / 8) * Math.PI;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(L, 0.06, 0.14), ribMat);
    strip.position.set(0, Math.sin(a) * (R + 0.03), Math.cos(a) * (R + 0.03));
    strip.rotation.x = -Math.atan2(Math.sin(a), Math.cos(a));
    g.add(strip);
  }

  // --- two roof vents to break up the silhouette ---
  const ventMat = new THREE.MeshStandardMaterial({ color: 0x5c5048, metalness: 0.5, roughness: 0.6 });
  for (const vx of [-4.4, 4.2]) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.32, 0.8), ventMat);
    vent.position.set(vx, R + 0.18, -1.2);
    vent.rotation.x = 0.26;
    vent.castShadow = true;
    g.add(vent);
  }

  // --- base rails with yellow hazard strips ---
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3a3029, metalness: 0.5, roughness: 0.6 });
  const hazardMat = new THREE.MeshStandardMaterial({ color: 0xe0a020, roughness: 0.7 });
  for (const sz of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(L + 0.4, 0.34, 0.42), railMat);
    rail.position.set(0, 0.17, sz * (R - 0.05));
    rail.castShadow = true;
    rail.receiveShadow = true;
    g.add(rail);

    const hz = new THREE.Mesh(new THREE.BoxGeometry(L + 0.42, 0.08, 0.44), hazardMat);
    hz.position.set(0, 0.3, sz * (R - 0.05));
    g.add(hz);
  }

  // --- concrete floor slab and painted oil pad ---
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x5d5751, roughness: 0.92 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(L - 0.3, 0.12, 9.6), floorMat);
  floor.position.y = 0.06;
  floor.receiveShadow = true;
  g.add(floor);

  const pad = new THREE.Mesh(
    new THREE.CircleGeometry(2.0, 24),
    new THREE.MeshStandardMaterial({ color: 0x2f3a2c, roughness: 0.9 })
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.125;
  g.add(pad);

  // --- interior crates + barrels ---
  const crateMat = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.85 });
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x3c5a46, metalness: 0.5, roughness: 0.5 });
  [[-5.4, 0.55, -2.8, 1.0], [-5.2, 1.35, -2.9, 0.75], [5.5, 0.5, 2.7, 0.9]].forEach(([x, y, z, s]) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), crateMat);
    c.position.set(x, y, z);
    c.rotation.y = (x + z) * 0.13;
    c.castShadow = true;
    c.receiveShadow = true;
    g.add(c);
  });
  [[5.6, -2.6], [5.1, -3.1], [-5.7, 2.6]].forEach(([x, z]) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 12), barrelMat);
    b.position.set(x, 0.45, z);
    b.castShadow = true;
    g.add(b);
  });

  // --- "OIL CO." canvas sign on the roof, facing the spawn (+Z) ---
  const sy = 3.5;
  const sz2 = Math.sqrt(R * R - sy * sy);
  const signTex = makeCanvasTex(512, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = '900 92px Arial Black, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 10;
    c.strokeStyle = 'rgba(30,14,8,0.9)';
    c.strokeText('OIL CO.', w / 2, h / 2 + 4);
    c.fillStyle = '#ffb347';
    c.fillText('OIL CO.', w / 2, h / 2 + 4);
  });
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 1.3),
    new THREE.MeshBasicMaterial({ map: signTex, transparent: true, depthWrite: false, toneMapped: false })
  );
  sign.position.set(0, sy, sz2 + 0.06);
  sign.rotation.x = -Math.atan2(sy, sz2);
  g.add(sign);

  // --- warm interior lights ---
  const l1 = new THREE.PointLight(0xffa050, 42, 26, 2);
  l1.position.set(0, 3.6, 0);
  g.add(l1);
  const l2 = new THREE.PointLight(0xffb060, 22, 18, 2);
  l2.position.set(0, 2.6, 4.6);
  g.add(l2);

  scene.add(g);
  return { group: g };
}
