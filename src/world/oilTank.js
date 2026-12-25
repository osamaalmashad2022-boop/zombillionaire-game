// =====================================================================
// Oil tank (Part 5): storage tank with dome, rusted metal + vertical rust
// streak texture, riveted bands, top hatch + railing arc, a gauge dial
// whose needle follows state.oil / state.tankCap (read only), ladder,
// OIL label, pipes with flange rings, a spoked red valve wheel and a
// small drip stain + glossy puddle under the valve.
// =====================================================================
import * as THREE from 'three';
import { CFG } from '../config.js';
import { state } from '../state.js';
import { TAU, clamp } from '../utils/math.js';
import { makeCanvasTex, rustedMetalTexture } from '../utils/textures.js';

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

// Riveted band strip: dark steel with a seam line and one row of rivets.
function rivetBandTexture() {
  const t = makeCanvasTex(256, 32, (c, w, h) => {
    c.fillStyle = '#5d4436';
    c.fillRect(0, 0, w, h);
    // horizontal shading
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(20,14,10,0.55)');
    g.addColorStop(0.22, 'rgba(150,128,110,0.25)');
    g.addColorStop(0.78, 'rgba(120,96,78,0.2)');
    g.addColorStop(1, 'rgba(15,10,8,0.6)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // seam line
    c.fillStyle = 'rgba(22,16,12,0.75)';
    c.fillRect(0, 15, w, 2);
    // rivets (wrapped)
    for (let i = 0; i < 16; i++) {
      const x = 8 + i * 16;
      for (const ox of [0, -w, w]) {
        const px = x + ox;
        if (px < -6 || px > w + 6) continue;
        const rg = c.createRadialGradient(px - 0.8, 8.2, 0, px, 9, 3.4);
        rg.addColorStop(0, 'rgba(214,198,180,0.95)');
        rg.addColorStop(0.6, 'rgba(104,86,72,0.95)');
        rg.addColorStop(1, 'rgba(26,20,16,0.9)');
        c.fillStyle = rg;
        c.beginPath();
        c.arc(px, 9, 3.3, 0, TAU);
        c.fill();
        const rg2 = c.createRadialGradient(px - 0.8, 23.2, 0, px, 24, 3.4);
        rg2.addColorStop(0, 'rgba(214,198,180,0.95)');
        rg2.addColorStop(0.6, 'rgba(104,86,72,0.95)');
        rg2.addColorStop(1, 'rgba(26,20,16,0.9)');
        c.fillStyle = rg2;
        c.beginPath();
        c.arc(px, 24, 3.3, 0, TAU);
        c.fill();
      }
    }
    // rust runs
    c.fillStyle = 'rgba(120,56,26,0.32)';
    for (let i = 0; i < 9; i++) c.fillRect(12 + i * 29, 12, 4, 20);
  });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 1);
  t.needsUpdate = true;
  return t;
}

function gaugeFaceTexture() {
  return makeCanvasTex(128, 128, (c, w, h) => {
    const cx = w / 2, cy = h / 2;
    c.fillStyle = '#2a2520';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e8e0c8';
    c.beginPath();
    c.arc(cx, cy, 50, 0, TAU);
    c.fill();
    c.strokeStyle = '#3a3228';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(cx, cy, 50, 0, TAU);
    c.stroke();
    // ticks: 0 at lower-left, full at lower-right (240 deg sweep)
    for (let i = 0; i <= 10; i++) {
      const a = (Math.PI * 5 / 6) + (i / 10) * (Math.PI * 4 / 3);
      const r0 = i % 5 === 0 ? 34 : 39;
      c.strokeStyle = '#2a221a';
      c.lineWidth = i % 5 === 0 ? 2.4 : 1.4;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      c.lineTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46);
      c.stroke();
    }
    c.fillStyle = '#3a2a1a';
    c.font = 'bold 10px Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText('OIL', cx, cy + 26);
    c.font = '8px Arial, sans-serif';
    c.fillText('0', cx - 30, cy + 34);
    c.fillText('100', cx + 27, cy + 34);
    c.fillStyle = '#3a2a1a';
    c.beginPath();
    c.arc(cx, cy, 4, 0, TAU);
    c.fill();
  });
}

export function buildOilTank(scene) {
  const t = new THREE.Group();
  t.name = 'oilTank';

  const rust = rustedMetalTexture();
  const tankTex = texSet(rust, 6, 2);
  const tankMat = new THREE.MeshStandardMaterial({
    ...tankTex, bumpScale: 0.025, color: 0xb08a6c, metalness: 0.45, roughness: 0.56,
  });
  tankMat.userData.envIntensity = 0.55;
  const bandMat = new THREE.MeshStandardMaterial({
    map: rivetBandTexture(), color: 0xffffff, metalness: 0.55, roughness: 0.5, side: THREE.DoubleSide,
  });
  const pipeTex = texSet(rust, 2, 1);
  const pipeMat = new THREE.MeshStandardMaterial({
    ...pipeTex, bumpScale: 0.015, color: 0x8d7862, metalness: 0.6, roughness: 0.45,
  });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3a3029, metalness: 0.5, roughness: 0.6 });
  const flangeMat = new THREE.MeshStandardMaterial({
    ...texSet(rust, 1, 1), color: 0x6a5848, metalness: 0.65, roughness: 0.45,
  });

  const TR = 2.1, TH = 4.4;      // cylinder radius / height

  const body = new THREE.Mesh(new THREE.CylinderGeometry(TR, TR, TH, 24), tankMat);
  body.position.y = TH / 2 + 0.15;
  body.castShadow = true;
  body.receiveShadow = true;
  t.add(body);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(TR, 24, 10, 0, TAU, 0, Math.PI / 2),
    tankMat
  );
  dome.position.y = TH + 0.15;
  dome.castShadow = true;
  t.add(dome);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(TR + 0.18, TR + 0.28, 0.3, 24),
    new THREE.MeshStandardMaterial({ color: 0x4a3c33, roughness: 0.9 })
  );
  base.position.y = 0.15;
  base.castShadow = true;
  base.receiveShadow = true;
  t.add(base);

  // riveted steel bands around the body (texture carries the rivets)
  for (const y of [0.95, 2.35, 3.75]) {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(TR + 0.025, TR + 0.025, 0.2, 24, 1, true),
      bandMat
    );
    band.position.y = y;
    t.add(band);
  }

  // vertical rust streak planes on the tank body
  const streakTex = (() => {
    const tx = makeCanvasTex(64, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(132,62,28,0.85)');
      g.addColorStop(0.4, 'rgba(104,48,22,0.55)');
      g.addColorStop(1, 'rgba(70,32,14,0)');
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(w / 2, h * 0.45, w * 0.42, h * 0.45, 0, 0, TAU);
      c.fill();
      c.fillStyle = 'rgba(60,28,12,0.55)';
      c.fillRect(w * 0.44, 6, 3, h * 0.75);
    });
    return tx;
  })();
  const streakMat = new THREE.MeshBasicMaterial({
    map: streakTex, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: true,
  });
  for (let i = 0; i < 7; i++) {
    const a = -1.0 + i * 0.34;
    const streak = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34 + (i % 3) * 0.12, 1.4 + (i % 4) * 0.4),
      streakMat
    );
    streak.position.set(Math.sin(a) * (TR + 0.02), 1.75 + (i % 3) * 0.55, Math.cos(a) * (TR + 0.02));
    streak.rotation.y = a;
    t.add(streak);
  }

  // top hatch + railing arc
  const hatchY = TH + 0.15 + TR;
  const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.22, 14), flangeMat);
  hatch.position.set(0, hatchY - 0.02, 0);
  hatch.castShadow = true;
  t.add(hatch);
  const hatchLid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 14), bandMat);
  hatchLid.position.set(0, hatchY + 0.12, 0);
  t.add(hatchLid);
  const hatchHandle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 5, 10, Math.PI), railMat);
  hatchHandle.position.set(0, hatchY + 0.17, 0);
  t.add(hatchHandle);

  // railing arc around the top of the body (posts + curved rail)
  const railY = TH + 0.55;
  const railR = TR * 0.86;
  const rail = new THREE.Mesh(
    new THREE.TorusGeometry(railR, 0.035, 5, 26, Math.PI * 1.15),
    railMat
  );
  rail.rotation.x = Math.PI / 2;
  rail.rotation.z = -0.5;
  rail.position.y = railY;
  t.add(rail);
  for (let i = 0; i <= 4; i++) {
    const a = -0.5 + (i / 4) * Math.PI * 1.15;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.5, 6), railMat);
    const rr = railR;
    post.position.set(Math.cos(a) * rr, railY - 0.25, Math.sin(a) * rr);
    t.add(post);
  }

  // ladder on the +Z side
  for (const sx of [-0.28, 0.28]) {
    const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.9, 0.06), bandMat);
    sideRail.position.set(sx, 2.6, TR + 0.16);
    sideRail.castShadow = true;
    t.add(sideRail);
  }
  for (let i = 0; i < 10; i++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.05), bandMat);
    rung.position.set(0, 0.5 + i * 0.48, TR + 0.16);
    t.add(rung);
  }

  // gauge dial on the side (needle reads state.oil / state.tankCap)
  const gaugeAngle = 0.62;
  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(Math.sin(gaugeAngle) * (TR + 0.05), 2.58, Math.cos(gaugeAngle) * (TR + 0.05));
  gaugeGroup.rotation.y = gaugeAngle;
  const gaugeBack = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 18), flangeMat);
  gaugeBack.rotation.x = Math.PI / 2;
  gaugeGroup.add(gaugeBack);
  const gaugeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.62),
    new THREE.MeshBasicMaterial({ map: gaugeFaceTexture(), toneMapped: false })
  );
  gaugeFace.position.z = 0.045;
  gaugeGroup.add(gaugeFace);
  const needlePivot = new THREE.Group();
  needlePivot.position.z = 0.055;
  const needleMat = new THREE.MeshBasicMaterial({ color: 0xb52a1c, toneMapped: false });
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.26, 0.01), needleMat);
  needle.position.y = 0.11;
  needlePivot.add(needle);
  gaugeGroup.add(needlePivot);
  const gaugeRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 6, 20), flangeMat);
  gaugeRim.position.z = 0.035;
  gaugeGroup.add(gaugeRim);
  t.add(gaugeGroup);
  // update once per render (cheap, no per-frame allocations)
  gaugeFace.onBeforeRender = () => {
    const cap = Math.max(0.001, state.tankCap || 0.001);
    const k = clamp((state.oil || 0) / cap, 0, 1);
    needlePivot.rotation.z = (Math.PI * 2 / 3) - k * (Math.PI * 4 / 3);
  };

  // "OIL" label facing +Z with small backplate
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
  oilLabel.position.set(0.2, 3.1, TR + 0.05);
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

  // flange rings at pipe joints
  const flangeGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.09, 12);
  const flangeSmall = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12);
  for (const fx of [TR + 0.9, TR + 2.1, TR + 3.3, TR + 4.15]) {
    const fl = new THREE.Mesh(flangeGeo, flangeMat);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(fx, 1.55, 0.85);
    t.add(fl);
  }
  for (const fx of [TR + 0.8, TR + 2.9]) {
    const fl = new THREE.Mesh(flangeSmall, flangeMat);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(fx, 0.55, -0.7);
    t.add(fl);
  }
  const flangeV = new THREE.Mesh(flangeGeo, flangeMat);
  flangeV.position.set(TR + 0.6, 1.55, 0.85);
  t.add(flangeV);

  // spoked red valve wheel
  const valveMat = new THREE.MeshStandardMaterial({
    color: 0xb03a2a, metalness: 0.4, roughness: 0.5,
  });
  const valve = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 14), valveMat);
  valve.position.set(TR + 2.0, 1.95, 0.85);
  valve.rotation.x = Math.PI / 2;
  t.add(valve);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.035), valveMat);
    spoke.position.set(TR + 2.0, 1.95, 0.85);
    spoke.rotation.set(0, i * Math.PI / 4, Math.PI / 2);
    t.add(spoke);
  }
  const valveHub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 8), valveMat);
  valveHub.position.set(TR + 2.0, 1.95, 0.85);
  valveHub.rotation.x = Math.PI / 2;
  t.add(valveHub);

  for (const px of [TR + 1.2, TR + 3.4]) {
    const sup = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 0.5), railMat);
    sup.position.set(px, 0.65, 0.85);
    sup.castShadow = true;
    t.add(sup);
  }

  // drip stain + glossy puddle under the valve
  const puddleMat = new THREE.MeshStandardMaterial({
    color: 0x121a12, roughness: 0.12, metalness: 0.35,
    transparent: true, opacity: 0.88, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  puddleMat.userData.envIntensity = 1.2;
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.78, 20), puddleMat);
  puddle.rotation.x = -Math.PI / 2;
  puddle.position.set(TR + 2.0, 0.03, 0.85);
  puddle.scale.set(1.15, 1, 0.78);
  puddle.renderOrder = 1;
  t.add(puddle);
  const drip = new THREE.Mesh(
    new THREE.PlaneGeometry(0.1, 1.65),
    new THREE.MeshBasicMaterial({ color: 0x141a12, transparent: true, opacity: 0.72, depthWrite: false })
  );
  drip.position.set(TR + 0.03, 1.15, 0.85);
  drip.rotation.y = Math.PI / 2;
  t.add(drip);

  t.position.copy(CFG.tank.pos);
  scene.add(t);
  return { group: t };
}
