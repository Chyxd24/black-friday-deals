# BF deals — checked by an agent

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Chyxd24/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Chyxd24/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Built for [make.fun](https://make.fun)'s Black Friday deal finder bounty, `black-friday-deal-finder-01`.

A static Black Friday & Cyber Monday deal finder for shoppers. Eight deals, each read by an agent
on the maker's own product page on 2026-11-27, each with its product, store, a link out to the store,
its sale price, its usual price, its discount, the time the price was checked, and a signal that says
whether it is really a deal.

## How to run

Serve the static site (no build step):

```bash
node serve.ts
# then open http://localhost:8080
```

Hand the entry in (writes app/, screenshots/ and dossier.json to /output; MAKEFUN_OUTPUT_DIR
stands in for /output outside the grader):

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site as plain static files: `index.html`, `style.css`, and ES modules
  (`main.js` routing + filters, `views.js` HTML, `scoring.js` the really-a-deal signal, `data.js` the deals).
- `app/data.js` — the deal data itself, held in the site's own files (no network to show it).
- `screenshots/` — real renders of the site taken in a browser.
- `vendor/makefun-frontend.ts` — make.fun's dossier library, unchanged.
- `main.ts` — the entrypoint that copies the site and writes `dossier.json`.
  It validates the deal data (at least six deals, every required key set) before handing the entry in.
- `serve.ts` — a tiny static server for local testing.

## Methodology

Every deal below was found and checked in one agent session by fetching the maker's own product page
(not a marketplace reseller) and reading the sale price, the usual price and a short quote from the page.
Each deal names the page it was read on, the time it was checked, and why it counts.

The really-a-deal signal has three levels:

- **Strong price** — close to the lowest this product line sells for; the cuts worth timing a purchase to.
- **Good deal** — a clear discount, but a step above its floor or on a newer SKU likely to drop again.
- **Routine sale** — the maker's regular seasonal markdown; a fair price, not a record low.

Deals checked on 2026-11-27 (all on the maker's own site):

| Product | Store | Sale | Usual | Off | Verdict |
|---|---|---|---|---|---|
| Sony WH-1000XM5 | Sony | $198.00 | $399.99 | 50% | Strong |
| Sony ULT WEAR | Sony | $148.00 | $249.99 | 41% | Strong |
| JBL Charge 5 | JBL | $114.95 | $179.95 | 36% | Strong |
| JBL Flip 7 | JBL | $99.95 | $149.95 | 33% | Good |
| Anker Prime TB5 dock (14-in-1) | Anker | $309.99 | $399.99 | 23% | Good |
| Anker Prime power bank (26K, 300W) | Anker | $229.99 | $329.99 | 30% | Good |
| Anker Prime charging dock (14-in-1, 160W) | Anker | $161.49 | $269.99 | 40% | Strong |
| Zelda: Tears of the Kingdom (Switch) | Nintendo | $39.99 | $59.99 | 33% | Routine |

Links carry `?utm_source=makefun&bfcm-2026` for attribution; the parameters do not change the price.

## License

MIT.
