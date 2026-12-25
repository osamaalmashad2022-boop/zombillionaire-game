// =====================================================================
// Bunker (Part 5): half-cylinder hangar (the player's base). The curved
// side walls and roof are solid; the two ends along +-X are open.
// Visual detail only: rusted metal shell with panel seams, grime near the
// ground, hanging work lamps matching the two Part 1 point lights, wall
// shelves, stenciled ammo crates, cot, map board with pins, floor oil
// stains, catenary cables, hazard-striped entrance frames, fake floodlight
// cones, and the OIL CO. / شركة النفط sign with backplate.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { TAU, smoothstep } from '../utils/math.js';
import {
  makeCanvasTex, rustedMetalTexture, concreteTexture, woodTexture, clothTexture,
} from '../utils/textures.js';

// Clone a texture set with its own repeat (the cached sets stay untouched).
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

function hazardTexture() {
  const t = makeCanvasTex(128, 32, (c, w, h) => {
    c.fillStyle = '#d9a51f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1c1512';
    for (let i = -h; i < w + h; i += 24) {
      c.beginPath();
      c.moveTo(i, h);
      c.lineTo(i + 12, h);
      c.lineTo(i + 12 + h, 0);
      c.lineTo(i + h, 0);
      c.closePath();
      c.fill();
    }
    // grime + worn edge
    c.fillStyle = 'rgba(30,20,14,0.25)';
    c.fillRect(0, 0, w, 3);
    c.fillRect(0, h - 3, w, 3);
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(14, 1);
  t.needsUpdate = true;
  return t;
}

function stencilTexture(text, opts) {
  const o = opts || {};
  return makeCanvasTex(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = o.font || '900 76px Arial Black, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (o.rtl) c.direction = 'rtl';
    c.fillStyle = o.color || '#ffe8b4';
    c.globalAlpha = 0.9;
    c.fillText(text, w / 2, h / 2 + 4);
    // stencil bridges
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = 'rgba(0,0,0,0.85)';
    for (let x = 24; x < w; x += 58) c.fillRect(x, 0, 3, h);
    c.globalCompositeOperation = 'source-over';
  });
}

function makeMapTexture() {
  return makeCanvasTex(256, 192, (c, w, h) => {
    // aged paper base
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#d9b47c');
    bg.addColorStop(1, '#bd925e');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // faint grid
    c.strokeStyle = 'rgba(70,45,25,0.22)';
    c.lineWidth = 1;
    for (let x = 0; x <= w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    // dune contours
    c.strokeStyle = 'rgba(120,78,42,0.55)';
    for (let k = 0; k < 7; k++) {
      c.lineWidth = 1.4;
      c.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = 22 + k * 25 + Math.sin(x * 0.035 + k * 0.9) * 9 + Math.sin(x * 0.08 + k) * 3;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    // oil field blotches
    const spots = [[62, 62], [186, 120], [96, 148]];
    for (const [x, y] of spots) {
      const g = c.createRadialGradient(x, y, 2, x, y, 26);
      g.addColorStop(0, 'rgba(34,58,32,0.8)');
      g.addColorStop(1, 'rgba(34,58,32,0)');
      c.fillStyle = g;
      c.beginPath(); c.ellipse(x, y, 28, 18, 0.3, 0, TAU); c.fill();
    }
    // bunker marker + track
    c.strokeStyle = 'rgba(60,35,18,0.75)';
    c.setLineDash([4, 4]);
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(128, 176); c.quadraticCurveTo(120, 140, 128, 104); c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#b03a2a';
    c.fillRect(121, 97, 14, 14);
    // printed labels
    c.fillStyle = 'rgba(58,32,16,0.85)';
    c.font = 'bold 12px Arial, sans-serif';
    c.textAlign = 'left';
    c.fillText('SECTOR 7 — OIL FIELD', 9, 16);
    c.font = '10px Arial, sans-serif';
    c.fillText('N', w - 15, 16);
    c.beginPath();
    c.moveTo(w - 12, 22); c.lineTo(w - 15, 34); c.lineTo(w - 9, 34); c.closePath();
    c.fill();
    // creases
    c.strokeStyle = 'rgba(80,52,28,0.35)';
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2 + 3, h); c.stroke();
    c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2 - 2); c.stroke();
  });
}

export function buildBunker(scene) {
  const g = new THREE.Group();
  g.name = 'bunker';
  const R = CFG.bunker.radius;
  const L = CFG.bunker.halfLen * 2;

  const rust = rustedMetalTexture();
  const concrete = concreteTexture();
  const wood = woodTexture();
  const cloth = clothTexture();

  // ---------------- shell: rusted metal + seams + grime gradient ----------
  const shellTex = texSet(rust, 4, 3);
  const shellMat = new THREE.MeshStandardMaterial({
    ...shellTex,
    bumpScale: 0.025,
    color: 0xa38c78,
    metalness: 0.45,
    roughness: 0.62,
    side: THREE.DoubleSide,
    vertexColors: true,
  });
  shellMat.userData.envIntensity = 0.55;

  const shellGeo = new THREE.CylinderGeometry(R, R, L, 32, 1, true, 0, Math.PI);
  shellGeo.rotateZ(Math.PI / 2);
  // vertex colours: dirt / grime darkening near the ground line (y = 0)
  {
    const pos = shellGeo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i), z = pos.getZ(i);
      const grime = 0.4 + 0.6 * smoothstep(0.0, 1.9, y);
      const streak = 0.94 + 0.06 * Math.sin(x * 1.7 + z * 0.9);
      const v = grime * streak;
      col[i * 3] = v;
      col[i * 3 + 1] = v * 0.95;
      col[i * 3 + 2] = v * 0.9;
    }
    shellGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.castShadow = true;
  shell.receiveShadow = true;
  g.add(shell);

  // ---------------- structural ribs + hazard entrance frames --------------
  const ribTex = texSet(rust, 2, 1);
  const ribMat = new THREE.MeshStandardMaterial({
    ...ribTex, bumpScale: 0.02, color: 0x53443a, metalness: 0.6, roughness: 0.55,
  });
  const hazardMat = new THREE.MeshStandardMaterial({
    map: hazardTexture(), color: 0xffffff, roughness: 0.72, metalness: 0.15,
  });
  for (let i = 0; i <= 8; i++) {
    const isEnd = i === 0 || i === 8;
    const ribGeo = new THREE.TorusGeometry(R + 0.04, isEnd ? 0.22 : 0.11, 6, 28, Math.PI);
    ribGeo.rotateY(Math.PI / 2);
    const rib = new THREE.Mesh(ribGeo, isEnd ? hazardMat : ribMat);
    rib.position.x = -L / 2 + (i / 8) * L;
    rib.castShadow = true;
    g.add(rib);
  }

  // roof seam strips (panel lines)
  for (let i = 1; i < 8; i++) {
    const a = (i / 8) * Math.PI;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(L, 0.06, 0.14), ribMat);
    strip.position.set(0, Math.sin(a) * (R + 0.03), Math.cos(a) * (R + 0.03));
    strip.rotation.x = -Math.atan2(Math.sin(a), Math.cos(a));
    g.add(strip);
  }

  // two roof vents
  const ventMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 1, 1), color: 0x62554b, metalness: 0.5, roughness: 0.6,
  });
  for (const vx of [-4.4, 4.2]) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.32, 0.8), ventMat);
    vent.position.set(vx, R + 0.18, -1.2);
    vent.rotation.x = 0.26;
    vent.castShadow = true;
    g.add(vent);
  }

  // ---------------- base rails with hazard strips -------------------------
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3a3029, metalness: 0.5, roughness: 0.6 });
  const hzTex = hazardTexture();
  hzTex.repeat.set(24, 1);
  const hazardStripMat = new THREE.MeshStandardMaterial({ map: hzTex, roughness: 0.7, metalness: 0.1 });
  for (const sz of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(L + 0.4, 0.34, 0.42), railMat);
    rail.position.set(0, 0.17, sz * (R - 0.05));
    rail.castShadow = true;
    rail.receiveShadow = true;
    g.add(rail);

    const hz = new THREE.Mesh(new THREE.BoxGeometry(L + 0.42, 0.08, 0.44), hazardStripMat);
    hz.position.set(0, 0.3, sz * (R - 0.05));
    g.add(hz);
  }

  // ---------------- concrete floor slab and painted oil pad --------------
  const floorTex = texSet(concrete, 5, 2);
  const floorMat = new THREE.MeshStandardMaterial({
    ...floorTex, bumpScale: 0.01, color: 0x8a837a, roughness: 0.92,
  });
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

  // ---------------- interior floor oil stains -----------------------------
  const stainMat = new THREE.MeshStandardMaterial({
    color: 0x111b13, roughness: 0.18, metalness: 0.35,
    transparent: true, opacity: 0.85, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  stainMat.userData.envIntensity = 1.1;
  const stainSpots = [
    [-3.2, 1.8, 0.9, 0.55, 0.4],
    [2.4, -1.1, 1.2, 0.7, 1.2],
    [4.8, 1.4, 0.7, 0.5, 2.3],
    [-1.0, -2.8, 1.0, 0.45, 0.8],
  ];
  const stainGeo = new THREE.CircleGeometry(1, 18);
  stainGeo.rotateX(-Math.PI / 2);
  const stains = new THREE.InstancedMesh(stainGeo, stainMat, stainSpots.length);
  const _m4 = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _e = new THREE.Euler();
  const _p = new THREE.Vector3();
  const _s = new THREE.Vector3();
  for (let i = 0; i < stainSpots.length; i++) {
    const [x, z, sx, sz, rot] = stainSpots[i];
    _e.set(0, rot, 0);
    _q.setFromEuler(_e);
    _p.set(x, 0.127, z);
    _s.set(sx, 1, sz);
    _m4.compose(_p, _q, _s);
    stains.setMatrixAt(i, _m4);
  }
  stains.instanceMatrix.needsUpdate = true;
  stains.renderOrder = 1;
  g.add(stains);

  // ---------------- interior crates with stenciled labels -----------------
  const crateTex = texSet(wood, 1.4, 1.4);
  const crateMat = new THREE.MeshStandardMaterial({
    ...crateTex, bumpScale: 0.02, color: 0xa07a52, roughness: 0.85,
  });
  const labelAm = new THREE.MeshBasicMaterial({
    map: stencilTexture('AMMO'), transparent: true, depthWrite: false, toneMapped: false,
  });
  const labelOil = new THREE.MeshBasicMaterial({
    map: stencilTexture('OIL', { color: '#c8f0a0' }), transparent: true, depthWrite: false, toneMapped: false,
  });
  const labelAr = new THREE.MeshBasicMaterial({
    map: stencilTexture('ذخيرة', {
      color: '#ffe8b4', rtl: true, font: '900 66px Tahoma, Arial, sans-serif',
    }),
    transparent: true, depthWrite: false, toneMapped: false,
  });
  const crates = [
    { x: -5.4, y: 0.55, z: -2.8, s: 1.0, mat: labelAm },
    { x: -5.2, y: 1.35, z: -2.9, s: 0.75, mat: labelOil },
    { x: 5.5, y: 0.5, z: 2.7, s: 0.9, mat: labelAr },
    { x: 5.15, y: 1.27, z: 2.55, s: 0.62, mat: labelAm },
  ];
  const crateGeo = new THREE.BoxGeometry(1, 1, 1);
  for (const cr of crates) {
    const c = new THREE.Mesh(crateGeo, crateMat);
    c.position.set(cr.x, cr.y + 0.12, cr.z);
    c.scale.setScalar(cr.s);
    c.rotation.y = (cr.x + cr.z) * 0.13;
    c.castShadow = true;
    c.receiveShadow = true;
    const label = new THREE.Mesh(new THREE.PlaneGeometry(cr.s * 0.72, cr.s * 0.4), cr.mat);
    label.position.set(0, 0.03, 0.505);
    c.add(label);
    g.add(c);
  }

  // ---------------- interior barrels --------------------------------------
  const barrelMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 1), color: 0x4f6e57, metalness: 0.45, roughness: 0.55,
  });
  const barrelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.9, 12);
  for (const [x, z] of [[5.6, -2.6], [5.1, -3.1], [-5.7, 2.6]]) {
    const b = new THREE.Mesh(barrelGeo, barrelMat);
    b.position.set(x, 0.45 + 0.12, z);
    b.castShadow = true;
    g.add(b);
  }

  // ---------------- wall shelves + jars -----------------------------------
  const shelfMat = new THREE.MeshStandardMaterial({
    ...texSet(wood, 2, 1), bumpScale: 0.015, color: 0xa07850, roughness: 0.85,
  });
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-0.8, 0, -4.55);
  const shelfZ = 0.22;
  for (const y of [1.35, 1.95]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.07, 0.4), shelfMat);
    board.position.set(0, y, shelfZ);
    board.castShadow = true;
    shelfGroup.add(board);
    for (const sx of [-1.55, 0, 1.55]) {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.34), shelfMat);
      br.position.set(sx, y - 0.18, shelfZ - 0.02);
      shelfGroup.add(br);
    }
  }
  const jarMats = [
    new THREE.MeshStandardMaterial({ color: 0x7d6a4a, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ color: 0x4f6048, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ color: 0x8a4a34, roughness: 0.6 }),
  ];
  const jarGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.22, 8);
  const shelfItems = [
    [-1.3, 1.5, 0.2], [-0.95, 1.49, 0.26], [-0.55, 1.51, 0.18], [0.5, 1.5, 0.24],
    [1.1, 2.1, 0.2], [1.45, 2.12, 0.3], [0.2, 2.1, 0.22], [-1.2, 2.11, 0.25],
  ];
  shelfItems.forEach(([x, y, z], i) => {
    const jar = new THREE.Mesh(jarGeo, jarMats[i % jarMats.length]);
    jar.position.set(x, y + 0.11, shelfZ + z - 0.15);
    jar.castShadow = true;
    shelfGroup.add(jar);
  });
  g.add(shelfGroup);

  // ---------------- cot ----------------------------------------------------
  const cotGroup = new THREE.Group();
  cotGroup.position.set(3.7, 0.12, -3.5);
  cotGroup.rotation.y = 0.12;
  const cotFrameMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 1, 1), color: 0x4a4038, metalness: 0.5, roughness: 0.55,
  });
  const cotClothTex = texSet(cloth, 3, 1.5);
  const cotMat = new THREE.MeshStandardMaterial({
    ...cotClothTex, bumpScale: 0.015, color: 0x9a9274, roughness: 0.95,
  });
  for (const sx of [-0.92, 0.92]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.82), cotFrameMat);
    leg.position.set(sx, 0.18, 0);
    leg.castShadow = true;
    cotGroup.add(leg);
  }
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.16, 0.82), cotMat);
  mattress.position.set(0, 0.42, 0);
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  cotGroup.add(mattress);
  const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.56), cotMat);
  pillow.position.set(0.74, 0.55, 0);
  pillow.rotation.z = -0.06;
  pillow.castShadow = true;
  cotGroup.add(pillow);
  g.add(cotGroup);

  // ---------------- map board with pins ------------------------------------
  const mapGroup = new THREE.Group();
  mapGroup.position.set(1.75, 1.95, -4.62);
  mapGroup.rotation.x = 0.08;
  const mapBackMat = new THREE.MeshStandardMaterial({
    ...texSet(wood, 1, 1), color: 0x6a5138, roughness: 0.85,
  });
  const mapBack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.42, 0.06), mapBackMat);
  mapBack.castShadow = true;
  mapGroup.add(mapBack);
  const mapMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.76, 1.28),
    new THREE.MeshStandardMaterial({ map: makeMapTexture(), roughness: 0.9 })
  );
  mapMesh.position.z = 0.034;
  mapGroup.add(mapMesh);
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xc2352a, roughness: 0.45, metalness: 0.3 });
  const pinGeo = new THREE.SphereGeometry(0.028, 8, 6);
  const pins = [[-0.38, 0.28], [0.42, -0.1], [-0.12, -0.32]];
  for (const [px, py] of pins) {
    const pin = new THREE.Mesh(pinGeo, pinMat);
    pin.position.set(px, py, 0.06);
    mapGroup.add(pin);
  }
  g.add(mapGroup);

  // ---------------- hanging work lamps (match the two point lights) --------
  const lampShadeMat = new THREE.MeshStandardMaterial({
    color: 0x3d3832, metalness: 0.65, roughness: 0.5, side: THREE.DoubleSide,
  });
  const cordMat = new THREE.MeshStandardMaterial({ color: 0x1c1815, roughness: 0.8 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe6bc, emissive: 0xffc47a, emissiveIntensity: 2.6, roughness: 0.4,
  });
  const lampCordGeo = new THREE.CylinderGeometry(0.016, 0.016, 1, 5);
  const lampShadeGeo = new THREE.ConeGeometry(0.34, 0.24, 12, 1, true);
  const lampBulbGeo = new THREE.SphereGeometry(0.075, 8, 6);
  const lampSpecs = [[-4.6, 0, 3.55], [0, 0, 3.6], [4.6, 0, 3.55]];
  for (const [lx, lz, bulbY] of lampSpecs) {
    const ceil = Math.sqrt(Math.max(0.2, R * R - lz * lz));
    const cordH = Math.max(0.1, ceil - bulbY - 0.16);
    const cord = new THREE.Mesh(lampCordGeo, cordMat);
    cord.scale.set(1, cordH, 1);
    cord.position.set(lx, bulbY + 0.16 + cordH * 0.5, lz);
    g.add(cord);
    const shade = new THREE.Mesh(lampShadeGeo, lampShadeMat);
    shade.position.set(lx, bulbY + 0.16, lz);
    shade.castShadow = false;
    g.add(shade);
    const bulb = new THREE.Mesh(lampBulbGeo, bulbMat);
    bulb.position.set(lx, bulbY, lz);
    g.add(bulb);
  }

  // ---------------- hanging cables (3 catenary runs) ----------------------
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x1d1814, roughness: 0.85 });
  function addCable(pts) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.022, 5, false), cableMat);
    g.add(tube);
  }
  const sag = (y, s) => [y - s * 0.45, y - s, y - s * 0.55];
  addCable([[-7.1, 5.3, 1.2], [-3.5, sag(5.3, 0.55)[0], 1.15], [0, 4.75, 1.2], [3.5, 4.82, 1.25], [7.1, 5.3, 1.2]]);
  addCable([[-7.1, 4.9, -1.7], [-3.4, 4.45, -1.72], [0, 4.25, -1.7], [3.6, 4.5, -1.68], [7.1, 4.9, -1.7]]);
  addCable([[-2.2, 4.75, -3.3], [-2.1, 4.35, -1.6], [-1.9, 4.15, 0.2], [-1.7, 4.35, 1.8], [-1.4, 4.8, 3.3]]);

  // ---------------- OIL CO. sign with backplate + Arabic sub-sign ----------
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
  const signBackMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 2, 1), color: 0x4e4038, metalness: 0.55, roughness: 0.55,
  });
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.55, 0.09), signBackMat);
  signBack.position.set(0, sy, sz2 - 0.01);
  signBack.rotation.x = -Math.atan2(sy, sz2);
  signBack.castShadow = true;
  g.add(signBack);

  const signMat = new THREE.MeshStandardMaterial({
    map: signTex, emissiveMap: signTex, emissive: 0xffffff, emissiveIntensity: 0.78,
    color: 0xffffff, transparent: true, depthWrite: false, roughness: 0.6,
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), signMat);
  sign.position.set(0, sy, sz2 + 0.055);
  sign.rotation.x = -Math.atan2(sy, sz2);
  g.add(sign);

  // smaller Arabic sign under it
  const arTex = makeCanvasTex(512, 96, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.direction = 'rtl';
    c.font = '900 66px Tahoma, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineWidth = 8;
    c.strokeStyle = 'rgba(30,14,8,0.9)';
    c.strokeText('شركة النفط', w / 2, h / 2 + 4);
    c.fillStyle = '#ffcf6b';
    c.fillText('شركة النفط', w / 2, h / 2 + 4);
  });
  const ay = 2.62;
  const az = Math.sqrt(R * R - ay * ay);
  const arBack = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.78, 0.07), signBackMat);
  arBack.position.set(0, ay, az - 0.01);
  arBack.rotation.x = -Math.atan2(ay, az);
  g.add(arBack);
  const arMat = new THREE.MeshStandardMaterial({
    map: arTex, emissiveMap: arTex, emissive: 0xffffff, emissiveIntensity: 0.72,
    transparent: true, depthWrite: false, roughness: 0.6,
  });
  const arSign = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.62), arMat);
  arSign.position.set(0, ay, az + 0.055);
  arSign.rotation.x = -Math.atan2(ay, az);
  g.add(arSign);

  // ---------------- entrance floodlights (fake cones, no real lights) -----
  const floodMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 1, 1), color: 0x3e3a36, metalness: 0.6, roughness: 0.5,
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0xffe9c0, emissive: 0xffd18a, emissiveIntensity: 2.8, roughness: 0.3,
  });
  const coneTex = makeCanvasTex(32, 64, (c, w, h) => {
    const g2 = c.createLinearGradient(0, 0, 0, h);
    g2.addColorStop(0, 'rgba(255,214,150,0.85)');
    g2.addColorStop(0.55, 'rgba(255,190,110,0.28)');
    g2.addColorStop(1, 'rgba(255,170,80,0)');
    c.fillStyle = g2;
    c.fillRect(0, 0, w, h);
  });
  const coneMat = new THREE.MeshBasicMaterial({
    map: coneTex, color: 0xffd9a0, transparent: true, opacity: 0.16,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    toneMapped: false, fog: false,
  });
  const coneGeo = new THREE.ConeGeometry(1.35, 4.2, 16, 1, true);
  for (const side of [-1, 1]) {
    const fx = side * (L / 2 + 0.16);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.38), floodMat);
    housing.position.set(fx, 4.55, 0);
    housing.rotation.z = side * -0.35;
    g.add(housing);
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), lensMat);
    lens.position.set(fx + side * 0.13, 4.5, 0);
    lens.rotation.y = side * Math.PI / 2;
    g.add(lens);
    const beam = new THREE.Mesh(coneGeo, coneMat);
    beam.position.set(fx + side * 2.15, 3.55, 0);
    // cone points along its local +Y; lay it outward and slightly down
    beam.rotation.z = side * (Math.PI / 2 - 0.38);
    beam.renderOrder = 6;
    g.add(beam);
  }

  // ---------------- warm interior lights (moved under the lamps) ----------
  const l1 = new THREE.PointLight(0xffa050, 42, 26, 2);
  l1.position.set(-4.6, 3.5, 0);
  g.add(l1);
  const l2 = new THREE.PointLight(0xffb060, 22, 18, 2);
  l2.position.set(4.6, 3.5, 0);
  g.add(l2);

  scene.add(g);
  return { group: g };
}
