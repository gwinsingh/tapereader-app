# David Tepper: review of the post before publication

Reviewed 29 November 2026. Post: `posts/2026-11-29-david-tepper.md`. Fact sheet: `research/investor-styles/david-tepper.facts.md`.
Web searches used: 3 of 3. Everything else by direct fetch. `node scripts/blog/build.js --check --only david-tepper`: check passed, 13 figures, 7,154 words (see doubt 7).

Verdict: **ready to publish** after the corrections below. No error was found that changes the argument of the post. The main gain of the review is one source the author could not open (Bloomberg Markets, February 2010), which confirms most of the figures that had been marked "not verified" and corrects two of them.

## (a) What was recomputed

All with scripts (Node), from freshly downloaded Yahoo chart data (22 symbols, daily closes to 27 Nov 2026), the 43 Form 13F tables, the 2009 13F text files and the Form ADV PDF fetched again from the SEC.

| Item | Post said | Recomputed | Result |
|---|---|---|---|
| Two-year results in the tiles | +13.6%, +86.0%, +70.1% | With the confirmed yearly figures (−29.2/+60.9, −25/+148.8, −26.7/+132): +13.9%, +86.6%, +70.1% | Corrected |
| Gain needed after a loss | +33% to +41% | 25% needs 33.3%; 29.2% needs 41.2% | OK |
| $1m to $181m, July 1993 to May 2014 | 28.3% a year | 28.28% over 20.87 years | OK |
| Implied rate mid-2014 to end 2018 | about 11% | 11.2% (25% a year for 25.5 years = ×296; ÷181 over 4.63 years) | OK |
| New: 30.7% a year to Sept 2009, then to $181m | n/a | ×77.5 by Sept 2009; about 20% a year from then to May 2014 | Consistent with the other figures; in the fact sheet only |
| Insiders' share from Form ADV | 94%; parts 15.71 / 3.42 / 1.26 | Azteca $15,713,809,589 at 100% plus 73% of Palomino's $4,682,291,818 = $19.13bn of $20,396,101,407 = 93.80%; outsiders $1.264bn = 6.20%. The two funds add up exactly to the regulatory assets | OK; now labelled as an own calculation with its inputs |
| Latest 13F (30 Sep 2026) | $7.56bn, 24 positions, Micron 17.6%, top five 55.9%, top ten 80.4%, Alibaba 2.6% | Same. Total $7,559,628,593, 24 rows; the table fetched today is byte-identical to the author's copy | OK |
| 13F ranges 2016–2026 | largest 8.0% to 28.6%; top five 36% to 67% | 8.0% to 28.6%; 35.9% to 66.8% (43 filings) | OK |
| China share of reported stocks | 9.8%, 24.1%, 38.2%, 45.2% | Same | OK |
| Alibaba share counts, 12 quarters | 4.35 … 1.85m; −84% from the peak | Same (1Q26 is 3,465,000, shown as 3.47); 1.85/11.84 = −84.4% | OK |
| Reported stocks end 2022 to mid-2023 | $1.35bn to $5.39bn, "four times" | $1,348m to $5,389m = 4.0 times | OK |
| 31 Mar 2009 filing | $848m; 47,550,000 Bank of America shares, $324m, 38%; financials 93% | $847.76m; 324,291/847,760 = 38.3% | OK |
| Micron | 500,000 to 1,665,000 shares; $167 to $338; $285, $1,065, $712 | Same ($167.32, $285.41, $337.84, $1,065.11, $712.42) | OK in the post; a slip in the fact sheet corrected |
| After the filing, 30 Sep to 17 Nov 2026 | Micron −33.1%, Nvidia −31.9%, ten lines −17.1%, S&P 500 −4.1% | Same (weights 75.5% of the filing) | OK |
| Bank of America, February–March 2009 | −19.3% to $5.56; $3.79; $5.16; 20-day average $6.93, less 10% = $6.24; low $3.14 after 7 trading days; −39%, −44%; $13.51; $15.06; +380%; +26.0% on 23 Mar | All reproduced (20-day average $6.931; −39.1%, −43.5%; +379.6%) | OK |
| Citigroup | $1.02 low, $3.31, +225% | $1.02 (5 Mar), $3.31, +224.5% (prices before the 1-for-10 consolidation) | OK |
| Conversion premiums | not in the post | $6.24 against $5.16 = +20.9%; Citigroup $3.46 against $2.52 = +37.4%. Bloomberg Markets printed "21 percent" and "37 percent" | The author's method is confirmed; added to the post |
| Month-end index chart 2009, 52 values | as printed | All reproduced (one rounding difference: Bank of America June 93.7 against 93.8; left) | OK |
| S&P 500 after eight statements, 6 and 12 months | as printed | All 16 values reproduced; −32.8% to 23 Mar 2020; −11.2% from 31 Mar to 8 Apr 2025 | OK |
| China chart, 48 values; changes from 26 Sep 2024 | as printed | All reproduced; Alibaba +63.6% after 12 months, −17.5% to 17 Nov 2026; peak on 2 Oct 2025 | OK |
| Five policy events, 4 and 12 weeks, worst close | as printed | All reproduced | OK |
| S&P 500 fund with dividends, yearly | 13 values | Reproduced; added 1995 +38.0% and 1997 +33.5% for the two new bars | OK |
| Whirlpool (new) | n/a | $265,050,729 / 3,190,207 = $83.08; $105,144,000 / 1,950,000 = $53.92; 432.3/7,384 = 5.9% | Added |

Doubt 5 (prices stop at 17 November 2026): kept. The feed now runs to 27 Nov 2026 and shows a fall of 3.7% in the S&P 500 on 20 Nov and a rise of 4.7% on 23 Nov. To the last close the comparisons are a little different (Alibaba −14.6% instead of −17.5% from the interview; Micron −39.3% instead of −33.1% from 30 Sep) and no statement in the post changes. The stated date is used consistently, so it stays.

## (b) Sources fetched

| Claim | Source fetched | Supports it? |
|---|---|---|
| Yearly returns 1998, 2008 and others (doubt 1) | Bloomberg Markets, Feb 2010, "Bullish at the Brink" (archived PDF, full text) | Yes, and better than expected: 1998 −29.2%, 1999 +60.9%, 2003 +148.8%, 2008 −26.7% for the flagship fund (not the offshore fund, as the post had it), plus 2H 1993 +57.6%, 1995 +42%, 1997 +29.5%, 30.7% a year net to Sept 2009, the three losing years named, lock-up terms, Algoma, Marconi, 30% peak in financials. 2001 is not in it |
| 2001 return | one web search | No reliable source. 61% and 67% both circulate. Taken out of the chart |
| More than 25% a year net; three losses above 25%; 132% in 2009; eight of nine years; 2018 down slightly | Institutional Investor, 23 May 2019 | Yes. It does not name the three years |
| 2025: +23.3%, Alibaba 75%-plus | Institutional Investor Rich List, 26 Mar 2026 | Yes. Does not say net or gross (now stated in the chart note). Tepper fourth, $3.3bn |
| 2024: +8.25% | Institutional Investor Rich List, 21 Mar 2025 | Yes. Also confirms the "everything" remark |
| 2023: 18% to 19% | Institutional Investor, 4 Jan 2024 (opening only) | Yes |
| 2022 +12.5%; 28% before fees; Panthers $2.275bn | Bloomberg via Wealth Management, 5 Jan 2024 | Yes; it gives 2023 as "roughly 20%" (added to the chart note) |
| 2013 +42%; $19.3bn; $1m to $181m; "nervous time" | Institutional Investor, 15 May 2014 | Yes |
| 2012 +30% after fees | CNBC, 14 May 2013 | Yes |
| 2009 pay (doubt 2) | Wall Street Journal, 23 Dec 2009 (archived opening); New York magazine (author's saved copy) | Journal: "on track to earn more than $2.5 billion for himself, according to people familiar with the matter". New York magazine: "nearly $4 billion", with no source given. The post attributed the $4bn to a ranking "per New York magazine": corrected. The ranking itself (AR magazine, spring 2010) could not be opened; the New York Times report of it is blocked |
| Treasury terms, 25 Feb 2009 (doubt 3) | home.treasury.gov tg40 | Yes, exact wording. The 10% discount belongs to the Capital Assistance Program, as the post says |
| Citigroup, 27 Feb 2009 (doubt 3) | Treasury tg41; Citigroup's 8-K exhibits on EDGAR | Treasury: converts up to $25bn, dollar for dollar with private holders, on the most favourable terms offered. Citigroup: "at a conversion price of $3.25 a share". Added, and kept apart from the 10% discount |
| Sizes and prices of the bank trade (doubt 3) | CNBC transcript; Bloomberg Markets; Tribune-Review; 13F | "12c … 15c … 20c on the dollar" and "two and three bucks" in his words; 30% of assets at the peak (Bloomberg Markets); $6.5bn to 30 Sept; about $7bn for the year. No source gives the dollar size of the position |
| SEC order, 2010 | sec.gov (redirects, opens) | Yes, every figure. New York magazine's wording of his denial corrected |
| Washington Mutual (doubt 4) | Reuters via Fox Business; Harvard Law School Forum; American Banker; the confirmation order of 23 Feb 2012 (SEC copy) | Opinion of 13 Sept 2011: confirmed. Outcome: paragraph 10 of the order vacates "for all purposes" the parts of the September opinion and order that relate to the standing motion. The post's "could not be confirmed" is replaced by this |
| Algoma (doubt 4) | Bloomberg Markets | His own account: first mortgage bonds described as preferred shares, 20 cents, sold at 60 to 80 within the year. Rewritten |
| Delphi | Daily Record 2008; Aftermarket News (archived copy; the live page refuses automated fetches); just-auto/Reuters 2009; Bloomberg Markets | Yes. "Claims for breach of contract and fraud", specific performance up to $2.55bn. Settlement with a payment per Reuters' sources |
| Form ADV (doubt 6) | adviserinfo PDF, fetched again; still the filing of 25 Mar 2026 | Yes |
| Latest 13F and filing date | EDGAR | Yes: filed 16 Nov 2026 |
| New: Schedule 13D on Whirlpool, 3 Mar 2026, with his letter | EDGAR | Found by the reviewer in the filing list; it also gives his business address (West Palm Beach) |
| Forbes | forbes.com profile | $28.5bn, rank 82, age 69, Palm Beach; "$17 billion under management … primarily his own" |
| LCH end 2024 | private banking magazin, 20 Jan 2025 | Yes: $37bn since inception, $2bn in 2024 |
| LCH end 2025 (doubt 7) | Institutional Investor, 19 Jan 2026 | No Appaloosa line. It says the top 20 names did not change. The post now says exactly that |
| 15 investors, $1.25bn to $1.5bn, about 70% his own | Bloomberg via CNBC, 5 Oct 2019 | Yes |
| The eight statements | CNBC (five pages), Fortune, Market Folly | Yes, except one misquotation: he did not say the market "doesn't look rich"; the words are "It's not rich". Corrected |
| Florida move and return | Financial Advisor magazine; Fox Business (Wall Street Journal text) | Yes |
| "Everything", 26 Sep 2024 | Bloomberg and South China Morning Post refuse automated fetches; the BNN Bloomberg address now shows no article text | Not reopened. The quotation is confirmed by Institutional Investor (2025); the 13F facts in that paragraph were recomputed |

2026 return of the fund: not found, and the post says so. Nothing in the text implies a figure.

## (c) Changes made to the post (old → new, short form)

1. Summary: "since 1993" → "from 1993 to 2018" (the 25% figure ends in 2018).
2. At a glance: "94% … computed" → own calculation with a pointer to its inputs; worst years now with figures (29.2%, 25%, 26.7%); status "runs Appaloosa from Short Hills" → firm's office in Short Hills, his own business address in West Palm Beach (Schedule 13D); two sources added to the line under the table.
3. Career timeline: "each followed by the three best" → "by a gain of 60% or more" (2001 is reported above 1999's 60.9%, so "three best" was not supported); Goldman "1986 … within six months" → "1985–1986"; yearly figures made exact.
4. How he got started: hiring year (sources differ); a third account of the partnership story (1988, 1990, 1992) added, text tightened.
5. Edge table and "What cannot be copied": "his own or insiders'" → "insiders' (own calculation)"; "the rest is locked up" → "outside investors agreed to lock-ups".
6. Sizing: "financial companies were perhaps 20%" → "the shares of financial companies" (his words); Bloomberg Markets' 30% of assets added.
7. Risk: the brass ornament in the past tense with its source; the three years now named from Bloomberg Markets; lock-up terms sourced and "(Wikipedia …; not verified)" removed; one sentence on what went wrong in 2008.
8. Tiles: figures made exact, two-year results recomputed (13.6 → 13.9; 86.0 → 86.6), note rewritten: the 2008 figure is the flagship fund's, not the offshore fund's.
9. Long-run table: row for September 2009 added (30.7% net, about 38% gross); the unverified "23% to 25%" removed.
10. Yearly bar chart: 2001 removed (not verified); 1995 and 1997 added; 1998, 1999 and 2003 exact; series renamed "as reported"; title, sub and note now say 14 years sourced, 18 missing, which source gives which year, and which years are missing.
11. LCH: sentence on the end-2025 table rewritten to say what was and was not found.
12. Grade callout: "about a dozen years … pages that would not open" → 14 years; 18 without an exact figure; six of the older figures rest on one feature. Grade B unchanged.
13. Whose money: paragraph with the inputs and the limits of the 94% calculation.
14. Algoma: rewritten from his own account; "(not verified)" replaced by "no independent record".
15. Russia, Enron: figures exact; Marconi now sourced; Mirant dropped.
16. Delphi: "up to $2.55bn"; exact wording of the claims; "never decided"; Bloomberg Markets on the loss.
17. Bank timeline and "What he read": Citigroup's $3.25 exchange added as a separate transaction; premiums of 21% and 37%; the Treasury quotation cut to 13 words; his memory of "March" against the document's date.
18. "What he bought": "below $3 … under $1" → his own "$2 to $3", "near $1", with the lowest closes.
19. Outcome: the Journal's sourcing; 117.3% to 30 Sept; the $4bn no longer attributed to a ranking by New York magazine.
20. "The year before": "more than 25%" → 26.7%.
21. New paragraph: Whirlpool, 2025–26, from the Schedule 13D and the 13F filings.
22. Calls table: misquotation corrected.
23. SEC: "had not knowingly broken the rule" → "denied knowingly manipulating the share price, by New York magazine's account".
24. Washington Mutual: rewritten with the date, the committee, the threshold, the mediation and the vacatur of 23 Feb 2012.
25. Delphi (criticism): attribution to New York magazine; Appaloosa's position added.
26. Manner: "former employees … shouting and objects thrown" → what one person told the magazine, and his reply.
27. Routine: his business address; Forbes "on 28 November" → "at the end of November".
28. Sources: four primary documents and the Bloomberg Markets feature added; limits paragraph rewritten.

Fact sheet: new source keys (BBM10, 13D, WAMU12, CITI09); sections 1, 2, 3, 4, 5, 6, 7 and 8 corrected to match; scorecard evidence updated (scores unchanged: 6, 8, 4, 8, 4, 6; grade B); the one-line record now also gives 30.7% to September 2009; "Not verified" block rewritten (resolved items listed as resolved).

Rules check: no "you" or "your"; links to other posts are only the allowed ones; front matter as required, `draft: true` left; figure JSON valid, series lengths match, blank lines before and after each block; one quotation per source.

## Conflicts with the credit primer (not edited)

- The primer (text, line 429, and its timeline) says that on 27 February 2009 "$25 billion of the government's Citigroup preferred shares was converted into common shares, a 36% stake". On that date the conversion was announced and agreed: "up to" $25bn, matched to private exchanges, at $3.25 a share (Treasury tg41; Citigroup 8-K). It was carried out later in 2009. This post says "agreed to convert up to $25bn". Suggested primer wording: "the Treasury agreed to convert up to $25 billion".
- Shared numbers that agree: lows of $1.02 (5 March) and $3.14 (6 March 2009); Bank of America $13.51 on 7 May 2009.

## (d) Doubts that remain, most serious first

1. **The older yearly figures rest on one feature.** 1995, 1997, 1998, 1999, 2003 and 2008 come from Bloomberg Markets (February 2010), whose chart gives "fund investors" as its source. Reliable, but single-sourced and unaudited. The post says so.
2. **2001** (+61% or +67%) is not verified and is out of the chart; it is mentioned once in the chart note as unverified.
3. **The $4bn for 2009**: where it first appeared was not confirmed. The post states both figures with what each source says.
4. **September 2024 interview**: the Bloomberg and South China Morning Post pages could not be reopened. "Everything" is confirmed elsewhere; the paraphrase that he had expected easing but not on that scale rests on the two blocked pages.
5. **Whirlpool**: the company's reply was not looked for beyond the filing, and the result of the position is not public. The paragraph reports his allegation as his.
6. **Returns for 2024 and 2025** are Institutional Investor's figures without a net or gross label.
7. **Length**: 7,154 words against a target of 5,000 to 6,500 (6,499 before the review). The corrections added sourced detail; sibling posts reviewed in this batch are of similar length. Trimming is possible in "Signature trades" if the limit is firm.
8. **Prices in 2026** come from one data feed; two closes are cross-checked against 13F values. The feed's closes after 17 November are not used.
9. The Tribune-Review's "below $3" for Bank of America and "below $1" for Citigroup fit intraday prices only (lowest closes $3.14 and $1.02; Yahoo's daily lows show Bank of America under $3 only on 20 February 2009). The post now gives his own wording and the closes.
10. The Journal article carries a "Correction & Amplification" note that could not be read.
11. Two cited pages refuse automated fetches but exist (Aftermarket News, confirmed in an archived copy; just-auto, confirmed through WebFetch). The BNN Bloomberg address in the China section now loads without the article text; the facts cited from it were confirmed in the 13F.
