/**
 * ============================================================
 * 韓文 2-Set (두벌식) Unicode 自動拆字引擎與基礎詞庫
 * 100% 原創整理基礎日常語彙，零版權風險；專注入門盲打（避開 Shift 雙子音）
 * ============================================================
 */

const KO_DECKS_META = [
  { id: 'ko_basic', label: '🇰🇷 기초 한글 단어（초등 입문）' },
  { id: 'ko_daily', label: '🏫 일상・학교 필수 단어' }
];

const KO_CODE_TO_JAMO = {
  KeyQ: 'ㅂ', KeyW: 'ㅈ', KeyE: 'ㄷ', KeyR: 'ㄱ', KeyT: 'ㅅ',
  KeyY: 'ㅛ', KeyU: 'ㅕ', KeyI: 'ㅑ', KeyO: 'ㅐ', KeyP: 'ㅔ',
  KeyA: 'ㅁ', KeyS: 'ㄴ', KeyD: 'ㅇ', KeyF: 'ㄹ', KeyG: 'ㅎ',
  KeyH: 'ㅗ', KeyJ: 'ㅓ', KeyK: 'ㅏ', KeyL: 'ㅣ',
  KeyZ: 'ㅋ', KeyX: 'ㅌ', KeyC: 'ㅊ', KeyV: 'ㅍ',
  KeyB: 'ㅠ', KeyN: 'ㅜ', KeyM: 'ㅡ'
};

const KO_JAMO_TO_CODE = {};
Object.entries(KO_CODE_TO_JAMO).forEach(([code, jamo]) => {
  KO_JAMO_TO_CODE[jamo] = code;
});

const KO_CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const KO_JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const KO_JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

// 複合母音與複合終聲拆解為單鍵序列
// （雙子音／雙母音改由 KO_SHIFT_JAMO 以「Shift + 基礎鍵」真實輸入，不再用基礎鍵替代）
const KO_COMPOUND_MAP = {
  'ㅘ': ['ㅗ','ㅏ'], 'ㅙ': ['ㅗ','ㅐ'], 'ㅚ': ['ㅗ','ㅣ'],
  'ㅝ': ['ㅜ','ㅓ'], 'ㅞ': ['ㅜ','ㅔ'], 'ㅟ': ['ㅜ','ㅣ'], 'ㅢ': ['ㅡ','ㅣ'],
  'ㄳ': ['ㄱ','ㅅ'], 'ㄵ': ['ㄴ','ㅈ'], 'ㄶ': ['ㄴ','ㅎ'],
  'ㄺ': ['ㄹ','ㄱ'], 'ㄻ': ['ㄹ','ㅁ'], 'ㄼ': ['ㄹ','ㅂ'], 'ㄽ': ['ㄹ','ㅅ'],
  'ㄾ': ['ㄹ','ㅌ'], 'ㄿ': ['ㄹ','ㅍ'], 'ㅀ': ['ㄹ','ㅎ'], 'ㅄ': ['ㅂ','ㅅ']
};

// 2-Set 標準 Shift 層：雙子音 ㄲㄸㅃㅆㅉ（左手→按右 Shift）、雙母音 ㅒㅖ（右手→按左 Shift）
const KO_SHIFT_JAMO = {
  'ㅃ': 'KeyQ', 'ㅉ': 'KeyW', 'ㄸ': 'KeyE', 'ㄲ': 'KeyR', 'ㅆ': 'KeyT',
  'ㅒ': 'KeyO', 'ㅖ': 'KeyP'
};
const KO_CODE_TO_SHIFT_JAMO = {};
Object.entries(KO_SHIFT_JAMO).forEach(([jamo, code]) => {
  KO_CODE_TO_SHIFT_JAMO[code] = jamo;
});

function hangulCharToJamos(ch) {
  const cp = ch.charCodeAt(0);
  if (cp >= 0xAC00 && cp <= 0xD7A3) {
    const idx = cp - 0xAC00;
    const cho = KO_CHO[Math.floor(idx / 588)];
    const jung = KO_JUNG[Math.floor((idx % 588) / 28)];
    const jong = KO_JONG[idx % 28];
    const parts = [cho, jung];
    if (jong) parts.push(jong);
    const expanded = [];
    for (const p of parts) {
      if (KO_COMPOUND_MAP[p]) {
        expanded.push(...KO_COMPOUND_MAP[p]);
      } else if (KO_JAMO_TO_CODE[p] || KO_SHIFT_JAMO[p]) {
        expanded.push(p);
      } else {
        return null;
      }
    }
    return expanded;
  }
  if (KO_JAMO_TO_CODE[ch] || KO_SHIFT_JAMO[ch]) return [ch];
  return null;
}

function hangulWordToSpec(word) {
  const chars = [];
  for (const ch of Array.from(word)) {
    const jamos = hangulCharToJamos(ch);
    if (!jamos || jamos.length === 0) return null;
    const codes = jamos.map(j => KO_SHIFT_JAMO[j]
      ? { sym: j, code: KO_SHIFT_JAMO[j], shift: true }
      : { sym: j, code: KO_JAMO_TO_CODE[j], shift: false });
    if (codes.some(c => !c.code)) return null;
    chars.push({ c: ch, codes });
  }
  return chars.length > 0 ? chars : null;
}

const KO_RAW_DECKS = {
  ko_basic: [
    ['나', 980, 'I / me'], ['너', 960, 'you'], ['물', 950, 'water'], ['밥', 945, 'rice / meal'],
    ['집', 940, 'home'], ['길', 930, 'road'], ['별', 920, 'star'], ['달', 915, 'moon'],
    ['해', 910, 'sun'], ['비', 905, 'rain'], ['눈', 900, 'snow / eye'], ['손', 895, 'hand'],
    ['발', 890, 'foot'], ['입', 885, 'mouth'], ['코', 880, 'nose'], ['귀', 875, 'ear'],
    ['책', 935, 'book'], ['공', 870, 'ball'], ['문', 865, 'door'], ['산', 910, 'mountain'],
    ['강', 900, 'river'], ['숲', 860, 'forest'], ['불', 855, 'fire'], ['빛', 850, 'light'],
    ['가방', 930, 'bag'], ['나무', 925, 'tree'], ['바다', 940, 'sea'], ['사과', 935, 'apple'],
    ['하늘', 945, 'sky'], ['구름', 910, 'cloud'], ['바람', 915, 'wind'], ['우산', 890, 'umbrella'],
    ['모자', 885, 'hat'], ['신발', 895, 'shoes'], ['시계', 880, 'clock'], ['안경', 875, 'glasses'],
    ['의자', 890, 'chair'], ['책상', 895, 'desk'], ['창문', 885, 'window'], ['거울', 870, 'mirror'],
    ['연필', 910, 'pencil'], ['공책', 900, 'notebook'], ['지우개', 875, 'eraser'], ['가위', 860, 'scissors'],
    ['강아지', 920, 'puppy'], ['고양이', 930, 'cat'], ['사자', 855, 'lion'], ['호랑이', 870, 'tiger'],
    ['토끼', 850, 'rabbit'], ['거북이', 845, 'turtle'], ['물고기', 880, 'fish'], ['나비', 860, 'butterfly'],
    ['포도', 870, 'grape'], ['수박', 880, 'watermelon'], ['바나나', 890, 'banana'], ['우유', 910, 'milk'],
    ['김치', 930, 'kimchi'], ['라면', 925, 'ramen'], ['만두', 885, 'dumpling'], ['과자', 895, 'snack'],
    ['아침', 930, 'morning'], ['점심', 920, 'lunch'], ['저녁', 925, 'evening'], ['오늘', 960, 'today'],
    ['내일', 950, 'tomorrow'], ['어제', 935, 'yesterday'], ['지금', 955, 'now'], ['여기', 940, 'here'],
    ['봄', 890, 'spring'], ['여름', 900, 'summer'], ['가을', 895, 'autumn'], ['겨울', 905, 'winter'],
    ['하나', 920, 'one'], ['둘', 910, 'two'], ['셋', 905, 'three'], ['넷', 900, 'four'],
    ['다섯', 890, 'five'], ['여섯', 880, 'six'], ['일곱', 875, 'seven'], ['여덟', 870, 'eight'],
    ['아홉', 865, 'nine'], ['열', 885, 'ten'], ['엄마', 950, 'mom'], ['아빠', 945, 'dad'],
    ['언니', 900, 'older sister'], ['누나', 895, 'older sister'], ['형', 890, 'older brother'], ['동생', 910, 'younger sibling'],
    ['안녕', 975, 'hello'], ['고마워', 955, 'thanks'], ['사랑', 970, 'love'], ['행복', 940, 'happiness'],
    ['미소', 910, 'smile'], ['노래', 935, 'song'], ['춤', 880, 'dance'], ['그림', 905, 'drawing'],
    ['사진', 920, 'photo'], ['편지', 900, 'letter'], ['선물', 915, 'gift'], ['놀이', 890, 'play'],
    ['한국', 960, 'Korea'], ['한글', 955, 'Hangul'], ['서울', 945, 'Seoul'], ['부산', 910, 'Busan'],
    ['제주', 905, 'Jeju'], ['김밥', 920, 'gimbap'], ['비빔밥', 900, 'bibimbap'], ['불고기', 895, 'bulgogi']
  ],
  ko_daily: [
    ['학교', 965, 'school'], ['선생님', 955, 'teacher'], ['학생', 945, 'student'], ['친구', 960, 'friend'],
    ['가족', 940, 'family'], ['교실', 910, 'classroom'], ['도서관', 920, 'library'], ['운동장', 890, 'playground'],
    ['공부', 950, 'study'], ['숙제', 925, 'homework'], ['시험', 915, 'exam'], ['수업', 930, 'class'],
    ['국어', 895, 'Korean'], ['수학', 910, 'math'], ['과학', 905, 'science'], ['영어', 935, 'English'],
    ['역사', 890, 'history'], ['음악', 925, 'music'], ['미술', 885, 'art'], ['체육', 890, 'PE'],
    ['컴퓨터', 940, 'computer'], ['키보드', 935, 'keyboard'], ['화면', 910, 'screen'], ['타자', 950, 'typing'],
    ['연습', 955, 'practice'], ['인터넷', 915, 'internet'], ['휴대폰', 920, 'phone'], ['메시지', 895, 'message'],
    ['시간', 960, 'time'], ['매일', 940, 'every day'], ['주말', 925, 'weekend'], ['방학', 915, 'vacation'],
    ['생일', 930, 'birthday'], ['약속', 920, 'promise'], ['계획', 905, 'plan'], ['목표', 910, 'goal'],
    ['날씨', 940, 'weather'], ['계절', 900, 'season'], ['자연', 910, 'nature'], ['환경', 895, 'environment'],
    ['지하철', 925, 'subway'], ['버스', 930, 'bus'], ['기차', 910, 'train'], ['비행기', 915, 'airplane'],
    ['자전거', 920, 'bicycle'], ['자동차', 915, 'car'], ['공항', 900, 'airport'], ['여행', 945, 'travel'],
    ['공원', 925, 'park'], ['병원', 920, 'hospital'], ['약국', 895, 'pharmacy'], ['은행', 900, 'bank'],
    ['시장', 905, 'market'], ['식당', 920, 'restaurant'], ['카페', 935, 'cafe'], ['서점', 895, 'bookstore'],
    ['커피', 940, 'coffee'], ['주스', 900, 'juice'], ['요리', 925, 'cooking'], ['음식', 935, 'food'],
    ['과일', 915, 'fruit'], ['채소', 895, 'vegetable'], ['운동', 930, 'exercise'], ['축구', 915, 'soccer'],
    ['야구', 910, 'baseball'], ['농구', 890, 'basketball'], ['수영', 895, 'swimming'], ['산책', 915, 'walk'],
    ['영화', 940, 'movie'], ['드라마', 925, 'drama'], ['취미', 920, 'hobby'], ['독서', 905, 'reading'],
    ['건강', 935, 'health'], ['안전', 925, 'safety'], ['평화', 910, 'peace'], ['미래', 930, 'future'],
    ['희망', 920, 'hope'], ['노력', 925, 'effort'], ['성공', 920, 'success'], ['감사', 950, 'gratitude'],
    ['마음', 945, 'heart / mind'], ['생각', 950, 'thought'], ['기분', 935, 'mood'], ['이야기', 940, 'story'],
    ['질문', 925, 'question'], ['대답', 920, 'answer'], ['이유', 930, 'reason'], ['방법', 925, 'method'],
    ['준비', 930, 'preparation'], ['시작', 945, 'start'], ['도전', 925, 'challenge'], ['경험', 920, 'experience'],
    ['먹다', 940, 'eat'], ['마시다', 925, 'drink'], ['보다', 950, 'see'], ['듣다', 930, 'listen'],
    ['말하다', 935, 'speak'], ['읽다', 925, 'read'], ['가다', 955, 'go'], ['오다', 945, 'come'],
    ['만들다', 930, 'make'], ['배우다', 940, 'learn'], ['돕다', 915, 'help'], ['웃다', 935, 'smile']
  ]
};

function buildKoDeckPool(deckId) {
  const raw = KO_RAW_DECKS[deckId] || KO_RAW_DECKS.ko_basic;
  return raw.map(([word, freq, gloss], idx) => {
    const chars = hangulWordToSpec(word);
    if (!chars) return null;
    return { word, chars, freq, rank: idx + 1, gloss: gloss || '' };
  }).filter(Boolean);
}

let currentKoDeckId = 'ko_basic';
let defaultKoWordPool = buildKoDeckPool(currentKoDeckId);
let activeKoWordPool = [...defaultKoWordPool];

function selectKoDeck(deckId) {
  currentKoDeckId = KO_RAW_DECKS[deckId] ? deckId : 'ko_basic';
  defaultKoWordPool = buildKoDeckPool(currentKoDeckId);
  activeKoWordPool = [...defaultKoWordPool];
  return activeKoWordPool;
}

function parseCustomKoText(rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const items = [];
  for (const line of lines) {
    const parts = line.split(/[,\t]+/).map(s => s.trim()).filter(Boolean);
    const word = parts[0];
    if (!word) continue;
    let freq = 100;
    let gloss = '';
    if (parts.length >= 3 && /^\d+$/.test(parts[1])) {
      freq = Math.max(1, Number(parts[1]));
      gloss = parts.slice(2).join(', ');
    } else if (parts.length >= 2) {
      if (/^\d+$/.test(parts[1])) freq = Math.max(1, Number(parts[1]));
      else gloss = parts.slice(1).join(', ');
    }
    const chars = hangulWordToSpec(word);
    if (chars) {
      items.push({ word, chars, freq, rank: items.length + 1, gloss });
    }
  }
  return items;
}
