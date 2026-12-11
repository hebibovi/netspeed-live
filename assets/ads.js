// Google AdSense. Fill these in after AdSense approves the site; while ADS_CLIENT is
// empty nothing is loaded and every ad slot stays hidden.
// Open the page with ?adpreview to see where the slots sit (grey boxes, no real ads).
(() => {
  const ADS_CLIENT = 'ca-pub-6411414150465660';
  const ADS_SLOTS = { left: '7728227333', right: '5102063997', inline: '2834993305', inline2: '2834993305' }; // inline2 reuses the in-content unit between result sections // NetSpeed sol / sag / orta

  const preview = new URLSearchParams(location.search).has('adpreview');
  if (!ADS_CLIENT && !preview) return;

  const slots = [...document.querySelectorAll('.ad[data-slot]')];
  const visible = el => getComputedStyle(el).display !== 'none';
  let scriptLoaded = false;

  if (preview) {
    slots.forEach(el => { el.hidden = false; el.classList.add('preview'); });
    return;
  }

  function fill() {
    for (const el of slots) {
      const id = ADS_SLOTS[el.dataset.slot];
      if (!id || el.dataset.filled) continue;
      el.hidden = false;
      if (!visible(el)) { el.hidden = true; continue; } // side rails only fit on wide screens
      const ins = el.querySelector('ins');
      ins.dataset.adClient = ADS_CLIENT;
      ins.dataset.adSlot = id;
      el.dataset.filled = '1';
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }

  // Ads use bandwidth and would lower the measured speed, so they never start loading
  // while a test is running; a pending load waits for the test to finish.
  function load() {
    if (window.NS_TEST_RUNNING) return;
    if (!scriptLoaded) {
      scriptLoaded = true;
      const s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADS_CLIENT);
      // Blocked by an ad blocker or the network: drop the empty slots entirely.
      s.onerror = () => slots.forEach(el => { el.hidden = true; });
      document.head.appendChild(s);
    }
    fill();
  }

  const start = () => setTimeout(load, 1500);
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
  // The results section is revealed right after the test ends, so wait a moment for it to be visible.
  window.addEventListener('netspeed:test', e => { if (!e.detail.running) setTimeout(load, 1500); });
  // A window widened later may now have room for the side rails.
  matchMedia('(min-width: 1700px)').addEventListener?.('change', () => { if (scriptLoaded) load(); });
})();
