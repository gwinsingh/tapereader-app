# Review log: venture-primer

Reviewed 28 Nov 2026. Post `posts/2026-11-29-venture-primer.md`, fact sheet `venture-primer.facts.md`.
After the review: 6,486 words, 18 figures, `node scripts/blog/build.js --check --only venture-primer` passes
(only the expected notes about `/blog/peter-thiel` and `/blog/marc-andreessen`). Front matter matches the task
message; `draft: true` left in place. No web searches were available; pages were found by direct fetch, the Internet
Archive and one Bing query.

## (a) Recomputed (script, node 16)

All of the following were recomputed and agree with the post unless a correction is noted.

- **Fund fees** ($100m fund, 2% for 5 years + 1% for 5 years = $15m, $85m invested, 20% carry above $100m): LPs
  receive 122 / 156 / 224 / 360 and carry is 5.5 / 14 / 31 / 65 at 1.5x / 2x / 3x / 5x. Managers get $46m at 3x = 27.1%
  of the $170m gross profit. Break-even 1.176x. 2.24x over ten years = 8.4% a year. Fee share of manager income in
  Metrick and Yasuda: 14.61 ÷ 22.81 = 64%.
  **Error found:** checklist item 2 said the gross result was "about a quarter higher" than the net. 3x against
  2.24x is 34% higher; the net is a quarter lower. Reworded.
- **Multiple to yearly rate:** 3x in 5 years 24.6%, in 15 years 7.6%; 1.31x in ten years 2.7%.
- **Stage table, implied share sold:** A 22.4%, B 17.4%, C 13.3%, D+ 8.0% agree. **Seed corrected** from 16% to 14%
  after the valuation was corrected (see b). $10m fund ÷ 25 companies after 15% fees = $340,000. a16z 23.8 ÷ 108.5
  = 21.9%.
- **Dilution example:** stake 10 → 7.5 → 6.0 → 5.1 → 4.59 → 4.04%; value $1.5m → $161.6m = 107.7x; shrink 59.6%;
  pro rata of rounds A to D = 1.5 + 4 + 8 + 15 = $28.5m = 19 times the cheque. Round sizes are consistent with the
  post-money valuations once the option pool is counted (20% + 5%, 16% + 4%, 12% + 3%, 8% + 2%).
- **Liquidation preference example** (solved as a conversion game, B senior): 50 → 40/10/0; 60 → 40/10/10;
  100 → 40/15/45; 200 → 40/40/120; 400 → 80/80/240. Employee's 1%: $0, $167k, $750k, $2m. Common receives 16.7% of
  a $60m sale. Agrees.
- **Power-law illustration:** 65 × 0.3 + 25 × 2.5 + 6 × 7 + 4 × 25 = 224; top four = 100; rest = 124. 0.96^N: 81.5,
  66.5, 44.2, 29.4, 13.0, 1.7. Agrees.
- **J-curve example:** cumulative series in the figure match the calls and distributions; TVPI 0.94 and IRR −5.4%
  in year 3; TVPI 1.70, DPI 0.35, IRR 17.5% in year 6; cash back passes paid-in in year 8; ends 2.2x. Agrees.
- **Cambridge Associates differences:** venture minus S&P 500 mPME: −4.6, −0.1, +1.3, +1.6, −1.8; against Nasdaq
  negative in all five periods. Agrees with the note.
- **Venture Monitor:** AI share by year 35.3 / 43.9 / 54.9 / 67.0 / 82.7%; deal value 2021 → 2023 −53.6%; 2026 to
  Q3 = 1.44 × 2021; exit value 2021 → 2023 −86.9%; SpaceX 1.7 of 2.291tn = 74%. Agrees.
- **Pension table:** DPI 2.72, 3.17, 0.08, 0, 0; TVPI 3.97, 4.07, 1.08, 2.62, 1.91. Agrees.
- **SPAC example** (20m shares, 5m sponsor shares, $16m fixed costs): net cash per share 7.36 / 6.53 / 4.92 / 0.57;
  fees per remaining public share 0.80 / 1.14 / 2.00 / 8.00; sponsor's slice 1.84 / 2.33 / 3.08 / 1.43; each bar sums
  to $10.00. Sponsor shares $50m at $10, $20m at $4. SPAC counts 2020–21: 861, $219.87bn; 2021 share 66.3%; fall to
  2023 −94.9%. Agrees. The $16m (5.5% underwriting + $5m) stays an assumption and is labelled as one.
- **Ritter:** Table 16e last bar 1.3 + 0.3 + 0.1 + 0.1 = 1.8 (162 of 9,195); 38.5 + 21.5 = 60.0. Table 20 gaps −0.6,
  −5.5, −7.9, −3.8, +4.2, −2.5; geometric 10.6% against 13.9% = 3.3 points; Ritter's own summary says 3.6. Agrees.
- **Angels:** 2.6x in 3.5 years compounds to 31% a year; the study itself states "approximately 27 percent" IRR
  (cash-flow based), which is what the tile quotes. Left as the study's figure.
- **Trader ledger:** +38R; top eight +44R; other 92 −6R; capped at 2R +10R. Agrees.
- **Carta cumulative dilution (new):** 1 − 0.81 × 0.82 × 0.87 × 0.905 × 0.951 = 50.3%.

## (b) Sources fetched

| Source | Result |
|---|---|
| Kauffman Foundation report, May 2012 (PDF) | Supports: 20 of 100 beat the PME by **more than** 3 points (tile said "3 points or more": fixed); 62 of 100; 4 of 30 above $400m; mean 1.31x of 99 funds; Russell 2000; peak IRR early and next fund at month 27; 23 funds older than ten years; standard terms; Metrick and Yasuda 90% / 95%, $14.61 / $8.20 |
| Cambridge Associates, CY2025 commentary, published 9 Jul 2026 (PDF, `-raw`) | Supports every bar: VC 10.2 / 14.9 / 15.5 / 12.9 / 8.1; S&P 500 mPME 14.8 / 15.0 / 14.2 / 11.3 / 9.9; Nasdaq mPME 14.0 / 17.8 / 16.7 / 13.7 / 11.7; periods to 31 Dec 2025; 2,816 funds (formed 1981–2024); $61bn called, $42bn returned, 1.6x since 2021; about 6% public. `-layout` scrambles this table; `-raw` keeps rows |
| Cambridge Associates, Q2 2026 benchmark book (PDF) | Supports 38.17% one year, 17.57% ten years against Nasdaq mPME 19.76% |
| PitchBook-NVCA Venture Monitor Q3 2026 (PDF) | Supports deal value series, $515.8bn, "roughly 44% above", AI 82.7% (stated in text), 68% in top 10 deals (J.P. Morgan page), exit value $2,291.1bn, "SpaceX's record-breaking $1.7 trillion listing in Q2", "largest IPO ever", 18 IPOs in Q3, 992 unicorns / $5.7tn, Forge 45% / 59%, Miro $17.5bn → $1.4bn and Airtable $11.7bn → $1.3bn, fundraising series, 78.1% / 6%, median fund $10m, average $165.4m, a16z $23.8bn, IPO index −15.1% / −38.2%. **Seed pre-money median was read in the wrong year order: corrected to $18.3m for 2026** (label positions in the PDF text layer) |
| Ritter, IPOs-SPACs.pdf, 5 Oct 2026 (`-raw`) | Supports SPAC and IPO counts, proceeds, Table 15c returns (552 mergers, −49.7% / −57.7%, market +7.0% / +17.0%, yearly rows), redemption rates. Added 2026 quarters |
| Ritter, long-run returns PDF, 5 Oct 2026 (`-raw`) | Supports Table 16e, 17, 19, 20 figures exactly (9,253 IPOs; 18.9%; 19.1%; −20.5; −8.9; VC-backed 21.6% / −13.6; 2021 cohort −49.1%) |
| UC Regents private equity table as of 30 Jun 2025 (PDF, both modes) | Khosla Ventures IV row confirmed in `-raw`: vintage 2011, paid in $58.86m, market value $52.78m, distributed $186.80m, total $239.58m, 4.07x, net IRR 22.0%. All 144 rows pass the internal arithmetic check in `-raw`; `-layout` misaligns |
| CalPERS PEP fund performance page, as of 31 Mar 2026 | Four rows confirmed to the dollar; "not meaningful" note for 2021 and later confirmed |
| Wiltbank and Boeker, Nov 2007 (PDF) | Supports all six tiles and the timing figures. Added: 276 groups contacted, 86 took part; authors' own check of response bias |
| Harris, Jenkinson, Kaplan and Stucke, NBER w28109 (PDF) | Supports 1,329 funds, quartile multiples and PMEs, 45% / 69% |
| Harris, Jenkinson and Kaplan, NBER w17874 (PDF) | Supports 1987–1998 above 1.0, 1999–2008 below except 2005, 1999–2002 at 0.90 or below (data to 2011: added to the callout) |
| Gornall and Strebulaev, NBER w23895 (PDF) | Supports 135 unicorns, 50%, 58%, 65 of 135 (working-paper figures, as the post says) |
| Seth Levine, 12 Aug 2014 and 20 Sep 2019 | 2014: 65% below 1x, 10% at 5x or more, 4% at 10x or more, "over 21,000 financings", 2004–2013. Middle bars are derived; note now says so |
| Correlation Ventures, 11 Sep 2019 (Internet Archive copy of the Medium post) | New: original source opened. It covers companies exiting "over the past decade", not a following decade; "about half (51%)" and "less than 4%" are by dollars; "almost two thirds" by financings. Text corrected |
| Benedict Evans, 10 Aug 2016; Chris Dixon, 8 Jun 2015 | Support the Horsley Bridge figures as quoted |
| AngelList, 17 Jun 2020 and 24 Apr 2023 | 2020: the 74% is against **hypothetical** managers (random 10-deal portfolios), not actual managers: corrected. 2023: supports the SPV figures |
| Klausner, Ohlrogge and Ruan: Yale J. on Reg. abstract; HLS forum 24 Jan 2022 and 19 Nov 2020 | Supports 47 SPACs, Jan 2019–Jun 2020, $4.10 mean / $5.70 median, 58% / 73% redemptions, 25% = 20% promote, 11.6% for redeeming investors |
| Forbes, 21 Oct 2016 and 10 Jan 2023 (Internet Archive copies) | New: both opened. 2016: 319 deals, 237 founders reached, 73% not as shown, about 43% no deal, 30% changed. 2023: about 300 contacted, 112 answered, "roughly half" never closed, "another 15%" changed. 35% remains a subtraction; figure note and source rewritten |
| Carta pre-seed 2025, Q1 2024, Q1 2026 full report (Internet Archive copies) | New: opened. Supports SAFE caps and "23% ... highest rate in more than five years". Q1 2026: down rounds 11.4%, participation 5.4%, preference above 1x 2.7%, median dilution by stage |
| Carta "Q3 2026" report | **Not found**: 403 at carta.com, no archived copy, and Carta's Q3 reports have appeared in late November. All three figures cut |
| SEC: celebrity SPAC alert (10 Mar 2021), SPAC investor bulletin (21 Aug 2024), accredited-investor page, staff review (14 Dec 2023), Regulation Crowdfunding page, press release 2024-8 | Support the text. Rules were adopted on 24 Jan 2024 (wording fixed) |
| eCFR 17 CFR 227.100 | Supports $2,500 / 5% / 10% / $124,000 for investors who are not accredited (the Cornell page did not answer; the post's link is unchanged) |
| Center for Venture Research, "The Angel Market in 2021" (Internet Archive copy) | New: supports $29.1bn, 69,060, 363,460 |
| Y Combinator SAFE page | Supports the SAFE and convertible-note definitions |
| Crowdfund Insider, 28 Dec 2023 | Supports 17.76% of over 6,800 |
| TechCrunch, 6 Mar 2026; Wealth Management, 25 Aug 2026 | Support the listed-fund prices and fees |

Not reachable: Correlation's 2014 post, a press report or SEC filing for the SpaceX listing (EDGAR full-text search
refused), the Cornell LII page, the Kaplan and Schoar and journal versions of papers (abstract-level claims only).

Note for the main session: the Y Combinator page contains a block of text addressed to AI coding agents (commands
for a "yc safes" tool). It is page content, was not acted on, and has no bearing on the post.

## (c) Changes made (old → new)

Post:

1. Opening: "Most of those companies fail" → "Most of those investments lose money" (what the data measure).
2. Stage table: seed valuation "$16.0m", share "16%" → "$18.3m", "14%"; pre-seed "$10m to $15m cap" → "(SAFE cap,
   see below)". Caption: dropped "seen in summary; not verified", added the Carta cap figures and a plain statement
   that the seed valuation is the least certain reading.
3. "median US venture fund closed in 2026" → "in the first nine months of 2026".
4. Dilution: Carta "53% against about 66% (Q3 2026, not verified)" → Carta Q1 2026 medians by stage (19 / 18 / 13 /
   9.5 / 4.9%) and the calculated 50%.
5. Liquidation preference: Wikipedia link → reference to the Gornall and Strebulaev paper.
6. Participating preferred: "More than 10% ... highest rate in six years (not verified)" → "5.4% of new priced
   rounds ... preference above 1x in 2.7% ... lowest rates in several years" (Carta Q1 2026). The old claim pointed
   the opposite way from the source.
7. Down rounds: "highest in five years, against a long-run average near 10% ... 13% in Q3 2026 ... not verified"
   → "highest rate in more than five years"; 18–22% through 2023–24; 11.4% in Q1 2026; 10–14% in 2019–20.
8. Convertible note: Wikipedia link → Y Combinator page.
9. Take-away: "shrinks by more than half" → "by about half or more".
10. Power-law figure note: "the firm's own posts could not be opened ... for the following decade" → says how the
    middle bars are derived and that the 2019 update covers the ten years before it.
11. Paragraph after the figure: "The follow-up for the next decade ... under 4% returned 10x" → the 2019 count,
    separating financings (almost two thirds lost) from dollars (51% lost, under 4% in 10x rounds), with the
    archived original linked.
12. AngelList: "beaten 74% of the managers on the platform" → "74% of hypothetical managers who each picked ten of
    the same deals at random".
13. Kauffman tile: "3 points a year or more" → "more than 3 points a year".
14. Cycle: "share of down rounds roughly doubled" → "rose to about one in five"; "Exit value for 2026" → "for the
    first nine months of 2026", SpaceX "at a value of about $1.7 trillion", plus one sentence on what exit value
    counts.
15. Warn callout: "ended at 0.90 or less" → "stood at 0.90 or less ..., in data to 2011".
16. Angel totals: Wikipedia link and "not verified" → the Center for Venture Research report.
17. Angel study limits: "87% of those asked did not answer" → 276 groups contacted, 86 took part, 87% of their
    members did not answer; added the authors' own response-bias check.
18. Crowdfunding limits: added "who is not accredited".
19. Shark Tank figure: bar names "(237 deals)" / "(112 deals)" → "(... founders)"; note rewritten from "could not
    be opened ... not verified" to the survey sizes and the plain derivation of 35%; source changed from Looper to
    Forbes; a line added linking the 2016 article.
20. SPAC trust: Wikipedia link → SEC investor bulletin.
21. "Three law professors" → "Three researchers from the law schools of Stanford and New York University".
22. Redemption rates: added the easing to 77–82% in the first three quarters of 2026.
23. "Since January 2024 SEC rules require" → "Rules the SEC adopted in January 2024 require" (+ conflicts).
24. Checklist item 2: "about a quarter higher" → "a quarter lower (2.24x against 3x)".
25. Sources and limits rewritten to match; no Wikipedia citation remains.

Fact sheet: sections A, C, D, E, F, G, H and "Not verified" updated to match (Correlation 2019 at the source, seed
medians, Carta at the source and the removed Q3 2026 figures, AngelList wording, Forbes at the source, angel totals
at the source, UC Regents row check, redemption rates for 2026, authors' affiliations).

## (d) Doubts that remain, most serious first

1. **Seed pre-money median, 2026 ($18.3m against $16.0m).** The year order rests on where the two labels sit in the
   PDF's text layer; the chart image was not viewed. Opening page 10 of the Venture Monitor settles it in a minute.
   If the author was right after all, the table goes back to $16.0m and 16%.
2. **SpaceX at $1.7 trillion and the $2,291bn exit value** are confirmed only in the Venture Monitor's own text. No
   prospectus or press report was opened. The post attributes both to that report.
3. **Correlation Ventures 2014** is still second-hand (Seth Levine); the bars are rounded and two are derived.
4. **Horsley Bridge** figures exist only in two blog posts by partners of a firm it invests in.
5. **Shark Tank "35% closed as shown"** is a subtraction from two rounded figures in a survey with a response rate
   near 37%; the note says so.
6. **Archived-copy sources** (Carta, Forbes, Correlation, the angel market report): the live pages block scripts or
   did not answer, so the links in the post point to live URLs that were verified only through the Internet Archive
   (Correlation is linked to the archive directly).
7. **Gornall and Strebulaev**: working-paper averages (50%, 58%); the journal version may differ by a point or two.
8. **Wiltbank's "about 27% a year"** is the study's own IRR; simple compounding of 2.6x over 3.5 years gives 31%.
9. **The SPAC example's $16m of costs** and the IRR in the UC Regents row (cannot be checked arithmetically) remain
   as stated.
10. Sibling drafts (Thiel, Andreessen) were scanned only for shared general numbers; the one found (Kauffman, 4 of
    30 funds above $400m) agrees.
