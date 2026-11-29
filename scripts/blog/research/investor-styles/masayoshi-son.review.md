# Review: Masayoshi Son (`posts/2026-11-29-masayoshi-son.md`)

Reviewed 29 November 2026. Verdict: ready to publish after the corrections below. `draft: true` left in place.
Build check: `node scripts/blog/build.js --check --only masayoshi-son` passes (7,145 words, 14 figures; the only notes
are the two allowed links to `/blog/peter-thiel` and `/blog/marc-andreessen`). Web searches used: 3 of 3.

## (a) What was recomputed

Script: a node script over Yahoo chart data (`query1.finance.yahoo.com/v8/finance/chart/…`, daily, full history) for
`9984.T`, `^N225`, `^GSPC`, `ARM`, `NVDA`, `BABA`, fetched 29 Nov 2026.

| Item | Post | Recomputed | Result |
|---|---|---|---|
| 9984.T close 2 Jun 2026 / 25 Nov / 27 Nov 2026 | ¥8,632 / ¥2,696.5 / ¥2,984.5 | 8,632.00 (high 9,074) / 2,696.50 / 2,984.50 | match |
| Fall June to 25 Nov 2026 | −68.8% | −68.8% (−65.4% to 27 Nov) | match |
| Does a split explain it? | "after the 1-for-4 split of 1 Jan 2026" | Yahoo split events: 3:1 (28 Dec 2005), 2:1 (25 Jun 2019), 4:1 (29 Dec 2025). Both dates are after the split; no price jump at any split date in the series (June 2000 also adjusted) | no; the fall is real. Said so in the figure note |
| Split factor since 1994 | 359.57; 100 shares = 35,784 | 1.4^4 × 1.3 × 3 × 3 × 2 × 4 = 359.57; SBG splits page shows 35,784 | match |
| Seven falls (close to close) | −98.6, −86.9, −54.8, −55.1, −59.9, −51.0, −68.8 | identical, same dates | match. An eighth was missing: −59.5%, 20 Oct to 19 Dec 2003 |
| First close above the Feb 2000 closing high | 16 Feb 2021 | 16 Feb 2021 (¥2,605) | match |
| March 2020 low to the high within a year | "almost fourfold" | 3.96x | match |
| 14 Sep 2026 | "as much as 13%" | low −13.2% against the previous close | match |
| Annualised price change to 27 Nov 2026, six starts, three series | 2.8/4.3/6.3; 20.4/8.5/9.1; 22.1/12.0/12.0; 8.6/11.1/11.2; 11.4/12.2/12.4; 25.0/20.8/18.0 | 2.77/4.28/6.33; 20.39/8.46/9.10; 22.06/11.95/12.00; 8.59/11.07/11.16; 11.42/12.17/12.42; 24.97/20.83/18.01 | match |
| With dividends (Yahoo adjusted close), from 4 Jan 2000 | not given | 3.27% a year (2.38x) | added |
| Since listing | "13% to 15% a year (not verified)" | the listing price could not be confirmed anywhere; on ¥11,000 / ¥18,900 the arithmetic gives 15.2% / 13.3% | figure cut; replaced by a sourced lower bound: 12.4% a year from the October 1994 peak of "above ¥25,000" (NYT 1995), written as "about 12%"; Nikkei 3.4%, S&P 500 8.9% from 31 Oct 1994 |
| Line figure, 28 points × 3 series | as printed | identical to one decimal; 603 at 2 Jun 2026; −96.1% at end 2002 | match |
| Market value | ¥17.0tn on 27 Nov | 5,699.3m × 2,984.5 = ¥17.01tn | match |
| Discount on 30 Sep 2026 | 39% | 1 − 6,430/10,499 = 38.8% | match |
| ARM | $439.46 high, $289.66, $186.30, $171.55; $267bn, $158bn; −8% from 9 Nov | high close $439.46 on 18 Jun 2026; 289.66; 186.30; 171.55; ×923m = $267.4bn, $158.3bn; −7.9%; no split | match |
| NVDA | 25m shares, 1.0bn after splits, $150.7bn, $239.7bn, more than 40 times | 25.04m; 1.002bn; $150.8bn; $239.7bn; 41.9x | match (0.1 rounding) |
| NVDA 2025 sale price per share | "about $182" from $5.83bn | Fortune gives $5.8bn: $180.7 | changed to $5.8bn and "about $181" |
| BABA | $93.89; $74.9bn; $317 peak; about $92 in Aug 2022 | 93.89; 74.9; 317.14 (27 Oct 2020); 92.43 (10 Aug 2022) | match |
| LTV with secured loans added back | about 23% | (11.30 + 6.49)/(71.14 + 6.49) = 22.9% | match |
| LTV at 9 Nov prices | about 20% | 11.3/56.0 = 20.2% | match; note added that it excludes the 1 Oct OpenAI payment |
| Stack figure | 38.2 + 14.9 + 9.5 + 3.4 + 5.1 = 71.1 | 71.1; 21% × 71.14 = 14.94; 24.48 − 14.94 = 9.54 | match |
| Financing hbar | sums to $56.5bn | 56.5 | match |
| Vision Fund 1 | 1.27x over 7 years = 3.5% | 3.47% | match |
| Vision Fund 2 without OpenAI | cost $58.5bn, value $34.7bn, 59 cents | wrong: the $65bn/$110bn are 1 October figures, the fund totals are 30 September. Same-date figures: 122.6 − 54.6 = 68.0; 144.4 − 99.6 = 44.8; 0.66 | corrected to 66 cents (text and take-away) |
| Vision Funds yearly bars | +3.1, +13.3, −17.5, +61.9, −29.6, −39.6, +5.0, +2.9, +46.2, +2.1 | same, from the cumulative series; see below | match |
| "eight years of work below zero" | eight | fund began 2017; March 2023 is six years | corrected |
| Call spread example | as printed | pay-offs recomputed; 100/3 = 33 | match |
| Currency conversions | various | implied ¥156 to ¥161 per dollar, consistent with SBG's stated rates | fine |

Vision Funds by fiscal year (author's doubt 2). The dollar series on slide 53 of the earnings presentation extracts
jumbled. All 38 quarterly labels were put in order and each quarter's change tested against the reported result of
that quarter (for example Q2 FY2026 +534 equals the "+$534M" on the next slide). The fiscal year-end values the author
used are right. Cross-check against the yen "gain (loss) on investments" of the Vision Funds segment in each annual
consolidated financial report (all nine downloaded from group.softbank and read): FY2017 +¥352.1bn, FY2018 +¥1,302.8bn,
FY2019 −¥1,844.9bn, FY2020 +¥6,357.5bn, FY2021 −¥3,547.4bn, FY2022 −¥5,279.5bn, FY2023 +¥724.3bn, FY2024 +¥434.9bn,
FY2025 +¥6,991.9bn. Sign and size agree in every year, so no year was taken out of the chart. The figure note now says
what the bars are (SoftBank's dollar series, which includes derivative gains) and lists the yen figures.

## (b) Sources fetched

Supported the claim:
- SBG earnings presentation, finance briefing, Vision Funds briefing, Q&A and consolidated financial report for the
  quarter to 30 Sep 2026: NAV, LTV and policy, cash, ratings (S&P BB+ negative, Fitch BB+ stable, JCR A negative),
  $56.5bn financing list, 9.4% weighted average rate on $10bn of dollar bonds, ¥1tn 7-year retail bond at 4.75%,
  41 institutions on the Arm margin loan, $40bn one-year bridge loan repaid, ¥597.2bn equipment loss, fund tables,
  TVPI 1.27x, preferred equity table, OpenAI $65bn/$110bn at 1 Oct, data-centre status, Goto's buy-back answer,
  SB Northstar ¥703.4bn, commitments 149.7 of 152.3.
- SBG pages: splits, ownership (32.67%), repurchases (¥2.5tn Mar 2020 to May 2021), NAV per share (¥10,499 / ¥6,430),
  FAQ (founded 3 Sep 1981), history (July 1994 listing, ¥20bn raised), officer biography (born 11 Aug 1957, title).
- SBG press releases: 23 Mar 2020 (¥4.5tn, 73% discount), 27 Feb 2026 (OpenAI $64.6bn, 13%, $730bn), 22 Jan 2025
  (Stargate), 8 Oct 2025 (ABB, $5.375bn, approvals in EU, China, US), 26 Dec 2023 (Sprint 8.1x, 25.5%, ¥2.1tn/¥1.7tn),
  18 Jul 2016 (Arm, ¥1tn loan), 17 Mar 2006 (Vodafone), 8 Feb 2022 ($1.25bn), 14 Oct 2016 (PIF), 21 Jun 2016 (Arora),
  28 Jan 2022 (Claure), 23 Oct 2019 and 2 Apr 2020 (WeWork); Vision Fund launch statement of 20 May 2017.
- SEC: Alibaba F-1 (797,742,980 shares, 34.4%, $20m in 2000); WeWork S-1 ($47.2bn) and filing index (RW 30 Sep 2019).
- High Court press summary, 15 Oct 2025 ([2025] EWHC 2631 (Ch)).
- Fortune 7 Nov 2023, 1 Apr 2025, 11 Nov 2025, 6 Feb 2019, 7 Sep 2020, 7 Jun 2021, 18 Nov 2022, 15 Sep 2023; CNBC
  11 Mar 2022, 12 May 2021, 4 Sep 2020, 13 Sep 2020, 12 Apr 2023; Bloomberg via Yahoo 2 Dec 2020; Reuters via Yahoo
  10 Aug 2022; Guardian via Yahoo 8 Aug 2022; TechCrunch 7 Jan 2020 and 6 Feb 2020; TheStreet 10 Nov 2026; TNW
  15 Sep 2026; Epoch AI 17 Apr 2026; FundingUniverse; New York Times 19 Feb 1995 (Internet Archive copy).
- ABB (author's doubt 5): confirmed. Robotics 24/7, 5 Nov 2026, quotes ABB's statement; PYMNTS, 5 Nov 2026, cites Reuters.

Did not support the sentence as written (all corrected, see (c)):
- NYT 1995: says about $1m from Sharp, not $1.7m.
- Guardian 8 Aug 2022: no "valuation bubble" remark.
- Fox Business page: a Wall Street Journal article, not Associated Press; it does not support "$9.2bn of $10.3bn".
- Launch statement: "preferred access", not "first call"; first close "over $93 billion", not $98.6bn.
- SBG 17 Mar 2006: loan of ¥1.1tn to ¥1.2tn, not "about ¥1.2tn".
- TechCrunch 6 Feb 2020: no $20bn, no 60%, no governance demand.
- Fortune 11 Nov 2025: $5.8bn, not $5.83bn.
- Financial report note 15: a second deposit of 8,674,000 shares (Latin America vehicle) was missing.
- SBG slide: yield "5.304% intraday, highest since May 2002", not "above 5.2%, highest since 2002".

Could not be opened: Bloomberg (12 Dec 2025, 27 Jun 2025, 5 Jun 2024, 8 Feb 2023), Financial Times, Wall Street
Journal, SCMP, SEC full-text search, CourtListener. The December 2025 pledge figures (31%, 39%) were confirmed only
through search summaries of syndicated copies.

## (c) Changes made to the post

1. Summary, opening, risk section, take-away: "seven times" to "at least seven times" / "from a major high seven times";
   figure note names the eighth fall (Oct to Dec 2003, −59.5%) and states that the 2026 bar is not a split effect.
2. Opening and Alibaba section: "$20m into Alibaba" to "a $20m round it led"; source changed from an unopened WSJ
   article to the Alibaba prospectus; added the $50m and $30m of 2003 and Yahoo's $360m purchase of 2005.
3. Origin: Wikipedia citation replaced by SBG's biography and the NYT 1995 profile; Sharp proceeds $1.7m to about $1m;
   "Tosu" and "degree in 1980" dropped (not in a source opened); July 1994 listing now sourced (¥20bn raised).
4. 1994 listing price and "13% to 15% a year" cut; replaced by the documented lower bound (about 12% a year from the
   October 1994 peak) and by an explicit statement of what the price figures measure, plus the 3.3% with dividends.
5. Vision Fund 2 without OpenAI: 59 cents to 66 cents, with same-date figures ($68.0bn cost, $44.8bn back).
6. Vision Funds bar figure: "eight years" to "six years"; note and source describe the series and the yen cross-check.
7. Vision Fund 1: "closed in 2017 with $98.6bn" to first close 20 May 2017 at over $93bn, later $98.6bn; PIF's $45bn
   worded as in SBG's 2016 release; Mubadala's $15bn marked not verified; Wikipedia citation removed; "first call" to
   "preferred access" (two places); "$60bn from sovereign funds" to "$45bn" in What cannot be copied; timeline entry.
8. Bar figure note: first close "22 May 2017" to "first trading day after the first close".
9. WeWork timeline rebuilt from SEC filings and SoftBank's own releases and annual reports: withdrawal 30 Sep 2019
   (was 17 Sep); November 2019 mark of $7.8bn and loss of at least $4.7bn (was "$9.2bn of $10.3bn"); carrying value
   $2.4bn at March 2020; suits and their end worded from SBG's annual report ($1.5bn of shares bought, suits
   dismissed; was "settled, terms not disclosed"); guarantee of up to $1.43bn (was "$1.5bn days earlier"). Removed as
   unconfirmed: round-by-round amounts and valuations, the $16bn talks, the founder's $1.7bn package. Wikipedia removed
   as the figure's source; a sources line added under the figure. Sizing bullet reworded to match.
10. ABB: "(not verified)" replaced by ABB's statement of 5 Nov 2026, worded exactly (prohibited in China; talks go on).
11. Side deals: balances worded as in note 15 (receivable ¥499.0bn / $3,171m, equity interest of the same amount, net
    nil; Latin America ¥117.0bn / $744m; Northstar deficit ¥143.7bn); both share deposits; 3% premium.
12. Own verdicts: source corrected to Wall Street Journal via Fox Business; "valuation bubble" replaced by what the
    Guardian article reports.
13. Legal: Credit Suisse outcome worded as the court's summary does ("granted no relief"); WeWork suits as above;
    the Rajeev Misra item removed (allegations about a third person, one weak source, quotation not checkable). His
    mention in the succession paragraph removed.
14. Succession: Wikipedia citations replaced by SBG's releases; "about ten more years" marked not verified.
15. Elliott: unsupported specifics marked not verified.
16. Smaller wording: yield 5.3%; 14 Sep 2026 cause; dollar bonds "paid 9.4% on average"; LTV definition as the company
    defines it; pro forma LTV caveat; Vodafone loan range; Nvidia $5.8bn and $181; options "let expire, about 90% by
    end December"; OpenAI "20-year contract"; "defence mode" quote removed from the timeline; Burry cross-reference
    made specific; pledge source marked as read through summaries; Sources and limits paragraph updated.

Fact sheet: wrong lines corrected in place (SVF2 without OpenAI, Sharp, listing), a "Reviewer corrections" section
added before the scorecard, the cumulative series and yen cross-check written out, the Not verified list updated.
Scorecard: scores unchanged (9, 4, 1, 10, 2, 6; grade A); the evidence line for score 2 corrected.

## (d) Doubts that remain, most serious first

1. Length: the corrections took the post to 7,145 words by the build's count, above the 6,500 target.
2. Son's pledged shares (about 31% in December 2025): Bloomberg not opened; confirmed only through summaries. Nothing
   after the November 2026 fall.
3. The related-party table shows his company's equity interest in the Vision Fund 2 vehicle as exactly equal to the
   receivable (¥498,981m). That is what the report prints; why the two are identical is not explained there.
4. The ABB purchase: prohibited in China, not cancelled. The post says so; the outcome may change within days.
5. The listing price of 1994 remains unconfirmed (a Nikkei archive or the 1994 prospectus would settle it).
6. The December 2020 options detail and several 2020 to 2024 items rest on one syndicated Bloomberg article each.
7. Marked "(not verified)" in the post: the 300-year plan, the 12-minute WeWork meeting, option notionals, Mubadala's
   $15bn, Elliott's amounts, "ten more years", the $5.1bn of February 2023 (headline only), the Wirecard structure.
8. The "seven falls" count depends on the rule; the eighth is disclosed in the figure note.
9. The yearly Vision Fund bars are in dollars from SoftBank's own series; the yen segment figures differ by about
   $2bn in FY2018 and FY2021 (derivatives, Latin America funds). Disclosed in the note.
