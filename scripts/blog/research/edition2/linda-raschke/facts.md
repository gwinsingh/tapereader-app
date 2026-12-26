# Linda Raschke, edition 2: facts (26 December 2026)

The first edition's sheet stays valid unless listed under "Changed": `research/trader-styles/linda-raschke.facts.md`.

## New sources

| Claim | Number, date | Source | How checked |
|---|---|---|---|
| Her advisory (CTA) business "showed a net gain of 116 percent over its three and a half year life", closed October 1996, peak funds $34.5m; a new offshore Watermark Fund to start 1 October 1997; "possibly 60 percent" of profits from the S&P | Financial Trader vol. 4 no. 9, September 1997, p. 29 (cover date read) | https://lindaraschke.net/wp-content/uploads/2026/01/ftrader.pdf | Scan read as an image. The journalist's sentence, no source named. Not audited |
| 116% in 3.5 years = 24.6% a year. SPY with dividends: +66.7% (1 Apr 1993 to 1 Oct 1996), +75.0% (end Apr 1993 to end Oct 1996), about 16 to 17% a year | computed | Yahoo adjusted closes | exact months of the programme unknown |
| Keeps no statistics on her own trades ("such as win/loss ratios"), logs 25 closing prices by hand for 15 years, trades worse if she does not log, "very little value" on research with fewer than 200 occurrences, best research after a drawdown | SFO, July 2004 | https://lindaraschke.net/wp-content/uploads/2026/01/SFO_July04.pdf | text read |
| Floor edge gone; scalping bid and offer by hand "has all but disappeared"; initial stop "well outside of the noise"; "As soon as you find the key to the lock, they change the lock"; principal trader for the Granat Fund, president of LBRAsset, CPO | SFO, "originally published April 2005" (file name 0406) | https://lindaraschke.net/wp-content/uploads/2026/01/Rashke_0406.pdf | text read |
| 75% / 50% count for an S&P day closing in the upper 20% of its range | Active Trader, March 2004 | https://lindaraschke.net/wp-content/uploads/2026/03/raschke_pt2_0304.pdf | text read again |
| Davide Pandini tested Turtle, Turtle Soup, Anti, ID-NR4 and Holy Grail on 17 ETFs and 14 currency pairs, Sept 2005 to Sept 2021, daily data, Excel; significant on all ETFs. SPY: Turtle Soup 3.1% a year, Holy Grail 5.9% (1% trailing stop, exit after three days). The words commission, slippage, transaction cost do not occur in the article; order of prices inside a day not discussed | IFTA Journal 2023, pp. 2 to 30 | https://www.ifta.org/assets/docs/journal_23.pdf | text searched and read |
| Oxford Capital Strategies: Turtle Soup Plus One, 42 futures, 1980 to 2011, costs $0 and $100 a round turn; page shows rating D on A to D, no comment; results only as pictures | undated | https://oxfordstrat.com/?p=5513 and ?p=5614 | read through WebFetch; numbers in the pictures not read |
| Trading costs: at least 1.00% one way 1953 to 1975; one-way total below 0.50% since 1991; average 0.84% 1925 to 2000 | Jones, 2002 | Columbia PDF linked in the post | sentence read in the text |
| Returns 58% lower after publication, 97 predictors | McLean and Pontiff, 2016 | CFA Digest link in the post | search result text, not the paper |
| Gulf and Cities Service agreement at $63, 17 June 1982, against Mesa's hostile bid | Gettler v. Cities Service, 739 P.2d 515 (Okla. 1987) | https://www.leagle.com/decision/19871254739p2d51511253 | read through WebFetch. Which bid caused her loss is not stated |
| Teaching session at Prop Trader Fest | FXStreet, 7 October 2026 | link in the post | read through WebFetch |

## Original calculations (scripts in this folder)

Order: `fetch.js` (Yahoo daily bars), `minutes.js` (local minute archive), `daily.js`, `robust.js`, `quiet.js`, `intraday.js`, `halves.js`, `cases.js`, `figures.js`, `compile.js` (template + data into the post). The output folders were temporary; `data/` holds what the interactives use.

1. **Holy Grail, 22 Dow members of 31 Dec 1995, 1963 to 24 Dec 2026**, long and short, 0.1% a round trip. Strict: 1963-95 n 2,064, 42.4% won, +0.258R (se 0.044); 1996-2026 n 2,025, 33.8%, -0.166R (0.037). Kind: +0.359R and -0.049R (0.040). By period (strict): +0.32, +0.21, -0.19, -0.14. Shares with a positive average: 19 of 22 before, 5 since (strict); 20 and 6 (kind). Running total peaks 4 Dec 1995 (strict, by trade), 1997 (kind, by year end).
2. **38 other large companies** (list fixed before the run, all still trading; Kellogg had no data): +0.214R and -0.136R strict; +0.309R and -0.025R kind; running total peaks at the end of 1998.
3. **Control**, ADX under 20: +0.25, +0.09, -0.03, -0.19 (strict). ADX 20 to 30: +0.26, +0.14, -0.07, -0.11.
4. **Turtle Soup Plus One**, Dow shares since 1996, sold after six sessions: strict -0.36R (n 4,282, 2,162 stopped on the entry day), kind +0.13R (n 4,309). Four index funds: -0.51R and -0.07R (about 800).
5. **SPY minute by minute**, 958 days, Sept 2019 to Dec 2026 with gaps (2023, 2024, parts of 2022 and 2025 missing): tables in the post. 916 first-hour breakouts; stops from 0.05% to none move the win rate from 9% to 49% and the average between -0.024% and +0.001%.
6. **Time stop**: first-hour breakout at 30 min: kept losers -0.072R (se 0.034, n 449); halves -0.047 and -0.133. Five-minute breakout at 5 min: +0.293R (se 0.10, n 390); halves +0.311 and +0.228. Five-minute breakout at 30 min: -0.037R, halves -0.108 and +0.137 (no conclusion).
7. **Her counts on SPY 1993 to 2026**: 77.6% (base 53.8%), 46.9% (base 31.5%), 79.1% (base 80.3%); trend days 4.4 a month when "near" means the outer fifth.
8. **Quiet days**: after the narrowest range of seven the next day is wider 81.1% of the time, 0.91 of the usual range, at least 1.5 times usual in 9.5% (ordinary 13.9%, widest of seven 21.0%).

Corrections during the work: the first run used a tick of one cent on split-adjusted prices (far too large for the 1960s), replaced by 0.02% of the price; entries are never better than the day's low, because 70% of opening prices before 1980 repeat the previous close. Both changes left the sign of every Holy Grail result as it was. The weaker-trend controls and the second group were added after the first run.

Reviewer's additions (`review-variants.js`, 26 December 2026): the "kind" count never stops a trade on the entry day; it puts the stop under that day's low. Her rule box also says the ADX must be *rising* and the stop trailed; both run as variants, same turn. Long only since 1996: -0.04R strict, +0.08R kind; short only: -0.33R, -0.21R. With costs of the time the years before 1996 lose 0.42R / 0.29R. The 22 shares are a list made at the end of 1995, so hindsight for the years before. Tightest stop on the dial with the entry minute counted against the trader: 7% won, -0.04%. The 30-minute time stop on the first-hour breakout works on the long side (-0.11R, se 0.04), hardly on the short (-0.02R, se 0.05). Her 30 minutes belong to a 10-minute chart (Active Trader, February 2004).

## Changed (wrong or weak in the first edition)

- "The named setups have never been tested in a journal": wrong. IFTA Journal 2023 and Oxford Capital Strategies. Method grade M3 becomes M1 (tested by independent researchers, results disagree). `trader-styles-synthesis` still says M3.
- "No returns were ever published": wrong. Financial Trader, September 1997.
- The fund names Granat Fund and LBRAsset are now from her own author's note of 2005.
- The 70% win rate of 1992 now stands beside her statement of 2004 that she keeps no such statistics.

## Still open

- *Street Smarts* itself, *Trading Sardines* chapters 2 to 46, and two scanned interviews on her site (Omega Research, Futures) were not read.
- NFA register: connection refused to a script; registrations and any regulatory history not verified. SEC full-text search returned a server error.
- The BarclayHedge ranking (17th of 4,500): still no year, return or document.
- No opening range breakout in a single stock was tested; the note says so at each result.
- The minute tests rest on one fund; the Nasdaq fund was planned as a second and dropped because the archive drive was too slow.
