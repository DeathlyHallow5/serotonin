// Russian source text → [English, Ukrainian, Simplified Chinese, Polish]. Grouped by the folder that uses a key first.
// tests/i18n.test.ts fails if a key used in src/ is missing here or unused, or if a translation is empty or loses a placeholder.
export const DICT: Record<string, [en: string, uk: string, zh: string, pl: string]> = {
  // main/asr
  'Base — быстрая, для CPU': ['Base — fast, for CPU', 'Base — швидка, для CPU', 'Base — 快速，适合 CPU', 'Base — szybki, na CPU'],
  'Small — точнее, медленнее на CPU': [
    'Small — more accurate, slower on CPU',
    'Small — точніша, повільніша на CPU',
    'Small — 更准确，CPU 上较慢',
    'Small — dokładniejszy, wolniejszy na CPU'
  ],
  'Large v3 Turbo — лучшая точность, нужна NVIDIA': [
    'Large v3 Turbo — best accuracy, needs NVIDIA',
    'Large v3 Turbo — найкраща точність, потрібна NVIDIA',
    'Large v3 Turbo — 准确度最高，需要 NVIDIA',
    'Large v3 Turbo — najlepsza dokładność, wymaga karty NVIDIA'
  ],
  'Неизвестная модель {name}': ['Unknown model {name}', 'Невідома модель {name}', '未知模型 {name}', 'Nieznany model {name}'],
  'Контрольная сумма модели не совпала ({v}…) — файл удалён': [
    'Model checksum mismatch ({v}…) — the file was deleted',
    'Контрольна сума моделі не збіглася ({v}…) — файл видалено',
    '模型校验和不匹配（{v}…）— 文件已删除',
    'Suma kontrolna modelu się nie zgadza ({v}…) — plik usunięto'
  ],
  'Контрольная сумма архива не совпала ({v}…) — файл удалён': [
    'Archive checksum mismatch ({v}…) — the file was deleted',
    'Контрольна сума архіву не збіглася ({v}…) — файл видалено',
    '压缩包校验和不匹配（{v}…）— 文件已删除',
    'Suma kontrolna archiwum się nie zgadza ({v}…) — plik usunięto'
  ],
  'В архиве нет whisper-server.exe': [
    'whisper-server.exe is missing from the archive',
    'В архіві немає whisper-server.exe',
    '压缩包中没有 whisper-server.exe',
    'W archiwum brakuje whisper-server.exe'
  ],
  'Загрузка не удалась: HTTP {status}': [
    'Download failed: HTTP {status}',
    'Завантаження не вдалося: HTTP {status}',
    '下载失败：HTTP {status}',
    'Pobieranie nie powiodło się: HTTP {status}'
  ],
  '{cmd} завершился с кодом {code}': [
    '{cmd} exited with code {code}',
    '{cmd} завершився з кодом {code}',
    '{cmd} 退出，代码 {code}',
    '{cmd} zakończył działanie z kodem {code}'
  ],
  'Не установлен движок распознавания': [
    'The recognition engine is not installed',
    'Рушій розпізнавання не встановлено',
    '未安装语音识别引擎',
    'Silnik rozpoznawania nie jest zainstalowany'
  ],
  'Нет модели {v}': ['Model {v} is missing', 'Немає моделі {v}', '缺少模型 {v}', 'Brak modelu {v}'],
  'Распознавание остановилось (код {code}): {hint}': [
    'Speech recognition stopped (code {code}): {hint}',
    'Розпізнавання зупинилося (код {code}): {hint}',
    '语音识别已停止（代码 {code}）：{hint}',
    'Rozpoznawanie mowy zatrzymało się (kod {code}): {hint}'
  ],
  'Распознавание остановилось (код {code}) — перезапуск': [
    'Speech recognition stopped (code {code}) — restarting',
    'Розпізнавання зупинилося (код {code}) — перезапуск',
    '语音识别已停止（代码 {code}）— 正在重启',
    'Rozpoznawanie mowy zatrzymało się (kod {code}) — ponowne uruchamianie'
  ],
  'Распознавание не ответило за {s} с — перезапуск': [
    'Speech recognition did not respond within {s} s — restarting',
    'Розпізнавання не відповіло за {s} с — перезапуск',
    '语音识别 {s} 秒内无响应 — 正在重启',
    'Rozpoznawanie mowy nie odpowiedziało w ciągu {s} s — ponowne uruchamianie'
  ],
  'Распознавание не успевает за речью, пропущено фраз: {n}. Выберите модель поменьше или движок CUDA в «Настройки → Распознавание».': [
    'Speech recognition cannot keep up, phrases skipped: {n}. Choose a smaller model or the CUDA engine in «Settings → Recognition».',
    'Розпізнавання не встигає за мовленням, пропущено фраз: {n}. Виберіть меншу модель або рушій CUDA у «Налаштування → Розпізнавання».',
    '语音识别跟不上语速，已跳过 {n} 句。请在“设置 → 语音识别”中选择更小的模型或 CUDA 引擎。',
    'Rozpoznawanie mowy nie nadąża, pominięte frazy: {n}. Wybierz mniejszy model lub silnik CUDA w „Ustawienia → Rozpoznawanie”.'
  ],
  'Не найден Microsoft Visual C++ Redistributable 2015–2022 (x64): без него whisper-server не запустится. Установите его с сайта Microsoft (vc_redist.x64.exe) и повторите.':
    [
      'Microsoft Visual C++ Redistributable 2015–2022 (x64) was not found: whisper-server will not start without it. Install it from Microsoft (vc_redist.x64.exe) and try again.',
      'Не знайдено Microsoft Visual C++ Redistributable 2015–2022 (x64): без нього whisper-server не запуститься. Установіть його з сайту Microsoft (vc_redist.x64.exe) і спробуйте ще раз.',
      '未找到 Microsoft Visual C++ Redistributable 2015–2022 (x64)：缺少它 whisper-server 无法启动。请从 Microsoft 官网安装（vc_redist.x64.exe）后重试。',
      'Nie znaleziono Microsoft Visual C++ Redistributable 2015–2022 (x64): bez niego whisper-server się nie uruchomi. Zainstaluj go ze strony Microsoft (vc_redist.x64.exe) i spróbuj ponownie.'
    ],
  'Процессор не поддерживает AVX: сборки whisper.cpp для Windows на нём, скорее всего, не запустятся. Распознавание речи на этом компьютере недоступно — вопросы можно вводить текстом.':
    [
      'The CPU does not support AVX: the Windows builds of whisper.cpp will most likely not run on it. Speech recognition is unavailable on this computer — you can type questions instead.',
      'Процесор не підтримує AVX: збірки whisper.cpp для Windows на ньому, найімовірніше, не запустяться. Розпізнавання мовлення на цьому комп’ютері недоступне — питання можна вводити текстом.',
      '处理器不支持 AVX：Windows 版 whisper.cpp 很可能无法在其上运行。此电脑无法使用语音识别 — 可以改为输入文字提问。',
      'Procesor nie obsługuje AVX: wersje whisper.cpp dla Windows najprawdopodobniej się na nim nie uruchomią. Rozpoznawanie mowy na tym komputerze jest niedostępne — pytania możesz wpisywać ręcznie.'
    ],
  'Не удалось открыть локальный порт на 127.0.0.1: распознавание работает как локальный сервер. Проверьте, не блокирует ли антивирус или файрвол локальные подключения.':
    [
      'Could not open a local port on 127.0.0.1: speech recognition runs as a local server. Check whether an antivirus or firewall blocks local connections.',
      'Не вдалося відкрити локальний порт на 127.0.0.1: розпізнавання працює як локальний сервер. Перевірте, чи не блокує антивірус або файрвол локальні підключення.',
      '无法在 127.0.0.1 上打开本地端口：语音识别以本地服务器方式运行。请检查杀毒软件或防火墙是否阻止了本地连接。',
      'Nie udało się otworzyć lokalnego portu na 127.0.0.1: rozpoznawanie mowy działa jako lokalny serwer. Sprawdź, czy antywirus lub zapora nie blokuje połączeń lokalnych.'
    ],
  'Пробный запуск whisper-server не удался': [
    'A test run of whisper-server failed',
    'Пробний запуск whisper-server не вдався',
    'whisper-server 试运行失败',
    'Próbne uruchomienie whisper-server nie powiodło się'
  ],
  'модель Silero не найдена: {modelPath}': [
    'Silero model not found: {modelPath}',
    'модель Silero не знайдено: {modelPath}',
    '未找到 Silero 模型：{modelPath}',
    'nie znaleziono modelu Silero: {modelPath}'
  ],
  'не хватает Microsoft Visual C++ Redistributable (x64) — установите его с сайта Microsoft и перезапустите': [
    'Microsoft Visual C++ Redistributable (x64) is missing — install it from Microsoft and restart',
    'бракує Microsoft Visual C++ Redistributable (x64) — встановіть його з сайту Microsoft і перезапустіть',
    '缺少 Microsoft Visual C++ Redistributable (x64) — 请从 Microsoft 官网安装后重启',
    'brakuje Microsoft Visual C++ Redistributable (x64) — zainstaluj go ze strony Microsoft i uruchom ponownie'
  ],
  'процессор, похоже, без нужных инструкций (AVX) — на старом CPU whisper.cpp может не запускаться': [
    'the CPU seems to lack the required instructions (AVX) — whisper.cpp may not run on an old CPU',
    'процесор, схоже, без потрібних інструкцій (AVX) — на старому CPU whisper.cpp може не запускатися',
    '处理器似乎缺少所需指令（AVX）— whisper.cpp 可能无法在旧 CPU 上运行',
    'procesor prawdopodobnie nie ma wymaganych instrukcji (AVX) — na starym CPU whisper.cpp może się nie uruchamiać'
  ],
  'ошибка CUDA/видеокарты — обновите драйвер NVIDIA или выберите CPU-движок в «Настройки → Распознавание»': [
    'CUDA/GPU error — update the NVIDIA driver or choose the CPU engine in «Settings → Recognition»',
    'помилка CUDA/відеокарти — оновіть драйвер NVIDIA або виберіть CPU-рушій у «Налаштування → Розпізнавання»',
    'CUDA/显卡错误 — 请更新 NVIDIA 驱动，或在“设置 → 语音识别”中选择 CPU 引擎',
    'błąd CUDA/karty graficznej — zaktualizuj sterownik NVIDIA lub wybierz silnik CPU w „Ustawienia → Rozpoznawanie”'
  ],
  'файл модели повреждён или несовместим — удалите и скачайте модель заново': [
    'the model file is corrupt or incompatible — delete it and download the model again',
    'файл моделі пошкоджений або несумісний — видаліть і завантажте модель знову',
    '模型文件已损坏或不兼容 — 请删除后重新下载模型',
    'plik modelu jest uszkodzony lub niezgodny — usuń go i pobierz model ponownie'
  ],
  'порт занят другим процессом — закройте лишние копии и попробуйте снова': [
    'the port is used by another process — close extra copies and try again',
    'порт зайнятий іншим процесом — закрийте зайві копії і спробуйте знову',
    '端口被其他进程占用 — 请关闭多余的副本后重试',
    'port jest zajęty przez inny proces — zamknij dodatkowe kopie i spróbuj ponownie'
  ],
  'аварийное завершение (access violation) — возможно, повреждён движок или модель; переустановите распознавание': [
    'crashed (access violation) — the engine or model may be damaged; reinstall recognition',
    'аварійне завершення (access violation) — можливо, пошкоджено рушій або модель; перевстановіть розпізнавання',
    '异常退出（access violation）— 引擎或模型可能已损坏，请重新安装语音识别',
    'awaryjne zakończenie (access violation) — być może silnik lub model jest uszkodzony; zainstaluj rozpoznawanie mowy ponownie'
  ],
  'запуск заблокирован (антивирус или права доступа) — добавьте папку приложения в исключения': [
    'launch blocked (antivirus or permissions) — add the app folder to the exclusions',
    'запуск заблоковано (антивірус або права доступу) — додайте папку застосунку у винятки',
    '启动被阻止（杀毒软件或权限）— 请将应用文件夹加入例外',
    'uruchomienie zablokowane (antywirus lub uprawnienia) — dodaj folder aplikacji do wyjątków'
  ],
  'Не удалось запустить whisper-server ({code}): {hint}': [
    'Could not start whisper-server ({code}): {hint}',
    'Не вдалося запустити whisper-server ({code}): {hint}',
    '无法启动 whisper-server（{code}）：{hint}',
    'Nie udało się uruchomić whisper-server ({code}): {hint}'
  ],
  'файл движка не найден — установите распознавание заново': [
    'the engine file was not found — install speech recognition again',
    'файл рушія не знайдено — установіть розпізнавання ще раз',
    '未找到引擎文件 — 请重新安装语音识别',
    'nie znaleziono pliku silnika — zainstaluj rozpoznawanie mowy ponownie'
  ],
  'файл движка повреждён или заблокирован антивирусом — установите распознавание заново': [
    'the engine file is damaged or blocked by an antivirus — install speech recognition again',
    'файл рушія пошкоджено або заблоковано антивірусом — установіть розпізнавання ще раз',
    '引擎文件已损坏或被杀毒软件阻止 — 请重新安装语音识别',
    'plik silnika jest uszkodzony lub zablokowany przez antywirus — zainstaluj rozpoznawanie mowy ponownie'
  ],
  'whisper-server завершился при запуске': [
    'whisper-server exited on startup',
    'whisper-server завершився під час запуску',
    'whisper-server 启动时退出',
    'whisper-server zakończył działanie podczas uruchamiania'
  ],
  'whisper-server не ответил за 60 с': [
    'whisper-server did not respond within 60 s',
    'whisper-server не відповів за 60 с',
    'whisper-server 60 秒内无响应',
    'whisper-server nie odpowiedział w ciągu 60 s'
  ],
  ' (код {exitCode})': [' (code {exitCode})', ' (код {exitCode})', '（代码 {exitCode}）', ' (kod {exitCode})'],
  ' — вывод: {v}': [' — output: {v}', ' — вивід: {v}', ' — 输出：{v}', ' — dane wyjściowe: {v}'],
  // macOS
  'Движок whisper-server не найден. Установите его в Терминале командой «brew install whisper-cpp» (нужен Homebrew, brew.sh), затем нажмите кнопку ещё раз.': [
    'The whisper-server engine was not found. Install it in Terminal with “brew install whisper-cpp” (needs Homebrew, brew.sh), then press the button again.',
    'Рушій whisper-server не знайдено. Установіть його в Терміналі командою «brew install whisper-cpp» (потрібен Homebrew, brew.sh), потім натисніть кнопку ще раз.',
    '未找到 whisper-server 引擎。请在“终端”中运行 brew install whisper-cpp 安装（需要 Homebrew，brew.sh），然后再次点击按钮。',
    'Nie znaleziono silnika whisper-server. Zainstaluj go w Terminalu poleceniem „brew install whisper-cpp” (wymaga Homebrew, brew.sh), a potem naciśnij przycisk jeszcze raz.'
  ],
  'Сбой распознавания, потеряно фраз: {n}. Вопрос можно ввести вручную.': [
    'Speech recognition failed, phrases lost: {n}. You can type the question in.',
    'Збій розпізнавання, втрачено фраз: {n}. Питання можна ввести вручну.',
    '语音识别出错，已丢失 {n} 句。您可以手动输入问题。',
    'Błąd rozpoznawania mowy, utracone frazy: {n}. Pytanie możesz wpisać ręcznie.'
  ],
  'Распознавание не успевает за речью, пропущено фраз: {n}. Выберите модель поменьше в «Настройки → Распознавание».': [
    'Speech recognition cannot keep up, phrases skipped: {n}. Choose a smaller model in «Settings → Recognition».',
    'Розпізнавання не встигає за мовленням, пропущено фраз: {n}. Виберіть меншу модель у «Налаштування → Розпізнавання».',
    '语音识别跟不上语速，已跳过 {n} 句。请在“设置 → 语音识别”中选择更小的模型。',
    'Rozpoznawanie mowy nie nadąża, pominięte frazy: {n}. Wybierz mniejszy model w „Ustawienia → Rozpoznawanie”.'
  ],
  'не загрузилась библиотека whisper.cpp — переустановите движок в Терминале: brew reinstall whisper-cpp': [
    'a whisper.cpp library failed to load — reinstall the engine in Terminal: brew reinstall whisper-cpp',
    'не завантажилася бібліотека whisper.cpp — перевстановіть рушій у Терміналі: brew reinstall whisper-cpp',
    'whisper.cpp 的库加载失败 — 请在“终端”中重新安装引擎：brew reinstall whisper-cpp',
    'nie załadowała się biblioteka whisper.cpp — zainstaluj silnik ponownie w Terminalu: brew reinstall whisper-cpp'
  ],
  Быстрый: ['Fast', 'Швидкий', '快速', 'Szybki'],
  '≈150 МБ': ['≈150 MB', '≈150 МБ', '≈150 MB', '≈150 MB'],
  'Самая лёгкая модель.': ['The lightest model.', 'Найлегша модель.', '最轻量的模型。', 'Najlżejszy model.'],
  Точнее: ['More accurate', 'Точніше', '更准确', 'Dokładniejszy'],
  '≈490 МБ': ['≈490 MB', '≈490 МБ', '≈490 MB', '≈490 MB'],
  'Медленнее, но лучше на акцентах.': [
    'Slower, but better with accents.',
    'Повільніше, але краще з акцентами.',
    '较慢，但对口音识别更好。',
    'Wolniejszy, ale lepiej radzi sobie z akcentami.'
  ],
  Максимум: ['Maximum', 'Максимум', '最高', 'Maksimum'],
  '≈580 МБ': ['≈580 MB', '≈580 МБ', '≈580 MB', '≈580 MB'],
  'Large v3 Turbo — лучшая точность. Первый запуск прогревается.': [
    'Large v3 Turbo — the best accuracy. The first start warms up.',
    'Large v3 Turbo — найкраща точність. Перший запуск прогрівається.',
    'Large v3 Turbo — 准确度最高。首次启动需要预热。',
    'Large v3 Turbo — najlepsza dokładność. Pierwsze uruchomienie wymaga rozgrzewki.'
  ],
  'На macOS движок ставится отдельно, в Терминале:': [
    'On macOS the engine is installed separately, in Terminal:',
    'На macOS рушій установлюється окремо, у Терміналі:',
    '在 macOS 上需要在“终端”中单独安装引擎：',
    'W systemie macOS silnik instaluje się osobno, w Terminalu:'
  ],
  'Модель приложение скачает само.': [
    'The app downloads the model itself.',
    'Модель застосунок завантажить сам.',
    '模型由应用自动下载。',
    'Model aplikacja pobierze sama.'
  ],
  'нет доступа «Запись экрана и системного звука». Включите Serotonin в Системных настройках → Конфиденциальность и безопасность и перезапустите приложение': [
    'no “Screen & System Audio Recording” access. Turn Serotonin on in System Settings → Privacy & Security and restart the app',
    'немає доступу «Запис екрана й системного звуку». Увімкніть Serotonin у Системних налаштуваннях → Приватність і безпека та перезапустіть застосунок',
    '没有“录屏与系统录音”权限。请在“系统设置 → 隐私与安全性”中打开 Serotonin，然后重新启动应用',
    'brak dostępu „Nagrywanie ekranu i dźwięku systemowego”. Włącz Serotonin w Ustawienia systemowe → Prywatność i ochrona i uruchom aplikację ponownie'
  ],
  'macOS не отдаёт системный звук. Включите Serotonin в Системных настройках → Конфиденциальность и безопасность → «Запись экрана и системного звука» и перезапустите приложение':
    [
      'macOS does not provide the system audio. Turn Serotonin on in System Settings → Privacy & Security → “Screen & System Audio Recording” and restart the app',
      'macOS не віддає системний звук. Увімкніть Serotonin у Системних налаштуваннях → Приватність і безпека → «Запис екрана й системного звуку» та перезапустіть застосунок',
      'macOS 未提供系统声音。请在“系统设置 → 隐私与安全性 → 录屏与系统录音”中打开 Serotonin，然后重新启动应用',
      'macOS nie udostępnia dźwięku systemowego. Włącz Serotonin w Ustawienia systemowe → Prywatność i ochrona → „Nagrywanie ekranu i dźwięku systemowego” i uruchom aplikację ponownie'
    ],
  'нет доступа к микрофону. Включите Serotonin в Системных настройках → Конфиденциальность и безопасность → «Микрофон»': [
    'no microphone access. Turn Serotonin on in System Settings → Privacy & Security → Microphone',
    'немає доступу до мікрофона. Увімкніть Serotonin у Системних налаштуваннях → Приватність і безпека → «Мікрофон»',
    '没有麦克风权限。请在“系统设置 → 隐私与安全性 → 麦克风”中打开 Serotonin',
    'brak dostępu do mikrofonu. Włącz Serotonin w Ustawienia systemowe → Prywatność i ochrona → „Mikrofon”'
  ],
  'Запись экрана и системного звука': [
    'Screen & System Audio Recording',
    'Запис екрана й системного звуку',
    '录屏与系统录音',
    'Nagrywanie ekranu i dźwięku systemowego'
  ],
  'Открыть Системные настройки: {pane}': [
    'Open System Settings: {pane}',
    'Відкрити Системні налаштування: {pane}',
    '打开系统设置：{pane}',
    'Otwórz Ustawienia systemowe: {pane}'
  ],
  'Нет доступа к микрофону: ваша речь не распознаётся.': [
    'No microphone access: your speech is not recognized.',
    'Немає доступу до мікрофона: ваше мовлення не розпізнається.',
    '没有麦克风权限：无法识别您的语音。',
    'Brak dostępu do mikrofonu: Twoja mowa nie jest rozpoznawana.'
  ],
  'Нет доступа «Запись экрана и системного звука»: без него не слышен собеседник и не работают снимки экрана.': [
    'No “Screen & System Audio Recording” access: without it the other person is not heard and screenshots do not work.',
    'Немає доступу «Запис екрана й системного звуку»: без нього не чути співрозмовника і не працюють знімки екрана.',
    '没有“录屏与系统录音”权限：听不到对方的声音，也无法截屏。',
    'Brak dostępu „Nagrywanie ekranu i dźwięku systemowego”: bez niego nie słychać rozmówcy i nie działają zrzuty ekranu.'
  ],
  'Включите Serotonin в списке и перезапустите приложение.': [
    'Turn Serotonin on in the list and restart the app.',
    'Увімкніть Serotonin у списку та перезапустіть застосунок.',
    '请在列表中打开 Serotonin，然后重新启动应用。',
    'Włącz Serotonin na liście i uruchom aplikację ponownie.'
  ],
  'Тишина. Проверьте выбранный микрофон и его громкость в Системных настройках → Звук.': [
    'Silence. Check the selected microphone and its volume in System Settings → Sound.',
    'Тиша. Перевірте вибраний мікрофон і його гучність у Системних налаштуваннях → Звук.',
    '无声。请检查所选麦克风及其在“系统设置 → 声音”中的音量。',
    'Cisza. Sprawdź wybrany mikrofon i jego głośność w Ustawienia systemowe → Dźwięk.'
  ],
  'Весь звук, который играет Mac. Нужен доступ «Запись экрана и системного звука».': [
    'Everything the Mac plays. Needs “Screen & System Audio Recording” access.',
    'Увесь звук, який грає Mac. Потрібен доступ «Запис екрана й системного звуку».',
    'Mac 播放的全部声音。需要“录屏与系统录音”权限。',
    'Cały dźwięk odtwarzany przez Maca. Wymaga dostępu „Nagrywanie ekranu i dźwięku systemowego”.'
  ],
  'Если при проверке тишина, хотя звук играет, посмотрите, включён ли Serotonin в этом списке.': [
    'If the check hears silence while sound is playing, see whether Serotonin is on in this list.',
    'Якщо під час перевірки тиша, хоча звук грає, перевірте, чи ввімкнено Serotonin у цьому списку.',
    '如果正在播放声音但检测为无声，请查看 Serotonin 是否已在此列表中打开。',
    'Jeśli podczas sprawdzania słychać ciszę, choć dźwięk jest odtwarzany, sprawdź, czy Serotonin jest włączony na tej liście.'
  ],
  'Хранилище ключей (Связка ключей)': ['Key storage (Keychain)', 'Сховище ключів (В’язка ключів)', '密钥存储（钥匙串）', 'Magazyn kluczy (Pęk kluczy)'],
  'Ключи шифруются системой macOS под вашей учётной записью': [
    'Keys are encrypted by macOS under your user account',
    'Ключі шифруються системою macOS під вашим обліковим записом',
    '密钥由 macOS 使用您的用户帐户加密',
    'Klucze są szyfrowane przez macOS na Twoim koncie użytkownika'
  ],
  'Системный флаг NSWindowSharingNone доступен. Результат зависит от способа захвата — проверьте у получателя: начните демонстрацию экрана и попросите собеседника сказать, видно ли окно подсказок.':
    [
      'The NSWindowSharingNone system flag is available. The result depends on the capture method — check on the receiving side: start screen sharing and ask the other person whether the hint window is visible.',
      'Системний прапорець NSWindowSharingNone доступний. Результат залежить від способу захоплення — перевірте в отримувача: почніть демонстрацію екрана й попросіть співрозмовника сказати, чи видно вікно підказок.',
      '系统标志 NSWindowSharingNone 可用。结果取决于捕获方式 — 请在接收方检查：开始屏幕共享，并让对方说明是否能看到提示窗口。',
      'Flaga systemowa NSWindowSharingNone jest dostępna. Wynik zależy od sposobu przechwytywania — sprawdź po stronie odbiorcy: zacznij udostępniać ekran i poproś rozmówcę, aby powiedział, czy widzi okno podpowiedzi.'
    ],
  'Системное шифрование (Связка ключей) недоступно — ключ не сохранён': [
    'System encryption (Keychain) is unavailable — the key was not saved',
    'Системне шифрування (В’язка ключів) недоступне — ключ не збережено',
    '系统加密（钥匙串）不可用 — 密钥未保存',
    'Szyfrowanie systemowe (Pęk kluczy) jest niedostępne — klucz nie został zapisany'
  ],
  'Ключ шифруется macOS (Связка ключей) и не попадает в настройки, логи и экспорт.': [
    'The key is encrypted by macOS (Keychain) and never ends up in settings, logs or exports.',
    'Ключ шифрується macOS (В’язка ключів) і не потрапляє в налаштування, журнали й експорт.',
    '密钥由 macOS（钥匙串）加密，不会出现在设置、日志和导出中。',
    'Klucz jest szyfrowany przez macOS (Pęk kluczy) i nie trafia do ustawień, logów ani eksportu.'
  ],
  'ключ зашифрован': ['key encrypted', 'ключ зашифровано', '密钥已加密', 'klucz zaszyfrowany'],
  'Это системный флаг macOS (NSWindowSharingNone), и программы на ScreenCaptureKit могут его не учитывать. Он': [
    'This is a macOS system flag (NSWindowSharingNone), and programs built on ScreenCaptureKit may ignore it. It',
    'Це системний прапорець macOS (NSWindowSharingNone), і програми на ScreenCaptureKit можуть його не враховувати. Він',
    '这是 macOS 系统标志（NSWindowSharingNone），基于 ScreenCaptureKit 的程序可能会忽略它。它',
    'To flaga systemowa macOS (NSWindowSharingNone), a programy oparte na ScreenCaptureKit mogą ją ignorować. Ona'
  ],
  'На macOS ни один способ захвата нами не проверен — проверьте сами по шагам выше.': [
    'On macOS we have not checked any capture method — check it yourself with the steps above.',
    'На macOS ми не перевірили жодного способу захоплення — перевірте самі за кроками вище.',
    '在 macOS 上我们尚未验证任何捕获方式 — 请按上述步骤自行检查。',
    'W systemie macOS nie sprawdziliśmy żadnego sposobu przechwytywania — sprawdź samodzielnie według kroków powyżej.'
  ],
  'Тот же системный флаг. Если на звонке попросят показать экран, окна Serotonin могут не попасть в поток — но вы их видите. Не гарантия: зависит от программы захвата.':
    [
      'The same system flag. If you are asked to share your screen on a call, Serotonin windows may stay out of the stream — but you still see them. Not a guarantee: it depends on the capture program.',
      'Той самий системний прапорець. Якщо під час дзвінка попросять показати екран, вікна Serotonin можуть не потрапити в потік — але ви їх бачите. Не гарантія: залежить від програми захоплення.',
      '同一个系统标志。如果通话中被要求共享屏幕，Serotonin 的窗口可能不会出现在画面中 — 但您自己能看到。这不是保证：取决于捕获程序。',
      'Ta sama flaga systemowa. Jeśli podczas rozmowy poproszą Cię o udostępnienie ekranu, okna Serotonin mogą nie trafić do transmisji — ale Ty je widzisz. To nie gwarancja: zależy od programu przechwytującego.'
    ],
  '. Ключи — в отдельном файле, зашифрованном macOS (Связка ключей). Сырое аудио не сохраняется.': [
    '. Keys are in a separate file encrypted by macOS (Keychain). Raw audio is never saved.',
    '. Ключі — в окремому файлі, зашифрованому macOS (В’язка ключів). Сире аудіо не зберігається.',
    '。密钥保存在由 macOS（钥匙串）加密的单独文件中。原始音频不会被保存。',
    '. Klucze — w osobnym pliku zaszyfrowanym przez macOS (Pęk kluczy). Surowe audio nie jest zapisywane.'
  ],
  'Работают из любой программы (IDE, Zoom, OBS) и не перехватывают остальной ввод. Нажмите «Изменить», затем сочетание с ⌃, ⌥, ⇧ или ⌘.': [
    'They work from any program (IDE, Zoom, OBS) and do not intercept other input. Press “Change”, then a combination with ⌃, ⌥, ⇧ or ⌘.',
    'Працюють із будь-якої програми (IDE, Zoom, OBS) і не перехоплюють решту вводу. Натисніть «Змінити», потім сполучення з ⌃, ⌥, ⇧ або ⌘.',
    '在任何程序（IDE、Zoom、OBS）中均可使用，不会拦截其他输入。点击“更改”，然后按包含 ⌃、⌥、⇧ 或 ⌘ 的组合键。',
    'Działają z poziomu każdego programu (IDE, Zoom, OBS) i nie przechwytują pozostałych klawiszy. Naciśnij „Zmień”, a następnie kombinację z ⌃, ⌥, ⇧ lub ⌘.'
  ],
  // main/audio
  'Недопустимый ID захвата': ['Invalid capture ID', 'Неприпустимий ID захоплення', '无效的捕获 ID', 'Nieprawidłowy identyfikator przechwytywania'],
  'Недопустимое устройство вывода': ['Invalid output device', 'Неприпустимий пристрій виводу', '无效的输出设备', 'Nieprawidłowe urządzenie wyjściowe'],
  'Сочетание {keys} уже назначено на «{action}». Выберите другое.': [
    '{keys} is already assigned to “{action}”. Choose another one.',
    'Сполучення {keys} уже призначено на «{action}». Виберіть інше.',
    '{keys} 已分配给“{action}”。请选择其他组合。',
    'Skrót {keys} jest już przypisany do „{action}”. Wybierz inny.'
  ],
  'Сочетание {keys} занято системой или другой программой, прежняя клавиша осталась. Выберите другое.': [
    '{keys} is taken by the system or another program; the previous key is kept. Choose another one.',
    'Сполучення {keys} зайняте системою або іншою програмою, попередню клавішу збережено. Виберіть інше.',
    '{keys} 已被系统或其他程序占用，原来的按键保持不变。请选择其他组合。',
    'Skrót {keys} jest zajęty przez system lub inny program, zachowano poprzedni klawisz. Wybierz inny.'
  ],
  'Сочетание {keys} нельзя использовать как глобальное, прежняя клавиша осталась. Выберите другое.': [
    '{keys} cannot be used as a global shortcut; the previous key is kept. Choose another one.',
    'Сполучення {keys} не можна використати як глобальне, попередню клавішу збережено. Виберіть інше.',
    '{keys} 不能用作全局快捷键，原来的按键保持不变。请选择其他组合。',
    'Skrótu {keys} nie można użyć jako globalnego, zachowano poprzedni klawisz. Wybierz inny.'
  ],
  'Захват отменён': ['Capture cancelled', 'Захоплення скасовано', '捕获已取消', 'Przechwytywanie anulowane'],
  'Захват уже запущен': ['Capture is already running', 'Захоплення вже запущено', '捕获已在运行', 'Przechwytywanie już trwa'],
  // main/budget
  'Достигнут лимит ${perSessionUsd} на сессию': [
    'Limit of ${perSessionUsd} per session reached',
    'Досягнуто ліміту ${perSessionUsd} на сесію',
    '已达到每次会话 ${perSessionUsd} 的上限',
    'Osiągnięto limit ${perSessionUsd} na sesję'
  ],
  'Достигнут лимит ${perDayUsd} в день': [
    'Limit of ${perDayUsd} per day reached',
    'Досягнуто ліміту ${perDayUsd} на день',
    '已达到每天 ${perDayUsd} 的上限',
    'Osiągnięto limit ${perDayUsd} dziennie'
  ],
  // main/context
  'Файл больше 15 МБ': ['The file is larger than 15 MB', 'Файл більший за 15 МБ', '文件大于 15 MB', 'Plik jest większy niż 15 MB'],
  'Файл пустой': ['The file is empty', 'Файл порожній', '文件为空', 'Plik jest pusty'],
  'Не удалось прочитать файл: его удалили или переместили, он занят другой программой или к нему нет доступа.': [
    'Could not read the file: it was deleted or moved, is in use by another program, or access to it is denied.',
    'Не вдалося прочитати файл: його видалили або перемістили, він зайнятий іншою програмою або до нього немає доступу.',
    '无法读取文件：文件已被删除或移动、正被其他程序占用，或没有访问权限。',
    'Nie udało się odczytać pliku: został usunięty lub przeniesiony, jest używany przez inny program albo brak do niego dostępu.'
  ],
  'В документе нет текста': ['The document has no text', 'У документі немає тексту', '文档中没有文字', 'W dokumencie nie ma tekstu'],
  'В документе нет текста. Если текст в нём на картинках, распознайте его в другой программе и добавьте кнопкой «Вставить текст».': [
    'The document has no text. If its text is in pictures, recognize it in another program and add it with the “Paste text” button.',
    'У документі немає тексту. Якщо текст у ньому на зображеннях, розпізнайте його в іншій програмі й додайте кнопкою «Вставити текст».',
    '文档中没有文字。如果文字在图片中，请用其他程序识别后通过“粘贴文本”按钮添加。',
    'W dokumencie nie ma tekstu. Jeśli tekst jest na obrazkach, rozpoznaj go w innym programie i dodaj przyciskiem „Wklej tekst”.'
  ],
  'В документе нет текста: похоже, это скан. Распознайте его в программе с OCR и импортируйте результат или добавьте текст кнопкой «Вставить текст».': [
    'The document has no text: it looks like a scan. Recognize it in a program with OCR and import the result, or add the text with the “Paste text” button.',
    'У документі немає тексту: схоже, це скан. Розпізнайте його в програмі з OCR та імпортуйте результат або додайте текст кнопкою «Вставити текст».',
    '文档中没有文字，看起来是扫描件。请用带 OCR 的程序识别后再导入结果，或通过“粘贴文本”按钮添加文字。',
    'W dokumencie nie ma tekstu: wygląda na skan. Rozpoznaj go w programie z OCR i zaimportuj wynik albo dodaj tekst przyciskiem „Wklej tekst”.'
  ],
  'Страницы без текста пропущены: {list}. Если это сканы, распознайте их в программе с OCR.': [
    'Pages without text were skipped: {list}. If they are scans, recognize them in a program with OCR.',
    'Сторінки без тексту пропущено: {list}. Якщо це скани, розпізнайте їх у програмі з OCR.',
    '已跳过没有文字的页面：{list}。如果是扫描页，请用带 OCR 的程序识别。',
    'Pominięto strony bez tekstu: {list}. Jeśli to skany, rozpoznaj je w programie z OCR.'
  ],
  'Документ защищён паролем. Откройте его, сохраните копию без пароля и импортируйте её.': [
    'The document is protected with a password. Open it, save a copy without the password and import that copy.',
    'Документ захищено паролем. Відкрийте його, збережіть копію без пароля та імпортуйте її.',
    '文档受密码保护。请打开文档，另存为无密码的副本后再导入。',
    'Dokument jest chroniony hasłem. Otwórz go, zapisz kopię bez hasła i zaimportuj ją.'
  ],
  'Это документ с паролем или в старом формате DOC. Откройте его, сохраните как DOCX без пароля и импортируйте снова.': [
    'This document has a password or is in the old DOC format. Open it, save it as DOCX without a password and import it again.',
    'Це документ із паролем або в старому форматі DOC. Відкрийте його, збережіть як DOCX без пароля та імпортуйте знову.',
    '该文档带有密码或是旧的 DOC 格式。请打开后另存为无密码的 DOCX，然后重新导入。',
    'Ten dokument ma hasło lub jest w starym formacie DOC. Otwórz go, zapisz jako DOCX bez hasła i zaimportuj ponownie.'
  ],
  'В документе слишком много текста (больше {n} млн символов). Разделите его на части или импортируйте только нужное.': [
    'The document has too much text (more than {n} million characters). Split it into parts or import only what you need.',
    'У документі забагато тексту (понад {n} млн символів). Розділіть його на частини або імпортуйте лише потрібне.',
    '文档文字过多（超过 {n} 百万字符）。请拆分文档或只导入需要的部分。',
    'W dokumencie jest zbyt dużo tekstu (ponad {n} mln znaków). Podziel go na części lub zaimportuj tylko to, co potrzebne.'
  ],
  'Для разбора документа нужно слишком много памяти. Сохраните его заново, разделите на части или добавьте текст кнопкой «Вставить текст».': [
    'Reading the document takes too much memory. Save it again, split it into parts or add the text with the “Paste text” button.',
    'Для розбору документа потрібно забагато пам’яті. Збережіть його заново, розділіть на частини або додайте текст кнопкою «Вставити текст».',
    '解析该文档需要过多内存。请重新保存、拆分文档，或通过“粘贴文本”按钮添加文字。',
    'Odczytanie dokumentu wymaga zbyt dużo pamięci. Zapisz go ponownie, podziel na części lub dodaj tekst przyciskiem „Wklej tekst”.'
  ],
  'Документ разбирается слишком долго, импорт остановлен. Сохраните его заново, разделите на части или добавьте текст кнопкой «Вставить текст».': [
    'Reading the document takes too long, so the import was stopped. Save it again, split it into parts or add the text with the “Paste text” button.',
    'Документ розбирається надто довго, імпорт зупинено. Збережіть його заново, розділіть на частини або додайте текст кнопкою «Вставити текст».',
    '解析文档耗时过长，导入已停止。请重新保存、拆分文档，或通过“粘贴文本”按钮添加文字。',
    'Odczytywanie dokumentu trwa zbyt długo, import przerwano. Zapisz go ponownie, podziel na części lub dodaj tekst przyciskiem „Wklej tekst”.'
  ],
  'При разборе документа произошёл сбой. Попробуйте ещё раз, сохраните документ заново или добавьте текст кнопкой «Вставить текст».': [
    'Something failed while reading the document. Try again, save the document again or add the text with the “Paste text” button.',
    'Під час розбору документа стався збій. Спробуйте ще раз, збережіть документ заново або додайте текст кнопкою «Вставити текст».',
    '解析文档时出错。请重试、重新保存文档，或通过“粘贴文本”按钮添加文字。',
    'Wystąpił błąd podczas odczytywania dokumentu. Spróbuj jeszcze raz, zapisz dokument ponownie lub dodaj tekst przyciskiem „Wklej tekst”.'
  ],
  'Файл повреждён или это не PDF. Откройте его в программе просмотра и сохраните заново.': [
    'The file is damaged or is not a PDF. Open it in a viewer and save it again.',
    'Файл пошкоджено або це не PDF. Відкрийте його в програмі перегляду та збережіть заново.',
    '文件已损坏或不是 PDF。请在阅读器中打开并重新保存。',
    'Plik jest uszkodzony lub to nie PDF. Otwórz go w przeglądarce plików PDF i zapisz ponownie.'
  ],
  'Файл повреждён или это не DOCX. Откройте его в Word и сохраните заново.': [
    'The file is damaged or is not a DOCX. Open it in Word and save it again.',
    'Файл пошкоджено або це не DOCX. Відкрийте його у Word і збережіть заново.',
    '文件已损坏或不是 DOCX。请用 Word 打开并重新保存。',
    'Plik jest uszkodzony lub to nie DOCX. Otwórz go w programie Word i zapisz ponownie.'
  ],
  'Формат {ext} не поддерживается — используйте PDF, DOCX, TXT или MD': [
    'Format {ext} is not supported — use PDF, DOCX, TXT or MD',
    'Формат {ext} не підтримується — використовуйте PDF, DOCX, TXT або MD',
    '不支持 {ext} 格式 — 请使用 PDF、DOCX、TXT 或 MD',
    'Format {ext} nie jest obsługiwany — użyj PDF, DOCX, TXT lub MD'
  ],
  'Файлы без расширения не поддерживаются — используйте PDF, DOCX, TXT или MD': [
    'Files without an extension are not supported — use PDF, DOCX, TXT or MD',
    'Файли без розширення не підтримуються — використовуйте PDF, DOCX, TXT або MD',
    '不支持无扩展名的文件 — 请使用 PDF、DOCX、TXT 或 MD',
    'Pliki bez rozszerzenia nie są obsługiwane — użyj PDF, DOCX, TXT lub MD'
  ],
  '## Страница {i}\n{v}': ['## Page {i}\n{v}', '## Сторінка {i}\n{v}', '## 第 {i} 页\n{v}', '## Strona {i}\n{v}'],
  // main
  'Быстрый ответ': ['Quick answer', 'Швидка відповідь', '快速回答', 'Szybka odpowiedź'],
  'Сказать вслух': ['Say aloud', 'Сказати вголос', '直接说出口', 'Do powiedzenia'],
  'Подробный ответ': ['Detailed answer', 'Детальна відповідь', '详细回答', 'Szczegółowa odpowiedź'],
  Изображения: ['Vision', 'Зображення', '图像', 'Obrazy'],
  'Хранилище ключей (DPAPI)': ['Key storage (DPAPI)', 'Сховище ключів (DPAPI)', '密钥存储（DPAPI）', 'Magazyn kluczy (DPAPI)'],
  'Ключи шифруются системой Windows под вашей учётной записью': [
    'Keys are encrypted by Windows under your user account',
    'Ключі шифруються системою Windows під вашим обліковим записом',
    '密钥由 Windows 使用您的用户帐户加密',
    'Klucze są szyfrowane przez system Windows na Twoim koncie użytkownika'
  ],
  'Шифрование недоступно — ключи не сохраняются': [
    'Encryption unavailable — keys are not saved',
    'Шифрування недоступне — ключі не зберігаються',
    '加密不可用 — 密钥不会被保存',
    'Szyfrowanie niedostępne — klucze nie są zapisywane'
  ],
  'Распознавание речи': ['Speech recognition', 'Розпізнавання мовлення', '语音识别', 'Rozpoznawanie mowy'],
  'Не установлено — откройте «Речь и звук» → «Установить»': [
    'Not installed — open «Speech & audio» → «Install»',
    'Не встановлено — відкрийте «Мовлення і звук» → «Встановити»',
    '未安装 — 打开“语音与音频”→“安装”',
    'Nie zainstalowano — otwórz „Mowa i dźwięk” → „Zainstaluj”'
  ],
  'whisper {model} запущен локально, последняя задержка {ms} мс': [
    'whisper {model} running locally, last latency {ms} ms',
    'whisper {model} запущено локально, остання затримка {ms} мс',
    'whisper {model} 在本地运行，最近延迟 {ms} 毫秒',
    'whisper {model} działa lokalnie, ostatnie opóźnienie {ms} ms'
  ],
  'whisper {model} запущен локально': [
    'whisper {model} running locally',
    'whisper {model} запущено локально',
    'whisper {model} 在本地运行',
    'whisper {model} działa lokalnie'
  ],
  'не запускается': ['does not start', 'не запускається', '无法启动', 'nie uruchamia się'],
  'Модель не выбрана': ['No model selected', 'Модель не вибрано', '未选择模型', 'Nie wybrano modelu'],
  '{label} · {model} — соединение {ms} мс': [
    '{label} · {model} — connected in {ms} ms',
    '{label} · {model} — з’єднання {ms} мс',
    '{label} · {model} — 连接 {ms} 毫秒',
    '{label} · {model} — połączenie {ms} ms'
  ],
  локально: ['local', 'локально', '本地', 'lokalnie'],
  'Горячие клавиши': ['Shortcuts', 'Гарячі клавіші', '快捷键', 'Skróty klawiszowe'],
  'Конфликты: {v}': ['Conflicts: {v}', 'Конфлікти: {v}', '冲突：{v}', 'Konflikty: {v}'],
  'Все сочетания зарегистрированы, конфликтов нет': [
    'All shortcuts registered, no conflicts',
    'Усі сполучення зареєстровано, конфліктів немає',
    '所有快捷键均已注册，无冲突',
    'Wszystkie skróty zarejestrowane, brak konfliktów'
  ],
  'Защита окна подсказок от захвата': [
    'Hide the hints window from capture',
    'Захист вікна підказок від захоплення',
    '提示窗口防捕获保护',
    'Ochrona okna podpowiedzi przed przechwytywaniem'
  ],
  'Системный флаг WDA_EXCLUDEFROMCAPTURE доступен. Результат зависит от способа захвата — проверьте у получателя: начните демонстрацию экрана и попросите собеседника сказать, видно ли окно подсказок.':
    [
      'The WDA_EXCLUDEFROMCAPTURE system flag is available. The result depends on how the screen is captured — check on the receiving side: start screen sharing and ask the other person whether they can see the hints window.',
      'Системний прапорець WDA_EXCLUDEFROMCAPTURE доступний. Результат залежить від способу захоплення — перевірте в отримувача: почніть демонстрацію екрана й попросіть співрозмовника сказати, чи видно вікно підказок.',
      '系统标志 WDA_EXCLUDEFROMCAPTURE 可用。效果取决于捕获方式 — 请在接收端确认：开始屏幕共享，并请对方告诉您是否能看到提示窗口。',
      'Flaga systemowa WDA_EXCLUDEFROMCAPTURE jest dostępna. Wynik zależy od sposobu przechwytywania — sprawdź po stronie odbiorcy: zacznij udostępniać ekran i poproś rozmówcę, aby powiedział, czy widzi okno podpowiedzi.'
    ],
  'Нужна Windows 10 2004 или новее': [
    'Requires Windows 10 2004 or newer',
    'Потрібна Windows 10 2004 або новіша',
    '需要 Windows 10 2004 或更高版本',
    'Wymaga systemu Windows 10 w wersji 2004 lub nowszej'
  ],
  'Офлайн-режим': ['Offline mode', 'Офлайн-режим', '离线模式', 'Tryb offline'],
  'Внешний запрос НЕ заблокирован': [
    'An external request was NOT blocked',
    'Зовнішній запит НЕ заблоковано',
    '外部请求未被阻止',
    'Zewnętrzne żądanie NIE zostało zablokowane'
  ],
  'Внешние адреса заблокированы на уровне приложения': [
    'External addresses are blocked by the app',
    'Зовнішні адреси заблоковано на рівні застосунку',
    '外部地址已在应用层面被阻止',
    'Adresy zewnętrzne są blokowane przez aplikację'
  ],
  'Выключен: разрешены запросы к выбранным провайдерам': [
    'Off: requests to the selected providers are allowed',
    'Вимкнено: дозволено запити до вибраних провайдерів',
    '已关闭：允许向所选提供商发送请求',
    'Wyłączony: dozwolone są żądania do wybranych dostawców'
  ],
  'Локальный OCR': ['Local OCR', 'Локальний OCR', '本地 OCR', 'Lokalny OCR'],
  'Установлен (eng, rus, ukr)': ['Installed (eng, rus, ukr)', 'Встановлено (eng, rus, ukr)', '已安装（eng、rus、ukr）', 'Zainstalowany (eng, rus, ukr)'],
  'Не установлен — нужен только для моделей без vision': [
    'Not installed — only needed for models without vision',
    'Не встановлено — потрібен лише для моделей без vision',
    '未安装 — 仅不支持视觉的模型需要',
    'Nie zainstalowano — potrzebny tylko dla modeli bez vision'
  ],
  'Локальная база': ['Local database', 'Локальна база', '本地数据库', 'Lokalna baza danych'],
  'Целостность в порядке': ['Integrity OK', 'Цілісність у порядку', '完整性正常', 'Integralność w porządku'],
  'Проблема: {integrity}': ['Problem: {integrity}', 'Проблема: {integrity}', '问题：{integrity}', 'Problem: {integrity}'],
  Тезисы: ['Talking points', 'Тези', '要点', 'Punkty do omówienia'],
  Подробно: ['Deep dive', 'Детально', '详细', 'Szczegółowo'],
  Экран: ['Screen', 'Екран', '屏幕', 'Ekran'],
  'Сессия не найдена': ['Session not found', 'Сесію не знайдено', '未找到会话', 'Nie znaleziono sesji'],
  Сессия: ['Session', 'Сесія', '会话', 'Sesja'],
  'Начало: {v}': ['Started: {v}', 'Початок: {v}', '开始时间：{v}', 'Początek: {v}'],
  '## Вопросы и ответы': ['## Questions and answers', '## Питання та відповіді', '## 问题与回答', '## Pytania i odpowiedzi'],
  '{ms} мс': ['{ms} ms', '{ms} мс', '{ms} 毫秒', '{ms} ms'],
  '## Транскрипт': ['## Transcript', '## Транскрипт', '## 转录', '## Transkrypcja'],
  Собеседник: ['Interviewer', 'Співрозмовник', '对方', 'Rozmówca'],
  Я: ['Me', 'Я', '我', 'Ja'],
  Основной: ['Main', 'Основний', '主要', 'Główny'],
  облако: ['cloud', 'хмара', '云端', 'chmura'],
  'не проверено': ['not tested', 'не перевірено', '未检查', 'nie sprawdzono'],
  'последний запрос с ошибкой': ['last request failed', 'останній запит з помилкою', '上次请求出错', 'ostatnie żądanie zakończone błędem'],
  'модель не выбрана': ['no model selected', 'модель не вибрано', '未选择模型', 'nie wybrano modelu'],
  'проверка не пройдена': ['check failed', 'перевірку не пройдено', '检查未通过', 'sprawdzenie nieudane'],
  'только локальный OCR': ['local OCR only', 'лише локальний OCR', '仅本地 OCR', 'tylko lokalny OCR'],
  'выкл.': ['off', 'вимк.', '关闭', 'wył.'],
  'офлайн-режим: внешние вызовы заблокированы': [
    'offline mode: external calls blocked',
    'офлайн-режим: зовнішні виклики заблоковано',
    '离线模式：外部调用已阻止',
    'tryb offline: połączenia zewnętrzne zablokowane'
  ],
  онлайн: ['online', 'онлайн', '在线', 'online'],
  'не поддерживается этой версией Windows': [
    'not supported by this version of Windows',
    'не підтримується цією версією Windows',
    '此 Windows 版本不支持',
    'nieobsługiwane przez tę wersję systemu Windows'
  ],
  'флаг установлен — работает не со всеми программами захвата, проверьте у получателя': [
    'flag set — not every capture tool honours it, check on the receiving side',
    'прапорець встановлено — працює не з усіма програмами захоплення, перевірте в отримувача',
    '标志已设置 — 并非所有捕获程序都遵守它，请在接收端确认',
    'flaga ustawiona — nie każdy program przechwytujący ją uwzględnia, sprawdź po stronie odbiorcy'
  ],
  'включится при показе подсказок': [
    'turns on when the hints are shown',
    'увімкнеться, коли з’являться підказки',
    '显示提示时启用',
    'włączy się po wyświetleniu podpowiedzi'
  ],
  скрыт: ['hidden', 'приховано', '已隐藏', 'ukryte'],
  развёрнут: ['expanded', 'розгорнуто', '展开', 'rozwinięte'],
  компактный: ['compact', 'компактний', '紧凑', 'kompaktowe'],
  'Свёрнуто в трей. Нажмите значок, чтобы открыть.': [
    'Minimized to the tray. Click the icon to open.',
    'Згорнуто в трей. Натисніть значок, щоб відкрити.',
    '已最小化到托盘。点击图标即可打开。',
    'Zminimalizowano do zasobnika. Kliknij ikonę, aby otworzyć.'
  ],
  '{accel} ({action}) занято другой программой': [
    '{accel} ({action}) is taken by another app',
    '{accel} ({action}) зайняте іншою програмою',
    '{accel}（{action}）已被其他程序占用',
    '{accel} ({action}) — skrót zajęty przez inny program'
  ],
  '{accel} ({action}) — некорректное сочетание': [
    '{accel} ({action}) — invalid shortcut',
    '{accel} ({action}) — некоректне сполучення',
    '{accel}（{action}）— 无效的组合键',
    '{accel} ({action}) — nieprawidłowy skrót'
  ],
  'Снимки экрана выключены — разрешите их в «Настройки → Приватность»': [
    'Screenshots are off — allow them in «Settings → Privacy»',
    'Знімки екрана вимкнено — дозвольте їх у «Налаштування → Приватність»',
    '屏幕截图已关闭 — 请在“设置 → 隐私”中允许',
    'Zrzuty ekranu są wyłączone — zezwól na nie w „Ustawienia → Prywatność”'
  ],
  'Не удалось получить изображение экрана': [
    'Could not capture the screen',
    'Не вдалося отримати зображення екрана',
    '无法获取屏幕图像',
    'Nie udało się pobrać obrazu ekranu'
  ],
  'Модель без vision — использован локальный OCR (качество зависит от чёткости текста)': [
    'Model has no vision — local OCR was used (quality depends on how sharp the text is)',
    'Модель без vision — використано локальний OCR (якість залежить від чіткості тексту)',
    '模型不支持视觉 — 已使用本地 OCR（质量取决于文字清晰度）',
    'Model bez vision — użyto lokalnego OCR (jakość zależy od wyrazistości tekstu)'
  ],
  '(OCR не нашёл текста)': ['(OCR found no text)', '(OCR не знайшов тексту)', '（OCR 未找到文字）', '(OCR nie znalazł tekstu)'],
  'Снимок не отправлен: {v}': ['Screenshot not sent: {v}', 'Знімок не надіслано: {v}', '截图未发送：{v}', 'Zrzutu ekranu nie wysłano: {v}'],
  'Аудио не покидает компьютер — распознаётся локально (whisper.cpp)': [
    'Audio never leaves the computer — it is transcribed locally (whisper.cpp)',
    'Аудіо не залишає комп’ютер — розпізнається локально (whisper.cpp)',
    '音频不会离开电脑 — 在本地识别（whisper.cpp）',
    'Audio nie opuszcza komputera — jest rozpoznawane lokalnie (whisper.cpp)'
  ],
  'Провайдеру ответов уходит: текст текущего вопроса, последние минуты транскрипта, подходящие фрагменты CV/JD и заметки профиля': [
    'The answer provider receives: the current question, the last minutes of the transcript, relevant CV/JD excerpts and profile notes',
    'Провайдеру відповідей надсилається: текст поточного питання, останні хвилини транскрипту, доречні фрагменти CV/JD і нотатки профілю',
    '发送给回答提供商的内容：当前问题文本、最近几分钟的转录、相关的简历/职位描述片段以及档案笔记',
    'Do dostawcy odpowiedzi trafia: treść bieżącego pytania, ostatnie minuty transkrypcji, pasujące fragmenty CV/JD i notatki z profilu'
  ],
  'Снимки экрана — только после вашего выделения и подтверждения': [
    'Screenshots — only after you select an area and confirm',
    'Знімки екрана — лише після вашого виділення і підтвердження',
    '屏幕截图 — 仅在您框选并确认之后',
    'Zrzuty ekranu — tylko po zaznaczeniu przez Ciebie obszaru i potwierdzeniu'
  ],
  'История сохраняется только на этом компьютере (SQLite)': [
    'History is stored on this computer only (SQLite)',
    'Історія зберігається лише на цьому комп’ютері (SQLite)',
    '历史记录仅保存在此电脑上（SQLite）',
    'Historia jest zapisywana tylko na tym komputerze (SQLite)'
  ],
  'История не сохраняется': ['History is not saved', 'Історія не зберігається', '不保存历史记录', 'Historia nie jest zapisywana'],
  'Serotonin — слушает': ['Serotonin — listening', 'Serotonin — слухає', 'Serotonin — 正在聆听', 'Serotonin — słucha'],
  'Serotonin — пауза': ['Serotonin — paused', 'Serotonin — пауза', 'Serotonin — 已暂停', 'Serotonin — pauza'],
  'Открыть Serotonin': ['Open Serotonin', 'Відкрити Serotonin', '打开 Serotonin', 'Otwórz Serotonin'],
  'Показать/скрыть подсказки': ['Show/hide hints', 'Показати/сховати підказки', '显示/隐藏提示', 'Pokaż/ukryj podpowiedzi'],
  Пауза: ['Pause', 'Пауза', '暂停', 'Wstrzymaj'],
  Продолжить: ['Resume', 'Продовжити', '继续', 'Wznów'],
  'Начать сессию': ['Start session', 'Почати сесію', '开始会话', 'Rozpocznij sesję'],
  'Завершить сессию': ['End session', 'Завершити сесію', '结束会话', 'Zakończ sesję'],
  'Аварийная остановка': ['Emergency stop', 'Аварійна зупинка', '紧急停止', 'Awaryjne zatrzymanie'],
  Выход: ['Quit', 'Вихід', '退出', 'Zakończ'],
  'Недопустимое окно захвата': ['Invalid capture window', 'Неприпустиме вікно захоплення', '无效的捕获窗口', 'Nieprawidłowe okno przechwytywania'],
  'Нельзя удалить последний профиль': [
    'You cannot delete the last profile',
    'Не можна видалити останній профіль',
    '无法删除最后一个档案',
    'Nie można usunąć ostatniego profilu'
  ],
  'Выберите документ': ['Choose a document', 'Виберіть документ', '选择文档', 'Wybierz dokument'],
  Документы: ['Documents', 'Документи', '文档', 'Dokumenty'],
  'загрузка {name}: {v}%': ['downloading {name}: {v}%', 'завантаження {name}: {v}%', '正在下载 {name}：{v}%', 'pobieranie {name}: {v}%'],
  'не установлено': ['not installed', 'не встановлено', '未安装', 'nie zainstalowano'],
  'whisper {model} · локально · {ms} мс': [
    'whisper {model} · local · {ms} ms',
    'whisper {model} · локально · {ms} мс',
    'whisper {model} · 本地 · {ms} 毫秒',
    'whisper {model} · lokalnie · {ms} ms'
  ],
  'whisper {model} · локально': ['whisper {model} · local', 'whisper {model} · локально', 'whisper {model} · 本地', 'whisper {model} · lokalnie'],
  'whisper {model} · установлен': [
    'whisper {model} · installed',
    'whisper {model} · встановлено',
    'whisper {model} · 已安装',
    'whisper {model} · zainstalowany'
  ],
  'Прошлая сессия завершилась аварийно — её транскрипт сохранён в «Истории».': [
    'The previous session ended unexpectedly — its transcript is saved in «History».',
    'Минула сесія завершилася аварійно — її транскрипт збережено в «Історії».',
    '上次会话异常结束 — 其转录已保存在“历史记录”中。',
    'Poprzednia sesja zakończyła się awaryjnie — jej transkrypcję zapisano w „Historia”.'
  ],
  // main/net
  'Некорректный адрес': ['Invalid address', 'Некоректна адреса', '地址无效', 'Nieprawidłowy adres'],
  'Схема {protocol} запрещена': [
    'The {protocol} scheme is not allowed',
    'Схему {protocol} заборонено',
    '不允许使用 {protocol} 协议',
    'Schemat {protocol} jest niedozwolony'
  ],
  'Логин и пароль в адресе запрещены — используйте поле ключа': [
    'A login and password in the URL are not allowed — use the key field',
    'Логін і пароль в адресі заборонено — використовуйте поле ключа',
    '地址中不允许包含用户名和密码 — 请使用密钥字段',
    'Login i hasło w adresie są niedozwolone — użyj pola klucza'
  ],
  'Незащищённый HTTP вне localhost: ключ и данные идут открытым текстом': [
    'Plain HTTP outside localhost: the key and data travel unencrypted',
    'Незахищений HTTP поза localhost: ключ і дані передаються відкритим текстом',
    'localhost 之外的未加密 HTTP：密钥和数据以明文传输',
    'Niezabezpieczony HTTP poza localhost: klucz i dane są przesyłane otwartym tekstem'
  ],
  'Заблокировано офлайн-режимом': ['Blocked by offline mode', 'Заблоковано офлайн-режимом', '已被离线模式阻止', 'Zablokowano przez tryb offline'],
  'Адрес запрещён политикой приложения': [
    'Address blocked by the app policy',
    'Адресу заборонено політикою застосунку',
    '地址被应用策略禁止',
    'Adres zablokowany przez zasady aplikacji'
  ],
  // main/providers
  'Модель отказалась отвечать (refusal)': [
    'The model refused to answer (refusal)',
    'Модель відмовилася відповідати (refusal)',
    '模型拒绝回答（refusal）',
    'Model odmówił odpowiedzi (refusal)'
  ],
  'Проверьте API-ключ': ['Check the API key', 'Перевірте API-ключ', '请检查 API 密钥', 'Sprawdź klucz API'],
  'Закончился баланс или лимит у провайдера': [
    'Out of balance or quota at the provider',
    'Закінчився баланс або ліміт у провайдера',
    '提供商的余额或额度已用完',
    'Wyczerpane saldo lub limit u dostawcy'
  ],
  'Слишком много запросов — провайдер просит подождать': [
    'Too many requests — the provider asks to wait',
    'Забагато запитів — провайдер просить зачекати',
    '请求过多 — 提供商要求稍候',
    'Zbyt wiele żądań — dostawca prosi o odczekanie'
  ],
  'Сбой на стороне провайдера': ['Provider-side failure', 'Збій на боці провайдера', '提供商端故障', 'Awaria po stronie dostawcy'],
  'Провайдер не ответил вовремя': [
    'The provider did not respond in time',
    'Провайдер не відповів вчасно',
    '提供商未及时响应',
    'Dostawca nie odpowiedział na czas'
  ],
  'Сеть недоступна': ['Network unavailable', 'Мережа недоступна', '网络不可用', 'Sieć niedostępna'],
  'Достигнут лимит бюджета': ['Budget limit reached', 'Досягнуто ліміту бюджету', '已达到预算上限', 'Osiągnięto limit budżetu'],
  'Провайдер отклонил запрос': ['The provider rejected the request', 'Провайдер відхилив запит', '提供商拒绝了请求', 'Dostawca odrzucił żądanie'],
  'Модель или адрес не найдены': ['Model or address not found', 'Модель або адресу не знайдено', '未找到模型或地址', 'Nie znaleziono modelu lub adresu'],
  Отменено: ['Cancelled', 'Скасовано', '已取消', 'Anulowano'],
  'Функция не поддерживается моделью': [
    'Not supported by the model',
    'Функція не підтримується моделлю',
    '模型不支持此功能',
    'Funkcja nieobsługiwana przez model'
  ],
  'Распознавание речи недоступно': ['Speech recognition unavailable', 'Розпізнавання мовлення недоступне', '语音识别不可用', 'Rozpoznawanie mowy niedostępne'],
  'Устройство недоступно': ['Device unavailable', 'Пристрій недоступний', '设备不可用', 'Urządzenie niedostępne'],
  'Неизвестная ошибка': ['Unknown error', 'Невідома помилка', '未知错误', 'Nieznany błąd'],
  'Текст и изображения. Данные уходят в OpenAI.': [
    'Text and images. Data goes to OpenAI.',
    'Текст і зображення. Дані надсилаються в OpenAI.',
    '文本和图像。数据发送至 OpenAI。',
    'Tekst i obrazy. Dane trafiają do OpenAI.'
  ],
  'Текст и изображения. Аудио не отправляется — только распознанный текст.': [
    'Text and images. No audio is sent — only the transcribed text.',
    'Текст і зображення. Аудіо не надсилається — лише розпізнаний текст.',
    '文本和图像。不发送音频 — 仅发送识别出的文字。',
    'Tekst i obrazy. Audio nie jest wysyłane — tylko rozpoznany tekst.'
  ],
  'Текст и изображения. Данные уходят в Google.': [
    'Text and images. Data goes to Google.',
    'Текст і зображення. Дані надсилаються в Google.',
    '文本和图像。数据发送至 Google。',
    'Tekst i obrazy. Dane trafiają do Google.'
  ],
  'Шлюз — отдельный получатель данных: он пересылает запрос выбранной модели.': [
    'A gateway is a separate data recipient: it forwards the request to the chosen model.',
    'Шлюз — окремий отримувач даних: він пересилає запит вибраній моделі.',
    '网关是独立的数据接收方：它会把请求转发给所选模型。',
    'Brama to osobny odbiorca danych: przekazuje żądanie do wybranego modelu.'
  ],
  'Ollama (локально)': ['Ollama (local)', 'Ollama (локально)', 'Ollama（本地）', 'Ollama (lokalnie)'],
  'Полностью на этом компьютере. Работает офлайн.': [
    'Fully on this computer. Works offline.',
    'Повністю на цьому комп’ютері. Працює офлайн.',
    '完全在此电脑上运行。可离线使用。',
    'W całości na tym komputerze. Działa offline.'
  ],
  'LM Studio (локально)': ['LM Studio (local)', 'LM Studio (локально)', 'LM Studio（本地）', 'LM Studio (lokalnie)'],
  'Локальный OpenAI-совместимый сервер.': [
    'Local OpenAI-compatible server.',
    'Локальний OpenAI-сумісний сервер.',
    '本地 OpenAI 兼容服务器。',
    'Lokalny serwer zgodny z OpenAI.'
  ],
  'Свой endpoint (OpenAI-compatible)': [
    'Custom endpoint (OpenAI-compatible)',
    'Свій endpoint (OpenAI-compatible)',
    '自定义端点（OpenAI 兼容）',
    'Własny endpoint (OpenAI-compatible)'
  ],
  'vLLM, LiteLLM и любой совместимый сервер. Проверьте, кому уходят данные.': [
    'vLLM, LiteLLM or any compatible server. Check who receives your data.',
    'vLLM, LiteLLM і будь-який сумісний сервер. Перевірте, кому йдуть дані.',
    'vLLM、LiteLLM 及任何兼容服务器。请确认数据发往何处。',
    'vLLM, LiteLLM i dowolny zgodny serwer. Sprawdź, do kogo trafiają dane.'
  ],
  'Провайдер не найден': ['Provider not found', 'Провайдера не знайдено', '未找到提供商', 'Nie znaleziono dostawcy'],
  'Модель без поддержки изображений — для экрана будет OCR': [
    'The model does not support images — OCR will be used for the screen',
    'Модель без підтримки зображень — для екрана буде OCR',
    '模型不支持图像 — 屏幕内容将使用 OCR',
    'Model nie obsługuje obrazów — dla ekranu zostanie użyty OCR'
  ],
  'Модель не распознала тестовое изображение («{v}»)': [
    'The model did not recognize the test image (“{v}”)',
    'Модель не розпізнала тестове зображення («{v}»)',
    '模型未能识别测试图像（“{v}”）',
    'Model nie rozpoznał obrazu testowego („{v}”)'
  ],
  'нет ответа за {timeoutMs} мс': [
    'no response within {timeoutMs} ms',
    'немає відповіді за {timeoutMs} мс',
    '{timeoutMs} 毫秒内无响应',
    'brak odpowiedzi przez {timeoutMs} ms'
  ],
  'ответ замер на {idleMs} мс': [
    'the response stalled for {idleMs} ms',
    'відповідь завмерла на {idleMs} мс',
    '响应停滞了 {idleMs} 毫秒',
    'odpowiedź utknęła na {idleMs} ms'
  ],
  'оборвано после начала ответа: {v}': [
    'cut off after the response started: {v}',
    'обірвано після початку відповіді: {v}',
    '回答开始后中断：{v}',
    'przerwano po rozpoczęciu odpowiedzi: {v}'
  ],
  // main/screen
  'OCR-данные {l}: HTTP {status}': ['OCR data {l}: HTTP {status}', 'OCR-дані {l}: HTTP {status}', 'OCR 数据 {l}：HTTP {status}', 'Dane OCR {l}: HTTP {status}'],
  'OCR-данные {l}: контрольная сумма не совпала — файл не сохранён': [
    'OCR data {l}: checksum mismatch — the file was not saved',
    'OCR-дані {l}: контрольна сума не збіглася — файл не збережено',
    'OCR 数据 {l}：校验和不匹配 — 文件未保存',
    'Dane OCR {l}: suma kontrolna się nie zgadza — pliku nie zapisano'
  ],
  'OCR не установлен — скачайте языковые данные в «Диагностике»': [
    'OCR is not installed — download the language data in «Diagnostics»',
    'OCR не встановлено — завантажте мовні дані в «Діагностиці»',
    '未安装 OCR — 请在“诊断”中下载语言数据',
    'OCR nie jest zainstalowany — pobierz dane językowe w „Diagnostyka”'
  ],
  // main/session
  'Модель вернула пустой ответ': [
    'The model returned an empty answer',
    'Модель повернула порожню відповідь',
    '模型返回了空回答',
    'Model zwrócił pustą odpowiedź'
  ],
  'лимит мог уйти на размышления — повторите или выберите другую модель': [
    'the limit may have gone on thinking — try again or choose another model',
    'ліміт міг піти на міркування — повторіть або виберіть іншу модель',
    '额度可能已被思考过程用完 — 请重试或选择其他模型',
    'limit mógł zostać zużyty na rozumowanie — spróbuj ponownie lub wybierz inny model'
  ],
  'Отправка в облако не разрешена': [
    'Sending to the cloud is not allowed',
    'Надсилання в хмару не дозволено',
    '不允许发送到云端',
    'Wysyłanie do chmury jest niedozwolone'
  ],
  'включите её в «Приватность» или выберите локальную модель': [
    'enable it in «Privacy» or choose a local model',
    'увімкніть його в «Приватність» або виберіть локальну модель',
    '请在“隐私”中开启，或选择本地模型',
    'włącz je w „Prywatność” lub wybierz model lokalny'
  ],
  'Продолжена прошлая сессия — контекст восстановлен.': [
    'Previous session resumed — context restored.',
    'Продовжено минулу сесію — контекст відновлено.',
    '已继续上次会话 — 上下文已恢复。',
    'Wznowiono poprzednią sesję — przywrócono kontekst.'
  ],
  'Объясни условие': ['Explain the task', 'Поясни умову', '解释题目', 'Wyjaśnij treść zadania'],
  'Предложи подход': ['Suggest an approach', 'Запропонуй підхід', '提出思路', 'Zaproponuj podejście'],
  'Разбери код': ['Review the code', 'Розбери код', '分析代码', 'Przeanalizuj kod'],
  '[Экран] {v}': ['[Screen] {v}', '[Екран] {v}', '[屏幕] {v}', '[Ekran] {v}'],
  'Пока нечего отвечать — вопрос не распознан': [
    'Nothing to answer yet — no question recognized',
    'Поки нема на що відповідати — питання не розпізнано',
    '暂无可回答的内容 — 未识别到问题',
    'Nie ma jeszcze na co odpowiadać — nie rozpoznano pytania'
  ],
  'Модель для изображений не выбрана': ['No model selected for images', 'Модель для зображень не вибрано', '未选择图像模型', 'Nie wybrano modelu do obrazów'],
  'Не выбрана модель для ответов — откройте «Провайдеры»': [
    'No answer model selected — open «Providers»',
    'Не вибрано модель для відповідей — відкрийте «Провайдери»',
    '未选择回答模型 — 请打开“提供商”',
    'Nie wybrano modelu odpowiedzi — otwórz „Dostawcy”'
  ],
  'Офлайн-режим: эта модель работает в облаке': [
    'Offline mode: this model runs in the cloud',
    'Офлайн-режим: ця модель працює в хмарі',
    '离线模式：此模型在云端运行',
    'Tryb offline: ten model działa w chmurze'
  ],
  'Лимит запросов приложения — подождите или увеличьте лимит': [
    'App request limit — wait or raise the limit',
    'Ліміт запитів застосунку — зачекайте або збільште ліміт',
    '应用请求上限 — 请稍候或提高上限',
    'Limit zapytań aplikacji — poczekaj lub zwiększ limit'
  ],
  '{label}: {message}. Переключено на {label2} — вы разрешили его как запасной.': [
    '{label}: {message}. Switched to {label2} — you allowed it as a fallback.',
    '{label}: {message}. Перемкнуто на {label2} — ви дозволили його як запасний.',
    '{label}：{message}。已切换到 {label2} — 您已允许将其作为备用。',
    '{label}: {message}. Przełączono na {label2} — ustawiono go jako zapasowy za Twoją zgodą.'
  ],
  // main/storage
  'Системное шифрование (DPAPI) недоступно — ключ не сохранён': [
    'System encryption (DPAPI) is unavailable — the key was not saved',
    'Системне шифрування (DPAPI) недоступне — ключ не збережено',
    '系统加密（DPAPI）不可用 — 密钥未保存',
    'Szyfrowanie systemowe (DPAPI) jest niedostępne — klucz nie został zapisany'
  ],
  // main/windows
  'Serotonin — подсказки': ['Serotonin — hints', 'Serotonin — підказки', 'Serotonin — 提示', 'Serotonin — podpowiedzi'],
  // renderer/dashboard
  Главная: ['Home', 'Головна', '主页', 'Start'],
  История: ['History', 'Історія', '历史记录', 'Historia'],
  'Профиль и документы': ['Profile & documents', 'Профіль і документи', '档案与文档', 'Profil i dokumenty'],
  Настройки: ['Settings', 'Налаштування', '设置', 'Ustawienia'],
  офлайн: ['offline', 'офлайн', '离线', 'offline'],
  'Удалить все сессии, транскрипты и журнал без возможности восстановления?': [
    'Delete all sessions, transcripts and the log permanently?',
    'Видалити всі сесії, транскрипти й журнал без можливості відновлення?',
    '永久删除所有会话、转录和日志？此操作无法恢复。',
    'Usunąć bezpowrotnie wszystkie sesje, transkrypcje i dziennik?'
  ],
  'Вся история удалена с этого компьютера.': [
    'All history was deleted from this computer.',
    'Усю історію видалено з цього комп’ютера.',
    '此电脑上的所有历史记录已删除。',
    'Cała historia została usunięta z tego komputera.'
  ],
  'Да, удалить всё': ['Yes, delete everything', 'Так, видалити все', '是，全部删除', 'Tak, usuń wszystko'],
  Отмена: ['Cancel', 'Скасувати', '取消', 'Anuluj'],
  'Удалить всё': ['Delete all', 'Видалити все', '全部删除', 'Usuń wszystko'],
  'Поиск по названию и транскрипту': [
    'Search titles and transcripts',
    'Пошук за назвою і транскриптом',
    '按标题和转录搜索',
    'Szukaj w tytułach i transkrypcjach'
  ],
  прервана: ['interrupted', 'перервана', '已中断', 'przerwana'],
  'Ничего не найдено': ['Nothing found', 'Нічого не знайдено', '未找到任何内容', 'Nic nie znaleziono'],
  'Выберите сессию слева.': ['Pick a session on the left.', 'Виберіть сесію ліворуч.', '请在左侧选择一个会话。', 'Wybierz sesję po lewej.'],
  'Экспортировано в Markdown': ['Exported to Markdown', 'Експортовано в Markdown', '已导出为 Markdown', 'Wyeksportowano do Markdown'],
  'Экспорт .md': ['Export .md', 'Експорт .md', '导出 .md', 'Eksportuj .md'],
  'Экспортировано в JSON': ['Exported to JSON', 'Експортовано в JSON', '已导出为 JSON', 'Wyeksportowano do JSON'],
  Удалить: ['Delete', 'Видалити', '删除', 'Usuń'],
  Транскрипт: ['Transcript', 'Транскрипт', '转录', 'Transkrypcja'],
  'Сессия идёт': ['Session in progress', 'Сесія триває', '会话进行中', 'Sesja trwa'],
  'Готовы к разговору?': ['Ready for the conversation?', 'Готові до розмови?', '准备好对话了吗？', 'Czas na rozmowę?'],
  Тренировка: ['Practice', 'Тренування', '练习', 'Trening'],
  'Интервью / звонок': ['Interview / call', 'Інтерв’ю / дзвінок', '面试 / 通话', 'Rozmowa kwalifikacyjna / połączenie'],
  'Встреча (только транскрипт)': ['Meeting (transcript only)', 'Зустріч (лише транскрипт)', '会议（仅转录）', 'Spotkanie (tylko transkrypcja)'],
  'Вопросы можно читать вслух самому или вводить текстом — подсказки на ваш голос тоже.': [
    'Read questions aloud yourself or type them — hints respond to your voice too.',
    'Питання можна читати вголос самому або вводити текстом — підказки на ваш голос теж.',
    '可以自己朗读问题或输入文字 — 提示也会响应您的声音。',
    'Czytaj pytania na głos samodzielnie lub wpisuj je — podpowiedzi reagują też na Twój głos.'
  ],
  'Подсказки только на речь собеседника (системный звук). Ваш голос — в транскрипт и контекст.': [
    'Hints only for the other person’s speech (system audio). Your voice goes to the transcript and context.',
    'Підказки лише на мовлення співрозмовника (системний звук). Ваш голос — у транскрипт і контекст.',
    '仅针对对方的讲话（系统音频）给出提示。您的声音进入转录和上下文。',
    'Podpowiedzi tylko na mowę rozmówcy (dźwięk systemowy). Twój głos trafia do transkrypcji i kontekstu.'
  ],
  'Без подсказок: транскрипт встречи и вопросы сохраняются локально.': [
    'No hints: the meeting transcript and questions are saved locally.',
    'Без підказок: транскрипт зустрічі й питання зберігаються локально.',
    '无提示：会议转录和问题保存在本地。',
    'Bez podpowiedzi: transkrypcja spotkania i pytania są zapisywane lokalnie.'
  ],
  'Открыть сессию': ['Open session', 'Відкрити сесію', '打开会话', 'Otwórz sesję'],
  Завершить: ['Stop', 'Завершити', '结束', 'Zakończ'],
  '{title} · {segments} реплик': [
    '{title} · {segments} lines',
    '{title} · {segments} реплік',
    '{title} · {segments} 条发言',
    '{title} · wypowiedzi: {segments}'
  ],
  'Продолжить прошлую сессию': ['Resume previous session', 'Продовжити минулу сесію', '继续上次会话', 'Wznów poprzednią sesję'],
  Профиль: ['Profile', 'Профіль', '档案', 'Profil'],
  'Распознавание речи не установлено.': [
    'Speech recognition is not installed.',
    'Розпізнавання мови не встановлено.',
    '未安装语音识别。',
    'Rozpoznawanie mowy nie jest zainstalowane.'
  ],
  Установить: ['Install', 'Встановити', '安装', 'Zainstaluj'],
  '— или задавайте вопросы текстом.': ['— or type your questions.', '— або ставте питання текстом.', '— 或者输入文字提问。', '— lub wpisuj pytania.'],
  'Не выбрана модель для ответов.': ['No answer model selected.', 'Не вибрано модель для відповідей.', '未选择回答模型。', 'Nie wybrano modelu odpowiedzi.'],
  'Подключить провайдера': ['Connect a provider', 'Підключити провайдера', '连接提供商', 'Połącz dostawcę'],
  Микрофон: ['Microphone', 'Мікрофон', '麦克风', 'Mikrofon'],
  'Звук собеседника: {label}': ['Remote audio: {label}', 'Звук співрозмовника: {label}', '对方音频：{label}', 'Dźwięk rozmówcy: {label}'],
  'Звук собеседника': ['Remote audio', 'Звук співрозмовника', '对方音频', 'Dźwięk rozmówcy'],
  Распознавание: ['Speech recognition', 'Розпізнавання', '语音识别', 'Rozpoznawanie mowy'],
  'Модель ответов': ['Answer model', 'Модель відповідей', '回答模型', 'Model odpowiedzi'],
  Оверлей: ['Overlay', 'Оверлей', '悬浮窗', 'Nakładka'],
  'Защита экрана': ['Capture protection', 'Захист екрана', '防截屏保护', 'Ochrona przed przechwytywaniem'],
  Сеть: ['Network', 'Мережа', '网络', 'Sieć'],
  'Что уходит провайдеру': ['What is sent to the provider', 'Що йде провайдеру', '发送给提供商的内容', 'Co trafia do dostawcy'],
  'на этом ПК': ['on this PC', 'на цьому ПК', '在此电脑上', 'na tym komputerze'],
  'Провайдер не выбран — никуда.': [
    'No provider selected — nowhere.',
    'Провайдера не вибрано — нікуди.',
    '未选择提供商 — 不发送到任何地方。',
    'Nie wybrano dostawcy — nigdzie.'
  ],
  'Ответить сейчас': ['Answer now', 'Відповісти зараз', '立即回答', 'Odpowiedz teraz'],
  'Пауза / продолжить': ['Pause / resume', 'Пауза / продовжити', '暂停 / 继续', 'Pauza / wznów'],
  'Снимок области экрана': ['Capture screen region', 'Знімок області екрана', '屏幕区域截图', 'Zrzut obszaru ekranu'],
  'Развернуть / подробно': ['Expand / details', 'Розгорнути / детально', '展开 / 详细', 'Rozwiń / szczegóły'],
  'Последние сессии': ['Recent sessions', 'Останні сесії', '最近的会话', 'Ostatnie sesje'],
  'Вся история →': ['All history →', 'Уся історія →', '全部历史记录 →', 'Cała historia →'],
  '{questions} вопр.': ['{questions} q.', '{questions} пит.', '{questions} 个问题', 'pytania: {questions}'],
  'Пока нет.': ['None yet.', 'Поки немає.', '暂无。', 'Jeszcze brak.'],
  'Сохранение истории выключено.': ['History saving is off.', 'Збереження історії вимкнено.', '历史记录保存已关闭。', 'Zapisywanie historii jest wyłączone.'],
  ' · первый токен {v} с': [' · first token {v} s', ' · перший токен {v} с', ' · 首个 token {v} 秒', ' · pierwszy token {v} s'],
  'Цена неизвестна': ['Price unknown', 'Ціна невідома', '价格未知', 'Cena nieznana'],
  ' · локально, бесплатно': [' · local, free', ' · локально, безкоштовно', ' · 本地，免费', ' · lokalnie, za darmo'],
  ' · токены оценочно': [' · tokens estimated', ' · токени оцінено приблизно', ' · token 数为估算', ' · tokeny szacunkowo'],
  Подробнее: ['Deep dive', 'Детальніше', '详细', 'Szczegółowo'],
  'Следующий вопрос': ['Next question', 'Наступне питання', '下一个问题', 'Następne pytanie'],
  'Снимок экрана': ['Screenshot', 'Знімок екрана', '屏幕截图', 'Zrzut ekranu'],
  'Сессия не запущена': ['No active session', 'Сесію не запущено', '会话未开始', 'Brak aktywnej sesji'],
  'локально · последние {contextWindowMin} мин идут в контекст': [
    'local · the last {contextWindowMin} min go into context',
    'локально · останні {contextWindowMin} хв ідуть у контекст',
    '本地 · 最近 {contextWindowMin} 分钟进入上下文',
    'lokalnie · do kontekstu trafiają ostatnie {contextWindowMin} min'
  ],
  'Слушаю… Говорите или включите звук собеседника.': [
    'Listening… Speak or turn on the other side’s audio.',
    'Слухаю… Говоріть або увімкніть звук співрозмовника.',
    '正在聆听… 请讲话，或打开对方的音频。',
    'Słucham… Mów lub włącz dźwięk rozmówcy.'
  ],
  'Пауза.': ['Paused.', 'Пауза.', '已暂停。', 'Wstrzymano.'],
  'Здесь появится распознанная речь.': [
    'Recognized speech will appear here.',
    'Тут з’явиться розпізнане мовлення.',
    '识别出的语音将显示在这里。',
    'Tutaj pojawi się rozpoznana mowa.'
  ],
  'Задать вопрос текстом': ['Type a question', 'Поставити питання текстом', '输入文字提问', 'Wpisz pytanie'],
  Отправить: ['Send', 'Надіслати', '发送', 'Wyślij'],
  '{budgetBlocked}. Новые платные запросы остановлены до вашего решения.': [
    '{budgetBlocked}. New paid requests are stopped until you decide.',
    '{budgetBlocked}. Нові платні запити зупинено до вашого рішення.',
    '{budgetBlocked}。新的付费请求已暂停，等待您的决定。',
    '{budgetBlocked}. Nowe płatne zapytania są wstrzymane do Twojej decyzji.'
  ],
  'Продолжить сверх лимита': ['Continue over the limit', 'Продовжити понад ліміт', '超出上限继续', 'Kontynuuj ponad limit'],
  'Возможный вопрос': ['Possible question', 'Можливе питання', '可能的问题', 'Możliwe pytanie'],
  'Новый вопрос': ['New question', 'Нове питання', '新问题', 'Nowe pytanie'],
  'Ждут вопросы: {n}': ['Questions waiting: {n}', 'Чекають питання: {n}', '等待中的问题：{n}', 'Pytania w kolejce: {n}'],
  '— ответить на последний, остальные снять': [
    'to answer the latest one and drop the rest',
    '— відповісти на останнє, решту зняти',
    '— 回答最后一个，其余取消',
    '— odpowiada na ostatnie i odrzuca pozostałe'
  ],
  'Это вопрос': ['It is a question', 'Це питання', '这是问题', 'To pytanie'],
  Нет: ['No', 'Ні', '否', 'Nie'],
  Вопрос: ['Question', 'Питання', '问题', 'Pytanie'],
  '· ревизия {revision}': ['· revision {revision}', '· редакція {revision}', '· 第 {revision} 版', '· wersja {revision}'],
  собеседник: ['interviewer', 'співрозмовник', '对方', 'rozmówca'],
  вы: ['you', 'ви', '您', 'Ty'],
  'Если распознано неверно': ['If it was misrecognized', 'Якщо розпізнано неправильно', '如果识别有误', 'Jeśli rozpoznano błędnie'],
  Исправить: ['Edit', 'Виправити', '修改', 'Popraw'],
  'Ответить на исправленный': ['Answer the edited one', 'Відповісти на виправлене', '回答修改后的问题', 'Odpowiedz na poprawione'],
  'Вопрос распознан. Автоответ выключен —': [
    'Question recognized. Auto answer is off —',
    'Питання розпізнано. Автовідповідь вимкнено —',
    '已识别到问题。自动回答已关闭 —',
    'Rozpoznano pytanie. Automatyczna odpowiedź jest wyłączona —'
  ],
  Ответить: ['Answer', 'Відповісти', '回答', 'Odpowiedz'],
  или: ['or', 'або', '或', 'lub'],
  'Как только прозвучит вопрос — здесь появится ответ.': [
    'As soon as a question is asked, the answer appears here.',
    'Щойно прозвучить питання — тут з’явиться відповідь.',
    '一旦有人提问，答案就会显示在这里。',
    'Gdy tylko padnie pytanie, tutaj pojawi się odpowiedź.'
  ],
  'Начните сессию или задайте вопрос текстом слева.': [
    'Start a session or type a question on the left.',
    'Почніть сесію або поставте питання текстом ліворуч.',
    '开始会话，或在左侧输入文字提问。',
    'Rozpocznij sesję lub wpisz pytanie po lewej.'
  ],
  'Расход сессии: {usd} · запросов {requests}': [
    'Session spending: {usd} · {requests} requests',
    'Витрати сесії: {usd} · запитів {requests}',
    '会话花费：{usd} · 请求 {requests} 次',
    'Wydatki sesji: {usd} · zapytania: {requests}'
  ],
  ' · {unknownPriced} без цены (лимит $ для них не контролируется)': [
    ' · {unknownPriced} without a price ($ limit does not cover them)',
    ' · {unknownPriced} без ціни (ліміт $ для них не контролюється)',
    ' · {unknownPriced} 个无价格（$ 上限对其无效）',
    ' · bez ceny: {unknownPriced} (limit $ ich nie obejmuje)'
  ],
  'Последние вопросы': ['Recent questions', 'Останні питання', '最近的问题', 'Ostatnie pytania'],
  Язык: ['Language', 'Мова', '语言', 'Język'],
  Звук: ['Audio', 'Звук', '音频', 'Dźwięk'],
  Модель: ['Model', 'Модель', '模型', 'Model'],
  Проверка: ['Self-test', 'Перевірка', '检查', 'Test'],
  Согласие: ['Consent', 'Згода', '同意', 'Zgoda'],
  'Шаг {v} из {n}': ['Step {v} of {n}', 'Крок {v} з {n}', '第 {v} 步，共 {n} 步', 'Krok {v} z {n}'],
  Назад: ['Back', 'Назад', '返回', 'Wstecz'],
  Пропустить: ['Skip', 'Пропустити', '跳过', 'Pomiń'],
  Далее: ['Next', 'Далі', '下一步', 'Dalej'],
  'Добро пожаловать в Serotonin': ['Welcome to Serotonin', 'Ласкаво просимо до Serotonin', '欢迎使用 Serotonin', 'Witaj w Serotonin'],
  'Помощник слушает разговор, вовремя замечает вопрос и показывает короткий ответ с опорой на ваше резюме. Распознавание речи — на этом компьютере, модель для ответов вы выбираете сами.':
    [
      'The assistant listens to the conversation, catches the question in time and shows a short answer grounded in your CV. Speech recognition runs on this computer; you pick the answer model yourself.',
      'Помічник слухає розмову, вчасно помічає питання й показує коротку відповідь з опорою на ваше резюме. Розпізнавання мови — на цьому комп’ютері, модель для відповідей ви обираєте самі.',
      '助手会聆听对话，及时发现问题，并根据您的简历给出简短回答。语音识别在此电脑上进行，回答模型由您自己选择。',
      'Asystent słucha rozmowy, w porę wychwytuje pytanie i pokazuje krótką odpowiedź opartą na Twoim CV. Rozpoznawanie mowy działa na tym komputerze, a model odpowiedzi wybierasz samodzielnie.'
    ],
  'Язык интерфейса': ['Interface language', 'Мова інтерфейсу', '界面语言', 'Język interfejsu'],
  'Язык ответов': ['Answer language', 'Мова відповідей', '回答语言', 'Język odpowiedzi'],
  'Как в вопросе': ['Same as the question', 'Як у питанні', '与问题相同', 'Taki jak w pytaniu'],
  Русский: ['Russian', 'Російська', '俄语', 'Rosyjski'],
  Українська: ['Ukrainian', 'Українська', '乌克兰语', 'Ukraiński'],
  'Язык разговора': ['Conversation language', 'Мова розмови', '对话语言', 'Język rozmowy'],
  'Займёт около 3 минут. Любой шаг можно пропустить и настроить позже.': [
    'Takes about 3 minutes. You can skip any step and set it up later.',
    'Займе близько 3 хвилин. Будь-який крок можна пропустити й налаштувати пізніше.',
    '大约需要 3 分钟。任何步骤都可以跳过，稍后再设置。',
    'Zajmie to około 3 minut. Każdy krok możesz pominąć i skonfigurować później.'
  ],
  'Звук: вы и собеседник — раздельно': [
    'Audio: you and the other side, separately',
    'Звук: ви і співрозмовник — окремо',
    '音频：您和对方分开处理',
    'Dźwięk: Ty i rozmówca osobno'
  ],
  'Микрофон — это вы. Системный звук — голос собеседника из Zoom, Meet, Teams или браузера. Подсказки строятся по речи собеседника.': [
    'The microphone is you. System audio is the other person’s voice from Zoom, Meet, Teams or the browser. Hints are based on what they say.',
    'Мікрофон — це ви. Системний звук — голос співрозмовника із Zoom, Meet, Teams або браузера. Підказки будуються за мовленням співрозмовника.',
    '麦克风是您。系统音频是来自 Zoom、Meet、Teams 或浏览器的对方声音。提示根据对方的讲话生成。',
    'Mikrofon to Ty. Dźwięk systemowy to głos rozmówcy z Zooma, Meet, Teams lub przeglądarki. Podpowiedzi powstają na podstawie tego, co mówi rozmówca.'
  ],
  'Работает локально (whisper.cpp): аудио не покидает компьютер. Нужно один раз скачать движок и модель — размер и проверка контрольной суммы показаны ниже.': [
    'Runs locally (whisper.cpp): audio never leaves the computer. Download the engine and a model once — sizes and checksum verification are shown below.',
    'Працює локально (whisper.cpp): аудіо не залишає комп’ютер. Потрібно один раз завантажити рушій і модель — розмір і перевірку контрольної суми показано нижче.',
    '在本地运行（whisper.cpp）：音频不会离开电脑。需要一次性下载引擎和模型 — 大小和校验和验证如下所示。',
    'Działa lokalnie (whisper.cpp): dźwięk nie opuszcza komputera. Silnik i model trzeba pobrać tylko raz — rozmiar i weryfikację sumy kontrolnej pokazano poniżej.'
  ],
  'Без распознавания можно вводить вопросы текстом.': [
    'Without recognition you can type questions.',
    'Без розпізнавання можна вводити питання текстом.',
    '没有语音识别也可以输入文字提问。',
    'Bez rozpoznawania mowy możesz wpisywać pytania.'
  ],
  'Модель для ответов': ['Answer model', 'Модель для відповідей', '回答模型', 'Model odpowiedzi'],
  'Свой ключ (BYOK) или локальная модель. Ollama работает без интернета и без ключа.': [
    'Your own key (BYOK) or a local model. Ollama works offline and without a key.',
    'Свій ключ (BYOK) або локальна модель. Ollama працює без інтернету й без ключа.',
    '使用您自己的密钥（BYOK）或本地模型。Ollama 无需联网，也无需密钥。',
    'Własny klucz (BYOK) lub model lokalny. Ollama działa bez internetu i bez klucza.'
  ],
  'Другой провайдер': ['Another provider', 'Інший провайдер', '其他提供商', 'Inny dostawca'],
  'Проверяю текст и изображение…': ['Checking text and image…', 'Перевіряю текст і зображення…', '正在检查文本和图像…', 'Sprawdzam tekst i obraz…'],
  'Проверить соединение': ['Test connection', 'Перевірити з’єднання', '测试连接', 'Sprawdź połączenie'],
  'Снимки экрана будут распознаваться локальным OCR. Отдельную vision-модель можно выбрать в настройках.': [
    'Screenshots will be read by local OCR. You can pick a separate vision model in Settings.',
    'Знімки екрана розпізнаватиме локальний OCR. Окрему vision-модель можна вибрати в налаштуваннях.',
    '屏幕截图将由本地 OCR 识别。可以在设置中单独选择视觉模型。',
    'Zrzuty ekranu będą odczytywane przez lokalny OCR. Osobny model vision możesz wybrać w ustawieniach.'
  ],
  'Загрузить резюме (PDF/DOCX/TXT)': ['Upload CV (PDF/DOCX/TXT)', 'Завантажити резюме (PDF/DOCX/TXT)', '上传简历（PDF/DOCX/TXT）', 'Wczytaj CV (PDF/DOCX/TXT)'],
  'Описание вакансии': ['Job description', 'Опис вакансії', '职位描述', 'Opis stanowiska'],
  '✓ {name} — {chunks} фрагм.': ['✓ {name} — {chunks} chunks', '✓ {name} — {chunks} фрагм.', '✓ {name} — {chunks} 个片段', '✓ {name} — fragmenty: {chunks}'],
  'Ответы о вашем опыте строятся только на загруженных фактах. Чего нет в резюме, приложение не придумывает.': [
    'Answers about your experience use only the facts you uploaded. Anything missing from the CV is never made up.',
    'Відповіді про ваш досвід будуються лише на завантажених фактах. Чого немає в резюме, застосунок не вигадує.',
    '关于您经历的回答只基于您上传的事实。简历中没有的内容，应用不会编造。',
    'Odpowiedzi o Twoim doświadczeniu opierają się wyłącznie na wczytanych faktach. Aplikacja nie zmyśla tego, czego nie ma w CV.'
  ],
  'Проверка за 30 секунд': ['30-second check', 'Перевірка за 30 секунд', '30 秒检查', 'Test w 30 sekund'],
  'Нажмите «Начать» и задайте вопрос вслух, например: «Что такое идемпотентность в REST?» — или введите его. Появится окно подсказок.': [
    'Press “Start” and ask a question out loud, e.g. “What is idempotency in REST?” — or type it. The hints window will appear.',
    'Натисніть «Почати» і поставте питання вголос, наприклад: «Що таке ідемпотентність у REST?» — або введіть його. З’явиться вікно підказок.',
    '点击“开始”并大声提出一个问题，例如：“REST 中的幂等性是什么？”— 或者直接输入。提示窗口会随即出现。',
    'Kliknij „Zacznij” i zadaj na głos pytanie, na przykład: „Czym jest idempotentność w REST?” — lub je wpisz. Pojawi się okno podpowiedzi.'
  ],
  'Идёт проверка… {left} с': ['Checking… {left} s', 'Іде перевірка… {left} с', '正在检查… {left} 秒', 'Trwa test… {left} s'],
  Начать: ['Start', 'Почати', '开始', 'Zacznij'],
  'Распознано: {v}': ['Recognized: {v}', 'Розпізнано: {v}', '已识别：{v}', 'Rozpoznano: {v}'],
  '{provider} · {model} · первый токен {v} с': [
    '{provider} · {model} · first token {v} s',
    '{provider} · {model} · перший токен {v} с',
    '{provider} · {model} · 首个 token {v} 秒',
    '{provider} · {model} · pierwszy token {v} s'
  ],
  'Последнее: согласие и честность': ['Last step: consent and honesty', 'Останнє: згода і чесність', '最后一步：同意与诚信', 'Na koniec: zgoda i uczciwość'],
  'Записывать звук и использовать AI-подсказки можно только там, где это разрешено правилами и участники согласны. Serotonin не обходит прокторинг и средства контроля и не обещает невидимости.':
    [
      'Record audio and use AI hints only where the rules allow it and participants agree. Serotonin does not bypass proctoring or monitoring and does not promise invisibility.',
      'Записувати звук і використовувати AI-підказки можна лише там, де це дозволено правилами і учасники згодні. Serotonin не обходить прокторинг і засоби контролю та не обіцяє невидимості.',
      '只有在规则允许且参与者同意的情况下，才可以录音并使用 AI 提示。Serotonin 不会绕过监考或监控工具，也不承诺隐身。',
      'Nagrywaj dźwięk i korzystaj z podpowiedzi AI tylko tam, gdzie pozwalają na to zasady, a uczestnicy się zgadzają. Serotonin nie obchodzi proctoringu ani narzędzi kontroli i nie obiecuje niewidzialności.'
    ],
  'Сохранять историю сессий на этом компьютере': [
    'Keep session history on this computer',
    'Зберігати історію сесій на цьому комп’ютері',
    '在此电脑上保存会话历史',
    'Zapisuj historię sesji na tym komputerze'
  ],
  'Можно удалить в любой момент. Без истории нет восстановления после сбоя.': [
    'You can delete it any time. Without history there is no recovery after a crash.',
    'Можна видалити будь-коли. Без історії немає відновлення після збою.',
    '可随时删除。没有历史记录就无法在崩溃后恢复。',
    'Możesz ją usunąć w dowolnej chwili. Bez historii nie da się przywrócić sesji po awarii.'
  ],
  'Разрешить снимки экрана по моей команде': [
    'Allow screenshots on my command',
    'Дозволити знімки екрана за моєю командою',
    '允许按我的指令截屏',
    'Zezwalaj na zrzuty ekranu na moje polecenie'
  ],
  'Разрешить отправку в облачную модель': [
    'Allow sending to a cloud model',
    'Дозволити надсилання в хмарну модель',
    '允许发送到云端模型',
    'Zezwalaj na wysyłanie do modelu w chmurze'
  ],
  'Нужно, только если модель для ответов — не на этом компьютере. Уходит вопрос, недавний транскрипт и подходящие фрагменты документов.': [
    'Needed only if the answer model is not on this computer. The question, recent transcript and relevant document chunks are sent.',
    'Потрібно, лише якщо модель для відповідей не на цьому комп’ютері. Надсилаються питання, недавній транскрипт і доречні фрагменти документів.',
    '仅当回答模型不在此电脑上时需要。发送的内容包括问题、最近的转录和相关文档片段。',
    'Potrzebne tylko, gdy model odpowiedzi nie działa na tym komputerze. Wysyłane są pytanie, ostatnia transkrypcja i pasujące fragmenty dokumentów.'
  ],
  'Я понимаю и буду сообщать участникам о записи и AI-обработке': [
    'I understand and will tell participants about recording and AI processing',
    'Я розумію і повідомлятиму учасникам про запис і AI-обробку',
    '我明白，并会告知参与者录音和 AI 处理的情况',
    'Rozumiem i będę informować uczestników o nagrywaniu i przetwarzaniu przez AI'
  ],
  'Настройка заняла {v} мин.': ['Setup took {v} min.', 'Налаштування зайняло {v} хв.', '设置用时 {v} 分钟。', 'Konfiguracja zajęła {v} min.'],
  Готово: ['Done', 'Готово', '完成', 'Gotowe'],
  'HR / поведенческое': ['HR / behavioral', 'HR / поведінкове', 'HR / 行为面试', 'HR / behawioralna'],
  'QA / тестирование': ['QA / testing', 'QA / тестування', 'QA / 测试', 'QA / testowanie'],
  'Coding-интервью': ['Coding interview', 'Coding-інтерв’ю', '编程面试', 'Rozmowa z kodowaniem'],
  'Рабочая встреча': ['Work meeting', 'Робоча зустріч', '工作会议', 'Spotkanie robocze'],
  'Максимально коротко': ['As short as possible', 'Максимально коротко', '尽量简短', 'Jak najkrócej'],
  Естественно: ['Natural', 'Природно', '自然', 'Naturalnie'],
  Академично: ['Academic', 'Академічно', '学术', 'Akademicko'],
  'На английском B2': ['English, B2 level', 'Англійською B2', '英语 B2 水平', 'Po angielsku, poziom B2'],
  Резюме: ['CV', 'Резюме', '简历', 'CV'],
  Вакансия: ['Job description', 'Вакансія', '职位', 'Ogłoszenie o pracę'],
  Заметки: ['Notes', 'Нотатки', '笔记', 'Notatki'],
  'Новый профиль': ['New profile', 'Новий профіль', '新档案', 'Nowy profil'],
  '+ Профиль': ['+ Profile', '+ Профіль', '+ 档案', '+ Profil'],
  'Название (например, «Яндекс — Senior Backend»)': [
    'Name (e.g. “Acme — Senior Backend”)',
    'Назва (наприклад, «Monobank — Senior Backend»)',
    '名称（例如“Acme — 高级后端”）',
    'Nazwa (np. „Acme — Senior Backend”)'
  ],
  'Тип интервью': ['Interview type', 'Тип інтерв’ю', '面试类型', 'Typ rozmowy'],
  'Стиль подачи': ['Delivery style', 'Стиль подачі', '表达风格', 'Styl wypowiedzi'],
  'Заметки о себе и проектах (попадают в контекст как факты, которые вы подтверждаете)': [
    'Notes about you and your projects (added to context as facts you confirm)',
    'Нотатки про себе й проєкти (потрапляють у контекст як факти, які ви підтверджуєте)',
    '关于您自己和项目的笔记（作为您确认的事实加入上下文）',
    'Notatki o Tobie i Twoich projektach (trafiają do kontekstu jako potwierdzone przez Ciebie fakty)'
  ],
  'Например: стек — Python/FastAPI, проект X: ускорил отчёты в 3 раза…': [
    'E.g.: stack — Python/FastAPI, project X: made reports 3× faster…',
    'Наприклад: стек — Python/FastAPI, проєкт X: пришвидшив звіти в 3 рази…',
    '例如：技术栈 — Python/FastAPI，项目 X：将报表速度提升 3 倍…',
    'Np.: stack — Python/FastAPI, projekt X: 3× szybsze raporty…'
  ],
  Сохранить: ['Save', 'Зберегти', '保存', 'Zapisz'],
  Сохранено: ['Saved', 'Збережено', '已保存', 'Zapisano'],
  'Удалить профиль': ['Delete profile', 'Видалити профіль', '删除档案', 'Usuń profil'],
  'Документы профиля': ['Profile documents', 'Документи профілю', '档案文档', 'Dokumenty profilu'],
  '+ {v} (файл)': ['+ {v} (file)', '+ {v} (файл)', '+ {v}（文件）', '+ {v} (plik)'],
  'Вставить текст': ['Paste text', 'Вставити текст', '粘贴文本', 'Wklej tekst'],
  'PDF, DOCX, TXT, MD. Текст извлекается и индексируется на этом компьютере. В ответ попадают только подходящие к вопросу фрагменты.': [
    'PDF, DOCX, TXT, MD. Text is extracted and indexed on this computer. Only chunks relevant to the question go into an answer.',
    'PDF, DOCX, TXT, MD. Текст витягується й індексується на цьому комп’ютері. У відповідь потрапляють лише фрагменти, доречні до питання.',
    'PDF、DOCX、TXT、MD。文本在此电脑上提取并建立索引。只有与问题相关的片段才会进入回答。',
    'PDF, DOCX, TXT, MD. Tekst jest wyodrębniany i indeksowany na tym komputerze. Do odpowiedzi trafiają tylko fragmenty pasujące do pytania.'
  ],
  'Вставьте текст вакансии или резюме': [
    'Paste the job description or CV text',
    'Вставте текст вакансії або резюме',
    '粘贴职位描述或简历文本',
    'Wklej treść ogłoszenia o pracę lub CV'
  ],
  '{v} (вставка)': ['{v} (pasted)', '{v} (вставка)', '{v}（粘贴）', '{v} (wklejone)'],
  Добавить: ['Add', 'Додати', '添加', 'Dodaj'],
  '{chunks} фрагм.': ['{chunks} chunks', '{chunks} фрагм.', '{chunks} 个片段', 'fragmenty: {chunks}'],
  'Документов нет. Без резюме ответы будут общими — личный опыт не будет придумываться.': [
    'No documents. Without a CV answers stay generic — personal experience is never made up.',
    'Документів немає. Без резюме відповіді будуть загальними — особистий досвід не вигадуватиметься.',
    '没有文档。没有简历时回答会比较笼统 — 不会编造个人经历。',
    'Brak dokumentów. Bez CV odpowiedzi będą ogólne — doświadczenie osobiste nie jest zmyślane.'
  ],
  // renderer/dashboard/settings
  'Быстрый (процессор)': ['Fast (CPU)', 'Швидка (процесор)', '快速（CPU）', 'Szybki (procesor)'],
  '≈160 МБ': ['≈160 MB', '≈160 МБ', '≈160 MB', '≈160 MB'],
  '≈1 с на фразу на CPU. Подходит всем.': [
    '≈1 s per phrase on CPU. Works for everyone.',
    '≈1 с на фразу на CPU. Підходить усім.',
    'CPU 上每句约 1 秒。适合所有人。',
    '≈1 s na frazę na CPU. Dobry dla każdego.'
  ],
  'Точнее (процессор)': ['More accurate (CPU)', 'Точніша (процесор)', '更准确（CPU）', 'Dokładniejszy (procesor)'],
  '≈500 МБ': ['≈500 MB', '≈500 МБ', '≈500 MB', '≈500 MB'],
  '≈2 с на фразу — медленнее, но лучше на акцентах.': [
    '≈2 s per phrase — slower, but better with accents.',
    '≈2 с на фразу — повільніше, але краще з акцентами.',
    '每句约 2 秒 — 较慢，但对口音识别更好。',
    '≈2 s na frazę — wolniej, ale lepiej radzi sobie z akcentami.'
  ],
  'Максимум (видеокарта NVIDIA)': ['Maximum (NVIDIA GPU)', 'Максимум (відеокарта NVIDIA)', '最高（NVIDIA 显卡）', 'Maksimum (karta NVIDIA)'],
  '≈1.3 ГБ': ['≈1.3 GB', '≈1.3 ГБ', '≈1.3 GB', '≈1,3 GB'],
  '≈0.1 с на фразу и лучшая точность. Первый запуск прогревается до 30 с.': [
    '≈0.1 s per phrase and the best accuracy. The first run warms up for up to 30 s.',
    '≈0.1 с на фразу і найкраща точність. Перший запуск прогрівається до 30 с.',
    '每句约 0.1 秒，准确度最高。首次运行需预热最多 30 秒。',
    '≈0,1 s na frazę i najlepsza dokładność. Przy pierwszym uruchomieniu rozgrzewa się do 30 s.'
  ],
  'Смешанный — автоопределение (медленнее)': [
    'Mixed — auto-detect (slower)',
    'Змішана — автовизначення (повільніше)',
    '混合 — 自动检测（较慢）',
    'Mieszany — wykrywanie automatyczne (wolniej)'
  ],
  'Загрузка {size}': ['Download {size}', 'Завантаження {size}', '下载 {size}', 'Pobieranie {size}'],
  'NVIDIA не найдена': ['NVIDIA not found', 'NVIDIA не знайдено', '未找到 NVIDIA', 'Nie znaleziono karty NVIDIA'],
  Установлено: ['Installed', 'Встановлено', '已安装', 'Zainstalowano'],
  Доустановить: ['Finish install', 'Довстановити', '补全安装', 'Dokończ instalację'],
  'Установить и выбрать': ['Install and select', 'Встановити й вибрати', '安装并选择', 'Zainstaluj i wybierz'],
  'Загрузка: {name} — {v} / {v2} МБ': [
    'Downloading: {name} — {v} / {v2} MB',
    'Завантаження: {name} — {v} / {v2} МБ',
    '正在下载：{name} — {v} / {v2} MB',
    'Pobieranie: {name} — {v} / {v2} MB'
  ],
  'Модели проверяются по SHA-256 после загрузки.': [
    'Models are verified by SHA-256 after download.',
    'Моделі перевіряються за SHA-256 після завантаження.',
    '模型下载后会通过 SHA-256 校验。',
    'Po pobraniu modele są weryfikowane za pomocą SHA-256.'
  ],
  'Установка остановлена до загрузки модели — компьютер не прошёл проверку:': [
    'Installation stopped before the model download — this computer did not pass the check:',
    'Установлення зупинено до завантаження моделі — комп’ютер не пройшов перевірку:',
    '安装已在下载模型前停止 — 此电脑未通过检查：',
    'Instalację zatrzymano przed pobraniem modelu — ten komputer nie przeszedł testu:'
  ],
  'Всё равно установить': ['Install anyway', 'Усе одно встановити', '仍然安装', 'Zainstaluj mimo to'],
  'Распознавание речи не запускается': [
    'Speech recognition does not start',
    'Розпізнавання мовлення не запускається',
    '语音识别无法启动',
    'Rozpoznawanie mowy się nie uruchamia'
  ],
  'Сигнал есть — всё слышно.': ['Signal detected — all good.', 'Сигнал є — усе чути.', '有信号 — 一切都能听到。', 'Jest sygnał — wszystko słychać.'],
  'Очень тихо — проверьте громкость.': [
    'Very quiet — check the volume.',
    'Дуже тихо — перевірте гучність.',
    '声音很小 — 请检查音量。',
    'Bardzo cicho — sprawdź głośność.'
  ],
  'Тишина. Проверьте выбранный микрофон и его громкость в Windows.': [
    'Silence. Check the selected microphone and its volume in Windows.',
    'Тиша. Перевірте вибраний мікрофон і його гучність у Windows.',
    '无声。请检查所选麦克风及其在 Windows 中的音量。',
    'Cisza. Sprawdź wybrany mikrofon i jego głośność w Windows.'
  ],
  'Тишина. Включите звук в звонке/видео во время проверки.': [
    'Silence. Play sound in a call or video during the check.',
    'Тиша. Увімкніть звук у дзвінку чи відео під час перевірки.',
    '无声。检查时请在通话或视频中播放声音。',
    'Cisza. Podczas testu włącz dźwięk w rozmowie lub filmie.'
  ],
  'Ошибка: {message}': ['Error: {message}', 'Помилка: {message}', '错误：{message}', 'Błąd: {message}'],
  'Слушаю 4 с…': ['Listening for 4 s…', 'Слухаю 4 с…', '正在聆听 4 秒…', 'Słucham przez 4 s…'],
  'Слышит ли меня?': ['Can it hear me?', 'Чи чує мене?', '能听到我吗？', 'Czy mnie słychać?'],
  'Слышит ли собеседника?': ['Can it hear the other person?', 'Чи чує співрозмовника?', '能听到对方吗？', 'Czy słychać rozmówcę?'],
  'Мой микрофон': ['My microphone', 'Мій мікрофон', '我的麦克风', 'Mój mikrofon'],
  'Ваша речь — источник «user»': ['Your speech — the “user” source', 'Ваше мовлення — джерело «user»', '您的讲话 — “user”来源', 'Twoja mowa — źródło „user”'],
  'Системный по умолчанию': ['System default', 'Системний за замовчуванням', '系统默认', 'Domyślne systemowe'],
  'Звук с выбранного устройства воспроизведения: наушников, динамиков или канала Sonar.': [
    'Audio from the selected playback device: headphones, speakers or a Sonar channel.',
    'Звук із вибраного пристрою відтворення: навушників, динаміків або каналу Sonar.',
    '来自所选播放设备的声音：耳机、扬声器或 Sonar 通道。',
    'Dźwięk z wybranego urządzenia odtwarzania: słuchawek, głośników lub kanału Sonar.'
  ],
  'Источник звука собеседника — устройство воспроизведения': [
    'Source of the other person’s audio — playback device',
    'Джерело звуку співрозмовника — пристрій відтворення',
    '对方音频来源 — 播放设备',
    'Źródło dźwięku rozmówcy — urządzenie odtwarzania'
  ],
  'Автоматически — системный звук': ['Automatic — system audio', 'Автоматично — системний звук', '自动 — 系统音频', 'Automatycznie — dźwięk systemowy'],
  'Выбранное устройство (список не получен)': [
    'The selected device (list unavailable)',
    'Вибраний пристрій (список не отримано)',
    '所选设备（无法获取列表）',
    'Wybrane urządzenie (nie pobrano listy)'
  ],
  'Список устройств не получен: {why}': [
    'Could not list the devices: {why}',
    'Список пристроїв не отримано: {why}',
    '无法获取设备列表：{why}',
    'Nie udało się pobrać listy urządzeń: {why}'
  ],
  'Проверен весь звук Windows: {why}.': [
    'Checked all Windows audio: {why}.',
    'Перевірено весь звук Windows: {why}.',
    '检查的是 Windows 的全部声音：{why}。',
    'Sprawdzono cały dźwięk Windows: {why}.'
  ],
  'Если сессия начнётся сейчас, вместо выбранного устройства будет слышен весь звук Windows. Выбор сохранён: каждая новая сессия сначала пробует его.': [
    'If a session starts now, all Windows audio will be captured instead of the selected device. Your choice is kept: every new session tries it first.',
    'Якщо сесія почнеться зараз, замість вибраного пристрою буде чути весь звук Windows. Вибір збережено: кожна нова сесія спершу пробує його.',
    '如果现在开始会话，将收听 Windows 的全部声音，而不是所选设备。您的选择已保留：每次新会话都会先尝试它。',
    'Jeśli sesja rozpocznie się teraz, zamiast wybranego urządzenia będzie słychać cały dźwięk Windows. Wybór pozostaje zapisany: każda nowa sesja najpierw próbuje go użyć.'
  ],
  'Если помощник loopback.exe не заработает, вместо выбранного устройства будет слышен весь звук Windows, и статус об этом скажет. Если устройство отключено, приложение ждёт его.':
    [
      'If the helper loopback.exe does not work, all Windows audio will be captured instead of the selected device, and the status will say so. If the device is disconnected, the app waits for it.',
      'Якщо помічник loopback.exe не запрацює, замість вибраного пристрою буде чути весь звук Windows, і статус про це скаже. Якщо пристрій від’єднано, програма чекає на нього.',
      '如果辅助程序 loopback.exe 无法工作，将收听 Windows 的全部声音而不是所选设备，状态栏会说明。如果设备已断开，应用会等待它。',
      'Jeśli program pomocniczy loopback.exe nie zadziała, zamiast wybranego urządzenia będzie słychać cały dźwięk Windows, o czym poinformuje status. Jeśli urządzenie jest odłączone, aplikacja na nie czeka.'
    ],
  'Выбранное устройство недоступно': [
    'The selected device is unavailable',
    'Вибраний пристрій недоступний',
    '所选设备不可用',
    'Wybrane urządzenie jest niedostępne'
  ],
  '«Автоматически» — весь звук Windows, как раньше. Отдельное устройство полезно, если звонок идёт в другие наушники или в канал виртуального микшера (например, Chat в SteelSeries Sonar). Выбор применяется при запуске новой сессии.':
    [
      '“Automatic” captures all Windows audio, as before. A specific device helps when the call goes to other headphones or to a virtual mixer channel (for example, Chat in SteelSeries Sonar). The choice applies when a new session starts.',
      '«Автоматично» — увесь звук Windows, як і раніше. Окремий пристрій корисний, якщо дзвінок іде в інші навушники або в канал віртуального мікшера (наприклад, Chat у SteelSeries Sonar). Вибір застосовується під час запуску нової сесії.',
      '“自动”捕获 Windows 的全部声音，与以前相同。如果通话声音输出到另一副耳机或虚拟混音器通道（例如 SteelSeries Sonar 中的 Chat），选择具体设备会更有用。该选择在开始新会话时生效。',
      '„Automatycznie” to cały dźwięk Windows, jak dotąd. Konkretne urządzenie przydaje się, gdy rozmowa trafia do innych słuchawek lub do kanału wirtualnego miksera (np. Chat w SteelSeries Sonar). Wybór zacznie działać przy nowej sesji.'
    ],
  'Совет: наушники убирают эхо собеседника в микрофоне.': [
    'Tip: headphones keep the other person’s voice out of your mic.',
    'Порада: навушники прибирають луну співрозмовника в мікрофоні.',
    '提示：戴耳机可以避免对方声音进入您的麦克风。',
    'Wskazówka: słuchawki zapobiegają przenikaniu głosu rozmówcy do mikrofonu.'
  ],
  Устройства: ['Devices', 'Пристрої', '设备', 'Urządzenia'],
  'Сырое аудио на диск не пишется. Пауза и «Завершить» останавливают захват полностью.': [
    'Raw audio is never written to disk. Pause and “Stop” halt capture completely.',
    'Сире аудіо на диск не записується. Пауза і «Завершити» повністю зупиняють захоплення.',
    '原始音频不会写入磁盘。“暂停”和“结束”会完全停止捕获。',
    'Surowy dźwięk nie jest zapisywany na dysku. Pauza i „Zakończ” całkowicie zatrzymują przechwytywanie.'
  ],
  'Распознавание речи (локально, whisper.cpp)': [
    'Speech recognition (local, whisper.cpp)',
    'Розпізнавання мовлення (локально, whisper.cpp)',
    '语音识别（本地，whisper.cpp）',
    'Rozpoznawanie mowy (lokalnie, whisper.cpp)'
  ],
  'Язык речи': ['Speech language', 'Мова мовлення', '语音语言', 'Język mowy'],
  'Потоков процессора': ['CPU threads', 'Потоків процесора', 'CPU 线程数', 'Wątki procesora'],
  'Конец фразы': ['End of phrase', 'Кінець фрази', '句末判定', 'Koniec frazy'],
  'Надёжнее — пауза 0,7 с (по умолчанию)': [
    'More reliable — 0.7 s pause (default)',
    'Надійніше — пауза 0,7 с (за замовчуванням)',
    '更可靠 — 停顿 0.7 秒（默认）',
    'Pewniej — pauza 0,7 s (domyślnie)'
  ],
  'Быстрее — пауза 0,4 с': ['Faster — 0.4 s pause', 'Швидше — пауза 0,4 с', '更快 — 停顿 0.4 秒', 'Szybciej — pauza 0,4 s'],
  'Быстрее — ответ раньше, но вопрос с паузой может разбиться на части. Применяется к следующей сессии.': [
    'Faster gives an answer sooner, but a question with a pause in it may get split into parts. Applies to the next session.',
    'Швидше — відповідь раніше, але питання з паузою може розбитися на частини. Застосовується до наступної сесії.',
    '更快 — 回答更早出现，但中间有停顿的问题可能被拆成几段。从下一次会话开始生效。',
    'Szybciej daje wcześniejszą odpowiedź, ale pytanie z pauzą może zostać podzielone na części. Zacznie działać od następnej sesji.'
  ],
  'Словарь терминов — помогает правильно писать названия (через запятую)': [
    'Term glossary — helps spell names correctly (comma-separated)',
    'Словник термінів — допомагає правильно писати назви (через кому)',
    '术语表 — 帮助正确拼写名称（用逗号分隔）',
    'Słownik terminów — pomaga poprawnie zapisywać nazwy (oddzielaj przecinkami)'
  ],
  'Последняя задержка распознавания: {lastLatencyMs} мс': [
    'Last recognition latency: {lastLatencyMs} ms',
    'Остання затримка розпізнавання: {lastLatencyMs} мс',
    '最近一次识别延迟：{lastLatencyMs} 毫秒',
    'Ostatnie opóźnienie rozpoznawania: {lastLatencyMs} ms'
  ],
  'Быстрый ответ (Say it, тезисы)': [
    'Quick answer (Say it, talking points)',
    'Швидка відповідь (Say it, тези)',
    '快速回答（Say it、要点）',
    'Szybka odpowiedź (Say it, tezy)'
  ],
  'Снимки экрана (vision)': ['Screenshots (vision)', 'Знімки екрана (vision)', '屏幕截图（视觉）', 'Zrzuty ekranu (vision)'],
  Классификация: ['Classification', 'Класифікація', '分类', 'Klasyfikacja'],
  'Итоги собеседования': ['Interview review', 'Підсумки співбесіди', '面试总结', 'Podsumowanie rozmowy'],
  'нужен ключ': ['key required', 'потрібен ключ', '需要密钥', 'wymaga klucza'],
  'без ключа': ['no key', 'без ключа', '无需密钥', 'bez klucza'],
  Название: ['Name', 'Назва', '名称', 'Nazwa'],
  'Адрес API': ['API address', 'Адреса API', 'API 地址', 'Adres API'],
  'API-ключ': ['API key', 'API-ключ', 'API 密钥', 'Klucz API'],
  '(сохранён — введите новый, чтобы заменить)': [
    '(saved — enter a new one to replace it)',
    '(збережено — введіть новий, щоб замінити)',
    '（已保存 — 输入新密钥即可替换）',
    '(zapisany — wpisz nowy, aby zastąpić)'
  ],
  '(не обязателен)': ['(optional)', '(необов’язковий)', '（可选）', '(opcjonalny)'],
  'где взять': ['where to get it', 'де взяти', '在哪里获取', 'gdzie go zdobyć'],
  'Ждать первый токен, мс': ['First token timeout, ms', 'Чекати перший токен, мс', '首个 token 等待时间，毫秒', 'Limit czasu na pierwszy token, ms'],
  'Разрешить как запасной': ['Allow as fallback', 'Дозволити як резервний', '允许作为备用', 'Zezwól jako zapasowego'],
  'Если основной провайдер недоступен (429/5xx/таймаут), запрос можно отправить сюда. Без этой галочки данные сюда не попадут.': [
    'If the main provider is unavailable (429/5xx/timeout), the request can go here. Without this box, no data is sent here.',
    'Якщо основний провайдер недоступний (429/5xx/таймаут), запит можна надіслати сюди. Без цієї позначки дані сюди не потраплять.',
    '如果主提供商不可用（429/5xx/超时），请求可以发到这里。不勾选此项，数据不会发送到这里。',
    'Jeśli główny dostawca jest niedostępny (429/5xx/przekroczony czas), zapytanie może trafić tutaj. Bez tego zaznaczenia dane tu nie trafią.'
  ],
  'Ключ шифруется Windows (DPAPI) и не попадает в настройки, логи и экспорт.': [
    'The key is encrypted by Windows (DPAPI) and never ends up in settings, logs or exports.',
    'Ключ шифрується Windows (DPAPI) і не потрапляє в налаштування, журнали й експорт.',
    '密钥由 Windows（DPAPI）加密，不会出现在设置、日志和导出中。',
    'Klucz jest szyfrowany przez Windows (DPAPI) i nie trafia do ustawień, logów ani eksportu.'
  ],
  'ID модели': ['Model ID', 'ID моделі', '模型 ID', 'ID modelu'],
  '— выберите модель —': ['— choose a model —', '— виберіть модель —', '— 选择模型 —', '— wybierz model —'],
  'загрузка…': ['loading…', 'завантаження…', '加载中…', 'wczytywanie…'],
  'Обновить список из API': ['Refresh the list from the API', 'Оновити список з API', '从 API 刷新列表', 'Odśwież listę z API'],
  список: ['list', 'список', '列表', 'lista'],
  вручную: ['manual', 'вручну', '手动', 'ręcznie'],
  'Соединение:': ['Connection:', 'З’єднання:', '连接：', 'Połączenie:'],
  'ок, {models} моделей, {latencyMs} мс': [
    'ok, {models} models, {latencyMs} ms',
    'ок, {models} моделей, {latencyMs} мс',
    '正常，{models} 个模型，{latencyMs} 毫秒',
    'OK, modele: {models}, {latencyMs} ms'
  ],
  'Текст:': ['Text:', 'Текст:', '文本：', 'Tekst:'],
  'ок, первый токен {ms} мс («{sample}»)': [
    'ok, first token {ms} ms (“{sample}”)',
    'ок, перший токен {ms} мс («{sample}»)',
    '正常，首个 token {ms} 毫秒（“{sample}”）',
    'OK, pierwszy token po {ms} ms („{sample}”)'
  ],
  'Изображение:': ['Image:', 'Зображення:', '图像：', 'Obraz:'],
  'ок, модель видит картинки': ['ok, the model can see images', 'ок, модель бачить зображення', '正常，模型可以看到图片', 'OK, model widzi obrazy'],
  'нет — {error}. Для снимков будет локальный OCR.': [
    'no — {error}. Screenshots will use local OCR.',
    'ні — {error}. Для знімків буде локальний OCR.',
    '否 — {error}。截图将使用本地 OCR。',
    'nie — {error}. Dla zrzutów zostanie użyty lokalny OCR.'
  ],
  'Проверяю…': ['Checking…', 'Перевіряю…', '正在检查…', 'Sprawdzam…'],
  '— не использовать —': ['— don’t use —', '— не використовувати —', '— 不使用 —', '— nie używaj —'],
  'Подключённые провайдеры': ['Connected providers', 'Підключені провайдери', '已连接的提供商', 'Podłączeni dostawcy'],
  '+ Добавить': ['+ Add', '+ Додати', '+ 添加', '+ Dodaj'],
  'ключ в DPAPI': ['key in DPAPI', 'ключ у DPAPI', '密钥在 DPAPI 中', 'klucz w DPAPI'],
  запасной: ['fallback', 'резервний', '备用', 'zapasowy'],
  Изменить: ['Change', 'Змінити', '更改', 'Zmień'],
  'Пока нет. Для работы без интернета выберите Ollama.': [
    'None yet. Pick Ollama to work offline.',
    'Поки немає. Для роботи без інтернету виберіть Ollama.',
    '暂无。如需离线使用，请选择 Ollama。',
    'Na razie brak. Aby pracować bez internetu, wybierz Ollama.'
  ],
  'Какая модель за что отвечает': ['Which model does what', 'Яка модель за що відповідає', '各模型的用途', 'Który model za co odpowiada'],
  'Список моделей берётся из API провайдера. Новую модель можно вписать вручную.': [
    'The model list comes from the provider’s API. You can type a new model in manually.',
    'Список моделей береться з API провайдера. Нову модель можна вписати вручну.',
    '模型列表来自提供商的 API。新模型可以手动输入。',
    'Lista modeli pochodzi z API dostawcy. Nowy model można wpisać ręcznie.'
  ],
  Провайдеры: ['Providers', 'Провайдери', '提供商', 'Dostawcy'],
  'Речь и звук': ['Speech & audio', 'Мова й звук', '语音与音频', 'Mowa i dźwięk'],
  Подсказки: ['Overlay', 'Підказки', '提示窗口', 'Podpowiedzi'],
  Приватность: ['Privacy', 'Приватність', '隐私', 'Prywatność'],
  Расходы: ['Spending', 'Витрати', '费用', 'Wydatki'],
  Диагностика: ['Diagnostics', 'Діагностика', '诊断', 'Diagnostyka'],
  'Окно подсказок': ['Overlay window', 'Вікно підказок', '提示窗口', 'Okno podpowiedzi'],
  'Показать / скрыть': ['Show / hide', 'Показати / сховати', '显示 / 隐藏', 'Pokaż / ukryj'],
  'Непрозрачность фона: {v}%': ['Background opacity: {v}%', 'Непрозорість фону: {v}%', '背景不透明度：{v}%', 'Krycie tła: {v}%'],
  'Фон окна подсказок просвечивает, текст остаётся чётким. 100% — непрозрачный.': [
    'The overlay background shows through while the text stays crisp. 100% is opaque.',
    'Фон вікна підказок просвічує, текст лишається чітким. 100% — непрозорий.',
    '提示窗口背景半透明，文字保持清晰。100% 为不透明。',
    'Tło okna podpowiedzi prześwituje, a tekst pozostaje wyraźny. 100% — nieprzezroczyste.'
  ],
  'Размер шрифта: {v}%': ['Font size: {v}%', 'Розмір шрифту: {v}%', '字体大小：{v}%', 'Rozmiar czcionki: {v}%'],
  Тема: ['Theme', 'Тема', '主题', 'Motyw'],
  Тёмная: ['Dark', 'Темна', '深色', 'Ciemny'],
  Светлая: ['Light', 'Світла', '浅色', 'Jasny'],
  'Поверх всех окон': ['Always on top', 'Поверх усіх вікон', '始终置顶', 'Zawsze na wierzchu'],
  'Отвечать автоматически на распознанный вопрос': [
    'Answer recognized questions automatically',
    'Відповідати автоматично на розпізнане питання',
    '自动回答识别出的问题',
    'Automatycznie odpowiadaj na rozpoznane pytanie'
  ],
  'Выключено — ответ по кнопке/горячей клавише: дешевле и предсказуемее. Сомнительные реплики всегда показываются как «Возможный вопрос» без генерации.': [
    'Off — answers come on a button or shortcut: cheaper and more predictable. Uncertain lines always show as “Possible question” without generating.',
    'Вимкнено — відповідь за кнопкою чи гарячою клавішею: дешевше й передбачуваніше. Сумнівні репліки завжди показуються як «Можливе питання» без генерації.',
    '关闭 — 通过按钮或快捷键回答：更省钱，也更可控。不确定的发言始终显示为“可能的问题”，不会生成回答。',
    'Wyłączone — odpowiedź po naciśnięciu przycisku lub skrótu: taniej i bardziej przewidywalnie. Niepewne wypowiedzi zawsze są pokazywane jako „Możliwe pytanie” bez generowania.'
  ],
  'Окно перетаскивается за верхнюю полосу и меняет размер за края. Положение и монитор запоминаются. Окно никогда не забирает фокус клавиатуры.': [
    'Drag the window by its top bar and resize it by the edges. Position and monitor are remembered. The window never takes keyboard focus.',
    'Вікно перетягується за верхню смугу і змінює розмір за краї. Положення й монітор запам’ятовуються. Вікно ніколи не забирає фокус клавіатури.',
    '拖动顶部栏可移动窗口，拖动边缘可调整大小。位置和显示器会被记住。窗口从不抢占键盘焦点。',
    'Okno przeciągasz za górny pasek, a rozmiar zmieniasz za krawędzie. Położenie i monitor są zapamiętywane. Okno nigdy nie przejmuje fokusu klawiatury.'
  ],
  'Защита от демонстрации экрана': ['Screen sharing protection', 'Захист від демонстрації екрана', '屏幕共享保护', 'Ochrona przed udostępnianiem ekranu'],
  'Скрывать окно подсказок из захвата экрана': [
    'Hide the overlay from screen capture',
    'Приховувати вікно підказок із захоплення екрана',
    '在屏幕捕获中隐藏提示窗口',
    'Ukrywaj okno podpowiedzi przed przechwytywaniem ekranu'
  ],
  'Статус: {label}': ['Status: {label}', 'Статус: {label}', '状态：{label}', 'Stan: {label}'],
  'Это системный флаг Windows (SetWindowDisplayAffinity, WDA_EXCLUDEFROMCAPTURE). Он': [
    'This is a Windows system flag (SetWindowDisplayAffinity, WDA_EXCLUDEFROMCAPTURE). It',
    'Це системний прапорець Windows (SetWindowDisplayAffinity, WDA_EXCLUDEFROMCAPTURE). Він',
    '这是 Windows 系统标志（SetWindowDisplayAffinity、WDA_EXCLUDEFROMCAPTURE）。它',
    'To systemowa flaga Windows (SetWindowDisplayAffinity, WDA_EXCLUDEFROMCAPTURE). Ona'
  ],
  'не гарантирует': ['does not guarantee', 'не гарантує', '不保证', 'nie gwarantuje'],
  'невидимость: разные программы захватывают экран по-разному, и мы не обходим средства контроля. Режим тренировки работает полноценно без него.': [
    'invisibility: different programs capture the screen differently, and we do not bypass monitoring tools. Practice mode works fully without it.',
    'невидимість: різні програми захоплюють екран по-різному, і ми не обходимо засоби контролю. Режим тренування повноцінно працює без нього.',
    '隐身：不同程序捕获屏幕的方式不同，我们也不会绕过监控工具。练习模式在没有它的情况下也能完整使用。',
    'niewidoczności: różne programy przechwytują ekran w różny sposób, a my nie obchodzimy narzędzi kontroli. Tryb treningu działa w pełni bez niej.'
  ],
  'Как проверить у себя (2 минуты):': [
    'How to check it yourself (2 minutes):',
    'Як перевірити в себе (2 хвилини):',
    '自行检查方法（2 分钟）：',
    'Jak sprawdzić u siebie (2 minuty):'
  ],
  'Откройте подсказки (оверлей) поверх окна.': [
    'Open the overlay on top of a window.',
    'Відкрийте підказки (оверлей) поверх вікна.',
    '在某个窗口上方打开提示窗口（悬浮窗）。',
    'Otwórz nakładkę z podpowiedziami nad jakimś oknem.'
  ],
  'Начните демонстрацию экрана в Zoom/Meet/Teams или OBS.': [
    'Start sharing your screen in Zoom/Meet/Teams or OBS.',
    'Почніть демонстрацію екрана в Zoom/Meet/Teams або OBS.',
    '在 Zoom/Meet/Teams 或 OBS 中开始屏幕共享。',
    'Zacznij udostępniać ekran w Zoom/Meet/Teams lub OBS.'
  ],
  'Посмотрите на результат со второго устройства/второго аккаунта или в окне предпросмотра OBS.': [
    'Look at the result from a second device or account, or in the OBS preview.',
    'Подивіться на результат з другого пристрою чи другого акаунта або у вікні попереднього перегляду OBS.',
    '从第二台设备/第二个帐户或在 OBS 预览窗口中查看结果。',
    'Sprawdź efekt na drugim urządzeniu lub drugim koncie albo w oknie podglądu OBS.'
  ],
  'Оверлей не виден — защита работает для этого способа захвата. Виден — не полагайтесь на неё.': [
    'Overlay not visible — protection works for this capture method. Visible — do not rely on it.',
    'Оверлей не видно — захист працює для цього способу захоплення. Видно — не покладайтеся на нього.',
    '看不到悬浮窗 — 保护对这种捕获方式有效。能看到 — 不要依赖它。',
    'Nakładki nie widać — ochrona działa dla tego sposobu przechwytywania. Widać ją — nie polegaj na ochronie.'
  ],
  'Проверено автоматически: захват экрана Chromium (Electron desktopCapturer) — окно исключается. Не проверено: Zoom, Teams, Meet, OBS Game/Window Capture, RDP — проверьте сами по шагам выше.':
    [
      'Checked automatically: Chromium screen capture (Electron desktopCapturer) excludes the window. Not checked: Zoom, Teams, Meet, OBS Game/Window Capture, RDP — check them yourself with the steps above.',
      'Перевірено автоматично: захоплення екрана Chromium (Electron desktopCapturer) — вікно виключається. Не перевірено: Zoom, Teams, Meet, OBS Game/Window Capture, RDP — перевірте самі за кроками вище.',
      '已自动检查：Chromium 屏幕捕获（Electron desktopCapturer）— 窗口被排除。未检查：Zoom、Teams、Meet、OBS 游戏/窗口捕获、RDP — 请按上述步骤自行检查。',
      'Sprawdzone automatycznie: przechwytywanie ekranu Chromium (Electron desktopCapturer) — okno jest wykluczane. Niesprawdzone: Zoom, Teams, Meet, OBS Game/Window Capture, RDP — sprawdź samodzielnie według powyższych kroków.'
    ],
  'Скрывать из захвата и главное окно, и выбор области': [
    'Also hide the main window and the region picker from capture',
    'Приховувати із захоплення і головне вікно, і вибір області',
    '同时在捕获中隐藏主窗口和区域选择',
    'Ukrywaj przed przechwytywaniem także okno główne i wybór obszaru'
  ],
  'Тот же флаг Windows. Если на звонке попросят показать экран, окна Serotonin не попадут в поток — но вы их видите. Не гарантия: зависит от программы захвата.':
    [
      'The same Windows flag. If you are asked to share your screen on a call, Serotonin windows stay out of the stream — but you still see them. Not a guarantee: it depends on the capture program.',
      'Той самий прапорець Windows. Якщо під час дзвінка попросять показати екран, вікна Serotonin не потраплять у потік — але ви їх бачите. Не гарантія: залежить від програми захоплення.',
      '同一个 Windows 标志。如果通话中被要求共享屏幕，Serotonin 的窗口不会出现在画面中 — 但您自己能看到。这不是保证：取决于捕获程序。',
      'Ta sama flaga Windows. Jeśli podczas rozmowy poproszą o udostępnienie ekranu, okna Serotonin nie trafią do strumienia — ale Ty je widzisz. To nie gwarancja: zależy od programu przechwytującego.'
    ],
  'Окно и трей': ['Window & tray', 'Вікно й трей', '窗口与托盘', 'Okno i zasobnik'],
  'Сворачивать в трей при закрытии и сворачивании': [
    'Minimize to tray on close and minimize',
    'Згортати в трей під час закриття і згортання',
    '关闭和最小化时缩小到托盘',
    'Minimalizuj do zasobnika przy zamykaniu i minimalizowaniu'
  ],
  'Окно прячется в значок рядом с часами, приложение и сессия продолжают работать. Полный выход — через меню значка в трее.': [
    'The window hides into the tray icon; the app and session keep running. Quit fully from the tray icon menu.',
    'Вікно ховається в значок біля годинника, застосунок і сесія продовжують працювати. Повний вихід — через меню значка в треї.',
    '窗口会隐藏到时钟旁的图标中，应用和会话继续运行。完全退出请使用托盘图标菜单。',
    'Okno chowa się do ikony obok zegara, a aplikacja i sesja nadal działają. Całkowite zamknięcie — z menu ikony w zasobniku.'
  ],
  'Аварийная остановка полностью закрывает приложение': [
    'Emergency stop quits the app completely',
    'Аварійна зупинка повністю закриває застосунок',
    '紧急停止时完全关闭应用',
    'Awaryjne zatrzymanie całkowicie zamyka aplikację'
  ],
  'По умолчанию аварийная остановка только глушит захват и прячет подсказки, а приложение остаётся в трее. С этой опцией — приложение полностью завершается (процесса не остаётся).':
    [
      'By default an emergency stop only cuts capture and hides the overlay, and the app stays in the tray. With this option the app quits completely (no process is left).',
      'За замовчуванням аварійна зупинка лише вимикає захоплення і ховає підказки, а застосунок лишається в треї. З цією опцією застосунок повністю завершується (процесу не лишається).',
      '默认情况下，紧急停止只会切断捕获并隐藏提示，应用仍留在托盘中。启用此选项后，应用会完全退出（不留下进程）。',
      'Domyślnie awaryjne zatrzymanie tylko odcina przechwytywanie i ukrywa podpowiedzi, a aplikacja zostaje w zasobniku. Z tą opcją aplikacja zamyka się całkowicie (nie zostaje żaden proces).'
    ],
  'Показать / скрыть подсказки': ['Show / hide overlay', 'Показати / сховати підказки', '显示 / 隐藏提示', 'Pokaż / ukryj podpowiedzi'],
  'Пауза / продолжить (или начать сессию)': [
    'Pause / resume (or start a session)',
    'Пауза / продовжити (або почати сесію)',
    '暂停 / 继续（或开始会话）',
    'Wstrzymaj / wznów (lub rozpocznij sesję)'
  ],
  'Прокрутить подсказки вверх': ['Scroll overlay up', 'Прокрутити підказки вгору', '向上滚动提示', 'Przewiń podpowiedzi w górę'],
  'Прокрутить подсказки вниз': ['Scroll overlay down', 'Прокрутити підказки вниз', '向下滚动提示', 'Przewiń podpowiedzi w dół'],
  'Развернуть / подробный ответ': ['Expand / detailed answer', 'Розгорнути / детальна відповідь', '展开 / 详细回答', 'Rozwiń / szczegółowa odpowiedź'],
  'Аварийная остановка всего': ['Stop everything', 'Аварійна зупинка всього', '紧急停止全部', 'Awaryjne zatrzymanie wszystkiego'],
  'Глобальные горячие клавиши': ['Global shortcuts', 'Глобальні гарячі клавіші', '全局快捷键', 'Globalne skróty klawiszowe'],
  'Работают из любой программы (IDE, Zoom, OBS) и не перехватывают остальной ввод. Нажмите «Изменить», затем сочетание с Ctrl/Alt/Shift.': [
    'They work from any program (IDE, Zoom, OBS) and do not intercept other input. Press “Change”, then a combination with Ctrl/Alt/Shift.',
    'Працюють із будь-якої програми (IDE, Zoom, OBS) і не перехоплюють інше введення. Натисніть «Змінити», потім комбінацію з Ctrl/Alt/Shift.',
    '在任何程序中都有效（IDE、Zoom、OBS），且不会拦截其他输入。点击“更改”，然后按下包含 Ctrl/Alt/Shift 的组合键。',
    'Działają z dowolnego programu (IDE, Zoom, OBS) i nie przechwytują pozostałych klawiszy. Naciśnij „Zmień”, a potem kombinację z Ctrl/Alt/Shift.'
  ],
  'Нажмите сочетание…': ['Press a combination…', 'Натисніть сполучення…', '请按下组合键…', 'Naciśnij kombinację…'],
  Разрешения: ['Permissions', 'Дозволи', '权限', 'Uprawnienia'],
  'Захват микрофона': ['Microphone capture', 'Захоплення мікрофона', '麦克风捕获', 'Przechwytywanie mikrofonu'],
  'Захват системного звука (голос собеседника)': [
    'System audio capture (the other person’s voice)',
    'Захоплення системного звуку (голос співрозмовника)',
    '系统音频捕获（对方的声音）',
    'Przechwytywanie dźwięku systemowego (głos rozmówcy)'
  ],
  'Снимки экрана по моей команде': ['Screenshots on my command', 'Знімки екрана за моєю командою', '按我的指令截屏', 'Zrzuty ekranu na moje polecenie'],
  'Никогда не делаются автоматически и не отправляются без подтверждения.': [
    'Never taken automatically and never sent without confirmation.',
    'Ніколи не робляться автоматично і не надсилаються без підтвердження.',
    '从不自动截屏，未经确认也不会发送。',
    'Nigdy nie są robione automatycznie ani wysyłane bez potwierdzenia.'
  ],
  'Отправка текста облачным провайдерам': [
    'Send text to cloud providers',
    'Надсилання тексту хмарним провайдерам',
    '向云端提供商发送文本',
    'Wysyłanie tekstu do dostawców w chmurze'
  ],
  'Нужно для OpenAI / Anthropic / Gemini / AnyModel. Для Ollama не требуется.': [
    'Needed for OpenAI / Anthropic / Gemini / AnyModel. Not needed for Ollama.',
    'Потрібно для OpenAI / Anthropic / Gemini / AnyModel. Для Ollama не потрібно.',
    'OpenAI / Anthropic / Gemini / AnyModel 需要。Ollama 不需要。',
    'Potrzebne dla OpenAI / Anthropic / Gemini / AnyModel. Dla Ollama niewymagane.'
  ],
  'Телеметрии нет: приложение ничего не отправляет своим разработчикам.': [
    'No telemetry: the app sends nothing to its developers.',
    'Телеметрії немає: застосунок нічого не надсилає своїм розробникам.',
    '无遥测：应用不会向开发者发送任何数据。',
    'Brak telemetrii: aplikacja nie wysyła niczego do swoich twórców.'
  ],
  'Работать без интернета': ['Work without internet', 'Працювати без інтернету', '离线工作', 'Pracuj bez internetu'],
  'Блокирует все внешние адреса на уровне приложения. Работают только локальные модели (Ollama, LM Studio) и локальное распознавание.': [
    'Blocks all external addresses inside the app. Only local models (Ollama, LM Studio) and local recognition work.',
    'Блокує всі зовнішні адреси на рівні застосунку. Працюють лише локальні моделі (Ollama, LM Studio) і локальне розпізнавання.',
    '在应用层面阻止所有外部地址。仅本地模型（Ollama、LM Studio）和本地语音识别可用。',
    'Blokuje wszystkie zewnętrzne adresy na poziomie aplikacji. Działają tylko modele lokalne (Ollama, LM Studio) i lokalne rozpoznawanie mowy.'
  ],
  Данные: ['Data', 'Дані', '数据', 'Dane'],
  'История, транскрипты и индексы документов лежат в SQLite в': [
    'History, transcripts and document indexes are stored in SQLite in',
    'Історія, транскрипти й індекси документів зберігаються в SQLite у',
    '历史记录、转录和文档索引存储在 SQLite 中，位置：',
    'Historia, transkrypcje i indeksy dokumentów są zapisane w SQLite w'
  ],
  '. Ключи — в отдельном файле, зашифрованном Windows (DPAPI). Сырое аудио не сохраняется.': [
    '. Keys are in a separate file encrypted by Windows (DPAPI). Raw audio is never saved.',
    '. Ключі — в окремому файлі, зашифрованому Windows (DPAPI). Сире аудіо не зберігається.',
    '。密钥保存在由 Windows（DPAPI）加密的单独文件中。原始音频不会被保存。',
    '. Klucze są w osobnym pliku zaszyfrowanym przez Windows (DPAPI). Surowe audio nie jest zapisywane.'
  ],
  'Важно: то, что приложение не шлёт данные своим серверам, не значит, что данные не уходят провайдеру модели. Облачный провайдер получает текст вопроса и выбранный контекст по своей политике данных.':
    [
      'Note: the app not sending data to its own servers does not mean nothing reaches the model provider. A cloud provider receives the question text and the chosen context under its own data policy.',
      'Важливо: те, що застосунок не надсилає дані своїм серверам, не означає, що дані не йдуть провайдеру моделі. Хмарний провайдер отримує текст питання й вибраний контекст згідно зі своєю політикою даних.',
      '注意：应用不向自己的服务器发送数据，并不意味着数据不会发送给模型提供商。云端提供商会按照其数据政策接收问题文本和所选上下文。',
      'Ważne: to, że aplikacja nie wysyła danych na własne serwery, nie oznacza, że dane nie trafiają do dostawcy modelu. Dostawca w chmurze otrzymuje treść pytania i wybrany kontekst zgodnie ze swoją polityką danych.'
    ],
  'История и журнал диагностики удалены.': [
    'History and diagnostics log deleted.',
    'Історію та журнал діагностики видалено.',
    '历史记录和诊断日志已删除。',
    'Historia i dziennik diagnostyczny zostały usunięte.'
  ],
  'Удалить всю историю': ['Delete all history', 'Видалити всю історію', '删除全部历史记录', 'Usuń całą historię'],
  'Ответственность за допустимость записи и AI-подсказок в конкретном интервью/встрече — на пользователе. Сообщайте участникам о записи.': [
    'You are responsible for whether recording and AI assistance are allowed in a given interview or meeting. Tell participants about recording.',
    'Відповідальність за допустимість запису та AI-підказок у конкретному інтерв’ю чи зустрічі — на користувачеві. Повідомляйте учасників про запис.',
    '在具体的面试或会议中是否允许录音和使用 AI 提示，由用户自行负责。请告知参与者正在录音。',
    'Odpowiedzialność za to, czy nagrywanie i podpowiedzi AI są dozwolone podczas danej rozmowy lub spotkania, spoczywa na użytkowniku. Informuj uczestników o nagrywaniu.'
  ],
  Лимиты: ['Limits', 'Ліміти', '上限', 'Limity'],
  'Максимум $ за сессию (пусто — без лимита)': [
    'Max $ per session (empty — no limit)',
    'Максимум $ за сесію (порожньо — без ліміту)',
    '每次会话最高 $（留空 — 无上限）',
    'Maksimum $ na sesję (puste — bez limitu)'
  ],
  'Максимум $ в день': ['Max $ per day', 'Максимум $ на день', '每天最高 $', 'Maksimum $ dziennie'],
  'Запросов в минуту': ['Requests per minute', 'Запитів на хвилину', '每分钟请求数', 'Zapytań na minutę'],
  'Одновременных запросов': ['Concurrent requests', 'Одночасних запитів', '并发请求数', 'Jednoczesnych zapytań'],
  'При достижении лимита платные запросы останавливаются до вашего подтверждения. Провайдер сам не переключается. Локальные модели лимитом $ не ограничиваются.':
    [
      'When a limit is reached, paid requests stop until you confirm. The provider never switches on its own. Local models are not subject to $ limits.',
      'Коли ліміт досягнуто, платні запити зупиняються до вашого підтвердження. Провайдер сам не перемикається. Локальні моделі лімітом $ не обмежуються.',
      '达到上限后，付费请求会暂停，直到您确认。提供商不会自动切换。本地模型不受 $ 上限限制。',
      'Po osiągnięciu limitu płatne zapytania są wstrzymywane do Twojego potwierdzenia. Dostawca nie przełącza się sam. Modele lokalne nie podlegają limitom $.'
    ],
  'Цены моделей': ['Model prices', 'Ціни моделей', '模型价格', 'Ceny modeli'],
  'Цены меняются — впишите актуальные с сайта провайдера ($ за 1 млн токенов). Без цены расход показывается как «Цена неизвестна», а не $0.': [
    'Prices change — enter current ones from the provider’s site ($ per 1M tokens). Without a price, spending shows as “Price unknown”, not $0.',
    'Ціни змінюються — впишіть актуальні з сайту провайдера ($ за 1 млн токенів). Без ціни витрата показується як «Ціна невідома», а не $0.',
    '价格会变化 — 请填写提供商网站上的最新价格（每 100 万 token 的 $）。没有价格时，花费显示为“价格未知”，而不是 $0。',
    'Ceny się zmieniają — wpisz aktualne ze strony dostawcy ($ za 1 mln tokenów). Bez ceny wydatek jest pokazywany jako „Cena nieznana”, a nie $0.'
  ],
  вход: ['input', 'вхід', '输入', 'wejście'],
  выход: ['output', 'вихід', '输出', 'wyjście'],
  'Сначала выберите модели на вкладке «Провайдеры».': [
    'Choose models on the “Providers” tab first.',
    'Спершу виберіть моделі на вкладці «Провайдери».',
    '请先在“提供商”选项卡中选择模型。',
    'Najpierw wybierz modele na karcie „Dostawcy”.'
  ],
  'Текущая сессия': ['Current session', 'Поточна сесія', '当前会话', 'Bieżąca sesja'],
  'Запросов: {requests} · расход: {usd}': [
    'Requests: {requests} · spent: {usd}',
    'Запитів: {requests} · витрати: {usd}',
    '请求：{requests} · 花费：{usd}',
    'Zapytania: {requests} · wydano: {usd}'
  ],
  ' · без цены: {unknownPriced}': [
    ' · no price: {unknownPriced}',
    ' · без ціни: {unknownPriced}',
    ' · 无价格：{unknownPriced}',
    ' · bez ceny: {unknownPriced}'
  ],
  'Проверка системы': ['System check', 'Перевірка системи', '系统检查', 'Sprawdzenie systemu'],
  'Запустить проверку': ['Run check', 'Запустити перевірку', '运行检查', 'Uruchom sprawdzenie'],
  'Установить OCR (≈10 МБ)': ['Install OCR (≈10 MB)', 'Встановити OCR (≈10 МБ)', '安装 OCR（≈10 MB）', 'Zainstaluj OCR (≈10 MB)'],
  'Проверит ключи, распознавание, соединение с моделями, горячие клавиши, защиту окна, офлайн-режим и базу.': [
    'Checks keys, recognition, model connections, shortcuts, window protection, offline mode and the database.',
    'Перевірить ключі, розпізнавання, з’єднання з моделями, гарячі клавіші, захист вікна, офлайн-режим і базу.',
    '将检查密钥、语音识别、模型连接、快捷键、窗口保护、离线模式和数据库。',
    'Sprawdza klucze, rozpoznawanie mowy, połączenie z modelami, skróty klawiszowe, ochronę okna, tryb offline i bazę danych.'
  ],
  'Проблема в Serotonin': ['Problem in Serotonin', 'Проблема в Serotonin', 'Serotonin 出现问题', 'Problem w Serotonin'],
  'Журнал (без ключей и текстов разговоров)': [
    'Log (no keys or conversation text)',
    'Журнал (без ключів і текстів розмов)',
    '日志（不含密钥和对话文本）',
    'Dziennik (bez kluczy i treści rozmów)'
  ],
  Пусто: ['Empty', 'Порожньо', '空', 'Pusto'],
  // renderer/dashboard
  уровень: ['level', 'рівень', '电平', 'poziom'],
  'Отчёт скопирован — вставьте его в сообщение о проблеме.': [
    'Report copied — paste it into your problem report.',
    'Звіт скопійовано — вставте його в повідомлення про проблему.',
    '报告已复制 — 请将其粘贴到问题反馈中。',
    'Raport skopiowany — wklej go do zgłoszenia problemu.'
  ],
  'Отчёт скопирован. Вставьте его в форму на GitHub, проверьте и отправьте.': [
    'Report copied. Paste it into the GitHub form, review it and submit.',
    'Звіт скопійовано. Вставте його у форму на GitHub, перевірте й надішліть.',
    '报告已复制。请将其粘贴到 GitHub 表单中，检查后提交。',
    'Raport skopiowany. Wklej go do formularza na GitHub, sprawdź i wyślij.'
  ],
  'Скопировать отчёт диагностики': ['Copy diagnostics report', 'Скопіювати звіт діагностики', '复制诊断报告', 'Kopiuj raport diagnostyczny'],
  'Сообщить о проблеме на GitHub': ['Report a problem on GitHub', 'Повідомити про проблему на GitHub', '在 GitHub 上报告问题', 'Zgłoś problem na GitHub'],
  'В отчёте версии, железо, состояние распознавания и технический журнал — без ключей и текстов разговоров.': [
    'The report contains versions, hardware, speech recognition state and a technical log — no keys and no conversation text.',
    'У звіті — версії, залізо, стан розпізнавання й технічний журнал — без ключів і текстів розмов.',
    '报告包含版本、硬件、语音识别状态和技术日志 — 不含密钥和对话文本。',
    'Raport zawiera wersje, sprzęt, stan rozpoznawania mowy i dziennik techniczny — bez kluczy i treści rozmów.'
  ],
  // shared
  'выбранное устройство воспроизведения недоступно': [
    'the selected playback device is unavailable',
    'вибраний пристрій відтворення недоступний',
    '所选播放设备不可用',
    'wybrane urządzenie odtwarzające jest niedostępne'
  ],
  'Собеседника не слышно: выбранное устройство воспроизведения недоступно. Подключите его, и звук вернётся сам; другое устройство из «Настройки → Речь и звук» включится со следующей сессии.':
    [
      'The other person cannot be heard: the selected playback device is unavailable. Connect it and the sound comes back by itself; another device from «Settings → Speech & audio» takes effect with the next session.',
      'Співрозмовника не чути: вибраний пристрій відтворення недоступний. Під’єднайте його, і звук повернеться сам; інший пристрій із «Налаштування → Мова й звук» увімкнеться з наступної сесії.',
      '听不到对方的声音：所选播放设备不可用。重新连接后声音会自动恢复；在“设置 → 语音与音频”中选择的其他设备将从下一次会话开始生效。',
      'Nie słychać rozmówcy: wybrane urządzenie odtwarzające jest niedostępne. Podłącz je, a dźwięk wróci sam; inne urządzenie z „Ustawienia → Mowa i dźwięk” zacznie działać od następnej sesji.'
    ],
  'помощник loopback.exe не найден': [
    'the helper loopback.exe was not found',
    'помічник loopback.exe не знайдено',
    '未找到辅助程序 loopback.exe',
    'nie znaleziono pomocnika loopback.exe'
  ],
  'помощник loopback.exe не запускается или завершился с ошибкой': [
    'the helper loopback.exe does not start or has failed',
    'помічник loopback.exe не запускається або завершився з помилкою',
    '辅助程序 loopback.exe 无法启动或运行出错',
    'pomocnik loopback.exe nie uruchamia się lub zakończył się błędem'
  ],
  'помощник loopback.exe не отвечает': [
    'the helper loopback.exe is not responding',
    'помічник loopback.exe не відповідає',
    '辅助程序 loopback.exe 无响应',
    'pomocnik loopback.exe nie odpowiada'
  ],
  'слышен весь звук Windows, потому что {why}': [
    'all Windows audio is being captured because {why}',
    'чути весь звук Windows, бо {why}',
    '正在收听 Windows 的全部声音，因为{why}',
    'słychać cały dźwięk Windows, ponieważ {why}'
  ],
  'Захватывается ВЕСЬ звук Windows, а не только выбранное устройство, потому что {why}. Вместе с собеседником слышно всё остальное, что играет на компьютере.':
    [
      'ALL Windows audio is being captured, not just the selected device, because {why}. Everything else playing on this computer is heard along with the other person.',
      'Захоплюється ВЕСЬ звук Windows, а не лише вибраний пристрій, бо {why}. Разом зі співрозмовником чути все інше, що грає на комп’ютері.',
      '正在捕获 Windows 的全部声音，而不只是所选设备，因为{why}。除对方外，电脑上播放的其他声音也会被收进来。',
      'Przechwytywany jest CAŁY dźwięk Windows, a nie tylko wybrane urządzenie, ponieważ {why}. Razem z rozmówcą słychać wszystko inne, co gra na komputerze.'
    ],
  // renderer/lib
  'выключен в настройках': ['off in settings', 'вимкнено в налаштуваннях', '已在设置中关闭', 'wyłączone w ustawieniach'],
  пауза: ['paused', 'пауза', '已暂停', 'pauza'],
  'микрофон недоступен: {msg}. Выберите другое устройство в настройках': [
    'microphone unavailable: {msg}. Pick another device in Settings',
    'мікрофон недоступний: {msg}. Виберіть інший пристрій у налаштуваннях',
    '麦克风不可用：{msg}。请在设置中选择其他设备',
    'mikrofon niedostępny: {msg}. Wybierz inne urządzenie w ustawieniach'
  ],
  'звук собеседника недоступен: {msg}': [
    'the other person’s audio is unavailable: {msg}',
    'звук співрозмовника недоступний: {msg}',
    '对方音频不可用：{msg}',
    'dźwięk rozmówcy niedostępny: {msg}'
  ],
  'звук собеседника недоступен: {why}, а весь звук Windows захватить не удалось: {msg}': [
    'the other person’s audio is unavailable: {why}, and all Windows audio could not be captured: {msg}',
    'звук співрозмовника недоступний: {why}, а весь звук Windows захопити не вдалося: {msg}',
    '对方音频不可用：{why}，且无法捕获 Windows 的全部声音：{msg}',
    'dźwięk rozmówcy niedostępny: {why}, a całego dźwięku Windows nie udało się przechwycić: {msg}'
  ],
  '{why} — переподключаюсь…': ['{why} — reconnecting…', '{why} — перепідключаюся…', '{why} — 正在重新连接…', '{why} — łączę ponownie…'],
  'смена микрофона': ['microphone changed', 'зміна мікрофона', '麦克风已更换', 'zmiana mikrofonu'],
  'устройство подключено': ['device connected', 'пристрій підключено', '设备已连接', 'urządzenie podłączone'],
  'устройство отключено': ['device disconnected', 'пристрій від’єднано', '设备已断开', 'urządzenie odłączone'],
  'смена устройства вывода': ['output device changed', 'зміна пристрою виводу', '输出设备已更换', 'zmiana urządzenia wyjściowego'],
  'система не отдала аудиодорожку': [
    'the system returned no audio track',
    'система не віддала аудіодоріжку',
    '系统未提供音轨',
    'system nie zwrócił ścieżki audio'
  ],
  'звук вывода по умолчанию (loopback)': [
    'default output audio (loopback)',
    'звук виводу за замовчуванням (loopback)',
    '默认输出音频（loopback）',
    'dźwięk domyślnego wyjścia (loopback)'
  ],
  микрофон: ['microphone', 'мікрофон', '麦克风', 'mikrofon'],
  // renderer/overlay
  'Слушаю…': ['Listening…', 'Слухаю…', '正在聆听…', 'Słucham…'],
  'Дослушиваю вопрос…': ['Hearing the question out…', 'Дослуховую питання…', '正在听完问题…', 'Słucham pytania do końca…'],
  'Генерирую…': ['Generating…', 'Генерую…', '正在生成…', 'Generuję…'],
  'Пауза — захват остановлен': ['Paused — capture stopped', 'Пауза — захоплення зупинено', '已暂停 — 捕获已停止', 'Pauza — przechwytywanie zatrzymane'],
  '{v} с': ['{v} s', '{v} с', '{v} 秒', '{v} s'],
  Свернуть: ['Collapse', 'Згорнути', '收起', 'Zwiń'],
  Развернуть: ['Expand', 'Розгорнути', '展开', 'Rozwiń'],
  Скрыть: ['Hide', 'Сховати', '隐藏', 'Ukryj'],
  Код: ['Code', 'Код', '代码', 'Kod'],
  '. Платные запросы остановлены.': ['. Paid requests are stopped.', '. Платні запити зупинено.', '。付费请求已暂停。', '. Płatne zapytania wstrzymane.'],
  '· уточнено': ['· refined', '· уточнено', '· 已更新', '· doprecyzowano'],
  'Жду вопрос.': ['Waiting for a question.', 'Чекаю на питання.', '等待提问。', 'Czekam na pytanie.'],
  '— ответить сразу.': ['to answer right away.', '— відповісти одразу.', '— 立即回答。', '— odpowiedź od razu.'],
  Копировать: ['Copy', 'Копіювати', '复制', 'Kopiuj'],
  'Код появится после «Подробнее» или снимка экрана с режимом «с кодом».': [
    'Code appears after “Deep dive” or a screenshot with “with code”.',
    'Код з’явиться після «Детальніше» або знімка екрана з режимом «з кодом».',
    '代码会在点击“详细”或使用“含代码”模式截屏后出现。',
    'Kod pojawi się po „Więcej” lub po zrzucie ekranu w trybie „z kodem”.'
  ],
  'Пока пусто': ['Empty for now', 'Поки порожньо', '暂时为空', 'Na razie pusto'],
  // recap of a finished session
  Итоги: ['Review', 'Підсумки', '总结', 'Podsumowanie'],
  'Что получилось': ['What went well', 'Що вийшло', '做得好的地方', 'Co się udało'],
  'Слабые места': ['Weak spots', 'Слабкі місця', '薄弱之处', 'Słabe punkty'],
  'Что подтянуть': ['What to work on', 'Що підтягнути', '需要加强的内容', 'Nad czym popracować'],
  'Разбор ответов': ['Answer by answer', 'Розбір відповідей', '逐题分析', 'Analiza odpowiedzi'],
  'Вы ответили': ['You answered', 'Ви відповіли', '您的回答', 'Twoja odpowiedź'],
  'Чего не хватило': ['What was missing', 'Чого бракувало', '欠缺之处', 'Czego zabrakło'],
  'Можно сказать так': ['You could say', 'Можна сказати так', '可以这样说', 'Można powiedzieć tak'],
  Хорошо: ['Good', 'Добре', '良好', 'Dobrze'],
  Неполно: ['Incomplete', 'Неповно', '不完整', 'Niepełna'],
  Слабо: ['Weak', 'Слабко', '较弱', 'Słabo'],
  'Без ответа': ['Not answered', 'Без відповіді', '未回答', 'Bez odpowiedzi'],
  'Ответ не записан': ['Answer not recorded', 'Відповідь не записано', '回答未录制', 'Odpowiedź nie została nagrana'],
  'Микрофон не записывался, поэтому ваши ответы не оценены. Ниже вопросы и варианты ответов.': [
    'The microphone was not recorded, so your answers are not rated. Below are the questions and possible answers.',
    'Мікрофон не записувався, тому ваші відповіді не оцінено. Нижче запитання та варіанти відповідей.',
    '麦克风未录制，因此未评价您的回答。下面是问题和参考回答。',
    'Mikrofon nie był nagrywany, więc Twoje odpowiedzi nie zostały ocenione. Poniżej pytania i przykładowe odpowiedzi.'
  ],
  'Оценки ставит модель {model}, она может ошибаться. Важное перепроверьте.': [
    'The ratings come from the model {model}, and it can be wrong. Double-check what matters.',
    'Оцінки ставить модель {model}, вона може помилятися. Важливе перевірте.',
    '评价由模型 {model} 给出，可能有误。重要内容请自行核实。',
    'Oceny wystawia model {model} i może się mylić. Sprawdź to, co ważne.'
  ],
  'Подвести итоги': ['Review the interview', 'Підбити підсумки', '生成总结', 'Podsumuj rozmowę'],
  'Подвести заново': ['Review again', 'Підбити заново', '重新生成', 'Podsumuj ponownie'],
  'К итогам': ['Go to the review', 'До підсумків', '查看总结', 'Do podsumowania'],
  'Собираю выводы…': ['Drawing conclusions…', 'Збираю висновки…', '正在归纳结论…', 'Zbieram wnioski…'],
  'Разбираю разговор…': ['Going through the conversation…', 'Розбираю розмову…', '正在分析对话…', 'Analizuję rozmowę…'],
  'Разбираю разговор: часть {n} из {total}…': [
    'Going through the conversation: part {n} of {total}…',
    'Розбираю розмову: частина {n} з {total}…',
    '正在分析对话：第 {n} 部分，共 {total} 部分…',
    'Analizuję rozmowę: część {n} z {total}…'
  ],
  'Модель разберёт разговор: какие были вопросы, что вы ответили, где слабые места и что подтянуть.': [
    'The model goes through the conversation: the questions, your answers, the weak spots and what to work on.',
    'Модель розбере розмову: які були запитання, що ви відповіли, де слабкі місця і що підтягнути.',
    '模型会分析整个对话：有哪些问题、您如何回答、哪里薄弱以及需要加强什么。',
    'Model przeanalizuje rozmowę: jakie padły pytania, co odpowiedziano, gdzie są słabe punkty i nad czym popracować.'
  ],
  'Всё останется на этом компьютере: {model}.': [
    'Everything stays on this computer: {model}.',
    'Усе залишиться на цьому комп’ютері: {model}.',
    '所有内容都留在这台电脑上：{model}。',
    'Wszystko zostanie na tym komputerze: {model}.'
  ],
  'Весь транскрипт этой сессии уйдёт в облако: {label}, {model}.': [
    'The full transcript of this session goes to the cloud: {label}, {model}.',
    'Увесь транскрипт цієї сесії піде в хмару: {label}, {model}.',
    '本次会话的完整转录将发送到云端：{label}，{model}。',
    'Cała transkrypcja tej sesji trafi do chmury: {label}, {model}.'
  ],
  'Подсказки во время разговора': ['Hints during the conversation', 'Підказки під час розмови', '对话中的提示', 'Podpowiedzi w trakcie rozmowy'],
  'Сессия завершена. Можно разобрать вопросы и ответы.': [
    'The session is over. You can review the questions and answers.',
    'Сесію завершено. Можна розібрати запитання та відповіді.',
    '会话已结束。可以回顾问题和回答。',
    'Sesja zakończona. Możesz przeanalizować pytania i odpowiedzi.'
  ],
  '— как «Подробный ответ» —': ['— same as “Detailed answer” —', '— як «Детальна відповідь» —', '— 与“详细回答”相同 —', '— jak „Szczegółowa odpowiedź” —'],
  'Весь транскрипт сессии — только когда вы сами нажмёте «Подвести итоги»': [
    'The full session transcript — only when you press “Review the interview” yourself',
    'Увесь транскрипт сесії — лише коли ви самі натиснете «Підбити підсумки»',
    '完整的会话转录 — 仅在您自己点击“生成总结”时发送',
    'Cała transkrypcja sesji — tylko gdy samodzielnie naciśniesz „Podsumuj rozmowę”'
  ],
  'Подготовка итогов остановлена': ['The review was stopped', 'Підготовку підсумків зупинено', '总结已停止', 'Przygotowywanie podsumowania zatrzymane'],
  'Сначала завершите текущую сессию': [
    'End the current session first',
    'Спочатку завершіть поточну сесію',
    '请先结束当前会话',
    'Najpierw zakończ bieżącą sesję'
  ],
  'В этой сессии нет транскрипта, разбирать нечего': [
    'This session has no transcript, there is nothing to review',
    'У цій сесії немає транскрипту, розбирати нічого',
    '本次会话没有转录，无法分析',
    'W tej sesji nie ma transkrypcji, nie ma czego analizować'
  ],
  'В разговоре не нашлось вопросов к вам': [
    'No questions to you were found in the conversation',
    'У розмові не знайшлося запитань до вас',
    '对话中没有找到向您提出的问题',
    'W rozmowie nie znaleziono pytań do Ciebie'
  ],
  'Модель ответила не в том формате. Попробуйте ещё раз или выберите другую модель.': [
    'The model replied in the wrong format. Try again or choose another model.',
    'Модель відповіла не в тому форматі. Спробуйте ще раз або виберіть іншу модель.',
    '模型返回的格式不正确。请重试或选择其他模型。',
    'Model odpowiedział w złym formacie. Spróbuj ponownie lub wybierz inny model.'
  ],
  // preparation and the guided tour
  'Подготовка к разговору': ['Prepare for the conversation', 'Підготовка до розмови', '对话准备', 'Przygotowanie do rozmowy'],
  'Компания и вакансия': ['Company and position', 'Компанія та вакансія', '公司和职位', 'Firma i stanowisko'],
  'О чём будет разговор и что учесть': [
    'What the conversation is about and what to keep in mind',
    'Про що буде розмова і що врахувати',
    '对话主题和注意事项',
    'O czym będzie rozmowa i co uwzględnić'
  ],
  'Например: второй этап, спросят про OWASP и отчёты. Мой опыт: три года веб-разработки.': [
    'For example: second round, they will ask about OWASP and reports. My experience: three years of web development.',
    'Наприклад: другий етап, питатимуть про OWASP і звіти. Мій досвід: три роки веброзробки.',
    '例如：第二轮，会问到 OWASP 和报告。我的经验：三年 Web 开发。',
    'Na przykład: drugi etap, będą pytać o OWASP i raporty. Moje doświadczenie: trzy lata tworzenia stron i aplikacji webowych.'
  ],
  'В подсказки попадут первые {max} знаков, сейчас {n}. Длинный текст лучше добавить документом.': [
    'Hints use the first {max} characters, there are {n} now. A long text is better added as a document.',
    'До підказок потраплять перші {max} знаків, зараз {n}. Довгий текст краще додати документом.',
    '提示只使用前 {max} 个字符，当前为 {n} 个。较长的文本建议作为文档添加。',
    'Do podpowiedzi trafi tylko pierwsze {max} znaków, teraz jest ich {n}. Długi tekst lepiej dodać jako dokument.'
  ],
  'Как пользоваться': ['How to use it', 'Як користуватися', '使用指南', 'Jak korzystać'],
  Понятно: ['Got it', 'Зрозуміло', '明白了', 'Rozumiem'],
  '{n} из {total}': ['{n} of {total}', '{n} з {total}', '{n} / {total}', '{n} z {total}'],
  'Как работает Serotonin': ['How Serotonin works', 'Як працює Serotonin', 'Serotonin 如何工作', 'Jak działa Serotonin'],
  'Он слушает разговор, замечает вопрос к вам и показывает короткий ответ в окне поверх других программ. Покажу, где что находится.': [
    'It listens to the conversation, notices a question to you and shows a short answer in a window above other programs. Here is where everything is.',
    'Він слухає розмову, помічає запитання до вас і показує коротку відповідь у вікні поверх інших програм. Покажу, де що розташовано.',
    '它会聆听对话，识别向您提出的问题，并在其他程序上方的窗口中显示简短回答。下面介绍各项功能的位置。',
    'Słucha rozmowy, wychwytuje pytanie do Ciebie i pokazuje krótką odpowiedź w oknie nad innymi programami. Pokażę, gdzie co jest.'
  ],
  'Сначала подготовка': ['Prepare first', 'Спочатку підготовка', '先做准备', 'Najpierw przygotowanie'],
  'Впишите компанию и вакансию, выберите тип интервью, прикрепите резюме и описание вакансии. Чем больше фактов, тем точнее подсказки. На каждую вакансию удобно завести свой профиль.':
    [
      'Enter the company and position, choose the interview type, attach your CV and the job description. The more facts, the more precise the hints. It is handy to keep a separate profile for each position.',
      'Впишіть компанію та вакансію, виберіть тип інтерв’ю, прикріпіть резюме й опис вакансії. Що більше фактів, то точніші підказки. Для кожної вакансії зручно завести свій профіль.',
      '填写公司和职位，选择面试类型，附上简历和职位描述。信息越多，提示越准确。建议为每个职位单独建立档案。',
      'Wpisz firmę i stanowisko, wybierz typ rozmowy, załącz CV i treść ogłoszenia. Im więcej faktów, tym trafniejsze podpowiedzi. Dla każdego ogłoszenia wygodnie jest założyć osobny profil.'
    ],
  'Выберите режим': ['Choose a mode', 'Виберіть режим', '选择模式', 'Wybierz tryb'],
  'Тренировка отвечает и на ваш голос, с неё удобно начать. В интервью подсказки идут только на речь собеседника. Встреча просто записывает транскрипт.': [
    'Practice also answers your own voice, so it is a good start. In an interview only the other person’s speech gets hints. A meeting just records the transcript.',
    'Тренування відповідає і на ваш голос, з нього зручно почати. В інтерв’ю підказки йдуть лише на мову співрозмовника. Зустріч просто записує транскрипт.',
    '练习模式也会回答您自己的声音，适合入门。面试模式只针对对方的讲话给出提示。会议模式仅记录转录。',
    'Trening odpowiada także na Twój głos, więc warto od niego zacząć. W trybie rozmowy kwalifikacyjnej podpowiedzi dotyczą tylko mowy rozmówcy. Spotkanie po prostu zapisuje transkrypcję.'
  ],
  'Проверьте перед звонком': ['Check before the call', 'Перевірте перед дзвінком', '通话前检查', 'Sprawdź przed rozmową'],
  'Здесь видно, работают ли микрофон, звук собеседника, распознавание и модель ответов. Зелёная точка: всё в порядке. Микрофон и звук включаются вместе с сессией.':
    [
      'Here you see whether the microphone, the other person’s audio, speech recognition and the answer model work. A green dot means all is well. The microphone and audio turn on together with the session.',
      'Тут видно, чи працюють мікрофон, звук співрозмовника, розпізнавання та модель відповідей. Зелена точка: усе гаразд. Мікрофон і звук вмикаються разом із сесією.',
      '这里显示麦克风、对方声音、语音识别和回答模型是否正常。绿点表示一切正常。麦克风和声音会随会话一起开启。',
      'Tu widać, czy działają mikrofon, dźwięk rozmówcy, rozpoznawanie mowy i model odpowiedzi. Zielona kropka: wszystko w porządku. Mikrofon i dźwięk włączają się razem z sesją.'
    ],
  'Начните сессию': ['Start the session', 'Почніть сесію', '开始会话', 'Rozpocznij sesję'],
  'После нажатия приложение начнёт слушать. Предупредите собеседника о записи и помощи ИИ.': [
    'After the click the app starts to listen. Tell the other person about the recording and the AI assistance.',
    'Після натискання застосунок почне слухати. Попередьте співрозмовника про запис і допомогу ШІ.',
    '点击后应用开始聆听。请告知对方正在录音并使用 AI 辅助。',
    'Po kliknięciu aplikacja zacznie słuchać. Uprzedź rozmówcę o nagrywaniu i pomocy AI.'
  ],
  'Управляйте с клавиатуры': ['Use the keyboard', 'Керуйте з клавіатури', '使用键盘操作', 'Steruj z klawiatury'],
  'Ответ на вопрос появляется сам. Если вопрос не замечен, нажмите {answer}. Окно с подсказками прячет и возвращает {toggle}, снимок экрана делает {snap}.': [
    'The answer appears by itself. If a question was missed, press {answer}. {toggle} hides and shows the hint window, {snap} takes a screenshot.',
    'Відповідь на запитання з’являється сама. Якщо запитання не помічено, натисніть {answer}. Вікно з підказками ховає й повертає {toggle}, знімок екрана робить {snap}.',
    '回答会自动出现。如果问题未被识别，请按 {answer}。{toggle} 隐藏或显示提示窗口，{snap} 截取屏幕。',
    'Odpowiedź na pytanie pojawia się sama. Jeśli pytanie zostało przeoczone, naciśnij {answer}. Okno z podpowiedziami ukrywa i przywraca {toggle}, zrzut ekranu robi {snap}.'
  ],
  'Автоответ выключен: когда прозвучит вопрос, нажмите {answer}. Окно с подсказками прячет и возвращает {toggle}, снимок экрана делает {snap}.': [
    'Auto-answer is off: when you hear a question, press {answer}. {toggle} hides and shows the hint window, {snap} takes a screenshot.',
    'Автовідповідь вимкнено: коли пролунає запитання, натисніть {answer}. Вікно з підказками ховає й повертає {toggle}, знімок екрана робить {snap}.',
    '自动回答已关闭：听到问题时请按 {answer}。{toggle} 隐藏或显示提示窗口，{snap} 截取屏幕。',
    'Automatyczna odpowiedź jest wyłączona: gdy padnie pytanie, naciśnij {answer}. Okno z podpowiedziami ukrywa i przywraca {toggle}, zrzut ekranu robi {snap}.'
  ],
  'Так выглядит сессия': ['This is a session', 'Так виглядає сесія', '会话界面', 'Tak wygląda sesja'],
  'Слева появляется речь обоих, справа вопрос и ответ. Вопрос можно и напечатать, если распознавание ошиблось.': [
    'The speech of both sides appears on the left, the question and the answer on the right. You can also type a question if recognition got it wrong.',
    'Ліворуч з’являється мова обох, праворуч запитання та відповідь. Запитання можна й надрукувати, якщо розпізнавання помилилося.',
    '左侧显示双方的讲话，右侧显示问题和回答。如果识别有误，也可以手动输入问题。',
    'Po lewej pojawiają się wypowiedzi obu stron, po prawej pytanie i odpowiedź. Pytanie można też wpisać, jeśli rozpoznawanie mowy się pomyliło.'
  ],
  'После разговора': ['After the conversation', 'Після розмови', '对话之后', 'Po rozmowie'],
  'В истории лежат прошлые сессии. Откройте любую и нажмите «Подвести итоги»: увидите свои ответы, слабые места и что подтянуть.': [
    'History keeps past sessions. Open any of them and press “Review the interview” to see your answers, weak spots and what to work on.',
    'В історії лежать минулі сесії. Відкрийте будь-яку й натисніть «Підбити підсумки»: побачите свої відповіді, слабкі місця і що підтягнути.',
    '历史记录中保存着以往的会话。打开任意一个并点击“生成总结”，即可查看您的回答、薄弱之处以及需要加强的内容。',
    'W historii są poprzednie sesje. Otwórz dowolną i naciśnij „Podsumuj rozmowę”: zobaczysz swoje odpowiedzi, słabe punkty i nad czym popracować.'
  ],
  'Здесь модели и ключи, распознавание и звук, приватность и горячие клавиши.': [
    'Models and keys, recognition and audio, privacy and shortcuts are here.',
    'Тут моделі та ключі, розпізнавання і звук, приватність і гарячі клавіші.',
    '这里可以设置模型和密钥、识别和声音、隐私以及快捷键。',
    'Tu są modele i klucze, rozpoznawanie mowy i dźwięk, prywatność i skróty klawiszowe.'
  ],
  'Гайд всегда под рукой': ['The guide is always at hand', 'Гайд завжди під рукою', '随时查看指南', 'Przewodnik zawsze pod ręką'],
  'Его можно открыть снова этой кнопкой. Для начала попробуйте тренировку: задайте вопрос вслух и посмотрите, как придёт ответ.': [
    'This button opens it again. To begin, try a practice session: ask a question aloud and watch the answer arrive.',
    'Його можна відкрити знову цією кнопкою. Для початку спробуйте тренування: поставте запитання вголос і подивіться, як прийде відповідь.',
    '点击此按钮可再次打开。建议先试试练习模式：大声提出一个问题，看看回答如何出现。',
    'Ten przycisk otworzy go ponownie. Na początek spróbuj treningu: zadaj pytanie na głos i zobacz, jak pojawi się odpowiedź.'
  ],
  // renderer/picker
  'Выделите область мышью. Esc — отмена.': [
    'Drag to select an area. Esc to cancel.',
    'Виділіть область мишею. Esc — скасувати.',
    '用鼠标框选区域。Esc — 取消。',
    'Zaznacz obszar myszą. Esc — anuluj.'
  ],
  'с кодом': ['with code', 'з кодом', '含代码', 'z kodem'],
  'Размыть область': ['Blur area', 'Розмити область', '模糊区域', 'Rozmyj obszar'],
  'Отправится только выделенная область, после нажатия кнопки.': [
    'Only the selected area is sent, after you press a button.',
    'Буде надіслано лише виділену область, після натискання кнопки.',
    '只有框选的区域会在点击按钮后发送。',
    'Wysłany zostanie tylko zaznaczony obszar, po naciśnięciu przycisku.'
  ],
  'Модель без vision: текст распознается локально (OCR) и уйдёт текстом.': [
    'Model without vision: text is read locally (OCR) and sent as text.',
    'Модель без vision: текст розпізнається локально (OCR) і піде текстом.',
    '模型不支持视觉：文字将在本地识别（OCR）并以文本形式发送。',
    'Model bez vision: tekst zostanie rozpoznany lokalnie (OCR) i wysłany jako tekst.'
  ],
  'Нет vision-модели и OCR — установите OCR в «Диагностике».': [
    'No vision model or OCR — install OCR in “Diagnostics”.',
    'Немає vision-моделі та OCR — встановіть OCR у «Діагностиці».',
    '没有视觉模型和 OCR — 请在“诊断”中安装 OCR。',
    'Brak modelu vision i OCR — zainstaluj OCR w „Diagnostyce”.'
  ],
  ' Обведите личные данные — они будут закрашены.': [
    ' Circle any personal data — it will be painted over.',
    ' Обведіть особисті дані — їх буде зафарбовано.',
    ' 框出个人信息 — 它们会被涂抹遮盖。',
    ' Zakreśl dane osobowe — zostaną zamalowane.'
  ],

  // preparation, check before a call, updates
  'Услышано: «{text}», {ms} мс': ['Heard: “{text}”, {ms} ms', 'Почуто: «{text}», {ms} мс', '听到：“{text}”，{ms} 毫秒', 'Usłyszano: „{text}”, {ms} ms'],
  'Работает, но слов в записи нет': [
    'Works, but there were no words in the recording',
    'Працює, але слів у записі немає',
    '工作正常，但录音中没有听到说话',
    'Działa, ale w nagraniu nie ma słów'
  ],
  'Модель {model} прислала пустой ответ': [
    '{model} sent an empty reply',
    'Модель {model} надіслала порожню відповідь',
    '模型 {model} 返回了空回复',
    'Model {model} przysłał pustą odpowiedź'
  ],
  '{model} отвечает, но медленно: {s} с до первого слова. Для звонка лучше модель побыстрее.': [
    '{model} replies, but slowly: {s} s to the first word. A faster model is better for a call.',
    '{model} відповідає, але повільно: {s} с до першого слова. Для дзвінка краще швидша модель.',
    '{model} 有回复，但较慢：{s} 秒后才出现第一个词。通话时最好换更快的模型。',
    '{model} odpowiada, ale wolno: {s} s do pierwszego słowa. Do rozmowy lepszy będzie szybszy model.'
  ],
  '{model} отвечает, первое слово через {s} с': [
    '{model} replies, first word after {s} s',
    '{model} відповідає, перше слово через {s} с',
    '{model} 有回复，{s} 秒后出现第一个词',
    '{model} odpowiada, pierwsze słowo po {s} s'
  ],
  '{model} не ответила за {s} с': [
    '{model} did not reply within {s} s',
    '{model} не відповіла за {s} с',
    '{model} 在 {s} 秒内没有回复',
    '{model} nie odpowiedział w ciągu {s} s'
  ],
  'Вакансия, резюме, ваши ответы на пробном собеседовании и прошлые итоги — только когда вы сами запускаете их в «Подготовке»': [
    'The job description, CV, your practice interview answers and past reviews: only when you start them yourself in “Preparation”',
    'Вакансія, резюме, ваші відповіді на пробній співбесіді та минулі підсумки — лише коли ви самі запускаєте їх у «Підготовці»',
    '职位描述、简历、模拟面试中的回答和以往总结：仅在您自己于“准备”中启动时发送',
    'Ogłoszenie, CV, Twoje odpowiedzi z próbnej rozmowy i wcześniejsze podsumowania: tylko gdy sam(a) uruchomisz je w „Przygotowaniu”'
  ],
  'Установщик не запустился: {v}': [
    'The installer did not start: {v}',
    'Інсталятор не запустився: {v}',
    '安装程序未能启动：{v}',
    'Instalator się nie uruchomił: {v}'
  ],
  'Разбор вакансии остановлен': ['The job analysis was stopped', 'Розбір вакансії зупинено', '职位分析已停止', 'Analiza ogłoszenia została zatrzymana'],
  'Профиль не найден': ['Profile not found', 'Профіль не знайдено', '未找到个人资料', 'Nie znaleziono profilu'],
  'Добавьте описание вакансии: без него сравнивать не с чем': [
    'Add the job description: without it there is nothing to compare with',
    'Додайте опис вакансії: без нього немає з чим порівнювати',
    '请添加职位描述：没有它就无从比较',
    'Dodaj ogłoszenie o pracę: bez niego nie ma z czym porównać'
  ],
  'Пробное собеседование': ['Practice interview', 'Пробна співбесіда', '模拟面试', 'Próbna rozmowa'],
  'Собеседование остановлено': ['The interview was stopped', 'Співбесіду зупинено', '面试已停止', 'Rozmowa została zatrzymana'],
  'Сравнение остановлено': ['The comparison was stopped', 'Порівняння зупинено', '比较已停止', 'Porównanie zostało zatrzymane'],
  'Нужны итоги хотя бы двух разговоров': [
    'Reviews of at least two conversations are needed',
    'Потрібні підсумки щонайменше двох розмов',
    '至少需要两次对话的总结',
    'Potrzebne są podsumowania co najmniej dwóch rozmów'
  ],
  'Нет ответа от GitHub': ['No reply from GitHub', 'Немає відповіді від GitHub', 'GitHub 没有响应', 'Brak odpowiedzi od GitHuba'],
  'GitHub ответил ошибкой {status}': [
    'GitHub replied with error {status}',
    'GitHub відповів помилкою {status}',
    'GitHub 返回错误 {status}',
    'GitHub odpowiedział błędem {status}'
  ],
  'Файл обновления не прошёл проверку и удалён': [
    'The update file failed verification and was deleted',
    'Файл оновлення не пройшов перевірку й видалений',
    '更新文件未通过校验，已删除',
    'Plik aktualizacji nie przeszedł weryfikacji i został usunięty'
  ],
  Подготовка: ['Preparation', 'Підготовка', '准备', 'Przygotowanie'],
  'Версия {v}': ['Version {v}', 'Версія {v}', '版本 {v}', 'Wersja {v}'],
  'Карточек к повторению сегодня: {n}. Это около пяти минут.': [
    'Cards to review today: {n}. It takes about five minutes.',
    'Карток для повторення сьогодні: {n}. Це близько п’яти хвилин.',
    '今天要复习的卡片：{n} 张，大约五分钟。',
    'Fiszki do powtórki na dziś: {n}. To około pięciu minut.'
  ],
  Повторить: ['Try again', 'Повторити', '重试', 'Spróbuj ponownie'],
  'Открыть карточки': ['Open the cards', 'Відкрити картки', '打开卡片', 'Otwórz fiszki'],
  'Свои типы интервью': ['Your own interview types', 'Власні типи співбесід', '自定义面试类型', 'Własne typy rozmów'],
  'Новый тип': ['New type', 'Новий тип', '新类型', 'Nowy typ'],
  'Свой тип появится в списке «Тип интервью». Термины помогают распознаванию писать их правильно, пожелания учитываются в подсказках, пробном собеседовании и разборах.':
    [
      'Your type appears in the “Interview type” list. The terms help recognition spell them right; the wishes are used in hints, practice interviews and reviews.',
      'Власний тип з’явиться у списку «Тип інтерв’ю». Терміни допомагають розпізнаванню писати їх правильно, побажання враховуються в підказках, пробній співбесіді та розборах.',
      '您的类型会出现在“面试类型”列表中。术语帮助识别正确拼写，要求会用于提示、模拟面试和总结。',
      'Twój typ pojawi się na liście „Typ rozmowy”. Terminy pomagają rozpoznawaniu zapisywać je poprawnie, a życzenia są uwzględniane w podpowiedziach, próbnej rozmowie i analizach.'
    ],
  'Название типа': ['Type name', 'Назва типу', '类型名称', 'Nazwa typu'],
  'Например: SOC-аналитик': ['For example: SOC analyst', 'Наприклад: SOC-аналітик', '例如：SOC 分析师', 'Na przykład: analityk SOC'],
  'Что учитывать в ответах': ['What to keep in mind in the answers', 'Що враховувати у відповідях', '回答时要注意什么', 'Co uwzględniać w odpowiedziach'],
  'Например: разбор инцидентов, приоритеты алертов, шаги по порядку. Отвечать от лица первой линии.': [
    'For example: incident analysis, alert priorities, steps in order. Answer as a first-line analyst.',
    'Наприклад: розбір інцидентів, пріоритети алертів, кроки по черзі. Відповідати від імені першої лінії.',
    '例如：事件分析、告警优先级、按顺序说明步骤。以一线分析师的身份回答。',
    'Na przykład: analiza incydentów, priorytety alertów, kroki po kolei. Odpowiadać jako pierwsza linia.'
  ],
  'Термины через запятую': ['Terms, separated by commas', 'Терміни через кому', '术语，用逗号分隔', 'Terminy oddzielone przecinkami'],
  'Приложение задаёт вопросы по вакансии и резюме, слушает ответы и переспрашивает, если ответ неполный. Подсказок нет, разбор будет в конце.': [
    'The app asks questions based on the job and your CV, listens to your answers and follows up when one is incomplete. There are no hints; the review comes at the end.',
    'Застосунок ставить запитання за вакансією та резюме, слухає відповіді й перепитує, якщо відповідь неповна. Підказок немає, розбір буде наприкінці.',
    '应用根据职位和简历提问，听取回答，回答不完整时会追问。过程中没有提示，最后给出总结。',
    'Aplikacja zadaje pytania na podstawie ogłoszenia i CV, słucha odpowiedzi i dopytuje, gdy odpowiedź jest niepełna. Bez podpowiedzi, analiza będzie na końcu.'
  ],
  'Сколько вопросов': ['Number of questions', 'Скільки запитань', '问题数量', 'Ile pytań'],
  'Язык собеседования': ['Interview language', 'Мова співбесіди', '面试语言', 'Język rozmowy'],
  'Читать вопросы вслух': ['Read the questions aloud', 'Читати запитання вголос', '朗读问题', 'Czytaj pytania na głos'],
  'В системе нет голоса для этого языка': [
    'The system has no voice for this language',
    'У системі немає голосу для цієї мови',
    '系统中没有该语言的语音',
    'W systemie nie ma głosu dla tego języka'
  ],
  'Микрофон выключен в настройках, ответы придётся печатать.': [
    'The microphone is off in the settings, so you will have to type the answers.',
    'Мікрофон вимкнено в налаштуваннях, відповіді доведеться друкувати.',
    '麦克风已在设置中关闭，需要手动输入回答。',
    'Mikrofon jest wyłączony w ustawieniach, odpowiedzi trzeba będzie wpisywać.'
  ],
  'История выключена, поэтому разбора в конце не будет.': [
    'History is off, so there will be no review at the end.',
    'Історію вимкнено, тому розбору наприкінці не буде.',
    '历史记录已关闭，因此结束后没有总结。',
    'Historia jest wyłączona, więc na końcu nie będzie analizy.'
  ],
  'Начать собеседование': ['Start the interview', 'Почати співбесіду', '开始面试', 'Zacznij rozmowę'],
  'Вакансия, резюме и текст ваших ответов уйдут выбранной модели. Голос останется на компьютере.': [
    'The job description, CV and the text of your answers go to the chosen model. Your voice stays on this computer.',
    'Вакансія, резюме й текст ваших відповідей підуть до вибраної моделі. Голос залишиться на комп’ютері.',
    '职位描述、简历和回答文本会发送给所选模型，语音留在本机。',
    'Ogłoszenie, CV i tekst Twoich odpowiedzi trafią do wybranego modelu. Głos zostanie na komputerze.'
  ],
  'Всё останется на этом компьютере.': [
    'Everything stays on this computer.',
    'Усе залишиться на цьому комп’ютері.',
    '所有内容都留在本机。',
    'Wszystko zostanie na tym komputerze.'
  ],
  'Вопрос {n} из {total}': ['Question {n} of {total}', 'Запитання {n} з {total}', '第 {n} 题，共 {total} 题', 'Pytanie {n} z {total}'],
  уточнение: ['follow-up', 'уточнення', '追问', 'dopytanie'],
  'Вопросы закончились': ['That was the last question', 'Запитання закінчилися', '问题已全部问完', 'To było ostatnie pytanie'],
  'Дальше модель разберёт ответы: что получилось, чего не хватило и как можно было сказать.': [
    'Next, the model reviews your answers: what went well, what was missing and how it could have been said.',
    'Далі модель розбере відповіді: що вдалося, чого бракувало і як можна було сказати.',
    '接下来模型会分析回答：哪些不错、缺了什么、可以怎么说。',
    'Teraz model przeanalizuje odpowiedzi: co się udało, czego zabrakło i jak można było to powiedzieć.'
  ],
  'Готовлю первый вопрос…': ['Preparing the first question…', 'Готую перше запитання…', '正在准备第一个问题…', 'Przygotowuję pierwsze pytanie…'],
  'Обдумываю следующий вопрос…': [
    'Thinking of the next question…',
    'Обмірковую наступне запитання…',
    '正在构思下一个问题…',
    'Zastanawiam się nad kolejnym pytaniem…'
  ],
  'Повторить вслух': ['Say it again', 'Повторити вголос', '再读一遍', 'Powtórz na głos'],
  'Ваш ответ': ['Your answer', 'Ваша відповідь', '您的回答', 'Twoja odpowiedź'],
  'Говорите, когда будете готовы. Ответ появится здесь.': [
    'Speak when you are ready. Your answer appears here.',
    'Говоріть, коли будете готові. Відповідь з’явиться тут.',
    '准备好就开始说，回答会显示在这里。',
    'Mów, kiedy zechcesz. Odpowiedź pojawi się tutaj.'
  ],
  'Или напечатайте ответ': ['Or type your answer', 'Або надрукуйте відповідь', '或输入回答', 'Albo wpisz odpowiedź'],
  'Ответ готов': ['Done answering', 'Відповідь готова', '回答完毕', 'Odpowiedź gotowa'],
  'Пропустить вопрос': ['Skip the question', 'Пропустити запитання', '跳过此题', 'Pomiń pytanie'],
  'Свои типы': ['Your own types', 'Власні типи', '自定义类型', 'Własne typy'],
  'Выключен в настройках': ['Off in the settings', 'Вимкнено в налаштуваннях', '已在设置中关闭', 'Wyłączone w ustawieniach'],
  'Звук компьютера слышен': ['The computer’s sound is heard', 'Звук комп’ютера чути', '能听到电脑的声音', 'Dźwięk komputera jest słyszalny'],
  'Захват работает, но тестовый сигнал не пришёл. Проверьте громкость и устройство вывода.': [
    'Capture works, but the test tone did not come through. Check the volume and the output device.',
    'Захоплення працює, але тестовий сигнал не надійшов. Перевірте гучність і пристрій виведення.',
    '采集正常，但没有收到测试音。请检查音量和输出设备。',
    'Przechwytywanie działa, ale sygnał testowy nie dotarł. Sprawdź głośność i urządzenie wyjściowe.'
  ],
  'Микрофон молчит. Проверьте, не выключен ли он кнопкой или в Windows.': [
    'The microphone is silent. Check whether it is muted by a button or in Windows.',
    'Мікрофон мовчить. Перевірте, чи не вимкнено його кнопкою або у Windows.',
    '麦克风没有声音。请检查是否被按键或 Windows 静音。',
    'Mikrofon milczy. Sprawdź, czy nie jest wyciszony przyciskiem lub w systemie Windows.'
  ],
  'Микрофон работает, но речи почти не слышно. Скажите что-нибудь погромче.': [
    'The microphone works, but speech is barely heard. Say something louder.',
    'Мікрофон працює, але мовлення майже не чути. Скажіть щось гучніше.',
    '麦克风正常，但几乎听不到说话。请大声一点。',
    'Mikrofon działa, ale mowy prawie nie słychać. Powiedz coś głośniej.'
  ],
  'Вас слышно': ['You are heard', 'Вас чути', '能听到您的声音', 'Słychać Cię'],
  'Проверить перед звонком': ['Check before the call', 'Перевірити перед дзвінком', '通话前检查', 'Sprawdź przed rozmową'],
  'Скажите пару слов, я слушаю…': ['Say a few words, I’m listening…', 'Скажіть кілька слів, я слухаю…', '请说几句话，我在听…', 'Powiedz kilka słów, słucham…'],
  'Всё готово к звонку.': ['Everything is ready for the call.', 'Усе готово до дзвінка.', '通话准备就绪。', 'Wszystko gotowe do rozmowy.'],
  'Есть что исправить до звонка.': [
    'Something needs fixing before the call.',
    'Є що виправити до дзвінка.',
    '通话前有问题需要解决。',
    'Jest coś do naprawienia przed rozmową.'
  ],
  'Работает, но есть замечания.': ['It works, with remarks.', 'Працює, але є зауваження.', '可以使用，但有需要注意的地方。', 'Działa, ale są uwagi.'],
  'Около 10 секунд: тихий сигнал, пара ваших слов и один короткий запрос к модели.': [
    'About 10 seconds: a quiet tone, a few words from you and one short request to the model.',
    'Близько 10 секунд: тихий сигнал, кілька ваших слів і один короткий запит до моделі.',
    '约 10 秒：一声轻响、您说几句话，以及一次简短的模型请求。',
    'Około 10 sekund: cichy sygnał, kilka Twoich słów i jedno krótkie zapytanie do modelu.'
  ],
  Настроить: ['Set up', 'Налаштувати', '去设置', 'Ustaw'],
  Обновления: ['Updates', 'Оновлення', '更新', 'Aktualizacje'],
  'Проверить сейчас': ['Check now', 'Перевірити зараз', '立即检查', 'Sprawdź teraz'],
  'Вышла версия {v}, у вас {cur}.': [
    'Version {v} is out, you have {cur}.',
    'Вийшла версія {v}, у вас {cur}.',
    '新版本 {v} 已发布，当前版本为 {cur}。',
    'Jest nowa wersja {v}, masz {cur}.'
  ],
  'Что нового': ['What’s new', 'Що нового', '更新内容', 'Co nowego'],
  Скачать: ['Download', 'Завантажити', '下载', 'Pobierz'],
  'Загружаю версию {v}: {a} из {b} МБ': [
    'Downloading version {v}: {a} of {b} MB',
    'Завантажую версію {v}: {a} з {b} МБ',
    '正在下载版本 {v}：{a} / {b} MB',
    'Pobieram wersję {v}: {a} z {b} MB'
  ],
  'Версия {v} скачана и проверена. Приложение закроется, и откроется установщик. Настройки и история останутся.': [
    'Version {v} is downloaded and verified. The app will close and the installer will open. Your settings and history stay.',
    'Версію {v} завантажено й перевірено. Застосунок закриється, і відкриється інсталятор. Налаштування та історія залишаться.',
    '版本 {v} 已下载并通过校验。应用将关闭并打开安装程序，设置和历史会保留。',
    'Wersja {v} jest pobrana i zweryfikowana. Aplikacja się zamknie i otworzy się instalator. Ustawienia i historia zostaną.'
  ],
  'У вас последняя версия, {v}.': [
    'You have the latest version, {v}.',
    'У вас остання версія, {v}.',
    '您使用的是最新版本 {v}。',
    'Masz najnowszą wersję, {v}.'
  ],
  'Раз в день узнавать о новой версии': [
    'Look for a new version once a day',
    'Раз на день дізнаватися про нову версію',
    '每天检查一次新版本',
    'Raz dziennie sprawdzaj, czy jest nowa wersja'
  ],
  'Сейчас включён офлайн-режим, поэтому проверок нет.': [
    'Offline mode is on, so there are no checks.',
    'Зараз увімкнено офлайн-режим, тому перевірок немає.',
    '离线模式已开启，因此不会检查。',
    'Tryb offline jest włączony, więc nie ma sprawdzania.'
  ],
  'Приложение спрашивает у GitHub номер последнего выпуска. О вас и ваших разговорах ничего не отправляется, скачивание только по кнопке.': [
    'The app asks GitHub for the latest release number. Nothing about you or your conversations is sent, and it downloads only when you press the button.',
    'Застосунок запитує в GitHub номер останнього випуску. Про вас і ваші розмови нічого не надсилається, завантаження лише за кнопкою.',
    '应用向 GitHub 查询最新版本号。不会发送任何关于您或对话的信息，只有按下按钮才会下载。',
    'Aplikacja pyta GitHub o numer ostatniego wydania. Nic o Tobie ani Twoich rozmowach nie jest wysyłane, a pobieranie następuje tylko po naciśnięciu przycisku.'
  ],
  'Потренируйтесь заранее': ['Practise beforehand', 'Потренуйтеся заздалегідь', '提前练习', 'Poćwicz wcześniej'],
  'В «Подготовке» приложение сравнит вакансию с резюме, проведёт пробное собеседование, даст карточки по слабым местам и покажет, что меняется от разговора к разговору.':
    [
      'In “Preparation” the app compares the job with your CV, holds a practice interview, gives you cards on your weak spots and shows what changes from one conversation to the next.',
      'У «Підготовці» застосунок порівняє вакансію з резюме, проведе пробну співбесіду, дасть картки за слабкими місцями й покаже, що змінюється від розмови до розмови.',
      '在“准备”中，应用会对比职位与简历、进行模拟面试、针对薄弱点提供卡片，并显示每次对话之间的变化。',
      'W „Przygotowaniu” aplikacja porówna ogłoszenie z CV, przeprowadzi próbną rozmowę, da fiszki ze słabych punktów i pokaże, co się zmienia z rozmowy na rozmowę.'
    ],
  'Разбор вакансии': ['Job analysis', 'Розбір вакансії', '职位分析', 'Analiza ogłoszenia'],
  Карточки: ['Cards', 'Картки', '卡片', 'Fiszki'],
  Прогресс: ['Progress', 'Прогрес', '进步', 'Postępy'],
  'Идёт сессия. Подготовка откроется, когда она закончится.': [
    'A session is running. Preparation opens when it ends.',
    'Триває сесія. Підготовка відкриється, коли вона закінчиться.',
    '会话正在进行，结束后即可使用准备功能。',
    'Trwa sesja. Przygotowanie otworzy się, gdy się skończy.'
  ],
  'Вакансия и вы': ['The job and you', 'Вакансія і ви', '职位与您', 'Ogłoszenie i Ty'],
  'Разобрать заново': ['Analyse again', 'Розібрати заново', '重新分析', 'Przeanalizuj ponownie'],
  'Сравниваю вакансию с резюме…': ['Comparing the job with your CV…', 'Порівнюю вакансію з резюме…', '正在对比职位与简历…', 'Porównuję ogłoszenie z CV…'],
  'Модель сравнит описание вакансии с резюме: что скорее всего спросят, каких требований в резюме нет и что спросить у работодателя.': [
    'The model compares the job description with your CV: what they will most likely ask, which requirements the CV lacks and what to ask the employer.',
    'Модель порівняє опис вакансії з резюме: що найімовірніше запитають, яких вимог у резюме немає і що запитати в роботодавця.',
    '模型会对比职位描述与简历：最可能问什么、简历缺少哪些要求，以及可以问雇主什么。',
    'Model porówna ogłoszenie z CV: o co najpewniej zapytają, których wymagań brakuje w CV i o co zapytać pracodawcę.'
  ],
  'Добавьте описание вакансии в документы выше: файлом или вставкой текста.': [
    'Add the job description to the documents above, as a file or as pasted text.',
    'Додайте опис вакансії до документів вище: файлом або вставленим текстом.',
    '请在上方文档中添加职位描述：上传文件或粘贴文本。',
    'Dodaj ogłoszenie do dokumentów powyżej: jako plik lub wklejony tekst.'
  ],
  'Без резюме будут только вопросы. Добавьте его, чтобы увидеть пробелы и сильные стороны.': [
    'Without a CV there will only be questions. Add it to see gaps and strengths.',
    'Без резюме будуть лише запитання. Додайте його, щоб побачити прогалини й сильні сторони.',
    '没有简历就只会有问题。添加简历即可看到差距和优势。',
    'Bez CV będą tylko pytania. Dodaj je, aby zobaczyć braki i mocne strony.'
  ],
  'Разобрать вакансию': ['Analyse the job', 'Розібрати вакансію', '分析职位', 'Przeanalizuj ogłoszenie'],
  'Вакансия, резюме и заметки уйдут в облако:': [
    'The job description, CV and notes go to the cloud:',
    'Вакансія, резюме й нотатки підуть у хмару:',
    '职位描述、简历和备注会发送到云端：',
    'Ogłoszenie, CV i notatki trafią do chmury:'
  ],
  'Документы с тех пор изменились. Разберите вакансию заново.': [
    'The documents have changed since then. Analyse the job again.',
    'Документи відтоді змінилися. Розберіть вакансію заново.',
    '文档已有变化，请重新分析职位。',
    'Dokumenty od tego czasu się zmieniły. Przeanalizuj ogłoszenie ponownie.'
  ],
  'Чего нет в резюме': ['What the CV lacks', 'Чого немає в резюме', '简历中缺少什么', 'Czego brakuje w CV'],
  'На что опереться': ['What to build on', 'На що спертися', '可以依靠的优势', 'Na czym się oprzeć'],
  'Что скорее всего спросят': ['What they will most likely ask', 'Що найімовірніше запитають', '最可能问的问题', 'O co najpewniej zapytają'],
  'Что спросить у работодателя': ['What to ask the employer', 'Що запитати в роботодавця', '可以问雇主什么', 'O co zapytać pracodawcę'],
  'Разбор сделала модель {model}, она может ошибаться. Важное перепроверьте.': [
    'This analysis was made by {model}, which can be wrong. Double-check what matters.',
    'Розбір зробила модель {model}, вона може помилятися. Важливе перевірте.',
    '此分析由模型 {model} 生成，可能有误。重要内容请核实。',
    'Analizę przygotował model {model}, który może się mylić. Ważne rzeczy sprawdź.'
  ],
  'Карточки по слабым местам': ['Cards on your weak spots', 'Картки за слабкими місцями', '薄弱点卡片', 'Fiszki ze słabych punktów'],
  'Всего {total}, твёрдо знаете {known}': [
    '{total} in total, {known} known well',
    'Усього {total}, твердо знаєте {known}',
    '共 {total} 张，已牢记 {known} 张',
    'Razem {total}, dobrze znasz {known}'
  ],
  'Карточки появляются сами: из вопросов, на которые вы ответили неполно, слабо или никак. Подведите итоги разговора, и они будут здесь.': [
    'Cards appear by themselves, from questions you answered incompletely, weakly or not at all. Review a conversation and they will be here.',
    'Картки з’являються самі: із запитань, на які ви відповіли неповно, слабко або ніяк. Підбийте підсумки розмови, і вони будуть тут.',
    '卡片会自动生成，来自回答不完整、较弱或未回答的问题。总结一次对话后就会出现在这里。',
    'Fiszki powstają same: z pytań, na które odpowiedź była niepełna, słaba lub żadna. Podsumuj rozmowę, a pojawią się tutaj.'
  ],
  'Открыть историю': ['Open history', 'Відкрити історію', '打开历史', 'Otwórz historię'],
  'На сегодня всё.': ['That’s all for today.', 'На сьогодні все.', '今天的复习完成了。', 'Na dziś to wszystko.'],
  'Сегодня повторять нечего.': ['Nothing to review today.', 'Сьогодні повторювати нічого.', '今天没有要复习的内容。', 'Dziś nie ma nic do powtórki.'],
  'Следующая карточка: {date}.': ['Next card: {date}.', 'Наступна картка: {date}.', '下一张卡片：{date}。', 'Następna fiszka: {date}.'],
  'Осталось сегодня: {n}': ['Left today: {n}', 'Залишилося сьогодні: {n}', '今天剩余：{n}', 'Zostało na dziś: {n}'],
  'В прошлый раз не хватило': ['Missing last time', 'Минулого разу бракувало', '上次缺少', 'Ostatnio zabrakło'],
  'Не вспомнил(а)': ['Forgot', 'Не пригадав(ла)', '没想起来', 'Nie pamiętam'],
  'С трудом': ['Hard', 'Насилу', '有点难', 'Z trudem'],
  Знаю: ['I know it', 'Знаю', '记住了', 'Wiem'],
  'Больше не показывать': ['Don’t show again', 'Більше не показувати', '不再显示', 'Nie pokazuj więcej'],
  'Ответьте вслух, потом сравните.': [
    'Answer aloud, then compare.',
    'Дайте відповідь уголос, потім порівняйте.',
    '先大声回答，再对照。',
    'Odpowiedz na głos, potem porównaj.'
  ],
  'Показать ответ': ['Show the answer', 'Показати відповідь', '显示答案', 'Pokaż odpowiedź'],
  'Откуда вопрос': ['Where it comes from', 'Звідки запитання', '问题来源', 'Skąd to pytanie'],
  'От разговора к разговору': ['From one conversation to the next', 'Від розмови до розмови', '每次对话的变化', 'Z rozmowy na rozmowę'],
  'Все профили': ['All profiles', 'Усі профілі', '所有个人资料', 'Wszystkie profile'],
  'Здесь появятся разговоры с итогами: сколько ответов были хорошими и что меняется со временем.': [
    'Conversations with a review appear here: how many answers were good and what changes over time.',
    'Тут з’являться розмови з підсумками: скільки відповідей були добрими і що змінюється з часом.',
    '有总结的对话会显示在这里：有多少回答不错，以及随时间的变化。',
    'Tu pojawią się rozmowy z podsumowaniem: ile odpowiedzi było dobrych i co się zmienia z czasem.'
  ],
  'Сравниваю разговоры…': ['Comparing the conversations…', 'Порівнюю розмови…', '正在比较对话…', 'Porównuję rozmowy…'],
  'Для сравнения нужны итоги хотя бы двух разговоров.': [
    'A comparison needs reviews of at least two conversations.',
    'Для порівняння потрібні підсумки щонайменше двох розмов.',
    '至少需要两次对话的总结才能比较。',
    'Do porównania potrzebne są podsumowania co najmniej dwóch rozmów.'
  ],
  'Слабо или без ответа': ['Weak or no answer', 'Слабко або без відповіді', '较弱或未回答', 'Słabo lub bez odpowiedzi'],
  '{good} из {all} хорошо': ['{good} of {all} good', '{good} з {all} добре', '{all} 题中 {good} 题不错', '{good} z {all} dobrze'],
  'После прошлого сравнения появились новые итоги.': [
    'There are new reviews since the last comparison.',
    'Після минулого порівняння з’явилися нові підсумки.',
    '上次比较后又有了新的总结。',
    'Od ostatniego porównania pojawiły się nowe podsumowania.'
  ],
  'Сравнить разговоры': ['Compare the conversations', 'Порівняти розмови', '比较对话', 'Porównaj rozmowy'],
  'Итоги прошлых разговоров уйдут в облако:': [
    'Reviews of past conversations go to the cloud:',
    'Підсумки минулих розмов підуть у хмару:',
    '以往对话的总结会发送到云端：',
    'Podsumowania wcześniejszych rozmów trafią do chmury:'
  ],
  Повторяется: ['Keeps coming back', 'Повторюється', '反复出现', 'Powtarza się'],
  'Стало лучше': ['Got better', 'Стало краще', '有所进步', 'Poprawiło się'],
  'Повторить перед следующим разговором': [
    'Review before the next conversation',
    'Повторити перед наступною розмовою',
    '下次对话前复习',
    'Powtórz przed następną rozmową'
  ],
  'Сравнение сделала модель {model}, она может ошибаться.': [
    'This comparison was made by {model}, which can be wrong.',
    'Порівняння зробила модель {model}, вона може помилятися.',
    '此比较由模型 {model} 生成，可能有误。',
    'Porównanie przygotował model {model}, który może się mylić.'
  ],
  'не нужен в пробном собеседовании': [
    'not needed in a practice interview',
    'не потрібен у пробній співбесіді',
    '模拟面试中不需要',
    'niepotrzebny w próbnej rozmowie'
  ]
}
