---
title: "Options primer: right about the share, and still a loss"
date: 2026-11-27
updated: 2026-12-27
edition: 2
order: 2
tags: [primer, options, research]
summary: How a call or a put makes money, why a right idea can still lose, and what to check before buying one. Shown day by day on one real Micron call.
hook: A call on Micron cost $1,065. Three weeks later it was worth $7,845. A week after that, three dollars. The share had risen 26%.
fit: Calls and puts · day traders, swing traders, investors · choosing the contract, the exit and the stake
proof: Traded option prices of December 2026 from Yahoo Finance, index data from Cboe since 1990, and published studies of private traders.
collection: options
short: Options primer
accent: "#0b6a66"
accentDark: "#5cc4ba"
cover: options-primer-cover
coverAlt: The price of a Micron share from 25 November to 24 December 2026 as a line, ending 26% higher. Under it the value of one call with a strike of $800, as columns that rise to $7,845 on 17 December and shrink to three dollars a week later.
---

> [!short]
> After this page a reader can:
> - **Read a contract:** what the strike, the last day and the price say, and how far the share must go before the buyer earns anything.
> - **See why a right idea loses:** a call needs the share to rise far enough and soon enough, and by more than the market had already charged for.
> - **Check before paying:** the move that is already in the price, the cost of getting in and out, and the evening on which to sell.
> - **Set the stake:** in a simulation the same 295 calls left one account close to the index and emptied another. Only the share of the money in each call was different.

## Twenty trading days with one Micron call

On 25 November 2026, the evening before Thanksgiving, one share of the chip maker Micron cost $601.25. For $1,065 a trader could buy the right to 100 shares at $800 each, on any day up to 24 December.

That right is a [call](def:call). The $800 is its [strike](def:strike), 24 December its [expiry](def:expiry). The $1,065 is the [premium](def:premium), and it is the most the buyer can lose. A [put](def:put) is the mirror image, the right to sell at a fixed price.

The figure holds that contract one evening at a time, at real prices. It was picked afterwards, because its month shows so much. Sell whenever it seems right.

```figure
{ "kind": "custom", "module": "options-primer-hold", "title": "One contract, one month, one decision",
  "sub": "Micron and its $800 call that ended on 24 December 2026. Dark columns: what the call would pay at once. Pale: the rest of its price.",
  "height": 700, "alt": "Micron rises from $601.25 on 25 November to $859.81 on 17 December and ends at $760.19 on 24 December 2026. The call goes from $1,065 to $7,845, falls to $2,716 on 18 December and ends at $3.",
  "table": { "head": ["Evening", "Share", "One contract"], "rows": [["25 Nov", "$601.25", "$1,065"], ["1 Dec", "$731.58", "$3,083"], ["8 Dec", "$665.15", "$1,325"], ["16 Dec", "$801.79", "$4,500"], ["17 Dec", "$859.81", "$7,845"], ["18 Dec", "$806.37", "$2,716"], ["21 Dec", "$800.00", "$1,790"], ["22 Dec", "$773.92", "$520"], ["23 Dec", "$771.03", "$105"], ["24 Dec", "$760.19", "$3"]] },
  "data": { "strike": 800, "rows": [["25 Nov",601.25,10.65,0,0,0,0,88],["27 Nov",646.95,15,0,-1.22,8.29,-2.72,82],["30 Nov",690.46,20.6,0,-2.33,10.11,-2.18,79],["1 Dec",731.58,30.83,0,-0.98,12.88,-1.67,76],["2 Dec",719.51,26.7,0,-1.18,-4.08,1.13,78],["3 Dec",761.1,43.14,0,-1.17,15.74,1.87,81],["4 Dec",727.08,31.3,0,-1.43,-13.27,2.86,85],["7 Dec",678.12,16.4,0,-4.26,-13.35,2.71,91],["8 Dec",665.15,13.25,0,-1.22,-2.7,0.78,93],["9 Dec",739.08,32.07,0,-1.16,20.68,-0.7,92],["10 Dec",709.77,22.93,0,-1.8,-9.53,2.2,97],["11 Dec",756.75,35,0,-1.71,16.55,-2.77,92],["14 Dec",739.65,25.28,0,-6.35,-6.14,2.77,98],["15 Dec",743.26,22.48,0,-2.3,1.23,-1.73,94],["16 Dec",801.79,45,1.79,-2.31,25.15,-0.31,93],["17 Dec",859.81,78.45,59.81,-2.91,37.14,-0.78,91],["18 Dec",806.37,27.16,6.37,-2.67,-35.16,-13.47,58],["21 Dec",800,17.9,0,-7.15,-3.46,1.35,63],["22 Dec",773.92,5.2,0,-3.46,-9.65,0.41,65],["23 Dec",771.03,1.05,0,-3.25,-0.41,-0.5,58],["24 Dec",760.19,0.03,0,-1.05,0,0.03,null]], "say": {
    "0": "Bought for $1,065. To pay anything at the end, the share must rise by a third in a month. Only then does the right to buy at $800 have a use.",
    "1": "The share gained 7.6% and the call 41%. A small stake moves like a much larger one. The two days on the calendar already cost something.",
    "3": "Almost three times the money in three sessions. The share is still $68 short of the strike. The whole price is hope, and hope has a market price.",
    "7": "The share fell 6.7% over the weekend and Monday. The call lost almost half.",
    "8": "Near the purchase price again, although the share is 11% higher than on that evening. Two weeks of the month are used up.",
    "9": "The share jumped 11% in a day and the call more than doubled.",
    "13": "A quiet day. The share rose $3.61 and the call still fell. A day had gone by, and movement had become a little cheaper.",
    "14": "The share closes above $800 for the first time since the purchase. From here on, part of the price is real: the call would pay $1.79 a share at once.",
    "15": "Seven times the money. After the close Micron will report its quarter. Now is the evening to decide: sell, or hold for the report.",
    "16": "The results beat the forecasts, and the share fell 6.2%. Two thirds of the call's value is gone. Look at the lowest bar: the market no longer charges for the surprise, because it is over.",
    "17": "The share stands at exactly $800. Three days are left, and what remains is time.",
    "18": "Below the strike with two days to go. The price of the call melts by the hour.",
    "19": "One day left, and $29 are missing." } },
  "note": "Last trade of each day, so the share and the option can be minutes apart. The split into three forces is computed with a standard pricing model and depends a little on the order of the steps. For 17 December the source shows no trading volume; the prices of neighbouring strikes agree. A seller gets the bid, which is somewhat lower. One example proves nothing about calls in general.",
  "source": "Yahoo Finance prices; split computed for this note", "sourceUrl": "https://finance.yahoo.com/quote/MU/history" }
```

On 17 December the contract was worth $7,845. That evening Micron [beat the forecasts](https://stockanalysis.com/news/mu-q1-fy2027-earnings-beat/). The next day the share fell 6.2% and the contract closed at $2,716. By Christmas Eve it was worth three dollars.

The buyer had been right about Micron. The same $1,065 in shares would have gained $282. There had also been time to sell, as an option can be sold on any day, like a share. On 17 of the next 20 days the last price was above $1,065.

## A call has to be right about distance and date

On its last day a call is worth the share price minus the strike, or nothing. So it breaks even at **the strike plus the price paid**. Here that was $810.65, and the share had to rise 35% to get there. A put breaks even at the strike minus the price paid.

The same evening offered other strikes on the same share and month. A call with a strike below the share price would pay at once: it is *in the money*. One above it is *out of the money*, and its price is all hope and time.

```figure
{ "kind": "hbar", "title": "One right idea, eight strikes: what $100 became", "sub": "Micron calls bought at the last trade of 25 November 2026 and held to the end on 24 December.",
  "unit": "$", "dp": 0, "highlight": ["The share itself"], "rows": [["The share itself",126],["$550 call",228,"cost $9,206"],["$600 call",239,"cost $6,700"],["$650 call",257,"cost $4,282"],["$700 call",221,"cost $2,719"],["$750 call",59,"cost $1,734"],["$800 call",0,"cost $1,065"],["$850 call",0,"cost $635"],["$900 call",0,"cost $405"]],
  "note": "Before costs. The share stood at $601.25 and ended at $760.19.", "source": "Computed from Yahoo Finance prices" }
```

One $650 call cost $4,282 and ended at $11,019. Four of the $800 calls cost almost the same, $4,260, and ended at $12.

The share finished $10 above the strike of the $750 call, and its buyer still lost 41%, because the call had cost $17.34 a share.

> [!card] What to look at before buying a call or a put
> | Moment | What to check |
> |---|---|
> | The idea | How far the share should go, and by which day |
> | The strike | Whether that move passes the strike by more than the price paid |
> | The last day | Whether it leaves time for the idea to be late |
> | A company report | Whether one falls before the last day, and what move is already priced |
> | Getting in and out | The gap between the buying and the selling price, in percent |
> | The stake | Whether the whole amount can go to zero without harm |
> | The exit | The gain or the evening at which it is sold, written down first |
>
> From the option arithmetic and the cases in this note. The order is ours.

## Time and expected movement are both in the price

Three things move an option's price.

**The share.** On the first evening the contract gained or lost about as much as 15 shares would. The broker's screen calls this [delta](def:delta) and shows 0.15. On 17 December it was 0.74. A winning call grows by itself, and so does the loss that one bad day can bring.

**The calendar.** One day cost about $60 at the start and almost $270 with a week left. On the screen this is [theta](def:theta). Over the month it took about $4,990, nearly five times the purchase price, because each rise of the share had put new hope into the price.

**The charge for movement.** Before a report nobody knows what will come, so options are priced for a jump. Once the news is out, good or bad, the charge usually falls. Its name is [implied volatility](def:implied-volatility), a yearly rate. Divided by 16 it gives a normal day: 93% means days of almost 6%.

| Report on the evening of the 17th | 16 December | 18 December |
|---|---|---|
| The Micron share | $801.79 | $806.37 |
| Implied volatility | 93% | 58% |
| The $800 call | $4,500 | $2,716 |

The share was a little higher and the call had lost 40%. Traders call this *volatility crush*.

The charge can be read beforehand. On 17 December a call and a put with a strike of $860 cost $80.60 together, 9.4% of the share price. That is the **implied move**: how far the share had to go by the last day for the pair to pay. The next day the share was down 6.2% and the pair had lost money. A week later it was down 11.6% and the pair had paid.

Are options too expensive, then? Insurance was. Since 1990, buyers of one-month puts 5% below the S&P 500 got back 53 cents of each dollar. For plain calls on the index: **No clear difference.** Since 2002 they were charged for about as much movement as came. [The count](#are-options-too-expensive)

## The same 295 calls kept one account and emptied another

A buyer can lose the whole stake and nothing more, so its size is the decision that counts. Take a one-month call on the S&P 500 with its strike at the index, bought every month since April 2002 and held to the end. Of the 295 calls 162 lost money, and 79 of those lost all or nearly all of it. The average call still gained 16%, give or take 14, before costs, in good years for shares.

```figure
{ "kind": "custom", "module": "options-primer-size", "title": "How much of the account goes into the call?",
  "sub": "295 months in order, April 2002 to December 2026, starting with $10,000. Calls valued from a Cboe index.",
  "height": 560, "alt": "At 5% of the account a month the calls turn $10,000 into about $97,000, close to the index at about $101,000. At 10% the result is about $239,000 with a fall of 78% on the way. At 25% it is about $23,000 with a fall of nearly 100%. At 50% nothing is left.",
  "table": { "head": ["Share in calls", "$10,000 became", "Deepest fall"], "rows": [["2%", "$36,100", "−20%"], ["5%", "$96,800", "−46%"], ["10%", "$238,800", "−78%"], ["25%", "$22,700", "−99.6%"], ["50%", "$0", "−100%"], ["The index", "$100,900", "−55%"]] },
  "data": { "m": [["2002-04",-100,-2.3,1.68],["2002-05",-100,-9,1.73],["2002-06",-100,-10.8,1.68],["2002-07",128,9.9,1.68],["2002-08",-100,-9.1,1.59],["2002-09",-3,4.1,1.66],["2002-10",-43,2.4,1.65],["2002-11",-99,-2.7,1.2],["2002-12",-22,2.2,1.19],["2003-01",-100,-7,1.18],["2003-02",155,3.4,1.16],["2003-03",-97,-1.7,1.11],["2003-04",165,6.1,1.16],["2003-05",205,5.5,1.04],["2003-06",-99,-1.3,0.84],["2003-07",-81,-0.1,0.9],["2003-08",164,5.1,0.93],["2003-09",-24,1.5,0.94],["2003-10",-96,-0.4,0.91],["2003-11",196,5.4,0.93],["2003-12",140,4.1,0.89],["2004-01",-48,0.8,0.86],["2004-02",-100,-1.8,0.9],["2004-03",-50,1.8,0.95],["2004-04",-100,-3.8,0.93],["2004-05",71,3.6,0.97],["2004-06",-100,-2.4,1.32],["2004-07",-98,-0.7,1.32],["2004-08",47,2.4,1.41],["2004-09",-100,-2.1,1.64],["2004-10",79,7,1.72],["2004-11",158,2.9,2.09],["2004-12",-100,-1.4,2.17],["2005-01",71,3,2.32],["2005-02",-99,-0.8,2.55],["2005-03",-100,-2.2,2.75],["2005-04",49,4.5,2.73],["2005-05",60,2,2.76],["2005-06",-29,0.9,2.94],["2005-07",-98,-0.5,3.18],["2005-08",-52,0.8,3.47],["2005-09",-100,-4.7,3.37],["2005-10",226,5.6,3.69],["2005-11",97,2,3.92],["2005-12",-15,1.5,3.84],["2006-01",3,2.4,4.23],["2006-02",20,1.6,4.44],["2006-03",-77,0.4,4.51],["2006-04",-100,-3.6,4.58],["2006-05",-95,-0.7,4.74],["2006-06",-92,-0.1,4.72],["2006-07",141,4.8,4.93],["2006-08",-2,1.2,4.97],["2006-09",121,3.7,4.83],["2006-10",142,2.5,4.92],["2006-11",79,1.9,4.96],["2006-12",-89,0.1,4.79],["2007-01",54,2,4.96],["2007-02",-100,-4.2,5.03],["2007-03",199,6.1,4.91],["2007-04",42,2.1,4.88],["2007-05",-72,0.2,4.7],["2007-06",-25,1.4,4.43],["2007-07",-100,-7.8,4.83],["2007-08",56,5.2,4.1],["2007-09",-49,1,3.9],["2007-10",-100,-3.1,4.19],["2007-11",-85,0.3,3.22],["2007-12",-100,-10.1,2.81],["2008-01",-50,2,3.09],["2008-02",-100,-3.6,2.16],["2008-03",9,2.8,1.16],["2008-04",12,2.6,1.09],["2008-05",-100,-5.6,1.8],["2008-06",-100,-4.2,1.95],["2008-07",6,2.7,1.37],["2008-08",-100,-6.8,1.81],["2008-09",-100,-24.5,1.03],["2008-10",-100,-19.7,0.22],["2008-11",78,10.9,0.14],["2008-12",-99,-4.7,0.04],["2009-01",-100,-8,0.11],["2009-02",-63,2,0.29],["2009-03",156,12.8,0.19],["2009-04",-17,2.9,0.15],["2009-05",-8,4.3,0.17],["2009-06",-28,2.3,0.17],["2009-07",202,7.4,0.18],["2009-08",65,4,0.18],["2009-09",13,2.8,0.13],["2009-10",-75,0.9,0.07],["2009-11",-72,0.6,0.06],["2009-12",151,4.3,0.05],["2010-01",-100,-2.4,0.06],["2010-02",192,5.3,0.1],["2010-03",220,4.6,0.17],["2010-04",-100,-9.9,0.16],["2010-05",-13,2.8,0.16],["2010-06",-98,-1.8,0.09],["2010-07",-84,1.2,0.15],["2010-08",141,5.1,0.15],["2010-09",125,4.4,0.15],["2010-10",-15,2,0.14],["2010-11",154,3.8,0.14],["2010-12",76,3.1,0.14],["2011-01",162,4.6,0.15],["2011-02",-100,-5,0.13],["2011-03",11,2.9,0.1],["2011-04",14,2,0.07],["2011-05",-100,-4.8,0.03],["2011-06",32,3.1,0.05],["2011-07",-100,-13.1,0.02],["2011-08",65,7.8,0.02],["2011-09",-79,0.1,0.01],["2011-10",-90,-1.6,0.02],["2011-11",-87,0.2,0.01],["2011-12",155,8,0.01],["2012-01",112,3.4,0.03],["2012-02",99,3.2,0.11],["2012-03",-100,-1.8,0.08],["2012-04",-100,-5.1,0.09],["2012-05",-12,2.8,0.09],["2012-06",17,2.7,0.09],["2012-07",189,4.1,0.1],["2012-08",115,3.2,0.09],["2012-09",-89,0,0.11],["2012-10",-100,-5.4,0.11],["2012-11",306,6.4,0.08],["2012-12",213,3.7,0.04],["2013-01",171,2.6,0.09],["2013-02",186,3.1,0.1],["2013-03",-98,-1.1,0.09],["2013-04",125,6.3,0.06],["2013-05",-100,-4.6,0.04],["2013-06",245,6.2,0.05],["2013-07",-100,-1.6,0.04],["2013-08",145,4.2,0.05],["2013-09",-20,1.5,0.01],["2013-10",225,2.8,0.14],["2013-11",-31,0.8,0.08],["2013-12",23,1.6,0.07],["2014-01",-83,0.3,0.04],["2014-02",48,2.1,0.02],["2014-03",-91,-0.1,0.05],["2014-04",-60,0.5,0.04],["2014-05",255,4.5,0.03],["2014-06",-81,-0.1,0.04],["2014-07",-96,-1,0.02],["2014-08",170,3.1,0.03],["2014-09",-100,-7.2,0.02],["2014-10",253,9,0.02],["2014-11",-74,0,0.02],["2014-12",-100,-3.6,0.04],["2015-01",97,4.1,0.03],["2015-02",-96,-0.9,0.01],["2015-03",-72,0,0.03],["2015-04",83,2.1,0.02],["2015-05",-85,0.1,0.02],["2015-06",-66,0.8,0.02],["2015-07",-100,-4.1,0.02],["2015-08",-89,1.2,0.09],["2015-09",62,3.5,0.07],["2015-10",69,2.6,0.01],["2015-11",-100,-2.1,0.13],["2015-12",-100,-4,0.25],["2016-01",-37,2.2,0.23],["2016-02",268,6.6,0.29],["2016-03",29,1.8,0.34],["2016-04",-100,-1.7,0.22],["2016-05",-5,1.4,0.28],["2016-06",183,4.6,0.26],["2016-07",-14,1.4,0.31],["2016-08",-99,-1.5,0.31],["2016-09",-86,0.3,0.29],["2016-10",89,2.4,0.31],["2016-11",247,3.8,0.5],["2016-12",-79,0.4,0.5],["2017-01",311,3.5,0.52],["2017-02",60,1.5,0.53],["2017-03",-98,-0.8,0.72],["2017-04",-47,0.9,0.8],["2017-05",100,2.3,0.89],["2017-06",118,1.8,1],["2017-07",-99,-1.5,1.02],["2017-08",155,3,1.02],["2017-09",190,2.6,1.03],["2017-10",-29,0.6,1.07],["2017-11",290,3,1.23],["2017-12",380,4.7,1.29],["2018-01",-100,-2.6,1.41],["2018-02",-57,0.7,1.56],["2018-03",-100,-2,1.74],["2018-04",20,2.1,1.73],["2018-05",157,2.7,1.89],["2018-06",-19,1,1.9],["2018-07",32,1.6,1.94],["2018-08",158,3,2.03],["2018-09",-100,-5.4,2.12],["2018-10",-98,-1.2,2.27],["2018-11",-100,-9.6,2.32],["2018-12",154,9.2,2.37],["2019-01",79,3,2.4],["2019-02",-1,1.4,2.38],["2019-03",109,2.9,2.4],["2019-04",-97,-0.8,2.38],["2019-05",61,3.5,2.37],["2019-06",-2,1.6,2.15],["2019-07",-100,-4.2,2.11],["2019-08",78,4.3,1.87],["2019-09",-84,0.3,1.92],["2019-10",199,3.8,1.64],["2019-11",119,2.9,1.54],["2019-12",204,3.1,1.54],["2020-01",17,1.5,1.54],["2020-02",-100,-27.7,1.55],["2020-03",183,21.6,0.27],["2020-04",-86,-0.6,0.14],["2020-05",178,9,0.12],["2020-06",13,3.9,0.18],["2020-07",106,5.2,0.16],["2020-08",-92,-1.1,0.1],["2020-09",129,5.1,0.11],["2020-11",129,4.8,0.09],["2020-12",28,2.4,0.08],["2021-01",85,4,0.09],["2021-02",-73,0.4,0.04],["2021-03",295,6.7,0.04],["2021-04",-87,-0.5,0.02],["2021-05",-13,1.7,0.01],["2021-06",228,4.7,0.03],["2021-07",-4,2,0.05],["2021-08",-31,0.8,0.06],["2021-09",-87,0.2,0.04],["2021-10",221,5.4,0.05],["2021-11",-89,-0.5,0.05],["2021-12",-100,-2.9,0.06],["2022-01",-91,-0.3,0.13],["2022-02",-49,1.6,0.41],["2022-03",-79,-0.3,0.46],["2022-04",-100,-11.1,0.78],["2022-05",-100,-5.9,1.01],["2022-06",13,3.3,1.69],["2022-07",277,11.1,2.29],["2022-08",-100,-7.6,2.63],["2022-09",-100,-5.2,3.12],["2022-10",79,5.3,3.65],["2022-11",-99,-1.6,4.14],["2022-12",-64,1.3,4.22],["2023-01",63,3.1,4.51],["2023-02",-100,-2.8,4.66],["2023-03",104,5.6,4.59],["2023-04",-1,1.7,4.98],["2023-05",239,5.7,5.06],["2023-06",73,2.9,5.07],["2023-07",-100,-3.5,5.25],["2023-08",73,3.2,5.29],["2023-09",-100,-3.8,5.32],["2023-10",259,6.9,5.35],["2023-11",261,4.7,5.26],["2023-12",-13,1.4,5.24],["2024-01",192,4,5.22],["2024-02",133,3,5.23],["2024-03",-100,-2,5.25],["2024-04",240,6.8,5.25],["2024-05",133,3.3,5.25],["2024-06",7,1.5,5.25],["2024-07",-67,0.8,5.2],["2024-08",75,3,5.09],["2024-09",84,2.5,4.78],["2024-10",-11,1.5,4.52],["2024-11",-83,0.1,4.41],["2024-12",-63,0.2,4.23],["2025-01",18,2.1,4.21],["2025-02",-100,-5.7,4.22],["2025-03",-100,-6.8,4.2],["2025-04",333,12.1,4.22],["2025-05",-59,0.5,4.27],["2025-06",217,5.6,4.26],["2025-07",79,2.8,4.25],["2025-08",85,3,4.12],["2025-09",-81,-0.5,3.91],["2025-10",-97,-1.8,3.87],["2025-11",26,2.7,3.8],["2025-12",20,1.7,3.56],["2026-01",-97,-1,3.57],["2026-02",-100,-4.3,3.6],["2026-03",227,8.3,3.61],["2026-04",178,5.3,3.62],["2026-05",-83,0.3,3.6],["2026-06",-63,0.5,3.64],["2026-07",25,2.6,3.7],["2026-08",-91,-0.4,3.71],["2026-09",-1,1.3,3.97],["2026-10",-100,-6.2,4.1],["2026-11",-22,4.3,4.13]] },
  "note": "A simulation on past prices. Before taxes; contracts are treated as divisible. Falls are measured from month to month.", "source": "Computed from Cboe, S&P 500 and Treasury bill data" }
```

With 5% in each call, $10,000 became $96,800, close to the index, after a fall of 46% on the way. With 10% it became more, after a fall of 78%. With half, nothing was left.

The reason is arithmetic. After three stakes lost in full, an account that puts in 5% each time still has 86% of its money. One that puts in half has an eighth.

The dollar results are a model's: no order was filled at those prices. At a cost of 5% for every purchase and sale, no size made more than about $21,000, against $100,900 in the index. [The 295 calls](#what-did-295-monthly-calls-earn)

## The cheapest strike is the longest shot

The $900 call cost $405 and looked like the bargain of the evening. The share would have had to rise by half. A careful rule leads straight to it. An account of $50,000 that risks 1% on a trade has $500 to lose. Of the eight contracts above, only the $900 call fits. The other answers are to pass, or to buy 16 shares with a stop 5% lower: $481 at risk, unless the price jumps over the stop.

Cheap contracts are also dear to trade. In a study of private traders the [spread](def:spread), the gap between buying and selling price, averaged 29% for options slightly out of the money. On a $400 contract that is $116. For large US shares it is about 0.04%. [The studies](#for-private-traders-the-spread-is-the-biggest-bill)

## Seven times the money, and a report tonight

The evening of 17 December was the hard one. Selling meant missing a further jump. Holding was a new bet of $7,845.

**Fix the first sale at the purchase.** Take two of these contracts, for $2,130. On 1 December one alone was worth $3,083, more than both had cost. A buyer with the note "sell one when it pays for both" sold it there.

| Two contracts, bought for $2,130 | Result |
|---|---|
| Both held to the end | −$2,124 |
| One sold on 1 December, one held | +$956 |
| Both sold on the best evening, known only afterwards | +$13,560 |

**Not tested here.** One month of one share is an example, and the early sale gave up $4,762 against the best evening.

**Holding on until nothing is left.** In a study of 32,791 company reports, private buyers paid up for options just before the news and [held on afterwards while the price fell](https://mitsloan.mit.edu/ideas-made-to-matter/retail-investors-lose-big-options-markets-research-shows). Two days before its end the Micron contract still brought $520. An evening to sell, written down at the purchase, can save that much.

**A bigger bet after a win.** Five times the money, twice in a row, makes 25 if everything goes into the second bet. Then one zero takes it all. A Reddit account that, by its own pictures, made a million on Nvidia options closed its last bet for $740,000 at 9:32. By the close the same contracts were worth $95,000. A stake fixed as a share of the account also grows after a win, but slowly.

## Three readers, three uses

**Day trading.** With a same-day option the stake takes the place of the stop, and the clock runs by the minute. On 24 December a $740 call on the S&P 500 fund SPY cost $15 a contract at the open and $69 about an hour later. By 12:45 it was at $5, and it ended worth $23. Price levels belong on the chart of the share: the option's own chart mixes in time and volatility.

**Swing trading.** A call held through a report is a second bet, on the size of the surprise. The implied move is its price.

**Investing.** Selling a call every month on shares already owned looks like extra income. A Cboe index that does this with the S&P 500 made 6.1% a year from 2002 to 2026, against 9.9% for the shares alone. Its deepest fall was 40%, against 55%.

> [!test] Try this before the next ten company reports
> No trade is needed. The evening before each report, take the options that end soonest after it. Add the prices of the call and the put nearest to the share price and divide by the share price. On their last day, write the move that came beside it. How often was it larger?
>
> For day traders: do the same with ten same-day options on one index fund, once at a fixed time after the open and once at the close.

**Read next.** [Karen Bruton](/research/karen-bruton) sold options, which wins nearly every month until one fast fall. [Mark Spitznagel](/research/mark-spitznagel) buys the puts that nearly always expire worthless, as cover against a crash. The [Nvidia account](/research/nvda-options-500-to-1-million) shows what the same bets made on other fortnights.

## Under the hood

Measured: one Micron contract day by day, the price of movement in 442 months since 1990, and 295 monthly calls on the S&P 500. Not measured: anyone's judgement, real buying and selling prices, or calls on single shares over many years.

### What do delta, gamma, theta and vega say about the Micron call?

They are the names of the bars under the first figure. **Delta** was 0.15 on the first evening, so the contract behaved like 15 shares. On 17 December it was 0.74. That growth is called **gamma**, and it is why a winning option speeds up. **Theta** is the pull of the calendar.

**Vega** is the pull of the price of movement. A call on a share that never moves is worth little. On a share that jumps about it is worth a lot, because its holder takes part in the rises and is spared the falls. So every option price contains a bet on how much the share will swing.

Over the month the share gave this call about $5,000, the calendar took about $5,000, and cheaper movement took the last $1,070.

```figure
{"kind":"explorer","title":"The same Micron call with three dials","sub":"Price of the share, days left, and the volatility the market charges for. The first three buttons are real evenings.","type":"call","strike":800,"contracts":1,"cost":10.65,"underlying":"Micron","price":{"min":550,"max":950,"value":601,"step":1},"days":{"max":29,"value":28.9,"step":0.1},"iv":{"min":20,"max":140,"value":88},"presets":[["25 November",601,28.9,88],["17 December",860,6.9,91],["18 December",806,5.9,58],["18 Dec without the crush",806,5.9,91],["Share at $900, last day",900,0,58]],"ymax":190,"note":"Black-Scholes model, 4% interest, no dividend. Small differences from the traded prices come from rounding."}
```

> [!evidence] The Greeks of this call in one table, and how sure the split is
> | Name | Question it answers | 25 November | 17 December |
> |---|---|---|---|
> | **Delta** | How much does the contract gain if the share rises $1? | $15 | $74 |
> | **Theta** | What does the next day cost? | about −$60 | about −$270 |
> | **Vega** | What does one point of implied volatility add? | $40 | $38 |
>
> Gamma is the change of delta. On the first evening a rise of $10 in the share added about 0.016 to it.
>
> Delta is also a rough guide to the chance of ending beyond the strike, and for a call it is a little too high. On the first evening it said 15%. The chance contained in the same price was about 10%.
>
> **How the days were split.** Implied volatility was worked out from each day's two closing prices. Then each day was repriced in steps: first the date, then the share, then the volatility. Over the month the share gave $5,000, the calendar took $4,992 and volatility took $1,070. With the volatility step first, the share gives $4,241, the calendar takes $4,886 and volatility $417. The message is the same and the small print is not exact. The last trade of an option can also be older than the share's close, and that error lands in the volatility.

> [!more] What the broker's screen shows, and what happens on the last day
> An option appears as something like `MU Dec 24 '26 $800 Call`: the share, the expiry, the strike and the kind. Beside it stand the **bid** and the **ask**, the best prices to sell at and to buy at. The gap between them is the [spread](def:spread). **Volume** counts the contracts traded today, **open interest** the contracts that exist.
>
> **At the end.** A US option on a single share can be used on any day until expiry (*American style*). Most index options can be used only at the end (*European style*). A share option that is one cent or more in the money on the last day is [normally exercised without being asked](https://www.optionseducation.org/referencelibrary/faq/options-exercise), so its holder can wake up owning or owing 100 shares per contract. Brokers may set another threshold, and some close such positions in the last hours at whatever price there is.
>
> **Dividends and splits.** The holder of a call gets no dividend. After a share split the contract is adjusted, so nothing is gained or lost.

### What did the report do to the charge for movement?

It cut it from 91% to 58% overnight. At the old charge the $800 call would have been worth about $4,060 on 18 December, and it closed at $2,716. Buying both sides did not avoid that. The share fell 6.2% overnight, and the call and put at $860 lost 17% together. Only because the share kept falling did the pair end with a gain of 24%.

```figure
{ "kind": "line", "title": "What the market charged for Micron's swings", "sub": "Implied volatility of the $800 call at each close. The report came after the close of 17 December.",
  "unit": "%", "x": ["25 Nov","27 Nov","30 Nov","1 Dec","2 Dec","3 Dec","4 Dec","7 Dec","8 Dec","9 Dec","10 Dec","11 Dec","14 Dec","15 Dec","16 Dec","17 Dec","18 Dec","21 Dec","22 Dec","23 Dec"], "series": [{ "name": "Implied volatility", "values": [88,82,79,76,78,81,85,91,93,92,97,92,98,94,93,91,58,63,65,58] }], "marks": [["17 Dec", "report tonight"], ["18 Dec", "58%"]], "zero": true, "height": 260,
  "note": "Worked out from the last trades of the day (Black-Scholes, 4% interest). Calls with strikes of $780, $820, $850 and $900 show the same fall.", "source": "Computed from Yahoo Finance prices" }
```

The $800 call had not been overpriced. The market charged for swings of 88%, and over the next 20 sessions Micron swung at a rate of 85%. The company had reported sales more than four times those of the year before. The call still died.

### What does the seller of an option take on?

The duty. The seller, or *writer*, takes the premium and is often a market maker, a firm that quotes both prices all day and covers its risk with shares. So there are four basic positions. On 25 November the $600 call cost $67 and the $600 put $66.

```figure
{ "kind": "custom", "module": "options-primer-four", "title": "Four positions, one dial",
  "sub": "Micron contracts with a strike of $600, at the prices of 25 November 2026. Result of one contract on the last day.",
  "height": 560, "alt": "Four small charts of the result at expiry. The buyer of the call loses at most $6,700 and gained $9,319 at the actual price of $760.19; the seller of the call has the opposite. The buyer of the put loses at most $6,600; the seller of the put kept $6,600.",
  "table": { "head": ["Micron at the end", "Buy the call", "Sell the call", "Buy the put", "Sell the put"], "rows": [["$451", "−$6,700", "+$6,700", "+$8,300", "−$8,300"], ["$601", "−$6,600", "+$6,600", "−$6,600", "+$6,600"], ["$760.19 (actual)", "+$9,319", "−$9,319", "−$6,600", "+$6,600"]] },
  "data": { "strike": 600, "call": 67, "put": 66, "start": 601.25, "end": 760.19, "min": 400, "max": 850 },
  "note": "Before costs, and without the deposit a broker demands from sellers.", "source": "Yahoo Finance prices; results computed for this note" }
```

The seller of this put can lose up to $53,400, if the share goes to zero. **The seller of a call without the shares has no ceiling on the loss.** That loss does not wait for the last day. Whoever sold the $800 call for $1,065 would have paid about $7,845 to get out on 17 December. A week later the whole premium was earned, for a seller who could still hold on. The broker can demand more money on such an evening, or close the position.

Everything else is built from these four. [Ed Thorp](/research/ed-thorp) bought one security, often a warrant, and sold a related one against it when their prices did not fit.

> [!more] The strategies named in posts, each in one line
> **Paying premium**
> - **Long call, long put:** one bought option. It needs the share to move enough, soon enough.
> - **"Lotto":** a cheap option far out of the money with hours or days to live.
> - **Earnings play:** options bought before a report. They need a move bigger than the implied move.
> - **Straddle:** a call and a put with the same strike. It needs a large move in either direction.
> - **LEAPS:** options with a year or more to run. They lose little per day and cost more at the start.
>
> **Taking premium**
> - **Covered call:** own 100 shares and sell a call on them. The premium is kept, and any rise beyond the strike is given away.
> - **Cash-secured put:** sell a put and hold the money to buy the shares. At the end it has the same shape as a covered call.
> - **The wheel:** sell puts until the shares arrive, then sell calls on them.
> - **Credit spread, iron condor:** sell an option and buy a further one as insurance. The loss is capped, usually at several times the premium.
> - **Naked call or put:** sold without insurance.
>
> **Rolling** means closing one option and opening another with a later date or another strike.

### Are options too expensive?

Index insurance was. For the plain call the difference is too small to tell from chance. Three guesses first.

```figure
{ "kind": "check", "title": "Three guesses before the numbers", "items": [
  { "q": "Of 100 option contracts in the US, how many expire worthless?", "options": ["About 22", "About 50", "About 90"], "answer": 0, "why": "About 22. The industry's own school says that more than 72% are closed before the end and 6% are exercised. The popular 90% is a myth. A contract that was sold on in time may still have lost most of its price for its first owner." },
  { "q": "Since 2002 the S&P 500 rose in 200 of 295 option months. In how many of those 200 did a one-month call at the money still lose?", "options": ["About 20", "About 67", "About 130"], "answer": 1, "why": "In 67, one in three. The index went up, but by less than the call had cost." },
  { "q": "On 2 March 2020 the VIX stood at 33. At what yearly rate did the S&P 500 swing over the next 21 sessions?", "min": 0, "max": 120, "step": 1, "unit": "%", "answer": 93, "why": "93%. It was the largest miss since 1990. The price of movement is usually too high and now and then far too low." } ],
  "source": "Options Industry Council; Cboe and Yahoo Finance data, computed for this note", "sourceUrl": "https://www.optionseducation.org/referencelibrary/faq/options-exercise" }
```

For the S&P 500 the price of movement has a famous name, the **VIX**. Cboe computes it from index options that end in about 30 days ([Cboe on the VIX](https://www.cboe.com/tradable-products/vix/)). A VIX of 16 says that a normal day is about 1%. On 24 December 2026 it closed at 14.8.

```figure
{ "kind": "hbar", "title": "How far the VIX missed", "sub": "S&P 500, January 1990 to November 2026. Number of months, by the gap between the VIX and the swings that followed.",
  "unit": "", "dp": 0, "highlight": ["10 to 20 points too low", "Over 20 points too low"], "rows": [["Over 10 points too high",54],["5 to 10 points too high",156],["Up to 5 points too high",160],["Up to 5 points too low",52],["5 to 10 points too low",5],["10 to 20 points too low",9],["Over 20 points too low",6]],
  "note": "Swings are measured from closing prices, as a yearly rate. Neighbouring months hardly overlap.", "source": "Computed from Cboe and Yahoo Finance data" }
```

In 370 of 442 months, 84%, less movement came than the VIX had said on the first trading day. On average it said 19.5 and 15.3 came. The gap of 4.2 points has a margin of about 0.7. In 15 months it was more than ten points too low. In March 2020 it said 33, and 93 came. The seller of movement earns a little often and pays a lot rarely.

The VIX is built from options at all strikes and gives large moves more weight. A plain call can be priced from another Cboe index, which owns the S&P 500 and sells one such call every month. Since 2002 those calls were priced for swings of 16.5 on average, and 15.9 came. **The extra was 0.6 points, with a margin of 0.9.** That cannot be told from zero.

[The note on Karen Bruton](/research/karen-bruton) works out the 53 cents for the put from a further Cboe index. Buyers of the plain call since 2002 got back $1.14, in years when the index rose.

> [!evidence] Decades, single shares, single days, and how each number was made
> | Period | Months | VIX | Came | Gap, with 95% margin | Less came in |
> |---|---|---|---|---|---|
> | 1990 to 1999 | 119 | 18.5 | 13.0 | 5.5 ± 0.8 | 91% |
> | 2000 to 2009 | 120 | 22.0 | 18.7 | 3.3 ± 1.4 | 78% |
> | 2010 to 2019 | 120 | 17.1 | 13.1 | 3.9 ± 1.1 | 85% |
> | 2020 to November 2026 | 83 | 20.7 | 16.9 | 3.8 ± 2.1 | 81% |
>
> **Single shares.** Cboe computes the same kind of index for Apple, Amazon, Alphabet, Goldman Sachs and IBM. From February 2011 to November 2026 less came than was charged in 74% of the months. The average gap was 3.3 points, with a margin of 1.1. These are five large survivors and say little about small companies.
>
> **Single days.** VIX1D prices the next day. On 73% of 1,158 days since May 2022 the index moved less than the one normal step it named. For a bell curve the share would be 68%. The largest surprise was 5 November 2026: 0.8% priced, 4.4% came.
>
> **Research** that rebuilt the fair price of movement from option prices for five indexes and 35 US shares also found it mostly above the movement that followed, strongly so for the indexes ([Carr and Wu, 2009](https://ideas.repec.org/a/oup/rfinst/v22y2009i3p1311-1341..html)).
>
> **Method.** Swings are the root mean square of daily changes over 21 sessions, times the root of 252. The VIX is a price for squared movement, which gives large days more weight. Compared in squares, 436 was charged and 325 came, a gap of 110 with a margin of 54.
>
> **The monthly calls** come from Cboe's BuyWrite index (BXM), April 2002 to December 2026 ([Cboe on the index](https://www.cboe.com/us/indices/dashboard/bxm/)). Its growth, compared with the index including dividends, gives the value of each new call at the close of the day it was sold. No order was filled at these prices. The strike is not in the file and was taken as the next multiple of 5 above the level of the roll day. Other choices for it, and for the dividend, move the gap between 0.5 and 0.7. One month (October 2020) is missing.

> [!more] Other start days, and the two largest misses
> Started on other days of the month, the share of months with less movement than the VIX had said runs from 83% to 88%. In October 2008 it said 40 and 83 came. In March 2020 it said 33 and 93 came. In the months of the 295 calls the VIX said 19.3 on average, against 16.5 in the calls themselves.

> [!more] How the VIX behaves
> - It rises when shares fall. It jumps fast and fades slowly. Its average since 1990 is 19.4, its middle value 17.6.
> - A VIX of 30 means that one-month options cost about twice as much as at 15.
> - It says nothing about direction, and little about options that end today.
> - Divided by 16 it names a day that the index should stay within about two times out of three. In fact it did so on 82% of days since 1990.

### What did 295 monthly calls earn?

On average 16%, with a margin of 14. That is no proof that buying calls pays. The S&P 500 made 9.9% a year in this period, which helps every call. From 2002 to 2009 the average call lost 10%. Without the best 15 months the average gain is 2%. With a cost of 5% of the price for each purchase and each sale, it is 5% before leaving any month out.

```figure
{ "kind": "bar", "title": "The same 295 months, in calls and in shares", "sub": "Number of months by result. One-month calls at the money on the S&P 500, against the index itself with dividends.",
  "unit": "", "dp": 0, "x": ["all lost","to −50%","to 0%","to +50%","to +100%","to +200%","above"], "xName": "Result of the month", "series": [{ "name": "Calls", "values": [79,46,37,27,31,48,27] }, { "name": "Index", "values": [0,0,93,202,0,0,0] }], "labels": "all", "height": 310,
  "note": "Each step starts where the one before it ends. All lost means a loss of 95% or more. Before costs and taxes.", "source": "Computed from Cboe's BuyWrite index and S&P 500 data" }
```

The index stays between −28% and +22% a month. The calls range from the loss of everything to a gain of 380%. The price of each call is worked out from the BuyWrite index, which has to value the real contract every evening. Each was held to the evening before its last day.

> [!more] How the accounts of different size ended
> With 5% of the account in calls each month, the buyer did about as well as the index. With 10% the account ended higher, at about $238,800. With 25% it had lost more than 99% by February 2009, and it ended with less than a quarter of what the index made. With half, it was gone. The rest of the money waited in Treasury bills. At a cost of 5% for each purchase and each sale, the best size ended with about a fifth of what the index made.

### How are the screenshot gains made?

With five things together: a strike out of the money, days or hours to live, a large part of the account, an event, and a move bigger than the market had priced. The SPY call of 24 December had at least two of them. The fund opened at $736.62, below the strike. It is called **0DTE**, zero days to expiry, and cost $15 a contract in the first minute.

```figure
{ "kind": "tape", "title": "A same-day call, from the open to the bell", "sub": "SPY and its $740 call that ended the same day, 24 December 2026, a half day. Five-minute steps.",
  "x": ["09:30","09:35","09:40","09:45","09:50","09:55","10:00","10:05","10:10","10:15","10:20","10:25","10:30","10:35","10:40","10:45","10:50","10:55","11:00","11:05","11:10","11:15","11:20","11:25","11:30","11:35","11:40","11:45","11:50","11:55","12:00","12:05","12:10","12:15","12:20","12:25","12:30","12:35","12:40","12:45","12:50","12:55","13:00"], "ticks": [[0,"09:30"],[6,"10:00"],[12,"10:30"],[18,"11:00"],[24,"11:30"],[30,"12:00"],[36,"12:30"]],
  "panels": [ { "name": "SPY", "short": "SPY", "desc": "price every five minutes", "unit": "$", "height": 190, "lines": [{ "name": "SPY", "values": [737.38,738.27,738.62,738.43,738.84,738.78,739.29,739.4,739.86,739.56,739.49,739.77,740.04,739.79,740.04,739.94,739.98,739.9,739.67,739.57,740.08,740,740.27,740.25,740.23,739.51,739.34,739.38,739.74,739.84,740.29,740.26,739.73,740.02,740.17,740.23,739.78,739.52,739.11,739.3,null,null,null] }], "levels": [[740, "strike $740"]] },
    { "name": "The $740 call", "short": "call", "desc": "price per share, five-minute bars", "unit": "$", "height": 210, "candles": [[0.15,0.26,0.11,0.2],[0.23,0.36,0.18,0.35],[0.34,0.55,0.32,0.4],[0.4,0.43,0.23,0.31],[0.31,0.41,0.29,0.38],[0.38,0.38,0.28,0.33],[0.33,0.48,0.26,0.47],[0.46,0.58,0.4,0.47],[0.47,0.67,0.4,0.64],[0.65,0.7,0.47,0.49],[0.49,0.49,0.35,0.46],[0.46,0.55,0.42,0.5],[0.51,0.69,0.44,0.63],[0.62,0.67,0.42,0.49],[0.5,0.61,0.4,0.58],[0.59,0.62,0.42,0.51],[0.51,0.57,0.45,0.51],[0.51,0.53,0.45,0.47],[0.48,0.52,0.25,0.32],[0.33,0.35,0.26,0.29],[0.28,0.59,0.28,0.49],[0.5,0.56,0.4,0.43],[0.44,0.55,0.36,0.55],[0.55,0.67,0.5,0.55],[0.54,0.65,0.51,0.51],[0.52,0.53,0.22,0.25],[0.25,0.26,0.18,0.18],[0.18,0.18,0.11,0.17],[0.17,0.23,0.14,0.23],[0.23,0.31,0.19,0.27],[0.28,0.56,0.28,0.53],[0.54,0.58,0.34,0.49],[0.51,0.58,0.22,0.29],[0.29,0.4,0.28,0.37],[0.38,0.52,0.36,0.46],[0.48,0.64,0.44,0.49],[0.48,0.5,0.19,0.23],[0.24,0.27,0.1,0.15],[0.14,0.15,0.05,0.05],[0.06,0.07,0.04,0.05],[0.05,0.06,0.02,0.05],[0.09,0.25,0.01,0.17],[0.23,0.31,0.02,0.04]], "min": 0 } ],
  "note": "SPY's prices after 12:50 are missing at the source. It closed at $740.23.", "source": "Yahoo Finance", "sourceUrl": "https://finance.yahoo.com/quote/SPY/history" }
```

At 12:45 it cost 5 cents, with SPY less than a dollar below the strike. In the last five minutes it traded at 1 cent and at 25 cents. SPY closed at $740.23, so the right was worth 23 cents. More than 1.5 million of these contracts changed hands that day. Near the strike in the last hours everything rests on a few cents and minutes.

In 2025 such options made up [59% of all trading in S&P 500 index options](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Trading-Volume-for-December-and-Full-Year-2025/default.aspx), and in July 2026 [a record 66%](https://ir.cboe.com/news/news-details/2026/Cboe-Global-Markets-Reports-Trading-Volume-for-July-2026/default.aspx).

What a screenshot leaves out is the number of people who made the same bet and posted nothing. On the day the Micron call ended at three dollars, 54,575 contracts of it still changed hands.

> [!more] What to ask of any screenshot of an option gain
> - **The contract:** which share, call or put, strike, expiry.
> - **The stake:** contracts times 100 times the price, and what part of the account that was.
> - **The times:** bought when, sold when, and days left at the purchase.
> - **The move:** the share at both moments, and the distance to the strike.
> - **The price of movement:** implied volatility at both moments, or at least the VIX.
> - **The event,** and the implied move before it against the move that came.
> - **The quiet case:** what the position was worth if the share had done nothing.

### For private traders the spread is the biggest bill

A share of a large US company can be bought and sold for a few hundredths of a percent. For options the gap is counted in whole percents.

```figure
{ "kind": "hbar", "title": "The gap between buying and selling price", "unit": "%", "sub": "Average quoted spread as a share of the price.",
  "rows": [["Shares in the S&P 500", 0.04, "0.0355%"], ["All options private traders chose", 12.6], ["Options on S&P 500 shares", 17.2, "another study"], ["Trades of up to $250", 23.5], ["Slightly out of the money", 29]],
  "note": "The three rows on private traders cover November 2019 to June 2021. A quoted spread is the outer limit: many orders are filled inside it.", "source": "Bryzgalova, Pavlova and Sikorskaya, Journal of Finance 2023, and studies cited there", "sourceUrl": "https://lbsresearch.london.edu/id/eprint/2827/" }
```

The study behind most of these numbers followed trades that can be recognised as private, about 30% of all private option trading by its own estimate. Held for ten days, they lost $2.1bn in 20 months. Before trading costs the same group was slightly ahead. The distance of their prices from the middle between bid and ask came to $6.4bn. Those who bought options lost even before costs, and those who sold them did better.

The strongest evidence on the other side comes from a study that could see single accounts. In $15bn of private trades in shares and options, the options brought "relatively small losses despite wide bid-ask spreads" ([Bogousslavsky and Muravyev, abstract](https://hkubs.hku.hk/event/an-anatomy-of-retail-option-trading)). Its authors call their average trader fairly sophisticated. None of these studies says that nobody wins.

> [!more] Longer holding, and what happens around company reports
> Counted to the last day of each contract, the order turned round: buyers gained and sellers lost, mostly through large price moves in options of 3 to 12 months ([Bryzgalova, Pavlova and Sikorskaya, 2023](https://lbsresearch.london.edu/id/eprint/2827/)).
>
> Around company reports it gets worse. The 32,791 announcements were made between 2010 and February 2021. Private buyers also paid wide spreads. The authors put the loss at 5% to 9% on average, and at 10% to 14% for the most volatile companies ([their slides](https://qgroup.wildapricot.org/resources/2024%20Spring%20Seminar/Presentations/LosingIsOptional_20240430%20So.pdf)).

> [!evidence] Same-day options, India, and what was not read in full
> - **Same-day options on the S&P 500.** A 2023 working paper estimated that private traders as a group lost about $358,000 a day after options began to end on every weekday in 2022 ([Bloomberg on the paper](https://www.bloomberg.com/news/articles/2023-04-21/day-traders-lose-358-000-per-day-gambling-on-zero-day-options)). That is a sum for everybody, small beside the volume, and the paper itself could not be opened for this note. No later repeat with a loss per trade was found.
> - **India,** where the regulator sees every account: 87.7% of individuals in share futures and options lost money in the year to March 2026, after costs ([Business Today on the SEBI study](https://www.businesstoday.in/markets/story/rs91685-cr-lost-88-of-individual-traders-lost-money-in-fy26-options-drove-92-of-losses-550474-2026-08-21)). A study of all private option trades at India's largest exchange finds significant losses. When rules made trading dearer, traders moved to cheaper options and did worse ([Agarwal, Ghosh, Prabhala and Zhao, 2025](https://www.aeaweb.org/conference/2026/program/paper/StD8aadb)).
> - **Read how far.** The Journal of Finance paper was read in its results section, the announcement study in the authors' slides, the account study and the Indian paper in the abstract.
> - **The other traps.** Far strikes may barely trade, so a position can be hard to leave. A stop order on an option can be filled far from its level, because option prices jump. The amount paid is the only firm limit.

### What can a trade log show?

Whether the idea was better than the instrument, and whether the priced move was worth buying.

> [!test] For a trade log
> For every option trade, also write down the share price at the same two moments. Multiply the share's move by the delta at the entry, and compare it with what the option really made. The difference is what gamma added and what time, volatility and the spread took. If over 50 trades it is negative and larger than the gain from the share's moves, the idea was better than the instrument.

> [!test] For price history
> Before each report, write down the implied move and compare it with the move that came. For Micron on 17 December 2026, with a week to run, 9.4% was priced. Overnight 6.2% came, and 11.6% by the last day. A buyer of both sides needs the second number to be larger on average, and by more than the spread.

> [!warn] Arithmetic and advice
> The arithmetic in this note holds for everybody: what a contract pays at the end, where it breaks even, what a day costs. The history holds for its period. Neither says whether anyone should trade options. That depends on money, aims and nerves that no note can know.

### Where are the words and the sources?

The covered-call figures run from March 2002 to December 2026 and include dividends.

> [!more] Glossary: every word this note and its neighbours lean on
> | Term | Plain meaning |
> |---|---|
> | **At the money** | Strike equal to the share price |
> | **Call** | The right to buy 100 shares at the strike. Gains when the share rises |
> | **Convexity** | Gains that speed up as the move gets bigger |
> | **Delta** | Change of the option's price per $1 in the share; also the number of shares it acts like, per share covered |
> | **Expiry** | The last day of the contract |
> | **Gamma** | How fast delta changes as the share moves |
> | **Implied move** | The size of move that options price for an event |
> | **Implied volatility** | The future swings that an option's price assumes, as a yearly rate |
> | **In the money** | Would pay at once: call strike below the share, put strike above |
> | **Intrinsic value** | What the option would pay if used now |
> | **Out of the money** | Would pay nothing now: call strike above the share, put strike below |
> | **Premium** | The price of an option |
> | **Put** | The right to sell 100 shares at the strike. Gains when the share falls |
> | **Realised volatility** | The swings that then came, on the same yearly scale |
> | **Roll** | Close one option and open another with a later date or another strike |
> | **Strike** | The fixed price in the contract |
> | **Theta** | Value lost per day from time passing |
> | **Time value** | The part of the price that is not intrinsic value |
> | **Underlying** | The share or index the contract is about |
> | **Vega** | Change of the option's price per point of implied volatility |
> | **VIX** | The implied volatility of the S&P 500 over 30 days |
> | **Volatility crush** | The fall of implied volatility once the news is out |
> | **Writer** | The seller of an option |

> [!evidence] Sources, data and limits
> **Prices.** Daily bars of Micron, SPY and their option contracts, and five-minute bars of 24 December 2026: Yahoo Finance, read on 26 December 2026. Option prices are last trades; no bids and asks were available. For 17 December the source shows no volume for the $800 call. Its price fits those of the neighbouring strikes to within $2 a share. The report's time and figures: [Stock Analysis, 17 December 2026](https://stockanalysis.com/news/mu-q1-fy2027-earnings-beat/) and [Micron's prepared remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf).
>
> **Index data.** VIX, VIX1D, the five share indexes and BXM: Cboe's public files. S&P 500 with and without dividends: Yahoo Finance. Treasury bills: Federal Reserve. All to 24 December 2026.
>
> **Model.** Black-Scholes with 4% interest and no dividends for Micron. It assumes one volatility and smooth prices. Real options need neither, which is why each strike has its own implied volatility.
>
> **Margins** are 95% ranges computed as if months were independent. They describe chance within the period and say nothing about a different future. The 295 calls are before costs.
>
> **Changed since the first edition.** The worked examples were model prices and are now real trades. The claim that the typical outcome of a bought option is a full loss was too broad: it holds for far strikes with little time, and 27% of the monthly calls at the money ended that way.
