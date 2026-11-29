# Karen Bruton: review of 29 November 2026

Verdict: ready to publish after the corrections below (build check passes; `draft: true` left in place).
Reviewer's scripts and downloaded documents were kept in the session scratchpad, outside the project.

## (a) What was recomputed

**Worked example** (index 2,000, 1,800 put at 20%, 2,120 call at 12%, 56 days, rate 4%, no dividends), own node
script: put $5.16, delta 0.072, 91.7% chance of expiring worthless; call $6.50; credit $1,166; break-evens 1,788.34
and 2,131.66; the 15-point expiry payoff row; all seven rows of the presets table; delta 0.35 after the 7% fall
(4.9 times the first); two thirds of that loss from implied volatility (66%); 5 contracts = $2,579 = 0.26% per 56
days = 1.7% a year; 35.7 contracts and 6.4 times notional for 1% a month; 15.8 strangles; 36 x $5,048 = $181,728;
break-even 19 premiums at 95% and 11.0 at 91.7%; margin stress at -8%: put 34.80, $2,964, 1.65% of notional; roll:
1,700 put, 70 days, 32% = 35.62, ratio 1.56, and 115 days needed at the same strike to cover the buy-back; two
standard deviations two-sided = 95.4%. All agree with the post except:
- the row "same fall, implied volatility still 20%": $1,698, not $1,699 (5.16 - 22.14 as displayed);
- the dashed line of the strangle figure matches only with the call at 14% implied volatility (not the 12% in the
  source line, not 35% as the series name suggested). Values kept; the series name and source line now say so.

**Complaint arithmetic**: 20% x $1,729,670 = $345,934; $39,556,075 - $39,228,812.50 = $327,262.50;
7,000 x $50 x 2,113.75 = $739.8m; $1,237,235 + $250,000 = $1,487,235. All correct.

**Historical model**, own node script from `chart.js --bars ^GSPC` and `^VIX`. With the author's inputs (0.6
points, rate 0) the script reproduced the author's numbers to the dollar ($447, -$3,201, $494, -$9,159, $519,
-$3,928, $977, -$54,315, -$15,358), except two months of the 24-month series where day 56 is a holiday (April 2019,
October 2020). Nothing supports 0.6 over 0.5 (the fact sheet itself calls it an assumption; no quotes were used),
so the post was moved to the mirror post's model: **VIX + 0.5 points per 1% below the index, zero once the index is
at or under the strike, rate 1%, no dividends**. New numbers:

| Put | Premium | Worst close | In premiums | % of notional | At expiry |
|---|---|---|---|---|---|
| 1 May 2014, K 1,690 | $353 | -$40 | 0.1 | 0.02 | +$353 |
| 18 Sep 2014, K 1,820 | $333 (VIX alone $50) | -$3,214 on 15 Oct | 9.6 | 1.77 | +$333 |
| 20 Jul 2015, K 1,925 | $370 | -$9,213 on 25 Aug | 24.9 | 4.79 | +$370 |
| 3 Aug 2015, K 1,890 | $361 | -$8,943 | 24.8 | 4.73 | -$462 |
| 2 Jan 2018, K 2,490 | $385 | -$3,945 on 8 Feb | 10.3 | 1.58 | +$385 |
| 3 Feb 2020, K 2,790 | $737 | -$54,502 on 23 Mar | 73.9 | 19.53 | -$15,598 |

Leverage figure: -1.8 / -5.3 / -10.6; -4.8 / -14.4 / -28.7; -19.5 / -58.6 / -117.2.
Monthly series 2019 to 2020: 676, 578, 521, 525, 584, 653, 578, 673, 711, 697, 523, 624, 570, -15,598, 932, 606,
862, 887, 899, 907, 993, 967, 1,003, 912; 23 gains = $16,881 (average $734); loss = 21.3 average gains; net +$1,283.

**The allowance changes a conclusion, and the text now says so.** The dollar losses on the worst days barely move
(-$3,201 to -$3,214). The premiums fall by a quarter, so every multiple of premium rises (7 to almost 10; 18 to
almost 25; "16 wins" to "21 wins") and the two-year net falls from +$7,036 to +$1,283. Its sign depends on the
assumption: VIX alone -$13,891; 0.4 points -$3,133; 0.5 +$1,283; 0.6 +$6,406. The sentence "the cash-backed seller
still nets $7,036" is gone; the figure note and a new paragraph say the model cannot tell what the trade earned.

**Price charts** (`chart.js --check ... --refetch`): 5 figures, 0 problems, stored bars match a fresh download.
Every mark was read against its bar: record close 18 Sep 2014; 15 Oct low 1,820.66 and close 1,862.49; twelve
sessions to 31 Oct; December -4.9% and +5.0% in three sessions; VIX 12.03 to 25.27; August 2015 -11.2% in six
sessions, closes under the model strike on 24 and 25 Aug, above it on 14 Sep, under it on 28 Sep; February 2018
-10.2% in nine sessions, intraday low 2,532.69 above the strike of 2,490; VIX 17.31 to 37.32 on 5 Feb. All true.

## (b) Sources fetched

| Source | Result |
|---|---|
| SEC complaint, 31 May 2016 (PDF, read in full to para 108) | Supports the allegations as worded. Para 58 "October and December 2014"; para 97 the $100m and $600,000; paras 74-85 the example; para 34 "summer of 2015". It says both "self-taught" (para 7) and that she took courses (para 15), and that she organised HDB (para 16): the post had these wrong |
| Litigation release 23551 | Dated 1 June 2016, on the complaint. Confirmed |
| Litigation release 24285 | Dated 21 September 2018, reports the consent judgment of 13 September. Confirmed |
| Press release 2016-98 | Interim order, relief-defendant sentence quoted exactly |
| Final judgment and consent, 13 Sep 2018 (PDF) | Formula quoted exactly; exceptions are jurisdiction and paragraph VII; $1,237,235 and $250,000 both joint and several, due in 10 days; no prejudgment interest; consent paras 11 and 12 read |
| Initial decision 1386, 16 Sep 2019 (PDF, read in full) | Bar, censure, dismissal of the Rule 102(e) charge; follow-on proceeding based on the injunction; "October and November 2014"; quotation exact |
| Notice of finality, release IA-5419, 19 Dec 2019 | The initial decision became the final decision of the Commission; no petition; no review on the Commission's own initiative |
| Respondents' brief with declaration, second amended complaint, letters, Tennessean | Replies and quotations exact. Second amended complaint para 60 also says October and December. Declaration para 6: she traded for HI "until I retired in 2018" |
| SEC distribution page and amended plan | Amendment dates, $1,487,235 paid, employees' penalties of 18 Sep 2018, Fair Fund order 16 July 2019, plan approved 1 March 2021, 177 potentially eligible investors |
| CFTC release 7153-15 and the order itself (docket 15-19) | The regulator is the CFTC. $100,000, cease and desist, by offer of settlement "without admitting or denying"; she is not a respondent. The consent wording was missing from the post |
| tastytrade archived pages (21 Aug and 11 Feb 2014) | Text and quotation as cited |
| Elite Trader thread (pages 1 and 2) | Figures as cited, with one misreading corrected; the stop-loss quotation is a viewer's quotation on page 2 |
| Options Trading IQ, SteadyOptions, Macro Ops, the 2013 blog summary | Support what is cited |
| SEC press release 2021-89 (LJM) | The loss figures are "according to the complaint": wording corrected |
| Primer and options primer | 19.3% against 15.1%, 9.5% a year, 9.95% against 14.93%, M1 and M2, 4% rate: all agree |
| One web search for an indictment or criminal charge | Nothing found. justice.gov was not opened directly |

## (c) Changes made (old to new, short form)

Legal wording:
1. Summary: "regulators' documents show about $100m of unrealised losses" to "the SEC's complaint alleged"; "the premium she collected is real" to "the premium paid to sellers of index options".
2. Opening: "three separate parts" to "separate parts"; bar "on the basis of that settlement" to "of the court order entered in that settlement"; CFTC order added with its consent wording; "No criminal charge was found" to "The web searches made for this note found no criminal charge".
3. CFTC section: named as the government agency, not the National Futures Association; added cease and desist, the offer of settlement "without admitting or denying its findings", link to the order, that the order was not against her and not about trading or fees.
4. Settlement: section numbers of the injunction; both sums "jointly and severally"; due in ten days, no prejudgment interest; release 24285 cited for the judgment. The carve-out paragraph rewritten from the documents: jurisdiction and paragraph VII (bankruptcy discharge only, "admitted by Ms Bruton", nothing else), the no-denial clause in its three parts, the clause on later disciplinary proceedings. The sentence "None of them is a general admission of the allegations" added.
5. Judge's decision: "A week after" to "On 19 September 2018, six days after"; follow-on basis stated; full scope of the bar indicated; "the legal ground for the bar was the injunction itself"; undisputed facts from her declaration noted; finality worded from the notice.
6. Allegations: release numbers and amendment dates given; "None of it was tried"; "the complaint says" to "alleges"; controller allegation attributed to the second amended complaint with paragraph numbers; the fund's own disclosure on withdrawals added; interim order completed with "without admitting or denying".
7. Months of the losses: each version now attributed (complaints: October and December; judge: October and November; her letter: October and December, no amounts) in the text, the chart sub line and the timeline.
8. "What was not found": reduced to a statement of three searches and where they were made.
9. Timeline entries reworded as allegation, consent or follow-on.
10. Replies: marked as their account; "solely or mainly to enrich her or to earn fees"; her declaration's two points added.
11. "The firm had four traders" to "According to the complaint"; the 7,000-contract bullet retitled and limited ("a fund whose net asset value a year later was about $136m").

Facts:
12. **February 2018 was presented as "after her time" ("By 2018 her funds had stopped").** Her declaration says she traded for the Hope Investments fund until she retired in 2018. Heading, text and chart sub line changed to a general example with no document linking the period to her funds.
13. HDB "formed by former colleagues" to both accounts (her declaration; the complaint says she organised it).
14. "The complaint describes her as self-taught; the amended complaint says courses" to both statements from the first complaint.
15. "live on what she could earn by investing" to "live on her retirement savings and invest part of them".
16. Viewer's notes: "$41m of profit in a first fund" to "as stated in the first video".
17. June 2015 letter: "since the year end" removed (the letter gives no starting date).
18. Call-side paragraph: the inference that the February 2015 calls show a losing call position removed; the complaint says such options were chosen far in the money on purpose.
19. August 2015: opening sentence now says first that no document reports a loss of her funds in that month.
20. Record section: second monthly report on net asset value since August 2013 added.
21. Size paragraph: the complaint's "about 1% a month" (an alleged targeted figure) no longer used as evidence of premium income.
22. LJM losses attributed to the SEC's complaint.

Model:
23. Allowance 0.6 to 0.5, rate stated (1%), zero allowance at or under the strike; every dependent number in the text and in three figures replaced (see (a)); "$55 instead of $447" to "$50 instead of $333".
24. Every model figure now has "model" in its title or sub line, and its note says the volatility input is an assumption, real option prices differ, not her position or result (strangle line, pricer, leverage bars, monthly bars, October 2014 line; model puts on four price charts).
25. New paragraph after the monthly figure on what does and does not survive the assumption.
26. $1,699 to $1,698 (twice); dashed-line inputs stated.

Other: table rows (risk per trade, whose money, status, method grade), compare-figure column title, "For years the reported outcome was good", sources list (CFTC order, distribution plan), "Where to study" (allegations, not findings).

Fact sheet: model block replaced with the new numbers and the sensitivity table; reviewer notes on the CFTC order, the judgment and consent, the two release numbers, the 2018 declaration, the searches; scorecard lines 3 and 6 reworded (scores unchanged); chart 5 relabelled; three items added to "Not verified".

Charts changed: sub lines or notes of the calm 2014 chart, the October to December 2014 chart, August 2015 and February 2018. No marks, dates or levels changed.

## (d) Doubts that remain

1. **Videos not opened.** Every interview figure and method detail rests on viewers' summaries and two archived episode pages. The post says so; the "no stop" rule rests on one viewer's quotation.
2. **Leverage is inferred, not documented.** No document gives her margin, contract counts against capital or sizing rule. The post argues from arithmetic and says it is not a description of her book.
3. **The model has no option quotes.** The 0.5 allowance is an assumption shared with the mirror post; the sign of the two-year result depends on it (now stated).
4. **Criminal status** rests on three web searches; justice.gov and court dockets were not read.
5. **Length**: 7,640 words against a target of 5,000 to 6,500; the legal section grew by about 400 words.
6. The level labels on three charts print the model strike with two decimals (1,820.08 for 1,820) because the level is written as an expression of the close.
7. What the investors of the Hope Investments fund finally received, what the foundation returned, and whether the fund traded in February 2018 are not in the documents.
8. Her age (about 77) is derived from two documents that fit only a narrow birth window.
9. FINRA Rule 4210's -8% / +6% range was not re-fetched.
