# typing-studio 服務與授權紀錄

## R028 非營利使用複核（2026-12-21，v009）

專案負責人確認多語盲打完全免費、無廣告、非營利。本次查核涵蓋同一套教學練習用途的網站、公開原始碼和可下載 HTML。原創程式的 MIT 授權、第三方語料條款各自適用。已逐項核對出處、改動、聲明、實際檔案與離線提供方式。依下列證據，本機內容審查可通過，現行用途暫無須另發詢問。此結論是本專案的適用範圍判斷，未取得權利人另函授權，也未變更共用驗收台帳。

若改為商業服務、獨立販售教材、改寫並另發原表，或發現資料檔另有條款，須先重查。營利使用大考中心資料須先取得基金會書面同意。MUSE 的非商業授權不涵蓋商業利用。若要就外部資料另取書面確認，可一次詢問 MUSE 團隊專案條款是否涵蓋下列 15 份完整字典的非商業節錄、整合及隨 HTML 和原始碼散布。未代為聯絡。

### 大考中心高中英文參考詞彙表

財團法人大學入學考試中心基金會於[官方 PDF 封面](https://www.ceec.edu.tw/files/file_pool/1/0K213612821879129835/%E9%AB%98%E4%B8%AD%E8%8B%B1%E6%96%87%E5%8F%83%E8%80%83%E8%A9%9E%E5%BD%99%E8%A1%A8%28111%E5%AD%B8%E5%B9%B4%E5%BA%A6%E8%B5%B7%E9%81%A9%E7%94%A8%29.pdf#page=1)列明《高中英文參考詞彙表》111 學年度起適用，民國 109 年 7 月。限非營利目的使用，轉載需標註來源，營利用途須先取得基金會書面同意。[EngTW 的轉檔說明](https://github.com/EngTW/English-for-Programmers/tree/d79834fa4a35141bb62b294ed12403637583269f/lists/Taiwan-high-school-6K-108-edition)亦保留這項限制。

直接以官方 PDF 印刷頁碼 53–103 的字母順序表為來源。js/corpus_en.js 的 CEEC_ENTRIES 依原序節錄 6,012 列中的 5,791 列，保留大小寫、括號、斜線、詞性與六級。只整理換行、跨行斷字和空格。依封面的非營利轉載與署名規則提供，未宣稱有權另授、改寫或提供商用。程式原始檔、兩份 HTML 的「關於」及完整聲明都載明來源與限制。節錄與其他欄位可分開識別。參考智慧財產局對[編輯著作](https://www.tipo.gov.tw/tw/copyright/692-14001.html)及[授權範圍](https://www.tipo.gov.tw/tw/copyright/694-17702.html)的說明。

打字用的小寫拼法、詞頻與中文註解另存在 EN_PRACTICE_NOTES。程式執行時才解析詞形，重複拼法取原表首次出現的級別，對照 EngTW 6,170 筆的詞形與級別，5,926 筆逐一相符。第一至六級依序為 1,022、1,005、968、979、959、993 筆。依原練習規則兩級一組，tw_junior、tw_gsat、tw_adv 分別為 2,027、1,947、1,952 筆。所有英文題庫的 EN_DECKS_RAW 序列化結果含排序、釋義、詞頻均與分拆前相同。這些顯示與練習規則由本專案負責，不代表基金會審定。

### 新酷音讀音

[比對用 tsi.csv](https://raw.githubusercontent.com/chewing/libchewing-data/341c60d575382dbadc5ce958d1a3dd0f32820f43/dict/chewing/tsi.csv)檔頭明列 2025.11.17、Copyright (c) 2025 libchewing Core Team、LGPL-2.1-or-later。依[上游欄位說明](https://github.com/chewing/libchewing-data#readme)，數值為選詞優先序，沒有證據可把本專案的整欄詞頻都歸為新酷音。

五個繁中詞庫共有 7,505 筆，跨組重複計算，合計 5,411 個相異詞。按原字形查核，7,505 筆都有對應詞。僅將音節間的直線改為空白並去除音節兩端的空白，比對上游所有讀法，7,342 筆符合，另 163 筆涉及 129 個相異詞，包括變調和輕聲差異。保留原有讀音，沒有自動覆蓋或宣稱所有差異都由本專案產生。

[LGPL 2.1 條文](https://spdx.org/licenses/LGPL-2.1-only.html)第 1、2、4 節涉及告知、變更標示與來源供應。實際選詞和音節列在 js/corpus.js 的 ZH_DECKS_RAW 第一及第三欄。固定檔也含同一可編輯表格。本機最早可比對的 v001（2026-12-19）已有此內容，原始轉檔日期和當時使用的完整輸入未留存。這次標註查核日期、可證實的時間範圍與轉換，保留來源及授權全文，不追填虛構日期。再散布時一併供應對應版原始碼、建置工具和授權，並維持讀音資料原條件。

### MUSE 雙語詞典

[Facebook Research 的詞典說明](https://github.com/facebookresearch/MUSE/tree/3159355b93f5c3c4883808ba785ba9d18d7f5e81#ground-truth-bilingual-dictionaries)和[下載腳本](https://github.com/facebookresearch/MUSE/blob/3159355b93f5c3c4883808ba785ba9d18d7f5e81/data/get_evaluation.sh)可交叉確認詞典是專案直接提供的資源。README 說明團隊自製 110 份雙語詞典，並提供[整包下載](https://dl.fbaipublicfiles.com/arrival/dictionaries.tar.gz)，其中 15 份完整英語起始字典與公開分檔逐一比對 SHA-256，全部相同。檔名、語對及分檔雜湊見 [corpus-sources.json](corpus-sources.json)。此比對確認來源，授權判斷另依作者說明及條款。

[同版 LICENSE](https://github.com/facebookresearch/MUSE/blob/3159355b93f5c3c4883808ba785ba9d18d7f5e81/LICENSE)採 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en)。第 2、3、4 節涵蓋非商業重製、分享、改作、署名與適用的資料庫權。整包內沒有另一份授權書或逐檔聲明。綜合作者明列自製字典、同專案直接提供整包與分檔、專案授權及未發現相反條件，判斷本次所用 MUSE 資料可按該非商業條款處理。[ACoLi 詞典目錄](https://github.com/acoli-repo/acoli-dicts)也將 MUSE 資料列為 CC BY-NC 4.0，僅作旁證。判斷僅及於 MUSE 衍生部分，不把壓縮檔中的其他來源資料一併歸類。沒有把整份混合矩陣改授權。

已在第三方聲明列明 Facebook Research、[作者要求引用的論文](https://arxiv.org/abs/1710.04087)、專案與原始資料連結、非商業限制、整合方式與免背書說明。THIRD_PARTY.txt 含對應 LICENSE 全文和免責條款，隨網頁及離線 HTML 提供。未額外限制授權範圍內的複製與改作。非商業判斷基於實際教學練習目的與營運方式，免費一項不足以推論所有後續用法。

js/gloss_matrix.js 有 9,749 個英文概念列、16 個目標欄，對 15 份完整 en-XX.txt 比對，繁簡兩欄都對 en-zh。只統一上游第一次分隔用的空白或定位字元，不轉繁簡、不翻譯或推測。104,438 個非空欄位有 88,863 個完整詞對相同。PROJECT_MEMORY.md 點名的印地文、泰文分別相同 5,493／5,514 及 3,629／3,658。矩陣混合多種來源，無法將所有相同欄位都歸 MUSE，也不能把差異欄位推定為自製。替換時應按原始教材重新建置，不宜只移除完全相同的格子。

### 複驗方式

- [權利證據](rights-evidence.json)保存大考中心 PDF、MUSE 整包、README、下載腳本與 LICENSE 的網址和 SHA-256，以及分拆前的原始檔和英文詞庫輸出雜湊。[語料比對](corpus-sources.json)保存來源分檔與本機資料雜湊和筆數。比對參照檔無法證明初次匯入時的精確版本。
- 執行 `node tools/verify-corpora.mjs` 檢查本機。加 `--online` 重新下載並核對詞形、六級、讀音、矩陣、聲明、整包與各分檔。不執行下載的程式，不寫回紀錄。原有 `--measure` 僅輸出語料比對值，`--readings` 輸出注音 TSV。
- 要獨立比對原表，使用 pypdf 6.21.4 執行 `python tools/verify-ceec.py <官方PDF檔案路徑>`。工具核對 PDF 雜湊及節錄是否逐列按原順序出現。這項比對不影響既有 Node.js 建置與離線使用。
- 本機內容審查採 R028 修訂 1。作者、寄語、MIT 與第三方授權逐項核對如下。README 已列練習紀錄、分享、公開連線與統計說明，其他語言的 MIT 徽章限定為程式。歷史版本保留各自原文，這次未重新封存或追溯變更其權利。

## v009 本機查核（2026-12-21）

- 作者使用 TaiOne 純文字筆名，保留原 peterkuo 著作權。可授權的原創程式採 MIT，單檔含原文。CSS、程式、語料的來源及條件另列 THIRD_PARTY_LICENSES.md，THIRD_PARTY.txt 隨附 Tailwind、ECDICT、Apache 2.0、LGPL 2.1、GPL 2.0 與 MUSE 上游條文。保留既有的不同權利人名稱，ECDICT 現行 LICENSE 另列 Linwei。網頁建置會移除範本的 pinyin-pro 與 Tailwind CDN 標籤。字型用本機系統，按鍵音由 Web Audio 合成，手形以程式繪製。圖示為專案 icon.svg，社群預覽圖不進離線檔。
- 繁中語料採分級、篩選、注音與詞頻對應，英文語料含分級、詞頻、簡短釋義及 OpenCC 簡轉繁。國教院下載頁列明詞表及通用詞頻表採 CC BY，仍待比對中介檔版本。CC-CEDICT 與 FrequencyWords 的內容須保留署名及相同方式分享。跨語矩陣註明 MUSE，依其現行 CC BY-NC 4.0 保留非商用限制。未將這些材料改授權。其他語言的原創標記和翻譯沿用既有檔案紀錄，未取得全部原始處理資料。
- R028 三項語料的判斷、證據與使用範圍見上方複查。本輪未變更任何歷史或正式站。
- 線上多人模式由本機撰寫的 MQTT 用戶端連線公開 EMQX 或 HiveMQ 服務。分發作業、成績、分享及比賽可能揭露內容，請勿提供敏感資訊。離線檔移除連線、社群按鈕、統計、線上歷史與更新，語音只允許本機聲音。授權查核限現有材料，不作全面法律保證。

## 瀏覽統計（2026-12-20）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽。主頁與 17 個語言入口共用內嵌計數邏輯，不載入外部統計腳本。分別使用固定路徑和標題，主頁辨識同站語言入口來源時略過該次轉入計數。重新整理可另計一次。瀏覽器隱藏來源或阻擋統計時，數據可能重複或缺漏。入口語言不代表訪客國籍。請求僅帶固定路徑、固定標題及隨機防快取值，排除網址參數、操作與輸入。服務會處理 IP 與瀏覽器資訊以辨識工作階段。見[隱私說明](https://www.goatcounter.com/help/privacy)和[使用條款](https://www.goatcounter.com/help/terms)。公開說明見 README，下載版不啟用。
