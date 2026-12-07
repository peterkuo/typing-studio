# Third-Party Licenses & Data Attribution

Typing Studio's **original source code** is licensed under the **MIT License** (see `LICENSE`).  
All third-party libraries, dictionaries, and language corpora bundled or used to build the wordlists in `js/corpus.js`, `js/corpus_en.js`, `css/tailwind.min.css`, and the compiled standalone `index.html` remain subject to their respective original licenses below.

---

## 1. libchewing-data (`tsi.csv`) — Taiwan Standard Zhuyin Readings
- **Used in**: `js/corpus.js` (and compiled `index.html`) — Taiwanese Bopomofo/Zhuyin readings and Taiwanese life/idiom vocabulary frequencies.
- **Copyright**: Copyright (c) 2025 libchewing Core Team
- **License**: **GNU Lesser General Public License v2.1 or later (`LGPL-2.1-or-later`)**
- **License Text**: https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
- **Source**: https://github.com/chewing/libchewing-data (`dict/chewing/tsi.csv`)
- **Notice**: The Zhuyin pronunciation data derived from `tsi.csv` remains licensed under `LGPL-2.1-or-later`. Full corresponding source files (`js/corpus.js` and `build.js`) are openly provided in this repository so users may inspect, modify, or replace the dataset.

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
- **Notice**: Public educational benchmark data attributed to the National Academy for Educational Research (國家教育研究院).

---

## 5. Taiwan 108 Curriculum High School English Reference Vocabulary List (6K)
- **Used in**: `js/corpus_en.js` (and compiled `index.html`) — graded English vocabulary Levels 1–6 (`tw_junior`, `tw_gsat`, `tw_adv`).
- **Source**: College Entrance Examination Center (大考中心), Taiwan; structured JSON via https://github.com/EngTW/English-for-Programmers
- **Notice**: Public educational reference vocabulary list for Taiwan K-12 learners.

---

## 6. ECDICT (`ecdict.csv`) — English-to-Chinese Concise Glosses & Exam Tags
- **Used in**: Build-time extraction of concise Chinese glosses and TOEFL/IELTS tags for `js/corpus_en.js`.
- **Copyright**: skywind3000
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
