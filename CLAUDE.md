# Notes for Claude

- This repository is the source of truth. The older "Duskline" artifact on claude.ai is frozen; do not copy from it.
- `public/engine.js` (`DL`): rules, cards, AI. Deterministic: online play sends plans, and both sides resolve the same turn. Never use `Math.random` or time there, and run `node tools/rules.js` after any change.
- `public/app.js`: every screen, one block scope. Pages live in `P`, click actions in `DO`, navigation is `go(page,arg)`.
- `public/net.js`: rooms over Supabase Realtime. `public/account.js` (`SB`): sign-in and cloud saves with conflict handling.
- `public/atlas.js` and `atlas.css` (`ATLAS`): the world section, loaded only when opened.
- `public/ui.css`: header, buttons, page headers, home, campaign map, phone tab bar. Loaded last, so it wins over the styles in `index.html`.
- Card art is `public/img/<card id>.jpg`; ids ending 11-14 are bastions, 16 frames, 17 scenes. Every picture is original.
- The key in `account.js` is the publishable one and is meant to be public. Row-level security protects saves. Never commit a secret key.
- After a balance change, simulate with `tools/run.sh` and keep starter decks within 43-57%.
- Each people has its own way to fight, and new cards should keep to it: Noon burns out (Burnout, Twinstrike), Rime feeds on orders (Refrain, `song`, `oc`), Tidewrights overhaul one machine (once-a-battle abilities), the Orchard Ripens and Devours, Kiteborn gamble and slip away, the Bank uses the Fallen (`dead`) and seizes units.
- Raise `RULES` in `engine.js` whenever a rule or card changes. It is part of the online room name, so players on different versions never meet.
- Balance tools: `worker.js` + `ana.py` (random decks, card strength), `arena.js` + `arena_report.py` (chosen decks, any AI level), `tune.js` (strongest deck per council). The Eclipse AI (level 3) plays about 40 games a minute on two cores.
