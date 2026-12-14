/**
 * ============================================================
 * 全球多國語言擴充包 — 第四波（南亞＋東南亞主力）：🇮🇳 印地語 InScript + 🇹🇭 泰語 Kedmanee
 * 完整支援 Shift 組合鍵層與右翼 4 鍵（[ ] ' =），100% 原創整理核心日常語彙
 * ============================================================
 */

// ==================== 16. 🇮🇳 印地語 (हिन्दी InScript) ====================
const HI_INSCRIPT_KEY_MAP = {
  Equal: 'ृ',
  KeyQ: 'ौ', KeyW: 'ै', KeyE: 'ा', KeyR: 'ी', KeyT: 'ू', KeyY: 'ब', KeyU: 'ह', KeyI: 'ग', KeyO: 'द', KeyP: 'ज', BracketLeft: 'ड', BracketRight: '़',
  KeyA: 'ो', KeyS: 'े', KeyD: '्', KeyF: 'ि', KeyG: 'ु', KeyH: 'प', KeyJ: 'र', KeyK: 'क', KeyL: 'त', Semicolon: 'च', Quote: 'ट',
  KeyZ: 'ॆ', KeyX: 'ं', KeyC: 'म', KeyV: 'न', KeyB: 'व', KeyN: 'ल', KeyM: 'स', Comma: ',', Period: '.', Slash: 'य'
};

const HI_INSCRIPT_SHIFT_MAP = {
  Minus: 'ः', Equal: 'ऋ',
  KeyQ: 'औ', KeyW: 'ऐ', KeyE: 'आ', KeyR: 'ई', KeyT: 'ऊ', KeyY: 'भ', KeyU: 'ङ', KeyI: 'घ', KeyO: 'ध', KeyP: 'झ', BracketLeft: 'ढ', BracketRight: 'ञ',
  KeyA: 'ओ', KeyS: 'ए', KeyD: 'अ', KeyF: 'इ', KeyG: 'उ', KeyH: 'फ', KeyJ: 'ऱ', KeyK: 'ख', KeyL: 'थ', Semicolon: 'छ', Quote: 'ठ',
  KeyX: 'ँ', KeyC: 'ण', KeyV: 'ऩ', KeyN: 'ळ', KeyM: 'श', Comma: 'ष', Period: '।', Slash: 'य़'
};

GLOBAL_PACKS.push({
  layoutId: 'hi_inscript',
  uiLang: 'hi',
  langPrefix: 'hi',
  flag: '🇮🇳',
  nativeName: 'हिन्दी',
  shortUi: 'HI',
  kbNative: 'हिन्दी (InScript)',
  kbShort: '🇮🇳 InScript',
  ttsLang: 'hi-IN',
  mode: 'direct',
  nonLatinKeycaps: true,
  keyOverrides: HI_INSCRIPT_KEY_MAP,
  shiftKeyOverrides: HI_INSCRIPT_SHIFT_MAP,
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (ो े ् ि र क त च)', titleEn: 'Lesson 1: Home Row (ो े ् ि र क त च)', titleLocal: 'पाठ 1: मुख्य पंक्ति (ो े ् ि र क त च)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (ु प ी ू ब ह)', titleEn: 'Lesson 2: Center & Top Index (ु प ी ू ब ह)', titleLocal: 'पाठ 2: मध्य और ऊपरी पंक्ति (ु प ी ू ब ह)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (ौ ै ा ग द ज)', titleEn: 'Lesson 3: Top Row Outer (ौ ै ा ग द ज)', titleLocal: 'पाठ 3: ऊपरी पंक्ति बाएँ-दाएँ (ौ ै ा ग द ज)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (ं म न व ल)', titleEn: 'Lesson 4: Bottom Left (ं म न व ल)', titleLocal: 'पाठ 4: निचली पंक्ति बाएँ (ं म न व ल)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (स , . य)', titleEn: 'Lesson 5: Bottom Right (स , . य)', titleLocal: 'पाठ 5: निचली पंक्ति दाएँ (स , . य)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：右翼鍵 (ड ़ ट ृ)', titleEn: 'Lesson 6: Right Wing Keys (ड ़ ट ृ)', titleLocal: 'पाठ 6: दायाँ भाग (ड ़ ट ृ)', newKeys: ['BracketLeft', 'BracketRight', 'Quote', 'Equal'] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'पाठ 7: संख्याएँ बाएँ (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'पाठ 8: संख्याएँ दाएँ (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰', titleEn: 'Lesson 9: All Keys Challenge', titleLocal: 'पाठ 9: पूर्ण कुंजीपटल चुनौती', newKeys: [] }
  ],
  decks: [
    {
      id: 'hi_basic',
      label: '🇮🇳 मूल शब्द (शुरुआती)',
      words: [
        ['नमस्ते', 990, 'hello'], ['धन्यवाद', 980, 'thank you'], ['घर', 975, 'house'], ['पानी', 970, 'water'],
        ['सूरज', 960, 'sun'], ['चाँद', 955, 'moon'], ['तारा', 945, 'star'], ['आकाश', 950, 'sky'],
        ['धरती', 945, 'earth'], ['हवा', 940, 'wind / air'], ['आग', 935, 'fire'], ['बारिश', 945, 'rain'],
        ['नदी', 940, 'river'], ['पहाड़', 935, 'mountain'], ['समुद्र', 930, 'sea'], ['पेड़', 945, 'tree'],
        ['फूल', 945, 'flower'], ['फल', 940, 'fruit'], ['पत्ता', 925, 'leaf'], ['जंगल', 930, 'forest'],
        ['माँ', 970, 'mother'], ['पिता', 965, 'father'], ['भाई', 955, 'brother'], ['बहन', 955, 'sister'],
        ['परिवार', 960, 'family'], ['दोस्त', 965, 'friend'], ['मित्र', 945, 'friend'], ['बच्चा', 955, 'child'],
        ['आदमी', 950, 'man'], ['औरत', 945, 'woman'], ['लोग', 965, 'people'], ['नाम', 970, 'name'],
        ['दिल', 955, 'heart'], ['हाथ', 950, 'hand'], ['आँख', 950, 'eye'], ['सिर', 940, 'head'],
        ['मन', 955, 'mind'], ['जीवन', 960, 'life'], ['समय', 975, 'time'], ['दिन', 970, 'day'],
        ['रात', 960, 'night'], ['सुबह', 965, 'morning'], ['शाम', 950, 'evening'], ['आज', 975, 'today'],
        ['कल', 965, 'tomorrow / yesterday'], ['साल', 960, 'year'], ['महीना', 945, 'month'], ['सप्ताह', 940, 'week'],
        ['खाना', 965, 'food / eat'], ['रोटी', 955, 'bread'], ['चावल', 950, 'rice'], ['दूध', 955, 'milk'],
        ['चाय', 960, 'tea'], ['नमक', 935, 'salt'], ['चीनी', 935, 'sugar'], ['सेब', 940, 'apple'],
        ['आम', 945, 'mango'], ['केला', 930, 'banana'], ['गाय', 940, 'cow'], ['कुत्ता', 940, 'dog'],
        ['बिल्ली', 940, 'cat'], ['पक्षी', 935, 'bird'], ['मछली', 935, 'fish'], ['घोड़ा', 930, 'horse'],
        ['शेर', 935, 'lion'], ['हाथी', 935, 'elephant'], ['लाल', 945, 'red'], ['नीला', 940, 'blue'],
        ['हरा', 940, 'green'], ['पीला', 935, 'yellow'], ['सफेद', 940, 'white'], ['काला', 940, 'black'],
        ['एक', 975, 'one'], ['दो', 970, 'two'], ['तीन', 965, 'three'], ['चार', 960, 'four'],
        ['पाँच', 955, 'five'], ['छह', 945, 'six'], ['सात', 950, 'seven'], ['आठ', 945, 'eight'],
        ['नौ', 940, 'nine'], ['दस', 955, 'ten'], ['अच्छा', 970, 'good'], ['बड़ा', 960, 'big'],
        ['छोटा', 955, 'small'], ['नया', 960, 'new'], ['पुराना', 945, 'old'], ['सुंदर', 955, 'beautiful'],
        ['खुश', 955, 'happy'], ['गरम', 940, 'hot'], ['ठंडा', 940, 'cold'], ['तेज', 945, 'fast'],
        ['सच', 950, 'truth'], ['शांति', 950, 'peace'], ['प्रेम', 955, 'love'], ['आशा', 945, 'hope'],
        ['भारत', 970, 'India'], ['हिन्दी', 965, 'Hindi'], ['भाषा', 960, 'language'], ['शब्द', 960, 'word']
      ]
    },
    {
      id: 'hi_daily',
      label: '🏫 विद्यालय और दैनिक जीवन',
      words: [
        ['विद्यालय', 965, 'school'], ['स्कूल', 965, 'school'], ['शिक्षक', 960, 'teacher'], ['छात्र', 955, 'student'],
        ['विद्यार्थी', 950, 'student'], ['कक्षा', 955, 'class'], ['किताब', 965, 'book'], ['पुस्तक', 955, 'book'],
        ['कागज', 945, 'paper'], ['कलम', 945, 'pen'], ['परीक्षा', 955, 'exam'], ['पाठ', 955, 'lesson'],
        ['अभ्यास', 960, 'practice'], ['ज्ञान', 955, 'knowledge'], ['विज्ञान', 955, 'science'], ['गणित', 950, 'math'],
        ['इतिहास', 950, 'history'], ['संगीत', 950, 'music'], ['कला', 945, 'art'], ['खेल', 955, 'sport / game'],
        ['कंप्यूटर', 960, 'computer'], ['इंटरनेट', 955, 'internet'], ['कीबोर्ड', 955, 'keyboard'], ['मोबाइल', 955, 'mobile'],
        ['शहर', 965, 'city'], ['गाँव', 960, 'village'], ['सड़क', 955, 'road'], ['बाजार', 955, 'market'],
        ['दुकान', 950, 'shop'], ['अस्पताल', 945, 'hospital'], ['बैंक', 945, 'bank'], ['कार्यालय', 945, 'office'],
        ['गाड़ी', 955, 'car / vehicle'], ['ट्रेन', 950, 'train'], ['बस', 950, 'bus'], ['जहाज', 935, 'ship'],
        ['कमरा', 950, 'room'], ['दरवाजा', 945, 'door'], ['खिड़की', 945, 'window'], ['मेज', 945, 'table'],
        ['कुर्सी', 945, 'chair'], ['बिस्तर', 940, 'bed'], ['रसोई', 940, 'kitchen'], ['बगीचा', 940, 'garden'],
        ['काम', 975, 'work'], ['नौकरी', 955, 'job'], ['पैसा', 960, 'money'], ['मदद', 960, 'help'],
        ['सवाल', 960, 'question'], ['जवाब', 960, 'answer'], ['उत्तर', 955, 'answer / north'], ['प्रश्न', 950, 'question'],
        ['पढ़ना', 965, 'read'], ['लिखना', 965, 'write'], ['बोलना', 965, 'speak'], ['सुनना', 955, 'listen'],
        ['देखना', 965, 'see / watch'], ['जाना', 970, 'go'], ['आना', 970, 'come'], ['करना', 975, 'do'],
        ['सीखना', 965, 'learn'], ['सोचना', 960, 'think'], ['समझना', 960, 'understand'], ['चलना', 960, 'walk'],
        ['खेलना', 955, 'play'], ['सोना', 955, 'sleep'], ['पीना', 955, 'drink'], ['मिलना', 960, 'meet'],
        ['देश', 970, 'country'], ['दुनिया', 965, 'world'], ['समाज', 955, 'society'], ['स्वास्थ्य', 950, 'health'],
        ['भविष्य', 955, 'future'], ['सपना', 955, 'dream'], ['लक्ष्य', 950, 'goal'], ['सफलता', 960, 'success'],
        ['मेहनत', 955, 'hard work'], ['प्रयास', 950, 'effort'], ['विचार', 955, 'thought'], ['कहानी', 955, 'story']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — निःशुल्क टच टाइपिंग अभ्यास (100% ऑफ़लाइन)',
    appTitle: 'Typing Studio',
    navLessons: 'पाठ अभ्यास', navWords: 'शब्द अभ्यास', navReports: 'रिपोर्ट', navOptions: 'सेटिंग्स',
    hoverHint: 'मेनू के लिए ऊपर जाएँ',
    speedLabel: 'गति', speedUnit: 'कुंजी/मिनट', accuracyLabel: 'सटीकता', progressLabel: 'प्रगति',
    unlockedPrefix: 'अनलॉक', fullscreenEnter: '⛶ पूर्ण स्क्रीन', fullscreenExit: '✕ बाहर निकलें',
    pinIdle: '📌 पिन करें', pinActive: '📌 पिन किया गया', lessonLabel: 'पाठ:', deckLabel: 'शब्दकोश:',
    customImportBtn: '＋ कस्टम शब्द', toggleHands: 'हाथ गाइड', toggleZhEn: 'अर्थ (EN)',
    toggleSound: 'ध्वनि', soundVoice: 'आवाज़ (TTS)', soundPiano: 'पियानो', soundClick: 'क्लिक',
    toggleProjector: 'बड़ा फ़ॉन्ट', toggleGamification: 'प्रेरणा', newLineBtn: 'नई पंक्ति',
    footerHintEn: '💡 {kb} — स्क्रीन पर देखें और उँगलियाँ मुख्य पंक्ति (A S D F / J K L ;) पर रखें',
    nextKeyPrefix: 'अगली कुंजी: ', useFingerPrefix: '→ उपयोग करें: ', useFingerSuffix: '',
    lessonHudPrefix: 'पाठ ', lessonHudSuffix: '', groupPrefix: 'समूह ', groupSuffix: '',
    weakHud: 'कमज़ोर कुंजियाँ', reportsHud: 'रिपोर्ट', optionsHud: 'सेटिंग्स',
    repTotalKeys: 'कुल कुंजियाँ', repAvgSpeed: 'औसत गति', repAvgAcc: 'औसत सटीकता',
    repHeatTitle: '🗺️ कुंजीपटल हीटमैप', repHeatDesc: 'मजबूत (हरा) और कमज़ोर (लाल) कुंजियाँ एक नज़र में देखें।',
    repHeatMastered: 'महारत {n}', repHeatLegNone: 'नया', repHeatLegGood: 'उत्कृष्ट (≥95%)',
    repHeatLegMid: 'प्रगति में', repHeatLegWeak: 'अभ्यास आवश्यक',
    repWeakBtn: '🎯 कमज़ोर कुंजियों का अभ्यास', optTitle: 'सेटिंग्स', optKbLabel: 'अभ्यास कीबोर्ड',
    optUiLangLabel: 'इंटरफ़ेस भाषा', optThemeTitle: 'आँखों के अनुकूल थीम',
    obTitle: '👋 टच टाइपिंग का पहला कदम (15 सेकंड)', obSubtitle: 'पहले दिन से कीबोर्ड के बजाय स्क्रीन पर देखें:',
    obStepText: 'अपनी तर्जनी उँगलियों से F और J कुंजियों के उभार महसूस करें और दोनों को एक बार दबाएँ!',
    obLeftHint: 'बायाँ तर्जनी', obRightHint: 'दायाँ तर्जनी', obWaiting: 'कीबोर्ड पर F और J दबाएँ',
    obDone: '🎉 बढ़िया! बाकी उँगलियाँ पास रखें और शुरू करें!', obSkip: 'छोड़ें',
    defaultUserName: 'अतिथि',
    fingers: { lp: 'बाईं कनिष्ठा', lr: 'बाईं अनामिका', lm: 'बाईं मध्यमा', li: 'बाईं तर्जनी', ri: 'दाईं तर्जनी', rm: 'दाईं मध्यमा', rr: 'दाईं अनामिका', rp: 'दाईं कनिष्ठा', thumb: 'अंगूठे', lthumb: 'बायाँ अंगूठा', rthumb: 'दायाँ अंगूठा' }
  }
});

// ==================== 17. 🇹🇭 泰語 (ภาษาไทย Kedmanee เกษมณี) ====================
const TH_KEDMANEE_KEY_MAP = {
  Digit1: 'ๅ', Digit2: '/', Digit3: '-', Digit4: 'ภ', Digit5: 'ถ', Digit6: 'ุ', Digit7: 'ึ', Digit8: 'ค', Digit9: 'ต', Digit0: 'จ', Minus: 'ข', Equal: 'ช',
  KeyQ: 'ๆ', KeyW: 'ไ', KeyE: 'ำ', KeyR: 'พ', KeyT: 'ะ', KeyY: 'ั', KeyU: 'ี', KeyI: 'ร', KeyO: 'น', KeyP: 'ย', BracketLeft: 'บ', BracketRight: 'ล',
  KeyA: 'ฟ', KeyS: 'ห', KeyD: 'ก', KeyF: 'ด', KeyG: 'เ', KeyH: '้', KeyJ: '่', KeyK: 'า', KeyL: 'ส', Semicolon: 'ว', Quote: 'ง',
  KeyZ: 'ผ', KeyX: 'ป', KeyC: 'แ', KeyV: 'อ', KeyB: 'ิ', KeyN: 'ื', KeyM: 'ท', Comma: 'ม', Period: 'ใ', Slash: 'ฝ'
};

const TH_KEDMANEE_SHIFT_MAP = {
  Digit1: '+', Digit2: '๑', Digit3: '๒', Digit4: '๓', Digit5: '๔', Digit6: 'ู', Digit7: '฿', Digit8: '๕', Digit9: '๖', Digit0: '๗', Minus: '๘', Equal: '๙',
  KeyQ: '๐', KeyW: '"', KeyE: 'ฎ', KeyR: 'ฑ', KeyT: 'ธ', KeyY: 'ํ', KeyU: '๊', KeyI: 'ณ', KeyO: 'ฯ', KeyP: 'ญ', BracketLeft: 'ฐ', BracketRight: ',',
  KeyA: 'ฤ', KeyS: 'ฆ', KeyD: 'ฏ', KeyF: 'โ', KeyG: 'ฌ', KeyH: '็', KeyJ: '๋', KeyK: 'ษ', KeyL: 'ศ', Semicolon: 'ซ', Quote: '.',
  KeyZ: '(', KeyX: ')', KeyC: 'ฉ', KeyV: 'ฮ', KeyB: 'ฺ', KeyN: '์', KeyM: '?', Comma: 'ฒ', Period: 'ฬ', Slash: 'ฦ'
};

GLOBAL_PACKS.push({
  layoutId: 'th_kedmanee',
  uiLang: 'th',
  langPrefix: 'th',
  flag: '🇹🇭',
  nativeName: 'ภาษาไทย',
  shortUi: 'TH',
  kbNative: 'ภาษาไทย (Kedmanee)',
  kbShort: '🇹🇭 เกษมณี',
  ttsLang: 'th-TH',
  mode: 'direct',
  nonLatinKeycaps: true,
  keyOverrides: TH_KEDMANEE_KEY_MAP,
  shiftKeyOverrides: TH_KEDMANEE_SHIFT_MAP,
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (ฟ ห ก ด ่ า ส ว)', titleEn: 'Lesson 1: Home Row (ฟ ห ก ด ่ า ส ว)', titleLocal: 'บทที่ 1: แป้นเหย้า (ฟ ห ก ด ่ า ส ว)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (เ ้ พ ะ ั ี)', titleEn: 'Lesson 2: Center & Top Index (เ ้ พ ะ ั ี)', titleLocal: 'บทที่ 2: แป้นกลางและแถวบน (เ ้ พ ะ ั ี)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (ๆ ไ ำ ร น ย)', titleEn: 'Lesson 3: Top Row Outer (ๆ ไ ำ ร น ย)', titleLocal: 'บทที่ 3: แถวบนซ้าย-ขวา (ๆ ไ ำ ร น ย)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (ผ ป แ อ ิ ื)', titleEn: 'Lesson 4: Bottom Left (ผ ป แ อ ิ ื)', titleLocal: 'บทที่ 4: แถวล่างซ้าย (ผ ป แ อ ิ ื)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (ท ม ใ ฝ)', titleEn: 'Lesson 5: Bottom Right (ท ม ใ ฝ)', titleLocal: 'บทที่ 5: แถวล่างขวา (ท ม ใ ฝ)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：右翼鍵 (บ ล ง ข ช)', titleEn: 'Lesson 6: Right Wing Keys (บ ล ง ข ช)', titleLocal: 'บทที่ 6: แป้นฝั่งขวา (บ ล ง ข ช)', newKeys: ['BracketLeft', 'BracketRight', 'Quote', 'Minus', 'Equal'] },
    { id: 7, title: '第 7 課：上排數字區左半 (ๅ / - ภ ถ)', titleEn: 'Lesson 7: Top Row Left (ๅ / - ภ ถ)', titleLocal: 'บทที่ 7: แถวบนสุดซ้าย (ๅ / - ภ ถ)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：上排數字區右半 (ุ ึ ค ต จ)', titleEn: 'Lesson 8: Top Row Right (ุ ึ ค ต จ)', titleLocal: 'บทที่ 8: แถวบนสุดขวา (ุ ึ ค ต จ)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰', titleEn: 'Lesson 9: All Keys Challenge', titleLocal: 'บทที่ 9: ท้าทายทุกแป้นพิมพ์', newKeys: [] }
  ],
  decks: [
    {
      id: 'th_basic',
      label: '🇹🇭 คำศัพท์พื้นฐาน (ผู้เริ่มต้น)',
      words: [
        ['สวัสดี', 990, 'hello'], ['ขอบคุณ', 985, 'thank you'], ['บ้าน', 975, 'house'], ['น้ำ', 975, 'water'],
        ['ข้าว', 970, 'rice'], ['อาหาร', 965, 'food'], ['กิน', 970, 'eat'], ['ดื่ม', 955, 'drink'],
        ['พ่อ', 970, 'father'], ['แม่', 970, 'mother'], ['พี่', 965, 'older sibling'], ['น้อง', 965, 'younger sibling'],
        ['ครอบครัว', 960, 'family'], ['เพื่อน', 970, 'friend'], ['คน', 980, 'person'], ['เด็ก', 960, 'child'],
        ['วัน', 980, 'day'], ['วันนี้', 975, 'today'], ['พรุ่งนี้', 960, 'tomorrow'], ['เมื่อวาน', 950, 'yesterday'],
        ['เวลา', 975, 'time'], ['เช้า', 960, 'morning'], ['เย็น', 955, 'evening / cool'], ['กลางคืน', 950, 'night'],
        ['เดือน', 955, 'month'], ['ปี', 970, 'year'], ['อาทิตย์', 950, 'sun / week'], ['จันทร์', 945, 'moon / Monday'],
        ['ดาว', 945, 'star'], ['ฟ้า', 955, 'sky'], ['ฝน', 955, 'rain'], ['ลม', 950, 'wind'],
        ['ไฟ', 955, 'fire'], ['ดิน', 950, 'earth / soil'], ['ทะเล', 960, 'sea'], ['ภูเขา', 950, 'mountain'],
        ['แม่น้ำ', 950, 'river'], ['ต้นไม้', 955, 'tree'], ['ดอกไม้', 955, 'flower'], ['ป่า', 945, 'forest'],
        ['แมว', 960, 'cat'], ['หมา', 960, 'dog'], ['นก', 950, 'bird'], ['ปลา', 955, 'fish'],
        ['ช้าง', 955, 'elephant'], ['ม้า', 945, 'horse'], ['ไก่', 950, 'chicken'], ['เป็ด', 940, 'duck'],
        ['แดง', 950, 'red'], ['ฟ้า', 950, 'light blue'], ['เขียว', 950, 'green'], ['เหลือง', 945, 'yellow'],
        ['ขาว', 955, 'white'], ['ดำ', 955, 'black'], ['ชมพู', 940, 'pink'], ['ส้ม', 945, 'orange'],
        ['หนึ่ง', 975, 'one'], ['สอง', 970, 'two'], ['สาม', 965, 'three'], ['สี่', 960, 'four'],
        ['ห้า', 960, 'five'], ['หก', 950, 'six'], ['เจ็ด', 950, 'seven'], ['แปด', 945, 'eight'],
        ['เก้า', 945, 'nine'], ['สิบ', 955, 'ten'], ['ร้อย', 950, 'hundred'], ['พัน', 945, 'thousand'],
        ['ดี', 980, 'good'], ['มาก', 980, 'very / much'], ['ใหญ่', 965, 'big'], ['เล็ก', 960, 'small'],
        ['ใหม่', 965, 'new'], ['เก่า', 950, 'old'], ['สวย', 965, 'beautiful'], ['อร่อย', 965, 'delicious'],
        ['ร้อน', 955, 'hot'], ['หนาว', 950, 'cold'], ['เร็ว', 960, 'fast'], ['ช้า', 950, 'slow'],
        ['มือ', 960, 'hand'], ['ตา', 960, 'eye'], ['หัว', 955, 'head'], ['ใจ', 975, 'heart / mind'],
        ['รัก', 975, 'love'], ['สุข', 960, 'happiness'], ['ยิ้ม', 955, 'smile'], ['ชื่อ', 965, 'name'],
        ['ไทย', 975, 'Thai'], ['ภาษา', 965, 'language'], ['คำ', 970, 'word'], ['เสียง', 960, 'sound / voice'],
        ['ชา', 950, 'tea'], ['กาแฟ', 960, 'coffee'], ['นม', 955, 'milk'], ['ขนม', 955, 'snack / dessert'],
        ['ผลไม้', 955, 'fruit'], ['มะม่วง', 945, 'mango'], ['กล้วย', 945, 'banana'], ['แตงโม', 940, 'watermelon']
      ]
    },
    {
      id: 'th_daily',
      label: '🏫 โรงเรียนและชีวิตประจำวัน',
      words: [
        ['โรงเรียน', 970, 'school'], ['ครู', 965, 'teacher'], ['นักเรียน', 965, 'student'], ['ห้องเรียน', 955, 'classroom'],
        ['หนังสือ', 970, 'book'], ['สมุด', 955, 'notebook'], ['ดินสอ', 950, 'pencil'], ['ปากกา', 955, 'pen'],
        ['กระดาษ', 950, 'paper'], ['โต๊ะ', 955, 'table'], ['เก้าอี้', 950, 'chair'], ['กระเป๋า', 955, 'bag'],
        ['เรียน', 975, 'study / learn'], ['สอน', 960, 'teach'], ['สอบ', 955, 'exam'], ['การบ้าน', 960, 'homework'],
        ['ฝึก', 965, 'practice'], ['อ่าน', 970, 'read'], ['เขียน', 970, 'write'], ['พิมพ์', 965, 'type / print'],
        ['พูด', 970, 'speak'], ['ฟัง', 965, 'listen'], ['ดู', 970, 'look / watch'], ['เห็น', 970, 'see'],
        ['คิด', 970, 'think'], ['รู้', 975, 'know'], ['เข้าใจ', 970, 'understand'], ['จำ', 960, 'remember'],
        ['ไป', 985, 'go'], ['มา', 985, 'come'], ['ทำ', 985, 'do / make'], ['ให้', 980, 'give'],
        ['ช่วย', 970, 'help'], ['ชอบ', 975, 'like'], ['อยาก', 970, 'want'], ['เล่น', 965, 'play'],
        ['เดิน', 965, 'walk'], ['วิ่ง', 960, 'run'], ['นอน', 965, 'sleep'], ['ตื่น', 955, 'wake up'],
        ['คอมพิวเตอร์', 960, 'computer'], ['แป้นพิมพ์', 960, 'keyboard'], ['อินเทอร์เน็ต', 955, 'internet'], ['โทรศัพท์', 960, 'phone'],
        ['หน้าจอ', 955, 'screen'], ['โปรแกรม', 955, 'program'], ['ข้อมูล', 960, 'data / info'], ['ข้อความ', 960, 'message'],
        ['เมือง', 965, 'city'], ['ถนน', 960, 'road'], ['ตลาด', 960, 'market'], ['ร้านค้า', 955, 'shop'],
        ['โรงพยาบาล', 955, 'hospital'], ['ธนาคาร', 950, 'bank'], ['วัด', 960, 'temple'], ['สวน', 955, 'garden / park'],
        ['รถ', 970, 'car / vehicle'], ['รถไฟ', 955, 'train'], ['รถเมล์', 950, 'bus'], ['เครื่องบิน', 955, 'airplane'],
        ['ห้อง', 965, 'room'], ['ประตู', 960, 'door'], ['หน้าต่าง', 955, 'window'], ['เตียง', 950, 'bed'],
        ['งาน', 975, 'work / job'], ['เงิน', 970, 'money'], ['ซื้อ', 965, 'buy'], ['ขาย', 960, 'sell'],
        ['คำถาม', 960, 'question'], ['คำตอบ', 960, 'answer'], ['เรื่อง', 970, 'story / matter'], ['ข่าว', 960, 'news'],
        ['ดนตรี', 955, 'music'], ['เพลง', 965, 'song'], ['กีฬา', 955, 'sport'], ['ศิลปะ', 950, 'art'],
        ['วิทยาศาสตร์', 950, 'science'], ['คณิตศาสตร์', 945, 'mathematics'], ['ประวัติศาสตร์', 945, 'history'], ['สุขภาพ', 960, 'health'],
        ['อนาคต', 960, 'future'], ['ความฝัน', 955, 'dream'], ['เป้าหมาย', 955, 'goal'], ['ความสำเร็จ', 955, 'success'],
        ['แล้ว', 820, 'and'], ['เพื่อ', 819, 'for'], ['ที่', 818, 'that'], ['ว่า', 817, 'that'],
        ['นั่น', 816, 'that'], ['กับ', 815, 'with'], ['นี่', 814, 'this'], ['ดิส', 813, 'this'],
        ['ไม่ใช่', 812, 'not'], ['คือ', 811, 'are'], ['เดียว', 810, 'one'], ['นิว', 809, 'new'],
        ['แรก', 808, 'first'], ['คุณ', 807, 'you'], ['เธอ', 806, 'you'], ['ใคร', 805, 'who'],
        ['ทุก', 804, 'all'], ['บุคคล', 803, 'people'], ['ผู้คน', 802, 'people'], ['คะแนน', 801, 'score'],
        ['สา', 800, 'can'], ['มากกว่า', 799, 'more'], ['นาง', 798, 'she'], ['เมื่อ', 797, 'when'],
        ['เฉพาะ', 796, 'only'], ['โลก', 795, 'world'], ['รัฐ', 794, 'state'], ['ซิตี้', 793, 'city'],
        ['โอเวอร์', 792, 'over'], ['เปรม', 791, 'county'], ['วิล', 790, 'will'], ['มาร์ช', 789, 'march'],
        ['กรกฎาคม', 788, 'july'], ['ฟิล์ม', 787, 'film'], ['กันยา', 786, 'september'], ['กันยายน', 785, 'september'],
        ['เหมือน', 784, 'like'], ['แบบ', 783, 'like'], ['ไลค์', 782, 'like'], ['อย่าง', 781, 'like'],
        ['ตุลาคม', 780, 'october'], ['มิถุนายน', 779, 'june'], ['ก็', 778, 'well'], ['เออ', 777, 'well'],
        ['ก้อ', 776, 'well'], ['อืม', 775, 'well'], ['สงคราม', 774, 'war'], ['ธันวาคม', 773, 'december'],
        ['ธันวา', 772, 'december'], ['ลิงค์', 771, 'link'], ['พฤศจิกายน', 770, 'november'], ['กุมภาพันธ์', 769, 'february'],
        ['ประวัติการ', 768, 'history'], ['ประวัติ', 767, 'history'], ['ไฮ', 766, 'high'], ['คอมเมนท์', 765, 'comments'],
        ['ลีก', 764, 'league'], ['จอห์น', 763, 'john'], ['ยอร์ค', 762, 'york'], ['ชมรม', 761, 'club'],
        ['จน', 760, 'until'], ['เฮ้าส์', 759, 'house'], ['แม่ทัพ', 758, 'general'], ['ดอน', 757, 'don'],
        ['เดย์', 756, 'day'], ['แม้', 755, 'even'], ['แม้แต่', 754, 'even'], ['คลาส', 753, 'class'],
        ['รัฐบาล', 752, 'government'], ['เจอ', 751, 'found'], ['นาน', 750, 'long'], ['หนทาง', 749, 'way'],
        ['สาธารณะ', 748, 'public'], ['วอน', 747, 'won'], ['รองรับ', 746, 'support'], ['เก่ง', 745, 'good'],
        ['อิมเมจ', 744, 'image'], ['ซง', 743, 'song'], ['บาน', 742, 'home'], ['ทีวี', 741, 'television'],
        ['แหล่ง', 740, 'sources'], ['เก่าๆ', 739, 'old'], ['แก่', 738, 'old'], ['ตั้ง', 737, 'set'],
        ['ประเด็น', 736, 'point'], ['รอบ', 735, 'around'], ['เดิม', 734, 'original'], ['กฎ', 733, 'law'],
        ['ยอด', 732, 'great'], ['ดอกจิก', 731, 'clubs'], ['จิก', 730, 'clubs'], ['ประธานาธิบดี', 729, 'president'],
        ['คดี', 728, 'case'], ['ครั้ง', 727, 'times'], ['อาร์ต', 726, 'art'], ['อาร์ท', 725, 'art'],
        ['ตาย', 724, 'death'], ['ชาย', 723, 'men'], ['บุรุษ', 722, 'men'], ['ไวท์', 721, 'white'],
        ['เสรี', 720, 'free'], ['ดาวน์', 719, 'down'], ['แมน', 718, 'man'], ['เวอร์ชั่น', 717, 'version'],
        ['ราชา', 716, 'king'], ['คิง', 715, 'king'], ['ยาน', 714, 'ship'], ['วิจัย', 713, 'research'],
        ['ไซด์', 712, 'side'], ['ทราบ', 711, 'know'], ['นํ้า', 710, 'water'], ['ฟิลด์', 709, 'field'],
        ['ทุ่ง', 708, 'field'], ['ออสเตรเลีย', 707, 'australia'], ['วิดีโอ', 706, 'video'], ['สหภาพแรงงาน', 705, 'union'],
        ['สหภาพ', 704, 'union'], ['สั้นๆ', 703, 'short'], ['เตี้ย', 702, 'short'], ['บุตร', 701, 'son'],
        ['ลูกชาย', 700, 'son'], ['ฟู', 699, 'full'], ['เรด', 698, 'red'], ['กรม', 697, 'department'],
        ['แซน', 696, 'san'], ['เฮด', 695, 'head'], ['แทร็ค', 694, 'track'], ['แคนาดา', 693, 'canada'],
        ['เลเวล', 692, 'level'], ['สาย', 691, 'late']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — ฝึกพิมพ์สัมผัสฟรี (ออฟไลน์ 100%)',
    appTitle: 'Typing Studio',
    navLessons: 'บทเรียน', navWords: 'ฝึกพิมพ์คำ', navReports: 'รายงานผล', navOptions: 'ตั้งค่า',
    hoverHint: 'เลื่อนเมาส์ขึ้นเพื่อเปิดเมนู',
    speedLabel: 'ความเร็ว', speedUnit: 'ตัว/นาที', accuracyLabel: 'ความแม่นยำ', progressLabel: 'ความคืบหน้า',
    unlockedPrefix: 'ปลดล็อก', fullscreenEnter: '⛶ เต็มหน้าจอ', fullscreenExit: '✕ ออกจากเต็มจอ',
    pinIdle: '📌 ปักหมุด', pinActive: '📌 ปักหมุดแล้ว', lessonLabel: 'บทเรียน:', deckLabel: 'ชุดคำศัพท์:',
    customImportBtn: '＋ คำศัพท์เอง', toggleHands: 'มือช่วยพิมพ์', toggleZhEn: 'คำแปล EN',
    toggleSound: 'เสียง', soundVoice: 'เสียงอ่าน (TTS)', soundPiano: 'เปียโน', soundClick: 'เสียงคลิก',
    toggleProjector: 'ตัวอักษรใหญ่', toggleGamification: 'แรงจูงใจ', newLineBtn: 'บรรทัดใหม่',
    footerHintEn: '💡 {kb} — มองที่หน้าจอและวางนิ้วบนแป้นเหย้า (ฟ ห ก ด / ่ า ส ว)',
    nextKeyPrefix: 'แป้นถัดไป: ', useFingerPrefix: '→ ใช้นิ้ว: ', useFingerSuffix: '',
    lessonHudPrefix: 'บทที่ ', lessonHudSuffix: '', groupPrefix: 'ชุดที่ ', groupSuffix: '',
    weakHud: 'ฝึกแป้นที่พิมพ์ผิดบ่อย', reportsHud: 'รายงานผล', optionsHud: 'ตั้งค่า',
    repTotalKeys: 'จำนวนการกดทั้งหมด', repAvgSpeed: 'ความเร็วเฉลี่ย', repAvgAcc: 'ความแม่นยำเฉลี่ย',
    repHeatTitle: '🗺️ แผนที่ความชำนาญแป้นพิมพ์', repHeatDesc: 'ดูแป้นที่ชำนาญ (สีเขียว) และแป้นที่ต้องฝึกเพิ่ม (สีแดง)',
    repHeatMastered: 'ชำนาญแล้ว {n}', repHeatLegNone: 'ใหม่', repHeatLegGood: 'ดีมาก (≥95%)',
    repHeatLegMid: 'กำลังพัฒนา', repHeatLegWeak: 'ควรฝึกเพิ่ม',
    repWeakBtn: '🎯 ฝึกแป้นที่พิมพ์ผิดบ่อย', optTitle: 'ตั้งค่า', optKbLabel: 'แป้นพิมพ์สำหรับฝึก',
    optUiLangLabel: 'ภาษาหน้าจอ', optThemeTitle: 'ธีมถนอมสายตา',
    obTitle: '👋 ก้าวแรกสู่การพิมพ์สัมผัส (15 วินาที)', obSubtitle: 'มองที่หน้าจอแทนแป้นพิมพ์ตั้งแต่วันแรก:',
    obStepText: 'ใช้นิ้วชี้สัมผัสปุ่มนูนบนแป้น F (ด) และ J (่) แล้วกดทีละแป้น!',
    obLeftHint: 'นิ้วชี้ซ้าย', obRightHint: 'นิ้วชี้ขวา', obWaiting: 'กดแป้น F (ด) และ J (่) บนแป้นพิมพ์',
    obDone: '🎉 เยี่ยมมาก! วางนิ้วที่เหลือบนแป้นเหย้าแล้วเริ่มกันเลย!', obSkip: 'ข้าม',
    defaultUserName: 'ผู้เยี่ยมชม',
    fingers: { lp: 'นิ้วก้อยซ้าย', lr: 'นิ้วนางซ้าย', lm: 'นิ้วกลางซ้าย', li: 'นิ้วชี้ซ้าย', ri: 'นิ้วชี้ขวา', rm: 'นิ้วกลางขวา', rr: 'นิ้วนางขวา', rp: 'นิ้วก้อยขวา', thumb: 'นิ้วโป้ง', lthumb: 'นิ้วโป้งซ้าย', rthumb: 'นิ้วโป้งขวา' }
  }
});
