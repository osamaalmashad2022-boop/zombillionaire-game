// =====================================================================
// Procedural canvas textures (no external image assets).
//
// Every named texture set is built once and cached. Color maps are sRGB,
// bump / roughness maps are linear data maps (NoColorSpace). All tiling
// sets use RepeatWrapping with anisotropy 4-8.
// =====================================================================
import * as THREE from 'three';
import { mulberry32 } from './math.js';

const TAU = Math.PI * 2;
const _cache = new Map();

function cached(key, build) {
  let v = _cache.get(key);
  if (!v) {
    v = build();
    _cache.set(key, v);
  }
  return v;
}

function newCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, { srgb = true, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// Original helper kept for signs, labels and sky sprites (clamped, sRGB).
export function makeCanvasTex(w, h, draw) {
  const c = newCanvas(w, h);
  draw(c.getContext('2d'), w, h);
  return toTex(c, { srgb: true, repeat: false, aniso: 1 });
}

// ---------------------------------------------------------------------
// Tileable noise helpers (periodic lattice value noise -> seamless fBm)
// ---------------------------------------------------------------------
function makeTileNoise(size, period, seed) {
  const rng = mulberry32(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const out = new Float32Array(size * size);
  const fade = t => t * t * (3 - 2 * t);
  const scale = period / size;
  for (let y = 0; y < size; y++) {
    const gy = y * scale;
    const iy = Math.floor(gy);
    const y0 = ((iy % period) + period) % period;
    const y1 = (y0 + 1) % period;
    const fy = fade(gy - iy);
    for (let x = 0; x < size; x++) {
      const gx = x * scale;
      const ix = Math.floor(gx);
      const x0 = ((ix % period) + period) % period;
      const x1 = (x0 + 1) % period;
      const fx = fade(gx - ix);
      const a = grid[y0 * period + x0], b = grid[y0 * period + x1];
      const c = grid[y1 * period + x0], d = grid[y1 * period + x1];
      out[y * size + x] = (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
    }
  }
  return out;
}

function fbmField(size, basePeriod, octaves, seed, gain = 0.5) {
  const out = new Float32Array(size * size);
  let amp = 1, norm = 0, period = basePeriod;
  for (let o = 0; o < octaves; o++) {
    const n = makeTileNoise(size, Math.min(period, size), seed + o * 131);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    norm += amp;
    amp *= gain;
    period *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= norm;
  return out;
}

// Draws a shape at (x, y) plus its wrapped copies so it tiles cleanly.
function wrapDraw(ctx, w, h, x, y, fn) {
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const px = x + ox * w, py = y + oy * h;
      // skip copies that cannot touch the canvas
      if (px < -260 || px > w + 260 || py < -260 || py > h + 260) continue;
      ctx.save();
      ctx.translate(px, py);
      fn(ctx);
      ctx.restore();
    }
  }
}

function setGray(img, p, v) {
  const g = Math.max(0, Math.min(255, Math.round(v * 255)));
  img.data[p] = g;
  img.data[p + 1] = g;
  img.data[p + 2] = g;
  img.data[p + 3] = 255;
}

const cl01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;

// ---------------------------------------------------------------------
// 1. SAND — 512px: warm grain, darker speckles, faint wind ripples
// ---------------------------------------------------------------------
export function sandTexture() {
  return cached('sand', () => {
    const S = 512;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S), cRough = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d'), xRough = cRough.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S), imgR = xRough.createImageData(S, S);
    const low = fbmField(S, 4, 4, 1101);
    const mid = fbmField(S, 8, 3, 2203);
    const grain = mulberry32(3301);
    // pale warm sand: hue comes from the terrain vertex colours, this map
    // supplies grain, speckles and ripples without darkening the dunes much
    const lo = [184, 158, 126], hi = [240, 222, 196];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const l = low[i], m = mid[i];
        const g = grain();
        // periodic wind ripples (integer wave count -> seamless), warped by noise
        const warp = (low[((y + 37) % S) * S + ((x + 113) % S)] - 0.5) * 2.4;
        const ripple = 0.5 + 0.5 * Math.sin(TAU * (3 * x + 13 * y) / S + warp);

        const t = cl01(0.38 + (l - 0.5) * 0.95 + (m - 0.5) * 0.32 + (g - 0.5) * 0.2 + (ripple - 0.5) * 0.14);
        imgM.data[p] = lerp(lo[0], hi[0], t);
        imgM.data[p + 1] = lerp(lo[1], hi[1], t);
        imgM.data[p + 2] = lerp(lo[2], hi[2], t);
        imgM.data[p + 3] = 255;

        setGray(imgB, p, 0.5 + (ripple - 0.5) * 0.34 + (g - 0.5) * 0.3 + (m - 0.5) * 0.28);
        setGray(imgR, p, 0.87 + (g - 0.5) * 0.08 + (m - 0.5) * 0.12 + (ripple - 0.5) * 0.05);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    xRough.putImageData(imgR, 0, 0);

    // darker speckles + a few pale quartz grains (tile-wrapped)
    const srng = mulberry32(5511);
    for (let k = 0; k < 520; k++) {
      const x = srng() * S, y = srng() * S;
      const r = 0.6 + srng() * 1.8;
      const dark = srng() < 0.78;
      const col = dark
        ? `rgba(${88 + (srng() * 26) | 0},${52 + (srng() * 18) | 0},${30 + (srng() * 14) | 0},${0.35 + srng() * 0.4})`
        : `rgba(244,222,186,${0.3 + srng() * 0.3})`;
      wrapDraw(xMap, S, S, x, y, c => {
        c.fillStyle = col;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
      wrapDraw(xBump, S, S, x, y, c => {
        c.fillStyle = dark ? 'rgba(30,30,30,0.35)' : 'rgba(230,230,230,0.3)';
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
      roughnessMap: toTex(cRough, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// 2. RUSTED METAL — 512px: base panels, rust streaks, scratches, rivets
// ---------------------------------------------------------------------
export function rustedMetalTexture() {
  return cached('rustedMetal', () => {
    const S = 512;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S), cRough = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d'), xRough = cRough.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S), imgR = xRough.createImageData(S, S);
    const low = fbmField(S, 8, 4, 4407);
    const rng = mulberry32(4421);
    const panelTone = [0.9, 1.02, 0.97, 1.06];
    const steelLo = [92, 84, 78], steelHi = [146, 134, 122];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const panel = (x >= 256 ? 1 : 0) + (y >= 256 ? 2 : 0);
        // bevel shading near the panel edges
        const ex = Math.min(x % 256, 255 - (x % 256));
        const ey = Math.min(y % 256, 255 - (y % 256));
        const edge = Math.min(ex, ey);
        const bevel = edge < 5 ? 0.72 : edge < 10 ? 0.9 : edge < 14 ? 1.05 : 1.0;
        const t = cl01(0.42 + (low[i] - 0.5) * 0.7 + (rng() - 0.5) * 0.14) * panelTone[panel] * bevel;
        imgM.data[p] = lerp(steelLo[0], steelHi[0], cl01(t));
        imgM.data[p + 1] = lerp(steelLo[1], steelHi[1], cl01(t));
        imgM.data[p + 2] = lerp(steelLo[2], steelHi[2], cl01(t));
        imgM.data[p + 3] = 255;

        const h = edge < 4 ? 0.22 : edge < 9 ? 0.62 : 0.5 + (low[i] - 0.5) * 0.22 + (rng() - 0.5) * 0.1;
        setGray(imgB, p, h);
        setGray(imgR, p, 0.42 + (low[i] - 0.5) * 0.28 + (rng() - 0.5) * 0.08);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    xRough.putImageData(imgR, 0, 0);

    // seams (dark groove + highlight lip)
    for (const [horiz, pos] of [[false, 0], [false, 256], [true, 0], [true, 256]]) {
      const drawLine = (ctx, style, lw, off) => {
        ctx.strokeStyle = style;
        ctx.lineWidth = lw;
        ctx.beginPath();
        if (horiz) { ctx.moveTo(0, pos + off); ctx.lineTo(S, pos + off); }
        else { ctx.moveTo(pos + off, 0); ctx.lineTo(pos + off, S); }
        ctx.stroke();
      };
      drawLine(xMap, 'rgba(22,18,16,0.85)', 3, 0);
      drawLine(xMap, 'rgba(196,182,166,0.35)', 1.5, 3);
      drawLine(xBump, 'rgba(10,10,10,0.9)', 4, 0);
      drawLine(xBump, 'rgba(235,235,235,0.5)', 1.5, 4);
      drawLine(xRough, 'rgba(235,235,235,0.8)', 3, 0);
    }

    // rivet rows along every seam
    const rivets = [];
    for (let k = 0; k < 32; k++) {
      const t = 8 + k * 16;
      rivets.push({ x: 10, y: t }, { x: 266, y: t + 8 }, { x: t + 4, y: 10 }, { x: t + 12, y: 266 });
    }
    for (const rv of rivets) {
      wrapDraw(xMap, S, S, rv.x, rv.y, c => {
        const g = c.createRadialGradient(-0.8, -0.8, 0, 0, 0, 3.4);
        g.addColorStop(0, 'rgba(214,198,180,0.95)');
        g.addColorStop(0.6, 'rgba(112,98,88,0.95)');
        g.addColorStop(1, 'rgba(30,24,20,0.85)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, 3.4, 0, TAU);
        c.fill();
      });
      wrapDraw(xBump, S, S, rv.x, rv.y, c => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 4.2);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(0.55, 'rgba(190,190,190,0.8)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, 4.2, 0, TAU);
        c.fill();
      });
      wrapDraw(xRough, S, S, rv.x, rv.y, c => {
        c.fillStyle = 'rgba(90,90,90,0.5)';
        c.beginPath();
        c.arc(0, 0, 3, 0, TAU);
        c.fill();
      });
    }

    // rust streaks running down from seams / rivets
    const streakRng = mulberry32(4477);
    const streaks = [];
    for (let k = 0; k < 34; k++) {
      const fromRivet = k < 18;
      const base = fromRivet ? rivets[(streakRng() * rivets.length) | 0] : null;
      streaks.push({
        x: base ? base.x + (streakRng() - 0.5) * 6 : streakRng() * S,
        y: base ? base.y : streakRng() * S,
        len: 34 + streakRng() * 150,
        w: 5 + streakRng() * 16,
        a: 0.35 + streakRng() * 0.45,
      });
    }
    for (const s of streaks) {
      wrapDraw(xMap, S, S, s.x, s.y, c => {
        const g = c.createLinearGradient(0, 0, 0, s.len);
        g.addColorStop(0, `rgba(150,72,34,${s.a})`);
        g.addColorStop(0.4, `rgba(122,56,26,${s.a * 0.72})`);
        g.addColorStop(1, 'rgba(96,42,20,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(0, s.len * 0.5, s.w * 0.5, s.len * 0.5, 0, 0, TAU);
        c.fill();
        // darker runnel down the middle
        const g2 = c.createLinearGradient(0, 0, 0, s.len * 0.85);
        g2.addColorStop(0, `rgba(74,32,14,${s.a * 0.75})`);
        g2.addColorStop(1, 'rgba(74,32,14,0)');
        c.strokeStyle = g2;
        c.lineWidth = Math.max(1, s.w * 0.16);
        c.beginPath();
        c.moveTo(0, 2);
        c.lineTo((s.w * 0.12) * (s.len > 100 ? 1 : -0.5), s.len * 0.8);
        c.stroke();
      });
      wrapDraw(xRough, S, S, s.x, s.y, c => {
        const g = c.createLinearGradient(0, 0, 0, s.len);
        g.addColorStop(0, `rgba(250,250,250,${s.a})`);
        g.addColorStop(1, 'rgba(250,250,250,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(0, s.len * 0.5, s.w * 0.5, s.len * 0.5, 0, 0, TAU);
        c.fill();
      });
      wrapDraw(xBump, S, S, s.x, s.y, c => {
        const g = c.createLinearGradient(0, 0, 0, s.len);
        g.addColorStop(0, `rgba(80,80,80,${s.a * 0.7})`);
        g.addColorStop(1, 'rgba(80,80,80,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(0, s.len * 0.5, s.w * 0.5, s.len * 0.5, 0, 0, TAU);
        c.fill();
      });
    }

    // rust blotches
    const blotRng = mulberry32(4493);
    for (let k = 0; k < 9; k++) {
      const x = blotRng() * S, y = blotRng() * S, r = 14 + blotRng() * 34;
      wrapDraw(xMap, S, S, x, y, c => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, 'rgba(136,62,28,0.55)');
        g.addColorStop(0.55, 'rgba(110,48,22,0.3)');
        g.addColorStop(1, 'rgba(90,40,18,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
      wrapDraw(xRough, S, S, x, y, c => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, 'rgba(252,252,252,0.7)');
        g.addColorStop(1, 'rgba(252,252,252,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
    }

    // scratches (bright metal showing through)
    const scrRng = mulberry32(4519);
    for (let k = 0; k < 46; k++) {
      const x = scrRng() * S, y = scrRng() * S;
      const len = 10 + scrRng() * 52;
      const ang = (scrRng() - 0.5) * 1.1 + (scrRng() < 0.35 ? 1.2 : 0);
      const light = scrRng() < 0.65;
      wrapDraw(xMap, S, S, x, y, c => {
        c.strokeStyle = light ? 'rgba(214,200,184,0.4)' : 'rgba(30,24,20,0.4)';
        c.lineWidth = 0.8 + scrRng() * 0.8;
        c.beginPath();
        c.moveTo(-Math.cos(ang) * len * 0.5, -Math.sin(ang) * len * 0.5);
        c.lineTo(Math.cos(ang) * len * 0.5, Math.sin(ang) * len * 0.5);
        c.stroke();
      });
      wrapDraw(xBump, S, S, x, y, c => {
        c.strokeStyle = 'rgba(20,20,20,0.5)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(-Math.cos(ang) * len * 0.5, -Math.sin(ang) * len * 0.5);
        c.lineTo(Math.cos(ang) * len * 0.5, Math.sin(ang) * len * 0.5);
        c.stroke();
      });
      wrapDraw(xRough, S, S, x, y, c => {
        c.strokeStyle = 'rgba(60,60,60,0.5)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(-Math.cos(ang) * len * 0.5, -Math.sin(ang) * len * 0.5);
        c.lineTo(Math.cos(ang) * len * 0.5, Math.sin(ang) * len * 0.5);
        c.stroke();
      });
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
      roughnessMap: toTex(cRough, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// 3. CONCRETE — 256px: stains + cracks
// ---------------------------------------------------------------------
export function concreteTexture() {
  return cached('concrete', () => {
    const S = 256;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S), cRough = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d'), xRough = cRough.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S), imgR = xRough.createImageData(S, S);
    const low = fbmField(S, 4, 4, 6601);
    const mid = fbmField(S, 16, 3, 6619);
    const grain = mulberry32(6631);
    const lo = [116, 111, 104], hi = [170, 163, 152];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const g = grain();
        const t = cl01(0.46 + (low[i] - 0.5) * 0.85 + (mid[i] - 0.5) * 0.4 + (g - 0.5) * 0.16);
        imgM.data[p] = lerp(lo[0], hi[0], t);
        imgM.data[p + 1] = lerp(lo[1], hi[1], t);
        imgM.data[p + 2] = lerp(lo[2], hi[2], t);
        imgM.data[p + 3] = 255;
        setGray(imgB, p, 0.5 + (mid[i] - 0.5) * 0.35 + (g - 0.5) * 0.25);
        setGray(imgR, p, 0.88 + (low[i] - 0.5) * 0.14 + (g - 0.5) * 0.06);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    xRough.putImageData(imgR, 0, 0);

    // pores: tiny dark pin-holes
    const pRng = mulberry32(6653);
    for (let k = 0; k < 260; k++) {
      const x = pRng() * S, y = pRng() * S, r = 0.5 + pRng() * 1.1;
      wrapDraw(xMap, S, S, x, y, c => {
        c.fillStyle = `rgba(52,48,44,${0.25 + pRng() * 0.3})`;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
    }

    // stains (dark moisture + pale efflorescence)
    const sRng = mulberry32(6679);
    for (let k = 0; k < 10; k++) {
      const x = sRng() * S, y = sRng() * S, r = 16 + sRng() * 46;
      const dark = k < 7;
      const col = dark ? '46,40,34' : '216,210,198';
      const a = dark ? 0.28 : 0.2;
      wrapDraw(xMap, S, S, x, y, c => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, `rgba(${col},${a})`);
        g.addColorStop(0.6, `rgba(${col},${a * 0.45})`);
        g.addColorStop(1, `rgba(${col},0)`);
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
      });
    }

    // cracks: dark wandering polylines with small branches
    const cRng = mulberry32(6701);
    for (let k = 0; k < 5; k++) {
      const sx = cRng() * S, sy = cRng() * S;
      const pts = [[0, 0]];
      let a = cRng() * TAU, px = 0, py = 0;
      const segs = 8 + ((cRng() * 7) | 0);
      for (let j = 0; j < segs; j++) {
        a += (cRng() - 0.5) * 1.1;
        px += Math.cos(a) * (7 + cRng() * 12);
        py += Math.sin(a) * (7 + cRng() * 12);
        pts.push([px, py]);
      }
      wrapDraw(xMap, S, S, sx, sy, c => {
        c.strokeStyle = 'rgba(26,22,20,0.72)';
        c.lineWidth = 1.4;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(pts[0][0], pts[0][1]);
        for (let j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
        c.stroke();
      });
      wrapDraw(xBump, S, S, sx, sy, c => {
        c.strokeStyle = 'rgba(0,0,0,0.85)';
        c.lineWidth = 1.6;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(pts[0][0], pts[0][1]);
        for (let j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
        c.stroke();
      });
      wrapDraw(xRough, S, S, sx, sy, c => {
        c.strokeStyle = 'rgba(70,70,70,0.8)';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(pts[0][0], pts[0][1]);
        for (let j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
        c.stroke();
      });
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
      roughnessMap: toTex(cRough, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// 4. CLOTH — 256px: weave + dirt blotches
// ---------------------------------------------------------------------
export function clothTexture() {
  return cached('cloth', () => {
    const S = 256;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S), cRough = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d'), xRough = cRough.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S), imgR = xRough.createImageData(S, S);
    const blot = fbmField(S, 4, 4, 8801);
    const fine = fbmField(S, 16, 2, 8819);
    const grain = mulberry32(8821);
    const lo = [148, 126, 96], hi = [192, 170, 134];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        // plain weave: 2px threads crossing over/under (period 4px -> tiles)
        const wx = Math.sin(x * Math.PI * 0.5);
        const wy = Math.sin(y * Math.PI * 0.5);
        const over = ((x >> 1) + (y >> 1)) & 1;
        const weaveLo = over ? wx : wy;
        const weaveHi = over ? wy : wx;
        const weave = 0.5 + 0.28 * weaveHi + 0.12 * weaveLo;
        const g = grain();
        const dirt = cl01((blot[i] - 0.56) * 3.4);
        let t = cl01(0.42 + (weave - 0.5) * 0.5 + (fine[i] - 0.5) * 0.22 + (g - 0.5) * 0.12);
        // dirt blotches push towards brown
        imgM.data[p] = lerp(lerp(lo[0], hi[0], t), 92, dirt * 0.55);
        imgM.data[p + 1] = lerp(lerp(lo[1], hi[1], t), 70, dirt * 0.55);
        imgM.data[p + 2] = lerp(lerp(lo[2], hi[2], t), 44, dirt * 0.55);
        imgM.data[p + 3] = 255;
        setGray(imgB, p, 0.32 + weave * 0.5 + (fine[i] - 0.5) * 0.12);
        setGray(imgR, p, 0.9 + (weave - 0.5) * 0.08 + dirt * 0.08);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    xRough.putImageData(imgR, 0, 0);

    // loose threads / frayed fibres
    const fRng = mulberry32(8837);
    for (let k = 0; k < 60; k++) {
      const x = fRng() * S, y = fRng() * S;
      const len = 4 + fRng() * 12;
      const ang = fRng() * TAU;
      wrapDraw(xMap, S, S, x, y, c => {
        c.strokeStyle = fRng() < 0.5 ? 'rgba(214,196,164,0.3)' : 'rgba(84,68,48,0.3)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        c.stroke();
      });
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
      roughnessMap: toTex(cRough, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// 4b. SKIN — 128px: pale mottled map (multiplied by the zombie tint) with
//     bruised blotches, pores and a few dark veins. Kept near-white so
//     the per-zombie palette colour drives the hue.
// ---------------------------------------------------------------------
export function skinTexture() {
  return cached('skin', () => {
    const S = 128;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S);
    const blot = fbmField(S, 4, 3, 8841);
    const pore = fbmField(S, 16, 2, 8849);
    const grain = mulberry32(8861);

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const bruise = cl01((blot[i] - 0.58) * 3.0);
        const g = grain();
        let v = 0.9 + (pore[i] - 0.5) * 0.14 + (g - 0.5) * 0.05;
        v -= bruise * 0.2;
        // pale yellow-grey skin; darker bruise blotches
        const r = cl01(v + 0.05) * 255;
        const gg = cl01(v) * 255;
        const b = cl01(v - 0.08) * 255;
        imgM.data[p] = r;
        imgM.data[p + 1] = gg;
        imgM.data[p + 2] = b;
        imgM.data[p + 3] = 255;
        setGray(imgB, p, 0.45 + (pore[i] - 0.5) * 0.3 - bruise * 0.1);
      }
    }
    // dark veins: short wrapped strokes
    const vRng = mulberry32(8867);
    for (let k = 0; k < 14; k++) {
      const x = vRng() * S, y = vRng() * S;
      const len = 8 + vRng() * 18;
      const ang = vRng() * TAU;
      const bend = (vRng() - 0.5) * 10;
      wrapDraw(xMap, S, S, x, y, c => {
        c.strokeStyle = 'rgba(70,78,58,0.45)';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(Math.cos(ang) * len * 0.5 + bend, Math.sin(ang) * len * 0.5, Math.cos(ang) * len, Math.sin(ang) * len);
        c.stroke();
      });
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 4 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// 5. WOOD — 256px: vertical planks + grain
// ---------------------------------------------------------------------
export function woodTexture() {
  return cached('wood', () => {
    const S = 256;
    const PLANKS = 4;
    const PW = S / PLANKS;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S), cRough = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d'), xRough = cRough.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S), imgR = xRough.createImageData(S, S);
    const low = fbmField(S, 8, 3, 9901);
    const grain = mulberry32(9907);
    const tones = [1.0, 0.86, 1.08, 0.94];
    const lo = [98, 64, 38], hi = [178, 126, 78];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const plank = Math.min(PLANKS - 1, (x / PW) | 0);
        const lx = x - plank * PW;
        const gap = lx < 2 || lx > PW - 2;
        // wavy grain lines running along the plank (y)
        const warp = (low[(y * S + (((x + plank * 37) % S)))] - 0.5) * 7;
        const ring = Math.sin((lx + plank * 11) * 0.62 + warp + Math.sin(y * 0.035 + plank) * 2.0);
        const fineRing = Math.sin((lx + plank * 5) * 1.9 + warp * 1.7 + y * 0.02);
        const g = grain();
        const t = cl01((0.5 + ring * 0.2 + fineRing * 0.08 + (low[i] - 0.5) * 0.3 + (g - 0.5) * 0.1) * tones[plank]);
        let r = lerp(lo[0], hi[0], t), gg = lerp(lo[1], hi[1], t), b = lerp(lo[2], hi[2], t);
        if (gap) { r *= 0.3; gg *= 0.3; b *= 0.3; }
        else if (lx < 4) { r *= 1.1; gg *= 1.1; b *= 1.08; }
        imgM.data[p] = r; imgM.data[p + 1] = gg; imgM.data[p + 2] = b; imgM.data[p + 3] = 255;

        let h = 0.5 + ring * 0.16 + fineRing * 0.08 + (g - 0.5) * 0.08;
        if (gap) h = 0.08;
        else if (lx < 4) h += 0.12;
        setGray(imgB, p, h);
        setGray(imgR, p, gap ? 0.98 : 0.78 + (0.5 - ring * 0.5) * 0.14 + (g - 0.5) * 0.06);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);
    xRough.putImageData(imgR, 0, 0);

    // knots
    const kRng = mulberry32(9923);
    for (let k = 0; k < 4; k++) {
      const plank = (kRng() * PLANKS) | 0;
      const x = plank * PW + PW * (0.3 + kRng() * 0.4);
      const y = kRng() * S;
      const rx = 4 + kRng() * 5, ry = 7 + kRng() * 9;
      wrapDraw(xMap, S, S, x, y, c => {
        for (let ring = 3; ring >= 1; ring--) {
          c.strokeStyle = `rgba(58,34,18,${0.35 + ring * 0.12})`;
          c.lineWidth = 1.4;
          c.beginPath();
          c.ellipse(0, 0, rx * ring * 0.62, ry * ring * 0.62, 0, 0, TAU);
          c.stroke();
        }
        const g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
        g.addColorStop(0, 'rgba(46,28,14,0.85)');
        g.addColorStop(1, 'rgba(70,42,22,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(0, 0, rx, ry, 0, 0, TAU);
        c.fill();
      });
      wrapDraw(xBump, S, S, x, y, c => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, rx * 2);
        g.addColorStop(0, 'rgba(20,20,20,0.8)');
        g.addColorStop(1, 'rgba(20,20,20,0)');
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(0, 0, rx * 2, ry * 2, 0, 0, TAU);
        c.fill();
      });
    }

    // nail heads
    for (let p = 0; p < PLANKS; p++) {
      for (const yy of [20, 148, 228]) {
        for (const xx of [p * PW + 11, p * PW + PW - 11]) {
          wrapDraw(xMap, S, S, xx, yy, c => {
            c.fillStyle = 'rgba(38,32,28,0.9)';
            c.beginPath();
            c.arc(0, 0, 2.2, 0, TAU);
            c.fill();
            c.fillStyle = 'rgba(160,146,130,0.6)';
            c.beginPath();
            c.arc(-0.6, -0.6, 0.9, 0, TAU);
            c.fill();
          });
        }
      }
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
      roughnessMap: toTex(cRough, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// CACTUS — 256px: vertical rib stripes + spine speckles (wraps around U)
// ---------------------------------------------------------------------
export function cactusTexture() {
  return cached('cactus', () => {
    const S = 256;
    const RIBS = 8;
    const cMap = newCanvas(S, S), cBump = newCanvas(S, S);
    const xMap = cMap.getContext('2d'), xBump = cBump.getContext('2d');
    const imgM = xMap.createImageData(S, S), imgB = xBump.createImageData(S, S);
    const low = fbmField(S, 4, 3, 12101);
    const grain = mulberry32(12107);
    const valley = [38, 78, 46], ridge = [96, 142, 84];

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x, p = i * 4;
        const rib = 0.5 + 0.5 * Math.cos((x / S) * TAU * RIBS);
        const ribT = Math.pow(rib, 0.75);
        const tone = 0.86 + (low[i] - 0.5) * 0.4 + (grain() - 0.5) * 0.08;
        imgM.data[p] = lerp(valley[0], ridge[0], ribT) * tone;
        imgM.data[p + 1] = lerp(valley[1], ridge[1], ribT) * tone;
        imgM.data[p + 2] = lerp(valley[2], ridge[2], ribT) * tone;
        imgM.data[p + 3] = 255;
        setGray(imgB, p, 0.18 + ribT * 0.74 + (low[i] - 0.5) * 0.1);
      }
    }
    xMap.putImageData(imgM, 0, 0);
    xBump.putImageData(imgB, 0, 0);

    // pale areole / spine dots along the rib ridges
    const sRng = mulberry32(12143);
    for (let r = 0; r < RIBS; r++) {
      const rx = (r / RIBS) * S;
      for (let k = 0; k < 16; k++) {
        const y = (k + 0.2 + (r % 2) * 0.5) * (S / 16) + (sRng() - 0.5) * 3;
        const x = rx + (sRng() - 0.5) * 2.4;
        wrapDraw(xMap, S, S, x, y, c => {
          c.fillStyle = `rgba(226,214,158,${0.45 + sRng() * 0.3})`;
          c.beginPath();
          c.arc(0, 0, 1.15, 0, TAU);
          c.fill();
        });
        wrapDraw(xBump, S, S, x, y, c => {
          c.fillStyle = 'rgba(255,255,255,0.6)';
          c.beginPath();
          c.arc(0, 0, 1.4, 0, TAU);
          c.fill();
        });
      }
    }

    return {
      map: toTex(cMap, { srgb: true, repeat: true, aniso: 8 }),
      bumpMap: toTex(cBump, { srgb: false, repeat: true, aniso: 4 }),
    };
  });
}

// ---------------------------------------------------------------------
// Sprites / utility textures
// ---------------------------------------------------------------------

// Soft round mote for dust points (kills the square points).
export function softDiscTexture() {
  return cached('softDisc', () => {
    return makeCanvasTex(64, 64, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,0.8)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.28)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    });
  });
}

// Soft contact-shadow disc (white with radial alpha) for AO blobs.
export function aoDiscTexture() {
  return cached('aoDisc', () => {
    return makeCanvasTex(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.34, 'rgba(255,255,255,0.78)');
      g.addColorStop(0.68, 'rgba(255,255,255,0.3)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    });
  });
}

// Dry grass tuft: fan of canvas-drawn blades on a transparent background.
export function grassTuftTexture() {
  return cached('grassTuft', () => {
    return makeCanvasTex(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const rng = mulberry32(13101);
      const cols = ['#b89a5e', '#c9ad70', '#9e8450', '#d2b97e', '#8a7344'];
      c.lineCap = 'round';
      for (let i = 0; i < 17; i++) {
        const bx = w * 0.5 + (rng() - 0.5) * 46;
        const spread = (rng() - 0.5) * 104;
        const tipX = bx + spread;
        const tipY = 10 + rng() * 48;
        const cx = bx + spread * (0.25 + rng() * 0.3);
        const cy = 56 + rng() * 18;
        c.strokeStyle = cols[(rng() * cols.length) | 0];
        c.lineWidth = 2.2 + rng() * 1.8;
        c.beginPath();
        c.moveTo(bx, h - 2);
        c.quadraticCurveTo(cx, cy, tipX, tipY);
        c.stroke();
        // thin tip
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(cx + (tipX - cx) * 0.35, cy + (tipY - cy) * 0.35);
        c.lineTo(tipX, tipY);
        c.stroke();
        // seed head on some blades
        if (rng() < 0.3) {
          c.fillStyle = '#dcc48a';
          c.beginPath();
          c.ellipse(tipX, tipY, 2.2, 4.2, Math.atan2(tipY - cy, tipX - cx) + Math.PI / 2, 0, TAU);
          c.fill();
        }
      }
    });
  });
}
