# The blog (TapeReader Research Notes)

Dated research notes at **https://tapereader.us/blog**. Posts are Markdown files; a small build script turns them into
static pages with charts, tags, a series map and an RSS feed. The same Markdown is written into the Obsidian vault as
text. No install step: plain Node, the Markdown parser is in `vendor/`.

## Resume here

```
cd tapereader-app
node scripts/blog/new.js "Title of the note" research technical   # start a post (draft: true)
node scripts/blog/build.js --drafts                               # build, drafts included (--loose: build despite problems, preview only)
node scripts/blog/serve.js                                        # look at it: http://localhost:4174/blog
node scripts/blog/build.js                                        # build for publishing (drafts left out)
bash scripts/blog/publish.sh                                      # copy into the worktree ~/tapereader-worktrees/blog
cd ~/tapereader-worktrees/blog && git add -A scripts/blog web/public/blog web/lib/blog-latest.json
git commit -m "Blog: <what changed>" && git push origin blog:main # Cloudflare deploys in a few minutes
node scripts/blog/vault.js                                        # full text into the vault (posts with a vault: line)
node scripts/vault-sync/check.js --push                           # until it prints "in sync" (Obsidian must be open)
```

The main checkout stays on its own branch; `scripts/blog/` and `web/public/blog/` are untracked there and tracked on
`main` through the worktree (the same pattern as the market-drops study). Do not stash, reset or switch branches in the
main checkout.

## Writing a post

A post is `posts/YYYY-MM-DD-some-slug.md`. The slug is its address: `/blog/some-slug`.

```
---
title: "Title of the note"
date: 2026-11-23
tags: [research, technical]          # every tag must be described in site.json
summary: One sentence that states the main point.
series: investor-styles              # a series from site.json (the post then sits in that series' collection)
collection: reading-notes            # for a post outside a series: the collection it sits in (ids in site.json)
short: Options primer                # optional: a short name for lists (default: the title up to its first colon)
vault: Studies/30 Investor Styles/20 Profiles/Some Name   # optional: also write the full text into the vault
link: /studies/market-drops          # optional: the post introduces a multi-page study and links to it
updated: 2026-12-01                  # optional
draft: true                          # optional: built only with --drafts
---
```

Body: ordinary Markdown (headings from `##`, tables, lists, links). Two additions:

**Callouts** (the same syntax works in Obsidian). Types: `take`, `warn`, `define`, `test`.

```
> [!take] What to take from it
> - First point.
```

**Figures**: a fenced block named `figure` holding JSON. Every figure takes `title`, and optionally `sub`, `note`,
`source`, `sourceUrl`. Text fields accept `**bold**`.

| kind | fields |
|---|---|
| `bar` | `x` [labels], `series` [{name, values}] (1 to 3), `unit`, `sign: true` colours negatives red (one series) |
| `hbar` | `rows` [[label, value, small note?]], `unit`, `highlight` [labels], `sign` |
| `line` | `x` [labels], `series` [{name, values, dash?}] (1 to 4; `null` breaks a line), `unit`, `marks` [[x label, text]], `zero: false` |
| `stack` | `parts` [[name, value]] or `bars` [{name, parts}], `unit` |
| `timeline` | `events` [[when, title, text?]] |
| `flow` | `steps` [[title, text?]], `dir: "h"` for up to 5 steps side by side |
| `compare` | `cols` [{title, tag?, items[]}] |
| `quadrant` | `xAxis` [left, right], `yAxis` [top, bottom], `cells` [TL, TR, BL, BR] each [title, text] |
| `tiles` | `tiles` [[value, label, small note?]] |
| `tape` | Candles and lines on one clock, in stacked panels with one crosshair. `x` [label per bar], `ticks` [[index, label]], `sessions` [[start index, name]], `panels` [{name, desc, unit, height, `candles` [[o,h,l,c]], `lines` [{name, values, c, area}], `levels` [[value, text]], min, max}], `marks` [[index, "buy"/"sell"/"note", text, when?, price?]] (lettered badges with a key under the chart; a price adds a ring at that price). Also: `look: "das"` (white up bars, black down bars, grey averages on a light panel), panel `bars` [values] (columns from zero, as for volume), panel `tight` and `log`, levels with a start and end index, `spans` [[from index, to index, text]] |
| `price` | A price chart built from stored real bars, in the trading-screen look (see "Price charts" below). `symbol`, `from`, `to`, `interval`, `name`, `marks` [[date, "buy"/"sell"/"note", text, ring?]], `levels`, `spans`, `ma`, `volume`, `compare`, `log`, `fit`; or `drawn` for an invented series |
| `scatter` | `points` [[x, y, group, label?]], `groups` [names], `xName`, `yName`, `xUnit`, `yUnit`, `reverseX`, `notes` [[x, y, text, "l"?]] |
| `explorer` | An option pricer with three sliders (Black-Scholes). `type` call/put, `strike`, `contracts`, `cost`, `underlying`, `price` {min, max, value}, `days` {max, value}, `iv` {min, max, value}, `presets` [[label, price, days, iv]], `ymax` |

`line` also takes `log: true` (log scale) and `points: true` (a dot on every value); `bar` and `hbar` take `dp` (decimals in labels).

`unit` examples: `"%"`, `"$bn"`, `"x"`. Charts carry a hover read-out and a "Show the numbers" table. In the vault each
figure becomes its title and a table.

## Price charts (figure kind `price`)

A price chart in a post is a small spec; the numbers are not typed. The bars are downloaded once from the Yahoo Finance
chart endpoint into `bars/` and the build draws the chart from that copy, so the build needs no network and every mark
can be checked against the stored bars. The look is the trading-screen one: white up bars, black down bars, EMA 9 and
EMA 20, SMA 50 and SMA 200 in greys from dark to light, volume underneath with its 50-bar average, on a light panel in
both themes. Intraday charts get EMA 9, EMA 20 and VWAP.

```
{ "kind": "price", "title": "…", "sub": "…", "note": "…",
  "symbol": "^GSPC", "name": "S&P 500", "from": "1987-06-01", "to": "1987-12-31", "interval": "1d",
  "marks": [["1987-08-25", "note", "Record close at {c}.", "c"], ["1987-10-19", "sell", "{chg} in one session."]],
  "levels": [["l@1987-10-20", "Low of 20 October, {l@1987-10-20}", "1987-10-20", "1987-12-31"]],
  "spans": [["1987-10-14", "1987-10-19", "four sessions"]] }
```

- `interval`: `1d` (default), `1wk`, `1mo`, `60m`, `30m`, `15m`, `5m`, `1m`. Weekly and monthly bars are built from daily
  ones. Yahoo has 5-, 15- and 30-minute bars for the last 60 days only, 60-minute bars for two years.
- `marks`: `[date, "buy" | "sell" | "note", text, ring?]`. The date must be a bar of the chart (`"YYYY-MM-DD"`, or
  `"YYYY-MM-DD HH:MM"` New York time on an intraday chart; any day of the week or month on weekly and monthly charts).
  `ring` puts a ring at a price: `"o"`, `"h"`, `"l"`, `"c"` of that bar, or a number. Keep marks in time order.
- **Numbers come from the bars.** In a mark's text: `{o}` `{h}` `{l}` `{c}` (prices of that bar), `{chg}` (change from the
  previous close), `{v}` (volume), `{vx}` (volume as a multiple of its 50-bar average). Anywhere (title, sub, note,
  level and span texts too): `{c@DATE}` and the same for the other fields, `{move:D1,D2}` (signed change between two
  closes), `{size:D1,D2}` (the same without a sign), `{hi:D1,D2}` and `{lo:D1,D2}` (highest high and lowest low of the
  stretch), `{bars:D1,D2}` (number of bars between).
- `levels`: `[value, text, from?, to?]`; the value is a number, `"h@DATE"`, `"l@DATE"`, `"c@DATE"`, `"o@DATE"`, or
  arithmetic on those, so a target in R is not typed: `"h@D + 2 * (h@D - l@D)"` is twice the bar's range above its
  high. The same expression prints as a price in any text as `{=h@D + 2 * (h@D - l@D)}`. `{vx}` is not available on
  intraday charts. On a weekly chart the default averages are 9, 20, 50 and 200 weeks; `"ma": ["sma10", "sma40"]`
  gives the weekly counterparts of the 50- and 200-day lines.
  `spans`: `[from, to, text]` shades a stretch of bars (a base, a pullback).
- `ma`: for example `["sma10", "sma40"]` on a weekly chart; `volume: false` drops the volume panel; `compare: "^GSPC"`
  adds a panel with the price divided by that index (first bar = 100); `log` is chosen by itself when the high is 2.5
  times the low; an average far from the bars is cut off unless `fit: "all"`.
- `"dateShift": ["1985-10-28", 1]` moves every daily bar dated before that day by one day. Yahoo stamps the dollar
  index's closes before 28 October 1985 a day early (Sundays appear); with the shift the chart and its marks use the
  true dates. The stored file keeps the source's stamps.
- Stock prices are shown as they traded at the time (later share splits are undone); the chart's note says so.
  Before 1962 the S&P 500 has closing prices only and is drawn as a line. Delisted companies have no data.
- **Drawn examples.** `"drawn": { "bars": 90, "seed": 11, "path": [[1, 40], [28, 52], [40, 47.5], [90, 63]], "volPath":
  [[1, 1], [34, 0.6]] }` in place of symbol and dates makes an invented series along the path. Marks then use bar
  numbers. The build refuses a drawn chart whose title does not say "Illustration, not real prices".

The helper (`research/trader-styles/chart.js`, run from `tapereader-app`):

```
node scripts/blog/research/trader-styles/chart.js --bars AAPL 2004-06-01 2004-12-31 [1wk]   # list bars: find dates and prices
node scripts/blog/research/trader-styles/chart.js --fetch scripts/blog/posts/<file>.md      # store the bars a post needs, list its marks
node scripts/blog/research/trader-styles/chart.js --check scripts/blog/posts/<file>.md      # reviewer: marks against bars (--refetch compares with a new download)
```

## Collections (the shelf on the home page)

The home page is a shelf: one card per collection, then a short "Latest" list with one line per collection and day.
Every published post sits in exactly one collection, and the build stops if one has none. Collections are listed in
`site.json` under `collections`, in shelf order. A collection is either a series (`{ "id", "series" }`; its page is the
series map at `/blog/series/<id>`) or a plain list (`{ "id", "title", "summary" }`; its page is
`/blog/collections/<id>`, and posts join it with `collection: <id>`). A new topic needs one new entry there; a
collection with no posts is not shown. `/blog/archive` keeps the full dated list with the tag filter. Post addresses do
not depend on the collection, so a post can be moved without breaking links. Vault folders so far: `Studies/30 Investor
Styles`, `Studies/40 Options`, `Studies/50 Reading Notes`.

## Rules for anything published here

- **Public site.** No personal details, accounts, positions or trades. Write in the third person and in general terms
  ("this fits 5-minute opening range breakout strategies"), never "you" or "your".
- **Research, not advice.** Describe what happened and how often. Word ideas as observations or as tests.
- **A layman must be able to follow it.** Define each term the first time, in a few plain words in brackets. Repeat key
  numbers in a figure when a picture helps.
- **Every number has a source, a date and a unit.** Cite inline, right after the claim. Mark what could not be confirmed.
- **Copyright:** paraphrase; at most one short quotation (under 15 words) per source.
- Search engines are asked not to index the blog (`"index": false` in `site.json`). Set it to `true` to allow indexing.

## Files

| File | What it does |
|---|---|
| `site.json` | Title, texts, the tag list with descriptions, the series list, the collections (the shelf), `index` (search engines) |
| `series/*.json` | A series: groups, members, primers, reading order, vault folder |
| `posts/*.md` | The posts |
| `build.js` | Markdown → pages in `web/public/blog/`, plus `web/lib/blog-latest.json` for the home page. Stops on broken links, bad figures, unknown tags |
| `lib/figures.js` | The figure kinds: HTML for the site, tables for the vault |
| `lib/price.js`, `bars/` | The `price` figure: stored bars (one file per symbol, interval and window) turned into a chart |
| `lib/posts.js` | Front matter, post loading, series order |
| `site/assets/` | `blog.css` (theme, light and dark), `blog.js` (theme switch, tag filter, chart read-outs) |
| `site/img/` | Images for posts, served at `/blog/img/` (keep them small; none so far) |
| `vault.js` | Full text of posts into the vault; keeps everything under the ✍️ marker |
| `serve.js`, `new.js`, `publish.sh` | Preview, new post, copy to the deployment worktree |
| `research/options/` | The two options posts (27 Nov 2026): post templates with `{{figure}}` placeholders, `blogfigs.py` (builds the chart blocks from Yahoo chart data fetched with `fetch.py` into `data/`, not kept in the repo) and `compile.py` (fills the templates into `posts/`). `cleanvol.py` repairs impossible 1-minute volumes before VWAP |
| `research/investor-styles/` | `PROTOCOL.md` (what every profile must find out) and, per name, a fact sheet and a draft |
| `vendor/marked.min.js` | The Markdown parser (marked 4.3.0, MIT) |

## How it is served

`web/next.config.mjs` (on `main`) maps `/blog` → `/blog/index.html`, `/blog/<slug>` → `/blog/<slug>.html`, and the same
for `/blog/tags/<tag>`, `/blog/series/<id>` and `/blog/collections/<id>` (`/blog/archive` is served by the slug rule). The home page of the site shows the same collection cards
(`web/components/BlogSection.tsx`, fed by `collections` in `web/lib/blog-latest.json`).

Studies with their own pages stay under `web/public/studies/` and get a dated post with a `link:`:
`/studies/market-drops` (built by `scripts/marketdrops`) and `/studies/ai-buildout-atlas` (a copy of `docs/` from the
private repository `gwinsingh/ai-buildout-atlas`; to refresh it, copy `docs/` again and run `publish.sh --studies`).

To test the Next side locally (home page, clean addresses), run the dev server bound to this laptop only, so Windows
does not raise a firewall prompt: `next dev -H 127.0.0.1 -p 3111`. Next 15 needs Node 18 or newer and the laptop
has Node 16 on the path, so use the Node 20 binary at `~/tapereader-worktrees/node20bin/node.exe`, started from
`web/` (Tailwind finds its files relative to the working folder; from elsewhere the page comes out unstyled). The
preview entry `site-main` in the workspace `.claude/launch.json` does this for the worktree.

## The investor-styles series

**State on 2026-11-28 (late):** 18 of 47 parts live: the series was widened to 36 names and 11 primers, and an overnight run added the funds-and-ETFs primer, the venture primer, Tim Draper, Ashton Kutcher, Alexis Ohanian and Kevin O'Leary. Eight more posts are written as drafts and wait for review. The run method (one author agent per post, then an independent reviewer; briefs in `research/investor-styles/BRIEF.md` and `REVIEW.md`) and the status of every post are in `research/investor-styles/RUN.md`: resume there. Twenty agents at once used roughly a third of a weekly Fable allowance in half an hour; run about six at a time and estimate the cost first (about 0.4M tokens per written post, 0.3M per review).

**State on 2026-11-24:** 12 of 40 parts live (global macro: primer, Stan Druckenmiller, Ray Dalio; value: primer,
Warren Buffett, Peter Lynch; quant: primer, Jim Simons, Ken Griffin; activist and contrarian: the hedge fund primer,
Bill Ackman, Michael Burry) plus the method post. Next group: distressed debt (the credit primer, David Tepper), which
can be paired with thematic growth funds (the funds-and-ETFs primer, Cathie Wood) if two primers in one round are
acceptable. Lessons so far: tell research agents not to use the browser-pane tools (one sat for an hour on a
site-permission prompt) and to put `--max-time` on shell downloads; ask them to write the fact sheet early; tell them
which post owns a number that several posts mention, so the others only point to it; after the posts come back, check
that numbers shared between posts of a group agree (assets, returns, any calculated chart), recompute every calculated
chart, and fetch the source of any surprising recent claim. PDFs: the Read tool cannot open them on this machine; use
`pdftotext -layout`. Prices: the Yahoo chart endpoint answers `curl`; Stooq does not. Figure check: in the preview, hide
everything except `.fig` blocks and screenshot at 1000x1700, about three figures per shot. How the pilot was made: one research
agent per post, each given `PROTOCOL.md` and a list of the facts to pin down, capped at 60 web searches, no helpers;
each wrote `<slug>.facts.md` and `<slug>.draft.md`, then turned its own draft into the post with figure blocks; the
posts were then read in full and every figure checked in the browser before publishing. The ranking of all 30 is made
at the end from the six questions in the method post; the original joke tier list is dropped. `posts/2026-01-01-figure-test.md`
is a draft that shows every figure kind.

30 names in 13 style groups, 10 primers. State and reading order: `series/investor-styles.json` (a name counts as
published when a post with its slug exists). To add a name: research it against `research/investor-styles/PROTOCOL.md`
(fact sheet first), write `posts/<date>-<slug>.md` with `series: investor-styles` and a `vault:` path under
`Studies/30 Investor Styles/` (`10 Primers/` or `20 Profiles/`), build, publish, run `vault.js`.
