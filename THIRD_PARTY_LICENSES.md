# Third-Party Licenses & Data Attribution

Typing Studio is a free, ad-free, non-profit typing practice tool. The public site, downloadable HTML and source distribution retain the same third-party terms.

Typing Studio's **original source code** is licensed under the **MIT License** (see `LICENSE`).  
All third-party libraries, dictionaries, and language corpora bundled or used to build the wordlists in `js/corpus.js`, `js/corpus_en.js`, `css/tailwind.min.css`, and the compiled standalone `index.html` remain subject to their respective original licenses below.

---

## 1. libchewing-data (`tsi.csv`) — Taiwan Standard Zhuyin Readings
- **Used in**: `js/corpus.js` (and compiled `index.html`) — selected Taiwanese Bopomofo/Zhuyin readings. The upstream numeric field is a candidate priority, not a verified source for the app’s frequency column.
- **Copyright**: Copyright (c) 2025 libchewing Core Team
- **License**: **GNU Lesser General Public License v2.1 or later (`LGPL-2.1-or-later`)**
- **License Text**: https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
- **Reference file**: [libchewing-data, 內建詞庫, 2025.11.17](https://raw.githubusercontent.com/chewing/libchewing-data/341c60d575382dbadc5ce958d1a3dd0f32820f43/dict/chewing/tsi.csv). The title, copyright, version and LGPL designation are in the CSV header. Current home: https://codeberg.org/chewing/libchewing-data
- **Modification notice, 2026-12-21**: Typing Studio selected words, represented syllables with pipe separators and includes local reading variants. These changes were already present in v001 dated 2026-12-19. The original transformation date is unknown. This review documents the existing data without changing its readings. The derived reading component remains under LGPL-2.1-or-later, without warranty. See the included LGPL and GPL texts.
- **Editable source**: The actual selected words and pronunciations are in columns 1 and 3 of ZH_DECKS_RAW in js/corpus.js and in this HTML's unminified script. Edit this table and run node build.js to rebuild both files. In the matching project, node tools/verify-corpora.mjs --readings prints these fields as TSV without the separate frequency and translation columns. Source project: https://github.com/peterkuo/typing-studio
- The comparison file is a reproducible reference, not proof of the exact historical import. Across five decks all 7,505 rows have matching headwords. 7,342 match a complete upstream reading after normalizing syllable separators, and 163 differ.

---

## 2. CC-CEDICT (via `ivankra/tocfl` `tbcl-cedict.csv`) — Chinese-to-English Glosses
- **Used in**: `js/corpus.js` (and compiled `index.html`) — concise English glosses for Chinese words.
- **Copyright**: MDBG / CC-CEDICT Contributors
- **License**: **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)**
- **License Text**: https://creativecommons.org/licenses/by-sa/4.0/
- **Sources**:
  - https://www.mdbg.net/chinese/dictionary?page=cc-cedict
  - https://github.com/ivankra/tocfl (`tbcl-cedict.csv`)
- **Notice**: Derived Chinese-to-English gloss data from CC-CEDICT remains licensed under `CC BY-SA 4.0`.

---

## 3. FrequencyWords (`en_50k.txt` — OpenSubtitles 2018) — English Word Frequencies
- **Used in**: `js/corpus_en.js` (and compiled `index.html`) — real-world English word frequency counts.
- **Copyright**: Hermit Dave / OPUS OpenSubtitles 2018 Contributors
- **License**: **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)**
- **License Text**: https://creativecommons.org/licenses/by-sa/4.0/
- **Source**: https://github.com/hermitdave/FrequencyWords (`content/2018/en/en_50k.txt`)
- **Notice**: Frequency statistics derived from FrequencyWords remain licensed under `CC BY-SA 4.0`.

---

## 4. Taiwan Benchmarks for the Chinese Language (TBCL / 臺灣華語文能力基準)
- **Used in**: `js/corpus.js` (and compiled `index.html`) — graded Chinese vocabulary levels (Levels 1–7) and written/spoken corpus frequency statistics (`WFreq`, `SFreq`).
- **Source**: National Academy for Educational Research (國家教育研究院), Taiwan; structured CSV via https://github.com/ivankra/tocfl (`tbcl.csv`)
- **Notice**: National Academy for Educational Research (國家教育研究院), Taiwan. The [NAER download notice](https://coct.naer.edu.tw/page.jsp?ID=41) lists the vocabulary and frequency tables under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Entries here were filtered and regrouped. Confirm the exact upstream snapshot used by the intermediary.

---

## 5. Taiwan 108 Curriculum High School English Reference Vocabulary List (6K)
- **Used in**: `js/corpus_en.js` (and compiled `index.html`) — graded English vocabulary Levels 1–6 (`tw_junior`, `tw_gsat`, `tw_adv`).
- **Copyright**: 財團法人大學入學考試中心基金會 (College Entrance Examination Center Foundation). 大學入學考試中心《高中英文參考詞彙表》（111 學年度起適用，民國 109 年 7 月）。
- **Terms**: Non-profit use only. Credit the source when reproducing the list. For profit-making use obtain the Foundation’s prior written permission. See the [official PDF cover](https://www.ceec.edu.tw/files/file_pool/1/0K213612821879129835/%E9%AB%98%E4%B8%AD%E8%8B%B1%E6%96%87%E5%8F%83%E8%80%83%E8%A9%9E%E5%BD%99%E8%A1%A8%28111%E5%AD%B8%E5%B9%B4%E5%BA%A6%E8%B5%B7%E9%81%A9%E7%94%A8%29.pdf) and the [CEEC download page](https://www.ceec.edu.tw/xmdoc?xsmsid=0K213553204833715309).
- **Excerpt** — CEEC_ENTRIES reproduces 5,791 entries in original alphabetical order from printed pages 53–103 of the official PDF. Headwords, parts of speech and levels 1–6 are retained. Line wraps and spacing are normalized. The [EngTW edition](https://github.com/EngTW/English-for-Programmers/tree/d79834fa4a35141bb62b294ed12403637583269f/lists/Taiwan-high-school-6K-108-edition) provides a cross-check of the typing forms and levels.
- **Practice view** — The app derives 5,926 typing forms at runtime using the source entries and a separate table of annotations. It groups levels 1–2, 3–4 and 5–6 for practice. Frequency ranking and Chinese glosses come from separate sources listed here. These choices are Typing Studio’s own. No endorsement or sublicense from CEEC is implied.

---

## 6. ECDICT (`ecdict.csv`) — English-to-Chinese Concise Glosses & Exam Tags
- **Used in**: Build-time extraction of concise Chinese glosses and TOEFL/IELTS tags for `js/corpus_en.js`.
- **Copyright**: skywind3000 (project credit). The current upstream MIT notice reads Copyright (c) 2025 Linwei.
- **License**: **MIT License**
- **Source**: https://github.com/skywind3000/ECDICT

---

## 7. OpenCC (`STCharacters.txt`) — Simplified to Traditional Chinese Conversion
- **Used in**: Build-time conversion of ECDICT glosses into Traditional Chinese (Taiwan).
- **Copyright**: BYVoid / OpenCC Contributors
- **License**: **Apache License 2.0 (`Apache-2.0`)**
- **License Text**: https://www.apache.org/licenses/LICENSE-2.0
- **Source**: https://github.com/BYVoid/OpenCC

---

## 8. Tailwind CSS v3.4.17 (`css/tailwind.min.css`)
- **Used in**: `css/tailwind.min.css` (and compiled `index.html`).
- **Copyright**: Tailwind Labs, Inc.
- **License**: **MIT License**
- **Source**: https://tailwindcss.com

## 9. MUSE bilingual dictionaries

- **Attribution**: Facebook Research, MUSE, [ground-truth bilingual dictionaries](https://github.com/facebookresearch/MUSE/tree/3159355b93f5c3c4883808ba785ba9d18d7f5e81#ground-truth-bilingual-dictionaries). The [project download script](https://github.com/facebookresearch/MUSE/blob/3159355b93f5c3c4883808ba785ba9d18d7f5e81/data/get_evaluation.sh) points to https://dl.fbaipublicfiles.com/arrival/dictionaries/ . Compared full en-XX.txt files for ar, de, es, fr, hi, id, it, ja, ko, pt, ru, th, tr, vi and zh.
- **Terms**: The [MUSE repository license](https://github.com/facebookresearch/MUSE/blob/3159355b93f5c3c4883808ba785ba9d18d7f5e81/LICENSE) is [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The official [dictionary bundle](https://dl.fbaipublicfiles.com/arrival/dictionaries.tar.gz) contains byte-identical copies of all 15 comparison files. We apply the project terms to the MUSE material for this noncommercial educational use. The terms and warranty disclaimer are reproduced in THIRD_PARTY.txt. Preserve source credit, license and modification notices. Limit use of MUSE-derived material to noncommercial purposes. No endorsement is implied. The archive contains no separate license file. This assessment relies on the authors’ description of their dictionaries and the project license.
- **Requested citation** — Alexis Conneau, Guillaume Lample, Marc’Aurelio Ranzato, Ludovic Denoyer and Hervé Jégou. [Word Translation Without Parallel Data](https://arxiv.org/abs/1710.04087), ICLR 2018.
- **Changes**: Typing Studio selected and combined translations using English concept keys with other project material in js/gloss_matrix.js. The project records en-hi.txt and en-th.txt specifically. Exact pair overlap is evidence for comparison only, not a record of who supplied every cell or which file revision was imported.

## Scope and provenance

These notices follow the same material in index.html and offline.html. THIRD_PARTY.txt includes MIT notices, Apache 2.0, LGPL 2.1, GPL 2.0 and the MUSE repository license. The code license does not grant rights to the combined word lists. See docs/corpus-sources.json for the 2026-12-21 comparison URLs, SHA-256 digests and counts. See docs/rights-evidence.json for the official PDF, dictionary bundle, project documentation and license hashes. Keep all credits, applicable terms, modification notices and the corresponding reading source with copies. Commercial redistribution of this bundle is outside this review and requires separate clearance for restricted materials.

Tailwind is included as compiled CSS. The production builder removes the development CDN script tags, including pinyin-pro. The optional online multiplayer client is implemented locally and connects to public MQTT brokers only for multiplayer. The fixed file excludes that connection and analytics.
