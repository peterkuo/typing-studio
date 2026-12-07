# ⌨️ Typing Studio

<p align="center">
  <strong>English</strong> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.es.md">Español</a>
</p>

![Typing Studio Preview](og-preview.jpg)

> **Learn Touch Typing & Languages Together!**  
> **Your #1 free, ad-free, 100% offline first step into touch typing — designed for K-12 schools, beginners, and visually diverse learners worldwide.**

Typing Studio helps beginners build real blind-typing muscle memory from Day 1—without ever looking down at the keyboard. By decoupling **Practice Keyboard** from **UI Language** (**5 Keyboards × 5 UI Languages = 25 Cross-Language Combinations**), learners can master touch typing, native literacy, and foreign-language vocabulary simultaneously through sight, touch, and native pronunciation.

### 👉 Start Your First 15-Second Lesson (Direct Links)
- 🌐 **Auto-Detect Language**: **[https://peterkuo.github.io/typing-studio/](https://peterkuo.github.io/typing-studio/)**
- 🇺🇸 **English · QWERTY**: [?lang=en&kb=en_qwerty](https://peterkuo.github.io/typing-studio/?lang=en&kb=en_qwerty)
- 🇹🇼 **Traditional Chinese · Zhuyin (Daqian)**: [?lang=zh-TW&kb=zhuyin](https://peterkuo.github.io/typing-studio/?lang=zh-TW&kb=zhuyin)
- 🇯🇵 **Japanese · Romaji (Hepburn & Kunrei-shiki)**: [?lang=ja&kb=ja_romaji](https://peterkuo.github.io/typing-studio/?lang=ja&kb=ja_romaji)
- 🇰🇷 **Korean · 2-Set Hangul (두벌식)**: [?lang=ko&kb=ko_2set](https://peterkuo.github.io/typing-studio/?lang=ko&kb=ko_2set)
- 🇪🇸 **Spanish · ES-QWERTY (with Ñ)**: [?lang=es&kb=es_qwerty](https://peterkuo.github.io/typing-studio/?lang=es&kb=es_qwerty)

---

## 🎯 Why Typing Studio?

1. **15-Second Tactile `F / J` Onboarding**: First-time visitors pick their flag/language in 1 click, feel the raised home-row bumps on `F` and `J` with their index fingers, and start blind typing immediately.
2. **Home-Row-Anchored Floating Translucent Hands**: 10 translucent fingers rest dynamically on actual DOM key positions (`A S D F` / `J K L ;` / `Space`) and draw animated guide arrows to target keys. Left Index (mint green) and Right Index (coral pink) are clearly color-separated.
3. **41-Key Visual Mastery Heatmap**: Reports visualize per-key accuracy directly on a mini keyboard (Green → Yellow → Red) so students and teachers spot weak keys at a glance and launch 1-click targeted drills.
4. **Decoupled Keyboard × UI Language (25 Combos)**: Practice English, Japanese, Korean, Spanish, or Taiwan Zhuyin from *any* UI language—with optional bilingual glosses and whole-word native TTS pronunciation (`en-US`, `zh-TW`, `ja-JP`, `ko-KR`, `es-ES`).
5. **Visual Accessibility & Custom Palette Builder (WCAG AAA)**: Includes **10 built-in themes**—6 eye-comfort palettes plus **High-Contrast Dark (Black/Yellow)**, **High-Contrast Light (White/Black)**, **Low-Glare Amber**, and **Colorblind-Safe (Okabe-Ito)**—plus a **4-color custom theme builder** with a live WCAG 2.1 contrast ratio checker.
6. **True 100% Offline Single File (`Ctrl + S`)**: Zero external CDN requests, zero ads, zero telemetry, and no cloud accounts. Press `Ctrl + S` on the live page to save a single portable `.html` file (~922 KB) for USB drives or air-gapped school computer labs.

---

## ✨ Key Features

- **Strict `100vh` Distraction-Free Layout**: Auto-collapsing top settings drawer, fixed-height auto-scaling prompt box (never shifts the keyboard below), and optional gamification (combos, stars, XP, badges — **off by default**).
- **IME-Immune Physical Key Engine**: Reads `KeyboardEvent.code` directly so OS IME candidate windows never interrupt practice.
- **3-Tier Ergonomic Finger Customization**: Start from standard textbook fingering, fine-tune common small-hand/large-hand keys, or click any of the 41 keys to assign your preferred finger.
- **Built-in & Custom Vocabulary Decks**:
  - **English QWERTY (5 decks)** & **Traditional Chinese Zhuyin (5 decks)** with real corpus frequency weighting.
  - **Japanese Romaji (2 decks)** with Hepburn (`shi/chi/tsu`) & Kunrei-shiki (`si/ti/tu`) toggle + Kana-to-Romaji paste support.
  - **Korean 2-Set Hangul (2 decks)** with automatic Unicode Jamo decomposition (Shift-free beginner focus).
  - **Spanish ES-QWERTY (2 decks)** with `Ñ` on the home row (`Semicolon`).
  - Paste your own wordlist (`word,translation`) or classroom text anytime.
- **Local Multi-User Profiles**: Perfect for shared school/family PCs—each profile stores progress, weak keys, theme, and finger settings independently with `.json` export/import.

---

## 🏫 Offline Deployment for Schools & Computer Labs

1. Open **[https://peterkuo.github.io/typing-studio/](https://peterkuo.github.io/typing-studio/)**
2. Press **`Ctrl + S`** to save as a single self-contained `.html` file (~922 KB).
3. Copy to a USB drive or distribute to classroom desktops—**no internet, no installation, no login, zero tracking**.

---

## 🛠️ Local Development & Build

```bash
# Edit src/index.template.html, css/style.css, or js/*.js, then rebuild the 100% offline index.html:
node build.js
```

---

## 📄 License & Third-Party Notices

- **Original Source Code** (`src/`, `css/style.css`, `js/app.js`, `js/keyboard.js`, `js/i18n.js`, `js/corpus_ja.js`, `js/corpus_ko.js`, `js/corpus_es.js`, `build.js`): **[MIT License](LICENSE)**.
- **Bundled Third-Party Open Corpora & Libraries** (`js/corpus.js`, `js/corpus_en.js`, `css/tailwind.min.css`): Governed by their respective upstream licenses (**LGPL-2.1-or-later**, **CC BY-SA 4.0**, **MIT**, **Apache-2.0**). See **[THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)** for full attribution and license details.
