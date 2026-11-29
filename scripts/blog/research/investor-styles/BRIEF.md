# Author brief: one post of the investor-styles series

You research and write ONE post for a public research blog (tapereader.us/blog): a profile of one person, or a primer
for one style group. Your task message names the post, its front matter and the facts to pin down. This file holds
the rules that are the same for every post. All paths are under
`C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app\scripts\blog\`.

## Read first

1. `research/investor-styles/PROTOCOL.md`: the 14 questions every profile answers, the seven trader questions, the
   record grades (A to D), tone and research rules. Its last section ("The draft: format") is out of date: do NOT write
   a draft file or `<!-- FIGURE -->` comments. Write the finished post with real figure blocks.
2. `README.md`: the post format, callouts, and the table of figure kinds with their JSON fields.
3. One finished post as the model for structure, depth, citation style and figure density:
   - full profile: `posts/2026-11-24-michael-burry.md` (fact sheet: `research/investor-styles/burry.facts.md`)
   - primer: `posts/2026-11-24-hedge-fund-equity-primer.md`
   - short profile: the same structure as a full profile, with each section cut to its essentials.
4. `posts/2026-01-01-figure-test.md`: one working example of every figure kind.

## What to produce (two files, nothing else)

1. **Fact sheet** `research/investor-styles/<slug>.facts.md`: the protocol's sections answered tersely, every number
   and event with a source URL. Start this file within your first 15 minutes and keep appending, so nothing is lost
   if you are interrupted. End it with the two blocks below.
2. **The post** `posts/2026-11-29-<slug>.md`, written only from the fact sheet, with the front matter from your task
   message (keep `draft: true`).

Lengths:

| Kind | Words | Figures |
|---|---|---|
| Full profile | 5,000 to 6,500 | 11 to 15 |
| Short profile | 2,300 to 3,200 | 6 to 9 |
| Primer | 5,000 to 6,500 | 13 to 18 |

**Profile section order:** opening answer (three or four sentences: who, the style, the one thing worth taking) ·
At a glance · How they got started · Where the edge came from · The process · Risk and drawdowns · The record (with
the A to D confidence grade and what is and is not public) · Signature trades or episodes (wins and losses) ·
Criticism and mistakes · Routine and mindset · What carries over (investing, swing trading, day trading, answering
the seven trader questions as far as the evidence goes) · tests worth running (two or three `test` callouts) · What
cannot be copied · What to learn first · Sources. A short profile may merge sections. A fraud case replaces "the
process" with how the scheme worked step by step, and "what carries over" with the warning signs that were visible
at the time and a checklist. A media or personality profile must include the incentive map (how the person is paid)
and any published study of their picks.

**Primer:** explains the instruments, vocabulary and mechanics of the style from zero, with worked examples in
numbers, so that the profiles of the group need only one-line reminders. End with "what carries over" by time frame,
"what to check before trusting a claim in this area", and Sources.

**End of the fact sheet, block 1: `## Scorecard`** (profiles only). Six lines, one per ranking question, each with the
evidence in one or two sentences and a proposed score from 0 to 10: (1) how well the record is verified, with the
A to D grade; (2) length and consistency; (3) risk taken (10 = low risk of ruin, small drawdowns); (4) scale at which
it was earned; (5) repeatability of the process; (6) integrity (legal and regulatory history, treatment of
investors). Then one line: the best single number for the record (for example "about 30% a year net, 1987 to 2000,
grade B") or "no checkable record".

**End of the fact sheet, block 2: `## Not verified`**: every claim you could not confirm from a primary or reliable
source. The same claims carry "(not verified)" in the post, or are left out.

## Writing rules

- **Public site, living people.** Never write "you" or "your". Nothing personal, no advice, no instruction to buy or
  sell. Third person and general terms: "a swing trader who buys pullbacks in leading stocks could test...", "this
  fits 5-minute opening range breakout strategies". Ideas are worded as observations or as hypotheses to test.
- **Fairness.** Keep allegation, charge, settlement and conviction apart, and use the exact legal status: "the SEC
  alleged", "settled without admitting or denying", "a jury convicted", "the conviction was upheld on appeal". Give the
  person's reply where one exists. No guesses about motive or character. Criticism comes from named critics with a
  source. Report popular claims that have no evidence as exactly that.
- **A layman must be able to follow it.** Define each term the first time, in a few plain words in brackets. Point
  first, then evidence. Short sentences, plain words, one idea per sentence. No hype, no rhetorical questions.
- **Every number has a unit, a date and an inline source link right after the claim:** `([Source, date](https://...))`.
  Say what a return figure measures: net or gross of fees, which fund, which period, against which benchmark.
- **Legend against record.** For famous quotes and return figures, find where they first appeared. If the origin is
  the person's own later retelling, say so.
- **Today is 29 November 2026.** Check what changed in 2025 and 2026: roles, returns, lawsuits, sentences, releases,
  deaths. Do not present an old status as current.
- **Copyright:** paraphrase. At most one quotation under 15 words per source, in quotation marks, attributed.
- **Figures:** valid JSON, kinds and fields exactly as in the README table. No Markdown links inside figure fields
  (use `source` and `sourceUrl`). `stack`: at most 8 parts. `bar` and `line`: short x labels ("08" or "2008"); for 30
  or more yearly bars use one series or split the figure. A blank line before and after each figure block. Repeating
  numbers from the text in a figure is welcome when a picture helps a layman. Every calculated number in a figure
  must be recomputed with a script before it goes in (compounding, annualised rates, sums, percentages).
- **Links to other posts.** Allowed: the already published posts listed below, plus the posts your task message
  names. Any other `/blog/...` link breaks the build.

Published posts: `/blog/investor-styles-method`, `/blog/global-macro-primer`, `/blog/stan-druckenmiller`,
`/blog/ray-dalio`, `/blog/value-investing-primer`, `/blog/warren-buffett`, `/blog/peter-lynch`, `/blog/quant-primer`,
`/blog/jim-simons`, `/blog/ken-griffin`, `/blog/hedge-fund-equity-primer`, `/blog/bill-ackman`, `/blog/michael-burry`,
`/blog/options-primer`, `/blog/nvda-options-500-to-1-million`, `/blog/making-room-for-luck`,
`/blog/anatomy-of-a-drop`.

- **Shared numbers.** A primer owns the general numbers of its style (industry size, fee levels, base rates, average
  returns of the category). A profile gives such a number once at most, with the same source, and otherwise links to
  the primer. Your task message says who owns what.

## Validate

From `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app` run:

```
node scripts/blog/build.js --check --only <slug>
```

It writes nothing and reports only your post. Fix every problem it lists. A "Notes" line about a link to a post
that is not published yet is fine only if your task message names that post. Do not run the build in any other way.

## Working constraints

- **Searches:** stay within the number in your task message. Prefer fetching a known URL to searching: SEC EDGAR
  (13F, 10-K, ADV, litigation releases), court and Department of Justice documents, the person's own letters, books
  and transcripts, then Reuters, Bloomberg, the Financial Times, the Wall Street Journal, Institutional Investor,
  academic papers. For SEC fetches use the user agent `research-notes-bot/1.0`. Web search is a shared allowance and
  may run out: if it stops working, carry on with direct fetches (`curl --max-time 30`, WebFetch) and mark what could
  not be confirmed. Never put a private email address or a person's name in a request header.
- **Do not start helper agents.**
- **When WebSearch stops working** (the shared allowance ran out during this run): find pages with a public search page fetched by curl, for example `curl -s --max-time 30 -A "Mozilla/5.0" "https://html.duckduckgo.com/html/?q=QUERY+WORDS"` (read the result links out of the HTML) or Bing in the same way; use the reference lists of Wikipedia articles as leads to primary sources (never cite Wikipedia itself); use SEC full-text search (`https://efts.sec.gov/LatestSearch/` JSON endpoints), CourtListener and justice.gov press releases for legal matters. Queries hold only public names and topics.
- **Do not use any browser-pane, Chrome or computer-use tools.** Use WebSearch, WebFetch and `curl --max-time 30`
  only. If a page fails, is paywalled or needs a login, move on to another source; never wait on it.
- **Shell notes:** the machine is Windows. The Bash tool's heredocs eat backslashes, so write files with the
  Write and Edit tools, not shell redirection. System `node` (version 16) works for scripts and the build. The Read
  tool cannot open PDFs here: download with curl into your own new folder under the system temp directory and use
  `pdftotext -layout`. Prices: the Yahoo chart endpoint
  (`https://query1.finance.yahoo.com/v8/finance/chart/SYMBOL?range=10y&interval=1mo`) answers curl.
- **Touch only your two files.** Other agents are writing other posts in the same folders at the same time. Do not
  edit `site.json`, the series file, the build scripts, git, the vault or anyone else's post.

## Report back (under 150 words)

Word count and number of figures; the record grade and the one-line record; the three claims you are least sure of;
anything a reviewer should check first; how many searches you used.
