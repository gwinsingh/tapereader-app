---
title: "Mark Minervini: his chart pattern, tested on 20,220 breakouts"
date: 2026-11-29
updated: 2026-12-26
edition: 2
short: Mark Minervini
tags: [research, profile, trader-styles, momentum, technical]
series: trader-styles
summary: Mark Minervini won a trading contest in 2021 with a gain of 334.8%, published by the organiser, and is known for one chart pattern. This note tests the pattern, his selling rules and his rule for position size on ten years of US stocks, failed companies included, and keeps his verified results apart from his own claims.
hook: One year, +334.8%, was checked by a contest organiser. Ten years of breakouts, failed companies included, show what his famous pattern does by itself.
accent: "#7b2d5e"
accentDark: "#e59ac8"
cover: mark-minervini-cover
coverAlt: Daily price bars of Netflix from April to November 2009. Three shaded bands mark three pullbacks of 27.8%, 17.7% and 8.1%, each clearly shallower than the one before. On 15 October the price leaves through the top of the smallest band.
vault: Studies/35 Trader Styles/20 Profiles/Mark Minervini
---

> [!short]
> - Minervini buys strong stocks when their swings get smaller and smaller, at the moment the price breaks out of the last small swing. He accepts a loss of about 5% on a purchase, and no more than 10%.
> - Tested here on **20,220 breakouts** in US stocks since 2017: those from his tightening pattern did no better than the others. Just under one in three gained 10% before losing 5%, a little short of break-even. A computer chose them. His own choice among charts was not tested.
> - The average hid everything. In a simulation that let gains run, **two trades out of 5,457 made almost two thirds of the profit**.
> - Selling half at a gain of twice the risk was the better choice in **62 of 100** trades that got that far, and almost none of them ended with nothing. It still cost as much as the whole average profit, because the other 38 held the big winners.
> - One year of his record carries a percentage published by someone else: **+334.8% in 2021**, by the organiser of the contest he won. The famous 220% a year of the 1990s is his own figure.
> - What carries over: moving the stop to the entry price after a gain of three times the risk cost almost nothing. Doing it after one was expensive.

## Thirty-two cents decided one of his own examples

On Monday 25 January 2010 the shares of Netflix fell to $48.52. Someone who had bought them by Mark Minervini's rules had paid $48.20 in October, had been up 28% in November, and had moved the [stop](def:stop) up to $48.20 so that a gain could not become a loss. The gain was gone. The stop was 32 cents away.

Two evenings later Netflix [reported its results](https://www.sec.gov/Archives/edgar/data/1065280/000119312510014259/). The next morning the shares opened 21% higher. In July 2011 they stood at $298.73.

Minervini's 2013 book says that he was buying Netflix in October 2009. It does not give his price or say when he sold. The bars show what his rules would have met on the way.

```figure
{ "kind": "replay", "title": "Netflix: three pullbacks, one purchase, 32 cents",
  "sub": "Daily bars, prices as traded. The entry follows his rule, a price above the high of the last pullback. The stop drawn is the first one, 5% lower, the average loss he aims for. His own prices are not known.",
  "symbol": "NFLX", "name": "Netflix", "from": "2009-04-01", "to": "2010-04-30", "start": "2009-05-14", "log": false,
  "trade": { "side": "long", "entry": 48.2, "stop": 45.79 },
  "levels": [["h@2009-09-22", "The line to watch, {h@2009-09-22}", "2009-09-22", "2009-10-15"]],
  "steps": [
   { "at": "2009-05-14", "ring": "l", "say": "The first pullback ends at {l}, **27.8%** under the April high. Those who wanted to sell have had their chance." },
   { "at": "2009-09-03", "ring": "l", "say": "The second one ends at {l}. From high to low it measures **17.7%**." },
   { "at": "2009-10-02", "ring": "l", "say": "The third is only **8.1%** deep, and just {vx} the usual number of shares changes hands. To Minervini this means that the sellers are used up. The line to watch is the last high, {h@2009-09-22}." },
   { "at": "2009-10-15", "act": "buy", "ring": 48.2, "say": "The price goes through the line on {vx} the usual volume. This is his moment to buy. One R, the amount at risk, is $2.41 a share." },
   { "at": "2009-10-23", "say": "The morning after the quarterly results: {chg}. At the high of the day, {h}, the gain passed 3R. His 2013 book now moves the stop up to the entry price." },
   { "at": "2009-11-18", "ring": "c", "say": "The highest close of the year, **{c}**. The gain is more than 5R.", "ask": { "q": "The stock has risen 27% in five weeks. What now?", "options": ["Sell it all", "Sell half", "Hold, with the stop at the entry price"], "best": null, "after": "By 25 January the price had fallen to {l@2010-01-25}. Whoever sold in November was right for ten weeks." } },
   { "at": "2010-01-25", "ring": "l", "say": "The low is **{l}**. The stop at {h@2009-09-22} survives by 32 cents. A buyer who had waited for the close of the first day, at {c@2009-10-15}, and raised the stop to that price is out with nothing." },
   { "at": "2010-01-28", "say": "Results came the evening before. **{chg}** in one session. No rule on this chart knew it was coming." },
   { "at": "2010-04-30", "say": "{c}, about 21R. The price never came back to the stop, not even after the collapse of 2011." }
  ],
  "source": "Yahoo Finance daily bars; Minervini, Trade Like a Stock Market Wizard (2013) for the purchase and the rule" }
```

One example can be made to show anything. The rest of this note asks what happens when the same rules meet every stock.

## He waits until a stock has nothing left to sell

Minervini has traded his own account since 1983 and today sells books, a subscription and a yearly workshop. His method has four parts. The stock must already be strong. It must go quiet. The loss is fixed before the purchase. The size of the bet depends on how the last bets went.

**Strong** means eight conditions that he calls the trend template. In short: the price stands above its averages of 50, 150 and 200 days, the averages are in that order and the longest one is rising. The price is within 25% of its high of the year, and the stock has beaten at least 70% of all others.

**Quiet** is the pattern on the cover. After a rise, a stock pulls back several times, and each fall is about half as deep as the one before, give or take. Fewer shares trade. His reading is that everyone who wanted to sell has sold. He buys when the price passes the high of the last small pullback, the [pivot](def:pivot).

**The loss** is never more than 10%, and 5% to 6% on average. With 1.25% of the account at risk and a stop 5% away, the arithmetic gives a position of a quarter of the account.

> [!evidence] The eight conditions, checked on Netflix the day it broke out
> | The condition, in other words | Netflix, 15 October 2009 |
> |---|---|
> | Price above the 150- and the 200-day average | $50.35 against $43.09 and $41.06 |
> | 150-day average above the 200-day | Yes |
> | 200-day average rising for at least a month | $41.06, from $39.00 |
> | 50-day average above both | $45.06 |
> | Price above the 50-day average | Yes |
> | At least 30% above the low of the year (25% in the 2017 version) | 181% |
> | No more than 25% under the high of the year | 1.1% |
> | Strength rank of at least 70, better 80 or 90 | No rank at hand. The share had risen 123.7% in a year, the S&P 500 20.8% |
>
> The conditions are from chapter 5 of *Trade Like a Stock Market Wizard* ([library record](https://archive.org/details/tradelikestockma0000mine)). The idea of buying only in the second of four stages, the advance, comes from Stan Weinstein's book of 1988. The strength rank was invented by [William O'Neil](/research/william-oneil).
>
> **Then growth.** He wants earnings that are speeding up, and mostly avoids companies that depend on the economic cycle ([Stockopedia, 2017](https://www.stockopedia.com/academy/articles/secrets-stock-market-wizard-minervini)). **Then the base.** He counts how many bases the advance has already had. The first two after a market correction are the best, the fifth and sixth fail very often, by his account.

> [!more] His rules for the stop, the size and the sale
> | Part | His rule |
> |---|---|
> | Entry | The pivot of the last pullback; an earlier one inside a cup, before the handle forms; a double bottom whose second low undercuts the first; a stock that doubles within eight weeks and then rests for three to six |
> | After the breakout | 40% to 50% of breakouts come back to the pivot or just under it, by his account. He calls that normal if the stock recovers within a week or two |
> | First stop | At most half of the average gain he is really achieving, never more than 10%. Sometimes in thirds: 3%, 5% and 8% |
> | Volatile stock | No wider stop. He rejects that advice |
> | Risk per trade | 1.25% to 2.5% of the account |
> | Positions | 4 to 8, the best at 20% to 25% each. A new one often starts at 5% to 10% |
> | Adding | Only above the entry price, never below |
> | Break-even | Stop to the entry price after a gain of three times the risk |
> | Selling into strength | After 25% to 50% in one to three weeks; seven up days in ten; the widest day of the whole advance |
> | Selling into weakness | Heavy volume back into the base; three or four lower lows in a row; a close under the 50-day average on heavy volume; the largest one-day or one-week fall of the advance |
> | Undecided | Sell half |
> | Before earnings | A large position only with a gain of about 10% in hand |
>
> Sources: the 2013 book, chapters 10 to 13, read in the original. The sizes, the thirds and the selling signals are from *Think & Trade Like a Champion* (2017), read through a [reader's detailed notes](https://vivekkpatel.github.io/Books/Trade/Think%20and%20Trade%20like%20a%20Champion.html).
>
> **A quick sale of his own.** He told Business Insider that he bought the steel maker Nucor on 9 August 2021 and sold it on 13 August ([Business Insider, 20 Aug 2021](https://www.businessinsider.com/trading-strategy-veteran-stock-trader-mark-minervini-volatility-contraction-pattern-2021-8)). Between those two closes it rose 17.1%. By early October it traded under the purchase price.

## Four times his screen was empty, each time near a low

How many stocks pass the template at any time? For this note the eight conditions were run every day from 2017 to December 2026 on every US-listed share with enough trading, about 1,500 of them on an average day. Companies that later went bankrupt or were bought are included.

```figure
{ "kind": "story", "title": "How many large US stocks pass his screen", "sub": "Share of stocks that meet all eight conditions, percent. Each point is the lowest day of the month.",
  "source": "Computed for this note from daily bars of all US-listed shares (Alpaca), January 2017 to December 2026",
  "graphic": { "kind": "line", "unit": "%", "x": @@BX@@, "xName": "Month", "series": [{ "name": "Stocks that pass", "values": @@BY@@ }] },
  "steps": [
   { "say": "On an average day **18 in 100** pass. In ten years it never went above 27.", "focus": null },
   { "say": "24 December 2018: **14 stocks out of 1,354**. The S&P 500 made the low of that fall on the same day.", "focus": { "from": "Oct 18", "to": "Feb 19" } },
   { "say": "16 March 2020: **12 out of 1,267**. The low came five sessions later.", "focus": { "from": "Feb 20", "to": "May 20" } },
   { "say": "17 June 2022: **18 out of 1,522**. This time the index fell another 2.7%, in October.", "focus": { "from": "Apr 22", "to": "Oct 22" } },
   { "say": "8 April 2025: **28 out of 1,588**. Again the day of the lowest close.", "focus": { "from": "Mar 25", "to": "Jun 25" } },
   { "say": "In 2026 the autumn fall took the share to 11%. It never came near zero.", "focus": { "from": "Sep 26", "to": "Dec 26" } }
  ] }
```

Four times in ten years fewer than 2 stocks in 100 passed. Each time the index was at its low or close to it, and a year later it was 19% to 66% higher. When 15 in 100 passed again, the S&P 500 had already gained between 14% and 43% from its low.

That is the price of the filter. It keeps a trader out of falling stocks, and it opens the door after the first part of the recovery. Four cases in one good decade prove no rule. The long declines of 2000 to 2002 and 2008 are not in this data.

Did the stocks that passed do better afterwards? Slightly. Over the next three months they gained 1.0 percentage point more than the rest on average, and they led in 74 of 116 months. The difference is too small and too uneven to be sure of.

> [!evidence] His claim about the great winners, and what the data say
> He says that 99% of the biggest winning stocks of the past century made their largest move above a rising 200-day average ([MarketWatch, 19 Apr 2025](https://financial-competitions.com/s/99_-of-the-biggest-winning-stocks-share-this-criteria-says-investing-legend-Mark-Minervini-MarketWat.pdf)). The count behind it is not published. It looks back from the winner. A buyer has to look forward. Another count of his has no published data either: a former market leader that has topped has, he says, an even chance of falling 80%.
>
> At the end of each month from January 2017 every stock was sorted by whether it passed, and followed for six months.
>
> | | All stocks | Stocks that then doubled within six months |
> |---|---|---|
> | Above a rising 200-day average at the start | 48.1% | 48.9% |
> | Passed the whole template at the start | 18.0% | 24.9% |
>
> Half of the doublers started under that line. The chance to double was 3.2% for a stock that passed and 2.1% for one that failed. The chance to fall 30% was 20% and 19%. The two counts do not contradict each other: a stock that doubles soon gets above its average, so the answer depends on the day at which the move is said to begin.
>
> **An earlier test** by a seller of screening software bought the 20 strongest stocks that passed, and sold under the 200-day average. Nasdaq-100 members since 2000: 12.3% a year against 8.4% for the index fund, all of it from staying out in 2000 to 2002. S&P 500 members: 7.9% against 8.2%. Russell 2000 members since 2006: 3.8% against 8.2%. All liquid stocks: nothing in 26 years ([MarketInOut, 21 Oct 2026](https://www.marketinout.com/blog/minervini-trend-template-backtest-markets)).
>
> Studies of whole portfolios do support buying strength near the high of the year ([George and Hwang, 2004](https://doi.org/10.1111/j.1540-6261.2004.00695.x)). They describe hundreds of stocks at once, before costs.

## The famous pattern did no better than any other breakout

The first edition of this note, in November, looked for a published test of the shrinking-pullback pattern and found none. It printed a hypothesis: [breakouts](def:breakout) from a tightening base should reach a gain of twice the risk, before the stop, more often than other breakouts. This is the result.

A computer read the evening chart of every stock that passed the template. A base counted as tightening when the last pullback was at most half as deep as the one before and fewer shares than usual changed hands. The purchase came when the price crossed the pivot. The stop was 5% lower, the target 10% higher.

```figure
{
 "kind": "bar",
 "title": "The year decides. The pattern does not",
 "sub": "Share of breakouts that gained 10% before they lost 5%, percent, by year of purchase. With these two distances 33.3% is break-even before costs.",
 "unit": "%", "dp": 0,
 "x": ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
 "xName": "Year",
 "series": [
  { "name": "Tightening base", "values": [39.6, 27.3, 36.9, 38.2, 24.8, 18.6, 32.2, 30.3, 35.3, 32.1] },
  { "name": "Any other base", "values": [42.2, 28.1, 34.5, 34.6, 28.8, 21.4, 31.8, 36.3, 29.9, 32.2] }
 ],
 "note": "All years: 31.5% of 6,028 tightening bases and 32.2% of 14,192 others. 2026 covers purchases to early July, so that every trade has had time to end.",
 "source": "Computed for this note from daily bars of all US-listed shares, delisted ones included"
}
```

The two groups cannot be told apart. A stock that passed the template, bought on any random morning, reached the target in 33.1% of cases, and any liquid stock at all in 34.6%. In nine other versions of the test, with wider stops, larger targets or a demand for heavy volume, the tightening base came out slightly behind in seven and slightly ahead in two. The largest gap was 0.07R.

His own wording is looser than the computer's: "about half". So the test was repeated with every pullback at most 70% as deep as the one before. The answer stayed the same, 32.3% against 31.9%.

Look at 2021. It was his great year. The same pattern, bought without judgement, lost money: one breakout in four reached its target. From January to April, when his account gained 178%, the average result was a loss of a quarter of the amount risked.

This is a test of a shape, bought every time a computer saw it. It is no test of Minervini, who looks at hundreds of charts and buys a few. The shape alone does not explain his year. What remains is what the shape leaves out: which of the many candidates he took, how much he put on them, how fast he left. In 2001 he told his first interviewer himself that the patterns were not what mattered.

> [!evidence] The test in detail: rules, ranges, and nine ways to change it
> **Written down first.** The rules were fixed before any result was seen. **Data:** raw daily bars of all US-listed common shares and foreign shares traded in the US, December 2015 to 24 December 2026, adjusted for splits; 3,779 companies were large enough at some time, and 1,150 of them no longer trade. **On a given day** a share counted if it cost at least $12 (he avoided cheaper ones), had a year of history and traded $20m a day.
>
> **The base** was read from the bars up to the evening before: the highest price of the last 26 weeks, at least three weeks old, then the lowest price since, the highest after that, and so on. A pullback needed 3% of depth. **The fill** was the pivot, or the opening price if higher, plus 0.1%. If a bar touched both stop and target, the stop counted first. Gaps were filled at the open.
>
> | Average result in R | Tightening | Other |
> |---|---|---|
> | As planned: 5% stop, 10% target | −0.06 | −0.03 |
> | 95% range, resampled by month | −0.12 to 0.00 | −0.09 to 0.04 |
> | Low of the first day forgiven when its order is unknown | 0.01 | 0.06 |
> | Stop 8%, target 16% | 0.04 | 0.08 |
> | Stop 3%, target 6% | −0.22 | −0.20 |
> | Stop 5%, target 25% | 0.05 | 0.07 |
> | Stop under the last low, target 2R | 0.01 | 0.08 |
> | Bought at the close of a day with 1.5 times the usual volume | 0.05 | 0.03 |
> | Only while the index is above its 200-day average | −0.05 | −0.01 |
> | Only while it is below | −0.10 | −0.13 |
> | Opened above the pivot | 0.04 | 0.08 |
>
> **What daily bars cannot see.** On 8% of the entry days the price touched both the entry and the stop, and nobody can tell from a daily bar which came first. With a stop of 2% or 3% this doubt is larger than the result, so the test says nothing about very tight stops.
>
> **A looser reading**, closer to his books: every pullback at most 70% of the one before, the first 10% to 35% deep, the last at most 10%. 5,463 bases reached the target in 32.3% of cases (−0.04R), the other 14,757 in 31.9% (−0.03R). With three or more pullbacks: 32.9% of 715. The computer also misses swings that the eye counts. In Netflix it found two pullbacks, 27.8% and 8.1%, where the cover shows three.
>
> **What it does not test.** His eye, his reading of the company, his choice among a day's candidates. The pattern here is a translation into numbers, and another translation could differ. Last pullbacks deeper than 10% did clearly worse (−0.30R, 608 cases); that was noticed afterwards, so it is an idea to test and no finding.

```figure
{ "kind": "price", "title": "The pattern complete, and then a gap through the stop",
  "sub": "Nucor, August 2021 to January 2022, daily bars. An example chosen for this note, not a trade by Minervini.",
  "symbol": "NUE", "name": "Nucor", "from": "2021-08-02", "to": "2022-01-28",
  "marks": [
    ["2021-11-08", "note", "High {h}: the pivot.", "h"],
    ["2021-11-22", "buy", "Through the pivot on {vx} the average volume, close {c}.", "c"],
    ["2021-11-26", "sell", "{bars:2021-11-22,2021-11-26} sessions later the first trade of the day is {o}, under the stop.", "o"]
  ],
  "levels": [
    ["h@2021-11-08", "Pivot, {h@2021-11-08}", "2021-11-08", "2021-11-22"],
    ["l@2021-11-22", "Stop, {l@2021-11-22}", "2021-11-22", "2021-11-26"]
  ],
  "spans": [
    ["2021-08-13", "2021-09-21", "1st: {size:2021-08-13,2021-09-21} on closes"],
    ["2021-11-08", "2021-11-15", "2nd: {size:2021-11-08,2021-11-15}"]
  ],
  "note": "A planned loss of 4.9% became 7.8%. The stock then rose to $187.90 by April 2022. In the test about 8 in 100 tightening-base trades met such a gap." }
```

## Selling half is right more often than not, and still costs money

Minervini likes to sell while a stock is still rising. When in doubt he sells half. This is where many traders hurt most: a good gain that melts back to nothing. The same purchases can answer what each cure costs.

Here are 5,457 breakouts from tightening bases, bought from 2017 to 2025, each with a stop 5% below. One [R](def:r) is that 5%. The buttons change only the way out.

```figure
{
 "kind": "custom",
 "module": "mark-minervini-exits",
 "title": "Same purchases, another way out",
 "sub": "How the 5,457 trades ended, in R. Columns: the chosen exit. Dashed outline: never sell early, keep the first stop, leave when the price closes under its 50-day average.",
 "height": 640,
 "alt": "A chart of how 5,457 simulated trades ended, with buttons for the exit rule. Two thirds end near a loss of 1R under almost every rule. Selling half at 2R removes nearly all trades that were ahead and ended with nothing, and lowers the average result from plus 0.07R to minus 0.01R.",
 "data": { "presets": [["Let it run", 0, 2, 0, 1], ["Half at 2R", 0.5, 2, 0, 1], ["All at 2R", 1, 2, 0, 1], ["Stop to entry after 1R", 0, 2, 1, 1], ["His rule: after 3R", 0, 2, 3, 1]], "G": @@G@@ },
 "table": { "head": ["Way out (rest under the 50-day average)", "Average", "Made money", "Were up 2R, ended with nothing or a loss", "Longest losing run"], "rows": @@GT@@ },
 "note": "A simulation. Every signal was bought without judgement, and fills are 0.1% worse than the price. The account holds five positions at most, risks 1% on each and picks among the day's signals by chance; its figures are the middle of 100 such accounts, and its worst fall counts sold shares only.",
 "source": "Computed for this note; assumptions in the fold below"
}
```

**What the partial buys.** Of the trades that got to 2R, 26% later ended with nothing or a loss. With half sold there it is under 1%, because the first half has already paid for the second. In 62 of 100 such trades selling half was the better choice, by 0.9R on average. More trades make money, 30% against 22%, and the longest losing run shrinks from 23 to 19.

**What it costs.** In the other 38 trades it gave up 2.3R on average. Over all purchases the result falls from +0.07R to −0.01R, so the cost was as large as the whole profit. The worst fall of the account hardly changed: 53% without the partial, 54% with it. The partial calmed the single trade. It did not protect the account in a bad market.

The reason is in the far right column. The best 273 trades, one in twenty, averaged 10R. The other 5,184 lost half an R on average. Two purchases in July 2025, Lumentum and Ciena, made 251R between them, 64% of the total. A [much longer study](https://concretumgroup.com/does-trend-following-still-work-on-stocks/), of US stocks since 1950, found the same shape: under 7% of the trades made most of the money.

These purchases were made without judgement and left by one fixed rule. A trader with fewer giant winners pays less for an early sale, and one with more pays more. Only a log can say which.

**The stop at the entry price** has a finer answer. After a gain of 1R it cost as much as selling half: too many good trades dip once before they go. After 3R, the point named in his book, it cost 0.01R, too little to tell from nothing. It is a cheap rule and no cure for melting gains. With it, 31% of the trades that reached 2R ended with nothing, against 26% without it, because some that would have recovered were closed at the entry price.

Early sales had their seasons. In the bad years 2018, 2021 and 2022 half at 2R lost less than holding on. In 2017, 2020 and 2025 it gave away a third to a half of the gain.

> [!evidence] How firm is this, and what would change it
> | Way out | Average | 95% range | Against letting it run |
> |---|---|---|---|
> | Let it run, exit under the 50-day average | +0.07R | −0.09 to 0.28 | |
> | Stop to entry after 3R | +0.06R | −0.11 to 0.25 | −0.01 (−0.02 to 0.00) |
> | Stop to entry after 2R | +0.03R | −0.11 to 0.18 | −0.05 (−0.09 to −0.01) |
> | Stop to entry after 1R | 0.00R | −0.13 to 0.15 | −0.07 (−0.14 to −0.01) |
> | Half at 2R | −0.01R | −0.12 to 0.10 | −0.08 (−0.16 to −0.01) |
> | Half at 2R, stop to entry | −0.03R | −0.13 to 0.07 | −0.10 (−0.20 to −0.02) |
> | All at 2R | −0.09R | −0.16 to −0.02 | −0.16 (−0.31 to −0.02) |
>
> The averages themselves are not safely different from zero. The differences between exits are firmer, because the same trades are compared. The order was nearly the same in three other versions: with all 18,538 breakouts, with the low of the first day forgiven, and with both. Forgiving the first day adds between 0.05R and 0.07R to every line.
>
> **Without the two largest winners** letting it run averages +0.03R and half at 2R −0.03R. The gap shrinks and keeps its sign.
>
> **Four assumptions changed**, by a second program written for the check. No share bought again while still held (4,611 trades): +0.05R against −0.03R. Costs of 0.3% on each fill: −0.02R against −0.10R, so no exit makes money. A stop of 8%: +0.07R against +0.03R, each in its own R. All 18,538 breakouts: +0.05R against −0.01R. The share of 2R trades in which selling half was better stayed between 61% and 64%.
>
> **The middle case.** Of the trades that reached 2R, the median ended at 1.7R with half sold and at 1.3R without. The average was 2.3R against 2.6R.
>
> The median trade loses the full amount under nearly every rule. The longest holding time is one year. Taxes are left out. The account counts a gain when a part is sold. Valued at every close, the worst fall is 60% when gains run and 57% with half sold at 2R.

## Size that follows results is a brake, and no engine

Minervini's answer to bad periods is called progressive exposure. He starts with small positions. Only if they make money does he go to half, to full, to borrowed money. When stops are hit he shrinks again. The idea needs no forecast. It needs one thing to be true: after a good run the next trades must be better than after a bad one.

In the simulated accounts they were not. After ten closed trades with a profit, the next trade averaged 0.01R. After ten with a loss it averaged 0.09R. The difference is noise, and it points the wrong way.

As a brake the ladder worked. Trading a quarter of the size until the last ten trades were in profit cut the worst fall from 53% to 34%. Trading half the size all the time did the same, with no rule at all, and earned slightly more.

```figure
{
 "kind": "hbar",
 "title": "How far the simulated account fell",
 "sub": "Worst fall from a high, percent of the account, 2017 to 2026. In grey: the gain a year.",
 "unit": "%", "dp": 0,
 "rows": [
  ["Steady size, 1% at risk", 53, "+1.2% a year"],
  ["Quarter size until the last 10 trades are in profit", 34, "+0.5%"],
  ["Steady size, 0.5% at risk", 31, "+1.6%"],
  ["The reverse: full size only after losses", 47, "+2.2%"]
 ],
 "highlight": ["Quarter size until the last 10 trades are in profit"],
 "note": "A simulation: five positions at most, chosen by chance among the day's signals. The middle of 300 accounts for each rule. Falls inside open trades are not counted.",
 "source": "Computed for this note"
}
```

There is a warning in this for anyone who uses a risk calculator. When the same trades were dealt in random order, the worst fall was 33%. In the order in which they happened it was 55%. Breakouts fail together, in the same weeks, because they all depend on the same market.

The simulated trader picks at random. Minervini does not. If a trader's own results do come in streaks, the ladder adds something. That is a question for a log, and the last section says how to ask it.

> [!evidence] The accounts, one by one
> | Size rule, 300 accounts each | Gain a year | Worst fall |
> |---|---|---|
> | Steady 1% at risk | 1.2% | 53% |
> | A quarter until the last 10 trades are in profit | 0.5% | 34% |
> | A quarter until the last 5 are in profit | −0.1% | 33% |
> | Half after a bad ten | 0.5% | 40% |
> | Steady 0.5% | 1.6% | 31% |
> | Steady 0.25% | 0.8% | 17% |
> | The reverse: full size only after losses | 2.2% | 47% |
>
> Exits: his break-even rule at 3R, the rest under the 50-day average. The middle account of 300 is shown. Looking back 3, 5 or 20 trades gave the same picture. So did a log of the whole market: after the best fifth of all four-week stretches the next breakouts averaged −0.08R, after the worst fifth also −0.08R.

> [!more] The arithmetic he teaches, in two small tables
> **Ten trades, every winner +15%.** Change in the money traded:
>
> | Average loss | 30% wins | 40% | 50% | 60% |
> |---|---|---|---|---|
> | 5% | +6.2% | +28.6% | +55.6% | +88.4% |
> | 7.5% | −11.9% | +9.6% | +36.2% | +69.3% |
> | 10% | −27.3% | −7.1% | +18.8% | +51.8% |
>
> When his winning rate falls, he makes the stop smaller. The table shows why: with a 5% loss, 27% of winners are enough; with 10% it takes 43%.
>
> **The way back.** A loss of 5% needs a gain of 5.3%. A loss of 10% needs 11.1%, 20% needs 25%, 40% needs 66.7%, 50% needs 100%.
>
> **Costs.** At 4.7 cents a share for buying and selling, a 5% stop on a $50 share gives up 1.9% of R. In the early 1980s he paid more than $175 a trade: on a $3,000 position that was 11.7% for the round trip.
>
> He puts his winning rate at about half (2001 and 2017). Nobody else has counted it.

## One year in forty-four carries someone else's number

Three kinds of evidence are usually mixed when his results are quoted. Here they are apart.

```figure
{
 "kind": "custom",
 "module": "mark-minervini-years",
 "title": "Who stands behind which year",
 "sub": "One square for each year since his first trade. Touch a year.",
 "height": 440,
 "alt": "Forty-four squares for the years 1983 to 2026. One, 2021, is filled: the contest organiser published the percentage. One, 1997, is striped: the organiser confirms first place, the percentage is his own. Five carry his own figures, twenty-four only his words, thirteen nothing.",
 "data": { "start": 2021,
  "classes": { "org": "Percentage published by the organiser", "place": "Organiser confirms the place, the figure is his", "own": "His own figure", "word": "His own words, no figure", "none": "Nothing published" },
  "k": [
   [1983, 1989, "word", "By his own account a losing trader until about 1989. In the early years he lost about $30,000 to $40,000, half of it on one tip."],
   [1990, 1993, "none", "No result is known. He met Stan Weinstein in 1990 and added the trend filter."],
   [1994, 1994, "own", "His average of 220% a year begins in mid-1994, when he merged several accounts into one. The interviewer Jack Schwager passed it on."],
   [1995, 1995, "own", "His figure for this year is +407% in one interview and +412% in another. It is part of his average of 220%.", "+407%"],
   [1996, 1996, "own", "Part of his average of 220% a year from mid-1994 to 2000. He entered the contest for the first time; it was stopped that year."],
   [1997, 1997, "place", "First place in the US Investing Championship, confirmed by the organiser. The +155% is his own figure, on $250,000 by his account.", "+155%"],
   [1998, 1999, "own", "Part of his figure of 220% a year from mid-1994 to 2000. The worst of those years was +128%, by the same account."],
   [2000, 2003, "word", "By his own account mostly in cash."],
   [2004, 2016, "word", "In 2017 he said he had had no losing year in about two decades. No figures were given."],
   [2017, 2020, "none", "No result published."],
   [2021, 2021, "org", "First place among accounts of $1m and more: +334.8%, published by the organiser, who reads the brokerage statements.", "+334.8%"],
   [2022, 2026, "none", "No result published. His name is in none of the organiser's standings for these years."]
  ] },
 "table": { "head": ["Years", "What exists"], "rows": [["1983–1989", "Losing years, by his account"], ["1990–1993", "Nothing"], ["1994–1999", "His own figure, 220% a year; first place in 1997 confirmed by the organiser"], ["2000–2003", "In cash, by his account"], ["2004–2016", "No losing year, by his account; no figures"], ["2017–2020", "Nothing"], ["2021", "+334.8%, published by the contest organiser"], ["2022–2026", "Nothing"]] },
 "source": "Financial Competitions; Schwager, Stock Market Wizards (2001); Business Insider (2021); Stockopedia (2017)",
 "sourceUrl": "https://financial-competitions.com/previousstandings/2022/1/18/december-31-standings"
}
```

The 2021 result is real and rare. The organiser reads the statements of an account named in advance, and a journalist saw those of January to July: $1.44m at the start. The second-placed account in his division gained 100.4%. The record he set there lasted three years, until another entrant posted [+353.9% in 2024](https://financial-competitions.com/previousstandings/2025/2/12/december-final-standings-2024).

```figure
{
 "kind": "line",
 "title": "Four months made most of the year",
 "sub": "Gain since 1 January 2021, percent, at month ends. The organiser's archive has no page for September or November.",
 "unit": "%", "points": true,
 "x": ["Start", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Oct", "Dec"],
 "xName": "Month end",
 "series": [
  { "name": "Minervini, contest account", "values": [0, 20.0, 57.5, 111.4, 178.1, 182.6, 223.4, 226.6, 262.3, 311.9, 334.8] },
  { "name": "S&P 500, price", "values": [0, -1.1, 1.5, 5.8, 11.3, 11.9, 14.4, 17.0, 20.4, 22.6, 26.9] }
 ],
 "marks": [["Apr", "+178% after four months"], ["Jul", "+1.0% in July"]],
 "note": "January to April supplied 70% of the year's compound growth. After that the curve goes flat twice and never falls at a month end shown.",
 "source": "Financial Competitions, monthly standings 2021; Yahoo Finance closes",
 "sourceUrl": "https://financial-competitions.com/previousstandings"
}
```

It is also one year, chosen by the entrant. A contest shows its winners. How completely it does so can be counted.

```figure
{ "kind": "check", "title": "Two numbers that are easy to get wrong", "items": [
  { "q": "From 2019 to 2025 the contest had 2,266 entries, and its final standings print 465 results. How many of the 465 are losses?", "options": ["None", "About 50", "About 150"], "answer": 0, "why": "Not one. Reporting is optional, and all 89 pages of monthly and yearly standings hold only gains. In 2021 there were 338 entrants and 51 printed results. The others are unknown. Nobody should compute an average from such a list." },
  { "q": "He says that 99% of the great winners moved above a rising 200-day average. Of the stocks that doubled within six months, how many stood above one at the start?", "min": 0, "max": 100, "step": 1, "unit": "%", "answer": 49, "why": "49%, against 48% of all stocks. Month ends from January 2017 to mid-2026, 3,821 cases. His count starts when the move is under way; a buyer has to start before." }
] }
```

> [!evidence] What the organiser checks, and the trouble the contest had in the 1990s
> **The check.** Entrants name an account in advance and send its statements to the organiser, Norman Zadeh, with their own percentage ([rules](https://financial-competitions.com/rules)). It is a real check by one private organiser. No accounting firm is mentioned. Business Insider's reporter saw balances of $1.44m at the start of 2021, $1.20m in March after a withdrawal of $900,000, and $2.04m at the end of July. The article does not show how a percentage follows from them, and the organiser's calculation for 2021 is not published.
>
> **1996 and 1997.** In his 2013 book he writes that he first entered in 1996, was far ahead at mid-year, and saw the contest stopped because of an inquiry. [Institutional Investor](https://www.institutionalinvestor.com/article/2bsx4uymhyuk16gkbnk00/culture/the-poker-playing-adult-magazine-mogul-behind-one-of-the-biggest-trading-competitions-is-back) reports the same: the US market regulator, the SEC, was investigating the organiser's firm. In an [order of 31 July 1998](https://www.sec.gov/files/litigation/admin/337560.txt) the SEC censured Zadeh, his firm and his partner and fined Zadeh $165,000. The matter was the sale of unregistered shares in private partnerships, partly to people who had telephoned about the contests, and missing books. They settled without admitting or denying the findings. The order does not say that any contest result was false, and it does not name Minervini.
>
> For 1997 the organiser's [release of 2022](https://www.businesswire.com/news/home/20220124005241/en/2021-United-States-Investing-Championship-Winners-%E2%80%94-Minervini-Smashes-Record) confirms first place and gives no percentage. No standings of 1997 were found.
>
> **The 1990s.** Schwager's *Stock Market Wizards* (2001) says that from mid-1994, when several accounts were merged into one, the average was 220% a year for five and a half years, with one losing quarter. The chapter does not say which documents were examined. For other traders in the same book it does. The "33,500% in five years" on his book covers is the same figure: 3.2 multiplied by itself five times is 335.
>
> **Grades in this series.** Record: B for 2021 and for first place in 1997, C for 1994 to 1999, D for the rest. Method: the screen has been tested twice, with a small edge at best. The pattern and the sizing ladder have been tested only here, and neither found support.

## The rules were published twelve years after the trades that made his name

The sharpest criticism came from the man who made him known. Schwager wrote in 2001 that the answers on stock selection were so general that they were close to evasive, and that he refused to describe a single chart pattern. The patterns came out in his book of 2013. The written method can therefore not be checked against the trades of the 1990s.

He earns money from being known. A year of his service costs $5,988 ([price page](https://www.minervini.com/pricing), December 2026), and his company announced the 2021 result on the same day as the organiser. His site says that he is no investment adviser and makes no claims of performance.

Two of his market calls can be dated. In mid-2025 he said that his firm had given a buy signal for the S&P 500 on 8 May; the index ended that year 20.9% higher. On 5 November 2026, a day on which the S&P 500 lost 4.4%, he was [reported as saying](https://www.tokenpost.com/news/investing/49728) that it could fall 10% to 15% from its high if the selling grew, 20% at worst, and the Nasdaq 20% to 25%. He expected the decline to last one to two more weeks. By 20 November the S&P 500 had closed 11.6% under its high and the Nasdaq Composite 18.1%.

Both pointed the right way. No complete dated list exists, so nobody can say how many did not.

> [!more] From drummer to trader: his life in ten lines
> - **1983:** first stock trade, paid for by work as a drummer. He had left school in junior high.
> - **Early 1980s:** a broker's tip under $20 falls below $1 while he keeps buying, partly with borrowed money.
> - **To about 1989:** losing years. He goes through all his trades and finds that a limit of 10% on every loss would have raised his profits by 70%.
> - **1993:** founds a research firm that sells stock selections to institutions.
> - **1997:** first place in the contest.
> - **2000:** by his account in cash for most of the next three years. Schwager mentions a hedge fund started that year; no result of it was found.
> - **2001:** the chapter in *Stock Market Wizards*.
> - **2013 and 2017:** two books with the patterns and the rules.
> - **2021:** +334.8%.
> - **2026:** the subscription service and a five-day online workshop, sold out in November.
>
> He names as teachers Richard Love, William Jiler, Stan Weinstein, [Jesse Livermore](/research/jesse-livermore) and, for risk, [Paul Tudor Jones](/research/paul-tudor-jones). Sources: Schwager (2001), pp. 169–188; [his former blog](https://markminerviniblog.blogspot.com); Stockopedia (2017).

> [!more] His day, his records and the plan before each trade
> In 2001 he sat at the desk from 8am to 7pm and again from 10pm to 1am. A screen cut about 10,000 companies to 800, he looked at all 800 charts every night, and 30 to 40 were interesting.
>
> Before each purchase he writes down where he sells at a loss, what would make him buy again, when he sells into strength and when into weakness. A fifth plan covers disasters, such as a broken connection or a stock that opens far lower.
>
> He keeps his winning rate, his average gain and his average loss up to date, and sets the next stop from them. He also compares how long winners and losers were held. Losers held longer than winners mean that the rules run backwards.
>
> "Being wrong is acceptable, but staying wrong is totally unacceptable" (Schwager, p. 177). He is against practice trading with imaginary money, because decisions change when the money is real.

> [!evidence] Legal history: what was searched and found
> No action by a regulator against him was found. Searched on 29 November 2026: FINRA BrokerCheck and the SEC's adviser database (he is in neither, which fits his statement that he is no adviser), the enforcement pages of the SEC and the CFTC, Justice Department releases, the full text of company filings since 2001, and the titles of federal court cases in the RECAP archive. Not searched: the federal docket system itself, state courts and state regulators.

## What carries over is the bookkeeping

**Day trading.** Two results need checking on the scale of minutes, where daily bars are blind. Moving the stop to the entry price after 1R was costly and after 3R nearly free. And a tight stop is only as good as the order of events inside the day. This fits opening range strategies with a fixed amount at risk.

**Swing trading.** For someone who buys the first day of a move in leading stocks, the test sets the starting line. Bought without judgement, two trades in three hit the stop. An edge has to come from choosing among the candidates, and it has to be visible in the log as more than one trade in three reaching 2R.

A partial sale is a price paid for calm. It can be worth paying: a trader who cannot sit through a gain that melts away may leave the big winner anyway. A smaller partial costs less and calms less. Selling a third at 3R lowered the average by 0.05R, against 0.08R for half at 2R, and 17% of the trades that had reached 2R still ended with nothing.

> [!test] Four tests for a trade log, with the number to beat
> - **The break-even stop.** For every trade that reached 1R, compare the real result with a stop left where it was. In the simulation the early move to the entry price cost 0.07R a trade over all trades, and the move after 3R cost 0.01R.
> - **The partial.** Compare what the parts sold early earned with what they would have earned if kept. Early sales pay when they win this comparison over at least 100 trades that include a strong year.
> - **The ladder.** Compare the average of trades opened after ten closed trades in profit with those opened after ten in loss. The simulation found 0.01R and 0.09R. Raising size after wins makes sense only when the first number is clearly higher.
> - **The tail.** Take out the best 5% of trades. In the simulation the average falls from +0.07R to −0.47R. The more a log looks like this, the more an early sale costs.

**Investing.** For an index investor the screen is a curiosity with one use. On the days when almost nothing passed, buying the index turned out well, and the screen said wait. A rule made for a trader's stop loss does not tell a saver when to invest.

> [!more] What cannot be copied, and three common misreadings
> - **The eye.** He told Schwager that the usual patterns worked at some times and failed at others, and that it took years to learn when.
> - **The setting.** One account, one chosen year, borrowed money allowed. A family's savings over thirty years are another problem.
> - **The second prize.** A winner who sells a trading service gains more than the money in the account.
>
> **Misread:** the template is a list to watch, not a signal to buy. The pattern counts only inside a rising trend. The 10% stop is his limit; his average is meant to be about half of it.
>
> The [trading styles primer](/research/trading-styles-primer) explains the terms, and [Ten traders, one page](/research/trader-styles-synthesis) compares him with the others in this series.

> [!more] Sources, and what was not opened
> **Primary:** Financial Competitions, all 89 archived standings from 2019 to November 2026, rules and release; the SEC order of 1998; Netflix's filings of October 2009 and January 2010; *Trade Like a Stock Market Wizard* (2013), the chapters named above, read in the library scan; Schwager's chapter, read in full; his own sites and former blog.
>
> **Press:** Business Insider (2021), MarketWatch (2025, also in its author's [longer version](https://michaelsincere.com/articles/my-marketwatch-interview-with-stock-market-wizard-mark-minervini)), Stockopedia (2017), Institutional Investor, TokenPost (2026).
>
> **Data:** daily bars of all US-listed shares since December 2015 from Alpaca; index and Netflix prices from Yahoo Finance.
>
> **Not opened:** the 2017 book in the original, his post behind the November 2026 forecast, the newspapers that printed the 1997 standings. The paper on trend following since 1950 was read in its authors' summary.

This is a study of a trading method and of a public record. It is not advice.
