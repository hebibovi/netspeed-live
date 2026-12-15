// Translations. Static text uses data-t / data-tp attributes; app.js asks NS_I18N.t()
// for dynamic text and re-renders on language change. Placeholders look like {name}.
(() => {
  const D = {
    az: {
      meta_title: 'İnternet Sürət Testi – Sürətini və Ping-i Yoxla | NetSpeed',
      meta_desc: 'Pulsuz internet sürət testi: 10 saniyəyə yükləmə və göndərmə sürətini, ping və jitter-i yoxla. Oyunlarda gecikməni və oyunun neçə dəqiqəyə yüklənəcəyini gör.',
      light: 'İşıqlı', dark: 'Qaranlıq', to_light: 'İşıqlı rejimə keç', to_dark: 'Qaranlıq rejimə keç',
      h1: 'İnternet sürəti testi',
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
      calc_h: 'Oyun neçə dəqiqəyə yüklənər?', calc_l: 'Oyunu seç, lazım olsa ölçünü dəyiş.',
      c_game: 'Oyun', c_size: 'Ölçü', gb: 'GB', c_ph: 'məs. 80', c_custom: '+ Öz ölçün',
      c_wait: 'Testdən sonra hesablanacaq', c_bad: 'Ölçünü düzgün yaz',
      c_hm: '{h} saat {m} dəq', c_m: '{m} dəqiqə', c_lt: '1 dəqiqədən az', c_note: 'Təxminən, {d} Mbps sürətinlə',
      calc_f: 'Ölçülər rəsmi yaddaş tələblərinə və mağaza məlumatlarına əsaslanır (dekabr 2026), yeniləmələrlə dəyişə bilər. Real müddət server və disk sürətindən də asılıdır.',
      conn_load: 'Bağlantı yoxlanılır…', conn_fail: 'Bağlantı məlumatını almaq olmadı.',
      conn: 'İnternetə {isp} vasitəsilə qoşulmusan, yerin {place} kimi görünür.', conn_isp: 'naməlum provayder', conn_ip: 'IP ünvanın: {ip}',
      hist_h: 'Əvvəlki ölçmələrin', clear: 'Təmizlə', hist_note: 'Ölçmələr yalnız bu brauzerdə qalır.', hist_empty: 'Hələ ölçməmisən. İlk nəticə burada görünəcək.',
      today: 'bu gün', yesterday: 'dünən',
      faq_h: "Tez-tez verilən suallar",
      fq1: "İnternet sürəti necə ölçülür?", fa1: "Test başladıqda brauzer Cloudflare serverləri ilə məlumat mübadiləsi aparır. Ping serverin cavab vermə müddətini, yükləmə və göndərmə sürəti isə bir saniyədə ötürülən məlumatın həcmini (Mbps) göstərir. Test təxminən 10 saniyə davam edir və heç bir proqramın quraşdırılmasını tələb etmir.",
      fq2: "Hansı internet sürəti yaxşı hesab olunur?", fa2: "Bir istifadəçinin video izləməsi və video zənglər üçün 10–25 Mbps kifayətdir. 4K keyfiyyətli video üçün təxminən 25 Mbps tələb olunur. Bir neçə nəfərin eyni vaxtda istifadə etdiyi evlər üçün 100 Mbps və daha yüksək sürət tövsiyə olunur. Böyük həcmli oyunların sürətli yüklənməsi üçün 200 Mbps-dən yuxarı sürət nəzərəçarpacaq fərq yaradır.",
      fq3: "Ping nədir və onlayn oyunlar üçün hansı göstərici uyğundur?", fa3: "Ping məlumatın serverə çatıb geri qayıtması üçün tələb olunan müddətdir. Onlayn oyunlarda 40 ms-dən aşağı göstərici əla, 40–60 ms yaxşı, 60–100 ms isə qənaətbəxş hesab olunur. 100 ms-dən yuxarı gecikmə oyun zamanı hiss edilir. Oyundakı ping həm internet bağlantısından, həm də oyun serverinin yerləşdiyi məsafədən asılıdır.",
      fq4: "Jitter nədir?", fa4: "Jitter ping göstəricisinin sabitliyini ifadə edir. 5 ms-dən aşağı jitter normal hesab olunur. Yüksək jitter video zənglər zamanı səsin kəsilməsinə, onlayn oyunlarda isə gözlənilməz gecikmələrə səbəb olur.",
      fq5: "Nəticə niyə provayderin təqdim etdiyi sürətdən aşağıdır?", fa5: "Bunun əsas səbəbləri zəif Wi-Fi siqnalı, köhnə router, arxa planda davam edən yükləmələr və ya aktiv VPN ola bilər. Dəqiq nəticə əldə etmək üçün cihazı kabel vasitəsilə qoşmaq və ya routerə yaxınlaşmaq, digər yükləmələri dayandırmaq və testi bir neçə dəfə təkrarlamaq tövsiyə olunur. Sürət davamlı olaraq aşağı qalarsa, internet provayderinə müraciət etmək lazımdır.",
      fq7: "100 Mbps sürət kifayətdirmi?", fa7: "Əksər evlər üçün bəli. 100 Mbps 3–4 nəfərin eyni vaxtda 4K video izləməsi, video zəng etməsi və onlayn oyun oynaması üçün kifayətdir. 100 GB həcmində oyun bu sürətlə təxminən 2–2,5 saata yüklənir. Çox sayda cihaz və ya tez-tez böyük fayl yükləmə varsa, 200–500 Mbps daha rahatdır.",
      fq8: "Yükləmə və göndərmə sürəti arasında fərq nədir?", fa8: "Yükləmə sürəti internetdən cihaza gələn məlumatın sürətidir: video izləmək, sayt açmaq və oyun yükləmək ondan asılıdır. Göndərmə sürəti cihazdan internetə gedən məlumatın sürətidir: video zəng, canlı yayım və buluda fayl yükləmək ondan asılıdır. Əksər tariflərdə göndərmə sürəti yükləmədən aşağı olur.",
      fq9: "Ən dəqiq nəticə üçün testi necə etmək lazımdır?", fa9: "Mümkünsə cihazı routerə kabel ilə qoşun, Wi-Fi istifadə edirsinizsə routerə yaxın olun. VPN-i söndürün, digər yükləmə və videoları dayandırın. Testi günün müxtəlif vaxtlarında 2–3 dəfə təkrarlayın: axşam saatlarında şəbəkə daha çox yüklənir və sürət aşağı düşə bilər.",
      fq6: "Wi-Fi sürətini necə artırmaq olar?", fa6: "Routerin evin mərkəzi hissəsində, divar və metal əşyalardan uzaq yerləşdirilməsi tövsiyə olunur. Mümkün olduqda 5 GHz şəbəkəsinə qoşulmaq məqsədəuyğundur, çünki bu şəbəkə qısa məsafədə daha yüksək sürət təmin edir. Routeri vaxtaşırı yenidən başlatmaq və proqram təminatını yeniləmək lazımdır. Böyük evlərdə mesh sistem və ya əlavə router istifadəsi əlaqənin keyfiyyətini yaxşılaşdırır.",
      disp1: 'Bir toxunuş.', disp2: 'On saniyə.', lede: 'İnternetin oyun, video və zənglər üçün bəs edirmi? Yükləmə, göndərmə sürətini və ping-i pulsuz ölç, cavabı dərhal al.', share: 'Paylaş', copied: 'Kopyalandı', share_txt: 'İnternet sürətim: yükləmə {d} Mbps, göndərmə {u} Mbps, ping {p} ms. Sən də yoxla:',
      start: 'Testi başlat', go_meta: 'Təxminən 10 saniyə çəkir', vpn: 'VPN açıqdırsa, əvvəlcə söndür.',
      k_jit: 'Jitter', cancel: 'Dayandır', cancelled: 'Test dayandırıldı.', res_h: 'Nəticə', cue: 'Bu nə deməkdir?',
      done_sr: 'Test bitdi. Yükləmə {d} Mbps, göndərmə {u} Mbps, ping {p} ms, jitter {j} ms.',
      vd1: '4K ailə üçün rahat — evdə hamıya çatır.', vd2: '4K film və video zənglər üçün rahat.', vd3: 'HD video və iş üçün yetərlidir.', vd4: 'Yalnız sadə istifadə üçün.',
      vu1: 'Canlı yayım və böyük faylları rahat göndərir.', vu2: 'Video zəng və bulud yükləməsi üçün yaxşı.', vu3: 'Böyük faylları göndərmək yavaş olacaq.',
      vp1: 'Rəqabətli oyun üçün əla reaksiya.', vp2: 'Oyun və zənglər üçün yaxşı.', vp3: 'Gündəlik iş üçün normal.', vp4: 'Oyunda gecikmə hiss olunacaq.',
      vj1: 'Sabit bağlantı — səs qırılmır.', vj2: 'Kiçik dalğalanma, hiss olunmur.', vj3: 'Zənglərdə qırılma ola bilər.',
      caps_l: 'Ölçdüyümüz sürətə görə gündəlik işlər üçün sadə qiymət.',
      st_g: 'Rahat', st_m: 'Orta', st_b: 'Çətin', gs_g: 'Yaxşı', gs_m: 'Orta', gs_b: 'Zəif',
      c1n: 'Netflix / YouTube 4K', c1a: 'Bir ekranda 4K axın', c1g: 'Bir neçə ekranda belə donmadan baxılır.', c1m: 'Bir ekranda olar, keyfiyyət bəzən düşə bilər.', c1b: '4K əvəzinə HD seçmək daha yaxşıdır.',
      c2n: 'Video zəng', c2a: 'Zoom, WhatsApp, Meet', c2g: 'Görüntü aydın, səs gecikmədən gedir.', c2m: 'Səs yaxşı, görüntü bəzən bulanıqlaşar.', c2b: 'Kameranı söndürmək lazım ola bilər.',
      c3n: 'Onlayn oyun', c3a: 'CS2, Valorant, Dota 2', c3g: 'Reaksiya sürətli, gecikmə hiss olunmur.', c3m: 'Oynamaq olar, rəqabətli matçda çətin.', c3b: 'Gecikmə hiss olunacaq.',
      c4n: 'Evdə 4–5 nəfər', c4a: 'Eyni anda video, zəng, oyun', c4g: 'Hamı eyni anda rahat istifadə edə bilər.', c4m: 'Eyni anda 4K və böyük yükləmə olsa, yavaşıyar.', c4b: 'Eyni anda 2–3 cihazdan çoxu çətin olacaq.',
      c5n: 'Böyük oyun yükləmək', c5a: '100 GB və daha çox', c5w: '100 GB təxminən {t} çəkəcək.',
      c6n: 'Canlı yayım', c6a: 'Twitch, YouTube Live, 1080p', c6g: '1080p yayım stabil gedəcək.', c6m: '720p yayım daha stabil olar.', c6b: 'Yayım üçün göndərmə sürəti zəifdir.',
      games_l2: 'Ən yaxın oyun serverlərinə təxmini ping. 60 ms-ə qədər — yaxşı, 100 ms-dən çox — zəif.',
      calc_l2: 'Oyunu seç və ya ölçünü özün yaz — sənin sürətinlə nə qədər çəkəcəyini hesablayaq.',
      calc_sub: '{gb} GB · {d} Mbps sürətinlə', cmp_me: 'Sənin sürətin', c_err: '1–5000 GB arası rəqəm yaz.',
      u_s: 'san', u_m: 'dəq', u_h: 'saat',
      hist_l: 'Son {n} ölçmənin yükləmə sürəti, Mbps.', now: 'İndi', avg: 'Orta {v}',
      hist_same: 'Bu ölçmə son ölçmələrin [ortası ilə eynidir].', hist_up: 'Bu ölçmə son ölçmələrin ortasından [{p}% yüksəkdir].', hist_down: 'Bu ölçmə son ölçmələrin ortasından [{p}% aşağıdır].',
      guide: 'Provayder seçimi', ad_label: 'Reklam', privacy: 'Məxfilik siyasəti', madeby: 'Müəllif: Ismayil Habibov',
      foot: 'Ölçmə Cloudflare şəbəkəsi üzərindən aparılır. Nəticə cihazdan, Wi-Fi siqnalından və provayderdən asılıdır. IP məlumatı ipwho.is və ipinfo.io xidmətlərindən alınır.'
    },
    ru: {
      meta_title: 'Тест скорости интернета – проверить скорость и пинг | NetSpeed',
      meta_desc: 'Бесплатно измерьте скорость интернета, пинг и джиттер. Узнайте примерный пинг до игровых серверов и время загрузки игр.',
      light: 'Светлая', dark: 'Тёмная', to_light: 'Переключить на светлую тему', to_dark: 'Переключить на тёмную тему',
      h1: 'Тест скорости интернета',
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
      c_game: 'Игра', c_size: 'Размер', gb: 'ГБ', c_ph: 'напр. 80', c_custom: '+ Свой размер',
      c_wait: 'Появится после теста', c_bad: 'Укажите корректный размер',
      c_hm: '{h} ч {m} мин', c_m: '{m} мин', c_lt: 'меньше минуты', c_note: 'Примерно, при скорости {d} Мбит/с',
      calc_f: 'Размеры основаны на официальных требованиях к памяти и данных магазинов (декабрь 2026) и могут меняться с обновлениями. Реальное время зависит и от скорости сервера и диска.',
      conn_load: 'Проверяем соединение…', conn_fail: 'Не удалось получить данные о подключении.',
      conn: 'Вы подключены через {isp}, местоположение определяется как {place}.', conn_isp: 'неизвестного провайдера', conn_ip: 'Ваш IP: {ip}',
      hist_h: 'Ваши прошлые замеры', clear: 'Очистить', hist_note: 'Замеры хранятся только в этом браузере.', hist_empty: 'Замеров пока нет. Первый результат появится здесь.',
      today: 'сегодня', yesterday: 'вчера',
      faq_h: "Частые вопросы",
      fq1: "Как измеряется скорость интернета?", fa1: "При запуске теста браузер обменивается данными с серверами Cloudflare. Пинг показывает время отклика сервера, а скорость загрузки и отдачи — объём данных, передаваемых за одну секунду (Мбит/с). Тест длится около 10 секунд и не требует установки программ.",
      fq2: "Какая скорость интернета считается хорошей?", fa2: "Для просмотра видео и видеозвонков одному пользователю достаточно 10–25 Мбит/с. Для видео в качестве 4K требуется около 25 Мбит/с. Для домов, где интернетом одновременно пользуются несколько человек, рекомендуется скорость от 100 Мбит/с. Для быстрой загрузки крупных игр заметную разницу даёт скорость выше 200 Мбит/с.",
      fq3: "Что такое пинг и какой пинг нужен для онлайн-игр?", fa3: "Пинг — это время, необходимое для передачи данных до сервера и обратно. В онлайн-играх пинг ниже 40 мс считается отличным, 40–60 мс — хорошим, 60–100 мс — приемлемым. При пинге выше 100 мс задержка становится заметной. Пинг в игре зависит как от интернет-соединения, так и от удалённости игрового сервера.",
      fq4: "Что такое джиттер?", fa4: "Джиттер характеризует стабильность пинга. Нормальным считается значение ниже 5 мс. Высокий джиттер приводит к прерыванию звука во время видеозвонков и к внезапным задержкам в онлайн-играх.",
      fq5: "Почему результат ниже скорости, заявленной провайдером?", fa5: "Основными причинами могут быть слабый сигнал Wi-Fi, устаревший роутер, фоновые загрузки или включённый VPN. Для получения точного результата рекомендуется подключить устройство кабелем или расположиться ближе к роутеру, остановить другие загрузки и повторить тест несколько раз. Если скорость остаётся низкой, следует обратиться к провайдеру.",
      fq7: "Достаточно ли 100 Мбит/с?", fa7: "Для большинства домов — да. 100 Мбит/с хватает, чтобы 3–4 человека одновременно смотрели видео в 4K, общались по видеосвязи и играли онлайн. Игра на 100 ГБ на такой скорости скачается примерно за 2–2,5 часа. Если устройств много или вы часто скачиваете большие файлы, удобнее 200–500 Мбит/с.",
      fq8: "Чем отличается скорость загрузки от скорости отдачи?", fa8: "Скорость загрузки — это скорость данных из интернета на устройство: от неё зависят видео, открытие сайтов и скачивание игр. Скорость отдачи — это скорость данных с устройства в интернет: от неё зависят видеозвонки, стримы и загрузка файлов в облако. В большинстве тарифов отдача ниже загрузки.",
      fq9: "Как пройти тест, чтобы результат был точнее?", fa9: "По возможности подключите устройство к роутеру кабелем, а при Wi-Fi находитесь рядом с роутером. Отключите VPN, остановите другие загрузки и видео. Повторите тест 2–3 раза в разное время дня: вечером сеть загружена сильнее и скорость может падать.",
      fq6: "Как увеличить скорость Wi-Fi?", fa6: "Роутер рекомендуется установить в центральной части помещения, вдали от стен и металлических предметов. По возможности следует подключаться к сети 5 ГГц, так как на небольшом расстоянии она обеспечивает более высокую скорость. Также рекомендуется периодически перезагружать роутер и обновлять его прошивку. В больших помещениях качество связи улучшает mesh-система или дополнительный роутер.",
      disp1: 'Одно касание.', disp2: 'Десять секунд.', share: 'Поделиться', copied: 'Скопировано', share_txt: 'Моя скорость интернета: загрузка {d} Мбит/с, отдача {u} Мбит/с, пинг {p} мс. Проверьте свою:', lede: 'Хватает ли вашего интернета для игр, видео и звонков? Бесплатно измерьте загрузку, отдачу и пинг и сразу получите ответ.',
      start: 'Начать тест', go_meta: 'Займёт около 10 секунд', vpn: 'Если включён VPN, сначала отключите его.',
      k_jit: 'Джиттер', cancel: 'Остановить', cancelled: 'Тест остановлен.', res_h: 'Результат', cue: 'Что это значит?',
      done_sr: 'Тест завершён. Загрузка {d} Mbps, отдача {u} Mbps, пинг {p} ms, джиттер {j} ms.',
      vd1: 'Хватит на 4K для всей семьи.', vd2: 'Комфортно для 4K-фильмов и видеозвонков.', vd3: 'Достаточно для HD-видео и работы.', vd4: 'Только для простых задач.',
      vu1: 'Легко потянет стримы и отправку больших файлов.', vu2: 'Хорошо для видеозвонков и облака.', vu3: 'Большие файлы будут отправляться медленно.',
      vp1: 'Отличный отклик для соревновательных игр.', vp2: 'Хорошо для игр и звонков.', vp3: 'Нормально для повседневных задач.', vp4: 'В играх будет заметна задержка.',
      vj1: 'Стабильное соединение — звук не прерывается.', vj2: 'Небольшие колебания, незаметно.', vj3: 'В звонках возможны обрывы.',
      caps_l: 'Простая оценка повседневных задач по измеренной скорости.',
      st_g: 'Комфортно', st_m: 'Средне', st_b: 'Тяжело', gs_g: 'Хорошо', gs_m: 'Средне', gs_b: 'Плохо',
      c1n: 'Netflix / YouTube 4K', c1a: '4K на одном экране', c1g: 'Без зависаний даже на нескольких экранах.', c1m: 'На одном экране можно, качество иногда падает.', c1b: 'Лучше выбрать HD вместо 4K.',
      c2n: 'Видеозвонки', c2a: 'Zoom, WhatsApp, Meet', c2g: 'Чёткая картинка, звук без задержек.', c2m: 'Звук хороший, картинка иногда размывается.', c2b: 'Возможно, придётся выключить камеру.',
      c3n: 'Онлайн-игры', c3a: 'CS2, Valorant, Dota 2', c3g: 'Быстрый отклик, задержки не заметны.', c3m: 'Играть можно, в рейтинговых матчах тяжело.', c3b: 'Задержка будет заметна.',
      c4n: '4–5 человек дома', c4a: 'Видео, звонки и игры одновременно', c4g: 'Всем хватит одновременно.', c4m: 'При 4K и большой загрузке одновременно замедлится.', c4b: 'Больше 2–3 устройств одновременно будет тяжело.',
      c5n: 'Скачать большую игру', c5a: '100 ГБ и больше', c5w: '100 ГБ скачаются примерно за {t}.',
      c6n: 'Стриминг', c6a: 'Twitch, YouTube Live, 1080p', c6g: 'Стрим в 1080p пойдёт стабильно.', c6m: 'Стабильнее будет в 720p.', c6b: 'Для стрима не хватает скорости отдачи.',
      games_l2: 'Примерный пинг до ближайших игровых серверов. До 60 мс — хорошо, больше 100 мс — плохо.',
      calc_l2: 'Выберите игру или введите размер — посчитаем время загрузки на вашей скорости.',
      calc_sub: '{gb} ГБ · при {d} Mbps', cmp_me: 'Ваша скорость', c_err: 'Введите число от 1 до 5000 ГБ.',
      u_s: 'с', u_m: 'мин', u_h: 'ч',
      hist_l: 'Скорость загрузки последних {n} замеров, Mbps.', now: 'Сейчас', avg: 'Сред. {v}',
      hist_same: 'Этот замер [совпадает со средним] за последние замеры.', hist_up: 'Этот замер [на {p}% выше] среднего за последние замеры.', hist_down: 'Этот замер [на {p}% ниже] среднего за последние замеры.',
      guide: 'Выбор провайдера', ad_label: 'Реклама', privacy: 'Политика конфиденциальности', madeby: 'Автор: Ismayil Habibov',
      foot: 'Измерение выполняется через сеть Cloudflare. Результат зависит от устройства, сигнала Wi-Fi и провайдера. Данные об IP предоставляют ipwho.is и ipinfo.io.'
    },
    en: {
      meta_title: 'Internet Speed Test – Check Your Speed and Ping | NetSpeed',
      meta_desc: 'Test your internet speed, ping and jitter for free. See estimated ping to game servers and how long games take to download.',
      light: 'Light', dark: 'Dark', to_light: 'Switch to light mode', to_dark: 'Switch to dark mode',
      h1: 'Internet speed test',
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
      c_game: 'Game', c_size: 'Size', gb: 'GB', c_ph: 'e.g. 80', c_custom: '+ Custom size',
      c_wait: 'Shown after the test', c_bad: 'Enter a valid size',
      c_hm: '{h} h {m} min', c_m: '{m} min', c_lt: 'under a minute', c_note: 'Roughly, at {d} Mbps',
      calc_f: 'Sizes are based on official storage requirements and store listings (December 2026) and can change with updates. Real time also depends on server and disk speed.',
      conn_load: 'Checking your connection…', conn_fail: 'Couldn’t load connection details.',
      conn: 'You’re connected through {isp}, and your location shows as {place}.', conn_isp: 'an unknown provider', conn_ip: 'Your IP: {ip}',
      hist_h: 'Your earlier tests', clear: 'Clear', hist_note: 'Tests are stored only in this browser.', hist_empty: 'No tests yet. Your first result will show up here.',
      today: 'today', yesterday: 'yesterday',
      faq_h: "Frequently asked questions",
      fq1: "How is internet speed measured?", fa1: "When the test starts, the browser exchanges data with Cloudflare servers. Ping indicates the server's response time, while download and upload speed indicate the amount of data transferred per second (Mbps). The test takes approximately 10 seconds and requires no software installation.",
      fq2: "What internet speed is considered good?", fa2: "For a single user streaming video and making video calls, 10–25 Mbps is sufficient. 4K video requires approximately 25 Mbps. For households where several people are online at the same time, 100 Mbps or higher is recommended. For downloading large games quickly, speeds above 200 Mbps make a noticeable difference.",
      fq3: "What is ping, and what ping is suitable for online gaming?", fa3: "Ping is the time required for data to travel to a server and back. In online games, a ping below 40 ms is considered excellent, 40–60 ms good, and 60–100 ms acceptable. Above 100 ms, the delay becomes noticeable. In-game ping depends on both the internet connection and the distance to the game server.",
      fq4: "What is jitter?", fa4: "Jitter measures the stability of ping. A jitter value below 5 ms is considered normal. High jitter causes audio interruptions during video calls and sudden delays in online games.",
      fq5: "Why is the result lower than the speed advertised by my provider?", fa5: "The most common causes are a weak Wi-Fi signal, an outdated router, background downloads or an active VPN. For an accurate result, it is recommended to connect the device by cable or move closer to the router, pause other downloads and repeat the test several times. If the speed remains low, contact your internet provider.",
      fq7: "Is 100 Mbps fast enough?", fa7: "For most homes, yes. 100 Mbps is enough for 3–4 people to stream 4K video, make video calls and play online at the same time. A 100 GB game downloads in about 2–2.5 hours at this speed. With many devices or frequent large downloads, 200–500 Mbps is more comfortable.",
      fq8: "What is the difference between download and upload speed?", fa8: "Download speed is how fast data comes from the internet to your device: streaming, opening websites and downloading games depend on it. Upload speed is how fast data goes from your device to the internet: video calls, live streaming and cloud backups depend on it. On most plans upload is slower than download.",
      fq9: "How do I get the most accurate result?", fa9: "If you can, connect your device to the router with a cable; on Wi-Fi, stay close to the router. Turn off your VPN and pause other downloads and videos. Repeat the test 2–3 times at different times of day: networks are busier in the evening and speed can drop.",
      fq6: "How can Wi-Fi speed be improved?", fa6: "The router should be placed in a central location, away from walls and metal objects. Where possible, connect to the 5 GHz network, as it provides higher speeds over short distances. It is also recommended to restart the router periodically and keep its firmware up to date. In larger homes, a mesh system or an additional router improves coverage.",
      disp1: 'One tap.', disp2: 'Ten seconds.', lede: 'Is your internet good enough for gaming, video and calls? Measure download, upload and ping for free and get the answer right away.', share: 'Share', copied: 'Copied', share_txt: 'My internet speed: {d} Mbps down, {u} Mbps up, {p} ms ping. Test yours:',
      start: 'Start test', go_meta: 'Takes about 10 seconds', vpn: 'If you use a VPN, turn it off first.',
      k_jit: 'Jitter', cancel: 'Stop', cancelled: 'Test stopped.', res_h: 'Result', cue: 'What does this mean?',
      done_sr: 'Test finished. Download {d} Mbps, upload {u} Mbps, ping {p} ms, jitter {j} ms.',
      vd1: 'Comfortable 4K for the whole family.', vd2: 'Comfortable for 4K films and video calls.', vd3: 'Enough for HD video and work.', vd4: 'Only for basic use.',
      vu1: 'Handles live streaming and big uploads easily.', vu2: 'Good for video calls and cloud backups.', vu3: 'Sending big files will be slow.',
      vp1: 'Excellent response for competitive games.', vp2: 'Good for games and calls.', vp3: 'Fine for everyday use.', vp4: 'You will notice lag in games.',
      vj1: 'Stable connection — no audio drops.', vj2: 'Small variation, not noticeable.', vj3: 'Calls may break up.',
      caps_l: 'A plain rating for everyday tasks, based on your measured speed.',
      st_g: 'Easy', st_m: 'OK', st_b: 'Hard', gs_g: 'Good', gs_m: 'OK', gs_b: 'Poor',
      c1n: 'Netflix / YouTube 4K', c1a: '4K on one screen', c1g: 'Smooth even on several screens.', c1m: 'Fine on one screen, quality may dip.', c1b: 'Better to pick HD instead of 4K.',
      c2n: 'Video calls', c2a: 'Zoom, WhatsApp, Meet', c2g: 'Sharp picture, no audio delay.', c2m: 'Good audio, the picture may blur at times.', c2b: 'You may need to turn the camera off.',
      c3n: 'Online gaming', c3a: 'CS2, Valorant, Dota 2', c3g: 'Fast response, no noticeable lag.', c3m: 'Playable, tough in competitive matches.', c3b: 'You will notice lag.',
      c4n: '4–5 people at home', c4a: 'Video, calls and games at once', c4g: 'Everyone can be online at the same time.', c4m: 'Slows down with 4K and a big download at once.', c4b: 'More than 2–3 devices at once will struggle.',
      c5n: 'Downloading a big game', c5a: '100 GB or more', c5w: '100 GB will take about {t}.',
      c6n: 'Live streaming', c6a: 'Twitch, YouTube Live, 1080p', c6g: 'A 1080p stream will be stable.', c6m: '720p will be more stable.', c6b: 'Upload is too slow for streaming.',
      games_l2: 'Estimated ping to the nearest game servers. Up to 60 ms is good, over 100 ms is poor.',
      calc_l2: 'Pick a game or type a size, and we will work out how long it takes at your speed.',
      calc_sub: '{gb} GB · at {d} Mbps', cmp_me: 'Your speed', c_err: 'Enter a number from 1 to 5000 GB.',
      u_s: 's', u_m: 'min', u_h: 'h',
      hist_l: 'Download speed of your last {n} tests, Mbps.', now: 'Now', avg: 'Avg {v}',
      hist_same: 'This test is [the same as your average].', hist_up: 'This test is [{p}% above your average].', hist_down: 'This test is [{p}% below your average].',
      guide: 'Choosing a provider', ad_label: 'Advertisement', privacy: 'Privacy policy', madeby: 'Made by Ismayil Habibov',
      foot: 'Measured over the Cloudflare network. Results depend on your device, Wi-Fi signal and provider. IP details come from ipwho.is and ipinfo.io.'
    }
  };
  const KEY = 'netspeed-language-v1';
  const listeners = [];
  // Each language has its own URL so search engines can index it: / (az), /ru/, /en/.
  // The page's <html lang> decides the language; the saved choice only redirects the root page.
  const PATHS = { az: '/', ru: '/ru/', en: '/en/' };
  let lang = D[document.documentElement.lang] ? document.documentElement.lang : 'az';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  // New visitors on the root page get English; a saved choice (including AZ) wins. Crawlers are not redirected.
  const bot = /bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent);
  const want = PATHS[saved] ? saved : (bot ? 'az' : 'en');
  if (lang === 'az' && want !== 'az' && location.pathname === '/') {
    location.replace(PATHS[want] + location.search + location.hash);
  }

  const t = (key, vars = {}) => String(D[lang][key] ?? D.az[key] ?? key).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '');

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(el => { const v = t(el.dataset.t); if (el.textContent !== v) el.textContent = v; });
    document.querySelectorAll('[data-tp]').forEach(el => { el.placeholder = t(el.dataset.tp); });
    document.title = t('meta_title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta_desc'));
    listeners.forEach(fn => fn(lang));
  }

  // Switching language translates the page in place (results stay) and updates the URL.
  const PAGES = { privacy: { az: '/privacy.html', ru: '/ru/privacy.html', en: '/en/privacy.html' }, guide: { az: '/provayder-secimi.html', ru: '/ru/vybor-provaydera.html', en: '/en/choosing-isp.html' } };
  const links = [...document.querySelectorAll('#languageSwitch a[data-lang]')];
  function setLang(next, push) {
    if (!D[next]) return;
    lang = next;
    links.forEach(a => { if (a.dataset.lang === lang) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    Object.entries(PAGES).forEach(([k, m]) => document.querySelectorAll(`a[data-t="${k}"]`).forEach(a => { a.href = m[lang]; }));
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://netspeedapp.com' + PATHS[lang]);
    if (push) history.pushState({ lang }, '', PATHS[lang] + location.search + location.hash);
    apply();
  }
  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const next = a.dataset.lang;
    try { localStorage.setItem(KEY, next); } catch {}
    if (next !== lang) setLang(next, true);
  }));
  window.addEventListener('popstate', () => {
    const p = location.pathname, next = p.startsWith('/ru/') ? 'ru' : p.startsWith('/en/') ? 'en' : 'az';
    if (next !== lang) setLang(next, false);
  });
  links.forEach(a => { if (a.dataset.lang === lang) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });

  window.NS_I18N = { t, get lang() { return lang; }, onChange: fn => listeners.push(fn), apply };
  apply();
})();
