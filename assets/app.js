(() => {
  const $ = id => document.getElementById(id);
  const trackEvent = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  };
  const HISTORY_KEY = 'netspeed-history-v1';
  const THEME_KEY = 'netspeed-theme-v1';
  let engine = null;
  let running = false;

  // Load the Speed Test library ahead of time so the test starts instantly on click.
  // Self-hosted copy of @cloudflare/speedtest 1.17.0 (MIT, from npm) so the test
  // does not depend on a third-party CDN being reachable.
  const SPEEDTEST_URL = new URL('assets/vendor/speedtest-1.17.0.js', document.baseURI).href;
  let speedTestModulePromise = null;
  function loadSpeedTestModule() {
    if (!speedTestModulePromise) {
      speedTestModulePromise = import(SPEEDTEST_URL).catch(error => {
        speedTestModulePromise = null; // allow a retry on click
        throw error;
      });
    }
    return speedTestModulePromise;
  }
  function preloadSpeedTestModule() {
    loadSpeedTestModule().catch(() => {});
  }
  if (document.readyState === 'complete') {
    (window.requestIdleCallback || setTimeout)(preloadSpeedTestModule);
  } else {
    window.addEventListener('load', () => (window.requestIdleCallback || setTimeout)(preloadSpeedTestModule), { once: true });
  }
  let testTimer = null;
  let finishHandled = false;

  function readHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function renderHistory() {
    const items = readHistory();
    const root = $('history');
    root.replaceChildren();

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'note';
      empty.textContent = 'Hələ ölçmə aparılmayıb.';
      root.appendChild(empty);
      return;
    }

    items.slice(0, 5).forEach(item => {
      const row = document.createElement('div');
      row.className = 'historyitem';

      const speed = document.createElement('strong');
      speed.textContent = `${item.down} ↓ / ${item.up} ↑ Mbps`;

      const ping = document.createElement('span');
      ping.textContent = `${item.ping} ms`;

      const date = document.createElement('span');
      date.textContent = item.date;

      row.append(speed, ping, date);
      root.appendChild(row);
    });
  }

  function applyTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = selected;
    const light = selected === 'light';
    $('themeIcon').textContent = light ? '☾' : '☀';
    $('themeText').textContent = light ? 'Qaranlıq rejim' : 'İşıqlı rejim';
    $('themeToggle').setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f3f7fb' : '#080d18');
  }

  function setMetric(id, value, digits = 1) {
    const units = { download: 'Mbps', upload: 'Mbps', ping: 'ms', jitter: 'ms', loss: '%' };
    const number = Number.isFinite(value) ? value.toFixed(digits) : '—';
    $(id).replaceChildren(document.createTextNode(number));
    const small = document.createElement('small');
    small.textContent = units[id] || '';
    $(id).appendChild(small);
    $(id).classList.toggle('has-value', Number.isFinite(value));
  }

  // Plain-language verdict shown after a test, so users know whether the numbers are good.
  function showVerdict(down, ping) {
    const el = $('verdict');
    if (!el) return;
    if (down === null) { el.hidden = true; return; }
    const p = ping === null ? 0 : ping;
    let tone, text;
    if (down >= 100 && p <= 40) {
      tone = 'good'; text = 'Əla bağlantı — 4K video, onlayn oyunlar və böyük yükləmələr üçün tam uyğundur.';
    } else if (down >= 25 && p <= 70) {
      tone = 'good'; text = 'Yaxşı bağlantı — HD video, video zənglər və onlayn oyunlar üçün kifayətdir.';
    } else if (down >= 10) {
      tone = 'mid'; text = 'Orta bağlantı — gündəlik istifadə üçün yetərlidir, oyunlarda gecikmə hiss oluna bilər.';
    } else {
      tone = 'bad'; text = 'Zəif bağlantı — video və onlayn oyunlarda problemlər ola bilər.';
    }
    el.className = 'verdict ' + tone;
    el.textContent = text;
    el.hidden = false;
  }
  function hideVerdict() {
    const el = $('verdict');
    if (el) el.hidden = true;
  }

  function setStatus(phase, headline, description) {
    $('phase').textContent = '● ' + phase;
    $('headline').textContent = headline;
    $('description').textContent = description;
  }

  function resetMetrics() {
    ['download', 'upload', 'ping', 'jitter', 'loss'].forEach(id => setMetric(id, null));
  }

  function setProgress(value) {
    const bar = $('testProgressFill');
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, value))}%`;
  }

  // Theme and history controls work independently of the speed-test library.
  let initialTheme = 'dark';
  try { initialTheme = localStorage.getItem(THEME_KEY) || 'dark'; } catch {}
  applyTheme(initialTheme);

  $('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });

  $('clear').addEventListener('click', () => {
    try { localStorage.removeItem(HISTORY_KEY); } catch {}
    renderHistory();
  });

  renderHistory();

  const ipProviders = [
    {
      url: 'https://ipwho.is/',
      parse: d => {
        if (d.success === false) throw new Error('ipwho.is failed');
        return { ip: d.ip, country: d.country, city: d.city, isp: d.connection?.isp || d.connection?.org };
      }
    },
    {
      url: 'https://ipinfo.io/json',
      parse: d => {
        let country = d.country;
        try { country = new Intl.DisplayNames(['en'], { type: 'region' }).of(d.country) || d.country; } catch {}
        return { ip: d.ip, country, city: d.city, isp: (d.org || '').replace(/^AS\d+\s+/, '') };
      }
    }
  ];

  const fetchWithTimeout = (url, ms) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
  };

  const lookupIp = async () => {
    for (const provider of ipProviders) {
      try {
        const response = await fetchWithTimeout(provider.url, 6000);
        if (!response.ok) throw new Error('IP lookup failed');
        const info = provider.parse(await response.json());
        if (info.ip) return info;
      } catch {}
    }
    throw new Error('All IP lookups failed');
  };

  lookupIp()
    .then(info => {
      $('ip').textContent = info.ip || '—';
      $('place').textContent = [info.country, info.city].filter(Boolean).join(' / ') || '—';
      $('isp').textContent = info.isp || '—';
    })
    .catch(() => {
      $('ip').textContent = 'Əlçatan deyil';
      $('place').textContent = '—';
      $('isp').textContent = 'Məlumat yoxdur';
    });

  // --- Speedometer readout -------------------------------------------------
  const GAUGE_MIN_DEG = -140, GAUGE_MAX_DEG = 140;
  function gaugeAngle(value, max) {
    if (!(value > 0)) return GAUGE_MIN_DEG;
    const frac = Math.min(1, Math.log10(1 + value) / Math.log10(1 + max));
    return GAUGE_MIN_DEG + (GAUGE_MAX_DEG - GAUGE_MIN_DEG) * frac;
  }
  function formatDial(value) {
    if (value === null || !Number.isFinite(value)) return '—';
    if (value === 0) return '0';
    if (value >= 100) return value.toFixed(0);
    if (value >= 10) return value.toFixed(1);
    return value.toFixed(2);
  }
  function setDial(label, value, unit, max = 1000) {
    $('dialLabel').textContent = label;
    $('dialNum').textContent = formatDial(value);
    $('dialUnit').textContent = unit;
    const needle = $('gaugeNeedle');
    if (needle) needle.style.transform = `rotate(${gaugeAngle(value, max)}deg)`;
  }
  function setStartLabel(text) {
    $('startLabel').textContent = text;
  }

  $('start').addEventListener('click', async () => {
    if (running || (engine && engine.isRunning)) return;

    trackEvent('speed_test_started', { method: 'manual' });
    running = true;
    finishHandled = false;
    if (testTimer) clearTimeout(testTimer);
    testTimer = setTimeout(() => {
      if (finishHandled) return;
      finishHandled = true;
      try { engine?.pause?.(); } catch {}
      running = false;
      $('error').textContent = 'Ölçmə vaxt limiti keçdi. İnternet bağlantısını yoxlayıb yenidən cəhd edin.';
      setProgress(0);
      setDial('TEST ALINMADI', null, 'Mbps');
      document.querySelector('.dial').classList.remove('is-running');
      setStatus('Ölçmə vaxtı bitdi', 'Test tamamlanmadı', 'Bağlantını yoxlayın və testi yenidən başladın.');
      $('start').disabled = false;
      setStartLabel('Yenidən cəhd et');
    }, 65000);
    $('error').textContent = '';
    setProgress(5);
    hideVerdict();
    resetMetrics();
    renderGaming();
    syncMeasuredSpeed();
    calculateDownloadTime();
    $('start').disabled = true;
    setStartLabel('Test icra olunur…');
    setDial('PING', 0, 'ms', 300);
    document.querySelector('.dial').classList.add('is-running');
    setStatus('Serverə qoşuluruq…', 'Bağlantı yoxlanılır', 'Test bitənədək səhifəni açıq saxlayın.');

    try {
      const module = await loadSpeedTestModule();
      const SpeedTest = module.default;
      if (typeof SpeedTest !== 'function') {
        throw new Error('Speed Test kitabxanası düzgün yüklənmədi.');
      }

      engine = new SpeedTest({
        autoStart: false,
        // Short adaptive profile: fewer samples and smaller maximum transfers.
        measurements: [
          { type: 'latency', numPackets: 1 },
          { type: 'download', bytes: 1e5, count: 1, bypassMinDuration: true },
          { type: 'latency', numPackets: 8 },
          { type: 'download', bytes: 1e6, count: 3 },
          { type: 'upload', bytes: 1e6, count: 3 },
          { type: 'download', bytes: 1e7, count: 2 },
          { type: 'upload', bytes: 1e7, count: 2 }
        ],
        measureDownloadLoadedLatency: false,
        measureUploadLoadedLatency: false,
        bandwidthFinishRequestDuration: 600,
        abortTestDuration: 25000
      });
      engine.onResultsChange = ({ type }) => {
        const labels = {
          latency: 'Ping ölçülür…',
          download: 'Download ölçülür…',
          upload: 'Upload ölçülür…',
          packetLoss: 'Packet loss yoxlanılır…'
        };
        const progress = { latency: 20, download: 48, upload: 78, packetLoss: 90 };
        $('phase').textContent = '● ' + (labels[type] || 'Nəticələr hesablanır…');
        liveType = type;
        updateLiveDial(type);
        setProgress(progress[type] || 35);
      };

      let liveType = 'latency';
      const livePoll = setInterval(() => {
        if (!running || finishHandled) { clearInterval(livePoll); return; }
        updateLiveDial(liveType);
      }, 250);
      function updateLiveDial(type) {
        const results = engine && engine.results;
        if (!results) return;
        const safe = fn => { try { const v = fn(); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch { return null; } };
        if (type === 'download') {
          const bps = safe(() => results.getDownloadBandwidth());
          if (bps !== null) setDial('YÜKLƏMƏ', bps / 1e6, 'Mbps');
        } else if (type === 'upload') {
          const bps = safe(() => results.getUploadBandwidth());
          if (bps !== null) setDial('GÖNDƏRMƏ', bps / 1e6, 'Mbps');
        } else if (type === 'latency') {
          const ms = safe(() => results.getUnloadedLatency());
          if (ms !== null) setDial('PING', ms, 'ms', 300);
        }
      }

      engine.onError = (error, status) => {
        console.warn('NetSpeed measurement warning:', error, status);
      };

      engine.onFinish = results => {
        if (finishHandled) return;
        finishHandled = true;
        if (testTimer) clearTimeout(testTimer);
        testTimer = null;
        const read = getter => {
          try {
            const value = getter();
            return typeof value === 'number' && Number.isFinite(value) ? value : null;
          } catch {
            return null;
          }
        };

        const downBps = read(() => results.getDownloadBandwidth());
        const upBps = read(() => results.getUploadBandwidth());
        const ping = read(() => results.getUnloadedLatency());
        const jitter = read(() => results.getUnloadedJitter());
        const packetLoss = read(() => results.getPacketLoss());

        const down = downBps === null ? null : downBps / 1e6;
        const up = upBps === null ? null : upBps / 1e6;
        const lossPercent = packetLoss === null ? null : packetLoss * 100;

        setMetric('download', down, 2);
        syncMeasuredSpeed();
        setMetric('upload', up, 2);
        setMetric('ping', ping, 1);
        setMetric('jitter', jitter, 1);
        setMetric('loss', lossPercent, 2);
        renderGaming();
        calculateDownloadTime();

        const hasCoreResult = down !== null || up !== null || ping !== null;
        setProgress(hasCoreResult ? 100 : 0);
        if (!hasCoreResult) {
          $('error').textContent = 'Serverdən ölçmə nəticəsi alınmadı. Bir qədər sonra yenidən cəhd edin.';
          setDial('TEST ALINMADI', null, 'Mbps');
          setStatus('Nəticə alınmadı', 'Ölçmə uğursuz oldu', 'Server cavab vermədi və ya ölçmə bloklandı.');
        } else {
          if (down !== null) setDial('YÜKLƏMƏ', down, 'Mbps');
          else if (up !== null) setDial('GÖNDƏRMƏ', up, 'Mbps');
          else setDial('PING', ping, 'ms', 300);
          setStatus('Test tamamlandı', 'Ölçmə bitdi', 'Nəticələr bu brauzerdə tarixçəyə əlavə edildi.');
          showVerdict(down, ping);
        }
        document.querySelector('.dial').classList.remove('is-running');
        $('start').disabled = false;
        setStartLabel('Testi yenidən başlat');
        running = false;

        if (hasCoreResult) {
          trackEvent('speed_test_completed', {
            download_mbps: down === null ? undefined : Math.round(down * 100) / 100,
            upload_mbps: up === null ? undefined : Math.round(up * 100) / 100,
            ping_ms: ping === null ? undefined : Math.round(ping * 10) / 10,
            jitter_ms: jitter === null ? undefined : Math.round(jitter * 10) / 10
          });
          trackEvent('game_ping_checked', { measured_ping_ms: ping === null ? undefined : Math.round(ping * 10) / 10, games_compared: gameServerReferences.length });
          const items = readHistory();
          items.unshift({
            down: down === null ? '—' : down.toFixed(1),
            up: up === null ? '—' : up.toFixed(1),
            ping: ping === null ? '—' : ping.toFixed(0),
            date: new Date().toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' })
          });
          try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 12))); } catch {}
          renderHistory();
        }
      };

      engine.play();
    } catch (error) {
      console.error('NetSpeed failed to start:', error);
      if (finishHandled) return;
      finishHandled = true;
      if (testTimer) clearTimeout(testTimer);
      testTimer = null;
      $('error').textContent = 'Speed Test kitabxanası yüklənmədi və ya bağlantı bloklandı. İnterneti yoxlayın və səhifəni yeniləyin.';
      setProgress(0);
      setDial('TEST ALINMADI', null, 'Mbps');
      document.querySelector('.dial').classList.remove('is-running');
      setStatus('Xəta baş verdi', 'Test başlatmaq mümkün olmadı', 'İnternet bağlantısını yoxlayıb yenidən cəhd edin.');
      $('start').disabled = false;
      setStartLabel('Yenidən cəhd et');
      running = false;
    }
  });

  // Sync the measured Download metric into the game download calculator.
  function syncMeasuredSpeed() {
    const input = $('downloadSpeed');
    const metric = $('download');
    if (!input || !metric) return null;

    const raw = metric.childNodes[0]?.textContent?.trim() || '';
    const speed = raw && raw !== '—' ? Number(raw) : NaN;

    if (Number.isFinite(speed) && speed > 0) {
      input.value = speed.toFixed(2);
      input.dataset.source = 'speed-test';
      $('speedSource').textContent = `Avtomatik mənbə: son Speed Test nəticəsi — ${speed.toFixed(2)} Mbps`;
      return speed;
    }

    input.value = '';
    input.dataset.source = '';
    $('speedSource').textContent = 'Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.';
    return null;
  }

  // Estimate download duration using decimal GB and Mbps (1 byte = 8 bits).
  function calculateDownloadTime() {
    const speed = syncMeasuredSpeed();
    const size = Number($('gameSize')?.value);
    const output = $('downloadTime');
    const detail = $('downloadDetail');

    if (!output || !detail) return;

    if (!Number.isFinite(size) || size <= 0) {
      output.textContent = '—';
      detail.textContent = 'Düzgün oyun ölçüsü daxil et.';
      return;
    }

    if (!Number.isFinite(speed) || speed <= 0) {
      output.textContent = '—';
      detail.textContent = 'Download sürətini daxil et və hesabla.';
      return;
    }

    // Apply the same fixed 90% practical efficiency assumption used by the calculator.
    const seconds = (size * 8000) / (speed * 0.90);
    if (!Number.isFinite(seconds) || seconds <= 0) {
      output.textContent = '—';
      detail.textContent = 'Hesablama mümkün olmadı.';
      return;
    }

    const total = Math.round(seconds);
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    const parts = [];
    if (days) parts.push(`${days} gün`);
    if (hours) parts.push(`${hours} saat`);
    if (minutes) parts.push(`${minutes} dəq`);
    if (!days && !hours) parts.push(`${secs} san`);
    output.textContent = parts.join(' ');
    detail.textContent = `${size.toLocaleString('en-US')} GB · ${speed.toFixed(2)} Mbps Download · 90% effektivlik`;
  }

  // Nearest-server reference ping estimates for an Azerbaijan-based connection.
  // The values are fixed reference points for comparison, not live server measurements.
  const gameServerReferences = [
    { id: 'CS2', server: 'Vienna', country: 'Austria', reference: 50 },
    { id: 'Valorant', server: 'Istanbul', country: 'Türkiye', reference: 40 },
    { id: 'LoL', server: 'Istanbul', country: 'Türkiye', reference: 45 },
    { id: 'COD', server: 'Bahrain', country: 'Bahrain', reference: 55 },
    { id: 'Dota2', server: 'Dubai', country: 'UAE', reference: 50 },
    { id: 'Apex', server: 'Bahrain', country: 'Bahrain', reference: 55 }
  ];

  // Typical access latency already included in the route references above.
  const LOCAL_BASELINE_MS = 10;

  function readMetric(id) {
    const raw = $(id)?.childNodes?.[0]?.textContent?.trim();
    if (!raw || raw === '—') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  function currentPing() {
    return readMetric('ping');
  }

  function gamePingQuality(ms) {
    if (ms <= 40) return { label: 'Əla', tone: 'good' };
    if (ms <= 70) return { label: 'Yaxşı', tone: 'good' };
    if (ms <= 100) return { label: 'Orta', tone: 'mid' };
    return { label: 'Zəif', tone: 'bad' };
  }

  function renderGaming() {
    const measured = currentPing();
    const jitter = readMetric('jitter') || 0;
    $('gamingPing').textContent = measured === null ? '— ms' : `${measured.toFixed(1)} ms`;
    $('gamingSummary').textContent = measured === null
      ? 'Əvvəlcə Speed Test et'
      : 'Təxmini oyun ping-i = server marşrutu + bağlantı gecikməsi';

    document.querySelectorAll('.game-card[data-game]').forEach(card => {
      const ref = gameServerReferences.find(item => item.id === card.dataset.game);
      if (!ref) return;

      const result = card.querySelector('.ping-result');
      const status = card.querySelector('.ping-status');
      const genre = card.querySelector('.genre');
      const meta = card.querySelector('.server-meta');

      card.classList.remove('good', 'mid', 'bad');
      genre.textContent = `Ən yaxın server: ${ref.server}, ${ref.country}`;
      meta.textContent = `Server istinad ping-i: ${ref.reference} ms`;

      if (measured === null) {
        result.textContent = '— ms';
        status.textContent = 'Speed Test nəticəsi gözlənilir';
        card.classList.add('mid');
        return;
      }

      // Estimated in-game ping: the route reference from Azerbaijan plus whatever
      // extra latency this connection adds on top of a typical good local link.
      const extra = Math.round(Math.max(0, measured - LOCAL_BASELINE_MS) + jitter);
      const estimate = ref.reference + extra;
      const quality = gamePingQuality(estimate);
      result.textContent = `≈ ${estimate} ms`;
      status.textContent = `${quality.label} · marşrut ${ref.reference} ms + bağlantı ${extra} ms`;
      card.classList.add(quality.tone);
    });
  }

  $('refreshGaming').addEventListener('click', () => {
    renderGaming();
    const ping = currentPing();
    if (ping !== null) trackEvent('game_ping_checked', { measured_ping_ms: Math.round(ping * 10) / 10, games_compared: gameServerReferences.length, trigger: 'manual_refresh' });
  });
  $('gameSelect').addEventListener('change', () => {
    if ($('gameSelect').value !== 'custom') {
      $('gameSize').value = $('gameSelect').value;
    } else {
      $('gameSize').focus();
    }
    calculateDownloadTime();
    trackEvent('download_calculator_used', { input_method: 'preset', game_size_gb: Number($('gameSize').value) || undefined });
  });
  $('gameSize').addEventListener('input', () => {
    $('gameSelect').value = 'custom';
    calculateDownloadTime();
    trackEvent('download_calculator_used', { input_method: 'custom_size', game_size_gb: Number($('gameSize').value) || undefined });
  });

  syncMeasuredSpeed();
  calculateDownloadTime();
  renderGaming();

  // Long footnotes are clamped to two lines with a toggle, so they don't crowd the page.
  document.querySelectorAll('.fineprint:not(#speedSource)').forEach(note => {
    if ((note.textContent || '').trim().length < 140) return;
    note.classList.add('is-clamped');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'more-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Ətraflı';
    toggle.addEventListener('click', () => {
      const open = note.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Gizlət' : 'Ətraflı';
    });
    note.after(toggle);
    // Only offer the toggle when the text is actually cut off at this width/language.
    const sync = () => {
      if (note.classList.contains('is-open')) { toggle.hidden = false; return; }
      toggle.hidden = note.scrollHeight <= note.clientHeight + 2;
    };
    sync();
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(note);
    new MutationObserver(sync).observe(note, { childList: true, characterData: true, subtree: true });
  });

})();
