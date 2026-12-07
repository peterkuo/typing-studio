/**
 * ============================================================
 * 日語羅馬字入門與日常詞庫（100% 原創整理基本詞彙，零版權風險）
 * 支援：ヘボン式 (Hepburn) / 訓令式 (Kunrei-shiki) 雙拼法轉換
 * ============================================================
 */

const JA_DECKS_META = [
  { id: 'ja_kana_basic', label: '🇯🇵 五十音・基礎単語（小学生入門）' },
  { id: 'ja_daily_core', label: '🗾 日常・学校の基本単語' }
];

// 片假名轉平假名（方便統一轉羅馬字）
function katakanaToHiragana(str) {
  return String(str || '').replace(/[\u30a1-\u30f6]/g, ch =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

const JA_KANA_BASE = {
  'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
  'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
  'さ': 'sa', 'す': 'su', 'せ': 'se', 'そ': 'so',
  'た': 'ta', 'て': 'te', 'と': 'to',
  'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
  'は': 'ha', 'ひ': 'hi', 'へ': 'he', 'ほ': 'ho',
  'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
  'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
  'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
  'わ': 'wa', 'を': 'wo',
  'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
  'ざ': 'za', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
  'だ': 'da', 'ぢ': 'di', 'づ': 'du', 'で': 'de', 'ど': 'do',
  'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
  'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',
  'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
  'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
  'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
  'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
  'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
  'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
  'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
  'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo',
  'ー': '-'
};

const JA_STYLE_MAP = {
  hepburn: {
    'し': 'shi', 'ち': 'chi', 'つ': 'tsu', 'ふ': 'fu', 'じ': 'ji',
    'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho',
    'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho',
    'じゃ': 'ja', 'じゅ': 'ju', 'じょ': 'jo'
  },
  kunrei: {
    'し': 'si', 'ち': 'ti', 'つ': 'tu', 'ふ': 'hu', 'じ': 'zi',
    'しゃ': 'sya', 'しゅ': 'syu', 'しょ': 'syo',
    'ちゃ': 'tya', 'ちゅ': 'tyu', 'ちょ': 'tyo',
    'じゃ': 'zya', 'じゅ': 'zyu', 'じょ': 'zyo'
  }
};

function kanaToRomaji(rawKana, style = 'hepburn') {
  const hira = katakanaToHiragana(rawKana).trim();
  const sMap = JA_STYLE_MAP[style === 'kunrei' ? 'kunrei' : 'hepburn'];
  const lookup = (tok) => sMap[tok] || JA_KANA_BASE[tok] || null;

  let out = '';
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    // 促音 っ：重複下一個子音
    if (ch === 'っ') {
      const next2 = hira.slice(i + 1, i + 3);
      const next1 = hira[i + 1] || '';
      const nextRom = lookup(next2) || lookup(next1);
      if (nextRom && /^[a-z]/.test(nextRom)) {
        out += nextRom[0];
      }
      continue;
    }
    // 撥音 ん：字尾或後接母音/y/n 時用 nn，其餘用 n
    if (ch === 'ん') {
      const next2 = hira.slice(i + 1, i + 3);
      const next1 = hira[i + 1] || '';
      const nextRom = lookup(next2) || lookup(next1) || '';
      if (!nextRom || /^[aiueoyn-]/.test(nextRom)) {
        out += 'nn';
      } else {
        out += 'n';
      }
      continue;
    }
    const pair = hira.slice(i, i + 2);
    const pairRom = pair.length === 2 ? lookup(pair) : null;
    if (pairRom) {
      out += pairRom;
      i++;
      continue;
    }
    const oneRom = lookup(ch);
    if (oneRom) {
      out += oneRom;
    } else if (/^[a-z0-9-]$/i.test(ch)) {
      out += ch.toLowerCase();
    }
  }
  return out;
}

// 格式：[顯示字詞, 假名讀音, 相對詞頻權重, 簡短英文釋義]
const JA_RAW_DECKS = {
  ja_kana_basic: [
    ['あさ', 'あさ', 950, 'morning'], ['いぬ', 'いぬ', 940, 'dog'], ['うみ', 'うみ', 930, 'sea'],
    ['えき', 'えき', 920, 'station'], ['おちゃ', 'おちゃ', 910, 'tea'], ['かさ', 'かさ', 900, 'umbrella'],
    ['き', 'き', 890, 'tree'], ['くつ', 'くつ', 880, 'shoes'], ['けさ', 'けさ', 870, 'this morning'],
    ['こえ', 'こえ', 860, 'voice'], ['さかな', 'さかな', 850, 'fish'], ['しお', 'しお', 840, 'salt'],
    ['すし', 'すし', 835, 'sushi'], ['せかい', 'せかい', 830, 'world'], ['そら', 'そら', 825, 'sky'],
    ['たまご', 'たまご', 820, 'egg'], ['ちず', 'ちず', 815, 'map'], ['つき', 'つき', 810, 'moon'],
    ['てがみ', 'てがみ', 805, 'letter'], ['とけい', 'とけい', 800, 'clock'], ['なつ', 'なつ', 795, 'summer'],
    ['にく', 'にく', 790, 'meat'], ['ぬの', 'ぬの', 780, 'cloth'], ['ねこ', 'ねこ', 950, 'cat'],
    ['のり', 'のり', 775, 'seaweed'], ['はな', 'はな', 920, 'flower'], ['ひと', 'ひと', 940, 'person'],
    ['ふね', 'ふね', 770, 'ship'], ['へや', 'へや', 860, 'room'], ['ほし', 'ほし', 850, 'star'],
    ['まち', 'まち', 840, 'town'], ['みず', 'みず', 930, 'water'], ['むし', 'むし', 760, 'insect'],
    ['めがね', 'めがね', 780, 'glasses'], ['もり', 'もり', 810, 'forest'], ['やま', 'やま', 900, 'mountain'],
    ['ゆき', 'ゆき', 860, 'snow'], ['よる', 'よる', 890, 'night'], ['りんご', 'りんご', 920, 'apple'],
    ['れきし', 'れきし', 750, 'history'], ['ろく', 'ろく', 740, 'six'], ['わたし', 'わたし', 960, 'I / me'],
    ['にほん', 'にほん', 950, 'Japan'], ['ほん', 'ほん', 910, 'book'], ['かばん', 'かばん', 830, 'bag'],
    ['つくえ', 'つくえ', 820, 'desk'], ['いす', 'いす', 815, 'chair'], ['まど', 'まど', 810, 'window'],
    ['あめ', 'あめ', 880, 'rain'], ['かぜ', 'かぜ', 870, 'wind'], ['くも', 'くも', 820, 'cloud'],
    ['はる', 'はる', 850, 'spring'], ['あき', 'あき', 845, 'autumn'], ['ふゆ', 'ふゆ', 840, 'winter'],
    ['かわ', 'かわ', 835, 'river'], ['いけ', 'いけ', 760, 'pond'], ['はし', 'はし', 800, 'bridge'],
    ['みち', 'みち', 850, 'road'], ['くるま', 'くるま', 890, 'car'], ['バス', 'ばす', 830, 'bus'],
    ['パン', 'ぱん', 880, 'bread'], ['ごはん', 'ごはん', 910, 'rice / meal'], ['みそ', 'みそ', 770, 'miso'],
    ['うどん', 'うどん', 820, 'udon'], ['そば', 'そば', 800, 'soba'], ['カレー', 'かれー', 850, 'curry'],
    ['ケーキ', 'けーき', 840, 'cake'], ['ミルク', 'みるく', 790, 'milk'], ['バナナ', 'ばなな', 830, 'banana'],
    ['みかん', 'みかん', 820, 'orange'], ['いちご', 'いちご', 840, 'strawberry'], ['ぶどう', 'ぶどう', 790, 'grape'],
    ['すいか', 'すいか', 800, 'watermelon'], ['とまと', 'とまと', 780, 'tomato'], ['とり', 'とり', 830, 'bird'],
    ['くま', 'くま', 790, 'bear'], ['うさぎ', 'うさぎ', 810, 'rabbit'], ['かめ', 'かめ', 760, 'turtle'],
    ['さる', 'さる', 770, 'monkey'], ['うま', 'うま', 780, 'horse'], ['うし', 'うし', 770, 'cow'],
    ['あか', 'あか', 860, 'red'], ['あお', 'あお', 860, 'blue'], ['しろ', 'しろ', 850, 'white'],
    ['くろ', 'くろ', 845, 'black'], ['みどり', 'みどり', 830, 'green'], ['きいろ', 'きいろ', 820, 'yellow'],
    ['いち', 'いち', 880, 'one'], ['に', 'に', 870, 'two'], ['さん', 'さん', 865, 'three'],
    ['よん', 'よん', 850, 'four'], ['ご', 'ご', 845, 'five'], ['なな', 'なな', 830, 'seven'],
    ['はち', 'はち', 825, 'eight'], ['きゅう', 'きゅう', 820, 'nine'], ['じゅう', 'じゅう', 840, 'ten'],
    ['おはよう', 'おはよう', 960, 'good morning'], ['こんにちは', 'こんにちは', 960, 'hello'],
    ['こんばんは', 'こんばんは', 880, 'good evening'], ['ありがとう', 'ありがとう', 980, 'thank you'],
    ['さようなら', 'さようなら', 870, 'goodbye'], ['すみません', 'すみません', 930, 'excuse me'],
    ['おやすみ', 'おやすみ', 860, 'good night'], ['またね', 'またね', 890, 'see you'],
    ['はい', 'はい', 950, 'yes'], ['いいえ', 'いいえ', 910, 'no'], ['すき', 'すき', 930, 'like'],
    ['たのしい', 'たのしい', 900, 'fun'], ['うれしい', 'うれしい', 890, 'happy'], ['おいしい', 'おいしい', 920, 'delicious'],
    ['おおきい', 'おおきい', 880, 'big'], ['ちいさい', 'ちいさい', 870, 'small'], ['あたらしい', 'あたらしい', 860, 'new'],
    ['ふるい', 'ふるい', 820, 'old'], ['はやい', 'はやい', 850, 'fast / early'], ['たかい', 'たかい', 840, 'high / tall'],
    ['ながい', 'ながい', 830, 'long'], ['みじかい', 'みじかい', 800, 'short'], ['あつい', 'あつい', 850, 'hot'],
    ['さむい', 'さむい', 845, 'cold'], ['きょう', 'きょう', 950, 'today'], ['あした', 'あした', 940, 'tomorrow'],
    ['きのう', 'きのう', 910, 'yesterday'], ['いま', 'いま', 960, 'now'], ['ここ', 'ここ', 930, 'here']
  ],
  ja_daily_core: [
    ['学校', 'がっこう', 960, 'school'], ['先生', 'せんせい', 955, 'teacher'], ['生徒', 'せいと', 880, 'student'],
    ['友達', 'ともだち', 950, 'friend'], ['家族', 'かぞく', 930, 'family'], ['勉強', 'べんきょう', 940, 'study'],
    ['授業', 'じゅぎょう', 890, 'class'], ['宿題', 'しゅくだい', 885, 'homework'], ['教室', 'きょうしつ', 870, 'classroom'],
    ['図書館', 'としょかん', 890, 'library'], ['体育館', 'たいいくかん', 820, 'gym'], ['黒板', 'こくばん', 790, 'blackboard'],
    ['鉛筆', 'えんぴつ', 840, 'pencil'], ['ノート', 'のーと', 870, 'notebook'], ['辞書', 'じしょ', 830, 'dictionary'],
    ['国語', 'こくご', 850, 'Japanese'], ['算数', 'さんすう', 845, 'math'], ['理科', 'りか', 840, 'science'],
    ['社会', 'しゃかい', 860, 'social studies'], ['英語', 'えいご', 910, 'English'], ['音楽', 'おんがく', 900, 'music'],
    ['体育', 'たいいく', 840, 'PE'], ['図工', 'ずこう', 780, 'arts & crafts'], ['給食', 'きゅうしょく', 830, 'school lunch'],
    ['パソコン', 'ぱそこん', 920, 'PC'], ['タブレット', 'たぶれっと', 890, 'tablet'], ['キーボード', 'きーぼーど', 910, 'keyboard'],
    ['タイピング', 'たいぴんぐ', 920, 'typing'], ['画面', 'がめん', 860, 'screen'], ['練習', 'れんしゅう', 930, 'practice'],
    ['時間', 'じかん', 960, 'time'], ['毎日', 'まいにち', 940, 'every day'], ['今週', 'こんしゅう', 880, 'this week'],
    ['来年', 'らいねん', 850, 'next year'], ['天気', 'てんき', 930, 'weather'], ['季節', 'きせつ', 860, 'season'],
    ['電車', 'でんしゃ', 920, 'train'], ['自転車', 'じてんしゃ', 890, 'bicycle'], ['飛行機', 'ひこうき', 860, 'airplane'],
    ['新幹線', 'しんかんせん', 850, 'bullet train'], ['空港', 'くうこう', 840, 'airport'], ['公園', 'こうえん', 900, 'park'],
    ['病院', 'びょういん', 880, 'hospital'], ['銀行', 'ぎんこう', 830, 'bank'], ['郵便局', 'ゆうびんきょく', 800, 'post office'],
    ['コンビニ', 'こんびに', 900, 'convenience store'], ['スーパー', 'すーぱー', 870, 'supermarket'], ['レストラン', 'れすとらん', 860, 'restaurant'],
    ['コーヒー', 'こーひー', 910, 'coffee'], ['ラーメン', 'らーめん', 900, 'ramen'], ['お弁当', 'おべんとう', 880, 'bento'],
    ['朝ご飯', 'あさごはん', 870, 'breakfast'], ['昼ご飯', 'ひるごはん', 860, 'lunch'], ['晩ご飯', 'ばんごはん', 860, 'dinner'],
    ['料理', 'りょうり', 900, 'cooking'], ['野菜', 'やさい', 870, 'vegetables'], ['果物', 'くだもの', 850, 'fruit'],
    ['仕事', 'しごと', 940, 'work'], ['会社', 'かいしゃ', 920, 'company'], ['会議', 'かいぎ', 870, 'meeting'],
    ['電話', 'でんわ', 910, 'phone'], ['メール', 'めーる', 890, 'email'], ['写真', 'しゃしん', 910, 'photo'],
    ['映画', 'えいが', 900, 'movie'], ['旅行', 'りょこう', 910, 'travel'], ['趣味', 'しゅみ', 880, 'hobby'],
    ['運動', 'うんどう', 870, 'exercise'], ['野球', 'やきゅう', 860, 'baseball'], ['サッカー', 'さっかー', 870, 'soccer'],
    ['水泳', 'すいえい', 820, 'swimming'], ['散歩', 'さんぽ', 880, 'walk'], ['買い物', 'かいもの', 900, 'shopping'],
    ['東京', 'とうきょう', 930, 'Tokyo'], ['大阪', 'おおさか', 890, 'Osaka'], ['京都', 'きょうと', 900, 'Kyoto'],
    ['北海道', 'ほっかいどう', 860, 'Hokkaido'], ['沖縄', 'おきなわ', 850, 'Okinawa'], ['富士山', 'ふじさん', 870, 'Mt. Fuji'],
    ['桜', 'さくら', 910, 'cherry blossom'], ['紅葉', 'もみじ', 840, 'autumn leaves'], ['温泉', 'おんせん', 880, 'hot spring'],
    ['祭り', 'まつり', 860, 'festival'], ['文化', 'ぶんか', 870, 'culture'], ['自然', 'しぜん', 890, 'nature'],
    ['健康', 'けんこう', 880, 'health'], ['安全', 'あんぜん', 890, 'safety'], ['平和', 'へいわ', 870, 'peace'],
    ['未来', 'みらい', 900, 'future'], ['希望', 'きぼう', 870, 'hope'], ['努力', 'どりょく', 880, 'effort'],
    ['目標', 'もくひょう', 870, 'goal'], ['成功', 'せいこう', 880, 'success'], ['感謝', 'かんしゃ', 890, 'gratitude'],
    ['笑顔', 'えがお', 910, 'smile'], ['気持ち', 'きもち', 920, 'feeling'], ['約束', 'やくそく', 880, 'promise'],
    ['準備', 'じゅんび', 890, 'preparation'], ['確認', 'かくにん', 880, 'check'], ['説明', 'せつめい', 870, 'explanation'],
    ['質問', 'しつもん', 890, 'question'], ['答え', 'こたえ', 900, 'answer'], ['理由', 'りゆう', 890, 'reason'],
    ['大切', 'たいせつ', 920, 'important'], ['元気', 'げんき', 930, 'healthy / energetic'], ['大丈夫', 'だいじょうぶ', 940, 'okay'],
    ['頑張る', 'がんばる', 930, 'do one\'s best'], ['食べる', 'たべる', 940, 'eat'], ['飲む', 'のむ', 920, 'drink'],
    ['見る', 'みる', 950, 'see'], ['聞く', 'きく', 930, 'listen'], ['話す', 'はなす', 930, 'speak'],
    ['読む', 'よむ', 920, 'read'], ['書く', 'かく', 920, 'write'], ['行く', 'いく', 950, 'go'],
    ['来る', 'くる', 940, 'come'], ['帰る', 'かえる', 920, 'return home'], ['作る', 'つくる', 930, 'make'],
    ['買う', 'かう', 920, 'buy'], ['使う', 'つかう', 930, 'use'], ['覚える', 'おぼえる', 900, 'memorize'],
    ['調べる', 'しらべる', 880, 'search / check'], ['考える', 'かんがえる', 910, 'think'], ['始まる', 'はじまる', 890, 'begin']
  ]
};

function buildJaDeckPool(deckId, romajiStyle = 'hepburn') {
  const raw = JA_RAW_DECKS[deckId] || JA_RAW_DECKS.ja_kana_basic;
  return raw.map(([word, kana, freq, gloss], idx) => {
    const romaji = kanaToRomaji(kana, romajiStyle);
    const codes = [];
    for (const ch of romaji) {
      const c = EN_CHAR_TO_CODE[ch];
      if (c) codes.push(c);
    }
    return {
      word,
      kana,
      romaji,
      codes,
      freq,
      rank: idx + 1,
      gloss: gloss || ''
    };
  }).filter(item => item.codes.length > 0);
}

let currentJaDeckId = 'ja_kana_basic';
let currentJaRomajiStyle = 'hepburn';
let defaultJaWordPool = buildJaDeckPool(currentJaDeckId, currentJaRomajiStyle);
let activeJaWordPool = [...defaultJaWordPool];

function selectJaDeck(deckId, romajiStyle = currentJaRomajiStyle) {
  currentJaDeckId = JA_RAW_DECKS[deckId] ? deckId : 'ja_kana_basic';
  currentJaRomajiStyle = romajiStyle === 'kunrei' ? 'kunrei' : 'hepburn';
  defaultJaWordPool = buildJaDeckPool(currentJaDeckId, currentJaRomajiStyle);
  activeJaWordPool = [...defaultJaWordPool];
  return activeJaWordPool;
}

function parseCustomJaText(rawText, romajiStyle = currentJaRomajiStyle) {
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
    const romaji = kanaToRomaji(word, romajiStyle);
    const codes = [];
    for (const ch of romaji) {
      const c = EN_CHAR_TO_CODE[ch];
      if (c) codes.push(c);
    }
    if (codes.length > 0) {
      items.push({ word, kana: word, romaji, codes, freq, rank: items.length + 1, gloss });
    }
  }
  return items;
}
