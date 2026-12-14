/**
 * ============================================================
 * Typing Studio — PowerToys Q 版二頭身無厘頭桌面小寵物 (js/gamify_pets.js)
 * 手繪 Q 版可愛向量插畫（大圓頭、星光眼、粉紅腮紅、肉球與專屬演出動畫）：
 *   - cat  : 🐱 Q 版橘貓（晃悠、麻糬趴窩、小虎牙打哈欠、粉紅肉球貓掌亂抓）
 *   - dog  : 🐶 Q 版柴犬（晃悠、橢圓軌道追尾巴繞圈圈、吐舌喘大氣、無辜抬腿灑尿）
 *   - dino : 🦖 Q 版胖恐龍（暴衝、果凍撞牆蚊香眼、四腳朝天跌倒、縮成恐龍球滾 3 圈）
 * ============================================================
 */

const PetEngine = {
  activeType: 'off', // 'off' | 'cat' | 'dog' | 'dino'
  rootEl: null,
  bodyEl: null,
  bubbleEl: null,
  x: 180,
  yOffset: 0,
  dir: 1, // 1 = right, -1 = left
  state: 'walk',
  stateStartAt: 0,
  stateEndAt: 0,
  spinCenterX: 180,
  spinAngle: 0,
  rafId: null,
  lastTick: 0,
  lastDustAt: 0,

  ensureDOM() {
    const layer = (typeof getFxLayer === 'function') ? getFxLayer() : document.getElementById('fx-layer');
    if (!layer) return false;
    if (!this.rootEl || !this.rootEl.isConnected) {
      const wrap = document.createElement('div');
      wrap.id = 'fx-pet-actor';
      wrap.className = 'fx-pet-actor';
      wrap.innerHTML = `<div class="fx-pet-bubble hidden"></div><div class="fx-pet-body"></div>`;
      layer.appendChild(wrap);
      this.rootEl = wrap;
      this.bubbleEl = wrap.querySelector('.fx-pet-bubble');
      this.bodyEl = wrap.querySelector('.fx-pet-body');
      this.x = Math.max(90, Math.min(window.innerWidth - 150, window.innerWidth * 0.22));
    }
    return true;
  },

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.rootEl) {
      this.rootEl.remove();
      this.rootEl = null;
      this.bodyEl = null;
      this.bubbleEl = null;
    }
    this.activeType = 'off';
  },

  setType(petType) {
    const valid = ['off', 'cat', 'dog', 'dino'].includes(petType) ? petType : 'off';
    const shouldShow = valid !== 'off'
      && typeof isGamifyMasterOn === 'function' && isGamifyMasterOn()
      && typeof state !== 'undefined' && (state.tab === 'lessons' || state.tab === 'words');

    if (!shouldShow) {
      this.destroy();
      return;
    }
    if (this.activeType === valid && this.rootEl && this.rootEl.isConnected) return;
    this.activeType = valid;
    if (!this.ensureDOM()) return;
    this.yOffset = 0;
    this.enterState('walk', 2400);
    this.lastTick = performance.now();
    if (!this.rafId) {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  },

  say(text, durationMs = 1700) {
    if (!this.bubbleEl) return;
    this.bubbleEl.textContent = text;
    this.bubbleEl.classList.remove('hidden');
    clearTimeout(this._bubbleTimer);
    this._bubbleTimer = setTimeout(() => {
      if (this.bubbleEl) this.bubbleEl.classList.add('hidden');
    }, durationMs);
  },

  spawnProp(html, xPx, bottomPx, lifeMs = 2200, extraCls = '') {
    const layer = (typeof getFxLayer === 'function') ? getFxLayer() : document.getElementById('fx-layer');
    if (!layer) return;
    const el = document.createElement('div');
    el.className = `fx-pet-prop ${extraCls}`;
    el.style.left = `${Math.max(12, Math.min(window.innerWidth - 90, xPx))}px`;
    el.style.bottom = `${bottomPx}px`;
    el.innerHTML = html;
    layer.appendChild(el);
    setTimeout(() => el.remove(), lifeMs);
  },

  spawnDust(xPx) {
    this.spawnProp(
      `<svg width="26" height="18" viewBox="0 0 26 18"><circle cx="8" cy="12" r="5" fill="#e2e8f0" opacity="0.85"/><circle cx="15" cy="9" r="6" fill="#f1f5f9" opacity="0.85"/><circle cx="21" cy="13" r="4" fill="#cbd5e1" opacity="0.8"/></svg>`,
      xPx, 10, 520, 'fx-pet-dust'
    );
  },

  enterState(nextState, durationMs) {
    this.state = nextState;
    this.stateStartAt = Date.now();
    this.stateEndAt = this.stateStartAt + durationMs;
    this.yOffset = 0;
    if (nextState === 'spin') {
      this.spinCenterX = Math.max(70, Math.min(window.innerWidth - 150, this.x));
      this.spinAngle = 0;
    }
    this.renderPose();

    const grp = (typeof getGamifyUiGroup === 'function') ? getGamifyUiGroup() : 'zh-TW';
    const isEn = grp === 'en';

    if (this.activeType === 'cat') {
      if (nextState === 'loaf') this.say(isEn ? 'Purr... 💤' : '呼嚕嚕趴窩 💤', 2400);
      else if (nextState === 'yawn') this.say(isEn ? 'Meeeoow~ 🥱' : '哈啊～好想睡 🥱', 2000);
      else if (nextState === 'scratch') {
        this.say(isEn ? 'Swipe! Swipe! 🐾' : '喵拳亂抓！🐾', 1600);
        // 連續 3 下可愛肉球＋動漫風三道弧線抓痕
        const baseX = this.x + (this.dir > 0 ? 58 : -36);
        [0, 260, 520].forEach((delay, idx) => {
          setTimeout(() => {
            if (this.activeType !== 'cat' || this.state !== 'scratch') return;
            this.spawnProp(
              `<svg width="78" height="72" viewBox="0 0 78 72">
                <path d="M12 10 Q38 30 56 62" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.9"/>
                <path d="M12 10 Q38 30 56 62" stroke="#fb923c" stroke-width="3" stroke-linecap="round" fill="none"/>
                <path d="M26 6 Q50 26 66 56" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.9"/>
                <path d="M26 6 Q50 26 66 56" stroke="#fb923c" stroke-width="3" stroke-linecap="round" fill="none"/>
                <path d="M40 8 Q60 26 72 50" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.85"/>
                <path d="M40 8 Q60 26 72 50" stroke="#f97316" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              </svg>`,
              baseX + (idx - 1) * 14,
              40 + idx * 10,
              1100,
              'fx-pet-scratch-mark'
            );
          }, delay);
        });
      }
    } else if (this.activeType === 'dog') {
      if (nextState === 'pee') {
        this.say(isEn ? 'Psssh~ ^ω^ 💧' : '佔地盤中～^ω^ 💧', 2200);
        // 弧線水珠 ＋ 亮黃卡通小水窪
        this.spawnProp(
          `<svg width="56" height="40" viewBox="0 0 56 40">
            <path class="fx-pee-arc" d="M28 6 Q14 14 10 30" stroke="#fde047" stroke-width="3.5" stroke-dasharray="5 4" stroke-linecap="round" fill="none"/>
            <ellipse cx="14" cy="33" rx="13" ry="5" fill="#fde047" opacity="0.88" stroke="#eab308" stroke-width="1.5"/>
            <circle cx="8" cy="27" r="2.2" fill="#fef08a"/><circle cx="20" cy="26" r="2" fill="#fef08a"/>
          </svg>`,
          this.x + (this.dir > 0 ? -16 : 56),
          6,
          3200,
          'fx-pet-puddle'
        );
      } else if (nextState === 'spin') {
        this.say(isEn ? 'Catch that tail!! 💫' : '追尾巴繞圈圈！💫', 2100);
      } else if (nextState === 'pant') {
        this.say(isEn ? 'Hah! Hah! Happy! 👅' : '哈！哈！好開心 👅', 2200);
      }
    } else if (this.activeType === 'dino') {
      if (nextState === 'sprint') this.say(isEn ? 'ROAR!! Zoom!! 💨' : '小短腿暴衝啦！！💨', 1400);
      else if (nextState === 'bonk') {
        this.say(isEn ? 'BONK!! 😵💥' : '碰！撞到牆壁啦 😵💥', 1100);
        this.spawnProp(
          `<svg width="64" height="64" viewBox="0 0 64 64">
            <polygon points="32,4 38,22 58,18 44,32 58,48 38,42 32,60 26,42 6,48 20,32 6,18 26,22" fill="#facc15" stroke="#ea580c" stroke-width="3"/>
          </svg>`,
          this.x + (this.dir > 0 ? 52 : -24),
          36,
          650,
          'fx-pet-bonk-star'
        );
      } else if (nextState === 'fall') {
        this.say(isEn ? 'Oof... dizzy 💫' : '四腳朝天跌倒了... 💫', 1400);
      } else if (nextState === 'roll') {
        this.say(isEn ? 'Dino Ball Roll!! 🌀' : '縮成恐龍球滾滾滾！🌀', 1800);
      }
    }
  },

  pickNextBehavior() {
    const r = Math.random();
    if (this.activeType === 'cat') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 2200);
      } else if (r < 0.36) {
        this.enterState('loaf', 3600 + Math.random() * 2000);
      } else if (r < 0.68) {
        this.enterState('yawn', 2300);
      } else {
        this.enterState('scratch', 1750);
      }
    } else if (this.activeType === 'dog') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2200 + Math.random() * 2000);
      } else if (r < 0.38) {
        this.enterState('spin', 2300);
      } else if (r < 0.72) {
        this.enterState('pant', 2700 + Math.random() * 1200);
      } else {
        this.enterState('pee', 2400);
      }
    } else if (this.activeType === 'dino') {
      if (this.state === 'bonk') {
        this.enterState('fall', 1350);
      } else if (this.state === 'fall') {
        this.dir = -this.dir;
        this.enterState('roll', 1900);
      } else if (this.state === 'roll') {
        this.enterState('walk', 2200 + Math.random() * 1600);
      } else if (this.state === 'walk') {
        if (r < 0.62) this.enterState('sprint', 2600 + Math.random() * 1400);
        else { this.dir = -this.dir; this.enterState('walk', 2000); }
      } else {
        this.enterState('walk', 2000);
      }
    }
  },

  reactToTyping(eventType) {
    if (this.activeType === 'off' || !this.rootEl) return;
    if (eventType === 'mistake') {
      if (this.activeType === 'cat' && this.state !== 'scratch') {
        this.enterState('scratch', 1600);
      } else if (this.activeType === 'dog' && this.state === 'walk') {
        this.enterState(Math.random() < 0.5 ? 'pee' : 'pant', 2200);
      } else if (this.activeType === 'dino' && (this.state === 'walk' || this.state === 'sprint')) {
        this.enterState('fall', 1250);
      }
    } else if (eventType === 'excited') {
      if (this.activeType === 'dog' && this.state !== 'spin') this.enterState('spin', 2200);
      else if (this.activeType === 'dino' && this.state === 'walk') this.enterState('sprint', 2500);
    }
  },

  renderPose() {
    if (!this.bodyEl) return;
    const t = this.activeType;
    const s = this.state;
    this.bodyEl.className = `fx-pet-body pet-${t} pose-${s}`;

    if (t === 'cat') {
      if (s === 'loaf') {
        // 🐱 Q 版橘貓麻糬趴窩（超圓潤大麵包＋彎彎笑眼＋飄浮 Zzz）
        this.bodyEl.innerHTML = `
          <svg width="96" height="72" viewBox="0 0 96 72">
            <ellipse cx="48" cy="64" rx="34" ry="5" fill="rgba(15,23,42,0.14)"/>
            <!-- 軟綿綿麻糬身體 -->
            <path d="M16 58 C14 34 30 22 52 24 C74 26 84 40 80 58 C78 63 18 63 16 58 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- 蓬鬆捲尾 -->
            <path class="pet-tail-wag" d="M78 52 Q92 44 86 30" stroke="#fb923c" stroke-width="8" fill="none" stroke-linecap="round"/>
            <path class="pet-tail-wag" d="M78 52 Q92 44 86 30" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="0"/>
            <!-- 背部可愛虎斑 -->
            <path d="M46 25 Q50 32 54 25 M58 27 Q62 34 66 28" stroke="#ea580c" stroke-width="3" fill="none" stroke-linecap="round"/>
            <!-- 超圓 Q 版貓頭 -->
            <circle cx="32" cy="40" r="20" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <path d="M17 26 L14 11 L27 20 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M18 23 L17 15 L24 20 Z" fill="#fda4af"/>
            <path d="M36 20 L48 11 L47 26 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M39 20 L46 15 L45 23 Z" fill="#fda4af"/>
            <!-- 額頭 M 紋 -->
            <path d="M28 22 V27 M32 21 V28 M36 22 V27" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
            <!-- 彎彎睡眼＋粉紅腮紅＋小貓嘴 -->
            <path d="M21 40 Q24.5 44 28 40 M35 40 Q38.5 44 42 40" stroke="#431407" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="19" cy="45" rx="4" ry="2.4" fill="#fda4af" opacity="0.85"/>
            <ellipse cx="44" cy="45" rx="4" ry="2.4" fill="#fda4af" opacity="0.85"/>
            <polygon points="30,43 34,43 32,45.5" fill="#fb7185"/>
            <path d="M28 47 Q32 50 32 46 Q32 50 36 47" stroke="#431407" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <!-- 揣手白白小肉球 -->
            <ellipse cx="26" cy="59" rx="6" ry="3.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>
            <ellipse cx="39" cy="59" rx="6" ry="3.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>
          </svg>`;
      } else if (s === 'yawn') {
        // 🐱 Q 版橘貓大打哈欠（張大粉紅嘴＋小虎牙＋伸懶腰）
        this.bodyEl.innerHTML = `
          <svg width="96" height="78" viewBox="0 0 96 78">
            <ellipse cx="48" cy="70" rx="30" ry="5" fill="rgba(15,23,42,0.14)"/>
            <path class="pet-tail-wag" d="M20 52 Q6 36 14 20" stroke="#fb923c" stroke-width="8" fill="none" stroke-linecap="round"/>
            <ellipse cx="42" cy="54" rx="22" ry="15" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <ellipse cx="44" cy="58" rx="13" ry="8" fill="#fff7ed"/>
            <circle cx="58" cy="32" r="21" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <path d="M42 18 L39 4 L52 13 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M43 15 L42 8 L49 13 Z" fill="#fda4af"/>
            <path d="M62 13 L75 4 L73 19 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M65 13 L72 8 L71 16 Z" fill="#fda4af"/>
            <path d="M46 28 Q50 24 54 28 M62 28 Q66 24 70 28" stroke="#431407" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="44" cy="34" rx="4.2" ry="2.4" fill="#fda4af"/>
            <ellipse cx="72" cy="34" rx="4.2" ry="2.4" fill="#fda4af"/>
            <!-- 大哈欠粉紅嘴＋可愛小虎牙 -->
            <ellipse cx="58" cy="40" rx="7.5" ry="9" fill="#f43f5e" stroke="#431407" stroke-width="2"/>
            <ellipse cx="58" cy="45" rx="4.5" ry="3" fill="#fda4af"/>
            <polygon points="53,33 55,37 57,33" fill="#ffffff"/>
            <polygon points="59,33 61,37 63,33" fill="#ffffff"/>
            <!-- 舉高小白爪 -->
            <ellipse cx="74" cy="50" rx="7" ry="5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse cx="32" cy="65" rx="7" ry="4.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse cx="52" cy="65" rx="7" ry="4.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
          </svg>`;
      } else if (s === 'scratch') {
        // 🐱 Q 版橘貓立體粉紅愛心肉球貓掌亂抓！
        this.bodyEl.innerHTML = `
          <svg width="104" height="82" viewBox="0 0 104 82">
            <ellipse cx="42" cy="74" rx="26" ry="5" fill="rgba(15,23,42,0.14)"/>
            <path class="pet-tail-wag" d="M18 58 Q4 44 12 28" stroke="#fb923c" stroke-width="8" fill="none" stroke-linecap="round"/>
            <ellipse cx="38" cy="56" rx="20" ry="18" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <ellipse cx="42" cy="58" rx="11" ry="11" fill="#fff7ed"/>
            <circle cx="42" cy="28" r="20" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <path d="M27 15 L24 2 L36 10 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M46 10 L58 2 L56 15 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- 淘氣閃亮大眼 -->
            <circle cx="35" cy="27" r="4" fill="#1e293b"/><circle cx="36.3" cy="25.5" r="1.5" fill="#ffffff"/>
            <circle cx="50" cy="27" r="4" fill="#1e293b"/><circle cx="51.3" cy="25.5" r="1.5" fill="#ffffff"/>
            <ellipse cx="29" cy="33" rx="3.8" ry="2.2" fill="#fda4af"/>
            <ellipse cx="55" cy="33" rx="3.8" ry="2.2" fill="#fda4af"/>
            <path d="M39 34 Q42.5 38 46 34" stroke="#431407" stroke-width="2" fill="none" stroke-linecap="round"/>
            <!-- 超大立體粉紅肉球貓掌揮舞！ -->
            <g class="pet-cat-paw">
              <path d="M52 48 Q70 36 80 28" stroke="#fdba74" stroke-width="14" stroke-linecap="round"/>
              <path d="M52 48 Q70 36 80 28" stroke="#9a3412" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <circle cx="82" cy="26" r="13" fill="#fff7ed" stroke="#9a3412" stroke-width="2.4"/>
              <!-- 粉紅愛心大肉墊＋三顆小豆豆 -->
              <ellipse cx="82" cy="29" rx="5.5" ry="4.2" fill="#fb7185"/>
              <circle cx="76" cy="22" r="2.6" fill="#fb7185"/>
              <circle cx="82" cy="19.5" r="2.6" fill="#fb7185"/>
              <circle cx="88" cy="22" r="2.6" fill="#fb7185"/>
            </g>
            <ellipse cx="30" cy="71" rx="7" ry="4.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse cx="48" cy="71" rx="7" ry="4.5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
          </svg>`;
      } else {
        // 🐱 Q 版橘貓開心晃悠散步
        this.bodyEl.innerHTML = `
          <svg width="96" height="76" viewBox="0 0 96 76">
            <ellipse cx="48" cy="69" rx="28" ry="5" fill="rgba(15,23,42,0.14)"/>
            <path class="pet-tail-wag" d="M22 46 Q8 32 16 16" stroke="#fb923c" stroke-width="8" fill="none" stroke-linecap="round"/>
            <ellipse cx="42" cy="48" rx="21" ry="15" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <ellipse cx="44" cy="54" rx="13" ry="7" fill="#fff7ed"/>
            <ellipse class="pet-leg-a" cx="30" cy="63" rx="6" ry="5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse class="pet-leg-b" cx="41" cy="64" rx="6" ry="5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse class="pet-leg-b" cx="52" cy="63" rx="6" ry="5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <ellipse class="pet-leg-a" cx="62" cy="64" rx="6" ry="5" fill="#fff7ed" stroke="#9a3412" stroke-width="2.2"/>
            <circle cx="62" cy="30" r="20" fill="#fdba74" stroke="#9a3412" stroke-width="2.6"/>
            <path d="M47 16 L45 3 L57 12 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M48 13 L47 7 L54 12 Z" fill="#fda4af"/>
            <path d="M66 12 L78 3 L76 16 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M69 12 L75 7 L74 14 Z" fill="#fda4af"/>
            <path d="M58 13 V18 M62 12 V19 M66 13 V18" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="55" cy="29" r="4" fill="#1e293b"/><circle cx="56.4" cy="27.4" r="1.5" fill="#ffffff"/>
            <circle cx="70" cy="29" r="4" fill="#1e293b"/><circle cx="71.4" cy="27.4" r="1.5" fill="#ffffff"/>
            <ellipse cx="49" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
            <ellipse cx="75" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
            <polygon points="60.5,33 64.5,33 62.5,35.5" fill="#fb7185"/>
            <path d="M58 37 Q62.5 40 62.5 36 Q62.5 40 67 37" stroke="#431407" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </svg>`;
      }
    } else if (t === 'dog') {
      if (s === 'pee') {
        // 🐶 Q 版柴犬無辜抬腿灑尿（圓滾滾＋白襪後腿高高翹起＋^ω^ 呆萌表情）
        this.bodyEl.innerHTML = `
          <svg width="98" height="78" viewBox="0 0 98 78">
            <ellipse cx="50" cy="70" rx="28" ry="5" fill="rgba(15,23,42,0.14)"/>
            <!-- 捲捲柴犬尾 -->
            <circle cx="22" cy="40" r="8" fill="#fbbf24" stroke="#92400e" stroke-width="2.4"/>
            <!-- 圓潤柴犬身體 -->
            <ellipse cx="46" cy="50" rx="22" ry="15" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <ellipse cx="48" cy="56" rx="14" ry="8" fill="#fffbeb"/>
            <!-- 翹起來的白襪後腿 -->
            <ellipse cx="22" cy="52" rx="9" ry="5.5" transform="rotate(-32 22 52)" fill="#fffbeb" stroke="#92400e" stroke-width="2.4"/>
            <ellipse cx="38" cy="65" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <ellipse cx="58" cy="65" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <!-- 超可愛柴犬大圓頭 -->
            <circle cx="66" cy="30" r="20" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <path d="M49 32 C50 48 82 48 83 32 C76 37 56 37 49 32 Z" fill="#fffbeb"/>
            <path d="M51 16 L49 3 L61 12 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M70 12 L82 3 L80 16 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- 柴犬白眉毛豆豆 -->
            <ellipse cx="59" cy="22" rx="3" ry="2" fill="#fffbeb"/>
            <ellipse cx="73" cy="22" rx="3" ry="2" fill="#fffbeb"/>
            <!-- 無辜滿足 ^ω^ 笑眼 -->
            <path d="M55 29 Q59 25 63 29 M69 29 Q73 25 77 29" stroke="#451a03" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="53" cy="34" rx="4" ry="2.2" fill="#fda4af"/>
            <ellipse cx="79" cy="34" rx="4" ry="2.2" fill="#fda4af"/>
            <ellipse cx="66" cy="33" rx="3.4" ry="2.4" fill="#1e293b"/>
            <path d="M62 37 Q66 40 66 36 Q66 40 70 37" stroke="#451a03" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </svg>`;
      } else if (s === 'pant') {
        // 🐶 Q 版柴犬正臉坐姿＋大粉紅心形舌頭喘大氣
        this.bodyEl.innerHTML = `
          <svg width="92" height="84" viewBox="0 0 92 84">
            <ellipse cx="46" cy="76" rx="26" ry="5" fill="rgba(15,23,42,0.14)"/>
            <ellipse cx="46" cy="58" rx="21" ry="17" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <ellipse cx="46" cy="60" rx="13" ry="12" fill="#fffbeb"/>
            <ellipse cx="34" cy="72" rx="6.5" ry="4.5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <ellipse cx="58" cy="72" rx="6.5" ry="4.5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <circle cx="46" cy="30" r="22" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <path d="M26 33 C28 51 64 51 66 33 C58 38 34 38 26 33 Z" fill="#fffbeb"/>
            <path d="M29 15 L25 2 L39 10 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M30 13 L28 6 L36 11 Z" fill="#fda4af"/>
            <path d="M53 10 L67 2 L63 15 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M56 11 L64 6 L62 13 Z" fill="#fda4af"/>
            <ellipse cx="38" cy="20" rx="3.2" ry="2" fill="#fffbeb"/>
            <ellipse cx="54" cy="20" rx="3.2" ry="2" fill="#fffbeb"/>
            <circle cx="37" cy="28" r="4.2" fill="#1e293b"/><circle cx="38.5" cy="26.4" r="1.6" fill="#ffffff"/>
            <circle cx="55" cy="28" r="4.2" fill="#1e293b"/><circle cx="56.5" cy="26.4" r="1.6" fill="#ffffff"/>
            <ellipse cx="30" cy="35" rx="4.5" ry="2.4" fill="#fda4af"/>
            <ellipse cx="62" cy="35" rx="4.5" ry="2.4" fill="#fda4af"/>
            <ellipse cx="46" cy="33" rx="3.8" ry="2.6" fill="#1e293b"/>
            <!-- Q 彈大粉紅舌頭喘氣 -->
            <path class="pet-dog-tongue" d="M40 37 Q46 54 52 37 Z" fill="#fb7185" stroke="#be123c" stroke-width="2" stroke-linejoin="round"/>
            <line class="pet-dog-tongue" x1="46" y1="38" x2="46" y2="45" stroke="#be123c" stroke-width="1.4" stroke-linecap="round"/>
          </svg>`;
      } else {
        // 🐶 Q 版柴犬散步 / 追尾巴繞圈跑
        const isSpin = (s === 'spin');
        this.bodyEl.innerHTML = `
          <svg width="96" height="76" viewBox="0 0 96 76">
            <ellipse cx="48" cy="69" rx="28" ry="5" fill="rgba(15,23,42,0.14)"/>
            <circle class="pet-tail-wag" cx="20" cy="40" r="8" fill="#fbbf24" stroke="#92400e" stroke-width="2.4"/>
            <ellipse cx="44" cy="48" rx="22" ry="15" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <ellipse cx="46" cy="54" rx="14" ry="8" fill="#fffbeb"/>
            <ellipse class="pet-leg-a" cx="31" cy="63" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <ellipse class="pet-leg-b" cx="42" cy="64" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <ellipse class="pet-leg-b" cx="54" cy="63" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <ellipse class="pet-leg-a" cx="63" cy="64" rx="6" ry="5" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/>
            <circle cx="64" cy="30" r="20" fill="#fbbf24" stroke="#92400e" stroke-width="2.6"/>
            <path d="M47 32 C48 48 80 48 81 32 C74 37 54 37 47 32 Z" fill="#fffbeb"/>
            <path d="M49 16 L47 3 L59 12 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M68 12 L80 3 L78 16 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
            <ellipse cx="57" cy="22" rx="3" ry="1.8" fill="#fffbeb"/>
            <ellipse cx="71" cy="22" rx="3" ry="1.8" fill="#fffbeb"/>
            <circle cx="57" cy="29" r="4" fill="#1e293b"/><circle cx="58.4" cy="27.4" r="1.5" fill="#ffffff"/>
            <circle cx="72" cy="29" r="4" fill="#1e293b"/><circle cx="73.4" cy="27.4" r="1.5" fill="#ffffff"/>
            <ellipse cx="51" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
            <ellipse cx="77" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
            <ellipse cx="64.5" cy="33" rx="3.4" ry="2.4" fill="#1e293b"/>
            <path d="M61 37 Q64.5 44 68 37 Z" fill="#fb7185"/>
            ${isSpin ? `<text x="54" y="10" font-size="16">💫</text>` : ''}
          </svg>`;
      }
    } else if (t === 'dino') {
      if (s === 'roll') {
        // 🦖 Q 版恐龍「縮成一顆圓滾滾恐龍刺球」滾動 3 圈！
        this.bodyEl.innerHTML = `
          <svg width="78" height="78" viewBox="0 0 78 78">
            <circle cx="39" cy="39" r="26" fill="#4ade80" stroke="#166534" stroke-width="3"/>
            <!-- 外圍一圈圓圓橘黃小背刺 -->
            <circle cx="39" cy="9" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="64" cy="24" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="64" cy="54" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="39" cy="69" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="14" cy="54" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="14" cy="24" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <!-- 縮在球裡暈頭轉向的可愛臉 -->
            <circle cx="39" cy="39" r="16" fill="#86efac"/>
            <path d="M31 36 Q34 33 37 36 M42 36 Q45 33 48 36" stroke="#14532d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="29" cy="41" rx="3.5" ry="2" fill="#fda4af"/>
            <ellipse cx="49" cy="41" rx="3.5" ry="2" fill="#fda4af"/>
            <circle cx="39" cy="44" r="3" fill="#f43f5e"/>
          </svg>`;
      } else {
        // 🦖 Q 版胖嘟嘟翠綠小恐龍（耀西風圓頭＋奶油條紋肚＋橘黃圓背刺＋撞牆蚊香眼）
        const dizzy = (s === 'bonk' || s === 'fall');
        this.bodyEl.innerHTML = `
          <svg width="102" height="84" viewBox="0 0 102 84">
            <ellipse cx="48" cy="76" rx="28" ry="5" fill="rgba(15,23,42,0.14)"/>
            <!-- 圓圓橘黃背刺 -->
            <circle cx="24" cy="40" r="6" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="33" cy="30" r="6.5" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <circle cx="44" cy="22" r="6.5" fill="#fbbf24" stroke="#166534" stroke-width="2"/>
            <!-- 肥嘟嘟小尾巴 -->
            <path d="M10 56 C16 42 28 42 36 52 L28 66 C18 66 10 62 10 56 Z" fill="#4ade80" stroke="#166534" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- 胖嘟嘟圓身體＋奶油條紋肚皮 -->
            <ellipse cx="46" cy="54" rx="22" ry="18" fill="#4ade80" stroke="#166534" stroke-width="2.6"/>
            <path d="M46 40 C60 40 66 50 62 64 C55 68 46 68 42 64 C40 54 40 44 46 40 Z" fill="#fef9c3"/>
            <path d="M45 49 H61 M44 56 H61 M46 62 H59" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
            <!-- 短短肥肥小手手 -->
            <ellipse cx="64" cy="50" rx="7" ry="4.5" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>
            <!-- 胖小腳丫 -->
            <ellipse class="pet-leg-a" cx="38" cy="71" rx="8.5" ry="5.5" fill="#4ade80" stroke="#166534" stroke-width="2.4"/>
            <ellipse class="pet-leg-b" cx="55" cy="71" rx="8.5" ry="5.5" fill="#4ade80" stroke="#166534" stroke-width="2.4"/>
            <!-- 超可愛 Q 版大圓恐龍頭 -->
            <path d="M42 26 C42 10 62 6 76 12 C88 16 92 26 88 34 C84 42 66 44 52 40 C44 38 42 32 42 26 Z" fill="#4ade80" stroke="#166534" stroke-width="2.6" stroke-linejoin="round"/>
            <!-- 水汪汪大眼 / 撞牆蚊香圈圈眼 -->
            ${dizzy
              ? `<g stroke="#14532d" stroke-width="2.2" fill="none">
                   <circle cx="62" cy="23" r="5"/><circle cx="62" cy="23" r="2"/>
                   <text x="58" y="8" font-size="15">💫</text>
                 </g>`
              : `<circle cx="62" cy="22" r="5.2" fill="#1e293b"/>
                 <circle cx="64" cy="20" r="2" fill="#ffffff"/>
                 <circle cx="60.5" cy="23.8" r="1" fill="#ffffff"/>`}
            <ellipse cx="55" cy="30" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.9"/>
            <!-- 可愛微笑嘴＋小鼻孔 -->
            <circle cx="81" cy="21" r="1.8" fill="#166534"/>
            <path d="M68 33 Q78 36 85 31" stroke="#166534" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          </svg>`;
      }
    }
  },

  loop(nowPerf) {
    if (this.activeType === 'off' || !this.rootEl) {
      this.rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.008, (nowPerf - this.lastTick) / 1000));
    this.lastTick = nowPerf;
    const now = Date.now();
    const minX = 18;
    const maxX = Math.max(130, window.innerWidth - 118);

    if (now >= this.stateEndAt) {
      this.pickNextBehavior();
    }

    if (this.activeType === 'dog' && this.state === 'spin') {
      // 🐶 柴犬追尾巴：真實橢圓軌道高速繞圈跑＋轉向翻面＋地面塵土！
      this.spinAngle += dt * 7.5;
      const radiusX = 36;
      const radiusY = 10;
      const prevX = this.x;
      this.x = Math.max(minX, Math.min(maxX, this.spinCenterX + Math.cos(this.spinAngle) * radiusX));
      this.yOffset = Math.sin(this.spinAngle) * radiusY;
      this.dir = (this.x >= prevX) ? 1 : -1;
      if (now - this.lastDustAt > 240) {
        this.lastDustAt = now;
        this.spawnDust(this.x + (this.dir > 0 ? 4 : 64));
      }
    } else if (this.activeType === 'dino' && this.state === 'roll') {
      // 🦖 恐龍縮球滾 3 圈：沿地面水平翻滾＋彈跳拋物線＋塵土
      this.x += this.dir * 175 * dt;
      if (this.x <= minX || this.x >= maxX) {
        this.x = Math.max(minX, Math.min(maxX, this.x));
        this.dir = -this.dir;
      }
      const prog = Math.max(0, Math.min(1, (now - this.stateStartAt) / Math.max(1, this.stateEndAt - this.stateStartAt)));
      this.yOffset = -Math.abs(Math.sin(prog * Math.PI * 3)) * 18;
      if (now - this.lastDustAt > 220) {
        this.lastDustAt = now;
        this.spawnDust(this.x + 28);
      }
    } else {
      this.yOffset = 0;
      let speedPx = 0;
      if (this.state === 'walk') speedPx = (this.activeType === 'dino') ? 80 : 58;
      else if (this.state === 'sprint') speedPx = 240;

      if (speedPx > 0) {
        this.x += this.dir * speedPx * dt;
        if (this.state === 'sprint' && now - this.lastDustAt > 180) {
          this.lastDustAt = now;
          this.spawnDust(this.x + (this.dir > 0 ? 4 : 74));
        }
        if (this.x <= minX || this.x >= maxX) {
          this.x = Math.max(minX, Math.min(maxX, this.x));
          if (this.activeType === 'dino' && this.state === 'sprint') {
            this.enterState('bonk', 760);
            if (typeof playGamifySynth === 'function') playGamifySynth('boom');
            if (typeof triggerScreenShake === 'function') triggerScreenShake();
          } else {
            this.dir = -this.dir;
          }
        }
      }
    }

    this.rootEl.style.transform = `translate3d(${this.x.toFixed(1)}px, ${this.yOffset.toFixed(1)}px, 0)`;
    if (this.bodyEl) {
      this.bodyEl.style.setProperty('--pet-flip', this.dir > 0 ? '1' : '-1');
    }

    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
};

function syncGamifyPetRuntime() {
  if (typeof getGamifyPluginsState !== 'function') return;
  const p = getGamifyPluginsState();
  PetEngine.setType(p.petFx || 'off');
}

if (typeof TypingEventBus !== 'undefined') {
  TypingEventBus.on('mistake', () => PetEngine.reactToTyping('mistake'));
  TypingEventBus.on('correct', ({ combo }) => {
    if (combo > 0 && combo % 15 === 0) PetEngine.reactToTyping('excited');
  });
}
