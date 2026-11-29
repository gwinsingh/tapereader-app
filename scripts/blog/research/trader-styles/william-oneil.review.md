# Review: William O'Neil (trader styles)

Reviewed 29 November 2026. Post `posts/2026-11-29-william-oneil.md`, fact sheet `william-oneil.facts.md`.
Verdict: **ready to publish** after the corrections below. `chart.js --check --refetch`: 6 price figures, 0 problems,
stored bars match a fresh download. `build.js --check --only william-oneil`: passed (7,123 words, 14 figures; the two
notes are the allowed links to `/blog/jesse-livermore` and `/blog/mark-minervini`). Front matter as required,
`draft: true` left in place. No "you" or "your" in the post.

Searches used: 2 of 3. Everything else was fetched from known addresses.

## (a) Recomputed

All with node scripts on Yahoo's chart endpoint (the scripts were temporary; the rules are written out here and in the
fact sheet so they can be rebuilt).

- **FFTY against SPY** (flag 3). Dividend-adjusted closes, from the close of the first daily bar, 9 April 2015, to the
  close of 27 November 2026 (11.64 years). FFTY +24.49%, 1.90% a year. SPY +321.25%, 13.15% a year. Year-end values
  of the line figure, the 2022 fall of 51.1% and the worst fall of 59.5% (23 September 2021 to 27 October 2023) all
  match the post. Cross-check against a primary source: the fund's SEC summary prospectus of 23 April 2026 gives
  3.72% a year at net asset value from 8 April 2015 to 31 December 2025 against 13.71% for the S&P 500 Total Return
  Index; the same script to 31 December 2025 gives 3.70%. So the method of calculation is sound.
- **The rough count of breakouts** (flag 5). The author's script was not kept, so the count was rebuilt from a rule
  that is now written out in the post and the fact sheet. 27 hand-picked later leaders, 2003 to 2023: 143 signals,
  57 wins, 78 losses, 8 unresolved, 42.2% winners of the 135 resolved (author: 138, 54, 74, 10, 42%). Variants ran
  from 40.8% to 43.6%, so the share is stable. Without the volume condition it was 43.3%.
- **Chart facts.** Apple: cup −23.0% (25.01 to 19.25), handle −12.6% (24.84 to 21.70), first trade and first close
  through $24.94 on 4 March 2004, pullback low 25.22 on 23 March, never under the pivot, first high over $29.93 on
  7 June, −8.3% from the 5 March high. Google: pivot day, first +20% (4 October, 13 sessions), first +25%
  (13 October), +47.8% at the eight-week close, −16.7% from the high, −12.4% from the close of 3 November.
  Nasdaq 2007: distribution days on 3, 11, 15, 16, 19, 24 and 25 October; rally attempt from 27 November, day seven
  on 5 December (+1.78% on higher volume), low undercut on 4 January 2008. S&P 500: day one 21 November 2008, day
  four (26 November) rose on lower volume, day seven 2 December (+3.99%, higher volume), undercut 27 February 2009,
  −20.3% to 9 March; March 2009 signal on day five for the S&P 500 and day three for the Nasdaq. Netflix: base
  −20.3%, first trade through the pivot on 20 January 2021, both stops first hit on 27 January, low of 19 May 2021
  16.8% under the pivot.
- **Arithmetic of the method.** Recovery from 8% and 50% losses; 0.8% and 1.6% of capital; 501 shares and $12,495
  at a 1% risk; pyramid average $25.35 (+1.65%); break-even one in four and +2.5% (0.33R) at one in three; the
  expectancy bars; streak chances 13.2%, 3.9%, 1.7%; ten losses of 1.6% = 14.9%, 17.5% to recover; costs 0.03R and
  0.13R, break-even 26.25%; O'Neil Fund +13.4% and −47.4%. All correct.

## (b) Sources fetched

| Source | Result |
|---|---|
| Open Library search-inside snippets, about 70 exact phrases across the 1988, 1991, 1995, 2002 and 2009 editions, 24 Essential Lessons, The Successful Investor, the short-selling book, Galgani 2013, Saito-Chung 1996, Morales and Kacher, Market Wizards, Mayer, Kaplan and Welles, Watkins | Supported: C (18 or 20%; 25 to 50% in 2009), A (25% in each of three years, return on equity 17%), S (25 million shares, 1988), prior uptrend 30% (every edition), cup 7 to 65 weeks, handle 10 to 15% (1988 to 2002), pivot plus 10 cents (1996 and 2013), volume 50% (every edition; "40% or 50%" once in 2009; 40 to 50% in 2013), chase limit 5% (2000, 2013) and "5% or 10%" (every edition), 7 or 8% absolute maximum (every edition), average loss 5 or 6%, 3 or 4% in a bear market (2002), 20 to 25% (2004), eight weeks (both wordings), pyramiding sums (2000), 10-week line, short-sale timing, distribution counts (1996, 2000, 2009, 2013), follow-through 18 or 20 Dow points (1988 to 1995), 1% (2000), 2% (2002), "moved the requirement up" (2009), Day 3 in March 2009 (Galgani), one or two in ten, 40 to 60% pullbacks, ten losers in a row, the Mayer, Kaplan and Welles and Schwager quotations, Ryan's 161%, the 1967 and 1968 fund returns. Not found: 0.2% for a distribution day, 25 to 50% for a climax run, the 2004 "three to five" wording, the fund's 1969 and 1970 returns |
| Bloomberg obituary (reprint) | Supports birth date, career, the "20-fold" quotation, fund assets, New USA, Malkiel. Says "Oklahoma", not Oklahoma City |
| Investor's Business Daily obituary page | Republished 28 May 2024 as the first anniversary: fixes the death date, mentions the Air Force |
| News Corp release in its SEC filing | $275m, announced 25 March 2021, "agreed to acquire", nearly 100,000 digital subscribers |
| FINRA BrokerCheck report, firm CRD 894 (PDF) | Primary source for the 2023 matter: 11 May 2023, censure and $30,000, without admitting or denying the findings; three older small events; firm formed 7 November 1963 |
| CapForce IBD 50 ETF summary prospectus, SEC, 23 April 2026 | Primary source for the fund: index description, cash position, start date, active management before November 2017, turnover 1,209%, fee 0.80%, official returns |
| CAN SLIM Select Growth Fund prospectus, SEC | 7.82% against 13.12%, 50 to 100 positions, up to 80% cash: supported |
| Hanna, 14 January 2008 and 21 July 2008 | Supports 55% and 45%, and reports the newspaper's change from 1% to 1.7% |
| Crossref record of Olson and others, 1998 | Supports 1.81% a month, higher volatility, weaker second half |
| Firm's memorial site | "youngest person ever at that time", fund launched 1965, 115.6%, over 4 million copies |
| AAII article, altswire report | Behind bot checks; not read. AAII is dated as in the published primer |

Charts documented for the trader, three sources confirmed (flag 6): Apple, February 2004 (2009 edition, cup-with-handle
passage) and "Apple 2004 Cup-with-Handle" (Galgani); Google, September 2004 (2009 edition); October 2007 distribution
days (2009 edition); 12 March 2009 (Galgani).

## (c) Changes made (24 in the post)

1. **FFTY description corrected.** "It stays fully invested through every distribution-day count" was wrong: the
   prospectus says the index may hold cash when fewer than 50 shares qualify. Rewritten from the prospectus, with
   what the record does and does not prove.
2. FFTY bullet: sourced to the SEC prospectus instead of a press rewrite; start 8 April 2015; active until
   20 November 2017; turnover; official 3.72% against 13.71% added.
3. FFTY figures: sub and notes now state exactly what was measured, from which close to which close.
4. **Rough count replaced by the recount**, with the full list of names, the exact rule, the definition of a win,
   and the label "own calculation on a small, hand-picked sample".
5. **FINRA matter**: date 11 May 2023, "without admitting or denying the findings", primary source; the three older
   events added. The old text said the status of the findings was unknown.
6. **Follow-through thresholds** (flag 2): 1.7% now attributed to Hanna's report of January 2008; about 1.25% marked
   "(not verified)"; timeline figure, text and the Nasdaq chart note changed to match.
7. "right once and wrong twice": the primer ties it to a 25 to 30% profit figure; said so.
8. Prior uptrend of 30%: "(not verified)" removed, confirmed in every edition.
9. Volume condition and chase limit: editions stated correctly.
10. Eight-week rule: which edition has which wording.
11. Climax top: wording follows the 2002 and 2009 editions; "25 to 50%" marked "(not verified)".
12. Distribution day: the 0.2% threshold marked "(not verified)"; the 1996 and 2013 counts added.
13. Google chart: "the high of the run" was false (the window's high is in January 2005): now "the high inside the
    eight weeks". Sub line now says the book lists Google as a high tight flag precedent.
14. Nasdaq chart: "in the morning" removed (not readable from daily bars); sub line reworded.
15. S&P 500 chart: sub line no longer says O'Neil documented March 2009; text says the December 2008 reading is the
    note's own.
16. Nasdaq count: the seventh day (3 October) and the counting rule added; "he does not list the days".
17. Apple: the handle's low is slightly under the cup's midpoint; the pivot is the note's application of the rule.
18. Hanna paragraph: the January 2008 counts (35 of 64, 29 of 52) added.
19. O'Neil Fund: snippet label made explicit in text and figure; the inference about when the money arrived hedged.
20. 1962–63: the 1969 books "repeat his account and do not check it"; regulator's dates for the firm added.
21. Birth place "Oklahoma" as in the cited sources; death date sourced.
22. News Corp: "agreed to buy", announcement date in the timeline; "marketing" softened to "a seller's claim".
23. After losses: Schwager interview remark on five or six stops in a row added. Table rows "Longest losing run" and
    "all editions" corrected. Mayer paraphrase corrected.
24. AAII date aligned with the primer (July 2023); summary line, investing paragraph and Sources list adjusted.

Fact sheet: the same corrections in sections 2.1, 2.4, 2.5, 2.8, 2.9, 2.11, 2.18, 2.20, Charts, Scorecard (line 6 and
the record line) and Not verified. Scores unchanged.

Sibling posts: no contradiction with the primer (grades M2 and M3 agree with its table; its numbers are not
restated). The Minervini draft names O'Neil only as the source of the relative strength rank and the cup with handle
and states none of his rules, so nothing conflicts.

## (d) Doubts that remain

1. **Book wording still rests on search snippets**, now from two independent readings. Page numbers are unconfirmed.
   Not confirmed by the reviewer: the sizing ladder by account size, the relative strength figure of 87, the flat
   base numbers, the ledger prices of 1962–63, the 2004 distribution count, and the fund's 1969 and 1970 returns.
2. Whether the newspaper itself called 5 December 2007 or 2 December 2008 a follow-through day is unknown. The post
   says these are its own readings.
3. Apple's pivot of $24.94 is the note's application of the ten-cent rule; the newspaper's own buy point was not
   checked.
4. "Now called MarketSurge" comes from search results, not a fetched page.
5. The Netflix chart has 174 daily bars against a guide of 140. It was left as it is because the top of the base
   must be on the chart and the marks are daily events. Worth a look when rendered.
6. The post is 7,123 words against a target of 6,500.
7. The death date and Oklahoma City are in the Wall Street Journal obituary, which is behind a paywall and was not
   read.
