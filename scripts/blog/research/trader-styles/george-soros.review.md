# George Soros: review (29 November 2026)

Reviewer's file for `posts/2026-11-29-george-soros.md` and `george-soros.facts.md`.
Verdict: **ready to publish** after the corrections below. `chart.js --check --refetch`: 4 price figures, 0 problems,
stored bars match a fresh download. `build.js --check --only george-soros`: passed, 6,466 words, 15 figures.
Searches used: 3 of 3.

## (a) What was recomputed (node script) and the result

| Item | Post | Recomputed | Result |
|---|---|---|---|
| Yearly changes 1969 to 1986 from the per-share values | 18 values in the bar chart | identical to one decimal | ok |
| Years with a gain | 17 of 18 | 17 of 18 | ok |
| Compound rate, 41.25 to 9,699.41 | "35.6%"; book prints 35.4% | 35.63% over 17.92 years; 35.44% over 18 full years | ok; note now says where the book's 35.4% comes from |
| Book's "1984 to 1986: +78.1%" | not used | 78.10% | ok |
| 1969 to 1980, end 1969 to end 1980 | 38% | 38.03% | ok |
| 1981: size 381.3 to 193.3 | loss leaves about $294m, about $100m withdrawn | 294.0 and 100.7 | ok |
| $1,000 to $2.15m by 1995 | "about 33%" | 34.3% over 26 years, 32.9% over 27 | changed to "between 33% and 34%" |
| $1,000 to $4m by 2000 | 30.7% over 31 years | 30.68% | ok |
| 20% a year for 42 years | about 2,100 times | 2,116 (2,318 over 42.5 years) | ok |
| Diary: currency positions as % of equity | 110, 127, 149, 170, 171 | 109.9, 127.4, 149.3, 170.0, 170.9 | ok |
| Worked position: 5% fall; move to 6 Sep; 6 to 27 Sep | $35.6m 5.5%; $33.6m 5.2%; $72.5m 11.6% | 35.55 / 5.49%; 33.6 / 5.20%; 72.5 / 11.56% | ok |
| Fund changes at diary dates | −3.2, 4.2, 11.2, 37.0, 125.7 | −3.22, 4.16, 11.17, 36.97, 125.74 | ok |
| Phase 2 fall, +142.2 to +110.4 | −13.1% | −13.13% | ok |
| 21 Jul 1986 to end 1986 | −2% | −1.88% | ok |
| Recovery after −20%, −22.9% | 25%, 29.7% | 25.00%, 29.70% | ok |
| 2,400 contracts at 258 | not in post ($309.6m in fact sheet) | 309.6 | ok |
| 14 Feb 1994: 600 of 12,000 | about 5% | 5.00% | ok |
| Swing example | $6,250 and $25,000 | 6,250 and 25,000 | ok |
| Conglomerate and trust arithmetic | +50%; $13.33, $1.20 to $1.60 | +50% (doubling by market value); 13.33, 1.60 | ok |
| Nasdaq and S&P placeholders | from bars | match the `--check` listing | ok |

The Bloomberg "about 20 percent a year, on average, since 1969": the arithmetic in the post is right, but the old
wording ("cannot be a compound rate for the same fund") asserted more than is known. An arithmetic average does not
rescue the figure either (it is never below the compound rate; for 1969 to 1986 it is 39.2% against 35.6%). New
wording states the two multiples, says Bloomberg does not explain its average or the share class, and that the
difference cannot be settled from public sources.

## (b) Sources fetched

| Source | Claim | Supported? |
|---|---|---|
| ECHR, *Soros c. France*, 50425/06, 6 Oct 2011 (HUDOC text, French) | every date, sum and step of the French case | Yes, all of them: 12, 14 and 19 Sep 1988; 160,000 shares, $11.4m ($7m Paris, $4.4m London), 22 Sep to 17 Oct; sales 19 to 27 Oct and 21 Nov; profit about $2.28m; public 28 Oct; COB 31 Jul 1989; 20 Dec 2002 "déclaré coupable de délit d'initié", fine €2.2m; 24 Mar 2005 upheld in full; 14 Jun 2006 appeal rejected, London purchases outside French law, fine sent back; 20 Mar 2007 €940,507.22; no violation of Article 7 by four votes to three; dissent of three judges. **The judgment names the bank "S." and the fund "Q.F."**, not Société Générale and Quantum. The text carries the notice that the judgment is final (Article 44 § 2) |
| The Independent, 21 Dec 2002 | bank named; two others acquitted; his defence | Names Société Générale; "two other men ... acquitted"; expected appeal on delay and legitimacy. It does **not** carry the "professional link" argument (that is ECHR § 22) |
| PBS *Now*, 12 Sep 2003 (archive) | "a miscarriage of justice" | Yes; "public knowledge" is the narrator's summary |
| *The Alchemy of Finance*, archive.org text | per-share table, diary tables, method statements | Yes. Table p. 150 and p. 308 match to the cent. See (e) for the five diary entries. The scan shifts the digits of many inline percentages (20% prints as "42'", 126% as "348'"); decoded values match the post |
| Kyle and Obizhaeva 2023, section 3.3 | 22 Oct 1987 sale | Yes: 8:28 a.m. Chicago time, 1,200 contracts at a limit of 200, previous close 258, second 1,200 at 8:34, position bought the day before, about 22% or about $60m, rebound within minutes, press named Soros, CFTC report does not name him |
| International Directory of Company Histories | $4m start, 1981, 1987, $2.15m, 1994, 1997, 1998 | Yes. 1987: "$200 million in a single day and at least $350 million in all", year +14%. Mahathir passage was loosely paraphrased (fixed) |
| Business biography (Gale) | born 12 Aug 1930, jobs, $1,000 to $4m, 31% | Yes |
| Time, 4 May 1987 | "killing of a lifetime", about $150m | Yes (the phrase is also in the diary entry of 28 Sep 1985) |
| Time, 31 May 1993 | $800m, close to a third | Yes ("close to a third of Quantum's book value") |
| Los Angeles Times, 7 Mar 1994 | $600m, 14 Feb, yen +5%, $12bn | Yes |
| Irish Times, 27 Aug 1998 | up to $2bn, largest loss, quotation | Yes |
| Bloomberg, 28 Apr 2000 (Auburn copy) | $5bn to $14.2bn, −22%, −33%, quotation, +35% in 1999 | Yes. It gives no dollar figure for the technology loss: the $3bn is the Druckenmiller post's (his own account) |
| Bloomberg 2011 via InvestmentNews and FA Magazine | 20% on average, under $1bn of $25.5bn, March 2012, 2007 and 2008 | Yes; "a person familiar with the firm" |
| Fortune, 23 Nov 2024 | yen $1bn in 2013 | States it with no source |
| Fortune, 13 Jan 2017 | close to $1bn after the 2016 election | Relays the Wall Street Journal, "people familiar with the matter" |
| CNBC, 26 Jan 2015 | LCH, almost $42bn since 1973 | Yes |
| NBC News, 12 Jun 2023 | handover to Alex Soros | Yes: chair of the foundations since December 2022, confirmed June 2023 |
| Open Society Foundations page | 1947, LSE, Popper, status | Yes: "now in his 90s", still active |
| SEC, Form 13F for 30 Sep 2026 | 263 entries, $8.51bn, filed 13 Nov 2026 | Yes (263; $8,508,315,961) |
| Bloomberg via Hürriyet, 27 Mar 2009 | Hungarian fine, "sincerely sorry" | Yes; no amount on the page (none in the post) |
| SEC News Digest, 22 May and 13 Sep 1979 | the 1979 SEC matter | **Confirmed from the primary source**, sentence added |
| Brunnermeier and Nagel 2004 | under 20% to about 60% in Q3 1999; Tiger | Yes |
| Greenwood, Shleifer and You 2019; De Long et al. 1990 (abstracts) | findings as described | Yes |
| Published posts: Druckenmiller, global macro primer, trading styles primer | sterling ($7bn, $10bn, at least $1bn, whose idea), 1994, 1999, 2000, M grades | Agree. The primer gives "4%" for the dollar's fall after Plaza; the chart's bar gives 3.5% for the dollar index: the difference is now explained in one clause |
| Web search, November 2026 | status | Alive; coverage of the 13F and of political spending. No charge against him or the foundations found (see doubts) |

## (c) Changes made (old to new, short form)

Post:

1. **Grades.** "B (B+ for 1969 to 1986, C after 2000 ...)" to "B (B for 1969 to 2000, C for 2001 to 2011 ...)"; take callout "grade B+" to "grade B", with the reason it is not A. PROTOCOL section 6 has no plus grades.
2. **French case.** Rewritten from the judgment paragraph by paragraph: says the judgment uses initials and the press names the bank and the fund; adds 12 and 14 September, the $50m basket, the Paris and London split, the two sale dates; "a Paris court" to "the Paris criminal court ... (*délit d'initié*)"; fine "for the Paris purchases alone"; Strasbourg holding worded as "no violation of Article 7", "three judges dissented", "the judgment is final". "Soros has always denied wrongdoing" to "Soros denies wrongdoing". His reply re-sourced: "professional link" and "vague, never called confidential" to the judgment (§§ 22 to 23); "law of 1988" to "the 1967 law"; delay to The Independent as the grounds of the expected appeal.
3. **SEC 1979** added, one sentence pair, from the SEC News Digest: complaint alleging manipulation of Computer Sciences shares; final judgment of permanent injunction on 12 September 1979, consented to without admitting or denying. Section retitled "Other regulatory matters and criticism". **CFTC 1986 left out** (no document found).
4. **Hungary** wording made exact ("in an attempt to send false or misleading signals"); internal inquiry added.
5. **Mahathir** paragraph matched to the source (who was accused of what; Soros's reply; Druckenmiller's addition).
6. **1987 loss.** Text now lists the three sizes with what each measures and its source, and says the fund has published none. `hbar`: one bar "0.8, Time's figure" to three bars (0.06 regulator's report via Kyle and Obizhaeva; 0.35 company history; 0.8 Time), sub line and note say they are three accounts of one episode; title "documented" to "reported"; the 2000 bar re-sourced to Druckenmiller's own account; 2016 bar marked "unnamed sources ... not verified"; "only the first was a trade Soros made himself" limited to the losses up to 2000.
7. **2013 and 2016.** Reworded so each sentence says who relayed what: Fortune without a source (2013); Fortune relaying the Wall Street Journal's unnamed sources (2016).
8. **Dollar chart 1985.** Each mark now starts with the true date ("Close of Friday 16 August", "Close of Monday 23 September, the first trading day after the Plaza accord was announced on Sunday 22 September"); note rewritten as one plain explanation of the date stamp. Prose: added the 23 September fall with its source and the clause on the primer's 4%. Daily bars kept: weekly bars are built from the same stamps and would put the fall in the week before the accord.
9. **S&P chart 1987.** Sub line, the 22 October mark, the level label and the note now all say 200 is a futures price, not the index, from the CFTC report via Kyle and Obizhaeva; "his sale" to "the sale that the press attributed to him".
10. **The 20% limit.** He names the exception (1981, 22.9%, page 42): tile, size list and the compare figure corrected (the old text implied 1987 might be the unnamed exception).
11. **Record paragraph.** "for 18 years" to "almost 18 years"; "about 33%" to "between 33% and 34%"; the Bloomberg 20% passage reworded (see (a)); chart note explains 35.4% against 35.6%.
12. Page reference for "no firm predictions": page 147 to page 309, with the wording of the passage.
13. January 1986 entry: order of the diary entries corrected (cut at end January; "too soon" 22 February; "strain" 27 March).
14. Russia: "was Soros's own commitment" to "part of the Russian exposure was Soros's own decision ... by Bloomberg's account".
15. Guesses about character removed: "when the trader's nerve or thesis gives way" and "a tolerance for ruin that ... even he lacked".
16. "About 5% of capital at risk" to "lost on the first adverse swing" (no stop existed, so it was not a defined risk); playbook card likewise. "at the low in 1987" to "near the low".
17. Sources and Limits: SEC News Digest added; the 1987 sentence lists the three sizes.

Fact sheet: grades (three places), the 20% exception, the compound-rate note, the long-run claims, the France notes (initials, final), the new 1979 SEC entry, the reply and Mahathir lines, the two chart lines, scorecard line 6, and the "Not verified" block (SEC 1979 removed, CFTC 1986 kept, Grand Chamber note).

## (d) Checks from the task message, one line each

1. French case: verified word by word; see (b) and (c) 2.
2. Politics and philanthropy: two neutral sentences in the opening, nothing else; no conspiracy claims. SEC 1979 confirmed and added; CFTC 1986 not found, left out; Hungary confirmed from Bloomberg, kept without an amount.
3. Record: recomputed; grades without plus signs.
4. 1987: three sizes, each with its source, in text and figure.
5. 2013 and 2016: marked as relayed, unnamed, not verified.
6. Dollar chart: date stamp confirmed with `--bars` (stamps run Sunday to Thursday; the fall of Monday 23 September sits on 22 September; the market holidays of Friday 27 September and Monday 14 October are missing at 26 September and 13 October).
7. S&P chart: 200 confirmed in Kyle and Obizhaeva section 3.3 and labelled as a futures price.
8. Diary: see (e).
9. Drawn chart: one, title contains "Illustration, not real prices".
10. Status: age 96, alive, family office, 13F of 13 Nov 2026 confirmed; June 2023 handover confirmed.

## (e) Five diary entries checked against the book text

| Entry | Post | Book |
|---|---|---|
| Table of 16 Aug 1985 | equity $647m; DM-related $467m; yen $244m | $647,000,000; 467; 244 (page 154) |
| Table of 6 Sep 1985 and entry of 9 Sep | mark −6.0%, yen −2.3%, fund −3.2%; "started badly", keeps the positions | −6.0, −2.3, −3.2%; DM 491, yen 308; "I am losing heavily since the start of the experiment" |
| Entry of 28 Sep 1985, table of 27 Sep | bought yen on the Sunday night; four years of losses repaid; fund +4.2% | same; mark +8.3%, yen +10.3%; DM 550, yen 458; +4.2% |
| Tables of 18 Oct and 9 Dec 1985 | 170% and 171% of the fund; +11.2% and +37.0% | 680 + 546 on $721m; 693 + 828 on $890m; +11.2%, +37.0% |
| Tables of 21 Jul, 5 Sep and 24 Oct 1986; entries of 22 Feb and 27 Mar 1986 | +125.7%, +142.2%, +110.4%; cut leverage too soon; strain | +125.7%, +142.2%, +110.4%; "I deleveraged too soon"; "Operating on leverage involves considerable strain" |

Also confirmed in the book: 100% limit and margins (page 149 to 150), "risk only my gains", the two days, the back pain, "investing first and investigating later", the conglomerate and trust arithmetic, the evaluation figures (126% against 27%, 23% and 34%).

## (f) Doubts that remain, most serious first

1. **The link to the archive.org copy of the book** (twice in the post). It is a user upload of a book still in copyright. The author's brief allows archive.org as a reading source; whether a public post should link to it is the owner's call. A publisher or library link would be safer.
2. **The 1987 loss has no primary figure.** $350m (company history) and $800m (Time) are both secondary; Mallaby's account was not opened. The post now says so.
3. **The Hungarian fine** rests on one Bloomberg report carried by another outlet; the regulator's own decision was not opened. The 1986 CFTC matter stays out.
4. **The SEC 1979 disgorgement amount** reads $14,500 in a poor scan; left out of the post.
5. **Politics.** Press reports of September 2025 say a Justice Department official asked prosecutors to prepare investigations of the Open Society Foundations; no charge was found in a search on 29 November 2026 (latest item May 2026). Left out of the post on purpose (trading review, two neutral sentences). Worth a look if the post is updated.
6. **Grade B for 1969 to 1986** is a judgement: the table is the manager's own print (which alone would be C); the company history repeats two of its years, and it may draw on the same book.
7. The dollar chart's key still shows the stamped dates (a Sunday for the Plaza session); the mark texts and the note correct them, but the build has no way to relabel a bar.
8. Who runs the family office today (chief investment officer) is not stated in the post and was not checked.
