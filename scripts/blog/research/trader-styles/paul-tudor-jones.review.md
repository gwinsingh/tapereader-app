# Paul Tudor Jones: review

Reviewed 29 November 2026. Post `posts/2026-11-29-paul-tudor-jones.md`, fact sheet
`research/trader-styles/paul-tudor-jones.facts.md`. Verdict: ready to publish after the corrections below.
`chart.js --check --refetch`: 4 price figures, 0 problems, stored bars match a fresh download.
`build.js --check --only paul-tudor-jones`: passed (7,114 words, 15 figures; three notes for the allowed links to
posts not yet published).

## (a) Recomputed

All with a node script of my own on closes parsed from `chart.js --bars` listings.

- **200-day rule, S&P 500, 30 Sep 2021 to 30 Jun 2023.** Ten exits and returns, on the dates in the fact sheet. Nine
  bought back higher (+0.01% to +3.00%; the seventh, 5 Dec 2022 to 13 Jan 2023, by 0.25 points), one 9.09% lower
  (8 Apr to 30 Nov 2022; lowest close 3,577.03, 20.3% under the exit). The nine compound to −11.03%. Rule +1.11%,
  hold +3.32%; worst fall 19.7% against 25.4%. All as in the post. Convention: first close under the 200-day simple
  average after a close above; first close back above; both trades at the close of the signal day; no dividends,
  interest or costs. With each trade one session later: rule −3.16%, worst fall 23.1%. The post now states the
  convention and this sensitivity.
- **2000 to 2003.** 17 round trips, 14 higher; rule −6.68%, hold −24.32%; worst fall 25.1% against 49.1%. Confirmed.
  One session later: +3.56%, worst fall 18.2% (added in brackets).
- **1987.** First close under the 200-day average since 19 Nov 1986 on 15 Oct 1987 (298.08 against 298.60); 15 to 19
  Oct −24.6%; record close to 19 Oct −33.2%; back above on 6 Jun 1988; above the August 1987 close on 26 Jul 1989.
  Confirmed.
- **2025 example.** 14 Mar close 5,638.94 above the 13 Mar high 5,597.78; high of 25 Mar 5,786.95 = 1.10R; stop
  5,504.65 first broken on 31 Mar; second entry 5,287.76, stop 5,101.63, target 6,218.41 first touched on 2 Jul
  (30 Jun high 6,215.08, 1 Jul 6,210.78). Sizes $41,991 and $14,204. 200-day exits and returns in 2025 as stated.
  Confirmed.
- **1929 and 1987 line figure.** All 462 values recomputed from the closes: no difference. Correlations over 250
  sessions: levels 0.91, daily changes 0.11, five-session changes 0.02 (non-overlapping). Worst days at +30 and +31
  (1929) and +38 (1987). Rebound high 10 Apr 1930; lowest close 1 Jun 1932, 86.2% under the peak. Confirmed. Found:
  Yahoo's 1929 series has no Saturday sessions and its highest close is 16 Sep 1929; said in the post now.
- **Since 7 May 2020.** Bitcoin 5.97x to 5.98x (the 29 Nov bar is in progress), worst fall 76.6%; three halvings from
  a closing high (Jun 2021, May 2022, Jun 2026). Nasdaq 100 2.94x, 35.6%. S&P 500 2.53x, 25.4%. Gold 2.13x or 2.15x:
  Yahoo returned 3,639.6 or 3,668.5 for 27 Nov depending on the download window. Said in the figure's note.
- **Arithmetic.** 65% loss needs +185.7%; $1,000 to $17,482 over 4.16 years = 98.8% a year; expectancy table;
  break-even 16.7% and 17.0% with cost; losing-run chances (93.4, 50.8, 18.5; 20.5, 1.6, 0.1); drawdowns (9.6, 18.3,
  26.1; 7.8, 10.3, 11.0). All confirmed.
- **Form 13F for 30 Sep 2026** (infotable.xml downloaded): 3,509 lines, $76.62bn, 781 put lines $32.90bn, 979 call
  lines $20.64bn, 69.88% options; bitcoin fund 1,363,567 shares, $64.55m. Confirmed.

## (b) Sources fetched

Supported the claim:

- New York Times, 5 Mar 2014 (archived copy): 125.9% after fees in "his main hedge fund" in 1987; 87.4% in 1990;
  2008 a 4.9% loss, "its only down year"; close to 19.5% a year for Tudor BVI Global to late 2013; 2010 to 2012
  averaged 5%; 2013 +14.3%; Jones about 20% of the positions; 35 portfolio managers. It does not mention put options.
- New York Times, 13 Oct 2007 (archived copy): the film, what it shows, November 1987 showing, the director's
  statement; 200% "for his investors" in 1987; 26% a year since 1986.
- Bloomberg oral history, 16 Oct 2017 (archived copy): Borish, "the Tudor Futures Fund made 200 percent" in 1987 and
  62% in October; bonds earned more in total than index futures; his account of the analogue.
- Forbes 2006 (archived): 201% gain; worst year to then 2000 at 11.6%.
- Robbins interview, two excerpts (trendfollowing.com, Stansberry): 200-day statements, 1987 answer, five to one,
  20% hit rate, the rule for his children. The one quotation is in the first excerpt only.
- Current 2009; CNBC 2012; InvestmentNews 2007 (24.2%, $10bn, 5.5%); Reuters via Fortune 2016 (18%, 15%, $11bn);
  Institutional Investor 2003, 2008, 2010, 2015, 22 Aug 2016, 2018, 2025, 2026; CNBC 2016; FA-mag 2016; Forbes
  profile ($17bn, $8.1bn, age 72); Form ADV of 6 Nov 2026 (483 employees, co-chairman and chief investment officer,
  $106.84bn, the 2023 exchange fine); SEC News Digest 12 Sep 1996; Baltimore Sun 1991; UPI 1992 (through WebFetch);
  Market Folly 2008; CoinDesk 28 Apr 2026 and CEOWORLD 27 Nov 2026 (through WebFetch); the May 2020 letter (PDF);
  Federal Reserve History; Robin Hood.

Not opened or not supporting:

- Robbins's book and Schwager's book on archive.org are lending-only; the text search refused. Google Books answered
  with a quota error and then a bot check. Not pursued.
- Mallaby's sentence on Borish: the publisher page linked does not carry it. Turned into a paraphrase.
- BLS page refused automated access (the 9.1% figure is left as the author had it).
- Morningstar India (quoting Bloomberg, 2016): −4.8% for 2008, 26% a year 1987 to 2007, 5.3% a year 2008 to 2015.
- Searches: 2 used. A third was refused by the permission system; none after that.

## (c) Changes to the post

1. Film paragraph rewritten from the New York Times of 2007: shot in the year before the crash, shown November 1987,
   shows Jones over a 1987 against 1929 chart; "widely described" removed; the rights rumour worded as a rumour.
2. Analogue: a paragraph and the figure's sub and note now say the data are Yahoo's series (90-share index before
   1957, no Saturday sessions in 1929, highest close 16 Sep 1929) and what the overlay cannot show.
3. Mallaby's direct quotation turned into a paraphrase; Borish's own 2017 account added beside it.
4. 200-day rule for 2022: counting convention stated; the quarter-point return noted; next-day execution result
   added (−3.2%, worst fall 23.1%); the same for 2000 to 2003 (+3.6%). Chart note reworded to match.
5. Options: "bought put options on Japanese shares" is not in the New York Times article. Now: 87.4% in 1990 as
   Japan fell (sourced), puts "(not verified)".
6. 2008: −4.5% from a blog replaced by −4.9% (New York Times, investor material), with 4.8% and 4.5% as other reports.
   Record chart value changed from −4.5 to −4.9.
7. New paragraph "The year 1987: two figures, two funds": about 200% = Tudor Futures Fund (Borish; Forbes 201%; New
   York Times 2007), 125.9% after fees = the main fund of the 2014 investor material, Tudor BVI Global by inference.
8. Record chart: sub and labels corrected (1987 and 1990 are verified and are the "main fund"); 2000 (+11.6%) and
   2013 (+14.3%) added; note and source rewritten.
9. Long-run averages: 26% (New York Times 2007) set beside 24.2%; what the figures do not say (compounded or not,
   after fees or not). "No losing year before 2008" now sourced (Forbes 2006, New York Times 2014).
10. Slow decade: the implied 3.5% to 4.7% (own arithmetic on two averages) replaced by reported figures.
11. October 1987: fund named; Borish on bonds earning more than index futures.
12. Bitcoin: "closed at 59,447.64 on 29 November" changed to "stood near 59,400", bar in progress. Chart mark for
    the letter changed from "buy" to "note" (the fund's trades are not public). Gold's two values noted.
13. Smaller: college source; timeline entry for 1987; trend system "buys" to "goes with"; Daniel and Moskowitz
    described as in the abstract; "the man against the firm" given the 20% figure; Druckenmiller wording matched to
    his post; the unsupported clause that Jones cites Livermore removed; grade paragraph; Robbins quotation
    attributed to the first excerpt; Sources and Limits rewritten.

Fact sheet: reviewer blocks added (film, 1987 figures, New York Times 2014 contents, Bloomberg 2017, averages, the
recount); Institutional Investor rank 25 corrected to 24; scorecard lines 1 and 3 and the record line reworded
("after fees" removed from the 24% line); "Not verified" rewritten.

## (d) Doubts that remain

1. Which fund made 125.9% in 1987. The New York Times says only "his main hedge fund". Tudor BVI Global is an
   inference and is marked as one.
2. The Robbins quotation rests on one web excerpt, and Mallaby's criticism on an excerpt the reviewer could not
   reopen. Neither book was opened.
3. The long-run averages (24.2%, 26%, 19.5%, 18%) are press reports of the fund's own figures; compounding and fees
   are not stated in any of them.
4. The 1929 peak: Yahoo's series puts the highest close on 16 September 1929 and has no Saturdays. Other sources may
   date it earlier. The figure's conclusions do not depend on a few sessions.
5. Schwager's chapter was not reopened; the rules, the cotton story and the one long quotation were checked only
   against the fact sheet.
6. Length: 7,114 words, above the 6,500 target, because both 1987 figures, the counting convention and the data
   caveats were added.
7. Bitcoin and gold figures move with the download (an unfinished daily bar; a contract roll).
