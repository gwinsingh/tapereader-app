# Overnight run, 28 to 29 November 2026: finish the investor-styles series

The user's instruction (28 Nov, evening): finish the series overnight with the tokens left this week; liberty to add
a few names (unconventional styles, an options person of either gender); plan for a long run and keep quality up.

## How the run works

- One **author agent** per post (general-purpose, effort high). It reads `BRIEF.md` and gets a short task message
  (front matter, facts to pin down, who owns shared numbers, search cap). It writes `<slug>.facts.md` and the post
  with `draft: true`.
- When an author reports back, one **reviewer agent** (fresh context) gets `REVIEW.md` and the slug. It recomputes,
  fetches sources, fixes the post and writes `<slug>.review.md`.
- When every post of a wave is reviewed, the main session: reads the "doubts that remain" of each review file,
  removes `draft: true`, runs the strict build, checks figures for overflow in the preview (script, no screenshots
  unless something looks off), greps for "you/your", then publishes (publish.sh, commit, push `blog:main`), runs
  `vault.js` and `vault-sync/check.js --push`, and updates the table below.
- Waves overlap: the next wave's authors start while the previous wave is in review. About 7 agents at a time.
- All posts are dated 2026-11-29. `order` is the reading order of the series file.
- After the last wave: the ranking post (author reads only the `## Scorecard` blocks; the 12 older names need
  scorecards extracted first), update the method post ("30 names" becomes 36, weights confirmed or changed),
  README state, memory.

## Posts

Status: `todo` → `writing` → `written` → `reviewing` → `reviewed` → `live`.

| Wave | Order | Slug | Kind | Tags after `research, <kind>, investor-styles` | Vault note (under `Studies/30 Investor Styles/`) | Status |
|---|---|---|---|---|---|---|
| A | 14 | credit-primer | primer | credit | 10 Primers/Credit and Distressed Debt — Primer | written |
| A | 15 | david-tepper | full | credit | 20 Profiles/David Tepper | written |
| A | 23 | funds-and-etfs-primer | primer | funds | 10 Primers/Funds and ETFs — Primer | live |
| A | 24 | cathie-wood | full | funds | 20 Profiles/Cathie Wood | written |
| A | 25 | venture-primer | primer | venture-capital | 10 Primers/Venture Capital — Primer | live |
| A | 26 | peter-thiel | full | venture-capital | 20 Profiles/Peter Thiel | written |
| A | 27 | marc-andreessen | full | venture-capital | 20 Profiles/Marc Andreessen | written |
| B | 28 | masayoshi-son | full | venture-capital | 20 Profiles/Masayoshi Son | written |
| B | 29 | tim-draper | short | venture-capital | 20 Profiles/Tim Draper | live |
| B | 30 | ashton-kutcher | short | venture-capital | 20 Profiles/Ashton Kutcher | live |
| B | 31 | alexis-ohanian | short | venture-capital | 20 Profiles/Alexis Ohanian | live |
| B | 32 | chamath-palihapitiya | short | venture-capital | 20 Profiles/Chamath Palihapitiya | written |
| B | 33 | mark-cuban | short | venture-capital | 20 Profiles/Mark Cuban | written |
| B | 34 | kevin-oleary | short | venture-capital | 20 Profiles/Kevin O'Leary | live |
| C | 35 | crypto-primer | primer | crypto | 10 Primers/Crypto — Primer | todo (stopped early; fact-sheet stub may exist) |
| C | 36 | anthony-pompliano | short | crypto | 20 Profiles/Anthony Pompliano | todo (stopped early; fact-sheet stub may exist) |
| C | 37 | real-estate-primer | primer | real-estate | 10 Primers/Real Estate and Financial Education — Primer | todo (stopped early; fact-sheet stub may exist) |
| C | 38 | grant-cardone | short | real-estate | 20 Profiles/Grant Cardone | todo (stopped early; fact-sheet stub may exist) |
| C | 39 | robert-kiyosaki | short | real-estate | 20 Profiles/Robert Kiyosaki | todo (stopped early; fact-sheet stub may exist) |
| C | 40 | peter-schiff | short | gold | 20 Profiles/Peter Schiff | todo (stopped early; fact-sheet stub may exist) |
| C | 41 | jim-cramer | short | media | 20 Profiles/Jim Cramer | todo |
| D | 42 | dave-portnoy | short | media | 20 Profiles/Dave Portnoy | todo |
| D | 43 | gary-vaynerchuk | short | media | 20 Profiles/Gary Vaynerchuk | todo |
| D | 44 | fraud-primer | primer | fraud | 10 Primers/Investment Fraud — Primer | todo |
| D | 45 | bernie-madoff | full | fraud | 20 Profiles/Bernie Madoff | todo |
| D | 46 | allen-stanford | full | fraud | 20 Profiles/Allen Stanford | todo |
| D | 47 | jordan-belfort | full | fraud | 20 Profiles/Jordan Belfort | todo |
| D | 48 | sam-bankman-fried | full | fraud | 20 Profiles/Sam Bankman-Fried | todo |
| E | 16 | trend-following-primer | primer | momentum | 10 Primers/Trend Following and Short-Term Trading — Primer | todo |
| E | 17 | jesse-livermore | full | momentum | 20 Profiles/Jesse Livermore | todo |
| E | 18 | paul-tudor-jones | full | momentum | 20 Profiles/Paul Tudor Jones | todo |
| E | 19 | william-oneil | full | momentum | 20 Profiles/William O'Neil | todo |
| E | 20 | linda-raschke | short | momentum | 20 Profiles/Linda Raschke | todo |
| E | 21 | ed-thorp | full | options | 20 Profiles/Ed Thorp | todo |
| E | 22 | karen-bruton | short | options | 20 Profiles/Karen Bruton | todo |
| F | 49 | investor-styles-ranking | ranking | ranking (no `profile` tag) | 02 The Ranking | todo |

Wave E is the six added names (my choice under the user's liberty): two groups added to the series file, "Speculators,
trend followers and short-term traders" and "Options and volatility" (background: the existing options primer).
The series now counts 36 names, 11 primers, 47 parts.

## Log

- 28 Nov 22:50: set-up done (BRIEF.md, REVIEW.md, this file, `build.js --check --only`, tags, series file).
- 28 Nov 23:05: wave A launched (7 authors): credit-primer, david-tepper, funds-and-etfs-primer, cathie-wood, venture-primer, peter-thiel, marc-andreessen. Home page of tapereader.us shows the collections (commit ac5a653, live).
- 28 Nov 23:20: wave B launched (7 authors): masayoshi-son, tim-draper, ashton-kutcher, alexis-ohanian, chamath-palihapitiya, mark-cuban, kevin-oleary. 14 authors running. Next: as each author reports, start its reviewer (REVIEW.md); start wave C authors as slots free up.
- 29 Nov 00:00: authors done: ashton-kutcher, kevin-oleary, alexis-ohanian (reviewers started). Wave C launched (7 authors). The session's WebSearch allowance ran out about 23:40; briefs now tell agents to find pages with curl (search pages, Wikipedia references, SEC full-text search).
- 29 Nov 00:05: limit of 20 concurrent agents reached; jim-cramer not started yet (start it when a slot frees). Running: 17 authors + 3 reviewers.
- 28 Nov 23:10 (real clock; the times above were guessed and run about 40 minutes ahead): the user reported the weekly Fable limit at about 93% used after the fan-out to 20 agents. Extra usage is off, so the run stops when the limit is reached. Action taken: stopped the six wave C authors (barely started) and the reviewers of peter-thiel and mark-cuban (just started). Still running: authors credit-primer, david-tepper, cathie-wood, marc-andreessen (posts nearly complete); reviewers ashton-kutcher, kevin-oleary, alexis-ohanian, funds-and-etfs-primer, venture-primer, tim-draper. Written, not yet reviewed: masayoshi-son, chamath-palihapitiya, peter-thiel, mark-cuban. Not started: jim-cramer, waves D and E, ranking. Measured cost: an author used 0.28M to 0.51M tokens (about 0.39M on average over ten posts). No new agents until the user decides how to spend what is left. Nothing published yet; all drafts carry `draft: true`.
- 28 Nov 23:30: authors done: marc-andreessen, david-tepper, credit-primer (reviews not started; waiting for the user's answer on the limit). TO CHECK in a live post: the credit-primer author says the published hedge-fund-equity-primer shows the HFRI Activist index for 2022 as -8.16% while compounding the months gives -16.37% (row labels shifted in HFR's table).
- 28 Nov 23:25: reviewed and ready: ashton-kutcher, kevin-oleary, alexis-ohanian, funds-and-etfs-primer. build.js now shows a link to a planned, unpublished part as plain text, so reviewed posts can be published before their siblings.
- 28 Nov 23:45: LIVE (commit 78911f8, then f7b9bc3): funds-and-etfs-primer, venture-primer, tim-draper, ashton-kutcher, alexis-ohanian, kevin-oleary. Strict build 24 posts; figure overflow script clean; vault written and in sync. Series shows 18 of 47 parts. publish.sh now leaves drafts, their fact sheets and review logs out of the public repository (commit 78911f8 briefly included eight unreviewed drafts; they remain in git history). NEXT when budget allows: reviewers for peter-thiel, mark-cuban, masayoshi-son, chamath-palihapitiya, marc-andreessen, david-tepper, credit-primer, cathie-wood (author hand-back leads are in the session transcript; each fact sheet ends with a Not verified block); then jim-cramer, wave C restart, waves D and E, ranking. Also check the hedge-fund-equity-primer HFRI Activist 2022 figure.
