# typing-studio 交接紀錄

## v028 打字引導與即時計分（2026-12-28）

- 首訪引導原本在窄螢幕將說明擠成直排，略過鍵只有 28px。改為分列並保留 F、J 的獨立觸控區。直向注音字級放大、指尖圓點縮小，保持原手形位置。首鍵前不再把零次嘗試當滿分，顯示「尚未計分」。以答對數除以答對加錯誤次數，同步呈現百分比與分數。一般換行歸零，限時跨行累加，空歷史不輸出滿分戰報。
- 回歸首訪略過與 F/J，按 1、2、8、3 得 75% · 3/4，換行與重開待計分，清除錯字本可復原。Edge 模擬 390×844、844×390、1280×800、3840×2160 及斷網單檔。直橫向跳過按鈕分別為 74×44、86×44，上中下各實點一次。18 語 × 三種視窗、17 鍵盤的課程／詞彙／短句與七種聽寫選項、12 主題、全螢幕及放大說明測試通過。
- 錯字本的清除與復原原為文字大小，改用獨立 56px 點按區，清除與特訓隔 12px，保留五秒復原。引導時手形停在基準鍵，不預畫首題箭頭。第一鍵後只提示另一鍵，預留原語言提示空間避免按鈕移位，兩鍵完成即收起按鍵說明。
- 重驗首訪、回看引導與計分。以按第一鍵前的座標點另一鍵，檢查箭頭只在進入練習後出現。桌機及手機另測 80% 縮放。八種環境各點清除與復原的上、中、下部，48 次皆命中並逐次比對錯字內容。另測 18 語 × 三種視窗。
- node --check、node build.js、node --test 42/42、語料核對、strict lint 零錯誤零警告、smoke 8/8。評審團 2.1 內評 96 分，零 P0／P1，R105、R110、R099、R053、R203 通過。使用 Edge 裝置模擬，未使用實體手機或外接鍵盤。
- 依既有部署紀錄補回 v022、v026 兩個未列入歷史的正式版。用原發版提交重建，對照原授權、語料與來源。驗證最近三版及完整 27 版目錄，v022、v026、v027 下載逐位元相符、偏好隔離、無對外請求。
- 已保留 v027 正式版歷史及離線單檔。此紀錄為本機交接，後續按同一提交獨立複驗與發布。

## v027 底線修繕：R105 全域 `[hidden]` 與移除錯誤橫幅原生 `confirm()`（2026-12-27）

- `css/style.css` 補齊全域 `[hidden] { display: none !important; }`（R105/R143）及 `.app-error-actions button.is-armed`。
- `js/app.js` 將 `#btn-err-reset` 的 `window.confirm()` 改為兩段式原地確認（首按提示 `errResetConfirm` 並反紅倒數 5 秒，再按執行重設與重載，R099/R143）；`APP_VERSION` 升至 `v027`，不動 `sw.js` 與既有測試。

## v024 預設「本機語系＋英語」精簡雙語模式 ＋ 17 國可列印鍵盤指法圖 ＋ 繁中靜態指法教學頁（2026-12-27）

- 依使用者拍板（「預設只顯示偵測語系＋永遠在的英語；台灣繁中只留注音＋英文；浮層底留一行解鎖入口，設定頁可完整解封」＋「順手加做 17 國可列印鍵盤指法圖與靜態指法教學頁」）：
  - **預設精簡雙語與進階解封（`js/app.js`、`src/index.template.html`、`js/i18n_global_full.js`）**：新增 `options.allLangsUnlocked`（預設 `false`）與 `getDefaultBilingualLangs()`。未解鎖時 `getVisibleLangSet()` 預設只開放 `[偵測語系, 'en']`（並永遠保留目前使用中語系／鍵盤，確保 `?lang=&kb=` 與作業連結不被鎖住）；台灣繁中僅顯示「繁體中文、English」與「🇹🇼 注音、🇺🇸 英文 QWERTY」（不含拼音），同步套用於頂部浮層、`#ob-language`、設定頁選單與釋義選單；未解鎖時浮層底部僅留單行「`+ 解鎖更多語言與鍵盤（共 17 國）`」（隱藏複製精簡連結），點選或於設定頁點「解鎖全部 (18)」立即解封並持久化；18 語文案補齊（`V024_COMPACT_BILINGUAL_I18N`）；版號升至 `v024`。
  - **17 國可列印鍵盤指法圖（`scripts/build_charts_and_guide.js`、`charts/*.svg`、`charts/index.html`）**：建置時自動從 `js/keyboard.js` 與 `js/qr_encode.js` 產出 17 張 1200×630 高清向量指法海報（含 8 指＋拇指分色、F/J 凸點與直達練習頁的 QR Code），並提供單張 SVG 下載與單張 A4 橫式列印／存 PDF，零增加 `offline.html` 體積。
  - **台灣繁中靜態指法教學頁（`guide/index.html`、`scripts/build_seo_pages.js`、`sitemap.xml`）**：零 JS 依賴之完整靜態教學頁（F/J 定位、大千注音 41 鍵四區記憶法、14 天國小練習課表、內嵌注音與英文指法圖、`HowTo`＋`FAQPage` JSON-LD），並已寫入 `sitemap.xml` 且與 `lang/zh-tw/`、`lang/en/` 互連。
- **已驗證**：
  - `node --check` 0 錯誤；`node build.js` 產出 `v024` `index.html`、`offline.html`（4,275,704 bytes）、17 國 SEO 入口頁、17 張 `charts/*.svg`、`charts/index.html` 與 `guide/index.html`；`node --test` **36 / 36 PASS**；`node tools/verify-corpora.mjs` PASS。
  - 無頭 Microsoft Edge（Playwright）：`zh-TW` 預設只顯 `zhuyin,en_qwerty` 與 `auto,zh-TW,en`（`2 / 18`、隱藏複製精簡連結），點解鎖即展開 17 鍵盤／18 語且重整保留，點收合立即回雙語；`ja-JP` 預設只顯 `en_qwerty,ja_romaji`；深層連結 `?lang=zh-TW&kb=ko_2set` 自動包含 `ko_2set`；`charts/` 17 張 1200×630 SVG 與內嵌 QR Code（569 modules）及 `guide/` 2 張圖＋2 組 JSON-LD 於桌機與手機 `390×844` 均 0 錯誤／0 水平溢位；`file://` `offline.html` 為 `v024`、0 錯誤／0 外部請求。

## v023 依 REVIEW.md 完成頂部單列瘦身、設定抽屜、去 Emoji 與零遮罩原地引導（2026-12-26）

- 依 `docs/REVIEW.md`（原評分 76）完成 Top 3 高槓桿修繕與 R098/R099/R100 基準對齊：
  1. **頂部三列收斂為單列導覽 ＋ 精簡情境微控制條 ＋ 設定改右側滑出抽屜（Top 1）**：移除獨立 `#header-row-2`、`#drawer-theme-select`、右側裝飾地球 SVG、`#toggle-sound-mode`、`#toggle-gamification`、`#btn-gamify-mods-pop` 與重複的 `#btn-quick-weak`；將「作業／批改」與「多人對戰」合併收斂進低彩度 `#btn-classroom-menu` / `#classroom-popover`；將 `#view-options` 升級為右側滑出抽屜（`.options-drawer` + `#options-backdrop`），調整主題與指法時不再隱藏主練習台。
  2. **主介面去 Emoji 化與色彩收斂（Top 2）**：`js/i18n.js` 新增 `stripUiEmoji()` 並於 `applyStaticI18nDOM()` 支援 `data-strip-emoji="1"`（保留國旗區域指示符，自動剝除 18 語主工具列裝飾性系統 Emoji），改配統一 15×15 細線條單色 SVG（`.ui-icon`）；收斂 `#header-row-1` 與 `#world-core-bar` 多色碰撞至單一主強調色（`--accent` / `sky-600`）＋中性灰階。
  3. **零遮罩 F/J 原地脈動引導（Top 3）**：移除 `#onboarding-modal` 全螢幕黑底遮罩，改為貼合題目區上方的輕量半透明引導條（`.ob-inline-bar`），首訪直接呈現 3 個開場詞與浮動雙手，並於主虛擬鍵盤 `KeyF` / `KeyJ` 鍵帽加上 `.ob-home-pulse` / `.ob-home-done` 原地脈動光環，按完 F/J 或略過立即無縫開打。
  4. **R098 / R099 / R100 補強與 18 語同步**：`#app-toast` 升級為 `popover="manual"` Top Layer 並支援可點擊 Undo 按鈕；`#btn-clear-mistakes`（清除錯字本）改為 5 秒 Undo Toast 非阻塞復原；補齊粗指標 44px 觸控熱區；`js/i18n_global_full.js` 補齊 18 語新鍵值（`classroomMenuBtn`、`mistakeClearedMsg`、`undoBtn`）；版號升至 `v023`。
- **已驗證**：
  - `node --check` 0 錯誤；`node build.js` 重建 `v023` `index.html`、`offline.html` 與 17 國 SEO 入口頁。
  - `node --test` **36 / 36 PASS**（含新增 `v023` 結構與 18 語檢查）；`node tools/verify-corpora.mjs` PASS。
  - `stability-lint typing-studio` 0 error；`stability-smoke typing-studio` **5/5 gates PASS**。

## v021 CEFR A1 全球生活核心 600 詞（6 階 × 100 詞 × 17 國，2026-12-26）

- 依使用者拍板（「CEFR A1 全球生活核心 600 詞（6 階 × 100 詞，100% 原創 MIT）一次規劃」＋「實做，git gh 收尾」），將原本 100 詞擴充為 600 詞 × 17 種鍵盤 = **10,200 筆原創 MIT 平行詞條**（17×17 精準平行釋義），未修改任何受 SHA-256 鎖定的第三方語料檔：
  - 新增 `js/core_world_vocab_levels.js`（Lv.2–Lv.6 共 500 概念 × 17 語）並擴充 `js/core_world_vocab.js`（`WORLD_CORE_TOTAL_COUNT = 600`、`getWorldCoreRawAll()`、`getWorldCoreCategory()` 回傳 `lv1`–`lv6`）；同步修正印地語 InScript 不含 `ऑ`/`ॉ` 之 4 詞，10,200 詞條 100% 可打。
  - `src/index.template.html`、`js/app.js`、`build.js`：護照進度條升級為 `🌍 X / 600`、6 階篩選（`all`、`lv1`–`lv6`）、新增 `#toggle-wc-unmastered`（「🎯 只練未掌握」，全掌握時自動回退該階詞池）、戰報卡門檻調整為 `X/600`（`>=500` S+、`>=300` S、`>=150` A），版號升至 `v021`。
  - `js/i18n_global_full.js` 補齊 18 語介面文案（`worldCoreDeck`、`wcCatAll`、`wcLv1`–`wcLv6`、`wcUnmasteredOnly`）；更新 `scripts/build_seo_pages.js`、`README.zh-TW.md`、`README.md` 與 `tests/v016-features.test.mjs`。
- **已驗證**：
  - `node --check` 全部異動 JS 檔 0 錯誤；`node build.js` 產出 `v021` `index.html`、`offline.html`（4,255,972 bytes）與 17 國 SEO 入口頁。
  - `node --test` **35 / 35 PASS**（含 17 鍵盤 × 600 詞 = 10,200 詞可打與 17×17 釋義、18 語鍵值檢查）；`node tools/verify-corpora.mjs` PASS。
  - 無頭 Microsoft Edge（Playwright）：桌機 `1280×800` 驗 `world_core_100` 顯示 `🌍 0 / 600`、6 階選單 `all,lv1..lv6`、`lv2` 出題正常、`#toggle-wc-unmastered` 可勾選、0 錯誤／0 重複 ID／0 水平溢位；手機 `390×844` 0 錯誤／0 水平溢位；`file://` `offline.html` 為 `v021`、0 外部請求、無 GoatCounter 外洩。

## v020 詞彙工具列排序與日／韓／西 3,000 詞庫顯示名稱修復（2026-12-25）

- 依使用者回饋將 `#word-controls` 改為 `[詞庫選擇]` → `[⚙️ 詞庫設定 ▾]` 緊鄰排列，後方再接 `[👁️ 正常顯示]` 與 `[🎯 弱鍵強化]`。
- 修復日／韓／西 3,000 詞大詞庫（`ja_daily_3000`、`ko_daily_3000`、`es_daily_3000`）在下拉選單印出原始 i18n key 字串的問題：`populateDeckSelects()` 加上安全 fallback（查無翻譯時退回 `d.label`），並於 `js/i18n_global_full.js` 補上多語顯示名稱。

## v019 全站彈窗高度與 `✕` 關閉鈕可點擊修復（2026-12-25）

- 修復使用者實機回報 `#teacher-modal` 標題列與右上角 `✕` 頂出畫面上緣按不到的問題（根因：靜態 `css/tailwind.min.css` 未收錄 `max-h-[90vh]` 等任意值高度，高內容彈窗被 `flex items-center` 頂出視窗上方）。
- 於 `css/style.css` 新增全域 `[id$="-modal"]:not(#share-card-modal) > .surface-card` 的 `max-height: calc(100dvh - 1.5rem); overflow-y: auto;` 防護，並將 `#teacher-modal`、`#about-modal` 標題列設為 `sticky`、關閉鈕補齊 44px 觸控目標。
- 驗證：`node build.js`、`node --test` 35/35 PASS、無頭 Edge 於 `1280×620` 與 `640×360` 實測 `#teacher-modal`、`#about-modal`、`#account-modal`、`#mp-modal` 開啟與向下捲動後 `✕` 均 `y >= 0` 且可直接點擊關閉。

## v018 50 角色實測五大升級 ＋ 浮動雙手基準鍵位偏移修復（2026-12-25）

- 接續 `v017`（`1560299`），依 50 位多元角色無頭瀏覽器實測與使用者截圖回報，完成本輪 `v018` 預編與完整驗證（尚未 `git` / `gh`，等使用者確認）：
  1. **🖐️ 修復浮動雙手休息鍵位偏移（`js/keyboard.js`、`tests/hands.test.mjs`）**：修正先前僅微調數字排或上下排指法（如小手預設）就把手指拉離 `A S D F / J K L ;` 的問題；現在只要該手指仍負責標準基準鍵且未單手接管 ≥3 顆基準排鍵，休息指尖就穩停在基準鍵正中央，只有失去基準鍵或單手跨區接管時才重算可見負責鍵中心。
  2. **🌍 「世界生活核心 100 詞」升級成「出國生存護照」（`js/core_world_vocab.js`、`js/app.js`、`src/index.template.html`）**：修正西語／法語 4 處拼字（`porfavor→favor`、`toutdroit→droit`、`aujourd→jour`、`pascher→modique`）；將 `world_core_100` 置頂於全部 6 個詞庫選單；新增 `saved.worldCoreMastered` 進度條（`🌍 X / 100`）、6 大生活主題快篩與一鍵「✨ 曬生存護照」戰報卡。
  3. **⏱️ 打通 SEO 測速直達通道（`?timed=30/60/180` ＋ 醒目即時 WPM）**：帶 `?timed=` 參數進站時自動略過 F/J 引導並直達限時詞彙測速；`/lang/zh-tw/` 與 `/lang/en/` 新增「⏱️ 1 分鐘測打字速度 (WPM)」第二 CTA 按鈕；展開選單時亦顯示即時 `#drawer-live-wpm`（`WPM · 正確率%`）。
  4. **🎯 智慧弱鍵快切鈕 ＋ `Tab + Enter` 高手秒重開**：詞彙實戰列新增 `#btn-quick-weak` 雙向同步 `weak`/`zipf`；加入 `Tab + Enter`（1.2 秒內連按）快速換行／重開本局（保留單按 `Tab` 聽寫偷看 1.5 秒）。
  5. **👩‍🏫 老師作業「一鍵投影 QR Code」（`js/qr_encode.js` 內嵌 MIT `@paulmillr/qr 0.3.0`）**：出作業產生連結後即時顯示純前端 SVG QR Code 並支援下載 `.svg`（`<!-- web-only -->` 隔離，離線單檔潔淨）。
  6. **🎛️ 設定頁視覺減壓 ＋ 18 語補譯**：將設定頁 12 款主題卡片收合進 `<details id="theme-swatches-details">`，一進設定就能看見 41 鍵迷你指法鍵盤與單手模式；`js/i18n_global_full.js` 補齊 18 語新文案。
- **已驗證**：
  - `node --check` 檢查全部 7 個異動 JS 檔 0 錯誤；`node build.js` 產出 `v018` `index.html`、`offline.html`（4,078,696 bytes）及 17 國 SEO 入口頁。
  - `node --test` **35 / 35 PASS**；`node tools/verify-corpora.mjs` PASS。
  - 無頭 Microsoft Edge（Playwright）：`?lang=en&kb=en_qwerty&timed=60` 略過引導直進 60s 測速且顯示 `#drawer-live-wpm`、`world_core_100` 置頂且 `food` 篩選 16/16、`#btn-quick-weak` 切換 `weak`、老師作業產出 QR SVG、設定頁主題預設收合、桌機與手機 `390×844` 均 0 錯誤／0 水平溢位／0 重複 DOM ID、`file://` `offline.html` 為 `v018` 且 0 外部請求與 0 QR/統計外洩。

## v016 全球生活核心 100 詞、SEO/GEO、精簡語系、智慧弱鍵與注音音節課（2026-12-25）

- 使用者明確授權本波實作並直接 `git & gh` 上線，同時點名願景：「我很在意世界語的核心詞庫。希望熟練這軟體的人，能自然成為在全球很多地方，都能靠基本詞彙生活。」
- **主要實作項目**：
  1. **🌍 全球生活核心 100 詞（CEFR A1，`js/core_world_vocab.js`）**：全新原創 MIT 詞庫，100 個跨國生活基本溝通概念 × 17 種鍵盤完整平行對照（含 17×17 精準平行釋義），已接入全部 17 種鍵盤的詞庫選單（`world_core_100`），不改動任何既有第三方語料檔。
  2. **SEO ＋ Google AI 搜尋（GEO）升級**：強化 `scripts/build_seo_pages.js`、`src/index.template.html`、`README.zh-TW.md` 與 `README.md`；`lang/zh-tw/` 補齊「中打練習、中文打字練習、注音打字練習、英打練習、盲打、測打字速度」與 5 題靜態可見 FAQ＋`FAQPage` JSON-LD，`lang/en/` 同步補齊 4 題 FAQ＋`FAQPage` JSON-LD。
  3. **防誤觸精簡語系與分享連結**：支援 `?only=zh-TW,en`（亦接受鍵盤 ID 如 `zhuyin,en_qwerty`）作為當次連線精簡顯示，不覆寫既有儲存設定；語言浮層新增「只留目前語言／顯示全部」與「🔗 複製精簡連結」（離線單檔自動移除）。
  4. **Keybr 靈魂「🎯 智慧弱鍵自適應」＋ 詞庫編號開關**：詞彙實戰抽題新增 `weak` 模式，依每鍵錯誤率與慢鍵延遲（ms）動態加權抽詞；顯示選單新增 `#toggle-show-rank`（`showWordRank`，預設開啟）可切換顯示／隱藏 `#rank` 標籤，並於 tooltip 標示 `#rank / 總詞數`。
  5. **🇹🇼 注音第 10 課「音節拼合過渡」＋ 配色卡片對齊 ＋ 18 語補譯**：`LESSONS_BY_LAYOUT.zhuyin` 新增第 10 課（聲母＋介音＋韻母＋聲調連貫拼讀）；`.theme-swatch-btn` 補齊等高對齊；`js/i18n_global_full.js` 補齊 18 語新文案。
- **已驗證**：
  - `node --check` 檢查全部異動 JS 檔 0 錯誤；`node build.js` 產出 `v016` `index.html`、`offline.html`（3,991,491 bytes）、17 份 `lang/*/index.html`、`sitemap.xml`、`robots.txt`。
  - `node --test` **33/33 通過**（含新增 `tests/v016-features.test.mjs` 驗證 17 鍵盤 × 100 詞 = 1,700 詞 100% 可打、17×17 釋義、18 語新 key、注音第 10 課、`FAQPage` Schema）；`node tools/verify-corpora.mjs` 通過。
  - 無頭 Microsoft Edge（Playwright）：桌機 `1280×800`（`?lang=zh-TW&kb=zhuyin&only=zh-TW,en` 僅顯示 2 鍵盤、`world_core_100` 100/100 詞、`weak` 模式、編號開關 `5→0`、注音第 10 課 23 鍵、模式切換 0 重複 DOM ID、無水平溢位）、手機 `390×844` 無水平溢位、`file://` 開啟 `offline.html` 0 外部請求且無統計／線上連結外洩。
- **待實機與外部項目**：Google Search Console 提交 `sitemap.xml` 與 `lang/zh-tw/` 建立索引、實機行動裝置／藍牙／HDMI／macOS `⌘S` 與母語審校。

## v015 多語文案數字勘誤與發布（2026-12-25）

- 使用者授權不影響使用者流程的穩定性修復與勘誤由 AI 採專家角度直接決定與修正。本輪將 `src/index.template.html`、`js/i18n.js`、`js/i18n_global_full.js` 共 79 處舊數字文案（`15 國`→`17 國`、`14 國`→`16 國`、`15×15`→`17×17`、`3 款分享卡`→`5 款`）同步修正，預編 `v015` 並重建 `index.html`、`offline.html`。
- 專家拍板定案（已載入 `docs/KNOWLEDGE.md`，無須再討論）：R042 維持僅放 `？` 彈窗頂端、R053 維持現有高動機分享入口（戰報卡／作業／班級榜／多人房）、手機 390×844 依 R019 維持現狀。
- 前版 `v014`（`90d8659`）已推送 `origin/main` 並於 GitHub Pages 完成建置（`2026-12-24T18:31:30Z`），本機清單 `webApps.html` 已刷新；`publish-app.mjs typing-studio --sync` 因本機直連 `peterkuo.github.io:443` 逾時未完成公開目錄同步，待網路可連 `github.io` 後一併隨發布完成。

## v014 規範檢查、修補與發布（2026-12-25）

- 使用者核准本輪收尾、`git` 本機提交、`gh` 發布並同步兩份清單，以及將本輪建議送交共通規範立案。依規範將有產品修改之版本自 `v013`（`5817d48`）預編為 `v014`，並以 `node build.js` 重建 `index.html`、`offline.html`、17 個 `lang/*/index.html`、`sitemap.xml` 與 `robots.txt`。
- **已送出共通規範提案**：
  - `R079`（回條 #2751）：發布前低 Token 無頭驗證納入切換模式後之執行期重複 DOM ID 檢查。
  - `R080`（回條 #2752）：R042 18 語公開清單連結標準譯文納入範本並釐清全螢幕極簡頁首署名位置。
- **已自動修補**：
  1. **重複 DOM ID 與錯誤紅閃 Bug（`js/app.js`）**：`renderPrompt()` 切換 `lessons` / `words` / `article` 時先前僅加 `hidden` 未清空舊容器 `innerHTML`，造成實測時 `pt-0`～`pt-18` 在 DOM 內重複 2 次，且 `document.getElementById('pt-' + state.cursor)`（錯誤紅閃）誤命中隱藏中的 `#prompt-lessons`。已改為清空非當前容器 `innerHTML`，並於 `c` 為空時略過空 `id="pt-"`。
  2. **R042 署名與公開清單連結（`src/index.template.html`、`css/style.css`、`js/app.js`）**：在 `？` 彈窗 `.app-release` 版號旁補上不可點擊、可選取之純文字 `by TaiOne`（`dir="ltr"`、`#appVersion` 維持純 `v014`）；於 `？` 彈窗底部新增 18 語系 `moreApps` 原生連結指向 `https://peterkuo.github.io/webApps/`（`target="_blank"`、`rel="noopener noreferrer"`、含另開新分頁 `aria-label`、觸控高度 44px）。
  3. **建立專案知識庫（`docs/KNOWLEDGE.md`）**：依範本三層結構整理既有原則、關鍵決策與踩坑（精簡版，不含全域共通規範）。
- **已驗證**：
  - `node --check` 檢查 26 個 JS 檔 0 錯誤；`src/index.template.html`、`index.html`、`offline.html` 靜態重複 ID 0 筆、無外部 CDN 或根相對路徑、`offline.html` 無 GoatCounter／下載鈕／SW。
  - `node --test` 31/31 通過；`node tools/verify-corpora.mjs` 通過。
  - 無頭 Microsoft Edge（Playwright）：桌機 `1280x800`、手機 `390x844` 及 `file://` 開啟 `offline.html` 均 0 筆 `console.error`、`pageerror`、失敗請求或外部請求；切換 `words` → `lessons` → `phrases` → `words` 均 0 筆重複 DOM ID，且 `pt-0` 皆位於當前可見容器；R042 18 語連結切換全過；深色主題與略過引導 `localStorage` 重整保留；桌機主鍵盤可見無水平溢位、手機收合／展開／說明彈窗皆無水平溢位。
- **待討論（未擅自改動）**：
  1. R042 主畫面頂部署名：目前主畫面第 1 列無版號顯示（僅於 `？` 彈窗頂端顯示 `v014 by TaiOne`），待確認是否保留現狀或評估新增對全螢幕二分搜尋字級與窄螢幕之影響。
  2. R053 分享按鈕配置：現有 5 款戰報分享卡、作業 `#hw=`、班級英雄榜 `#lb=` 與多人對戰 `?room=`，但主頁／`？` 頂端無單獨「分享本工具連結」按鈕，待確認歸類與是否補位。
  3. 18 語舊數字文案：`src/index.template.html`、`js/i18n.js`（15 處）與 `js/i18n_global_full.js`（10 處）仍留「15 國／15×15×15／3 款分享卡」（實際為 17 鍵盤／18 介面／17×17 釋義／5 款分享卡），待確認批次校對。
  4. 手機 `390x844` 展開工具列高 349px（無水平溢位，收合後主鍵盤可見），因本專案採實體鍵盤優先（R019），留待確認維持現狀。
- **待實機與外部審校**：iPhone／iPad／Android 安裝與外接鍵盤、實體藍牙／HDMI 首音喚醒（保留 R020 前景音訊特例）、macOS 實體 `⌘S`、孟加拉文及日韓西德法短句母語審校。

## v012 存檔與發布（2026-12-21）

- 使用者於預覽驗收後另行核准 v012 存檔並發布。專案直接委託批次 #415，接續下方預覽。正式入口 https://peterkuo.github.io/typing-studio/ ，GitHub peterkuo/typing-studio 的 main 根目錄。兩份清單依先前指示交維護中心統籌。
- 已核對 v011 的遠端 main、Pages 部署 8719688678 成功及首頁逐位元相符。以 efe814d47f081bee3f314b479528889480af920f 為封存來源。v012 兩份成品沿用預覽 SHA-256。提交、部署及線上驗收結果以共用庫 `node tools/dispatch.mjs trace typing-studio v012` 和 `node tools/audit.mjs report typing-studio --json` 查證。實機及母語審校仍待驗。

## v012 本機預覽（2026-12-21）

- 多語盲打對話 01a292a6，本機寫入鎖 #139。使用者同意依交接討論的九項建議實作，明確要求先不要 Git 或 gh。這輪僅本機，未封存、提交、推送、發布、登記正式驗收或更新兩份清單。正式站維持原 v011 發布紀錄，發布須另獲同意，清單由維護中心統籌。保留使用者提供的 docs/antigravity-handoff/ 原檔，未納入產物。後續若有新指示與交接包或現行規範衝突，先列出差異請使用者決定。
- 18 種介面恢復聽寫「提示 2 字」，保留其他難度。實測發現舊注音與韓文拆字畫面未套用聽寫，補上依每個詞的輸入符號順序遮罩、完成逐字揭曉、Tab 暫看與整詞朗讀。壓力氣球改局部爆破，移除全畫面震動。減少動態效果時停止非必要動畫與寵物，恢復後沿用偏好。自訂指法只重算分工變動的手指，取其可見負責鍵中心平均，保留標準位置及空白鍵自然分距。
- 保留首次 F/J、打字／進步／快樂與回訪選單、全螢幕、學習報告、R020 前景音訊特例。孟加拉文仍僅介面，預設英文 QWERTY。更新專案開發指引、記憶、權利說明及五語 README，保留開發故事。
- 日、韓、西、德、法第一批改善六情境的句型、用詞和中英釋義，仍為種子句配合句型組合。17 種鍵盤各 600 句，各情境 100 句。掃描 10,200 句的唯一性、釋義欄位及輸入目標，阿拉伯文延長線 U+0640 視為排版符號。未經母語者逐句審校。其餘語言維持原有語料。
- 主頁及 17 個公開語言入口共用固定路徑統計。只在正式站前景連線時計數，不傳私人參數或練習內容。能辨識來源時從入口到主頁只計一次，重載另計。無來源可能重複，阻擋請求可能漏計，不能推算國籍或獨立人數。Node 模擬全入口，Edge 攔截日文入口、主頁和重載，未連正式統計後台。
- Node 24.20.0 語法、建置、31 項測試與本機語料校驗通過。隔離 Edge 測 17 種鍵盤課程及詞彙首鍵、七種聽寫選項、各一整句輸入與換句。核對 18 種介面標籤、12 主題選單配色、F/J、回訪、全螢幕進出及 640×360 根字級 32 px 的報告關閉鍵。三種視窗尺寸驗標準、改派、停用及單手指尖，驗氣球五次錯誤、切換系統減少動態效果。英文、注音及韓文測遮罩及 Tab，朗讀使用替身驗證呼叫。未做手機、作業系統語音包、藍牙或 HDMI 實機聽測。
- [本機預覽](http://127.0.0.1:4417/typing-studio/) 回傳與建置一致。Ctrl+S、模擬 Meta+S 和問號下載的 typingStudio-v012.html 均與 offline.html 相同。另開無快取斷網環境用檔案網址開啟，驗孟加拉文、英文鍵盤、打字及重開保留聽寫設定，零外部請求。
- SHA-256 網頁 `FFBC4D22DA132B09C953607DDBDBBEFDA77EDAE7854F97E03B11B130A1CDFA8C`，下載檔 `FC32200D75BB25B1C0F41E725A4C460842CB12D68E896B6F28E4B6C09685D14B`。

## v011 選單與學習報告（2026-12-21）

- 多語盲打對話 01a292a6，直接委託批次 #401。使用者同意兩項修正、Git 與 GH。依後續指示，本機及公開清單由維護中心通知負責人更新。本串只處理 typing-studio。發布後用共用庫的 `node tools/dispatch.mjs trace typing-studio v011` 查提交與部署紀錄。
- v010 在小視窗切換練習會自動關閉浮層。v011 一般視窗只在初次 F/J 引導收合，重開預設展開，仍依帳號記住練習模式。當次手動收合或展開可跨全螢幕進出保留。小視窗工具列可自行捲動，不遮蓋題目或攔截打字。設定、報告及彈窗仍暫停一般練習計時。
- v010 的成績單彈窗高度限制未生效，在 768×432 時關閉鍵上緣為 −92 px。新版將標題、關閉鍵與可捲動的內容分開，重開回頂端。小視窗展開完整工具列時鍵盤會隨剩餘高度縮放。
- Node 24 建置及 27 項測試、語料校驗通過。Edge 隔離測試 640×360、768×432、1024×576、1280×720 切換模式、重選、細項、換行、打字和重開，另驗 PNG 匯出、Esc 與續打。用 1280×720 的等效視窗和像素比模擬 125%、150%、175%、200% 縮放，搭配 16、28、32 px 根字級，標題與關閉鍵捲動前後可見。640×360、32 px 逐一檢查 18 語系。1024×768、1280×720、1920×1080 全螢幕工具列、題目、鍵盤、手形容器與 F/J 尺寸位置和 v010 一致。未做實機手機、藍牙或 HDMI 驗收，保留 R020 特例。
- 預覽 http://127.0.0.1:4417/typing-studio/ 與建置相符。Ctrl+S、模擬 Meta+S、說明下載均與 offline.html 相同。隔離斷網測語言、重載、打字與報告，無外部請求。由已核對的 v010 正式提交 16dd389fc927983d2b7909f56566bd2ea61dceb6 封存，隔離服務檢查歷史檔開啟及下載。公開入口 https://peterkuo.github.io/typing-studio/ 沿用 main 根目錄。

## v010 存檔與發布（2026-12-21）

- 接續更名交回 336，本機專案目錄已改為 `typing-studio`，預覽改用 http://127.0.0.1:4417/typing-studio/ 。原提交、正式入口 https://peterkuo.github.io/typing-studio/ 、帳號儲存鍵與下載檔名前綴皆保留。以下舊紀錄中的本機路徑以新入口為準。
- 使用者已核准批次 338 存檔並發布 v010、正式驗收 R019 與 R027，保留 R011、R012、R026 實機驗收。發布前已確認 v009 的 GitHub main、成功的 Pages 部署 8708706710 及首頁內容一致，封存來源為 65c584ff8c3d6fc8240c9eefc6b737d9217fe15f。本機預覽與下列已測 v010 雜湊相同。發布後的提交、部署、正式驗收及兩份清單同步結果查閱共用庫的 `node tools/dispatch.mjs trace typing-studio v010` 和 `node tools/audit.mjs report typing-studio --json`。

## v010 本機預覽（2026-12-21）

- 多語盲打對話 01a292a6。前版 v009 65c584f，前次九項複驗批次 287 已在 289 交回。使用者本輪只授權 R019、R027（皆修訂 1）實作、測試及預覽，保留全螢幕排版，明確要求不用 Git、gh。本次以現有交接、檔案及台帳歷史核對版本。收件匣、派工領批、正式驗收回填及清單刷新會呼叫 Git，未執行，未另開批次。未暫存、提交、封存或發布。後續取得唯讀 Git 同意再查收、檢視差異、複驗及正式回填，發布另行確認並沿用 v010。
- R019 已在 js/app.js 修正。一般導覽進設定、學習報告再返回，或重選同一練習，不重抽題、清除當行成績或游標。切換鍵盤、模式、帳號、新題與特訓仍會出題。面板開啟時暫停自由練習計時，限時、作業及連線對戰不延長時間。按鍵先交給表單或頂層視窗，Esc 逐層關閉，鍵盤開啟的視窗回焦觸發按鈕。聽寫 Tab 提示限練習區，Shift+Tab 可移往控制項。沿用實體鍵位 code 及前景音訊特例。
- R027 已在 js/app.js、css/style.css 修正。每個本機帳號的 options.practiceTab、drawerOpen 記錄練習模式及桌面工具列偏好，不保存半行題目。無紀錄的舊帳號先用課程並收合，新訪客完成或略過 F/J 仍進詞彙實戰。高度不超過 680 或寬度不超過 980 CSS px 時，展開改用暫時可捲動面板，覆蓋題目區，Esc、收合或點練習區即可返回。小視窗及全螢幕自動收合不覆蓋桌面偏好。全螢幕原有尺寸規則未改。
- 在專案執行 node --check js/app.js、node build.js、node --test，26 項通過，含 tests/practice.test.mjs 新增三項。預覽 http://127.0.0.1:4417/typingStudio/ 回應 200，內容與建置相同。SHA-256 網頁 2011de8aff1a656467cb39a713e1111011ee187e7965926c7b9a6cab7bb245b1，離線檔 5e41be7ae79f4750e980aac8a2752c3fcb48f72f00ae9f612565c3ec90f24244。
- Windows Edge 無頭隔離測試。三種練習切頁、連續關閉設定和說明再按首鍵、錯誤及退格、手形核取方塊、語言及詞庫等浮層、全遮罩聽寫的 Tab 和 Shift+Tab、模式與收合偏好重開及兩帳號切換通過。英文約 65 秒 17 行共 501 鍵，計數相符且鍵盤未跳動。640×360、768×650、853×480、1024×576 開關浮層比對鍵盤及手形位置相同（固定指尖脈動）。1280×720 全螢幕載入穩定後，基準 v009 及 v010 題目、鍵盤、F/J、雙手邊界相同。Ctrl+S、模擬 Meta+S 與問號下載的 typingStudio-v010.html 逐位元一致，新環境斷網開啟、F/J、輸入與重開通過，零 HTTP 請求。
- 模擬注音組字時練習區按實體 KeyY 前進一鍵，帳號欄可輸入「打」且不計入練習。640×360 保持注音練習鍵盤，逐一切換 18 種介面語言，浮層都無橫向溢出，下緣在鍵盤上方，收合與全螢幕按鍵皆可捲動到達。
- 仍保留 R011 正式統計後台收件、R012 行動裝置安裝、R026 實體藍牙／HDMI 首音驗收。桌面自動化無法驗證真人操作疲勞、不同作業系統的真實輸入法候選窗或實體 Mac 快捷鍵。

## v009 R028 非營利語料複核（2026-12-21，本機）

- 接續派工 256、回條 263，使用者明確確認完全免費、無廣告、非營利，要求保留原有語料、補強證據。沿用 v009。本次本機內容審查通過，限目前練習用途。見 [RIGHTS.md](RIGHTS.md)、[權利證據](rights-evidence.json)、[語料比對](corpus-sources.json)。未向權利人寄信，未宣稱獲得個別許可或商用權利。
- R028 修訂 1 已於批次 271 複驗通過，驗收紀錄 1528、交回 272。發布批次 274 已獲使用者同意存檔並發布 v009。沿用預覽版號，以 GitHub Pages 部署 8705321869（46c5ac3）為 v008 封存來源，保留歷史版本各自條款。發布後的提交、部署、R028 複驗、R009 與兩份清單查核結果以共用台帳及批次回條為準。
- 大考中心改按官方 PDF 原序轉載 5,791 個條目，保留六級和原詞性。執行時才配對詞形、詞頻與釋義並組成三個題庫。5,926 個詞形的級別均與 EngTW 相符，全部英文詞庫輸出與分拆前逐字相同。新酷音讀音、釋義矩陣均未修改。已查核 MUSE 原作者聲明、下載腳本、LICENSE 及官方整包，15 個分檔皆與整包相同。依專案條款評估非商業使用，整包未另附資料授權。已補作者指定引用、來源、用途、限制及兩種 HTML 的聲明。
- Node 24 語法、node build.js、node tools/verify-corpora.mjs 及 --online、node --test 23 項通過。tools/verify-ceec.py 與 pypdf 6.21.4 獨立核對官方 6,012 列中的節錄原文與順序全部通過。Windows Edge 159 無頭測試 http://127.0.0.1:4417/typingStudio/ 內容與本機建置相同。載入後斷網，Ctrl+S、模擬 Meta+S、問號均下載同一 typingStudio-v009.html。全新斷網環境 file 開啟，F、J 後 Digit2 計 1，授權全文一致，三組英文題庫 2,027、1,947、1,952 筆，零 HTTP 請求與頁面錯誤。未做實體 Mac 或行動裝置測試。
- SHA-256 網頁 d7d20086cce9d1599283365c4b3fcc5bc289dee1b49b9c21f3b1f98c03cd4d92，單檔 576a1036ae63fb8b4dd4a0a731f7170bd60ad540a421c680a20d46e0fbcad245。重建相同。

## v009 本機預覽和派工 256（2026-12-21）

- 來源為共通規範 01a28f08 派至多語盲打 01a292a6，使用者只核准①單檔、權利說明及②介面語言。基準 v008 46c5ac3，目標與實際預覽同為 v009。僅本機，無暫存、提交、封存、GH 或發布，不變更其他產品和共用規範。公開目錄與 Pages 仍沿用原發布版。各項皆為共通規範修訂 1。
- R007、R008、R030 已修正。Node 24 執行 node build.js 同步製作網頁和固定 offline.html。網頁內嵌同一份 gzip 檔，現代瀏覽器以 Blob 下載，即使載入後斷網也可用。缺少 DecompressionStream 的瀏覽器改循靜態連結，須能讀取同版 offline.html。問號分開說明分頁、主畫面更新與下載。單檔不提供更新、網路對戰、線上歷史、社群連線和瀏覽統計，僅使用裝置上的本機語音。首次打開不帶來源使用者資料，之後瀏覽器可在同一檔保留自己的練習。正式發布工具沿用原編號和歷史流程，包含同版離線檔，本次未執行發布工具。
- R013 已修正。介面依有效網址、本機手選、瀏覽器第一首選、英文處理。舊資料無法分辨自動或手選，以原 uiLang 保留既有選擇。介面選單可切回自動。歡迎頁保留一個選單與 F、J 流程，初次連動、一般設定分開。孟加拉文補 578 個介面欄位，採英文 QWERTY 開始，沒有新增鍵盤、語料或釋義。R014 原有 18 語目錄名稱與安裝名，已加核對。R009 保留舊版隔離及下載，孟加拉文不傳給尚未支援的舊版。
- R021 原有 MIT 全文，保留 peterkuo，補 TaiOne。R028 當時待確認，後續複核結果以本文件首節為準。歷史保留原檔，沒有新建或重新授權。
- 驗收以 node --check、node build.js、node --test 及 Windows Edge 無頭獨立環境執行。三入口斷網下載逐位元相同，未混入測試帳號、表單或詞庫。空資料夾無快取斷網 file 開啟，繁中按 F、J 進入「打字、進步、快樂」，首鍵 Digit2 計數加一，切換孟加拉文重載仍用注音，無 HTTP 請求。逐一核對 18 語標題、安裝名、RTL、更新說明、歷史最近三版與展開七版、另頁下載與儲存隔離、空清單和失敗提示。區網與本機預覽為 /typingStudio/。Edge 一般分頁與模擬主畫面分別建立 browser 與 manual 快取。前景 20 Hz、−100 dB 音訊特例未改，既有首鍵、背景與恢復測試保留。
- 待實測 macOS 實體 ⌘S、iPhone、iPad、Android 手機和平板安裝、外接鍵盤、實體藍牙／HDMI 喚醒首音。孟加拉文未經母語者逐句審校。其他設計及操作等討論。

## v008 首次體驗

- 接續 v007。使用者確認以預覽版號 v008 存檔並發布，保留 v007 單檔歷史。正式入口為 https://peterkuo.github.io/typing-studio/ 。
- 首次開啟由瀏覽器首選語言決定介面與鍵盤，不支援或無法辨識時用英文。網址指定的有效 lang、kb 優先。F、J 歡迎頁只顯示一個語言選單，切換時同步兩者。一般設定仍可分別選擇。完成、略過或按 Esc 都會進入收合的詞彙實戰，作業、排行榜與有效邀請連結優先。
- 每種練習鍵盤各有三個固定開場詞，繁中為「打字、進步、快樂」。只取代首次抽詞，不給定排名或頻率，打完後沿用詞庫。按展開可恢復原工具列。已完成引導的使用者重開時沿用原流程和偏好。要重看兩段體驗，請用全新的 InPrivate／無痕視窗開啟 http://127.0.0.1:4417/typingStudio/ ，不必刪除個人資料。
- 一般視窗用鍵盤容器尺寸縮放並重新計算手形。Windows Edge 實測 17 組視窗尺寸，含 640×360、800×360、1366×620 與手機平板直橫向模擬，開場鍵盤、雙手和三詞未裁切，F、J 指尖誤差不超過 0.1 CSS 像素。原版與新版在 1024×768、1280×720、1920×1080 全螢幕的工具列、題目框、鍵盤、指定鍵帽與 SVG 容器位置及尺寸相同。極小畫面字較小，產品仍以實體鍵盤練習為主。
- 已執行 js 目錄語法檢查、node build.js、node --test，13 項通過，含 tests/intro.test.mjs。Edge 逐一切換 17 種鍵盤，模擬 385 個首行目標鍵，全部進入第二行。另測首選語言與英文備援、手動選擇、鍵盤及點擊 F/J、略過、退格、展開、全螢幕進出、再次開啟、直接指定不同介面與鍵盤、房號邀請，以及斷網單獨開啟 index.html。兩個預覽連結的內容與建置結果一致。
- 實機待測 iPhone、iPad、Android 手機與平板的外接鍵盤及主畫面。另保留 v007 的實體音響聽測待辦，這次沒有變動音訊流程。

## v007 更新說明（R030）

- 從公開清單保留既有 18 語系名稱供發布前查核。同步範本及多語來源，執行 build.js 後首頁和驗收版本一致。

- 依現有介面顯示更新方式，不新增單檔入口。移除誤稱 Ctrl+S 保證產生完整離線單檔的指示。區網 HTTP 無 Service Worker 時不顯示手動更新指示。保留既有更新機制，依本輪授權提交及發布，手機實測待確認。

## v007 先前的本機預覽紀錄

- 本輪只改多語盲打，依本機原版 v006 準備 v007。未執行 Git、GitHub、發布或外部清單同步。正式發布前需再核對遠端版本。
- 使用者核准本產品的例外。開音效且頁面可見時，鍵盤或指標互動後維持一組 20 Hz、−100 dB 訊號。收到 hidden 或 pagehide 時即停止、切斷排程輸出、取消朗讀並暫停 AudioContext。回前景依偏好預熱，瀏覽器阻擋時利用下一次手勢重試。切換帳號與重置也同步偏好。
- js/app.js 與 js/gamify_plugins.js 共用可斷開的輸出。冷啟動由音訊時鐘預留 120 ms，快打時敲擊至少間隔 25 ms，預熱完成後一般按鍵沿用 5 ms 排程。恢復期間的按鍵依序排程，切到背景、關音效或等待超過 1.5 秒就捨棄，避免事後補播。這些時間是軟體設定，實際輸出延遲另受裝置影響。
- 執行 node --check js/app.js、node build.js、node --test。已驗證 js 目錄語法、重建 index.html 和 17 份入口，11 項測試通過。tests/audio.test.mjs 模擬手勢限制、系統中斷、關閉重建、快速切換和語音／靜音規則。
- Windows Edge 159 使用全新設定檔，斷網從獨立目錄開啟 file:// 單一 index.html，畫面為 v007，未觀察到 HTTP(S) 請求。實際換分頁及最小化後為 hidden、suspended、保活 0 組，回前景自動 running、保活 1 組。測試時以 AudioWorklet 取樣茶軸波形，立即首鍵 1 音，4 個字母加英文空白 4 音，人為延後 resume 180 ms 時 2 鍵 2 音，連切 6 次與已排程後立即隱藏皆未重播。關音效跨重載仍有效。另在 17 種練習鍵盤各切回後輸入前三個目標鍵，合計 51 鍵輸入正確、敲擊音排程 51 次。
- 待實機聽測 Windows 藍牙與 HDMI 喇叭休眠後首鍵，並驗證行動裝置、主畫面及實際系統音訊中斷。程式波形取樣無法確認喇叭喚醒速度。可將音效設為麻將音茶軸，切走至喇叭休眠後切回立即打第一個字母，再測連打與關音效。

## v006 快取補檔

- 舊背景程式可能已更新頁面和版號，卻未快取新增的 versions.js。啟用和開啟時檢查已保存的頁面，只補回缺少的歷史選單腳本。保留主畫面手動更新、既有版號和偏好，斷網時維持原快取。舊版清單與檔案仍按需取得。
- 測試涵蓋舊快取換版、安裝版維持原版與斷網重開，實機待驗證。

## v005 歷史版本

- 「？」歷史版本按需顯示最近三個舊版，可展開全部，在新分頁開啟或下載固定 HTML。偏好按版本隔離，已安裝版維持原更新方式。
- 保留原專案程式及第三方授權全文。固定單檔供個人離線練習，連線教室、多人功能不連線。尚未使用版號時的部署不另編版號。
- history/index.json 記錄實際推送或部署的版本、日期與來源提交。首批回補僅收錄可確認版號的版本。同版多次部署取最後一次。
- 從乾淨 main 執行 node tools/publish.mjs，先核對上次部署。封存工具 tools/history.mjs 依原提交產生單檔，保留授權，不含使用者資料，不更新或追蹤。重大風險版填入 tools/blocked-versions.json 並移除索引及檔案。驗收新舊版開啟、離線、偏好隔離及目錄同步，實機觸控與主畫面仍待確認。

## v004 正式站瀏覽統計

- 使用 taione 的 GoatCounter，限定正式站 /typing-studio/ 及其 index.html。線上頂層頁面可見時只計一次，僅傳固定路徑、固定標題及隨機防快取值。不載入第三方統計腳本。此設定取代先前統計相關紀錄，搜尋驗證維持原狀。
- 執行 node --test tests/page-view.test.mjs 檢查私人參數隔離及離線、預覽、其他路徑不計數。發布時另核對正式請求，後台收件須獨立確認。

## v003 依開啟方式更新

- 一般分頁在開啟或重載時自動查版，主畫面與獨立安裝版保留舊有 manual 快取，只有從說明按「檢查更新並安裝」才更新。browser 快取獨立，整批取得成功才換版。離線沿用可用快取，下載的 HTML 維持原版。此規則取代下方舊版兩種方式都手動更新的紀錄。
- 沿用首頁內的 APP_VERSION。舊版 Service Worker 尚未交接時，可能需要再開啟一次。實機待測 iPhone、iPad、Android 手機與平板，特別是主畫面與瀏覽器交替開啟。
- 本機驗證通過 Node 測試 1 項。Edge 手機尺寸模擬以先前 Git 版建立快取，再切換新版，確認一般分頁自動升級、模擬主畫面保留原版、手動更新後兩種模式均可離線重開。

### 先前紀錄

- 本次發布目標 v002，分支 main。已驗證 18 份安裝檔及 Edge 本機繁中預填「多語盲打」。已檢查程式語法、安裝檔與入口頁。 上線後核對公開目錄、正式快取與本機清單。

## 主畫面預設名稱

- 安裝名稱跟隨介面語言，不受練習鍵盤影響。 設計和驗收以電腦、實體鍵盤為主，不套用 iPhone 手持判準。 名稱沿用公開目錄，啟動位置不隨語言改變。
- 更新 js/i18n.js 的 homeNames 或圖示後執行 node tools/home.mjs，重建 18 份安裝檔。 再執行 node --check js/app.js 和 node build.js。 sw.js 快取各語系安裝檔。
- 本機共用清單已刷新。Edge 桌面驗證 Apple 名稱、瀏覽器解析的安裝檔、語言切換和斷網重開。另測 file:// 離線開啟。 iPhone、iPad 及 Android 的實機新增、圖示文字與啟動仍待驗證。既有圖示不保證自動改名。本次主畫面名稱更新列入 v002，沿用 https://peterkuo.github.io/typing-studio/ 的 main 根目錄部署。
