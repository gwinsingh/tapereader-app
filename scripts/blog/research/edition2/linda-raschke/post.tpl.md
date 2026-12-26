---
title: "Linda Raschke: her Holy Grail stopped paying soon after she printed it"
date: 2026-11-29
updated: 2026-12-26
edition: 2
short: Linda Raschke
tags: [research, profile, trader-styles, technical, momentum]
series: trader-styles
summary: Linda Raschke gave her short-term chart patterns away in a book in 1995 and kept trading. Run as exact rules over 64 years of prices, the best-known one gained on paper for three decades, until about that year, and has not paid since. This note tests the patterns, her own odds, the small stop and the time stop, and shows the evening routine around them.
hook: On paper, her best-known pattern gained for three decades, until about the year she printed it. It has not paid since. She kept trading.
accent: "#7a2e5d"
accentDark: "#dc93bd"
cover: linda-raschke-cover
coverAlt: A path with 4,089 dots around it, one for each trade of the Holy Grail pattern on 22 Dow shares since 1963. It climbs until 1995, the year the pattern was printed, and falls from then on.
vault: Studies/35 Trader Styles/20 Profiles/Linda Raschke
---

> [!short]
> - Raschke printed her chart patterns, with entry and stop, in a book in 1995. She has traded for a living since 1981.
> - Run as exact rules at today's low costs, the pattern called the Holy Grail gained in **19 of 22 Dow shares before 1996 and in 5 of 22 since**. This tests the printed rule. Her own trading adds judgment, and no test can show that.
> - Two of her own market counts hold up on 33 years of S&P 500 data. A third is also correct and useless, because it is true of any day.
> - On one S&P 500 fund, a tighter stop lowered the win rate of 916 first-hour breakouts from 49% to 9%. **The average trade stayed close to zero throughout.** Single stocks were not tested.
> - Only one return from the client money she managed could be found: a gain of 116% in three and a half years to October 1996, reported by a magazine and not audited.
> - What carries over is the way she works: a plan written the evening before, a trade that must prove itself within about one swing of the chart, and at least 200 cases before a pattern is believed.

## In 1995 she printed her patterns and kept on trading

In October 1996 Linda Bradford Raschke closed a futures programme. It had gained 116% in three and a half years, a magazine reported, without naming a source ([Financial Trader, September 1997](https://lindaraschke.net/wp-content/uploads/2026/01/ftrader.pdf)). One year before, she had done something traders are usually warned against. With Laurence Connors she published *Street Smarts*, a book of short-term patterns with the entry and the stop of each.

The names were half the fun. Turtle Soup eats the Turtles, a famous group of trend followers. The Holy Grail speaks for itself ([contents, archived 2003](https://web.archive.org/web/20030603162037/http://www.lbrgroup.com/index.asp?page=Streetsmart)).

She had come to rules the hard way. In 1982, a year after starting as an options trader on a San Francisco exchange floor, she sold options on Cities Service, an oil company that others wanted to buy. A bid arrived overnight. She lost $80,000 by one telling and $86,000 by another, owed the money to her clearing firm, and was not yet 24 ([The New Market Wizards](https://archive.org/details/newmarketwizards0000schw); [Trading Sardines](https://lindaraschke.net/wp-content/uploads/2026/01/Trading-Sardine-Sample.pdf)).

In her later method each trade has a small loss, fixed in advance. In S&P 500 futures it was 3 to 5 index points, and by her account the average trade lasted about ten minutes ([Active Trader, 2000](https://lindaraschke.net/wp-content/uploads/2026/01/rituals.pdf)).

So here is a test that few famous traders allow. The rules are in print, the prices are on file, and thirty years have passed.

> [!more] Her life in twelve dates
> - **1980:** a degree in economics and music composition from Occidental College.
> - **1981:** options market maker (a trader who quotes both a buying and a selling price) at the Pacific Coast exchange, with $25,000 from a backer who took half the profits. She made about $25,000 in three months.
> - **June 1982:** the loss in Cities Service. Gulf Oil signed an agreement to buy it at $63 a share on 17 June, against a hostile bid from Mesa ([Gettler v. Cities Service](https://www.leagle.com/decision/19871254739p2d51511253)). Which of the bids hit her is not stated.
> - **1986:** a riding accident ends the floor years. She trades from an office, later from home.
> - **October 1987:** by her account she stops trading a month before the crash, then buys ten S&P futures contracts on the afternoon of the crash and is about $100,000 behind at the close. They open higher and she sells part. The result is not stated.
> - **1992:** registers as a commodity trading advisor; Schwager's book appears.
> - **1995:** *Street Smarts*.
> - **October 1996:** closes the advisory programme. A year later the magazine announces a new offshore fund, Watermark.
> - **2002:** starts a new fund.
> - **2015:** gives up managing client money and trades her own account.
> - **2019:** *Trading Sardines*, a memoir.
> - **2024:** lifetime award of the International Federation of Technical Analysts.
>
> Most dates rest on [her own biography](https://lindaraschke.net/bio-linda/) and interviews.

## Each pattern is an order that waits for the market to come

She once reduced all her patterns to three ideas: buy a pause in a trend, buy a failed move, or buy the exit from a quiet range. Each is mirrored for selling ([AIQ Opening Bell, 1997](https://lindaraschke.net/wp-content/uploads/2026/01/august1997.pdf)). In none of them does she guess the bottom. A buy order rests a little above the market. If the price never gets there, there is no trade.

The Holy Grail is the clearest case. It needs a strong trend, measured by a gauge of trend strength called ADX, which runs from 0 to 100 and says nothing about direction. Once it is above 30 and rising, the first fall back to the 20-day average is a chance to join. In the summer of 1997 she named American Express as an example.

```figure
{ "kind": "replay", "title": "Her own example of the Holy Grail, day by day",
  "sub": "American Express, daily bars, June and July 1997. The blue line is the 20-day average. Entry and stop are the printed rule, not a trade she reported.",
  "symbol": "AXP", "name": "American Express", "from": "1997-03-03", "to": "1997-07-25", "start": "1997-06-13", "ma": ["ema20"],
  "trade": { "side": "long", "entry": "h@1997-07-01 + 0.0625", "stop": "l@1997-07-01", "target": "h@1997-06-18" },
  "levels": [["h@1997-06-18", "Objective: the old high, {h@1997-06-18}", "1997-06-18", "1997-07-03"]],
  "steps": [
    { "at": "1997-06-13", "act": "note", "say": "A wide day up, {chg}. On the next session the trend gauge passes 30. The rule now waits for a pause." },
    { "at": "1997-06-18", "act": "note", "say": "The high of the run, {h}. Buying here would be chasing. The rule does nothing.", "ring": "h" },
    { "at": "1997-07-01", "act": "note", "say": "Nine sessions later the low, {l}, touches the average for the first time since the surge.", "ring": "l",
      "ask": { "q": "Where does the printed rule put the buy order?", "options": ["At the average, now", "Just above today's high of {h}", "At tomorrow's open"], "best": 1, "after": "Above the high. The market has to turn up on its own before she is in. If it keeps falling, the order is never filled and nothing is lost." } },
    { "at": "1997-07-02", "act": "buy", "say": "The price passes yesterday's high and the order fills. The stop sits at the low of the pause, {=h@1997-07-01 + 0.0625 - l@1997-07-01} lower." },
    { "at": "1997-07-03", "act": "sell", "say": "{chg} in one session. The old high is the objective of the rule, and it is passed. She picked this example afterwards, so it shows the shape and says nothing about the odds.", "ring": "c" }
  ] }
```

The entry is exact. The exit is not. "Everything I do is discretionary", she said in 2004, and her one try at fully mechanical trading lasted two weeks ([Active Trader](https://lindaraschke.net/wp-content/uploads/2026/01/raschke0204.pdf)). The mechanical entry is there to pull a hesitant trader in. After that, judgment takes over.

The quickest way to learn the entries is to place some orders. These twelve charts were drawn by lot from the tests in this note, so most of them lose. They teach where the orders go. Twelve cases say nothing about the odds.

```figure
{ "kind": "custom", "module": "linda-raschke-trainer", "title": "Place the order, then the stop",
  "sub": "Twelve real charts, four for each of three patterns, drawn by lot. The price scale is adjusted for later share splits.",
  "height": 730, "alt": "An exercise on real price charts. The reader moves a line to where the buy order goes, then to where the stop goes, sees the rule's own levels, and watches what happened next. Of the twelve charts, three ended in a gain and nine in a loss, together a loss of 6.5 times the amount risked on one trade.",
  "table": { "head": ["Pattern", "Buy order", "Stop", "Result of the four charts, in R"], "rows": [["Holy Grail", "Just above the high of the day that touched the average", "Just under that day's low", "__SG__"], ["Turtle Soup Plus One", "At the old 20-day low, next day only", "Just under the lower of the two days' lows", "__SS__"], ["Quiet day, first hour", "Just above the first hour's high", "The first hour's low", "__SH__"]] },
  "data": { "rules": {
    "grail": { "name": "Holy Grail", "look": "The trend was strong. Today, the last bar, the price <b>touched the 20-day average</b> (blue) for the first time. Where would the buy order for tomorrow go?", "buy": "The order goes just above today's high, so that the market must turn up first.", "early": "That is still inside today's range, so nothing has turned up yet.", "stop": "The stop goes just under the low of the pause.", "out": "It is sold at the high before the pause, at the stop, or after ten sessions." },
    "soup": { "name": "Turtle Soup", "look": "Today, the last bar, <b>fell under the low of the last 20 days</b> (dashed) and closed there. Trend followers are selling. Where would the order go that bets against them tomorrow?", "buy": "The order goes at the old low. If the price climbs back over it, the breakdown has failed.", "early": "The price is still under the old low there, so the breakdown has not failed yet.", "stop": "The stop goes just under the new low.", "out": "It is held for up to six sessions." },
    "hour": { "name": "Quiet day", "look": "Yesterday had the <b>narrowest range of seven days</b>. The first hour of today is on the chart (shaded). Where would a buy order for a move out of the quiet go?", "buy": "The order goes just above the high of the first hour.", "early": "There the price has not left the first hour upward yet, so no breakout has happened.", "stop": "The stop goes at the low of the first hour.", "out": "It is held until the close." } },
    "cases": __CASES__ },
  "note": "Only long trades since 2010 took part in the draw, and for the two daily patterns only days on which the order of prices leaves no doubt. Costs are included.",
  "source": "Yahoo Finance daily bars; one-minute bars of the consolidated tape" }
```

> [!evidence] The rules of all the named patterns, with the source of each
> | Pattern | What must be there | Buy order | Stop and exit |
> |---|---|---|---|
> | Holy Grail | 14-day ADX above 30 and rising, then a fall to the 20-day exponential average | Above the high of the previous bar | At the low of the pause, trailed as the profit grows; a retest of the old high as objective |
> | Turtle Soup | A new 20-day low, with the old one at least four sessions back | A few ticks above the old low, the same day | One tick under the day's low; a trailing stop |
> | Turtle Soup Plus One | A new 20-day low that also closes there; the old low at least three sessions back | At the old low, next day only | One tick under the lower of the two lows; part sold within two to six bars |
> | 80-20 | Yesterday opened in the top fifth of its range and closed in the bottom fifth; today trades under yesterday's low | At yesterday's low | Near today's low; out the same day |
> | Momentum Pinball | A 3-day index of the daily price change under 30 | Next day, above the high of the first hour | The low of the first hour; out by the next session |
> | The Anti | Her oscillator's slow line has just turned up and the fast line dips toward it | None is spelled out | A swing equal to the one before the pause |
>
> All are mirrored for short sales. The book itself was not opened. The first row is from a [rule box printed beside her 1997 interview](https://lindaraschke.net/wp-content/uploads/2026/01/august1997.pdf), the Anti from her [course manual](https://web.archive.org/web/20111005074048/http://www.lbrgroup.com:80/images/Linda%27s%20Trading%20Techniques%202011/TechnicaltradingManual-1.pdf), Plus One from the [co-author's firm](https://tradingmarkets.com/recent/breakout_after_failure-654653), the others from [her old question page](https://web.archive.org/web/20030210191756/http://www.lbrgroup.com/index.asp?page=FAQ) and a [programmer's restatement](https://www.mql5.com/en/articles/2785). Her own site lists the Holy Grail, the Anti, the 80-20 bars and Momentum Pinball as her concepts. Turtle Soup is not on that list.
>
> Her oscillator is the gap between a 3-day and a 10-day average, with a 16-day average of that gap. She has used it since 1981. Behind the short swings stands a book of 1950, *The Taylor Trading Technique*: a rhythm of two to three days, with the previous day's high and low as the reference points.

## On paper the Holy Grail paid for three decades, and stopped soon after the book

A test needs exact rules, and she leaves some choices open. Fixed here in advance: 22 companies that were in the Dow Jones index at the end of 1995, both long and short, every signal since 1963, sold at the old high, at the stop, or after ten sessions. What she adds by judgment is not in it. Results are in [R](def:r), multiples of the amount risked.

```figure
{ "kind": "line", "title": "Three counts, one turn",
  "sub": "What the Holy Grail earned: running total in R for the average share, 1963 to 2026, after costs of 0.1% a trade",
  "x": __YRS__, "unit": "R",
  "series": [ { "name": "22 Dow shares, strict count", "values": __CUM__ }, { "name": "22 Dow shares, kind count", "values": __KIND__, "dash": true }, { "name": "38 other large companies, strict", "values": __OTH__ } ],
  "marks": [["1995", "The book"]],
  "note": "Daily bars hide the order of prices. Strict: when the day of the purchase also touches the stop, the loss is assumed. Kind: the day's low is assumed to have come before the purchase, and the stop goes under it. The second group starts with five companies in 1963 and has all 38 from 1983.",
  "source": "Computed from Yahoo Finance daily bars" }
```

Before 1996 the pattern won 42% of the time on the Dow shares and made about a quarter of the risk per trade. Since then it has won 34% and lost a sixth. That is the strict count; on the kind one the loss is 0.05R, too small to tell from zero.

The short sales did the damage. Since 1996 they lost 0.2 to 0.3R each. The purchases about broke even, between −0.04R and +0.08R, after +0.28R to +0.40R before. They also made a little less than holding the same shares for the same number of days.

The exact peak depends on the count: 1995 on the strict one, 1997 on the kind one, 1998 for a second group of 38 large companies that was chosen before it was tested. None of the three has seen a new high since.

It is tempting to say the book killed it. The data say something wider. The same trade after a *weak* trend reading decayed as well, only from a lower level. Joining after a pause in a large American share looked like a good habit for decades and then stopped being one.

```figure
{ "kind": "bar", "title": "With a strong trend or without one, the trade stopped paying",
  "sub": "Average result per trade in R, by the trend reading (ADX) before the pause. 22 Dow shares, strict count, after costs",
  "x": ["1963–1979", "1980–1995", "1996–2010", "2011–2026"], "unit": "R", "dp": 2,
  "series": [ { "name": "Above 30: the Holy Grail", "values": [0.32, 0.21, -0.19, -0.14] }, { "name": "Under 20: no trend", "values": [0.25, 0.09, -0.03, -0.19] } ],
  "source": "Computed from Yahoo Finance daily bars" }
```

There is one more catch: the good years are good only at today's costs. Before any costs, they earned about 0.6% of the price per trade. From 1953 to 1975 a New York share cost at least 1% to buy and another 1% to sell, and each side fell under 0.5% only in 1991 ([Jones, 2002](https://business.columbia.edu/sites/default/files-efs/pubfiles/4048/A%20century%20of%20Market%20Liquidity%20and%20Trading%20Costs.pdf)). Charge the old trades what trading cost at the time, and the gain before 1996 turns into a loss of 0.3 to 0.4R. An ordinary customer could see this edge and not collect it. A few years after costs fell, the edge had gone.

A study of 97 patterns from academic papers found the same thing on average: returns were 58% lower after publication ([McLean and Pontiff, 2016](https://rpc.cfainstitute.org/research/cfa-digest/2016/06/does-academic-research-destroy-stock-return-predictability-digest-summary)).

> [!evidence] How the test was done, what was varied, and what it cannot show
> **Signal.** ADX (14 days) above 30 on the day before, in the direction of the trend. Five sessions wholly on one side of the 20-day exponential average, then a day that touches it. A buy order just above the high of the previous bar, moved each day, for five sessions. A stop just under the lowest low since the touch. The mirror image for short sales.
>
> **Order of prices.** Daily bars do not show whether the low or the high came first. The strict count takes the loss whenever the entry day also touches the stop. The kind count assumes that the day's low came before the purchase, so the stop goes under that low and cannot be hit on the first day. The truth lies between the two.
>
> | | Trades | Won | Average, R | Standard error |
> |---|---|---|---|---|
> | 1963–1995, strict | 2,064 | 42.4% | +0.26 | 0.04 |
> | 1963–1995, kind | 2,061 | 46.0% | +0.36 | 0.05 |
> | 1996–2026, strict | 2,025 | 33.8% | −0.17 | 0.04 |
> | 1996–2026, kind | 2,020 | 38.5% | −0.05 | 0.04 |
> | 38 other companies to 1995, strict | 2,601 | 41.7% | +0.21 | 0.05 |
> | The same since 1996, strict | 3,546 | 35.8% | −0.14 | 0.03 |
> | The same since 1996, kind | 3,541 | 40.3% | −0.03 | 0.03 |
>
> **Where the test departs from the printed rule.** Her rule box also asks for a *rising* trend reading and for a stop that follows the profit, without saying how. Both were run separately, before and since 1996:
>
> | | Strict, before | Strict, since | Kind, before | Kind, since |
> |---|---|---|---|---|
> | As tested above | +0.26 | −0.17 | +0.36 | −0.05 |
> | Trend reading must have risen into the pause | +0.21 | −0.18 | +0.31 | −0.05 |
> | No objective; stop under the low of the last three days once in profit | +0.35 | −0.15 | +0.46 | −0.05 |
> | Purchases only | +0.28 | −0.04 | +0.40 | +0.08 |
> | Short sales only | +0.22 | −0.33 | +0.30 | −0.21 |
> | Costs of the time: 2% a round trip to 1975, 1% to 1990, 0.5% to early 2001 | −0.42 | −0.19 | −0.29 | −0.07 |
> | Order placed an eighth of a dollar above a $50 share until 2001 | +0.13 | −0.17 | +0.21 | −0.06 |
>
> **Other variations.** With a limit of 25 or 40 for the trend reading, with an order good for one day only, and with no costs at all, the strict count is positive before 1996 and negative after, every time. The year of the split hardly matters: cut anywhere from 1993 to 2003, the strict count is +0.18R to +0.27R before and −0.14R to −0.17R after.
>
> **Hindsight in the list.** The 22 were members of the index at the end of 1995. For the years before, that is a list of companies already known to have done well, which flatters purchases. It cannot be the whole story: short sales in the same shares gained 0.22R in those years, and the trades beat holding the same shares for the same number of days by 0.4% of the price.
>
> **Limits.** Eight of the 30 Dow companies of 1995 have no usable price history and are missing (Bethlehem Steel, Eastman Kodak, the old General Motors, Sears, Texaco, Union Carbide, Westinghouse, Woolworth). Several of them went bankrupt or were bought, and how they would change the result is unknown. The other 38 all still trade today, which is hindsight too. Many opening prices before 1980 are copies of the last close; without the trades entered on such days, the early result is higher. The strict and the kind count disagree on the size of the loss since 1996, and the kind one is not clearly different from zero. She trades index futures, which had no large market before 1982, and by judgment. On the S&P 500 fund alone the pattern gives only 105 trades since 1993, with an average between −0.07R and 0.00R. A test of the rule is no test of her.
>
> Scripts: `daily.js`, `robust.js` and `review-variants.js`, kept with this note. Rules were written down before the first run. The controls with weaker trends, the second group one correction (a smaller price step for the split-adjusted prices of the 1960s) and the table of departures came after it.

## Turtle Soup is won or lost inside a single day

Turtle Soup bets on a failure. The price falls under its low of the last 20 days, the trend followers sell, and an order waits just above to buy if the fall is taken back.

Here the daily chart gives no verdict at all. On the same shares since 1996 there were 4,282 signals. In half of them, the day that filled the order also touched the stop. Assume the stop came last, and the pattern loses 0.36R a trade. Assume it came first, and it gains 0.13R. The whole question of profit or loss is hidden inside one bar.

That matters because the setups have been tested in print, which the first edition of this note failed to find. The analyst Davide Pandini ran four patterns from the book and the original Turtle rule on 17 funds and 14 currency pairs for 2005 to 2021 and called nearly all of them statistically significant ([IFTA Journal, 2023](https://www.ifta.org/assets/docs/journal_23.pdf)). He worked with daily bars, does not say how he ordered the prices inside a day, and does not mention trading costs. Oxford Capital Strategies tested Plus One on 42 futures markets over 32 years. Its page shows the mark D, on a scale from A to D, without a comment ([page](https://oxfordstrat.com/?p=5614)).

> [!warn] What to ask of any back-test with a tight stop
> When the stop is closer than one day's range, daily bars cannot say what happened. Ask what the test assumed, and what the result is under the opposite assumption.

One-minute bars do show the order. For the S&P 500 fund they were at hand for 958 days between 2019 and 2026. The patterns are rare, so the samples are small.

> [!evidence] The small samples: Turtle Soup, 80-20 and Momentum Pinball minute by minute
> | Pattern, held to the close | Trades | Won | Average, R | Standard error | Typical risk, % of price |
> |---|---|---|---|---|---|
> | Turtle Soup, same day | 23 | 22% | −0.12 | 0.47 | 0.11 |
> | Turtle Soup Plus One | 28 | 36% | −0.27 | 0.13 | 0.88 |
> | 80-20 | 52 | 23% | +0.05 | 0.39 | 0.11 |
> | Momentum Pinball | 112 | 46% | −0.07 | 0.08 | 0.63 |
>
> Held for up to six sessions, the longest the printed rule allows, the 28 Plus One trades averaged +0.91R with a standard error of 1.13: a few large winners and no evidence either way.
>
> None shows an edge, and none reaches the 200 cases that she asks for herself. Long and short together, S&P 500 fund, after costs of 0.02%. The days fall between September 2019 and December 2026; 2023, 2024 and parts of 2022 and 2025 are missing.
>
> On four index funds with daily bars since 1993, Plus One lost under both assumptions: −0.51R and −0.07R a trade over about 800 signals.
>
> **A stop is not a guarantee.** On 31 March 2025 the S&P 500 fund gave a basic Turtle Soup signal near 549.78 with a stop at 546.86. Two sessions later the trade was five times its risk ahead. The next morning opened at 545.11, under the stop. Whoever still held everything lost 1.6R against a plan of 1R; whoever had sold half the evening before ended 1.7R ahead.

## Her counts are right, and a right count can say nothing

Raschke does not test complete systems. She counts tendencies: how often does one thing follow another? In 2004 she gave examples from her notebooks. Here are three, checked on the S&P 500 fund since 1993.

```figure
{ "kind": "check", "title": "Three counts from her notebooks", "sub": "S&P 500 fund, 8,533 days from 1993 to 2026", "items": [
  { "q": "The market closes in the top fifth of its daily range. How often does it trade above that day's high on the next day?", "min": 0, "max": 100, "step": 1, "unit": "%", "answer": 78, "why": "She said about 75%. It is 78%, against 54% after any day. For a trader who is already long, that is a reason to stay overnight." },
  { "q": "After the same strong close, how often does the next day also close above that high?", "min": 0, "max": 100, "step": 1, "unit": "%", "answer": 47, "why": "She said 50%. The new high comes often and holds less than half the time. The two counts together say: take the push, do not expect it to last." },
  { "q": "She also wrote that after a lower close, the price is lower still at some point the next morning about 80% of the time. How often does the market trade under the last close on any day at all?", "min": 0, "max": 100, "step": 1, "unit": "%", "answer": 80, "why": "80% of all days trade under the previous close at some point, and 79% of days after a lower close. For the morning alone it is 69% and 68%, on 958 days with minute bars. Either way the lower close adds no information." }
] }
```

The third one is a trap for every trade log. A high percentage means nothing until it is set beside the percentage of all days.

The same care applies to her favourite condition for a big day. A quiet day, she says, is often followed by a wide one, and after the narrowest range of seven days she almost always places orders on both sides of the early range. On the S&P 500 fund the day after such a quiet day was indeed wider 81% of the time. Wider than a very narrow day is a low bar, though. Against a usual day it was 9% *narrower*.

```figure
{ "kind": "hbar", "title": "Big days follow big days", "sub": "How often the next day has at least 1.5 times the usual range. S&P 500 fund, 1993 to 2026", "unit": "%", "dp": 1,
  "rows": [["After the narrowest day of seven", 9.5, "1,362 cases"], ["After an ordinary day", 13.9, "5,887 cases"], ["After the widest day of seven", 21.0, "1,264 cases"]],
  "highlight": ["After the narrowest day of seven"],
  "note": "The usual range is the average of the 20 days before the signal day, gaps included. On 22 Dow shares since 1990 the three figures are 8.4%, 12.0% and 20.7%.",
  "source": "Computed from Yahoo Finance daily bars" }
```

As a filter for breakouts it made no difference either. First-hour breakouts after a quiet day averaged −0.01R, on other days −0.04R, well inside chance. With 143 such days, a small effect could still hide. One of her own findings did repeat: it hardly matters whether the early range is 45 minutes or an hour.

> [!evidence] Trend days, range days, and how she tells them apart
> A trend day opens near one end of its range and closes near the other. She counts two or three a month in index futures. Taking "near" as the outer fifth, the S&P 500 fund has had 4.4 a month since 1993. They came no more often after a quiet day (21.0%) than after any day (20.9%).
>
> The count of lower prices after a lower close stays empty when only the morning is used: in 958 days with minute bars, the price was under the last close before noon on 68% of days after a lower close and on 69% of all days.
>
> | | Trend day | Range day |
> |---|---|---|
> | Signs | A narrow day before, a large opening gap, or a 20-day high or low close by; a first 15-minute bar larger than those of the past week | Back and forth after the open, flat volume; usual after a trend day |
> | Entry | With the move, at the market, when price leaves the first hour | At the edges, with an order at a set price |
> | Stop | The far end of the last hour | Small and fixed: 3 S&P points |
> | Exit | Held to the close, part overnight | A point or two, in one piece |
>
> From interviews in Active Trader ([2000](https://lindaraschke.net/wp-content/uploads/2026/01/rituals.pdf), [2004](https://lindaraschke.net/wp-content/uploads/2026/01/raschke0204.pdf)) and her course manual. With the ADX under 20 and falling she avoids a market. With it above 32 and rising she does not trade against the trend ([1993](https://lindaraschke.net/wp-content/uploads/2026/01/Discerning-trader.pdf)).

## A tighter stop changes how often a trade wins, and little else

She keeps a small, fixed stop. What does that do to the results? The next figure takes 916 breakouts of the first hour on the S&P 500 fund, long and short, and lets the stop move. Nothing else changes. This is one index fund. A single stock with news behind it moves differently and needs its own test.

```figure
{ "kind": "custom", "module": "linda-raschke-dial", "title": "Move the stop",
  "sub": "916 first-hour breakouts on the S&P 500 fund, sold at the close unless stopped. Three points in S&P futures were about 0.2% of the price when she named them in 2000",
  "height": 590, "alt": "With no stop, 49% of the trades win and the average result is about zero. With a stop of 0.2% of the price, 31% win. With a stop of 0.05%, 9% win, with 51 losses in a row. The average result per trade stays between plus 0.00% and minus 0.02% at every distance.",
  "table": { "head": ["Stop, % of price", "Won", "Average trade", "Longest losing run"], "rows": [["0.05", "9%", "−0.02%", "51"], ["0.10", "17%", "−0.02%", "25"], ["0.20", "31%", "−0.01%", "21"], ["0.50", "44%", "0.00%", "17"], ["1.00", "48%", "−0.02%", "8"], ["None", "49%", "−0.02%", "7"]] },
  "data": { "start": 3, "cost": 2, "stops": [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 0], "sets": [{ "name": "First hour", "t": __DIAL__ }],
    "presets": [["Very tight, 0.05%", 0, 5], ["Her 3 points, 0.2%", 0, 20], ["0.5%", 0, 50], ["No stop", 0, 0]] },
  "note": "958 days between September 2019 and December 2026, with gaps; costs of 0.02% a trade. The trade is closed at the stop price; a jump through it would cost more. In the minute of the purchase the stop counts only if that minute closes beyond it. Counted against the trader, the tightest stop wins 7% and averages −0.04%; from 0.2% on nothing changes.",
  "source": "Computed from one-minute bars of the consolidated tape" }
```

On these trades the stop decides the shape of the results: many small losses and a few large wins, or the reverse. It does not create a profit where the entry has none. A trader with a tight stop needs an entry that is right quickly, and the nerve for twenty losses in a row.

She has made the point about losing runs herself. A pattern that wins 60% of the time, she said in 2004, has about a 90% chance of five straight losses within 200 trades. The exact figure is 71%, which is still most of the time. In 2005 she advised placing the first stop well outside the noise, because a tight one gets hit by ordinary jiggles ([SFO](https://lindaraschke.net/wp-content/uploads/2026/01/Rashke_0406.pdf)).

Her second stop is a clock. "Prove it or lose it!" says her manual: a trade that is not in profit after a set time is closed. The time is about one average swing of the chart in use: roughly 30 minutes on a 10-minute chart, less on a faster one ([Active Trader, 2004](https://lindaraschke.net/wp-content/uploads/2026/01/raschke0204.pdf)). This one can be tested too.

```figure
{ "kind": "bar", "title": "On the index fund, five minutes was too soon to give up", "sub": "S&P 500 fund only. Trades not in profit after so many minutes: what they earned from then on if they were kept, in R",
  "x": ["5 min", "10 min", "15 min", "30 min", "60 min"], "unit": "R", "dp": 2,
  "series": [ { "name": "Breakout of the first 5 minutes", "values": [0.29, 0.21, 0.24, -0.04, -0.10] }, { "name": "Breakout of the first hour", "values": [-0.01, 0.01, -0.04, -0.07, -0.04] } ],
  "note": "Above zero, closing the trade was a mistake; under zero, it saved money. S&P 500 fund, stop at the other side of the range. Between 91 and 464 trades behind each bar; the standard error is about 0.1R for the 5-minute breakout and 0.04R for the first hour.",
  "source": "Computed from one-minute bars" }
```

At 30 minutes the clock helped a little. Applied to every first-hour breakout it moved the average from −0.03R to 0.00R, most of it on the long side. That is about twice its standard error, and it is the best of several clocks tried, so chance can explain it. Applied after five minutes to the fast breakout of the first five minutes, it cost 0.12R a trade: many of the good ones dip first. Both effects have the same sign in 2019–2022 and in 2025–2026. For the fast breakout, the 30-minute clock does not: it helped in the first period and hurt in the second. 

All this is one index fund on 958 days. It is no evidence about opening range breakouts in single stocks, on 1-minute or 5-minute charts. A fund averages 500 companies, while a stock in play has its own news, volume and spread. The question carries over. The numbers do not.

> [!evidence] Size, adding, and how she gets out
> - **Size.** One unit per market, more only when a trend gains speed, less when prices swing more. In stocks, no more than 2% of capital at risk ([2003](https://web.archive.org/web/20030210191756/http://www.lbrgroup.com/index.asp?page=FAQ)). Futures: $500 a contract. She has not stated her risk per futures trade as a share of the account.
> - **One position worked out.** With $100,000 and 2% at risk, the American Express trade above allows 843 shares: an entry at 76.06, a stop at 73.69, 2.37 at risk per share. The old high was a gain of 1.6R, the close of 3 July 2.9R.
> - **Orders.** By her own count about nine trades in ten go in at the market. The waiting orders of this note belong to the named patterns and to breakouts; in a quiet range she uses limit orders (Active Trader, 2000).
> - **The price of a small target.** With a 3-point stop, a target of 0.75 point needs 80% winners before costs and 89% after costs of 0.35 point (computed; the cost is an assumption). It is why she insists on buying at the bid and selling at the offer more than half the time.
> - **No averaging down.** She did it in the 1980s. She stopped when she began to manage money and says the swings in her account fell to a fifth (Active Trader, 2000).
> - **Two pieces.** Half at the objective, the rest with the trend. A scalp, a trade for a quick small gain, goes out in one piece.
> - **Overnight.** Winners may stay. Losers never do. In 2000 she planned to be out of everything at each quarter end.
> - **After losses.** No daily limit that sends her home. The position gets smaller. After a long run of gains she trades less, never larger.
> - **The clock in her own words.** In July 1997 Eaton, another of her examples, fell back almost to its 20-day average and then stood still for five sessions. There was "no reason to be in this trade", she said. It fell by as much as 4.9% in the next two days and stood at a new high six sessions after her remark. A time stop saves slow losses and gives up some late winners.

## The evening decides the morning

She plans when nothing is moving. For decades she has written down by hand, every evening, the closing prices of about 25 markets with a few momentum readings. She rarely looks at them again. If she skips it, she wrote in 2004, she does not trade as well the next day ([SFO](https://lindaraschke.net/wp-content/uploads/2026/01/SFO_July04.pdf)).

```figure
{ "kind": "flow", "title": "Her day, from one close to the next",
  "note": "Put together from interviews and articles of 1993 to 2017. Details changed over the years, the order did not.",
  "steps": [
    ["After the close: write it down", "Every trade, the capital left, the open positions."],
    ["Evening: numbers by hand", "Closing prices of about 25 markets, momentum, breadth. Quiet or wild?"],
    ["Evening: the plan", "Three to five ideas. For each: buyer or seller first, the level, the stop. About half ever trigger."],
    ["Before the open: nothing new", "Machines checked, a test trade. No research, no calls."],
    ["First two hours: carry it out", "The first 15 to 30 minutes show whether it is a trend day or a range day."],
    ["Later: less", "Only planned trades. Then horses, and the evening again."]
  ],
  "source": "Active Trader (2000, 2004); SFO (2004); Stocks & Commodities (1993); CMC Markets", "sourceUrl": "https://lindaraschke.net/wp-content/uploads/2026/01/SFO_July04.pdf" }
```

The same article holds two surprises. For all her records, she keeps no statistics on her own trades, no win rate and no average win, because they make her anxious. She watches the account from month to month. And she puts "very little value" on any research with fewer than 200 cases.

By that second rule, her own patterns on a single market fall short. The Holy Grail gave 105 trades on the S&P 500 fund in 33 years.

She also expects patterns to die. Scalping the gap between bid and offer by hand had almost disappeared by 2005, she wrote: when a trader finds the key, the lock is changed. Her best research, by her account, came after losing periods.

> [!more] How she reviews the trader: four exercises that cost nothing
> - **Circle the reactions.** Log every trade for three days, circle those that were reactions and not plans, and add up what the circled ones cost ([CMC Markets transcript](https://assets.cmcmarkets.com/pdfs/theartfultrader-transcription_episode3cmc.docx.pdf)).
> - **Look at what came before.** When three weeks of profit go in two days, find the event before it. It is often a new high in the account, or a distraction outside trading ([SFO, 2003](https://lindaraschke.net/wp-content/uploads/2026/01/SFO_raschke_0803.pdf)).
> - **Twenty more examples.** Print the ten favourite patterns, then find 20 further cases of each by hand and note how each ended.
> - **A friend with the statement.** Someone who sees the daily result and says one thing only: whether the plan was followed. Wanting an opinion on a position is, to her, the sign to close it.
>
> Asked by Schwager about women as traders, she said that being one had never held her back, and that women seemed to her less likely to use trading as an ego trip. It was one trader's impression in 1992.

## One number survives from the money she managed

What did all this earn? In 1992 she told Schwager that about 70% of her trades won, with an average gain of $450 a contract and an average loss of just over $200. Those are her own figures, from before the patterns were printed, and nobody checked them.

The first edition of this note said that no return had ever been published. A scan on her own site corrects that. In September 1997 the magazine Financial Trader reported that her advisory business "showed a net gain of 116 percent" over three and a half years to October 1996, with at most $34.5m under management.

That is 24.6% a year. The S&P 500 with dividends made roughly 70% over a similar stretch, about 16% a year (computed; the exact months are not given). It is a good result, if the figure is right. The magazine names no source, and the yearly numbers and the falls on the way are missing.

> [!evidence] What is claimed, who says it, and what could be checked
> | Claim | Who says so | Checked |
> |---|---|---|
> | Floor trader from 1981 on two exchanges | Herself, Schwager | Told the same way for 30 years; no exchange record sought |
> | 70% winners, $450 against $200 | Herself, 1992 | No. In 2004 she wrote that she keeps no such statistics |
> | +116% in 3.5 years, at most $34.5m | Financial Trader, 1997 | No document behind it found |
> | Her later fund ranked 17th of 4,500 over five years by BarclayHedge | [Her biography](https://lindaraschke.net/bio-linda/) | No. The year, the return and the list were not found |
> | About $145m managed at the peak | [Traders Magazine, 2014](https://www.tradersmagazine.com/departments/buyside/lbrs-raschke-says-trading-options-provides-more-bang-for-the-buck/), an estimate | No |
> | Advisor from 1992, fund operator from 2002, both ended 2015 | Herself | Not verified: the regulator's [public register](https://www.nfa.futures.org/BasicNet/) could not be read by script |
> | An S&P scalp with 66% winners by rule and 90% live, as counted by members of her paid trading room | Her old site, 2003 | No. It is a seller's count of its own product |
>
> In 2005 she described herself as principal trader of the Granat Fund and president of its operator, LBR Asset. No regulatory or court matter involving her turned up in the searches for this note. That is weaker than a look at the register.
>
> Grades used in this series: record **C** (self-reported), method **M1** for the named patterns (tested by independent researchers, with results that disagree; the first edition said M3, untested). The scale is explained in the [method post](/research/investor-styles-method).

> [!evidence] The case against her, and five common misreadings
> No named critic was found. The record itself raises these points.
>
> - **Win rates from the seller.** The highest ones come from her paid services.
> - **The rules are sold by others as systems.** She has always said that she uses them as signals and manages the trade by judgment. Her old site stated that she had no part in courses built on her material.
> - **The written method is not the early one.** In 1992 she bought into falls and nursed bad trades to a better exit. By 2000 she traded pauses within trends, with less borrowed money.
> - **The floor cannot be copied.** For six years she was paid the spread and saw the orders arrive.
>
> **Misread:** any touch of the average is a Holy Grail (it needs a strong trend first, and usually there is one per trend); Turtle Soup calls the bottom (it is a trade of days); she is only a scalper (she says most of the profit comes from a few trades that run); judgment means no rules (entry, stop, size and plan are fixed before the open); the book is out of date and so is she (she was still teaching and trading in [October 2026](https://www.fxstreet.com/education/how-market-wizard-linda-raschke-finds-the-best-trade-of-the-day-step-by-step-breakdown-video-202610071327)).

## What carries over is the clock, the count and the log

**Day trading.** Her clock deserves a test in any log of opening range trades, because the figures here come from the S&P 500 fund alone and single stocks may behave in the opposite way. On that fund a breakout of the first five minutes was worth keeping when it stood at a loss after five, and a first-hour breakout without profit was, by a small margin, worth closing after 30. The narrow day before, a popular filter, made no visible difference. Yesterday's wide range said more about today's.

A stop should be judged by the average result in R and by the longest losing run. The win rate alone only says how close the stop is.

**Swing trading.** The pause to the 20-day average is still a popular way to join a leading stock. In large, old companies the plain rule has not paid for thirty years, and on the short side it has been costly. Whoever uses it needs something the rule does not have: a better list of stocks, a better day, or a better exit. The number to beat for purchases is between −0.04R and +0.08R, depending on how the first day is counted.

> [!test] Four tests for a trade log or for price history
> - Mark every opening range trade by its profit or loss at 5, 15 and 30 minutes. Compare what the losing ones earned from that moment on. On the S&P 500 fund it was +0.29R after 5 minutes and −0.04R after 30 for the fast breakout; a log of single stocks may well differ.
> - Tag each trade with the range of the day before, as the narrowest of seven, the widest of seven or neither. Compare the averages in R.
> - Among leading growth stocks, buy the first touch of the 20-day average with the trend reading above 30, by the rule in this note. It has to beat +0.08R after costs, the kinder of the two counts, and it has to beat the same purchase with a reading under 20.
> - Circle the unplanned trades of three days and add them up. Her claim is that the total is negative.

**Investing.** Little of this concerns a long-term investor, with one exception. A pattern that gained on paper for three decades in some of the largest companies in the world stopped within a few years, and no bell rang. An index fund does not depend on any pattern going on.

The names made her famous. The page she fills in every evening has no names on it, only prices, copied by hand.

> [!evidence] Sources, methods, and what was not opened
> - **Her own words:** Schwager's interview (1992); Stocks & Commodities (1993); AIQ Opening Bell (1997); Active Trader (2000, two in [2004](https://lindaraschke.net/wp-content/uploads/2026/03/raschke_pt2_0304.pdf)); articles in SFO (2003, 2004, 2005); her course manual and old site in archived copies; the first chapter of *Trading Sardines*; a CMC Markets transcript.
> - **New in this edition:** the magazine report of 1997, the SFO articles of 2004 and 2005, the two published tests of the setups, the court record that dates the Cities Service bid, and all tests of the rules.
> - **Prices:** Yahoo Finance daily bars; one-minute bars from Alpaca's consolidated feed for 958 days. Dividends are left out of the trades.
> - **Not opened:** *Street Smarts* itself, chapters 2 to 46 of *Trading Sardines*, two scanned interviews on her site, a MarketWatch interview of November 2025, the futures register.
> - **Further reading:** the [trading styles primer](/research/trading-styles-primer) for costs and losing runs; [Jesse Livermore](/research/jesse-livermore), who is on her reading list; [Paul Tudor Jones](/research/paul-tudor-jones) and [Steve Cohen](/research/steve-cohen) for short-term trading at fund scale.

*This is a study of a trading method. It is not advice to buy or sell anything.*
