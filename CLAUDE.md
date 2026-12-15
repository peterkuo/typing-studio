# CLAUDE.md — AI Coding Agent Quickstart

Before modifying any code in this repository, read **[AGENTS.md](./AGENTS.md)** (project philosophy, full 17-language architecture, and non-negotiable guardrails) and **[CONTRIBUTING.md](./CONTRIBUTING.md)** (module map and build workflow).

## Hard Rules (TL;DR)
1. **Never edit root `index.html` directly** — edit `src/index.template.html`, `css/style.css`, or `js/*.js`, then run `node build.js` (which bundles everything into a 100% offline single file and verifies JS syntax with `vm.Script`).
2. **IME-Immune Physical Key Input**: Always use `KeyboardEvent.code`, never `e.key`.
3. **100% Offline Single-File (`Ctrl + S`)**: Never add external CDN `<script>` / `<link>` tags. Any optional online-only feature (like GoatCounter analytics) must be gated to `location.hostname === 'peterkuo.github.io'` (or the fork's own domain).
4. **17-Language i18n Parity**: Any new UI string must be added to `js/i18n.js` (`zh-TW` & `en`) and `js/i18n_global_full.js` (remaining 15 UI languages).
5. **Static Tailwind CSS**: `css/tailwind.min.css` is precompiled. Prefer `css/style.css` or inline `style="..."` for new custom dimensions/colors rather than uncompiled Tailwind utility classes.
6. **Gamification Default OFF**: Keep all gamification plugins opt-in and off by default.
