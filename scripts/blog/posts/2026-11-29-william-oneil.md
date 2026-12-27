---
title: "William O'Neil: buy leaders, cut losses at 8%, mind the market"
date: 2026-11-29
updated: 2026-12-27
edition: 2
short: William O'Neil
tags: [research, profile, trader-styles, momentum, technical]
series: trader-styles
summary: He bought leading growth stocks as they reached new highs, cut every loss at 7 or 8%, and asked the market first. His rules on one card, and which held up.
hook: In 1961 he picked good stocks and only broke even. So he marked every trade in red on its chart, and wrote his first rules for selling.
fit: US growth stocks · weeks to months · breakouts to new highs · swing traders
proof: No statement of his own account was ever published. Five funds run by him, by his people or on his newspaper's lists have public results, and none kept up with the S&P 500.
accent: "#1c4f9c"
accentDark: "#8fb6f2"
cover: william-oneil-cover
coverAlt: On the left, 96 real share prices fall and recover in the shape of a cup with a handle. On the right they fan out from the breakout point. Of these, 17 reach a gain of 20% within 60 sessions, 52 are stopped at a loss of 8%, and 27 do neither.
vault: Studies/35 Trader Styles/20 Profiles/William O'Neil
---

> [!short]
> - **How he made money:** he bought fast-growing companies as their shares passed the top of a long rest, near a new high. He sold most winners after a gain of 20 to 25%.
> - **What he achieved:** by his own account $5,000 became $200,000 in 1962 and 1963. No statement is public. His method became a school, and a newspaper.
> - **What to copy:** one loss limit for every purchase, and the yearly look at his own trades on their charts.
> - **What to handle with care:** the cup with handle. Picked out by a computer, his favourite pattern did no better than an ordinary day.

## What the red pen showed him in 1961

William O'Neil was 28 and a stockbroker in Los Angeles. The S&P 500 rose 23% in 1961, and he owned the right stocks. But by summer things were going wrong, and the gains on paper disappeared. He had been right about his stocks for more than a year, he wrote later, and had just broken even.

He went to work like an investigator after an air crash; the comparison is his own. He got out the charts and marked in red where he had bought and where he had sold. He knew how to choose the best stocks, he found, and he had no plan for selling them ([O'Neil, 1988](https://archive.org/details/howtomakemoneyin0000onei) and 2002).

Then he wrote selling rules. Early in 1962 they put him out of every stock he owned. By his account he had no idea that a crash was coming. By late June the S&P 500 stood 28% below its high of December.

He went on to found *Investor's Business Daily* and to write a book that [Kristjan Kullamägi](/research/kristjan-kullamagi) credits. He died in 2023, aged 90.

## The winning fund had paid a new high every time

In 1959 O'Neil studied how the successful Dreyfus Fund bought. He marked its purchases on charts, more than a hundred of them. Every single stock had been bought at a new high, he told [Jack Schwager](https://archive.org/details/marketwizardsint0000schw).

He did not look for cheap shares. He wanted companies whose profits were growing fast, and then he waited for the share to rest.

The rest he liked best looks like a teacup seen from the side. A share falls from 50 to 37 and needs some months to climb back to 49. That is the **cup**. Then it sags to 46 for a week or two, and trading dries up. That small dip is the **handle**. The usual reading: people who sat through the fall sell once they are even, and the handle gives them time to go.

He bought as the price passed 49, the top of the handle, on heavy trading. That price is the [pivot](def:pivot). Above 51 or so he let the share go. If he had paid 49, he was out at about 45. Near 59 he sold most winners.

He refused to buy a share on its way down, to buy more of a loser, or to act on a tip.

> [!card] His rules on one card
> | Moment | What he did |
> |---|---|
> | Before anything | Asked whether the whole market was rising |
> | Choosing | Fast-growing profits, and a share stronger than 80% of the others |
> | Purchase | As the price left its rest, on heavy volume, at most 5% above the pivot |
> | First size | Half the planned position |
> | It went right | Added twice, each time 2 or 3% higher, then stopped |
> | It went wrong | Out at 7 or 8% below the purchase, without exception |
> | A gain of 20 to 25% | Sold. A share that got there within three weeks was held for eight |
> | Once a year | Marked every trade on its chart and wrote new rules from the errors |
>
> From his books of 1988 to 2009. The order is ours. [All the rules](#what-are-his-exact-rules)

Apple in 2004 is a case from his own book. The levels follow his rules.

```figure
{
 "kind": "replay",
 "title": "Apple, March 2004: trade it by his rules",
 "sub": "Weekly bars, the charts he chose shares from. Prices as traded then. The purchase is counted at the close of the breakout day.",
 "symbol": "AAPL", "name": "Apple", "from": "2003-08-04", "to": "2004-12-31", "interval": "1wk", "start": "2004-02-23", "ma": ["sma10"],
 "steps": [
  {"at": "2004-03-01", "act": "buy", "say": "Five months of rest, 23% deep, with a handle since January. On Thursday 4 March the price passes the pivot of {=h@2004-01-12 + 0.10}: +5.2% on 2.1 times the usual volume. Close $25.16. Under his rules this is a purchase."},
  {"at": "2004-03-08", "ring": "c", "say": "The week of the breakout ended at {c@2004-03-01}, this one at {c}. Both are more than 5% above the pivot.", "ask": {"q": "Someone who missed that Thursday is watching. What do the rules say?", "options": ["Buy now, it is strong", "Too late, let it go"], "best": 1, "after": "Two weeks later the price was back at {l@2004-03-22}. The buyer at the pivot was still ahead. Anyone who had paid the high of this week, {h@2004-03-08}, was down 10% and had to sell."}},
  {"at": "2004-03-22", "ring": "l", "say": "The low of the dip: {l}. It never touched the pivot. The first buyer's stop was not in danger."},
  {"at": "2004-06-07", "act": "sell", "ring": "c", "say": "Three months after the breakout the price reaches {=1.2 * (h@2004-01-12 + 0.10)}, 20% above the pivot.", "ask": {"q": "His rule for ordinary winners says 20 to 25%. Sell here?", "options": ["Sell, as planned", "Keep it"], "best": 0, "after": "The rule sells. For two months it looked wise: by 6 August the price was {c@2004-08-02}. Then Apple more than doubled."}},
  {"at": "2004-11-22", "ring": "c", "say": "End of November: {c}, 157% above the first purchase. The rule had sold after a gain of 19%. That is its price on the rare share that keeps going."}
 ],
 "trade": {"side": "long", "entry": "25.16", "stop": "0.92 * 25.16", "target": "1.2 * (h@2004-01-12 + 0.10)"},
 "levels": [["h@2004-01-12 + 0.10", "Pivot, {=h@2004-01-12 + 0.10}", "2004-01-12", "2004-06-07"], ["1.05 * (h@2004-01-12 + 0.10)", "5% above: no buying beyond", "2004-03-01", "2004-03-29"]],
 "note": "The line on the price is the average of 10 weeks, his line for holding. The case comes from O'Neil's 2009 edition; the pivot is computed from these bars with his ten-cent rule. The figures for 4 March come from the daily bars; the result shown under the chart uses weekly closes, so the sale appears a little better than the rule's own price."
}
```

On 4 March Apple passed the pivot of $24.94 and closed at $25.16. In June his rule sold, 20% above the pivot. By the end of November Apple stood 157% above the March close. A fixed target gives up the biggest winners. His eight-week exception was meant to keep some of them, but Apple had been too slow for it.

## In October 1962 he waited six days before buying

On a Monday evening President Kennedy [told Americans](https://www.archives.gov/milestone-documents/aerial-photograph-of-missiles-in-cuba) that there were Soviet missiles in Cuba. On Tuesday the S&P 500 fell 2.7%. On Wednesday, 24 October, it rose 3.2% on the heaviest volume of the month.

That Wednesday O'Neil closed a bet on falling prices for an account he managed. It had sold the retailer Korvette [short](def:short) at $35.13, and he bought back at $21.88. Six days later the account bought Chrysler. The dates stand in a ledger in [his first book](https://archive.org/details/howtomakemoneyin0000onei).

His books made a rule of such days. After a fall, the first higher close is day one. A strong rise on growing volume, from day four on, allowed him to buy again. He called it a [follow-through day](def:follow-through).

**No clear difference.** Since 1950 the signal has held 40 times and failed 41 on the S&P 500, about as often as a purchase on any other day. [The count](#does-the-market-signal-work)

But none of the 40 recoveries came without one, so it can say when to start trying again, in small size. In 2022 his rules also softened the fall. A simulated buyer of breakouts, with the same sum at risk each week, lost as much as 44 full stops in the worst stretch. With his rules on the S&P 500 it was 17, on the Nasdaq 34. That is one bear market. [The filters](#did-a-market-filter-help-the-breakouts)

These tests run a rule by itself. O'Neil's judgement was not tested.

## Two rules to take home, and a pattern to check

**Sell every loser at 7 or 8%.** O'Neil made no exceptions, so that no loss could grow to 25% or 50%. **Held up.** On 1,450 breakouts the worst one trade in twenty lost 9% with the stop and 35% without it. [The count](#does-the-8-stop-earn-its-place)

The stop did not raise the average result. It keeps money for the next trade. A bad opening can still jump it: the worst trade lost 25%. And whoever pays 8% too much has the stop right at the pivot, where an ordinary dip can reach it.

**Hold few stocks, and let the winners get the money.** With $50,000 O'Neil would own four or five. Take five, at $10,000 each. The first purchase is $5,000, and an 8% loss costs $400. The other half follows only if the price rises; then a stop costs about $800.

**Not tested here.** Watch the total. Five full positions stopped together cost $4,000, or 8% of the account, and breakouts do fail together: in 2023 all 20 cups bought within five weeks were stopped.

**With care: the cup with handle.** Can the eye tell which of these worked?

```figure
{
 "kind": "custom",
 "module": "william-oneil-eye",
 "title": "Which cups will work?",
 "sub": "Daily bars with volume, names hidden. Buying price: the close of the last bar shown.",
 "height": 540,
 "alt": "Eight real charts of a cup with handle, each cut off on the day of the breakout. The reader says whether the share will first gain 20% or first lose 8%, then sees the rest. Four of the eight worked. In the full count of 1,450 such cups, 26% gained 20% first and 63% lost 8% first.",
 "data": {"end": "A coin would be right four times. The eight were chosen half and half. In the full count of 1,450 cups the good ones were rarer: 26 in 100."},
 "source": "Alpaca daily bars; drawn by lot with a fixed seed"
}
```

**No clear difference.** Of 1,450 cups found by computer, 26 in 100 gained 20% before losing 8%. So did 26 in 100 purchases on ordinary days. The shape still shows where to buy and where to get out. [Cups against ordinary days](#is-the-cup-better-than-an-ordinary-day)

The computer did not look at profits, and O'Neil did. A list chosen by his full criteria gained [19.2% a year](https://www.aaii.com/journal/article/68036-a-tribute-to-william-o-neil-revisiting-the-can-slim-strategy) from 1998 to mid-2023, against 5.7% for the S&P 500. It exists on paper only, and the article mentions no costs.

## The first fortune is his word, the funds are public

Three trades in a row, Korvette, Chrysler and Syntex, are said to have turned $5,000 into $200,000, with borrowed money on top. Two books of 1969 tell the same story, from interviews. That he could soon buy a seat on the New York Stock Exchange is the only outside sign of the money.

His own fund gained 115.6% in 1967 and ranked first in the country. In 1969 it lost 37%, and in 1970 another 20%. Whoever came in at the start of 1968 had lost 47% after three years.

The best evidence is a second fund, New USA, with audited results. It made 16.0% a year from 1992 to 1997. The S&P 500 made 17.2%. Three later funds built on his newspaper's lists fell further behind. None of these is the method as one careful person would trade it. [All five](#did-any-fund-beat-the-index-with-it)

## He was scared out once, and wrong ten times in a row

**Fear.** O'Neil once bought Certain-teed, a maker of building materials, in the low twenties. In a weak moment of the market he was scared, and sold for a gain of two or three dollars. Then the price tripled. Holding a very fast winner for eight weeks is a rule against that kind of sale.

**Being wrong.** The aim, he told the writer [Martin Mayer](https://archive.org/details/newbreedonwallst00maye) for a book of 1969, is to find out what works, rather than to be proved right. [In 2002](https://www.fool.com/specials/2002/06/20/foolcom-tmf-interview-bill-oneil-special.aspx), after the technology crash, he said that he would never buy more at $45 of a stock he had bought at $50.

**A losing streak.** He once cut ten losers in a row. On positions of a fifth of the account, that costs 15% of the money. After five or six he began to suspect a bear market. He left no rule for trading smaller, so a reader has to add one.

> [!test] Try this with a red pen and the last 25 closed trades
> Print the daily chart of each. Mark the purchase and the sale in red. Beside it write *early*, *late*, *chased* (bought more than 5% above the plan) or *planned*. Count, and write one new rule for the largest pile of errors.
>
> Day traders can use five-minute charts and count as chased any entry that made the planned loss half as large again.

**Read next.** [Mark Minervini](/research/mark-minervini) buys similar shares and leaves sooner, at about 5%. [Jesse Livermore](/research/jesse-livermore) added to winners with no limit for the whole account. [Peter Lynch](/research/peter-lynch) bought the same kind of company with no charts, no stops and no view of the market.

## Under the hood

Tested: his pattern and his stop on every such breakout in US shares from 2016 to 2026, and his market rules on index prices since 1950. Not tested: his choice among charts, his reading of profits, and any account of his own.

### Does the 8% stop earn its place?

Yes, as protection. The same 1,450 cups were sold at different distances. There is nothing special at 8%. Without any stop the cups earned one point more per trade, a gap that chance can explain. They also held the money for 92 sessions on average, against 40.

```figure
{
 "kind": "line",
 "title": "A wider stop earned more per trade, and took longer",
 "sub": "Average result per trade after costs, percent, for a stop at each distance and a sale at +20%",
 "unit": "%", "points": true,
 "x": ["3%", "5%", "8%", "10%", "15%", "20%", "no stop"],
 "series": [{"name": "Cups with handle", "values": [0.05, 0.33, 0.57, 0.68, 0.63, 0.96, 1.57]}, {"name": "Ordinary days", "values": [0.17, 0.40, 0.76, 0.94, 1.34, 1.66, 2.77]}],
 "marks": [["8%", "O'Neil"]],
 "note": "Costs of 0.2% for buying and selling. The unsold trades are closed after 120 sessions. Each average for the cups can be off by about half a point to a full point by chance.",
 "source": "Alpaca daily bars; computed for this note"
}
```

With his stop only one trade in forty lost more than 10%. The margin of the method is thin. At a gain of 2.5 for every 1 risked, a few winners more or less in a hundred separate a business from a slow leak.

```figure
{
 "kind": "sim",
 "model": "trades",
 "title": "A few winners in a hundred decide everything",
 "sub": "200 trades, played many times over. Risk of 1.6% is an 8% stop on a fifth of the account.",
 "params": {
  "win": {"value": 29, "min": 20, "max": 50, "step": 1},
  "payoff": {"value": 2.5, "min": 1, "max": 5, "step": 0.1},
  "risk": {"value": 1.6, "min": 0.4, "max": 10, "step": 0.4},
  "n": {"value": 200, "fixed": true}
 },
 "presets": [["The cups as counted", {"win": 29, "payoff": 2.5, "risk": 1.6}], ["If 33 had won", {"win": 33, "payoff": 2.5, "risk": 1.6}], ["As counted, with borrowed money", {"win": 29, "payoff": 2.5, "risk": 6.4}]],
 "say": "Move the winners from 29 to 33, then to 25.",
 "note": "A simulation, not a record. 29 in 100 is the share of winners among the cups that reached either line. 6.4% is an 8% stop on positions four times as large."
}
```

The simulation draws every trade by itself. Real breakouts fail together: the 20 cups bought between 29 June and 2 August 2023 were all stopped. The loss to plan for is the loss of all open positions at once.

> [!evidence] The numbers he gives for his own trading, and what they add up to
> No record of his win rate exists, and his own figures differ. In *Market Wizards* about two thirds of his purchases had closed at a profit, according to [a reader's summary](https://the7circles.uk/?p=22591); the book itself was not checked on this. In [2002](https://www.fool.com/specials/2002/06/20/foolcom-tmf-interview-bill-oneil-special.aspx) he said that an investor is probably right five or six times in ten. He also states: one or two purchases in ten become big winners; 40 to 60% of breakouts come back to the pivot; he once took ten losses in a row. These are from his books.
>
> **Ten in a row** is ordinary. If two trades in three lose, any given run of ten has a chance of 1.7%, and over a few hundred trades it should be expected. Among the cups it happened more often, because they fail together. Five in a row were stopped 17 times in 100; independent losses would have made it 10. Ten full stops on positions of a fifth of the account cost 15% of the money, and it takes 17.5% to get back.
>
> **He has no rule for trading smaller after losses.** He reads five or six stopped purchases in a row as a sign that a bear market may be starting ([Market Wizards](https://archive.org/details/marketwizardsint0000schw)).
>
> **A gap can jump over the stop.** Among the 1,450 cups the worst trade lost 25% in spite of it.
>
> **Outside evidence on stops.** For portfolios of strong shares a study by Han, Zhou and Zhu found that a stop at 10% cut the worst month from −50% to −11% and more than doubled the average return, before costs ([summary](https://www.cxoadvisory.com/technical-trading/stop-losses-to-avoid-stock-momentum-crashes/)). Those are long-and-short portfolios of hundreds of shares since 1926, where a few crashes do the damage. The count here covers single purchases over eleven years.
>
> **What else the count shows.** The gap of one point between no stop and his stop fits anything from 0.3 points less to 2.3 more. Counted per session in the trade, the two were close. Sixty sessions after the purchase, the cups that had been stopped stood on average 8% below their buying price, which is where the stop had sold them. The stop neither rescued nor robbed the average trade.
>
> **The arithmetic.** With gains near 22% and losses near 7.5%, one winner in four pays for three losers.

### Is the cup better than an ordinary day?

Not when a computer picks it. The search found 1,450 cups with a breakout on at least 1.4 times the usual volume. Of these 26% gained 20% first and 63% lost 8% first; the rest did neither within six months. The same trade on 40,000 ordinary days gave 26% and 61%. The gap is well within chance.

```figure
{
 "kind": "hbar",
 "title": "The pattern against no pattern",
 "sub": "Share of purchases that gained 20% before losing 8%, percent, US shares 2016–2026",
 "unit": "%", "dp": 0,
 "rows": [
  ["Cup with handle, heavy volume", 26.1, "1,450 cases"],
  ["Cup with handle, ordinary volume", 26.6, "3,437"],
  ["Cup, bought by an order at the pivot", 27.3, "7,115"],
  ["Any base of five weeks or more, heavy volume", 26.2, "2,462"],
  ["The same, strongest fifth of the market only", 26.9, "847"],
  ["An ordinary day, no pattern", 26.3, "40,248"],
  ["An ordinary day, strongest fifth", 28.0, "9,127"]
 ],
 "highlight": ["An ordinary day, no pattern", "An ordinary day, strongest fifth"],
 "note": "Shares above $10 that trade at least $20m a day. Each trade runs for at most 120 sessions. With a gain of 20 and a loss of 8, about 29 winners are needed for every 71 losers to break even.",
 "source": "Alpaca daily bars, delisted companies included; computed for this note"
}
```

Neither the shape nor the volume moved the odds. All his rules together, without the earnings, gave 29 in 100, and so did ordinary days in equally strong shares. This tests the pattern by itself. It is no verdict on the man.

> [!evidence] How the breakouts were counted, and what could be wrong
> **Data.** Daily bars of US common shares and foreign shares listed in the US, December 2015 to 24 December 2026, from the data provider Alpaca, with companies that were later bought or delisted. Prices are corrected for splits. The rules were fixed before the results were seen.
>
> **Which shares.** Price above $10 and average trading of at least $20m a day over 50 sessions, at the time of the purchase. The 1,450 cups come from 1,000 different companies.
>
> **The cup.** Left rim 7 to 65 weeks back, after a rise of at least 30%. Bottom 12 to 33% lower and at least two weeks from each rim. Right rim within 10% of the left one. Then a handle of 5 to 30 sessions that falls 3 to 15% and stays in the upper half. Purchase at the first close above the right rim, no more than 5% beyond it. The typical cup was 24% deep and 20 weeks long. The 96 in the picture at the top are spread evenly in time over the 781 cups found in shares stronger than 60% of the market.
>
> **Other bases.** The highest price of the last 200 sessions, at least five weeks old, with a fall of 10 to 35% since.
>
> **The trade.** Sold at 20% up, at 8% down (or at the opening price if the share opens lower), or after 120 sessions. If one day touches both lines, the loss is counted. Costs 0.2%.
>
> **Ordinary days.** About one share-day in a hundred from the same list, taken by a fixed pattern.
>
> **Chance error.** Redrawing the record in blocks of three months, 2,000 times, puts the difference between cups and ordinary days between −2.7 and +2.2 points in nine cases out of ten.
>
> **Year by year, cups that worked, in 100:** 37 (2017), 12, 28, 37, 26, 10 (2022), 29, 25, 28 and 20 (2026).
>
> **What the code does not ask.** O'Neil wants the volume to dry up in the handle and the handle to stay above the 10-week average. He wants fast-growing earnings and good funds as owners. None of this is in the search. Adding the strongest fifth of the market and his own market rule was tried: 28.6% of 161 cups, against 28.9% of 4,377 ordinary days with the same two conditions.
>
> **Limits.** No earnings screen. Eleven years, most of them rising. Purchases at the close cost a little more than purchases at the pivot, but the order at the pivot gave the same result (27 in 100). Selling by the eight-week exception or by the 50-day average did not raise the average either.
>
> The first edition of this note counted 143 breakouts in 27 famous shares and found 42% winners among those decided. Those shares had been chosen because they became famous. The same rule on all shares gives 29%.
>
> **Other cuts.** Deeper and shallower cups, longer and shorter ones, small and large handles were all within a few points of each other. All rules together were 161 cases: cups on heavy volume, in the strongest fifth of all shares, bought only while his market rule allowed it. On the day the AAII article was written, no share passed the original screen.

### Does the market signal work?

As a forecast it adds nothing that can be measured. As a schedule it does its job. His newspaper's beginner book says that no lasting rise has ever begun without one ([Galgani, 2013](https://archive.org/details/howtomakemoneyin0000galg)). Here is every fall of 10% or more in 76 years.

```figure
{
 "kind": "custom",
 "module": "william-oneil-bell",
 "title": "Every fall since 1950, and every signal",
 "sub": "A signal is good if the index then closes 10% higher before trading under its low, and false if the low goes first. The shaded band shows how long that took.",
 "height": 800,
 "alt": "A chart of one fall of the index with its follow-through days marked, and under it a column of dots for each fall since 1950. On the S&P 500 at a bar of 1.25%, 40 signals held and 41 were false, and every completed fall ended with a signal that held. The fall of 2007 to 2008 had six false signals before one held, and that of 1973 to 1974 had eight.",
 "data": {"at": "1973-01-11"},
 "table": {
  "head": ["Size of the day", "S&P 500 since 1950: held, false", "Falls without a signal", "Nasdaq since 1984: held, false", "Falls without a signal"],
  "rows": [["1%","41, 45","0","39, 41","1"],["1.25%","40, 41","0","39, 38","1"],["1.7%","34, 33","5","35, 35","4"],["2%","32, 27","8","32, 31","7"]]
 },
 "note": "Bars to 24 December 2026.",
 "source": "Yahoo Finance daily bars; computed for this note"
}
```

The claim survives, and it is hard to lose: almost any rise that lasts contains such a day. The signal held 49% of the time. A purchase on any day, with the same two distances, worked 54% of the time. With 81 cases that gap proves nothing either way. When it was wrong, the typical buyer of the index lost 6%. When it was right, it came eight sessions after the low, with about four fifths of the rise still ahead.

> [!evidence] How the rule was measured, and why its size keeps changing
> **The size of the day.** About 1% in the 1988 edition (18 to 20 points with the Dow near 1,800). 1% in the primer of 2000. 2% in the edition of 2002, which says the bar was raised because institutions had learned the rule. 1.7% in the newspaper by January 2008, according to the trader and researcher [Rob Hanna](https://quantifiableedges.blogspot.com/2008/01/follow-through-days-pt-2-does-every.html), who found no good reason for the changes. Other people's guides now give about 1.25%; the newspaper's own figure was not found. The figure above holds all four.
>
> **The test.** Daily bars from Yahoo Finance, S&P 500 from January 1950 and Nasdaq Composite from October 1984, when their volume figures begin, to 24 December 2026. A fall counts from 10% below the highest close. Day one is the first higher close after the lowest low. A new low starts the count again. The signal is the first day from day four on that gains the chosen percentage on more volume than the day before. It has held when the index closes 10% higher before trading under the low, and failed when the low goes first. Before 1962 the index has closing prices only.
>
> **What would change it.** Falls of 8% instead of 10%: 49 good and 49 false at 1.25%. If a signal must lead to a rise of 20% to count as good, 28 of 71 did, and 45% of ordinary days with the same distances. The result hardly moves with the size of the day, between 48% and 54% on the S&P 500 (ordinary days with the same distances: 51 to 58%).
>
> **Other meanings of "failed".** With closing prices only, 42 of 81 held (ordinary days 57%). If a signal fails as soon as the index trades under the low of the signal day itself, 31% held (ordinary days 29%). With a loss of 8% against a gain of 20%, 40% held (ordinary days 51%). Six such definitions, four sizes of the day and two indexes make 48 combinations. The signal beat the ordinary day in four of them, by 7 points at most. All 48 describe the same falls, so they count as one result.
>
> **What the test leaves out.** The newspaper counts a signal on any main index and uses judgement; this test uses one index and none.
>
> **The other published count.** Hanna found 35 good signals out of 64 from 1971 to January 2008, with success defined generously, and 45% when any trade under the low counted as failure ([2008](https://quantifiableedges.com/follow-through-days-quantified/)). He set that against claims of 70 to 80%.
>
> **A claim that is hard to lose.** The trader Rob Hanna, who tested the rule in 2008, compared it with noting that the Boston Celtics have never won a game without [scoring four points](https://quantifiableedges.blogspot.com/2008/01/follow-through-days-pt-2-does-every.html).
>
> **The false ones.** The first signal was the right one in 19 falls out of 40. The bear market of 1973 and 1974 gave eight false signals in a row, that of 2007 and 2008 six. The test is generous, too. The signal of 2 December 2008 counts as good, because the index did close 10% higher five weeks later. By March it stood at a new low.
>
> **Chance.** To hold, the index had to rise 10% before falling about 6%. On the Nasdaq it was 51% against 59% for any day. The true share on the S&P 500 could lie anywhere between 40 and 58%. That speaks against the success rates of 70 to 80% that were once claimed for the signal.
>
> **One is open now.** On 18 December 2026 the S&P 500 rose 1.5% on growing volume, on day 19 of an attempt that began at the low of 20 November. The Nasdaq gave its signal on 30 November. By 24 December neither had held or failed. Both show how thin the volume test can be: 18 December was the quarterly expiry of options and futures, which swells volume every time, and 30 November followed the half session after Thanksgiving.

### Do heavy selling days warn of a top?

Hardly more than an ordinary day. A **[distribution day](def:distribution-day)** is a day when the index closes lower on more volume than the day before. Five or six of them within a few weeks told O'Neil to stop buying. The Nasdaq had six between 11 and 25 October 2007, its last high came on 31 October, and a fall of 56% followed. The question is how often the same count led nowhere.

```figure
{
 "kind": "check",
 "title": "How good is the warning?",
 "sub": "An alarm is the first day with five distribution days in the last 25, while the index is within 5% of a one-year high.",
 "items": [
  {"q": "The S&P 500 has given 171 such alarms since 1951. In how many of 100 did it close at least 5% lower within the next 60 sessions?", "min": 0, "max": 100, "step": 1, "unit": "%", "answer": 29, "why": "29 in 100. After an ordinary day near a high the figure is 26. With 171 alarms, a gap of three points is within chance. A trader who had thrown the count away would have known almost as much."},
  {"q": "And a real correction, 10% or more? It followed 6% of ordinary days near a high. After the alarm:", "options": ["about 5%", "about 20%", "about 45%"], "answer": 0, "why": "It followed 5% of the alarms. On the Nasdaq since 1985 the pair is 14% after the alarm and 15% after an ordinary day."}
 ],
 "source": "Yahoo Finance daily bars; computed for this note"
}
```

> [!evidence] How the warning was counted
> A distribution day here is a close at least 0.2% lower on more volume than the day before. The count covers 25 sessions, and a day drops out early once the index has closed 5% above it. An alarm is the first day the count reaches five while the index is within 5% of its highest close of the past 250 sessions, at most once in 25 sessions. "Followed by a fall" means a close that much under the alarm day's close within the next 60 sessions.
>
> S&P 500 from 1951: 171 alarms, against 11,661 ordinary days near a high. Nasdaq from 1985: 83 alarms, against 5,653. With six days instead of five, falls of 10% followed 8% of the time on the S&P 500 (ordinary days 6%) and 23% on the Nasdaq (ordinary days 15%). That last gap is the best thing found for the rule, and it rests on 15 cases that were seen after many cuts of the data.
>
> **The numbers in his books.** Three to five days within two to four weeks (1996), four or five within two to three weeks (2000), five or six within four or five weeks (2009).
>
> **How common it is.** The S&P 500 stands at a count of five or more on 36% of all days. On the day of its 58 tops, meaning the last high before a fall of 10%, the count was that high only nine times.
>
> **The two rules as a switch.** Buy after a signal, stop after six bad days or a broken low. From 1989, the first year after the book, the S&P 500 rose at 9.1% a year on the days when the switch was on, and at 9.0% on the days when it was off. The worst fall was 39%, against 57% for holding throughout. It got there by owning the index on half of the days.

### Did a market filter help the breakouts?

In the bear market of 2022, yes. In other years hardly. O'Neil was right about the large thing: 37 cups in 100 worked in 2020 and 10 in 100 in 2022. But his rules made no difference to the share of winners that can be told from chance. What a filter can do is shorten the worst stretch.

```figure
{
 "kind": "bar",
 "title": "The worst losing stretch, with and without a market filter",
 "sub": "Units of risk lost from the best point to the worst, buying US breakouts by rule, October 2016 to December 2026",
 "unit": "", "dp": 0,
 "x": ["No filter", "His rules, S&P 500", "His rules, Nasdaq", "Nasdaq, 50-day average", "Nasdaq, 200-day average"],
 "series": [{"name": "All years", "values": [44.3, 16.9, 33.9, 31.0, 18.3]}, {"name": "Without 2022", "values": [18.1, 10.0, 18.6, 19.3, 17.1]}],
 "note": "A simulation. Sale at +20%, at −8% or after 120 sessions; one unit is a full 8% loss; 0.2% costs. Each result is booked in the week of the purchase.",
 "source": "Alpaca and Yahoo Finance daily bars; computed for this note"
}
```

That is insurance, and insurance has a price. Since 2010 an owner of the S&P 500 who left it below the 200-day average saw a worst fall of 19%, and the holder 34%. One dollar became $3.1 for the first and $6.6 for the second.

> [!evidence] The filters in numbers: breakouts, the index, and random dates
> | Buying allowed by | Winners in 100: allowed, not allowed | The same without 2022 | Ten-year sum, worst stretch (units) |
> |---|---|---|---|
> | No filter | 26 of all | 27 of all | +26, −44 |
> | His rules, S&P 500 | 27, 25 | 28, 26 | +26, −17 |
> | His rules, Nasdaq | 26, 27 | 27, 28 | −7, −34 |
> | S&P 500 above its 50-day average | 27, 22 | 27, 24 | +31, −30 |
> | Nasdaq above its 50-day average | 27, 23 | 27, 25 | +29, −31 |
> | S&P 500 above its 200-day average | 27, 21 | 27, 32 | +49, −25 |
> | Nasdaq above its 200-day average | 27, 18 | 27, 26 | +61, −18 |
>
> **Is it more than luck?** Any filter that keeps a buyer out for weeks shortens a losing stretch. So each one was moved to other dates, with the same pattern of on and off. The misplaced copies of the 200-day averages protected as well in 3 to 7 tries of 100. Copies of his rules on the S&P 500 did so in 10 of 100, and in 43 of 100 when only cups are counted; on the Nasdaq in about half. The averages have the better case, and it still rests on one bear market. The best of six filters always looks better than it is.
>
> **The open gains.** The difference of 1.3 points has a range of −6.2 to +0.7 in nine cases out of ten. With the Nasdaq's 50-day average it is 0.9 points, −5.0 to +1.0.
>
> | S&P 500 from January 1989 to 24 December 2026 | $1 became | Worst fall | Days in the index |
> |---|---|---|---|
> | Held throughout | $27.0 | −57% | 100% |
> | Switch, off at six distribution days | $9.2 | −39% | 53% |
> | Switch, off at five | $11.3 | −27% | 45% |
> | In when above the 200-day average | $16.2 | −23% | 76% |
>
> On other stretches the average has done better and worse. From 1951 holding made $358 and the 200-day average $586; from 2010 it was $6.6 and $3.1. All four versions of his switch, with five or six days and a size of 1.25 or 1.7%, ended behind both in each of these periods.
>
> Index prices without dividends, which flatters the switches; no trading costs or tax, which flatters them again. Money outside the index earns the rate of three-month Treasury bills. Every change is made at the close. The size of the day is 1.25%; with 1.7% the switch ends lower, at $5.5 and $7.2.
>
> With five days instead of six the rule looks better: 11.5% a year on the days when it was on, 7.1% on the days when it was off. The result depends on the number chosen, and his books give several. O'Neil never offered the count as a way to trade the index. It is meant to protect a list of fast shares, which the table above tests.
>
> **The newspaper's own switch.** From 2018 the index behind its breakout fund could move half of the money to Treasury bills. The [prospectus](https://www.sec.gov/Archives/edgar/data/1415726/000143774918016835/inetfs20180909_485bpos.htm) lists four signs. Loans to investors had grown by more than 55% in a year, or the S&P 500 had more than tripled in five years; and with either of them, its five-week average was below its 50-week average, or it had weakened over 89 weeks. Neither distribution days nor follow-through days are among them. By February 2024 the switch was gone from the prospectus.
>
> **What the chart leaves out.** Each of 3,700 breakouts was marked by the state of the index on the day of purchase. Above the 200-day average of the Nasdaq 27 in 100 worked, below it 18. Without 2022 it is 27 against 26, and on the S&P 500 the sign turns round. The buyer without a filter lost 44 units between October 2021 and March 2023. His rules on the Nasdaq turned a small gain over the ten years into a small loss.
>
> **What to do with an open gain when the index turns.** There were 394 cups at least 5% ahead on the day the S&P 500 closed under its 50-day average. Over the next 20 sessions they lost 1.3% on average, and cups as far ahead in a healthy index gained 0.1%. Six in ten of those cases fall into only ten months, so chance can explain it.
>
> **Recent breakouts as a gauge.** After the 20-day stretches with the fewest successes, 26 of the next 100 breakouts worked. After those with the most, 26 did.

### Did any fund beat the index with it?

None of the five that were found. They were run by him, by his people or on his newspaper's lists.

```figure
{
 "kind": "hbar",
 "title": "Five funds, five times behind",
 "sub": "Average yearly return minus that of the S&P 500 with dividends, in points a year",
 "unit": "", "dp": 1, "sign": true,
 "rows": [
  ["New USA Growth Fund, 1992–97", -1.2, "16.0% against 17.2%"],
  ["O'Neil Fund, 1967–70", -3.7, "3.2% against 6.9%"],
  ["CAN SLIM Select Growth, 2009–18", -5.3, "7.8% against 13.1%"],
  ["Breakout fund (BOUT), 2018–26", -7.8, "5.9% against 13.7%"],
  ["IBD 50 fund (FFTY), 2015–26", -11.3, "1.9% against 13.3%"]
 ],
 "note": "Only four years of the O'Neil Fund could be found; it was sold in 1975. New USA is shown before its 5% sales charge. The last two run to 24 December 2026 and are set against an index fund, SPY. All results are after the funds' yearly fees.",
 "source": "SEC filings; Watkins, Making Money in Mutual Funds, 1973; Damodaran; Yahoo Finance"
}
```

Fees explain a small part of the gaps. The prospectuses of the two newest name no stop at 8%. They do show what does not work: owning his kind of share, or buying his kind of breakout, by formula.

> [!evidence] The five funds, one by one
> | Fund | Who ran it | Record |
> |---|---|---|
> | O'Neil Fund, 1966–75 | O'Neil | +115.6%, +4.4%, −37%, −20% from 1967 to 1970: +13% in all, the S&P 500 with dividends +30%. Whoever came at the start of 1968 had lost 47% three years later. A second book gives −36.5% for 1969. Assets peaked at $49m and were $6m at the sale |
> | New USA Growth Fund, 1992–97 | O'Neil chairman, Ryan manager | Fiscal years to January: +10.0% (nine months), +8.9%, −9.7%, +44.6%, +29.3%. The whole portfolio was replaced three to five times a year |
> | CAN SLIM Select Growth Fund | NorthCoast, on a list from the newspaper | 7.82% a year in the ten years to 2018, S&P 500 13.12%. Held 50 to 100 shares and up to 80% cash |
> | IBD 50 fund (FFTY), from April 2015 | An index of the newspaper's 50 leading shares, rebuilt weekly | $10,000 became $12,500; in the S&P 500 fund $43,000. Worst fall 59.5%, September 2021 to October 2023. The portfolio is replaced about twelve times a year |
> | Breakout fund (BOUT), from September 2018 | An index of shares near or in a breakout, rebuilt weekly | 5.8% a year to the end of 2025, S&P 500 14.4%, both from its prospectus. The index it follows made 7.2% before fees. Good in 2020 (+50% against 18%), behind in every other full year. The portfolio is replaced about seventeen times a year |
>
> Sources: Watkins 1973 (search snippets, not the fund's reports); [New USA annual report](https://www.sec.gov/Archives/edgar/data/882417/0000950150-97-000337.txt); prospectuses of the [CAN SLIM fund](https://www.sec.gov/Archives/edgar/data/811030/000089418919004426/canslimsummaryprospectus49.htm), the [IBD 50 fund](https://www.sec.gov/Archives/edgar/data/2104659/000121390026047001/ea0286847-05_497k.htm) and the [breakout fund](https://www.sec.gov/Archives/edgar/data/1415726/000121390026021668/ea0276317-07_497k.htm); dividend-adjusted prices from Yahoo Finance to 24 December 2026.
>
> In April 2026 both exchange-traded funds moved to a new sponsor and now carry the name CapForce. On the market rule New USA had one good moment to report. Its manager wrote that the fund was fully invested again within three days of the low of July 1996.
>
> **The O'Neil Fund.** 1967 was a year for speculation: the smallest tenth of all US shares gained [116% on average](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html). In 1968 the fund made 4.4% when the average fund made 19% ([Watkins, 1973](https://archive.org/details/makingmoneyinmut0000watk)).
>
> **New USA.** O'Neil was its chairman, and David Ryan, a contest winner from his own staff, chose the shares. In nearly five years $10,000 became $20,200 before the sales charge. The index made it $21,300.
>
> **The breakout fund** is the closest thing to a public test of the purchase itself. Since 2018 it has bought shares that are leaving a base or about to, ranked by the newspaper's own ratings. $10,000 put in at the start had become $16,000 by 24 December 2026. In the index it became $28,900.
>
> **Fees** were 0.8% a year in the two newest funds and about 1.4% in the CAN SLIM fund. The market switch that the two newest once had was not his.

> [!evidence] Conflicts of interest, legal record and the case against him
> **What he sold.** The method needs tools, and he sold them: the newspaper, the chart service, research for institutions, seminars, the book. That does not make the method wrong. It makes his account of the results a seller's claim until someone else checks it.
>
> **Legal record.** No action by a regulator against O'Neil himself was found. On 11 May 2023 the industry regulator FINRA censured his broker, William O'Neil Securities, and fined it $30,000: the firm had failed to record and supervise two private securities sales by a representative and was late in updating three registration forms. It consented without admitting or denying the findings. Three older matters brought fines of $3,500, $2,000 and $500 ([FINRA report](https://files.brokercheck.finra.org/firm/firm_894.pdf)).
>
> **Only winners were studied.** The model book cannot say how often its traits led nowhere.
>
> **The rules moved.** The signal, the warning count, the earnings figures and the eight-week test all changed between editions. Rules adjusted after every cycle fit the past better than the future.
>
> **For him.** A journal study of 1998 found that the best rule built on the newspaper's stock ratings beat the market by 1.81% a month on shares of the S&P 500, with more volatile shares and a weaker second half ([Olson and others](https://doi.org/10.1111/j.1540-6288.1998.tb01375.x)). His employee David Ryan won the stock division of a public trading contest in 1985, 1986 and 1987, according to [the fund's prospectus](https://www.sec.gov/Archives/edgar/data/882417/0000950150-96-000483.txt).

> [!evidence] Did $5,000 become $200,000? What is known about the first fortune
> The figure comes from Jack Schwager's introduction to his interview with O'Neil in [Market Wizards](https://archive.org/details/marketwizardsint0000schw) (1989). It names three trades in 1962 and 1963: Korvette sold short, then Chrysler, then Syntex, each time with all the money and with borrowed money on top. The Bloomberg obituary speaks of a 20-fold gain. Nobody has published a brokerage statement.
>
> Two books of 1969, [Mayer](https://archive.org/details/newbreedonwallst00maye) and [Kaplan and Welles](https://archive.org/details/moneymanagers00kapl), tell the same sequence and say that the winnings paid for the seat on the exchange. They were written from interviews about six years later, so they repeat his account. The seat is the only outside trace of the money.
>
> The ledger in his own book belongs to a small account he managed. It fixes dates and prices: Korvette sold on 28 September 1962 at 35.13 and bought back on 24 October at 21.88; Chrysler bought at 59 and 60.75; Syntex bought on 11 June 1963 at 89.25 and sold on 23 September at 146.13. The lots are 10 to 30 shares and the profits a few hundred dollars. It proves the timing and leaves the fortune unproved.
>
> Schwager also writes that O'Neil averaged more than 40% a year for the ten years to 1988. That too rests on O'Neil's word.

### What are his exact rules?

The short name is CAN SLIM, seven letters for what past winners had in common before they rose. The numbers moved between editions.

> [!more] The seven letters of CAN SLIM, and how the numbers moved between editions
> | Letter | 1988 edition | 2002 and 2009 editions |
> |---|---|---|
> | **C**, current quarterly earnings per share | Up at least 18 to 20% on the year before | At least 25 to 50%, and rising |
> | **A**, annual earnings | Growth over five years | 25% or more in each of the last three years; return on equity of 17% |
> | **N**, something new | A product, new managers or a change in the industry; the share at a new high | The same |
> | **S**, shares | 95% of past winners had fewer than 25 million | Any size, with strong volume when the price rises |
> | **L**, leader or laggard | Past winners were stronger than 87% of all shares before they moved | Buy only the strongest fifth (a rating of 80 or more) |
> | **I**, institutions | A few funds as owners | A few good ones, and their number rising |
> | **M**, market | The trend of the main indexes | The same, with a stricter signal |
>
> Sources: the editions of [1988](https://archive.org/details/howtomakemoneyin0000onei), [2002](https://archive.org/details/howtomakemoneyin00will) and [2009](https://archive.org/details/howtomakemoneyin0000onei_v3f7), read as search snippets; [AAII Journal, 2023](https://www.aaii.com/journal/article/68036-a-tribute-to-william-o-neil-revisiting-the-can-slim-strategy).
>
> He drew the list from what he called the model book: 500 past winners from 1953 to 1993 in the second edition, 1,000 from 1880 to 2009 in the fourth. It asks what winners had in common before they rose. It does not count the shares with the same traits that went nowhere, and nothing found in his books answers that objection.

> [!more] The full rules: bases, buying, adding, selling, selling short
> **Bases.** A rise of at least 30% comes first. A *cup with handle* lasts 7 to 65 weeks and falls about 12 to 33% from rim to bottom. The handle is a drift of 8 to 15% in the upper half of the cup, on shrinking volume. A *flat base* runs sideways for five or six weeks and falls no more than 10 to 15%. A *double bottom* is a W whose second low goes under the first; its pivot is the middle peak. A third or fourth base in the same advance is suspect.
>
> **Buying.** At the pivot, the highest price of the handle plus ten cents, on a day with volume at least 40 to 50% above average. Never more than 5% above it (the main book says 5 or 10%).
>
> **Size.** By the number of holdings: four or five with $50,000, five or six with $100,000. He never states risk as a share of capital. With five equal positions an 8% stop costs 1.6% of the account.
>
> **Adding.** Only upward. In his example of $20,000: $10,000 at the pivot, $6,500 after a rise of 2 or 3%, $3,500 after another. In the Apple case the three purchases average $25.35.
>
> **First stop.** 7 or 8% under the purchase, no exceptions; the average loss should be nearer 5 or 6%. In a bear market 3 or 4%.
>
> **Taking profits.** Most positions at 20 to 25%. A share that makes 20% within three weeks of its breakout is held for at least eight weeks from the purchase, then judged again. The early editions said "in less than eight weeks". Google in 2004 shows the idea at its best: the ordinary rule kept 20 to 25%, and the eight-week hold stood at 48% on its last day. That case was chosen after the fact; across the cups counted for this note the exception added nothing.
>
> **Selling strength.** After months of rise, a run that is much steeper than before for one to three weeks, often with the largest one-day gain of the whole move (a *climax top*).
>
> **Selling weakness.** The largest one-day volume of the advance on a falling day, or a share that keeps closing under its 10-week average.
>
> **Short sales.** Only in a bear market, only former leaders, and five to seven months or more after their peak. He adds that most short sellers lose.
>
> Sources: the editions above; [24 Essential Lessons](https://archive.org/details/24essentiallesso00onei) (2000); [The Successful Investor](https://archive.org/details/successfulinvest0000onei) (2004); [O'Neil and Morales](https://archive.org/details/howtomakemoneyse00onei) on short selling (2005); [Galgani](https://archive.org/details/howtomakemoneyin0000galg) (2013).

> [!more] Three common misreadings, and what cannot be copied
> **"CAN SLIM is a list to buy from."** The list is the first step. Without the base, the pivot, the stop and the market rule it is a different method, and the funds that own the list show what it earns.
>
> **"The stop belongs at 8%."** It is the most that may be lost, measured from a purchase near the pivot. After a late purchase an ordinary dip reaches it.
>
> **"A follow-through day says buy the index."** In his rules it is permission to begin buying leading shares, in small size.
>
> **What cannot be copied.** In the 1960s his firm kept prices, volume and earnings of thousands of shares in a computer when few others did. That advantage is free on every screen now. His first fortune, by his account, came from three trades with borrowed money on top, just after a bear market. The same courage in 1969 would probably have ended the story. And his lasting income came from selling the tools.

### What carries over to other time frames?

**Day trading.** The distance rule moves to any time frame. The stop is planned from the trigger price, so an entry far above the trigger breaks the plan before the trade begins.

**Swing trading.** A filter should be chosen beforehand, with its price known. The 200-day average did about as well as his count of days, left more money over the ten years, and takes one glance. After a fall, the record fits a small first purchase with a stop, and no full position.

**Investing.** An index investor can leave all of it. Every version of his market rule tested here ended with less money than holding.

> [!test] Four tests for a trade log
> - Add up, for every past day, what all open trades together would have lost at their stops. Compare the largest of these sums with the worst week in the log.
> - Mark each trade with the state of the index on the day of entry: above or below the 200-day average of the Nasdaq. Compare the total and the worst losing stretch with and without the trades below it. In the count above the stretch shrank from 44 units to 18, and without 2022 only from 18 to 17.
> - Split the entries at 1.4 times the usual volume. The claim to test is that heavy volume wins more often. Across 4,887 cups it did not: 26% with it and 27% without.
> - For each follow-through day, note whether a distribution day comes within the next three sessions. In the index record 22 of 55 such signals held, against 57 of 103 without one. That difference was found by looking, so it needs new cases before anyone leans on it.

### Who was he, and where does this come from?

A broker who became a publisher. He sold the tools of his method, so his account of the results is a seller's claim until someone else checks it.

> [!more] His life in dates
> - **1933:** born on 25 March in Oklahoma, raised in Texas. Business degree at Southern Methodist University in 1955, then the Air Force ([Bloomberg obituary](https://www.wealthmanagement.com/ria-news/william-j-o-neil-investor-s-business-daily-founder-dies-at-90)).
> - **1958:** stockbroker at Hayden, Stone in Los Angeles.
> - **1961:** loses his gains on paper from the summer on, has just broken even after more than a year of good choices, marks every trade on a chart in red, and writes his first rules for selling.
> - **1962:** he tells people to sell Certain-teed short. His own firm has just recommended buying it, and by his account he [gets into trouble with the head office](https://www.wealthmanagement.com/ria-news/william-j-o-neil-investor-s-business-daily-founder-dies-at-90).
> - **1963:** his own broker, William O'Neil + Co., registers with the regulator on 3 December ([FINRA report](https://files.brokercheck.finra.org/firm/firm_894.pdf)). A seat on the New York Stock Exchange follows. His firm says he was then the youngest ever to buy one; no exchange source was found.
> - **1966:** starts the O'Neil Fund (his firm says 1965). Sold in 1975.
> - **1972:** Daily Graphs, printed chart books. They became the online service MarketSmith, now MarketSurge.
> - **1984:** the first issue of Investor's Daily on 9 April. Renamed Investor's Business Daily in 1991.
> - **1988:** *How to Make Money in Stocks*. Later editions in 1995, 2002 and 2009. More than four million copies, by [his firm's count](https://wjolegacy.williamoneil.com/).
> - **1992:** a second fund, New USA. Merged into a fund of MFS in 1997.
> - **2015:** a fund following the newspaper's list of 50 starts trading.
> - **2021:** News Corp agrees to buy the newspaper for $275m ([release](https://www.sec.gov/Archives/edgar/data/1564708/000156470821000010/release-ibdacquisition.htm)).
> - **2023:** dies on 28 May, aged 90 ([his newspaper](https://www.investors.com/news/william-oneil-legendary-investor-and-founder-of-investors-business-daily-dies-at-90/)).

> [!more] Seven questions asked of every name in this series
> | Question | What the record shows |
> |---|---|
> | Sizing | Five or six equal holdings, half bought first. Risk per trade is never stated; it comes to about 0.8 to 1.6% of the account |
> | After losses | No rule to trade smaller. He reports ten stopped trades in a row, and reads five or six as a warning about the market |
> | Keeping gains | Sells most winners at 20 to 25%. The exception is a share that gets there within three weeks |
> | Market filter | The follow-through day opens the door, five or six distribution days close it |
> | Separate books | Short sales are a separate method for bear markets |
> | Records | Every year each purchase and sale is marked on a chart, and new rules are written from the errors |
> | Preparation against execution | Selection from weekly charts and earnings tables. During the day only two things matter: a pivot crossed on volume, and a stop reached |
>
> His best-known heir is [Mark Minervini](/research/mark-minervini); by the usual account one of his own teachers on paper was [Jesse Livermore](/research/jesse-livermore). [Peter Lynch](/research/peter-lynch) bought the same kind of company with no charts, no stops and no view of the market. The [trading styles primer](/research/trading-styles-primer) holds the general evidence on momentum and stops.

> [!more] Sources, and what was not opened
> **Primary:** the [1997 annual report](https://www.sec.gov/Archives/edgar/data/882417/0000950150-97-000337.txt) and [1996 prospectus](https://www.sec.gov/Archives/edgar/data/882417/0000950150-96-000483.txt) of the New USA fund; prospectuses of the [CAN SLIM Select Growth Fund](https://www.sec.gov/Archives/edgar/data/811030/000089418919004426/canslimsummaryprospectus49.htm), the [IBD 50 fund](https://www.sec.gov/Archives/edgar/data/2104659/000121390026047001/ea0286847-05_497k.htm) and the [breakout fund](https://www.sec.gov/Archives/edgar/data/1415726/000121390026021668/ea0276317-07_497k.htm); the [FINRA report](https://files.brokercheck.finra.org/firm/firm_894.pdf) on his broker.
>
> **His books** were read through full-text search, passage by passage, never as whole pages. Page numbers were not confirmed.
>
> **Data:** index and fund prices from Yahoo Finance; daily bars of US shares, delisted ones included, from Alpaca; Treasury bills from FRED.
>
> **Not found:** any statement of his own account; the O'Neil Fund's reports to the regulator; the newspaper's own list of its follow-through days, which would allow a test of the rule as it was really used; the size of the day it requires now.
>
> **For further reading:** Morales and Kacher, [*Trade Like an O'Neil Disciple*](https://archive.org/details/tradelikeoneildi0000mora) (2010), by two of his former portfolio managers.
>
> **Added on 27 December 2026.** Two interviews of June 2002 with the Motley Fool ([part 1](https://www.fool.com/specials/2002/06/20/foolcom-tmf-interview-bill-oneil-special.aspx), [part 2](https://www.fool.com/specials/2002/06/25/foolcom-bill-oneil-interview-part-2-spec.aspx)); the passage on the Dreyfus study in [an excerpt](https://www.turtletrader.com/trader-oneil/) from *Market Wizards*; the Certain-teed passage, in search snippets of the editions of 1988 to 1995; index prices of 1961 and 1962 from Yahoo Finance. The story of 1961 rests on search snippets of the book: four copies of the older editions say that he had been right on his stocks for over a year and "just broke even".

This is a study of how one person traded. It is not advice.
