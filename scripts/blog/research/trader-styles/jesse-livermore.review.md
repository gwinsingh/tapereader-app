# Review: Jesse Livermore (trader styles)

Reviewed 29 November 2026. Post `posts/2026-11-29-jesse-livermore.md`, fact sheet `research/trader-styles/jesse-livermore.facts.md`.

Verdict: ready to publish after the corrections below. `chart.js --check --refetch`: 5 price figures, 0 problems, stored bars match a fresh download. `build.js --check --only jesse-livermore`: passed (6,985 words, 15 figures; notes only for the three allowed links to planned posts).

## (a) Recomputed (node script on the `--bars` listings)

All matched the post unless marked.

- Bucket shop: stake 1 point = 7/8 price move + 2/8 commission; costs 25% of the stake; break-even win rate for a 1-point target 1 / 1.75 = 57.1%; at 70% wins 0.7 × 0.75 − 0.3 = +0.225R.
- Apple at 100: highest price in the two years before 26 April 2007 = $97.80 (10 January 2007). Closes of 26, 27, 30 April and 1 May under 100 (four sessions); 2, 3, 4 May within a point (three). 7 May close $103.92, +3.1%. 16 May low $103.42; 18 May high $110.64 above the high of 15 May ($110.20). 13 June low $115.40. 5 July high $132.97 above the high of 7 June ($127.61). 24 July: −6.1%, range from high 141.00 to low 134.15 (6.85 points). 16 August: open 117.01, low 111.62 (first trade under 115.40).
- Position size: risk 103.92 − 97 = $6.92 = 6.7%; 1,000 ÷ 6.92 = 144 shares; 144 × 103.92 = $14,964.
- Pyramid: average cost 103.92, 106.97, 115.56; open risk $692, $710, $49. Results in R (R = $692): 27 July close 5.77 single, 12.26 pyramid; 31 July close 4.02 and 7.02; stop 115.40: 1.66 and −0.07; 27 July high: pyramid +14.46.
- Averaging down from his schedule (100 at 50, 100 at 47, 200 at 44 ... 6,400 at 29): losses 300, 900, 2,100, 4,500, 9,300, 18,900, 38,100; 12,800 shares at an average of $31.98.
- Cotton: 100,000 bales × 500 lb × $0.0001 × 200 points = $1,000,000; one probe = 25 to 30 points on 20,000 bales; 33 to 40 times one loss; break-even one win in 34. Wheat: 10m bushels × $0.25 = $2.5m.
- Streaks: 0.6^5 = 7.8%, 0.4^5 = 1.0%; 10% a trade: −41.0%, +69.4%, −65.1%; 5%: −22.6%, +29.2%, −40.1%; 1%: −4.9%, +5.2%, −9.6%.
- Apple at 200: no trade above 200 before 26 December 2007 (prior high 199.33). Five sessions (26, 27, 28, 31 December, 2 January) with a high above 200 and a close below. High of the move 202.96. 200 to 194.84 = −2.6%. 202.96 to 115.44 (26 February 2008) = −43.1%. The rule fails on this chart: confirmed.
- S&P 500, 1929: closing high 31.86 (16 September), low close 17.66 (13 November) = −44.6%. 21 October −3.8%, 24 October 25.75 (−3.2%), 28 October −12.9%, 29 October −10.2%. From the close of 24 October: −20.7% to 29 October, −31.4% to 13 November, +0.7% to 10 April 1930, −82.9% to 1 June 1932.
- Nine swings on a 20% zigzag of daily closes: reproduced exactly (−44.6, +46.8, −44.3, +25.8, −32.9, +25.8, −42.5, +30.6, −61.8); top to low −86.2%. Lowest weekly close 4.41 (week of 5 July 1932); weekly high-week close 31.39 to 4.41 = −86.0%.
- **One difference:** the first close back above the close of 24 October 1929 was 9 April 1930 (25.87), not 10 April. Text changed.

## (b) Sources fetched

| Source | Result |
|---|---|
| *How to Trade in Stocks*, 1940 scan (PDF downloaded, text extracted twice) | Supports: 22 to 28 range and new high near 30 (ch. I); "Profits always take care of themselves, but losses never do" (ch. I); never sell because a stock seems high, never average losses (ch. I); danger signal = six or more points in one day from that day's extreme (ch. II); four or five commitments a year and the profit "at the start" (ch. II, not ch. I as cited); man in the California mountains (ch. II); two stocks in four groups, copper, motors and utilities, the 5,000 to 10,000 share remark (ch. III); averaging schedule, margin call, half of profits (ch. IV); Anaconda 302¾ and 8,000 shares, Bethlehem 87¾ on 7 April 1915, 99 to 99¾ on 8 April, 117 the same day, 155 on 13 April, "waiting three weeks" (ch. V); 500 shares in lots of 100, the sum to risk, the five cotton probes, $200,000 and $1,000,000, the notebook (ch. VI); wheat: summer 1924, 5m + 5m bushels, +25 cents, half re-bought 25 cents higher, 28 January 1925 at $2.05⅞, 2 March at $2.02, three rye sales of 200,000, 5m sold $2.01 to $1.99, 15m short, 17 March, over $3,000,000, the two-million-bushel limit (ch. VII); six points, twelve for the Key Price, three points through (ch. VIII, IX). **No loss limit in percent anywhere in the book**: "per cent", "percent" and "10%" occur only in a modern magazine interview appended to the PDF. |
| *Reminiscences*, Project Gutenberg 60979 (mirror, full text) | Supports: $3.12 and 90⅛ / 89¼ and the premium (ch. I); seven out of ten, $2,500 at 21 (ch. II); $50,000 and 9 May (ch. III); "It never was my thinking that made the big money for me" (ch. V, exact); 2,000 at 110 and 111, 4,000 after the reaction (ch. VII); unnamed banker, "worth over one million after the close of business that day" (ch. IX); line of least resistance, cotton 10,000 / +10 points / +20 points, hope and fear (ch. X); 440,000 bales, nine-tenths (ch. XII); schedule of about $100,000 against debts of over a million, Bethlehem at 98 to 99 after six weeks, 114 or 115, 145, Anaconda 200 to 260, 30 to 50 points, leaders that ceased to lead, annuities and trusts (ch. XIV). **The book gives his worth on the evening of the 1907 panic day, not winnings of $1 million for the day.** |
| Wyckoff 1922, Cornell scan (full text) | Supports the time stop of two or three days, the mental stop, 10,000 to 50,000 shares, "a few points", and the "hoping" remark. No percent limit in the Livermore passage. |
| Evening World, 17 Feb 1915 (LoC OCR) | Headline "Debts of $102,474"; no value placed on assets; born in Massachusetts in 1877. The years of the notes are unreadable in the OCR ("1111 and 1114"). Evening Public Ledger same day: $102,471 (OCR). |
| Evening Star, 6 Mar 1934 (AP) | $2,259,212 liabilities, $184,900 assets including life insurance at face value of $150,000; lawyer: failed three times, each time paid in full with interest. Exact. |
| Evening Star, 28 Jun 1934 (AP) | Discharge obtained "yesterday" (27 June); this report gives liabilities of $2,900,000. |
| Wilmington Morning Star, 29 Nov and 6 Dec 1940 (AP); Waterbury Democrat, 29 Nov 1940 (UP) | Death on 28 November 1940 at the Sherry-Netherland hotel, by his own hand, a note to his wife; estate "less than $10,000" in the will filed 5 December; AP: lost fortunes "in 1924, 1929 and 1934"; UP: $20,000,000 in wheat "said to have", most of it lost in 1929. The post's one sentence on the death is plain and without speculation. |
| Washington Times, 21 Oct 1929; Evening Star, 22 and 24 Oct 1929; Bismarck Tribune, 30 Oct 1929 | Bear-pool rumour and "on the right side of the market"; the denial was made on 21 October and printed on the 22nd; "heavy buyer of stocks all during the morning" on the 24th; no bear "from Jesse Livermore down" admits a profit. All as stated. |
| Wausau Pilot, 19 Nov 1907; Times and Democrat, 3 Jul 1908; Evening World, 12 Aug 1908 | "$3,000,000", "J. L. Livermore", 28, six weeks; $3,000,000 and 300,000 bales; Cotton King and paper losses of tens of thousands. As stated. |
| TIME, 19 Mar 1934 | $2,259,212.48 and $184,900, over $560,000 of tax arrears, Piggly Wiggly 52 points in a day, 60% theory, "fourth failure", $3,000,000 in 1907. As stated. |
| Forbes, 27 Dec 1999 (Millman) | Debts of $2 million in 1915; $2.5 million against $84,000 in 1934; "made $3 million that day" (24 Oct 1907). No 1929 profit figure. |
| Kitco, 2 May 2023 | "Never sustain a loss of more than 10% of your capital", from "How to Trade Stocks" by Livermore "with added material from Richard Smitten", Traders Press, no year. Also repeats $100 million for 1929 without a source. |
| Morales and Kacher 2013, publisher's excerpt | "Jesse Livermore always abided by a strict stop-loss rule of 10 percent. Richard Wyckoff also proposed such a rule." No source given. |
| Odean 1998, abstract through the Crossref record of the DOI | 10,000 accounts at a large discount brokerage; strong preference for realising winners over losers; not justified by later performance; lower after-tax returns. The post's summary now follows the abstract. |
| Reuters timeline, 10 Apr 2013 (Fox Business copy) | 90-stock composite computed daily from 1926; S&P 500 introduced 4 March 1957. |
| Primer `2026-11-29-trading-styles-primer.md` | Momentum and 52-week high M1; index moving-average rules "M1 that there is no reliable extra return"; cost of a swing trade 0.9% of R on an illustrative assumption; Han, Zhou and Zhu figures from the abstract. Two sentences of the post adjusted to agree. |

Not reachable: gutenberg.org main site (maintenance), chroniclingamerica.loc.gov OCR endpoint (bot check; loc.gov JSON used instead), spglobal.com (403), ideas.repec.org (captcha), search inside Smitten's biographies on archive.org.

## (c) Changes made in the post

1. Opening: "the papers of the time contradict the largest" → "None has a statement or an audit behind it, and for the largest the papers of the time point the other way."
2. At a glance, holding time: "His examples run from five days" → "The moves in his examples run from..." (he does not say when he sold Bethlehem).
3. Timeline, October 1907: "Over $1m by the 1923 book" → "Worth over $1m at the end of the worst day by the 1923 book".
4. Bethlehem chart, mark of 8 April: "bought from 99 to 99¾ as the stock went through 100" → "bought from 99 to 99¾, sure that the stock would go through 100" (his purchases were under 100).
5. Bethlehem chart note: added "three weeks by this account" (the 1923 book says six). New paragraph after the chart: the four prices are those of the 1940 book, ch. V, are his account and not market data, and everything else is invented. "wait for the level, buy as it is crossed" → "wait until the price is at the level, buy as it goes through... In both tellings his own orders were filled a point or so under 100."
6. Apple at 100, mark of 27 July: "the recovery does not carry through. The line is sold." → "A new high at {h} that does not hold: close {c}. Read in this note as the danger signal. The line is sold." Prose: added that the reading is a loose fit to his description (the recovery of 26 July did make a new high) and could have been read either way.
7. Entry paragraph: "(ch. I)" → "(ch. II)" for the profit at the start.
8. The 10% limit: rewritten. Not in the 1940 first edition (searched again), not in Reminiscences, not in Wyckoff 1922; earliest place found is the Traders Press reissue "with added material from Richard Smitten" as quoted by Kitco; Morales and Kacher repeat it without a source; origin not verified; to be treated as attributed, not stated.
9. Pyramid bar chart note: "the danger-signal day" → "the day read here as the danger signal".
10. Costs: "about 1% of R ... stop several percent away" → the primer's own figure and assumption (0.9% of R, $100 share, stop 5% away).
11. 1907 episode: "his winnings that day passed $1 million" → "he was worth over $1 million at the close of business that day... The book gives his worth that evening, not a profit for the day."
12. October 1929: "It does show that the figure of $100 million has no document of 1929 under it" → "no document of 1929 was found under the figure of $100 million". New short paragraph: the index of 1929 was a 90-share composite (500 shares from 4 March 1957), and closing prices hide the range of 24 October.
13. Swings chart note: "back to break-even on 10 April 1930" → "in the second week of April 1930".
14. Legend and record figure, 1907 item: now three steps (worth over $1m in the 1923 book; $3m from the panic in the press of 1907 and TIME 1934; $3m in one day in a 1999 magazine account).
15. Record, 1907: "a little over one million" → "over one million"; added the Forbes 1999 version and that no source of 1907 says it.
16. Record, 1915: "notes for trades of 1913 and 1914" → years removed (unreadable in the scan); "about $2 million" → "$2 million"; "the filing does not show that" → "the filing as reported".
17. Evidence, trend: the Dow 1897 to 1986 sentence now names both rule families, says before costs, adds the later out-of-sample result, and states the primer's two grades.
18. Evidence, stops: "not verified at the source" → "come from the paper's abstract and are before costs"; Odean summary replaced by the abstract's content (10,000 accounts; what it does and does not test); "(not verified here)" removed.
19. Playbook card: trigger and stop split into stated, inferred from the record-keeping rules, and reported by Wyckoff; the 10% limit added as "attributed, source not verified"; note says a loss limit in percent is missing from his own card and that stated rules are from the 1940 book unless the 1923 book is named.
20. Sources: S&P composite note with the Reuters timeline.

Charts changed: figure 4 (Bethlehem, one mark and the note) and figure 5 (Apple at 100, one mark). No dates, levels or spans changed.

Fact sheet: Odean row and 2.17 line updated; Reuters timeline added; the Partridge quotation corrected ("It was always my sitting"); 10% rule entry extended with the review findings; 1907 wording (worth, not winnings); 1915 note years; chart 4 line; Odean removed from "Not verified".

## (d) Doubts that remain, most serious first

1. **Origin of the 10% rule.** Shown absent from the 1940 first edition, Reminiscences and Wyckoff's 1922 book. Whether Wyckoff's magazine interviews of 1921 to 1922 or Smitten's own text first carry it was not checked; the Traders Press reissue was not opened, only quoted through Kitco. The post says so.
2. **First printed source of "$100 million" in 1929.** Not found (two searches). The post presents the sum as a claim of later biographies in every place it appears.
3. **The 1915 figure rests on OCR.** The headline reads $102,474 cleanly; the body is garbled and the Philadelphia paper's OCR reads $102,471. The page image was not inspected.
4. **27 July 2007 as a danger signal** is a hindsight reading and now says so in the mark, the prose and the bar chart; the pyramid arithmetic depends on that choice of exit.
5. **Brock, Lakonishok and LeBaron (1992)** was not reopened here; the sentence follows the primer.
6. **Length:** 6,985 words by the build's count against a target of 5,000 to 6,500. Not cut.
7. Not opened in review: the Wiley listing (Paul Tudor Jones foreword, 1922 serial), Federal Reserve History (24 October 1907), the Moskowitz and Grinblatt abstract (captcha). All three are as the fact sheet records them.
8. The S&P source is a Reuters timeline carried by Fox Business; S&P's own timeline could not be opened (403).
