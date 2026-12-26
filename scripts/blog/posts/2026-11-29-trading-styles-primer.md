---
title: "Trading styles primer: setups, stops, size and what the evidence says"
date: 2026-11-29
tags: [research, primer, trader-styles, momentum, technical]
summary: A trading method is a short list of rules for entry, stop, size and exit, its result is set by how often it wins and how large the wins are against the losses, and the published evidence supports a few broad families (momentum, trend, collecting option premium) far better than any single chart pattern or the average day trader.
series: trader-styles
short: Trading styles primer
vault: Studies/35 Trader Styles/10 Primers/Trading Styles — Primer
---

A trading method is a short list of rules: what to look for on a chart, where to buy, where to sell if wrong, how much to buy, and when to take the gain. This primer explains those rules from zero, with real charts and worked numbers. It is the background for ten trading reviews: [Jesse Livermore](/research/jesse-livermore), [William O'Neil](/research/william-oneil), [Mark Minervini](/research/mark-minervini), [Paul Tudor Jones](/research/paul-tudor-jones), [Linda Raschke](/research/linda-raschke), [Steve Cohen](/research/steve-cohen), [George Soros](/research/george-soros), [Ed Thorp](/research/ed-thorp), [Mark Spitznagel](/research/mark-spitznagel) and [Karen Bruton](/research/karen-bruton). The one thing worth taking: the entry matters less than three numbers, which are how often a method wins, how large the average win is against the average loss, and how much is risked each time.

Every chart below is an example chosen for this primer. None is a recommendation, and none is a trade by any trader in the series. The examples were picked after the fact to show a term clearly, and three of them were picked because the rule failed. This is a study, not advice.

## Part 1: The vocabulary

### Bars, trend and the four averages

A **bar** (or candle) shows one period of trading: the first price (open), the highest, the lowest and the last (close). On the charts here a white bar closed above its open and a black bar closed below it. The columns underneath are **volume**, the number of shares traded.

A **trend** is the direction of a series of bars. In an **uptrend** each rally tops above the last one and each dip ends above the last one. A **downtrend** is the reverse.

A **moving average** is the mean of the last N closes, redrawn every day. It smooths the bars into a line. A **simple** average (SMA) weights all N closes equally. An **exponential** average (EMA) gives the most recent closes more weight, so it turns sooner. Every daily chart in this series draws the same four lines. Their uses below are trading convention, not test results.

| Line | What traders use it for |
|---|---|
| 9-day EMA | The pace of the current swing. A strong move rides above it. |
| 20-day EMA | About one month of trading. Dips in a strong trend often end near it. |
| 50-day SMA | The trend of the last ten weeks. A close under it is a common warning. |
| 200-day SMA | The long-term trend, about ten months. The usual line for a market filter. |

In a healthy uptrend the price is above all four lines and the lines are stacked in order: 9 above 20 above 50 above 200. The order breaks from the fastest line down, which is how a chart shows a trend ageing.

```figure
{ "kind": "price", "title": "An uptrend, and the order in which it broke", "sub": "Microsoft, October 2021 to April 2022, daily bars. An example chosen for this primer, not a recommendation.",
  "symbol": "MSFT", "name": "Microsoft", "from": "2021-10-01", "to": "2022-04-29",
  "marks": [
    ["2021-11-16", "note", "Close {c}: above all four averages, and the averages are stacked in order."],
    ["2021-11-26", "note", "The first close under the 20-day average after that: {chg}."],
    ["2022-01-04", "sell", "{chg}: the close falls under the 50-day average for the second time (the first was three closes in the middle of December) and stays under it until the middle of March.", "c"],
    ["2022-01-25", "sell", "First close under the 200-day average, {c}."],
    ["2022-03-15", "note", "The 50-day average crosses under the 200-day average."]
  ],
  "note": "From the close of 16 November 2021 to the close of 15 March 2022 the share lost {size:2021-11-16,2022-03-15}. The 20-day line gave the first warning, the 200-day line the last." }
```

The faster lines warn early and often wrongly. The slow lines warn late and are wrong less often. Every method in the profiles picks a point on that trade-off.

### Time frames

The same share has a different trend on each chart. Most methods read two or three charts in a fixed order: a slow one for context, a faster one for the setup, the fastest for the order itself.

```figure
{ "kind": "flow", "title": "Three charts, three jobs", "dir": "h",
  "steps": [
    ["Weekly", "One bar a week. Is the long trend up, down or flat? Where are the old highs?"],
    ["Daily", "One bar a day. Is there a setup: a base, a pullback, a gap? Where are the averages?"],
    ["Intraday", "5-minute bars. The entry, the stop and the exit of a day trade, or the fine timing of a swing entry."]
  ],
  "note": "A day trader holds for minutes to hours and is flat at the close. A swing trader holds for days to weeks. A position trader or investor holds for months to years. Each reads the slower charts for context and acts on a faster one." }
```

### A base, the pivot and a breakout

A **base** is a stretch of weeks in which a share that has risen moves sideways. Sellers who wanted out are served, and the price stops making new lows. The **pivot** is the price that marks the top of the base, usually its last high. A **breakout** is the day the price trades and closes above the pivot.

Two more things are read on a breakout day:

- **Volume above average.** The volume panel carries a line: the average of the last 50 days. A breakout on 1.5 times that average or more is read as a sign that large buyers took part, and one on thin volume is distrusted. The threshold is convention.
- **Relative strength.** The share's price divided by the index. If that line rises, the share is beating the market. It says nothing about direction: a share that falls less than the index also has a rising line.

```figure
{ "kind": "price", "title": "A base, the pivot and a breakout on volume", "sub": "Nvidia, August 2023 to February 2024, daily bars, prices as traded before the 2024 split. An example of the pattern, not a recommendation.",
  "symbol": "NVDA", "name": "Nvidia", "from": "2023-08-01", "to": "2024-02-09", "compare": "^GSPC", "compareName": "the S&P 500",
  "marks": [
    ["2023-08-24", "note", "High {h} the day after earnings, then a close near the low. The base starts here.", "h"],
    ["2023-10-31", "note", "The low of the base, {l}.", "l"],
    ["2023-11-20", "note", "High {h}, at the level of the August high. This becomes the pivot.", "h"],
    ["2024-01-08", "buy", "Breakout: {chg} on {vx} the average volume, close {c}.", "c"],
    ["2024-01-19", "note", "{bars:2024-01-08,2024-01-19} sessions later: {move:2024-01-08,2024-01-19} from the breakout close."]
  ],
  "levels": [
    ["h@2023-11-20", "Pivot, {h@2023-11-20}", "2023-08-24", "2024-01-08"],
    ["l@2024-01-08", "First stop: low of the breakout day, {l@2024-01-08}", "2024-01-08", "2024-02-09"]
  ],
  "spans": [["2023-08-24", "2024-01-05", "the base, 19 weeks"]],
  "note": "The lower panel is relative strength: the share divided by the index. It fell and recovered inside the base, and made a new high the day after the breakout." }
```

The base was 22.0% deep from its top at $502.66 to its low at $392.30, and the breakout day closed at $522.53 on 1.6 times average volume (Yahoo Finance daily bars). Bases and the pivot are the core of the [William O'Neil](/research/william-oneil) and [Mark Minervini](/research/mark-minervini) profiles.

### A pullback

A **pullback** is a short fall inside an uptrend. A pullback buyer waits for the price to come back to a rising average, then buys when it turns up again. The risk is small because the stop sits just under the low of the dip.

```figure
{ "kind": "price", "title": "A pullback to the 20-day average", "sub": "Apple, October 2019 to February 2020, daily bars, prices as traded before the 2020 split. An example of the pattern, not a recommendation.",
  "symbol": "AAPL", "name": "Apple", "from": "2019-10-01", "to": "2020-02-14",
  "marks": [
    ["2019-12-03", "note", "A gap down and a low of {l}, under the 20-day average, which had been rising for weeks. Close {c}, also under it.", "l"],
    ["2019-12-04", "buy", "The open, {o}, is above the high of the day before: the trigger.", "o"],
    ["2020-01-27", "note", "A second dip under the 20-day average, low {l}. The close is back above it."],
    ["2020-01-31", "sell", "First close under the 20-day average since the entry: {chg}, close {c}.", "c"]
  ],
  "levels": [["l@2019-12-03", "Stop under the low of the dip, {l@2019-12-03}", "2019-12-03", "2020-01-31"]],
  "note": "From the close of the entry day to the close of the exit day: {move:2019-12-04,2020-01-31}. Charts like this one are easy to find afterwards. On the next two the stop is hit." }
```

### A failed breakout

Many breakouts fail. The price clears the pivot, attracts buyers, and falls back into the base. This is the ordinary losing trade of every breakout method, and the reason the stop exists.

```figure
{ "kind": "price", "title": "A breakout that failed", "sub": "Amazon, April to September 2021, daily bars, prices as traded before the 2022 split. An example of the pattern failing.",
  "symbol": "AMZN", "name": "Amazon", "from": "2021-04-01", "to": "2021-09-10",
  "marks": [
    ["2021-04-30", "note", "High {h} the day after earnings: the top of the base.", "h"],
    ["2021-07-06", "buy", "Breakout: {chg} on {vx} the average volume, close {c}.", "c"],
    ["2021-07-13", "note", "The high, {h}. The close is where the breakout day closed: no progress in five sessions."],
    ["2021-07-19", "sell", "Low {l}: the stop under the breakout day's low is hit.", "l"],
    ["2021-07-30", "sell", "The day after earnings: {chg} on {vx} the average volume, close {c}, back inside the base."]
  ],
  "levels": [
    ["h@2021-04-30", "Pivot, {h@2021-04-30}", "2021-04-30", "2021-07-30"],
    ["l@2021-07-06", "Stop: low of the breakout day, {l@2021-07-06}", "2021-07-06", "2021-07-30"]
  ],
  "spans": [["2021-04-30", "2021-07-02", "the base"]],
  "note": "The breakout had every textbook feature: a nine-week base, a close above the pivot, volume near twice the average. It lost the planned amount in nine sessions." }
```

### An earnings gap

A **gap** is an open far from the previous close, with no trading in between. Companies report results after the close or before the open, so the reaction arrives as a gap. A large **earnings gap** up on heavy volume is a setup of its own, because shares have tended to keep moving in the direction of an earnings surprise for weeks afterwards (see the evidence in Part 3).

```figure
{ "kind": "price", "title": "An earnings gap, a shake-out and the drift", "sub": "Meta Platforms, December 2022 to May 2023, daily bars. An example of the pattern, not a recommendation.",
  "symbol": "META", "name": "Meta Platforms", "from": "2022-12-15", "to": "2023-05-31",
  "marks": [
    ["2023-02-01", "note", "The close before the report, {c}."],
    ["2023-02-02", "buy", "The gap: open {o}, close {c}, {chg} on {vx} the average volume.", "c"],
    ["2023-02-09", "sell", "Low {l}: under the low of the gap day. A stop placed there is hit.", "l"],
    ["2023-02-24", "note", "The low of the dip, {l}."],
    ["2023-04-26", "note", "The last close before the next report: {c}, {move:2023-02-02,2023-04-26} from the gap day's close."]
  ],
  "levels": [["l@2023-02-02", "Low of the gap day, {l@2023-02-02}", "2023-02-02", "2023-03-31"]],
  "note": "The drift was real, and a buyer at the gap day's close with the usual stop under that day's low was still stopped out five sessions later. Direction and stop placement are separate problems." }
```

### The stop and R

A **stop** (stop-loss order) is an order to sell if the price falls to a set level. It is placed where the reason for the trade would be wrong: under the low of the breakout day, under the dip, under the opening range. Some traders use a fixed percent under the entry instead; the [William O'Neil](/research/william-oneil) profile covers the best-known one.

> [!define] R, the unit of the whole series
> - **R** is the amount lost if the stop is hit: entry price minus stop price, times the number of shares. It is fixed before the trade.
> - Every result is then written as a multiple of R. A trade that risked $500 and made $1,000 is **+2R**. One that hit its stop is **−1R**.
> - R makes trades of different size and price comparable. The idea and the name come from Van Tharp ([Van Tharp Institute](https://vantharp.com/tharp-think-trading-concepts/)).

A stop is not a guarantee. It becomes an order to sell at the market, so a gap fills it at the open, wherever that is. In the Amazon example the stop was $3,529.00. Had the trade survived to the earnings gap of 30 July 2021, which opened at $3,347.95, the loss would have been 2.2R, not 1R (Yahoo Finance daily bars; calculated here).

### Position size comes from the stop

The trader fixes the risk per trade as a share of the account, often 0.5% to 1%. The number of shares then follows from the distance to the stop:

**shares = money at risk ÷ (entry price − stop price)**

```figure
{ "kind": "compare", "title": "The same $1,000 at risk, two very different positions",
  "sub": "Account of $100,000, risk of 1% per trade, using the entries and stops of two charts in this primer",
  "cols": [
    { "title": "Swing trade, wide stop", "tag": "Nvidia breakout, 8 January 2024",
      "items": ["Entry $522.53, stop $494.79", "Risk per share $27.74, which is 5.3% of the price", "$1,000 ÷ $27.74 = 36 shares", "Position $18,811, or 19% of the account", "If the stop is hit: −$999, which is −1R"] },
    { "title": "Day trade, tight stop", "tag": "Microsoft opening range, 4 November 2026",
      "items": ["Entry $548.00, stop $542.34", "Risk per share $5.66, which is 1.0% of the price", "$1,000 ÷ $5.66 = 176 shares", "Position $96,448, or 96% of the account", "If the stop is hit: −$996, which is −1R"] }
  ],
  "note": "Calculated here. A tight stop means a large position. The planned loss is the same, but a gap through the stop costs five times as much in the second position as in the first, per percent of gap. This is one reason day traders close everything before the end of the session." }
```

Sizing from the stop is the practice the profiles keep returning to. It is also what "risk 1%" means: not 1% of the account invested, but 1% of the account lost if the stop is hit.

### The opening range breakout

The **opening range** is the high and low of the first minutes of the session, here the first 5-minute bar. An **opening range breakout** buys when the price trades above that high (or sells short below that low) and puts the stop at the other end of the range. The range is R. Targets are set at multiples of it.

```figure
{ "kind": "price", "title": "An opening range breakout on a 5-minute chart", "sub": "Microsoft, 4 November 2026, 5-minute bars with the 9- and 20-bar averages and VWAP. An example chosen for this primer.",
  "symbol": "MSFT", "name": "Microsoft", "from": "2026-11-04", "to": "2026-11-04", "interval": "5m",
  "marks": [
    ["2026-11-04 09:30", "note", "The opening range: high {h}, low {l}. The bar closes above its open."],
    ["2026-11-04 09:35", "buy", "Price trades through the range high: the entry. High of this bar {h}."],
    ["2026-11-04 09:55", "note", "1R is reached: high {h}."],
    ["2026-11-04 15:20", "note", "The high of the day, {h}: just under the 2R level."],
    ["2026-11-04 15:55", "sell", "The last bar closes at {c}."]
  ],
  "levels": [
    ["h@2026-11-04 09:30", "Entry: range high, {h@2026-11-04 09:30}", "2026-11-04 09:30", "2026-11-04 15:55"],
    ["l@2026-11-04 09:30", "Stop: range low, {l@2026-11-04 09:30}", "2026-11-04 09:30", "2026-11-04 15:55"],
    ["h@2026-11-04 09:30 + 1 * (h@2026-11-04 09:30 - l@2026-11-04 09:30)", "Target at 1R, {=h@2026-11-04 09:30 + 1 * (h@2026-11-04 09:30 - l@2026-11-04 09:30)}", "2026-11-04 09:35", "2026-11-04 15:55"],
    ["h@2026-11-04 09:30 + 2 * (h@2026-11-04 09:30 - l@2026-11-04 09:30)", "Target at 2R, {=h@2026-11-04 09:30 + 2 * (h@2026-11-04 09:30 - l@2026-11-04 09:30)}", "2026-11-04 09:35", "2026-11-04 15:55"]
  ],
  "note": "R is the height of the range, {=h@2026-11-04 09:30 - l@2026-11-04 09:30}. The 1R target was reached inside the first half hour. The 2R target was missed by {=h@2026-11-04 09:30 + 2 * (h@2026-11-04 09:30 - l@2026-11-04 09:30) - h@2026-11-04 15:20}, and the trade ended the day at +1.4R (the last close less the entry, divided by R). VWAP is the average price of the day weighted by volume." }
```

The daily chart of the same share shows what the 5-minute chart cannot.

```figure
{ "kind": "price", "title": "The same day on the daily chart", "sub": "Microsoft, August to November 2026, daily bars. An example chosen for this primer.",
  "symbol": "MSFT", "name": "Microsoft", "from": "2026-08-17", "to": "2026-11-27",
  "marks": [
    ["2026-10-13", "note", "The earlier high, {h}.", "h"],
    ["2026-11-04", "buy", "The day of the 5-minute chart: open {o}, close {c}, {chg} on {vx} the average volume. A new high."],
    ["2026-11-05", "sell", "The next day: {chg}."],
    ["2026-11-20", "sell", "Close {c}: {move:2026-11-04,2026-11-20} from the close of 4 November, and under the 50-day average."]
  ],
  "levels": [["h@2026-10-13", "Earlier high, {h@2026-10-13}", "2026-10-13", "2026-11-27"]],
  "note": "A gap to a new high on twice the usual volume is the kind of day on which opening range trades are taken. As a daily breakout it was back under the earlier high the next day. The day trade and the swing trade on the same bar had opposite results." }
```

Sixteen days later the same rule on the same share gave the opposite lesson.

```figure
{ "kind": "price", "title": "The same rule: up 2.7R, then back through the stop", "sub": "Microsoft, 20 November 2026, 5-minute bars. An example of a winning trade turning into a losing one.",
  "symbol": "MSFT", "name": "Microsoft", "from": "2026-11-20", "to": "2026-11-20", "interval": "5m",
  "marks": [
    ["2026-11-20 09:30", "note", "The opening range: high {h}, low {l}."],
    ["2026-11-20 09:35", "buy", "Entry through the range high. The same bar reaches 1R: high {h}."],
    ["2026-11-20 09:50", "note", "2R is reached: high {h}."],
    ["2026-11-20 10:00", "note", "The high of the day, {h}. The 3R level is not reached."],
    ["2026-11-20 11:30", "sell", "Low {l}: back through the range low. A stop left there is hit."],
    ["2026-11-20 15:55", "note", "The last bar closes at {c}."]
  ],
  "levels": [
    ["h@2026-11-20 09:30", "Entry: range high, {h@2026-11-20 09:30}", "2026-11-20 09:30", "2026-11-20 15:55"],
    ["l@2026-11-20 09:30", "Stop: range low, {l@2026-11-20 09:30}", "2026-11-20 09:30", "2026-11-20 15:55"],
    ["h@2026-11-20 09:30 + 1 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)", "1R, {=h@2026-11-20 09:30 + 1 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)}", "2026-11-20 09:35", "2026-11-20 15:55"],
    ["h@2026-11-20 09:30 + 2 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)", "2R, {=h@2026-11-20 09:30 + 2 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)}", "2026-11-20 09:35", "2026-11-20 15:55"],
    ["h@2026-11-20 09:30 + 3 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)", "3R, {=h@2026-11-20 09:30 + 3 * (h@2026-11-20 09:30 - l@2026-11-20 09:30)}", "2026-11-20 09:35", "2026-11-20 15:55"]
  ],
  "note": "R was {=h@2026-11-20 09:30 - l@2026-11-20 09:30}. The high of the day was 2.7R above the entry. A plan that sold at 2R made 2R. A plan that held for 3R, or for the close, lost 1R. On the daily chart the share had closed under its 9-, 20- and 50-day averages the day before." }
```

Two days prove nothing about the method. They show what the exit rule decides, which is the subject of the next two sections. Day traders look for such trades in **stocks in play**: shares that open on far heavier volume than usual, mostly after news. Volume measured against the share's own normal volume for that time of day is called **relative volume**. The published tests are in Part 3.

### Adding: pyramiding against averaging down

**Pyramiding** is adding to a position that is already in profit, in smaller pieces, and moving the stop up. **Averaging down** is adding to a position that is losing, to lower the average cost. They look alike and are opposites.

```figure
{ "kind": "compare", "title": "Adding to a winner against adding to a loser",
  "sub": "Both start with 100 shares at $50 and a stop at $48, so R is $200",
  "cols": [
    { "title": "Pyramiding", "tag": "Add on strength",
      "items": ["The price reaches $54. Buy 50 more. Move the stop for all 150 shares to $51", "Average cost is now $51.33", "Stopped at $51: −$50, which is −0.25R", "Sold at $60: +$1,300, which is +6.5R (5.0R without the add)", "The worst case got smaller as the position got larger"] },
    { "title": "Averaging down", "tag": "Add on weakness",
      "items": ["The price reaches $48, the stop. Buy 100 more instead of selling", "Average cost is now $49", "Back to $50: +$200, which is +1R", "Down to $46: −$600, which is −3R. Down to $44: −5R", "The plan said −1R. There is no longer a stop"] }
  ],
  "note": "Calculated here. Averaging down wins small and often, and loses large and seldom. A rule against it is among the best-known sayings of several traders in the series; the profiles give the wording and the sources." }
```

### Getting out: targets, partial exits and trailing stops

There are four ways to end a winning trade.

- **A target.** Sell everything at a set multiple of R.
- **A partial exit.** Sell part at a first target and hold the rest for more.
- **A trailing stop.** No target. Move the stop up behind the price, for example under a moving average, and let the market end the trade.
- **A time stop.** Sell if the trade has not worked after a set time: the same day for a day trade, a week or two for a breakout. The Amazon breakout made no progress in five sessions. A time stop would have ended it near break-even before the price stop was hit.

**The arithmetic of partial exits.** The example has 100 trades. Forty go straight to the stop. Sixty reach +1R. Of those sixty, a share *q* goes on to +2R and the rest fall back to the stop. Three plans:

```figure
{ "kind": "bar", "title": "One target, two targets or a split: profit per trade", "sub": "Average result per trade in R over 100 trades, by how many of the trades that reach +1R go on to +2R",
  "unit": "R", "dp": 2, "labels": "all",
  "x": ["1 in 2", "2 in 3", "4 in 5"],
  "series": [
    { "name": "Sell all at 1R", "values": [0.20, 0.20, 0.20] },
    { "name": "Half at 1R, half at 2R", "values": [0.05, 0.20, 0.32] },
    { "name": "Sell all at 2R", "values": [-0.10, 0.20, 0.44] }
  ],
  "note": "Calculated here. The stop stays at −1R throughout. Selling half at each target always lands midway between the two single-target plans. It can never beat the better one. What it buys is a smoother run of results." }
```

Holding from +1R for +2R with the stop unchanged puts 2R at risk (the open gain and the original risk) to make 1R more. It pays only if more than two in three of those trades get there. If the stop is moved to the entry price after +1R, the break-even falls to one in two, but more trades are then stopped at zero on a normal dip.

The split also changes the two numbers a trader watches. Selling all at 2R gives an average win of 2R on fewer wins. Selling half at each gives an average win of 1.5R, plus a group of trades that made 0.5R on the first half, lost 0.5R on the second and ended at zero. The choice is an empirical one: it depends on *q*, which only a trade log can supply.

On the two Microsoft days above, a plan to sell all at 2R made 1.4R (at the close, since 2R was never reached) and 2R. Holding to the close with the stop at the range low made 1.4R and −1R (calculated here from the 5-minute bars).

**A trailing stop** on the Nvidia breakout shows the price of patience.

```figure
{ "kind": "price", "title": "Two trailing exits on one trade", "sub": "Nvidia, December 2023 to June 2024, daily bars, prices as traded before the split. An example chosen for this primer.",
  "symbol": "NVDA", "name": "Nvidia", "from": "2023-12-15", "to": "2024-06-07",
  "marks": [
    ["2024-01-08", "buy", "Entry at the close of the breakout day, {c}.", "c"],
    ["2024-03-08", "note", "The high, {h}, and a reversal: {chg} on {vx} the average volume.", "h"],
    ["2024-04-04", "sell", "First close under the 20-day average since the entry: {c}.", "c"],
    ["2024-04-19", "sell", "First close under the 50-day average: {chg}, close {c}.", "c"],
    ["2024-05-23", "note", "A new closing high after earnings, {c}."]
  ],
  "levels": [["l@2024-01-08", "First stop, {l@2024-01-08}", "2024-01-08", "2024-02-09"]],
  "note": "With R at {=c@2024-01-08 - l@2024-01-08} (the entry close less the low of that day), the trade stood at +16.3R at its high. The exit under the 20-day average kept 12.1R. The exit under the 50-day average kept 8.6R and gave back 22% from the high. Both were out before the next leg up." }
```

A trailing stop never sells the high. The slower the line, the more is given back at the end, and the fewer times the trade is ended by a dip that did not matter.

### The market filter

Most shares move with the market. A **market filter** is a rule that switches a method to smaller size, or off, when the index itself is weak. The best known is the 200-day average: hold when the S&P 500 closes above it, step aside when it closes below. The rule is older than any trader in this series and has no single author. Among them it is tied most often to [Paul Tudor Jones](/research/paul-tudor-jones), and his profile takes up the source.

Where it helped: the bear market of 2007 to 2009.

```figure
{ "kind": "price", "title": "The filter that worked: 2007 to 2009", "sub": "S&P 500, weekly bars with the 40-week average, the weekly chart's version of the 200-day average",
  "symbol": "^GSPC", "name": "S&P 500", "from": "2007-06-01", "to": "2009-12-31", "interval": "1wk", "ma": ["sma40"],
  "marks": [
    ["2007-10-09", "note", "The week of the record close. The week ends at {c}."],
    ["2007-12-27", "sell", "The daily close falls under the 200-day average and stays there. The week ends at {c}.", "c"],
    ["2008-10-10", "sell", "{chg} in one week."],
    ["2009-03-06", "note", "The low of the bear market, {l}, is set this week.", "l"],
    ["2009-06-01", "buy", "The daily close is back above the 200-day average. The week ends at {c}.", "c"]
  ],
  "note": "Between the two weekly closes marked as exit and return the index lost {size:2007-12-27,2009-06-01}. On daily closes the exit was at 1,476.27 on 27 December 2007 and the return at 942.87 on 1 June 2009, which is 36.1% lower. The lowest close in between was 54.2% under the exit." }
```

Where it cost money: 2015 and 2016.

```figure
{ "kind": "price", "title": "The filter that whipsawed: 2015 to 2016", "sub": "S&P 500, June 2015 to April 2016, daily bars. The lightest line is the 200-day average.",
  "symbol": "^GSPC", "name": "S&P 500", "from": "2015-06-01", "to": "2016-04-29",
  "marks": [
    ["2015-08-20", "sell", "Close {c}, under the 200-day average: out."],
    ["2015-08-25", "note", "Three sessions later the close is {c}. The exit avoided this."],
    ["2015-10-23", "buy", "Back above at {c}: bought back higher than the exit."],
    ["2015-12-31", "sell", "The eighth exit since July, at {c}."],
    ["2016-02-11", "note", "The low close of the fall, {c}."],
    ["2016-03-11", "buy", "Back above at {c}: the only one of the eight bought back lower."]
  ],
  "note": "A whipsaw is an exit that is reversed at a worse price. Over 2015 and 2016 the rule gave ten exits, and nine were bought back higher. From the last close of 2014 to the last close of 2016 the index rose 8.7% on price alone; the rule lost 2.5% (calculated for this primer from daily closes, without dividends, interest or costs)." }
```

The long count gives the base rate. It covers the daily closes of the S&P 500 from 3 January 1950 to 27 November 2026. An exit is the first close under the 200-day simple average after a close above it. A return is the first close back above it. There were 226 completed exits and returns, and a 227th exit, on 17 November 2026, was still open at the end. In 203 of the 226 the close on the day of return was higher than the close on the day of exit; in the other 23 it was lower (calculated for this primer from Yahoo Finance daily closes; both trades at the closing price of the signal day; price index without dividends, no interest on cash, no costs).

```figure
{ "kind": "tiles", "title": "The 200-day rule on the S&P 500, 1950 to November 2026",
  "tiles": [
    ["226", "completed exits and returns", "one about every four months"],
    ["203", "bought back higher", "the exit cost money nine times in ten"],
    ["−28%", "worst fall for the rule", "against −57% for holding the index, on closes"],
    ["7.5%", "a year for the rule", "against 8.2% for holding, price only"]
  ],
  "note": "Calculated for this primer from 19,349 daily closes, 3 January 1950 to 27 November 2026: sell at the first close under the 200-day simple average, buy at the first close above it, both at that day's close. No dividends, no interest on cash (which would favour the rule), no costs or taxes (which would count against it). Out of the market 28% of days. The exit of 17 November 2026 is not among the 226 because it had no return yet.",
  "source": "Yahoo Finance daily closes for the S&P 500; arithmetic for this primer", "sourceUrl": "https://finance.yahoo.com/quote/%5EGSPC/history" }
```

So the filter is insurance, not a source of return. It loses a little, often. It pays in the rare long decline, and those declines are when a swing trader of leading shares gives back the most. On 17 November 2026 the index closed under the line again; that exit was still open on the last bar used here.

### Long, short and options

To be **long** is to own a share and gain when it rises. To **sell short** is to borrow a share, sell it, and buy it back later, gaining when it falls. The loss on a long is capped at the price paid. The loss on a short has no cap, borrowed shares carry a fee, and the long-run drift of the market is up. Short setups are often the long setups turned upside down. The [hedge fund primer](/research/hedge-fund-equity-primer) covers the mechanics.

An **option** is a contract that gives the right to buy (a call) or sell (a put) at a fixed price until a fixed date. The buyer pays a price called the premium and can lose no more than that. The seller collects the premium and carries the risk. The [options primer](/research/options-primer) explains pricing, and one [worked case](/research/nvda-options-500-to-1-million) shows the leverage.

Two profiles are about options from opposite sides. [Karen Bruton](/research/karen-bruton) sold them and collected premium month after month. [Mark Spitznagel](/research/mark-spitznagel) buys far-out puts as crash insurance and pays premium month after month. Part 3 has the evidence on both.

## Part 2: The arithmetic every profile uses

### Expectancy

**Expectancy** is the average result per trade, in R:

**expectancy = win rate × average win − loss rate × average loss**

With losses held to 1R, the table gives the expectancy for each pair of win rate and **payoff ratio** (average win divided by average loss).

| Win rate | Payoff 0.5 | 1 | 1.5 | 2 | 3 |
|---|---|---|---|---|---|
| 30% | −0.55R | −0.40R | −0.25R | −0.10R | +0.20R |
| 40% | −0.40R | −0.20R | 0.00R | +0.20R | +0.60R |
| 50% | −0.25R | 0.00R | +0.25R | +0.50R | +1.00R |
| 60% | −0.10R | +0.20R | +0.50R | +0.80R | +1.40R |
| 70% | +0.05R | +0.40R | +0.75R | +1.10R | +1.80R |

Calculated here. The break-even win rate is 1 ÷ (1 + payoff): 67% at a payoff of 0.5, 50% at 1, 33% at 2, 25% at 3.

**Why 40% can pay and 70% can lose.** A breakout trader wins 40% of the time, with an average win of 2.5R and losses of 1R: 0.40 × 2.5 − 0.60 × 1 = +0.40R per trade, or +40R per hundred trades. A trader who takes quick profits wins 70% of the time, with an average win of 0.5R, but lets some losers run so that the average loss is 1.3R: 0.70 × 0.5 − 0.30 × 1.3 = −0.04R per trade. The second trader is right most days and loses money. Win rate alone says nothing.

### Losing streaks

A method that wins 40% of the time loses 60% of the time, and losses cluster by chance alone. The chance that the next N trades all lose is the loss rate to the power N. At a 40% win rate that is 7.8% for five in a row and 0.6% for ten. The more useful number is the chance of meeting such a run somewhere in a year of trading.

```figure
{ "kind": "bar", "title": "The chance of a long losing run somewhere in 250 trades", "sub": "Percent, by win rate, if each trade is independent of the last",
  "unit": "%", "dp": 1, "labels": "all",
  "x": ["30%", "40%", "50%", "60%", "70%"],
  "series": [
    { "name": "8 or more losses in a row", "values": [99.4, 82.5, 38.4, 9.2, 1.1] },
    { "name": "10 or more in a row", "values": [89.7, 45.2, 11.2, 1.5, 0.1] }
  ],
  "note": "Calculated here by exact recursion. The x axis is the win rate. A 40% method with one trade a day has about a four-in-five chance of meeting eight straight losses within a year, and nothing has to be wrong with the method for that to happen." }
```

This is why the profiles ask what each trader does after losses. A rule such as "trade half size after four losses" does not change the expectancy. It limits the damage if the run means the market has changed, and it limits what a frustrated trader can do.

### Drawdown and the way back

A **drawdown** is the fall from an account's high. If each trade risks a fixed share of what is left, N straight losses cost 1 − (1 − risk)^N.

```figure
{ "kind": "bar", "title": "What a losing run costs, by risk per trade", "sub": "Fall in the account, percent, after 10 and after 20 straight losses",
  "unit": "%", "dp": 1, "labels": "all",
  "x": ["0.5% risk", "1% risk", "2% risk"],
  "series": [
    { "name": "After 10 losses", "values": [4.9, 9.6, 18.3] },
    { "name": "After 20 losses", "values": [9.5, 18.2, 33.2] }
  ],
  "note": "Calculated here. The gain needed to get back is larger than the loss: 5.1%, 10.6% and 22.4% after ten losses; 10.5%, 22.3% and 49.8% after twenty. In general a 10% fall needs +11.1%, a 20% fall +25%, a 30% fall +42.9% and a 50% fall +100%." }
```

Risk per trade is the one number in a method that the trader fully controls. Halving it roughly halves every drawdown and leaves the win rate, the payoff and the expectancy in R unchanged.

### Costs, stated in R

Every trade pays a **commission**, half the **spread** (the gap between the best buying and selling prices) on the way in and on the way out, and **slippage** (the difference between the stop price and the price actually received). These costs are a few cents a share whatever the stop distance. R is not. So the cost in R is the cost per share divided by the risk per share, and it explodes as the stop tightens.

```figure
{ "kind": "hbar", "title": "The same 4.7 cents a share, as a share of R", "sub": "Round-trip cost as a percent of the amount at risk, by distance from entry to stop",
  "unit": "%", "dp": 1,
  "rows": [
    ["Stop $5.00 away", 0.9, "a $100 share, stop 5% under: a swing trade"],
    ["Stop $1.00 away", 4.7, "a $100 share, stop 1% under"],
    ["Stop $0.50 away", 9.4, "a $100 share, stop 0.5% under"],
    ["Stop $0.20 away", 23.5, "a tight 5-minute stop"],
    ["Stop $0.10 away", 47.0, "a $20 share with a 10-cent stop"]
  ],
  "highlight": ["Stop $0.20 away", "Stop $0.10 away"],
  "note": "Calculated here on one assumption: 2 cents a share each way for spread and slippage, plus $0.0035 a share commission each way. The assumption is an illustration, not a measured cost. A method with a 2-to-1 payoff breaks even at a 33.3% win rate before costs. With the stop $0.20 away it needs 41.2%; at $0.10, 49.0%." }
```

A method that wins 45% of the time at 2R earns 0.35R per trade before costs. With a $5 stop it keeps 0.34R. With a 20-cent stop it keeps 0.12R, and with a 10-cent stop it loses 0.12R (calculated here). The swing trader's cost is a rounding error. The 5-minute trader's cost can be the whole edge, which is why back-tests of day trading must be read for their slippage assumption first.

### How much to risk: the Kelly fraction

John Kelly showed in 1956 that a bettor with a known edge makes capital grow fastest by staking a fixed fraction of it each time ([Kelly, 1956](https://www.princeton.edu/~wbialek/rome/refs/kelly_56.pdf)). For a trade with win rate *w* and payoff *b* the fraction is *w* − (1 − *w*) ÷ *b*. At a 50% win rate and a 2-to-1 payoff that is 25% of capital at risk per trade. Ten straight losses at that size would cost 94% of the account (calculated here). The formula assumes the edge is known exactly; a trader only has an estimate, and betting more than the true Kelly fraction lowers growth and raises the chance of ruin. Practitioners therefore risk a small part of it. The 0.5% to 1% of the earlier sections is far below the Kelly fraction of the examples here, which is 16% for the breakout trader who wins 40% of the time at 2.5-to-1. Only for a very thin edge do the two come close: at a 34% win rate and a 2-to-1 payoff the Kelly fraction is 1% (calculated here). The [Ed Thorp](/research/ed-thorp) profile owns the detail.

> [!take] What to take from the arithmetic
> - A method is three numbers: win rate, payoff ratio and risk per trade. The first two set the expectancy in R. The third sets the size of every drawdown.
> - A low win rate is not a fault and a high one is not a virtue. Each must be read with the payoff.
> - Long losing runs are normal. The rule for what to do in one is written before it starts.
> - Costs are fixed in cents and R is not, so the tighter the stop, the more of the edge the costs take.

## Part 3: What the evidence says

Grades follow the series: **M1** = tested out of sample (on data the rule was not fitted to) by independent researchers with costs considered; **M2** = tested only by the author or an interested party; **M3** = untested but precise enough to test; **M4** = too vague to test.

### Momentum in stocks and the 52-week high

Buying the US shares that rose most over the past six months, selling short those that fell most, and holding for six months earned 12.01% a year from 1965 to 1989. Part of the gain faded in the following two years ([Jegadeesh and Titman, 1993](https://ideas.repec.org/a/bla/jfinan/v48y1993i1p65-91.html)). The same authors found the profits had continued through the 1990s ([2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i2p699-720.html)). A later paper found that nearness to the 52-week high explains a large part of those profits and forecasts better than past returns do, and that this part does not reverse ([George and Hwang, 2004](https://doi.org/10.1111/j.1540-6261.2004.00695.x)).

The limit: these are portfolios of hundreds of shares, long and short, rebalanced monthly, before costs. They support the pond that breakout traders fish in, which is strong shares near new highs. They do not test a base, a pivot or a volume rule.

### Trend following and momentum crashes

Across 58 futures (contracts to buy or sell at a set later date) and currency markets, each market's own return over the past 1 to 12 months predicted its next month, and a diversified portfolio of such bets did best in extreme markets ([Moskowitz, Ooi and Pedersen, 2012](https://ideas.repec.org/a/eee/jfinec/v104y2012i2p228-250.html)). A simulation over 67 markets from 1880 to 2016 found the approach profitable in every decade, with results shown before and after simulated costs and fees ([Hurst, Ooi and Pedersen, 2017](https://www.aqr.com/Insights/Research/Journal-Article/A-Century-of-Evidence-on-Trend-Following-Investing)). Both papers have authors at AQR, a firm that sells the strategy: two of the three authors of the first and all three of the second. The second notes that the approach can fail in very fast falls such as October 1987. A test by three university researchers on 28 commodity futures markets over 48 years found that simple trend rules earned positive returns after trading costs in at least 22 of the 28 markets ([Szakmary, Shen and Sharma, 2010](https://ideas.repec.org/a/eee/jbfina/v34y2010i2p409-426.html)).

Momentum has its own disaster. Its crashes come in panics: after a market fall, with volatility (the size of the daily price swings) high, as the market rebounds and the beaten-down shares that momentum is short rise fastest ([Daniel and Moskowitz, 2016](https://ideas.repec.org/a/eee/jfinec/v122y2016i2p221-247.html)). The regime that hurts a trend method is the sharp reversal.

### Simple moving-average rules

On the Dow Jones index from 1897 to 1986, days after a moving-average buy signal had higher and calmer returns than days after a sell signal, and returns after sell signals were negative ([Brock, Lakonishok and LeBaron, 1992](https://ideas.repec.org/a/bla/jfinan/v47y1992i5p1731-64.html)). The test was before costs. A later study re-tested the same family of rules with a correction for data snooping (trying many rules and reporting the best) on 100 years of the Dow ([Sullivan, Timmermann and White, 1999](https://ideas.repec.org/a/bla/jfinan/v54y1999i5p1647-1691.html)). It found two things. Inside the original sample the earlier result survived the correction. In the ten years after it, 1987 to 1996, the rule that had been best up to 1986 had a mean return of 2.8%, which was not statistically different from zero, and no rule did better than the benchmark on S&P 500 futures either (read in the [1998 working-paper version](https://researchonline.lse.ac.uk/id/eprint/119144/1/dp303.pdf); the journal text was not opened).

The count in Part 1 agrees with the cautious reading: the 200-day rule halved the worst fall and gave up a little return. That count is this primer's own arithmetic, not an independent test.

### Stop-loss rules

The academic work is thin and is about portfolios, not setups. One paper builds a framework for measuring what a stop rule adds to or takes from the return and volatility of a strategy. Applied to index futures, some stop policies raised return and cut volatility at longer sampling intervals ([Kaminski and Lo, 2014](https://ideas.repec.org/a/eee/finmar/v18y2014icp234-254.html)). A working paper reports that a 10% stop cut the worst month of an equal-weighted stock momentum strategy from −49.79% to −11.36% over January 1926 to December 2013, and more than doubled its Sharpe ratio (return per unit of volatility) ([Han, Zhou and Zhu, 2014](https://doi.org/10.2139/ssrn.2407199); figures from the abstract as registered with Crossref, the paper itself was not opened; an earlier version of the abstract gave −11.34% for 1926 to 2011). It is a working paper, and its figures are before trading costs as far as the abstract shows.

A stop does not create an edge. It cuts off the left side of the results and makes R a known number, which is what allows position sizing at all.

### CAN SLIM screens

The American Association of Individual Investors has run a screen built on O'Neil's criteria since 1998. Its price gain to mid-2023 was 19.2% a year against 5.7% for the S&P 500, and two variants made 12.2% and 15.4% ([AAII Journal, July 2023](https://www.aaii.com/journal/article/68036-a-tribute-to-william-o-neil-revisiting-the-can-slim-strategy)). A live paper test of five shares at a time from July 2014 to February 2017 beat the S&P 500 by 20% over the period ([Lutey and Rayome, 2022](https://articlegateway.com/index.php/JAF/article/view/5134)).

The limits are large. The AAII figure is the price gain of a hypothetical list of shares that pass a screen. The article states no trading costs, a screen has no chart entry, market timing or sell rule, and on 12 June 2023, the date of the article's list, no share passed the original screen. The live test is 32 months. The chart patterns of the method (the cup with handle, the follow-through day) have no journal test that this series could find.

### Opening range breakouts

The term is usually traced to a 1990 book by the futures trader Toby Crabel (not opened for this primer). A study by Swedish researchers found returns above zero and a success rate above chance ([Holmberg, Lönnbark and Lundström, 2013](https://ideas.repec.org/a/eee/finlet/v10y2013i1p27-33.html)). A companion paper found the result concentrated in volatile periods: the gap in daily returns between the most and least volatile states was about 1.5 percentage points for S&P 500 futures ([Lundström, 2013](https://ideas.repec.org/p/hhs/umnees/0861.html)).

A 2024 paper on stocks in play is the closest test of the rule as day traders use it on shares. It tested a 5-minute rule on more than 7,000 US shares from 2016 to 2023: entry at the range high after a rising first bar or at the low after a falling one, a stop at 10% of the 14-day **average true range** (the average daily range, overnight gaps included) from the entry, exit at the close, 1% of capital at risk per trade ([Zarattini, Barbon and Aziz, 2024](https://www.alexandria.unisg.ch/server/api/core/bitstreams/3c2989c4-688d-4d78-8a71-f02690990d51/content)).

- On all eligible shares the rule made 29% in eight years, 3.2% a year, against 198% for the S&P 500.
- On the 20 shares with the highest relative volume in the first five minutes it made 1,637%, or 41.6% a year, with a worst drawdown of 12%.
- The average trade lost 0.02R when opening volume was below normal and made 0.08R when it was above.

Who wrote it matters. The title page gives Carlo Zarattini's affiliation as Concretum Research in Lugano. Its site describes a firm that publishes trading research, sells software for traders and trades its own accounts ([Concretum Group](https://concretumgroup.com/)). Andrew Aziz is listed at Peak Capital Trading and Bear Bull Traders. The first describes itself as a proprietary trading firm in Vancouver and names him as managing partner ([Peak Capital Trading](https://www.peakcapitaltrading.com/)). The second describes itself as a day-trading education business and names him as its founder ([Bear Bull Traders](https://bearbulltraders.com/about)). Andrea Barbon is at the University of St. Gallen. None of this says the results are wrong. It says the authors are not disinterested, which is what grade M2 records.

The paper covers one eight-year period that includes the 2020 and 2021 retail trading boom. It charges a commission of $0.0035 a share, and no slippage term was found in it, although its stop is a small fraction of a day's range, exactly where the cost chart in Part 2 bites. No replication in a journal was found. The same group's paper on a different rule, intraday momentum in the S&P 500 fund SPY, reports 19.6% a year from 2007 to early 2024 after the same commission and $0.001 a share of slippage ([Zarattini, Aziz and Barbon, 2024, revised 2025](https://alexandria.unisg.ch/server/api/core/bitstreams/a99aba00-f967-49b3-aceb-f544dc386e0b/content)).

The fair reading: the base rule on all shares made 3.2% a year, and the whole result rests on the volume filter. That is a hypothesis worth testing, not a finding to rely on.

### Day-trader base rates

Studies that follow every day trader in a market, not the ones who volunteer, find the same thing.

```figure
{ "kind": "hbar", "title": "Share of day traders who lost money", "sub": "Three samples, percent of traders or accounts with a net loss",
  "unit": "%", "dp": 1,
  "rows": [
    ["Brazil, index futures", 97.0, "everyone who began in 2013 to 2015 and traded 300 days or more"],
    ["United States, 26 accounts", 70.0, "one firm, reviewed for state regulators, 1999"],
    ["United States, 324 traders", 64.2, "seven branches of one firm, 1998 to 1999, after commissions"]
  ],
  "note": "Different markets, periods and definitions, so the bars are not strictly comparable. The two US samples come from the dot-com bull market.",
  "source": "Chague, De-Losso and Giovannetti (2019); NASAA (1999); Jordan and Diltz (2003)", "sourceUrl": "https://ideas.repec.org/p/fgv/eesptd/525.html" }
```

- **Taiwan, 1992 to 2006, all day traders.** The 500 best of one year earned 37.9 basis points a day after fees in the next year (a basis point is 0.01%). The worst lost 28.9. Under 1% were reliably profitable after fees ([Barber, Lee, Liu and Odean, 2014](https://ideas.repec.org/a/eee/finmar/v18y2014icp1-24.html)). Individuals as a group gave up 3.8 percentage points a year ([same authors, 2009](https://ideas.repec.org/a/oup/rfinst/v22y2009i2p609-632.html)).
- **Brazil.** Of those who persisted 300 days, 97% lost money and 0.4% earned more than a bank teller. The authors found no sign of learning ([Chague, De-Losso and Giovannetti, 2019](https://ideas.repec.org/p/fgv/eesptd/525.html)).
- **United States.** At one firm, 64.2% of 324 traders lost after commissions. The average gross profit was above $8,000 and the average net result about −$750: costs took more than all of it ([Jordan and Diltz, 2003](https://ideas.repec.org/a/taf/ufajxx/v59y2003i6p85-94.html)). A review for state regulators found 70% of 26 accounts losing ([NASAA, 1999](https://www.nasaa.org/wp-content/uploads/2011/08/NASAA_Day_Trading_Report.pdf)). The federal regulator's page for the public says day traders "typically suffer severe financial losses in their first months" ([SEC, 2005](https://www.sec.gov/investor/pubs/daytips.htm)). Among 66,465 households with accounts at one discount broker from 1991 to 1996, the most active earned 11.4% a year while the market returned 17.9% ([Barber and Odean, 2000](https://ideas.repec.org/a/bla/jfinan/v55y2000i2p773-806.html)).

The other half of the finding is that skill exists and persists: the top Taiwanese traders stayed profitable the next year. The base rate is that a small minority does.

### Selling options: the volatility risk premium

Options have cost more than the moves that followed. From 1990 to 2018 the VIX index, the market's forecast of S&P 500 volatility built from option prices, averaged 19.3% while the volatility that then occurred averaged 15.1% ([Bondarenko for Cboe, 2019](https://www.cboe.com/insights/posts/white-paper-shows-volatility-risk-premium-facilitated-higher-risk-adjusted-returns-for-put-index)). Sellers are paid that gap for carrying crash risk. A market-neutral straddle (a call and a put bought together) on the S&P 500 lost its buyers about 3% a week on average ([Coval and Shumway, 2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i3p983-1009.html)).

An index that sells a one-month put on the S&P 500 every month, with cash set aside for the full obligation, rose 1,835% from mid-1986 to the end of 2018, about 9.5% a year, with volatility of 9.95% against 14.93% for the S&P 500 (same Cboe summary; yearly rate calculated here). The limit: that index uses no borrowed money, the study was published by the exchange, and the returns are lopsided, with rare large losses. A seller who uses leverage owns a different and more dangerous thing, which is the subject of the [Karen Bruton](/research/karen-bruton) profile.

### Tail hedging

The mirror image costs money. Buying a one-month put 5% below the market every month from 1985 to March 2020 lost persistently. It gained in sharp falls and then spent the gains on the next, dearer puts. An index of specialist tail-hedge funds lost about 2% a year from 2008 and about 8% a year in the 2010s, and the authors note that its early years may be flattered because the index was created in 2015 ([Ilmanen, Thapar, Tummala and Villalon, 2021](https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Journal-of-Systematic-Investing-Vol-1-Issue-1--Tail-Risk-Hedging-AQR.pdf?sc_lang=en)). The authors work for AQR, which sells trend following as the alternative, and a mechanical monthly put is not how a specialist hedges. The [Mark Spitznagel](/research/mark-spitznagel) profile takes up his reply.

### Earnings drift and trading costs

Shares have tended to keep drifting in the direction of an earnings surprise for about 60 trading days ([Bernard and Thomas, 1989](https://doi.org/10.2307/2491062)). A later review gives the size found there as about 2% up for the tenth of shares with the best surprises and about 2% down for the tenth with the worst, so about 4% between them in a quarter ([Fink, 2020](https://static.uni-graz.at/fileadmin/sowi/Working_Paper/2020-04_Fink.pdf); the 1989 paper itself was not opened, so the figure rests on the review). The studies sort on the surprise in the earnings number, not on the size of a price gap.

On costs, one large manager's own records of nearly $1 trillion of trades from 1998 to 2011 showed costs many times smaller than academic estimates, small enough for momentum to survive at very large size, though not short-term reversal ([Frazzini, Israel and Moskowitz, 2012](https://www.aqr.com/Insights/Research/Working-Paper/Trading-Costs-of-Asset-Pricing-Anomalies)). Across published strategies, most that turn over less than half the portfolio a month keep a significant net return, and few faster ones do ([Novy-Marx and Velikov, 2016](https://ideas.repec.org/a/oup/rfinst/v29y2016i1p104-147..html)). Speed is where costs win.

### The evidence in one table

| Method family | Best evidence | Grade |
|---|---|---|
| Stock momentum, strength near the 52-week high | Journal studies by two academic groups, repeated on later data; trading costs studied separately by other researchers. Portfolios, not chart setups | M1 |
| Trend following across many markets | An independent journal test after costs on commodity futures; a journal study and a 137-year simulation with authors at a firm that sells it | M1 |
| An index against its moving average | Independent journal tests on the Dow: the signals worked inside the 1897 to 1986 sample and the best rule did not in the ten years after. The 200-day count in this primer is the author's own | M1 that there is no reliable extra return; M2 for smaller falls |
| Stop-loss rules | One framework paper on index futures; one working paper before costs. Neither tests a stop on a chart setup | M2 |
| CAN SLIM screens | A membership body's screen without costs; one 32-month paper test | M2 |
| Chart patterns as drawn: bases, pivots, the follow-through day | No journal test found | M3 |
| Opening range breakout in stocks in play | One eight-year study by interested authors, with commission and no slippage | M2 |
| Day trading by individuals, as a group | Whole-market studies in Taiwan and Brazil, after fees | M1 that most lose |
| Selling index options, fully cash-backed | An independent journal study of option returns; an index and a paper published by the exchange, before costs | M1 that the premium exists; M2 for the index return |
| Buying index puts as a standing hedge | The same independent journal study; a journal study by a firm that sells an alternative; a fund index | M1 that the mechanical version costs money |

The stop-loss row fits the scale badly. The two studies are neither an interested party's own statistics nor an out-of-sample test with costs, so M2 is used as the nearest grade.

## Part 4: What carries over

### Day trading (minutes to hours)

The evidence is harshest here, and the arithmetic says why: the tighter the stop, the larger the share of R that costs take. The parts that carry over are the ones under the trader's control. Risk is one fixed unit. Size follows from the stop. A daily limit on trades and on loss caps the damage of a bad day. Size comes down after a losing run. The one recent study in favour of 5-minute opening range trades in shares restricts them to shares with abnormal volume, and it is a single study.

### Swing trading (days to weeks)

Momentum and the 52-week high give breakouts and pullbacks in leading shares a tested background. The setup itself is untested. The standing problem of the style, giving back gains when the market turns, has two partial answers in this primer: a trailing exit, which gives back a known part of each gain, and a market filter, which costs a little most of the time and saves a lot in a long decline. Neither is free.

### Investing (years)

For a long-term index investor almost everything here is context. The 200-day count shows what a timing rule has bought and cost since 1950. The base rates show what active trading has cost households. The option studies show that insurance has a price and that selling it has a tail.

### Review: the journal, the model book and the process grade

Three habits appear in several of the profiles, though not in all of them, and each answers a problem from Part 2.

- **The journal** is a record of every trade: the setup, the entry, the stop, the size, the exit, the result in R, a chart, and whether the plan was followed. Without it the win rate, the payoff and the cost per trade are guesses.
- **The model book** is a collection of past charts of one setup, failures included, marked up by hand. It is how a trader learns what the setup looks like before the outcome is known. The hindsight warning on the charts above applies to every model book.
- **The process grade** scores a trade on whether the rules were followed, apart from whether it made money. A trade that followed the plan and lost 1R is a good trade. One that broke the plan and won is a bad one. Over thirty trades the money result is mostly chance, as the streak figures show, so the process is the only thing that can be judged early.

> [!test] Three hypotheses for a trade log
> - In a log of 5-minute opening range trades, the average result in R is higher on days when the share's first-bar volume is above its own 14-day average for that bar than on days when it is below, and the gap is larger than chance would give at the sample size.
> - Of the trades that reached +1R, fewer than two in three went on to +2R before falling back to the original stop. If so, selling all at 1R beat holding all for 2R with the stop left in place.
> - Average cost per trade (commission plus the gap between stop price and fill), stated in R, is more than a quarter of the log's expectancy before costs.

> [!test] Two hypotheses for price history
> - Breakouts from bases in leading shares, taken only when the S&P 500 is above its 200-day average, have a higher win rate and a smaller average loss than those taken when it is below.
> - A time stop of five sessions on breakouts that have made no progress raises expectancy in R compared with waiting for the price stop.

## What to check before trusting a trading claim

1. **Verified or self-reported.** An audited fund record, a regulatory filing or a contest result checked by the organiser is evidence. A screenshot, a book's own statistics or an interview is a claim. The profiles grade every record from A to D.
2. **Survivorship.** The traders who are interviewed are the ones who lasted. The Brazilian and Taiwanese studies count everyone who started.
3. **Who sells what.** Courses, software, newsletters, funds and exchanges all publish research. The work may be sound; the selection of what gets published is not neutral.
4. **Costs.** A result without commission, spread and slippage is not a result for anything faster than a swing trade. The cost is best restated in R.
5. **Sample size.** At a 40% win rate, eight straight losses are normal. So are eight straight wins at 60%. Thirty trades show almost nothing; the [quant primer](/research/quant-primer) has the arithmetic.
6. **In sample against out of sample.** A rule fitted to the past always looks good on that past. The test is a period, a market or a trade log that the rule's author never saw.
7. **The exit, not the entry.** Two traders with the same entries can have opposite results. The stop, the size and the exit rule say more about a method than the setup does.

## Sources

Sources are linked after each claim.

- **Papers and reports re-opened for this primer (abstract or full text):** Jegadeesh and Titman (1993, 2001); George and Hwang (2004); Moskowitz, Ooi and Pedersen (2012); Hurst, Ooi and Pedersen (2017); Daniel and Moskowitz (2016); Szakmary, Shen and Sharma (2010); Brock, Lakonishok and LeBaron (1992); Sullivan, Timmermann and White (the 1998 working paper); Kaminski and Lo (2014); Han, Zhou and Zhu (2014, abstract); Fink (2020); Holmberg, Lönnbark and Lundström (2013); Lundström (2013); Zarattini, Barbon and Aziz (2024, two papers); Barber, Lee, Liu and Odean (2009, 2014); Chague, De-Losso and Giovannetti (2019); Jordan and Diltz (2003); the NASAA report (1999); Barber and Odean (2000); Coval and Shumway (2001); the Cboe summary of Bondarenko (2019); Ilmanen and others (2021); Kelly (1956); Frazzini, Israel and Moskowitz (2012); Novy-Marx and Velikov (2016); the AAII article (2023); Lutey and Rayome (2022); the SEC's page on day trading (2005); the Van Tharp Institute's concept page.
- **Prices:** Yahoo Finance daily and 5-minute bars, stored with the post. Share prices are shown as traded at the time.
- **Calculated for this primer:** position sizes; the pyramiding and partial-exit examples; the expectancy table; streak, drawdown and recovery figures; costs in R; the Kelly examples; every R-multiple on a chart; the 200-day count on the S&P 500 and the 2015 to 2016 figures; the yearly rate of the put-selling index.
- **The firms named in the opening range section:** their own sites, opened on 29 November 2026.
- **Limits of this research.** The chart examples were chosen after the fact and are not a sample. The uses given for the four moving averages are convention. The cost assumption is an illustration. Read in another version than the published one: Sullivan, Timmermann and White (the 1998 working paper); Han, Zhou and Zhu (the abstract as registered with Crossref). The size of the earnings drift in Bernard and Thomas rests on a later review, not on the 1989 paper. Crabel's book was not opened. The 200-day count ignores dividends, interest and costs. The 5-minute bars of 4 and 20 November 2026 are stored with the post, because the data source keeps bars of that size for about 60 days only.
- **Report dates behind the chart marks.** Where a mark says "the day after earnings" or "before the report", the date is that of the company's results filing (form 8-K, item 2.02) with the SEC, each filed after the market close: Nvidia on [23 August 2023](https://www.sec.gov/Archives/edgar/data/1045810/000104581023000171/nvda-20230823.htm) and [22 May 2024](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000113/nvda-20240522.htm); Amazon on [29 April 2021](https://www.sec.gov/Archives/edgar/data/1018724/000101872421000008/amzn-20210429.htm) and [29 July 2021](https://www.sec.gov/Archives/edgar/data/1018724/000101872421000018/amzn-20210729.htm); Meta on [1 February 2023](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000008/meta-20230201.htm) and [26 April 2023](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000063/meta-20230426.htm).

This is a study of trading methods. It is not advice to buy or sell anything.
