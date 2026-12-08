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
  const clean = {
    v: 1,
    id: hwObj.id || ('HW' + fnv1aHex((hwObj.t || '') + Date.now() + Math.random(), 4)),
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
  const base = (typeof location !== 'undefined' && location.href)
    ? location.href.split('#')[0].split('?')[0]
    : 'https://peterkuo.github.io/typing-studio/';
  return `${base}#hw=${code}`;
}

/**
 * 計算等級評分 (S+ / S / A / B / C)
 */
function computeTypingGrade(acc, speed, passAcc = 90, passSpeed = 0) {
  const a = Number(acc) || 0;
  const s = Number(speed) || 0;
  if (a >= 98 && s >= Math.max(120, passSpeed + 30)) return 'S+';
  if (a >= 96 && s >= Math.max(85, passSpeed + 10)) return 'S';
  if (a >= Math.max(90, passAcc)) return 'A';
  if (a >= 80) return 'B';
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
  if (/^[,.;:!?'"()\[\]{}«»—–…\-\/\\@#$%^&*_+=<>~`、。，．！？；：「」『』（）【】《》]+$/.test(ch)) {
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
    // 越南文 Telex：拆成真實 Telex 鍵位序列
    if (gPack.layoutId === 'vi_telex') {
      const seq = viCharToTelexSeq(ch);
      const mapped = [];
      for (const sc of seq) {
        const code = (typeof EN_CHAR_TO_CODE !== 'undefined') ? EN_CHAR_TO_CODE[sc] : null;
        if (code) mapped.push({ code, sym: sc });
      }
      return mapped;
    }

    // 優先使用語系包專屬 charToCode（支援阿拉伯語 أ/إ/آ/ج/د/ط、俄語等）
    if (typeof gPack.charToCode === 'function') {
      const c = gPack.charToCode(ch);
      if (c) return [{ code: c, sym: ch }];
    }

    // 拉丁語系統一使用 mapLatinCharWithOverrides（確保去重音後仍重查 AZERTY/QWERTZ/TR-Q 覆蓋表）
    if (!gPack.nonLatinKeycaps && typeof mapLatinCharWithOverrides === 'function') {
      const c = mapLatinCharWithOverrides(ch, gPack.keyOverrides);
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
              targets.push({ code: c.code, displayZh: c.sym, tokenIdx, charIdx: j, isArticle: true });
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
            targets.push({ code: m.code, displayZh: m.sym, tokenIdx, charIdx: mIdx, isArticle: true });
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
          targets.push({ code: m.code, displayZh: m.sym, tokenIdx, charIdx: mIdx, isArticle: true });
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
