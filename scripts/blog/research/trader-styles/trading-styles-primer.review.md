# Review: Trading styles primer

Post `posts/2026-11-29-trading-styles-primer.md`, fact sheet `research/trader-styles/trading-styles-primer.facts.md`.
Reviewed 29 November 2026. Verdict: **ready to publish** after the corrections below (all applied).
After the edits: `chart.js --check --refetch` reports 11 price figures, 0 problems, every stored file matching a fresh
download; `build.js --check --only trading-styles-primer` passes (6,966 words, 20 figures, 11 of them price charts;
the only notes are the ten profile links that are plain text until those posts are published). Front matter matches
the task message; `draft: true` left in place. Web searches used: 1 of 3.

## (a) What was recomputed

Scripts were written in node and run from the session scratch folder (not kept in the repo).

**The 200-day rule on the S&P 500** (author's item 3). Downloaded `^GSPC` daily closes from the Yahoo chart endpoint
from 1948 (for the warm-up of the average) and separately listed them with `chart.js --bars ^GSPC 1950-01-03
2026-11-27` (19,349 bars). Own 200-day simple average, own state machine: an exit is the first close under the
average after a close above it, a return is the first close back above it, both at that close.

| Figure | Post | Recomputed |
|---|---|---|
| Completed exits and returns, 3 Jan 1950 to 27 Nov 2026 | 226 | 226 |
| Return at a higher close than the exit | 203 | 203 (23 lower, none equal) |
| Open exit at the end | 17 Nov 2026 | 17 Nov 2026, close 7,340.53 against 7,344.53 |
| Price return a year, holding and rule | 8.2%, 7.5% | 8.23%, 7.53% |
| Worst fall on closes, holding and rule | −57%, −28% | −56.8%, −28.3% |
| Days out of the market | 28% | 28.1% |
| Median return against the exit | (fact sheet) 1.08% | 1.08% |
| 2007: last exit and return | 27 Dec 2007 at 1,476.27; 1 Jun 2009 at 942.87; −36.1%; low −54.2% | same; no close above the average in between |
| 2015–16: exits, bought back higher | 10, 9 | 10, 9; eight exits from July to 31 Dec 2015; only 31 Dec 2015 bought back lower |
| 2015–16: index and rule | +8.8%, −2.4% | +8.74% and −2.45% from the last close of 2014; the post's figures were from the first close of 2015. **Corrected.** |

The same result with closes rounded to two decimals, so no exit depends on rounding. The text now says exactly what
was counted (see c).

**The two 5-minute Microsoft days** (author's item 1), from the stored bars.
4 Nov 2026: first bar high 548.00, low 542.34, R 5.66 (1.03% of the entry). 1R = 553.66, first reached in the 09:55
bar (high 553.71). 2R = 559.32, never reached; high of the day 559.15 at 15:20, short by 0.17. No bar after the
first trades at or under 542.34. Last close 556.03 = +1.419R. 20 Nov 2026: first bar high 494.40, low 490.88, R 3.52.
1R = 497.92 reached in the 09:35 bar (high 498.36); 2R = 501.44 first reached in the 09:50 bar (high 501.99); 3R =
504.96 never reached; high of the day 503.80 at 10:00 = 2.670R; first bar back through the range low is 11:30 (low
490.14); last close 485.01. So 1.4R, 2.7R, "2R made 2R" and "−1R" all stand. The five typed levels were replaced by
expressions on the opening bar and resolve to the same five values.

**Nvidia trailing chart.** R = 522.53 − 494.79 = 27.74. High 974.00 = +16.28R; exit under the 20-day average at
859.05 = +12.13R; exit under the 50-day average at 762.00 = +8.63R, 21.8% under the high. 16.3R, 12.1R, 8.6R and 22%
stand.

**Other chart numbers.** Nvidia base depth 502.66 to 392.30 = 21.96%; Amazon gap loss (3,675.74 − 3,347.95) ÷ 146.74
= 2.23R; position sizes 36 shares ($18,811, 18.8%) and 176 shares ($96,448, 96.4%), ratio 5.13; relative strength of
Nvidia against the index 106.1, 95.7, 109.1, 102.9, 107.9 and a new high of 109.9 on 9 Jan 2024. All as in the post.

**Arithmetic of Part 2.** Expectancy table (25 cells) and break-even rates; 0.40R and −0.04R examples; streaks
(7.8%, 0.6%; runs of 8+ and 10+ losses in 250 trades by exact recursion, cross-checked by simulation: 99.4, 82.5,
38.4, 9.2, 1.1 and 89.7, 45.2, 11.2, 1.5, 0.1); drawdowns after 10 and 20 losses and the gains to recover; costs in R
(0.9, 4.7, 9.4, 23.5, 47.0% of R; break-even 41.2% and 49.0%; 0.34R, 0.12R, −0.12R); Kelly 25% and −94.4%; pyramiding
and averaging-down examples; the partial-exit bars; PutWrite 1,835% over 32.5 years = 9.5% a year. All correct.
Two wordings changed: "halves every drawdown" is only roughly true (9.6% against 18.3%), and "far below Kelly for any
method with a real edge" is false for a thin edge (Kelly is 1% at a 34% win rate and 2-to-1).

**Chart marks against bars** (author's item 7; `--check` output plus `--bars` listings for every "first close" claim).
Confirmed: Microsoft 2021 first close under the 20-day average after 16 Nov is 26 Nov; first close under the 200-day
is 25 Jan 2022; the 50-day crosses under the 200-day on 15 Mar 2022. Nvidia: no close above the pivot before 8 Jan
2024; 1.6 times volume; first close under the 20-day since entry is 4 Apr 2024, under the 50-day 19 Apr 2024; 23 May
2024 is a new closing high. Apple: gap down on 3 Dec 2019 (open under the prior low), open of 4 Dec above the prior
high, first close under the 20-day since entry is 31 Jan 2020. Amazon: no close above 3,554 before 6 Jul 2021; first
low under 3,529 is 19 Jul, the ninth session. Meta: first low under 180.16 is 9 Feb 2023, the fifth session; lowest
low of the dip 24 Feb. Microsoft 2026: 551.15 is the highest high before 4 Nov; 19 Nov close under the 9-, 20- and
50-day averages. S&P 500 marks as in the table above. Two marks were reworded (see c).

## (b) Sources fetched

| Source | Supports the claim? |
|---|---|
| SEC EDGAR, 8-K item 2.02 filings (submissions data and the six documents) | Yes. Results filed after the close on 23 Aug 2023 and 22 May 2024 (Nvidia), 29 Apr and 29 Jul 2021 (Amazon), 1 Feb and 26 Apr 2023 (Meta). Every "day after earnings" mark is right (author's item 2). |
| Zarattini, Barbon and Aziz 2024, paper PDF | Yes: over 7,000 shares, 2016–2023, rules, 29% / 3.2% / 198%, 1,637% / 41.6% / drawdown 12%, −0.02R and 0.08R, $0.0035 commission, the word slippage does not occur. Affiliations on the title page as stated. (41.6% is the paper's figure; 1,637% over eight years compounds to 42.9%.) |
| Zarattini, Aziz and Barbon 2024/2025, paper PDF | Yes for 19.6%, 2007 to early 2024, $0.001 slippage. It is an intraday momentum rule on SPY, not an opening range test: wording made exact. |
| concretumgroup.com, peakcapitaltrading.com, bearbulltraders.com/about | Yes (author's item 5). Concretum: research, software for traders, trading of proprietary accounts. Peak Capital: "a proprietary trading firm based in Vancouver", Aziz listed as managing partner. Bear Bull Traders: day-trading education, Aziz named as founder. Wording now follows these pages and links them. |
| Sullivan, Timmermann and White, LSE FMG discussion paper 303 (1998) | Confirms the out-of-sample result and adds that the in-sample result survived the correction (author's item 4). Text rewritten; "not verified" removed; journal text still not opened. |
| Han, Zhou and Zhu, abstract registered with Crossref | Gives −49.79% to −11.36% for January 1926 to December 2013, not −11.34% for 1926–2011 (an earlier version). **Corrected.** |
| Fink 2020, University of Graz working paper (review of the earnings drift) | Gives the Bernard and Thomas size: about 2% each way over 60 trading days, about 4% between the extreme tenths. Added with the source; the 1989 paper is still unopened and the post says so. |
| ideas.repec.org abstracts: Jegadeesh and Titman 1993 and 2001; Moskowitz, Ooi and Pedersen; Daniel and Moskowitz; Brock and others; Kaminski and Lo; Holmberg and others; Lundström; Barber and others 2014 and 2009; Chague and others; Jordan and Diltz; Barber and Odean; Coval and Shumway; Novy-Marx and Velikov | Yes, each as stated (58 instruments; 37.9 and 28.9 basis points; 3.8 points; 97% and 0.4%; 324 traders, 64.2%, above $8,000 gross, about −$750 net; 66,465 households, 11.4% and 17.9%; 3% a week; 150 basis points). The 12.01% and 1965–1989 of Jegadeesh and Titman are not in the abstract; taken from the fact sheet's reading of the paper. |
| Moskowitz, Ooi and Pedersen, paper title page | Ooi and Pedersen are at AQR. The post disclosed this only for the 2017 paper: added. |
| Hurst, Ooi and Pedersen 2017, paper PDF | Yes: 67 markets, 1880–2016, positive in each decade, gross and net of costs and fees, the 1987 caveat. |
| Szakmary, Shen and Sharma 2010, abstract and OpenAlex record | Added by the reviewer as the independent, after-cost test that the M1 grade for trend following needs. |
| George and Hwang 2004, Crossref abstract | Yes. |
| NASAA report 1999, PDF | Yes: 4,093 trades in 26 accounts, 70% lost. |
| SEC, "Day Trading: Your Dollars at Risk" | Yes: the quoted nine words are there; dated April 2005. |
| Cboe summary of Bondarenko, 29 May 2019 | Yes: 19.3% and 15.1%, 1,835%, 9.95% and 14.93%. |
| Ilmanen and others 2021, PDF | Yes: 1985 to March 2020, about −2% and −8% a year, index created in 2015. |
| AAII article | Yes for 19.2%, 5.7%, 12.2%, 15.4% and no passing share on 12 June 2023. The page is dated July 2023, not June. **Corrected.** |
| Lutey and Rayome 2022, journal page | Yes. |
| AQR page for Frazzini, Israel and Moskowitz | Yes. |
| Van Tharp Institute concept page | Yes for the definition of R and expectancy. |
| Kelly 1956, PDF | Opens; ten pages; as described. |

## (c) Changes made

Post:

1. Figures 8 and 10: the typed levels 553.66, 559.32, 497.92, 501.44, 504.96 → expressions on the opening bar
   (`h@D 09:30 + n * (h@D 09:30 - l@D 09:30)`), each label now printing its price. Notes: "$5.66", "17 cents" and
   "$3.52" → `{=…}` expressions (the miss now prints as $0.17). Figure 13 note: "$27.74" → `{=c@2024-01-08 - l@2024-01-08}`.
2. Figure 1, mark of 4 Jan 2022: added that this was the second fall under the 50-day average (three closes under it
   on 16, 17 and 20 Dec 2021).
3. Figure 4, mark of 3 Dec 2019: "under the rising 20-day average" → the average had been rising for weeks (it
   ticked down that day), and the close was also under it.
4. Figure 15 note: "rose 8.8% … lost 2.4%" → from the last close of 2014 to the last close of 2016, 8.7% and 2.5%.
5. The 200-day paragraph and tiles: now define exit, return, the window, trades at the close, 226 completed, the
   227th open, 203 higher and 23 lower.
6. "The rule is widely attributed to Paul Tudor Jones" → the rule is older than any trader in the series; it is tied
   most often to him and his profile takes up the source (the protocol lists that source as not verified).
7. "Halving it halves every drawdown" → "roughly halves".
8. Kelly paragraph: the claim about "any method with a real edge" → the 16% of the worked example, and the thin-edge
   case.
9. Trend following: AQR authorship stated for both papers; independent commodity-futures test added.
10. Moving-average rules: Sullivan, Timmermann and White result written out with its source; a sentence that the
    200-day count is the primer's own arithmetic.
11. Stop-loss: Han, Zhou and Zhu figures and period corrected; Sharpe ratio defined.
12. CAN SLIM: "AAII, June 2023" → "AAII Journal, July 2023"; "when the article was written" → 12 June 2023.
13. Opening range: firms described from their own pages with links; a sentence that this is why the grade is M2;
    the SPY paper named as a different rule; "the one most quoted by day traders" and "has not been replicated"
    (unsourced) → neutral wording; average true range definition made exact.
14. Barber and Odean: period (1991 to 1996) and the kind of sample added.
15. Earnings drift: size added from the review, with the limit stated.
16. Grade table rebuilt on the protocol's definitions: momentum M1 (evidence cell no longer says only "before
    costs"); trend following M1 on the independent test; moving average "M1 for smaller falls, not for extra return"
    → "M1 that there is no reliable extra return; M2 for smaller falls"; option selling "M1 for the premium" → "M1
    that the premium exists; M2 for the index return"; put buying keeps M1 with the independent study named; a line
    on why stop-loss rules sit at M2.
17. Definitions at first use: out of sample, futures, volatility.
18. Sources: papers list extended; "not verified" sentence replaced by what was read in which version; a new entry
    with the six SEC filings; a line on the firms' pages; the 5-minute bars' 60-day limit.

Fact sheet: Amazon base low corrected (11 May 2021 at 3,127.37, 12.0% deep, not 7 Jun and 10.7%; not used in the
post); the 2015–16 totals; the new sources and what each says; the AAII date; the grade list as now used; the
"Not verified" block updated.

## (d) Doubts that remain, most serious first

1. **The 5-minute bars cannot be refetched after January 2027.** They matched a fresh download today. Yahoo keeps
   5-minute bars for about 60 days: 4 November drops out in early January 2027 and 20 November in mid-January. After
   that the stored files `bars/MSFT_5m_2026-11-04_2026-11-04.json` and `bars/MSFT_5m_2026-11-20_2026-11-20.json` are
   the only copy; `--refetch` will then fail for figures 8 and 10 and that is expected.
2. **Two grades were lowered by the reviewer** (smaller falls from the 200-day rule to M2; the put-selling index
   return to M2). Profiles that cite "the trend filter M1" should follow the primer: M1 only for the finding that it
   adds no reliable return. The Paul Tudor Jones and Karen Bruton profiles are the ones affected.
3. **Three papers are still read second-hand or in another version**: Bernard and Thomas (size from a 2020 review),
   Sullivan, Timmermann and White (1998 working paper, not the journal text), Han, Zhou and Zhu (abstract only; a
   working paper). The post says so in each place.
4. **The 4 November range low.** The daily bar's low is 542.30, the first 5-minute bar's is 542.34. The chart and the
   sizing example use 542.34. Four cents on a $5.66 range changes no R figure at one decimal.
5. **The 41.6% a year** of the stocks-in-play paper is the paper's own figure and does not follow exactly from its
   1,637% over eight years (42.9%). The post reports both as the paper gives them.
6. **Jegadeesh and Titman's 12.01%** was not re-read by the reviewer (abstract only); it rests on the author's
   reading of the paper.
7. The uses of the four moving averages and the 1.5-times volume threshold are convention, and the cost assumption
   is an illustration; all three are labelled so in the post.
8. Length: 6,966 words against a ceiling of 7,000. Any further addition needs a cut elsewhere.
