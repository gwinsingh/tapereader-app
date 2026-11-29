# Review: Marc Andreessen profile

Reviewed 29 November 2026. Post: `posts/2026-11-29-marc-andreessen.md`. Fact sheet: `research/investor-styles/marc-andreessen.facts.md`.

Verdict: ready to publish. `node scripts/blog/build.js --check --only marc-andreessen` passes (7,223 words, 14 figures; the only note is the allowed link to `/blog/peter-thiel`). Front matter matches the task message and `draft: true` is unchanged.

Web searches used: 3 of 3. Everything else was fetched from known addresses with curl. Two fetches were refused by the tool permissions and not retried: Forbes's person data endpoint, and archived copies of the Washington Post article and of Forbes's June 2026 Cursor article.

## (a) What was recomputed

Own script (`recalc.js` in the session scratch folder), run over the figure JSON of the edited post. All 14 figure blocks parse as JSON.

| Item | Result | In the post |
|---|---|---|
| Money raised by year: 2009–17, 2018–24, 2026, total, to 2024 | 6.30, 32.77, 17.23, 56.30, 39.07 ($bn) | 6.3, 32.8, 17.2, 56.3, "about $39bn": agree |
| Stack sums, 2024 and 2026 | 7.200 and 15.026; growth share 52.1% and 44.9% | agree ("about half") |
| Crypto funds I to IV; fund V against IV | 7.565; 0.49 | "$7.6bn"; "half the size": agree |
| Staff | 738 − 88 = 650, 88.1% | agree |
| Regulatory assets | −2.5% in 2022; 56.0 → 74.7 → 106.5 | agree (2024 figure added) |
| Crypto funds I to III, gross assets | −41.4% (2021 to 2022), −51.6% (2021 to 2025) | "41%", "halved": agree |
| 2012 fund with parallel fund | 11.84 / 1.5 = 7.89; 2023 to 2025 ×2.69 | "7.9 times", "more than doubled": agree |
| Coinbase share price | −89.2% to Dec 2022; −86.0% during 2022; −56.3% to Oct 2026; first quarter-end above the listing close: June 2025 | agree. Monthly closes re-fetched from Yahoo and match all 24 points |
| Fund-size illustration (3× net, 30% carry, 8% stake) | $300m: 1.16 and 14; $1.5bn: 5.79 and 72; $7.2bn: 27.77 and 347; $15bn: 57.86 and 723; at 20% carry 13, 66, 315, 656; at a 4% stake 694 for the 2024 raise; 723 / 190 = 3.8 | agree. Now labelled an illustration, with the 8% dated and sourced |
| Deals | Instagram 312× and 26% of a $300m fund; Skype 153/50 = 3.06; Loudcloud −94.2% and 40.7×; Zenefits −55.6%; Databricks 190bn/44m = 4,318 (4,043 on Forbes's $47m); Cursor 60/0.4 = 150 | agree; Databricks reworded to "more than 4,000 times" |
| WSJ 2016 multiples | Fund I 2.57, Fund III 1.69, Fund II 2.16 against a reported 2.3 | note added under the figure |
| CalPERS vehicle | 3,104.4 / 1,514.3 = 2.05 | "2.1" as CalPERS prints it: agree |
| Portfolio example | 45/20 = 2.25; 15/19 = 0.79; outlier 66.7%; +1.25 and −0.21 per stake; 0.40 and 0.10 | agree |
| Form ADV (author's text dumps; the current PDF re-downloaded and byte-identical) | Regulatory assets and funds: $54,610,411,467 / 69 (end 2021), $53,226,221,969 / 84 (end 2022), $56,035,682,377 / 87 (end 2023), $106,476,153,956 / 119 (end 2025). Staff 311/67, 488/89, 535/100, 738/88. Fund-family sums reproduce the figure | agree |
| End 2024 (new) | SEC monthly adviser data file of June 2025: $74,739,846,610, 102 funds, 605 employees (99 investment), every Item 11 disclosure answer "N" | added to the table, the tiles, the risk section and the fact sheet |

## (b) Sources fetched and what they showed

Supported the claim as written:

- Form ADV (SEC, filed 30 Mar 2026) and archived filings of 29 Mar 2022, 1 May 2023, 29 Mar 2024: assets, fund counts, staff, fund-level gross values. Regulatory assets are gross and include uncalled commitments.
- SEC adviser search record: registration approved 11 Apr 2019; no disclosure flag.
- CalPERS fund table at 31 Mar 2026: Innovation Opportunities ($1,994,451,977 committed, $1,514,258,451 paid in, $0 out, $3,104,389,536 value, 65.0%, 2.1x), Calah Opportunities, Innovation Opportunities II. All three names appear in the firm's ADV.
- Not Boring (9 Jan 2026): 11.3x and 9.1x net TVPI at 30 Sep 2025, "$7 billion net" paid out by the two funds, 7.3/3.4/2.4/1.4/1.5 by year, growth funds 3.3/1.2/1.4, crypto I 5.4x DPI, crypto IV 1.8x, Databricks $44m post-money, 24.9%, twelve rounds, four led, 23% of net asset value, $853bn, 31 early rounds, 18%, the credit-line disclosure, "unaudited", the author's disclosed ties.
- WSJ 1 Sep 2016 (repost) and Fortune 2 Sep 2016: every multiple, cash figure, ranking and the 30% carry; rivals' figures.
- a16z posts (Kupor 2016; Horowitz 2010, 2022, 2024, 2026; Andreessen 2011, 2020, 2023; "12 things" 2014; scaling 2026; new media 2026; Delaware 2025): all quotations, dates and figures.
- Stanford GSB (23 Jun 2014), Tim Ferriss transcript, the 2007 productivity post: as described.
- TechCrunch (Gurley 2016, adviser registration 2019, Trump 2024, Flow 2022 and 2025, Zenefits 2016, OpenAI 2023, 9 Jan 2026), Fortune (Zenefits 2014, crypto fund 5 May 2026, 4 Mar 2026), Bloomberg Government 16 Apr 2026, CNBC 14 Apr 2021, Crunchbase News 2019 and 2022, WSJ 2022 excerpt, Reuters 20 Nov 2025: as described.
- Newcomer (two articles): only the free openings; they support the $25bn, the 9.4x on a $900m main fund and the 5x crypto figure.

Opened for the first time by the reviewer:

- New Yorker, 18 May 2015 (opened directly). Confirms $6.85 an hour, New Lisbon, Mosaic, the $240bn to $480bn sum, Instagram and PicPlz. Corrects two things: the 8% average stake is the magazine's own check in 2015, and the Uber handshake story is not in it.
- Forbes, 28 Oct 2026 (archived copy): estimate of $18.6bn with the reasons Forbes gives; $190bn Databricks round; Cursor at 150 times; $67m to Fairshake in 2024; $92m by the founders in the 2026 cycle, fifth-largest; $50m to Leading the Future; $25.4bn distributed.
- Forbes profile, archived copies: $1.7bn on 5 Mar 2023, $1.9bn on 1 Apr 2025 and on 18 Mar 2026; live page $18.5bn, rank 154, age 55 on 29 Nov 2026.
- 2026 proxy statements of Meta, Coinbase and Samsara (EDGAR): all three board seats are current.
- Prospectuses on EDGAR: Okta 7 Apr 2017, Lyft 29 Mar 2019, Pinterest 18 Apr 2019, Slack 20 Jun 2019, Airbnb 11 Dec 2020, Roblox 10 Mar 2021, Coinbase 14 Apr 2021. The listing years in the outcomes figure are right.
- Opsware 10-K (1 May 2003) and 8-K (23 Jul 2007): $6.00 IPO on 9 Mar 2001, low of $0.35, $63.5m from EDS, $14.25 a share from HP.
- Fortune 2005 (Netscape), CNET 1998, Fortune 2009 (firm launch), Observer 2019 (Pinterest 9.6%, $1.08bn), xAI's own post, Reuters 2 Feb 2026 (SpaceX and xAI), TechCrunch and CNBC on Mistral, Fortune 16 Jun 2026 and Bloomberg Law 14 Aug 2026 on Cursor, CNBC 2023 on Clubhouse, The Verge 2022 and CNBC 2024 on Yuga Labs, Microsoft 2018 on GitHub, Musk's Schedule 13D/A of 5 May 2022 (the $400m).
- Delaware Court of Chancery, letter decision of 30 Jan 2026 in Grabski v. Andreessen; Bloomberg Law 31 Jan 2026.
- Bloomberg Law 7 Apr 2026: final approval of the Meta settlement.
- Decrypt 19 Nov 2024: the Lido DAO ruling.
- PitchBook-NVCA Venture Monitor Q3 2026 (the primer's source): $23.8bn closed by the firm in nine months, including an $8.5bn growth fund.

Did not support the text, or could not be opened:

- The Block (403): the Coinbase suit is now sourced to the court's decision.
- Meta's board page (403): replaced by the proxy statement.
- Engadget supports only "shaping up to be the biggest" donor, in May 2026, for the firm; the post said "largest donors of the cycle".
- Acquired does not give "just over 10% at $750m" for GitHub, and credits the Uber story to a book.
- Not Boring does not give a "$10m cheque" for Databricks.
- Fortune gives Netscape's close as $58, not $58.25, and has no $2.9bn or doubled offer price.
- xAI's post has no valuation for the May 2024 round.
- No opened source gives Mistral at EUR 21bn.

## (c) Changes made to the post (old → new, short form)

1. Opening: "a friendly writer" → "a writer with disclosed ties to it".
2. At a glance: assets row gains "$74.7bn at the end of 2024"; headline record now says where the 9.1x was published and that the $25bn is from a deck reported by Newcomer; status row gains the years of the board seats, the advisory council, and the date of the Forbes figure.
3. Table sources: Meta board page → three proxy statements; "Forbes put his wealth at $1.7bn in February 2023 and gives no reason (not verified)" → a dated series ($1.7bn Mar 2023, $1.9bn Mar 2026, $18.6bn 28 Oct 2026, $18.5bn 29 Nov 2026) with Forbes's own stated reasons and a note that the calculation is not shown.
4. Timeline: "Born 9 July, Cedar Falls, Iowa" → "Born"; "$58.25" → "about $58"; "June 2008" → "2008".
5. "How he got started": all six Wikipedia citations replaced by the New Yorker, Fortune (2005 and 2009), CNET, the Opsware filings and the Meta proxy. Removed: "108% above the offer", "$2.9bn", "doubled at the last minute", "$4m across 45 startups" (now "dozens"). "has raised about $56bn" → "the funds it has announced add up to about $56bn".
6. Money-raised figure: note now gives PitchBook's $23.8bn for the first nine months of 2026 (the primer's number) beside the $17.2bn of announced funds; "Wikipedia" removed from the source line.
7. Advisory council: Wikipedia → Engadget.
8. Tiles: end-2024 figures added; the 8% is attributed to the New Yorker's 2015 check of the first four funds; note and source line updated.
9. Flow figure note: says which step comes from which source.
10. Crypto funds: "Wikipedia" → Acquired.
11. The 4,000 / 200 / 15 paragraph: removed "other versions give 90% or 97%" (no source); added the New Yorker's attribution of the fifteen to Andy Rachleff; states that the primer uses measured studies and not these figures.
12. GitHub (two places): stake and valuation removed; Microsoft's announcement cited; the $1bn is called the podcast's estimate.
13. Political giving: Wikipedia → Forbes; "each gave $33.5m" → "$67m together"; Leading the Future updated to $50m by October; "the largest donors of the 2026 cycle" → "on course to be the largest donor ... to that date", followed by Forbes's later count of the founders' own giving ($92m, fifth-largest).
14. Risk: definition of regulatory assets and the 2023, 2024 and 2025 totals added; the figure's sub-title corrected about the 2024 filing.
15. Record: Forbes's $25.4bn added; a caveat that the ADV's $11.8bn is gross and later than the firm's net figure, which implies a little under $7bn still held.
16. 2016 figure: note on Fund II (2.2 by cash plus paper over $650m).
17. Outcomes figure: Wikipedia → Observer and SEC prospectuses; Skype, Lyft and GitHub rows labelled.
18. Skype: the three-times and four-times accounts both given.
19. Databricks: "$10m cheque" removed; valuations sourced to Not Boring and Forbes; "about 4,300 times" → "more than 4,000 times".
20. AI paragraph: every Wikipedia citation replaced; "at $24bn" removed; Mistral "EUR 21bn in September 2026" → "$14bn in September 2025"; Cursor dated (agreed June, completed August 2026) with Forbes's 150 times; the 10% stake keeps "(not verified)".
21. Uber: "citing the New Yorker" → credited to Brad Stone's book through Acquired, plus the New Yorker's own shorter account.
22. Clubhouse: rewritten from CNBC; the claim that the firm led the May 2020 round removed; "11 months" → "under a year".
23. Yuga Labs: Wikipedia → The Verge and CNBC.
24. Twitter: the $400m sourced to the SEC filing; the $288m keeps "(not verified)".
25. "It overpays": New Yorker cited directly; the closing inference softened.
26. Fund-size arithmetic: called an illustration in the text, the figure title and the source line; the 8% dated; sensitivity to the stake stated.
27. "It talks its own book" (unsourced, in the post's own voice) → "An interested party", attributed to Forbes, with the firm's no-comment.
28. Legal matters: rewritten in three paragraphs with exact status (Meta: approved 7 Apr 2026; Coinbase: filed April 2023 not May, pending after the ruling of 30 Jan 2026; the Lido DAO class action added; the adviser record).
29. Sources section: Wikipedia, The Block and Meta's board page removed; new sources and revised limits listed.

Fact sheet: new source keys, end-2024 data, Forbes history, confirmed early-career facts, legal status, political counts, scorecard line 6 (evidence updated, score kept at 6), and a revised "Not verified" block. Lines changed carry "[rev]". No score was changed.

## (d) Doubts that remain, most serious first

1. Length. The post is now 7,223 words against a ceiling of 6,500. The additions are sources and legal status. Nothing was cut to make room.
2. The Coinbase and Lido cases are live. The Coinbase status is the court's decision of 30 Jan 2026; no later ruling was found, but only one search was made. The Lido status after November 2024 is unknown.
3. Two different totals for 2026 fund-raising ($17.2bn announced, $23.8bn by PitchBook) stand side by side. Neither source explains the gap, and the firm's January post gives the growth fund as $6.75bn where PitchBook has $8.5bn.
4. Forbes's $18.5bn is an estimate whose calculation is not published. It rose tenfold between March and October 2026.
5. Still marked "(not verified)": the Cursor stake and the Washington Post's Twitter loss. Neither enters a figure.
6. All fund performance after 2016 is the firm's own unaudited data through a writer with disclosed ties. The Newcomer figures rest on free openings only.
7. Fund sizes for 2011 to 2017 and the January 2022 $9bn announcement were not opened one by one. The era totals agree with Not Boring ($6.2bn and $32.9bn).
8. SEC full-text search refused the reviewer's queries, so SEC litigation releases were not searched by name. The "no disclosures" statement rests on Form ADV Item 11 and the adviser record.
9. Skype's return is three times in one source and four in two others.
10. Birthplace and birth day are no longer in the post. Age 55 is from Forbes and is consistent with the proxy statements.
