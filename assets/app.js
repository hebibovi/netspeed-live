(() => {
  const $ = id => document.getElementById(id);
  const { t, onChange } = window.NS_I18N;
  const track = (name, params = {}) => { if (typeof window.gtag === 'function') window.gtag('event', name, params); };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => v == null || !isFinite(v) ? '—' : v === 0 ? '0' : v >= 100 ? v.toFixed(0) : v.toFixed(1);
  const num = fn => { try { const v = fn(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
  const HISTORY_KEY = 'netspeed-history-v1';
  const THEME_KEY = 'netspeed-theme-v1';

  // Speed Test library: self-hosted @cloudflare/speedtest 1.17.0, preloaded when idle
  // so the test starts instantly on click.
  const SPEEDTEST_URL = new URL('/assets/vendor/speedtest-1.17.0.js', location.origin).href;
  let libPromise = null;
  const loadLib = () => (libPromise ||= import(SPEEDTEST_URL).catch(e => { libPromise = null; throw e; }));
  const idle = fn => (window.requestIdleCallback || setTimeout)(fn);
  if (document.readyState === 'complete') idle(() => loadLib().catch(() => {}));
  else window.addEventListener('load', () => idle(() => loadLib().catch(() => {})), { once: true });

  // Speedometer: the original ring with printed numbers. Every printed number gets an
  // equal slice of the arc; inside a slice the value moves linearly.
  const A0 = -140, A1 = 140, TK = [0, 5, 10, 25, 50, 100, 250, 500, 1000];
  const frac = v => {
    if (!(v > 0)) return 0;
    if (v >= 1000) return 1;
    let i = 1;
    while (v > TK[i]) i++;
    return (i - 1 + (v - TK[i - 1]) / (TK[i] - TK[i - 1])) / (TK.length - 1);
  };
  (() => {
    let s = '';
    for (const v of TK) {
      const a = (A0 + (A1 - A0) * frac(v)) * Math.PI / 180;
      s += `<text class="tk" x="${(150 + 112 * Math.sin(a)).toFixed(1)}" y="${(154 - 112 * Math.cos(a)).toFixed(1)}">${v}</text>`;
    }
    s += `<line class="nd" id="nd" x1="150" y1="150" x2="150" y2="58" style="transform:rotate(${A0}deg)"/><circle class="hub" cx="150" cy="150" r="10"/><text class="ph" id="ph" x="150" y="226">Mbps</text>`;
    $('dial').innerHTML = s;
  })();
  const needle = v => { $('nd').style.transform = `rotate(${A0 + (A1 - A0) * frac(v)}deg)`; };

  // Last finished test on this page: null before any, { failed } on failure.
  let last = null;
  let phase = null; // latency | download | upload while running
  let running = false;

  const ACTS = [
    ['a1', d => d >= 25],
    ['a2', (d, u) => d >= 5 && u >= 3],
    ['a3', (d, u, p) => p <= 60],
    ['a4', d => d >= 100],
    ['a5', d => d >= 50]
  ];
  // Typical route ping from Azerbaijan to each game's nearest server region.
  const GAMES = [
    ['Counter-Strike 2', 'Vienna', 50], ['Valorant', 'Istanbul', 40], ['League of Legends', 'Istanbul', 45],
    ['Call of Duty / Warzone', 'Bahrain', 55], ['Dota 2', 'Dubai', 50], ['Apex Legends', 'Bahrain', 55]
  ];
  const li = (state, title, sub, verdict) => `<li class="${state}"><div>${esc(title)}<small>${esc(sub)}</small></div><em>${esc(verdict)}</em></li>`;
  const gamePing = (ref, p, j) => Math.round(ref + Math.max(0, p - 10) + (j || 0));
  const ok = () => last && !last.failed;

  function renderLists() {
    const r = ok() ? last : null;
    $('actsLead').textContent = t(r ? 'acts_after' : 'acts_before');
    $('acts').innerHTML = ACTS.map(([k, pass]) => {
      const st = !r ? '' : pass(r.down, r.up ?? 0, r.ping ?? 999) ? 'ok' : 'no';
      return li(st, t(k), t(k + 's'), st ? t(st) : '');
    }).join('');
    $('games').innerHTML = GAMES.map(([g, city, ref]) => {
      const e = r && r.ping != null ? gamePing(ref, r.ping, r.jitter) : null;
      const st = e == null ? '' : e <= 60 ? 'ok' : e <= 100 ? 'mid' : 'no';
      return li(st, g, t('server', { c: t(city) }), e == null ? '— ms' : `${e} ms${t('g_' + st)}`);
    }).join('');
  }

  function calc() {
    const gb = Number($('gameSize').value), T = $('calcT'), N = $('calcN');
    if (!ok() || !(gb > 0)) { T.textContent = '—'; T.className = 'wait'; N.textContent = t(ok() ? 'c_bad' : 'c_wait'); return; }
    const s = gb * 8000 / (last.down * 0.9), h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60);
    T.className = '';
    T.textContent = h ? t('c_hm', { h, m }) : m ? t('c_m', { m }) : t('c_lt');
    N.textContent = t('c_note', { d: fmt(last.down) });
  }
  $('gameSelect').addEventListener('change', () => {
    const v = $('gameSelect').value;
    if (v === 'custom') { $('gameSize').value = ''; $('gameSize').focus(); } else $('gameSize').value = v;
    calc();
    if (v !== 'custom') track('download_calculator_used', { input_method: 'preset', game_size_gb: Number(v) });
  });
  // Typing a size that differs from the chosen game switches the list to "Other".
  $('gameSize').addEventListener('input', () => {
    if ($('gameSelect').value !== 'custom' && $('gameSize').value !== $('gameSelect').value) $('gameSelect').value = 'custom';
    calc();
  });
  $('gameSize').addEventListener('change', () => track('download_calculator_used', { input_method: 'custom_size', game_size_gb: Number($('gameSize').value) || undefined }));

  // History
  const readHistory = () => { try { const v = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  function dayLabel(item) {
    if (!item.ts) return item.date || '';
    const d = new Date(item.ts), now = new Date();
    const k = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
    const loc = { az: 'az-AZ', ru: 'ru-RU', en: 'en-GB' }[window.NS_I18N.lang];
    const day = k === 0 ? t('today') : k === 1 ? t('yesterday') : d.toLocaleDateString(loc, { day: 'numeric', month: 'short' });
    return `${day} ${item.date || ''}`;
  }
  function renderHistory() {
    const items = readHistory().slice(0, 5);
    $('hist').innerHTML = items.map(i => `<li><time>${esc(dayLabel(i))}</time><b>${Math.round(Number(i.down) || 0)} Mbps</b><span>ping ${esc(i.ping)}</span></li>`).join('');
    $('histNote').textContent = t(items.length ? 'hist_note' : 'hist_empty');
    $('clear').hidden = !items.length;
  }
  $('clear').addEventListener('click', () => { try { localStorage.removeItem(HISTORY_KEY); } catch {} renderHistory(); });

  // Theme
  function applyTheme(theme) {
    const light = theme === 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    $('themeIcon').textContent = light ? '☾' : '☀';
    $('themeText').textContent = t(light ? 'dark' : 'light');
    $('themeToggle').setAttribute('aria-label', t(light ? 'to_dark' : 'to_light'));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f3f6fa' : '#080d18');
  }
  let theme = 'dark';
  try { theme = localStorage.getItem(THEME_KEY) || 'dark'; } catch {}
  applyTheme(theme);
  $('themeToggle').addEventListener('click', () => {
    theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  });

  // Connection details
  let conn = null; // null while loading, false on failure
  function renderConn() {
    const el = $('conn');
    if (conn === null) { el.textContent = t('conn_load'); return; }
    if (conn === false) { el.textContent = t('conn_fail'); return; }
    el.innerHTML = esc(t('conn', { isp: '\u0001', place: '\u0002' }))
      .replace('\u0001', `<b>${esc(conn.isp || t('conn_isp'))}</b>`)
      .replace('\u0002', `<b>${esc(conn.place || '—')}</b>`) + `<span>${esc(t('conn_ip', { ip: conn.ip || '—' }))}</span>`;
  }
  const fetchJson = (url, ms) => {
    const c = new AbortController(), timer = setTimeout(() => c.abort(), ms);
    return fetch(url, { signal: c.signal }).then(r => r.json()).finally(() => clearTimeout(timer));
  };
  (async () => {
    const providers = [
      ['https://ipwho.is/', d => { if (d.success === false) throw new Error('ipwho.is failed'); return { ip: d.ip, isp: d.connection?.isp || d.connection?.org, city: d.city, country: d.country }; }],
      ['https://ipinfo.io/json', d => {
        let country = d.country;
        try { country = new Intl.DisplayNames(['en'], { type: 'region' }).of(d.country) || d.country; } catch {}
        return { ip: d.ip, isp: (d.org || '').replace(/^AS\d+\s+/, ''), city: d.city, country };
      }]
    ];
    for (const [url, parse] of providers) {
      try {
        const d = parse(await fetchJson(url, 6000));
        conn = { ip: d.ip, isp: d.isp, place: [d.city, d.country].filter(Boolean).join(', ') };
        renderConn();
        return;
      } catch {}
    }
    conn = false;
    renderConn();
  })();

  // Result text
  const verdict = d => d >= 100 ? 1 : d >= 25 ? 2 : d >= 10 ? 3 : 4;
  function renderResult() {
    if (running) {
      $('lbl').textContent = phase ? t('m_' + phase) : '';
      $('sub').textContent = t('wait');
      $('go').textContent = t('running');
      return;
    }
    $('go').textContent = t(last ? 'again' : 'go');
    if (!last) { $('lbl').textContent = ''; $('say').textContent = ''; $('sub').textContent = t('hint'); return; }
    if (last.failed) { $('lbl').textContent = ''; $('say').textContent = t('fail_a'); $('sub').textContent = t(last.failed); return; }
    const v = verdict(last.down);
    $('lbl').textContent = t('lbl_down');
    $('say').textContent = t(`v${v}a`);
    $('sub').textContent = t(`v${v}b`) + (Math.abs(last.diff) >= 10 ? t(last.diff > 0 ? 'faster' : 'slower', { p: Math.abs(last.diff) }) : '');
  }
  const setSteps = state => {
    const order = ['latency', 'download', 'upload'], k = order.indexOf(phase);
    document.querySelectorAll('#steps li').forEach(l => {
      const i = order.indexOf(l.dataset.p);
      l.className = state === 'done' ? 'done' : state === 'idle' ? '' : i < k ? 'done' : i === k ? 'on' : '';
    });
  };

  // Speed test. Other scripts (ads.js) wait for this signal so they do not use bandwidth mid-test.
  const signal = on => { window.NS_TEST_RUNNING = on; window.dispatchEvent(new CustomEvent('netspeed:test', { detail: { running: on } })); };
  $('go').addEventListener('click', async () => {
    if (running) return;
    running = true; phase = 'latency';
    signal(true);
    const go = $('go');
    go.disabled = true; go.classList.remove('ghost');
    $('say').textContent = '';
    $('n').textContent = '0'; $('n').className = ''; needle(0);
    $('up').textContent = $('ping').textContent = $('jit').textContent = '—';
    setSteps('run'); renderResult();
    track('speed_test_started', { method: 'manual' });

    let Lib;
    try { Lib = (await loadLib()).default; if (typeof Lib !== 'function') throw new Error('bad module'); }
    catch { running = false; phase = null; signal(false); go.disabled = false; last = { failed: 'lib_fail' }; setSteps('idle'); renderResult(); return; }

    const engine = new Lib({
      autoStart: false,
      // Short adaptive profile: fewer samples and smaller maximum transfers.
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

    // The dial and big number follow download only, eased so they glide instead of
    // twitching with every sample. Ping, jitter and upload fill in live below.
    let shown = 0;
    const tick = () => {
      const r = engine.results;
      if (!r) return;
      const p = num(() => r.getUnloadedLatency()), j = num(() => r.getUnloadedJitter());
      if (p != null) $('ping').textContent = p.toFixed(0);
      if (j != null) $('jit').textContent = fmt(j);
      const d = num(() => r.getDownloadBandwidth());
      if (d != null) {
        const target = d / 1e6;
        shown = shown ? shown + (target - shown) * 0.3 : target;
        $('n').textContent = fmt(shown); $('n').className = ''; needle(shown);
      }
      const u = num(() => r.getUploadBandwidth());
      if (u != null) $('up').textContent = fmt(u / 1e6);
    };
    let done = false;
    const poll = setInterval(tick, 200);
    // Safety net in case the library never reports back.
    const guard = setTimeout(() => { try { engine.pause(); } catch {} finish(engine.results); }, 45000);
    engine.onResultsChange = ({ type }) => {
      // The step indicator only moves forward, even when the warm-up returns to ping.
      const order = ['latency', 'download', 'upload'];
      if (order.indexOf(type) > order.indexOf(phase)) { phase = type; setSteps('run'); renderResult(); }
      tick();
    };
    // Single request errors are not fatal: the library keeps measuring, so only log them.
    engine.onError = (error, status) => console.warn('NetSpeed measurement warning:', error, status);
    engine.onFinish = r => finish(r);

    function finish(r) {
      if (done) return;
      done = true; clearInterval(poll); clearTimeout(guard);
      running = false; phase = null; signal(false);
      go.disabled = false; go.classList.add('ghost');
      const down = r ? num(() => r.getDownloadBandwidth()) : null;
      const up = r ? num(() => r.getUploadBandwidth()) : null;
      const ping = r ? num(() => r.getUnloadedLatency()) : null;
      const jitter = r ? num(() => r.getUnloadedJitter()) : null;
      $('ph').textContent = 'Mbps';
      if (!down) {
        last = { failed: 'fail_b' }; setSteps('idle'); needle(0); $('n').textContent = '0'; $('n').className = 'idle';
        renderResult(); renderLists(); calc(); return;
      }
      const d = down / 1e6, u = up == null ? null : up / 1e6;
      const items = readHistory();
      const prev = Number(items[0]?.down) || 0;
      last = { down: d, up: u, ping, jitter, diff: prev ? Math.round((d - prev) / prev * 100) : 0 };
      $('n').textContent = fmt(d); $('n').className = ''; needle(d);
      $('up').textContent = fmt(u); $('ping').textContent = ping == null ? '—' : ping.toFixed(0); $('jit').textContent = fmt(jitter);
      setSteps('done'); renderResult(); renderLists(); calc();
      items.unshift({
        down: d.toFixed(1), up: u == null ? '—' : u.toFixed(1), ping: ping == null ? '—' : ping.toFixed(0),
        date: new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' }), ts: Date.now()
      });
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 12))); } catch {}
      renderHistory();
      track('speed_test_completed', {
        download_mbps: Math.round(d * 100) / 100,
        upload_mbps: u == null ? undefined : Math.round(u * 100) / 100,
        ping_ms: ping == null ? undefined : Math.round(ping * 10) / 10,
        jitter_ms: jitter == null ? undefined : Math.round(jitter * 10) / 10
      });
      if (ping != null) track('game_ping_checked', { measured_ping_ms: Math.round(ping * 10) / 10, games_compared: GAMES.length });
    }
    engine.play();
  });

  function renderAll() { applyTheme(document.documentElement.dataset.theme); renderLists(); calc(); renderHistory(); renderConn(); renderResult(); }
  onChange(renderAll);
  renderAll();
})();
