# Author brief: one post of the Trader styles series

You research and write ONE post for a public research blog (tapereader.us/blog): a **trading review** of one trader,
or the primer of the series. Your task message names the post, its front matter and the facts to pin down. This file
holds the rules that are the same for every post. All paths are under
`C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app\scripts\blog\`.

A trading review is not an investor profile. The unit is the trade and the rule set: what the trader looks for on a
chart, what triggers the entry, where the stop goes, how large the position is, when more is added, how the trade is
closed, what happens after a run of losses, and what the published evidence says about the method itself, apart from
the person. The reader should finish able to write the method down as rules and to test them.

## Read first

1. `research/trader-styles/PROTOCOL.md`: the question set for the fact sheet, the section order, the extras for your
   trader, the evidence shelf (published studies with their numbers) and the two grades (the person's record, the
   method's evidence).
2. `README.md`: the post format, callouts, the table of figure kinds, and the section "Price charts".
3. One finished post as the model for depth, citation style and figure density:
   `posts/2026-11-24-michael-burry.md` (read the first 150 lines and skim the rest). For a primer:
   `posts/2026-11-24-hedge-fund-equity-primer.md` (same way).
4. `posts/2026-01-01-figure-test.md`: one working example of every figure kind, with five `price` charts at the end.

## What to produce (two files, nothing else)

1. **Fact sheet** `research/trader-styles/<slug>.facts.md`: the protocol's sections answered tersely, every number and
   event with a source URL. Start this file within your first 15 minutes and keep appending, so nothing is lost if
   you are interrupted. It ends with three blocks: `## Charts`, `## Scorecard`, `## Not verified` (below).
2. **The post** `posts/2026-11-29-<slug>.md`, written only from the fact sheet, with the front matter from your task
   message (keep `draft: true`).

Lengths: a profile is 5,000 to 6,500 words with 11 to 15 figures, of which 3 to 6 are price charts. The primer is
5,500 to 7,000 words with 14 to 20 figures, of which 8 to 11 are price charts.

**Profile section order** (headings may be worded to fit the trader; merge two where the evidence is thin):

1. Opening answer, no heading: three or four sentences on who this is, the method in one line, and the one thing
   worth taking.
2. At a glance (a `tiles` figure and a short table: markets, time frame, holding time, typical risk per trade, record
   grade, method grade).
3. How they got started (short: the teacher, the formative loss).
4. The method on a chart: the setup, with the first price chart.
5. Entry, stop and size: the exact trigger, where the first stop goes and why, risk per trade as a share of capital,
   and one position size worked out from the stop in numbers.
6. Adding, reducing and getting out: pyramiding, partial sales, trailing methods, time stops, what is done with a
   winner that stalls.
7. The market filter and what gets traded: when to be aggressive, defensive or out; the watchlist and the screens.
8. The numbers of the method: win rate, average win against average loss, expectancy per trade in R, trade
   frequency, holding time, worst drawdown, losing streaks and the rule for trading smaller after them. Say for each
   number whether it is the trader's own statement, a contest or audit, or a third party's test.
9. Trades and episodes: two or three wins and at least two losses or failures, on charts where data exists.
10. The record, with its A to D grade and what is and is not public.
11. The evidence for the method itself: published tests, costs and slippage, what has changed in modern markets.
    One paragraph per study at most; the primer owns the general numbers.
12. Criticism, mistakes and common misreadings of the method.
13. Routine, review and mind: preparation against execution, record keeping, practice, what they say about being
    wrong, ego, boredom and over-trading, each with its source.
14. The playbook card: one `compare` figure with the method as rules (setup, trigger, stop, size, add, exit, market
    filter, review habit). Mark each rule "(stated by the trader)" or "(inferred)".
15. What carries over: day trading, swing trading, investing, in general terms; then two or three `test` callouts
    worded as hypotheses for a trade log or for price history.
16. What cannot be copied.
17. Where to study this style further (three to six pointers: a book chapter, a paper, a data set, a test).
18. Sources.

**Primer:** the vocabulary and mechanics of all three groups from zero, with worked examples in numbers and on
charts, so that the profiles need only one-line reminders; then the evidence; then "what to check before trusting a
trading claim"; then Sources. Your task message lists the terms and the studies.

**What matters most to the three readers** (general terms only; never address the reader):

- A day trader of opening range breakouts on a 5-minute chart, with a fixed risk unit (1R), targets in R, a daily
  trade limit and smaller size after losses.
- A swing trader of leading stocks (pullbacks, breakouts from bases, earnings gaps) whose standing problem is giving
  back gains when the market turns.
- A long-term index investor.

So give most room to: how risk per trade is fixed and size follows from the stop; partial exits against holding for a
target; what is done after losses; the market-wide filter; how gains are protected when the market turns; grading the
process apart from the outcome; journals, post-analysis and model books.

## Price charts

Charts are in the reader's own trading-screen look and are drawn by the build from stored real bars. You never type
price numbers into a chart. Read the README section "Price charts" for the spec; the essentials:

```
node scripts/blog/research/trader-styles/chart.js --bars ^GSPC 1987-06-01 1987-12-31        # look at the bars first
node scripts/blog/research/trader-styles/chart.js --bars AAPL 2004-01-01 2004-12-31 1wk
node scripts/blog/research/trader-styles/chart.js --fetch scripts/blog/posts/2026-11-29-<slug>.md   # after adding price figures
```

(Run from `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app`. `--bars` prints open, high, low, close, the
day's change, volume against its 50-bar average and the four moving averages, which is what is needed to find a
pivot, a breakout day, a close under the 50-day average. Pipe long listings through `head`, `tail` or `grep`.)

Rules:

- **A chart goes in only where it carries a point of the text**: the setup, the entry and the stop, the add, the exit,
  the market filter, a failure. Three to six in a profile. No chart as decoration.
- **Real data first.** Yahoo has daily bars for listed companies and for indexes; the S&P 500 (`^GSPC`) from 1927
  with closing prices only before 1962 (drawn as a line); nothing for delisted companies or for 1907; 5-minute bars
  only for the last 60 days. Check that the symbol today is the same company as then.
- **Say what each example is.** Either (a) a market or stock the trader is documented to have traded or to have used
  as an example, with the source in the text; or (b) "an example of the pattern chosen for this note, not a trade by
  the trader". Never let a reader assume (b) is (a). The `sub` line of the chart is the place for it.
- **Show a failure.** At least one chart in a profile shows the setup failing or the rule costing money (a stopped
  breakout, a sold winner that kept going, a filter that came late). Charts picked only from winners teach hindsight.
- **Every chart has marks and a note.** Two to six marks, in time order, each a short sentence; a `note` of one line
  saying what to see. All numbers inside chart texts come from placeholders (`{c}`, `{chg}`, `{vx}`,
  `{move:D1,D2}`, `{l@DATE}`), never typed. Use `levels` for a pivot, a stop or an average price, `spans` for a base
  or a pullback, and a ring (`"c"`, `"l"`, `"h"` or a number as the fourth item of a mark) for an entry or a stop.
- **Lessons from the pilot post.** (1) `--fetch` prints, under each mark, the bar's change, its volume against the
  average and whether the close is above or below each moving average: read those lines before claiming "the first
  close under the 50-day average" or "on heavy volume"; the pilot had two such marks wrong. (2) A level that is
  computed (a target at 2R, a stop a set distance under a low) is written as an expression, never typed:
  `"h@2026-11-04 09:30 + 2 * (h@2026-11-04 09:30 - l@2026-11-04 09:30)"`; the same works in text as `{=...}`.
  (3) `{vx}` does not exist on intraday charts. (4) "The day after earnings" and similar event claims in a mark
  need a source for the event date, like any other fact. (5) Weekly charts draw the 9-, 20-, 50- and 200-week
  averages unless `"ma": ["sma10", "sma40"]` is given (the weekly counterparts of the 50- and 200-day lines); a
  rule defined on daily closes is dated from daily bars and only shown on the weekly chart. (6) There is no
  `python3` on this machine; write check scripts in node with the Write tool.
- **Size.** A daily chart reads best with 60 to 140 bars. For a longer story use weekly bars (`"interval": "1wk"`).
  Leave about 15 bars before the first event so the averages have context, and enough bars after the last event to
  show what happened next.
- **Prices in the prose** that come from the bars (an entry price, a drop in percent) are taken from the `--bars`
  listing and cited as "(Yahoo Finance daily bars)". Where a book gives a different price for the same day (old
  quotes, splits), say so. Stock prices are shown as traded at the time.
- **Drawn examples** only when no data exists (a delisted stock, 1907) or to show an idealised shape in the primer.
  The title must contain "Illustration, not real prices". At most one in a profile.
- **Do not copy a chart from a book or a site.** Describe the pattern in words and show it on bars fetched here.
- The other figure kinds stay as before: `tiles`, `timeline`, `flow`, `compare`, `bar`, `hbar`, `line`, `quadrant`.
  Use them for returns by year, the arithmetic of win rate and payoff, a sizing example, a decision flow.

## The three blocks at the end of the fact sheet

**`## Charts`**: one line per price chart: symbol, window, interval, what it shows, and whether it is (a) documented
for the trader (with the source) or (b) a pattern example chosen for the note.

**`## Scorecard`** (profiles only). Six lines, each with the evidence in one or two sentences and a proposed score
from 0 to 10: (1) how well the record is verified, with the A to D grade; (2) length and consistency; (3) risk taken
(10 = low risk of ruin, small drawdowns); (4) scale at which it was earned; (5) repeatability of the process by an
individual; (6) integrity (legal and regulatory history, treatment of investors). Then two lines: the best single
number for the record (for example "about 30% a year net, 1987 to 2000, grade B") or "no checkable record"; and the
method grade from the protocol with one sentence of evidence.

**`## Not verified`**: every claim that could not be confirmed from a primary or reliable source. The same claims
carry "(not verified)" in the post, or are left out.

## Writing rules

- **Public site, living people.** Never write "you" or "your". Nothing personal, no advice, no instruction to buy or
  sell. Third person and general terms: "a swing trader who buys pullbacks in leading stocks could test...", "this
  fits 5-minute opening range breakout strategies". Ideas are observations or hypotheses to test.
- **Record against reputation.** A thin or unverifiable record does not remove a method: describe the method fully,
  give the record its grade (A to D), and say plainly which statements rest on the trader's own account. Reputation
  and common knowledge may be reported, labelled as such. Never present a self-reported return as a checked one.
- **Fairness.** Keep allegation, charge, settlement and conviction apart, with the exact legal status: "the SEC
  alleged", "settled without admitting or denying", "pleaded guilty", "a court found", "the conviction was upheld on
  appeal", "was not charged". Give the person's reply where one exists. No guesses about motive or character.
  Criticism comes from named critics with a source.
- **Legend against record.** For famous quotes, trades and return figures, find where they first appeared. If the
  origin is the person's own later retelling, or a book written by someone else, say so.
- **A layman must be able to follow it.** Define each term the first time, in a few plain words in brackets. Point
  first, then evidence. Short sentences, plain words, one idea per sentence. No hype, no rhetorical questions.
- **Every number has a unit, a date and an inline source link right after the claim:** `([Source, date](https://...))`.
  Say what a return figure measures: net or gross of fees, which fund or account, which period, which benchmark.
- **Rules as rules.** Where the trader states a rule with a number (a 7 to 8% loss limit, risk of 1% of capital, a
  five-to-one target), give the number, the source and one worked example. Where the rule is vague, say that it is
  vague, and give the nearest testable version, marked as an interpretation.
- **Today is 29 November 2026.** Check what changed in 2025 and 2026: roles, returns, lawsuits, deaths.
- **Copyright:** paraphrase. At most one quotation under 15 words per source, in quotation marks, attributed. Do not
  reproduce a book's table, checklist or chart; state the rules in other words.
- **Figures:** valid JSON, kinds and fields exactly as in the README. No Markdown links inside figure fields (use
  `source` and `sourceUrl`). A blank line before and after each figure block. `stack`: at most 8 parts. `bar` and
  `line`: short x labels. Every calculated number in a figure or in the text (expectancy, position size, compounding,
  annualised rates, risk of a losing streak) is recomputed with a script before it goes in.
- **Links to other posts.** Allowed: the published posts listed below, plus the posts your task message names. Any
  other `/blog/...` link breaks the build. The primer of this series is `/blog/trading-styles-primer`: it owns the
  vocabulary and the general evidence (momentum and trend studies, day-trader base rates, opening range breakout
  studies, costs). A profile gives such a number once at most, with the same source, and otherwise links to the primer.

Published posts: `/blog/investor-styles-method`, `/blog/global-macro-primer`, `/blog/stan-druckenmiller`,
`/blog/ray-dalio`, `/blog/value-investing-primer`, `/blog/warren-buffett`, `/blog/peter-lynch`, `/blog/quant-primer`,
`/blog/jim-simons`, `/blog/ken-griffin`, `/blog/hedge-fund-equity-primer`, `/blog/bill-ackman`, `/blog/michael-burry`,
`/blog/options-primer`, `/blog/nvda-options-500-to-1-million`, `/blog/making-room-for-luck`,
`/blog/anatomy-of-a-drop`, `/blog/funds-and-etfs-primer`, `/blog/venture-primer`.

## Validate

From `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app` run, in this order:

```
node scripts/blog/research/trader-styles/chart.js --fetch scripts/blog/posts/2026-11-29-<slug>.md
node scripts/blog/build.js --check --only <slug>
```

The first stores the bars and lists every mark with the bar it sits on: read that list and make sure each sentence
is true of its bar (the date, the direction, the order of events). The second writes nothing and reports only your
post. Fix every problem it lists. A "Notes" line about a link to a post that is not published yet is fine only if
your task message names that post. Do not run the build in any other way.

## Working constraints

- **Searches:** stay within the number in your task message. Web search is one allowance shared by every agent of
  this run and it will run out. Prefer fetching a known URL: the trader's own books, letters and interview
  transcripts, SEC EDGAR and litigation releases, court and Department of Justice documents, contest result pages,
  SSRN, NBER and journal pages for papers, then Reuters, Bloomberg, the Financial Times, the Wall Street Journal,
  Institutional Investor. For SEC fetches use the user agent `research-notes-bot/1.0`. Never put a private email
  address or a person's name in a request header.
- **When WebSearch stops working:** the public search pages (DuckDuckGo, Bing, Brave, Mojeek) now answer curl with a
  bot check; do not try to get round it. Find pages through open interfaces instead: the reference lists of Wikipedia
  articles as leads to primary sources (never cite Wikipedia itself; its search works at
  `https://en.wikipedia.org/w/api.php?action=opensearch&search=WORDS`); papers through
  `https://api.crossref.org/works?rows=5&query=WORDS` and the abstract pages of `ideas.repec.org` (SSRN refuses
  automated access; look for the same paper on NBER, AQR, a university or a journal page); books and old magazines
  through `https://archive.org/advancedsearch.php?q=WORDS&fl[]=identifier&fl[]=title&rows=10&output=json`; legal
  matters through SEC full-text search (`https://efts.sec.gov/LatestSearch/` JSON endpoints), sec.gov litigation
  releases, CourtListener and justice.gov press releases. Queries hold only public names and topics. What cannot be
  confirmed is marked "(not verified)" or left out.
- **Do not start helper agents.**
- **Do not use any browser-pane, Chrome or computer-use tools.** Use WebSearch, WebFetch and `curl --max-time 30`
  only. If a page fails, is paywalled or needs a login, move on to another source; never wait on it.
- **Shell notes:** the machine is Windows. The Bash tool's heredocs eat backslashes, so write files with the Write
  and Edit tools, not shell redirection. System `node` (version 16) works for scripts, the chart helper and the
  build. The Read tool cannot open PDFs here: download with curl into your own new folder under the system temp
  directory and use `pdftotext -layout`.
- **Touch only your two files** (the chart helper adds files under `bars/` by itself). Other agents are writing other
  posts in the same folders at the same time. Do not edit `site.json`, the series file, the build scripts, the chart
  helper, git, the vault or anyone else's post.

## Report back (under 150 words)

Word count and number of figures (price charts counted separately, and how many are documented examples against
pattern examples); the record grade, the method grade and the one-line record; the three claims you are least sure
of; anything a reviewer should check first; how many searches you used.
