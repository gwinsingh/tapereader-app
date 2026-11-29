# Review: credit-primer (`posts/2026-11-29-credit-primer.md`)

Reviewed 29 November 2026. Verdict: **ready to publish** after the corrections below, with the doubts listed in
section (d). Build check passes: 6,856 words, 18 figures (it was 6,485 before the review; the target for a primer is
5,000 to 6,500, so the post is now about 5% over, all of it from added sources and exact wording).

Scripts and downloads used for the review are in the system temp folder (`credit-review-scripts`, `credit-review-dl`),
not in the project.

## The author's five doubts, answered first

1. **Frontier notes "at about 32 cents".** No bond quote exists in the sources that could be reached (one more web
   search found none; the CDS auction site needs a browser). The number is a residual: the fair value of all Frontier
   debt "at quoted market prices" in the 10-Q for 31 March 2020 ($10,117m) less the $6,562m of debt ranking ahead of the
   notes taken at face, divided by $10,949m of notes = 32.5 cents (35.5 if the senior debt traded at 95). The post now
   says exactly that in the text, in the figure's bar label ("Implied price ... (an estimate)") and in the figure note.
2. **ICE BofA high-yield spread.** Read FRED's table again: first observation 28 Nov 2023 (3.90); low 2.59 on
   22 Jan 2025; high 4.61 on 7 Apr 2025; 2.68 on 19 Feb 2025; 2.60 on 28 Aug 2026; 3.12 on 30 Sep 2026; 3.77 on 25 and
   26 Nov 2026, the highest of 2026. All six values in the post are right. The post cites single values only (no table
   or chart of the ICE series), which stays within the notice on FRED ("Reproduction of this data in any form is
   prohibited except with the prior written permission of ICE Data Indices"). The older peaks (about 22 points in
   December 2008, about 11 in October 2002 and March 2020) stay marked "(not verified)"; a Fed note that was tried does
   not state them.
3. **Private-credit events of 2025 and 2026.** See section (b). Confirmed from a primary document: the First Brands
   indictment (29 Jan 2026), the guilty plea of a third man, the liabilities figure. Confirmed from a law firm's
   account: the not-guilty pleas and the conversion to Chapter 7 on 1 Sep 2026. Confirmed from Bloomberg headlines and
   search summaries only: the Barings cap and the Moody's outlook (April 2026). Not confirmed and now marked
   "(not verified)": the $7bn of withdrawals (FT) and the $129bn fundraising record (Reuters). Cut: the Powell remark
   of 30 March 2026 (a paraphrase of a living person's words that could not be read at the source).
4. **Distressed index for 2008–09 and 2024–26.** The post said 2008 and 2009 "are usually quoted as a loss of about
   25% and a gain of about 28% (not verified)". Those came from the author's memory with no source. Removed. The post
   now says the years are missing and that this leaves out the hardest test of the strategy. 2024 to 2026: the text
   already said "not found"; unchanged.
5. **The published hedge fund primer.** The author is right. See "Finding for a published post" below.

## Finding for a published post

**Post:** `posts/2026-11-24-hedge-fund-equity-primer.md` (live). Not edited.

**What is wrong.** The figure "Activist hedge funds against the S&P 500, 2013–2023" shows the HFRI ED: Activist Index
for 2022 as **−8.16%**. That number is the 2022 return of the **HFRI Event-Driven (Total) Index – Asset Weighted**.
The Activist index returned **−16.37%** in 2022.

**Source.** HFR Media Reference Guide, 9 September 2024
(https://mondovisione.com/_assets/files/HFR-Media-Reference-Guide-2024.09.09.pdf), page "HFRI Indices – 2022 Monthly
Performance". In the text of that page the eight event-driven labels sit one or more rows away from their numbers.
Three independent checks agree:

- The August 2022 column is the only one aligned with the labels: 0.93, 0.51, 0.18, 1.76, 0.44, 0.94, 1.66, 1.02 from
  top to bottom. With each August value put into the number row of the same rank, every row compounds to its printed
  yearly total and its four quarterly totals (within 0.02): Total −4.83; Asset Weighted −8.16; **Activist −16.37**
  (monthly: −5.43, 0.73, 0.13, −5.59, −3.75, −7.64, 5.58, 0.18, −7.23, 6.73, 3.22, −3.37; quarters −4.62, −16.07,
  −1.88, +6.46); Credit Arbitrage −1.93; Distressed −4.27; Merger Arbitrage +2.84; Multi-Strategy −9.41; Special
  Situations −5.25. With any other pairing the rows do not compound to their totals.
- The row carrying −16.37 moves like shares (−7.64% in June, +6.73% in October 2022), which fits an activist index
  and not a distressed-debt index.
- HFR's own commentary in the same guide says the Activist index "gained +1.2 percent" in August 2024. In the 2024
  table the row printed beside the Activist label shows 0.40 for August, and the row printed beside the Distressed
  label shows 1.19. So the same shift exists on the 2024 page, by HFR's own words.

The other ten yearly values in the live figure (2013–2021 and 2023) match the guide.

**What would need to change in the live post.**

- Figure data, line 335: `-8.16` becomes `-16.37` in the "Activist funds" series.
- Figure note, line 338: "Over the ten years 2014 to 2023 the activist index returned 6.2% a year" becomes
  "**5.2% a year**" (recomputed: 5.24% a year, a total gain of 66.7%, against 6.23% and 83.0% with the wrong value).
  The index fund's 11.9% a year is unchanged. The next sentence stays true: the activist index still beat the fund in
  one year of the eleven, 2022, by losing less (−16.37% against −18.18%), though by 1.8 points instead of 10.
- Fact sheet `research/investor-styles/hedge-fund-equity-primer.facts.md`: line 106 ("2022 −8.16") becomes −16.37;
  line 158 ("HFRI Activist 2014–2023: 6.23% a year (×1.83)") becomes 5.24% a year (×1.67).
- The takeaway under the figure ("The funds as a group trailed the index") gets stronger, not weaker; no change
  needed.

## (a) What was recomputed

All with scripts (`calc.js`, `etf.js`) from freshly downloaded inputs.

| Item | Result |
|---|---|
| Bond prices, 10-year 6% coupon at 4, 5, 6, 7, 8, 10, 12% | 1,162.22 / 1,077.22 / 1,000 / 929.76 / 865.80 / 754.22 / 660.99: match |
| Loss at 8%; 2-year and 30-year at 8%; yield of a 5-year bond at 600 | −13.42%; 964.33; 774.84; 19.12%: match |
| Corporate bonds 8,615 + 1,699; high-yield share; three risky markets | 10,314; 16.47%; 4,771: match |
| S&P default series, 44 years: mean, median, years above 8%, years below 2% | 3.88; 3.16; 1990, 1991, 2001, 2002, 2009; nine: match |
| Expected loss 3.88% × 51%; same for 2009; spread left over | 1.98; 5.04; 1.79 points: match |
| BBB to BB five-year default multiple | 4.23: "by four" is right |
| GZ spread: yearly averages and highest months 1996–2026, long-run averages, October 2026 percentile | all 62 values match; 1.73; 2.11; lower than 85.3% of months: match |
| GZ spread, 2007–2009 monthly path (36 values) | match |
| GZ "lowest of that cycle, 1.47 in May 2007" | **wrong**: December 2004 was 1.459, May 2007 1.471. Corrected |
| Capital structure example and the 30-cent table | 100/75/0; 100/100/50; 83.3/0/0; −58%, +25%, +150%, +233%: match |
| Frontier per $1,000 of notes | cash 119.92, new notes 68.50, 22.32 shares; $16.81 plan price; totals 563.6 / 777.5 / 1,047.8; 1.73, 2.39, 3.22 times $325: match |
| Frontier debt at market: 57.8% and 68.7% of face; residual for the notes | match; 32.5 cents (35.5 at 95) |
| Merger example | 4.17%; 8.51% a year; −$10; 83.3% break-even; +8 and −4 for ten deals: match |
| HFRI Distressed 2013–2023 | +70.9%, 4.99% a year; beat HYG in 7 years and SPY in 3 (2016, 2018, 2022): match |
| HFRI Merger Arbitrage 2013–2023 | 4.66% a year, no losing year, March 2020 −9.58%: match |
| HFRI yearly values against the guide | Distressed, Merger Arbitrage: every year matches; 2022 values confirmed by the compounding check above |
| HYG, JNK, SPY, LQD yearly returns 2008–2025 from Yahoo adjusted closes | all match the fact sheet; HYG 5.08% and SPY 10.97% a year 2008–2025; HYG down in 2008, 2015, 2018, 2022 |
| Drawdowns 2007–09, 2020, 2022 and recovery dates | HYG −34.2 / −22.0 / −15.8; JNK −38.5 / −22.9 / −16.7; SPY −55.2 / −33.7 / −24.5; HYG price only −41.9; LQD −21.5 (2008) and −25.0 (2021–22); recoveries 2 Dec 2009, 4 Nov 2020, 7 Mar 2024: match |
| Highs and lows used in the lead-and-lag section | 2020, 2022, 2025 and autumn 2026 dates all match; S&P 500 7,818.93 on 6 Oct 2026 to 6,910.39 on 20 Nov, −11.6%; HYG high 25 Aug 2026 |
| S&P 500 falls | −49.1, −56.8, −33.9, −25.4%: match |
| Bank of America and Citigroup closes | 33.74 → 3.14 (−90.7%) → 13.51 (4.3 times); 17.96 → 1.02 (−94.3%) → 3.81: match |
| Bank of America reference price (for the Tepper post) | 20-day average to 9 Feb 2009 $6.93; less 10% $6.24; close 25 Feb $5.16: match |
| SPY average daily range | 0.81%, 6.54%, 1.01%, 6.06%; ratios 8.1 and 6.0: match |
| Private credit 350 → 2,600 | 7.43 times, 16.7% a year over 13 years: match |
| Stress test amounts | sum 74.6: match |
| Citigroup: $25bn at $3.25 | 7.69 billion shares (new, in the fact sheet) |

## (b) Sources fetched

| Claim | Source | Result |
|---|---|---|
| Market sizes, private credit growth, "low end of their historical range", default rate, payment-in-kind, AI debt, $290bn of high-yield mutual funds | Fed Financial Stability Report, 13 Nov 2026 (PDF read in full text) | Supported. Two wordings tightened: the default rate reached "the upper end" of its history (the post said "the top"); redemption requests are "trending lower" (the post said "lower by the third quarter") |
| High-yield spread values | FRED table BAMLH0A0HYM2 | Supported, all six values |
| GZ spread | Fed data file ebp_csv.csv | Supported; one wording error (cycle low) |
| Default rates by year and by rating; 145 defaults, nearly 60% distressed exchanges | S&P 2024 default study (PDF, tables 1 and 24) | Supported (1993–2024 rows and the BBB to CCC rows checked line by line) |
| Recovery rates by type of debt | S&P LossStats study, April 2017 | **Could not be opened** (HTTP 403 to curl and WebFetch). Not re-read |
| Frontier: debt and its fair value; notes converted; cash, new notes, shares; enterprise value range; $6.45bn market value; $38.50; Nasdaq suspension; "more than 75%" | 10-Q for March 2020, 10-Q for June 2021, 10-K for 2021, 8-K of 20 Jan 2026, 8-K of 17 Apr 2020, disclosure statement | All supported |
| Stress tests: $599bn, $74.6bn, 9.1%, bank amounts, common equity takes losses first | Fed SCAP results, 7 May 2009 | Supported |
| Capital Purchase Program: about $205bn, 707 institutions, 5% then 9%, warrants | US Treasury page | Supported |
| Citigroup conversion of 27 Feb 2009 | Citigroup release (8-K exhibit) and Treasury release tg41 | **Post was wrong**: it said the shares "was converted" on that date. It was an offer and an agreement: $3.25 a share, the Treasury matching up to $25bn, about 36% on the maximum exchange. Corrected |
| Treasury's terms of 25 Feb 2009 | Treasury release tg40 | Not in the post before; added (9% preferred, convertible at a 10% discount to the price before 9 February, automatic after seven years) |
| HFRI yearly returns | HFR guide (PDF) | Supported; label shift confirmed |
| Altman and Benhenni: definition of distressed, 11.08%, 17.4%, −2.4%, 2.76%, 38.52%, 16.81% | Oxford Business Law Blog | Supported. The post does not say the figure of 200 institutions and $350–400bn comes from there (it cites the Wikipedia overview): correct, the blog does not carry it |
| IMF: $2.1tn, three quarters in the US, more than a third of borrowers, smaller markdowns, "appear to be limited" | IMF blog, 8 Apr 2024 | Supported, quotation exact |
| HYG and JNK table | iShares and State Street pages | Supported, every cell |
| First Brands: indictment, charges, guilty plea of a third man, liabilities | US Attorney's release of 29 Jan 2026 (copy on irs.gov; justice.gov shows a bot check) | Supported. Charges: continuing financial crimes enterprise (Patrick James only), conspiracy to commit wire and bank fraud, wire fraud, bank fraud, conspiracy to commit money laundering |
| First Brands: not-guilty pleas; plan rejected 24 Aug 2026; conversion to Chapter 7 on 1 Sep 2026 | Nelson Mullins, 3 Sep 2026 | Supported |
| Tricolor bankrupt in September 2025 | SEC release 2026-77 | Supported |
| Barings cap; Moody's outlook | Bloomberg, 6 and 7 Apr 2026 | Headlines and search summaries only (paywall): 5% cap after requests for 11.3%; outlook to negative from stable |
| $7bn of withdrawals; Powell, 30 Mar 2026; $129bn fundraising | FT and Reuters | Not reachable (the sites refuse automated requests). Marked or cut |
| Macro primer's Baa spread (6.16 and 4.31) | the published macro primer | Agrees |

Not fetched in this review (taken from the author's fact sheet): US Courts guide and the Bankruptcy Code sections, the
SEC bulletins, Rule 144A, the four academic abstracts, the Cambridge Associates note, the UBS bulletin, and the
Wikipedia overviews of TARP, credit ratings, credit default swaps and distressed securities. The legal numbers
(120 days, 18 months, two thirds and more than half, seven largest creditors, $100m) are the standard ones.

## (c) Changes made

Post:

1. Citigroup bullet: "On 27 February 2009, $25 billion ... was converted into common shares, a 36% stake (Wikipedia)"
   → the offer and the Treasury's agreement of that date at $3.25, up to $25bn, about 36% on the maximum exchange,
   carried out later in 2009; sources Citigroup's release and Treasury tg41.
2. New bullet "The terms of 25 February 2009" (Treasury tg40), because the Tepper profile depends on it and this
   primer owns the number.
3. Bank timeline: new entry for 25 Feb 2009; the 27 Feb entry reworded ("agrees to swap up to $25 billion ... at
   $3.25"); "sells its last Citigroup shares, for a profit of about $12 billion" → "sells the last of its Citigroup
   common shares. Its profit on Citigroup is put at about $12 billion"; note extended.
4. "The conversion at Citigroup and the stress tests answered it" → "The terms of 25 February, the Citigroup exchange
   and the stress tests answered it."
5. Warning box: "at its lowest of that cycle, 1.47 points, in May 2007" → "1.47 points in May 2007. Since 1998 only
   one month had been lower, December 2004 at 1.46."
6. Frontier text: the 32 cents is now described as a figure worked out from the company's single market value for all
   its debt, "not a quoted bond price".
7. Frontier figure: bar "Estimated price" / part "Price paid" → "Implied price ... (an estimate)" / "Implied price";
   note says how the first bar is derived.
8. "a buyer at about 32 cents" → "a buyer at the implied price of about 32 cents".
9. HFRI bullet on 2008 and 2009: unsourced figures removed; replaced by a statement that the years are missing.
10. Private credit, borrowers: "to the top of its short history, with heavy use" → "to the upper end of its short
    history, with elevated use".
11. Private credit, withdrawals: Wikipedia citation replaced by the two Bloomberg reports with the figures; Fed wording
    corrected.
12. Private credit, First Brands: heading "Fraud risk in opaque lending" and the unsourced statement that the collapse
    "exposed borrowing that sat outside its balance sheet" → "Lending that was hard to see", what prosecutors allege,
    the indictment, the not-guilty pleas; sources the US Attorney's release and the law firm's account.
13. Private credit timeline: liabilities "$10 billion to $50 billion" (not checked) → prosecutors' "more than
    $9 billion"; $7bn entry marked "(not verified)"; indictment entry adds the not-guilty pleas and dates the third
    man's plea; Powell entry cut; April entry given figures; conversion entry adds that the court rejected the plan;
    $129bn entry marked "(not verified)"; "at the top" → "at the upper end"; note and source rewritten; `sourceUrl`
    now the Fed report instead of Wikipedia.
14. "about 6% of all business debt" → "about 6% of the debt of non-financial businesses".
15. "77% of the debt for company buyouts in 2024" → "... worldwide in 2024".
16. Blank line added before the second `[!test]` callout (it followed a list item directly).
17. "average R" defined at first use in the swing-trading test callout.
18. Sources and "Limits of this research" updated to match.

Fact sheet: Citigroup entry corrected with the primary sources; Capital Assistance Program terms added; GZ cycle low
corrected; reviewer's check of the HFR label shift added; a "Checked in review" block added to section 10; the
"Not verified" block updated ($3.25 now verified; LossStats not re-read; status of each private-credit event); word
count updated.

## Second pass: Wikipedia citations removed (29 November 2026)

The post no longer cites Wikipedia anywhere (eight links, two timeline notes and the Sources list). Build check
passes: 6,913 words, 18 figures (about 6% over the 6,500 target; this supersedes the 6,856 given above).

| Place | Before | After | Source opened |
|---|---|---|---|
| Rating agencies | "about 95% of the business (overview)"; "the same overview lists [issuer pay] among the causes of the 2007 mortgage crisis" | "had issued 94.4% of all ratings outstanding at the end of 2021"; the crisis clause cut | SEC staff report on rating agencies, February 2023: supported |
| Fallen angels | link to the overview of distressed securities | plain definition, no link | none needed |
| Size of the distressed market | "In 2012 more than 200 institutions ... $350 billion to $400 billion (overview, citing Altman)" | cut; replaced by "a third of Frontier's senior notes was $3.6 billion of face value" (calculated: 10,949 / 3) | Altman's 2012 text not found in a few fetches |
| TARP | "became law on 3 October 2008 with $700 billion authorised (overview)" | "began on 3 October 2008 with $700 billion authorised by Congress, cut to $475 billion in 2010" | US Treasury TARP page (figures to 30 Sep 2023): supported |
| Citigroup and Bank of America | "each received $45 billion (overview)" | Citigroup: $25bn on 28 Oct 2008 and $20bn more with a guarantee on about $306bn; Bank of America: a further $20bn and a guarantee on about $118bn | Joint statements of 23 Nov 2008 and 16 Jan 2009 (federalreserve.gov): supported. Bank of America's first $25bn was not confirmed, so the "$45 billion each" wording went |
| Lehman auction | 8.625 cents (overview) | same number | New York Fed Staff Report 372, May 2009: "the final settlement price was 8.625", auction of 10 October: supported |
| Business development companies | "created by Congress in 1980 ... at least 70% of its assets in private US companies (overview)" | "created by a law of 21 October 1980 ... at least 70% of its assets in private or thinly traded US companies and similar holdings" | Investment Company Act section 55 (15 USC 80a-54) with its source note: supported. investor.gov refused the fetch |
| Buyout debt | "77% ... in 2024 (overview, citing S&P Global)" | cut | S&P Global returned HTTP 403 |
| Bank timeline | "First nine banks"; "Nov 2008"; "Dec 2010 ... profit of about $12 billion"; "19 Dec 2014 ... $441.7 billion returned on $426.4 billion"; note citing the overviews | "First purchases ... $25 billion of them in Citigroup"; "23 Nov 2008"; "2010 ... sold for $31.9 billion, $6.9 billion more than the $25 billion they cost"; "30 Sep 2023 ... $443.5 billion paid out and $443.1 billion collected"; title now "2008–2010, and the final count"; source line added | US Treasury TARP page: supported. The $12bn and the 2014 figures were not confirmed (the Treasury release tried was a different document) |
| Private-credit timeline | two entries marked "(not verified)" from Wikipedia's summaries ($7bn of withdrawals; $129bn raised) | both cut; note and source line no longer name Wikipedia | FT and Reuters refuse automated requests |
| Sources and Limits | named Wikipedia | updated | |

Consequences for the doubts in section (d): doubt 6 (Wikipedia as source) is closed. In doubt 2 the two unverified
entries are gone from the post. New small doubt: the month of the last Citigroup share sale is given only as "2010".

## What the Tepper post should say (not edited here)

The two posts agree after this review. For the shared numbers the Tepper profile should keep to these:

- **25 February 2009, Capital Assistance Program** (Treasury release tg40): a preferred share paying 9%, convertible
  at the bank's option "at a 10 percent discount to the price prevailing prior to February 9th", converting
  automatically after seven years. For Bank of America: average close over the 20 trading days to 9 February $6.93,
  so about $6.24; close on 25 February $5.16. The Tepper draft says this already.
- **27 February 2009, Citigroup**: the Treasury *agreed* to convert up to $25bn of its preferred shares, matching
  private holders, at **$3.25** a share; about **36%** of the common shares on the maximum exchange. It should not say
  the conversion happened on that day. The Tepper draft's wording ("agrees to convert ... alongside private holders")
  is right; if it adds a price or a stake, these are the figures.
- **Share prices**: Bank of America $3.14 on 6 March 2009 and $13.51 on 7 May 2009; Citigroup $1.02 on 5 March 2009
  (before the 1-for-10 consolidation of 2011).
- **Stress tests**: 19 banks, ten needed $74.6bn in all, Bank of America $33.9bn, results on 7 May 2009.
- **Default and recovery rates, spreads**: the Tepper draft gives none; if it adds any, they should be the primer's:
  high-yield default rate 3.88% a year on average 1981–2024 and 9.89% in 2009 (S&P); senior unsecured bonds recovered
  49 cents on average (S&P LossStats); the Fed's GZ spread peaked at 7.84 points in November 2008; the ICE high-yield
  spread was 3.77 points on 26 November 2026.
- The Tepper draft says most of the 2009 bank position was bought "at 12 to 20 cents" on the dollar (his own account).
  The primer gives no such price and does not contradict it.

## (d) Doubts that remain, most serious first

1. **Recovery figures (S&P LossStats, April 2017)** could not be re-read: the S&P address refuses automated requests.
   The whole recovery figure and the 49 cents used in the expected-loss arithmetic rest on the author's reading. The
   numbers are in line with other published recovery studies, but nobody has checked them twice.
2. **Barings and Moody's (April 2026)** are confirmed from Bloomberg's headlines and search summaries, not from the
   articles. **The $7bn of withdrawals and the $129bn fundraising record** are still Wikipedia's summaries and carry
   "(not verified)".
3. **First Brands' status after 3 September 2026** was not checked beyond the law firm's account: a trial date, a
   verdict or a plea since then would not have been seen. The post says "no trial outcome was found".
4. **Citigroup exchange completed "later in 2009"**: the months (July to September) are from memory; the Fed's paper
   of 7 May 2009 still calls the offers "announced". The post gives no month.
5. **Frontier's 32 cents** remains an estimate. It is labelled as such in three places.
6. **Wikipedia is still the cited source in eight places** (rating agencies' 95% share; fallen angels; the 2012 size of
   the distressed market; TARP's $700bn and the $45bn each for Citigroup and Bank of America; the Lehman auction
   price; the BDC rules; the 77% buyout share). The published primers of the series do the same, and none of these is
   in dispute, but they are secondary.
7. **ICE high-yield peaks before 2023** (about 22 and about 11 points) stay "(not verified)".
8. **S&P's default rate for 2025** is still missing (marked in the post).
9. **Length**: 6,856 words against a target of 6,500.
10. **The date of the SEC's Tricolor action** differs between Wikipedia (17 Dec 2025) and the SEC page as read
    (18 Aug 2026). The post does not use it.
