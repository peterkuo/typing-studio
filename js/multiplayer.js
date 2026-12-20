/**
 * ============================================================
 * Typing Studio — 多人即時賽車對戰引擎 (js/multiplayer.js)
 * 100% 零外部 JS CDN 依賴：內建輕量純原生 WebSocket MQTT 3.1.1 客戶端
 * 平常練習零網路連線；僅於點選「開房 / 加入房間」時連上公開 WSS (443) 節點
 * 支援 2～20+ 人同房、同題同步 3-2-1 倒數、即時多車競速與頒獎台
 * ============================================================
 */

/* online-only */
const MP_BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt'
];

/* end-online */
const MP_CAR_COLORS = [
  { body: '#ef4444', dark: '#991b1b', stripe: '#facc15' }, // 紅
  { body: '#0ea5e9', dark: '#0369a1', stripe: '#fde047' }, // 藍
  { body: '#10b981', dark: '#047857', stripe: '#fef08a' }, // 綠
  { body: '#a855f7', dark: '#6b21a8', stripe: '#facc15' }, // 紫
  { body: '#f97316', dark: '#9a3412', stripe: '#fef9c3' }, // 橘
  { body: '#ec4899', dark: '#9d174d', stripe: '#fde047' }, // 粉
  { body: '#14b8a6', dark: '#115e59', stripe: '#fef08a' }, // 青
  { body: '#eab308', dark: '#854d0e', stripe: '#ffffff' }  // 黃
];

// ==================== 輕量純 JS MQTT 3.1.1 over WebSocket 編解碼 ====================
const MiniMqtt = {
  encodeUtf8(str) {
    const bytes = new TextEncoder().encode(String(str || ''));
    const out = new Uint8Array(2 + bytes.length);
    out[0] = (bytes.length >> 8) & 0xff;
    out[1] = bytes.length & 0xff;
    out.set(bytes, 2);
    return out;
  },
  encodeRemLen(len) {
    const out = [];
    let x = len;
    do {
      let b = x % 128;
      x = Math.floor(x / 128);
      if (x > 0) b |= 0x80;
      out.push(b);
    } while (x > 0);
    return new Uint8Array(out);
  },
  concat(parts) {
    const total = parts.reduce((s, p) => s + p.length, 0);
    const out = new Uint8Array(total);
    let off = 0;
    for (const p of parts) { out.set(p, off); off += p.length; }
    return out;
  },
  buildConnect(clientId) {
    const vh = new Uint8Array([0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x3c]);
    const pl = this.encodeUtf8(clientId);
    return this.concat([new Uint8Array([0x10]), this.encodeRemLen(vh.length + pl.length), vh, pl]);
  },
  buildSubscribe(packetId, topic) {
    const vh = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
    const t = this.encodeUtf8(topic);
    const qos = new Uint8Array([0x00]);
    return this.concat([new Uint8Array([0x82]), this.encodeRemLen(vh.length + t.length + 1), vh, t, qos]);
  },
  buildPublish(topic, textPayload) {
    const t = this.encodeUtf8(topic);
    const pl = new TextEncoder().encode(String(textPayload || ''));
    return this.concat([new Uint8Array([0x30]), this.encodeRemLen(t.length + pl.length), t, pl]);
  },
  buildPing() {
    return new Uint8Array([0xc0, 0x00]);
  },
  parsePackets(buf) {
    const packets = [];
    let off = 0;
    while (off < buf.length) {
      if (off + 2 > buf.length) break;
      const header = buf[off];
      let mult = 1, remLen = 0, idx = off + 1, ok = false;
      while (idx < buf.length) {
        const b = buf[idx++];
        remLen += (b & 0x7f) * mult;
        mult *= 128;
        if ((b & 0x80) === 0) { ok = true; break; }
        if (mult > 128 * 128 * 128) return { packets, rest: new Uint8Array(0) };
      }
      if (!ok || idx + remLen > buf.length) break;
      const type = header >> 4;
      const body = buf.subarray(idx, idx + remLen);
      if (type === 2) {
        packets.push({ type: 'CONNACK' });
      } else if (type === 3) {
        const qos = (header >> 1) & 0x03;
        const tLen = (body[0] << 8) | body[1];
        const topic = new TextDecoder().decode(body.subarray(2, 2 + tLen));
        const pStart = 2 + tLen + (qos > 0 ? 2 : 0);
        const payload = new TextDecoder().decode(body.subarray(pStart));
        packets.push({ type: 'PUBLISH', topic, payload });
      }
      off = idx + remLen;
    }
    return { packets, rest: buf.subarray(off) };
  }
};

// ==================== 多人對戰狀態機 ====================
const MpState = {
  ws: null,
  recvBuf: new Uint8Array(0),
  pingTimer: null,
  heartbeatTimer: null,
  connected: false,
  brokerIdx: 0,

  roomCode: '',
  isHost: false,
  myId: 'p_' + Math.random().toString(36).slice(2, 9),
  myName: 'Player',
  myColorIdx: 0,
  status: 'idle', // 'idle' | 'lobby' | 'countdown' | 'racing' | 'finished'

  players: {}, // { [id]: { id, name, colorIdx, isHost, pct, speed, acc, finished, finishMs, rank, lastSeen } }
  raceConfig: null, // { kb, wordsCount, wordSpecs: [...] }
  raceStartAt: 0,
  lastProgressSentAt: 0,
  countdownTimer: null
};

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function isMultiplayerActive() {
  return MpState.status === 'countdown' || MpState.status === 'racing';
}

function mpTopicPrefix() {
  return `typing-studio/v1/r/${MpState.roomCode}`;
}

function mpSend(eventName, obj) {
  if (!MpState.ws || MpState.ws.readyState !== 1 || !MpState.connected) return;
  const pkt = MiniMqtt.buildPublish(`${mpTopicPrefix()}/${eventName}`, JSON.stringify(obj));
  MpState.ws.send(pkt);
}

function mpDisconnect(silent = false) {
  clearInterval(MpState.pingTimer);
  clearInterval(MpState.heartbeatTimer);
  clearInterval(MpState.countdownTimer);
  MpState.pingTimer = null;
  MpState.heartbeatTimer = null;
  MpState.countdownTimer = null;
  if (MpState.connected && MpState.ws && MpState.ws.readyState === 1) {
    try { mpSend('leave', { id: MpState.myId }); } catch {}
  }
  if (MpState.ws) {
    try { MpState.ws.close(); } catch {}
    MpState.ws = null;
  }
  MpState.connected = false;
  MpState.status = 'idle';
  MpState.roomCode = '';
  MpState.isHost = false;
  MpState.players = {};
  MpState.raceConfig = null;
  MpState.recvBuf = new Uint8Array(0);
  if (!silent) {
    document.getElementById('mp-race-track')?.classList.add('hidden');
    document.getElementById('mp-countdown-overlay')?.classList.add('hidden');
    document.getElementById('mp-podium-modal')?.classList.add('hidden');
    if (typeof updateMpModalUI === 'function') updateMpModalUI();
  }
}

function mpConnectAndJoin({ roomCode, isHost, playerName, brokerIdx = 0 }) {
  /* online-only */
  mpDisconnect(true);
  MpState.roomCode = String(roomCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  MpState.isHost = !!isHost;
  MpState.myName = String(playerName || 'Player').trim().slice(0, 16) || 'Player';
  MpState.myColorIdx = Math.floor(Math.random() * MP_CAR_COLORS.length);
  MpState.status = 'lobby';
  MpState.brokerIdx = brokerIdx;
  MpState.players = {
    [MpState.myId]: {
      id: MpState.myId,
      name: MpState.myName,
      colorIdx: MpState.myColorIdx,
      isHost: MpState.isHost,
      pct: 0, speed: 0, acc: 100, finished: false, finishMs: 0,
      lastSeen: Date.now()
    }
  };

  if (typeof setMpStatusMsg === 'function') setMpStatusMsg(typeof t === 'function' ? t('mpStatusConnecting') : '🔄 Connecting...');
  if (typeof updateMpModalUI === 'function') updateMpModalUI();

  const url = MP_BROKERS[brokerIdx] || MP_BROKERS[0];
  let ws;
  try {
    ws = new WebSocket(url, 'mqtt');
    ws.binaryType = 'arraybuffer';
  } catch {
    if (typeof setMpStatusMsg === 'function') setMpStatusMsg(typeof t === 'function' ? t('mpStatusConnFail') : '❌ Connection failed.');
    return;
  }
  MpState.ws = ws;

  let opened = false;
  const fallbackTimer = setTimeout(() => {
    if (!opened && brokerIdx + 1 < MP_BROKERS.length) {
      try { ws.close(); } catch {}
      mpConnectAndJoin({ roomCode: MpState.roomCode, isHost: MpState.isHost, playerName: MpState.myName, brokerIdx: brokerIdx + 1 });
    }
  }, 4500);

  ws.onopen = () => {
    opened = true;
    clearTimeout(fallbackTimer);
    ws.send(MiniMqtt.buildConnect(`ts_${MpState.myId}_${Date.now().toString(36)}`));
  };

  ws.onmessage = (ev) => {
    const chunk = new Uint8Array(ev.data);
    MpState.recvBuf = MiniMqtt.concat([MpState.recvBuf, chunk]);
    const { packets, rest } = MiniMqtt.parsePackets(MpState.recvBuf);
    MpState.recvBuf = rest;

    for (const pkt of packets) {
      if (pkt.type === 'CONNACK') {
        MpState.connected = true;
        ws.send(MiniMqtt.buildSubscribe(1, `${mpTopicPrefix()}/#`));
        if (typeof setMpStatusMsg === 'function') setMpStatusMsg((typeof t === 'function' ? t('mpStatusConnected') : '✅ Connected! Room: ') + MpState.roomCode);
        mpBroadcastPresence();
        MpState.pingTimer = setInterval(() => {
          if (ws.readyState === 1) ws.send(MiniMqtt.buildPing());
        }, 25000);
        MpState.heartbeatTimer = setInterval(() => {
          if (MpState.status === 'lobby') mpBroadcastPresence();
          pruneStaleMpPlayers();
        }, 3500);
        if (typeof updateMpModalUI === 'function') updateMpModalUI();
      } else if (pkt.type === 'PUBLISH') {
        const sub = pkt.topic.slice(mpTopicPrefix().length + 1);
        try {
          const data = JSON.parse(pkt.payload);
          mpHandleMessage(sub, data);
        } catch { /* ignore malformed */ }
      }
    }
  };

  ws.onerror = () => {
    if (!opened && brokerIdx + 1 < MP_BROKERS.length) {
      clearTimeout(fallbackTimer);
      mpConnectAndJoin({ roomCode: MpState.roomCode, isHost: MpState.isHost, playerName: MpState.myName, brokerIdx: brokerIdx + 1 });
    } else if (typeof setMpStatusMsg === 'function') {
      setMpStatusMsg(typeof t === 'function' ? t('mpStatusDisconnected') : '⚠️ Connection lost. Please retry.');
    }
  };

  ws.onclose = () => {
    clearTimeout(fallbackTimer);
    MpState.connected = false;
  };
  /* end-online */
}

function mpBroadcastPresence() {
  const me = MpState.players[MpState.myId];
  if (!me) return;
  me.lastSeen = Date.now();
  mpSend('join', {
    id: me.id,
    name: me.name,
    colorIdx: me.colorIdx,
    isHost: me.isHost
  });
}

function pruneStaleMpPlayers() {
  const now = Date.now();
  let changed = false;
  for (const [pid, p] of Object.entries(MpState.players)) {
    if (pid === MpState.myId) continue;
    if (MpState.status === 'lobby' && now - (p.lastSeen || 0) > 12000) {
      delete MpState.players[pid];
      changed = true;
    }
  }
  if (changed && typeof updateMpModalUI === 'function') updateMpModalUI();
}

function mpHandleMessage(type, data) {
  if (!data || typeof data !== 'object') return;
  const now = Date.now();

  if (type === 'join') {
    if (!data.id) return;
    const isNew = !MpState.players[data.id];
    const existing = MpState.players[data.id] || {};
    MpState.players[data.id] = {
      id: data.id,
      name: String(data.name || 'Player').slice(0, 16),
      colorIdx: Number(data.colorIdx) || 0,
      isHost: !!data.isHost,
      pct: existing.pct || 0,
      speed: existing.speed || 0,
      acc: existing.acc ?? 100,
      finished: !!existing.finished,
      finishMs: existing.finishMs || 0,
      lastSeen: now
    };
    // 新玩家加入時，自己回報一次存在讓對方立刻看到我
    if (isNew && data.id !== MpState.myId && MpState.status === 'lobby') {
      mpBroadcastPresence();
    }
    if (typeof updateMpModalUI === 'function') updateMpModalUI();
    if (MpState.status === 'racing') renderMpRaceTrack();
  } else if (type === 'leave') {
    if (data.id && data.id !== MpState.myId && MpState.players[data.id]) {
      delete MpState.players[data.id];
      if (typeof updateMpModalUI === 'function') updateMpModalUI();
      if (MpState.status === 'racing') renderMpRaceTrack();
    }
  } else if (type === 'start') {
    // 房主廣播開賽！支援 4 種題型（top400 / allpool / lesson / article）
    if (!data.kb) return;
    const hasContent = (Array.isArray(data.words) && data.words.length > 0)
      || (Array.isArray(data.lessonCodes) && data.lessonCodes.length > 0)
      || (typeof data.text === 'string' && data.text.trim().length > 0);
    if (!hasContent) return;
    MpState.raceConfig = data;
    Object.values(MpState.players).forEach(p => {
      p.pct = 0; p.speed = 0; p.acc = 100; p.finished = false; p.finishMs = 0;
    });
    startMpCountdownAndRace(data);
  } else if (type === 'prog') {
    if (!data.id || data.id === MpState.myId) return;
    const p = MpState.players[data.id] || {
      id: data.id, name: data.name || 'Player', colorIdx: data.colorIdx || 0, isHost: false
    };
    p.pct = Math.max(0, Math.min(100, Number(data.pct) || 0));
    p.speed = Math.round(Number(data.speed) || 0);
    p.acc = Math.round(Number(data.acc) ?? 100);
    p.lastSeen = now;
    MpState.players[data.id] = p;
    renderMpRaceTrack();
  } else if (type === 'finish') {
    if (!data.id) return;
    const p = MpState.players[data.id] || {
      id: data.id, name: data.name || 'Player', colorIdx: data.colorIdx || 0, isHost: false
    };
    p.pct = 100;
    p.speed = Math.round(Number(data.speed) || 0);
    p.acc = Math.round(Number(data.acc) ?? 100);
    p.finished = true;
    p.finishMs = Number(data.finishMs) || 1;
    p.lastSeen = now;
    MpState.players[data.id] = p;
    renderMpRaceTrack();
    if (MpState.players[MpState.myId]?.finished) {
      renderMpPodiumModal();
    }
  }
}

// ==================== 房主抽取同一份公平題組並廣播開賽（支援 4 種題型） ====================
function mpHostStartRace(opts = {}) {
  if (!MpState.isHost || !MpState.connected) return;
  const kb = (typeof getActiveLayout === 'function') ? getActiveLayout() : 'zhuyin';
  const mode = String(opts.mode || 'top400');
  const count = Math.max(8, Math.min(40, Number(opts.wordCount) || 20));
  const lessonId = Math.max(1, Math.min(3, Number(opts.lessonId) || 1));
  const customText = String(opts.customText || '').trim();

  let payload = { kb, mode, startedBy: MpState.myId, ts: Date.now() };
  if (mode === 'article') {
    const fallbackSample = (typeof TEACHER_SAMPLE_ARTICLES !== 'undefined' && TEACHER_SAMPLE_ARTICLES[kb])
      ? TEACHER_SAMPLE_ARTICLES[kb]
      : 'Typing Studio multiplayer race is ready to go.';
    payload.text = (customText || fallbackSample).slice(0, 600);
  } else if (mode === 'lesson') {
    const codes = (typeof pickMultiplayerLessonCodes === 'function')
      ? pickMultiplayerLessonCodes(kb, lessonId, count)
      : [];
    if (!codes.length) return;
    payload.lessonId = lessonId;
    payload.lessonCodes = codes;
  } else {
    const words = (typeof pickMultiplayerRaceWords === 'function')
      ? pickMultiplayerRaceWords(kb, count, mode === 'allpool')
      : [];
    if (!words || words.length === 0) return;
    payload.words = words;
  }
  mpSend('start', payload);
}

function startMpCountdownAndRace(raceData) {
  MpState.status = 'countdown';
  document.getElementById('mp-modal')?.classList.add('hidden');
  document.getElementById('mp-podium-modal')?.classList.add('hidden');

  if (typeof applyMultiplayerRacePrompt === 'function') {
    applyMultiplayerRacePrompt(raceData);
  }
  renderMpRaceTrack();

  const overlay = document.getElementById('mp-countdown-overlay');
  const numEl = document.getElementById('mp-countdown-num');
  if (overlay && numEl) {
    overlay.classList.remove('hidden');
    let sec = 3;
    numEl.textContent = String(sec);
    if (typeof playGamifySynth === 'function') playGamifySynth('inflate', { stage: 2, preview: true });
    clearInterval(MpState.countdownTimer);
    MpState.countdownTimer = setInterval(() => {
      sec--;
      if (sec > 0) {
        numEl.textContent = String(sec);
        if (typeof playGamifySynth === 'function') playGamifySynth('inflate', { stage: 4 - sec, preview: true });
      } else {
        clearInterval(MpState.countdownTimer);
        numEl.textContent = 'GO! 🏁';
        if (typeof playGamifySynth === 'function') playGamifySynth('firework', { preview: true });
        MpState.status = 'racing';
        MpState.raceStartAt = Date.now();
        if (typeof state !== 'undefined') state.startTime = MpState.raceStartAt;
        setTimeout(() => overlay.classList.add('hidden'), 520);
      }
    }, 850);
  } else {
    MpState.status = 'racing';
    MpState.raceStartAt = Date.now();
  }
}

function mpReportMyProgress(cursor, total, speed, acc) {
  if (MpState.status !== 'racing') return;
  const pct = total > 0 ? Math.min(100, Math.round((cursor / total) * 100)) : 0;
  const me = MpState.players[MpState.myId];
  if (me) {
    me.pct = pct;
    me.speed = Math.round(speed || 0);
    me.acc = Math.round(acc ?? 100);
  }
  renderMpRaceTrack();
  const now = Date.now();
  if (now - MpState.lastProgressSentAt >= 220 || pct >= 100) {
    MpState.lastProgressSentAt = now;
    mpSend('prog', {
      id: MpState.myId,
      name: MpState.myName,
      colorIdx: MpState.myColorIdx,
      pct,
      speed: Math.round(speed || 0),
      acc: Math.round(acc ?? 100)
    });
  }
}

function mpReportMyFinish(speed, acc) {
  if (MpState.status !== 'racing') return;
  const finishMs = Math.max(100, Date.now() - (MpState.raceStartAt || Date.now()));
  const me = MpState.players[MpState.myId];
  if (me) {
    me.pct = 100;
    me.speed = Math.round(speed || 0);
    me.acc = Math.round(acc ?? 100);
    me.finished = true;
    me.finishMs = finishMs;
  }
  MpState.status = 'finished';
  mpSend('finish', {
    id: MpState.myId,
    name: MpState.myName,
    colorIdx: MpState.myColorIdx,
    speed: Math.round(speed || 0),
    acc: Math.round(acc ?? 100),
    finishMs
  });
  renderMpRaceTrack();
  renderMpPodiumModal();
}

function buildMiniF1CarSvg(colorIdx) {
  const c = MP_CAR_COLORS[Math.abs(Number(colorIdx) || 0) % MP_CAR_COLORS.length];
  return `<svg width="42" height="22" viewBox="0 0 58 30">
    <polygon points="0,18 9,14 7,18 9,21" fill="#facc15"/>
    <path d="M8 8 L15 8 L16 15 L11 15 Z" fill="${c.body}" stroke="${c.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M10 15 L22 13 L29 10 L39 14 L54 17 L55 21 L10 21 Z" fill="${c.body}" stroke="${c.dark}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="25" cy="11" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
    <path d="M13 18 L51 19" stroke="${c.stripe}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="17" cy="21" r="5.5" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>
    <circle cx="43" cy="21" r="5" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>
  </svg>`;
}

function renderMpRaceTrack() {
  const wrap = document.getElementById('mp-race-track');
  const lanesEl = document.getElementById('mp-race-lanes');
  const roomLbl = document.getElementById('mp-track-room-label');
  if (!wrap || !lanesEl) return;
  const active = MpState.status === 'countdown' || MpState.status === 'racing' || MpState.status === 'finished';
  wrap.classList.toggle('hidden', !active);
  if (!active) return;

  if (roomLbl) roomLbl.textContent = `${typeof t === 'function' ? t('mpTrackRoomPrefix') : '🏁 Room'} ${MpState.roomCode}`;
  const list = Object.values(MpState.players).sort((a, b) => {
    if (a.finished && b.finished) return a.finishMs - b.finishMs;
    if (a.finished !== b.finished) return a.finished ? -1 : 1;
    return (b.pct - a.pct) || (b.speed - a.speed);
  });

  lanesEl.innerHTML = list.slice(0, 6).map((p, idx) => {
    const isMe = p.id === MpState.myId;
    const c = MP_CAR_COLORS[Math.abs(p.colorIdx || 0) % MP_CAR_COLORS.length];
    const rankTag = p.finished ? (idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`) : `#${idx + 1}`;
    const unit = (typeof t === 'function') ? t('speedUnit') : '鍵/分';
    return `
      <div class="flex items-center gap-2.5 text-xs font-bold py-0.5">
        <span class="w-6 text-center shrink-0">${rankTag}</span>
        <span class="w-24 truncate shrink-0 ${isMe ? 'text-sky-600 dark:text-sky-400 font-black' : 'opacity-85'}">${escapeHtml(p.name)}</span>
        <div class="relative flex-1 rounded-full bg-slate-400/20 overflow-visible mx-2" style="height:10px;">
          <div class="h-full rounded-full transition-all" style="width:${p.pct}%;background:${c.body};opacity:0.75;"></div>
          <span class="absolute flex items-center" style="left:${p.pct}%;top:50%;transform:translate(-50%,-54%);transition:left 0.2s linear;">${buildMiniF1CarSvg(p.colorIdx)}</span>
          <span class="absolute" style="right:-8px;top:50%;transform:translateY(-54%);font-size:16px;">🏁</span>
        </div>
        <span class="shrink-0 tabular-nums text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-slate-500/10" style="min-width:118px;text-align:right;">${p.speed} ${unit} · ${p.acc}%</span>
      </div>
    `;
  }).join('');
}

function renderMpPodiumModal() {
  const modal = document.getElementById('mp-podium-modal');
  const podEl = document.getElementById('mp-podium-top3');
  const restEl = document.getElementById('mp-podium-rest');
  const rematchBtn = document.getElementById('btn-mp-rematch');
  if (!modal || !podEl || !restEl) return;

  const list = Object.values(MpState.players).sort((a, b) => {
    if (a.finished && b.finished) return a.finishMs - b.finishMs;
    if (a.finished !== b.finished) return a.finished ? -1 : 1;
    return (b.pct - a.pct) || (b.speed - a.speed);
  });

  const podOrder = [
    { idx: 1, medal: '🥈 #2', cls: 'py-3 border-slate-400/40 bg-slate-400/10' },
    { idx: 0, medal: '🥇 #1', cls: 'py-5 border-amber-400/70 bg-amber-500/15' },
    { idx: 2, medal: '🥉 #3', cls: 'py-2.5 border-orange-400/40 bg-orange-500/10' }
  ];
  const unit = (typeof t === 'function') ? t('speedUnit') : 'kpm';
  const racingLbl = (typeof t === 'function') ? t('mpRacingNow') : 'Racing...';
  podEl.innerHTML = podOrder.map(o => {
    const p = list[o.idx];
    if (!p) return '<div></div>';
    return `
      <div class="rounded-xl border ${o.cls} px-2 text-center flex flex-col items-center gap-1">
        <div class="text-sm font-black">${o.medal}</div>
        <div>${buildMiniF1CarSvg(p.colorIdx)}</div>
        <div class="text-xs sm:text-sm font-bold truncate w-full">${escapeHtml(p.name)}</div>
        <div class="text-sm font-black text-sky-600 dark:text-sky-400 tabular-nums">${p.finished ? `${p.speed} ${unit}` : `${p.pct}%`}</div>
        <div class="text-[11px] opacity-75">${p.finished ? `${(p.finishMs / 1000).toFixed(1)}s · ${p.acc}%` : racingLbl}</div>
      </div>
    `;
  }).join('');

  restEl.innerHTML = list.slice(3).map((p, i) => `
    <div class="flex items-center justify-between px-3 py-1.5 rounded-xl border border-slate-400/20 text-xs font-bold">
      <span>#${i + 4} ${escapeHtml(p.name)}</span>
      <span class="tabular-nums">${p.finished ? `${p.speed} ${unit} · ${(p.finishMs / 1000).toFixed(1)}s · ${p.acc}%` : `${p.pct}% ${racingLbl}`}</span>
    </div>
  `).join('');

  if (rematchBtn) rematchBtn.classList.toggle('hidden', !MpState.isHost);
  modal.classList.remove('hidden');
}
