# Ed Thorp: review of 29 November 2026

Post `posts/2026-11-29-ed-thorp.md`, fact sheet `research/trader-styles/ed-thorp.facts.md`.
Verdict: ready to publish after the corrections below. `build.js --check --only ed-thorp` passes (6,852 words,
14 figures, 3 price charts); `chart.js --check --refetch` reports 0 problems and the stored bars match a fresh download.

## (a) What was recomputed

The author's `calc.js` was rerun and reproduces every number. An independent script (`thorprev/scripts/recheck.js`
in the session scratchpad, a different random generator for the simulation) gave the same results.

- Kelly fractions: 52% even-money bet 4%; 40% at 2.5-to-1 16% (= 0.40R expectancy / 2.5); 34% at 2-to-1 1%;
  45% at 2-to-1 17.5%; 30% at 2.5-to-1 2%. All agree with the post and with the primer's Kelly paragraph.
- Growth curve of the `line` figure: all 21 points identical. Peak at 16.0% risk (3.04% a trade), zero at 33.1%.
  For small edges (even-money bets at 51% to 55%) zero growth is at 1.99 to 2.00 times Kelly and half Kelly keeps
  74.9% to 75.0% of the growth. For the 40% example half Kelly keeps 76%; 1% risk keeps 12.8%, 0.5% keeps 6.5%.
- Simulation, 20,000 paths of 250 trades. Author's seed 1932 reproduced exactly (medians 2.62, 306, 1,798, 2.53;
  falls of 50% from a peak 0 / 91.5 / 100 / 100; of 80% 0 / 9.4 / 90.0 / 100; below start 0 / 0.3 / 3.0 / 47.9).
  Independent generator: 0 / 91.6 / 100 / 100; 0 / 9.4 / 90.0 / 100; 0.0 / 0.2 / 3.0 / 47.2; same medians (they
  equal the 100-win path). The single path (90 wins, longest losing run 12, end values 1.85, 21.5, 10.9, 0.00015;
  worst falls 13.8%, 75.1%, 96.1%) reproduced.
- Overestimated win rate table: 3.04 / 0.44 / -2.09; 2.32 / 0.96 (0.966) / -0.37; 0.39 / 0.21 / 0.04. 250 trades at a
  true 30% and 16% risk leave 0.51% of the account. Standard error 4.9 points. Ten losses: 9.6%, 56.6%, 82.5%.
  Eight straight losses somewhere in 250 trades at 40%: 82.5% (the primer's "four in five").
- Position size: $500 / $2 = 250 shares = $10,000; 16% = $8,000 = 4,000 shares = $160,000 = 3.2 times the account.
- Costs: the primer's cost is 23.5% of R (0.235R), expectancy 0.35R to 0.115R. Kelly after costs: 6.5% is the share
  of capital lost on an average loser; as a planned risk unit it is 5.3%. The post now says both.
- Warrant hedge: all seven outcomes right; break-evens at $10 and $40; best case $1,500 at $25.
- Record: 14.82 over 230 months = 15.10% a year; 6.45 = 10.21%; 4.45 = 8.10%. At 19.1% a year $1 becomes $28.51.
- Statistical arbitrage: 2/3% x 1.5 x 2 x 25 = 50%. Binomial figure: 45.1, 34.5, 10.3, 0.003%.
- Berkshire: high $84,000 (June 1998), low $40,800 (March 2000), -51.4%. 1982 high $790; first week trading at
  $982.50 is the week of 28 March 1983 (range 950 to 985). The early Yahoo bars have real highs and lows.
- Charts: every mark true of its bar. 1987: record close 25 Aug, -20.5% on 19 Oct, -21.8% for October, closing low
  4 Dec. Meta: results after the close on 2 Feb 2022, -26.4% on 3 Feb, tenth session 17 Feb, closing low 14 March.

## (b) Sources fetched

| Source | Result |
|---|---|
| United States v. Regan, 937 F.2d 823 (law.resource.org), full text | Supports the appeal paragraph. Thorp not named. Mahoney dissent on the tax counts |
| 946 F.2d 188, full text | Supports the amendment: conspiracy vacated for four; counts 48 to 53 affirmed for Newberg and Zarzecki |
| 858 F.2d 115 (2d Cir. 1988), full text. New | Indictment 4 Aug 1988, six names and roles, charges, "one of two managing general partners", the partnership not a defendant |
| SEC ALJ initial decision, In the Matter of Bruce L. Newberg, 1 Sep 1993. New | Settles 1992: remanded charges not prosecuted and dismissed; sentences (not convictions) of Newberg and Zarzecki vacated on 4 Sep 1992 |
| UPI 31 Jul 1989 and 8 Jan 1992 (WebFetch; curl gets a bot check) | Support verdict, 64 counts, sentences of three to six months, fines $50,000 to $275,000, charges dropped against four named people |
| Princeton Info, 14 Jun 2017, full text | "Thursday, December 17, 1987", 50 agents, 300 boxes, the memoir quotation, $1.4m to $273m. Only source for the day |
| Wilmott profile (PDF) | 1,382% and 15.1%, 545% and 10.2%, 345% and 8.1% (no net or gross label); the formula quotation; Black's letter; December 1987; offer to run the firm; LTCM; Kimmel |
| Thorp 2003 (PDF) | Blackjack trip, full Kelly at full scale, $250m and convertibles, 25% question, October 1987 sentence, reversal study, bet arithmetic, end of 1988 |
| Thorp, Kelly paper (PDF) | Half Kelly: 3/4 of growth; ever losing half the starting capital 1/2 against 1/8; "most people strongly prefer"; edge estimates too high; Shannon 1960 |
| Statistical Arbitrage parts V and VI (PDF) | Griffin and Meyer sentence; the eighth; simulation first; 18% net; 21.10% and 7.11%; fees; reason for closing |
| Tim Ferriss transcript, full text | Three down months under 1%, "just under 20 percent"; Berkshire in 1982 at 982; Madoff review 1991; walking |
| Novel Investor | Madoff details (160 trades, half absent, two accounts) as quoted from Thorp's 2009 piece |
| Motley Fool, 26 Jan 2017 | Memoir: first Berkshire purchase 1983 at $982.50; 19.1% without a label |
| 7 Circles summary of Schwager's chapter (WebFetch) | "19.1% (15.1% after fees)"; 227 winning and 3 losing months |
| edwardothorp.com about and book pages | Present tense, lives in Newport Beach; no free PDF of Beat the Market; the book's own claim |
| Wikipedia entry (lead only, revision of 6 Nov 2026) | No death date |
| Thorp 1998 wearable computer paper; Jegadeesh, Lehmann, Khandani and Lo abstracts; Kelly simulations paper | Support the text; two wordings tightened |

Not reachable: CourtListener and Justia (bot check), Washington Post and NJBIZ (403), the memoir and Beat the Market on
archive.org ("item not available"), Google Books (quota), Black and Scholes 1973 (scan without text). Three web
searches used.

## (c) Changes (19 in the post, 7 in the fact sheet)

1. Legal, 1992: "the trial judge set aside what was left ... (not verified)" -> the judge vacated the sentences of
   Newberg and Zarzecki on 4 Sep 1992; their convictions on seven counts stood; remanded charges dismissed (SEC ALJ).
2. Legal: "Thorp was not charged and was not accused of wrongdoing" moved to the paragraph where the case is first
   described; support paragraph rewritten around the three opinions.
3. Legal, verdict: the reversal is now in the same sentence as the convictions.
4. Legal, indictment: names as in the opinion; charges and allegations from 858 F.2d 115 (tax-loss trades and
   parking); the stock manipulation moved to the appeal point where the opinion puts it.
5. Legal, search: day given as one press account's; timeline entry changed from "17 December 1987" to "December 1987".
6. "The partnership stopped trading and was wound down" -> "was dissolved; Thorp dates its end to the close of 1988".
7. Criticism: "ended in a criminal trial" -> adds that most convictions were later vacated; Rein's words paraphrased.
8. Record: 19.1% gross / 15.1% net and 227 / 3 now sourced to Schwager through a summary plus Thorp's 2022 words;
   growth of $1 at 19.1% added ($28.50).
9. Record grade: says the outlets cite Thorp, not investor letters, so B rests on circumstances and is C on a strict
   reading; "at least one academic" -> an academic who has written papers with him; "prosecutors ... never alleging
   that its returns were false" -> none of the charges in the opinions concerns reported returns.
10. Method grade: "Kelly sizing: a proved theorem" -> M2 as the nearest grade (table, evidence section, fact sheet).
11. Beat the Market: description marked not verified against the book; the book page's own claim added; the example
    labelled an illustration not taken from the book; hedge ratio defined both ways.
12. Option formula: quotation marks removed from "guessed" (second quotation from one source); priority stated as
    his account; Black's 1973 letter added as Thorp reports it; the Black and Scholes passage marked as read in
    quotation. Edge table and "cannot be copied" now say "by his account".
13. Costs and Kelly: 6.5% explained, 5.3% as a planned risk unit added, cost given as the primer's 23.5% of R.
14. Simulation: sub line and text now say falls are from a peak, unlike Thorp's "half the starting capital".
15. "one of the lowest-cost traders of the day" (no source) -> "at an institution's commission rates".
16. Closing of the second fund: "two reasons: returns had come down" (not in the column) -> the one reason he gives.
17. Kelly simulations and Jegadeesh sentences reworded to what the papers say; Lehmann's cost point added.
18. Berkshire: chart note corrected (the rise ran from late August to December 1983, by placeholder); 1998 to 2000
    fall stated as high to low; "held for decades" -> "by his account"; uninterrupted holding marked not verified.
19. Status row cites his own site; playbook size rule, computing date ("early 1980s"), Sources and Not verified lists
    updated.

Fact sheet: new sources (R0, ALJ, HFMW summary, TF full text, his site); 1992 entries corrected; Thorp's absence
from the opinions stated; scorecard line 6, record line and method line corrected; closing reason corrected; Not
verified list updated.

Charts changed: only the note of the Berkshire chart. No mark, date or level was changed.

## (d) Doubts that remain

1. The day of the search (17 December 1987) rests on one press article drawing on Stewart's book; no court document
   with the day could be opened. The post says so.
2. 19.1% before fees and 227 winning months were read through a third-party summary of Schwager; the memoir and the
   book were not opened. The record stays self-reported; grade B is generous under the protocol's wording.
3. The $155,000 fine in the SEC decision is not said to be per person; the post repeats the source's wording.
   UPI's January 1992 report names four people; the dismissal for Smotrich rests on the SEC decision's wording.
4. Beat the Market and Black and Scholes (1973) were not read in the original.
5. The post is 6,852 words, about 350 over the brief's upper limit, after the legal and sourcing additions.
6. Whether Thorp still holds Berkshire, and his activities in 2026 beyond his site's present-tense description.
