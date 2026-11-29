# Reviewer brief: check one post of the Trader styles series before it is published

You are the independent check on ONE post that another agent researched and wrote. It will be published on a public
site right after your review, without another full read. Assume it contains errors.

Read, in this order (all under `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app\scripts\blog\`):

1. `research/investor-styles/REVIEW.md`: the checks and working rules. **All of it applies**, with these changes: the
   author's rules are in `research/trader-styles/BRIEF.md` (read it next); the fact sheet is
   `research/trader-styles/<slug>.facts.md`; your review file is `research/trader-styles/<slug>.review.md`.
2. `research/trader-styles/BRIEF.md`, then the post `posts/2026-11-29-<slug>.md` in full, then its fact sheet.
   `research/trader-styles/PROTOCOL.md` holds the question set and the evidence shelf; consult it where needed.

## Added checks for a trading review

**A. Every price chart against its bars.** From `C:\Users\gurip\OneDrive\Documents\workspace\tapereader-app` run

```
node scripts/blog/research/trader-styles/chart.js --check scripts/blog/posts/2026-11-29-<slug>.md --refetch
```

It lists each price figure with every mark resolved and the open, high, low and close of the bar the mark sits on,
the levels and spans, and whether the stored bars match a fresh download. For each chart confirm: the mark's
sentence is true of that bar (date, direction, "closes above", "on high volume", "under the 50-day average"; use
`chart.js --bars SYMBOL FROM TO` to see the averages and volume ratio); the marks are in time order and tell the
story the surrounding text tells; the dates agree with the dated events in the prose and in the cited source; a
level called a pivot, a stop or a low really is that bar's high or low; the title, sub line and note describe what
the bars show; the symbol is the right company for that period. Fix what is wrong by changing the spec (dates,
texts), never by typing numbers.

**B. What each example is.** Each chart is either documented for the trader (the source is cited and says so) or
labelled as a pattern example chosen for the note. Fetch the source for at least two "documented" charts. Relabel
any chart that claims more than its source supports. The profile shows at least one failure of the setup or cost of
a rule. A drawn chart says "Illustration, not real prices" in its title, and there is at most one in a profile.

**C. The arithmetic of the method.** Recompute every expectancy, payoff ratio, position size from a stop, risk of a
losing streak, compounding and drawdown-recovery figure. Check that R is defined once and used the same way.

**D. Rules as stated.** For the five rules that carry the method (entry trigger, stop, size, add, exit), confirm
each against its cited source, and that "(stated by the trader)" and "(inferred)" on the playbook card are right.
Self-reported returns are not presented as verified ones; contest results, audits and regulatory filings are named
as what they are; the record grade and the method grade match the evidence given.

**E. Evidence for the method.** Each study cited says what the post claims (sample, period, headline number). The
primer `posts/2026-11-29-trading-styles-primer.md` owns the general numbers: a profile's version must agree with it.

**F. Legal wording** for Cohen, Soros, Thorp, Bruton, Minervini and anyone living: allegation, charge, plea,
settlement, finding and conviction are exact and current as of November 2026, with the primary document fetched.

Search allowance: at most 3 web searches. The shared allowance may be gone, and the curl search pages named in the
investor brief now answer with a bot check: use the open interfaces listed in `research/trader-styles/BRIEF.md`
("When WebSearch stops working") instead. Fetching known addresses is not limited.

## Report back (under 150 words)

Verdict: "ready to publish" or "not ready" with the reason. Number of corrections, the three most important ones,
which charts you changed, and the doubts that remain.
