# Review: Chamath Palihapitiya (short profile)

Reviewed 29 Nov 2026. Post `posts/2026-11-29-chamath-palihapitiya.md`, fact sheet
`research/investor-styles/chamath-palihapitiya.facts.md`. Build check: passed (4,062 words by the build's counter,
8 figures; two notes about the planned posts `/blog/peter-thiel` and `/blog/marc-andreessen`, both allowed).
Web searches used: 3 of 3. Everything else was fetched from known addresses (SEC EDGAR with the user agent
`research-notes-bot/1.0`, govinfo.gov, the firm's site, the Wayback Machine, Yahoo's chart endpoint, the press pages
the post cites).

## (a) What was recomputed

**Prices (node script, Yahoo chart endpoint, daily closes, 1 Sep 2017 to 27 Nov 2026).** Method: Yahoo's close is
adjusted for splits but not for dividends; Virgin Galactic's whole series is divided by 20 to undo the 1-for-20
reverse split of June 2024 (Yahoo lists it as 1:20 on 17 Jun 2024), so every price compares with the $10 issue
price. Akili is taken at its $0.434 buy-out price. All results match the post.

| Item | Recomputed | Post |
|---|---|---|
| SPCE, per $10 share, 27 Nov 2026 | $0.057 (raw close $1.14) | $0.06, −99.4% |
| OPEN / CLOV / SOFI / PROK, 27 Nov 2026 | $1.28 / $3.73 / $13.37 / $1.25 | same |
| $10 in each of six mergers | $20.12 of $60; average $3.353; −66.5% | $3.35; −66.5% |
| Four Hedosophia mergers | $18.44 of $40 | (fact sheet only) |
| Year-end closes, all four lines of the log chart | identical to two decimals | same |
| Peaks: SPCE $59.41 and OPEN $35.88 (11 Feb 2021), CLOV $22.15 (8 Jun 2021), SOFI $32.21 (12 Nov 2025) | confirmed | same |
| S&P 500 since first merged close: SPCE +140.1%, SOFI +73.7% | confirmed | +140%, +74% |
| SPCE after his last sale: 3 Mar 2021 $32.03; 13 May 2021 $15.50 (−51.6%); 3 Mar 2022 $8.25 (−74.2%) | confirmed | −52%, −74% |
| AEXA: close $10.64; trust $357.78m / 34.5m = $10.37; one third of 14,785,714 = 4.93m shares, $73.9m at $15 | confirmed | same |

**Form 4 totals (all 57 Form 3 and 4 filings of reporting owner CIK 1715450 downloaded and parsed).**

- Virgin Galactic: 3,800,000 shares on 14–15 Dec 2020 for $97,826,680 (average $25.74); 6,200,000 on 2–3 Mar 2021
  for $212,771,951 (average $34.32). Total $310.6m on $100m. Matches the post.
- ProKidney: twelve filings, 13,273,000 shares, $27,644,173, prices $5.47 (19 Sep 2023) to $1.1935 (17 Nov 2023),
  last block at $1.309. The post said $27.7m and a low of $1.31: corrected.
- Akili: 8.1m + 1.9m (trust) + 3.773m sponsor shares tendered at $0.434 on 2 Jul 2024. Matches.
- Clover: 20.5m founder shares, 10m bought at $10, 1,739,130 bought at $5.75 on 22 Nov 2021. Matches. New: the
  same filing shows his vehicle ChaChaCha SPAC C holding 29,158,480 shares after the warrant exercise, which
  implies 16,912,500 of the 20.5m founder shares (82.5%) went to it.
- IPOC arithmetic: $25,000 for 20,700,000 founder shares (20% of shares after the offering); 10,933,333 warrants
  for $16.4m; break-even ($0.025m + $16.4m + $100m) / 30.5m = $3.817; stake at $3.73 = $113.8m against $116.4m
  (−2.3%); founder shares at $3.73 = $76.5m. Matches.
- Founder shares of the four Hedosophia mergers: 15.75m + 10.15m + 20.5m + 19.925m = 66.325m. Matches.
- Sums: ten SPACs raised $5,347m; own money at $10: $656m; five outside funds paid in $1,182m. Match.

**Letters.** All eight performance tables (2018 to 2025) were read again from the images in the 2025 letter, which
reprints the earlier ones. The 2025 table and both figures in the post match exactly. Two slips in the fact sheet's
big table were corrected (2018 Opportunities II paid-in $16m, not $216m; 2022 Fund II net IRR 26.9%, not 26.5%).
Neither number is used in the post.

## (b) Sources opened and what they showed

| Claim | Source opened | Result |
|---|---|---|
| Fund table at 31 Dec 2025; Groq footnote; $400m markdown; no mention of the SPACs | Social Capital 2025 letter (text and table image) | Supported |
| Definitions of gross IRR, net IRR, TVPI, DPI; "unaudited track record"; own money, not all investments | 2025 letter, disclosures | Supported. "Total Value" is not defined; DPI to 2023 includes the principals' funds, "Net DPI" from 2024 |
| Early letters compared a gross figure with the S&P 500 (was "not verified") | Archived original of the 2019 letter, Wayback Machine, 29 Mar 2020 | Verified: gross IRR 32.9% a year 2011–2019 against 15.0%; overall gain 997% against 325% |
| 2019 letter revised later; holding company since 2018 | 2019 letter on the firm's site | Supported |
| "33 percent annually"; team-sport quotation; investor who got cash back; 10m views; 2018 closures | Institutional Investor, 31 May 2020 | Supported |
| Block quotation; GameStop calls | Institutional Investor, 4 Feb 2021 | Supported (only that the stock jumped after he said he bought calls) |
| Ten earlier SPACs, sizes, redemptions, co-investments; letter with "no crying in the casino"; vesting at $15, $17.50, $20; 30% | AEXA prospectus, 29 Sep 2025 | Supported |
| AEXA: no target, trust, deadline | AEXA 10-Q, 13 Nov 2026; filing list (no 8-K since) | Supported |
| $25,000 for founder shares; warrants; Hedosophia | IPOC prospectus | Supported |
| Suvretta (was from memory) | DNAA prospectus, 1 Jul 2021 | "An investment firm founded in 2011": wording corrected |
| IPOD wind-up at about $10.01 | 8-K, 20 Sep 2022 | Supported |
| Resignation as Virgin Galactic chairman | 8-K, 18 Feb 2022 | Supported (17 Feb 2022) |
| SEC closed the Clover investigation; DOJ inquiry still listed | Clover 10-K for 2025; 10-Q, 6 Nov 2026 | Supported, "against the Company" |
| Clover class action and derivative suits | Clover 10-K for 2023 and for 2024; court memorandum of 28 Feb 2022 and class-certification memorandum of 14 Feb 2023 (govinfo) | Corrected: he was a named defendant; motion to dismiss denied; derivative settlement finally approved 11 Jul 2024; two suits carry his name |
| Virgin Galactic class action | Court opinions of 7 Nov 2022, 19 Dec 2023, 2 Jul 2024 and memorandum of 20 Mar 2025 (govinfo); 10-K for 2025; 10-Q, 12 Nov 2026 | Corrected: he was a named defendant; all counts against him dismissed in 2022 with leave to amend; still one of three defendants in March 2025; settlement $8.5m, final approval pending at 30 Sep 2026; derivative suits finally approved 14 Aug 2026 |
| Hindenburg's allegations; no position | Hindenburg report, 4 Feb 2021 | Supported |
| CNBC's reading of the report; Clover's reply; SEC notice | CNBC, 4 and 5 Feb 2021 | Supported |
| Statements of 9 Apr 2020 and 15 Sep 2020; Groq's $10.3m | CNBC pages | Supported |
| Facebook money; forecast and $238,000; 31% bundle; 2018 break-up; his replies | New Yorker, 31 May 2021 | Supported; two attributions tightened |
| Facebook 50m to 700m users; first backers | Fortune, 18 May 2015 | Supported |
| Warriors: $25m for 10%; $60m in first fund | Business of Business, 19 Jan 2021 | Supported (his own account) |
| Warriors stake sold (was "not verified") | Sportico, 5 Jul 2022, in the Yahoo Sports copy | Verified from his own statement: two parts, the last in late June 2022; no price |
| Forbes $1.2bn, April 2021, last listed | Forbes profile | Supported |
| Bitcoin in the early 2010s | 2022 letter | Supported as a statement by the firm; no amounts |
| New in 2026 | His Form 3 of 3 Feb 2026; Colombier Acquisition Corp. III prospectus and 10-Q | He is a director of another sponsor's SPAC ($299m, February 2026): added |

Not opened: New York Times, Wall Street Journal, Bloomberg, Axios (their tallies are not used in the post); the
court's ruling of 8 Aug 2023 in the Virgin Galactic case; SEC full-text search (it refused the request).

## (c) Changes made

Post:

1. At a glance, status: added "since February 2026 a director of another sponsor's SPAC", with the Colombier III
   prospectus as source; timeline event "Feb 2026" added; one short paragraph added to "The 2025 return".
2. Warriors: "sale ... reported, but its date and price are not verified" → sale confirmed by his own statement,
   last part in late June 2022, no price (Sportico).
3. Note under the fund table: total value "is cash paid out plus valuation" → the letters do not define it; read as
   before fees (Fund II 5.1x of paid-in against 3.8x net); net IRR defined as after fees and carry, since inception,
   with unrealised value; no index benchmark, only the firm's own quartile statement; DPI of 2018–2023 is on a
   different basis from the 2025 "Net DPI".
4. Headline paragraph: "remembered as comparing ... with the S&P 500 (not verified)" → the archived original's
   figures (32.9% against 15.0%; 997% against 325%), with link; added the net range of the revised 2019 table
   (−8.1% to 29.8%, two of five above 20%).
5. "The letters define each measure" → "define the return measures"; line-chart subtitle now says "before fees".
6. Suvretta: "investment manager" → "investment firm", with the DNAA prospectus.
7. Founder shares: "his own share ... is not on file" → for Clover about 16.9m of 20.5m went to his vehicle (Form 4);
   not on file for the other three; tile note changed to match.
8. "bought shares with his own money at $10" → "put money in at $10 ... part of it through a family trust in the two
   biotech deals".
9. Virgin Galactic sales: December dates and the December Form 4 link added; "all-time high" → "highest close".
10. ProKidney: "$27.7m ... down to $1.31" → "$27.6m ... down to $1.19", with the split 9.5m bought and 3.8m free
    shares, the dates, and the $30m through a trust; trader table "45% and 87%" → "45% and 88%".
11. Legal section rewritten from the filings and the court opinions: he is named as a defendant in both class
    actions; exact rulings and dates; Clover derivative settlement approved July 2024 (was "subject to court
    approval"); Virgin Galactic status moved from the 10-K of March 2026 to the 10-Q of 12 Nov 2026, with the
    derivative settlement; one sentence that a settlement is not a ruling on the claims.
12. AEXA: added that the vesting prices fall away on an earlier change of control (his letter says so).
13. GameStop row: "Size, exit and result not verified" → "The stock jumped after his statement. Nothing else about
    the trade was confirmed".
14. Bitcoin sentence: now cites the 2022 letter; forecasts left out.
15. Criticism: "His reply at the time was ..." → "He told the same reporter ..."; "Former staff said" → "One
    dismissed employee told the New Yorker".
16. Sources: court opinions added; "Limits" paragraph rewritten to the present state of verification.

Fact sheet: review note at the top; Wikipedia citations removed (birth date, first employer, age at emigration);
Colombier III; Warriors sale; letter table corrections and definitions; original 2019 letter; Suvretta; where the
Clover founder shares went; ProKidney totals; Clover and Virgin Galactic case details; integrity line of the
scorecard reworded (score unchanged at 4); "Not verified" list updated.

Scorecard: all six scores kept (4, 5, 3, 5, 1, 4). The evidence for integrity was incomplete, not the score.

## (d) Doubts that remain, most serious first

1. **Which claims against him were still open in the Virgin Galactic class action after August 2023.** The 2022
   opinion dismissed all three counts as to him with leave to amend; in March 2025 the court still listed him as
   one of three defendants. The ruling of 8 Aug 2023 was not opened. The post says exactly this. Final approval of
   the $8.5m settlement was pending at 30 Sep 2026 and may have been granted since.
2. **Length.** The build counts 4,062 words against a target of 2,300 to 3,200. The review added about 630 words,
   mostly in the legal section and under the fund table. Nothing was cut.
3. **"Total value" is before fees** is an inference from the multiples, since the letters do not define the term.
   The post words it as a reading.
4. **His reply that he lost money alongside investors and that critics overlook SoFi** stays marked "(not
   verified)": the outlets could not be opened.
5. **The Warriors sale** rests on one outlet's report of his own statement, read through a page summary, not the
   original post. The price is not known.
6. **Clover founder shares:** the 16.9m figure is derived from share counts in one Form 4; his personal share of
   the vehicle that received them is not disclosed.
7. **November 2026 prices** rest on Yahoo alone (dated in the post). Virgin Galactic's $0.06 depends on the split
   adjustment described above.
8. Colombier Acquisition Corp. III: only his directorship, the $299m offering and the deadline were read. Whether
   it has named a target was not checked and the post does not say.
9. Exact date of birth is not confirmed from a citable source. "Age 50" follows from Institutional Investor
   ("43-year-old" on 31 May 2020), his own "at 34" for the 2010 Warriors purchase, and the New Yorker (six in 1982).
   Two SPAC prospectuses (Sep 2025 and Feb 2026) print age 48, which would make him 49; they appear not to have
   been updated. The Forbes page shows no age.
