# Paul Tudor Jones, second edition: facts

Researched 26 December 2026. First-edition facts stay in `research/trader-styles/paul-tudor-jones.facts.md`. Scripts here: `fund.js` (167 monthly results and
their arithmetic), `fetch.js` (Yahoo closes to csv), `ma.js` and `more.js` (200-day rule and side sums), `analog.js`, `analog2.js` (look-alikes of 1987), `size.js`
(simulation of cutting size; shuffle test on the fund), `orb5r.js`, `orb5r-read.js` (five to one on opening range breakouts), `pack.js`, `make.js` (data for the
modules), `assemble.js`. Price inputs are downloads and are not kept: `fetch.js` rebuilds them; dividends and bill rates are `../warren-buffett/data/`.

## New primary sources

| Claim | Number | Source | How checked |
|---|---|---|---|
| Monthly returns of Tudor Fund For Employees L.P. (SEC file 033-33982, CIK 861895), July 1990 to May 2004 | 167 months; table in `fund.js` | 424B3 of 14 Jun 2002 (SAI-1), https://www.sec.gov/Archives/edgar/data/861895/000095013002004383/d424b3.txt ; 424B3 of 18 Jun 2004, https://www.sec.gov/Archives/edgar/data/861895/000119312504105259/d424b3.htm ; the 1990-96 columns also in the 1996 and 1997 prospectuses | typed from the tables; every printed yearly figure recomputed, largest gap 0.03 points (1995). May 2002 was an estimate (4.88%) in the 2002 table and is 4.88% in the 2004 one |
| Largest monthly loss −9.62% (July 1990); worst peak to valley −14.50% (1 May to 31 July 1992) | | the same tables | equal to my own sums (−14.48%) |
| The table is not audited; the yearly accounts are | | 424B3 of 10 Jul 1996, "PERFORMANCE", https://www.sec.gov/Archives/edgar/data/861895/0000950130-96-002523.txt | read |
| Jones "has been the sole manager of the Partnership's assets since its inception" | | 424B3 of June 2004, risk factors | read; the 1996 text says other employee traders "may make trading decisions with respect to a portion" |
| Fees 2% of assets, 12% of profits, "approximately one-half of the rates that it normally charges other customers for a comparable trading program" | | 424B3 of June 2004 | read |
| Net assets $11.7m (1996), $69.5m (June 2004) | | the tables | read |
| Risk unit, 1% normal daily exposure (0.25% to 6%), adds only when the preceding position is profitable, stop at the entry of the first position, most profits at a set objective, trades of one to five days, commissions about 5% of customers' assets a year, 20-50% of assets as margin, up to 90% of customer portfolios in three sectors in 1987 | | 424B3 of July 1996, "Description of … Trading Methods" and following | read in full. The 1997 and later prospectuses drop the risk unit and the 1% limit and keep adds, stop at entry, one to five days (checked in the 1998, 2000, 2002 and 2004 files) |
| Duty to report ended | 14 Mar 2005, 169 holders | Form 15, https://www.sec.gov/Archives/edgar/data/861895/000094787105000626/f15-15d_031105.txt | read |
| Brady Report: "small number of aggressive trading-oriented institutions" sold ahead of the insurers; by Friday's close models called for at least $12bn of sales, under $4bn done; insurers sold $530m, $965m and $2.1bn on 14, 15 and 16 Oct | | Report of the Presidential Task Force on Market Mechanisms, January 1988, https://pages.nes.ru/aobizhaeva/BradyReport_1988_on_market_crash.pdf (copy; the SEC Historical Society's own link answered 404) | read the text layer, chapters on 14 to 19 October. No firm is named |
| Fed statement at 8:41 on 20 October; causes of the fall of 14 October | | Carlson, Federal Reserve FEDS 2007-13, https://www.federalreserve.gov/pubs/feds/2007/200713/200713pap.pdf | read section 2 |
| Podcast, 28 Apr 2026: BVI's correlation with the S&P 500 is −0.12 over 40 years; "maybe the worst macro call in my life" was expecting a depression after the crash of 1987, from the parallel with 1929, and that expectation started Robin Hood; 1987 was "100% portfolio insurance"; Tullis at lunch after the limit-down day; Bitcoin 2020 "a knockout" | | Invest Like the Best, EP.470, machine transcript, https://podscripts.co/podcasts/invest-like-the-best-with-patrick-oshaughnessy/paul-tudor-jones-lessons-from-50-years-in-markets-invest-like-the-best-ep470 | transcript read; audio not heard |
| Speech, 2010 (CME Global Financial Leadership Conference): he wrote about the danger from portfolio insurers one month before the crash; price limits would have halved the fall | | https://aletteraday.substack.com/p/letter-60-paul-tudor-jones-2010 (transcript by a third party) | read. He says the December future fell 34% in one day; other sources give about 29%, so that number is not used |
| CNBC Squawk Box, 13 Oct 2026: 2027 "really, really challenging"; expects to "be short the whole year" | | CEOWORLD, 24 Oct 2026, https://ceoworld.biz/2026/10/24/billionaire-paul-tudor-jones-warns-a-flood-of-new-shares-could-hit-stocks-in-2027/ | read through the fetch tool; the broadcast was not seen. S&P 500: 7,805.45 on 13 Oct, 7,430.93 on 24 Dec 2026 (−4.8%) |

## Calculations

1. **The fund** (`fund.js`): $1 → $12.70, 20.0% a year; 104 gains, 63 losses; averages +4.15% and −2.53%; worst −9.62%, second worst −8.01%; deepest fall −14.5%; 150 of 156
   twelve-month spells positive, worst −7.1%; without the ten best months 10.6% a year. Correlation with the S&P 500 (prices) −0.34. Ten worst index months: index −8.84% on average,
   fund +5.87%, one loss (July 2002, −2.26%). S&P 500 with dividends over the same time: 10.85% a year, $4.19, deepest fall −47.4%.
2. **After a loss** (`size.js`): mean size of the next month 2.67% after a loss (62), 3.99% after a gain (104). Shuffle test, 20,000 runs: 0.3% as low; standard deviation 3.55 against 4.77, 1.9%.
3. **200-day rule** (`ma.js`): S&P 500 closes, 31 Dec 1928 to 24 Dec 2026, next-day execution, 0.1% a switch, Shiller dividends, bills. Rule 9.67% a year, $8,505; holding 9.87%, $10,126; worst fall −52.3%
   (April 1933) against −83.6%; 591 switches, 295 round trips, 215 bought back higher, 10 saved over 10%. Since 1950: 10.54 against 11.59, −22.5 against −55.2. Since 18 Nov 2014 (publication of
   Robbins's book): $2.44 against $4.43. Ahead in 33 of 98 years. Variants in the post's fold. Daily moves since 2000: mean size 0.60% above the line, 1.33% below. Since 1950, 17 of the 20 worst
   days and 20 of the 20 best came after a close under the line (28% of all days).
4. **1987** : first close under the average 15 Oct (298.08 against 298.60); next close 282.70; bought back at the close of 7 June 1988, 265.17 (−6.2%). From 30 June 1986 to the top the index rose 34.3%.
5. **Look-alikes** (`analog.js`, `analog2.js`): fit of 1929 on 1987, peak on peak, 0.907 (levels), 0.11 (daily changes). 1,720 of 14,457 windows ending before September 1986 fit as well (11.9%), in 15
   episodes more than 125 sessions apart. These include the 1929 year itself. Without it (`review-analog.js`, used on the page): 1,616 of 14,028 (11.5%, one in 8.7), 14 episodes; a fall of 10% within 60 sessions after 5.9% (all: 15.2%).
   With 1929 at its best alignment (20 Aug, 0.935): 614 windows, 12 episodes; without 1929 610 and 11. Best: 29 June 1955, 0.965, next 60 sessions +11.9%. After the 1,720: up in 67% (all: 59%).
   Forecast test, 921 month ends from 1950: direction right 58.0%, always "up" 65.5%, correlation 0.07.
6. **Cutting size** (`size.js`): table in the post's fold.
7. **Five to one on opening range breakouts** (`orb5r.js`): see below.

Run finished 26 Dec 2026, 13:39. 9,920 trades on 2,325 days, 5 Jan 2016 to 24 Dec 2026, no missing files (Alpaca one-minute bars; universe has delisted names). Full output: `orb5r-results.txt`.
Same number of triggers and same average (-0.080) as the separately written `../jesse-livermore/orb.js`; 22 trades re-read from raw bars by `review-orb.js`, 22 agree.

| Target | Reached | Before cost | After 0.1% each way | s.e. by day |
|---|---|---|---|---|
| 1R | 42.1% | 0.003 | -0.080 | 0.012 |
| 2R | 19.0% | 0.003 | -0.080 | 0.017 |
| 3R | 9.0% | 0.001 | -0.082 | 0.018 |
| 5R | 2.55% (253, 1 in 39) | 0.003 | -0.080 | 0.020 |
| none | | 0.003 | -0.080 | 0.021 |

With a 5R target 50.3% are stopped, 47.1% end at 15:55 at +0.81R on average. Median risk 3.0% of price. Half the cost: -0.038. Behind after 30 min (3,027): -0.356 sold, -0.362 held; ahead (4,539): +0.733, +0.768 (difference 0.034, s.e. 0.024).
First trade of the day after 3+ losses (593): -0.107, s.e. 0.059; all 2,325: -0.086. The one-in-six of a random walk needs unlimited time, so 2.6% is not compared with it on the page.

8. **200-day rule at older costs** (`review-check.js`, a second program that also reproduces the base case to the dollar): 0.5% a move to April 1975, 0.25% to March 2001, 0.1% since (assumptions): 8.31% a year, worst fall -55.6%. At 1% and 0.4%: 6.69%, -60.6%.

## Added by the reviewer: the SEC order of 1996

- Order, Release 34-37669, https://www.sec.gov/litigation/admin/3437669.txt : read. Four funds, 1,743,500 shares, 27 Dow stocks, 174 transactions on 15 and 16 March 1994; settled without admitting or denying; final judgment with an $800,000 civil penalty (D.D.C. 96 CV 02119). Respondent is the firm only; the text describes instructions by "the Chairman", unnamed, and wrong advice from a salesman. The 1996 prospectus of the staff fund says Jones was chairman and chief executive.
- Order vacating the cease-and-desist order, Release 34-56782, 13 November 2007, https://www.sec.gov/file/34-56782pdf : read. Unopposed request, after the rule was repealed on 3 July 2007.

## Glossary

correlation: How closely two series move together. 1 is a perfect match, 0 no link, −1 exact opposites.

## Changed

- The first edition said that no holding time, no risk per trade and no rule for adding to winners had been published. All three are in the 1996 prospectus of Tudor Fund For Employees.
- "The daily changes of five sessions correlate at 0.02": depends on where the five-day steps start (0.08 to 0.20 in other samplings). The new text uses daily changes, 0.11.
- The record: 14 yearly results from filings added; the first edition had none for 1991 to 1999, 2001 and 2003 and said that no audited or filed series existed in public.
- Bitcoin table: periods and multiples unchanged from the first edition.
- The 200-day evidence rested on 2022 and on 2000 to 2003 with prices only. It now runs from 1928 with dividends, cash interest, costs and next-day execution.
- The first edition left out his statement of 13 October 2026 on being short in 2027.
- The worked example of 2025 (two attempts at a turn, chosen with hindsight) is gone: it proved nothing that the opening-range count does not show better. The chart of bitcoin became a table.

## Still open

- Which fund made 125.9% in 1987 (inferred: Tudor BVI Global). Date, size and stop of the 1987 short sale: never published.
- Monthly results of the flagship: not public. The employees' fund ends in May 2004 here; its last quarterly report (September 2004) could not be downloaded.
- What Jones wrote a month before the crash (his 2010 statement): not found. The film "Trader": not viewed. Robbins's book and Mallaby's chapter 6: not opened.
- Full-year returns of the flagship for most years; nothing on 2026 was found.
- Put options on Japanese shares in 1990: still without a source and now left out.
