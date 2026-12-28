# typing-studio 專案知識庫

> 最後壓縮日期：2026-12-25（R2 四層升級與壓縮）
> 本檔為 `typing-studio` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 免費、零廣告、100% 離線可用的多語盲打與生活詞彙練習工具，從第一天建立不低頭看鍵盤的肌肉記憶，同時累積全球跨語言核心生活詞彙。

### 🏛️ 不可動憲法原則
- 免費、零廣告、100% 離線單檔優先：線上 `index.html` 與下載 `offline.html` 皆由 `node build.js` 產出且零外部 CDN 依賴，切勿手動編輯 `index.html`。
- 實體鍵位直讀（IME 免疫）：`handleKeyDown` 一律讀 `KeyboardEvent.code`，不可改用 `e.key`。
- 語言完全解耦：17 種練習鍵盤 × 18 種介面（孟加拉文僅介面、預設英文 QWERTY）× 17×17 釋義獨立選擇；新增 UI 文字須同步 18 語。
- 遊戲化預設關閉且打錯不震屏：題目區固定高度並等比縮放，不擠動下方鍵盤；尊重系統「減少動態效果」。
- 核准前景音訊特例（R020）：開啟音效且頁面可見時維持 20 Hz、−100 dB 保活，切背景（hidden/pagehide）立即停止並暫停 AudioContext；英文模式 `Space` 永遠靜音。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`：「我很在意世界語的核心詞庫。希望熟練這軟體的人，能自然成為在全球很多地方，都能靠基本詞彙生活。」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

> 用白話記錄平台限制、隱藏假設、技術取捨代價與未來升級選項，供使用者據以下決定。

- `2026-12-25`｜語料雜湊鎖定｜`tests/corpus-rights.test.mjs` 會比對 `js/corpus.js`、`js/corpus_en.js`、`js/gloss_matrix.js` 的精確 SHA-256；擴充詞庫或演算法請獨立建檔或改 `js/app.js`，絕勿碰這三份檔。
- `2026-12-25`｜離線單檔正則安檢｜`tools/history.mjs` 的 `fixedPage()` 會掃描並阻擋 `fetch(`、`window.open(`、`localStorage.clear(`、`XMLHttpRequest`、`navigator.serviceWorker` 等字樣，且會自動幫 `localStorage.getItem/setItem/removeItem` 加版本隔離前綴；新功能一律只用這三個方法。
- `2026-12-25`｜主畫面第 1 列與全螢幕二分搜尋｜全螢幕模式下 `#header-row-1` 採 `nowrap` 動態縮放字級，塞太多鈕會壓縮字級或溢出窄螢幕，因此 R042 署名與 R053 全站分享鈕統一收在 `？` 彈窗頂端 `.app-release`（低誤觸且不遮擋主操作）。
- `2026-12-25`｜靜態 Tailwind CSS 與樣式擴充｜`css/tailwind.min.css` 是預編譯的精簡檔，缺少部分少見 utility class；新樣式與設計 Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min`）一律寫進 `css/style.css`。
- `2026-12-25`｜`?` 快捷鍵與打字練習衝突｜本軟體本身就是打字教學工具，部分課次或文章目標鍵包含 `?`（`Shift+Slash`）；因此 `?` 快捷鍵開說明只在「輸入焦點不在表單、非 IME 組字、且目前題目目標不是 `?`」時才觸發。
- `2026-12-25`｜實體硬體限制｜自動化無頭瀏覽器無法代替實機聽測藍牙／HDMI 喇叭喚醒、iPhone／iPad／Android 安裝流程、macOS 實體 `⌘S` 與各語母語審校；這些維持人工待測。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜v017 R2 規範升級、R053 分享與 CI｜補齊 `schemaVersion: 2`、全域 `error`/`unhandledrejection` 自救逃生條、四層知識庫、共用 CSS Design Tokens／`:focus-visible`／44px 觸控目標、不擠動版面 1.8s Toast（`#app-toast`）、`?` 智慧開說明、18 語 R053 `help-top` 分享鈕（`#btn-share-app`，優先 `navigator.share`，降級複製乾淨正式網址），並新增 `.github/workflows/verify.yml`。
- `2026-12-25`｜v016 全球生活核心 100 詞與 SEO/GEO｜原創 MIT `js/core_world_vocab.js`（17 鍵盤 × 100 詞 × 17×17 平行釋義）、`?only=` 精簡分享連結、Keybr 式智慧弱鍵自適應抽詞（`weak`）、詞庫編號顯示開關、注音第 10 課音節拼合過渡與 `lang/zh-tw/`、`lang/en/` 靜態 FAQ＋`FAQPage` Schema。
- `2026-12-25`｜v014–v015 R042 與多語勘誤｜`？` 彈窗頂端顯示 `vXXX by TaiOne`（`dir="ltr"`）與底部 18 語 `moreApps` 外開連結；修正 18 語舊數字文案（`15→17`、`3→5`）；手機 390×844 展開工具列依 R019 電腦／實體鍵盤優先維持現狀。
- `2026-12-21`｜v008–v012 首頁、離線隔離與權利｜首次 F/J 引導後收合進詞彙實戰（3 個固定開場詞），回訪展開保留模式；網頁內嵌壓縮版 `offline.html`；分頁自動查版／安裝版手動更新；R028 確認 CEEC 非營利節錄、libchewing LGPL-2.1-or-later、MUSE CC BY-NC 4.0。

### 踩坑與解法（防重踩）
- `2026-12-25`｜`langSlugMap` 舊鍵名導致社群分享網址掉回首頁｜`js/app.js` 誤寫 `zh_zhuyin` 與 `pt_br`（實際鍵盤 ID 為 `zhuyin` 與 `pt_qwerty`），已修正。
- `2026-12-25`｜損毀單一帳號連帶清空全部帳號｜`loadProfilesStore()` 迴圈未檢查 `prof && typeof prof === 'object'`，單一壞資料會丟例外重置全部帳號；已加防護略過損毀項並補 `schemaVersion: 2`。
- `2026-12-25`｜`pt-0..pt-18` 重複 DOM ID 與錯誤紅閃失效｜`renderPrompt()` 切換模式僅加 `hidden` 未清舊容器 `innerHTML`；改為切換時清空非當前容器且空字元略過空 `id="pt-"`。
- `2026-12-14`｜`String.replace` `$'` 破壞打包與浮層重繪誤關｜`build.js` 一律用箭頭函式 replacer 並經 `new vm.Script` 驗證；浮層內重繪點擊加 `e.stopPropagation()`。
- `2026-12-14`｜繁簡轉換與多音字｜永遠以繁體母本單向轉簡體，拼音優先取 `corpus.js` 詞級注音。

## 📥 第四層：近期討論收件區（待壓縮）

> 日常討論拍板、解坑、換題、收尾或點名記錄時自動追加於此；滿 10 則、超過 180 行、滿 30 天或里程碑完成時壓縮上移並清空。

- `2026-12-25`｜v017 已完成 R2 規範升級、UI 打磨、CI、封存 v016 並推送 `origin/main`；共通規範提案 `R079`（#2751）與 `R080`（#2752）待追蹤；待實機驗收：行動裝置安裝、藍牙／HDMI 首音、macOS `⌘S`、GSC 提交與外語母語審校。
- `2026-12-25`｜v018 上線（`42667af`）：修復浮動雙手基準鍵位偏移、升級 `world_core_100` 為「出國生存護照」、新增 `?timed=` SEO 測速直達與醒目 WPM、`#btn-quick-weak`、`Tab+Enter` 秒重開、老師作業純前端 SVG QR Code 與設定頁 12 主題收合減壓。
- `2026-12-25`｜v019 全站彈窗高度與 `✕` 防護：靜態 Tailwind 缺 `max-h-[90vh]` 任意值導致 `#teacher-modal` 等高彈窗頂部被 `flex items-center` 頂出視窗上方；於 `css/style.css` 統一加 `[id$="-modal"]:not(#share-card-modal) > .surface-card { max-height: calc(100dvh - 1.5rem); overflow-y: auto; }` 並設 `sticky` 標題列與 44px 關閉鈕。
- `2026-12-25`｜v020 詞彙控制列緊鄰與選單 key 防護：`[詞庫選擇]` 與 `[⚙️ 詞庫設定 ▾]` 緊鄰；`populateDeckSelects()` 加 `tr !== key ? tr : d.label` 防呆並補齊 `ja_daily_3000` / `ko_daily_3000` / `es_daily_3000` 名稱，不再印出原始 key。
- `2026-12-26`｜v021 CEFR A1 全球生活核心 600 詞：新增 `js/core_world_vocab_levels.js`（Lv.2–Lv.6 共 500 概念 × 17 國），合計 600 詞 × 17 鍵盤 = 10,200 原創 MIT 詞條；護照升級 `X / 600`、6 階篩選與 `#toggle-wc-unmastered`「只練未掌握」開關；印地語 InScript 不映射 `ऑ`/`ॉ`（U+0949），新增印地語詞彙須避開該字元。
- `2026-12-26`｜v024 預設「本機語系＋英語」精簡雙語模式 ＋ 17 國可列印指法圖與教學頁：`options.allLangsUnlocked` 預設 `false`，僅顯 `[偵測語系, 'en']`（台灣繁中只留 `zhuyin`＋`en_qwerty`），浮層底留一行解鎖 17 國、設定頁可完整解封；新增 `scripts/build_charts_and_guide.js` 建置自動產出 17 張含 QR Code 之 `charts/*.svg`、`charts/index.html`（單張 A4 列印）與 `guide/index.html`（繁中靜態指法教學＋`HowTo`/`FAQPage` Schema），並納入 `sitemap.xml`（零增 `offline.html` 體積）。

- 2026-12-28｜v028｜首訪引導原本在窄螢幕將說明擠成直排，略過鍵只有 28px。改為分列並保留 F、J 的獨立觸控區。直向注音字級放大、指尖圓點縮小，保持原手形位置。首鍵前不再把零次嘗試當滿分，顯示「尚未計分」。以答對數除以答對加錯誤次數，同步呈現百分比與分數。一般換行歸零，限時跨行累加，空歷史不輸出滿分戰報。驗證注音開場先按錯 1，再按 2、8、3，應為 3/4；實驗 390px 直向注音由 10px 增至 13.17px，F/J 指尖誤差在 0.05px 內。重建步驟與跨語驗證見 HANDOFF。

- 2026-12-28｜R009｜依既有部署紀錄補回 v022、v026 兩個未列入歷史的正式版。用原發版提交重建，對照原授權、語料與來源。驗證最近三版及完整 27 版目錄，v022、v026、v027 下載逐位元相符、偏好隔離、無對外請求。下次按實際部署紀錄逐版比對，不能只看前一版。

- 2026-12-28｜v028｜錯字本的清除與復原原為文字大小，改用獨立 56px 點按區，清除與特訓隔 12px，保留五秒復原。引導時手形停在基準鍵，不預畫首題箭頭。第一鍵後只提示另一鍵，預留原語言提示空間避免按鈕移位，兩鍵完成即收起按鍵說明。重驗首訪、回看引導與計分。以按第一鍵前的座標點另一鍵，檢查箭頭只在進入練習後出現。桌機及手機另測 80% 縮放。八種環境各點清除與復原的上、中、下部，48 次皆命中並逐次比對錯字內容。另測 18 語 × 三種視窗。
