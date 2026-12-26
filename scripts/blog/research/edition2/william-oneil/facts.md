# William O'Neil, second edition: facts

Researched 26 December 2026. First-edition facts stay in `research/trader-styles/william-oneil.facts.md`. Scripts here (run in this folder with node 16): `fetch.js` (index bars), `ftd.js`,
`ftd-controls.js`, `ftd-base.js` (follow-through days), `dist.js` (distribution days), `switch.js` (the two counts as a switch), `breakouts.js scan` then `analyse.js` (every base
breakout, 2016-2026), `funds.js` (funds), `lab.js` + `lab-build.js`, `eye-build.js`, `cover-build.js` (they write `interactive/william-oneil-*.js`). The big files (`signals.json`, `control.json`, the cache of bars) are in `%TEMP%`, outside the repo; `breakouts.js scan` rebuilds them from the archive in about 35 minutes, or 90 seconds with the cache.

## New primary sources

| Claim | Number | Source | How checked |
|---|---|---|---|
| New USA Growth Fund, audited | started 29 Apr 1992; fiscal years to 31 Jan: +10.00% (9 months), +8.92%, −9.70%, +44.61%, +29.33%; turnover 281% to 525%; O'Neil chairman and chief executive, David Ryan manager | Annual report to 31 Jan 1997, N-30D filed 18 Mar 1997, https://www.sec.gov/Archives/edgar/data/882417/0000950150-97-000337.txt | read; financial highlights audited by Arthur Andersen |
| The same against the S&P 500 | $10,000 less the 5% sales charge became $19,250.73, S&P 500 $21,269.04; without the charge $20,234 (computed); 16.0% against 17.2% a year | same | product of the five returns |
| Market timing in July 1996 | "Within three days of the market bottom in July, we were back to a fully invested position" (Ryan's letter), after selling before a 20% fall in the Nasdaq | same | read. The fund's own account |
| Merger into MFS Emerging Growth approved by directors 4 March 1997 | | same | read |
| Prospectus of 1996: CAN SLIM named as the fund's discipline, cash raised when a market fall is expected | | https://www.sec.gov/Archives/edgar/data/882417/0000950150-96-000483.txt | read |
| Breakout fund (BOUT), index rules | NYSE/Nasdaq shares from $10, 150,000 shares a day or $5m; "base price" = a recent high not passed for four weeks; shares near or in a breakout, then earnings, sales and price-strength ratings; rebuilt weekly; no stop rule named; fee 0.80%; turnover 1,668% in the year to 31 Oct 2025 | 497K, 27 Feb 2026, https://www.sec.gov/Archives/edgar/data/1415726/000121390026021668/ea0276317-07_497k.htm | read |
| BOUT returns to 31 Dec 2025 | 5.79% a year since 12 Sep 2018, index 7.15%, S&P 500 14.37%; 2025: −6.83% against 17.88% | same | table read |
| O'Neil Fund 1969 | −36.5% | How to Keep What You Have (1972), full-text search at Open Library | snippet; second source beside Watkins 1973 (−37%) |
| Ledger of the managed account | Korvette 30 shares short 28 Sep 1962 at 35.13, covered 24 Oct at 21.88, profit $385.94; Chrysler 10 shares 30 Oct at 59, 15 on 1 Nov | How to Make Money in Stocks, 1988 and 2002 editions | snippets of two copies |
| "no sustained uptrend has ever begun without a follow-through day" | | Galgani 2013, Open Library snippet, https://archive.org/details/howtomakemoneyin0000galg | snippet |
| Same claim quoted by a critic; the bar was 1%, then 2%, then 1.7%; claims of 70 to 80% success | | Hanna, 14 and 17 January 2008, https://quantifiableedges.blogspot.com/2008/01/follow-through-days-pt-2-does-every.html | read |
| A distribution day is a fall of more than 0.2% on rising volume; five or six "over a relatively short period" | | Investor's Business Daily, 13 Dec 2012, https://sg.finance.yahoo.com/news/avoid-losses-stocks-learn-spot-221000901.html | read; closes an open point of the first edition |
| August 2026: the newspaper's advised exposure went from 0-20% to 40-60% on a follow-through day on 4 Aug | | DePorre, TheStreet Pro, 5 Aug 2026, https://pro.thestreet.com/market-commentary/bulls-got-a-green-light-but-heres-why-they-shouldnt-floor-it | read through a fetch tool |

| Market switch of the newspaper's own index (breakout fund), September 2018 | half in Treasury bills on: margin debt up more than 55% in a year; S&P 500 more than tripled in 5 years; 5-week average under 50-week average; falling performance over 89 weeks. Back in on: a 50% fall, price above the 6-month average, or 10-week against 50-week average | 485BPOS, 11 Sep 2018, "Index Information", https://www.sec.gov/Archives/edgar/data/1415726/000143774918016835/inetfs20180909_485bpos.htm | read; the same four signs in the IBD 50 fund's 497K of 27 Feb 2023; no longer in the breakout fund's 497K of 28 Feb 2024 |
| US small caps (bottom decile) in 1967 | +115.87%; S&P 500 with dividends 1967-70: 23.80, 10.81, −8.24, 3.56 = +30.4% | Damodaran, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html | read |
| IBD 50 fund and breakout fund against SPY to 24 Dec 2026 | FFTY $12,505, SPY $42,953 (1.93% / 13.25% a year from 9 Apr 2015); BOUT $16,039, SPY $28,913 (5.87% / 13.68% from 13 Sep 2018) | `funds.js`, Yahoo adjusted closes | the script gives 3.70% and 5.89% to end 2025; the prospectuses 3.72% and 5.79% |

## Original calculations

1. **Follow-through days** (`ftd.js`, `ftd-base.js`, `ftd-win.js`). Falls of 10% from the high; signal from day 4, gain of at least 1.25% on more volume than the day before; held = closes +10% before an intraday low under the
   attempt's low. S&P 500 1950-2026: 41 falls (one open), 82 signals, 40 held, 41 failed, 1 open (18 Dec 2026); none of 40 completed falls without a signal; first signal right in 19 of 40. Any day with the same distances: 54.3%.
   Nasdaq from Oct 1984: 39 of 77, any day 59.3%, one fall without a signal. Median loss of a failed signal 5.8%, median 8 sessions after the low, 21% of the later rise gone. At 1 / 1.7 / 2%: 41 of 86, 34 of 67, 32 of 59; falls without a
   signal 0 / 5 / 8. Held at +15%: 31 of 74 (any day 48%); +20%: 28 of 71 (45%). A distribution day within 3 sessions: 22 of 55 held, without 57 of 103 (both indexes, found by looking).
2. **Distribution days** (`dist.js`). 0.2% fall, more volume, 25 sessions, dropped after a 5% rise. Alarm at 5 within 5% of a one-year high: S&P 500 171 alarms, −5% in 60 sessions 29% (ordinary day 26%), −10% 5% (6%); Nasdaq 83, 40% (38%), 14% (15%).
   At 6: S&P 26% and 8%; Nasdaq 44% and 23%. Count of 5 or more on 36% of all S&P days, on 9 of 58 days of a top.
3. **The switch** (`switch.js`), S&P 500 since 3 Jan 1989, price only, bills on cash: hold 27.0x (worst −57%); six days 9.2x (−39%), five 11.3x (−27%); above the 200-day line 16.2x (−23%). Index a year on days in / out: 9.1 / 9.0 (six), 11.5 / 7.1 (five).
   From 1951: hold 358x, five days 248x, 200-day 586x.
4. **Breakouts** (`breakouts.js scan`, `analyse.js`, `analyse2.js`). All US common shares and ADRs, 2016-2026, delisted included; above $10 and $20m a day. Cups with handle on 1.4x volume: 1,450 judged (1,453 found), 26.1% at +20% first, 63.0% at −8% first;
   ordinary days 40,248: 26.3% and 61.4%. Difference −0.2 points, 90% range −2.7 to +2.2 (three-month blocks). Average per trade after 0.2%: +0.57% and +0.76%.
5. **Stops**: average for cups at 3, 5, 8, 10, 15, 20%, none: 0.05, 0.33, 0.57, 0.68, 0.63, 0.96, 1.57; worst twentieth −8.9% with 8%, −35.0% without. 784 cups stopped within 60 sessions stood on average 7.9% under the purchase price 60 sessions after it.
6. **Market state** on 3,732 breakouts of both shapes: his switch on S&P 27.2 / 25.1, on Nasdaq 25.7 / 27.0; Nasdaq 50-day 26.9 / 22.6; 200-day 26.9 / 17.7 (90% range of the gap 0.5 to 15.3 points; 158 of 310 cases below it are from 2022).
7. **Recent breakouts as a gauge** (`feedback.js`): 16,293 orders at the pivot; after the fifth of days with the fewest recent successes the next one worked in 25.9%, after the fifth with the most in 26.4%.
8. **Added in review** (`review-ftd.js`, `review-breakouts.js`, `review-filters.js`, `review-index.js`).
   - Follow-through day: 40 of 81 = 49%, 90% range 40 to 58%. Six definitions of failure, four sizes, two indexes: above the ordinary day in 4 of 48, by 7 points at most.
   - Without 2022 the 200-day gap is gone: Nasdaq 27.0 / 25.7, S&P 500 26.7 / 32.2 (all years 26.9 / 17.7 and 26.5 / 21.4).
   - One unit a week over that week's breakouts, booked at purchase: sum and worst stretch, none +25.5 / -44.3 (Oct 2021 to Mar 2023), his rules S&P +25.8 / -16.9, Nasdaq -7.2 / -33.9, 50-day S&P +31.2 / -30.3, Nasdaq +28.8 / -31.0, 200-day S&P +49.2 / -25.0, Nasdaq +61.3 / -18.3. Without 2022 worst: 18.1, 10.0, 18.6, 17.8, 19.3, 17.9, 17.1. The same filter shifted to other dates did as well: 10%, 48%, 7%, 14%, 5%, 3% (cups only 43, 50, 17, 15, 7, 5%).
   - Losses cluster: 5 cups in a row stopped 17.5% (independent 10.0%), 10 in a row 6.6% (1.0%); all 20 cups bought 29 June to 2 August 2023 were stopped.
   - Stop: 8% against none, -0.3 to +2.3 points a trade (90%); 40 against 92 sessions held; 1.42% against 1.71% per 100 sessions.
   - Open gains of 5% or more when the S&P 500 closes under its 50-day line: 394 cups, next 20 sessions -1.3% against +0.05%, gap -6.2 to +0.7.
   - All rules together (cup, volume, strongest fifth, his switch on the S&P 500): 161 cups, 28.6%; ordinary days with the last two conditions 28.9% of 4,377.
   - AAII's paper screen on his criteria: 19.2% a year in price, 1998 to mid-2023, S&P 500 5.7%; no costs mentioned, no share passed on 12 June 2023 (AAII Journal, read 26 Dec 2026).

Limits: no earnings data; shapes by code; entry at the close; 241 splits recognised from the price jump alone; ordinary days overlap; one reading of a rule that the newspaper applies with judgement.

## Changed

- "The parts no outside body has measured": a public fund has followed breakouts since September 2018; the first edition missed it. It has trailed the index by 7.8 points a year.
- The first edition said the IBD 50 fund's one defensive feature was cash when fewer than 50 shares qualify. Until 2023 its index also had a market switch to 50% Treasury bills.
- The rough count of 27 later leaders (42% winners) suffered from hindsight in the choice of names: on all shares the figure is 29%.
- The 0.2% limit for a distribution day is confirmed from the newspaper. New USA now rests on its audited report instead of an obituary. The 1969 loss of the O'Neil Fund has a second source.
- 1967 is put beside the small-cap return of that year. The signal of 2 December 2008 is shown as a case where the definition of success decides.
- "The count complete four sessions before the high" in October 2007 was true and is now set against all other counts.

## Still open

- Any statement of O'Neil's own account; the O'Neil Fund's shareholder reports 1966-75 (only yearly figures in two books, 1970 in one).
- The newspaper's own dated list of follow-through days, and the size of the day it uses now. Whether it called 18 December 2026 one was not found.
- A test with earnings growth as a filter (point-in-time earnings are not in the archive).
- Why and exactly when in 2023 the funds' market switch was dropped.
- Book wording seen as search snippets only.

## Glossary

- follow-through: a strong rise of an index on growing volume, at least four days after a low, read as permission to buy again.
- base: a stretch of weeks in which a share rests after a rise, before its next move.
- distribution-day: a day on which an index falls on more volume than the day before, read as selling by large holders.
