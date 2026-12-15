// =============================================================================
// Typing Studio — Teacher Assignment Studio, Lv.4 Article Engine & Batch Grader
// 100% 離線純前端：免後端伺服器、免註冊，透過 #hw= 網址／作業碼／.hw.json 派發與批改
// =============================================================================

const TS_SUBMISSION_SALT = 'TS_EDU_V1_2026_OFFLINE';

function fnv1aHex(str, len = 4) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).toUpperCase().padStart(8, '0').slice(0, len);
}

function bytesToBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64u) {
  const pad = '='.repeat((4 - (b64u.length % 4)) % 4);
  const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function compressUtf8(str) {
  const bytes = new TextEncoder().encode(str);
  if (typeof CompressionStream === 'function') {
    try {
      const cs = new CompressionStream('deflate-raw');
      const writer = cs.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(cs.readable).arrayBuffer();
      return { compressed: true, bytes: new Uint8Array(buf) };
    } catch (_) {}
  }
  return { compressed: false, bytes };
}

async function decompressUtf8(bytes, compressed) {
  if (compressed && typeof DecompressionStream === 'function') {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new TextDecoder().decode(buf);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * 產生短作業代碼與 #hw= 分享連結（優先使用 deflate-raw 壓縮，自動相容無壓縮格式）
 */
async function encodeHomeworkCode(hwObj) {
  const base = {
    v: 1,
    t: String(hwObj.t || 'Typing Assignment').trim().slice(0, 80),
    by: String(hwObj.by || '').trim().slice(0, 40),
    kb: hwObj.kb || 'zhuyin',
    lv: Math.min(4, Math.max(1, Number(hwObj.lv) || 1)),
    ls: Math.max(1, Number(hwObj.ls) || 1),
    rd: Math.min(20, Math.max(1, Number(hwObj.rd) || 1)),
    pa: Math.min(100, Math.max(50, Number(hwObj.pa) || 90)),
    ps: Math.max(0, Number(hwObj.ps) || 0),
    ex: Number(hwObj.ex) || 0,
    wl: String(hwObj.wl || '').trim().slice(0, 2000),
    tx: String(hwObj.tx || '').trim().slice(0, 1500)
  };
  // 依作業內容決定性雜湊產生固定 ID：相同內容永遠產出相同 ID 與連結，改任一字即換新 ID
  const contentSig = [
    base.t, base.by, base.kb, base.lv, base.ls, base.rd,
    base.pa, base.ps, base.ex, base.wl, base.tx
  ].join('\u001f');
  const clean = {
    v: base.v,
    id: hwObj.id || ('HW' + fnv1aHex(contentSig, 4)),
    t: base.t,
    by: base.by,
    kb: base.kb,
    lv: base.lv,
    ls: base.ls,
    rd: base.rd,
    pa: base.pa,
    ps: base.ps,
    ex: base.ex,
    wl: base.wl,
    tx: base.tx
  };
  const json = JSON.stringify(clean);
  const { compressed, bytes } = await compressUtf8(json);
  const prefix = compressed ? 'TSHWZ1-' : 'TSHW1-';
  return { hw: clean, code: prefix + bytesToBase64Url(bytes) };
}

async function decodeHomeworkCode(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') return null;
  let str = rawInput.trim();
  // 支援直接貼整條 URL（擷取 #hw=...）
  const hashMatch = str.match(/#hw=([A-Za-z0-9\-_]+)/);
  if (hashMatch) str = hashMatch[1];

  // 支援直接貼 JSON（.hw.json）
  if (str.startsWith('{')) {
    try {
      const parsed = JSON.parse(str);
      if (parsed && parsed.kb && parsed.lv) return parsed;
    } catch (_) { return null; }
  }

  let compressed = false;
  let payload = '';
  if (str.startsWith('TSHWZ1-')) {
    compressed = true;
    payload = str.slice(7);
  } else if (str.startsWith('TSHW1-')) {
    compressed = false;
    payload = str.slice(6);
  } else {
    return null;
  }

  try {
    const bytes = base64UrlToBytes(payload);
    const json = await decompressUtf8(bytes, compressed);
    const parsed = JSON.parse(json);
    if (!parsed || !parsed.kb || !parsed.lv) return null;
    return parsed;
  } catch (e) {
    console.warn('decodeHomeworkCode failed:', e);
    return null;
  }
}

function buildHomeworkShareUrl(code) {
  const DEFAULT_ONLINE_BASE = 'https://peterkuo.github.io/typing-studio/';
  if (typeof location === 'undefined' || !location.href) {
    return `${DEFAULT_ONLINE_BASE}#hw=${code}`;
  }
  const proto = String(location.protocol || '').toLowerCase();
  const host = String(location.hostname || '').toLowerCase();
  // 若在本機雙擊離線檔 (file://) 或本機開發伺服器 (localhost/127.0.0.1) 出題，
  // 分享連結自動改用線上正式網址，讓學生點開即可線上作答；若佈署在學校自架網站或 Cloudflare Pages 則維持原網址。
  if (proto === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '::1') {
    return `${DEFAULT_ONLINE_BASE}#hw=${code}`;
  }
  const base = location.href.split('#')[0].split('?')[0];
  return `${base}#hw=${code}`;
}

/**
 * 計算等級評分 (S+ / S / A / B / C)，完整依自訂準確率與速度門檻動態分級
 */
function computeTypingGrade(acc, speed, passAcc = 90, passSpeed = 0) {
  const a = Number(acc) || 0;
  const s = Number(speed) || 0;
  const pa = Math.max(50, Math.min(100, Number(passAcc) || 90));
  const ps = Math.max(0, Number(passSpeed) || 0);
  if (ps > 0) {
    const sPlusSpeed = Math.max(ps + 15, Math.round(ps * 1.5));
    const sSpeed = Math.max(ps + 5, Math.round(ps * 1.2));
    if (a >= Math.max(98, pa) && s >= sPlusSpeed) return 'S+';
    if (a >= Math.max(95, pa) && s >= sSpeed) return 'S';
    if (a >= pa && s >= ps) return 'A';
    if (a >= Math.max(75, pa - 10) && s >= Math.round(ps * 0.7)) return 'B';
    return 'C';
  }
  if (a >= 98 && s >= 80) return 'S+';
  if (a >= 96 && s >= 50) return 'S';
  if (a >= pa) return 'A';
  if (a >= Math.max(75, pa - 10)) return 'B';
  return 'C';
}

/**
 * 產生防篡改交卷驗證碼 (TS1|學生|作業ID|準確率|速度|秒數|PASS/RETRY|弱點鍵|4碼校驗)
 */
function generateSubmissionCode({ studentName, hwId, acc, speed, timeSec, passed, weakCodes = [] }) {
  const safeStudent = String(studentName || 'Student')
    .replace(/[|\r\n\t]/g, ' ')
    .trim()
    .slice(0, 32) || 'Student';
  const safeHwId = String(hwId || 'FREE').replace(/[|\s]/g, '').slice(0, 12) || 'FREE';
  const safeAcc = (Math.round((Number(acc) || 0) * 10) / 10).toFixed(1);
  const safeSpeed = String(Math.max(0, Math.round(Number(speed) || 0)));
  const safeSec = String(Math.max(1, Math.round(Number(timeSec) || 1)));
  const safePass = passed ? 'PASS' : 'RETRY';
  const safeWeak = (Array.isArray(weakCodes) ? weakCodes.slice(0, 3) : [])
    .map(c => String(c).replace(/[^A-Za-z0-9]/g, ''))
    .filter(Boolean)
    .join(',') || '-';

  const body = `TS1|${safeStudent}|${safeHwId}|${safeAcc}|${safeSpeed}|${safeSec}|${safePass}|${safeWeak}`;
  const sig = fnv1aHex(`${body}|${TS_SUBMISSION_SALT}`, 4);
  return `${body}|${sig}`;
}

function verifyAndParseSubmissionToken(token) {
  const parts = String(token || '').trim().split('|');
  if (parts.length !== 9 || parts[0] !== 'TS1') return null;
  const [ver, student, hwId, accStr, speedStr, secStr, status, weakStr, sig] = parts;
  const body = parts.slice(0, 8).join('|');
  const expectedSig = fnv1aHex(`${body}|${TS_SUBMISSION_SALT}`, 4);
  const valid = (sig === expectedSig);
  const acc = parseFloat(accStr) || 0;
  const speed = parseInt(speedStr, 10) || 0;
  const timeSec = parseInt(secStr, 10) || 0;
  const passed = status === 'PASS';
  const weakKeys = (weakStr && weakStr !== '-') ? weakStr.split(',').filter(Boolean) : [];
  const grade = computeTypingGrade(acc, speed, 90, 0);
  return {
    raw: token,
    student,
    hwId,
    acc,
    speed,
    timeSec,
    passed,
    weakKeys,
    grade,
    valid
  };
}

/**
 * 批次解析老師貼上的一整段 LINE / Google Classroom 交卷文字
 */
function parseBatchSubmissions(rawText, dedupeBest = true) {
  // 允許學生姓名欄位（第 2 欄）包含空白，例如 "502-08 王小明"、"Ahmed Ali"、"Иван Петров"
  const matches = String(rawText || '').match(/TS1\|[^\r\n|]+(?:\|[^\r\n|\s]+){6}\|[0-9A-Fa-f]{4}/g) || [];
  const parsed = matches.map(verifyAndParseSubmissionToken).filter(Boolean);

  let rows = parsed;
  if (dedupeBest) {
    const byStudent = new Map();
    for (const r of parsed) {
      const key = `${r.hwId}::${r.student.toLowerCase()}`;
      const prev = byStudent.get(key);
      if (!prev) {
        byStudent.set(key, { ...r, attempts: 1 });
      } else {
        const attempts = prev.attempts + 1;
        // 優先保留已驗證、達標、準確率高、速度快的紀錄
        const scoreR = (r.valid ? 1e6 : 0) + (r.passed ? 1e5 : 0) + r.acc * 100 + r.speed;
        const scoreP = (prev.valid ? 1e6 : 0) + (prev.passed ? 1e5 : 0) + prev.acc * 100 + prev.speed;
        byStudent.set(key, scoreR >= scoreP ? { ...r, attempts } : { ...prev, attempts });
      }
    }
    rows = [...byStudent.values()];
  } else {
    rows = parsed.map(r => ({ ...r, attempts: 1 }));
  }

  const validRows = rows.filter(r => r.valid);
  const passedCount = validRows.filter(r => r.passed).length;
  const avgAcc = validRows.length
    ? Math.round((validRows.reduce((s, r) => s + r.acc, 0) / validRows.length) * 10) / 10
    : 0;
  const avgSpeed = validRows.length
    ? Math.round(validRows.reduce((s, r) => s + r.speed, 0) / validRows.length)
    : 0;

  const weakFreq = {};
  for (const r of validRows) {
    for (const k of r.weakKeys) weakFreq[k] = (weakFreq[k] || 0) + 1;
  }
  const topWeakKeys = Object.entries(weakFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([code, count]) => ({ code, count }));

  return {
    totalTokens: parsed.length,
    rows,
    validCount: validRows.length,
    tamperedCount: rows.length - validRows.length,
    passedCount,
    passRate: validRows.length ? Math.round((passedCount / validRows.length) * 100) : 0,
    avgAcc,
    avgSpeed,
    topWeakKeys
  };
}

function formatSecondsMMSS(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function exportGradedRowsToCSV(rows, hwTitle = 'TypingStudio_Grades') {
  const esc = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = ['Student', 'Assignment_ID', 'Status', 'Grade', 'Accuracy_%', 'Speed', 'Time', 'Attempts', 'Verified', 'Weak_Keys'];
  const lines = [header.join(',')];
  for (const r of rows) {
    lines.push([
      esc(r.student),
      esc(r.hwId),
      esc(r.passed ? 'PASS' : 'RETRY'),
      esc(r.grade),
      esc(r.acc.toFixed(1)),
      esc(r.speed),
      esc(formatSecondsMMSS(r.timeSec)),
      esc(r.attempts || 1),
      esc(r.valid ? 'OK' : 'TAMPERED'),
      esc(r.weakKeys.join(' '))
    ].join(','));
  }
  // 加上 UTF-8 BOM，讓 Windows Excel 直接雙擊不亂碼
  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const safeName = String(hwTitle || 'grades').replace(/[^\w\u4e00-\u9fff\-]+/g, '_').slice(0, 40);
  a.download = `${safeName}_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

// =============================================================================
// Lv.4 完整文章抄打拆解引擎 (支援全部 15 種鍵盤)
// =============================================================================

let _zhWordMapCache = null;
let _zhCharMapCache = null;
let _zhSymToCodeCache = null;

function ensureZhArticleMaps() {
  if (!_zhSymToCodeCache && typeof KEY_ROWS !== 'undefined') {
    _zhSymToCodeCache = {};
    for (const row of KEY_ROWS) {
      for (const k of row) {
        if (k.zh) _zhSymToCodeCache[k.zh] = k.code;
      }
    }
    _zhSymToCodeCache[' '] = 'Space';
  }
  if (_zhWordMapCache && _zhCharMapCache) return;
  _zhWordMapCache = new Map();
  _zhCharMapCache = new Map();
  if (typeof ZH_DECKS_RAW !== 'undefined') {
    for (const raw of Object.values(ZH_DECKS_RAW)) {
      const lines = String(raw || '').trim().split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const parts = lines[i].split(',');
        const w = (parts[0] || '').trim();
        const zRaw = (parts[2] || '').trim();
        if (!w || !zRaw) continue;
        const syls = zRaw.split('|');
        const cArr = Array.from(w);
        if (syls.length !== cArr.length) continue;
        if (!_zhWordMapCache.has(w)) _zhWordMapCache.set(w, syls);
        for (let j = 0; j < cArr.length; j++) {
          if (!_zhCharMapCache.has(cArr[j])) _zhCharMapCache.set(cArr[j], syls[j]);
        }
      }
    }
  }
  if (typeof TW_WORD_OVERRIDES !== 'undefined') {
    for (const [w, syls] of Object.entries(TW_WORD_OVERRIDES)) {
      _zhWordMapCache.set(w, syls);
    }
  }
  // 常見高頻單字與口語破音預設（強制覆蓋單字預設值，避免「給/還/都/和/著/了」被罕見書面詞如「供給/首都/歸還」搶先覆寫；多字詞仍優先查 _zhWordMapCache）
  const COMMON_SINGLE_ZH = {
    '很':'ㄏㄣˇ','的':'ㄉㄜ˙','了':'ㄌㄜ˙','嗎':'ㄇㄚ˙','呢':'ㄋㄜ˙','吧':'ㄅㄚ˙','啊':'ㄚ˙','啦':'ㄌㄚ˙',
    '呀':'ㄧㄚ˙','哇':'ㄨㄚ˙','喔':'ㄛ˙','嘛':'ㄇㄚ˙','嗯':'ㄣ','也':'ㄧㄝˇ','都':'ㄉㄡ','就':'ㄐㄧㄡˋ',
    '才':'ㄘㄞˊ','再':'ㄗㄞˋ','又':'ㄧㄡˋ','還':'ㄏㄞˊ','最':'ㄗㄨㄟˋ','更':'ㄍㄥˋ','把':'ㄅㄚˇ','被':'ㄅㄟˋ',
    '給':'ㄍㄟˇ','跟':'ㄍㄣ','和':'ㄏㄢˋ','與':'ㄩˇ','或':'ㄏㄨㄛˋ','但':'ㄉㄢˋ','卻':'ㄑㄩㄝˋ','而':'ㄦˊ',
    '在':'ㄗㄞˋ','從':'ㄘㄨㄥˊ','向':'ㄒㄧㄤˋ','往':'ㄨㄤˇ','到':'ㄉㄠˋ','對':'ㄉㄨㄟˋ','比':'ㄅㄧˇ','讓':'ㄖㄤˋ',
    '您':'ㄋㄧㄣˊ','她':'ㄊㄚ','牠':'ㄊㄚ','它':'ㄊㄚ','誰':'ㄕㄟˊ','哪':'ㄋㄚˇ','這':'ㄓㄜˋ','那':'ㄋㄚˋ',
    '每':'ㄇㄟˇ','各':'ㄍㄜˋ','某':'ㄇㄡˇ','些':'ㄒㄧㄝ','個':'ㄍㄜ˙','隻':'ㄓ','條':'ㄊㄧㄠˊ','張':'ㄓㄤ',
    '趟':'ㄊㄤˋ','遍':'ㄅㄧㄢˋ','著':'ㄓㄜ˙','過':'ㄍㄨㄛˋ','嘿':'ㄏㄟ','喂':'ㄨㄟˊ','咦':'ㄧˊ','喲':'ㄧㄛ˙',
    '好':'ㄏㄠˇ','沒':'ㄇㄟˊ','只':'ㄓˇ','少':'ㄕㄠˇ','看':'ㄎㄢˋ','要':'ㄧㄠˋ','為':'ㄨㄟˋ','會':'ㄏㄨㄟˋ',
    '得':'ㄉㄜˊ','長':'ㄔㄤˊ','行':'ㄒㄧㄥˊ','樂':'ㄌㄜˋ','覺':'ㄐㄩㄝˊ','重':'ㄓㄨㄥˋ','種':'ㄓㄨㄥˇ','空':'ㄎㄨㄥ',
    '杯':'ㄅㄟ','盃':'ㄅㄟ','酒':'ㄐㄧㄡˇ','帳':'ㄓㄤˋ','賬':'ㄓㄤˋ','账':'ㄓㄤˋ','寄':'ㄐㄧˋ','發':'ㄈㄚ','发':'ㄈㄚ','劃':'ㄏㄨㄚˋ','划':'ㄏㄨㄚˋ',
    '稅':'ㄕㄨㄟˋ','税':'ㄕㄨㄟˋ','匯':'ㄏㄨㄟˋ','汇':'ㄏㄨㄟˋ','惠':'ㄏㄨㄟˋ','插':'ㄔㄚ','頌':'ㄙㄨㄥˋ','颂':'ㄙㄨㄥˋ','駁':'ㄅㄛˊ','驳':'ㄅㄛˊ'
  };
  for (const [c, z] of Object.entries(COMMON_SINGLE_ZH)) {
    _zhCharMapCache.set(c, z);
  }
  const COMMON_POLY_WORDS = {
    '給我':['ㄍㄟˇ','ㄨㄛˇ'],'給你':['ㄍㄟˇ','ㄋㄧˇ'],'給他':['ㄍㄟˇ','ㄊㄚ'],'給她':['ㄍㄟˇ','ㄊㄚ'],
    '供給':['ㄍㄨㄥ','ㄐㄧˇ'],'補給':['ㄅㄨˇ','ㄐㄧˇ'],'配給':['ㄆㄟˋ','ㄐㄧˇ'],
    '首都':['ㄕㄡˇ','ㄉㄨ'],'都市':['ㄉㄨ','ㄕˋ'],'歸還':['ㄍㄨㄟ','ㄏㄨㄢˊ'],'還原':['ㄏㄨㄢˊ','ㄩㄢˊ']
  };
  for (const [w, syls] of Object.entries(COMMON_POLY_WORDS)) {
    _zhWordMapCache.set(w, syls);
  }
}

function zhuyinSylToCodes(syl) {
  ensureZhArticleMaps();
  const s = String(syl || '').trim();
  if (!s) return [];
  const out = [];
  const syms = Array.from(s);
  let hasTone = false;
  for (const sym of syms) {
    if (sym === 'ˊ' || sym === 'ˇ' || sym === 'ˋ' || sym === '˙') hasTone = true;
    const code = _zhSymToCodeCache && _zhSymToCodeCache[sym];
    if (code) out.push({ code, sym });
  }
  // 台灣大千注音一聲需按空白鍵
  if (out.length > 0 && !hasTone) {
    out.push({ code: 'Space', sym: '␣' });
  }
  return out;
}

function viCharToTelexSeq(ch) {
  const low = String(ch || '').toLowerCase();
  if (low === 'đ') return 'dd';
  const VI_MAP = {
    'á':'as','à':'af','ả':'ar','ã':'ax','ạ':'aj',
    'ă':'aw','ắ':'aws','ằ':'awf','ẳ':'awr','ẵ':'awx','ặ':'awj',
    'â':'aa','ấ':'aas','ầ':'aaf','ẩ':'aar','ẫ':'aax','ậ':'aaj',
    'é':'es','è':'ef','ẻ':'er','ẽ':'ex','ẹ':'ej',
    'ê':'ee','ế':'ees','ề':'eef','ể':'eer','ễ':'eex','ệ':'eej',
    'í':'is','ì':'if','ỉ':'ir','ĩ':'ix','ị':'ij',
    'ó':'os','ò':'of','ỏ':'or','õ':'ox','ọ':'oj',
    'ô':'oo','ố':'oos','ồ':'oof','ổ':'oor','ỗ':'oox','ộ':'ooj',
    'ơ':'ow','ớ':'ows','ờ':'owf','ở':'owr','ỡ':'owx','ợ':'owj',
    'ú':'us','ù':'uf','ủ':'ur','ũ':'ux','ụ':'uj',
    'ư':'uw','ứ':'uws','ừ':'uwf','ử':'uwr','ữ':'uwx','ự':'uwj',
    'ý':'ys','ỳ':'yf','ỷ':'yr','ỹ':'yx','ỵ':'yj'
  };
  return VI_MAP[low] || low;
}

function mapArticleCharToCodes(ch, layout, gPack, romajiStyle) {
  if (!ch || ch === '\r' || ch === '\n') return [];
  if (ch === ' ' || ch === '\t') {
    if (layout === 'zhuyin') return [];
    return [{ code: 'Space', sym: '␣' }];
  }
  // 標點符號保留閱讀顯示但不要求敲擊，避免撞到被覆蓋的字母鍵（如 Ö/Ç/M/Ñ/ß）
  if (/^[,.;:!?'"‘’“”()\[\]{}«»—–…\-\/\\@#$%^&*_+=<>~`、。，．！？；：「」『』（）【】《》·•]+$/.test(ch)) {
    return [];
  }

  if (layout === 'zhuyin') {
    if (typeof wordToZhuyinItem === 'function') {
      const item = wordToZhuyinItem(ch);
      if (item && item.chars && item.chars[0] && item.chars[0].codes && item.chars[0].codes.length) {
        return item.chars[0].codes.map(c => ({ code: c.code, sym: c.sym }));
      }
    }
    return [];
  }

  if (layout === 'ko_2set') {
    if (typeof hangulCharToJamos === 'function' && typeof KO_JAMO_TO_CODE !== 'undefined') {
      const jamos = hangulCharToJamos(ch);
      if (jamos && jamos.length) {
        const mapped = [];
        for (const j of jamos) {
          const shiftCode = (typeof KO_SHIFT_JAMO !== 'undefined') ? KO_SHIFT_JAMO[j] : null;
          if (shiftCode) { mapped.push({ code: shiftCode, sym: j, shift: true }); continue; }
          const code = KO_JAMO_TO_CODE[j];
          if (code) mapped.push({ code, sym: j });
        }
        if (mapped.length) return mapped;
      }
    }
    return [];
  }

  if (layout === 'ja_romaji') {
    const low = ch.toLowerCase();
    const code = (typeof EN_CHAR_TO_CODE !== 'undefined') ? EN_CHAR_TO_CODE[low] : null;
    return code ? [{ code, sym: low }] : [];
  }

  if (gPack) {
    // 越南文：依目前模式拆成真實 Telex 或 VNI 鍵位序列
    if (gPack.layoutId === 'vi_telex') {
      const isVni = (typeof getActiveKbVariant === 'function') && getActiveKbVariant('vi_telex') === 'vni';
      const seq = (isVni && typeof viCharToVniSeq === 'function') ? viCharToVniSeq(ch) : viCharToTelexSeq(ch);
      const mapped = [];
      for (const sc of seq) {
        const code = (typeof EN_CHAR_TO_CODE !== 'undefined') ? EN_CHAR_TO_CODE[sc] : null;
        if (code) mapped.push({ code, sym: sc });
      }
      return mapped;
    }

    // 統一使用 resolveGlobalCharSpec（支援 Shift 層鍵盤如印地語 InScript、泰文 Kedmanee，以及俄/阿/法/德/土等）
    if (typeof resolveGlobalCharSpec === 'function') {
      const spec = resolveGlobalCharSpec(gPack, ch);
      if (spec && spec.code) return [{ code: spec.code, sym: ch, shift: !!spec.shift }];
      return [];
    }

    // 優先使用語系包專屬 charToCode（支援阿拉伯語 أ/إ/آ/ج/د/ط、土耳其語 ı/İ 等）
    if (typeof gPack.charToCode === 'function') {
      const c = gPack.charToCode(ch);
      if (c) return [{ code: c, sym: ch }];
    }

    const activeOv = (typeof getEffectiveKeyOverrides === 'function')
      ? getEffectiveKeyOverrides(gPack)
      : (gPack.keyOverrides || {});

    // 非拉丁語系（如俄文 ЙЦУКЕН / Phonetic ЯВЕРТЫ）：直接反查覆蓋表（不分大小寫，並相容 Ё→Е）
    if (gPack.nonLatinKeycaps && activeOv) {
      const up = ch.toUpperCase() === 'Ё' ? 'Е' : ch.toUpperCase();
      for (const [kCode, kLabel] of Object.entries(activeOv)) {
        if (String(kLabel).toUpperCase() === up) {
          return [{ code: kCode, sym: ch }];
        }
      }
      return [];
    }

    // 拉丁語系統一使用 mapLatinCharWithOverrides（確保去重音後仍重查 AZERTY/QWERTZ/QWERTY 覆蓋表）
    if (!gPack.nonLatinKeycaps && typeof mapLatinCharWithOverrides === 'function') {
      const c = mapLatinCharWithOverrides(ch, activeOv);
      if (c) return [{ code: c, sym: ch }];
    }
    return [];
  }

  // en_qwerty & es_qwerty
  const low = ch.toLowerCase();
  if (layout === 'es_qwerty' && low === 'ñ') {
    return [{ code: 'Semicolon', sym: 'ñ' }];
  }
  const base = low.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const code = (typeof EN_CHAR_TO_CODE !== 'undefined')
    ? (EN_CHAR_TO_CODE[low] || EN_CHAR_TO_CODE[base])
    : null;
  return code ? [{ code, sym: ch }] : [];
}

/**
 * 將整篇文章轉成打字引擎可直接執行的 tokens 與 flatTargets
 */
function buildArticleTypingData(rawText, layout, romajiStyle = 'hepburn') {
  const text = String(rawText || '').replace(/\r\n/g, '\n').trim();
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const chars = Array.from(text);
  const tokens = [];
  const targets = [];

  // 注音模式先以 3~2 字詞優先查多音字（例如「音樂」「快樂」），再查單字表，提升台灣在地讀音準確度
  if (layout === 'zhuyin') {
    ensureZhArticleMaps();
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (/[\u4e00-\u9fff]/.test(ch)) {
        let matchedSyls = null;
        let matchLen = 1;
        for (const len of [4, 3, 2]) {
          if (i + len <= chars.length) {
            const sub = chars.slice(i, i + len).join('');
            if (_zhWordMapCache && _zhWordMapCache.has(sub)) {
              matchedSyls = _zhWordMapCache.get(sub);
              matchLen = len;
              break;
            }
          }
        }
        if (!matchedSyls && _zhCharMapCache && _zhCharMapCache.has(ch)) {
          matchedSyls = [_zhCharMapCache.get(ch)];
          matchLen = 1;
        }

        if (matchedSyls && matchedSyls.length === matchLen) {
          for (let j = 0; j < matchLen; j++) {
            const cChar = chars[i + j];
            const rawCodes = zhuyinSylToCodes(matchedSyls[j]);
            const tokenIdx = tokens.length;
            const startTarget = targets.length;
            const codeList = rawCodes.map(c => {
              const targetIndex = targets.length;
              targets.push({ code: c.code, displayZh: c.sym, tokenIdx, charIdx: j, isArticle: true, shift: !!c.shift });
              return { code: c.code, sym: c.sym, targetIndex };
            });
            tokens.push({
              ch: cChar,
              typable: codeList.length > 0,
              codes: codeList,
              startTarget,
              endTarget: targets.length - 1
            });
          }
          i += matchLen;
          continue;
        }
      }
      // 非中文字（標點、換行、數字等）保留顯示但自動略過
      tokens.push({ ch, typable: false, codes: [], startTarget: -1, endTarget: -1 });
      i++;
    }
  } else if (layout === 'zh_pinyin') {
    // 漢語拼音模式：支援直接輸入中文字文章／短句（自動轉成對應拼音鍵位），同時也相容純拼音字母輸入
    ensureZhArticleMaps();
    const zhuyinToPy = (syl) => {
      const clean = String(syl || '').replace(/[ˊˇˋ˙\s]/g, '');
      const initMap = { 'ㄅ':'b','ㄆ':'p','ㄇ':'m','ㄈ':'f','ㄉ':'d','ㄊ':'t','ㄋ':'n','ㄌ':'l','ㄍ':'g','ㄎ':'k','ㄏ':'h','ㄐ':'j','ㄑ':'q','ㄒ':'x','ㄓ':'zh','ㄔ':'ch','ㄕ':'sh','ㄖ':'r','ㄗ':'z','ㄘ':'c','ㄙ':'s' };
      const finMap = {
        'ㄚ':'a','ㄛ':'o','ㄜ':'e','ㄝ':'e','ㄞ':'ai','ㄟ':'ei','ㄠ':'ao','ㄡ':'ou','ㄢ':'an','ㄣ':'en','ㄤ':'ang','ㄥ':'eng','ㄦ':'er',
        'ㄧ':'i','ㄧㄚ':'ia','ㄧㄛ':'io','ㄧㄝ':'ie','ㄧㄞ':'iai','ㄧㄠ':'iao','ㄧㄡ':'iu','ㄧㄢ':'ian','ㄧㄣ':'in','ㄧㄤ':'iang','ㄧㄥ':'ing',
        'ㄨ':'u','ㄨㄚ':'ua','ㄨㄛ':'uo','ㄨㄞ':'uai','ㄨㄟ':'ui','ㄨㄢ':'uan','ㄨㄣ':'un','ㄨㄤ':'uang','ㄨㄥ':'ong',
        'ㄩ':'v','ㄩㄝ':'ve','ㄩㄢ':'van','ㄩㄣ':'vn','ㄩㄥ':'iong'
      };
      const zeroFinMap = {
        'ㄧ':'yi','ㄧㄚ':'ya','ㄧㄛ':'yo','ㄧㄝ':'ye','ㄧㄠ':'yao','ㄧㄡ':'you','ㄧㄢ':'yan','ㄧㄣ':'yin','ㄧㄤ':'yang','ㄧㄥ':'ying',
        'ㄨ':'wu','ㄨㄚ':'wa','ㄨㄛ':'wo','ㄨㄞ':'wai','ㄨㄟ':'wei','ㄨㄢ':'wan','ㄨㄣ':'wen','ㄨㄤ':'wang','ㄨㄥ':'weng',
        'ㄩ':'yu','ㄩㄝ':'yue','ㄩㄢ':'yuan','ㄩㄣ':'yun','ㄩㄥ':'yong'
      };
      let ini = '', rest = clean;
      if (rest.length > 0 && initMap[rest[0]]) {
        ini = initMap[rest[0]];
        rest = rest.slice(1);
      }
      if (!rest) {
        return ['zh','ch','sh','r','z','c','s'].includes(ini) ? (ini + 'i') : ini;
      }
      if (!ini) return zeroFinMap[rest] || finMap[rest] || '';
      let fin = finMap[rest] || '';
      if ((ini === 'j' || ini === 'q' || ini === 'x') && fin.startsWith('v')) fin = 'u' + fin.slice(1);
      if (ini === 'b' || ini === 'p' || ini === 'm' || ini === 'f') {
        if (fin === 'uo') fin = 'o';
      }
      return ini + fin;
    };
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (/[\u4e00-\u9fff]/.test(ch)) {
        const tradCh = (typeof convertZhPinyinScript === 'function') ? convertZhPinyinScript(ch, 'trad') : ch;
        let matchedSyls = null;
        let matchLen = 1;
        for (const len of [4, 3, 2]) {
          if (i + len <= chars.length) {
            const sub = chars.slice(i, i + len).join('');
            const tradSub = (typeof convertZhPinyinScript === 'function') ? convertZhPinyinScript(sub, 'trad') : sub;
            if (_zhWordMapCache && _zhWordMapCache.has(tradSub)) {
              matchedSyls = _zhWordMapCache.get(tradSub);
              matchLen = len;
              break;
            }
          }
        }
        if (!matchedSyls && _zhCharMapCache) {
          const singleSyl = _zhCharMapCache.get(tradCh) || _zhCharMapCache.get(ch);
          if (singleSyl) {
            matchedSyls = [singleSyl];
            matchLen = 1;
          }
        }
        if (matchedSyls && matchedSyls.length === matchLen) {
          for (let j = 0; j < matchLen; j++) {
            const cChar = chars[i + j];
            const py = zhuyinToPy(matchedSyls[j]);
            const tokenIdx = tokens.length;
            const startTarget = targets.length;
            const codeList = [];
            for (let k = 0; k < py.length; k++) {
              const lc = py[k].toLowerCase();
              const code = (typeof mapLatinCharWithOverrides === 'function') ? mapLatinCharWithOverrides(lc, {}) : null;
              if (code) {
                const targetIndex = targets.length;
                targets.push({ code, displayZh: lc, tokenIdx, charIdx: k, isArticle: true, shift: false });
                codeList.push({ code, sym: lc, targetIndex });
              }
            }
            // 比照真實漢語拼音輸入法與「詞彙實戰」手感：每個詞尾加上 Space (␣) 上字鍵
            if (j === matchLen - 1 && codeList.length > 0) {
              const spIdx = targets.length;
              targets.push({ code: 'Space', displayZh: '␣', tokenIdx, charIdx: codeList.length, isArticle: true, shift: false });
              codeList.push({ code: 'Space', sym: '␣', targetIndex: spIdx });
            }
            tokens.push({ ch: cChar, typable: codeList.length > 0, codes: codeList, startTarget, endTarget: targets.length - 1 });
          }
          i += matchLen;
          continue;
        }
        tokens.push({ ch, typable: false, codes: [], startTarget: -1, endTarget: -1 });
        i++;
      } else {
        const mapped = mapArticleCharToCodes(ch, layout, gPack, romajiStyle);
        const tokenIdx = tokens.length;
        if (mapped.length > 0) {
          const startTarget = targets.length;
          const codeList = mapped.map((m, mIdx) => {
            const targetIndex = targets.length;
            targets.push({ code: m.code, displayZh: m.sym, tokenIdx, charIdx: mIdx, isArticle: true, shift: !!m.shift });
            return { code: m.code, sym: m.sym, targetIndex };
          });
          tokens.push({ ch, typable: true, codes: codeList, startTarget, endTarget: targets.length - 1 });
        } else {
          tokens.push({ ch, typable: false, codes: [], startTarget: -1, endTarget: -1 });
        }
        i++;
      }
    }
  } else if (layout === 'ja_romaji' && typeof kanaToRomaji === 'function') {
    // 日文模式以連續假名詞段送進 kanaToRomaji，完整保留拗音(きょう)與促音(っ)上下文
    let i = 0;
    while (i < chars.length) {
      if (/[\u3040-\u30ff]/.test(chars[i])) {
        let j = i;
        while (j < chars.length && /[\u3040-\u30ff]/.test(chars[j])) j++;
        const run = chars.slice(i, j).join('');
        let k = 0;
        const rChars = Array.from(run);
        while (k < rChars.length) {
          let segLen = 1;
          if (rChars[k] === 'っ' || rChars[k] === 'ッ') {
            segLen = (k + 2 < rChars.length && /[ゃゅょャュョ]/.test(rChars[k + 2])) ? 3 : Math.min(2, rChars.length - k);
          } else if (k + 1 < rChars.length && /[ゃゅょぁぃぅぇぉャュョァィゥェォ]/.test(rChars[k + 1])) {
            segLen = 2;
          }
          const seg = rChars.slice(k, k + segLen).join('');
          const rom = kanaToRomaji(seg, romajiStyle || 'hepburn') || '';
          const tokenIdx = tokens.length;
          const startTarget = targets.length;
          const codeList = [];
          for (const rc of rom.toLowerCase()) {
            const code = (typeof EN_CHAR_TO_CODE !== 'undefined') ? EN_CHAR_TO_CODE[rc] : null;
            if (code) {
              const targetIndex = targets.length;
              targets.push({ code, displayZh: rc, tokenIdx, charIdx: codeList.length, isArticle: true });
              codeList.push({ code, sym: rc, targetIndex });
            }
          }
          tokens.push({ ch: seg, typable: codeList.length > 0, codes: codeList, startTarget, endTarget: targets.length - 1 });
          k += segLen;
        }
        i = j;
        continue;
      }
      const ch = chars[i];
      if (ch === '\n') {
        tokens.push({ ch: '\n', typable: false, codes: [], startTarget: -1, endTarget: -1 });
      } else {
        const mapped = mapArticleCharToCodes(ch, layout, gPack, romajiStyle);
        const tokenIdx = tokens.length;
        if (mapped.length > 0) {
          const startTarget = targets.length;
          const codeList = mapped.map((m, mIdx) => {
            const targetIndex = targets.length;
            targets.push({ code: m.code, displayZh: m.sym, tokenIdx, charIdx: mIdx, isArticle: true, shift: !!m.shift });
            return { code: m.code, sym: m.sym, targetIndex };
          });
          tokens.push({ ch, typable: true, codes: codeList, startTarget, endTarget: targets.length - 1 });
        } else {
          tokens.push({ ch, typable: false, codes: [], startTarget: -1, endTarget: -1 });
        }
      }
      i++;
    }
  } else {
    // 連續空白壓成單一空白，避免文章多餘空白卡住
    let prevWasSpace = true;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === ' ' || ch === '\t' || ch === '\n') {
        if (ch === '\n') {
          tokens.push({ ch: '\n', typable: false, codes: [], startTarget: -1, endTarget: -1 });
          prevWasSpace = true;
          continue;
        }
        if (prevWasSpace) continue;
        prevWasSpace = true;
      } else {
        prevWasSpace = false;
      }

      const mapped = mapArticleCharToCodes(ch, layout, gPack, romajiStyle);
      const tokenIdx = tokens.length;
      if (mapped.length > 0) {
        const startTarget = targets.length;
        const codeList = mapped.map((m, mIdx) => {
          const targetIndex = targets.length;
          targets.push({ code: m.code, displayZh: m.sym, tokenIdx, charIdx: mIdx, isArticle: true, shift: !!m.shift });
          return { code: m.code, sym: m.sym, targetIndex };
        });
        tokens.push({
          ch,
          typable: true,
          codes: codeList,
          startTarget,
          endTarget: targets.length - 1
        });
      } else {
        tokens.push({ ch, typable: false, codes: [], startTarget: -1, endTarget: -1 });
      }
    }
    // 移除結尾多餘的空白鍵目標
    while (targets.length > 0 && targets[targets.length - 1].code === 'Space') {
      const popped = targets.pop();
      const tk = tokens[popped.tokenIdx];
      if (tk) {
        tk.typable = false;
        tk.codes = [];
        tk.startTarget = -1;
        tk.endTarget = -1;
      }
    }
  }

  return { text, tokens, targets };
}

// =============================================================================
// 出題相容性檢查引擎（避免鍵盤與文章／詞表語言不符）
// =============================================================================

function isHomeworkSubstantiveChar(ch) {
  if (!ch || /\s/.test(ch)) return false;
  if (/^[0-9０-９,.;:!?'"‘’“”()\[\]{}«»—–…\-\/\\@#$%^&*_+=<>~`、。，．！？；：「」『』（）【】《》·•|]+$/.test(ch)) {
    return false;
  }
  return true;
}

function detectLikelyKeyboardFromText(rawText) {
  const s = String(rawText || '');
  if (!s.trim()) return null;
  const counts = {
    ja_romaji: (s.match(/[\u3040-\u30ff]/g) || []).length,
    ko_2set: (s.match(/[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/g) || []).length,
    zhuyin: (s.match(/[\u4e00-\u9fff]/g) || []).length,
    ru_jcuken: (s.match(/[\u0400-\u04ff]/g) || []).length,
    ar_101: (s.match(/[\u0600-\u06ff]/g) || []).length,
    th_kedmanee: (s.match(/[\u0e00-\u0e7f]/g) || []).length,
    hi_inscript: (s.match(/[\u0900-\u097f]/g) || []).length,
    latin: (s.match(/[A-Za-z]/g) || []).length
  };
  // 日文假名優先於純漢字
  if (counts.ja_romaji >= 2) return 'ja_romaji';
  const nonLatin = [
    ['ko_2set', counts.ko_2set],
    ['zhuyin', counts.zhuyin],
    ['ru_jcuken', counts.ru_jcuken],
    ['ar_101', counts.ar_101],
    ['th_kedmanee', counts.th_kedmanee],
    ['hi_inscript', counts.hi_inscript]
  ].sort((a, b) => b[1] - a[1]);
  if (nonLatin[0][1] > 0 && nonLatin[0][1] >= counts.latin) {
    return nonLatin[0][0];
  }
  if (counts.latin > 0) {
    if (/[ăâđêôơưĂÂĐÊÔƠƯắằẳẵặấầẩẫậếềểễệốồổỗộớờởỡợứừửữự]/.test(s)) return 'vi_telex';
    if (/[ğşıİĞŞ]/.test(s)) return 'tr_q';
    if (/[ßäöüÄÖÜ]/.test(s)) return 'de_qwertz';
    if (/[ñÑ¿¡]/.test(s)) return 'es_qwerty';
    if (/[ãõÃÕ]/.test(s)) return 'pt_qwerty';
    if (/[çœæàâèéêëîïôùûüÇŒÆ]/.test(s)) return 'fr_azerty';
    return 'en_qwerty';
  }
  return null;
}

/**
 * 檢查老師表單設定（鍵盤 vs 文章／自訂詞表／課別）是否相容
 * 回傳 { status: 'none'|'ok'|'warn'|'error', totalUnits, validUnits, totalKeys, untypableCount, untypableSamples, coverage, suggestedKb, kind }
 */
function validateHomeworkCompatibility(data, romajiStyle = 'hepburn') {
  const kb = (data && data.kb) || 'zhuyin';
  const lv = Number((data && data.lv) || 4);

  if (lv === 1) {
    const maxLs = (typeof LESSONS_BY_LAYOUT !== 'undefined' && LESSONS_BY_LAYOUT[kb])
      ? LESSONS_BY_LAYOUT[kb].length
      : 12;
    const ls = Number(data.ls) || 1;
    if (ls < 1 || ls > maxLs) {
      return { status: 'warn', kind: 'lesson', maxLs, ls, suggestedKb: null };
    }
    return { status: 'none', kind: 'lesson', maxLs, ls, suggestedKb: null };
  }

  if (lv === 2 || lv === 3) {
    const raw = String((data && data.wl) || '').trim();
    if (!raw) return { status: 'none', kind: 'words', suggestedKb: null };
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const words = lines.map(l => l.split(/[,\t]/)[0].trim()).filter(Boolean);
    if (words.length === 0) return { status: 'none', kind: 'words', suggestedKb: null };

    let validWords = 0;
    let totalKeys = 0;
    const badSamples = [];
    for (const w of words) {
      const art = buildArticleTypingData(w, kb, romajiStyle);
      const hasUntypable = art.tokens.some(tk => !tk.typable && isHomeworkSubstantiveChar(tk.ch));
      if (art.targets.length > 0 && !hasUntypable) {
        validWords++;
        totalKeys += art.targets.length;
      } else {
        if (badSamples.length < 8 && !badSamples.includes(w)) badSamples.push(w);
      }
    }
    const coverage = Math.round((validWords / words.length) * 100);
    const detected = detectLikelyKeyboardFromText(words.join(' '));
    const suggestedKb = (detected && detected !== kb) ? detected : null;
    if (validWords === 0) {
      return {
        status: 'error', kind: 'words',
        totalUnits: words.length, validUnits: 0, totalKeys: 0,
        untypableCount: words.length, untypableSamples: badSamples,
        coverage: 0, suggestedKb
      };
    }
    if (badSamples.length > 0) {
      return {
        status: coverage < 30 ? 'error' : 'warn', kind: 'words',
        totalUnits: words.length, validUnits: validWords, totalKeys,
        untypableCount: words.length - validWords, untypableSamples: badSamples,
        coverage, suggestedKb
      };
    }
    return {
      status: 'ok', kind: 'words',
      totalUnits: words.length, validUnits: validWords, totalKeys,
      untypableCount: 0, untypableSamples: [], coverage: 100, suggestedKb: null
    };
  }

  // Lv.4 完整文章抄打
  const rawTx = String((data && data.tx) || '').trim();
  if (!rawTx) return { status: 'none', kind: 'article', suggestedKb: null };
  const art = buildArticleTypingData(rawTx, kb, romajiStyle);
  let substantiveTotal = 0;
  let substantiveTypable = 0;
  let untypableCount = 0;
  const untypableSamples = [];
  for (const tk of art.tokens) {
    if (!isHomeworkSubstantiveChar(tk.ch)) continue;
    substantiveTotal++;
    if (tk.typable) {
      substantiveTypable++;
    } else {
      untypableCount++;
      if (untypableSamples.length < 10 && !untypableSamples.includes(tk.ch)) {
        untypableSamples.push(tk.ch);
      }
    }
  }
  const coverage = substantiveTotal > 0 ? Math.round((substantiveTypable / substantiveTotal) * 100) : 0;
  const detected = detectLikelyKeyboardFromText(rawTx);
  const suggestedKb = (detected && detected !== kb) ? detected : null;

  if (art.targets.length === 0 || (substantiveTotal > 0 && coverage < 20)) {
    return {
      status: 'error', kind: 'article',
      totalUnits: substantiveTotal, validUnits: substantiveTypable, totalKeys: art.targets.length,
      untypableCount, untypableSamples, coverage, suggestedKb
    };
  }
  if (untypableCount > 0) {
    return {
      status: 'warn', kind: 'article',
      totalUnits: substantiveTotal, validUnits: substantiveTypable, totalKeys: art.targets.length,
      untypableCount, untypableSamples, coverage, suggestedKb
    };
  }
  return {
    status: 'ok', kind: 'article',
    totalUnits: substantiveTotal, validUnits: substantiveTypable, totalKeys: art.targets.length,
    untypableCount: 0, untypableSamples: [], coverage: 100, suggestedKb: null
  };
}

/**
 * 一鍵移除文章或詞表中「目前鍵盤無法輸入」的字元／詞彙（保留可打字元、換行與閱讀標點）
 */
function stripUntypableHomeworkContent(data, romajiStyle = 'hepburn') {
  const kb = (data && data.kb) || 'zhuyin';
  const lv = Number((data && data.lv) || 4);

  if (lv === 2 || lv === 3) {
    const raw = String((data && data.wl) || '');
    const kept = [];
    let removed = 0;
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const word = trimmed.split(/[,\t]/)[0].trim();
      if (!word) continue;
      const art = buildArticleTypingData(word, kb, romajiStyle);
      const hasUntypable = art.tokens.some(tk => !tk.typable && isHomeworkSubstantiveChar(tk.ch));
      if (art.targets.length > 0 && !hasUntypable) {
        kept.push(trimmed);
      } else {
        removed++;
      }
    }
    return { cleaned: kept.join('\n'), removed };
  }

  // Lv.4 文章：保留所有可打 token、空白、換行與標點，只刪掉「無法輸入的實質字元」
  const rawTx = String((data && data.tx) || '');
  const art = buildArticleTypingData(rawTx, kb, romajiStyle);
  let out = '';
  let removed = 0;
  for (const tk of art.tokens) {
    if (!tk.typable && isHomeworkSubstantiveChar(tk.ch)) {
      removed++;
      continue;
    }
    out += tk.ch;
  }
  // 清理因刪字產生的多餘連續空白（保留換行）
  out = out.replace(/[ \t]{2,}/g, ' ').replace(/ +\n/g, '\n').replace(/\n +/g, '\n').trim();
  return { cleaned: out, removed };
}
