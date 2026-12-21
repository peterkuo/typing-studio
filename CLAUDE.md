# CLAUDE.md — AI Coding Agent Quickstart

Read [AGENTS.md](AGENTS.md), [HANDOFF.md](docs/HANDOFF.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Discuss scope first. Obtain separate approval for implementation and for committing or publishing. Use the project lock and the approved preview version. Coordinate directory updates through the maintenance center.

## Hard Rules (TL;DR)
1. Edit the template, styles and scripts. Run **node build.js**, **node --test** and **node tools/verify-corpora.mjs**. The generated index.html embeds the clean offline.html download. Ctrl+S, Cmd+S and Help must return identical bytes. Test offline with an empty cache.
2. Use KeyboardEvent.code. Keep the initial F/J flow, returning visitors' expanded toolbar, stable prompt layout and fullscreen geometry. Recalculate fingertips only for reassigned keys. Preserve the approved foreground-only audio warmup.
3. Keep counting on the official site with fixed paths. Never include user input or query strings. Keep sw.js update caches separate. Use versions.js and tools/history.mjs for isolated archives, tools/publish.mjs for authorized releases.
4. Maintain 18 UI locales across js/i18n.js, js/i18n_global_full.js and js/i18n_bn.js. Bengali starts with English QWERTY. Check all 17 practice keyboards across lessons, words, dictation and phrases.
5. **Static Tailwind CSS**: `css/tailwind.min.css` is precompiled. Prefer `css/style.css` or inline `style="..."` for new custom dimensions/colors rather than uncompiled Tailwind utility classes.
6. **Gamification Default OFF**: Keep all gamification plugins opt-in and off by default. Honor reduced motion and avoid screen shake.
