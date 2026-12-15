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
    const valid = ['off', 'cat', 'dog', 'dino', 'hamster', 'capybara', 'penguin', 'panda', 'ufo', 'ninja', 'boba', 'taekwondo', 'elephant', 'cowboy'].includes(petType) ? petType : 'off';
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
    } else if (this.activeType === 'hamster') {
      if (nextState === 'sprint') this.say(isEn ? 'TURBO WHEEL!! ⚡' : '滾輪超光速發電中！⚡', 1800);
      else if (nextState === 'munch') this.say(isEn ? 'Cheeks full of seeds~ 🌻' : '兩頰塞滿瓜子庫存 🌻', 2100);
      else if (nextState === 'tumble') this.say(isEn ? 'Whoa! Brake too hard! 😵' : '煞車太急翻車啦 😵', 1500);
    } else if (this.activeType === 'capybara') {
      if (nextState === 'spa') {
        this.say(isEn ? 'Hot spring zen~ ♨️' : '泡湯放空中～♨️', 2600);
        this.spawnProp(
          `<svg width="46" height="36" viewBox="0 0 46 36"><path d="M12 30 Q8 20 14 12 M23 32 Q28 20 22 10 M34 30 Q30 18 36 12" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/></svg>`,
          this.x + 24, 68, 2500, 'fx-pet-dust'
        );
      } else if (nextState === 'bounce') this.say(isEn ? 'Whoa... caught it! 🍊' : '橘子飛起來…穩接！🍊', 1600);
      else if (nextState === 'cheer') this.say(isEn ? 'Double Zen Stack! 🍊🍊' : '雙橘子淡定應援 🍊🍊', 2000);
    } else if (this.activeType === 'penguin') {
      if (nextState === 'slide') {
        this.say(isEn ? 'Wheee! Belly Slide!! ❄️' : '咻——肚皮滑冰衝刺！❄️', 1900);
      } else if (nextState === 'slip') {
        this.say(isEn ? 'Whoops! Slippery ice! 💫' : '哇！冰面太滑啦！💫', 1500);
      }
    } else if (this.activeType === 'panda') {
      if (nextState === 'bamboo') this.say(isEn ? 'Crunch crunch~ 🎋' : '卡滋卡滋超好吃 🎋', 2300);
      else if (nextState === 'roll') this.say(isEn ? 'Panda Ball Roll! 🌀' : '圓滾滾熊貓翻滾術！🌀', 1800);
      else if (nextState === 'cheer') this.say(isEn ? 'Bamboo Glowstick!! ✨' : '竹子螢光棒應援！✨', 2000);
    } else if (this.activeType === 'ufo') {
      if (nextState === 'beam') this.say(isEn ? 'Scanning typing pro... 🛸' : '掃描地球打字高手中 🛸', 2300);
      else if (nextState === 'turbo') this.say(isEn ? 'Warp Drive ON!! 🌈' : '曲速引擎全開！！🌈', 1800);
      else if (nextState === 'wobble') this.say(isEn ? 'Signal glitch!! ⚡' : '訊號干擾晃一下！⚡', 1400);
    } else if (this.activeType === 'ninja') {
      if (nextState === 'sprint') this.say(isEn ? 'Shadow Clone Dash!! 💨' : '忍法・影分身暴衝！💨', 1800);
      else if (nextState === 'shuriken') {
        this.say(isEn ? 'Shuriken Barrage!! 🥷✨' : '手裏劍連發！🥷✨', 1800);
        this.spawnProp(
          `<svg width="42" height="42" viewBox="0 0 42 42" class="pet-wheel-spin" style="transform-origin:21px 21px;"><polygon points="21,2 26,16 40,21 26,26 21,40 16,26 2,21 16,16" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.4"/><circle cx="21" cy="21" r="4.5" fill="#0f172a"/></svg>`,
          this.x + (this.dir > 0 ? 96 : -30), 46, 950, 'fx-pet-dust'
        );
      } else if (nextState === 'smoke') {
        this.say(isEn ? 'Smoke Bomb! Poof!! ☁️' : '忍法・煙霧遁逃！☁️', 1500);
        this.spawnDust(this.x + 36);
      }
    } else if (this.activeType === 'boba') {
      if (nextState === 'shake') this.say(isEn ? 'Shake it up! Boba Power! 🧋✨' : '手搖加速！全糖珍珠起飛！🧋✨', 2000);
      else if (nextState === 'spill') {
        this.say(isEn ? 'Oops! Pearls bounced out! ⚫' : '哎呀！珍珠彈出來啦！⚫', 1600);
        this.spawnProp(
          `<svg width="56" height="28" viewBox="0 0 56 28"><circle cx="12" cy="18" r="6" fill="#271204"/><circle cx="10" cy="16" r="1.8" fill="#fff" opacity="0.6"/><circle cx="28" cy="21" r="6" fill="#271204"/><circle cx="44" cy="17" r="6" fill="#271204"/></svg>`,
          this.x + 28, 8, 1600, 'fx-pet-puddle'
        );
      }
    } else if (this.activeType === 'taekwondo') {
      if (nextState === 'kick') {
        this.say(isEn ? 'Tae-Kwon!! Board Break!! 💥' : '태권！迴旋踢破板！💥', 1800);
        this.spawnProp(
          `<svg width="58" height="46" viewBox="0 0 58 46"><polygon points="6,14 26,10 24,36 4,38" fill="#d97706" stroke="#431407" stroke-width="2.4" transform="rotate(-16 16 24)"/><polygon points="32,10 52,14 54,38 34,36" fill="#f59e0b" stroke="#431407" stroke-width="2.4" transform="rotate(18 42 24)"/><text x="18" y="28" font-size="18">💥</text></svg>`,
          this.x + (this.dir > 0 ? 84 : -32), 34, 1100, 'fx-pet-bonk-star'
        );
      } else if (nextState === 'bow') this.say(isEn ? 'Focus & breathe! 🥋' : '調整呼吸再來一回合！🥋', 1600);
    } else if (this.activeType === 'elephant') {
      if (nextState === 'spray') {
        this.say(isEn ? 'Namaste Rainbow Splash! 🌈' : '印度節慶彩虹噴泉！🌈', 2000);
        this.spawnProp(
          `<svg width="64" height="54" viewBox="0 0 64 54"><circle cx="16" cy="36" r="5" fill="#38bdf8"/><circle cx="32" cy="18" r="6" fill="#facc15"/><circle cx="48" cy="28" r="5.5" fill="#f472b6"/><circle cx="24" cy="12" r="4" fill="#4ade80"/></svg>`,
          this.x + (this.dir > 0 ? 78 : -20), 62, 1300, 'fx-pet-dust'
        );
      } else if (nextState === 'trumpet') this.say(isEn ? 'Toot-toot! Keep going! 🐘' : '叭噗！沒關係繼續加油！🐘', 1600);
    } else if (this.activeType === 'cowboy') {
      if (nextState === 'lasso') this.say(isEn ? 'Yeehaw!! Quick Draw!! 🤠⚡' : 'Yeehaw！神速套索連擊！🤠⚡', 1900);
      else if (nextState === 'hatflip') this.say(isEn ? 'Whoa! Hold onto my hat! 🎩' : '哇！牛仔帽差點飛走！🎩', 1500);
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
    } else if (this.activeType === 'hamster') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 2000);
      } else if (r < 0.45) this.enterState('munch', 2600);
      else this.enterState('sprint', 2100);
    } else if (this.activeType === 'capybara') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 3000 + Math.random() * 2000);
      } else if (r < 0.55) this.enterState('spa', 3400);
      else this.enterState('cheer', 2400);
    } else if (this.activeType === 'penguin') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2200 + Math.random() * 1800);
      } else if (r < 0.58) this.enterState('slide', 2300);
      else this.enterState('slip', 1500);
    } else if (this.activeType === 'panda') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 1800);
      } else if (r < 0.45) this.enterState('bamboo', 2900);
      else if (r < 0.80) this.enterState('roll', 1900);
      else this.enterState('cheer', 2100);
    } else if (this.activeType === 'ufo') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2600 + Math.random() * 1800);
      } else if (r < 0.55) this.enterState('beam', 2600);
      else this.enterState('turbo', 2000);
    } else if (this.activeType === 'ninja') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2200 + Math.random() * 1800);
      } else if (r < 0.50) this.enterState('sprint', 2100);
      else this.enterState('shuriken', 1900);
    } else if (this.activeType === 'boba') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 1800);
      } else this.enterState('shake', 2200);
    } else if (this.activeType === 'taekwondo') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 1800);
      } else if (r < 0.62) this.enterState('kick', 1900);
      else this.enterState('bow', 1800);
    } else if (this.activeType === 'elephant') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2600 + Math.random() * 1800);
      } else this.enterState('spray', 2300);
    } else if (this.activeType === 'cowboy') {
      if (this.state !== 'walk') {
        this.dir = Math.random() < 0.5 ? 1 : -1;
        this.enterState('walk', 2400 + Math.random() * 1800);
      } else this.enterState('lasso', 2200);
    }
  },

  reactToTyping(eventType) {
    if (this.activeType === 'off' || !this.rootEl) return;
    if (eventType === 'mistake') {
      if (this.activeType === 'cat' && this.state !== 'scratch') this.enterState('scratch', 1600);
      else if (this.activeType === 'dog' && this.state === 'walk') this.enterState(Math.random() < 0.5 ? 'pee' : 'pant', 2200);
      else if (this.activeType === 'dino' && (this.state === 'walk' || this.state === 'sprint')) this.enterState('fall', 1250);
      else if (this.activeType === 'hamster' && this.state !== 'tumble') this.enterState('tumble', 1450);
      else if (this.activeType === 'capybara' && this.state !== 'bounce') this.enterState('bounce', 1500);
      else if (this.activeType === 'penguin' && this.state !== 'slip') this.enterState('slip', 1450);
      else if (this.activeType === 'panda' && this.state !== 'roll') this.enterState('roll', 1700);
      else if (this.activeType === 'ufo' && this.state !== 'wobble') this.enterState('wobble', 1350);
      else if (this.activeType === 'ninja' && this.state !== 'smoke') this.enterState('smoke', 1450);
      else if (this.activeType === 'boba' && this.state !== 'spill') this.enterState('spill', 1550);
      else if (this.activeType === 'taekwondo' && this.state !== 'bow') this.enterState('bow', 1500);
      else if (this.activeType === 'elephant' && this.state !== 'trumpet') this.enterState('trumpet', 1550);
      else if (this.activeType === 'cowboy' && this.state !== 'hatflip') this.enterState('hatflip', 1500);
    } else if (eventType === 'excited') {
      if (this.activeType === 'dog' && this.state !== 'spin') this.enterState('spin', 2200);
      else if (this.activeType === 'dino' && this.state === 'walk') this.enterState('sprint', 2500);
      else if (this.activeType === 'hamster') this.enterState('sprint', 2400);
      else if (this.activeType === 'capybara') this.enterState('cheer', 2400);
      else if (this.activeType === 'penguin') this.enterState('slide', 2400);
      else if (this.activeType === 'panda') this.enterState('cheer', 2400);
      else if (this.activeType === 'ufo') this.enterState('turbo', 2300);
      else if (this.activeType === 'ninja') this.enterState(Math.random() < 0.5 ? 'shuriken' : 'sprint', 2200);
      else if (this.activeType === 'boba') this.enterState('shake', 2300);
      else if (this.activeType === 'taekwondo') this.enterState('kick', 2100);
      else if (this.activeType === 'elephant') this.enterState('spray', 2300);
      else if (this.activeType === 'cowboy') this.enterState('lasso', 2200);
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
        // 🐱 LINE 貼圖級：橘貓開心晃悠散步（漸層橘毛＋頭頂高光＋雙星光大眼）
        this.bodyEl.innerHTML = `
          <svg width="108" height="88" viewBox="0 0 96 76">
            <defs><radialGradient id="gCatWalk" cx="38%" cy="28%" r="72%"><stop offset="0%" stop-color="#ffedd5"/><stop offset="50%" stop-color="#fdba74"/><stop offset="100%" stop-color="#f97316"/></radialGradient></defs>
            <ellipse cx="48" cy="69" rx="28" ry="5" fill="rgba(15,23,42,0.16)"/>
            <path class="pet-tail-wag" d="M22 46 Q8 32 16 16" stroke="#fb923c" stroke-width="8.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="42" cy="48" rx="21" ry="15" fill="url(#gCatWalk)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="44" cy="54" rx="13" ry="7" fill="#fff7ed"/>
            <ellipse class="pet-leg-a" cx="30" cy="63" rx="6" ry="5" fill="#fff7ed" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-b" cx="41" cy="64" rx="6" ry="5" fill="#fff7ed" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-b" cx="52" cy="63" rx="6" ry="5" fill="#fff7ed" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-a" cx="62" cy="64" rx="6" ry="5" fill="#fff7ed" stroke="#431407" stroke-width="2.4"/>
            <circle cx="62" cy="30" r="20" fill="url(#gCatWalk)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="55" cy="18" rx="8" ry="3" fill="#ffffff" opacity="0.52" transform="rotate(-14 55 18)"/>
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
        // 🐶 LINE 貼圖級：柴犬散步 / 追尾巴繞圈跑（漸層柴毛＋頭頂高光＋厚實描邊）
        const isSpin = (s === 'spin');
        this.bodyEl.innerHTML = `
          <svg width="108" height="88" viewBox="0 0 96 76">
            <defs><radialGradient id="gShiba" cx="38%" cy="28%" r="72%"><stop offset="0%" stop-color="#fef3c7"/><stop offset="52%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></radialGradient></defs>
            <ellipse cx="48" cy="69" rx="28" ry="5" fill="rgba(15,23,42,0.16)"/>
            <circle class="pet-tail-wag" cx="20" cy="40" r="8" fill="url(#gShiba)" stroke="#431407" stroke-width="2.8"/>
            <ellipse cx="44" cy="48" rx="22" ry="15" fill="url(#gShiba)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="46" cy="54" rx="14" ry="8" fill="#fffbeb"/>
            <ellipse class="pet-leg-a" cx="31" cy="63" rx="6" ry="5" fill="#fffbeb" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-b" cx="42" cy="64" rx="6" ry="5" fill="#fffbeb" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-b" cx="54" cy="63" rx="6" ry="5" fill="#fffbeb" stroke="#431407" stroke-width="2.4"/>
            <ellipse class="pet-leg-a" cx="63" cy="64" rx="6" ry="5" fill="#fffbeb" stroke="#431407" stroke-width="2.4"/>
            <circle cx="64" cy="30" r="20" fill="url(#gShiba)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="57" cy="17" rx="7.5" ry="2.8" fill="#ffffff" opacity="0.5" transform="rotate(-14 57 17)"/>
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
        // 🦖 LINE 貼圖級：胖嘟嘟翠綠小恐龍（立體漸層綠＋橘黃背刺＋粗描邊）
        const dizzy = (s === 'bonk' || s === 'fall');
        this.bodyEl.innerHTML = `
          <svg width="114" height="94" viewBox="0 0 102 84">
            <defs><radialGradient id="gDino" cx="38%" cy="28%" r="72%"><stop offset="0%" stop-color="#bbf7d0"/><stop offset="52%" stop-color="#4ade80"/><stop offset="100%" stop-color="#16a34a"/></radialGradient></defs>
            <ellipse cx="48" cy="76" rx="28" ry="5" fill="rgba(15,23,42,0.16)"/>
            <!-- 圓圓橘黃背刺 -->
            <circle cx="24" cy="40" r="6" fill="#fbbf24" stroke="#14532d" stroke-width="2.4"/>
            <circle cx="33" cy="30" r="6.5" fill="#fbbf24" stroke="#14532d" stroke-width="2.4"/>
            <circle cx="44" cy="22" r="6.5" fill="#fbbf24" stroke="#14532d" stroke-width="2.4"/>
            <!-- 肥嘟嘟小尾巴 -->
            <path d="M10 56 C16 42 28 42 36 52 L28 66 C18 66 10 62 10 56 Z" fill="url(#gDino)" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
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
    } else if (t === 'hamster') {
      const defs = `<defs>
        <radialGradient id="gHamFur" cx="40%" cy="30%" r="70%"><stop offset="0%" stop-color="#fef3c7"/><stop offset="55%" stop-color="#fcd34d"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient>
        <radialGradient id="gHamBelly" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#fef3c7"/></radialGradient>
        <radialGradient id="gWheel" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.55"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.22"/></radialGradient>
      </defs>`;
      if (s === 'munch') {
        // 🐹 LINE 貼圖級：雙頰塞爆瓜子的軟萌倉鼠
        this.bodyEl.innerHTML = `
          <svg width="112" height="102" viewBox="0 0 112 102">${defs}
            <ellipse cx="56" cy="94" rx="34" ry="5.5" fill="rgba(15,23,42,0.16)"/>
            <!-- 圓潤麻糬身體＋立體陰影 -->
            <path d="M24 72 C20 46 34 36 56 36 C78 36 92 46 88 72 C86 89 72 93 56 93 C40 93 26 89 24 72 Z" fill="url(#gHamFur)" stroke="#431407" stroke-width="3.2" stroke-linejoin="round"/>
            <ellipse cx="56" cy="72" rx="20" ry="16" fill="url(#gHamBelly)"/>
            <!-- 粉紅小肉球腳丫 -->
            <ellipse cx="38" cy="91" rx="8" ry="4.5" fill="#fda4af" stroke="#431407" stroke-width="2.6"/>
            <ellipse cx="74" cy="91" rx="8" ry="4.5" fill="#fda4af" stroke="#431407" stroke-width="2.6"/>
            <!-- 圓耳朵＋內耳粉 -->
            <circle cx="32" cy="24" r="10.5" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
            <circle cx="32" cy="25" r="5.5" fill="#fda4af"/>
            <circle cx="80" cy="24" r="10.5" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
            <circle cx="80" cy="25" r="5.5" fill="#fda4af"/>
            <!-- 澎澎大臉＋鼓爆雙頰 -->
            <path d="M22 46 C22 24 38 18 56 18 C74 18 90 24 90 46 C94 60 80 68 56 68 C32 68 18 60 22 46 Z" fill="url(#gHamFur)" stroke="#431407" stroke-width="3.2"/>
            <!-- 頭頂光澤＋額頭三條萌毛 -->
            <ellipse cx="46" cy="25" rx="11" ry="4" fill="#ffffff" opacity="0.55" transform="rotate(-12 46 25)"/>
            <path d="M56 18 Q54 11 58 10 M59 18 Q63 13 66 15" stroke="#431407" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <!-- 塞滿瓜子的澎澎白腮幫子 -->
            <ellipse cx="31" cy="54" rx="12" ry="9.5" fill="#fffbeb" stroke="#92400e" stroke-width="2"/>
            <ellipse cx="81" cy="54" rx="12" ry="9.5" fill="#fffbeb" stroke="#92400e" stroke-width="2"/>
            <!-- 漫畫風斜線腮紅 -->
            <ellipse cx="32" cy="54" rx="7" ry="4" fill="#fb7185" opacity="0.5"/>
            <ellipse cx="80" cy="54" rx="7" ry="4" fill="#fb7185" opacity="0.5"/>
            <!-- 雙星光水汪汪大眼 -->
            <circle cx="43" cy="41" r="5.2" fill="#271204"/><circle cx="41" cy="39" r="2" fill="#ffffff"/><circle cx="45" cy="43" r="1" fill="#ffffff"/>
            <circle cx="69" cy="41" r="5.2" fill="#271204"/><circle cx="67" cy="39" r="2" fill="#ffffff"/><circle cx="71" cy="43" r="1" fill="#ffffff"/>
            <!-- 粉紅小鼻＋ω 滿足嘴 -->
            <ellipse cx="56" cy="48" rx="3.2" ry="2.2" fill="#fb7185"/>
            <path d="M50 52 Q53 56 56 52 Q59 56 62 52" stroke="#431407" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <!-- 雙手抱著條紋大葵花瓜子 -->
            <path d="M56 57 C62 59 64 71 56 77 C48 71 50 59 56 57 Z" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
            <path d="M56 59 V75 M52.5 62 Q56 67 53 73 M59.5 62 Q56 67 59 73" stroke="#f8fafc" stroke-width="1.6" fill="none"/>
            <ellipse cx="47" cy="67" rx="6" ry="4.5" fill="#fde68a" stroke="#431407" stroke-width="2.4"/>
            <ellipse cx="65" cy="67" rx="6" ry="4.5" fill="#fde68a" stroke="#431407" stroke-width="2.4"/>
          </svg>`;
      } else if (s === 'tumble') {
        // 🐹 LINE 貼圖級：煞車過猛在滾輪裡四腳朝天蚊香眼
        this.bodyEl.innerHTML = `
          <svg width="114" height="104" viewBox="0 0 114 104">${defs}
            <circle cx="58" cy="54" r="42" fill="url(#gWheel)" stroke="#0284c7" stroke-width="4.5"/>
            <circle cx="58" cy="54" r="37" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 8" opacity="0.8"/>
            <g transform="rotate(155 58 56)">
              <ellipse cx="56" cy="60" rx="22" ry="17" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
              <ellipse cx="56" cy="63" rx="14" ry="11" fill="url(#gHamBelly)"/>
              <circle cx="68" cy="43" r="18" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
              <circle cx="58" cy="29" r="6" fill="#fcd34d" stroke="#431407" stroke-width="2.4"/>
              <circle cx="77" cy="30" r="6" fill="#fcd34d" stroke="#431407" stroke-width="2.4"/>
              <path d="M60 40 L66 46 M66 40 L60 46 M72 40 L78 46 M78 40 L72 46" stroke="#431407" stroke-width="2.6" stroke-linecap="round"/>
              <ellipse cx="69" cy="51" rx="4" ry="2.5" fill="#fb7185"/>
            </g>
            <path d="M18 22 L22 14 L26 22 L34 26 L26 30 L22 38 L18 30 L10 26 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/>
            <path d="M88 16 L91 10 L94 16 L100 19 L94 22 L91 28 L88 22 L82 19 Z" fill="#fb7185" stroke="#be123c" stroke-width="1.8"/>
          </svg>`;
      } else {
        // 🐹 LINE 貼圖級：透明滾輪旋轉狂奔（支援高速渦輪殘影）
        const isFast = s === 'sprint';
        this.bodyEl.innerHTML = `
          <svg width="116" height="104" viewBox="0 0 116 104">${defs}
            <ellipse cx="58" cy="97" rx="36" ry="5" fill="rgba(15,23,42,0.18)"/>
            <!-- 旋轉滾輪輻條 -->
            <circle cx="58" cy="54" r="42" fill="url(#gWheel)" stroke="${isFast ? '#f59e0b' : '#0284c7'}" stroke-width="4.8"/>
            <g class="pet-wheel-spin">
              <line x1="58" y1="14" x2="58" y2="94" stroke="${isFast ? '#fbbf24' : '#38bdf8'}" stroke-width="2.4" opacity="0.65"/>
              <line x1="18" y1="54" x2="98" y2="54" stroke="${isFast ? '#fbbf24' : '#38bdf8'}" stroke-width="2.4" opacity="0.65"/>
              <line x1="30" y1="26" x2="86" y2="82" stroke="${isFast ? '#fbbf24' : '#38bdf8'}" stroke-width="2" opacity="0.45"/>
              <line x1="86" y1="26" x2="30" y2="82" stroke="${isFast ? '#fbbf24' : '#38bdf8'}" stroke-width="2" opacity="0.45"/>
            </g>
            <!-- 奔跑倉鼠身體 -->
            <path d="M32 68 C32 48 52 44 68 50 C82 56 80 76 62 79 C42 82 32 76 32 68 Z" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="56" cy="70" rx="15" ry="9" fill="url(#gHamBelly)"/>
            <ellipse cx="42" cy="79" rx="6.5" ry="4" fill="#fda4af" stroke="#431407" stroke-width="2.2" class="pet-leg-a"/>
            <ellipse cx="66" cy="79" rx="6.5" ry="4" fill="#fda4af" stroke="#431407" stroke-width="2.2" class="pet-leg-b"/>
            <!-- 圓萌大頭 -->
            <circle cx="64" cy="31" r="6.5" fill="url(#gHamFur)" stroke="#431407" stroke-width="2.6"/><circle cx="64" cy="31" r="3" fill="#fda4af"/>
            <circle cx="80" cy="33" r="6.5" fill="url(#gHamFur)" stroke="#431407" stroke-width="2.6"/><circle cx="80" cy="33" r="3" fill="#fda4af"/>
            <ellipse cx="72" cy="48" rx="19" ry="17" fill="url(#gHamFur)" stroke="#431407" stroke-width="3"/>
            <ellipse cx="68" cy="37" rx="7" ry="3" fill="#ffffff" opacity="0.5"/>
            <circle cx="79" cy="45" r="4.4" fill="#271204"/><circle cx="77.5" cy="43.5" r="1.7" fill="#ffffff"/>
            <ellipse cx="73" cy="54" rx="6" ry="3.8" fill="#fb7185" opacity="0.58"/>
            <ellipse cx="90" cy="49" rx="2.8" ry="2.2" fill="#fb7185"/>
            <path d="M82 54 Q86 58 89 54" stroke="#431407" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            ${isFast ? '<path d="M4 38 H22 M2 50 H18 M6 62 H24" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>' : ''}
          </svg>`;
      }
    } else if (t === 'capybara') {
      const defs = `<defs>
        <linearGradient id="gCapFur" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#c28446"/><stop offset="65%" stop-color="#9a6332"/><stop offset="100%" stop-color="#7c4a21"/></linearGradient>
        <radialGradient id="gOrg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fed7aa"/><stop offset="45%" stop-color="#fb923c"/><stop offset="100%" stop-color="#ea580c"/></radialGradient>
        <linearGradient id="gTub" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
      </defs>`;
      if (s === 'spa') {
        // 🦫 LINE 貼圖級：檜木溫泉桶泡湯水豚君
        this.bodyEl.innerHTML = `
          <svg width="116" height="102" viewBox="0 0 116 102">${defs}
            <ellipse cx="58" cy="94" rx="40" ry="5.5" fill="rgba(15,23,42,0.18)"/>
            <!-- 圓呼呼水豚大頭 -->
            <path d="M30 56 C28 32 42 22 62 22 C82 22 92 32 90 56 Z" fill="url(#gCapFur)" stroke="#431407" stroke-width="3.2" stroke-linejoin="round"/>
            <ellipse cx="75" cy="45" rx="13" ry="10" fill="#b4743c" opacity="0.6"/>
            <ellipse cx="42" cy="25" rx="6" ry="7" transform="rotate(-18 42 25)" fill="#854d0e" stroke="#431407" stroke-width="2.6"/>
            <!-- 頭頂光亮小橘子 -->
            <circle cx="58" cy="18" r="10" fill="url(#gOrg)" stroke="#7c2d12" stroke-width="2.6"/>
            <ellipse cx="54" cy="14" rx="3.2" ry="1.8" fill="#ffffff" opacity="0.65" transform="rotate(-25 54 14)"/>
            <path d="M58 8 Q65 2 69 7 Q64 11 58 8 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>
            <!-- 佛系閉眼＋粉紅腮紅 -->
            <path d="M50 41 Q56 44 62 41" stroke="#271204" stroke-width="3" fill="none" stroke-linecap="round"/>
            <ellipse cx="56" cy="48" rx="6.5" ry="3.4" fill="#fb7185" opacity="0.55"/>
            <!-- 溫泉水面與檜木桶 -->
            <rect x="16" y="56" width="84" height="36" rx="12" fill="url(#gTub)" stroke="#431407" stroke-width="3.2"/>
            <ellipse cx="58" cy="58" rx="40" ry="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
            <ellipse cx="44" cy="58" rx="10" ry="2.6" fill="#ffffff" opacity="0.65"/>
            <line x1="18" y1="71" x2="98" y2="71" stroke="#431407" stroke-width="2.6"/>
            <line x1="18" y1="82" x2="98" y2="82" stroke="#431407" stroke-width="2.6"/>
            <!-- 溫泉標誌 -->
            <text x="86" y="24" font-size="16">♨️</text>
          </svg>`;
      } else {
        // 🦫 LINE 貼圖級：頭頂橘子淡定慢走 / 橘子彈跳 (bounce) / 雙橘疊疊樂 (cheer)
        const orangeCls = s === 'bounce' ? 'pet-tangerine-hop' : '';
        const extraOrange = s === 'cheer'
          ? `<circle cx="74" cy="8" r="8" fill="url(#gOrg)" stroke="#7c2d12" stroke-width="2.4"/><path d="M74 0 Q80 -5 84 0 Q79 3 74 0 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>`
          : '';
        this.bodyEl.innerHTML = `
          <svg width="116" height="102" viewBox="0 0 116 102">${defs}
            <ellipse cx="56" cy="94" rx="40" ry="5.5" fill="rgba(15,23,42,0.16)"/>
            <!-- 圓胖胖土司麵包身材 -->
            <path d="M16 68 C14 44 32 36 58 38 C82 40 88 52 84 72 C82 86 22 86 16 68 Z" fill="url(#gCapFur)" stroke="#431407" stroke-width="3.2" stroke-linejoin="round"/>
            <ellipse cx="48" cy="46" rx="18" ry="6" fill="#ffffff" opacity="0.22"/>
            <!-- 呆萌小短腿 -->
            <rect x="26" y="76" width="11" height="15" rx="5.5" fill="#7c4a21" stroke="#431407" stroke-width="2.8" class="pet-leg-a"/>
            <rect x="64" y="76" width="11" height="15" rx="5.5" fill="#7c4a21" stroke="#431407" stroke-width="2.8" class="pet-leg-b"/>
            <!-- 招牌方圓水豚大頭 -->
            <path d="M52 44 C52 24 68 20 84 22 C100 24 106 34 104 48 C102 60 88 64 70 62 C56 60 52 54 52 44 Z" fill="url(#gCapFur)" stroke="#431407" stroke-width="3.2" stroke-linejoin="round"/>
            <ellipse cx="60" cy="24" rx="5.5" ry="6.5" transform="rotate(-18 60 24)" fill="#7c4a21" stroke="#431407" stroke-width="2.6"/>
            <!-- 佛系一字眼＋粉紅臉頰＋微笑嘴 -->
            <line x1="74" y1="39" x2="84" y2="39" stroke="#271204" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="79" cy="47" rx="6" ry="3.4" fill="#fb7185" opacity="0.58"/>
            <ellipse cx="98" cy="42" rx="3.2" ry="2.4" fill="#431407"/>
            <path d="M90 51 Q95 55 100 50" stroke="#271204" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <!-- 頭頂發光小橘子（出錯時彈起再穩接！） -->
            <g class="${orangeCls}">
              <circle cx="74" cy="21" r="9.5" fill="url(#gOrg)" stroke="#7c2d12" stroke-width="2.6"/>
              <ellipse cx="70" cy="17" rx="3" ry="1.8" fill="#ffffff" opacity="0.65" transform="rotate(-25 70 17)"/>
              <path d="M74 11 Q81 5 85 10 Q80 14 74 11 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>
              ${extraOrange}
            </g>
          </svg>`;
      }
    } else if (t === 'penguin') {
      const defs = `<defs>
        <linearGradient id="gPenBlue" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
        <linearGradient id="gBeak" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#f97316"/></linearGradient>
      </defs>`;
      if (s === 'slide') {
        // 🐧 LINE 貼圖級：肚皮貼地高速冰上滑行企鵝
        this.bodyEl.innerHTML = `
          <svg width="118" height="84" viewBox="0 0 118 84">${defs}
            <ellipse cx="58" cy="74" rx="46" ry="6" fill="rgba(56,189,248,0.34)"/>
            <path d="M18 54 C18 32 40 24 68 28 C90 32 98 44 96 60 C94 72 22 72 18 54 Z" fill="url(#gPenBlue)" stroke="#0f172a" stroke-width="3.2"/>
            <path d="M26 62 C36 69 82 69 92 60 C84 53 38 52 26 62 Z" fill="#ffffff"/>
            <!-- 滑行微笑大頭 -->
            <circle cx="86" cy="40" r="19" fill="url(#gPenBlue)" stroke="#0f172a" stroke-width="3.2"/>
            <ellipse cx="90" cy="44" rx="13" ry="12" fill="#ffffff"/>
            <circle cx="92" cy="39" r="4.2" fill="#0f172a"/><circle cx="90.5" cy="37.5" r="1.6" fill="#ffffff"/>
            <ellipse cx="87" cy="47" rx="5" ry="3" fill="#fb7185" opacity="0.62"/>
            <path d="M98 41 L113 45 L98 50 Z" fill="url(#gBeak)" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
            <!-- 舉高歡呼的小翅膀＋冰晶 -->
            <path d="M36 46 Q18 32 10 38" stroke="#1e293b" stroke-width="10" stroke-linecap="round" fill="none"/>
            <path d="M36 46 Q18 32 10 38" stroke="#475569" stroke-width="5" stroke-linecap="round" fill="none"/>
            <text x="6" y="24" font-size="16">❄️</text><text x="26" y="18" font-size="13">✨</text>
          </svg>`;
      } else {
        // 🐧 LINE 貼圖級：圓滾滾呆萌小企鵝（搖擺走 / 滑倒冒星星）
        const dizzy = s === 'slip';
        this.bodyEl.innerHTML = `
          <svg width="106" height="102" viewBox="0 0 106 102">${defs}
            <ellipse cx="53" cy="95" rx="30" ry="5.5" fill="rgba(15,23,42,0.16)"/>
            <ellipse cx="40" cy="91" rx="11" ry="5.5" fill="url(#gBeak)" stroke="#9a3412" stroke-width="2.6" class="pet-leg-a"/>
            <ellipse cx="66" cy="91" rx="11" ry="5.5" fill="url(#gBeak)" stroke="#9a3412" stroke-width="2.6" class="pet-leg-b"/>
            <!-- 胖嘟嘟梨形企鵝身體 -->
            <path d="M23 64 C21 36 35 20 53 20 C71 20 85 36 83 64 C81 86 68 92 53 92 C38 92 25 86 23 64 Z" fill="url(#gPenBlue)" stroke="#0f172a" stroke-width="3.2"/>
            <path d="M33 64 C33 44 41 34 53 34 C65 34 73 44 73 64 C73 82 64 88 53 88 C42 88 33 82 33 64 Z" fill="#ffffff"/>
            <!-- 可愛圍巾 -->
            <path d="M30 48 Q53 56 76 48 L74 56 Q53 63 32 56 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.2"/>
            <!-- 兩側小翅膀 -->
            <ellipse cx="20" cy="${dizzy ? 46 : 60}" rx="7.5" ry="16" transform="rotate(${dizzy ? -48 : 16} 20 56)" fill="url(#gPenBlue)" stroke="#0f172a" stroke-width="2.8"/>
            <ellipse cx="86" cy="${dizzy ? 46 : 60}" rx="7.5" ry="16" transform="rotate(${dizzy ? 48 : -16} 86 56)" fill="url(#gPenBlue)" stroke="#0f172a" stroke-width="2.8"/>
            <!-- 水汪汪星光眼 / 蚊香滑倒眼 -->
            ${dizzy
              ? '<path d="M39 32 L46 39 M46 32 L39 39 M60 32 L67 39 M67 32 L60 39" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/><text x="78" y="18" font-size="16">💫</text>'
              : '<circle cx="43" cy="35" r="4.8" fill="#0f172a"/><circle cx="41.5" cy="33.5" r="1.8" fill="#ffffff"/><circle cx="63" cy="35" r="4.8" fill="#0f172a"/><circle cx="61.5" cy="33.5" r="1.8" fill="#ffffff"/>'}
            <ellipse cx="36" cy="43" rx="5.5" ry="3" fill="#fb7185" opacity="0.62"/>
            <ellipse cx="70" cy="43" rx="5.5" ry="3" fill="#fb7185" opacity="0.62"/>
            <path d="M48 40 L58 40 L53 48 Z" fill="url(#gBeak)" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
          </svg>`;
      }
    } else if (t === 'panda') {
      const defs = `<defs>
        <radialGradient id="gPanW" cx="40%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e2e8f0"/></radialGradient>
      </defs>`;
      if (s === 'roll') {
        // 🐼 LINE 貼圖級：圓滾滾黑白熊貓球
        this.bodyEl.innerHTML = `
          <svg width="96" height="96" viewBox="0 0 96 96">${defs}
            <circle cx="48" cy="48" r="36" fill="url(#gPanW)" stroke="#0f172a" stroke-width="3.4"/>
            <path d="M14 38 Q48 26 82 38 L82 56 Q48 66 14 56 Z" fill="#1e293b"/>
            <circle cx="24" cy="22" r="10" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
            <circle cx="72" cy="22" r="10" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
            <ellipse cx="36" cy="44" rx="7" ry="5.5" fill="#0f172a"/><circle cx="35" cy="42.5" r="2.2" fill="#ffffff"/>
            <ellipse cx="60" cy="44" rx="7" ry="5.5" fill="#0f172a"/><circle cx="59" cy="42.5" r="2.2" fill="#ffffff"/>
            <ellipse cx="48" cy="52" rx="3.8" ry="2.6" fill="#0f172a"/>
          </svg>`;
      } else {
        // 🐼 LINE 貼圖級：軟萌啃竹子／揮竹子應援胖熊貓
        const hasBamboo = s === 'bamboo' || s === 'cheer';
        this.bodyEl.innerHTML = `
          <svg width="114" height="102" viewBox="0 0 114 102">${defs}
            <ellipse cx="54" cy="95" rx="34" ry="5.5" fill="rgba(15,23,42,0.16)"/>
            <!-- 圓呼呼熊貓身體 -->
            <path d="M24 68 C22 48 36 42 54 42 C72 42 86 48 84 68 C82 88 70 92 54 92 C38 92 26 88 24 68 Z" fill="url(#gPanW)" stroke="#0f172a" stroke-width="3.2"/>
            <path d="M25 56 Q54 66 83 56 L83 68 Q54 78 25 68 Z" fill="#1e293b"/>
            <!-- 粉紅肉球腳掌 -->
            <circle cx="36" cy="86" r="10" fill="#1e293b" stroke="#0f172a" stroke-width="2.6"/><circle cx="36" cy="87" r="4" fill="#fda4af"/>
            <circle cx="72" cy="86" r="10" fill="#1e293b" stroke="#0f172a" stroke-width="2.6"/><circle cx="72" cy="87" r="4" fill="#fda4af"/>
            <!-- 圓圓黑耳朵 -->
            <circle cx="30" cy="21" r="10.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8"/>
            <circle cx="78" cy="21" r="10.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8"/>
            <!-- 澎澎熊貓大頭 -->
            <ellipse cx="54" cy="39" rx="27" ry="23" fill="url(#gPanW)" stroke="#0f172a" stroke-width="3.2"/>
            <ellipse cx="45" cy="24" rx="10" ry="3.8" fill="#ffffff" opacity="0.7" transform="rotate(-12 45 24)"/>
            <!-- 招牌八字黑眼圈＋雙星光眼 -->
            <ellipse cx="42" cy="39" rx="8" ry="6.5" transform="rotate(-16 42 39)" fill="#1e293b"/>
            <ellipse cx="66" cy="39" rx="8" ry="6.5" transform="rotate(16 66 39)" fill="#1e293b"/>
            <circle cx="42" cy="38" r="2.8" fill="#ffffff"/><circle cx="44" cy="40.5" r="1.1" fill="#ffffff"/>
            <circle cx="66" cy="38" r="2.8" fill="#ffffff"/><circle cx="68" cy="40.5" r="1.1" fill="#ffffff"/>
            <!-- 粉紅腮紅＋ω 笑嘴 -->
            <ellipse cx="33" cy="47" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.58"/>
            <ellipse cx="75" cy="47" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.58"/>
            <ellipse cx="54" cy="46" rx="4" ry="2.8" fill="#0f172a"/>
            <path d="M48 51 Q51 55 54 51 Q57 55 60 51" stroke="#0f172a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            ${hasBamboo ? `<g class="${s === 'cheer' ? 'pet-bamboo-wave' : ''}">
              <line x1="84" y1="78" x2="98" y2="20" stroke="#16a34a" stroke-width="7.5" stroke-linecap="round"/>
              <line x1="86" y1="62" x2="92" y2="63" stroke="#dcfce7" stroke-width="2"/>
              <line x1="91" y1="42" x2="97" y2="43" stroke="#dcfce7" stroke-width="2"/>
              <path d="M94 34 Q108 26 105 38 Q98 40 94 34 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>
              ${s === 'cheer' ? '<text x="86" y="16" font-size="16">✨</text>' : ''}
            </g>` : ''}
          </svg>`;
      }
    } else if (t === 'ufo') {
      // 🛸 LINE 貼圖級：玻璃光澤飛碟＋軟萌雙觸角綠外星人
      const isBeam = s === 'beam';
      const isTurbo = s === 'turbo';
      const isWobble = s === 'wobble';
      this.bodyEl.innerHTML = `
        <svg width="120" height="106" viewBox="0 0 120 106">
          <defs>
            <linearGradient id="gUfoMetal" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
            <linearGradient id="gUfoGlass" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/><stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.45"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.28"/></linearGradient>
            <linearGradient id="gUfoBeam" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.58"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.04"/></linearGradient>
          </defs>
          ${isBeam ? '<polygon class="pet-ufo-beam" points="38,62 82,62 104,104 16,104" fill="url(#gUfoBeam)" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 4"/>' : ''}
          ${isTurbo ? '<path d="M2 46 H26" stroke="#f43f5e" stroke-width="4.5" stroke-linecap="round"/><path d="M6 52 H28" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/><path d="M4 58 H26" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>' : ''}
          <g transform="${isWobble ? 'rotate(-14 60 52)' : ''}">
            <!-- 可愛雙觸角果凍綠外星人 -->
            <line x1="50" y1="26" x2="44" y2="13" stroke="#15803d" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="12" r="4" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
            <line x1="70" y1="26" x2="76" y2="13" stroke="#15803d" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="12" r="4" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
            <circle cx="60" cy="36" r="15" fill="#4ade80" stroke="#14532d" stroke-width="2.8"/>
            <circle cx="54" cy="35" r="4.2" fill="#0f172a"/><circle cx="52.5" cy="33.5" r="1.6" fill="#ffffff"/>
            <circle cx="66" cy="35" r="4.2" fill="#0f172a"/><circle cx="64.5" cy="33.5" r="1.6" fill="#ffffff"/>
            <ellipse cx="48" cy="40" rx="3.5" ry="2" fill="#fb7185" opacity="0.6"/>
            <ellipse cx="72" cy="40" rx="3.5" ry="2" fill="#fb7185" opacity="0.6"/>
            <path d="M55 42 Q60 46 65 42" stroke="#14532d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <!-- 透明泡泡玻璃罩＋弧形反光 -->
            <path d="M32 48 C32 16 88 16 88 48 Z" fill="url(#gUfoGlass)" stroke="#0369a1" stroke-width="3"/>
            <path d="M40 34 Q46 22 58 21" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.78"/>
            <!-- 立體金屬飛碟本體＋發光霓虹燈 -->
            <ellipse cx="60" cy="54" rx="44" ry="14" fill="url(#gUfoMetal)" stroke="#1e293b" stroke-width="3.2"/>
            <ellipse cx="60" cy="59" rx="24" ry="7" fill="#475569" stroke="#1e293b" stroke-width="2.2"/>
            <circle cx="30" cy="54" r="4.2" fill="#facc15" stroke="#854d0e" stroke-width="1.6"/>
            <circle cx="49" cy="58" r="4.2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
            <circle cx="71" cy="58" r="4.2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
            <circle cx="90" cy="54" r="4.2" fill="#4ade80" stroke="#166534" stroke-width="1.6"/>
          </g>
        </svg>`;
    } else if (t === 'ninja') {
      // 🇯🇵 LINE 貼圖級：日本 Q 版小忍者（深靛頭套＋飄逸紅圍巾＋火影跑／手裏劍／煙霧彈）
      const isSmoke = s === 'smoke';
      const isSprint = s === 'sprint';
      this.bodyEl.innerHTML = `
        <svg width="114" height="104" viewBox="0 0 114 104">
          <defs>
            <linearGradient id="gNinSuit" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#312e81"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
            <linearGradient id="gNinRed" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#be123c"/></linearGradient>
          </defs>
          <ellipse cx="56" cy="96" rx="30" ry="5" fill="rgba(15,23,42,0.18)"/>
          <!-- 飄逸紅圍巾尾巴 -->
          <path class="pet-tail-wag" d="M36 60 Q14 54 6 66 Q18 72 36 68 Z" fill="url(#gNinRed)" stroke="#4c0519" stroke-width="2.6" stroke-linejoin="round"/>
          <g transform="${isSprint ? 'rotate(14 56 62)' : ''}">
            <!-- 忍者小身體＋十字束腰帶 -->
            <path d="M34 62 C32 52 76 52 74 62 L76 86 C74 92 38 92 36 86 Z" fill="url(#gNinSuit)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
            <rect x="35" y="72" width="40" height="7" rx="3" fill="url(#gNinRed)" stroke="#4c0519" stroke-width="2.2"/>
            <ellipse cx="44" cy="91" rx="7" ry="4.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" class="pet-leg-a"/>
            <ellipse cx="66" cy="91" rx="7" ry="4.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" class="pet-leg-b"/>
            <!-- 背部武士刀柄 -->
            <line x1="30" y1="42" x2="46" y2="62" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="29" cy="40" r="4" fill="#facc15" stroke="#854d0e" stroke-width="1.8"/>
            <!-- Q 版圓大頭＋忍者頭套 -->
            <circle cx="56" cy="36" r="25" fill="url(#gNinSuit)" stroke="#0f172a" stroke-width="3.2"/>
            <ellipse cx="46" cy="20" rx="10" ry="3.6" fill="#ffffff" opacity="0.22" transform="rotate(-14 46 20)"/>
            <!-- 紅色護額頭帶＋金屬標章 -->
            <path d="M31 28 Q56 22 81 28 L81 36 Q56 30 31 36 Z" fill="url(#gNinRed)" stroke="#4c0519" stroke-width="2.4"/>
            <rect x="48" y="23" width="16" height="9" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
            <!-- 露出水汪汪熱血大眼的臉部開口 -->
            <rect x="37" y="34" width="38" height="15" rx="7" fill="#fde68a" stroke="#0f172a" stroke-width="2.4"/>
            ${isSmoke
              ? '<path d="M44 38 L50 44 M50 38 L44 44 M62 38 L68 44 M68 38 L62 44" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>'
              : '<circle cx="47" cy="41.5" r="4.2" fill="#0f172a"/><circle cx="45.8" cy="40" r="1.6" fill="#ffffff"/><circle cx="65" cy="41.5" r="4.2" fill="#0f172a"/><circle cx="63.8" cy="40" r="1.6" fill="#ffffff"/>'}
            <ellipse cx="41" cy="45.5" rx="3.4" ry="1.8" fill="#fb7185" opacity="0.65"/>
            <ellipse cx="71" cy="45.5" rx="3.4" ry="1.8" fill="#fb7185" opacity="0.65"/>
          </g>
          ${isSmoke ? '<circle cx="24" cy="76" r="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.2" opacity="0.9"/><circle cx="88" cy="74" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2" opacity="0.9"/>' : ''}
        </svg>`;
    } else if (t === 'boba') {
      // 🇹🇼 LINE 貼圖級：台灣手搖珍奶小精靈（漸層奶茶＋Q彈黑糖珍珠＋粉紅粗吸管）
      const isSpill = s === 'spill';
      const isShake = s === 'shake';
      this.bodyEl.innerHTML = `
        <svg width="110" height="106" viewBox="0 0 110 106">
          <defs>
            <linearGradient id="gMilkTea" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#d9a066"/><stop offset="100%" stop-color="#b4743c"/></linearGradient>
          </defs>
          <ellipse cx="55" cy="98" rx="30" ry="5" fill="rgba(15,23,42,0.16)"/>
          <g transform="${isSpill ? 'rotate(24 55 64)' : (isShake ? 'rotate(-8 55 60)' : '')}">
            <!-- 粉紅大粗吸管 -->
            <rect x="52" y="4" width="11" height="28" rx="4" transform="rotate(8 57 18)" fill="#fb7185" stroke="#881337" stroke-width="2.8"/>
            <!-- 圓拱透明杯蓋 -->
            <path d="M26 32 C26 14 84 14 84 32 Z" fill="rgba(255,255,255,0.75)" stroke="#431407" stroke-width="3"/>
            <rect x="22" y="30" width="66" height="8" rx="4" fill="#ffffff" stroke="#431407" stroke-width="2.8"/>
            <!-- 奶茶杯身 -->
            <path d="M27 38 L34 90 C35 95 75 95 76 90 L83 38 Z" fill="url(#gMilkTea)" stroke="#431407" stroke-width="3.2" stroke-linejoin="round"/>
            <!-- 白色奶蓋波浪＋杯身反光 -->
            <path d="M28 40 Q42 46 55 41 Q68 46 82 40 L83 38 L27 38 Z" fill="#fffbeb"/>
            <line x1="34" y1="48" x2="38" y2="76" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
            <!-- 底部滿滿黑糖珍珠 -->
            <circle cx="42" cy="84" r="6" fill="#271204"/><circle cx="40.5" cy="82.5" r="1.6" fill="#fff" opacity="0.5"/>
            <circle cx="55" cy="86" r="6" fill="#271204"/><circle cx="53.5" cy="84.5" r="1.6" fill="#fff" opacity="0.5"/>
            <circle cx="68" cy="84" r="6" fill="#271204"/><circle cx="66.5" cy="82.5" r="1.6" fill="#fff" opacity="0.5"/>
            <circle cx="48" cy="76" r="5.5" fill="#271204"/>
            <circle cx="62" cy="76" r="5.5" fill="#271204"/>
            <!-- 可愛大眼與腮紅 -->
            <circle cx="44" cy="56" r="4.8" fill="#271204"/><circle cx="42.5" cy="54.5" r="1.8" fill="#ffffff"/>
            <circle cx="66" cy="56" r="4.8" fill="#271204"/><circle cx="64.5" cy="54.5" r="1.8" fill="#ffffff"/>
            <ellipse cx="37" cy="63" rx="5" ry="2.8" fill="#fb7185" opacity="0.65"/>
            <ellipse cx="73" cy="63" rx="5" ry="2.8" fill="#fb7185" opacity="0.65"/>
            <path d="M50 61 Q55 66 60 61" stroke="#271204" stroke-width="2.6" fill="none" stroke-linecap="round"/>
            ${isShake ? '<text x="86" y="34" font-size="16">✨</text><text x="8" y="42" font-size="14">✨</text>' : ''}
          </g>
        </svg>`;
    } else if (t === 'taekwondo') {
      // 🇰🇷 LINE 貼圖級：韓國跆拳道小虎（白道服＋黑帶＋迴旋踢破板）
      const isKick = s === 'kick';
      this.bodyEl.innerHTML = `
        <svg width="114" height="104" viewBox="0 0 114 104">
          <defs>
            <radialGradient id="gTiger" cx="40%" cy="30%" r="70%"><stop offset="0%" stop-color="#fde68a"/><stop offset="60%" stop-color="#fb923c"/><stop offset="100%" stop-color="#ea580c"/></radialGradient>
          </defs>
          <ellipse cx="56" cy="96" rx="30" ry="5" fill="rgba(15,23,42,0.16)"/>
          <!-- 白色跆拳道服＋黑色領口與黑帶 -->
          <path d="M34 58 L78 58 L80 88 C74 93 38 93 32 88 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M46 58 L56 70 L66 58" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="33" y="73" width="46" height="7" rx="3" fill="#0f172a"/>
          <path d="M56 78 L48 92 M56 78 L65 92" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>
          <!-- 飛踢小虎腳 -->
          ${isKick
            ? '<ellipse cx="88" cy="68" rx="13" ry="6.5" transform="rotate(-18 88 68)" fill="url(#gTiger)" stroke="#431407" stroke-width="2.8"/>'
            : '<ellipse cx="44" cy="92" rx="7.5" ry="4.5" fill="url(#gTiger)" stroke="#431407" stroke-width="2.4" class="pet-leg-a"/><ellipse cx="68" cy="92" rx="7.5" ry="4.5" fill="url(#gTiger)" stroke="#431407" stroke-width="2.4" class="pet-leg-b"/>'}
          <!-- 圓圓虎耳與萌虎大頭 -->
          <circle cx="34" cy="20" r="9" fill="url(#gTiger)" stroke="#431407" stroke-width="2.8"/><circle cx="34" cy="21" r="4.5" fill="#fda4af"/>
          <circle cx="78" cy="20" r="9" fill="url(#gTiger)" stroke="#431407" stroke-width="2.8"/><circle cx="78" cy="21" r="4.5" fill="#fda4af"/>
          <ellipse cx="56" cy="38" rx="25" ry="22" fill="url(#gTiger)" stroke="#431407" stroke-width="3.2"/>
          <!-- 額頭王字虎紋 -->
          <path d="M51 20 H61 M52 24 H60 M56 18 V27" stroke="#431407" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="56" cy="46" rx="13" ry="9" fill="#fffbeb"/>
          <circle cx="44" cy="36" r="4.6" fill="#271204"/><circle cx="42.5" cy="34.5" r="1.7" fill="#ffffff"/>
          <circle cx="68" cy="36" r="4.6" fill="#271204"/><circle cx="66.5" cy="34.5" r="1.7" fill="#ffffff"/>
          <ellipse cx="36" cy="43" rx="5" ry="2.8" fill="#fb7185" opacity="0.6"/>
          <ellipse cx="76" cy="43" rx="5" ry="2.8" fill="#fb7185" opacity="0.6"/>
          <polygon points="53,42 59,42 56,45.5" fill="#fb7185"/>
          <path d="M51 47 Q56 52 61 47" stroke="#431407" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        </svg>`;
    } else if (t === 'elephant') {
      // 🇮🇳 LINE 貼圖級：印度節慶小象（粉藍漸層＋金色皇冠與額飾＋彩虹噴泉）
      const isSpray = s === 'spray';
      this.bodyEl.innerHTML = `
        <svg width="118" height="104" viewBox="0 0 118 104">
          <defs>
            <radialGradient id="gEle" cx="40%" cy="30%" r="70%"><stop offset="0%" stop-color="#bae6fd"/><stop offset="65%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#3b82f6"/></radialGradient>
            <linearGradient id="gGold" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
          </defs>
          <ellipse cx="56" cy="96" rx="36" ry="5.5" fill="rgba(15,23,42,0.16)"/>
          <!-- 圓滾滾小象身體＋節慶金紅背毯 -->
          <ellipse cx="48" cy="68" rx="28" ry="21" fill="url(#gEle)" stroke="#1e3a8a" stroke-width="3.2"/>
          <path d="M30 54 Q48 48 64 54 L62 72 Q48 76 32 72 Z" fill="#f43f5e" stroke="#facc15" stroke-width="2.6"/>
          <rect x="28" y="78" width="12" height="15" rx="6" fill="url(#gEle)" stroke="#1e3a8a" stroke-width="2.8" class="pet-leg-a"/>
          <rect x="56" y="78" width="12" height="15" rx="6" fill="url(#gEle)" stroke="#1e3a8a" stroke-width="2.8" class="pet-leg-b"/>
          <!-- 大大招風耳 -->
          <ellipse cx="46" cy="40" rx="16" ry="20" transform="rotate(-14 46 40)" fill="url(#gEle)" stroke="#1e3a8a" stroke-width="3"/>
          <ellipse cx="46" cy="42" rx="10" ry="13" transform="rotate(-14 46 42)" fill="#fbcfe8"/>
          <!-- 可愛圓象頭＋上翹長鼻子 -->
          <circle cx="72" cy="42" r="22" fill="url(#gEle)" stroke="#1e3a8a" stroke-width="3.2"/>
          <path d="M88 44 Q108 42 104 ${isSpray ? 18 : 28}" stroke="url(#gEle)" stroke-width="11" stroke-linecap="round" fill="none"/>
          <path d="M88 44 Q108 42 104 ${isSpray ? 18 : 28}" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round" fill="none"/>
          <!-- 印度節慶小皇冠＋額頭紅點 Tilak -->
          <polygon points="60,22 65,10 72,18 79,10 84,22" fill="url(#gGold)" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="75" cy="29" r="3" fill="#f43f5e"/>
          <circle cx="78" cy="39" r="4.4" fill="#0f172a"/><circle cx="76.6" cy="37.6" r="1.6" fill="#ffffff"/>
          <ellipse cx="72" cy="47" rx="5.5" ry="3" fill="#fb7185" opacity="0.62"/>
        </svg>`;
    } else if (t === 'cowboy') {
      // 🇺🇸 LINE 貼圖級：西部牛仔小騎士（大牛仔帽＋紅領巾＋金星警徽＋套索）
      const isHatFlip = s === 'hatflip';
      const isLasso = s === 'lasso';
      this.bodyEl.innerHTML = `
        <svg width="116" height="106" viewBox="0 0 116 106">
          <defs>
            <linearGradient id="gHat" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
            <linearGradient id="gDenim" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
          </defs>
          <ellipse cx="58" cy="98" rx="30" ry="5" fill="rgba(15,23,42,0.16)"/>
          ${isLasso ? '<ellipse cx="86" cy="18" rx="22" ry="8" fill="none" stroke="#facc15" stroke-width="3.2" stroke-dasharray="6 3"/>' : ''}
          <!-- 牛仔背心身體＋紅三角領巾＋金星警徽 -->
          <path d="M36 62 L80 62 L82 89 C76 94 40 94 34 89 Z" fill="url(#gDenim)" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/>
          <polygon points="44,62 72,62 58,76" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="71,70 73,75 78,75 74,78 75,83 71,80 67,83 68,78 64,75 69,75" fill="#facc15" stroke="#92400e" stroke-width="1.4"/>
          <ellipse cx="46" cy="93" rx="8" ry="4.8" fill="#78350f" stroke="#431407" stroke-width="2.4" class="pet-leg-a"/>
          <ellipse cx="70" cy="93" rx="8" ry="4.8" fill="#78350f" stroke="#431407" stroke-width="2.4" class="pet-leg-b"/>
          <!-- 陽光Q版圓臉 -->
          <circle cx="58" cy="44" r="22" fill="#fde68a" stroke="#431407" stroke-width="3.2"/>
          <circle cx="49" cy="44" r="4.4" fill="#271204"/><circle cx="47.6" cy="42.5" r="1.6" fill="#ffffff"/>
          <circle cx="67" cy="44" r="4.4" fill="#271204"/><circle cx="65.6" cy="42.5" r="1.6" fill="#ffffff"/>
          <ellipse cx="41" cy="50" rx="4.8" ry="2.6" fill="#fb7185" opacity="0.6"/>
          <ellipse cx="75" cy="50" rx="4.8" ry="2.6" fill="#fb7185" opacity="0.6"/>
          <path d="M52 53 Q58 58 64 53" stroke="#431407" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <!-- 超大招牌西部牛仔帽（出錯時往上彈跳！） -->
          <g class="${isHatFlip ? 'pet-tangerine-hop' : ''}">
            <path d="M18 30 Q58 38 98 30 Q92 22 76 23 L72 9 Q58 14 44 9 L40 23 Q24 22 18 30 Z" fill="url(#gHat)" stroke="#431407" stroke-width="3" stroke-linejoin="round"/>
            <path d="M40 22 Q58 26 76 22" stroke="#facc15" stroke-width="3.5" fill="none"/>
          </g>
        </svg>`;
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
    } else if ((this.activeType === 'dino' || this.activeType === 'panda') && this.state === 'roll') {
      // 🦖🐼 縮球翻滾：沿地面水平翻滾＋彈跳拋物線＋塵土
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
    } else if (this.activeType === 'ufo') {
      // 🛸 迷你幽浮漂浮飛行（上下正弦懸浮＋曲速飆行）
      const hoverY = -14 + Math.sin(now / 260) * 7;
      this.yOffset = hoverY;
      const spd = this.state === 'turbo' ? 280 : (this.state === 'walk' ? 92 : 0);
      if (spd > 0) {
        this.x += this.dir * spd * dt;
        if (this.x <= minX || this.x >= maxX) {
          this.x = Math.max(minX, Math.min(maxX, this.x));
          this.dir = -this.dir;
        }
      }
    } else {
      this.yOffset = 0;
      let speedPx = 0;
      if (this.state === 'walk') speedPx = (this.activeType === 'dino' || this.activeType === 'hamster') ? 82 : (this.activeType === 'capybara' ? 36 : 58);
      else if (this.state === 'sprint' || this.state === 'slide') speedPx = 245;

      if (speedPx > 0) {
        this.x += this.dir * speedPx * dt;
        if ((this.state === 'sprint' || this.state === 'slide') && now - this.lastDustAt > 180) {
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
