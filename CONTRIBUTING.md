# 🤝 Contributing & Remix Guide | 歡迎魔改與 AI 協作指南

**Typing Studio**'s original source code is released under the **[MIT License](./LICENSE)**.  
**Forking, remixing, customizing for your kids/classroom, or expanding with AI coding agents is 100% encouraged!**

本專案原創程式碼採用 **[MIT License](./LICENSE)**，**非常歡迎家長、老師、學生與開發者自由 Fork、魔改、或直接交給 AI 幫你客製化**（例如加上學校專屬詞庫、班級吉祥物、或第 18 種練習鍵盤）！

---

## ⚡ 30-Second Local Setup（30 秒本機開發）

Use Node.js 24. The project includes its own build script.

```bash
git clone https://github.com/peterkuo/typing-studio.git
cd typing-studio

# 1. Edit files under src/, css/style.css, or js/*.js (NEVER edit index.html directly!)
# 2. Build index.html and the self-contained offline.html download.
node build.js

# 3. Check both builds, then open offline.html with no network or cache.
node --test
node tools/verify-corpora.mjs
```

---

## 🤖 AI-Friendly Handoff（交給 AI 魔改的最佳方式）

This repository includes machine-friendly onboarding docs so **Antigravity, Claude Code, Cursor, GitHub Copilot, Codex, and Gemini CLI** can understand the architecture immediately without breaking offline support:

- **[AGENTS.md](./AGENTS.md)** — Core philosophy, full module map, non-negotiable guardrails (IME-immune `KeyboardEvent.code`, zero external CDN, 18-language UI parity, default-OFF gamification).
- **[CLAUDE.md](./CLAUDE.md)** & **[.github/copilot-instructions.md](./.github/copilot-instructions.md)** — Auto-loaded entrypoints for AI coding tools.
- **[PROJECT_MEMORY.md](./PROJECT_MEMORY.md)** & **[KEYBOARD_NOTES.md](./KEYBOARD_NOTES.md)** — Technical decisions & keyboard layout specs.

### 💬 Ready-to-Use AI Prompts（可直接複製貼給你的 AI！）

1. **Add a custom school/class vocabulary deck（幫班上加一套專屬單字表）**:
   > "Read `AGENTS.md`. Add a new built-in vocabulary deck called `Grade 5 Science` to `js/corpus_en.js` (or `js/corpus.js`), wire it into the deck selector in `js/app.js`, keep 100% offline compatibility, and run `node build.js`."
2. **Create a custom desktop pet mascot（幫孩子畫一隻專屬桌面小寵物）**:
   > "Read `AGENTS.md` and `js/gamify_pets.js`. Add a new LINE-sticker style SVG desktop pet (e.g. a Golden Retriever / Corgi / Space Cat) with walk/combo/miss reactions, add its i18n keys to `js/i18n.js` and `js/i18n_global_full.js`, and run `node build.js`."
3. **Add a new language or keyboard layout（新增第 18 種練習鍵盤或特殊鍵盤如 Dvorak / Colemak）**:
   > "Read `AGENTS.md` and `KEYBOARD_NOTES.md`. Add a new keyboard layout (e.g., Dvorak / Polish / Ukrainian) following `js/corpus_global_1.js`, `js/keyboard.js`, `js/travel_phrases.js`, and `scripts/build_seo_pages.js`, then run `node build.js`."
4. **Customize theme colors for your classroom（客製化專屬護眼主題色）**:
   > "Read `AGENTS.md` and `css/style.css`. Add a new high-contrast eye-care theme following the existing `html.theme-*` CSS variable structure and run `node build.js`."

---

## 🗺️ Quick File Map（想改什麼就找哪一檔）

| What you want to customize | File(s) to edit |
| :--- | :--- |
| Page layout, buttons, modals | `src/index.template.html` |
| Themes, colors, animations, HUD styles | `css/style.css` |
| Core typing engine, dictation, audio, reports | `js/app.js` |
| Keyboard layouts, Shift keys, floating hands SVG | `js/keyboard.js` |
| UI translations (18 languages) | `js/i18n.js`, `js/i18n_global_full.js`, `js/i18n_bn.js` |
| Vocabulary decks | `js/corpus.js`, `js/corpus_en.js`, `js/corpus_*.js` |
| 17-language Real-World Phrases (10,200 sentences) | `js/travel_phrases.js` |
| Teacher assignments, Lv.4 articles, Chinese polyphones | `js/teacher.js` |
| Gamification plugins & 13 desktop pets | `js/gamify_plugins.js`, `js/gamify_pets.js` |
| Social share report cards (5 styles) | `js/share_cards.js` |
| Live multiplayer F1 race | `js/multiplayer.js` |
| Test suite and archived releases | `tests/`, `history/`, `tools/history.mjs` |
| Download, updates and release | `js/download.js`, `sw.js`, `versions.js`, `tools/publish.mjs` |
| Offline bundler & 17 SEO landing pages | `build.js`, `scripts/build_seo_pages.js` |

---

## ✅ Checklist Before Opening a PR（送出 PR 前檢查）

- [ ] Edited source files (`src/`, `css/`, `js/`), **not** `index.html` directly.
- [ ] Ran `node build.js` cleanly (passes built-in `vm.Script` verification).
- [ ] Kept offline `Ctrl + S` single-file usability (no external CDN dependencies).
- [ ] Added translations for any new UI text in `js/i18n.js` and the locale files, including `js/i18n_bn.js`.
- [ ] Checked 17 keyboards, all three practice modes, dictation, reduced motion, and the 12 themes. Bengali is an interface language and starts with English QWERTY.
- [ ] Respected third-party dataset licenses listed in **[THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)**.
