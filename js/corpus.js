/**
 * ============================================================
 * 台灣學生五大繁體中文詞庫（全部採台灣標準注音 + 真實語料詞頻）
 *
 * 1. tbcl_3000  — 國中常用高頻 3,000 詞（國教院 TBCL 第 1～5 級，預設）
 * 2. tbcl_basic — 國小基礎核心詞（國教院 TBCL 第 1～3 級）
 * 3. tbcl_adv   — 作文進階修辭詞（國教院 TBCL 第 5～7 級）
 * 4. tw_idioms  — 國中小必背四字成語（TBCL + 新酷音台灣標準注音）
 * 5. tw_life    — 台灣美食、景點與校園生活（新酷音台灣標準注音）
 *
 * 資料來源：國家教育研究院《臺灣華語文能力基準 (TBCL)》+ 新酷音詞庫 (libchewing tsi.csv)
 * ============================================================
 */

const ZH_DECKS_META = [
  { id: 'tbcl_3000',  label: '📚 國中常用高頻 3,000 詞 (TBCL Lv.1-5)' },
  { id: 'tbcl_basic', label: '🌱 國小基礎核心詞 (TBCL Lv.1-3)' },
  { id: 'tbcl_adv',   label: '✍️ 作文進階修辭詞 (TBCL Lv.5-7)' },
  { id: 'tw_idioms',  label: '🏮 國中小必背四字成語 (打字背成語)' },
  { id: 'tw_life',    label: '🧋 台灣美食、景點與校園日常' }
];

const FALLBACK_WORD_DICT = [
  { word: '台灣', chars: [{ c: '台', z: 'ㄊㄞˊ' }, { c: '灣', z: 'ㄨㄢ ' }] },
  { word: '我們', chars: [{ c: '我', z: 'ㄨㄛˇ' }, { c: '們', z: 'ㄇㄣ˙' }] },
  { word: '學校', chars: [{ c: '學', z: 'ㄒㄩㄝˊ' }, { c: '校', z: 'ㄒㄧㄠˋ' }] },
  { word: '老師', chars: [{ c: '老', z: 'ㄌㄠˇ' }, { c: '師', z: 'ㄕ ' }] },
  { word: '朋友', chars: [{ c: '朋', z: 'ㄆㄥˊ' }, { c: '友', z: 'ㄧㄡˇ' }] }
];

const TW_WORD_OVERRIDES = {
  '垃圾': ['ㄌㄜˋ', 'ㄙㄜˋ'],
  '星期': ['ㄒㄧㄥ ', 'ㄑㄧˊ'],
  '企業': ['ㄑㄧˋ', 'ㄧㄝˋ'],
  '品質': ['ㄆㄧㄣˇ', 'ㄓˊ'],
  '研究': ['ㄧㄢˊ', 'ㄐㄧㄡˋ'],
  '微笑': ['ㄨㄟˊ', 'ㄒㄧㄠˋ'],
  '危險': ['ㄨㄟˊ', 'ㄒㄧㄢˇ'],
  '法國': ['ㄈㄚˋ', 'ㄍㄨㄛˊ'],
  '角色': ['ㄐㄩㄝˊ', 'ㄙㄜˋ'],
  '熟悉': ['ㄕㄡˊ', 'ㄒㄧ '],
  '提供': ['ㄊㄧˊ', 'ㄍㄨㄥ '],
  '處理': ['ㄔㄨˇ', 'ㄌㄧˇ'],
  '便宜': ['ㄆㄧㄢˊ', 'ㄧˊ'],
  '朋友': ['ㄆㄥˊ', 'ㄧㄡˇ'],
  '什麼': ['ㄕㄣˊ', 'ㄇㄜ˙'],
  '怎麼': ['ㄗㄣˇ', 'ㄇㄜ˙'],
  '因為': ['ㄧㄣ ', 'ㄨㄟˋ'],
  '所以': ['ㄙㄨㄛˇ', 'ㄧˇ'],
  '應該': ['ㄧㄥ ', 'ㄍㄞ '],
  '覺得': ['ㄐㄩㄝˊ', 'ㄉㄜ˙'],
  '我們': ['ㄨㄛˇ', 'ㄇㄣ˙']
};

const PY_WHOLE_MAP = {
  zhi: 'ㄓ', chi: 'ㄔ', shi: 'ㄕ', ri: 'ㄖ',
  zi: 'ㄗ', ci: 'ㄘ', si: 'ㄙ',
  yi: 'ㄧ', wu: 'ㄨ', yu: 'ㄩ',
  ye: 'ㄧㄝ', yue: 'ㄩㄝ', yuan: 'ㄩㄢ',
  yin: 'ㄧㄣ', yun: 'ㄩㄣ', ying: 'ㄧㄥ',
  er: 'ㄦ', r: 'ㄦ',
  ya: 'ㄧㄚ', yo: 'ㄧㄛ', yao: 'ㄧㄠ', you: 'ㄧㄡ', yan: 'ㄧㄢ', yang: 'ㄧㄤ', yong: 'ㄩㄥ',
  wa: 'ㄨㄚ', wo: 'ㄨㄛ', wai: 'ㄨㄞ', wei: 'ㄨㄟ', wan: 'ㄨㄢ', wen: 'ㄨㄣ', wang: 'ㄨㄤ', weng: 'ㄨㄥ'
};

const PY_INITIALS = {
  zh: 'ㄓ', ch: 'ㄔ', sh: 'ㄕ',
  b: 'ㄅ', p: 'ㄆ', m: 'ㄇ', f: 'ㄈ',
  d: 'ㄉ', t: 'ㄊ', n: 'ㄋ', l: 'ㄌ',
  g: 'ㄍ', k: 'ㄎ', h: 'ㄏ',
  j: 'ㄐ', q: 'ㄑ', x: 'ㄒ',
  r: 'ㄖ', z: 'ㄗ', c: 'ㄘ', s: 'ㄙ'
};

const PY_FINALS = {
  a: 'ㄚ', o: 'ㄛ', e: 'ㄜ', ai: 'ㄞ', ei: 'ㄟ', ao: 'ㄠ', ou: 'ㄡ',
  an: 'ㄢ', en: 'ㄣ', ang: 'ㄤ', eng: 'ㄥ', er: 'ㄦ',
  i: 'ㄧ', ia: 'ㄧㄚ', ie: 'ㄧㄝ', iao: 'ㄧㄠ', iu: 'ㄧㄡ', iou: 'ㄧㄡ',
  ian: 'ㄧㄢ', in: 'ㄧㄣ', iang: 'ㄧㄤ', ing: 'ㄧㄥ', iong: 'ㄩㄥ',
  u: 'ㄨ', ua: 'ㄨㄚ', uo: 'ㄨㄛ', uai: 'ㄨㄞ', ui: 'ㄨㄟ', uei: 'ㄨㄟ',
  uan: 'ㄨㄢ', un: 'ㄨㄣ', uen: 'ㄨㄣ', uang: 'ㄨㄤ', ong: 'ㄨㄥ', ueng: 'ㄨㄥ',
  v: 'ㄩ', ü: 'ㄩ', ve: 'ㄩㄝ', üe: 'ㄩㄝ', van: 'ㄩㄢ', üan: 'ㄩㄢ', vn: 'ㄩㄣ', ün: 'ㄩㄣ'
};

function pinyinSyllableToZhuyin(pyRaw) {
  if (!pyRaw) return null;
  const cleaned = pyRaw.toLowerCase().trim().replace(/u:/g, 'v').replace(/ü/g, 'v');
  const match = cleaned.match(/^([a-zv]+)([0-5]?)$/);
  if (!match) return null;

  const base = match[1];
  const toneNum = match[2];
  let toneSym = ' ';
  if (toneNum === '2') toneSym = 'ˊ';
  else if (toneNum === '3') toneSym = 'ˇ';
  else if (toneNum === '4') toneSym = 'ˋ';
  else if (toneNum === '0' || toneNum === '5' || toneNum === '') toneSym = '˙';

  if (PY_WHOLE_MAP[base]) return PY_WHOLE_MAP[base] + toneSym;

  let init = '';
  let rest = base;
  const twoChar = base.slice(0, 2);
  if (twoChar === 'zh' || twoChar === 'ch' || twoChar === 'sh') {
    init = PY_INITIALS[twoChar];
    rest = base.slice(2);
  } else if (PY_INITIALS[base[0]]) {
    init = PY_INITIALS[base[0]];
    rest = base.slice(1);
    if ((base[0] === 'j' || base[0] === 'q' || base[0] === 'x') && rest.startsWith('u')) {
      rest = 'v' + rest.slice(1);
    }
  }

  const fin = PY_FINALS[rest];
  if (!fin) return null;
  return init + fin + toneSym;
}

const BUILTIN_ZHUYIN_MAP = {};

function wordToZhuyinItem(word) {
  const charsArr = Array.from(word);

  if (BUILTIN_ZHUYIN_MAP[word]) {
    const syls = BUILTIN_ZHUYIN_MAP[word].split('|');
    if (syls.length === charsArr.length) {
      return {
        word,
        chars: charsArr.map((c, i) => ({ c, z: syls[i] }))
      };
    }
  }

  if (TW_WORD_OVERRIDES[word] && TW_WORD_OVERRIDES[word].length === charsArr.length) {
    return {
      word,
      chars: charsArr.map((c, i) => ({ c, z: TW_WORD_OVERRIDES[word][i] }))
    };
  }

  if (window.pinyinPro && typeof window.pinyinPro.pinyin === 'function') {
    const pyArr = window.pinyinPro.pinyin(word, { toneType: 'num', type: 'array', v: true });
    if (pyArr && pyArr.length === charsArr.length) {
      const mapped = [];
      for (let i = 0; i < charsArr.length; i++) {
        const z = pinyinSyllableToZhuyin(pyArr[i]);
        if (!z) return null;
        mapped.push({ c: charsArr[i], z });
      }
      return { word, chars: mapped };
    }
  }

  return FALLBACK_WORD_DICT.find(item => item.word === word) || null;
}

const ZH_DECKS_RAW = {
  tbcl_3000: `
這裡,24847,ㄓㄜˋ|ㄌㄧˇ,here
我們,16687,ㄨㄛˇ|ㄇㄣ˙,we
那裡,12349,ㄋㄚˋ|ㄌㄧˇ,there
可以,6569,ㄎㄜˇ|ㄧˇ,allowed
但是,5997,ㄉㄢˋ|ㄕˋ,but
所以,5988,ㄙㄨㄛˇ|ㄧˇ,so
他們,5981,ㄊㄚ |ㄇㄣ˙,they
因為,5943,ㄧㄣ |ㄨㄟˋ,because
沒有,5798,ㄇㄟˊ|ㄧㄡˇ,do not have
自己,5204,ㄗˋ|ㄐㄧˇ,self
時候,4450,ㄕˊ|ㄏㄡˋ,time
什麼,4404,ㄕㄣˊ|ㄇㄜ˙,what
這樣,3923,ㄓㄜˋ|ㄧㄤˋ,this kind
然後,3752,ㄖㄢˊ|ㄏㄡˋ,and then
其實,3309,ㄑㄧˊ|ㄕˊ,actually
覺得,3276,ㄐㄩㄝˊ|ㄉㄜ˙,to feel
現在,3249,ㄒㄧㄢˋ|ㄗㄞˋ,now
知道,3154,ㄓ |ㄉㄠˋ,to know
或者,3073,ㄏㄨㄛˋ|ㄓㄜˇ,or
如果,2996,ㄖㄨˊ|ㄍㄨㄛˇ,if
比較,2938,ㄅㄧˇ|ㄐㄧㄠˋ,relatively
可能,2646,ㄎㄜˇ|ㄋㄥˊ,probably
已經,2497,ㄧˇ|ㄐㄧㄥ ,already
開始,2468,ㄎㄞ |ㄕˇ,to begin to
孩子,2404,ㄏㄞˊ|ㄗ˙,kids
問題,2243,ㄨㄣˋ|ㄊㄧˊ,question
非常,2207,ㄈㄟ |ㄔㄤˊ,very much
大家,2176,ㄉㄚˋ|ㄐㄧㄚ ,everybody
一些,2123,ㄧ |ㄒㄧㄝ ,some
真的,2026,ㄓㄣ |ㄉㄜ˙,really
而且,2015,ㄦˊ|ㄑㄧㄝˇ,moreover
看到,2006,ㄎㄢˋ|ㄉㄠˋ,to see
台灣,1967,ㄊㄞˊ|ㄨㄢ ,
應該,1958,ㄧㄥ |ㄍㄞ ,ought to
以及,1945,ㄧˇ|ㄐㄧˊ,as well as
時間,1928,ㄕˊ|ㄐㄧㄢ ,time
工作,1898,ㄍㄨㄥ |ㄗㄨㄛˋ,work
裡面,1882,ㄌㄧˇ|ㄇㄧㄢˋ,inside
可是,1878,ㄎㄜˇ|ㄕˋ,but
一樣,1848,ㄧ |ㄧㄤˋ,same
生活,1841,ㄕㄥ |ㄏㄨㄛˊ,life
怎麼,1839,ㄗㄣˇ|ㄇㄜ˙,how
之後,1791,ㄓ |ㄏㄡˋ,after
老師,1747,ㄌㄠˇ|ㄕ ,teacher
地方,1746,ㄉㄧˋ|ㄈㄤ ,place
媽媽,1744,ㄇㄚ |ㄇㄚ˙,mother
你們,1708,ㄋㄧˇ|ㄇㄣ˙,you
東西,1681,ㄉㄨㄥ |ㄒㄧ˙,things
還是,1656,ㄏㄞˊ|ㄕˋ,or
第一,1561,ㄉㄧˋ|ㄧ ,the first
需要,1473,ㄒㄩ |ㄧㄠˋ,to need
不過,1436,ㄅㄨˋ|ㄍㄨㄛˋ,but
重要,1423,ㄓㄨㄥˋ|ㄧㄠˋ,important
希望,1415,ㄒㄧ |ㄨㄤˋ,to hope
一定,1399,ㄧ |ㄉㄧㄥˋ,certainly
發現,1391,ㄈㄚ |ㄒㄧㄢˋ,to discover
世界,1380,ㄕˋ|ㄐㄧㄝˋ,world
今天,1361,ㄐㄧㄣ |ㄊㄧㄢ ,today
雖然,1337,ㄙㄨㄟ |ㄖㄢˊ,although
這麼,1319,ㄓㄜˋ|ㄇㄜ˙,so
事情,1301,ㄕˋ|ㄑㄧㄥˊ,thing
一直,1289,ㄧ |ㄓˊ,straightforward
那麼,1283,ㄋㄚˋ|ㄇㄜ˙,so
為什麼,1259,ㄨㄟˋ|ㄕㄣˊ|ㄇㄜ˙,why
另外,1251,ㄌㄧㄥˋ|ㄨㄞˋ,separately
剛剛,1235,ㄍㄤ |ㄍㄤ ,just now
曾經,1204,ㄘㄥˊ|ㄐㄧㄥ ,once
常常,1198,ㄔㄤˊ|ㄔㄤˊ,often
當然,1174,ㄉㄤ |ㄖㄢˊ,of course
研究,1169,ㄧㄢˊ|ㄐㄧㄡˋ,to study
其他,1161,ㄑㄧˊ|ㄊㄚ ,other
必須,1154,ㄅㄧˋ|ㄒㄩ ,to have to
一點,1144,ㄧ |ㄉㄧㄢˇ,a little
先生,1136,ㄒㄧㄢ |ㄕㄥ ,Mister
不同,1109,ㄅㄨˋ|ㄊㄨㄥˊ,different
認為,1103,ㄖㄣˋ|ㄨㄟˊ,to think
因此,1084,ㄧㄣ |ㄘˇ,thus
喜歡,1071,ㄒㄧˇ|ㄏㄨㄢ ,to like
國家,1057,ㄍㄨㄛˊ|ㄐㄧㄚ ,nation
一起,1055,ㄧ |ㄑㄧˇ,together
發生,1044,ㄈㄚ |ㄕㄥ ,to happen
爸爸,1032,ㄅㄚˋ|ㄅㄚ˙,father
最後,1023,ㄗㄨㄟˋ|ㄏㄡˋ,finally
社會,1023,ㄕㄜˋ|ㄏㄨㄟˋ,society
許多,1020,ㄒㄩˇ|ㄉㄨㄛ ,many
一下子,1005,ㄧ |ㄒㄧㄚˋ|ㄗ˙,in a short while
所有,991,ㄙㄨㄛˇ|ㄧㄡˇ,all
以後,990,ㄧˇ|ㄏㄡˋ,after
關係,990,ㄍㄨㄢ |ㄒㄧˋ,relation
方式,965,ㄈㄤ |ㄕˋ,way
特別,950,ㄊㄜˋ|ㄅㄧㄝˊ,special
環境,944,ㄏㄨㄢˊ|ㄐㄧㄥˋ,environment
如何,942,ㄖㄨˊ|ㄏㄜˊ,how
成為,924,ㄔㄥˊ|ㄨㄟˊ,to become
大概,920,ㄉㄚˋ|ㄍㄞˋ,probably
好像,919,ㄏㄠˇ|ㄒㄧㄤˋ,it seems…
後來,919,ㄏㄡˋ|ㄌㄞˊ,afterwards
朋友,909,ㄆㄥˊ|ㄧㄡˇ,friend
告訴,909,ㄍㄠˋ|ㄙㄨˋ,to let others know
感覺,907,ㄍㄢˇ|ㄐㄩㄝˊ,feeling
起來,903,ㄑㄧˇ|ㄌㄞˊ,to get up
只要,887,ㄓˇ|ㄧㄠˋ,as long as
學習,877,ㄒㄩㄝˊ|ㄒㄧˊ,to study
政府,875,ㄓㄥˋ|ㄈㄨˇ,government
影響,868,ㄧㄥˇ|ㄒㄧㄤˇ,to affect
以前,866,ㄧˇ|ㄑㄧㄢˊ,before
結果,863,ㄐㄧㄝˊ|ㄍㄨㄛˇ,result
甚至,861,ㄕㄣˋ|ㄓˋ,even
或是,857,ㄏㄨㄛˋ|ㄕˋ,or
變成,852,ㄅㄧㄢˋ|ㄔㄥˊ,to change into
公司,849,ㄍㄨㄥ |ㄙ ,company
當時,842,ㄉㄤ |ㄕˊ,then
別人,837,ㄅㄧㄝˊ|ㄖㄣˊ,other people
造成,814,ㄗㄠˋ|ㄔㄥˊ,to bring about
聲音,808,ㄕㄥ |ㄧㄣ ,voice
除了,803,ㄔㄨˊ|ㄌㄜ˙,except
學校,800,ㄒㄩㄝˊ|ㄒㄧㄠˋ,school
對於,800,ㄉㄨㄟˋ|ㄩˊ,regarding
小孩,787,ㄒㄧㄠˇ|ㄏㄞˊ,kids
部分,787,ㄅㄨˋ|ㄈㄣˋ,parts of
無法,783,ㄨˊ|ㄈㄚˇ,unable to
有時候,770,ㄧㄡˇ|ㄕˊ|ㄏㄡˋ,sometimes
過程,768,ㄍㄨㄛˋ|ㄔㄥˊ,course of events
容易,766,ㄖㄨㄥˊ|ㄧˋ,easy
完全,763,ㄨㄢˊ|ㄑㄩㄢˊ,completely
使用,758,ㄕˇ|ㄩㄥˋ,to use
一般,757,ㄧ |ㄅㄢ ,common
過去,757,ㄍㄨㄛˋ|ㄑㄩˋ,past
發展,754,ㄈㄚ |ㄓㄢˇ,development
生命,751,ㄕㄥ |ㄇㄧㄥˋ,life
故事,742,ㄍㄨˋ|ㄕˋ,story
出現,742,ㄔㄨ |ㄒㄧㄢˋ,to appear
自然,735,ㄗˋ|ㄖㄢˊ,natural
醫生,732,ㄧ |ㄕㄥ ,doctor
改變,732,ㄍㄞˇ|ㄅㄧㄢˋ,to change
宗教,732,ㄗㄨㄥ |ㄐㄧㄠˋ,religion
只是,729,ㄓˇ|ㄕˋ,merely
任何,724,ㄖㄣˋ|ㄏㄜˊ,any
學生,721,ㄒㄩㄝˊ|ㄕㄥ ,student
了解,714,ㄌㄧㄠˇ|ㄐㄧㄝˇ,to understand
之間,696,ㄓ |ㄐㄧㄢ ,between
機會,690,ㄐㄧ |ㄏㄨㄟˋ,opportunity
方法,688,ㄈㄤ |ㄈㄚˇ,method
經濟,673,ㄐㄧㄥ |ㄐㄧˋ,economy
主要,672,ㄓㄨˇ|ㄧㄠˋ,main
身體,671,ㄕㄣ |ㄊㄧˇ,body
同時,666,ㄊㄨㄥˊ|ㄕˊ,at the same time
幫助,665,ㄅㄤ |ㄓㄨˋ,to help
仍然,663,ㄖㄥˊ|ㄖㄢˊ,still
謝謝,656,ㄒㄧㄝˋ|ㄒㄧㄝ˙,thanks
總是,651,ㄗㄨㄥˇ|ㄕˋ,always
文化,647,ㄨㄣˊ|ㄏㄨㄚˋ,culture
決定,642,ㄐㄩㄝˊ|ㄉㄧㄥˋ,to decide
經過,634,ㄐㄧㄥ |ㄍㄨㄛˋ,to pass
進行,631,ㄐㄧㄣˋ|ㄒㄧㄥˊ,to advance
健康,625,ㄐㄧㄢˋ|ㄎㄤ ,healthy
教育,620,ㄐㄧㄠˋ|ㄩˋ,education
繼續,615,ㄐㄧˋ|ㄒㄩˋ,to continue
之前,614,ㄓ |ㄑㄧㄢˊ,before
活動,613,ㄏㄨㄛˊ|ㄉㄨㄥˋ,activity
經驗,602,ㄐㄧㄥ |ㄧㄢˋ,experience
大學,599,ㄉㄚˋ|ㄒㄩㄝˊ,university
產生,597,ㄔㄢˇ|ㄕㄥ ,to arise
如此,596,ㄖㄨˊ|ㄘˇ,like this
車子,595,ㄔㄜ |ㄗ˙,car or other vehicle
歷史,589,ㄌㄧˋ|ㄕˇ,history
辦法,584,ㄅㄢˋ|ㄈㄚˇ,method
情況,581,ㄑㄧㄥˊ|ㄎㄨㄤˋ,circumstances
於是,577,ㄩˊ|ㄕˋ,thereupon
透過,575,ㄊㄡˋ|ㄍㄨㄛˋ,to pass through
到底,571,ㄉㄠˋ|ㄉㄧˇ,finally
人類,571,ㄖㄣˊ|ㄌㄟˋ,humanity
父親,569,ㄈㄨˋ|ㄑㄧㄣ ,father
準備,568,ㄓㄨㄣˇ|ㄅㄟˋ,to prepare
父母,568,ㄈㄨˋ|ㄇㄨˇ,parents
事實,566,ㄕˋ|ㄕˊ,fact
能力,562,ㄋㄥˊ|ㄌㄧˋ,ability
目前,561,ㄇㄨˋ|ㄑㄧㄢˊ,at the present time
其中,560,ㄑㄧˊ|ㄓㄨㄥ ,among
接受,556,ㄐㄧㄝ |ㄕㄡˋ,to accept
家庭,555,ㄐㄧㄚ |ㄊㄧㄥˊ,family
包括,554,ㄅㄠ |ㄎㄨㄛˋ,to include
怎麼樣,553,ㄗㄣˇ|ㄇㄜ˙|ㄧㄤˋ,How about...?
簡單,551,ㄐㄧㄢˇ|ㄉㄢ ,simple
嚴重,550,ㄧㄢˊ|ㄓㄨㄥˋ,serious
努力,548,ㄋㄨˇ|ㄌㄧˋ,to make great efforts
人家,546,ㄖㄣˊ|ㄐㄧㄚ ,household
運動,545,ㄩㄣˋ|ㄉㄨㄥˋ,to exercise
得到,545,ㄉㄜˊ|ㄉㄠˋ,to get
幾乎,542,ㄐㄧ |ㄏㄨ ,almost
相信,539,ㄒㄧㄤ |ㄒㄧㄣˋ,to believe in
成功,535,ㄔㄥˊ|ㄍㄨㄥ ,to succeed
相當,534,ㄒㄧㄤ |ㄉㄤ ,quit
全球,532,ㄑㄩㄢˊ|ㄑㄧㄡˊ,entire
人生,532,ㄖㄣˊ|ㄕㄥ ,life
哪裡,528,ㄋㄚˇ|ㄌㄧˇ,where
博士,526,ㄅㄛˊ|ㄕˋ,doctor
表示,520,ㄅㄧㄠˇ|ㄕˋ,to express
選擇,519,ㄒㄩㄢˇ|ㄗㄜˊ,to choose
原來,519,ㄩㄢˊ|ㄌㄞˊ,original
受到,518,ㄕㄡˋ|ㄉㄠˋ,to receive
所謂,517,ㄙㄨㄛˇ|ㄨㄟˋ,so-called
計畫,514,ㄐㄧˋ|ㄏㄨㄚˋ,plan
母親,511,ㄇㄨˇ|ㄑㄧㄣ ,mother
未來,509,ㄨㄟˋ|ㄌㄞˊ,future
方面,508,ㄈㄤ |ㄇㄧㄢˋ,aspect
組織,506,ㄗㄨˇ|ㄓ ,to organize
原因,503,ㄩㄢˊ|ㄧㄣ ,reason
精神,502,ㄐㄧㄥ |ㄕㄣˊ,energy
面對,502,ㄇㄧㄢˋ|ㄉㄨㄟˋ,to face
清楚,500,ㄑㄧㄥ |ㄔㄨˇ,to be clear
找到,500,ㄓㄠˇ|ㄉㄠˋ,searched and found
真正,498,ㄓㄣ |ㄓㄥˋ,genuine
小朋友,494,ㄒㄧㄠˇ|ㄆㄥˊ|ㄧㄡˇ,children
旁邊,492,ㄆㄤˊ|ㄅㄧㄢ ,by the side of
食物,490,ㄕˊ|ㄨˋ,food
不斷,490,ㄅㄨˋ|ㄉㄨㄢˋ,unceasing
根據,490,ㄍㄣ |ㄐㄩˋ,according to
利用,482,ㄌㄧˋ|ㄩㄥˋ,to make use of
行為,482,ㄒㄧㄥˊ|ㄨㄟˊ,action
狀況,481,ㄓㄨㄤˋ|ㄎㄨㄤˋ,condition
多少,479,ㄉㄨㄛ |ㄕㄠˇ,how many
一切,477,ㄧ |ㄑㄧㄝˋ,everything
設計,475,ㄕㄜˋ|ㄐㄧˋ,to design
基本,475,ㄐㄧ |ㄅㄣˇ,basic
直接,472,ㄓˊ|ㄐㄧㄝ ,directly
當中,472,ㄉㄤ |ㄓㄨㄥ ,among
似乎,472,ㄙˋ|ㄏㄨ ,it seems
系統,472,ㄒㄧˋ|ㄊㄨㄥˇ,system
提供,465,ㄊㄧˊ|ㄍㄨㄥ ,to offer
認識,462,ㄖㄣˋ|ㄕˋ,to know
解決,462,ㄐㄧㄝˇ|ㄐㄩㄝˊ,to solve
地區,458,ㄉㄧˋ|ㄑㄩ ,local
回到,456,ㄏㄨㄟˊ|ㄉㄠˋ,to return to
小時,455,ㄒㄧㄠˇ|ㄕˊ,hour
進入,455,ㄐㄧㄣˋ|ㄖㄨˋ,to enter
然而,450,ㄖㄢˊ|ㄦˊ,however
意思,448,ㄧˋ|ㄙ˙,meaning
增加,447,ㄗㄥ |ㄐㄧㄚ ,to raise
國際,447,ㄍㄨㄛˊ|ㄐㄧˋ,international
離開,445,ㄌㄧˊ|ㄎㄞ ,to leave
尤其,443,ㄧㄡˊ|ㄑㄧˊ,especially
代表,442,ㄉㄞˋ|ㄅㄧㄠˇ,representative
處理,440,ㄔㄨˇ|ㄌㄧˇ,to handle
城市,438,ㄔㄥˊ|ㄕˋ,city
傳統,437,ㄔㄨㄢˊ|ㄊㄨㄥˇ,tradition
土地,437,ㄊㄨˇ|ㄉㄧˋ,land
姊姊,436,ㄐㄧㄝˇ|ㄐㄧㄝ˙,elder sister
記得,435,ㄐㄧˋ|ㄉㄜ˙,to remember
力量,435,ㄌㄧˋ|ㄌㄧㄤˋ,power
聽到,434,ㄊㄧㄥ |ㄉㄠˋ,heard
照顧,433,ㄓㄠˋ|ㄍㄨˋ,to take care of
有點,431,ㄧㄡˇ|ㄉㄧㄢˇ,a little
根本,429,ㄍㄣ |ㄅㄣˇ,fundamental
叫做,428,ㄐㄧㄠˋ|ㄗㄨㄛˋ,to be called
例如,427,ㄌㄧˋ|ㄖㄨˊ,for example
兒子,426,ㄦˊ|ㄗ˙,son
地球,426,ㄉㄧˋ|ㄑㄧㄡˊ,the earth
時代,426,ㄕˊ|ㄉㄞˋ,age
願意,425,ㄩㄢˋ|ㄧˋ,be willing to
也許,422,ㄧㄝˇ|ㄒㄩˇ,perhaps
快樂,421,ㄎㄨㄞˋ|ㄌㄜˋ,happy
想法,419,ㄒㄧㄤˇ|ㄈㄚˇ,idea
行動,418,ㄒㄧㄥˊ|ㄉㄨㄥˋ,operation
通常,414,ㄊㄨㄥ |ㄔㄤˊ,regular
由於,414,ㄧㄡˊ|ㄩˊ,due to
竟然,413,ㄐㄧㄥˋ|ㄖㄢˊ,unexpectedly
政治,412,ㄓㄥˋ|ㄓˋ,politics
擔心,410,ㄉㄢ |ㄒㄧㄣ ,to worry about
科學,410,ㄎㄜ |ㄒㄩㄝˊ,science
環保,409,ㄏㄨㄢˊ|ㄅㄠˇ,environmental protection
要求,409,ㄧㄠ |ㄑㄧㄡˊ,to claim
安全,408,ㄢ |ㄑㄩㄢˊ,safe
太太,407,ㄊㄞˋ|ㄊㄞ˙,wife
同樣,406,ㄊㄨㄥˊ|ㄧㄤˋ,same
不管,404,ㄅㄨˋ|ㄍㄨㄢˇ,no matter
情緒,401,ㄑㄧㄥˊ|ㄒㄩˋ,mood
習慣,398,ㄒㄧˊ|ㄍㄨㄢˋ,habit
支持,398,ㄓ |ㄔˊ,to be in favor of
完成,398,ㄨㄢˊ|ㄔㄥˊ,to complete
衣服,394,ㄧ |ㄈㄨˊ,clothing
突然,394,ㄊㄨˊ|ㄖㄢˊ,sudden
參加,392,ㄘㄢ |ㄐㄧㄚ ,to join
知識,391,ㄓ |ㄕˋ,knowledge
女兒,388,ㄋㄩˇ|ㄦˊ,daughter
治療,388,ㄓˋ|ㄌㄧㄠˊ,to treat
今年,387,ㄐㄧㄣ |ㄋㄧㄢˊ,this year
實際,387,ㄕˊ|ㄐㄧˋ,reality
民眾,386,ㄇㄧㄣˊ|ㄓㄨㄥˋ,the populace
眼睛,385,ㄧㄢˇ|ㄐㄧㄥ ,eye
意義,385,ㄧˋ|ㄧˋ,sense
動作,381,ㄉㄨㄥˋ|ㄗㄨㄛˋ,movement
個人,381,ㄍㄜˋ|ㄖㄣˊ,individual
人們,381,ㄖㄣˊ|ㄇㄣ˙,people
終於,379,ㄓㄨㄥ |ㄩˊ,at last
是否,379,ㄕˋ|ㄈㄡˇ,whether
晚上,377,ㄨㄢˇ|ㄕㄤˋ,at night
困難,377,ㄎㄨㄣˋ|ㄋㄢˊ,difficult
成長,377,ㄔㄥˊ|ㄓㄤˇ,to mature
皇帝,377,ㄏㄨㄤˊ|ㄉㄧˋ,emperor
同學,373,ㄊㄨㄥˊ|ㄒㄩㄝˊ,classmate
超過,373,ㄔㄠ |ㄍㄨㄛˋ,to surpass
企業,371,ㄑㄧˋ|ㄧㄝˋ,company
辛苦,369,ㄒㄧㄣ |ㄎㄨˇ,hard
壓力,368,ㄧㄚ |ㄌㄧˋ,pressure
資源,368,ㄗ |ㄩㄢˊ,natural resource
即使,366,ㄐㄧˊ|ㄕˇ,even if
歡迎,365,ㄏㄨㄢ |ㄧㄥˊ,to welcome
資料,365,ㄗ |ㄌㄧㄠˋ,information
社區,365,ㄕㄜˋ|ㄑㄩ ,community
市場,364,ㄕˋ|ㄔㄤˇ,market
感到,364,ㄍㄢˇ|ㄉㄠˋ,to feel
年輕,363,ㄋㄧㄢˊ|ㄑㄧㄥ ,young
不但,363,ㄅㄨˋ|ㄉㄢˋ,not only
幫忙,362,ㄅㄤ |ㄇㄤˊ,to help
討論,362,ㄊㄠˇ|ㄌㄨㄣˋ,to discuss
並且,362,ㄅㄧㄥˋ|ㄑㄧㄝˇ,and
有關,362,ㄧㄡˇ|ㄍㄨㄢ ,to have sth to do with
本身,361,ㄅㄣˇ|ㄕㄣ ,itself
人員,361,ㄖㄣˊ|ㄩㄢˊ,staff
事件,358,ㄕˋ|ㄐㄧㄢˋ,event
分鐘,357,ㄈㄣ |ㄓㄨㄥ ,minute
全部,356,ㄑㄩㄢˊ|ㄅㄨˋ,all
態度,356,ㄊㄞˋ|ㄉㄨˋ,manner
思考,356,ㄙ |ㄎㄠˇ,to reflect on
醫院,355,ㄧ |ㄩㄢˋ,hospital
最近,355,ㄗㄨㄟˋ|ㄐㄧㄣˋ,recently
實在,355,ㄕˊ|ㄗㄞˋ,really
中心,354,ㄓㄨㄥ |ㄒㄧㄣ ,center
觀眾,353,ㄍㄨㄢ |ㄓㄨㄥˋ,spectators
觀察,353,ㄍㄨㄢ |ㄔㄚˊ,to observe
電影,352,ㄉㄧㄢˋ|ㄧㄥˇ,movie
本來,351,ㄅㄣˇ|ㄌㄞˊ,originally
注意,351,ㄓㄨˋ|ㄧˋ,pay attention to
看起來,350,ㄎㄢˋ|ㄑㄧˇ|ㄌㄞˊ,It looks
管理,350,ㄍㄨㄢˇ|ㄌㄧˇ,to supervise
帶來,349,ㄉㄞˋ|ㄌㄞˊ,to bring about
目標,349,ㄇㄨˋ|ㄅㄧㄠ ,target
現象,349,ㄒㄧㄢˋ|ㄒㄧㄤˋ,phenomenon
志工,349,ㄓˋ|ㄍㄨㄥ ,volunteer
實驗,348,ㄕˊ|ㄧㄢˋ,experiment
高興,347,ㄍㄠ |ㄒㄧㄥˋ,glad
以為,346,ㄧˇ|ㄨㄟˊ,thought
回答,346,ㄏㄨㄟˊ|ㄉㄚˊ,to reply
獲得,345,ㄏㄨㄛˋ|ㄉㄜˊ,to obtain
電腦,343,ㄉㄧㄢˋ|ㄋㄠˇ,computer
有的,343,ㄧㄡˇ|ㄉㄜ˙,some
加上,343,ㄐㄧㄚ |ㄕㄤˋ,plus
接著,343,ㄐㄧㄝ |ㄓㄜ˙,then
保護,342,ㄅㄠˇ|ㄏㄨˋ,to protect
教授,342,ㄐㄧㄠˋ|ㄕㄡˋ,professor
阿嬤,342,ㄚ |ㄇㄚ˙,grandma
空間,341,ㄎㄨㄥ |ㄐㄧㄢ ,space
當地,341,ㄉㄤ |ㄉㄧˋ,local
或許,339,ㄏㄨㄛˋ|ㄒㄩˇ,perhaps
來自,339,ㄌㄞˊ|ㄗˋ,to come from
原本,339,ㄩㄢˊ|ㄅㄣˇ,originally
技術,338,ㄐㄧˋ|ㄕㄨˋ,technology
自我,338,ㄗˋ|ㄨㄛˇ,self-
存在,338,ㄘㄨㄣˊ|ㄗㄞˋ,to exist
有機,338,ㄧㄡˇ|ㄐㄧ ,organic
分享,333,ㄈㄣ |ㄒㄧㄤˇ,to share
房子,332,ㄈㄤˊ|ㄗ˙,house
家人,330,ㄐㄧㄚ |ㄖㄣˊ,family members
變化,330,ㄅㄧㄢˋ|ㄏㄨㄚˋ,to change
重新,330,ㄔㄨㄥˊ|ㄒㄧㄣ ,again
擁有,328,ㄩㄥˇ|ㄧㄡˇ,to have
不用,327,ㄅㄨˋ|ㄩㄥˋ,need not
價值,327,ㄐㄧㄚˋ|ㄓˊ,value
反應,324,ㄈㄢˇ|ㄧㄥˋ,to react
小姐,323,ㄒㄧㄠˇ|ㄐㄧㄝˇ,Miss
比如說,322,ㄅㄧˇ|ㄖㄨˊ|ㄕㄨㄛ ,for example
藝術,322,ㄧˋ|ㄕㄨˋ,art
馬上,321,ㄇㄚˇ|ㄕㄤˋ,immediately
表現,321,ㄅㄧㄠˇ|ㄒㄧㄢˋ,to show
訓練,319,ㄒㄩㄣˋ|ㄌㄧㄢˋ,to train
空氣,318,ㄎㄨㄥ |ㄑㄧˋ,air
戰爭,318,ㄓㄢˋ|ㄓㄥ ,war
幸福,318,ㄒㄧㄥˋ|ㄈㄨˊ,happiness
觀念,317,ㄍㄨㄢ |ㄋㄧㄢˋ,notion
智慧,317,ㄓˋ|ㄏㄨㄟˋ,wisdom
樣子,315,ㄧㄤˋ|ㄗ˙,appearance
接下來,315,ㄐㄧㄝ |ㄒㄧㄚˋ|ㄌㄞˊ,to accept
反而,315,ㄈㄢˇ|ㄦˊ,on the contrary
等等,314,ㄉㄥˇ|ㄉㄥˇ,etc.
解釋,313,ㄐㄧㄝˇ|ㄕˋ,explanation
想像,313,ㄒㄧㄤˇ|ㄒㄧㄤˋ,to imagine
病人,312,ㄅㄧㄥˋ|ㄖㄣˊ,patient
心理,312,ㄒㄧㄣ |ㄌㄧˇ,psychology
功能,311,ㄍㄨㄥ |ㄋㄥˊ,function
漂亮,309,ㄆㄧㄠˋ|ㄌㄧㄤˋ,beautiful
至少,309,ㄓˋ|ㄕㄠˇ,at least
建議,307,ㄐㄧㄢˋ|ㄧˋ,suggestion
語言,306,ㄩˇ|ㄧㄢˊ,language
趕快,305,ㄍㄢˇ|ㄎㄨㄞˋ,quickly
永遠,305,ㄩㄥˇ|ㄩㄢˇ,forever
文章,303,ㄨㄣˊ|ㄓㄤ ,article
服務,302,ㄈㄨˊ|ㄨˋ,to serve
不錯,301,ㄅㄨˋ|ㄘㄨㄛˋ,not bad
專家,301,ㄓㄨㄢ |ㄐㄧㄚ ,expert
角色,301,ㄐㄩㄝˊ|ㄙㄜˋ,role
差不多,299,ㄔㄚ |ㄅㄨˋ|ㄉㄨㄛ ,about the same
建立,299,ㄐㄧㄢˋ|ㄌㄧˋ,to establish
例子,298,ㄌㄧˋ|ㄗ˙,example
經常,298,ㄐㄧㄥ |ㄔㄤˊ,often
控制,298,ㄎㄨㄥˋ|ㄓˋ,to control
屬於,298,ㄕㄨˇ|ㄩˊ,to be classified as
絕對,297,ㄐㄩㄝˊ|ㄉㄨㄟˋ,absolute
提到,296,ㄊㄧˊ|ㄉㄠˋ,to mention
患者,295,ㄏㄨㄢˋ|ㄓㄜˇ,patient
颱風,294,ㄊㄞˊ|ㄈㄥ ,typhoon
心情,294,ㄒㄧㄣ |ㄑㄧㄥˊ,mood
名字,293,ㄇㄧㄥˊ|ㄗ˙,name
十分,293,ㄕˊ|ㄈㄣ ,very
減少,291,ㄐㄧㄢˇ|ㄕㄠˇ,to lessen
以上,289,ㄧˇ|ㄕㄤˋ,above
生產,289,ㄕㄥ |ㄔㄢˇ,to produce
氣候,288,ㄑㄧˋ|ㄏㄡˋ,climate
看見,287,ㄎㄢˋ|ㄐㄧㄢˋ,saw
充滿,287,ㄔㄨㄥ |ㄇㄢˇ,full of
自由,285,ㄗˋ|ㄧㄡˊ,free
附近,280,ㄈㄨˋ|ㄐㄧㄣˋ,neatby
介紹,280,ㄐㄧㄝˋ|ㄕㄠˋ,to introduce
效果,279,ㄒㄧㄠˋ|ㄍㄨㄛˇ,result
逐漸,279,ㄓㄨˊ|ㄐㄧㄢˋ,gradually
那樣,278,ㄋㄚˋ|ㄧㄤˋ,that kind of
遇到,278,ㄩˋ|ㄉㄠˋ,to meet
參與,278,ㄘㄢ |ㄩˋ,to participate
石頭,277,ㄕˊ|ㄊㄡ˙,stone
持續,277,ㄔˊ|ㄒㄩˋ,to continue
結束,276,ㄐㄧㄝˊ|ㄕㄨˋ,end
說話,275,ㄕㄨㄛ |ㄏㄨㄚˋ,to talk
鼓勵,275,ㄍㄨˇ|ㄌㄧˋ,to encourage
美麗,274,ㄇㄟˇ|ㄌㄧˋ,beautiful
達到,274,ㄉㄚˊ|ㄉㄠˋ,to reach
程度,273,ㄔㄥˊ|ㄉㄨˋ,degree
兒童,273,ㄦˊ|ㄊㄨㄥˊ,child
製造,273,ㄓˋ|ㄗㄠˋ,to manufacture
方向,270,ㄈㄤ |ㄒㄧㄤˋ,direction
死亡,269,ㄙˇ|ㄨㄤˊ,to die
感受,267,ㄍㄢˇ|ㄕㄡˋ,to sense
夏天,265,ㄒㄧㄚˋ|ㄊㄧㄢ ,summer
味道,264,ㄨㄟˋ|ㄉㄠˋ,taste
理論,264,ㄌㄧˇ|ㄌㄨㄣˋ,theory
共同,263,ㄍㄨㄥˋ|ㄊㄨㄥˊ,common
溫度,263,ㄨㄣ |ㄉㄨˋ,temperature
調查,263,ㄉㄧㄠˋ|ㄔㄚˊ,investigation
大腦,263,ㄉㄚˋ|ㄋㄠˇ,brain
記憶,262,ㄐㄧˋ|ㄧˋ,to remember
哥哥,261,ㄍㄜ |ㄍㄜ˙,elder brother
長大,261,ㄓㄤˇ|ㄉㄚˋ,to grow up
生態,261,ㄕㄥ |ㄊㄞˋ,ecology
作用,261,ㄗㄨㄛˋ|ㄩㄥˋ,to act on
專業,260,ㄓㄨㄢ |ㄧㄝˋ,specialty
隨著,260,ㄙㄨㄟˊ|ㄓㄜ˙,along with
從來,259,ㄘㄨㄥˊ|ㄌㄞˊ,from then till now
目的,259,ㄇㄨˋ|ㄉㄧˋ,purpose
說明,259,ㄕㄨㄛ |ㄇㄧㄥˊ,to explain
神經,259,ㄕㄣˊ|ㄐㄧㄥ ,nerve
興趣,258,ㄒㄧㄥˋ|ㄑㄩˋ,interest
而已,258,ㄦˊ|ㄧˇ,that's all
分析,258,ㄈㄣ |ㄒㄧ ,to analyze
農民,258,ㄋㄨㄥˊ|ㄇㄧㄣˊ,peasant
適合,257,ㄕˋ|ㄏㄜˊ,to suit
葉子,256,ㄧㄝˋ|ㄗ˙,leaf
天氣,255,ㄊㄧㄢ |ㄑㄧˋ,weather
平常,255,ㄆㄧㄥˊ|ㄔㄤˊ,commonality
對方,255,ㄉㄨㄟˋ|ㄈㄤ ,the other person
內容,255,ㄋㄟˋ|ㄖㄨㄥˊ,content
大約,255,ㄉㄚˋ|ㄩㄝ ,approximately
嘴巴,254,ㄗㄨㄟˇ|ㄅㄚ˙,mouth
正確,254,ㄓㄥˋ|ㄑㄩㄝˋ,correct
時期,254,ㄕˊ|ㄑㄧˊ,period
攻擊,254,ㄍㄨㄥ |ㄐㄧˊ,to attack
感動,253,ㄍㄢˇ|ㄉㄨㄥˋ,to move
距離,253,ㄐㄩˋ|ㄌㄧˊ,distance
首先,253,ㄕㄡˇ|ㄒㄧㄢ ,first
經營,253,ㄐㄧㄥ |ㄧㄥˊ,to engage in
前面,252,ㄑㄧㄢˊ|ㄇㄧㄢˋ,front
音樂,252,ㄧㄣ |ㄩㄝˋ,music
大量,252,ㄉㄚˋ|ㄌㄧㄤˋ,great amount
電視,251,ㄉㄧㄢˋ|ㄕˋ,television
堅持,251,ㄐㄧㄢ |ㄔˊ,to persevere with
作為,251,ㄗㄨㄛˋ|ㄨㄟˊ,one's conduct
值得,250,ㄓˊ|ㄉㄜ˙,to be worth
立刻,249,ㄌㄧˋ|ㄎㄜˋ,immediately
條件,249,ㄊㄧㄠˊ|ㄐㄧㄢˋ,condition
唯一,249,ㄨㄟˊ|ㄧ ,only
總統,248,ㄗㄨㄥˇ|ㄊㄨㄥˇ,president
開心,247,ㄎㄞ |ㄒㄧㄣ ,happy
小心,246,ㄒㄧㄠˇ|ㄒㄧㄣ ,be careful
明顯,246,ㄇㄧㄥˊ|ㄒㄧㄢˇ,clear
確實,246,ㄑㄩㄝˋ|ㄕˊ,indeed
合作,245,ㄏㄜˊ|ㄗㄨㄛˋ,to cooperate
大人,244,ㄉㄚˋ|ㄖㄣˊ,adults
節目,244,ㄐㄧㄝˊ|ㄇㄨˋ,program
使得,244,ㄕˇ|ㄉㄜ˙,usable
大陸,243,ㄉㄚˋ|ㄌㄨˋ,continent
一旦,243,ㄧ |ㄉㄢˋ,in case
有趣,242,ㄧㄡˇ|ㄑㄩˋ,interesting
剛好,242,ㄍㄤ |ㄏㄠˇ,appropriate
情形,242,ㄑㄧㄥˊ|ㄒㄧㄥˊ,situation
正常,242,ㄓㄥˋ|ㄔㄤˊ,normal
女性,242,ㄋㄩˇ|ㄒㄧㄥˋ,woman
保持,242,ㄅㄠˇ|ㄔˊ,to keep
加入,241,ㄐㄧㄚ |ㄖㄨˋ,to become a member
直到,241,ㄓˊ|ㄉㄠˋ,until
人民,240,ㄖㄣˊ|ㄇㄧㄣˊ,the people
失去,240,ㄕ |ㄑㄩˋ,to lose
電話,239,ㄉㄧㄢˋ|ㄏㄨㄚˋ,telephone
垃圾,239,ㄌㄜˋ|ㄙㄜˋ,garbage
協助,239,ㄒㄧㄝˊ|ㄓㄨˋ,to provide assistance
夫人,239,ㄈㄨ |ㄖㄣˊ,lady
負責,238,ㄈㄨˋ|ㄗㄜˊ,to be responsible for
位置,238,ㄨㄟˋ|ㄓˋ,position
稍微,238,ㄕㄠ |ㄨㄟˊ,a little bit
確定,237,ㄑㄩㄝˋ|ㄉㄧㄥˋ,definite
結構,237,ㄐㄧㄝˊ|ㄍㄡˋ,structure
成立,236,ㄔㄥˊ|ㄌㄧˋ,to establish
引起,236,ㄧㄣˇ|ㄑㄧˇ,to give rise to
網路,235,ㄨㄤˇ|ㄌㄨˋ,internet
科技,235,ㄎㄜ |ㄐㄧˋ,science and technology
早上,233,ㄗㄠˇ|ㄕㄤˋ,morning
冬天,233,ㄉㄨㄥ |ㄊㄧㄢ ,winter
聽說,233,ㄊㄧㄥ |ㄕㄨㄛ ,heard that…
怎麼辦,233,ㄗㄣˇ|ㄇㄜ˙|ㄅㄢˋ,What should someone do?
彼此,233,ㄅㄧˇ|ㄘˇ,each other
疾病,233,ㄐㄧˊ|ㄅㄧㄥˋ,disease
溝通,232,ㄍㄡ |ㄊㄨㄥ ,to join
主義,232,ㄓㄨˇ|ㄧˋ,-ism
狀態,232,ㄓㄨㄤˋ|ㄊㄞˋ,condition
報告,231,ㄅㄠˋ|ㄍㄠˋ,to make a report
關心,231,ㄍㄨㄢ |ㄒㄧㄣ ,to be thoughtful for
危險,231,ㄨㄟˊ|ㄒㄧㄢˇ,dangerous
公里,231,ㄍㄨㄥ |ㄌㄧˇ,kilometer
團體,231,ㄊㄨㄢˊ|ㄊㄧˇ,group
危機,231,ㄨㄟˊ|ㄐㄧ ,crisis
明白,230,ㄇㄧㄥˊ|ㄅㄞˊ,clear
避免,230,ㄅㄧˋ|ㄇㄧㄢˇ,to avert
速度,229,ㄙㄨˋ|ㄉㄨˋ,speed
政策,229,ㄓㄥˋ|ㄘㄜˋ,policy
豐富,228,ㄈㄥ |ㄈㄨˋ,to enrich
屋子,227,ㄨ |ㄗ˙,room
公尺,227,ㄍㄨㄥ |ㄔˇ,meter
杯子,226,ㄅㄟ |ㄗ˙,cup
課程,226,ㄎㄜˋ|ㄔㄥˊ,course
相片,225,ㄒㄧㄤˋ|ㄆㄧㄢˋ,photo
妻子,225,ㄑㄧ |ㄗ˙,wife
資訊,224,ㄗ |ㄒㄩㄣˋ,information
痛苦,224,ㄊㄨㄥˋ|ㄎㄨˇ,pain
挑戰,224,ㄊㄧㄠˇ|ㄓㄢˋ,to challenge
回收,223,ㄏㄨㄟˊ|ㄕㄡ ,to recycle
答案,222,ㄉㄚˊ|ㄢˋ,answer
厲害,222,ㄌㄧˋ|ㄏㄞˋ,terrible
等於,222,ㄉㄥˇ|ㄩˊ,to equal
感恩,222,ㄍㄢˇ|ㄣ ,to be grateful
維持,222,ㄨㄟˊ|ㄔˊ,to keep
比賽,221,ㄅㄧˇ|ㄙㄞˋ,to compete
相關,221,ㄒㄧㄤ |ㄍㄨㄢ ,related
化學,221,ㄏㄨㄚˋ|ㄒㄩㄝˊ,chemistry
房間,220,ㄈㄤˊ|ㄐㄧㄢ ,room
特殊,220,ㄊㄜˋ|ㄕㄨ ,special
訊息,220,ㄒㄩㄣˋ|ㄒㄧˊ,information
讀書,219,ㄉㄨˊ|ㄕㄨ ,to read
會議,218,ㄏㄨㄟˋ|ㄧˋ,meeting
階段,218,ㄐㄧㄝ |ㄉㄨㄢˋ,stage
往往,217,ㄨㄤˇ|ㄨㄤˇ,usually
聰明,216,ㄘㄨㄥ |ㄇㄧㄥˊ,to be smart
腦子,216,ㄋㄠˇ|ㄗ˙,brains
不然,216,ㄅㄨˋ|ㄖㄢˊ,not so
譬如說,216,ㄆㄧˋ|ㄖㄨˊ|ㄕㄨㄛ ,for example
中間,215,ㄓㄨㄥ |ㄐㄧㄢ ,center
太陽,215,ㄊㄞˋ|ㄧㄤˊ,sun
現場,215,ㄒㄧㄢˋ|ㄔㄤˇ,the scene
左右,214,ㄗㄨㄛˇ|ㄧㄡˋ,about
人口,214,ㄖㄣˊ|ㄎㄡˇ,population
角度,214,ㄐㄧㄠˇ|ㄉㄨˋ,angle
奇怪,213,ㄑㄧˊ|ㄍㄨㄞˋ,strange
假如,212,ㄐㄧㄚˇ|ㄖㄨˊ,if
接觸,212,ㄐㄧㄝ |ㄔㄨˋ,to touch
放棄,211,ㄈㄤˋ|ㄑㄧˋ,to renounce
印象,211,ㄧㄣˋ|ㄒㄧㄤˋ,impression
小說,210,ㄒㄧㄠˇ|ㄕㄨㄛ ,novel
明天,209,ㄇㄧㄥˊ|ㄊㄧㄢ ,tomorrow
桌子,209,ㄓㄨㄛ |ㄗ˙,table
緊張,209,ㄐㄧㄣˇ|ㄓㄤ ,nervous
年紀,209,ㄋㄧㄢˊ|ㄐㄧˋ,age
日子,209,ㄖˋ|ㄗ˙,a  date
改善,209,ㄍㄞˇ|ㄕㄢˋ,to make better
運用,209,ㄩㄣˋ|ㄩㄥˋ,to use
乾淨,208,ㄍㄢ |ㄐㄧㄥˋ,clean
天下,208,ㄊㄧㄢ |ㄒㄧㄚˋ,land under heaven
醫療,208,ㄧ |ㄌㄧㄠˊ,medical treatment
顏色,207,ㄧㄢˊ|ㄙㄜˋ,colour
生氣,207,ㄕㄥ |ㄑㄧˋ,angry
剛才,207,ㄍㄤ |ㄘㄞˊ,just now
的確,207,ㄉㄧˊ|ㄑㄩㄝˋ,really
因素,207,ㄧㄣ |ㄙㄨˋ,element
一共,206,ㄧ |ㄍㄨㄥˋ,altogether
害怕,206,ㄏㄞˋ|ㄆㄚˋ,to fear
員工,206,ㄩㄢˊ|ㄍㄨㄥ ,staff
稱為,206,ㄔㄥ |ㄨㄟˊ,to be called
以來,206,ㄧˇ|ㄌㄞˊ,since
牆壁,206,ㄑㄧㄤˊ|ㄅㄧˋ,wall
兄弟,205,ㄒㄩㄥ |ㄉㄧˋ,brothers
基礎,205,ㄐㄧ |ㄔㄨˇ,base
類似,205,ㄌㄟˋ|ㄙˋ,similar
衝突,204,ㄔㄨㄥ |ㄊㄨˊ,conflict
部落,204,ㄅㄨˋ|ㄌㄨㄛˋ,tribe
之中,203,ㄓ |ㄓㄨㄥ ,inside
大自然,203,ㄉㄚˋ|ㄗˋ|ㄖㄢˊ,nature
表達,203,ㄅㄧㄠˇ|ㄉㄚˊ,to express
肯定,203,ㄎㄣˇ|ㄉㄧㄥˋ,to be certain
觀點,203,ㄍㄨㄢ |ㄉㄧㄢˇ,point of view
至於,203,ㄓˋ|ㄩˊ,as for
標準,202,ㄅㄧㄠ |ㄓㄨㄣˇ,standard
互相,202,ㄏㄨˋ|ㄒㄧㄤ ,each other
一邊,202,ㄧ |ㄅㄧㄢ ,one side
媒體,202,ㄇㄟˊ|ㄊㄧˇ,media
品質,202,ㄆㄧㄣˇ|ㄓˊ,character
關於,202,ㄍㄨㄢ |ㄩˊ,pertaining to
建築,202,ㄐㄧㄢˋ|ㄓㄨˊ,to construct
期待,202,ㄑㄧˊ|ㄉㄞˋ,to look forward to
畢業,201,ㄅㄧˋ|ㄧㄝˋ,to graduate
算是,201,ㄙㄨㄢˋ|ㄕˋ,considered to be
吃飯,200,ㄔ |ㄈㄢˋ,to eat
老人,200,ㄌㄠˇ|ㄖㄣˊ,elderly
做到,200,ㄗㄨㄛˋ|ㄉㄠˋ,achieved
中央,200,ㄓㄨㄥ |ㄧㄤ ,central
聊天,199,ㄌㄧㄠˊ|ㄊㄧㄢ ,to chat
銀行,199,ㄧㄣˊ|ㄏㄤˊ,bank
新聞,199,ㄒㄧㄣ |ㄨㄣˊ,news
季節,198,ㄐㄧˋ|ㄐㄧㄝˊ,season
如今,198,ㄖㄨˊ|ㄐㄧㄣ ,nowadays
穩定,198,ㄨㄣˇ|ㄉㄧㄥˋ,steady
儘管,198,ㄐㄧㄣˇ|ㄍㄨㄢˇ,despite
能量,198,ㄋㄥˊ|ㄌㄧㄤˋ,energy
物質,198,ㄨˋ|ㄓˊ,matter
身邊,197,ㄕㄣ |ㄅㄧㄢ ,at one's side
現代,197,ㄒㄧㄢˋ|ㄉㄞˋ,modern times
創造,197,ㄔㄨㄤˋ|ㄗㄠˋ,to create
更加,197,ㄍㄥˋ|ㄐㄧㄚ ,more
理解,197,ㄌㄧˇ|ㄐㄧㄝˇ,to comprehend
當作,196,ㄉㄤˋ|ㄗㄨㄛˋ,to treat as
失敗,196,ㄕ |ㄅㄞˋ,to be defeated
責任,196,ㄗㄜˊ|ㄖㄣˋ,responsibility
就算,196,ㄐㄧㄡˋ|ㄙㄨㄢˋ,even if
只好,195,ㄓˇ|ㄏㄠˇ,have no choice but to
強調,195,ㄑㄧㄤˊ|ㄉㄧㄠˋ,to emphasize
練習,194,ㄌㄧㄢˋ|ㄒㄧˊ,to practice
創意,194,ㄔㄨㄤˋ|ㄧˋ,creative
事業,194,ㄕˋ|ㄧㄝˋ,undertaking
小時候,193,ㄒㄧㄠˇ|ㄕˊ|ㄏㄡˋ,childhood
意見,193,ㄧˋ|ㄐㄧㄢˋ,suggestion
從小,193,ㄘㄨㄥˊ|ㄒㄧㄠˇ,from childhood
閱讀,193,ㄩㄝˋ|ㄉㄨˊ,to read
居民,193,ㄐㄩ |ㄇㄧㄣˊ,resident
擔任,193,ㄉㄢ |ㄖㄣˋ,to assume office of
盡量,193,ㄐㄧㄣˋ|ㄌㄧㄤˋ,as much as possible
農夫,193,ㄋㄨㄥˊ|ㄈㄨ ,peasant
老闆,192,ㄌㄠˇ|ㄅㄢˇ,boss
地震,192,ㄉㄧˋ|ㄓㄣˋ,earthquake
當初,192,ㄉㄤ |ㄔㄨ ,at that time
傷害,192,ㄕㄤ |ㄏㄞˋ,to injure
遊戲,191,ㄧㄡˊ|ㄒㄧˋ,game
提醒,191,ㄊㄧˊ|ㄒㄧㄥˇ,to remind
留下,190,ㄌㄧㄡˊ|ㄒㄧㄚˋ,leave
平均,190,ㄆㄧㄥˊ|ㄐㄩㄣ ,average
複雜,189,ㄈㄨˋ|ㄗㄚˊ,complicated
通過,189,ㄊㄨㄥ |ㄍㄨㄛˋ,to pass through
證明,189,ㄓㄥˋ|ㄇㄧㄥˊ,proof
村子,189,ㄘㄨㄣ |ㄗ˙,village
污染,188,ㄨ |ㄖㄢˇ,to pollute
既然,188,ㄐㄧˋ|ㄖㄢˊ,since
認真,187,ㄖㄣˋ|ㄓㄣ ,to be serious
夢想,187,ㄇㄥˋ|ㄒㄧㄤˇ,to dream of
破壞,187,ㄆㄛˋ|ㄏㄨㄞˋ,destruction
感情,187,ㄍㄢˇ|ㄑㄧㄥˊ,emotion
互動,187,ㄏㄨˋ|ㄉㄨㄥˋ,to interact
重點,186,ㄓㄨㄥˋ|ㄉㄧㄢˇ,important point
曉得,186,ㄒㄧㄠˇ|ㄉㄜ˙,to know
產業,186,ㄔㄢˇ|ㄧㄝˋ,industry
關懷,186,ㄍㄨㄢ |ㄏㄨㄞˊ,care
思想,186,ㄙ |ㄒㄧㄤˇ,thought
無論,185,ㄨˊ|ㄌㄨㄣˋ,no matter what or how
學會,185,ㄒㄩㄝˊ|ㄏㄨㄟˋ,to learn
弟弟,184,ㄉㄧˋ|ㄉㄧ˙,younger brother
檢查,184,ㄐㄧㄢˇ|ㄔㄚˊ,inspection
反對,184,ㄈㄢˇ|ㄉㄨㄟˋ,to oppose
武器,184,ㄨˇ|ㄑㄧˋ,weapon
春天,183,ㄔㄨㄣ |ㄊㄧㄢ ,spring
客人,183,ㄎㄜˋ|ㄖㄣˊ,customer
獨立,183,ㄉㄨˊ|ㄌㄧˋ,independent
作者,183,ㄗㄨㄛˋ|ㄓㄜˇ,author
視野,183,ㄕˋ|ㄧㄝˇ,field of view
上課,182,ㄕㄤˋ|ㄎㄜˋ,t give lessons
結婚,182,ㄐㄧㄝˊ|ㄏㄨㄣ ,to marry
等到,182,ㄉㄥˇ|ㄉㄠˋ,wait until
碰到,182,ㄆㄥˋ|ㄉㄠˋ,to come across
期間,182,ㄑㄧˊ|ㄐㄧㄢ ,period of time
任務,182,ㄖㄣˋ|ㄨˋ,mission
消費者,181,ㄒㄧㄠ |ㄈㄟˋ|ㄓㄜˇ,consumer
營養,181,ㄧㄥˊ|ㄧㄤˇ,nutrition
安排,180,ㄢ |ㄆㄞˊ,to arrange
出版,180,ㄔㄨ |ㄅㄢˇ,to publish
結合,180,ㄐㄧㄝˊ|ㄏㄜˊ,to combine
聯合國,180,ㄌㄧㄢˊ|ㄏㄜˊ|ㄍㄨㄛˊ,United Nations
休息,179,ㄒㄧㄡ |ㄒㄧˊ,to rest
消息,179,ㄒㄧㄠ |ㄒㄧˊ,news
錯誤,179,ㄘㄨㄛˋ|ㄨˋ,mistaken
開發,179,ㄎㄞ |ㄈㄚ ,to exploit
顯示,179,ㄒㄧㄢˇ|ㄕˋ,to show
掌握,179,ㄓㄤˇ|ㄨㄛˋ,to grasp
妹妹,178,ㄇㄟˋ|ㄇㄟ˙,younger sister
方便,178,ㄈㄤ |ㄅㄧㄢˋ,convenient
雜誌,178,ㄗㄚˊ|ㄓˋ,magazine
要是,177,ㄧㄠˋ|ㄕˋ,if
到處,177,ㄉㄠˋ|ㄔㄨˋ,everywhere
消失,177,ㄒㄧㄠ |ㄕ ,to disappear
關鍵,177,ㄍㄨㄢ |ㄐㄧㄢˋ,crucial point
當年,176,ㄉㄤ |ㄋㄧㄢˊ,in those days
道理,176,ㄉㄠˋ|ㄌㄧˇ,reason
漸漸,176,ㄐㄧㄢˋ|ㄐㄧㄢˋ,gradually
發揮,176,ㄈㄚ |ㄏㄨㄟ ,to display
難以,176,ㄋㄢˊ|ㄧˇ,hard to
缺乏,176,ㄑㄩㄝ |ㄈㄚˊ,to lack
窗戶,175,ㄔㄨㄤ |ㄏㄨˋ,window
紀錄,175,ㄐㄧˋ|ㄌㄨˋ,
美元,175,ㄇㄟˇ|ㄩㄢˊ,American dollar
恐怖,175,ㄎㄨㄥˇ|ㄅㄨˋ,terrible
付出,175,ㄈㄨˋ|ㄔㄨ ,to pay
積極,175,ㄐㄧ |ㄐㄧˊ,active
內心,175,ㄋㄟˋ|ㄒㄧㄣ ,heart
投資,175,ㄊㄡˊ|ㄗ ,investment
需求,175,ㄒㄩ |ㄑㄧㄡˊ,requirement
制度,174,ㄓˋ|ㄉㄨˋ,system
製作,174,ㄓˋ|ㄗㄨㄛˋ,to make
可愛,173,ㄎㄜˇ|ㄞˋ,cute
飲食,173,ㄧㄣˇ|ㄕˊ,eating and drinking
範圍,173,ㄈㄢˋ|ㄨㄟˊ,range
真實,173,ㄓㄣ |ㄕˊ,true
仔細,173,ㄗˇ|ㄒㄧˋ,careful
報導,173,ㄅㄠˋ|ㄉㄠˇ,to report
進步,172,ㄐㄧㄣˋ|ㄅㄨˋ,to improve
一半,172,ㄧ |ㄅㄢˋ,half
出生,172,ㄔㄨ |ㄕㄥ ,to be born
感謝,172,ㄍㄢˇ|ㄒㄧㄝˋ,thanks
重視,172,ㄓㄨㄥˋ|ㄕˋ,to value
做出,171,ㄗㄨㄛˋ|ㄔㄨ ,to put out
競爭,171,ㄐㄧㄥˋ|ㄓㄥ ,to compete
工具,171,ㄍㄨㄥ |ㄐㄩˋ,tool
文字,171,ㄨㄣˊ|ㄗˋ,character
蔬菜,171,ㄕㄨ |ㄘㄞˋ,vegetables
意外,171,ㄧˋ|ㄨㄞˋ,unexpected
用來,171,ㄩㄥˋ|ㄌㄞˊ,to be used for
森林,170,ㄙㄣ |ㄌㄧㄣˊ,forest
面臨,170,ㄇㄧㄢˋ|ㄌㄧㄣˊ,to face sth
忽然,169,ㄏㄨ |ㄖㄢˊ,suddenly
地位,169,ㄉㄧˋ|ㄨㄟˋ,position
從事,169,ㄘㄨㄥˊ|ㄕˋ,to go for
團隊,169,ㄊㄨㄢˊ|ㄉㄨㄟˋ,team
體驗,169,ㄊㄧˇ|ㄧㄢˋ,to experience for
相對,169,ㄒㄧㄤ |ㄉㄨㄟˋ,relatively
汽車,168,ㄑㄧˋ|ㄔㄜ ,car
同意,168,ㄊㄨㄥˊ|ㄧˋ,to agree with
做法,168,ㄗㄨㄛˋ|ㄈㄚˇ,way of handling or
讀者,168,ㄉㄨˊ|ㄓㄜˇ,reader
民族,168,ㄇㄧㄣˊ|ㄗㄨˊ,nationality
意識,168,ㄧˋ|ㄕˋ,consciousness
舒服,167,ㄕㄨ |ㄈㄨ˙,feel well
享受,167,ㄒㄧㄤˇ|ㄕㄡˋ,to enjoy
家長,167,ㄐㄧㄚ |ㄓㄤˇ,head of a household
姑娘,167,ㄍㄨ |ㄋㄧㄤˊ,girl
相同,166,ㄒㄧㄤ |ㄊㄨㄥˊ,identical
農藥,166,ㄋㄨㄥˊ|ㄧㄠˋ,agricultural chemical
生長,166,ㄕㄥ |ㄓㄤˇ,to grow
經歷,166,ㄐㄧㄥ |ㄌㄧˋ,experience
尋找,166,ㄒㄩㄣˊ|ㄓㄠˇ,to seek
表演,165,ㄅㄧㄠˇ|ㄧㄢˇ,play
訪問,165,ㄈㄤˇ|ㄨㄣˋ,to visit
教學,165,ㄐㄧㄠˋ|ㄒㄩㄝˊ,teaching
降低,165,ㄐㄧㄤˋ|ㄉㄧ ,to reduce
丈夫,165,ㄓㄤˋ|ㄈㄨ ,husband
追求,165,ㄓㄨㄟ |ㄑㄧㄡˊ,to pursue  stubbornly
肚子,164,ㄉㄨˋ|ㄗ˙,belly
不論,164,ㄅㄨˋ|ㄌㄨㄣˋ,whatever
恐怕,164,ㄎㄨㄥˇ|ㄆㄚˋ,fear
採取,164,ㄘㄞˇ|ㄑㄩˇ,to adopt or carry out
軍事,164,ㄐㄩㄣ |ㄕˋ,military affairs
威脅,164,ㄨㄟ |ㄒㄧㄝˊ,to threaten
看法,163,ㄎㄢˋ|ㄈㄚˇ,view
不行,163,ㄅㄨˋ|ㄒㄧㄥˊ,won't do
原則,163,ㄩㄢˊ|ㄗㄜˊ,principle
僅僅,163,ㄐㄧㄣˇ|ㄐㄧㄣˇ,barely
去年,162,ㄑㄩˋ|ㄋㄧㄢˊ,last year
禮拜,162,ㄌㄧˇ|ㄅㄞˋ,week
海洋,162,ㄏㄞˇ|ㄧㄤˊ,ocean
蟲子,162,ㄔㄨㄥˊ|ㄗ˙,insect
強烈,162,ㄑㄧㄤˊ|ㄌㄧㄝˋ,strong
小學,161,ㄒㄧㄠˇ|ㄒㄩㄝˊ,elementary school
說法,161,ㄕㄨㄛ |ㄈㄚˇ,to expound Buddhist
工廠,161,ㄍㄨㄥ |ㄔㄤˇ,factory
停止,161,ㄊㄧㄥˊ|ㄓˇ,to stop
最好,160,ㄗㄨㄟˋ|ㄏㄠˇ,had better
考慮,160,ㄎㄠˇ|ㄌㄩˋ,to think over
恢復,160,ㄏㄨㄟ |ㄈㄨˋ,to reinstate
生存,160,ㄕㄥ |ㄘㄨㄣˊ,to exist
正式,159,ㄓㄥˋ|ㄕˋ,formal
理由,159,ㄌㄧˇ|ㄧㄡˊ,reason
吸引,159,ㄒㄧ |ㄧㄣˇ,to attract
將近,159,ㄐㄧㄤ |ㄐㄧㄣˋ,almost
理想,159,ㄌㄧˇ|ㄒㄧㄤˇ,an ideal
一生,159,ㄧ |ㄕㄥ ,all one's life
顯然,159,ㄒㄧㄢˇ|ㄖㄢˊ,clearly
鞋子,158,ㄒㄧㄝˊ|ㄗ˙,shoe
滿足,158,ㄇㄢˇ|ㄗㄨˊ,to satisfy
剩下,158,ㄕㄥˋ|ㄒㄧㄚˋ,to remain
懷疑,158,ㄏㄨㄞˊ|ㄧˊ,to doubt
不必,157,ㄅㄨˋ|ㄅㄧˋ,need not
浪費,157,ㄌㄤˋ|ㄈㄟˋ,to waste
材料,157,ㄘㄞˊ|ㄌㄧㄠˋ,material
刺激,157,ㄘˋ|ㄐㄧ ,to provoke
癌症,157,ㄞˊ|ㄓㄥˋ,cancer
描述,157,ㄇㄧㄠˊ|ㄕㄨˋ,to describe
缺少,157,ㄑㄩㄝ |ㄕㄠˇ,lack
刀子,156,ㄉㄠ |ㄗ˙,knife
隨時,156,ㄙㄨㄟˊ|ㄕˊ,at any time
整理,156,ㄓㄥˇ|ㄌㄧˇ,to arrange
影片,156,ㄧㄥˇ|ㄆㄧㄢˋ,a copy of a film
背後,156,ㄅㄟˋ|ㄏㄡˋ,behind
以下,155,ㄧˇ|ㄒㄧㄚˋ,under
麻煩,154,ㄇㄚˊ|ㄈㄢˊ,troublesome
可怕,154,ㄎㄜˇ|ㄆㄚˋ,terrible
面前,154,ㄇㄧㄢˋ|ㄑㄧㄢˊ,in front of
究竟,154,ㄐㄧㄡˋ|ㄐㄧㄥˋ,after all
睡覺,153,ㄕㄨㄟˋ|ㄐㄧㄠˋ,to sleep
頭髮,153,ㄊㄡˊ|ㄈㄚˇ,hair
退休,153,ㄊㄨㄟˋ|ㄒㄧㄡ ,to retire
接近,153,ㄐㄧㄝ |ㄐㄧㄣˋ,to approach
區域,153,ㄑㄩ |ㄩˋ,area
推動,153,ㄊㄨㄟ |ㄉㄨㄥˋ,to push
水果,152,ㄕㄨㄟˇ|ㄍㄨㄛˇ,fruit
快速,152,ㄎㄨㄞˋ|ㄙㄨˋ,fast
廣告,152,ㄍㄨㄤˇ|ㄍㄠˋ,to advertise
成就,152,ㄔㄥˊ|ㄐㄧㄡˋ,accomplishment
輩子,152,ㄅㄟˋ|ㄗ˙,all one's life
單位,152,ㄉㄢ |ㄨㄟˋ,unit
必要,151,ㄅㄧˋ|ㄧㄠˋ,necessary
貧窮,151,ㄆㄧㄣˊ|ㄑㄩㄥˊ,poor
再度,151,ㄗㄞˋ|ㄉㄨˋ,once more
執行,151,ㄓˊ|ㄒㄧㄥˊ,to implement
作業,150,ㄗㄨㄛˋ|ㄧㄝˋ,school assignment
見到,150,ㄐㄧㄢˋ|ㄉㄠˋ,to see
現實,150,ㄒㄧㄢˋ|ㄕˊ,reality
策略,150,ㄘㄜˋ|ㄌㄩㄝˋ,strategy
溫暖,149,ㄨㄣ |ㄋㄨㄢˇ,warm
前往,149,ㄑㄧㄢˊ|ㄨㄤˇ,to leave for
取得,149,ㄑㄩˇ|ㄉㄜˊ,to acquire
尊重,149,ㄗㄨㄣ |ㄓㄨㄥˋ,to esteem
生病,148,ㄕㄥ |ㄅㄧㄥˋ,get sick
個性,148,ㄍㄜˋ|ㄒㄧㄥˋ,individuality
嬰兒,148,ㄧㄥ |ㄦˊ,infant
下午,147,ㄒㄧㄚˋ|ㄨˇ,afternoon
公園,147,ㄍㄨㄥ |ㄩㄢˊ,park
將來,147,ㄐㄧㄤ |ㄌㄞˊ,in the future
培養,147,ㄆㄟˊ|ㄧㄤˇ,to cultivate
拒絕,146,ㄐㄩˋ|ㄐㄩㄝˊ,to refuse
價格,146,ㄐㄧㄚˋ|ㄍㄜˊ,price
雙方,146,ㄕㄨㄤ |ㄈㄤ ,bilateral
學者,146,ㄒㄩㄝˊ|ㄓㄜˇ,scholar
創作,146,ㄔㄨㄤˋ|ㄗㄨㄛˋ,to create
國內,145,ㄍㄨㄛˊ|ㄋㄟˋ,domestic
熱情,145,ㄖㄜˋ|ㄑㄧㄥˊ,cordial
創新,145,ㄔㄨㄤˋ|ㄒㄧㄣ ,to blaze new trails
發出,145,ㄈㄚ |ㄔㄨ ,to issue
青年,145,ㄑㄧㄥ |ㄋㄧㄢˊ,youth
深刻,145,ㄕㄣ |ㄎㄜˋ,profound
陽光,145,ㄧㄤˊ|ㄍㄨㄤ ,sunshine
農場,145,ㄋㄨㄥˊ|ㄔㄤˊ,farm
障礙,145,ㄓㄤˋ|ㄞˋ,barrier
種子,145,ㄓㄨㄥˇ|ㄗˇ,seed
咖啡,144,ㄎㄚ |ㄈㄟ ,coffee
飛機,144,ㄈㄟ |ㄐㄧ ,aircraft
女生,144,ㄋㄩˇ|ㄕㄥ ,girl
沒想到,144,ㄇㄟˊ|ㄒㄧㄤˇ|ㄉㄠˋ,didn't expect
機器,144,ㄐㄧ |ㄑㄧˋ,machine
從此,144,ㄘㄨㄥˊ|ㄘˇ,from now on
星期,143,ㄒㄧㄥ |ㄑㄧˊ,week
叔叔,143,ㄕㄨˊ|ㄕㄨ˙,uncle
底下,143,ㄉㄧˇ|ㄒㄧㄚˋ,under
信心,143,ㄒㄧㄣˋ|ㄒㄧㄣ ,confidence
夫妻,143,ㄈㄨ |ㄑㄧ ,husband and wife
限制,143,ㄒㄧㄢˋ|ㄓˋ,to restrict
秋天,142,ㄑㄧㄡ |ㄊㄧㄢ ,autumn
忘記,142,ㄨㄤˋ|ㄐㄧˋ,to forget
順利,142,ㄕㄨㄣˋ|ㄌㄧˋ,smoothly
和平,142,ㄏㄜˊ|ㄆㄧㄥˊ,peace
提高,142,ㄊㄧˊ|ㄍㄠ ,to raise
成本,141,ㄔㄥˊ|ㄅㄣˇ,costs
恐懼,141,ㄎㄨㄥˇ|ㄐㄩˋ,to be frightened
記者,140,ㄐㄧˋ|ㄓㄜˇ,reporter
收入,140,ㄕㄡ |ㄖㄨˋ,to take in
醫學,140,ㄧ |ㄒㄩㄝˊ,medicine
能源,140,ㄋㄥˊ|ㄩㄢˊ,energy
嘗試,139,ㄔㄤˊ|ㄕˋ,to try
官員,139,ㄍㄨㄢ |ㄩㄢˊ,official
配合,139,ㄆㄟˋ|ㄏㄜˊ,matching
工程,139,ㄍㄨㄥ |ㄔㄥˊ,engineering
基因,139,ㄐㄧ |ㄧㄣ ,gene
祕密,139,ㄇㄧˋ|ㄇㄧˋ,secret
天然,139,ㄊㄧㄢ |ㄖㄢˊ,natural
教室,138,ㄐㄧㄠˋ|ㄕˋ,classroom
爺爺,138,ㄧㄝˊ|ㄧㄝ˙,grandfather
完整,138,ㄨㄢˊ|ㄓㄥˇ,complete
畢竟,138,ㄅㄧˋ|ㄐㄧㄥˋ,after all
成員,138,ㄔㄥˊ|ㄩㄢˊ,member
平衡,138,ㄆㄧㄥˊ|ㄏㄥˊ,balance
引發,138,ㄧㄣˇ|ㄈㄚ ,to lead to
症狀,138,ㄓㄥˋ|ㄓㄨㄤˋ,symptom
昨天,137,ㄗㄨㄛˊ|ㄊㄧㄢ ,yesterday
婚姻,137,ㄏㄨㄣ |ㄧㄣ ,matrimony
功課,136,ㄍㄨㄥ |ㄎㄜˋ,homework
輕鬆,136,ㄑㄧㄥ |ㄙㄨㄥ ,to be simple and easy
用心,136,ㄩㄥˋ|ㄒㄧㄣ ,motive
受傷,136,ㄕㄡˋ|ㄕㄤ ,to sustain injuries
好奇,136,ㄏㄠˋ|ㄑㄧˊ,inquisitive
規模,136,ㄍㄨㄟ |ㄇㄛˊ,scale
展開,136,ㄓㄢˇ|ㄎㄞ ,to unfold
主人,135,ㄓㄨˇ|ㄖㄣˊ,owner
講話,135,ㄐㄧㄤˇ|ㄏㄨㄚˋ,a speech
老虎,135,ㄌㄠˇ|ㄏㄨˇ,tiger
數字,135,ㄕㄨˋ|ㄗˋ,numeral
難道,135,ㄋㄢˊ|ㄉㄠˋ,don't tell me ...
宣布,135,ㄒㄩㄢ |ㄅㄨˋ,to declare
一方面,135,ㄧ |ㄈㄤ |ㄇㄧㄢˋ,on the one hand
沒關係,134,ㄇㄟˊ|ㄍㄨㄢ |ㄒㄧ˙,It's ok. That’s fine.
背景,134,ㄅㄟˋ|ㄐㄧㄥˇ,background
否則,134,ㄈㄡˇ|ㄗㄜˊ,otherwise
成分,134,ㄔㄥˊ|ㄈㄣˋ,composition
家族,134,ㄐㄧㄚ |ㄗㄨˊ,family
巨大,134,ㄐㄩˋ|ㄉㄚˋ,huge
行銷,134,ㄒㄧㄥˊ|ㄒㄧㄠ ,to sell
餐廳,133,ㄘㄢ |ㄊㄧㄥ ,restaurant
火車,133,ㄏㄨㄛˇ|ㄔㄜ ,train
成績,133,ㄔㄥˊ|ㄐㄧ ,achievement
打算,133,ㄉㄚˇ|ㄙㄨㄢˋ,to plan
顧客,133,ㄍㄨˋ|ㄎㄜˋ,customer
固定,133,ㄍㄨˋ|ㄉㄧㄥˋ,to fix
年代,133,ㄋㄧㄢˊ|ㄉㄞˋ,a decade of a century
品牌,133,ㄆㄧㄣˇ|ㄆㄞˊ,brand name
累積,133,ㄌㄟˇ|ㄐㄧ ,to accumulate
統計,133,ㄊㄨㄥˇ|ㄐㄧˋ,statistics
表面,132,ㄅㄧㄠˇ|ㄇㄧㄢˋ,surface
反正,132,ㄈㄢˇ|ㄓㄥˋ,anyway
進一步,132,ㄐㄧㄣˋ|ㄧ |ㄅㄨˋ,to go a step further
看來,132,ㄎㄢˋ|ㄌㄞˊ,apparently
日常,132,ㄖˋ|ㄔㄤˊ,day-to-day
感染,132,ㄍㄢˇ|ㄖㄢˇ,to infect
推廣,132,ㄊㄨㄟ |ㄍㄨㄤˇ,to extend
旅行,131,ㄌㄩˇ|ㄒㄧㄥˊ,to travel
好處,131,ㄏㄠˇ|ㄔㄨˋ,benefit
交通,131,ㄐㄧㄠ |ㄊㄨㄥ ,traffic
嚴格,131,ㄧㄢˊ|ㄍㄜˊ,strict
呼吸,131,ㄏㄨ |ㄒㄧ ,to breathe
發表,131,ㄈㄚ |ㄅㄧㄠˇ,to issue
眼前,131,ㄧㄢˇ|ㄑㄧㄢˊ,before one's eyes
比例,131,ㄅㄧˇ|ㄌㄧˋ,proportion
病毒,131,ㄅㄧㄥˋ|ㄉㄨˊ,virus
面積,131,ㄇㄧㄢˋ|ㄐㄧ ,area
判斷,131,ㄆㄢˋ|ㄉㄨㄢˋ,to judge
對象,130,ㄉㄨㄟˋ|ㄒㄧㄤˋ,target
來源,130,ㄌㄞˊ|ㄩㄢˊ,source
熟悉,130,ㄕㄡˊ|ㄒㄧ ,to be familiar with
人士,130,ㄖㄣˊ|ㄕˋ,person
形式,130,ㄒㄧㄥˊ|ㄕˋ,outer appearance
友善,130,ㄧㄡˇ|ㄕㄢˋ,friendly
辦公室,129,ㄅㄢˋ|ㄍㄨㄥ |ㄕˋ,office
記錄,129,ㄐㄧˋ|ㄌㄨˋ,to record
身分,129,ㄕㄣ |ㄈㄣˋ,
主動,129,ㄓㄨˇ|ㄉㄨㄥˋ,to take the initiative
立即,129,ㄌㄧˋ|ㄐㄧˊ,immediately
糧食,129,ㄌㄧㄤˊ|ㄕˊ,foodstuff
男生,128,ㄋㄢˊ|ㄕㄥ ,male
瓶子,128,ㄆㄧㄥˊ|ㄗ˙,bottle
公斤,128,ㄍㄨㄥ |ㄐㄧㄣ ,kilogram
等待,128,ㄉㄥˇ|ㄉㄞˋ,to wait
調整,128,ㄊㄧㄠˊ|ㄓㄥˇ,to adjust
相處,128,ㄒㄧㄤ |ㄔㄨˇ,to be in contact
重大,128,ㄓㄨㄥˋ|ㄉㄚˋ,great
肩膀,128,ㄐㄧㄢ |ㄅㄤˇ,shoulder
權力,128,ㄑㄩㄢˊ|ㄌㄧˋ,power
不足,127,ㄅㄨˋ|ㄗㄨˊ,insufficient
此外,127,ㄘˇ|ㄨㄞˋ,besides
佛教,127,ㄈㄛˊ|ㄐㄧㄠˋ,Buddhism
機構,127,ㄐㄧ |ㄍㄡˋ,mechanism
陪伴,127,ㄆㄟˊ|ㄅㄢˋ,to accompany
規定,126,ㄍㄨㄟ |ㄉㄧㄥˋ,to stipulate
舉行,126,ㄐㄩˇ|ㄒㄧㄥˊ,to hold
適應,126,ㄕˋ|ㄧㄥˋ,to adapt
證據,126,ㄓㄥˋ|ㄐㄩˋ,evidence
上升,126,ㄕㄤˋ|ㄕㄥ ,to rise
不如,125,ㄅㄨˋ|ㄖㄨˊ,not equal to
特色,125,ㄊㄜˋ|ㄙㄜˋ,characteristic
竹子,125,ㄓㄨˊ|ㄗ˙,bamboo
阿公,125,ㄚ |ㄍㄨㄥ ,grandfather
牙齒,125,ㄧㄚˊ|ㄔˇ,tooth
數量,125,ㄕㄨˋ|ㄌㄧㄤˋ,amount
實現,125,ㄕˊ|ㄒㄧㄢˋ,to achieve
風險,125,ㄈㄥ |ㄒㄧㄢˇ,risk
符合,125,ㄈㄨˊ|ㄏㄜˊ,in keeping with
親自,125,ㄑㄧㄣ |ㄗˋ,personally
特質,125,ㄊㄜˋ|ㄓˊ,characteristic
英文,124,ㄧㄥ |ㄨㄣˊ,English
一會,124,ㄧ |ㄏㄨㄟˇ,for a while
想起,124,ㄒㄧㄤˇ|ㄑㄧˇ,to recall
警察,124,ㄐㄧㄥˇ|ㄔㄚˊ,police
民主,124,ㄇㄧㄣˊ|ㄓㄨˇ,democracy
畫面,124,ㄏㄨㄚˋ|ㄇㄧㄢˋ,scene
過度,124,ㄍㄨㄛˋ|ㄉㄨˋ,excessive
因而,124,ㄧㄣ |ㄦˊ,therefore
加油,123,ㄐㄧㄚ |ㄧㄡˊ,to cheer someone up
多麼,123,ㄉㄨㄛˊ|ㄇㄜ˙,how
對話,123,ㄉㄨㄟˋ|ㄏㄨㄚˋ,to talk
婦女,123,ㄈㄨˋ|ㄋㄩˇ,woman
主題,123,ㄓㄨˇ|ㄊㄧˊ,theme
發明,123,ㄈㄚ |ㄇㄧㄥˊ,to invent
電子,123,ㄉㄧㄢˋ|ㄗˇ,electronic
扮演,123,ㄅㄢˋ|ㄧㄢˇ,to play the role of
承認,123,ㄔㄥˊ|ㄖㄣˋ,to admit
分別,123,ㄈㄣ |ㄅㄧㄝˊ,to part
信任,123,ㄒㄧㄣˋ|ㄖㄣˋ,to trust
大眾,123,ㄉㄚˋ|ㄓㄨㄥˋ,the masses
國王,123,ㄍㄨㄛˊ|ㄨㄤˊ,king
時刻,123,ㄕˊ|ㄎㄜˋ,time
為止,123,ㄨㄟˊ|ㄓˇ,until
可惜,122,ㄎㄜˇ|ㄒㄧˊ,it is a pity
差異,122,ㄔㄚ |ㄧˋ,difference
文學,122,ㄨㄣˊ|ㄒㄩㄝˊ,literature
人體,122,ㄖㄣˊ|ㄊㄧˇ,human body
廚房,121,ㄔㄨˊ|ㄈㄤˊ,kitchen
主角,121,ㄓㄨˇ|ㄐㄧㄠˇ,leading role
眼淚,121,ㄧㄢˇ|ㄌㄟˋ,tears
校長,121,ㄒㄧㄠˋ|ㄓㄤˇ,president
道路,121,ㄉㄠˋ|ㄌㄨˋ,road
主管,121,ㄓㄨˇ|ㄍㄨㄢˇ,in charge
吸收,120,ㄒㄧ |ㄕㄡ ,to absorb
回憶,120,ㄏㄨㄟˊ|ㄧˋ,to recall
出門,119,ㄔㄨ |ㄇㄣˊ,to go out
不停,119,ㄅㄨˋ|ㄊㄧㄥˊ,incessant
國小,119,ㄍㄨㄛˊ|ㄒㄧㄠˇ,elementary school
年齡,119,ㄋㄧㄢˊ|ㄌㄧㄥˊ,age
舞台,119,ㄨˇ|ㄊㄞˊ,stage
出發,119,ㄔㄨ |ㄈㄚ ,to set off
邀請,119,ㄧㄠ |ㄑㄧㄥˇ,to invite
革命,119,ㄍㄜˊ|ㄇㄧㄥˋ,revolution
教導,119,ㄐㄧㄠˋ|ㄉㄠˇ,to instruct
循環,119,ㄒㄩㄣˊ|ㄏㄨㄢˊ,to cycle
請問,118,ㄑㄧㄥˇ|ㄨㄣˋ,May I ask......?
考試,118,ㄎㄠˇ|ㄕˋ,examination
公分,118,ㄍㄨㄥ |ㄈㄣ ,centimeter
老鼠,118,ㄌㄠˇ|ㄕㄨˇ,rat
人數,118,ㄖㄣˊ|ㄕㄨˋ,number of people
成熟,118,ㄔㄥˊ|ㄕㄡˊ,mature
英雄,118,ㄧㄥ |ㄒㄩㄥˊ,hero
自從,118,ㄗˋ|ㄘㄨㄥˊ,since
海岸,118,ㄏㄞˇ|ㄢˋ,coastal
領導,118,ㄌㄧㄥˇ|ㄉㄠˇ,lead
他人,118,ㄊㄚ |ㄖㄣˊ,another person
手錶,117,ㄕㄡˇ|ㄅㄧㄠˇ,watch
禮物,117,ㄌㄧˇ|ㄨˋ,gift
開放,117,ㄎㄞ |ㄈㄤˋ,to bloom
塑膠,117,ㄙㄨˋ|ㄐㄧㄠ ,synthetic resin
數學,117,ㄕㄨˋ|ㄒㄩㄝˊ,mathematics
法律,116,ㄈㄚˇ|ㄌㄩˋ,law
答應,116,ㄉㄚ |ㄧㄥˋ,to answer
同事,116,ㄊㄨㄥˊ|ㄕˋ,colleague
不安,116,ㄅㄨˋ|ㄢ ,unpeaceful
客戶,116,ㄎㄜˋ|ㄏㄨˋ,client
表情,115,ㄅㄧㄠˇ|ㄑㄧㄥˊ,expression
興奮,115,ㄒㄧㄥ |ㄈㄣˋ,excited
微笑,115,ㄨㄟˊ|ㄒㄧㄠˋ,smile
貢獻,115,ㄍㄨㄥˋ|ㄒㄧㄢˋ,to contribute
實踐,115,ㄕˊ|ㄐㄧㄢˋ,practice
協會,115,ㄒㄧㄝˊ|ㄏㄨㄟˋ,an association
上班,114,ㄕㄤˋ|ㄅㄢ ,to go to work
偉大,114,ㄨㄟˇ|ㄉㄚˋ,huge
美好,114,ㄇㄟˇ|ㄏㄠˇ,beautiful
命運,114,ㄇㄧㄥˋ|ㄩㄣˋ,fate
手術,114,ㄕㄡˇ|ㄕㄨˋ,operation
欣賞,114,ㄒㄧㄣ |ㄕㄤˇ,to appreciate
迅速,114,ㄒㄩㄣˋ|ㄙㄨˋ,rapid
負擔,114,ㄈㄨˋ|ㄉㄢ ,to bear
祝福,114,ㄓㄨˋ|ㄈㄨˊ,blessings
放下,113,ㄈㄤˋ|ㄒㄧㄚˋ,to lay down
上帝,113,ㄕㄤˋ|ㄉㄧˋ,God
專門,113,ㄓㄨㄢ |ㄇㄣˊ,specialist
記載,113,ㄐㄧˋ|ㄗㄞˋ,to write down
老人家,113,ㄌㄠˇ|ㄖㄣˊ|ㄐㄧㄚ˙,polite term for old
情感,113,ㄑㄧㄥˊ|ㄍㄢˇ,feeling
視為,113,ㄕˋ|ㄨㄟˊ,to view as
統治,113,ㄊㄨㄥˇ|ㄓˋ,to rule
災難,113,ㄗㄞ |ㄋㄢˋ,disaster
地點,112,ㄉㄧˋ|ㄉㄧㄢˇ,location
子女,112,ㄗˇ|ㄋㄩˇ,children
成果,112,ㄔㄥˊ|ㄍㄨㄛˇ,result
適當,112,ㄕˋ|ㄉㄤˋ,suitable
肌肉,112,ㄐㄧ |ㄖㄡˋ,muscle
正好,111,ㄓㄥˋ|ㄏㄠˇ,just right
教師,111,ㄐㄧㄠˋ|ㄕ ,teacher
偶爾,111,ㄡˇ|ㄦˇ,occasionally
批評,111,ㄆㄧ |ㄆㄧㄥˊ,to criticize
睡眠,111,ㄕㄨㄟˋ|ㄇㄧㄢˊ,sleep
關注,111,ㄍㄨㄢ |ㄓㄨˋ,to pay attention to
認同,111,ㄖㄣˋ|ㄊㄨㄥˊ,to approve of
深入,111,ㄕㄣ |ㄖㄨˋ,to penetrate deeply
信仰,111,ㄒㄧㄣˋ|ㄧㄤˇ,to believe in
走路,110,ㄗㄡˇ|ㄌㄨˋ,to walk
報紙,110,ㄅㄠˋ|ㄓˇ,newspaper
上學,110,ㄕㄤˋ|ㄒㄩㄝˊ,go to school
玩具,110,ㄨㄢˊ|ㄐㄩˋ,plaything
足夠,110,ㄗㄨˊ|ㄍㄡˋ,enough
皮膚,110,ㄆㄧˊ|ㄈㄨ ,skin
技巧,110,ㄐㄧˋ|ㄑㄧㄠˇ,skill
集中,110,ㄐㄧˊ|ㄓㄨㄥ ,to concentrate
驚訝,110,ㄐㄧㄥ |ㄧㄚˋ,amazed
軍隊,110,ㄐㄩㄣ |ㄉㄨㄟˋ,armed forces
敵人,110,ㄉㄧˊ|ㄖㄣˊ,enemy
還好,109,ㄏㄞˊ|ㄏㄠˇ,fortunately
流行,109,ㄌㄧㄡˊ|ㄒㄧㄥˊ,popular
當成,109,ㄉㄤˋ|ㄔㄥˊ,to consider as
世紀,109,ㄕˋ|ㄐㄧˋ,century
國外,109,ㄍㄨㄛˊ|ㄨㄞˋ,abroad
民間,109,ㄇㄧㄣˊ|ㄐㄧㄢ ,among the people
氣氛,109,ㄑㄧˋ|ㄈㄣ ,atmosphere
保存,109,ㄅㄠˇ|ㄘㄨㄣˊ,to conserve
骨頭,109,ㄍㄨˊ|ㄊㄡ˙,bone
利益,109,ㄌㄧˋ|ㄧˋ,benefit
體會,109,ㄊㄧˇ|ㄏㄨㄟˋ,to realize
新鮮,108,ㄒㄧㄣ |ㄒㄧㄢ ,fresh
可憐,108,ㄎㄜˇ|ㄌㄧㄢˊ,pitiful
少數,108,ㄕㄠˇ|ㄕㄨˋ,small number
案子,108,ㄢˋ|ㄗ˙,long table
簡直,108,ㄐㄧㄢˇ|ㄓˊ,simply
充分,108,ㄔㄨㄥ |ㄈㄣˋ,ample
如同,108,ㄖㄨˊ|ㄊㄨㄥˊ,like
文明,108,ㄨㄣˊ|ㄇㄧㄥˊ,civilized
有限,108,ㄧㄡˇ|ㄒㄧㄢˋ,limited
珍惜,108,ㄓㄣ |ㄒㄧˊ,to treasure
移民,107,ㄧˊ|ㄇㄧㄣˊ,to immigrate
手指頭,107,ㄕㄡˇ|ㄓˇ|ㄊㄡ˙,fingertip
單純,107,ㄉㄢ |ㄔㄨㄣˊ,simple
居然,107,ㄐㄩ |ㄖㄢˊ,unexpectedly
千萬,107,ㄑㄧㄢ |ㄨㄢˋ,ten million
重複,107,ㄔㄨㄥˊ|ㄈㄨˋ,to repeat
評估,107,ㄆㄧㄥˊ|ㄍㄨ ,to evaluate
衛生,107,ㄨㄟˋ|ㄕㄥ ,health
正面,107,ㄓㄥˋ|ㄇㄧㄢˋ,front
麵包,106,ㄇㄧㄢˋ|ㄅㄠ ,bread
椅子,106,ㄧˇ|ㄗ˙,chair
愛心,106,ㄞˋ|ㄒㄧㄣ ,compassion
都市,106,ㄉㄨ |ㄕˋ,city
良好,106,ㄌㄧㄤˊ|ㄏㄠˇ,good
改革,106,ㄍㄞˇ|ㄍㄜˊ,reform
主張,106,ㄓㄨˇ|ㄓㄤ ,to advocate
不幸,105,ㄅㄨˋ|ㄒㄧㄥˋ,misfortune
挫折,105,ㄘㄨㄛˋ|ㄓㄜˊ,setback
回應,105,ㄏㄨㄟˊ|ㄧㄥˋ,to respond
立場,105,ㄌㄧˋ|ㄔㄤˊ,position
不得不,104,ㄅㄨˋ|ㄉㄜˊ|ㄅㄨˋ,cannot but
老婆,104,ㄌㄠˇ|ㄆㄛˊ,wife
演講,104,ㄧㄢˇ|ㄐㄧㄤˇ,lecture
作家,104,ㄗㄨㄛˋ|ㄐㄧㄚ ,author
大小,104,ㄉㄚˋ|ㄒㄧㄠˇ,large and small
包含,104,ㄅㄠ |ㄏㄢˊ,to contain
傳說,104,ㄔㄨㄢˊ|ㄕㄨㄛ ,legend
到達,104,ㄉㄠˋ|ㄉㄚˊ,to reach
影像,104,ㄧㄥˇ|ㄒㄧㄤˋ,image
之所以,104,ㄓ |ㄙㄨㄛˇ|ㄧˇ,the reason why N P
設備,103,ㄕㄜˋ|ㄅㄟˋ,equipment
移動,103,ㄧˊ|ㄉㄨㄥˋ,to move
暴力,103,ㄅㄠˋ|ㄌㄧˋ,violence
居住,103,ㄐㄩ |ㄓㄨˋ,to reside
克服,103,ㄎㄜˋ|ㄈㄨˊ,overcome
勢力,103,ㄕˋ|ㄌㄧˋ,power
始終,103,ㄕˇ|ㄓㄨㄥ ,from beginning to end
相互,103,ㄒㄧㄤ |ㄏㄨˋ,each other
預測,103,ㄩˋ|ㄘㄜˋ,to forecast
預防,103,ㄩˋ|ㄈㄤˊ,to prevent
對不起,102,ㄉㄨㄟˋ|ㄅㄨˋ|ㄑㄧˇ,sorry
比方說,102,ㄅㄧˇ|ㄈㄤ |ㄕㄨㄛ ,for example
採用,102,ㄘㄞˇ|ㄩㄥˋ,to adopt
完美,102,ㄨㄢˊ|ㄇㄟˇ,perfect
西元,102,ㄒㄧ |ㄩㄢˊ,Christian era
勇氣,102,ㄩㄥˇ|ㄑㄧˋ,courage
爆發,102,ㄅㄠˋ|ㄈㄚ ,to break out
損失,102,ㄙㄨㄣˇ|ㄕ ,loss
盤子,101,ㄆㄢˊ|ㄗ˙,plate
看出,101,ㄎㄢˋ|ㄔㄨ ,to make out
普遍,101,ㄆㄨˇ|ㄅㄧㄢˋ,universal
今日,101,ㄐㄧㄣ |ㄖˋ,today
女士,101,ㄋㄩˇ|ㄕˋ,lady
愉快,101,ㄩˊ|ㄎㄨㄞˋ,cheerful
宇宙,101,ㄩˇ|ㄓㄡˋ,universe
手機,100,ㄕㄡˇ|ㄐㄧ ,cell phone
鼻子,100,ㄅㄧˊ|ㄗ˙,nose
煩惱,100,ㄈㄢˊ|ㄋㄠˇ,to be worried
首都,100,ㄕㄡˇ|ㄉㄨ ,capital
青少年,100,ㄑㄧㄥ |ㄕㄠˋ|ㄋㄧㄢˊ,adolescent
部門,100,ㄅㄨˋ|ㄇㄣˊ,department
果然,100,ㄍㄨㄛˇ|ㄖㄢˊ,really
樂觀,100,ㄌㄜˋ|ㄍㄨㄢ ,optimistic
連續,100,ㄌㄧㄢˊ|ㄒㄩˋ,continuous
一時,100,ㄧ |ㄕˊ,a period of time
紛紛,100,ㄈㄣ |ㄈㄣ ,one after another
領袖,100,ㄌㄧㄥˇ|ㄒㄧㄡˋ,leader
取代,100,ㄑㄩˇ|ㄉㄞˋ,to replace
為何,100,ㄨㄟˋ|ㄏㄜˊ,why
便宜,99,ㄆㄧㄢˊ|ㄧˊ,cheap
高中,99,ㄍㄠ |ㄓㄨㄥ ,senior high school
故意,99,ㄍㄨˋ|ㄧˋ,deliberately
主任,99,ㄓㄨˇ|ㄖㄣˋ,director
鍋子,99,ㄍㄨㄛ |ㄗ˙,pot
大地,99,ㄉㄚˋ|ㄉㄧˋ,earth
抗議,99,ㄎㄤˋ|ㄧˋ,to protest
擴大,99,ㄎㄨㄛˋ|ㄉㄚˋ,to expand
內在,99,ㄋㄟˋ|ㄗㄞˋ,inner
猴子,98,ㄏㄡˊ|ㄗ˙,monkey
男性,98,ㄋㄢˊ|ㄒㄧㄥˋ,the male sex
自信,98,ㄗˋ|ㄒㄧㄣˋ,self-confidence
賺錢,98,ㄓㄨㄢˋ|ㄑㄧㄢˊ,to earn money
腳步,98,ㄐㄧㄠˇ|ㄅㄨˋ,footstep
晚餐,97,ㄨㄢˇ|ㄘㄢ ,dinner
下雨,97,ㄒㄧㄚˋ|ㄩˇ,to rain
地圖,97,ㄉㄧˋ|ㄊㄨˊ,map
舉辦,97,ㄐㄩˇ|ㄅㄢˋ,to conduct
隨便,97,ㄙㄨㄟˊ|ㄅㄧㄢˋ,as one wishes
形容,97,ㄒㄧㄥˊ|ㄖㄨㄥˊ,to describe
人際,97,ㄖㄣˊ|ㄐㄧˋ,human relationships
應用,97,ㄧㄥˋ|ㄩㄥˋ,to put to use
難過,96,ㄋㄢˊ|ㄍㄨㄛˋ,to be sad
生意,96,ㄕㄥ |ㄧˋ,business
決心,96,ㄐㄩㄝˊ|ㄒㄧㄣ ,determination
女子,96,ㄋㄩˇ|ㄗˇ,woman
指導,96,ㄓˇ|ㄉㄠˇ,to guide
澈底,96,ㄔㄜˋ|ㄉㄧˇ,
夥伴,96,ㄏㄨㄛˇ|ㄅㄢˋ,
農村,96,ㄋㄨㄥˊ|ㄘㄨㄣ ,rural area
聽見,95,ㄊㄧㄥ |ㄐㄧㄢˋ,to hear
命令,95,ㄇㄧㄥˋ|ㄌㄧㄥˋ,order
效率,95,ㄒㄧㄠˋ|ㄌㄩˋ,efficiency
學院,95,ㄒㄩㄝˊ|ㄩㄢˋ,college
採訪,95,ㄘㄞˇ|ㄈㄤˇ,to interview
皇后,95,ㄏㄨㄤˊ|ㄏㄡˋ,empress
集團,95,ㄐㄧˊ|ㄊㄨㄢˊ,group
聯盟,95,ㄌㄧㄢˊ|ㄇㄥˊ,alliance
敏感,95,ㄇㄧㄣˇ|ㄍㄢˇ,sensitive
人工,95,ㄖㄣˊ|ㄍㄨㄥ ,artificial
尋求,95,ㄒㄩㄣˊ|ㄑㄧㄡˊ,to seek
總理,95,ㄗㄨㄥˇ|ㄌㄧˇ,premier
白天,94,ㄅㄞˊ|ㄊㄧㄢ ,daytime
北部,94,ㄅㄟˇ|ㄅㄨˋ,northern part
保證,94,ㄅㄠˇ|ㄓㄥˋ,guarantee
公開,94,ㄍㄨㄥ |ㄎㄞ ,open
前進,94,ㄑㄧㄢˊ|ㄐㄧㄣˋ,to go forward
性格,94,ㄒㄧㄥˋ|ㄍㄜˊ,nature
暫時,94,ㄓㄢˋ|ㄕˊ,temporary
別的,93,ㄅㄧㄝˊ|ㄉㄜ˙,other
鄰居,93,ㄌㄧㄣˊ|ㄐㄩ ,neighbor
抱怨,93,ㄅㄠˋ|ㄩㄢˋ,to complain
滿意,93,ㄇㄢˇ|ㄧˋ,satisfied
家鄉,93,ㄐㄧㄚ |ㄒㄧㄤ ,hometown
請教,93,ㄑㄧㄥˇ|ㄐㄧㄠˋ,to ask for guidance
精彩,93,ㄐㄧㄥ |ㄘㄞˇ,wonderful
尾巴,93,ㄨㄟˇ|ㄅㄚ˙,tail
對抗,92,ㄉㄨㄟˋ|ㄎㄤˋ,to withstand
銷售,92,ㄒㄧㄠ |ㄕㄡˋ,to sell
形象,92,ㄒㄧㄥˊ|ㄒㄧㄤˋ,image
珍貴,92,ㄓㄣ |ㄍㄨㄟˋ,precious
念書,91,ㄋㄧㄢˋ|ㄕㄨ ,to study
鳳梨,91,ㄈㄥˋ|ㄌㄧˊ,pineapple
院子,91,ㄩㄢˋ|ㄗ˙,courtyard
相反,91,ㄒㄧㄤ |ㄈㄢˇ,opposite
鏡子,91,ㄐㄧㄥˋ|ㄗ˙,mirror
參考,91,ㄘㄢ |ㄎㄠˇ,consultation
度過,91,ㄉㄨˋ|ㄍㄨㄛˋ,to pass
收集,91,ㄕㄡ |ㄐㄧˊ,to gather
演出,91,ㄧㄢˇ|ㄔㄨ ,to act
帶領,91,ㄉㄞˋ|ㄌㄧㄥˇ,to guide
機率,91,ㄐㄧ |ㄌㄩˋ,probability
緊急,91,ㄐㄧㄣˇ|ㄐㄧˊ,urgent
人間,91,ㄖㄣˊ|ㄐㄧㄢ ,the human world
外界,91,ㄨㄞˋ|ㄐㄧㄝˋ,the outside world
效應,91,ㄒㄧㄠˋ|ㄧㄥˋ,effect
總共,90,ㄗㄨㄥˇ|ㄍㄨㄥˋ,altogether
愛情,90,ㄞˋ|ㄑㄧㄥˊ,romance
勇敢,90,ㄩㄥˇ|ㄍㄢˇ,brave
放鬆,90,ㄈㄤˋ|ㄙㄨㄥ ,to relax
加強,90,ㄐㄧㄚ |ㄑㄧㄤˊ,to reinforce
具體,90,ㄐㄩˋ|ㄊㄧˇ,concrete
特性,90,ㄊㄜˋ|ㄒㄧㄥˋ,property
負面,90,ㄈㄨˋ|ㄇㄧㄢˋ,negative
國會,90,ㄍㄨㄛˊ|ㄏㄨㄟˋ,Parliament
特定,90,ㄊㄜˋ|ㄉㄧㄥˋ,special
一致,90,ㄧ |ㄓˋ,consistent
轉變,90,ㄓㄨㄢˇ|ㄅㄧㄢˋ,to change
族群,90,ㄗㄨˊ|ㄑㄩㄣˊ,ethnic group
說出,89,ㄕㄨㄛ |ㄔㄨ ,to speak out
公共,89,ㄍㄨㄥ |ㄍㄨㄥˋ,public
道德,89,ㄉㄠˋ|ㄉㄜˊ,virtue
保留,89,ㄅㄠˇ|ㄌㄧㄡˊ,to keep
定義,89,ㄉㄧㄥˋ|ㄧˋ,definition
品種,89,ㄆㄧㄣˇ|ㄓㄨㄥˇ,breed
攝影,89,ㄕㄜˋ|ㄧㄥˇ,to take a photograph
探討,89,ㄊㄢˋ|ㄊㄠˇ,to investigate
原住民,89,ㄩㄢˊ|ㄓㄨˋ|ㄇㄧㄣˊ,indigenous peoples
跑步,88,ㄆㄠˇ|ㄅㄨˋ,to run
按照,88,ㄢˋ|ㄓㄠˋ,according to
職業,88,ㄓˊ|ㄧㄝˋ,occupation
天空,88,ㄊㄧㄢ |ㄎㄨㄥ ,sky
統一,88,ㄊㄨㄥˇ|ㄧ ,to unify
組合,88,ㄗㄨˇ|ㄏㄜˊ,to assemble
操作,88,ㄘㄠ |ㄗㄨㄛˋ,to work
足以,88,ㄗㄨˊ|ㄧˇ,sufficient to...
早餐,87,ㄗㄠˇ|ㄘㄢ ,breakfast
靠近,87,ㄎㄠˋ|ㄐㄧㄣˋ,to be close to
期望,87,ㄑㄧˊ|ㄨㄤˋ,to have expectations
整體,87,ㄓㄥˇ|ㄊㄧˇ,whole entity
大象,87,ㄉㄚˋ|ㄒㄧㄤˋ,elephant
下降,87,ㄒㄧㄚˋ|ㄐㄧㄤˋ,to decline
門口,86,ㄇㄣˊ|ㄎㄡˇ,doorway
常見,86,ㄔㄤˊ|ㄐㄧㄢˋ,commonly seen
話題,86,ㄏㄨㄚˋ|ㄊㄧˊ,subject
討厭,86,ㄊㄠˇ|ㄧㄢˋ,to dislike
教堂,86,ㄐㄧㄠˋ|ㄊㄤˊ,church
觀光,86,ㄍㄨㄢ |ㄍㄨㄤ ,to tour
對待,86,ㄉㄨㄟˋ|ㄉㄞˋ,to treat
發動,86,ㄈㄚ |ㄉㄨㄥˋ,to start
焦慮,86,ㄐㄧㄠ |ㄌㄩˋ,anxious
困擾,86,ㄎㄨㄣˋ|ㄖㄠˇ,to perplex
耳朵,85,ㄦˇ|ㄉㄨㄛ˙,ear
專心,85,ㄓㄨㄢ |ㄒㄧㄣ ,to concentrate on
差別,85,ㄔㄚ |ㄅㄧㄝˊ,difference
類型,85,ㄌㄟˋ|ㄒㄧㄥˊ,type
大師,85,ㄉㄚˋ|ㄕ ,great master
獨特,85,ㄉㄨˊ|ㄊㄜˋ,unique
奶奶,84,ㄋㄞˇ|ㄋㄞ˙,grandmother
幸運,84,ㄒㄧㄥˋ|ㄩㄣˋ,fortunate
自動,84,ㄗˋ|ㄉㄨㄥˋ,automatic
人才,84,ㄖㄣˊ|ㄘㄞˊ,talent
形狀,84,ㄒㄧㄥˊ|ㄓㄨㄤˋ,form
周圍,84,ㄓㄡ |ㄨㄟˊ,environs
教練,84,ㄐㄧㄠˋ|ㄌㄧㄢˋ,instructor
角落,84,ㄐㄧㄠˇ|ㄌㄨㄛˋ,nook
專注,84,ㄓㄨㄢ |ㄓㄨˋ,to focus
祖先,84,ㄗㄨˇ|ㄒㄧㄢ ,ancestors
筷子,83,ㄎㄨㄞˋ|ㄗ˙,chopsticks
午餐,83,ㄨˇ|ㄘㄢ ,lunch
放心,83,ㄈㄤˋ|ㄒㄧㄣ ,to feel relieved
翻譯,83,ㄈㄢ |ㄧˋ,to translate
購買,83,ㄍㄡˋ|ㄇㄞˇ,to purchase
據說,83,ㄐㄩˋ|ㄕㄨㄛ ,it is said that
平靜,83,ㄆㄧㄥˊ|ㄐㄧㄥˋ,tranquil
自殺,83,ㄗˋ|ㄕㄚ ,to kill oneself
重建,83,ㄔㄨㄥˊ|ㄐㄧㄢˋ,to rebuild
地形,83,ㄉㄧˋ|ㄒㄧㄥˊ,topography
過世,83,ㄍㄨㄛˋ|ㄕˋ,to die
決策,83,ㄐㄩㄝˊ|ㄘㄜˋ,strategic decision
困境,83,ㄎㄨㄣˋ|ㄐㄧㄥˋ,predicament
談話,83,ㄊㄢˊ|ㄏㄨㄚˋ,to talk
萬一,83,ㄨㄢˋ|ㄧ ,just in case
最終,83,ㄗㄨㄟˋ|ㄓㄨㄥ ,final
計算,82,ㄐㄧˋ|ㄙㄨㄢˋ,to count
除非,82,ㄔㄨˊ|ㄈㄟ ,only if
黑暗,82,ㄏㄟ |ㄢˋ,dark
貿易,82,ㄇㄠˋ|ㄧˋ,trade
一向,82,ㄧ |ㄒㄧㄤˋ,always
產量,82,ㄔㄢˇ|ㄌㄧㄤˋ,output
考驗,82,ㄎㄠˇ|ㄧㄢˋ,to test
養成,82,ㄧㄤˇ|ㄔㄥˊ,to cultivate
開車,81,ㄎㄞ |ㄔㄜ ,to drive
有名,81,ㄧㄡˇ|ㄇㄧㄥˊ,famous
參觀,81,ㄘㄢ |ㄍㄨㄢ ,to look around
多數,81,ㄉㄨㄛ |ㄕㄨˋ,majority
旅遊,81,ㄌㄩˇ|ㄧㄡˊ,trip
拜訪,81,ㄅㄞˋ|ㄈㄤˇ,to pay a visit
成人,81,ㄔㄥˊ|ㄖㄣˊ,to reach adulthood
各自,81,ㄍㄜˋ|ㄗˋ,each
難得,81,ㄋㄢˊ|ㄉㄜˊ,seldom
若是,81,ㄖㄨㄛˋ|ㄕˋ,if
笑容,81,ㄒㄧㄠˋ|ㄖㄨㄥˊ,smile
打擊,81,ㄉㄚˇ|ㄐㄧˊ,to hit
核心,81,ㄏㄜˊ|ㄒㄧㄣ ,core
黃金,81,ㄏㄨㄤˊ|ㄐㄧㄣ ,gold
驚人,81,ㄐㄧㄥ |ㄖㄣˊ,astonishing
人格,81,ㄖㄣˊ|ㄍㄜˊ,personality
突破,81,ㄊㄨˊ|ㄆㄛˋ,to break through
選舉,81,ㄒㄩㄢˇ|ㄐㄩˇ,to elect
眼神,81,ㄧㄢˇ|ㄕㄣˊ,meaningful glance
異常,81,ㄧˋ|ㄔㄤˊ,unusual
眾人,81,ㄓㄨㄥˋ|ㄖㄣˊ,everyone
腳踏車,80,ㄐㄧㄠˇ|ㄊㄚˋ|ㄔㄜ ,bicycle
香蕉,80,ㄒㄧㄤ |ㄐㄧㄠ ,banana
安靜,80,ㄢ |ㄐㄧㄥˋ,quiet
玻璃,80,ㄅㄛ |ㄌㄧˊ,glass
疼痛,80,ㄊㄥˊ|ㄊㄨㄥˋ,pain
近年,80,ㄐㄧㄣˋ|ㄋㄧㄢˊ,recent year
新台幣,80,ㄒㄧㄣ |ㄊㄞˊ|ㄅㄧˋ,New Taiwan dollar
當天,80,ㄉㄤˋ|ㄊㄧㄢ ,the same day
夫婦,80,ㄈㄨ |ㄈㄨˋ,a  couple
古代,80,ㄍㄨˇ|ㄉㄞˋ,ancient times
回頭,80,ㄏㄨㄟˊ|ㄊㄡˊ,to turn round
樂趣,80,ㄌㄜˋ|ㄑㄩˋ,delight
婆婆,80,ㄆㄛˊ|ㄆㄛ˙,husband's mother
把握,80,ㄅㄚˇ|ㄨㄛˋ,to grasp
憤怒,80,ㄈㄣˋ|ㄋㄨˋ,angry
明確,80,ㄇㄧㄥˊ|ㄑㄩㄝˋ,clear-cut
手段,80,ㄕㄡˇ|ㄉㄨㄢˋ,method
拿出,79,ㄋㄚˊ|ㄔㄨ ,to take out
茶葉,79,ㄔㄚˊ|ㄧㄝˋ,tea
合理,79,ㄏㄜˊ|ㄌㄧˇ,rational
詳細,79,ㄒㄧㄤˊ|ㄒㄧˋ,detailed
自在,79,ㄗˋ|ㄗㄞˋ,comfortable
安慰,79,ㄢ |ㄨㄟˋ,to comfort
補充,79,ㄅㄨˇ|ㄔㄨㄥ ,to replenish
動機,79,ㄉㄨㄥˋ|ㄐㄧ ,motive
公主,79,ㄍㄨㄥ |ㄓㄨˇ,princess
設立,79,ㄕㄜˋ|ㄌㄧˋ,to set up
依舊,79,ㄧ |ㄐㄧㄡˋ,as before
重要性,79,ㄓㄨㄥˋ|ㄧㄠˋ|ㄒㄧㄥˋ,importance
帽子,78,ㄇㄠˋ|ㄗ˙,hat
有用,78,ㄧㄡˇ|ㄩㄥˋ,useful
用力,78,ㄩㄥˋ|ㄌㄧˋ,to exert oneself
研究所,78,ㄧㄢˊ|ㄐㄧㄡˋ|ㄙㄨㄛˇ,research institute
電池,78,ㄉㄧㄢˋ|ㄔˊ,battery
倒是,78,ㄉㄠˋ|ㄕˋ,actually
金錢,78,ㄐㄧㄣ |ㄑㄧㄢˊ,money
童年,78,ㄊㄨㄥˊ|ㄋㄧㄢˊ,childhood
寫作,78,ㄒㄧㄝˇ|ㄗㄨㄛˋ,to write
包裝,78,ㄅㄠ |ㄓㄨㄤ ,to pack
步驟,78,ㄅㄨˋ|ㄗㄡˋ,procedure
測試,78,ㄘㄜˋ|ㄕˋ,to test
超越,78,ㄔㄠ |ㄩㄝˋ,to surpass
分類,78,ㄈㄣ |ㄌㄟˋ,to classify
供應,78,ㄍㄨㄥ |ㄧㄥˋ,to supply
古老,78,ㄍㄨˇ|ㄌㄠˇ,ancient
聯合,78,ㄌㄧㄢˊ|ㄏㄜˊ,to combine
神祕,78,ㄕㄣˊ|ㄇㄧˋ,mysterious
數據,78,ㄕㄨˋ|ㄐㄩˋ,data
細菌,78,ㄒㄧˋ|ㄐㄩㄣˋ,bacterium
依賴,78,ㄧ |ㄌㄞˋ,to depend on
見面,77,ㄐㄧㄢˋ|ㄇㄧㄢˋ,to meet
國中,77,ㄍㄨㄛˊ|ㄓㄨㄥ ,junior high school
趕緊,77,ㄍㄢˇ|ㄐㄧㄣˇ,hurriedly
忽略,77,ㄏㄨ |ㄌㄩㄝˋ,to neglect
少年,77,ㄕㄠˋ|ㄋㄧㄢˊ,early youth
動力,77,ㄉㄨㄥˋ|ㄌㄧˋ,motive power
建設,77,ㄐㄧㄢˋ|ㄕㄜˋ,to build
臨時,77,ㄌㄧㄣˊ|ㄕˊ,as the time draws near
視覺,77,ㄕˋ|ㄐㄩㄝˊ,sight
抓住,77,ㄓㄨㄚ |ㄓㄨˋ,to grab hold of
外國,76,ㄨㄞˋ|ㄍㄨㄛˊ,foreign country
工人,76,ㄍㄨㄥ |ㄖㄣˊ,worker
普通,76,ㄆㄨˇ|ㄊㄨㄥ ,common
屋頂,76,ㄨ |ㄉㄧㄥˇ,roof
交換,76,ㄐㄧㄠ |ㄏㄨㄢˋ,to exchange
公平,76,ㄍㄨㄥ |ㄆㄧㄥˊ,fair
交流,76,ㄐㄧㄠ |ㄌㄧㄡˊ,to exchange
強大,76,ㄑㄧㄤˊ|ㄉㄚˋ,large
失望,76,ㄕ |ㄨㄤˋ,disappointed
一帶,76,ㄧ |ㄉㄞˋ,region
拜託,76,ㄅㄞˋ|ㄊㄨㄛ ,please!
國民,76,ㄍㄨㄛˊ|ㄇㄧㄣˊ,nationals
焦點,76,ㄐㄧㄠ |ㄉㄧㄢˇ,focal point
料理,76,ㄌㄧㄠˋ|ㄌㄧˇ,to arrange
無數,76,ㄨˊ|ㄕㄨˋ,countless
研發,76,ㄧㄢˊ|ㄈㄚ ,to develop
慾望,76,ㄩˋ|ㄨㄤˋ,desire
圖書館,75,ㄊㄨˊ|ㄕㄨ |ㄍㄨㄢˇ,library
公路,75,ㄍㄨㄥ |ㄌㄨˋ,highway
牌子,75,ㄆㄞˊ|ㄗ˙,sign
地理,75,ㄉㄧˋ|ㄌㄧˇ,geography
說不定,75,ㄕㄨㄛ |ㄅㄨˋ|ㄉㄧㄥˋ,can't say for sure
四處,75,ㄙˋ|ㄔㄨˋ,all over the place
必然,75,ㄅㄧˋ|ㄖㄢˊ,inevitable
行業,75,ㄏㄤˊ|ㄧㄝˋ,trade
街頭,75,ㄐㄧㄝ |ㄊㄡˊ,street
金融,75,ㄐㄧㄣ |ㄖㄨㄥˊ,banking
經由,75,ㄐㄧㄥ |ㄧㄡˊ,via
聚集,75,ㄐㄩˋ|ㄐㄧˊ,to assemble
理性,75,ㄌㄧˇ|ㄒㄧㄥˋ,reason
神奇,75,ㄕㄣˊ|ㄑㄧˊ,magical
手臂,75,ㄕㄡˇ|ㄅㄧˋ,arm
災害,75,ㄗㄞ |ㄏㄞˋ,calamity
中文,74,ㄓㄨㄥ |ㄨㄣˊ,Chinese language
阿姨,74,ㄚ |ㄧˊ,aunt
旅館,74,ㄌㄩˇ|ㄍㄨㄢˇ,hotel
博物館,74,ㄅㄛˊ|ㄨˋ|ㄍㄨㄢˇ,museum
典型,74,ㄉㄧㄢˇ|ㄒㄧㄥˊ,model
後果,74,ㄏㄡˋ|ㄍㄨㄛˇ,consequences
一再,74,ㄧ |ㄗㄞˋ,repeatedly
哲學,74,ㄓㄜˊ|ㄒㄩㄝˊ,philosophy
安心,74,ㄢ |ㄒㄧㄣ ,at ease
矛盾,74,ㄇㄠˊ|ㄉㄨㄣˋ,contradiction
推出,74,ㄊㄨㄟ |ㄔㄨ ,to push out
王子,74,ㄨㄤˊ|ㄗˇ,prince
小組,74,ㄒㄧㄠˇ|ㄗㄨˇ,group
原始,74,ㄩㄢˊ|ㄕˇ,first
箱子,73,ㄒㄧㄤ |ㄗ˙,box
規則,73,ㄍㄨㄟ |ㄗㄜˊ,rule
平安,73,ㄆㄧㄥˊ|ㄢ ,safe and sound
氣象,73,ㄑㄧˋ|ㄒㄧㄤˋ,meteorological feature
眼光,73,ㄧㄢˇ|ㄍㄨㄤ ,gaze
傢伙,73,ㄐㄧㄚ |ㄏㄨㄛ˙,
露出,73,ㄌㄡˋ|ㄔㄨ ,to expose
人心,73,ㄖㄣˊ|ㄒㄧㄣ ,popular feeling
沙漠,73,ㄕㄚ |ㄇㄛˋ,desert
身心,73,ㄕㄣ |ㄒㄧㄣ ,body and mind
生理,73,ㄕㄥ |ㄌㄧˇ,physiology
士兵,73,ㄕˋ|ㄅㄧㄥ ,soldier
豆子,72,ㄉㄡˋ|ㄗ˙,bean
路線,72,ㄌㄨˋ|ㄒㄧㄢˋ,itinerary
申請,72,ㄕㄣ |ㄑㄧㄥˇ,to apply for sth
色彩,72,ㄙㄜˋ|ㄘㄞˇ,tint
在乎,72,ㄗㄞˋ|ㄏㄨ ,to rest with
估計,72,ㄍㄨ |ㄐㄧˋ,to estimate
密切,72,ㄇㄧˋ|ㄑㄧㄝˋ,close
默默,72,ㄇㄛˋ|ㄇㄛˋ,in silence
模樣,72,ㄇㄛˊ|ㄧㄤˋ,look
石油,72,ㄕˊ|ㄧㄡˊ,oil
維護,72,ㄨㄟˊ|ㄏㄨˋ,to defend
依照,72,ㄧ |ㄓㄠˋ,according to
中午,71,ㄓㄨㄥ |ㄨˇ,noon
東方,71,ㄉㄨㄥ |ㄈㄤ ,east
孫子,71,ㄙㄨㄣ |ㄗ˙,grandson
激烈,71,ㄐㄧ |ㄌㄧㄝˋ,intense
結論,71,ㄐㄧㄝˊ|ㄌㄨㄣˋ,conclusion
論文,71,ㄌㄨㄣˋ|ㄨㄣˊ,paper
體重,71,ㄊㄧˇ|ㄓㄨㄥˋ,body weight
教會,71,ㄐㄧㄠˋ|ㄏㄨㄟˋ,Christian church
警告,71,ㄐㄧㄥˇ|ㄍㄠˋ,to warn
具備,71,ㄐㄩˋ|ㄅㄟˋ,to possess
忙碌,71,ㄇㄤˊ|ㄌㄨˋ,busy
媳婦,71,ㄒㄧˊ|ㄈㄨˋ,daughter-in-law
喜悅,71,ㄒㄧˇ|ㄩㄝˋ,happy
番茄,70,ㄈㄢ |ㄑㄧㄝˊ,tomato
校園,70,ㄒㄧㄠˋ|ㄩㄢˊ,campus
拜拜,70,ㄅㄞˋ|ㄅㄞˋ,to pay one's respects
花園,70,ㄏㄨㄚ |ㄩㄢˊ,garden
導演,70,ㄉㄠˇ|ㄧㄢˇ,to direct
鐵路,70,ㄊㄧㄝˇ|ㄌㄨˋ,railroad
體力,70,ㄊㄧˇ|ㄌㄧˋ,physical strength
傳來,70,ㄔㄨㄢˊ|ㄌㄞˊ,to come through
耐心,70,ㄋㄞˋ|ㄒㄧㄣ ,to be patient
勝利,70,ㄕㄥˋ|ㄌㄧˋ,victory
四周,70,ㄙˋ|ㄓㄡ ,all around
案例,70,ㄢˋ|ㄌㄧˋ,case
爆炸,70,ㄅㄠˋ|ㄓㄚˋ,explosion
禁止,70,ㄐㄧㄣˋ|ㄓˇ,to prohibit
邏輯,70,ㄌㄨㄛˊ|ㄐㄧˊ,logic
確認,70,ㄑㄩㄝˋ|ㄖㄣˋ,to confirm
上下,70,ㄕㄤˋ|ㄒㄧㄚˋ,up and down
說服,70,ㄕㄨㄟˋ|ㄈㄨˊ,to persuade
特徵,70,ㄊㄜˋ|ㄓㄥ ,characteristic
委員,70,ㄨㄟˇ|ㄩㄢˊ,committee member
學術,70,ㄒㄩㄝˊ|ㄕㄨˋ,learning
咱們,70,ㄗㄢˊ|ㄇㄣ˙,we or us  spoken to)
遭遇,70,ㄗㄠ |ㄩˋ,to meet with
不好意思,69,ㄅㄨˋ|ㄏㄠˇ|ㄧˋ|ㄙ˙,to feel embarrassed
大樓,69,ㄉㄚˋ|ㄌㄡˊ,building
盒子,69,ㄏㄜˊ|ㄗ˙,box
無聊,69,ㄨˊ|ㄌㄧㄠˊ,boring
多半,69,ㄉㄨㄛ |ㄅㄢˋ,most
費用,69,ㄈㄟˋ|ㄩㄥˋ,cost
改造,69,ㄍㄞˇ|ㄗㄠˋ,to transform
火山,69,ㄏㄨㄛˇ|ㄕㄢ ,volcano
家屬,69,ㄐㄧㄚ |ㄕㄨˇ,family member
人性,69,ㄖㄣˊ|ㄒㄧㄥˋ,human nature
失業,69,ㄕ |ㄧㄝˋ,unemployment
水分,69,ㄕㄨㄟˇ|ㄈㄣˋ,moisture content
消費,69,ㄒㄧㄠ |ㄈㄟˋ,to consume
在意,69,ㄗㄞˋ|ㄧˋ,to care about
證實,69,ㄓㄥˋ|ㄕˊ,to confirm
總之,69,ㄗㄨㄥˇ|ㄓ ,in a word
吵架,68,ㄔㄠˇ|ㄐㄧㄚˋ,to quarrel
推薦,68,ㄊㄨㄟ |ㄐㄧㄢˋ,to recommend
權利,68,ㄑㄩㄢˊ|ㄌㄧˋ,right
活力,68,ㄏㄨㄛˊ|ㄌㄧˋ,energy
名稱,68,ㄇㄧㄥˊ|ㄔㄥ ,name
天生,68,ㄊㄧㄢ |ㄕㄥ ,nature
學問,68,ㄒㄩㄝˊ|ㄨㄣˋ,learning
預期,68,ㄩˋ|ㄑㄧˊ,to expect
發覺,68,ㄈㄚ |ㄐㄩㄝˊ,to become aware
駕駛,68,ㄐㄧㄚˋ|ㄕˇ,to pilot
階級,68,ㄐㄧㄝ |ㄐㄧˊ,class
師父,68,ㄕ |ㄈㄨ˙,used for 師傅|师傅
外交,68,ㄨㄞˋ|ㄐㄧㄠ ,diplomacy
血液,68,ㄒㄧㄝˇ|ㄧㄝˋ,blood
優秀,68,ㄧㄡ |ㄒㄧㄡˋ,outstanding
原料,68,ㄩㄢˊ|ㄌㄧㄠˋ,raw material
爭取,68,ㄓㄥ |ㄑㄩˇ,to fight for
飲料,67,ㄧㄣˇ|ㄌㄧㄠˋ,drink
來不及,67,ㄌㄞˊ|ㄅㄨˋ|ㄐㄧˊ,it's too late
喜愛,67,ㄒㄧˇ|ㄞˋ,to like
親戚,67,ㄑㄧㄣ |ㄑㄧ ,a relative
紀念,67,ㄐㄧˋ|ㄋㄧㄢˋ,to commemorate
玉米,67,ㄩˋ|ㄇㄧˇ,corn
地板,67,ㄉㄧˋ|ㄅㄢˇ,floor
業務,67,ㄧㄝˋ|ㄨˋ,business
沉默,67,ㄔㄣˊ|ㄇㄛˋ,taciturn
傳播,67,ㄔㄨㄢˊ|ㄅㄛˋ,to disseminate
得知,67,ㄉㄜˊ|ㄓ ,to find out
防止,67,ㄈㄤˊ|ㄓˇ,to prevent
歲月,67,ㄙㄨㄟˋ|ㄩㄝˋ,years
無限,67,ㄨˊ|ㄒㄧㄢˋ,unlimited
資金,67,ㄗ |ㄐㄧㄣ ,funds
大門,66,ㄉㄚˋ|ㄇㄣˊ,entrance
蘋果,66,ㄆㄧㄥˊ|ㄍㄨㄛˇ,apple
畫家,66,ㄏㄨㄚˋ|ㄐㄧㄚ ,painter
樹木,66,ㄕㄨˋ|ㄇㄨˋ,tree
對手,66,ㄉㄨㄟˋ|ㄕㄡˇ,opponent
離婚,66,ㄌㄧˊ|ㄏㄨㄣ ,to divorce
優點,66,ㄧㄡ |ㄉㄧㄢˇ,merit
承諾,66,ㄔㄥˊ|ㄋㄨㄛˋ,to promise
道歉,66,ㄉㄠˋ|ㄑㄧㄢˋ,to apologize
反抗,66,ㄈㄢˇ|ㄎㄤˋ,to resist
輔導,66,ㄈㄨˇ|ㄉㄠˇ,to give guidance
模型,66,ㄇㄛˊ|ㄒㄧㄥˊ,model
平原,66,ㄆㄧㄥˊ|ㄩㄢˊ,field
手工,66,ㄕㄡˇ|ㄍㄨㄥ ,handwork
心臟,66,ㄒㄧㄣ |ㄗㄤˋ,heart
種族,66,ㄓㄨㄥˇ|ㄗㄨˊ,race
走廊,66,ㄗㄡˇ|ㄌㄤˊ,corridor
飯店,65,ㄈㄢˋ|ㄉㄧㄢˋ,hotel
客廳,65,ㄎㄜˋ|ㄊㄧㄥ ,living room
鋼琴,65,ㄍㄤ |ㄑㄧㄣˊ,piano
律師,65,ㄌㄩˋ|ㄕ ,lawyer
測驗,65,ㄘㄜˋ|ㄧㄢˋ,test
中年,65,ㄓㄨㄥ |ㄋㄧㄢˊ,middle age
廠商,65,ㄔㄤˇ|ㄕㄤ ,manufacturer
地瓜,65,ㄉㄧˋ|ㄍㄨㄚ ,sweet potato
堅定,65,ㄐㄧㄢ |ㄉㄧㄥˋ,firm
驕傲,65,ㄐㄧㄠ |ㄠˋ,pride
考量,65,ㄎㄠˇ|ㄌㄧㄤˊ,to consider
示範,65,ㄕˋ|ㄈㄢˋ,to demonstrate
守護,65,ㄕㄡˇ|ㄏㄨˋ,to guard
書籍,65,ㄕㄨ |ㄐㄧˊ,books
脫離,65,ㄊㄨㄛ |ㄌㄧˊ,to break away from
項目,65,ㄒㄧㄤˋ|ㄇㄨˋ,item
選手,65,ㄒㄩㄢˇ|ㄕㄡˇ,athlete
允許,65,ㄩㄣˇ|ㄒㄩˇ,to permit
讚美,65,ㄗㄢˋ|ㄇㄟˇ,to admire
知名,65,ㄓ |ㄇㄧㄥˊ,well-known
唱歌,64,ㄔㄤˋ|ㄍㄜ ,to sing a song
從前,64,ㄘㄨㄥˊ|ㄑㄧㄢˊ,formerly
護士,64,ㄏㄨˋ|ㄕˋ,nurse
打工,64,ㄉㄚˇ|ㄍㄨㄥ ,to work a temporary or
題目,64,ㄊㄧˊ|ㄇㄨˋ,topic
要不然,64,ㄧㄠˋ|ㄅㄨˋ|ㄖㄢˊ,otherwise
免費,64,ㄇㄧㄢˇ|ㄈㄟˋ,free
空中,64,ㄎㄨㄥ |ㄓㄨㄥ ,in the sky
難怪,64,ㄋㄢˊ|ㄍㄨㄞˋ,no wonder
男子,64,ㄋㄢˊ|ㄗˇ,a man
腦袋,64,ㄋㄠˇ|ㄉㄞˋ,head
最初,64,ㄗㄨㄟˋ|ㄔㄨ ,first
沉重,64,ㄔㄣˊ|ㄓㄨㄥˋ,heavy
打破,64,ㄉㄚˇ|ㄆㄛˋ,to break
蝴蝶,64,ㄏㄨˊ|ㄉㄧㄝˊ,butterfly
勉強,64,ㄇㄧㄢˇ|ㄑㄧㄤˇ,to do with difficulty
明明,64,ㄇㄧㄥˊ|ㄇㄧㄥˊ,obviously
模仿,64,ㄇㄛˊ|ㄈㄤˇ,to imitate
情節,64,ㄑㄧㄥˊ|ㄐㄧㄝˊ,circumstances
上述,64,ㄕㄤˋ|ㄕㄨˋ,aforementioned
時光,64,ㄕˊ|ㄍㄨㄤ ,time
延續,64,ㄧㄢˊ|ㄒㄩˋ,to continue
牛奶,63,ㄋㄧㄡˊ|ㄋㄞˇ,milk
出口,63,ㄔㄨ |ㄎㄡˇ,exit
月亮,63,ㄩㄝˋ|ㄌㄧㄤˋ,moon
素食,63,ㄙㄨˋ|ㄕˊ,vegetarian food
不見得,63,ㄅㄨˋ|ㄐㄧㄢˋ|ㄉㄜ˙,not necessarily
力氣,63,ㄌㄧˋ|ㄑㄧˋ,strength
一陣子,63,ㄧ |ㄓㄣˋ|ㄗ˙,a while
悲傷,63,ㄅㄟ |ㄕㄤ ,sad
建造,63,ㄐㄧㄢˋ|ㄗㄠˋ,to construct
聯繫,63,ㄌㄧㄢˊ|ㄒㄧˋ,connection
前後,63,ㄑㄧㄢˊ|ㄏㄡˋ,around
熱帶,63,ㄖㄜˋ|ㄉㄞˋ,the tropics
師傅,63,ㄕ |ㄈㄨˋ,master
太平洋,63,ㄊㄞˋ|ㄆㄧㄥˊ|ㄧㄤˊ,Pacific Ocean
遺憾,63,ㄧˊ|ㄏㄢˋ,regret
一連串,63,ㄧ |ㄌㄧㄢˊ|ㄔㄨㄢˋ,a succession of
以往,63,ㄧˇ|ㄨㄤˇ,in the past
滋味,63,ㄗ |ㄨㄟˋ,taste
鄉下,62,ㄒㄧㄤ |ㄒㄧㄚˋ,countryside
演員,62,ㄧㄢˇ|ㄩㄢˊ,actor or actress
超級,62,ㄔㄠ |ㄐㄧˊ,super-
平等,62,ㄆㄧㄥˊ|ㄉㄥˇ,equal
傷心,62,ㄕㄤ |ㄒㄧㄣ ,to grieve
出身,62,ㄔㄨ |ㄕㄣ ,to be born of
代價,62,ㄉㄞˋ|ㄐㄧㄚˋ,price
動手,62,ㄉㄨㄥˋ|ㄕㄡˇ,to set about
反省,62,ㄈㄢˇ|ㄒㄧㄥˇ,to question oneself
港口,62,ㄍㄤˇ|ㄎㄡˇ,port
混亂,62,ㄏㄨㄣˋ|ㄌㄨㄢˋ,confusion
經費,62,ㄐㄧㄥ |ㄈㄟˋ,funds
目光,62,ㄇㄨˋ|ㄍㄨㄤ ,gaze
收穫,62,ㄕㄡ |ㄏㄨㄛˋ,to harvest
通通,62,ㄊㄨㄥ |ㄊㄨㄥ ,all
溫柔,62,ㄨㄣ |ㄖㄡˊ,gentle and soft
先前,62,ㄒㄧㄢ |ㄑㄧㄢˊ,before
嚴肅,62,ㄧㄢˊ|ㄙㄨˋ,solemn
真相,62,ㄓㄣ |ㄒㄧㄤˋ,the truth about sth
姿勢,62,ㄗ |ㄕˋ,posture
尊敬,62,ㄗㄨㄣ |ㄐㄧㄥˋ,to respect
感冒,61,ㄍㄢˇ|ㄇㄠˋ,to catch cold
開玩笑,61,ㄎㄞ |ㄨㄢˊ|ㄒㄧㄠˋ,to play a joke
聯絡,61,ㄌㄧㄢˊ|ㄌㄨㄛˋ,to get in touch with
犯罪,61,ㄈㄢˋ|ㄗㄨㄟˋ,to commit a crime
反映,61,ㄈㄢˇ|ㄧㄥˋ,to mirror
干擾,61,ㄍㄢ |ㄖㄠˇ,to disturb
繼承,61,ㄐㄧˋ|ㄔㄥˊ,to inherit
景象,61,ㄐㄧㄥˇ|ㄒㄧㄤˋ,scene
陸續,61,ㄌㄨˋ|ㄒㄩˋ,in turn
群眾,61,ㄑㄩㄣˊ|ㄓㄨㄥˋ,mass
忍受,61,ㄖㄣˇ|ㄕㄡˋ,to bear
軟體,61,ㄖㄨㄢˇ|ㄊㄧˇ,software
彈性,61,ㄊㄢˊ|ㄒㄧㄥˋ,flexibility
舞蹈,61,ㄨˇ|ㄉㄠˋ,dance
下令,61,ㄒㄧㄚˋ|ㄌㄧㄥˋ,to give an order
應付,61,ㄧㄥ |ㄈㄨˋ,to deal with
擁抱,61,ㄩㄥˇ|ㄅㄠˋ,to embrace
長輩,61,ㄓㄤˇ|ㄅㄟˋ,one's elders
阻止,61,ㄗㄨˇ|ㄓˇ,to prevent
生日,60,ㄕㄥ |ㄖˋ,birthday
風景,60,ㄈㄥ |ㄐㄧㄥˇ,scenery
機場,60,ㄐㄧ |ㄔㄤˇ,airport
廁所,60,ㄘㄜˋ|ㄙㄨㄛˇ,toilet
平時,60,ㄆㄧㄥˊ|ㄕˊ,ordinarily
種類,60,ㄓㄨㄥˇ|ㄌㄟˋ,kind
本人,60,ㄅㄣˇ|ㄖㄣˊ,me
浪漫,60,ㄌㄤˋ|ㄇㄢˋ,romantic
木頭,60,ㄇㄨˋ|ㄊㄡ˙,slow-witted
主意,60,ㄓㄨˇ|ㄧˋ,plan
寶貝,60,ㄅㄠˇ|ㄅㄟˋ,treasured object
北極,60,ㄅㄟˇ|ㄐㄧˊ,the North Pole
創業,60,ㄔㄨㄤˋ|ㄧㄝˋ,to start a major task
構成,60,ㄍㄡˋ|ㄔㄥˊ,to constitute
鏡頭,60,ㄐㄧㄥˋ|ㄊㄡˊ,camera lens
拍攝,60,ㄆㄞ |ㄕㄜˋ,to take
全面,60,ㄑㄩㄢˊ|ㄇㄧㄢˋ,all-around
腎臟,60,ㄕㄣˋ|ㄗㄤˋ,kidney
舒適,60,ㄕㄨ |ㄕˋ,cozy
物理,60,ㄨˋ|ㄌㄧˇ,physics
迎接,60,ㄧㄥˊ|ㄐㄧㄝ ,to welcome
助理,60,ㄓㄨˋ|ㄌㄧˇ,assistant
資產,60,ㄗ |ㄔㄢˇ,property
中學,59,ㄓㄨㄥ |ㄒㄩㄝˊ,middle school
氣溫,59,ㄑㄧˋ|ㄨㄣ ,air temperature
脖子,59,ㄅㄛˊ|ㄗ˙,neck
點頭,59,ㄉㄧㄢˇ|ㄊㄡˊ,to nod
缺點,59,ㄑㄩㄝ |ㄉㄧㄢˇ,weak point
材質,59,ㄘㄞˊ|ㄓˊ,texture of timber
穿著,59,ㄔㄨㄢ |ㄓㄨㄛˊ,attire
大會,59,ㄉㄚˋ|ㄏㄨㄟˋ,general assembly
乾脆,59,ㄍㄢ |ㄘㄨㄟˋ,candid
廣場,59,ㄍㄨㄤˇ|ㄔㄤˇ,public square
歡喜,59,ㄏㄨㄢ |ㄒㄧˇ,happy
頭腦,59,ㄊㄡˊ|ㄋㄠˇ,brains
憂鬱,59,ㄧㄡ |ㄩˋ,sullen
預計,59,ㄩˋ|ㄐㄧˋ,to forecast
糟糕,59,ㄗㄠ |ㄍㄠ ,too bad
掙扎,59,ㄓㄥ |ㄓㄚˊ,to struggle
重量,59,ㄓㄨㄥˋ|ㄌㄧㄤˋ,weight
追蹤,59,ㄓㄨㄟ |ㄗㄨㄥ ,to follow a trail
起床,58,ㄑㄧˇ|ㄔㄨㄤˊ,to get up
過年,58,ㄍㄨㄛˋ|ㄋㄧㄢˊ,to spend the Lunar New
熱鬧,58,ㄖㄜˋ|ㄋㄠˋ,lively
夜晚,58,ㄧㄝˋ|ㄨㄢˇ,night
進口,58,ㄐㄧㄣˋ|ㄎㄡˇ,to import
故鄉,58,ㄍㄨˋ|ㄒㄧㄤ ,home
文件,58,ㄨㄣˊ|ㄐㄧㄢˋ,document
軍人,58,ㄐㄩㄣ |ㄖㄣˊ,serviceman
冷靜,58,ㄌㄥˇ|ㄐㄧㄥˋ,calm
蜜蜂,58,ㄇㄧˋ|ㄈㄥ ,bee
確保,58,ㄑㄩㄝˋ|ㄅㄠˇ,to ensure
世代,58,ㄕˋ|ㄉㄞˋ,for many generations
率領,58,ㄕㄨㄞˋ|ㄌㄧㄥˇ,to lead
孝順,58,ㄒㄧㄠˋ|ㄕㄨㄣˋ,filial
詢問,58,ㄒㄩㄣˊ|ㄨㄣˋ,to inquire
主持,58,ㄓㄨˇ|ㄔˊ,to take charge of
轉身,58,ㄓㄨㄢˇ|ㄕㄣ ,to turn round
洗澡,57,ㄒㄧˇ|ㄗㄠˇ,to take a bath
葡萄,57,ㄆㄨˊ|ㄊㄠˊ,grape
房屋,57,ㄈㄤˊ|ㄨ ,house
水準,57,ㄕㄨㄟˇ|ㄓㄨㄣˇ,level
脾氣,57,ㄆㄧˊ|ㄑㄧˋ,character
親人,57,ㄑㄧㄣ |ㄖㄣˊ,one's close relatives
安定,57,ㄢ |ㄉㄧㄥˋ,stable
不滿,57,ㄅㄨˋ|ㄇㄢˇ,resentful
管道,57,ㄍㄨㄢˇ|ㄉㄠˋ,tubing
老大,57,ㄌㄠˇ|ㄉㄚˋ,old age
泥土,57,ㄋㄧˊ|ㄊㄨˇ,earth
啟動,57,ㄑㄧˇ|ㄉㄨㄥˋ,to start
強化,57,ㄑㄧㄤˊ|ㄏㄨㄚˋ,to strengthen
親子,57,ㄑㄧㄣ |ㄗˇ,parent and child
清晨,57,ㄑㄧㄥ |ㄔㄣˊ,early morning
融入,57,ㄖㄨㄥˊ|ㄖㄨˋ,to blend into
宣傳,57,ㄒㄩㄢ |ㄔㄨㄢˊ,to disseminate
依據,57,ㄧ |ㄐㄩˋ,according to
疑問,57,ㄧˊ|ㄨㄣˋ,question
指揮,57,ㄓˇ|ㄏㄨㄟ ,to conduct
商店,56,ㄕㄤ |ㄉㄧㄢˋ,store
過敏,56,ㄍㄨㄛˋ|ㄇㄧㄣˇ,oversensitive
經理,56,ㄐㄧㄥ |ㄌㄧˇ,manager
了不起,56,ㄌㄧㄠˇ|ㄅㄨˋ|ㄑㄧˇ,amazing
親密,56,ㄑㄧㄣ |ㄇㄧˋ,intimate
編輯,56,ㄅㄧㄢ |ㄐㄧˊ,to edit
財富,56,ㄘㄞˊ|ㄈㄨˋ,wealth
隔天,56,ㄍㄜˊ|ㄊㄧㄢ ,the next day
公布,56,ㄍㄨㄥ |ㄅㄨˋ,to announce
股票,56,ㄍㄨˇ|ㄆㄧㄠˋ,share certificate
廣泛,56,ㄍㄨㄤˇ|ㄈㄢˋ,wide
河流,56,ㄏㄜˊ|ㄌㄧㄡˊ,river
老頭,56,ㄌㄠˇ|ㄊㄡˊ,old fellow
冒險,56,ㄇㄠˋ|ㄒㄧㄢˇ,to take risks
親近,56,ㄑㄧㄣ |ㄐㄧㄣˋ,intimate
設定,56,ㄕㄜˋ|ㄉㄧㄥˋ,to set
時機,56,ㄕˊ|ㄐㄧ ,opportunity
事先,56,ㄕˋ|ㄒㄧㄢ ,in advance
診斷,56,ㄓㄣˇ|ㄉㄨㄢˋ,to diagnose
眾多,56,ㄓㄨㄥˋ|ㄉㄨㄛ ,numerous
口袋,55,ㄎㄡˇ|ㄉㄞˋ,pocket
鑰匙,55,ㄧㄠˋ|ㄕ˙,key
時常,55,ㄕˊ|ㄔㄤˊ,often
一同,55,ㄧ |ㄊㄨㄥˊ,together
活潑,55,ㄏㄨㄛˊ|ㄆㄛ ,lively
親愛,55,ㄑㄧㄣ |ㄞˋ,dear
鴨子,55,ㄧㄚ |ㄗ˙,duck
保障,55,ㄅㄠˇ|ㄓㄤˋ,to ensure
翅膀,55,ㄔˋ|ㄅㄤˇ,wing
除此之外,55,ㄔㄨˊ|ㄘˇ|ㄓ |ㄨㄞˋ,apart from this
搭配,55,ㄉㄚ |ㄆㄟˋ,to pair up
誕生,55,ㄉㄢˋ|ㄕㄥ ,to be born
多元,55,ㄉㄨㄛ |ㄩㄢˊ,poly-
堅強,55,ㄐㄧㄢ |ㄑㄧㄤˊ,staunch
就業,55,ㄐㄧㄡˋ|ㄧㄝˋ,to get a job
勞動,55,ㄌㄠˊ|ㄉㄨㄥˋ,work
流動,55,ㄌㄧㄡˊ|ㄉㄨㄥˋ,to flow
奇蹟,55,ㄑㄧˊ|ㄐㄧ ,
青蛙,55,ㄑㄧㄥ |ㄨㄚ ,frog
私人,55,ㄙ |ㄖㄣˊ,private
外在,55,ㄨㄞˋ|ㄗㄞˋ,external
王國,55,ㄨㄤˊ|ㄍㄨㄛˊ,kingdom
鄉親,55,ㄒㄧㄤ |ㄑㄧㄣ ,fellow countryman
主席,55,ㄓㄨˇ|ㄒㄧˊ,chairperson
跳舞,54,ㄊㄧㄠˋ|ㄨˇ,to dance
有錢,54,ㄧㄡˇ|ㄑㄧㄢˊ,rich
高級,54,ㄍㄠ |ㄐㄧˊ,advanced
開會,54,ㄎㄞ |ㄏㄨㄟˋ,to have a meeting
海外,54,ㄏㄞˇ|ㄨㄞˋ,overseas
光線,54,ㄍㄨㄤ |ㄒㄧㄢˋ,light ray
名叫,54,ㄇㄧㄥˊ|ㄐㄧㄠˋ,called
同情,54,ㄊㄨㄥˊ|ㄑㄧㄥˊ,to sympathize with
儲存,54,ㄔㄨˊ|ㄘㄨㄣˊ,stockpile
獨自,54,ㄉㄨˊ|ㄗˋ,alone
激動,54,ㄐㄧ |ㄉㄨㄥˋ,to move emotionally
檢驗,54,ㄐㄧㄢˇ|ㄧㄢˋ,to inspect
開刀,54,ㄎㄞ |ㄉㄠ ,to have an operation
請求,54,ㄑㄧㄥˇ|ㄑㄧㄡˊ,to request
繩子,54,ㄕㄥˊ|ㄗ˙,cord
實力,54,ㄕˊ|ㄌㄧˋ,strength
相似,54,ㄒㄧㄤ |ㄙˋ,similar
興建,54,ㄒㄧㄥ |ㄐㄧㄢˋ,to build
遙遠,54,ㄧㄠˊ|ㄩㄢˇ,distant
預算,54,ㄩˋ|ㄙㄨㄢˋ,budget
嘴脣,54,ㄗㄨㄟˇ|ㄔㄨㄣˊ,lip
一月,53,ㄧ |ㄩㄝˋ,January
不見了,53,ㄅㄨˋ|ㄐㄧㄢˋ|ㄌㄜ˙,missing
游泳,53,ㄧㄡˊ|ㄩㄥˇ,to swim
差一點,53,ㄔㄚ |ㄧ |ㄉㄧㄢˇ,
受不了,53,ㄕㄡˋ|ㄅㄨˋ|ㄌㄧㄠˇ,unbearable
順便,53,ㄕㄨㄣˋ|ㄅㄧㄢˋ,conveniently
老公,53,ㄌㄠˇ|ㄍㄨㄥ ,husband
幸好,53,ㄒㄧㄥˋ|ㄏㄠˇ,fortunately
悲劇,53,ㄅㄟ |ㄐㄩˋ,tragedy
必定,53,ㄅㄧˋ|ㄉㄧㄥˋ,to be bound to
不可思議,53,ㄅㄨˋ|ㄎㄜˇ|ㄙ |ㄧˋ,inconceivable
部位,53,ㄅㄨˋ|ㄨㄟˋ,part
財產,53,ㄘㄞˊ|ㄔㄢˇ,property
發達,53,ㄈㄚ |ㄉㄚˊ,well-developed
感激,53,ㄍㄢˇ|ㄐㄧ ,to be grateful
加工,53,ㄐㄧㄚ |ㄍㄨㄥ ,to process
交易,53,ㄐㄧㄠ |ㄧˋ,to deal
謹慎,53,ㄐㄧㄣˇ|ㄕㄣˋ,cautious
陸地,53,ㄌㄨˋ|ㄉㄧˋ,dry land
清潔,53,ㄑㄧㄥ |ㄐㄧㄝˊ,clean
情勢,53,ㄑㄧㄥˊ|ㄕˋ,situation
事務,53,ㄕˋ|ㄨˋ,affairs
水災,53,ㄕㄨㄟˇ|ㄗㄞ ,flood
逃避,53,ㄊㄠˊ|ㄅㄧˋ,to escape
戲劇,53,ㄒㄧˋ|ㄐㄩˋ,a drama
遺產,53,ㄧˊ|ㄔㄢˇ,heritage
贏得,53,ㄧㄥˊ|ㄉㄜˊ,to win
螢幕,53,ㄧㄥˊ|ㄇㄨˋ,screen
圓滿,53,ㄩㄢˊ|ㄇㄢˇ,satisfactory
秩序,53,ㄓˋ|ㄒㄩˋ,order
公車,52,ㄍㄨㄥ |ㄔㄜ ,local bus
週末,52,ㄓㄡ |ㄇㄛˋ,weekend
車站,52,ㄔㄜ |ㄓㄢˋ,station
各式各樣,52,ㄍㄜˋ|ㄕˋ|ㄍㄜˋ|ㄧㄤˋ,all kinds and sorts
通知,52,ㄊㄨㄥ |ㄓ ,to notify
薪水,52,ㄒㄧㄣ |ㄕㄨㄟˇ,salary
出版社,52,ㄔㄨ |ㄅㄢˇ|ㄕㄜˋ,publishing house
單一,52,ㄉㄢ |ㄧ ,single
惡化,52,ㄜˋ|ㄏㄨㄚˋ,to worsen
分配,52,ㄈㄣ |ㄆㄟˋ,to distribute
瘋狂,52,ㄈㄥ |ㄎㄨㄤˊ,crazy
後悔,52,ㄏㄡˋ|ㄏㄨㄟˇ,to regret
華人,52,ㄏㄨㄚˊ|ㄖㄣˊ,ethnic Chinese person
家園,52,ㄐㄧㄚ |ㄩㄢˊ,home
陌生,52,ㄇㄛˋ|ㄕㄥ ,strange
燃燒,52,ㄖㄢˊ|ㄕㄠ ,to ignite
融合,52,ㄖㄨㄥˊ|ㄏㄜˊ,a mixture
搜尋,52,ㄙㄡ |ㄒㄩㄣˊ,to search
抬頭,52,ㄊㄞˊ|ㄊㄡˊ,to raise one's head
先進,52,ㄒㄧㄢ |ㄐㄧㄣˋ,advanced
性質,52,ㄒㄧㄥˋ|ㄓˊ,nature
儀器,52,ㄧˊ|ㄑㄧˋ,instrument
幽默,52,ㄧㄡ |ㄇㄛˋ,humor
正向,52,ㄓㄥˋ|ㄒㄧㄤˋ,forward
客氣,51,ㄎㄜˋ|ㄑㄧˋ,polite
樓梯,51,ㄌㄡˊ|ㄊㄧ ,stairs
司機,51,ㄙ |ㄐㄧ ,chauffeur
大學生,51,ㄉㄚˋ|ㄒㄩㄝˊ|ㄕㄥ ,university student
頭痛,51,ㄊㄡˊ|ㄊㄨㄥˋ,annoyed
禮貌,51,ㄌㄧˇ|ㄇㄠˋ,politeness
老是,51,ㄌㄠˇ|ㄕˋ,always
美金,51,ㄇㄟˇ|ㄐㄧㄣ ,US dollar
原諒,51,ㄩㄢˊ|ㄌㄧㄤˋ,to excuse
擺脫,51,ㄅㄞˇ|ㄊㄨㄛ ,to break away from
場合,51,ㄔㄤˇ|ㄏㄜˊ,situation
脆弱,51,ㄘㄨㄟˋ|ㄖㄨㄛˋ,weak
典範,51,ㄉㄧㄢˇ|ㄈㄢˋ,model
高手,51,ㄍㄠ |ㄕㄡˇ,expert
痕跡,51,ㄏㄣˊ|ㄐㄧ ,vestige
懷孕,51,ㄏㄨㄞˊ|ㄩㄣˋ,pregnant
去世,51,ㄑㄩˋ|ㄕˋ,to pass away
設法,51,ㄕㄜˋ|ㄈㄚˇ,to try
天災,51,ㄊㄧㄢ |ㄗㄞ ,natural disaster
停留,51,ㄊㄧㄥˊ|ㄌㄧㄡˊ,to stop over
外來,51,ㄨㄞˋ|ㄌㄞˊ,external
消化,51,ㄒㄧㄠ |ㄏㄨㄚˋ,to digest
行程,51,ㄒㄧㄥˊ|ㄔㄥˊ,journey
原先,51,ㄩㄢˊ|ㄒㄧㄢ ,originally
馬路,50,ㄇㄚˇ|ㄌㄨˋ,road
有意思,50,ㄧㄡˇ|ㄧˋ|ㄙ˙,interesting
戶外,50,ㄏㄨˋ|ㄨㄞˋ,outdoor
外表,50,ㄨㄞˋ|ㄅㄧㄠˇ,external
核能,50,ㄏㄜˊ|ㄋㄥˊ,nuclear energy
和諧,50,ㄏㄜˊ|ㄒㄧㄝˊ,harmonious
基地,50,ㄐㄧ |ㄉㄧˋ,base
加速,50,ㄐㄧㄚ |ㄙㄨˋ,to speed up
價值觀,50,ㄐㄧㄚˋ|ㄓˊ|ㄍㄨㄢ ,system of values
減輕,50,ㄐㄧㄢˇ|ㄑㄧㄥ ,to lighten
解開,50,ㄐㄧㄝˇ|ㄎㄞ ,to untie
節省,50,ㄐㄧㄝˊ|ㄕㄥˇ,saving
其次,50,ㄑㄧˊ|ㄘˋ,next
舌頭,50,ㄕㄜˊ|ㄊㄡ˙,tongue
詩人,50,ㄕ |ㄖㄣˊ,bard
偷偷,50,ㄊㄡ |ㄊㄡ ,stealthily
無形,50,ㄨˊ|ㄒㄧㄥˊ,incorporeal
行政,50,ㄒㄧㄥˊ|ㄓㄥˋ,administration
震驚,50,ㄓㄣˋ|ㄐㄧㄥ ,to shock
支援,50,ㄓ |ㄩㄢˊ,to provide assistance
自行,50,ㄗˋ|ㄒㄧㄥˊ,voluntary
多久,49,ㄉㄨㄛ |ㄐㄧㄡˇ,how long
冰箱,49,ㄅㄧㄥ |ㄒㄧㄤ ,refrigerator
巧克力,49,ㄑㄧㄠˇ|ㄎㄜˋ|ㄌㄧˋ,chocolate
家具,49,ㄐㄧㄚ |ㄐㄩˋ,furniture
商人,49,ㄕㄤ |ㄖㄣˊ,business person
婚禮,49,ㄏㄨㄣ |ㄌㄧˇ,wedding ceremony
慶祝,49,ㄑㄧㄥˋ|ㄓㄨˋ,to celebrate
分數,49,ㄈㄣ |ㄕㄨˋ,grade
功夫,49,ㄍㄨㄥ |ㄈㄨ ,skill
回想,49,ㄏㄨㄟˊ|ㄒㄧㄤˇ,to recall
住院,49,ㄓㄨˋ|ㄩㄢˋ,to be in hospital
場景,49,ㄔㄤˇ|ㄐㄧㄥˇ,scene
場所,49,ㄔㄤˇ|ㄙㄨㄛˇ,location
燈光,49,ㄉㄥ |ㄍㄨㄤ ,lighting
隊伍,49,ㄉㄨㄟˋ|ㄨˇ,ranks
航空,49,ㄏㄤˊ|ㄎㄨㄥ ,aviation
寂寞,49,ㄐㄧˊ|ㄇㄛˋ,lonely
進展,49,ㄐㄧㄣˋ|ㄓㄢˇ,to make headway
來臨,49,ㄌㄞˊ|ㄌㄧㄣˊ,to approach
老鷹,49,ㄌㄠˇ|ㄧㄥ ,eagle
模糊,49,ㄇㄛˊ|ㄏㄨˊ,vague
木柴,49,ㄇㄨˋ|ㄔㄞˊ,firewood
難免,49,ㄋㄢˊ|ㄇㄧㄢˇ,hard to avoid
認定,49,ㄖㄣˋ|ㄉㄧㄥˋ,to maintain
身影,49,ㄕㄣ |ㄧㄥˇ,silhouette
蒐集,49,ㄙㄡ |ㄐㄧˊ,to gather
天使,49,ㄊㄧㄢ |ㄕˇ,angel
天堂,49,ㄊㄧㄢ |ㄊㄤˊ,paradise
隱藏,49,ㄧㄣˇ|ㄘㄤˊ,to hide
語氣,49,ㄩˇ|ㄑㄧˋ,tone
整齊,49,ㄓㄥˇ|ㄑㄧˊ,orderly
裝置,49,ㄓㄨㄤ |ㄓˋ,to install
子孫,49,ㄗˇ|ㄙㄨㄣ ,offspring
阻礙,49,ㄗㄨˇ|ㄞˋ,to obstruct
餅乾,48,ㄅㄧㄥˇ|ㄍㄢ ,cookie
臉色,48,ㄌㄧㄢˇ|ㄙㄜˋ,complexion
運氣,48,ㄩㄣˋ|ㄑㄧ˙,luck
病房,48,ㄅㄧㄥˋ|ㄈㄤˊ,ward
名詞,48,ㄇㄧㄥˊ|ㄘˊ,noun
工程師,48,ㄍㄨㄥ |ㄔㄥˊ|ㄕ ,engineer
實用,48,ㄕˊ|ㄩㄥˋ,practical
部屬,48,ㄅㄨˋ|ㄕㄨˇ,subordinate
傳達,48,ㄔㄨㄢˊ|ㄉㄚˊ,to pass on
短暫,48,ㄉㄨㄢˇ|ㄓㄢˋ,of short duration
顧問,48,ㄍㄨˋ|ㄨㄣˋ,adviser
教訓,48,ㄐㄧㄠˋ|ㄒㄩㄣˋ,to provide guidance
解除,48,ㄐㄧㄝˇ|ㄔㄨˊ,to remove
精力,48,ㄐㄧㄥ |ㄌㄧˋ,energy
劇本,48,ㄐㄩˋ|ㄅㄣˇ,script for play
旅程,48,ㄌㄩˇ|ㄔㄥˊ,journey
悄悄,48,ㄑㄧㄠˇ|ㄑㄧㄠˇ,quiet
熱愛,48,ㄖㄜˋ|ㄞˋ,to love ardently
善良,48,ㄕㄢˋ|ㄌㄧㄤˊ,good and honest
試驗,48,ㄕˋ|ㄧㄢˋ,experiment
特地,48,ㄊㄜˋ|ㄉㄧˋ,specially
挑選,48,ㄊㄧㄠ |ㄒㄩㄢˇ,to choose
投票,48,ㄊㄡˊ|ㄆㄧㄠˋ,to vote
膝蓋,48,ㄒㄧ |ㄍㄞˋ,knee
修正,48,ㄒㄧㄡ |ㄓㄥˋ,to revise
遭受,48,ㄗㄠ |ㄕㄡˋ,to suffer
職場,48,ㄓˊ|ㄔㄤˇ,workplace
計程車,47,ㄐㄧˋ|ㄔㄥˊ|ㄔㄜ ,taxi
對面,47,ㄉㄨㄟˋ|ㄇㄧㄢˋ,opposite
便當,47,ㄅㄧㄢˋ|ㄉㄤ ,bento
出國,47,ㄔㄨ |ㄍㄨㄛˊ,to go abroad
家事,47,ㄐㄧㄚ |ㄕˋ,family matters
價錢,47,ㄐㄧㄚˋ|ㄑㄧㄢˊ,price
願望,47,ㄩㄢˋ|ㄨㄤˋ,desire
公寓,47,ㄍㄨㄥ |ㄩˋ,apartment building
高速,47,ㄍㄠ |ㄙㄨˋ,high speed
隔壁,47,ㄍㄜˊ|ㄅㄧˋ,next door
美味,47,ㄇㄟˇ|ㄨㄟˋ,delicious
明星,47,ㄇㄧㄥˊ|ㄒㄧㄥ ,star
早晨,47,ㄗㄠˇ|ㄔㄣˊ,early morning
衝動,47,ㄔㄨㄥ |ㄉㄨㄥˋ,to have an urge
燈泡,47,ㄉㄥ |ㄆㄠˋ,light bulb
古人,47,ㄍㄨˇ|ㄖㄣˊ,the ancients
過於,47,ㄍㄨㄛˋ|ㄩˊ,excessively
孩童,47,ㄏㄞˊ|ㄊㄨㄥˊ,child
後代,47,ㄏㄡˋ|ㄉㄞˋ,descendant
絕望,47,ㄐㄩㄝˊ|ㄨㄤˋ,to despair
客觀,47,ㄎㄜˋ|ㄍㄨㄢ ,objective
流傳,47,ㄌㄧㄡˊ|ㄔㄨㄢˊ,to spread
屁股,47,ㄆㄧˋ|ㄍㄨ˙,buttocks
捨不得,47,ㄕㄜˇ|ㄅㄨˋ|ㄉㄜ˙,to hate to do sth
物體,47,ㄨˋ|ㄊㄧˇ,object
向來,47,ㄒㄧㄤˋ|ㄌㄞˊ,always
用途,47,ㄩㄥˋ|ㄊㄨˊ,use
預先,47,ㄩˋ|ㄒㄧㄢ ,beforehand
注重,47,ㄓㄨˋ|ㄓㄨㄥˋ,to pay attention to
再見,46,ㄗㄞˋ|ㄐㄧㄢˋ,good-bye
郵件,46,ㄧㄡˊ|ㄐㄧㄢˋ,mail
親切,46,ㄑㄧㄣ |ㄑㄧㄝˋ,amiable
毛病,46,ㄇㄠˊ|ㄅㄧㄥˋ,fault
性別,46,ㄒㄧㄥˋ|ㄅㄧㄝˊ,gender
步道,46,ㄅㄨˋ|ㄉㄠˋ,walking path
代替,46,ㄉㄞˋ|ㄊㄧˋ,to replace
檔案,46,ㄉㄤˇ|ㄢˋ,file
當代,46,ㄉㄤ |ㄉㄞˋ,the present age
定期,46,ㄉㄧㄥˋ|ㄑㄧˊ,at set dates
對立,46,ㄉㄨㄟˋ|ㄌㄧˋ,to oppose
關聯,46,ㄍㄨㄢ |ㄌㄧㄢˊ,to be related
廣播,46,ㄍㄨㄤˇ|ㄅㄛˋ,broadcast
光明,46,ㄍㄨㄤ |ㄇㄧㄥˊ,light
規矩,46,ㄍㄨㄟ |ㄐㄩˇ,rule
交談,46,ㄐㄧㄠ |ㄊㄢˊ,to discuss
盡力,46,ㄐㄧㄣˋ|ㄌㄧˋ,to spare no effort
誇張,46,ㄎㄨㄚ |ㄓㄤ ,to exaggerate
評論,46,ㄆㄧㄥˊ|ㄌㄨㄣˋ,to comment on
強迫,46,ㄑㄧㄤˇ|ㄆㄛˋ,to compel
神話,46,ㄕㄣˊ|ㄏㄨㄚˋ,legend
獅子,46,ㄕ |ㄗ˙,lion
書寫,46,ㄕㄨ |ㄒㄧㄝˇ,to write
投降,46,ㄊㄡˊ|ㄒㄧㄤˊ,to surrender
小伙子,46,ㄒㄧㄠˇ|ㄏㄨㄛˇ|ㄗ˙,young man
血管,46,ㄒㄧㄝˇ|ㄍㄨㄢˇ,vein
心力,46,ㄒㄧㄣ |ㄌㄧˋ,mental and physical
以免,46,ㄧˇ|ㄇㄧㄢˇ,in order to avoid
戰場,46,ㄓㄢˋ|ㄔㄤˊ,battlefield
掌控,46,ㄓㄤˇ|ㄎㄨㄥˋ,to control
轉換,46,ㄓㄨㄢˇ|ㄏㄨㄢˋ,to change
假日,45,ㄐㄧㄚˋ|ㄖˋ,holiday
分開,45,ㄈㄣ |ㄎㄞ ,to separate
暗示,45,ㄢˋ|ㄕˋ,to hint
不妨,45,ㄅㄨˋ|ㄈㄤˊ,there is no harm in
差距,45,ㄔㄚ |ㄐㄩˋ,disparity
懲罰,45,ㄔㄥˊ|ㄈㄚˊ,penalty
成就感,45,ㄔㄥˊ|ㄐㄧㄡˋ|ㄍㄢˇ,sense of achievement
單獨,45,ㄉㄢ |ㄉㄨˊ,alone
富裕,45,ㄈㄨˋ|ㄩˋ,prosperous
孤獨,45,ㄍㄨ |ㄉㄨˊ,lonely
基金,45,ㄐㄧ |ㄐㄧㄣ ,fund
架構,45,ㄐㄧㄚˋ|ㄍㄡˋ,to construct
交代,45,ㄐㄧㄠ |ㄉㄞˋ,to transfer
勞工,45,ㄌㄠˊ|ㄍㄨㄥ ,labor
每當,45,ㄇㄟˇ|ㄉㄤ ,whenever
排除,45,ㄆㄞˊ|ㄔㄨˊ,to eliminate
佩服,45,ㄆㄟˋ|ㄈㄨˊ,to admire
頻繁,45,ㄆㄧㄣˊ|ㄈㄢˊ,frequently
傷口,45,ㄕㄤ |ㄎㄡˇ,wound
太空,45,ㄊㄞˋ|ㄎㄨㄥ ,outer space
提早,45,ㄊㄧˊ|ㄗㄠˇ,ahead of schedule
團結,45,ㄊㄨㄢˊ|ㄐㄧㄝˊ,to unite
細心,45,ㄒㄧˋ|ㄒㄧㄣ ,careful
遺傳,45,ㄧˊ|ㄔㄨㄢˊ,heredity
陰影,45,ㄧㄣ |ㄧㄥˇ,shadow
有心,45,ㄧㄡˇ|ㄒㄧㄣ ,to have a mind to
猶豫,45,ㄧㄡˊ|ㄩˋ,to hesitate
噪音,45,ㄗㄠˋ|ㄧㄣ ,rumble
指示,45,ㄓˇ|ㄕˋ,to point out
姿態,45,ㄗ |ㄊㄞˋ,attitude
明年,44,ㄇㄧㄥˊ|ㄋㄧㄢˊ,next year
餐桌,44,ㄘㄢ |ㄓㄨㄛ ,dining table
時鐘,44,ㄕˊ|ㄓㄨㄥ ,clock
過分,44,ㄍㄨㄛˋ|ㄈㄣˋ,excessive
假裝,44,ㄐㄧㄚˇ|ㄓㄨㄤ ,to feign
影子,44,ㄧㄥˇ|ㄗ˙,shadow
誠實,44,ㄔㄥˊ|ㄕˊ,honest
崇拜,44,ㄔㄨㄥˊ|ㄅㄞˋ,to worship
害羞,44,ㄏㄞˋ|ㄒㄧㄡ ,shy
後者,44,ㄏㄡˋ|ㄓㄜˇ,the latter
集體,44,ㄐㄧˊ|ㄊㄧˇ,collective
節能,44,ㄐㄧㄝˊ|ㄋㄥˊ,to save energy
盡快,44,ㄐㄧㄣˋ|ㄎㄨㄞˋ,
連接,44,ㄌㄧㄢˊ|ㄐㄧㄝ ,to link
流浪,44,ㄌㄧㄡˊ|ㄌㄤˋ,to drift about
落後,44,ㄌㄨㄛˋ|ㄏㄡˋ,to fall behind
頻率,44,ㄆㄧㄣˊ|ㄌㄩˋ,frequency
起碼,44,ㄑㄧˇ|ㄇㄚˇ,at the minimum
情報,44,ㄑㄧㄥˊ|ㄅㄠˋ,information
清理,44,ㄑㄧㄥ |ㄌㄧˇ,to clear up
清醒,44,ㄑㄧㄥ |ㄒㄧㄥˇ,clear-headed
柔軟,44,ㄖㄡˊ|ㄖㄨㄢˇ,soft
無論如何,44,ㄨˊ|ㄌㄨㄣˋ|ㄖㄨˊ|ㄏㄜˊ,whatever the case
友誼,44,ㄧㄡˇ|ㄧˋ,companionship
贊成,44,ㄗㄢˋ|ㄔㄥˊ,to approve
上網,43,ㄕㄤˋ|ㄨㄤˇ,online
衛生紙,43,ㄨㄟˋ|ㄕㄥ |ㄓˇ,toilet paper
半夜,43,ㄅㄢˋ|ㄧㄝˋ,midnight
散步,43,ㄙㄢˋ|ㄅㄨˋ,to take a walk
哎呀,43,ㄞ |ㄧㄚ˙,interjection of wonder
病情,43,ㄅㄧㄥˋ|ㄑㄧㄥˊ,state of an illness
街道,43,ㄐㄧㄝ |ㄉㄠˋ,street
身材,43,ㄕㄣ |ㄘㄞˊ,stature
傍晚,43,ㄅㄤ |ㄨㄢˇ,in the evening
寶貴,43,ㄅㄠˇ|ㄍㄨㄟˋ,valuable
保守,43,ㄅㄠˇ|ㄕㄡˇ,conservative
弟子,43,ㄉㄧˋ|ㄗˇ,disciple
點子,43,ㄉㄧㄢˇ|ㄗ˙,spot
跌倒,43,ㄉㄧㄝˊ|ㄉㄠˇ,to tumble
發育,43,ㄈㄚ |ㄩˋ,to develop
分裂,43,ㄈㄣ |ㄌㄧㄝˋ,to split up
否認,43,ㄈㄡˇ|ㄖㄣˋ,to deny
節奏,43,ㄐㄧㄝˊ|ㄗㄡˋ,rhythm
流程,43,ㄌㄧㄡˊ|ㄔㄥˊ,course
魅力,43,ㄇㄟˋ|ㄌㄧˋ,charm
難題,43,ㄋㄢˊ|ㄊㄧˊ,difficult problem
拚命,43,ㄆㄢˋ|ㄇㄧㄥˋ,
評價,43,ㄆㄧㄥˊ|ㄐㄧㄚˋ,to evaluate
親手,43,ㄑㄧㄣ |ㄕㄡˇ,personally
十足,43,ㄕˊ|ㄗㄨˊ,ample
無關,43,ㄨˊ|ㄍㄨㄢ ,unrelated
消除,43,ㄒㄧㄠ |ㄔㄨˊ,to eliminate
凶手,43,ㄒㄩㄥ |ㄕㄡˇ,murderer
爭議,43,ㄓㄥ |ㄧˋ,controversy
制定,43,ㄓˋ|ㄉㄧㄥˋ,to draw up
主導,43,ㄓㄨˇ|ㄉㄠˇ,leading
總裁,43,ㄗㄨㄥˇ|ㄘㄞˊ,chairman
遵守,43,ㄗㄨㄣ |ㄕㄡˇ,to comply with
休閒,42,ㄒㄧㄡ |ㄒㄧㄢˊ,leisure
抱歉,42,ㄅㄠˋ|ㄑㄧㄢˋ,to be sorry
筆記,42,ㄅㄧˇ|ㄐㄧˋ,to take down
口味,42,ㄎㄡˇ|ㄨㄟˋ,a person's preferences
放學,42,ㄈㄤˋ|ㄒㄩㄝˊ,to dismiss students at
服裝,42,ㄈㄨˊ|ㄓㄨㄤ ,dress
開花,42,ㄎㄞ |ㄏㄨㄚ ,to bloom
熱量,42,ㄖㄜˋ|ㄌㄧㄤˋ,heat
兔子,42,ㄊㄨˋ|ㄗ˙,hare
娃娃,42,ㄨㄚˊ|ㄨㄚ˙,baby
按摩,42,ㄢˋ|ㄇㄛˊ,massage
包圍,42,ㄅㄠ |ㄨㄟˊ,to surround
保險,42,ㄅㄠˇ|ㄒㄧㄢˇ,insurance
不利,42,ㄅㄨˋ|ㄌㄧˋ,unfavorable
財務,42,ㄘㄞˊ|ㄨˋ,financial affairs
擔憂,42,ㄉㄢ |ㄧㄡ ,to worry
分離,42,ㄈㄣ |ㄌㄧˊ,to separate
公民,42,ㄍㄨㄥ |ㄇㄧㄣˊ,citizen
關閉,42,ㄍㄨㄢ |ㄅㄧˋ,to close
貴族,42,ㄍㄨㄟˋ|ㄗㄨˊ,lord
寒冷,42,ㄏㄢˊ|ㄌㄥˇ,cold
緩慢,42,ㄏㄨㄢˇ|ㄇㄢˋ,slow
幻想,42,ㄏㄨㄢˋ|ㄒㄧㄤˇ,to fantasize
技能,42,ㄐㄧˋ|ㄋㄥˊ,technical ability
傑出,42,ㄐㄧㄝˊ|ㄔㄨ ,outstanding
藉口,42,ㄐㄧㄝˋ|ㄎㄡˇ,to use as an excuse
就讀,42,ㄐㄧㄡˋ|ㄉㄨˊ,to go to school
利潤,42,ㄌㄧˋ|ㄖㄨㄣˋ,profits
馬鈴薯,42,ㄇㄚˇ|ㄌㄧㄥˊ|ㄕㄨˇ,potato
眉毛,42,ㄇㄟˊ|ㄇㄠˊ,eyebrow
起身,42,ㄑㄧˇ|ㄕㄣ ,to get up
青春,42,ㄑㄧㄥ |ㄔㄨㄣ ,youth
人權,42,ㄖㄣˊ|ㄑㄩㄢˊ,human rights
談論,42,ㄊㄢˊ|ㄌㄨㄣˋ,to discuss
圖案,42,ㄊㄨˊ|ㄢˋ,design
威力,42,ㄨㄟ |ㄌㄧˋ,might
溫和,42,ㄨㄣ |ㄏㄜˊ,mild
香氣,42,ㄒㄧㄤ |ㄑㄧˋ,fragrance
心意,42,ㄒㄧㄣ |ㄧˋ,intention
展示,42,ㄓㄢˇ|ㄕˋ,to reveal
住宅,42,ㄓㄨˋ|ㄓㄞˊ,residence
伯伯,41,ㄅㄛˊ|ㄅㄛ˙,uncle
眼鏡,41,ㄧㄢˇ|ㄐㄧㄥˋ,glasses
英語,41,ㄧㄥ |ㄩˇ,spoken English
豆腐,41,ㄉㄡˋ|ㄈㄨˇ,tofu
日記,41,ㄖˋ|ㄐㄧˋ,diary
全家,41,ㄑㄩㄢˊ|ㄐㄧㄚ ,whole family
便利,41,ㄅㄧㄢˋ|ㄌㄧˋ,convenient
電視台,41,ㄉㄧㄢˋ|ㄕˋ|ㄊㄞˊ,television station
急忙,41,ㄐㄧˊ|ㄇㄤˊ,hastily
愛護,41,ㄞˋ|ㄏㄨˋ,to cherish
出兵,41,ㄔㄨ |ㄅㄧㄥ ,to send troops
創立,41,ㄔㄨㄤˋ|ㄌㄧˋ,to establish
惡劣,41,ㄜˋ|ㄌㄧㄝˋ,vile
返回,41,ㄈㄢˇ|ㄏㄨㄟˊ,to return to
飛行,41,ㄈㄟ |ㄒㄧㄥˊ,to fly
功效,41,ㄍㄨㄥ |ㄒㄧㄠˋ,efficacy
古典,41,ㄍㄨˇ|ㄉㄧㄢˇ,classical
何況,41,ㄏㄜˊ|ㄎㄨㄤˋ,let alone
集合,41,ㄐㄧˊ|ㄏㄜˊ,to gather
檢討,41,ㄐㄧㄢˇ|ㄊㄠˇ,to examine or inspect
金屬,41,ㄐㄧㄣ |ㄕㄨˇ,metal
器官,41,ㄑㄧˋ|ㄍㄨㄢ ,organ
親身,41,ㄑㄧㄣ |ㄕㄣ ,personal
取消,41,ㄑㄩˇ|ㄒㄧㄠ ,to cancel
天主教,41,ㄊㄧㄢ |ㄓㄨˇ|ㄐㄧㄠˋ,Catholicism
往後,41,ㄨㄤˇ|ㄏㄡˋ,from now on
未必,41,ㄨㄟˋ|ㄅㄧˋ,not necessarily
攜帶,41,ㄒㄧ |ㄉㄞˋ,to carry
現今,41,ㄒㄧㄢˋ|ㄐㄧㄣ ,now
羨慕,41,ㄒㄧㄢˋ|ㄇㄨˋ,to envy
消滅,41,ㄒㄧㄠ |ㄇㄧㄝˋ,to put an end to
依靠,41,ㄧ |ㄎㄠˋ,to rely on sth
幼兒,41,ㄧㄡˋ|ㄦˊ,young child
娛樂,41,ㄩˊ|ㄌㄜˋ,to entertain
在場,41,ㄗㄞˋ|ㄔㄤˊ,to be present
佔領,41,ㄓㄢˋ|ㄌㄧㄥˇ,to capture
肢體,41,ㄓ |ㄊㄧˇ,limb
重心,41,ㄓㄨㄥˋ|ㄒㄧㄣ ,center of gravity
上午,40,ㄕㄤˋ|ㄨˇ,morning
不得了,40,ㄅㄨˋ|ㄉㄜˊ|ㄌㄧㄠˇ,extremely
抽菸,40,ㄔㄡ |ㄧㄢ ,to smoke
商量,40,ㄕㄤ |ㄌㄧㄤˊ,to consult
煮飯,40,ㄓㄨˇ|ㄈㄢˋ,to cook
喉嚨,40,ㄏㄡˊ|ㄌㄨㄥˊ,the throat
花費,40,ㄏㄨㄚ |ㄈㄟˋ,expense
課堂,40,ㄎㄜˋ|ㄊㄤˊ,classroom
少女,40,ㄕㄠˋ|ㄋㄩˇ,girl
資本,40,ㄗ |ㄅㄣˇ,capital
本土,40,ㄅㄣˇ|ㄊㄨˇ,one's native country
長久,40,ㄔㄤˊ|ㄐㄧㄡˇ,long time
處罰,40,ㄔㄨˇ|ㄈㄚˊ,to penalize
貸款,40,ㄉㄞˋ|ㄎㄨㄢˇ,a loan
當局,40,ㄉㄤ |ㄐㄩˊ,authorities
抵抗,40,ㄉㄧˇ|ㄎㄤˋ,to resist
對付,40,ㄉㄨㄟˋ|ㄈㄨ˙,to handle
分辨,40,ㄈㄣ |ㄅㄧㄢˋ,to distinguish
封閉,40,ㄈㄥ |ㄅㄧˋ,to close
改進,40,ㄍㄞˇ|ㄐㄧㄣˋ,to improve
尷尬,40,ㄍㄢ |ㄍㄚˋ,awkward
跟隨,40,ㄍㄣ |ㄙㄨㄟˊ,to follow
罕見,40,ㄏㄢˇ|ㄐㄧㄢˋ,rare
花朵,40,ㄏㄨㄚ |ㄉㄨㄛˇ,flower
艱難,40,ㄐㄧㄢ |ㄋㄢˊ,difficult
講究,40,ㄐㄧㄤˇ|ㄐㄧㄡˋ,tastefully chosen
解說,40,ㄐㄧㄝˇ|ㄕㄨㄛ ,to explain
老家,40,ㄌㄠˇ|ㄐㄧㄚ ,native place
前途,40,ㄑㄧㄢˊ|ㄊㄨˊ,prospects
社交,40,ㄕㄜˋ|ㄐㄧㄠ ,interaction
往來,40,ㄨㄤˇ|ㄌㄞˊ,dealings
心思,40,ㄒㄧㄣ |ㄙ ,mind
嚴厲,40,ㄧㄢˊ|ㄌㄧˋ,severe
養生,40,ㄧㄤˇ|ㄕㄥ ,curing
資格,40,ㄗ |ㄍㄜˊ,qualifications
總算,40,ㄗㄨㄥˇ|ㄙㄨㄢˋ,at long last
右邊,39,ㄧㄡˋ|ㄅㄧㄢ ,the right-hand side
書店,39,ㄕㄨ |ㄉㄧㄢˋ,bookstore
下班,39,ㄒㄧㄚˋ|ㄅㄢ ,to finish work
摩托車,39,ㄇㄛˊ|ㄊㄨㄛ |ㄔㄜ ,motorcycle
行李,39,ㄒㄧㄥˊ|ㄌㄧˇ,luggage
蚊子,39,ㄨㄣˊ|ㄗ˙,mosquito
熱心,39,ㄖㄜˋ|ㄒㄧㄣ ,enthusiastic
香菸,39,ㄒㄧㄤ |ㄧㄢ ,to wither
肥胖,39,ㄈㄟˊ|ㄆㄤˋ,fat
例外,39,ㄌㄧˋ|ㄨㄞˋ,exception
悲觀,39,ㄅㄟ |ㄍㄨㄢ ,pessimistic
次數,39,ㄘˋ|ㄕㄨˋ,number of times
大膽,39,ㄉㄚˋ|ㄉㄢˇ,brazen
逮捕,39,ㄉㄞˋ|ㄅㄨˇ,to arrest
發起,39,ㄈㄚ |ㄑㄧˇ,to originate
個別,39,ㄍㄜˋ|ㄅㄧㄝˊ,individually
攻打,39,ㄍㄨㄥ |ㄉㄚˇ,to attack
繪畫,39,ㄏㄨㄟˋ|ㄏㄨㄚˋ,to draw
混合,39,ㄏㄨㄣˋ|ㄏㄜˊ,to mix
嫉妒,39,ㄐㄧˊ|ㄉㄨˋ,to be jealous of
進攻,39,ㄐㄧㄣˋ|ㄍㄨㄥ ,to attack
聚會,39,ㄐㄩˋ|ㄏㄨㄟˋ,party
劇烈,39,ㄐㄩˋ|ㄌㄧㄝˋ,violent
靈感,39,ㄌㄧㄥˊ|ㄍㄢˇ,inspiration
零件,39,ㄌㄧㄥˊ|ㄐㄧㄢˋ,part
祕書,39,ㄇㄧˋ|ㄕㄨ ,secretary
面向,39,ㄇㄧㄢˋ|ㄒㄧㄤˋ,
偶然,39,ㄡˇ|ㄖㄢˊ,incidentally
平凡,39,ㄆㄧㄥˊ|ㄈㄢˊ,commonplace
食材,39,ㄕˊ|ㄘㄞˊ,ingredient
適用,39,ㄕˋ|ㄩㄥˋ,to be applicable
收藏,39,ㄕㄡ |ㄘㄤˊ,to collect
樹枝,39,ㄕㄨˋ|ㄓ ,branch
透明,39,ㄊㄡˋ|ㄇㄧㄥˊ,transparent
意願,39,ㄧˋ|ㄩㄢˋ,aspiration
有利,39,ㄧㄡˇ|ㄌㄧˋ,advantageous
優先,39,ㄧㄡ |ㄒㄧㄢ ,to have priority
真誠,39,ㄓㄣ |ㄔㄥˊ,sincere
綜合,39,ㄗㄨㄥˋ|ㄏㄜˊ,comprehensive
下課,38,ㄒㄧㄚˋ|ㄎㄜˋ,after class
袋子,38,ㄉㄞˋ|ㄗ˙,bag
沙發,38,ㄕㄚ |ㄈㄚ ,sofa
暑假,38,ㄕㄨˇ|ㄐㄧㄚˋ,summer vacation
襪子,38,ㄨㄚˋ|ㄗ˙,socks
做生意,38,ㄗㄨㄛˋ|ㄕㄥ |ㄧˋ,to do business
平日,38,ㄆㄧㄥˊ|ㄖˋ,ordinary day
遇見,38,ㄩˋ|ㄐㄧㄢˋ,to meet
觀光客,38,ㄍㄨㄢ |ㄍㄨㄤ |ㄎㄜˋ,tourist
恭喜,38,ㄍㄨㄥ |ㄒㄧˇ,to congratulate
密碼,38,ㄇㄧˋ|ㄇㄚˇ,cipher
購物,38,ㄍㄡˋ|ㄨˋ,shopping
秒鐘,38,ㄇㄧㄠˇ|ㄓㄨㄥ ,second
幼稚園,38,ㄧㄡˋ|ㄓˋ|ㄩㄢˊ,kindergarten
張開,38,ㄓㄤ |ㄎㄞ ,to open up
罷了,38,ㄅㄚˋ|ㄌㄜ˙,a modal particle
伴隨,38,ㄅㄢˋ|ㄙㄨㄟˊ,to accompany
車輛,38,ㄔㄜ |ㄌㄧㄤˋ,vehicle
孤兒,38,ㄍㄨ |ㄦˊ,orphan
歡樂,38,ㄏㄨㄢ |ㄌㄜˋ,gaiety
活躍,38,ㄏㄨㄛˊ|ㄩㄝˋ,active
基督教,38,ㄐㄧ |ㄉㄨ |ㄐㄧㄠˋ,Christianity
飢餓,38,ㄐㄧ |ㄜˋ,hunger
驚喜,38,ㄐㄧㄥ |ㄒㄧˇ,nice surprise
潛力,38,ㄑㄧㄢˊ|ㄌㄧˋ,potential
全然,38,ㄑㄩㄢˊ|ㄖㄢˊ,completely
熱烈,38,ㄖㄜˋ|ㄌㄧㄝˋ,enthusiastic
身旁,38,ㄕㄣ |ㄆㄤˊ,
神聖,38,ㄕㄣˊ|ㄕㄥˋ,divine
受害,38,ㄕㄡˋ|ㄏㄞˋ,to suffer damage
樹林,38,ㄕㄨˋ|ㄌㄧㄣˊ,woods
順序,38,ㄕㄨㄣˋ|ㄒㄩˋ,sequence
先後,38,ㄒㄧㄢ |ㄏㄡˋ,early or late
顯著,38,ㄒㄧㄢˇ|ㄓㄨˋ,outstanding
相比,38,ㄒㄧㄤ |ㄅㄧˇ,to compare
引擎,38,ㄧㄣˇ|ㄑㄧㄥˊ,engine
造型,38,ㄗㄠˋ|ㄒㄧㄥˊ,to model
增長,38,ㄗㄥ |ㄓㄤˇ,to grow
真理,38,ㄓㄣ |ㄌㄧˇ,truth
整整,38,ㄓㄥˇ|ㄓㄥˇ,whole
中斷,38,ㄓㄨㄥ |ㄉㄨㄢˋ,to cut short
紅茶,37,ㄏㄨㄥˊ|ㄔㄚˊ,black tea
排隊,37,ㄆㄞˊ|ㄉㄨㄟˋ,to line up
低頭,37,ㄉㄧ |ㄊㄡˊ,to lower one’s head
成年,37,ㄔㄥˊ|ㄋㄧㄢˊ,to grow to adulthood
發炎,37,ㄈㄚ |ㄧㄢˊ,to become inflamed
卡車,37,ㄎㄚˇ|ㄔㄜ ,truck
算了,37,ㄙㄨㄢˋ|ㄌㄜ˙,let it be
笑話,37,ㄒㄧㄠˋ|ㄏㄨㄚˋ,joke
草原,37,ㄘㄠˇ|ㄩㄢˊ,grassland
出席,37,ㄔㄨ |ㄒㄧˊ,to attend
法院,37,ㄈㄚˇ|ㄩㄢˋ,court of law
封面,37,ㄈㄥ |ㄇㄧㄢˋ,cover
歌曲,37,ㄍㄜ |ㄑㄩˇ,song
構造,37,ㄍㄡˋ|ㄗㄠˋ,structure
觀看,37,ㄍㄨㄢ |ㄎㄢˋ,to watch
觀賞,37,ㄍㄨㄢ |ㄕㄤˇ,to watch
廣大,37,ㄍㄨㄤˇ|ㄉㄚˋ,vast or extensive
好比,37,ㄏㄠˇ|ㄅㄧˇ,to be just like
合成,37,ㄏㄜˊ|ㄔㄥˊ,to compose
交往,37,ㄐㄧㄠ |ㄨㄤˇ,to associate
緊密,37,ㄐㄧㄣˇ|ㄇㄧˋ,inseparably close
螞蟻,37,ㄇㄚˇ|ㄧˇ,ant
棉花,37,ㄇㄧㄢˊ|ㄏㄨㄚ ,cotton
描寫,37,ㄇㄧㄠˊ|ㄒㄧㄝˇ,to describe
氣質,37,ㄑㄧˋ|ㄓˊ,temperament
清洗,37,ㄑㄧㄥ |ㄒㄧˇ,to wash
上市,37,ㄕㄤˋ|ㄕˋ,to hit the market
時空,37,ㄕˊ|ㄎㄨㄥ ,time and place
數目,37,ㄕㄨˋ|ㄇㄨˋ,amount
說謊,37,ㄕㄨㄛ |ㄏㄨㄤˇ,to lie
坦白,37,ㄊㄢˇ|ㄅㄞˊ,honest
無情,37,ㄨˊ|ㄑㄧㄥˊ,pitiless
現代化,37,ㄒㄧㄢˋ|ㄉㄞˋ|ㄏㄨㄚˋ,modernization
心目中,37,ㄒㄧㄣ |ㄇㄨˋ|ㄓㄨㄥ ,in one's eyes
修改,37,ㄒㄧㄡ |ㄍㄞˇ,to amend
旋轉,37,ㄒㄩㄢˊ|ㄓㄨㄢˇ,to rotate
學業,37,ㄒㄩㄝˊ|ㄧㄝˋ,studies
真心,37,ㄓㄣ |ㄒㄧㄣ ,sincere
主流,37,ㄓㄨˇ|ㄌㄧㄡˊ,main stream
轉移,37,ㄓㄨㄢˇ|ㄧˊ,to shift
資深,37,ㄗ |ㄕㄣ ,veteran
超市,36,ㄔㄠ |ㄕˋ,supermarket
罐子,36,ㄍㄨㄢˋ|ㄗ˙,jar
學期,36,ㄒㄩㄝˊ|ㄑㄧˊ,semester
香味,36,ㄒㄧㄤ |ㄨㄟˋ,fragrance
祖父,36,ㄗㄨˇ|ㄈㄨˋ,father's father
修理,36,ㄒㄧㄡ |ㄌㄧˇ,to repair
蝦子,36,ㄒㄧㄚ |ㄗ˙,shrimp
舉例,36,ㄐㄩˇ|ㄌㄧˋ,to give an example
來回,36,ㄌㄞˊ|ㄏㄨㄟˊ,to make a round trip
想像力,36,ㄒㄧㄤˇ|ㄒㄧㄤˋ|ㄌㄧˋ,conception
用餐,36,ㄩㄥˋ|ㄘㄢ ,to eat a meal
本能,36,ㄅㄣˇ|ㄋㄥˊ,instinct
不顧,36,ㄅㄨˋ|ㄍㄨˋ,in spite of
彩色,36,ㄘㄞˇ|ㄙㄜˋ,color
稱呼,36,ㄔㄥ |ㄏㄨ ,to call
成效,36,ㄔㄥˊ|ㄒㄧㄠˋ,effect
充足,36,ㄔㄨㄥ |ㄗㄨˊ,adequate
出自,36,ㄔㄨ |ㄗˋ,to come from
穿越,36,ㄔㄨㄢ |ㄩㄝˋ,to pass through
創辦,36,ㄔㄨㄤˋ|ㄅㄢˋ,to establish
促使,36,ㄘㄨˋ|ㄕˇ,to induce
當場,36,ㄉㄤ |ㄔㄤˊ,at the scene
得意,36,ㄉㄜˊ|ㄧˋ,proud of oneself
電動,36,ㄉㄧㄢˋ|ㄉㄨㄥˋ,electric-powered
規律,36,ㄍㄨㄟ |ㄌㄩˋ,rule
解答,36,ㄐㄧㄝˇ|ㄉㄚˊ,to solve
擴張,36,ㄎㄨㄛˋ|ㄓㄤ ,expansion
留意,36,ㄌㄧㄡˊ|ㄧˋ,to be mindful
寧靜,36,ㄋㄧㄥˊ|ㄐㄧㄥˋ,tranquil
奇妙,36,ㄑㄧˊ|ㄇㄧㄠˋ,fantastic
親友,36,ㄑㄧㄣ |ㄧㄡˇ,friends and relatives
全體,36,ㄑㄩㄢˊ|ㄊㄧˇ,all
特有,36,ㄊㄜˋ|ㄧㄡˇ,specific
替代,36,ㄊㄧˋ|ㄉㄞˋ,to substitute for
田地,36,ㄊㄧㄢˊ|ㄉㄧˋ,field
通往,36,ㄊㄨㄥ |ㄨㄤˇ,to lead to
推翻,36,ㄊㄨㄟ |ㄈㄢ ,to overthrow
無疑,36,ㄨˊ|ㄧˊ,undoubtedly
陷阱,36,ㄒㄧㄢˋ|ㄐㄧㄥˇ,pitfall
性命,36,ㄒㄧㄥˋ|ㄇㄧㄥˋ,life
興起,36,ㄒㄧㄥ |ㄑㄧˇ,to rise
搖頭,36,ㄧㄠˊ|ㄊㄡˊ,to shake one's head
義務,36,ㄧˋ|ㄨˋ,duty
轉動,36,ㄓㄨㄢˇ|ㄉㄨㄥˋ,to turn sth around
啤酒,35,ㄆㄧˊ|ㄐㄧㄡˇ,beer
宿舍,35,ㄙㄨˋ|ㄕㄜˋ,dormitory
有空,35,ㄧㄡˇ|ㄎㄨㄥˋ,to have free time
拍照,35,ㄆㄞ |ㄓㄠˋ,to take a photograph
合適,35,ㄏㄜˊ|ㄕˋ,suitable
外婆,35,ㄨㄞˋ|ㄆㄛˊ,mother's mother
打掃,35,ㄉㄚˇ|ㄙㄠˇ,to clean
展覽,35,ㄓㄢˇ|ㄌㄢˇ,to put on display
潮溼,35,ㄔㄠˊ|ㄕ ,damp
打招呼,35,ㄉㄚˇ|ㄓㄠ |ㄏㄨ ,to give prior notice
醬油,35,ㄐㄧㄤˋ|ㄧㄡˊ,soy sauce
美食,35,ㄇㄟˇ|ㄕˊ,culinary delicacy
不當,35,ㄅㄨˋ|ㄉㄤˋ,unsuitable
不免,35,ㄅㄨˋ|ㄇㄧㄢˇ,inevitably
鬍子,35,ㄏㄨˊ|ㄗ˙,beard
鄉村,35,ㄒㄧㄤ |ㄘㄨㄣ ,rustic
昂貴,35,ㄤˊ|ㄍㄨㄟˋ,expensive
版本,35,ㄅㄢˇ|ㄅㄣˇ,version
變動,35,ㄅㄧㄢˋ|ㄉㄨㄥˋ,to change
程式,35,ㄔㄥˊ|ㄕˋ,form
動人,35,ㄉㄨㄥˋ|ㄖㄣˊ,touching
發行,35,ㄈㄚ |ㄒㄧㄥˊ,to publish
凡事,35,ㄈㄢˊ|ㄕˋ,everything
諷刺,35,ㄈㄥˋ|ㄘˋ,to satirize
合法,35,ㄏㄜˊ|ㄈㄚˇ,lawful
忽視,35,ㄏㄨ |ㄕˋ,to neglect
精確,35,ㄐㄧㄥ |ㄑㄩㄝˋ,accurate
舉動,35,ㄐㄩˇ|ㄉㄨㄥˋ,act
老實,35,ㄌㄠˇ|ㄕˊ,honest
老天,35,ㄌㄠˇ|ㄊㄧㄢ ,God
老天爺,35,ㄌㄠˇ|ㄊㄧㄢ |ㄧㄝˊ,God
類別,35,ㄌㄟˋ|ㄅㄧㄝˊ,classification
連忙,35,ㄌㄧㄢˊ|ㄇㄤˊ,promptly
馬桶,35,ㄇㄚˇ|ㄊㄨㄥˇ,chamber pot
面貌,35,ㄇㄧㄢˋ|ㄇㄠˋ,face
其餘,35,ㄑㄧˊ|ㄩˊ,the rest
殺害,35,ㄕㄚ |ㄏㄞˋ,to murder
收拾,35,ㄕㄡ |ㄕˊ,to put in order
透露,35,ㄊㄡˋ|ㄌㄨˋ,to leak out
突出,35,ㄊㄨˊ|ㄔㄨ ,prominent
無意,35,ㄨˊ|ㄧˋ,inadvertent
無助,35,ㄨˊ|ㄓㄨˋ,helpless
習俗,35,ㄒㄧˊ|ㄙㄨˊ,custom
一模一樣,35,ㄧ |ㄇㄛˊ|ㄧ |ㄧㄤˋ,exactly the same
有力,35,ㄧㄡˇ|ㄌㄧˋ,powerful
有意,35,ㄧㄡˇ|ㄧˋ,to intend
珍珠,35,ㄓㄣ |ㄓㄨ ,pearl
知覺,35,ㄓ |ㄐㄩㄝˊ,perception
中醫,35,ㄓㄨㄥ |ㄧ ,traditional Chinese
追尋,35,ㄓㄨㄟ |ㄒㄩㄣˊ,to pursue
星星,34,ㄒㄧㄥ |ㄒㄧㄥ˙,star
作夢,34,ㄗㄨㄛˋ|ㄇㄥˋ,to dream
高麗菜,34,ㄍㄠ |ㄌㄧˊ|ㄘㄞˋ,cabbage
特點,34,ㄊㄜˋ|ㄉㄧㄢˇ,characteristic
案件,34,ㄢˋ|ㄐㄧㄢˋ,case
避開,34,ㄅㄧˋ|ㄎㄞ ,to avoid
辨識,34,ㄅㄧㄢˋ|ㄕˋ,identification
殘酷,34,ㄘㄢˊ|ㄎㄨˋ,cruel
充實,34,ㄔㄨㄥ |ㄕˊ,rich
大致,34,ㄉㄚˋ|ㄓˋ,more or less
等候,34,ㄉㄥˇ|ㄏㄡˋ,to wait
低聲,34,ㄉㄧ |ㄕㄥ ,in a low voice
富有,34,ㄈㄨˋ|ㄧㄡˇ,rich
開關,34,ㄎㄞ |ㄍㄨㄢ ,power switch
抗拒,34,ㄎㄤˋ|ㄐㄩˋ,to resist
輪流,34,ㄌㄨㄣˊ|ㄌㄧㄡˊ,to alternate
描繪,34,ㄇㄧㄠˊ|ㄏㄨㄟˋ,to describe
名單,34,ㄇㄧㄥˊ|ㄉㄢ ,list of names
排斥,34,ㄆㄞˊ|ㄔˋ,to reject
歧視,34,ㄑㄧˊ|ㄕˋ,discrimination
缺陷,34,ㄑㄩㄝ |ㄒㄧㄢˋ,defect
忍耐,34,ㄖㄣˇ|ㄋㄞˋ,to endure
壽命,34,ㄕㄡˋ|ㄇㄧㄥˋ,life span
天才,34,ㄊㄧㄢ |ㄘㄞˊ,talent
推銷,34,ㄊㄨㄟ |ㄒㄧㄠ ,to market
外出,34,ㄨㄞˋ|ㄔㄨ ,to go out
武功,34,ㄨˇ|ㄍㄨㄥ ,martial art
心得,34,ㄒㄧㄣ |ㄉㄜˊ,what one has learned
訊號,34,ㄒㄩㄣˋ|ㄏㄠˋ,signal
引用,34,ㄧㄣˇ|ㄩㄥˋ,to quote
樂器,34,ㄩㄝˋ|ㄑㄧˋ,musical instrument
職務,34,ㄓˊ|ㄨˋ,post
主婦,34,ㄓㄨˇ|ㄈㄨˋ,housewife
專長,34,ㄓㄨㄢ |ㄔㄤˊ,specialty
準確,34,ㄓㄨㄣˇ|ㄑㄩㄝˋ,accurate
字母,34,ㄗˋ|ㄇㄨˇ,letter
蛋糕,33,ㄉㄢˋ|ㄍㄠ ,cake
姑姑,33,ㄍㄨ |ㄍㄨ˙,father's sister
教書,33,ㄐㄧㄠ |ㄕㄨ ,to teach
零用錢,33,ㄌㄧㄥˊ|ㄩㄥˋ|ㄑㄧㄢˊ,pocket money
學位,33,ㄒㄩㄝˊ|ㄨㄟˋ,academic degree
週年,33,ㄓㄡ |ㄋㄧㄢˊ,anniversary
標籤,33,ㄅㄧㄠ |ㄑㄧㄢ ,label
不知不覺,33,ㄅㄨˋ|ㄓ |ㄅㄨˋ|ㄐㄩㄝˊ,unconsciously
稱讚,33,ㄔㄥ |ㄗㄢˋ,to praise
傳奇,33,ㄔㄨㄢˊ|ㄑㄧˊ,legendary
傳染,33,ㄔㄨㄢˊ|ㄖㄢˇ,to infect
打斷,33,ㄉㄚˇ|ㄉㄨㄢˋ,to interrupt
古跡,33,ㄍㄨˇ|ㄐㄧ ,historical sites
股市,33,ㄍㄨˇ|ㄕˋ,stock market
火災,33,ㄏㄨㄛˇ|ㄗㄞ ,serious fire
健全,33,ㄐㄧㄢˋ|ㄑㄩㄢˊ,robust
結局,33,ㄐㄧㄝˊ|ㄐㄩˊ,conclusion
近代,33,ㄐㄧㄣˋ|ㄉㄞˋ,modern times
俱樂部,33,ㄐㄩˋ|ㄌㄜˋ|ㄅㄨˋ,club
禮儀,33,ㄌㄧˇ|ㄧˊ,etiquette
輪椅,33,ㄌㄨㄣˊ|ㄧˇ,wheelchair
排列,33,ㄆㄞˊ|ㄌㄧㄝˋ,to arrange in order
片刻,33,ㄆㄧㄢˋ|ㄎㄜˋ,short period of time
人潮,33,ㄖㄣˊ|ㄔㄠˊ,a tide of people
上台,33,ㄕㄤˋ|ㄊㄞˊ,to rise to power
社群,33,ㄕㄜˋ|ㄑㄩㄣˊ,community
私底下,33,ㄙ |ㄉㄧˇ|ㄒㄧㄚˋ,privately
隨意,33,ㄙㄨㄟˊ|ㄧˋ,as one wishes
田野,33,ㄊㄧㄢˊ|ㄧㄝˇ,field
天真,33,ㄊㄧㄢ |ㄓㄣ ,naive
退出,33,ㄊㄨㄟˋ|ㄔㄨ ,to withdraw
文人,33,ㄨㄣˊ|ㄖㄣˊ,scholar
養分,33,ㄧㄤˇ|ㄈㄣˋ,nutrient
運送,33,ㄩㄣˋ|ㄙㄨㄥˋ,to transport
增進,33,ㄗㄥ |ㄐㄧㄣˋ,to promote
爭論,33,ㄓㄥ |ㄌㄨㄣˋ,to argue
殖民,33,ㄓˊ|ㄇㄧㄣˊ,colony
職位,33,ㄓˊ|ㄨㄟˋ,position
逐步,33,ㄓㄨˊ|ㄅㄨˋ,progressively
號碼,32,ㄏㄠˋ|ㄇㄚˇ,number
課本,32,ㄎㄜˋ|ㄅㄣˇ,textbook
籃球,32,ㄌㄢˊ|ㄑㄧㄡˊ,basketball
冷氣,32,ㄌㄥˇ|ㄑㄧˋ,air conditioner
店員,32,ㄉㄧㄢˋ|ㄩㄢˊ,salesperson
肥皂,32,ㄈㄟˊ|ㄗㄠˋ,soap
機車,32,ㄐㄧ |ㄔㄜ ,motorcycle
乘客,32,ㄔㄥˊ|ㄎㄜˋ,passenger
可靠,32,ㄎㄜˇ|ㄎㄠˋ,reliable
迷人,32,ㄇㄧˊ|ㄖㄣˊ,fascinating
不明,32,ㄅㄨˋ|ㄇㄧㄥˊ,not clear
超人,32,ㄔㄠ |ㄖㄣˊ,superhuman
抽屜,32,ㄔㄡ |ㄊㄧˋ,drawer
錯過,32,ㄘㄨㄛˋ|ㄍㄨㄛˋ,to miss
打敗,32,ㄉㄚˇ|ㄅㄞˋ,to defeat
多餘,32,ㄉㄨㄛ |ㄩˊ,superfluous
法官,32,ㄈㄚˇ|ㄍㄨㄢ ,judge
訪談,32,ㄈㄤˇ|ㄊㄢˊ,to visit and discuss
否定,32,ㄈㄡˇ|ㄉㄧㄥˋ,to negate
婦人,32,ㄈㄨˋ|ㄖㄣˊ,married woman
復原,32,ㄈㄨˋ|ㄩㄢˊ,recovery
複製,32,ㄈㄨˋ|ㄓˋ,to duplicate
幹部,32,ㄍㄢˋ|ㄅㄨˋ,cadre
高層,32,ㄍㄠ |ㄘㄥˊ,high-rise
格外,32,ㄍㄜˊ|ㄨㄞˋ,especially
構想,32,ㄍㄡˋ|ㄒㄧㄤˇ,to conceive
孤單,32,ㄍㄨ |ㄉㄢ ,lone
光芒,32,ㄍㄨㄤ |ㄇㄤˊ,rays of light
監督,32,ㄐㄧㄢ |ㄉㄨ ,to control
堅決,32,ㄐㄧㄢ |ㄐㄩㄝˊ,firm
獎勵,32,ㄐㄧㄤˇ|ㄌㄧˋ,to reward
口號,32,ㄎㄡˇ|ㄏㄠˋ,slogan
明亮,32,ㄇㄧㄥˊ|ㄌㄧㄤˋ,bright
腦筋,32,ㄋㄠˇ|ㄐㄧㄣ ,brains
農家,32,ㄋㄨㄥˊ|ㄐㄧㄚ ,peasant family
氣味,32,ㄑㄧˋ|ㄨㄟˋ,odor
親眼,32,ㄑㄧㄣ |ㄧㄢˇ,with one's own eyes
山谷,32,ㄕㄢ |ㄍㄨˇ,valley
山坡,32,ㄕㄢ |ㄆㄛ ,hillside
手勢,32,ㄕㄡˇ|ㄕˋ,gesture
樹葉,32,ㄕㄨˋ|ㄧㄝˋ,tree leaves
縮小,32,ㄙㄨㄛ |ㄒㄧㄠˇ,to reduce
聽眾,32,ㄊㄧㄥ |ㄓㄨㄥˋ,audience
網絡,32,ㄨㄤˇ|ㄌㄨㄛˋ,network
誤解,32,ㄨˋ|ㄐㄧㄝˇ,to misunderstand
無知,32,ㄨˊ|ㄓ ,ignorant
信賴,32,ㄒㄧㄣˋ|ㄌㄞˋ,to trust
信徒,32,ㄒㄧㄣˋ|ㄊㄨˊ,believer
行走,32,ㄒㄧㄥˊ|ㄗㄡˇ,to walk
演說,32,ㄧㄢˇ|ㄕㄨㄛ ,speech
之餘,32,ㄓ |ㄩˊ,
終身,32,ㄓㄨㄥ |ㄕㄣ ,lifelong
自主,32,ㄗˋ|ㄓㄨˇ,independent
自尊,32,ㄗˋ|ㄗㄨㄣ ,self-respect
後天,31,ㄏㄡˋ|ㄊㄧㄢ ,the day after tomorrow
點心,31,ㄉㄧㄢˇ|ㄒㄧㄣ ,snack
西瓜,31,ㄒㄧ |ㄍㄨㄚ ,watermelon
一塊,31,ㄧ |ㄎㄨㄞˋ,together
手套,31,ㄕㄡˇ|ㄊㄠˋ,glove
市區,31,ㄕˋ|ㄑㄩ ,downtown
座位,31,ㄗㄨㄛˋ|ㄨㄟˋ,seat
日期,31,ㄖˋ|ㄑㄧˊ,date
典禮,31,ㄉㄧㄢˇ|ㄌㄧˇ,celebration
新娘,31,ㄒㄧㄣ |ㄋㄧㄤˊ,bride
草地,31,ㄘㄠˇ|ㄉㄧˋ,lawn
電器,31,ㄉㄧㄢˋ|ㄑㄧˋ,appliance
表明,31,ㄅㄧㄠˇ|ㄇㄧㄥˊ,to make clear
不便,31,ㄅㄨˋ|ㄅㄧㄢˋ,inconvenient
布置,31,ㄅㄨˋ|ㄓˋ,to put in order
初步,31,ㄔㄨ |ㄅㄨˋ,initial
待遇,31,ㄉㄞˋ|ㄩˋ,treatment
禱告,31,ㄉㄠˇ|ㄍㄠˋ,to pray
犯錯,31,ㄈㄢˋ|ㄘㄨㄛˋ,to err
繁榮,31,ㄈㄢˊ|ㄖㄨㄥˊ,prosperous
符號,31,ㄈㄨˊ|ㄏㄠˋ,symbol
懷念,31,ㄏㄨㄞˊ|ㄋㄧㄢˋ,to think of
間接,31,ㄐㄧㄢˋ|ㄐㄧㄝ ,indirect
可見,31,ㄎㄜˇ|ㄐㄧㄢˋ,it can clearly be seen
理所當然,31,ㄌㄧˇ|ㄙㄨㄛˇ|ㄉㄤ |ㄖㄢˊ,inevitable and right
起初,31,ㄑㄧˇ|ㄔㄨ ,originally
奇特,31,ㄑㄧˊ|ㄊㄜˋ,peculiar
輕微,31,ㄑㄧㄥ |ㄨㄟˊ,slight
人事,31,ㄖㄣˊ|ㄕˋ,personnel
日夜,31,ㄖˋ|ㄧㄝˋ,day and night
事故,31,ㄕˋ|ㄍㄨˋ,accident
實習,31,ㄕˊ|ㄒㄧˊ,to practice
失蹤,31,ㄕ |ㄗㄨㄥ ,to be missing
書本,31,ㄕㄨ |ㄅㄣˇ,book
數位,31,ㄕㄨˋ|ㄨㄟˋ,digit
水平,31,ㄕㄨㄟˇ|ㄆㄧㄥˊ,level
外地,31,ㄨㄞˋ|ㄉㄧˋ,parts of the country
無窮,31,ㄨˊ|ㄑㄩㄥˊ,endless
先天,31,ㄒㄧㄢ |ㄊㄧㄢ ,embryonic period
延長,31,ㄧㄢˊ|ㄔㄤˊ,to prolong
演奏,31,ㄧㄢˇ|ㄗㄡˋ,to perform on a
遺忘,31,ㄧˊ|ㄨㄤˋ,to forget
緣故,31,ㄩㄢˊ|ㄍㄨˋ,reason
診所,31,ㄓㄣˇ|ㄙㄨㄛˇ,clinic
地址,30,ㄉㄧˋ|ㄓˇ,address
外套,30,ㄨㄞˋ|ㄊㄠˋ,coat
洗衣機,30,ㄒㄧˇ|ㄧ |ㄐㄧ ,washing machine
發燒,30,ㄈㄚ |ㄕㄠ ,fever
哎喲,30,ㄞ |ㄧㄠ ,hey
準時,30,ㄓㄨㄣˇ|ㄕˊ,on time
學費,30,ㄒㄩㄝˊ|ㄈㄟˋ,tuition fee
車禍,30,ㄔㄜ |ㄏㄨㄛˋ,traffic accident
打扮,30,ㄉㄚˇ|ㄅㄢˋ,to decorate
高大,30,ㄍㄠ |ㄉㄚˋ,tall
花生,30,ㄏㄨㄚ |ㄕㄥ ,peanut
麵粉,30,ㄇㄧㄢˋ|ㄈㄣˇ,flour
沙灘,30,ㄕㄚ |ㄊㄢ ,beach
陽台,30,ㄧㄤˊ|ㄊㄞˊ,
一般來說,30,ㄧ |ㄅㄢ |ㄌㄞˊ|ㄕㄨㄛ ,generally speaking
應當,30,ㄧㄥ |ㄉㄤ ,should
自來水,30,ㄗˋ|ㄌㄞˊ|ㄕㄨㄟˇ,running water
猜想,30,ㄘㄞ |ㄒㄧㄤˇ,to guess
船隻,30,ㄔㄨㄢˊ|ㄓ ,ship
大半,30,ㄉㄚˋ|ㄅㄢˋ,more than half
搭乘,30,ㄉㄚ |ㄔㄥˊ,to ride as a passenger
大夫,30,ㄉㄚˋ|ㄈㄨ ,senior official
大王,30,ㄉㄚˋ|ㄨㄤˊ,king
放手,30,ㄈㄤˋ|ㄕㄡˇ,to let go one's hold
分散,30,ㄈㄣ |ㄙㄢˋ,to scatter
告別,30,ㄍㄠˋ|ㄅㄧㄝˊ,to leave
告知,30,ㄍㄠˋ|ㄓ ,to inform
公公,30,ㄍㄨㄥ |ㄍㄨㄥ˙,husband's father
冠軍,30,ㄍㄨㄢˋ|ㄐㄩㄣ ,champion
進度,30,ㄐㄧㄣˋ|ㄉㄨˋ,rate of progress
哭泣,30,ㄎㄨ |ㄑㄧˋ,to weep
淚水,30,ㄌㄟˋ|ㄕㄨㄟˇ,teardrop
良心,30,ㄌㄧㄤˊ|ㄒㄧㄣ ,conscience
靈活,30,ㄌㄧㄥˊ|ㄏㄨㄛˊ,flexible
漫畫,30,ㄇㄢˋ|ㄏㄨㄚˋ,caricature
派遣,30,ㄆㄞˋ|ㄑㄧㄢˇ,to send
配偶,30,ㄆㄟˋ|ㄡˇ,spouse
起點,30,ㄑㄧˇ|ㄉㄧㄢˇ,starting point
欺負,30,ㄑㄧ |ㄈㄨˋ,to bully
日益,30,ㄖˋ|ㄧˋ,day by day
融化,30,ㄖㄨㄥˊ|ㄏㄨㄚˋ,to melt
深遠,30,ㄕㄣ |ㄩㄢˇ,far-reaching
市民,30,ㄕˋ|ㄇㄧㄣˊ,city resident
隨身,30,ㄙㄨㄟˊ|ㄕㄣ ,to  on one's person
通訊,30,ㄊㄨㄥ |ㄒㄩㄣˋ,communications
誤會,30,ㄨˋ|ㄏㄨㄟˋ,to misunderstand
相遇,30,ㄒㄧㄤ |ㄩˋ,to meet
學科,30,ㄒㄩㄝˊ|ㄎㄜ ,subject
言論,30,ㄧㄢˊ|ㄌㄨㄣˋ,expression of opinion
眼看,30,ㄧㄢˇ|ㄎㄢˋ,soon
憂慮,30,ㄧㄡ |ㄌㄩˋ,to worry
早年,30,ㄗㄠˇ|ㄋㄧㄢˊ,many years ago
招呼,30,ㄓㄠ |ㄏㄨ ,to call out to
中風,30,ㄓㄨㄥˋ|ㄈㄥ ,to suffer a paralyzing
書房,29,ㄕㄨ |ㄈㄤˊ,study
放假,29,ㄈㄤˋ|ㄐㄧㄚˋ,to have a holiday or
想念,29,ㄒㄧㄤˇ|ㄋㄧㄢˋ,to miss
溼度,29,ㄕ |ㄉㄨˋ,humidity level
度假,29,ㄉㄨˋ|ㄐㄧㄚˋ,to go on holidays
國語,29,ㄍㄨㄛˊ|ㄩˇ,Chinese language
戀愛,29,ㄌㄧㄢˋ|ㄞˋ,love
寧可,29,ㄋㄧㄥˊ|ㄎㄜˇ,preferably
潮流,29,ㄔㄠˊ|ㄌㄧㄡˊ,tide
吃驚,29,ㄔ |ㄐㄧㄥ ,to be startled
發脾氣,29,ㄈㄚ |ㄆㄧˊ|ㄑㄧˋ,to lose one's temper
法庭,29,ㄈㄚˇ|ㄊㄧㄥˊ,court of law
海峽,29,ㄏㄞˇ|ㄒㄧㄚˊ,strait
獲利,29,ㄏㄨㄛˋ|ㄌㄧˋ,profit
驚奇,29,ㄐㄧㄥ |ㄑㄧˊ,to be amazed
開創,29,ㄎㄞ |ㄔㄨㄤˋ,to initiate
口氣,29,ㄎㄡˇ|ㄑㄧˋ,tone of voice
蠟燭,29,ㄌㄚˋ|ㄓㄨˊ,candle
樂意,29,ㄌㄜˋ|ㄧˋ,to be ready to do sth
面子,29,ㄇㄧㄢˋ|ㄗ˙,outer surface
情景,29,ㄑㄧㄥˊ|ㄐㄧㄥˇ,scene
求學,29,ㄑㄧㄡˊ|ㄒㄩㄝˊ,to seek knowledge
人選,29,ㄖㄣˊ|ㄒㄩㄢˇ,choice of person
上司,29,ㄕㄤˋ|ㄙ ,boss
實話,29,ㄕˊ|ㄏㄨㄚˋ,truth
視線,29,ㄕˋ|ㄒㄧㄢˋ,line of sight
碩士,29,ㄕㄨㄛˋ|ㄕˋ,master's degree
體貼,29,ㄊㄧˇ|ㄊㄧㄝ ,considerate
同伴,29,ㄊㄨㄥˊ|ㄅㄢˋ,companion
推測,29,ㄊㄨㄟ |ㄘㄜˋ,speculation
玩耍,29,ㄨㄢˊ|ㄕㄨㄚˇ,to play
小子,29,ㄒㄧㄠˇ|ㄗˇ,youngster
遊行,29,ㄧㄡˊ|ㄒㄧㄥˊ,to march
愉悅,29,ㄩˊ|ㄩㄝˋ,joyful
佔有,29,ㄓㄢˋ|ㄧㄡˇ,to have
裝飾,29,ㄓㄨㄤ |ㄕˋ,to decorate
自稱,29,ㄗˋ|ㄔㄥ ,to call oneself
外頭,28,ㄨㄞˋ|ㄊㄡ˙,outside
電梯,28,ㄉㄧㄢˋ|ㄊㄧ ,elevator
遲到,28,ㄔˊ|ㄉㄠˋ,to be late
木瓜,28,ㄇㄨˋ|ㄍㄨㄚ ,papaya
咳嗽,28,ㄎㄜˊ|ㄙㄡˋ,to cough
身高,28,ㄕㄣ |ㄍㄠ ,Height
祖母,28,ㄗㄨˇ|ㄇㄨˇ,father's mother
大廳,28,ㄉㄚˋ|ㄊㄧㄥ ,hall
買賣,28,ㄇㄞˇ|ㄇㄞˋ,buying and selling
球隊,28,ㄑㄧㄡˊ|ㄉㄨㄟˋ,sports team
名片,28,ㄇㄧㄥˊ|ㄆㄧㄢˋ,card
歌詞,28,ㄍㄜ |ㄘˊ,song lyric
寧願,28,ㄋㄧㄥˊ|ㄩㄢˋ,would rather ...
報復,28,ㄅㄠˋ|ㄈㄨˋ,to make reprisals
本事,28,ㄅㄣˇ|ㄕˋ,source material
本性,28,ㄅㄣˇ|ㄒㄧㄥˋ,natural instincts
慘重,28,ㄘㄢˇ|ㄓㄨㄥˋ,disastrous
倉庫,28,ㄘㄤ |ㄎㄨˋ,depot
長壽,28,ㄔㄤˊ|ㄕㄡˋ,longevity
抽象,28,ㄔㄡ |ㄒㄧㄤˋ,abstract
額外,28,ㄜˊ|ㄨㄞˋ,extra
非法,28,ㄈㄟ |ㄈㄚˇ,illegal
吩咐,28,ㄈㄣ |ㄈㄨˋ,to tell
風氣,28,ㄈㄥ |ㄑㄧˋ,general mood
工夫,28,ㄍㄨㄥ |ㄈㄨ ,laborer
何必,28,ㄏㄜˊ|ㄅㄧˋ,there is no need
懷抱,28,ㄏㄨㄞˊ|ㄅㄠˋ,to hug
堅固,28,ㄐㄧㄢ |ㄍㄨˋ,firm
競賽,28,ㄐㄧㄥˋ|ㄙㄞˋ,to compete
聯想,28,ㄌㄧㄢˊ|ㄒㄧㄤˇ,to associate
敏銳,28,ㄇㄧㄣˇ|ㄖㄨㄟˋ,keen
年長,28,ㄋㄧㄢˊ|ㄓㄤˇ,senior
娘家,28,ㄋㄧㄤˊ|ㄐㄧㄚ ,married woman's
拋棄,28,ㄆㄠ |ㄑㄧˋ,to abandon
品嚐,28,ㄆㄧㄣˇ|ㄔㄤˊ,to sample
強壯,28,ㄑㄧㄤˊ|ㄓㄨㄤˋ,strong
巧妙,28,ㄑㄧㄠˇ|ㄇㄧㄠˋ,ingenious
弱點,28,ㄖㄨㄛˋ|ㄉㄧㄢˇ,weak point
社團,28,ㄕㄜˋ|ㄊㄨㄢˊ,association
生動,28,ㄕㄥ |ㄉㄨㄥˋ,vivid
受苦,28,ㄕㄡˋ|ㄎㄨˇ,to suffer hardship
隨手,28,ㄙㄨㄟˊ|ㄕㄡˇ,conveniently
推理,28,ㄊㄨㄟ |ㄌㄧˇ,reasoning
往事,28,ㄨㄤˇ|ㄕˋ,past events
圍繞,28,ㄨㄟˊ|ㄖㄠˋ,to revolve around
下列,28,ㄒㄧㄚˋ|ㄌㄧㄝˋ,following
線條,28,ㄒㄧㄢˋ|ㄊㄧㄠˊ,line
消極,28,ㄒㄧㄠ |ㄐㄧˊ,negative
血壓,28,ㄒㄧㄝˇ|ㄧㄚ ,blood pressure
壓迫,28,ㄧㄚ |ㄆㄛˋ,to oppress
搖晃,28,ㄧㄠˊ|ㄏㄨㄤˋ,to rock
預備,28,ㄩˋ|ㄅㄟˋ,to prepare
爭執,28,ㄓㄥ |ㄓˊ,to dispute
支付,28,ㄓ |ㄈㄨˋ,to pay
治理,28,ㄓˋ|ㄌㄧˇ,to govern
終點,28,ㄓㄨㄥ |ㄉㄧㄢˇ,the end
中毒,28,ㄓㄨㄥˋ|ㄉㄨˊ,to be poisoned
注視,28,ㄓㄨˋ|ㄕˋ,to look attentively at
自願,28,ㄗˋ|ㄩㄢˋ,voluntary
星期天,27,ㄒㄧㄥ |ㄑㄧˊ|ㄊㄧㄢ ,Sunday
褲子,27,ㄎㄨˋ|ㄗ˙,pants
網站,27,ㄨㄤˇ|ㄓㄢˋ,website
草莓,27,ㄘㄠˇ|ㄇㄟˊ,strawberry
台語,27,ㄊㄞˊ|ㄩˇ,Taiwan Southern Min
櫃子,27,ㄍㄨㄟˋ|ㄗ˙,cabinet
老太太,27,ㄌㄠˇ|ㄊㄞˋ|ㄊㄞ˙,old lady
書法,27,ㄕㄨ |ㄈㄚˇ,calligraphy
簽名,27,ㄑㄧㄢ |ㄇㄧㄥˊ,to sign
熱門,27,ㄖㄜˋ|ㄇㄣˊ,popular
打架,27,ㄉㄚˇ|ㄐㄧㄚˋ,to fight
個子,27,ㄍㄜˋ|ㄗ˙,height
今後,27,ㄐㄧㄣ |ㄏㄡˋ,hereafter
認得,27,ㄖㄣˋ|ㄉㄜ˙,to recognize
握手,27,ㄨㄛˋ|ㄕㄡˇ,to shake hands
標題,27,ㄅㄧㄠ |ㄊㄧˊ,title
採購,27,ㄘㄞˇ|ㄍㄡˋ,to procure
打獵,27,ㄉㄚˇ|ㄌㄧㄝˋ,to go hunting
頂多,27,ㄉㄧㄥˇ|ㄉㄨㄛ ,at most
發誓,27,ㄈㄚ |ㄕˋ,to vow
高等,27,ㄍㄠ |ㄉㄥˇ,high-level
公升,27,ㄍㄨㄥ |ㄕㄥ ,liter
回復,27,ㄏㄨㄟˊ|ㄈㄨˋ,to reply
見解,27,ㄐㄧㄢˋ|ㄐㄧㄝˇ,opinion
接收,27,ㄐㄧㄝ |ㄕㄡ ,reception
魔鬼,27,ㄇㄛˊ|ㄍㄨㄟˇ,devil
品味,27,ㄆㄧㄣˇ|ㄨㄟˋ,to sample
情人,27,ㄑㄧㄥˊ|ㄖㄣˊ,lover
輕聲,27,ㄑㄧㄥ |ㄕㄥ ,quietly
攝氏,27,ㄕㄜˋ|ㄕˋ,Celsius
手下,27,ㄕㄡˇ|ㄒㄧㄚˋ,subordinates
思念,27,ㄙ |ㄋㄧㄢˋ,to think of
體育,27,ㄊㄧˇ|ㄩˋ,sports
天賦,27,ㄊㄧㄢ |ㄈㄨˋ,gift
聽覺,27,ㄊㄧㄥ |ㄐㄩㄝˊ,sense of hearing
圖像,27,ㄊㄨˊ|ㄒㄧㄤˋ,image
外人,27,ㄨㄞˋ|ㄖㄣˊ,outsider
晚年,27,ㄨㄢˇ|ㄋㄧㄢˊ,one's later years
無所謂,27,ㄨˊ|ㄙㄨㄛˇ|ㄨㄟˋ,to be indifferent
訝異,27,ㄧㄚˋ|ㄧˋ,to be surprised
要素,27,ㄧㄠˋ|ㄙㄨˋ,essential factor
夜間,27,ㄧㄝˋ|ㄐㄧㄢ ,nighttime
有害,27,ㄧㄡˇ|ㄏㄞˋ,destructive
源自,27,ㄩㄢˊ|ㄗˋ,to originate from
約定,27,ㄩㄝ |ㄉㄧㄥˋ,to agree on sth
贊同,27,ㄗㄢˋ|ㄊㄨㄥˊ,to approve of
致命,27,ㄓˋ|ㄇㄧㄥˋ,fatal
紙條,27,ㄓˇ|ㄊㄧㄠˊ,slip of paper
中華民國,27,ㄓㄨㄥ |ㄏㄨㄚˊ|ㄇㄧㄣˊ|ㄍㄨㄛˊ,Republic of China
自私,27,ㄗˋ|ㄙ ,selfish
句子,26,ㄐㄩˋ|ㄗ˙,sentence
鐘頭,26,ㄓㄨㄥ |ㄊㄡˊ,hour
叉子,26,ㄔㄚ |ㄗ˙,fork
用功,26,ㄩㄥˋ|ㄍㄨㄥ ,to be diligent
橘子,26,ㄐㄩˊ|ㄗ˙,tangerine
浴室,26,ㄩˋ|ㄕˋ,bathroom
農曆,26,ㄋㄨㄥˊ|ㄌㄧˋ,the lunar calendar
卡通,26,ㄎㄚˇ|ㄊㄨㄥ ,cartoon
假期,26,ㄐㄧㄚˋ|ㄑㄧˊ,vacation
難忘,26,ㄋㄢˊ|ㄨㄤˋ,unforgettable
悲慘,26,ㄅㄟ |ㄘㄢˇ,miserable
比喻,26,ㄅㄧˇ|ㄩˋ,to compare
編劇,26,ㄅㄧㄢ |ㄐㄩˋ,to write a play
病痛,26,ㄅㄧㄥˋ|ㄊㄨㄥˋ,slight illness
不料,26,ㄅㄨˋ|ㄌㄧㄠˋ,unexpectedly
才華,26,ㄘㄞˊ|ㄏㄨㄚˊ,talent
場地,26,ㄔㄤˇ|ㄉㄧˋ,space
尺寸,26,ㄔˊ|ㄘㄨㄣ˙,size
處方,26,ㄔㄨˇ|ㄈㄤ ,medical prescription
地帶,26,ㄉㄧˋ|ㄉㄞˋ,zone
敵意,26,ㄉㄧˊ|ㄧˋ,enmity
懂事,26,ㄉㄨㄥˇ|ㄕˋ,sensible
對比,26,ㄉㄨㄟˋ|ㄅㄧˇ,to contrast
廢水,26,ㄈㄟˋ|ㄕㄨㄟˇ,waste water
風水,26,ㄈㄥ |ㄕㄨㄟˇ,feng shui
服從,26,ㄈㄨˊ|ㄘㄨㄥˊ,to obey
搞不好,26,ㄍㄠˇ|ㄅㄨˋ|ㄏㄠˇ,maybe
績效,26,ㄐㄧ |ㄒㄧㄠˋ,performance
既有,26,ㄐㄧˋ|ㄧㄡˇ,existing
教材,26,ㄐㄧㄠˋ|ㄘㄞˊ,teaching material
接待,26,ㄐㄧㄝ |ㄉㄞˋ,to receive
流血,26,ㄌㄧㄡˊ|ㄒㄧㄝˇ,to bleed
玫瑰,26,ㄇㄟˊ|ㄍㄨㄟ ,rugosa rose
迷信,26,ㄇㄧˊ|ㄒㄧㄣˋ,superstition
滅亡,26,ㄇㄧㄝˋ|ㄨㄤˊ,to be destroyed
命名,26,ㄇㄧㄥˋ|ㄇㄧㄥˊ,to give a name to
明日,26,ㄇㄧㄥˊ|ㄖˋ,tomorrow
納入,26,ㄋㄚˋ|ㄖㄨˋ,to bring into
偶像,26,ㄡˇ|ㄒㄧㄤˋ,idol
盼望,26,ㄆㄢˋ|ㄨㄤˋ,to hope for
期刊,26,ㄑㄧˊ|ㄎㄢ ,periodical
欺騙,26,ㄑㄧ |ㄆㄧㄢˋ,to deceive
奇異,26,ㄑㄧˊ|ㄧˋ,fantastic
人民幣,26,ㄖㄣˊ|ㄇㄧㄣˊ|ㄅㄧˋ,Renminbi
仍舊,26,ㄖㄥˊ|ㄐㄧㄡˋ,still
水管,26,ㄕㄨㄟˇ|ㄍㄨㄢˇ,water pipe
提及,26,ㄊㄧˊ|ㄐㄧˊ,to mention
同年,26,ㄊㄨㄥˊ|ㄋㄧㄢˊ,the same year
想必,26,ㄒㄧㄤˇ|ㄅㄧˋ,presumably
預言,26,ㄩˋ|ㄧㄢˊ,to predict
長子,26,ㄓㄤˇ|ㄗˇ,eldest son
召集,26,ㄓㄠˋ|ㄐㄧˊ,to convene
制服,26,ㄓˋ|ㄈㄨˊ,to subdue
紙張,26,ㄓˇ|ㄓㄤ ,paper
住家,26,ㄓㄨˋ|ㄐㄧㄚ ,residence
追逐,26,ㄓㄨㄟ |ㄓㄨˊ,to chase
姓名,25,ㄒㄧㄥˋ|ㄇㄧㄥˊ,name
上床,25,ㄕㄤˋ|ㄔㄨㄤˊ,to go to bed
糖果,25,ㄊㄤˊ|ㄍㄨㄛˇ,candy
位子,25,ㄨㄟˋ|ㄗ˙,seat
自行車,25,ㄗˋ|ㄒㄧㄥˊ|ㄔㄜ ,bicycle
外公,25,ㄨㄞˋ|ㄍㄨㄥ˙,mother's father
留學,25,ㄌㄧㄡˊ|ㄒㄩㄝˊ,to study abroad
襯衫,25,ㄔㄣˋ|ㄕㄢ ,shirt
櫃檯,25,ㄍㄨㄟˋ|ㄊㄞˊ,sales counter
鉛筆,25,ㄑㄧㄢ |ㄅㄧˇ,pencil
辣椒,25,ㄌㄚˋ|ㄐㄧㄠ ,hot pepper
包裹,25,ㄅㄠ |ㄍㄨㄛˇ,to wrap up
景色,25,ㄐㄧㄥˇ|ㄙㄜˋ,scenery
目的地,25,ㄇㄨˋ|ㄉㄧˋ|ㄉㄧˋ,destination
深夜,25,ㄕㄣ |ㄧㄝˋ,very late at night
圖書,25,ㄊㄨˊ|ㄕㄨ ,books
再三,25,ㄗㄞˋ|ㄙㄢ ,over and over again
被動,25,ㄅㄟˋ|ㄉㄨㄥˋ,passive
不止,25,ㄅㄨˋ|ㄓˇ,incessantly
猜測,25,ㄘㄞ |ㄘㄜˋ,to guess
殘忍,25,ㄘㄢˊ|ㄖㄣˇ,cruel
車廂,25,ㄔㄜ |ㄒㄧㄤ ,carriage
此後,25,ㄘˇ|ㄏㄡˋ,after this
辭職,25,ㄘˊ|ㄓˊ,to resign
訂單,25,ㄉㄧㄥˋ|ㄉㄢ ,order
發言,25,ㄈㄚ |ㄧㄢˊ,to make a speech
販賣,25,ㄈㄢˋ|ㄇㄞˋ,to sell
高階,25,ㄍㄠ |ㄐㄧㄝ ,high level
工資,25,ㄍㄨㄥ |ㄗ ,wages
海浪,25,ㄏㄞˇ|ㄌㄤˋ,sea wave
黑夜,25,ㄏㄟ |ㄧㄝˋ,night
尖叫,25,ㄐㄧㄢ |ㄐㄧㄠˋ,to screech
景點,25,ㄐㄧㄥˇ|ㄉㄧㄢˇ,tourist attraction
美感,25,ㄇㄟˇ|ㄍㄢˇ,sense of beauty
美妙,25,ㄇㄟˇ|ㄇㄧㄠˋ,beautiful
面具,25,ㄇㄧㄢˋ|ㄐㄩˋ,mask
虐待,25,ㄋㄩㄝˋ|ㄉㄞˋ,to mistreat
疲勞,25,ㄆㄧˊ|ㄌㄠˊ,fatigue
偏見,25,ㄆㄧㄢ |ㄐㄧㄢˋ,prejudice
恰當,25,ㄑㄧㄚˋ|ㄉㄤˋ,appropriate
群體,25,ㄑㄩㄣˊ|ㄊㄧˇ,community
如意,25,ㄖㄨˊ|ㄧˋ,as one wants
聲響,25,ㄕㄥ |ㄒㄧㄤˇ,sound
通風,25,ㄊㄨㄥ |ㄈㄥ ,airy
彎曲,25,ㄨㄢ |ㄑㄩ ,to bend
學派,25,ㄒㄩㄝˊ|ㄆㄞˋ,school of thought
厭惡,25,ㄧㄢˋ|ㄨˋ,to loathe
永久,25,ㄩㄥˇ|ㄐㄧㄡˇ,everlasting
招牌,25,ㄓㄠ |ㄆㄞˊ,signboard
照樣,25,ㄓㄠˋ|ㄧㄤˋ,as before
指令,25,ㄓˇ|ㄌㄧㄥˋ,order
主體,25,ㄓㄨˇ|ㄊㄧˇ,main part
老闆娘,24,ㄌㄠˇ|ㄅㄢˇ|ㄋㄧㄤˊ,female owner or male
約會,24,ㄩㄝ |ㄏㄨㄟˋ,to have a date
要緊,24,ㄧㄠˋ|ㄐㄧㄣˇ,important
著急,24,ㄓㄠ |ㄐㄧˊ,to worry
現金,24,ㄒㄧㄢˋ|ㄐㄧㄣ ,cash
加熱,24,ㄐㄧㄚ |ㄖㄜˋ,to heat
`,
  tbcl_basic: `
這裡,24847,ㄓㄜˋ|ㄌㄧˇ,here
我們,16687,ㄨㄛˇ|ㄇㄣ˙,we
那裡,12349,ㄋㄚˋ|ㄌㄧˇ,there
可以,6569,ㄎㄜˇ|ㄧˇ,allowed
但是,5997,ㄉㄢˋ|ㄕˋ,but
所以,5988,ㄙㄨㄛˇ|ㄧˇ,so
他們,5981,ㄊㄚ |ㄇㄣ˙,they
因為,5943,ㄧㄣ |ㄨㄟˋ,because
沒有,5798,ㄇㄟˊ|ㄧㄡˇ,do not have
自己,5204,ㄗˋ|ㄐㄧˇ,self
時候,4450,ㄕˊ|ㄏㄡˋ,time
什麼,4404,ㄕㄣˊ|ㄇㄜ˙,what
這樣,3923,ㄓㄜˋ|ㄧㄤˋ,this kind
然後,3752,ㄖㄢˊ|ㄏㄡˋ,and then
其實,3309,ㄑㄧˊ|ㄕˊ,actually
覺得,3276,ㄐㄩㄝˊ|ㄉㄜ˙,to feel
現在,3249,ㄒㄧㄢˋ|ㄗㄞˋ,now
知道,3154,ㄓ |ㄉㄠˋ,to know
或者,3073,ㄏㄨㄛˋ|ㄓㄜˇ,or
如果,2996,ㄖㄨˊ|ㄍㄨㄛˇ,if
比較,2938,ㄅㄧˇ|ㄐㄧㄠˋ,relatively
可能,2646,ㄎㄜˇ|ㄋㄥˊ,probably
已經,2497,ㄧˇ|ㄐㄧㄥ ,already
開始,2468,ㄎㄞ |ㄕˇ,to begin to
孩子,2404,ㄏㄞˊ|ㄗ˙,kids
問題,2243,ㄨㄣˋ|ㄊㄧˊ,question
非常,2207,ㄈㄟ |ㄔㄤˊ,very much
大家,2176,ㄉㄚˋ|ㄐㄧㄚ ,everybody
一些,2123,ㄧ |ㄒㄧㄝ ,some
真的,2026,ㄓㄣ |ㄉㄜ˙,really
而且,2015,ㄦˊ|ㄑㄧㄝˇ,moreover
看到,2006,ㄎㄢˋ|ㄉㄠˋ,to see
台灣,1967,ㄊㄞˊ|ㄨㄢ ,
應該,1958,ㄧㄥ |ㄍㄞ ,ought to
時間,1928,ㄕˊ|ㄐㄧㄢ ,time
工作,1898,ㄍㄨㄥ |ㄗㄨㄛˋ,work
裡面,1882,ㄌㄧˇ|ㄇㄧㄢˋ,inside
可是,1878,ㄎㄜˇ|ㄕˋ,but
一樣,1848,ㄧ |ㄧㄤˋ,same
生活,1841,ㄕㄥ |ㄏㄨㄛˊ,life
怎麼,1839,ㄗㄣˇ|ㄇㄜ˙,how
老師,1747,ㄌㄠˇ|ㄕ ,teacher
地方,1746,ㄉㄧˋ|ㄈㄤ ,place
媽媽,1744,ㄇㄚ |ㄇㄚ˙,mother
你們,1708,ㄋㄧˇ|ㄇㄣ˙,you
東西,1681,ㄉㄨㄥ |ㄒㄧ˙,things
還是,1656,ㄏㄞˊ|ㄕˋ,or
第一,1561,ㄉㄧˋ|ㄧ ,the first
需要,1473,ㄒㄩ |ㄧㄠˋ,to need
不過,1436,ㄅㄨˋ|ㄍㄨㄛˋ,but
重要,1423,ㄓㄨㄥˋ|ㄧㄠˋ,important
希望,1415,ㄒㄧ |ㄨㄤˋ,to hope
一定,1399,ㄧ |ㄉㄧㄥˋ,certainly
發現,1391,ㄈㄚ |ㄒㄧㄢˋ,to discover
世界,1380,ㄕˋ|ㄐㄧㄝˋ,world
今天,1361,ㄐㄧㄣ |ㄊㄧㄢ ,today
雖然,1337,ㄙㄨㄟ |ㄖㄢˊ,although
這麼,1319,ㄓㄜˋ|ㄇㄜ˙,so
事情,1301,ㄕˋ|ㄑㄧㄥˊ,thing
一直,1289,ㄧ |ㄓˊ,straightforward
那麼,1283,ㄋㄚˋ|ㄇㄜ˙,so
為什麼,1259,ㄨㄟˋ|ㄕㄣˊ|ㄇㄜ˙,why
另外,1251,ㄌㄧㄥˋ|ㄨㄞˋ,separately
剛剛,1235,ㄍㄤ |ㄍㄤ ,just now
常常,1198,ㄔㄤˊ|ㄔㄤˊ,often
當然,1174,ㄉㄤ |ㄖㄢˊ,of course
研究,1169,ㄧㄢˊ|ㄐㄧㄡˋ,to study
其他,1161,ㄑㄧˊ|ㄊㄚ ,other
必須,1154,ㄅㄧˋ|ㄒㄩ ,to have to
一點,1144,ㄧ |ㄉㄧㄢˇ,a little
先生,1136,ㄒㄧㄢ |ㄕㄥ ,Mister
不同,1109,ㄅㄨˋ|ㄊㄨㄥˊ,different
認為,1103,ㄖㄣˋ|ㄨㄟˊ,to think
喜歡,1071,ㄒㄧˇ|ㄏㄨㄢ ,to like
國家,1057,ㄍㄨㄛˊ|ㄐㄧㄚ ,nation
一起,1055,ㄧ |ㄑㄧˇ,together
發生,1044,ㄈㄚ |ㄕㄥ ,to happen
爸爸,1032,ㄅㄚˋ|ㄅㄚ˙,father
最後,1023,ㄗㄨㄟˋ|ㄏㄡˋ,finally
社會,1023,ㄕㄜˋ|ㄏㄨㄟˋ,society
許多,1020,ㄒㄩˇ|ㄉㄨㄛ ,many
一下子,1005,ㄧ |ㄒㄧㄚˋ|ㄗ˙,in a short while
所有,991,ㄙㄨㄛˇ|ㄧㄡˇ,all
以後,990,ㄧˇ|ㄏㄡˋ,after
關係,990,ㄍㄨㄢ |ㄒㄧˋ,relation
特別,950,ㄊㄜˋ|ㄅㄧㄝˊ,special
環境,944,ㄏㄨㄢˊ|ㄐㄧㄥˋ,environment
大概,920,ㄉㄚˋ|ㄍㄞˋ,probably
好像,919,ㄏㄠˇ|ㄒㄧㄤˋ,it seems…
後來,919,ㄏㄡˋ|ㄌㄞˊ,afterwards
朋友,909,ㄆㄥˊ|ㄧㄡˇ,friend
告訴,909,ㄍㄠˋ|ㄙㄨˋ,to let others know
感覺,907,ㄍㄢˇ|ㄐㄩㄝˊ,feeling
起來,903,ㄑㄧˇ|ㄌㄞˊ,to get up
只要,887,ㄓˇ|ㄧㄠˋ,as long as
學習,877,ㄒㄩㄝˊ|ㄒㄧˊ,to study
影響,868,ㄧㄥˇ|ㄒㄧㄤˇ,to affect
以前,866,ㄧˇ|ㄑㄧㄢˊ,before
結果,863,ㄐㄧㄝˊ|ㄍㄨㄛˇ,result
或是,857,ㄏㄨㄛˋ|ㄕˋ,or
公司,849,ㄍㄨㄥ |ㄙ ,company
當時,842,ㄉㄤ |ㄕˊ,then
別人,837,ㄅㄧㄝˊ|ㄖㄣˊ,other people
聲音,808,ㄕㄥ |ㄧㄣ ,voice
除了,803,ㄔㄨˊ|ㄌㄜ˙,except
學校,800,ㄒㄩㄝˊ|ㄒㄧㄠˋ,school
小孩,787,ㄒㄧㄠˇ|ㄏㄞˊ,kids
部分,787,ㄅㄨˋ|ㄈㄣˋ,parts of
有時候,770,ㄧㄡˇ|ㄕˊ|ㄏㄡˋ,sometimes
容易,766,ㄖㄨㄥˊ|ㄧˋ,easy
完全,763,ㄨㄢˊ|ㄑㄩㄢˊ,completely
一般,757,ㄧ |ㄅㄢ ,common
故事,742,ㄍㄨˋ|ㄕˋ,story
自然,735,ㄗˋ|ㄖㄢˊ,natural
醫生,732,ㄧ |ㄕㄥ ,doctor
學生,721,ㄒㄩㄝˊ|ㄕㄥ ,student
了解,714,ㄌㄧㄠˇ|ㄐㄧㄝˇ,to understand
機會,690,ㄐㄧ |ㄏㄨㄟˋ,opportunity
方法,688,ㄈㄤ |ㄈㄚˇ,method
身體,671,ㄕㄣ |ㄊㄧˇ,body
同時,666,ㄊㄨㄥˊ|ㄕˊ,at the same time
幫助,665,ㄅㄤ |ㄓㄨˋ,to help
謝謝,656,ㄒㄧㄝˋ|ㄒㄧㄝ˙,thanks
總是,651,ㄗㄨㄥˇ|ㄕˋ,always
文化,647,ㄨㄣˊ|ㄏㄨㄚˋ,culture
決定,642,ㄐㄩㄝˊ|ㄉㄧㄥˋ,to decide
經過,634,ㄐㄧㄥ |ㄍㄨㄛˋ,to pass
健康,625,ㄐㄧㄢˋ|ㄎㄤ ,healthy
教育,620,ㄐㄧㄠˋ|ㄩˋ,education
活動,613,ㄏㄨㄛˊ|ㄉㄨㄥˋ,activity
經驗,602,ㄐㄧㄥ |ㄧㄢˋ,experience
大學,599,ㄉㄚˋ|ㄒㄩㄝˊ,university
車子,595,ㄔㄜ |ㄗ˙,car or other vehicle
歷史,589,ㄌㄧˋ|ㄕˇ,history
辦法,584,ㄅㄢˋ|ㄈㄚˇ,method
父親,569,ㄈㄨˋ|ㄑㄧㄣ ,father
準備,568,ㄓㄨㄣˇ|ㄅㄟˋ,to prepare
父母,568,ㄈㄨˋ|ㄇㄨˇ,parents
能力,562,ㄋㄥˊ|ㄌㄧˋ,ability
其中,560,ㄑㄧˊ|ㄓㄨㄥ ,among
家庭,555,ㄐㄧㄚ |ㄊㄧㄥˊ,family
包括,554,ㄅㄠ |ㄎㄨㄛˋ,to include
怎麼樣,553,ㄗㄣˇ|ㄇㄜ˙|ㄧㄤˋ,How about...?
簡單,551,ㄐㄧㄢˇ|ㄉㄢ ,simple
嚴重,550,ㄧㄢˊ|ㄓㄨㄥˋ,serious
努力,548,ㄋㄨˇ|ㄌㄧˋ,to make great efforts
運動,545,ㄩㄣˋ|ㄉㄨㄥˋ,to exercise
得到,545,ㄉㄜˊ|ㄉㄠˋ,to get
相信,539,ㄒㄧㄤ |ㄒㄧㄣˋ,to believe in
成功,535,ㄔㄥˊ|ㄍㄨㄥ ,to succeed
相當,534,ㄒㄧㄤ |ㄉㄤ ,quit
哪裡,528,ㄋㄚˇ|ㄌㄧˇ,where
選擇,519,ㄒㄩㄢˇ|ㄗㄜˊ,to choose
原來,519,ㄩㄢˊ|ㄌㄞˊ,original
計畫,514,ㄐㄧˋ|ㄏㄨㄚˋ,plan
母親,511,ㄇㄨˇ|ㄑㄧㄣ ,mother
方面,508,ㄈㄤ |ㄇㄧㄢˋ,aspect
原因,503,ㄩㄢˊ|ㄧㄣ ,reason
精神,502,ㄐㄧㄥ |ㄕㄣˊ,energy
清楚,500,ㄑㄧㄥ |ㄔㄨˇ,to be clear
找到,500,ㄓㄠˇ|ㄉㄠˋ,searched and found
小朋友,494,ㄒㄧㄠˇ|ㄆㄥˊ|ㄧㄡˇ,children
旁邊,492,ㄆㄤˊ|ㄅㄧㄢ ,by the side of
食物,490,ㄕˊ|ㄨˋ,food
利用,482,ㄌㄧˋ|ㄩㄥˋ,to make use of
多少,479,ㄉㄨㄛ |ㄕㄠˇ,how many
一切,477,ㄧ |ㄑㄧㄝˋ,everything
直接,472,ㄓˊ|ㄐㄧㄝ ,directly
當中,472,ㄉㄤ |ㄓㄨㄥ ,among
認識,462,ㄖㄣˋ|ㄕˋ,to know
回到,456,ㄏㄨㄟˊ|ㄉㄠˋ,to return to
小時,455,ㄒㄧㄠˇ|ㄕˊ,hour
意思,448,ㄧˋ|ㄙ˙,meaning
離開,445,ㄌㄧˊ|ㄎㄞ ,to leave
尤其,443,ㄧㄡˊ|ㄑㄧˊ,especially
城市,438,ㄔㄥˊ|ㄕˋ,city
傳統,437,ㄔㄨㄢˊ|ㄊㄨㄥˇ,tradition
姊姊,436,ㄐㄧㄝˇ|ㄐㄧㄝ˙,elder sister
記得,435,ㄐㄧˋ|ㄉㄜ˙,to remember
聽到,434,ㄊㄧㄥ |ㄉㄠˋ,heard
照顧,433,ㄓㄠˋ|ㄍㄨˋ,to take care of
有點,431,ㄧㄡˇ|ㄉㄧㄢˇ,a little
叫做,428,ㄐㄧㄠˋ|ㄗㄨㄛˋ,to be called
例如,427,ㄌㄧˋ|ㄖㄨˊ,for example
兒子,426,ㄦˊ|ㄗ˙,son
願意,425,ㄩㄢˋ|ㄧˋ,be willing to
也許,422,ㄧㄝˇ|ㄒㄩˇ,perhaps
快樂,421,ㄎㄨㄞˋ|ㄌㄜˋ,happy
想法,419,ㄒㄧㄤˇ|ㄈㄚˇ,idea
擔心,410,ㄉㄢ |ㄒㄧㄣ ,to worry about
環保,409,ㄏㄨㄢˊ|ㄅㄠˇ,environmental protection
要求,409,ㄧㄠ |ㄑㄧㄡˊ,to claim
安全,408,ㄢ |ㄑㄩㄢˊ,safe
太太,407,ㄊㄞˋ|ㄊㄞ˙,wife
同樣,406,ㄊㄨㄥˊ|ㄧㄤˋ,same
不管,404,ㄅㄨˋ|ㄍㄨㄢˇ,no matter
習慣,398,ㄒㄧˊ|ㄍㄨㄢˋ,habit
衣服,394,ㄧ |ㄈㄨˊ,clothing
參加,392,ㄘㄢ |ㄐㄧㄚ ,to join
知識,391,ㄓ |ㄕˋ,knowledge
女兒,388,ㄋㄩˇ|ㄦˊ,daughter
今年,387,ㄐㄧㄣ |ㄋㄧㄢˊ,this year
眼睛,385,ㄧㄢˇ|ㄐㄧㄥ ,eye
晚上,377,ㄨㄢˇ|ㄕㄤˋ,at night
困難,377,ㄎㄨㄣˋ|ㄋㄢˊ,difficult
同學,373,ㄊㄨㄥˊ|ㄒㄩㄝˊ,classmate
辛苦,369,ㄒㄧㄣ |ㄎㄨˇ,hard
歡迎,365,ㄏㄨㄢ |ㄧㄥˊ,to welcome
資料,365,ㄗ |ㄌㄧㄠˋ,information
市場,364,ㄕˋ|ㄔㄤˇ,market
年輕,363,ㄋㄧㄢˊ|ㄑㄧㄥ ,young
不但,363,ㄅㄨˋ|ㄉㄢˋ,not only
幫忙,362,ㄅㄤ |ㄇㄤˊ,to help
討論,362,ㄊㄠˇ|ㄌㄨㄣˋ,to discuss
分鐘,357,ㄈㄣ |ㄓㄨㄥ ,minute
全部,356,ㄑㄩㄢˊ|ㄅㄨˋ,all
醫院,355,ㄧ |ㄩㄢˋ,hospital
最近,355,ㄗㄨㄟˋ|ㄐㄧㄣˋ,recently
中心,354,ㄓㄨㄥ |ㄒㄧㄣ ,center
電影,352,ㄉㄧㄢˋ|ㄧㄥˇ,movie
本來,351,ㄅㄣˇ|ㄌㄞˊ,originally
注意,351,ㄓㄨˋ|ㄧˋ,pay attention to
看起來,350,ㄎㄢˋ|ㄑㄧˇ|ㄌㄞˊ,It looks
帶來,349,ㄉㄞˋ|ㄌㄞˊ,to bring about
高興,347,ㄍㄠ |ㄒㄧㄥˋ,glad
以為,346,ㄧˇ|ㄨㄟˊ,thought
回答,346,ㄏㄨㄟˊ|ㄉㄚˊ,to reply
電腦,343,ㄉㄧㄢˋ|ㄋㄠˇ,computer
有的,343,ㄧㄡˇ|ㄉㄜ˙,some
加上,343,ㄐㄧㄚ |ㄕㄤˋ,plus
接著,343,ㄐㄧㄝ |ㄓㄜ˙,then
保護,342,ㄅㄠˇ|ㄏㄨˋ,to protect
教授,342,ㄐㄧㄠˋ|ㄕㄡˋ,professor
房子,332,ㄈㄤˊ|ㄗ˙,house
家人,330,ㄐㄧㄚ |ㄖㄣˊ,family members
不用,327,ㄅㄨˋ|ㄩㄥˋ,need not
小姐,323,ㄒㄧㄠˇ|ㄐㄧㄝˇ,Miss
馬上,321,ㄇㄚˇ|ㄕㄤˋ,immediately
空氣,318,ㄎㄨㄥ |ㄑㄧˋ,air
樣子,315,ㄧㄤˋ|ㄗ˙,appearance
等等,314,ㄉㄥˇ|ㄉㄥˇ,etc.
病人,312,ㄅㄧㄥˋ|ㄖㄣˊ,patient
漂亮,309,ㄆㄧㄠˋ|ㄌㄧㄤˋ,beautiful
建議,307,ㄐㄧㄢˋ|ㄧˋ,suggestion
語言,306,ㄩˇ|ㄧㄢˊ,language
趕快,305,ㄍㄢˇ|ㄎㄨㄞˋ,quickly
服務,302,ㄈㄨˊ|ㄨˋ,to serve
不錯,301,ㄅㄨˋ|ㄘㄨㄛˋ,not bad
差不多,299,ㄔㄚ |ㄅㄨˋ|ㄉㄨㄛ ,about the same
例子,298,ㄌㄧˋ|ㄗ˙,example
經常,298,ㄐㄧㄥ |ㄔㄤˊ,often
颱風,294,ㄊㄞˊ|ㄈㄥ ,typhoon
心情,294,ㄒㄧㄣ |ㄑㄧㄥˊ,mood
名字,293,ㄇㄧㄥˊ|ㄗ˙,name
以上,289,ㄧˇ|ㄕㄤˋ,above
看見,287,ㄎㄢˋ|ㄐㄧㄢˋ,saw
自由,285,ㄗˋ|ㄧㄡˊ,free
附近,280,ㄈㄨˋ|ㄐㄧㄣˋ,neatby
介紹,280,ㄐㄧㄝˋ|ㄕㄠˋ,to introduce
那樣,278,ㄋㄚˋ|ㄧㄤˋ,that kind of
結束,276,ㄐㄧㄝˊ|ㄕㄨˋ,end
說話,275,ㄕㄨㄛ |ㄏㄨㄚˋ,to talk
美麗,274,ㄇㄟˇ|ㄌㄧˋ,beautiful
程度,273,ㄔㄥˊ|ㄉㄨˋ,degree
方向,270,ㄈㄤ |ㄒㄧㄤˋ,direction
夏天,265,ㄒㄧㄚˋ|ㄊㄧㄢ ,summer
味道,264,ㄨㄟˋ|ㄉㄠˋ,taste
哥哥,261,ㄍㄜ |ㄍㄜ˙,elder brother
長大,261,ㄓㄤˇ|ㄉㄚˋ,to grow up
從來,259,ㄘㄨㄥˊ|ㄌㄞˊ,from then till now
目的,259,ㄇㄨˋ|ㄉㄧˋ,purpose
興趣,258,ㄒㄧㄥˋ|ㄑㄩˋ,interest
適合,257,ㄕˋ|ㄏㄜˊ,to suit
天氣,255,ㄊㄧㄢ |ㄑㄧˋ,weather
平常,255,ㄆㄧㄥˊ|ㄔㄤˊ,commonality
嘴巴,254,ㄗㄨㄟˇ|ㄅㄚ˙,mouth
前面,252,ㄑㄧㄢˊ|ㄇㄧㄢˋ,front
音樂,252,ㄧㄣ |ㄩㄝˋ,music
電視,251,ㄉㄧㄢˋ|ㄕˋ,television
立刻,249,ㄌㄧˋ|ㄎㄜˋ,immediately
開心,247,ㄎㄞ |ㄒㄧㄣ ,happy
小心,246,ㄒㄧㄠˇ|ㄒㄧㄣ ,be careful
合作,245,ㄏㄜˊ|ㄗㄨㄛˋ,to cooperate
大人,244,ㄉㄚˋ|ㄖㄣˊ,adults
大陸,243,ㄉㄚˋ|ㄌㄨˋ,continent
有趣,242,ㄧㄡˇ|ㄑㄩˋ,interesting
剛好,242,ㄍㄤ |ㄏㄠˇ,appropriate
情形,242,ㄑㄧㄥˊ|ㄒㄧㄥˊ,situation
正常,242,ㄓㄥˋ|ㄔㄤˊ,normal
電話,239,ㄉㄧㄢˋ|ㄏㄨㄚˋ,telephone
垃圾,239,ㄌㄜˋ|ㄙㄜˋ,garbage
網路,235,ㄨㄤˇ|ㄌㄨˋ,internet
早上,233,ㄗㄠˇ|ㄕㄤˋ,morning
冬天,233,ㄉㄨㄥ |ㄊㄧㄢ ,winter
聽說,233,ㄊㄧㄥ |ㄕㄨㄛ ,heard that…
怎麼辦,233,ㄗㄣˇ|ㄇㄜ˙|ㄅㄢˋ,What should someone do?
報告,231,ㄅㄠˋ|ㄍㄠˋ,to make a report
關心,231,ㄍㄨㄢ |ㄒㄧㄣ ,to be thoughtful for
危險,231,ㄨㄟˊ|ㄒㄧㄢˇ,dangerous
速度,229,ㄙㄨˋ|ㄉㄨˋ,speed
屋子,227,ㄨ |ㄗ˙,room
杯子,226,ㄅㄟ |ㄗ˙,cup
相片,225,ㄒㄧㄤˋ|ㄆㄧㄢˋ,photo
答案,222,ㄉㄚˊ|ㄢˋ,answer
比賽,221,ㄅㄧˇ|ㄙㄞˋ,to compete
房間,220,ㄈㄤˊ|ㄐㄧㄢ ,room
讀書,219,ㄉㄨˊ|ㄕㄨ ,to read
聰明,216,ㄘㄨㄥ |ㄇㄧㄥˊ,to be smart
中間,215,ㄓㄨㄥ |ㄐㄧㄢ ,center
太陽,215,ㄊㄞˋ|ㄧㄤˊ,sun
左右,214,ㄗㄨㄛˇ|ㄧㄡˋ,about
奇怪,213,ㄑㄧˊ|ㄍㄨㄞˋ,strange
明天,209,ㄇㄧㄥˊ|ㄊㄧㄢ ,tomorrow
桌子,209,ㄓㄨㄛ |ㄗ˙,table
緊張,209,ㄐㄧㄣˇ|ㄓㄤ ,nervous
年紀,209,ㄋㄧㄢˊ|ㄐㄧˋ,age
日子,209,ㄖˋ|ㄗ˙,a  date
乾淨,208,ㄍㄢ |ㄐㄧㄥˋ,clean
顏色,207,ㄧㄢˊ|ㄙㄜˋ,colour
生氣,207,ㄕㄥ |ㄑㄧˋ,angry
剛才,207,ㄍㄤ |ㄘㄞˊ,just now
一共,206,ㄧ |ㄍㄨㄥˋ,altogether
害怕,206,ㄏㄞˋ|ㄆㄚˋ,to fear
兄弟,205,ㄒㄩㄥ |ㄉㄧˋ,brothers
標準,202,ㄅㄧㄠ |ㄓㄨㄣˇ,standard
畢業,201,ㄅㄧˋ|ㄧㄝˋ,to graduate
吃飯,200,ㄔ |ㄈㄢˋ,to eat
老人,200,ㄌㄠˇ|ㄖㄣˊ,elderly
做到,200,ㄗㄨㄛˋ|ㄉㄠˋ,achieved
聊天,199,ㄌㄧㄠˊ|ㄊㄧㄢ ,to chat
銀行,199,ㄧㄣˊ|ㄏㄤˊ,bank
新聞,199,ㄒㄧㄣ |ㄨㄣˊ,news
季節,198,ㄐㄧˋ|ㄐㄧㄝˊ,season
身邊,197,ㄕㄣ |ㄅㄧㄢ ,at one's side
現代,197,ㄒㄧㄢˋ|ㄉㄞˋ,modern times
只好,195,ㄓˇ|ㄏㄠˇ,have no choice but to
練習,194,ㄌㄧㄢˋ|ㄒㄧˊ,to practice
小時候,193,ㄒㄧㄠˇ|ㄕˊ|ㄏㄡˋ,childhood
意見,193,ㄧˋ|ㄐㄧㄢˋ,suggestion
老闆,192,ㄌㄠˇ|ㄅㄢˇ,boss
遊戲,191,ㄧㄡˊ|ㄒㄧˋ,game
留下,190,ㄌㄧㄡˊ|ㄒㄧㄚˋ,leave
污染,188,ㄨ |ㄖㄢˇ,to pollute
認真,187,ㄖㄣˋ|ㄓㄣ ,to be serious
弟弟,184,ㄉㄧˋ|ㄉㄧ˙,younger brother
春天,183,ㄔㄨㄣ |ㄊㄧㄢ ,spring
客人,183,ㄎㄜˋ|ㄖㄣˊ,customer
上課,182,ㄕㄤˋ|ㄎㄜˋ,t give lessons
結婚,182,ㄐㄧㄝˊ|ㄏㄨㄣ ,to marry
等到,182,ㄉㄥˇ|ㄉㄠˋ,wait until
休息,179,ㄒㄧㄡ |ㄒㄧˊ,to rest
消息,179,ㄒㄧㄠ |ㄒㄧˊ,news
妹妹,178,ㄇㄟˋ|ㄇㄟ˙,younger sister
方便,178,ㄈㄤ |ㄅㄧㄢˋ,convenient
雜誌,178,ㄗㄚˊ|ㄓˋ,magazine
要是,177,ㄧㄠˋ|ㄕˋ,if
到處,177,ㄉㄠˋ|ㄔㄨˋ,everywhere
窗戶,175,ㄔㄨㄤ |ㄏㄨˋ,window
可愛,173,ㄎㄜˇ|ㄞˋ,cute
進步,172,ㄐㄧㄣˋ|ㄅㄨˋ,to improve
一半,172,ㄧ |ㄅㄢˋ,half
出生,172,ㄔㄨ |ㄕㄥ ,to be born
汽車,168,ㄑㄧˋ|ㄔㄜ ,car
同意,168,ㄊㄨㄥˊ|ㄧˋ,to agree with
做法,168,ㄗㄨㄛˋ|ㄈㄚˇ,way of handling or
舒服,167,ㄕㄨ |ㄈㄨ˙,feel well
肚子,164,ㄉㄨˋ|ㄗ˙,belly
看法,163,ㄎㄢˋ|ㄈㄚˇ,view
去年,162,ㄑㄩˋ|ㄋㄧㄢˊ,last year
禮拜,162,ㄌㄧˇ|ㄅㄞˋ,week
小學,161,ㄒㄧㄠˇ|ㄒㄩㄝˊ,elementary school
最好,160,ㄗㄨㄟˋ|ㄏㄠˇ,had better
正式,159,ㄓㄥˋ|ㄕˋ,formal
鞋子,158,ㄒㄧㄝˊ|ㄗ˙,shoe
不必,157,ㄅㄨˋ|ㄅㄧˋ,need not
刀子,156,ㄉㄠ |ㄗ˙,knife
以下,155,ㄧˇ|ㄒㄧㄚˋ,under
麻煩,154,ㄇㄚˊ|ㄈㄢˊ,troublesome
可怕,154,ㄎㄜˇ|ㄆㄚˋ,terrible
睡覺,153,ㄕㄨㄟˋ|ㄐㄧㄠˋ,to sleep
頭髮,153,ㄊㄡˊ|ㄈㄚˇ,hair
水果,152,ㄕㄨㄟˇ|ㄍㄨㄛˇ,fruit
作業,150,ㄗㄨㄛˋ|ㄧㄝˋ,school assignment
生病,148,ㄕㄥ |ㄅㄧㄥˋ,get sick
下午,147,ㄒㄧㄚˋ|ㄨˇ,afternoon
公園,147,ㄍㄨㄥ |ㄩㄢˊ,park
咖啡,144,ㄎㄚ |ㄈㄟ ,coffee
飛機,144,ㄈㄟ |ㄐㄧ ,aircraft
女生,144,ㄋㄩˇ|ㄕㄥ ,girl
沒想到,144,ㄇㄟˊ|ㄒㄧㄤˇ|ㄉㄠˋ,didn't expect
星期,143,ㄒㄧㄥ |ㄑㄧˊ,week
叔叔,143,ㄕㄨˊ|ㄕㄨ˙,uncle
底下,143,ㄉㄧˇ|ㄒㄧㄚˋ,under
秋天,142,ㄑㄧㄡ |ㄊㄧㄢ ,autumn
忘記,142,ㄨㄤˋ|ㄐㄧˋ,to forget
教室,138,ㄐㄧㄠˋ|ㄕˋ,classroom
爺爺,138,ㄧㄝˊ|ㄧㄝ˙,grandfather
昨天,137,ㄗㄨㄛˊ|ㄊㄧㄢ ,yesterday
功課,136,ㄍㄨㄥ |ㄎㄜˋ,homework
輕鬆,136,ㄑㄧㄥ |ㄙㄨㄥ ,to be simple and easy
主人,135,ㄓㄨˇ|ㄖㄣˊ,owner
沒關係,134,ㄇㄟˊ|ㄍㄨㄢ |ㄒㄧ˙,It's ok. That’s fine.
餐廳,133,ㄘㄢ |ㄊㄧㄥ ,restaurant
火車,133,ㄏㄨㄛˇ|ㄔㄜ ,train
成績,133,ㄔㄥˊ|ㄐㄧ ,achievement
打算,133,ㄉㄚˇ|ㄙㄨㄢˋ,to plan
旅行,131,ㄌㄩˇ|ㄒㄧㄥˊ,to travel
好處,131,ㄏㄠˇ|ㄔㄨˋ,benefit
交通,131,ㄐㄧㄠ |ㄊㄨㄥ ,traffic
辦公室,129,ㄅㄢˋ|ㄍㄨㄥ |ㄕˋ,office
男生,128,ㄋㄢˊ|ㄕㄥ ,male
瓶子,128,ㄆㄧㄥˊ|ㄗ˙,bottle
英文,124,ㄧㄥ |ㄨㄣˊ,English
一會,124,ㄧ |ㄏㄨㄟˇ,for a while
加油,123,ㄐㄧㄚ |ㄧㄡˊ,to cheer someone up
多麼,123,ㄉㄨㄛˊ|ㄇㄜ˙,how
可惜,122,ㄎㄜˇ|ㄒㄧˊ,it is a pity
廚房,121,ㄔㄨˊ|ㄈㄤˊ,kitchen
出門,119,ㄔㄨ |ㄇㄣˊ,to go out
不停,119,ㄅㄨˋ|ㄊㄧㄥˊ,incessant
國小,119,ㄍㄨㄛˊ|ㄒㄧㄠˇ,elementary school
請問,118,ㄑㄧㄥˇ|ㄨㄣˋ,May I ask......?
考試,118,ㄎㄠˇ|ㄕˋ,examination
手錶,117,ㄕㄡˇ|ㄅㄧㄠˇ,watch
禮物,117,ㄌㄧˇ|ㄨˋ,gift
法律,116,ㄈㄚˇ|ㄌㄩˋ,law
上班,114,ㄕㄤˋ|ㄅㄢ ,to go to work
地點,112,ㄉㄧˋ|ㄉㄧㄢˇ,location
正好,111,ㄓㄥˋ|ㄏㄠˇ,just right
走路,110,ㄗㄡˇ|ㄌㄨˋ,to walk
報紙,110,ㄅㄠˋ|ㄓˇ,newspaper
上學,110,ㄕㄤˋ|ㄒㄩㄝˊ,go to school
還好,109,ㄏㄞˊ|ㄏㄠˇ,fortunately
流行,109,ㄌㄧㄡˊ|ㄒㄧㄥˊ,popular
新鮮,108,ㄒㄧㄣ |ㄒㄧㄢ ,fresh
麵包,106,ㄇㄧㄢˋ|ㄅㄠ ,bread
椅子,106,ㄧˇ|ㄗ˙,chair
對不起,102,ㄉㄨㄟˋ|ㄅㄨˋ|ㄑㄧˇ,sorry
比方說,102,ㄅㄧˇ|ㄈㄤ |ㄕㄨㄛ ,for example
盤子,101,ㄆㄢˊ|ㄗ˙,plate
手機,100,ㄕㄡˇ|ㄐㄧ ,cell phone
鼻子,100,ㄅㄧˊ|ㄗ˙,nose
便宜,99,ㄆㄧㄢˊ|ㄧˊ,cheap
高中,99,ㄍㄠ |ㄓㄨㄥ ,senior high school
晚餐,97,ㄨㄢˇ|ㄘㄢ ,dinner
下雨,97,ㄒㄧㄚˋ|ㄩˇ,to rain
地圖,97,ㄉㄧˋ|ㄊㄨˊ,map
難過,96,ㄋㄢˊ|ㄍㄨㄛˋ,to be sad
生意,96,ㄕㄥ |ㄧˋ,business
聽見,95,ㄊㄧㄥ |ㄐㄧㄢˋ,to hear
白天,94,ㄅㄞˊ|ㄊㄧㄢ ,daytime
北部,94,ㄅㄟˇ|ㄅㄨˋ,northern part
別的,93,ㄅㄧㄝˊ|ㄉㄜ˙,other
鄰居,93,ㄌㄧㄣˊ|ㄐㄩ ,neighbor
念書,91,ㄋㄧㄢˋ|ㄕㄨ ,to study
鳳梨,91,ㄈㄥˋ|ㄌㄧˊ,pineapple
院子,91,ㄩㄢˋ|ㄗ˙,courtyard
跑步,88,ㄆㄠˇ|ㄅㄨˋ,to run
早餐,87,ㄗㄠˇ|ㄘㄢ ,breakfast
門口,86,ㄇㄣˊ|ㄎㄡˇ,doorway
耳朵,85,ㄦˇ|ㄉㄨㄛ˙,ear
奶奶,84,ㄋㄞˇ|ㄋㄞ˙,grandmother
筷子,83,ㄎㄨㄞˋ|ㄗ˙,chopsticks
午餐,83,ㄨˇ|ㄘㄢ ,lunch
放心,83,ㄈㄤˋ|ㄒㄧㄣ ,to feel relieved
開車,81,ㄎㄞ |ㄔㄜ ,to drive
有名,81,ㄧㄡˇ|ㄇㄧㄥˊ,famous
參觀,81,ㄘㄢ |ㄍㄨㄢ ,to look around
腳踏車,80,ㄐㄧㄠˇ|ㄊㄚˋ|ㄔㄜ ,bicycle
香蕉,80,ㄒㄧㄤ |ㄐㄧㄠ ,banana
帽子,78,ㄇㄠˋ|ㄗ˙,hat
有用,78,ㄧㄡˇ|ㄩㄥˋ,useful
見面,77,ㄐㄧㄢˋ|ㄇㄧㄢˋ,to meet
外國,76,ㄨㄞˋ|ㄍㄨㄛˊ,foreign country
工人,76,ㄍㄨㄥ |ㄖㄣˊ,worker
圖書館,75,ㄊㄨˊ|ㄕㄨ |ㄍㄨㄢˇ,library
公路,75,ㄍㄨㄥ |ㄌㄨˋ,highway
中文,74,ㄓㄨㄥ |ㄨㄣˊ,Chinese language
阿姨,74,ㄚ |ㄧˊ,aunt
旅館,74,ㄌㄩˇ|ㄍㄨㄢˇ,hotel
箱子,73,ㄒㄧㄤ |ㄗ˙,box
豆子,72,ㄉㄡˋ|ㄗ˙,bean
中午,71,ㄓㄨㄥ |ㄨˇ,noon
東方,71,ㄉㄨㄥ |ㄈㄤ ,east
孫子,71,ㄙㄨㄣ |ㄗ˙,grandson
番茄,70,ㄈㄢ |ㄑㄧㄝˊ,tomato
校園,70,ㄒㄧㄠˋ|ㄩㄢˊ,campus
不好意思,69,ㄅㄨˋ|ㄏㄠˇ|ㄧˋ|ㄙ˙,to feel embarrassed
大樓,69,ㄉㄚˋ|ㄌㄡˊ,building
盒子,69,ㄏㄜˊ|ㄗ˙,box
無聊,69,ㄨˊ|ㄌㄧㄠˊ,boring
飲料,67,ㄧㄣˇ|ㄌㄧㄠˋ,drink
大門,66,ㄉㄚˋ|ㄇㄣˊ,entrance
蘋果,66,ㄆㄧㄥˊ|ㄍㄨㄛˇ,apple
畫家,66,ㄏㄨㄚˋ|ㄐㄧㄚ ,painter
飯店,65,ㄈㄢˋ|ㄉㄧㄢˋ,hotel
客廳,65,ㄎㄜˋ|ㄊㄧㄥ ,living room
唱歌,64,ㄔㄤˋ|ㄍㄜ ,to sing a song
從前,64,ㄘㄨㄥˊ|ㄑㄧㄢˊ,formerly
護士,64,ㄏㄨˋ|ㄕˋ,nurse
打工,64,ㄉㄚˇ|ㄍㄨㄥ ,to work a temporary or
題目,64,ㄊㄧˊ|ㄇㄨˋ,topic
牛奶,63,ㄋㄧㄡˊ|ㄋㄞˇ,milk
出口,63,ㄔㄨ |ㄎㄡˇ,exit
月亮,63,ㄩㄝˋ|ㄌㄧㄤˋ,moon
鄉下,62,ㄒㄧㄤ |ㄒㄧㄚˋ,countryside
感冒,61,ㄍㄢˇ|ㄇㄠˋ,to catch cold
開玩笑,61,ㄎㄞ |ㄨㄢˊ|ㄒㄧㄠˋ,to play a joke
生日,60,ㄕㄥ |ㄖˋ,birthday
風景,60,ㄈㄥ |ㄐㄧㄥˇ,scenery
機場,60,ㄐㄧ |ㄔㄤˇ,airport
廁所,60,ㄘㄜˋ|ㄙㄨㄛˇ,toilet
中學,59,ㄓㄨㄥ |ㄒㄩㄝˊ,middle school
起床,58,ㄑㄧˇ|ㄔㄨㄤˊ,to get up
過年,58,ㄍㄨㄛˋ|ㄋㄧㄢˊ,to spend the Lunar New
熱鬧,58,ㄖㄜˋ|ㄋㄠˋ,lively
夜晚,58,ㄧㄝˋ|ㄨㄢˇ,night
洗澡,57,ㄒㄧˇ|ㄗㄠˇ,to take a bath
葡萄,57,ㄆㄨˊ|ㄊㄠˊ,grape
房屋,57,ㄈㄤˊ|ㄨ ,house
商店,56,ㄕㄤ |ㄉㄧㄢˋ,store
口袋,55,ㄎㄡˇ|ㄉㄞˋ,pocket
鑰匙,55,ㄧㄠˋ|ㄕ˙,key
跳舞,54,ㄊㄧㄠˋ|ㄨˇ,to dance
有錢,54,ㄧㄡˇ|ㄑㄧㄢˊ,rich
高級,54,ㄍㄠ |ㄐㄧˊ,advanced
開會,54,ㄎㄞ |ㄏㄨㄟˋ,to have a meeting
一月,53,ㄧ |ㄩㄝˋ,January
不見了,53,ㄅㄨˋ|ㄐㄧㄢˋ|ㄌㄜ˙,missing
游泳,53,ㄧㄡˊ|ㄩㄥˇ,to swim
公車,52,ㄍㄨㄥ |ㄔㄜ ,local bus
週末,52,ㄓㄡ |ㄇㄛˋ,weekend
車站,52,ㄔㄜ |ㄓㄢˋ,station
客氣,51,ㄎㄜˋ|ㄑㄧˋ,polite
樓梯,51,ㄌㄡˊ|ㄊㄧ ,stairs
司機,51,ㄙ |ㄐㄧ ,chauffeur
大學生,51,ㄉㄚˋ|ㄒㄩㄝˊ|ㄕㄥ ,university student
頭痛,51,ㄊㄡˊ|ㄊㄨㄥˋ,annoyed
禮貌,51,ㄌㄧˇ|ㄇㄠˋ,politeness
馬路,50,ㄇㄚˇ|ㄌㄨˋ,road
有意思,50,ㄧㄡˇ|ㄧˋ|ㄙ˙,interesting
多久,49,ㄉㄨㄛ |ㄐㄧㄡˇ,how long
冰箱,49,ㄅㄧㄥ |ㄒㄧㄤ ,refrigerator
巧克力,49,ㄑㄧㄠˇ|ㄎㄜˋ|ㄌㄧˋ,chocolate
家具,49,ㄐㄧㄚ |ㄐㄩˋ,furniture
商人,49,ㄕㄤ |ㄖㄣˊ,business person
餅乾,48,ㄅㄧㄥˇ|ㄍㄢ ,cookie
臉色,48,ㄌㄧㄢˇ|ㄙㄜˋ,complexion
計程車,47,ㄐㄧˋ|ㄔㄥˊ|ㄔㄜ ,taxi
對面,47,ㄉㄨㄟˋ|ㄇㄧㄢˋ,opposite
便當,47,ㄅㄧㄢˋ|ㄉㄤ ,bento
出國,47,ㄔㄨ |ㄍㄨㄛˊ,to go abroad
再見,46,ㄗㄞˋ|ㄐㄧㄢˋ,good-bye
郵件,46,ㄧㄡˊ|ㄐㄧㄢˋ,mail
假日,45,ㄐㄧㄚˋ|ㄖˋ,holiday
明年,44,ㄇㄧㄥˊ|ㄋㄧㄢˊ,next year
餐桌,44,ㄘㄢ |ㄓㄨㄛ ,dining table
時鐘,44,ㄕˊ|ㄓㄨㄥ ,clock
上網,43,ㄕㄤˋ|ㄨㄤˇ,online
衛生紙,43,ㄨㄟˋ|ㄕㄥ |ㄓˇ,toilet paper
半夜,43,ㄅㄢˋ|ㄧㄝˋ,midnight
散步,43,ㄙㄢˋ|ㄅㄨˋ,to take a walk
伯伯,41,ㄅㄛˊ|ㄅㄛ˙,uncle
眼鏡,41,ㄧㄢˇ|ㄐㄧㄥˋ,glasses
英語,41,ㄧㄥ |ㄩˇ,spoken English
豆腐,41,ㄉㄡˋ|ㄈㄨˇ,tofu
日記,41,ㄖˋ|ㄐㄧˋ,diary
上午,40,ㄕㄤˋ|ㄨˇ,morning
不得了,40,ㄅㄨˋ|ㄉㄜˊ|ㄌㄧㄠˇ,extremely
右邊,39,ㄧㄡˋ|ㄅㄧㄢ ,the right-hand side
書店,39,ㄕㄨ |ㄉㄧㄢˋ,bookstore
下班,39,ㄒㄧㄚˋ|ㄅㄢ ,to finish work
摩托車,39,ㄇㄛˊ|ㄊㄨㄛ |ㄔㄜ ,motorcycle
行李,39,ㄒㄧㄥˊ|ㄌㄧˇ,luggage
蚊子,39,ㄨㄣˊ|ㄗ˙,mosquito
下課,38,ㄒㄧㄚˋ|ㄎㄜˋ,after class
袋子,38,ㄉㄞˋ|ㄗ˙,bag
沙發,38,ㄕㄚ |ㄈㄚ ,sofa
暑假,38,ㄕㄨˇ|ㄐㄧㄚˋ,summer vacation
襪子,38,ㄨㄚˋ|ㄗ˙,socks
做生意,38,ㄗㄨㄛˋ|ㄕㄥ |ㄧˋ,to do business
紅茶,37,ㄏㄨㄥˊ|ㄔㄚˊ,black tea
排隊,37,ㄆㄞˊ|ㄉㄨㄟˋ,to line up
低頭,37,ㄉㄧ |ㄊㄡˊ,to lower one’s head
超市,36,ㄔㄠ |ㄕˋ,supermarket
罐子,36,ㄍㄨㄢˋ|ㄗ˙,jar
學期,36,ㄒㄩㄝˊ|ㄑㄧˊ,semester
香味,36,ㄒㄧㄤ |ㄨㄟˋ,fragrance
啤酒,35,ㄆㄧˊ|ㄐㄧㄡˇ,beer
宿舍,35,ㄙㄨˋ|ㄕㄜˋ,dormitory
有空,35,ㄧㄡˇ|ㄎㄨㄥˋ,to have free time
拍照,35,ㄆㄞ |ㄓㄠˋ,to take a photograph
合適,35,ㄏㄜˊ|ㄕˋ,suitable
外婆,35,ㄨㄞˋ|ㄆㄛˊ,mother's mother
星星,34,ㄒㄧㄥ |ㄒㄧㄥ˙,star
蛋糕,33,ㄉㄢˋ|ㄍㄠ ,cake
姑姑,33,ㄍㄨ |ㄍㄨ˙,father's sister
教書,33,ㄐㄧㄠ |ㄕㄨ ,to teach
零用錢,33,ㄌㄧㄥˊ|ㄩㄥˋ|ㄑㄧㄢˊ,pocket money
號碼,32,ㄏㄠˋ|ㄇㄚˇ,number
課本,32,ㄎㄜˋ|ㄅㄣˇ,textbook
籃球,32,ㄌㄢˊ|ㄑㄧㄡˊ,basketball
冷氣,32,ㄌㄥˇ|ㄑㄧˋ,air conditioner
店員,32,ㄉㄧㄢˋ|ㄩㄢˊ,salesperson
肥皂,32,ㄈㄟˊ|ㄗㄠˋ,soap
機車,32,ㄐㄧ |ㄔㄜ ,motorcycle
後天,31,ㄏㄡˋ|ㄊㄧㄢ ,the day after tomorrow
點心,31,ㄉㄧㄢˇ|ㄒㄧㄣ ,snack
西瓜,31,ㄒㄧ |ㄍㄨㄚ ,watermelon
一塊,31,ㄧ |ㄎㄨㄞˋ,together
手套,31,ㄕㄡˇ|ㄊㄠˋ,glove
市區,31,ㄕˋ|ㄑㄩ ,downtown
座位,31,ㄗㄨㄛˋ|ㄨㄟˋ,seat
地址,30,ㄉㄧˋ|ㄓˇ,address
外套,30,ㄨㄞˋ|ㄊㄠˋ,coat
洗衣機,30,ㄒㄧˇ|ㄧ |ㄐㄧ ,washing machine
發燒,30,ㄈㄚ |ㄕㄠ ,fever
書房,29,ㄕㄨ |ㄈㄤˊ,study
放假,29,ㄈㄤˋ|ㄐㄧㄚˋ,to have a holiday or
外頭,28,ㄨㄞˋ|ㄊㄡ˙,outside
電梯,28,ㄉㄧㄢˋ|ㄊㄧ ,elevator
遲到,28,ㄔˊ|ㄉㄠˋ,to be late
木瓜,28,ㄇㄨˋ|ㄍㄨㄚ ,papaya
咳嗽,28,ㄎㄜˊ|ㄙㄡˋ,to cough
身高,28,ㄕㄣ |ㄍㄠ ,Height
星期天,27,ㄒㄧㄥ |ㄑㄧˊ|ㄊㄧㄢ ,Sunday
褲子,27,ㄎㄨˋ|ㄗ˙,pants
網站,27,ㄨㄤˇ|ㄓㄢˋ,website
草莓,27,ㄘㄠˇ|ㄇㄟˊ,strawberry
台語,27,ㄊㄞˊ|ㄩˇ,Taiwan Southern Min
櫃子,27,ㄍㄨㄟˋ|ㄗ˙,cabinet
老太太,27,ㄌㄠˇ|ㄊㄞˋ|ㄊㄞ˙,old lady
書法,27,ㄕㄨ |ㄈㄚˇ,calligraphy
句子,26,ㄐㄩˋ|ㄗ˙,sentence
鐘頭,26,ㄓㄨㄥ |ㄊㄡˊ,hour
叉子,26,ㄔㄚ |ㄗ˙,fork
用功,26,ㄩㄥˋ|ㄍㄨㄥ ,to be diligent
橘子,26,ㄐㄩˊ|ㄗ˙,tangerine
浴室,26,ㄩˋ|ㄕˋ,bathroom
姓名,25,ㄒㄧㄥˋ|ㄇㄧㄥˊ,name
上床,25,ㄕㄤˋ|ㄔㄨㄤˊ,to go to bed
糖果,25,ㄊㄤˊ|ㄍㄨㄛˇ,candy
位子,25,ㄨㄟˋ|ㄗ˙,seat
自行車,25,ㄗˋ|ㄒㄧㄥˊ|ㄔㄜ ,bicycle
外公,25,ㄨㄞˋ|ㄍㄨㄥ˙,mother's father
老闆娘,24,ㄌㄠˇ|ㄅㄢˇ|ㄋㄧㄤˊ,female owner or male
約會,24,ㄩㄝ |ㄏㄨㄟˋ,to have a date
巴士,23,ㄅㄚ |ㄕˋ,bus
冰塊,23,ㄅㄧㄥ |ㄎㄨㄞˋ,ice cube
青菜,23,ㄑㄧㄥ |ㄘㄞˋ,vegetable
入口,23,ㄖㄨˋ|ㄎㄡˇ,entrance
書桌,23,ㄕㄨ |ㄓㄨㄛ ,desk
作文,23,ㄗㄨㄛˋ|ㄨㄣˊ,composition
看病,22,ㄎㄢˋ|ㄅㄧㄥˋ,to see a doctor
搬家,22,ㄅㄢ |ㄐㄧㄚ ,to move house
書包,22,ㄕㄨ |ㄅㄠ ,schoolbag
新年,22,ㄒㄧㄣ |ㄋㄧㄢˊ,New Year
足球,22,ㄗㄨˊ|ㄑㄧㄡˊ,soccer
毛巾,22,ㄇㄠˊ|ㄐㄧㄣ ,towel
金色,22,ㄐㄧㄣ |ㄙㄜˋ,golden
臥室,22,ㄨㄛˋ|ㄕˋ,bedroom
早點,22,ㄗㄠˇ|ㄉㄧㄢˇ,breakfast
地鐵,21,ㄉㄧˋ|ㄊㄧㄝˇ,subway
爬山,21,ㄆㄚˊ|ㄕㄢ ,to go hiking
節日,21,ㄐㄧㄝˊ|ㄖˋ,festival
派對,21,ㄆㄞˋ|ㄉㄨㄟˋ,party
枕頭,21,ㄓㄣˇ|ㄊㄡ˙,pillow
棒球,20,ㄅㄤˋ|ㄑㄧㄡˊ,baseball
背包,20,ㄅㄟ |ㄅㄠ ,backpack
裙子,20,ㄑㄩㄣˊ|ㄗ˙,skirt
豆漿,20,ㄉㄡˋ|ㄐㄧㄤ ,soy milk
捷運,20,ㄐㄧㄝˊ|ㄩㄣˋ,metro
流汗,20,ㄌㄧㄡˊ|ㄏㄢˋ,to sweat
百貨公司,19,ㄅㄞˇ|ㄏㄨㄛˋ|ㄍㄨㄥ |ㄙ ,department store
開學,19,ㄎㄞ |ㄒㄩㄝˊ,a new semester starts
樓上,19,ㄌㄡˊ|ㄕㄤˋ,upstairs
洋蔥,19,ㄧㄤˊ|ㄘㄨㄥ ,onion
星期一,18,ㄒㄧㄥ |ㄑㄧˊ|ㄧ ,Monday
果汁,18,ㄍㄨㄛˇ|ㄓ ,juice
饅頭,18,ㄇㄢˊ|ㄊㄡ˙,steamed bun
夜市,18,ㄧㄝˋ|ㄕˋ,night market
郵局,18,ㄧㄡˊ|ㄐㄩˊ,post office
沙拉,18,ㄕㄚ |ㄌㄚ ,salad
冰淇淋,17,ㄅㄧㄥ |ㄑㄧˊ|ㄌㄧㄣˊ,ice cream
三明治,17,ㄙㄢ |ㄇㄧㄥˊ|ㄓˋ,sandwich
停車場,17,ㄊㄧㄥˊ|ㄔㄜ |ㄔㄤˇ,parking lot
溫泉,17,ㄨㄣ |ㄑㄩㄢˊ,hot spring
籃子,17,ㄌㄢˊ|ㄗ˙,basket
書架,17,ㄕㄨ |ㄐㄧㄚˋ,bookshelf
孫女,17,ㄙㄨㄣ |ㄋㄩˇ,granddaughter
信封,17,ㄒㄧㄣˋ|ㄈㄥ ,envelope
臺灣人,16,ㄊㄞˊ|ㄨㄢ |ㄖㄣˊ,Taiwanese
禮拜天,16,ㄌㄧˇ|ㄅㄞˋ|ㄊㄧㄢ ,Sunday
大衣,16,ㄉㄚˋ|ㄧ ,coat
漢堡,16,ㄏㄢˋ|ㄅㄠˇ,hamburger
可樂,16,ㄎㄜˇ|ㄌㄜˋ,cola
信用卡,16,ㄒㄧㄣˋ|ㄩㄥˋ|ㄎㄚˇ,credit card
游泳池,16,ㄧㄡˊ|ㄩㄥˇ|ㄔˊ,swimming pool
洗髮精,16,ㄒㄧˇ|ㄈㄚˇ|ㄐㄧㄥ ,shampoo
拖鞋,16,ㄊㄨㄛ |ㄒㄧㄝˊ,slippers
菜單,15,ㄘㄞˋ|ㄉㄢ ,menu
電影院,15,ㄉㄧㄢˋ|ㄧㄥˇ|ㄩㄢˋ,cinema
黑板,15,ㄏㄟ |ㄅㄢˇ,blackboard
回信,15,ㄏㄨㄟˊ|ㄒㄧㄣˋ,reply letter
生活費,15,ㄕㄥ |ㄏㄨㄛˊ|ㄈㄟˋ,cost of living
前年,14,ㄑㄧㄢˊ|ㄋㄧㄢˊ,the year before last
慢跑,14,ㄇㄢˋ|ㄆㄠˇ,to jog
日文,14,ㄖˋ|ㄨㄣˊ,Japanese
下雪,14,ㄒㄧㄚˋ|ㄒㄩㄝˇ,to snow
逛街,14,ㄍㄨㄤˋ|ㄐㄧㄝ ,to go shopping
上衣,14,ㄕㄤˋ|ㄧ ,upper outer garment
晚安,13,ㄨㄢˇ|ㄢ ,good night
法文,13,ㄈㄚˇ|ㄨㄣˊ,French
春節,13,ㄔㄨㄣ |ㄐㄧㄝˊ,Chinese New Year
簡訊,13,ㄐㄧㄢˇ|ㄒㄩㄣˋ,message
芒果,13,ㄇㄤˊ|ㄍㄨㄛˇ,mango
伯母,13,ㄅㄛˊ|ㄇㄨˇ,aunt
母語,13,ㄇㄨˇ|ㄩˇ,native language
臥房,13,ㄨㄛˋ|ㄈㄤˊ,bedroom
前天,12,ㄑㄧㄢˊ|ㄊㄧㄢ ,the day before yesterday
茶館,12,ㄔㄚˊ|ㄍㄨㄢˇ,teahouse
樓下,12,ㄌㄡˊ|ㄒㄧㄚˋ,downstairs
皮包,12,ㄆㄧˊ|ㄅㄠ ,purse
照相,12,ㄓㄠˋ|ㄒㄧㄤˋ,to take a photograph
字典,12,ㄗˋ|ㄉㄧㄢˇ,dictionary
漢字,12,ㄏㄢˋ|ㄗˋ,Chinese character
信箱,12,ㄒㄧㄣˋ|ㄒㄧㄤ ,mailbox
春季,12,ㄔㄨㄣ |ㄐㄧˋ,spring
加班,12,ㄐㄧㄚ |ㄅㄢ ,to work overtime
房租,11,ㄈㄤˊ|ㄗㄨ ,the rent for a room or
湯匙,11,ㄊㄤ |ㄔˊ,spoon
網球,11,ㄨㄤˇ|ㄑㄧㄡˊ,tennis ball
毛衣,11,ㄇㄠˊ|ㄧ ,sweater
鬧鐘,11,ㄋㄠˋ|ㄓㄨㄥ ,alarm clock
皮鞋,11,ㄆㄧˊ|ㄒㄧㄝˊ,leather shoes
文法,11,ㄨㄣˊ|ㄈㄚˇ,grammar
月台,11,ㄩㄝˋ|ㄊㄞˊ,
早安,10,ㄗㄠˇ|ㄢ ,good morning
本子,10,ㄅㄣˇ|ㄗ˙,notebook
超商,10,ㄔㄠ |ㄕㄤ ,convenience store
汽水,10,ㄑㄧˋ|ㄕㄨㄟˇ,soda
甜點,10,ㄊㄧㄢˊ|ㄉㄧㄢˇ,dessert
洗手間,10,ㄒㄧˇ|ㄕㄡˇ|ㄐㄧㄢ ,toilet
壞處,10,ㄏㄨㄞˋ|ㄔㄨˋ,disadvantage
零錢,10,ㄌㄧㄥˊ|ㄑㄧㄢˊ,change
簽證,10,ㄑㄧㄢ |ㄓㄥˋ,visa
雨傘,10,ㄩˇ|ㄙㄢˇ,umbrella
伯父,10,ㄅㄛˊ|ㄈㄨˋ,uncle
拼音,10,ㄆㄧㄣ |ㄧㄣ ,phonetic transcription
同班,10,ㄊㄨㄥˊ|ㄅㄢ ,to be in the same class
藥房,10,ㄧㄠˋ|ㄈㄤˊ,pharmacy
小吃,9,ㄒㄧㄠˇ|ㄔ ,snack
年級,9,ㄋㄧㄢˊ|ㄐㄧˊ,grade
日語,9,ㄖˋ|ㄩˇ,spoken Japanese
十字路口,9,ㄕˊ|ㄗˋ|ㄌㄨˋ|ㄎㄡˇ,crossroads
週日,9,ㄓㄡ |ㄖˋ,Sunday
耳機,9,ㄦˇ|ㄐㄧ ,earphone
牛排,9,ㄋㄧㄡˊ|ㄆㄞˊ,steak
烏龍茶,9,ㄨ |ㄌㄨㄥˊ|ㄔㄚˊ,oolong tea
牙刷,9,ㄧㄚˊ|ㄕㄨㄚ ,toothbrush
雨衣,9,ㄩˇ|ㄧ ,raincoat
錢包,8,ㄑㄧㄢˊ|ㄅㄠ ,purse
室友,8,ㄕˋ|ㄧㄡˇ,roommate
寒假,8,ㄏㄢˊ|ㄐㄧㄚˋ,winter vacation
請客,8,ㄑㄧㄥˇ|ㄎㄜˋ,somebody’s treat
牙膏,8,ㄧㄚˊ|ㄍㄠ ,toothpaste
睡衣,8,ㄕㄨㄟˋ|ㄧ ,pajamas
小費,8,ㄒㄧㄠˇ|ㄈㄟˋ,tip
房東,7,ㄈㄤˊ|ㄉㄨㄥ ,Landlord
火腿,7,ㄏㄨㄛˇ|ㄊㄨㄟˇ,ham
奶茶,7,ㄋㄞˇ|ㄔㄚˊ,milk tea
野餐,7,ㄧㄝˇ|ㄘㄢ ,to picnic
郵票,7,ㄧㄡˊ|ㄆㄧㄠˋ,stamp
週一,7,ㄓㄡ |ㄧ ,Monday
海鮮,7,ㄏㄞˇ|ㄒㄧㄢ ,seafood
泡麵,7,ㄆㄠˋ|ㄇㄧㄢˋ,instant noodle
速食,7,ㄙㄨˋ|ㄕˊ,fast food
除夕,7,ㄔㄨˊ|ㄒㄧˋ,Lunar New Year’s Eve
姑媽,7,ㄍㄨ |ㄇㄚ ,father's sister
包子,6,ㄅㄠ |ㄗ˙,steamed stuffed bun
德文,6,ㄉㄜˊ|ㄨㄣˊ,German
飯廳,6,ㄈㄢˋ|ㄊㄧㄥ ,dining room
餃子,6,ㄐㄧㄠˇ|ㄗ˙,dumpling
華語,6,ㄏㄨㄚˊ|ㄩˇ,Chinese
路口,5,ㄌㄨˋ|ㄎㄡˇ,intersection
門票,5,ㄇㄣˊ|ㄆㄧㄠˋ,ticket
打折,5,ㄉㄚˇ|ㄓㄜˊ,discount
涼快,5,ㄌㄧㄤˊ|ㄎㄨㄞˋ,cool
晴天,5,ㄑㄧㄥˊ|ㄊㄧㄢ ,sunny day
住址,5,ㄓㄨˋ|ㄓˇ,address
公共汽車,4,ㄍㄨㄥ |ㄍㄨㄥˋ|ㄑㄧˋ|ㄔㄜ ,bus
刷卡,4,ㄕㄨㄚ |ㄎㄚˇ,to pay by credit card
套餐,4,ㄊㄠˋ|ㄘㄢ ,set meal
衣架,4,ㄧ |ㄐㄧㄚˋ,coat hanger
陰天,4,ㄧㄣ |ㄊㄧㄢ ,cloudy day
中式,4,ㄓㄨㄥ |ㄕˋ,chinese style
熱狗,3,ㄖㄜˋ|ㄍㄡˇ,hot dog
訂位,3,ㄉㄧㄥˋ|ㄨㄟˋ,to book a seat
客滿,3,ㄎㄜˋ|ㄇㄢˇ,fully occupied
班次,3,ㄅㄢ |ㄘˋ,number of runs or
鼻水,3,ㄅㄧˊ|ㄕㄨㄟˇ,nasal mucus
聖誕老人,3,ㄕㄥˋ|ㄉㄢˋ|ㄌㄠˇ|ㄖㄣˊ,Santa Claus
時差,3,ㄕˊ|ㄔㄚ ,time difference
藥局,3,ㄧㄠˋ|ㄐㄩˊ,pharmacy
沐浴乳,2,ㄇㄨˋ|ㄩˋ|ㄖㄨˇ,shower gel
春假,2,ㄔㄨㄣ |ㄐㄧㄚˋ,spring break
居留證,2,ㄐㄩ |ㄌㄧㄡˊ|ㄓㄥˋ,residence certificate
後年,1,ㄏㄡˋ|ㄋㄧㄢˊ,the year after next year
學生證,1,ㄒㄩㄝˊ|ㄕㄥ |ㄓㄥˋ,student ID card
`,
  tbcl_adv: `
以及,1945,ㄧˇ|ㄐㄧˊ,as well as
如何,942,ㄖㄨˊ|ㄏㄜˊ,how
成為,924,ㄔㄥˊ|ㄨㄟˊ,to become
對於,800,ㄉㄨㄟˋ|ㄩˊ,regarding
無法,783,ㄨˊ|ㄈㄚˇ,unable to
過程,768,ㄍㄨㄛˋ|ㄔㄥˊ,course of events
進行,631,ㄐㄧㄣˋ|ㄒㄧㄥˊ,to advance
如此,596,ㄖㄨˊ|ㄘˇ,like this
透過,575,ㄊㄡˋ|ㄍㄨㄛˋ,to pass through
所謂,517,ㄙㄨㄛˇ|ㄨㄟˋ,so-called
組織,506,ㄗㄨˇ|ㄓ ,to organize
行為,482,ㄒㄧㄥˊ|ㄨㄟˊ,action
狀況,481,ㄓㄨㄤˋ|ㄎㄨㄤˋ,condition
基本,475,ㄐㄧ |ㄅㄣˇ,basic
似乎,472,ㄙˋ|ㄏㄨ ,it seems
系統,472,ㄒㄧˋ|ㄊㄨㄥˇ,system
然而,450,ㄖㄢˊ|ㄦˊ,however
力量,435,ㄌㄧˋ|ㄌㄧㄤˋ,power
行動,418,ㄒㄧㄥˊ|ㄉㄨㄥˋ,operation
情緒,401,ㄑㄧㄥˊ|ㄒㄩˋ,mood
治療,388,ㄓˋ|ㄌㄧㄠˊ,to treat
意義,385,ㄧˋ|ㄧˋ,sense
是否,379,ㄕˋ|ㄈㄡˇ,whether
皇帝,377,ㄏㄨㄤˊ|ㄉㄧˋ,emperor
本身,361,ㄅㄣˇ|ㄕㄣ ,itself
人員,361,ㄖㄣˊ|ㄩㄢˊ,staff
事件,358,ㄕˋ|ㄐㄧㄢˋ,event
實在,355,ㄕˊ|ㄗㄞˋ,really
觀察,353,ㄍㄨㄢ |ㄔㄚˊ,to observe
志工,349,ㄓˋ|ㄍㄨㄥ ,volunteer
實驗,348,ㄕˊ|ㄧㄢˋ,experiment
獲得,345,ㄏㄨㄛˋ|ㄉㄜˊ,to obtain
存在,338,ㄘㄨㄣˊ|ㄗㄞˋ,to exist
有機,338,ㄧㄡˇ|ㄐㄧ ,organic
重新,330,ㄔㄨㄥˊ|ㄒㄧㄣ ,again
形成,329,ㄒㄧㄥˊ|ㄔㄥˊ,to form
擁有,328,ㄩㄥˇ|ㄧㄡˇ,to have
智慧,317,ㄓˋ|ㄏㄨㄟˋ,wisdom
反而,315,ㄈㄢˇ|ㄦˊ,on the contrary
朝代,313,ㄔㄠˊ|ㄉㄞˋ,dynasty
心理,312,ㄒㄧㄣ |ㄌㄧˇ,psychology
建立,299,ㄐㄧㄢˋ|ㄌㄧˋ,to establish
控制,298,ㄎㄨㄥˋ|ㄓˋ,to control
屬於,298,ㄕㄨˇ|ㄩˊ,to be classified as
具有,297,ㄐㄩˋ|ㄧㄡˇ,to have
患者,295,ㄏㄨㄢˋ|ㄓㄜˇ,patient
概念,285,ㄍㄞˋ|ㄋㄧㄢˋ,concept
逐漸,279,ㄓㄨˊ|ㄐㄧㄢˋ,gradually
參與,278,ㄘㄢ |ㄩˋ,to participate
感受,267,ㄍㄢˇ|ㄕㄡˋ,to sense
理論,264,ㄌㄧˇ|ㄌㄨㄣˋ,theory
大腦,263,ㄉㄚˋ|ㄋㄠˇ,brain
生態,261,ㄕㄥ |ㄊㄞˋ,ecology
作用,261,ㄗㄨㄛˋ|ㄩㄥˋ,to act on
隨著,260,ㄙㄨㄟˊ|ㄓㄜ˙,along with
神經,259,ㄕㄣˊ|ㄐㄧㄥ ,nerve
分析,258,ㄈㄣ |ㄒㄧ ,to analyze
農民,258,ㄋㄨㄥˊ|ㄇㄧㄣˊ,peasant
攻擊,254,ㄍㄨㄥ |ㄐㄧˊ,to attack
經營,253,ㄐㄧㄥ |ㄧㄥˊ,to engage in
堅持,251,ㄐㄧㄢ |ㄔˊ,to persevere with
作為,251,ㄗㄨㄛˋ|ㄨㄟˊ,one's conduct
唯一,249,ㄨㄟˊ|ㄧ ,only
明顯,246,ㄇㄧㄥˊ|ㄒㄧㄢˇ,clear
確實,246,ㄑㄩㄝˋ|ㄕˊ,indeed
使得,244,ㄕˇ|ㄉㄜ˙,usable
一旦,243,ㄧ |ㄉㄢˋ,in case
失去,240,ㄕ |ㄑㄩˋ,to lose
夫人,239,ㄈㄨ |ㄖㄣˊ,lady
稍微,238,ㄕㄠ |ㄨㄟˊ,a little bit
結構,237,ㄐㄧㄝˊ|ㄍㄡˋ,structure
彼此,233,ㄅㄧˇ|ㄘˇ,each other
疾病,233,ㄐㄧˊ|ㄅㄧㄥˋ,disease
主義,232,ㄓㄨˇ|ㄧˋ,-ism
狀態,232,ㄓㄨㄤˋ|ㄊㄞˋ,condition
心靈,232,ㄒㄧㄣ |ㄌㄧㄥˊ,bright
等於,222,ㄉㄥˇ|ㄩˊ,to equal
感恩,222,ㄍㄢˇ|ㄣ ,to be grateful
維持,222,ㄨㄟˊ|ㄔˊ,to keep
細胞,222,ㄒㄧˋ|ㄅㄠ ,cell
化學,221,ㄏㄨㄚˋ|ㄒㄩㄝˊ,chemistry
特殊,220,ㄊㄜˋ|ㄕㄨ ,special
訊息,220,ㄒㄩㄣˋ|ㄒㄧˊ,information
不然,216,ㄅㄨˋ|ㄖㄢˊ,not so
譬如說,216,ㄆㄧˋ|ㄖㄨˊ|ㄕㄨㄛ ,for example
角度,214,ㄐㄧㄠˇ|ㄉㄨˋ,angle
運用,209,ㄩㄣˋ|ㄩㄥˋ,to use
天下,208,ㄊㄧㄢ |ㄒㄧㄚˋ,land under heaven
醫療,208,ㄧ |ㄌㄧㄠˊ,medical treatment
牆壁,206,ㄑㄧㄤˊ|ㄅㄧˋ,wall
類似,205,ㄌㄟˋ|ㄙˋ,similar
導致,205,ㄉㄠˇ|ㄓˋ,to lead to
部落,204,ㄅㄨˋ|ㄌㄨㄛˋ,tribe
觀點,203,ㄍㄨㄢ |ㄉㄧㄢˇ,point of view
至於,203,ㄓˋ|ㄩˊ,as for
中央,200,ㄓㄨㄥ |ㄧㄤ ,central
儘管,198,ㄐㄧㄣˇ|ㄍㄨㄢˇ,despite
能量,198,ㄋㄥˊ|ㄌㄧㄤˋ,energy
物質,198,ㄨˋ|ㄓˊ,matter
更加,197,ㄍㄥˋ|ㄐㄧㄚ ,more
理解,197,ㄌㄧˇ|ㄐㄧㄝˇ,to comprehend
乃是,196,ㄋㄞˇ|ㄕˋ,equivalent to either 是
強調,195,ㄑㄧㄤˊ|ㄉㄧㄠˋ,to emphasize
在於,194,ㄗㄞˋ|ㄩˊ,to rest with
擔任,193,ㄉㄢ |ㄖㄣˋ,to assume office of
盡量,193,ㄐㄧㄣˋ|ㄌㄧㄤˋ,as much as possible
農夫,193,ㄋㄨㄥˊ|ㄈㄨ ,peasant
投入,193,ㄊㄡˊ|ㄖㄨˋ,to throw into
領域,190,ㄌㄧㄥˇ|ㄩˋ,domain
村子,189,ㄘㄨㄣ |ㄗ˙,village
模式,188,ㄇㄛˊ|ㄕˋ,mode
產業,186,ㄔㄢˇ|ㄧㄝˋ,industry
關懷,186,ㄍㄨㄢ |ㄏㄨㄞˊ,care
思想,186,ㄙ |ㄒㄧㄤˇ,thought
武器,184,ㄨˇ|ㄑㄧˋ,weapon
視野,183,ㄕˋ|ㄧㄝˇ,field of view
消費者,181,ㄒㄧㄠ |ㄈㄟˋ|ㄓㄜˇ,consumer
營養,181,ㄧㄥˊ|ㄧㄤˇ,nutrition
聯合國,180,ㄌㄧㄢˊ|ㄏㄜˊ|ㄍㄨㄛˊ,United Nations
開發,179,ㄎㄞ |ㄈㄚ ,to exploit
顯示,179,ㄒㄧㄢˇ|ㄕˋ,to show
掌握,179,ㄓㄤˇ|ㄨㄛˋ,to grasp
關鍵,177,ㄍㄨㄢ |ㄐㄧㄢˋ,crucial point
發揮,176,ㄈㄚ |ㄏㄨㄟ ,to display
難以,176,ㄋㄢˊ|ㄧˇ,hard to
缺乏,176,ㄑㄩㄝ |ㄈㄚˊ,to lack
需求,175,ㄒㄩ |ㄑㄧㄡˊ,requirement
彷彿,175,ㄈㄤˇ|ㄈㄨˊ,to seem
製作,174,ㄓˋ|ㄗㄨㄛˋ,to make
報導,173,ㄅㄠˋ|ㄉㄠˇ,to report
用來,171,ㄩㄥˋ|ㄌㄞˊ,to be used for
面臨,170,ㄇㄧㄢˋ|ㄌㄧㄣˊ,to face sth
體驗,169,ㄊㄧˇ|ㄧㄢˋ,to experience for
相對,169,ㄒㄧㄤ |ㄉㄨㄟˋ,relatively
意識,168,ㄧˋ|ㄕˋ,consciousness
姑娘,167,ㄍㄨ |ㄋㄧㄤˊ,girl
經歷,166,ㄐㄧㄥ |ㄌㄧˋ,experience
尋找,166,ㄒㄩㄣˊ|ㄓㄠˇ,to seek
法師,165,ㄈㄚˇ|ㄕ ,one who has mastered
採取,164,ㄘㄞˇ|ㄑㄩˇ,to adopt or carry out
軍事,164,ㄐㄩㄣ |ㄕˋ,military affairs
威脅,164,ㄨㄟ |ㄒㄧㄝˊ,to threaten
僅僅,163,ㄐㄧㄣˇ|ㄐㄧㄣˇ,barely
蟲子,162,ㄔㄨㄥˊ|ㄗ˙,insect
強烈,162,ㄑㄧㄤˊ|ㄌㄧㄝˋ,strong
針對,162,ㄓㄣ |ㄉㄨㄟˋ,to target
生存,160,ㄕㄥ |ㄘㄨㄣˊ,to exist
顯然,159,ㄒㄧㄢˇ|ㄖㄢˊ,clearly
癌症,157,ㄞˊ|ㄓㄥˋ,cancer
描述,157,ㄇㄧㄠˊ|ㄕㄨˋ,to describe
缺少,157,ㄑㄩㄝ |ㄕㄠˇ,lack
老百姓,157,ㄌㄠˇ|ㄅㄞˇ|ㄒㄧㄥˋ,ordinary people
經典,155,ㄐㄧㄥ |ㄉㄧㄢˇ,the classics
究竟,154,ㄐㄧㄡˋ|ㄐㄧㄥˋ,after all
輩子,152,ㄅㄟˋ|ㄗ˙,all one's life
單位,152,ㄉㄢ |ㄨㄟˋ,unit
貧窮,151,ㄆㄧㄣˊ|ㄑㄩㄥˊ,poor
再度,151,ㄗㄞˋ|ㄉㄨˋ,once more
執行,151,ㄓˊ|ㄒㄧㄥˊ,to implement
策略,150,ㄘㄜˋ|ㄌㄩㄝˋ,strategy
呈現,150,ㄔㄥˊ|ㄒㄧㄢˋ,to appear
前往,149,ㄑㄧㄢˊ|ㄨㄤˇ,to leave for
取得,149,ㄑㄩˇ|ㄉㄜˊ,to acquire
尊重,149,ㄗㄨㄣ |ㄓㄨㄥˋ,to esteem
培養,147,ㄆㄟˊ|ㄧㄤˇ,to cultivate
提升,147,ㄊㄧˊ|ㄕㄥ ,to promote
位於,147,ㄨㄟˋ|ㄩˊ,to be located at
種植,147,ㄓㄨㄥˋ|ㄓˊ,to plant
創作,146,ㄔㄨㄤˋ|ㄗㄨㄛˋ,to create
農場,145,ㄋㄨㄥˊ|ㄔㄤˊ,farm
障礙,145,ㄓㄤˋ|ㄞˋ,barrier
種子,145,ㄓㄨㄥˇ|ㄗˇ,seed
藉由,144,ㄐㄧㄝˋ|ㄧㄡˊ,by means of
將軍,143,ㄐㄧㄤ |ㄐㄩㄣ ,general
帝國,142,ㄉㄧˋ|ㄍㄨㄛˊ,empire
成本,141,ㄔㄥˊ|ㄅㄣˇ,costs
恐懼,141,ㄎㄨㄥˇ|ㄐㄩˋ,to be frightened
能源,140,ㄋㄥˊ|ㄩㄢˊ,energy
工程,139,ㄍㄨㄥ |ㄔㄥˊ,engineering
基因,139,ㄐㄧ |ㄧㄣ ,gene
祕密,139,ㄇㄧˋ|ㄇㄧˋ,secret
天然,139,ㄊㄧㄢ |ㄖㄢˊ,natural
畢竟,138,ㄅㄧˋ|ㄐㄧㄥˋ,after all
成員,138,ㄔㄥˊ|ㄩㄢˊ,member
平衡,138,ㄆㄧㄥˊ|ㄏㄥˊ,balance
引發,138,ㄧㄣˇ|ㄈㄚ ,to lead to
症狀,138,ㄓㄥˋ|ㄓㄨㄤˋ,symptom
展開,136,ㄓㄢˇ|ㄎㄞ ,to unfold
規劃,136,ㄍㄨㄟ |ㄏㄨㄚˋ,to draw up a plan
一路,136,ㄧ |ㄌㄨˋ,the whole journey
議題,136,ㄧˋ|ㄊㄧˊ,topic of discussion
成分,134,ㄔㄥˊ|ㄈㄣˋ,composition
家族,134,ㄐㄧㄚ |ㄗㄨˊ,family
巨大,134,ㄐㄩˋ|ㄉㄚˋ,huge
行銷,134,ㄒㄧㄥˊ|ㄒㄧㄠ ,to sell
分子,134,ㄈㄣ |ㄗˇ,molecule
累積,133,ㄌㄟˇ|ㄐㄧ ,to accumulate
統計,133,ㄊㄨㄥˇ|ㄐㄧˋ,statistics
感染,132,ㄍㄢˇ|ㄖㄢˇ,to infect
推廣,132,ㄊㄨㄟ |ㄍㄨㄤˇ,to extend
比例,131,ㄅㄧˇ|ㄌㄧˋ,proportion
病毒,131,ㄅㄧㄥˋ|ㄉㄨˊ,virus
面積,131,ㄇㄧㄢˋ|ㄐㄧ ,area
判斷,131,ㄆㄢˋ|ㄉㄨㄢˋ,to judge
人士,130,ㄖㄣˊ|ㄕˋ,person
形式,130,ㄒㄧㄥˊ|ㄕˋ,outer appearance
友善,130,ㄧㄡˇ|ㄕㄢˋ,friendly
認知,130,ㄖㄣˋ|ㄓ ,cognition
立即,129,ㄌㄧˋ|ㄐㄧˊ,immediately
糧食,129,ㄌㄧㄤˊ|ㄕˊ,foodstuff
難民,129,ㄋㄢˋ|ㄇㄧㄣˊ,refugee
運作,129,ㄩㄣˋ|ㄗㄨㄛˋ,to operate
肩膀,128,ㄐㄧㄢ |ㄅㄤˇ,shoulder
權力,128,ㄑㄩㄢˊ|ㄌㄧˋ,power
此外,127,ㄘˇ|ㄨㄞˋ,besides
佛教,127,ㄈㄛˊ|ㄐㄧㄠˋ,Buddhism
機構,127,ㄐㄧ |ㄍㄡˋ,mechanism
陪伴,127,ㄆㄟˊ|ㄅㄢˋ,to accompany
連結,127,ㄌㄧㄢˊ|ㄐㄧㄝˊ,
上升,126,ㄕㄤˋ|ㄕㄥ ,to rise
理念,126,ㄌㄧˇ|ㄋㄧㄢˋ,idea
風險,125,ㄈㄥ |ㄒㄧㄢˇ,risk
符合,125,ㄈㄨˊ|ㄏㄜˊ,in keeping with
親自,125,ㄑㄧㄣ |ㄗˋ,personally
特質,125,ㄊㄜˋ|ㄓˊ,characteristic
即將,125,ㄐㄧˊ|ㄐㄧㄤ ,on the eve of
土壤,125,ㄊㄨˇ|ㄖㄤˇ,soil
過度,124,ㄍㄨㄛˋ|ㄉㄨˋ,excessive
因而,124,ㄧㄣ |ㄦˊ,therefore
依然,124,ㄧ |ㄖㄢˊ,still
大臣,124,ㄉㄚˋ|ㄔㄣˊ,chancellor
大眾,123,ㄉㄚˋ|ㄓㄨㄥˋ,the masses
國王,123,ㄍㄨㄛˊ|ㄨㄤˊ,king
時刻,123,ㄕˊ|ㄎㄜˋ,time
為止,123,ㄨㄟˊ|ㄓˇ,until
人體,122,ㄖㄣˊ|ㄊㄧˇ,human body
收成,122,ㄕㄡ |ㄔㄥˊ,harvest
陷入,122,ㄒㄧㄢˋ|ㄖㄨˋ,to sink into
回憶,120,ㄏㄨㄟˊ|ㄧˋ,to recall
變遷,120,ㄅㄧㄢˋ|ㄑㄧㄢ ,changes
革命,119,ㄍㄜˊ|ㄇㄧㄥˋ,revolution
教導,119,ㄐㄧㄠˋ|ㄉㄠˇ,to instruct
循環,119,ㄒㄩㄣˊ|ㄏㄨㄢˊ,to cycle
海岸,118,ㄏㄞˇ|ㄢˋ,coastal
領導,118,ㄌㄧㄥˇ|ㄉㄠˇ,lead
他人,118,ㄊㄚ |ㄖㄣˊ,another person
假設,118,ㄐㄧㄚˇ|ㄕㄜˋ,to suppose
身為,118,ㄕㄣ |ㄨㄟˊ,in the capacity of
當下,117,ㄉㄤ |ㄒㄧㄚˋ,immediately
人文,117,ㄖㄣˊ|ㄨㄣˊ,humanities
貢獻,115,ㄍㄨㄥˋ|ㄒㄧㄢˋ,to contribute
實踐,115,ㄕˊ|ㄐㄧㄢˋ,practice
協會,115,ㄒㄧㄝˊ|ㄏㄨㄟˋ,an association
負擔,114,ㄈㄨˋ|ㄉㄢ ,to bear
祝福,114,ㄓㄨˋ|ㄈㄨˊ,blessings
記載,113,ㄐㄧˋ|ㄗㄞˋ,to write down
老人家,113,ㄌㄠˇ|ㄖㄣˊ|ㄐㄧㄚ˙,polite term for old
情感,113,ㄑㄧㄥˊ|ㄍㄢˇ,feeling
視為,113,ㄕˋ|ㄨㄟˊ,to view as
統治,113,ㄊㄨㄥˇ|ㄓˋ,to rule
災難,113,ㄗㄞ |ㄋㄢˋ,disaster
肌肉,112,ㄐㄧ |ㄖㄡˋ,muscle
關注,111,ㄍㄨㄢ |ㄓㄨˋ,to pay attention to
認同,111,ㄖㄣˋ|ㄊㄨㄥˊ,to approve of
深入,111,ㄕㄣ |ㄖㄨˋ,to penetrate deeply
信仰,111,ㄒㄧㄣˋ|ㄧㄤˇ,to believe in
敵人,110,ㄉㄧˊ|ㄖㄣˊ,enemy
著名,110,ㄓㄨˋ|ㄇㄧㄥˊ,famous
保存,109,ㄅㄠˇ|ㄘㄨㄣˊ,to conserve
骨頭,109,ㄍㄨˊ|ㄊㄡ˙,bone
利益,109,ㄌㄧˋ|ㄧˋ,benefit
體會,109,ㄊㄧˇ|ㄏㄨㄟˋ,to realize
達成,109,ㄉㄚˊ|ㄔㄥˊ,to reach
充分,108,ㄔㄨㄥ |ㄈㄣˋ,ample
如同,108,ㄖㄨˊ|ㄊㄨㄥˊ,like
文明,108,ㄨㄣˊ|ㄇㄧㄥˊ,civilized
有限,108,ㄧㄡˇ|ㄒㄧㄢˋ,limited
珍惜,108,ㄓㄣ |ㄒㄧˊ,to treasure
二氧化碳,108,ㄦˋ|ㄧㄤˇ|ㄏㄨㄚˋ|ㄊㄢˋ,carbon dioxide CO2
情境,108,ㄑㄧㄥˊ|ㄐㄧㄥˋ,situation
重複,107,ㄔㄨㄥˊ|ㄈㄨˋ,to repeat
評估,107,ㄆㄧㄥˊ|ㄍㄨ ,to evaluate
衛生,107,ㄨㄟˋ|ㄕㄥ ,health
正面,107,ㄓㄥˋ|ㄇㄧㄢˋ,front
給予,107,ㄐㄧˇ|ㄩˇ,to give
改革,106,ㄍㄞˇ|ㄍㄜˊ,reform
主張,106,ㄓㄨˇ|ㄓㄤ ,to advocate
加以,106,ㄐㄧㄚ |ㄧˇ,in addition
展現,106,ㄓㄢˇ|ㄒㄧㄢˋ,to emerge
挫折,105,ㄘㄨㄛˋ|ㄓㄜˊ,setback
回應,105,ㄏㄨㄟˊ|ㄧㄥˋ,to respond
立場,105,ㄌㄧˋ|ㄔㄤˊ,position
海嘯,105,ㄏㄞˇ|ㄒㄧㄠˋ,tsunami
之所以,104,ㄓ |ㄙㄨㄛˇ|ㄧˇ,the reason why N P
暴力,103,ㄅㄠˋ|ㄌㄧˋ,violence
居住,103,ㄐㄩ |ㄓㄨˋ,to reside
克服,103,ㄎㄜˋ|ㄈㄨˊ,overcome
勢力,103,ㄕˋ|ㄌㄧˋ,power
始終,103,ㄕˇ|ㄓㄨㄥ ,from beginning to end
相互,103,ㄒㄧㄤ |ㄏㄨˋ,each other
預測,103,ㄩˋ|ㄘㄜˋ,to forecast
預防,103,ㄩˋ|ㄈㄤˊ,to prevent
爆發,102,ㄅㄠˋ|ㄈㄚ ,to break out
損失,102,ㄙㄨㄣˇ|ㄕ ,loss
內戰,102,ㄋㄟˋ|ㄓㄢˋ,civil war
宇宙,101,ㄩˇ|ㄓㄡˋ,universe
紛紛,100,ㄈㄣ |ㄈㄣ ,one after another
領袖,100,ㄌㄧㄥˇ|ㄒㄧㄡˋ,leader
取代,100,ㄑㄩˇ|ㄉㄞˋ,to replace
為何,100,ㄨㄟˋ|ㄏㄜˊ,why
之類,100,ㄓ |ㄌㄟˋ,and so on
大地,99,ㄉㄚˋ|ㄉㄧˋ,earth
抗議,99,ㄎㄤˋ|ㄧˋ,to protest
擴大,99,ㄎㄨㄛˋ|ㄉㄚˋ,to expand
內在,99,ㄋㄟˋ|ㄗㄞˋ,inner
作物,99,ㄗㄨㄛˋ|ㄨˋ,crop
人際,97,ㄖㄣˊ|ㄐㄧˋ,human relationships
應用,97,ㄧㄥˋ|ㄩㄥˋ,to put to use
得以,97,ㄉㄜˊ|ㄧˇ,able to
澈底,96,ㄔㄜˋ|ㄉㄧˇ,
夥伴,96,ㄏㄨㄛˇ|ㄅㄢˋ,
農村,96,ㄋㄨㄥˊ|ㄘㄨㄣ ,rural area
採訪,95,ㄘㄞˇ|ㄈㄤˇ,to interview
皇后,95,ㄏㄨㄤˊ|ㄏㄡˋ,empress
集團,95,ㄐㄧˊ|ㄊㄨㄢˊ,group
聯盟,95,ㄌㄧㄢˊ|ㄇㄥˊ,alliance
敏感,95,ㄇㄧㄣˇ|ㄍㄢˇ,sensitive
人工,95,ㄖㄣˊ|ㄍㄨㄥ ,artificial
尋求,95,ㄒㄩㄣˊ|ㄑㄧㄡˊ,to seek
總理,95,ㄗㄨㄥˇ|ㄌㄧˇ,premier
象徵,95,ㄒㄧㄤˋ|ㄓㄥ ,emblem
風格,94,ㄈㄥ |ㄍㄜˊ,style
肥料,94,ㄈㄟˊ|ㄌㄧㄠˋ,fertilizer
精彩,93,ㄐㄧㄥ |ㄘㄞˇ,wonderful
尾巴,93,ㄨㄟˇ|ㄅㄚ˙,tail
部隊,93,ㄅㄨˋ|ㄉㄨㄟˋ,army
對抗,92,ㄉㄨㄟˋ|ㄎㄤˋ,to withstand
銷售,92,ㄒㄧㄠ |ㄕㄡˋ,to sell
形象,92,ㄒㄧㄥˊ|ㄒㄧㄤˋ,image
珍貴,92,ㄓㄣ |ㄍㄨㄟˋ,precious
乾旱,92,ㄍㄢ |ㄏㄢˋ,drought
機制,92,ㄐㄧ |ㄓˋ,mechanism
菩薩,92,ㄆㄨˊ|ㄙㄚˋ,Bodhisattva
帶領,91,ㄉㄞˋ|ㄌㄧㄥˇ,to guide
機率,91,ㄐㄧ |ㄌㄩˋ,probability
緊急,91,ㄐㄧㄣˇ|ㄐㄧˊ,urgent
人間,91,ㄖㄣˊ|ㄐㄧㄢ ,the human world
外界,91,ㄨㄞˋ|ㄐㄧㄝˋ,the outside world
效應,91,ㄒㄧㄠˋ|ㄧㄥˋ,effect
負面,90,ㄈㄨˋ|ㄇㄧㄢˋ,negative
國會,90,ㄍㄨㄛˊ|ㄏㄨㄟˋ,Parliament
特定,90,ㄊㄜˋ|ㄉㄧㄥˋ,special
一致,90,ㄧ |ㄓˋ,consistent
轉變,90,ㄓㄨㄢˇ|ㄅㄧㄢˋ,to change
族群,90,ㄗㄨˊ|ㄑㄩㄣˊ,ethnic group
措施,90,ㄘㄨㄛˋ|ㄕ ,measure
保留,89,ㄅㄠˇ|ㄌㄧㄡˊ,to keep
定義,89,ㄉㄧㄥˋ|ㄧˋ,definition
品種,89,ㄆㄧㄣˇ|ㄓㄨㄥˇ,breed
攝影,89,ㄕㄜˋ|ㄧㄥˇ,to take a photograph
探討,89,ㄊㄢˋ|ㄊㄠˇ,to investigate
原住民,89,ㄩㄢˊ|ㄓㄨˋ|ㄇㄧㄣˊ,indigenous peoples
朝廷,89,ㄔㄠˊ|ㄊㄧㄥˊ,court
開口,89,ㄎㄞ |ㄎㄡˇ,to open one's mouth
操作,88,ㄘㄠ |ㄗㄨㄛˋ,to work
足以,88,ㄗㄨˊ|ㄧˇ,sufficient to...
懺悔,88,ㄔㄢˋ|ㄏㄨㄟˇ,to repent
極端,88,ㄐㄧˊ|ㄉㄨㄢ ,extreme
探索,88,ㄊㄢˋ|ㄙㄨㄛˇ,to explore
細節,88,ㄒㄧˋ|ㄐㄧㄝˊ,details
系列,88,ㄒㄧˋ|ㄌㄧㄝˋ,series
大象,87,ㄉㄚˋ|ㄒㄧㄤˋ,elephant
下降,87,ㄒㄧㄚˋ|ㄐㄧㄤˋ,to decline
個案,87,ㄍㄜˋ|ㄢˋ,individual case
心態,87,ㄒㄧㄣ |ㄊㄞˋ,attitude
發動,86,ㄈㄚ |ㄉㄨㄥˋ,to start
焦慮,86,ㄐㄧㄠ |ㄌㄩˋ,anxious
困擾,86,ㄎㄨㄣˋ|ㄖㄠˇ,to perplex
皇上,86,ㄏㄨㄤˊ|ㄕㄤ˙,the emperor
大師,85,ㄉㄚˋ|ㄕ ,great master
獨特,85,ㄉㄨˊ|ㄊㄜˋ,unique
抵達,85,ㄉㄧˇ|ㄉㄚˊ,to arrive
耕種,85,ㄍㄥ |ㄓㄨㄥˋ,to till
擴散,85,ㄎㄨㄛˋ|ㄙㄢˋ,to spread
溫室,85,ㄨㄣ |ㄕˋ,greenhouse
王朝,85,ㄨㄤˊ|ㄔㄠˊ,dynasty
教練,84,ㄐㄧㄠˋ|ㄌㄧㄢˋ,instructor
角落,84,ㄐㄧㄠˇ|ㄌㄨㄛˋ,nook
專注,84,ㄓㄨㄢ |ㄓㄨˋ,to focus
祖先,84,ㄗㄨˇ|ㄒㄧㄢ ,ancestors
傳承,84,ㄔㄨㄢˊ|ㄔㄥˊ,to pass on
重建,83,ㄔㄨㄥˊ|ㄐㄧㄢˋ,to rebuild
地形,83,ㄉㄧˋ|ㄒㄧㄥˊ,topography
過世,83,ㄍㄨㄛˋ|ㄕˋ,to die
決策,83,ㄐㄩㄝˊ|ㄘㄜˋ,strategic decision
困境,83,ㄎㄨㄣˋ|ㄐㄧㄥˋ,predicament
談話,83,ㄊㄢˊ|ㄏㄨㄚˋ,to talk
萬一,83,ㄨㄢˋ|ㄧ ,just in case
最終,83,ㄗㄨㄟˋ|ㄓㄨㄥ ,final
靈魂,83,ㄌㄧㄥˊ|ㄏㄨㄣˊ,soul
產量,82,ㄔㄢˇ|ㄌㄧㄤˋ,output
考驗,82,ㄎㄠˇ|ㄧㄢˋ,to test
養成,82,ㄧㄤˇ|ㄔㄥˊ,to cultivate
衝擊,82,ㄔㄨㄥ |ㄐㄧˊ,to attack
方案,82,ㄈㄤ |ㄢˋ,plan
纖維,82,ㄒㄧㄢ |ㄨㄟˊ,fiber
引導,82,ㄧㄣˇ|ㄉㄠˇ,to guide
優勢,82,ㄧㄡ |ㄕˋ,superiority
打擊,81,ㄉㄚˇ|ㄐㄧˊ,to hit
核心,81,ㄏㄜˊ|ㄒㄧㄣ ,core
黃金,81,ㄏㄨㄤˊ|ㄐㄧㄣ ,gold
驚人,81,ㄐㄧㄥ |ㄖㄣˊ,astonishing
人格,81,ㄖㄣˊ|ㄍㄜˊ,personality
突破,81,ㄊㄨˊ|ㄆㄛˋ,to break through
選舉,81,ㄒㄩㄢˇ|ㄐㄩˇ,to elect
眼神,81,ㄧㄢˇ|ㄕㄣˊ,meaningful glance
異常,81,ㄧˋ|ㄔㄤˊ,unusual
眾人,81,ㄓㄨㄥˋ|ㄖㄣˊ,everyone
本質,81,ㄅㄣˇ|ㄓˊ,essence
體系,81,ㄊㄧˇ|ㄒㄧˋ,system
把握,80,ㄅㄚˇ|ㄨㄛˋ,to grasp
憤怒,80,ㄈㄣˋ|ㄋㄨˋ,angry
明確,80,ㄇㄧㄥˊ|ㄑㄩㄝˋ,clear-cut
手段,80,ㄕㄡˇ|ㄉㄨㄢˋ,method
安慰,79,ㄢ |ㄨㄟˋ,to comfort
補充,79,ㄅㄨˇ|ㄔㄨㄥ ,to replenish
動機,79,ㄉㄨㄥˋ|ㄐㄧ ,motive
公主,79,ㄍㄨㄥ |ㄓㄨˇ,princess
設立,79,ㄕㄜˋ|ㄌㄧˋ,to set up
依舊,79,ㄧ |ㄐㄧㄡˋ,as before
重要性,79,ㄓㄨㄥˋ|ㄧㄠˋ|ㄒㄧㄥˋ,importance
耕作,79,ㄍㄥ |ㄗㄨㄛˋ,farming
試圖,79,ㄕˋ|ㄊㄨˊ,to attempt
犧牲,79,ㄒㄧ |ㄕㄥ ,to sacrifice
包裝,78,ㄅㄠ |ㄓㄨㄤ ,to pack
步驟,78,ㄅㄨˋ|ㄗㄡˋ,procedure
測試,78,ㄘㄜˋ|ㄕˋ,to test
超越,78,ㄔㄠ |ㄩㄝˋ,to surpass
分類,78,ㄈㄣ |ㄌㄟˋ,to classify
供應,78,ㄍㄨㄥ |ㄧㄥˋ,to supply
古老,78,ㄍㄨˇ|ㄌㄠˇ,ancient
聯合,78,ㄌㄧㄢˊ|ㄏㄜˊ,to combine
神祕,78,ㄕㄣˊ|ㄇㄧˋ,mysterious
數據,78,ㄕㄨˋ|ㄐㄩˋ,data
細菌,78,ㄒㄧˋ|ㄐㄩㄣˋ,bacterium
依賴,78,ㄧ |ㄌㄞˋ,to depend on
渴望,78,ㄎㄜˇ|ㄨㄤˋ,to thirst for
老爺,78,ㄌㄠˇ|ㄧㄝˊ,lord
念頭,78,ㄋㄧㄢˋ|ㄊㄡ˙,thought
龐大,78,ㄆㄤˊ|ㄉㄚˋ,huge
趨勢,78,ㄑㄩ |ㄕˋ,trend
動力,77,ㄉㄨㄥˋ|ㄌㄧˋ,motive power
建設,77,ㄐㄧㄢˋ|ㄕㄜˋ,to build
臨時,77,ㄌㄧㄣˊ|ㄕˊ,as the time draws near
視覺,77,ㄕˋ|ㄐㄩㄝˊ,sight
抓住,77,ㄓㄨㄚ |ㄓㄨˋ,to grab hold of
蛋白質,77,ㄉㄢˋ|ㄅㄞˊ|ㄓˊ,protein
凡是,77,ㄈㄢˊ|ㄕˋ,each and every
型態,77,ㄒㄧㄥˊ|ㄊㄞˋ,form
拜託,76,ㄅㄞˋ|ㄊㄨㄛ ,please!
國民,76,ㄍㄨㄛˊ|ㄇㄧㄣˊ,nationals
焦點,76,ㄐㄧㄠ |ㄉㄧㄢˇ,focal point
料理,76,ㄌㄧㄠˋ|ㄌㄧˇ,to arrange
無數,76,ㄨˊ|ㄕㄨˋ,countless
研發,76,ㄧㄢˊ|ㄈㄚ ,to develop
慾望,76,ㄩˋ|ㄨㄤˋ,desire
承擔,76,ㄔㄥˊ|ㄉㄢ ,to undertake
和尚,76,ㄏㄜˊ|ㄕㄤˋ,Buddhist monk
歷程,76,ㄌㄧˋ|ㄔㄥˊ,course
援助,76,ㄩㄢˊ|ㄓㄨˋ,to help
必然,75,ㄅㄧˋ|ㄖㄢˊ,inevitable
行業,75,ㄏㄤˊ|ㄧㄝˋ,trade
街頭,75,ㄐㄧㄝ |ㄊㄡˊ,street
金融,75,ㄐㄧㄣ |ㄖㄨㄥˊ,banking
經由,75,ㄐㄧㄥ |ㄧㄡˊ,via
聚集,75,ㄐㄩˋ|ㄐㄧˊ,to assemble
理性,75,ㄌㄧˇ|ㄒㄧㄥˋ,reason
神奇,75,ㄕㄣˊ|ㄑㄧˊ,magical
手臂,75,ㄕㄡˇ|ㄅㄧˋ,arm
災害,75,ㄗㄞ |ㄏㄞˋ,calamity
救援,75,ㄐㄧㄡˋ|ㄩㄢˊ,to save
啟發,75,ㄑㄧˇ|ㄈㄚ ,to enlighten
太子,75,ㄊㄞˋ|ㄗˇ,crown prince
安心,74,ㄢ |ㄒㄧㄣ ,at ease
矛盾,74,ㄇㄠˊ|ㄉㄨㄣˋ,contradiction
推出,74,ㄊㄨㄟ |ㄔㄨ ,to push out
王子,74,ㄨㄤˊ|ㄗˇ,prince
小組,74,ㄒㄧㄠˇ|ㄗㄨˇ,group
原始,74,ㄩㄢˊ|ㄕˇ,first
處於,74,ㄔㄨˇ|ㄩˊ,to be in
心智,74,ㄒㄧㄣ |ㄓˋ,wisdom
周遭,74,ㄓㄡ |ㄗㄠ ,surrounding
傢伙,73,ㄐㄧㄚ |ㄏㄨㄛ˙,
露出,73,ㄌㄡˋ|ㄔㄨ ,to expose
人心,73,ㄖㄣˊ|ㄒㄧㄣ ,popular feeling
沙漠,73,ㄕㄚ |ㄇㄛˋ,desert
身心,73,ㄕㄣ |ㄒㄧㄣ ,body and mind
生理,73,ㄕㄥ |ㄌㄧˇ,physiology
士兵,73,ㄕˋ|ㄅㄧㄥ ,soldier
層次,73,ㄘㄥˊ|ㄘˋ,layer
墳墓,73,ㄈㄣˊ|ㄇㄨˋ,grave
蘿蔔,73,ㄌㄨㄛˊ|ㄅㄛ˙,radish
原理,73,ㄩㄢˊ|ㄌㄧˇ,principle
估計,72,ㄍㄨ |ㄐㄧˋ,to estimate
密切,72,ㄇㄧˋ|ㄑㄧㄝˋ,close
默默,72,ㄇㄛˋ|ㄇㄛˋ,in silence
模樣,72,ㄇㄛˊ|ㄧㄤˋ,look
石油,72,ㄕˊ|ㄧㄡˊ,oil
維護,72,ㄨㄟˊ|ㄏㄨˋ,to defend
依照,72,ㄧ |ㄓㄠˋ,according to
測量,72,ㄘㄜˋ|ㄌㄧㄤˊ,survey
層面,72,ㄘㄥˊ|ㄇㄧㄢˋ,aspect
罹患,72,ㄌㄧˊ|ㄏㄨㄢˋ,to suffer
教會,71,ㄐㄧㄠˋ|ㄏㄨㄟˋ,Christian church
警告,71,ㄐㄧㄥˇ|ㄍㄠˋ,to warn
具備,71,ㄐㄩˋ|ㄅㄟˋ,to possess
忙碌,71,ㄇㄤˊ|ㄌㄨˋ,busy
媳婦,71,ㄒㄧˊ|ㄈㄨˋ,daughter-in-law
喜悅,71,ㄒㄧˇ|ㄩㄝˋ,happy
看待,71,ㄎㄢˋ|ㄉㄞˋ,to look upon
思維,71,ㄙ |ㄨㄟˊ,thought
儀式,71,ㄧˊ|ㄕˋ,ceremony
意味,71,ㄧˋ|ㄨㄟˋ,meaning
有所,71,ㄧㄡˇ|ㄙㄨㄛˇ,somewhat
案例,70,ㄢˋ|ㄌㄧˋ,case
爆炸,70,ㄅㄠˋ|ㄓㄚˋ,explosion
禁止,70,ㄐㄧㄣˋ|ㄓˇ,to prohibit
邏輯,70,ㄌㄨㄛˊ|ㄐㄧˊ,logic
確認,70,ㄑㄩㄝˋ|ㄖㄣˋ,to confirm
上下,70,ㄕㄤˋ|ㄒㄧㄚˋ,up and down
說服,70,ㄕㄨㄟˋ|ㄈㄨˊ,to persuade
特徵,70,ㄊㄜˋ|ㄓㄥ ,characteristic
委員,70,ㄨㄟˇ|ㄩㄢˊ,committee member
學術,70,ㄒㄩㄝˊ|ㄕㄨˋ,learning
咱們,70,ㄗㄢˊ|ㄇㄣ˙,we or us  spoken to)
遭遇,70,ㄗㄠ |ㄩˋ,to meet with
洪水,70,ㄏㄨㄥˊ|ㄕㄨㄟˇ,deluge
詮釋,70,ㄑㄩㄢˊ|ㄕˋ,to interpret
改造,69,ㄍㄞˇ|ㄗㄠˋ,to transform
火山,69,ㄏㄨㄛˇ|ㄕㄢ ,volcano
家屬,69,ㄐㄧㄚ |ㄕㄨˇ,family member
人性,69,ㄖㄣˊ|ㄒㄧㄥˋ,human nature
失業,69,ㄕ |ㄧㄝˋ,unemployment
水分,69,ㄕㄨㄟˇ|ㄈㄣˋ,moisture content
消費,69,ㄒㄧㄠ |ㄈㄟˋ,to consume
在意,69,ㄗㄞˋ|ㄧˋ,to care about
證實,69,ㄓㄥˋ|ㄕˊ,to confirm
總之,69,ㄗㄨㄥˇ|ㄓ ,in a word
承受,69,ㄔㄥˊ|ㄕㄡˋ,to bear
談判,69,ㄊㄢˊ|ㄆㄢˋ,to negotiate
發覺,68,ㄈㄚ |ㄐㄩㄝˊ,to become aware
駕駛,68,ㄐㄧㄚˋ|ㄕˇ,to pilot
階級,68,ㄐㄧㄝ |ㄐㄧˊ,class
師父,68,ㄕ |ㄈㄨ˙,used for 師傅|师傅
外交,68,ㄨㄞˋ|ㄐㄧㄠ ,diplomacy
血液,68,ㄒㄧㄝˇ|ㄧㄝˋ,blood
優秀,68,ㄧㄡ |ㄒㄧㄡˋ,outstanding
原料,68,ㄩㄢˊ|ㄌㄧㄠˋ,raw material
爭取,68,ㄓㄥ |ㄑㄩˇ,to fight for
不禁,68,ㄅㄨˋ|ㄐㄧㄣ ,can't help
沉默,67,ㄔㄣˊ|ㄇㄛˋ,taciturn
傳播,67,ㄔㄨㄢˊ|ㄅㄛˋ,to disseminate
得知,67,ㄉㄜˊ|ㄓ ,to find out
防止,67,ㄈㄤˊ|ㄓˇ,to prevent
歲月,67,ㄙㄨㄟˋ|ㄩㄝˋ,years
無限,67,ㄨˊ|ㄒㄧㄢˋ,unlimited
資金,67,ㄗ |ㄐㄧㄣ ,funds
回饋,67,ㄏㄨㄟˊ|ㄎㄨㄟˋ,to repay a favor
進而,67,ㄐㄧㄣˋ|ㄦˊ,and then
沮喪,67,ㄐㄩˇ|ㄙㄤˋ,dispirited
元素,67,ㄩㄢˊ|ㄙㄨˋ,element
清朝,67,ㄑㄧㄥ |ㄔㄠˊ,Qing dynasty
演繹,67,ㄧㄢˇ|ㄧˋ,to unfold
承諾,66,ㄔㄥˊ|ㄋㄨㄛˋ,to promise
道歉,66,ㄉㄠˋ|ㄑㄧㄢˋ,to apologize
反抗,66,ㄈㄢˇ|ㄎㄤˋ,to resist
輔導,66,ㄈㄨˇ|ㄉㄠˇ,to give guidance
模型,66,ㄇㄛˊ|ㄒㄧㄥˊ,model
平原,66,ㄆㄧㄥˊ|ㄩㄢˊ,field
手工,66,ㄕㄡˇ|ㄍㄨㄥ ,handwork
心臟,66,ㄒㄧㄣ |ㄗㄤˋ,heart
種族,66,ㄓㄨㄥˇ|ㄗㄨˊ,race
走廊,66,ㄗㄡˇ|ㄌㄤˊ,corridor
帶動,66,ㄉㄞˋ|ㄉㄨㄥˋ,to spur
分布,66,ㄈㄣ |ㄅㄨˋ,to scatter
牧師,66,ㄇㄨˋ|ㄕ ,chaplain
生涯,66,ㄕㄥ |ㄧㄚˊ,career
實施,66,ㄕˊ|ㄕ ,to implement
作戰,66,ㄗㄨㄛˋ|ㄓㄢˋ,combat
極為,66,ㄐㄧˊ|ㄨㄟˊ,extremely
廠商,65,ㄔㄤˇ|ㄕㄤ ,manufacturer
地瓜,65,ㄉㄧˋ|ㄍㄨㄚ ,sweet potato
堅定,65,ㄐㄧㄢ |ㄉㄧㄥˋ,firm
驕傲,65,ㄐㄧㄠ |ㄠˋ,pride
考量,65,ㄎㄠˇ|ㄌㄧㄤˊ,to consider
示範,65,ㄕˋ|ㄈㄢˋ,to demonstrate
守護,65,ㄕㄡˇ|ㄏㄨˋ,to guard
書籍,65,ㄕㄨ |ㄐㄧˊ,books
脫離,65,ㄊㄨㄛ |ㄌㄧˊ,to break away from
項目,65,ㄒㄧㄤˋ|ㄇㄨˋ,item
選手,65,ㄒㄩㄢˇ|ㄕㄡˇ,athlete
允許,65,ㄩㄣˇ|ㄒㄩˇ,to permit
讚美,65,ㄗㄢˋ|ㄇㄟˇ,to admire
知名,65,ㄓ |ㄇㄧㄥˊ,well-known
促進,65,ㄘㄨˋ|ㄐㄧㄣˋ,to promote
呼籲,65,ㄏㄨ |ㄩˋ,to call on
監獄,65,ㄐㄧㄢ |ㄩˋ,prison
開拓,65,ㄎㄞ |ㄊㄨㄛˋ,to break new ground
信念,65,ㄒㄧㄣˋ|ㄋㄧㄢˋ,faith
珊瑚,65,ㄕㄢ |ㄏㄨˊ,coral
太后,65,ㄊㄞˋ|ㄏㄡˋ,Empress Dowager
沉重,64,ㄔㄣˊ|ㄓㄨㄥˋ,heavy
打破,64,ㄉㄚˇ|ㄆㄛˋ,to break
蝴蝶,64,ㄏㄨˊ|ㄉㄧㄝˊ,butterfly
勉強,64,ㄇㄧㄢˇ|ㄑㄧㄤˇ,to do with difficulty
明明,64,ㄇㄧㄥˊ|ㄇㄧㄥˊ,obviously
模仿,64,ㄇㄛˊ|ㄈㄤˇ,to imitate
情節,64,ㄑㄧㄥˊ|ㄐㄧㄝˊ,circumstances
上述,64,ㄕㄤˋ|ㄕㄨˋ,aforementioned
時光,64,ㄕˊ|ㄍㄨㄤ ,time
延續,64,ㄧㄢˊ|ㄒㄩˋ,to continue
邊緣,64,ㄅㄧㄢ |ㄩㄢˊ,edge
河川,64,ㄏㄜˊ|ㄔㄨㄢ ,rivers
唯有,64,ㄨㄟˊ|ㄧㄡˇ,only
悲傷,63,ㄅㄟ |ㄕㄤ ,sad
建造,63,ㄐㄧㄢˋ|ㄗㄠˋ,to construct
聯繫,63,ㄌㄧㄢˊ|ㄒㄧˋ,connection
前後,63,ㄑㄧㄢˊ|ㄏㄡˋ,around
熱帶,63,ㄖㄜˋ|ㄉㄞˋ,the tropics
師傅,63,ㄕ |ㄈㄨˋ,master
太平洋,63,ㄊㄞˋ|ㄆㄧㄥˊ|ㄧㄤˊ,Pacific Ocean
遺憾,63,ㄧˊ|ㄏㄢˋ,regret
一連串,63,ㄧ |ㄌㄧㄢˊ|ㄔㄨㄢˋ,a succession of
以往,63,ㄧˇ|ㄨㄤˇ,in the past
滋味,63,ㄗ |ㄨㄟˋ,taste
慈善,63,ㄘˊ|ㄕㄢˋ,benevolent
企圖,63,ㄑㄧˋ|ㄊㄨˊ,to attempt
永續,63,ㄩㄥˇ|ㄒㄩˋ,sustainable
種田,63,ㄓㄨㄥˋ|ㄊㄧㄢˊ,to farm
出身,62,ㄔㄨ |ㄕㄣ ,to be born of
代價,62,ㄉㄞˋ|ㄐㄧㄚˋ,price
動手,62,ㄉㄨㄥˋ|ㄕㄡˇ,to set about
反省,62,ㄈㄢˇ|ㄒㄧㄥˇ,to question oneself
港口,62,ㄍㄤˇ|ㄎㄡˇ,port
混亂,62,ㄏㄨㄣˋ|ㄌㄨㄢˋ,confusion
經費,62,ㄐㄧㄥ |ㄈㄟˋ,funds
目光,62,ㄇㄨˋ|ㄍㄨㄤ ,gaze
收穫,62,ㄕㄡ |ㄏㄨㄛˋ,to harvest
通通,62,ㄊㄨㄥ |ㄊㄨㄥ ,all
溫柔,62,ㄨㄣ |ㄖㄡˊ,gentle and soft
先前,62,ㄒㄧㄢ |ㄑㄧㄢˊ,before
嚴肅,62,ㄧㄢˊ|ㄙㄨˋ,solemn
真相,62,ㄓㄣ |ㄒㄧㄤˋ,the truth about sth
姿勢,62,ㄗ |ㄕˋ,posture
尊敬,62,ㄗㄨㄣ |ㄐㄧㄥˋ,to respect
教養,62,ㄐㄧㄠˋ|ㄧㄤˇ,to educate
天地,62,ㄊㄧㄢ |ㄉㄧˋ,heaven and earth
維他命,62,ㄨㄟˊ|ㄊㄚ |ㄇㄧㄥˋ,vitamin
烏龜,62,ㄨ |ㄍㄨㄟ ,tortoise
物資,62,ㄨˋ|ㄗ ,goods
反映,61,ㄈㄢˇ|ㄧㄥˋ,to mirror
干擾,61,ㄍㄢ |ㄖㄠˇ,to disturb
繼承,61,ㄐㄧˋ|ㄔㄥˊ,to inherit
景象,61,ㄐㄧㄥˇ|ㄒㄧㄤˋ,scene
陸續,61,ㄌㄨˋ|ㄒㄩˋ,in turn
群眾,61,ㄑㄩㄣˊ|ㄓㄨㄥˋ,mass
忍受,61,ㄖㄣˇ|ㄕㄡˋ,to bear
軟體,61,ㄖㄨㄢˇ|ㄊㄧˇ,software
彈性,61,ㄊㄢˊ|ㄒㄧㄥˋ,flexibility
舞蹈,61,ㄨˇ|ㄉㄠˋ,dance
下令,61,ㄒㄧㄚˋ|ㄌㄧㄥˋ,to give an order
應付,61,ㄧㄥ |ㄈㄨˋ,to deal with
擁抱,61,ㄩㄥˇ|ㄅㄠˋ,to embrace
長輩,61,ㄓㄤˇ|ㄅㄟˋ,one's elders
阻止,61,ㄗㄨˇ|ㄓˇ,to prevent
刻意,61,ㄎㄜˋ|ㄧˋ,intentionally
歷經,61,ㄌㄧˋ|ㄐㄧㄥ ,to experience
物種,61,ㄨˋ|ㄓㄨㄥˇ,species
有如,61,ㄧㄡˇ|ㄖㄨˊ,to be like sth
戰略,61,ㄓㄢˋ|ㄌㄩㄝˋ,strategy
自身,61,ㄗˋ|ㄕㄣ ,itself
保育,61,ㄅㄠˇ|ㄩˋ,childcare
寶貝,60,ㄅㄠˇ|ㄅㄟˋ,treasured object
北極,60,ㄅㄟˇ|ㄐㄧˊ,the North Pole
創業,60,ㄔㄨㄤˋ|ㄧㄝˋ,to start a major task
構成,60,ㄍㄡˋ|ㄔㄥˊ,to constitute
鏡頭,60,ㄐㄧㄥˋ|ㄊㄡˊ,camera lens
拍攝,60,ㄆㄞ |ㄕㄜˋ,to take
全面,60,ㄑㄩㄢˊ|ㄇㄧㄢˋ,all-around
腎臟,60,ㄕㄣˋ|ㄗㄤˋ,kidney
舒適,60,ㄕㄨ |ㄕˋ,cozy
物理,60,ㄨˋ|ㄌㄧˇ,physics
迎接,60,ㄧㄥˊ|ㄐㄧㄝ ,to welcome
助理,60,ㄓㄨˋ|ㄌㄧˇ,assistant
資產,60,ㄗ |ㄔㄢˇ,property
程序,60,ㄔㄥˊ|ㄒㄩˋ,procedures
建構,60,ㄐㄧㄢˋ|ㄍㄡˋ,to construct
野生,60,ㄧㄝˇ|ㄕㄥ ,wild
因緣,60,ㄧㄣ |ㄩㄢˊ,chance
栽培,60,ㄗㄞ |ㄆㄟˊ,to grow
材質,59,ㄘㄞˊ|ㄓˊ,texture of timber
穿著,59,ㄔㄨㄢ |ㄓㄨㄛˊ,attire
大會,59,ㄉㄚˋ|ㄏㄨㄟˋ,general assembly
乾脆,59,ㄍㄢ |ㄘㄨㄟˋ,candid
廣場,59,ㄍㄨㄤˇ|ㄔㄤˇ,public square
歡喜,59,ㄏㄨㄢ |ㄒㄧˇ,happy
頭腦,59,ㄊㄡˊ|ㄋㄠˇ,brains
憂鬱,59,ㄧㄡ |ㄩˋ,sullen
預計,59,ㄩˋ|ㄐㄧˋ,to forecast
糟糕,59,ㄗㄠ |ㄍㄠ ,too bad
掙扎,59,ㄓㄥ |ㄓㄚˊ,to struggle
重量,59,ㄓㄨㄥˋ|ㄌㄧㄤˋ,weight
追蹤,59,ㄓㄨㄟ |ㄗㄨㄥ ,to follow a trail
發酵,59,ㄈㄚ |ㄒㄧㄠˋ,to ferment
即便,59,ㄐㄧˊ|ㄅㄧㄢˋ,even if
設施,59,ㄕㄜˋ|ㄕ ,facilities
水源,59,ㄕㄨㄟˇ|ㄩㄢˊ,water source
所在,59,ㄙㄨㄛˇ|ㄗㄞˋ,place
栽種,59,ㄗㄞ |ㄓㄨㄥˋ,to plant
軍人,58,ㄐㄩㄣ |ㄖㄣˊ,serviceman
冷靜,58,ㄌㄥˇ|ㄐㄧㄥˋ,calm
蜜蜂,58,ㄇㄧˋ|ㄈㄥ ,bee
確保,58,ㄑㄩㄝˋ|ㄅㄠˇ,to ensure
世代,58,ㄕˋ|ㄉㄞˋ,for many generations
率領,58,ㄕㄨㄞˋ|ㄌㄧㄥˇ,to lead
孝順,58,ㄒㄧㄠˋ|ㄕㄨㄣˋ,filial
詢問,58,ㄒㄩㄣˊ|ㄨㄣˋ,to inquire
主持,58,ㄓㄨˇ|ㄔˊ,to take charge of
轉身,58,ㄓㄨㄢˇ|ㄕㄣ ,to turn round
規範,58,ㄍㄨㄟ |ㄈㄢˋ,norm
氣體,58,ㄑㄧˋ|ㄊㄧˇ,gas
傾聽,58,ㄑㄧㄥ |ㄊㄧㄥ ,to listen attentively
傾向,58,ㄑㄧㄥ |ㄒㄧㄤˋ,trend
屍體,58,ㄕ |ㄊㄧˇ,dead body
因應,58,ㄧㄣ |ㄧㄥˋ,to adapt to
安定,57,ㄢ |ㄉㄧㄥˋ,stable
不滿,57,ㄅㄨˋ|ㄇㄢˇ,resentful
管道,57,ㄍㄨㄢˇ|ㄉㄠˋ,tubing
老大,57,ㄌㄠˇ|ㄉㄚˋ,old age
泥土,57,ㄋㄧˊ|ㄊㄨˇ,earth
啟動,57,ㄑㄧˇ|ㄉㄨㄥˋ,to start
強化,57,ㄑㄧㄤˊ|ㄏㄨㄚˋ,to strengthen
親子,57,ㄑㄧㄣ |ㄗˇ,parent and child
清晨,57,ㄑㄧㄥ |ㄔㄣˊ,early morning
融入,57,ㄖㄨㄥˊ|ㄖㄨˋ,to blend into
宣傳,57,ㄒㄩㄢ |ㄔㄨㄢˊ,to disseminate
依據,57,ㄧ |ㄐㄩˋ,according to
疑問,57,ㄧˊ|ㄨㄣˋ,question
指揮,57,ㄓˇ|ㄏㄨㄟ ,to conduct
乾燥,57,ㄍㄢ |ㄗㄠˋ,dry
敘述,57,ㄒㄩˋ|ㄕㄨˋ,to relate
足跡,57,ㄗㄨˊ|ㄐㄧ ,footprint
分解,57,ㄈㄣ |ㄐㄧㄝˇ,to resolve
編輯,56,ㄅㄧㄢ |ㄐㄧˊ,to edit
財富,56,ㄘㄞˊ|ㄈㄨˋ,wealth
隔天,56,ㄍㄜˊ|ㄊㄧㄢ ,the next day
公布,56,ㄍㄨㄥ |ㄅㄨˋ,to announce
股票,56,ㄍㄨˇ|ㄆㄧㄠˋ,share certificate
廣泛,56,ㄍㄨㄤˇ|ㄈㄢˋ,wide
河流,56,ㄏㄜˊ|ㄌㄧㄡˊ,river
老頭,56,ㄌㄠˇ|ㄊㄡˊ,old fellow
冒險,56,ㄇㄠˋ|ㄒㄧㄢˇ,to take risks
親近,56,ㄑㄧㄣ |ㄐㄧㄣˋ,intimate
設定,56,ㄕㄜˋ|ㄉㄧㄥˋ,to set
時機,56,ㄕˊ|ㄐㄧ ,opportunity
事先,56,ㄕˋ|ㄒㄧㄢ ,in advance
診斷,56,ㄓㄣˇ|ㄉㄨㄢˋ,to diagnose
眾多,56,ㄓㄨㄥˋ|ㄉㄨㄛ ,numerous
境界,56,ㄐㄧㄥˋ|ㄐㄧㄝˋ,boundary
祈禱,56,ㄑㄧˊ|ㄉㄠˇ,to pray
形態,56,ㄒㄧㄥˊ|ㄊㄞˋ,shape
以便,56,ㄧˇ|ㄅㄧㄢˋ,so that
保障,55,ㄅㄠˇ|ㄓㄤˋ,to ensure
翅膀,55,ㄔˋ|ㄅㄤˇ,wing
除此之外,55,ㄔㄨˊ|ㄘˇ|ㄓ |ㄨㄞˋ,apart from this
搭配,55,ㄉㄚ |ㄆㄟˋ,to pair up
誕生,55,ㄉㄢˋ|ㄕㄥ ,to be born
多元,55,ㄉㄨㄛ |ㄩㄢˊ,poly-
堅強,55,ㄐㄧㄢ |ㄑㄧㄤˊ,staunch
就業,55,ㄐㄧㄡˋ|ㄧㄝˋ,to get a job
勞動,55,ㄌㄠˊ|ㄉㄨㄥˋ,work
流動,55,ㄌㄧㄡˊ|ㄉㄨㄥˋ,to flow
奇蹟,55,ㄑㄧˊ|ㄐㄧ ,
青蛙,55,ㄑㄧㄥ |ㄨㄚ ,frog
私人,55,ㄙ |ㄖㄣˊ,private
外在,55,ㄨㄞˋ|ㄗㄞˋ,external
王國,55,ㄨㄤˊ|ㄍㄨㄛˊ,kingdom
鄉親,55,ㄒㄧㄤ |ㄑㄧㄣ ,fellow countryman
主席,55,ㄓㄨˇ|ㄒㄧˊ,chairperson
創傷,55,ㄔㄨㄤ |ㄕㄤ ,wound
官方,55,ㄍㄨㄢ |ㄈㄤ ,government
果實,55,ㄍㄨㄛˇ|ㄕˊ,fruit
基於,55,ㄐㄧ |ㄩˊ,because of
景觀,55,ㄐㄧㄥˇ|ㄍㄨㄢ ,landscape
局勢,55,ㄐㄩˊ|ㄕˋ,situation
開啟,55,ㄎㄞ |ㄑㄧˇ,to open
臨床,55,ㄌㄧㄣˊ|ㄔㄨㄤˊ,clinical
人群,55,ㄖㄣˊ|ㄑㄩㄣˊ,crowd
抑制,55,ㄧˋ|ㄓˋ,to inhibit
質疑,55,ㄓˊ|ㄧˊ,to call into question
儲存,54,ㄔㄨˊ|ㄘㄨㄣˊ,stockpile
獨自,54,ㄉㄨˊ|ㄗˋ,alone
激動,54,ㄐㄧ |ㄉㄨㄥˋ,to move emotionally
檢驗,54,ㄐㄧㄢˇ|ㄧㄢˋ,to inspect
開刀,54,ㄎㄞ |ㄉㄠ ,to have an operation
請求,54,ㄑㄧㄥˇ|ㄑㄧㄡˊ,to request
繩子,54,ㄕㄥˊ|ㄗ˙,cord
實力,54,ㄕˊ|ㄌㄧˋ,strength
相似,54,ㄒㄧㄤ |ㄙˋ,similar
興建,54,ㄒㄧㄥ |ㄐㄧㄢˋ,to build
遙遠,54,ㄧㄠˊ|ㄩㄢˇ,distant
預算,54,ㄩˋ|ㄙㄨㄢˋ,budget
嘴脣,54,ㄗㄨㄟˇ|ㄔㄨㄣˊ,lip
反覆,54,ㄈㄢˇ|ㄈㄨˋ,repeatedly
關節,54,ㄍㄨㄢ |ㄐㄧㄝˊ,joint
輕易,54,ㄑㄧㄥ |ㄧˋ,easily
意志,54,ㄧˋ|ㄓˋ,will
引進,54,ㄧㄣˇ|ㄐㄧㄣˋ,to recommend
悲劇,53,ㄅㄟ |ㄐㄩˋ,tragedy
必定,53,ㄅㄧˋ|ㄉㄧㄥˋ,to be bound to
不可思議,53,ㄅㄨˋ|ㄎㄜˇ|ㄙ |ㄧˋ,inconceivable
部位,53,ㄅㄨˋ|ㄨㄟˋ,part
財產,53,ㄘㄞˊ|ㄔㄢˇ,property
發達,53,ㄈㄚ |ㄉㄚˊ,well-developed
感激,53,ㄍㄢˇ|ㄐㄧ ,to be grateful
加工,53,ㄐㄧㄚ |ㄍㄨㄥ ,to process
交易,53,ㄐㄧㄠ |ㄧˋ,to deal
謹慎,53,ㄐㄧㄣˇ|ㄕㄣˋ,cautious
陸地,53,ㄌㄨˋ|ㄉㄧˋ,dry land
清潔,53,ㄑㄧㄥ |ㄐㄧㄝˊ,clean
情勢,53,ㄑㄧㄥˊ|ㄕˋ,situation
事務,53,ㄕˋ|ㄨˋ,affairs
水災,53,ㄕㄨㄟˇ|ㄗㄞ ,flood
逃避,53,ㄊㄠˊ|ㄅㄧˋ,to escape
戲劇,53,ㄒㄧˋ|ㄐㄩˋ,a drama
遺產,53,ㄧˊ|ㄔㄢˇ,heritage
贏得,53,ㄧㄥˊ|ㄉㄜˊ,to win
螢幕,53,ㄧㄥˊ|ㄇㄨˋ,screen
圓滿,53,ㄩㄢˊ|ㄇㄢˇ,satisfactory
秩序,53,ㄓˋ|ㄒㄩˋ,order
見證,53,ㄐㄧㄢˋ|ㄓㄥˋ,to be witness to
釋放,53,ㄕˋ|ㄈㄤˋ,to release
雜草,53,ㄗㄚˊ|ㄘㄠˇ,weeds
整合,53,ㄓㄥˇ|ㄏㄜˊ,to conform
拯救,53,ㄓㄥˇ|ㄐㄧㄡˋ,to save
直覺,53,ㄓˊ|ㄐㄩㄝˊ,intuition
稻米,53,ㄉㄠˋ|ㄇㄧˇ,rice
防治,53,ㄈㄤˊ|ㄓˋ,to prevent and cure
出版社,52,ㄔㄨ |ㄅㄢˇ|ㄕㄜˋ,publishing house
單一,52,ㄉㄢ |ㄧ ,single
惡化,52,ㄜˋ|ㄏㄨㄚˋ,to worsen
分配,52,ㄈㄣ |ㄆㄟˋ,to distribute
瘋狂,52,ㄈㄥ |ㄎㄨㄤˊ,crazy
後悔,52,ㄏㄡˋ|ㄏㄨㄟˇ,to regret
華人,52,ㄏㄨㄚˊ|ㄖㄣˊ,ethnic Chinese person
家園,52,ㄐㄧㄚ |ㄩㄢˊ,home
陌生,52,ㄇㄛˋ|ㄕㄥ ,strange
燃燒,52,ㄖㄢˊ|ㄕㄠ ,to ignite
融合,52,ㄖㄨㄥˊ|ㄏㄜˊ,a mixture
搜尋,52,ㄙㄡ |ㄒㄩㄣˊ,to search
抬頭,52,ㄊㄞˊ|ㄊㄡˊ,to raise one's head
先進,52,ㄒㄧㄢ |ㄐㄧㄣˋ,advanced
性質,52,ㄒㄧㄥˋ|ㄓˊ,nature
儀器,52,ㄧˊ|ㄑㄧˋ,instrument
幽默,52,ㄧㄡ |ㄇㄛˋ,humor
正向,52,ㄓㄥˋ|ㄒㄧㄤˋ,forward
不時,52,ㄅㄨˋ|ㄕˊ,from time to time
處境,52,ㄔㄨˇ|ㄐㄧㄥˋ,situation
定位,52,ㄉㄧㄥˋ|ㄨㄟˋ,to orientate
檢測,52,ㄐㄧㄢˇ|ㄘㄜˋ,to detect
昆蟲,52,ㄎㄨㄣ |ㄔㄨㄥˊ,insect
弱勢,52,ㄖㄨㄛˋ|ㄕˋ,vulnerable
手法,52,ㄕㄡˇ|ㄈㄚˇ,technique
瞬間,52,ㄕㄨㄣˋ|ㄐㄧㄢ ,in an instant
文獻,52,ㄨㄣˊ|ㄒㄧㄢˋ,document
無奈,52,ㄨˊ|ㄋㄞˋ,to have no alternative
指標,52,ㄓˇ|ㄅㄧㄠ ,target
著作,52,ㄓㄨˋ|ㄗㄨㄛˋ,to write
輻射,52,ㄈㄨˊ|ㄕㄜˋ,radiation
擺脫,51,ㄅㄞˇ|ㄊㄨㄛ ,to break away from
場合,51,ㄔㄤˇ|ㄏㄜˊ,situation
脆弱,51,ㄘㄨㄟˋ|ㄖㄨㄛˋ,weak
典範,51,ㄉㄧㄢˇ|ㄈㄢˋ,model
高手,51,ㄍㄠ |ㄕㄡˇ,expert
痕跡,51,ㄏㄣˊ|ㄐㄧ ,vestige
懷孕,51,ㄏㄨㄞˊ|ㄩㄣˋ,pregnant
去世,51,ㄑㄩˋ|ㄕˋ,to pass away
設法,51,ㄕㄜˋ|ㄈㄚˇ,to try
天災,51,ㄊㄧㄢ |ㄗㄞ ,natural disaster
停留,51,ㄊㄧㄥˊ|ㄌㄧㄡˊ,to stop over
外來,51,ㄨㄞˋ|ㄌㄞˊ,external
消化,51,ㄒㄧㄠ |ㄏㄨㄚˋ,to digest
行程,51,ㄒㄧㄥˊ|ㄔㄥˊ,journey
原先,51,ㄩㄢˊ|ㄒㄧㄢ ,originally
打造,51,ㄉㄚˇ|ㄗㄠˋ,to create
發放,51,ㄈㄚ |ㄈㄤˋ,to provide
繁殖,51,ㄈㄢˊ|ㄓˊ,to breed
共識,51,ㄍㄨㄥˋ|ㄕˋ,common understanding
機械,51,ㄐㄧ |ㄒㄧㄝˋ,machine
接納,51,ㄐㄧㄝ |ㄋㄚˋ,to admit
來賓,51,ㄌㄞˊ|ㄅㄧㄣ ,guest
協調,51,ㄒㄧㄝˊ|ㄊㄧㄠˊ,to coordinate
再生,51,ㄗㄞˋ|ㄕㄥ ,to be reborn
炸彈,51,ㄓㄚˋ|ㄉㄢˋ,bomb
脈動,51,ㄇㄞˋ|ㄉㄨㄥˋ,pulse
核能,50,ㄏㄜˊ|ㄋㄥˊ,nuclear energy
和諧,50,ㄏㄜˊ|ㄒㄧㄝˊ,harmonious
基地,50,ㄐㄧ |ㄉㄧˋ,base
加速,50,ㄐㄧㄚ |ㄙㄨˋ,to speed up
價值觀,50,ㄐㄧㄚˋ|ㄓˊ|ㄍㄨㄢ ,system of values
減輕,50,ㄐㄧㄢˇ|ㄑㄧㄥ ,to lighten
解開,50,ㄐㄧㄝˇ|ㄎㄞ ,to untie
節省,50,ㄐㄧㄝˊ|ㄕㄥˇ,saving
其次,50,ㄑㄧˊ|ㄘˋ,next
舌頭,50,ㄕㄜˊ|ㄊㄡ˙,tongue
詩人,50,ㄕ |ㄖㄣˊ,bard
偷偷,50,ㄊㄡ |ㄊㄡ ,stealthily
無形,50,ㄨˊ|ㄒㄧㄥˊ,incorporeal
行政,50,ㄒㄧㄥˊ|ㄓㄥˋ,administration
震驚,50,ㄓㄣˋ|ㄐㄧㄥ ,to shock
支援,50,ㄓ |ㄩㄢˊ,to provide assistance
自行,50,ㄗˋ|ㄒㄧㄥˊ,voluntary
傳遞,50,ㄔㄨㄢˊ|ㄉㄧˋ,to transmit
村民,50,ㄘㄨㄣ |ㄇㄧㄣˊ,villager
村莊,50,ㄘㄨㄣ |ㄓㄨㄤ ,village
大幅,50,ㄉㄚˋ|ㄈㄨˊ,a big margin
階層,50,ㄐㄧㄝ |ㄘㄥˊ,social class
橋樑,50,ㄑㄧㄠˊ|ㄌㄧㄤˊ,bridge
武裝,50,ㄨˇ|ㄓㄨㄤ ,arms
火星,50,ㄏㄨㄛˇ|ㄒㄧㄥ ,spark
場景,49,ㄔㄤˇ|ㄐㄧㄥˇ,scene
場所,49,ㄔㄤˇ|ㄙㄨㄛˇ,location
燈光,49,ㄉㄥ |ㄍㄨㄤ ,lighting
隊伍,49,ㄉㄨㄟˋ|ㄨˇ,ranks
航空,49,ㄏㄤˊ|ㄎㄨㄥ ,aviation
寂寞,49,ㄐㄧˊ|ㄇㄛˋ,lonely
進展,49,ㄐㄧㄣˋ|ㄓㄢˇ,to make headway
來臨,49,ㄌㄞˊ|ㄌㄧㄣˊ,to approach
老鷹,49,ㄌㄠˇ|ㄧㄥ ,eagle
模糊,49,ㄇㄛˊ|ㄏㄨˊ,vague
木柴,49,ㄇㄨˋ|ㄔㄞˊ,firewood
難免,49,ㄋㄢˊ|ㄇㄧㄢˇ,hard to avoid
認定,49,ㄖㄣˋ|ㄉㄧㄥˋ,to maintain
身影,49,ㄕㄣ |ㄧㄥˇ,silhouette
蒐集,49,ㄙㄡ |ㄐㄧˊ,to gather
天使,49,ㄊㄧㄢ |ㄕˇ,angel
天堂,49,ㄊㄧㄢ |ㄊㄤˊ,paradise
隱藏,49,ㄧㄣˇ|ㄘㄤˊ,to hide
語氣,49,ㄩˇ|ㄑㄧˋ,tone
整齊,49,ㄓㄥˇ|ㄑㄧˊ,orderly
裝置,49,ㄓㄨㄤ |ㄓˋ,to install
子孫,49,ㄗˇ|ㄙㄨㄣ ,offspring
阻礙,49,ㄗㄨˇ|ㄞˋ,to obstruct
不已,49,ㄅㄨˋ|ㄧˇ,endlessly
大氣,49,ㄉㄚˋ|ㄑㄧˋ,atmosphere
爵士,49,ㄐㄩㄝˊ|ㄕˋ,knight
課題,49,ㄎㄜˋ|ㄊㄧˊ,task
免疫,49,ㄇㄧㄢˇ|ㄧˋ,immunity
貧困,49,ㄆㄧㄣˊ|ㄎㄨㄣˋ,impoverished
平台,49,ㄆㄧㄥˊ|ㄊㄞˊ,
權威,49,ㄑㄩㄢˊ|ㄨㄟ ,authority
消耗,49,ㄒㄧㄠ |ㄏㄠˋ,to use up
壓抑,49,ㄧㄚ |ㄧˋ,oppressive
演化,49,ㄧㄢˇ|ㄏㄨㄚˋ,to evolve
標本,49,ㄅㄧㄠ |ㄅㄣˇ,specimen
灌溉,49,ㄍㄨㄢˋ|ㄍㄞˋ,to irrigate
部屬,48,ㄅㄨˋ|ㄕㄨˇ,subordinate
傳達,48,ㄔㄨㄢˊ|ㄉㄚˊ,to pass on
短暫,48,ㄉㄨㄢˇ|ㄓㄢˋ,of short duration
顧問,48,ㄍㄨˋ|ㄨㄣˋ,adviser
教訓,48,ㄐㄧㄠˋ|ㄒㄩㄣˋ,to provide guidance
解除,48,ㄐㄧㄝˇ|ㄔㄨˊ,to remove
精力,48,ㄐㄧㄥ |ㄌㄧˋ,energy
劇本,48,ㄐㄩˋ|ㄅㄣˇ,script for play
旅程,48,ㄌㄩˇ|ㄔㄥˊ,journey
悄悄,48,ㄑㄧㄠˇ|ㄑㄧㄠˇ,quiet
熱愛,48,ㄖㄜˋ|ㄞˋ,to love ardently
善良,48,ㄕㄢˋ|ㄌㄧㄤˊ,good and honest
試驗,48,ㄕˋ|ㄧㄢˋ,experiment
特地,48,ㄊㄜˋ|ㄉㄧˋ,specially
挑選,48,ㄊㄧㄠ |ㄒㄩㄢˇ,to choose
投票,48,ㄊㄡˊ|ㄆㄧㄠˋ,to vote
膝蓋,48,ㄒㄧ |ㄍㄞˋ,knee
修正,48,ㄒㄧㄡ |ㄓㄥˋ,to revise
遭受,48,ㄗㄠ |ㄕㄡˋ,to suffer
職場,48,ㄓˊ|ㄔㄤˇ,workplace
兒女,48,ㄦˊ|ㄋㄩˇ,children
神父,48,ㄕㄣˊ|ㄈㄨˋ,father
時節,48,ㄕˊ|ㄐㄧㄝˊ,season
同仁,48,ㄊㄨㄥˊ|ㄖㄣˊ,
無比,48,ㄨˊ|ㄅㄧˇ,incomparable
著手,48,ㄓㄨㄛˊ|ㄕㄡˇ,to start out on a task
衝動,47,ㄔㄨㄥ |ㄉㄨㄥˋ,to have an urge
燈泡,47,ㄉㄥ |ㄆㄠˋ,light bulb
古人,47,ㄍㄨˇ|ㄖㄣˊ,the ancients
過於,47,ㄍㄨㄛˋ|ㄩˊ,excessively
孩童,47,ㄏㄞˊ|ㄊㄨㄥˊ,child
後代,47,ㄏㄡˋ|ㄉㄞˋ,descendant
絕望,47,ㄐㄩㄝˊ|ㄨㄤˋ,to despair
客觀,47,ㄎㄜˋ|ㄍㄨㄢ ,objective
流傳,47,ㄌㄧㄡˊ|ㄔㄨㄢˊ,to spread
屁股,47,ㄆㄧˋ|ㄍㄨ˙,buttocks
捨不得,47,ㄕㄜˇ|ㄅㄨˋ|ㄉㄜ˙,to hate to do sth
物體,47,ㄨˋ|ㄊㄧˇ,object
向來,47,ㄒㄧㄤˋ|ㄌㄞˊ,always
用途,47,ㄩㄥˋ|ㄊㄨˊ,use
預先,47,ㄩˋ|ㄒㄧㄢ ,beforehand
注重,47,ㄓㄨˋ|ㄓㄨㄥˋ,to pay attention to
慈悲,47,ㄘˊ|ㄅㄟ ,mercy
檢視,47,ㄐㄧㄢˇ|ㄕˋ,to inspect
介入,47,ㄐㄧㄝˋ|ㄖㄨˋ,to intervene
以致,47,ㄧˇ|ㄓˋ,down to
脂肪,47,ㄓ |ㄈㄤˊ,fat
步道,46,ㄅㄨˋ|ㄉㄠˋ,walking path
代替,46,ㄉㄞˋ|ㄊㄧˋ,to replace
檔案,46,ㄉㄤˇ|ㄢˋ,file
當代,46,ㄉㄤ |ㄉㄞˋ,the present age
定期,46,ㄉㄧㄥˋ|ㄑㄧˊ,at set dates
對立,46,ㄉㄨㄟˋ|ㄌㄧˋ,to oppose
關聯,46,ㄍㄨㄢ |ㄌㄧㄢˊ,to be related
廣播,46,ㄍㄨㄤˇ|ㄅㄛˋ,broadcast
光明,46,ㄍㄨㄤ |ㄇㄧㄥˊ,light
規矩,46,ㄍㄨㄟ |ㄐㄩˇ,rule
交談,46,ㄐㄧㄠ |ㄊㄢˊ,to discuss
盡力,46,ㄐㄧㄣˋ|ㄌㄧˋ,to spare no effort
誇張,46,ㄎㄨㄚ |ㄓㄤ ,to exaggerate
評論,46,ㄆㄧㄥˊ|ㄌㄨㄣˋ,to comment on
強迫,46,ㄑㄧㄤˇ|ㄆㄛˋ,to compel
神話,46,ㄕㄣˊ|ㄏㄨㄚˋ,legend
獅子,46,ㄕ |ㄗ˙,lion
書寫,46,ㄕㄨ |ㄒㄧㄝˇ,to write
投降,46,ㄊㄡˊ|ㄒㄧㄤˊ,to surrender
小伙子,46,ㄒㄧㄠˇ|ㄏㄨㄛˇ|ㄗ˙,young man
血管,46,ㄒㄧㄝˇ|ㄍㄨㄢˇ,vein
心力,46,ㄒㄧㄣ |ㄌㄧˋ,mental and physical
以免,46,ㄧˇ|ㄇㄧㄢˇ,in order to avoid
戰場,46,ㄓㄢˋ|ㄔㄤˊ,battlefield
掌控,46,ㄓㄤˇ|ㄎㄨㄥˋ,to control
轉換,46,ㄓㄨㄢˇ|ㄏㄨㄢˋ,to change
覺醒,46,ㄐㄩㄝˊ|ㄒㄧㄥˇ,to awaken
人道,46,ㄖㄣˊ|ㄉㄠˋ,human sympathy
人為,46,ㄖㄣˊ|ㄨㄟˊ,artificial
喪失,46,ㄙㄤˋ|ㄕ ,to lose
實行,46,ㄕˊ|ㄒㄧㄥˊ,to implement
隨後,46,ㄙㄨㄟˊ|ㄏㄡˋ,soon after
災情,46,ㄗㄞ |ㄑㄧㄥˊ,disastrous situation
暗示,45,ㄢˋ|ㄕˋ,to hint
不妨,45,ㄅㄨˋ|ㄈㄤˊ,there is no harm in
差距,45,ㄔㄚ |ㄐㄩˋ,disparity
懲罰,45,ㄔㄥˊ|ㄈㄚˊ,penalty
成就感,45,ㄔㄥˊ|ㄐㄧㄡˋ|ㄍㄢˇ,sense of achievement
單獨,45,ㄉㄢ |ㄉㄨˊ,alone
富裕,45,ㄈㄨˋ|ㄩˋ,prosperous
孤獨,45,ㄍㄨ |ㄉㄨˊ,lonely
基金,45,ㄐㄧ |ㄐㄧㄣ ,fund
架構,45,ㄐㄧㄚˋ|ㄍㄡˋ,to construct
交代,45,ㄐㄧㄠ |ㄉㄞˋ,to transfer
勞工,45,ㄌㄠˊ|ㄍㄨㄥ ,labor
每當,45,ㄇㄟˇ|ㄉㄤ ,whenever
排除,45,ㄆㄞˊ|ㄔㄨˊ,to eliminate
佩服,45,ㄆㄟˋ|ㄈㄨˊ,to admire
頻繁,45,ㄆㄧㄣˊ|ㄈㄢˊ,frequently
傷口,45,ㄕㄤ |ㄎㄡˇ,wound
太空,45,ㄊㄞˋ|ㄎㄨㄥ ,outer space
提早,45,ㄊㄧˊ|ㄗㄠˇ,ahead of schedule
團結,45,ㄊㄨㄢˊ|ㄐㄧㄝˊ,to unite
細心,45,ㄒㄧˋ|ㄒㄧㄣ ,careful
遺傳,45,ㄧˊ|ㄔㄨㄢˊ,heredity
陰影,45,ㄧㄣ |ㄧㄥˇ,shadow
有心,45,ㄧㄡˇ|ㄒㄧㄣ ,to have a mind to
猶豫,45,ㄧㄡˊ|ㄩˋ,to hesitate
噪音,45,ㄗㄠˋ|ㄧㄣ ,rumble
指示,45,ㄓˇ|ㄕˋ,to point out
姿態,45,ㄗ |ㄊㄞˋ,attitude
島嶼,45,ㄉㄠˇ|ㄩˇ,island
奮鬥,45,ㄈㄣˋ|ㄉㄡˋ,to strive
固然,45,ㄍㄨˋ|ㄖㄢˊ,admittedly
聆聽,45,ㄌㄧㄥˊ|ㄊㄧㄥ ,to listen
模擬,45,ㄇㄛˊ|ㄋㄧˇ,imitation
入侵,45,ㄖㄨˋ|ㄑㄧㄣ ,to invade
山脈,45,ㄕㄢ |ㄇㄞˋ,mountain range
明朝,45,ㄇㄧㄥˊ|ㄔㄠˊ,tomorrow morning
排放,45,ㄆㄞˊ|ㄈㄤˋ,to arrange in order
誠實,44,ㄔㄥˊ|ㄕˊ,honest
崇拜,44,ㄔㄨㄥˊ|ㄅㄞˋ,to worship
害羞,44,ㄏㄞˋ|ㄒㄧㄡ ,shy
後者,44,ㄏㄡˋ|ㄓㄜˇ,the latter
集體,44,ㄐㄧˊ|ㄊㄧˇ,collective
節能,44,ㄐㄧㄝˊ|ㄋㄥˊ,to save energy
盡快,44,ㄐㄧㄣˋ|ㄎㄨㄞˋ,
連接,44,ㄌㄧㄢˊ|ㄐㄧㄝ ,to link
流浪,44,ㄌㄧㄡˊ|ㄌㄤˋ,to drift about
落後,44,ㄌㄨㄛˋ|ㄏㄡˋ,to fall behind
頻率,44,ㄆㄧㄣˊ|ㄌㄩˋ,frequency
起碼,44,ㄑㄧˇ|ㄇㄚˇ,at the minimum
情報,44,ㄑㄧㄥˊ|ㄅㄠˋ,information
清理,44,ㄑㄧㄥ |ㄌㄧˇ,to clear up
清醒,44,ㄑㄧㄥ |ㄒㄧㄥˇ,clear-headed
柔軟,44,ㄖㄡˊ|ㄖㄨㄢˇ,soft
無論如何,44,ㄨˊ|ㄌㄨㄣˋ|ㄖㄨˊ|ㄏㄜˊ,whatever the case
友誼,44,ㄧㄡˇ|ㄧˋ,companionship
贊成,44,ㄗㄢˋ|ㄔㄥˊ,to approve
財政,44,ㄘㄞˊ|ㄓㄥˋ,finances
純粹,44,ㄔㄨㄣˊ|ㄘㄨㄟˋ,pure
鬥爭,44,ㄉㄡˋ|ㄓㄥ ,a struggle
法則,44,ㄈㄚˇ|ㄗㄜˊ,law
及時,44,ㄐㄧˊ|ㄕˊ,timely
落實,44,ㄌㄨㄛˋ|ㄕˊ,practical
侵襲,44,ㄑㄧㄣ |ㄒㄧˊ,to invade
世人,44,ㄕˋ|ㄖㄣˊ,people
隨即,44,ㄙㄨㄟˊ|ㄐㄧˊ,immediately
銀子,44,ㄧㄣˊ|ㄗ˙,money
營造,44,ㄧㄥˊ|ㄗㄠˋ,to build
源頭,44,ㄩㄢˊ|ㄊㄡˊ,source
債務,44,ㄓㄞˋ|ㄨˋ,debt
震撼,44,ㄓㄣˋ|ㄏㄢˋ,to shake
終究,44,ㄓㄨㄥ |ㄐㄧㄡˋ,in the end
傍晚,43,ㄅㄤ |ㄨㄢˇ,in the evening
寶貴,43,ㄅㄠˇ|ㄍㄨㄟˋ,valuable
保守,43,ㄅㄠˇ|ㄕㄡˇ,conservative
弟子,43,ㄉㄧˋ|ㄗˇ,disciple
點子,43,ㄉㄧㄢˇ|ㄗ˙,spot
跌倒,43,ㄉㄧㄝˊ|ㄉㄠˇ,to tumble
發育,43,ㄈㄚ |ㄩˋ,to develop
分裂,43,ㄈㄣ |ㄌㄧㄝˋ,to split up
否認,43,ㄈㄡˇ|ㄖㄣˋ,to deny
節奏,43,ㄐㄧㄝˊ|ㄗㄡˋ,rhythm
流程,43,ㄌㄧㄡˊ|ㄔㄥˊ,course
魅力,43,ㄇㄟˋ|ㄌㄧˋ,charm
難題,43,ㄋㄢˊ|ㄊㄧˊ,difficult problem
拚命,43,ㄆㄢˋ|ㄇㄧㄥˋ,
評價,43,ㄆㄧㄥˊ|ㄐㄧㄚˋ,to evaluate
親手,43,ㄑㄧㄣ |ㄕㄡˇ,personally
十足,43,ㄕˊ|ㄗㄨˊ,ample
無關,43,ㄨˊ|ㄍㄨㄢ ,unrelated
消除,43,ㄒㄧㄠ |ㄔㄨˊ,to eliminate
凶手,43,ㄒㄩㄥ |ㄕㄡˇ,murderer
爭議,43,ㄓㄥ |ㄧˋ,controversy
制定,43,ㄓˋ|ㄉㄧㄥˋ,to draw up
主導,43,ㄓㄨˇ|ㄉㄠˇ,leading
總裁,43,ㄗㄨㄥˇ|ㄘㄞˊ,chairman
遵守,43,ㄗㄨㄣ |ㄕㄡˇ,to comply with
單元,43,ㄉㄢ |ㄩㄢˊ,unit
行列,43,ㄏㄤˊ|ㄌㄧㄝˋ,formation
機關,43,ㄐㄧ |ㄍㄨㄢ ,mechanism
聯邦,43,ㄌㄧㄢˊ|ㄅㄤ ,federal
腦海,43,ㄋㄠˇ|ㄏㄞˇ,the mind
清晰,43,ㄑㄧㄥ |ㄒㄧ ,clear
上游,43,ㄕㄤˋ|ㄧㄡˊ,upper reaches
食用,43,ㄕˊ|ㄩㄥˋ,to eat
絲毫,43,ㄙ |ㄏㄠˊ,a bit
思索,43,ㄙ |ㄙㄨㄛˇ,to think deeply
體制,43,ㄊㄧˇ|ㄓˋ,system
衛星,43,ㄨㄟˋ|ㄒㄧㄥ ,satellite
線索,43,ㄒㄧㄢˋ|ㄙㄨㄛˇ,trail
掌聲,43,ㄓㄤˇ|ㄕㄥ ,applause
公頃,43,ㄍㄨㄥ |ㄑㄧㄥˇ,hectare
按摩,42,ㄢˋ|ㄇㄛˊ,massage
包圍,42,ㄅㄠ |ㄨㄟˊ,to surround
保險,42,ㄅㄠˇ|ㄒㄧㄢˇ,insurance
不利,42,ㄅㄨˋ|ㄌㄧˋ,unfavorable
財務,42,ㄘㄞˊ|ㄨˋ,financial affairs
擔憂,42,ㄉㄢ |ㄧㄡ ,to worry
分離,42,ㄈㄣ |ㄌㄧˊ,to separate
公民,42,ㄍㄨㄥ |ㄇㄧㄣˊ,citizen
關閉,42,ㄍㄨㄢ |ㄅㄧˋ,to close
貴族,42,ㄍㄨㄟˋ|ㄗㄨˊ,lord
寒冷,42,ㄏㄢˊ|ㄌㄥˇ,cold
緩慢,42,ㄏㄨㄢˇ|ㄇㄢˋ,slow
幻想,42,ㄏㄨㄢˋ|ㄒㄧㄤˇ,to fantasize
技能,42,ㄐㄧˋ|ㄋㄥˊ,technical ability
傑出,42,ㄐㄧㄝˊ|ㄔㄨ ,outstanding
藉口,42,ㄐㄧㄝˋ|ㄎㄡˇ,to use as an excuse
就讀,42,ㄐㄧㄡˋ|ㄉㄨˊ,to go to school
利潤,42,ㄌㄧˋ|ㄖㄨㄣˋ,profits
馬鈴薯,42,ㄇㄚˇ|ㄌㄧㄥˊ|ㄕㄨˇ,potato
眉毛,42,ㄇㄟˊ|ㄇㄠˊ,eyebrow
起身,42,ㄑㄧˇ|ㄕㄣ ,to get up
青春,42,ㄑㄧㄥ |ㄔㄨㄣ ,youth
人權,42,ㄖㄣˊ|ㄑㄩㄢˊ,human rights
談論,42,ㄊㄢˊ|ㄌㄨㄣˋ,to discuss
圖案,42,ㄊㄨˊ|ㄢˋ,design
威力,42,ㄨㄟ |ㄌㄧˋ,might
溫和,42,ㄨㄣ |ㄏㄜˊ,mild
香氣,42,ㄒㄧㄤ |ㄑㄧˋ,fragrance
心意,42,ㄒㄧㄣ |ㄧˋ,intention
展示,42,ㄓㄢˇ|ㄕˋ,to reveal
住宅,42,ㄓㄨˋ|ㄓㄞˊ,residence
出於,42,ㄔㄨ |ㄩˊ,due to
頓時,42,ㄉㄨㄣˋ|ㄕˊ,immediately
風暴,42,ㄈㄥ |ㄅㄠˋ,storm
稿子,42,ㄍㄠˇ|ㄗ˙,draft of a document
鄰近,42,ㄌㄧㄣˊ|ㄐㄧㄣˋ,neighboring
攝取,42,ㄕㄜˋ|ㄑㄩˇ,to absorb
水泥,42,ㄕㄨㄟˇ|ㄋㄧˊ,cement
提議,42,ㄊㄧˊ|ㄧˋ,proposal
外觀,42,ㄨㄞˋ|ㄍㄨㄢ ,outward appearance
修復,42,ㄒㄧㄡ |ㄈㄨˋ,to restore
野外,42,ㄧㄝˇ|ㄨㄞˋ,countryside
運輸,42,ㄩㄣˋ|ㄕㄨ ,to transport
召開,42,ㄓㄠˋ|ㄎㄞ ,to convene
支撐,42,ㄓ |ㄔㄥ ,to prop up
認證,42,ㄖㄣˋ|ㄓㄥˋ,to authenticate
愛護,41,ㄞˋ|ㄏㄨˋ,to cherish
出兵,41,ㄔㄨ |ㄅㄧㄥ ,to send troops
創立,41,ㄔㄨㄤˋ|ㄌㄧˋ,to establish
惡劣,41,ㄜˋ|ㄌㄧㄝˋ,vile
返回,41,ㄈㄢˇ|ㄏㄨㄟˊ,to return to
飛行,41,ㄈㄟ |ㄒㄧㄥˊ,to fly
功效,41,ㄍㄨㄥ |ㄒㄧㄠˋ,efficacy
古典,41,ㄍㄨˇ|ㄉㄧㄢˇ,classical
何況,41,ㄏㄜˊ|ㄎㄨㄤˋ,let alone
集合,41,ㄐㄧˊ|ㄏㄜˊ,to gather
檢討,41,ㄐㄧㄢˇ|ㄊㄠˇ,to examine or inspect
金屬,41,ㄐㄧㄣ |ㄕㄨˇ,metal
器官,41,ㄑㄧˋ|ㄍㄨㄢ ,organ
親身,41,ㄑㄧㄣ |ㄕㄣ ,personal
取消,41,ㄑㄩˇ|ㄒㄧㄠ ,to cancel
天主教,41,ㄊㄧㄢ |ㄓㄨˇ|ㄐㄧㄠˋ,Catholicism
往後,41,ㄨㄤˇ|ㄏㄡˋ,from now on
未必,41,ㄨㄟˋ|ㄅㄧˋ,not necessarily
攜帶,41,ㄒㄧ |ㄉㄞˋ,to carry
現今,41,ㄒㄧㄢˋ|ㄐㄧㄣ ,now
羨慕,41,ㄒㄧㄢˋ|ㄇㄨˋ,to envy
消滅,41,ㄒㄧㄠ |ㄇㄧㄝˋ,to put an end to
依靠,41,ㄧ |ㄎㄠˋ,to rely on sth
幼兒,41,ㄧㄡˋ|ㄦˊ,young child
娛樂,41,ㄩˊ|ㄌㄜˋ,to entertain
在場,41,ㄗㄞˋ|ㄔㄤˊ,to be present
佔領,41,ㄓㄢˋ|ㄌㄧㄥˇ,to capture
肢體,41,ㄓ |ㄊㄧˇ,limb
重心,41,ㄓㄨㄥˋ|ㄒㄧㄣ ,center of gravity
場面,41,ㄔㄤˊ|ㄇㄧㄢˋ,scene
廢棄,41,ㄈㄟˋ|ㄑㄧˋ,to discard
覆蓋,41,ㄈㄨˋ|ㄍㄞˋ,to cover
回報,41,ㄏㄨㄟˊ|ㄅㄠˋ,return
活化,41,ㄏㄨㄛˊ|ㄏㄨㄚˋ,activation
困惑,41,ㄎㄨㄣˋ|ㄏㄨㄛˋ,bewildered
倫理,41,ㄌㄨㄣˊ|ㄌㄧˇ,ethics
虔誠,41,ㄑㄧㄢˊ|ㄔㄥˊ,pious
燃料,41,ㄖㄢˊ|ㄌㄧㄠˋ,fuel
設置,41,ㄕㄜˋ|ㄓˋ,to set up
生死,41,ㄕㄥ |ㄙˇ,life or death
使命,41,ㄕˇ|ㄇㄧㄥˋ,mission
實質,41,ㄕˊ|ㄓˊ,substance
危害,41,ㄨㄟˊ|ㄏㄞˋ,to jeopardize
相較,41,ㄒㄧㄤ |ㄐㄧㄠˋ,to compare
言語,41,ㄧㄢˊ|ㄩˇ,words
執著,41,ㄓˊ|ㄓㄨㄛˊ,to be dedicated
本土,40,ㄅㄣˇ|ㄊㄨˇ,one's native country
長久,40,ㄔㄤˊ|ㄐㄧㄡˇ,long time
處罰,40,ㄔㄨˇ|ㄈㄚˊ,to penalize
貸款,40,ㄉㄞˋ|ㄎㄨㄢˇ,a loan
當局,40,ㄉㄤ |ㄐㄩˊ,authorities
抵抗,40,ㄉㄧˇ|ㄎㄤˋ,to resist
對付,40,ㄉㄨㄟˋ|ㄈㄨ˙,to handle
分辨,40,ㄈㄣ |ㄅㄧㄢˋ,to distinguish
封閉,40,ㄈㄥ |ㄅㄧˋ,to close
改進,40,ㄍㄞˇ|ㄐㄧㄣˋ,to improve
尷尬,40,ㄍㄢ |ㄍㄚˋ,awkward
跟隨,40,ㄍㄣ |ㄙㄨㄟˊ,to follow
罕見,40,ㄏㄢˇ|ㄐㄧㄢˋ,rare
花朵,40,ㄏㄨㄚ |ㄉㄨㄛˇ,flower
艱難,40,ㄐㄧㄢ |ㄋㄢˊ,difficult
講究,40,ㄐㄧㄤˇ|ㄐㄧㄡˋ,tastefully chosen
解說,40,ㄐㄧㄝˇ|ㄕㄨㄛ ,to explain
老家,40,ㄌㄠˇ|ㄐㄧㄚ ,native place
前途,40,ㄑㄧㄢˊ|ㄊㄨˊ,prospects
社交,40,ㄕㄜˋ|ㄐㄧㄠ ,interaction
往來,40,ㄨㄤˇ|ㄌㄞˊ,dealings
心思,40,ㄒㄧㄣ |ㄙ ,mind
嚴厲,40,ㄧㄢˊ|ㄌㄧˋ,severe
養生,40,ㄧㄤˇ|ㄕㄥ ,curing
資格,40,ㄗ |ㄍㄜˊ,qualifications
總算,40,ㄗㄨㄥˇ|ㄙㄨㄢˋ,at long last
瀕臨,40,ㄅㄧㄣ |ㄌㄧㄣˊ,on the edge of
重重,40,ㄔㄨㄥˊ|ㄔㄨㄥˊ,layer upon layer
大體,40,ㄉㄚˋ|ㄊㄧˇ,in general
改良,40,ㄍㄞˇ|ㄌㄧㄤˊ,to improve
後續,40,ㄏㄡˋ|ㄒㄩˋ,follow-up
回歸,40,ㄏㄨㄟˊ|ㄍㄨㄟ ,to return to
會談,40,ㄏㄨㄟˋ|ㄊㄢˊ,talks
貨幣,40,ㄏㄨㄛˋ|ㄅㄧˋ,currency
激發,40,ㄐㄧ |ㄈㄚ ,to arouse
漫長,40,ㄇㄢˋ|ㄔㄤˊ,very long
偏遠,40,ㄆㄧㄢ |ㄩㄢˇ,remote
搶救,40,ㄑㄧㄤˇ|ㄐㄧㄡˋ,to rescue
瑞典,40,ㄖㄨㄟˋ|ㄉㄧㄢˇ,Sweden
升高,40,ㄕㄥ |ㄍㄠ ,to raise
示威,40,ㄕˋ|ㄨㄟ ,to demonstrate
推行,40,ㄊㄨㄟ |ㄒㄧㄥˊ,to put into effect
相機,40,ㄒㄧㄤˋ|ㄐㄧ ,camera
指數,40,ㄓˇ|ㄕㄨˋ,index
唐朝,40,ㄊㄤˊ|ㄔㄠˊ,Tang dynasty
悲觀,39,ㄅㄟ |ㄍㄨㄢ ,pessimistic
次數,39,ㄘˋ|ㄕㄨˋ,number of times
大膽,39,ㄉㄚˋ|ㄉㄢˇ,brazen
逮捕,39,ㄉㄞˋ|ㄅㄨˇ,to arrest
發起,39,ㄈㄚ |ㄑㄧˇ,to originate
個別,39,ㄍㄜˋ|ㄅㄧㄝˊ,individually
攻打,39,ㄍㄨㄥ |ㄉㄚˇ,to attack
繪畫,39,ㄏㄨㄟˋ|ㄏㄨㄚˋ,to draw
混合,39,ㄏㄨㄣˋ|ㄏㄜˊ,to mix
嫉妒,39,ㄐㄧˊ|ㄉㄨˋ,to be jealous of
進攻,39,ㄐㄧㄣˋ|ㄍㄨㄥ ,to attack
聚會,39,ㄐㄩˋ|ㄏㄨㄟˋ,party
劇烈,39,ㄐㄩˋ|ㄌㄧㄝˋ,violent
靈感,39,ㄌㄧㄥˊ|ㄍㄢˇ,inspiration
零件,39,ㄌㄧㄥˊ|ㄐㄧㄢˋ,part
祕書,39,ㄇㄧˋ|ㄕㄨ ,secretary
面向,39,ㄇㄧㄢˋ|ㄒㄧㄤˋ,
偶然,39,ㄡˇ|ㄖㄢˊ,incidentally
平凡,39,ㄆㄧㄥˊ|ㄈㄢˊ,commonplace
食材,39,ㄕˊ|ㄘㄞˊ,ingredient
適用,39,ㄕˋ|ㄩㄥˋ,to be applicable
收藏,39,ㄕㄡ |ㄘㄤˊ,to collect
樹枝,39,ㄕㄨˋ|ㄓ ,branch
透明,39,ㄊㄡˋ|ㄇㄧㄥˊ,transparent
意願,39,ㄧˋ|ㄩㄢˋ,aspiration
有利,39,ㄧㄡˇ|ㄌㄧˋ,advantageous
優先,39,ㄧㄡ |ㄒㄧㄢ ,to have priority
真誠,39,ㄓㄣ |ㄔㄥˊ,sincere
綜合,39,ㄗㄨㄥˋ|ㄏㄜˊ,comprehensive
包容,39,ㄅㄠ |ㄖㄨㄥˊ,to pardon
筆者,39,ㄅㄧˇ|ㄓㄜˇ,the author
氛圍,39,ㄈㄣ |ㄨㄟˊ,ambience
奉獻,39,ㄈㄥˋ|ㄒㄧㄢˋ,to offer respectfully
骨骼,39,ㄍㄨˇ|ㄍㄜˊ,bones
荷爾蒙,39,ㄏㄜˊ|ㄦˇ|ㄇㄥˊ,hormone
局面,39,ㄐㄩˊ|ㄇㄧㄢˋ,aspect
謀殺,39,ㄇㄡˊ|ㄕㄚ ,to murder
擅長,39,ㄕㄢˋ|ㄔㄤˊ,to be good at
提倡,39,ㄊㄧˊ|ㄔㄤˋ,to promote
無力,39,ㄨˊ|ㄌㄧˋ,powerless
協議,39,ㄒㄧㄝˊ|ㄧˋ,agreement
一如,39,ㄧ |ㄖㄨˊ,to be just like
折磨,39,ㄓㄜˊ|ㄇㄛˊ,to torment
致力,39,ㄓˋ|ㄌㄧˋ,to work for
罷了,38,ㄅㄚˋ|ㄌㄜ˙,a modal particle
伴隨,38,ㄅㄢˋ|ㄙㄨㄟˊ,to accompany
車輛,38,ㄔㄜ |ㄌㄧㄤˋ,vehicle
孤兒,38,ㄍㄨ |ㄦˊ,orphan
歡樂,38,ㄏㄨㄢ |ㄌㄜˋ,gaiety
活躍,38,ㄏㄨㄛˊ|ㄩㄝˋ,active
基督教,38,ㄐㄧ |ㄉㄨ |ㄐㄧㄠˋ,Christianity
飢餓,38,ㄐㄧ |ㄜˋ,hunger
驚喜,38,ㄐㄧㄥ |ㄒㄧˇ,nice surprise
潛力,38,ㄑㄧㄢˊ|ㄌㄧˋ,potential
全然,38,ㄑㄩㄢˊ|ㄖㄢˊ,completely
熱烈,38,ㄖㄜˋ|ㄌㄧㄝˋ,enthusiastic
身旁,38,ㄕㄣ |ㄆㄤˊ,
神聖,38,ㄕㄣˊ|ㄕㄥˋ,divine
受害,38,ㄕㄡˋ|ㄏㄞˋ,to suffer damage
樹林,38,ㄕㄨˋ|ㄌㄧㄣˊ,woods
順序,38,ㄕㄨㄣˋ|ㄒㄩˋ,sequence
先後,38,ㄒㄧㄢ |ㄏㄡˋ,early or late
顯著,38,ㄒㄧㄢˇ|ㄓㄨˋ,outstanding
相比,38,ㄒㄧㄤ |ㄅㄧˇ,to compare
引擎,38,ㄧㄣˇ|ㄑㄧㄥˊ,engine
造型,38,ㄗㄠˋ|ㄒㄧㄥˊ,to model
增長,38,ㄗㄥ |ㄓㄤˇ,to grow
真理,38,ㄓㄣ |ㄌㄧˇ,truth
整整,38,ㄓㄥˇ|ㄓㄥˇ,whole
中斷,38,ㄓㄨㄥ |ㄉㄨㄢˋ,to cut short
安寧,38,ㄢ |ㄋㄧㄥˊ,peaceful
暴雨,38,ㄅㄠˋ|ㄩˇ,torrential rain
邊境,38,ㄅㄧㄢ |ㄐㄧㄥˋ,frontier
地步,38,ㄉㄧˋ|ㄅㄨˋ,stage
福利,38,ㄈㄨˊ|ㄌㄧˋ,material benefit
個體,38,ㄍㄜˋ|ㄊㄧˇ,individual
管教,38,ㄍㄨㄢˇ|ㄐㄧㄠˋ,to discipline
警官,38,ㄐㄧㄥˇ|ㄍㄨㄢ ,constable
精緻,38,ㄐㄧㄥ |ㄓˋ,delicate
君子,38,ㄐㄩㄣ |ㄗˇ,nobleman
論述,38,ㄌㄨㄣˋ|ㄕㄨˋ,treatise
埋葬,38,ㄇㄞˊ|ㄗㄤˋ,to bury
批判,38,ㄆㄧ |ㄆㄢˋ,to criticize
神情,38,ㄕㄣˊ|ㄑㄧㄥˊ,look
手腳,38,ㄕㄡˇ|ㄐㄧㄠˇ,hand and foot
宣稱,38,ㄒㄩㄢ |ㄔㄥ ,to assert
延伸,38,ㄧㄢˊ|ㄕㄣ ,to extend
戰鬥,38,ㄓㄢˋ|ㄉㄡˋ,to fight
地表,38,ㄉㄧˋ|ㄅㄧㄠˇ,the surface
佛法,38,ㄈㄛˊ|ㄈㄚˇ,Dharma
海域,38,ㄏㄞˇ|ㄩˋ,sea area
皇太后,38,ㄏㄨㄤˊ|ㄊㄞˋ|ㄏㄡˋ,empress dowager
太監,38,ㄊㄞˋ|ㄐㄧㄢˋ,court eunuch
遊民,38,ㄧㄡˊ|ㄇㄧㄣˊ,vagrant
草原,37,ㄘㄠˇ|ㄩㄢˊ,grassland
出席,37,ㄔㄨ |ㄒㄧˊ,to attend
法院,37,ㄈㄚˇ|ㄩㄢˋ,court of law
封面,37,ㄈㄥ |ㄇㄧㄢˋ,cover
歌曲,37,ㄍㄜ |ㄑㄩˇ,song
構造,37,ㄍㄡˋ|ㄗㄠˋ,structure
觀看,37,ㄍㄨㄢ |ㄎㄢˋ,to watch
觀賞,37,ㄍㄨㄢ |ㄕㄤˇ,to watch
廣大,37,ㄍㄨㄤˇ|ㄉㄚˋ,vast or extensive
好比,37,ㄏㄠˇ|ㄅㄧˇ,to be just like
合成,37,ㄏㄜˊ|ㄔㄥˊ,to compose
交往,37,ㄐㄧㄠ |ㄨㄤˇ,to associate
緊密,37,ㄐㄧㄣˇ|ㄇㄧˋ,inseparably close
螞蟻,37,ㄇㄚˇ|ㄧˇ,ant
棉花,37,ㄇㄧㄢˊ|ㄏㄨㄚ ,cotton
描寫,37,ㄇㄧㄠˊ|ㄒㄧㄝˇ,to describe
氣質,37,ㄑㄧˋ|ㄓˊ,temperament
清洗,37,ㄑㄧㄥ |ㄒㄧˇ,to wash
上市,37,ㄕㄤˋ|ㄕˋ,to hit the market
時空,37,ㄕˊ|ㄎㄨㄥ ,time and place
數目,37,ㄕㄨˋ|ㄇㄨˋ,amount
說謊,37,ㄕㄨㄛ |ㄏㄨㄤˇ,to lie
坦白,37,ㄊㄢˇ|ㄅㄞˊ,honest
無情,37,ㄨˊ|ㄑㄧㄥˊ,pitiless
現代化,37,ㄒㄧㄢˋ|ㄉㄞˋ|ㄏㄨㄚˋ,modernization
心目中,37,ㄒㄧㄣ |ㄇㄨˋ|ㄓㄨㄥ ,in one's eyes
修改,37,ㄒㄧㄡ |ㄍㄞˇ,to amend
旋轉,37,ㄒㄩㄢˊ|ㄓㄨㄢˇ,to rotate
學業,37,ㄒㄩㄝˊ|ㄧㄝˋ,studies
真心,37,ㄓㄣ |ㄒㄧㄣ ,sincere
主流,37,ㄓㄨˇ|ㄌㄧㄡˊ,main stream
轉移,37,ㄓㄨㄢˇ|ㄧˊ,to shift
資深,37,ㄗ |ㄕㄣ ,veteran
病例,37,ㄅㄧㄥˋ|ㄌㄧˋ,case
不堪,37,ㄅㄨˋ|ㄎㄢ ,cannot bear
從而,37,ㄘㄨㄥˊ|ㄦˊ,thus
飛彈,37,ㄈㄟ |ㄉㄢˋ,missile
服用,37,ㄈㄨˊ|ㄩㄥˋ,to take
軌道,37,ㄍㄨㄟˇ|ㄉㄠˋ,track
回顧,37,ㄏㄨㄟˊ|ㄍㄨˋ,to look back
苦難,37,ㄎㄨˇ|ㄋㄢˋ,suffering
流失,37,ㄌㄧㄡˊ|ㄕ ,to wash away
路徑,37,ㄌㄨˋ|ㄐㄧㄥˋ,path
潛能,37,ㄑㄧㄢˊ|ㄋㄥˊ,potential
體質,37,ㄊㄧˇ|ㄓˊ,constitution
溫馨,37,ㄨㄣ |ㄒㄧㄣ ,comfort
武俠,37,ㄨˇ|ㄒㄧㄚˊ,martial arts chivalry
沿海,37,ㄧㄢˊ|ㄏㄞˇ,coastal
一度,37,ㄧ |ㄉㄨˋ,for a time
正當,37,ㄓㄥˋ|ㄉㄤˋ,honest
轉型,37,ㄓㄨㄢˇ|ㄒㄧㄥˊ,to transition
遺址,37,ㄧˊ|ㄓˇ,ruins
本能,36,ㄅㄣˇ|ㄋㄥˊ,instinct
不顧,36,ㄅㄨˋ|ㄍㄨˋ,in spite of
彩色,36,ㄘㄞˇ|ㄙㄜˋ,color
稱呼,36,ㄔㄥ |ㄏㄨ ,to call
成效,36,ㄔㄥˊ|ㄒㄧㄠˋ,effect
充足,36,ㄔㄨㄥ |ㄗㄨˊ,adequate
出自,36,ㄔㄨ |ㄗˋ,to come from
穿越,36,ㄔㄨㄢ |ㄩㄝˋ,to pass through
創辦,36,ㄔㄨㄤˋ|ㄅㄢˋ,to establish
促使,36,ㄘㄨˋ|ㄕˇ,to induce
當場,36,ㄉㄤ |ㄔㄤˊ,at the scene
得意,36,ㄉㄜˊ|ㄧˋ,proud of oneself
電動,36,ㄉㄧㄢˋ|ㄉㄨㄥˋ,electric-powered
規律,36,ㄍㄨㄟ |ㄌㄩˋ,rule
解答,36,ㄐㄧㄝˇ|ㄉㄚˊ,to solve
擴張,36,ㄎㄨㄛˋ|ㄓㄤ ,expansion
留意,36,ㄌㄧㄡˊ|ㄧˋ,to be mindful
寧靜,36,ㄋㄧㄥˊ|ㄐㄧㄥˋ,tranquil
奇妙,36,ㄑㄧˊ|ㄇㄧㄠˋ,fantastic
親友,36,ㄑㄧㄣ |ㄧㄡˇ,friends and relatives
全體,36,ㄑㄩㄢˊ|ㄊㄧˇ,all
特有,36,ㄊㄜˋ|ㄧㄡˇ,specific
替代,36,ㄊㄧˋ|ㄉㄞˋ,to substitute for
田地,36,ㄊㄧㄢˊ|ㄉㄧˋ,field
通往,36,ㄊㄨㄥ |ㄨㄤˇ,to lead to
推翻,36,ㄊㄨㄟ |ㄈㄢ ,to overthrow
無疑,36,ㄨˊ|ㄧˊ,undoubtedly
陷阱,36,ㄒㄧㄢˋ|ㄐㄧㄥˇ,pitfall
性命,36,ㄒㄧㄥˋ|ㄇㄧㄥˋ,life
興起,36,ㄒㄧㄥ |ㄑㄧˇ,to rise
搖頭,36,ㄧㄠˊ|ㄊㄡˊ,to shake one's head
義務,36,ㄧˋ|ㄨˋ,duty
轉動,36,ㄓㄨㄢˇ|ㄉㄨㄥˋ,to turn sth around
補助,36,ㄅㄨˇ|ㄓㄨˋ,to subsidize
村落,36,ㄘㄨㄣ |ㄌㄨㄛˋ,village
賦予,36,ㄈㄨˋ|ㄩˇ,to assign
管制,36,ㄍㄨㄢˇ|ㄓˋ,to control
海拔,36,ㄏㄞˇ|ㄅㄚˊ,height above sea level
流域,36,ㄌㄧㄡˊ|ㄩˋ,river basin
密度,36,ㄇㄧˋ|ㄉㄨˋ,density
內閣,36,ㄋㄟˋ|ㄍㄜˊ,cabinet
偏偏,36,ㄆㄧㄢ |ㄆㄧㄢ ,unfortunately
氣息,36,ㄑㄧˋ|ㄒㄧˊ,breath
前提,36,ㄑㄧㄢˊ|ㄊㄧˊ,premise
潛在,36,ㄑㄧㄢˊ|ㄗㄞˋ,hidden
伸展,36,ㄕㄣ |ㄓㄢˇ,stretching
實務,36,ㄕˊ|ㄨˋ,practice
違反,36,ㄨㄟˊ|ㄈㄢˇ,to violate
症候群,36,ㄓㄥˋ|ㄏㄡˋ|ㄑㄩㄣˊ,syndrome
撰寫,36,ㄓㄨㄢˋ|ㄒㄧㄝˇ,to write
尊嚴,36,ㄗㄨㄣ |ㄧㄢˊ,dignity
皇室,36,ㄏㄨㄤˊ|ㄕˋ,royal family
京城,36,ㄐㄧㄥ |ㄔㄥˊ,capital of a country
昂貴,35,ㄤˊ|ㄍㄨㄟˋ,expensive
版本,35,ㄅㄢˇ|ㄅㄣˇ,version
變動,35,ㄅㄧㄢˋ|ㄉㄨㄥˋ,to change
程式,35,ㄔㄥˊ|ㄕˋ,form
動人,35,ㄉㄨㄥˋ|ㄖㄣˊ,touching
發行,35,ㄈㄚ |ㄒㄧㄥˊ,to publish
凡事,35,ㄈㄢˊ|ㄕˋ,everything
諷刺,35,ㄈㄥˋ|ㄘˋ,to satirize
合法,35,ㄏㄜˊ|ㄈㄚˇ,lawful
忽視,35,ㄏㄨ |ㄕˋ,to neglect
精確,35,ㄐㄧㄥ |ㄑㄩㄝˋ,accurate
舉動,35,ㄐㄩˇ|ㄉㄨㄥˋ,act
老實,35,ㄌㄠˇ|ㄕˊ,honest
老天,35,ㄌㄠˇ|ㄊㄧㄢ ,God
老天爺,35,ㄌㄠˇ|ㄊㄧㄢ |ㄧㄝˊ,God
類別,35,ㄌㄟˋ|ㄅㄧㄝˊ,classification
連忙,35,ㄌㄧㄢˊ|ㄇㄤˊ,promptly
馬桶,35,ㄇㄚˇ|ㄊㄨㄥˇ,chamber pot
面貌,35,ㄇㄧㄢˋ|ㄇㄠˋ,face
其餘,35,ㄑㄧˊ|ㄩˊ,the rest
殺害,35,ㄕㄚ |ㄏㄞˋ,to murder
收拾,35,ㄕㄡ |ㄕˊ,to put in order
透露,35,ㄊㄡˋ|ㄌㄨˋ,to leak out
突出,35,ㄊㄨˊ|ㄔㄨ ,prominent
無意,35,ㄨˊ|ㄧˋ,inadvertent
無助,35,ㄨˊ|ㄓㄨˋ,helpless
習俗,35,ㄒㄧˊ|ㄙㄨˊ,custom
一模一樣,35,ㄧ |ㄇㄛˊ|ㄧ |ㄧㄤˋ,exactly the same
有力,35,ㄧㄡˇ|ㄌㄧˋ,powerful
有意,35,ㄧㄡˇ|ㄧˋ,to intend
珍珠,35,ㄓㄣ |ㄓㄨ ,pearl
知覺,35,ㄓ |ㄐㄩㄝˊ,perception
中醫,35,ㄓㄨㄥ |ㄧ ,traditional Chinese
追尋,35,ㄓㄨㄟ |ㄒㄩㄣˊ,to pursue
大力,35,ㄉㄚˋ|ㄌㄧˋ,energetically
隔離,35,ㄍㄜˊ|ㄌㄧˊ,to separate
耕耘,35,ㄍㄥ |ㄩㄣˊ,plowing and weeding
公益,35,ㄍㄨㄥ |ㄧˋ,public good
激勵,35,ㄐㄧ |ㄌㄧˋ,to encourage
將領,35,ㄐㄧㄤˋ|ㄌㄧㄥˇ,high-ranking military
淨化,35,ㄐㄧㄥˋ|ㄏㄨㄚˋ,to purify
跨越,35,ㄎㄨㄚˋ|ㄩㄝˋ,to step across
民生,35,ㄇㄧㄣˊ|ㄕㄥ ,people's livelihood
內涵,35,ㄋㄟˋ|ㄏㄢˊ,meaningful content
史料,35,ㄕˇ|ㄌㄧㄠˋ,historical material or
途徑,35,ㄊㄨˊ|ㄐㄧㄥˋ,way
無辜,35,ㄨˊ|ㄍㄨ ,innocent
新興,35,ㄒㄧㄣ |ㄒㄧㄥ ,rising
岩石,35,ㄧㄢˊ|ㄕˊ,rock
仰賴,35,ㄧㄤˇ|ㄌㄞˋ,to rely on
疫苗,35,ㄧˋ|ㄇㄧㄠˊ,vaccine
一心,35,ㄧ |ㄒㄧㄣ ,wholeheartedly
因果,35,ㄧㄣ |ㄍㄨㄛˇ,karma
優雅,35,ㄧㄡ |ㄧㄚˇ,grace
指責,35,ㄓˇ|ㄗㄜˊ,to criticize
收割,35,ㄕㄡ |ㄍㄜ ,to harvest
案件,34,ㄢˋ|ㄐㄧㄢˋ,case
避開,34,ㄅㄧˋ|ㄎㄞ ,to avoid
辨識,34,ㄅㄧㄢˋ|ㄕˋ,identification
殘酷,34,ㄘㄢˊ|ㄎㄨˋ,cruel
充實,34,ㄔㄨㄥ |ㄕˊ,rich
大致,34,ㄉㄚˋ|ㄓˋ,more or less
等候,34,ㄉㄥˇ|ㄏㄡˋ,to wait
低聲,34,ㄉㄧ |ㄕㄥ ,in a low voice
富有,34,ㄈㄨˋ|ㄧㄡˇ,rich
開關,34,ㄎㄞ |ㄍㄨㄢ ,power switch
抗拒,34,ㄎㄤˋ|ㄐㄩˋ,to resist
輪流,34,ㄌㄨㄣˊ|ㄌㄧㄡˊ,to alternate
描繪,34,ㄇㄧㄠˊ|ㄏㄨㄟˋ,to describe
名單,34,ㄇㄧㄥˊ|ㄉㄢ ,list of names
排斥,34,ㄆㄞˊ|ㄔˋ,to reject
歧視,34,ㄑㄧˊ|ㄕˋ,discrimination
缺陷,34,ㄑㄩㄝ |ㄒㄧㄢˋ,defect
忍耐,34,ㄖㄣˇ|ㄋㄞˋ,to endure
壽命,34,ㄕㄡˋ|ㄇㄧㄥˋ,life span
天才,34,ㄊㄧㄢ |ㄘㄞˊ,talent
推銷,34,ㄊㄨㄟ |ㄒㄧㄠ ,to market
外出,34,ㄨㄞˋ|ㄔㄨ ,to go out
武功,34,ㄨˇ|ㄍㄨㄥ ,martial art
心得,34,ㄒㄧㄣ |ㄉㄜˊ,what one has learned
訊號,34,ㄒㄩㄣˋ|ㄏㄠˋ,signal
引用,34,ㄧㄣˇ|ㄩㄥˋ,to quote
樂器,34,ㄩㄝˋ|ㄑㄧˋ,musical instrument
職務,34,ㄓˊ|ㄨˋ,post
主婦,34,ㄓㄨˇ|ㄈㄨˋ,housewife
專長,34,ㄓㄨㄢ |ㄔㄤˊ,specialty
準確,34,ㄓㄨㄣˇ|ㄑㄩㄝˋ,accurate
字母,34,ㄗˋ|ㄇㄨˇ,letter
地獄,34,ㄉㄧˋ|ㄩˋ,hell
放大,34,ㄈㄤˋ|ㄉㄚˋ,to enlarge
高原,34,ㄍㄠ |ㄩㄢˊ,plateau
股東,34,ㄍㄨˇ|ㄉㄨㄥ ,shareholder
海軍,34,ㄏㄞˇ|ㄐㄩㄣ ,navy
狠狠,34,ㄏㄣˇ|ㄏㄣˇ,resolutely
解讀,34,ㄐㄧㄝˇ|ㄉㄨˊ,to decipher
經理人,34,ㄐㄧㄥ |ㄌㄧˇ|ㄖㄣˊ,
扭曲,34,ㄋㄧㄡˇ|ㄑㄩ ,to twist
清淨,34,ㄑㄧㄥ |ㄐㄧㄥˋ,peaceful
泉水,34,ㄑㄩㄢˊ|ㄕㄨㄟˇ,spring water
上天,34,ㄕㄤˋ|ㄊㄧㄢ ,Heaven
聖經,34,ㄕㄥˋ|ㄐㄧㄥ ,the Confucian classics
聲明,34,ㄕㄥ |ㄇㄧㄥˊ,to state
失眠,34,ㄕ |ㄇㄧㄢˊ,to suffer from insomnia
調節,34,ㄊㄧㄠˊ|ㄐㄧㄝˊ,to adjust
貼心,34,ㄊㄧㄝ |ㄒㄧㄣ ,intimate
往生,34,ㄨㄤˇ|ㄕㄥ ,to be reborn
心願,34,ㄒㄧㄣ |ㄩㄢˋ,cherished desire
毅力,34,ㄧˋ|ㄌㄧˋ,perseverance
誘惑,34,ㄧㄡˋ|ㄏㄨㄛˋ,to entice
原有,34,ㄩㄢˊ|ㄧㄡˇ,original
長官,34,ㄓㄤˇ|ㄍㄨㄢ ,senior official
單車,34,ㄉㄢ |ㄔㄜ ,bike
家門,34,ㄐㄧㄚ |ㄇㄣˊ,house door
南瓜,34,ㄋㄢˊ|ㄍㄨㄚ ,pumpkin
施肥,34,ㄕ |ㄈㄟˊ,to spread manure
標籤,33,ㄅㄧㄠ |ㄑㄧㄢ ,label
不知不覺,33,ㄅㄨˋ|ㄓ |ㄅㄨˋ|ㄐㄩㄝˊ,unconsciously
稱讚,33,ㄔㄥ |ㄗㄢˋ,to praise
傳奇,33,ㄔㄨㄢˊ|ㄑㄧˊ,legendary
傳染,33,ㄔㄨㄢˊ|ㄖㄢˇ,to infect
打斷,33,ㄉㄚˇ|ㄉㄨㄢˋ,to interrupt
古跡,33,ㄍㄨˇ|ㄐㄧ ,historical sites
股市,33,ㄍㄨˇ|ㄕˋ,stock market
火災,33,ㄏㄨㄛˇ|ㄗㄞ ,serious fire
健全,33,ㄐㄧㄢˋ|ㄑㄩㄢˊ,robust
結局,33,ㄐㄧㄝˊ|ㄐㄩˊ,conclusion
近代,33,ㄐㄧㄣˋ|ㄉㄞˋ,modern times
俱樂部,33,ㄐㄩˋ|ㄌㄜˋ|ㄅㄨˋ,club
禮儀,33,ㄌㄧˇ|ㄧˊ,etiquette
輪椅,33,ㄌㄨㄣˊ|ㄧˇ,wheelchair
排列,33,ㄆㄞˊ|ㄌㄧㄝˋ,to arrange in order
片刻,33,ㄆㄧㄢˋ|ㄎㄜˋ,short period of time
人潮,33,ㄖㄣˊ|ㄔㄠˊ,a tide of people
上台,33,ㄕㄤˋ|ㄊㄞˊ,to rise to power
社群,33,ㄕㄜˋ|ㄑㄩㄣˊ,community
私底下,33,ㄙ |ㄉㄧˇ|ㄒㄧㄚˋ,privately
隨意,33,ㄙㄨㄟˊ|ㄧˋ,as one wishes
田野,33,ㄊㄧㄢˊ|ㄧㄝˇ,field
天真,33,ㄊㄧㄢ |ㄓㄣ ,naive
退出,33,ㄊㄨㄟˋ|ㄔㄨ ,to withdraw
文人,33,ㄨㄣˊ|ㄖㄣˊ,scholar
養分,33,ㄧㄤˇ|ㄈㄣˋ,nutrient
運送,33,ㄩㄣˋ|ㄙㄨㄥˋ,to transport
增進,33,ㄗㄥ |ㄐㄧㄣˋ,to promote
爭論,33,ㄓㄥ |ㄌㄨㄣˋ,to argue
殖民,33,ㄓˊ|ㄇㄧㄣˊ,colony
職位,33,ㄓˊ|ㄨㄟˋ,position
逐步,33,ㄓㄨˊ|ㄅㄨˋ,progressively
邊界,33,ㄅㄧㄢ |ㄐㄧㄝˋ,boundary
摧毀,33,ㄘㄨㄟ |ㄏㄨㄟˇ,to destroy
動盪,33,ㄉㄨㄥˋ|ㄉㄤˋ,
過濾,33,ㄍㄨㄛˋ|ㄌㄩˋ,to filter
核子,33,ㄏㄜˊ|ㄗˇ,nuclear
化解,33,ㄏㄨㄚˋ|ㄐㄧㄝˇ,to dissolve
抗戰,33,ㄎㄤˋ|ㄓㄢˋ,war of resistance
爐子,33,ㄌㄨˊ|ㄗ˙,stove
彌補,33,ㄇㄧˊ|ㄅㄨˇ,to complement
摸索,33,ㄇㄛ |ㄙㄨㄛˇ,to feel about
起伏,33,ㄑㄧˇ|ㄈㄨˊ,to move up and down
祈求,33,ㄑㄧˊ|ㄑㄧㄡˊ,to pray for
儒家,33,ㄖㄨˊ|ㄐㄧㄚ ,Confucian school
勢必,33,ㄕˋ|ㄅㄧˋ,to be bound to
收容,33,ㄕㄡ |ㄖㄨㄥˊ,to house
探險,33,ㄊㄢˋ|ㄒㄧㄢˇ,to explore
添加,33,ㄊㄧㄢ |ㄐㄧㄚ ,to add
行事,33,ㄒㄧㄥˊ|ㄕˋ,to execute
淹沒,33,ㄧㄢ |ㄇㄛˋ,to submerge
氧氣,33,ㄧㄤˇ|ㄑㄧˋ,oxygen
一手,33,ㄧ |ㄕㄡˇ,a skill
造訪,33,ㄗㄠˋ|ㄈㄤˇ,to visit
照護,33,ㄓㄠˋ|ㄏㄨˋ,care
執政,33,ㄓˊ|ㄓㄥˋ,to hold power
注定,33,ㄓㄨˋ|ㄉㄧㄥˋ,to foreordain
做人,33,ㄗㄨㄛˋ|ㄖㄣˊ,to conduct oneself
穿梭,33,ㄔㄨㄢ |ㄙㄨㄛ ,to shuttle
感官,33,ㄍㄢˇ|ㄍㄨㄢ ,sense
觀測,33,ㄍㄨㄢ |ㄘㄜˋ,to observe
上校,33,ㄕㄤˋ|ㄒㄧㄠˋ,colonel
制裁,33,ㄓˋ|ㄘㄞˊ,to punish
腫瘤,33,ㄓㄨㄥˇ|ㄌㄧㄡˊ,tumor
不明,32,ㄅㄨˋ|ㄇㄧㄥˊ,not clear
超人,32,ㄔㄠ |ㄖㄣˊ,superhuman
抽屜,32,ㄔㄡ |ㄊㄧˋ,drawer
錯過,32,ㄘㄨㄛˋ|ㄍㄨㄛˋ,to miss
打敗,32,ㄉㄚˇ|ㄅㄞˋ,to defeat
多餘,32,ㄉㄨㄛ |ㄩˊ,superfluous
法官,32,ㄈㄚˇ|ㄍㄨㄢ ,judge
訪談,32,ㄈㄤˇ|ㄊㄢˊ,to visit and discuss
否定,32,ㄈㄡˇ|ㄉㄧㄥˋ,to negate
婦人,32,ㄈㄨˋ|ㄖㄣˊ,married woman
復原,32,ㄈㄨˋ|ㄩㄢˊ,recovery
複製,32,ㄈㄨˋ|ㄓˋ,to duplicate
幹部,32,ㄍㄢˋ|ㄅㄨˋ,cadre
高層,32,ㄍㄠ |ㄘㄥˊ,high-rise
格外,32,ㄍㄜˊ|ㄨㄞˋ,especially
構想,32,ㄍㄡˋ|ㄒㄧㄤˇ,to conceive
孤單,32,ㄍㄨ |ㄉㄢ ,lone
光芒,32,ㄍㄨㄤ |ㄇㄤˊ,rays of light
監督,32,ㄐㄧㄢ |ㄉㄨ ,to control
堅決,32,ㄐㄧㄢ |ㄐㄩㄝˊ,firm
獎勵,32,ㄐㄧㄤˇ|ㄌㄧˋ,to reward
口號,32,ㄎㄡˇ|ㄏㄠˋ,slogan
明亮,32,ㄇㄧㄥˊ|ㄌㄧㄤˋ,bright
腦筋,32,ㄋㄠˇ|ㄐㄧㄣ ,brains
農家,32,ㄋㄨㄥˊ|ㄐㄧㄚ ,peasant family
氣味,32,ㄑㄧˋ|ㄨㄟˋ,odor
親眼,32,ㄑㄧㄣ |ㄧㄢˇ,with one's own eyes
山谷,32,ㄕㄢ |ㄍㄨˇ,valley
山坡,32,ㄕㄢ |ㄆㄛ ,hillside
手勢,32,ㄕㄡˇ|ㄕˋ,gesture
樹葉,32,ㄕㄨˋ|ㄧㄝˋ,tree leaves
縮小,32,ㄙㄨㄛ |ㄒㄧㄠˇ,to reduce
聽眾,32,ㄊㄧㄥ |ㄓㄨㄥˋ,audience
網絡,32,ㄨㄤˇ|ㄌㄨㄛˋ,network
誤解,32,ㄨˋ|ㄐㄧㄝˇ,to misunderstand
無知,32,ㄨˊ|ㄓ ,ignorant
信賴,32,ㄒㄧㄣˋ|ㄌㄞˋ,to trust
信徒,32,ㄒㄧㄣˋ|ㄊㄨˊ,believer
行走,32,ㄒㄧㄥˊ|ㄗㄡˇ,to walk
演說,32,ㄧㄢˇ|ㄕㄨㄛ ,speech
之餘,32,ㄓ |ㄩˊ,
終身,32,ㄓㄨㄥ |ㄕㄣ ,lifelong
自主,32,ㄗˋ|ㄓㄨˇ,independent
自尊,32,ㄗˋ|ㄗㄨㄣ ,self-respect
標示,32,ㄅㄧㄠ |ㄕˋ,to indicate
波浪,32,ㄅㄛ |ㄌㄤˋ,wave
垂直,32,ㄔㄨㄟˊ|ㄓˊ,perpendicular
發作,32,ㄈㄚ |ㄗㄨㄛˋ,to flare up
浮現,32,ㄈㄨˊ|ㄒㄧㄢˋ,to come into view
激進,32,ㄐㄧ |ㄐㄧㄣˋ,radical
捐贈,32,ㄐㄩㄢ |ㄗㄥˋ,to contribute
凝聚,32,ㄋㄧㄥˊ|ㄐㄩˋ,to condense
排名,32,ㄆㄞˊ|ㄇㄧㄥˊ,to rank
痊癒,32,ㄑㄩㄢˊ|ㄩˋ,to recover completely
山林,32,ㄕㄢ |ㄌㄧㄣˊ,wooded mountain
上任,32,ㄕㄤˋ|ㄖㄣˋ,to take office
涉及,32,ㄕㄜˋ|ㄐㄧˊ,to involve
世間,32,ㄕˋ|ㄐㄧㄢ ,world
市面,32,ㄕˋ|ㄇㄧㄢˋ,the marketplace
下游,32,ㄒㄧㄚˋ|ㄧㄡˊ,lower reaches
憲法,32,ㄒㄧㄢˋ|ㄈㄚˇ,constitution
享有,32,ㄒㄧㄤˇ|ㄧㄡˇ,to enjoy
效益,32,ㄒㄧㄠˋ|ㄧˋ,benefit
心頭,32,ㄒㄧㄣ |ㄊㄡˊ,heart
懸崖,32,ㄒㄩㄢˊ|ㄧㄞˊ,precipice
驗證,32,ㄧㄢˋ|ㄓㄥˋ,to inspect and verify
議員,32,ㄧˋ|ㄩㄢˊ,member
因子,32,ㄧㄣ |ㄗˇ,factor
預估,32,ㄩˋ|ㄍㄨ ,to estimate
顫抖,32,ㄓㄢˋ|ㄉㄡˇ,to shudder
政黨,32,ㄓㄥˋ|ㄉㄤˇ,political party
征服,32,ㄓㄥ |ㄈㄨˊ,to conquer
正義,32,ㄓㄥˋ|ㄧˋ,justice
專案,32,ㄓㄨㄢ |ㄢˋ,project
子弟,32,ㄗˇ|ㄉㄧˋ,child
宮廷,32,ㄍㄨㄥ |ㄊㄧㄥˊ,court
黃豆,32,ㄏㄨㄤˊ|ㄉㄡˋ,soybean
激素,32,ㄐㄧ |ㄙㄨˋ,hormone
宰相,32,ㄗㄞˇ|ㄒㄧㄤˋ,prime minister
表明,31,ㄅㄧㄠˇ|ㄇㄧㄥˊ,to make clear
不便,31,ㄅㄨˋ|ㄅㄧㄢˋ,inconvenient
布置,31,ㄅㄨˋ|ㄓˋ,to put in order
初步,31,ㄔㄨ |ㄅㄨˋ,initial
待遇,31,ㄉㄞˋ|ㄩˋ,treatment
禱告,31,ㄉㄠˇ|ㄍㄠˋ,to pray
犯錯,31,ㄈㄢˋ|ㄘㄨㄛˋ,to err
繁榮,31,ㄈㄢˊ|ㄖㄨㄥˊ,prosperous
符號,31,ㄈㄨˊ|ㄏㄠˋ,symbol
懷念,31,ㄏㄨㄞˊ|ㄋㄧㄢˋ,to think of
間接,31,ㄐㄧㄢˋ|ㄐㄧㄝ ,indirect
可見,31,ㄎㄜˇ|ㄐㄧㄢˋ,it can clearly be seen
理所當然,31,ㄌㄧˇ|ㄙㄨㄛˇ|ㄉㄤ |ㄖㄢˊ,inevitable and right
起初,31,ㄑㄧˇ|ㄔㄨ ,originally
奇特,31,ㄑㄧˊ|ㄊㄜˋ,peculiar
輕微,31,ㄑㄧㄥ |ㄨㄟˊ,slight
人事,31,ㄖㄣˊ|ㄕˋ,personnel
日夜,31,ㄖˋ|ㄧㄝˋ,day and night
事故,31,ㄕˋ|ㄍㄨˋ,accident
實習,31,ㄕˊ|ㄒㄧˊ,to practice
失蹤,31,ㄕ |ㄗㄨㄥ ,to be missing
書本,31,ㄕㄨ |ㄅㄣˇ,book
數位,31,ㄕㄨˋ|ㄨㄟˋ,digit
水平,31,ㄕㄨㄟˇ|ㄆㄧㄥˊ,level
外地,31,ㄨㄞˋ|ㄉㄧˋ,parts of the country
無窮,31,ㄨˊ|ㄑㄩㄥˊ,endless
先天,31,ㄒㄧㄢ |ㄊㄧㄢ ,embryonic period
延長,31,ㄧㄢˊ|ㄔㄤˊ,to prolong
演奏,31,ㄧㄢˇ|ㄗㄡˋ,to perform on a
遺忘,31,ㄧˊ|ㄨㄤˋ,to forget
緣故,31,ㄩㄢˊ|ㄍㄨˋ,reason
診所,31,ㄓㄣˇ|ㄙㄨㄛˇ,clinic
抱持,31,ㄅㄠˋ|ㄔˊ,to hold
變形,31,ㄅㄧㄢˋ|ㄒㄧㄥˊ,to become deformed
策畫,31,ㄘㄜˋ|ㄏㄨㄚˋ,
察覺,31,ㄔㄚˊ|ㄐㄩㄝˊ,to sense
長年,31,ㄔㄤˊ|ㄋㄧㄢˊ,all the year round
出面,31,ㄔㄨ |ㄇㄧㄢˋ,to appear personally
叢書,31,ㄘㄨㄥˊ|ㄕㄨ ,a series of books
弟兄,31,ㄉㄧˋ|ㄒㄩㄥ ,brothers
地主,31,ㄉㄧˋ|ㄓㄨˇ,landlord
對應,31,ㄉㄨㄟˋ|ㄧㄥˋ,to correspond
發布,31,ㄈㄚ |ㄅㄨˋ,to release
分泌,31,ㄈㄣ |ㄇㄧˋ,to secrete
過往,31,ㄍㄨㄛˋ|ㄨㄤˇ,to come and go
渾身,31,ㄏㄨㄣˊ|ㄕㄣ ,all over
極其,31,ㄐㄧˊ|ㄑㄧˊ,extremely
解放,31,ㄐㄧㄝˇ|ㄈㄤˋ,to liberate
酒精,31,ㄐㄧㄡˇ|ㄐㄧㄥ ,alcohol
局部,31,ㄐㄩˊ|ㄅㄨˋ,part
奴隸,31,ㄋㄨˊ|ㄌㄧˋ,slave
普及,31,ㄆㄨˇ|ㄐㄧˊ,to spread extensively
探究,31,ㄊㄢˋ|ㄐㄧㄡˋ,to investigate
通路,31,ㄊㄨㄥ |ㄌㄨˋ,thoroughfare
相傳,31,ㄒㄧㄤ |ㄔㄨㄢˊ,to pass on
協商,31,ㄒㄧㄝˊ|ㄕㄤ ,to consult with
疑惑,31,ㄧˊ|ㄏㄨㄛˋ,to doubt
意圖,31,ㄧˋ|ㄊㄨˊ,intent
戰役,31,ㄓㄢˋ|ㄧˋ,military campaign
裝備,31,ㄓㄨㄤ |ㄅㄟˋ,equipment
作風,31,ㄗㄨㄛˋ|ㄈㄥ ,style
打拚,31,ㄉㄚˇ|ㄆㄢˋ,to work hard
皇家,31,ㄏㄨㄤˊ|ㄐㄧㄚ ,royal
猜想,30,ㄘㄞ |ㄒㄧㄤˇ,to guess
船隻,30,ㄔㄨㄢˊ|ㄓ ,ship
大半,30,ㄉㄚˋ|ㄅㄢˋ,more than half
搭乘,30,ㄉㄚ |ㄔㄥˊ,to ride as a passenger
大夫,30,ㄉㄚˋ|ㄈㄨ ,senior official
大王,30,ㄉㄚˋ|ㄨㄤˊ,king
放手,30,ㄈㄤˋ|ㄕㄡˇ,to let go one's hold
分散,30,ㄈㄣ |ㄙㄢˋ,to scatter
告別,30,ㄍㄠˋ|ㄅㄧㄝˊ,to leave
告知,30,ㄍㄠˋ|ㄓ ,to inform
公公,30,ㄍㄨㄥ |ㄍㄨㄥ˙,husband's father
冠軍,30,ㄍㄨㄢˋ|ㄐㄩㄣ ,champion
進度,30,ㄐㄧㄣˋ|ㄉㄨˋ,rate of progress
哭泣,30,ㄎㄨ |ㄑㄧˋ,to weep
淚水,30,ㄌㄟˋ|ㄕㄨㄟˇ,teardrop
良心,30,ㄌㄧㄤˊ|ㄒㄧㄣ ,conscience
靈活,30,ㄌㄧㄥˊ|ㄏㄨㄛˊ,flexible
漫畫,30,ㄇㄢˋ|ㄏㄨㄚˋ,caricature
派遣,30,ㄆㄞˋ|ㄑㄧㄢˇ,to send
配偶,30,ㄆㄟˋ|ㄡˇ,spouse
起點,30,ㄑㄧˇ|ㄉㄧㄢˇ,starting point
欺負,30,ㄑㄧ |ㄈㄨˋ,to bully
日益,30,ㄖˋ|ㄧˋ,day by day
融化,30,ㄖㄨㄥˊ|ㄏㄨㄚˋ,to melt
深遠,30,ㄕㄣ |ㄩㄢˇ,far-reaching
市民,30,ㄕˋ|ㄇㄧㄣˊ,city resident
隨身,30,ㄙㄨㄟˊ|ㄕㄣ ,to  on one's person
通訊,30,ㄊㄨㄥ |ㄒㄩㄣˋ,communications
誤會,30,ㄨˋ|ㄏㄨㄟˋ,to misunderstand
相遇,30,ㄒㄧㄤ |ㄩˋ,to meet
學科,30,ㄒㄩㄝˊ|ㄎㄜ ,subject
言論,30,ㄧㄢˊ|ㄌㄨㄣˋ,expression of opinion
眼看,30,ㄧㄢˇ|ㄎㄢˋ,soon
憂慮,30,ㄧㄡ |ㄌㄩˋ,to worry
早年,30,ㄗㄠˇ|ㄋㄧㄢˊ,many years ago
招呼,30,ㄓㄠ |ㄏㄨ ,to call out to
中風,30,ㄓㄨㄥˋ|ㄈㄥ ,to suffer a paralyzing
採集,30,ㄘㄞˇ|ㄐㄧˊ,to gather
撤離,30,ㄔㄜˋ|ㄌㄧˊ,to withdraw from
等級,30,ㄉㄥˇ|ㄐㄧˊ,grade
獨裁,30,ㄉㄨˊ|ㄘㄞˊ,dictatorship
堆積,30,ㄉㄨㄟ |ㄐㄧ ,to pile up
發射,30,ㄈㄚ |ㄕㄜˋ,to shoot
國土,30,ㄍㄨㄛˊ|ㄊㄨˇ,country's territory
衡量,30,ㄏㄥˊ|ㄌㄧㄤˊ,to weigh
後人,30,ㄏㄡˋ|ㄖㄣˊ,later generation
極度,30,ㄐㄧˊ|ㄉㄨˋ,extremely
精準,30,ㄐㄧㄥ |ㄓㄨㄣˇ,accurate
頸子,30,ㄐㄧㄥˇ|ㄗ˙,neck
劇場,30,ㄐㄩˋ|ㄔㄤˊ,theater
木材,30,ㄇㄨˋ|ㄘㄞˊ,wood
培育,30,ㄆㄟˊ|ㄩˋ,to train
器材,30,ㄑㄧˋ|ㄘㄞˊ,equipment
期盼,30,ㄑㄧˊ|ㄆㄢˋ,to expect
去除,30,ㄑㄩˋ|ㄔㄨˊ,to remove
失落,30,ㄕ |ㄌㄨㄛˋ,to lose
輸入,30,ㄕㄨ |ㄖㄨˋ,to import
松樹,30,ㄙㄨㄥ |ㄕㄨˋ,pine
條約,30,ㄊㄧㄠˊ|ㄩㄝ ,treaty
聞名,30,ㄨㄣˊ|ㄇㄧㄥˊ,well-known
無不,30,ㄨˊ|ㄅㄨˋ,none lacking
協定,30,ㄒㄧㄝˊ|ㄉㄧㄥˋ,agreement
邪惡,30,ㄒㄧㄝˊ|ㄜˋ,sinister
心疼,30,ㄒㄧㄣ |ㄊㄥˊ,to love dearly
醫護,30,ㄧ |ㄏㄨˋ,doctors and nurses
愚蠢,30,ㄩˊ|ㄔㄨㄣˇ,silly
予以,30,ㄩˇ|ㄧˇ,to give
閣下,30,ㄍㄜˊ|ㄒㄧㄚˋ,your majesty
海岸線,30,ㄏㄞˇ|ㄢˋ|ㄒㄧㄢˋ,coastline
螃蟹,30,ㄆㄤˊ|ㄒㄧㄝˋ,crab
衙門,30,ㄧㄚˊ|ㄇㄣˊ,yamen
潮流,29,ㄔㄠˊ|ㄌㄧㄡˊ,tide
吃驚,29,ㄔ |ㄐㄧㄥ ,to be startled
發脾氣,29,ㄈㄚ |ㄆㄧˊ|ㄑㄧˋ,to lose one's temper
法庭,29,ㄈㄚˇ|ㄊㄧㄥˊ,court of law
海峽,29,ㄏㄞˇ|ㄒㄧㄚˊ,strait
獲利,29,ㄏㄨㄛˋ|ㄌㄧˋ,profit
驚奇,29,ㄐㄧㄥ |ㄑㄧˊ,to be amazed
開創,29,ㄎㄞ |ㄔㄨㄤˋ,to initiate
口氣,29,ㄎㄡˇ|ㄑㄧˋ,tone of voice
蠟燭,29,ㄌㄚˋ|ㄓㄨˊ,candle
樂意,29,ㄌㄜˋ|ㄧˋ,to be ready to do sth
面子,29,ㄇㄧㄢˋ|ㄗ˙,outer surface
情景,29,ㄑㄧㄥˊ|ㄐㄧㄥˇ,scene
求學,29,ㄑㄧㄡˊ|ㄒㄩㄝˊ,to seek knowledge
人選,29,ㄖㄣˊ|ㄒㄩㄢˇ,choice of person
上司,29,ㄕㄤˋ|ㄙ ,boss
實話,29,ㄕˊ|ㄏㄨㄚˋ,truth
視線,29,ㄕˋ|ㄒㄧㄢˋ,line of sight
碩士,29,ㄕㄨㄛˋ|ㄕˋ,master's degree
體貼,29,ㄊㄧˇ|ㄊㄧㄝ ,considerate
同伴,29,ㄊㄨㄥˊ|ㄅㄢˋ,companion
推測,29,ㄊㄨㄟ |ㄘㄜˋ,speculation
玩耍,29,ㄨㄢˊ|ㄕㄨㄚˇ,to play
小子,29,ㄒㄧㄠˇ|ㄗˇ,youngster
遊行,29,ㄧㄡˊ|ㄒㄧㄥˊ,to march
愉悅,29,ㄩˊ|ㄩㄝˋ,joyful
佔有,29,ㄓㄢˋ|ㄧㄡˇ,to have
裝飾,29,ㄓㄨㄤ |ㄕˋ,to decorate
自稱,29,ㄗˋ|ㄔㄥ ,to call oneself
安撫,29,ㄢ |ㄈㄨˇ,to placate
保健,29,ㄅㄠˇ|ㄐㄧㄢˋ,health protection
燦爛,29,ㄘㄢˋ|ㄌㄢˋ,to glitter
大為,29,ㄉㄚˋ|ㄨㄟˊ,very
發光,29,ㄈㄚ |ㄍㄨㄤ ,to emit light
反倒,29,ㄈㄢˇ|ㄉㄠˋ,but on the contrary
公投,29,ㄍㄨㄥ |ㄊㄡˊ,referendum
號召,29,ㄏㄠˋ|ㄓㄠˋ,to call
畫作,29,ㄏㄨㄚˋ|ㄗㄨㄛˋ,painting
即可,29,ㄐㄧˊ|ㄎㄜˇ,equivalent to 就可以
跡象,29,ㄐㄧ |ㄒㄧㄤˋ,sign
減緩,29,ㄐㄧㄢˇ|ㄏㄨㄢˇ,to slow down
截然不同,29,ㄐㄧㄝˊ|ㄖㄢˊ|ㄅㄨˋ|ㄊㄨㄥˊ,entirely different
金額,29,ㄐㄧㄣ |ㄜˊ,sum of money
列車,29,ㄌㄧㄝˋ|ㄔㄜ ,train
目睹,29,ㄇㄨˋ|ㄉㄨˇ,to witness
年度,29,ㄋㄧㄢˊ|ㄉㄨˋ,year
清除,29,ㄑㄧㄥ |ㄔㄨˊ,to clear away
傷痛,29,ㄕㄤ |ㄊㄨㄥˋ,pain
傷亡,29,ㄕㄤ |ㄨㄤˊ,casualties
塑造,29,ㄙㄨˋ|ㄗㄠˋ,to model
完畢,29,ㄨㄢˊ|ㄅㄧˋ,to finish
維修,29,ㄨㄟˊ|ㄒㄧㄡ ,maintenance
無常,29,ㄨˊ|ㄔㄤˊ,variable
小心翼翼,29,ㄒㄧㄠˇ|ㄒㄧㄣ |ㄧˋ|ㄧˋ,cautious and solemn
嚴謹,29,ㄧㄢˊ|ㄐㄧㄣˇ,rigorous
營運,29,ㄧㄥˊ|ㄩㄣˋ,running
勇於,29,ㄩㄥˇ|ㄩˊ,to dare to
猶如,29,ㄧㄡˊ|ㄖㄨˊ,similar to
佔據,29,ㄓㄢˋ|ㄐㄩˋ,to occupy
政變,29,ㄓㄥˋ|ㄅㄧㄢˋ,coup d'état
注入,29,ㄓㄨˋ|ㄖㄨˋ,to pour into
專題,29,ㄓㄨㄢ |ㄊㄧˊ,specific topic
自覺,29,ㄗˋ|ㄐㄩㄝˊ,conscious
伯爵,29,ㄅㄛˊ|ㄐㄩㄝˊ,earl
退伍,29,ㄊㄨㄟˋ|ㄨˇ,to be discharged from
油脂,29,ㄧㄡˊ|ㄓ ,grease
原生,29,ㄩㄢˊ|ㄕㄥ ,original
報復,28,ㄅㄠˋ|ㄈㄨˋ,to make reprisals
本事,28,ㄅㄣˇ|ㄕˋ,source material
本性,28,ㄅㄣˇ|ㄒㄧㄥˋ,natural instincts
慘重,28,ㄘㄢˇ|ㄓㄨㄥˋ,disastrous
倉庫,28,ㄘㄤ |ㄎㄨˋ,depot
長壽,28,ㄔㄤˊ|ㄕㄡˋ,longevity
抽象,28,ㄔㄡ |ㄒㄧㄤˋ,abstract
額外,28,ㄜˊ|ㄨㄞˋ,extra
非法,28,ㄈㄟ |ㄈㄚˇ,illegal
吩咐,28,ㄈㄣ |ㄈㄨˋ,to tell
風氣,28,ㄈㄥ |ㄑㄧˋ,general mood
工夫,28,ㄍㄨㄥ |ㄈㄨ ,laborer
何必,28,ㄏㄜˊ|ㄅㄧˋ,there is no need
懷抱,28,ㄏㄨㄞˊ|ㄅㄠˋ,to hug
堅固,28,ㄐㄧㄢ |ㄍㄨˋ,firm
競賽,28,ㄐㄧㄥˋ|ㄙㄞˋ,to compete
聯想,28,ㄌㄧㄢˊ|ㄒㄧㄤˇ,to associate
敏銳,28,ㄇㄧㄣˇ|ㄖㄨㄟˋ,keen
年長,28,ㄋㄧㄢˊ|ㄓㄤˇ,senior
娘家,28,ㄋㄧㄤˊ|ㄐㄧㄚ ,married woman's
拋棄,28,ㄆㄠ |ㄑㄧˋ,to abandon
品嚐,28,ㄆㄧㄣˇ|ㄔㄤˊ,to sample
強壯,28,ㄑㄧㄤˊ|ㄓㄨㄤˋ,strong
巧妙,28,ㄑㄧㄠˇ|ㄇㄧㄠˋ,ingenious
弱點,28,ㄖㄨㄛˋ|ㄉㄧㄢˇ,weak point
社團,28,ㄕㄜˋ|ㄊㄨㄢˊ,association
生動,28,ㄕㄥ |ㄉㄨㄥˋ,vivid
受苦,28,ㄕㄡˋ|ㄎㄨˇ,to suffer hardship
隨手,28,ㄙㄨㄟˊ|ㄕㄡˇ,conveniently
推理,28,ㄊㄨㄟ |ㄌㄧˇ,reasoning
往事,28,ㄨㄤˇ|ㄕˋ,past events
圍繞,28,ㄨㄟˊ|ㄖㄠˋ,to revolve around
下列,28,ㄒㄧㄚˋ|ㄌㄧㄝˋ,following
線條,28,ㄒㄧㄢˋ|ㄊㄧㄠˊ,line
消極,28,ㄒㄧㄠ |ㄐㄧˊ,negative
血壓,28,ㄒㄧㄝˇ|ㄧㄚ ,blood pressure
壓迫,28,ㄧㄚ |ㄆㄛˋ,to oppress
搖晃,28,ㄧㄠˊ|ㄏㄨㄤˋ,to rock
預備,28,ㄩˋ|ㄅㄟˋ,to prepare
爭執,28,ㄓㄥ |ㄓˊ,to dispute
支付,28,ㄓ |ㄈㄨˋ,to pay
治理,28,ㄓˋ|ㄌㄧˇ,to govern
終點,28,ㄓㄨㄥ |ㄉㄧㄢˇ,the end
中毒,28,ㄓㄨㄥˋ|ㄉㄨˊ,to be poisoned
注視,28,ㄓㄨˋ|ㄕˋ,to look attentively at
自願,28,ㄗˋ|ㄩㄢˋ,voluntary
安置,28,ㄢ |ㄓˋ,to find a place for
`,
  tw_idioms: `
二氧化碳,108,ㄦˋ|ㄧㄤˇ|ㄏㄨㄚˋ|ㄊㄢˋ,carbon dioxide CO2
身體健康,72,ㄕㄣ |ㄊㄧˇ|ㄐㄧㄢˋ|ㄎㄤ ,
不好意思,69,ㄅㄨˋ|ㄏㄠˇ|ㄧˋ|ㄙ˙,to feel embarrassed
除此之外,55,ㄔㄨˊ|ㄘˇ|ㄓ |ㄨㄞˋ,apart from this
不可思議,53,ㄅㄨˋ|ㄎㄜˇ|ㄙ |ㄧˋ,inconceivable
各式各樣,52,ㄍㄜˋ|ㄕˋ|ㄍㄜˋ|ㄧㄤˋ,all kinds and sorts
無論如何,44,ㄨˊ|ㄌㄨㄣˋ|ㄖㄨˊ|ㄏㄜˊ,whatever the case
一模一樣,35,ㄧ |ㄇㄛˊ|ㄧ |ㄧㄤˋ,exactly the same
不知不覺,33,ㄅㄨˋ|ㄓ |ㄅㄨˋ|ㄐㄩㄝˊ,unconsciously
理所當然,31,ㄌㄧˇ|ㄙㄨㄛˇ|ㄉㄤ |ㄖㄢˊ,inevitable and right
眼高手低,31,ㄧㄢˇ|ㄍㄠ |ㄕㄡˇ|ㄉㄧ ,
一般來說,30,ㄧ |ㄅㄢ |ㄌㄞˊ|ㄕㄨㄛ ,generally speaking
專心致志,30,ㄓㄨㄢ |ㄒㄧㄣ |ㄓˋ|ㄓˋ,
心想事成,30,ㄒㄧㄣ |ㄒㄧㄤˇ|ㄕˋ|ㄔㄥˊ,
謙虛謹慎,30,ㄑㄧㄢ |ㄒㄩ |ㄐㄧㄣˇ|ㄕㄣˋ,
戒驕戒躁,30,ㄐㄧㄝˋ|ㄐㄧㄠ |ㄐㄧㄝˋ|ㄗㄠˋ,
一蹴可幾,30,ㄧ |ㄘㄨˋ|ㄎㄜˇ|ㄐㄧ ,
集腋成裘,30,ㄐㄧˊ|ㄧˋ|ㄔㄥˊ|ㄑㄧㄡˊ,
取長補短,30,ㄑㄩˇ|ㄔㄤˊ|ㄅㄨˇ|ㄉㄨㄢˇ,
爭分奪秒,30,ㄓㄥ |ㄈㄣ |ㄉㄨㄛˊ|ㄇㄧㄠˇ,
臨危不亂,30,ㄌㄧㄣˊ|ㄨㄟˊ|ㄅㄨˊ|ㄌㄨㄢˋ,
風雨同舟,30,ㄈㄥ |ㄩˇ|ㄊㄨㄥˊ|ㄓㄡ ,
助人為樂,30,ㄓㄨˋ|ㄖㄣˊ|ㄨㄟˊ|ㄌㄜˋ,
知恩圖報,30,ㄓ |ㄣ |ㄊㄨˊ|ㄅㄠˋ,
海納百川,30,ㄏㄞˇ|ㄋㄚˋ|ㄅㄞˇ|ㄔㄨㄢ ,
獨具匠心,30,ㄉㄨˊ|ㄐㄩˋ|ㄐㄧㄤˋ|ㄒㄧㄣ ,
含糊其詞,30,ㄏㄢˊ|ㄏㄨˊ|ㄑㄧˊ|ㄘˊ,
刻舟求劍,30,ㄎㄜˋ|ㄓㄡ |ㄑㄧㄡˊ|ㄐㄧㄢˋ,
瓜熟蒂落,30,ㄍㄨㄚ |ㄕㄨˊ|ㄉㄧˋ|ㄌㄨㄛˋ,
洞若觀火,30,ㄉㄨㄥˋ|ㄖㄨㄛˋ|ㄍㄨㄢ |ㄏㄨㄛˇ,
凱旋歸來,30,ㄎㄞˇ|ㄒㄩㄢˊ|ㄍㄨㄟ |ㄌㄞˊ,
灰心喪氣,30,ㄏㄨㄟ |ㄒㄧㄣ |ㄙㄤˋ|ㄑㄧˋ,
忍俊不禁,30,ㄖㄣˇ|ㄐㄩㄣˋ|ㄅㄨˋ|ㄐㄧㄣ ,
良藥苦口,30,ㄌㄧㄤˊ|ㄧㄠˋ|ㄎㄨˇ|ㄎㄡˇ,
高山流水,30,ㄍㄠ |ㄕㄢ |ㄌㄧㄡˊ|ㄕㄨㄟˇ,
隔牆有耳,30,ㄍㄜˊ|ㄑㄧㄤˊ|ㄧㄡˇ|ㄦˇ,
禍從口出,30,ㄏㄨㄛˋ|ㄘㄨㄥˊ|ㄎㄡˇ|ㄔㄨ ,
一言既出,30,ㄧ |ㄧㄢˊ|ㄐㄧˋ|ㄔㄨ ,
駟馬難追,30,ㄙˋ|ㄇㄚˇ|ㄋㄢˊ|ㄓㄨㄟ ,
鷸蚌相爭,30,ㄩˋ|ㄅㄤˋ|ㄒㄧㄤ |ㄓㄥ ,
殃及池魚,30,ㄧㄤ |ㄐㄧˊ|ㄔˊ|ㄩˊ,
榮歸故里,30,ㄖㄨㄥˊ|ㄍㄨㄟ |ㄍㄨˋ|ㄌㄧˇ,
近鄉情怯,30,ㄐㄧㄣˋ|ㄒㄧㄤ |ㄑㄧㄥˊ|ㄑㄧㄝˋ,
心靈手巧,30,ㄒㄧㄣ |ㄌㄧㄥˊ|ㄕㄡˇ|ㄑㄧㄠˇ,
突發奇想,30,ㄊㄨˊ|ㄈㄚ |ㄑㄧˊ|ㄒㄧㄤˇ,
餘音繞樑,30,ㄩˊ|ㄧㄣ |ㄖㄠˋ|ㄌㄧㄤˊ,
風餐露宿,30,ㄈㄥ |ㄘㄢ |ㄌㄨˋ|ㄙㄨˋ,
夙興夜寐,30,ㄙㄨˋ|ㄒㄧㄥ |ㄧㄝˋ|ㄇㄟˋ,
勤能補拙,30,ㄑㄧㄣˊ|ㄋㄥˊ|ㄅㄨˇ|ㄓㄨㄛˊ,
孔融讓梨,30,ㄎㄨㄥˇ|ㄖㄨㄥˊ|ㄖㄤˋ|ㄌㄧˊ,
聞雞起舞,30,ㄨㄣˊ|ㄐㄧ |ㄑㄧˇ|ㄨˇ,
鑿壁偷光,30,ㄗㄠˊ|ㄅㄧˋ|ㄊㄡ |ㄍㄨㄤ ,
拔苗助長,30,ㄅㄚˊ|ㄇㄧㄠˊ|ㄓㄨˋ|ㄓㄤˇ,
對牛彈琴,30,ㄉㄨㄟˋ|ㄋㄧㄡˊ|ㄊㄢˊ|ㄑㄧㄣˊ,
盲人摸象,30,ㄇㄤˊ|ㄖㄣˊ|ㄇㄛ |ㄒㄧㄤˋ,
鳥盡弓藏,30,ㄋㄧㄠˇ|ㄐㄧㄣˋ|ㄍㄨㄥ |ㄘㄤˊ,
一目十行,30,ㄧ |ㄇㄨˋ|ㄕˊ|ㄏㄤˊ,
九牛一毛,30,ㄐㄧㄡˇ|ㄋㄧㄡˊ|ㄧ |ㄇㄠˊ,
冰消瓦解,30,ㄅㄧㄥ |ㄒㄧㄠ |ㄨㄚˇ|ㄐㄧㄝˇ,
人傑地靈,30,ㄖㄣˊ|ㄐㄧㄝˊ|ㄉㄧˋ|ㄌㄧㄥˊ,
口蜜腹劍,30,ㄎㄡˇ|ㄇㄧˋ|ㄈㄨˋ|ㄐㄧㄢˋ,
繪聲繪色,30,ㄏㄨㄟˋ|ㄕㄥ |ㄏㄨㄟˋ|ㄙㄜˋ,
春色滿園,30,ㄔㄨㄣ |ㄙㄜˋ|ㄇㄢˇ|ㄩㄢˊ,
寒來暑往,30,ㄏㄢˊ|ㄌㄞˊ|ㄕㄨˇ|ㄨㄤˇ,
淺嘗輒止,30,ㄑㄧㄢˇ|ㄔㄤˊ|ㄓㄜˊ|ㄓˇ,
勤學苦練,30,ㄑㄧㄣˊ|ㄒㄩㄝˊ|ㄎㄨˇ|ㄌㄧㄢˋ,
真憑實據,30,ㄓㄣ |ㄆㄧㄥˊ|ㄕˊ|ㄐㄩˋ,
真心實意,30,ㄓㄣ |ㄒㄧㄣ |ㄕˊ|ㄧˋ,
善罷甘休,30,ㄕㄢˋ|ㄅㄚˋ|ㄍㄢ |ㄒㄧㄡ ,
明知故問,30,ㄇㄧㄥˊ|ㄓ |ㄍㄨˋ|ㄨㄣˋ,
暗渡陳倉,30,ㄢˋ|ㄉㄨˋ|ㄔㄣˊ|ㄘㄤ ,
怪聲怪氣,30,ㄍㄨㄞˋ|ㄕㄥ |ㄍㄨㄞˋ|ㄑㄧˋ,
截然不同,29,ㄐㄧㄝˊ|ㄖㄢˊ|ㄅㄨˋ|ㄊㄨㄥˊ,entirely different
小心翼翼,29,ㄒㄧㄠˇ|ㄒㄧㄣ |ㄧˋ|ㄧˋ,cautious and solemn
刻不容緩,29,ㄎㄜˋ|ㄅㄨˋ|ㄖㄨㄥˊ|ㄏㄨㄢˇ,
伊斯蘭教,28,ㄧ |ㄙ |ㄌㄢˊ|ㄐㄧㄠˋ,Islam
拭目以待,28,ㄕˋ|ㄇㄨˋ|ㄧˇ|ㄉㄞˋ,
中華民國,27,ㄓㄨㄥ |ㄏㄨㄚˊ|ㄇㄧㄣˊ|ㄍㄨㄛˊ,Republic of China
大大小小,26,ㄉㄚˋ|ㄉㄚˋ|ㄒㄧㄠˇ|ㄒㄧㄠˇ,large and small
三國演義,25,ㄙㄢ |ㄍㄨㄛˊ|ㄧㄢˇ|ㄧˋ,Romance of the Three
一應俱全,25,ㄧ |ㄧㄥˋ|ㄐㄩˋ|ㄑㄩㄢˊ,
天長地久,25,ㄊㄧㄢ |ㄔㄤˊ|ㄉㄧˋ|ㄐㄧㄡˇ,
自然而然,24,ㄗˋ|ㄖㄚˊ|ㄋㄦˊ|ㄖㄢˊ,involuntary
名勝古蹟,24,ㄇㄧㄥˊ|ㄕㄥˋ|ㄍㄨˇ|ㄐㄧ ,
守望相助,22,ㄕㄡˇ|ㄨㄤˋ|ㄒㄧㄤ |ㄓㄨˋ,
不可或缺,21,ㄅㄨˋ|ㄎㄜˇ|ㄏㄨㄛˋ|ㄑㄩㄝ ,necessary
長久以來,21,ㄔㄤˊ|ㄐㄧㄡˇ|ㄧˇ|ㄌㄞˊ,
獨一無二,21,ㄉㄨˊ|ㄧ |ㄨˊ|ㄦˋ,unique and unmatched
莫名其妙,21,ㄇㄛˋ|ㄇㄧㄥˊ|ㄑㄧˊ|ㄇㄧㄠˋ,baffling
息息相關,21,ㄒㄧˊ|ㄒㄧˊ|ㄒㄧㄤ |ㄍㄨㄢ ,closely bound up
集思廣益,21,ㄐㄧˊ|ㄙ |ㄍㄨㄤˇ|ㄧˋ,
從頭到尾,20,ㄘㄨㄥˊ|ㄊㄡˊ|ㄉㄠˋ|ㄨㄟˇ,from start to finish
迫不及待,20,ㄆㄛˋ|ㄅㄨˋ|ㄐㄧˊ|ㄉㄞˋ,impatient
一點一滴,20,ㄧ |ㄉㄧㄢˇ|ㄧ |ㄉㄧ ,bit by bit
有史以來,20,ㄧㄡˇ|ㄕˇ|ㄧˇ|ㄌㄞˊ,since the beginning of
熟能生巧,20,ㄕㄡˊ|ㄋㄥˊ|ㄕㄥ |ㄑㄧㄠˇ,
舉一反三,20,ㄐㄩˇ|ㄧ |ㄈㄢˇ|ㄙㄢ ,
溫故知新,20,ㄨㄣ |ㄍㄨˋ|ㄓ |ㄒㄧㄣ ,
學無止境,20,ㄒㄩㄝˊ|ㄨˊ|ㄓˇ|ㄐㄧㄥˋ,
獨樹一幟,20,ㄉㄨˊ|ㄕㄨˋ|ㄧ |ㄓˋ,
目不暇給,20,ㄇㄨˋ|ㄅㄨˋ|ㄒㄧㄚˊ|ㄐㄧˇ,
美不勝收,20,ㄇㄟˇ|ㄅㄨˋ|ㄕㄥ |ㄕㄡ ,
世外桃源,20,ㄕˋ|ㄨㄞˋ|ㄊㄠˊ|ㄩㄢˊ,
風和日麗,20,ㄈㄥ |ㄏㄜˊ|ㄖˋ|ㄌㄧˋ,
鳥語花香,20,ㄋㄧㄠˇ|ㄩˇ|ㄏㄨㄚ |ㄒㄧㄤ ,
晴空萬里,20,ㄑㄧㄥˊ|ㄎㄨㄥ |ㄨㄢˋ|ㄌㄧˇ,
寒風刺骨,20,ㄏㄢˊ|ㄈㄥ |ㄘˋ|ㄍㄨˇ,
冰天雪地,20,ㄅㄧㄥ |ㄊㄧㄢ |ㄒㄩㄝˇ|ㄉㄧˋ,
四季如春,20,ㄙˋ|ㄐㄧˋ|ㄖㄨˊ|ㄔㄨㄣ ,
綠意盎然,20,ㄌㄩˋ|ㄧˋ|ㄤˋ|ㄖㄢˊ,
欣欣向榮,20,ㄒㄧㄣ |ㄒㄧㄣ |ㄒㄧㄤˋ|ㄖㄨㄥˊ,
銳不可當,20,ㄖㄨㄟˋ|ㄅㄨˋ|ㄎㄜˇ|ㄉㄤ ,
實至名歸,20,ㄕˊ|ㄓˋ|ㄇㄧㄥˊ|ㄍㄨㄟ ,
當之無愧,20,ㄉㄤ |ㄓ |ㄨˊ|ㄎㄨㄟˋ,
居安思危,20,ㄐㄩ |ㄢ |ㄙ |ㄨㄟˊ,
防微杜漸,20,ㄈㄤˊ|ㄨㄟˊ|ㄉㄨˋ|ㄐㄧㄢˋ,
亡羊補牢,20,ㄨㄤˊ|ㄧㄤˊ|ㄅㄨˇ|ㄌㄠˊ,
臨陣磨槍,20,ㄌㄧㄣˊ|ㄓㄣˋ|ㄇㄛˊ|ㄑㄧㄤ ,
勝券在握,20,ㄕㄥˋ|ㄑㄩㄢˋ|ㄗㄞˋ|ㄨㄛˋ,
游刃有餘,20,ㄧㄡˊ|ㄖㄣˋ|ㄧㄡˇ|ㄩˊ,
滴水穿石,20,ㄉㄧ |ㄕㄨㄟˇ|ㄔㄨㄢ |ㄕˊ,
聚沙成塔,20,ㄐㄩˋ|ㄕㄚ |ㄔㄥˊ|ㄊㄚˇ,
積少成多,20,ㄐㄧ |ㄕㄠˇ|ㄔㄥˊ|ㄉㄨㄛ ,
臥薪嘗膽,20,ㄨㄛˋ|ㄒㄧㄣ |ㄔㄤˊ|ㄉㄢˇ,
破釜沉舟,20,ㄆㄛˋ|ㄈㄨˇ|ㄔㄣˊ|ㄓㄡ ,
背水一戰,20,ㄅㄟˋ|ㄕㄨㄟˇ|ㄧˊ|ㄓㄢˋ,
團結一致,20,ㄊㄨㄢˊ|ㄐㄧㄝˊ|ㄧˊ|ㄓˋ,
眾志成城,20,ㄓㄨㄥˋ|ㄓˋ|ㄔㄥˊ|ㄔㄥˊ,
齊心協力,20,ㄑㄧˊ|ㄒㄧㄣ |ㄒㄧㄝˊ|ㄌㄧˋ,
雙管齊下,20,ㄕㄨㄤ |ㄍㄨㄢˇ|ㄑㄧˊ|ㄒㄧㄚˋ,
旗鼓相當,20,ㄑㄧˊ|ㄍㄨˇ|ㄒㄧㄤ |ㄉㄤ ,
勢均力敵,20,ㄕˋ|ㄐㄩㄣ |ㄌㄧˋ|ㄉㄧˊ,
針鋒相對,20,ㄓㄣ |ㄈㄥ |ㄒㄧㄤ |ㄉㄨㄟˋ,
判若兩人,20,ㄆㄢˋ|ㄖㄨㄛˋ|ㄌㄧㄤˇ|ㄖㄣˊ,
另眼相看,20,ㄌㄧㄥˋ|ㄧㄢˇ|ㄒㄧㄤ |ㄎㄢˋ,
望穿秋水,20,ㄨㄤˋ|ㄔㄨㄢ |ㄑㄧㄡ |ㄕㄨㄟˇ,
分秒必爭,20,ㄈㄣ |ㄇㄧㄠˇ|ㄅㄧˋ|ㄓㄥ ,
燃眉之急,20,ㄖㄢˊ|ㄇㄟˊ|ㄓ |ㄐㄧˊ,
危在旦夕,20,ㄨㄟˊ|ㄗㄞˋ|ㄉㄢˋ|ㄒㄧˋ,
化險為夷,20,ㄏㄨㄚˋ|ㄒㄧㄢˇ|ㄨㄟˊ|ㄧˊ,
轉危為安,20,ㄓㄨㄢˇ|ㄨㄟˊ|ㄨㄟˊ|ㄢ ,
逢凶化吉,20,ㄈㄥˊ|ㄒㄩㄥ |ㄏㄨㄚˋ|ㄐㄧˊ,
否極泰來,20,ㄆㄧˇ|ㄐㄧˊ|ㄊㄞˋ|ㄌㄞˊ,
柳暗花明,20,ㄌㄧㄡˇ|ㄢˋ|ㄏㄨㄚ |ㄇㄧㄥˊ,
絕處逢生,20,ㄐㄩㄝˊ|ㄔㄨˋ|ㄈㄥˊ|ㄕㄥ ,
峰迴路轉,20,ㄈㄥ |ㄏㄨㄟˊ|ㄌㄨˋ|ㄓㄨㄢˇ,
扣人心弦,20,ㄎㄡˋ|ㄖㄣˊ|ㄒㄧㄣ |ㄒㄧㄢˊ,
拍案叫絕,20,ㄆㄞ |ㄢˋ|ㄐㄧㄠˋ|ㄐㄩㄝˊ,
驚嘆不已,20,ㄐㄧㄥ |ㄊㄢˋ|ㄅㄨˋ|ㄧˇ,
感人肺腑,20,ㄍㄢˇ|ㄖㄣˊ|ㄈㄟˋ|ㄈㄨˇ,
雲淡風輕,20,ㄩㄣˊ|ㄉㄢˋ|ㄈㄥ |ㄑㄧㄥ ,
處變不驚,20,ㄔㄨˇ|ㄅㄧㄢˋ|ㄅㄨˋ|ㄐㄧㄥ ,
專心一志,20,ㄓㄨㄢ |ㄒㄧㄣ |ㄧ |ㄓˋ,
堅持不懈,20,ㄐㄧㄢ |ㄔˊ|ㄅㄨˊ|ㄒㄧㄝˋ,
百折不撓,20,ㄅㄞˇ|ㄓㄜˊ|ㄅㄨˋ|ㄋㄠˊ,
毫不猶豫,20,ㄏㄠˊ|ㄅㄨˋ|ㄧㄡˊ|ㄩˋ,
雷厲風行,20,ㄌㄟˊ|ㄌㄧˋ|ㄈㄥ |ㄒㄧㄥˊ,
乾淨俐落,20,ㄍㄢ |ㄐㄧㄥˋ|ㄌㄧˋ|ㄌㄨㄛˋ,
切中要害,20,ㄑㄧㄝ |ㄓㄨㄥˋ|ㄧㄠˋ|ㄏㄞˋ,
言簡意賅,20,ㄧㄢˊ|ㄐㄧㄢˇ|ㄧˋ|ㄍㄞ ,
簡明扼要,20,ㄐㄧㄢˇ|ㄇㄧㄥˊ|ㄜˋ|ㄧㄠˋ,
提綱挈領,20,ㄊㄧˊ|ㄍㄤ |ㄑㄧㄝˋ|ㄌㄧㄥˇ,
條理分明,20,ㄊㄧㄠˊ|ㄌㄧˇ|ㄈㄣ |ㄇㄧㄥˊ,
滴水不漏,20,ㄉㄧ |ㄕㄨㄟˇ|ㄅㄨˊ|ㄌㄡˋ,
盡善盡美,20,ㄐㄧㄣˋ|ㄕㄢˋ|ㄐㄧㄣˋ|ㄇㄟˇ,
精雕細琢,20,ㄐㄧㄥ |ㄉㄧㄠ |ㄒㄧˋ|ㄓㄨㄛˊ,
任勞任怨,20,ㄖㄣˋ|ㄌㄠˊ|ㄖㄣˋ|ㄩㄢˋ,
盡忠職守,20,ㄐㄧㄣˋ|ㄓㄨㄥ |ㄓˊ|ㄕㄡˇ,
言行一致,20,ㄧㄢˊ|ㄒㄧㄥˊ|ㄧ |ㄓˋ,
表裡如一,20,ㄅㄧㄠˇ|ㄌㄧˇ|ㄖㄨˊ|ㄧ ,
光明磊落,20,ㄍㄨㄤ |ㄇㄧㄥˊ|ㄌㄟˇ|ㄌㄨㄛˋ,
堂堂正正,20,ㄊㄤˊ|ㄊㄤˊ|ㄓㄥˋ|ㄓㄥˋ,
問心無愧,20,ㄨㄣˋ|ㄒㄧㄣ |ㄨˊ|ㄎㄨㄟˋ,
實話實說,20,ㄕˊ|ㄏㄨㄚˋ|ㄕˊ|ㄕㄨㄛ ,
開誠布公,20,ㄎㄞ |ㄔㄥˊ|ㄅㄨˋ|ㄍㄨㄥ ,
推心置腹,20,ㄊㄨㄟ |ㄒㄧㄣ |ㄓˋ|ㄈㄨˋ,
肝膽相照,20,ㄍㄢ |ㄉㄢˇ|ㄒㄧㄤ |ㄓㄠˋ,
患難與共,20,ㄏㄨㄢˋ|ㄋㄢˋ|ㄩˇ|ㄍㄨㄥˋ,
雪中送炭,20,ㄒㄩㄝˇ|ㄓㄨㄥ |ㄙㄨㄥˋ|ㄊㄢˋ,
樂善好施,20,ㄌㄜˋ|ㄕㄢˋ|ㄏㄠˋ|ㄕ ,
飲水思源,20,ㄧㄣˇ|ㄕㄨㄟˇ|ㄙ |ㄩㄢˊ,
將心比心,20,ㄐㄧㄤ |ㄒㄧㄣ |ㄅㄧˇ|ㄒㄧㄣ ,
寬宏大量,20,ㄎㄨㄢ |ㄏㄨㄥˊ|ㄉㄚˋ|ㄌㄧㄤˋ,
有容乃大,20,ㄧㄡˇ|ㄖㄨㄥˊ|ㄋㄞˇ|ㄉㄚˋ,
知足常樂,20,ㄓ |ㄗㄨˊ|ㄔㄤˊ|ㄌㄜˋ,
隨遇而安,20,ㄙㄨㄟˊ|ㄩˋ|ㄦˊ|ㄢ ,
樂天知命,20,ㄌㄜˋ|ㄊㄧㄢ |ㄓ |ㄇㄧㄥˋ,
妙語如珠,20,ㄇㄧㄠˋ|ㄩˇ|ㄖㄨˊ|ㄓㄨ ,
出口成章,20,ㄔㄨ |ㄎㄡˇ|ㄔㄥˊ|ㄓㄤ ,
才華洋溢,20,ㄘㄞˊ|ㄏㄨㄚˊ|ㄧㄤˊ|ㄧˋ,
博學多聞,20,ㄅㄛˊ|ㄒㄩㄝˊ|ㄉㄨㄛ |ㄨㄣˊ,
學富五車,20,ㄒㄩㄝˊ|ㄈㄨˋ|ㄨˇ|ㄐㄩ ,
滿腹經綸,20,ㄇㄢˇ|ㄈㄨˋ|ㄐㄧㄥ |ㄌㄨㄣˊ,
才高八斗,20,ㄘㄞˊ|ㄍㄠ |ㄅㄚ |ㄉㄡˇ,
見多識廣,20,ㄐㄧㄢˋ|ㄉㄨㄛ |ㄕˋ|ㄍㄨㄤˇ,
老馬識途,20,ㄌㄠˇ|ㄇㄚˇ|ㄕˋ|ㄊㄨˊ,
爐火純青,20,ㄌㄨˊ|ㄏㄨㄛˇ|ㄔㄨㄣˊ|ㄑㄧㄥ ,
出神入化,20,ㄔㄨ |ㄕㄣˊ|ㄖㄨˋ|ㄏㄨㄚˋ,
登峰造極,20,ㄉㄥ |ㄈㄥ |ㄗㄠˋ|ㄐㄧˊ,
舉世無雙,20,ㄐㄩˇ|ㄕˋ|ㄨˊ|ㄕㄨㄤ ,
屈指可數,20,ㄑㄩ |ㄓˇ|ㄎㄜˇ|ㄕㄨˇ,
鳳毛麟角,20,ㄈㄥˋ|ㄇㄠˊ|ㄌㄧㄣˊ|ㄐㄧㄠˇ,
紛至沓來,20,ㄈㄣ |ㄓˋ|ㄊㄚˋ|ㄌㄞˊ,
古色古香,20,ㄍㄨˇ|ㄙㄜˋ|ㄍㄨˇ|ㄒㄧㄤ ,
雅俗共賞,20,ㄧㄚˇ|ㄙㄨˊ|ㄍㄨㄥˋ|ㄕㄤˇ,
渾然天成,20,ㄏㄨㄣˊ|ㄖㄢˊ|ㄊㄧㄢ |ㄔㄥˊ,
巧奪天工,20,ㄑㄧㄠˇ|ㄉㄨㄛˊ|ㄊㄧㄢ |ㄍㄨㄥ ,
鬼斧神工,20,ㄍㄨㄟˇ|ㄈㄨˇ|ㄕㄣˊ|ㄍㄨㄥ ,
猝不及防,20,ㄘㄨˋ|ㄅㄨˋ|ㄐㄧˊ|ㄈㄤˊ,
焦頭爛額,20,ㄐㄧㄠ |ㄊㄡˊ|ㄌㄢˋ|ㄜˊ,
騎虎難下,20,ㄑㄧˊ|ㄏㄨˇ|ㄋㄢˊ|ㄒㄧㄚˋ,
霧裡看花,20,ㄨˋ|ㄌㄧˇ|ㄎㄢˋ|ㄏㄨㄚ ,
語焉不詳,20,ㄩˇ|ㄧㄢ |ㄅㄨˋ|ㄒㄧㄤˊ,
混淆視聽,20,ㄏㄨㄣˇ|ㄧㄠˊ|ㄕˋ|ㄊㄧㄥ ,
張冠李戴,20,ㄓㄤ |ㄍㄨㄢ |ㄌㄧˇ|ㄉㄞˋ,
移花接木,20,ㄧˊ|ㄏㄨㄚ |ㄐㄧㄝ |ㄇㄨˋ,
斷章取義,20,ㄉㄨㄢˋ|ㄓㄤ |ㄑㄩˇ|ㄧˋ,
庸人自擾,20,ㄩㄥ |ㄖㄣˊ|ㄗˋ|ㄖㄠˇ,
杞人憂天,20,ㄑㄧˇ|ㄖㄣˊ|ㄧㄡ |ㄊㄧㄢ ,
畫蛇添足,20,ㄏㄨㄚˋ|ㄕㄜˊ|ㄊㄧㄢ |ㄗㄨˊ,
弄巧成拙,20,ㄋㄨㄥˋ|ㄑㄧㄠˇ|ㄔㄥˊ|ㄓㄨㄛˊ,
捨本逐末,20,ㄕㄜˇ|ㄅㄣˇ|ㄓㄨˊ|ㄇㄛˋ,
緣木求魚,20,ㄩㄢˊ|ㄇㄨˋ|ㄑㄧㄡˊ|ㄩˊ,
守株待兔,20,ㄕㄡˇ|ㄓㄨ |ㄉㄞˋ|ㄊㄨˋ,
掩耳盜鈴,20,ㄧㄢˇ|ㄦˇ|ㄉㄠˋ|ㄌㄧㄥˊ,
坐井觀天,20,ㄗㄨㄛˋ|ㄐㄧㄥˇ|ㄍㄨㄢ |ㄊㄧㄢ ,
井底之蛙,20,ㄐㄧㄥˇ|ㄉㄧˇ|ㄓ |ㄨㄚ ,
夜郎自大,20,ㄧㄝˋ|ㄌㄤˊ|ㄗˋ|ㄉㄚˋ,
妄自菲薄,20,ㄨㄤˋ|ㄗˋ|ㄈㄟˇ|ㄅㄛˊ,
畫地自限,20,ㄏㄨㄚˋ|ㄉㄧˋ|ㄗˋ|ㄒㄧㄢˋ,
故步自封,20,ㄍㄨˋ|ㄅㄨˋ|ㄗˋ|ㄈㄥ ,
墨守成規,20,ㄇㄛˋ|ㄕㄡˇ|ㄔㄥˊ|ㄍㄨㄟ ,
走馬看花,20,ㄗㄡˇ|ㄇㄚˇ|ㄎㄢˋ|ㄏㄨㄚ ,
蜻蜓點水,20,ㄑㄧㄥ |ㄊㄧㄥˊ|ㄉㄧㄢˇ|ㄕㄨㄟˇ,
功敗垂成,20,ㄍㄨㄥ |ㄅㄞˋ|ㄔㄨㄟˊ|ㄔㄥˊ,
毋庸置疑,20,ㄨˊ|ㄩㄥ |ㄓˋ|ㄧˊ,
不言而喻,20,ㄅㄨˋ|ㄧㄢˊ|ㄦˊ|ㄩˋ,
明察秋毫,20,ㄇㄧㄥˊ|ㄔㄚˊ|ㄑㄧㄡ |ㄏㄠˊ,
真知灼見,20,ㄓㄣ |ㄓ |ㄓㄨㄛˊ|ㄐㄧㄢˋ,
高瞻遠矚,20,ㄍㄠ |ㄓㄢ |ㄩㄢˇ|ㄓㄨˇ,
深謀遠慮,20,ㄕㄣ |ㄇㄡˊ|ㄩㄢˇ|ㄌㄩˋ,
運籌帷幄,20,ㄩㄣˋ|ㄔㄡˊ|ㄨㄟˊ|ㄨㄛˋ,
旗開得勝,20,ㄑㄧˊ|ㄎㄞ |ㄉㄜˊ|ㄕㄥˋ,
馬到成功,20,ㄇㄚˇ|ㄉㄠˋ|ㄔㄥˊ|ㄍㄨㄥ ,
笑逐顏開,20,ㄒㄧㄠˋ|ㄓㄨˊ|ㄧㄢˊ|ㄎㄞ ,
歡天喜地,20,ㄏㄨㄢ |ㄊㄧㄢ |ㄒㄧˇ|ㄉㄧˋ,
趾高氣昂,20,ㄓˇ|ㄍㄠ |ㄑㄧˋ|ㄤˊ,
萎靡不振,20,ㄨㄟ |ㄇㄧˊ|ㄅㄨˊ|ㄓㄣˋ,
鬱鬱寡歡,20,ㄩˋ|ㄩˋ|ㄍㄨㄚˇ|ㄏㄨㄢ ,
心驚膽跳,20,ㄒㄧㄣ |ㄐㄧㄥ |ㄉㄢˇ|ㄊㄧㄠˋ,
無言以對,20,ㄨˊ|ㄧㄢˊ|ㄧˇ|ㄉㄨㄟˋ,
捧腹大笑,20,ㄆㄥˇ|ㄈㄨˋ|ㄉㄚˋ|ㄒㄧㄠˋ,
相敬如賓,20,ㄒㄧㄤ |ㄐㄧㄥˋ|ㄖㄨˊ|ㄅㄧㄣ ,
青出於藍,20,ㄑㄧㄥ |ㄔㄨ |ㄩˊ|ㄌㄢˊ,
後來居上,20,ㄏㄡˋ|ㄌㄞˊ|ㄐㄩ |ㄕㄤˋ,
後生可畏,20,ㄏㄡˋ|ㄕㄥ |ㄎㄜˇ|ㄨㄟˋ,
忠言逆耳,20,ㄓㄨㄥ |ㄧㄢˊ|ㄋㄧˋ|ㄦˇ,
良師益友,20,ㄌㄧㄤˊ|ㄕ |ㄧˋ|ㄧㄡˇ,
近朱者赤,20,ㄐㄧㄣˋ|ㄓㄨ |ㄓㄜˇ|ㄔˋ,
近墨者黑,20,ㄐㄧㄣˋ|ㄇㄛˋ|ㄓㄜˇ|ㄏㄟ ,
物以類聚,20,ㄨˋ|ㄧˇ|ㄌㄟˋ|ㄐㄩˋ,
曲高和寡,20,ㄑㄩˇ|ㄍㄠ |ㄏㄜˊ|ㄍㄨㄚˇ,
病從口入,20,ㄅㄧㄥˋ|ㄘㄨㄥˊ|ㄎㄡˇ|ㄖㄨˋ,
沉默是金,20,ㄔㄣˊ|ㄇㄛˋ|ㄕˋ|ㄐㄧㄣ ,
螳螂捕蟬,20,ㄊㄤˊ|ㄌㄤˊ|ㄅㄨˇ|ㄔㄢˊ,
漁翁得利,20,ㄩˊ|ㄨㄥ |ㄉㄜˊ|ㄌㄧˋ,
唇亡齒寒,20,ㄔㄨㄣˊ|ㄨㄤˊ|ㄔˇ|ㄏㄢˊ,
一葉知秋,20,ㄧ |ㄧㄝˋ|ㄓ |ㄑㄧㄡ ,
見微知著,20,ㄐㄧㄢˋ|ㄨㄟˊ|ㄓ |ㄓㄨˋ,
十年樹木,20,ㄕˊ|ㄋㄧㄢˊ|ㄕㄨˋ|ㄇㄨˋ,
百年樹人,20,ㄅㄞˇ|ㄋㄧㄢˊ|ㄕㄨˋ|ㄖㄣˊ,
落葉歸根,20,ㄌㄨㄛˋ|ㄧㄝˋ|ㄍㄨㄟ |ㄍㄣ ,
歸心似箭,20,ㄍㄨㄟ |ㄒㄧㄣ |ㄙˋ|ㄐㄧㄢˋ,
滄海桑田,20,ㄘㄤ |ㄏㄞˇ|ㄙㄤ |ㄊㄧㄢˊ,
彈指之間,20,ㄊㄢˊ|ㄓˇ|ㄓ |ㄐㄧㄢ ,
白駒過隙,20,ㄅㄞˊ|ㄐㄩ |ㄍㄨㄛˋ|ㄒㄧˋ,
光陰似箭,20,ㄍㄨㄤ |ㄧㄣ |ㄙˋ|ㄐㄧㄢˋ,
歲月如梭,20,ㄙㄨㄟˋ|ㄩㄝˋ|ㄖㄨˊ|ㄙㄨㄛ ,
承先啟後,20,ㄔㄥˊ|ㄒㄧㄢ |ㄑㄧˇ|ㄏㄡˋ,
繼往開來,20,ㄐㄧˋ|ㄨㄤˇ|ㄎㄞ |ㄌㄞˊ,
薪火相傳,20,ㄒㄧㄣ |ㄏㄨㄛˇ|ㄒㄧㄤ |ㄔㄨㄢˊ,
代代相傳,20,ㄉㄞˋ|ㄉㄞˋ|ㄒㄧㄤ |ㄔㄨㄢˊ,
源遠流長,20,ㄩㄢˊ|ㄩㄢˇ|ㄌㄧㄡˊ|ㄔㄤˊ,
博大精深,20,ㄅㄛˊ|ㄉㄚˋ|ㄐㄧㄥ |ㄕㄣ ,
歷久彌新,20,ㄌㄧˋ|ㄐㄧㄡˇ|ㄇㄧˊ|ㄒㄧㄣ ,
屹立不搖,20,ㄧˋ|ㄌㄧˋ|ㄅㄨˋ|ㄧㄠˊ,
盤根錯節,20,ㄆㄢˊ|ㄍㄣ |ㄘㄨㄛˋ|ㄐㄧㄝˊ,
枯木逢春,20,ㄎㄨ |ㄇㄨˋ|ㄈㄥˊ|ㄔㄨㄣ ,
除舊布新,20,ㄔㄨˊ|ㄐㄧㄡˋ|ㄅㄨˋ|ㄒㄧㄣ ,
大刀闊斧,20,ㄉㄚˋ|ㄉㄠ |ㄎㄨㄛˋ|ㄈㄨˇ,
好高騖遠,20,ㄏㄠˋ|ㄍㄠ |ㄨˋ|ㄩㄢˇ,
眼明手快,20,ㄧㄢˇ|ㄇㄧㄥˊ|ㄕㄡˇ|ㄎㄨㄞˋ,
妙手回春,20,ㄇㄧㄠˋ|ㄕㄡˇ|ㄏㄨㄟˊ|ㄔㄨㄣ ,
神來之筆,20,ㄕㄣˊ|ㄌㄞˊ|ㄓ |ㄅㄧˇ,
錦囊妙計,20,ㄐㄧㄣˇ|ㄋㄤˊ|ㄇㄧㄠˋ|ㄐㄧˋ,
茅塞頓開,20,ㄇㄠˊ|ㄙㄜˋ|ㄉㄨㄣˋ|ㄎㄞ ,
如夢初醒,20,ㄖㄨˊ|ㄇㄥˋ|ㄔㄨ |ㄒㄧㄥˇ,
醍醐灌頂,20,ㄊㄧˊ|ㄏㄨˊ|ㄍㄨㄢˋ|ㄉㄧㄥˇ,
回味無窮,20,ㄏㄨㄟˊ|ㄨㄟˋ|ㄨˊ|ㄑㄩㄥˊ,
垂涎欲滴,20,ㄔㄨㄟˊ|ㄒㄧㄢˊ|ㄩˋ|ㄉㄧ ,
細嚼慢嚥,20,ㄒㄧˋ|ㄐㄧㄠˊ|ㄇㄢˋ|ㄧㄢˋ,
大快朵頤,20,ㄉㄚˋ|ㄎㄨㄞˋ|ㄉㄨㄛˇ|ㄧˊ,
飽餐一頓,20,ㄅㄠˇ|ㄘㄢ |ㄧˊ|ㄉㄨㄣˋ,
飢寒交迫,20,ㄐㄧ |ㄏㄢˊ|ㄐㄧㄠ |ㄆㄛˋ,
披星戴月,20,ㄆㄧ |ㄒㄧㄥ |ㄉㄞˋ|ㄩㄝˋ,
早出晚歸,20,ㄗㄠˇ|ㄔㄨ |ㄨㄢˇ|ㄍㄨㄟ ,
週而復始,20,ㄓㄡ |ㄦˊ|ㄈㄨˋ|ㄕˇ,
變幻莫測,20,ㄅㄧㄢˋ|ㄏㄨㄢˋ|ㄇㄛˋ|ㄘㄜˋ,
捉摸不定,20,ㄓㄨㄛ |ㄇㄛ |ㄅㄨˊ|ㄉㄧㄥˋ,
撲朔迷離,20,ㄆㄨ |ㄕㄨㄛˋ|ㄇㄧˊ|ㄌㄧˊ,
千頭萬緒,20,ㄑㄧㄢ |ㄊㄡˊ|ㄨㄢˋ|ㄒㄩˋ,
良莠不齊,20,ㄌㄧㄤˊ|ㄧㄡˇ|ㄅㄨˋ|ㄑㄧˊ,
優勝劣敗,20,ㄧㄡ |ㄕㄥˋ|ㄌㄧㄝˋ|ㄅㄞˋ,
適者生存,20,ㄕˋ|ㄓㄜˇ|ㄕㄥ |ㄘㄨㄣˊ,
弱肉強食,20,ㄖㄨㄛˋ|ㄖㄡˋ|ㄑㄧㄤˊ|ㄕˊ,
物競天擇,20,ㄨˋ|ㄐㄧㄥˋ|ㄊㄧㄢ |ㄗㄜˊ,
開卷有益,20,ㄎㄞ |ㄐㄩㄢˋ|ㄧㄡˇ|ㄧˋ,
學以致用,20,ㄒㄩㄝˊ|ㄧˇ|ㄓˋ|ㄩㄥˋ,
觸類旁通,20,ㄔㄨˋ|ㄌㄟˋ|ㄆㄤˊ|ㄊㄨㄥ ,
愚公移山,20,ㄩˊ|ㄍㄨㄥ |ㄧˊ|ㄕㄢ ,
嫦娥奔月,20,ㄔㄤˊ|ㄜˊ|ㄅㄣ |ㄩㄝˋ,
女媧補天,20,ㄋㄩˇ|ㄨㄚ |ㄅㄨˇ|ㄊㄧㄢ ,
盤古開天,20,ㄆㄢˊ|ㄍㄨˇ|ㄎㄞ |ㄊㄧㄢ ,
孟母三遷,20,ㄇㄥˋ|ㄇㄨˇ|ㄙㄢ |ㄑㄧㄢ ,
負荊請罪,20,ㄈㄨˋ|ㄐㄧㄥ |ㄑㄧㄥˇ|ㄗㄨㄟˋ,
完璧歸趙,20,ㄨㄢˊ|ㄅㄧˋ|ㄍㄨㄟ |ㄓㄠˋ,
三顧茅廬,20,ㄙㄢ |ㄍㄨˋ|ㄇㄠˊ|ㄌㄨˊ,
塞翁失馬,20,ㄙㄞˋ|ㄨㄥ |ㄕ |ㄇㄚˇ,
東施效顰,20,ㄉㄨㄥ |ㄕ |ㄒㄧㄠˋ|ㄆㄧㄣˊ,
邯鄲學步,20,ㄏㄢˊ|ㄉㄢ |ㄒㄩㄝˊ|ㄅㄨˋ,
濫竽充數,20,ㄌㄢˋ|ㄩˊ|ㄔㄨㄥ |ㄕㄨˋ,
狐假虎威,20,ㄏㄨˊ|ㄐㄧㄚˇ|ㄏㄨˇ|ㄨㄟ ,
朝三暮四,20,ㄓㄠ |ㄙㄢ |ㄇㄨˋ|ㄙˋ,
畫餅充飢,20,ㄏㄨㄚˋ|ㄅㄧㄥˇ|ㄔㄨㄥ |ㄐㄧ ,
望梅止渴,20,ㄨㄤˋ|ㄇㄟˊ|ㄓˇ|ㄎㄜˇ,
樂不思蜀,20,ㄌㄜˋ|ㄅㄨˋ|ㄙ |ㄕㄨˇ,
班門弄斧,20,ㄅㄢ |ㄇㄣˊ|ㄋㄨㄥˋ|ㄈㄨˇ,
兔死狐悲,20,ㄊㄨˋ|ㄙˇ|ㄏㄨˊ|ㄅㄟ ,
過河拆橋,20,ㄍㄨㄛˋ|ㄏㄜˊ|ㄔㄞ |ㄑㄧㄠˊ,
投鼠忌器,20,ㄊㄡˊ|ㄕㄨˇ|ㄐㄧˋ|ㄑㄧˋ,
投桃報李,20,ㄊㄡˊ|ㄊㄠˊ|ㄅㄠˋ|ㄌㄧˇ,
借花獻佛,20,ㄐㄧㄝˋ|ㄏㄨㄚ |ㄒㄧㄢˋ|ㄈㄛˊ,
順水推舟,20,ㄕㄨㄣˋ|ㄕㄨㄟˇ|ㄊㄨㄟ |ㄓㄡ ,
舉手之勞,20,ㄐㄩˇ|ㄕㄡˇ|ㄓ |ㄌㄠˊ,
物美價廉,20,ㄨˋ|ㄇㄟˇ|ㄐㄧㄚˋ|ㄌㄧㄢˊ,
貨比三家,20,ㄏㄨㄛˋ|ㄅㄧˇ|ㄙㄢ |ㄐㄧㄚ ,
精打細算,20,ㄐㄧㄥ |ㄉㄚˇ|ㄒㄧˋ|ㄙㄨㄢˋ,
柴米油鹽,20,ㄔㄞˊ|ㄇㄧˇ|ㄧㄡˊ|ㄧㄢˊ,
尊師重道,20,ㄗㄨㄣ |ㄕ |ㄓㄨㄥˋ|ㄉㄠˋ,
敬老尊賢,20,ㄐㄧㄥˋ|ㄌㄠˇ|ㄗㄨㄣ |ㄒㄧㄢˊ,
禮尚往來,20,ㄌㄧˇ|ㄕㄤˋ|ㄨㄤˇ|ㄌㄞˊ,
以德報怨,20,ㄧˇ|ㄉㄜˊ|ㄅㄠˋ|ㄩㄢˋ,
和氣生財,20,ㄏㄜˊ|ㄑㄧˋ|ㄕㄥ |ㄘㄞˊ,
廣結善緣,20,ㄍㄨㄤˇ|ㄐㄧㄝˊ|ㄕㄢˋ|ㄩㄢˊ,
左右逢源,20,ㄗㄨㄛˇ|ㄧㄡˋ|ㄈㄥˊ|ㄩㄢˊ,
八面玲瓏,20,ㄅㄚ |ㄇㄧㄢˋ|ㄌㄧㄥˊ|ㄌㄨㄥˊ,
過猶不及,20,ㄍㄨㄛˋ|ㄧㄡˊ|ㄅㄨˋ|ㄐㄧˊ,
好事多磨,20,ㄏㄠˇ|ㄕˋ|ㄉㄨㄛ |ㄇㄛˊ,
因禍得福,20,ㄧㄣ |ㄏㄨㄛˋ|ㄉㄜˊ|ㄈㄨˊ,
一言為定,20,ㄧ |ㄧㄢˊ|ㄨㄟˊ|ㄉㄧㄥˋ,
一呼百應,20,ㄧ |ㄏㄨ |ㄅㄞˇ|ㄧㄥˋ,
一草一木,20,ㄧ |ㄘㄠˇ|ㄧ |ㄇㄨˋ,
三心二意,20,ㄙㄢ |ㄒㄧㄣ |ㄦˋ|ㄧˋ,
三番兩次,20,ㄙㄢ |ㄈㄢ |ㄌㄧㄤˇ|ㄘˋ,
四通八達,20,ㄙˋ|ㄊㄨㄥ |ㄅㄚ |ㄉㄚˊ,
六神無主,20,ㄌㄧㄡˋ|ㄕㄣˊ|ㄨˊ|ㄓㄨˇ,
七上八下,20,ㄑㄧ |ㄕㄤˋ|ㄅㄚ |ㄒㄧㄚˋ,
七手八腳,20,ㄑㄧ |ㄕㄡˇ|ㄅㄚ |ㄐㄧㄠˇ,
八仙過海,20,ㄅㄚ |ㄒㄧㄢ |ㄍㄨㄛˋ|ㄏㄞˇ,
九死一生,20,ㄐㄧㄡˇ|ㄙˇ|ㄧ |ㄕㄥ ,
十萬火急,20,ㄕˊ|ㄨㄢˋ|ㄏㄨㄛˇ|ㄐㄧˊ,
百發百中,20,ㄅㄞˇ|ㄈㄚ |ㄅㄞˇ|ㄓㄨㄥˋ,
百依百順,20,ㄅㄞˇ|ㄧ |ㄅㄞˇ|ㄕㄨㄣˋ,
千軍萬馬,20,ㄑㄧㄢ |ㄐㄩㄣ |ㄨㄢˋ|ㄇㄚˇ,
萬眾一心,20,ㄨㄢˋ|ㄓㄨㄥˋ|ㄧ |ㄒㄧㄣ ,
萬紫千紅,20,ㄨㄢˋ|ㄗˇ|ㄑㄧㄢ |ㄏㄨㄥˊ,
萬無一失,20,ㄨㄢˋ|ㄨˊ|ㄧ |ㄕ ,
萬象更新,20,ㄨㄢˋ|ㄒㄧㄤˋ|ㄍㄥ |ㄒㄧㄣ ,
半斤八兩,20,ㄅㄢˋ|ㄐㄧㄣ |ㄅㄚ |ㄌㄧㄤˇ,
不三不四,20,ㄅㄨˋ|ㄙㄢ |ㄅㄨˊ|ㄙˋ,
不慌不忙,20,ㄅㄨˋ|ㄏㄨㄤ |ㄅㄨˋ|ㄇㄤˊ,
不分彼此,20,ㄅㄨˋ|ㄈㄣ |ㄅㄧˇ|ㄘˇ,
不求甚解,20,ㄅㄨˋ|ㄑㄧㄡˊ|ㄕㄣˋ|ㄐㄧㄝˇ,
不恥下問,20,ㄅㄨˋ|ㄔˇ|ㄒㄧㄚˋ|ㄨㄣˋ,
不甘示弱,20,ㄅㄨˋ|ㄍㄢ |ㄕˋ|ㄖㄨㄛˋ,
大材小用,20,ㄉㄚˋ|ㄘㄞˊ|ㄒㄧㄠˇ|ㄩㄥˋ,
大張旗鼓,20,ㄉㄚˋ|ㄓㄤ |ㄑㄧˊ|ㄍㄨˇ,
大海撈針,20,ㄉㄚˋ|ㄏㄞˇ|ㄌㄠ |ㄓㄣ ,
大顯身手,20,ㄉㄚˋ|ㄒㄧㄢˇ|ㄕㄣ |ㄕㄡˇ,
大智若愚,20,ㄉㄚˋ|ㄓˋ|ㄖㄨㄛˋ|ㄩˊ,
小心謹慎,20,ㄒㄧㄠˇ|ㄒㄧㄣ |ㄐㄧㄣˇ|ㄕㄣˋ,
小巧玲瓏,20,ㄒㄧㄠˇ|ㄑㄧㄠˇ|ㄌㄧㄥˊ|ㄌㄨㄥˊ,
山窮水盡,20,ㄕㄢ |ㄑㄩㄥˊ|ㄕㄨㄟˇ|ㄐㄧㄣˋ,
山高水長,20,ㄕㄢ |ㄍㄠ |ㄕㄨㄟˇ|ㄔㄤˊ,
山明水秀,20,ㄕㄢ |ㄇㄧㄥˊ|ㄕㄨㄟˇ|ㄒㄧㄡˋ,
水火不容,20,ㄕㄨㄟˇ|ㄏㄨㄛˇ|ㄅㄨˋ|ㄖㄨㄥˊ,
火燒眉毛,20,ㄏㄨㄛˇ|ㄕㄠ |ㄇㄟˊ|ㄇㄠˊ,
風馳電掣,20,ㄈㄥ |ㄔˊ|ㄉㄧㄢˋ|ㄔㄜˋ,
風雨無阻,20,ㄈㄥ |ㄩˇ|ㄨˊ|ㄗㄨˇ,
雨過天青,20,ㄩˇ|ㄍㄨㄛˋ|ㄊㄧㄢ |ㄑㄧㄥ ,
冰雪聰明,20,ㄅㄧㄥ |ㄒㄩㄝˇ|ㄘㄨㄥ |ㄇㄧㄥˊ,
雪上加霜,20,ㄒㄩㄝˇ|ㄕㄤˋ|ㄐㄧㄚ |ㄕㄨㄤ ,
天真無邪,20,ㄊㄧㄢ |ㄓㄣ |ㄨˊ|ㄒㄧㄝˊ,
地大物博,20,ㄉㄧˋ|ㄉㄚˋ|ㄨˋ|ㄅㄛˊ,
人定勝天,20,ㄖㄣˊ|ㄉㄧㄥˋ|ㄕㄥˋ|ㄊㄧㄢ ,
人盡皆知,20,ㄖㄣˊ|ㄐㄧㄣˋ|ㄐㄧㄝ |ㄓ ,
心服口服,20,ㄒㄧㄣ |ㄈㄨˊ|ㄎㄡˇ|ㄈㄨˊ,
心直口快,20,ㄒㄧㄣ |ㄓˊ|ㄎㄡˇ|ㄎㄨㄞˋ,
心領神會,20,ㄒㄧㄣ |ㄌㄧㄥˇ|ㄕㄣˊ|ㄏㄨㄟˋ,
心急如焚,20,ㄒㄧㄣ |ㄐㄧˊ|ㄖㄨˊ|ㄈㄣˊ,
心心相印,20,ㄒㄧㄣ |ㄒㄧㄣ |ㄒㄧㄤ |ㄧㄣˋ,
手不釋卷,20,ㄕㄡˇ|ㄅㄨˊ|ㄕˋ|ㄐㄩㄢˋ,
目中無人,20,ㄇㄨˋ|ㄓㄨㄥ |ㄨˊ|ㄖㄣˊ,
目不識丁,20,ㄇㄨˋ|ㄅㄨˊ|ㄕˋ|ㄉㄧㄥ ,
口是心非,20,ㄎㄡˇ|ㄕˋ|ㄒㄧㄣ |ㄈㄟ ,
口若懸河,20,ㄎㄡˇ|ㄖㄨㄛˋ|ㄒㄩㄢˊ|ㄏㄜˊ,
耳聰目明,20,ㄦˇ|ㄘㄨㄥ |ㄇㄨˋ|ㄇㄧㄥˊ,
眉飛色舞,20,ㄇㄟˊ|ㄈㄟ |ㄙㄜˋ|ㄨˇ,
眉清目秀,20,ㄇㄟˊ|ㄑㄧㄥ |ㄇㄨˋ|ㄒㄧㄡˋ,
身臨其境,20,ㄕㄣ |ㄌㄧㄣˊ|ㄑㄧˊ|ㄐㄧㄥˋ,
足智多謀,20,ㄗㄨˊ|ㄓˋ|ㄉㄨㄛ |ㄇㄡˊ,
繪聲繪影,20,ㄏㄨㄟˋ|ㄕㄥ |ㄏㄨㄟˋ|ㄧㄥˇ,
自作聰明,20,ㄗˋ|ㄗㄨㄛˋ|ㄘㄨㄥ |ㄇㄧㄥˊ,
自作自受,20,ㄗˋ|ㄗㄨㄛ |ㄗˋ|ㄕㄡˋ,
自給自足,20,ㄗˋ|ㄐㄧˇ|ㄗˋ|ㄗㄨˊ,
自投羅網,20,ㄗˋ|ㄊㄡˊ|ㄌㄨㄛˊ|ㄨㄤˇ,
自力更生,20,ㄗˋ|ㄌㄧˋ|ㄍㄥ |ㄕㄥ ,
自強不息,20,ㄗˋ|ㄑㄧㄤˊ|ㄅㄨˋ|ㄒㄧˊ,
同甘共苦,20,ㄊㄨㄥˊ|ㄍㄢ |ㄍㄨㄥˋ|ㄎㄨˇ,
同舟共濟,20,ㄊㄨㄥˊ|ㄓㄡ |ㄍㄨㄥˋ|ㄐㄧˋ,
同病相憐,20,ㄊㄨㄥˊ|ㄅㄧㄥˋ|ㄒㄧㄤ |ㄌㄧㄢˊ,
朝氣蓬勃,20,ㄓㄠ |ㄑㄧˋ|ㄆㄥˊ|ㄅㄛˊ,
朝思暮想,20,ㄓㄠ |ㄙ |ㄇㄨˋ|ㄒㄧㄤˇ,
暮鼓晨鐘,20,ㄇㄨˋ|ㄍㄨˇ|ㄔㄣˊ|ㄓㄨㄥ ,
夜以繼日,20,ㄧㄝˋ|ㄧˇ|ㄐㄧˋ|ㄖˋ,
春暖花開,20,ㄔㄨㄣ |ㄋㄨㄢˇ|ㄏㄨㄚ |ㄎㄞ ,
春風得意,20,ㄔㄨㄣ |ㄈㄥ |ㄉㄜˊ|ㄧˋ,
秋高氣爽,20,ㄑㄧㄡ |ㄍㄠ |ㄑㄧˋ|ㄕㄨㄤˇ,
冬暖夏涼,20,ㄉㄨㄥ |ㄋㄨㄢˇ|ㄒㄧㄚˋ|ㄌㄧㄤˊ,
錦繡前程,20,ㄐㄧㄣˇ|ㄒㄧㄡˋ|ㄑㄧㄢˊ|ㄔㄥˊ,
前呼後擁,20,ㄑㄧㄢˊ|ㄏㄨ |ㄏㄡˋ|ㄩㄥˇ,
後顧之憂,20,ㄏㄡˋ|ㄍㄨˋ|ㄓ |ㄧㄡ ,
後患無窮,20,ㄏㄡˋ|ㄏㄨㄢˋ|ㄨˊ|ㄑㄩㄥˊ,
左顧右盼,20,ㄗㄨㄛˇ|ㄍㄨˋ|ㄧㄡˋ|ㄆㄢˋ,
上行下效,20,ㄕㄤˋ|ㄒㄧㄥˊ|ㄒㄧㄚˋ|ㄒㄧㄠˋ,
內憂外患,20,ㄋㄟˋ|ㄧㄡ |ㄨㄞˋ|ㄏㄨㄢˋ,
裡應外合,20,ㄌㄧˇ|ㄧㄥˋ|ㄨㄞˋ|ㄏㄜˊ,
高枕無憂,20,ㄍㄠ |ㄓㄣˇ|ㄨˊ|ㄧㄡ ,
高不可攀,20,ㄍㄠ |ㄅㄨˋ|ㄎㄜˇ|ㄆㄢ ,
低聲下氣,20,ㄉㄧ |ㄕㄥ |ㄒㄧㄚˋ|ㄑㄧˋ,
遠近馳名,20,ㄩㄢˇ|ㄐㄧㄣˋ|ㄔˊ|ㄇㄧㄥˊ,
重見天日,20,ㄔㄨㄥˊ|ㄐㄧㄢˋ|ㄊㄧㄢ |ㄖˋ,
重於泰山,20,ㄓㄨㄥˋ|ㄩˊ|ㄊㄞˋ|ㄕㄢ ,
苦盡甘來,20,ㄎㄨˇ|ㄐㄧㄣˋ|ㄍㄢ |ㄌㄞˊ,
樂極生悲,20,ㄌㄜˋ|ㄐㄧˊ|ㄕㄥ |ㄅㄟ ,
樂於助人,20,ㄌㄜˋ|ㄩˊ|ㄓㄨˋ|ㄖㄣˊ,
喜新厭舊,20,ㄒㄧˇ|ㄒㄧㄣ |ㄧㄢˋ|ㄐㄧㄡˋ,
笑裡藏刀,20,ㄒㄧㄠˋ|ㄌㄧˇ|ㄘㄤˊ|ㄉㄠ ,
怒髮衝冠,20,ㄋㄨˋ|ㄈㄚˇ|ㄔㄨㄥ |ㄍㄨㄢ ,
悲歡離合,20,ㄅㄟ |ㄏㄨㄢ |ㄌㄧˊ|ㄏㄜˊ,
驚弓之鳥,20,ㄐㄧㄥ |ㄍㄨㄥ |ㄓ |ㄋㄧㄠˇ,
膽大心細,20,ㄉㄢˇ|ㄉㄚˋ|ㄒㄧㄣ |ㄒㄧˋ,
智勇雙全,20,ㄓˋ|ㄩㄥˇ|ㄕㄨㄤ |ㄑㄩㄢˊ,
聰明絕頂,20,ㄘㄨㄥ |ㄇㄧㄥˊ|ㄐㄩㄝˊ|ㄉㄧㄥˇ,
勤儉持家,20,ㄑㄧㄣˊ|ㄐㄧㄢˇ|ㄔˊ|ㄐㄧㄚ ,
假公濟私,20,ㄐㄧㄚˇ|ㄍㄨㄥ |ㄐㄧˋ|ㄙ ,
虛張聲勢,20,ㄒㄩ |ㄓㄤ |ㄕㄥ |ㄕˋ,
名揚四海,20,ㄇㄧㄥˊ|ㄧㄤˊ|ㄙˋ|ㄏㄞˇ,
利令智昏,20,ㄌㄧˋ|ㄌㄧㄥˋ|ㄓˋ|ㄏㄨㄣ ,
害群之馬,20,ㄏㄞˋ|ㄑㄩㄣˊ|ㄓ |ㄇㄚˇ,
惡貫滿盈,20,ㄜˋ|ㄍㄨㄢˋ|ㄇㄢˇ|ㄧㄥˊ,
義不容辭,20,ㄧˋ|ㄅㄨˋ|ㄖㄨㄥˊ|ㄘˊ,
禮賢下士,20,ㄌㄧˇ|ㄒㄧㄢˊ|ㄒㄧㄚˋ|ㄕˋ,
信口開河,20,ㄒㄧㄣˋ|ㄎㄡˇ|ㄎㄞ |ㄏㄜˊ,
明爭暗鬥,20,ㄇㄧㄥˊ|ㄓㄥ |ㄢˋ|ㄉㄡˋ,
暗箭傷人,20,ㄢˋ|ㄐㄧㄢˋ|ㄕㄤ |ㄖㄣˊ,
古往今來,20,ㄍㄨˇ|ㄨㄤˇ|ㄐㄧㄣ |ㄌㄞˊ,
今非昔比,20,ㄐㄧㄣ |ㄈㄟ |ㄒㄧˊ|ㄅㄧˇ,
舊地重遊,20,ㄐㄧㄡˋ|ㄉㄧˋ|ㄔㄨㄥˊ|ㄧㄡˊ,
奇花異草,20,ㄑㄧˊ|ㄏㄨㄚ |ㄧˋ|ㄘㄠˇ,
妙不可言,20,ㄇㄧㄠˋ|ㄅㄨˋ|ㄎㄜˇ|ㄧㄢˊ,
巧言令色,20,ㄑㄧㄠˇ|ㄧㄢˊ|ㄌㄧㄥˋ|ㄙㄜˋ,
粗枝大葉,20,ㄘㄨ |ㄓ |ㄉㄚˋ|ㄧㄝˋ,
粗茶淡飯,20,ㄘㄨ |ㄔㄚˊ|ㄉㄢˋ|ㄈㄢˋ,
繁花似錦,20,ㄈㄢˊ|ㄏㄨㄚ |ㄙˋ|ㄐㄧㄣˇ,
整裝待發,20,ㄓㄥˇ|ㄓㄨㄤ |ㄉㄞˋ|ㄈㄚ ,
色彩繽紛,20,ㄙㄜˋ|ㄘㄞˇ|ㄅㄧㄣ |ㄈㄣ ,
美中不足,20,ㄇㄟˇ|ㄓㄨㄥ |ㄅㄨˋ|ㄗㄨˊ,
完美無缺,20,ㄨㄢˊ|ㄇㄟˇ|ㄨˊ|ㄑㄩㄝ ,
醜態百出,20,ㄔㄡˇ|ㄊㄞˋ|ㄅㄞˇ|ㄔㄨ ,
強詞奪理,20,ㄑㄧㄤˇ|ㄘˊ|ㄉㄨㄛˊ|ㄌㄧˇ,
弱不禁風,20,ㄖㄨㄛˋ|ㄅㄨˋ|ㄐㄧㄣ |ㄈㄥ ,
百貨公司,19,ㄅㄞˇ|ㄏㄨㄛˋ|ㄍㄨㄥ |ㄙ ,department store
亂七八糟,19,ㄌㄨㄢˋ|ㄑㄧ |ㄅㄚ |ㄗㄠ ,chaotic
大吃一驚,18,ㄉㄚˋ|ㄔ |ㄧ |ㄐㄧㄥ ,to have a surprise
與眾不同,18,ㄩˇ|ㄓㄨㄥˋ|ㄅㄨˋ|ㄊㄨㄥˊ,to stand out from the
自古以來,18,ㄗˋ|ㄍㄨˇ|ㄧˇ|ㄌㄞˊ,since ancient times
前所未有,18,ㄑㄧㄢˊ|ㄙㄨㄛˇ|ㄨㄟˋ|ㄧㄡˇ,unprecedented
不知所措,17,ㄅㄨˋ|ㄓ |ㄙㄨㄛˇ|ㄘㄨㄛˋ,not knowing what to do
家家戶戶,16,ㄐㄧㄚ |ㄐㄧㄚ |ㄏㄨˋ|ㄏㄨˋ,each and every family
無可奈何,16,ㄨˊ|ㄎㄜˇ|ㄋㄞˋ|ㄏㄜˊ,have no way out
一般而言,15,ㄧ |ㄅㄚ |ㄋㄦˊ|ㄧㄢˊ,generally speaking
不以為然,15,ㄅㄨˋ|ㄧˇ|ㄨㄟˊ|ㄖㄢˊ,to object
久而久之,15,ㄐㄧㄡˇ|ㄦˊ|ㄐㄧㄡˇ|ㄓ ,over time
突如其來,15,ㄊㄨˊ|ㄖㄨˊ|ㄑㄧˊ|ㄌㄞˊ,to arise abruptly
意想不到,15,ㄧˋ|ㄒㄧㄤˇ|ㄅㄨˋ|ㄉㄠˋ,unexpected
自言自語,15,ㄗˋ|ㄧㄢˊ|ㄗˋ|ㄩˇ,to talk to oneself
成千上萬,14,ㄔㄥˊ|ㄑㄧㄢ |ㄕㄤˋ|ㄨㄢˋ,untold numbers
恍然大悟,14,ㄏㄨㄤˇ|ㄖㄢˊ|ㄉㄚˋ|ㄨˋ,to suddenly realize
一無所知,14,ㄧ |ㄨˊ|ㄙㄨㄛˇ|ㄓ ,completely ignorant
身體力行,14,ㄕㄣ |ㄊㄧˇ|ㄌㄧˋ|ㄒㄧㄥˊ,to practice what one
一天到晚,13,ㄧ |ㄊㄧㄢ |ㄉㄠˋ|ㄨㄢˇ,all day long
原來如此,13,ㄩㄢˊ|ㄌㄞˊ|ㄖㄨˊ|ㄘˇ,
不由自主,13,ㄅㄨˋ|ㄧㄡˊ|ㄗˋ|ㄓㄨˇ,can't help
無能為力,13,ㄨˊ|ㄋㄥˊ|ㄨㄟˊ|ㄌㄧˋ,impotent
新陳代謝,13,ㄒㄧㄣ |ㄔㄣˊ|ㄉㄞˋ|ㄒㄧㄝˋ,metabolism
自由自在,13,ㄗˋ|ㄧㄡˊ|ㄗˋ|ㄗㄞˋ,free and easy
全力以赴,13,ㄑㄩㄢˊ|ㄌㄧˋ|ㄧˇ|ㄈㄨˋ,to do at all costs
舉足輕重,12,ㄐㄩˇ|ㄗㄨˊ|ㄑㄧㄥ |ㄓㄨㄥˋ,influential
束手無策,12,ㄕㄨˋ|ㄕㄡˇ|ㄨˊ|ㄘㄜˋ,lit. to have one's
四面八方,12,ㄙˋ|ㄇㄧㄢˋ|ㄅㄚ |ㄈㄤ ,in all directions
所作所為,12,ㄙㄨㄛˇ|ㄗㄨㄛˋ|ㄙㄨㄛˇ|ㄨㄟˊ,one's conduct and deeds
微不足道,12,ㄨㄟˊ|ㄅㄨˋ|ㄗㄨˊ|ㄉㄠˋ,negligible
源源不絕,12,ㄩㄢˊ|ㄩㄢˊ|ㄅㄨˋ|ㄐㄩㄝˊ,
中產階級,12,ㄓㄨㄥ |ㄔㄢˇ|ㄐㄧㄝ |ㄐㄧˊ,middle class
密密麻麻,12,ㄇㄧˋ|ㄇㄧˋ|ㄇㄚˊ|ㄇㄚˊ,densely packed
出乎意料,11,ㄔㄨ |ㄏㄨ |ㄧˋ|ㄌㄧㄠˋ,beyond expectation
難以置信,11,ㄋㄢˊ|ㄧˇ|ㄓˋ|ㄒㄧㄣˋ,hard to believe
全神貫注,11,ㄑㄩㄢˊ|ㄕㄣˊ|ㄍㄨㄢˋ|ㄓㄨˋ,with rapt attention
文藝復興,11,ㄨㄣˊ|ㄧˋ|ㄈㄨˋ|ㄒㄧㄥ ,the Renaissance
引人注目,11,ㄧㄣˇ|ㄖㄣˊ|ㄓㄨˋ|ㄇㄨˋ,to attract attention
猶豫不決,11,ㄧㄡˊ|ㄩˋ|ㄅㄨˋ|ㄐㄩㄝˊ,hesitancy
與生俱來,11,ㄩˇ|ㄕㄥ |ㄐㄩˋ|ㄌㄞˊ,inherent
感同身受,11,ㄍㄢˇ|ㄊㄨㄥˊ|ㄕㄣ |ㄕㄡˋ,to sympathize
顧名思義,11,ㄍㄨˋ|ㄇㄧㄥˊ|ㄙ |ㄧˋ,as the name implies
天經地義,11,ㄊㄧㄢ |ㄐㄧㄥ |ㄉㄧˋ|ㄧˋ,fig. right and proper
一技之長,11,ㄧ |ㄐㄧˋ|ㄓ |ㄔㄤˊ,proficiency in a
戰戰兢兢,11,ㄓㄢˋ|ㄓㄢˋ|ㄐㄧㄥ |ㄐㄧㄥ ,trembling with fear
大街小巷,10,ㄉㄚˋ|ㄐㄧㄝ |ㄒㄧㄠˇ|ㄒㄧㄤˋ,everywhere in the city
各行各業,10,ㄍㄜˋ|ㄏㄤˊ|ㄍㄜˋ|ㄧㄝˋ,every trade
目瞪口呆,10,ㄇㄨˋ|ㄉㄥˋ|ㄎㄡˇ|ㄉㄞ ,dumbstruck
取而代之,10,ㄑㄩˇ|ㄦˊ|ㄉㄞˋ|ㄓ ,to replace
通貨膨脹,10,ㄊㄨㄥ |ㄏㄨㄛˋ|ㄆㄥˊ|ㄓㄤˋ,inflation
心甘情願,10,ㄒㄧㄣ |ㄍㄢ |ㄑㄧㄥˊ|ㄩㄢˋ,delighted to
一心一意,10,ㄧ |ㄒㄧㄣ |ㄧ |ㄧˋ,single-minded
自動自發,10,ㄗˋ|ㄉㄨㄥˋ|ㄗˋ|ㄈㄚ ,on one's own initiative
層出不窮,10,ㄘㄥˊ|ㄔㄨ |ㄅㄨˋ|ㄑㄩㄥˊ,more and more emerge
錯綜複雜,10,ㄘㄨㄛˋ|ㄗㄨㄥˋ|ㄈㄨˋ|ㄗㄚˊ,tangled and complicated
大功告成,10,ㄉㄚˋ|ㄍㄨㄥ |ㄍㄠˋ|ㄔㄥˊ,successfully
土生土長,10,ㄊㄨˇ|ㄕㄥ |ㄊㄨˇ|ㄓㄤˇ,locally born and bred
志同道合,10,ㄓˋ|ㄊㄨㄥˊ|ㄉㄠˋ|ㄏㄜˊ,like-minded
十字路口,9,ㄕˊ|ㄗˋ|ㄌㄨˋ|ㄎㄡˇ,crossroads
高爾夫球,9,ㄍㄠ |ㄦˇ|ㄈㄨ |ㄑㄧㄡˊ,golf
一清二楚,9,ㄧ |ㄑㄧㄣ |ㄍㄦˋ|ㄔㄨˇ,to be very clear about
不切實際,9,ㄅㄨˋ|ㄑㄧㄝˋ|ㄕˊ|ㄐㄧˋ,unrealistic
告一段落,9,ㄍㄠˋ|ㄧ |ㄉㄨㄢˋ|ㄌㄨㄛˋ,to come to the end of
或多或少,9,ㄏㄨㄛˋ|ㄉㄨㄛ |ㄏㄨㄛˋ|ㄕㄠˇ,more or less
可想而知,9,ㄎㄜˇ|ㄒㄧㄢˇ|ㄍㄦˊ|ㄓ ,it is obvious that...
密不可分,9,ㄇㄧˋ|ㄅㄨˋ|ㄎㄜˇ|ㄈㄣ ,inextricably linked
喃喃自語,9,ㄋㄢˊ|ㄋㄢˊ|ㄗˋ|ㄩˇ,to mumble to oneself
派上用場,9,ㄆㄞˋ|ㄕㄤˋ|ㄩㄥˋ|ㄔㄤˊ,to put to good use
千辛萬苦,9,ㄑㄧㄢ |ㄒㄧㄣ |ㄨㄢˋ|ㄎㄨˇ,with difficulty
若有所思,9,ㄖㄨㄛˋ|ㄧㄡˇ|ㄙㄨㄛˇ|ㄙ ,looking pensive
滔滔不絕,9,ㄊㄠ |ㄊㄠ |ㄅㄨˋ|ㄐㄩㄝˊ,unceasing torrent
無關緊要,9,ㄨˊ|ㄍㄨㄢ |ㄐㄧㄣˇ|ㄧㄠˋ,indifferent
無所不在,9,ㄨˊ|ㄙㄨㄛˇ|ㄅㄨˋ|ㄗㄞˋ,omnipresent
顯而易見,9,ㄒㄧㄚˇ|ㄋㄦˊ|ㄧˋ|ㄐㄧㄢˋ,obviously
心不在焉,9,ㄒㄧㄣ |ㄅㄨˋ|ㄗㄞˋ|ㄧㄢ ,absent-minded
心滿意足,9,ㄒㄧㄣ |ㄇㄢˇ|ㄧˋ|ㄗㄨˊ,perfectly contented
興高采烈,9,ㄒㄧㄥˋ|ㄍㄠ |ㄘㄞˇ|ㄌㄧㄝˋ,happy and excited
一舉一動,9,ㄧ |ㄐㄩˇ|ㄧ |ㄉㄨㄥˋ,every movement
一無所有,9,ㄧ |ㄨˊ|ㄙㄨㄛˇ|ㄧㄡˇ,utterly lacking
不可開交,9,ㄅㄨˋ|ㄎㄜˇ|ㄎㄞ |ㄐㄧㄠ ,to be awfully
動彈不得,9,ㄉㄨㄥˋ|ㄊㄢˊ|ㄅㄨˋ|ㄉㄜˊ,to be unable to move a
發揚光大,9,ㄈㄚ |ㄧㄤˊ|ㄍㄨㄤ |ㄉㄚˋ,to develop and promote
高高在上,9,ㄍㄠ |ㄍㄠ |ㄗㄞˋ|ㄕㄤˋ,set up on high
揮之不去,9,ㄏㄨㄟ |ㄓ |ㄅㄨˋ|ㄑㄩˋ,impossible to get rid of
腳踏實地,9,ㄐㄧㄠˇ|ㄊㄚˋ|ㄕˊ|ㄉㄧˋ,to have one's feet
靈機一動,9,ㄌㄧㄥˊ|ㄐㄧ |ㄧ |ㄉㄨㄥˋ,a bright idea suddenly
難能可貴,9,ㄋㄢˊ|ㄋㄥˊ|ㄎㄜˇ|ㄍㄨㄟˋ,rare and precious
潛移默化,9,ㄑㄧㄢˊ|ㄧˊ|ㄇㄛˋ|ㄏㄨㄚˋ,to influence secretly
鍥而不捨,9,ㄑㄧㄝˋ|ㄦˊ|ㄅㄨˋ|ㄕㄜˇ,to chisel away at sth
日復一日,9,ㄖˋ|ㄈㄨˋ|ㄧ |ㄖˋ,day after day
同心協力,9,ㄊㄨㄥˊ|ㄒㄧㄣ |ㄒㄧㄝˊ|ㄌㄧˋ,to pull together
相輔相成,9,ㄒㄧㄤ |ㄈㄨˇ|ㄒㄧㄤ |ㄔㄥˊ,to complement one
搖身一變,9,ㄧㄠˊ|ㄕㄣ |ㄧ |ㄅㄧㄢˋ,to change shape in a
憂心忡忡,9,ㄧㄡ |ㄒㄧㄣ |ㄔㄨㄥ |ㄔㄨㄥ ,deeply worried and
有朝一日,9,ㄧㄡˇ|ㄓㄠ |ㄧ |ㄖˋ,one day
終其一生,9,ㄓㄨㄥ |ㄑㄧˊ|ㄧ |ㄕㄥ ,
蛛絲馬跡,9,ㄓㄨ |ㄙ |ㄇㄚˇ|ㄐㄧ ,tiny hints
左鄰右舍,9,ㄗㄨㄛˇ|ㄌㄧㄣˊ|ㄧㄡˋ|ㄕㄜˋ,neighbors
大排長龍,8,ㄉㄚˋ|ㄆㄞˊ|ㄔㄤˊ|ㄌㄨㄥˊ,to form a long queue
五花八門,8,ㄨˇ|ㄏㄨㄚ |ㄅㄚ |ㄇㄣˊ,myriad
五顏六色,8,ㄨˇ|ㄧㄢˊ|ㄌㄧㄡˋ|ㄙㄜˋ,multicolored
不約而同,8,ㄅㄨˋ|ㄩㄝ |ㄦˊ|ㄊㄨㄥˊ,all  of them
大驚小怪,8,ㄉㄚˋ|ㄐㄧㄥ |ㄒㄧㄠˇ|ㄍㄨㄞˋ,to make a fuss about
斷斷續續,8,ㄉㄨㄢˋ|ㄉㄨㄢˋ|ㄒㄩˋ|ㄒㄩˋ,intermittent
胡說八道,8,ㄏㄨˊ|ㄕㄨㄛ |ㄅㄚ |ㄉㄠˋ,to talk rubbish
接二連三,8,ㄐㄧㄝ |ㄦˋ|ㄌㄧㄢˊ|ㄙㄢ ,one after another
閃閃發光,8,ㄕㄢˇ|ㄕㄢˇ|ㄈㄚ |ㄍㄨㄤ ,
視而不見,8,ㄕˋ|ㄦˊ|ㄅㄨˋ|ㄐㄧㄢˋ,to turn a blind eye to
隨心所欲,8,ㄙㄨㄟˊ|ㄒㄧㄣ |ㄙㄨㄛˇ|ㄩˋ,to do as one pleases
脫口而出,8,ㄊㄨㄛ |ㄎㄡˇ|ㄦˊ|ㄔㄨ ,to blurt out
無家可歸,8,ㄨˊ|ㄐㄧㄚ |ㄎㄜˇ|ㄍㄨㄟ ,homeless
無時無刻,8,ㄨˊ|ㄕˊ|ㄨˊ|ㄎㄜˋ,at no time
無所事事,8,ㄨˊ|ㄙㄨㄛˇ|ㄕˋ|ㄕˋ,to have nothing to do
挨家挨戶,8,ㄞ |ㄐㄧㄚ |ㄞ |ㄏㄨˋ,to go from house to
安身立命,8,ㄢ |ㄕㄣ |ㄌㄧˋ|ㄇㄧㄥˋ,to settle down and
百科全書,8,ㄅㄞˇ|ㄎㄜ |ㄑㄩㄢˊ|ㄕㄨ ,encyclopedia
不遺餘力,8,ㄅㄨˋ|ㄧˊ|ㄩˊ|ㄌㄧˋ,to do one's utmost
長途跋涉,8,ㄔㄤˊ|ㄊㄨˊ|ㄅㄚˊ|ㄕㄜˋ,long and difficult trek
垂頭喪氣,8,ㄔㄨㄟˊ|ㄊㄡˊ|ㄙㄤˋ|ㄑㄧˋ,dejected
措手不及,8,ㄘㄨㄛˋ|ㄕㄡˇ|ㄅㄨˋ|ㄐㄧˊ,caught unprepared
當務之急,8,ㄉㄤ |ㄨˋ|ㄓ |ㄐㄧˊ,top priority job
掉以輕心,8,ㄉㄧㄠˋ|ㄧˇ|ㄑㄧㄥ |ㄒㄧㄣ ,to treat sth lightly
耳熟能詳,8,ㄦˇ|ㄕㄨˊ|ㄋㄥˊ|ㄒㄧㄤˊ,what's frequently
風調雨順,8,ㄈㄥ |ㄊㄧㄠˊ|ㄩˇ|ㄕㄨㄣˋ,favorable weather
格格不入,8,ㄍㄜˊ|ㄍㄜˊ|ㄅㄨˋ|ㄖㄨˋ,inharmonious
岌岌可危,8,ㄐㄧˊ|ㄐㄧˊ|ㄎㄜˇ|ㄨㄟˊ,imminent danger
驚慌失措,8,ㄐㄧㄥ |ㄏㄨㄤ |ㄕ |ㄘㄨㄛˋ,to lose one's head out
狼吞虎嚥,8,ㄌㄤˊ|ㄊㄨㄣ |ㄏㄨˇ|ㄧㄢˋ,to devour ravenously
絡繹不絕,8,ㄌㄨㄛˋ|ㄧˋ|ㄅㄨˋ|ㄐㄩㄝˊ,continuously
天災人禍,8,ㄊㄧㄢ |ㄗㄞ |ㄖㄣˊ|ㄏㄨㄛˋ,natural calamities and
挺身而出,8,ㄊㄧㄥˇ|ㄕㄜ |ㄋㄦˊ|ㄔㄨ ,to step forward bravely
歇斯底里,8,ㄒㄧㄝ |ㄙ |ㄉㄧˇ|ㄌㄧˇ,hysteria
心路歷程,8,ㄒㄧㄣ |ㄌㄨˋ|ㄌㄧˋ|ㄔㄥˊ,
硬著頭皮,8,ㄧㄥˋ|ㄓㄜ˙|ㄊㄡˊ|ㄆㄧˊ,to summon up courage
出人頭地,7,ㄔㄨ |ㄖㄣˊ|ㄊㄡˊ|ㄉㄧˋ,to excel
堆積如山,7,ㄉㄨㄟ |ㄐㄧ |ㄖㄨˊ|ㄕㄢ ,a mountain of
胡思亂想,7,ㄏㄨˊ|ㄙ |ㄌㄨㄢˋ|ㄒㄧㄤˇ,to indulge in flights
津津有味,7,ㄐㄧㄣ |ㄐㄧㄣ |ㄧㄡˇ|ㄨㄟˋ,with keen interest
悶悶不樂,7,ㄇㄣˋ|ㄇㄣˋ|ㄅㄨˋ|ㄌㄜˋ,depressed
念念不忘,7,ㄋㄧㄢˋ|ㄋㄧㄢˋ|ㄅㄨˋ|ㄨㄤˋ,to keep in mind
輕而易舉,7,ㄑㄧㄣ |ㄍㄦˊ|ㄧˋ|ㄐㄩˇ,easy
三更半夜,7,ㄙㄢ |ㄍㄥ |ㄅㄢˋ|ㄧㄝˋ,very late at night
以身作則,7,ㄧˇ|ㄕㄣ |ㄗㄨㄛˋ|ㄗㄜˊ,to set an example
自以為是,7,ㄗˋ|ㄧˇ|ㄨㄟˊ|ㄕˋ,to be opinionated
按部就班,7,ㄢˋ|ㄅㄨˋ|ㄐㄧㄡˋ|ㄅㄢ ,to follow the
不厭其煩,7,ㄅㄨˋ|ㄧㄢˋ|ㄑㄧˊ|ㄈㄢˊ,to take great pains
長生不老,7,ㄔㄤˊ|ㄕㄥ |ㄅㄨˋ|ㄌㄠˇ,immortality
愁眉苦臉,7,ㄔㄡˊ|ㄇㄟˊ|ㄎㄨˇ|ㄌㄧㄢˇ,to look anxious
跌跌撞撞,7,ㄉㄧㄝˊ|ㄉㄧㄝˊ|ㄓㄨㄤˋ|ㄓㄨㄤˋ,to stagger along
二話不說,7,ㄦˋ|ㄏㄨㄚˋ|ㄅㄨˋ|ㄕㄨㄛ ,without demur
發號施令,7,ㄈㄚ |ㄏㄠˋ|ㄕ |ㄌㄧㄥˋ,to boss people around
根深蒂固,7,ㄍㄣ |ㄕㄣ |ㄉㄧˋ|ㄍㄨˋ,deep-rooted
浩浩蕩蕩,7,ㄏㄠˋ|ㄏㄠˋ|ㄉㄤˋ|ㄉㄤˋ,grandiose
環環相扣,7,ㄏㄨㄢˊ|ㄏㄨㄢˊ|ㄒㄧㄤ |ㄎㄡˋ,interlocked
記憶猶新,7,ㄐㄧˋ|ㄧˋ|ㄧㄡˊ|ㄒㄧㄣ ,to remain fresh in
家常便飯,7,ㄐㄧㄚ |ㄔㄤˊ|ㄅㄧㄢˋ|ㄈㄢˋ,simple home-style meal
家喻戶曉,7,ㄐㄧㄚ |ㄩˋ|ㄏㄨˋ|ㄒㄧㄠˇ,understood by everyone
絞盡腦汁,7,ㄐㄧㄠˇ|ㄐㄧㄣˋ|ㄋㄠˇ|ㄓ ,to rack one's brains
侃侃而談,7,ㄎㄢˇ|ㄎㄚˇ|ㄋㄦˊ|ㄊㄢˊ,to speak frankly with
來龍去脈,7,ㄌㄞˊ|ㄌㄨㄥˊ|ㄑㄩˋ|ㄇㄛˋ,causes and effects
離鄉背井,7,ㄌㄧˊ|ㄒㄧㄤ |ㄅㄟˋ|ㄐㄧㄥˇ,to leave one's homeplace
理直氣壯,7,ㄌㄧˇ|ㄓˊ|ㄑㄧˋ|ㄓㄨㄤˋ,just and forceful
淋漓盡致,7,ㄌㄧㄣˊ|ㄌㄧˊ|ㄐㄧㄣˋ|ㄓˋ,in great detail
漫不經心,7,ㄇㄢˋ|ㄅㄨˋ|ㄐㄧㄥ |ㄒㄧㄣ ,careless
毛骨悚然,7,ㄇㄠˊ|ㄍㄨˇ|ㄙㄨㄥˇ|ㄖㄢˊ,to have one's hair
每況愈下,7,ㄇㄟˇ|ㄎㄨㄤˋ|ㄩˋ|ㄒㄧㄚˋ,to steadily deteriorate
沒完沒了,7,ㄇㄟˊ|ㄨㄢˊ|ㄇㄟˊ|ㄌㄧㄠˇ,without end
起死回生,7,ㄑㄧˇ|ㄙˇ|ㄏㄨㄟˊ|ㄕㄥ ,to rise from the dead
千里迢迢,7,ㄑㄧㄢ |ㄌㄧˇ|ㄊㄧㄠˊ|ㄊㄧㄠˊ,from distant parts
情不自禁,7,ㄑㄧㄥˊ|ㄅㄨˋ|ㄗˋ|ㄐㄧㄣ ,cannot refrain from
輕描淡寫,7,ㄑㄧㄥ |ㄇㄧㄠˊ|ㄉㄢˋ|ㄒㄧㄝˇ,to downplay
深思熟慮,7,ㄕㄣ |ㄙ |ㄕㄡˊ|ㄌㄩˋ,mature reflection
生生不息,7,ㄕㄥ |ㄕㄥ |ㄅㄨˋ|ㄒㄧˊ,to grow and multiply
史無前例,7,ㄕˇ|ㄨˊ|ㄑㄧㄢˊ|ㄌㄧˋ,unprecedented in history
嘆為觀止,7,ㄊㄢˋ|ㄨㄟˊ|ㄍㄨㄢ |ㄓˇ,to gasp in amazement
提心吊膽,7,ㄊㄧˊ|ㄒㄧㄣ |ㄉㄧㄠˋ|ㄉㄢˇ,to be very scared and
天馬行空,7,ㄊㄧㄢ |ㄇㄚˇ|ㄒㄧㄥˊ|ㄎㄨㄥ ,like a heavenly steed
徒勞無功,7,ㄊㄨˊ|ㄌㄠˊ|ㄨˊ|ㄍㄨㄥ ,to work to no avail
脫穎而出,7,ㄊㄨㄛ |ㄧㄣˇ|ㄍㄦˊ|ㄔㄨ ,to reveal one's talent
文武百官,7,ㄨㄣˊ|ㄨˇ|ㄅㄞˇ|ㄍㄨㄢ ,civil and military
無動於衷,7,ㄨˊ|ㄉㄨㄥˋ|ㄩˊ|ㄓㄨㄥ ,aloof
相提並論,7,ㄒㄧㄤ |ㄊㄧˊ|ㄅㄧㄥˋ|ㄌㄨㄣˋ,to place on a par with
形形色色,7,ㄒㄧㄥˊ|ㄒㄧㄥˊ|ㄙㄜˋ|ㄙㄜˋ,all kinds of
眼花撩亂,7,ㄧㄢˇ|ㄏㄨㄚ |ㄌㄧㄠˊ|ㄌㄨㄢˋ,
咬牙切齒,7,ㄧㄠˇ|ㄧㄚˊ|ㄑㄧㄝˋ|ㄔˇ,to gnash one's teeth
一成不變,7,ㄧ |ㄔㄥˊ|ㄅㄨˋ|ㄅㄧㄢˋ,immutable
一視同仁,7,ㄧ |ㄕˋ|ㄊㄨㄥˊ|ㄖㄣˊ,to treat everyone
一望無際,7,ㄧ |ㄨㄤˋ|ㄨˊ|ㄐㄧˋ,as far as the eye can
引人入勝,7,ㄧㄣˇ|ㄖㄣˊ|ㄖㄨˋ|ㄕㄥˋ,to enchant
勇往直前,7,ㄩㄥˇ|ㄨㄤˇ|ㄓˊ|ㄑㄧㄢˊ,to advance bravely
有生之年,7,ㄧㄡˇ|ㄕㄥ |ㄓ |ㄋㄧㄢˊ,
眾所周知,7,ㄓㄨㄥˋ|ㄙㄨㄛˇ|ㄓㄡ |ㄓ ,as everyone knows
自告奮勇,7,ㄗˋ|ㄍㄠˋ|ㄈㄣˋ|ㄩㄥˇ,to volunteer for
十全十美,6,ㄕˊ|ㄑㄩㄢˊ|ㄕˊ|ㄇㄟˇ,complete and beautiful
半信半疑,6,ㄅㄢˋ|ㄒㄧㄣˋ|ㄅㄢˋ|ㄧˊ,half doubting
不折不扣,6,ㄅㄨˋ|ㄓㄜˊ|ㄅㄨˋ|ㄎㄡˋ,a hundred percent
大開眼界,6,ㄉㄚˋ|ㄎㄞ |ㄧㄢˇ|ㄐㄧㄝˋ,
多采多姿,6,ㄉㄨㄛ |ㄘㄞˇ|ㄉㄨㄛ |ㄗ ,
滿頭大汗,6,ㄇㄢˇ|ㄊㄡˊ|ㄉㄚˋ|ㄏㄢˋ,brow beaded with sweat
目不轉睛,6,ㄇㄨˋ|ㄅㄨˋ|ㄓㄨㄢˇ|ㄐㄧㄥ ,to gaze steadily
恰到好處,6,ㄑㄧㄚˋ|ㄉㄠˋ|ㄏㄠˇ|ㄔㄨˋ,it's just perfect
上上下下,6,ㄕㄤˋ|ㄕㄤˋ|ㄒㄧㄚˋ|ㄒㄧㄚˋ,
喜怒哀樂,6,ㄒㄧˇ|ㄋㄨˋ|ㄞ |ㄌㄜˋ,anger 憤怒|愤怒
異口同聲,6,ㄧˋ|ㄎㄡˇ|ㄊㄨㄥˊ|ㄕㄥ ,different mouths
一五一十,6,ㄧ |ㄨˇ|ㄧ |ㄕˊ,lit. count by fives
安居樂業,6,ㄢ |ㄐㄩ |ㄌㄜˋ|ㄧㄝˋ,to live in peace and
半途而廢,6,ㄅㄢˋ|ㄊㄨˊ|ㄦˊ|ㄈㄟˋ,to give up halfway
背道而馳,6,ㄅㄟˋ|ㄉㄠˋ|ㄦˊ|ㄔˊ,to run counter to
比比皆是,6,ㄅㄧˋ|ㄅㄧˋ|ㄐㄧㄝ |ㄕˋ,can be found everywhere
變本加厲,6,ㄅㄧㄢˋ|ㄅㄣˇ|ㄐㄧㄚ |ㄌㄧˋ,to become more intense
不謀而合,6,ㄅㄨˋ|ㄇㄡˊ|ㄦˊ|ㄏㄜˊ,to agree without prior
不屈不撓,6,ㄅㄨˋ|ㄑㄩ |ㄅㄨˋ|ㄋㄠˊ,unyielding
不勝枚舉,6,ㄅㄨˋ|ㄕㄥ |ㄇㄟˊ|ㄐㄩˇ,too numerous to
不擇手段,6,ㄅㄨˋ|ㄗㄜˊ|ㄕㄡˇ|ㄉㄨㄢˋ,by fair means or foul
嗤之以鼻,6,ㄔ |ㄓ |ㄧˇ|ㄅㄧˊ,to snort disdainfully
傳宗接代,6,ㄔㄨㄢˊ|ㄗㄨㄥ |ㄐㄧㄝ |ㄉㄞˋ,to carry on one's
此起彼落,6,ㄘˇ|ㄑㄧˇ|ㄅㄧˇ|ㄌㄨㄛˋ,repeating continuously
大發雷霆,6,ㄉㄚˋ|ㄈㄚ |ㄌㄟˊ|ㄊㄧㄥˊ,to be furious
得意洋洋,6,ㄉㄜˊ|ㄧˋ|ㄧㄤˊ|ㄧㄤˊ,joyfully satisfied
點點滴滴,6,ㄉㄧㄢˇ|ㄉㄧㄢˇ|ㄉㄧ |ㄉㄧ ,bit by bit
對症下藥,6,ㄉㄨㄟˋ|ㄓㄥˋ|ㄒㄧㄚˋ|ㄧㄠˋ,lit. to prescribe the
咄咄逼人,6,ㄉㄨㄛˋ|ㄉㄨㄛˋ|ㄅㄧ |ㄖㄣˊ,overbearing
非比尋常,6,ㄈㄟ |ㄅㄧˇ|ㄒㄩㄣˊ|ㄔㄤˊ,
匪夷所思,6,ㄈㄟˇ|ㄧˊ|ㄙㄨㄛˇ|ㄙ ,unimaginable
分工合作,6,ㄈㄣ |ㄍㄨㄥ |ㄏㄜˊ|ㄗㄨㄛˋ,
汗流浹背,6,ㄏㄢˋ|ㄌㄧㄡˊ|ㄐㄧㄚˊ|ㄅㄟˋ,to sweat profusely
合而為一,6,ㄏㄜˊ|ㄦˊ|ㄨㄟˊ|ㄧ ,to merge together
何去何從,6,ㄏㄜˊ|ㄑㄩˋ|ㄏㄜˊ|ㄘㄨㄥˊ,what course to follow
轟轟烈烈,6,ㄏㄨㄥ |ㄏㄨㄥ |ㄌㄧㄝˋ|ㄌㄧㄝˋ,strong
斤斤計較,6,ㄐㄧㄣ |ㄐㄧㄣ |ㄐㄧˋ|ㄐㄧㄠˋ,to split hairs
津津樂道,6,ㄐㄧㄣ |ㄐㄧㄣ |ㄌㄜˋ|ㄉㄠˋ,to discuss sth
筋疲力竭,6,ㄐㄧㄣ |ㄆㄧˊ|ㄌㄧˋ|ㄐㄧㄝˊ,
兢兢業業,6,ㄐㄧㄥ |ㄐㄧㄥ |ㄧㄝˋ|ㄧㄝˋ,conscientious
經年累月,6,ㄐㄧㄥ |ㄋㄧㄢˊ|ㄌㄟˇ|ㄩㄝˋ,for years
井然有序,6,ㄐㄧㄥˇ|ㄖㄢˊ|ㄧㄡˇ|ㄒㄩˋ,neat and tidy
驚心動魄,6,ㄐㄧㄥ |ㄒㄧㄣ |ㄉㄨㄥˋ|ㄆㄛˋ,heart-stopping
聚精會神,6,ㄐㄩˋ|ㄐㄧㄥ |ㄏㄨㄟˋ|ㄕㄣˊ,to concentrate one's
鉅細靡遺,6,ㄐㄩˋ|ㄒㄧˋ|ㄇㄧˇ|ㄧˊ,
苦不堪言,6,ㄎㄨˇ|ㄅㄨˋ|ㄎㄢ |ㄧㄢˊ,indescribably painful
瞭若指掌,6,ㄌㄧㄠˇ|ㄖㄨㄛˋ|ㄓˇ|ㄓㄤˇ,
馬不停蹄,6,ㄇㄚˇ|ㄅㄨˋ|ㄊㄧㄥˊ|ㄊㄧˊ,unrelenting
夢寐以求,6,ㄇㄥˋ|ㄇㄟˋ|ㄧˇ|ㄑㄧㄡˊ,to yearn for sth even
名副其實,6,ㄇㄧㄥˊ|ㄈㄨˋ|ㄑㄧˊ|ㄕˊ,not just in name only
名列前茅,6,ㄇㄧㄥˊ|ㄌㄧㄝˋ|ㄑㄧㄢˊ|ㄇㄠˊ,to rank among the best
耐人尋味,6,ㄋㄞˋ|ㄖㄣˊ|ㄒㄩㄣˊ|ㄨㄟˋ,thought-provoking
南轅北轍,6,ㄋㄢˊ|ㄩㄢˊ|ㄅㄟˇ|ㄔㄜˋ,to act in a way that
怒氣沖沖,6,ㄋㄨˋ|ㄑㄧˋ|ㄔㄨㄥ |ㄔㄨㄥ ,spitting anger
千方百計,6,ㄑㄧㄢ |ㄈㄤ |ㄅㄞˇ|ㄐㄧˋ,lit. thousand ways
日積月累,6,ㄖˋ|ㄐㄧ |ㄩㄝˋ|ㄌㄟˇ,to accumulate over a
日新月異,6,ㄖˋ|ㄒㄧㄣ |ㄩㄝˋ|ㄧˋ,daily renewal
山珍海味,6,ㄕㄢ |ㄓㄣ |ㄏㄞˇ|ㄨㄟˋ,exotic delicacies
賞心悅目,6,ㄕㄤˇ|ㄒㄧㄣ |ㄩㄝˋ|ㄇㄨˋ,pleasing
少之又少,6,ㄕㄠˇ|ㄓ |ㄧㄡˋ|ㄕㄠˇ,very few
設身處地,6,ㄕㄜˋ|ㄕㄣ |ㄔㄨˇ|ㄉㄧˋ,to put oneself in sb
首當其衝,6,ㄕㄡˇ|ㄉㄤ |ㄑㄧˊ|ㄔㄨㄥ ,to bear the brunt
數一數二,6,ㄕㄨˇ|ㄧ |ㄕㄨˇ|ㄦˋ,one of the very best
順理成章,6,ㄕㄨㄣˋ|ㄌㄧˇ|ㄔㄥˊ|ㄓㄤ ,logical
偷偷摸摸,6,ㄊㄡ |ㄊㄡ |ㄇㄛ |ㄇㄛ ,surreptitious
推波助瀾,6,ㄊㄨㄟ |ㄅㄛ |ㄓㄨˋ|ㄌㄢˊ,to add momentum
脫胎換骨,6,ㄊㄨㄛ |ㄊㄞ |ㄏㄨㄢˋ|ㄍㄨˇ,born again Daoist
為所欲為,6,ㄨㄟˊ|ㄙㄨㄛˇ|ㄩˋ|ㄨㄟˊ,to do whatever one
無精打采,6,ㄨˊ|ㄐㄧㄥ |ㄉㄚˇ|ㄘㄞˇ,listless
無影無蹤,6,ㄨˊ|ㄧㄥˇ|ㄨˊ|ㄗㄨㄥ ,to disappear without
無緣無故,6,ㄨˊ|ㄩㄢˊ|ㄨˊ|ㄍㄨˋ,no cause
習以為常,6,ㄒㄧˊ|ㄧˇ|ㄨㄟˊ|ㄔㄤˊ,accustomed to
相依為命,6,ㄒㄧㄤ |ㄧ |ㄨㄟˊ|ㄇㄧㄥˋ,interdependent
心曠神怡,6,ㄒㄧㄣ |ㄎㄨㄤˋ|ㄕㄣˊ|ㄧˊ,lit. heart untroubled
心平氣和,6,ㄒㄧㄣ |ㄆㄧㄥˊ|ㄑㄧˋ|ㄏㄜˊ,tranquil and
興致勃勃,6,ㄒㄧㄥˋ|ㄓˋ|ㄅㄛˊ|ㄅㄛˊ,to become exhilarated
栩栩如生,6,ㄒㄩˇ|ㄒㄩˇ|ㄖㄨˊ|ㄕㄥ ,vivid and lifelike
訓練有素,6,ㄒㄩㄣˋ|ㄌㄧㄢˋ|ㄧㄡˇ|ㄙㄨˋ,
奄奄一息,6,ㄧㄢ |ㄧㄢ |ㄧ |ㄒㄧˊ,dying
一本正經,6,ㄧ |ㄅㄣˇ|ㄓㄥˋ|ㄐㄧㄥ ,in deadly earnest
一蹶不振,6,ㄧ |ㄐㄩㄝˊ|ㄅㄨˋ|ㄓㄣˋ,one stumble
議論紛紛,6,ㄧˋ|ㄌㄨㄣˋ|ㄈㄣ |ㄈㄣ ,to discuss spiritedly
異曲同工,6,ㄧˋ|ㄑㄩˇ|ㄊㄨㄥˊ|ㄍㄨㄥ ,different tunes played
義無反顧,6,ㄧˋ|ㄨˊ|ㄈㄢˇ|ㄍㄨˋ,no surrender
一席之地,6,ㄧ |ㄒㄧˊ|ㄓ |ㄉㄧˋ,place
一廂情願,6,ㄧ |ㄒㄧㄤ |ㄑㄧㄥˊ|ㄩㄢˋ,one's own wishful
依依不捨,6,ㄧ |ㄧ |ㄅㄨˋ|ㄕㄜˇ,reluctant to part
引以為傲,6,ㄧㄣˇ|ㄧˇ|ㄨㄟˊ|ㄠˋ,to be intensely proud
怨天尤人,6,ㄩㄢˋ|ㄊㄧㄢ |ㄧㄡˊ|ㄖㄣˊ,to blame the gods and
直截了當,6,ㄓˊ|ㄐㄧㄝˊ|ㄌㄧㄠˇ|ㄉㄤˋ,direct and plainspoken
忠心耿耿,6,ㄓㄨㄥ |ㄒㄧㄣ |ㄍㄥˇ|ㄍㄥˇ,loyal and devoted
追根究柢,6,ㄓㄨㄟ |ㄍㄣ |ㄐㄧㄡˋ|ㄉㄧˇ,
走投無路,6,ㄗㄡˇ|ㄊㄡˊ|ㄨˊ|ㄌㄨˋ,to be at an impasse
手忙腳亂,5,ㄕㄡˇ|ㄇㄤˊ|ㄐㄧㄠˇ|ㄌㄨㄢˋ,to act with confusion
一乾二淨,5,ㄧ |ㄍㄚ |ㄋㄦˋ|ㄐㄧㄥˋ,thoroughly
大同小異,5,ㄉㄚˋ|ㄊㄨㄥˊ|ㄒㄧㄠˇ|ㄧˋ,virtually the same
東張西望,5,ㄉㄨㄥ |ㄓㄤ |ㄒㄧ |ㄨㄤˋ,to glance around
合情合理,5,ㄏㄜˊ|ㄑㄧㄥˊ|ㄏㄜˊ|ㄌㄧˇ,reasonable and fair
七嘴八舌,5,ㄑㄧ |ㄗㄨㄟˇ|ㄅㄚ |ㄕㄜˊ,lively discussion with
千變萬化,5,ㄑㄧㄢ |ㄅㄧㄢˋ|ㄨㄢˋ|ㄏㄨㄚˋ,countless changes
忍無可忍,5,ㄖㄣˇ|ㄨˊ|ㄎㄜˇ|ㄖㄣˇ,more than one can bear
若無其事,5,ㄖㄨㄛˋ|ㄨˊ|ㄑㄧˊ|ㄕˋ,calmly
討價還價,5,ㄊㄠˇ|ㄐㄧㄚˋ|ㄏㄨㄢˊ|ㄐㄧㄚˋ,to haggle over price
甜言蜜語,5,ㄊㄧㄢˊ|ㄧㄢˊ|ㄇㄧˋ|ㄩˇ,sweet words
謝天謝地,5,ㄒㄧㄝˋ|ㄊㄧㄢ |ㄒㄧㄝˋ|ㄉㄧˋ,Thank heavens!
一帆風順,5,ㄧ |ㄈㄢˊ|ㄈㄥ |ㄕㄨㄣˋ,plain sailing
一事無成,5,ㄧ |ㄕˋ|ㄨˊ|ㄔㄥˊ,to be a total failure
一塌糊塗,5,ㄧ |ㄊㄚ |ㄏㄨˊ|ㄊㄨˊ,in an awful condition
自始至終,5,ㄗˋ|ㄕˇ|ㄓˋ|ㄓㄨㄥ ,from start to finish
安然無恙,5,ㄢ |ㄖㄢˊ|ㄨˊ|ㄧㄤˋ,safe and sound
彬彬有禮,5,ㄅㄧㄣ |ㄅㄧㄣ |ㄧㄡˇ|ㄌㄧˇ,refined and courteous
勃然大怒,5,ㄅㄛˊ|ㄖㄢˊ|ㄉㄚˋ|ㄋㄨˋ,to fly into a rage
不二法門,5,ㄅㄨˋ|ㄦˋ|ㄈㄚˇ|ㄇㄣˊ,the one and only way
不寒而慄,5,ㄅㄨˋ|ㄏㄚˊ|ㄋㄦˊ|ㄌㄧˋ,lit. not cold
不計其數,5,ㄅㄨˋ|ㄐㄧˋ|ㄑㄧˊ|ㄕㄨˋ,fig. countless
哺乳動物,5,ㄅㄨˇ|ㄖㄨˇ|ㄉㄨㄥˋ|ㄨˋ,mammal
不為所動,5,ㄅㄨˋ|ㄨㄟˊ|ㄙㄨㄛˇ|ㄉㄨㄥˋ,to remain unmoved
不相上下,5,ㄅㄨˋ|ㄒㄧㄤ |ㄕㄤˋ|ㄒㄧㄚˋ,equally matched
不亦樂乎,5,ㄅㄨˋ|ㄧˋ|ㄌㄜˋ|ㄏㄨ ,lit. isn't that a joy?
不在話下,5,ㄅㄨˋ|ㄗㄞˋ|ㄏㄨㄚˋ|ㄒㄧㄚˋ,to be a cinch
不足為奇,5,ㄅㄨˋ|ㄗㄨˊ|ㄨㄟˊ|ㄑㄧˊ,not at all surprising
慘不忍睹,5,ㄘㄢˇ|ㄅㄨˋ|ㄖㄣˇ|ㄉㄨˇ,fig. miserable
曾幾何時,5,ㄘㄥˊ|ㄐㄧˇ|ㄏㄜˊ|ㄕˊ,just a while before
徹頭徹尾,5,ㄔㄜˋ|ㄊㄡˊ|ㄔㄜˋ|ㄨㄟˇ,lit. from head to tail
成群結隊,5,ㄔㄥˊ|ㄑㄩㄣˊ|ㄐㄧㄝˊ|ㄉㄨㄟˋ,making up a group
持之以恆,5,ㄔˊ|ㄓ |ㄧˇ|ㄏㄥˊ,to persevere
出其不意,5,ㄔㄨ |ㄑㄧˊ|ㄅㄨˋ|ㄧˋ,to catch sb off guard
川流不息,5,ㄔㄨㄢ |ㄌㄧㄡˊ|ㄅㄨˋ|ㄒㄧˊ,unending flow
蠢蠢欲動,5,ㄔㄨㄣˇ|ㄔㄨㄣˇ|ㄩˋ|ㄉㄨㄥˋ,to begin to stir
大驚失色,5,ㄉㄚˋ|ㄐㄧㄥ |ㄕ |ㄙㄜˋ,to turn pale with fright
大失所望,5,ㄉㄚˋ|ㄕ |ㄙㄨㄛˇ|ㄨㄤˋ,greatly disappointed
待人接物,5,ㄉㄞˋ|ㄖㄣˊ|ㄐㄧㄝ |ㄨˋ,the way one treats
蕩然無存,5,ㄉㄤˋ|ㄖㄢˊ|ㄨˊ|ㄘㄨㄣˊ,to obliterate completely
得心應手,5,ㄉㄜˊ|ㄒㄧㄣ |ㄧㄥˋ|ㄕㄡˇ,lit. what the heart
東倒西歪,5,ㄉㄨㄥ |ㄉㄠˇ|ㄒㄧ |ㄨㄞ ,to sway
獨當一面,5,ㄉㄨˊ|ㄉㄤ |ㄧ |ㄇㄧㄢˋ,to assume personal
耳目一新,5,ㄦˇ|ㄇㄨˋ|ㄧ |ㄒㄧㄣ ,a pleasant change
非同小可,5,ㄈㄟ |ㄊㄨㄥˊ|ㄒㄧㄠˇ|ㄎㄜˇ,extremely important
分門別類,5,ㄈㄣ |ㄇㄣˊ|ㄅㄧㄝˊ|ㄌㄟˋ,to classify
風起雲湧,5,ㄈㄥ |ㄑㄧˇ|ㄩㄣˊ|ㄩㄥˇ,to surge like a
改頭換面,5,ㄍㄞˇ|ㄊㄡˊ|ㄏㄨㄢˋ|ㄇㄧㄢˋ,to change considerably
根深柢固,5,ㄍㄣ |ㄕㄣ |ㄉㄧˇ|ㄍㄨˋ,
耿耿於懷,5,ㄍㄥˇ|ㄍㄥˇ|ㄩˊ|ㄏㄨㄞˊ,brooding
刮目相看,5,ㄍㄨㄚ |ㄇㄨˋ|ㄒㄧㄤ |ㄎㄢˋ,to have a whole new
駭人聽聞,5,ㄏㄞˋ|ㄖㄣˊ|ㄊㄧㄥ |ㄨㄣˊ,shocking
嚎啕大哭,5,ㄏㄠˊ|ㄊㄠˊ|ㄉㄚˋ|ㄎㄨ ,to wail
赫赫有名,5,ㄏㄜˋ|ㄏㄜˋ|ㄧㄡˇ|ㄇㄧㄥˊ,illustrious
花花公子,5,ㄏㄨㄚ |ㄏㄨㄚ |ㄍㄨㄥ |ㄗˇ,playboy
花言巧語,5,ㄏㄨㄚ |ㄧㄢˊ|ㄑㄧㄠˇ|ㄩˇ,graceful words
煥然一新,5,ㄏㄨㄢˋ|ㄖㄢˊ|ㄧ |ㄒㄧㄣ ,to look completely new
火冒三丈,5,ㄏㄨㄛˇ|ㄇㄠˋ|ㄙㄢ |ㄓㄤˋ,to get really angry
豁然開朗,5,ㄏㄨㄛˋ|ㄖㄢˊ|ㄎㄞ |ㄌㄤˇ,suddenly opens up to a
雞皮疙瘩,5,ㄐㄧ |ㄆㄧˊ|ㄍㄜ |ㄉㄚ˙,goose pimples
筋疲力盡,5,ㄐㄧㄣ |ㄆㄧˊ|ㄌㄧˋ|ㄐㄧㄣˋ,body weary
金銀財寶,5,ㄐㄧㄣ |ㄧㄣˊ|ㄘㄞˊ|ㄅㄠˇ,
近在咫尺,5,ㄐㄧㄣˋ|ㄗㄞˋ|ㄓˇ|ㄔˇ,to be close at hand
驚天動地,5,ㄐㄧㄥ |ㄊㄧㄢ |ㄉㄨㄥˋ|ㄉㄧˋ,world-shaking
開宗明義,5,ㄎㄞ |ㄗㄨㄥ |ㄇㄧㄥˊ|ㄧˋ,to declare at the outset
哭哭啼啼,5,ㄎㄨ |ㄎㄨ |ㄊㄧˊ|ㄊㄧˊ,to weep endlessly
膾炙人口,5,ㄎㄨㄞˋ|ㄓˋ|ㄖㄣˊ|ㄎㄡˇ,appealing to the masses
困難重重,5,ㄎㄨㄣˋ|ㄋㄢˊ|ㄔㄨㄥˊ|ㄔㄨㄥˊ,
來勢洶洶,5,ㄌㄞˊ|ㄕˋ|ㄒㄩㄥ |ㄒㄩㄥ ,
樂此不疲,5,ㄌㄜˋ|ㄘˇ|ㄅㄨˋ|ㄆㄧˊ,to enjoy sth and never
淚流滿面,5,ㄌㄟˋ|ㄌㄧㄡˊ|ㄇㄢˇ|ㄇㄧㄢˋ,cheeks streaming with
力不從心,5,ㄌㄧˋ|ㄅㄨˋ|ㄘㄨㄥˊ|ㄒㄧㄣ ,less capable than
立竿見影,5,ㄌㄧˋ|ㄍㄢ |ㄐㄧㄢˋ|ㄧㄥˇ,lit. set up a pole and
琳瑯滿目,5,ㄌㄧㄣˊ|ㄌㄤˊ|ㄇㄢˇ|ㄇㄨˋ,fig. a dazzling lineup
面面相覷,5,ㄇㄧㄢˋ|ㄇㄧㄢˋ|ㄒㄧㄤ |ㄑㄩˋ,to look at each other
模稜兩可,5,ㄇㄛˊ|ㄌㄥˊ|ㄌㄧㄤˇ|ㄎㄜˇ,equivocal
年復一年,5,ㄋㄧㄢˊ|ㄈㄨˋ|ㄧ |ㄋㄧㄢˊ,over the years
躡手躡腳,5,ㄋㄧㄝˋ|ㄕㄡˇ|ㄋㄧㄝˋ|ㄐㄧㄠˇ,to walk quietly on
疲憊不堪,5,ㄆㄧˊ|ㄅㄟˋ|ㄅㄨˋ|ㄎㄢ ,exhausted
疲於奔命,5,ㄆㄧˊ|ㄩˊ|ㄅㄣ |ㄇㄧㄥˋ,terribly busy
破口大罵,5,ㄆㄛˋ|ㄎㄡˇ|ㄉㄚˋ|ㄇㄚˋ,to abuse roundly
迫在眉睫,5,ㄆㄛˋ|ㄗㄞˋ|ㄇㄟˊ|ㄐㄧㄝˊ,imminent
前所未見,5,ㄑㄧㄢˊ|ㄙㄨㄛˇ|ㄨㄟˋ|ㄐㄧㄢˋ,unprecedented
竊竊私語,5,ㄑㄧㄝˋ|ㄑㄧㄝˋ|ㄙ |ㄩˇ,to whisper
輕舉妄動,5,ㄑㄧㄥ |ㄐㄩˇ|ㄨㄤˋ|ㄉㄨㄥˋ,to act blindly without
傾盆大雨,5,ㄑㄧㄥ |ㄆㄣˊ|ㄉㄚˋ|ㄩˇ,a downpour
窮鄉僻壤,5,ㄑㄩㄥˊ|ㄒㄧㄤ |ㄆㄧˋ|ㄖㄤˇ,a remote and desolate
全軍覆沒,5,ㄑㄩㄢˊ|ㄐㄩㄣ |ㄈㄨˋ|ㄇㄛˋ,total defeat of an army
熱淚盈眶,5,ㄖㄜˋ|ㄌㄟˋ|ㄧㄥˊ|ㄎㄨㄤ ,extremely moved
人心惶惶,5,ㄖㄣˊ|ㄒㄧㄣ |ㄏㄨㄤˊ|ㄏㄨㄤˊ,everyone is anxious
容光煥發,5,ㄖㄨㄥˊ|ㄍㄨㄤ |ㄏㄨㄢˋ|ㄈㄚ ,face glowing
榮華富貴,5,ㄖㄨㄥˊ|ㄏㄨㄚˊ|ㄈㄨˋ|ㄍㄨㄟˋ,glory
如出一轍,5,ㄖㄨˊ|ㄔㄨ |ㄧ |ㄔㄜˋ,to be no different
如釋重負,5,ㄖㄨˊ|ㄕˋ|ㄓㄨㄥˋ|ㄈㄨˋ,as if relieved from a
深入淺出,5,ㄕㄣ |ㄖㄨˋ|ㄑㄧㄢˇ|ㄔㄨ ,to explain a
深信不疑,5,ㄕㄣ |ㄒㄧㄣˋ|ㄅㄨˋ|ㄧˊ,to believe firmly
實事求是,5,ㄕˊ|ㄕˋ|ㄑㄧㄡˊ|ㄕˋ,lit. to seek truth
首屈一指,5,ㄕㄡˇ|ㄑㄩ |ㄧ |ㄓˇ,to count as number one
手舞足蹈,5,ㄕㄡˇ|ㄨˇ|ㄗㄨˊ|ㄉㄠˋ,fig. to dance about
手足無措,5,ㄕㄡˇ|ㄗㄨˊ|ㄨˊ|ㄘㄨㄛˋ,bewildered
水落石出,5,ㄕㄨㄟˇ|ㄌㄨㄛˋ|ㄕˊ|ㄔㄨ ,as the water recedes
順其自然,5,ㄕㄨㄣˋ|ㄑㄧˊ|ㄗˋ|ㄖㄢˊ,to let nature take its
瞬息萬變,5,ㄕㄨㄣˋ|ㄒㄧˊ|ㄨㄢˋ|ㄅㄧㄢˋ,in an instant a myriad
似曾相識,5,ㄙˋ|ㄘㄥˊ|ㄒㄧㄤ |ㄕˋ,déjà vu
肆無忌憚,5,ㄙˋ|ㄨˊ|ㄐㄧˋ|ㄉㄢˋ,unbridled
隨波逐流,5,ㄙㄨㄟˊ|ㄅㄛ |ㄓㄨˊ|ㄌㄧㄡˊ,to drift with the
抬頭挺胸,5,ㄊㄞˊ|ㄊㄡˊ|ㄊㄧㄥˇ|ㄒㄩㄥ ,
談何容易,5,ㄊㄢˊ|ㄏㄜˊ|ㄖㄨㄥˊ|ㄧˋ,easier said than done
忐忑不安,5,ㄊㄢˇ|ㄊㄜˋ|ㄅㄨˋ|ㄢ ,restless
天方夜譚,5,ㄊㄧㄢ |ㄈㄤ |ㄧㄝˋ|ㄊㄢˊ,fantasy story
突飛猛進,5,ㄊㄨˊ|ㄈㄟ |ㄇㄥˇ|ㄐㄧㄣˋ,to advance by leaps
微乎其微,5,ㄨㄟˊ|ㄏㄨ |ㄑㄧˊ|ㄨㄟˊ,a tiny bit
未雨綢繆,5,ㄨㄟˋ|ㄩˇ|ㄔㄡˊ|ㄇㄡˊ,lit. before it rains
無與倫比,5,ㄨˊ|ㄩˇ|ㄌㄨㄣˊ|ㄅㄧˇ,incomparable
無遠弗屆,5,ㄨˊ|ㄩㄢˇ|ㄈㄨˊ|ㄐㄧㄝˋ,far-reaching
無怨無悔,5,ㄨˊ|ㄩㄢˋ|ㄨˊ|ㄏㄨㄟˇ,no complaints
無中生有,5,ㄨˊ|ㄓㄨㄥ |ㄕㄥ |ㄧㄡˇ,to create something
喜出望外,5,ㄒㄧˇ|ㄔㄨ |ㄨㄤˋ|ㄨㄞˋ,to be pleased beyond
相安無事,5,ㄒㄧㄢ |ㄍㄢ |ㄨˊ|ㄕˋ,to live together in
相親相愛,5,ㄒㄧㄤ |ㄑㄧㄣ |ㄒㄧㄢ |ㄍㄞˋ,inseparable
欣喜若狂,5,ㄒㄧㄣ |ㄒㄧˇ|ㄖㄨㄛˋ|ㄎㄨㄤˊ,to be wild with joy
心血來潮,5,ㄒㄧㄣ |ㄒㄩㄝˋ|ㄌㄞˊ|ㄔㄠˊ,carried away by a whim
心知肚明,5,ㄒㄧㄣ |ㄓ |ㄉㄨˋ|ㄇㄧㄥˊ,to be well aware
軒然大波,5,ㄒㄩㄢ |ㄖㄢˊ|ㄉㄚˋ|ㄅㄛ ,huge waves
循序漸進,5,ㄒㄩㄣˊ|ㄒㄩˋ|ㄐㄧㄢˋ|ㄐㄧㄣˋ,in sequence
煙消雲散,5,ㄧㄢ |ㄒㄧㄠ |ㄩㄣˊ|ㄙㄢˋ,to disappear
搖搖欲墜,5,ㄧㄠˊ|ㄧㄠˊ|ㄩˋ|ㄓㄨㄟˋ,tottering
夜深人靜,5,ㄧㄝˋ|ㄕㄣ |ㄖㄣˊ|ㄐㄧㄥˋ,in the dead of night
一頭霧水,5,ㄧ |ㄊㄡˊ|ㄨˋ|ㄕㄨㄟˇ,to be confused
一臂之力,5,ㄧ |ㄅㄧˋ|ㄓ |ㄌㄧˋ,
一見鍾情,5,ㄧ |ㄐㄧㄢˋ|ㄓㄨㄥ |ㄑㄧㄥˊ,to fall in love at
一氣呵成,5,ㄧ |ㄑㄧˋ|ㄏㄜ |ㄔㄥˊ,to flow smoothly
一絲不苟,5,ㄧ |ㄙ |ㄅㄨˋ|ㄍㄡˇ,not one thread loose
一無是處,5,ㄧ |ㄨˊ|ㄕˋ|ㄔㄨˋ,not one good point
異想天開,5,ㄧˋ|ㄒㄧㄤˇ|ㄊㄧㄢ |ㄎㄞ ,to indulge in fantasy
一意孤行,5,ㄧ |ㄧˋ|ㄍㄨ |ㄒㄧㄥˊ,willful
一針見血,5,ㄧ |ㄓㄣ |ㄐㄧㄢˋ|ㄒㄧㄝˇ,lit. to draw blood on
迎刃而解,5,ㄧㄥˊ|ㄖㄜˋ|ㄋㄦˊ|ㄐㄧㄝˇ,fig. easily solved
應運而生,5,ㄧㄥˋ|ㄩˋ|ㄋㄦˊ|ㄕㄥ ,to emerge to meet a
油然而生,5,ㄧㄡˊ|ㄖㄚˊ|ㄋㄦˊ|ㄕㄥ ,arising involuntarily
有條不紊,5,ㄧㄡˇ|ㄊㄧㄠˊ|ㄅㄨˋ|ㄨㄣˋ,regular and thorough
雨後春筍,5,ㄩˇ|ㄏㄡˋ|ㄔㄨㄣ |ㄙㄨㄣˇ,lit. after rain
與日俱增,5,ㄩˇ|ㄖˋ|ㄐㄩˋ|ㄗㄥ ,to increase steadily
與世隔絕,5,ㄩˇ|ㄕˋ|ㄍㄜˊ|ㄐㄩㄝˊ,to be cut off from the
語重心長,5,ㄩˇ|ㄓㄨㄥˋ|ㄒㄧㄣ |ㄔㄤˊ,meaningful and
讚不絕口,5,ㄗㄢˋ|ㄅㄨˋ|ㄐㄩㄝˊ|ㄎㄡˇ,to praise without cease
嘖嘖稱奇,5,ㄗㄜˊ|ㄗㄜˊ|ㄔㄥ |ㄑㄧˊ,to be astonished
斬釘截鐵,5,ㄓㄢˇ|ㄉㄧㄥ |ㄐㄧㄝˊ|ㄊㄧㄝˇ,unhesitating
嶄露頭角,5,ㄓㄢˇ|ㄌㄨˋ|ㄊㄡˊ|ㄐㄧㄠˇ,to reveal outstanding
爭先恐後,5,ㄓㄥ |ㄒㄧㄢ |ㄎㄨㄥˇ|ㄏㄡˋ,outdoing one another
至高無上,5,ㄓˋ|ㄍㄠ |ㄨˊ|ㄕㄤˋ,supreme
支離破碎,5,ㄓ |ㄌㄧˊ|ㄆㄛˋ|ㄙㄨㄟˋ,scattered and smashed
裝模作樣,5,ㄓㄨㄤ |ㄇㄛˊ|ㄗㄨㄛˋ|ㄧㄤˋ,to put on an act
自暴自棄,5,ㄗˋ|ㄅㄠˋ|ㄗˋ|ㄑㄧˋ,to abandon oneself to
字裡行間,5,ㄗˋ|ㄌㄧˇ|ㄏㄤˊ|ㄐㄧㄢ ,implied meaning
公共汽車,4,ㄍㄨㄥ |ㄍㄨㄥˋ|ㄑㄧˋ|ㄔㄜ ,bus
馬馬虎虎,4,ㄇㄚˇ|ㄇㄚˇ|ㄏㄨ |ㄏㄨ ,careless
人山人海,4,ㄖㄣˊ|ㄕㄢ |ㄖㄣˊ|ㄏㄞˇ,multitude
隱形眼鏡,4,ㄧㄣˇ|ㄒㄧㄥˊ|ㄧㄢˇ|ㄐㄧㄥˋ,contact lens
應有盡有,4,ㄧㄥ |ㄧㄡˇ|ㄐㄧㄣˋ|ㄧㄡˇ,to have all one needs
笨手笨腳,4,ㄅㄣˋ|ㄕㄡˇ|ㄅㄣˋ|ㄐㄧㄠˇ,clumsy
大錯特錯,4,ㄉㄚˋ|ㄘㄨㄛˋ|ㄊㄜˋ|ㄘㄨㄛˋ,to be gravely mistaken
貨真價實,4,ㄏㄨㄛˋ|ㄓㄣ |ㄐㄧㄚˋ|ㄕˊ,genuine
三言兩語,4,ㄙㄢ |ㄧㄢˊ|ㄌㄧㄤˇ|ㄩˇ,in a few words
無期徒刑,4,ㄨˊ|ㄑㄧˊ|ㄊㄨˊ|ㄒㄧㄥˊ,life imprisonment
因人而異,4,ㄧㄣ |ㄖㄜˊ|ㄋㄦˊ|ㄧˋ,varying from person to
重責大任,4,ㄓㄨㄥˋ|ㄗㄜˊ|ㄉㄚˋ|ㄖㄣˋ,
左右為難,4,ㄗㄨㄛˇ|ㄧㄡˋ|ㄨㄟˊ|ㄋㄢˊ,in a dilemma
愛不釋手,4,ㄞˋ|ㄅㄨˋ|ㄕˋ|ㄕㄡˇ,to like sth so much
按兵不動,4,ㄢˋ|ㄅㄧㄥ |ㄅㄨˋ|ㄉㄨㄥˋ,to bide one's time
本末倒置,4,ㄅㄣˇ|ㄇㄛˋ|ㄉㄠˋ|ㄓˋ,lit. to invert root
變化多端,4,ㄅㄧㄢˋ|ㄏㄨㄚˋ|ㄉㄨㄛ |ㄉㄨㄢ ,changeable
別出心裁,4,ㄅㄧㄝˊ|ㄔㄨ |ㄒㄧㄣ |ㄘㄞˊ,to hit on sth new
不動聲色,4,ㄅㄨˋ|ㄉㄨㄥˋ|ㄕㄥ |ㄙㄜˋ,not a word or movement
不懷好意,4,ㄅㄨˋ|ㄏㄨㄞˊ|ㄏㄠˇ|ㄧˋ,to harbor evil designs
不堪設想,4,ㄅㄨˋ|ㄎㄢ |ㄕㄜˋ|ㄒㄧㄤˇ,unthinkable
不堪一擊,4,ㄅㄨˋ|ㄎㄢ |ㄧ |ㄐㄧˊ,to be unable to
不可一世,4,ㄅㄨˋ|ㄎㄜˇ|ㄧ |ㄕˋ,to consider oneself
不偏不倚,4,ㄅㄨˋ|ㄆㄧㄢ |ㄅㄨˋ|ㄧˇ,even-handed
不知所云,4,ㄅㄨˋ|ㄓ |ㄙㄨㄛˇ|ㄩㄣˊ,to be unintelligible
長篇大論,4,ㄔㄤˊ|ㄆㄧㄢ |ㄉㄚˋ|ㄌㄨㄣˋ,
瞠目結舌,4,ㄔㄥ |ㄇㄨˋ|ㄐㄧㄝˊ|ㄕㄜˊ,stupefied
吃喝玩樂,4,ㄔ |ㄏㄜ |ㄨㄢˊ|ㄌㄜˋ,to eat
出類拔萃,4,ㄔㄨ |ㄌㄟˋ|ㄅㄚˊ|ㄘㄨㄟˋ,to excel the common
處心積慮,4,ㄔㄨˇ|ㄒㄧㄣ |ㄐㄧ |ㄌㄩˋ,to plot actively
吹灰之力,4,ㄔㄨㄟ |ㄏㄨㄟ |ㄓ |ㄌㄧˋ,a slight effort
吹毛求疵,4,ㄔㄨㄟ |ㄇㄠˊ|ㄑㄧㄡˊ|ㄘ ,fig. to be fastidious
綽綽有餘,4,ㄔㄨㄛˋ|ㄔㄨㄛˋ|ㄧㄡˇ|ㄩˊ,enough and to spare
從天而降,4,ㄘㄨㄥˊ|ㄊㄧㄚ |ㄋㄦˊ|ㄐㄧㄤˋ,to arise abruptly
大惑不解,4,ㄉㄚˋ|ㄏㄨㄛˋ|ㄅㄨˋ|ㄐㄧㄝˇ,to be at a loss
大名鼎鼎,4,ㄉㄚˋ|ㄇㄧㄥˊ|ㄉㄧㄥˇ|ㄉㄧㄥˇ,grand reputation
大興土木,4,ㄉㄚˋ|ㄒㄧㄥ |ㄊㄨˇ|ㄇㄨˋ,to carry out large
大搖大擺,4,ㄉㄚˋ|ㄧㄠˊ|ㄉㄚˋ|ㄅㄞˇ,to strut
當機立斷,4,ㄉㄤ |ㄐㄧ |ㄌㄧˋ|ㄉㄨㄢˋ,to make prompt decisions
東山再起,4,ㄉㄨㄥ |ㄕㄢ |ㄗㄞˋ|ㄑㄧˇ,lit. to return to
多才多藝,4,ㄉㄨㄛ |ㄘㄞˊ|ㄉㄨㄛ |ㄧˋ,multitalented
多愁善感,4,ㄉㄨㄛ |ㄔㄡˊ|ㄕㄢˋ|ㄍㄢˇ,melancholy and moody
耳提面命,4,ㄦˇ|ㄊㄧˊ|ㄇㄧㄢˋ|ㄇㄧㄥˋ,to give sincere advice
發人深省,4,ㄈㄚ |ㄖㄣˊ|ㄕㄣ |ㄒㄧㄥˇ,thought-provoking
翻來覆去,4,ㄈㄢ |ㄌㄞˊ|ㄈㄨˋ|ㄑㄩˋ,to toss and turn
廢寢忘食,4,ㄈㄟˋ|ㄑㄧㄣˇ|ㄨㄤˋ|ㄕˊ,to skip one's sleep
分道揚鑣,4,ㄈㄣ |ㄉㄠˋ|ㄧㄤˊ|ㄅㄧㄠ ,fig. to part ways
粉身碎骨,4,ㄈㄣˇ|ㄕㄣ |ㄙㄨㄟˋ|ㄍㄨˇ,fig. to die horribly
憤世嫉俗,4,ㄈㄣˋ|ㄕˋ|ㄐㄧˊ|ㄙㄨˊ,to be cynical
風吹草動,4,ㄈㄥ |ㄔㄨㄟ |ㄘㄠˇ|ㄉㄨㄥˋ,lit. grass stirring in
風平浪靜,4,ㄈㄥ |ㄆㄧㄥˊ|ㄌㄤˋ|ㄐㄧㄥˋ,lit. breeze is still
風雲人物,4,ㄈㄥ |ㄩㄣˊ|ㄖㄣˊ|ㄨˋ,the man  of the moment
富麗堂皇,4,ㄈㄨˋ|ㄌㄧˋ|ㄊㄤˊ|ㄏㄨㄤˊ,sumptuous
高人一等,4,ㄍㄠ |ㄖㄣˊ|ㄧ |ㄉㄥˇ,a cut above others
高談闊論,4,ㄍㄠ |ㄊㄢˊ|ㄎㄨㄛˋ|ㄌㄨㄣˋ,to harangue
骨瘦如柴,4,ㄍㄨˇ|ㄕㄡˋ|ㄖㄨˊ|ㄔㄞˊ,as thin as a match
冠冕堂皇,4,ㄍㄨㄢ |ㄇㄧㄢˇ|ㄊㄤˊ|ㄏㄨㄤˊ,high-sounding
光明正大,4,ㄍㄨㄤ |ㄇㄧㄥˊ|ㄓㄥˋ|ㄉㄚˋ,honorable
鬼鬼祟祟,4,ㄍㄨㄟˇ|ㄍㄨㄟˇ|ㄙㄨㄟˋ|ㄙㄨㄟˋ,sneaky
和藹可親,4,ㄏㄜˊ|ㄞˇ|ㄎㄜˇ|ㄑㄧㄣ ,affable
轟動一時,4,ㄏㄨㄥ |ㄉㄨㄥˋ|ㄧ |ㄕˊ,to cause a sensation
虎視眈眈,4,ㄏㄨˇ|ㄕˋ|ㄉㄢ |ㄉㄢ ,to eye covetously
胡言亂語,4,ㄏㄨˊ|ㄧㄢˊ|ㄌㄨㄢˋ|ㄩˇ,babbling nonsense
胡作非為,4,ㄏㄨˊ|ㄗㄨㄛˋ|ㄈㄟ |ㄨㄟˊ,to run amok
歡欣鼓舞,4,ㄏㄨㄢ |ㄒㄧㄣ |ㄍㄨˇ|ㄨˇ,elated and excited
活蹦亂跳,4,ㄏㄨㄛˊ|ㄅㄥˋ|ㄌㄨㄢˋ|ㄊㄧㄠˋ,lively
既得利益,4,ㄐㄧˋ|ㄉㄜˊ|ㄌㄧˋ|ㄧˋ,vested interest
家破人亡,4,ㄐㄧㄚ |ㄆㄛˋ|ㄖㄣˊ|ㄨㄤˊ,ruined and orphaned
金碧輝煌,4,ㄐㄧㄣ |ㄅㄧˋ|ㄏㄨㄟ |ㄏㄨㄤˊ,fig. a dazzling sight
進退兩難,4,ㄐㄧㄣˋ|ㄊㄨㄟˋ|ㄌㄧㄤˇ|ㄋㄢˊ,trapped
精疲力竭,4,ㄐㄧㄥ |ㄆㄧˊ|ㄌㄧˋ|ㄐㄧㄝˊ,spirit weary
精神抖擻,4,ㄐㄧㄥ |ㄕㄣˊ|ㄉㄡˇ|ㄙㄡˇ,in high spirits
驚濤駭浪,4,ㄐㄧㄥ |ㄊㄠˊ|ㄏㄞˋ|ㄌㄤˋ,perilous situation
迥然不同,4,ㄐㄩㄥˇ|ㄖㄢˊ|ㄅㄨˋ|ㄊㄨㄥˊ,widely different
絕無僅有,4,ㄐㄩㄝˊ|ㄨˊ|ㄐㄧㄣˇ|ㄧㄡˇ,one and only
開門見山,4,ㄎㄞ |ㄇㄣˊ|ㄐㄧㄢˋ|ㄕㄢ ,lit. to open the door
刻骨銘心,4,ㄎㄜˋ|ㄍㄨˇ|ㄇㄧㄥˊ|ㄒㄧㄣ ,unforgettable
空前絕後,4,ㄎㄨㄥ |ㄑㄧㄢˊ|ㄐㄩㄝˊ|ㄏㄡˋ,the first and the last
來來往往,4,ㄌㄞˊ|ㄌㄞˊ|ㄨㄤˇ|ㄨㄤˇ,
歷久不衰,4,ㄌㄧˋ|ㄐㄧㄡˇ|ㄅㄨˋ|ㄕㄨㄞ ,
屢見不鮮,4,ㄌㄩˇ|ㄐㄧㄢˋ|ㄅㄨˋ|ㄒㄧㄢ ,a common occurrence
落荒而逃,4,ㄌㄨㄛˋ|ㄏㄨㄢ |ㄍㄦˊ|ㄊㄠˊ,to flee in defeat
慢條斯理,4,ㄇㄢˋ|ㄊㄧㄠˊ|ㄙ |ㄌㄧˇ,unhurried
眉開眼笑,4,ㄇㄟˊ|ㄎㄞ |ㄧㄢˇ|ㄒㄧㄠˋ,eyes laughing
面紅耳赤,4,ㄇㄧㄢˋ|ㄏㄨㄥˊ|ㄦˇ|ㄔˋ,flushed with anger
明目張膽,4,ㄇㄧㄥˊ|ㄇㄨˋ|ㄓㄤ |ㄉㄢˇ,brazenly
名正言順,4,ㄇㄧㄥˊ|ㄓㄥˋ|ㄧㄢˊ|ㄕㄨㄣˋ,genuine
默不作聲,4,ㄇㄛˋ|ㄅㄨˋ|ㄗㄨㄛˋ|ㄕㄥ ,to keep silent
惱羞成怒,4,ㄋㄠˇ|ㄒㄧㄡ |ㄔㄥˊ|ㄋㄨˋ,to fly into a rage out
逆來順受,4,ㄋㄧˋ|ㄌㄞˊ|ㄕㄨㄣˋ|ㄕㄡˋ,to grin and bear it
排山倒海,4,ㄆㄞˊ|ㄕㄢ |ㄉㄠˇ|ㄏㄞˇ,earth-shattering
平心靜氣,4,ㄆㄧㄥˊ|ㄒㄧㄣ |ㄐㄧㄥˋ|ㄑㄧˋ,
迫不得已,4,ㄆㄛˋ|ㄅㄨˋ|ㄉㄜˊ|ㄧˇ,to have no alternative
氣急敗壞,4,ㄑㄧˋ|ㄐㄧˊ|ㄅㄞˋ|ㄏㄨㄞˋ,utterly discomfited
千篇一律,4,ㄑㄧㄢ |ㄆㄧㄢ |ㄧ |ㄌㄩˋ,thousand articles
前因後果,4,ㄑㄧㄢˊ|ㄧㄣ |ㄏㄡˋ|ㄍㄨㄛˇ,cause and effects
千真萬確,4,ㄑㄧㄢ |ㄓㄣ |ㄨㄢˋ|ㄑㄩㄝˋ,absolutely true
青紅皂白,4,ㄑㄧㄥ |ㄏㄨㄥˊ|ㄗㄠˋ|ㄅㄞˊ,the rights and wrongs
人云亦云,4,ㄖㄣˊ|ㄩㄣˊ|ㄧˋ|ㄩㄣˊ,to follow the herd
融會貫通,4,ㄖㄨㄥˊ|ㄏㄨㄟˋ|ㄍㄨㄢˋ|ㄊㄨㄥ ,to master the subject
如法炮製,4,ㄖㄨˊ|ㄈㄚˇ|ㄆㄠˊ|ㄓˋ,lit. to follow the
如火如荼,4,ㄖㄨˊ|ㄏㄨㄛˇ|ㄖㄨˊ|ㄊㄨˊ,like wildfire
如數家珍,4,ㄖㄨˊ|ㄕㄨˇ|ㄐㄧㄚ |ㄓㄣ ,lit. as if enumerating
如願以償,4,ㄖㄨˊ|ㄩㄢˋ|ㄧˇ|ㄔㄤˊ,to have one's wish
身不由己,4,ㄕㄣ |ㄅㄨˋ|ㄧㄡˊ|ㄐㄧˇ,involuntary
神采奕奕,4,ㄕㄣˊ|ㄘㄞˇ|ㄧˋ|ㄧˋ,in glowing spirits
省吃儉用,4,ㄕㄥˇ|ㄔ |ㄐㄧㄢˇ|ㄩㄥˋ,to live frugally
生氣勃勃,4,ㄕㄥ |ㄑㄧˋ|ㄅㄛˊ|ㄅㄛˊ,full of vitality
事半功倍,4,ㄕˋ|ㄅㄢˋ|ㄍㄨㄥ |ㄅㄟˋ,half the work
視若無睹,4,ㄕˋ|ㄖㄨㄛˋ|ㄨˊ|ㄉㄨˇ,to turn a blind eye to
受寵若驚,4,ㄕㄡˋ|ㄔㄨㄥˇ|ㄖㄨㄛˋ|ㄐㄧㄥ ,overwhelmed by favor
數以千計,4,ㄕㄨˋ|ㄧˇ|ㄑㄧㄢ |ㄐㄧˋ,thousands
水到渠成,4,ㄕㄨㄟˇ|ㄉㄠˋ|ㄑㄩˊ|ㄔㄥˊ,lit. where water flows
司空見慣,4,ㄙ |ㄎㄨㄥ |ㄐㄧㄢˋ|ㄍㄨㄢˋ,a common occurrence
死去活來,4,ㄙˇ|ㄑㄩˋ|ㄏㄨㄛˊ|ㄌㄞˊ,to suffer terribly
似是而非,4,ㄙˋ|ㄕˋ|ㄦˊ|ㄈㄟ ,specious
肅然起敬,4,ㄙㄨˋ|ㄖㄢˊ|ㄑㄧˇ|ㄐㄧㄥˋ,to feel deep
隨機應變,4,ㄙㄨㄟˊ|ㄐㄧ |ㄧㄥˋ|ㄅㄧㄢˋ,pragmatic
所見所聞,4,ㄙㄨㄛˇ|ㄐㄧㄢˋ|ㄙㄨㄛˇ|ㄨㄣˊ,what one hears and sees
逃之夭夭,4,ㄊㄠˊ|ㄓ |ㄧㄠ |ㄧㄠ ,to make one's getaway
特立獨行,4,ㄊㄜˋ|ㄌㄧˋ|ㄉㄨˊ|ㄒㄧㄥˊ,to be unconventional
天翻地覆,4,ㄊㄧㄢ |ㄈㄢ |ㄉㄧˋ|ㄈㄨˋ,sky and the earth
天壤之別,4,ㄊㄧㄢ |ㄖㄤˇ|ㄓ |ㄅㄧㄝˊ,opposite extremes
天衣無縫,4,ㄊㄧㄢ |ㄧ |ㄨˊ|ㄈㄥˋ,fig. flawless
痛不欲生,4,ㄊㄨㄥˋ|ㄅㄨˋ|ㄩˋ|ㄕㄥ ,to be so in pain as to
痛哭流涕,4,ㄊㄨㄥˋ|ㄎㄨ |ㄌㄧㄡˊ|ㄊㄧˋ,weeping bitter tears
頭昏眼花,4,ㄊㄡˊ|ㄏㄨㄣ |ㄧㄢˇ|ㄏㄨㄚ ,dizzy and eyes dimmed
頭頭是道,4,ㄊㄡˊ|ㄊㄡˊ|ㄕˋ|ㄉㄠˋ,clear and logical
吞吞吐吐,4,ㄊㄨㄣ |ㄊㄨㄣ |ㄊㄨˇ|ㄊㄨˇ,to hum and haw
拖拖拉拉,4,ㄊㄨㄛ |ㄊㄨㄛ |ㄌㄚ |ㄌㄚ ,to procrastinate
忘恩負義,4,ㄨㄢˋ|ㄍㄣ |ㄈㄨˋ|ㄧˋ,to forget favors and
威風凜凜,4,ㄨㄟ |ㄈㄥ |ㄌㄧㄣˇ|ㄌㄧㄣˇ,majestic
為時已晚,4,ㄨㄟˊ|ㄕˊ|ㄧˇ|ㄨㄢˇ,already too late
娓娓道來,4,ㄨㄟˇ|ㄨㄟˇ|ㄉㄠˋ|ㄌㄞˊ,
我行我素,4,ㄨㄛˇ|ㄒㄧㄥˊ|ㄨㄛˇ|ㄙㄨˋ,to continue in one's
無邊無際,4,ㄨˊ|ㄅㄧㄢ |ㄨˊ|ㄐㄧˋ,boundless
五彩繽紛,4,ㄨˇ|ㄘㄞˇ|ㄅㄧㄣ |ㄈㄣ ,a garish display
無法無天,4,ㄨˊ|ㄈㄚˇ|ㄨˊ|ㄊㄧㄢ ,maverick
五光十色,4,ㄨˇ|ㄍㄨㄤ |ㄕˊ|ㄙㄜˋ,of rich variety
無計可施,4,ㄨˊ|ㄐㄧˋ|ㄎㄜˇ|ㄕ ,at one's wit's end
無濟於事,4,ㄨˊ|ㄐㄧˋ|ㄩˊ|ㄕˋ,to no avail
無稽之談,4,ㄨˊ|ㄐㄧ |ㄓ |ㄊㄢˊ,complete nonsense
無拘無束,4,ㄨˊ|ㄐㄩ |ㄨˊ|ㄕㄨˋ,free and unconstrained
無可救藥,4,ㄨˊ|ㄎㄜˇ|ㄐㄧㄡˋ|ㄧㄠˋ,incurable
無窮無盡,4,ㄨˊ|ㄑㄩㄥˊ|ㄨˊ|ㄐㄧㄣˋ,endless
誤入歧途,4,ㄨˋ|ㄖㄨˋ|ㄑㄧˊ|ㄊㄨˊ,to go astray
無聲無息,4,ㄨˊ|ㄕㄥ |ㄨˊ|ㄒㄧˊ,without speaking
無微不至,4,ㄨˊ|ㄨㄟˊ|ㄅㄨˋ|ㄓˋ,in every possible way
無懈可擊,4,ㄨˊ|ㄒㄧㄝˋ|ㄎㄜˇ|ㄐㄧˊ,impossible to fault
無足輕重,4,ㄨˊ|ㄗㄨˊ|ㄑㄧㄥ |ㄓㄨㄥˋ,insignificant
銷聲匿跡,4,ㄒㄧㄠ |ㄕㄥ |ㄋㄧˋ|ㄐㄧ ,to lie low
心安理得,4,ㄒㄧ |ㄋㄢ |ㄌㄧˇ|ㄉㄜˊ,to have a clear
心煩意亂,4,ㄒㄧㄣ |ㄈㄢˊ|ㄧˋ|ㄌㄨㄢˋ,lit. heart distracted
心神不寧,4,ㄒㄧㄣ |ㄕㄣˊ|ㄅㄨˋ|ㄋㄧㄥˊ,to feel ill at ease
信誓旦旦,4,ㄒㄧㄣˋ|ㄕˋ|ㄉㄢˋ|ㄉㄢˋ,to make a solemn vow
信以為真,4,ㄒㄧㄣˋ|ㄧˇ|ㄨㄟˊ|ㄓㄣ ,to take sth to be true
幸災樂禍,4,ㄒㄧㄥˋ|ㄗㄞ |ㄌㄜˋ|ㄏㄨㄛˋ,Schadenfreude
胸有成竹,4,ㄒㄩㄥ |ㄧㄡˇ|ㄔㄥˊ|ㄓㄨˊ,to have a well thought
袖手旁觀,4,ㄒㄧㄡˋ|ㄕㄡˇ|ㄆㄤˊ|ㄍㄨㄢ ,to watch with folded
啞口無言,4,ㄧㄚˇ|ㄎㄡˇ|ㄨˊ|ㄧㄢˊ,left speechless
鴉雀無聲,4,ㄧㄚ |ㄑㄩㄝˋ|ㄨˊ|ㄕㄥ ,absolute silence
咬緊牙關,4,ㄧㄠˇ|ㄐㄧㄣˇ|ㄧㄚˊ|ㄍㄨㄢ ,to bite the bullet
野心勃勃,4,ㄧㄝˇ|ㄒㄧㄣ |ㄅㄛˊ|ㄅㄛˊ,
一籌莫展,4,ㄧ |ㄔㄡˊ|ㄇㄛˋ|ㄓㄢˇ,to be at wits' end
一目了然,4,ㄧ |ㄇㄨˋ|ㄌㄧㄠˇ|ㄖㄢˊ,obvious at a glance
易如反掌,4,ㄧˋ|ㄖㄨˊ|ㄈㄢˇ|ㄓㄤˇ,easy as a hand's turn
一聲令下,4,ㄧ |ㄕㄥ |ㄌㄧㄥˋ|ㄒㄧㄚˋ,
用武之地,4,ㄩㄥˋ|ㄨˇ|ㄓ |ㄉㄧˋ,ample scope for
有氣無力,4,ㄧㄡˇ|ㄑㄧˋ|ㄨˊ|ㄌㄧˋ,dispirited
遊山玩水,4,ㄧㄡˊ|ㄕㄢ |ㄨㄢˊ|ㄕㄨㄟˇ,to go on a scenic tour
在所難免,4,ㄗㄞˋ|ㄙㄨㄛˇ|ㄋㄢˊ|ㄇㄧㄢˇ,to be unavoidable
責無旁貸,4,ㄗㄜˊ|ㄨˊ|ㄆㄤˊ|ㄉㄞˋ,to be duty bound
沾沾自喜,4,ㄓㄢ |ㄓㄢ |ㄗˋ|ㄒㄧˇ,immeasurably
正人君子,4,ㄓㄥˋ|ㄖㄣˊ|ㄐㄩㄣ |ㄗˇ,upright gentleman
蒸蒸日上,4,ㄓㄥ |ㄓㄥ |ㄖˋ|ㄕㄤˋ,becoming more
紙上談兵,4,ㄓˇ|ㄕㄤˋ|ㄊㄢˊ|ㄅㄧㄥ ,armchair strategist
置之不理,4,ㄓˋ|ㄓ |ㄅㄨˋ|ㄌㄧˇ,to pay no heed to
自得其樂,4,ㄗˋ|ㄉㄜˊ|ㄑㄧˊ|ㄌㄜˋ,to find amusement in
自欺欺人,4,ㄗˋ|ㄑㄧ |ㄑㄧ |ㄖㄣˊ,to deceive others and
自怨自艾,4,ㄗˋ|ㄩㄢˋ|ㄗˋ|ㄧˋ,to be full of remorse
自知之明,4,ㄗˋ|ㄓ |ㄓ |ㄇㄧㄥˊ,knowing oneself
鑽牛角尖,4,ㄗㄨㄢ |ㄋㄧㄡˊ|ㄐㄧㄠˇ|ㄐㄧㄢ ,a wild goose chase
坐立不安,4,ㄗㄨㄛˋ|ㄌㄧˋ|ㄅㄨˋ|ㄢ ,restless
聖誕老人,3,ㄕㄥˋ|ㄉㄢˋ|ㄌㄠˇ|ㄖㄣˊ,Santa Claus
一舉兩得,3,ㄧ |ㄐㄩˇ|ㄌㄧㄤˇ|ㄉㄜˊ,one move
白髮蒼蒼,3,ㄅㄞˊ|ㄈㄚˇ|ㄘㄤ |ㄘㄤ ,old and gray-haired
暴跳如雷,3,ㄅㄠˋ|ㄊㄧㄠˋ|ㄖㄨˊ|ㄌㄟˊ,to stamp with fury
篳路藍縷,3,ㄅㄧˋ|ㄌㄨˋ|ㄌㄢˊ|ㄌㄩˇ,the hardships of
並駕齊驅,3,ㄅㄧㄥˋ|ㄐㄧㄚˋ|ㄑㄧˊ|ㄑㄩ ,to run neck and neck
病入膏肓,3,ㄅㄧㄥˋ|ㄖㄨˋ|ㄍㄠ |ㄏㄨㄤ ,fig. beyond cure
步步為營,3,ㄅㄨˋ|ㄅㄨˋ|ㄨㄟˊ|ㄧㄥˊ,to advance gradually
不合時宜,3,ㄅㄨˋ|ㄏㄜˊ|ㄕˊ|ㄧˊ,outmoded
不可理喻,3,ㄅㄨˋ|ㄎㄜˇ|ㄌㄧˇ|ㄩˋ,impervious to reason
不屑一顧,3,ㄅㄨˋ|ㄒㄧㄝˋ|ㄧ |ㄍㄨˋ,to disdain as beneath
不省人事,3,ㄅㄨˋ|ㄒㄧㄥˇ|ㄖㄣˊ|ㄕˋ,to lose consciousness
參差不齊,3,ㄘㄣ |ㄘ |ㄅㄨˋ|ㄑㄧˊ,variable
察言觀色,3,ㄔㄚˊ|ㄧㄢˊ|ㄍㄨㄢ |ㄙㄜˋ,to weigh up sb's words
赤手空拳,3,ㄔˋ|ㄕㄡˇ|ㄎㄨㄥ |ㄑㄩㄢˊ,empty hand
抽絲剝繭,3,ㄔㄡ |ㄙ |ㄅㄛ |ㄐㄧㄢˇ,lit. to unwind the
出人意表,3,ㄔㄨ |ㄖㄣˊ|ㄧˋ|ㄅㄧㄠˇ,to come as a surprise
從容不迫,3,ㄘㄨㄥ |ㄖㄨㄥˊ|ㄅㄨˋ|ㄆㄛˋ,calm
大可不必,3,ㄉㄚˋ|ㄎㄜˇ|ㄅㄨˋ|ㄅㄧˋ,need not
大庭廣眾,3,ㄉㄚˋ|ㄊㄧㄥˊ|ㄍㄨㄤˇ|ㄓㄨㄥˋ,public place with
打退堂鼓,3,ㄉㄚˇ|ㄊㄨㄟˋ|ㄊㄤˊ|ㄍㄨˇ,fig. to give up
大相逕庭,3,ㄉㄚˋ|ㄒㄧㄤ |ㄐㄧㄥˋ|ㄊㄧㄥˊ,
當頭棒喝,3,ㄉㄤ |ㄊㄡˊ|ㄅㄤˋ|ㄏㄜˋ,
道貌岸然,3,ㄉㄠˋ|ㄇㄠˋ|ㄢˋ|ㄖㄢˊ,sanctimonious
得不償失,3,ㄉㄜˊ|ㄅㄨˋ|ㄔㄤˊ|ㄕ ,the gains do not make
得意忘形,3,ㄉㄜˊ|ㄧˋ|ㄨㄤˋ|ㄒㄧㄥˊ,so pleased as to lose
顛沛流離,3,ㄉㄧㄢ |ㄆㄟˋ|ㄌㄧㄡˊ|ㄌㄧˊ,homeless and miserable
喋喋不休,3,ㄉㄧㄝˊ|ㄉㄧㄝˊ|ㄅㄨˋ|ㄒㄧㄡ ,to chatter or jabber
反覆無常,3,ㄈㄢˇ|ㄈㄨˋ|ㄨˊ|ㄔㄤˊ,unstable
奮不顧身,3,ㄈㄣˋ|ㄅㄨˋ|ㄍㄨˋ|ㄕㄣ ,undaunted by dangers
忿忿不平,3,ㄈㄣˋ|ㄈㄣˋ|ㄅㄨˋ|ㄆㄧㄥˊ,
憤憤不平,3,ㄈㄣˋ|ㄈㄣˋ|ㄅㄨˋ|ㄆㄧㄥˊ,to feel indignant
豐功偉業,3,ㄈㄥ |ㄍㄨㄥ |ㄨㄟˇ|ㄧㄝˋ,
功不可沒,3,ㄍㄨㄥ |ㄅㄨˋ|ㄎㄜˇ|ㄇㄛˋ,one's contributions
功成名就,3,ㄍㄨㄥ |ㄔㄥˊ|ㄇㄧㄥˊ|ㄐㄧㄡˋ,to win success and
功虧一簣,3,ㄍㄨㄥ |ㄎㄨㄟ |ㄧ |ㄎㄨㄟˋ,lit. to ruin the
苟延殘喘,3,ㄍㄡˇ|ㄧㄢˊ|ㄘㄢˊ|ㄔㄨㄢˇ,to struggle on whilst
光天化日,3,ㄍㄨㄤ |ㄊㄧㄢ |ㄏㄨㄚˋ|ㄖˋ,the full light of day
過意不去,3,ㄍㄨㄛˋ|ㄧˋ|ㄅㄨˋ|ㄑㄩˋ,to feel very apologetic
裹足不前,3,ㄍㄨㄛˇ|ㄗㄨˊ|ㄅㄨˋ|ㄑㄧㄢˊ,to stand still without
好逸惡勞,3,ㄏㄠˋ|ㄧˋ|ㄨˋ|ㄌㄠˊ,to love ease and
和顏悅色,3,ㄏㄜˊ|ㄧㄢˊ|ㄩㄝˋ|ㄙㄜˋ,amiable manner
橫衝直撞,3,ㄏㄥˊ|ㄔㄨㄥ |ㄓˊ|ㄓㄨㄤˋ,to barge through
哄堂大笑,3,ㄏㄨㄥ |ㄊㄤˊ|ㄉㄚˋ|ㄒㄧㄠˋ,the whole room roaring
畫龍點睛,3,ㄏㄨㄚˋ|ㄌㄨㄥˊ|ㄉㄧㄢˇ|ㄐㄧㄥ ,to paint a dragon and
化為烏有,3,ㄏㄨㄚˋ|ㄨㄟˊ|ㄨ |ㄧㄡˇ,to go up in smoke
活靈活現,3,ㄏㄨㄛˊ|ㄌㄧㄥˊ|ㄏㄨㄛˊ|ㄒㄧㄢˋ,living spirit
急功近利,3,ㄐㄧˊ|ㄍㄨㄥ |ㄐㄧㄣˋ|ㄌㄧˋ,shortsighted vision
急轉直下,3,ㄐㄧˊ|ㄓㄨㄢˇ|ㄓˊ|ㄒㄧㄚˋ,dramatic change
駕輕就熟,3,ㄐㄧㄚˋ|ㄑㄧㄥ |ㄐㄧㄡˋ|ㄕㄡˊ,lit. an easy drive on
加油添醋,3,ㄐㄧㄚ |ㄧㄡˊ|ㄊㄧㄢ |ㄘㄨˋ,to add interest
見不得人,3,ㄐㄧㄢˋ|ㄅㄨˋ|ㄉㄜˊ|ㄖㄣˊ,shameful
皆大歡喜,3,ㄐㄧㄝ |ㄉㄚˋ|ㄏㄨㄢ |ㄒㄧˇ,to everyone's delight
接踵而來,3,ㄐㄧㄝ |ㄓㄨㄥˇ|ㄦˊ|ㄌㄞˊ,to come one after the
接踵而至,3,ㄐㄧㄝ |ㄓㄨㄥˇ|ㄦˊ|ㄓˋ,
盡其所能,3,ㄐㄧㄣˋ|ㄑㄧˊ|ㄙㄨㄛˇ|ㄋㄥˊ,
井井有條,3,ㄐㄧㄥˇ|ㄐㄧㄥˇ|ㄧㄡˇ|ㄊㄧㄠˊ,neat and tidy
精疲力盡,3,ㄐㄧㄥ |ㄆㄧˊ|ㄌㄧˋ|ㄐㄧㄣˋ,spirit weary
精益求精,3,ㄐㄧㄥ |ㄧˋ|ㄑㄧㄡˊ|ㄐㄧㄥ ,constantly improving
就事論事,3,ㄐㄧㄡˋ|ㄕˋ|ㄌㄨㄣˋ|ㄕˋ,to discuss sth on its
居高臨下,3,ㄐㄩ |ㄍㄠ |ㄌㄧㄣˊ|ㄒㄧㄚˋ,lit. to be in a high
舉世聞名,3,ㄐㄩˇ|ㄕˋ|ㄨㄣˊ|ㄇㄧㄥˊ,world-famous
空無一人,3,ㄎㄨㄥ |ㄨˊ|ㄧ |ㄖㄣˊ,not a soul in sight
口口聲聲,3,ㄎㄡˇ|ㄎㄡˇ|ㄕㄥ |ㄕㄥ ,to keep on saying
苦口婆心,3,ㄎㄨˇ|ㄎㄡˇ|ㄆㄛˊ|ㄒㄧㄣ ,to persuade patiently
哭笑不得,3,ㄎㄨ |ㄒㄧㄠˋ|ㄅㄨˋ|ㄉㄜˊ,lit. not to know
老生常談,3,ㄌㄠˇ|ㄕㄥ |ㄔㄤˊ|ㄊㄢˊ,an old observation
冷嘲熱諷,3,ㄌㄥˇ|ㄔㄠˊ|ㄖㄜˋ|ㄈㄥˋ,to mock and ridicule
歷歷在目,3,ㄌㄧˋ|ㄌㄧˋ|ㄗㄞˋ|ㄇㄨˋ,vivid in one's mind
林林總總,3,ㄌㄧㄣˊ|ㄌㄧㄣˊ|ㄗㄨㄥˇ|ㄗㄨㄥˇ,in great abundance
埋頭苦幹,3,ㄇㄞˊ|ㄊㄡˊ|ㄎㄨˇ|ㄍㄢˋ,up to the neck in work
捫心自問,3,ㄇㄣˊ|ㄒㄧㄣ |ㄗˋ|ㄨㄣˋ,to ask oneself honestly
男女老幼,3,ㄋㄢˊ|ㄋㄩˇ|ㄌㄠˇ|ㄧㄡˋ,men
難上加難,3,ㄋㄢˊ|ㄕㄤˋ|ㄐㄧㄚ |ㄋㄢˊ,extremely difficult
龐然大物,3,ㄆㄤˊ|ㄖㄢˊ|ㄉㄚˋ|ㄨˋ,huge monster
平淡無奇,3,ㄆㄧㄥˊ|ㄉㄢˋ|ㄨˊ|ㄑㄧˊ,ordinary and mediocre
平易近人,3,ㄆㄧㄥˊ|ㄧˋ|ㄐㄧㄣˋ|ㄖㄣˊ,easygoing
前功盡棄,3,ㄑㄧㄢˊ|ㄍㄨㄥ |ㄐㄧㄣˋ|ㄑㄧˋ,to waste all one's
千鈞一髮,3,ㄑㄧㄢ |ㄐㄩㄣ |ㄧ |ㄈㄚˇ,imminent peril
前仆後繼,3,ㄑㄧㄢˊ|ㄆㄨ |ㄏㄡˋ|ㄐㄧˋ,one falls
千奇百怪,3,ㄑㄧㄢ |ㄑㄧˊ|ㄅㄞˇ|ㄍㄨㄞˋ,fantastic oddities of
千言萬語,3,ㄑㄧㄢ |ㄧㄢˊ|ㄨㄢˋ|ㄩˇ,thousands of words
晴天霹靂,3,ㄑㄧㄥˊ|ㄊㄧㄢ |ㄆㄧ |ㄌㄧˋ,lit. thunderclap from
求之不得,3,ㄑㄧㄡˊ|ㄓ |ㄅㄨˋ|ㄉㄜˊ,lit. seek but fail to
拳打腳踢,3,ㄑㄩㄢˊ|ㄉㄚˇ|ㄐㄧㄠˇ|ㄊㄧ ,lit. to punch and kick
人來人往,3,ㄖㄣˊ|ㄌㄞˊ|ㄖㄣˊ|ㄨㄤˇ,
忍氣吞聲,3,ㄖㄣˇ|ㄑㄧˋ|ㄊㄨㄣ |ㄕㄥ ,to suffer in silence
如影隨形,3,ㄖㄨˊ|ㄧㄥˇ|ㄙㄨㄟˊ|ㄒㄧㄥˊ,to follow relentlessly
深惡痛絕,3,ㄕㄣ |ㄨˋ|ㄊㄨㄥˋ|ㄐㄩㄝˊ,to detest bitterly
生兒育女,3,ㄕㄣ |ㄍㄦˊ|ㄩˋ|ㄋㄩˇ,to bear and raise
生龍活虎,3,ㄕㄥ |ㄌㄨㄥˊ|ㄏㄨㄛˊ|ㄏㄨˇ,lit. lively dragon and
聲嘶力竭,3,ㄕㄥ |ㄙ |ㄌㄧˋ|ㄐㄧㄝˊ,to shout oneself hoarse
適得其反,3,ㄕˋ|ㄉㄜˊ|ㄑㄧˊ|ㄈㄢˇ,to produce the
適可而止,3,ㄕˋ|ㄎㄜˇ|ㄦˊ|ㄓˇ,to know when to stop
始料未及,3,ㄕˇ|ㄌㄧㄠˋ|ㄨㄟˋ|ㄐㄧˊ,unforeseen
始終如一,3,ㄕˇ|ㄓㄨㄥ |ㄖㄨˊ|ㄧ ,unswerving from start
守口如瓶,3,ㄕㄡˇ|ㄎㄡˇ|ㄖㄨˊ|ㄆㄧㄥˊ,tight-lipped
壽終正寢,3,ㄕㄡˋ|ㄓㄨㄥ |ㄓㄥˋ|ㄑㄧㄣˇ,to die of old age
四分五裂,3,ㄙˋ|ㄈㄣ |ㄨˇ|ㄌㄧㄝˋ,disunity
死裡逃生,3,ㄙˇ|ㄌㄧˇ|ㄊㄠˊ|ㄕㄥ ,mortal danger
死氣沉沉,3,ㄙˇ|ㄑㄧˋ|ㄔㄣˊ|ㄔㄣˊ,dead atmosphere
所向無敵,3,ㄙㄨㄛˇ|ㄒㄧㄤˋ|ㄨˊ|ㄉㄧˊ,to be invincible
泰然自若,3,ㄊㄞˋ|ㄖㄢˊ|ㄗˋ|ㄖㄨㄛˋ,cool and collected
曇花一現,3,ㄊㄢˊ|ㄏㄨㄚ |ㄧ |ㄒㄧㄢˋ,flash in the pan
談情說愛,3,ㄊㄢˊ|ㄑㄧㄥˊ|ㄕㄨㄛ |ㄞˋ,to murmur endearments
天花亂墜,3,ㄊㄧㄢ |ㄏㄨㄚ |ㄌㄨㄢˋ|ㄓㄨㄟˋ,hype
天昏地暗,3,ㄊㄧㄢ |ㄏㄨㄣ |ㄉㄧˋ|ㄢˋ,
天南地北,3,ㄊㄧㄢ |ㄋㄢˊ|ㄉㄧˋ|ㄅㄟˇ,distant places
天旋地轉,3,ㄊㄧㄢ |ㄒㄩㄢˊ|ㄉㄧˋ|ㄓㄨㄢˇ,the sky spins
天涯海角,3,ㄊㄧㄢ |ㄧㄚˊ|ㄏㄞˇ|ㄐㄧㄠˇ,the ends of the earth
鋌而走險,3,ㄊㄧㄣˇ|ㄍㄦˊ|ㄗㄡˇ|ㄒㄧㄢˇ,to take a risk out of
頭破血流,3,ㄊㄡˊ|ㄆㄛˋ|ㄒㄧㄝˇ|ㄌㄧㄡˊ,fig. badly bruised
推陳出新,3,ㄊㄨㄟ |ㄔㄣˊ|ㄔㄨ |ㄒㄧㄣ ,to innovate
為非作歹,3,ㄨㄟˊ|ㄈㄟ |ㄗㄨㄛˋ|ㄉㄞˇ,malefactor
無地自容,3,ㄨˊ|ㄉㄧˋ|ㄗˋ|ㄖㄨㄥˊ,ashamed and unable to
無可厚非,3,ㄨˊ|ㄎㄜˇ|ㄏㄡˋ|ㄈㄟ ,
五體投地,3,ㄨˇ|ㄊㄧˇ|ㄊㄡˊ|ㄉㄧˋ,to adulate sb
無往不利,3,ㄨˊ|ㄨㄤˇ|ㄅㄨˋ|ㄌㄧˋ,to be successful in
稀奇古怪,3,ㄒㄧ |ㄑㄧˊ|ㄍㄨˇ|ㄍㄨㄞˋ,crazy
喜氣洋洋,3,ㄒㄧˇ|ㄑㄧˋ|ㄧㄤˊ|ㄧㄤˊ,full of joy
嘻嘻哈哈,3,ㄒㄧ |ㄒㄧ |ㄏㄚ |ㄏㄚ ,
閒話家常,3,ㄒㄧㄢˊ|ㄏㄨㄚˋ|ㄐㄧㄚ |ㄔㄤˊ,
先見之明,3,ㄒㄧㄢ |ㄐㄧㄢˋ|ㄓ |ㄇㄧㄥˊ,foresight
小題大作,3,ㄒㄧㄠˇ|ㄊㄧˊ|ㄉㄚˋ|ㄗㄨㄛˋ,
心驚肉跳,3,ㄒㄧㄣ |ㄐㄧㄥ |ㄖㄡˋ|ㄊㄧㄠˋ,lit. heart alarmed
形影不離,3,ㄒㄧㄥˊ|ㄧㄥˇ|ㄅㄨˋ|ㄌㄧˊ,inseparable
揚長而去,3,ㄧㄤˊ|ㄔㄢˊ|ㄍㄦˊ|ㄑㄩˋ,to swagger off
一敗塗地,3,ㄧ |ㄅㄞˋ|ㄊㄨˊ|ㄉㄧˋ,lit. defeated
亦步亦趨,3,ㄧˋ|ㄅㄨˋ|ㄧˋ|ㄑㄩ ,to blindly follow suit
一塵不染,3,ㄧ |ㄔㄣˊ|ㄅㄨˋ|ㄖㄢˇ,spotless
以防萬一,3,ㄧˇ|ㄈㄤˊ|ㄨㄢˋ|ㄧ ,just in case
義憤填膺,3,ㄧˋ|ㄈㄣˋ|ㄊㄧㄢˊ|ㄧㄥ ,righteous indignation
一鳴驚人,3,ㄧ |ㄇㄧㄥˊ|ㄐㄧㄥ |ㄖㄣˊ,an overnight celebrity
一拍即合,3,ㄧ |ㄆㄞ |ㄐㄧˊ|ㄏㄜˊ,to hit it off
意氣風發,3,ㄧˋ|ㄑㄧˋ|ㄈㄥ |ㄈㄚ ,high-spirited
一竅不通,3,ㄧ |ㄑㄧㄠˋ|ㄅㄨˋ|ㄊㄨㄥ ,it's all Greek to me
一掃而空,3,ㄧ |ㄙㄠˇ|ㄦˊ|ㄎㄨㄥ ,to sweep clean
疑神疑鬼,3,ㄧˊ|ㄕㄣˊ|ㄧˊ|ㄍㄨㄟˇ,to suspect everyone
一網打盡,3,ㄧ |ㄨㄤˇ|ㄉㄚˇ|ㄐㄧㄣˋ,lit. to catch
一無所獲,3,ㄧ |ㄨˊ|ㄙㄨㄛˇ|ㄏㄨㄛˋ,to gain nothing
一言一行,3,ㄧ |ㄧㄢˊ|ㄧ |ㄒㄧㄥˊ,every word and action
抑揚頓挫,3,ㄧˋ|ㄧㄤˊ|ㄉㄨㄣˋ|ㄘㄨㄛˋ,
一飲而盡,3,ㄧ |ㄧˇ|ㄋㄦˊ|ㄐㄧㄣˋ,to drain the cup in
一擁而上,3,ㄧ |ㄩㄥˇ|ㄦˊ|ㄕㄤˋ,to swarm around
一知半解,3,ㄧ |ㄓ |ㄅㄢˋ|ㄐㄧㄝˇ,dilettante
有利可圖,3,ㄧㄡˇ|ㄌㄧˋ|ㄎㄜˇ|ㄊㄨˊ,profitable
優柔寡斷,3,ㄧㄡ |ㄖㄡˊ|ㄍㄨㄚˇ|ㄉㄨㄢˋ,indecisive
有說有笑,3,ㄧㄡˇ|ㄕㄨㄛ |ㄧㄡˇ|ㄒㄧㄠˋ,talking and laughing
於事無補,3,ㄩˊ|ㄕˋ|ㄨˊ|ㄅㄨˇ,unhelpful
語無倫次,3,ㄩˇ|ㄨˊ|ㄌㄨㄣˊ|ㄘˋ,incoherent speech
原封不動,3,ㄩㄢˊ|ㄈㄥ |ㄅㄨˋ|ㄉㄨㄥˋ,not an iota changed
雜亂無章,3,ㄗㄚˊ|ㄌㄨㄢˋ|ㄨˊ|ㄓㄤ ,disordered and in a mess
張牙舞爪,3,ㄓㄤ |ㄧㄚˊ|ㄨˇ|ㄓㄠˇ,to bare fangs and
照單全收,3,ㄓㄠˋ|ㄉㄢ |ㄑㄩㄢˊ|ㄕㄡ ,to accept without
震耳欲聾,3,ㄓㄜˋ|ㄋㄦˇ|ㄩˋ|ㄌㄨㄥˊ,ear-splitting
振振有詞,3,ㄓㄣˋ|ㄓㄣˋ|ㄧㄡˇ|ㄘˊ,to speak forcefully
指日可待,3,ㄓˇ|ㄖˋ|ㄎㄜˇ|ㄉㄞˋ,imminent
指指點點,3,ㄓˇ|ㄓˇ|ㄉㄧㄢˇ|ㄉㄧㄢˇ,to gesticulate
支支吾吾,3,ㄓ |ㄓ |ㄨˊ|ㄨˊ,to hem and haw
眾目睽睽,3,ㄓㄨㄥˋ|ㄇㄨˋ|ㄎㄨㄟˊ|ㄎㄨㄟˊ,
自相矛盾,3,ㄗˋ|ㄒㄧㄤ |ㄇㄠˊ|ㄉㄨㄣˋ,to contradict oneself
孜孜不倦,3,ㄗ |ㄗ |ㄅㄨˋ|ㄐㄩㄢˋ,assiduous
自作主張,3,ㄗˋ|ㄗㄨㄛˋ|ㄓㄨˇ|ㄓㄤ ,to think for oneself
罪魁禍首,3,ㄗㄨㄟˋ|ㄎㄨㄟˊ|ㄏㄨㄛˋ|ㄕㄡˇ,criminal ringleader
有期徒刑,2,ㄧㄡˇ|ㄑㄧˊ|ㄊㄨˊ|ㄒㄧㄥˊ,limited term of
拔腿就跑,2,ㄅㄚˊ|ㄊㄨㄟˇ|ㄐㄧㄡˋ|ㄆㄠˇ,
並行不悖,2,ㄅㄧㄥˋ|ㄒㄧㄥˊ|ㄅㄨˋ|ㄅㄟˋ,not mutually exclusive
不容置疑,2,ㄅㄨˋ|ㄖㄨㄥˊ|ㄓˋ|ㄧˊ,unquestionable
誠心誠意,2,ㄔㄥˊ|ㄒㄧㄣ |ㄔㄥˊ|ㄧˋ,with all sincerity
充耳不聞,2,ㄔㄨㄥ |ㄦˇ|ㄅㄨˋ|ㄨㄣˊ,to turn a deaf ear
膽戰心驚,2,ㄉㄢˇ|ㄓㄢˋ|ㄒㄧㄣ |ㄐㄧㄥ ,to tremble with fear
凡夫俗子,2,ㄈㄢˊ|ㄈㄨ |ㄙㄨˊ|ㄗˇ,common people
公諸於世,2,ㄍㄨㄥ |ㄓㄨ |ㄩˊ|ㄕˋ,to make public
拐彎抹角,2,ㄍㄨㄞˇ|ㄨㄢ |ㄇㄛˋ|ㄐㄧㄠˇ,to equivocate
渾身解數,2,ㄏㄨㄣˊ|ㄕㄣ |ㄐㄧㄝˇ|ㄕㄨˋ,to give it your all
雞毛蒜皮,2,ㄐㄧ |ㄇㄠˊ|ㄙㄨㄢˋ|ㄆㄧˊ,fig. trivial
見怪不怪,2,ㄐㄧㄢˋ|ㄍㄨㄞˋ|ㄅㄨˋ|ㄍㄨㄞˋ,to be well accustomed
錦上添花,2,ㄐㄧㄣˇ|ㄕㄤˋ|ㄊㄧㄢ |ㄏㄨㄚ ,lit. add flowers to
緊追不捨,2,ㄐㄧㄣˇ|ㄓㄨㄟ |ㄅㄨˋ|ㄕㄜˇ,
九霄雲外,2,ㄐㄧㄡˇ|ㄒㄧㄠ |ㄩㄣˊ|ㄨㄞˋ,unimaginably far away
空空如也,2,ㄎㄨㄥ |ㄎㄨㄥ |ㄖㄨˊ|ㄧㄝˇ,as empty as anything
狼狽不堪,2,ㄌㄤˊ|ㄅㄟˋ|ㄅㄨˋ|ㄎㄢ ,battered and exhausted
牢不可破,2,ㄌㄠˊ|ㄅㄨˋ|ㄎㄜˇ|ㄆㄛˋ,
樂不可支,2,ㄌㄜˋ|ㄅㄨˋ|ㄎㄜˇ|ㄓ ,overjoyed
寥寥無幾,2,ㄌㄧㄠˊ|ㄌㄧㄠˊ|ㄨˊ|ㄐㄧˇ,just a very few
另當別論,2,ㄌㄧㄥˋ|ㄉㄤ |ㄅㄧㄝˊ|ㄌㄨㄣˋ,to treat differently
恰如其分,2,ㄑㄧㄚˋ|ㄖㄨˊ|ㄑㄧˊ|ㄈㄣˋ,appropriate
千載難逢,2,ㄑㄧㄢ |ㄗㄞˇ|ㄋㄢˊ|ㄈㄥˊ,extremely rare
如日中天,2,ㄖㄨˊ|ㄖˋ|ㄓㄨㄥ |ㄊㄧㄢ ,career etc
煞有介事,2,ㄕㄚˋ|ㄧㄡˇ|ㄐㄧㄝˋ|ㄕˋ,to make a show of
身敗名裂,2,ㄕㄣ |ㄅㄞˋ|ㄇㄧㄥˊ|ㄌㄧㄝˋ,to lose one's standing
勢如破竹,2,ㄕˋ|ㄖㄨˊ|ㄆㄛˋ|ㄓㄨˊ,like a hot knife
時有所聞,2,ㄕˊ|ㄧㄡˇ|ㄙㄨㄛˇ|ㄨㄣˊ,heard from time to time
事與願違,2,ㄕˋ|ㄩˇ|ㄩㄢˋ|ㄨㄟˊ,things turn out
始作俑者,2,ㄕˇ|ㄗㄨㄛˋ|ㄩㄥˇ|ㄓㄜˇ,lit. the first person
堂而皇之,2,ㄊㄢˊ|ㄍㄦˊ|ㄏㄨㄤˊ|ㄓ ,overt
啼笑皆非,2,ㄊㄧˊ|ㄒㄧㄠˋ|ㄐㄧㄝ |ㄈㄟ ,lit. not to know
聽天由命,2,ㄊㄧㄥˋ|ㄊㄧㄢ |ㄧㄡˊ|ㄇㄧㄥˋ,to trust to luck
頭暈目眩,2,ㄊㄡˊ|ㄩㄣ |ㄇㄨˋ|ㄒㄩㄢˋ,to have a dizzy spell
望塵莫及,2,ㄨㄤˋ|ㄔㄣˊ|ㄇㄛˋ|ㄐㄧˊ,to be far inferior
笑容可掬,2,ㄒㄧㄠˋ|ㄖㄨㄥˊ|ㄎㄜˇ|ㄐㄩˊ,smiling wholeheartedly
心花怒放,2,ㄒㄧㄣ |ㄏㄨㄚ |ㄋㄨˋ|ㄈㄤˋ,to burst with joy
心灰意冷,2,ㄒㄧㄣ |ㄏㄨㄟ |ㄧˋ|ㄌㄥˇ,discouraged
心力交瘁,2,ㄒㄧㄣ |ㄌㄧˋ|ㄐㄧㄠ |ㄘㄨㄟˋ,to be both mentally
心悅誠服,2,ㄒㄧㄣ |ㄩㄝˋ|ㄔㄥˊ|ㄈㄨˊ,to submit cheerfully
心照不宣,2,ㄒㄧㄣ |ㄓㄠˋ|ㄅㄨˋ|ㄒㄩㄢ ,to have a tacit
一落千丈,2,ㄧ |ㄌㄨㄛˋ|ㄑㄧㄢ |ㄓㄤˋ,devastating decline
一文不值,2,ㄧ |ㄨㄣˊ|ㄅㄨˋ|ㄓˊ,worthless
一走了之,2,ㄧ |ㄗㄡˇ|ㄌㄧㄠˇ|ㄓ ,to quit
有鑑於此,2,ㄧㄡˇ|ㄐㄧㄢˋ|ㄩˊ|ㄘˇ,
有聲有色,2,ㄧㄡˇ|ㄕㄥ |ㄧㄡˇ|ㄙㄜˋ,having sound and color
有樣學樣,2,ㄧㄡˇ|ㄧㄤˋ|ㄒㄩㄝˊ|ㄧㄤˋ,to follow sb's example
遠走高飛,2,ㄩㄢˇ|ㄗㄡˇ|ㄍㄠ |ㄈㄟ ,to go far
暈頭轉向,2,ㄩㄣ |ㄊㄡˊ|ㄓㄨㄢˋ|ㄒㄧㄤˋ,confused and disoriented
自命不凡,2,ㄗˋ|ㄇㄧㄥˋ|ㄅㄨˋ|ㄈㄢˊ,self-important
自圓其說,2,ㄗˋ|ㄩㄢˊ|ㄑㄧˊ|ㄕㄨㄛ ,to make a story or
左思右想,2,ㄗㄨㄛˇ|ㄙ |ㄧㄡˋ|ㄒㄧㄤˇ,to ponder
冰山一角,1,ㄅㄧㄥ |ㄕㄢ |ㄧ |ㄐㄧㄠˇ,tip of the iceberg
才貌雙全,1,ㄘㄞˊ|ㄇㄠˋ|ㄕㄨㄤ |ㄑㄩㄢˊ,talented and
粗聲粗氣,1,ㄘㄨ |ㄕㄥ |ㄘㄨ |ㄑㄧˋ,
嫉惡如仇,1,ㄐㄧˊ|ㄜˋ|ㄖㄨˊ|ㄔㄡˊ,
江河日下,1,ㄐㄧㄤ |ㄏㄜˊ|ㄖˋ|ㄒㄧㄚˋ,rivers pour away by
`,
  tw_life: `
台北,8256,ㄊㄞˊ|ㄅㄟˇ,
高雄,5375,ㄍㄠ |ㄒㄩㄥˊ,
台中,2870,ㄊㄞˊ|ㄓㄨㄥ ,
台灣,1967,ㄊㄞˊ|ㄨㄢ ,
台南,1927,ㄊㄞˊ|ㄋㄢˊ,
新竹,1747,ㄒㄧㄣ |ㄓㄨˊ,
花蓮,1408,ㄏㄨㄚ |ㄌㄧㄢˊ,
嘉義,1394,ㄐㄧㄚ |ㄧˋ,
桃園,1236,ㄊㄠˊ|ㄩㄢˊ,
基隆,1077,ㄐㄧ |ㄌㄨㄥˊ,
彰化,1033,ㄓㄤ |ㄏㄨㄚˋ,
屏東,1011,ㄆㄧㄥˊ|ㄉㄨㄥ ,
雲林,866,ㄩㄣˊ|ㄌㄧㄣˊ,
宜蘭,835,ㄧˊ|ㄌㄢˊ,
淡水,813,ㄉㄢˋ|ㄕㄨㄟˇ,
學校,800,ㄒㄩㄝˊ|ㄒㄧㄠˋ,school
澎湖,678,ㄆㄥˊ|ㄏㄨˊ,
台東,666,ㄊㄞˊ|ㄉㄨㄥ ,
玉山,606,ㄩˋ|ㄕㄢ ,
南投,524,ㄋㄢˊ|ㄊㄡˊ,
金門,524,ㄐㄧㄣ |ㄇㄣˊ,
苗栗,471,ㄇㄧㄠˊ|ㄌㄧˋ,
板橋,422,ㄅㄢˇ|ㄑㄧㄠˊ,
科學,410,ㄎㄜ |ㄒㄩㄝˊ,science
阿里山,405,ㄚ |ㄌㄧˇ|ㄕㄢ ,
墾丁,370,ㄎㄣˇ|ㄉㄧㄥ ,
電影,352,ㄉㄧㄢˋ|ㄧㄥˇ,movie
實驗,348,ㄕˊ|ㄧㄢˋ,experiment
中壢,347,ㄓㄨㄥ |ㄌㄧˋ,
電腦,343,ㄉㄧㄢˋ|ㄋㄠˇ,computer
士林,321,ㄕˋ|ㄌㄧㄣˊ,
羅東,301,ㄌㄨㄛˊ|ㄉㄨㄥ ,
陽明山,298,ㄧㄤˊ|ㄇㄧㄥˊ|ㄕㄢ ,
颱風,294,ㄊㄞˊ|ㄈㄥ ,typhoon
蘭嶼,287,ㄌㄢˊ|ㄩˇ,
內湖,286,ㄋㄟˋ|ㄏㄨˊ,
人工智慧,283,ㄖㄣˊ|ㄍㄨㄥ |ㄓˋ|ㄏㄨㄟˋ,
三峽,282,ㄙㄢ |ㄒㄧㄚˊ,
音樂會,278,ㄧㄣ |ㄩㄝˋ|ㄏㄨㄟˋ,
校慶,276,ㄒㄧㄠˋ|ㄑㄧㄥˋ,
合唱團,274,ㄏㄜˊ|ㄔㄤˋ|ㄊㄨㄢˊ,
松山,243,ㄙㄨㄥ |ㄕㄢ ,
聖誕節,240,ㄕㄥˋ|ㄉㄢˋ|ㄐㄧㄝˊ,
網路,235,ㄨㄤˇ|ㄌㄨˋ,internet
南港,226,ㄋㄢˊ|ㄍㄤˇ,
太陽,215,ㄊㄞˋ|ㄧㄤˊ,sun
海豚,211,ㄏㄞˇ|ㄊㄨㄣˊ,
小說,210,ㄒㄧㄠˇ|ㄕㄨㄛ ,novel
綠島,205,ㄌㄩˋ|ㄉㄠˇ,
畢業,201,ㄅㄧˋ|ㄧㄝˋ,to graduate
輔導室,198,ㄈㄨˇ|ㄉㄠˇ|ㄕˋ,
企鵝,192,ㄑㄧˋ|ㄜˊ,
地震,192,ㄉㄧˋ|ㄓㄣˋ,earthquake
水彩,180,ㄕㄨㄟˇ|ㄘㄞˇ,
小狗,178,ㄒㄧㄠˇ|ㄍㄡˇ,
北投,176,ㄅㄟˇ|ㄊㄡˊ,
羽球,171,ㄩˇ|ㄑㄧㄡˊ,
森林,170,ㄙㄣ |ㄌㄧㄣˊ,forest
汽車,168,ㄑㄧˋ|ㄔㄜ ,car
太魯閣,167,ㄊㄞˋ|ㄌㄨˇ|ㄍㄜˊ,
馬祖,164,ㄇㄚˇ|ㄗㄨˇ,
桌球,163,ㄓㄨㄛ |ㄑㄧㄡˊ,
海洋,162,ㄏㄞˇ|ㄧㄤˊ,ocean
素描,154,ㄙㄨˋ|ㄇㄧㄠˊ,
段考,153,ㄉㄨㄢˋ|ㄎㄠˇ,
作業,150,ㄗㄨㄛˋ|ㄧㄝˋ,school assignment
彩虹,146,ㄘㄞˇ|ㄏㄨㄥˊ,
飛機,144,ㄈㄟ |ㄐㄧ ,aircraft
教室,138,ㄐㄧㄠˋ|ㄕˋ,classroom
礁溪,136,ㄐㄧㄠ |ㄒㄧ ,
功課,136,ㄍㄨㄥ |ㄎㄜˋ,homework
老虎,135,ㄌㄠˇ|ㄏㄨˇ,tiger
成績,133,ㄔㄥˊ|ㄐㄧ ,achievement
火車,133,ㄏㄨㄛˇ|ㄔㄜ ,train
貓咪,131,ㄇㄠ |ㄇㄧ ,
機器人,131,ㄐㄧ |ㄑㄧˋ|ㄖㄣˊ,
日月潭,130,ㄖˋ|ㄩㄝˋ|ㄊㄢˊ,
體育館,130,ㄊㄧˇ|ㄩˋ|ㄍㄨㄢˇ,
鹿港,129,ㄌㄨˋ|ㄍㄤˇ,
火鍋,129,ㄏㄨㄛˇ|ㄍㄨㄛ ,
華山,125,ㄏㄨㄚˊ|ㄕㄢ ,
大溪,120,ㄉㄚˋ|ㄒㄧ ,
安平,120,ㄢ |ㄆㄧㄥˊ,
考試,118,ㄎㄠˇ|ㄕˋ,examination
溪頭,117,ㄒㄧ |ㄊㄡˊ,
知本,116,ㄓ |ㄅㄣˇ,
象棋,109,ㄒㄧㄤˋ|ㄑㄧˊ,
手機,100,ㄕㄡˇ|ㄐㄧ ,cell phone
池上,98,ㄔˊ|ㄕㄤˋ,
安全帽,98,ㄢ |ㄑㄩㄢˊ|ㄇㄠˋ,
鳳梨,91,ㄈㄥˋ|ㄌㄧˊ,pineapple
淡水河,90,ㄉㄢˋ|ㄕㄨㄟˇ|ㄏㄜˊ,
攝影,89,ㄕㄜˋ|ㄧㄥˇ,to take a photograph
科展,88,ㄎㄜ |ㄓㄢˇ,
跑步,88,ㄆㄠˇ|ㄅㄨˋ,to run
班長,87,ㄅㄢ |ㄓㄤˇ,
大象,87,ㄉㄚˋ|ㄒㄧㄤˋ,elephant
媽祖,83,ㄇㄚ |ㄗㄨˇ,
香菇,81,ㄒㄧㄤ |ㄍㄨ ,
鶯歌,80,ㄧㄥ |ㄍㄜ ,
香蕉,80,ㄒㄧㄤ |ㄐㄧㄠ ,banana
腳踏車,80,ㄐㄧㄠˇ|ㄊㄚˋ|ㄔㄜ ,bicycle
中秋節,78,ㄓㄨㄥ |ㄑㄧㄡ |ㄐㄧㄝˊ,
習作,75,ㄒㄧˊ|ㄗㄨㄛˋ,
圖書館,75,ㄊㄨˊ|ㄕㄨ |ㄍㄨㄢˇ,library
雪山,73,ㄒㄩㄝˇ|ㄕㄢ ,
綠茶,71,ㄌㄩˋ|ㄔㄚˊ,
番茄,70,ㄈㄢ |ㄑㄧㄝˊ,tomato
圍棋,69,ㄨㄟˊ|ㄑㄧˊ,
螢火蟲,69,ㄧㄥˊ|ㄏㄨㄛˇ|ㄔㄨㄥˊ,
鹿野,68,ㄌㄨˋ|ㄧㄝˇ,
柚子,68,ㄧㄡˋ|ㄗ˙,
玉米,67,ㄩˋ|ㄇㄧˇ,corn
蘋果,66,ㄆㄧㄥˊ|ㄍㄨㄛˇ,apple
走廊,66,ㄗㄡˇ|ㄌㄤˊ,corridor
地瓜,65,ㄉㄧˋ|ㄍㄨㄚ ,sweet potato
測驗,65,ㄘㄜˋ|ㄧㄢˋ,test
鋼琴,65,ㄍㄤ |ㄑㄧㄣˊ,piano
長笛,65,ㄔㄤˊ|ㄉㄧˊ,
珊瑚,65,ㄕㄢ |ㄏㄨˊ,coral
蝴蝶,64,ㄏㄨˊ|ㄉㄧㄝˊ,butterfly
牛奶,63,ㄋㄧㄡˊ|ㄋㄞˇ,milk
滑板,63,ㄏㄨㄚˊ|ㄅㄢˇ,
月亮,63,ㄩㄝˋ|ㄌㄧㄤˋ,moon
芭樂,62,ㄅㄚ |ㄌㄜˋ,
港口,62,ㄍㄤˇ|ㄎㄡˇ,port
母親節,62,ㄇㄨˇ|ㄑㄧㄣ |ㄐㄧㄝˊ,
烏龜,62,ㄨ |ㄍㄨㄟ ,tortoise
軟體,61,ㄖㄨㄢˇ|ㄊㄧˇ,software
禮堂,60,ㄌㄧˇ|ㄊㄤˊ,
機場,60,ㄐㄧ |ㄔㄤˇ,airport
野柳,58,ㄧㄝˇ|ㄌㄧㄡˇ,
蜜蜂,58,ㄇㄧˋ|ㄈㄥ ,bee
葡萄,57,ㄆㄨˊ|ㄊㄠˊ,grape
鯨魚,57,ㄐㄧㄥ |ㄩˊ,
無尾熊,56,ㄨˊ|ㄨㄟˇ|ㄒㄩㄥˊ,
青蛙,55,ㄑㄧㄥ |ㄨㄚ ,frog
游泳,53,ㄧㄡˊ|ㄩㄥˇ,to swim
教師節,53,ㄐㄧㄠˋ|ㄕ |ㄐㄧㄝˊ,
螢幕,53,ㄧㄥˊ|ㄇㄨˋ,screen
合歡山,52,ㄏㄜˊ|ㄏㄨㄢ |ㄕㄢ ,
太平山,52,ㄊㄞˋ|ㄆㄧㄥˊ|ㄕㄢ ,
公車,52,ㄍㄨㄥ |ㄔㄜ ,local bus
車站,52,ㄔㄜ |ㄓㄢˋ,station
壽司,51,ㄕㄡˋ|ㄙ ,
樓梯,51,ㄌㄡˊ|ㄊㄧ ,stairs
端午節,51,ㄉㄨㄢ |ㄨˇ|ㄐㄧㄝˊ,
鯊魚,51,ㄕㄚ |ㄩˊ,
牛肉麵,50,ㄋㄧㄡˊ|ㄖㄡˋ|ㄇㄧㄢˋ,
分數,49,ㄈㄣ |ㄕㄨˋ,grade
七夕,48,ㄑㄧ |ㄒㄧˋ,
奧萬大,47,ㄠˋ|ㄨㄢˋ|ㄉㄚˋ,
燒烤,47,ㄕㄠ |ㄎㄠˇ,
便當,47,ㄅㄧㄢˋ|ㄉㄤ ,bento
獅子,46,ㄕ |ㄗ˙,lion
龍眼,45,ㄌㄨㄥˊ|ㄧㄢˇ,
平板,45,ㄆㄧㄥˊ|ㄅㄢˇ,
荔枝,42,ㄌㄧˋ|ㄓ ,
馬鈴薯,42,ㄇㄚˇ|ㄌㄧㄥˊ|ㄕㄨˇ,potato
筆記,42,ㄅㄧˇ|ㄐㄧˋ,to take down
放學,42,ㄈㄤˋ|ㄒㄩㄝˊ,to dismiss students at
兔子,42,ㄊㄨˋ|ㄗ˙,hare
杉林溪,41,ㄕㄢ |ㄌㄧㄣˊ|ㄒㄧ ,
迪化街,41,ㄉㄧˊ|ㄏㄨㄚˋ|ㄐㄧㄝ ,
紅茶,37,ㄏㄨㄥˊ|ㄔㄚˊ,black tea
校車,36,ㄒㄧㄠˋ|ㄔㄜ ,
蜻蜓,35,ㄑㄧㄥ |ㄊㄧㄥˊ,
章魚,35,ㄓㄤ |ㄩˊ,
程式,35,ㄔㄥˊ|ㄕˋ,form
西門町,34,ㄒㄧ |ㄇㄣˊ|ㄉㄧㄥ ,
高麗菜,34,ㄍㄠ |ㄌㄧˊ|ㄘㄞˋ,cabbage
南瓜,34,ㄋㄢˊ|ㄍㄨㄚ ,pumpkin
聯絡簿,34,ㄌㄧㄢˊ|ㄌㄨㄛˋ|ㄅㄨˋ,
單車,34,ㄉㄢ |ㄔㄜ ,bike
樹蛙,34,ㄕㄨˋ|ㄨㄚ ,
星星,34,ㄒㄧㄥ |ㄒㄧㄥ˙,star
釋迦,33,ㄕˋ|ㄐㄧㄚ ,
自強號,33,ㄗˋ|ㄑㄧㄤˊ|ㄏㄠˋ,
海龜,33,ㄏㄞˇ|ㄍㄨㄟ ,
課本,32,ㄎㄜˋ|ㄅㄣˇ,textbook
幹部,32,ㄍㄢˋ|ㄅㄨˋ,cadre
保健室,32,ㄅㄠˇ|ㄐㄧㄢˋ|ㄕˋ,
籃球,32,ㄌㄢˊ|ㄑㄧㄡˊ,basketball
拔河,32,ㄅㄚˊ|ㄏㄜˊ,
機車,32,ㄐㄧ |ㄔㄜ ,motorcycle
袋鼠,32,ㄉㄞˋ|ㄕㄨˇ,
水餃,31,ㄕㄨㄟˇ|ㄐㄧㄠˇ,
西瓜,31,ㄒㄧ |ㄍㄨㄚ ,watermelon
蓮霧,31,ㄌㄧㄢˊ|ㄨˋ,
珍珠奶茶,30,ㄓㄣ |ㄓㄨ |ㄋㄞˇ|ㄔㄚˊ,
芋圓,30,ㄩˋ|ㄩㄢˊ,
燒仙草,30,ㄕㄠ |ㄒㄧㄢ |ㄘㄠˇ,
乾麵,30,ㄍㄢ |ㄇㄧㄢˋ,
蛋餅,30,ㄉㄢˋ|ㄅㄧㄥˇ,
雞排,30,ㄐㄧ |ㄆㄞˊ,
鹽酥雞,30,ㄧㄢˊ|ㄙㄨ |ㄐㄧ ,
鹹酥雞,30,ㄒㄧㄢˊ|ㄙㄨ |ㄐㄧ ,
豬血糕,30,ㄓㄨ |ㄒㄧㄝˇ|ㄍㄠ ,
蘿蔔糕,30,ㄌㄨㄛˊ|ㄅㄛˊ|ㄍㄠ ,
碗粿,30,ㄨㄢˇ|ㄍㄨㄛˇ,
潤餅,30,ㄖㄨㄣˋ|ㄅㄧㄥˇ,
鳳梨酥,30,ㄈㄥˋ|ㄌㄧˊ|ㄙㄨ ,
蛋黃酥,30,ㄉㄢˋ|ㄏㄨㄤˊ|ㄙㄨ ,
薑母鴨,30,ㄐㄧㄤ |ㄇㄨˇ|ㄧㄚ ,
麻辣鍋,30,ㄇㄚˊ|ㄌㄚˋ|ㄍㄨㄛ ,
鐵板燒,30,ㄊㄧㄝˇ|ㄅㄢˇ|ㄕㄠ ,
魯肉飯,30,ㄌㄨˇ|ㄖㄡˋ|ㄈㄢˋ,
酪梨,30,ㄌㄨㄛˋ|ㄌㄧˊ,
白蘿蔔,30,ㄅㄞˊ|ㄌㄨㄛˊ|ㄅㄛˊ,
小黃瓜,30,ㄒㄧㄠˇ|ㄏㄨㄤˊ|ㄍㄨㄚ ,
大蒜,30,ㄉㄚˋ|ㄙㄨㄢˋ,
園遊會,30,ㄩㄢˊ|ㄧㄡˊ|ㄏㄨㄟˋ,
漫畫,30,ㄇㄢˋ|ㄏㄨㄚˋ,caricature
會考,30,ㄏㄨㄟˋ|ㄎㄠˇ,
直笛,30,ㄓˊ|ㄉㄧˊ,
跨年,30,ㄎㄨㄚˋ|ㄋㄧㄢˊ,
天燈,30,ㄊㄧㄢ |ㄉㄥ ,
黑面琵鷺,30,ㄏㄟ |ㄇㄧㄢˋ|ㄆㄧˊ|ㄌㄨˋ,
鍬形蟲,30,ㄑㄧㄠ |ㄒㄧㄥˊ|ㄔㄨㄥˊ,
螃蟹,30,ㄆㄤˊ|ㄒㄧㄝˋ,crab
沙灘,30,ㄕㄚ |ㄊㄢ ,beach
網頁,30,ㄨㄤˇ|ㄧㄝˋ,
午休,29,ㄨˇ|ㄒㄧㄡ ,
木瓜,28,ㄇㄨˋ|ㄍㄨㄚ ,papaya
紅蘿蔔,28,ㄏㄨㄥˊ|ㄌㄨㄛˊ|ㄅㄛˊ,
社團,28,ㄕㄜˋ|ㄊㄨㄢˊ,association
長頸鹿,28,ㄔㄤˊ|ㄐㄧㄥˇ|ㄌㄨˋ,
恐龍,28,ㄎㄨㄥˇ|ㄌㄨㄥˊ,dinosaur
濕地,28,ㄕ |ㄉㄧˋ,
望遠鏡,28,ㄨㄤˋ|ㄩㄢˇ|ㄐㄧㄥˋ,binoculars
草莓,27,ㄘㄠˇ|ㄇㄟˊ,strawberry
書法,27,ㄕㄨ |ㄈㄚˇ,calligraphy
廟會,27,ㄇㄧㄠˋ|ㄏㄨㄟˋ,
寒流,27,ㄏㄢˊ|ㄌㄧㄡˊ,
橘子,26,ㄐㄩˊ|ㄗ˙,tangerine
國慶日,26,ㄍㄨㄛˊ|ㄑㄧㄥˋ|ㄖˋ,
九份,25,ㄐㄧㄡˇ|ㄈㄣˋ,
辣椒,25,ㄌㄚˋ|ㄐㄧㄠ ,hot pepper
鉛筆,25,ㄑㄧㄢ |ㄅㄧˇ,pencil
橡皮擦,25,ㄒㄧㄤˋ|ㄆㄧˊ|ㄘㄚ ,
繪本,25,ㄏㄨㄟˋ|ㄅㄣˇ,
燈籠,25,ㄉㄥ |ㄌㄨㄥˊ,lantern
武陵農場,24,ㄨˇ|ㄌㄧㄥˊ|ㄋㄨㄥˊ|ㄔㄤˇ,
小籠包,24,ㄒㄧㄠˇ|ㄌㄨㄥˊ|ㄅㄠ ,
臭豆腐,24,ㄔㄡˋ|ㄉㄡˋ|ㄈㄨˇ,
薯條,24,ㄕㄨˇ|ㄊㄧㄠˊ,
補習,24,ㄅㄨˇ|ㄒㄧˊ,to take extra lessons
油飯,23,ㄧㄡˊ|ㄈㄢˋ,
白菜,23,ㄅㄞˊ|ㄘㄞˋ,
膠帶,23,ㄐㄧㄠ |ㄉㄞˋ,adhesive tape
瑜珈,23,ㄩˊ|ㄐㄧㄚ ,
梅花鹿,23,ㄇㄟˊ|ㄏㄨㄚ |ㄌㄨˋ,
顯微鏡,23,ㄒㄧㄢˇ|ㄨㄟˊ|ㄐㄧㄥˋ,microscope
小琉球,22,ㄒㄧㄠˇ|ㄌㄧㄡˊ|ㄑㄧㄡˊ,
豆花,22,ㄉㄡˋ|ㄏㄨㄚ ,
拉麵,22,ㄌㄚ |ㄇㄧㄢˋ,
升旗,22,ㄕㄥ |ㄑㄧˊ,
福利社,22,ㄈㄨˊ|ㄌㄧˋ|ㄕㄜˋ,
書包,22,ㄕㄨ |ㄅㄠ ,schoolbag
剪刀,22,ㄐㄧㄢˇ|ㄉㄠ ,scissors
足球,22,ㄗㄨˊ|ㄑㄧㄡˊ,soccer
纜車,22,ㄌㄢˇ|ㄔㄜ ,
集集,21,ㄐㄧˊ|ㄐㄧˊ,
爬山,21,ㄆㄚˊ|ㄕㄢ ,to go hiking
小提琴,21,ㄒㄧㄠˇ|ㄊㄧˊ|ㄑㄧㄣˊ,fiddle
旗津,20,ㄑㄧˊ|ㄐㄧㄣ ,
高山茶,20,ㄍㄠ |ㄕㄢ |ㄔㄚˊ,
冬瓜茶,20,ㄉㄨㄥ |ㄍㄨㄚ |ㄔㄚˊ,
愛玉,20,ㄞˋ|ㄩˋ,
粉圓,20,ㄈㄣˇ|ㄩㄢˊ,
紅豆湯,20,ㄏㄨㄥˊ|ㄉㄡˋ|ㄊㄤ ,
綠豆湯,20,ㄌㄩˋ|ㄉㄡˋ|ㄊㄤ ,
刨冰,20,ㄅㄠˋ|ㄅㄧㄥ ,
霜淇淋,20,ㄕㄨㄤ |ㄑㄧˊ|ㄌㄧㄣˊ,
蚵仔煎,20,ㄎㄜ |ㄗㄞˇ|ㄐㄧㄢ ,
滷肉飯,20,ㄌㄨˇ|ㄖㄡˋ|ㄈㄢˋ,
陽春麵,20,ㄧㄤˊ|ㄔㄨㄣ |ㄇㄧㄢˋ,
炒飯,20,ㄔㄠˇ|ㄈㄢˋ,
炒麵,20,ㄔㄠˇ|ㄇㄧㄢˋ,
鍋貼,20,ㄍㄨㄛ |ㄊㄧㄝ ,
燒餅,20,ㄕㄠ |ㄅㄧㄥˇ,
油條,20,ㄧㄡˊ|ㄊㄧㄠˊ,
吐司,20,ㄊㄨˇ|ㄙ ,
滷味,20,ㄌㄨˇ|ㄨㄟˋ,
甜不辣,20,ㄊㄧㄢˊ|ㄅㄨˊ|ㄌㄚˋ,
肉圓,20,ㄖㄡˋ|ㄩㄢˊ,
肉粽,20,ㄖㄡˋ|ㄗㄨㄥˋ,
米糕,20,ㄇㄧˇ|ㄍㄠ ,
割包,20,ㄍㄜ |ㄅㄠ ,
蔥油餅,20,ㄘㄨㄥ |ㄧㄡˊ|ㄅㄧㄥˇ,
雞蛋糕,20,ㄐㄧ |ㄉㄢˋ|ㄍㄠ ,
魚丸湯,20,ㄩˊ|ㄨㄢˊ|ㄊㄤ ,
蛤蜊湯,20,ㄍㄜˊ|ㄌㄧˊ|ㄊㄤ ,
四神湯,20,ㄙˋ|ㄕㄣˊ|ㄊㄤ ,
酸辣湯,20,ㄙㄨㄢ |ㄌㄚˋ|ㄊㄤ ,
味噌湯,20,ㄨㄟˋ|ㄘㄥ |ㄊㄤ ,
麻油雞,20,ㄇㄚˊ|ㄧㄡˊ|ㄐㄧ ,
羊肉爐,20,ㄧㄤˊ|ㄖㄡˋ|ㄌㄨˊ,
咖哩飯,20,ㄍㄚ |ㄌㄧˇ|ㄈㄢˋ,
蛋包飯,20,ㄉㄢˋ|ㄅㄠ |ㄈㄢˋ,
雞腿飯,20,ㄐㄧ |ㄊㄨㄟˇ|ㄈㄢˋ,
排骨飯,20,ㄆㄞˊ|ㄍㄨˇ|ㄈㄢˋ,
豆漿,20,ㄉㄡˋ|ㄐㄧㄤ ,soy milk
柳丁,20,ㄌㄧㄡˇ|ㄉㄧㄥ ,
水蜜桃,20,ㄕㄨㄟˇ|ㄇㄧˋ|ㄊㄠˊ,
菠菜,20,ㄅㄛ |ㄘㄞˋ,
空心菜,20,ㄎㄨㄥ |ㄒㄧㄣ |ㄘㄞˋ,
花椰菜,20,ㄏㄨㄚ |ㄧㄝˊ|ㄘㄞˋ,
青蔥,20,ㄑㄧㄥ |ㄘㄨㄥ ,
值日生,20,ㄓˊ|ㄖˋ|ㄕㄥ ,
朝會,20,ㄓㄠ |ㄏㄨㄟˋ,
鉛筆盒,20,ㄑㄧㄢ |ㄅㄧˇ|ㄏㄜˊ,
膠水,20,ㄐㄧㄠ |ㄕㄨㄟˇ,
模擬考,20,ㄇㄛˊ|ㄋㄧˇ|ㄎㄠˇ,
棒球,20,ㄅㄤˋ|ㄑㄧㄡˊ,baseball
躲避球,20,ㄉㄨㄛˇ|ㄅㄧˋ|ㄑㄧㄡˊ,
跳繩,20,ㄊㄧㄠˋ|ㄕㄥˊ,
扯鈴,20,ㄔㄜˇ|ㄌㄧㄥˊ,
飛盤,20,ㄈㄟ |ㄆㄢˊ,
釣魚,20,ㄉㄧㄠˋ|ㄩˊ,to fish
魔術,20,ㄇㄛˊ|ㄕㄨˋ,magic
捷運,20,ㄐㄧㄝˊ|ㄩㄣˋ,metro
區間車,20,ㄑㄩ |ㄐㄧㄢ |ㄔㄜ ,
碼頭,20,ㄇㄚˇ|ㄊㄡ˙,dock
元宵節,20,ㄩㄢˊ|ㄒㄧㄠ |ㄐㄧㄝˊ,
清明節,20,ㄑㄧㄥ |ㄇㄧㄥˊ|ㄐㄧㄝˊ,
重陽節,20,ㄔㄨㄥˊ|ㄧㄤˊ|ㄐㄧㄝˊ,
冬至,20,ㄉㄨㄥ |ㄓˋ,
父親節,20,ㄈㄨˋ|ㄑㄧㄣ |ㄐㄧㄝˊ,
兒童節,20,ㄦˊ|ㄊㄨㄥˊ|ㄐㄧㄝˊ,
鞭炮,20,ㄅㄧㄢ |ㄆㄠˋ,firecrackers
圍爐,20,ㄨㄟˊ|ㄌㄨˊ,
年夜飯,20,ㄋㄧㄢˊ|ㄧㄝˋ|ㄈㄢˋ,
掃墓,20,ㄙㄠˇ|ㄇㄨˋ,
龍舟,20,ㄌㄨㄥˊ|ㄓㄡ ,
香包,20,ㄒㄧㄤ |ㄅㄠ ,
賞月,20,ㄕㄤˇ|ㄩㄝˋ,
石虎,20,ㄕˊ|ㄏㄨˇ,
穿山甲,20,ㄔㄨㄢ |ㄕㄢ |ㄐㄧㄚˇ,
梅雨,20,ㄇㄟˊ|ㄩˇ,
檸檬,19,ㄋㄧㄥˊ|ㄇㄥˊ,lemon
洋蔥,19,ㄧㄤˊ|ㄘㄨㄥ ,onion
操場,19,ㄘㄠ |ㄔㄤˇ,playground
鍵盤,19,ㄐㄧㄢˋ|ㄆㄢˊ,keyboard
饅頭,18,ㄇㄢˊ|ㄊㄡ˙,steamed bun
筆記本,18,ㄅㄧˇ|ㄐㄧˋ|ㄅㄣˇ,notebook
高鐵,18,ㄍㄠ |ㄊㄧㄝˇ,high speed rail
紅包,18,ㄏㄨㄥˊ|ㄅㄠ ,bonus payment
披薩,17,ㄆㄧ |ㄙㄚˋ,pizza
溫泉,17,ㄨㄣ |ㄑㄩㄢˊ,hot spring
熊貓,17,ㄒㄩㄥˊ|ㄇㄠ ,panda
瀑布,17,ㄆㄨˋ|ㄅㄨˋ,waterfall
硬體,17,ㄧㄥˋ|ㄊㄧˇ,hardware
漢堡,16,ㄏㄢˋ|ㄅㄠˇ,hamburger
複習,16,ㄈㄨˋ|ㄒㄧˊ,
掃地,16,ㄙㄠˇ|ㄉㄧˋ,to sweep the floor
拼圖,16,ㄆㄧㄣ |ㄊㄨˊ,jigsaw puzzle
夕陽,16,ㄒㄧˋ|ㄧㄤˊ,sunset
黑板,15,ㄏㄟ |ㄅㄢˇ,blackboard
考卷,15,ㄎㄠˇ|ㄐㄩㄢˋ,exam paper
積木,14,ㄐㄧ |ㄇㄨˋ,toy building blocks
日出,14,ㄖˋ|ㄔㄨ ,sunrise
芒果,13,ㄇㄤˊ|ㄍㄨㄛˇ,mango
運動會,13,ㄩㄣˋ|ㄉㄨㄥˋ|ㄏㄨㄟˋ,sports competition
動畫,13,ㄉㄨㄥˋ|ㄏㄨㄚˋ,animation
春節,13,ㄔㄨㄣ |ㄐㄧㄝˊ,Chinese New Year
字典,12,ㄗˋ|ㄉㄧㄢˇ,dictionary
吉他,12,ㄐㄧˊ|ㄊㄚ ,guitar
湯圓,12,ㄊㄤ |ㄩㄢˊ,boiled or deep-fried
粽子,12,ㄗㄨㄥˋ|ㄗ˙,glutinous rice and
網球,11,ㄨㄤˇ|ㄑㄧㄡˊ,tennis ball
櫻桃,10,ㄧㄥ |ㄊㄠˊ,cherry
烏龍茶,9,ㄨ |ㄌㄨㄥˊ|ㄔㄚˊ,oolong tea
牛排,9,ㄋㄧㄡˊ|ㄆㄞˊ,steak
春聯,9,ㄔㄨㄣ |ㄌㄧㄢˊ,Spring Festival couplet
耳機,9,ㄦˇ|ㄐㄧ ,earphone
露營,8,ㄌㄨˋ|ㄧㄥˊ,to camp out
煙火,8,ㄧㄢ |ㄏㄨㄛˇ,smoke and fire
滑鼠,8,ㄏㄨㄚˊ|ㄕㄨˇ,mouse
奶茶,7,ㄋㄞˇ|ㄔㄚˊ,milk tea
粉筆,7,ㄈㄣˇ|ㄅㄧˇ,chalk
野餐,7,ㄧㄝˇ|ㄘㄢ ,to picnic
除夕,7,ㄔㄨˊ|ㄒㄧˋ,Lunar New Year’s Eve
銀河,7,ㄧㄣˊ|ㄏㄜˊ,Milky Way
星空,7,ㄒㄧㄥ |ㄎㄨㄥ ,starry sky
包子,6,ㄅㄠ |ㄗ˙,steamed stuffed bun
原子筆,6,ㄩㄢˊ|ㄗˇ|ㄅㄧˇ,ballpoint pen
月餅,6,ㄩㄝˋ|ㄅㄧㄥˇ,mooncake
流星,6,ㄌㄧㄡˊ|ㄒㄧㄥ ,meteor
雲端,6,ㄩㄣˊ|ㄉㄨㄢ ,high in the clouds
壓歲錢,5,ㄧㄚ |ㄙㄨㄟˋ|ㄑㄧㄢˊ,money given to
預習,4,ㄩˋ|ㄒㄧˊ,to prepare a lesson
排球,3,ㄆㄞˊ|ㄑㄧㄡˊ,volleyball
溜冰,3,ㄌㄧㄡ |ㄅㄧㄥ ,ice skating
`
};

const parsedZhDecks = {};
let activeZhDeckId = 'tbcl_3000';
let activeWordPool = [];
let defaultWordPool = [];

const BUILTIN_ZH_EN_CACHE = {};

function ensureZhEnCache() {
  if (Object.keys(BUILTIN_ZH_EN_CACHE).length > 0) return;
  for (const raw of Object.values(ZH_DECKS_RAW)) {
    for (const line of raw.split(/\r?\n/)) {
      const m = line.trim().match(/^([\u4e00-\u9fff]{2,8}),\d+(?:\.\d+)?,([^,]+),(.+)$/);
      if (m) {
        if (!BUILTIN_ZHUYIN_MAP[m[1]]) BUILTIN_ZHUYIN_MAP[m[1]] = m[2];
        if (!BUILTIN_ZH_EN_CACHE[m[1]]) BUILTIN_ZH_EN_CACHE[m[1]] = m[3].trim();
      }
    }
  }
}

function buildWordPoolFromRaw(rawText, isCustom = false) {
  if (isCustom) ensureZhEnCache();

  const items = [];
  const lines = rawText.split(/\r?\n/);

  let hasExplicitFreq = false;
  const wordStats = new Map();
  let orderCounter = 0;

  const recordWord = (word, explicitFreq, zh, en) => {
    if (zh) BUILTIN_ZHUYIN_MAP[word] = zh;
    const existing = wordStats.get(word);
    if (existing) {
      existing.freqSum += 1;
      if (explicitFreq !== null && (existing.explicitFreq === null || explicitFreq > existing.explicitFreq)) {
        existing.explicitFreq = explicitFreq;
      }
      if (en && !existing.en) existing.en = en;
    } else {
      wordStats.set(word, {
        word,
        freqSum: 1,
        explicitFreq,
        en: en || (isCustom ? (BUILTIN_ZH_EN_CACHE[word] || '') : ''),
        order: orderCounter++
      });
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // 1. 內建 4 欄格式：詞彙,詞頻,注音(,英文釋義)
    if (!isCustom) {
      const fullMatch = trimmed.match(/^([\u4e00-\u9fff]{2,8}),(\d+(?:\.\d+)?),([^,]+)(?:,(.*))?$/);
      if (fullMatch) {
        hasExplicitFreq = true;
        recordWord(fullMatch[1], parseFloat(fullMatch[2]), fullMatch[3], (fullMatch[4] || '').trim());
        continue;
      }
    }

    // 2. 自訂 3 欄格式：詞彙,詞頻,英文釋義
    const threeColEn = trimmed.match(/^([\u4e00-\u9fff]{2,8})[,\t]+(\d+(?:\.\d+)?)[,\t]+([a-zA-Z].*)$/);
    if (threeColEn) {
      hasExplicitFreq = true;
      recordWord(threeColEn[1], parseFloat(threeColEn[2]), null, threeColEn[3].trim());
      continue;
    }

    // 3. 自訂 2 欄格式（有詞頻）：詞彙,詞頻
    const csvMatch = trimmed.match(/^([\u4e00-\u9fff]{2,8})[,\t\s]+(\d+(?:\.\d+)?)$/);
    if (csvMatch) {
      hasExplicitFreq = true;
      recordWord(csvMatch[1], parseFloat(csvMatch[2]), null, '');
      continue;
    }

    // 4. 自訂 2 欄格式（無詞頻，直接附英文釋義）：詞彙,english  或  詞彙 english
    const glossMatch = trimmed.match(/^([\u4e00-\u9fff]{2,8})(?:[,\t]+|\s+)([a-zA-Z].*)$/);
    if (glossMatch) {
      recordWord(glossMatch[1], null, null, glossMatch[2].trim());
      continue;
    }

    // 5. 純中文文章或空白分隔詞彙（自動統計出現次數作為詞頻）
    const tokens = trimmed.match(/[\u4e00-\u9fff]{2,8}/g);
    if (tokens) {
      for (const tok of tokens) {
        if (tok.length > 6 && isCustom) {
          for (let i = 0; i < tok.length - 1; i += 2) {
            const seg = tok.slice(i, Math.min(i + 2, tok.length));
            if (seg.length >= 2) recordWord(seg, null, null, '');
          }
        } else {
          recordWord(tok, null, null, '');
        }
      }
    }
  }

  const list = Array.from(wordStats.values());
  if (hasExplicitFreq) {
    list.sort((a, b) => (b.explicitFreq || b.freqSum) - (a.explicitFreq || a.freqSum));
  } else {
    list.sort((a, b) => (b.freqSum - a.freqSum) || (a.order - b.order));
  }

  let rank = 1;
  for (const entry of list) {
    items.push({
      word: entry.word,
      rank,
      explicitFreq: entry.explicitFreq !== null ? entry.explicitFreq : entry.freqSum,
      en: entry.en || ''
    });
    rank++;
  }

  return items;
}

function selectZhDeck(deckId) {
  const id = ZH_DECKS_RAW[deckId] ? deckId : 'tbcl_3000';
  activeZhDeckId = id;
  if (!parsedZhDecks[id]) {
    parsedZhDecks[id] = buildWordPoolFromRaw(ZH_DECKS_RAW[id], false);
  }
  defaultWordPool = parsedZhDecks[id];
  activeWordPool = [...defaultWordPool];
}

function initWordCorpus(initialDeckId = 'tbcl_3000') {
  selectZhDeck(initialDeckId);
}

function sampleWeightedIndex(pool, mode) {
  const n = pool.length;
  if (n <= 1) return 0;

  if (mode === 'uniform') {
    return Math.floor(Math.random() * n);
  }

  let totalWeight = 0;
  const weights = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    const item = pool[i];
    let w;
    if (mode === 'zipf') {
      w = item.explicitFreq
        ? Math.max(item.explicitFreq, 1)
        : 1 / Math.pow(item.rank + 12, 0.88);
    } else {
      w = item.explicitFreq
        ? 1 / Math.pow(Math.max(item.explicitFreq, 1), 0.5)
        : Math.pow(item.rank + 10, 0.75);
    }
    weights[i] = w;
    totalWeight += w;
  }

  let r = Math.random() * totalWeight;
  for (let i = 0; i < n; i++) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return n - 1;
}
