# Review log: funds-and-etfs-primer

Reviewed 28 Nov 2026. Post: `posts/2026-11-29-funds-and-etfs-primer.md`. Fact sheet:
`research/investor-styles/funds-and-etfs-primer.facts.md`. Web searches used: 8 of 12 (WebSearch still answered);
everything else by direct fetch. Build check after the edits: passed, 7,126 words by the build's counter, 18 figures;
the only notes are the three links to `/blog/cathie-wood`, which has no page yet.

## (a) Recomputed (own script, Node and Python)

| Item | Result |
|---|---|
| Fee table: $10,000, 7% before fees, 20 years, fee taken yearly | $38,697 / $38,312 / $35,716 / $33,288 / $28,602: all match |
| Lost to the fee | $385 / $2,981 / $5,409 / $10,095: match |
| Fees deducted at 0.75%, and growth lost on them | $3,015 and $2,394: match |
| Fee as share of final value and of the gain | 14.0% and 18.8%: match |
| 0.75% fund against 0.05% fund | $5,024 behind, 13.1% less; 40 years $110,808 and $146,779: match |
| Return needed to end level with the 0.05% fund | 1.07 × 0.9995 ÷ 0.9925 − 1 = 7.7547%. **Post said 7.76%: corrected to 7.75%** |
| Fee chart, four series every two years | all 44 values match |
| Average fee fall 1996 to 2025 (1.04% to 0.40%) | 61.5%, "62%" is also ICI's own figure: fine |
| Time-weighted return: +30%, +30%, −25% | +26.75%, 8.22% a year: match |
| Investor: $2,000 then $8,000 at the start of year 3 | ends $8,535; gain $1,380, loss $2,845; internal rate of return −10.96%: match |
| Mind the Gap in dollars | $25,703 and $23,030; 1.2 ÷ 9.9 = 12%: match |
| Two-day leverage table | 98.18 / 94.55 / 98.18 / 89.09: match |
| Twenty choppy days (+5%, −4.762%) | 2x 95.3, 3x 86.6, −3x 74.8, and all 84 points of the chart: match |
| Twenty days of +1% | index +22.0%, 3x +80.6%: match |
| QQQ, TQQQ, SQQQ, end 2021 to end 2023 (Yahoo daily adjusted closes, fetched again) | +4.41% / −37.68% / −51.86%; 2022 and 2023 legs match to two decimals |
| Daily reset trade of a 3x fund | exposure $315, assets $115, needed $345, buy $30: match |
| Streaks | 3.125%; 31 and 1 of 1,000; 313 and 10 of 10,000; 62.4% for at least one ten-year streak: match |
| Years for a t-statistic of 2 | 100 / 64 / 36 / 16 / 7.1 / 4: match |
| No skill, tracking error 6 points, 2 points a year ahead | 22.8% after 5 years, 14.6% after 10: match |
| Picks needed, 55% and 60% | 396 to 400 and 96 to 100: "about 400" and "about 100" fine |
| ETF creation example, capacity example | $20,000, 0.8%; 60 days and 6 days: match |
| ETF and mutual fund assets | 6.4 times and 2.0 times; ETF share 0.9% (2000) and 29.9% (2025): match |
| Active ETF share of ETF assets | 10.6%, "about 11%": fine |
| SPIVA "1 in 14" and "1 in 20", "two thirds" gone | 14.1, 20.0, 65.4%: match |
| Thematic assets | 892 ÷ 269 = 3.3 times; 588 is 34% below 892: match |
| Sector gap against the average, ten years to 2021 and 2022 | 4.3 ÷ 1.7 = 2.5 and 4.4 ÷ 1.7 = 2.6. **Post said "about three times": corrected** |
| Hartley and Olson annualised; dividends about 2 points a year | 3.45%, 5.72%, 3.69%; difference 2.0: match |
| Index share of long-term fund assets | Checked at 2010, 2015, 2020, 2021, 2023, 2024, 2025 from the fact sheet's table values with a rough allowance for commodity ETFs: 19.2, 28.4, 40.2, 43.1, 48.3, 50.8, 52.5 reproduce; ICI's own 19 / 28 / 40 / 52 confirmed in the Fact Book. The other years were not recomputed (ICI's Excel tables were not downloaded again) |

## (b) Sources fetched

| Claim | Source opened | Result |
|---|---|---|
| SPIVA Year-End 2025: all figures by period, 760 funds and 34.61%, one-year categories, index returns | S&P's PDF, read in a copy posted by an advisory firm (ariesadvisors.com/files/spiva-us-year-end-2025.pdf). spglobal.com returns 403 to curl and WebFetch | Supported. Also found the mid-cap and small-cap figures the author could not find |
| Persistence Scorecard Year-End 2025: 334 funds, 58.7 / 6.9 / 5.1 / 4.5; 164 funds, 20.1 then none; 23.1% and 9.8% | S&P's PDF, copy at ariesadvisors.com/files/persistence-scorecard-year-end-2025.pdf (reports 1, 2, 5) | Supported exactly (58.68 / 6.89 / 5.09 / 4.49; 20.12; 23.09 of 459; 9.83 of 458). 6.25% is S&P's own figure |
| First half of 2026: 69% of small-company funds lagged | The Idea Farm summary, Sept 2026 (fetched); S&P's Mid-Year 2026 PDF not reachable | Supported second-hand; said so in the text |
| Genuine Impact newsletter | fetched | Matches S&P's document; kept only as a secondary link |
| Mad Money study | Authors' final version, Oct 2010 (joeyengelberg.com/papers/cramer.pdf) and the Jan 2009 draft (Carolina Digital Repository) | **Post was wrong on the headline number.** Final version: 826 picks, 28 Jul 2005 to 6 Feb 2009, 2.4% overnight, under 1% within 100 trading days, sells −0.29%. "Over 3%" and 6.7% belong to the Jan 2009 draft (331 picks, Nov 2005 to Jun 2006) |
| CXO Advisory summary of the 2006 draft | fetched | Said what the author wrote (246 picks, 5.2%, 12 trading days); no longer used |
| "Finfluencers" | RePEc abstract | Supported: 28 / 16 / 56%, contrarian 1.2% a month, more followers; it is a working paper and the post says so twice |
| Hartley and Olson (Cramer portfolio) | PDF | Supported: 64.45%, 126.06%, 70.04%, Aug 2001 to Mar 2016, dividends to charity from March 2005, under-exposure to the market |
| Woodford | FCA press release, 5 Aug 2025; gov.uk search of tribunal decisions; two web searches | Fines £5,888,800 and £40,000,000, ban, referred to the Upper Tribunal, findings provisional. No ruling or hearing date found on 28 Nov 2026. The post's old details came from Wikipedia and were replaced by the FCA's |
| Leveraged single-stock ETFs: 355, all but 80 since Jan 2025 | Reuters, 24 Feb 2026, syndicated copy on Zawya | Supported |
| SEC and 3x / 5x funds | Bloomberg, 3 Dec 2025, reprint on WealthManagement.com | Supported: nine letters posted 2 Dec 2025, review halted above 2x, no 3x or 5x single-stock ETF in the US |
| ARK: 10% or more of at least 24 companies, $58bn, Wood's reply | Bloomberg, 16 Feb 2021, reprint | Supported |
| Mind the Gap 2026: 9.9 / 8.7 / 1.2, category table, five-year sector series, volatility fifths, ETFs 1.6 against 1.2, bitcoin ETFs, leveraged single-stock ETFs | Morningstar PDF | Supported. The single-stock figure rests on ten ETFs: added. Report header is dated 5 August 2026 |
| Thematic funds 2024: 18 / 5 / about 16 / 9, 60% closed, US 22 / 9 / 15 to 18 / 51%, $269bn to $892bn to $588bn to $562bn, 1948 fund | Morningstar PDF, Oct 2024 | Supported |
| Thematic funds 2025: $779bn, 3,198 funds, US 332 and $180bn, "less than 10%" | Morningstar PDF | Supported. The "one third in 2021, 20% now" sentence is ambiguous in the source: reworded |
| Ben-David and co-authors: −6%, −3.1%, 18% and 36%, 75 days, the quoted phrase | NBER abstract page and PDF | Supported |
| ICI Fact Book 2026: assets, fund counts, households, flows, entries and exits, closed-end discounts, 88%, $740bn, 191 conversions, 1924, 1976, index share 19% to 52% | PDF | Supported |
| ICI fee report: 1.04%, 1.08%, 0.27% in 1996; 0.44% and 0.14% for ETFs | PDF (per32-01) | Supported |
| ICI on authorised participants: 57, 40, 95% of 3,640 | PDF (per31-07) | Supported; 95% is the share of ETFs with a registered agreement: wording tightened |
| 24 August 2015 | SEC staff note | Numbers supported. The 19.2% is for the day, not "the first minutes", and the large fund traded at a discount until about 9:43: wording corrected |
| March 2020 bond ETF discounts | ICI report, Oct 2020 | Supported; ICI says "investment grade bond ETFs", not company bonds only: corrected |
| FINRA Notice 09-31 | web page | Supported |
| SEC staff paper (first ETF 1993, first active ETF 25 Mar 2008, most active ETFs transparent) | PDF | Supported |
| State Street 7% against 52%; Sharpe; CXO guru grades; Womack; Barber and co-authors 2001; Metrick; Barras; Carhart; Dichev; Frazzini and Lamont; Chen; Coval and Stafford; Barber and Odean; Fama and French; Barber, Huang, Odean and Schwarz; Chevalier and Ellison | pages fetched, key numbers and phrases searched | Present on each page |

Not re-fetched (accepted from the fact sheet): the SEC investor guide and bulletin, the four SEC press releases, Lowe v.
SEC, section 5 of the Investment Company Act, ICI's Excel data tables.

Consistency: SPIVA (92.89%, 34.6% of 760) and Mind the Gap (9.9 / 8.7 / 1.2 / 0.4 / 1.2) agree with the value investing
primer. Magellan (13.4 / 21.8 / 16.2, no losing year 1978 to 1989) agrees with the Peter Lynch profile. Guru grades
(6,582, 68, 47.4%) agree with the hedge fund primer. `posts/2026-11-29-cathie-wood.md` does not exist; its fact sheet
has no competing count of large stakes.

## (c) Changes made (old → new, short form)

Post:

1. "The five largest covered 95% of the 3,640 ETFs" → "had agreements with 95%".
2. 24 Aug 2015: "In the first minutes ... stayed there for about 13 minutes" → fell 20% or more "at some point" in the
   day; the large fund traded far below its holdings' value "until about 9:43, 13 minutes into the session".
3. March 2020: "investment-grade company bonds" → "investment-grade bonds", "Around the same dates" for high-yield;
   both terms and "market order" defined.
4. "must earn 7.76%" → "7.75%".
5. SPIVA section: added the edition and date (U.S. Year-End 2025, data to 31 Dec 2025, published March 2026).
6. One-year table: S&P's scorecard added as the source next to InvestmentNews.
7. Added the 20-year figures for small-company (90.3%) and medium-sized (89.7%) funds. First half of 2026: "(from a
   summary; not verified at the source)" → edition named, The Idea Farm linked, "S&P's own document was not opened".
8. Persistence: edition named in the text; figure note "as reported by a newsletter; S&P's document was not opened" →
   removed; source → "report 2" with S&P's URL.
9. Added one balancing sentence: 49.4% of 338 top-half funds of 2023 stayed there in 2024 and 2025, against 25% by
   chance. Added the fund counts 459 and 458 to the closure figures.
10. Mind the Gap citation "6 Aug 2026" → "Mind the Gap 2026, Aug 2026".
11. Leveraged single-stock ETFs in the gap list: added "In the ten such funds Morningstar examined".
12. Sector gap "about three times the average" → "about two and a half times".
13. Thematic success rates: the text now says they are from the 2024 edition (returns to 30 June 2024) and what the
    2025 edition says; the duplicate sentence left the figure note.
14. "Actively managed funds held about a third of US thematic assets in 2021 ... about 20% in 2025" → 73% indexed in
    Sept 2025; active thematic ETFs led by ARK roughly one third in 2021, about 20% in 2025, with the ambiguity stated.
15. Woodford bullet rewritten from the FCA: £10.1bn to £3.6bn, 8% saleable within seven days, £5,888,800 and
    £40 million, ban, referred to the Upper Tribunal, findings provisional, no ruling published by 28 Nov 2026.
    Wikipedia link and "The outcome was not found" removed; AIM share, Utilitywise, October 2019 closure and
    300,000 investors removed (not checked at a primary source).
16. Leveraged ETFs: "Reports from 2026 count several hundred ... (not verified at the source)" → 355 in Feb 2026
    (Reuters, Morningstar data) and the SEC's nine letters of 2 Dec 2025 (Bloomberg reprint).
17. Television study paragraph rewritten: 1,149 picks, 826 measured, Jul 2005 to Feb 2009, 2.4% overnight, under 1%
    within 100 trading days, top fifth 7% to 2%, sells 0.29%; the "more than 3%" and 6.7% attributed to the Jan 2009
    draft. CXO summary link dropped.
18. Magellan: "No source for it exists" → "No source for it has been found, and Fidelity said in 1996 that it had
    made no such study" (as in the Lynch profile).
19. Definitions added at first use: book value, sold short, momentum, Nasdaq-100, R.
20. Sources: S&P's scorecards and the FCA release moved to primary; secondary list and the "Limits" paragraph
    rewritten to match what was and was not opened.

Fact sheet: Woodford block replaced with the FCA's facts and the status; section 7 now lists the three versions of
the television study with their numbers; section 8 records that both S&P documents were read, with the mid-cap and
small-cap rows and the extra persistence rows; section 9 has the sourced leveraged-ETF facts; 7.76% → 7.75%; index
share in 2024 "50.9%" → "50.8%" (the series already said 50.8); "Not verified" block rewritten.

## (d) Doubts that remain, most serious first

1. **Woodford.** No Upper Tribunal ruling or hearing date was found, which is not proof that none exists. The text is
   worded as "no decision had been published by 28 November 2026". Worth one more look on the day of publication.
2. **Cathie Wood profile not written yet.** The primer links to it three times and quotes two ARK numbers (at least 24
   companies with 10% or more, $58bn, Bloomberg, Feb 2021). When the profile exists, these must match it or give way
   to a link. The build note about the missing page stays until then.
3. **S&P documents were read in third-party copies** of the PDFs, because S&P's site refuses automated access. The
   numbers agree with the value primer and with two press reports. Publication dates (March 2026 for SPIVA, May 2026
   for the Persistence Scorecard) are second-hand; the Mid-Year 2026 figure is second-hand.
4. **Length.** 7,126 words by the build's counter against a target of 5,000 to 6,500. The draft was already near the
   top; the corrections added about 500 words. Nothing was cut.
5. **Television study.** The journal's typeset article was not opened. The October 2010 version is taken as final
   because its abstract matches the published one. The link to the January 2009 draft is a DOI that curl on this
   machine could not open (certificate error); the file itself was fetched through WebFetch.
6. **Morningstar's "one third, now 20%"** can be read as ARK's share or as the share of all active thematic ETFs. The
   text now says so.
7. **Index share by year.** Only seven of the sixteen yearly values were re-derived, and with an estimate for commodity
   ETFs. ICI's four published values agree.
8. **Leveraged single-stock ETF count** comes from a Reuters report read in a syndicated copy; Morningstar's own data
   was not seen. A reported November 2026 statement by an SEC official on 3x and 5x funds was not verified and is not
   in the post.
9. The statement that investors in leveraged single-share ETFs trailed the plain shares rests on Morningstar's sample
   of ten ETFs; the text now says so. (The 2017 to 2025 comparison in the Nasdaq-100 figure note was recomputed from
   Yahoo monthly adjusted closes: QQQ +451%, TQQQ +1,983%, as in the fact sheet.)
