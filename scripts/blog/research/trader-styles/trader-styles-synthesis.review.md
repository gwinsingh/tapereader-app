# Review: trader-styles-synthesis

Reviewed on 29 November 2026 against the eleven posts of the series as they stood that day (the primer and the ten
profiles). No web search and no outside source: the post may hold no fact that is not in those posts. Files changed:
`posts/2026-11-29-trader-styles-synthesis.md`, its fact sheet, and `posts/2026-11-29-george-soros.md` (two points
only, listed below). The primer was not edited.

Verdict: ready to publish after the corrections below. `node scripts/blog/build.js --check --only
trader-styles-synthesis` passes (about 4,190 words, 11 figures, all figure JSON valid); `--only george-soros` passes.

## The count matrix, recounted from the profiles

Y = stated rule or documented practice. (Y) = weaker form, named in the post. N = the profile records the absence or
the opposite, or is silent. Order: Livermore, O'Neil, Minervini, Tudor Jones, Raschke, Cohen, Soros, Thorp,
Spitznagel, Bruton.

| Point | Liv | O'N | Min | PTJ | Ras | Coh | Sor | Tho | Spi | Bru | Author | Review |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A rule limits the loss before the trade | Y | Y | Y | Y | Y | (Y) | (Y) | (Y) | Y | N | 9 | 9 |
| ... of which a price or a sum fixed before entry | Y | Y | Y | Y | Y | | | | Y | | 6 | 6 |
| Being wrong treated as the normal case | (Y) | Y | Y | Y | Y | Y | Y | N | Y | N | 8 | 8 |
| Nothing is added to a loser | Y | Y | Y | Y | Y | N | N | Y | N | N | 7 | **6** |
| Results written down and reviewed | Y | Y | Y | N | Y | Y | Y | (Y) | N | N | 7 | 7 |
| Size follows from the risk | (Y) | N | Y | (Y) | Y | N | (Y) | Y | Y | N | 7 | 7 |
| ... per trade / as a cap on the account | trade | | trade | cap | trade | | cap | trade | trade | | 5 + 2 | 5 + 2 |
| A rule for when not to trade | Y | Y | Y | Y | Y | N | N | Y | N | N | 6 | 6 |
| Smaller after losses | N | N | Y | Y | Y | (Y) | (Y) | (Y) | N | N | 6 | 6 |
| A first position smaller than the plan | Y | Y | Y | Y | N | N | Y | Y | N | N | 6 | 6 |

Notes on the cells that needed a decision:

- **Nothing is added to a loser, Soros: N (was counted).** The Soros profile states that he adds when the market
  confirms, and its own diary figures show the position raised from 110% to 127% of the fund while the trade was
  losing (both currencies down, the fund 3.2% lower, so the rise is purchases). A trader whose own record shows an
  addition to a loser cannot be counted under "nothing is added to a loser". The count is 6, and the point moves
  below the line of seven. Named exceptions are now Cohen (no rule), Soros, Spitznagel (topped up by design, client
  letters as reported) and Bruton (viewers' summaries, not verified).
- **Being wrong, Livermore: (Y).** No sentence of that kind in the profile; counted for the first lot as a test and
  for the result judged over many trades. The post now says this instead of "says the same in their own terms".
- **Review, Thorp: (Y).** Inferred by his profile from the casino trip and from his check of another manager's trade
  records. Kept as "six stated, one inferred"; the post now says the second episode was another manager's records.
- **Size, Livermore and Soros: (Y).** Livermore states a sum fixed before the trade and never a percentage; Soros
  names a cap on the fund. Both are the weakest cells of the row and both are named in the post.
- **Smaller after losses: 3 stated, 3 weaker.** Cohen is inferred from the firm's treatment of managers, Soros
  states the mirror image, and for Thorp the profile found no stated rule (the Kelly fraction does it mechanically).
  The post now says "three as a stated rule, three in a weaker form" and names each.

Result: four of the seven candidates hold for seven or more of the ten (9, 8, 7, 7); three stand at six. The tile
"5 of 7" became "4 of 7", the bar figure, the flow figure, the opening paragraph, the summary line and the closing
"six or nine of ten" were changed to match.

## Corrections made in the post

1. Count "nothing is added to a loser" 7 to 6 (see above); section, bar figure, flow step, tile and opening changed.
2. Win-rate quadrant: Livermore was placed under "right less than half the time". His profile's only printed
   estimates are seven in ten (the 1923 book) and 60% (a magazine of 1934), "neither is a measurement". He is now
   left out, with the reason in the note. The cell's text now says it sorts by design, and that Tudor Jones's own
   win rate is not published (he says 20% is enough at five to one).
3. Bruton's model figure: "almost 16 average gains" was stale. The profile now reads "more than 21 average gains"
   (re-checked just before finishing). The cell also says the model is not her result and marks "no stop" as a
   viewer's quotation.
4. Evidence figure, M1 column: "the direction of Tudor Jones's and Soros's adds" was wrong for Tudor Jones, whose
   adds to winners are not documented. Now: the direction of Soros's adds and of Tudor Jones's statement about the
   main trend, not his turning-point entries.
5. "In the bear market of 2022 ... ten exits": the profile's count runs from January 2022 to March 2023. Corrected,
   and the 200-day rule is defined at that point.
6. Soros playbook line "Add: after the market confirms (inferred from the 1985 diary)" now reads: stated rule, and
   what the diary shows (largest adds after confirmation, one while losing).
7. "Cohen and Soros have a habit of reading the market first": that wording is Cohen's profile only. Soros's filter
   is the macro view setting exposure. Split into two accurate clauses.
8. "Cohen's firm ... employed a coach": the profile says the psychiatrist held weekly seminars and spent three days
   a week there, not that he was an employee. Now "worked with a coach".
9. Bruton, being wrong: "calls that the dangerous half of the sentence" pointed at the wrong half. Now "the second
   half of that sentence", with the source of the quotation (a broadcaster's episode page).
10. Marks kept from the profiles: "(not verified)" added to the viewers' summaries on Bruton's adds; "as reported"
    added to Spitznagel's topping-up; Spitznagel's forecasts now carry the profile's own balancing clause (the fund
    does not need them to come true).
11. Raschke: "her smallest scalp" replaced by "the 0.75-point scalp Raschke described in 2004"; "about 90%" of
    profit from 10% of trades is "perhaps 90%" in the profile.
12. Evidence figure, M2 and M3 columns: "Stop-loss rules, as the nearest grade" (not what the primer says) and
    "stocks with unusual volume" (the primer says stocks in play, one study by interested authors) corrected;
    "strangle" replaced by plain words.
13. Hypothesis 6 contained a sentence in rule form ("the largest loss should not exceed..."). It is now one
    hypothesis, from Thorp and Bruton; Spitznagel was named as a source without a matching test box.
14. "For three kinds of reader, the practices below are the ones that fit best" read as advice. Now a neutral
    lead-in.
15. Terms defined at first use: catalyst, distribution days, implied volatility; drawdown added to the list of
    primer terms.
16. Soros's diary is dated (August 1985 to November 1986) where it is counted as a review habit.
17. Length: the post stood at about 4,250 words before review and 4,500 after the additions; trimmed to under
    4,200 without removing a section (shorter table cells, shorter test boxes, a few duplicate sentences).

Checked and left as they were: every record grade and method grade in the two tables; the ten rows of the first
table; the three playbook figures line by line with their "(stated)" and "(inferred)" marks (apart from point 6);
the mirror pair; the two ways to take a gain; the base rates from the primer (Brazil 97%, Taiwan under 1%); the
Cohen legal clause, which is the profile's own wording ("the insider trading by six employees that the firm
admitted in its guilty plea", "was not criminally charged"); front matter as specified, `draft: true` left.

## The three contradictions between posts

**(a) Soros post, figure "Thesis first against chart first": confirmed and corrected.** The column was headed
"Chart first (most traders in this series)" and said "Many positions, each a small fixed risk." That does not fit
Livermore (four or five trades a year, no number for risk), O'Neil (four to six holdings, risk never stated as a
share of capital) or Minervini (4 to 8 names). Now: "Chart first (the chart traders of this series)", "The stop is
a price or a sum, set before entry." and "A handful of positions at a time, each with its loss limited before
entry."

**(b) Soros post, the adding rule: confirmed and corrected.** The paragraph "He added on confirmation", the
playbook card ("After the market confirms") and the figure note ("both add only after the market has moved their
way") stated the rule as his practice, while the same post shows 110% to 127% of the fund while losing. Changed in
four places: the adding paragraph (he says he adds on confirmation; the diary shows one addition to a losing
position and the largest additions after the Plaza accord), the note of the bar chart, the playbook card, and the
note of the "Thesis first" figure. In the card "ten weeks" became "nine weeks" (16 August to 18 October 1985 is
63 days). Nothing else in that post was touched.

**(c) Primer: confirmed, not edited.** See the next section.

## Finding for a published post

File: `posts/2026-11-29-trading-styles-primer.md`, line 572, under the heading "Review: the journal, the model book
and the process grade".

Exact sentence: "Three habits recur in the profiles, and each answers a problem from Part 2."

What the profiles document: the O'Neil profile says his writing has "no grade for process apart from outcome"
(Routine, review and mind, "What is missing"). The Tudor Jones profile says: "Nothing was found about a trade
journal, a grading of process apart from outcome, or a model book." Spitznagel and Bruton have no journal or review
routine on record either. A model book is documented for O'Neil and Raschke only.

Corrected wording proposed: "Three habits appear in several of the profiles, though not in all of them (the O'Neil
profile records no process grade, and the Tudor Jones profile found none of the three), and each answers a problem
from Part 2."

## Doubts that remain

- The counts are a reading. The weakest cells are named above; a stricter reader could drop Thorp from "smaller
  after losses" and from "review", and Livermore from "being wrong", which would give 5, 6 and 7.
- The Bruton profile was still with its own reviewer. Its grades (D; M1, M2, M3), "At a glance", playbook card and
  the "21 average gains" figure were re-read at the end and match the post. A later edit there would need the same
  check again.
- The Soros post's own fact sheet was not updated for the reworded adding rule (not one of the files in scope).
- The statement that the 110% to 127% step was a purchase rests on the Soros profile's figures (positions, currency
  moves, fund down 3.2%), not on a fresh reading of the diary.
- Four profiles (Soros, Thorp, Spitznagel, Bruton) are not published yet, so their links render as plain text until
  they are; the build notes this and passes.
