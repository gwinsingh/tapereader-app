# Kevin O'Leary: review log

Reviewer pass of 28 November 2026 on `posts/2026-11-29-kevin-oleary.md` and `kevin-oleary.facts.md`.
Web searches used: 12 of 12 (WebSearch worked again in this run). Everything else was direct fetches (curl, WebFetch).
Build check after the edits: passed, 3,344 words (before: 3,168), 8 figures.

## (a) What was recomputed

Script: own Node script on the Yahoo chart endpoint, daily bars with adjusted closes (dividends reinvested).

| Item | Post | Recomputed | Result |
|---|---|---|---|
| OUSA, 14 Jul 2015 to 17 Nov 2026 | +218.8%, 10.8% a year | +218.8%, 10.76% a year (11.35 years) | agrees |
| SPY, same dates | +318.0%, 13.4% a year | +318.0%, 13.44% a year | agrees |
| Gap | 2.7 points a year | 2.68 | agrees |
| $100 at each year end, both series (13 points each) | line figure | all 26 values reproduced to 0.1 | agrees |
| Calendar-period returns, 12 periods, both series | bar figure | all 24 values reproduced to 0.1 | agrees |
| "Trailed in all seven years the index gained more than 15%"; "lost half as much in 2022"; ahead in 5 of 12 periods | notes and test callout | 2017, 2019, 2020, 2021, 2023, 2024, 2025: seven of seven; −9.3% against −18.2%; five of twelve | agrees |
| Worst fall 2020 | 33.1% against 33.7% | −33.1% (17 Jan to 23 Mar 2020), −33.7% (19 Feb to 23 Mar 2020) | agrees |
| Cross-check to 30 Sep 2026 | 10.27% here, 10.29% on the fact sheet | 10.27%; fact sheet opened: 10.29% | agrees |
| Trailing 12-month dividends | 1.3% | $0.846 on $63.24 = 1.34% | agrees |
| Fee arithmetic | about $3.4m on $709m | 0.48% × $709.03m = $3.40m | agrees |
| Mattel closes | 30.13, 22.00, 27.88, 16.88, 11.88, 9.06; −27%, −29.6%, −67.5% | 30.125, 22.00, 27.875, 16.875, 11.875, 9.0625; −27.0%, −29.6%, −67.5% | agrees |
| Mattel deal value | about $3.5bn at closing | 126m × $27.875 = $3.51bn; 126m × $22.00 = $2.77bn (announcement-day close); $33 × 105m = $3.47bn (value aimed at by the agreement); 126m × $30.125 = $3.80bn (pre-announcement close; matches the press "$3.8bn" only by coincidence, since the ratio at that price would have been 1.095) | post extended, see (c) |
| Royalty figure | 75.0, 153.8, 491.3; 2.05 and 6.55 times | $75,000; $153,750; $491,250; 2.05; 6.55 | agrees |
| Small sums | $11.2m proceeds; 21% redemptions; "five weeks"; "17 months"; age 72; 18th season | 5.25 + about 6; 253/1,200 = 21%; 11 Nov to 14 Dec 2022 = 33 days; May 1999 to Oct 2000; born 9 Jul 1954; seasons 1 to 18 | agrees |

Note: Yahoo now returns rows to 27 November 2026. To that date OUSA is +223.7% (10.88% a year) and SPY +315.7% (13.35% a year), a gap of 2.5 points. The post keeps its stated end date of 17 November, so nothing was changed.

## (b) Sources fetched

Supported the claim as written:
- Mattel 10-K for 1999 (126 million shares, 1.2 ratio, merger effective 13 May 1999, $205.5m pre-tax loss, 4 Oct 1999 announcement, Loeb acting chief executive from February 2000).
- Mattel 10-K for 2000 (sale to a Gores affiliate "in exchange for future consideration"; loss from discontinued operations $601.1m).
- Mattel 10-K for 2002 ($122.0m agreement in principle, Mattel and its insurers).
- Senate written testimony, 14 Dec 2022 ($15m, $3m, $1m, $10m, written off to zero, social media reach and customer costs).
- ALPS fact sheet, 30 Sep 2026 ($709.03m, 0.48%, 10.29% since inception, top holding 5.27%, information technology 22.78%).
- OSI ETF Trust filing, 4 Jan 2022 (ALPS reorganisation, index licence, marketing, "core allocations").
- Beanstox Form ADV ($14,884,663, 20,295 accounts, O'Leary chairman).
- Globe and Mail, 28 Sep 2012 (range $3.4bn to $4.2bn, $11.2m, $5.25m, nearly $6m, dismissal in November 1999, named defendant who denied the allegations, net losses 1996 to 1998, 5% yield, 3% commission, $1.2bn, $253m and 21%, two 2011 funds, Hallett's quarter against the firm's 17%, "grind" reply, 45% each, one third and one in 17, McQueen, Schilit and "That does not sound right").
- Globe and Mail, 15 Jun 2010 ("consulting services", O'Brien and Stanton, 540% turnover, 3.25% costs, $1bn in two years).
- Time, 10 Sep 2009, through WebFetch ($3.6bn; O'Leary and Perik named and "settled as well"; "It was an ugly mess"; 24% against 10%).
- Reuters via Insurance Journal, 9 May 2025 (12 of 14 claims dismissed, Florida and Oklahoma claims survive, O'Leary listed as a defendant).
- FTX release, 10 Aug 2021; CNBC, 14 May 2019 ("garbage"); CNBC, 16 Dec 2022 ("the herd is angry", the $15m question).
- Courthouse News, 15 Jul 2026; Salt Lake Tribune, 11 Oct 2026 (motion to dismiss, "reasonable viewer"); Reason, 13 Feb 2026 ($78,000 + $750,000 + $2m after default).
- KSL, 4 May 2026 (unanimous county vote, 40,000 acres, 7.5 to 9 gigawatts); O'Leary Digital release, 18 Feb 2026.
- Fortune, 29 Jun 2015 ($30,000 an episode per TV Guide 2014; brand quote); Fortune, 10 Jan 2025; ABC News, 22 Jan 2026.
- TechCrunch, 17 Nov 2014; CNBC, 22 Jul 2022 (Breathometer); FTC, 23 Jan 2017 (through WebFetch).
- CoinDesk, 2 May 2025 (through WebFetch: 5%, 20%, 19%); Stocktwits, 2 Aug 2026 (27 tokens, 24% to 14%).
- HuffPost blog, 25 Aug 2015 (through WebFetch: "Never spend the principal, only the dividends").
- Mashed, 20 Jan 2023 ($75,000, $1 then 45 cents); CNBC via NBC Washington, 7 Sep 2022 ($150,000 to $10m).
- Robinhood release, 13 May 2025; GOBankingRates via AOL, 21 Jul 2025; Business Insider, 17 Apr 2015; CNBC, 20 Sep 2017.

Did not support the claim as written (fixed, see (c)):
- Business Insider 2015 does not mention Waterloo, the MBA or 1986. The Globe (2012) confirms the MBA and dates SoftKey to "by 1983".
- Salt Lake Tribune, 13 May 2026: the "land purchase not final, no new permits, late 2028" status is what an official told The Logic in December 2025, not a May 2026 status.
- KSL, 4 May 2026: does not say that no tenant is named.
- GOBankingRates: the $2.5m for Basepaws is 5% of an estimated $50m sale price, that is proceeds, not a gain.
- O'Leary Funds release, 17 Feb 2016 (through WebFetch): announces completion, gives no separate closing date.
- Globe (2012): the reply "performance decides" is a general statement to the magazine, not an answer to McQueen; Schilit's firm "alleged" the write-off point; the two 2011 funds' losses are "before distributions".

New sources found:
- Learning Company 10-K, filed 2 Apr 1999: the exchange terms ($33.00 a share, 1.0 to 1.2 Mattel shares).
- Quebec regulator's notice at its current address (lautorite.qc.ca, "Published: November 4, 2014"). The page and the regulator's bulletin PDFs return 403, so the content is known from two search summaries of that page only.
- The Block, 23 May 2026, and Bloomberg Law, 25 Feb and 26 May 2026 (FTX settlements); Front Office Sports, 11 Jun 2025 (amended complaint of 28 May 2025).
- CTV News via BNN Bloomberg, 3 Nov 2026 (Alberta: three judicial reviews); Salt Lake Tribune, 29 Jul 2026, and Fox 13 (Utah: plan cut by about half, agency work paused).
- KSL, 15 Oct 2026 (second defamation suit, by Taylor Knuth).

Could not be opened: the regulator's page (403), New York Times 1995 (403), CNN 1998 (503), Business Wire (403), ABC4 Utah (403), CourtListener (403), the earlier newswire.ca and FTC addresses by curl (both then read through WebFetch).

## (c) Changes made

Post:
1. Origins: "studied at the University of Waterloo, took an MBA ... in 1980, and started SoftKey ... in 1986 with $10,000 from his mother (Business Insider)" → MBA at Western Ontario and SoftKey "in the 1980s (1986 in most accounts)" cited to the Globe; the $10,000 "kept it alive", by his own account.
2. "The business did not make money: net losses were ..." → "It reported net losses of ..., which its former finance chief put down to write-offs on the companies it had bought".
3. Mattel sale value: one figure ($3.5bn, "press reports say $3.6bn", "his own biographies say $4.2bn") → the terms (1.2 shares, $33 a share aimed at) and three measured values ($3.5bn aimed at, $2.8bn at the announcement-day close, $3.5bn at the completion-day close), then Time $3.6bn, Globe about $4bn or $3.4bn to $4.2bn, his own essay $4.2bn, each with its source. Figure row for 14 Dec 1998 now also shows "about $2.8bn". Time link moved to its first use.
4. Timeline: "SoftKey buys The Learning Company" → "agrees to buy".
5. "Time reported that he also settled, for an amount not disclosed" → "it gave no amount".
6. Royalty deal: terms now introduced with "By published accounts"; "with no end date" → "after that"; figure source reduced to the page actually opened (Mashed) with its link.
7. O'Leary Funds: "The results were weak" → "uneven, then weak"; added the firm's mid-2010 figures (six funds 2.3 to 17 points ahead of benchmarks); "average equity-income fund" → "comparable equity-income funds"; 2011 funds dated ("by September 2012", "before payouts").
8. "That sits badly with a rule of never spending the principal" (the author's own comment) → Hallett's verdict, attributed.
9. Quebec penalty: dead link and "(not verified)" → the regulator's current page, what the breaches were, the firm's statement that it corrected them, and a plain note that the page was read through a search summary.
10. Canoe sale: "closed on 17 February 2016" → "completed in February 2016 (release of 17 Feb 2016)".
11. Basepaws: "A gain of about $2.5m on $125,000" → "Proceeds of about $2.5m on a $125,000 stake".
12. Breathometer: "All five panel members put in $1m" → "The five panel members together put in $1m".
13. FTX case: "survive ... No later ruling or settlement involving him was found" → claims "were allowed to go on"; May 2026 settlements (law firm, auditor, one former athlete, not O'Leary); "the two claims appear to be neither dismissed nor settled (court docket not checked)". At a glance: defendant "(as last reported, May 2025)".
14. Data-centre table: Alberta status re-dated to December 2025 and extended to November 2026 (three court challenges, regulator filing planned); Utah extended to July 2026 (plan cut to about 20,000 acres, no permit requests, agency work paused, his denial); "no tenant named" removed.
15. Defamation: plaintiffs worded exactly ("a founder of each"); his lawyers' argument added; second suit confirmed with date and source, "(not verified)" removed; "Both are pending" → "No ruling in either was found".
16. McQueen bullet and Schilit bullet reworded to match the Globe ("told the same magazine"; "firm alleged in the 1990s").
17. Day-trading line: "carries no information" → "is not evidence".
18. Removed two low-value lines to hold the length: the Plated bullet and the WonderFi sentence (stakes unknown in both).
19. Sources section: Learning Company filing added, secondary list shortened, limits updated.

Fact sheet: reviewer notes added under sections 2, 3, 4, 5, 6, 7 and 8 (each marked "REVIEWER"); scorecard line 6 evidence updated; "Not verified" list updated. No score was changed: the evidence supports each as proposed.

## (d) Doubts that remain, most serious first

1. **FTX case status.** No press report from May 2025 to November 2026 names a dismissal, judgment or settlement for O'Leary, and a "global settlement with promoters" was being finalised in early 2026 without names in the visible text. The court docket could not be read. The post says so. A look at the docket (S.D. Florida, No. 23-md-03076) would settle it.
2. **Quebec penalty.** The regulator's own page exists at the linked address, but it refuses automated requests; amount, date and breaches come from two search summaries of it. Worth opening by hand once.
3. **Utah project in November 2026.** Latest report found is 29 July 2026. The outcome of the referendum dispute and any permit filings since then are not known.
4. **Length.** 3,344 words against a target of 2,300 to 3,200. The excess is the added status facts and their citations (the counter treats each part of a citation as a word). Two low-value lines were cut; further cuts would remove sourced content.
5. **Royalty terms** of the cupcake deal rest on one secondary page (Mashed, citing a fan blog). The arithmetic figure is labelled as based on reported terms.
6. **Shark Tank totals** (about 40 companies, $8.5m) remain a secondary report of TheStreet, marked "(not verified)".
7. **Not opened:** New York Times 1995 ($606m), the Zoetis release on Business Wire, the first press figure of $3.8bn for the Mattel deal (not used in the post).
8. **Sibling post.** The Mark Cuban post lists Breathometer as a loss of "about $1m"; CNBC (22 Jul 2022) says the five investors together put in $1m, of which Cuban $500,000. This post follows CNBC. The Cuban post was not edited.
9. The Wonder Valley dates differ by source: a municipal official hoped for a start in late 2028 (December 2025); the company says power construction could start in 2027 if approved (November 2026). The table gives the official's date and the planned filing only.
