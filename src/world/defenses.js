// =====================================================================
// Defenses around the bunker (Part 5 visuals): sandbag arcs (cloth weave
// + seam, per-bag colour jitter, squash, third partial rows, burst bags
// with sand spills), barbed wire (wood posts, rusted coils, instanced
// barbs), the four turret mounting pads (anchors unchanged), a detailed
// mortar emplacement, and sparse ambient props (barrels, crates, dead
// tree, wrecked cars, animated distant pumpjack). No collision or balance
// changes.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { mulberry32, TAU } from '../utils/math.js';
import {
  rustedMetalTexture, woodTexture, clothTexture, aoDiscTexture,
} from '../utils/textures.js';

// gaps near +X and -X stay open as entrances
const ARCS = [[0.58, 2.58], [3.70, 5.70]];

function texSet(set, rx, ry) {
  const out = {};
  for (const k of ['map', 'bumpMap', 'roughnessMap']) {
    if (!set[k]) continue;
    const t = set[k].clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    out[k] = t;
  }
  return out;
}

// Cloth weave from Part 1 with a stitched seam line drawn into a copy.
function sandbagMap() {
  const cloth = clothTexture();
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  x.drawImage(cloth.map.image, 0, 0, 256, 256);
  // longitudinal seam down the bag with stitch marks
  x.strokeStyle = 'rgba(58,40,24,0.75)';
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(128, 0);
  x.lineTo(128, 256);
  x.stroke();
  x.strokeStyle = 'rgba(224,204,168,0.6)';
  x.lineWidth = 1.4;
  for (let y = 4; y < 256; y += 16) {
    x.beginPath();
    x.moveTo(120, y);
    x.lineTo(136, y + 4);
    x.stroke();
  }
  // folded end seams
  x.strokeStyle = 'rgba(50,34,20,0.45)';
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(0, 8); x.lineTo(256, 8);
  x.moveTo(0, 248); x.lineTo(256, 248);
  x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 1);
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function buildSandbags(g, wrng) {
  const bagGeo = new THREE.CapsuleGeometry(0.36, 0.85, 4, 8);
  bagGeo.rotateZ(Math.PI / 2);
  const cloth = clothTexture();
  const bump = cloth.bumpMap.clone();
  bump.repeat.set(2, 1);
  bump.needsUpdate = true;
  const rough = cloth.roughnessMap ? cloth.roughnessMap.clone() : null;
  if (rough) { rough.repeat.set(2, 1); rough.needsUpdate = true; }
  const bagMat = new THREE.MeshStandardMaterial({
    map: sandbagMap(),
    bumpMap: bump,
    bumpScale: 0.02,
    roughnessMap: rough,
    roughness: 1,
    metalness: 0,
    color: 0xffffff,
  });
  bagMat.userData.envIntensity = 0.12;

  const bags = [];
  const dummy = new THREE.Object3D();
  const pushBag = (x, y, z, ry, rz, sx, sy, sz) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    bags.push({ matrix: dummy.matrix.clone(), tint: 0.82 + wrng() * 0.26 });
  };

  ARCS.forEach(([a0, a1], ai) => {
    // two full rows (unchanged layout)
    for (let row = 0; row < 2; row++) {
      const rad = 9.05 + row * 0.42;
      const n = 15 - row;
      const y = row === 0 ? 0.33 : 0.95;
      for (let i = 0; i < n; i++) {
        const tt = a0 + ((i + (row ? 0.5 : 0)) / n) * (a1 - a0);
        if (tt > a1) continue;
        const ry = -tt + Math.PI / 2 + (wrng() - 0.5) * 0.18;
        const rz = (wrng() - 0.5) * 0.08;
        const sx = 0.94 + wrng() * 0.16;
        const sy = 0.9 + wrng() * 0.18;
        const sz = 0.9 + wrng() * 0.18;
        pushBag(Math.cos(tt) * rad, y, Math.sin(tt) * rad, ry, rz, sx, sy, sz);
      }
    }
    // third partial row flanking both entrances (near the arc ends)
    const fracs = [0.06, 0.15, 0.24, 0.76, 0.85, 0.94];
    for (let k = 0; k < fracs.length; k++) {
      const tt = a0 + fracs[k] * (a1 - a0);
      const rad = 9.05 + 2 * 0.42;
      const ry = -tt + Math.PI / 2 + (wrng() - 0.5) * 0.16;
      pushBag(
        Math.cos(tt) * rad, 1.55, Math.sin(tt) * rad,
        ry, (wrng() - 0.5) * 0.07,
        0.92 + wrng() * 0.14, 0.88 + wrng() * 0.16, 0.88 + wrng() * 0.16
      );
    }
    // burst / flattened bags close to the arc ends
    const burstFracs = ai === 0 ? [0.035, 0.985] : [0.02, 0.97];
    for (const f of burstFracs) {
      const tt = a0 + f * (a1 - a0);
      const rad = 9.2;
      const ry = -tt + Math.PI / 2 + (wrng() - 0.5) * 0.3;
      pushBag(
        Math.cos(tt) * rad, 0.13, Math.sin(tt) * rad,
        ry, 0.08, 1.3 + wrng() * 0.25, 0.3 + wrng() * 0.1, 1.0 + wrng() * 0.2
      );
    }
  });

  const mesh = new THREE.InstancedMesh(bagGeo, bagMat, bags.length);
  const col = new THREE.Color();
  for (let i = 0; i < bags.length; i++) {
    mesh.setMatrixAt(i, bags[i].matrix);
    const v = bags[i].tint;
    col.setRGB(v, v * 0.96, v * 0.86);
    mesh.setColorAt(i, col);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.name = 'sandbags';
  g.add(mesh);

  // sand spill cones under the burst bags (one instanced draw call)
  const coneGeo = new THREE.ConeGeometry(0.52, 0.3, 10);
  const sandMat = new THREE.MeshStandardMaterial({ color: 0xc9a878, roughness: 1 });
  const spillSpots = [];
  ARCS.forEach(([a0, a1], ai) => {
    const burstFracs = ai === 0 ? [0.035, 0.985] : [0.02, 0.97];
    for (const f of burstFracs) {
      const tt = a0 + f * (a1 - a0);
      const rad = 9.02;
      spillSpots.push({ x: Math.cos(tt) * rad, z: Math.sin(tt) * rad });
    }
  });
  const spills = new THREE.InstancedMesh(coneGeo, sandMat, spillSpots.length);
  for (let i = 0; i < spillSpots.length; i++) {
    dummy.position.set(spillSpots[i].x, 0.15, spillSpots[i].z);
    dummy.rotation.set(0, wrng() * TAU, 0);
    dummy.scale.set(0.85 + wrng() * 0.35, 0.85 + wrng() * 0.3, 0.85 + wrng() * 0.35);
    dummy.updateMatrix();
    spills.setMatrixAt(i, dummy.matrix);
  }
  spills.instanceMatrix.needsUpdate = true;
  spills.castShadow = false;
  spills.receiveShadow = true;
  spills.frustumCulled = false;
  g.add(spills);
}

function buildBarbedWire(g, wrng) {
  const wood = woodTexture();
  const postTex = texSet(wood, 1, 2);
  const postMat = new THREE.MeshStandardMaterial({
    ...postTex, bumpScale: 0.015, color: 0x8a6e50, roughness: 0.95,
  });
  const postGeo = new THREE.BoxGeometry(0.13, 1.35, 0.13);
  const WR = 10.4;

  const coilMats = [
    new THREE.MeshStandardMaterial({ color: 0x8a6a52, metalness: 0.55, roughness: 0.65 }),
    new THREE.MeshStandardMaterial({ color: 0x74563f, metalness: 0.55, roughness: 0.68 }),
  ];
  const barbMat = new THREE.MeshStandardMaterial({ color: 0x7a5a44, metalness: 0.5, roughness: 0.62 });

  // collect post and barb transforms so each set is one InstancedMesh
  const postMats = [];
  const barbMats = [];
  const dummy = new THREE.Object3D();

  ARCS.forEach(([a0, a1], ai) => {
    // posts with slight lean variety
    const posts = Math.max(8, Math.round(((a1 - a0) * WR) / 1.1));
    for (let i = 0; i <= posts; i++) {
      const tt = a0 + (i / posts) * (a1 - a0);
      dummy.position.set(Math.cos(tt) * WR, 0.66, Math.sin(tt) * WR);
      dummy.rotation.set(
        (wrng() - 0.5) * 0.09,
        wrng() * 0.5,
        (wrng() - 0.5) * 0.14
      );
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postMats.push(dummy.matrix.clone());
    }
    // two coiled wires per arc, unchanged geometry, rust colour variation
    const coilWobble = [0.19 + wrng() * 0.03, 0.2 + wrng() * 0.03];
    for (let ci = 0; ci < 2; ci++) {
      const [cy, phase] = ci === 0 ? [0.62, 0] : [1.12, 2.1];
      const pts = [];
      const steps = 110;
      for (let i = 0; i <= steps; i++) {
        const tt = a0 + (i / steps) * (a1 - a0);
        const wob = Math.sin(tt * 46 + phase) * coilWobble[ci];
        const rr = WR + Math.cos(tt * 46 + phase) * coilWobble[ci];
        pts.push(new THREE.Vector3(Math.cos(tt) * rr, cy + wob, Math.sin(tt) * rr));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const coil = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 150, 0.022, 4, false),
        coilMats[(ai + ci) % 2]
      );
      g.add(coil);
    }
    // barbs along the lower coil
    for (let i = 0; i < 34; i++) {
      const tt = a0 + ((i + 0.5) / 34) * (a1 - a0);
      dummy.position.set(
        Math.cos(tt) * (WR + 0.2 * Math.cos(tt * 46)),
        0.62 + Math.sin(tt * 46) * 0.2,
        Math.sin(tt) * (WR + 0.2 * Math.cos(tt * 46))
      );
      dummy.rotation.set(wrng() * 2, tt, wrng() * 2);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      barbMats.push(dummy.matrix.clone());
    }
  });

  const postsMesh = new THREE.InstancedMesh(postGeo, postMat, postMats.length);
  for (let i = 0; i < postMats.length; i++) postsMesh.setMatrixAt(i, postMats[i]);
  postsMesh.instanceMatrix.needsUpdate = true;
  postsMesh.castShadow = true;
  postsMesh.receiveShadow = true;
  postsMesh.frustumCulled = false;
  postsMesh.name = 'wirePosts';
  g.add(postsMesh);

  const barbGeo = new THREE.BoxGeometry(0.16, 0.02, 0.02);
  const barbsMesh = new THREE.InstancedMesh(barbGeo, barbMat, barbMats.length);
  for (let i = 0; i < barbMats.length; i++) barbsMesh.setMatrixAt(i, barbMats[i]);
  barbsMesh.instanceMatrix.needsUpdate = true;
  barbsMesh.castShadow = false;
  barbsMesh.frustumCulled = false;
  g.add(barbsMesh);
}

// ---------------- mortar emplacement (detailed visuals) ----------------
function buildMortarEmplacement(scene, world) {
  const mortar = new THREE.Group();
  mortar.name = 'mortar';
  const rust = rustedMetalTexture();
  const steelMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 1), bumpScale: 0.012,
    color: 0x5c5950, metalness: 0.72, roughness: 0.44,
  });
  steelMat.userData.envIntensity = 0.6;
  const darkMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 1, 1), color: 0x35332e, metalness: 0.65, roughness: 0.52,
  });
  const wood = woodTexture();

  // baseplate + ground spade (back, -Z)
  const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.9, 0.14, 18), steelMat);
  mBase.position.y = 0.07;
  mBase.castShadow = true;
  mBase.receiveShadow = true;
  mortar.add(mBase);
  const spade = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 0.46), darkMat);
  spade.position.set(0, 0.05, -0.98);
  spade.rotation.x = 0.24;
  spade.castShadow = true;
  mortar.add(spade);
  for (const sx of [-0.2, 0.2]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.36), darkMat);
    rib.position.set(sx, 0.12, -0.92);
    rib.rotation.x = 0.24;
    mortar.add(rib);
  }

  // tube group: barrel + cooling fins + collars; recoil animates this group
  const tubeGroup = new THREE.Group();
  const tubeEuler = new THREE.Euler(0.42, 0, -0.2);
  tubeGroup.position.set(0.28, 0.95, 0.3);
  tubeGroup.rotation.copy(tubeEuler);
  const mTube = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 1.95, 16), steelMat);
  mTube.castShadow = true;
  tubeGroup.add(mTube);
  // cooling fins (torus rings around the tube)
  for (const fy of [-0.62, -0.38, -0.14, 0.1, 0.34, 0.58]) {
    const fin = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.038, 6, 16), darkMat);
    fin.rotation.x = Math.PI / 2;
    fin.position.y = fy;
    fin.castShadow = true;
    tubeGroup.add(fin);
  }
  const mRim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 16), darkMat);
  mRim.rotation.x = Math.PI / 2;
  mRim.position.y = 0.975;
  tubeGroup.add(mRim);
  const mBreech = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8), darkMat);
  mBreech.position.y = -0.98;
  tubeGroup.add(mBreech);
  mortar.add(tubeGroup);
  // recoil data for mortar.js (visual only)
  const axis = new THREE.Vector3(0, 1, 0).applyEuler(tubeEuler).normalize();
  tubeGroup.userData.rest = tubeGroup.position.clone();
  tubeGroup.userData.axis = axis;
  world.mortarTube = tubeGroup;

  // bipod legs + cross bar + adjustment wheel
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.08, 6), steelMat);
    leg.position.set(0.36 + s * 0.34, 0.52, 0.42);
    leg.rotation.set(0.2, 0, s * 0.42);
    leg.castShadow = true;
    mortar.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.05, 8), darkMat);
    foot.position.set(0.36 + s * 0.5, 0.06, 0.55);
    mortar.add(foot);
  }
  const cross = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.06), steelMat);
  cross.position.set(0.36, 0.6, 0.38);
  mortar.add(cross);
  // adjustment wheel on the right leg
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(0.78, 0.72, 0.46);
  wheelGroup.rotation.set(0.2, 0, 0.42);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 6, 12), darkMat);
  wheel.rotation.x = Math.PI / 2;
  wheelGroup.add(wheel);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.02), darkMat);
    spoke.rotation.y = i * Math.PI / 3;
    wheelGroup.add(spoke);
  }
  mortar.add(wheelGroup);

  // sight unit (with a small lens plate)
  const sightG = new THREE.Group();
  sightG.position.set(-0.08, 1.18, 0.42);
  sightG.rotation.z = -0.2;
  const sightBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.3), darkMat);
  sightG.add(sightBody);
  const lens = new THREE.Mesh(
    new THREE.PlaneGeometry(0.1, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x27343a, roughness: 0.2, metalness: 0.6 })
  );
  lens.position.set(0, 0.03, 0.155);
  sightG.add(lens);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 8), steelMat);
  knob.rotation.z = Math.PI / 2;
  knob.position.set(0.1, 0, 0);
  sightG.add(knob);
  mortar.add(sightG);

  // shell stack with painted tips (instanced bodies + instanced tips)
  const dummy = new THREE.Object3D();
  const shellBodyGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.36, 8);
  const shellTipGeo = new THREE.CylinderGeometry(0.072, 0.04, 0.1, 8);
  const bodyMat = new THREE.MeshStandardMaterial({
    map: texSet(wood, 1, 1).map, color: 0x8a7a48, metalness: 0.35, roughness: 0.55,
  });
  const tipMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.5 });
  const shells = [
    [0.95, 0.18, -0.22, 0], [1.08, 0.18, 0.08, 1], [0.92, 0.18, 0.32, 0],
    [1.0, 0.54, -0.08, 1], [1.04, 0.54, 0.2, 0],
  ];
  const bodies = new THREE.InstancedMesh(shellBodyGeo, bodyMat, shells.length);
  const tips = new THREE.InstancedMesh(shellTipGeo, tipMat, shells.length);
  const tipCols = [new THREE.Color(0xc23a22), new THREE.Color(0xd07a2a)];
  for (let i = 0; i < shells.length; i++) {
    const [sx, sy, sz, ci] = shells[i];
    dummy.position.set(sx, sy, sz);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bodies.setMatrixAt(i, dummy.matrix);
    dummy.position.y = sy + 0.225;
    dummy.updateMatrix();
    tips.setMatrixAt(i, dummy.matrix);
    tips.setColorAt(i, tipCols[ci]);
  }
  bodies.instanceMatrix.needsUpdate = true;
  tips.instanceMatrix.needsUpdate = true;
  if (tips.instanceColor) tips.instanceColor.needsUpdate = true;
  bodies.castShadow = true;
  tips.castShadow = true;
  bodies.frustumCulled = false;
  tips.frustumCulled = false;
  mortar.add(bodies);
  mortar.add(tips);

  // scorch decal under the muzzle arc (dark radial scorch on the ground)
  const scorch = new THREE.Mesh(
    new THREE.CircleGeometry(1.0, 20),
    new THREE.MeshBasicMaterial({
      map: aoDiscTexture(), color: 0x140e09, transparent: true, opacity: 0.7,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    })
  );
  scorch.rotation.x = -Math.PI / 2;
  scorch.position.set(0.16, 0.02, 0.62);
  scorch.scale.set(1.05, 0.85, 1);
  scorch.renderOrder = 2;
  mortar.add(scorch);

  // a small fuel/oil can for the emplacement (visual only)
  const can = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.18), darkMat);
  can.position.set(-0.78, 0.17, -0.1);
  can.rotation.y = 0.4;
  can.castShadow = true;
  mortar.add(can);

  mortar.position.copy(CFG.mortarPos);
  scene.add(mortar);
  world.mortarGroup = mortar;
}

// ---------------- ambient props (sparse, no collision change) -----------
function buildAmbientProps(scene, world) {
  const gh = world && world.groundHeight ? world.groundHeight : (() => 0);
  const rust = rustedMetalTexture();
  const wood = woodTexture();
  const group = new THREE.Group();
  group.name = 'ambientProps';
  const dummy = new THREE.Object3D();

  // 6 barrels (5 upright + 1 tipped), instanced
  const barrelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.92, 12);
  const barrelMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 1), bumpScale: 0.015, color: 0x9a6a4a, metalness: 0.45, roughness: 0.65,
  });
  const barrelSpots = [
    [10.7, 6.3, 0], [11.3, 5.5, 0], [10.3, 7.1, 0],
    [-10.5, 5.1, 0], [-11.1, 4.3, 0], [11.9, 7.4, 1],
  ];
  const barrels = new THREE.InstancedMesh(barrelGeo, barrelMat, barrelSpots.length);
  for (let i = 0; i < barrelSpots.length; i++) {
    const [x, z, tipped] = barrelSpots[i];
    const y = gh(x, z);
    if (tipped) {
      dummy.position.set(x, y + 0.32, z);
      dummy.rotation.set(0, 0.4, Math.PI / 2);
    } else {
      dummy.position.set(x, y + 0.46, z);
      dummy.rotation.set(0, i * 0.8, 0);
    }
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    barrels.setMatrixAt(i, dummy.matrix);
  }
  barrels.instanceMatrix.needsUpdate = true;
  barrels.castShadow = true;
  barrels.receiveShadow = true;
  barrels.frustumCulled = false;
  group.add(barrels);

  // 4 crates outside near the entrances, instanced
  const crateGeo = new THREE.BoxGeometry(1, 1, 1);
  const crateMat = new THREE.MeshStandardMaterial({
    ...texSet(wood, 1.3, 1.3), bumpScale: 0.015, color: 0x9a7a50, roughness: 0.85,
  });
  const crateSpots = [
    [8.9, 2.8, 0.9, 0.2], [9.55, 3.55, 0.68, 0.75],
    [-9.0, -2.5, 0.92, -0.3], [-9.6, -1.65, 0.7, 0.5],
  ];
  const crates = new THREE.InstancedMesh(crateGeo, crateMat, crateSpots.length);
  for (let i = 0; i < crateSpots.length; i++) {
    const [x, z, s, ry] = crateSpots[i];
    dummy.position.set(x, gh(x, z) + s * 0.5, z);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    crates.setMatrixAt(i, dummy.matrix);
  }
  crates.instanceMatrix.needsUpdate = true;
  crates.castShadow = true;
  crates.receiveShadow = true;
  crates.frustumCulled = false;
  group.add(crates);

  // dead tree: one instanced cylinder mesh for trunk + branches
  const treeX = 31, treeZ = -25;
  const treeY = gh(treeX, treeZ);
  const treeGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
  const treeMat = new THREE.MeshStandardMaterial({
    ...texSet(wood, 1, 2), color: 0x5a4632, roughness: 0.95,
  });
  const treeParts = [
    // [xOffset, yCenter, zOffset, len, radius, rx, ry, rz]
    [0, 1.7, 0, 3.4, 0.2, 0.05, 0, 0],
    [0.35, 2.9, 0.1, 1.7, 0.1, 0, 0, -0.85],
    [-0.4, 2.6, -0.1, 1.5, 0.09, 0.1, 0, 0.9],
    [0.1, 2.4, 0.4, 1.3, 0.08, -0.95, 0, -0.2],
    [0.6, 3.4, 0.05, 1.0, 0.06, 0.1, 0, -1.15],
  ];
  const treeMesh = new THREE.InstancedMesh(treeGeo, treeMat, treeParts.length);
  for (let i = 0; i < treeParts.length; i++) {
    const [ox, oy, oz, len, rad, rx, ry, rz] = treeParts[i];
    dummy.position.set(treeX + ox, treeY + oy, treeZ + oz);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(rad, len, rad);
    dummy.updateMatrix();
    treeMesh.setMatrixAt(i, dummy.matrix);
  }
  treeMesh.instanceMatrix.needsUpdate = true;
  treeMesh.castShadow = true;
  treeMesh.frustumCulled = false;
  group.add(treeMesh);

  // two wrecked car silhouettes far outside the play field (r 55-75)
  const carMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 2), color: 0x6e4e3a, metalness: 0.4, roughness: 0.8,
  });
  const cars = [
    { r: 62, a: 4.18, yaw: 0.6 },
    { r: 68, a: 5.35, yaw: -0.9 },
  ];
  const carBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const carBoxes = new THREE.InstancedMesh(carBoxGeo, carMat, cars.length * 4);
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 10);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.9 });
  const carWheels = new THREE.InstancedMesh(wheelGeo, wheelMat, cars.length * 4);
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  let bi = 0, wi = 0;
  for (const car of cars) {
    const cx = Math.cos(car.a) * car.r;
    const cz = Math.sin(car.a) * car.r;
    const cy = gh(cx, cz);
    e.set(0, car.yaw, 0.04);
    q.setFromEuler(e);
    // local parts: [x, y, z, sx, sy, sz]
    const parts = [
      [0, 0.72, 0, 4.2, 0.82, 1.85],
      [-0.35, 1.38, 0, 2.15, 0.72, 1.65],
      [1.92, 1.06, 0, 0.9, 0.36, 1.7],
      [0, 0.28, 0, 3.6, 0.22, 1.95],
    ];
    for (const [lx, ly, lz, sx, sy, sz] of parts) {
      const v = new THREE.Vector3(lx, ly, lz).applyQuaternion(q);
      dummy.position.set(cx + v.x, cy + v.y, cz + v.z);
      dummy.quaternion.copy(q);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      carBoxes.setMatrixAt(bi++, dummy.matrix);
    }
    for (const wx of [-1.35, 1.35]) {
      for (const wz of [-0.92, 0.92]) {
        const v = new THREE.Vector3(wx, 0.34, wz).applyQuaternion(q);
        dummy.position.set(cx + v.x, cy + v.y, cz + v.z);
        dummy.quaternion.copy(q);
        dummy.rotation.z = Math.PI / 2;
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        carWheels.setMatrixAt(wi++, dummy.matrix);
      }
    }
  }
  carBoxes.instanceMatrix.needsUpdate = true;
  carWheels.instanceMatrix.needsUpdate = true;
  carBoxes.castShadow = false;
  carBoxes.frustumCulled = false;
  carWheels.frustumCulled = false;
  group.add(carBoxes);
  group.add(carWheels);

  // distant oil pumpjack silhouette at r ~ 120, animated slowly
  const pa = 4.62;
  const pr = 120;
  const px = Math.cos(pa) * pr;
  const pz = Math.sin(pa) * pr;
  const py = gh(px, pz);
  const pumpMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 2), color: 0x3e3229, metalness: 0.45, roughness: 0.8,
  });
  const pump = new THREE.Group();
  pump.position.set(px, py, pz);
  pump.name = 'pumpjack';

  const skid = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.45, 2.2), pumpMat);
  skid.position.y = 0.22;
  pump.add(skid);
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.34, 6.6, 0.34), pumpMat);
    leg.position.set(s * 0.85, 3.1, 0);
    leg.rotation.z = -s * 0.25;
    pump.add(leg);
  }
  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, 6.35, 0);
  pump.add(beamPivot);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.36, 0.4), pumpMat);
  beam.position.set(-0.4, 0.2, 0);
  beamPivot.add(beam);
  const horsehead = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.5, 0.55), pumpMat);
  horsehead.position.set(-5.0, 0.1, 0);
  beamPivot.add(horsehead);
  const counterweight = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 1.0), pumpMat);
  counterweight.position.set(3.8, 0.15, 0);
  beamPivot.add(counterweight);
  // slow idle motion driven per render (no new system, no allocations)
  beam.onBeforeRender = () => {
    const t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) * 0.001;
    beamPivot.rotation.z = 0.03 + Math.sin(t * 0.55) * 0.2;
  };
  group.add(pump);

  scene.add(group);
}

export function buildDefenses(scene, world) {
  const wrng = mulberry32(2027);
  const g = new THREE.Group();
  g.name = 'defenses';

  buildSandbags(g, wrng);
  buildBarbedWire(g, wrng);

  // ---------------- turret mounting pads (anchors unchanged) --------------
  const padMat = new THREE.MeshStandardMaterial({
    ...texSet(rustedMetalTexture(), 1, 1), color: 0x55524e, metalness: 0.7, roughness: 0.45,
  });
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

  buildMortarEmplacement(scene, world);
  buildAmbientProps(scene, world);

  return g;
}
