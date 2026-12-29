# First Tomorrow

A simultaneous-turn card game. Both players plan in secret, then both plans happen at once. Six peoples, a campaign for each, online battles, and the Atlas of Halde.

- `public/` is the whole site: plain HTML, CSS and JavaScript, no build step.
- Cloudflare serves it (`wrangler.jsonc`). Connect this repository to the `first-tomorrow` Worker and every push to `main` publishes.
- Supabase holds accounts and saves, and carries online battles. The table and save function are in `supabase/schema.sql`.

## Run it locally

    python3 -m http.server -d public 8000

## Test it

    node tools/rules.js                 # combat and card rules
    python3 tests/online.py             # accounts, saves, rooms (stand-in server)
    python3 tests/battle.py             # full battles at desktop, tablet and phone size
    python3 tools/shots.py home,camp m  # screenshots in /tmp (m = phone size)
    tools/run.sh now pre 2000 2 && python3 tools/ana.py now pre   # balance simulation
