(() => {
  const languageSelect = document.getElementById('languageSelect');
  const translations = {
    ru: {
      'İnternetin sürətini ': 'Узнайте скорость ', 'kəşf et.': 'интернета.',
      'Bağlantının real performansını bir neçə saniyəyə ölç.': 'Измерьте реальную производительность соединения за несколько секунд.',
      'Bağlantı testi': 'Тест соединения', '◇  Brauzer əsaslı ölçmə': '◇  Измерение в браузере',
      '● Hazırdır': '● Готово', 'Sürət testinə hazırsan?': 'Готовы проверить скорость?',
      'Daha dəqiq nəticə üçün VPN-i söndür və digər yükləmələri dayandır.': 'Для более точного результата отключите VPN и остановите другие загрузки.',
      'Məlumat qəbul etmə sürəti': 'Скорость загрузки', 'Məlumat göndərmə sürəti': 'Скорость отдачи',
      'Gecikmə müddəti': 'Задержка', 'Gecikmə dəyişkənliyi': 'Колебание задержки',
      'TURN server tələb edir': 'Требуется TURN-сервер',
      'Oyunlar üçün ping analizi': 'Анализ пинга для игр',
      'Ölçülmüş pingin hər oyun üçün müqayisə bazasından neçə ms yaxşı və ya yüksək olduğunu gör.': 'Посмотрите, насколько измеренный пинг лучше или хуже базового значения для каждой игры.',
      '↻ Nəticəni yenilə': '↻ Обновить результат', 'Ümumi ping: ': 'Общий пинг: ',
      'Əvvəlcə Speed Test et': 'Сначала запустите Speed Test',
      'Ping ölçülməyib': 'Пинг не измерен', 'Speed Test nəticəsi gözlənilir': 'Ожидание результата Speed Test',
      'Speed test gözlənilir': 'Ожидание Speed Test',
      'Oyun nə qədər vaxta yüklənər?': 'Сколько времени займёт загрузка игры?',
      'Oyunun ölçüsünü və Download sürətini seç, təxmini vaxtı hesabla.': 'Выберите игру и посмотрите примерное время загрузки по результату Download.',
      'OYUN': 'ИГРА', 'OYUNUN ÖLÇÜSÜ (GB)': 'РАЗМЕР ИГРЫ (ГБ)',
      'ÖLÇÜLMÜŞ DOWNLOAD (Mbps)': 'ИЗМЕРЕННЫЙ DOWNLOAD (Мбит/с)',
      'Öz ölçümü daxil et': 'Указать свой размер',
      'TƏXMİNİ YÜKLƏNMƏ MÜDDƏTİ': 'ПРИМЕРНОЕ ВРЕМЯ ЗАГРУЗКИ',
      'Download sürətini daxil et və hesabla.': 'Сначала выполните Speed Test.',
      'Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.': 'Скорость Download будет автоматически взята из последнего теста.',
      '◎  Şəbəkə məlumatları': '◎  Данные сети', 'Yoxlanılır…': 'Проверка…',
      'Ölkə / Şəhər': 'Страна / Город', 'Provayder': 'Провайдер',
      '◷  Son ölçmələr ': '◷  Последние измерения ', 'Təmizlə': 'Очистить',
      'Hələ ölçmə aparılmayıb.': 'Измерений пока нет.',
      'Qeyd: Test nəticələri cihaz, Wi-Fi siqnalı, provayder və server məsafəsindən asılıdır. Ölçmə Cloudflare infrastrukturu üzərindən aparılır. Cloudflare ölçmə nəticələrini ümumiləşdirilmiş bağlantı keyfiyyəti statistikası üçün toplaya bilər. IP məlumatları ipwho.is / ipinfo.io xidmətindən alınır.': 'Примечание: результаты зависят от устройства, сигнала Wi-Fi, провайдера и расстояния до сервера. Измерение выполняется через инфраструктуру Cloudflare. IP-информация предоставляется ipwho.is / ipinfo.io.',
      '': 'Быстрый режим измерения · сеть Cloudflare',
      'Yüklənmə müddəti': 'Время загрузки',
      'Hesablama GB (1 GB = 1,000 MB) və ölçülmüş Mbps əsasında aparılır. Real müddət server sürəti, disk yazma sürəti, launcher və şəbəkə dəyişkənliyinə görə fərqlənə bilər.': 'Расчёт основан на размере в ГБ (1 ГБ = 1000 МБ) и измеренной скорости в Мбит/с. Реальное время зависит от сервера, диска, лаунчера и сети.',
      'Müqayisə bazası: təxminən ': 'Базовое значение: около ',
      ' ms': ' мс', 'Orta göstəricidən ': 'По сравнению со средним значением: ',
      ' daha yaxşı': ' лучше', ' daha yüksək': ' выше',
      'Müqayisə bazasına yaxındır': 'Близко к базовому значению',
      'Hər oyun üçün müqayisə bazasına görə fərq göstərilir': 'Показана разница относительно базового значения для каждой игры',
      'Bağlantı testi': 'Тест соединения',
      'Nəticələr bu brauzerdə tarixçəyə əlavə edildi.': 'Результаты сохранены в истории этого браузера.',
      'Bağlantı yoxlanılır': 'Проверка соединения', 'Test tamamlandı': 'Тест завершён',
      'Ölçmə bitdi': 'Измерение завершено', 'Test başlatmaq mümkün olmadı': 'Не удалось запустить тест',
      'İnterneti yoxlayın və səhifəni yeniləyin.': 'Проверьте интернет и обновите страницу.',
      'Speed Test kitabxanası yüklənmədi və ya bağlantı bloklandı. İnterneti yoxlayın və səhifəni yeniləyin.': 'Не удалось загрузить библиотеку Speed Test или соединение заблокировано. Проверьте интернет и обновите страницу.',
      'Hesablama üçün əvvəlcə internet sürətini ölç.': 'Сначала измерьте скорость интернета.',
      'Düzgün oyun ölçüsü seç.': 'Выберите корректный размер игры.',
      'Avtomatik mənbə: son Speed Test nəticəsi — ': 'Автоматический источник: последний результат Speed Test — ',
      ' ms daha yaxşı': ' мс лучше', ' ms daha yüksək': ' мс выше',
      'READY TO TEST': 'ГОТОВ К ТЕСТУ', 'TEST COMPLETE': 'ТЕСТ ЗАВЕРШЁН',
      'TEST FAILED': 'ОШИБКА ТЕСТА', 'PLEASE WAIT': 'ПОДОЖДИТЕ',
      'RESULTS SAVED': 'РЕЗУЛЬТАТЫ СОХРАНЕНЫ', 'PLEASE RETRY': 'ПОВТОРИТЕ ПОПЫТКУ',
      'START TEST  ↗': 'НАЧАТЬ ТЕСТ  ↗', 'TESTİ YENİDƏN BAŞLAT ↗': 'ПОВТОРИТЬ ТЕСТ ↗',
      'YENİDƏN CƏHD ET': 'ПОПРОБОВАТЬ СНОВА',
      'Ölçmə vaxt limiti keçdi. İnternet bağlantısını yoxlayıb yenidən cəhd edin.': 'Превышено время ожидания. Проверьте подключение и повторите попытку.',
      'Serverdən ölçmə nəticəsi alınmadı. Bir qədər sonra yenidən cəhd edin.': 'Не удалось получить результат от сервера. Повторите попытку позже.',
      'Əlçatan deyil': 'Недоступно', 'Məlumat yoxdur': 'Нет данных',
      'Test tamamlanmadı': 'Тест не завершён', 'Nəticə alınmadı': 'Результат не получен',
      'Ölçmə uğursuz oldu': 'Измерение не удалось', 'Server cavab vermədi və ya ölçmə bloklandı.': 'Сервер не ответил или измерение было заблокировано.',
      'Ölçmə vaxtı bitdi': 'Время измерения истекло'
    },
    en: {
      'İnternetin sürətini ': 'Discover your ', 'kəşf et.': 'internet speed.',
      'Bağlantının real performansını bir neçə saniyəyə ölç.': 'Measure your connection performance in seconds.',
      'Bağlantı testi': 'Connection test', '◇  Brauzer əsaslı ölçmə': '◇  Browser-based measurement',
      '● Hazırdır': '● Ready', 'Sürət testinə hazırsan?': 'Ready to test your speed?',
      'Daha dəqiq nəticə üçün VPN-i söndür və digər yükləmələri dayandır.': 'For accurate results, disable VPN and pause other downloads.',
      'Məlumat qəbul etmə sürəti': 'Download speed', 'Məlumat göndərmə sürəti': 'Upload speed',
      'Gecikmə müddəti': 'Latency', 'Gecikmə dəyişkənliyi': 'Latency variation',
      'TURN server tələb edir': 'Requires TURN server',
      'Oyunlar üçün ping analizi': 'Gaming ping analysis',
      'Ölçülmüş pingin hər oyun üçün müqayisə bazasından neçə ms yaxşı və ya yüksək olduğunu gör.': 'See how many milliseconds your measured ping is above or below each game reference.',
      '↻ Nəticəni yenilə': '↻ Refresh result', 'Ümumi ping: ': 'Overall ping: ',
      'Əvvəlcə Speed Test et': 'Run Speed Test first',
      'Ping ölçülməyib': 'Ping not measured', 'Speed Test nəticəsi gözlənilir': 'Waiting for Speed Test result',
      'Speed test gözlənilir': 'Waiting for Speed Test',
      'Oyun nə qədər vaxta yüklənər?': 'How long will the game take to download?',
      'Oyunun ölçüsünü və Download sürətini seç, təxmini vaxtı hesabla.': 'Select a game to estimate its download time using your measured Download speed.',
      'OYUN': 'GAME', 'OYUNUN ÖLÇÜSÜ (GB)': 'GAME SIZE (GB)',
      'ÖLÇÜLMÜŞ DOWNLOAD (Mbps)': 'MEASURED DOWNLOAD (Mbps)',
      'Öz ölçümü daxil et': 'Enter custom size',
      'TƏXMİNİ YÜKLƏNMƏ MÜDDƏTİ': 'ESTIMATED DOWNLOAD TIME',
      'Download sürətini daxil et və hesabla.': 'Run a Speed Test first.',
      'Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.': 'Download speed is taken automatically from your latest Speed Test.',
      '◎  Şəbəkə məlumatları': '◎  Network information', 'Yoxlanılır…': 'Checking…',
      'Ölkə / Şəhər': 'Country / City', 'Provayder': 'Provider',
      '◷  Son ölçmələr ': '◷  Recent tests ', 'Təmizlə': 'Clear',
      'Hələ ölçmə aparılmayıb.': 'No tests yet.',
      'Qeyd: Test nəticələri cihaz, Wi-Fi siqnalı, provayder və server məsafəsindən asılıdır. Ölçmə Cloudflare infrastrukturu üzərindən aparılır. Cloudflare ölçmə nəticələrini ümumiləşdirilmiş bağlantı keyfiyyəti statistikası üçün toplaya bilər. IP məlumatları ipwho.is / ipinfo.io xidmətindən alınır.': 'Note: Results depend on your device, Wi-Fi signal, ISP and distance to the server. Measurements use Cloudflare infrastructure. IP information is provided by ipwho.is / ipinfo.io.',
      '': 'Fast measurement mode · Cloudflare edge network',
      'Hesablama GB (1 GB = 1,000 MB) və ölçülmüş Mbps əsasında aparılır. Real müddət server sürəti, disk yazma sürəti, launcher və şəbəkə dəyişkənliyinə görə fərqlənə bilər.': 'Calculated from GB (1 GB = 1,000 MB) and measured Mbps. Actual time varies with server, disk, launcher and network conditions.',
      'Müqayisə bazası: təxminən ': 'Reference baseline: about ',
      'Orta göstəricidən ': 'Compared with baseline: ',
      ' daha yaxşı': ' better', ' daha yüksək': ' higher',
      'Müqayisə bazasına yaxındır': 'Near the reference baseline',
      'Hər oyun üçün müqayisə bazasına görə fərq göstərilir': 'Difference from the reference baseline is shown for each game',
      'Nəticələr bu brauzerdə tarixçəyə əlavə edildi.': 'Results were added to this browser history.',
      'Bağlantı yoxlanılır': 'Checking connection', 'Test tamamlandı': 'Test complete',
      'Ölçmə bitdi': 'Measurement complete', 'Test başlatmaq mümkün olmadı': 'Could not start the test',
      'İnterneti yoxlayın və səhifəni yeniləyin.': 'Check your internet connection and refresh the page.',
      'Speed Test kitabxanası yüklənmədi və ya bağlantı bloklandı. İnterneti yoxlayın və səhifəni yeniləyin.': 'Speed Test library failed to load or the connection was blocked. Check your internet and refresh.',
      'Hesablama üçün əvvəlcə internet sürətini ölç.': 'Measure your internet speed first.',
      'Düzgün oyun ölçüsü seç.': 'Choose a valid game size.',
      'Avtomatik mənbə: son Speed Test nəticəsi — ': 'Automatic source: latest Speed Test result — ',
      'READY TO TEST': 'READY TO TEST', 'TEST COMPLETE': 'TEST COMPLETE',
      'TEST FAILED': 'TEST FAILED', 'PLEASE WAIT': 'PLEASE WAIT',
      'RESULTS SAVED': 'RESULTS SAVED', 'PLEASE RETRY': 'PLEASE RETRY',
      'START TEST  ↗': 'START TEST  ↗', 'TESTİ YENİDƏN BAŞLAT ↗': 'RESTART TEST ↗',
      'YENİDƏN CƏHD ET': 'TRY AGAIN',
      'Ölçmə vaxt limiti keçdi. İnternet bağlantısını yoxlayıb yenidən cəhd edin.': 'The test timed out. Check your connection and try again.',
      'Serverdən ölçmə nəticəsi alınmadı. Bir qədər sonra yenidən cəhd edin.': 'No measurement result was received from the server. Please try again later.',
      'Əlçatan deyil': 'Unavailable', 'Məlumat yoxdur': 'No data',
      'Test tamamlanmadı': 'Test did not complete', 'Nəticə alınmadı': 'No result received',
      'Ölçmə uğursuz oldu': 'Measurement failed', 'Server cavab vermədi və ya ölçmə bloklandı.': 'The server did not respond or the measurement was blocked.',
      'Ölçmə vaxtı bitdi': 'Measurement timed out'
    }
  };

  Object.assign(translations.ru, {"Hər oyunun Azərbaycana ən yaxın serverində təxmini ping-in nə qədər olacağını gör.": "Узнайте примерный пинг на ближайшем к Азербайджану сервере каждой игры.", "Təxmini oyun ping-i = Azərbaycandan həmin serverə tipik marşrut ping-i + sənin bağlantının əlavə gecikməsi (ölçülən ping − 10 ms, üstəgəl jitter). Bu, oyun serverinə birbaşa ölçmə deyil: real ping marşrutlaşdırma, Wi-Fi və server yükünə görə fərqlənə bilər.": "Примерный игровой пинг = типичный пинг маршрута из Азербайджана до этого сервера + дополнительная задержка вашего соединения (измеренный пинг − 10 мс, плюс джиттер). Это не прямое измерение до игрового сервера: реальный пинг зависит от маршрутизации, Wi-Fi и нагрузки сервера.", "Əla": "Отлично", "Yaxşı": "Хорошо", "Orta": "Средне", "Zəif": "Плохо"});
  Object.assign(translations.ru, {"●  BAĞLANTI TESTİ  /  BETA": "●  ТЕСТ СОЕДИНЕНИЯ  /  БЕТА", "↓ YÜKLƏMƏ": "↓ ЗАГРУЗКА", "↑ GÖNDƏRMƏ": "↑ ОТДАЧА", "◇ PAKET İTKİSİ": "◇ ПОТЕРЯ ПАКЕТОВ", "IP ünvanı": "IP-адрес", "NetSpeed · Bağlantını ölç.": "NetSpeed · Измерьте качество соединения.", "YÜKLƏMƏ": "ЗАГРУЗКА", "GÖNDƏRMƏ": "ОТДАЧА", "TEST ALINMADI": "ОШИБКА ТЕСТА"});
  Object.assign(translations.ru, {"Testə başla ↗": "Начать тест ↗", "Hər oyunda yalnız Azərbaycana ən yaxın server göstərilir. Fərq = ölçülən ping − həmin server üçün istinad ping-i. Müsbət (+) nəticə ölçülən ping-in yüksək, mənfi (−) nəticə isə aşağı olduğunu göstərir. Bunlar təxmini istinadlardır, oyun serverinə birbaşa ölçmə deyil.": "Для каждой игры показан только ближайший к Азербайджану сервер. Разница = измеренный пинг − эталонный пинг этого сервера. Положительное (+) значение означает, что измеренный пинг выше, отрицательное (−) — ниже. Это приблизительные ориентиры, а не прямое измерение до игрового сервера."});
  Object.assign(translations.ru, {"●  CONNECTION TEST  /  BETA": "●  ТЕСТ СОЕДИНЕНИЯ  /  БЕТА", "Light mode": "Светлая тема", "Dark mode": "Тёмная тема", "INTERNET PERFORMANCE MONITOR": "МОНИТОРИНГ СКОРОСТИ ИНТЕРНЕТА", "SPEED DIAGNOSTICS": "ДИАГНОСТИКА СКОРОСТИ", "YOUR CONNECTION": "ВАШЕ СОЕДИНЕНИЕ", "↓ DOWNLOAD": "↓ ЗАГРУЗКА", "↑ UPLOAD": "↑ ОТДАЧА", "◉ PING": "◉ ПИНГ", "⌁ JITTER": "⌁ ДЖИТТЕР", "◇ PACKET LOSS": "◇ ПОТЕРЯ ПАКЕТОВ", "GAME DOWNLOAD CALCULATOR": "КАЛЬКУЛЯТОР ЗАГРУЗКИ ИГР", "Competitive FPS · ideal: < 30 ms": "Соревновательный FPS · идеально: < 30 мс", "Tactical FPS · ideal: < 30 ms": "Тактический FPS · идеально: < 30 мс", "MOBA · ideal: < 50 ms": "MOBA · идеально: < 50 мс", "FPS · ideal: < 50 ms": "FPS · идеально: < 50 мс", "Battle Royale · ideal: < 50 ms": "Королевская битва · идеально: < 50 мс", "Yaşıl + rəqəm ölçülmüş pingin müqayisə bazasından aşağı, qırmızı − rəqəm isə yuxarı olduğunu göstərir. Müqayisə bazaları təxmini istinad dəyərləridir. Oyun serverinin regionu, marşrutlaşdırma, Wi-Fi və server yükü real oyun daxilində ping-i dəyişə bilər. Bu, hər oyunun serverinə ayrıca ping deyil.": "Зелёное значение со знаком + означает, что измеренный пинг ниже базового, красное со знаком − — выше. Базовые значения приблизительные. Регион игрового сервера, маршрутизация, Wi-Fi и нагрузка могут влиять на реальный пинг. Это не отдельный пинг до серверов каждой игры.", "* Oyun ölçüləri yalnız ilkin hesablama üçün nümunəvi təxminlərdir, rəsmi quraşdırma ölçüsü deyil. Yeniləmələr, platforma və dil paketləri ölçünü dəyişə bilər. GTA VI və EA SPORTS FC 27 üçün faktiki PC quraşdırma ölçüsü rəsmi şəkildə təsdiqlənməyibsə, bu rəqəmləri proqnoz kimi qəbul et. Ölçünü istənilən vaxt dəyişə bilərsən.": "* Размеры игр указаны ориентировочно и не являются официальным размером установки. Обновления, платформа и языковые пакеты могут изменить размер. Если фактический размер версии для ПК GTA VI и EA SPORTS FC 27 официально не подтверждён, считайте эти значения прогнозом. Размер можно изменить вручную.", "Qeyd: Test nəticələri cihaz, Wi-Fi siqnalı, provayder və server məsafəsindən asılıdır. Ölçmə Cloudflare infrastrukturu üzərindən aparılır. Cloudflare ölçmə nəticələrini ümumiləşdirilmiş bağlantı keyfiyyəti statistikası üçün toplaya bilər. IP məlumatları ipwho.is / ipinfo.io xidmətindən alınır.": "Примечание: результаты зависят от устройства, сигнала Wi-Fi, провайдера и расстояния до сервера. Измерение выполняется через инфраструктуру Cloudflare. Cloudflare может собирать результаты для обобщённой статистики качества соединения. Данные IP предоставляет ipwho.is / ipinfo.io.", "NetSpeed · Measure your connection.": "NetSpeed · Измерьте качество соединения.", "Download sürəti avtomatik doldurulacaq. Əvvəlcə yuxarıda Speed Test-i tamamla.": "Скорость Download заполнится автоматически. Сначала выполните Speed Test выше.", "Speed Test nəticəsi gözlənilir": "Ожидание результата Speed Test", "Download sürətini daxil et və hesabla.": "Сначала измерьте скорость Download.", "Avtomatik mənbə: son Speed Test nəticəsi — ": "Автоматический источник: последний Speed Test — ", " ms daha yaxşı": " мс лучше", " ms daha yüksək": " мс выше", "Orta göstəricidən ": "По сравнению с базовым значением: ", "Test icra olunur…": "Тест выполняется…", "Bağlantı yoxlanılır": "Проверка соединения", "Bağlantı yoxlanılır…": "Проверка соединения…", "Serverə qoşuluruq…": "Подключаемся к серверу…", "Test bitənədək səhifəni açıq saxlayın.": "Не закрывайте страницу до завершения теста.", "Nəticələr hesablanır…": "Вычисление результатов…", "Ölçmə bitdi": "Измерение завершено", "Test tamamlandı": "Тест завершён", "Test başlatmaq mümkün olmadı": "Не удалось запустить тест", "Əlçatan deyil": "Недоступно", "Məlumat yoxdur": "Нет данных", "Hesablama üçün əvvəlcə internet sürətini ölç.": "Сначала измерьте скорость интернета.", "Düzgün oyun ölçüsü seç.": "Выберите корректный размер игры.", "Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.": "Скорость Download будет автоматически взята из последнего теста.", "Öz ölçümü daxil et": "Указать свой размер", "START TEST  ↗": "НАЧАТЬ ТЕСТ  ↗", "TEST İCRA OLUNUR…": "ТЕСТ ВЫПОЛНЯЕТСЯ…"});
  Object.assign(translations.en, {"Hər oyunun Azərbaycana ən yaxın serverində təxmini ping-in nə qədər olacağını gör.": "See the estimated ping to each game's server nearest to Azerbaijan.", "Təxmini oyun ping-i = Azərbaycandan həmin serverə tipik marşrut ping-i + sənin bağlantının əlavə gecikməsi (ölçülən ping − 10 ms, üstəgəl jitter). Bu, oyun serverinə birbaşa ölçmə deyil: real ping marşrutlaşdırma, Wi-Fi və server yükünə görə fərqlənə bilər.": "Estimated game ping = typical route ping from Azerbaijan to that server + the extra latency your connection adds (measured ping − 10 ms, plus jitter). This is not a direct measurement to the game server: real ping varies with routing, Wi-Fi and server load.", "Əla": "Excellent", "Yaxşı": "Good", "Orta": "Fair", "Zəif": "Poor"});
  Object.assign(translations.en, {"●  BAĞLANTI TESTİ  /  BETA": "●  CONNECTION TEST  /  BETA", "↓ YÜKLƏMƏ": "↓ DOWNLOAD", "↑ GÖNDƏRMƏ": "↑ UPLOAD", "◇ PAKET İTKİSİ": "◇ PACKET LOSS", "IP ünvanı": "Public IP", "NetSpeed · Bağlantını ölç.": "NetSpeed · Measure your connection.", "YÜKLƏMƏ": "DOWNLOAD", "GÖNDƏRMƏ": "UPLOAD", "TEST ALINMADI": "TEST FAILED"});
  Object.assign(translations.en, {"Testə başla ↗": "Start test ↗", "Hər oyunda yalnız Azərbaycana ən yaxın server göstərilir. Fərq = ölçülən ping − həmin server üçün istinad ping-i. Müsbət (+) nəticə ölçülən ping-in yüksək, mənfi (−) nəticə isə aşağı olduğunu göstərir. Bunlar təxmini istinadlardır, oyun serverinə birbaşa ölçmə deyil.": "Only the server nearest to Azerbaijan is shown for each game. Difference = measured ping − that server's reference ping. A positive (+) value means your measured ping is higher, a negative (−) value means it is lower. These are approximate references, not a direct measurement to the game server."});
  Object.assign(translations.en, {"●  CONNECTION TEST  /  BETA": "●  CONNECTION TEST  /  BETA", "Light mode": "Light mode", "Dark mode": "Dark mode", "INTERNET PERFORMANCE MONITOR": "INTERNET PERFORMANCE MONITOR", "SPEED DIAGNOSTICS": "SPEED DIAGNOSTICS", "YOUR CONNECTION": "YOUR CONNECTION", "↓ DOWNLOAD": "↓ DOWNLOAD", "↑ UPLOAD": "↑ UPLOAD", "◉ PING": "◉ PING", "⌁ JITTER": "⌁ JITTER", "◇ PACKET LOSS": "◇ PACKET LOSS", "GAME DOWNLOAD CALCULATOR": "GAME DOWNLOAD CALCULATOR", "Competitive FPS · ideal: < 30 ms": "Competitive FPS · ideal: < 30 ms", "Tactical FPS · ideal: < 30 ms": "Tactical FPS · ideal: < 30 ms", "MOBA · ideal: < 50 ms": "MOBA · ideal: < 50 ms", "FPS · ideal: < 50 ms": "FPS · ideal: < 50 ms", "Battle Royale · ideal: < 50 ms": "Battle Royale · ideal: < 50 ms", "Yaşıl + rəqəm ölçülmüş pingin müqayisə bazasından aşağı, qırmızı − rəqəm isə yuxarı olduğunu göstərir. Müqayisə bazaları təxmini istinad dəyərləridir. Oyun serverinin regionu, marşrutlaşdırma, Wi-Fi və server yükü real oyun daxilində ping-i dəyişə bilər. Bu, hər oyunun serverinə ayrıca ping deyil.": "A green + value means your measured ping is below the reference baseline; a red − value means it is above. Baselines are approximate. Game server region, routing, Wi-Fi and server load can affect in-game ping. This is not a direct ping test to each game's servers.", "* Oyun ölçüləri yalnız ilkin hesablama üçün nümunəvi təxminlərdir, rəsmi quraşdırma ölçüsü deyil. Yeniləmələr, platforma və dil paketləri ölçünü dəyişə bilər. GTA VI və EA SPORTS FC 27 üçün faktiki PC quraşdırma ölçüsü rəsmi şəkildə təsdiqlənməyibsə, bu rəqəmləri proqnoz kimi qəbul et. Ölçünü istənilən vaxt dəyişə bilərsən.": "* Game sizes are estimates for calculation only, not official installation sizes. Updates, platform and language packs can change the size. If the actual PC installation size for GTA VI and EA SPORTS FC 27 has not been officially confirmed, treat these values as estimates. You can change the size at any time.", "Qeyd: Test nəticələri cihaz, Wi-Fi siqnalı, provayder və server məsafəsindən asılıdır. Ölçmə Cloudflare infrastrukturu üzərindən aparılır. Cloudflare ölçmə nəticələrini ümumiləşdirilmiş bağlantı keyfiyyəti statistikası üçün toplaya bilər. IP məlumatları ipwho.is / ipinfo.io xidmətindən alınır.": "Note: Results depend on your device, Wi-Fi signal, ISP and distance to the server. Measurements use Cloudflare infrastructure. Cloudflare may collect results for aggregated connection-quality statistics. IP data is provided by ipwho.is / ipinfo.io.", "NetSpeed · Measure your connection.": "NetSpeed · Measure your connection.", "Download sürəti avtomatik doldurulacaq. Əvvəlcə yuxarıda Speed Test-i tamamla.": "Download speed will be filled automatically. Complete the Speed Test above first.", "Download sürətini daxil et və hesabla.": "Measure your Download speed first.", "Avtomatik mənbə: son Speed Test nəticəsi — ": "Automatic source: latest Speed Test — ", " ms daha yaxşı": " ms better", " ms daha yüksək": " ms worse", "Orta göstəricidən ": "Compared with baseline: ", "Bağlantı yoxlanılır": "Checking connection", "Bağlantı yoxlanılır…": "Checking connection…", "Serverə qoşuluruq…": "Connecting to server…", "Test bitənədək səhifəni açıq saxlayın.": "Keep this page open until the test finishes.", "Nəticələr hesablanır…": "Calculating results…", "Ölçmə bitdi": "Measurement complete", "Test tamamlandı": "Test complete", "Test başlatmaq mümkün olmadı": "Could not start the test", "Əlçatan deyil": "Unavailable", "Məlumat yoxdur": "No data", "Hesablama üçün əvvəlcə internet sürətini ölç.": "Measure your internet speed first.", "Düzgün oyun ölçüsü seç.": "Choose a valid game size.", "Öz ölçümü daxil et": "Enter custom size", "START TEST  ↗": "START TEST  ↗", "TEST İCRA OLUNUR…": "TEST RUNNING…"});


  Object.assign(translations.ru, {
    'Интернетная скорость': 'Скорость интернета',
    'Узнайте скорость': 'Узнайте скорость',
    'Общий ping:': 'Общий пинг:',
    'Общий пинг:': 'Общий пинг:',
    '◎  Ш网': '◎  Данные сети',
    '◎  Шəbəkə məlumatları': '◎  Данные сети',
    '◷  Son ölçmələr': '◷  Последние измерения',
    '◷  Последние измерения': '◷  Последние измерения'
  });
  Object.assign(translations.en, {
    'Ümumi ping:': 'Overall ping:',
    '◎  Şəbəkə məlumatları': '◎  Network information',
    '◷  Son ölçmələr': '◷  Recent measurements'
  });


  Object.assign(translations.ru, {
    'Speed test gözlənilir': 'Ожидание Speed Test',
    'Speed Test gözlənilir': 'Ожидание Speed Test',
    'Şəbəkə məlumatları': 'Данные сети',
    'Şəbələ məlumatları': 'Данные сети',
    'Son ölçmələr': 'Последние измерения',
    '◷  Son ölçmələr': '◷  Последние измерения'
  });
  Object.assign(translations.en, {
    'Speed test gözlənilir': 'Waiting for Speed Test',
    'Speed Test gözlənilir': 'Waiting for Speed Test',
    'Şəbəkə məlumatları': 'Network information',
    'Şəbələ məlumatları': 'Network information',
    'Son ölçmələr': 'Recent measurements',
    '◷  Son ölçmələr': '◷  Recent measurements'
  });

  Object.assign(translations.ru, {"VALORANT SERVER LOCATIONS": "РАСПОЛОЖЕНИЕ СЕРВЕРОВ VALORANT", "VALORANT serverləri — Azərbaycana yaxınlıq sırası": "Серверы VALORANT — по близости к Азербайджану", "Riot-un rəsmi server şəhərləri əsasında. Aşağıdakı ms aralıqları təxmini istiqamətləndiricidir, canlı oyun serverinə ölçülmüş ping deyil.": "На основе официального списка городов Riot. Диапазоны ms ниже являются ориентировочными, это не измеренный пинг до игровых серверов.", "Bəhreyn · EU shard · coğrafi baxımdan yaxın": "Бахрейн · EU shard · близко географически", "Türkiyə · EU shard": "Турция · EU shard", "Polşa · EU shard": "Польша · EU shard", "Almaniya · EU shard": "Германия · EU shard", "Fransa · EU shard": "Франция · EU shard", "İsveç · EU shard": "Швеция · EU shard", "Böyük Britaniya · EU shard": "Великобритания · EU shard", "İspaniya · EU shard": "Испания · EU shard", "Təxmini": "Оценка", "Qeyd: Riot-un VALORANT server seçimi yalnız hesabın region/shard-ı daxilindəki serverlərə aiddir. Faktiki ping provayderin marşrutundan, ev şəbəkəsindən və server yükündən asılıdır. Ən aşağı ping-i VALORANT daxilində Server Select ekranında yoxlamaq lazımdır.": "Примечание: выбор серверов VALORANT от Riot доступен только в пределах региона/shard аккаунта. Реальный пинг зависит от маршрута провайдера, домашней сети и нагрузки сервера. Минимальный пинг следует проверять в меню Server Select внутри VALORANT."});
  Object.assign(translations.en, {"VALORANT SERVER LOCATIONS": "VALORANT SERVER LOCATIONS", "VALORANT serverləri — Azərbaycana yaxınlıq sırası": "VALORANT servers — ordered by proximity to Azerbaijan", "Riot-un rəsmi server şəhərləri əsasında. Aşağıdakı ms aralıqları təxmini istiqamətləndiricidir, canlı oyun serverinə ölçülmüş ping deyil.": "Based on Riot's official server city list. The ms ranges below are estimates for guidance, not live ping measurements to game servers.", "Bəhreyn · EU shard · coğrafi baxımdan yaxın": "Bahrain · EU shard · geographically close", "Türkiyə · EU shard": "Türkiye · EU shard", "Polşa · EU shard": "Poland · EU shard", "Almaniya · EU shard": "Germany · EU shard", "Fransa · EU shard": "France · EU shard", "İsveç · EU shard": "Sweden · EU shard", "Böyük Britaniya · EU shard": "United Kingdom · EU shard", "İspaniya · EU shard": "Spain · EU shard", "Təxmini": "Estimated", "Qeyd: Riot-un VALORANT server seçimi yalnız hesabın region/shard-ı daxilindəki serverlərə aiddir. Faktiki ping provayderin marşrutundan, ev şəbəkəsindən və server yükündən asılıdır. Ən aşağı ping-i VALORANT daxilində Server Select ekranında yoxlamaq lazımdır.": "Note: Riot's VALORANT server selection is limited to servers within your account region/shard. Actual ping depends on ISP routing, your home network and server load. Check the lowest ping in VALORANT's in-game Server Select screen."});

  Object.assign(translations.ru, {"VALORANT serverləri — Azərbaycana yaxınlıq sırası": "Серверы VALORANT — по близости к Азербайджану", "Hər oyun üçün müqayisə bazasına görə fərq göstərilir": "Сравнение с ближайшим сервером каждой игры", "Oyunların ən yaxın serverlərinə görə müqayisə": "Сравнение по ближайшим серверам игр", "Speed Test gözlənilir": "Ожидание Speed Test", "Dubai / Fujairah · 35–65 ms (təxmini)": "Дубай / Фуджейра · 35–65 мс (оценка)", "Istanbul · 30–55 ms (təxmini)": "Стамбул · 30–55 мс (оценка)", "Bahrain (Middle East) · 35–65 ms (təxmini)": "Бахрейн (Ближний Восток) · 35–65 мс (оценка)", "Bahrain / Europe · 40–75 ms (təxmini)": "Бахрейн / Европа · 40–75 мс (оценка)", "Dubai · 35–65 ms (təxmini)": "Дубай · 35–65 мс (оценка)", "Bahrain (AWS region candidate) · 40–75 ms (təxmini)": "Бахрейн (предполагаемый регион AWS) · 40–75 мс (оценка)", "təxmini orta": "ориентировочное среднее", "ölçülən": "измерено", "Hər oyun üçün Azərbaycana ən yaxın məlum server/region və onun təxmini orta ping göstəricisi göstərilir. Fərq Speed Test zamanı ölçülən ümumi ping ilə həmin təxmini göstəricinin müqayisəsidir; oyun serverinə birbaşa ping ölçülmür. Real nəticə provayder marşrutundan və oyun serverinin yüklənməsindən asılıdır.": "Для каждой игры показан ближайший известный сервер/регион к Азербайджану и примерный средний пинг. Разница сравнивает общий пинг Speed Test с этой оценкой; прямой пинг до игрового сервера не измеряется. Реальный результат зависит от маршрута провайдера и нагрузки сервера."});
  Object.assign(translations.en, {"Oyunların ən yaxın serverlərinə görə müqayisə": "Comparison using each game's nearest server", "Speed Test gözlənilir": "Waiting for Speed Test", "təxmini orta": "estimated average", "ölçülən": "measured", "Hər oyun üçün Azərbaycana ən yaxın məlum server/region və onun təxmini orta ping göstəricisi göstərilir. Fərq Speed Test zamanı ölçülən ümumi ping ilə həmin təxmini göstəricinin müqayisəsidir; oyun serverinə birbaşa ping ölçülmür. Real nəticə provayder marşrutundan və oyun serverinin yüklənməsindən asılıdır.": "For each game, the nearest known server/region to Azerbaijan and its estimated average ping are shown. The delta compares the general Speed Test ping with that estimate; it is not a direct ping measurement to the game server. Actual results depend on ISP routing and server load."});

  Object.assign(translations.ru, {" Hər oyun": " ", "Speed Test ping-in hər oyunun Azərbaycana ən yaxın serverinin istinad ping-i ilə müqayisə olunur.": "Сравните разницу пинга (+ / − мс) относительно ближайшего к Азербайджану сервера каждой игры.", "Ən yaxın region: Dubai (BƏƏ) · 35–65 ms": "Ближайший регион: Дубай (ОАЭ) · 35–65 мс", "Ən yaxın region: Istanbul (Türkiyə) · 30–55 ms": "Ближайший регион: Стамбул (Турция) · 30–55 мс", "Ən yaxın region: Bahrain (Bəhreyn) · 35–65 ms": "Ближайший регион: Бахрейн · 35–65 мс", "Ən yaxın region: Bahrain / Europe (Bəhreyn / Avropa) · 40–75 ms": "Ближайший регион: Бахрейн / Европа · 40–75 мс", "Server üçün təxmini orta ping: ": "Ориентировочный средний пинг сервера: ", "Speed Test nəticəsi gözlənilir": "Ожидание результата Speed Test", "Δ = ölçülən ping − oyunun yaxın server ping-i": "Δ = измеренный пинг − пинг ближайшего сервера игры", "Ölçülən: ": "Измерено: ", "server istinadı: ": "ориентир сервера: ", "Ən yaxın region: ": "Ближайший регион: ", " (BƏƏ)": " (ОАЭ)", " (Türkiyə)": " (Турция)", " (Bəhreyn)": " (Бахрейн)", " (Bəhreyn / Avropa)": " (Бахрейн / Европа)", "ms": "мс"});
  Object.assign(translations.en, {"Speed Test ping-in hər oyunun Azərbaycana ən yaxın serverinin istinad ping-i ilə müqayisə olunur.": "Compare the ping difference (+ / − ms) against each game's nearest server to Azerbaijan.", "Ən yaxın region: ": "Nearest region: ", "Server üçün təxmini orta ping: ": "Estimated average server ping: ", "Speed Test nəticəsi gözlənilir": "Waiting for Speed Test result", "Δ = ölçülən ping − oyunun yaxın server ping-i": "Δ = measured ping − game's nearest-server ping", "Ölçülən: ": "Measured: ", "server istinadı: ": "server reference: ", " (BƏƏ)": " (UAE)", " (Türkiyə)": " (Türkiye)", " (Bəhreyn)": " (Bahrain)", " (Bəhreyn / Avropa)": " (Bahrain / Europe)"});

  Object.assign(translations.ru, {"Speed Test ping-in hər oyunun Azərbaycana ən yaxın serverinin istinad ping-i ilə müqayisə olunur.": "Пинг Speed Test сравнивается с эталонным пингом ближайшего к Азербайджану сервера каждой игры.", "Fərq = ölçülən ping − ən yaxın serverin istinad ping-i": "Разница = измеренный пинг − эталонный пинг ближайшего сервера", "Ən yaxın server: ": "Ближайший сервер: ", "Server istinad ping-i: ": "Эталонный пинг сервера: ", "Speed Test nəticəsi gözlənilir": "Ожидание результата Speed Test", "Ölçülən: ": "Измерено: ", "istinad: ": "эталон: ", "Austria": "Австрия", "Türkiye": "Турция", "Bahrain": "Бахрейн", "UAE": "ОАЭ"});
  Object.assign(translations.en, {"Speed Test ping-in hər oyunun Azərbaycana ən yaxın serverinin istinad ping-i ilə müqayisə olunur.": "The Speed Test ping is compared with the reference ping of each game's nearest server to Azerbaijan.", "Fərq = ölçülən ping − ən yaxın serverin istinad ping-i": "Difference = measured ping − nearest server reference ping", "Ən yaxın server: ": "Nearest server: ", "Server istinad ping-i: ": "Server reference ping: ", "Speed Test nəticəsi gözlənilir": "Waiting for Speed Test result", "Ölçülən: ": "Measured: ", "istinad: ": "reference: ", "Austria": "Austria", "Türkiye": "Türkiye", "Bahrain": "Bahrain", "UAE": "UAE"});

  Object.assign(translations.ru, {"Avtomatik mənbə: son Speed Test nəticəsi — ": "Автоматический источник: последний Speed Test — ", "Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.": "Скорость Download будет автоматически взята из последнего Speed Test.", "Download sürətini daxil et və hesabla.": "Сначала измерьте скорость Download.", "Düzgün oyun ölçüsü daxil et.": "Введите корректный размер игры.", "Hesablama mümkün olmadı.": "Не удалось выполнить расчёт.", " gün": " дн", " saat": " ч", " dəq": " мин", " san": " сек", "effektivlik": "эффективность"});
  Object.assign(translations.en, {"Avtomatik mənbə: son Speed Test nəticəsi — ": "Automatic source: latest Speed Test — ", "Download sürəti son Speed Test nəticəsindən avtomatik götürüləcək.": "Download speed will be filled from your latest Speed Test.", "Download sürətini daxil et və hesabla.": "Run a Speed Test to calculate the download time.", "Düzgün oyun ölçüsü daxil et.": "Enter a valid game size.", "Hesablama mümkün olmadı.": "Calculation failed.", " gün": " days", " saat": " hours", " dəq": " min", " san": " sec", "effektivlik": "efficiency"});


  Object.assign(translations.ru, {"Testə başla": "Начать тест", "Testi yenidən başlat": "Повторить тест", "Test icra olunur…": "Тест выполняется…", "Yenidən cəhd et": "Попробовать снова", "DOWNLOAD": "ЗАГРУЗКА", "UPLOAD": "ОТДАЧА", "PING": "ПИНГ", "TEST FAILED": "ОШИБКА ТЕСТА", "Mbps": "Мбит/с"});
  Object.assign(translations.en, {"Testə başla": "Start test", "Testi yenidən başlat": "Restart test", "Test icra olunur…": "Test running…", "Yenidən cəhd et": "Try again"});

  Object.assign(translations.ru, {"Ətraflı": "Подробнее", "Gizlət": "Скрыть", "Əla bağlantı — 4K video, onlayn oyunlar və böyük yükləmələr üçün tam uyğundur.": "Отличное соединение — подходит для 4K-видео, онлайн-игр и больших загрузок.", "Yaxşı bağlantı — HD video, video zənglər və onlayn oyunlar üçün kifayətdir.": "Хорошее соединение — достаточно для HD-видео, видеозвонков и онлайн-игр.", "Orta bağlantı — gündəlik istifadə üçün yetərlidir, oyunlarda gecikmə hiss oluna bilər.": "Среднее соединение — подходит для повседневного использования, в играх возможны задержки.", "Zəif bağlantı — video və onlayn oyunlarda problemlər ola bilər.": "Слабое соединение — возможны проблемы с видео и онлайн-играми."});
  Object.assign(translations.en, {"Ətraflı": "More", "Gizlət": "Less", "Əla bağlantı — 4K video, onlayn oyunlar və böyük yükləmələr üçün tam uyğundur.": "Excellent connection — great for 4K video, online gaming and large downloads.", "Yaxşı bağlantı — HD video, video zənglər və onlayn oyunlar üçün kifayətdir.": "Good connection — enough for HD video, video calls and online gaming.", "Orta bağlantı — gündəlik istifadə üçün yetərlidir, oyunlarda gecikmə hiss oluna bilər.": "Average connection — fine for everyday use, but you may notice lag in games.", "Zəif bağlantı — video və onlayn oyunlarda problemlər ola bilər.": "Weak connection — video and online games may have problems."});

  const textState = new WeakMap();

  function setTextIfChanged(el, value) {
    if (el && el.textContent !== value) el.textContent = value;
  }
  function setAttrIfChanged(el, name, value) {
    if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  function translateTree(root, lang) {
    const dict = translations[lang] || {};
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walker.nextNode())) {
      const current = node.nodeValue;
      let state = textState.get(node);

      if (!state) {
        state = { source: current, rendered: current };
        textState.set(node, state);
      } else if (current !== state.rendered) {
        // The app generated fresh text; remember it as the new source string.
        state.source = current;
      }

      const source = state.source;
      const trimmed = source.trim();
      if (!trimmed) continue;

      const normalizedText = trimmed.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
      let result = dict[trimmed];

      if (result === undefined && lang === 'en') {
        let match = normalizedText.match(/^Ən yaxın server: (.+)$/);
        if (match) result = `Nearest server: ${match[1]}`;
        match = normalizedText.match(/^Server istinad ping-i: ([\d.,]+) ms$/);
        if (match) result = `Server reference ping: ${match[1]} ms`;
        match = normalizedText.match(/^Ölçülən: ([\d.,]+) ms · istinad: ([\d.,]+) ms$/);
        if (match) result = `Measured: ${match[1]} ms · reference: ${match[2]} ms`;
        match = normalizedText.match(/^Fərq = ölçülən ping − ən yaxın serverin istinad ping-i$/);
        if (match) result = 'Difference = measured ping − nearest server reference ping';
        match = normalizedText.match(/^Avtomatik mənbə: son Speed Test nəticəsi — (.+)$/);
        if (match) result = `Automatic source: latest Speed Test result — ${match[1]}`;
        match = normalizedText.match(/^(Əla|Yaxşı|Orta|Zəif) · marşrut (\d+) ms \+ bağlantı (\d+) ms$/);
        if (match) result = `${dict[match[1]] || match[1]} · route ${match[2]} ms + connection ${match[3]} ms`;
        if (normalizedText === 'Təxmini oyun ping-i = server marşrutu + bağlantı gecikməsi') result = 'Estimated game ping = server route + connection latency';
      } else if (result === undefined && lang === 'ru') {
        let match = normalizedText.match(/^Ən yaxın server: (.+)$/);
        if (match) result = `Ближайший сервер: ${match[1]}`;
        match = normalizedText.match(/^Server istinad ping-i: ([\d.,]+) ms$/);
        if (match) result = `Опорный пинг сервера: ${match[1]} мс`;
        match = normalizedText.match(/^Ölçülən: ([\d.,]+) ms · istinad: ([\d.,]+) ms$/);
        if (match) result = `Измерено: ${match[1]} мс · ориентир: ${match[2]} мс`;
        match = normalizedText.match(/^Fərq = ölçülən ping − ən yaxın serverin istinad ping-i$/);
        if (match) result = 'Разница = измеренный пинг − ориентир ближайшего сервера';
        match = normalizedText.match(/^Avtomatik mənbə: son Speed Test nəticəsi — (.+)$/);
        if (match) result = `Автоматический источник: последний результат Speed Test — ${match[1]}`;
        match = normalizedText.match(/^(Əla|Yaxşı|Orta|Zəif) · marşrut (\d+) ms \+ bağlantı (\d+) ms$/);
        if (match) result = `${dict[match[1]] || match[1]} · маршрут ${match[2]} мс + соединение ${match[3]} мс`;
        if (normalizedText === 'Təxmini oyun ping-i = server marşrutu + bağlantı gecikməsi') result = 'Примерный игровой пинг = маршрут до сервера + задержка соединения';
      }
      if (result === undefined) {
        for (const [key, value] of Object.entries(dict)) {
          const normalizedKey = key.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
          if (normalizedKey === normalizedText) { result = value; break; }
        }
      }
      if (result === undefined) {
        result = source;
        const fragments = [
          ['Avtomatik mənbə: son Speed Test nəticəsi — ', dict['Avtomatik mənbə: son Speed Test nəticəsi — '] || ''],
          ['Orta göstəricidən ', dict['Orta göstəricidən '] || ''],
          [' daha yaxşı', dict[' daha yaxşı'] || ''],
          [' daha yüksək', dict[' daha yüksək'] || ''],
          [' ms daha yaxşı', dict[' ms daha yaxşı'] || ''],
          [' ms daha yüksək', dict[' ms daha yüksək'] || '']
        ];
        for (const [from, to] of fragments) {
          if (to) result = result.replace(from, to);
        }
      }

      const leading = source.match(/^\s*/)?.[0] || '';
      const trailing = source.match(/\s*$/)?.[0] || '';
      const next = leading + result + trailing;

      if (node.nodeValue !== next) node.nodeValue = next;
      state.rendered = next;
    }

    document.documentElement.lang = lang;
    const pageMeta = {
      az: ['NetSpeed – İnternet Sürət Testi və Oyun Ping Analizi', 'İnternet sürətini, ping və jitter-i pulsuz ölç. Oyun serverlərinə təxmini ping-i gör və oyunun nə qədər vaxta yüklənəcəyini hesabla.'],
      ru: ['NetSpeed – Тест скорости интернета и анализ игрового пинга', 'Бесплатно измерьте скорость интернета, пинг и джиттер. Узнайте примерный пинг до игровых серверов и время загрузки игр.'],
      en: ['NetSpeed – Internet Speed Test & Gaming Ping Analyzer', 'Test your internet speed, ping and jitter for free. See estimated ping to game servers and how long games take to download.']
    }[lang] || null;
    if (pageMeta) {
      if (document.title !== pageMeta[0]) document.title = pageMeta[0];
      document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta[1]);
    }

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      const value = dict[key] || key;
      if (el.placeholder !== value) el.placeholder = value;
    });

    const light = document.documentElement.dataset.theme === 'light';
    const themeText = document.getElementById('themeText');
    const themeLabel = lang === 'ru'
      ? (light ? 'Тёмная тема' : 'Светлая тема')
      : lang === 'en'
        ? (light ? 'Dark mode' : 'Light mode')
        : (light ? 'Qaranlıq rejim' : 'İşıqlı rejim');
    setTextIfChanged(themeText, themeLabel);

    const themeToggle = document.getElementById('themeToggle');
    const ariaLabel = lang === 'ru'
      ? (light ? 'Переключить на тёмную тему' : 'Переключить на светлую тему')
      : lang === 'en'
        ? (light ? 'Switch to dark mode' : 'Switch to light mode')
        : (light ? 'Qaranlıq rejimə keç' : 'İşıqlı rejimə keç');
    setAttrIfChanged(themeToggle, 'aria-label', ariaLabel);

    const gameOptions = document.querySelectorAll('#gameSelect option');
    if (gameOptions.length) {
      const labels = lang === 'ru'
        ? ['Grand Theft Auto VI – 150 ГБ*','EA SPORTS FC 27 – 50 ГБ*','Call of Duty / Warzone – 100 ГБ*','Counter-Strike 2 – 35 ГБ*','VALORANT – 50 ГБ*','League of Legends – 25 ГБ*','Apex Legends – 45 ГБ*','Указать свой размер']
        : lang === 'en'
          ? ['Grand Theft Auto VI – 150 GB*','EA SPORTS FC 27 – 50 GB*','Call of Duty / Warzone – 100 GB*','Counter-Strike 2 – 35 GB*','VALORANT – 50 GB*','League of Legends – 25 GB*','Apex Legends – 45 GB*','Enter custom size']
          : ['Grand Theft Auto VI – 150 GB*','EA SPORTS FC 27 – 50 GB*','Call of Duty / Warzone – 100 GB*','Counter-Strike 2 – 35 GB*','VALORANT – 50 GB*','League of Legends – 25 GB*','Apex Legends – 45 GB*','Öz ölçümü daxil et'];
      gameOptions.forEach((option, i) => {
        const value = labels[i] || option.textContent;
        if (option.textContent !== value) option.textContent = value;
      });
    }
  }

  let savedLanguage = 'az';
  try { savedLanguage = localStorage.getItem('netspeed-language-v1') || 'az'; } catch {}
  languageSelect.value = ['az', 'ru', 'en'].includes(savedLanguage) ? savedLanguage : 'az';
  translateTree(document.body, languageSelect.value);

  languageSelect.addEventListener('change', () => {
    const lang = languageSelect.value;
    try { localStorage.setItem('netspeed-language-v1', lang); } catch {}
    translateTree(document.body, lang);
  });

  // Observe only real app updates. No-op DOM writes are avoided to prevent observer loops.
  let observerBusy = false;
  const observer = new MutationObserver(records => {
    if (observerBusy || languageSelect.value === 'az') return;
    observerBusy = true;
    for (const record of records) {
      if (record.type === 'childList') {
        record.addedNodes.forEach(n => {
          if (n.nodeType === Node.ELEMENT_NODE) translateTree(n, languageSelect.value);
          else if (n.nodeType === Node.TEXT_NODE && n.parentNode) translateTree(n.parentNode, languageSelect.value);
        });
      } else if (record.type === 'characterData' && record.target.parentNode) {
        translateTree(record.target.parentNode, languageSelect.value);
      }
    }
    observerBusy = false;
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });

})();
