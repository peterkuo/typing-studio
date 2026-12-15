# GitHub Copilot Instructions for Typing Studio

Read `AGENTS.md` and `CONTRIBUTING.md` for full project context.

Key constraints for all suggestions and edits:
- Never edit root `index.html` directly. Edit `src/index.template.html`, `css/style.css`, or `js/*.js`, then rebuild with `node build.js`.
- Keep `handleKeyDown` strictly on `KeyboardEvent.code` (IME-immune).
- Maintain 100% offline single-file capability (no external CDN scripts/fonts/CSS).
- Add all new UI copy to `js/i18n.js` (`zh-TW`, `en`) and `js/i18n_global_full.js` (other 15 UI languages).
- Keep gamification modules opt-in (default OFF) and preserve backward compatibility in `normalizeUserData()`.
