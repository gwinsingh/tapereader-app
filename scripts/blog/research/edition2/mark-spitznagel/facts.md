# Mark Spitznagel, second edition: facts and calculations

Work of 26 December 2026. First edition's fact sheet: `research/trader-styles/mark-spitznagel.facts.md`. "Opened" = read at the address given on 26 Dec 2026.

## New primary sources
| Claim | Number | Date | Source | How checked |
|---|---|---|---|---|
| Brown asks how "left-tail investments" perform; Meng: they should do well, most "performing as anticipated" | | 18 Mar 2020 | https://www.calpers.ca.gov/docs/board-agendas/202003/full/transcript-boa_a.pdf (lines 1074-1092 of the text version; "TELECONFERENCE MEETING" on the cover) | Opened, pdftotext |
| Explicit option hedges expected to cost 3-5% of protected notional a year; cost 7 bps of the fund in FY 2018-19; risk segments mitigated > $11bn (21 Feb to 23 Mar 2020); would decide the same again and short equities instead; added Aug 2017 as an experiment; explains his March answer | 3-5%, 7 bps, $11bn | 20 Apr 2020 | https://www.calpers.ca.gov/docs/board-agendas/202004/invest/transcript-ic_a.pdf (transcript pages 14-23, 94-95) | Opened, pdftotext |
| His example: 97% S&P, 3% insurance, +900% in years of -15% or worse, -100% else; +0.67 points a year over 20 years to 2016 | +0.67 | Oct 2017 | web.archive.org/web/20190511134515 UniversaResearch_SafeHavenPart1_RiskMitigation.pdf | Opened; recomputed 0.65 |
| 100 years to 2016: "tenbagger", +1.01 points (average of rolling five-year results); 9% of annual data in the crash bucket | 1.01, 9% | 2017 | web.archive.org/web/20190510215250 …Part2_NotAllRisk.pdf | Opened |
| About an "eightbagger" needed over 100 years; cushion "very likely" insufficient for a naive replicator | 8 to 1 | 2017-18 | web.archive.org/web/20190511142119 …Part3_Tenbaggers.pdf | Opened |
| Volatility tax, -50% then +100% = 25% average, 0% compound | | Feb 2018 | web.archive.org/web/20180209063006 …Part4_VolatilityTax.pdf | Opened |
| Printed simple rule: each month third-month one-delta S&P puts (30-35% below, 11-12 weeks), sized to break even in a month of -20%; about 7 points a year ahead of the S&P, Jan 2004 to Jun 2014, own backtest with "actual option prices" | ~7 points | Jan 2015 | web.archive.org/web/20150906054951 Universa_SpitznagelResearch_201501.pdf | Opened |
| Trend-following funds: adding them to the S&P 2000-2022 "a wash"; up to 250 bp a year drag in the 2010s at 20% | | Nov 2022 | https://www.universa.net/UniversaResearch_CTAs_202211.pdf | Opened |
| Three new funds, $0 sold, minimum $100,000 | | 21 May 2026 | SEC Form D, CIK 2136236, 2136238, 2136279 | Opened (2136238 in full, dates of the others) |

Letters of the firm to its clients are used only as far as the press reported them (rule of the review, 26 Dec 2026). Do not cite, link or paraphrase a client letter itself.

## New secondary
- Letter of January 2023 via Bloomberg in Fortune (30 Jan 2023, opened): 402% on capital if the index falls 10% in a month, 10,251% if 30%; 2% allocation = 10.4% a year over five years; 2022 "wasn't much of a favorable year". https://fortune.com/2023/01/30/black-swan-investment-manager-mark-spitznagel-debt-time-bomb-great-depression/
- Institutional Investor, 14 Apr 2020 (opened): hired Aug 2017, Feb 2018 test, 90 days to unwind, 0.4% against -12.4%.
- Institutional Investor on Lagnado (opened): lead of 3.6 points = 47.9% more terminal wealth; this note computes 48.7% from the rounded rates.
- Harvey and others 2019 (opened, Duke): long one-month at-the-money puts, -7.4% a year excess return, 1985-2018.
- Michael Edesess, "Empirical Support for Tail Risk Strategies", Advisor Perspectives, 13 Jul 2020: 11.0% against 11.5% and 7.9%. Page refuses automated reading; **search extracts only**, said so in the post.
- Brown, 29 May 2020 (opened again): 12.8%, five years, "computed on 10% of the 3.33%", 0.22% a month.

## Calculations (scripts and data in this folder)
Order: `prep.js <raw folder>`, `prototype.js`, `windows.js`, `traded.js`, `episodes.js`, `crashes.js`, `fairprice.js`, `misc.js`, `cover-data.js`; `make.js data/first-edition.md` writes the post from `template.md`.
Edit `template.md`, not the post, or edit the post and drop the template.
1. **The payout needed (main result).** 97/3, yearly, S&P 500 with dividends (Damodaran), 1928-2025: 7 crash years of 98 (1930, 1931, 1937, 1974, 2002, 2008, 2022). At $10 back: 9.56% against 10.02% a year, wealth 0.66 of the index. Draws level at $11.96 back (= profit of 10.96 times). Months of start: $9.5 to $13.6, median 11.2. 1950-2025: $18.7. 1997-2016: $8.1. 2008-2025: $7.3. Shares 1/2/3/5%: 10.4/11.1/12.0/13.9. Trigger 10%: 7.0; 20%: 14.1. "Pays back" includes the stake; his "+900%" is $10 back, his "eightbagger" $9.
2. **30-year windows:** $10: 7 of 69 ahead; $12: 8; $15: 24. No crash year in 30 at 7/98: 10.8%.
3. **Base of the 3,612%:** 0.4% = 0.9667 x (-12.35%) + h, h = 12.3 points, / 36.12 = 0.342% of the portfolio; with weights drifted since 1 January 0.314%.
4. **Real option prices,** Jul 1986 to Nov 2026, month-end: index 11.05%, worst fall -50.9%; PPUT 7.86%, -38.9%; 80/20 bills 9.61%, -42.8%; 60/40 bills 8.09%, -33.6%; ten-month filter 8.82%, -24.0% (0.5% a switch to 2000, 0.1% after). VXTH from Apr 2006: 9.54% against 10.84%. TAIL from May 2017: -7.08%.
5. **Falls, points saved (PPUT / filter):** 1987 12.7/8.5; 1990 2.2/7.7; 1998 6.8/0.0; 2000-02 10.4/41.3; 2007-09 13.7/51.6; 2011 7.7/8.6; 2018 5.1/-1.6; 2020 22.0/21.0; 2022 2.8/8.5; 2025 8.0/10.2; 2026 (6 Oct-15 Dec) 0.9/5.8.
6. **Since Nov 1928:** index 10.01%, -83%; filter 8.85% (9.88% without costs), -48%; 80% 8.94%, -75%.
7. **Far puts to the last day:** 25% below, three months, monthly since 1928: paid in 1.1% of cases, 0.29% of the index a year (0.05% since 1950).
8. **Nights of SPY** since 1993: 8,534; opening -2% or worse 84 (22 with the evening close above the 200-day average); -5% or worse 7, all below it.
9. **The lead to March 2020:** (1.115/1.079)^(145/12) = 1.487; March alone 1.145, 34% of it in logs; without March 2.2 points a year. Index checks: 7.92% to Mar 2020, 9.61% to Dec 2022, 9.42% for 2018-22.
10. **Tried and dropped:** `proxy.js`, the 2015 rule with model prices. After mid-2014: +1.1, -5.6, -14 points a year at allowances of 0.4, 0.5, 0.6 volatility points per 1%; some runs break down. No result is reported.

11. **How far the results move** (`vary.js`, added in review). The $11.96: leaving out one crash year at a time gives $13.95 to $14.88; a second 1931 gives $10.01, a second 2022 $10.50; 2,000 random draws of 98 years give $6.3 (5th percentile), $12.2 (middle), $38.8 (95th). Since 1986: 60% shares against PPUT, growth and worst month-end fall, from 1988 8.23/-33.6 against 7.89/-38.9, from 1990 7.76 against 7.51, from 2000 5.90 against 5.83 (same falls); from Apr 2009 60% lags (9.95 against 11.37) and 80% leads (12.74/-19.2 against 11.37/-20.8). Filter of 6, 8, 10, 12 months: 7.73, 8.65, 8.82, 9.77. Filter traded a day after the signal, from 1988: 9.40 against 9.58.
12. **PPUT**: base date 30 Jun 1986, launch date 3 Aug 2015, values before launch back-tested by Cboe (methodology PDF, opened in review).

## Changed
- First edition: "rules are not public", method too vague to test. Wrong in part: the firm published an example (2017) and a simple rule (2015). The first is now tested; grade M3 added for the second.
- First edition had nothing for 2022; partly closed from the press report of the January 2023 letter.
- CalPERS cost: press 4 bps / $140m; Meng in the transcript 7 bps. Both given, not reconciled.
- "+4,144% on the capital" now tied to an estimated sum of about a third of 1% of the portfolio.
- Dropped from the open text: August 2015 and VIX charts, the 2022 chart, the yearly bars of the modelled rule (model assumption drove them; real PPUT data replaces them).
- Forecast table and index figures moved to 24 December 2026.

## Still open
- Yearly results of Universa for 2020 to 2025, and anything for October to December 2026: not found in public.
- The capital base behind the 402% and 10,251% of January 2023: the press report does not state it.
- The 2015 rule after 2014 with real quotes (needs paid option data).
- Whether the dice payoffs equal the book's (later chapters not opened).
- Letters of April 2020 and January 2023 themselves; Bloomberg 8 Apr 2020 (paywall); Empirica's yearly results; the 105.2% (plain or compound average).
- Puck, 20 Sep 2026, on Spitznagel: refuses automated reading, not used.

## Glossary
