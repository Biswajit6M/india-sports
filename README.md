# India Sports Tracker

Khelega India, Dekhega India. Medal tables, results and upcoming events for Indian sport, by Biswajit Mohanty (GlobalTechStories).

Live page: https://biswajit6m.github.io/india-sports/ (moving to https://sports.globaltechstories.org on Cloudflare Pages, with the chess tracker at /chess/)

- `index.html`: the page. Daily updates don't change it.
- `data/kiyg.json`: Khelo India Youth Games medal table, results and star performers.
- `data/content.json`: event cards, recent wins, chess, India watch and "What's new".
- `node tools/validate.mjs`: checks both data files. Run it before every commit.

GitHub Pages publishes the `main` branch automatically.

## Cloudflare Pages (sports.globaltechstories.org)
- `chess/`: the chess tracker (The Race to 7½ and the Istanbul World Rapid & Blitz tab), copied from gts-chess-tracker. Its Istanbul results still come from the `data` branch of gts-chess-tracker.
- `_headers`: security and cache headers for Cloudflare Pages.
- No build step: Cloudflare Pages serves the repo folder as it is.
- Test copy: Cloudflare Pages project gts-sports (preview of this branch).
