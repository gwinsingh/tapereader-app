# Review: Mark Cuban (posts/2026-11-29-mark-cuban.md)

Reviewed 29 November 2026. Verdict: ready to publish after the corrections below. `node scripts/blog/build.js --check
--only mark-cuban` passes (3,986 words, 9 figures; notes only for the two planned posts, Thiel and Andreessen).
Web searches used: 3 of 3. Everything else was fetched from known addresses.

## (a) What was recomputed

Scripts: `calc.js` and `daily.js` in the session scratchpad.

- Holding: 9,479,880 x 0.7722 = 7,320,363; x 2 = 14,640,727 (matches). With the S-4 count of 31 May 1999, 9,450,080
  shares: 7,297,352 and 14,594,704. Both round to 14.6m. The retold strikes and the $95 are on the basis AFTER the
  February 2000 split (as traded in October 1999: 7.3m shares, $190, strikes $170 and $410).
- Payoff on the retold terms, 14.6m shares: $95 = $1.387bn; floor $85 = $1.241bn; cap $205 = $2.993bn; first-loss
  $146.0m (10.5%); given up at $237.50 = $474.5m; at $13 unhedged $0.190bn, gap to the floor $1.051bn; cap is +115.8%
  from $95; $20m = 1.44% of the holding. All match the post. Added: at $9.50 (first week of October 2002) the gap is
  $1.10bn; the puts' largest possible value at the low of $8.02 is $1.12bn.
- Both line figures: every value recomputed or compared with the 10-K tables; all match.
- Black-Scholes check (S 95, 3 years, r 6%, no dividend): put 85 and call 205 are equal at about 61% volatility
  (call 22.63, put 22.56). Matches the note.
- First-day rise 62.75 / 18 = +248.6%. $33m / $1,390m = 2.4% ("about 2%"). 600,000 x $1.215 = $729,000; 9.3% drop.
- Stocks, from the Yahoo chart endpoint: Netflix 5.10 to 60.93 = 11.9x; S&P 500 1,886.76 to 7,297.49 = 3.9x; Amazon
  254.12 against 25 / 30 / 35 = 10.2x / 8.5x / 7.3x; S&P 500 from 2,043.94 = 3.6x. All match.
- Daily Yahoo closes 1999 to 2002 from an archived Yahoo Finance file, restated to the post-split basis (Adj Close
  x 2). Its quarterly high and low closes for 1999 and 2000 agree with the 10-K tables to within $0.02, which
  validates the file. Results used in the post: 7 Oct 1999 $95.12; no close above $92.34 from 20 July to 6 Oct 1999;
  eight closes above $205 (22 Dec 1999 to 10 Jan 2000); peak $237.50 on 3 Jan 2000; last close at or above $85 on
  9 Oct 2000; 1 to 9 Oct 2002 $9.08 to $9.98; April 1999 range $81.84 to $109.56.

## (b) Sources fetched

Supported the claim:
- Broadcast.com 10-K405/A (9,479,880 shares, 25.6%; 1998 revenue $22.4m, net loss $16.4m); prospectus ($18, 2.5m
  shares); merger agreement (0.7722, pooling of interests, stop-transfer clause).
- **New primary sources:** Yahoo Form S-4 of 8 June 1999 (Cuban signed an affiliate agreement: no sale, no option, no
  short or put-equivalent position until Yahoo publishes results covering 30 days of combined operations, expected
  October 1999; holding 9,450,080 shares at 31 May 1999); Yahoo 8-K of 20 July 1999 (merger completed); Yahoo 8-K
  filed 7 Oct 1999 (third-quarter results released 6 Oct 1999). Together they document the six-month wait.
- Yahoo 10-K for 1999, 2000, 2001, 2002: all 32 quarterly prices in the figure match; split effective 14 Feb 2000.
- SEC Litigation Release 20810 (complaint, 600,000 shares, $750,000, 9.3%) and 22855 (jury found him "not liable",
  16 Oct 2013, nine jurors); Fifth Circuit opinion of 21 Sep 2010 (vacate and remand; describes the district court's
  reasoning; cites 634 F. Supp. 2d 713 (N.D. Tex. 2009)); Reuters via HuffPost (two-week trial, 3 h 35 min, $7.9m);
  the statement of 17 Nov 2008 on his blog (signed by his lawyer).
- Voyager: the court's order itself (ECF 363, Karnas v. Cuban, signed 26 Dec 2025, entered 30 Dec 2025): dismissed
  for lack of personal jurisdiction, "without prejudice and without leave to amend", merits not reached. Baker
  McKenzie note (6 Jan 2026), The Block (31 Dec 2025 and 24 Jun 2026), crypto.news (24 Jun 2026), ClassAction.org
  (filing date, the three settlements of $2,425,000).
- Mavericks: NBA.com (approval, buyers, $285m in 2000, note on October 2026), ESPN 2010 ($285m agreed 4 Jan 2000),
  Forbes profile ($6.8bn on 29 Nov 2026, 58% for about $2bn), Front Office Sports 16 Jul and 8 Aug 2026, Texas
  Lawbook 11 Aug 2026, Sportcal 13 Aug 2026.
- Landmark (Deadline, 4 Dec 2018) and HDNet / AXS TV (Hollywood Reporter, 9 Sep 2019): both opened this time.
- Fast Company 2002 (archive), Business Insider 2020, the 2006 blog, 24/7 Wall St. 2026, his blog posts of 2004,
  2006, 2008 (all quotations found), CNBC 20 May 2025 ($33m, $35m, $250m, $61.9m, 200 deals), TechCrunch 2022,
  Fortune 2024 and 2025, TheWrap 16 May 2025, CNBC 22 Jul 2022 (Breathometer), IBTimes 2019, GOBankingRates (two
  pages), Decrypt 2021, The Block 2021, Fortune 18 Sep 2023, CNBC 2017, 2024 and 2026, Biography.com (birth).

Did not support the sentence as written (corrected, see c): Business Insider does not give the three-year term;
the 3 Jan 2006 blog post does not hold the deposits-and-Treasuries advice or "trader, not an investor"; TechCrunch
gives "nearly $20 million", not $19.85m, and no May 2015 cut-off.

Not reachable: stooq and CourtListener's API (bot check or login), Britannica (403), the district court's 2009
opinion, any 1999 or 2000 press report of the collar (one search, nothing contemporary).

## (c) Changes made

Post:
1. Status 2026 (stale): "goes to court for records on the arena" → the petition was filed in July 2026, answered
   with a request for arbitration, and withdrawn without prejudice in the week of 10 August 2026; no lawsuit found.
   Timeline entry changed to match. Buyers named exactly (Miriam Adelson, Sivan and Patrick Dumont).
2. Voyager: "dismissed ... because the plaintiffs had not shown sufficient ties to Florida" → order signed 26 Dec,
   entered 30 Dec 2025, lack of personal jurisdiction, without prejudice, merits not reached, cited to the order;
   "three other promoters settled" → three athletes agreed to settle, Cuban and the team did not; the claims are
   worded as the plaintiffs' allegations; denial of reopening on 27 May 2026 added.
3. SEC case: "a jury finds for him" → "finds him not liable" in both timelines and in a new first sentence of the
   paragraph; "civil" added; the 28 June 2004 conversation is now worded as the SEC's allegation; "July 2009" → "2009";
   "two-week trial" → "two to three weeks"; "his reply" → "the reply from his lawyer"; Release 22855 added.
4. The hedge: added the S-4 ban on selling and hedging, the end of the ban on 6 October 1999 and the close of $95.12
   on 7 October 1999; replaced the paragraph that offered two candidate periods; stated the pre-split equivalents;
   said that the three-year term is in the 2006 blog alone; added his differing 2020 account of the first step;
   labelled the payoff numbers an illustration on retold terms (text, figure subtitle, Limits); added the October
   2002 closes; "gone within a quarter" → eight closes above $205, the last on 10 Jan 2000.
5. "Documented against retold" figure: two documented items added; "ranks among the ten best trades" → "was called
   one of"; the comment on his 2026 remark reworded with the arithmetic; note now names both checks and says neither
   is proof; source link now the S-4.
6. Price figure: marks and note updated (says the bars are quarterly ranges, adds the daily-close findings).
7. Breathometer tile: now "About $1m, by his own estimate" with the on-air deal ($1m from five investors, $500,000
   his, per the founder); one sentence with both sources added. Agrees with the O'Leary post.
8. Shark Tank: totals labelled "his estimate to CNBC, May 2025"; the conflicting TheWrap remark added; Sharkalytics
   tile → "85 deals, nearly $20m ... as quoted in July 2022".
9. Landmark and AXS TV: "(not verified)" removed, dates, buyers and links added. Timeline: Magnolia Pictures removed
   (Wikipedia only).
10. Small: Forbes date 28 → 29 Nov; "owns ... Cost Plus Drugs" → "co-founded"; 27% "as reported in July 2026";
    birth date with Biography.com; "then a record" → "by his account"; completion date 20 July 1999 with the 8-K;
    1998 revenue and loss in the edge table; Titan wording (project, not "lending scheme"; "days later"); 2006 advice
    re-cited to the post that holds it; listed options "up to about two years" → "two or three years".
11. Cut as weak: the gold and bitcoin paragraph, the "hedge fund started on my results" paragraph, the buy-and-hold
    clause, the sentence on how he raised cash for the team, the tenth figure ("three ways to treat a gain", replaced
    by one sentence). Sources section shortened.

Fact sheet: reviewer's block of primary records and daily prices in section 0; Voyager order; SEC release 22855;
arena petition update; Landmark, HDNet and Breathometer entries; scorecard lines 1 and 6 reworded (scores unchanged:
3, 5, 6, 6, 2, 6); "Not verified" list brought up to date.

## (d) Doubts that remain, most serious first

1. The collar's terms (strikes, term, zero premium, counterparty, date) still rest on an unsourced 2006 blog and on
   Business Insider. The new records make them more plausible but do not prove them. No 1999 or 2000 press report
   was found; a newspaper archive search (Factiva, ProQuest) was not possible here.
2. Length: 3,986 words against a target of 3,200. The corrections added about 500 words net after cuts. Further
   cuts would have to come from required sections.
3. Current status: the 27% stake is from a July 2026 report; nothing later than August 2026 was found on the arena
   dispute, and nothing after June 2026 on the Voyager appeal.
4. The daily Yahoo prices come from an archive copy of a Yahoo Finance file, validated only against the 10-K
   quarterly highs and lows.
5. The month of the 2009 district court ruling and the record status of the 1998 listing were not confirmed from
   opened sources (worded accordingly).
6. "Words against practice" is the post's own observation, not a named critic's; it is worded as a contrast between
   documented statements.
7. The Texas Lawbook link text says "dismissed" in its address while the article says the petition was withdrawn;
   only the unpaid part of the article was read.
