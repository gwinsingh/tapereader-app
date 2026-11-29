# Review: Mark Spitznagel (posts/2026-11-29-mark-spitznagel.md)

Reviewed 29 November 2026. Verdict: ready to publish after the corrections below. `build.js --check --only
mark-spitznagel` passes (7,917 words by the build's count, 15 figures, 4 price charts); `chart.js --check ...
--refetch` reports 0 problems and the stored bars match a fresh download.

The volatility allowance stays at 0.5 point per 1% below the index. It was not changed. To reproduce the author's
numbers one more convention is needed, now stated in the post: the allowance is zero once the index is at or under
the strike.

## (a) What was recomputed

Own node scripts, from `chart.js --bars ^GSPC` and `--bars ^VIX` listings (2016-12 to 2023-03, April and May 2010,
2011-09 to 2026-11). Black-Scholes put, 1% interest, no dividends, time in calendar days / 365.

1. **The model put of 3 February 2020** (strike 2,435, expiry 4 June, 122 days): premium 10.08 points, 0.31% of the
   index; 2.3 on 19 Feb; 84.1 on 28 Feb; 331.9 on 12 Mar; 391.7 on 16 Mar; 363.3 on 23 Mar; 216.6 on 1 Apr; 13.6 on
   30 Apr; 0.0 on 1 Jun. All 86 values of the `line` figure match. Multiple 38.9; 12.1% of the index level at
   purchase; with the VIX alone 0.22 points and a multiple of about 1,800. All as in the post. Without the floor at
   zero the peak would be 387.2, so the floor is part of the model and is now stated.
2. **The fixed-roll `hbar`**: 10.1, 391.7, 216.6, 117.0 (April put, strike 1,855, VIX 57.06), 0.8 on 1 June. Match.
   The note said the April put "expired almost worthless"; it was sold on its roll date for 0.8. Corrected.
3. **The yearly `hbar`**: −0.43, −0.98, −1.52, −4.66, −1.04, −2.43, −3.35. Match, with each roll counted in percent
   of the index on its purchase day and the six added (now stated in the note).
4. **Sensitivity to the allowance (0, 0.25, 0.5, 0.75, 1.0 point per 1%).** Premium of the February 2020 put: 0.22,
   2.67, 10.08, 23.14, 41.20 points. Calm years lose under every allowance (almost nothing at zero, 3.5% to 7% a
   year at one point). 2020 from January loses under every allowance (−1.22 to −9.38%). **2020 from February changes
   sign: +3.17, +1.39, −1.04, −3.86, −6.84%.** In index points on a hedge of fixed size it nets +2.5 points even at
   0.5. So "the rule lost in every year, including the crash year" was a result of the assumption and of the way the
   rolls are added. The post now says so in the figure note and in a new caveat, and states what holds under every
   allowance (calm years cost; the crash-year result is set by the roll dates).
5. **The 2010 check**: the 1,100 May put is worth $2 at an implied volatility of 17.7% to 23.4% on 13 to 23 April
   2010 (VIX 15.59 to 18.36; the rule gives 20.2% to 22.2%). Over all of April the range is 14.6% to 24.5%, and the
   purchase day is not reported. The post now gives the dates and says the strike was under 10% below the index.
6. **The "hit rate" arithmetic** did not reproduce. The 24 purchases of 2017, 2018, 2019 and 2021 were sold for 13%
   of their cost in total (median 4%, mean 23%), not "about 95% lost each" as a basis for "41 losing purchases, or
   roughly seven years"; premiums differ too much in size for that division. Replaced by: mean yearly cost 1.34% of
   the index; best gain of the February 2020 put 11.7% of the index; about nine such years.
7. **Sizing example**: 3 contracts cost $3,023 to $3,024 (0.30%); worth $117,521 on 16 March; shares −26.56%; whole
   −15.0% with the premium paid out of the portfolio. Match.
8. **97% / 3% illustration**: crash year +0.90% against −30%; calm year +11.55% against +15% (cost 3.45 points). Ten
   years: index 9.43%; 8.67 / 9.41 / 10.44 / 13.35% at 5 / 7 / 10 / 20 times; break-even 7.05 times; arithmetic
   averages 10.50% and 10.48%. Match.
9. **Loss and recovery**: 11.1, 25.0, 42.9, 66.7, 100.0, 150.0. Match. Two years of +50% after −50% give 1.125, so
   "almost two" years is right.
10. **Dice**: arithmetic +3.33%, geometric −1.53% a roll; 40% staked +0.64%; 91% staked and 9% in a side bet with
    a profit of five times its cost on a one: +2.09%, side bet expectation zero. Match.
11. **Streaks**: (5/6)^5 = 40.2%, (5/6)^10 = 16.2%. Match. **(a) into (b)**: 3.33% × 105.2% = 3.50 against 3.6;
    2% × 114% = 2.28 against 2.2. Arithmetic right; the reading was softened (below).
12. **Index facts**: closes of 6 Oct 2011, 25 Sep 2013, 8 Apr 2020, 30 Jan 2023, 1 Apr 2025, 24 Sep 2025 and
    27 Nov 2026 and the multiples match. Two statements were wrong, see (c) 9 and 10.
13. **Charts** (check A and B): every mark read against its bar. 2020: 23 sessions from the record to the low,
    −12.0% in six sessions to 27 Feb, −12.0% on 16 Mar with the close under the strike, more than half recovered by
    30 Apr. VIX: 14.38, 40.11 after seven falling sessions, record close 82.69, 57.06, 34.15. August 2015: fourth
    falling session on 21 Aug, −11.2% in six sessions, 51% recovered two sessions later. 2022: 4,631.60 is the high
    close of March and April, the June close is 550.24 above the May level, both model puts are sold for 0.32 and
    0.31 of their cost (0.24 and 0.26 with the VIX alone, so the chart's point does not depend on the allowance).
    The 2022 chart is labelled as an example of the rule costing money, chosen for the note, not the firm's
    positions.

## (b) Sources fetched

| Source | Result |
|---|---|
| Brown, Bloomberg Opinion, 29 May 2020 (wealthmanagement.com reprint) | Opened. Supports 3.33% as a premium lasting about 15 months, a tenth funded at a time, 12.8%, five years, six weeks, 0.22% a month, 20 years for 2008, "a bit over 12 years" paid and about 25 collected, numbers "not completely transparent". **He writes "a 12.8% gain in March 2020" and calls the 4,144% a return for the same month.** |
| Yahoo Finance, 9 Apr 2020 (letter obtained) | Opened (found by search). "+3,612% net return on capital in March, based on required invested capital at the start of the year"; year to date +4,144%. Added as a source. |
| Institutional Investor, 8 Apr 2020 (letter obtained) | Opened. 3.33% / 96.67% example; +0.4% in March against −12.4%; 11.5% a year since March 2008. Added as a source. |
| Institutional Investor, 22 Sep 2020 | Opened. 7.9% for the index; 105.2% "life-to-date average annual return on invested capital ... January 1, 2008, to December 31, 2019" from "an audited performance statement from a source close to the firm"; CalPERS: October 2019 decision, about $1bn; spokesperson's $11bn; Taleb's "back-of-the-envelope" $30bn. |
| Bloomberg, 3 Apr 2023 (archived BNN reprint) | Opened in full. Supports every sentence drawn from it: required invested capital, Weinstein, Kaufman, Asness retweet, eight managers (seven conventional, six "not standard", one similar alongside the portfolio effect), "aren't technically incorrect", 1.7%, Dancy, Yarckin's $1bn / $5m example, 11.8% against 9.6% "in the firm's 15-year history", 114% and 79%, quarterly rebalancing, Empirica about six years. |
| Bloomberg in the Los Angeles Times, 9 Apr 2020 | Opened. Notice in October 2019, position gone by January 2020, more than $1bn forgone "according to those with knowledge", LongTail Alpha kept until 31 March, $140m (0.04 points), $22.5m and $3.2m fees, $5bn of $200bn, Meng's statement and "resulting bias", Curnutt's $5m per $1bn. |
| Bloomberg, 21 May 2020 (fa-mag reprint, both pages) | Opened. Taleb's tweets and the insult to an author are as described. **Asness is not shown insulting anyone**; "answered in kind" removed. |
| Brown, 26 May 2020 (Yahoo reprint) | Opened. Overlap of views; "selective leaked information", "not entirely consistent"; "unproven". He writes "one final difference", not "the one hard difference". |
| AQR paper (PDF) | Opened. 5% out-of-the-money one-month put, from 1985 to March 2020; seven of eight slow and all ten fast events; index of eight funds, about −2% a year and −8% in the 2010s, created in 2015; note 13 on a mildly negative expected return; some managers have exceeded 50% in the worst months. Agrees with the primer. |
| *The Dao of Capital*, chapter 1 sample (PDF) | Opened. "looking like a jerk, feeling like a jerk" is exact; two privileges; one tick, $31.25; roughly half the time; the pit at 22 as youngest trader; grandmother's backing; trading too big and carrying costs. |
| *Safe Haven*, chapter 1 sample (PDF) | Opened. "a small loss is a good loss"; "over their decade-plus life to date, outperformed the S&P 500 by over 3% on an annualized, net basis"; takes more risk. |
| Universa "Amor Fati" note, January 2019 (PDF); firm site | Opened. "almost two +50% years"; founded 2007; Taleb "Distinguished Scientist". |
| Form ADV (PDF, signed 03/31/2026) | Opened. $21,349,131,206; 45 private funds; Miami; President and Chief Investment Officer since 01/2007; protection size defined in Schedule D; fees on protection size for certain funds. |
| Bloomberg Markets 2011 (InvestmentNews reprint, 24 Oct 2011) | Opened. About 115% in 2008 and about −4% in 2009 and 2010 from a person familiar; the quotation; Empirica closed in 2005 to write and for fear of a recurrence of cancer; calls, commodities, stocks; "such as one year". |
| Fortune 25 Sep 2013; 13 Jun 2023; 1 Apr 2025 | Opened. The 2010 trade as quoted from Bloomberg; "well over 40%"; 1994; "very bullish since 2022"; 80%. |
| Hedgeweek 13 May 2025 and 24 Sep 2025 (citing Reuters) | Opened. 100% on capital in April from one investor; Spitznagel declined to confirm; 8,000 then a fall like 1929. |
| Stocktwits 10 Feb 2026; Business Insider 7 Sep 2026 (DNYUZ republication) | Opened. The view repeated; in September 2026 still "founder and chief". September item added to the post. |
| Yahoo Finance 7 Sep 2021 | Opened. Small losses and large profits; "any punter"; forecasting; "north of 105%" from documents reviewed. |
| Bloomberg, 8 Apr 2020 (original and BNN reprint) | **Not opened**: 403 on the original, reprint not found, Wayback Machine offline during the review. |
| WSJ 28 Aug 2015 and 13 Jul 2007 | **Not opened** (paywall). Headline "made $1 billion this week" confirmed from the address and a second site; "roughly 20% on Monday" only in search summaries. |

Searches used: 3 of 3.

## (c) Changes made (old to new, short form)

1. Tile 2: "about +12.8% ... the same event" to "March 2020, an estimate by the columnist Aaron Brown, not a figure
   from the firm". Tile 1 gains "+3,612% for March alone"; tile 3 gains "as reported ... the firm's own
   illustration". Tiles note: none of the three checked by an outside party; only the fourth tile is kind (c).
2. The record, Brown paragraph rewritten: which period and which measure each number is (4,144% = first quarter,
   3,612% = March, both on required capital; 12.8% = March 2020 on the whole portfolio, Brown's estimate; Brown's
   column labels the 4,144% as March). Added that 12.8% equals the March gap in the letter's example, marked as this
   note's observation.
3. The record, (a) and (b) lists: "as reported" on every figure; the 105.2% described with its exact definition and
   source chain, "not public", ends before 2020; the 11.8% "over the firm's 15-year history" in place of "to the end
   of 2022"; the book's "over 3%" with "life to date".
4. "The two kinds of figure agree with each other" to "are of the same order, which is a check on consistency and no
   more": the periods differ, and the 114% match is by construction.
5. March 2020 episode: definition from the letter as reported by Yahoo Finance; Bloomberg's "one month of premium"
   gloss; "+0.4% against −12.4%" with Institutional Investor as source; marked as the firm's illustration.
6. Model text: the floor at the strike; the dates of the 2010 check; "an extrapolation" for 25% below; a paragraph
   with the premium at other allowances; the multiple at other allowances.
7. Every model figure's note (line, both hbar, explorer, 2022 chart) now says that the volatility input is an
   assumption, that real far-out puts price differently and that it is not Universa's position or result.
8. Yearly `hbar` note and the caveats after it: the sign of "2020, rolls from February" depends on the allowance;
   what holds under every allowance. Fixed-roll paragraph: the two February-schedule puts end 90 points ahead, the
   January-schedule pair 6.5; "the model loses money in 2020" (true only for the year) replaced.
9. Warnings table, 2013 row: "Never traded there again" to "2.2% lower two weeks later, and no close below that
   level since 10 October 2013".
10. "The largest falls since 2011 ... were 11.2% ..., 33.9% ... and 25.4%" to the full list from the bars: 33.9%,
    25.4%, 19.8% (late 2018), 18.9% (February to April 2025), 14.2% (2015 to 2016, including the 11.2%). Added the
    fall of 11.6% from 6 October to 20 November 2026 and the September 2026 statement.
11. "It was paid in 2015, 2020 and 2025" to "The gains reported for 2015, 2020 and 2025 came in falls smaller ...".
12. Hit-rate bullet rewritten (see (a) 6); the investor is described as an adviser whose firm invests only with
    Universa.
13. CalPERS cost: "together protected at least $5bn, at most 2.8%" to "about 2.8% of the roughly $5bn ... at its
    peak ... rough". CalPERS episode: "according to people with knowledge of the decision"; Meng's explanation in
    full; Taleb's $30bn as "his own rough estimate"; "neither figure has been checked".
14. AQR and May 2020: Spitznagel not a party; Taleb's point in his words; "Asness answered in kind" removed and
    replaced by what Asness is quoted as saying; Brown's relation to both men and his "unproven".
15. 2023 dispute headed "as reported by Bloomberg"; Weinstein's challenge worded as a challenge.
16. Compare figure: "A rule that buys the same put every month is not his method" (no source in his words) replaced
    by a sourced item; "no other fund reports that way" to "most tail funds asked do not report that way".
17. Misreading "No fund grew 42-fold ... on the order of a tenth" to the reported definition and Brown's "about an
    eighth" for March 2020.
18. Dice: labelled as an illustration written for this note on the model of the book's game, arithmetic and
    geometric averages named; Sources line changed to match.
19. AQR paragraph: "then gave the gains back" to "the cost of the years between outweighed those gains"; the index
    created in 2015 (as in the primer); an index says nothing about one fund.
20. Explorer: volatility slider in half points and presets 30.5, 28.5, 49, 82.5, 58, 42.5, so the first button shows
    the stated cost (10.1; it showed 10.9 at 31%).
21. Smaller: 2020 chart sub (level is 25% below the close, strike rounded to 2,435); timeline ("as reported" for
    2010, "Early 2023", "about $1bn" for 2015); "partly off the exchange" removed (no source); M4 worded as in the
    primer; 2022 section: Bloomberg's remark on tail strategies in 2022 and "nothing in this note should be read as
    a figure for those years"; Sources: the two open reports of the letter and how the model was made.
22. Fact sheet: Brown's periods, the two new sources, the 105.2% definition, the index facts, Asness, the model
    conventions and sensitivity table, three additions to "Not verified".

## (d) Doubts that remain, most serious first

1. **The Bloomberg report of 8 April 2020 was not re-opened.** Its figures are confirmed by Yahoo Finance and
   Institutional Investor, but the phrase "one of the tricks of the trade" and the sentence that the firm cashed in
   many positions rest on the author's reading of a reprint.
2. **The dice illustration.** From memory, not from an opened source, the book's own game uses the same pay-offs
   and the same 40% and 9%. The post now says "on the model of that game" and that the match was not checked. If
   the numbers are the book's, the honest label is "the book's example, recomputed", not "this note's own".
3. **The model.** One assumption, checked against one trade whose strike was under 10% below the index. Real quotes
   for strikes 25% below were not obtained. The half point gives calm-year costs near the outside estimates, which
   is weak support. The remaining model conclusions are stated only where they hold from zero to one point.
4. **WSJ 2015 and 2007** read only as teasers by the author; "roughly 20% on Monday" and "several lacklustre years"
   were not seen in full text.
5. The 105.2% and the example-portfolio figures are the firm's, through outlets; nothing changes that. A "+239% net
   return on capital since inception" in the Yahoo Finance report of April 2020 was left out because its definition
   is unclear.
6. The date 6 October 2011 for the Bloomberg Markets profile was not confirmed (the reprint is dated 24 October).
7. No search for regulatory actions beyond the author's; the Form ADV disclosure pages were not read line by line.
8. The post is 7,900 words by the build's count, above the 6,500 target; nothing was cut.
