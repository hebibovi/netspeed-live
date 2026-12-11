// Translations. Static text uses data-t / data-tp attributes; app.js asks NS_I18N.t()
// for dynamic text and re-renders on language change. Placeholders look like {name}.
(() => {
  const D = {
    az: {
      meta_title: 'NetSpeed – İnternet Sürət Testi və Oyun Ping Analizi',
      meta_desc: 'İnternet sürətini, ping və jitter-i pulsuz ölç. Oyun serverlərinə təxmini ping-i gör və oyunun nə qədər vaxta yüklənəcəyini hesabla.',
      light: 'İşıqlı', dark: 'Qaranlıq', to_light: 'İşıqlı rejimə keç', to_dark: 'Qaranlıq rejimə keç',
      h1: 'İnternetin nə qədər sürətlidir?',
      hint: 'Təxminən 10 saniyə çəkir. VPN açıqdırsa, əvvəlcə söndür.',
      go: 'Sürətimi yoxla', again: 'Yenidən yoxla', running: 'Ölçülür…',
      wait: 'Bir neçə saniyə gözlə, səhifəni bağlama.',
      s_ping: 'Ping', s_down: 'Yükləmə', s_up: 'Göndərmə',
      m_latency: 'Ping ölçülür…', m_download: 'Yükləmə ölçülür…', m_upload: 'Göndərmə ölçülür…',
      lbl_down: 'Yükləmə sürətin',
      ph_down: 'yükləmə', ph_up: 'göndərmə', ph_ping: 'ping, ms',
      f_up: 'göndərmə', f_up_s: 'video zəng, fayl göndərmək', f_ping: 'ping', f_ping_s: 'oyunda reaksiya', f_jit: 'jitter', f_jit_s: 'səsin kəsilməsi',
      v1a: 'Çox sürətli internetin var.', v1b: 'Evdə hər kəs eyni anda film izləyə və oyun oynaya bilər.',
      v2a: 'Yaxşı internetin var.', v2b: 'Gündəlik işlər, video və oyun üçün kifayətdir.',
      v3a: 'Orta sürətdir.', v3b: 'Video izləmək olar, böyük yükləmələr isə uzun çəkəcək.',
      v4a: 'İnternetin yavaşdır.', v4b: 'Provayderinlə danışmağa dəyər.',
      faster: ' Əvvəlki ölçmədən {p}% sürətli.', slower: ' Əvvəlki ölçmədən {p}% yavaş.',
      fail_a: 'Nəticə alınmadı.', fail_b: 'İnterneti yoxla və yenidən cəhd et.',
      lib_fail: 'Test yüklənmədi. Səhifəni yeniləyib yenidən cəhd et.',
      acts_h: 'Bununla nə edə bilərsən?', acts_before: 'Testdən sonra hər birinə sadə cavab görəcəksən.', acts_after: 'Son testin nəticəsinə görə:',
      a1: 'Netflix, YouTube 4K', a1s: 'Bir ekranda',
      a2: 'Video zəng', a2s: 'Zoom, WhatsApp, Meet',
      a3: 'Onlayn oyun', a3s: 'CS2, Valorant, Dota 2',
      a4: 'Evdə 4–5 nəfər birlikdə', a4s: 'Hamı eyni anda video izləsə',
      a5: 'Böyük oyun yükləmək', a5s: 'GTA VI kimi 212 GB',
      ok: 'problem olmaz', no: 'çətin olacaq',
      games_h: 'Oyunda gecikmə nə qədər olar?', games_l: 'Bakıdan ən yaxın serverlərə görə, təxmini.',
      games_f: 'Təxmini ping = serverə tipik marşrut + sənin bağlantının əlavə gecikməsi. Bu, oyun serverinə birbaşa ölçmə deyil.',
      server: '{c} serveri', Vienna: 'Vyana', Istanbul: 'İstanbul', Bahrain: 'Bəhreyn', Dubai: 'Dubay',
      g_ok: ', rahat', g_mid: ', oynamaq olar', g_no: ', gecikəcək',
      calc_h: 'Oyun neçə dəqiqəyə düşər?', calc_l: 'Oyunu seç, lazım olsa ölçünü dəyiş.',
      c_game: 'Oyun', c_size: 'Ölçü', gb: 'GB', c_ph: 'məs. 80', c_custom: 'Digər — ölçünü özün yaz',
      c_wait: 'Testdən sonra hesablanacaq', c_bad: 'Ölçünü düzgün yaz',
      c_hm: '{h} saat {m} dəq', c_m: '{m} dəqiqə', c_lt: '1 dəqiqədən az', c_note: 'Təxminən, {d} Mbps sürətinlə',
      calc_f: 'Ölçülər rəsmi yaddaş tələblərinə və mağaza məlumatlarına əsaslanır (dekabr 2026), yeniləmələrlə dəyişə bilər. Real müddət server və disk sürətindən də asılıdır.',
      conn_load: 'Bağlantı yoxlanılır…', conn_fail: 'Bağlantı məlumatını almaq olmadı.',
      conn: 'İnternetə {isp} vasitəsilə qoşulmusan, yerin {place} kimi görünür.', conn_isp: 'naməlum provayder', conn_ip: 'IP ünvanın: {ip}',
      hist_h: 'Əvvəlki ölçmələrin', clear: 'Təmizlə', hist_note: 'Ölçmələr yalnız bu brauzerdə qalır.', hist_empty: 'Hələ ölçməmisən. İlk nəticə burada görünəcək.',
      today: 'bu gün', yesterday: 'dünən',
      ad_label: 'Reklam', privacy: 'Məxfilik siyasəti',
      foot: 'Ölçmə Cloudflare şəbəkəsi üzərindən aparılır. Nəticə cihazdan, Wi-Fi siqnalından və provayderdən asılıdır. IP məlumatı ipwho.is və ipinfo.io xidmətlərindən alınır.'
    },
    ru: {
      meta_title: 'NetSpeed – Тест скорости интернета и анализ игрового пинга',
      meta_desc: 'Бесплатно измерьте скорость интернета, пинг и джиттер. Узнайте примерный пинг до игровых серверов и время загрузки игр.',
      light: 'Светлая', dark: 'Тёмная', to_light: 'Переключить на светлую тему', to_dark: 'Переключить на тёмную тему',
      h1: 'Насколько быстрый у вас интернет?',
      hint: 'Это займёт около 10 секунд. Если включён VPN, сначала отключите его.',
      go: 'Проверить скорость', again: 'Проверить снова', running: 'Измеряем…',
      wait: 'Подождите несколько секунд, не закрывайте страницу.',
      s_ping: 'Пинг', s_down: 'Загрузка', s_up: 'Отдача',
      m_latency: 'Измеряем пинг…', m_download: 'Измеряем загрузку…', m_upload: 'Измеряем отдачу…',
      lbl_down: 'Ваша скорость загрузки',
      ph_down: 'загрузка', ph_up: 'отдача', ph_ping: 'пинг, мс',
      f_up: 'отдача', f_up_s: 'видеозвонки, отправка файлов', f_ping: 'пинг', f_ping_s: 'отклик в играх', f_jit: 'джиттер', f_jit_s: 'обрывы звука',
      v1a: 'У вас очень быстрый интернет.', v1b: 'Дома все могут одновременно смотреть фильмы и играть.',
      v2a: 'У вас хороший интернет.', v2b: 'Хватает для повседневных задач, видео и игр.',
      v3a: 'Средняя скорость.', v3b: 'Видео смотреть можно, но большие загрузки займут время.',
      v4a: 'Интернет медленный.', v4b: 'Стоит поговорить с провайдером.',
      faster: ' На {p}% быстрее прошлого замера.', slower: ' На {p}% медленнее прошлого замера.',
      fail_a: 'Не удалось получить результат.', fail_b: 'Проверьте подключение и попробуйте снова.',
      lib_fail: 'Тест не загрузился. Обновите страницу и попробуйте снова.',
      acts_h: 'Что можно делать с таким интернетом?', acts_before: 'После теста здесь появится простой ответ для каждого пункта.', acts_after: 'По результату последнего теста:',
      a1: 'Netflix, YouTube 4K', a1s: 'На одном экране',
      a2: 'Видеозвонки', a2s: 'Zoom, WhatsApp, Meet',
      a3: 'Онлайн-игры', a3s: 'CS2, Valorant, Dota 2',
      a4: '4–5 человек дома одновременно', a4s: 'Все смотрят видео в одно время',
      a5: 'Скачать большую игру', a5s: 'Например, GTA VI на 212 ГБ',
      ok: 'без проблем', no: 'будет тяжело',
      games_h: 'Какой будет пинг в играх?', games_l: 'Примерно, до ближайших к Баку серверов.',
      games_f: 'Примерный пинг = типичный маршрут до сервера + дополнительная задержка вашего соединения. Это не прямое измерение до игрового сервера.',
      server: 'Сервер: {c}', Vienna: 'Вена', Istanbul: 'Стамбул', Bahrain: 'Бахрейн', Dubai: 'Дубай',
      g_ok: ', комфортно', g_mid: ', играть можно', g_no: ', будут задержки',
      calc_h: 'За сколько скачается игра?', calc_l: 'Выберите игру, при необходимости измените размер.',
      c_game: 'Игра', c_size: 'Размер', gb: 'ГБ', c_ph: 'напр. 80', c_custom: 'Другое — укажите размер',
      c_wait: 'Появится после теста', c_bad: 'Укажите корректный размер',
      c_hm: '{h} ч {m} мин', c_m: '{m} мин', c_lt: 'меньше минуты', c_note: 'Примерно, при скорости {d} Мбит/с',
      calc_f: 'Размеры основаны на официальных требованиях к памяти и данных магазинов (декабрь 2026) и могут меняться с обновлениями. Реальное время зависит и от скорости сервера и диска.',
      conn_load: 'Проверяем соединение…', conn_fail: 'Не удалось получить данные о подключении.',
      conn: 'Вы подключены через {isp}, местоположение определяется как {place}.', conn_isp: 'неизвестного провайдера', conn_ip: 'Ваш IP: {ip}',
      hist_h: 'Ваши прошлые замеры', clear: 'Очистить', hist_note: 'Замеры хранятся только в этом браузере.', hist_empty: 'Замеров пока нет. Первый результат появится здесь.',
      today: 'сегодня', yesterday: 'вчера',
      ad_label: 'Реклама', privacy: 'Политика конфиденциальности',
      foot: 'Измерение выполняется через сеть Cloudflare. Результат зависит от устройства, сигнала Wi-Fi и провайдера. Данные об IP предоставляют ipwho.is и ipinfo.io.'
    },
    en: {
      meta_title: 'NetSpeed – Internet Speed Test & Gaming Ping Analyzer',
      meta_desc: 'Test your internet speed, ping and jitter for free. See estimated ping to game servers and how long games take to download.',
      light: 'Light', dark: 'Dark', to_light: 'Switch to light mode', to_dark: 'Switch to dark mode',
      h1: 'How fast is your internet?',
      hint: 'Takes about 10 seconds. If you use a VPN, turn it off first.',
      go: 'Check my speed', again: 'Test again', running: 'Measuring…',
      wait: 'Give it a few seconds and keep this page open.',
      s_ping: 'Ping', s_down: 'Download', s_up: 'Upload',
      m_latency: 'Measuring ping…', m_download: 'Measuring download…', m_upload: 'Measuring upload…',
      lbl_down: 'Your download speed',
      ph_down: 'download', ph_up: 'upload', ph_ping: 'ping, ms',
      f_up: 'upload', f_up_s: 'video calls, sending files', f_ping: 'ping', f_ping_s: 'reaction in games', f_jit: 'jitter', f_jit_s: 'choppy audio',
      v1a: 'Your internet is very fast.', v1b: 'Everyone at home can stream and game at the same time.',
      v2a: 'Your internet is good.', v2b: 'Enough for everyday tasks, video and gaming.',
      v3a: 'Average speed.', v3b: 'Video is fine, but big downloads will take a while.',
      v4a: 'Your internet is slow.', v4b: 'It may be worth talking to your provider.',
      faster: ' {p}% faster than last time.', slower: ' {p}% slower than last time.',
      fail_a: 'Couldn’t get a result.', fail_b: 'Check your connection and try again.',
      lib_fail: 'The test didn’t load. Refresh the page and try again.',
      acts_h: 'What can you do with this connection?', acts_before: 'Run the test to get a plain answer for each.', acts_after: 'Based on your last test:',
      a1: 'Netflix, YouTube 4K', a1s: 'On one screen',
      a2: 'Video calls', a2s: 'Zoom, WhatsApp, Meet',
      a3: 'Online gaming', a3s: 'CS2, Valorant, Dota 2',
      a4: '4–5 people at home at once', a4s: 'Everyone streaming at the same time',
      a5: 'Downloading a big game', a5s: 'Like GTA VI, 212 GB',
      ok: 'no problem', no: 'will struggle',
      games_h: 'What ping will you get in games?', games_l: 'Estimated, to the servers nearest Baku.',
      games_f: 'Estimated ping = typical route to the server + your connection’s extra delay. This is not a direct measurement to the game server.',
      server: '{c} server', Vienna: 'Vienna', Istanbul: 'Istanbul', Bahrain: 'Bahrain', Dubai: 'Dubai',
      g_ok: ', smooth', g_mid: ', playable', g_no: ', laggy',
      calc_h: 'How long will a game take to download?', calc_l: 'Pick a game and change the size if needed.',
      c_game: 'Game', c_size: 'Size', gb: 'GB', c_ph: 'e.g. 80', c_custom: 'Other — enter the size',
      c_wait: 'Shown after the test', c_bad: 'Enter a valid size',
      c_hm: '{h} h {m} min', c_m: '{m} min', c_lt: 'under a minute', c_note: 'Roughly, at {d} Mbps',
      calc_f: 'Sizes are based on official storage requirements and store listings (December 2026) and can change with updates. Real time also depends on server and disk speed.',
      conn_load: 'Checking your connection…', conn_fail: 'Couldn’t load connection details.',
      conn: 'You’re connected through {isp}, and your location shows as {place}.', conn_isp: 'an unknown provider', conn_ip: 'Your IP: {ip}',
      hist_h: 'Your earlier tests', clear: 'Clear', hist_note: 'Tests are stored only in this browser.', hist_empty: 'No tests yet. Your first result will show up here.',
      today: 'today', yesterday: 'yesterday',
      ad_label: 'Advertisement', privacy: 'Privacy policy',
      foot: 'Measured over the Cloudflare network. Results depend on your device, Wi-Fi signal and provider. IP details come from ipwho.is and ipinfo.io.'
    }
  };
  const KEY = 'netspeed-language-v1';
  const select = document.getElementById('languageSelect');
  const listeners = [];
  let lang = 'az';
  try { lang = localStorage.getItem(KEY) || 'az'; } catch {}
  if (!D[lang]) lang = 'az';

  const t = (key, vars = {}) => String(D[lang][key] ?? D.az[key] ?? key).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '');

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(el => { const v = t(el.dataset.t); if (el.textContent !== v) el.textContent = v; });
    document.querySelectorAll('[data-tp]').forEach(el => { el.placeholder = t(el.dataset.tp); });
    document.title = t('meta_title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta_desc'));
    listeners.forEach(fn => fn(lang));
  }

  select.value = lang;
  select.addEventListener('change', () => {
    lang = D[select.value] ? select.value : 'az';
    try { localStorage.setItem(KEY, lang); } catch {}
    apply();
  });

  window.NS_I18N = { t, get lang() { return lang; }, onChange: fn => listeners.push(fn), apply };
  apply();
})();
