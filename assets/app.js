(() => {
  const $ = id => document.getElementById(id);
  const trackEvent = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  };
  const HISTORY_KEY = 'netspeed-history-v1';
  const THEME_KEY = 'netspeed-theme-v1';
  let engine = null;
  let running = false;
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
    $('themeText').textContent = light ? 'Dark mode' : 'Light mode';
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
      parse: d => ({ ip: d.ip, country: d.country, city: d.city, isp: (d.org || '').replace(/^AS\d+\s+/, '') })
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
      $('dialLabel').textContent = 'TEST FAILED';
      document.querySelector('.dial').classList.remove('is-running');
      $('dialUnit').textContent = 'PLEASE RETRY';
      setStatus('Ölçmə vaxtı bitdi', 'Test tamamlanmadı', 'Bağlantını yoxlayın və testi yenidən başladın.');
      $('start').disabled = false;
      $('start').textContent = 'YENİDƏN CƏHD ET';
    }, 65000);
    $('error').textContent = '';
    setProgress(5);
    resetMetrics();
    renderGaming();
    syncMeasuredSpeed();
    calculateDownloadTime();
    $('start').disabled = true;
    $('start').textContent = 'TEST İCRA OLUNUR…';
    $('dialLabel').textContent = 'TEST RUNNING';
    document.querySelector('.dial').classList.add('is-running');
    $('dialUnit').textContent = 'PLEASE WAIT';
    setStatus('Serverə qoşuluruq…', 'Bağlantı yoxlanılır', 'Test bitənədək səhifəni açıq saxlayın.');

    try {
      const module = await import('https://esm.sh/@cloudflare/speedtest@1.17.0');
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
        setProgress(progress[type] || 35);
      };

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
          $('dialLabel').textContent = 'TEST FAILED';
          $('dialUnit').textContent = 'PLEASE RETRY';
          setStatus('Nəticə alınmadı', 'Ölçmə uğursuz oldu', 'Server cavab vermədi və ya ölçmə bloklandı.');
        } else {
          $('dialLabel').textContent = 'TEST COMPLETE';
          $('dialUnit').textContent = 'RESULTS SAVED';
          setStatus('Test tamamlandı', 'Ölçmə bitdi', 'Nəticələr bu brauzerdə tarixçəyə əlavə edildi.');
        }
        document.querySelector('.dial').classList.remove('is-running');
        $('start').disabled = false;
        $('start').textContent = 'TESTİ YENİDƏN BAŞLAT ↗';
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
      $('dialLabel').textContent = 'TEST FAILED';
      document.querySelector('.dial').classList.remove('is-running');
      $('dialUnit').textContent = 'PLEASE RETRY';
      setStatus('Xəta baş verdi', 'Test başlatmaq mümkün olmadı', 'İnternet bağlantısını yoxlayıb yenidən cəhd edin.');
      $('start').disabled = false;
      $('start').textContent = 'YENİDƏN CƏHD ET';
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
  // User-requested examples: at 45 ms, VALORANT = +5 vs Istanbul (40 ms),
  // and CS2 = -5 vs Vienna (50 ms).
  const gameServerReferences = [
    { id: 'CS2', server: 'Vienna', country: 'Austria', reference: 50 },
    { id: 'Valorant', server: 'Istanbul', country: 'Türkiye', reference: 40 },
    { id: 'LoL', server: 'Istanbul', country: 'Türkiye', reference: 45 },
    { id: 'COD', server: 'Bahrain', country: 'Bahrain', reference: 55 },
    { id: 'Dota2', server: 'Dubai', country: 'UAE', reference: 50 },
    { id: 'Apex', server: 'Bahrain', country: 'Bahrain', reference: 55 }
  ];

  function currentPing() {
    const pingElement = $('ping');
    const raw = pingElement?.childNodes?.[0]?.textContent?.trim();
    if (!raw || raw === '—') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  function renderGaming() {
    const measured = currentPing();
    $('gamingPing').textContent = measured === null ? '— ms' : `${measured.toFixed(1)} ms`;
    $('gamingSummary').textContent = measured === null
      ? 'Əvvəlcə Speed Test et'
      : 'Fərq = ölçülən ping − ən yaxın serverin istinad ping-i';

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

      // Positive means measured ping is above the nearest-server reference.
      // Negative means measured ping is below the nearest-server reference.
      const delta = Math.round(measured - ref.reference);
      result.textContent = `${delta > 0 ? '+' : ''}${delta} ms`;
      status.textContent = `Ölçülən: ${measured.toFixed(1)} ms · istinad: ${ref.reference} ms`;
      card.classList.add(delta > 5 ? 'bad' : delta < -5 ? 'good' : 'mid');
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

})();
