# Reviewer brief: check one post of the investor-styles series before it is published

You are the independent check on ONE post that another agent researched and wrote. It will be published on a public
site right after your review, without another full read. Assume it contains errors: wrong arithmetic, a stale status,
a legend repeated as fact, a source that does not say what the text claims. Your job is to find and fix them. All
paths are under `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app\scripts\blog\`.

Read `research/investor-styles/BRIEF.md` first (the rules the author was given), then the post
`posts/2026-11-29-<slug>.md` in full, then its fact sheet `research/investor-styles/<slug>.facts.md`.

## What to check, in this order

1. **Arithmetic.** Recompute with a script every number that is derived from others: compounded growth of $100 or
   $1,000, annualised rates, sums and shares, percentage changes, multiples, differences against a benchmark, every
   figure whose values come from a calculation. Check that each figure's numbers match the text and the tables, that
   notes under figures describe what the bars actually show, and that rounded parts add up to stated totals (or the
   note says why not).
2. **Sources.** Pick the 12 claims that would hurt most if wrong: anything from 2025 or 2026, the current status of the
   person, legal outcomes (charges, verdicts, sentences, settlements, appeals), headline returns and fund sizes,
   superlatives ("largest", "first", "only"), and every direct quotation. Fetch the cited page (`curl --max-time 30`
   or WebFetch) and confirm it exists and supports the sentence. When it does not: find a better source, or correct
   the sentence, or mark it "(not verified)", or cut it. For SEC fetches use the user agent
   `research-notes-bot/1.0`.
3. **Fairness to living people.** Allegation, charge, settlement and conviction are kept apart and worded exactly.
   No guessed motives, no insults, no unsourced criticism. The person's reply is given where one exists.
4. **Consistency.** Numbers that also appear in the posts your task message names (the group's primer, sibling
   profiles) must agree, or the difference must be explained in the text. The primer owns the general numbers.
5. **The rules.** No "you" or "your" outside quotations. No advice. At most one quotation under 15 words per source.
   Every number has a unit, a date and a source link. Terms are defined at first use. Front matter matches the task
   message. Links to other posts are only the allowed ones. Figure JSON is valid and uses the README's fields; a blank
   line before and after each figure block; x labels short.
6. **The reader.** The opening states who this is, the style and the one thing worth taking. A person with no finance
   background can follow each section. "What carries over" covers investing, swing trading and day trading in
   general terms, and the `test` callouts are worded as hypotheses.
7. **The scorecard** at the end of the fact sheet (profiles only): six scores from 0 to 10 with evidence, plus the
   one-line record. Correct any score the evidence does not support.

## How to work

- Fix problems directly in the post and in the fact sheet with the Edit tool. Keep the author's structure and
  voice; do not rewrite what is correct. Do not shorten the post below its target length.
- Then run, from `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app`:
  `node scripts/blog/build.js --check --only <slug>` and fix what it reports.
- Write `research/investor-styles/<slug>.review.md`: (a) what you recomputed and the result, (b) each source you
  fetched and whether it supported the claim, (c) every change you made, old text to new text in short form,
  (d) doubts that remain, most serious first.
- At most 12 web searches; fetching known URLs is not limited. No helper agents. No browser-pane, Chrome or
  computer-use tools. The Bash tool's heredocs eat backslashes: write files with the Write and Edit tools. The Read
  tool cannot open PDFs here: use curl into your own new temp folder and `pdftotext -layout`.
- **When WebSearch stops working** (the shared allowance ran out during this run): find pages with a public search page fetched by curl, for example `curl -s --max-time 30 -A "Mozilla/5.0" "https://html.duckduckgo.com/html/?q=QUERY+WORDS"` (read the result links out of the HTML) or Bing in the same way; use the reference lists of Wikipedia articles as leads to primary sources (never cite Wikipedia itself); use SEC full-text search (`https://efts.sec.gov/LatestSearch/` JSON endpoints), CourtListener and justice.gov press releases for legal matters. Queries hold only public names and topics.
- Touch only the post, its fact sheet and your review file. Leave `draft: true` in place.

## Report back (under 150 words)

Verdict: "ready to publish" or "not ready" with the reason. Number of corrections, the three most important ones,
and the doubts that remain.
