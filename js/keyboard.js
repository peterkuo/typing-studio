/**
 * ============================================================
 * 大千注音鍵盤 (41 鍵)、漸進式 9 課定義、基準鍵對齊浮動雙手與動態指法連線
 * ============================================================
 */

const KEY_ROWS = [
  // Row 1: 數字排
  [
    { code: 'Digit1', zh: 'ㄅ', en: '1', finger: '左手小指', zone: 'lp' },
    { code: 'Digit2', zh: 'ㄉ', en: '2', finger: '左手無名指', zone: 'lr' },
    { code: 'Digit3', zh: 'ˇ', en: '3', finger: '左手中指', zone: 'lm' },
    { code: 'Digit4', zh: 'ˋ', en: '4', finger: '左手食指', zone: 'li' },
    { code: 'Digit5', zh: 'ㄓ', en: '5', finger: '左手食指', zone: 'li' },
    { code: 'Digit6', zh: 'ˊ', en: '6', finger: '右手食指', zone: 'ri' },
    { code: 'Digit7', zh: '˙', en: '7', finger: '右手食指', zone: 'ri' },
    { code: 'Digit8', zh: 'ㄚ', en: '8', finger: '右手中指', zone: 'rm' },
    { code: 'Digit9', zh: 'ㄞ', en: '9', finger: '右手無名指', zone: 'rr' },
    { code: 'Digit0', zh: 'ㄢ', en: '0', finger: '右手小指', zone: 'rp' },
    { code: 'Minus',  zh: 'ㄦ', en: '-', finger: '右手小指', zone: 'rp' },
    { code: 'Equal',  zh: '=',  en: '=', finger: '右手小指', zone: 'rp', optional: true }
  ],
  // Row 2: 上排
  [
    { code: 'KeyQ', zh: 'ㄆ', en: 'Q', finger: '左手小指', zone: 'lp' },
    { code: 'KeyW', zh: 'ㄊ', en: 'W', finger: '左手無名指', zone: 'lr' },
    { code: 'KeyE', zh: 'ㄍ', en: 'E', finger: '左手中指', zone: 'lm' },
    { code: 'KeyR', zh: 'ㄐ', en: 'R', finger: '左手食指', zone: 'li' },
    { code: 'KeyT', zh: 'ㄔ', en: 'T', finger: '左手食指', zone: 'li' },
    { code: 'KeyY', zh: 'ㄗ', en: 'Y', finger: '右手食指', zone: 'ri' },
    { code: 'KeyU', zh: 'ㄧ', en: 'U', finger: '右手食指', zone: 'ri' },
    { code: 'KeyI', zh: 'ㄛ', en: 'I', finger: '右手中指', zone: 'rm' },
    { code: 'KeyO', zh: 'ㄟ', en: 'O', finger: '右手無名指', zone: 'rr' },
    { code: 'KeyP', zh: 'ㄣ', en: 'P', finger: '右手小指', zone: 'rp' },
    { code: 'BracketLeft',  zh: '[', en: '[', finger: '右手小指', zone: 'rp', optional: true },
    { code: 'BracketRight', zh: ']', en: ']', finger: '右手小指', zone: 'rp', optional: true }
  ],
  // Row 3: 基準排
  [
    { code: 'KeyA', zh: 'ㄇ', en: 'A', finger: '左手小指', zone: 'lp' },
    { code: 'KeyS', zh: 'ㄋ', en: 'S', finger: '左手無名指', zone: 'lr' },
    { code: 'KeyD', zh: 'ㄎ', en: 'D', finger: '左手中指', zone: 'lm' },
    { code: 'KeyF', zh: 'ㄑ', en: 'F', finger: '左手食指', zone: 'li', home: true },
    { code: 'KeyG', zh: 'ㄕ', en: 'G', finger: '左手食指', zone: 'li' },
    { code: 'KeyH', zh: 'ㄘ', en: 'H', finger: '右手食指', zone: 'ri' },
    { code: 'KeyJ', zh: 'ㄨ', en: 'J', finger: '右手食指', zone: 'ri', home: true },
    { code: 'KeyK', zh: 'ㄜ', en: 'K', finger: '右手中指', zone: 'rm' },
    { code: 'KeyL', zh: 'ㄠ', en: 'L', finger: '右手無名指', zone: 'rr' },
    { code: 'Semicolon', zh: 'ㄤ', en: ';', finger: '右手小指', zone: 'rp' },
    { code: 'Quote', zh: '\'', en: '\'', finger: '右手小指', zone: 'rp', optional: true }
  ],
  // Row 4: 下排
  [
    { code: 'KeyZ', zh: 'ㄈ', en: 'Z', finger: '左手小指', zone: 'lp' },
    { code: 'KeyX', zh: 'ㄌ', en: 'X', finger: '左手無名指', zone: 'lr' },
    { code: 'KeyC', zh: 'ㄏ', en: 'C', finger: '左手中指', zone: 'lm' },
    { code: 'KeyV', zh: 'ㄒ', en: 'V', finger: '左手食指', zone: 'li' },
    { code: 'KeyB', zh: 'ㄖ', en: 'B', finger: '左手食指', zone: 'li' },
    { code: 'KeyN', zh: 'ㄙ', en: 'N', finger: '右手食指', zone: 'ri' },
    { code: 'KeyM', zh: 'ㄩ', en: 'M', finger: '右手食指', zone: 'ri' },
    { code: 'Comma', zh: 'ㄝ', en: ',', finger: '右手中指', zone: 'rm' },
    { code: 'Period', zh: 'ㄡ', en: '.', finger: '右手無名指', zone: 'rr' },
    { code: 'Slash', zh: 'ㄥ', en: '/', finger: '右手小指', zone: 'rp' }
  ],
  // Row 5: 空白鍵
  [
    { code: 'Space', zh: '␣', en: 'SPACE', label: 'SPACE (一聲 / 空格)', finger: '大拇指', zone: 'thumb', wide: true }
  ]
];

const CODE_TO_KEY = {};
const ZH_TO_CODE = {};
const EN_CHAR_TO_CODE = {};
KEY_ROWS.flat().forEach(k => {
  CODE_TO_KEY[k.code] = k;
  ZH_TO_CODE[k.zh] = k.code;
  if (k.code === 'Space') {
    EN_CHAR_TO_CODE[' '] = 'Space';
  } else {
    EN_CHAR_TO_CODE[k.en.toLowerCase()] = k.code;
  }
});
ZH_TO_CODE[' '] = 'Space';

// 功能鍵指法定義（支援鍵帽指法分色、浮動手形連線與設定頁自訂慣用手指）
const FUNC_KEYS = {
  ShiftLeft:  { code: 'ShiftLeft',  zh: '⇧', en: 'L-SHIFT', label: 'Left Shift (⇧)',  finger: '左手小指', zone: 'lp', isFunc: true },
  ShiftRight: { code: 'ShiftRight', zh: '⇧', en: 'R-SHIFT', label: 'Right Shift (⇧)', finger: '右手小指', zone: 'rp', isFunc: true },
  Backspace:  { code: 'Backspace',  zh: '⌫', en: 'BACK',    label: 'Backspace (⌫)',   finger: '右手小指', zone: 'rp', isFunc: true },
  Enter:      { code: 'Enter',      zh: '↵', en: 'ENTER',   label: 'Enter (↵)',       finger: '右手小指', zone: 'rp', isFunc: true }
};
Object.values(FUNC_KEYS).forEach(fk => {
  CODE_TO_KEY[fk.code] = fk;
});

// 護眼與鮮明雙兼顧的鍵盤指法分區色盤（確保深色／淺色／高對比／色覺友善皆一眼看清手指分區）
const ZONE_PALETTES = {
  light: {
    lp:    { bg: '#fde68a', border: 'rgba(217, 119, 6, 0.52)',  text: '#1e293b' },
    lr:    { bg: '#bfdbfe', border: 'rgba(37, 99, 235, 0.48)',  text: '#1e293b' },
    lm:    { bg: '#99f6e4', border: 'rgba(13, 148, 136, 0.48)', text: '#1e293b' },
    li:    { bg: '#bbf7d0', border: 'rgba(22, 163, 74, 0.50)',  text: '#1e293b' },
    ri:    { bg: '#fecdd3', border: 'rgba(225, 29, 72, 0.48)',  text: '#1e293b' },
    rm:    { bg: '#99f6e4', border: 'rgba(13, 148, 136, 0.48)', text: '#1e293b' },
    rr:    { bg: '#bfdbfe', border: 'rgba(37, 99, 235, 0.48)',  text: '#1e293b' },
    rp:    { bg: '#e9d5ff', border: 'rgba(147, 51, 234, 0.48)', text: '#1e293b' },
    thumb:  { bg: '#e2e8f0', border: 'rgba(100, 116, 139, 0.52)', text: '#334155' },
    lthumb: { bg: '#e2e8f0', border: 'rgba(100, 116, 139, 0.52)', text: '#334155' },
    rthumb: { bg: '#e2e8f0', border: 'rgba(100, 116, 139, 0.52)', text: '#334155' },
    locked: { bg: '#cbd5e1', border: 'rgba(148, 163, 184, 0.42)', text: '#94a3b8' }
  },
  dark: {
    lp:    { bg: '#4d3a12', border: 'rgba(251, 191, 36, 0.62)', text: '#fef3c7' },
    lr:    { bg: '#163558', border: 'rgba(96, 165, 250, 0.62)', text: '#dbeafe' },
    lm:    { bg: '#0f4240', border: 'rgba(45, 212, 191, 0.62)', text: '#ccfbf1' },
    li:    { bg: '#12472b', border: 'rgba(74, 222, 128, 0.62)', text: '#dcfce7' },
    ri:    { bg: '#541b2c', border: 'rgba(251, 113, 133, 0.65)', text: '#ffe4e6' },
    rm:    { bg: '#0f4240', border: 'rgba(45, 212, 191, 0.62)', text: '#ccfbf1' },
    rr:    { bg: '#163558', border: 'rgba(96, 165, 250, 0.62)', text: '#dbeafe' },
    rp:    { bg: '#3c1f57', border: 'rgba(192, 132, 252, 0.62)', text: '#f3e8ff' },
    thumb:  { bg: '#253348', border: 'rgba(148, 163, 184, 0.55)', text: '#e2e8f0' },
    lthumb: { bg: '#253348', border: 'rgba(148, 163, 184, 0.55)', text: '#e2e8f0' },
    rthumb: { bg: '#253348', border: 'rgba(148, 163, 184, 0.55)', text: '#e2e8f0' },
    locked: { bg: '#182234', border: 'rgba(71, 85, 105, 0.45)',  text: '#475569' }
  },
  hc_dark: {
    lp:    { bg: '#2a2200', border: '#ffea00', text: '#fff59d' },
    lr:    { bg: '#00243d', border: '#38bdf8', text: '#e0f2fe' },
    lm:    { bg: '#002c26', border: '#2dd4bf', text: '#ccfbf1' },
    li:    { bg: '#063014', border: '#4ade80', text: '#dcfce7' },
    ri:    { bg: '#380920', border: '#ff79c6', text: '#fce7f3' },
    rm:    { bg: '#002c26', border: '#2dd4bf', text: '#ccfbf1' },
    rr:    { bg: '#00243d', border: '#38bdf8', text: '#e0f2fe' },
    rp:    { bg: '#260d42', border: '#c084fc', text: '#f3e8ff' },
    thumb:  { bg: '#1a1a1a', border: '#ffea00', text: '#ffea00' },
    lthumb: { bg: '#1a1a1a', border: '#ffea00', text: '#ffea00' },
    rthumb: { bg: '#1a1a1a', border: '#ffea00', text: '#ffea00' },
    locked: { bg: '#080808', border: '#444444', text: '#666666' }
  },
  hc_light: {
    /* 鮮明淺色高對比：保留純白底＋純黑字，並給每個手指分區清楚飽滿的色塊與黑框 */
    lp:    { bg: '#fcd34d', border: '#000000', text: '#000000' },
    lr:    { bg: '#93c5fd', border: '#000000', text: '#000000' },
    lm:    { bg: '#5eead4', border: '#000000', text: '#000000' },
    li:    { bg: '#86efac', border: '#000000', text: '#000000' },
    ri:    { bg: '#fda4af', border: '#000000', text: '#000000' },
    rm:    { bg: '#5eead4', border: '#000000', text: '#000000' },
    rr:    { bg: '#93c5fd', border: '#000000', text: '#000000' },
    rp:    { bg: '#d8b4fe', border: '#000000', text: '#000000' },
    thumb:  { bg: '#e5e7eb', border: '#000000', text: '#000000' },
    lthumb: { bg: '#e5e7eb', border: '#000000', text: '#000000' },
    rthumb: { bg: '#e5e7eb', border: '#000000', text: '#000000' },
    locked: { bg: '#f3f4f6', border: '#9ca3af', text: '#6b7280' }
  },
  colorblind: {
    // WCAG 1.4.1 AAA: Okabe-Ito 色覺友善 + 相鄰手指「明暗交錯」階梯（紅綠／藍黃／全色盲皆 100% 可辨識）
    lp:    { bg: '#fdba74', border: '#9a3412', text: '#0f172a' },
    lr:    { bg: '#f0f9ff', border: '#0284c7', text: '#0f172a' },
    lm:    { bg: '#1d4ed8', border: '#0f172a', text: '#ffffff' },
    li:    { bg: '#fef08a', border: '#a16207', text: '#0f172a' },
    ri:    { bg: '#9d174d', border: '#500724', text: '#ffffff' },
    rm:    { bg: '#f0f9ff', border: '#0284c7', text: '#0f172a' },
    rr:    { bg: '#1d4ed8', border: '#0f172a', text: '#ffffff' },
    rp:    { bg: '#fed7aa', border: '#c2410c', text: '#0f172a' },
    thumb:  { bg: '#e2e8f0', border: '#334155', text: '#0f172a' },
    lthumb: { bg: '#e2e8f0', border: '#334155', text: '#0f172a' },
    rthumb: { bg: '#e2e8f0', border: '#334155', text: '#0f172a' },
    locked: { bg: '#cbd5e1', border: '#94a3b8', text: '#64748b' }
  }
};

const ZONE_ACCENT = {
  lp:     { stroke: '#d97706', fill: 'rgba(245, 158, 11, 0.34)', pillBg: 'rgba(217, 119, 6, 0.14)', pillText: '#b45309', darkText: '#fcd34d' },
  lr:     { stroke: '#2563eb', fill: 'rgba(59, 130, 246, 0.32)', pillBg: 'rgba(37, 99, 235, 0.14)', pillText: '#1d4ed8', darkText: '#93c5fd' },
  lm:     { stroke: '#0d9488', fill: 'rgba(20, 184, 166, 0.32)', pillBg: 'rgba(13, 148, 136, 0.14)', pillText: '#0f766e', darkText: '#5eead4' },
  li:     { stroke: '#16a34a', fill: 'rgba(34, 197, 94, 0.32)',  pillBg: 'rgba(22, 163, 74, 0.14)', pillText: '#15803d', darkText: '#86efac' },
  ri:     { stroke: '#e11d48', fill: 'rgba(244, 63, 94, 0.30)',  pillBg: 'rgba(225, 29, 72, 0.13)', pillText: '#be123c', darkText: '#fda4af' },
  rm:     { stroke: '#0d9488', fill: 'rgba(20, 184, 166, 0.32)', pillBg: 'rgba(13, 148, 136, 0.14)', pillText: '#0f766e', darkText: '#5eead4' },
  rr:     { stroke: '#2563eb', fill: 'rgba(59, 130, 246, 0.32)', pillBg: 'rgba(37, 99, 235, 0.14)', pillText: '#1d4ed8', darkText: '#93c5fd' },
  rp:     { stroke: '#9333ea', fill: 'rgba(168, 85, 247, 0.32)', pillBg: 'rgba(147, 51, 234, 0.14)', pillText: '#7e22ce', darkText: '#d8b4fe' },
  thumb:  { stroke: '#ea580c', fill: 'rgba(249, 115, 22, 0.32)', pillBg: 'rgba(234, 88, 12, 0.14)', pillText: '#c2410c', darkText: '#fdba74' },
  lthumb: { stroke: '#ea580c', fill: 'rgba(249, 115, 22, 0.32)', pillBg: 'rgba(234, 88, 12, 0.14)', pillText: '#c2410c', darkText: '#fdba74' },
  rthumb: { stroke: '#ea580c', fill: 'rgba(249, 115, 22, 0.32)', pillBg: 'rgba(234, 88, 12, 0.14)', pillText: '#c2410c', darkText: '#fdba74' }
};

const ZONE_LABELS = {
  lp: '左手小指',
  lr: '左手無名指',
  lm: '左手中指',
  li: '左手食指',
  ri: '右手食指',
  rm: '右手中指',
  rr: '右手無名指',
  rp: '右手小指',
  thumb: '大拇指',
  lthumb: '左手大拇指',
  rthumb: '右手大拇指'
};

// 常用差異鍵位分組（逐鍵快速微調，不強迫整包套用）
const FINGER_QUICK_GROUPS = {
  common: [
    { code: 'KeyC',   label: 'ㄏ (C)',     choices: [{ zone: 'lm', text: '左手中指（標準）' }, { zone: 'li', text: '左手食指' }] },
    { code: 'Digit6', label: 'ˊ (6)',     choices: [{ zone: 'ri', text: '右手食指（標準）' }, { zone: 'li', text: '左手食指' }] },
    { code: 'KeyB',   label: 'ㄖ (B)',     choices: [{ zone: 'li', text: '左手食指（標準）' }, { zone: 'ri', text: '右手食指' }] },
    { code: 'Space',  label: '一聲 (SPACE)', choices: [{ zone: 'thumb', text: '雙手大拇指（標準）' }, { zone: 'rthumb', text: '固定右手大拇指' }, { zone: 'lthumb', text: '固定左手大拇指' }] },
    { code: 'KeyZ',   label: 'ㄈ (Z)',     choices: [{ zone: 'lp', text: '左手小指（標準）' }, { zone: 'lr', text: '左手無名指' }] },
    { code: 'KeyX',   label: 'ㄌ (X)',     choices: [{ zone: 'lr', text: '左手無名指（標準）' }, { zone: 'lm', text: '左手中指' }] },
    { code: 'Digit1', label: 'ㄅ (1)',     choices: [{ zone: 'lp', text: '左手小指（標準）' }, { zone: 'lr', text: '左手無名指' }] },
    { code: 'Digit0', label: 'ㄢ (0)',     choices: [{ zone: 'rp', text: '右手小指（標準）' }, { zone: 'rr', text: '右手無名指' }] },
    { code: 'Minus',  label: 'ㄦ (-)',     choices: [{ zone: 'rp', text: '右手小指（標準）' }, { zone: 'rr', text: '右手無名指' }] }
  ],
  largeHand: [
    { code: 'Digit4', label: 'ˋ (4)',     choices: [{ zone: 'li', text: '左手食指（標準）' }, { zone: 'lm', text: '左手中指' }] },
    { code: 'Digit3', label: 'ˇ (3)',     choices: [{ zone: 'lm', text: '左手中指（標準）' }, { zone: 'lr', text: '左手無名指' }] },
    { code: 'Digit7', label: '˙ (7)',     choices: [{ zone: 'ri', text: '右手食指（標準）' }, { zone: 'rm', text: '右手中指' }] },
    { code: 'Digit9', label: 'ㄞ (9)',     choices: [{ zone: 'rr', text: '右手無名指（標準）' }, { zone: 'rm', text: '右手中指' }] },
    { code: 'KeyQ',   label: 'ㄆ (Q)',     choices: [{ zone: 'lp', text: '左手小指（標準）' }, { zone: 'lr', text: '左手無名指' }] },
    { code: 'KeyP',   label: 'ㄣ (P)',     choices: [{ zone: 'rp', text: '右手小指（標準）' }, { zone: 'rr', text: '右手無名指' }] },
    { code: 'Slash',  label: 'ㄥ (/)',     choices: [{ zone: 'rp', text: '右手小指（標準）' }, { zone: 'rr', text: '右手無名指' }] },
    { code: 'KeyN',   label: 'ㄙ (N)',     choices: [{ zone: 'ri', text: '右手食指（標準）' }, { zone: 'li', text: '左手食指' }] }
  ]
};

const ALL_FINGER_CHOICES = [
  'lp', 'lr', 'lm', 'li', 'lthumb', 'rthumb', 'ri', 'rm', 'rr', 'rp'
];

function getEffectiveKeyInfo(code, fingerOverrides) {
  const base = CODE_TO_KEY[code];
  if (!base) return null;
  const overrideZone = fingerOverrides && fingerOverrides[code];
  if (!overrideZone || !ZONE_LABELS[overrideZone]) return base;
  return {
    ...base,
    zone: overrideZone,
    finger: ZONE_LABELS[overrideZone]
  };
}

const KEYBOARD_LAYOUTS = [
  { id: 'zhuyin',    flag: '🇹🇼', nativeLabel: '注音 (大千)', short: '🇹🇼 注音' },
  { id: 'en_qwerty', flag: '🔤', nativeLabel: 'QWERTY',      short: '🔤 QWERTY' },
  { id: 'ja_romaji', flag: '🇯🇵', nativeLabel: 'ローマ字',     short: '🇯🇵 ローマ字' },
  { id: 'ko_2set',   flag: '🇰🇷', nativeLabel: '한글 두벌식',  short: '🇰🇷 한글' },
  { id: 'es_qwerty', flag: '🇪🇸', nativeLabel: 'Español (Ñ)', short: '🇪🇸 Español' }
];

const LESSONS_BY_LAYOUT = {
  zhuyin: [
    { id: 1, titleKey: 'zh_l1', title: '第 1 課：基準排指法 (ㄇㄋㄎㄑ ㄨㄜㄠㄤ)', titleEn: 'Lesson 1: Home Row (ㄇㄋㄎㄑ ㄨㄜㄠㄤ)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, titleKey: 'zh_l2', title: '第 2 課：中段與上排食指 (ㄕㄘ ㄐㄔㄗㄧ)', titleEn: 'Lesson 2: Center & Top Index (ㄕㄘ ㄐㄔㄗㄧ)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, titleKey: 'zh_l3', title: '第 3 課：上排左右翼 (ㄆㄊㄍ ㄛㄟㄣ)', titleEn: 'Lesson 3: Top Row Outer (ㄆㄊㄍ ㄛㄟㄣ)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, titleKey: 'zh_l4', title: '第 4 課：下排左半與中段 (ㄈㄌㄏㄒㄖㄙ)', titleEn: 'Lesson 4: Bottom Left & Center (ㄈㄌㄏㄒㄖㄙ)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, titleKey: 'zh_l5', title: '第 5 課：下排右半 (ㄩㄝㄡㄥ)', titleEn: 'Lesson 5: Bottom Right (ㄩㄝㄡㄥ)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, titleKey: 'zh_l6', title: '第 6 課：數字排聲韻母一 (ㄅㄉㄓㄚ)', titleEn: 'Lesson 6: Number Row I (ㄅㄉㄓㄚ)', newKeys: ['Digit1', 'Digit2', 'Digit5', 'Digit8'] },
    { id: 7, titleKey: 'zh_l7', title: '第 7 課：數字排聲韻母二 (ㄞㄢㄦ)', titleEn: 'Lesson 7: Number Row II (ㄞㄢㄦ)', newKeys: ['Digit9', 'Digit0', 'Minus'] },
    { id: 8, titleKey: 'zh_l8', title: '第 8 課：四聲與輕聲調鍵 (ˇˋˊ˙)', titleEn: 'Lesson 8: Tone Keys (ˇˋˊ˙)', newKeys: ['Digit3', 'Digit4', 'Digit6', 'Digit7'] },
    { id: 9, titleKey: 'zh_l9', title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', newKeys: [] },
    { id: 10, titleKey: 'zh_l10', title: '第 10 課：注音音節拼合過渡 (聲母＋介音＋韻母＋聲調)', titleEn: 'Lesson 10: Zhuyin Syllable Blending (Initial + Medial + Final + Tone)', newKeys: [], isSyllableBridge: true }
  ],
  en_qwerty: [
    { id: 1, titleKey: 'en_l1', title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, titleKey: 'en_l2', title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, titleKey: 'en_l3', title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, titleKey: 'en_l4', title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left & Center (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, titleKey: 'en_l5', title: '第 5 課：下排右半與標點 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, titleKey: 'en_l6', title: '第 6 課：26 英文字母綜合複習', titleEn: 'Lesson 6: All 26 Letters Review', newKeys: [] },
    { id: 7, titleKey: 'en_l7', title: '第 7 課：數字排左半 (1 2 3 4 5)', titleEn: 'Lesson 7: Number Row Left (1 2 3 4 5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, titleKey: 'en_l8', title: '第 8 課：數字排右半 (6 7 8 9 0 -)', titleEn: 'Lesson 8: Number Row Right (6 7 8 9 0 -)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, titleKey: 'en_l9', title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', newKeys: [] }
  ],
  ja_romaji: [
    { id: 1, titleKey: 'ja_l1', title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', titleJa: '第1課：ホームポジション (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, titleKey: 'ja_l2', title: '第 2 課：日語五母音 (A I U E O あいうえお)', titleEn: 'Lesson 2: 5 Vowels (A I U E O)', titleJa: '第2課：母音 あいうえお (A I U E O)', newKeys: ['KeyI', 'KeyU', 'KeyE', 'KeyO'] },
    { id: 3, titleKey: 'ja_l3', title: '第 3 課：清音高頻子音 (T G H R Y)', titleEn: 'Lesson 3: Core Consonants (T G H R Y)', titleJa: '第3課：基本子音 た・は・ら・や行 (T G H R Y)', newKeys: ['KeyT', 'KeyG', 'KeyH', 'KeyR', 'KeyY'] },
    { id: 4, titleKey: 'ja_l4', title: '第 4 課：な・ま・わ・ぱ行 (N M W P)', titleEn: 'Lesson 4: N / M / W / P Rows', titleJa: '第4課：な・ま・わ・ぱ行 (N M W P)', newKeys: ['KeyN', 'KeyM', 'KeyW', 'KeyP'] },
    { id: 5, titleKey: 'ja_l5', title: '第 5 課：濁音與其餘字母 (Z B V C Q X)', titleEn: 'Lesson 5: Voiced & Remaining Letters (Z B V C Q X)', titleJa: '第5課：濁音・残りアルファベット (Z B V C Q X)', newKeys: ['KeyZ', 'KeyB', 'KeyV', 'KeyC', 'KeyQ', 'KeyX'] },
    { id: 6, titleKey: 'ja_l6', title: '第 6 課：長音符號「ー」與標點 (- , . /)', titleEn: 'Lesson 6: Long Vowel ー & Punctuation (- , . /)', titleJa: '第6課：長音「ー」と句読点 (- , . /)', newKeys: ['Minus', 'Comma', 'Period', 'Slash'] },
    { id: 7, titleKey: 'ja_l7', title: '第 7 課：羅馬字全字母綜合複習', titleEn: 'Lesson 7: All Romaji Letters Review', titleJa: '第7課：ローマ字 全アルファベット復習', newKeys: [] },
    { id: 8, titleKey: 'ja_l8', title: '第 8 課：數字排 (1 2 3 4 5 6 7 8 9 0)', titleEn: 'Lesson 8: Number Row (1–0)', titleJa: '第8課：数字キー (1 2 3 4 5 6 7 8 9 0)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0'] },
    { id: 9, titleKey: 'ja_l9', title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleJa: '第9課：全41キー総合チャレンジ', newKeys: [] }
  ],
  ko_2set: [
    { id: 1, titleKey: 'ko_l1', title: '第 1 課：基準排指法 (ㅁㄴㅇㄹ ㅓㅏㅣ)', titleEn: 'Lesson 1: Home Row (ㅁㄴㅇㄹ ㅓㅏㅣ)', titleJa: '第1課：ホームポジション (ㅁㄴㅇㄹ ㅓㅏㅣ)', titleKo: '1단계: 기본 자리 (ㅁㄴㅇㄹ ㅓㅏㅣ)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL'] },
    { id: 2, titleKey: 'ko_l2', title: '第 2 課：中段食指 (ㅎ ㅗ)', titleEn: 'Lesson 2: Center Index (ㅎ ㅗ)', titleJa: '第2課：中央人差し指 (ㅎ ㅗ)', titleKo: '2단계: 가운데 자리 (ㅎ ㅗ)', newKeys: ['KeyG', 'KeyH'] },
    { id: 3, titleKey: 'ko_l3', title: '第 3 課：上排左手子音 (ㅂㅈㄷㄱㅅ)', titleEn: 'Lesson 3: Top Left Consonants (ㅂㅈㄷㄱㅅ)', titleJa: '第3課：上段左手の子音 (ㅂㅈㄷㄱㅅ)', titleKo: '3단계: 윗줄 왼손 자음 (ㅂㅈㄷㄱㅅ)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT'] },
    { id: 4, titleKey: 'ko_l4', title: '第 4 課：上排右手母音 (ㅛㅕㅑㅐㅔ)', titleEn: 'Lesson 4: Top Right Vowels (ㅛㅕㅑㅐㅔ)', titleJa: '第4課：上段右手の母音 (ㅛㅕㅑㅐㅔ)', titleKo: '4단계: 윗줄 오른손 모음 (ㅛㅕㅑㅐㅔ)', newKeys: ['KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 5, titleKey: 'ko_l5', title: '第 5 課：下排左手子音 (ㅋㅌㅊㅍ)', titleEn: 'Lesson 5: Bottom Left Consonants (ㅋㅌㅊㅍ)', titleJa: '第5課：下段左手の子音 (ㅋㅌㅊㅍ)', titleKo: '5단계: 아랫줄 왼손 자음 (ㅋㅌㅊㅍ)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV'] },
    { id: 6, titleKey: 'ko_l6', title: '第 6 課：下排右手母音 (ㅠㅜㅡ)', titleEn: 'Lesson 6: Bottom Right Vowels (ㅠㅜㅡ)', titleJa: '第6課：下段右手の母音 (ㅠㅜㅡ)', titleKo: '6단계: 아랫줄 오른손 모음 (ㅠㅜㅡ)', newKeys: ['KeyB', 'KeyN', 'KeyM'] },
    { id: 7, titleKey: 'ko_l7', title: '第 7 課：韓文 26 字母綜合複習', titleEn: 'Lesson 7: All 26 Hangul Keys Review', titleJa: '第7課：ハングル26キー総復習', titleKo: '7단계: 한글 26자 종합 연습', newKeys: [] },
    { id: 8, titleKey: 'ko_l8', title: '第 8 課：數字排 (1 2 3 4 5 6 7 8 9 0)', titleEn: 'Lesson 8: Number Row (1–0)', titleJa: '第8課：数字キー (1–0)', titleKo: '8단계: 숫자 자리 (1–0)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0'] },
    { id: 9, titleKey: 'ko_l9', title: '第 9 課：全鍵位綜合挑戰', titleEn: 'Lesson 9: All Keys Challenge', titleJa: '第9課：全キー総合チャレンジ', titleKo: '9단계: 전체 자리 종합 도전', newKeys: [] }
  ],
  es_qwerty: [
    { id: 1, titleKey: 'es_l1', title: '第 1 課：基準排指法 (A S D F J K L Ñ)', titleEn: 'Lesson 1: Home Row (A S D F J K L Ñ)', titleJa: '第1課：ホームポジション (A S D F J K L Ñ)', titleKo: '1단계: 기본 자리 (A S D F J K L Ñ)', titleEs: 'Lección 1: Fila guía (A S D F J K L Ñ)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, titleKey: 'es_l2', title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleJa: '第2課：中央と上段人差し指 (G H R T Y U)', titleKo: '2단계: 중앙과 윗줄 검지 (G H R T Y U)', titleEs: 'Lección 2: Centro e índice superior (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, titleKey: 'es_l3', title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleJa: '第3課：上段左右 (Q W E I O P)', titleKo: '3단계: 윗줄 양쪽 (Q W E I O P)', titleEs: 'Lección 3: Fila superior (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, titleKey: 'es_l4', title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left & Center (Z X C V B N)', titleJa: '第4課：下段左と中央 (Z X C V B N)', titleKo: '4단계: 아랫줄 왼쪽 (Z X C V B N)', titleEs: 'Lección 4: Fila inferior izquierda (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, titleKey: 'es_l5', title: '第 5 課：下排右半與標點 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleJa: '第5課：下段右 (M , . /)', titleKo: '5단계: 아랫줄 오른쪽 (M , . /)', titleEs: 'Lección 5: Fila inferior derecha (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, titleKey: 'es_l6', title: '第 6 課：西語 27 字母綜合複習 (A–Z + Ñ)', titleEn: 'Lesson 6: All 27 Letters (A–Z + Ñ)', titleJa: '第6課：スペイン語27文字総復習', titleKo: '6단계: 스페인어 27자 종합 복습', titleEs: 'Lección 6: Repaso de las 27 letras (A–Z + Ñ)', newKeys: [] },
    { id: 7, titleKey: 'es_l7', title: '第 7 課：數字排左半 (1 2 3 4 5)', titleEn: 'Lesson 7: Number Row Left (1–5)', titleJa: '第7課：数字キー左 (1–5)', titleKo: '7단계: 숫자 왼쪽 (1–5)', titleEs: 'Lección 7: Números izquierda (1 2 3 4 5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, titleKey: 'es_l8', title: '第 8 課：數字排右半 (6 7 8 9 0 -)', titleEn: 'Lesson 8: Number Row Right (6–0)', titleJa: '第8課：数字キー右 (6–0)', titleKo: '8단계: 숫자 오른쪽 (6–0)', titleEs: 'Lección 8: Números derecha (6 7 8 9 0 -)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, titleKey: 'es_l9', title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleJa: '第9課：全41キー総合チャレンジ', titleKo: '9단계: 전체 41키 종합 도전', titleEs: 'Lección 9: Desafío total (41 teclas)', newKeys: [] }
  ]
};

function isLatinLayout(layoutId) {
  if (layoutId === 'en_qwerty' || layoutId === 'ja_romaji' || layoutId === 'es_qwerty') return true;
  if (typeof getGlobalPackByLayout === 'function') {
    const pack = getGlobalPackByLayout(layoutId);
    if (pack) return !pack.nonLatinKeycaps;
  }
  return false;
}

function getLessonsForLayout(layoutId) {
  return LESSONS_BY_LAYOUT[layoutId] || LESSONS_BY_LAYOUT.zhuyin;
}

function getUnlockedKeysForLesson(lessonId, layoutId = 'zhuyin') {
  const list = getLessonsForLayout(layoutId);
  const keys = [];
  for (const lesson of list) {
    if (lesson.id <= lessonId) {
      keys.push(...lesson.newKeys);
    }
  }
  return keys.filter(c => isKeyActiveInLayout(CODE_TO_KEY[c], layoutId));
}

function getKeyPrimarySymbol(code, layoutId = 'zhuyin') {
  if (FUNC_KEYS[code]) return FUNC_KEYS[code].label;
  const k = CODE_TO_KEY[code];
  if (!k) return '';
  if (k.code === 'Space') return '␣';
  if (layoutId === 'es_qwerty' && code === 'Semicolon') return 'Ñ';
  if (layoutId === 'ko_2set' && typeof KO_CODE_TO_JAMO !== 'undefined' && KO_CODE_TO_JAMO[code]) {
    return KO_CODE_TO_JAMO[code];
  }
  if (typeof getGlobalPackByLayout === 'function') {
    const pack = getGlobalPackByLayout(layoutId);
    if (pack) {
      const ov = (typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(pack) : pack.keyOverrides;
      if (ov && ov[code]) return ov[code];
      return k.en;
    }
  }
  return isLatinLayout(layoutId) || layoutId === 'ko_2set' ? k.en : k.zh;
}

const EN_SHIFT_CODE_MAP = {
  Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%',
  Digit6: '^', Digit7: '&', Digit8: '*', Digit9: '(', Digit0: ')',
  Minus: '_', Equal: '+', BracketLeft: '{', BracketRight: '}',
  Semicolon: ':', Quote: '"', Comma: '<', Period: '>', Slash: '?'
};

const EN_CHAR_TO_KEYSPEC = {};
KEY_ROWS.flat().forEach(k => {
  if (k.code === 'Space') {
    EN_CHAR_TO_KEYSPEC[' '] = { code: 'Space', shift: false };
    return;
  }
  const ch = k.en || '';
  if (/^[A-Z]$/.test(ch)) {
    EN_CHAR_TO_KEYSPEC[ch.toLowerCase()] = { code: k.code, shift: false };
    EN_CHAR_TO_KEYSPEC[ch] = { code: k.code, shift: true };
  } else if (ch) {
    EN_CHAR_TO_KEYSPEC[ch] = { code: k.code, shift: false };
  }
  if (EN_SHIFT_CODE_MAP[k.code]) {
    EN_CHAR_TO_KEYSPEC[EN_SHIFT_CODE_MAP[k.code]] = { code: k.code, shift: true };
  }
});

function getEnCharKeySpec(ch) {
  return EN_CHAR_TO_KEYSPEC[ch] || null;
}

function isEnCodeMode(layoutId = 'zhuyin') {
  return layoutId === 'en_qwerty' && typeof activeEnDeckId !== 'undefined' && activeEnDeckId === 'code_symbols';
}

function getKeyboardBuildSignature(layoutId = 'zhuyin') {
  const v = (typeof getActiveKbVariant === 'function') ? getActiveKbVariant(layoutId) : '';
  const codeTag = isEnCodeMode(layoutId) ? ':code' : '';
  return (v ? `${layoutId}:${v}` : layoutId) + codeTag;
}

function isShiftEnabledLayout(layoutId = 'zhuyin') {
  if (layoutId === 'ko_2set') return true;
  if (isEnCodeMode(layoutId)) return true;
  const pack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layoutId) : null;
  return !!(pack && pack.shiftKeyOverrides && Object.keys(pack.shiftKeyOverrides).length > 0);
}

function buildOneHandOverrides(side) {
  const ov = {};
  const isLeft = side === 'left';
  // 依物理欄位左→右均分給單手 4 指（小指 / 無名指 / 中指 / 食指），空白鍵給對應拇指
  const cols = isLeft
    ? [
        ['Digit1','KeyQ','KeyA','KeyZ','ShiftLeft'],
        ['Digit2','Digit3','KeyW','KeyE','KeyS','KeyD','KeyX','KeyC'],
        ['Digit4','Digit5','Digit6','KeyR','KeyT','KeyY','KeyF','KeyG','KeyH','KeyV','KeyB','KeyN'],
        ['Digit7','Digit8','Digit9','Digit0','Minus','Equal','KeyU','KeyI','KeyO','KeyP','BracketLeft','BracketRight','KeyJ','KeyK','KeyL','Semicolon','Quote','KeyM','Comma','Period','Slash','ShiftRight','Backspace','Enter']
      ]
    : [
        ['Digit1','Digit2','Digit3','Digit4','Digit5','KeyQ','KeyW','KeyE','KeyR','KeyT','KeyA','KeyS','KeyD','KeyF','KeyG','KeyZ','KeyX','KeyC','KeyV','KeyB','ShiftLeft'],
        ['Digit6','Digit7','KeyY','KeyU','KeyH','KeyJ','KeyN','KeyM'],
        ['Digit8','Digit9','KeyI','KeyO','KeyK','KeyL','Comma','Period'],
        ['Digit0','Minus','Equal','KeyP','BracketLeft','BracketRight','Semicolon','Quote','Slash','ShiftRight','Backspace','Enter']
      ];
  const zones = isLeft ? ['lp', 'lr', 'lm', 'li'] : ['ri', 'rm', 'rr', 'rp'];
  cols.forEach((codes, idx) => {
    codes.forEach(c => { ov[c] = zones[idx]; });
  });
  ov.Space = isLeft ? 'lthumb' : 'rthumb';
  return ov;
}

function getOneHandMode(fingerOverrides) {
  if (!fingerOverrides) return 'both';
  const rSample = ['KeyJ', 'KeyK', 'KeyL'].map(c => fingerOverrides[c] || '');
  if (rSample.every(z => z === 'lp' || z === 'lr' || z === 'lm' || z === 'li')) return 'left';
  const lSample = ['KeyA', 'KeyS', 'KeyD'].map(c => fingerOverrides[c] || '');
  if (lSample.every(z => z === 'rp' || z === 'rr' || z === 'rm' || z === 'ri')) return 'right';
  return 'both';
}

function getRecommendedShiftCode(targetCode, fingerOverrides) {
  const mode = getOneHandMode(fingerOverrides);
  if (mode === 'left') return 'ShiftLeft';
  if (mode === 'right') return 'ShiftRight';
  const info = getEffectiveKeyInfo(targetCode, fingerOverrides);
  const z = info ? info.zone : 'li';
  // 左手鍵位 → 按右手小指 Right Shift；右手鍵位 → 按左手小指 Left Shift
  const isLeftHand = (z === 'lp' || z === 'lr' || z === 'lm' || z === 'li' || z === 'lthumb');
  return isLeftHand ? 'ShiftRight' : 'ShiftLeft';
}

function isKeyActiveInLayout(k, layoutId) {
  if (!k || !k.optional) return true;
  if (isEnCodeMode(layoutId)) return true;
  const pack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layoutId) : null;
  if (!pack) return false;
  const ov = (typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(pack) : pack.keyOverrides;
  const sOv = pack.shiftKeyOverrides || null;
  return !!((ov && ov[k.code]) || (sOv && sOv[k.code]));
}

function getKeyRowsForLayout(layoutId = 'zhuyin') {
  return KEY_ROWS.map(row => row.filter(k => isKeyActiveInLayout(k, layoutId)));
}

function buildKeyboardDOM(layoutId = 'zhuyin') {
  const container = document.getElementById('virtual-keyboard');
  if (!container) return;
  container.dataset.builtLayout = getKeyboardBuildSignature(layoutId);
  container.innerHTML = '';

  const rowOffsets = ['pl-0', 'pl-6 sm:pl-7', 'pl-9 sm:pl-11', isShiftEnabledLayout(layoutId) ? 'pl-0' : 'pl-14 sm:pl-16', 'justify-start'];
  const pack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layoutId) : null;
  const packOverrides = pack
    ? ((typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(pack) : pack.keyOverrides)
    : null;
  const isLatin = isLatinLayout(layoutId);
  const isJa = layoutId === 'ja_romaji';
  const isKo = layoutId === 'ko_2set';
  const showShiftKeys = isShiftEnabledLayout(layoutId);
  const activeRows = getKeyRowsForLayout(layoutId);
  const hasRealEqual = activeRows[0] && activeRows[0].some(k => k.code === 'Equal');
  const hasRealQuote = activeRows[2] && activeRows[2].some(k => k.code === 'Quote');

  activeRows.forEach((row, rIdx) => {
    const rowEl = document.createElement('div');
    rowEl.className = `flex items-center gap-1.5 sm:gap-2 ${rowOffsets[rIdx]}`;

    // 下排（Row 3）左側：支援 Shift 的鍵盤（如韓文 2-Set）顯示左 Shift 鍵
    if (rIdx === 3 && showShiftKeys) {
      const lShift = document.createElement('div');
      lShift.id = 'key-ShiftLeft';
      lShift.dataset.code = 'ShiftLeft';
      lShift.title = 'Left Shift — ⇧';
      lShift.className = 'key-cap key-shift-mod relative rounded-xl border flex flex-col items-center justify-center select-none cursor-pointer';
      lShift.innerHTML = `
        <span class="text-xs sm:text-sm font-bold leading-none">⇧</span>
        <span class="text-[9px] sm:text-[10px] font-bold opacity-75 leading-none mt-0.5">SHIFT</span>
      `;
      rowEl.appendChild(lShift);
    }

    row.forEach(k => {
      const keyEl = document.createElement('div');
      keyEl.id = `key-${k.code}`;
      keyEl.dataset.code = k.code;

      if (k.wide) {
        keyEl.className = 'key-cap key-space relative rounded-xl border flex items-center justify-center font-bold text-xs sm:text-sm tracking-wide select-none';
        keyEl.innerHTML = `<span>${(isLatin || isKo || pack) ? 'SPACE' : k.label}</span><span id="key-space-voice-icon" class="hidden ml-1.5 text-xs opacity-80">🔊</span>`;
      } else if (pack && pack.nonLatinKeycaps) {
        keyEl.className = `key-cap relative rounded-xl border flex flex-col items-center justify-center select-none ${k.home ? 'home-bump' : ''}`;
        const nativeCh = packOverrides && packOverrides[k.code];
        const shiftCh = pack.shiftKeyOverrides && pack.shiftKeyOverrides[k.code];
        if (nativeCh || shiftCh) {
          keyEl.innerHTML = `
            ${shiftCh ? `<span class="key-shift-sub absolute top-0.5 right-1 text-[10px] sm:text-xs font-bold opacity-65 leading-none">${shiftCh}</span>` : ''}
            <span class="key-zh text-lg sm:text-xl font-bold leading-none">${nativeCh || k.en}</span>
            <span class="key-en text-[10px] sm:text-xs font-mono opacity-65 mt-0.5 leading-none">${k.en}</span>
          `;
        } else {
          keyEl.innerHTML = `<span class="key-zh text-base sm:text-xl font-mono font-bold leading-none">${k.en}</span>`;
        }
      } else if (isKo) {
        keyEl.className = `key-cap relative rounded-xl border flex flex-col items-center justify-center select-none ${k.home ? 'home-bump' : ''}`;
        const jamo = (typeof KO_CODE_TO_JAMO !== 'undefined' && KO_CODE_TO_JAMO[k.code]) || null;
        const shiftJamo = (typeof KO_CODE_TO_SHIFT_JAMO !== 'undefined' && KO_CODE_TO_SHIFT_JAMO[k.code]) || null;
        if (jamo) {
          keyEl.innerHTML = `
            ${shiftJamo ? `<span class="key-shift-sub absolute top-0.5 right-1 text-[10px] sm:text-xs font-bold opacity-65 leading-none">${shiftJamo}</span>` : ''}
            <span class="key-zh text-lg sm:text-xl font-bold leading-none">${jamo}</span>
            <span class="key-en text-[10px] sm:text-xs font-mono opacity-65 mt-0.5 leading-none">${k.en}</span>
          `;
        } else {
          keyEl.innerHTML = `<span class="key-zh text-base sm:text-xl font-mono font-bold leading-none">${k.en}</span>`;
        }
      } else if (isLatin) {
        keyEl.className = `key-cap relative rounded-xl border flex flex-col items-center justify-center select-none ${k.home ? 'home-bump' : ''}`;
        const labelChar = (packOverrides && packOverrides[k.code])
          ? packOverrides[k.code]
          : (layoutId === 'es_qwerty' && k.code === 'Semicolon')
            ? 'Ñ'
            : k.en;
        const subHint = isJa && k.code === 'Minus'
          ? '<span class="text-[10px] sm:text-xs font-bold opacity-65 mt-0.5 leading-none">ー</span>'
          : (labelChar.toLowerCase() !== k.en.toLowerCase()
            ? `<span class="key-en text-[10px] sm:text-xs font-mono opacity-55 mt-0.5 leading-none">${k.en}</span>`
            : '');
        const shiftSub = isEnCodeMode(layoutId) ? EN_SHIFT_CODE_MAP[k.code] : '';
        keyEl.innerHTML = `
          ${shiftSub ? `<span class="key-shift-sub absolute top-0.5 right-1 text-[10px] sm:text-xs font-mono font-bold opacity-70 leading-none">${shiftSub}</span>` : ''}
          <span class="key-zh text-lg sm:text-2xl font-mono font-bold leading-none">${labelChar}</span>${subHint}
        `;
      } else {
        keyEl.className = `key-cap relative rounded-xl border flex flex-col items-center justify-center select-none ${k.home ? 'home-bump' : ''}`;
        keyEl.innerHTML = `
          <span class="key-zh text-lg sm:text-xl font-bold leading-none">${k.zh}</span>
          <span class="key-en text-[10px] sm:text-xs font-mono opacity-65 mt-0.5 leading-none">${k.en}</span>
        `;
      }
      rowEl.appendChild(keyEl);
    });

    // 數字排（Row 0）最右側：若該鍵盤未啟用真實 = 鍵，補上虛線參考鍵；再接 ⌫ Backspace 鍵
    if (rIdx === 0) {
      if (!hasRealEqual) {
        const eqEl = document.createElement('div');
        eqEl.id = 'key-Equal-spacer';
        eqEl.setAttribute('aria-hidden', 'true');
        eqEl.title = '= (+ / =)';
        eqEl.className = 'key-cap key-spacer-ref hidden relative rounded-xl border flex flex-col items-center justify-center select-none pointer-events-none';
        eqEl.innerHTML = `
          <span class="text-xs sm:text-sm font-mono opacity-60 leading-none">+</span>
          <span class="text-xs sm:text-sm font-mono opacity-80 leading-none mt-0.5">=</span>
        `;
        rowEl.appendChild(eqEl);
      }

      const bsEl = document.createElement('div');
      bsEl.id = 'key-Backspace';
      bsEl.dataset.code = 'Backspace';
      bsEl.title = 'Backspace — ⌫';
      bsEl.className = 'key-cap key-backspace-nav hidden relative rounded-xl border flex flex-col items-center justify-center select-none cursor-pointer';
      bsEl.innerHTML = `
        <span class="text-sm sm:text-base font-bold leading-none">⌫</span>
        <span class="text-[9px] sm:text-[10px] font-bold opacity-75 leading-none mt-0.5">BACK</span>
      `;
      rowEl.appendChild(bsEl);
    }

    // 基準排（Row 2）最右側：若本鍵盤沒有啟用真實「'」字母鍵，才補虛線參考鍵，再接 ENTER 🔊 語音發音鍵
    if (rIdx === 2) {
      if (!hasRealQuote) {
        const quoteEl = document.createElement('div');
        quoteEl.id = 'key-Quote-spacer';
        quoteEl.setAttribute('aria-hidden', 'true');
        quoteEl.title = '\' (" / \')';
        quoteEl.className = 'key-cap key-spacer-ref hidden relative rounded-xl border flex flex-col items-center justify-center select-none pointer-events-none';
        quoteEl.innerHTML = `
          <span class="text-xs sm:text-sm font-mono opacity-60 leading-none">"</span>
          <span class="text-xs sm:text-sm font-mono opacity-80 leading-none mt-0.5">'</span>
        `;
        rowEl.appendChild(quoteEl);
      }

      const enterEl = document.createElement('div');
      enterEl.id = 'key-Enter';
      enterEl.dataset.code = 'Enter';
      enterEl.title = 'Enter — 🔊';
      enterEl.className = 'key-cap key-enter-voice hidden relative rounded-xl border flex flex-col items-center justify-center select-none cursor-pointer';
      enterEl.innerHTML = `
        <span class="text-[11px] sm:text-xs font-bold leading-none tracking-wide">ENTER</span>
        <span class="text-xs sm:text-sm leading-none mt-0.5">🔊</span>
      `;
      rowEl.appendChild(enterEl);
    }

    // 下排（Row 3）右側：支援 Shift 的鍵盤顯示右 Shift 鍵
    if (rIdx === 3 && showShiftKeys) {
      const rShift = document.createElement('div');
      rShift.id = 'key-ShiftRight';
      rShift.dataset.code = 'ShiftRight';
      rShift.title = 'Right Shift — ⇧';
      rShift.className = 'key-cap key-shift-mod relative rounded-xl border flex flex-col items-center justify-center select-none cursor-pointer';
      rShift.innerHTML = `
        <span class="text-xs sm:text-sm font-bold leading-none">⇧</span>
        <span class="text-[9px] sm:text-[10px] font-bold opacity-75 leading-none mt-0.5">SHIFT</span>
      `;
      rowEl.appendChild(rShift);
    }

    container.appendChild(rowEl);
  });
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(alignSpacebarToPhysicalSpan);
  }
}

function getKeycap(code) {
  return document.getElementById('key-' + code);
}

function getKeyCenterInWrapper(code) {
  const wrapper = document.getElementById('keyboard-hands-wrapper');
  const el = document.getElementById(`key-${code}`);
  if (!wrapper || !el) return null;
  const wR = wrapper.getBoundingClientRect();
  const kR = el.getBoundingClientRect();
  if (!wR.width || !kR.width) return null;
  return {
    x: kR.left + kR.width / 2 - wR.left,
    y: kR.top + kR.height / 2 - wR.top,
    w: kR.width,
    h: kR.height
  };
}

function makeFingerCapsulePath(tx, ty, bx, by, rTip, rBase) {
  const dx = bx - tx;
  const dy = by - ty;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  return `M ${(bx + nx * rBase).toFixed(1)} ${(by + ny * rBase).toFixed(1)} ` +
         `L ${(tx + nx * rTip).toFixed(1)} ${(ty + ny * rTip).toFixed(1)} ` +
         `A ${rTip.toFixed(1)} ${rTip.toFixed(1)} 0 1 1 ${(tx - nx * rTip).toFixed(1)} ${(ty - ny * rTip).toFixed(1)} ` +
         `L ${(bx - nx * rBase).toFixed(1)} ${(by - ny * rBase).toFixed(1)} Z`;
}

function alignSpacebarToPhysicalSpan() {
  const spaceEl = getKeycap('Space');
  const xEl = getKeycap('KeyX');
  const commaEl = getKeycap('Comma');
  if (!spaceEl || !xEl || !commaEl || !spaceEl.parentElement) return;
  const rowR = spaceEl.parentElement.getBoundingClientRect();
  const xR = xEl.getBoundingClientRect();
  const cR = commaEl.getBoundingClientRect();
  if (!rowR.width || !xR.width || !cR.width) return;
  const startX = xR.left + xR.width / 2;
  const endX = cR.left + cR.width / 2;
  const spanW = Math.max(120, Math.round(endX - startX));
  const leftOff = Math.max(0, Math.round(startX - rowR.left));
  spaceEl.style.marginLeft = `${leftOff}px`;
  spaceEl.style.width = `${spanW}px`;
}

const ALL_10_FINGERS = ['lp', 'lr', 'lm', 'li', 'lthumb', 'rthumb', 'ri', 'rm', 'rr', 'rp'];
function getAssignedCodesByFinger(fingerOverrides) {
  const map = {};
  ALL_10_FINGERS.forEach(f => { map[f] = []; });
  const allCodes = [
    ...KEY_ROWS.flat().map(k => k.code),
    'ShiftLeft', 'ShiftRight', 'Backspace', 'Enter'
  ];
  let spaceShared = false;
  allCodes.forEach(code => {
    const eff = getEffectiveKeyInfo(code, fingerOverrides);
    if (!eff) return;
    if (eff.zone === 'thumb') {
      spaceShared = true;
    } else if (map[eff.zone]) {
      map[eff.zone].push(code);
    }
  });
  const leftHasNonThumb = ['lp', 'lr', 'lm', 'li'].some(f => map[f].length > 0);
  const rightHasNonThumb = ['ri', 'rm', 'rr', 'rp'].some(f => map[f].length > 0);
  if (spaceShared) {
    if (leftHasNonThumb || !rightHasNonThumb) map.lthumb.push('Space');
    if (rightHasNonThumb || !leftHasNonThumb) map.rthumb.push('Space');
  }
  return map;
}

/**
 * 依停用的缺指清單，將原本屬於缺指的按鍵自動重配給實體距離最近的可用手指
 */
function buildOverridesForActiveFingers(activeFingerIds, currentOverrides) {
  const activeSet = new Set(activeFingerIds);
  if (activeSet.size === 0) return currentOverrides || {};

  // 預先定義各手指在鍵盤上的水平重心參考 X（0..11）
  const fingerAnchorX = {
    lp: 0.4, lr: 1.4, lm: 2.4, li: 3.8, lthumb: 4.3,
    rthumb: 6.2, ri: 6.7, rm: 8.1, rr: 9.1, rp: 10.4
  };
  const activeNonThumb = ALL_10_FINGERS.filter(f => activeSet.has(f) && f !== 'lthumb' && f !== 'rthumb');
  const activeList = ALL_10_FINGERS.filter(f => activeSet.has(f));

  // 建立每個按鍵的大約水平位置 X
  const codeX = { ShiftLeft: 0.0, ShiftRight: 10.6, Backspace: 11.2, Enter: 10.8, Space: 5.2 };
  KEY_ROWS.forEach((row) => {
    row.forEach((k, cIdx) => {
      if (k.code !== 'Space') codeX[k.code] = cIdx + 0.4;
    });
  });

  const pickNearest = (code, allowThumb) => {
    const pool = (!allowThumb && activeNonThumb.length > 0) ? activeNonThumb : activeList;
    const tx = codeX[code] !== undefined ? codeX[code] : 5;
    let best = pool[0];
    let bestDist = Infinity;
    pool.forEach(f => {
      const d = Math.abs((fingerAnchorX[f] ?? 5) - tx);
      if (d < bestDist) { bestDist = d; best = f; }
    });
    return best;
  };

  const nextOv = { ...(currentOverrides || {}) };
  const allCodes = [
    ...KEY_ROWS.flat().map(k => k.code),
    'ShiftLeft', 'ShiftRight', 'Backspace', 'Enter'
  ];

  allCodes.forEach(code => {
    const eff = getEffectiveKeyInfo(code, nextOv);
    if (!eff) return;
    if (code === 'Space') {
      const hasL = activeSet.has('lthumb');
      const hasR = activeSet.has('rthumb');
      if (hasL && hasR) {
        delete nextOv.Space; // 雙拇指皆可用，恢復預設共用
      } else if (hasL) {
        nextOv.Space = 'lthumb';
      } else if (hasR) {
        nextOv.Space = 'rthumb';
      } else {
        nextOv.Space = pickNearest('Space', false);
      }
      return;
    }
    if (!activeSet.has(eff.zone)) {
      nextOv[code] = pickNearest(code, false);
    }
  });

  // 清除與標準相同者保持精簡
  Object.keys(nextOv).forEach(c => {
    const base = CODE_TO_KEY[c];
    if (base && nextOv[c] === base.zone) delete nextOv[c];
  });
  return nextOv;
}

/**
 * 依實體鍵盤 DOM 座標與使用者的個人指法設定動態繪製浮動半透明雙手：
 * 1. 標準 10 指時精準停在 A S D F / J K L ; / Space
 * 2. 若某根手指沒有分配到任何鍵位，完全不繪製該手指
 * 3. 若整隻手都沒有任何用到的手指，完全不繪製該手掌
 * 4. 若手指的按鍵已重新分配（如單手／缺指），只對分工改變的手指計算實際可見鍵位的幾何中心
 */
function buildFloatingHandsSVG(fingerOverrides, disabledFingers) {
  const effOverrides = (fingerOverrides !== undefined)
    ? fingerOverrides
    : ((typeof state !== 'undefined' && state.options && state.options.fingerOverrides) || {});
  const effDisabled = Array.isArray(disabledFingers)
    ? disabledFingers
    : ((typeof state !== 'undefined' && state.options && Array.isArray(state.options.disabledFingers)) ? state.options.disabledFingers : []);
  const disabledSet = new Set(effDisabled);
  alignSpacebarToPhysicalSpan();
  const svg = document.getElementById('floating-hands-svg');
  if (!svg) return;

  const kA = getKeyCenterInWrapper('KeyA');
  const kS = getKeyCenterInWrapper('KeyS');
  const kD = getKeyCenterInWrapper('KeyD');
  const kF = getKeyCenterInWrapper('KeyF');
  const kJ = getKeyCenterInWrapper('KeyJ');
  const kK = getKeyCenterInWrapper('KeyK');
  const kL = getKeyCenterInWrapper('KeyL');
  const kSemi = getKeyCenterInWrapper('Semicolon');
  const kSp = getKeyCenterInWrapper('Space');

  if (!kA || !kS || !kD || !kF || !kJ || !kK || !kL || !kSemi || !kSp) return;

  const fingerR = Math.max(9.5, Math.min(14.5, kA.w * 0.22));
  const baseR = fingerR * 1.12;
  const knuckleY = kA.y + kA.h * 1.24;
  const palmBotY = kSp.y + kSp.h * 0.68;
  const thumbBy = knuckleY + Math.round(kA.h * 0.56);

  const assigned = getAssignedCodesByFinger(effOverrides);
  const standard = getAssignedCodesByFinger({});
  const stdPos = { lp: kA, lr: kS, lm: kD, li: kF, ri: kJ, rm: kK, rr: kL, rp: kSemi };
  const stdHomeCode = { lp: 'KeyA', lr: 'KeyS', lm: 'KeyD', li: 'KeyF', ri: 'KeyJ', rm: 'KeyK', rr: 'KeyL', rp: 'Semicolon' };
  const homeRowSet = new Set(['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon']);
  const bxOffMap = { lp: 12, lr: 7, lm: -1, li: -12, ri: 12, rm: 1, rr: -7, rp: -12 };
  const byOffMap = { lp: 8, lr: 0, lm: -2, li: 5, ri: 5, rm: -2, rr: 0, rp: 8 };

  // 只要手指仍負責自己的標準基準鍵（且非單手跨區接管多顆基準排鍵），休息指尖就穩停在基準鍵正中央（A S D F / J K L ;），
  // 避免僅微調數字排或上下排鍵位（例如小手預設）就把手指拉離基準排；缺指或失去基準鍵時才改用可見負責鍵中心平均。
  const computeFingerRestPos = (fid) => {
    if (disabledSet.has(fid)) return null;
    const codes = assigned[fid];
    if (!codes.length) return null;
    const usual = standard[fid];
    if (codes.length === usual.length && codes.every((code, i) => code === usual[i])) {
      return stdPos[fid] || null;
    }
    const homeCode = stdHomeCode[fid];
    if (homeCode && stdPos[fid] && codes.includes(homeCode)) {
      const assignedHomeCount = codes.filter(c => homeRowSet.has(c)).length;
      if (assignedHomeCount <= 2) {
        return stdPos[fid];
      }
    }
    const points = codes.map(getKeyCenterInWrapper).filter(Boolean);
    if (!points.length) return null;
    return {
      x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
      y: points.reduce((sum, p) => sum + p.y, 0) / points.length
    };
  };

  const buildHandData = (side) => {
    const isLeft = side === 'left';
    const fingerIds = isLeft ? ['lp', 'lr', 'lm', 'li'] : ['ri', 'rm', 'rr', 'rp'];
    const thumbId = isLeft ? 'lthumb' : 'rthumb';
    const fingers = [];

    fingerIds.forEach(fid => {
      const pos = computeFingerRestPos(fid);
      if (!pos) return;
      fingers.push({
        id: fid,
        tx: pos.x,
        ty: pos.y,
        bx: pos.x + (bxOffMap[fid] || 0),
        by: knuckleY + (byOffMap[fid] || 0)
      });
    });

    const thumbAssigned = (assigned[thumbId] || []).length > 0;
    const thumbExplicitlyDisabled = disabledSet.has(thumbId);
    // 若整隻手完全無任何可用非拇指且大拇指也沒分配到鍵位 → 整隻手掌不畫
    if (fingers.length === 0 && (!thumbAssigned || thumbExplicitlyDisabled)) return '';
    // 自然手形優先：只要該手掌有畫出來，除非使用者明確停用該大拇指，否則正常畫出大拇指（就算 Space 指定給另一邊大拇指也不會變四指怪手！）
    const showThumb = !thumbExplicitlyDisabled && (fingers.length > 0 || thumbAssigned);

    const xs = fingers.map(f => f.bx);
    const fallbackX = isLeft ? (kSp.x - kSp.w * 0.25) : (kSp.x + kSp.w * 0.25);
    let minX = xs.length ? Math.min(...xs) - 10 : fallbackX - kA.w * 0.7;
    let maxX = xs.length ? Math.max(...xs) + 10 : fallbackX + kA.w * 0.7;
    const minSpan = kA.w * 1.45;
    if (maxX - minX < minSpan) {
      const mid = (minX + maxX) / 2;
      minX = mid - minSpan / 2;
      maxX = mid + minSpan / 2;
    }
    const midX = (minX + maxX) / 2;

    if (showThumb) {
      const tBx = isLeft ? (maxX - kA.w * 0.22) : (minX + kA.w * 0.22);
      const tTx = isLeft
        ? Math.max(tBx + kA.w * 0.42, kSp.x - kSp.w * 0.17)
        : Math.min(tBx - kA.w * 0.42, kSp.x + kSp.w * 0.17);
      // 空白鍵由一隻或兩隻拇指負責時仍保持自然分距。
      const rest = assigned[thumbId].some(code => code !== 'Space') ? computeFingerRestPos(thumbId) : null;
      const thumbObj = { id: thumbId, tx: rest?.x ?? tTx, ty: rest?.y ?? (kSp.y + 1), bx: tBx, by: thumbBy, rT: fingerR * 1.04, rB: baseR * 1.08 };
      if (isLeft) fingers.push(thumbObj);
      else fingers.unshift(thumbObj);
    }

    const palmD = isLeft
      ? `M ${minX.toFixed(1)} ${(knuckleY + 6).toFixed(1)} ` +
        `Q ${midX.toFixed(1)} ${(knuckleY - 8).toFixed(1)} ${maxX.toFixed(1)} ${(knuckleY + 4).toFixed(1)} ` +
        `L ${(maxX + 6).toFixed(1)} ${(knuckleY + 34).toFixed(1)} ` +
        `Q ${midX.toFixed(1)} ${(palmBotY + 12).toFixed(1)} ${(minX - 2).toFixed(1)} ${(palmBotY - 2).toFixed(1)} Z`
      : `M ${minX.toFixed(1)} ${(knuckleY + 4).toFixed(1)} ` +
        `Q ${midX.toFixed(1)} ${(knuckleY - 8).toFixed(1)} ${maxX.toFixed(1)} ${(knuckleY + 6).toFixed(1)} ` +
        `L ${(maxX + 2).toFixed(1)} ${(palmBotY - 2).toFixed(1)} ` +
        `Q ${midX.toFixed(1)} ${(palmBotY + 12).toFixed(1)} ${(minX - 6).toFixed(1)} ${(knuckleY + 34).toFixed(1)} Z`;

    const fHtml = fingers.map(f => {
      const d = makeFingerCapsulePath(f.tx, f.ty, f.bx, f.by, f.rT || fingerR, f.rB || baseR);
      return `
        <g data-finger="${f.id}">
          <path class="finger-shape" d="${d}" stroke-width="1.9" stroke-linejoin="round" />
          <circle class="fingertip-dot" data-tip="${f.id}" cx="${f.tx.toFixed(1)}" cy="${f.ty.toFixed(1)}" r="4.2" stroke="#ffffff" stroke-width="1.4" />
        </g>`;
    }).join('');
    return `<g data-hand="${side}" opacity="0.92"><path class="palm-shape" d="${palmD}" stroke-width="1.8" stroke-linejoin="round" />${fHtml}</g>`;
  };

  svg.dataset.handSig = JSON.stringify({ o: effOverrides || {}, d: effDisabled });
  svg.innerHTML = buildHandData('left') + buildHandData('right');
}

function updateHandAndGuideLine(targetCode, showHands, fingerOverrides, needShift = false) {
  const handsSvg = document.getElementById('floating-hands-svg');
  const overlaySvg = document.getElementById('guide-overlay-svg');
  const curveEl = document.getElementById('guide-curve');
  const startDot = document.getElementById('guide-start-dot');
  const arrowPath = document.getElementById('guide-arrow-path');
  const shiftCurveEl = document.getElementById('guide-curve-shift');
  const shiftStartDot = document.getElementById('guide-start-dot-shift');
  const shiftArrowPath = document.getElementById('guide-arrow-shift-path');
  const homeRing = document.getElementById('guide-home-ring');

  if (!handsSvg || !overlaySvg) return;

  handsSvg.classList.toggle('hidden', !showHands);
  overlaySvg.classList.toggle('hidden', !showHands);

  if (!showHands) return;

  const effDisabled = (typeof state !== 'undefined' && state.options && Array.isArray(state.options.disabledFingers)) ? state.options.disabledFingers : [];
  const sig = JSON.stringify({ o: fingerOverrides || {}, d: effDisabled });
  if (!handsSvg.querySelector('g[data-finger]') || handsSvg.dataset.handSig !== sig) {
    buildFloatingHandsSVG(fingerOverrides, effDisabled);
  }

  const cs = getComputedStyle(document.documentElement);
  const palmFill = cs.getPropertyValue('--palm-fill').trim();
  const palmStroke = cs.getPropertyValue('--palm-stroke').trim();
  const fingerFill = cs.getPropertyValue('--finger-fill').trim();
  const fingerStroke = cs.getPropertyValue('--finger-stroke').trim();
  const tipFill = cs.getPropertyValue('--tip-dot-fill').trim();

  handsSvg.querySelectorAll('.palm-shape').forEach(p => {
    p.setAttribute('fill', palmFill);
    p.setAttribute('stroke', palmStroke);
  });

  handsSvg.querySelectorAll('g[data-finger]').forEach(g => {
    const shape = g.querySelector('.finger-shape');
    const dot = g.querySelector('.fingertip-dot');
    if (shape) {
      shape.setAttribute('fill', fingerFill);
      shape.setAttribute('stroke', fingerStroke);
      shape.setAttribute('stroke-width', '1.9');
    }
    if (dot) {
      dot.setAttribute('fill', tipFill);
      dot.setAttribute('stroke', '#ffffff');
      dot.classList.remove('fingertip-active');
    }
  });

  const keyInfo = getEffectiveKeyInfo(targetCode, fingerOverrides);
  if (!keyInfo) {
    curveEl.classList.add('opacity-0');
    startDot.classList.add('opacity-0');
    if (shiftCurveEl) shiftCurveEl.classList.add('opacity-0');
    if (shiftStartDot) shiftStartDot.classList.add('opacity-0');
    homeRing.classList.add('opacity-0');
    return;
  }

  const zone = keyInfo.zone;
  const accent = ZONE_ACCENT[zone] || ZONE_ACCENT.lp;

  const activeFingers = zone === 'thumb'
    ? ['lthumb', 'rthumb']
    : [zone];
  const primaryFinger = zone === 'thumb' ? 'rthumb' : zone;
  // 若目標鍵需要按 Shift，依使用者對 ShiftLeft / ShiftRight 的慣用指設定亮起對應手指並繪製第二條指尖連線
  let shiftFinger = null;
  let recShiftCode = null;
  if (needShift && zone !== 'thumb') {
    recShiftCode = getRecommendedShiftCode(targetCode, fingerOverrides);
    const shiftKeyInfo = getEffectiveKeyInfo(recShiftCode, fingerOverrides);
    shiftFinger = (shiftKeyInfo && shiftKeyInfo.zone) ? shiftKeyInfo.zone : (recShiftCode === 'ShiftRight' ? 'rp' : 'lp');
    if (shiftFinger === 'thumb') shiftFinger = (recShiftCode === 'ShiftRight' ? 'rthumb' : 'lthumb');
    if (!activeFingers.includes(shiftFinger)) activeFingers.push(shiftFinger);
  }

  activeFingers.forEach(fId => {
    const g = handsSvg.querySelector(`g[data-finger="${fId}"]`);
    if (!g) return;
    const fAccent = (fId === shiftFinger) ? (ZONE_ACCENT[shiftFinger] || accent) : accent;
    const shape = g.querySelector('.finger-shape');
    const dot = g.querySelector('.fingertip-dot');
    if (shape) {
      shape.setAttribute('fill', fAccent.fill);
      shape.setAttribute('stroke', fAccent.stroke);
      shape.setAttribute('stroke-width', '2.8');
    }
    if (dot) {
      dot.setAttribute('fill', fAccent.stroke);
      dot.setAttribute('stroke', '#ffffff');
      dot.classList.add('fingertip-active');
    }
  });

  const wrapper = document.getElementById('keyboard-hands-wrapper');
  const tipEl = handsSvg.querySelector(`circle[data-tip="${primaryFinger}"]`);
  const keyEl = document.getElementById(`key-${targetCode}`);
  if (!wrapper || !tipEl || !keyEl) return;

  const wRect = wrapper.getBoundingClientRect();
  const tRect = tipEl.getBoundingClientRect();
  const kRect = keyEl.getBoundingClientRect();
  if (!wRect.width || !tRect.width || !kRect.width) return;

  const x1 = tRect.left + tRect.width / 2 - wRect.left;
  const y1 = tRect.top + tRect.height / 2 - wRect.top;
  const x2 = kRect.left + kRect.width / 2 - wRect.left;
  const y2 = kRect.top + kRect.height / 2 - wRect.top;
  const dist = Math.hypot(x2 - x1, y2 - y1);

  if (dist < 22) {
    // 目標鍵就在該休息手指正下方：顯示聚焦光環
    curveEl.classList.add('opacity-0');
    startDot.classList.add('opacity-0');
    homeRing.setAttribute('cx', x2.toFixed(1));
    homeRing.setAttribute('cy', y2.toFixed(1));
    homeRing.setAttribute('stroke', accent.stroke);
    homeRing.classList.remove('opacity-0');
  } else {
    homeRing.classList.add('opacity-0');
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2 - Math.min(28, dist * 0.22);

    curveEl.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    curveEl.setAttribute('stroke', accent.stroke);
    arrowPath.setAttribute('fill', accent.stroke);
    curveEl.classList.remove('opacity-0');

    startDot.setAttribute('cx', x1.toFixed(1));
    startDot.setAttribute('cy', y1.toFixed(1));
    startDot.setAttribute('fill', accent.stroke);
    startDot.classList.remove('opacity-0');
  }

  // 若需要 Shift，同步繪製「Shift 慣用指尖 → ShiftLeft / ShiftRight 鍵帽」的獨立引導曲線箭頭
  if (shiftCurveEl && shiftStartDot && shiftArrowPath) {
    const sTipEl = shiftFinger ? handsSvg.querySelector(`circle[data-tip="${shiftFinger}"]`) : null;
    const sKeyEl = recShiftCode ? document.getElementById(`key-${recShiftCode}`) : null;
    if (needShift && shiftFinger && sTipEl && sKeyEl) {
      const stRect = sTipEl.getBoundingClientRect();
      const skRect = sKeyEl.getBoundingClientRect();
      if (stRect.width && skRect.width) {
        const sx1 = stRect.left + stRect.width / 2 - wRect.left;
        const sy1 = stRect.top + stRect.height / 2 - wRect.top;
        const sx2 = skRect.left + skRect.width / 2 - wRect.left;
        const sy2 = skRect.top + skRect.height / 2 - wRect.top;
        const sDist = Math.hypot(sx2 - sx1, sy2 - sy1);
        const sMidX = (sx1 + sx2) / 2;
        const sMidY = (sy1 + sy2) / 2 - Math.min(24, sDist * 0.2);
        const sAccent = ZONE_ACCENT[shiftFinger] || ZONE_ACCENT.rp;
        shiftCurveEl.setAttribute('d', `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} Q ${sMidX.toFixed(1)} ${sMidY.toFixed(1)} ${sx2.toFixed(1)} ${sy2.toFixed(1)}`);
        shiftCurveEl.setAttribute('stroke', sAccent.stroke);
        shiftArrowPath.setAttribute('fill', sAccent.stroke);
        shiftCurveEl.classList.remove('opacity-0');
        shiftStartDot.setAttribute('cx', sx1.toFixed(1));
        shiftStartDot.setAttribute('cy', sy1.toFixed(1));
        shiftStartDot.setAttribute('fill', sAccent.stroke);
        shiftStartDot.classList.remove('opacity-0');
      } else {
        shiftCurveEl.classList.add('opacity-0');
        shiftStartDot.classList.add('opacity-0');
      }
    } else {
      shiftCurveEl.classList.add('opacity-0');
      shiftStartDot.classList.add('opacity-0');
    }
  }
}
