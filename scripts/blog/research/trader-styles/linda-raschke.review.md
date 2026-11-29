# Linda Raschke: review, 29 November 2026

Post `posts/2026-11-29-linda-raschke.md`, fact sheet `research/trader-styles/linda-raschke.facts.md`.
Verdict: ready to publish after the corrections below. `chart.js --check ... --refetch`: 5 price figures,
0 problems, all stored bars match a fresh download. `build.js --check --only linda-raschke`: passed (6,771 words,
14 figures; the three notes are the allowed links to planned posts). Web searches used: 3 of 3.

## (a) Recomputed

- **ADX line figure (29 labels, 2 Jun to 11 Jul 1997).** Recomputed ADX (14) with Wilder's smoothing from the
  stored bars file `bars/AXP_1d_1997-03-03_1997-07-25.json` (bars only, from 3 Mar 1997). All 29 values match the
  figure to one decimal: 25.1 on 2 Jun, 30.9 on 16 Jun (first reading above 30), peak 42.0 on 24 Jun, 36.5 on
  1 Jul, 38.3 on 11 Jul. The JSON is valid; the note says "own calculation"; "own calculation" was added to the
  sub line as well. Eaton: 53.7 on 18 Jun, peak 56.0 on 20 Jun ("above 50" is true).
- **5-minute ADX, 25 Nov 2026** (stored bars, both sessions): above 30 from 12:40 (30.06), peak 44.15 at 13:50,
  37.49 at 14:45. First low at or under the 20-bar average after 12:40 is the 14:45 bar (714.95 against 715.14).
  First-hour high 705.05 (10:05 bar); no bar trades above it until 12:05; lowest low of 11:05 to 12:00 is 697.38
  (11:15); stop under the 14:45 low first hit at 15:30 (714.00). Note for later: the morning sell-off also shows
  ADX above 30 from 09:45 to 11:00 (a down move, inflated by the overnight gap); the mark refers to the afternoon.
- **SPY count of failed 20-day lows**, node script on `chart.js --bars SPY 2000-01-03 2026-11-27` (6,767
  sessions). Definition: new 20-day low = low under the lowest low of the 20 sessions before; "failed" = that
  earlier low at least four sessions old and the close back above it; returns from that close to later closes; no
  entry at the old low, no stop, no costs. Result: 74 signals (2.8 a year); next close up 50.0%, mean -0.04%;
  three sessions 52.7%, -0.18%; all days 54.0% and +0.03%, 56.9% and +0.09%; signal-day low broken within six
  sessions in 47 of 74, 12 of them by an opening gap; all new-low days at three sessions 58.0%, +0.33%. All match
  the post except the number of new-low days: 646, not 643 (difference not traced; no percentage changes).
  The dates on the two SPY daily charts qualify under the same script (20 May 2022: old low 385.15 of 12 May,
  six sessions old; 31 Mar 2025: old low 549.68 of 13 Mar; 9 May 2022 is a new low that closed under the old low).
- **R-multiples and sizes.** AXP: entry 76.06, stop 73.69, R 2.37, 843 shares, $64,119, 1.56R to 79.75, 2.93R to
  83.00. ETN: 86.81, 85.74, R 1.07, -0.70R at 86.06; -4.9% to the 10 Jul low; +6.2% to the 16 Jul high. SPY 2022:
  R 4.72, 6.36R at 415.26; Plus One R 8.53. SPY 2025: R 2.92, +5.05R, -1.60R, half and half +1.72R. 5-minute:
  R 7.69, +1.52R. All as in the post.
- **Streaks** (exact recursion, five losses in a row in 200 trades): 71.4%, 45.1%, 28.6%, 0.1%; 92.3% in 1,500
  trades at 70%. **Costs:** break-even 80.0/60.0/50.0/42.9% before and 89.3/67.0/55.8/47.9% after 0.35 point;
  0.45 and 0.10 point; 78%. **1992 figures:** payoff 2.25, expectancy 1.275R, break-even 30.8%. All as in the post.

## (b) Sources fetched

| Source | Supports the post? |
|---|---|
| AIQ Opening Bell, Aug 1997 (PDF on her site) | Yes. Rule box: ADX (14) "initially greater than 30 and rising", pullback to the 20-period exponential average, buy stop above the previous bar's high once price touches the average, stop at the new swing low, trail. AXP "touched the moving average on July 1, rose the next day, and then jumped 7 points"; Eaton pulled back to the average with a high ADX, flat 1 to 8 July, "no reason to be in this trade". She names both as examples; she does not say she traded either. |
| Course manual, archived 2011 | Yes: Holy Grail (ADX above 30, 20-period EMA, a turned-down ADX is acceptable, objective a retest, usually one per time frame, comes late in a trend); the Anti (slow line just turned, fast line pulls back, equal swings; no entry trigger is given); "Prove it or lose it!"; stop to the average entry after an add; same unit size; equity floor; never home with a loss; Taylor appendix; previous hour's opposite extreme as stop on a trend day. |
| lbrgroup.com FAQ, archived Feb 2003 | Yes: stops (5 and 3 S&P points, $500, 2% of working capital in stocks, worded as a recommendation), 66% and 90% for the Short Skirt scalp, Momentum Pinball (3-period RSI of the daily net change), time frames. It also lists her "original concepts": Turtle Soup is not among them. |
| lbrgroup.com book page, archived Jun 2003 | Yes: table of contents and parts. |
| TradingMarkets, 25 Jul 2006 | Yes: Plus One rules (three sessions, close at or under the old low, day-two order, stop under the lower of two lows, partial in two to six bars). |
| MQL5 articles 2717, 2785, 2825 | Yes for 80-20 and Pinball. 2717 says "at least three days" for both Turtle Soup versions and reports the book's warning against mechanical use. |
| archive.org full-text search (snippets only) | The basic Turtle Soup rule says "at least four" sessions in *The TradeHard.com Guide* (1999) and *The Answers* (2001), both M. Gordon Publishing Group. *Street Smarts* itself is not in the library collection. "I don't set price targets" and "profitable nearly every week" confirmed in the 1992 Schwager text. |
| Her biography page | Yes: "ranked 17th out of 4,500 for the best 5-year performance by BarclaysHedge", CTA 1992, fund and CPO 2002, retired 2015, IFTA award 2024. The post presents the ranking as her statement throughout. |
| IFTA 2026 speakers page | Yes (biography repeats her own text). |
| Traders Magazine, 25 Nov 2014 | Yes: "an estimated $145 million" at its height. |
| Active Trader Aug 2000, Feb 2004, Mar 2004; S&C 1993; SFO 2003; CMC transcript; Trading Sardines sample; Macro Ops | Yes for every claim checked (about 30), with two wording corrections below. |
| NFA BASIC, direct fetch (curl and WebFetch) | Not readable: the pages return an empty search form; results load by a browser-only call. One web search found no registration page. Not verified. |
| Web searches: BarclayHedge ranking; regulatory or court matters | Nothing found on either. |
| Primer | Lundström 1.5 percentage points, Barber and others "under 1%", Taiwan 1992 to 2006, same links: agree. M4 is "too vague to test" in the primer: wording aligned. |

## (c) Changes made

Post:
1. Turtle Soup column and its note: "disagree on three or four sessions" changed to four sessions for the basic
   version and three for Plus One, with the source of each; Plus One stop and exit separated from the basic
   version; links to TradingMarkets and the two books added in the text; limits paragraph and Sources updated.
2. New sentence on credit: her old site's list of her own concepts does not include Turtle Soup.
3. SPY count: exact definition added; "an own calculation on one instrument, not a test of her trading or of the
   book's full rule"; 643 changed to 646 (twice).
4. NFA paragraph and record table: now "not verified"; no statement about an absence of actions.
5. Eaton chart: title "her exit" to "the exit"; sub line adds that she commented and did not report a trade; mark
   of 1 July "a few cents above" (it is 21 cents) to "just above ... nears and never quite touches"; mark of
   8 July "Her verdict ... time to leave" to "Her comment ... no reason to stay".
6. Eaton text: says the low never reached the average (closest 13 cents on 2 July), that she gave no entry, that
   -0.7R is worse than the flat result she describes; "stood 6.2% above" to "traded 6.2% above it at the day's high".
7. American Express text: adds that she did not say she traded it and how "previous bar" was read.
8. Holy Grail stop: "under the low of the pullback" to "at the low the pullback has just made" (rule box).
9. The Anti: "Trigger: the move out of the small pause" to "none is spelled out in her manual ...".
10. Orders: "A limit order not filled within two or three minutes becomes a market order" was about closing a
    scalp, not entry: moved to the exit section and reworded. "Nine times in ten" is of all her trades.
11. 2% in stocks: "recommends".
12. SPY 2022 text: caveat that daily bars cannot show whether the low of 20 May preceded the fill.
13. 5-minute chart mark: "her entry" to "the entry she describes".
14. Criticism: "She objected to that on her old site" to what the page says (no connection with courses built on
    her material).
15. Playbook card setup line: "a divergence or a failed test" and "(the failed-test rules are the book's)".
16. Misreading on Turtle Soup: "two to six bars" attributed to the Plus One version.
17. At a glance: M4 "(too vague to test)". ADX line figure sub: "own calculation".

Fact sheet: Turtle Soup entry (sources for four and three sessions, credit), the count (definition, 646), the
order note of 2.5, and two lines under "Not verified".

## (d) Doubts that remain, most serious first

1. **NFA register not read.** Registrations (CTA 1992, CPO 2002, both ended 2015) and any regulatory history rest
   on her own account. A person with a browser can check BASIC in two minutes for "LBR Group", "LBR Asset
   Management" and her name.
2. **Street Smarts not opened.** The four-session wording rests on search snippets of two books from the
   co-author's publisher; the Anti's entry trigger and the book's own exit wording are not confirmed.
3. **The ranking** (17th of about 4,500): her statement only; no year, fund name or list found. Grade C and the
   one-line record ("no checkable record") follow from that.
4. **Schwager chapter**: checked only through search snippets (two phrases); the 70%, $450 and $200 figures and
   the 1987 account were read by the author from a scan.
5. **Intraday order on the daily SPY charts** (10 May and 20 May 2022, 31 Mar 2025) cannot be known from daily
   bars; the text and notes say so.
6. **Length**: 6,771 words against a target of 5,000 to 6,500, after about 320 words of added caveats.
7. **The 5-minute chart of 25 November 2026** matched a fresh download today. Yahoo keeps 5-minute bars for about
   60 days, so it cannot be refetched after January 2027; the stored file
   `bars/SPY_5m_2026-11-24_2026-11-25.json` is then the only copy.
8. The 646 against 643 new-low days was not traced to a cause.
