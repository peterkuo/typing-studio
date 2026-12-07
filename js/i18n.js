/**
 * ============================================================
 * 多語系介面架構 (UI Language 與 Practice Keyboard 完全分離)
 * 預設：zh-TW（繁體中文介面），可獨立搭配任何練習鍵盤（注音 / 英文 QWERTY / 未來日韓鍵盤）
 * ============================================================
 */

const UI_LANGUAGES = [
  { id: 'zh-TW', label: '繁體中文' },
  { id: 'en', label: 'English' }
];

const PRACTICE_KEYBOARDS = [
  { id: 'zhuyin',    labelZh: '🇹🇼 注音打字 (大千)', labelEn: '🇹🇼 Zhuyin (Daqian)' },
  { id: 'en_qwerty', labelZh: '🔤 英文打字 (QWERTY)', labelEn: '🔤 English (QWERTY)' }
];

const I18N = {
  'zh-TW': {
    appTitle: '全方位打字練習',
    navLessons: '課程練習',
    navWords: '詞彙實戰',
    navReports: '學習報告',
    navOptions: '設定',
    hoverHint: '滑鼠上移開啟設定',
    speedLabel: '速度',
    speedUnit: '鍵/分',
    accuracyLabel: '準確率',
    progressLabel: '進度',
    unlockedPrefix: '已解鎖',
    unlockedSuffix: '鍵',
    fullscreenEnter: '⛶ 全螢幕',
    fullscreenExit: '✕ 退出全螢幕',
    pinIdle: '📌 釘選',
    pinActive: '📌 已釘選',
    lessonLabel: '課程：',
    weakBadge: '弱點特訓中',
    freqModeLabel: '抽題機率：',
    freqZipf: '依真實詞頻機率抽選 (預設)',
    freqUniform: '完全均等亂數',
    freqRare: '進階中低頻加強',
    rangeAll: '完整 3,000 詞庫',
    range500: '前 500 核心基礎詞',
    range1500: '前 1,500 常用詞',
    rangeTail: '第 1,001 名後進階詞',
    customImportBtn: '＋ 自訂詞庫',
    toggleHands: '浮動手形',
    toggleEnLegends: '英文鍵位',
    toggleZhEn: '英文釋義',
    toggleEnZh: '中文釋義',
    toggleSound: '音效',
    toggleProjector: '大字體',
    newLineBtn: '換一行',
    soundVoice: '按鍵語音',
    soundPiano: '琴鍵音階',
    soundClick: '敲擊音',
    footerHintZh: '💡 直接偵測實體鍵位，建議切換至「英數輸入模式」以避免系統選字框干擾',
    footerHintEn: '💡 英文打字模式（中文介面）：直接依實體鍵位練習，建議關閉中文輸入法',
    nextKeyPrefix: '下一個按鍵：',
    useFingerPrefix: '→ 請使用「',
    useFingerSuffix: '」',
    spaceLabelZhFull: '空白鍵 / 一聲 (SPACE)',
    spaceLabelZhPure: '空白鍵 / 一聲',
    spaceLabelEn: '空白鍵 (SPACE)',
    newKeysPrefix: '本課新增：',
    weakKeysPrefix: '特訓鍵：',
    allKeysReviewZh: '全 41 鍵綜合隨機練習',
    allKeysReviewEn: '綜合隨機練習',
    lessonHudPrefix: '第 ',
    lessonHudSuffix: ' 課',
    wordsHudZh: '中文詞彙',
    wordsHudEn: '英文單字',
    groupPrefix: '第 ',
    groupSuffix: ' 組',
    weakHud: '弱點特訓',
    reportsHud: '學習報告',
    optionsHud: '系統設定',
    kbLabel: '練習鍵盤：',
    uiLangLabel: '介面語言：',
    fingers: {
      lp: '左手小指', lr: '左手無名指', lm: '左手中指', li: '左手食指',
      ri: '右手食指', rm: '右手中指', rr: '右手無名指', rp: '右手小指',
      thumb: '大拇指', lthumb: '左手大拇指', rthumb: '右手大拇指'
    }
  },
  'en': {
    appTitle: 'Typing Studio',
    navLessons: 'Lessons',
    navWords: 'Words',
    navReports: 'Reports',
    navOptions: 'Options',
    hoverHint: 'Hover top for settings',
    speedLabel: 'Speed',
    speedUnit: 'KPM',
    accuracyLabel: 'Acc',
    progressLabel: 'Drill',
    unlockedPrefix: 'Unlocked',
    unlockedSuffix: 'keys',
    fullscreenEnter: '⛶ Fullscreen',
    fullscreenExit: '✕ Exit Fullscreen',
    pinIdle: '📌 Pin',
    pinActive: '📌 Pinned',
    lessonLabel: 'Lesson:',
    weakBadge: 'Weak Keys Drill',
    freqModeLabel: 'Sampling:',
    freqZipf: 'Real Frequency Weighted',
    freqUniform: 'Uniform Random',
    freqRare: 'Advanced / Lower Freq',
    rangeAll: 'All 3,000 Words',
    range500: 'Top 500 Core Words',
    range1500: 'Top 1,500 Common',
    rangeTail: 'Rank 1,001+ Advanced',
    customImportBtn: '+ Import Words',
    toggleHands: 'Hands',
    toggleEnLegends: 'EN Legends',
    toggleZhEn: 'EN Gloss',
    toggleEnZh: 'ZH Gloss',
    toggleSound: 'Sound',
    toggleProjector: 'Large Font',
    newLineBtn: 'New Line',
    soundVoice: 'Voice TTS',
    soundPiano: 'Piano Scale',
    soundClick: 'Key Click',
    footerHintZh: '💡 Reads physical keycodes directly — switch OS input to English to avoid IME popups',
    footerHintEn: '💡 English QWERTY Practice — switch OS input to English for smooth keystroke detection',
    nextKeyPrefix: 'Next key: ',
    useFingerPrefix: '→ Use "',
    useFingerSuffix: '"',
    spaceLabelZhFull: 'SPACE (1st Tone)',
    spaceLabelZhPure: 'Space / 1st Tone',
    spaceLabelEn: 'SPACE',
    newKeysPrefix: 'New keys: ',
    weakKeysPrefix: 'Weak keys: ',
    allKeysReviewZh: 'All 41 keys mixed drill',
    allKeysReviewEn: 'Mixed review drill',
    lessonHudPrefix: 'Lesson ',
    lessonHudSuffix: '',
    wordsHudZh: 'Zhuyin Words',
    wordsHudEn: 'English Words',
    groupPrefix: 'Set ',
    groupSuffix: '',
    weakHud: 'Weak Drill',
    reportsHud: 'Reports',
    optionsHud: 'Options',
    kbLabel: 'Keyboard:',
    uiLangLabel: 'UI Lang:',
    fingers: {
      lp: 'Left Pinky', lr: 'Left Ring', lm: 'Left Middle', li: 'Left Index',
      ri: 'Right Index', rm: 'Right Middle', rr: 'Right Ring', rp: 'Right Pinky',
      thumb: 'Thumb', lthumb: 'Left Thumb', rthumb: 'Right Thumb'
    }
  }
};

function t(key) {
  const lang = (typeof state !== 'undefined' && state.options && state.options.uiLang) || 'zh-TW';
  const dict = I18N[lang] || I18N['zh-TW'];
  return dict[key] !== undefined ? dict[key] : (I18N['zh-TW'][key] || key);
}

function getFingerNameLocalized(zone) {
  const lang = (typeof state !== 'undefined' && state.options && state.options.uiLang) || 'zh-TW';
  const dict = I18N[lang] || I18N['zh-TW'];
  return (dict.fingers && dict.fingers[zone]) || ZONE_LABELS[zone] || '';
}
