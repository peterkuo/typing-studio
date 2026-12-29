# AGENTS.md — 專案精神與 AI 接手開發指南

本文件給後續接手維護或擴充本專案的 AI（與開發者）閱讀。**動手修改任何程式碼前，請先完整讀完本文件的核心精神與不可破壞原則，並一併參閱 [PROJECT_MEMORY.md](./PROJECT_MEMORY.md) 掌握最新開發進度與技術備忘。**

---

## 一、這套軟體的精神（Core Philosophy）

**Typing Studio（全方位打字練習）** 的核心目標是：  
**打造一款「免費、零廣告、全螢幕極致舒適、100% 離線可用」，能服務台灣國中小學生乃至全球所有打字學習者的純前端練習工具。**

五大設計靈魂：

1. **全螢幕零干擾、極致視覺舒適**
   - 嚴格 `100vh` 單頁零捲動構圖；一般視窗只在首次 F/J 引導後收合，重開預設展開，保留帳號的練習模式。選主分頁、細項或換行均不收合。低頻選項用浮層，小視窗主工具列可捲動，鍵盤配合剩餘高度縮放。進入全螢幕沉浸才切換專用排版，退出還原手動選擇。
   - 題目區**嚴格固定高度**，搭配水平＋垂直雙向等比縮放（`fitPromptToSingleLine`），絕不因題目字數多寡或開啟雙語釋義而撐開高度、晃動下方鍵盤。
   - 預設極簡護眼（12 款主題）；**遊戲化激勵（連擊、星等、彩帶、等級、徽章）必須維持「可開關且預設關閉」**，不強迫干擾專注者。打錯只改色、不震屏。尊重系統減少動態效果，避免輸入時字重、寬度或位置跳動。
2. **直覺且尊重人體工學的指法引導**
   - 浮動半透明雙手必須依實際鍵盤 DOM 座標動態生成，讓 10 根手指平常**精準停在正確休息鍵位**（`A S D F` / `J K L ;` / `Space`），不因視窗縮放偏移。只有分工改變的手指改用其可見負責鍵的中心平均，停用手指不畫。雙拇指共用空白鍵時保留自然分距。
   - 開啟浮動手形時自動隱藏多餘的指法文字提示；左手食指（薄荷綠）與右手食指（珊瑚粉）必須獨立分色。
   - 尊重小手、大手與個人習慣差異：以「標準教科書」為一鍵基準，同時允許逐鍵微調與 41 鍵迷你鍵盤任意自訂，且鍵盤分色、浮動手形與指尖連線箭頭永遠同步。
3. **17 種練習鍵盤、18 種介面、17 種釋義獨立選擇（全球化架構）**
   - 使用者可以自由組合「想練的鍵盤」與「習慣的介面語言」（例如：台灣學生用繁體中文介面練英文打字；外籍學習者用英文介面練台灣注音）。
   - 雙向詞彙學習：英文詞卡可勾選顯示簡短中文釋義，中文詞卡可勾選顯示簡短英文釋義，且兩者字體大小與視覺層級保持一致。
4. **真實統計語料＋詞頻機率抽選**
   - 拒絕編造假詞庫或假排序。內建詞庫皆來自真實公開語料（國教院 TBCL、新酷音 `tsi.csv`、台灣 108 課綱 6K、OpenSubtitles、ECDICT、CC-CEDICT），經台灣在地讀音雙重校正與國中小適齡過濾。
   - 預設直接以真實詞頻作為機率權重抽選；自訂匯入須支援免詞頻附翻譯（如 `apple,蘋果`、`圖書館,library`），無詞頻時依貼上內容出現次數自動計權。
5. **100% 真離線單檔＋學校電腦教室友善**
   - 線上部署於 GitHub Pages 的 `index.html` 本身必須是**零外部 CDN 依賴的單一完整檔**，讓老師或學生只要按 `Ctrl + S` 另存新檔，就能放進隨身碟帶到完全斷網的學校電腦雙擊使用。
   - 單機多帳號（`localStorage`）各自獨立保存進度、配色與指法偏好，並支援 `.json` 匯出／匯入跨電腦移轉。

---

## 二、專案結構與建置規則（務必遵守！）

```text
typing-studio/
├── src/
│   └── index.template.html      # HTML 原始碼模板（修改頁面結構一律改這裡！）
├── css/
│   ├── tailwind.min.css         # 本地編譯好的純靜態 Tailwind CSS（零 CDN）
│   └── style.css                # 12 款護眼／深色／高對比／WCAG AAA 色覺友善主題與動畫
├── js/
│   ├── i18n.js                  # 主多語系字典（zh-TW / en / ja / ko / es）與 t()
│   ├── i18n_global_full.js      # 多語系介面與動態文字補充
│   ├── i18n_bn.js               # 孟加拉文僅介面，預設英文 QWERTY
│   ├── keyboard.js              # 17 國鍵盤定義、Shift 層、缺指自適應雙手與對稱手掌 SVG
│   ├── corpus.js / corpus_en.js # 台灣注音（7,505 詞）與英文（10,274 詞＋程式符號）
│   ├── corpus_ja.js / ko / es   # 日文、韓文、西班牙文主詞庫（各 3,000+ 詞）
│   ├── corpus_global_1..4.js    # 葡／簡中／印尼／越／德／法／義／土／俄／阿／印地／泰主詞庫
│   ├── gloss_matrix.js          # 17×17 跨語言詞彙釋義矩陣
│   ├── travel_phrases.js        # 17 國 × 6 大情境 × 100 句（共 10,200 句實境短句引擎）
│   ├── teacher.js               # 免後端作業系統（Lv.1–4）、10 秒批次批改、中文破音／拼音拆解
│   ├── share_cards.js           # 5 款離線 Canvas 炫彩戰報卡與社群分享
│   ├── gamify_plugins.js        # 可選遊戲化模組（預設 OFF：10 秒儀表／壓力氣球／F1 幽靈車）
│   ├── gamify_pets.js           # 13 隻 LINE 貼圖級桌面小寵物與世界文化吉祥物
│   ├── multiplayer.js           # 免部署多人即時 F1 賽車對戰（6 碼房號）
│   └── app.js                   # 核心打字引擎、聽寫、ASMR 音效、多帳號、熱力牆與延遲分析
├── scripts/
│   └── build_seo_pages.js       # 自動產出 17 國 SEO 入口頁（lang/*/）＋ sitemap.xml ＋ robots.txt
├── build.js                     # 單檔打包腳本：產出 100% 離線 index.html（含 vm.Script 驗證）
├── index.html / offline.html    # 網頁與獨立下載檔，均由 build.js 產生
├── js/download.js               # Ctrl+S、⌘S 與問號下載共用同一份乾淨檔案
├── sw.js / versions.js          # 分頁與安裝快取隔離、歷史版本入口
├── tools/                       # publish.mjs、history.mjs、語料校驗
├── tests/ / history/            # 測試與已審查封存
├── docs/HANDOFF.md              # 近期決策與驗收依據
├── CONTRIBUTING.md              # 歡迎魔改＆AI 協作開發指南（含可直接複製的 AI Prompt）
├── CLAUDE.md                    # 給 Claude Code / Codex / Cursor 等 AI 的快速接手入口
├── KEYBOARD_NOTES.md            # 各國鍵盤設計與字元拆解備忘
├── PROJECT_MEMORY.md            # 歷次重大功能演進與技術備忘
├── LICENSE / THIRD_PARTY_LICENSES.md
└── AGENTS.md                    # 本文件
```

### ⚠️ 建置與發布流程
1. **切勿直接手動編輯根目錄 `index.html`**：請一律修改 `src/index.template.html`、`css/style.css` 或 `js/*.js`。
2. **Tailwind 注意事項**：本專案使用靜態 `css/tailwind.min.css`。新增樣式若用到原本沒出現過的 Tailwind utility class（例如特殊 `max-w-xs` 或任意值 `gap-[3px]`），請優先寫在 `css/style.css` 或 inline `style="..."`，或重新編譯 `css/tailwind.min.css`：
   ```bash
   npx tailwindcss@3.4.17 -i tw-input.css -o css/tailwind.min.css --minify
   ```
3. **打包與驗證（每次修改後必跑）**：
   - `build.js` 已使用箭頭函式 replacer（防止 JS 內 `$'` 字串破壞打包）並內建 `new vm.Script(...)` 語法驗證，同時自動重生 17 國 `lang/*/index.html`。
   ```bash
   node --check js/app.js
   node build.js
   node --test
   node tools/verify-corpora.mjs
   ```
4. **統計與離線**。主頁和 17 個入口由 scripts/build_seo_pages.js 產生固定路徑與標題，只在正式站前景連線時送計數，不含參數、片段或練習資料。下載檔在無快取斷網環境測試，不含更新、統計或私人資料。
5. **先討論，再分開確認實作與發布**。依當輪指示和共用規範取得寫入鎖，預覽前先編下一版。明確同意實作後才修改、建置、測試與預覽。只同意存檔時僅提交核對過的檔案。另獲發布同意才用 node tools/publish.mjs，核對 GitHub main、Pages 部署與線上內容。使用者指定維護中心通知本機與公開清單負責人，交接時分別記錄更新結果。
6. **驗收範圍**。共用邏輯變更須檢查 17 鍵盤的課程、詞彙、短句與聽寫選項，另查 18 語、12 主題、全螢幕及大字彈窗。檢查本機路徑、私人資料與授權。分開記錄模擬、實機、後台證據。保留五份 README 的開發故事，功能說明同步維護。

---

## 三、不可破壞的關鍵技術細節

- **實體鍵位直讀（IME 免疫）**：`handleKeyDown` 必須繼續以 `KeyboardEvent.code` 判斷按鍵，不可改用 `e.key`，否則 Windows/macOS 中文輸入法選字框會干擾練習。
- **離線檔零外部網路請求**：最終 `index.html` 不得引入任何外部 CDN（如 `cdn.tailwindcss.com`、`fonts.googleapis.com`、`jsdelivr`），確保斷網電腦秒開不跑版。
- **音效規範**：
  - 本產品已核准在前景開啟音效時，保留 Web Audio 20 Hz、−100 dB 訊號（`startAudioKeepAlive`），降低 Windows 藍牙／HDMI 喇叭休眠漏音的機率。隱藏即停止訊號、暫停音訊，回前景依偏好預熱，首鍵只播一次。
  - 英文模式的 `Space` 永遠靜音。
  - 「詞彙實戰」與「實境短句」在語音模式（`zhuyin` / Voice TTS）下**不逐鍵發音**，只在拼完整個詞彙／單字時朗讀整個字詞。
- **全站多語系規範**：所有新增介面文字同步補齊 18 語，核對 `js/i18n.js`、`js/i18n_global_full.js`、`js/i18n_bn.js`（並於 HTML 加上 `data-i18n` / `data-i18n-html` / `data-i18n-placeholder`，或在動態渲染中呼叫 `t()`），不可寫死單一語言。
- **資料向下相容**：`normalizeUserData()` 必須安全相容舊版 `localStorage` 與舊版 `.json` 帳號備份檔，不可因為新增欄位導致既有使用者進度遺失。

---

## 四、未來擴充指引

- **新增練習鍵盤**（如日文假名、韓文 2-Set、Dvorak）：
  1. 在 `js/keyboard.js` 的 `LESSONS_BY_LAYOUT`、`buildKeyboardDOM()` 與符號映射表加入新鍵盤設定。
  2. 新增對應真實詞頻語料檔（如 `js/corpus_ja.js`）並於 `build.js` 與 `src/index.template.html` 引入。
  3. 在 `js/app.js` 的 `unlockedLessonByLayout`、`generateLessonDrill()`、`generateWordsDrill()` 與語音朗讀加入對應分支。
- **新增介面語言**：
  1. 在 `js/i18n.js` 的 `UI_LANGUAGES` 與 `I18N` 補齊對應語系字典。
  2. 同步歡迎頁、設定、安裝資訊、更新與下載說明。新增完整練習語言還需鍵盤、至少 3,000 個適齡真實詞彙、釋義、短句及權利證據。


維護「鍵位練習與教學入口」前、送驗與交付前，先讀 [知識庫第一層](docs/KNOWLEDGE.md) 的 `keep-typing-studio` 及原決議。依 [驗收索引](tools/test-profile.json) 與前版獨立封存比對。缺件、衝突或改變真人取捨時，暫停相關自動改寫及放行，保留原始證據。 執行 `node --test tests/constitution.test.mjs`。指紋異動須核對前一份獨立封存與取代授權，不得為使測試通過而重建。
