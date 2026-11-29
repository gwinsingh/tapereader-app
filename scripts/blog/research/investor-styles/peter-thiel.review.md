# Peter Thiel: review of 29 November 2026

Post: `posts/2026-11-29-peter-thiel.md`. Fact sheet: `research/investor-styles/peter-thiel.facts.md`.
Verdict: ready to publish after the corrections below. Build check passes (6,773 words by the build's count,
15 figures; only the expected note about `/blog/marc-andreessen`). Front matter matches the task message;
`draft: true` left in place. Web searches used: 3.

## (a) Recomputed (node scripts)

| What | Post said | Recomputed | Result |
|---|---|---|---|
| Clarium $100 path 2002–2010 | 129.4, 214.3, 226.3, 355.5, 327.8, 459.9, 439.2, 329.4, 253.6; June 2008 726.1 | same | ok |
| Clarium yearly rate 2002–2010 | about 11% (10.9%) | 10.89% over 9 years (11.0% if 2010 ends in November) | ok |
| Same without the single-source 2002 figure | not given | 8.78% a year, 2003–2010 | added to the figure note |
| Clarium from end June 2008 to end 2010 | −65%, $34.90 left | −65.1%, $34.9 | ok, matches Bloomberg's 65% |
| Second half of 2008 | about −40% | −39.5% | ok |
| Assets April–June 2008 | $1.4bn gains, $1.2bn new money | $1.41bn, $1.19bn | ok |
| Facebook sales (Form 4, all filings summed) | $633.0m, $395.8m, $324.0m, total $1.35bn | 633.0, 395.8, 324.0, 1,352.8 | ok |
| Facebook August shares at $628.96 | $12.6bn, 32 times | $12.62bn, 31.9 times | ok |
| Share of Facebook stake sold | "most at about $20", "nearly all within months" | 44.72m held; 37.7% at $37.58, 44.8% at $19.73; 82.5% in 2012 | corrected |
| Palantir sales (Form 4) | about 98m shares, $2.58bn; 48.6m in 2024 at about $31 | 97.98m, $2,575.5m; 48.59m at $30.92 | ok |
| "Most of the Palantir shares sold went at about $31" | most | 49.6% | corrected to "half" |
| Palantir stake | 98.9m shares, $17.0bn, half of $34.1bn | $17.03bn, 49.9% | ok |
| 2024 sale at today's price | $8.4bn | $8.37bn | ok |
| Palantir fall 2021–22 | 84.6% | 84.6% | ok |
| November 2026 purchase | 850,100 shares, $122.3m, about $144 | $143.81 average | ok |
| SpaceX cheque as share of fund | 9% of $220m | 8.8% of $227m (The Generalist's fund size) | fund size corrected |
| SpaceX multiple | 88 times | 53/0.6 = 88; on the filed stake 55.3/0.6 = 92; source itself says "roughly 80-fold" | removed |
| SpaceX stake | about 3%, $53bn | 409,859,280 shares × $135 = $55.3bn; 3.1% of 13.19bn shares | replaced by the filing |
| Thiel Macro 3Q25 | Nvidia 537,742 → 0; Tesla −76%; total $212.0m → $74.4m | −76.2%, −64.9%; $85.0m | ok |
| Nvidia after the sale | +22% a year later, −19% on 27 Nov 2026 | +22.4%, −19.3% | ok |
| Airbnb, Anduril | 25 times, 3.8 times | 25.0, 3.79 | ok |
| Growth III per company | about $600m | 4.6/7 = $657m; the source says "roughly $600 million" | reworded as the report's figure |
| Roth | 1.7m × $0.001 = $1,700; 59½ in April 2027 | same | ok |

Prices re-pulled from Yahoo: closes of 27 Nov 2026 PLTR $172.17, META $628.96, SPCX $133.59, NVDA $150.49;
bitcoin $59,236 on 29 Nov; PLTR year ends, high ($209.05, 9 Oct 2026), low ($6.00, 27 Dec 2022) and the Nvidia
month ends all match.

## (b) Sources fetched

Supported the claim:
- SEC EDGAR, Thiel Macro 13F: all eight filings (4Q24 to 3Q26). Every number in the figure confirmed.
- SEC EDGAR, Form 4: all 61 of Thiel's filings read by script. Facebook and Palantir sums confirmed; purchase of
  20 Nov 2026 confirmed, plan adopted 19 Aug 2026.
- Palantir proxy 24 Apr 2026: roles, 98.0m shares, 10,635,784 pledged. Palantir prospectus 2020: 170.1m shares in
  his own entities, Clarium L.P. 17.9m, degrees (no years, no early career).
- NEW primary source: Founders Fund Schedule 13G on SpaceX (filed 14 Aug 2026) and 13G/A (13 Nov 2026).
- ProPublica 24 Jun 2021: every figure (income $73,263, 1.7m shares at $0.001, $1,664, $28.5m, $870m, nearly
  $1.6bn, $5bn in 96 sub-accounts, $39,108, $254m with tax and 10% penalty, audit, spokesman, April 2027).
  ProPublica 21 Sep and 25 Jun 2021, CNBC via NBC San Diego (818 accounts, 2029): confirmed.
- The Generalist parts 1–4 (free parts): "gross multiples of 26.5x, 15.2x, and 15x", published 12 Jun 2025, funds
  of $227m, $250m, $625m; no as-of date and no net figures. Also 65.6%, 57.1%, "up 40%", 12% annualised, $1.1bn in
  three years, $38m of fund I, the pledge on founders, Airbnb, Palantir 18.5x and $3.1bn, Stripe, Stemcentrx,
  Nubank, Spotify, bitcoin at $275, $200m from late summer 2023, Anduril $1.4bn and $5.3bn.
- Reuters 9 Jul 2008 (archive), Bloomberg 6 Dec 2010 (archive), Bloomberg 12 Jan 2011 (Spear's copy),
  Institutional Investor 7 May 2010, TechCrunch 6 Nov 2008, HedgeThink 13 Jan 2015: Clarium figures as cited.
- Bessembinder (2018), journal abstract on RePEc: the 4% sentence confirmed word for word.
- Blake Masters's notes of CS183 class 7 (archived): the 2005-fund power-law example confirmed.
- Reddit session of 11 Sep 2014 (archived): Thiel's own statement on the Facebook Series B confirmed.
- Business Insider Sept 2021: Tesla refusal confirmed (Musk's account, via Chafkin).
- govinfo S. 5040 (introduced 21 Jul 2026) and Neal's press release of 22 Jul 2026: the bill exists.
- TechCrunch 16 Jul 2026: Ryan Beiermeister joined as a partner.
- Forbes profile ($34.1bn, rank 68, 29 Nov 2026), Fortune 2014, New Yorker 2011, Fortune 18 Jan 2023, Fortune
  16 Mar 2023, Fortune 10 Mar 2026, Fortune 14 Jan 2026, CNBC 12 Nov 2022, Benzinga via Yahoo, VentureBeat 2008,
  TechCrunch 2008, 2020, 2022, 2024, The Next Web (both), Dealroom, Bloomberg Government 1 May 2026, World Nuclear
  News, Kristol transcript, New Republic: all support the sentences that cite them, except as listed below.
- BBC 18 Aug 2016 and NPR 2 Nov 2016 (new): Gawker verdict, bankruptcy, sale, closure, settlement.
- Fortune 11 Nov 2016 (new): $1.25m, convention speech, transition team.

Did not support the claim, or could not be opened:
- CNBC 11 Apr 2025 does not contain "about $17bn" of assets. Removed.
- Vox 12 Sep 2019 supports the reported federal inquiry at Mithril only, not the complaint by a former lawyer or
  the 2020 withdrawal of lawsuits. Both cut.
- Kristol transcript does not contain "contrarian is not enough". Reworded to what he said.
- TechCrunch 2020: $4.60 is value per dollar committed, not money "returned", and no "end of 2018" date. Reworded.
- Fortune 2014 says "derivatives trader", not currency options. Corrected.
- Not opened (blocked): New York Times (both), Reuters 2023, Axios 2023, WSJ 2009, Forbes 2019, SSRN, BusinessWire,
  CNBC's asset figure. An attempt to read New York Times and Reuters pages through archive.org was refused by the
  permission system and not repeated.

## (c) Changes made to the post

1. SpaceX: "about 3%, $53bn, 88 times" → the firm's own filing: 409.9m shares on 30 June 2026, $55.3bn at $135;
   297.3m on 30 September (27% fewer, reason not stated), $39.7bn at the 27 Nov close; Thiel's own 17.4m shares.
   The multiple is gone from the figure, which now shows dollar values (SpaceX, Anduril, Stripe, Airbnb, Palantir,
   Stemcentrx). The $600m cost is marked "(not verified)". "Not sold" and "cannot sell quickly" removed. Timeline
   and sources list updated.
2. Facebook sales: "most of the stake at about $20" → 38% at $37.58 and 45% at about $20; "nearly all within months"
   → 83%; added the 44.7m shares held and the 2.2m handed to fund investors.
3. Palantir: "most of the shares sold at about $31" → half.
4. Assets: "about $17bn in 2025" → roughly $11bn in March 2022 plus the 2025 and 2026 funds.
5. Clarium: stated which six years are confirmed and that 2002, 2004 and the size of the 2006 loss rest on
   HedgeThink; added the 8.8% sensitivity and the 65.1% check; asset chart row "July 2009, $1.5bn" (Gawker via
   Wikipedia) → "May 2010, under $1bn" (Institutional Investor).
6. Wikipedia citations removed: early career now from Fortune 2014, the New Yorker and the prospectus (clerkship
   cut, "currency options" → derivatives); Facebook note now Fortune (10.2%) and the New Yorker (7%), the
   1.5-million-user story attributed to Kirkpatrick's book and marked "(not verified)"; WSJ 2009 marked
   "(not verified)"; World Nuclear News cited directly; timeline "moved to the United States at one" → Fortune's
   account.
7. Zero to One: power-law passage now cited to the class notes; the names Facebook and Palantir marked
   "(not verified)".
8. Bessembinder: link changed to the journal abstract (same link as the hedge fund primer).
9. Business Insider (Facebook Series B) → archived Reddit session; Tesla sentence attributed to Musk via Chafkin;
   both "page not opened" notes removed.
10. Roth bill of July 2026: "(not verified)" → S. 5040 and Neal's release, with status "introduced".
11. Partner hire: "(not verified)" → named, with the TechCrunch link.
12. Gawker: one sentence, now: he paid for Hogan's lawsuit; $140m jury award (March 2016); bankruptcy, sale to
    Univision for $135m, gawker.com closed (August 2016); settled for $31m plus a share of sale proceeds
    (November 2016). The unverified "$10m" removed.
13. Politics: New York Times link → Fortune 11 Nov 2016; "more than $30m ... two former employees" → $32m, mostly
    through groups backing Vance and Masters, who had worked for his firms; "He said he would fund no candidate" →
    "Reuters reported, citing sources".
14. Mithril: cut to the reported inquiry, the firm's statement and "no charges have been reported".
15. Fund multiples paragraph: gross, publication date, no measurement date; $4.60 and $3.80 per dollar reworded.
16. Smaller: fund II $220m → $227m; Singerman quotation paraphrased (one quotation per source); AltSchool "failed"
    → Forbes headline wording; Halcyon "first to back" → "biggest investor in 2011" (New Yorker); Axios claim
    marked "(not verified)"; Roth flow step reworded; Forbes date 28 → 29 Nov; "He cut his fund" → "His firm halved
    a fund"; Growth III average worded as the report's figure.

Fact sheet: corrected the asset and SpaceX entries, added section 15 (what was checked), updated the scorecard
evidence (scores unchanged: 6, 7, 3, 9, 3, 6; grade B) and rewrote "Not verified".

## (d) Doubts that remain, most serious first

1. Founders Fund's fund multiples (26.5, 15.2, 15 times, gross) still rest on one outlet using the firm's figures;
   no measurement date and no net figures exist in public. Graded C in the post.
2. The $600m invested in SpaceX is Bloomberg's figure at second hand. Why the funds' SpaceX holding fell by 112.6m
   shares in the third quarter of 2026 (sale or distribution) is not known.
3. Clarium 2002, 2004 and the size of the 2006 loss have one weak source (HedgeThink, whose own summary arithmetic
   is wrong). The 11% a year depends on them: 8.8% without 2002.
4. Pages never opened by author or reviewer: Axios (fund VIII halved on his proposal), Reuters 2023, WSJ 2009,
   Forbes 2019 (AltSchool), Kirkpatrick's book. Each is marked in the text.
5. The Zero to One naming of Facebook and Palantir is from memory of the book (very likely right).
6. The BusinessWire page for the $200,000 fellowship was blocked in review; the author had opened it.
7. Length: 6,773 words by the build's count against a target of up to 6,500. The added citations and the SpaceX
   filing paragraph account for the rise from 6,285. Not cut further, to keep the sourcing visible.
8. The status of S. 5040 after introduction was not checked on congress.gov (the page needs a browser).
