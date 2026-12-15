/**
 * ============================================================
 * Typing Studio — 模組化遊戲激勵外掛系統 (Event Bus + 分組單選外掛)
 * 100% 純前端離線（零外部 CDN、Web Audio 即時合成音效）
 * 分組設計（避免畫面過花）：
 *   - 視覺特效組 (visualFx, 單選)：'off' | 'fireworks' (每30連擊滿屏拉炮煙花) | 'balloons' (壓力氣球：慢速升空、錯5次爆炸震屏)
 *   - 語氣彈幕組 (voiceFx,  單選)：'off' | 'cheers' (表現連動陽光加油) | 'taunts' (表現連動可愛垃圾話)
 *   - 獨立開關：rolling10s (過去10秒即時爆發儀表)、fxSound (特效合成音效)
 * ============================================================
 */

const DEFAULT_GAMIFY_PLUGINS = {
  visualFx: 'fireworks', // 'off' | 'fireworks' | 'balloons'
  voiceFx: 'cheers',     // 'off' | 'cheers' | 'taunts'
  petFx: 'off',          // 'off' | 'cat' | 'dog' | 'dino'
  rolling10s: true,
  ghostRacer: false,
  fxSound: true
};

// 向下相容舊版布林格式 ({ fireworks, balloons, cheers, taunts }) → 分組格式
function normalizeGamifyPlugins(raw) {
  const base = { ...DEFAULT_GAMIFY_PLUGINS };
  if (!raw || typeof raw !== 'object') return base;
  if (typeof raw.visualFx === 'string' && ['off', 'fireworks', 'balloons'].includes(raw.visualFx)) {
    base.visualFx = raw.visualFx;
  } else if (raw.balloons) {
    base.visualFx = 'balloons';
  } else if (raw.fireworks === false) {
    base.visualFx = 'off';
  }
  if (typeof raw.voiceFx === 'string' && ['off', 'cheers', 'taunts'].includes(raw.voiceFx)) {
    base.voiceFx = raw.voiceFx;
  } else if (raw.taunts) {
    base.voiceFx = 'taunts';
  } else if (raw.cheers === false) {
    base.voiceFx = 'off';
  }
  if (typeof raw.petFx === 'string' && ['off', 'cat', 'dog', 'dino', 'hamster', 'capybara', 'penguin', 'panda', 'ufo', 'ninja', 'boba', 'taekwondo', 'elephant', 'cowboy'].includes(raw.petFx)) {
    base.petFx = raw.petFx;
  }
  if (typeof raw.rolling10s === 'boolean') base.rolling10s = raw.rolling10s;
  if (typeof raw.ghostRacer === 'boolean') base.ghostRacer = raw.ghostRacer;
  if (typeof raw.fxSound === 'boolean') base.fxSound = raw.fxSound;
  return base;
}

const TypingEventBus = {
  listeners: {},
  on(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(fn);
  },
  emit(event, data) {
    const list = this.listeners[event];
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      try { list[i](data || {}); } catch { /* 單一外掛錯誤不影響核心打字 */ }
    }
  }
};

const GamifyRuntime = {
  events10s: [], // { t: ms, ok: boolean }
  peak10sHits: 0,
  mistakeStreak: 0,
  lastVoiceAt: 0,
  lastBubbleText: '',
  lastKeyAt: 0,
  tickTimer: null,
  // 單顆壓力氣球狀態
  balloon: {
    el: null,
    yRatio: 0,      // 0 = 底部, 1 = 頂部飛走
    mistakes: 0,    // 0..5（達 5 爆炸震屏）
    popping: false,
    respawnAt: 0,
    side: 'right'
  },
  // 幽靈對手賽跑狀態
  ghost: {
    passed: false,
    wasBehind: false,
    progressKeys: 0,
    lastTickAt: 0,
    displayKpm: 35,
    rafId: null
  }
};

function getGamifyPluginsState() {
  if (typeof state === 'undefined' || !state.options) return { ...DEFAULT_GAMIFY_PLUGINS };
  return normalizeGamifyPlugins(state.options.gamifyPlugins);
}

function isGamifyMasterOn() {
  return typeof state !== 'undefined' && Boolean(state.options && state.options.gamification);
}

function getActiveVisualFx() {
  return isGamifyMasterOn() ? getGamifyPluginsState().visualFx : 'off';
}

function getActiveVoiceFx() {
  return isGamifyMasterOn() ? getGamifyPluginsState().voiceFx : 'off';
}

function isGamifyPluginEnabled(pluginId) {
  if (!isGamifyMasterOn()) return false;
  const p = getGamifyPluginsState();
  if (pluginId === 'fireworks') return p.visualFx === 'fireworks';
  if (pluginId === 'balloons') return p.visualFx === 'balloons';
  if (pluginId === 'cheers') return p.voiceFx === 'cheers';
  if (pluginId === 'taunts') return p.voiceFx === 'taunts';
  return Boolean(p[pluginId]);
}

function getGamifyUiGroup() {
  const ui = (typeof state !== 'undefined' && state.options && state.options.uiLang) || 'zh-TW';
  if (ui === 'zh-TW') return 'zh-TW';
  if (ui === 'zh-CN') return 'zh-CN';
  return 'en';
}

// ==================== 強化版 Web Audio 特效合成音效（高清晰度＋自動喚醒） ====================
function playGamifySynth(kind, opts = {}) {
  const forcePreview = Boolean(opts && opts.preview);
  if (!forcePreview) {
    if (!isGamifyPluginEnabled('fxSound')) return;
  }
  if (typeof ensureAudioContext !== 'function') return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const now = ctx.currentTime + 0.01;

  if (kind === 'firework') {
    // 升空哨音 ＋ 璀璨大九和弦星芒音
    const freqs = [523.25, 659.25, 783.99, 987.77, 1174.66];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + idx * 0.055;
      osc.frequency.setValueAtTime(f, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.24, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    });
  } else if (kind === 'cheer') {
    // 明亮雙音鼓勵提示音
    [659.25, 880].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t0 = now + idx * 0.07;
      osc.frequency.setValueAtTime(f, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.22);
    });
  } else if (kind === 'inflate') {
    // 氣球膨脹橡皮拉扯音（隨錯誤次數 1..4 音高遞增，越撐越緊繃！）
    const stage = Math.max(1, Math.min(4, Number(opts.stage) || 1));
    const baseF = 240 + stage * 95;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseF, now);
    osc.frequency.exponentialRampToValueAtTime(baseF * 1.48, now + 0.14);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.26, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  } else if (kind === 'boom') {
    // 氣球第 5 次大爆炸：白噪音爆破 ＋ 低頻重擊
    const bufSize = Math.floor(ctx.sampleRate * 0.28);
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 1.8);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.36, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    noise.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.26);
    oGain.gain.setValueAtTime(0.42, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (kind === 'taunt') {
    // 卡通雙音搞笑「哇-嗚」下滑號角
    [[340, 295, 0], [275, 190, 0.14]].forEach(([f1, f2, delay]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t0 = now + delay;
      osc.frequency.setValueAtTime(f1, t0);
      osc.frequency.exponentialRampToValueAtTime(f2, t0 + 0.13);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.17);
    });
  }
}

function getFxLayer() {
  return document.getElementById('fx-layer');
}

function pickSideXPercent() {
  return Math.random() < 0.5
    ? (8 + Math.random() * 14)
    : (76 + Math.random() * 14);
}

// ==================== 模組 1：⚡ 過去 10 秒即時爆發儀表 ====================
function computeRolling10sStats(nowMs = Date.now()) {
  const cutoff = nowMs - 10000;
  while (GamifyRuntime.events10s.length > 0 && GamifyRuntime.events10s[0].t < cutoff) {
    GamifyRuntime.events10s.shift();
  }
  const total = GamifyRuntime.events10s.length;
  let hits = 0;
  for (let i = 0; i < total; i++) {
    if (GamifyRuntime.events10s[i].ok) hits++;
  }
  const acc = total > 0 ? Math.round((hits / total) * 100) : 100;
  const isNewPeak = hits >= 15 && hits > GamifyRuntime.peak10sHits;
  if (hits > GamifyRuntime.peak10sHits) GamifyRuntime.peak10sHits = hits;
  return { hits, total, acc, peak: GamifyRuntime.peak10sHits, isNewPeak };
}

function updateRolling10sHUD() {
  const badge = document.getElementById('rolling-10s-badge');
  const displayBox = document.getElementById('typing-display-box');
  const show = isGamifyPluginEnabled('rolling10s')
    && typeof state !== 'undefined'
    && (state.tab === 'lessons' || state.tab === 'words');

  if (!badge) return;
  badge.classList.toggle('hidden', !show);
  if (!show) {
    if (displayBox) displayBox.classList.remove('fever-active');
    return;
  }

  const { hits, total, acc } = computeRolling10sStats();
  const grp = getGamifyUiGroup();
  const unit = grp === 'en' ? 'keys' : '鍵';
  const prefix = grp === 'en' ? '10s' : '近10秒';
  const isFever = hits >= 22 && acc >= 95;
  badge.textContent = `${isFever ? '🔥' : '⚡'} ${prefix}: ${hits} ${unit} · ${acc}%`;
  badge.classList.toggle('rolling-10s-fever', isFever);
  if (displayBox) {
    displayBox.classList.toggle('fever-active', isFever && total >= 10);
  }
}

// ==================== 模組 2：🎆 30 連擊滿屏雙側拉炮＋多點煙花秀 ====================
const FxCanvasEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  rafId: null,
  ensure() {
    const layer = getFxLayer();
    if (!layer) return null;
    if (!this.canvas || !this.canvas.isConnected) {
      const c = document.createElement('canvas');
      c.id = 'fx-canvas';
      c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;';
      layer.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext('2d');
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    return this.ctx;
  },
  addParticles(list) {
    if (!this.ensure()) return;
    this.particles.push(...list);
    if (this.particles.length > 420) {
      this.particles.splice(0, this.particles.length - 420);
    }
    if (!this.rafId) this.loop();
  },
  loop() {
    const ctx = this.ctx;
    if (!ctx || !this.canvas) { this.rafId = null; return; }
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const alive = [];
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.age++;
      if (p.age >= p.life) continue;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.rot += p.vRot;
      const alpha = Math.max(0, Math.min(1, 1 - Math.pow(p.age / p.life, 1.8)));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === 'ribbon') {
        const flip = Math.cos(p.age * p.flipSpeed);
        ctx.scale(1, Math.max(0.22, Math.abs(flip)));
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.shape === 'spark') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-p.vx * 2.4, -p.vy * 2.4);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      alive.push(p);
    }
    this.particles = alive;
    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.loop());
    } else {
      ctx.clearRect(0, 0, w, h);
      this.rafId = null;
    }
  }
};

function spawnPopperCannonIcons() {
  const layer = getFxLayer();
  if (!layer) return;
  const left = document.createElement('div');
  left.className = 'fx-popper-cannon';
  left.style.left = '18px';
  left.textContent = '🎉';
  const right = document.createElement('div');
  right.className = 'fx-popper-cannon is-right';
  right.style.right = '18px';
  right.textContent = '🎉';
  layer.appendChild(left);
  layer.appendChild(right);
  setTimeout(() => { left.remove(); right.remove(); }, 980);
}

function spawnFullScreenPoppers() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const colors = ['#facc15', '#38bdf8', '#4ade80', '#fb7185', '#c084fc', '#fb923c', '#f43f5e', '#2dd4bf'];
  const batch = [];
  const origins = [
    { x: 46, y: h - 46, baseAngle: -Math.PI * 0.32 },
    { x: w - 46, y: h - 46, baseAngle: -Math.PI * 0.68 }
  ];
  origins.forEach(orig => {
    for (let i = 0; i < 38; i++) {
      const ang = orig.baseAngle + (Math.random() - 0.5) * 0.92;
      const spd = 12 + Math.random() * 15;
      batch.push({
        x: orig.x, y: orig.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (2 + Math.random() * 4),
        drag: 0.975, gravity: 0.26 + Math.random() * 0.1,
        w: 9 + Math.random() * 8, h: 15 + Math.random() * 11,
        size: 5 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.28,
        flipSpeed: 0.18 + Math.random() * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: i % 5 === 0 ? 'circle' : 'ribbon',
        age: 0, life: 85 + Math.floor(Math.random() * 45)
      });
    }
  });
  spawnPopperCannonIcons();
  FxCanvasEngine.addParticles(batch);
}

function spawnFireworkShell(cx, cy) {
  const colors = ['#facc15', '#38bdf8', '#4ade80', '#fb7185', '#c084fc', '#fb923c', '#f472b6'];
  const mainColor = colors[Math.floor(Math.random() * colors.length)];
  const batch = [];
  const count = 34;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const spd = 4.5 + Math.random() * 7.5;
    batch.push({
      x: cx, y: cy,
      vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      drag: 0.955, gravity: 0.11,
      size: 3 + Math.random() * 2.5,
      rot: 0, vRot: 0, flipSpeed: 0,
      color: i % 3 === 0 ? colors[Math.floor(Math.random() * colors.length)] : mainColor,
      shape: 'spark', age: 0, life: 44 + Math.floor(Math.random() * 20)
    });
  }
  FxCanvasEngine.addParticles(batch);
}

function spawnFireworkBurst() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  spawnFullScreenPoppers();
  spawnFireworkShell(w * (0.18 + Math.random() * 0.18), h * (0.18 + Math.random() * 0.18));
  setTimeout(() => spawnFireworkShell(w * (0.64 + Math.random() * 0.18), h * (0.16 + Math.random() * 0.2)), 160);
  setTimeout(() => spawnFireworkShell(w * (0.38 + Math.random() * 0.24), h * (0.14 + Math.random() * 0.14)), 320);
}

// ==================== 模組 3：🎈 壓力氣球挑戰（固定氣球形狀・慢速升空・錯 5 次爆炸震屏） ====================
function removePressureBalloon() {
  const b = GamifyRuntime.balloon;
  if (b.el) {
    b.el.remove();
    b.el = null;
  }
  b.yRatio = 0;
  b.mistakes = 0;
  b.popping = false;
}

function spawnPressureBalloon() {
  const layer = getFxLayer();
  if (!layer) return;
  removePressureBalloon();
  const b = GamifyRuntime.balloon;
  b.side = (b.side === 'right') ? 'left' : 'right';
  const el = document.createElement('div');
  el.className = 'fx-pressure-balloon';
  if (b.side === 'left') {
    el.style.left = '26px';
    el.style.right = 'auto';
  } else {
    el.style.right = '26px';
    el.style.left = 'auto';
  }
  el.innerHTML = `<span class="fx-pressure-balloon-icon">🎈</span><span class="fx-pressure-balloon-badge">0 / 5</span>`;
  layer.appendChild(el);
  b.el = el;
  b.yRatio = 0.04;
  b.mistakes = 0;
  b.popping = false;
  updatePressureBalloonPosition();
}

function updatePressureBalloonPosition() {
  const b = GamifyRuntime.balloon;
  if (!b.el || b.popping) return;
  const travelPx = (window.innerHeight + 160) * b.yRatio;
  const swayPx = Math.sin(b.yRatio * Math.PI * 5) * 14;
  b.el.style.transform = `translate3d(${swayPx.toFixed(1)}px, -${travelPx.toFixed(1)}px, 0)`;
}

function triggerScreenShake() {
  document.body.classList.remove('fx-screen-shake');
  void document.body.offsetWidth;
  document.body.classList.add('fx-screen-shake');
  setTimeout(() => document.body.classList.remove('fx-screen-shake'), 520);
}

function handlePressureBalloonMistake() {
  if (getActiveVisualFx() !== 'balloons') return;
  const b = GamifyRuntime.balloon;
  if (!b.el || b.popping) return;

  b.mistakes++;
  const badge = b.el.querySelector('.fx-pressure-balloon-badge');
  if (b.mistakes < 5) {
    b.el.classList.remove('stage-1', 'stage-2', 'stage-3', 'stage-4');
    b.el.classList.add(`stage-${b.mistakes}`);
    if (badge) badge.textContent = `${b.mistakes} / 5`;
    playGamifySynth('inflate', { stage: b.mistakes });
  } else {
    // 第 5 次錯誤：大爆炸＋碎屑四散＋全畫面震動！
    b.popping = true;
    const r = b.el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const colors = ['#ef4444', '#f97316', '#facc15', '#fb7185', '#ffffff'];
    const shards = [];
    for (let i = 0; i < 30; i++) {
      const ang = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.25;
      const spd = 6 + Math.random() * 11;
      shards.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 2,
        drag: 0.94, gravity: 0.24,
        w: 8 + Math.random() * 6, h: 12 + Math.random() * 8,
        size: 5 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.35,
        flipSpeed: 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: i % 2 === 0 ? 'ribbon' : 'circle',
        age: 0, life: 42 + Math.floor(Math.random() * 18)
      });
    }
    FxCanvasEngine.addParticles(shards);
    const icon = b.el.querySelector('.fx-pressure-balloon-icon');
    if (icon) icon.textContent = '💥';
    if (badge) badge.textContent = 'BOOM!';
    b.el.classList.add('is-popping');
    playGamifySynth('boom');
    triggerScreenShake();
    const deadEl = b.el;
    setTimeout(() => {
      deadEl.remove();
      if (GamifyRuntime.balloon.el === deadEl) GamifyRuntime.balloon.el = null;
      GamifyRuntime.balloon.popping = false;
      GamifyRuntime.balloon.respawnAt = Date.now() + 1200;
    }, 380);
  }
}

function tickPressureBalloon(now) {
  const active = getActiveVisualFx() === 'balloons'
    && typeof state !== 'undefined'
    && (state.tab === 'lessons' || state.tab === 'words');
  if (!active) {
    if (GamifyRuntime.balloon.el) removePressureBalloon();
    return;
  }
  const b = GamifyRuntime.balloon;
  if (b.popping) return;
  if (!b.el) {
    if (now >= b.respawnAt) spawnPressureBalloon();
    return;
  }
  // 慢速升空：每 250ms 推進約 1.75%（完整升空約 14 秒）
  b.yRatio += 0.0175;
  if (b.yRatio >= 1.05) {
    // 安全升空飛走，準備放下一顆新氣球！
    removePressureBalloon();
    b.respawnAt = now + 700;
  } else {
    updatePressureBalloonPosition();
  }
}

// ==================== 模組 4：表現連動智慧語錄（陽光加油 / 可愛垃圾話） ====================
const SMART_VOICE_BANKS = {
  cheers: {
    newPeak: {
      'zh-TW': ['🏆 破紀錄啦！近 10 秒狂按 {hits} 鍵！', '⚡ 手速進化！10 秒 {hits} 鍵創下個人新高！', '🚀 超越自己！剛剛 10 秒飆出 {hits} 鍵！'],
      'zh-CN': ['🏆 破纪录啦！近 10 秒狂按 {hits} 键！', '⚡ 手速进化！10 秒 {hits} 键创下个人新高！', '🚀 超越自己！刚刚 10 秒飙出 {hits} 键！'],
      'en':    ['🏆 New 10s Peak: {hits} keys! Unstoppable!', '⚡ Personal Best! {hits} keys in 10 seconds!', '🚀 Level Up! {hits} keys in the last 10s!']
    },
    fever: {
      'zh-TW': ['🔥 進入神域！10 秒 {hits} 鍵又 {acc}% 超準！', '💎 職業選手手速！近 10 秒 {hits} 鍵零破綻！', '⚡ 鍵盤要冒煙啦！10 秒 {hits} 鍵太神了！', '🌟 又快又穩！{acc}% 準確率全班第一！'],
      'zh-CN': ['🔥 进入神域！10 秒 {hits} 键又 {acc}% 超准！', '💎 职业选手手速！近 10 秒 {hits} 键零破绽！', '⚡ 键盘要冒烟啦！10 秒 {hits} 键太神了！'],
      'en':    ['🔥 God Mode! {hits} keys in 10s at {acc}%!', '💎 Pro-level speed & {acc}% precision!', '⚡ Blazing fast! {hits} keys in 10 seconds!']
    },
    accurate: {
      'zh-TW': ['🎯 連續 {combo} 鍵 100% 零失誤，神射手！', '✨ 穩如泰山！{combo} 連擊完全沒手滑！', '🏅 精準度滿分！這個節奏太漂亮了！', '👏 {combo} 連擊超順手，繼續保持！'],
      'zh-CN': ['🎯 连续 {combo} 键 100% 零失误，神射手！', '✨ 稳如泰山！{combo} 连击完全没手滑！', '🏅 精准度满分！这个节奏太漂亮了！'],
      'en':    ['🎯 {combo} Combo with 100% accuracy! Sharpshooter!', '✨ Rock solid! {combo} keys without a single miss!', '🏅 Flawless rhythm! Keep that streak alive!']
    },
    steadySlow: {
      'zh-TW': ['🌱 很穩喔！近 10 秒 {acc}% 準確率，試著稍微加速吧！', '👍 準確度超棒，節奏抓穩就會越來越快！', '💡 先求準再求快，你的方向完全正確！'],
      'zh-CN': ['🌱 很稳哦！近 10 秒 {acc}% 准确率，试着稍微加速吧！', '👍 准确度超棒，节奏抓稳就会越来越快！'],
      'en':    ['🌱 Super steady ({acc}% accuracy)! Try picking up the pace!', '👍 Great accuracy — speed will follow naturally!']
    },
    comboBreak: {
      'zh-TW': ['💪 沒關係！剛剛可是 {prevCombo} 連擊，深呼吸再衝一波！', '✨ {prevCombo} 連擊已經超強了，這輪一定破紀錄！', '🌟 失誤一下沒事，你剛剛的 {prevCombo} 連擊超帥！'],
      'zh-CN': ['💪 没关系！刚刚可是 {prevCombo} 连击，深呼吸再冲一波！', '✨ {prevCombo} 连击已经超强了，这轮一定破纪录！'],
      'en':    ['💪 No worries! That {prevCombo} combo was awesome — go again!', '✨ Shake it off! You already proved you can hit {prevCombo}!']
    },
    multiMiss: {
      'zh-TW': ['🧘 放慢一點沒關係，先把準確率拉回 100%！', '👀 眼睛看螢幕、手指回基準鍵，馬上就順了！', '💚 穩住節奏，慢慢按比急著按更快喔！'],
      'zh-CN': ['🧘 放慢一点没关系，先把准确率拉回 100%！', '👀 眼睛看屏幕、手指回基准键，马上就顺了！'],
      'en':    ['🧘 Slow down a tiny bit — accuracy first!', '💚 Reset fingers on home row and nail the next one!']
    },
    idle: {
      'zh-TW': ['👋 休息一下嗎？準備好就繼續出發囉！', '💡 瞄一眼浮動手形箭頭，找到下一顆鍵！'],
      'zh-CN': ['👋 休息一下吗？准备好就继续出发咯！', '💡 瞄一眼浮动手形箭头，找到下一颗键！'],
      'en':    ['👋 Quick breather? Ready whenever you are!', '💡 Follow the glowing finger arrow for the next key!']
    },
    overtake: {
      'zh-TW': ['🏎️ 超車成功！把幽靈對手甩在後面啦！', '⚡ 漂亮超車！你比紀錄保持人還快！'],
      'zh-CN': ['🏎️ 超车成功！把幽灵对手甩在后面啦！', '⚡ 漂亮超车！你比纪录保持人还快！'],
      'en':    ['🏎️ Overtake! You just passed the Ghost Racer!', '⚡ Faster than the ghost car! Keep flying!']
    }
  },
  taunts: {
    newPeak: {
      'zh-TW': ['😲 哇破紀錄了（10 秒 {hits} 鍵）！好啦勉強算你厲害 😏', '⚡ 10 秒 {hits} 鍵？你是不是偷偷喝了能量飲料！', '🤨 居然創下 {hits} 鍵新高…我收回剛剛說你慢的話！'],
      'zh-CN': ['😲 哇破纪录了（10 秒 {hits} 键）！好啦勉强算你厉害 😏', '⚡ 10 秒 {hits} 键？你是不是偷偷喝了能量饮料！'],
      'en':    ['😲 New 10s record ({hits} keys)? Okay, I take it back! 😏', '⚡ {hits} keys in 10s?! Did you drink rocket fuel?']
    },
    fever: {
      'zh-TW': ['🔥 慢一點啦！鍵盤快被你敲到報警了 🚒', '💨 10 秒 {hits} 鍵？隔壁同學已經看傻眼了 😵', '⚡ 這手速太犯規了吧！你真的只有十根手指嗎？'],
      'zh-CN': ['🔥 慢一点啦！键盘快被你敲到报警了 🚒', '💨 10 秒 {hits} 键？隔壁同学已经看傻眼了 😵'],
      'en':    ['🔥 Slow down! The keyboard is calling the fire dept! 🚒', '💨 {hits} keys in 10s?! Are you sure you only have 10 fingers?']
    },
    accurate: {
      'zh-TW': ['🎯 {combo} 連擊 100% 沒錯？你是不是偷開外掛 🤨', '😏 哇 {combo} 連擊零失誤，看你等下會不會手滑！', '🧐 這麼穩喔？我就不信你能撐到 30 連擊！'],
      'zh-CN': ['🎯 {combo} 连击 100% 没错？你是不是偷开外挂 🤨', '😏 哇 {combo} 连击零失误，看你等下会不会手滑！'],
      'en':    ['🎯 {combo} combo at 100%? Are you secretly a robot? 🤨', '😏 Bet you can’t keep that streak to 30 without slipping!']
    },
    steadySlow: {
      'zh-TW': ['🐢 很準啦（{acc}%），但蝸牛都快超車囉～催油門！', '💤 按得超準，可是鍵盤等下一鍵等到快睡著啦 😏', '🚲 近 10 秒才 {hits} 鍵，腳踏車都比你快喔！'],
      'zh-CN': ['🐢 很准啦（{acc}%），但蜗牛都快超车啦～催油门！', '💤 按得超准，可是键盘等下一键等到快睡着啦 😏'],
      'en':    ['🐢 Very accurate ({acc}%), but a snail just overtook you!', '💤 Only {hits} keys in 10s? Wake up and hit the gas! 😏']
    },
    comboBreak: {
      'zh-TW': ['😱 啊！{prevCombo} 連擊就這樣飛走了～好可惜喔 😜', '💔 {prevCombo} 連擊斷線！手指剛剛是不是突然打結了？', '🙈 差一點就稱霸了，{prevCombo} 連擊歸零重練吧 😏'],
      'zh-CN': ['😱 啊！{prevCombo} 连击就这样飞走了～好可惜哦 😜', '💔 {prevCombo} 连击断线！手指刚刚是不是突然打结了？'],
      'en':    ['😱 Ouch! Your {prevCombo} combo just vanished! 😜', '💔 RIP {prevCombo} combo — did your fingers just tangle?']
    },
    multiMiss: {
      'zh-TW': ['🚨 連錯 {streak} 鍵囉！手指緊急煞車，別跟鍵盤吵架 😜', '🙈 連錯 {streak} 次！你的小指剛去放暑假了嗎？🏖️', '🐢 慢就是快！連錯 {streak} 鍵，手指太急著下課囉？', '💥 咚咚咚！連錯 {streak} 顆，鍵盤頭都暈了 😵'],
      'zh-CN': ['🚨 连错 {streak} 键咯！手指紧急刹车，别跟键盘吵架 😜', '🙈 连错 {streak} 次！你的小指刚去放暑假了吗？🏖️'],
      'en':    ['🚨 {streak} misses in a row! Hit the brakes! 😜', '🙈 {streak} errors! Did your pinky go on vacation? 🏖️']
    },
    singleMiss: {
      'zh-TW': ['手滑囉～隔壁同學快超車了 😏', '哎呀！這顆鍵不是你的菜啦 😜', '鍵盤嚇一跳！再瞄準一次 🎯', '小失誤！手指快醒醒 ⚡'],
      'zh-CN': ['手滑啦～隔壁同学快超车了 😏', '哎呀！这颗键不是你的菜啦 😜', '键盘吓一跳！再瞄准一次 🎯'],
      'en':    ['Slippery fingers! Watch out for rivals 😏', 'Oops! Wrong key — aim again! 😜', 'Miss! Wake up those fingers! ⚡']
    },
    idle: {
      'zh-TW': ['🐢 鍵盤：救命你按太慢了，快打下一個字！', '💤 哈囉～手指睡著了嗎？鍵盤開始打呼囉！', '⏰ 時間在走喔～蝸牛已經繞你兩圈了 🐌'],
      'zh-CN': ['🐢 键盘：救命你按太慢了，快打下一个字！', '💤 哈啰～手指睡着了吗？键盘开始打呼咯！'],
      'en':    ['🐢 Keyboard: Hello? Anybody home?', '💤 Fingers asleep? Even the snail passed you! 🐌']
    },
    overtake: {
      'zh-TW': ['😎 哈哈！把幽靈對手甩在後面吃灰塵啦！', '👻 幽靈對手：等等我啊你跑太快了！'],
      'zh-CN': ['😎 哈哈！把幽灵对手甩在后面吃灰尘啦！', '👻 幽灵对手：等等我啊你跑太快了！'],
      'en':    ['😎 Boom! Left the ghost eating your dust!', '👻 Ghost: Hey wait up, too fast!']
    }
  }
};

function pickContextualMessage(mode, category, vars = {}) {
  const grp = getGamifyUiGroup();
  const bank = SMART_VOICE_BANKS[mode] && SMART_VOICE_BANKS[mode][category];
  if (!bank) return '';
  const list = bank[grp] || bank.en || [];
  if (!list.length) return '';
  // 避免連續兩次出現相同台詞
  const candidates = list.length > 1 ? list.filter(s => s !== GamifyRuntime.lastBubbleText) : list;
  const tpl = candidates[Math.floor(Math.random() * candidates.length)] || list[0];
  const msg = tpl
    .replace(/\{hits\}/g, String(vars.hits ?? 0))
    .replace(/\{acc\}/g, String(vars.acc ?? 100))
    .replace(/\{combo\}/g, String(vars.combo ?? 0))
    .replace(/\{prevCombo\}/g, String(vars.prevCombo ?? 0))
    .replace(/\{streak\}/g, String(vars.streak ?? 1));
  GamifyRuntime.lastBubbleText = tpl;
  return msg;
}

function spawnFloatingBubble(text, styleType) {
  const layer = getFxLayer();
  if (!layer || !text) return;
  const el = document.createElement('div');
  el.className = `fx-bubble ${styleType === 'taunt' ? 'fx-bubble-taunt' : 'fx-bubble-cheer'}`;
  el.textContent = text;
  el.style.left = `${pickSideXPercent()}vw`;
  el.style.top = `${22 + Math.random() * 18}vh`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1450);
}

function maybeEmitVoiceComment(category, vars, minCooldownMs, playKind) {
  const voiceMode = getActiveVoiceFx();
  if (voiceMode === 'off') return;
  const now = Date.now();
  if (now - GamifyRuntime.lastVoiceAt < minCooldownMs) return;
  const msg = pickContextualMessage(voiceMode, category, vars);
  if (!msg) return;
  GamifyRuntime.lastVoiceAt = now;
  spawnFloatingBubble(msg, voiceMode === 'taunts' ? 'taunt' : 'cheer');
  if (playKind) playGamifySynth(playKind);
}

// ==================== 定時器（10 秒儀表 + 壓力氣球升空 + 停頓偵測） ====================
function ensureGamifyTimers() {
  if (!GamifyRuntime.tickTimer) {
    GamifyRuntime.tickTimer = setInterval(() => {
      const now = Date.now();
      if (isGamifyPluginEnabled('rolling10s')) {
        updateRolling10sHUD();
      }
      if (isGamifyPluginEnabled('ghostRacer')) {
        updateGhostRacerTrack();
      }
      tickPressureBalloon(now);

      // 停頓超過 4.5 秒：依目前選擇的語氣模組給予加油或俏皮催促
      if (
        getActiveVoiceFx() !== 'off'
        && typeof state !== 'undefined'
        && (state.tab === 'lessons' || state.tab === 'words')
        && state.startTime
        && state.cursor > 0
        && state.cursor < state.flatTargets.length
      ) {
        if (GamifyRuntime.lastKeyAt > 0 && now - GamifyRuntime.lastKeyAt > 4500 && now - GamifyRuntime.lastVoiceAt > 6500) {
          maybeEmitVoiceComment('idle', {}, 0, getActiveVoiceFx() === 'taunts' ? 'taunt' : null);
        }
      }
    }, 250);
  }
}

function syncGamifyVisualRuntime() {
  if (getActiveVisualFx() === 'balloons') {
    ensureGamifyTimers();
    if (!GamifyRuntime.balloon.el && !GamifyRuntime.balloon.popping) {
      spawnPressureBalloon();
    }
  } else if (GamifyRuntime.balloon.el) {
    removePressureBalloon();
  }
}

// ==================== 註冊所有核心事件監聽 ====================
TypingEventBus.on('correct', ({ combo, now }) => {
  const ts = now || Date.now();
  GamifyRuntime.lastKeyAt = ts;
  GamifyRuntime.mistakeStreak = 0;
  GamifyRuntime.events10s.push({ t: ts, ok: true });
  ensureGamifyTimers();
  syncGamifyVisualRuntime();

  const stats10s = computeRolling10sStats(ts);
  if (isGamifyPluginEnabled('rolling10s')) updateRolling10sHUD();
  if (isGamifyPluginEnabled('ghostRacer')) updateGhostRacerTrack();

  // 🎆 30 連擊大里程碑（每 30 鍵一次，不再過度頻繁）
  if (getActiveVisualFx() === 'fireworks' && combo > 0 && combo % 30 === 0) {
    spawnFireworkBurst();
    playGamifySynth('firework');
  }

  // 💬 表現連動語錄（依即時 10 秒爆發／破紀錄／零失誤連擊觸發）
  if (getActiveVoiceFx() !== 'off') {
    if (stats10s.isNewPeak && stats10s.hits >= 18) {
      maybeEmitVoiceComment('newPeak', { hits: stats10s.hits, acc: stats10s.acc, combo }, 5000, 'cheer');
    } else if (stats10s.hits >= 22 && stats10s.acc >= 95 && combo % 15 === 0) {
      maybeEmitVoiceComment('fever', { hits: stats10s.hits, acc: stats10s.acc, combo }, 4200, 'cheer');
    } else if (combo > 0 && combo % 15 === 0 && stats10s.acc === 100) {
      maybeEmitVoiceComment('accurate', { hits: stats10s.hits, acc: stats10s.acc, combo }, 3800, 'cheer');
    }
  }
});

TypingEventBus.on('wordComplete', ({ combo, now }) => {
  const ts = now || Date.now();
  if (getActiveVoiceFx() === 'off') return;
  const stats10s = computeRolling10sStats(ts);
  if (stats10s.total >= 6 && stats10s.hits <= 10 && stats10s.acc >= 95) {
    maybeEmitVoiceComment('steadySlow', { hits: stats10s.hits, acc: stats10s.acc, combo }, 5500, null);
  } else if (stats10s.hits >= 20 && stats10s.acc >= 95) {
    maybeEmitVoiceComment('fever', { hits: stats10s.hits, acc: stats10s.acc, combo }, 4500, null);
  }
});

TypingEventBus.on('mistake', ({ prevCombo, now }) => {
  const ts = now || Date.now();
  GamifyRuntime.lastKeyAt = ts;
  GamifyRuntime.mistakeStreak++;
  GamifyRuntime.events10s.push({ t: ts, ok: false });
  ensureGamifyTimers();

  const stats10s = computeRolling10sStats(ts);
  if (isGamifyPluginEnabled('rolling10s')) updateRolling10sHUD();
  if (isGamifyPluginEnabled('ghostRacer')) updateGhostRacerTrack();

  // 🎈 壓力氣球：累積錯誤膨脹，第 5 次爆炸＋全畫面震動
  if (getActiveVisualFx() === 'balloons') {
    handlePressureBalloonMistake();
  }

  // 💬 表現連動語錄（區分高連擊中斷 / 連續失誤 / 一般單次失誤）
  if (getActiveVoiceFx() !== 'off') {
    const soundKind = getActiveVoiceFx() === 'taunts' ? 'taunt' : null;
    if (prevCombo >= 15) {
      maybeEmitVoiceComment('comboBreak', { prevCombo, hits: stats10s.hits, acc: stats10s.acc }, 1600, soundKind);
    } else if (GamifyRuntime.mistakeStreak >= 2) {
      maybeEmitVoiceComment('multiMiss', { streak: GamifyRuntime.mistakeStreak, hits: stats10s.hits, acc: stats10s.acc }, 2200, soundKind);
    } else if (getActiveVoiceFx() === 'taunts') {
      maybeEmitVoiceComment('singleMiss', { hits: stats10s.hits, acc: stats10s.acc }, 2800, soundKind);
    }
  }
});

TypingEventBus.on('roundComplete', ({ accuracy }) => {
  if (getActiveVisualFx() === 'fireworks' && accuracy >= 95) {
    spawnFireworkBurst();
    playGamifySynth('firework');
  }
});

TypingEventBus.on('reset', () => {
  GamifyRuntime.lastKeyAt = 0;
  GamifyRuntime.mistakeStreak = 0;
  GamifyRuntime.ghost.passed = false;
  GamifyRuntime.ghost.wasBehind = false;
  GamifyRuntime.ghost.progressKeys = 0;
  GamifyRuntime.ghost.lastTickAt = 0;
  GamifyRuntime.ghost.displayKpm = getGhostBaseKpm();
  if (GamifyRuntime.ghost.rafId) {
    cancelAnimationFrame(GamifyRuntime.ghost.rafId);
    GamifyRuntime.ghost.rafId = null;
  }
  if (isGamifyPluginEnabled('rolling10s')) updateRolling10sHUD();
  updateGhostRacerTrack();
  syncGamifyVisualRuntime();
});

// ==================== 模組 5：👻 幽靈對手賽跑 (60fps 動態配速陪跑 Ghost Racer) ====================
function getGhostBaseKpm() {
  try {
    const layout = (typeof getActiveLayout === 'function') ? getActiveLayout() : 'zhuyin';
    const kbSt = (typeof getLayoutStats === 'function') ? getLayoutStats(layout) : null;
    const hist = (kbSt && Array.isArray(kbSt.history)) ? kbSt.history : [];
    const recent = hist.slice(-5).map(h => Number(h.speed) || 0).filter(v => v >= 15);
    if (recent.length > 0) {
      const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
      return Math.max(20, Math.round(avg * 1.06));
    }
  } catch { /* ignore */ }
  return 35;
}

function ensureGhostRafLoop() {
  if (GamifyRuntime.ghost.rafId) return;
  const step = () => {
    if (
      !isGamifyPluginEnabled('ghostRacer')
      || typeof state === 'undefined'
      || !state.startTime
      || (state.tab !== 'lessons' && state.tab !== 'words')
      || state.articleData
    ) {
      GamifyRuntime.ghost.rafId = null;
      return;
    }
    updateGhostRacerTrack();
    GamifyRuntime.ghost.rafId = requestAnimationFrame(step);
  };
  GamifyRuntime.ghost.rafId = requestAnimationFrame(step);
}

function updateGhostRacerTrack() {
  const wrap = document.getElementById('ghost-racer-wrap');
  if (!wrap) return;
  const show = isGamifyPluginEnabled('ghostRacer')
    && typeof state !== 'undefined'
    && (state.tab === 'lessons' || state.tab === 'words')
    && !state.articleData
    && Array.isArray(state.flatTargets)
    && state.flatTargets.length > 0;

  wrap.classList.toggle('hidden', !show);
  if (!show) {
    if (GamifyRuntime.ghost.rafId) {
      cancelAnimationFrame(GamifyRuntime.ghost.rafId);
      GamifyRuntime.ghost.rafId = null;
    }
    return;
  }

  const total = state.flatTargets.length;
  const playerPct = Math.max(0, Math.min(100, (state.cursor / total) * 100));
  const now = Date.now();
  const baseKpm = getGhostBaseKpm();
  let targetKpm = baseKpm;

  if (state.startTime && state.cursor > 0) {
    ensureGhostRafLoop();
    const elapsedSec = Math.max(0.1, (now - state.startTime) / 1000);
    // 超過 2 秒且已打滿 3 鍵後，平滑融合目前即時手速（+5% 挑戰配速），永遠與打字者勢均力敵
    if (elapsedSec >= 2.0 && state.cursor >= 3) {
      const liveKpm = (state.cursor / elapsedSec) * 60;
      targetKpm = Math.max(20, Math.round(baseKpm * 0.55 + (liveKpm * 1.05) * 0.45));
    }
    const lastT = GamifyRuntime.ghost.lastTickAt || state.startTime;
    const dtMin = Math.max(0, Math.min(0.5, (now - lastT) / 1000)) / 60;
    GamifyRuntime.ghost.progressKeys = Math.min(total, GamifyRuntime.ghost.progressKeys + targetKpm * dtMin);
    GamifyRuntime.ghost.lastTickAt = now;
  } else {
    GamifyRuntime.ghost.progressKeys = 0;
    GamifyRuntime.ghost.lastTickAt = 0;
  }
  GamifyRuntime.ghost.displayKpm = targetKpm;

  const ghostKeys = GamifyRuntime.ghost.progressKeys;
  const ghostPct = Math.max(0, Math.min(100, (ghostKeys / total) * 100));

  const pEl = document.getElementById('ghost-player-marker');
  const gEl = document.getElementById('ghost-rival-marker');
  const pBar = document.getElementById('ghost-player-bar');
  const gBar = document.getElementById('ghost-rival-bar');
  const lbl = document.getElementById('ghost-pace-label');
  const titleEl = document.getElementById('ghost-track-title');
  const grp = getGamifyUiGroup();
  if (titleEl) titleEl.textContent = grp === 'en' ? '🏁 Ghost Race' : '🏁 競速賽道';
  if (pEl) pEl.style.left = `${playerPct.toFixed(2)}%`;
  if (gEl) gEl.style.left = `${ghostPct.toFixed(2)}%`;
  if (pBar) pBar.style.width = `${playerPct.toFixed(2)}%`;
  if (gBar) gBar.style.width = `${ghostPct.toFixed(2)}%`;

  if (lbl) {
    const diffKeys = Math.round(state.cursor - ghostKeys);
    if (!state.startTime || state.cursor === 0) {
      lbl.textContent = grp === 'en'
        ? `⏱️ Type 1st key to race! (👻 ${targetKpm} KPM)`
        : `⏱️ 敲下第 1 鍵一起起跑！(👻 ${targetKpm} 鍵/分)`;
      lbl.style.color = '';
    } else if (ghostPct >= 100 && playerPct < 100) {
      lbl.textContent = grp === 'en' ? '👻 Ghost finished first! Push!' : '👻 幽靈先到終點！下一行討回來！';
      lbl.style.color = '#e11d48';
    } else if (diffKeys >= 0) {
      lbl.textContent = grp === 'en'
        ? `🔥 Ahead +${diffKeys} keys (👻 ${targetKpm})`
        : `🔥 領先對手 +${diffKeys} 鍵 (👻 ${targetKpm} 鍵/分)`;
      lbl.style.color = '#059669';
    } else {
      lbl.textContent = grp === 'en'
        ? `⚡ Behind ${diffKeys} keys! Chase! (👻 ${targetKpm})`
        : `⚡ 落後 ${diffKeys} 鍵！快追！(👻 ${targetKpm} 鍵/分)`;
      lbl.style.color = '#ea580c';
    }
  }

  // 偵測超車瞬間（先落後或並排，接著在 20% 進度後領先幽靈 ≥ 4%）
  if (ghostPct > 5 && playerPct < ghostPct) {
    GamifyRuntime.ghost.wasBehind = true;
  }
  if (!GamifyRuntime.ghost.passed && GamifyRuntime.ghost.wasBehind && playerPct >= 20 && playerPct > ghostPct + 4) {
    GamifyRuntime.ghost.passed = true;
    playGamifySynth('cheer');
    maybeEmitVoiceComment('overtake', {}, 1500, null);
  }
}

// ==================== 模組 6：🏆 本機 Top 10 龍虎榜 + 班級英雄榜海報 / #lb= 連結 ====================
function computeLocalLeaderboardRows(layout) {
  const rows = [];
  if (typeof profilesStore === 'undefined' || !profilesStore || !profilesStore.profiles) {
    return { mode: 'personal', rows };
  }
  const activeId = profilesStore.activeProfileId || profilesStore.activeId;
  const allProfs = Object.entries(profilesStore.profiles);
  const multiRows = [];

  for (const [pid, prof] of allProfs) {
    const d = prof && prof.data;
    if (!d) continue;
    const st = (d.statsByLayout && d.statsByLayout[layout]) || null;
    const hist = (st && Array.isArray(st.history)) ? st.history : [];
    if (hist.length === 0) continue;
    let bestSpeed = 0;
    let bestAccAtSpeed = 0;
    let avgAccSum = 0;
    for (const h of hist) {
      const sp = Number(h.speed) || 0;
      const ac = Number(h.accuracy) || 0;
      avgAccSum += ac;
      if (sp > bestSpeed || (sp === bestSpeed && ac > bestAccAtSpeed)) {
        bestSpeed = sp;
        bestAccAtSpeed = ac;
      }
    }
    multiRows.push({
      id: pid,
      name: prof.name || 'Guest',
      isMe: pid === activeId,
      speed: Math.round(bestSpeed),
      acc: Math.round(bestAccAtSpeed || (avgAccSum / hist.length)),
      bestCombo: Number(d.gamificationData && d.gamificationData.bestCombo) || 0,
      totalKeys: Number(st.totalKeystrokes) || 0
    });
  }

  // 若本機有 2 位以上學生／帳號在此鍵盤有紀錄 → 顯示「本機電腦教室 Top 10 龍虎榜」
  if (multiRows.length >= 2) {
    multiRows.sort((a, b) => (b.speed - a.speed) || (b.acc - a.acc) || (b.totalKeys - a.totalKeys));
    return { mode: 'multi', rows: multiRows.slice(0, 10) };
  }

  // 單機單人時 → 顯示「個人最佳 Top 10 榮譽紀錄」
  const curProf = profilesStore.profiles[activeId];
  const curHist = (curProf && curProf.data && curProf.data.statsByLayout && curProf.data.statsByLayout[layout] && curProf.data.statsByLayout[layout].history) || [];
  const personal = curHist.map(h => ({
    name: h.mode || curProf.name || 'Me',
    isMe: true,
    speed: Math.round(Number(h.speed) || 0),
    acc: Math.round(Number(h.accuracy) || 0),
    bestCombo: Number(h.keys) || 0,
    time: h.time || ''
  }));
  personal.sort((a, b) => (b.speed - a.speed) || (b.acc - a.acc));
  return { mode: 'personal', rows: personal.slice(0, 10) };
}

function encodeClassLeaderboardHash(gradedRows, titleText) {
  const valid = (gradedRows || [])
    .filter(r => r && r.valid !== false)
    .sort((a, b) => (b.speed - a.speed) || (b.acc - a.acc))
    .slice(0, 15);
  const payload = {
    v: 1,
    t: String(titleText || 'Class Typing Leaderboard').slice(0, 48),
    kb: (typeof getActiveLayout === 'function') ? getActiveLayout() : 'zhuyin',
    d: new Date().toISOString().slice(0, 10),
    r: valid.map(r => [
      String(r.student || 'Student').slice(0, 20),
      Math.round(Number(r.speed) || 0),
      Math.round(Number(r.acc) || 0),
      String(r.grade || '')
    ])
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `#lb=${b64}`;
}

function decodeClassLeaderboardHash(hashStr) {
  try {
    const raw = String(hashStr || '').trim();
    const idx = raw.indexOf('#lb=');
    if (idx < 0) return null;
    let b64 = raw.slice(idx + 4).replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || !Array.isArray(obj.r)) return null;
    return {
      title: String(obj.t || 'Class Typing Leaderboard'),
      kb: String(obj.kb || 'zhuyin'),
      date: String(obj.d || ''),
      rows: obj.r.map(a => ({
        student: String(a[0] || 'Student'),
        speed: Number(a[1]) || 0,
        acc: Number(a[2]) || 0,
        grade: String(a[3] || '')
      }))
    };
  } catch {
    return null;
  }
}

function exportClassLeaderboardPNG(gradedRows, titleText) {
  const valid = (gradedRows || [])
    .filter(r => r && r.valid !== false)
    .sort((a, b) => (b.speed - a.speed) || (b.acc - a.acc))
    .slice(0, 10);
  if (valid.length === 0) return;

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 820;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 深邃星夜頒獎背景
  const bg = ctx.createLinearGradient(0, 0, 1200, 820);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.5, '#1e1b4b');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 820);

  // 柔和金色光暈裝飾
  ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
  ctx.beginPath();
  ctx.arc(600, 190, 320, 0, Math.PI * 2);
  ctx.fill();

  const fontFam = '"Microsoft JhengHei", "PingFang TC", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#facc15';
  ctx.font = `900 40px ${fontFam}`;
  const speedUnit = (typeof t === 'function') ? t('speedUnit') : 'kpm';
  const accLbl = (typeof t === 'function') ? t('repColAcc') : 'Acc';
  const sniperLbl = (typeof t === 'function') ? t('classLbSniper') : '🎯 100% Perfect';
  const defTitle = (typeof t === 'function') ? t('classLbTitle').replace(/^🏆\s*/, '') : 'Class Typing Leaderboard';
  ctx.fillText(`🏆 ${titleText || defTitle}`, 600, 74);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = `600 18px ${fontFam}`;
  ctx.fillText(`${new Date().toISOString().slice(0, 10)}  ·  Typing Studio`, 600, 108);

  // 冠亞季軍頒獎台 (Top 3)
  const podiumCfg = [
    { idx: 1, x: 300, y: 245, h: 120, color: '#cbd5e1', medal: '🥈 #2' },
    { idx: 0, x: 600, y: 205, h: 160, color: '#facc15', medal: '🥇 #1' },
    { idx: 2, x: 900, y: 270, h: 95,  color: '#fb923c', medal: '🥉 #3' }
  ];
  podiumCfg.forEach(p => {
    const row = valid[p.idx];
    if (!row) return;
    // 頒獎柱
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(p.x - 118, p.y, 236, p.h, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = p.color;
    ctx.font = `900 24px ${fontFam}`;
    ctx.fillText(p.medal, p.x, p.y - 46);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 24px ${fontFam}`;
    ctx.fillText(String(row.student).slice(0, 14), p.x, p.y - 14);

    ctx.fillStyle = '#38bdf8';
    ctx.font = `900 30px ${fontFam}`;
    ctx.fillText(`${row.speed} ${speedUnit}`, p.x, p.y + 48);

    ctx.fillStyle = row.acc === 100 ? '#4ade80' : '#e2e8f0';
    ctx.font = `700 18px ${fontFam}`;
    ctx.fillText(row.acc === 100 ? sniperLbl : `${accLbl} ${row.acc}%`, p.x, p.y + 82);
  });

  // 第 4～10 名榮譽榜
  const rest = valid.slice(3, 10);
  if (rest.length > 0) {
    ctx.textAlign = 'left';
    rest.forEach((row, i) => {
      const col = i < 4 ? 0 : 1;
      const rowInCol = i < 4 ? i : i - 4;
      const bx = col === 0 ? 110 : 625;
      const by = 415 + rowInCol * 78;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, 465, 62, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = `900 22px ${fontFam}`;
      ctx.fillText(`#${i + 4}`, bx + 20, by + 39);

      ctx.fillStyle = '#f8fafc';
      ctx.font = `700 21px ${fontFam}`;
      ctx.fillText(String(row.student).slice(0, 14), bx + 74, by + 39);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#38bdf8';
      ctx.font = `800 20px ${fontFam}`;
      ctx.fillText(`${row.speed} ${speedUnit}  ·  ${row.acc}%`, bx + 445, by + 39);
      ctx.textAlign = 'left';
    });
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
  ctx.font = `600 15px ${fontFam}`;
  ctx.fillText('Typing Studio — 100% Free & Offline Touch Typing  ·  https://peterkuo.github.io/typing-studio/', 600, 788);

  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `TypingStudio_ClassLeaderboard_${new Date().toISOString().slice(0, 10)}.png`;
  a.click();
}
