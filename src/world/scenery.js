// =====================================================================
// Scenery: saguaro cacti, scattered rocks, and drifting dust motes that
// recycle around the camera.
// =====================================================================
import * as THREE from 'three';
import { groundHeight } from './terrain.js';
import { mulberry32, TAU } from '../utils/math.js';

function buildCacti(scene, wrng) {
  const group = new THREE.Group();
  group.name = 'cacti';

  const trunkGeo = new THREE.CylinderGeometry(1, 1.06, 1, 8, 1, false);
  const armGeo = new THREE.CylinderGeometry(1, 1, 1, 7, 1, false);
  const capGeo = new THREE.SphereGeometry(1, 8, 6);
  const mats = [
    new THREE.MeshStandardMaterial({ color: 0x3f7a4a, roughness: 0.85, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x4a8a54, roughness: 0.85, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x35703f, roughness: 0.85, flatShading: true }),
  ];

  for (let i = 0; i < 52; i++) {
    // outside the play field (r > 33) and inside the map area
    const a = wrng() * TAU;
    const r = 34 + wrng() * 48;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const y = groundHeight(x, z);
    const mat = mats[i % 3];
    const g = new THREE.Group();
    g.position.set(x, y - 0.08, z);
    g.rotation.y = wrng() * TAU;

    const h = 2.5 + wrng() * 2.2;          // 2.5 .. 4.7 m tall
    const tr = 0.24 + wrng() * 0.12;
    const trunk = new THREE.Mesh(trunkGeo, mat);
    trunk.scale.set(tr, h, tr);
    trunk.position.y = h / 2;
    trunk.castShadow = true;
    g.add(trunk);

    const cap = new THREE.Mesh(capGeo, mat);
    cap.scale.set(tr, tr * 0.7, tr);
    cap.position.y = h;
    g.add(cap);

    // one or two arms: a short side stub plus an upward forearm
    const arms = 1 + (wrng() < 0.55 ? 1 : 0);
    for (let k = 0; k < arms; k++) {
      const side = k === 0 ? (wrng() < 0.5 ? -1 : 1) : (wrng() < 0.5 ? -1 : 1);
      const ay = h * (0.38 + wrng() * 0.22);
      const ar = tr * (0.62 + wrng() * 0.16);
      const out = 0.5 + wrng() * 0.35;
      const up = 0.7 + wrng() * 0.8;

      const stub = new THREE.Mesh(armGeo, mat);
      stub.scale.set(ar, out, ar);
      stub.rotation.z = side * Math.PI / 2;
      stub.position.set(side * (tr + out * 0.5 - 0.06), ay, 0);
      stub.castShadow = true;
      g.add(stub);

      const fore = new THREE.Mesh(armGeo, mat);
      fore.scale.set(ar, up, ar);
      fore.position.set(side * (tr + out - 0.08), ay + up * 0.5 - 0.02, 0);
      fore.castShadow = true;
      g.add(fore);

      const tip = new THREE.Mesh(capGeo, mat);
      tip.scale.set(ar, ar * 0.7, ar);
      tip.position.set(side * (tr + out - 0.08), ay + up - 0.02, 0);
      g.add(tip);
    }
    group.add(g);
  }
  scene.add(group);
}

function buildRocks(scene, wrng) {
  const group = new THREE.Group();
  group.name = 'rocks';
  const geo = new THREE.DodecahedronGeometry(1, 0);
  const mats = [
    new THREE.MeshStandardMaterial({ color: 0x8a6a55, roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x7a5a4c, roughness: 0.95, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x9a7a60, roughness: 0.95, flatShading: true }),
  ];

  // boulders outside the play field
  for (let i = 0; i < 32; i++) {
    const a = wrng() * TAU;
    const r = 31 + wrng() * 52;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const s = 0.45 + wrng() * 1.4;
    const m = new THREE.Mesh(geo, mats[i % 3]);
    m.position.set(x, groundHeight(x, z) + s * 0.28, z);
    m.scale.set(s * (0.8 + wrng() * 0.5), s * (0.55 + wrng() * 0.5), s * (0.8 + wrng() * 0.5));
    m.rotation.set(wrng() * 0.6, wrng() * TAU, wrng() * 0.6);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  // small pebbles on the play field (decor only, no collision)
  for (let i = 0; i < 16; i++) {
    const a = wrng() * TAU;
    const r = 12 + wrng() * 16;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const s = 0.12 + wrng() * 0.24;
    const m = new THREE.Mesh(geo, mats[i % 3]);
    m.position.set(x, groundHeight(x, z) + s * 0.22, z);
    m.scale.set(s, s * 0.6, s * 0.9);
    m.rotation.set(wrng() * 0.6, wrng() * TAU, wrng() * 0.6);
    group.add(m);
  }
  scene.add(group);
}

function buildDust(scene) {
  const COUNT = 700;
  const BOX = 36;            // half-size of the recycle box around the camera
  const positions = new Float32Array(COUNT * 3);
  const phases = new Float32Array(COUNT);
  const speeds = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() * 2 - 1) * BOX;
    positions[i * 3 + 1] = 0.2 + Math.random() * 11;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * BOX;
    phases[i] = Math.random() * TAU;
    speeds[i] = 0.5 + Math.random();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffd7a8,
    size: 0.14,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.name = 'dust';
  scene.add(points);

  let t = 0;
  const dust = {
    points,
    update(dt, cx, cz) {
      t += dt;
      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3;
        // slow warm wind towards +X and slightly +Z, with a gentle bob
        positions[ix] += (0.5 + speeds[i] * 0.7) * dt;
        positions[ix + 1] += Math.sin(phases[i] + t * 0.8) * 0.16 * dt;
        positions[ix + 2] += 0.22 * speeds[i] * dt;

        // keep every mote inside a box around the camera
        let dx = positions[ix] - cx;
        if (dx < -BOX) positions[ix] += BOX * 2;
        else if (dx > BOX) positions[ix] -= BOX * 2;
        let dz = positions[ix + 2] - cz;
        if (dz < -BOX) positions[ix + 2] += BOX * 2;
        else if (dz > BOX) positions[ix + 2] -= BOX * 2;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
  return dust;
}

export function buildScenery(scene) {
  const wrng = mulberry32(1337);
  buildCacti(scene, wrng);
  buildRocks(scene, wrng);
  const dust = buildDust(scene);
  return { dust };
}
