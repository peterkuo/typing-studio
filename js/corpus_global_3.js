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
  keyOverrides: { Semicolon: 'Ş', Comma: 'Ö', Period: 'Ç', BracketLeft: 'Ğ', BracketRight: 'Ü', Quote: 'İ' },
  charToCode: (ch) => {
    const raw = String(ch || '');
    if (raw === 'i' || raw === 'İ') return 'Quote';
    if (raw === 'ı' || raw === 'I') return 'KeyI';
    const low = raw.toLowerCase();
    const special = { 'ğ': 'BracketLeft', 'ü': 'BracketRight', 'ş': 'Semicolon', 'ö': 'Comma', 'ç': 'Period' };
    if (special[low]) return special[low];
    return mapLatinCharWithOverrides(raw, { Semicolon: 'Ş', Comma: 'Ö', Period: 'Ç', BracketLeft: 'Ğ', BracketRight: 'Ü', Quote: 'İ' });
  },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L Ş)', titleEn: 'Lesson 1: Home Row (A S D F J K L Ş)', titleLocal: 'Ders 1: Temel Sıra (A S D F J K L Ş)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Ders 2: Orta ve Üst Sıra (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Ders 3: Üst Sıra Dış (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Ders 4: Alt Sıra Sol (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M Ö Ç .)', titleEn: 'Lesson 5: Bottom Right (M Ö Ç .)', titleLocal: 'Ders 5: Alt Sıra Sağ (M Ö Ç .)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：土耳其專屬右翼鍵 (Ğ Ü İ)', titleEn: 'Lesson 6: Turkish Right Keys (Ğ Ü İ)', titleLocal: 'Ders 6: Türkçe Özel Tuşlar (Ğ Ü İ)', newKeys: ['BracketLeft', 'BracketRight', 'Quote'] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Ders 7: Sayılar Sol (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Ders 8: Sayılar Sağ (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (44 鍵)', titleEn: 'Lesson 9: All 44 Keys Challenge', titleLocal: 'Ders 9: Tüm 44 Tuş', newKeys: [] }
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
  KeyQ: 'Й', KeyW: 'Ц', KeyE: 'У', KeyR: 'К', KeyT: 'Е', KeyY: 'Н', KeyU: 'Г', KeyI: 'Ш', KeyO: 'Щ', KeyP: 'З', BracketLeft: 'Х', BracketRight: 'Ъ',
  KeyA: 'Ф', KeyS: 'Ы', KeyD: 'В', KeyF: 'А', KeyG: 'П', KeyH: 'Р', KeyJ: 'О', KeyK: 'Л', KeyL: 'Д', Semicolon: 'Ж', Quote: 'Э',
  KeyZ: 'Я', KeyX: 'Ч', KeyC: 'С', KeyV: 'М', KeyB: 'И', KeyN: 'Т', KeyM: 'Ь', Comma: 'Б', Period: 'Ю'
};

// 俄語 Phonetic (ЯВЕРТЫ) 外國人友善音譯排列（完整對應 32 個西里爾字母，與 ЙЦУКЕН 共享同 32 鍵）
const RU_PHONETIC_KEY_MAP = {
  KeyQ: 'Я', KeyW: 'В', KeyE: 'Е', KeyR: 'Р', KeyT: 'Т', KeyY: 'Ы', KeyU: 'У', KeyI: 'И', KeyO: 'О', KeyP: 'П', BracketLeft: 'Ш', BracketRight: 'Щ',
  KeyA: 'А', KeyS: 'С', KeyD: 'Д', KeyF: 'Ф', KeyG: 'Г', KeyH: 'Х', KeyJ: 'Й', KeyK: 'К', KeyL: 'Л', Semicolon: 'Ч', Quote: 'Э',
  KeyZ: 'З', KeyX: 'Ь', KeyC: 'Ц', KeyV: 'Ж', KeyB: 'Б', KeyN: 'Н', KeyM: 'М', Comma: 'Ю', Period: 'Ъ'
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
  variantKeyOverrides: {
    standard: RU_KEY_MAP,
    phonetic: RU_PHONETIC_KEY_MAP
  },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (ФЫВА ОЛДЖ)', titleEn: 'Lesson 1: Home Row (ФЫВА ОЛДЖ)', titleLocal: 'Урок 1: Основной ряд (ФЫВА ОЛДЖ)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (ПР КЕ НГ)', titleEn: 'Lesson 2: Center & Top Index (ПР КЕ НГ)', titleLocal: 'Урок 2: Центр и верх (ПР КЕ НГ)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (ЙЦУ ШЩЗ)', titleEn: 'Lesson 3: Top Row Outer (ЙЦУ ШЩЗ)', titleLocal: 'Урок 3: Верхний ряд (ЙЦУ ШЩЗ)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (ЯЧСМИТ)', titleEn: 'Lesson 4: Bottom Left (ЯЧСМИТ)', titleLocal: 'Урок 4: Нижний ряд слева (ЯЧСМИТ)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (Ь Б Ю)', titleEn: 'Lesson 5: Bottom Right (Ь Б Ю)', titleLocal: 'Урок 5: Нижний ряд справа (Ь Б Ю)', newKeys: ['KeyM', 'Comma', 'Period'] },
    { id: 6, title: '第 6 課：俄語右翼字母 (Х Ъ Э)', titleEn: 'Lesson 6: Russian Right Keys (Х Ъ Э)', titleLocal: 'Урок 6: Правый край (Х Ъ Э)', newKeys: ['BracketLeft', 'BracketRight', 'Quote'] },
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

// ==================== 15. 🇸🇦 阿拉伯語 (Arabic 101 + RTL 介面支援) ====================
const AR_KEY_MAP = {
  KeyQ: 'ض', KeyW: 'ص', KeyE: 'ث', KeyR: 'ق', KeyT: 'ف', KeyY: 'غ', KeyU: 'ع', KeyI: 'ه', KeyO: 'خ', KeyP: 'ح', BracketLeft: 'ج', BracketRight: 'د',
  KeyA: 'ش', KeyS: 'س', KeyD: 'ي', KeyF: 'ب', KeyG: 'ل', KeyH: 'ا', KeyJ: 'ت', KeyK: 'ن', KeyL: 'م', Semicolon: 'ك', Quote: 'ط',
  KeyZ: 'ئ', KeyX: 'ء', KeyC: 'ؤ', KeyV: 'ر', KeyB: 'لا', KeyN: 'ى', KeyM: 'ة', Comma: 'و', Period: 'ز', Slash: 'ظ'
};

GLOBAL_PACKS.push({
  layoutId: 'ar_101',
  uiLang: 'ar',
  langPrefix: 'ar',
  flag: '🇸🇦',
  nativeName: 'العربية',
  shortUi: 'AR',
  kbNative: 'العربية (101)',
  kbShort: '🇸🇦 العربية',
  ttsLang: 'ar-SA',
  mode: 'direct',
  nonLatinKeycaps: true,
  rtl: true,
  keyOverrides: AR_KEY_MAP,
  charToCode: (ch) => {
    const map = { 'أ': 'KeyH', 'إ': 'KeyH', 'آ': 'KeyH', 'ذ': 'Digit1' };
    if (map[ch]) return map[ch];
    for (const [code, label] of Object.entries(AR_KEY_MAP)) {
      if (label === ch) return code;
    }
    return null;
  },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (شسيب تنمك)', titleEn: 'Lesson 1: Home Row (شسيب تنمك)', titleLocal: 'الدرس 1: الصف الأساسي (ش س ي ب / ت ن م ك)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (لا قف غع)', titleEn: 'Lesson 2: Center & Top Index (ل ا ق ف غ ع)', titleLocal: 'الدرس 2: الوسط والصف العلوي (ل ا ق ف غ ع)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (ضصث هخح)', titleEn: 'Lesson 3: Top Row Outer (ض ص ث ه خ ح)', titleLocal: 'الدرس 3: أطراف الصف العلوي (ض ص ث ه خ ح)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (ئءؤرى)', titleEn: 'Lesson 4: Bottom Left (ئ ء ؤ ر ى)', titleLocal: 'الدرس 4: الصف السفلي يسار (ئ ء ؤ ر ى)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (ة و ز ظ)', titleEn: 'Lesson 5: Bottom Right (ة و ز ظ)', titleLocal: 'الدرس 5: الصف السفلي يمين (ة و ز ظ)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：阿拉伯右翼字母 (ج د ط)', titleEn: 'Lesson 6: Arabic Right Keys (ج د ط)', titleLocal: 'الدرس 6: الحروف اليمنى (ج د ط)', newKeys: ['BracketLeft', 'BracketRight', 'Quote'] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'الدرس 7: الأرقام يسار (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'الدرس 8: الأرقام يمين (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰', titleEn: 'Lesson 9: All Keys Challenge', titleLocal: 'الدرس 9: التحدي الشامل', newKeys: [] }
  ],
  decks: [
    {
      id: 'ar_basic',
      label: '🇸🇦 كلمات أساسية (للمبتدئين)',
      words: [
        ['مرحبا', 980, 'hello'], ['شكرا', 975, 'thank you'], ['بيت', 965, 'house'], ['ماء', 960, 'water'],
        ['شمس', 950, 'sun'], ['قمر', 945, 'moon'], ['بحر', 945, 'sea'], ['نجم', 930, 'star'],
        ['زهرة', 925, 'flower'], ['شجرة', 925, 'tree'], ['خبز', 940, 'bread'], ['حليب', 930, 'milk'],
        ['تفاحة', 930, 'apple'], ['شاي', 945, 'tea'], ['قهوة', 945, 'coffee'], ['ملح', 910, 'salt'],
        ['نور', 935, 'light'], ['صوت', 925, 'voice'], ['حياة', 955, 'life'], ['يد', 945, 'hand'],
        ['عين', 935, 'eye'], ['قلب', 950, 'heart'], ['صديق', 960, 'friend'], ['عائلة', 955, 'family'],
        ['أم', 955, 'mother'], ['أب', 950, 'father'], ['طفل', 950, 'child'], ['قطة', 940, 'cat'],
        ['كلب', 935, 'dog'], ['سمك', 925, 'fish'], ['طير', 920, 'bird'], ['أحمر', 925, 'red'],
        ['أزرق', 930, 'blue'], ['أخضر', 925, 'green'], ['أبيض', 920, 'white'], ['أسود', 920, 'black'],
        ['يوم', 965, 'day'], ['ليل', 945, 'night'], ['صباح', 955, 'morning'], ['مساء', 945, 'evening'],
        ['وقت', 960, 'time'], ['سنة', 955, 'year'], ['شهر', 940, 'month'], ['أسبوع', 945, 'week'],
        ['كتاب', 955, 'book'], ['قلم', 940, 'pen'], ['باب', 935, 'door'], ['نافذة', 925, 'window'],
        ['جيد', 950, 'good'], ['كبير', 945, 'big'], ['صغير', 940, 'small'], ['جديد', 945, 'new']
      ]
    },
    {
      id: 'ar_daily',
      label: '🏫 المدرسة والحياة اليومية',
      words: [
        ['مدرسة', 965, 'school'], ['معلم', 955, 'teacher'], ['طالب', 955, 'student'], ['صف', 945, 'class'],
        ['درس', 955, 'lesson'], ['واجب', 940, 'homework'], ['امتحان', 935, 'exam'], ['مكتبة', 930, 'library'],
        ['دفتر', 935, 'notebook'], ['حقيبة', 930, 'bag'], ['علم', 945, 'science'], ['تاريخ', 935, 'history'],
        ['فن', 930, 'art'], ['موسيقى', 935, 'music'], ['رياضة', 935, 'sport'], ['لغة', 950, 'language'],
        ['كلمة', 950, 'word'], ['حرف', 940, 'letter'], ['شاشة', 940, 'screen'], ['حاسوب', 945, 'computer'],
        ['رسالة', 935, 'message'], ['مدينة', 955, 'city'], ['شارع', 945, 'street'], ['حديقة', 935, 'park'],
        ['سوق', 930, 'market'], ['قطار', 935, 'train'], ['سيارة', 940, 'car'], ['سفر', 945, 'travel'],
        ['عمل', 955, 'work'], ['فريق', 935, 'team'], ['صحة', 945, 'health'], ['مستقبل', 940, 'future'],
        ['أمل', 935, 'hope'], ['هدف', 935, 'goal'], ['نجاح', 945, 'success'], ['ابتسامة', 935, 'smile'],
        ['سؤال', 945, 'question'], ['جواب', 940, 'answer'], ['قراءة', 950, 'reading'], ['كتابة', 950, 'writing']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — تعلم الطباعة باللمس مجاناً وبلا إعلانات (100% بدون إنترنت)',
    appTitle: 'Typing Studio',
    navLessons: 'الدروس', navWords: 'الكلمات', navReports: 'التقارير', navOptions: 'الإعدادات',
    hoverHint: 'مرّر الفأرة للأعلى لفتح الإعدادات',
    speedLabel: 'السرعة', speedUnit: 'حرف/د', accuracyLabel: 'الدقة', progressLabel: 'التقدم',
    unlockedPrefix: 'مفتوحة', fullscreenEnter: '⛶ ملء الشاشة', fullscreenExit: '✕ خروج',
    pinIdle: '📌 تثبيت', pinActive: '📌 مثبّت', lessonLabel: 'الدرس:', deckLabel: 'المفردات:',
    customImportBtn: '＋ استيراد قائمة', toggleHands: 'دليل اليدين', toggleZhEn: 'ترجمة EN',
    toggleSound: 'الصوت', soundVoice: 'نطق (TTS)', soundPiano: 'بيانو', soundClick: 'نقرة',
    toggleProjector: 'خط كبير', toggleGamification: 'وضع التحفيز', newLineBtn: 'سطر جديد',
    footerHintEn: '💡 انظر إلى الشاشة وضع أصابعك على الصف الأساسي (ش س ي ب / ت ن م ك)',
    nextKeyPrefix: 'المفتاح التالي: ', useFingerPrefix: '← استخدم "', useFingerSuffix: '"',
    lessonHudPrefix: 'الدرس ', lessonHudSuffix: '', groupPrefix: 'مجموعة ', groupSuffix: '',
    weakHud: 'المفاتيح الصعبة', reportsHud: 'التقارير', optionsHud: 'الإعدادات',
    repTotalKeys: 'إجمالي الضغطات', repAvgSpeed: 'متوسط السرعة', repAvgAcc: 'متوسط الدقة',
    repHeatTitle: '🗺️ خريطة إتقان 41 مفتاحاً', repHeatDesc: 'شاهد بنظرة واحدة المفاتيح المتقنة (أخضر) والتي تحتاج تدريباً (أحمر).',
    repHeatMastered: 'متقنة {n} / 41', repHeatLegNone: 'جديد', repHeatLegGood: 'متقن (≥95%)',
    repHeatLegMid: 'قيد التطور', repHeatLegWeak: 'يحتاج تدريباً',
    repWeakBtn: '🎯 تدريب المفاتيح الصعبة', optTitle: 'الإعدادات', optKbLabel: 'لوحة المفاتيح للتدريب',
    optUiLangLabel: 'لغة الواجهة', optThemeTitle: 'ألوان مريحة للعين وعالية التباين',
    obTitle: '👋 خطوتك الأولى في الطباعة باللمس (15 ثانية)', obSubtitle: 'من اليوم الأول، انظر إلى الشاشة دون النظر إلى لوحة المفاتيح:',
    obStepText: 'تحسّس بسبابتيك النتوء الصغير على مفتاحي ب (F) و ت (J) واضغط كل منهما مرة واحدة!',
    obLeftHint: 'السبابة اليسرى', obRightHint: 'السبابة اليمنى', obWaiting: 'اضغط مفتاحي ب (F) و ت (J)',
    obDone: '🎉 رائع! ضع بقية الأصابع بجانبهما (ش س ي ب / ت ن م ك) ولنبدأ!', obSkip: 'تخطي',
    defaultUserName: 'ضيف',
    fingers: { lp: 'خنصر يسار', lr: 'بنصر يسار', lm: 'وسطى يسار', li: 'سبابة يسار', ri: 'سبابة يمين', rm: 'وسطى يمين', rr: 'بنصر يمين', rp: 'خنصر يمين', thumb: 'الإبهام', lthumb: 'إبهام يسار', rthumb: 'إبهام يمين' }
  }
});
