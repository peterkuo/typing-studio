/**
 * ============================================================
 * 全球多國語言擴充包 — 第三波：🇹🇷 土耳其語 (TR-Q) + 🇷🇺 俄語 (ЙЦУКЕН)
 * 達成 14 種語言 × 14 種鍵盤 = 196 種跨語言組合！100% 原創基礎詞彙，零版權風險
 * ============================================================
 */

// ==================== 13. 🇹🇷 土耳其語 (TR-Q) ====================
GLOBAL_PACKS.push({
  layoutId: 'tr_q',
  uiLang: 'tr',
  langPrefix: 'tr',
  flag: '🇹🇷',
  nativeName: 'Türkçe',
  shortUi: 'TR',
  kbNative: 'Türkçe (Q)',
  kbShort: '🇹🇷 TR-Q',
  ttsLang: 'tr-TR',
  mode: 'direct',
  keyOverrides: { Semicolon: 'Ş', Comma: 'Ö', Period: 'Ç' },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L Ş)', titleEn: 'Lesson 1: Home Row (A S D F J K L Ş)', titleLocal: 'Ders 1: Temel Sıra (A S D F J K L Ş)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Ders 2: Orta ve Üst Sıra (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Ders 3: Üst Sıra Dış (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Ders 4: Alt Sıra Sol (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M Ö Ç .)', titleEn: 'Lesson 5: Bottom Right (M Ö Ç .)', titleLocal: 'Ders 5: Alt Sıra Sağ (M Ö Ç .)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：土耳其語字母綜合複習', titleEn: 'Lesson 6: All Turkish Letters Review', titleLocal: 'Ders 6: Tüm Harfler Tekrarı', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Ders 7: Sayılar Sol (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Ders 8: Sayılar Sağ (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Ders 9: Tüm 41 Tuş', newKeys: [] }
  ],
  decks: [
    {
      id: 'tr_basic',
      label: '🇹🇷 Temel Kelimeler (Başlangıç)',
      words: [
        ['merhaba', 980, 'hello'], ['ev', 965, 'house'], ['su', 960, 'water'], ['ay', 945, 'moon / month'],
        ['deniz', 945, 'sea'], ['orman', 925, 'forest'], ['çiçek', 940, 'flower'], ['ekmek', 935, 'bread'],
        ['çay', 955, 'tea'], ['kahve', 945, 'coffee'], ['elma', 935, 'apple'], ['tuz', 910, 'salt'],
        ['zaman', 960, 'time'], ['sabah', 950, 'morning'], ['akşam', 945, 'evening'], ['gece', 940, 'night'],
        ['hafta', 940, 'week'], ['arkadaş', 965, 'friend'], ['aile', 955, 'family'], ['anne', 955, 'mother'],
        ['baba', 950, 'father'], ['çocuk', 955, 'child'], ['insan', 950, 'person'], ['kedi', 945, 'cat'],
        ['köpek', 940, 'dog'], ['kuş', 930, 'bird'], ['balık', 925, 'fish'], ['mavi', 930, 'blue'],
        ['beyaz', 925, 'white'], ['siyah', 925, 'black'], ['yeşil', 930, 'green'], ['sarı', 920, 'yellow'],
        ['bir', 960, 'one'], ['iki', 950, 'two'], ['dört', 935, 'four'], ['beş', 940, 'five'],
        ['on', 935, 'ten'], ['kitap', 955, 'book'], ['masa', 935, 'table'], ['sandalye', 925, 'chair'],
        ['kapı', 930, 'door'], ['pencere', 925, 'window'], ['kalem', 935, 'pen / pencil'], ['çanta', 930, 'bag'],
        ['iyi', 960, 'good'], ['yeni', 950, 'new'], ['eski', 930, 'old'], ['mutlu', 945, 'happy'],
        ['göz', 935, 'eye'], ['söz', 935, 'word'], ['göl', 920, 'lake'], ['köy', 925, 'village']
      ]
    },
    {
      id: 'tr_daily',
      label: '🏫 Okul ve Günlük Yaşam',
      words: [
        ['okul', 965, 'school'], ['sınıf', 945, 'class'], ['ödev', 940, 'homework'], ['sınav', 935, 'exam'],
        ['defter', 935, 'notebook'], ['ders', 955, 'lesson'], ['bilim', 930, 'science'], ['tarih', 935, 'history'],
        ['sanat', 930, 'art'], ['spor', 935, 'sport'], ['dil', 945, 'language'], ['kelime', 945, 'word'],
        ['harf', 935, 'letter'], ['klavye', 955, 'keyboard'], ['ekran', 945, 'screen'], ['bilgisayar', 945, 'computer'],
        ['internet', 945, 'internet'], ['mesaj', 935, 'message'], ['şehir', 950, 'city'], ['sokak', 940, 'street'],
        ['park', 935, 'park'], ['pazar', 930, 'market'], ['tren', 930, 'train'], ['araba', 940, 'car'],
        ['bisiklet', 925, 'bicycle'], ['uçak', 930, 'airplane'], ['yol', 945, 'road'], ['yemek', 955, 'food / eat'],
        ['iş', 955, 'work'], ['ekip', 935, 'team'], ['proje', 930, 'project'], ['gelecek', 940, 'future'],
        ['umut', 930, 'hope'], ['hedef', 935, 'goal'], ['başarı', 940, 'success'], ['soru', 945, 'question'],
        ['cevap', 940, 'answer'], ['okumak', 950, 'read'], ['yazmak', 950, 'write'], ['konuşmak', 945, 'speak']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Ücretsiz, Reklamsız ve %100 Çevrimdışı On Parmak Klavye',
    appTitle: 'Typing Studio',
    navLessons: 'Dersler', navWords: 'Kelimeler', navReports: 'Raporlar', navOptions: 'Ayarlar',
    hoverHint: 'Ayarlar için fareyi yukarı getirin',
    speedLabel: 'Hız', speedUnit: 'Vuruş/dk', accuracyLabel: 'Doğruluk', progressLabel: 'İlerleme',
    unlockedPrefix: 'Açık', fullscreenEnter: '⛶ Tam Ekran', fullscreenExit: '✕ Çıkış',
    pinIdle: '📌 Sabitle', pinActive: '📌 Sabitlendi', lessonLabel: 'Ders:', deckLabel: 'Kelime Seti:',
    customImportBtn: '＋ Liste Ekle', toggleHands: 'El Rehberi', toggleZhEn: 'EN Anlam',
    toggleSound: 'Ses', soundVoice: 'Sesli Okuma', soundPiano: 'Piyano', soundClick: 'Tuş Sesi',
    toggleProjector: 'Büyük Yazı', toggleGamification: 'Motivasyon', newLineBtn: 'Yeni Satır',
    footerHintEn: '💡 Ekrana bakın, parmaklarınızı temel sıraya yerleştirin (A S D F / J K L Ş)',
    nextKeyPrefix: 'Sıradaki tuş: ', useFingerPrefix: '→ "', useFingerSuffix: '" kullanın',
    lessonHudPrefix: 'Ders ', lessonHudSuffix: '', groupPrefix: 'Set ', groupSuffix: '',
    weakHud: 'Zor Tuşlar', reportsHud: 'Raporlar', optionsHud: 'Ayarlar',
    repTotalKeys: 'Toplam Tuş', repAvgSpeed: 'Ort. Hız', repAvgAcc: 'Ort. Doğruluk',
    repHeatTitle: '🗺️ 41 Tuş Ustalık Isı Haritası', repHeatDesc: 'Hangi tuşlarda iyi (yeşil) ve hangilerinde pratik gerektiğini (kırmızı) bir bakışta görün.',
    repHeatMastered: 'Ustalaşılan {n} / 41', repHeatLegNone: 'Yeni', repHeatLegGood: 'Usta (≥95%)',
    repHeatLegMid: 'Gelişiyor', repHeatLegWeak: 'Pratik Gerekli',
    repWeakBtn: '🎯 Zor Tuşları Çalış', optTitle: 'Ayarlar', optKbLabel: 'Pratik Klavyesi',
    optUiLangLabel: 'Arayüz Dili', optThemeTitle: 'Göz Dostu Renk Temaları',
    obTitle: '👋 On Parmak Yazmaya İlk Adım (15 sn)', obSubtitle: 'Bugünden itibaren klavyeye değil ekrana bakın:',
    obStepText: 'İşaret parmaklarınızla F ve J tuşlarındaki küçük kabartmaları hissedin ve her birine bir kez basın!',
    obLeftHint: 'Sol İşaret Parmağı', obRightHint: 'Sağ İşaret Parmağı', obWaiting: 'Klavyede F ve J tuşlarına basın',
    obDone: '🎉 Harika! Diğer parmakları yanına koyun (A S D F / J K L Ş) ve başlayalım!', obSkip: 'Atla',
    defaultUserName: 'Misafir',
    fingers: { lp: 'Sol Serçe', lr: 'Sol Yüzük', lm: 'Sol Orta', li: 'Sol İşaret', ri: 'Sağ İşaret', rm: 'Sağ Orta', rr: 'Sağ Yüzük', rp: 'Sağ Serçe', thumb: 'Başparmak', lthumb: 'Sol Başparmak', rthumb: 'Sağ Başparmak' }
  }
});

// ==================== 14. 🇷🇺 俄語 (ЙЦУКЕН 西里爾鍵盤) ====================
const RU_KEY_MAP = {
  KeyQ: 'Й', KeyW: 'Ц', KeyE: 'У', KeyR: 'К', KeyT: 'Е', KeyY: 'Н', KeyU: 'Г', KeyI: 'Ш', KeyO: 'Щ', KeyP: 'З',
  KeyA: 'Ф', KeyS: 'Ы', KeyD: 'В', KeyF: 'А', KeyG: 'П', KeyH: 'Р', KeyJ: 'О', KeyK: 'Л', KeyL: 'Д', Semicolon: 'Ж',
  KeyZ: 'Я', KeyX: 'Ч', KeyC: 'С', KeyV: 'М', KeyB: 'И', KeyN: 'Т', KeyM: 'Ь', Comma: 'Б', Period: 'Ю'
};

GLOBAL_PACKS.push({
  layoutId: 'ru_jcuken',
  uiLang: 'ru',
  langPrefix: 'ru',
  flag: '🇷🇺',
  nativeName: 'Русский',
  shortUi: 'RU',
  kbNative: 'Русский (ЙЦУКЕН)',
  kbShort: '🇷🇺 ЙЦУКЕН',
  ttsLang: 'ru-RU',
  mode: 'direct',
  nonLatinKeycaps: true,
  keyOverrides: RU_KEY_MAP,
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (ФЫВА ОЛДЖ)', titleEn: 'Lesson 1: Home Row (ФЫВА ОЛДЖ)', titleLocal: 'Урок 1: Основной ряд (ФЫВА ОЛДЖ)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (ПР КЕ НГ)', titleEn: 'Lesson 2: Center & Top Index (ПР КЕ НГ)', titleLocal: 'Урок 2: Центр и верх (ПР КЕ НГ)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (ЙЦУ ШЩЗ)', titleEn: 'Lesson 3: Top Row Outer (ЙЦУ ШЩЗ)', titleLocal: 'Урок 3: Верхний ряд (ЙЦУ ШЩЗ)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (ЯЧСМИТ)', titleEn: 'Lesson 4: Bottom Left (ЯЧСМИТ)', titleLocal: 'Урок 4: Нижний ряд слева (ЯЧСМИТ)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (Ь Б Ю)', titleEn: 'Lesson 5: Bottom Right (Ь Б Ю)', titleLocal: 'Урок 5: Нижний ряд справа (Ь Б Ю)', newKeys: ['KeyM', 'Comma', 'Period'] },
    { id: 6, title: '第 6 課：俄語字母綜合複習', titleEn: 'Lesson 6: All Russian Letters Review', titleLocal: 'Урок 6: Повторение всех букв', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Урок 7: Цифры слева (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Урок 8: Цифры справа (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰', titleEn: 'Lesson 9: All Keys Challenge', titleLocal: 'Урок 9: Полный вызов', newKeys: [] }
  ],
  decks: [
    {
      id: 'ru_basic',
      label: '🇷🇺 Базовые слова (Начальный)',
      words: [
        ['привет', 980, 'hello'], ['спасибо', 975, 'thank you'], ['дом', 965, 'house'], ['вода', 960, 'water'],
        ['солнце', 950, 'sun'], ['луна', 940, 'moon'], ['море', 945, 'sea'], ['звезда', 930, 'star'],
        ['лес', 935, 'forest'], ['гора', 930, 'mountain'], ['река', 930, 'river'], ['небо', 940, 'sky'],
        ['земля', 935, 'earth'], ['дождь', 930, 'rain'], ['снег', 930, 'snow'], ['ветер', 925, 'wind'],
        ['день', 965, 'day'], ['ночь', 945, 'night'], ['утро', 955, 'morning'], ['вечер', 945, 'evening'],
        ['время', 965, 'time'], ['год', 960, 'year'], ['неделя', 945, 'week'], ['месяц', 935, 'month'],
        ['друг', 960, 'friend'], ['семья', 955, 'family'], ['мама', 955, 'mom'], ['папа', 950, 'dad'],
        ['кот', 945, 'cat'], ['собака', 940, 'dog'], ['рыба', 925, 'fish'], ['птица', 920, 'bird'],
        ['книга', 955, 'book'], ['стол', 940, 'table'], ['стул', 930, 'chair'], ['окно', 935, 'window'],
        ['дверь', 930, 'door'], ['ручка', 925, 'pen'], ['бумага', 925, 'paper'], ['мир', 955, 'world / peace'],
        ['свет', 935, 'light'], ['слово', 955, 'word'], ['жизнь', 955, 'life'], ['рука', 945, 'hand'],
        ['глаз', 930, 'eye'], ['сердце', 940, 'heart'], ['яблоко', 930, 'apple'], ['молоко', 935, 'milk'],
        ['чай', 945, 'tea'], ['суп', 925, 'soup'], ['соль', 915, 'salt'], ['новый', 945, 'new'],
        ['добрый', 945, 'kind'], ['тепло', 925, 'warm'], ['быстро', 935, 'fast'], ['радость', 935, 'joy']
      ]
    },
    {
      id: 'ru_daily',
      label: '🏫 Школа и повседневность',
      words: [
        ['школа', 965, 'school'], ['учитель', 950, 'teacher'], ['ученик', 945, 'student'], ['класс', 950, 'class'],
        ['урок', 955, 'lesson'], ['задача', 940, 'task'], ['тетрадь', 935, 'notebook'], ['библиотека', 925, 'library'],
        ['наука', 935, 'science'], ['история', 935, 'history'], ['музыка', 940, 'music'], ['спорт', 935, 'sport'],
        ['язык', 950, 'language'], ['буква', 940, 'letter'], ['клавиатура', 955, 'keyboard'], ['компьютер', 945, 'computer'],
        ['интернет', 945, 'internet'], ['письмо', 935, 'letter'], ['город', 955, 'city'], ['улица', 945, 'street'],
        ['парк', 935, 'park'], ['дорога', 940, 'road'], ['поезд', 935, 'train'], ['машина', 940, 'car'],
        ['автобус', 930, 'bus'], ['работа', 955, 'work'], ['команда', 935, 'team'], ['здоровье', 940, 'health'],
        ['будущее', 940, 'future'], ['надежда', 930, 'hope'], ['цель', 935, 'goal'], ['улыбка', 935, 'smile'],
        ['вопрос', 945, 'question'], ['ответ', 940, 'answer'], ['читать', 955, 'read'], ['писать', 955, 'write'],
        ['говорить', 955, 'speak'], ['слушать', 940, 'listen'], ['смотреть', 945, 'watch'], ['учиться', 955, 'study']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Бесплатный тренажёр слепой печати (100% офлайн)',
    appTitle: 'Typing Studio',
    navLessons: 'Уроки', navWords: 'Слова', navReports: 'Отчёты', navOptions: 'Настройки',
    hoverHint: 'Наведите наверх для настроек',
    speedLabel: 'Скорость', speedUnit: 'зн/мин', accuracyLabel: 'Точность', progressLabel: 'Прогресс',
    unlockedPrefix: 'Открыто', fullscreenEnter: '⛶ На весь экран', fullscreenExit: '✕ Выйти',
    pinIdle: '📌 Закрепить', pinActive: '📌 Закреплено', lessonLabel: 'Урок:', deckLabel: 'Словарь:',
    customImportBtn: '＋ Свой список', toggleHands: 'Подсказка рук', toggleZhEn: 'Перевод EN',
    toggleSound: 'Звук', soundVoice: 'Озвучка (TTS)', soundPiano: 'Пианино', soundClick: 'Щелчок',
    toggleProjector: 'Крупный шрифт', toggleGamification: 'Мотивация', newLineBtn: 'Новая строка',
    footerHintEn: '💡 Смотрите на экран и держите пальцы на основном ряду (ФЫВА / ОЛДЖ)',
    nextKeyPrefix: 'Следующая клавиша: ', useFingerPrefix: '→ Нажмите «', useFingerSuffix: '»',
    lessonHudPrefix: 'Урок ', lessonHudSuffix: '', groupPrefix: 'Набор ', groupSuffix: '',
    weakHud: 'Сложные клавиши', reportsHud: 'Отчёты', optionsHud: 'Настройки',
    repTotalKeys: 'Всего нажатий', repAvgSpeed: 'Средняя скорость', repAvgAcc: 'Средняя точность',
    repHeatTitle: '🗺️ Тепловая карта (41 клавиша)', repHeatDesc: 'Наглядно показывает освоенные (зелёный) и сложные (красный) клавиши.',
    repHeatMastered: 'Освоено {n} / 41', repHeatLegNone: 'Новые', repHeatLegGood: 'Отлично (≥95%)',
    repHeatLegMid: 'В процессе', repHeatLegWeak: 'Тренировать',
    repWeakBtn: '🎯 Тренировать сложные клавиши', optTitle: 'Настройки', optKbLabel: 'Клавиатура для практики',
    optUiLangLabel: 'Язык интерфейса', optThemeTitle: 'Темы для защиты зрения',
    obTitle: '👋 Первый шаг в слепой печати (15 сек.)', obSubtitle: 'С первого дня смотрите на экран, а не на клавиатуру:',
    obStepText: 'Найдите указательными пальцами маленькие выступы на клавишах А (F) и О (J) и нажмите каждую по разу!',
    obLeftHint: 'Левый указательный', obRightHint: 'Правый указательный', obWaiting: 'Нажмите А (F) и О (J)',
    obDone: '🎉 Отлично! Положите остальные пальцы рядом (ФЫВА / ОЛДЖ) и начнём!', obSkip: 'Пропустить',
    defaultUserName: 'Гость',
    fingers: { lp: 'Левый мизинец', lr: 'Левый безымянный', lm: 'Левый средний', li: 'Левый указательный', ri: 'Правый указательный', rm: 'Правый средний', rr: 'Правый безымянный', rp: 'Правый мизинец', thumb: 'Большие пальцы', lthumb: 'Левый большой', rthumb: 'Правый большой' }
  }
});
