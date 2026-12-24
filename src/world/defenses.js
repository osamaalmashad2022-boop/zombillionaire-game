// =====================================================================
// Defenses around the bunker: sandbag arcs, barbed wire fences, four
// turret mounting pads (anchors for Part 4) and the mortar emplacement
// (visual only in Part 1; it fires in Part 4).
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { mulberry32 } from '../utils/math.js';

// gaps near +X and -X stay open as entrances
const ARCS = [[0.58, 2.58], [3.70, 5.70]];

export function buildDefenses(scene, world) {
  const wrng = mulberry32(2027);
  const g = new THREE.Group();
  g.name = 'defenses';

  // ---------------- sandbag arcs ----------------
  const bagGeo = new THREE.CapsuleGeometry(0.36, 0.85, 4, 8);
  bagGeo.rotateZ(Math.PI / 2);
  const bagMats = [0xb99a6b, 0xa98a5c, 0xc4a678].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 1 }));

  ARCS.forEach(([a0, a1], ai) => {
    for (let row = 0; row < 2; row++) {
      const rad = 9.05 + row * 0.42;
      const n = 15 - row;
      const y = row === 0 ? 0.33 : 0.95;
      for (let i = 0; i < n; i++) {
        const tt = a0 + ((i + (row ? 0.5 : 0)) / n) * (a1 - a0);
        if (tt > a1) continue;
        const bag = new THREE.Mesh(bagGeo, bagMats[(i + row + ai) % 3]);
        bag.position.set(Math.cos(tt) * rad, y, Math.sin(tt) * rad);
        // align the capsule along the arc tangent, with a little hand-stacked jitter
        bag.rotation.y = -tt + Math.PI / 2 + (wrng() - 0.5) * 0.18;
        bag.rotation.z = (wrng() - 0.5) * 0.08;
        bag.castShadow = true;
        bag.receiveShadow = true;
        g.add(bag);
      }
    }
  });

  // ---------------- barbed wire fences (same arcs, just outside) ----------------
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x8a8078, metalness: 0.7, roughness: 0.45 });
  const postGeo = new THREE.BoxGeometry(0.13, 1.35, 0.13);
  const WR = 10.4;

  ARCS.forEach(([a0, a1]) => {
    // posts
    const posts = Math.max(8, Math.round(((a1 - a0) * WR) / 1.1));
    for (let i = 0; i <= posts; i++) {
      const tt = a0 + (i / posts) * (a1 - a0);
      const post = new THREE.Mesh(postGeo, wireMat);
      post.position.set(Math.cos(tt) * WR, 0.68, Math.sin(tt) * WR);
      post.rotation.z = (wrng() - 0.5) * 0.1;
      post.rotation.y = wrng() * 0.5;
      post.castShadow = true;
      g.add(post);
    }
    // two coiled wires per arc, without shadows (cheap)
    for (const [cy, phase] of [[0.62, 0], [1.12, 2.1]]) {
      const pts = [];
      const steps = 110;
      for (let i = 0; i <= steps; i++) {
        const tt = a0 + (i / steps) * (a1 - a0);
        const wob = Math.sin(tt * 46 + phase) * 0.2;
        const rr = WR + Math.cos(tt * 46 + phase) * 0.2;
        pts.push(new THREE.Vector3(Math.cos(tt) * rr, cy + wob, Math.sin(tt) * rr));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const coil = new THREE.Mesh(new THREE.TubeGeometry(curve, 150, 0.022, 4, false), wireMat);
      g.add(coil);
    }
    // barbs: tiny crosses along the lower coil
    for (let i = 0; i < 34; i++) {
      const tt = a0 + ((i + 0.5) / 34) * (a1 - a0);
      const barb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.02), wireMat);
      barb.position.set(
        Math.cos(tt) * (WR + 0.2 * Math.cos(tt * 46)),
        0.62 + Math.sin(tt * 46) * 0.2,
        Math.sin(tt) * (WR + 0.2 * Math.cos(tt * 46))
      );
      barb.rotation.set(wrng() * 2, tt, wrng() * 2);
      g.add(barb);
    }
  });

  // ---------------- turret mounting pads (turrets built in Part 4) ----------------
  const padMat = new THREE.MeshStandardMaterial({ color: 0x3c3a38, metalness: 0.7, roughness: 0.45 });
  const padGeo = new THREE.CylinderGeometry(0.52, 0.6, 0.2, 14);
  [0.98, 2.18, 4.10, 5.30].forEach(a => {
    const rad = 9.26;
    const anchor = new THREE.Vector3(Math.cos(a) * rad, 1.42, Math.sin(a) * rad);
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.copy(anchor);
    pad.position.y -= 0.08;
    pad.castShadow = true;
    g.add(pad);
    world.turretAnchors.push(anchor);
  });

  scene.add(g);

  // ---------------- mortar emplacement (fires in Part 4) ----------------
  const mortar = new THREE.Group();
  mortar.name = 'mortar';
  const steel = new THREE.MeshStandardMaterial({ color: 0x45443f, metalness: 0.75, roughness: 0.42 });

  const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.86, 0.14, 16), steel);
  mBase.position.y = 0.07;
  mBase.castShadow = true;
  mBase.receiveShadow = true;
  mortar.add(mBase);

  const mTube = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 1.95, 16), steel);
  mTube.position.set(0.28, 0.95, 0.3);
  mTube.rotation.set(0.42, 0, -0.2);
  mTube.castShadow = true;
  mortar.add(mTube);

  const mRim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 6, 16), steel);
  mRim.position.set(0.46, 1.82, 1.02);
  mRim.rotation.set(Math.PI / 2 + 0.42, 0, -0.2);
  mortar.add(mRim);

  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.05, 6), steel);
    leg.position.set(0.36 + s * 0.34, 0.5, 0.42);
    leg.rotation.set(0.2, 0, s * 0.42);
    leg.castShadow = true;
    mortar.add(leg);
  }

  const mSight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.3), steel);
  mSight.position.set(0, 1.15, 0.32);
  mSight.rotation.z = -0.2;
  mortar.add(mSight);

  const shellMat = new THREE.MeshStandardMaterial({ color: 0x7a6a3a, metalness: 0.5, roughness: 0.5 });
  [[0.9, 0.22, -0.2], [1.05, 0.22, 0.12], [0.92, 0.55, 0.02]].forEach(([x, y, z]) => {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.42, 8), shellMat);
    sh.position.set(x, y, z);
    sh.castShadow = true;
    mortar.add(sh);
  });

  mortar.position.copy(CFG.mortarPos);
  scene.add(mortar);
  world.mortarGroup = mortar;

  return g;
}
