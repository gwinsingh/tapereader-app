# Review: Cathie Wood (`posts/2026-11-29-cathie-wood.md`)

Reviewed 29 November 2026. Build check: passed (7,802 words, 15 figures). Front matter matches the task message; `draft: true` left in place. Web searches used: 3.

## (a) What was recomputed

Scripts (node, in a temp folder) on fresh downloads from the Yahoo chart endpoint (daily closes to 27 Nov 2026, dividends and splits) and on the fact sheet's inputs.

| Item | Post | Recomputed | Result |
|---|---|---|---|
| ARKK calendar-year returns 2015 to 2026, S&P 500 TR, QQQ | figure | identical to 0.1 point | ok |
| Growth of $100, all 15 points, three series | figure | identical | ok |
| Annualised: to peak 40.2 / 13.5 / 22.1; to 30 Oct 2026 13.1 / 13.6 / 18.2; to 27 Nov 2026 11.6 / 13.2 / 17.5 | table | 40.23 / 13.47 / 22.11; 13.05 / 13.61 / 18.22; 11.57 / 13.17 / 17.52 | ok |
| Peak to 27 Nov 2026: −55.2 / +101.3 / +100.0 | table | −55.24 / +101.33 / +100.03 | ok |
| Worst fall −81.1% (12 Feb 2021 $156.58 to 28 Dec 2022 $29.64); S&P −1.1%, QQQ −21.7% | text | −81.07; −1.06; −21.75 | ok |
| 25 quarter-end drawdowns | figure | identical | ok |
| Gain needed: 428.3%; 134% from the low; 125% more; 5.8 years at 15% | figure | 428.27; 134.5; 125.3; 5.81 | ok |
| "After a 33% loss: 50%" and "after a 67% loss: 200%" | figure | 49.3% and 203.0% | **fixed** (labels now "one third" and "two thirds") |
| Without 2017 and 2020: $79 against $309 | text | 79.2 / 308.8 | ok |
| Beat both indexes in 5 periods, trailed both in 5 | note | 5 and 5 | ok |
| Prospectus check: 2025 +35.49, 5 years −9.03, 10 years +14.99, 2026 to 30 Oct +4.98 | fact sheet | same (prospectus 35.58, −9.01, 15.02, 5.01) | ok |
| Money-weighted return, launch to 31 Jul 2026 | −6.6% (−6.5 to −6.8) | −6.62% mid-period; −6.46% start; −6.79% end | ok, own estimate |
| Same to 31 Jul 2021 / 2022 / 2024 / 2025 | fact sheet: +28, −29, −15.5, −7.1 | +28.5, −28.8, −15.5, −7.1 | ok |
| Identity: flows 10,933,027,985 − result (−4,898,571,897) … − distributions 471,957,263 = net assets 5,562,498,825 | tiles | exact | ok |
| Cumulative results, ARKK and eight ETFs; fund totals sum to −9.42 | figure | same (2023 total −13.59 or −13.60 by rounding) | ok |
| Share of inflows: 57.6% in six months, 77.5% in twelve; average creation price $121.15 | text | 57.6, 77.5, 121.16 | ok |
| Fees $488m | tile | 488,269,340 | ok |
| Tesla split adjustment: 4,000/15 = 267; 7,000/15 = 467; 3,000/3 = 1,000; 4,600/3 = 1,533; 2,900/3 = 967 | figure | same | ok |
| Tesla closes: end 2023 $248.48, end 2024 $403.84, end 2025 $449.72, 27 Nov 2026 $400.00; misses 13.5%, 55.0%, 73.9% | figure | same | ok |
| Dec 2021 paths (40%, 15%), ARKK −28.5%, −6.6% a year; 29 Mar 2022 −2.6% | figure | same; 40% end point 513.1 (was 513.2) | ok; a 30% path added |
| Nvidia: November 2022 average $15.31; 4.9m shares = $737m | text | same | ok |
| Teladoc −97.3%, one-day −40.2%; Zoom −84.3%; ARKG −83.7% | text | same | ok |
| 200-day filter: $364 / $185, −80.9 / −63.6, 134 switches; from the peak $45 / $36; QQQ $637 / $404 | test callout | 364.2 / 185.1, same falls, 133 or 134 switches by counting rule, 44.8 / 36.4, 637.0 / 404.4 | ok |
| SARK −68.4% against ARKK −42.4% | text | price only. With distributions reinvested: SARK −46.8%, ARKK −41.9% | **fixed** |
| Bitcoin 20-fold to $1.2m | text | 20.2 | ok |

## (b) Sources fetched

| Claim | Source opened | Supports? |
|---|---|---|
| Results of operations, flows, net assets, fiscal 2020, 2021, 2022, 2025, 2026 | ARK ETF Trust N-CSR for 2021, 2022, 2026 (SEC EDGAR) | Yes, to the dollar. Line: "Net increase (decrease) in net assets resulting from operations" |
| Six months to 31 Jan 2021: +$6.55bn result, +$10.22bn flow, $22.61bn | N-CSRS filed 29 Mar 2021 | Yes |
| Share counts and values (Tesla, Teladoc, Zoom, Roku, Invitae, 2U, Palantir, Nvidia), Jul 2021 and Jul 2022 | same N-CSR reports | Yes |
| Prospectus returns, +5.01% to 31 Oct 2026, sole manager since inception, 0.75% | 485BPOS of 24 Nov 2026 | Yes |
| Venture fund 30.26% against 19.35%; $1.77tn SpaceX; $500 minimum | ARK Venture Fund N-CSR | Yes |
| Bitcoin fund $2.89bn at 30 Sep 2026 | ARKB 10-Q | Yes |
| Tesla $7,000 for 2024, published 31 Jan 2020, before the splits | ARK's article (archive.org) and ARK's article of 19 Mar 2021, which restates it as $1,400 after the 5-for-1 split | Yes. The author's reading was right; the "not verified" mark is removed |
| Tesla $3,000 for 2025, 19 Mar 2021 | ARK's article (archive.org) | Yes |
| Tesla $2,600 for 2029, bear $2,000, bull $3,100, 12 Jun 2024 | ARK's article (archive.org) | Yes |
| Tesla $4,600 for 2026, bear $2,900, bull $5,800, 60% robotaxi | Bloomberg via TechCentral | Yes (ARK's own page not reachable) |
| Tesla $4,400 for 2031, 80% robotaxi | 24/7 Wall St., 20 Oct 2026 | Yes (ARK's own page refused the fetch) |
| Tesla $4,000 by 2023, said in 2018 | Fortune, 12 Jun 2024 | Yes |
| December 2021 article, "deep value", date | ARK's article (archive.org), dated 17 Dec 2021 | Yes, and it states 30% to 40% a year for five years, with a note that ARK revised the statement and that it is about its strategies in general |
| "50%" in early 2022 | not found | **Cut** |
| Open letter to the Fed | ARK's page (archive.org), dated 10 Oct 2022 | Yes |
| Hwang seed capital | Reuters, 7 May 2021 (archive.org) | Yes. Date corrected from 30 Mar to 7 May 2021 |
| Morningstar $14.3bn, ARKK $7.1bn, ARKG $4.2bn, more than double the next family | Business Insider via Yahoo | Yes |
| ARK spokeswoman, 109% | Fortune, 24 Apr 2024 | Yes |
| "is a liability" as a 2024 statement | Morningstar note of 4 Apr 2022; Fortune 2024 | **No.** The sentence is in the April 2022 note. Fixed |
| "The firm has no risk management personnel"; 45.5%; 60 to 35; Negative | Morningstar, 4 Apr 2022 | Yes |
| 10% guideline, $80bn, 2008 account, crisis plan, concentration in companies owned 10% or more | Morningstar, 1 Apr 2021 | Yes |
| Interview: liquidity provider, volatility quote, 2020, Nvidia, China | interactive investor, 15 Dec 2025 | Yes, but "named three mistakes" overstated it. Reworded |
| Burry quote and puts | CNBC, 17 Aug 2021 | Yes |
| "averaging down" quote | CNBC, 7 Mar 2022 | Yes |
| 30% to 40%, Laffer, age 57 | CNBC via NBC San Diego | Yes |
| Tesla +665%, Square +286%, $17bn, more than $8bn inflows | CNBC, 23 Dec 2020 | Yes for these; Invitae, Roku and Teladoc percentages are behind the paywall, not seen |
| Resolute option, July 2016, notice 29 Oct 2020, loan | Institutional Investor, 28 Dec 2020 | Yes |
| Nvidia sold mostly in November 2022; "check-the-box" | Investing.com via Yahoo; Fortune, 26 May 2023 | Yes |
| GDP above 7%, oil $30 to $35 | Stocktwits, 25 Sep 2026 | Yes; wording tightened |
| Rize, $452m, 11 funds | PR Newswire | Yes |
| Primer: $58bn and 24 companies | Bloomberg, 16 Feb 2021, reprint | Yes: "ETF assets to $58 billion"; "10% or more of at least 24 companies". The primer is right |
| Legal and regulatory | ARK Form ADV Part 2A, 24 Aug 2026; SEC adviser database (firm 169525); SEC litigation releases and administrative proceedings lists; one news search | None found. See (d) for what was not searched |
| Firm assets today | Form ADV Part 2A | $27.593bn on 30 Jun 2026 |
| Published dollar-weighted return | Morningstar (Arnott), 21 Dec 2021 and 12 Jun 2023 (archive.org) | Same direction: 9.9% against 41.3% over five years to Nov 2021; "sharply negative" since inception to May 2023. No published figure for 2026 found |
| Invitae and 2U bankruptcies | EDGAR 8-K lists, Item 1.03, 14 Feb 2024 and 25 Jul 2024 | Yes |
| Move to Florida | CNN, 7 Oct 2021 | Yes |
| Bitcoin $1m by 2030 | ARK Big Ideas 2022 (PDF, 25 Jan 2022) | Yes |

Not reachable: ARK's live site (403), The Block (bot check), Reuters, the Department of Justice, Pensions & Investments, the South China Morning Post, the BLS pages (403 to this client), SEC full-text search (403), a second price feed (bot check, not used). One attempt to read archived Reuters reports on Bill Hwang was blocked by the session's permission system and was not retried.

## (c) Changes made (old to new)

Post:

1. Tesla figure note: "split basis ... from memory ... not verified" to confirmed from ARK's own two articles. Source line and link now point to ARK.
2. Tesla section: added a table of every target (published date, target year, price as published, in today's shares, outcome) and a paragraph on the 2020 figure; dates added (31 Jan 2020, 19 Mar 2021, 12 Jun 2024); bull case for 2022; bear and bull for 2029; 80% robotaxi share for 2031; the 2023 model named as not verified.
3. Forecast of returns: "(not opened; the date ... not verified)" to the verified article of 17 Dec 2021 with its 30% to 40% range and ARK's revision note. The "50%" sentence cut. Chart: a 30% path added, note says the range was for the strategies in general.
4. Fed letter: "not verified" to the dated, sourced summary.
5. Hwang: seed capital now sourced (Reuters, 7 May 2021); conviction worded as racketeering conspiracy, fraud and market manipulation; bail and appeal marked as not opened. Wikipedia citation removed.
6. SARK: −68.4% against −42.4% to total-return figures −46.8% against −41.9%, with the price figure explained.
7. Greengold: "Two years later he wrote ... 'is a liability'" to "the same note called ... a liability, a line that Fortune quoted again".
8. "She has named three mistakes" to two concessions plus the China statement. Second quotation from the same interview ("too far, too fast") paraphrased (one quotation per source).
9. Regulators and courts: "a dedicated search could not be completed" to what was searched and found (none), with the Form ADV statement and the limits.
10. Money-weighted return: new sub-section with the method, its limits, the "own estimate" label and the Morningstar comparison; "own calculation from the audited statements" in the table reworded.
11. Dollar totals: the line they come from and the fiscal periods are now stated; comparison with Morningstar now explains the difference in period and method, and adds the ARKK pair (−$6.9bn, −$7.8bn against $7.1bn). "No later edition was found" to "not established".
12. ARK's reply: Wood's own answer of December 2025 added beside the spokeswoman's.
13. Liquidity: Bloomberg's $58bn and 24 companies added, with the reason it differs from the $46.0bn of 31 January (consistency with the primer).
14. At a glance: firm-wide assets ($27.6bn, 30 Jun 2026) added; brochure added to the sources line.
15. Recovery figure: "33%" and "67%" labels to "one third" and "two thirds".
16. Cumulative figure note: "Six years of gains" to "The years from launch to July 2021".
17. Wikipedia citations removed everywhere: employer "too risky" (now Barron's, not opened, marked), move to Florida (CNN), Nikko (P&I headline, marked), Invitae and 2U (SEC 8-K), bitcoin $1m (ARK Big Ideas 2022), "devout Christian" (sentence cut: personal, and no source opened).
18. Succession: "No successor has been announced" to Morningstar's statement about Brett Winton.
19. Stocktwits forecast wording; 2029 and 2031 targets' "current price" basis stated; record box says the feed was re-read.
20. Sources section rewritten to match.

Fact sheet: a dated review block at the top (new sources, firm assets, regulatory findings, recomputed returns, Tesla confirmations, SARK, Greengold, Hwang date, Wood's reply); scorecard line 6 evidence corrected (30% to 40%, not 50%; regulatory evidence), score unchanged at 7; "Not verified" list updated. Other scores left as they were: the evidence supports them.

## (d) Doubts that remain, most serious first

1. **Bill Hwang's present legal status.** The conviction (July 2024) and sentence (18 years, November 2024) are well known but no source could be opened in review; the bail and appeal status of March 2026 rests on a Reuters report listed in Wikipedia's references. The post says so. Whoever publishes should open one Reuters or Department of Justice page, or cut the two sentences after "Hwang's own firm collapsed in March 2021".
2. **Length.** 7,802 words against a target of 5,000 to 6,500. The draft was already over the limit; the review added about 500 words (method, Tesla table, regulatory findings). Nothing was cut.
3. **Prices after 17 November 2026** still rest on one feed (unchanged when read again on 29 November). The 30 October value agrees with the prospectus.
4. **Court dockets and FINRA arbitration were not searched.** The "none found" statement covers the firm's own Form ADV, the SEC adviser record and the SEC's enforcement lists.
5. **Tesla models of April 2022, April 2023 and October 2026** were not read on ARK's own pages. The first and third are confirmed by Bloomberg (via TechCentral) and 24/7 Wall St.; the 2023 model is mentioned as not verified and left out of the table.
6. **Morningstar's since-inception dollar-weighted number** (2023) is in a chart that could not be read; a search summary gave −17%, close to this method's −16.9% to July 2023, but that number is not quoted in the post. Whether the "value destroyed" study has a later edition is not known.
7. **Marked "not verified" in the post:** the Barron's report on AllianceBernstein, the origin of the name, Nikko's 15% (a headline), the history of the SARK fund. CNBC's 2020 percentages for Invitae, Roku and Teladoc are behind a paywall. The Block (bitcoin, November 2025) could not be re-read.
8. The fact sheet's "ARKK third among single funds" in Morningstar's study is not in the Business Insider article; it is not used in the post.

## Finding for a published post

None. The primer's sentence ("In February 2021 ARK's funds, with $58 billion, owned 10% or more of at least 24 companies", Bloomberg, 16 Feb 2021) matches its source. This post now carries the same figures with the date, next to its own $46.0bn for 31 January 2021.
