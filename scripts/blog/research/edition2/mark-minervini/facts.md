# Mark Minervini, edition 2: fact sheet

Study date 26 December 2026. The first edition's sheet (`research/trader-styles/mark-minervini.facts.md`) stays valid unless `## Changed` says otherwise.
Labels as there: [ORG] organiser, [SEEN] journalist saw documents, [SELF] his own statement, [3P] third party, [CALC] computed here.

## Test plan, written before any result was seen (26 Dec 2026, 12:05)

The first edition (29 Nov 2026) published this hypothesis: "Breakouts from bases in which the last pullback is less than half as deep as the one
before, and volume over the last ten sessions is below its 50-day average, reach +2R before -1R more often than breakouts from other bases."

- **Data**: raw daily bars of every US-listed common stock and ADR, delisted ones included, 3 Dec 2015 to 24 Dec 2026 (consolidated tape, via Alpaca); splits applied; renamed companies joined; dividends ignored.
- **Universe on a day**: at least 252 bars of history, close >= $12 (he never bought under $12: Schwager p. 171), 50-day mean dollar volume >= $20m.
- **Template** (2013 book version, ch. 5): close > 50-, 150-, 200-day mean; 50 > 150 > 200; 200-day mean above its value 22 sessions earlier; close >= 1.30 x 52-week low; close >= 0.75 x 52-week high; strength rank >= 70. Rank = percentile inside the universe of (2 x 63-day + 126 + 189 + 252-day price ratio), the public approximation of the newspaper's rank.
- **Base**: with data to the evening before. H0 = highest high of the last 130 sessions, at least 15 sessions old. L1 = lowest low since; H1 = highest high after L1; L2 = lowest low after H1; and so on. A pullback counts when at least 3% deep and at least 3 bars long. Pivot = high that began the last counted pullback.
- **Entry**: next session trades above the pivot; fill at max(open, pivot) + 0.1%. Skipped if the open is more than 5% above the pivot (chased). Template must pass the evening before.
- **Contracting base**: at least two pullbacks, last/previous depth <= 0.5, mean volume of the last 10 sessions < 50-day mean. All other bases = "other".
- **Outcome 1**: stop 5% under entry (his average loss), target +10% (2R), daily bars, stop first when both are touched in one bar, gaps filled at the open, at most 120 sessions (then closed at the close).
- **Controls**: any template stock bought at the open of a random day; any universe stock bought at the open of a random day.
- **Uncertainty**: bootstrap by calendar month.
- **Exits** (same entries): grid of partial fraction, partial target, break-even trigger, trailing exit.
- **Size after results**: does the average R of the last N closed trades say anything about the next?
- Any change made after seeing results is listed under "Deviations".

## New primary sources (none used in the first edition)

| # | Claim | Source | How checked |
|---|---|---|---|
| 1 | SEC order of 31 July 1998 against Prime Advisors, Norman Zadeh (organiser of the contest) and Jeffrey Goodstein. Consent, "without admitting or denying". Subject: unregistered partnership interests, an unregistered investment company, missing ledgers. Zadeh "administered two nationwide investment contests" from 1983 to at least 1994; callers who asked about the contests were solicited for the partnerships. Censure, cease and desist, civil penalties $165,000 (Zadeh), $137,500 (firm), $27,500 (Goodstein). **No finding that contest results were false** | https://www.sec.gov/files/litigation/admin/337560.txt (Release 33-7560) | order opened and read |
| 2 | He entered in 1996; the contest was effectively shut down that year when the SEC opened its investigation | Institutional Investor, "The Poker-Playing Adult-Magazine Mogul..." https://www.institutionalinvestor.com/article/2bsx4uymhyuk16gkbnk00/culture/the-poker-playing-adult-magazine-mogul-behind-one-of-the-biggest-trading-competitions-is-back | page opened. Confirms his own 2013 account from a second source |
| 3 | The organiser's full archive, 89 pages, 2019 to November 2026, parsed | https://financial-competitions.com/previousstandings | script; see calculation C |
| 4 | Forecast reported 5 Nov 2026 (New York time), the day the S&P 500 fell 4.4%: S&P 500 ETF 10-15% under its high, 20% at worst; Nasdaq 20-25%; one to two weeks more | https://www.tokenpost.com/news/investing/49728 ; second report (Russian) https://ru.beincrypto.com/nasdaq-ten-1987-goda/ | read through a page reader; his original post not opened |
| 5 | "Does Trend-Following Still Work on Stocks?" (Zarattini, Pagani, Wilcox, 2025): buying all-time highs, trailing exit, US stocks 1950-2024: under 7% of trades make the bulk of the profit | https://concretumgroup.com/does-trend-following-still-work-on-stocks/ | authors' summary opened, paper itself not |

What followed the November forecast [CALC, Yahoo closes]: S&P 500 7,818.93 (6 Oct) to 6,893.46 (15 Dec): -11.8%; first low 6,910.39 on 20 Nov, 11 sessions after the forecast: -11.6%. Nasdaq Composite 27,599.79 to 22,617.73 (20 Nov): -18.1%; Nasdaq 100 ETF -19.9%. S&P 500 on 24 Dec: 7,430.93.

Also primary: Netflix 8-Ks of 22 Oct 2009 and 27 Jan 2010 (item 2.02, results), EDGAR listing opened: both jumps on the replay followed results published the evening before. https://www.sec.gov/Archives/edgar/data/1065280/000119312510014259/

## Checked again at the source (26 Dec 2026)

- +334.8%, 338 entrants, runner-up +100.4%: organiser, final standings 2021. Division record passed by Law Wai-Sum, +353.9%, final standings 2024.
- Ten month-end figures of 2021: organiser's archive. Prices $5,988 / $2,097 / $999: minervini.com/pricing. Workshop "sold out": mtp.minervini.com.
- Netflix prices: Yahoo daily bars (factor 70). Low after 25 Jan 2010 never under $48.52 to July 2015.

## Calculations (scripts 0 to 15 in this folder; run in number order, MMDATA = work folder; outputs in data/)

Data: 3,779 companies ever in the universe, 1,150 no longer traded at the end. 143 renames joined. Splits: archive files, Yahoo, and a rule for delisted names (2-splits.js).
Prices only, no dividends. Largest single results looked at by hand (Lumentum $98 to $861, Ciena $87 to $490: confirmed on Yahoo).

A. **Share passing the template** (4, 12): mean 17.9%, median 19.1%, high 27.1% (14 Jan 2021). Under 2% four times: 24 Dec 2018 (14 of 1,354), 16 Mar 2020 (12 of 1,267), 17 Jun 2022 (18 of 1,522),
   8 Apr 2025 (28 of 1,588). S&P 500 252 sessions later +37.1, +66.1, +18.8, +36.8%. Back above 15%: 51, 62, 114, 30 sessions later, index 18.4, 42.6, 14.1, 19.2% above its low.
B. **What passers did next** (8): 63 sessions +3.29% against +2.29%; difference 1.00 point, t about 1.3 with overlap allowed for; ahead in 74 of 116 months.
C. **Winners** (7): 3,821 of 167,085 month-end cases rose 100% at some point within 126 sessions; 48.9% stood above a rising 200-day line at the start (all: 48.1%), 24.9% passed the template (all: 18.0%).
D. **Pattern test** (4, 5, 7): r5.txt, r7.txt. Tightening 31.5% of 6,028 reached 2R first, mean -0.056R [-0.124, 0.008]; others 32.2% of 14,192, -0.026R [-0.092, 0.043]. Random days: template stocks 33.1%, any stock 34.6%.
   January to April 2021: 286 trades, 25%, -0.25R.
E. **Exits** (6, 11): r6-*.txt, r11.txt. 5,457 trades (tightening) and 18,538 (all), each with two readings of the entry day.
F. **Size after results** (10): r10.txt. **Order of trades** (11): worst fall 55% in real order, 33% shuffled.
G. **Contest archive** (13, 14): 2019-2025 entrants 96+124+338+326+352+451+579 = 2,266; 465 printed final results; no loss on any of 89 pages (about 5,400 results).

## Deviations from the plan

- Stop sweep, winners, exits by year, shuffled order and the market-wide log were added after the first look at the pattern result; none changes D.
- A weak random generator in the first run was replaced and everything was run again; one missed split (Brown-Forman, dot in the symbol) was fixed. Conclusions did not move.
- "Last pullback over 10% deep did worse" was noticed afterwards: called an idea in the text.

## Changed

- First edition: "No published test of the pattern was found" and a hypothesis. Now tested: no support.
- First edition offered progressive exposure as the answer to giving back gains, resting on the smooth 2021 curve. In simulation it works as a brake only.
- "Breaks record" (2021): the division record has since been beaten (2024).
- His 1996 entry and the stopped contest rested on his book alone; now confirmed by Institutional Investor, with the SEC order of 1998 read.
- The 99% claim is set beside a base rate.
- Dropped as weak: the S&P 500 signal chart of May 2025 (one sentence now), the six tiles, two arithmetic charts (now tables).

## Still open

- 1997 percentage, division and field from any source but his own. Newspapers of 1997 not found online.
- The organiser's calculation of 334.8% against the balances seen by Business Insider.
- The 2017 book in the original. The original post behind the forecast of 5 November 2026.
- Order of events inside the entry day (minute bars would settle stops of 2% to 3%).
- 2000-2002 and 2007-2009 are outside the data.

## Glossary

(no new words)
Work folder of the last run (raw pack, can be rebuilt with 1-pack.js in 5 minutes): (local folder)

## Added by the reviewer (26 Dec 2026)
H. **Partial, trade by trade** (17; r17.txt): 1,517 of 5,457 trades reached 2R. Half at 2R better in 62.0% by 0.92R, worse in the rest by 2.26R; medians 1.65R and 1.26R, means 2.35R and 2.64R. Between 61.6% and 63.7% in six variants.
I. **Looser pattern, repeated purchases, costs, stops** (16; r16.txt). **Netflix through the base reader, account marked daily** (18; r18.txt).
Scripts 16 to 18 use the work folder of steps 3 and 4.
