/**
 * ============================================================
 * 核心打字引擎、頂部選單、固定高度單行縮放、統計與設定
 * ============================================================
 */

// ==================== 1. Web Audio 音效合成（含防裝置休眠保活） ====================
let audioCtx = null;
let keepAliveNode = null;
let pageHidden = false;
let audioOutput = null;
let pendingSounds = [];
let resuming = null;
let suspending = null;
let nextToneTime = 0;

// 僅在冷啟動留出裝置喚醒時間。使用音訊時鐘，resume 等待時間不算預熱。
const AUDIO_WARMUP = 0.12;
const MIN_TONE_GAP = 0.025;
const MAX_PENDING_MS = 1500;

function audioVisible() {
  return !pageHidden && document.visibilityState === 'visible';
}

function discardClosedContext() {
  resetAudioOutput();
  resuming = suspending = null;
  pendingSounds = [];
  audioCtx = null;
}

function ensureAudioContext() {
  if (!audioVisible()) return null;
  try {
    // 按鍵可能比已關閉的 context 的 statechange 更早到。
    if (audioCtx?.state === 'closed') discardClosedContext();
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      const ctx = new Ctx({ latencyHint: 'interactive' });
      audioCtx = ctx;
      ctx.onstatechange = () => {
        if (ctx !== audioCtx) return;
        if (ctx.state === 'closed') {
          discardClosedContext();
        } else if (!audioVisible()) {
          pauseAudio();
        } else if (!suspending) {
          if (ctx.state !== 'running') resetAudioOutput();
          if (state.options.sound || pendingSounds.length) wakeAudio();
        }
      };
    }
    return audioCtx;
  } catch {
    return null;
  }
}

// 此產品只在前景且開啟音效時維持 20 Hz、−100 dB，降低藍牙／HDMI 吞音機率。
function startAudioKeepAlive(ctx) {
  if (keepAliveNode || !audioVisible() || !state.options.sound || ctx.state !== 'running') return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = 20;
  gain.gain.value = 0.00001;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  keepAliveNode = { osc, gain };
}

function stopAudioKeepAlive() {
  if (!keepAliveNode) return;
  const { osc, gain } = keepAliveNode;
  keepAliveNode = null;
  osc.stop();
  osc.disconnect();
  gain.disconnect();
}

function resetAudioOutput() {
  stopAudioKeepAlive();
  // 整批斷開已排程的敲擊、鈴聲及特效，避免暫停的時間軸恢復後重播。
  audioOutput?.disconnect();
  audioOutput = null;
  nextToneTime = 0;
}

function pauseAudio() {
  pendingSounds = [];
  resuming = null;
  resetAudioOutput();
  window.speechSynthesis?.cancel();
  const ctx = audioCtx;
  if (!ctx || suspending || ctx.state === 'closed' || ctx.state === 'suspended') return;
  const request = suspending = ctx.suspend();
  request.catch(() => {}).then(() => {
    if (suspending !== request) return;
    suspending = null;
    // 快速切回時，最後完成的 suspend 不可讓前景停在暫停狀態。
    if (audioVisible() && (state.options.sound || pendingSounds.length)) wakeAudio();
  });
}

function flushAudio(ctx) {
  if (ctx !== audioCtx || ctx.state !== 'running' || suspending) return;
  if (!audioVisible() || (!state.options.sound && !pendingSounds.length && !audioOutput)) {
    pauseAudio();
    return;
  }
  resuming = null;
  if (!audioOutput) {
    audioOutput = ctx.createGain();
    audioOutput.connect(ctx.destination);
    nextToneTime = ctx.currentTime + AUDIO_WARMUP;
  }
  startAudioKeepAlive(ctx);
  const now = performance.now();
  for (const item of pendingSounds.splice(0)) {
    if (now - item.at <= MAX_PENDING_MS) item.play(ctx, audioOutput);
  }
}

function wakeAudio(gesture = false) {
  if (!audioVisible() || (!state.options.sound && !pendingSounds.length)) return;
  const ctx = ensureAudioContext();
  if (!ctx || suspending) return;
  if (ctx.state === 'running') {
    flushAudio(ctx);
    return;
  }
  if (audioOutput) resetAudioOutput();
  // 自動恢復可能一直等候使用者手勢。讓鍵盤或指標在事件內再嘗試一次。
  const at = performance.now();
  if (resuming && (!gesture || (resuming.gesture && at - resuming.at < 250))) return;
  const request = resuming = { gesture, at };
  ctx.resume().then(() => {
    if (ctx !== audioCtx) return;
    if (resuming === request) resuming = null;
    flushAudio(ctx);
  }).catch(() => {
    if (resuming === request) resuming = null;
  });
}

function queueSound(play) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  if (audioOutput && ctx.state === 'running' && !suspending && !pendingSounds.length) {
    play(ctx, audioOutput);
    return;
  }
  const at = performance.now();
  pendingSounds = pendingSounds.filter(item => at - item.at <= MAX_PENDING_MS);
  pendingSounds.push({ at, play });
  wakeAudio();
}

function syncAudioPreference() {
  if (state.options.sound && audioVisible()) wakeAudio(true);
  else pauseAudio();
}

function bindAudioLifecycle() {
  const update = () => {
    if (!audioVisible()) pauseAudio();
    else if (audioCtx && state.options.sound) wakeAudio();
  };
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { pageHidden = true; update(); });
  window.addEventListener('pageshow', () => { pageHidden = false; update(); });
  const unlock = () => {
    if (state.options.sound && (!keepAliveNode || audioCtx?.state !== 'running')) {
      // 觸控的 pointerdown 可能尚未取得播放權限，放開時可再試。
      wakeAudio(window.navigator?.userActivation?.isActive !== false);
    }
  };
  window.addEventListener('pointerdown', unlock, true);
  window.addEventListener('pointerup', unlock, true);
  window.addEventListener('keydown', unlock, true);
}

// 注音鍵位 → 台灣國語語音朗讀對照表
const KEY_SPEECH_MAP = {
  Digit1: '波', KeyQ: '坡', KeyA: '摸', KeyZ: '佛',
  Digit2: '得', KeyW: '特', KeyS: '訥', KeyX: '勒',
  KeyE: '哥', KeyD: '科', KeyC: '喝',
  KeyR: '基', KeyF: '欺', KeyV: '希',
  Digit5: '知', KeyT: '吃', KeyG: '詩', KeyB: '日',
  KeyY: '資', KeyH: '雌', KeyN: '思',
  KeyU: '衣', KeyJ: '烏', KeyM: '迂',
  Digit8: '啊', KeyI: '喔', KeyK: '鵝', Comma: '耶',
  Digit9: '哀', KeyO: '欸', KeyL: '熬', Period: '歐',
  Digit0: '安', KeyP: '恩', Semicolon: '昂', Slash: 'ㄥ',
  Minus: '兒',
  Digit6: '二聲', Digit3: '三聲', Digit4: '四聲', Digit7: '輕聲',
  Space: '一聲'
};

// 41 鍵琴鍵五聲音階頻率表 (由左至右、由下至上漸高，打字和諧悅耳)
const PIANO_SCALE_HZ = [
  261.63, 293.66, 329.63, 392.00, 440.00,
  523.25, 587.33, 659.25, 783.99, 880.00, 1046.50
];

function getKeyPitchHz(code) {
  for (let r = 0; r < KEY_ROWS.length; r++) {
    const idx = KEY_ROWS[r].findIndex(k => k.code === code);
    if (idx !== -1) {
      if (code === 'Space') return 329.63;
      const baseHz = PIANO_SCALE_HZ[idx % PIANO_SCALE_HZ.length];
      // 上排略高、下排略低，形成自然音高層次
      const rowFactor = r === 0 ? 1.12 : r === 1 ? 1.06 : r === 2 ? 1.0 : 0.94;
      return baseHz * rowFactor;
    }
  }
  return 660;
}

const voiceCache = {};

function getVoiceForLang(lang) {
  if (!('speechSynthesis' in window)) return null;
  const low = String(lang || 'zh-TW').toLowerCase();
  if (voiceCache[low] !== undefined) return voiceCache[low];

  const voices = window.speechSynthesis.getVoices();
  const prefix = low.split('-')[0];
  const found = voices.find(v => v.lang && v.lang.toLowerCase() === low)
    || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix))
    || null;
  if (voices.length > 0) voiceCache[low] = found;
  return found;
}

function speakText(text, lang = 'zh-TW', rate = 1.25) {
  if (!audioVisible() || !text || !('speechSynthesis' in window)) return false;
  try {
    const voices = window.speechSynthesis.getVoices();
    const voice = getVoiceForLang(lang);
    // 若系統已載入語音清單但本機未安裝該語系語音包（例如台灣電腦未裝阿拉伯語／俄語語音包），改由呼叫端自動退回 Web Audio 音效
    if (voices.length > 0 && !voice) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    if (voice) utter.voice = voice;
    utter.rate = rate;
    utter.pitch = 1.02;
    utter.volume = 1.0;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

const EN_KEY_SPEECH_MAP = {
  Space: 'space',
  Semicolon: 'semicolon',
  Comma: 'comma',
  Period: 'period',
  Slash: 'slash',
  Minus: 'dash'
};

let _noiseBufferCache = null;
function getShortNoiseBuffer(ctx) {
  if (_noiseBufferCache && _noiseBufferCache.sampleRate === ctx.sampleRate) return _noiseBufferCache;
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
  _noiseBufferCache = buf;
  return buf;
}

function playTypewriterBell() {
  if (!state.options.sound || state.options.soundMode !== 'typewriter') return;
  queueSound(scheduleTypewriterBell);
}

function scheduleTypewriterBell(ctx, output) {
  const now = Math.max(ctx.currentTime + 0.01, nextToneTime);
  [2480, 4960].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(i === 0 ? 0.22 : 0.08, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, now + (i === 0 ? 0.48 : 0.28));
    osc.connect(g);
    g.connect(output);
    osc.start(now);
    osc.stop(now + 0.50);
  });
}

function triggerToneNow(ctx, output, isCorrect, keyCode, mode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = Math.max(ctx.currentTime + 0.005, nextToneTime);
  nextToneTime = now + MIN_TONE_GAP;

  if (isCorrect) {
    if (mode === 'thock') {
      // 🪵 麻將音茶軸 (Thocky PBT Tactile)：低頻共鳴腔體＋柔和木質敲擊
      const jitter = 0.96 + Math.random() * 0.08;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(175 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(68 * jitter, now + 0.055);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.42, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain);
      gain.connect(output);
      osc.start(now);
      osc.stop(now + 0.07);

      const src = ctx.createBufferSource();
      src.buffer = getShortNoiseBuffer(ctx);
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(860 * jitter, now);
      flt.Q.setValueAtTime(1.5, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.26, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      src.connect(flt);
      flt.connect(ng);
      ng.connect(output);
      src.start(now);
      src.stop(now + 0.04);
    } else if (mode === 'blue') {
      // ⌨️ 清脆青軸 (Clicky Blue Switch)：高頻雙段段落點擊聲
      const jitter = 0.96 + Math.random() * 0.08;
      const src = ctx.createBufferSource();
      src.buffer = getShortNoiseBuffer(ctx);
      const flt = ctx.createBiquadFilter();
      flt.type = 'highpass';
      flt.frequency.setValueAtTime(2400 * jitter, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.36, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
      src.connect(flt);
      flt.connect(ng);
      ng.connect(output);
      src.start(now);
      src.stop(now + 0.025);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(3200 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(260 * jitter, now + 0.028);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(output);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (mode === 'typewriter') {
      // 📠 復古機械打字機：金屬字錘撞擊＋滾筒低音
      const jitter = 0.95 + Math.random() * 0.10;
      const src = ctx.createBufferSource();
      src.buffer = getShortNoiseBuffer(ctx);
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(1950 * jitter, now);
      flt.Q.setValueAtTime(2.4, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.45, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
      src.connect(flt);
      flt.connect(ng);
      ng.connect(output);
      src.start(now);
      src.stop(now + 0.045);

      osc.type = 'square';
      osc.frequency.setValueAtTime(140 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.032);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(output);
      osc.start(now);
      osc.stop(now + 0.045);
    } else if (mode === 'piano') {
      // 柔和電鋼琴音階（每顆鍵專屬音高）
      const hz = getKeyPitchHz(keyCode);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(hz * 2, now);
      gain2.gain.setValueAtTime(0.001, now);
      gain2.gain.linearRampToValueAtTime(0.09, now + 0.008);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc2.connect(gain2);
      gain2.connect(output);
      osc2.start(now);
      osc2.stop(now + 0.17);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(output);
      osc.start(now);
      osc.stop(now + 0.25);
    } else {
      // 清脆敲擊回饋音 (110ms)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(output);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } else {
    // 明確低沉的錯誤提示音 (190ms)
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.17);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.185);
    osc.connect(gain);
    gain.connect(output);
    osc.start(now);
    osc.stop(now + 0.195);
  }
}

function playTone(isCorrect, force = false, keyCode = null, completedWord = null) {
  if (!audioVisible() || (!force && !state.options.sound)) return;

  const mode = state.options.soundMode || 'zhuyin';
  const layout = getActiveLayout();
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const isLatin = isLatinLayout(layout);
  if (isCorrect && mode === 'zhuyin') {
    // 詞彙實戰／實境短句模式：不發單鍵語音，僅在完成整個詞／單字或整句時朗讀
    if ((state.tab === 'words' || state.tab === 'phrases') && !force) {
      if (completedWord) {
        const ttsLang = layout === 'zh_pinyin'
          ? (getActiveZhPinyinScript() === 'trad' ? 'zh-TW' : 'zh-CN')
          : gPack ? gPack.ttsLang
          : layout === 'en_qwerty' ? 'en-US'
          : layout === 'ja_romaji' ? 'ja-JP'
          : layout === 'ko_2set' ? 'ko-KR'
          : layout === 'es_qwerty' ? 'es-ES'
          : 'zh-TW';
        if (speakText(completedWord, ttsLang, 1.05)) return;
        // 若本機無該語系語音包，退回清脆鍵盤音回饋
      } else {
        return;
      }
    }

    if (layout === 'ko_2set') {
      if (completedWord) {
        if (speakText(completedWord, 'ko-KR', 1.05)) return;
      } else {
        if (keyCode === 'Space') return;
        const jamo = (typeof KO_CODE_TO_JAMO !== 'undefined' && KO_CODE_TO_JAMO[keyCode]) || null;
        if (jamo && speakText(jamo, 'ko-KR', 1.3)) return;
      }
    } else if (isLatin || gPack) {
      if (completedWord) {
        const ttsLang = gPack ? gPack.ttsLang : layout === 'ja_romaji' ? 'ja-JP' : layout === 'es_qwerty' ? 'es-ES' : 'en-US';
        if (speakText(completedWord, ttsLang, 1.05)) return;
      } else {
        // 英文／日文羅馬字／多國鍵盤的 Space 不發音
        if (keyCode === 'Space') return;
        const kInfo = keyCode ? CODE_TO_KEY[keyCode] : null;
        const gOv = gPack
          ? ((typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(gPack) : gPack.keyOverrides)
          : null;
        const spokenEn = (gOv && gOv[keyCode])
          ? gOv[keyCode].toLowerCase()
          : (keyCode && EN_KEY_SPEECH_MAP[keyCode]
            ? EN_KEY_SPEECH_MAP[keyCode]
            : (kInfo ? kInfo.en.toLowerCase() : 'a'));
        if (speakText(spokenEn, gPack && gPack.nonLatinKeycaps ? gPack.ttsLang : 'en-US', 1.3)) return;
      }
    } else {
      if (completedWord) {
        if (speakText(completedWord, 'zh-TW', 1.05)) return;
      } else {
        const spoken = keyCode ? KEY_SPEECH_MAP[keyCode] : '波';
        if (spoken && speakText(spoken, 'zh-TW', 1.35)) return;
      }
    }
  }

  // 非注音模式在任何音效下，Space 皆不發音
  if (isCorrect && layout !== 'zhuyin' && keyCode === 'Space') return;

  queueSound((ctx, output) => triggerToneNow(ctx, output, isCorrect, keyCode, mode));
}

// ==================== 2. 多帳號狀態與 localStorage 儲存 ====================
const LEGACY_STORAGE_KEY = 'zhuyin_typing_junior_v6_data';
const PROFILES_STORAGE_KEY = 'zhuyin_typing_junior_v6_profiles';
const DATA_SCHEMA_VERSION = 2;

const defaultSavedData = {
  schemaVersion: DATA_SCHEMA_VERSION,
  unlockedLesson: 1,
  unlockedLessonByLayout: {
    zhuyin: 1,
    en_qwerty: 1,
    ja_romaji: 1,
    ko_2set: 1,
    es_qwerty: 1
  },
  totalKeystrokes: 0,
  weakKeys: {},
  keyStats: {},
  history: [],
  gamificationData: {
    xp: 0,
    bestCombo: 0,
    lessonStars: { zhuyin: {}, en_qwerty: {}, ja_romaji: {}, ko_2set: {}, es_qwerty: {} },
    streakDays: 0,
    lastPracticeDate: null,
    badges: []
  },
  options: {
    keyboardLayout: 'zhuyin', // 'zhuyin' | 'en_qwerty' | 'ja_romaji' | 'ko_2set' | 'es_qwerty'
    uiLang: 'en',
    uiPreference: 'auto',
    sound: true,
    soundMode: 'zhuyin', // 'zhuyin' | 'piano' | 'click'
    enLegends: true,
    showWordRank: true,
    glossLang: 'auto', // 'auto' | 'off' | any UI language id ('zh-TW', 'en', 'ja', ...)
    allLangsUnlocked: false, // false = 預設精簡雙語（偵測語系＋英語）；true = 解鎖全部 18 語介面與 17 國鍵盤
    visibleLangs: [], // [] = 依 allLangsUnlocked 決定（預設精簡雙語，解鎖後全顯）；非空陣列 = 僅顯示指定語言 ID
    showZhEn: false,
    showEnZh: true,
    zhDeckId: 'tbcl_3000',
    enDeckId: 'tw_junior',
    jaDeckId: 'ja_daily_3000',
    jaRomajiStyle: 'hepburn', // 'hepburn' | 'kunrei'
    koDeckId: 'ko_daily_3000',
    esDeckId: 'es_daily_3000',
    globalDeckByLayout: {},
    kbVariantByLayout: {}, // { ru_jcuken: 'standard'|'phonetic', vi_telex: 'telex'|'vni', fr_azerty: 'standard'|'qwerty', de_qwertz: 'standard'|'qwerty' }
    zhPinyinScript: 'auto', // 'auto' | 'trad' | 'simp'（僅用於 zh_pinyin 拼音鍵盤切換繁體字／简体字）
    wordBandSize: 500, // 100 | 200 | 500 | 1000（詞彙實戰每段詞數）
    showHands: true,
    strictMode: true,
    unlockAll: false,
    projector: false,
    gamification: false, // 預設關閉，可於設定或頂部快捷列開啟
    gamifyPlugins: {
      visualFx: 'fireworks', // 'off' | 'fireworks' | 'balloons'
      voiceFx: 'cheers',     // 'off' | 'cheers' | 'taunts'
      petFx: 'off',          // 'off' | 'cat' | 'dog' | 'dino'
      rolling10s: true,
      ghostRacer: false,
      fxSound: true
    },
    onboardingDone: false, // 首次進入顯示 15 秒 F/J 盲打新手引導
    theme: 'light', // 'light' | 'sage' | 'sakura' | 'dark' | 'forest' | 'warmdark' | 'hc_dark' | 'hc_light' | 'amber_dark' | 'colorblind' | 'custom'
    customTheme: { bg: '#0f172a', card: '#162033', fg: '#ffea00', accent: '#facc15' },
    fingerOverrides: {} // { KeyC: 'li', Digit6: 'li', ... }
  },
  customDecksByLayout: {}, // { [layout]: { mode: 'replace'|'merge', rawText: string } }
  worldCoreMastered: {}    // { [layout]: { [word]: true } }（全球生活核心 100 詞掌握紀錄）
};

function normalizeUserData(parsed) {
  if (!parsed || typeof parsed !== 'object') return structuredClone(defaultSavedData);
  const legacyUnlocked = Math.max(1, Number(parsed.unlockedLesson) || 1);
  const gRaw = parsed.gamificationData || {};
  return {
    ...structuredClone(defaultSavedData),
    ...parsed,
    schemaVersion: DATA_SCHEMA_VERSION,
    unlockedLessonByLayout: {
      zhuyin: legacyUnlocked,
      en_qwerty: 1,
      ja_romaji: 1,
      ko_2set: 1,
      es_qwerty: 1,
      ...(parsed.unlockedLessonByLayout || {})
    },
    customDecksByLayout: (() => {
      const out = {};
      if (parsed.customDecksByLayout && typeof parsed.customDecksByLayout === 'object') {
        for (const [k, v] of Object.entries(parsed.customDecksByLayout)) {
          if (v && typeof v.rawText === 'string' && v.rawText.trim()) {
            out[k] = { mode: v.mode === 'merge' ? 'merge' : 'replace', rawText: v.rawText };
          }
        }
      }
      return out;
    })(),
    worldCoreMastered: (() => {
      const out = {};
      if (parsed.worldCoreMastered && typeof parsed.worldCoreMastered === 'object') {
        for (const [k, v] of Object.entries(parsed.worldCoreMastered)) {
          if (v && typeof v === 'object') out[k] = { ...v };
        }
      }
      return out;
    })(),
    gamificationData: {
      xp: Number(gRaw.xp) || 0,
      bestCombo: Number(gRaw.bestCombo) || 0,
      lessonStars: {
        zhuyin: { ...((gRaw.lessonStars && gRaw.lessonStars.zhuyin) || {}) },
        en_qwerty: { ...((gRaw.lessonStars && gRaw.lessonStars.en_qwerty) || {}) },
        ja_romaji: { ...((gRaw.lessonStars && gRaw.lessonStars.ja_romaji) || {}) },
        ko_2set: { ...((gRaw.lessonStars && gRaw.lessonStars.ko_2set) || {}) },
        es_qwerty: { ...((gRaw.lessonStars && gRaw.lessonStars.es_qwerty) || {}) }
      },
      streakDays: Number(gRaw.streakDays) || 0,
      lastPracticeDate: gRaw.lastPracticeDate || null,
      badges: Array.isArray(gRaw.badges) ? [...gRaw.badges] : []
    },
    weakKeys: { ...(parsed.weakKeys || {}) },
    keyStats: { ...(parsed.keyStats || {}) },
    history: Array.isArray(parsed.history) ? parsed.history : [],
    statsByLayout: (() => {
      const sbl = {};
      if (parsed.statsByLayout && typeof parsed.statsByLayout === 'object') {
        for (const [k, v] of Object.entries(parsed.statsByLayout)) {
          if (!v || typeof v !== 'object') continue;
          sbl[k] = {
            totalKeystrokes: Number(v.totalKeystrokes) || 0,
            weakKeys: { ...(v.weakKeys || {}) },
            keyStats: { ...(v.keyStats || {}) },
            history: Array.isArray(v.history) ? [...v.history] : []
          };
        }
      } else if ((Number(parsed.totalKeystrokes) || 0) > 0 || (Array.isArray(parsed.history) && parsed.history.length > 0)) {
        // 向下相容舊版資料：自動將舊版未分鍵盤統計遷移至原本使用中的鍵盤
        const legacyKb = (parsed.options && parsed.options.keyboardLayout) || 'zhuyin';
        sbl[legacyKb] = {
          totalKeystrokes: Number(parsed.totalKeystrokes) || 0,
          weakKeys: { ...(parsed.weakKeys || {}) },
          keyStats: { ...(parsed.keyStats || {}) },
          history: Array.isArray(parsed.history) ? [...parsed.history] : []
        };
      }
      return sbl;
    })(),
    options: {
      ...defaultSavedData.options,
      ...(parsed.options || {}),
      // Older profiles did not distinguish a manual selection from detection.
      uiPreference: validUiCode(parsed.options?.uiPreference ?? parsed.options?.uiLang) || 'auto',
      customTheme: {
        ...defaultSavedData.options.customTheme,
        ...((parsed.options && parsed.options.customTheme) || {})
      },
      globalDeckByLayout: {
        ...((parsed.options && parsed.options.globalDeckByLayout) || {})
      },
      kbVariantByLayout: {
        ...((parsed.options && parsed.options.kbVariantByLayout) || {})
      },
      allLangsUnlocked: Boolean(parsed.options && parsed.options.allLangsUnlocked),
      visibleLangs: Array.isArray(parsed.options && parsed.options.visibleLangs)
        ? [...parsed.options.visibleLangs]
        : [],
      fingerOverrides: {
        ...((parsed.options && parsed.options.fingerOverrides) || {})
      },
      gamifyPlugins: (typeof normalizeGamifyPlugins === 'function')
        ? normalizeGamifyPlugins(parsed.options && parsed.options.gamifyPlugins)
        : {
            ...defaultSavedData.options.gamifyPlugins,
            ...((parsed.options && parsed.options.gamifyPlugins) || {})
          }
    }
  };
}

function getLayoutStats(layout = getActiveLayout()) {
  if (!saved.statsByLayout || typeof saved.statsByLayout !== 'object') {
    saved.statsByLayout = {};
  }
  if (!saved.statsByLayout[layout]) {
    saved.statsByLayout[layout] = {
      totalKeystrokes: 0,
      weakKeys: {},
      keyStats: {},
      history: []
    };
  }
  return saved.statsByLayout[layout];
}

// 啟動時自動將 GLOBAL_PACKS 註冊至 UI_LANGUAGES、I18N、KEYBOARD_LAYOUTS 與 LESSONS_BY_LAYOUT
const globalWordPools = {};
const defaultGlobalWordPools = {};

function buildGlobalPackPool(pack, deckId) {
  const deck = pack.decks.find(d => d.id === deckId) || pack.decks[0];
  if (!deck) return [];
  const activeOv = (typeof getEffectiveKeyOverrides === 'function')
    ? getEffectiveKeyOverrides(pack)
    : (pack.keyOverrides || {});
  const isViVni = pack.layoutId === 'vi_telex' && (typeof getActiveKbVariant === 'function') && getActiveKbVariant('vi_telex') === 'vni';
  const seen = new Set();
  const out = [];
  for (const row of deck.words) {
    if (pack.mode === 'phonetic') {
      const [word, rawTyping, freq, gloss] = row;
      const typing = (isViVni && typeof viWordToVni === 'function') ? viWordToVni(word) : rawTyping;
      if (!word || !typing || seen.has(word)) continue;
      seen.add(word);
      const codes = [];
      let ok = true;
      for (const ch of Array.from(typing)) {
        const c = mapLatinCharWithOverrides(ch, activeOv);
        if (!c) { ok = false; break; }
        codes.push(c);
      }
      if (ok && codes.length > 0) {
        out.push({ word, typing, codes, freq: Number(freq) || 500, rank: out.length + 1, gloss: gloss || '' });
      }
    } else {
      const [word, freq, gloss] = row;
      if (!word || seen.has(word)) continue;
      seen.add(word);
      const codes = [];
      const shifts = [];
      let hasAnyShift = false;
      let ok = true;
      for (const ch of Array.from(word)) {
        const spec = (typeof resolveGlobalCharSpec === 'function')
          ? resolveGlobalCharSpec(pack, ch)
          : (() => {
              const c = pack.charToCode ? pack.charToCode(ch) : mapLatinCharWithOverrides(ch, activeOv);
              return c ? { code: c, shift: false } : null;
            })();
        if (!spec || !spec.code) { ok = false; break; }
        codes.push(spec.code);
        shifts.push(!!spec.shift);
        if (spec.shift) hasAnyShift = true;
      }
      if (ok && codes.length > 0) {
        const entry = { word, codes, freq: Number(freq) || 500, rank: out.length + 1, gloss: gloss || '' };
        if (hasAnyShift) entry.shifts = shifts;
        out.push(entry);
      }
    }
  }
  return out;
}

function selectGlobalDeck(layoutId, deckId) {
  const pack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layoutId) : null;
  if (!pack) return [];
  const pool = buildGlobalPackPool(pack, deckId);
  defaultGlobalWordPools[layoutId] = [...pool];
  globalWordPools[layoutId] = [...pool];
  return globalWordPools[layoutId];
}

function parseCustomGlobalText(pack, rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const activeOv = (typeof getEffectiveKeyOverrides === 'function')
    ? getEffectiveKeyOverrides(pack)
    : (pack.keyOverrides || {});
  const isViVni = pack.layoutId === 'vi_telex' && (typeof getActiveKbVariant === 'function') && getActiveKbVariant('vi_telex') === 'vni';
  const items = [];
  for (const line of lines) {
    const parts = line.split(/[,\t]+/).map(s => s.trim()).filter(Boolean);
    if (!parts[0]) continue;
    if (pack.mode === 'phonetic') {
      const word = parts[0];
      let typing = parts[1] || parts[0];
      if (isViVni && typeof viWordToVni === 'function') {
        const autoVni = viWordToVni(word);
        if (autoVni) typing = autoVni;
      }
      const gloss = parts.slice(2).join(', ');
      const codes = [];
      let ok = true;
      for (const ch of Array.from(typing)) {
        const c = mapLatinCharWithOverrides(ch, activeOv);
        if (!c) { ok = false; break; }
        codes.push(c);
      }
      if (ok && codes.length > 0) {
        items.push({ word, typing, codes, freq: 100, rank: items.length + 1, gloss });
      }
    } else {
      const word = parts[0];
      const gloss = parts.slice(1).join(', ');
      const codes = [];
      const shifts = [];
      let hasAnyShift = false;
      let ok = true;
      for (const ch of Array.from(word)) {
        const spec = (typeof resolveGlobalCharSpec === 'function')
          ? resolveGlobalCharSpec(pack, ch)
          : (() => {
              const c = pack.charToCode ? pack.charToCode(ch) : mapLatinCharWithOverrides(ch, activeOv);
              return c ? { code: c, shift: false } : null;
            })();
        if (!spec || !spec.code) { ok = false; break; }
        codes.push(spec.code);
        shifts.push(!!spec.shift);
        if (spec.shift) hasAnyShift = true;
      }
      if (ok && codes.length > 0) {
        const entry = { word, codes, freq: 100, rank: items.length + 1, gloss };
        if (hasAnyShift) entry.shifts = shifts;
        items.push(entry);
      }
    }
  }
  return items;
}

function bootstrapGlobalPacks() {
  if (typeof GLOBAL_PACKS === 'undefined') return;
  GLOBAL_PACKS.forEach(pack => {
    if (!UI_LANGUAGES.some(u => u.id === pack.uiLang)) {
      UI_LANGUAGES.push({ id: pack.uiLang, flag: pack.flag, label: pack.nativeName, short: pack.shortUi });
    }
    if (!KEYBOARD_LAYOUTS.some(k => k.id === pack.layoutId)) {
      KEYBOARD_LAYOUTS.push({ id: pack.layoutId, flag: pack.flag, nativeLabel: pack.kbNative, short: pack.kbShort });
    }
    if (!LESSONS_BY_LAYOUT[pack.layoutId]) {
      LESSONS_BY_LAYOUT[pack.layoutId] = pack.lessons;
    }
    if (!I18N[pack.uiLang]) {
      const extra = (typeof GLOBAL_I18N_EXTRA !== 'undefined' && GLOBAL_I18N_EXTRA[pack.uiLang]) || {};
      I18N[pack.uiLang] = { ...I18N['en'], ...pack.i18n, ...extra };
    }
    defaultSavedData.unlockedLessonByLayout[pack.layoutId] = 1;
    defaultSavedData.gamificationData.lessonStars[pack.layoutId] = {};
    selectGlobalDeck(pack.layoutId, pack.decks[0]?.id);
  });
}

bootstrapGlobalPacks();

function validUiCode(value) {
  return UI_LANGUAGES.find(item => item.id === value)?.id;
}

// Only the preferred language is persisted. The effective language belongs to this visit.
function resolveUiLanguage(options, requested) {
  options.uiLang = validUiCode(requested) || validUiCode(options.uiPreference) ||
    detectInitialLocaleOptions().uiLang;
}
function chooseUiLanguage(value) {
  state.options.uiPreference = validUiCode(value) || 'auto';
  resolveUiLanguage(state.options);
  // A manual change supersedes a link, without losing a classroom hash or room code.
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.delete('lang');
    try { history.replaceState(history.state, '', url); } catch { /* restricted file URLs */ }
  }
}
const linkedKeyboards = new WeakMap();
function savedPreference(key, value) {
  if (key === 'keyboardLayout' && linkedKeyboards.has(this)) return linkedKeyboards.get(this);
  if (key === 'uiLang' && this.uiPreference) return validUiCode(this.uiPreference);
  return value;
}

function detectInitialLocaleOptions() {
  const locale = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
  const parts = locale.split('-');
  let uiLang = parts[0];
  if (uiLang === 'zh') {
    const traditional = parts.includes('hant') ||
      (!parts.includes('hans') && parts.some(code => ['tw', 'hk', 'mo'].includes(code)));
    uiLang = traditional ? 'zh-TW' : 'zh-CN';
  }
  if (!UI_LANGUAGES.some(item => item.id === uiLang)) uiLang = 'en';
  return { uiLang, keyboardLayout: getDefaultLayoutForUiLang(uiLang) };
}

function loadProfilesStore() {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.profiles && typeof parsed.profiles === 'object' && Object.keys(parsed.profiles).length > 0) {
        const profiles = {};
        for (const [id, prof] of Object.entries(parsed.profiles)) {
          if (!prof || typeof prof !== 'object') continue;
          profiles[id] = {
            id,
            name: String(prof.name || '使用者').slice(0, 20),
            createdAt: typeof prof.createdAt === 'string' ? prof.createdAt : new Date().toISOString(),
            data: normalizeUserData(prof.data)
          };
        }
        if (Object.keys(profiles).length > 0) {
          const activeId = profiles[parsed.activeProfileId]
            ? parsed.activeProfileId
            : Object.keys(profiles)[0];
          return { schemaVersion: DATA_SCHEMA_VERSION, activeProfileId: activeId, profiles };
        }
      }
    }

    // 自動無痛遷移舊版單人進度至第一個帳號
    let migratedData = structuredClone(defaultSavedData);
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      try {
        migratedData = normalizeUserData(JSON.parse(legacyRaw));
      } catch {
        // 忽略損壞舊資料
      }
    } else {
      // 全新使用者：依瀏覽器語系自動選擇最合適的介面語言與練習鍵盤
      const detected = detectInitialLocaleOptions();
      migratedData.options.uiLang = detected.uiLang;
      migratedData.options.keyboardLayout = detected.keyboardLayout;
    }
    const defaultId = 'user_default';
    return {
      schemaVersion: DATA_SCHEMA_VERSION,
      activeProfileId: defaultId,
      profiles: {
        [defaultId]: {
          id: defaultId,
          name: '預設使用者',
          createdAt: new Date().toISOString(),
          data: migratedData
        }
      }
    };
  } catch {
    const defaultId = 'user_default';
    const data = structuredClone(defaultSavedData);
    Object.assign(data.options, detectInitialLocaleOptions());
    return {
      schemaVersion: DATA_SCHEMA_VERSION,
      activeProfileId: defaultId,
      profiles: {
        [defaultId]: {
          id: defaultId,
          name: '預設使用者',
          createdAt: new Date().toISOString(),
          data
        }
      }
    };
  }
}

const profilesStore = loadProfilesStore();
let saved = profilesStore.profiles[profilesStore.activeProfileId].data;

const state = {
  tab: 'lessons', // 'lessons' | 'words' | 'reports' | 'options'
  currentLesson: 1,
  currentDrill: 1,
  weakDrillMode: false,
  weakDrillKeys: [],

  // 詞彙實戰（預設依詞頻機率抽選；wordBands === null 代表全部）
  wordFreqMode: 'zipf',
  wordBands: null,
  worldCoreCat: 'all',
  worldCoreUnmasteredOnly: false,
  recentWords: [],
  prevWordLines: [],
  prevWordLinesLayout: null,

  // 當前題目
  wordItems: [],
  flatTargets: [],
  cursor: 0,
  virtualShift: false,

  // 本回合統計
  startTime: null,
  typedCount: 0,
  errorCount: 0,
  combo: 0,

  // 本次一般視窗的手動展開狀態，與全螢幕分開。
  windowDrawerOpen: true,
  bannerTimer: null,
  selectedMiniKeyCode: null,

  options: saved.options
};

function getActiveLayout() {
  return (state.options && state.options.keyboardLayout) || 'zhuyin';
}

function getUnlockedLessonForActiveLayout() {
  const layout = getActiveLayout();
  if (!saved.unlockedLessonByLayout) {
    saved.unlockedLessonByLayout = { zhuyin: saved.unlockedLesson || 1, en_qwerty: 1 };
  }
  return Math.max(1, saved.unlockedLessonByLayout[layout] || 1);
}

function setUnlockedLessonForActiveLayout(lessonId) {
  const layout = getActiveLayout();
  if (!saved.unlockedLessonByLayout) {
    saved.unlockedLessonByLayout = { zhuyin: saved.unlockedLesson || 1, en_qwerty: 1 };
  }
  if (lessonId > (saved.unlockedLessonByLayout[layout] || 1)) {
    saved.unlockedLessonByLayout[layout] = lessonId;
  }
  if (layout === 'zhuyin') {
    saved.unlockedLesson = saved.unlockedLessonByLayout.zhuyin;
  }
}

function getActiveProfile() {
  return profilesStore.profiles[profilesStore.activeProfileId];
}

function persistData() {
  try {
    saved.schemaVersion = DATA_SCHEMA_VERSION;
    saved.options = state.options;
    profilesStore.schemaVersion = DATA_SCHEMA_VERSION;
    const prof = getActiveProfile();
    if (prof) prof.data = saved;
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profilesStore, savedPreference));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

const GAMIFY_BADGE_IDS = [
  'first_perfect', 'combo_30', 'keys_500', 'streak_3', 'first_3star', 'keys_2000'
];

function getGamifyData() {
  if (!saved.gamificationData) {
    saved.gamificationData = structuredClone(defaultSavedData.gamificationData);
  }
  return saved.gamificationData;
}

function getGamifyLevelInfo(xp) {
  // 溫和成長曲線：每級所需 XP 漸增（Lv.1 ~ Lv.10）
  const thresholds = [0, 120, 300, 550, 900, 1350, 1900, 2600, 3500, 4600];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) level = i + 1;
  }
  const curBase = thresholds[level - 1] || 0;
  const nextBase = thresholds[level] || (curBase + 1200);
  const pct = level >= thresholds.length
    ? 100
    : Math.min(100, Math.round(((xp - curBase) / Math.max(1, nextBase - curBase)) * 100));
  const titles = t('gamifyTitles');
  const title = Array.isArray(titles) ? (titles[level - 1] || titles[titles.length - 1]) : `Lv.${level}`;
  return { level, title, pct, remaining: Math.max(0, nextBase - xp), isMax: level >= thresholds.length };
}

function updateDailyStreak() {
  const g = getGamifyData();
  const today = new Date().toISOString().slice(0, 10);
  if (g.lastPracticeDate === today) return;
  if (g.lastPracticeDate) {
    const prev = new Date(g.lastPracticeDate + 'T00:00:00Z');
    const cur = new Date(today + 'T00:00:00Z');
    const diffDays = Math.round((cur - prev) / 86400000);
    g.streakDays = diffDays === 1 ? (g.streakDays || 0) + 1 : 1;
  } else {
    g.streakDays = 1;
  }
  g.lastPracticeDate = today;
}

function checkAndAwardBadges(accuracy, starsEarned) {
  const g = getGamifyData();
  const newlyUnlocked = [];
  const grant = (id) => {
    if (!g.badges.includes(id)) {
      g.badges.push(id);
      newlyUnlocked.push(id);
    }
  };
  if (accuracy === 100 && state.typedCount >= 10) grant('first_perfect');
  if (g.bestCombo >= 30) grant('combo_30');
  if (saved.totalKeystrokes >= 500) grant('keys_500');
  if (saved.totalKeystrokes >= 2000) grant('keys_2000');
  if (g.streakDays >= 3) grant('streak_3');
  if (starsEarned >= 3) grant('first_3star');
  return newlyUnlocked;
}

function updateGamificationHUD() {
  const enabled = !!state.options.gamification;
  const comboEl = document.getElementById('combo-badge');
  if (comboEl) {
    const showCombo = enabled && state.combo >= 5 && (state.tab === 'lessons' || state.tab === 'words' || state.tab === 'phrases');
    comboEl.classList.toggle('hidden', !showCombo);
    if (showCombo) {
      comboEl.textContent = `🔥 ${state.combo} Combo`;
    }
  }

  const hudPill = document.getElementById('hud-gamify-pill');
  if (hudPill) {
    hudPill.classList.toggle('hidden', !enabled);
    hudPill.classList.toggle('inline-flex', enabled);
    if (enabled) {
      const g = getGamifyData();
      const lv = getGamifyLevelInfo(g.xp);
      const lvEl = document.getElementById('hud-level-text');
      const stEl = document.getElementById('hud-streak-text');
      if (lvEl) lvEl.textContent = `⭐ Lv.${lv.level}`;
      if (stEl) stEl.textContent = g.streakDays > 0 ? `🔥${g.streakDays}` : '';
    }
  }

  const modsBtn = document.getElementById('btn-gamify-mods-pop');
  if (modsBtn) modsBtn.classList.toggle('hidden', !enabled);
  const modsPanel = document.getElementById('opt-gamify-plugins-panel');
  if (modsPanel) modsPanel.classList.toggle('hidden', !enabled);
  if (!enabled) {
    document.getElementById('gamify-mods-popover')?.classList.add('hidden');
  }
  if (typeof updateRolling10sHUD === 'function') {
    updateRolling10sHUD();
  }
  if (typeof updateGhostRacerTrack === 'function') {
    updateGhostRacerTrack();
  }
  if (typeof syncGamifyVisualRuntime === 'function') {
    syncGamifyVisualRuntime();
  }
  if (typeof syncGamifyPetRuntime === 'function') {
    syncGamifyPetRuntime();
  }
}

function renderGamifyPluginsUI() {
  if (typeof normalizeGamifyPlugins !== 'function') return;
  state.options.gamifyPlugins = normalizeGamifyPlugins(state.options.gamifyPlugins);
  const cfg = state.options.gamifyPlugins;

  const renderGroupHtml = (prefix, compact) => {
    const pad = compact ? 'px-2.5 py-1.5' : 'px-3 py-2';
    const radioOpt = (groupKey, value, icon, titleKey, descKey) => {
      const checked = cfg[groupKey] === value ? 'checked' : '';
      const activeCls = checked ? 'border-amber-500/60 bg-amber-500/10' : 'border-slate-400/20 hover:border-amber-500/40';
      return `
        <label class="flex items-start justify-between gap-2 ${pad} rounded-xl border ${activeCls} cursor-pointer transition">
          <div class="min-w-0">
            <div class="text-xs font-bold leading-snug">${icon ? icon + ' ' : ''}${t(titleKey)}</div>
            ${descKey ? `<div class="text-[11px] opacity-65 leading-snug mt-0.5">${t(descKey)}</div>` : ''}
          </div>
          <input type="radio" name="${prefix}-${groupKey}" data-gamify-group="${groupKey}" value="${value}" ${checked} class="w-4 h-4 mt-0.5 accent-amber-500 cursor-pointer shrink-0">
        </label>
      `;
    };
    const checkOpt = (key, icon, titleKey, descKey, extraBtnHtml = '') => {
      const checked = cfg[key] ? 'checked' : '';
      return `
        <div class="flex items-start justify-between gap-2 ${pad} rounded-xl border border-slate-400/20 hover:border-amber-500/40 transition">
          <label class="flex-1 flex items-start gap-2 cursor-pointer min-w-0">
            <input type="checkbox" data-gamify-toggle="${key}" ${checked} class="w-4 h-4 mt-0.5 accent-amber-500 cursor-pointer shrink-0">
            <div class="min-w-0">
              <div class="text-xs font-bold leading-snug">${icon} ${t(titleKey)}</div>
              <div class="text-[11px] opacity-65 leading-snug mt-0.5">${t(descKey)}</div>
            </div>
          </label>
          ${extraBtnHtml}
        </div>
      `;
    };
    const testBtn = `<button type="button" data-test-gamify-sfx="1" class="px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-bold shrink-0 cursor-pointer transition">${t('modTestSfx')}</button>`;

    return `
      <div class="flex flex-col gap-1.5">
        <div class="text-[11px] font-black opacity-75">${t('modGroupVisual')}</div>
        ${radioOpt('visualFx', 'off', '', 'modOff', '')}
        ${radioOpt('visualFx', 'fireworks', '🎆', 'modFireworks', 'modFireworksDesc')}
        ${radioOpt('visualFx', 'balloons', '🎈', 'modBalloons', 'modBalloonsDesc')}
      </div>
      <div class="flex flex-col gap-1.5 mt-2">
        <div class="text-[11px] font-black opacity-75">${t('modGroupVoice')}</div>
        ${radioOpt('voiceFx', 'off', '', 'modOff', '')}
        ${radioOpt('voiceFx', 'cheers', '💬', 'modCheers', 'modCheersDesc')}
        ${radioOpt('voiceFx', 'taunts', '😈', 'modTaunts', 'modTauntsDesc')}
      </div>
      <div class="flex flex-col gap-1.5 mt-2">
        <div class="text-[11px] font-black opacity-75">${t('modGroupPet')}</div>
        ${radioOpt('petFx', 'off', '', 'modOff', '')}
        ${radioOpt('petFx', 'cat', '🐱', 'modPetCat', 'modPetCatDesc')}
        ${radioOpt('petFx', 'dog', '🐶', 'modPetDog', 'modPetDogDesc')}
        ${radioOpt('petFx', 'dino', '🦖', 'modPetDino', 'modPetDinoDesc')}
        ${radioOpt('petFx', 'hamster', '🐹', 'modPetHamster', 'modPetHamsterDesc')}
        ${radioOpt('petFx', 'capybara', '🦫', 'modPetCapybara', 'modPetCapybaraDesc')}
        ${radioOpt('petFx', 'penguin', '🐧', 'modPetPenguin', 'modPetPenguinDesc')}
        ${radioOpt('petFx', 'panda', '🐼', 'modPetPanda', 'modPetPandaDesc')}
        ${radioOpt('petFx', 'ufo', '🛸', 'modPetUfo', 'modPetUfoDesc')}
        ${radioOpt('petFx', 'ninja', '🥷', 'modPetNinja', 'modPetNinjaDesc')}
        ${radioOpt('petFx', 'boba', '🧋', 'modPetBoba', 'modPetBobaDesc')}
        ${radioOpt('petFx', 'taekwondo', '🥋', 'modPetTaekwondo', 'modPetTaekwondoDesc')}
        ${radioOpt('petFx', 'elephant', '🐘', 'modPetElephant', 'modPetElephantDesc')}
        ${radioOpt('petFx', 'cowboy', '🤠', 'modPetCowboy', 'modPetCowboyDesc')}
      </div>
      <div class="flex flex-col gap-1.5 mt-2">
        <div class="text-[11px] font-black opacity-75">${t('modGroupTools')}</div>
        ${checkOpt('rolling10s', '⚡', 'modRolling10s', 'modRolling10sDesc')}
        ${checkOpt('ghostRacer', '👻', 'modGhostRacer', 'modGhostRacerDesc')}
        ${checkOpt('fxSound', '🔊', 'modFxSound', 'modFxSoundDesc', testBtn)}
      </div>
    `;
  };

  const bindContainer = (containerId, prefix, compact) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.className = 'flex flex-col gap-1';
    el.innerHTML = renderGroupHtml(prefix, compact);

    el.querySelectorAll('input[data-gamify-group]').forEach(rb => {
      rb.addEventListener('change', (e) => {
        const gKey = e.target.dataset.gamifyGroup;
        state.options.gamifyPlugins[gKey] = e.target.value;
        persistData();
        renderGamifyPluginsUI();
        updateGamificationHUD();
        e.target.blur();
      });
    });
    el.querySelectorAll('input[data-gamify-toggle]').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const k = e.target.dataset.gamifyToggle;
        state.options.gamifyPlugins[k] = !!e.target.checked;
        persistData();
        renderGamifyPluginsUI();
        updateGamificationHUD();
        e.target.blur();
      });
    });
    el.querySelectorAll('button[data-test-gamify-sfx]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof playGamifySynth === 'function') {
          const vfx = state.options.gamifyPlugins.visualFx;
          const vox = state.options.gamifyPlugins.voiceFx;
          if (vfx === 'balloons') {
            playGamifySynth('inflate', { stage: 2, preview: true });
            setTimeout(() => playGamifySynth('boom', { preview: true }), 260);
          } else if (vox === 'taunts') {
            playGamifySynth('taunt', { preview: true });
          } else {
            playGamifySynth('firework', { preview: true });
          }
        }
        e.currentTarget.blur();
      });
    });
  };

  bindContainer('opt-gamify-plugins-list', 'opt', false);
  bindContainer('pop-gamify-plugins-list', 'pop', true);
}

function fireConfetti() {
  if (!state.options.gamification || reduceMotion()) return;
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.remove('hidden');

  const colors = ['#facc15', '#38bdf8', '#4ade80', '#fb7185', '#c084fc', '#fb923c'];
  const particles = Array.from({ length: 48 }, () => ({
    x: canvas.width * (0.25 + Math.random() * 0.5),
    y: canvas.height * 0.18 + Math.random() * 40,
    vx: (Math.random() - 0.5) * 9,
    vy: -3 - Math.random() * 5,
    size: 5 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));

  let frame = 0;
  const tick = () => {
    if (reduceMotion()) { canvas.classList.add('hidden'); return; }
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.rot += p.vrot;
      p.life -= 0.016;
      if (p.life > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }
    if (alive && frame < 85) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.add('hidden');
    }
  };
  requestAnimationFrame(tick);
}

// ==================== 3. 題目生成器 ====================
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function resetRoundStats() {
  state.practicePausedAt = null;
  state.cursor = 0;
  state.startTime = null;
  state.typedCount = 0;
  state.errorCount = 0;
  if (typeof TypingEventBus !== 'undefined') {
    TypingEventBus.emit('reset', {});
  }
}

function generateLessonDrill() {
  const layout = getActiveLayout();
  const lessonsList = getLessonsForLayout(layout);
  const lesson = lessonsList.find(l => l.id === state.currentLesson) || lessonsList[0];

  // 🇹🇼 第 10 課：注音音節拼合過渡課（聲母＋介音＋韻母＋聲調連貫練習，銜接單鍵與詞彙）
  if (layout === 'zhuyin' && lesson && lesson.isSyllableBridge && !state.weakDrillMode) {
    const ZHUYIN_BRIDGE_SYLLABLES = [
      'ㄓㄨㄥ ', 'ㄒㄩㄝˊ', 'ㄊㄞˊ', 'ㄨㄢ ', 'ㄉㄚˇ', 'ㄗˋ', 'ㄆㄥˊ', 'ㄧㄡˇ',
      'ㄌㄠˇ', 'ㄕ ', 'ㄏㄠˇ', 'ㄒㄧㄝˋ', 'ㄎㄨㄞˋ', 'ㄌㄜˋ', 'ㄐㄧㄣˋ', 'ㄅㄨˋ',
      'ㄨㄣˊ', 'ㄕㄨㄛ ', 'ㄏㄨㄚˋ', 'ㄔ ', 'ㄈㄢˋ', 'ㄏㄜ ', 'ㄕㄨㄟˇ', 'ㄑㄩˋ',
      'ㄌㄞˊ', 'ㄒㄧㄤˇ', 'ㄧㄠˋ', 'ㄇㄞˇ', 'ㄎㄢˋ', 'ㄊㄧㄥ ', 'ㄒㄧㄝˇ', 'ㄉㄨˊ',
      'ㄗㄨㄛˋ', 'ㄍㄟˇ', 'ㄋㄚˊ', 'ㄅㄤ ', 'ㄇㄤˊ', 'ㄉㄥˇ', 'ㄨㄣˋ', 'ㄐㄧㄚ '
    ];
    const targets = [];
    const pool = [...ZHUYIN_BRIDGE_SYLLABLES];
    const groupCount = 6;
    for (let g = 0; g < groupCount; g++) {
      const idx = Math.floor(Math.random() * pool.length);
      const syl = pool.splice(idx, 1)[0] || ZHUYIN_BRIDGE_SYLLABLES[g];
      for (const sym of Array.from(syl)) {
        const code = ZH_TO_CODE[sym];
        if (code) {
          targets.push({ code, displayZh: sym === ' ' ? '␣' : sym });
        }
      }
      if (g < groupCount - 1 && !syl.endsWith(' ')) {
        targets.push({ code: 'Space', displayZh: ' ' });
      }
    }
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    return;
  }

  const activeLayoutCodes = new Set(
    ((typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(layout).flat() : KEY_ROWS.flat()).map(k => k.code)
  );
  const allUnlocked = getUnlockedKeysForLesson(state.currentLesson, layout).filter(c => activeLayoutCodes.has(c));
  const lessonNewActive = lesson.newKeys.filter(c => activeLayoutCodes.has(c));
  let primaryPool = lessonNewActive.length > 0 ? lessonNewActive : allUnlocked;
  let secondaryPool = allUnlocked.filter(k => !primaryPool.includes(k));

  if (state.weakDrillMode && state.weakDrillKeys.length > 0) {
    primaryPool = state.weakDrillKeys;
    secondaryPool = allUnlocked;
  }

  const nonSpacePrimary = primaryPool.filter(k => k !== 'Space');
  const nonSpaceSecondary = secondaryPool.filter(k => k !== 'Space');
  const fallbackPool = nonSpacePrimary.length ? nonSpacePrimary : allUnlocked.filter(k => k !== 'Space');

  const groups = 6;
  const targets = [];

  for (let g = 0; g < groups; g++) {
    const len = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < len; i++) {
      const code = (nonSpaceSecondary.length > 0 && Math.random() > 0.7)
        ? pickRandom(nonSpaceSecondary)
        : pickRandom(fallbackPool);
      const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
      const disp = gPack
        ? getKeyPrimarySymbol(code, layout).toLowerCase()
        : layout === 'ko_2set'
          ? getKeyPrimarySymbol(code, 'ko_2set')
          : layout === 'es_qwerty' && code === 'Semicolon'
            ? 'ñ'
            : isLatinLayout(layout)
              ? CODE_TO_KEY[code].en.toLowerCase()
              : CODE_TO_KEY[code].zh;
      targets.push({ code, displayZh: disp });
    }
    if (g < groups - 1) {
      targets.push({ code: 'Space', displayZh: ' ' });
    }
  }

  state.flatTargets = targets;
  resetRoundStats();
  renderPrompt();
  updateUI();
}

function getActiveDeckIdForLayout(layout = getActiveLayout()) {
  if (layout === 'zhuyin') return state.options.zhDeckId || 'tbcl_3000';
  if (layout === 'en_qwerty') return state.options.enDeckId || 'tw_junior';
  if (layout === 'ja_romaji') return state.options.jaDeckId || 'ja_kana_basic';
  if (layout === 'ko_2set') return state.options.koDeckId || 'ko_basic';
  if (layout === 'es_qwerty') return state.options.esDeckId || 'es_basic';
  return (state.options.globalDeckByLayout && state.options.globalDeckByLayout[layout]) || '';
}

const _worldCorePoolCache = {};

function getActiveWordSourcePool() {
  const layout = getActiveLayout();
  if (typeof WORLD_CORE_DECK_ID !== 'undefined' && getActiveDeckIdForLayout(layout) === WORLD_CORE_DECK_ID && typeof buildWorldCorePoolForLayout === 'function') {
    const variant = (typeof getActiveKbVariant === 'function') ? (getActiveKbVariant(layout) || '') : '';
    const jaStyle = layout === 'ja_romaji' ? (state.options.jaRomajiStyle || 'hepburn') : '';
    const cacheKey = `${layout}|${variant}|${jaStyle}`;
    if (!_worldCorePoolCache[cacheKey]) {
      _worldCorePoolCache[cacheKey] = buildWorldCorePoolForLayout(layout, jaStyle);
    }
    const fullCore = _worldCorePoolCache[cacheKey];
    const cat = state.worldCoreCat || 'all';
    const byCat = cat === 'all' ? fullCore : fullCore.filter(it => it.cat === cat);
    if (state.worldCoreUnmasteredOnly) {
      const masteredMap = (saved.worldCoreMastered && saved.worldCoreMastered[layout]) || {};
      const unmastered = byCat.filter(it => !masteredMap[it.word]);
      if (unmastered.length > 0) return unmastered;
    }
    return byCat;
  }
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  return gPack
    ? (globalWordPools[layout] || [])
    : layout === 'en_qwerty'
      ? activeEnWordPool
      : layout === 'ja_romaji'
        ? activeJaWordPool
        : layout === 'ko_2set'
          ? activeKoWordPool
          : layout === 'es_qwerty'
            ? activeEsWordPool
            : activeWordPool;
}

// 🎯 借鏡 Keybr：依目前鍵盤的每鍵錯誤率與平均延遲，為詞彙計算智慧弱鍵加權分數
function buildWeakKeyScoreFn(layout) {
  const ls = getLayoutStats(layout);
  const weakMap = (ls && ls.weakKeys) || {};
  const ksMap = (ls && ls.keyStats) || {};
  const keyScores = {};
  let hasAny = false;

  for (const [code, errs] of Object.entries(weakMap)) {
    const e = Number(errs) || 0;
    if (e > 0) {
      keyScores[code] = (keyScores[code] || 0) + Math.min(3, Math.log2(e + 1));
      hasAny = true;
    }
  }
  for (const [code, ks] of Object.entries(ksMap)) {
    if (!ks || !ks.hits) continue;
    const errRate = (ks.errs || 0) / Math.max(1, ks.hits);
    const avgMs = ks.hits >= 3 && ks.totalMs ? (ks.totalMs / ks.hits) : 0;
    let s = 0;
    if (errRate > 0.08) s += Math.min(3, errRate * 10);
    if (avgMs > 280) s += Math.min(2.5, (avgMs - 280) / 200);
    if (s > 0) {
      keyScores[code] = (keyScores[code] || 0) + s;
      hasAny = true;
    }
  }
  if (!hasAny) return null;

  return (item) => {
    if (!item) return 0;
    let score = 0;
    if (Array.isArray(item.codes) && item.codes.length > 0) {
      for (const c of item.codes) score += keyScores[c] || 0;
      return score / Math.sqrt(item.codes.length);
    }
    if (Array.isArray(item.chars) && item.chars.length > 0) {
      let cnt = 0;
      for (const ch of item.chars) {
        if (Array.isArray(ch.codes)) {
          for (const ck of ch.codes) { score += keyScores[ck.code] || 0; cnt++; }
        } else if (typeof ch.z === 'string') {
          for (const sym of Array.from(ch.z)) {
            const c = ZH_TO_CODE[sym];
            if (c) { score += keyScores[c] || 0; cnt++; }
          }
        }
      }
      return cnt > 0 ? score / Math.sqrt(cnt) : 0;
    }
    const str = item.romaji || item.typing || item.word || '';
    if (str) {
      let cnt = 0;
      for (const ch of Array.from(str)) {
        const c = (layout === 'es_qwerty' && typeof esCharToCode === 'function')
          ? esCharToCode(ch)
          : EN_CHAR_TO_CODE[ch.toLowerCase()];
        if (c) { score += keyScores[c] || 0; cnt++; }
      }
      return cnt > 0 ? score / Math.sqrt(cnt) : 0;
    }
    return 0;
  };
}

function getWordBandMeta() {
  const sourcePool = getActiveWordSourcePool();
  const totalLen = sourcePool.length;
  const rawSize = Number(state.options && state.options.wordBandSize);
  const bandSize = [100, 200, 500, 1000].includes(rawSize) ? rawSize : 500;
  const totalBands = Math.max(1, Math.ceil(totalLen / bandSize));
  let selected = null; // null = 全部
  if (Array.isArray(state.wordBands) && state.wordBands.length > 0) {
    const valid = [...new Set(state.wordBands.map(Number).filter(b => Number.isInteger(b) && b >= 1 && b <= totalBands))].sort((a, b) => a - b);
    if (valid.length > 0 && valid.length < totalBands) {
      selected = valid;
    }
  }
  return { sourcePool, totalLen, bandSize, totalBands, selected };
}

function getFilteredWordPool() {
  const { sourcePool, totalLen, bandSize, selected } = getWordBandMeta();
  if (state.mistakeDrillWords && state.mistakeDrillWords.length > 0) {
    const mSet = new Set(state.mistakeDrillWords);
    const matched = sourcePool.filter(item => item && mSet.has(item.word));
    if (matched.length > 0) return matched;
    state.mistakeDrillWords = null;
  }
  if (totalLen <= 100 || !selected) return sourcePool;
  const pool = [];
  for (const b of selected) {
    const start = (b - 1) * bandSize;
    const end = Math.min(totalLen, b * bandSize);
    for (let i = start; i < end; i++) pool.push(sourcePool[i]);
  }
  return pool.length > 0 ? pool : sourcePool;
}

// 首行是教學用的固定例詞，不加入詞庫，也不替它們編造詞頻或排名。
const INTRO_WORDS = {
  'zh-TW': ['打字', '進步', '快樂'],
  'zh-CN': ['打字', '進步', '快樂'],
  en: ['typing', 'progress', 'happy'],
  ja: ['タイピング', '進歩', '幸せ'],
  ko: ['타자', '발전', '행복'],
  es: ['teclear', 'progreso', 'feliz'],
  pt: ['digitar', 'progresso', 'feliz'],
  id: ['mengetik', 'kemajuan', 'bahagia'],
  vi: ['gõ phím', 'tiến bộ', 'vui vẻ'],
  de: ['tippen', 'fortschritt', 'glücklich'],
  it: ['digitare', 'progresso', 'felice'],
  fr: ['taper', 'progrès', 'heureux'],
  tr: ['yazmak', 'ilerleme', 'mutlu'],
  ru: ['печатать', 'прогресс', 'радость'],
  ar: ['طباعة', 'تقدم', 'سعادة'],
  hi: ['टाइपिंग', 'प्रगति', 'खुशी'],
  th: ['พิมพ์', 'ก้าวหน้า', 'ความสุข']
};

function introWordsForLayout(layout) {
  const lang = getLayoutNativeLang(layout);
  const words = INTRO_WORDS[lang];
  if (!words) return null;
  return words.map((word, i) => {
    const gloss = INTRO_WORDS.en[i];
    if (lang === 'zh-TW') {
      const syllables = [['ㄉㄚˇ', 'ㄗˋ'], ['ㄐㄧㄣˋ', 'ㄅㄨˋ'], ['ㄎㄨㄞˋ', 'ㄌㄜˋ']][i];
      return { word, en: gloss, chars: Array.from(word, (c, j) => ({ c, z: syllables[j] })) };
    }
    if (lang === 'zh-CN') return { word, gloss, typing: ['dazi', 'jinbu', 'kuaile'][i] };
    if (lang === 'ja') {
      const kana = ['タイピング', 'しんぽ', 'しあわせ'][i];
      return { word, gloss, kana, romaji: kanaToRomaji(kana, state.options.jaRomajiStyle) };
    }
    if (lang === 'ko') return { word, gloss, chars: hangulWordToSpec(word) };
    if (lang === 'vi') {
      const typing = getActiveKbVariant(layout) === 'vni'
        ? viWordToVni(word) : Array.from(word.replaceAll(' ', ''), viCharToTelexSeq).join('');
      return { word, gloss, typing };
    }
    return { word, gloss, zh: lang === 'en' ? INTRO_WORDS['zh-TW'][i] : gloss };
  });
}

function sampleWordIndex(pool, mode, weakScoreFn) {
  const n = pool.length;
  if (n <= 1) return 0;
  if (mode !== 'weak' || typeof weakScoreFn !== 'function') {
    return sampleWeightedIndex(pool, mode === 'weak' ? 'zipf' : mode);
  }
  let totalWeight = 0;
  const weights = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const item = pool[i];
    const base = item.explicitFreq
      ? Math.max(Math.sqrt(item.explicitFreq), 1)
      : 1 / Math.pow((item.rank || (i + 1)) + 12, 0.55);
    const weakBoost = Math.max(0, Number(weakScoreFn(item)) || 0);
    const w = base * (1 + weakBoost * 8);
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

function generateWordsDrill(firstLine = null) {
  const layout = getActiveLayout();
  // 記憶最近 10 行詞彙實戰內容，讓 Backspace 可跨行退回上一行最後一個詞
  if (state.prevWordLinesLayout !== layout) {
    state.prevWordLines = [];
    state.prevWordLinesLayout = layout;
  } else if (!state.activeHomework && state.wordItems && state.wordItems.length > 0 && state.flatTargets && state.flatTargets.length > 0) {
    state.prevWordLines.push({
      wordItems: state.wordItems,
      flatTargets: state.flatTargets
    });
    if (state.prevWordLines.length > 10) state.prevWordLines.shift();
  }
  // 固定首行只替換抽詞步驟，沿用各鍵盤既有的拆鍵、提示與練習統計。
  const chosen = firstLine || [];
  const basePool = firstLine ? [] : getFilteredWordPool();

  const recentSet = new Set(state.recentWords);
  let candidatePool = basePool.filter(item => !recentSet.has(item.word));
  if (candidatePool.length < 15) {
    candidatePool = [...basePool];
  }

  const box = document.getElementById('typing-display-box');
  const availWidth = (box && box.clientWidth > 200) ? (box.clientWidth - 72) : 820;
  const isProjector = state.options.projector;
  const weakScoreFn = state.wordFreqMode === 'weak' ? buildWeakKeyScoreFn(layout) : null;

  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  if (gPack) {
    const isPhonetic = gPack.mode === 'phonetic';
    const charW = isProjector ? 30 : 21;
    const wordOverhead = isProjector ? 40 : 30;
    const gapW = 14;
    const maxWords = isProjector ? 3 : 5;
    const maxTotalKeys = isProjector ? 22 : 34;

    let totalKeys = 0;
    let usedWidth = 0;
    let attempts = 0;

    while (candidatePool.length > 0 && chosen.length < maxWords && totalKeys < maxTotalKeys && attempts < 80) {
      attempts++;
      const idx = sampleWordIndex(candidatePool, state.wordFreqMode, weakScoreFn);
      const picked = candidatePool.splice(idx, 1)[0];
      if (!picked || !picked.word) continue;
      const keyStr = isPhonetic ? picked.typing : picked.word;
      const kLen = keyStr.length;
      const estW = Math.max(kLen, picked.word.length * 1.2) * charW + wordOverhead + (chosen.length > 0 ? gapW : 0);
      if (chosen.length > 0 && (totalKeys + kLen > maxTotalKeys || usedWidth + estW > availWidth)) {
        continue;
      }
      chosen.push(picked);
      totalKeys += kLen;
      usedWidth += estW;
    }

    if (chosen.length === 0 && basePool.length > 0) chosen.push(basePool[0]);

    state.recentWords.push(...chosen.map(c => c.word));
    if (state.recentWords.length > 60) state.recentWords = state.recentWords.slice(-60);

    const targets = [];
    const wordItems = chosen.map((item, wIdx) => {
      const displayWord = (layout === 'zh_pinyin' && typeof convertZhPinyinScript === 'function')
        ? convertZhPinyinScript(item.word, getActiveZhPinyinScript())
        : item.word;
      const keyStr = isPhonetic ? item.typing : item.word;
      const gOv = (typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(gPack) : gPack.keyOverrides;
      const letters = Array.from(keyStr).map((ch, cIdx) => {
        let code = item.codes ? item.codes[cIdx] : null;
        let needShift = Boolean(item.shifts && item.shifts[cIdx]);
        if (!code) {
          const spec = (typeof resolveGlobalCharSpec === 'function') ? resolveGlobalCharSpec(gPack, ch) : null;
          if (spec && spec.code) {
            code = spec.code;
            needShift = !!spec.shift;
          } else {
            code = mapLatinCharWithOverrides(ch, gOv);
          }
        }
        const targetIndex = targets.length;
        if (code) {
          targets.push({ code, displayZh: ch, shift: needShift, wordIdx: wIdx, charIdx: cIdx, isGlobalWord: true });
        }
        return { ch, targetIndex, shift: needShift };
      });
      // 每個詞尾皆加空白鍵目標（含行末最後一詞，維持手順一致且方便按 Enter 重聽最後一詞）
      const spaceTargetIndex = targets.length;
      targets.push({ code: 'Space', displayZh: ' ', wordIdx: wIdx, isWordSpace: true });
      return {
        word: displayWord,
        rawWord: item.word,
        romaji: isPhonetic ? item.typing : '',
        rank: item.rank,
        freq: item.freq,
        zh: item.gloss || '',
        gloss: item.gloss || '',
        glossMap: item.glossMap || null,
        letters,
        spaceTargetIndex
      };
    });

    state.wordItems = wordItems;
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    return;
  }

  if (layout === 'ko_2set') {
    // 韓文 2-Set 詞彙實戰：顯示韓文音節＋下方字母拆解鍵位＋可選英文釋義
    const charW = isProjector ? 74 : 52;
    const wordOverhead = isProjector ? 32 : 24;
    const gapW = 14;
    const maxWords = isProjector ? 4 : 5;
    const maxTotalChars = isProjector ? 8 : 11;

    let totalChars = 0;
    let usedWidth = 0;
    let attempts = 0;

    while (candidatePool.length > 0 && chosen.length < maxWords && totalChars < maxTotalChars && attempts < 80) {
      attempts++;
      const idx = sampleWordIndex(candidatePool, state.wordFreqMode, weakScoreFn);
      const picked = candidatePool.splice(idx, 1)[0];
      if (!picked || !picked.chars) continue;

      const cLen = picked.chars.length;
      const estW = cLen * charW + wordOverhead + (chosen.length > 0 ? gapW : 0);
      if (chosen.length > 0 && (totalChars + cLen > maxTotalChars || usedWidth + estW > availWidth)) {
        continue;
      }
      chosen.push(picked);
      totalChars += cLen;
      usedWidth += estW;
    }

    if (chosen.length === 0) {
      const fb = buildKoDeckPool('ko_basic').slice(0, 3);
      chosen.push(...fb);
    }

    state.recentWords.push(...chosen.map(c => c.word));
    if (state.recentWords.length > 60) state.recentWords = state.recentWords.slice(-60);

    const targets = [];
    const wordItems = chosen.map((item, wIdx) => {
      const chars = item.chars.map((ch, cIdx) => {
        const codes = ch.codes.map(ck => {
          const targetIndex = targets.length;
          targets.push({ code: ck.code, displayZh: ck.sym, shift: !!ck.shift, wordIdx: wIdx, charIdx: cIdx });
          return { sym: ck.sym, code: ck.code, shift: !!ck.shift, targetIndex };
        });
        return { c: ch.c, codes };
      });
      return { word: item.word, rank: item.rank, freq: item.freq, en: item.gloss || '', glossMap: item.glossMap || null, chars };
    });

    state.wordItems = wordItems;
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    return;
  }

  if (layout === 'ja_romaji') {
    // 日語羅馬字詞彙實戰：顯示日語詞彙（漢字／假名）＋羅馬字逐鍵提示＋可選英文釋義
    const charW = isProjector ? 28 : 20;
    const wordOverhead = isProjector ? 44 : 34;
    const gapW = 14;
    const maxWords = isProjector ? 3 : 5;
    const maxTotalKeys = isProjector ? 22 : 34;

    let totalKeys = 0;
    let usedWidth = 0;
    let attempts = 0;

    while (candidatePool.length > 0 && chosen.length < maxWords && totalKeys < maxTotalKeys && attempts < 80) {
      attempts++;
      const idx = sampleWordIndex(candidatePool, state.wordFreqMode, weakScoreFn);
      const picked = candidatePool.splice(idx, 1)[0];
      if (!picked || !picked.romaji) continue;

      const kLen = picked.romaji.length;
      const estW = Math.max(kLen, picked.word.length * 1.4) * charW + wordOverhead + (chosen.length > 0 ? gapW : 0);
      if (chosen.length > 0 && (totalKeys + kLen > maxTotalKeys || usedWidth + estW > availWidth)) {
        continue;
      }
      chosen.push(picked);
      totalKeys += kLen;
      usedWidth += estW;
    }

    if (chosen.length === 0) {
      chosen.push({ word: 'おはよう', kana: 'おはよう', romaji: 'ohayou', rank: 1, freq: 960, gloss: 'good morning' });
    }

    state.recentWords.push(...chosen.map(c => c.word));
    if (state.recentWords.length > 60) state.recentWords = state.recentWords.slice(-60);

    const targets = [];
    const wordItems = chosen.map((item, wIdx) => {
      const letters = Array.from(item.romaji).map((ch, cIdx) => {
        const code = EN_CHAR_TO_CODE[ch.toLowerCase()];
        const targetIndex = targets.length;
        if (code) {
          targets.push({ code, displayZh: ch, wordIdx: wIdx, charIdx: cIdx, isJaWord: true });
        }
        return { ch, targetIndex };
      });
      // 每個詞尾皆加空白鍵目標（含行末最後一詞，維持手順一致）
      const spaceTargetIndex = targets.length;
      targets.push({ code: 'Space', displayZh: ' ', wordIdx: wIdx, isWordSpace: true });
      return {
        word: item.word,
        kana: item.kana,
        romaji: item.romaji,
        rank: item.rank,
        freq: item.freq,
        gloss: item.gloss || '',
        glossMap: item.glossMap || null,
        letters,
        spaceTargetIndex
      };
    });

    state.wordItems = wordItems;
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    return;
  }

  if (layout === 'en_qwerty' || layout === 'es_qwerty') {
    const isEs = layout === 'es_qwerty';
    // 英文／西語單字實戰：依真實語料頻率機率抽選，單字之間以空白鍵分隔
    const charW = isProjector ? 32 : 23;
    const wordOverhead = isProjector ? 34 : 26;
    const gapW = 14;
    const maxWords = isProjector ? 4 : 6;
    const maxTotalChars = isProjector ? 22 : 34;

    let totalChars = 0;
    let usedWidth = 0;
    let attempts = 0;

    while (candidatePool.length > 0 && chosen.length < maxWords && totalChars < maxTotalChars && attempts < 80) {
      attempts++;
      const idx = sampleWordIndex(candidatePool, state.wordFreqMode, weakScoreFn);
      const picked = candidatePool.splice(idx, 1)[0];
      if (!picked || !picked.word) continue;

      const cLen = picked.word.length;
      const estW = cLen * charW + wordOverhead + (chosen.length > 0 ? gapW : 0);
      if (chosen.length > 0 && (totalChars + cLen > maxTotalChars || usedWidth + estW > availWidth)) {
        continue;
      }
      chosen.push({ word: picked.word, rank: picked.rank, freq: picked.explicitFreq || picked.freq, zh: isEs ? (picked.gloss || '') : (picked.zh || ''), glossMap: picked.glossMap || null });
      totalChars += cLen;
      usedWidth += estW;
    }

    if (chosen.length === 0) {
      chosen.push(isEs ? { word: 'hola', rank: 1, freq: 980, zh: 'hello' } : { word: 'hello', rank: 1, freq: 1000 });
    }

    state.recentWords.push(...chosen.map(c => c.word));
    if (state.recentWords.length > 60) state.recentWords = state.recentWords.slice(-60);

    const targets = [];
    const isCodeDeck = !isEs && typeof activeEnDeckId !== 'undefined' && activeEnDeckId === 'code_symbols';
    const wordItems = chosen.map((item, wIdx) => {
      const letters = Array.from(item.word).map((ch, cIdx) => {
        const spec = (isCodeDeck && typeof getEnCharKeySpec === 'function')
          ? getEnCharKeySpec(ch)
          : { code: isEs ? esCharToCode(ch) : EN_CHAR_TO_CODE[ch.toLowerCase()], shift: false };
        const targetIndex = targets.length;
        if (spec && spec.code) {
          targets.push({ code: spec.code, displayZh: ch, wordIdx: wIdx, charIdx: cIdx, isEnWord: true, shift: !!spec.shift });
        }
        return { ch, targetIndex };
      });
      // 每個單字結尾皆加入空白鍵目標（含行末最後一詞，維持手順節奏一致）
      const spaceTargetIndex = targets.length;
      targets.push({ code: 'Space', displayZh: ' ', wordIdx: wIdx, charIdx: letters.length, isWordSpace: true });
      return { word: item.word, rank: item.rank, freq: item.freq, zh: item.zh || '', glossMap: item.glossMap || null, letters, spaceTargetIndex, isEn: true };
    });

    state.wordItems = wordItems;
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    return;
  }

  // 注音詞彙實戰
  const charW = isProjector ? 78 : 56;
  const wordOverhead = isProjector ? 36 : 26;
  const gapW = 14;
  const maxChars = isProjector ? 8 : 11;
  const minTwoCharW = 2 * charW + wordOverhead + gapW;

  let totalChars = 0;
  let usedWidth = 0;
  let attempts = 0;

  while (candidatePool.length > 0 && totalChars < maxChars && chosen.length < 5 && attempts < 80) {
    if (chosen.length > 0 && (availWidth - usedWidth) < minTwoCharW) break;
    attempts++;

    const idx = sampleWordIndex(candidatePool, state.wordFreqMode, weakScoreFn);
    const pickedMeta = candidatePool.splice(idx, 1)[0];
    const converted = (pickedMeta && Array.isArray(pickedMeta.chars))
      ? pickedMeta
      : wordToZhuyinItem(pickedMeta.word);
    if (!converted) continue;

    const cLen = converted.chars.length;
    const estW = cLen * charW + wordOverhead + (chosen.length > 0 ? gapW : 0);

    if (chosen.length > 0 && (totalChars + cLen > maxChars || usedWidth + estW > availWidth)) {
      continue;
    }
    chosen.push({ ...converted, rank: pickedMeta.rank, freq: pickedMeta.explicitFreq || pickedMeta.freq, en: pickedMeta.en || '', glossMap: pickedMeta.glossMap || null });
    totalChars += cLen;
    usedWidth += estW;
  }

  if (chosen.length === 0) {
    for (let i = 0; i < 4; i++) {
      const fb = pickRandom(FALLBACK_WORD_DICT);
      chosen.push({ ...fb, rank: i + 1 });
    }
  }

  state.recentWords.push(...chosen.map(c => c.word));
  if (state.recentWords.length > 60) {
    state.recentWords = state.recentWords.slice(-60);
  }

  const targets = [];
  const wordItems = chosen.map((item, wIdx) => {
    const chars = item.chars.map((ch, cIdx) => {
      const codes = [];
      for (const sym of ch.z) {
        const code = ZH_TO_CODE[sym];
        if (code) {
          codes.push({ code, sym: sym === ' ' ? '␣' : sym, targetIndex: targets.length });
          targets.push({
            code,
            displayZh: sym === ' ' ? '␣' : sym,
            wordIdx: wIdx,
            charIdx: cIdx
          });
        }
      }
      return { c: ch.c, codes };
    });
    return { word: item.word, rank: item.rank, freq: item.freq, en: item.en || '', glossMap: item.glossMap || null, chars };
  });

  state.wordItems = wordItems;
  state.flatTargets = targets;
  resetRoundStats();
  renderPrompt();
  updateUI();
}

// ==================== 4. 固定高度單行雙向等比縮放（水平與垂直皆永不裁切、永不撐開題目框） ====================
function fitPromptToSingleLine() {
  const box = document.getElementById('typing-display-box');
  if (!box) return;
  const targetEl = state.articleData
    ? document.getElementById('prompt-article')
    : state.tab === 'lessons'
      ? document.getElementById('prompt-lessons')
      : state.tab === 'words'
        ? document.getElementById('prompt-words')
        : null;
  if (!targetEl) return;

  targetEl.style.transform = '';
  const maxW = box.clientWidth - 40;
  const instEl = document.getElementById('finger-instruction');
  const instH = (instEl && !instEl.classList.contains('hidden')) ? (instEl.offsetHeight + 12) : 0;
  const maxH = box.clientHeight - 46 - instH;

  const contentW = targetEl.scrollWidth;
  const contentH = targetEl.scrollHeight;
  const isFs = document.body.classList.contains('is-fullscreen');

  let scale = 1;
  if (contentW > 0 && contentH > 0 && maxW > 0 && maxH > 0) {
    const ratioX = maxW / contentW;
    const ratioY = maxH / contentH;
    const maxAllowed = isFs ? 3.2 : 1;
    scale = Math.max(isFs ? 0.42 : 0, Math.min(maxAllowed, ratioX, ratioY));
  }

  if (Math.abs(scale - 1) > 0.005) {
    targetEl.style.transform = `scale(${scale.toFixed(3)})`;
  }
}

function fitHeaderRow1ToFullscreen() {
  const rootStyle = document.documentElement.style;
  if (!document.body.classList.contains('is-fullscreen')) {
    rootStyle.removeProperty('--fs-row1-font');
    return;
  }
  const row1 = document.getElementById('header-row-1');
  if (!row1 || row1.clientWidth <= 0) return;
  // 二分搜尋：在維持「嚴格單列不換行、不溢出」前提下，依任意解析度／DPI／瀏覽器縮放把第 1 列字級放到最大（9px ~ 48px）
  let lo = 9;
  let hi = 48;
  let best = 9;
  for (let i = 0; i < 11; i++) {
    const mid = Math.round(((lo + hi) / 2) * 2) / 2;
    rootStyle.setProperty('--fs-row1-font', `${mid}px`);
    if (row1.scrollWidth <= row1.clientWidth + 1) {
      best = mid;
      lo = mid + 0.5;
    } else {
      hi = mid - 0.5;
    }
  }
  rootStyle.setProperty('--fs-row1-font', `${best}px`);
}

function fitKeyboardToStage() {
  fitHeaderRow1ToFullscreen();
  const rootStyle = document.documentElement.style;
  if (!document.body.classList.contains('is-fullscreen')) {
    ['--fs-key-w', '--fs-key-h', '--fs-space-w', '--fs-space-h', '--fs-key-zh', '--fs-key-en']
      .forEach(v => rootStyle.removeProperty(v));
    return;
  }
  const wrap = document.getElementById('keyboard-hands-wrapper');
  const card = wrap && wrap.parentElement;
  if (!card) return;
  const availW = Math.max(280, card.clientWidth - 40);
  const availH = Math.max(180, card.clientHeight - 62);
  // 4 排字元鍵（當右側顯示「=＋BACK」或「'＋ENTER」或左右 Shift 時寬度約 14.2 倍鍵寬；含右翼 12 鍵的鍵盤約 13.4 倍鍵寬；其餘約 12.15 倍鍵寬）
  const activeLayoutFs = getActiveLayout();
  const activeRows = (typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(activeLayoutFs) : KEY_ROWS;
  const hasWideRow = activeRows.some(r => r.length >= 12);
  const hasRightAuxKeys = (state.tab === 'words' || state.tab === 'phrases') || isVoiceModeActive() || (typeof isShiftEnabledLayout === 'function' && isShiftEnabledLayout(activeLayoutFs));
  const maxByW = availW / (hasRightAuxKeys ? 14.2 : hasWideRow ? 13.4 : 12.15);
  const maxByH = availH / 5.65;
  const keyH = Math.max(30, Math.min(230, Math.floor(Math.min(maxByH, maxByW * 0.96))));
  const keyW = Math.max(30, Math.min(240, Math.floor(Math.min(maxByW, keyH * 1.08))));
  rootStyle.setProperty('--fs-key-w', `${keyW}px`);
  rootStyle.setProperty('--fs-key-h', `${keyH}px`);
  rootStyle.setProperty('--fs-space-w', `${Math.round(keyW * 5.7)}px`);
  rootStyle.setProperty('--fs-space-h', `${Math.round(keyH * 0.84)}px`);
  rootStyle.setProperty('--fs-key-zh', `${Math.max(13, Math.round(keyH * 0.36))}px`);
  rootStyle.setProperty('--fs-key-en', `${Math.max(9, Math.round(keyH * 0.18))}px`);
}

// ==================== 5. 畫面渲染 ====================
function renderPrompt() {
  const lessonsEl = document.getElementById('prompt-lessons');
  const wordsEl = document.getElementById('prompt-words');
  const articleEl = document.getElementById('prompt-article');
  const articleProgWrap = document.getElementById('article-progress-wrap');

  const curLayoutPrompt = getActiveLayout();
  const curGPackPrompt = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(curLayoutPrompt) : null;
  const promptDir = (curGPackPrompt && curGPackPrompt.rtl) ? 'rtl' : 'ltr';
  if (lessonsEl) lessonsEl.dir = promptDir;
  if (wordsEl) wordsEl.dir = promptDir;
  if (articleEl) articleEl.dir = promptDir;

  // Lv.4 完整文章抄打模式（固定高度單行滑動視窗，絕不撐開鍵盤）
  if (state.articleData && articleEl) {
    lessonsEl.classList.add('hidden');
    lessonsEl.innerHTML = '';
    wordsEl.classList.add('hidden');
    wordsEl.classList.remove('flex');
    wordsEl.innerHTML = '';
    articleEl.classList.remove('hidden');
    articleEl.classList.add('flex');
    const isMpRace = (typeof isMultiplayerActive === 'function' && isMultiplayerActive()) || (typeof MpState !== 'undefined' && MpState.status === 'finished');
    if (articleProgWrap) articleProgWrap.classList.toggle('hidden', isMpRace);

    const { tokens } = state.articleData;
    const totalTargets = state.flatTargets.length || 1;
    const curTarget = state.flatTargets[state.cursor] || state.flatTargets[totalTargets - 1];
    const curTokIdx = curTarget ? curTarget.tokenIdx : tokens.length - 1;
    const curLayout = getActiveLayout();
    const isPhoneticArticle = (curLayout === 'zhuyin' || curLayout === 'zh_pinyin' || curLayout === 'ko_2set' || curLayout === 'ja_romaji' || curLayout === 'vi_telex');

    // 定格分頁顯示（不隨每一個字左右抖動）：實境短句絕大多數整句一次定格顯示，長文章才整頁切換
    const pageSize = isPhoneticArticle ? 22 : 68;
    let startIdx = 0;
    let endIdx = tokens.length;
    if (tokens.length > pageSize) {
      const pageIdx = Math.floor(curTokIdx / pageSize);
      startIdx = pageIdx * pageSize;
      endIdx = Math.min(tokens.length, startIdx + pageSize);
    }

    const htmlParts = [];
    for (let i = startIdx; i < endIdx; i++) {
      const tk = tokens[i];
      if (tk.ch === '\n') {
        htmlParts.push('<span class="inline-block px-1 text-base opacity-35 font-mono">↵</span>');
        continue;
      }
      if (!tk.typable) {
        const passed = i < curTokIdx;
        htmlParts.push(`<span class="inline-block px-0.5 text-2xl sm:text-3xl font-bold ${passed ? 'opacity-25' : 'opacity-65'}">${escapeHtml(tk.ch)}</span>`);
        continue;
      }
      const isCurrent = i === curTokIdx;
      const allDone = tk.endTarget < state.cursor;
      if (isPhoneticArticle) {
        const subHtml = tk.codes.map(c => {
          let sc = 'inline-block px-0.5 rounded font-bold ';
          if (c.targetIndex < state.cursor) sc += 'text-emerald-500 opacity-75';
          else if (c.targetIndex === state.cursor) sc += 'bg-[#facc15] text-[#0f172a]';
          else sc += 'opacity-55';
          return `<span id="pt-${c.targetIndex}" class="${sc}">${escapeHtml(c.sym)}</span>`;
        }).join('');
        htmlParts.push(`
          <div class="inline-flex flex-col items-center px-1.5 py-0.5 rounded-lg ${isCurrent ? 'ring-1 ring-amber-400/75 bg-amber-500/10' : ''}">
            <div class="word-char-main text-2xl sm:text-3xl font-bold leading-tight ${allDone ? 'opacity-30' : isCurrent ? 'text-amber-500' : ''}">${escapeHtml(tk.ch)}</div>
            <div class="word-zhuyin-sub text-xs sm:text-sm font-mono-zh mt-0.5 flex items-center gap-0.5">${subHtml}</div>
          </div>
        `);
      } else {
        const c = tk.codes[0];
        const disp = tk.ch === ' ' ? '&nbsp;' : escapeHtml(tk.ch);
        const spanDisp = (curGPackPrompt && curGPackPrompt.rtl) ? 'inline' : 'inline-block px-0.5';
        let cls = `${spanDisp} rounded font-mono-zh text-2xl sm:text-3xl font-bold `;
        if (allDone) cls += 'opacity-30';
        else if (c && c.targetIndex === state.cursor) cls += 'bg-[#facc15] text-[#0f172a] shadow-sm';
        htmlParts.push(`<span ${c ? `id="pt-${c.targetIndex}"` : ''} class="${cls}">${disp}</span>`);
      }
    }
    articleEl.innerHTML = htmlParts.join('');

    const pct = Math.min(100, Math.round((state.cursor / totalTargets) * 100));
    const barEl = document.getElementById('article-progress-bar');
    const lblEl = document.getElementById('article-progress-label');
    if (barEl) barEl.style.width = `${pct}%`;
    if (lblEl) lblEl.textContent = `${pct}% (${state.cursor}/${totalTargets})`;

    requestAnimationFrame(fitPromptToSingleLine);
    return;
  }

  if (articleEl) {
    articleEl.classList.add('hidden');
    articleEl.classList.remove('flex');
  }
  if (articleProgWrap) articleProgWrap.classList.add('hidden');

  if (state.tab === 'lessons') {
    lessonsEl.classList.remove('hidden');
    wordsEl.classList.add('hidden');
    wordsEl.classList.remove('flex');
    wordsEl.innerHTML = '';
    if (articleEl) articleEl.innerHTML = '';

    lessonsEl.innerHTML = state.flatTargets.map((t, idx) => {
      const isSpace = t.code === 'Space';
      const charText = isSpace ? '&nbsp;' : t.displayZh;
      let cls = 'prompt-lesson-char inline-block text-3xl sm:text-4xl font-bold px-1.5 py-0.5 rounded-lg transition-colors ';
      if (idx < state.cursor) {
        cls += 'opacity-30';
      } else if (idx === state.cursor) {
        cls += 'bg-[#facc15] text-[#0f172a] shadow-sm';
      } else {
        cls += '';
      }
      return `<span id="pt-${idx}" class="${cls}">${charText}</span>`;
    }).join('');

    requestAnimationFrame(fitPromptToSingleLine);
  } else if (state.tab === 'words') {
    lessonsEl.classList.add('hidden');
    lessonsEl.innerHTML = '';
    if (articleEl) articleEl.innerHTML = '';
    wordsEl.classList.remove('hidden');
    wordsEl.classList.add('flex');

    const currentTarget = state.flatTargets[state.cursor];

    const curLayout = getActiveLayout();
    const curGPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(curLayout) : null;
    const showRank = state.options.showWordRank !== false;
    const deckTotal = getActiveWordSourcePool().length;
    maybeAutoSpeakDictationWord(currentTarget, curLayout);
    if (curLayout === 'ja_romaji' || (curGPack && curGPack.mode === 'phonetic')) {
      wordsEl.innerHTML = state.wordItems.map((wItem, wIdx) => {
        if (!wItem || !Array.isArray(wItem.letters)) return '';
        const isActiveWord = currentTarget && currentTarget.wordIdx === wIdx;
        const allDone = wItem.letters.every(lt => lt.targetIndex < state.cursor);
        const romajiHtml = wItem.letters.map((lt, cIdx) => {
          let cls = 'inline-block px-0.5 rounded font-mono ';
          if (lt.targetIndex < state.cursor) {
            cls += 'text-emerald-500 opacity-75';
          } else if (lt.targetIndex === state.cursor) {
            cls += 'bg-[#facc15] text-[#0f172a] font-bold shadow-sm';
          } else {
            cls += 'opacity-70';
          }
          const masked = (typeof shouldMaskDictationChar === 'function') && shouldMaskDictationChar(cIdx, lt.targetIndex, wItem.letters.length, lt.ch, wItem.romaji || wItem.word || '');
          return `<span id="pt-${lt.targetIndex}" class="${cls}">${masked ? '_' : lt.ch}</span>`;
        }).join('');

        const spaceHtml = wItem.spaceTargetIndex !== null
          ? `<span id="pt-${wItem.spaceTargetIndex}" class="inline-block ml-1.5 px-1 rounded text-sm font-mono ${wItem.spaceTargetIndex < state.cursor ? 'opacity-25' : wItem.spaceTargetIndex === state.cursor ? 'bg-[#facc15] text-[#0f172a] font-bold' : 'opacity-35'}">␣</span>`
          : '';

        const isDictating = (typeof getDictationMode === 'function') && getDictationMode() !== 'off' && !(typeof isDictationPeeking === 'function' && isDictationPeeking()) && !allDone;
        const kanaSub = (!isDictating && wItem.kana && wItem.kana !== wItem.word)
          ? `<span class="text-xs opacity-65 ml-1">(${escapeHtml(wItem.kana)})</span>`
          : '';
        const resolvedGloss = getWordDisplayGloss(wItem, curLayout);
        const glossSub = resolvedGloss
          ? `<div dir="auto" class="word-zhuyin-sub text-sm sm:text-base font-semibold opacity-85 mt-0.5 leading-tight">${escapeHtml(resolvedGloss)}</div>`
          : '';

        return `
          <div class="flex items-center">
            <div title="${escapeHtml(wItem.word)} (${escapeHtml(wItem.romaji)})${wItem.rank ? ` · #${wItem.rank}/${deckTotal}` : ''}${resolvedGloss ? ' · ' + escapeHtml(resolvedGloss) : (wItem.gloss ? ' · ' + escapeHtml(wItem.gloss) : '')}" class="relative shrink-0 flex flex-col items-center px-3 pt-2 pb-1.5 rounded-xl border"
                 style="background:${isActiveWord ? 'var(--prompt-word-active)' : 'var(--prompt-word-bg)'}; border-color:var(--prompt-word-border);">
              ${showRank && wItem.rank ? `<span class="absolute -top-2 right-2 text-[10px] font-mono px-1.5 rounded border opacity-70"
                    style="background:var(--prompt-card-bg); border-color:var(--prompt-word-border);">#${wItem.rank}</span>` : ''}
              <div class="word-char-main text-xl sm:text-2xl font-bold leading-tight ${allDone ? 'opacity-30' : isActiveWord ? 'text-amber-500' : ''}">${isDictating ? '🎧 ???' : escapeHtml(wItem.word)}${kanaSub}</div>
              <div class="text-sm sm:text-base tracking-wide mt-0.5 flex items-center">${romajiHtml}</div>
              ${glossSub}
            </div>
            ${spaceHtml}
          </div>
        `;
      }).join('');

      requestAnimationFrame(fitPromptToSingleLine);
      return;
    }

    if (curLayout === 'en_qwerty' || curLayout === 'es_qwerty' || (curGPack && curGPack.mode === 'direct')) {
      wordsEl.innerHTML = state.wordItems.map((wItem, wIdx) => {
        if (!wItem || !Array.isArray(wItem.letters)) return '';
        const isActiveWord = currentTarget && currentTarget.wordIdx === wIdx;
        const isRtlWord = !!(curGPack && curGPack.rtl);
        const lettersHtml = wItem.letters.map((lt, cIdx) => {
          let cls = isRtlWord ? 'inline rounded font-mono-zh ' : 'inline-block px-0.5 rounded font-mono-zh ';
          if (lt.targetIndex < state.cursor) {
            cls += 'opacity-30';
          } else if (lt.targetIndex === state.cursor) {
            cls += 'bg-[#facc15] text-[#0f172a] font-bold shadow-sm';
          } else {
            cls += '';
          }
          const masked = (typeof shouldMaskDictationChar === 'function') && shouldMaskDictationChar(cIdx, lt.targetIndex, wItem.letters.length, lt.ch, wItem.word || '');
          return `<span id="pt-${lt.targetIndex}" class="${cls}">${masked ? '_' : lt.ch}</span>`;
        }).join('');

        const spaceHtml = wItem.spaceTargetIndex !== null
          ? `<span id="pt-${wItem.spaceTargetIndex}" class="inline-block ml-1.5 px-1 rounded text-sm font-mono ${wItem.spaceTargetIndex < state.cursor ? 'opacity-25' : wItem.spaceTargetIndex === state.cursor ? 'bg-[#facc15] text-[#0f172a] font-bold' : 'opacity-35'}">␣</span>`
          : '';

        const resolvedGloss = getWordDisplayGloss(wItem, curLayout);
        const freqTip = !wItem.rank ? escapeHtml(resolvedGloss) : wItem.freq
          ? `#${wItem.rank} / ${deckTotal.toLocaleString()} (${Math.round(wItem.freq).toLocaleString()})${resolvedGloss ? ' · ' + resolvedGloss : ''}`
          : `#${wItem.rank} / ${deckTotal.toLocaleString()}${resolvedGloss ? ' · ' + resolvedGloss : ''}`;

        // 🇮🇳🇹🇭 印地語 InScript / 泰文 Kedmanee 複合字元按鍵拆解氣泡（非聽寫遮罩時顯示）
        const isDictOn = (typeof getDictationMode === 'function') && getDictationMode() !== 'off';
        const breakdownHtml = (!isDictOn && isActiveWord && (curLayout === 'hi_inscript' || curLayout === 'th_kedmanee') && wItem.letters.length > 1)
          ? `<div class="text-xs sm:text-sm font-mono mt-0.5 flex items-center flex-wrap justify-center gap-0.5">${wItem.letters.map((lt, idx) => {
              const stCls = lt.targetIndex < state.cursor
                ? 'text-emerald-500 opacity-65'
                : (lt.targetIndex === state.cursor ? 'bg-[#facc15] text-[#0f172a] font-black px-1 rounded' : 'opacity-80');
              const shBadge = (state.flatTargets[lt.targetIndex] && state.flatTargets[lt.targetIndex].shift)
                ? '<sup class="text-[9px] text-sky-500 font-black">⇧</sup>'
                : '';
              return (idx > 0 ? '<span class="opacity-35">+</span>' : '') + `<span class="${stCls}">${escapeHtml(lt.ch)}${shBadge}</span>`;
            }).join('')}</div>`
          : '';

        const zhSubHtml = resolvedGloss
          ? `<div dir="auto" class="word-zhuyin-sub text-base sm:text-lg font-semibold opacity-85 mt-1 leading-tight tracking-wide">${escapeHtml(resolvedGloss)}</div>`
          : '';

        return `
          <div class="flex items-center">
            <div title="${freqTip}" class="relative shrink-0 flex flex-col items-center px-3 pt-2 pb-1.5 rounded-xl border"
                 style="background:${isActiveWord ? 'var(--prompt-word-active)' : 'var(--prompt-word-bg)'}; border-color:var(--prompt-word-border);">
              ${showRank && wItem.rank ? `<span class="absolute -top-2 right-2 text-[10px] font-mono px-1.5 rounded border opacity-70"
                    style="background:var(--prompt-card-bg); border-color:var(--prompt-word-border);">#${wItem.rank}</span>` : ''}
              <div class="word-char-main text-2xl sm:text-3xl font-bold tracking-wide flex items-center leading-tight">${lettersHtml}</div>
              ${breakdownHtml}
              ${zhSubHtml}
            </div>
            ${spaceHtml}
          </div>
        `;
      }).join('');

      requestAnimationFrame(fitPromptToSingleLine);
      return;
    }

    wordsEl.innerHTML = state.wordItems.map((wItem, wIdx) => {
      if (!wItem || !Array.isArray(wItem.chars)) return '';
      const isActiveWord = currentTarget && currentTarget.wordIdx === wIdx;
      // 注音和韓文按整個詞的輸入順序計算提示，換字時不重新計數。
      const dictating = getDictationMode() !== 'off' && !isDictationPeeking();
      const symbols = dictating ? wItem.chars.flatMap(ch => ch.codes.map(c => c.sym)) : [];
      const spelling = symbols.join('');
      let symbolIndex = 0;
      const charsHtml = wItem.chars.map((ch, cIdx) => {
        const isCurrentChar = isActiveWord && currentTarget.charIdx === cIdx;
        const allDone = ch.codes.every(c => c.targetIndex < state.cursor);

        const charCls = allDone
          ? 'opacity-30'
          : isCurrentChar
            ? 'text-amber-500'
            : '';

        const zhHtml = ch.codes.map(c => {
          let subCls = 'inline-block px-0.5 rounded ';
          if (c.targetIndex < state.cursor) {
            subCls += 'text-emerald-500 opacity-75';
          } else if (c.targetIndex === state.cursor) {
            subCls += 'bg-[#facc15] text-[#0f172a] font-bold';
          } else {
            subCls += 'opacity-60';
          }
          const shiftPrefix = (c.shift && c.targetIndex === state.cursor) ? '⇧' : '';
          const masked = dictating && shouldMaskDictationChar(symbolIndex++, c.targetIndex, symbols.length, c.sym, spelling);
          return `<span id="pt-${c.targetIndex}" class="${subCls}">${shiftPrefix}${masked ? '＿' : c.sym}</span>`;
        }).join('');

        return `
          <div class="flex flex-col items-center px-1.5 py-0.5 rounded-lg ${isCurrentChar ? 'ring-1 ring-amber-400/70' : ''}">
            <div class="word-char-main text-2xl sm:text-3xl font-bold leading-tight ${charCls}">${dictating && !allDone ? '？' : ch.c}</div>
            <div class="word-zhuyin-sub text-xs sm:text-sm font-mono-zh mt-0.5 tracking-tight flex items-center gap-0.5">${zhHtml}</div>
          </div>
        `;
      }).join('');

      const resolvedGloss = getWordDisplayGloss(wItem, curLayout);
      const freqTip = !wItem.rank ? escapeHtml(resolvedGloss) : wItem.freq
        ? `#${wItem.rank} (${Math.round(wItem.freq).toLocaleString()})${resolvedGloss ? ' · ' + resolvedGloss : ''}`
        : `#${wItem.rank}${resolvedGloss ? ' · ' + resolvedGloss : ''}`;
      const enSubHtml = resolvedGloss
        ? `<div dir="auto" class="word-zhuyin-sub text-base sm:text-lg font-semibold opacity-85 mt-1 leading-tight tracking-normal">${escapeHtml(resolvedGloss)}</div>`
        : '';
      return `
        <div title="${freqTip}" class="relative shrink-0 flex flex-col items-center px-2.5 pt-2 pb-1.5 rounded-xl border"
             style="background:${isActiveWord ? 'var(--prompt-word-active)' : 'var(--prompt-word-bg)'}; border-color:var(--prompt-word-border);">
          ${showRank && wItem.rank ? `<span class="absolute -top-2 right-2 text-[10px] font-mono px-1.5 rounded border opacity-70"
                style="background:var(--prompt-card-bg); border-color:var(--prompt-word-border);">#${wItem.rank}</span>` : ''}
          <div class="flex items-center gap-0.5">${charsHtml}</div>
          ${enSubHtml}
        </div>
      `;
    }).join('');

    requestAnimationFrame(fitPromptToSingleLine);
  }
}

function getActiveKeyboardPalette() {
  const th = state.options.theme;
  if (th === 'hc_dark' && ZONE_PALETTES.hc_dark) return ZONE_PALETTES.hc_dark;
  if (th === 'hc_light' && ZONE_PALETTES.hc_light) return ZONE_PALETTES.hc_light;
  if (th === 'colorblind' && ZONE_PALETTES.colorblind) return ZONE_PALETTES.colorblind;
  return ZONE_PALETTES[isDarkTheme() ? 'dark' : 'light'];
}

function updateKeyboardVisuals() {
  const layout = getActiveLayout();
  const kbContainer = document.getElementById('virtual-keyboard');
  const expectedSig = (typeof getKeyboardBuildSignature === 'function') ? getKeyboardBuildSignature(layout) : layout;
  if (kbContainer && kbContainer.dataset && kbContainer.dataset.builtLayout !== expectedSig) {
    buildKeyboardDOM(layout);
  }
  const palette = getActiveKeyboardPalette();

  const layoutKeys = (typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(layout).flat() : KEY_ROWS.flat();
  const unlockedSet = new Set(
    (state.tab === 'words' || state.tab === 'phrases' || state.options.unlockAll)
      ? layoutKeys.map(k => k.code)
      : getUnlockedKeysForLesson(state.currentLesson, layout)
  );
  unlockedSet.add('Space');

  const curTargetObj = state.flatTargets[state.cursor];
  const targetCode = curTargetObj?.code;
  const needShift = !!(curTargetObj && curTargetObj.shift);
  const recShiftCode = (needShift && targetCode && typeof getRecommendedShiftCode === 'function')
    ? getRecommendedShiftCode(targetCode, state.options.fingerOverrides)
    : null;

  layoutKeys.forEach(k => {
    const el = document.getElementById(`key-${k.code}`);
    if (!el) return;

    const eff = getEffectiveKeyInfo(k.code, state.options.fingerOverrides);
    el.classList.remove('active-target');
    const isUnlocked = unlockedSet.has(k.code);
    el.dataset.zone = isUnlocked ? eff.zone : 'locked';
    const style = isUnlocked ? palette[eff.zone] : palette.locked;

    el.style.backgroundColor = style.bg;
    el.style.borderColor = style.border;
    el.style.color = style.text;

    if (k.code === targetCode) {
      el.classList.add('active-target');
    }

    const enSpan = el.querySelector('.key-en');
    if (enSpan) {
      enSpan.style.visibility = state.options.enLegends ? 'visible' : 'hidden';
    }
    if (k.code === 'Space') {
      const spSpan = el.querySelector('span');
      if (spSpan) {
        if (layout === 'zhuyin') {
          spSpan.textContent = state.options.enLegends ? t('spaceLabelZhFull') : t('spaceLabelZhPure');
        } else {
          spSpan.textContent = 'SPACE';
        }
      }
    }
  });

  ['ShiftLeft', 'ShiftRight', 'Backspace', 'Enter'].forEach(fCode => {
    const fEl = document.getElementById(`key-${fCode}`);
    if (!fEl) return;
    const eff = getEffectiveKeyInfo(fCode, state.options.fingerOverrides);
    if (eff) fEl.dataset.zone = eff.zone;
    const style = (eff && palette[eff.zone]) ? palette[eff.zone] : null;
    if (style) {
      fEl.style.backgroundColor = style.bg;
      fEl.style.borderColor = style.border;
      fEl.style.color = style.text;
    }
    if (fCode === 'ShiftLeft' || fCode === 'ShiftRight') {
      fEl.classList.toggle('active-target', fCode === recShiftCode);
      fEl.classList.toggle('shift-latched', !!state.virtualShift);
    }
  });

  const showHands = state.options.showHands && (state.tab === 'lessons' || state.tab === 'words' || state.tab === 'phrases');
  requestAnimationFrame(() => updateHandAndGuideLine(targetCode, showHands, state.options.fingerOverrides, needShift));
}

function getActiveTtsLang() {
  const layout = getActiveLayout();
  if (layout === 'zh_pinyin') return getActiveZhPinyinScript() === 'trad' ? 'zh-TW' : 'zh-CN';
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  if (gPack) return gPack.ttsLang;
  if (layout === 'en_qwerty') return 'en-US';
  if (layout === 'ja_romaji') return 'ja-JP';
  if (layout === 'ko_2set') return 'ko-KR';
  if (layout === 'es_qwerty') return 'es-ES';
  return 'zh-TW';
}

function updateVoicePackHintUI() {
  const hintEl = document.getElementById('voice-pack-hint');
  if (!hintEl) return;
  const isVoiceMode = state.options.sound && (state.options.soundMode || 'zhuyin') === 'zhuyin';
  if (!isVoiceMode || !('speechSynthesis' in window)) {
    hintEl.classList.add('hidden');
    return;
  }
  const voices = window.speechSynthesis.getVoices();
  const ttsLang = getActiveTtsLang();
  const hasVoice = voices.length === 0 || Boolean(getVoiceForLang(ttsLang));
  if (hasVoice) {
    hintEl.classList.add('hidden');
  } else {
    hintEl.innerHTML = t('optVoiceMissingHtml').replace('{lang}', `<code>${ttsLang}</code>`);
    hintEl.classList.remove('hidden');
  }
}

function updateUI() {
  syncVoiceReplayKeysUI();
  const layout = getActiveLayout();
  const isEnLayout = layout === 'en_qwerty';
  const lessonsList = getLessonsForLayout(layout);

  let kpm = 0;
  let acc = 100;
  if (typeof timedTest !== 'undefined' && timedTest.durationSec > 0 && timedTest.startedAt) {
    const mins = Math.max((Date.now() - timedTest.startedAt) / 60000, 0.01);
    kpm = Math.round(timedTest.totalTyped / mins);
    const totT = timedTest.totalTyped + timedTest.totalErrors;
    acc = totT > 0 ? Math.round((timedTest.totalTyped / totT) * 100) : 100;
  } else {
    if (state.startTime && state.typedCount > 0) {
      const mins = Math.max(((state.practicePausedAt ?? Date.now()) - state.startTime) / 60000, 0.01);
      kpm = Math.round(state.typedCount / mins);
    }
    const totalAttempts = state.typedCount + state.errorCount;
    acc = totalAttempts > 0 ? Math.round((state.typedCount / totalAttempts) * 100) : 100;
  }

  const wpmEl = document.getElementById('stat-speed-wpm');
  const liveWpmEl = document.getElementById('live-hud-wpm');
  const liveKpmEl = document.getElementById('live-hud-kpm');
  const liveAccEl = document.getElementById('live-hud-acc');
  if (wpmEl) {
    if (layout !== 'zhuyin') {
      const wpm = Math.round(kpm / 5);
      wpmEl.textContent = `${wpm} WPM · `;
      wpmEl.classList.remove('hidden');
      if (liveWpmEl) {
        liveWpmEl.textContent = `${wpm} WPM · `;
        liveWpmEl.classList.remove('hidden');
      }
    } else {
      wpmEl.textContent = '';
      wpmEl.classList.add('hidden');
      if (liveWpmEl) {
        liveWpmEl.textContent = '';
        liveWpmEl.classList.add('hidden');
      }
    }
  }
  document.getElementById('stat-speed').textContent = kpm;
  document.getElementById('stat-accuracy').textContent = acc;
  if (liveKpmEl) liveKpmEl.textContent = kpm;
  if (liveAccEl) liveAccEl.textContent = acc;

  const hudBadge = document.getElementById('hud-mode-badge');
  const drillVal = document.getElementById('stat-drill');
  const lessonControls = document.getElementById('lesson-controls');
  const wordControls = document.getElementById('word-controls');
  const phrasesControls = document.getElementById('phrases-controls');
  const drawerPracticeControls = document.getElementById('drawer-practice-controls');

  const isPractice = state.tab === 'lessons' || state.tab === 'words' || state.tab === 'phrases';
  drawerPracticeControls.classList.toggle('hidden', !isPractice);
  if (state.tab !== 'lessons') lessonControls?.classList.add('hidden');
  if (state.tab !== 'words') wordControls?.classList.add('hidden');
  if (state.tab !== 'phrases') phrasesControls?.classList.add('hidden');

  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const isJaLayout = layout === 'ja_romaji';
  const isKoLayout = layout === 'ko_2set';
  const isEsLayout = layout === 'es_qwerty';
  const isLatin = isLatinLayout(layout);
  const kbPrefix = gPack ? `${gPack.shortUi} · ` : isEnLayout ? 'EN · ' : isJaLayout ? 'JA · ' : isKoLayout ? 'KO · ' : isEsLayout ? 'ES · ' : '';
  if (state.tab === 'lessons') {
    hudBadge.textContent = state.weakDrillMode
      ? `${kbPrefix}${t('weakHud')}`
      : `${kbPrefix}${t('lessonHudPrefix')}${state.currentLesson}${t('lessonHudSuffix')}`;
    drillVal.textContent = `${state.currentDrill} / 5`;
    lessonControls.classList.remove('hidden');
    wordControls.classList.add('hidden');
  } else if (state.tab === 'phrases') {
    hudBadge.textContent = `${kbPrefix}${t('travelBtn') || '✈️ 實境短句'}`;
    const plist = (typeof getFilteredTravelPhrases === 'function') ? getFilteredTravelPhrases() : [];
    const pidx = ((phrasesState.idx % Math.max(1, plist.length)) + 1);
    drillVal.textContent = `${pidx} / ${Math.max(1, plist.length)}`;
    phrasesControls?.classList.remove('hidden');
  } else if (state.tab === 'words') {
    hudBadge.textContent = gPack ? `${gPack.flag} ${t('navWords')}` : isEnLayout ? t('wordsHudEn') : isJaLayout ? t('wordsHudJa') : isKoLayout ? t('wordsHudKo') : isEsLayout ? t('wordsHudEs') : t('wordsHudZh');
    drillVal.textContent = `${t('groupPrefix')}${state.currentDrill}${t('groupSuffix')}`;
    wordControls.classList.remove('hidden');

    const filteredLen = getFilteredWordPool().length;
    const totalLen = getActiveWordSourcePool().length;
    const zhDeckSel = document.getElementById('zh-deck-select');
    if (zhDeckSel) {
      zhDeckSel.classList.toggle('hidden', layout !== 'zhuyin');
      zhDeckSel.value = state.options.zhDeckId || 'tbcl_3000';
    }
    const enDeckSel = document.getElementById('en-deck-select');
    if (enDeckSel) {
      enDeckSel.classList.toggle('hidden', !isEnLayout);
      enDeckSel.value = state.options.enDeckId || 'tw_junior';
    }
    const jaDeckSel = document.getElementById('ja-deck-select');
    if (jaDeckSel) {
      jaDeckSel.classList.toggle('hidden', !isJaLayout);
      jaDeckSel.value = state.options.jaDeckId || 'ja_kana_basic';
    }
    const jaStyleSel = document.getElementById('ja-romaji-style-select');
    if (jaStyleSel) {
      jaStyleSel.classList.toggle('hidden', !isJaLayout);
      jaStyleSel.value = state.options.jaRomajiStyle || 'hepburn';
    }
    const koDeckSel = document.getElementById('ko-deck-select');
    if (koDeckSel) {
      koDeckSel.classList.toggle('hidden', !isKoLayout);
      koDeckSel.value = state.options.koDeckId || 'ko_basic';
    }
    const esDeckSel = document.getElementById('es-deck-select');
    if (esDeckSel) {
      esDeckSel.classList.toggle('hidden', !isEsLayout);
      esDeckSel.value = state.options.esDeckId || 'es_basic';
    }
    const gDeckSel = document.getElementById('global-deck-select');
    if (gDeckSel) {
      gDeckSel.classList.toggle('hidden', !gPack);
      if (gPack) {
        const curId = (state.options.globalDeckByLayout && state.options.globalDeckByLayout[layout]) || gPack.decks[0]?.id;
        const coreOpt = typeof WORLD_CORE_DECK_ID !== 'undefined'
          ? `<option value="${WORLD_CORE_DECK_ID}">${t('worldCoreDeck')}</option>`
          : '';
        gDeckSel.innerHTML = coreOpt + gPack.decks.map(d => `<option value="${d.id}">${d.label}</option>`).join('');
        gDeckSel.value = curId;
      }
    }
    document.getElementById('word-pool-count').textContent =
      `${t('poolCountPrefix')}${filteredLen.toLocaleString()} / ${totalLen.toLocaleString()} ${t('poolCountUnit')}`;

    // CEFR A1 全球生活核心 600 詞「出國生存護照」進度條與 6 階分類列
    const isWorldCore = typeof WORLD_CORE_DECK_ID !== 'undefined' && getActiveDeckIdForLayout(layout) === WORLD_CORE_DECK_ID;
    const wcBar = document.getElementById('world-core-bar');
    if (wcBar) {
      wcBar.classList.toggle('hidden', !isWorldCore);
      if (isWorldCore) {
        const totalCore = typeof WORLD_CORE_TOTAL_COUNT !== 'undefined' ? WORLD_CORE_TOTAL_COUNT : 600;
        const masteredMap = (saved.worldCoreMastered && saved.worldCoreMastered[layout]) || {};
        const masteredCount = Math.min(totalCore, Object.keys(masteredMap).length);
        const pill = document.getElementById('world-core-progress-pill');
        if (pill) pill.textContent = `${masteredCount} / ${totalCore}`;
        const catSel = document.getElementById('world-core-cat-select');
        if (catSel) catSel.value = state.worldCoreCat || 'all';
        const unmCb = document.getElementById('toggle-wc-unmastered');
        if (unmCb) unmCb.checked = !!state.worldCoreUnmasteredOnly;
      }
    }
  } else {
    document.getElementById('world-core-bar')?.classList.add('hidden');
    hudBadge.textContent = state.tab === 'reports' ? t('reportsHud') : t('optionsHud');
  }

  // ⏱️ 展開選單時也醒目顯示即時 WPM（服務印度／歐美測速與英打練習者）
  const drawerWpmEl = document.getElementById('drawer-live-wpm');
  if (drawerWpmEl) {
    const isTimedOrEn = (typeof timedTest !== 'undefined' && timedTest.durationSec > 0) || layout !== 'zhuyin';
    const showLiveWpm = (state.tab === 'words' || state.tab === 'lessons') && isTimedOrEn && (state.typedCount > 0 || (typeof timedTest !== 'undefined' && timedTest.durationSec > 0));
    drawerWpmEl.classList.toggle('hidden', !showLiveWpm);
    if (showLiveWpm) {
      const curMin = state.startTime ? Math.max((Date.now() - state.startTime) / 60000, 0.01) : 0;
      const curKpm = curMin > 0 ? Math.round(state.typedCount / curMin) : 0;
      const curWpm = Math.round(curKpm / 5);
      const totK = state.typedCount + state.errorCount;
      const curAcc = totK > 0 ? Math.round((state.typedCount / totK) * 100) : 100;
      drawerWpmEl.textContent = layout === 'zhuyin' ? `${curKpm} kpm · ${curAcc}%` : `${curWpm} WPM · ${curAcc}%`;
    }
  }

  const lesson = lessonsList.find(l => l.id === state.currentLesson) || lessonsList[0];
  document.getElementById('lesson-select').value = String(state.currentLesson);
  document.getElementById('weak-drill-badge').classList.toggle('hidden', !state.weakDrillMode);

  const newKeysInfo = document.getElementById('lesson-new-keys-info');
  if (state.weakDrillMode) {
    newKeysInfo.textContent = `${t('weakKeysPrefix')}${state.weakDrillKeys.map(c => getKeyPrimarySymbol(c, layout)).join(' ')}`;
  } else if (lesson.newKeys.length > 0) {
    newKeysInfo.textContent = `${t('newKeysPrefix')}${lesson.newKeys.map(c => getKeyPrimarySymbol(c, layout)).join(' ')}`;
  } else {
    newKeysInfo.textContent = isEnLayout ? t('allKeysReviewEn') : t('allKeysReviewZh');
  }

  const target = state.flatTargets[state.cursor];
  const instEl = document.getElementById('finger-instruction');
  if (instEl) {
    // 有開啟浮動手形時直接以視覺指法引導，隱藏多餘文字提示；關閉浮動手形時才顯示文字提示
    const showTextHint = !state.options.showHands;
    instEl.classList.toggle('hidden', !showTextHint);
    if (showTextHint && target && CODE_TO_KEY[target.code]) {
      const k = getEffectiveKeyInfo(target.code, state.options.fingerOverrides);
      const sym = getKeyPrimarySymbol(k.code, layout);
      let keyLabel;
      if (k.code === 'Space') {
        keyLabel = layout === 'zhuyin'
          ? (state.options.enLegends ? t('spaceLabelZhFull') : t('spaceLabelZhPure'))
          : t('spaceLabelEn');
      } else if (sym.toLowerCase() !== k.en.toLowerCase() && state.options.enLegends) {
        keyLabel = `${sym} (${k.en})`;
      } else {
        keyLabel = sym;
      }
      const accent = ZONE_ACCENT[k.zone] || ZONE_ACCENT.lp;
      const isDark = isDarkTheme();
      instEl.style.backgroundColor = accent.pillBg;
      instEl.style.color = isDark ? accent.darkText : accent.pillText;
      if (target.shift) {
        const recShift = (typeof getRecommendedShiftCode === 'function') ? getRecommendedShiftCode(k.code, state.options.fingerOverrides) : 'ShiftRight';
        const shiftKeyEff = getEffectiveKeyInfo(recShift, state.options.fingerOverrides);
        const shiftZone = (shiftKeyEff && shiftKeyEff.zone) ? shiftKeyEff.zone : (recShift === 'ShiftRight' ? 'rp' : 'lp');
        const shiftedDisp = target.displayZh || sym;
        instEl.textContent = `${t('nextKeyPrefix')}[⇧ Shift + ${keyLabel} → ${shiftedDisp}] ${t('useFingerPrefix')}${getFingerNameLocalized(shiftZone)} + ${getFingerNameLocalized(k.zone)}${t('useFingerSuffix')}`;
      } else {
        instEl.textContent = `${t('nextKeyPrefix')}[${keyLabel}] ${t('useFingerPrefix')}${getFingerNameLocalized(k.zone)}${t('useFingerSuffix')}`;
      }
    }
  }

  // 拼音鍵盤專屬：第 3 列最左側「繁體字 / 简体字」切換按鈕；俄／越／法／德專屬：本國標準 ⇄ 外國人友善模式切換按鈕
  updateZhPinyinScriptBtnUI();
  updateKbVariantBtnUI();

  // 在純美式 QWERTY 鍵盤隱藏「英文鍵位」；在異位拉丁鍵盤 (AZERTY/QWERTZ/ES/PT/TR-Q) 與非拉丁鍵盤皆保留開關供新手對照
  const activePackOv = gPack
    ? ((typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(gPack) : gPack.keyOverrides)
    : null;
  const hasSubLegend = !isLatin || layout === 'es_qwerty' || !!(activePackOv && Object.keys(activePackOv).length > 0);
  const wrapEn = document.getElementById('wrap-toggle-en-legends');
  if (wrapEn) wrapEn.classList.toggle('hidden', !hasSubLegend);
  const optEnEl = document.getElementById('opt-en-legends');
  const optEnLbl = optEnEl && (typeof optEnEl.closest === 'function' ? optEnEl.closest('label') : optEnEl.parentElement);
  if (optEnLbl) optEnLbl.classList.toggle('hidden', !hasSubLegend);
  const bandPickerEl = document.getElementById('word-band-picker');
  if (bandPickerEl) {
    const { totalLen } = getWordBandMeta();
    bandPickerEl.classList.toggle('hidden', totalLen <= 100);
    if (totalLen <= 100) {
      document.getElementById('word-band-popover')?.classList.add('hidden');
    }
    if (typeof syncWordBandButtonsUI === 'function') syncWordBandButtonsUI();
  }

  const footerHint = document.getElementById('footer-hint');
  if (footerHint) {
    const kbMeta = KEYBOARD_LAYOUTS.find(k => k.id === layout);
    const kbName = kbMeta ? `${kbMeta.flag} ${kbMeta.nativeLabel}` : layout;
    const baseHint = t('footerHintEn').replace('{kb}', kbName);
    const curVar = (typeof getActiveKbVariant === 'function') ? getActiveKbVariant(layout) : 'standard';
    const microTips = {
      zhuyin: '1st tone = Space (␣) · Tones = 6 / 3 / 4 / 7',
      ko_2set: 'Left = Consonants · Right = Vowels · ⇧ Shift = ㅃㅉㄸㄲㅆㅒㅖ',
      ja_romaji: 'Final ん = nn · Small っ = double next consonant',
      vi_telex: curVar === 'vni'
        ? 'VNI: 6=â/ê/ô 7=ơ/ư 8=ă 9=đ · Tones: 1=sắc 2=huyền 3=hỏi 4=ngã 5=nặng'
        : 'Telex: aa=â aw=ă ee=ê oo=ô ow=ơ uw=ư dd=đ · Tones: s/f/r/x/j',
      de_qwertz: curVar === 'qwerty'
        ? 'US QWERTY: Standard A–Z (ä→a, ö→o, ü→u, ß→s)'
        : 'QWERTZ: Y↔Z swapped · [=Ü · ;=Ö · \'=Ä · -=ß',
      fr_azerty: curVar === 'qwerty'
        ? 'US QWERTY: Standard A–Z (accents mapped to base keys)'
        : 'AZERTY: A↔Q · Z↔W · ;=M',
      ru_jcuken: curVar === 'phonetic'
        ? 'Phonetic (ЯВЕРТЫ): Q=Я W=В E=Е R=Р T=Т Y=Ы · [=Ш ]=Щ ;=Ч \'=Э'
        : 'ЙЦУКЕН: ФЫВА / ОЛДЖ · [=Х ]=Ъ \'=Э',
      tr_q: '[=Ğ · ]=Ü · ;=Ş · \'=İ · ,=Ö · .=Ç',
      hi_inscript: 'InScript: Left = Vowels/Matras · Right = Consonants · Hold ⇧ Shift for top-right chars',
      th_kedmanee: 'Kedmanee (เกษมณี): Home row ฟ ห ก ด / ่ า ส ว · Hold ⇧ Shift for top-right chars',
      zh_pinyin: getActiveZhPinyinScript() === 'trad' ? 'Use v for ü (e.g. lvse = 綠色)' : 'Use v for ü (e.g. lvse = 绿色)'
    };
    if (state.options.uiLang === 'bn') Object.assign(microTips, {
      zhuyin: 'প্রথম স্বর = স্পেস · অন্যান্য স্বর = 6 / 3 / 4 / 7',
      ko_2set: 'বাঁয়ে ব্যঞ্জনবর্ণ · ডানে স্বরবর্ণ · Shift = ㅃㅉㄸㄲㅆㅒㅖ',
      ja_romaji: 'শেষে ん = nn · っ হলে পরের ব্যঞ্জনবর্ণ দুবার লিখুন',
      vi_telex: microTips.vi_telex.replace('Tones', 'স্বর'),
      de_qwertz: curVar === 'qwerty' ? 'QWERTY · ä→a ö→o ü→u ß→s' : 'QWERTZ · Y↔Z',
      fr_azerty: curVar === 'qwerty' ? 'QWERTY · মূল অক্ষর ব্যবহার করুন' : 'AZERTY · A↔Q · Z↔W',
      ru_jcuken: microTips.ru_jcuken.replace('Phonetic', 'ধ্বনিভিত্তিক'),
      hi_inscript: 'বাঁয়ে স্বর ও মাত্রা · ডানে ব্যঞ্জনবর্ণ · ওপরের অক্ষরের জন্য Shift',
      th_kedmanee: 'মূল সারি ฟ ห ก ด / ่ า ส ว · ওপরের অক্ষরের জন্য Shift',
      zh_pinyin: 'ü লিখতে v চাপুন'
    });
    const isCrossLang = getLayoutNativeLang(layout) !== (state.options.uiLang || 'zh-TW');
    const showVariantTip = (typeof KB_VARIANT_CONFIG !== 'undefined') && Boolean(KB_VARIANT_CONFIG[layout]) && curVar !== KB_VARIANT_CONFIG[layout].defaultId;
    const tip = ((isCrossLang || showVariantTip) && microTips[layout]) ? `  |  ✨ ${microTips[layout]}` : '';
    footerHint.textContent = baseHint + tip;
  }

  updateVoicePackHintUI();
  updateGamificationHUD();
  updateKeyboardVisuals();
}

function renderMasteryHeatmap() {
  const kbEl = document.getElementById('heatmap-keyboard');
  const masteredEl = document.getElementById('rep-heatmap-mastered');
  const detailEl = document.getElementById('heatmap-key-detail');
  if (!kbEl) return;

  const layout = getActiveLayout();
  const isEnLayout = isLatinLayout(layout);
  const isKoLayout = layout === 'ko_2set';
  const kbStats = getLayoutStats(layout);
  const stats = kbStats.keyStats || {};
  const weaks = kbStats.weakKeys || {};
  const offsets = ['pl-0', 'pl-5', 'pl-7', 'pl-10', 'w-full justify-center'];

  let masteredCount = 0;
  kbEl.innerHTML = '';

  const formatKeyLabel = (k) => {
    if (k.wide) return 'SPACE';
    const sym = getKeyPrimarySymbol(k.code, layout);
    if (sym.toLowerCase() !== k.en.toLowerCase() && state.options.enLegends) {
      return `${sym} (${k.en})`;
    }
    return sym;
  };

  const showDetail = (k, hits, errs, acc) => {
    if (!detailEl) return;
    const lbl = formatKeyLabel(k);
    if (acc === null) {
      detailEl.textContent = t('repHeatDetailNone').replace('{key}', lbl);
    } else {
      detailEl.textContent = t('repHeatDetail')
        .replace('{key}', lbl)
        .replace('{acc}', String(acc))
        .replace('{hits}', String(hits))
        .replace('{errs}', String(errs));
    }
  };

  const activeHeatRows = (typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(layout) : KEY_ROWS;
  const totalActiveKeys = activeHeatRows.flat().length;
  activeHeatRows.forEach((row, rIdx) => {
    const rEl = document.createElement('div');
    rEl.className = `flex items-center gap-1.5 ${offsets[rIdx]}`;

    row.forEach(k => {
      const ks = stats[k.code] || {};
      const hits = Number(ks.hits) || 0;
      const errs = Math.max(Number(ks.errs) || 0, Number(weaks[k.code]) || 0);
      const total = hits + errs;
      const acc = total > 0 ? Math.round((hits / total) * 100) : null;

      let toneCls = 'bg-slate-400/10 border-slate-400/25 opacity-60';
      if (acc !== null) {
        if (acc >= 95 && hits >= 5) {
          masteredCount++;
          toneCls = 'bg-emerald-500/25 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
        } else if (acc >= 85) {
          toneCls = 'bg-amber-400/25 border-amber-500/60 text-amber-700 dark:text-amber-300';
        } else {
          toneCls = 'bg-rose-500/25 border-rose-500/65 text-rose-700 dark:text-rose-300';
        }
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = (k.wide
        ? 'h-9 w-52 rounded-lg border text-xs font-bold flex items-center justify-center gap-2 transition hover:scale-105 cursor-pointer select-none '
        : 'h-11 w-11 rounded-lg border flex flex-col items-center justify-center leading-tight transition hover:scale-105 cursor-pointer select-none ')
        + toneCls;

      const accBadge = acc !== null
        ? `<span class="text-[9px] font-mono font-bold opacity-85">${acc}%</span>`
        : `<span class="text-[9px] opacity-40">—</span>`;

      if (k.wide) {
        btn.innerHTML = `<span>SPACE</span>${acc !== null ? `<span class="text-[10px] font-mono opacity-85">${acc}%</span>` : ''}`;
      } else {
        const primarySym = getKeyPrimarySymbol(k.code, layout);
        btn.innerHTML = `<span class="text-xs font-bold">${primarySym}</span>${accBadge}`;
      }

      const lbl = formatKeyLabel(k);
      btn.title = acc !== null
        ? `${lbl}: ${acc}% (${hits}/${total})`
        : `${lbl}: —`;

      btn.addEventListener('mouseenter', () => showDetail(k, hits, errs, acc));
      btn.addEventListener('click', () => showDetail(k, hits, errs, acc));
      rEl.appendChild(btn);
    });

    kbEl.appendChild(rEl);
  });

  if (masteredEl) {
    masteredEl.textContent = t('repHeatMastered')
      .replace('{n}', String(masteredCount))
      .replace('/ 41', `/ ${totalActiveKeys}`);
  }
  if (detailEl) {
    detailEl.textContent = t('repHeatHint');
  }
}

function computeReportVerifyCode(name, keys, speed, acc, mastered, dateStr) {
  const payload = `${name}|${keys}|${speed}|${acc}|${mastered}|${dateStr}|TS2026`;
  let h = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'VER-' + ((h >>> 0) % 0xFFFFFF).toString(16).toUpperCase().padStart(6, '0');
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function exportReportCardPNG() {
  const W = 1200;
  const H = 740;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dark = isDarkTheme();
  const bgPage = dark ? '#0f172a' : '#f5f4ef';
  const bgCard = dark ? '#162033' : '#ffffff';
  const bgSub = dark ? '#1e293b' : '#f8fafc';
  const fgMain = dark ? '#f1f5f9' : '#0f172a';
  const fgMuted = dark ? '#94a3b8' : '#64748b';
  const borderCol = dark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.12)';
  const fontStack = '"Noto Sans TC", "Segoe UI", system-ui, -apple-system, sans-serif';

  // Background
  ctx.fillStyle = bgPage;
  ctx.fillRect(0, 0, W, H);

  // Main Card
  drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 28);
  ctx.fillStyle = bgCard;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = borderCol;
  ctx.stroke();

  // Top Accent Bar
  ctx.save();
  drawRoundedRect(ctx, 28, 28, W - 56, 12, 6);
  const grad = ctx.createLinearGradient(28, 28, W - 28, 28);
  grad.addColorStop(0, '#0284c7');
  grad.addColorStop(0.5, '#10b981');
  grad.addColorStop(1, '#f59e0b');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Compute Stats
  const activeProf = getActiveProfile();
  const userName = getDisplayProfileName(activeProf);
  const layout = getActiveLayout();
  const kbMeta = KEYBOARD_LAYOUTS.find(k => k.id === layout) || { flag: '⌨️', nativeLabel: layout };
  const kbStats = getLayoutStats(layout);
  const totalKeys = kbStats.totalKeystrokes || 0;
  const avgSpeed = kbStats.history.length > 0
    ? Math.round(kbStats.history.reduce((s, h) => s + h.speed, 0) / kbStats.history.length)
    : 0;
  const avgAcc = kbStats.history.length > 0
    ? Math.round(kbStats.history.reduce((s, h) => s + h.accuracy, 0) / kbStats.history.length)
    : 100;

  const stats = kbStats.keyStats || {};
  const weaks = kbStats.weakKeys || {};
  const activeCardRows = (typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(layout) : KEY_ROWS;
  let masteredCount = 0;
  activeCardRows.flat().forEach(k => {
    const ks = stats[k.code] || {};
    const hits = Number(ks.hits) || 0;
    const errs = Math.max(Number(ks.errs) || 0, Number(weaks[k.code]) || 0);
    const tot = hits + errs;
    if (tot > 0 && Math.round((hits / tot) * 100) >= 95 && hits >= 5) masteredCount++;
  });

  const now = new Date();
  const pad2 = n => String(n).padStart(2, '0');
  const dateStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
  const timeStr = `${dateStr} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  const verifyCode = computeReportVerifyCode(userName, totalKeys, avgSpeed, avgAcc, masteredCount, dateStr);

  // Header Left
  ctx.fillStyle = '#0284c7';
  ctx.font = `900 32px ${fontStack}`;
  ctx.fillText('Typing Studio', 68, 96);
  ctx.fillStyle = fgMuted;
  ctx.font = `700 18px ${fontStack}`;
  ctx.fillText(t('repCardTitle'), 68, 126);

  // Header Right (Student + Keyboard + Timestamp)
  ctx.textAlign = 'right';
  ctx.fillStyle = fgMain;
  ctx.font = `800 22px ${fontStack}`;
  ctx.fillText(`${userName}  ·  ${kbMeta.nativeLabel}`, W - 68, 94);
  ctx.fillStyle = fgMuted;
  ctx.font = `600 15px ${fontStack}`;
  ctx.fillText(timeStr, W - 68, 122);
  ctx.textAlign = 'left';

  // 4 KPI Cards
  const kpis = [
    { label: t('repTotalKeys'), val: totalKeys.toLocaleString(), color: fgMain },
    { label: t('repAvgSpeed'), val: `${avgSpeed} ${t('speedUnit')}`, color: '#0284c7' },
    { label: t('repAvgAcc'), val: `${avgAcc}%`, color: '#10b981' },
    { label: t('repHeatTitle').replace(/^🗺️\s*/, ''), val: `${masteredCount} / 41`, color: '#f59e0b' }
  ];
  const kpiGap = 18;
  const kpiW = (W - 136 - kpiGap * 3) / 4;
  kpis.forEach((item, idx) => {
    const x = 68 + idx * (kpiW + kpiGap);
    const y = 152;
    drawRoundedRect(ctx, x, y, kpiW, 92, 16);
    ctx.fillStyle = bgSub;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = borderCol;
    ctx.stroke();

    ctx.fillStyle = fgMuted;
    ctx.font = `700 14px ${fontStack}`;
    ctx.fillText(item.label.slice(0, 24), x + 20, y + 30);
    ctx.fillStyle = item.color;
    ctx.font = `900 30px ${fontStack}`;
    ctx.fillText(item.val, x + 20, y + 72);
  });

  // 41-Key Heatmap Container
  const hmX = 68;
  const hmY = 266;
  const hmW = W - 136;
  const hmH = 368;
  drawRoundedRect(ctx, hmX, hmY, hmW, hmH, 18);
  ctx.fillStyle = bgSub;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = borderCol;
  ctx.stroke();

  // Heatmap Legend
  const legItems = [
    { col: dark ? '#334155' : '#cbd5e1', txt: t('repHeatLegNone') },
    { col: '#10b981', txt: t('repHeatLegGood') },
    { col: '#f59e0b', txt: t('repHeatLegMid') },
    { col: '#f43f5e', txt: t('repHeatLegWeak') }
  ];
  let lx = hmX + 24;
  ctx.font = `700 13px ${fontStack}`;
  legItems.forEach(lg => {
    drawRoundedRect(ctx, lx, hmY + 18, 14, 14, 4);
    ctx.fillStyle = lg.col;
    ctx.fill();
    ctx.fillStyle = fgMuted;
    ctx.fillText(lg.txt, lx + 20, hmY + 30);
    lx += ctx.measureText(lg.txt).width + 44;
  });

  // Draw Active Keys (41 / 43 / 44)
  const maxRowLen = Math.max(11, ...activeCardRows.map(r => r.length));
  const keyW = maxRowLen > 11 ? 61 : 68;
  const keyH = 52;
  const kGap = maxRowLen > 11 ? 7 : 8;
  const rowIndent = [0, 22, 38, 60, 0];
  activeCardRows.forEach((row, rIdx) => {
    const isSpaceRow = row.length === 1 && row[0].wide;
    const rowWidth = isSpaceRow ? 340 : (row.length * (keyW + kGap) - kGap);
    const baseStartX = hmX + (hmW - (maxRowLen * (keyW + kGap) - kGap + 22)) / 2;
    const startX = isSpaceRow ? (hmX + (hmW - rowWidth) / 2) : (baseStartX + rowIndent[rIdx]);
    const y = hmY + 50 + rIdx * (keyH + 10);

    row.forEach((k, cIdx) => {
      const w = k.wide ? 340 : keyW;
      const x = isSpaceRow ? startX : (startX + cIdx * (keyW + kGap));

      const ks = stats[k.code] || {};
      const hits = Number(ks.hits) || 0;
      const errs = Math.max(Number(ks.errs) || 0, Number(weaks[k.code]) || 0);
      const tot = hits + errs;
      const acc = tot > 0 ? Math.round((hits / tot) * 100) : null;

      let fill = dark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.16)';
      let stroke = dark ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.38)';
      let txtCol = fgMuted;

      if (acc !== null) {
        if (acc >= 95 && hits >= 5) {
          fill = dark ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.22)';
          stroke = '#10b981';
          txtCol = dark ? '#6ee7b7' : '#047857';
        } else if (acc >= 85) {
          fill = dark ? 'rgba(245,158,11,0.28)' : 'rgba(251,191,36,0.25)';
          stroke = '#f59e0b';
          txtCol = dark ? '#fcd34d' : '#b45309';
        } else {
          fill = dark ? 'rgba(244,63,94,0.28)' : 'rgba(244,63,94,0.22)';
          stroke = '#f43f5e';
          txtCol = dark ? '#fda4af' : '#be123c';
        }
      }

      drawRoundedRect(ctx, x, y, w, keyH, 10);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = txtCol;
      if (k.wide) {
        ctx.font = `800 15px ${fontStack}`;
        ctx.fillText(acc !== null ? `SPACE · ${acc}%` : 'SPACE', x + w / 2, y + 32);
      } else {
        const sym = getKeyPrimarySymbol(k.code, layout);
        ctx.font = `800 17px ${fontStack}`;
        ctx.fillText(sym, x + w / 2, y + 25);
        ctx.font = `700 11px monospace`;
        ctx.fillText(acc !== null ? `${acc}%` : '—', x + w / 2, y + 43);
      }
      ctx.textAlign = 'left';
    });
  });

  // Footer (Viral Brand Watermark + Verification Code)
  ctx.fillStyle = fgMuted;
  ctx.font = `600 15px ${fontStack}`;
  ctx.fillText('Learn Touch Typing & Languages Together · Free & 100% Offline · peterkuo.github.io/typing-studio', 68, H - 56);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0284c7';
  ctx.font = `800 15px monospace`;
  ctx.fillText(`CODE: ${verifyCode}`, W - 68, H - 56);
  ctx.textAlign = 'left';

  // Trigger Download
  const safeName = userName.replace(/[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7a3-]+/g, '_').slice(0, 18) || 'student';
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `TypingStudio_${safeName}_${dateStr}.png`;
  a.click();
  showBanner(t('repExportDone'));
}

function renderLocalLeaderboard(layout) {
  const bodyEl = document.getElementById('local-lb-body');
  const titleEl = document.getElementById('local-lb-title');
  if (!bodyEl || typeof computeLocalLeaderboardRows !== 'function') return;
  const { mode, rows } = computeLocalLeaderboardRows(layout);
  if (titleEl) {
    titleEl.textContent = mode === 'multi' ? t('localLbTitle') : t('localLbTitlePersonal');
  }
  if (!rows || rows.length === 0) {
    bodyEl.innerHTML = `<div class="text-xs opacity-65 py-3 text-center">${escapeHtml(t('localLbEmpty'))}</div>`;
    return;
  }
  const medals = ['🥇', '🥈', '🥉'];
  bodyEl.innerHTML = rows.map((r, idx) => {
    const rankStr = idx < 3 ? medals[idx] : `#${idx + 1}`;
    const meCls = (mode === 'multi' && r.isMe)
      ? 'border-sky-500/50 bg-sky-500/10'
      : 'border-slate-400/20';
    const subInfo = mode === 'multi'
      ? `${r.totalKeys.toLocaleString()} ${t('repColKeys')}`
      : (r.time || '');
    return `
      <div class="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border ${meCls} text-xs sm:text-sm">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 text-center font-black shrink-0">${rankStr}</span>
          <span class="font-bold truncate">${escapeHtml(r.name)}</span>
          ${subInfo ? `<span class="text-[11px] opacity-60 hidden sm:inline">${escapeHtml(subInfo)}</span>` : ''}
        </div>
        <div class="flex items-center gap-3 shrink-0 tabular-nums">
          <span class="font-black text-sky-600 dark:text-sky-400">${r.speed} <span class="text-[11px] font-semibold opacity-75">${t('speedUnit')}</span></span>
          <span class="font-bold ${r.acc === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'opacity-80'}">${r.acc === 100 ? '🎯 100%' : `${r.acc}%`}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderReports() {
  const activeKbLayout = getActiveLayout();
  const kbStats = getLayoutStats(activeKbLayout);
  const kbMetaRep = (typeof KEYBOARD_LAYOUTS !== 'undefined' && KEYBOARD_LAYOUTS.find(k => k.id === activeKbLayout)) || { flag: '', nativeLabel: activeKbLayout };
  const kbBadgeEl = document.getElementById('rep-active-kb-badge');
  if (kbBadgeEl) kbBadgeEl.textContent = `${kbMetaRep.flag} ${kbMetaRep.nativeLabel}`;
  document.getElementById('rep-total-keys').textContent = (kbStats.totalKeystrokes || 0).toLocaleString();
  renderMasteryHeatmap();
  renderLocalLeaderboard(activeKbLayout);
  if (typeof renderGrowthTrendChart === 'function') renderGrowthTrendChart(activeKbLayout);
  if (typeof renderDailyGoalAndMistakeBook === 'function') renderDailyGoalAndMistakeBook(activeKbLayout);
  if (typeof renderStreakHeatmapWall === 'function') renderStreakHeatmapWall();
  if (typeof renderSlowKeysAnalysis === 'function') renderSlowKeysAnalysis(activeKbLayout);

  // 遊戲化等級與徽章卡片（僅在開啟遊戲化激勵時顯示）
  const gCard = document.getElementById('reports-gamification-card');
  if (gCard) {
    const enabled = !!state.options.gamification;
    gCard.classList.toggle('hidden', !enabled);
    gCard.classList.toggle('flex', enabled);
    if (enabled) {
      const g = getGamifyData();
      const lv = getGamifyLevelInfo(g.xp);
      document.getElementById('rep-gamify-level-line').textContent =
        `Lv.${lv.level} ${lv.title} · ${g.xp.toLocaleString()} XP` +
        (lv.isMax ? '' : ` (${t('gamifyNextLv').replace('{n}', lv.remaining.toLocaleString())})`);
      document.getElementById('rep-gamify-streak').textContent = `🔥 ${g.streakDays || 0} ${t('gamifyStreakUnit')}`;
      document.getElementById('rep-gamify-combo').textContent = `⚡ ${t('gamifyBestCombo')} ${g.bestCombo || 0}`;
      document.getElementById('rep-gamify-xp-bar').style.width = `${lv.pct}%`;

      const grid = document.getElementById('rep-badges-grid');
      if (grid) {
        grid.innerHTML = GAMIFY_BADGE_IDS.map(id => {
          const unlocked = g.badges.includes(id);
          return `
            <div class="rounded-xl p-2.5 border text-xs flex flex-col gap-0.5 transition ${unlocked ? 'border-amber-500/45 bg-amber-500/10' : 'border-slate-400/20 opacity-45 grayscale'}">
              <div class="font-bold">${t('badge_' + id)}</div>
              <div class="text-[11px] opacity-75">${t('badge_' + id + '_desc')}</div>
            </div>
          `;
        }).join('');
      }
    }
  }

  if (kbStats.history.length > 0) {
    const avgSpeed = Math.round(kbStats.history.reduce((s, h) => s + h.speed, 0) / kbStats.history.length);
    const avgAcc = Math.round(kbStats.history.reduce((s, h) => s + h.accuracy, 0) / kbStats.history.length);
    document.getElementById('rep-avg-speed').textContent = avgSpeed;
    document.getElementById('rep-avg-acc').textContent = avgAcc;
  } else {
    document.getElementById('rep-avg-speed').textContent = '0';
    document.getElementById('rep-avg-acc').textContent = '100';
  }

  const weakEntries = Object.entries(kbStats.weakKeys)
    .filter(([code, count]) => count > 0 && CODE_TO_KEY[code])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const chartEl = document.getElementById('weak-keys-chart');
  const btnWeak = document.getElementById('btn-start-weak-drill');

  if (weakEntries.length === 0) {
    chartEl.innerHTML = `<div class="text-sm opacity-55 py-4 text-center">${t('repWeakEmpty')}</div>`;
    btnWeak.disabled = true;
  } else {
    btnWeak.disabled = false;
    const maxErr = weakEntries[0][1];
    const activeLayout = getActiveLayout();
    const isLatinCur = isLatinLayout(activeLayout);
    chartEl.innerHTML = weakEntries.map(([code, count]) => {
      const k = CODE_TO_KEY[code];
      const sym = k.wide ? 'SPACE' : getKeyPrimarySymbol(code, activeLayout);
      const showSubEn = !k.wide && !isLatinCur && state.options.enLegends && sym !== k.en;
      const pct = Math.max(8, Math.round((count / maxErr) * 100));
      return `
        <div class="flex items-center gap-3 text-sm">
          <div class="w-20 font-bold shrink-0">${sym}${showSubEn ? ` <span class="text-xs font-mono opacity-60">(${k.en})</span>` : ''}</div>
          <div class="flex-1 bg-slate-400/20 rounded-full h-3.5 overflow-hidden">
            <div class="bg-rose-500 h-full rounded-full transition-all" style="width: ${pct}%"></div>
          </div>
          <div class="w-20 text-right text-xs font-bold text-rose-500 tabular-nums">${count} ${t('repTimesUnit')}</div>
        </div>
      `;
    }).join('');
  }

  const tbody = document.getElementById('session-history-body');
  if (kbStats.history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="px-4 py-6 text-center opacity-55">${t('repHistoryEmpty')}</td></tr>`;
  } else {
    tbody.innerHTML = kbStats.history.slice(0, 15).map(h => `
      <tr class="hover:bg-slate-400/10">
        <td class="px-4 py-2.5 opacity-70 text-xs">${h.time}</td>
        <td class="px-4 py-2.5 font-medium">${h.label}</td>
        <td class="px-4 py-2.5 font-bold text-sky-600 tabular-nums">${h.speed}</td>
        <td class="px-4 py-2.5 font-bold text-emerald-600 tabular-nums">${h.accuracy}%</td>
        <td class="px-4 py-2.5 opacity-80 tabular-nums">${h.keys}</td>
      </tr>
    `).join('');
  }
}

// ==================== 6. 實體鍵位監聽 (IME 免疫) ====================
const onboardingState = {
  active: false,
  fDone: false,
  jDone: false,
  firstVisit: false,
  closeTimer: null
};

function updateOnboardingUI() {
  const modal = document.getElementById('onboarding-modal');
  if (!modal) return;
  const layout = getActiveLayout();
  const fSub = document.getElementById('ob-key-f-sub');
  const jSub = document.getElementById('ob-key-j-sub');
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const gOvOb = gPack ? ((typeof getEffectiveKeyOverrides === 'function') ? getEffectiveKeyOverrides(gPack) : gPack.keyOverrides) : null;
  const subF = layout === 'zhuyin' ? 'ㄑ'
    : layout === 'ko_2set' ? 'ㄹ'
    : (gPack && gPack.nonLatinKeycaps && gOvOb && gOvOb.KeyF) || '';
  const subJ = layout === 'zhuyin' ? 'ㄨ'
    : layout === 'ko_2set' ? 'ㅓ'
    : (gPack && gPack.nonLatinKeycaps && gOvOb && gOvOb.KeyJ) || '';
  if (fSub) {
    fSub.textContent = subF;
    fSub.classList.toggle('hidden', !subF);
  }
  if (jSub) {
    jSub.textContent = subJ;
    jSub.classList.toggle('hidden', !subJ);
  }

  const fCard = document.getElementById('ob-key-f');
  const jCard = document.getElementById('ob-key-j');
  const fChk = document.getElementById('ob-check-f');
  const jChk = document.getElementById('ob-check-j');

  if (fCard) {
    fCard.classList.toggle('ring-4', onboardingState.fDone);
    fCard.classList.toggle('ring-emerald-400/60', onboardingState.fDone);
    fCard.classList.toggle('scale-105', onboardingState.fDone);
    fCard.classList.toggle('bg-emerald-500/25', onboardingState.fDone);
  }
  if (jCard) {
    jCard.classList.toggle('ring-4', onboardingState.jDone);
    jCard.classList.toggle('ring-emerald-400/60', onboardingState.jDone);
    jCard.classList.toggle('scale-105', onboardingState.jDone);
    jCard.classList.toggle('bg-emerald-500/25', onboardingState.jDone);
  }
  if (fChk) fChk.classList.toggle('hidden', !onboardingState.fDone);
  if (jChk) jChk.classList.toggle('hidden', !onboardingState.jDone);

  const statusEl = document.getElementById('ob-status');
  if (statusEl) {
    const bothDone = onboardingState.fDone && onboardingState.jDone;
    statusEl.textContent = bothDone ? t('obDone') : t('obWaiting');
    statusEl.classList.toggle('text-emerald-600', bothDone);
    statusEl.classList.toggle('dark:text-emerald-400', bothDone);
    statusEl.classList.toggle('text-sky-600', !bothDone);
    statusEl.classList.toggle('dark:text-sky-400', !bothDone);
  }

  // 零遮罩原地引導：直接讓主虛擬鍵盤的 F 與 J 鍵帽脈動高亮，視覺直指實體鍵位
  const kbF = document.getElementById('key-KeyF');
  const kbJ = document.getElementById('key-KeyJ');
  if (kbF) {
    kbF.classList.toggle('ob-home-pulse', onboardingState.active && !onboardingState.fDone);
    kbF.classList.toggle('ob-home-done', onboardingState.active && onboardingState.fDone);
  }
  if (kbJ) {
    kbJ.classList.toggle('ob-home-pulse', onboardingState.active && !onboardingState.jDone);
    kbJ.classList.toggle('ob-home-done', onboardingState.active && onboardingState.jDone);
  }
}

function openOnboarding(firstVisit = false) {
  const modal = document.getElementById('onboarding-modal');
  if (!modal) return;
  if (onboardingState.closeTimer) {
    clearTimeout(onboardingState.closeTimer);
    onboardingState.closeTimer = null;
  }
  onboardingState.firstVisit = firstVisit;
  onboardingState.active = true;
  onboardingState.fDone = false;
  onboardingState.jDone = false;
  modal.classList.remove('hidden');
  updateOnboardingUI();
}

function closeOnboarding(markDone = true) {
  const modal = document.getElementById('onboarding-modal');
  if (onboardingState.closeTimer) {
    clearTimeout(onboardingState.closeTimer);
    onboardingState.closeTimer = null;
  }
  onboardingState.active = false;
  if (modal) modal.classList.add('hidden');
  document.getElementById('key-KeyF')?.classList.remove('ob-home-pulse', 'ob-home-done');
  document.getElementById('key-KeyJ')?.classList.remove('ob-home-pulse', 'ob-home-done');
  if (onboardingState.firstVisit) {
    onboardingState.firstVisit = false;
    rememberPractice('words');
    setDrawerOpen(false);
    if (state.tab !== 'words' || !state.wordItems.length) {
      switchTab('words', introWordsForLayout(getActiveLayout()));
    }
  }
  if (markDone && !state.options.onboardingDone) {
    state.options.onboardingDone = true;
    persistData();
  }
}

function handleOnboardingKey(e) {
  if (e.code === 'Escape') {
    e.preventDefault();
    closeOnboarding(true);
    return;
  }
  if (e.code === 'KeyF' || e.code === 'KeyJ') {
    e.preventDefault();
    if (onboardingState.fDone && onboardingState.jDone) return;
    if (e.code === 'KeyF' && !onboardingState.fDone) {
      onboardingState.fDone = true;
      playTone(true, false, 'KeyF');
    } else if (e.code === 'KeyJ' && !onboardingState.jDone) {
      onboardingState.jDone = true;
      playTone(true, false, 'KeyJ');
    }
    updateOnboardingUI();
    if (onboardingState.fDone && onboardingState.jDone) {
      if (onboardingState.firstVisit) rememberPractice('words');
      state.options.onboardingDone = true;
      persistData();
      if (state.options.gamification && typeof spawnConfetti === 'function') {
        spawnConfetti();
      }
      onboardingState.closeTimer = setTimeout(() => {
        closeOnboarding(true);
      }, 1100);
    }
    return;
  }
  if (CODE_TO_KEY[e.code]) {
    e.preventDefault();
  }
}

function isVoiceModeActive() {
  return !!(state.options.sound && (state.options.soundMode || 'zhuyin') === 'zhuyin');
}

function syncVoiceReplayKeysUI() {
  const show = isVoiceModeActive();
  const showBs = (state.tab === 'words' || state.tab === 'phrases');
  const quoteSpacerEl = document.getElementById('key-Quote-spacer');
  const enterEl = document.getElementById('key-Enter');
  const eqSpacerEl = document.getElementById('key-Equal-spacer');
  const bsEl = document.getElementById('key-Backspace');
  const spaceIcon = document.getElementById('key-space-voice-icon');
  const prevEnterHidden = enterEl ? enterEl.classList.contains('hidden') : true;
  const prevBsHidden = bsEl ? bsEl.classList.contains('hidden') : true;
  if (quoteSpacerEl) quoteSpacerEl.classList.toggle('hidden', !show);
  if (enterEl) enterEl.classList.toggle('hidden', !show);
  if (eqSpacerEl) eqSpacerEl.classList.toggle('hidden', !showBs);
  if (bsEl) bsEl.classList.toggle('hidden', !showBs);
  if (spaceIcon) spaceIcon.classList.toggle('hidden', !show);
  // 僅當右側功能鍵顯隱狀態切換時重算浮動雙手與全螢幕鍵帽尺寸，確保十指精準對齊基準鍵
  if ((enterEl && prevEnterHidden !== !show) || (bsEl && prevBsHidden !== !showBs)) {
    requestAnimationFrame(() => {
      if (typeof fitKeyboardToStage === 'function') fitKeyboardToStage();
      if (typeof buildFloatingHandsSVG === 'function') buildFloatingHandsSVG();
      if (typeof updateKeyboardVisuals === 'function') updateKeyboardVisuals();
    });
  }
}

function triggerBackspacePrevWord() {
  if (state.tab !== 'words' && state.tab !== 'lessons' && state.tab !== 'phrases') return false;
  if (!state.flatTargets || state.flatTargets.length === 0) return false;

  // 若已在詞彙實戰本行第 1 鍵，且記憶有上一行 → 跨行退回上一行的最後一個詞！
  if (state.tab === 'words' && !state.articleData && state.cursor <= 0) {
    if (!state.activeHomework && state.prevWordLines && state.prevWordLines.length > 0) {
      const prev = state.prevWordLines.pop();
      state.wordItems = prev.wordItems;
      state.flatTargets = prev.flatTargets;
      const lastWordIdx = Math.max(0, state.wordItems.length - 1);
      const lastStart = state.flatTargets.findIndex(t => t.wordIdx === lastWordIdx && !t.isWordSpace);
      state.cursor = lastStart >= 0 ? lastStart : 0;
      const bsEl = document.getElementById('key-Backspace');
      if (bsEl) {
        bsEl.classList.add('pressed-ok');
        setTimeout(() => bsEl.classList.remove('pressed-ok'), 150);
      }
      renderPrompt();
      updateUI();
      return true;
    }
    return false;
  }
  if (state.cursor <= 0) return false;

  let newCursor = state.cursor;
  if (state.tab === 'words' && !state.articleData) {
    const curTarget = state.flatTargets[state.cursor];
    const curWordIdx = curTarget ? curTarget.wordIdx : (state.wordItems.length - 1);
    const findWordStart = (wIdx) => state.flatTargets.findIndex(t => t.wordIdx === wIdx && !t.isWordSpace);
    const curStart = findWordStart(curWordIdx);

    if (curTarget && !curTarget.isWordSpace && curStart >= 0 && state.cursor > curStart) {
      // 正在詞中 → 回到目前詞開頭重打
      newCursor = curStart;
    } else if (curTarget && curTarget.isWordSpace && curStart >= 0) {
      // 剛打完詞停在空白 → 回到剛打完那一個詞的開頭
      newCursor = curStart;
    } else if (curWordIdx > 0) {
      // 已在目前詞的第 1 鍵 → 回到上一個詞的開頭
      const prevStart = findWordStart(curWordIdx - 1);
      if (prevStart >= 0) newCursor = prevStart;
    } else {
      newCursor = 0;
    }
  } else if (state.articleData) {
    // Lv.4 文章：退回上一個字／詞的開頭
    let c = state.cursor - 1;
    while (c > 0 && state.flatTargets[c].code === 'Space') c--;
    while (c > 0 && state.flatTargets[c - 1].code !== 'Space' && state.flatTargets[c - 1].tokenIdx === state.flatTargets[c].tokenIdx) c--;
    newCursor = Math.max(0, c);
  } else {
    // 課程練習：退回前一鍵
    newCursor = Math.max(0, state.cursor - 1);
  }

  state.cursor = newCursor;
  const bsEl = document.getElementById('key-Backspace');
  if (bsEl) {
    bsEl.classList.add('pressed-ok');
    setTimeout(() => bsEl.classList.remove('pressed-ok'), 150);
  }
  renderPrompt();
  updateUI();
  return true;
}

function getActiveZhPinyinScript() {
  const pref = state && state.options ? state.options.zhPinyinScript : 'auto';
  if (pref === 'trad' || pref === 'simp') return pref;
  const ui = (state && state.options && state.options.uiLang) ? state.options.uiLang : 'zh-TW';
  return ui === 'zh-TW' ? 'trad' : 'simp';
}

function syncActiveKbVariantsFromOptions() {
  if (typeof KB_VARIANT_CONFIG === 'undefined' || typeof setActiveKbVariant !== 'function') return;
  const savedMap = (state.options && state.options.kbVariantByLayout) || {};
  Object.keys(KB_VARIANT_CONFIG).forEach(lid => {
    setActiveKbVariant(lid, savedMap[lid] || KB_VARIANT_CONFIG[lid].defaultId);
  });
}

function rebuildVariantGlobalPools() {
  if (typeof GLOBAL_PACKS === 'undefined' || typeof KB_VARIANT_CONFIG === 'undefined') return;
  GLOBAL_PACKS.forEach(p => {
    if (!KB_VARIANT_CONFIG[p.layoutId]) return;
    const deckId = (state.options.globalDeckByLayout && state.options.globalDeckByLayout[p.layoutId])
      || (p.decks[0] && p.decks[0].id);
    if (deckId) selectGlobalDeck(p.layoutId, deckId);
  });
}

function updateKbVariantBtnUI() {
  const btn = document.getElementById('btn-kb-variant');
  if (!btn) return;
  const layout = getActiveLayout();
  const cfg = (typeof KB_VARIANT_CONFIG !== 'undefined') ? KB_VARIANT_CONFIG[layout] : null;
  btn.classList.toggle('hidden', !cfg);
  if (!cfg) return;
  const curId = (typeof getActiveKbVariant === 'function') ? getActiveKbVariant(layout) : cfg.defaultId;
  const curOpt = cfg.options.find(o => o.id === curId) || cfg.options[0];
  btn.textContent = `${curOpt.label} ⇄`;
  btn.title = t('kbVariantToggleHint');
}

function updateZhPinyinScriptBtnUI() {
  const btn = document.getElementById('btn-zh-pinyin-script');
  if (!btn) return;
  const isPinyin = getActiveLayout() === 'zh_pinyin';
  btn.classList.toggle('hidden', !isPinyin);
  if (!isPinyin) return;
  const mode = getActiveZhPinyinScript();
  const ui = (state.options && state.options.uiLang) || 'zh-TW';
  const isZhUi = ui === 'zh-TW' || ui === 'zh-CN';
  if (mode === 'trad') {
    btn.textContent = isZhUi ? '繁體字 ⇄' : '繁體 Trad ⇄';
    btn.title = isZhUi ? '目前顯示繁體字，點擊切換為简体字' : 'Traditional Chinese (click to switch to Simplified)';
  } else {
    btn.textContent = isZhUi ? '简体字 ⇄' : '简体 Simp ⇄';
    btn.title = isZhUi ? '目前显示简体字，点击切换为繁體字' : 'Simplified Chinese (click to switch to Traditional)';
  }
}

function speakWordForLayout(text, layout) {
  if (!text) return;
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const ttsLang = layout === 'zh_pinyin'
    ? (getActiveZhPinyinScript() === 'trad' ? 'zh-TW' : 'zh-CN')
    : gPack ? gPack.ttsLang
    : layout === 'en_qwerty' ? 'en-US'
    : layout === 'ja_romaji' ? 'ja-JP'
    : layout === 'ko_2set' ? 'ko-KR'
    : layout === 'es_qwerty' ? 'es-ES'
    : 'zh-TW';
  speakText(text, ttsLang, 1.0);
}

function triggerVoiceReplay(keyCode) {
  if (!isVoiceModeActive()) return false;
  const target = state.flatTargets[state.cursor];
  if (!target) return false;
  const layout = getActiveLayout();
  const isZhuyin = layout === 'zhuyin';

  // 判斷是否應該攔截此按鍵作為發音鍵
  let textToSpeak = '';
  let speakKeyFallback = null;

  if (state.tab === 'words' && !state.articleData) {
    const curWord = (target.wordIdx !== undefined && state.wordItems[target.wordIdx])
      ? state.wordItems[target.wordIdx].word : '';
    const isStartOfNewWord = (target.wordIdx > 0 && state.cursor > 0 &&
      state.flatTargets[state.cursor - 1]?.wordIdx !== target.wordIdx);

    if (isZhuyin) {
      if (keyCode === 'Enter') {
        textToSpeak = curWord;
      } else if (keyCode === 'Space') {
        // 台灣注音：剛進新詞且還沒打任何符號前按 Space → 播前一個詞（新行第 0 鍵則播上一行最後一詞）
        if (isStartOfNewWord) {
          textToSpeak = state.wordItems[target.wordIdx - 1]?.word || curWord;
        } else if (state.cursor === 0 && target.code !== 'Space') {
          const prevLine = (!state.activeHomework && state.prevWordLines && state.prevWordLines.length > 0)
            ? state.prevWordLines[state.prevWordLines.length - 1] : null;
          const prevLineLastWord = prevLine && prevLine.wordItems && prevLine.wordItems.length > 0
            ? prevLine.wordItems[prevLine.wordItems.length - 1].word : '';
          textToSpeak = prevLineLastWord || curWord;
        } else {
          return false; // 詞中保留給一聲或正常判錯
        }
      } else {
        return false;
      }
    } else {
      // 非注音 14 國（含韓文）：Space＝打字中聽「目前詞」；Enter＝無論停在空白或已在詞中，一律聽「上一個剛打完的詞」
      if (keyCode === 'Space') {
        if (target.isWordSpace || target.code === 'Space') return false; // 放行進下一字
        textToSpeak = curWord;
      } else if (keyCode === 'Enter') {
        if (target.isWordSpace) {
          textToSpeak = curWord;
        } else if (target.wordIdx > 0) {
          textToSpeak = state.wordItems[target.wordIdx - 1]?.word || curWord;
        } else {
          const prevLine = (!state.activeHomework && state.prevWordLines && state.prevWordLines.length > 0)
            ? state.prevWordLines[state.prevWordLines.length - 1] : null;
          const prevLineLastWord = prevLine && prevLine.wordItems && prevLine.wordItems.length > 0
            ? prevLine.wordItems[prevLine.wordItems.length - 1].word : '';
          textToSpeak = prevLineLastWord || curWord;
        }
      } else {
        return false;
      }
    }
  } else if (state.articleData) {
    if (keyCode === 'Space' && (isZhuyin || layout === 'zh_pinyin' || target.code === 'Space')) return false;
    if (keyCode !== 'Enter' && keyCode !== 'Space') return false;
    const tokens = state.articleData.tokens || [];
    const idx = Math.max(0, target.tokenIdx || 0);
    if (isZhuyin || layout === 'ja_romaji' || layout === 'zh_pinyin') {
      textToSpeak = tokens.slice(idx, idx + 4).map(tk => tk.ch).join('').trim();
    } else {
      let s = idx, eIdx = idx;
      while (s > 0 && tokens[s - 1] && tokens[s - 1].typable && tokens[s - 1].ch !== ' ') s--;
      while (eIdx < tokens.length && tokens[eIdx] && tokens[eIdx].typable && tokens[eIdx].ch !== ' ') eIdx++;
      textToSpeak = tokens.slice(s, eIdx).map(tk => tk.ch).join('').trim();
    }
  } else if (state.tab === 'lessons') {
    if (keyCode === 'Space' && (isZhuyin || target.code === 'Space')) return false;
    if (keyCode !== 'Enter' && keyCode !== 'Space') return false;
    speakKeyFallback = target.code;
  } else {
    return false;
  }

  const el = document.getElementById(`key-${keyCode}`);
  if (el) {
    el.classList.add('pressed-ok');
    setTimeout(() => el.classList.remove('pressed-ok'), 150);
  }
  if (textToSpeak) {
    speakWordForLayout(textToSpeak, layout);
    return true;
  }
  if (speakKeyFallback) {
    playTone(true, true, speakKeyFallback);
    return true;
  }
  return false;
}

// 只有練習區能接收打字與聽寫提示。彈窗即使重畫後失去焦點，仍擁有按鍵。
let activePanel = null;
// 多層選單共用一次暫停。限時、作業和連線對戰仍按實際時間計分。
function syncPracticeClock() {
  if (!state.startTime || state.activeHomework || timedTest.running ||
      (typeof MpState !== 'undefined' && MpState.status === 'racing')) return;
  if (activePanel || !practiceTabs.includes(state.tab)) {
    state.practicePausedAt ??= Date.now();
  } else if (state.practicePausedAt != null) {
    state.startTime += Date.now() - state.practicePausedAt;
    state.practicePausedAt = null;
    _lastKeyHitAt = 0;
  }
}

function practiceOwnsKey(e) {
  if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || activePanel) return false;
  if (!practiceTabs.includes(state.tab)) return false;
  return !e.target?.closest?.('input, textarea, select, button, a, summary, [contenteditable], [role="button"]');
}

function initPanelKeys() {
  const panels = [...document.querySelectorAll('[id$="-modal"], [id$="-popover"]')]
    .filter(el => el.id !== 'onboarding-modal');
  const controls = 'button, input, textarea, select, a[href], summary, [tabindex]';
  const stack = [];
  let trigger = null;
  document.addEventListener('click', e => {
    const button = e.target.closest(controls);
    // 點到另一個工具時先關閉上一個浮層；同一按鈕仍由原本的切換邏輯處理。
    if (activePanel?.id.endsWith('-popover') && !activePanel.contains(e.target) &&
        button !== stack.at(-1).button) activePanel.classList.add('hidden');
    trigger = {button, keyboard: e.detail === 0};
  }, true);

  const focusable = panel => [...panel.querySelectorAll(controls)]
    .filter(el => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length);
  const sync = () => {
    const previous = stack.at(-1);
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i].panel.classList.contains('hidden')) stack.splice(i, 1);
    }
    for (const panel of panels) {
      if (panel.classList.contains('hidden') || stack.some(item => item.panel === panel)) continue;
      const origin = previous?.panel.contains(trigger?.button) && previous.panel.classList.contains('hidden')
        ? previous : trigger;
      stack.push({panel, button:origin?.button, keyboard:origin?.keyboard});
    }
    const current = stack.at(-1);
    activePanel = current?.panel || null;
    if (current === previous) return;
    syncPracticeClock();
    // 等瀏覽器自行移除隱藏控制項的焦點，可能會漏掉緊接著的第一鍵。
    if (previous?.panel.contains(document.activeElement)) document.activeElement.blur();
    if (previous?.keyboard && previous.button?.getClientRects().length &&
        (!current || activePanel.contains(previous.button))) {
      previous.button.focus({preventScroll:true});
    } else if (current && !activePanel.contains(document.activeElement)) {
      focusable(activePanel)[0]?.focus({preventScroll:true});
    }
    trigger = null;
  };
  const observer = new MutationObserver(sync);
  for (const panel of panels) observer.observe(panel, {attributes:true, attributeFilter:['class']});
  sync();

  document.addEventListener('keydown', e => {
    if (e.isComposing || e.defaultPrevented || onboardingState.active) return;
    if (e.code === 'Tab' && activePanel) {
      const items = focusable(activePanel);
      if (!items.includes(e.target) || e.target === (e.shiftKey ? items[0] : items.at(-1))) {
        e.preventDefault();
        (e.shiftKey ? items.at(-1) : items[0])?.focus();
      }
    }
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !activePanel) {
      const targetEl = e.target;
      const inEditable = targetEl && typeof targetEl.closest === 'function' && targetEl.closest('input, textarea, select, [contenteditable="true"]');
      const curTarget = state.flatTargets && state.flatTargets[state.cursor];
      const expectsQuestion = curTarget && (curTarget.displayZh === '?' || curTarget.sym === '?' || (curTarget.code === 'Slash' && curTarget.shift));
      if (!inEditable && !expectsQuestion) {
        e.preventDefault();
        document.getElementById('btn-open-about')?.click();
        return;
      }
    }
    if (e.code !== 'Escape') return;
    if (activePanel) {
      // 走既有取消路徑，保留作業、分享與對戰的清理行為。
      const close = activePanel.querySelector('[id^="btn-close-"], #btn-hw-brief-cancel, #btn-hw-close-done, [id$="-close"]');
      if (close) close.click();
      else if (activePanel.id.endsWith('-popover')) activePanel.classList.add('hidden');
    } else if (state.tab === 'options' || state.tab === 'reports') {
      document.activeElement?.blur();
      navigateTab(state.lastPracticeTab || 'lessons');
    } else {
      document.activeElement?.blur();
    }
    e.preventDefault();
  });
}

function handleKeyDown(e) {
  // 15 秒 F/J 新手盲打引導開啟時，優先攔截 F / J 與 Esc
  const onboardingModal = document.getElementById('onboarding-modal');
  if (onboardingModal && !onboardingModal.classList.contains('hidden')) {
    if (e.code === 'Tab') {
      e.preventDefault();
      const language = document.getElementById('ob-language');
      const skip = document.getElementById('btn-skip-onboarding');
      const toSkip = e.target === language || (e.target !== skip && e.shiftKey);
      (toSkip ? skip : language).focus();
      return;
    }
    if (e.target?.id === 'ob-language') return;
    if (!e.ctrlKey && !e.altKey && !e.metaKey) {
      handleOnboardingKey(e);
    }
    return;
  }

  if (!practiceOwnsKey(e)) return;
  // 單獨按下 Shift 修飾鍵時不視為打錯，等待下一個主鍵一起觸發
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') return;

  // 倒數起跑期間鎖定鍵盤輸入（防止偷跑）
  if (typeof MpState !== 'undefined' && MpState.status === 'countdown') {
    e.preventDefault();
    return;
  }

  // Backspace：詞彙實戰回到上一個詞（或重打目前詞）
  if (e.code === 'Backspace') {
    if (triggerBackspacePrevWord()) {
      e.preventDefault();
      return;
    }
  }

  // 語音模式發音捷徑鍵：Enter（全 15 國）與 Space（非注音詞中／注音進新詞首鍵前重聽前詞）
  if ((e.code === 'Enter' || e.code === 'Space') && isVoiceModeActive()) {
    if (triggerVoiceReplay(e.code)) {
      e.preventDefault();
      return;
    }
  }

  if (CODE_TO_KEY[e.code]) {
    e.preventDefault();
  } else {
    return;
  }

  // 打字時維持頂部常駐選單不亂消失；僅在全螢幕或手動按 ▲ 收合時隱藏

  const target = state.flatTargets[state.cursor];
  if (!target) return;

  if (!state.startTime) {
    state.startTime = Date.now();
    if (state.activeHomework && !state.hwAgg.startTime) {
      state.hwAgg.startTime = state.startTime;
    }
    if (state.articleData && !state.articleTimerId) {
      state.articleTimerId = setInterval(() => {
        const el = document.getElementById('article-timer-label');
        if (el && state.startTime && typeof formatSecondsMMSS === 'function') {
          el.textContent = formatSecondsMMSS(((state.practicePausedAt ?? Date.now()) - state.startTime) / 1000);
        }
      }, 500);
    }
  }

  const pressedEl = document.getElementById(`key-${e.code}`);
  const needShift = !!target.shift;
  const hasShift = !!(e.shiftKey || state.virtualShift);
  state.virtualShift = false;

  if (e.code === target.code && (!needShift || hasShift)) {
    // 若在詞彙實戰或實境短句模式剛好拼完某個詞／單字的最後一鍵，朗讀整個詞彙（中文或各國單字）
    let completedWord = null;
    if (state.tab === 'words' && target.wordIdx !== undefined && !target.isWordSpace) {
      const nextTarget = state.flatTargets[state.cursor + 1];
      if (!nextTarget || nextTarget.wordIdx !== target.wordIdx || nextTarget.isWordSpace) {
        completedWord = state.wordItems[target.wordIdx]?.word || null;
      }
    } else if (state.tab === 'phrases' && state.articleData && Array.isArray(state.articleData.tokens) && target.tokenIdx !== undefined) {
      const toks = state.articleData.tokens;
      const curTok = toks[target.tokenIdx];
      const nextTarget = state.flatTargets[state.cursor + 1];
      const curLayoutNow = getActiveLayout();
      if (curTok && state.cursor === curTok.endTarget) {
        if (curLayoutNow === 'zhuyin' || curLayoutNow === 'zh_pinyin') {
          if (curTok.ch && curTok.ch.trim()) completedWord = curTok.ch;
        } else if (curTok.ch !== ' ' && curTok.ch !== '\n') {
          const nextTok = (nextTarget && nextTarget.tokenIdx !== undefined) ? toks[nextTarget.tokenIdx] : null;
          const isWordEnd = !nextTarget || nextTarget.code === 'Space' || !nextTok || nextTok.ch === ' ' || nextTok.ch === '\n';
          if (isWordEnd) {
            let startT = target.tokenIdx;
            while (startT > 0 && toks[startT - 1].ch !== ' ' && toks[startT - 1].ch !== '\n') startT--;
            completedWord = toks.slice(startT, target.tokenIdx + 1).map(tk => tk.ch).join('').trim() || null;
          }
        }
      }
    }
    playTone(true, false, e.code, completedWord);
    if (typeof startTimedTestIfArmed === 'function') startTimedTestIfArmed();
    if (typeof timedTest !== 'undefined' && timedTest.running) timedTest.totalTyped++;
    state.typedCount++;
    saved.totalKeystrokes++;
    const todayKey = new Date().toISOString().slice(0, 10);
    if (!saved.dailyKeys || typeof saved.dailyKeys !== 'object') saved.dailyKeys = {};
    saved.dailyKeys[todayKey] = (saved.dailyKeys[todayKey] || 0) + 1;
    const kbStHit = getLayoutStats();
    kbStHit.totalKeystrokes++;
    if (!kbStHit.keyStats[target.code]) kbStHit.keyStats[target.code] = { hits: 0, errs: 0 };
    kbStHit.keyStats[target.code].hits += 1;
    // 🐢 記錄每顆鍵的平均反應時間 (ms)，僅計入 40ms–2500ms 的真實連續敲擊間隔
    const nowHitMs = Date.now();
    if (typeof _lastKeyHitAt !== 'undefined' && _lastKeyHitAt > 0 && target.code !== 'Space') {
      const dtMs = nowHitMs - _lastKeyHitAt;
      if (dtMs >= 40 && dtMs <= 2500) {
        if (!kbStHit.keyLatency || typeof kbStHit.keyLatency !== 'object') kbStHit.keyLatency = {};
        if (!kbStHit.keyLatency[target.code]) kbStHit.keyLatency[target.code] = { sum: 0, cnt: 0 };
        kbStHit.keyLatency[target.code].sum += dtMs;
        kbStHit.keyLatency[target.code].cnt += 1;
      }
    }
    _lastKeyHitAt = nowHitMs;
    state.cursor++;

    // 遊戲化數據累積（連擊、XP、打卡）
    state.combo++;
    const gData = getGamifyData();
    gData.xp += 1;
    if (state.combo > gData.bestCombo) gData.bestCombo = state.combo;
    if (state.options.gamification && state.combo > 0 && state.combo % 10 === 0) {
      const cEl = document.getElementById('combo-badge');
      if (cEl) {
        cEl.classList.remove('animate-combo-pop');
        void cEl.offsetWidth;
        cEl.classList.add('animate-combo-pop');
      }
    }
    if (typeof TypingEventBus !== 'undefined') {
      const nowMs = Date.now();
      TypingEventBus.emit('correct', { combo: state.combo, code: e.code, completedWord, now: nowMs });
      if (completedWord) {
        TypingEventBus.emit('wordComplete', { word: completedWord, combo: state.combo, now: nowMs });
      }
    }
    if (completedWord && state.tab === 'words' && typeof WORLD_CORE_DECK_ID !== 'undefined' && getActiveDeckIdForLayout() === WORLD_CORE_DECK_ID) {
      const curL = getActiveLayout();
      if (!saved.worldCoreMastered || typeof saved.worldCoreMastered !== 'object') saved.worldCoreMastered = {};
      if (!saved.worldCoreMastered[curL]) saved.worldCoreMastered[curL] = {};
      if (!saved.worldCoreMastered[curL][completedWord]) {
        saved.worldCoreMastered[curL][completedWord] = true;
        persistData();
      }
    }
    if (typeof MpState !== 'undefined' && MpState.status === 'racing' && typeof mpReportMyProgress === 'function') {
      const minsMp = Math.max((Date.now() - (state.startTime || Date.now())) / 60000, 0.01);
      const liveSpeedMp = Math.round(state.typedCount / minsMp);
      const totMp = state.typedCount + state.errorCount;
      const liveAccMp = totMp > 0 ? Math.round((state.typedCount / totMp) * 100) : 100;
      mpReportMyProgress(state.cursor, state.flatTargets.length, liveSpeedMp, liveAccMp);
    }

    if (pressedEl) {
      pressedEl.classList.add('pressed-ok');
      setTimeout(() => pressedEl.classList.remove('pressed-ok'), 90);
    }

    if (state.cursor >= state.flatTargets.length) {
      onDrillComplete();
    } else {
      renderPrompt();
      updateUI();
    }
  } else {
    playTone(false);
    if (typeof startTimedTestIfArmed === 'function') startTimedTestIfArmed();
    if (typeof timedTest !== 'undefined' && timedTest.running) timedTest.totalErrors++;
    state.errorCount++;
    const prevCombo = state.combo;
    state.combo = 0;
    if (typeof TypingEventBus !== 'undefined') {
      TypingEventBus.emit('mistake', { prevCombo, expectedCode: target.code, pressedCode: e.code, now: Date.now() });
    }
    if (state.activeHomework) {
      state.hwAgg.weakCounts[target.code] = (state.hwAgg.weakCounts[target.code] || 0) + 1;
    }
    const kbStErr = getLayoutStats();
    kbStErr.weakKeys[target.code] = (kbStErr.weakKeys[target.code] || 0) + 1;
    if (state.tab === 'words' && target.wordIdx !== undefined) {
      const mWord = state.wordItems[target.wordIdx]?.word;
      if (mWord) {
        if (!kbStErr.mistakeWords || typeof kbStErr.mistakeWords !== 'object') kbStErr.mistakeWords = {};
        kbStErr.mistakeWords[mWord] = (kbStErr.mistakeWords[mWord] || 0) + 1;
        const mKeys = Object.keys(kbStErr.mistakeWords);
        if (mKeys.length > 40) {
          mKeys.sort((a, b) => (kbStErr.mistakeWords[a] || 0) - (kbStErr.mistakeWords[b] || 0));
          delete kbStErr.mistakeWords[mKeys[0]];
        }
      }
    }
    if (!kbStErr.keyStats[target.code]) kbStErr.keyStats[target.code] = { hits: 0, errs: 0 };
    kbStErr.keyStats[target.code].errs += 1;

    if (pressedEl) {
      pressedEl.classList.add('wrong-flash');
      setTimeout(() => pressedEl.classList.remove('wrong-flash'), 180);
    }
    const curSpan = document.getElementById(`pt-${state.cursor}`);
    if (curSpan) {
      curSpan.classList.add('bg-red-500', 'text-white');
      setTimeout(() => curSpan.classList.remove('bg-red-500', 'text-white'), 180);
    }

    if (!state.options.strictMode) {
      state.cursor++;
      if (state.cursor >= state.flatTargets.length) {
        onDrillComplete();
        return;
      }
      renderPrompt();
    }
    updateUI();
  }
}

function onDrillComplete() {
  if (typeof playTypewriterBell === 'function') playTypewriterBell();
  const layout = getActiveLayout();
  const lessonsList = getLessonsForLayout(layout);
  const mins = Math.max((Date.now() - (state.startTime || Date.now())) / 60000, 0.01);
  const speed = Math.round(state.typedCount / mins);
  const total = state.typedCount + state.errorCount;
  const accuracy = total > 0 ? Math.round((state.typedCount / total) * 100) : 100;

  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const kbTag = gPack ? `[${gPack.shortUi}] `
    : layout === 'en_qwerty' ? t('histTagEn')
    : layout === 'ja_romaji' ? t('histTagJa')
    : layout === 'ko_2set' ? t('histTagKo')
    : layout === 'es_qwerty' ? t('histTagEs')
    : t('histTagZh');
  const curLessonObj = lessonsList.find(l => l.id === state.currentLesson) || lessonsList[0];
  const label = state.tab === 'words'
    ? `${kbTag}${t('histWords')}`
    : state.weakDrillMode
      ? `${kbTag}${t('histWeak')}`
      : `${kbTag}${getLocalizedLessonTitle(curLessonObj)}`;

  const nowStr = new Date().toLocaleTimeString(state.options.uiLang || 'zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const kbStDone = getLayoutStats(layout);
  kbStDone.history.unshift({ time: nowStr, label, speed, accuracy, keys: state.typedCount });
  if (kbStDone.history.length > 50) kbStDone.history.pop();

  // 多人即時賽車對戰完賽：廣播完賽時間與成績並顯示即時頒獎台
  if (typeof MpState !== 'undefined' && MpState.status === 'racing' && typeof mpReportMyFinish === 'function') {
    state.articleData = null;
    persistData();
    mpReportMyFinish(speed, accuracy);
    return;
  }

  // 更新每日打卡與 XP 獎勵
  updateDailyStreak();
  const gData = getGamifyData();
  const prevLv = getGamifyLevelInfo(gData.xp).level;
  gData.xp += Math.round(accuracy / 10);
  let starsEarned = 0;

  // 作業模式結算攔截：累積多回合或完成 Lv.4 完整文章後彈出交卷與出圖視窗
  if (state.activeHomework) {
    state.hwAgg.keys += state.typedCount;
    state.hwAgg.errors += state.errorCount;
    state.hwRoundDone = (state.hwRoundDone || 0) + 1;

    const hw = state.activeHomework;
    const isFinished = !!state.articleData || state.hwRoundDone >= (hw.rd || 1);
    if (isFinished) {
      if (state.articleTimerId) {
        clearInterval(state.articleTimerId);
        state.articleTimerId = null;
      }
      const elapsedSec = Math.max(1, Math.round((Date.now() - (state.hwAgg.startTime || state.startTime || Date.now())) / 1000));
      const totalAll = state.hwAgg.keys + state.hwAgg.errors;
      const finalAcc = totalAll > 0 ? Math.round((state.hwAgg.keys / totalAll) * 1000) / 10 : 100;
      const finalSpeed = Math.round(state.hwAgg.keys / Math.max(elapsedSec / 60, 0.01));
      const passed = finalAcc >= (hw.pa || 90) && finalSpeed >= (hw.ps || 0);
      const grade = typeof computeTypingGrade === 'function'
        ? computeTypingGrade(finalAcc, finalSpeed, hw.pa || 90, hw.ps || 0)
        : (finalAcc >= 95 ? 'S' : 'A');
      const weakCodes = Object.entries(state.hwAgg.weakCounts || {})
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([c]) => c);

      persistData();
      if (passed) fireConfetti();
      showHomeworkCompleteModal({
        hw,
        acc: finalAcc,
        speed: finalSpeed,
        timeSec: elapsedSec,
        totalKeys: state.hwAgg.keys,
        passed,
        grade,
        weakCodes,
        passage: state.articleData ? state.articleData.text : ''
      });
      return;
    } else {
      updateHomeworkHudPill();
      persistData();
      if (state.tab === 'words') generateWordsDrill();
      else generateLessonDrill();
      return;
    }
  }

  if (state.tab === 'lessons') {
    if (state.currentDrill >= 5) {
      state.currentDrill = 1;
      starsEarned = accuracy >= 95 ? 3 : accuracy >= 85 ? 2 : 1;
      if (!state.weakDrillMode) {
        if (!gData.lessonStars[layout]) gData.lessonStars[layout] = {};
        const prevStars = gData.lessonStars[layout][state.currentLesson] || 0;
        if (starsEarned > prevStars) gData.lessonStars[layout][state.currentLesson] = starsEarned;
      }
      const newBadges = checkAndAwardBadges(accuracy, starsEarned);
      const starStr = state.options.gamification ? ` ${'⭐'.repeat(starsEarned)}` : '';
      const badgeStr = (state.options.gamification && newBadges.length > 0)
        ? ` · ${t('badge_' + newBadges[0])}`
        : '';

      if (!state.weakDrillMode && state.currentLesson < lessonsList.length) {
        state.currentLesson++;
        setUnlockedLessonForActiveLayout(state.currentLesson);
        const nextTitle = getLocalizedLessonTitle(lessonsList[state.currentLesson - 1]);
        showBanner(t('bannerLessonNext').replace('{extra}', `${starStr}${badgeStr}`).replace('{title}', nextTitle));
      } else {
        showBanner(
          t('bannerDrillDone')
            .replace('{extra}', `${starStr}${badgeStr}`)
            .replace('{speed}', String(speed))
            .replace('{unit}', t('speedUnit'))
            .replace('{acc}', String(accuracy))
        );
      }
      fireConfetti();
      populateLessonSelect();
    } else {
      state.currentDrill++;
      const newBadges = checkAndAwardBadges(accuracy, 0);
      if (state.options.gamification && (newBadges.length > 0 || getGamifyLevelInfo(gData.xp).level > prevLv)) {
        fireConfetti();
      }
    }
    persistData();
    generateLessonDrill();
  } else if (state.tab === 'phrases') {
    state.currentDrill++;
    const newBadges = checkAndAwardBadges(accuracy, 0);
    if (state.options.gamification && (newBadges.length > 0 || getGamifyLevelInfo(gData.xp).level > prevLv)) {
      fireConfetti();
    }
    persistData();
    loadTravelPhrase(true, phrasesState.flow === 'random');
  } else {
    state.currentDrill++;
    const newBadges = checkAndAwardBadges(accuracy, 0);
    if (state.options.gamification && (newBadges.length > 0 || getGamifyLevelInfo(gData.xp).level > prevLv)) {
      fireConfetti();
    }
    persistData();
    generateWordsDrill();
  }
}

function showBanner(msg) {
  const banner = document.getElementById('completion-banner');
  document.getElementById('completion-message').textContent = msg;
  banner.classList.remove('hidden');
  clearTimeout(state.bannerTimer);
  state.bannerTimer = setTimeout(() => banner.classList.add('hidden'), 5000);
}

let _toastTimer = null;
let _toastActionHandler = null;
function hideAppToast() {
  const toastEl = document.getElementById('app-toast');
  if (!toastEl) return;
  toastEl.classList.remove('is-visible', 'has-action');
  _toastActionHandler = null;
  try { if (toastEl.matches(':popover-open')) toastEl.hidePopover(); } catch {}
}
function showAppToast(msg, durationMs = 1800, actionOpt = null) {
  const toastEl = document.getElementById('app-toast');
  if (!toastEl || !msg) return;
  const msgEl = document.getElementById('app-toast-msg');
  const actEl = document.getElementById('app-toast-action');
  if (msgEl) msgEl.textContent = String(msg);
  else toastEl.textContent = String(msg);
  if (actEl) {
    if (actionOpt && actionOpt.label && typeof actionOpt.onClick === 'function') {
      actEl.textContent = String(actionOpt.label);
      actEl.classList.remove('hidden');
      toastEl.classList.add('has-action');
      _toastActionHandler = actionOpt.onClick;
    } else {
      actEl.classList.add('hidden');
      toastEl.classList.remove('has-action');
      _toastActionHandler = null;
    }
  }
  try { if (!toastEl.matches(':popover-open')) toastEl.showPopover(); } catch {}
  toastEl.classList.add('is-visible');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(hideAppToast, durationMs);
}

async function copyTextSafe(text) {
  const str = String(text ?? '');
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(str);
      return true;
    }
  } catch { /* fallback below */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return !!ok;
  } catch {
    return false;
  }
}

const OFFICIAL_SHARE_URL = 'https://peterkuo.github.io/typing-studio/';

// ==================== 7. 頂部選單、主題與全螢幕控制 ====================
// 只儲存練習模式。舊版的 drawerOpen 也可能來自首次引導，不能當成手動偏好。
const practiceTabs = ['lessons', 'words', 'phrases'];
function preferredPractice() {
  return practiceTabs.includes(state.options.practiceTab) ? state.options.practiceTab : 'lessons';
}

function rememberPractice(tab) {
  if (!practiceTabs.includes(tab) || state.activeHomework) return;
  if (state.options.practiceTab === tab) return;
  state.options.practiceTab = tab;
  persistData();
}

function restoreDrawer() {
  setDrawerOpen(!document.fullscreenElement && state.windowDrawerOpen);
}

function syncRow1QuickActions() {
  const drawer = document.getElementById('top-drawer');
  const isFs = !!document.fullscreenElement;
  const isCollapsed = drawer ? !drawer.classList.contains('drawer-open') : false;
  const isPractice = (state.tab === 'lessons' || state.tab === 'words' || state.tab === 'phrases');
  document.body.classList.toggle('intro-practice', isPractice && isCollapsed);
  const btnNew = document.getElementById('btn-row1-new-line');
  const btnExitFs = document.getElementById('btn-row1-exit-fullscreen');
  // 僅在選單收合（第 3 列隱藏）時於第 1 列顯示捷徑，展開時立刻隱藏避免與第 3 列重複
  if (btnNew) btnNew.classList.toggle('hidden', !(isCollapsed && isPractice));
  if (btnExitFs) {
    const fsTxt = t(isFs ? 'fullscreenExit' : 'fullscreenEnter');
    btnExitFs.textContent = typeof stripUiEmoji === 'function' ? stripUiEmoji(fsTxt) : fsTxt;
    btnExitFs.classList.toggle('hidden', !(isCollapsed && (isFs || isPractice)));
  }
}

function setDrawerOpen(open) {
  const drawer = document.getElementById('top-drawer');
  if (!drawer) return;
  if (!open) drawer.scrollTop = 0;
  drawer.classList.toggle('drawer-open', open);
  const toggleBtn = document.getElementById('btn-toggle-header-rows');
  if (toggleBtn) {
    const key = open ? 'headerCollapseBtn' : 'headerExpandBtn';
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.dataset.i18n = key;
    toggleBtn.textContent = t(key) || (open ? '▲ 收合' : '▼ 展開');
  }
  syncRow1QuickActions();
  requestAnimationFrame(() => {
    if (typeof fitKeyboardToStage === 'function') fitKeyboardToStage();
    if (typeof buildFloatingHandsSVG === 'function') buildFloatingHandsSVG();
    if (typeof fitPromptToSingleLine === 'function') fitPromptToSingleLine();
    if (typeof updateKeyboardVisuals === 'function') updateKeyboardVisuals();
  });
}

const THEMES = [
  { id: 'light',         name: '柔和米白',     icon: '☀️', isDark: false, access: false, bg: '#f3efe4', card: '#fffdf8', fg: '#1e293b', dots: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecdd3'] },
  { id: 'sage',          name: '護眼豆沙綠',   icon: '🌿', isDark: false, access: false, bg: '#d5e6da', card: '#eef6f0', fg: '#133122', dots: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecdd3'] },
  { id: 'sakura',        name: '柔霧櫻粉',     icon: '🌸', isDark: false, access: false, bg: '#f5d9e3', card: '#fff4f8', fg: '#3b1729', dots: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecdd3'] },
  { id: 'nord_light',    name: '北歐霧藍',     icon: '❄️', isDark: false, access: false, bg: '#d5e5f5', card: '#f1f7fe', fg: '#11263d', dots: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecdd3'] },
  { id: 'dark',          name: '靜謐深藍',     icon: '🌙', isDark: true,  access: false, bg: '#0a1428', card: '#132240', fg: '#e8f1ff', dots: ['#fbbf24', '#60a5fa', '#4ade80', '#fb7185'] },
  { id: 'forest',        name: '深夜松林',     icon: '🌲', isDark: true,  access: false, bg: '#07221b', card: '#0f362b', fg: '#def7ec', dots: ['#fbbf24', '#60a5fa', '#4ade80', '#fb7185'] },
  { id: 'warmdark',      name: '暖夜咖啡',     icon: '☕', isDark: true,  access: false, bg: '#241711', card: '#34231b', fg: '#faede2', dots: ['#fbbf24', '#60a5fa', '#4ade80', '#fb7185'] },
  { id: 'lavender_dark', name: '薰衣草夜',     icon: '🔮', isDark: true,  access: false, bg: '#1c1033', card: '#2a194b', fg: '#f3ecff', dots: ['#fbbf24', '#60a5fa', '#4ade80', '#fb7185'] },
  { id: 'hc_dark',       name: '高對比黑黃',   icon: '⚡', isDark: true,  access: true,  bg: '#000000', card: '#0b0b0b', fg: '#ffea00', dots: ['#ffea00', '#38bdf8', '#4ade80', '#ff79c6'] },
  { id: 'hc_light',      name: '高對比白黑',   icon: '🔲', isDark: false, access: true,  bg: '#ffffff', card: '#e5e7eb', fg: '#000000', dots: ['#fcd34d', '#93c5fd', '#86efac', '#fda4af'] },
  { id: 'amber_dark',    name: '柔光黑琥珀',   icon: '🟡', isDark: true,  access: true,  bg: '#181106', card: '#251a0a', fg: '#ffd166', dots: ['#fbbf24', '#60a5fa', '#4ade80', '#fb7185'] },
  { id: 'colorblind',    name: '色覺友善',     icon: '👁️', isDark: false, access: true,  bg: '#e2e8f0', card: '#ffffff', fg: '#0f172a', dots: ['#fdba74', '#1d4ed8', '#fef08a', '#9d174d'] }
];

function hexToRgb(hex) {
  const m = String(hex || '#000000').replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return { r: 0, g: 0, b: 0 };
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const conv = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * conv(r) + 0.7152 * conv(g) + 0.0722 * conv(b);
}

function getContrastRatio(hex1, hex2) {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function isDarkTheme() {
  if (state.options.theme === 'custom') {
    const ct = state.options.customTheme || defaultSavedData.options.customTheme;
    return getRelativeLuminance(ct.card || ct.bg) < 0.35;
  }
  const th = THEMES.find(item => item.id === state.options.theme);
  return th ? th.isDark : false;
}

function buildThemeSwatchesUI() {
  const grid = document.getElementById('theme-swatches-grid');
  if (!grid) return;

  const groups = [
    { label: `☀️ ${t('themeSubLight')}`, items: THEMES.filter(th => !th.access && !th.isDark) },
    { label: `🌙 ${t('themeSubDark')}`,  items: THEMES.filter(th => !th.access && th.isDark) },
    { label: `♿ ${t('themeSubAccess')}`, items: THEMES.filter(th => th.access) }
  ];

  const renderCard = (th) => {
    const label = t(`theme_${th.id}`).replace(/^[^\s]+\s+/, '');
    const dotsHtml = (th.dots || []).map(c =>
      `<span style="display:inline-block;width:9px;height:5px;border-radius:2px;background:${c};border:1px solid rgba(128,128,128,0.28);"></span>`
    ).join('');
    return `
      <button type="button" data-theme-id="${th.id}"
              class="theme-swatch-btn w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-left transition cursor-pointer"
              style="min-height:58px;">
        <span class="w-9 h-9 rounded-lg border border-slate-400/35 flex flex-col items-center justify-center text-sm shrink-0 overflow-hidden shadow-inner"
              style="background:linear-gradient(135deg, ${th.bg} 55%, ${th.card} 55%); color:${th.fg};">${th.icon}</span>
        <div class="flex-1 min-w-0 flex flex-col justify-center gap-1">
          <div class="text-xs font-bold truncate leading-tight">${label}</div>
          <div class="flex items-center gap-1">${dotsHtml}</div>
        </div>
      </button>
    `;
  };

  grid.innerHTML = groups.map(g => `
    <div class="flex flex-col gap-1.5">
      <div class="text-[11px] font-extrabold opacity-65 px-0.5">${g.label}</div>
      <div class="theme-swatch-row">${g.items.map(renderCard).join('')}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.theme-swatch-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      state.options.theme = btn.dataset.themeId;
      persistData();
      applyTheme();
      e.target.blur();
    });
  });
}

const CUSTOM_CSS_VAR_KEYS = [
  '--bg-page', '--bg-surface', '--bg-surface-alt', '--bg-drawer', '--bg-handle',
  '--border-subtle', '--border-strong', '--text-main', '--text-muted', '--text-done',
  '--prompt-card-bg', '--prompt-word-bg', '--prompt-word-active', '--prompt-word-border',
  '--palm-stroke', '--finger-stroke', '--tip-dot-fill'
];

function updateCustomThemeContrastUI() {
  const ct = state.options.customTheme || defaultSavedData.options.customTheme;
  const bgIn = document.getElementById('custom-color-bg');
  const cardIn = document.getElementById('custom-color-card');
  const fgIn = document.getElementById('custom-color-fg');
  const accIn = document.getElementById('custom-color-accent');
  if (bgIn) bgIn.value = ct.bg;
  if (cardIn) cardIn.value = ct.card;
  if (fgIn) fgIn.value = ct.fg;
  if (accIn) accIn.value = ct.accent;

  const badge = document.getElementById('custom-contrast-badge');
  if (badge) {
    const ratio = getContrastRatio(ct.card, ct.fg);
    const grade = ratio >= 7 ? 'WCAG AAA ✅' : ratio >= 4.5 ? 'WCAG AA ✅' : '⚠ Low';
    badge.textContent = t('contrastLabel').replace('{r}', ratio.toFixed(1)).replace('{grade}', grade);
    badge.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ' + (
      ratio >= 7
        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
        : ratio >= 4.5
          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
    );
  }
}

function applyTheme() {
  const isCustom = state.options.theme === 'custom';
  const currentId = isCustom
    ? 'custom'
    : (THEMES.some(th => th.id === state.options.theme) ? state.options.theme : 'light');
  const htmlEl = document.documentElement;
  THEMES.forEach(th => {
    if (th.id !== 'light') htmlEl.classList.remove(`theme-${th.id}`);
  });
  CUSTOM_CSS_VAR_KEYS.forEach(k => htmlEl.style.removeProperty(k));

  if (currentId === 'custom') {
    const ct = state.options.customTheme || defaultSavedData.options.customTheme;
    const fgRgb = hexToRgb(ct.fg);
    const accRgb = hexToRgb(ct.accent);
    const cardRgb = hexToRgb(ct.card);
    htmlEl.style.setProperty('--bg-page', ct.bg);
    htmlEl.style.setProperty('--bg-surface', ct.card);
    htmlEl.style.setProperty('--bg-surface-alt', ct.bg);
    htmlEl.style.setProperty('--bg-drawer', `rgba(${cardRgb.r},${cardRgb.g},${cardRgb.b},0.96)`);
    htmlEl.style.setProperty('--bg-handle', `rgba(${cardRgb.r},${cardRgb.g},${cardRgb.b},0.92)`);
    htmlEl.style.setProperty('--border-subtle', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.22)`);
    htmlEl.style.setProperty('--border-strong', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.45)`);
    htmlEl.style.setProperty('--text-main', ct.fg);
    htmlEl.style.setProperty('--text-muted', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.72)`);
    htmlEl.style.setProperty('--text-done', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.35)`);
    htmlEl.style.setProperty('--prompt-card-bg', ct.card);
    htmlEl.style.setProperty('--prompt-word-bg', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.06)`);
    htmlEl.style.setProperty('--prompt-word-active', `rgba(${accRgb.r},${accRgb.g},${accRgb.b},0.26)`);
    htmlEl.style.setProperty('--prompt-word-border', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.26)`);
    htmlEl.style.setProperty('--palm-stroke', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.48)`);
    htmlEl.style.setProperty('--finger-stroke', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.52)`);
    htmlEl.style.setProperty('--tip-dot-fill', `rgba(${fgRgb.r},${fgRgb.g},${fgRgb.b},0.65)`);
  } else if (currentId !== 'light') {
    htmlEl.classList.add(`theme-${currentId}`);
  }

  document.querySelectorAll('.theme-swatch-btn').forEach(btn => {
    const active = btn.dataset.themeId === currentId;
    btn.classList.toggle('border-sky-500', active);
    btn.classList.toggle('ring-2', active);
    btn.classList.toggle('ring-sky-500/40', active);
    btn.classList.toggle('border-slate-400/25', !active);
  });

  updateCustomThemeContrastUI();
  syncFingerPrefsUI();
  updateUI();
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function syncFullscreenButton() {
  const isFs = !!document.fullscreenElement;
  document.body.classList.toggle('is-fullscreen', isFs);
  const label = document.getElementById('btn-fullscreen-label') || document.getElementById('btn-fullscreen');
  if (label) {
    const txt = isFs ? t('fullscreenExit') : t('fullscreenEnter');
    label.textContent = typeof stripUiEmoji === 'function' ? stripUiEmoji(txt) : txt;
  }
  restoreDrawer();
  syncRow1QuickActions();
  const relayout = () => {
    fitKeyboardToStage();
    buildFloatingHandsSVG();
    fitPromptToSingleLine();
    updateUI();
  };
  requestAnimationFrame(relayout);
  setTimeout(relayout, 120);
  setTimeout(relayout, 320);
}

// 僅一般導覽可以續打。作業、特訓、重置等直接呼叫 switchTab 時仍會產生新題。
let pausedPractice = null;
function navigateTab(tabName) {
  if (tabName === state.tab) return;
  const layout = getActiveLayout();
  const variant = getActiveKbVariant(layout);
  if (tabName === 'options' || tabName === 'reports') {
    if (state.tab !== 'options' && state.tab !== 'reports') {
      pausedPractice = {tab:state.tab, options:state.options, layout, variant};
    }
    switchTab(tabName);
    return;
  }
  const prev = pausedPractice;
  const resume = prev?.tab === tabName && prev.options === state.options &&
    prev.layout === layout && prev.variant === variant && state.flatTargets.length > 0;
  switchTab(tabName, null, resume);
  rememberPractice(tabName);
}

function switchTab(tabName, firstLine = null, resume = false) {
  state.tab = tabName;
  if (tabName === 'reports' || tabName === 'options') {
    syncPracticeClock();
    setDrawerOpen(true);
  }
  syncRow1QuickActions();

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    const isIconBtn = btn.dataset.tab === 'options';
    const base = isIconBtn
      ? 'nav-btn px-2 py-1 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1'
      : 'nav-btn px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold transition-colors';
    btn.className = active
      ? `${base} bg-sky-600 text-white`
      : `${base} opacity-75 hover:opacity-100 hover:bg-slate-400/15`;
  });

  const vPractice = document.getElementById('view-practice');
  const vReports = document.getElementById('view-reports');
  const vOptions = document.getElementById('view-options');
  const optBackdrop = document.getElementById('options-backdrop');

  const isPractice = practiceTabs.includes(tabName);
  const isOptions = tabName === 'options';
  if (isPractice) {
    state.lastPracticeTab = tabName;
    pausedPractice = null;
    if (vPractice.classList.contains('hidden')) restoreDrawer();
  }
  // 設定已改為右側滑出抽屜：開啟設定時保留主練習台可見，不把練習畫面藏起來
  vPractice.classList.toggle('hidden', tabName === 'reports');
  vReports.classList.toggle('hidden', tabName !== 'reports');
  vReports.classList.toggle('flex', tabName === 'reports');
  vOptions.classList.toggle('hidden', !isOptions);
  vOptions.classList.toggle('flex', isOptions);
  if (optBackdrop) optBackdrop.classList.toggle('hidden', !isOptions);

  if (resume) {
    syncPracticeClock();
    renderPrompt();
    updateUI();
    requestAnimationFrame(() => {
      fitKeyboardToStage();
      buildFloatingHandsSVG();
      fitPromptToSingleLine();
      updateKeyboardVisuals();
    });
    return;
  }

  if (tabName === 'lessons') {
    if (!state.activeHomework) state.articleData = null;
    document.getElementById('phrase-gloss-line')?.classList.add('hidden');
    state.currentDrill = 1;
    generateLessonDrill();
    requestAnimationFrame(() => {
      buildFloatingHandsSVG();
      updateUI();
    });
  } else if (tabName === 'words') {
    if (!state.activeHomework) state.articleData = null;
    document.getElementById('phrase-gloss-line')?.classList.add('hidden');
    state.currentDrill = 1;
    generateWordsDrill(firstLine);
    requestAnimationFrame(() => {
      buildFloatingHandsSVG();
      updateUI();
    });
  } else if (tabName === 'phrases') {
    state.currentDrill = 1;
    loadTravelPhrase(false, false);
    requestAnimationFrame(() => {
      buildFloatingHandsSVG();
      updateUI();
    });
  } else if (tabName === 'reports') {
    renderReports();
    updateUI();
  } else {
    updateUI();
  }
}

function syncOptionsUI() {
  document.getElementById('toggle-sound').checked = state.options.sound;
  document.getElementById('opt-sound').checked = state.options.sound;
  const sMode = state.options.soundMode || 'zhuyin';
  const oModeEl = document.getElementById('opt-sound-mode');
  if (oModeEl) oModeEl.value = sMode;

  document.getElementById('toggle-en-legends').checked = state.options.enLegends;
  document.getElementById('opt-en-legends').checked = state.options.enLegends;

  const gPref = state.options.glossLang || 'auto';
  const wGloss = document.getElementById('words-gloss-select');
  const oGloss = document.getElementById('opt-gloss-select');
  if (wGloss) wGloss.value = gPref;
  if (oGloss) oGloss.value = gPref;

  document.getElementById('toggle-hands').checked = state.options.showHands;
  document.getElementById('opt-hands').checked = state.options.showHands;

  document.getElementById('opt-strict').checked = state.options.strictMode;
  document.getElementById('opt-unlock-all').checked = state.options.unlockAll;

  document.getElementById('toggle-projector').checked = state.options.projector;
  document.body.classList.toggle('projector-mode', state.options.projector);

  const oGam = document.getElementById('opt-gamification');
  if (oGam) oGam.checked = !!state.options.gamification;
  renderGamifyPluginsUI();

  syncFingerPrefsUI();
}

function setKeyFingerPreference(code, chosenZone) {
  if (!CODE_TO_KEY[code]) return;
  if (chosenZone === CODE_TO_KEY[code].zone) {
    delete state.options.fingerOverrides[code];
  } else {
    state.options.fingerOverrides[code] = chosenZone;
  }
  persistData();
  syncFingerPrefsUI();
  updateUI();
}

function syncFingerPrefsUI() {
  if (typeof renderActiveFingersStrip === 'function') renderActiveFingersStrip();
  const allQuick = [...FINGER_QUICK_GROUPS.common, ...FINGER_QUICK_GROUPS.largeHand];
  allQuick.forEach(item => {
    const sel = document.getElementById(`fp-${item.code}`);
    if (!sel) return;
    const eff = getEffectiveKeyInfo(item.code, state.options.fingerOverrides);
    // 若使用者從迷你鍵盤選了非快速清單內的第 3 種手指，動態顯示該選項
    let extraOpt = sel.querySelector('option[data-extra="1"]');
    const inPresetChoices = item.choices.some(c => c.zone === eff.zone);
    if (!inPresetChoices) {
      if (!extraOpt) {
        extraOpt = document.createElement('option');
        extraOpt.dataset.extra = '1';
        sel.appendChild(extraOpt);
      }
      extraOpt.value = eff.zone;
      extraOpt.textContent = `${getFingerNameLocalized(eff.zone)}${t('optFingerCustomTag')}`;
    } else if (extraOpt) {
      extraOpt.remove();
    }
    sel.value = eff.zone;
  });

  // 更新迷你鍵盤配色、已自訂標記與自訂數量
  const palette = getActiveKeyboardPalette();
  const customCodes = Object.keys(state.options.fingerOverrides || {});
  const countEl = document.getElementById('mini-kb-custom-count');
  if (countEl) {
    countEl.textContent = customCodes.length > 0
      ? t('optFingerMiniCustomCnt').replace('{n}', customCodes.length)
      : t('optFingerMiniAllStd');
  }

  const activeMiniKeys = [
    ...((typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(getActiveLayout()).flat() : KEY_ROWS.flat()),
    ...((typeof FUNC_KEYS !== 'undefined') ? Object.values(FUNC_KEYS) : [])
  ];
  activeMiniKeys.forEach(k => {
    const btn = document.getElementById(`mini-key-${k.code}`);
    if (!btn) return;
    const eff = getEffectiveKeyInfo(k.code, state.options.fingerOverrides);
    const st = palette[eff.zone] || palette.lp;
    const isCustom = !!state.options.fingerOverrides[k.code];
    const isSelected = state.selectedMiniKeyCode === k.code;

    btn.style.backgroundColor = st.bg;
    btn.style.borderColor = isSelected ? '#0284c7' : st.border;
    btn.style.color = st.text;
    btn.style.boxShadow = isSelected ? '0 0 0 2px #0284c7' : 'none';

    const dot = btn.querySelector('.mini-custom-dot');
    if (dot) dot.classList.toggle('hidden', !isCustom);
    const enEl = btn.querySelector('.mini-key-en');
    if (enEl) enEl.style.display = state.options.enLegends ? '' : 'none';
    if (k.code === 'Space') {
      const spEl = btn.querySelector('.mini-space-label');
      if (spEl) spEl.textContent = t('spaceLabelEn') || 'SPACE';
    }
  });

  renderMiniKeyPicker();
}

function renderMiniKeyPicker() {
  const labelEl = document.getElementById('mini-kb-selected-label');
  const btnsEl = document.getElementById('mini-kb-finger-btns');
  const resetBtn = document.getElementById('btn-mini-reset-key');
  if (!labelEl || !btnsEl || !resetBtn) return;

  const code = state.selectedMiniKeyCode;
  if (!code || !CODE_TO_KEY[code]) {
    labelEl.textContent = t('optFingerMiniPrompt');
    btnsEl.classList.add('hidden');
    btnsEl.classList.remove('flex');
    resetBtn.classList.add('hidden');
    return;
  }

  const base = CODE_TO_KEY[code];
  const eff = getEffectiveKeyInfo(code, state.options.fingerOverrides);
  const activeLayout = getActiveLayout();
  const primarySym = getKeyPrimarySymbol(code, activeLayout);
  const keyTitle = code === 'Space'
    ? (activeLayout === 'zhuyin' ? t('spaceLabelZhFull') : 'SPACE')
    : base.isFunc
      ? base.label
      : (isLatinLayout(activeLayout) || primarySym === base.en ? primarySym : `${primarySym} (${base.en})`);
  const isCustom = eff.zone !== base.zone;

  labelEl.innerHTML = `${t('optFingerCurrent')}<span class="text-sky-600">${keyTitle}</span>　→　${t('optFingerAssign')}<span>${getFingerNameLocalized(eff.zone)}</span>${isCustom ? ` <span class="text-amber-600">${t('optFingerCustomTag')}</span>` : ` <span class="opacity-60">${t('optFingerStdTag')}</span>`}`;
  resetBtn.classList.toggle('hidden', !isCustom);

  const zones = code === 'Space'
    ? ['thumb', 'lthumb', 'rthumb']
    : ALL_FINGER_CHOICES;

  btnsEl.classList.remove('hidden');
  btnsEl.classList.add('flex');
  btnsEl.innerHTML = zones.map(z => {
    const active = eff.zone === z;
    const isStd = base.zone === z;
    const acc = ZONE_ACCENT[z] || ZONE_ACCENT.lp;
    const cls = active
      ? 'px-2.5 py-1 rounded-lg font-bold text-white shadow-sm transition'
      : 'px-2.5 py-1 rounded-lg border border-slate-400/30 hover:border-sky-500 font-medium transition';
    const style = active ? `background:${acc.stroke};` : '';
    return `<button type="button" data-pick-zone="${z}" class="${cls}" style="${style}">${getFingerNameLocalized(z)}${isStd ? t('optFingerStdTag') : ''}</button>`;
  }).join('');

  btnsEl.querySelectorAll('button[data-pick-zone]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      setKeyFingerPreference(code, btn.dataset.pickZone);
      e.target.blur();
    });
  });
}

function buildFingerPrefsUI() {
  const activeLayout = getActiveLayout();
  const isLatin = isLatinLayout(activeLayout);
  const renderQuickGroup = (containerId, items) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map(item => {
      const base = CODE_TO_KEY[item.code];
      const sym = getKeyPrimarySymbol(item.code, activeLayout);
      const lbl = item.code === 'Space'
        ? (activeLayout === 'zhuyin' ? item.label : 'SPACE')
        : (isLatin || sym === base.en ? sym : `${sym} (${base.en})`);
      return `
      <label class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-400/20 text-xs">
        <span class="font-bold font-mono-zh shrink-0">${lbl}</span>
        <select id="fp-${item.code}" data-code="${item.code}" class="finger-pref-select text-xs font-medium rounded-lg px-2 py-1 border border-slate-400/30 bg-transparent focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer">
          ${item.choices.map(c => `<option value="${c.zone}">${getFingerNameLocalized(c.zone)}${c.zone === base.zone ? t('optFingerStdTag') : ''}</option>`).join('')}
        </select>
      </label>
    `;
    }).join('');

    el.querySelectorAll('.finger-pref-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        setKeyFingerPreference(e.target.dataset.code, e.target.value);
        e.target.blur();
      });
    });
  };

  renderQuickGroup('finger-prefs-common', FINGER_QUICK_GROUPS.common);
  renderQuickGroup('finger-prefs-large', FINGER_QUICK_GROUPS.largeHand);

  // 建立互動迷你鍵盤（依目前鍵盤動態呈現字元鍵＋左右 Shift / Backspace / Enter 功能鍵，全部皆可自訂慣用手指）
  const miniKb = document.getElementById('mini-keyboard');
  if (miniKb) {
    const offsets = ['pl-0', 'pl-4', 'pl-6', 'pl-0', 'w-full justify-center'];
    miniKb.innerHTML = '';
    const activeMiniRows = (typeof getKeyRowsForLayout === 'function') ? getKeyRowsForLayout(activeLayout) : KEY_ROWS;
    const makeMiniFuncBtn = (fCode, shortTop, shortSub, widthCls) => {
      const fk = (typeof FUNC_KEYS !== 'undefined') ? FUNC_KEYS[fCode] : null;
      if (!fk) return null;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `mini-key-${fCode}`;
      btn.title = fk.label;
      btn.className = 'relative h-8 rounded-md border flex flex-col items-center justify-center leading-none transition cursor-pointer shrink-0';
      btn.style.width = '48px';
      btn.innerHTML = `<span class="text-[10px] font-bold">${shortTop}</span><span class="font-mono opacity-75 mt-0.5" style="font-size:8px">${shortSub}</span><span class="mini-custom-dot hidden absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500"></span>`;
      btn.addEventListener('click', (e) => {
        state.selectedMiniKeyCode = fCode;
        syncFingerPrefsUI();
        e.target.blur();
      });
      return btn;
    };
    activeMiniRows.forEach((row, rIdx) => {
      const rEl = document.createElement('div');
      rEl.className = `flex items-center gap-1 ${offsets[rIdx]}`;
      if (rIdx === 3) {
        const lsBtn = makeMiniFuncBtn('ShiftLeft', '⇧', 'SHIFT', 'w-12');
        if (lsBtn) rEl.appendChild(lsBtn);
      }
      row.forEach(k => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `mini-key-${k.code}`;
        const sym = getKeyPrimarySymbol(k.code, activeLayout);
        const showSubEn = !isLatin && sym !== k.en;
        btn.title = k.wide ? 'SPACE' : (showSubEn ? `${sym} (${k.en})` : sym);
        btn.className = k.wide
          ? 'relative h-7 w-44 rounded-md border text-[11px] font-bold flex items-center justify-center transition cursor-pointer'
          : 'relative h-8 w-9 rounded-md border flex flex-col items-center justify-center leading-none transition cursor-pointer';
        btn.innerHTML = k.wide
          ? `<span class="mini-space-label">SPACE</span><span class="mini-custom-dot hidden absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500"></span>`
          : showSubEn
            ? `<span class="text-xs font-bold">${sym}</span><span class="mini-key-en text-[9px] font-mono opacity-60">${k.en}</span><span class="mini-custom-dot hidden absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500"></span>`
            : `<span class="text-xs font-bold font-mono">${sym}</span><span class="mini-custom-dot hidden absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500"></span>`;
        btn.addEventListener('click', (e) => {
          state.selectedMiniKeyCode = k.code;
          syncFingerPrefsUI();
          e.target.blur();
        });
        rEl.appendChild(btn);
      });
      if (rIdx === 0) {
        const bsBtn = makeMiniFuncBtn('Backspace', '⌫', 'BACK', 'w-12');
        if (bsBtn) rEl.appendChild(bsBtn);
      } else if (rIdx === 2) {
        const entBtn = makeMiniFuncBtn('Enter', '↵', 'ENTER', 'w-12');
        if (entBtn) rEl.appendChild(entBtn);
      } else if (rIdx === 3) {
        const rsBtn = makeMiniFuncBtn('ShiftRight', '⇧', 'SHIFT', 'w-12');
        if (rsBtn) rEl.appendChild(rsBtn);
      }
      miniKb.appendChild(rEl);
    });
  }

  document.getElementById('btn-mini-reset-key')?.addEventListener('click', (e) => {
    if (state.selectedMiniKeyCode) {
      setKeyFingerPreference(state.selectedMiniKeyCode, CODE_TO_KEY[state.selectedMiniKeyCode].zone);
    }
    e.target.blur();
  });

  document.getElementById('btn-preset-standard')?.addEventListener('click', (e) => {
    state.options.fingerOverrides = {};
    state.options.disabledFingers = [];
    persistData();
    syncFingerPrefsUI();
    updateUI();
    e.target.blur();
  });

  // 俄文／越南文／法文／德文：本國標準 ⇄ 外國人友善模式切換按鈕
  document.getElementById('btn-kb-variant')?.addEventListener('click', (e) => {
    const layout = getActiveLayout();
    const cfg = (typeof KB_VARIANT_CONFIG !== 'undefined') ? KB_VARIANT_CONFIG[layout] : null;
    if (!cfg) return;
    const curId = (typeof getActiveKbVariant === 'function') ? getActiveKbVariant(layout) : cfg.defaultId;
    const curIdx = cfg.options.findIndex(o => o.id === curId);
    const nextOpt = cfg.options[(curIdx + 1) % cfg.options.length];
    if (!state.options.kbVariantByLayout) state.options.kbVariantByLayout = {};
    state.options.kbVariantByLayout[layout] = nextOpt.id;
    setActiveKbVariant(layout, nextOpt.id);
    persistData();

    const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
    if (gPack) {
      const deckId = (state.options.globalDeckByLayout && state.options.globalDeckByLayout[layout])
        || (gPack.decks[0] && gPack.decks[0].id);
      if (deckId) selectGlobalDeck(layout, deckId);
      restoreSavedCustomDeckForLayout(layout);
    }

    buildKeyboardDOM(layout);
    buildFingerPrefsUI();
    state.prevWordLines = [];
    if (state.activeHomework && state.activeHomework.md === 'article' && typeof buildArticleTypingData === 'function') {
      const art = buildArticleTypingData(state.activeHomework.tx, layout, state.options.jaRomajiStyle || 'hepburn');
      state.articleTokens = art.tokens;
      state.flatTargets = art.targets;
      state.cursor = 0;
      renderPrompt();
    } else if (state.tab === 'lessons') {
      generateLessonDrill();
    } else if (state.tab === 'words') {
      generateWordsDrill();
    }
    updateUI();
    if (document.body.classList.contains('is-fullscreen')) {
      requestAnimationFrame(() => fitKeyboardToStage());
    }
    e.target.blur();
  });
}

function getLocalizedLessonTitle(l) {
  const uiLang = state.options.uiLang || 'zh-TW';
  const gPack = (typeof getGlobalPackByUiLang === 'function') ? getGlobalPackByUiLang(uiLang) : null;
  if (gPack && gPack.layoutId === getActiveLayout() && l.titleLocal) return l.titleLocal;
  if (uiLang === 'es' && l.titleEs) return l.titleEs;
  if (uiLang === 'ko' && l.titleKo) return l.titleKo;
  if (uiLang === 'ja' && l.titleJa) return l.titleJa;
  if (uiLang === 'en' && l.titleEn) return l.titleEn;
  if (uiLang !== 'zh-TW' && l.titleEn) return l.titleEn;
  return l.title;
}

function getDisplayProfileName(prof) {
  if (!prof) return t('defaultUserName');
  if (prof.id === 'user_default' && (!prof.name || prof.name === '預設使用者')) {
    return t('defaultUserName');
  }
  return prof.name;
}

function populateLessonSelect() {
  const select = document.getElementById('lesson-select');
  if (!select) return;
  const layout = getActiveLayout();
  const list = getLessonsForLayout(layout);
  const gStars = (state.options.gamification && getGamifyData().lessonStars?.[layout]) || {};
  select.innerHTML = list
    .map(l => {
      const stars = gStars[l.id] ? `${'⭐'.repeat(gStars[l.id])} ` : '';
      return `<option value="${l.id}">${stars}${getLocalizedLessonTitle(l)}</option>`;
    })
    .join('');
  select.value = String(state.currentLesson);
}

function populateDeckSelects() {
  const deckLabel = (prefix, d) => {
    const key = prefix + d.id;
    const tr = t(key);
    return (tr && tr !== key) ? tr : (d.label || d.id);
  };
  const coreOpt = typeof WORLD_CORE_DECK_ID !== 'undefined'
    ? `<option value="${WORLD_CORE_DECK_ID}">${t('worldCoreDeck')}</option>`
    : '';
  const zhDeckSel = document.getElementById('zh-deck-select');
  if (zhDeckSel && typeof ZH_DECKS_META !== 'undefined') {
    zhDeckSel.innerHTML = coreOpt + ZH_DECKS_META
      .map(d => `<option value="${d.id}">${deckLabel('zhDeck_', d)}</option>`)
      .join('');
    zhDeckSel.value = state.options.zhDeckId || 'tbcl_3000';
  }
  const enDeckSel = document.getElementById('en-deck-select');
  if (enDeckSel && typeof EN_DECKS_META !== 'undefined') {
    enDeckSel.innerHTML = coreOpt + EN_DECKS_META
      .map(d => `<option value="${d.id}">${deckLabel('enDeck_', d)}</option>`)
      .join('');
    enDeckSel.value = state.options.enDeckId || 'tw_junior';
  }
  const jaDeckSel = document.getElementById('ja-deck-select');
  if (jaDeckSel && typeof JA_DECKS_META !== 'undefined') {
    jaDeckSel.innerHTML = coreOpt + JA_DECKS_META
      .map(d => `<option value="${d.id}">${deckLabel('jaDeck_', d)}</option>`)
      .join('');
    jaDeckSel.value = state.options.jaDeckId || 'ja_kana_basic';
  }
  const jaStyleSel = document.getElementById('ja-romaji-style-select');
  if (jaStyleSel) {
    jaStyleSel.value = state.options.jaRomajiStyle || 'hepburn';
  }
  const koDeckSel = document.getElementById('ko-deck-select');
  if (koDeckSel && typeof KO_DECKS_META !== 'undefined') {
    koDeckSel.innerHTML = coreOpt + KO_DECKS_META
      .map(d => `<option value="${d.id}">${deckLabel('koDeck_', d)}</option>`)
      .join('');
    koDeckSel.value = state.options.koDeckId || 'ko_basic';
  }
  const esDeckSel = document.getElementById('es-deck-select');
  if (esDeckSel && typeof ES_DECKS_META !== 'undefined') {
    esDeckSel.innerHTML = coreOpt + ES_DECKS_META
      .map(d => `<option value="${d.id}">${deckLabel('esDeck_', d)}</option>`)
      .join('');
    esDeckSel.value = state.options.esDeckId || 'es_basic';
  }
}

function getDefaultLayoutForUiLang(langId) {
  if (langId === 'zh-TW') return 'zhuyin';
  if (langId === 'en') return 'en_qwerty';
  if (langId === 'ja') return 'ja_romaji';
  if (langId === 'ko') return 'ko_2set';
  if (langId === 'es') return 'es_qwerty';
  const gPack = (typeof getGlobalPackByUiLang === 'function') ? getGlobalPackByUiLang(langId) : null;
  return gPack ? gPack.layoutId : 'en_qwerty';
}

let urlOnlyLangs = null;

function getDefaultBilingualLangs() {
  const detected = detectInitialLocaleOptions();
  return [...new Set([detected.uiLang || 'en', 'en'])];
}

function getVisibleLangSet() {
  let list = null;
  if (Array.isArray(urlOnlyLangs) && urlOnlyLangs.length > 0) {
    list = urlOnlyLangs;
  } else if (Array.isArray(state.options.visibleLangs) && state.options.visibleLangs.length > 0) {
    list = state.options.visibleLangs;
  } else if (state.options.allLangsUnlocked === true) {
    return null; // 已解鎖：顯示全部 18 語介面與 17 國鍵盤
  } else {
    // 預設精簡雙語模式：僅顯示偵測到的使用者語系 ＋ 永遠保留的英語
    list = getDefaultBilingualLangs();
  }
  const set = new Set(list);
  // 永遠保留目前使用中的介面語言與練習鍵盤語言，避免把自己鎖在外面（也相容 ?lang=&kb= 與作業連結）
  set.add(state.options.uiLang || 'zh-TW');
  set.add(getLayoutNativeLang(getActiveLayout()));
  return set;
}

function getVisibleUiLanguages() {
  if (typeof UI_LANGUAGES === 'undefined') return [];
  const set = getVisibleLangSet();
  if (!set) return UI_LANGUAGES;
  return UI_LANGUAGES.filter(u => set.has(u.id));
}

function getVisibleKeyboardLayouts() {
  if (typeof KEYBOARD_LAYOUTS === 'undefined') return [];
  const set = getVisibleLangSet();
  if (!set) return KEYBOARD_LAYOUTS;
  return KEYBOARD_LAYOUTS.filter(k => set.has(getLayoutNativeLang(k.id)));
}

function renderVisibleLangsPicker() {
  const grid = document.getElementById('opt-visible-langs-grid');
  const countEl = document.getElementById('opt-visible-langs-count');
  if (!grid || typeof UI_LANGUAGES === 'undefined') return;

  const activeUi = state.options.uiLang || 'zh-TW';
  const activeKbLang = getLayoutNativeLang(getActiveLayout());
  const set = getVisibleLangSet();
  const visibleCount = set ? UI_LANGUAGES.filter(u => set.has(u.id)).length : UI_LANGUAGES.length;
  if (countEl) countEl.textContent = `${visibleCount} / ${UI_LANGUAGES.length}`;

  grid.innerHTML = UI_LANGUAGES.map(u => {
    const isChecked = !set || set.has(u.id);
    const isOnlyOne = isChecked && visibleCount <= 1;
    const cls = isChecked
      ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-600 text-white shadow-sm transition cursor-pointer'
      : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border border-slate-400/35 opacity-55 hover:opacity-90 transition cursor-pointer';
    return `<button type="button" lang="${u.id}" dir="ltr" data-vis-lang="${u.id}" class="${cls}" ${isOnlyOne ? 'title="At least 1 language must remain"' : ''}><span>${u.flag}</span><span>${u.label}</span>${isChecked ? '<span class="text-[10px]">✓</span>' : ''}</button>`;
  }).join('');

  grid.querySelectorAll('button[data-vis-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.dataset.visLang;
      const curSet = getVisibleLangSet() || new Set(UI_LANGUAGES.map(u => u.id));
      if (curSet.has(id)) {
        if (curSet.size <= 1) return; // 至少保留 1 個語言
        curSet.delete(id);
        const remaining = [...curSet];
        const fallbackLang = remaining.includes(activeUi) ? activeUi : remaining[0];
        if (id === activeUi) {
          chooseUiLanguage(remaining[0]);
        }
        if (id === activeKbLang) {
          linkedKeyboards.delete(state.options);
          state.options.keyboardLayout = getDefaultLayoutForUiLang(fallbackLang);
          if (typeof buildKeyboardDOM === 'function') buildKeyboardDOM(state.options.keyboardLayout);
        }
      } else {
        curSet.add(id);
      }
      if (curSet.size >= UI_LANGUAGES.length) {
        state.options.allLangsUnlocked = true;
        state.options.visibleLangs = [];
      } else {
        state.options.allLangsUnlocked = false;
        state.options.visibleLangs = [...curSet];
      }
      persistData();
      applyUiLanguage();
      if (typeof buildFingerPrefsUI === 'function') buildFingerPrefsUI();
      e.target.blur();
    });
  });
}

function renderLangKeyboardWalls() {
  const lang = state.options.uiLang || 'zh-TW';
  const layout = getActiveLayout();

  const renderUiPills = (containerId) => {
    const el = document.getElementById(containerId);
    if (!el || typeof UI_LANGUAGES === 'undefined') return;
    const list = [{id:'auto', flag:'🌐', label:t('autoDetect')}, ...getVisibleUiLanguages()];
    el.innerHTML = list.map(item => {
      const active = item.id === lang;
      const sizeCls = 'px-3 py-1 text-xs gap-1';
      const flagCls = 'text-sm leading-none';
      const cls = active
        ? `inline-flex items-center ${sizeCls} rounded-full font-bold bg-sky-600 text-white shadow-sm transition cursor-pointer`
        : `inline-flex items-center ${sizeCls} rounded-full font-bold border border-slate-400/35 hover:border-sky-500 transition cursor-pointer`;
      return `<button type="button" lang="${item.id === 'auto' ? lang : item.id}" dir="ltr" data-ui-lang="${item.id}" class="${cls}"><span class="${flagCls}">${item.flag}</span><span>${item.label}</span></button>`;
    }).join('');
    el.querySelectorAll('button[data-ui-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const nextLang = btn.dataset.uiLang;
        chooseUiLanguage(nextLang);
        persistData();
        applyUiLanguage();
        e.target.blur();
      });
    });
  };

  const renderKbPills = (containerId) => {
    const el = document.getElementById(containerId);
    if (!el || typeof KEYBOARD_LAYOUTS === 'undefined') return;
    el.innerHTML = getVisibleKeyboardLayouts().map(item => {
      const active = item.id === layout;
      const cls = active
        ? 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-sm transition cursor-pointer'
        : 'px-3 py-1 rounded-full text-xs font-bold border border-slate-400/30 hover:border-emerald-500 transition cursor-pointer';
      return `<button type="button" data-kb-layout="${item.id}" class="${cls}">${item.flag} ${item.nativeLabel}</button>`;
    }).join('');
    el.querySelectorAll('button[data-kb-layout]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        switchKeyboardLayout(btn.dataset.kbLayout);
        e.target.blur();
      });
    });
  };

  // 歡迎頁語言選單同樣跟隨精簡雙語／解鎖狀態，避免新手被 18 種語言嚇退。
  const select = document.getElementById('ob-language');
  if (select) {
    const visList = getVisibleUiLanguages();
    select.innerHTML = '';
    for (const item of visList) {
      const option = new Option(item.flag + ' ' + item.label, item.id);
      option.lang = item.id;
      select.add(option);
    }
    const autoOpt = new Option('🌐 ' + t('autoDetect'), 'auto');
    select.add(autoOpt);
    select.value = visList.some(u => u.id === lang) ? lang : 'auto';
    select.setAttribute('aria-label', t('hudLangPrefix'));
  }
  renderUiPills('pop-uilang-pills');
  renderKbPills('pop-keyboard-pills');
  const popCompactBtn = document.getElementById('btn-pop-compact-toggle');
  const popCopyLinkBtn = document.getElementById('btn-pop-copy-compact-link');
  const isFiltered = !!getVisibleLangSet();
  if (popCompactBtn) {
    popCompactBtn.textContent = isFiltered ? t('visibleLangsAllBtn') : t('visibleLangsCurrentBtn');
  }
  if (popCopyLinkBtn) {
    const showCopyLink = Boolean(state.options.allLangsUnlocked || (Array.isArray(state.options.visibleLangs) && state.options.visibleLangs.length > 0) || (Array.isArray(urlOnlyLangs) && urlOnlyLangs.length > 0));
    popCopyLinkBtn.classList.toggle('hidden', !showCopyLink);
  }
  renderVisibleLangsPicker();
}

function getLayoutNativeLang(layout) {
  if (layout === 'zhuyin') return 'zh-TW';
  if (layout === 'en_qwerty') return 'en';
  if (layout === 'ja_romaji') return 'ja';
  if (layout === 'ko_2set') return 'ko';
  if (layout === 'es_qwerty') return 'es';
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  return gPack ? gPack.uiLang : 'en';
}

function getEffectiveGlossLang() {
  const kbLang = getLayoutNativeLang(getActiveLayout());
  const pref = state.options.glossLang || 'auto';
  if (pref === 'off') return 'off';
  if (pref !== 'auto') {
    // 禁止出現「打 A 語言鍵盤卻顯示 A 語言釋義」的重複無謂畫面
    return pref === kbLang ? 'off' : pref;
  }
  const uiLang = state.options.uiLang || 'zh-TW';
  // 同語言預設關閉；跨語言預設顯示介面語言
  return kbLang === uiLang || uiLang === 'bn' ? 'off' : uiLang;
}

function getWordDisplayGloss(wItem, curLayout) {
  const targetLang = getEffectiveGlossLang();
  if (targetLang === 'off') return '';

  const kbLang = getLayoutNativeLang(curLayout);

  // 自訂匯入詞庫若使用者有自寫釋義，優先原樣顯示
  const curDeckId = curLayout === 'zhuyin' ? state.options.zhDeckId
    : curLayout === 'en_qwerty' ? state.options.enDeckId
    : curLayout === 'ja_romaji' ? state.options.jaDeckId
    : curLayout === 'ko_2set' ? state.options.koDeckId
    : curLayout === 'es_qwerty' ? state.options.esDeckId
    : (state.options.globalDeckByLayout && state.options.globalDeckByLayout[curLayout]);
  if (curDeckId === 'custom') {
    const customGloss = wItem.zh || wItem.en || wItem.gloss || '';
    if (customGloss) return customGloss;
  }

  // 非自訂詞庫絕不顯示與目前鍵盤相同的語言釋義
  if (targetLang === kbLang) return '';

  // 🌍 全球生活核心 100 詞自帶 17×17 精準平行釋義表
  if (wItem && wItem.glossMap && wItem.glossMap[targetLang]) {
    const directParallel = String(wItem.glossMap[targetLang]).trim();
    if (directParallel && (!wItem.word || directParallel.toLowerCase() !== String(wItem.word).trim().toLowerCase())) {
      return directParallel;
    }
  }

  let enConcept = '';
  let directFallback = '';
  if (curLayout === 'en_qwerty') {
    enConcept = wItem.word || '';
    if (targetLang === 'zh-TW' && wItem.zh) directFallback = wItem.zh;
  } else if (curLayout === 'zhuyin' || curLayout === 'ko_2set') {
    enConcept = wItem.en || '';
  } else {
    enConcept = wItem.gloss || wItem.zh || '';
  }

  let resolved = '';
  if (typeof resolveCrossGloss === 'function') {
    resolved = resolveCrossGloss(enConcept, targetLang, directFallback) || '';
  }
  // 優雅備援：若該稀少詞彙缺少目標語言翻譯，非英文鍵盤則回退顯示英文概念
  if (!resolved && curLayout !== 'en_qwerty' && enConcept && targetLang !== kbLang) {
    resolved = enConcept;
  }
  if (!resolved) resolved = directFallback || '';

  // 若譯文與題目字完全相同（如外來同源詞 hotel / hotel、computer / computer），避免重複顯示
  if (resolved && wItem.word && resolved.trim().toLowerCase() === String(wItem.word).trim().toLowerCase()) {
    return '';
  }
  return resolved;
}

function syncDynamicLanguageAndKeyboardSelects() {
  const visKbs = getVisibleKeyboardLayouts();
  const visUis = getVisibleUiLanguages();
  const kbHtml = visKbs.map(k => `<option value="${k.id}">${k.flag} ${k.nativeLabel}</option>`).join('');
  const uiHtml = '<option value="auto">🌐 ' + t('autoDetect') + '</option>' + visUis.map(u => `<option value="${u.id}">🌐 ${u.label}</option>`).join('');
  const curKbLang = getLayoutNativeLang(getActiveLayout());
  // 釋義語言選單自動排除「目前練習鍵盤本身的語言」，並依使用者常用國家清單過濾
  const glossHtml = [
    `<option value="auto">${t('glossAuto')}</option>`,
    `<option value="off">${t('glossOff')}</option>`,
    ...visUis.filter(u => u.id !== 'bn' && u.id !== curKbLang).map(u => `<option value="${u.id}">${u.flag ? u.flag + ' ' : ''}${u.label}</option>`)
  ].join('');
  ['drawer-keyboard-select', 'opt-keyboard-select'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = kbHtml;
  });
  ['drawer-uilang-select', 'opt-uilang-select'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = uiHtml;
  });
  let gPref = state.options.glossLang || 'auto';
  if (gPref === curKbLang) gPref = 'auto';
  ['words-gloss-select', 'opt-gloss-select'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = glossHtml;
      el.value = gPref;
    }
  });
}

function applyUiLanguage() {
  const lang = state.options.uiLang || 'zh-TW';
  document.documentElement.lang = lang;
  const uiPack = (typeof getGlobalPackByUiLang === 'function') ? getGlobalPackByUiLang(lang) : null;
  document.documentElement.dir = (uiPack && uiPack.rtl) ? 'rtl' : 'ltr';

  applyStaticI18nDOM();
  syncDynamicLanguageAndKeyboardSelects();

  const kbSel2 = document.getElementById('opt-keyboard-select');
  const uiSel2 = document.getElementById('opt-uilang-select');
  const layout = getActiveLayout();
  if (kbSel2) kbSel2.value = layout;
  const selected = state.options.uiPreference === 'auto' &&
    !validUiCode(new URLSearchParams(location.search).get('lang')) ? 'auto' : lang;
  if (uiSel2) {
    uiSel2.querySelector('[value="auto"]').textContent = '🌐 ' + t('autoDetect') + ' · ' + UI_LANGUAGES.find(u => u.id === lang).label;
    uiSel2.value = selected;
  }

  const hudKbLabel = document.getElementById('hud-kb-label');
  const hudLangLabel = document.getElementById('hud-lang-label');
  const hdrKbLabel = document.getElementById('header-kb-label');
  const hdrLangLabel = document.getElementById('header-lang-label');
  const kbMeta = (typeof KEYBOARD_LAYOUTS !== 'undefined' && KEYBOARD_LAYOUTS.find(k => k.id === layout)) || { short: layout };
  const uiMeta = (typeof UI_LANGUAGES !== 'undefined' && UI_LANGUAGES.find(u => u.id === lang)) || { short: lang };
  if (hudKbLabel) hudKbLabel.textContent = kbMeta.short;
  if (hudLangLabel) hudLangLabel.textContent = uiMeta.short;
  if (hdrKbLabel) hdrKbLabel.textContent = kbMeta.short;
  if (hdrLangLabel) hdrLangLabel.textContent = uiMeta.short;
  renderLangKeyboardWalls();
  updateOnboardingUI();

  populateLessonSelect();
  populateDeckSelects();
  buildThemeSwatchesUI();
  buildFingerPrefsUI();
  syncFingerPrefsUI();
  syncAccountUI();
  if (state.tab === 'reports') renderReports();
  if (state.tab === 'words') renderPrompt();
  applyTheme();
  syncRow1QuickActions();
  const fsLbl = document.getElementById('btn-fullscreen-label') || document.getElementById('btn-fullscreen');
  if (fsLbl) {
    const txt = t(document.fullscreenElement ? 'fullscreenExit' : 'fullscreenEnter');
    fsLbl.textContent = typeof stripUiEmoji === 'function' ? stripUiEmoji(txt) : txt;
  }
  updateUI();
}

function switchKeyboardLayout(layoutId) {
  if (!LESSONS_BY_LAYOUT[layoutId]) return;
  linkedKeyboards.delete(state.options);
  if (layoutId === getActiveLayout()) {
    persistData();
    applyUiLanguage();
    return;
  }
  state.options.keyboardLayout = layoutId;
  state.weakDrillMode = false;
  state.recentWords = [];
  state.currentDrill = 1;
  state.currentLesson = Math.min(
    getLessonsForLayout(layoutId).length,
    getUnlockedLessonForActiveLayout()
  );

  persistData();
  buildKeyboardDOM(layoutId);
  syncOptionsUI();
  applyUiLanguage();

  if (state.tab === 'lessons') generateLessonDrill();
  else if (state.tab === 'words') generateWordsDrill();
  else if (state.tab === 'phrases') loadTravelPhrase(false, false);
  else if (state.tab === 'reports') renderReports();

  requestAnimationFrame(() => {
    buildFloatingHandsSVG();
    fitPromptToSingleLine();
    updateUI();
  });
}

function applyCustomImportForLayout(layout, mode, rawText, { persist = true, updateStatus = true } = {}) {
  const text = String(rawText || '').trim();
  const statusEl = updateStatus ? document.getElementById('custom-import-status') : null;
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const isEn = layout === 'en_qwerty';
  const isJa = layout === 'ja_romaji';
  const isKo = layout === 'ko_2set';
  const isEs = layout === 'es_qwerty';
  if (!text) {
    if (statusEl) statusEl.textContent = t('impMsgEmpty');
    return false;
  }

  const imported = gPack
    ? parseCustomGlobalText(gPack, text)
    : isEn
      ? buildEnWordPoolFromRaw(text, true)
      : isJa
        ? parseCustomJaText(text, state.options.jaRomajiStyle || 'hepburn')
        : isKo
          ? parseCustomKoText(text)
          : isEs
            ? parseCustomEsText(text)
            : buildWordPoolFromRaw(text, true);
  if (imported.length === 0) {
    if (statusEl) statusEl.textContent = t('impMsgNoValid');
    return false;
  }

  if (mode === 'replace') {
    if (gPack) globalWordPools[layout] = imported;
    else if (isEn) activeEnWordPool = imported;
    else if (isJa) activeJaWordPool = imported;
    else if (isKo) activeKoWordPool = imported;
    else if (isEs) activeEsWordPool = imported;
    else activeWordPool = imported;
    if (statusEl) statusEl.textContent = t('impMsgReplaced').replace('{n}', imported.length.toLocaleString());
  } else {
    const targetPool = gPack ? (globalWordPools[layout] || (globalWordPools[layout] = [])) : isEn ? activeEnWordPool : isJa ? activeJaWordPool : isKo ? activeKoWordPool : isEs ? activeEsWordPool : activeWordPool;
    const seen = new Set(targetPool.map(w => w.word));
    let added = 0;
    for (const item of imported) {
      if (!seen.has(item.word)) {
        seen.add(item.word);
        targetPool.push((gPack || isJa || isKo || isEs) ? { ...item, rank: targetPool.length + 1 } : {
          word: item.word,
          rank: targetPool.length + 1,
          explicitFreq: item.explicitFreq,
          zh: item.zh || '',
          en: item.en || ''
        });
        added++;
      }
    }
    if (statusEl) {
      statusEl.textContent = t('impMsgMerged')
        .replace('{added}', added.toLocaleString())
        .replace('{total}', targetPool.length.toLocaleString());
    }
  }

  // 自動記在目前帳號的 localStorage（各鍵盤獨立保存；作業模式臨時詞表不覆蓋個人自訂詞庫）
  if (persist && !state.activeHomework) {
    if (!saved.customDecksByLayout || typeof saved.customDecksByLayout !== 'object') {
      saved.customDecksByLayout = {};
    }
    const prev = saved.customDecksByLayout[layout];
    if (mode === 'merge' && prev && prev.mode === 'merge' && prev.rawText) {
      saved.customDecksByLayout[layout] = { mode: 'merge', rawText: `${prev.rawText}\n${text}` };
    } else {
      saved.customDecksByLayout[layout] = { mode, rawText: text };
    }
    persistData();
  }
  return true;
}

function restoreSavedCustomDeckForLayout(layout) {
  if (!saved || !saved.customDecksByLayout) return;
  const entry = saved.customDecksByLayout[layout];
  if (!entry || !entry.rawText) return;
  applyCustomImportForLayout(layout, entry.mode || 'replace', entry.rawText, { persist: false, updateStatus: false });
}

function restoreAllSavedCustomDecks() {
  if (!saved || !saved.customDecksByLayout) return;
  for (const layout of Object.keys(saved.customDecksByLayout)) {
    restoreSavedCustomDeckForLayout(layout);
  }
}

function applyCustomImport(mode) {
  const text = document.getElementById('custom-import-text').value.trim();
  const layout = getActiveLayout();
  if (!applyCustomImportForLayout(layout, mode, text, { persist: true, updateStatus: true })) return;
  state.recentWords = [];
  state.currentDrill = 1;
  document.getElementById('custom-import-text').blur();
  generateWordsDrill();
}

// ==================== 7.5 本機多帳號管理 UI 與匯出/匯入 ====================
function syncAccountUI() {
  const active = getActiveProfile();
  if (!active) return;

  const dName = document.getElementById('drawer-user-name');
  const hName = document.getElementById('hud-user-name');
  const activeDisplayName = getDisplayProfileName(active);
  if (dName) dName.textContent = activeDisplayName;
  if (hName) hName.textContent = activeDisplayName;

  const listEl = document.getElementById('account-list');
  if (!listEl) return;

  const allProfiles = Object.values(profilesStore.profiles);
  listEl.innerHTML = allProfiles.map(prof => {
    const isActive = prof.id === profilesStore.activeProfileId;
    const displayName = getDisplayProfileName(prof);
    const unlockedCnt = prof.data.options.unlockAll
      ? 41
      : getUnlockedKeysForLesson(prof.data.unlockedLesson || 1).length;
    const customFingerCnt = Object.keys(prof.data.options.fingerOverrides || {}).length;
    const canDelete = allProfiles.length > 1;

    return `
      <div class="rounded-xl p-3 border flex flex-wrap items-center justify-between gap-2 transition ${isActive ? 'border-sky-500 bg-sky-500/10' : 'border-slate-400/20 hover:border-sky-500/60'}">
        <button type="button" data-switch-id="${prof.id}" class="flex-1 text-left flex items-center gap-2.5 min-w-[180px] cursor-pointer">
          <span class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shrink-0 ${isActive ? 'bg-sky-600 text-white' : 'bg-slate-400/20'}">
            ${escapeHtml(displayName.slice(0, 1))}
          </span>
          <div class="min-w-0">
            <div class="font-bold text-sm flex items-center gap-1.5 truncate">
              <span>${escapeHtml(displayName)}</span>
              ${isActive ? `<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-600 text-white">${t('accActiveBadge')}</span>` : ''}
            </div>
            <div class="text-[11px] opacity-65">
              ${t('unlockedPrefix')} ${unlockedCnt}/41 · ${(prof.data.totalKeystrokes || 0).toLocaleString()} ${t('repColKeys')}${customFingerCnt > 0 ? ` · ${t('optFingerMiniCustomCnt').replace('{n}', customFingerCnt)}` : ''}
            </div>
          </div>
        </button>
        <div class="flex items-center gap-1.5 text-[11px] shrink-0">
          <button type="button" data-rename-id="${prof.id}" class="px-2 py-1 rounded-lg border border-slate-400/30 hover:border-sky-500 font-medium transition">${t('accRenameBtn')}</button>
          ${canDelete ? `<button type="button" data-delete-id="${prof.id}" class="px-2 py-1 rounded-lg border border-rose-500/30 text-rose-600 hover:bg-rose-500/10 font-medium transition">${t('accDeleteBtn')}</button>` : ''}
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('button[data-switch-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchProfile(btn.dataset.switchId);
      document.getElementById('account-modal')?.classList.add('hidden');
    });
  });

  listEl.querySelectorAll('button[data-rename-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.renameId;
      const prof = profilesStore.profiles[id];
      if (!prof) return;
      const input = document.getElementById('input-new-account');
      if (!input) return;
      const newName = input.value.trim();
      const statusEl = document.getElementById('account-status-msg');
      if (!newName) {
        input.value = getDisplayProfileName(prof);
        input.focus();
        input.select();
        if (statusEl) statusEl.textContent = t('accMsgRenameHint').replace('{name}', getDisplayProfileName(prof));
        return;
      }
      prof.name = newName.slice(0, 20);
      input.value = '';
      persistData();
      syncAccountUI();
      if (statusEl) statusEl.textContent = t('accMsgRenamed').replace('{name}', prof.name);
    });
  });

  listEl.querySelectorAll('button[data-delete-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.deleteId;
      const prof = profilesStore.profiles[id];
      if (!prof || Object.keys(profilesStore.profiles).length <= 1) return;
      if (btn.dataset.confirming !== '1') {
        btn.dataset.confirming = '1';
        btn.textContent = t('accDeleteConfirm');
        btn.classList.add('bg-rose-600', 'text-white');
        return;
      }
      const deletedName = getDisplayProfileName(prof);
      delete profilesStore.profiles[id];
      if (profilesStore.activeProfileId === id) {
        const nextId = Object.keys(profilesStore.profiles)[0];
        switchProfile(nextId);
      } else {
        persistData();
        syncAccountUI();
      }
      const statusEl = document.getElementById('account-status-msg');
      if (statusEl) statusEl.textContent = t('accMsgDeleted').replace('{name}', deletedName);
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function switchProfile(profileId) {
  const prof = profilesStore.profiles[profileId];
  if (!prof) return;

  profilesStore.activeProfileId = profileId;
  saved = prof.data;
  state.options = saved.options;
  resolveUiLanguage(state.options, new URLSearchParams(location.search).get('lang'));
  syncAudioPreference();
  const layout = getActiveLayout();
  state.currentLesson = Math.min(getLessonsForLayout(layout).length, getUnlockedLessonForActiveLayout());
  state.currentDrill = 1;
  state.weakDrillMode = false;
  state.recentWords = [];
  state.selectedMiniKeyCode = null;

  persistData();
  syncActiveKbVariantsFromOptions();
  selectZhDeck(state.options.zhDeckId || 'tbcl_3000');
  selectEnDeck(state.options.enDeckId || 'tw_junior');
  if (typeof selectJaDeck === 'function') {
    selectJaDeck(state.options.jaDeckId || 'ja_kana_basic', state.options.jaRomajiStyle || 'hepburn');
  }
  if (typeof selectKoDeck === 'function') {
    selectKoDeck(state.options.koDeckId || 'ko_basic');
  }
  if (typeof selectEsDeck === 'function') {
    selectEsDeck(state.options.esDeckId || 'es_daily_3000');
  }
  rebuildVariantGlobalPools();
  restoreAllSavedCustomDecks();
  buildKeyboardDOM(layout);
  syncOptionsUI();
  applyTheme();
  applyUiLanguage();
  syncAccountUI();

  state.windowDrawerOpen = true;
  if (practiceTabs.includes(state.tab)) {
    switchTab(preferredPractice());
    restoreDrawer();
  } else {
    state.lastPracticeTab = preferredPractice();
    pausedPractice = null;
    if (state.tab === 'reports') renderReports();
  }

  requestAnimationFrame(() => {
    buildFloatingHandsSVG();
    fitPromptToSingleLine();
    updateUI();
  });

  showBanner(
    t('bannerSwitchedProfile')
      .replace('{name}', getDisplayProfileName(prof))
      .replace('{lesson}', String(getUnlockedLessonForActiveLayout()))
  );
}

function createProfile(rawName) {
  const name = String(rawName || '').trim().slice(0, 20);
  const statusEl = document.getElementById('account-status-msg');
  if (!name) {
    if (statusEl) statusEl.textContent = t('accMsgEnterName');
    return;
  }
  const id = 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  profilesStore.profiles[id] = {
    id,
    name,
    createdAt: new Date().toISOString(),
    data: structuredClone(defaultSavedData)
  };
  switchProfile(id);
  document.getElementById('input-new-account').value = '';
  document.getElementById('account-modal')?.classList.add('hidden');
}

function exportCurrentProfile() {
  const prof = getActiveProfile();
  if (!prof) return;
  const payload = {
    app: 'zhuyin-typing-junior',
    version: DATA_SCHEMA_VERSION,
    schemaVersion: DATA_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    profile: prof
  };
  const blob = new Blob([JSON.stringify(payload, savedPreference, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const displayName = getDisplayProfileName(prof);
  a.download = `typing-studio_${displayName}.json`;
  a.click();
  URL.revokeObjectURL(url);
  const statusEl = document.getElementById('account-status-msg');
  if (statusEl) statusEl.textContent = t('accMsgExported').replace('{name}', displayName);
}

function importProfileFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const statusEl = document.getElementById('account-status-msg');
    try {
      const parsed = JSON.parse(String(ev.target.result || ''));
      const incoming = parsed.profile || parsed;
      const name = String(incoming.name || file.name.replace(/\.json$/i, '')).slice(0, 20);
      const data = normalizeUserData(incoming.data || incoming);
      const id = 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
      profilesStore.profiles[id] = {
        id,
        name,
        createdAt: incoming.createdAt || new Date().toISOString(),
        data
      };
      switchProfile(id);
      if (statusEl) statusEl.textContent = t('accMsgImported').replace('{name}', name);
    } catch {
      if (statusEl) statusEl.textContent = t('accMsgImportFail');
    }
  };
  reader.readAsText(file, 'utf-8');
}

// ==================== 8. 初始化與事件綁定 ====================
function init() {
  const _initParams = new URLSearchParams(window.location.search);
  const _qTimedRaw = Number(_initParams.get('timed'));
  const urlTimedSec = [30, 60, 180].includes(_qTimedRaw) ? _qTimedRaw : 0;
  const firstVisit = !urlTimedSec && saved.totalKeystrokes === 0 && !state.options.onboardingDone &&
    !/^#(?:hw|lb)=/.test(location.hash) &&
    !/^[A-Za-z0-9]{4,8}$/.test(_initParams.get('room')?.trim() || '');
  // 優先解析網址參數（?lang=...&kb=...），確保後續建置鍵盤 DOM 與指法介面一次就對準目標鍵盤
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    const qKb = params.get('kb');
    resolveUiLanguage(state.options, qLang);
    const linkedLayout = Object.hasOwn(LESSONS_BY_LAYOUT, qKb) ? qKb :
      firstVisit && validUiCode(qLang) ? getDefaultLayoutForUiLang(qLang) : null;
    if (linkedLayout) {
      linkedKeyboards.set(state.options, state.options.keyboardLayout);
      state.options.keyboardLayout = linkedLayout;
    }
    const qVar = params.get('variant');
    const activeKbForUrl = state.options.keyboardLayout;
    if (qVar && typeof KB_VARIANT_CONFIG !== 'undefined' && KB_VARIANT_CONFIG[activeKbForUrl]) {
      if (KB_VARIANT_CONFIG[activeKbForUrl].options.some(o => o.id === qVar)) {
        if (!state.options.kbVariantByLayout) state.options.kbVariantByLayout = {};
        state.options.kbVariantByLayout[activeKbForUrl] = qVar;
      }
    }
    const qOnly = params.get('only');
    if (qOnly) {
      const parsedOnly = qOnly.split(',').map(s => s.trim()).filter(Boolean).map(tok => {
        if (validUiCode(tok)) return tok;
        if (Object.hasOwn(LESSONS_BY_LAYOUT, tok)) return getLayoutNativeLang(tok);
        return null;
      }).filter(Boolean);
      if (parsedOnly.length > 0) urlOnlyLangs = [...new Set(parsedOnly)];
    }
    const qMods = params.get('mods');
    if (qMods && typeof normalizeGamifyPlugins === 'function') {
      const req = new Set(qMods.split(',').map(s => s.trim()).filter(Boolean));
      state.options.gamification = true;
      state.options.gamifyPlugins = normalizeGamifyPlugins({
        visualFx: req.has('balloons') ? 'balloons' : req.has('fireworks') ? 'fireworks' : 'off',
        voiceFx: req.has('taunts') ? 'taunts' : req.has('cheers') ? 'cheers' : 'off',
        petFx: req.has('dino') ? 'dino' : req.has('dog') ? 'dog' : req.has('cat') ? 'cat' : 'off',
        rolling10s: req.has('rolling10s'),
        ghostRacer: req.has('ghostRacer'),
        fxSound: !req.has('muteFx')
      });
    }
  } catch {
    // 忽略不合法 URL 參數
  }

  syncActiveKbVariantsFromOptions();
  initWordCorpus(state.options.zhDeckId || 'tbcl_3000');
  initEnWordCorpus(state.options.enDeckId || 'tw_junior');
  if (typeof selectJaDeck === 'function') {
    selectJaDeck(state.options.jaDeckId || 'ja_kana_basic', state.options.jaRomajiStyle || 'hepburn');
  }
  if (typeof selectKoDeck === 'function') {
    selectKoDeck(state.options.koDeckId || 'ko_basic');
  }
  if (typeof selectEsDeck === 'function') {
    selectEsDeck(state.options.esDeckId || 'es_daily_3000');
  }
  rebuildVariantGlobalPools();
  restoreAllSavedCustomDecks();
  buildKeyboardDOM(getActiveLayout());
  buildThemeSwatchesUI();
  buildFingerPrefsUI();

  // 填入 5 套台灣學生中文詞庫選單
  const zhDeckSel = document.getElementById('zh-deck-select');
  if (zhDeckSel && typeof ZH_DECKS_META !== 'undefined') {
    zhDeckSel.innerHTML = ZH_DECKS_META
      .map(d => `<option value="${d.id}">${d.label}</option>`)
      .join('');
    zhDeckSel.value = state.options.zhDeckId || 'tbcl_3000';
    zhDeckSel.addEventListener('change', (e) => {
      state.options.zhDeckId = e.target.value;
      selectZhDeck(state.options.zhDeckId);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }

  // 填入 5 套台灣常用英文詞庫選單
  const enDeckSel = document.getElementById('en-deck-select');
  if (enDeckSel && typeof EN_DECKS_META !== 'undefined') {
    enDeckSel.innerHTML = EN_DECKS_META
      .map(d => `<option value="${d.id}">${d.label}</option>`)
      .join('');
    enDeckSel.value = state.options.enDeckId || 'tw_junior';
    enDeckSel.addEventListener('change', (e) => {
      state.options.enDeckId = e.target.value;
      selectEnDeck(state.options.enDeckId);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }

  // 填入日語詞庫與羅馬字拼法切換選單
  const jaDeckSel = document.getElementById('ja-deck-select');
  if (jaDeckSel && typeof JA_DECKS_META !== 'undefined') {
    jaDeckSel.addEventListener('change', (e) => {
      state.options.jaDeckId = e.target.value;
      selectJaDeck(state.options.jaDeckId, state.options.jaRomajiStyle || 'hepburn');
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }
  const jaStyleSel = document.getElementById('ja-romaji-style-select');
  if (jaStyleSel) {
    jaStyleSel.addEventListener('change', (e) => {
      state.options.jaRomajiStyle = e.target.value;
      selectJaDeck(state.options.jaDeckId || 'ja_kana_basic', state.options.jaRomajiStyle);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }
  const koDeckSel = document.getElementById('ko-deck-select');
  if (koDeckSel && typeof KO_DECKS_META !== 'undefined') {
    koDeckSel.addEventListener('change', (e) => {
      state.options.koDeckId = e.target.value;
      selectKoDeck(state.options.koDeckId);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }
  const esDeckSel = document.getElementById('es-deck-select');
  if (esDeckSel && typeof ES_DECKS_META !== 'undefined') {
    esDeckSel.addEventListener('change', (e) => {
      state.options.esDeckId = e.target.value;
      selectEsDeck(state.options.esDeckId);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }
  const gDeckSel = document.getElementById('global-deck-select');
  if (gDeckSel) {
    gDeckSel.addEventListener('change', (e) => {
      const layout = getActiveLayout();
      if (!state.options.globalDeckByLayout) state.options.globalDeckByLayout = {};
      state.options.globalDeckByLayout[layout] = e.target.value;
      selectGlobalDeck(layout, e.target.value);
      state.recentWords = [];
      state.currentDrill = 1;
      persistData();
      e.target.blur();
      generateWordsDrill();
    });
  }

  const select = document.getElementById('lesson-select');
  populateLessonSelect();

  // 練習鍵盤切換 & 介面語言切換（彼此獨立）
  const bindLayoutSelect = (id) => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      switchKeyboardLayout(e.target.value);
      e.target.blur();
    });
  };
  bindLayoutSelect('drawer-keyboard-select');
  bindLayoutSelect('opt-keyboard-select');

  const bindUiLangSelect = (id) => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      chooseUiLanguage(e.target.value);
      persistData();
      applyUiLanguage();
      e.target.blur();
    });
  };
  bindUiLangSelect('drawer-uilang-select');
  bindUiLangSelect('opt-uilang-select');

  // 頂部第 1 列原地 ▲/▼ 收合／展開第 2、3 列（位置不變，自然聯想）
  const drawer = document.getElementById('top-drawer');
  const btnToggleRows = document.getElementById('btn-toggle-header-rows');
  btnToggleRows?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = drawer?.classList.contains('drawer-open');
    if (!document.fullscreenElement) state.windowDrawerOpen = !isOpen;
    setDrawerOpen(!isOpen);
    e.currentTarget.blur();
  });

  // 帳號管理彈窗
  const accountModal = document.getElementById('account-modal');
  const openAccountModal = (e) => {
    if (e) e.stopPropagation();
    document.getElementById('account-status-msg').textContent = '';
    syncAccountUI();
    accountModal.classList.remove('hidden');
    if (e && e.target) e.target.blur();
  };
  document.getElementById('btn-open-account')?.addEventListener('click', openAccountModal);
  document.getElementById('hud-user-btn')?.addEventListener('click', openAccountModal);
  document.getElementById('btn-close-account')?.addEventListener('click', () => {
    accountModal.classList.add('hidden');
  });
  accountModal?.addEventListener('click', (e) => {
    if (e.target === accountModal) accountModal.classList.add('hidden');
  });

  document.getElementById('btn-create-account')?.addEventListener('click', () => {
    createProfile(document.getElementById('input-new-account').value);
  });
  document.getElementById('input-new-account')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      createProfile(e.target.value);
    }
  });
  document.getElementById('btn-export-profile')?.addEventListener('click', exportCurrentProfile);
  document.getElementById('input-import-profile')?.addEventListener('change', (e) => {
    importProfileFile(e.target.files?.[0]);
    e.target.value = '';
  });

  // 全螢幕
  document.getElementById('btn-fullscreen').addEventListener('click', (e) => {
    toggleFullscreen();
    e.target.blur();
  });
  document.addEventListener('fullscreenchange', syncFullscreenButton);

  // Top Layer Toast Undo 按鈕
  document.getElementById('app-toast-action')?.addEventListener('click', () => {
    const fn = _toastActionHandler;
    hideAppToast();
    if (typeof fn === 'function') fn();
  });

  // 教室與對戰收斂浮層
  const classroomPop = document.getElementById('classroom-popover');
  const classroomCard = document.getElementById('classroom-popover-card');
  const btnClassroom = document.getElementById('btn-classroom-menu');
  btnClassroom?.addEventListener('click', (e) => {
    e.stopPropagation();
    classroomPop?.classList.toggle('hidden');
    e.currentTarget.blur();
  });
  classroomCard?.addEventListener('click', (e) => {
    if (e.target.closest('button')) classroomPop?.classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!classroomPop || classroomPop.classList.contains('hidden')) return;
    if (classroomCard && classroomCard.contains(e.target)) return;
    if (btnClassroom && btnClassroom.contains(e.target)) return;
    classroomPop.classList.add('hidden');
  });

  // 分頁導覽
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetTab = btn.dataset.tab;
      if ((targetTab === 'options' || targetTab === 'reports') && state.tab === targetTab) {
        navigateTab(state.lastPracticeTab || 'lessons');
      } else {
        navigateTab(targetTab);
      }
      e.target.blur();
    });
  });

  document.getElementById('btn-close-options')?.addEventListener('click', (e) => {
    navigateTab(state.lastPracticeTab || 'lessons');
    e.target.blur();
  });
  document.getElementById('options-backdrop')?.addEventListener('click', () => {
    navigateTab(state.lastPracticeTab || 'lessons');
  });

  initPanelKeys();

  // 課程切換
  select.addEventListener('change', (e) => {
    state.weakDrillMode = false;
    state.currentLesson = Number(e.target.value);
    state.currentDrill = 1;
    e.target.blur();
    if (state.tab !== 'lessons') {
      switchTab('lessons');
    } else {
      generateLessonDrill();
    }
  });

  // 詞彙實戰參數
  document.getElementById('word-freq-mode').addEventListener('change', (e) => {
    state.wordFreqMode = e.target.value;
    state.recentWords = [];
    state.currentDrill = 1;
    e.target.blur();
    generateWordsDrill();
  });

  // 動態詞庫分段彈出浮層（自選每段 100 / 200 / 500 / 1000 詞，依實際詞庫精準切分，零空格）
  const wordBandPopover = document.getElementById('word-band-popover');
  const wordBandPopoverCard = document.getElementById('word-band-popover-card');
  const wordBandPickerBtn = document.getElementById('btn-word-band-picker');

  const closeWordBandPopover = () => {
    wordBandPopover?.classList.add('hidden');
  };

  const applyWordBandChange = () => {
    state.recentWords = [];
    state.currentDrill = 1;
    syncWordBandButtonsUI();
    generateWordsDrill();
  };

  const syncWordBandButtonsUI = () => {
    const { totalLen, bandSize, totalBands, selected } = getWordBandMeta();
    const summaryEl = document.getElementById('word-band-summary');
    if (summaryEl) {
      if (!selected) {
        summaryEl.textContent = `${t('wordBandsAll')} (${totalLen.toLocaleString()})`;
      } else if (selected.length === 1) {
        const b = selected[0];
        const s = (b - 1) * bandSize + 1;
        const e = Math.min(totalLen, b * bandSize);
        summaryEl.textContent = `#${b} (${s}–${e})`;
      } else {
        const isContig = selected.every((v, i) => i === 0 || v === selected[i - 1] + 1);
        const filteredCnt = getFilteredWordPool().length;
        if (isContig) {
          summaryEl.textContent = `#${selected[0]}–${selected[selected.length - 1]} (${filteredCnt.toLocaleString()})`;
        } else {
          const head = selected.slice(0, 3).join(',');
          summaryEl.textContent = `#${head}${selected.length > 3 ? '…' : ''} (${filteredCnt.toLocaleString()})`;
        }
      }
    }

    const metaEl = document.getElementById('word-band-pop-meta');
    if (metaEl) {
      metaEl.textContent = `· ${totalLen.toLocaleString()} ${t('poolCountUnit')} / ${totalBands} ${t('wordBandUnit')}`;
    }

    // 更新「每段詞數」膠囊樣式
    document.querySelectorAll('.word-band-size-btn').forEach(btn => {
      const sz = Number(btn.dataset.size);
      const on = sz === bandSize;
      btn.className = on
        ? 'word-band-size-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-sky-600 text-white border border-sky-600 transition cursor-pointer'
        : 'word-band-size-btn px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-400/30 hover:bg-slate-400/15 transition cursor-pointer';
    });

    // 動態重繪實際段數方格（僅在浮層開啟或初始化時也保持最新）
    const gridEl = document.getElementById('word-band-grid');
    if (gridEl) {
      const activeSet = selected ? new Set(selected) : null;
      let html = '';
      for (let b = 1; b <= totalBands; b++) {
        const s = (b - 1) * bandSize + 1;
        const e = Math.min(totalLen, b * bandSize);
        const on = !activeSet || activeSet.has(b);
        const cls = on
          ? 'word-band-cell px-2 py-1.5 rounded-lg text-center border border-sky-500/60 bg-sky-600 text-white transition cursor-pointer flex flex-col items-center leading-tight'
          : 'word-band-cell px-2 py-1.5 rounded-lg text-center border border-slate-400/25 opacity-65 hover:opacity-100 hover:bg-slate-400/15 transition cursor-pointer flex flex-col items-center leading-tight';
        html += `<button type="button" data-band="${b}" class="${cls}"><span class="text-xs font-black">#${b}</span><span class="text-[10px] opacity-85 tabular-nums">${s}–${e}</span></button>`;
      }
      gridEl.innerHTML = html;
    }

    const allBtn = document.getElementById('btn-word-bands-all');
    if (allBtn) {
      const isAll = !selected;
      allBtn.className = isAll
        ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-sky-600 text-white border border-sky-600 transition cursor-pointer'
        : 'px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-400/30 hover:bg-slate-400/15 transition cursor-pointer';
    }
  };
  window.syncWordBandButtonsUI = syncWordBandButtonsUI;

  wordBandPickerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('lang-popover')?.classList.add('hidden');
    if (wordBandPopover) {
      const willOpen = wordBandPopover.classList.contains('hidden');
      wordBandPopover.classList.toggle('hidden', !willOpen);
      if (willOpen) syncWordBandButtonsUI();
    }
    e.currentTarget.blur();
  });

  document.getElementById('btn-word-band-close')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeWordBandPopover();
    e.target.blur();
  });

  // 防止浮層內部的點擊（即使重繪 grid 置換掉 button DOM）冒泡觸發外部關閉
  wordBandPopoverCard?.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.addEventListener('click', (e) => {
    if (!wordBandPopover || wordBandPopover.classList.contains('hidden')) return;
    if (wordBandPopoverCard && wordBandPopoverCard.contains(e.target)) return;
    if (wordBandPickerBtn && wordBandPickerBtn.contains(e.target)) return;
    closeWordBandPopover();
  });

  document.querySelectorAll('.word-band-size-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const sz = Number(btn.dataset.size);
      if (![100, 200, 500, 1000].includes(sz)) return;
      state.options.wordBandSize = sz;
      // 若原本為單段／複選，切段寬後貼心自動對準第 1 段；若原本為全部則維持全部
      const wasAll = !Array.isArray(state.wordBands) || state.wordBands.length === 0;
      state.wordBands = wasAll ? null : [1];
      persistData();
      applyWordBandChange();
      e.target.blur();
    });
  });

  document.getElementById('word-band-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.word-band-cell');
    if (!btn) return;
    const b = Number(btn.dataset.band);
    const { totalBands, selected } = getWordBandMeta();
    if (!selected) {
      // 全部開啟時點單一段 → 立即單選該段（例如點 #1 就專心練第 1 段）
      state.wordBands = [b];
    } else if (selected.includes(b)) {
      if (selected.length > 1) {
        state.wordBands = selected.filter(x => x !== b);
      }
    } else {
      const next = [...selected, b].sort((x, y) => x - y);
      state.wordBands = next.length >= totalBands ? null : next;
    }
    applyWordBandChange();
    btn.blur();
  });

  document.getElementById('btn-word-bands-all')?.addEventListener('click', (e) => {
    state.wordBands = null;
    applyWordBandChange();
    e.target.blur();
  });

  document.getElementById('btn-word-band-next')?.addEventListener('click', (e) => {
    const { totalBands, selected } = getWordBandMeta();
    if (!selected) {
      state.wordBands = [1];
    } else {
      const nextB = Math.min(totalBands, selected[selected.length - 1] + 1);
      state.wordBands = [nextB];
    }
    applyWordBandChange();
    e.target.blur();
  });

  document.getElementById('btn-word-band-extend')?.addEventListener('click', (e) => {
    const { totalBands, selected } = getWordBandMeta();
    if (!selected) {
      state.wordBands = [1];
    } else {
      const nextB = selected[selected.length - 1] + 1;
      if (nextB <= totalBands) {
        const merged = [...selected, nextB];
        state.wordBands = merged.length >= totalBands ? null : merged;
      }
    }
    applyWordBandChange();
    e.target.blur();
  });
  syncWordBandButtonsUI();

  // 自訂詞庫彈窗
  const importModal = document.getElementById('import-modal');
  document.getElementById('btn-open-import').addEventListener('click', (e) => {
    importModal.classList.remove('hidden');
    e.target.blur();
  });
  document.getElementById('btn-close-import').addEventListener('click', () => {
    importModal.classList.add('hidden');
  });
  importModal.addEventListener('click', (e) => {
    if (e.target === importModal) importModal.classList.add('hidden');
  });

  document.getElementById('custom-import-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      document.getElementById('custom-import-text').value = String(ev.target.result || '');
      document.getElementById('custom-import-status').textContent = t('impMsgLoadedFile').replace('{name}', file.name);
    };
    reader.readAsText(file, 'utf-8');
  });

  document.getElementById('btn-import-merge').addEventListener('click', () => applyCustomImport('merge'));
  document.getElementById('btn-import-replace').addEventListener('click', () => applyCustomImport('replace'));
  document.getElementById('btn-import-reset').addEventListener('click', () => {
    const layout = getActiveLayout();
    const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
    let count = 0;
    if (gPack) {
      globalWordPools[layout] = [...(defaultGlobalWordPools[layout] || [])];
      count = globalWordPools[layout].length;
    } else if (layout === 'en_qwerty') {
      activeEnWordPool = [...defaultEnWordPool];
      count = defaultEnWordPool.length;
    } else if (layout === 'ja_romaji') {
      activeJaWordPool = [...defaultJaWordPool];
      count = defaultJaWordPool.length;
    } else if (layout === 'ko_2set') {
      activeKoWordPool = [...defaultKoWordPool];
      count = defaultKoWordPool.length;
    } else if (layout === 'es_qwerty') {
      activeEsWordPool = [...defaultEsWordPool];
      count = defaultEsWordPool.length;
    } else {
      activeWordPool = [...defaultWordPool];
      count = defaultWordPool.length;
    }
    if (saved.customDecksByLayout && saved.customDecksByLayout[layout]) {
      delete saved.customDecksByLayout[layout];
      persistData();
    }
    document.getElementById('custom-import-status').textContent = t('impMsgRestored').replace('{n}', count.toLocaleString());
    state.recentWords = [];
    state.currentDrill = 1;
    generateWordsDrill();
  });

  // 拼音鍵盤：繁體字 / 简体字 即時切換（即時轉換當前題目與歷史行，不中斷練習進度）
  document.getElementById('btn-zh-pinyin-script')?.addEventListener('click', (e) => {
    const nextMode = getActiveZhPinyinScript() === 'trad' ? 'simp' : 'trad';
    state.options.zhPinyinScript = nextMode;
    persistData();
    if (getActiveLayout() === 'zh_pinyin' && typeof convertZhPinyinScript === 'function') {
      if (state.tab === 'words' && Array.isArray(state.wordItems) && state.wordItems.length > 0) {
        state.wordItems.forEach(item => {
          const src = item.rawWord || item.word;
          item.word = convertZhPinyinScript(src, nextMode);
        });
        if (Array.isArray(state.prevWordLines)) {
          state.prevWordLines.forEach(snap => {
            if (Array.isArray(snap.wordItems)) {
              snap.wordItems.forEach(item => {
                const src = item.rawWord || item.word;
                item.word = convertZhPinyinScript(src, nextMode);
              });
            }
          });
        }
        renderPrompt();
      }
    }
    updateUI();
    e.target.blur();
  });

  // 俄文／越南文／法文／德文：本國標準 ⇄ 外國人友善模式切換按鈕
  document.getElementById('btn-kb-variant')?.addEventListener('click', (e) => {
    const layout = getActiveLayout();
    const cfg = (typeof KB_VARIANT_CONFIG !== 'undefined') ? KB_VARIANT_CONFIG[layout] : null;
    if (!cfg) return;
    const curId = (typeof getActiveKbVariant === 'function') ? getActiveKbVariant(layout) : cfg.defaultId;
    const curIdx = cfg.options.findIndex(o => o.id === curId);
    const nextOpt = cfg.options[(curIdx + 1) % cfg.options.length];
    if (!state.options.kbVariantByLayout) state.options.kbVariantByLayout = {};
    state.options.kbVariantByLayout[layout] = nextOpt.id;
    setActiveKbVariant(layout, nextOpt.id);
    persistData();

    const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
    if (gPack) {
      const deckId = (state.options.globalDeckByLayout && state.options.globalDeckByLayout[layout])
        || (gPack.decks[0] && gPack.decks[0].id);
      if (deckId) selectGlobalDeck(layout, deckId);
      restoreSavedCustomDeckForLayout(layout);
    }

    buildKeyboardDOM(layout);
    buildFingerPrefsUI();
    state.prevWordLines = [];
    if (state.activeHomework && state.activeHomework.md === 'article' && typeof buildArticleTypingData === 'function') {
      const art = buildArticleTypingData(state.activeHomework.tx, layout, state.options.jaRomajiStyle || 'hepburn');
      state.articleTokens = art.tokens;
      state.flatTargets = art.targets;
      state.cursor = 0;
      renderPrompt();
    } else if (state.tab === 'lessons') {
      generateLessonDrill();
    } else if (state.tab === 'words') {
      generateWordsDrill();
    }
    updateUI();
    if (document.body.classList.contains('is-fullscreen')) {
      requestAnimationFrame(() => fitKeyboardToStage());
    }
    e.target.blur();
  });

  // 換一行與關閉橫幅
  const triggerNewLine = (e) => {
    e.target.blur();
    if (state.tab === 'lessons') generateLessonDrill();
    else if (state.tab === 'words') generateWordsDrill();
    else if (state.tab === 'phrases') loadTravelPhrase(true, false);
  };
  document.getElementById('btn-new-line').addEventListener('click', triggerNewLine);
  document.getElementById('btn-row1-new-line')?.addEventListener('click', triggerNewLine);
  document.getElementById('btn-row1-exit-fullscreen')?.addEventListener('click', (e) => {
    toggleFullscreen();
    e.target.blur();
  });

  document.getElementById('btn-dismiss-banner').addEventListener('click', () => {
    document.getElementById('completion-banner').classList.add('hidden');
  });

  // 弱點特訓與成績單圖片匯出
  document.getElementById('btn-export-report-card')?.addEventListener('click', (e) => {
    openShareCardStudio(null);
    e.target.blur();
  });

  document.getElementById('btn-start-weak-drill').addEventListener('click', () => {
    const topWeak = Object.entries(getLayoutStats().weakKeys)
      .filter(([code, cnt]) => cnt > 0 && CODE_TO_KEY[code] && code !== 'Space')
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([code]) => code);
    if (topWeak.length === 0) return;

    state.weakDrillMode = true;
    state.weakDrillKeys = topWeak;
    switchTab('lessons');
  });

  // 選項同步
  const bindToggle = (id, key, onChange) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', (e) => {
      state.options[key] = e.target.checked;
      syncOptionsUI();
      persistData();
      if (onChange) onChange();
      e.target.blur();
    });
  };

  const onSoundToggle = () => {
    syncAudioPreference();
    if (state.options.sound) playTone(true, false, 'KeyA');
  };
  bindToggle('toggle-sound', 'sound', onSoundToggle);
  bindToggle('opt-sound', 'sound', onSoundToggle);

  const bindSoundMode = (id) => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      state.options.soundMode = e.target.value;
      syncOptionsUI();
      persistData();
      if (state.options.sound) playTone(true, false, 'Digit1');
      e.target.blur();
    });
  };
  bindSoundMode('toggle-sound-mode');
  bindSoundMode('opt-sound-mode');

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      for (const k of Object.keys(voiceCache)) delete voiceCache[k];
      getVoiceForLang('zh-TW');
      getVoiceForLang('en-US');
      updateVoicePackHintUI();
    };
    getVoiceForLang('zh-TW');
    getVoiceForLang('en-US');
  }

  const VOICE_TEST_SAMPLES = {
    zhuyin: '你好',
    en_qwerty: 'hello',
    ja_romaji: 'こんにちは',
    ko_2set: '안녕하세요',
    es_qwerty: 'hola',
    pt_qwerty: 'olá',
    zh_pinyin: '你好',
    id_qwerty: 'halo',
    vi_telex: 'xin chào',
    de_qwertz: 'hallo',
    it_qwerty: 'ciao',
    fr_azerty: 'bonjour',
    tr_q: 'merhaba',
    ru_jcuken: 'привет',
    ar_101: 'مرحبا',
    hi_inscript: 'नमस्ते',
    th_kedmanee: 'สวัสดี'
  };

  document.getElementById('btn-test-sound')?.addEventListener('click', (e) => {
    const layout = getActiveLayout();
    const sampleWord = VOICE_TEST_SAMPLES[layout] || 'hello';
    playTone(true, true, 'KeyF', sampleWord);
    e.target.blur();
  });

  bindAudioLifecycle();
  bindToggle('toggle-en-legends', 'enLegends', updateUI);
  bindToggle('opt-en-legends', 'enLegends', updateUI);
  ['words-gloss-select', 'opt-gloss-select'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      state.options.glossLang = e.target.value || 'auto';
      persistData();
      syncOptionsUI();
      if (state.tab === 'words') renderPrompt();
      e.target.blur();
    });
  });
  bindToggle('toggle-hands', 'showHands', updateUI);
  bindToggle('opt-hands', 'showHands', updateUI);
  bindToggle('opt-strict', 'strictMode');
  bindToggle('opt-unlock-all', 'unlockAll', updateUI);
  bindToggle('toggle-projector', 'projector', () => {
    requestAnimationFrame(() => {
      buildFloatingHandsSVG();
      fitPromptToSingleLine();
      updateUI();
    });
  });
  const onGamifyToggle = () => {
    populateLessonSelect();
    if (state.tab === 'reports') renderReports();
  if (state.tab === 'words') renderPrompt();
    updateUI();
  };
  bindToggle('opt-gamification', 'gamification', onGamifyToggle);

  const gamModsPop = document.getElementById('gamify-mods-popover');
  const gamModsCard = document.getElementById('gamify-mods-popover-card');
  document.getElementById('btn-gamify-mods-pop')?.addEventListener('click', (e) => {
    e.stopPropagation();
    renderGamifyPluginsUI();
    gamModsPop?.classList.toggle('hidden');
    e.currentTarget.blur();
  });
  document.getElementById('btn-close-gamify-mods')?.addEventListener('click', (e) => {
    gamModsPop?.classList.add('hidden');
    e.currentTarget.blur();
  });
  gamModsCard?.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', (e) => {
    if (!gamModsPop || gamModsPop.classList.contains('hidden')) return;
    if (gamModsCard && gamModsCard.contains(e.target)) return;
    if (e.target.closest && e.target.closest('#btn-gamify-mods-pop')) return;
    gamModsPop.classList.add('hidden');
  });

  // 15 秒 F/J 新手盲打引導彈窗
  const bindCustomColor = (id, key) => {
    document.getElementById(id)?.addEventListener('input', (e) => {
      if (!state.options.customTheme) state.options.customTheme = { ...defaultSavedData.options.customTheme };
      state.options.customTheme[key] = e.target.value;
      state.options.theme = 'custom';
      persistData();
      applyTheme();
    });
  };
  bindCustomColor('custom-color-bg', 'bg');
  bindCustomColor('custom-color-card', 'card');
  bindCustomColor('custom-color-fg', 'fg');
  bindCustomColor('custom-color-accent', 'accent');

  document.getElementById('btn-apply-custom-theme')?.addEventListener('click', (e) => {
    state.options.theme = 'custom';
    persistData();
    applyTheme();
    e.target.blur();
  });
  document.getElementById('btn-reset-custom-theme')?.addEventListener('click', (e) => {
    state.options.customTheme = { ...defaultSavedData.options.customTheme };
    state.options.theme = 'light';
    persistData();
    applyTheme();
    e.target.blur();
  });

  const onboardingModal = document.getElementById('onboarding-modal');
  document.getElementById('ob-language').addEventListener('change', e => {
    chooseUiLanguage(e.currentTarget.value);
    switchKeyboardLayout(getDefaultLayoutForUiLang(state.options.uiLang));
    if (onboardingState.firstVisit) {
      setDrawerOpen(false);
      switchTab('words', introWordsForLayout(getActiveLayout()));
    }
    updateOnboardingUI();
    e.currentTarget.blur();
  });
  document.getElementById('btn-skip-onboarding')?.addEventListener('click', () => closeOnboarding(true));
  document.getElementById('btn-replay-onboarding')?.addEventListener('click', (e) => {
    e.target.blur();
    switchTab('lessons');
    openOnboarding();
  });
  const langPopover = document.getElementById('lang-popover');
  const langPopoverCard = document.getElementById('lang-popover-card');
  const toggleLangPopover = (e) => {
    e.stopPropagation();
    if (langPopover) {
      langPopover.classList.toggle('hidden');
      if (!langPopover.classList.contains('hidden')) renderLangKeyboardWalls();
    }
  };
  document.getElementById('hud-lang-btn')?.addEventListener('click', toggleLangPopover);
  document.getElementById('hud-kb-btn')?.addEventListener('click', toggleLangPopover);
  document.getElementById('header-lang-btn')?.addEventListener('click', toggleLangPopover);
  document.getElementById('header-kb-btn')?.addEventListener('click', toggleLangPopover);
  document.addEventListener('click', (e) => {
    if (langPopover && !langPopover.classList.contains('hidden')) {
      if (langPopoverCard && !langPopoverCard.contains(e.target)
          && !e.target.closest('#hud-lang-btn') && !e.target.closest('#hud-kb-btn')
          && !e.target.closest('#header-lang-btn') && !e.target.closest('#header-kb-btn')) {
        langPopover.classList.add('hidden');
      }
    }
  });

  // 重置進度確認
  const resetBox = document.getElementById('reset-confirm-box');
  document.getElementById('btn-reset-request').addEventListener('click', () => resetBox.classList.remove('hidden'));
  document.getElementById('btn-reset-cancel').addEventListener('click', () => resetBox.classList.add('hidden'));
  document.getElementById('btn-reset-confirm').addEventListener('click', () => {
    Object.assign(saved, structuredClone(defaultSavedData));
    state.options = saved.options;
    resolveUiLanguage(state.options, new URLSearchParams(location.search).get('lang'));
    syncAudioPreference();
    state.currentLesson = 1;
    state.currentDrill = 1;
    state.weakDrillMode = false;
    persistData();
    buildKeyboardDOM(getActiveLayout());
    syncOptionsUI();
    syncAccountUI();
    applyTheme();
    applyUiLanguage();
    resetBox.classList.add('hidden');
    switchTab('lessons');
  });

  // 工具列換行、課程切換也會改變一般視窗裡的卡片尺寸。
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (document.body.classList.contains('is-fullscreen')) return;
      buildFloatingHandsSVG();
      updateKeyboardVisuals();
    }).observe(document.getElementById('keyboard-stage'));
  }

  // 視窗縮放時重新對齊浮動雙手與單行縮放
  window.addEventListener('resize', () => {
    fitKeyboardToStage();
    buildFloatingHandsSVG();
    fitPromptToSingleLine();
    updateUI();
  });

  window.addEventListener('keydown', handleKeyDown);

  // iPad / 平板 / 觸控螢幕點擊虛擬鍵盤直接輸入（零延遲、不彈出系統鍵盤、不誤觸放大）
  const vkbEl = document.getElementById('virtual-keyboard');
  if (vkbEl) {
    vkbEl.addEventListener('pointerdown', (e) => {
      const keyEl = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('.key-cap[data-code]')
        : null;
      if (!keyEl || activePanel) return;
      const code = keyEl.dataset.code;
      if (!code) return;
      e.preventDefault();
      if (typeof unlockAudioOnce === 'function') unlockAudioOnce();
      if (code === 'ShiftLeft' || code === 'ShiftRight') {
        state.virtualShift = !state.virtualShift;
        updateKeyboardVisuals();
        return;
      }
      handleKeyDown({
        code,
        shiftKey: !!state.virtualShift,
        ctrlKey: false,
        altKey: false,
        metaKey: false,
        preventDefault() {}
      });
    });
  }
  // 15 秒 F/J 引導卡片亦支援 iPad 觸控點擊
  document.getElementById('ob-key-f')?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    handleOnboardingKey({ code: 'KeyF', preventDefault() {} });
  });
  document.getElementById('ob-key-j')?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    handleOnboardingKey({ code: 'KeyJ', preventDefault() {} });
  });

  state.currentLesson = Math.min(getLessonsForLayout(getActiveLayout()).length, getUnlockedLessonForActiveLayout());
  syncOptionsUI();
  syncAccountUI();
  applyTheme();
  applyUiLanguage();
  if (urlTimedSec) {
    switchTab('words');
  } else if (firstVisit) {
    switchTab('words', introWordsForLayout(getActiveLayout()));
  } else {
    switchTab(preferredPractice());
  }
  if (urlTimedSec && typeof setTimedTestMode === 'function') {
    setTimedTestMode(urlTimedSec);
  }
  initTeacherAndShareStudio();
  state.windowDrawerOpen = urlTimedSec ? true : !firstVisit;
  restoreDrawer();
  if (firstVisit) openOnboarding(true);
  requestAnimationFrame(() => {
    buildFloatingHandsSVG();
    updateUI();
    const hasHwHash = typeof window !== 'undefined' && /#hw=/.test(window.location.hash || '');
    if (hasHwHash) {
      checkHomeworkUrlHash();
    }
  });
}

// =============================================================================
// 👩‍🏫 老師出作業 / 批次批改 / Lv.4 文章抄打 / 🎨 多風格分享戰報工作室 控制器
// =============================================================================

const HW_SAMPLE_ARTICLES = {
  zhuyin: '今天天氣很好，我們一起到圖書館閱讀並練習盲打。只要每天堅持十分鐘，手指就會記住每個鍵位的位置，打字又快又準。',
  en_qwerty: 'Good typing is not about rushing. Keep your fingers relaxed on the home row, look at the screen, and let steady accuracy build real speed.',
  ja_romaji: 'きょうはとてもいいてんきです。まいにちすこしずつれんしゅうすれば、ゆびがしぜんにきーをおぼえます。',
  ko_2set: '오늘 날씨가 정말 좋습니다. 매일 조금씩 연습하면 손가락이 자연스럽게 자판을 기억합니다.',
  es_qwerty: 'Hoy hace un buen día para practicar mecanografía. Mantén los dedos en la fila guía y escribe con calma y precisión.',
  pt_qwerty: 'Hoje é um ótimo dia para praticar digitação. Mantenha os dedos na fileira guia e busque precisão antes da velocidade.',
  zh_pinyin: 'jin tian tian qi hen hao wo men yi qi lian xi da zi mei tian shi fen zhong jiu neng kuai su jin bu',
  id_qwerty: 'Hari ini cuaca sangat cerah. Mari berlatih mengetik sepuluh jari dengan tenang dan akurat setiap hari.',
  vi_telex: 'Hôm nay thời tiết rất đẹp. Hãy luyện gõ mười ngón mỗi ngày để tăng tốc độ và độ chính xác.',
  de_qwertz: 'Heute ist ein guter Tag zum Üben. Lege deine Finger auf die Grundreihe und achte zuerst auf Genauigkeit.',
  it_qwerty: 'Oggi è una bella giornata per esercitarsi. Tieni le dita sulla fila guida e scrivi con calma e precisione.',
  fr_azerty: 'Aujourd’hui est une belle journée pour pratiquer la dactylographie. Garde les doigts sur la rangée guide avec précision.',
  tr_q: 'Bugün on parmak yazma çalışmak için harika bir gün. Önce doğruluğa odaklan, hız kendiliğinden gelir.',
  ru_jcuken: 'Сегодня отличный день для тренировки слепой печати. Держите пальцы на основной строке и печатайте точно.',
  ar_101: 'اليوم يوم جميل للتدرب على الطباعة باللمس. حافظ على أصابعك في صف الارتكاز وركز على الدقة أولا.',
  hi_inscript: 'आज टच टाइपिंग का अभ्यास करने के लिए बहुत अच्छा दिन है। अपनी उँगलियाँ मुख्य पंक्ति पर रखें और सटीकता से लिखें।',
  th_kedmanee: 'วันนี้เป็นวันที่ดีสำหรับการฝึกพิมพ์สัมผัส วางนิ้วบนแป้นเหย้าแล้วพิมพ์อย่างแม่นยำและผ่อนคลาย'
};

let _hwSavedOptionsBackup = null;
let _lastGeneratedHw = null;
let _lastGradedResult = null;
let _lastHwSummary = null;
let _shareCardState = {
  style: 'holo',
  ratio: 'landscape',
  context: null,
  sourceIdx: 'all',
  passAcc: 90,
  passSpeed: 40
};

function updateHomeworkHudPill() {
  const pill = document.getElementById('hud-hw-pill');
  const titleEl = document.getElementById('hud-hw-title');
  if (!pill || !titleEl) return;
  if (!state.activeHomework) {
    pill.classList.add('hidden');
    return;
  }
  const hw = state.activeHomework;
  pill.classList.remove('hidden');
  if (state.articleData) {
    titleEl.textContent = `📝 ${hw.t} (Lv.4)`;
  } else {
    const curRd = Math.min((state.hwRoundDone || 0) + 1, hw.rd || 1);
    titleEl.textContent = `📝 ${hw.t} (${curRd}/${hw.rd || 1})`;
  }
}

function exitHomeworkAssignment() {
  if (state.articleTimerId) {
    clearInterval(state.articleTimerId);
    state.articleTimerId = null;
  }
  state.activeHomework = null;
  state.articleData = null;
  state.hwRoundDone = 0;
  state.hwAgg = { keys: 0, errors: 0, startTime: null, weakCounts: {} };
  if (_hwSavedOptionsBackup) {
    state.options.showHands = _hwSavedOptionsBackup.showHands;
    state.options.strictMode = _hwSavedOptionsBackup.strictMode;
    state.options.glossLang = _hwSavedOptionsBackup.glossLang;
    _hwSavedOptionsBackup = null;
    syncOptionsUI();
  }
  try {
    if (typeof history !== 'undefined' && /#hw=/.test(location.hash || '')) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  } catch (_) {}
  updateHomeworkHudPill();
  if (state.tab === 'words') generateWordsDrill();
  else generateLessonDrill();
  renderPrompt();
  updateUI();
}

function startHomeworkAssignment(hw) {
  if (!hw || !hw.kb) return;
  if (state.articleTimerId) {
    clearInterval(state.articleTimerId);
    state.articleTimerId = null;
  }
  // 備份或還原使用者原本設定，避免連續開啟作業時殘留前一次的考試鎖定
  if (!_hwSavedOptionsBackup) {
    _hwSavedOptionsBackup = {
      showHands: state.options.showHands,
      strictMode: state.options.strictMode,
      glossLang: state.options.glossLang
    };
  } else {
    state.options.showHands = _hwSavedOptionsBackup.showHands;
    state.options.strictMode = _hwSavedOptionsBackup.strictMode;
    state.options.glossLang = _hwSavedOptionsBackup.glossLang;
  }

  // 切換至作業指定鍵盤
  if (LESSONS_BY_LAYOUT[hw.kb] && getActiveLayout() !== hw.kb) {
    state.options.keyboardLayout = hw.kb;
    buildKeyboardDOM(hw.kb);
    applyUiLanguage();
  }

  // 套用考試鎖定選項 (bitmask: 1=hideHands, 4=strict, 8=glossOff)
  const ex = Number(hw.ex) || 0;
  if (ex & 1) state.options.showHands = false;
  if (ex & 4) state.options.strictMode = true;
  if (ex & 8) state.options.glossLang = 'off';
  syncOptionsUI();

  state.activeHomework = hw;
  state.hwRoundDone = 0;
  state.hwAgg = { keys: 0, errors: 0, startTime: null, weakCounts: {} };
  state.articleData = null;

  const timerEl = document.getElementById('article-timer-label');
  if (timerEl) timerEl.textContent = '00:00';

  if (Number(hw.lv) === 4 && hw.tx) {
    const art = buildArticleTypingData(hw.tx, hw.kb, state.options.jaRomajiStyle || 'hepburn');
    if (!art.targets || art.targets.length === 0) {
      showBanner('⚠️ 文章中找不到可對應目前鍵盤的字元，請確認練習鍵盤與文章語言一致。');
      exitHomeworkAssignment();
      return;
    }
    state.articleData = art;
    state.tab = 'words';
    switchTab('words');
    state.flatTargets = art.targets;
    resetRoundStats();
    renderPrompt();
    updateHomeworkHudPill();
    updateUI();
  } else if (Number(hw.lv) === 1) {
    state.tab = 'lessons';
    state.weakDrillMode = false;
    state.currentLesson = Math.min(getLessonsForLayout(hw.kb).length, Math.max(1, Number(hw.ls) || 1));
    switchTab('lessons');
    generateLessonDrill();
    updateHomeworkHudPill();
    updateUI();
  } else {
    // Lv.2 單字詞表 / Lv.3 盲打測驗
    state.tab = 'words';
    if (hw.wl && hw.wl.trim()) {
      const impEl = document.getElementById('custom-import-text');
      if (impEl) {
        impEl.value = hw.wl.trim();
        applyCustomImport('replace');
      }
    }
    switchTab('words');
    generateWordsDrill();
    updateHomeworkHudPill();
    updateUI();
  }

  document.getElementById('teacher-modal')?.classList.add('hidden');
  document.getElementById('hw-complete-modal')?.classList.add('hidden');
  restoreDrawer();
}

function getSavedStudentLabel() {
  try {
    const v = localStorage.getItem('typing_studio_student_label');
    if (v && v.trim()) return v.trim();
  } catch (_) {}
  const prof = (typeof getActiveProfile === 'function') ? getActiveProfile() : null;
  return prof ? getDisplayProfileName(prof) : 'Student';
}

function saveStudentLabel(val) {
  try {
    if (val && val.trim()) localStorage.setItem('typing_studio_student_label', val.trim().slice(0, 32));
  } catch (_) {}
}

function showHomeworkCompleteModal(summary) {
  _lastHwSummary = summary;
  const modal = document.getElementById('hw-complete-modal');
  if (!modal) return;

  const badge = document.getElementById('hw-done-badge');
  if (badge) {
    badge.textContent = summary.passed ? '✅ PASS' : '↻ RETRY';
    badge.className = summary.passed
      ? 'inline-block px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-600 border border-emerald-500/35 mb-1'
      : 'inline-block px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-500/15 text-amber-600 border border-amber-500/35 mb-1';
  }
  document.getElementById('hw-done-title').textContent = `🎉 ${summary.hw.t}`;
  document.getElementById('hw-done-sub').textContent =
    `${summary.hw.by ? summary.hw.by + ' · ' : ''}Pass ≥ ${summary.hw.pa || 90}%${summary.hw.ps ? ' · ≥ ' + summary.hw.ps : ''}`;
  document.getElementById('hw-done-grade').textContent = summary.grade;
  document.getElementById('hw-done-acc').textContent = `${summary.acc}%`;
  document.getElementById('hw-done-speed').textContent = String(summary.speed);
  document.getElementById('hw-done-time').textContent = formatSecondsMMSS(summary.timeSec);

  const stuInp = document.getElementById('hw-done-student-input');
  const codeOut = document.getElementById('hw-done-code-output');
  const refreshSubCode = () => {
    const stu = (stuInp && stuInp.value.trim()) || getSavedStudentLabel();
    saveStudentLabel(stu);
    const code = generateSubmissionCode({
      studentName: stu,
      hwId: summary.hw.id,
      acc: summary.acc,
      speed: summary.speed,
      timeSec: summary.timeSec,
      passed: summary.passed,
      weakCodes: summary.weakCodes
    });
    summary.submissionCode = code;
    summary.studentName = stu;
    if (codeOut) codeOut.value = code;
  };
  if (stuInp) {
    stuInp.value = getSavedStudentLabel();
    stuInp.oninput = refreshSubCode;
  }
  refreshSubCode();
  modal.classList.remove('hidden');
}

function buildShareCardPayload(hwSummary) {
  const layout = getActiveLayout();
  const kbMeta = (typeof KEYBOARD_LAYOUTS !== 'undefined' && KEYBOARD_LAYOUTS.find(k => k.id === layout)) || { flag: '', nativeLabel: layout };
  const dateStr = new Date().toLocaleDateString(state.options.uiLang || 'zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });
  const gData = getGamifyData();
  const lvInfo = getGamifyLevelInfo(gData.xp || 0);

  const formatCriteria = (pa, ps) => {
    const pref = t('shareCriteriaPrefix') || 'Pass: ';
    const unit = t('shareSpeedUnit') || 'kpm';
    return ps > 0 ? `${pref}≥${pa}% · ≥${ps} ${unit}` : `${pref}≥${pa}%`;
  };

  if (hwSummary) {
    const hwPa = Number(hwSummary.hw.pa) || 90;
    const hwPs = Number(hwSummary.hw.ps) || 0;
    return {
      style: _shareCardState.style,
      ratio: _shareCardState.ratio,
      studentName: hwSummary.studentName || getSavedStudentLabel(),
      hwTitle: hwSummary.hw.t,
      teacherName: hwSummary.hw.by || '',
      cardTitle: t('repCardTitle'),
      kbLabel: `${kbMeta.flag} ${kbMeta.nativeLabel}`,
      dateStr,
      criteriaText: formatCriteria(hwPa, hwPs),
      acc: hwSummary.acc,
      speed: hwSummary.speed,
      timeStr: formatSecondsMMSS(hwSummary.timeSec),
      totalKeys: hwSummary.totalKeys,
      grade: hwSummary.grade,
      passed: hwSummary.passed,
      combo: gData.bestCombo || 0,
      rankTitle: lvInfo.title,
      passage: hwSummary.passage || '',
      verifyCode: hwSummary.submissionCode || '',
      keyStats: getLayoutStats(layout).keyStats || {},
      layout,
      lblAcc: t('repColAcc'),
      lblSpeed: t('repColSpeed'),
      lblTime: t('hwColTime'),
      lblKeys: t('repTotalKeys'),
      lblGrade: t('hwColGrade'),
      lblCombo: t('gamifyBestCombo'),
      lblHeatmap: t('repHeatTitle')
    };
  }

  const kbStCard = getLayoutStats(layout);
  const hist = Array.isArray(kbStCard.history) ? kbStCard.history : [];
  const pa = Math.max(50, Math.min(100, Number(_shareCardState.passAcc) || 90));
  const ps = Math.max(0, Number(_shareCardState.passSpeed) || 0);

  let avgSpeed = 0;
  let avgAcc = 100;
  let cardKeys = kbStCard.totalKeystrokes || 0;
  let sessionTitle = '';
  let sessionDateStr = dateStr;
  let hwIdTag = 'REPORT';

  if (_shareCardState.sourceIdx !== 'all') {
    const idx = Number(_shareCardState.sourceIdx);
    const rec = (!Number.isNaN(idx) && hist[idx]) ? hist[idx] : null;
    if (rec) {
      avgSpeed = Number(rec.speed) || 0;
      avgAcc = Number(rec.accuracy) || 0;
      cardKeys = Number(rec.keys) || 0;
      sessionTitle = String(rec.mode || '').trim();
      if (rec.date) sessionDateStr = String(rec.date).slice(0, 16);
      hwIdTag = 'SESSION';
    }
  } else {
    avgSpeed = hist.length
      ? Math.round(hist.reduce((s, h) => s + (Number(h.speed) || 0), 0) / hist.length) : 0;
    avgAcc = hist.length
      ? Math.round(hist.reduce((s, h) => s + (Number(h.accuracy) || 0), 0) / hist.length) : 100;
  }

  const passed = avgAcc >= pa && avgSpeed >= ps;
  const grade = typeof computeTypingGrade === 'function' ? computeTypingGrade(avgAcc, avgSpeed, pa, ps) : 'A';
  const stu = getSavedStudentLabel();
  const verifyCode = typeof generateSubmissionCode === 'function'
    ? generateSubmissionCode({ studentName: stu, hwId: hwIdTag, acc: avgAcc, speed: avgSpeed, timeSec: Math.max(1, (_shareCardState.sourceIdx === 'all' ? hist.length * 30 : 30)), passed })
    : '';

  return {
    style: _shareCardState.style,
    ratio: _shareCardState.ratio,
    studentName: stu,
    hwTitle: sessionTitle,
    teacherName: '',
    cardTitle: t('repCardTitle'),
    kbLabel: `${kbMeta.flag} ${kbMeta.nativeLabel}`,
    dateStr: sessionDateStr,
    criteriaText: formatCriteria(pa, ps),
    acc: avgAcc,
    speed: avgSpeed,
    timeStr: '',
    totalKeys: cardKeys,
    grade,
    passed,
    combo: gData.bestCombo || 0,
    rankTitle: lvInfo.title,
    passage: '',
    verifyCode,
    keyStats: kbStCard.keyStats || {},
    layout,
    lblAcc: t('repColAcc'),
    lblSpeed: t('repColSpeed'),
    lblTime: t('hwColTime'),
    lblKeys: t('repTotalKeys'),
    lblGrade: t('hwColGrade'),
    lblCombo: t('gamifyBestCombo'),
    lblHeatmap: t('repHeatTitle')
  };
}

function redrawShareCardPreview() {
  const canvas = document.getElementById('share-card-preview');
  if (!canvas || typeof renderShareCardToCanvas !== 'function') return;
  const payload = buildShareCardPayload(_shareCardState.context);
  renderShareCardToCanvas(canvas, payload);
}

function syncShareCardStudioUI() {
  document.querySelectorAll('.share-style-btn').forEach(btn => {
    const active = btn.dataset.cardStyle === _shareCardState.style;
    btn.className = active
      ? 'share-style-btn px-3 py-1.5 rounded-lg font-bold bg-sky-600 text-white transition cursor-pointer'
      : 'share-style-btn px-3 py-1.5 rounded-lg font-bold opacity-75 hover:opacity-100 hover:bg-slate-400/15 transition cursor-pointer';
  });
  document.querySelectorAll('.share-ratio-btn').forEach(btn => {
    const active = btn.dataset.cardRatio === _shareCardState.ratio;
    btn.className = active
      ? 'share-ratio-btn px-3 py-1.5 rounded-lg font-bold bg-emerald-600 text-white transition cursor-pointer'
      : 'share-ratio-btn px-3 py-1.5 rounded-lg font-bold opacity-75 hover:opacity-100 hover:bg-slate-400/15 transition cursor-pointer';
  });
  redrawShareCardPreview();
}

function populateShareSourceSelect() {
  const sel = document.getElementById('share-source-select');
  if (!sel) return;
  const kbSt = getLayoutStats(getActiveLayout());
  const hist = Array.isArray(kbSt.history) ? kbSt.history : [];
  const unit = t('shareSpeedUnit') || 'kpm';
  let opts = `<option value="all">${escapeHtml(t('shareSourceAll') || 'Overall History Average')}</option>`;
  // 最新紀錄排最前面，最多列 30 筆
  const maxShow = Math.min(hist.length, 30);
  for (let i = hist.length - 1; i >= hist.length - maxShow; i--) {
    const h = hist[i];
    if (!h) continue;
    const modeLbl = String(h.mode || '').slice(0, 26);
    const dt = h.date ? ` (${String(h.date).slice(5, 16)})` : '';
    opts += `<option value="${i}">${escapeHtml(`${modeLbl} · ${h.accuracy}% · ${h.speed} ${unit}${dt}`)}</option>`;
  }
  sel.innerHTML = opts;
  sel.value = 'all';
}

function openShareCardStudio(hwSummaryOrNull) {
  _shareCardState.context = hwSummaryOrNull || null;
  _shareCardState.sourceIdx = 'all';
  _shareCardState.style = (hwSummaryOrNull && hwSummaryOrNull.preferredStyle)
    ? hwSummaryOrNull.preferredStyle
    : (hwSummaryOrNull && hwSummaryOrNull.passage)
      ? 'literary'
      : (hwSummaryOrNull ? 'certificate' : 'holo');
  const cfgBar = document.getElementById('share-card-config-bar');
  if (cfgBar) cfgBar.classList.toggle('hidden', !!hwSummaryOrNull);
  if (!hwSummaryOrNull) {
    populateShareSourceSelect();
    const accEl = document.getElementById('share-pass-acc');
    const spdEl = document.getElementById('share-pass-speed');
    if (accEl) accEl.value = _shareCardState.passAcc;
    if (spdEl) spdEl.value = _shareCardState.passSpeed;
  }
  const modal = document.getElementById('share-card-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.getElementById('share-card-body').scrollTop = 0;
  document.getElementById('share-card-status').textContent = '';
  syncShareCardStudioUI();
}

let _pendingHashHw = null;

function openHomeworkBriefingModal(hw) {
  _pendingHashHw = hw;
  const modal = document.getElementById('hw-briefing-modal');
  if (!modal) {
    startHomeworkAssignment(hw);
    return;
  }
  const kbMeta = (typeof KEYBOARD_LAYOUTS !== 'undefined' && KEYBOARD_LAYOUTS.find(k => k.id === hw.kb)) || { flag: '', nativeLabel: hw.kb };
  document.getElementById('hw-brief-title').textContent = hw.t || 'Typing Assignment';
  document.getElementById('hw-brief-meta').textContent =
    `${hw.by ? hw.by + ' · ' : ''}${kbMeta.flag} ${kbMeta.nativeLabel} · Lv.${hw.lv} · Pass ≥ ${hw.pa || 90}%`;
  const stuInp = document.getElementById('hw-brief-student');
  if (stuInp) stuInp.value = getSavedStudentLabel();
  modal.classList.remove('hidden');
}

async function checkHomeworkUrlHash() {
  const hash = window.location.hash || '';
  if (!/#hw=/.test(hash) || typeof decodeHomeworkCode !== 'function') return;
  const hw = await decodeHomeworkCode(hash);
  if (hw) {
    openHomeworkBriefingModal(hw);
  }
}

function initTeacherAndShareStudio() {
  const modal = document.getElementById('teacher-modal');
  const kbSel = document.getElementById('hw-create-kb');
  const lvSel = document.getElementById('hw-create-level');

  const syncCreateFormVisibility = () => {
    const lv = Number(lvSel ? lvSel.value : 4);
    document.getElementById('hw-create-article-wrap')?.classList.toggle('hidden', lv !== 4);
    document.getElementById('hw-create-nonarticle-row')?.classList.toggle('hidden', lv === 4);
    document.getElementById('hw-create-words-wrap')?.classList.toggle('hidden', lv !== 2 && lv !== 3);
    const lessonEl = document.getElementById('hw-create-lesson');
    const lessonLbl = lessonEl && (typeof lessonEl.closest === 'function' ? lessonEl.closest('label') : lessonEl.parentElement);
    if (lessonLbl) lessonLbl.classList.toggle('hidden', lv !== 1);
    const lh = document.getElementById('hw-lock-hands');
    if (lh) lh.checked = (lv === 3);
  };

  const populateHwKbSelect = () => {
    if (!kbSel || typeof KEYBOARD_LAYOUTS === 'undefined') return;
    kbSel.innerHTML = getVisibleKeyboardLayouts().map(k => `<option value="${k.id}">${k.flag} ${k.nativeLabel}</option>`).join('');
    kbSel.value = getActiveLayout();
  };

  const switchHwTab = (tabName) => {
    ['create', 'grade', 'join'].forEach(name => {
      document.getElementById(`hw-pane-${name}`)?.classList.toggle('hidden', name !== tabName);
    });
    document.querySelectorAll('.hw-tab-btn').forEach(btn => {
      const active = btn.dataset.hwTab === tabName;
      btn.className = active
        ? 'hw-tab-btn px-3 py-1.5 rounded-lg font-bold bg-sky-600 text-white transition cursor-pointer'
        : 'hw-tab-btn px-3 py-1.5 rounded-lg font-bold opacity-75 hover:opacity-100 hover:bg-slate-400/15 transition cursor-pointer';
    });
  };

  document.getElementById('btn-open-teacher')?.addEventListener('click', (e) => {
    populateHwKbSelect();
    syncCreateFormVisibility();
    if (typeof renderHwCompatCheck === 'function') renderHwCompatCheck();
    const stuInp = document.getElementById('hw-student-name-input');
    if (stuInp) stuInp.value = getSavedStudentLabel();
    modal?.classList.remove('hidden');
    e.target.blur();
  });
  document.getElementById('btn-close-teacher')?.addEventListener('click', () => modal?.classList.add('hidden'));
  document.getElementById('btn-exit-hw')?.addEventListener('click', (e) => {
    exitHomeworkAssignment();
    e.target.blur();
  });

  document.querySelectorAll('.hw-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchHwTab(btn.dataset.hwTab));
  });
  lvSel?.addEventListener('change', syncCreateFormVisibility);

  document.getElementById('btn-hw-sample-article')?.addEventListener('click', () => {
    const kb = kbSel ? kbSel.value : getActiveLayout();
    const artEl = document.getElementById('hw-create-article');
    if (artEl) artEl.value = HW_SAMPLE_ARTICLES[kb] || HW_SAMPLE_ARTICLES.en_qwerty;
    renderHwCompatCheck();
  });

  const collectCreateForm = () => {
    const ex = (document.getElementById('hw-lock-hands')?.checked ? 1 : 0)
      | (document.getElementById('hw-lock-strict')?.checked ? 4 : 0)
      | (document.getElementById('hw-lock-gloss')?.checked ? 8 : 0);
    return {
      t: document.getElementById('hw-create-title')?.value.trim() || 'Typing Assignment',
      by: document.getElementById('hw-create-teacher')?.value.trim() || '',
      kb: kbSel ? kbSel.value : getActiveLayout(),
      lv: Number(lvSel ? lvSel.value : 4),
      ls: Number(document.getElementById('hw-create-lesson')?.value) || 1,
      rd: Number(document.getElementById('hw-create-rounds')?.value) || 3,
      pa: Number(document.getElementById('hw-create-pass-acc')?.value) || 90,
      ps: Number(document.getElementById('hw-create-pass-speed')?.value) || 0,
      ex,
      wl: document.getElementById('hw-create-words')?.value || '',
      tx: document.getElementById('hw-create-article')?.value || ''
    };
  };

  let _suggestedHwKb = null;
  const renderHwCompatCheck = (overrideData = null) => {
    const banner = document.getElementById('hw-compat-banner');
    const msgEl = document.getElementById('hw-compat-msg');
    const switchBtn = document.getElementById('btn-hw-switch-kb');
    const stripBtn = document.getElementById('btn-hw-strip-untypable');
    if (!banner || !msgEl || typeof validateHomeworkCompatibility !== 'function') {
      return { status: 'none' };
    }
    const data = overrideData || collectCreateForm();
    const res = validateHomeworkCompatibility(data, state.options.jaRomajiStyle || 'hepburn');
    _suggestedHwKb = res.suggestedKb || null;

    if (res.status === 'none') {
      banner.classList.add('hidden');
      if (switchBtn) switchBtn.classList.add('hidden');
      if (stripBtn) stripBtn.classList.add('hidden');
      return res;
    }

    const fmt = (key, vars = {}) => {
      let s = t(key) || '';
      for (const [k, v] of Object.entries(vars)) s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      return s;
    };
    const samples = (res.untypableSamples || []).join('、');
    let msg = '';
    if (res.kind === 'lesson') {
      msg = fmt('hwCompatWarnLesson', { max: res.maxLs });
    } else if (res.kind === 'words') {
      if (res.status === 'ok') msg = fmt('hwCompatOkWords', { units: res.validUnits, keys: res.totalKeys });
      else if (res.status === 'warn') msg = fmt('hwCompatWarnWords', { bad: res.untypableCount, samples, valid: res.validUnits, total: res.totalUnits });
      else msg = fmt('hwCompatErrWords', { bad: res.untypableCount, samples });
    } else {
      if (res.status === 'ok') msg = fmt('hwCompatOkArticle', { units: res.validUnits, keys: res.totalKeys });
      else if (res.status === 'warn') msg = fmt('hwCompatWarnArticle', { bad: res.untypableCount, samples, valid: res.validUnits, total: res.totalUnits, keys: res.totalKeys });
      else msg = fmt('hwCompatErrArticle', { bad: res.untypableCount, total: res.totalUnits, samples });
    }

    banner.classList.remove('hidden',
      'border-emerald-500/35', 'bg-emerald-500/10', 'text-emerald-700', 'dark:text-emerald-300',
      'border-amber-500/35', 'bg-amber-500/10', 'text-amber-700', 'dark:text-amber-300',
      'border-rose-500/30', 'bg-rose-500/10', 'text-rose-700', 'dark:text-rose-300'
    );
    if (res.status === 'ok') {
      banner.classList.add('border-emerald-500/35', 'bg-emerald-500/10', 'text-emerald-700', 'dark:text-emerald-300');
    } else if (res.status === 'warn') {
      banner.classList.add('border-amber-500/35', 'bg-amber-500/10', 'text-amber-700', 'dark:text-amber-300');
    } else {
      banner.classList.add('border-rose-500/30', 'bg-rose-500/10', 'text-rose-700', 'dark:text-rose-300');
    }
    msgEl.textContent = msg;

    if (stripBtn) {
      if ((res.kind === 'article' || res.kind === 'words') && res.untypableCount > 0 && res.validUnits > 0) {
        const key = res.kind === 'words' ? 'hwCompatStripWords' : 'hwCompatStripArticle';
        stripBtn.textContent = fmt(key, { n: res.untypableCount });
        stripBtn.classList.remove('hidden');
      } else {
        stripBtn.classList.add('hidden');
      }
    }

    if (switchBtn) {
      if (_suggestedHwKb && res.status !== 'ok') {
        const kbName = (typeof getLayoutDisplayName === 'function') ? getLayoutDisplayName(_suggestedHwKb) : _suggestedHwKb;
        switchBtn.textContent = fmt('hwCompatSwitchKb', { kb: kbName });
        switchBtn.classList.remove('hidden');
      } else {
        switchBtn.classList.add('hidden');
      }
    }
    return res;
  };

  document.getElementById('btn-hw-strip-untypable')?.addEventListener('click', () => {
    if (typeof stripUntypableHomeworkContent !== 'function') return;
    const data = collectCreateForm();
    const { cleaned } = stripUntypableHomeworkContent(data, state.options.jaRomajiStyle || 'hepburn');
    if (data.lv === 2 || data.lv === 3) {
      const el = document.getElementById('hw-create-words');
      if (el) el.value = cleaned;
    } else if (data.lv === 4) {
      const el = document.getElementById('hw-create-article');
      if (el) el.value = cleaned;
    }
    renderHwCompatCheck();
  });

  document.getElementById('btn-hw-switch-kb')?.addEventListener('click', () => {
    if (!_suggestedHwKb || !kbSel) return;
    if (![...kbSel.options].some(o => o.value === _suggestedHwKb)) {
      const opt = document.createElement('option');
      opt.value = _suggestedHwKb;
      opt.textContent = (typeof getLayoutDisplayName === 'function') ? getLayoutDisplayName(_suggestedHwKb) : _suggestedHwKb;
      kbSel.appendChild(opt);
    }
    kbSel.value = _suggestedHwKb;
    renderHwCompatCheck();
  });

  kbSel?.addEventListener('change', () => renderHwCompatCheck());
  lvSel?.addEventListener('change', () => renderHwCompatCheck());
  document.getElementById('hw-create-article')?.addEventListener('input', () => renderHwCompatCheck());
  document.getElementById('hw-create-words')?.addEventListener('input', () => renderHwCompatCheck());
  document.getElementById('hw-create-lesson')?.addEventListener('input', () => renderHwCompatCheck());

  document.getElementById('btn-hw-generate')?.addEventListener('click', async () => {
    const data = collectCreateForm();
    if (data.lv === 4 && !data.tx.trim()) {
      const kb = data.kb;
      data.tx = HW_SAMPLE_ARTICLES[kb] || HW_SAMPLE_ARTICLES.en_qwerty;
      const artEl = document.getElementById('hw-create-article');
      if (artEl) artEl.value = data.tx;
    }
    const compat = renderHwCompatCheck(data);
    if (compat.status === 'error') {
      document.getElementById('hw-create-output')?.classList.add('hidden');
      document.getElementById('hw-compat-banner')?.scrollIntoView({ behavior: reduceMotion() ? 'instant' : 'smooth', block: 'nearest' });
      return;
    }
    if (data.lv === 1 && compat.maxLs) {
      data.ls = Math.max(1, Math.min(compat.maxLs, data.ls));
    }
    const { hw, code } = await encodeHomeworkCode(data);
    _lastGeneratedHw = { hw, code, url: buildHomeworkShareUrl(code) };
    document.getElementById('hw-output-url').value = _lastGeneratedHw.url;
    document.getElementById('hw-create-output')?.classList.remove('hidden');
    document.getElementById('hw-copy-status').textContent = '';
    const qrWrap = document.getElementById('hw-qr-wrap');
    const qrBox = document.getElementById('hw-qr-svg-box');
    if (qrWrap && qrBox && typeof window.QrEncode === 'function') {
      try {
        const svgStr = window.QrEncode(_lastGeneratedHw.url, 'svg');
        qrBox.innerHTML = svgStr.replace('<svg ', '<svg style="width:100%;height:100%;display:block;" ');
        qrWrap.classList.remove('hidden');
      } catch (_) {
        qrWrap.classList.add('hidden');
      }
    }
  });

  document.getElementById('btn-hw-download-qr')?.addEventListener('click', () => {
    if (!_lastGeneratedHw || typeof window.QrEncode !== 'function') return;
    try {
      const svgStr = window.QrEncode(_lastGeneratedHw.url, 'svg');
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `typing-studio-hw-${_lastGeneratedHw.hw?.id || 'qr'}.svg`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 300);
    } catch (_) {}
  });

  document.getElementById('btn-hw-preview-student')?.addEventListener('click', async () => {
    const data = collectCreateForm();
    if (data.lv === 4 && !data.tx.trim()) {
      data.tx = HW_SAMPLE_ARTICLES[data.kb] || HW_SAMPLE_ARTICLES.en_qwerty;
      const artEl = document.getElementById('hw-create-article');
      if (artEl) artEl.value = data.tx;
    }
    const compat = renderHwCompatCheck(data);
    if (compat.status === 'error') {
      document.getElementById('hw-compat-banner')?.scrollIntoView({ behavior: reduceMotion() ? 'instant' : 'smooth', block: 'nearest' });
      return;
    }
    if (data.lv === 1 && compat.maxLs) {
      data.ls = Math.max(1, Math.min(compat.maxLs, data.ls));
    }
    const { hw } = await encodeHomeworkCode(data);
    startHomeworkAssignment(hw);
  });

  document.getElementById('btn-hw-copy-url')?.addEventListener('click', async () => {
    if (!_lastGeneratedHw) return;
    try { await navigator.clipboard.writeText(_lastGeneratedHw.url); } catch (_) {}
    document.getElementById('hw-copy-status').textContent = '✅ Link copied!';
  });

  document.getElementById('btn-hw-copy-code')?.addEventListener('click', async () => {
    if (!_lastGeneratedHw) return;
    try { await navigator.clipboard.writeText(_lastGeneratedHw.code); } catch (_) {}
    document.getElementById('hw-copy-status').textContent = '✅ Code copied!';
  });

  document.getElementById('btn-hw-export-json')?.addEventListener('click', () => {
    if (!_lastGeneratedHw) return;
    const blob = new Blob([JSON.stringify(_lastGeneratedHw.hw, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${_lastGeneratedHw.hw.id}.hw.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });

  // Tab 2: 10 秒批次批改
  document.getElementById('btn-hw-parse-grades')?.addEventListener('click', () => {
    const raw = document.getElementById('hw-grade-input')?.value || '';
    const dedupe = !!document.getElementById('hw-grade-dedupe')?.checked;
    const res = parseBatchSubmissions(raw, dedupe);
    _lastGradedResult = res;

    const sumEl = document.getElementById('hw-grade-summary');
    const weakEl = document.getElementById('hw-grade-weak-bar');
    const tblWrap = document.getElementById('hw-grade-table-wrap');
    const tbody = document.getElementById('hw-grade-tbody');
    const csvBtn = document.getElementById('btn-hw-export-csv');
    const lbPngBtn = document.getElementById('btn-hw-export-lb-png');
    const lbLinkBtn = document.getElementById('btn-hw-copy-lb-link');

    if (res.rows.length === 0) {
      sumEl?.classList.add('hidden');
      tblWrap?.classList.add('hidden');
      csvBtn?.classList.add('hidden');
      lbPngBtn?.classList.add('hidden');
      lbLinkBtn?.classList.add('hidden');
      if (weakEl) {
        weakEl.classList.remove('hidden');
        weakEl.textContent = '⚠️ No valid TS1|... submission codes found. Please paste the full codes from students.';
      }
      return;
    }

    lbPngBtn?.classList.remove('hidden');
    lbLinkBtn?.classList.remove('hidden');

    if (sumEl) {
      sumEl.classList.remove('hidden');
      sumEl.innerHTML = `
        <div class="rounded-xl p-2.5 border border-slate-400/20" style="background:var(--bg-surface-alt);"><div class="opacity-65">Students</div><div class="text-lg font-black">${res.rows.length}</div></div>
        <div class="rounded-xl p-2.5 border border-slate-400/20" style="background:var(--bg-surface-alt);"><div class="opacity-65">Pass Rate</div><div class="text-lg font-black text-emerald-600">${res.passRate}% (${res.passedCount}/${res.validCount})</div></div>
        <div class="rounded-xl p-2.5 border border-slate-400/20" style="background:var(--bg-surface-alt);"><div class="opacity-65">Avg Acc</div><div class="text-lg font-black text-sky-600">${res.avgAcc}%</div></div>
        <div class="rounded-xl p-2.5 border border-slate-400/20" style="background:var(--bg-surface-alt);"><div class="opacity-65">Avg Speed</div><div class="text-lg font-black text-violet-600">${res.avgSpeed}</div></div>
      `;
    }
    if (weakEl) {
      if (res.topWeakKeys.length) {
        weakEl.classList.remove('hidden');
        const layout = getActiveLayout();
        const labels = res.topWeakKeys.map(w => `${getKeyPrimarySymbol(w.code, layout)} (${w.count})`).join(' · ');
        weakEl.textContent = `🎯 Class Top Weak Keys: ${labels}`;
      } else {
        weakEl.classList.add('hidden');
      }
    }
    if (tbody) {
      tbody.innerHTML = res.rows.map(r => `
        <tr>
          <td class="px-3 py-2 font-bold">${escapeHtml(r.student)}${r.attempts > 1 ? ` <span class="opacity-50">(${r.attempts}×)</span>` : ''}</td>
          <td class="px-3 py-2 font-bold ${r.passed ? 'text-emerald-600' : 'text-amber-600'}">${r.passed ? '✅ PASS' : '↻ RETRY'}</td>
          <td class="px-3 py-2 font-black">${r.grade}</td>
          <td class="px-3 py-2 tabular-nums">${r.acc.toFixed(1)}%</td>
          <td class="px-3 py-2 tabular-nums">${r.speed}</td>
          <td class="px-3 py-2 font-mono tabular-nums">${formatSecondsMMSS(r.timeSec)}</td>
          <td class="px-3 py-2 font-bold ${r.valid ? 'text-emerald-600' : 'text-rose-600'}">${r.valid ? '🔒 OK' : '⚠️ TAMPERED'}</td>
        </tr>
      `).join('');
    }
    tblWrap?.classList.remove('hidden');
    csvBtn?.classList.remove('hidden');
  });

  document.getElementById('btn-hw-export-csv')?.addEventListener('click', () => {
    if (_lastGradedResult && _lastGradedResult.rows.length) {
      exportGradedRowsToCSV(_lastGradedResult.rows, 'TypingStudio_ClassGrades');
    }
  });

  document.getElementById('btn-hw-export-lb-png')?.addEventListener('click', () => {
    if (_lastGradedResult && _lastGradedResult.rows.length && typeof exportClassLeaderboardPNG === 'function') {
      const titleInput = document.getElementById('hw-title-input')?.value?.trim() || '班級打字英雄榜';
      exportClassLeaderboardPNG(_lastGradedResult.rows, titleInput);
    }
  });

  document.getElementById('btn-hw-copy-lb-link')?.addEventListener('click', async (e) => {
    if (!_lastGradedResult || !_lastGradedResult.rows.length || typeof encodeClassLeaderboardHash !== 'function') return;
    const titleInput = document.getElementById('hw-title-input')?.value?.trim() || '班級打字英雄榜';
    const hash = encodeClassLeaderboardHash(_lastGradedResult.rows, titleInput);
    const isLocal = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    const base = isLocal ? 'https://peterkuo.github.io/typing-studio/' : `${location.origin}${location.pathname}`;
    const fullUrl = `${base}${hash}`;
    const button = e.currentTarget;
    try { await navigator.clipboard.writeText(fullUrl); } catch { return; }
    button.textContent = t('optVoiceCopiedBtn');
    setTimeout(() => { button.textContent = t(button.dataset.i18n); }, 1800);
    const weakEl = document.getElementById('hw-grade-weak-bar');
    if (weakEl) {
      weakEl.classList.remove('hidden');
      weakEl.textContent = t('hwCopyLbLinkDone');
    }
  });

  // Tab 3: 學生領取作業
  document.getElementById('btn-hw-start-join')?.addEventListener('click', async () => {
    const stu = document.getElementById('hw-student-name-input')?.value.trim();
    if (stu) saveStudentLabel(stu);
    const raw = document.getElementById('hw-join-code-input')?.value.trim();
    const msgEl = document.getElementById('hw-join-msg');
    const hw = await decodeHomeworkCode(raw);
    if (!hw) {
      if (msgEl) msgEl.textContent = '❌ Invalid assignment link or code.';
      return;
    }
    if (msgEl) msgEl.textContent = '';
    startHomeworkAssignment(hw);
  });

  document.getElementById('hw-import-json-file')?.addEventListener('change', async (e) => {
    const stu = document.getElementById('hw-student-name-input')?.value.trim();
    if (stu) saveStudentLabel(stu);
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const text = await file.text();
    const hw = await decodeHomeworkCode(text);
    const msgEl = document.getElementById('hw-join-msg');
    if (!hw) {
      if (msgEl) msgEl.textContent = '❌ Invalid .hw.json file.';
      return;
    }
    if (msgEl) msgEl.textContent = '';
    startHomeworkAssignment(hw);
    e.target.value = '';
  });

  // 作業開場確認卡按鈕
  document.getElementById('btn-hw-brief-start')?.addEventListener('click', () => {
    const stu = document.getElementById('hw-brief-student')?.value.trim();
    if (stu) saveStudentLabel(stu);
    document.getElementById('hw-briefing-modal')?.classList.add('hidden');
    if (_pendingHashHw) startHomeworkAssignment(_pendingHashHw);
  });
  document.getElementById('btn-hw-brief-cancel')?.addEventListener('click', () => {
    document.getElementById('hw-briefing-modal')?.classList.add('hidden');
    _pendingHashHw = null;
    try {
      if (typeof history !== 'undefined' && /#hw=/.test(location.hash || '')) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    } catch (_) {}
  });

  // 完賽結算彈窗按鈕
  document.getElementById('btn-hw-copy-submission')?.addEventListener('click', async (e) => {
    const val = document.getElementById('hw-done-code-output')?.value || '';
    try { await navigator.clipboard.writeText(val); } catch (_) {}
    const orig = e.target.textContent;
    e.target.textContent = '✅';
    setTimeout(() => { e.target.textContent = orig; }, 1400);
  });
  document.getElementById('btn-hw-open-share')?.addEventListener('click', () => {
    document.getElementById('hw-complete-modal')?.classList.add('hidden');
    openShareCardStudio(_lastHwSummary);
  });
  document.getElementById('btn-hw-retry')?.addEventListener('click', () => {
    if (state.activeHomework) startHomeworkAssignment(state.activeHomework);
  });
  document.getElementById('btn-hw-close-done')?.addEventListener('click', () => {
    document.getElementById('hw-complete-modal')?.classList.add('hidden');
    exitHomeworkAssignment();
  });

  // 分享戰報工作室彈窗按鈕
  document.getElementById('btn-close-share')?.addEventListener('click', () => {
    document.getElementById('share-card-modal')?.classList.add('hidden');
  });
  document.querySelectorAll('.share-style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      _shareCardState.style = btn.dataset.cardStyle;
      syncShareCardStudioUI();
    });
  });
  document.querySelectorAll('.share-ratio-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      _shareCardState.ratio = btn.dataset.cardRatio;
      syncShareCardStudioUI();
    });
  });

  // 成績來源與自訂評分標準即時重繪
  document.getElementById('share-source-select')?.addEventListener('change', (e) => {
    _shareCardState.sourceIdx = e.target.value;
    redrawShareCardPreview();
  });
  const SHARE_PRESETS = {
    beginner: { acc: 85, speed: 20 },
    standard: { acc: 90, speed: 40 },
    advanced: { acc: 95, speed: 80 },
    acc_only: { acc: 90, speed: 0 }
  };
  document.getElementById('share-preset-select')?.addEventListener('change', (e) => {
    const p = SHARE_PRESETS[e.target.value];
    if (p) {
      _shareCardState.passAcc = p.acc;
      _shareCardState.passSpeed = p.speed;
      const accEl = document.getElementById('share-pass-acc');
      const spdEl = document.getElementById('share-pass-speed');
      if (accEl) accEl.value = p.acc;
      if (spdEl) spdEl.value = p.speed;
      redrawShareCardPreview();
    }
  });
  const onShareCriteriaInput = () => {
    const accEl = document.getElementById('share-pass-acc');
    const spdEl = document.getElementById('share-pass-speed');
    const preEl = document.getElementById('share-preset-select');
    _shareCardState.passAcc = Math.max(50, Math.min(100, Number(accEl?.value) || 90));
    _shareCardState.passSpeed = Math.max(0, Number(spdEl?.value) || 0);
    if (preEl) preEl.value = 'custom';
    redrawShareCardPreview();
  };
  document.getElementById('share-pass-acc')?.addEventListener('input', onShareCriteriaInput);
  document.getElementById('share-pass-speed')?.addEventListener('input', onShareCriteriaInput);
  const copyShareCanvasToClipboard = () => new Promise((resolve) => {
    const canvas = document.getElementById('share-card-preview');
    if (!canvas || !navigator.clipboard || typeof ClipboardItem === 'undefined') {
      resolve(false);
      return;
    }
    canvas.toBlob(async (blob) => {
      if (!blob) { resolve(false); return; }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        resolve(true);
      } catch (_) {
        resolve(false);
      }
    }, 'image/png');
  });

  const getSharePublicUrl = () => {
    const kb = getActiveLayout();
    const langSlugMap = {
      zhuyin: 'zh-tw', en_qwerty: 'en', hi_inscript: 'hi', th_kedmanee: 'th',
      pt_qwerty: 'pt', es_qwerty: 'es', id_qwerty: 'id', ja_romaji: 'ja',
      ko_2set: 'ko', zh_pinyin: 'zh-cn', vi_telex: 'vi', de_qwertz: 'de',
      fr_azerty: 'fr', it_qwerty: 'it', tr_q: 'tr', ru_jcuken: 'ru', ar_101: 'ar'
    };
    const slug = langSlugMap[kb];
    return slug ? `https://peterkuo.github.io/typing-studio/lang/${slug}/` : 'https://peterkuo.github.io/typing-studio/';
  };

  const buildSocialShareText = () => {
    const p = buildShareCardPayload(_shareCardState.context);
    const unit = t('shareSpeedUnit') || 'kpm';
    const url = getSharePublicUrl();
    const tmpl = t('shareSocialCaption') || '🏆 I reached Rank {grade} on Typing Studio! {acc}% Acc · {speed} {unit} ({kb}) 🔥 Free 17-language touch typing — come challenge me!';
    const text = tmpl
      .replace('{grade}', p.grade || 'A')
      .replace('{acc}', String(p.acc ?? 0))
      .replace('{speed}', String(p.speed ?? 0))
      .replace('{unit}', unit)
      .replace('{kb}', p.kbLabel || '');
    return { text, url, fullText: `${text}\n${url}`, payload: p };
  };

  document.getElementById('btn-share-download')?.addEventListener('click', () => {
    const canvas = document.getElementById('share-card-preview');
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `TypingStudio_${_shareCardState.style}_${_shareCardState.ratio}_${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
    document.getElementById('share-card-status').textContent = t('repExportDone');
  });
  document.getElementById('btn-share-copy-img')?.addEventListener('click', async () => {
    const ok = await copyShareCanvasToClipboard();
    document.getElementById('share-card-status').textContent = ok
      ? (t('shareCopyImgOk') || '✅ Image copied to clipboard!')
      : (t('shareCopyImgFallback') || '💡 Please use Download PNG.');
  });
  /* online-only */
  document.getElementById('btn-share-copy-text')?.addEventListener('click', async () => {
    const { fullText } = buildSocialShareText();
    try {
      await navigator.clipboard.writeText(fullText);
      document.getElementById('share-card-status').textContent = t('shareCopyTextOk') || '✅ Share caption copied!';
    } catch (_) {
      document.getElementById('share-card-status').textContent = fullText;
    }
  });
  document.getElementById('btn-share-native')?.addEventListener('click', () => {
    const canvas = document.getElementById('share-card-preview');
    if (!canvas) return;
    const { text, url, fullText } = buildSocialShareText();
    const statusEl = document.getElementById('share-card-status');
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const filename = `TypingStudio_${_shareCardState.style}_${new Date().toISOString().slice(0, 10)}.png`;
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'Typing Studio', text: fullText });
          if (statusEl) statusEl.textContent = t('shareNativeDone') || '✅ Shared!';
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      } else if (navigator.share) {
        try {
          await copyShareCanvasToClipboard();
          await navigator.share({ title: 'Typing Studio', text, url });
          if (statusEl) statusEl.textContent = t('shareNativeDone') || '✅ Shared!';
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      // 桌面不支援 Web Share 傳檔時：自動下載高畫質 PNG＋複製文案
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = filename;
      a.click();
      try { await navigator.clipboard.writeText(fullText); } catch (_) {}
      if (statusEl) statusEl.textContent = t('shareNativeFallback') || '📥 PNG downloaded & caption copied — ready to upload to IG / Stories!';
    }, 'image/png');
  });

  document.querySelectorAll('.social-share-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const platform = btn.dataset.socialShare;
      const { text, url, fullText } = buildSocialShareText();
      const copied = await copyShareCanvasToClipboard();
      let shareUrl = '';
      if (platform === 'line') {
        shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
      } else if (platform === 'x') {
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=TypingStudio,TouchTyping`;
      } else if (platform === 'threads') {
        shareUrl = `https://www.threads.net/intent/post?text=${encodeURIComponent(fullText)}`;
      } else if (platform === 'facebook') {
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
      } else if (platform === 'whatsapp') {
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullText)}`;
      } else if (platform === 'telegram') {
        shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
      } else if (platform === 'reddit') {
        shareUrl = `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`;
      }
      if (shareUrl) window.open(shareUrl, '_blank', 'noopener,noreferrer');
      const statusEl = document.getElementById('share-card-status');
      if (statusEl) {
        statusEl.textContent = copied
          ? (t('shareSocialImgCopied') || '✅ Image copied! Press Ctrl+V in the share window to attach your card.')
          : (t('shareSocialOpened') || '🚀 Share window opened! Download PNG to attach your card.');
      }
    });
  });

  /* end-online */
  window.addEventListener('hashchange', checkHomeworkUrlHash);

  document.getElementById('btn-visible-langs-all')?.addEventListener('click', (e) => {
    urlOnlyLangs = null;
    state.options.allLangsUnlocked = true;
    state.options.visibleLangs = [];
    persistData();
    applyUiLanguage();
    e.target.blur();
  });
  document.getElementById('btn-visible-langs-current')?.addEventListener('click', (e) => {
    urlOnlyLangs = null;
    state.options.allLangsUnlocked = false;
    state.options.visibleLangs = [];
    persistData();
    applyUiLanguage();
    e.target.blur();
  });
  document.getElementById('btn-pop-compact-toggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (getVisibleLangSet()) {
      urlOnlyLangs = null;
      state.options.allLangsUnlocked = true;
      state.options.visibleLangs = [];
    } else {
      urlOnlyLangs = null;
      state.options.allLangsUnlocked = false;
      state.options.visibleLangs = [];
    }
    persistData();
    applyUiLanguage();
    e.target.blur();
  });
  document.getElementById('btn-pop-copy-compact-link')?.addEventListener('click', async (e) => {
    e.stopPropagation();
    const ui = state.options.uiLang || 'zh-TW';
    const kb = getActiveLayout();
    const visSet = getVisibleLangSet();
    const onlyList = visSet ? [...visSet] : [...new Set([ui, getLayoutNativeLang(kb)])];
    const base = (location.protocol === 'http:' || location.protocol === 'https:')
      ? (location.origin + location.pathname)
      : OFFICIAL_SHARE_URL;
    const shareUrl = `${base}?lang=${encodeURIComponent(ui)}&kb=${encodeURIComponent(kb)}&only=${encodeURIComponent(onlyList.join(','))}`;
    const ok = await copyTextSafe(shareUrl);
    showAppToast(ok ? (t('copyCompactLinkDone') || '✅ Link copied!') : (t('shareAppFail') || shareUrl), 1800);
    e.target.blur();
  });

  // R053 全站分享按鈕（置於「？」說明彈窗頂端，零主頁干擾、零私密參數外洩）
  document.getElementById('btn-share-app')?.addEventListener('click', async (e) => {
    const shareBtn = e.currentTarget;
    const url = OFFICIAL_SHARE_URL;
    const title = t('appTitle') || 'Typing Studio';
    const text = t('shareAppText') || 'Free, ad-free, 100% offline 17-keyboard touch typing tutor — Typing Studio';
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        showAppToast(t('shareAppCopied') || '✅ Link shared', 1800);
        shareBtn?.blur();
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          shareBtn?.blur();
          return;
        }
      }
    }
    const ok = await copyTextSafe(url);
    showAppToast(ok ? (t('shareAppCopied') || '✅ Link copied') : (t('shareAppFail') || 'Could not copy'), 1800);
    shareBtn?.blur();
  });

  // 全域錯誤逃生出口（未預期例外時顯示友善提示與重新載入／重設設定自救按鈕）
  (() => {
    const banner = document.getElementById('app-error-banner');
    const textEl = document.getElementById('app-error-text');
    const reloadBtn = document.getElementById('btn-err-reload');
    const resetBtn = document.getElementById('btn-err-reset');
    if (!banner || !textEl || !reloadBtn || !resetBtn) return;
    let shown = false;
    const shouldIgnore = (msg) => {
      if (!msg) return false;
      const s = String(msg);
      return /ResizeObserver loop|Script error\.?$|AbortError/i.test(s);
    };
    const showEscape = () => {
      if (shown) return;
      shown = true;
      textEl.textContent = (typeof t === 'function' && t('errTitle')) || 'Something unexpected happened. Your practice data is kept safe.';
      reloadBtn.textContent = (typeof t === 'function' && t('errReloadBtn')) || 'Reload';
      resetBtn.textContent = (typeof t === 'function' && t('errResetBtn')) || 'Reset settings';
      banner.hidden = false;
    };
    window.addEventListener('error', (ev) => {
      if (ev && shouldIgnore(ev.message)) return;
      showEscape();
    });
    window.addEventListener('unhandledrejection', (ev) => {
      const reason = ev && ev.reason;
      const msg = reason && (reason.name || reason.message || String(reason));
      if (shouldIgnore(msg)) return;
      showEscape();
    });
    reloadBtn.addEventListener('click', () => {
      location.reload();
    });
    let resetArmed = false;
    let resetArmTimer = null;
    resetBtn.addEventListener('click', () => {
      const confirmMsg = (typeof t === 'function' && t('errResetConfirm')) || 'Reset all saved local settings and profiles and reload?';
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.classList.add('is-armed');
        textEl.textContent = confirmMsg;
        clearTimeout(resetArmTimer);
        resetArmTimer = setTimeout(() => {
          resetArmed = false;
          resetBtn.classList.remove('is-armed');
          textEl.textContent = (typeof t === 'function' && t('errTitle')) || 'Something unexpected happened. Your practice data is kept safe.';
        }, 5000);
        return;
      }
      clearTimeout(resetArmTimer);
      try {
        localStorage.removeItem(PROFILES_STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
        localStorage.removeItem('typing_studio_student_label');
      } catch { /* ignore storage errors */ }
      location.reload();
    });
  })();

  // ℹ️ 使用說明與關於彈窗控制
  const aboutModal = document.getElementById('about-modal');
  const openAboutModal = (tab = 'guide') => {
    if (!aboutModal) return;
    ['guide', 'about'].forEach(name => {
      document.getElementById(`about-pane-${name}`)?.classList.toggle('hidden', name !== tab);
    });
    document.querySelectorAll('.about-tab-btn').forEach(btn => {
      const active = btn.dataset.aboutTab === tab;
      btn.className = active
        ? 'about-tab-btn px-3 py-1.5 rounded-lg font-bold bg-sky-600 text-white transition cursor-pointer'
        : 'about-tab-btn px-3 py-1.5 rounded-lg font-bold opacity-75 hover:opacity-100 hover:bg-slate-400/15 transition cursor-pointer';
    });
    aboutModal.classList.remove('hidden');
  };
  document.getElementById('btn-open-about')?.addEventListener('click', (e) => { openAboutModal('guide'); e.target.blur(); });
  document.getElementById('btn-opt-open-about')?.addEventListener('click', (e) => { openAboutModal('about'); e.target.blur(); });
  document.getElementById('btn-close-about')?.addEventListener('click', () => aboutModal?.classList.add('hidden'));
  document.getElementById('btn-close-about-footer')?.addEventListener('click', () => aboutModal?.classList.add('hidden'));
  document.querySelectorAll('.about-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => openAboutModal(btn.dataset.aboutTab));
  });

  // 🏆 班級英雄榜分享連結 (#lb=...) 頒獎彈窗控制
  let _activeSharedLbKb = null;
  const openClassLeaderboardFromHash = () => {
    if (typeof decodeClassLeaderboardHash !== 'function') return;
    const lb = decodeClassLeaderboardHash(location.hash || '');
    if (!lb || !lb.rows.length) return;
    _activeSharedLbKb = lb.kb;
    const modal = document.getElementById('class-lb-modal');
    const titleEl = document.getElementById('class-lb-modal-title');
    const metaEl = document.getElementById('class-lb-modal-meta');
    const podEl = document.getElementById('class-lb-podium');
    const restEl = document.getElementById('class-lb-rest');
    if (!modal || !podEl || !restEl) return;

    if (titleEl) titleEl.textContent = `🏆 ${lb.title}`;
    const kbMeta = (typeof KEYBOARD_LAYOUTS !== 'undefined' && KEYBOARD_LAYOUTS.find(k => k.id === lb.kb)) || { flag: '', nativeLabel: lb.kb };
    if (metaEl) metaEl.textContent = `${kbMeta.flag} ${kbMeta.nativeLabel}${lb.date ? ` · ${lb.date}` : ''}`;

    const podOrder = [
      { idx: 1, medal: '🥈 #2', cls: 'py-3 border-slate-400/40 bg-slate-400/10' },
      { idx: 0, medal: '🥇 #1', cls: 'py-5 border-amber-400/70 bg-amber-500/15' },
      { idx: 2, medal: '🥉 #3', cls: 'py-2.5 border-orange-400/40 bg-orange-500/10' }
    ];
    podEl.innerHTML = podOrder.map(p => {
      const r = lb.rows[p.idx];
      if (!r) return '<div></div>';
      return `
        <div class="rounded-xl border ${p.cls} px-2 text-center flex flex-col items-center gap-0.5">
          <div class="text-sm font-black">${p.medal}</div>
          <div class="text-xs sm:text-sm font-bold truncate w-full">${escapeHtml(r.student)}</div>
          <div class="text-base sm:text-lg font-black text-sky-600 dark:text-sky-400 tabular-nums">${r.speed}</div>
          <div class="text-[11px] font-bold ${r.acc === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'opacity-75'}">${r.acc === 100 ? '🎯 100%' : `${r.acc}%`}</div>
        </div>
      `;
    }).join('');

    const restRows = lb.rows.slice(3, 15);
    restEl.innerHTML = restRows.map((r, i) => `
      <div class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border border-slate-400/20 text-xs sm:text-sm">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-7 font-black opacity-65">#${i + 4}</span>
          <span class="font-bold truncate">${escapeHtml(r.student)}</span>
        </div>
        <div class="font-bold tabular-nums shrink-0">
          <span class="text-sky-600 dark:text-sky-400">${r.speed} ${t('speedUnit')}</span>
          <span class="mx-1 opacity-40">·</span>
          <span>${r.acc}%</span>
        </div>
      </div>
    `).join('');

    modal.classList.remove('hidden');
  };

  document.getElementById('btn-close-class-lb')?.addEventListener('click', () => {
    document.getElementById('class-lb-modal')?.classList.add('hidden');
  });
  document.getElementById('btn-class-lb-challenge')?.addEventListener('click', () => {
    document.getElementById('class-lb-modal')?.classList.add('hidden');
    if (_activeSharedLbKb && typeof LESSONS_BY_LAYOUT !== 'undefined' && LESSONS_BY_LAYOUT[_activeSharedLbKb]) {
      switchKeyboardLayout(_activeSharedLbKb);
    }
    switchTab('words');
  });
  openClassLeaderboardFromHash();
  window.addEventListener('hashchange', openClassLeaderboardFromHash);

  // ==================== 🏁 多人即時賽車對戰 UI 綁定與詞組橋接 ====================
  window.setMpStatusMsg = (msg) => {
    const el = document.getElementById('mp-status-msg');
    if (el) el.textContent = msg || '';
  };

  window.updateMpModalUI = () => {
    if (typeof MpState === 'undefined') return;
    const inLobby = MpState.status !== 'idle';
    document.getElementById('mp-pane-entry')?.classList.toggle('hidden', inLobby);
    document.getElementById('mp-pane-lobby')?.classList.toggle('hidden', !inLobby);
    if (!inLobby) return;

    const codeEl = document.getElementById('mp-lobby-code');
    if (codeEl) codeEl.textContent = MpState.roomCode || '------';
    const list = Object.values(MpState.players || {});
    const cntEl = document.getElementById('mp-player-count');
    if (cntEl) cntEl.textContent = `${list.length} 人`;
    const playersEl = document.getElementById('mp-lobby-players');
    if (playersEl) {
      playersEl.innerHTML = list.map(p => `
        <div class="flex items-center justify-between px-3 py-1.5 rounded-xl border ${p.id === MpState.myId ? 'border-sky-500/50 bg-sky-500/10' : 'border-slate-400/20'} text-xs font-bold">
          <div class="flex items-center gap-2 min-w-0">
            <span>${typeof buildMiniF1CarSvg === 'function' ? buildMiniF1CarSvg(p.colorIdx) : '🏎️'}</span>
            <span class="truncate">${escapeHtml(p.name)}</span>
          </div>
          <span class="text-[11px] opacity-75 shrink-0">${p.isHost ? '👑 房主' : '🎮 挑戰者'}</span>
        </div>
      `).join('');
    }
    document.getElementById('btn-mp-start-race')?.classList.toggle('hidden', !MpState.isHost);
    document.getElementById('mp-wait-host-msg')?.classList.toggle('hidden', MpState.isHost);
  };

  window.pickMultiplayerRaceWords = (kb, count = 20, useFullPool = false) => {
    let pool = [];
    if (kb === 'zhuyin' && typeof wordPool !== 'undefined') pool = wordPool.map(w => w.word);
    else if (kb === 'en_qwerty' && typeof enWordPool !== 'undefined') pool = enWordPool.map(w => w.word);
    else if (kb === 'ja_romaji' && typeof jaWordPool !== 'undefined') pool = jaWordPool.map(w => w.word);
    else if (kb === 'ko_2set' && typeof koWordPool !== 'undefined') pool = koWordPool.map(w => w.word);
    else if (kb === 'es_qwerty' && typeof esWordPool !== 'undefined') pool = esWordPool.map(w => w.word);
    else if (typeof globalWordPools !== 'undefined' && Array.isArray(globalWordPools[kb])) {
      pool = globalWordPools[kb].map(w => w.word);
    }
    if (!pool.length) return ['typing', 'studio', 'speed', 'race', 'winner'];
    const slicePool = useFullPool ? pool : pool.slice(0, Math.min(pool.length, 400));
    const out = [];
    const used = new Set();
    let guard = 0;
    while (out.length < count && guard < count * 8) {
      guard++;
      const w = slicePool[Math.floor(Math.random() * slicePool.length)];
      if (!w || used.has(w)) continue;
      used.add(w);
      out.push(w);
    }
    return out;
  };

  window.pickMultiplayerLessonCodes = (kb, lessonId = 1, groupsCount = 20) => {
    const unlocked = (typeof getUnlockedKeysForLesson === 'function')
      ? getUnlockedKeysForLesson(lessonId, kb).filter(c => c !== 'Space')
      : ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL'];
    const pool = unlocked.length > 0 ? unlocked : ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL'];
    const seq = [];
    for (let g = 0; g < groupsCount; g++) {
      for (let i = 0; i < 3; i++) {
        seq.push(pool[Math.floor(Math.random() * pool.length)]);
      }
      if (g < groupsCount - 1) seq.push('Space');
    }
    return seq;
  };

  window.applyMultiplayerRacePrompt = (raceData) => {
    const kb = raceData.kb;
    if (typeof LESSONS_BY_LAYOUT !== 'undefined' && LESSONS_BY_LAYOUT[kb] && getActiveLayout() !== kb) {
      switchKeyboardLayout(kb);
    }
    document.getElementById('view-practice')?.classList.remove('hidden');
    document.getElementById('view-reports')?.classList.add('hidden');
    document.getElementById('view-options')?.classList.add('hidden');

    if (raceData.mode === 'lesson' && Array.isArray(raceData.lessonCodes)) {
      state.tab = 'words';
      const tokens = [];
      const targets = [];
      raceData.lessonCodes.forEach((code, idx) => {
        const disp = code === 'Space' ? ' ' : (typeof getKeyPrimarySymbol === 'function' ? getKeyPrimarySymbol(code, kb) : (CODE_TO_KEY[code]?.en || ''));
        const tIdx = targets.length;
        targets.push({ code, displayZh: disp, tokenIdx: idx, charIdx: 0, isArticle: true, shift: false });
        tokens.push({ ch: disp, typable: true, codes: [{ code, sym: disp, targetIndex: tIdx }], startTarget: tIdx, endTarget: tIdx });
      });
      state.articleData = { tokens, targets };
      state.flatTargets = targets;
      state.wordItems = [];
      resetRoundStats();
      renderPrompt();
      updateUI();
      return;
    }

    state.tab = 'words';
    const text = (raceData.mode === 'article' && raceData.text)
      ? raceData.text
      : (raceData.words || []).join(' ');
    const art = buildArticleTypingData(text, kb, state.options.jaRomajiStyle || 'hepburn');
    state.articleData = art;
    state.flatTargets = art.targets;
    state.wordItems = [];
    resetRoundStats();
    renderPrompt();
    updateUI();
  };

  const openMpModal = (prefillRoom = '') => {
    const modal = document.getElementById('mp-modal');
    if (!modal) return;
    const nickEl = document.getElementById('mp-nick-input');
    if (nickEl && !nickEl.value.trim()) {
      nickEl.value = (getActiveProfile() && getActiveProfile().name) || 'Player';
    }
    const roomEl = document.getElementById('mp-room-input');
    if (roomEl && prefillRoom) roomEl.value = prefillRoom.toUpperCase();
    updateMpModalUI();
    modal.classList.remove('hidden');
  };

  document.getElementById('btn-open-mp')?.addEventListener('click', (e) => {
    openMpModal();
    e.currentTarget.blur();
  });
  document.getElementById('btn-close-mp')?.addEventListener('click', () => {
    document.getElementById('mp-modal')?.classList.add('hidden');
  });
  document.getElementById('btn-mp-create')?.addEventListener('click', () => {
    const nick = document.getElementById('mp-nick-input')?.value?.trim() || (getActiveProfile() && getActiveProfile().name) || 'Host';
    const code = generateRoomCode();
    mpConnectAndJoin({ roomCode: code, isHost: true, playerName: nick });
  });
  document.getElementById('btn-mp-join')?.addEventListener('click', () => {
    const nick = document.getElementById('mp-nick-input')?.value?.trim() || (getActiveProfile() && getActiveProfile().name) || 'Player';
    const code = (document.getElementById('mp-room-input')?.value || '').trim().toUpperCase();
    if (!code || code.length < 4) {
      setMpStatusMsg('⚠️ ' + t('mpRoomCodePh'));
      return;
    }
    mpConnectAndJoin({ roomCode: code, isHost: false, playerName: nick });
  });
  const copyRoomCodeOnly = async () => {
    if (!MpState.roomCode) return;
    try { await navigator.clipboard.writeText(MpState.roomCode); } catch { return; }
    const btn = document.getElementById('btn-mp-copy-code');
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = t('optVoiceCopiedBtn');
      setTimeout(() => { btn.textContent = orig; }, 1600);
    }
  };
  document.getElementById('btn-mp-copy-code')?.addEventListener('click', copyRoomCodeOnly);
  document.getElementById('mp-lobby-code')?.addEventListener('click', copyRoomCodeOnly);
  document.getElementById('btn-mp-copy-invite')?.addEventListener('click', async (e) => {
    if (!MpState.roomCode) return;
    const isLocal = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    const base = isLocal ? 'https://peterkuo.github.io/typing-studio/' : `${location.origin}${location.pathname}`;
    const url = `${base}?room=${encodeURIComponent(MpState.roomCode)}`;
    const button = e.currentTarget;
    try { await navigator.clipboard.writeText(url); } catch { return; }
    button.textContent = t('optVoiceCopiedBtn');
    setTimeout(() => { button.textContent = t(button.dataset.i18n); }, 1800);
  });
  const doMpLeave = () => {
    mpDisconnect();
    state.articleData = null;
    document.getElementById('mp-modal')?.classList.add('hidden');
    if (state.tab === 'words') generateWordsDrill();
    else generateLessonDrill();
    updateUI();
  };
  document.getElementById('btn-mp-leave')?.addEventListener('click', doMpLeave);
  document.getElementById('btn-mp-track-leave')?.addEventListener('click', doMpLeave);
  document.getElementById('btn-mp-podium-leave')?.addEventListener('click', doMpLeave);
  document.getElementById('btn-close-mp-podium')?.addEventListener('click', () => {
    document.getElementById('mp-podium-modal')?.classList.add('hidden');
  });
  document.getElementById('btn-mp-open-share')?.addEventListener('click', () => {
    document.getElementById('mp-podium-modal')?.classList.add('hidden');
    const mp = (typeof _mp !== 'undefined') ? _mp : null;
    if (mp && mp.players && mp.myId && mp.players[mp.myId]) {
      const me = mp.players[mp.myId];
      const ranked = Object.values(mp.players).sort((a, b) => {
        if (a.finished && !b.finished) return -1;
        if (!a.finished && b.finished) return 1;
        if (a.finished && b.finished) return (a.finishTime || 9999) - (b.finishTime || 9999);
        return (b.progress || 0) - (a.progress || 0);
      });
      const myRank = Math.max(1, ranked.findIndex(p => p.id === mp.myId) + 1);
      const totalPlayers = Math.max(1, ranked.length);
      const speed = Math.round(me.kpm || 0);
      const acc = Math.round(me.acc || 100);
      const grade = (myRank === 1 && acc >= 95) ? 'S+' : (myRank === 1 || acc >= 95 ? 'S' : (acc >= 90 ? 'A' : 'B'));
      const timeSec = Math.round(me.finishTime || 0);
      openShareCardStudio({
        preferredStyle: 'holo',
        studentName: me.name || 'Player',
        hwTitle: `🏁 F1 Race #${myRank} / ${totalPlayers}`,
        teacherName: mp.roomCode ? `Room ${mp.roomCode}` : '',
        kb: getActiveLayout(),
        acc,
        speed,
        timeSec,
        grade,
        passed: true,
        verifyCode: mp.roomCode ? `RACE-${mp.roomCode}-#${myRank}` : ''
      });
    } else {
      openShareCardStudio(null);
    }
  });
  const syncMpModeControlsUI = () => {
    const mode = document.getElementById('mp-race-mode')?.value || 'top400';
    document.getElementById('mp-lesson-wrap')?.classList.toggle('hidden', mode !== 'lesson');
    document.getElementById('mp-article-wrap')?.classList.toggle('hidden', mode !== 'article');
    document.getElementById('mp-word-count-wrap')?.classList.toggle('hidden', mode === 'article');
  };
  document.getElementById('mp-race-mode')?.addEventListener('change', syncMpModeControlsUI);
  document.getElementById('btn-mp-fill-sample')?.addEventListener('click', () => {
    const ta = document.getElementById('mp-article-input');
    const kb = getActiveLayout();
    if (ta && typeof TEACHER_SAMPLE_ARTICLES !== 'undefined') {
      ta.value = TEACHER_SAMPLE_ARTICLES[kb] || TEACHER_SAMPLE_ARTICLES.en_qwerty || '';
    }
  });
  syncMpModeControlsUI();

  const doHostStart = () => {
    const mode = document.getElementById('mp-race-mode')?.value || 'top400';
    const wordCount = Number(document.getElementById('mp-word-count')?.value) || 20;
    const lessonId = Number(document.getElementById('mp-lesson-id')?.value) || 1;
    const customText = document.getElementById('mp-article-input')?.value || '';
    mpHostStartRace({ mode, wordCount, lessonId, customText });
  };
  document.getElementById('btn-mp-start-race')?.addEventListener('click', doHostStart);
  document.getElementById('btn-mp-rematch')?.addEventListener('click', doHostStart);

  // 若網址帶有 ?room=XXXXXX 邀請參數，自動開啟多人對戰大廳並預填房號
  try {
    const mpRoomParam = new URLSearchParams(window.location.search).get('room');
    if (mpRoomParam && /^[A-Za-z0-9]{4,8}$/.test(mpRoomParam.trim())) {
      openMpModal(mpRoomParam.trim());
    }
  } catch (_) {}
}

// =============================================================================
// ⏱️ 限時測驗引擎 (30s / 60s / 3m Timed Typing Test)
// =============================================================================
const timedTest = {
  durationSec: 0,
  running: false,
  startedAt: 0,
  endAt: 0,
  timerId: null,
  totalTyped: 0,
  totalErrors: 0
};

function formatTimedClock(secFloat) {
  const s = Math.max(0, Math.ceil(secFloat));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function updateTimedPillUI() {
  const pill = document.getElementById('hud-timed-pill');
  const clock = document.getElementById('hud-timed-clock');
  if (!pill || !clock) return;
  const active = timedTest.durationSec > 0 && !state.activeHomework && (state.tab === 'lessons' || state.tab === 'words');
  pill.classList.toggle('hidden', !active);
  if (!active) return;

  const remSec = timedTest.running
    ? Math.max(0, (timedTest.endAt - Date.now()) / 1000)
    : timedTest.durationSec;
  clock.textContent = `⏱️ ${formatTimedClock(remSec)}`;
  const urgent = timedTest.running && remSec <= 5;
  pill.classList.toggle('text-rose-600', urgent);
  pill.classList.toggle('border-rose-500/60', urgent);
  pill.classList.toggle('bg-rose-500/15', urgent);
}

function stopTimedTimer() {
  if (timedTest.timerId) {
    clearInterval(timedTest.timerId);
    timedTest.timerId = null;
  }
  timedTest.running = false;
}

function resetTimedTestRun() {
  stopTimedTimer();
  timedTest.startedAt = 0;
  timedTest.endAt = 0;
  timedTest.totalTyped = 0;
  timedTest.totalErrors = 0;
  updateTimedPillUI();
}

function setTimedTestMode(sec) {
  timedTest.durationSec = Math.max(0, Number(sec) || 0);
  resetTimedTestRun();
  const sel = document.getElementById('timed-mode-select');
  if (sel) sel.value = String(timedTest.durationSec);
  if (state.tab === 'words') generateWordsDrill();
  else if (state.tab === 'lessons') generateLessonDrill();
  updateTimedPillUI();
}

function startTimedTestIfArmed() {
  if (timedTest.durationSec <= 0 || timedTest.running || state.activeHomework) return;
  if (typeof MpState !== 'undefined' && MpState.status === 'racing') return;
  timedTest.running = true;
  timedTest.startedAt = Date.now();
  timedTest.endAt = timedTest.startedAt + timedTest.durationSec * 1000;
  timedTest.totalTyped = 0;
  timedTest.totalErrors = 0;
  updateTimedPillUI();
  timedTest.timerId = setInterval(() => {
    const rem = timedTest.endAt - Date.now();
    updateTimedPillUI();
    if (rem <= 0) {
      finishTimedTest();
    }
  }, 200);
}

function finishTimedTest() {
  if (!timedTest.running) return;
  const durSec = timedTest.durationSec;
  const typed = timedTest.totalTyped;
  const errs = timedTest.totalErrors;
  stopTimedTimer();

  const mins = Math.max(durSec / 60, 0.01);
  const kpm = Math.round(typed / mins);
  const wpm = Math.round(kpm / 5);
  const total = typed + errs;
  const acc = total > 0 ? Math.round((typed / total) * 100) : 100;
  const grade = (acc >= 97 && wpm >= 60) ? 'S+' : (acc >= 95 && wpm >= 40 ? 'S' : (acc >= 90 ? 'A' : 'B'));

  const kb = getActiveLayout();
  const kbSt = getLayoutStats(kb);
  const labelDur = durSec >= 60 ? `${Math.round(durSec / 60)}m` : `${durSec}s`;
  kbSt.history.push({
    date: new Date().toISOString().slice(0, 16).replace('T', ' '),
    mode: `⏱️ ${labelDur} Test (${wpm} WPM)`,
    speed: kpm,
    accuracy: acc,
    keys: typed
  });
  if (kbSt.history.length > 60) kbSt.history = kbSt.history.slice(-60);
  persistData();

  if (typeof playVictoryChord === 'function') playVictoryChord();
  const profile = (typeof getActiveProfile === 'function') ? getActiveProfile() : null;
  const stuName = (profile && profile.name) || 'Player';
  const speedText = kb !== 'zhuyin' ? `${wpm} WPM · ${kpm}` : `${kpm}`;
  showBanner(`⏱️ ${labelDur} — ${speedText} (${acc}%)`, true);

  resetTimedTestRun();
  if (typeof openShareCardStudio === 'function') {
    openShareCardStudio({
      preferredStyle: 'holo',
      studentName: stuName,
      hwTitle: `⏱️ ${labelDur} Timed Test (${wpm} WPM)`,
      kb,
      acc,
      speed: kpm,
      timeSec: durSec,
      totalKeys: typed,
      grade,
      passed: acc >= 90,
      verifyCode: `TIMED-${labelDur}-${wpm}WPM-${acc}%`
    });
  }
}

function initTimedTestUI() {
  document.getElementById('timed-mode-select')?.addEventListener('change', (e) => {
    setTimedTestMode(Number(e.target.value) || 0);
    e.target.blur();
  });
  document.getElementById('btn-timed-reset')?.addEventListener('click', (e) => {
    resetTimedTestRun();
    if (state.tab === 'words') generateWordsDrill();
    else if (state.tab === 'lessons') generateLessonDrill();
    e.target.blur();
  });
  updateTimedPillUI();
}

// =============================================================================
// ✋ 單手盲打範本、Shift 雙層即時高亮、今日目標、錯字單字本與手機直拿提示
// =============================================================================
function renderDailyGoalAndMistakeBook(layoutId) {
  const DAILY_TARGET = 300;
  const todayKey = new Date().toISOString().slice(0, 10);
  const todayKeys = (saved.dailyKeys && saved.dailyKeys[todayKey]) || 0;
  const pct = Math.min(100, Math.round((todayKeys / DAILY_TARGET) * 100));
  const subEl = document.getElementById('daily-goal-sub');
  const badgeEl = document.getElementById('daily-goal-badge');
  const barEl = document.getElementById('daily-goal-bar');
  if (subEl) subEl.textContent = `${todayKeys} / ${DAILY_TARGET} ${t('repTotalKeys') || 'keys'}`;
  if (badgeEl) badgeEl.textContent = pct >= 100 ? `✅ ${pct}%` : `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;

  const kbSt = getLayoutStats(layoutId);
  const mwObj = (kbSt && kbSt.mistakeWords && typeof kbSt.mistakeWords === 'object') ? kbSt.mistakeWords : {};
  const sorted = Object.entries(mwObj).sort((a, b) => b[1] - a[1]);
  const descEl = document.getElementById('mistake-book-desc');
  const pillsEl = document.getElementById('mistake-words-pills');
  const pracBtn = document.getElementById('btn-practice-mistakes');
  const clrBtn = document.getElementById('btn-clear-mistakes');
  if (descEl) {
    descEl.textContent = sorted.length > 0
      ? (t('mistakeBookCount') || '{n} words collected for targeted review').replace('{n}', String(sorted.length))
      : (t('mistakeBookEmpty') || 'No missed words yet — keep it up!');
  }
  if (pracBtn) pracBtn.disabled = sorted.length === 0;
  if (clrBtn) clrBtn.classList.toggle('hidden', sorted.length === 0);
  if (pillsEl) {
    pillsEl.innerHTML = sorted.slice(0, 12).map(([w, cnt]) =>
      `<span class="px-2 py-0.5 rounded-lg text-xs font-bold border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300">${escapeHtml(w)} <span class="opacity-65">×${cnt}</span></span>`
    ).join('');
  }
}

function renderActiveFingersStrip() {
  const strip = document.getElementById('active-fingers-strip');
  if (!strip || typeof getAssignedCodesByFinger !== 'function' || typeof ALL_10_FINGERS === 'undefined') return;
  const assigned = getAssignedCodesByFinger(state.options.fingerOverrides);
  const disabledSet = new Set(Array.isArray(state.options.disabledFingers) ? state.options.disabledFingers : []);
  const isFingerOn = (fid) => {
    if (disabledSet.has(fid)) return false;
    if (fid === 'lthumb') {
      const lHandHasOther = ['lp', 'lr', 'lm', 'li'].some(f => !disabledSet.has(f) && (assigned[f] || []).length > 0);
      return lHandHasOther || (assigned.lthumb || []).length > 0;
    }
    if (fid === 'rthumb') {
      const rHandHasOther = ['ri', 'rm', 'rr', 'rp'].some(f => !disabledSet.has(f) && (assigned[f] || []).length > 0);
      return rHandHasOther || (assigned.rthumb || []).length > 0;
    }
    return (assigned[fid] || []).length > 0;
  };
  const activeFingers = ALL_10_FINGERS.filter(isFingerOn);
  const palette = (typeof getActiveKeyboardPalette === 'function') ? getActiveKeyboardPalette() : {};

  strip.innerHTML = ALL_10_FINGERS.map(fid => {
    const cnt = (assigned[fid] || []).length;
    const isOn = isFingerOn(fid);
    const label = (typeof getFingerName === 'function') ? getFingerName(fid) : fid;
    const pStyle = palette[fid] || { bg: 'transparent', border: 'rgba(148,163,184,0.4)' };
    return `
      <button type="button" data-toggle-finger="${fid}"
              class="px-2 py-1.5 rounded-lg border text-left text-[11px] font-bold flex items-center justify-between gap-1 transition cursor-pointer ${isOn ? '' : 'opacity-45 line-through'}"
              style="${isOn ? `border-color:${pStyle.border}; background:${pStyle.bg}; color:${pStyle.text || 'inherit'};` : 'border-color:rgba(148,163,184,0.35);'}">
        <span class="truncate">${isOn ? '✓' : '✕'} ${escapeHtml(label)}</span>
        <span class="tabular-nums text-[10px] opacity-80 shrink-0">${cnt}</span>
      </button>
    `;
  }).join('');

  strip.querySelectorAll('button[data-toggle-finger]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const fid = btn.dataset.toggleFinger;
      const curSet = new Set(activeFingers);
      const nextDisabled = new Set(disabledSet);
      if (curSet.has(fid)) {
        if (curSet.size <= 1) return; // 至少保留 1 根可用手指
        curSet.delete(fid);
        nextDisabled.add(fid);
        state.options.disabledFingers = [...nextDisabled];
        state.options.fingerOverrides = buildOverridesForActiveFingers([...curSet], state.options.fingerOverrides);
      } else {
        nextDisabled.delete(fid);
        state.options.disabledFingers = [...nextDisabled];
        const ov = { ...(state.options.fingerOverrides || {}) };
        if (fid === 'lthumb' || fid === 'rthumb') {
          const otherThumb = fid === 'lthumb' ? 'rthumb' : 'lthumb';
          if (!nextDisabled.has(otherThumb) && (!ov.Space || ov.Space === otherThumb)) {
            delete ov.Space; // 雙大拇指皆可用時回到預設雙拇指共用
          } else if (!ov.Space || (ov.Space !== 'lthumb' && ov.Space !== 'rthumb')) {
            ov.Space = fid;
          }
        } else {
          Object.keys(CODE_TO_KEY).forEach(code => {
            if (CODE_TO_KEY[code] && CODE_TO_KEY[code].zone === fid) delete ov[code];
          });
        }
        state.options.fingerOverrides = ov;
      }
      persistData();
      syncFingerPrefsUI();
      updateUI();
      e.target.blur();
    });
  });

  // 同步 Space 3 態大拇指快捷鈕 (雙大拇指 / 只用左 / 只用右)
  const spEff = getEffectiveKeyInfo('Space', state.options.fingerOverrides);
  const spZone = spEff ? spEff.zone : 'thumb';
  document.querySelectorAll('.space-thumb-btn').forEach(btn => {
    const active = btn.dataset.spaceThumb === spZone;
    btn.classList.toggle('bg-sky-600', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border-sky-600', active);
    btn.classList.toggle('border-slate-400/30', !active);
  });
}

function initPhase2AccessibilityAndLearning() {
  // 1. 純左手 / 純右手單手盲打範本
  document.getElementById('btn-preset-left-only')?.addEventListener('click', (e) => {
    if (typeof buildOneHandOverrides === 'function') {
      state.options.fingerOverrides = buildOneHandOverrides('left');
      state.options.disabledFingers = ['rthumb', 'ri', 'rm', 'rr', 'rp'];
      persistData();
      syncFingerPrefsUI();
      updateUI();
      showBanner(t('optFingerLeftOnly') || '🤚 Left-Hand Only Mode', true);
    }
    e.target.blur();
  });
  document.getElementById('btn-preset-right-only')?.addEventListener('click', (e) => {
    if (typeof buildOneHandOverrides === 'function') {
      state.options.fingerOverrides = buildOneHandOverrides('right');
      state.options.disabledFingers = ['lp', 'lr', 'lm', 'li', 'lthumb'];
      persistData();
      syncFingerPrefsUI();
      updateUI();
      showBanner(t('optFingerRightOnly') || '✋ Right-Hand Only Mode', true);
    }
    e.target.blur();
  });

  // Space 3 態大拇指快捷切換（不影響未停用的另一隻大拇指正常顯示！）
  document.querySelectorAll('.space-thumb-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const mode = btn.dataset.spaceThumb;
      const ov = { ...(state.options.fingerOverrides || {}) };
      const dis = new Set(Array.isArray(state.options.disabledFingers) ? state.options.disabledFingers : []);
      if (mode === 'thumb') {
        delete ov.Space;
        dis.delete('lthumb');
        dis.delete('rthumb');
      } else {
        ov.Space = mode;
        dis.delete(mode);
      }
      state.options.fingerOverrides = ov;
      state.options.disabledFingers = [...dis];
      persistData();
      syncFingerPrefsUI();
      updateUI();
      e.target.blur();
    });
  });

  // 2. Shift 鍵按下時即時高亮鍵帽右上角的 Shift 層字元
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') document.body.classList.add('shift-held');
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') document.body.classList.remove('shift-held');
  });
  window.addEventListener('blur', () => document.body.classList.remove('shift-held'));

  // 3. 錯字單字本一鍵特訓 & 清除
  document.getElementById('btn-practice-mistakes')?.addEventListener('click', (e) => {
    const kbSt = getLayoutStats(getActiveLayout());
    const mwObj = (kbSt && kbSt.mistakeWords) || {};
    const words = Object.entries(mwObj).sort((a, b) => b[1] - a[1]).map(([w]) => w);
    if (words.length === 0) return;
    state.mistakeDrillWords = words;
    switchTab('words');
    generateWordsDrill();
    showBanner(`📖 ${t('mistakeBookTitle') || 'Mistake Notebook'} (${words.length})`, true);
    e.target.blur();
  });
  document.getElementById('btn-clear-mistakes')?.addEventListener('click', (e) => {
    const layout = getActiveLayout();
    const kbSt = getLayoutStats(layout);
    const backup = (kbSt && kbSt.mistakeWords) ? { ...kbSt.mistakeWords } : {};
    if (Object.keys(backup).length === 0) {
      e.target.blur();
      return;
    }
    if (kbSt) kbSt.mistakeWords = {};
    state.mistakeDrillWords = null;
    persistData();
    renderDailyGoalAndMistakeBook(layout);
    showAppToast(t('mistakeClearedMsg') || '已清除錯字本', 5000, {
      label: t('undoBtn') || '復原',
      onClick: () => {
        const curSt = getLayoutStats(layout);
        if (curSt) curSt.mistakeWords = { ...backup, ...(curSt.mistakeWords || {}) };
        persistData();
        renderDailyGoalAndMistakeBook(layout);
      }
    });
    e.target.blur();
  });

  // 切換詞庫時自動結束錯字特訓模式
  ['zh-deck-select', 'en-deck-select', 'ja-deck-select', 'ko-deck-select', 'es-deck-select', 'global-deck-select'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => { state.mistakeDrillWords = null; });
  });

  // 4. 手機直拿友善提示關閉鈕
  document.getElementById('btn-dismiss-portrait-hint')?.addEventListener('click', () => {
    document.getElementById('mobile-portrait-hint')?.classList.add('dismissed');
  });
}

// =============================================================================
// 🎧 聽寫背單字模式 (可選提示難度) · 🕶️ 無刻鍵帽 · 📈 個人成長趨勢圖
// =============================================================================
let _dictationPeekUntil = 0;
let _dictationPeekTimer = null;
let _lastDictationSpokenSig = '';

function getDictationMode() {
  return state.options.dictationMode || 'off';
}

function isDictationPeeking() {
  return Date.now() < _dictationPeekUntil;
}

function shouldMaskDictationChar(cIdx, targetIndex, totalLen, ch, wordStr) {
  const mode = getDictationMode();
  if (mode === 'off' || isDictationPeeking()) return false;
  if (targetIndex < state.cursor) return false;
  if (mode === 'blind') return true;
  if (mode === 'hint1') return cIdx >= 1;
  if (mode === 'hint2') return cIdx >= 2;
  if (mode === 'first_last') {
    const len = totalLen || 1;
    if (len <= 2) return cIdx >= 1;
    return cIdx > 0 && cIdx < len - 1;
  }
  if (mode === 'vowels') {
    if (cIdx === 0 && (totalLen || 1) <= 2) return false;
    const isVowel = /[aeiouyáéíóúàèìòùâêîôûäëïöüãõåøıİаеёиоуыэюя]/i.test(ch || '');
    if (isVowel) return false;
    const hasAnyVowel = /[aeiouyáéíóúàèìòùâêîôûäëïöüãõåøıİаеёиоуыэюя]/i.test(wordStr || '');
    if (!hasAnyVowel) return (cIdx % 3 !== 0);
    return true;
  }
  if (mode === 'random') {
    const s = String(wordStr || 'w');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const bit = ((h >>> (cIdx % 24)) ^ (cIdx * 7 + s.length)) & 1;
    return bit === 1;
  }
  return false;
}

function maybeAutoSpeakDictationWord(currentTarget, layout) {
  if (getDictationMode() === 'off' || !currentTarget || currentTarget.wordIdx === undefined) return;
  const wItem = state.wordItems[currentTarget.wordIdx];
  if (!wItem || !wItem.word) return;
  const sig = `${state.currentDrill}:${currentTarget.wordIdx}:${wItem.word}`;
  if (sig === _lastDictationSpokenSig) return;
  _lastDictationSpokenSig = sig;
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layout) : null;
  const ttsLang = layout === 'zh_pinyin'
    ? (getActiveZhPinyinScript() === 'trad' ? 'zh-TW' : 'zh-CN')
    : gPack ? gPack.ttsLang
    : layout === 'en_qwerty' ? 'en-US'
    : layout === 'ja_romaji' ? 'ja-JP'
    : layout === 'ko_2set' ? 'ko-KR'
    : layout === 'es_qwerty' ? 'es-ES'
    : 'zh-TW';
  if (typeof speakText === 'function') {
    speakText(wItem.word, ttsLang, 0.96);
  }
}

function renderGrowthTrendChart(layoutId) {
  const canvas = document.getElementById('growth-trend-canvas');
  const subEl = document.getElementById('growth-chart-sub');
  if (!canvas) return;
  const kbSt = getLayoutStats(layoutId);
  const hist = Array.isArray(kbSt.history) ? kbSt.history.slice(-20) : [];
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cssW = Math.max(320, canvas.clientWidth || 680);
  const cssH = 150;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);

  const isDark = isDarkTheme();
  const gridCol = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.10)';
  const txtCol = isDark ? '#94a3b8' : '#64748b';
  const useWpm = layoutId !== 'zhuyin';

  if (hist.length < 2) {
    if (subEl) subEl.textContent = t('growthChartEmpty') || 'Complete 2+ sessions to see your progress curve!';
    ctx.fillStyle = txtCol;
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('growthChartEmpty') || 'Complete 2+ sessions to see your progress curve!', cssW / 2, cssH / 2 + 4);
    return;
  }

  const speeds = hist.map(h => useWpm ? Math.round((Number(h.speed) || 0) / 5) : Math.round(Number(h.speed) || 0));
  const accs = hist.map(h => Math.max(0, Math.min(100, Number(h.accuracy) || 0)));
  const maxSpd = Math.max(20, Math.ceil(Math.max(...speeds) * 1.15));
  const minSpd = Math.max(0, Math.floor(Math.min(...speeds) * 0.75));
  const spdSpan = Math.max(10, maxSpd - minSpd);
  const unit = useWpm ? 'WPM' : (t('speedUnit') || 'kpm');

  if (subEl) {
    const firstS = speeds[0], lastS = speeds[speeds.length - 1];
    const diff = lastS - firstS;
    const diffStr = diff >= 0 ? `+${diff}` : `${diff}`;
    subEl.textContent = `${hist.length} sessions · Latest: ${lastS} ${unit} (${diffStr}) · ${accs[accs.length - 1]}%`;
  }

  const padL = 40, padR = 38, padT = 16, padB = 22;
  const plotW = cssW - padL - padR;
  const plotH = cssH - padT - padB;
  const xAt = (i) => padL + (hist.length > 1 ? (i / (hist.length - 1)) * plotW : plotW / 2);
  const ySpd = (v) => padT + plotH - ((v - minSpd) / spdSpan) * plotH;
  const yAcc = (v) => padT + plotH - (Math.max(50, v) - 50) / 50 * plotH;

  // 水平參考線與左右 Y 軸標籤
  ctx.strokeStyle = gridCol;
  ctx.lineWidth = 1;
  ctx.font = '600 10px ui-monospace, monospace';
  for (let g = 0; g <= 3; g++) {
    const y = padT + (plotH * g) / 3;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(cssW - padR, y); ctx.stroke();
    const sVal = Math.round(maxSpd - (spdSpan * g) / 3);
    ctx.fillStyle = '#0284c7';
    ctx.textAlign = 'right';
    ctx.fillText(String(sVal), padL - 6, y + 3);
    const aVal = Math.round(100 - (50 * g) / 3);
    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'left';
    ctx.fillText(`${aVal}%`, cssW - padR + 5, y + 3);
  }

  // 速度曲線漸層底面積
  const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
  areaGrad.addColorStop(0, 'rgba(14,165,233,0.28)');
  areaGrad.addColorStop(1, 'rgba(14,165,233,0.01)');
  ctx.beginPath();
  ctx.moveTo(xAt(0), padT + plotH);
  speeds.forEach((v, i) => ctx.lineTo(xAt(i), ySpd(v)));
  ctx.lineTo(xAt(speeds.length - 1), padT + plotH);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // 速度折線（天藍）
  ctx.beginPath();
  speeds.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), ySpd(v)); else ctx.lineTo(xAt(i), ySpd(v)); });
  ctx.strokeStyle = '#0ea5e9';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 準確率折線（翠綠虛線）
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  accs.forEach((v, i) => { if (i === 0) ctx.moveTo(xAt(i), yAcc(v)); else ctx.lineTo(xAt(i), yAcc(v)); });
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // 速度節點
  speeds.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), ySpd(v), i === speeds.length - 1 ? 4.2 : 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#0ea5e9';
    ctx.fill();
  });
}

function initPhase3Features() {
  // 1. 聽寫背單字模式選擇器
  const dictSel = document.getElementById('dictation-mode-select');
  if (dictSel) {
    dictSel.value = state.options.dictationMode || 'off';
    dictSel.classList.toggle('dictation-active', dictSel.value !== 'off');
    dictSel.addEventListener('change', (e) => {
      state.options.dictationMode = e.target.value || 'off';
      dictSel.classList.toggle('dictation-active', state.options.dictationMode !== 'off');
      _lastDictationSpokenSig = '';
      persistData();
      renderPrompt();
      if (state.options.dictationMode !== 'off') {
        showBanner(t('dictationTipBanner') || '🎧 Dictation Mode ON — Press Tab to peek 1.5s, Enter to replay audio!', true);
      }
      e.target.blur();
    });
  }

  // Tab 鍵在聽寫模式下偷看 1.5 秒提示（不扣分）
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Tab' && !e.shiftKey && state.tab === 'words' && practiceOwnsKey(e) && getDictationMode() !== 'off') {
      e.preventDefault();
      _dictationPeekUntil = Date.now() + 1500;
      renderPrompt();
      if (_dictationPeekTimer) clearTimeout(_dictationPeekTimer);
      _dictationPeekTimer = setTimeout(() => { renderPrompt(); }, 1550);
    }
  });

  // 2. 無刻鍵帽盲打挑戰模式
  const blankCb = document.getElementById('toggle-blank-keycaps');
  const applyBlankKeycaps = (on) => {
    document.body.classList.toggle('blank-keycaps', !!on);
    if (blankCb) blankCb.checked = !!on;
  };
  applyBlankKeycaps(!!state.options.blankKeycaps);
  blankCb?.addEventListener('change', (e) => {
    state.options.blankKeycaps = !!e.target.checked;
    applyBlankKeycaps(state.options.blankKeycaps);
    persistData();
    e.target.blur();
  });

  // 3. 詞庫編號顯示開關
  const rankCb = document.getElementById('toggle-show-rank');
  if (rankCb) {
    rankCb.checked = state.options.showWordRank !== false;
    rankCb.addEventListener('change', (e) => {
      state.options.showWordRank = !!e.target.checked;
      persistData();
      if (state.tab === 'words') renderPrompt();
      e.target.blur();
    });
  }

  // 4. 🎯 弱鍵強化快切鈕（與詞庫設定 #word-freq-mode 雙向同步）
  document.getElementById('btn-quick-weak')?.addEventListener('click', (e) => {
    state.wordFreqMode = state.wordFreqMode === 'weak' ? 'zipf' : 'weak';
    const sel = document.getElementById('word-freq-mode');
    if (sel) sel.value = state.wordFreqMode;
    if (state.tab === 'words') generateWordsDrill();
    else updateUI();
    e.target.blur();
  });

  // 5. 🌍 CEFR A1 全球生活核心 600 詞 6 階篩選、只練未掌握與曬生存護照
  document.getElementById('world-core-cat-select')?.addEventListener('change', (e) => {
    state.worldCoreCat = e.target.value || 'all';
    state.recentWords = [];
    if (state.tab === 'words') generateWordsDrill();
    e.target.blur();
  });
  document.getElementById('toggle-wc-unmastered')?.addEventListener('change', (e) => {
    state.worldCoreUnmasteredOnly = !!e.target.checked;
    state.recentWords = [];
    if (state.tab === 'words') generateWordsDrill();
    e.target.blur();
  });
  document.getElementById('btn-world-core-share')?.addEventListener('click', (e) => {
    const kb = getActiveLayout();
    const totalCore = typeof WORLD_CORE_TOTAL_COUNT !== 'undefined' ? WORLD_CORE_TOTAL_COUNT : 600;
    const masteredMap = (saved.worldCoreMastered && saved.worldCoreMastered[kb]) || {};
    const count = Math.min(totalCore, Object.keys(masteredMap).length);
    const profile = (typeof getActiveProfile === 'function') ? getActiveProfile() : null;
    const stuName = (profile && profile.name) || 'Traveler';
    const grade = count >= 500 ? 'S+' : count >= 300 ? 'S' : count >= 150 ? 'A' : 'B';
    if (typeof openShareCardStudio === 'function') {
      openShareCardStudio({
        preferredStyle: 'certificate',
        studentName: stuName,
        hwTitle: `🌍 CEFR A1 Survival Passport (${count}/${totalCore})`,
        kb,
        acc: 100,
        speed: count,
        timeSec: 0,
        totalKeys: count,
        grade,
        passed: count >= 100,
        verifyCode: `PASSPORT-${kb.toUpperCase()}-${count}OF${totalCore}`
      });
    }
    e.target.blur();
  });

  // 6. ⚡ Monkeytype 高手快捷鍵：Tab + Enter 快速重開本局／換新題（單按 Tab 仍保留聽寫偷看 1.5s）
  let _lastTabPressAt = 0;
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector('[role="dialog"]:not(.hidden)')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.code === 'Tab' && !e.shiftKey) {
      _lastTabPressAt = Date.now();
      return;
    }
    if (e.code === 'Enter' && Date.now() - _lastTabPressAt < 1200) {
      _lastTabPressAt = 0;
      e.preventDefault();
      if (typeof timedTest !== 'undefined' && timedTest.durationSec > 0) resetTimedTestRun();
      if (state.tab === 'words') generateWordsDrill();
      else if (state.tab === 'lessons') generateLessonDrill();
    }
  });
}

// =============================================================================
// 🗓️ 90 天 GitHub 風格打卡熱力牆 · 🐢 最慢按鍵延遲分析與加速特訓
// =============================================================================
let _lastKeyHitAt = 0;

function renderStreakHeatmapWall() {
  const grid = document.getElementById('streak-heatmap-grid');
  const totEl = document.getElementById('streak-wall-total');
  if (!grid) return;
  const dk = (saved.dailyKeys && typeof saved.dailyKeys === 'object') ? saved.dailyKeys : {};
  const weeks = 12;
  const totalDays = weeks * 7;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - (totalDays - 1));

  let activeDays = 0;
  const colsHtml = [];
  for (let w = 0; w < weeks; w++) {
    let colCells = '';
    for (let d = 0; d < 7; d++) {
      const cur = new Date(start);
      cur.setDate(start.getDate() + w * 7 + d);
      const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
      const cnt = Number(dk[iso]) || 0;
      if (cnt > 0) activeDays++;
      const bg = cnt === 0
        ? 'rgba(148,163,184,0.20)'
        : cnt < 100 ? '#86efac'
        : cnt < 300 ? '#34d399'
        : cnt < 600 ? '#10b981'
        : '#047857';
      colCells += `<div title="${iso}: ${cnt} keys" style="width:10px;height:10px;border-radius:2px;background:${bg};"></div>`;
    }
    colsHtml.push(`<div class="flex flex-col gap-[3px] shrink-0">${colCells}</div>`);
  }
  grid.innerHTML = colsHtml.join('');
  if (totEl) totEl.textContent = `${activeDays} / ${totalDays}d`;
}

function renderSlowKeysAnalysis(layoutId) {
  const chart = document.getElementById('slow-keys-chart');
  const btn = document.getElementById('btn-start-slow-drill');
  if (!chart) return;
  const kbSt = getLayoutStats(layoutId);
  const lat = (kbSt && kbSt.keyLatency && typeof kbSt.keyLatency === 'object') ? kbSt.keyLatency : {};
  const entries = Object.entries(lat)
    .filter(([code, v]) => v && v.cnt >= 3 && CODE_TO_KEY[code] && code !== 'Space')
    .map(([code, v]) => ({ code, avgMs: Math.round(v.sum / v.cnt), cnt: v.cnt }))
    .sort((a, b) => b.avgMs - a.avgMs)
    .slice(0, 5);

  if (btn) {
    btn.disabled = entries.length === 0;
    btn.dataset.slowCodes = entries.map(e => e.code).join(',');
  }

  if (entries.length === 0) {
    chart.innerHTML = `<div class="text-xs opacity-65 py-2">${escapeHtml(t('slowKeysEmpty') || 'Practice a few more lines to collect per-key reaction times (ms)!')}</div>`;
    return;
  }

  const maxMs = Math.max(300, entries[0].avgMs);
  chart.innerHTML = entries.map((e, idx) => {
    const sym = (typeof getKeyPrimarySymbol === 'function') ? getKeyPrimarySymbol(e.code, layoutId) : e.code;
    const pct = Math.min(100, Math.round((e.avgMs / maxMs) * 100));
    const col = e.avgMs >= 420 ? '#f43f5e' : (e.avgMs >= 280 ? '#f59e0b' : '#0ea5e9');
    return `
      <div class="flex items-center gap-3 text-xs font-bold">
        <span class="w-12 text-center px-2 py-1 rounded-lg border border-slate-400/30 font-mono font-black shrink-0">${escapeHtml(sym)}</span>
        <div class="flex-1 h-3 rounded-full bg-slate-400/20 overflow-hidden">
          <div class="h-full rounded-full" style="width:${pct}%;background:${col};"></div>
        </div>
        <span class="w-20 text-right tabular-nums shrink-0" style="color:${col};">${e.avgMs} ms</span>
      </div>
    `;
  }).join('');
}

// =============================================================================
// ✈️ 獨立主分頁：17 國 6 大情境實戰短句引擎 (306+ 句日常對話)
// =============================================================================
const phrasesState = { cat: 'all', idx: 0, flow: 'seq' };

function getFilteredTravelPhrases() {
  const kb = getActiveLayout();
  if (typeof getTravelPhrasesForLayout === 'function') {
    return getTravelPhrasesForLayout(kb, phrasesState.cat || 'all');
  }
  const db = (typeof TRAVEL_PHRASES_DB !== 'undefined') ? TRAVEL_PHRASES_DB : {};
  const list = db[kb] || (kb === 'pt_br' ? db.pt_qwerty : null) || db.en_qwerty || [];
  if (!phrasesState.cat || phrasesState.cat === 'all') return list;
  const filtered = list.filter(it => it.cat === phrasesState.cat);
  return filtered.length > 0 ? filtered : list;
}

function loadTravelPhrase(advance, randomPick) {
  const kb = getActiveLayout();
  const list = getFilteredTravelPhrases();
  if (!list.length || typeof buildArticleTypingData !== 'function') return;
  if (randomPick && list.length > 1) {
    let nextIdx = Math.floor(Math.random() * list.length);
    if (nextIdx === phrasesState.idx % list.length) nextIdx = (nextIdx + 1) % list.length;
    phrasesState.idx = nextIdx;
  } else if (advance) {
    phrasesState.idx = (phrasesState.idx + 1) % list.length;
  } else {
    phrasesState.idx = phrasesState.idx % list.length;
  }
  const chosen = list[phrasesState.idx] || list[0];
  const art = buildArticleTypingData(chosen.text, kb, state.options.jaRomajiStyle || 'hepburn');
  if (!art || !art.targets || art.targets.length === 0) return;

  state.articleData = art;
  state.flatTargets = art.targets;
  resetRoundStats();
  renderPrompt();

  // 在句子下方顯示簡短譯文對照（中文介面優先顯示中文，其餘語系顯示英文）
  const glossEl = document.getElementById('phrase-gloss-line');
  if (glossEl) {
    const uiLang = state.options.uiLang || 'zh-TW';
    const isZhUi = uiLang === 'zh-TW' || uiLang === 'zh-CN';
    const glossText = (kb === 'zhuyin' || kb === 'zh_pinyin')
      ? (chosen.en || chosen.zh || '')
      : (isZhUi ? (chosen.zh || chosen.en || '') : (chosen.en || chosen.zh || ''));
    if (glossText) {
      glossEl.textContent = `💬 ${glossText}`;
      glossEl.classList.remove('hidden');
    } else {
      glossEl.classList.add('hidden');
    }
  }
  const idxBadge = document.getElementById('phrases-idx-badge');
  if (idxBadge) idxBadge.textContent = `${phrasesState.idx + 1} / ${list.length}`;
  updateUI();
}

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('phrases-cat-select')?.addEventListener('change', (e) => {
    phrasesState.cat = e.target.value || 'all';
    phrasesState.idx = 0;
    if (state.tab === 'phrases') loadTravelPhrase(false, phrasesState.flow === 'random');
    e.target.blur();
  });
  document.getElementById('phrases-flow-select')?.addEventListener('change', (e) => {
    phrasesState.flow = e.target.value === 'random' ? 'random' : 'seq';
    e.target.blur();
  });
  document.getElementById('btn-phrase-next')?.addEventListener('click', (e) => {
    if (state.tab === 'phrases') loadTravelPhrase(true, phrasesState.flow === 'random');
    e.currentTarget.blur();
  });
  document.getElementById('btn-phrase-random')?.addEventListener('click', (e) => {
    if (state.tab === 'phrases') loadTravelPhrase(false, true);
    e.currentTarget.blur();
  });

  // 詞庫設定 & 顯示選項 浮動子選單（低頻選項收納，點擊外部自動關閉）
  const wordAdvPop = document.getElementById('word-adv-popover');
  const displayAdvPop = document.getElementById('display-adv-popover');
  const btnWordAdv = document.getElementById('btn-word-adv-pop');
  const btnDisplayAdv = document.getElementById('btn-display-adv-pop');
  const closeAdvPops = () => {
    wordAdvPop?.classList.add('hidden');
    displayAdvPop?.classList.add('hidden');
  };
  btnWordAdv?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willShow = wordAdvPop?.classList.contains('hidden');
    closeAdvPops();
    if (willShow) wordAdvPop?.classList.remove('hidden');
    e.currentTarget.blur();
  });
  btnDisplayAdv?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willShow = displayAdvPop?.classList.contains('hidden');
    closeAdvPops();
    if (willShow) displayAdvPop?.classList.remove('hidden');
    e.currentTarget.blur();
  });
  document.getElementById('btn-word-adv-close')?.addEventListener('click', closeAdvPops);
  document.getElementById('btn-display-adv-close')?.addEventListener('click', closeAdvPops);
  document.getElementById('btn-word-band-picker')?.addEventListener('click', () => {
    wordAdvPop?.classList.add('hidden');
  });
  document.getElementById('btn-open-import')?.addEventListener('click', () => {
    wordAdvPop?.classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    if (wordAdvPop && !wordAdvPop.classList.contains('hidden')) {
      const card = document.getElementById('word-adv-popover-card');
      if (card && !card.contains(e.target) && !btnWordAdv?.contains(e.target)) {
        wordAdvPop.classList.add('hidden');
      }
    }
    if (displayAdvPop && !displayAdvPop.classList.contains('hidden')) {
      const card = document.getElementById('display-adv-popover-card');
      if (card && !card.contains(e.target) && !btnDisplayAdv?.contains(e.target)) {
        displayAdvPop.classList.add('hidden');
      }
    }
  });
  init();
  initTimedTestUI();
  initPhase2AccessibilityAndLearning();
  initPhase3Features();
  document.getElementById('btn-start-slow-drill')?.addEventListener('click', (e) => {
    const codes = (e.currentTarget.dataset.slowCodes || '').split(',').filter(Boolean);
    if (codes.length === 0) return;
    state.weakDrillMode = true;
    state.customSlowDrillCodes = codes;
    switchTab('lessons');
    const targets = [];
    for (let i = 0; i < 24; i++) {
      const c = codes[i % codes.length];
      const sym = (typeof getKeyPrimarySymbol === 'function') ? getKeyPrimarySymbol(c, getActiveLayout()) : c;
      targets.push({ code: c, displayZh: sym });
      if ((i + 1) % 4 === 0 && i < 23) targets.push({ code: 'Space', displayZh: ' ' });
    }
    state.flatTargets = targets;
    resetRoundStats();
    renderPrompt();
    updateUI();
    showBanner(t('slowKeysBtn') || '⚡ Slow-Key Speed Drill!', true);
    e.currentTarget.blur();
  });

  // Count public page visits only. Keep URL parameters and application data private.
  /* __PAGE_VIEW__ */
  // End page count.

  (() => {
    if (typeof window === 'undefined' || location.origin !== 'https://peterkuo.github.io' ||
        !['/typing-studio/', '/typing-studio/index.html'].includes(location.pathname)) return;
    const labels = {
      en: 'Online page views only', 'zh-TW': '只統計線上頁面瀏覽', 'zh-CN': '仅统计在线页面浏览',
      ja: 'オンラインのページ閲覧のみ', ko: '온라인 페이지 조회만 집계',
      es: 'Solo visitas en línea', pt: 'Apenas visitas online', fr: 'Consultations en ligne uniquement',
      de: 'Nur Online-Seitenaufrufe', it: 'Solo visualizzazioni online', ru: 'Только просмотры онлайн',
      tr: 'Yalnızca çevrimiçi sayfa görüntülemeleri', ar: 'مشاهدات الصفحة عبر الإنترنت فقط',
      hi: 'केवल ऑनलाइन पेज व्यू', bn: 'শুধু অনলাইন পৃষ্ঠা দর্শন',
      id: 'Hanya kunjungan halaman daring', vi: 'Chỉ đếm lượt xem trực tuyến', th: 'นับเฉพาะการเข้าชมหน้าออนไลน์'
    };
    function notice() {
      const status = document.getElementById('updateStatus');
      if (!status) return;
      const note = document.createElement('small');
      note.dir = 'auto';
      note.style.display = 'block';
      note.style.overflowWrap = 'anywhere';
      function translate() {
        const lang = document.documentElement.lang.replace(/^zh-Hant.*$/, 'zh-TW').replace(/^zh-Hans.*$/, 'zh-CN');
        note.textContent = (labels[lang] || labels.en) + ' · GoatCounter';
      }
      translate();
      status.after(note);
      new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notice, {once:true});
    else notice();
  })();
});

// Keep the current session intact. New files take effect on the next launch.
(() => {
  const APP_VERSION = 'v027';
  const moreAppsLabels = {
  "en": ["Explore more apps by TaiOne ↗", "Explore more apps by TaiOne (opens in a new tab)"],
  "zh-TW": ["查看 TaiOne 的其他應用程式 ↗", "查看 TaiOne 的其他應用程式（另開新分頁）"],
  "zh-CN": ["查看 TaiOne 的其他应用 ↗", "查看 TaiOne 的其他应用（在新标签页中打开）"],
  "ja": ["TaiOne のほかのアプリを見る ↗", "TaiOne のほかのアプリを見る（新しいタブで開きます）"],
  "ko": ["TaiOne의 다른 앱 보기 ↗", "TaiOne의 다른 앱 보기 (새 탭에서 열림)"],
  "es": ["Ver más apps de TaiOne ↗", "Ver más apps de TaiOne (se abre en una nueva pestaña)"],
  "pt": ["Ver mais apps de TaiOne ↗", "Ver mais apps de TaiOne (abre em uma nova aba)"],
  "fr": ["Voir les autres applis de TaiOne ↗", "Voir les autres applis de TaiOne (ouvre un nouvel onglet)"],
  "de": ["Weitere Apps von TaiOne ansehen ↗", "Weitere Apps von TaiOne ansehen (öffnet in einem neuen Tab)"],
  "it": ["Scopri altre app di TaiOne ↗", "Scopri altre app di TaiOne (si apre in una nuova scheda)"],
  "ru": ["Другие приложения TaiOne ↗", "Другие приложения TaiOne (откроется в новой вкладке)"],
  "tr": ["TaiOne’ın diğer uygulamalarını gör ↗", "TaiOne’ın diğer uygulamalarını gör (yeni sekmede açılır)"],
  "ar": ["تصفّح تطبيقات TaiOne الأخرى ↗", "تصفّح تطبيقات TaiOne الأخرى (يُفتح في علامة تبويب جديدة)"],
  "hi": ["TaiOne के अन्य ऐप देखें ↗", "TaiOne के अन्य ऐप देखें (नए टैब में खुलता है)"],
  "bn": ["TaiOne-এর আরও অ্যাপ দেখুন ↗", "TaiOne-এর আরও অ্যাপ দেখুন (নতুন ট্যাবে খুলবে)"],
  "id": ["Lihat aplikasi lain dari TaiOne ↗", "Lihat aplikasi lain dari TaiOne (terbuka di tab baru)"],
  "vi": ["Xem thêm ứng dụng của TaiOne ↗", "Xem thêm ứng dụng của TaiOne (mở trong tab mới)"],
  "th": ["ดูแอปอื่นของ TaiOne ↗", "ดูแอปอื่นของ TaiOne (เปิดในแท็บใหม่)"]
};
  const labels = {
  "en": ["Help","Check for updates and install","Checking…","Already up to date.","Update saved. It will apply next time you open the app.","Update failed. Try again when online.","Your browser checks for updates when you open this page.","To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.","The HTML file never updates itself, even online. Download it again for a newer version."],
  "zh-TW": ["使用說明","檢查更新並安裝","檢查中…","已是最新版。","新版已下載，下次開啟時生效。","更新失敗，請確認連線後再試。","連網開啟或重新載入時，瀏覽器會自動檢查並套用新版。","主畫面版只在你按「檢查更新並安裝」時更新，下次開啟時生效。","離線 HTML 即使連網也不會自動更新。想用新版時，請重新下載。"],
  "zh-CN": ["使用说明","检查更新并安装","检查中…","已是最新版。","新版已下载，下次打开时生效。","更新失败，请检查网络后重试。","浏览器每次打开时自动检查并更新。","主屏幕版仅在你点击“检查更新并安装”时更新，下次打开时生效。","离线 HTML 即使联网也不会自动更新。想用新版时，请重新下载。"],
  "ja": ["使い方","更新を確認してインストール","確認中…","最新のバージョンです。","次回起動時に新しいバージョンが適用されます。","更新できませんでした。接続を確認して再試行してください。","ブラウザでは開くたびに更新を確認します。","インストール版は「更新を確認してインストール」を押したときだけ更新され、次回起動時に反映されます。","HTML ファイルはオンラインでも自動更新されません。新版を使うには再度ダウンロードしてください。"],
  "ko": ["도움말","업데이트 확인 및 설치","확인 중…","최신 버전입니다.","새 버전은 다음에 열 때 적용됩니다.","업데이트에 실패했습니다. 연결을 확인하고 다시 시도하세요.","브라우저에서는 열 때마다 업데이트를 확인합니다.","설치된 앱은 ‘업데이트 확인 및 설치’를 누를 때만 업데이트됩니다. 다음 실행부터 적용됩니다.","HTML 파일은 인터넷에 연결해도 자동으로 업데이트되지 않습니다. 새 버전은 다시 다운로드하세요."],
  "es": ["Ayuda","Buscar e instalar actualizaciones","Buscando…","Ya tienes la última versión.","La actualización se aplicará la próxima vez que abras la aplicación.","No se pudo actualizar. Comprueba la conexión y vuelve a intentarlo.","El navegador busca actualizaciones al abrir la página.","Para actualizar la aplicación instalada, pulsa «Buscar e instalar actualizaciones». El cambio se aplicará al volver a abrirla.","El archivo HTML no se actualiza automáticamente, ni siquiera con conexión. Vuelve a descargarlo para obtener una versión nueva."],
  "pt": ["Ajuda","Verificar e instalar atualizações","Verificando…","Você já tem a versão mais recente.","A nova versão será aplicada na próxima vez que abrir o app.","Falha ao atualizar. Confira a conexão e tente novamente.","O navegador procura atualizações ao abrir a página.","Para atualizar o aplicativo instalado, toque em “Verificar e instalar atualizações”. A nova versão será usada na próxima abertura.","O arquivo HTML não se atualiza sozinho, mesmo com internet. Baixe-o novamente para obter uma versão mais recente."],
  "fr": ["Aide","Rechercher et installer les mises à jour","Vérification…","La version est à jour.","La mise à jour s’appliquera à la prochaine ouverture.","Échec de la mise à jour. Vérifiez la connexion et réessayez.","Le navigateur recherche les mises à jour à chaque ouverture.","Pour mettre à jour l’application installée, choisissez « Rechercher et installer les mises à jour ». La mise à jour prendra effet à la prochaine ouverture.","Le fichier HTML ne se met jamais à jour automatiquement, même en ligne. Téléchargez-le à nouveau pour obtenir une version plus récente."],
  "de": ["Hilfe","Updates suchen und installieren","Suche läuft…","Die Version ist aktuell.","Das Update wird beim nächsten Öffnen wirksam.","Update fehlgeschlagen. Prüfe die Verbindung und versuche es erneut.","Der Browser sucht bei jedem Öffnen nach Updates.","Zum Aktualisieren der installierten App „Updates suchen und installieren“ wählen. Die neue Version wird beim nächsten Öffnen aktiv.","Die HTML-Datei wird auch mit Internetverbindung nicht automatisch aktualisiert. Lade sie für eine neuere Version erneut herunter."],
  "it": ["Guida","Cerca e installa aggiornamenti","Verifica in corso…","Hai già la versione più recente.","L’aggiornamento sarà applicato alla prossima apertura.","Aggiornamento non riuscito. Verifica la connessione e riprova.","Il browser cerca aggiornamenti a ogni apertura.","Per aggiornare l’app installata, seleziona «Cerca e installa aggiornamenti». La nuova versione sarà attiva alla prossima apertura.","Il file HTML non si aggiorna da solo, nemmeno online. Scaricalo di nuovo per ottenere una versione più recente."],
  "ru": ["Справка","Проверить и установить обновления","Проверка…","У вас последняя версия.","Новая версия будет доступна при следующем запуске.","Не удалось обновить. Проверьте подключение и повторите попытку.","При каждом открытии браузер проверяет обновления.","Чтобы обновить установленное приложение, нажмите «Проверить и установить обновления». Новая версия откроется при следующем запуске.","HTML-файл не обновляется автоматически даже при подключении к интернету. Чтобы получить новую версию, скачайте файл ещё раз."],
  "tr": ["Yardım","Güncellemeleri denetle ve yükle","Kontrol ediliyor…","Sürüm güncel.","Güncelleme bir sonraki açılışta uygulanacak.","Güncelleme başarısız. Bağlantıyı kontrol edip tekrar deneyin.","Tarayıcı her açılışta güncellemeleri denetler.","Yüklü uygulamayı güncellemek için “Güncellemeleri denetle ve yükle” seçeneğine dokunun. Yeni sürüm bir sonraki açılışta etkinleşir.","HTML dosyası internete bağlıyken bile otomatik olarak güncellenmez. Yeni sürüm için dosyayı yeniden indirin."],
  "ar": ["المساعدة","التحقق من التحديثات وتثبيتها","جارٍ التحقّق…","لديك أحدث إصدار.","سيُطبَّق التحديث عند فتح التطبيق في المرة القادمة.","تعذّر التحديث. تحقّق من الاتصال وحاول مجددًا.","يتحقق المتصفح من التحديثات عند كل فتح.","لتحديث التطبيق المثبّت، اختر «التحقق من التحديثات وتثبيتها». يسري التحديث عند فتح التطبيق مجددًا.","لا يتحدّث ملف HTML تلقائيًا حتى عند الاتصال بالإنترنت. نزّله مرة أخرى للحصول على إصدار أحدث."],
  "hi": ["सहायता","अपडेट देखें और इंस्टॉल करें","जाँच जारी है…","आपके पास नवीनतम संस्करण है।","अगली बार ऐप खोलने पर नया संस्करण लागू होगा।","अपडेट नहीं हुआ। कनेक्शन जाँचकर फिर प्रयास करें।","ब्राउज़र हर बार खोलने पर अपडेट जाँचता है।","इंस्टॉल किए गए ऐप को अपडेट करने के लिए “अपडेट देखें और इंस्टॉल करें” चुनें। अगली बार खोलने पर नया संस्करण चलेगा।","इंटरनेट से जुड़े होने पर भी HTML फ़ाइल अपने आप अपडेट नहीं होती। नए संस्करण के लिए इसे दोबारा डाउनलोड करें।"],
  "bn": ["সহায়তা","আপডেট খুঁজুন ও ইনস্টল করুন","যাচাই চলছে…","আপনার কাছে সর্বশেষ সংস্করণ আছে।","পরের বার অ্যাপ খুললে নতুন সংস্করণ চালু হবে।","আপডেট হয়নি। সংযোগ দেখে আবার চেষ্টা করুন।","ব্রাউজার প্রতিবার খোলার সময় আপডেট খোঁজে।","ইনস্টল করা অ্যাপ আপডেট করতে “আপডেট খুঁজুন ও ইনস্টল করুন” বেছে নিন। পরের বার খুললে নতুন সংস্করণ চালু হবে।","ইন্টারনেট সংযোগ থাকলেও HTML ফাইল নিজে থেকে আপডেট হয় না। নতুন সংস্করণের জন্য আবার ডাউনলোড করুন।"],
  "id": ["Bantuan","Periksa dan instal pembaruan","Memeriksa…","Versi sudah terbaru.","Pembaruan akan diterapkan saat aplikasi dibuka kembali.","Pembaruan gagal. Periksa koneksi dan coba lagi.","Browser memeriksa pembaruan setiap kali dibuka.","Untuk memperbarui aplikasi terinstal, pilih “Periksa dan instal pembaruan”. Versi baru berlaku saat aplikasi dibuka kembali.","File HTML tidak diperbarui otomatis meskipun terhubung ke internet. Unduh lagi untuk mendapatkan versi yang lebih baru."],
  "vi": ["Hướng dẫn","Kiểm tra và cài đặt bản cập nhật","Đang kiểm tra…","Bạn đang dùng phiên bản mới nhất.","Bản cập nhật sẽ có hiệu lực khi mở ứng dụng lần tới.","Không thể cập nhật. Hãy kiểm tra kết nối và thử lại.","Trình duyệt kiểm tra cập nhật mỗi khi mở.","Để cập nhật ứng dụng đã cài, chọn “Kiểm tra và cài đặt bản cập nhật”. Phiên bản mới có hiệu lực vào lần mở tiếp theo.","Tệp HTML không tự cập nhật ngay cả khi có mạng. Hãy tải lại để dùng phiên bản mới hơn."],
  "th": ["วิธีใช้","ตรวจสอบและติดตั้งการอัปเดต","กำลังตรวจสอบ…","คุณใช้เวอร์ชันล่าสุดแล้ว","เวอร์ชันใหม่จะมีผลเมื่อเปิดแอปครั้งถัดไป","อัปเดตไม่สำเร็จ โปรดตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง","เบราว์เซอร์จะตรวจสอบการอัปเดตทุกครั้งที่เปิด","หากต้องการอัปเดตแอปที่ติดตั้ง ให้เลือก “ตรวจสอบและติดตั้งการอัปเดต” เวอร์ชันใหม่จะมีผลเมื่อเปิดครั้งถัดไป","ไฟล์ HTML จะไม่อัปเดตอัตโนมัติแม้จะเชื่อมต่ออินเทอร์เน็ต หากต้องการเวอร์ชันใหม่ ให้ดาวน์โหลดอีกครั้ง"]
};
  const el = id => document.getElementById(id);
  const help = el('btn-open-about');
  const button = el('update');
  const status = el('updateStatus');
  const language = () => document.documentElement.lang;
  function text() {
    const code = language();
    return labels[code] || labels[code.split('-')[0]] ||
      (/^zh/i.test(code) ? labels[/Hans|CN/i.test(code) ? 'zh-CN' : 'zh-TW'] : labels.en);
  }
  const installedMode = navigator.standalone === true ||
  (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone), (display-mode: minimal-ui)').matches);
  let message;
  function render() {
    const t = text();
    help.setAttribute('aria-label', t[0]);
    el('appVersion').textContent = APP_VERSION;
    const moreApps = el('moreApps');
    if (moreApps) {
      const code = language();
      const pair = moreAppsLabels[code] || moreAppsLabels[code.split('-')[0]] ||
        (/^zh/i.test(code) ? moreAppsLabels[/Hans|CN/i.test(code) ? 'zh-CN' : 'zh-TW'] : moreAppsLabels.en);
      moreApps.textContent = pair[0];
      moreApps.setAttribute('aria-label', pair[1]);
    }
    button.textContent = t[1];
    status.textContent = t[message] || (location.protocol === 'file:' ? t[8] : installedMode && "serviceWorker" in navigator ? t[7] : t[6]);
  }
  render();
  help.addEventListener('click', render);
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  if (location.protocol === 'file:' || !('serviceWorker' in navigator)) return;
  const workers = navigator.serviceWorker;
  workers.register('./sw.js', {updateViaCache:'none'}).catch(() => { message = 5; render(); });
  // On a first, uncontrolled visit the network has already supplied this page.
  if (!workers.controller) {
    workers.ready.then(reg => reg.active.postMessage(installedMode ? 'prime-installed' : 'prime-browser'))
      .catch(()=>{});
  }
  button.hidden = !installedMode;
  button.onclick = async () => {
    if (button.disabled) return;
    button.disabled = true;
    message = 2;
    render();
    const channel = new MessageChannel();
    let timeout;
    try {
      const version = await new Promise((resolve, reject) => {
        timeout = setTimeout(reject, 30000);
        channel.port1.onmessage = e => resolve(e.data);
        workers.ready.then(reg => reg.active.postMessage('check-and-update', [channel.port2])).catch(reject);
      });
      message = !Number.isInteger(version) ? 5 : version > Number(APP_VERSION.slice(1)) ? 4 : 3;
    } catch { message = 5; }
    finally {
      clearTimeout(timeout);
      channel.port1.close();
      button.disabled = false;
      render();
    }
  };
})();
