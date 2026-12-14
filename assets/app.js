// NetSpeed: speed test page. Animated line field, three states (idle, run, done),
// real measurement with @cloudflare/speedtest, results and history.

(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;
const RMQ = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = RMQ.matches;

/* ---------- helpers ---------- */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const mean = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);

/* ---------- palettes (per theme, per phase) ---------- */
const PAL = {
  dark: {
    idle: [[124,140,255],[94,214,255]],
    ping: [[178,134,255],[255,128,204]],
    down: [[56,226,196],[72,146,255]],
    up:   [[255,186,96],[255,98,132]],
    done: [[56,226,196],[72,146,255]]
  },
  light: {
    idle: [[60,72,214],[0,128,190]],
    ping: [[112,52,214],[206,34,130]],
    down: [[0,138,118],[28,86,224]],
    up:   [[196,104,0],[214,36,78]],
    done: [[0,138,118],[28,86,224]]
  }
};
const theme = () => root.dataset.theme === 'light' ? 'light' : 'dark';

/* ---------- field (canvas) ---------- */
const cv = $('#field');
const ctx = cv.getContext('2d');
const F = {
  W: 0, H: 0, dpr: 1, L: 40, step: 18, t: 0,
  E: .28, Et: .28, spd: .35, spdT: .35, cy: .62, cyT: .62,
  dir: 1, dirT: 1, pop: .3, popT: .3, flow: 0, hover: 0,
  c1: PAL.dark.idle[0].slice(), c2: PAL.dark.idle[1].slice(), c1T: null, c2T: null,
  ripples: [], parts: [], rip: new Float32Array(0), mode: 'idle', dirty: true
};
F.c1T = F.c1.slice(); F.c2T = F.c2.slice();

function initParts() {
  const n = F.W < 700 ? 34 : 72;
  F.parts = Array.from({ length: n }, () => ({ li: Math.floor(Math.random() * F.L), x: Math.random() * F.W, v: rand(.55, 1.5), a: rand(.35, 1) }));
}
let lastW = 0, lastH = 0;
function resize(force) {
  const W = window.innerWidth, H = Math.max(window.innerHeight, cv.clientHeight || 0);
  if (!force && W === lastW && Math.abs(H - lastH) < 120) return;
  lastW = W; lastH = H;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  F.W = W; F.H = H; F.dpr = dpr;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  F.L = W < 700 ? 26 : 44;
  F.step = W < 700 ? 14 : 18;
  F.rip = new Float32Array(Math.ceil((W + 40) / F.step) + 2);
  initParts();
  setField(F.mode, F.flow, true);
  F.dirty = true;
}

function yAt(u, x, t, rip) {
  const k = x / F.W, E = F.E, H = F.H;
  const spread = H * (.12 + .15 * E);
  const A = H * (.042 + .085 * E);
  const tw = Math.cos(k * 5.0 + t * .31 + .8);
  const w = Math.sin(k * 6.9 + t * .53) * .6
          + Math.sin(k * 13.5 - t * .82 + u * 1.7) * .28 * (.5 + E)
          + Math.sin(k * 29 + t * 1.9 + u * 5.0) * .07 * E;
  return F.cy * H + u * spread * tw + w * A + rip * (1 - Math.abs(u) * 1.3);
}

function computeRipples(now) {
  const n = F.rip.length;
  if (!F.ripples.length) { F.rip.fill(0); return; }
  const cx = F.W / 2, sig2 = 2 * 70 * 70;
  for (let j = 0; j < n; j++) {
    const x = -20 + j * F.step; let s = 0;
    for (const r of F.ripples) {
      const age = (now - r.t0) / 1000 * r.k;
      const rad = age * F.W * .5;
      const amp = F.H * .05 * Math.exp(-age * 1.5);
      const d = Math.abs(x - cx) - rad;
      s -= amp * Math.exp(-(d * d) / sig2);
    }
    F.rip[j] = s;
  }
}

function draw(now) {
  const { W, H } = F;
  ctx.clearRect(0, 0, W, H);
  const dark = theme() === 'dark';
  ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
  computeRipples(now);
  const n = F.L, cols = F.rip.length;
  const base = dark ? .30 : .36;
  for (let i = 0; i < n; i++) {
    const m = i / (n - 1), u = m - .5, c = Math.abs(u) * 2;
    const r = F.c1[0] + (F.c2[0] - F.c1[0]) * m;
    const g = F.c1[1] + (F.c2[1] - F.c1[1]) * m;
    const b = F.c1[2] + (F.c2[2] - F.c1[2]) * m;
    const a = base * (.16 + .84 * Math.pow(1 - c, 1.6));
    ctx.strokeStyle = 'rgba(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ',' + a.toFixed(3) + ')';
    ctx.lineWidth = i % 6 === 3 ? 1.3 : .8;
    ctx.beginPath();
    for (let j = 0; j < cols; j++) {
      const x = -20 + j * F.step;
      const y = yAt(u, x, F.t, F.rip[j]);
      if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  // packets
  if (F.pop > .02 && !reduced) {
    const hr = dark ? Math.min(255, F.c2[0] * .5 + 128) : F.c2[0] * .8;
    const hg = dark ? Math.min(255, F.c2[1] * .5 + 128) : F.c2[1] * .8;
    const hb = dark ? Math.min(255, F.c2[2] * .5 + 128) : F.c2[2] * .8;
    const col = 'rgba(' + (hr | 0) + ',' + (hg | 0) + ',' + (hb | 0) + ',';
    const len = 10 + F.flow * 70;
    ctx.lineCap = 'round';
    for (const p of F.parts) {
      const u = p.li / (n - 1) - .5;
      const j = clamp(Math.round((p.x + 20) / F.step), 0, cols - 1);
      const y = yAt(u, p.x, F.t, F.rip[j]);
      const x2 = p.x - F.dir * len * p.v;
      const y2 = yAt(u, x2, F.t, F.rip[j]);
      const al = F.pop * p.a * (1 - Math.abs(u) * 1.4);
      if (al <= .01) continue;
      ctx.strokeStyle = col + (al * .5).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(p.x, y); ctx.stroke();
      ctx.fillStyle = col + Math.min(1, al * 1.1).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(p.x, y, 1.4, 0, 6.2832); ctx.fill();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}

let lastAccent = '';
function setCssAccent() {
  // quantised so the document only restyles when the colour visibly changes
  const q = v => (Math.round(v / 3) * 3) | 0;
  const a = q(F.c1[0]) + ' ' + q(F.c1[1]) + ' ' + q(F.c1[2]);
  const b = q(F.c2[0]) + ' ' + q(F.c2[1]) + ' ' + q(F.c2[2]);
  if (a + '|' + b === lastAccent) return;
  lastAccent = a + '|' + b;
  root.style.setProperty('--c1', a);
  root.style.setProperty('--c2', b);
}

function setField(mode, flow, snap) {
  const changed = mode !== F.mode;
  F.mode = mode; F.flow = clamp(flow || 0, 0, 1.25);
  const mob = F.W < 700;
  const p = PAL[theme()][mode] || PAL[theme()].idle;
  F.c1T = p[0].slice(); F.c2T = p[1].slice();
  switch (mode) {
    case 'ping': F.Et = .42; F.spdT = .7; F.cyT = mob ? .74 : .7; F.popT = .15; F.dirT = 1; break;
    case 'down': F.Et = .32 + .62 * F.flow; F.spdT = .5 + 2.1 * F.flow; F.cyT = mob ? .74 : .7; F.popT = .35 + .65 * Math.min(1, F.flow); F.dirT = 1; break;
    case 'up':   F.Et = .32 + .62 * F.flow; F.spdT = .5 + 2.1 * F.flow; F.cyT = mob ? .74 : .7; F.popT = .35 + .65 * Math.min(1, F.flow); F.dirT = -1; break;
    case 'done': F.Et = .12; F.spdT = .13; F.cyT = mob ? .9 : .84; F.popT = .12; F.dirT = 1; break;
    default:     F.Et = .28; F.spdT = .34; F.cyT = mob ? .8 : .66; F.popT = .3; F.dirT = 1;
  }
  if (snap || reduced) {
    F.E = F.Et; F.spd = F.spdT; F.cy = F.cyT; F.dir = F.dirT; F.pop = F.popT;
    F.c1 = F.c1T.slice(); F.c2 = F.c2T.slice();
    setCssAccent();
  }
  // reduced motion: redraw only on real changes, never per live sample
  if (!reduced || changed || snap) F.dirty = true;
}

function stepField(dt, now) {
  if (reduced) return;
  const k = x => Math.min(1, dt * x);
  F.E += (F.Et + F.hover * .14 - F.E) * k(1.6);
  F.spd += (F.spdT + F.hover * .25 - F.spd) * k(1.3);
  F.t += dt * F.spd;
  F.cy += (F.cyT - F.cy) * k(1.1);
  F.dir += (F.dirT - F.dir) * k(2.2);
  F.pop += (F.popT - F.pop) * k(1.5);
  for (let i = 0; i < 3; i++) {
    F.c1[i] += (F.c1T[i] - F.c1[i]) * k(1.8);
    F.c2[i] += (F.c2T[i] - F.c2[i]) * k(1.8);
  }
  setCssAccent();
  const pxs = 26 + F.flow * 560;
  for (const p of F.parts) {
    p.x += F.dir * pxs * p.v * dt;
    if (p.x > F.W + 40) { p.x = -40; p.li = Math.floor(Math.random() * F.L); }
    else if (p.x < -40) { p.x = F.W + 40; p.li = Math.floor(Math.random() * F.L); }
  }
  F.ripples = F.ripples.filter(r => (now - r.t0) / 1000 * r.k < 3);
}

/* ---------- main loop ---------- */
let rafId = 0, lastT = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
  stepField(dt, now);
  if (!reduced || F.dirty) { draw(now); F.dirty = false; }
  tickUI(dt, now);
  rafId = requestAnimationFrame(frame);
}
function startLoop() { if (!rafId) { lastT = performance.now(); rafId = requestAnimationFrame(frame); } }
function stopLoop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
document.addEventListener('visibilitychange', () => { document.hidden ? stopLoop() : startLoop(); });
const onRM = e => { reduced = e.matches; setField(F.mode, F.flow, true); };
if (RMQ.addEventListener) RMQ.addEventListener('change', onRM); else if (RMQ.addListener) RMQ.addListener(onRM);

/* ---------- elements ---------- */
const hero = $('#hero'), stIdle = $('#stIdle'), stRun = $('#stRun'), stDone = $('#stDone');
const after = $('#after'), topbar = $('#topbar'), sr = $('#sr');
const liveNum = $('#liveNum'), liveUnit = $('#liveUnit'), liveLabel = $('#liveLabel');
const sparkLine = $('#sparkLine'), sparkArea = $('#sparkArea');

function setHeroState(s) {
  hero.dataset.state = s;
  stIdle.inert = s !== 'idle';
  stRun.inert = s !== 'run';
  stDone.inert = s !== 'done';
}


/* ---------- language, formatting ---------- */
const { t } = window.NS_I18N;
let LOC = { az: 'az-AZ', ru: 'ru-RU', en: 'en-GB' }[window.NS_I18N.lang] || 'az-AZ';
let AZ = window.NS_I18N.lang === 'az';
// Browsers ship patchy Azerbaijani locale data (dates like "M12 11", dot decimals), so az is formatted by hand.
const fmt1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return AZ || LOC === 'ru-RU' ? s.replace('.', ',') : s; };
const AZ_MON = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'];
const dayMon = d => AZ ? d.getDate() + ' ' + AZ_MON[d.getMonth()] : d.toLocaleDateString(LOC, { day: 'numeric', month: 'short' });
const hhmm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
const fmt0 = v => String(Math.round(v));
const cap = s => s.charAt(0).toLocaleUpperCase(LOC) + s.slice(1);
const track = (name, params = {}) => { if (typeof window.gtag === 'function') window.gtag('event', name, params); };

/* ---------- measurement: self-hosted @cloudflare/speedtest 1.17.0, preloaded when idle ---------- */
const HISTORY_KEY = 'netspeed-history-v1', THEME_KEY = 'netspeed-theme-v1';
const SPEEDTEST_URL = new URL('/assets/vendor/speedtest-1.17.0.js', location.origin).href;
let libPromise = null;
const loadLib = () => (libPromise ||= import(SPEEDTEST_URL).catch(e => { libPromise = null; throw e; }));
const idleCb = fn => (window.requestIdleCallback || setTimeout)(fn);
if (document.readyState === 'complete') idleCb(() => loadLib().catch(() => {}));
else window.addEventListener('load', () => idleCb(() => loadLib().catch(() => {})), { once: true });
const num = fn => { try { const v = fn(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch (_) { return null; } };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Rough phase lengths, only for the progress bars; a bar fills completely when its phase really ends.
const PH = {
  ping: { dur: 1500, label: 'm_latency', unit: 'ms' },
  down: { dur: 5000, label: 'm_download', unit: 'Mbps' },
  up:   { dur: 5500, label: 'm_upload', unit: 'Mbps' }
};
const ORDER = ['ping', 'down', 'up'];
const R = { ping: 0, jitter: 0, down: 0, up: 0, at: null, diff: 0 };
let runId = 0, phase = 'idle', phaseT0 = 0, samples = [], live = 0, disp = 0, engine = null;
const flowOf = v => clamp(Math.log10(1 + v) / 3, 0, 1.2); // 1000 Mbps ≈ full flow

// Dial arc: every printed number gets an equal slice (0–1000 Mbps, or 0–150 ms for ping).
const TK = [0, 5, 10, 25, 50, 100, 250, 500, 1000], TKP = [0, 20, 40, 60, 80, 100, 120, 150];
const frac = (v, tk) => { if (!(v > 0)) return 0; if (v >= tk[tk.length - 1]) return 1; let i = 1; while (v > tk[i]) i++; return (i - 1 + (v - tk[i - 1]) / (tk[i] - tk[i - 1])) / (tk.length - 1); };
let tickSet = '';
function drawTicks(tk) {
  const key = tk.join(); if (key === tickSet) return; tickSet = key;
  $('#arcTicks').innerHTML = tk.map(v => { const a = (-135 + 270 * frac(v, tk)) * Math.PI / 180;
    return '<text x="' + (100 + 76 * Math.sin(a)).toFixed(1) + '" y="' + (100 - 76 * Math.cos(a)).toFixed(1) + '">' + v + '</text>'; }).join('');
}
function setArc(v) {
  const tk = phase === 'ping' ? TKP : TK;
  drawTicks(tk);
  $('#arcFill').style.strokeDashoffset = (1 - frac(v, tk)).toFixed(4);
}

function setPhase(p) {
  phase = p; phaseT0 = performance.now(); samples = []; live = 0; disp = 0;
  document.querySelectorAll('.ph').forEach(li => {
    const i = ORDER.indexOf(li.dataset.p), cur = ORDER.indexOf(p);
    li.classList.toggle('is-active', i === cur);
    li.classList.toggle('is-done', i < cur);
    if (i >= cur) { $('#pf-' + li.dataset.p).style.transform = 'scaleX(0)'; $('#pv-' + li.dataset.p).textContent = ''; }
    if (i < cur) $('#pf-' + li.dataset.p).style.transform = 'scaleX(1)';
  });
  liveLabel.textContent = t(PH[p].label);
  liveUnit.textContent = PH[p].unit;
  liveNum.textContent = p === 'ping' ? '0' : fmt1(0);
  setArc(0);
  setField(p, 0);
  updateSpark();
  sr.textContent = t(PH[p].label);
}

function pushSample(v) {
  live = v; samples.push(v);
  if (samples.length > 60) samples.shift();
  if (phase === 'down' || phase === 'up') setField(phase, flowOf(v));
  if (reduced) { liveNum.textContent = phase === 'ping' ? fmt0(v) : fmt1(v); setArc(v); }
  updateSpark();
}

function updateSpark() {
  const N = phase === 'ping' ? 12 : 30;
  if (samples.length < 2) { sparkLine.setAttribute('d', ''); sparkArea.setAttribute('d', ''); return; }
  const mx = Math.max(...samples) * 1.15 || 1, n = Math.max(N, samples.length);
  let d = '';
  samples.forEach((v, i) => {
    const x = (i / (n - 1)) * 340, y = 44 - (v / mx) * 40;
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  });
  const lastX = ((samples.length - 1) / (n - 1)) * 340;
  sparkLine.setAttribute('d', d);
  sparkArea.setAttribute('d', d + 'L' + lastX.toFixed(1) + ' 46L0 46Z');
}

function tickUI(dt, now) {
  if (ORDER.includes(phase)) {
    if (!reduced) {
      disp += (live - disp) * Math.min(1, dt * 6);
      liveNum.textContent = phase === 'ping' ? fmt0(disp) : fmt1(disp);
      setArc(disp);
    }
    // eases towards 95% and waits there until the phase really finishes
    const pr = .95 * (1 - Math.exp(-(now - phaseT0) / PH[phase].dur * 2));
    $('#pf-' + phase).style.transform = 'scaleX(' + pr.toFixed(4) + ')';
  }
}

function addRipple() { F.ripples.push({ t0: performance.now(), k: 1 }); if (F.ripples.length > 6) F.ripples.shift(); }

// Other scripts (ads.js) wait for this signal so they never use bandwidth mid-test.
const signal = on => { window.NS_TEST_RUNNING = on; window.dispatchEvent(new CustomEvent('netspeed:test', { detail: { running: on } })); };

async function runTest() {
  const id = ++runId;
  $('#idleMsg').hidden = true;
  after.hidden = true;
  document.querySelectorAll('#after .reveal').forEach(el => el.classList.remove('in'));
  ['rmPing', 'rmJit', 'rmDown'].forEach(k => { $('#' + k).textContent = '—'; });
  setHeroState('run');
  setTimeout(() => { if (id === runId) stRun.focus({ preventScroll: true }); }, 60);
  setPhase('ping');
  signal(true);
  track('speed_test_started', { method: 'manual' });

  let Lib;
  try { Lib = (await loadLib()).default; if (typeof Lib !== 'function') throw new Error('bad module'); }
  catch (_) { if (id === runId) fail(t('lib_fail')); return; }
  if (id !== runId) return;

  engine = new Lib({
    autoStart: false,
    // Ping, then download, then upload. The small download between the two ping runs
    // warms the connection so the cold first request does not inflate jitter.
    measurements: [
      { type: 'latency', numPackets: 1 },
      { type: 'download', bytes: 1e5, count: 1, bypassMinDuration: true },
      { type: 'latency', numPackets: 8 },
      { type: 'download', bytes: 1e6, count: 3 },
      { type: 'download', bytes: 1e7, count: 2 },
      { type: 'upload', bytes: 1e6, count: 3 },
      { type: 'upload', bytes: 1e7, count: 2 }
    ],
    measureDownloadLoadedLatency: false,
    measureUploadLoadedLatency: false,
    bandwidthFinishRequestDuration: 600,
    abortTestDuration: 25000
  });
  const eng = engine;
  let pingPts = 0, done = false;
  const MAP = { latency: 'ping', download: 'down', upload: 'up' };

  const tick = () => {
    if (id !== runId) return;
    const r = eng.results; if (!r) return;
    const p = num(() => r.getUnloadedLatency()), j = num(() => r.getUnloadedJitter());
    const d = num(() => r.getDownloadBandwidth()), u = num(() => r.getUploadBandwidth());
    if (p != null) { $('#rmPing').textContent = fmt0(p) + ' ms'; if (phase !== 'ping') $('#pv-ping').textContent = fmt0(p) + ' ms'; }
    if (j != null) $('#rmJit').textContent = fmt1(j) + ' ms';
    if (d != null) $('#rmDown').textContent = fmt1(d / 1e6) + ' Mbps';
    if (phase === 'ping') {
      const pts = num(() => r.getUnloadedLatencyPoints().length) || 0;
      if (pts > pingPts) { pingPts = pts; if (!reduced) addRipple(); }
      if (p != null) pushSample(p);
    } else if (phase === 'down' && d != null) pushSample(d / 1e6);
    else if (phase === 'up' && u != null) pushSample(u / 1e6);
  };
  const poll = setInterval(tick, 200);
  // Safety net in case the library never reports back.
  const guard = setTimeout(() => { try { eng.pause(); } catch (_) {} end(eng.results); }, 45000);

  eng.onResultsChange = ({ type }) => {
    if (id !== runId) return;
    const p = MAP[type];
    // phases only move forward, even when the warm-up goes back to ping
    if (p && ORDER.indexOf(p) > ORDER.indexOf(phase)) {
      if (phase === 'down') { const v = num(() => eng.results.getDownloadBandwidth()); $('#pv-down').textContent = v == null ? '' : fmt1(v / 1e6); }
      setPhase(p);
    }
    tick();
  };
  // Single request errors are not fatal: the library keeps measuring, so only log them.
  eng.onError = (error, status) => console.warn('NetSpeed measurement warning:', error, status);
  eng.onFinish = r => end(r);

  function end(r) {
    if (done) return;
    done = true; clearInterval(poll); clearTimeout(guard);
    if (id !== runId) return;
    signal(false);
    const d = r ? num(() => r.getDownloadBandwidth()) : null;
    if (!d) { fail(t('fail_a') + ' ' + t('fail_b')); return; }
    const prev = Number(readHistory()[0]?.down) || 0;
    R.down = d / 1e6;
    R.up = (r && num(() => r.getUploadBandwidth()) || 0) / 1e6;
    R.ping = r && num(() => r.getUnloadedLatency()) || 0;
    R.jitter = r && num(() => r.getUnloadedJitter()) || 0;
    R.at = new Date();
    R.diff = prev ? Math.round((R.down - prev) / prev * 100) : 0;
    $('#pv-up').textContent = fmt1(R.up);
    saveRun();
    finish();
    track('speed_test_completed', {
      download_mbps: Math.round(R.down * 100) / 100, upload_mbps: Math.round(R.up * 100) / 100,
      ping_ms: Math.round(R.ping * 10) / 10, jitter_ms: Math.round(R.jitter * 10) / 10
    });
    track('game_ping_checked', { measured_ping_ms: Math.round(R.ping * 10) / 10, games_compared: GAMES.length });
  }
  eng.play();
}

function fail(msg) {
  phase = 'idle'; signal(false);
  setHeroState('idle'); setField('idle', 0);
  $('#idleMsg').textContent = msg; $('#idleMsg').hidden = false;
  sr.textContent = msg;
}

function cancelTest() {
  runId++; phase = 'idle'; F.ripples = [];
  try { engine && engine.pause(); } catch (_) {}
  signal(false);
  setHeroState('idle'); setField('idle', 0);
  sr.textContent = t('cancelled');
  setTimeout(() => $('#startBtn').focus({ preventScroll: true }), 80);
}

/* ---------- verdicts ---------- */
const vDown = v => t(v >= 100 ? 'vd1' : v >= 50 ? 'vd2' : v >= 25 ? 'vd3' : 'vd4');
const vUp = v => t(v >= 40 ? 'vu1' : v >= 20 ? 'vu2' : 'vu3');
const vPing = v => t(v < 20 ? 'vp1' : v < 50 ? 'vp2' : v < 100 ? 'vp3' : 'vp4');
const vJit = v => t(v < 5 ? 'vj1' : v < 15 ? 'vj2' : 'vj3');

function glyph(s) {
  if (s === 'g') return '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="currentColor"/><path d="M4.2 7.2l1.9 1.8 3.7-3.8" fill="none" stroke="var(--bg)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if (s === 'm') return '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 1.6a5.4 5.4 0 0 1 0 10.8z" fill="currentColor"/></svg>';
  return '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.9 4.9l4.2 4.2M9.1 4.9l-4.2 4.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
}

/* ---------- download time: 90% of the measured speed, as before ---------- */
const gbMin = (gb, mbps) => gb * 8000 / (mbps * .9) / 60;
function timeParts(m) {
  if (!isFinite(m) || m <= 0) return [['—', '']];
  if (m < 1) return [[String(Math.max(1, Math.round(m * 60))), t('u_s')]];
  if (m < 60) return [[String(Math.round(m)), t('u_m')]];
  let h = Math.floor(m / 60), r = Math.round(m - h * 60);
  if (r === 60) { h++; r = 0; }
  return r ? [[String(h), t('u_h')], [String(r), t('u_m')]] : [[String(h), t('u_h')]];
}
const timeText = m => timeParts(m).map(p => p.join(' ')).join(' ');
const timeHTML = m => timeParts(m).map(p => p[0] + '<i>' + esc(p[1]) + '</i>').join('');

/* ---------- after-test content ---------- */
const CAPS = [
  ['c1', () => R.down >= 25 ? 'g' : R.down >= 15 ? 'm' : 'b'],
  ['c2', () => (R.down >= 10 && R.up >= 5 && R.ping < 80) ? 'g' : R.up >= 2 ? 'm' : 'b'],
  ['c3', () => (R.ping < 40 && R.jitter < 10) ? 'g' : R.ping < 80 ? 'm' : 'b'],
  ['c4', () => R.down >= 100 ? 'g' : R.down >= 50 ? 'm' : 'b'],
  ['c5', () => R.down >= 250 ? 'g' : R.down >= 50 ? 'm' : 'b'],
  ['c6', () => (R.up >= 20 && R.ping < 60) ? 'g' : R.up >= 8 ? 'm' : 'b']
];
// Typical route ping from Azerbaijan to each game's nearest server region.
const GAMES = [
  ['Counter-Strike 2', 'Vienna', 50], ['Valorant', 'Istanbul', 40], ['League of Legends', 'Istanbul', 45],
  ['Call of Duty / Warzone', 'Bahrain', 55], ['Dota 2', 'Dubai', 50], ['Apex Legends', 'Bahrain', 55]
];
const gamePing = ref => Math.round(ref + Math.max(0, R.ping - 10) + (R.jitter || 0));
const DL = [['GTA VI', 212], ['Call of Duty BO7', 130], ['EA FC 27', 100], ['CS2', 85], ['Fortnite', 80], ['Apex Legends', 75], ['Dota 2', 60], ['PUBG', 40], ['Valorant', 30], ['LoL', 23]];
let calcGB = 85, customGB = false; // customGB: the "Other game" chip is active

function renderCaps() {
  $('#capList').innerHTML = CAPS.map(([k, st], i) => {
    const s = st();
    const why = k === 'c5' ? t('c5w', { t: timeText(gbMin(100, R.down)) }) : t(k + s);
    return '<li class="cap rise" style="--d:' + (i + 2) + '"><div><h3>' + esc(t(k + 'n')) + '</h3><span class="apps">' + esc(t(k + 'a')) + '</span></div>' +
      '<span class="st ' + s + '">' + glyph(s) + esc(t('st_' + s)) + '</span><p class="why">' + esc(why) + '</p></li>';
  }).join('');
}
function renderGames() {
  $('#gameList').innerHTML = GAMES.map(([g, city, ref], i) => {
    const ms = gamePing(ref);
    const s = ms <= 60 ? 'g' : ms <= 100 ? 'm' : 'b';
    const w = clamp(ms / 150, .02, 1) * 100;
    return '<li class="game rise" style="--d:' + (i + 2) + '"><span class="nm">' + esc(g) + '<span class="sv">' + esc(t('server', { c: t(city) })) + '</span></span>' +
      '<span class="track" aria-hidden="true"><b style="--w:' + w.toFixed(1) + '%;--d:' + i + '"></b></span>' +
      '<span class="ms num">≈' + ms + '<small>ms</small></span><span class="st ' + s + '">' + glyph(s) + esc(t('gs_' + s)) + '</span></li>';
  }).join('');
}
function renderChips() {
  $('#calcChips').innerHTML = DL.map(d =>
    '<button type="button" class="chip" data-gb="' + d[1] + '" aria-pressed="false">' + esc(d[0]) + ' <small class="num">' + d[1] + ' GB</small></button>'
  ).join('') + '<button type="button" class="chip" data-gb="custom" aria-pressed="false">' + esc(t('c_custom')) + '</button>';
}
function renderCalc() {
  const mb = R.down;
  document.querySelectorAll('#calcChips .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.gb === 'custom' ? customGB : !customGB && Number(b.dataset.gb) === calcGB)));
  if (!(calcGB > 0)) { $('#calcOut').innerHTML = '—'; $('#calcSub').textContent = t('c_bad'); $('#calcCmp').innerHTML = ''; return; }
  $('#calcOut').innerHTML = timeHTML(gbMin(calcGB, mb));
  $('#calcSub').textContent = t('calc_sub', { gb: calcGB, d: fmt1(mb) });
  const rows = [[t('cmp_me'), mb, true], ['100 Mbps', 100], ['500 Mbps', 500], ['1000 Mbps', 1000]];
  const mins = rows.map(r => gbMin(calcGB, r[1]));
  const mx = Math.max(...mins);
  $('#calcCmp').innerHTML = rows.map((r, i) =>
    '<li class="' + (r[2] ? 'me' : '') + '"><span class="l">' + esc(r[0]) + '</span><span><span class="bar" style="--w:' + (mins[i] / mx * 100).toFixed(1) + '%"></span></span><span class="t">' + esc(timeText(mins[i])) + '</span></li>'
  ).join('');
}

/* ---------- history (kept only in this browser) ---------- */
const readHistory = () => { try { const v = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (_) { return []; } };
function saveRun() {
  const items = readHistory();
  items.unshift({
    down: R.down.toFixed(1), up: R.up.toFixed(1), ping: R.ping.toFixed(0),
    date: R.at.toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' }), ts: R.at.getTime()
  });
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 12))); } catch (_) {}
}
function dateLabel(ts, isNow) {
  if (isNow) return t('now');
  if (!ts) return '—';
  const d = new Date(ts), now = new Date();
  const k = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
  return k === 0 ? cap(t('today')) : k === 1 ? cap(t('yesterday')) : dayMon(d);
}
function renderHist() {
  const list = readHistory().slice(0, 8).reverse().map((x, i, a) => ({
    lbl: dateLabel(x.ts, i === a.length - 1), dn: Number(x.down) || 0, up: Number(x.up) || 0, p: Number(x.ping) || 0, now: i === a.length - 1
  }));
  const blk = $('#histBars').closest('.blk');
  if (list.length < 2) { blk.hidden = true; return; }
  blk.hidden = false;
  $('#histLede').textContent = t('hist_l', { n: list.length });
  const mx = Math.max(...list.map(x => x.dn)) * 1.08 || 1;
  const avg = mean(list.map(x => x.dn));
  $('#histBars').style.gridTemplateColumns = 'repeat(' + Math.max(list.length, 5) + ',1fr)';
  $('#histBars').innerHTML = list.map((x, i) =>
    '<li class="hb' + (x.now ? ' now' : '') + '" style="--d:' + i + '" aria-label="' + esc(x.lbl) + ': ' + fmt1(x.dn) + ' / ' + fmt1(x.up) + ' Mbps, ping ' + Math.round(x.p) + ' ms">' +
      '<span class="val" aria-hidden="true">' + fmt1(x.dn) + '</span><span class="bar" aria-hidden="true" style="--h:' + (x.dn / mx * 70).toFixed(1) + '%"></span>' +
      '<span class="dt" aria-hidden="true">' + esc(x.lbl) + '</span><span class="sub" aria-hidden="true">' + Math.round(x.p) + ' ms</span></li>'
  ).join('') + '<li class="avg" aria-hidden="true" style="bottom:' + (avg / mx * 70).toFixed(1) + '%"><span>' + esc(t('avg', { v: fmt1(avg) })) + '</span></li>';
  placeAvg(avg, mx);
  requestAnimationFrame(() => placeAvg(avg, mx));
  const diff = (R.down - avg) / avg * 100;
  // translations hold a <b> pair around the key phrase; everything else is plain text
  $('#histNote').innerHTML = esc(Math.abs(diff) < 3 ? t('hist_same') : t(diff > 0 ? 'hist_up' : 'hist_down', { p: Math.round(Math.abs(diff)) }))
    .replace('[', '<b>').replace(']', '</b>');
}
function placeAvg(avg, mx) {
  const ol = $('#histBars'), line = ol.querySelector('.avg'), bar = ol.querySelector('.hb .bar');
  if (!line || !bar) return;
  const hb = bar.parentElement;
  const barBottom = hb.getBoundingClientRect().bottom - bar.getBoundingClientRect().bottom;
  const avail = hb.clientHeight;
  if (!avail) return;
  line.style.bottom = (barBottom + avail * (avg / mx * .70)).toFixed(1) + 'px';
}
$('#clear').addEventListener('click', () => {
  try { localStorage.removeItem(HISTORY_KEY); } catch (_) {}
  $('#histBars').closest('.blk').hidden = true;
});

function countUp(el, to, f, delay) {
  if (reduced) { el.textContent = f(to); return; }
  const d = 1200, t0 = performance.now() + delay;
  el.textContent = f(0);
  const step = now => {
    const k = clamp((now - t0) / d, 0, 1), e = 1 - Math.pow(1 - k, 4);
    el.textContent = f(to * e);
    if (k < 1) requestAnimationFrame(step); else el.textContent = f(to);
  };
  requestAnimationFrame(step);
}

function finish() {
  phase = 'done';
  setField('done', 0);
  $('#resDownV').textContent = vDown(R.down) + (Math.abs(R.diff) >= 10 ? t(R.diff > 0 ? 'faster' : 'slower', { p: Math.abs(R.diff) }) : '');
  $('#resUpV').textContent = vUp(R.up);
  $('#resPingV').textContent = vPing(R.ping);
  $('#resJitV').textContent = vJit(R.jitter);
  $('#resTime').textContent = dayMon(R.at) + ', ' + hhmm(R.at);

  renderCaps(); renderGames(); renderChips(); renderCalc();
  after.hidden = false;
  renderHist();

  hero.querySelectorAll('.st-done .rise').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
  setHeroState('done');
  countUp($('#resDown'), R.down, fmt1, 300);
  countUp($('#resUp'), R.up, fmt1, 570);
  countUp($('#resPing'), R.ping, fmt0, 660);
  countUp($('#resJit'), R.jitter, fmt1, 750);
  observeReveals();
  sr.textContent = t('done_sr', { d: fmt1(R.down), u: fmt1(R.up), p: fmt0(R.ping), j: fmt1(R.jitter) });
  setTimeout(() => stDone.focus({ preventScroll: true }), 120);
}

/* ---------- share: result card image (1080x1080 PNG) ---------- */
function resultCard() {
  const L = { az: ['YÜKLƏMƏ', 'GÖNDƏRMƏ', 'PING', 'Sən də yoxla'], ru: ['ЗАГРУЗКА', 'ОТДАЧА', 'ПИНГ', 'Проверь и ты'], en: ['DOWNLOAD', 'UPLOAD', 'PING', 'Test yours'] }[window.NS_I18N?.lang] || ['DOWNLOAD', 'UPLOAD', 'PING', 'Test yours'];
  const c = document.createElement('canvas'); c.width = c.height = 1080;
  const x = c.getContext('2d'), F = '"Inter Tight", system-ui, sans-serif';
  x.fillStyle = '#06070b'; x.fillRect(0, 0, 1080, 1080);
  const g = x.createLinearGradient(0, 1080, 1080, 0); g.addColorStop(0, 'rgb(124,140,255)'); g.addColorStop(1, 'rgb(94,214,255)');
  x.lineCap = 'round'; x.lineWidth = 34; x.strokeStyle = 'rgba(238,240,245,.08)';
  x.beginPath(); x.arc(540, 520, 300, Math.PI * .75, Math.PI * 2.25); x.stroke();
  x.strokeStyle = g; x.beginPath(); x.arc(540, 520, 300, Math.PI * .75, Math.PI * (.75 + 1.5 * Math.min(1, R.down / 500))); x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#eef0f5';
  x.font = `300 150px ${F}`; x.fillText(fmt1(R.down), 540, 540);
  x.fillStyle = 'rgba(238,240,245,.6)'; x.font = `500 34px ${F}`; x.fillText('Mbps · ' + L[0], 540, 600);
  [[L[1], fmt1(R.up) + ' Mbps', 340], [L[2], fmt0(R.ping) + ' ms', 740]].forEach(([k, v, cx]) => {
    x.fillStyle = 'rgba(238,240,245,.6)'; x.font = `500 28px ${F}`; x.fillText(k, cx, 880);
    x.fillStyle = '#eef0f5'; x.font = `500 56px ${F}`; x.fillText(v, cx, 948);
  });
  x.fillStyle = '#eef0f5'; x.font = `600 44px ${F}`; x.textAlign = 'left'; x.fillText('NetSpeed', 70, 110);
  x.textAlign = 'right'; x.fillStyle = 'rgba(238,240,245,.6)'; x.font = `500 30px ${F}`; x.fillText(L[3] + ' · netspeedapp.com', 1010, 108);
  return new Promise(res => c.toBlob(b => res(b ? new File([b], 'netspeed-result.png', { type: 'image/png' }) : null), 'image/png'));
}

/* ---------- share ---------- */
$('#shareBtn').addEventListener('click', async () => {
  const url = location.origin + location.pathname;
  const text = t('share_txt', { d: fmt1(R.down), u: fmt1(R.up), p: fmt0(R.ping) });
  let method = 'native';
  try {
    const file = navigator.share && navigator.canShare ? await resultCard() : null;
    if (file && navigator.canShare({ files: [file] })) { method = 'native_image'; await navigator.share({ files: [file], title: document.title, text: text + ' ' + url }); }
    else if (navigator.share) await navigator.share({ title: document.title, text, url });
    else {
      method = 'copy';
      await navigator.clipboard.writeText(text + ' ' + url);
      const lbl = $('#shareLbl'); lbl.textContent = t('copied');
      setTimeout(() => { lbl.textContent = t('share'); }, 2000);
    }
    track('result_shared', { method });
  } catch (e) { /* the visitor closed the share sheet */ }
});

/* ---------- reveal on scroll ---------- */
let io = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); return; }
  if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: .08 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
}

/* ---------- connection details ---------- */
(async () => {
  const fetchJson = (url, ms) => { const c = new AbortController(), tm = setTimeout(() => c.abort(), ms); return fetch(url, { signal: c.signal }).then(r => r.json()).finally(() => clearTimeout(tm)); };
  const providers = [
    ['https://ipwho.is/', d => { if (d.success === false) throw new Error('ipwho.is'); return { ip: d.ip, isp: d.connection && (d.connection.isp || d.connection.org), city: d.city }; }],
    ['https://ipinfo.io/json', d => ({ ip: d.ip, isp: (d.org || '').replace(/^AS\d+\s+/, ''), city: d.city })]
  ];
  for (const [url, parse] of providers) {
    try {
      const d = parse(await fetchJson(url, 6000));
      const txt = [d.isp, d.city, d.ip].filter(Boolean).join(' · ');
      document.querySelectorAll('.connText').forEach(el => { el.textContent = txt; });
      return;
    } catch (_) {}
  }
  document.querySelectorAll('.connText').forEach(el => { el.textContent = t('conn_fail'); });
  $('.pulse').classList.add('off');
})();

/* ---------- FAQ ---------- */
$('#faqList').addEventListener('click', e => {
  const b = e.target.closest('.faq-q'); if (!b) return;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  b.closest('.faq-item').classList.toggle('open', open);
});

/* ---------- events ---------- */
const startBtn = $('#startBtn');
startBtn.addEventListener('click', runTest);
startBtn.addEventListener('pointerenter', () => { F.hover = 1; });
startBtn.addEventListener('pointerleave', () => { F.hover = 0; });
startBtn.addEventListener('focus', () => { F.hover = 1; });
startBtn.addEventListener('blur', () => { F.hover = 0; });
$('#cancelBtn').addEventListener('click', cancelTest);
$('#retestBtn').addEventListener('click', () => { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); runTest(); });
$('#scrollCue').addEventListener('click', e => { e.preventDefault(); after.querySelector('.blk').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); });
$('#calcChips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $('#calcErr').textContent = '';
  if (b.dataset.gb === 'custom') {
    // "Other game": clear the size and let the visitor type their own
    customGB = true; calcGB = 0; $('#calcGb').value = '';
    renderCalc(); $('#calcGb').focus();
    return;
  }
  customGB = false; calcGB = Number(b.dataset.gb);
  $('#calcGb').value = calcGB;
  renderCalc();
  track('download_calculator_used', { input_method: 'preset', game_size_gb: calcGB });
});
$('#calcGb').addEventListener('input', e => {
  const v = parseFloat(String(e.target.value).replace(',', '.'));
  if (!isFinite(v) || v < 1 || v > 5000) { $('#calcErr').textContent = t('c_err'); return; }
  $('#calcErr').textContent = '';
  calcGB = Math.round(v * 10) / 10;
  // a typed size that matches no preset belongs to "Other game"
  customGB = !DL.some(d => d[1] === calcGB);
  renderCalc();
});
$('#calcGb').addEventListener('change', () => track('download_calculator_used', { input_method: 'custom_size', game_size_gb: calcGB }));

// theme
const themeBtn = $('#themeBtn');
function applyTheme(th, persist) {
  root.dataset.theme = th;
  themeBtn.setAttribute('aria-label', t(th === 'dark' ? 'to_light' : 'to_dark'));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', th === 'dark' ? '#06070b' : '#f3f1ec');
  if (persist) { try { localStorage.setItem(THEME_KEY, th); } catch (_) {} }
  setField(F.mode, F.flow, true);
}
themeBtn.addEventListener('click', () => applyTheme(theme() === 'dark' ? 'light' : 'dark', true));

function onScroll() {
  const y = window.scrollY;
  topbar.classList.toggle('scrolled', y > 8);
  cv.style.opacity = clamp(1 - y / (window.innerHeight * 1.1), .3, 1).toFixed(3);
}
window.addEventListener('scroll', onScroll, { passive: true });
let rzT = 0;
window.addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { resize(false); if (phase === 'done') renderHist(); }, 120); });

/* ---------- boot ---------- */
let saved = null; try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
resize(true);
applyTheme(saved === 'light' ? 'light' : 'dark', false);
setField('idle', 0, true);
onScroll();
observeReveals();
startLoop();
/* ---------- language switched in place: re-render what was built with t() ---------- */
window.NS_I18N.onChange(l => {
  LOC = { az: 'az-AZ', ru: 'ru-RU', en: 'en-GB' }[l] || 'az-AZ';
  AZ = l === 'az';
  if (phase !== 'done') return;
  $('#resDownV').textContent = vDown(R.down) + (Math.abs(R.diff) >= 10 ? t(R.diff > 0 ? 'faster' : 'slower', { p: Math.abs(R.diff) }) : '');
  $('#resUpV').textContent = vUp(R.up);
  $('#resPingV').textContent = vPing(R.ping);
  $('#resJitV').textContent = vJit(R.jitter);
  $('#resTime').textContent = dayMon(R.at) + ', ' + hhmm(R.at);
  $('#resDown').textContent = fmt1(R.down); $('#resUp').textContent = fmt1(R.up);
  $('#resPing').textContent = fmt0(R.ping); $('#resJit').textContent = fmt1(R.jitter);
  renderCaps(); renderGames(); renderChips(); renderCalc(); renderHist();
});
})();

