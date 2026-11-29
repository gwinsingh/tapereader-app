# Review log: alexis-ohanian

Reviewed 28 Nov 2026 (29 Nov UTC). Post `posts/2026-11-29-alexis-ohanian.md`, fact sheet `alexis-ohanian.facts.md`.
Build check after the changes: passed, 3,276 words, 9 figures. Web searches: WebSearch was not available; 5 search-page
fetches (2 DuckDuckGo, 3 Bing), none useful. Everything else came from fetching known URLs.

## (a) What was recomputed

All with a script, from the filings and price data fetched again.

| Item | In the post | Recomputed | Result |
|---|---|---|---|
| Reddit shares after the offering | 158,993,090 | 21,603,260 + 122,113,303 + 15,276,527 = 158,993,090 | ok |
| Reddit at $34 | $5.4bn | $5.406bn | ok |
| Advance's stake at $34 | $1,435m | 42,207,274 x $34 = $1,435.0m | ok |
| Advance's share "at the listing" | 30.1% | 26.5% after the offering, 29.4% before (final prospectus); 30.1% is the S-1's figure on a different count | **wrong, corrected** |
| Multiple and yearly rate on $10m | 143 times, 33% a year, 17.4 years | 143.5 times, 33.1%, 17.39 years | ok as an upper limit |
| Same on $20m | not shown | 71.8 times, 27.9% | added to the note |
| "Each 10% becomes about 3%, worth $143m" | 3% | 2.65%, $143.5m | **corrected to about 2.7%** |
| Huffman's stake | 3.3%, $159m | S-1: 4,681,772 x $34 = $159.2m (3.3%); final prospectus: 4,666,695 = $158.7m (3.2% before, 2.6% after; he sold 500,000 shares) | label corrected |
| Reddit on 27 Nov 2026 | $18.1bn | 193,093,731 x $93.83 = $18.12bn | ok |
| "A kept slice of a few percent worth more than the whole sale" | claim | 1% of the 2006 company = $14.35m at the listing | ok |
| Initialized funds I to V | $626m | 7 + 39 + 125 + 225 + 230 = 626 (626.15 with the filed $39.15m) | ok |
| Coinbase cheque as share of the fund | 4.3% | 4.29% | ok |
| Coinbase since first close | -67% | $328.28 to $107.04 = -67.4% | ok |
| Seed stake against the fund (new) | not shown | 0.66/0.8 x $680m = $561m = 80 x $7m | matches Forbes's "more than 80 times" |
| Fund I, II, Arete I ratios | 1.77, 0.92, 1.19 | 1.770, 0.924, 1.186 | ok |
| Kryptós against target | 4% | $7.8m / $177.6m = 4.4% | ok |
| Fund III round against offering | $186.6m of $520m | 35.9% | ok |
| Form ADV fund values | sum equals regulatory assets | 31 funds, sum $1,346,897,919 = Item 5.F exactly; 22 Olympic-named vehicles | ok |
| Ether, end Jan to end Jun 2022 | -60% | $2,688.28 to $1,067.30 = -60.3% | ok |
| 50,000 ether | $82m at $1,641.50 | live price 29 Nov UTC $1,641.29 = $82.1m; last full close 27 Nov $1,661.08 = $83.1m | reworded "about" |
| NFT falls | 74% and 98% (dollars) | in ether 66.9% and 94.9%; the $450,000 for 117 ether does not fit the ether price of Jan 2022 (about $363,000) | **changed, see (c)** |
| Chelsea Women | £200m, more than 18 times revenue | 20 / 0.10 = 200; 200 / 11 = 18.2 | ok |
| Age | 43 | born 24 Apr 1983 gives 43 on 29 Nov 2026 | ok (date not from a primary record) |

Figures: all nine blocks are valid JSON with README fields, blank lines before and after, short labels.

## (b) Sources fetched

Supported the claim:

- Reddit S-1, final prospectus (424B4), 10-Q for Q3 2026 (SEC): share counts, $34, no mention of "Ohanian" in either prospectus, 10-Q cover count. The final prospectus also gave two things the author missed: the 26.5%/29.4% figures and Advance's $25.0m Series E purchase in June 2021.
- Form D filings on EDGAR, all nine Seven Seven Six vehicles: every number and date in the post matches (Fund I $150m offering 24 Sep 2020; Fund II $301,304,400, 156 investors, and Arete I $200,000,000, 152 investors, 15 Feb 2022; Kryptos $5.5m offering, nothing sold, 11 Jan 2023; Fund III/Arete II $520m offering 21 Apr 2023, $186.6m from 39 investors 10 May 2024; Marathon $100m 29 Jan 2026; Fund IV $300m 20 Apr 2026; Olympus $50m, $8,247,422 sold, 31 Jul 2026).
- Form D filings for Initialized II ($39.15m, 2013), III ($125m, 2017), IV ($225m, 2018), V ($231.85m offering, 2020) and the first vehicle (Feb 2012, $10m offering). These replace Wikipedia as the source.
- Form ADV of 776 Management (PDF, 31 Mar 2026) and brochure (March 2026): regulatory assets, each fund value and owner count, fees of 1% to 2.5%, the quoted phrase, the 2% founder programme, sole ownership through his trust, no disciplinary disclosure.
- Court record of Real v. Yuga Labs (CourtListener docket, order Dkt. 288, third amended complaint Dkt. 289): see (c) 9.
- Yahoo chart endpoint: RDDT $93.83 and COIN $107.04 on 27 Nov 2026, COIN $328.28 on 14 Apr 2021, ether month-end closes.
- CoinGecko public API: floors of 28.1 ether ($46,130) and 6 ether ($9,848); 90.3% and 97.7% below their dollar peaks.
- Fortune 28 Oct 2025 (quote, $10m, mother's illness, "naive", November 2014 return); Fortune 23 Feb 2024; CNBC 25 Jul 2018 ($10m to $20m); CNBC 5 Jun 2020; Yahoo transcript 2019 ($12,000, paid in equity, "high conviction"); TechCrunch 31 Oct 2006 (date of the sale; added as source); TechCrunch 20 Apr 2021 ($7m fund, $5m from one backer, $9m cap); TechCrunch 14 Aug 2020 (Tan's remark, fund IV $225m); TechCrunch 10 Jun 2021 (2%); TechCrunch 1 Feb 2022 ($500m, "primarily", Cerebro); TechCrunch 14 Jan and 13 Mar 2026 (Digg); Crunchbase News 23 Feb 2022 (18 of 23); Forbes Colombia 16 Apr 2021 (three cheques, $680m including later cheques, Tan credited); Fortune 15 Jul 2021 (shares distributed, he left to invest earlier); Fortune 31 Aug 2022 ("a nearly 60x return to LPs", Tan on YouTube); Decrypt 30 Aug 2022; Cointelegraph 22 Feb 2023; Boardroom 31 Jan 2022 (Met Gala pin, Ape #5797; gives $280,000 for the Punk); Sportico via Yahoo 12 Aug 2022 (fees of $2m to $5m, Angel City above $100m in April 2021; opened on the finance.yahoo.com host, the sports host returned 429); Front Office Sports 25 Sep 2024, 2 Jan 2025, 28 Oct 2025; NBC/CNBC 17 Jul 2024; City AM 26 May and 12 Sep 2025; Fortune 12 Dec 2022; Decrypt 3 Oct 2025; Bloomberg Law 22 Oct 2025 (opening paragraphs only); publisher's page for the book.

Did not support the claim, or could not be opened:

- Fortune 28 Oct 2025 does not say he "wishes more advisers had been at the table". Cut.
- NBC News (CNBC) on Chelsea does not mention The Times; it cites "a person familiar with the deal". Corrected. It does confirm the board seat.
- Decrypt says the judge ruled "Thursday" (2 Oct 2025); the order itself is dated and docketed 30 Sep 2025, and it dismissed the whole complaint with leave to amend. Corrected to the court record.
- Bloomberg 14 Dec 2021 (fund multiple): paywalled, not opened. Moved out of the body into the limits note.
- Marathon Handbook 21 May 2026 ($2.1m prize pot): 403, not re-read. Kept with the author's citation, worded as an announcement.
- DappRadar (NFT prices): 403. The CryptoPunks site loads its sale history by script; not read.
- Wikipedia was cited twice in the post. Removed (rule: never cite it).

## (c) Changes made (old to new, short form)

Post:

1. Reddit tiles: "The 2006 buyer's remaining 30.1% at $34" to "remaining stake at $34 ... 42.2m shares, 26.5% of the company. At most 143 times". The tile contradicted itself: $1,435m is 26.5% of $5.4bn, not 30.1%.
2. Reddit tiles note: "30.1% at the listing ... about 3% ... If the buyer added money in later rounds (not verified)" to "29.4% before the offering and 26.5% after ... about 2.7% ... The 143 is an upper limit, not the buyer's return: the prospectus shows it paid $25m for more shares in 2021 ... If the 2006 price was $20m, the multiple halves to 72."
3. Huffman tile: "3.3% at $34" to "shares and options at $34, 3.2% before the offering".
4. Sale of Reddit: added the TechCrunch report of 31 Oct 2006 as source for the date; "said that he was naive and wishes more advisers had been at the table" to "called his younger self naive".
5. At a glance: Wikipedia link removed; age now "from the commonly published birth date ... (not checked against a primary record)". Headline record and two figure items: "almost 60 times after fees" to "almost 60 times (returned) to its investors", the wording the opened source supports.
6. Fund multiple paragraph: no longer says Bloomberg "reported" it (page not opened). Now: firm's own figure, Fortune's words, not audited, plus Forbes's cross-check (seed cheques worth more than 80 times the fund at the first-day price, before fees).
7. Money-raised chart: source "TechCrunch, Wikipedia and Crunchbase News" to SEC Form D filings; Initialized III note "also reported as $115m" to "closed in 2017"; note now says the last bar is the latest filed figure and more probably came in later. Text: added that the adviser filing shows Fund III and Arete II with $364m of gross value and 59 and 50 investors at the end of 2025, so the $186.6m of May 2024 is not the final amount.
8. Seven Seven Six: added his reply to TechCrunch on the crypto focus; "offering of $5.5m" now adds "with nothing yet sold"; timeline "Crypto fund registered at $5.5m" to "files a $5.5m offering"; cut the unverified "$776m plan" sentence.
9. Commitments chart (lead 1): series renamed "Committed by investors (Kryptós: 2022 target)"; note rewritten: "None of these ratios is an investment return ... appear to include commitments not yet called (an inference ...) ... A fund's return to its investors cannot be worked out from them."
10. NFTs (lead 3): "85 ether (about $177,000) and 117 ether (about $450,000) (not verified) ... 74% and 98% below those prices" to "85 ether ... and 117 ether ... (not verified; Boardroom puts the first at $280,000) ... 28.1 ether (about $46,000) and 6 ether (about $9,800) ... 67% and 95% below the reported prices in ether, and 90% and 98% below each collection's own peak in dollars". Quadrant cell changed the same way. Ether price "at $1,641.50 ... $82m" to "about $1,640 ... about $82m". Cut the sports-card sentence (the collecting claim was unverified).
11. Chelsea: "The Times reported about 10% for about £20m" to "CNBC, citing a person familiar with the deal, reported £20m for 10%"; added the board seat; date 15 May 2025.
12. Athlos (stale status): "prize money rose from $663,000 to $2.1m across two meets in 2026. Its revenue and losses are not public" to: owned by him and his firm; no profit yet by his own statement of Oct 2025; $2.1m announced for 2026; the New York meet of 2 Oct 2026 was cancelled, with his reason and the promised 2027 return.
13. Angel City: "kept no control of the board ... No reply from the co-founders was reported" to "did not ask for control of the board ... adds that the co-founders helped to start the club and that he is not upset ... This is his account alone: Angel City did not immediately answer the publication's questions."
14. Class action (lead 5): rewritten from the court record. Old: "On 2 October 2025 the judge dismissed the securities claims ... The plaintiffs filed a revised complaint. Its status since was not found." New: named defendant; what the complaint alleges about him, marked as allegations; no reply to Fortune; complaint dismissed on 30 Sep 2025 with leave to file a new version; new version filed 10 Oct 2025 again naming him; defendants moved to dismiss it and he joined; no ruling on the docket copy of 24 Nov 2026; case appears open; no finding against him. Docket linked in the text and in Sources.
15. Digg: added the company's own explanation and its plan to rebuild.
16. Small: "stops" defined at first use; "lost most of it at the top of the NFT market" to "lost most of its value when bought near the top"; Sources list updated (court docket, Initialized Form Ds, Bloomberg moved to limits).

Fact sheet: reviewer notes added in sections 2, 3, 4, 5, 6, 7 and 8 with the corrections above; scorecard line 3 (evidence reworded, score unchanged at 4), line 6 (exact legal status, score unchanged at 7) and the "best single number" line (the 1.77 ratio is now stated not to be a return); "Not verified" block updated. No score was changed: grade C and 3/10 for verification fit the protocol's definition (self-reported or single outlet).

## (d) Doubts that remain, most serious first

1. **The class action may have moved since the docket copy.** CourtListener's copy was last updated on 24 Nov 2026 and shows no ruling on the motion to dismiss the third amended complaint; such copies can lag the court's own record. The post says "appears to be still open".
2. **Form ADV values and uncalled commitments.** That the fund values include uncalled commitments is still an inference. The post now says so and states plainly that the ratios are not returns.
3. **NFT purchase prices (85 and 117 ether) are still not verified.** They are marked so in the text and the figure, and the percentages that depend on them are given in ether only.
4. **"Almost 60 times"** rests on Fortune's report of Tan's own statement. The Bloomberg page that is said to add "net of fees" was not opened.
5. **Advance's return on Reddit.** Only the 2021 purchase ($25.0m) is disclosed; earlier purchases are unknown, so 143 times is an upper limit and the true figure cannot be computed.
6. **Athlos 2026.** The $2.1m prize pot page could not be re-read, and whether the London meet of 18 Sep 2026 took place was not checked.
7. **Fund III and Arete II final size** is unknown (no Form D amendment after May 2024).
8. **Date of birth** is the commonly published one, not from a primary record. Angel City's award date (July 2020) was not re-checked against a primary source.
9. **Length:** 3,276 words, 76 above the 3,200 target, because the legal status and the Athlos update needed room. Two minor sentences were cut to limit this.
10. Consistency with `2026-11-29-venture-primer.md`: no general venture number is restated in the profile (fees of 1% to 2.5% are this firm's own, from its brochure; the primer's standard is 2% and 20%); terms and the power law are left to the primer. No conflict found.
