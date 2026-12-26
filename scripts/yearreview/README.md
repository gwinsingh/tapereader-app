# 2026, seen from a distance

An illustrated year in review at `/studies/year-2026`, introduced by the blog post `posts/2026-12-25-year-2026.md` (collection "The year in review").

```
node scripts/yearreview/build.js                   # writes web/public/studies/year-2026/
node scripts/yearreview/build.js --text            # also prints the market sentences, whose numbers come from the stored prices
node scripts/yearreview/build.js --single out.html # one self-contained file, for a private preview
node scripts/yearreview/card.js                    # share card, scripts/blog/site/img/og-year-2026.png
node scripts/blog/serve.js                         # look at it: http://localhost:4174/studies/year-2026
```

| File | What it holds |
|---|---|
| `data/events.js` | The twelve month lines, the events (date, topic, text, source, second in the video) and the ten headline-and-outcome pairs |
| `data/market.json` | S&P 500 and Brent daily closes, S&P 500 monthly candles, SpaceX closes (Yahoo Finance, to 24 December 2026) |
| `data/map.json` | Land outlines (Natural Earth 1:110m, public domain) and the earthquakes of magnitude 7 or more (USGS) |
| `build.js`, `assets/` | The page, its styles and its script. No libraries |
| `FACTS.md` | Doubts, corrections, numbers that will move, rejected sources, rights. Read it before changing or reusing a fact |
| `tools/` | Print the page's text, test the links |

## Publishing

`bash scripts/blog/publish.sh --studies` copies the page and this folder into the worktree. The first time, `web/next.config.mjs` on `main` also needs a rewrite of `/studies/year-2026` to `/studies/year-2026/index.html`, next to the one for `market-drops`.

## How the format was chosen

- Readers scan headings and skip the text under them ([Nielsen Norman Group, eye tracking](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)), so each heading states its point and the headings alone tell the story.
- A scroll-driven story raised engagement at the same level of understanding as plain text; a chart people had to operate took longer with no gain ([arXiv 2603.04367](https://arxiv.org/abs/2603.04367), a preprint about privacy policies, 454 people). So the page works by scrolling alone, and clicking only adds detail.
- The quick version comes first (twelve lines), and the page ends on good news.

## Rules kept

- The source video is a starting list, credited once, in the notes at the end. The page never assumes the reader has seen it: no clip references, no timestamps. The seconds in `events.js` are for our own checking. No frame, sound or sentence of it is used. Every event was looked up elsewhere.
- Photographs: NASA (public domain), Bryan Berlin (CC BY-SA 4.0), Albinfo (CC BY 4.0), Triptychon (CC0). Credits are on the page.
- Accusations: "charged" is not "convicted", and the Border Patrol agent is not named.
- Left out for lack of a firm source: independent estimates of the Venezuela toll, and Spielberg's place in the EGOT count (sources say 21, 22 or 28).
