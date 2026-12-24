// =====================================================================
// Oil tank: storage tank with dome, bands, rust streaks, ladder, OIL
// label, pipes into the hangar, a red valve and pipe supports.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { TAU } from '../utils/math.js';
import { makeCanvasTex } from '../utils/textures.js';

export function buildOilTank(scene) {
  const t = new THREE.Group();
  t.name = 'oilTank';

  const tankMat = new THREE.MeshStandardMaterial({ color: 0x9c7a5f, metalness: 0.45, roughness: 0.55 });
  const bandMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, metalness: 0.55, roughness: 0.5 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x7d6a58, metalness: 0.6, roughness: 0.45 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3a3029, metalness: 0.5, roughness: 0.6 });

  const TR = 2.1, TH = 4.4;      // cylinder radius / height

  const body = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, TH, 22), tankMat);
  body.position.y = TH / 2 + 0.15;
  body.castShadow = true;
  body.receiveShadow = true;
  t.add(body);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(TR, 22, 10, 0, TAU, 0, Math.PI / 2),
    tankMat
  );
  dome.position.y = TH + 0.15;
  dome.castShadow = true;
  t.add(dome);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(TR + 0.18, TR + 0.28, 0.3, 22),
    new THREE.MeshStandardMaterial({ color: 0x4a3c33, roughness: 0.9 })
  );
  base.position.y = 0.15;
  base.castShadow = true;
  base.receiveShadow = true;
  t.add(base);

  // steel bands around the body
  for (const y of [0.95, 2.35, 3.75]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(TR + 0.02, 0.07, 6, 26), bandMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = y;
    t.add(band);
  }

  // rust streak planes on the tank body
  const streakMat = new THREE.MeshStandardMaterial({
    color: 0x5a3a2a, roughness: 1, transparent: true, opacity: 0.55, depthWrite: false,
  });
  for (let i = 0; i < 6; i++) {
    const a = -0.9 + i * 0.36 + i * 0.02;
    const streak = new THREE.Mesh(
      new THREE.PlaneGeometry(0.22 + (i % 3) * 0.1, 1.6 + (i % 4) * 0.45),
      streakMat
    );
    streak.position.set(Math.sin(a) * (TR + 0.012), 1.9 + (i % 3) * 0.6, Math.cos(a) * (TR + 0.012));
    streak.rotation.y = a;
    t.add(streak);
  }

  // ladder on the +Z side
  for (const sx of [-0.28, 0.28]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.9, 0.06), bandMat);
    rail.position.set(sx, 2.6, TR + 0.16);
    rail.castShadow = true;
    t.add(rail);
  }
  for (let i = 0; i < 10; i++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.05), bandMat);
    rung.position.set(0, 0.5 + i * 0.48, TR + 0.16);
    t.add(rung);
  }

  // "OIL" label facing +Z
  const oilTex = makeCanvasTex(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = '900 88px Arial Black, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 9;
    c.strokeStyle = 'rgba(25,12,6,0.9)';
    c.strokeText('OIL', w / 2, h / 2 + 4);
    c.fillStyle = '#ffcf6b';
    c.fillText('OIL', w / 2, h / 2 + 4);
  });
  const oilLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.95),
    new THREE.MeshBasicMaterial({ map: oilTex, transparent: true, depthWrite: false, toneMapped: false })
  );
  oilLabel.position.set(0.2, 3.1, TR + 0.04);
  oilLabel.rotation.y = 0.09;
  t.add(oilLabel);

  // pipes from the tank towards the hangar (+X side)
  const pipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.6, 12), pipeMat);
  pipe1.rotation.z = Math.PI / 2;
  pipe1.position.set(TR + 2.1, 1.55, 0.85);
  pipe1.castShadow = true;
  t.add(pipe1);

  const pipe1v = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.2, 12), pipeMat);
  pipe1v.position.set(TR - 0.2, 1.0, 0.85);
  t.add(pipe1v);

  const pipe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.4, 10), pipeMat);
  pipe2.rotation.z = Math.PI / 2;
  pipe2.position.set(TR + 1.95, 0.55, -0.7);
  t.add(pipe2);

  const valve = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.05, 6, 14),
    new THREE.MeshStandardMaterial({ color: 0xb03a2a, metalness: 0.4, roughness: 0.5 })
  );
  valve.position.set(TR + 2.0, 1.95, 0.85);
  valve.rotation.x = Math.PI / 2;
  t.add(valve);

  for (const px of [TR + 1.2, TR + 3.4]) {
    const sup = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 0.5), railMat);
    sup.position.set(px, 0.65, 0.85);
    sup.castShadow = true;
    t.add(sup);
  }

  t.position.copy(CFG.tank.pos);
  scene.add(t);
  return { group: t };
}
