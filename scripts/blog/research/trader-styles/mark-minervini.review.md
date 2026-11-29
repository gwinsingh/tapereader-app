# Review: Mark Minervini

Post `posts/2026-11-29-mark-minervini.md`, fact sheet `research/trader-styles/mark-minervini.facts.md`.
Reviewed 29 November 2026. Verdict: **ready to publish** after the corrections below (all applied), with one
editorial decision left open (doubt 1).
After the edits: `chart.js --check --refetch` reports 5 price figures, 0 problems, every stored file matching a fresh
download; `build.js --check --only mark-minervini` passes (6,836 words, 15 figures, 5 of them price charts; the only
notes are the two allowed links to posts not yet published). Front matter matches the task message; `draft: true`
left in place. Web searches used: 1 of 3. No draft of the O'Neil profile exists, so there was nothing to compare on
CAN SLIM, the cup with handle, the 7 to 8% rule or the follow-through day; this post states none of them as O'Neil's.

## (a) What was recomputed

A node script over `chart.js --bars` listings (run from the session scratch folder, not kept in the repo).

| Item | Post | Recomputed |
|---|---|---|
| Position at 1.25% risk, stops of 3, 4, 5, 6, 8, 10% | 41.7, 31.3, 25.0, 20.8, 15.6, 12.5% | 41.67, 31.25, 25.00, 20.83, 15.63, 12.50 |
| Commission, $175 each way on $3,000 | 11.7% | 11.67% |
| Nucor example: risk a share, shares, position, profit, R | $6.41 (5.9%), 195, $21,017 (21%), $3,586 (3.6%), +2.9R | 6.41 (5.95%), 195.008, 21,017, 3,586 (3.59%), 2.87R; 2R level 120.60 |
| 25% position gapping 50% | 12.5% | 12.5% |
| Teaching pair 50% / +10 / −5 and 40% / +15 / −5 | two to one; +0.5R | 2.0 and 2.0; +0.5R and +0.6R |
| Ten-trade table, 12 cells | as printed | all 12 agree to one decimal |
| Break-even win rate with 15% winners (compounded) | 43% at −10%, 27% at −5% | 43.0%, 26.8% |
| Gain needed to recover 5, 6, 8, 10, 20, 30, 40, 50% | 5.3, 6.4, 8.7, 11.1, 25.0, 42.9, 66.7, 100.0 | same |
| Run of 6+ losses in 100 trades, 8+ in 250, at 50% | 54.6%, 38.4% | 54.6%, 38.4% (exact recursion; the primer has 38.4%) |
| Eight losses at 1.25% and 2.5% | −9.6% / +10.6%; −18.3% / +22.5% | same |
| Cost in R, $50 and $100 share, 5% stop | 1.9%, under 1% | 1.88%, 0.94% (primer: 0.9%) |
| 3.2 to the fifth power | 335.5; about 33,450%; $33.6m | 335.54; 33,454%; $33.55m |
| 2021 by period from the organiser's ten figures | Jan–Apr 20% to 34%, May 1.6%, Jul 1.0%, Nov–Dec 5.6%; 70% of log growth by April | 20.0, 31.3, 34.2, 31.6, 1.6, 14.4, 1.0, 10.9, 13.7, 5.6; 69.6% |
| S&P 500, 1997 and 2021, and the ten 2021 month ends | 31.0%, 26.9%, series as printed | same |
| S&P 500, 2025 | close 6,845.50, +20.9% from 8 May; +13.7% above the low close | same |
| Netflix on 15 Oct 2009 | 50.35; 45.06 / 43.09 / 41.06; 39.00 and 32.51; low 17.90 (+181%); high 50.93 (−1.1%); +123.7% in a year; S&P +20.8% | all agree |
| Netflix base and after | 26.4 weeks; 27.8 / 17.7 / 8.1%; pivot 48.20; +20% after 23 sessions; low 47.28 untouched for 20 sessions; first close +25% on 28 Jan 2010; peak close 298.73, +493% | all agree |
| Netflix weekly | 10 over 30 over 40 at the breakout week; first weekly close under the 40-week line the week of 15 Aug 2011; −28.5%; −77.7% | 45.17 / 42.95 / 41.36; first week under is 15 Aug 2011 (205.21 against 227.79); same |
| Nucor, Nov 2021 | 119.67; 105.41 / 103.52 / 94.96; 7.1% under the high; planned 4.9%, actual 7.8%, 1.6R; low 88.50; 187.90 on 21 Apr 2022 | all agree (1.57R) |

Every mark of the five charts was read against its bar. One was false: the S&P 500 mark "First close back above the
200-day average" on 12 May 2025. The index also closed above that average on 24 and 25 March 2025. Corrected (see c).
All other marks, levels and spans are true of their bars, in time order, and agree with the prose.

## (b) Sources fetched

| Source | Supports the claim? |
|---|---|
| Organiser, final standings 2021 | Yes: "Money Manager Verified Ratings ($1 Million+ Accounts), Stock Division, Mark Minervini +334.8%", 338 entrants, three names in the division |
| Organiser, all 89 archived standings pages, 2019 to October 2026 | Yes: the ten 2021 year-to-date figures are exact; no page for September or November 2021; his name appears in no other year (a member of his service is listed in 2025) |
| Organiser, 2020 final standings | Yes: Tkaczuk +119.1% |
| Organiser, rules, FAQ, home, about, press pages | Yes for what "verified" means (statements of a named account sent to one organiser, the entrant's own percentage or a broker's time-weighted return). "Allows margin and short sales" is on the home page, not the rules page: citation widened. No 1997 percentage, division or field anywhere |
| Business Wire release, 24 Jan 2022 (archived copy) | Yes: the quotation is exact; "also finished first in 1997", no percentage |
| PR Newswire release by his company, 24 Jan 2022 | Yes: same day, names the books, the service and the workshop |
| Business Insider, 20 Aug 2021 (full text) | Yes for the balances, the withdrawal, the five rules, the "averaging up" quotation and the Nucor dates. It says the three stocks "were up" 17, 14 and 7% over those days, not that these were his gains: reworded. The statements it describes end in July: reworded |
| MarketWatch, 19 Apr 2025 (organiser's copy) | Partly: the 99% refers to the 200-day condition; the 52-week high is an added criterion: reworded |
| Sincere, expanded MarketWatch interview, mid-2025 | Yes: "On May 8, our firm put out a buy signal for the S&P 500", said after 21 June 2025; swing trader; Amazon and Yahoo in 1997 |
| Stockopedia Academy interview | Yes: commissions, teachers, Weinstein 1990, 412% in 1995, out 2000 to 2004, no down year in about 20 years |
| His biography blog; bookseller's author page | Yes: 1983, Quantech 1993, the 1998 and 2000 calls, Taser, 33,500% |
| His sites (home, pricing, workshop), 29 Nov 2026 | Yes: $999 / $2,097 / $5,988; workshop 7–8 and 14–16 Nov 2026 marked sold out; disclaimers as quoted |
| MarketInOut back-test, 21 Oct 2026 | Yes: every number; the vendor says entries and stops were not tested |
| **Trade Like a Stock Market Wizard (2013), scanned text** | New. Template: 30% above the low, rank 70 or more "preferably in the 80s or 90s" (ch. 5). Break-even at three times the risk, stop at most half the average gain, 10% ceiling, "back stop", pilot buys, the 25/50/75/100% passage (ch. 13). Pattern: two to six contractions, 25 / 15 / 8, each about half (ch. 10). Netflix: "In October 2009, I was buying Netflix shares", 32 against 2 times earnings, footprint 27W 27/7 3T, Figures 5.14, 10.31, 10.43. 1997 contest: his division, stake and +155% (ch. 12) |
| Schwager, Stock Market Wizards (2001), scanned text | Yes: 220%, 155%, 128%, one down quarter, Quantech Fund, "evasive", the publicist remark (about his years as a musician: reworded), the tape recorder, the quotation, the two other traders with statements and an audit |
| Reader's notes of the 2017 book; course summary | Used as before. Where they overlap with the 2013 book they agree almost word for word |
| Legal and regulatory searches | See (c) and the fact sheet, section 2.20 |

## (c) Changes made (old to new, short form)

1. Summary: "two contest years ... are verified by the organiser" to "the organiser confirms two first places and the
   +334.8% of 2021; the 155% of 1997 and the 220% are his own figures".
2. Tile "+155%": "First place confirmed by the organiser; the percentage is from Schwager's book and his own
   releases" to "His own figure, repeated by Schwager. The organiser confirms the first place, not the percentage."
   Tiles note rewritten: only the first tile is the organiser's number.
3. Record grade (table, callout, fact sheet): "B for 1997 and 2021" to "B for 2021 and for the first place of 1997;
   C for the 1997 percentage and for mid-1994 to 2000; D otherwise". D now says why (a claim of no losing year,
   nothing checkable).
4. Trend template: the eight-row table that followed the book's list in its order was regrouped into six ideas in
   other words, with the same Netflix numbers. "The 2013 book is usually quoted with 30% ... (not verified in the
   book)" to the confirmed difference: 30% and "80s or 90s" in 2013, 25% and "90s" in the 2017 version.
5. The 99% claim attached to the 200-day condition only.
6. Netflix charts: source moved from the 2017 notes to the 2013 book (he "was buying", footprint 27 weeks, 27% and
   7%, three contractions; the bars give 26.4 weeks, 27.8% and 8.1%). Weekly chart note: his book dates the break of
   the 40-week line to July 2011, the bars to mid-August. "Bought aggressively" dropped (2017 notes only).
7. Break-even: "Summaries of the 2017 book give the trigger ... not verified in the book" to the 2013 book's rule
   with its $50 example; only the "back stop" at twice the average gain stays marked as not verified. Playbook card:
   "(stated by the trader; the trigger is from summaries of his book)" to "(stated by the trader, 2013 book)".
8. First stop: the 10% ceiling and "half of the average gain achieved" now cite the 2013 book, chapter 13.
9. Nucor: "the article does not say this trade was checked" to "the statements the reporter describes run to the
   end of July, so the trade rests on his word"; "gains the article gives as 17%, 14% and 7%" to "the article says
   the three stocks rose ... it does not give his fills"; chart note: calling the entry a "cheat" is marked as a
   reading of the bars.
10. S&P 500 chart: mark "First close back above the 200-day average" to "First close above the 200-day average
    since the low"; note "two sessions before the plain 200-day rule turned" to "two sessions before the index
    closed back above its 200-day average (it had done so for two days in late March and fallen away)"; sub line
    "an interview of June 2025" to "mid-2025; no record from May 2025 itself was opened".
11. Failure chart note: "the share passed the trend template" to "passed the price conditions of the trend
    template" (no rank was available).
12. Record figure: column one says what "verified" means; column two gains "Balances only: the article derives no
    return from them"; note "Nothing in it has been checked by anyone who says so in print" (Business Insider does
    say Schwager audited him) to "None of it comes with a statement of what was checked and by whom".
13. New paragraph on 1997: the organiser says only "finished first"; the division ($200,000 to $999,000), the
    $250,000 stake and +155% are his own account in the 2013 book. Bar chart: rows relabelled "1997 (his figure)"
    and "2021 (organiser)", with a note that the two bars are not of the same kind.
14. **Business Insider paragraph.** Cut: "about +104% by the organiser's posted formula ... about +148% when the two
    periods are compounded ... Timing within the month or rounding may explain the gap." Kept: the three reported
    balances, the sentence that the article does not show how the percentage follows from them, and that the
    organiser's 2021 calculation is not published. Same change in the "Limits" paragraph.
15. "Verified therefore means that one organiser reads the statements of a named account. It is not an audit."
    added to the text.
16. Legal paragraph rewritten to list what was searched and found: BrokerCheck and the adviser database (16 persons,
    none with his first name, no firm); SEC and CFTC site searches (0 results; a control query worked); Justice
    Department press releases (3, all other people); EDGAR full-text search since 2001 (1 passing mention in an
    unrelated company's 2005 press release; 0 for his firms); federal docket titles in the RECAP mirror (31 with
    the surname, no regulator's case, none naming his firms). Not searched: PACER, CourtListener's own search (needs
    an account), state courts, state regulators.
17. Smaller: "The only measured results are two contest years" to "The only result measured by someone else is the
    2021 contest year"; "The result is real and large" to "verified and large"; Schwager's publicist remark tied to
    his years as a musician; incentive map sentence sourced to the workshop page; sources list and limits updated
    (the 2013 book is now read; the 2017 book is not).
18. Fact sheet: sources table, 2.4, 2.8, 2.18, 2.20, Charts, Scorecard lines 1 and 6, best single number and "Not
    verified" updated to match.

## (d) Doubts that remain, most serious first

1. **The Business Insider balances and the organiser's percentage do not agree, and this could not be explained.**
   Both describe the same account and the same seven months. The balances give +45.8% for January and February
   against the organiser's +57.5%, and +70.0% for March to July against +107.4%; over the seven months about +148%
   compounded against +226.6%. No source comments on this and nothing found suggests an explanation (leverage does
   not change a return computed on equity; one of the article's figures may simply be wrong). The post no longer
   computes anything from the balances, but it still prints them, so a reader can do the sum. Whoever publishes
   should decide between keeping the three balances as they are, or cutting them and keeping only "a reporter saw
   seven months of statements". Asking the organiser or the reporter is the only way to settle it.
2. **No independent source for +155% in 1997.** It is now presented everywhere as his own figure. His book says the
   standings ran in Investor's Business Daily and Barron's in 1997 and 1998; neither archive was opened.
3. **The 2017 book was still not read in the original.** Its template wording (25%), sizing guidelines, staggered
   stops, sell signals, base count and the "back stop" at twice the average gain rest on one reader's notes and one
   course summary. The notes match the 2013 book closely wherever both cover the same rule.
4. **Legal search limits.** PACER, CourtListener's search, state courts and state regulators were not searched. A
   personal bankruptcy docket in Florida (2014) carries the same first and last name with a middle initial; nothing
   connects it to him and it is not mentioned in the post. His book's account of a 1996 suspension of the contest
   over an SEC inquiry into the organiser's advertising is one source about a third party and was left out.
5. **Length.** 6,836 words against a target of 5,000 to 6,500: the added sourcing cost about 340 words after
   trimming.
6. **The 8 May 2025 signal** is known only from his statement weeks later; the chart says so.
7. The scanned text of the 2013 book is machine-read: page numbers were not relied on, only chapters.
