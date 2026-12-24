// =====================================================================
// Oil market (Part 4): mean-reverting random price walk between floor
// and peak (state.price), rolling price history, automatic selling of
// tank oil into money, and the ChevExxon.co market panel (text + live
// canvas chart at ~10 Hz). DOM writes are cached on the elements.
// =====================================================================
import { state } from '../state.js';
import { audio } from '../audio/audio.js';
import { clamp } from '../utils/math.js';
import { MARKET } from './defs.js';

const history = new Array(MARKET.history).fill(MARKET.start);
let histCount = 2;
let sampleT = 0;
let redrawT = 0;
let saleT = 0;
let els = null;
let canvas = null;
let cctx = null;
let chartGrad = null;
let dpr = 1;
let cssW = 230;
let cssH = 74;

function setText(el, txt) {
  if (el && el._v !== txt) {
    el._v = txt;
    el.textContent = txt;
  }
}

function resizeChart() {
  if (!canvas || !cctx) return;
  const w = canvas.clientWidth || 230;
  const h = canvas.clientHeight || 74;
  dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
  cssW = w;
  cssH = h;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  chartGrad = null;
}

export function initMarket() {
  els = {};
  const ids = ['mktPrice', 'mktRange', 'mktTankTxt', 'mktTankFill', 'mktRate', 'mktMoney', 'mktEarned', 'mktStatus'];
  for (let i = 0; i < ids.length; i++) {
    els[ids[i]] = document.getElementById(ids[i]);
  }
  canvas = document.getElementById('priceChart');
  cctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (cctx) {
    resizeChart();
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('resize', resizeChart);
    }
  }
  resetMarket();
}

export function resetMarket() {
  state.price = MARKET.start;
  history.fill(MARKET.start);
  histCount = 2;
  sampleT = 0;
  redrawT = 0;
  saleT = 0;
  updateMarketUI();
  drawChart();
}

// Mean-reverting random walk clamped to [floor, peak] + history sampling.
function updatePrice(dt) {
  const mid = (MARKET.floor + MARKET.peak) * 0.5;
  const drift = (mid - state.price) * MARKET.revert;
  const noise = (Math.random() - 0.5) * MARKET.vol;
  state.price = clamp(state.price + (drift + noise) * dt, MARKET.floor, MARKET.peak);

  sampleT += dt;
  if (sampleT >= MARKET.sampleEvery) {
    sampleT %= MARKET.sampleEvery;
    if (histCount < MARKET.history) {
      history[histCount++] = state.price;
    } else {
      history.copyWithin(0, 1);
      history[MARKET.history - 1] = state.price;
    }
  }
}

// Automatic sale: drains the tank at state.sellRate gal/s at the live price.
function updateSell(dt) {
  let soldAny = false;
  if (state.oil > 0.0001 && state.sellRate > 0) {
    const sold = Math.min(state.oil, state.sellRate * dt);
    if (sold > 0) {
      state.oil -= sold;
      if (state.oil < 1e-6) state.oil = 0;
      const gain = sold * state.price;
      state.money += gain;
      state.totalEarned += gain;
      soldAny = true;
    }
  }
  state.oilStored = state.oil;

  if (saleT > 0) saleT -= dt;
  if (soldAny && saleT <= 0) {
    audio.play('sale');
    saleT = MARKET.saleTickEvery;
  }
}

function updateMarketUI() {
  if (!els) return;
  const priceTxt = '$' + state.price.toFixed(2) + ' / جالون';
  setText(els.mktPrice, priceTxt);
  setText(
    els.mktRange,
    'الأدنى $' + MARKET.floor.toFixed(2) + ' · الأعلى $' + MARKET.peak.toFixed(2)
  );
  setText(
    els.mktTankTxt,
    Math.floor(state.oil) + ' / ' + Math.floor(state.tankCap) + ' جالون'
  );
  const pct = Math.round(clamp(state.oil / Math.max(1, state.tankCap), 0, 1) * 100);
  const fill = els.mktTankFill;
  if (fill && fill._v !== pct) {
    fill._v = pct;
    fill.style.width = pct + '%';
  }
  setText(els.mktRate, state.sellRate.toFixed(1) + ' جالون/ث');
  setText(els.mktMoney, '$' + Math.floor(state.money).toLocaleString('en-US'));
  setText(els.mktEarned, '$' + Math.floor(state.totalEarned).toLocaleString('en-US'));
  // Auto-selling drains the tank a little every frame, so allow one
  // redraw interval of slack: the status shows while the tank is at capacity.
  const slack = Math.max(0.05, state.sellRate * MARKET.redrawEvery * 1.5);
  const full = state.tankCap > 0 && state.oil >= state.tankCap - slack;
  setText(els.mktStatus, full ? 'الخزان ممتلئ' : '');
}

function drawChart() {
  if (!cctx || !canvas) return;
  const w = cssW, h = cssH;
  cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cctx.clearRect(0, 0, w, h);

  const padX = 6, padTop = 8, padBot = 6;
  const min = MARKET.floor - 0.15, max = MARKET.peak + 0.15;
  const plotH = h - padTop - padBot;
  const yOf = v => padTop + (1 - (v - min) / (max - min)) * plotH;
  const span = MARKET.history - 1;
  const offset = MARKET.history - histCount;
  const xOf = i => padX + ((offset + i) / span) * (w - padX * 2);

  // faint horizontal grid
  cctx.lineWidth = 1;
  cctx.strokeStyle = 'rgba(255, 190, 120, 0.14)';
  for (let i = 0; i <= 3; i++) {
    const y = padTop + (i / 3) * plotH;
    cctx.beginPath();
    cctx.moveTo(padX, y);
    cctx.lineTo(w - padX, y);
    cctx.stroke();
  }

  // floor / peak guide lines
  cctx.strokeStyle = 'rgba(125, 255, 154, 0.35)';
  cctx.beginPath();
  cctx.moveTo(padX, yOf(MARKET.floor));
  cctx.lineTo(w - padX, yOf(MARKET.floor));
  cctx.stroke();
  cctx.strokeStyle = 'rgba(255, 110, 90, 0.38)';
  cctx.beginPath();
  cctx.moveTo(padX, yOf(MARKET.peak));
  cctx.lineTo(w - padX, yOf(MARKET.peak));
  cctx.stroke();

  // price line + gradient fill
  if (histCount >= 2) {
    if (!chartGrad) {
      chartGrad = cctx.createLinearGradient(0, padTop, 0, h);
      chartGrad.addColorStop(0, 'rgba(125, 255, 154, 0.30)');
      chartGrad.addColorStop(1, 'rgba(125, 255, 154, 0)');
    }
    cctx.beginPath();
    for (let i = 0; i < histCount; i++) {
      const px = xOf(i);
      const py = yOf(history[i]);
      if (i === 0) cctx.moveTo(px, py);
      else cctx.lineTo(px, py);
    }
    cctx.lineTo(xOf(histCount - 1), h - padBot);
    cctx.lineTo(xOf(0), h - padBot);
    cctx.closePath();
    cctx.fillStyle = chartGrad;
    cctx.fill();

    cctx.beginPath();
    for (let i = 0; i < histCount; i++) {
      const px = xOf(i);
      const py = yOf(history[i]);
      if (i === 0) cctx.moveTo(px, py);
      else cctx.lineTo(px, py);
    }
    cctx.strokeStyle = '#9dffb0';
    cctx.lineWidth = 1.6;
    cctx.stroke();

    // current price dot
    const lx = xOf(histCount - 1);
    const ly = yOf(history[histCount - 1]);
    cctx.beginPath();
    cctx.arc(lx, ly, 2.6, 0, Math.PI * 2);
    cctx.fillStyle = '#eaffef';
    cctx.fill();
  }
}

export function updateMarket(dt) {
  updatePrice(dt);
  updateSell(dt);
  redrawT -= dt;
  if (redrawT <= 0) {
    redrawT = MARKET.redrawEvery;
    updateMarketUI();
    drawChart();
  }
}
