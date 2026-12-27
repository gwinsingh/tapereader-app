---
title: "Value investing primer: what a share's price already contains"
date: 2026-11-23
updated: 2026-12-27
edition: 2
order: 5
tags: [research, primer, investor-styles, value-investing]
series: investor-styles
short: Value investing primer
summary: What one share buys of a company's profit, how much growth its price already takes for granted, and what to look up before holding it through a results evening. Shown on Costco.
hook: Costco reported 26% more profit, and its share fell the next day. For a buyer who wants 9% a year, the price needs about twenty more good years.
fit: Shares and their prices · investors, swing traders around results · judging a price and a report
proof: Company reports, Yahoo Finance prices, the data files of Robert Shiller and Kenneth French, and published studies of private investors.
accent: "#3d6b1f"
accentDark: "#a5cf7c"
cover: value-investing-primer-cover
coverAlt: A heap of 756 dots. Each dot is one answer to the question what a Costco share is worth, from $243 to $7,091, depending on growth, years and the return wanted. A vertical line marks the price of $1,052; about three quarters of the dots lie to its left.
vault: Studies/30 Investor Styles/10 Primers/Value Investing — Primer
---

> [!short]
> After this page a reader can:
> - **Read a price as a demand:** how much profit a share buys today, and how fast that profit must grow to pay for it.
> - **Tell a good company from a good purchase:** Walmart's profit a share rose 3.6 times in twelve years, and buyers at the 1999 price made almost nothing in that time.
> - **Question a cheap share:** whether the low price is an oversight, or profit that is about to fall.
> - **Go into a results evening prepared:** with the forecast, the profit without one-time gains, and a position small enough for a price that jumps past the stop.

## Ten Costco shares lost $174 on good news

On Thursday, 10 December 2026, ten shares of the warehouse chain Costco were worth $10,663 at the close. That evening the company reported its autumn quarter: a profit of $5.66 a share, 26% more than a year before. At Friday's close the ten shares were worth $10,489. The S&P 500 had risen that day.

```figure
{
 "kind": "replay",
 "title": "A good quarter arrives",
 "sub": "Costco shares, daily bars, autumn 2026",
 "symbol": "COST", "name": "Costco Wholesale", "from": "2026-08-03", "to": "2026-12-24", "interval": "1d", "start": "2026-11-10",
 "ma": ["sma50"], "volume": true,
 "steps": [
  {"at": "2026-11-10", "act": "note", "ring": "c", "say": "Close: {c}. Costco announces a special dividend of $30 a share, cash paid out to its owners."},
  {"at": "2026-11-24", "act": "note", "ring": "o", "say": "From today a buyer no longer gets the $30. The share opens at {o}, after a close of {c@2026-11-23}. The cash has moved from the price to the owners."},
  {"at": "2026-12-10", "act": "note", "ring": "c", "say": "A bad day for the market: the S&P 500 loses 2.9%, Costco {chg}. Close {c}. After the bell comes the news: $5.66 a share, 26% more than a year ago.", "ask": {"q": "Profit up 26%. What does the share do the next day?", "options": ["It jumps", "It falls a little", "It falls hard"], "best": 1, "after": "It closed at **{c@2026-12-11}**, {chg@2026-12-11}, on a day when the S&P 500 rose 0.3%."}},
  {"at": "2026-12-11", "act": "note", "ring": "c", "say": "The figure held 73 cents of one-time gains from taxes and refunded tariffs. Without them it was $4.93, and profit had grown 13.5%. Analysts had forecast $4.93."},
  {"at": "2026-12-24", "act": "note", "ring": "c", "say": "Two weeks later, after a dip to {c@2026-12-15}, the share stands at {c}, close to where it was that Friday."}
 ],
 "note": "The grey line is the average of 50 days. One company and one evening: an example, not a rule.",
 "source": "Yahoo Finance daily bars; results and forecast from StockAnalysis, 10 December 2026",
 "sourceUrl": "https://stockanalysis.com/news/costco-q1-fy2027-earnings/"
}
```

The 26% held 73 cents of one-time gains from taxes and refunded tariffs. Without them the profit was $4.93 a share, up 13.5%, and analysts had forecast exactly that ([StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)). The profit held no surprise.

Why did the share slip 1.6%? The reports differ. [One](https://finviz.com/news/432791/costco-stock-slips-despite-earnings-beat) blamed a soft outlook. [Another](https://stocktwits.com/news-articles/markets/equity/costco-cost-stock-worst-week-since-may-goldman-morningstar-valuation/cN5v0HOR9CB) quoted an analyst who found the optimism already in the price. Neither is proof.

What moves a price is the part of the news that nobody expected. Over five years 78% of the large US companies have [beaten the forecast](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf). Their shares gained 0.9% on average in the days around the report; those that missed [lost 3.1%](https://insight.factset.com/market-is-punishing-negative-eps-surprises-less-than-average-for-sp-500-companies-for-q3).

## $10,000 of Costco earns $208 a year

A share is a slice of a company and of its profit. In its last four quarters Costco earned $21.92 a share, and on 24 December one share cost $1,051.81. Dividing the price by the profit gives 48. That is the *price-to-earnings ratio*, or P/E: the buyer pays for 48 years of today's profit.

| $10,000 put into | Profit it buys, per year |
|---|---|
| Costco, December 2026, 48 times profit | $208 |
| US shares at their average price since 1871, 16 times | $625 |
| A ten-year US government bond at 5.1% | $510 in interest |

Costco is an excellent business. Its 84 million members pay to be let in, and the fees equal half of its operating profit. The profit arrives as cash. [The accounts, line by line](#what-do-three-pages-of-accounts-say)

Still, nobody pays $10,000 for $208 a year unless the $208 is going to grow.

> [!card] What to look up before holding a share through its results
> | Moment | What to look up |
> |---|---|
> | The evening | The date, and whether the report comes before the open or after the close |
> | The forecast | What analysts expect for profit a share and for sales |
> | Last year's figure | The same quarter a year ago, without one-time gains or costs |
> | The demand | The P/E, and the growth it needs |
> | The company's own words | What it said last time about the quarters to come |
> | The jump | How far the price moved after each of the last eight reports |
> | The size | What a jump twice as large would cost, in dollars |
> | The reason | The one fact in the report that would end the case for owning the share |
>
> From the cases and studies in this note. The order is ours.

## The price asks for twenty more years like the last twenty-seven

A share is worth the cash it will bring its owner, counted in today's money. For a buyer who wants 9% a year, $100 due in ten years is worth $42 now, because $42 can grow to $100 by then. The step is called [discounting](def:discounting).

It takes three guesses: how fast profit grows, for how many years, and what yearly return the buyer wants.

```figure
{ "kind": "custom", "module": "value-investing-primer-dials", "title": "What is one share worth? Three dials",
  "sub": "Real profits and real prices; the future is yours to set. Move each dial by a little and watch the ruler fill.",
  "height": 700,
  "alt": "With 11% growth for 10 years and a wanted return of 9%, one Costco share is worth $671, against a price of $1,052. One point more growth gives $724, five more years $847, one point less return $821. To justify the price at 9%, profit has to grow 11.1% a year for 20 years.",
  "table": { "head": ["Growth a year", "For", "Return wanted", "Worth of one Costco share"], "rows": [["8%", "10 years", "10%", "$451"], ["11%", "10 years", "9%", "$671"], ["12%", "10 years", "9%", "$724"], ["11%", "15 years", "9%", "$847"], ["11%", "10 years", "8%", "$821"], ["11%", "20 years", "9%", "$1,039"], ["13%", "20 years", "8%", "$1,784"]] },
  "data": { "cases": [
   ["Costco, December 2026", 21.19, 1051.81, 11, 10, 9, "What came: nobody knows. For comparison, Costco's profit a share grew 11.2% a year from 1999 to 2026."],
   ["Walmart, December 1999", 1.25, 69.13, 11, 10, 9, "What came: profit a share grew 11.3% a year for the next twelve years, then about 4% a year. After twelve years the share was 14% lower. After 27 years it had made 8.3% a year with dividends, about as much as the index."],
   ["Costco, December 1999", 1.18, 45.63, 11, 10, 9, "What came: profit a share grew 11.2% a year for 27 years. The share made 14.2% a year with dividends. The index made 8.1%."] ] },
  "note": "Profit stands in for cash to the owners, which fitted Costco in 2026. Walmart in 1999 put most of its cash into new shops, so by this sum it looks better than it was. Prices and profits per share as counted at the time; Costco's of 1999 are adjusted for the share split of January 2000.",
  "source": "Computed; profits from company reports, prices from Yahoo Finance" }
```

A careful reader takes 8% growth for ten years, wants 10%, and gets $451 for one Costco share. A hopeful one takes 13% for twenty years, wants 8%, and gets $1,784. Both have read the same accounts.

Benjamin Graham, Warren Buffett's teacher, bought only when the price was well below even a careful value. He called the gap the *margin of safety*.

The sum also runs backwards. For $1,052 to pay 9% a year, profit a share must grow about **11% a year for 20 years**, to eight times today's, and 3% a year after that. From 1999 to 2026 it grew 11.2% a year, from a much smaller start.

The twenty years rest on the 9%. A buyer content with 8% needs growth of 9.4%. If the 11% lasts only ten more years, the buyer earns about 7% a year. It is one formula, and no view on the share. [How the sum works](#how-is-one-share-valued)

## Two fine shops, two very different purchases

At the end of 1999 Walmart cost 55 times its yearly profit. To pay 9% a year, that profit had to grow 12% a year for twenty years. For twelve years it nearly did.

```figure
{
 "kind": "line",
 "title": "Walmart's buyers were right about the shops",
 "sub": "Walmart, end of 1999 = 100. Profit a share for the year ending the following January; share price at the end of December, without dividends.",
 "x": ["1999", "2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009", "2010", "2011"],
 "xName": "Year end",
 "series": [
  {"name": "Profit a share", "values": [100, 111.2, 117.6, 143.2, 165.6, 192.8, 214.4, 216.8, 250.4, 271.2, 296.8, 357.6, 361.6]},
  {"name": "Share price", "values": [100, 76.9, 83.3, 73.1, 76.7, 76.4, 67.7, 66.8, 68.8, 81.1, 77.3, 78, 86.5]}
 ],
 "marks": [["1999", "55 times profit"], ["2011", "13 times profit"]],
 "zero": true,
 "note": "The start is close to the peak of the share. A month later the price was a fifth lower, and from there the twelve-year change would have been a gain of 12%. Reports after 2002 charge staff share options to profit, which lowers those years by a cent or two.",
 "source": "Walmart annual reports for fiscal 2000, 2004, 2009 and 2012; prices from Yahoo Finance",
 "sourceUrl": "https://stock.walmart.com/sec-filings/all-sec-filings/content/0001193125-12-134679/d270972dex13.htm"
}
```

By 2011 people would pay only 13 times profit for the share, and that had used up all the growth. With dividends, $10,000 had become about $10,200.

| $10,000 from the end of 1999 | 24 December 2026 |
|---|---|
| Walmart, 55 times profit | $85,500 |
| Costco, 39 times profit | $357,000 |
| The S&P 500 | $82,700 |

Costco was expensive too. Its price asked for about 9% growth a year for twenty years, and the company delivered 11% for 27. Which shop would do that is easier to say afterwards.

## Cheap at five times profit, and then down by half

At the end of 1987 Ford cost $38, about five times the profit expected from its cars alone, and held $16.30 of cash a share. From February 1989 to January 1991 the share fell 49%. Over the five years to the end of 1992 it made 52%, and the index 108%.

A car maker's profit swings with the economy, so its P/E is often lowest when profit is at its best. A share at $50 that earns $5 costs ten times profit. If profit drops to $2, the same $50 is 25 times profit.

That is a **value trap**: the low number belongs to a profit that is leaving. Ask whether the profit in the P/E is last year's or next year's.

Is it enough to buy whatever is cheap? **No clear difference.** Since June 1992 cheap US shares have led dear ones by 2.2 points a year before costs, too little to tell from chance. [The hundred years](#do-cheap-shares-beat-dear-ones) The rule was tested by itself, without anyone's judgement; a low price is still a place to start reading.

## A stop at 3% may not hold overnight

A swing trader with $50,000 wants to risk 1%, or $500. Costco costs $1,066 on the evening of the report, and the stop goes 3% lower, at $1,034. That allows 15 shares.

Results come after the close, and the next price can lie beyond the stop.

| Sold at | 15 shares | 4 shares |
|---|---|---|
| The stop, 3% lower | −$480 | −$128 |
| An assumed gap of 10% | −$1,600 | −$427 |

The 10% is an assumption, and a harsh one for Costco. After its last eight reports it closed between 6.1% lower and 3.1% higher, and the worst opening was 3.1% down. [The eight mornings](#how-far-does-costco-move-on-its-results) For another share, put in its own numbers.

There are three ways into such an evening. Sell before it. Cut the position until the assumed gap costs no more than the planned $500, here to four shares. Or hold on as an owner, for a reason that one quarter cannot settle.

And the 15 shares? On Friday they were $262 down. On Monday the price passed the stop, and they were gone for a loss of about $480. By Christmas Eve the price had recovered to $1,051.81. An owner of 15 shares who had sat still was $218 down, after $818 on 15 December.

## The best sandwiches in Boston

**A good story feels like research.** The fund manager Peter Lynch thought the sandwiches at Bildner's, a food chain in Boston, the best in town. He bought its first shares at $13 in 1986. The new branches in other cities failed, and he got out with losses of 50% to 95%. Afterwards he waited until an idea had worked in a second place ([his profile](/research/peter-lynch)).

**The second hundred shares are easy to buy.** In records of private investors from the 1990s, people were [half to two thirds more likely](https://newsroom.haas.berkeley.edu/research/buying-same-stock-again-pride-and-regret-drive-investors-decisions/) to add to a share that had fallen since they bought it than to one that had risen. It did not help their returns.

Take 100 shares at $50, and 100 more at $30. The average cost drops to $40, but every further dollar down now costs $200 in place of $100. Buffett also bought more as prices fell, if the business was intact. Before the order, write down what the company has reported since the first purchase, and whether the reason still stands.

**In March 2000 patience looked foolish.** Berkshire Hathaway, Buffett's company, stood at about half its record while internet shares soared. Seven weeks later a shareholder whose technology funds had won back his Berkshire losses asked him to put 10% there. The transcript notes laughter and applause. He declined to buy what he did not understand, and technology shares had already begun to fall.

It does not always turn so soon: from 2007 cheap shares trailed dear ones for fourteen years. One question a year can steady the wait: is profit growing as fast as the price needed?

## Three readers, three uses

**Day trading.** Within an hour the P/E does not matter, and the forecast does. On the morning after a report, compare the profit without one-time gains with that forecast.

**Swing trading.** Valuation is a poor clock: in 145 years, what the market cost explained 4% of the differences in the next year's return. The date of the next report and the size matter more.

**Investing.** Hold each report against the growth the price needed on the day of purchase. For an index fund, a dear market has been a poor signal to leave. [What it said](#does-a-dear-market-fall-next)

> [!test] Try this on the next ten reports
> No trade is needed. Before each report write down the analysts' forecast for profit a share and last year's figure. The next evening add the profit without one-time items and the day's move. Then count: how often did the share go the way of the growth on last year, and how often the way of the surprise?
>
> For day traders: note the opening gap too, and whether the close went further the same way.

**Read next.** [Warren Buffett](/research/warren-buffett) asked about the price last. [Bill Ackman](/research/bill-ackman) shows what buying more of a falling share can cost. [Mark Minervini](/research/mark-minervini) does the opposite: he buys what is already rising, and sells once a loss reaches about 5%.

## Under the hood

Measured: the value sum on three real prices, 145 years of what US shares cost and later returned, and a hundred years of cheap shares against dear ones. Not measured: anyone's judgement, or trading costs. Costco and Walmart are examples.

### Does good news lift a share?

Less than it seems. Since 1950 the profits of the S&P 500 companies fell in 25 calendar years, and in 17 of those years the index went up. When profits rose, it went up in 38 years of 51. The two rates, 68% and 75%, are too close to call different (computed from [Shiller's data](https://shillerdata.com/)).

A surprise does more. Shares have tended to drift for weeks in the direction of an earnings surprise. The effect was found in 1968, and later work finds it much weaker in single shares than in averages.

> [!evidence] The drift after earnings: what was found, and how much is left
> Ball and Brown described it in 1968. Bernard and Thomas (1989) found the shares with the best surprises ahead of those with the worst in 41 of 48 quarters from 1974 to 1985 ([summary](https://en.wikipedia.org/wiki/Post%E2%80%93earnings-announcement_drift); the paper itself was not opened). Studies report 10% to 25% a year for buying the best and selling short the worst, before costs. Katz, McCubbins and McMullin (2018) found the pattern far weaker share by share than in the averages ([paper](https://jkatz.caltech.edu/documents/28622/peads.pdf)).

### How far does Costco move on its results?

In five of the last eight cases the next close was within 3% of the evening before. Only once did the opening price jump a stop at 3%, and then barely. The worst day ended 6.1% lower. One company and two years make no rule for others.

> [!evidence] Eight evenings, and the mornings after
> | Results, after the close | Next opening | Next close |
> |---|---|---|
> | 6 March 2025 | −3.1% | −6.1% |
> | 29 May 2025 | −0.6% | +3.1% |
> | 25 September 2025 | −1.9% | −2.9% |
> | 11 December 2025 | −0.1% | 0.0% |
> | 5 March 2026 | −1.6% | +1.6% |
> | 28 May 2026 | −0.9% | −3.9% |
> | 24 September 2026 | −1.1% | +2.9% |
> | 10 December 2026 | +0.3% | −1.6% |
>
> Each against the close before the report. The average size of the move by the next close, up or down, was 2.8%. Computed from Yahoo Finance daily bars; dates from [Costco's releases](https://investor.costco.com/news/).

### What do three pages of accounts say?

Costco sells groceries and tyres in bulk from 939 warehouses. Its yearly report fills a book, and a private reader can get far with about twenty lines of it. Without the one-time gains it earned $21.19 a share in the last four quarters. The market's average P/E of about 16 since 1871 is from [multpl](https://www.multpl.com/s-p-500-pe-ratio).

```figure
{ "kind": "custom", "module": "value-investing-primer-accounts", "title": "Six questions to a set of accounts",
  "sub": "Costco Wholesale, year to 30 August 2026, millions of dollars. Choose a question and see which lines answer it.",
  "height": 640,
  "alt": "Costco kept $3.04 of every $100 of sales. Membership fees of $5,907 million equal half of its operating profit of $11,685 million. After $6,435 million of new buildings the business produced $9,382 million of cash, about as much as its profit of $9,226 million. Suppliers were owed $22,591 million, more than the $19,324 million of goods on the shelves. Cash of $20,207 million was three times the long-term debt of $6,162 million.",
  "table": { "head": ["Question", "Answer"], "rows": [["What stays of a sale?", "$3.04 of every $100"], ["Where does the profit come from?", "Membership fees equal 51% of operating profit"], ["Is the profit real money?", "Free cash $9,382m against profit $9,226m"], ["Who pays for the goods?", "Suppliers: owed $22,591m, stock $19,324m"], ["Could a bad year sink it?", "Cash $20,207m against debt $6,162m"], ["Does the owners' money work hard?", "28% a year on average equity"]] },
  "data": {
   "s": [
    ["What it earned", "Income statement, the whole year", [["sales", "Sales of goods", 297247], ["fees", "Membership fees", 5907], ["rev", "Revenue", 303154, 1], ["goods", "Cost of the goods", -264279], ["run", "Wages, buildings, running costs", -27190], ["op", "Operating profit", 11685, 1], ["int", "Interest earned, less paid", 566], ["tax", "Income tax", -3025], ["net", "Net income: the profit", 9226, 1]]],
    ["What arrived in cash", "Cash flow statement, the whole year", [["cnet", "Profit", 9226], ["dep", "Costs that used no cash", 3598], ["tim", "Supplier credit and timing", 2993], ["cfo", "Cash from the business", 15817, 1], ["capex", "New warehouses, equipment", -6435], ["fcf", "Free cash", 9382, 1]]],
    ["What it owns and owes", "Balance sheet, one day: 30 August 2026", [["cash", "Cash", 20207], ["inv", "Goods in stock", 19324], ["land", "Land, buildings, equipment", 35633], ["oth", "Everything else it owns", 13881], ["ass", "Total owned", 89045, 1], ["sup", "Owed to suppliers", 22591], ["debt", "Long-term debt", 6162], ["pre", "Fees paid in advance", 3006], ["ol", "Everything else it owes", 21483], ["eq", "Left for the owners: equity", 35803, 1]]]
   ],
   "q": [
    ["What stays of a sale?", "$3.04 of every $100", "Goods took $87.18 and running the warehouses $8.97. A margin this thin leaves no room for mistakes, and it is what keeps prices low.", ["rev", "goods", "run", "net"]],
    ["Where does the profit come from?", "Half of it from the membership card", "Fees of $5,907 million equal 51% of operating profit. The goods are sold close to cost; people pay to be allowed in.", ["fees", "op"]],
    ["Is the profit real money?", "Yes: $9.4 billion in cash", "Profit is an opinion about one year. Free cash is what the owners could have taken out after paying for new warehouses. Here the two almost agree. If profit stays far above free cash for years, ask why.", ["net", "cnet", "cfo", "capex", "fcf"]],
    ["Who pays for the goods?", "The suppliers do", "Costco owes them $22.6 billion and has $19.3 billion of goods in stock. Most of it is sold before the bill is due.", ["inv", "sup"]],
    ["Could a bad year sink it?", "Hardly: over three times as much cash as debt", "Since this date $13.3 billion has gone out as a special dividend, so the cushion is thinner today. A balance sheet is one day's photograph.", ["cash", "debt"]],
    ["Does the owners' money work hard?", "It earned 28% in the year", "Profit divided by the average equity of the year. High returns kept up for decades are the mark of a business that rivals cannot copy.", ["net", "eq"]]
   ] },
  "note": "Costs that used no cash are depreciation ($2,674 million) and pay in shares ($924 million). The timing line is the remainder.",
  "source": "Costco 10-K for the year to 30 August 2026",
  "sourceUrl": "https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm" }
```

> [!evidence] Ten measures, worked on Costco at $1,051.81
> | Measure | What it asks | Working | Result |
> |---|---|---|---|
> | P/E | Years of today's profit paid for | $1,051.81 ÷ $21.92 | 48.0 |
> | Earnings yield | Profit as a return on the price | $21.92 ÷ $1,051.81 | 2.1% |
> | PEG | P/E against last year's growth of profit | 48.0 ÷ 14.0 | 3.4 |
> | Price-to-book | Price against the owners' equity | $466.1bn ÷ $23.9bn | 19.5 |
> | Dividend yield | Regular dividend against the price | $5.71 ÷ $1,051.81 | 0.5% |
> | Free-cash yield | Free cash against the price | $9.47bn ÷ $466.1bn | 2.0% |
> | Profit margin | Profit kept from sales | $9,226m ÷ $303,154m | 3.0% |
> | Return on equity | Profit on the owners' money | $9,226m ÷ $32,484m | 28.4% |
> | Return on invested capital | Profit on all money put in | $8,799m ÷ $38,459m | 22.9% |
> | Debt against earnings | Years of EBITDA needed to repay debt | $6,162m ÷ $14,359m | 0.43 |
>
> The first six use the four quarters to 22 November 2026 ([StockAnalysis](https://stockanalysis.com/stocks/cost/financials/)) and 443.1 million shares. The last four use the year to August ([10-K](https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm)). All ratios are computed here. For comparison, a ten-year US government bond paid about 5.1% in December 2026 ([Shiller's file](https://shillerdata.com/)).
>
> **One date can mislead.** The $30 special dividend ([8-K](https://www.sec.gov/Archives/edgar/data/909832/000090983226000134/cost-20261107.htm)) cut the owners' equity from $35.8bn in August to $23.9bn in November. Price-to-book jumped, and nothing about the warehouses had changed. The same step will lift the return on equity next year without one more tyre sold.

> [!more] Moats: why some companies keep high returns and most lose them
> High profit attracts rivals until it is gone, unless something keeps them out. Buffett's letters made the word moat popular ([overview](https://en.wikipedia.org/wiki/Economic_moat)). The examples are chosen for this primer.
>
> - **Brand:** customers pay more for the name. Coca-Cola.
> - **Switching costs:** leaving is expensive. Microsoft's office software.
> - **Network:** each user makes it more useful to the others. Visa.
> - **Low cost:** the company can sell for less and still earn. Costco.
> - **Scale:** the market feeds only one or two. A railroad.
> - **Licence or patent:** the law keeps others out. A new drug.
>
> The trace of a moat in the accounts is a return on capital far above its cost for many years. In January 2026 US soft-drink companies earned 29.0% on capital that cost 6.3%, and software companies 29.3% against 9.3%. Airlines earned 7.9% against 6.7%, steel makers 6.7% against 7.8% and car makers 2.3% against 9.4% ([Damodaran](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/EVA.html)).

### How is one share valued?

Every year of future cash is turned into today's money and added up. In the dials profit grows 3% a year for ever after the fast years. One point of growth or of return, or five more years, moves the answer by 8% to 26%.

Turning all three dials over wide but arguable ranges gives 756 values for the same share. Half of them lie between $437 and $1,016. The heap at the top of this page is those 756 answers. It is a count of settings, and no measure of how likely each one is.

Run backwards, today's price needs a profit that by 2046 would be some $76bn a year, if the number of shares stays the same.

> [!evidence] The sum, step by step, on an imaginary business
> 1. It pays its owner $100 next year. The payment grows 6% a year and reaches $168.90 in year 10. After that it grows 3% a year for ever. The buyer wants 9%.
> 2. Each of the first ten payments is turned into today's money: $91.70, $89.20, $86.80 and so on, down to $71.40. Together $812.
> 3. Everything after year 10 is valued in one step. The payment of year 11, $174, divided by the gap between 9% and 3%, gives $2,900 at year 10. That is $1,225 today.
> 4. The business is worth $812 + $1,225 = **$2,037**.
>
> Sixty percent of the answer comes from the years after year 10, the ones nobody can see. The same business with other rates:
>
> | Return wanted | Growth for ever 2% | 3% | 4% |
> |---|---|---|---|
> | 8% | $2,183 | $2,465 | $2,887 |
> | 9% | $1,852 | $2,037 | $2,296 |
> | 10% | $1,604 | $1,732 | $1,903 |
>
> The 756 settings for Costco are growth from 2% to 15% in steps of one point, fast growth for 5 to 30 years in steps of five, and a wanted return from 7% to 11% in steps of half a point. Lowest $243, middle $620, highest $7,091; 184 of the 756 are above the price. Changing the 3% that follows for ever would widen the range further.

> [!more] Margin of safety and Mr. Market: Graham's two answers to a range
> Both ideas come from Benjamin Graham's *The Intelligent Investor* of 1949 ([overview](https://en.wikipedia.org/wiki/The_Intelligent_Investor)).
>
> **Margin of safety.** Since the estimate will be wrong, buy only well below it. For the imaginary business above, a buyer who insists on one third off the middle value pays at most $1,358, less than the lowest of the nine answers. The forecast can fail in every way shown and the price was still not too high.
>
> **Mr. Market.** Graham pictures the market as a business partner who comes to the door every day and names a price at which he will buy or sell. His mood swings. The owner may ignore him, and he returns tomorrow ([summary](https://en.wikipedia.org/wiki/Mr._Market)). In three sessions of November 2026 the S&P 500 fell 5.9%, from 7,340.53 to 6,910.39 ([FRED](https://fred.stlouisfed.org/series/SP500)). By Christmas Eve it stood at 7,430.93. The cash that 500 companies will earn over twenty years had hardly changed that much, twice, in five weeks.

### What did buyers at the end of 1999 earn?

Walmart's profit a share went from $1.25 to $4.52 in twelve years, and the share from $69 to $60. With dividends that made 2% in total, and 8.3% a year to Christmas 2026. Costco made 14.2% a year over the 27 years and the index 8.1%. The start was close to the peak of Walmart's share, so a purchase a month later looks better.

> [!evidence] Where the whole market's return came from, decade by decade
> A share's return has three sources: dividends, the growth of profit, and the change in the multiple that buyers pay. John Bogle, founder of Vanguard, called the first two investment and the third speculation. By his figures US shares returned 9.1% a year from 1900 to 2009: 4.3 from dividends, 4.5 from profit growth, 0.3 from the multiple ([as reported by Ben Carlson](https://awealthofcommonsense.com/2025/06/expected-returns-in-the-stock-market/)).
>
> The same split for the S&P 500, from [Damodaran's tables](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histimpl.html): 10.65% a year from 1961 to 2025, of which 2.82 dividends, 7.12 profit growth and 0.46 the multiple. Over one decade the multiple can decide everything.
>
> ```figure
> {
>  "kind": "bar",
>  "title": "The multiple gives and takes; profit does the long work",
>  "sub": "S&P 500, percentage points a year from each source",
>  "unit": "%",
>  "x": ["1970s", "1980s", "1990s", "2000s", "2010s", "2020–25"],
>  "xName": "Period",
>  "series": [
>   {"name": "Dividends", "values": [4.24, 4.22, 2.37, 1.82, 1.99, 1.41]},
>   {"name": "Growth of profit", "values": [9.08, 5.27, 7.83, 1.44, 10.53, 8.95]},
>   {"name": "Change in the multiple", "values": [-6.86, 6.95, 6.94, -4.11, 0.63, 4.02]}
>  ],
>  "note": "Total return a year: 5.92, 17.34, 18.05, −0.95, 13.44 and 14.93%. The parts multiply, so they do not add up exactly.",
>  "source": "Computed from Damodaran, NYU Stern",
>  "sourceUrl": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histimpl.html"
> }
> ```

> [!more] Compounding, the rule of 72, and what a 1% fee takes
> Compounding is earning a return on past returns. Divide 72 by the yearly rate to get the years money needs to double: about 7 at 10%, 5 at 15%, 3.6 at 20%.
>
> | $10,000 at | 10 years | 20 years | 30 years | 40 years |
> |---|---|---|---|---|
> | 9% a year | $23,674 | $56,044 | $132,677 | $314,094 |
> | 10% a year | $25,937 | $67,275 | $174,494 | $452,593 |
> | 15% a year | $40,456 | $163,665 | $662,118 | $2,678,635 |
> | 20% a year | $61,917 | $383,376 | $2,373,763 | $14,697,716 |
>
> Most of the money comes at the end. At 10%, 63% of the gain of forty years arrives in the last ten. The first two rows are the same investment with and without a yearly fee of 1%. The fee takes $138,498, or 31% of the final sum. (A steady rate is an illustration; real returns jump about.)

### Does a dear market fall next?

Nobody can tell from the price. Robert Shiller of Yale divides the price of the S&P 500 by the average profit of the past ten years, after inflation. The result is called [CAPE](def:cape). In December 2026 it was 38.3, against an average of 17.8 since 1881. It was higher in only 38 of the 1,752 months since 1881.

```figure
{ "kind": "custom", "module": "value-investing-primer-horizon", "title": "The same starting prices, one year and twenty years later",
  "sub": "US shares, every month since 1881. Real return a year.",
  "height": 640,
  "alt": "At one year the dots form a shapeless cloud: the starting CAPE explains 4% of the differences in return. At ten years it explains 25% and at twenty years 38%, and the cloud slopes downward: dear starts were followed by lower returns.",
  "table": { "head": ["CAPE at the start", "Next year: middle, and share of losses", "Next 10 years a year: worst, middle, best", "Next 20 years a year: worst, middle, best"], "rows": [["Under 10", "+13.6%, 26%", "1.8, 11.0, 20.0%", "5.4, 9.1, 13.6%"], ["10 to 15", "+12.7%, 29%", "−4.2, 7.8, 17.6%", "0.6, 8.0, 12.9%"], ["15 to 20", "+7.0%, 36%", "−4.6, 6.2, 16.1%", "1.1, 5.3, 10.5%"], ["20 to 25", "+6.3%, 34%", "−4.0, 4.9, 14.2%", "0.1, 2.8, 8.6%"], ["25 to 30", "+9.0%, 24%", "−1.2, 5.6, 11.8%", "−0.2, 6.9, 8.7%"], ["Over 30", "+7.7%, 34%", "−5.9, −1.1, 4.5%", "0.4, 4.3, 7.0%"]] },
  "data": { "presets": [["August 1929", 1929, 8], ["July 1982", 1982, 7], ["Shiller's warning, December 1996", 1996, 12], ["December 1999", 1999, 12], ["December 2006", 2006, 12]] },
  "note": "Neighbouring dots share almost all their years, so the picture looks far more certain than it is. The upright scale narrows as the years grow; values beyond it sit at the edge. Month averages; before 1926 the data are reconstructed.",
  "source": "Computed from Robert Shiller's data, December 2026 edition",
  "sourceUrl": "https://shillerdata.com/" }
```

At one year the starting price explains 4% of the differences. After a CAPE above 30 the next year brought a loss 34% of the time, after one below 10 it was 26%. At ten years it explains 25%, at twenty 38%. Starts below 10 were followed by 11% a year over ten years in the middle case, starts above 30 by −1.1%.

The evidence is thin. The 57 dear starts with ten finished years come from two episodes, 1929 and 1997 to 2002. Only about fourteen ten-year spans do not overlap, and six of twenty years. When the history was shuffled so that the price knew nothing, chance still explained 38% or more at twenty years in about one round out of eight. Jacob Boudoukh, Ronen Israel and Matthew Richardson argue that much of the claimed forecasting power fades when this is counted properly ([Financial Analysts Journal, 2019](https://rpc.cfainstitute.org/research/financial-analysts-journal/2018/0015198x-2018-1547056)).

Leaving has been costly. Anyone who stayed out while CAPE was above its average so far would have been out for 437 of the 444 months since January 1990. Shares returned 8% a year after inflation over those 37 years.

> [!more] Shiller's own warning of December 1996
> In early December 1996 he and John Campbell warned the Federal Reserve that shares were dear. The trend in their data pointed to prices about 4% lower after ten years, inflation taken out. They rose about 4% a year ([San Francisco Fed, 2018](https://www.frbsf.org/research-and-insights/publications/economic-letter/valuation-ratios-for-households-and-businesses)). With dividends the market returned 30% after inflation in the next year alone, and 5.8% a year over the ten.
>
> The seven months since 1990 in which CAPE was not above its average so far were November 2008 to May 2009.

> [!evidence] Two yardsticks that disagree, and what dear months did for a regular saver
> **Dear or cheap?** At 38 times the average profit of the past ten years the market looks extremely dear. At 17.1 times the profit forecast for the next year it looked cheaper than its ten-year average of 19.1 on 20 November 2026 ([FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf)). The gap is the profit boom. Third-quarter profits were 32.9% higher than a year before, and analysts expected about 29% more for the fourth. The first yardstick asks whether such profits will last. The second takes it for granted.
>
> **Against cash.** Put money into the index in one month and leave it for ten years with dividends reinvested. Compare it with the same money in three-month Treasury bills ([FRED](https://fred.stlouisfed.org/series/TB3MS)). Both sides are in plain dollars, before inflation, costs and tax. For starts since 1934 with a CAPE under 20, shares won in 94% of 640 months. With a CAPE above 30 they won in 45% of 55 months. The middle result there was 1.5% a year, against 2.9% for bills. After twenty years all 55 were ahead, 6.6% against 1.7%. The 55 months all lie between 1997 and 2002 and share most of their years. That is one episode, so no rule.
>
> **Method.** Shiller's monthly file, read on 26 December 2026. Return: his real total return index, carried on from September 2026 with the last known dividend. Explained share: the squared correlation between the logarithm of CAPE and the return. Since 1950 alone it is 3%, 28% and 42% for one, ten and twenty years. In samples without overlap the ten-year correlation runs from −0.21 to −0.76, depending on the month one starts counting. At twenty years, with six or seven points, it runs from −0.17 to −0.98.
>
> **What chance gives.** The monthly changes of price, dividends and profits were drawn again at random in blocks of 12 months, 2,000 times, so that a dear start had no way to matter. The middle round explained 2% at ten years and 6% at twenty. The real 25% was reached in 7% of rounds and the real 38% in 11%. With blocks of 60 months it was 10% and 14%.
>
> **Costs.** No costs and no tax; in the early decades nobody could buy the index at all.

> [!more] The five deepest falls of the index, and how long the way back took
> | From, to | Fall with dividends | Way down | From the peak to a new high |
> |---|---|---|---|
> | Sep 1929 – Jun 1932 | −81.8% | 33 months | 184 months (Jan 1945) |
> | Oct 2007 – Mar 2009 | −49.0% | 17 months | 58 months (Aug 2012) |
> | Aug 2000 – Feb 2003 | −41.6% | 30 months | 74 months (Oct 2006) |
> | Jan 1973 – Dec 1974 | −39.2% | 23 months | 42 months (Jul 1976) |
> | Aug 1987 – Dec 1987 | −26.0% | 4 months | 21 months (May 1989) |
>
> Computed from Shiller's monthly averages, so the falls look shallower than on daily prices: the 33.9% of 2020 shows as 19%. Not adjusted for inflation. Without dividends the peak of 1929 was regained only in September 1954.

### Do cheap shares beat dear ones?

They did for eighty years, then trailed for fourteen. Kenneth French of Dartmouth sorts US shares every summer by book value against price. The figure divides the wealth of the cheapest 30% by that of the dearest 30%.

```figure
{ "kind": "story", "title": "Cheap against dear, one hundred years",
  "sub": "What $1 in the cheapest 30% of US shares became, divided by $1 in the dearest 30%. End of 1926 = 1, log scale, before costs.",
  "source": "Computed from the Kenneth French data library, data to October 2026", "sourceUrl": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
  "graphic": { "kind": "line", "log": true, "x": ["1926","1927","1928","1929","1930","1931","1932","1933","1934","1935","1936","1937","1938","1939","1940","1941","1942","1943","1944","1945","1946","1947","1948","1949","1950","1951","1952","1953","1954","1955","1956","1957","1958","1959","1960","1961","1962","1963","1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025","2026"], "xName": "Year end", "series": [ { "name": "Cheap ÷ dear", "values": [1,0.933,0.86,0.967,0.732,0.516,0.561,0.875,0.688,0.72,0.854,0.758,0.721,0.596,0.616,0.69,0.811,1.011,1.232,1.409,1.444,1.522,1.537,1.473,1.86,1.754,1.824,1.664,1.973,1.973,1.917,1.662,2.028,2.124,2.014,2.069,2.222,2.406,2.519,2.791,2.822,3.045,3.785,3.106,3.67,3.353,3.253,3.855,4.206,4.811,6.114,7.226,7.374,7.779,6.666,8.313,8.811,9.926,11.765,11.709,12.525,11.636,13.095,12.524,10.683,9.613,11.392,13.473,12.518,13.113,13.389,14.155,11.742,9.853,14.642,18.196,18.681,19.825,21.919,23.806,26.092,22.471,21.441,19.921,19.017,16.507,18.271,19.199,18.638,16.462,19.219,17.416,14.929,14.051,10.014,11.077,15.395,12.705,11.633,12.807,15.236] } ], "marks": [["2006", "26 times"], ["2020", "10 times"]] },
  "steps": [
   { "say": "When the line rises, cheap shares are winning. By the end of 2006 a dollar in them had become **26 times** as much as a dollar in the dear ones.", "focus": { "from": "1926", "to": "2006" } },
   { "say": "It was never a smooth ride. After 1933 the cheap group needed more than ten years to make a new high. In 1998 and 1999 its lead shrank by 30%.", "focus": { "from": "1933", "to": "1944" } },
   { "say": "Professors measured the pattern, funds were built on it, and then it stopped. From its peak in February 2007 the lead shrank by **66%** until September 2020.", "focus": { "from": "2006", "to": "2020" } },
   { "say": "Since then cheap shares have won back about a third of the lost ground, with setbacks in 2023 and 2024. At the end of October the line was still 42% below its peak.", "focus": { "from": "2020", "to": "2026" } },
   { "say": "Of 846 ten-year spans that ended by 2006, cheap shares won 760. Of the 118 that ended after 2016, they won **none**. The spans overlap: in truth there are about eight and two.", "focus": null }
  ] }
```

Cheap shares led by 5.6 points a year from 1927 to 2006, give or take 2.7 (a 95% range). From 2007 to 2020 they trailed by 5.3, give or take 5.2. Since 2021 they lead by 9.0, give or take 11.3, which leaves room for luck. All of this is before costs, and trading cost many times more in the early decades.

Those dates were chosen after looking at the line. A fairer cut is June 1992, when the famous paper on cheap shares appeared. Before it they led by 5.4 points a year, give or take 3.1. Since then it is 2.2, give or take 3.8.

> [!more] Why the lead was lost, and why the comeback depends on the ruler
> The dear shares became dearer still. Robert Arnott and co-authors find that this re-pricing explains more than the whole shortfall ([Financial Analysts Journal, 2021](https://people.duke.edu/~charvey/Research/Published_Papers/P149_Reports_of_values.pdf); their firm sells funds based on value). [Book value](def:book-value) had also gone blind in one eye. Money spent on software or research is a cost in the accounts, so firms that build such things look dear by this test even when they are not.
>
> The comeback depends on the ruler as well. Sorted by profit against price in place of book value, cheap shares gained only 4% on dear ones from the end of 2020 to October 2026.

> [!evidence] Three rulers for "cheap", the index funds, and two meanings of value
> Wealth of the cheapest 30% divided by the dearest 30%, company size weighted, computed from French's monthly files:
>
> | Cheap measured by | 1964–2006, a year | 2007–2020, a year | End of 2020 to Oct 2026, in total | Now against the peak |
> |---|---|---|---|---|
> | Book value ÷ price | +5.7% | −6.6% | +52% | 58% (peak Feb 2007) |
> | Profit ÷ price | +5.8% | −3.6% | +4% | 62% (peak Jul 2006) |
> | Cash flow ÷ price | +5.0% | −4.7% | +19% | 53% (peak Jun 2008) |
>
> The points a year in the open text are the average monthly gap of French's HML factor times twelve, with a 95% range. Single years: 1999 −28.6, 2000 +45.4, 2007 −16.8, 2020 −46.9, 2021 +25.7, 2022 +25.6, 2023 −13.8, 2024 −7.6, 2025 +9.4, and +10.6 in the ten months to October 2026. How value and four other famous factors aged together is in the [quant primer](/research/quant-primer).
>
> **The funds.** From 2007 to 2020 the iShares fund of large US value shares made 6.2% a year and its growth twin 12.6%, after a fee of 0.18% ([returns](https://totalrealreturns.com/n/IWD,IWF)). In 2026 the tables turned: to 24 December the value fund had gained 23.7% and the growth fund had lost 3.1% (Yahoo Finance, adjusted for dividends). Since the end of 2020 the value fund is ahead, 110% against 96%.
>
> **Two meanings of value.** An index needs a rule and sorts mainly by book value. Buffett calls the term "value investing" redundant. For him growth is a part of value, and a low P/E or a high dividend settles nothing ([1992 letter](https://www.berkshirehathaway.com/letters/1992.html)). By his definition a share at 13 times book can be cheap. The drought above is a drought of the sorting rule.

> [!more] From cigar butts to a formula: how the style changed in eighty years
> - **1934, 1949. Benjamin Graham** bought shares for less than the company's cash, stock and unpaid bills, minus all debts. A study of such "net-nets" for 1971 to 1983 found 33.7% a year against 12.1% for its benchmark ([Oppenheimer, cited here](https://en.wikipedia.org/wiki/Net_current_asset_value)). Buffett later called them cigar butts: one free puff left.
> - **1958. Philip Fisher** looked for companies that could grow for decades and asked their customers and rivals about them. He bought Motorola in 1955 and held it until he died in 2004 ([profile](https://en.wikipedia.org/wiki/Philip_Arthur_Fisher)).
> - **1984. Buffett** answered the professors with nine records from Graham's school, in a talk at Columbia ([The Superinvestors](https://en.wikipedia.org/wiki/The_Superinvestors_of_Graham-and-Doddsville)).
> - **1989. Charlie Munger's** influence: better "a wonderful company at a fair price" ([1989 letter](https://www.berkshirehathaway.com/letters/1989.html)). The chart of Walmart shows why the second half of that phrase matters. The rest is in the profile of [Warren Buffett](/research/warren-buffett).
> - **1989. Peter Lynch** made the PEG popular: a fairly priced company has a P/E equal to its growth rate ([PEG](https://en.wikipedia.org/wiki/PEG_ratio)). His sorting of companies is in his [profile](/research/peter-lynch).
> - **1992. Eugene Fama and Kenneth French** turned value into a formula, the factor HML. In 2015 they added profitability and investment, and found that HML then explained nothing extra in US data for 1963 to 2013 ([three-factor model](https://en.wikipedia.org/wiki/Fama%E2%80%93French_three-factor_model)).

### How long do cheap industries stay cheap?

Often for years. Of 49 US industries ranked each summer since 1927, 76% of the cheapest fifth were there again after one year, 57% after five and half after ten. If places were handed out by lot, it would be about 20% each time. Steel and textiles each spent 52 of the 64 summers since 1963 there. Since 2007 a cheap industry has beaten the market 37% of the time, and the other industries 41%.

```figure
{
 "kind": "hbar",
 "title": "A cheap industry was an even bet against the market",
 "sub": "Share of cases in which an industry beat the US market over the next five years",
 "unit": "%",
 "rows": [
  ["Cheapest fifth, all cases", 51, "829 cases since 1927"],
  ["…and out of that fifth five years later", 64, "43% of them"],
  ["…and still there five years later", 41, "57% of them"],
  ["All other industries", 47, "for comparison"]
 ],
 "highlight": ["Cheapest fifth, all cases"],
 "note": "Which cheap industry will leave the group is known only afterwards, and a rising price is one of the ways out. So the two middle bars describe; they cannot be traded. The five-year spans overlap.",
 "source": "Computed from the Kenneth French data library, 49 industries",
 "sourceUrl": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
}
```

Single companies show the same shape. Joseph Piotroski studied the cheapest US shares by book value. As a group they beat the market by 5.9 points in the following year, yet more than half of them trailed it ([Chicago Booth Review](https://www.chicagobooth.edu/review/separating-winners-losers)). His remedy was to read the accounts and keep the companies whose business was improving.

A low price can also be too low. In 1982 Chrysler was losing money and the newspapers had written it off. The fund manager Peter Lynch saw more than $1bn in cash, enough for a year or two. By mid-1987 the share had gone from $2 to $48, by his account ([his profile](/research/peter-lynch)).

> [!more] Kodak and Sears: two value traps from the inside
> **Eastman Kodak.** Sales peaked near $16bn in 1996. A Kodak engineer had built the first hand-held digital camera in 1975, and digital pictures then removed the film business. Bankruptcy came on 19 January 2012 ([history](https://en.wikipedia.org/wiki/Kodak)).
>
> **Sears Holdings.** Formed in 2005 from Sears and Kmart and held by some investors for its property. Sales fell from about $53.0bn in 2007 to $16.7bn in 2018. Bankruptcy came on 15 October 2018 ([history](https://en.wikipedia.org/wiki/Sears_Holdings)).
>
> In both cases the buildings were real and the business inside them was leaving. A low multiple of a falling number protects nobody. A question that would have helped: is the profit in the P/E last year's or next year's?

### Can professionals pick better?

As a group they have not. Eugene Fama and Kenneth French found that US share funds together held something close to the whole market and trailed it by their costs, and that few managers earned enough to cover them ([2010](https://ideas.repec.org/a/bla/jfinan/v65y2010i5p1915-1947.html)). The [primer on funds](/research/funds-and-etfs-primer) shows what that gap grows to.

One reason is arithmetic. Hendrik Bessembinder followed every US share since 1926. Most returned less over their life than Treasury bills, and the best 4% of companies account for the whole gain of the stock market above bills up to 2016 ([2018](https://ideas.repec.org/a/eee/jfinec/v129y2018i3p440-457.html)). An index fund owns those few by construction. A picker has to find them.

Skill exists, and the profiles in this series describe some of it. The sensible starting guess for any stock picker is still a result below the index. Moving from fund to fund has not helped either: a [study of fund flows](https://ideas.repec.org/a/eee/jfinec/v88y2008i2p299-322.html) found that private investors made themselves poorer that way in the long run.

> [!more] Wrappers and float: why Lynch could be forced to sell and Buffett could not
> - **Mutual fund.** Anyone can take money out on any business day, and people tend to do so after bad years. The manager may have to sell at the low. Gains are passed on and taxed each year.
> - **Private partnership.** A few invited investors, withdrawals on set dates, usually a share of the profit for the manager.
> - **Holding company.** A listed company that owns businesses. Nobody can withdraw; an owner who wants out sells the share to someone else. Nothing has to be sold in a panic.
>
> A private investor cannot copy this part. Someone who may need the money can be forced to sell, and cheap money of the float kind takes an insurance company.
>
> **Float** is the money an insurer holds between the day it is paid and the day it pays claims. Suppose it collects $1,000 in January and pays $970 a year later. Meanwhile the $1,000 earns 5%. That makes $30 from insurance and $50 from other people's money. Even with claims of $1,020 it would have borrowed at 2%. How Berkshire used $176bn of it is in the [Buffett profile](/research/warren-buffett).

### What else can a trade log show?

Whether results mornings suit a setup, and whether growing profit helps it.

> [!more] Four more checks in a log or on price history
> - **Earnings mornings.** Tag every trade taken on the session after a report. Compare its average result in R with the same setup on other days. For scale: over five years the average company that beat its forecast moved +0.9% in the days around the report, and one that missed −3.1%.
> - **The clean surprise.** For gaps on earnings, note the forecast, the headline and the figure without one-time items. Do gaps where the clean figure also beat hold their gain over 20 sessions more often than gaps where only the headline did?
> - **Growth behind the breakout.** Compare breakouts in companies whose latest quarterly profit rose more than 25% with the same setups where it was flat or falling.
> - **The backward sum.** For ten holdings, write down the growth needed for a 9% return over 20 years. Then look up what each achieved in the past 20. Costco: 11.1% needed, 11.2% achieved over 27 years.

### Where are the words, the data and the sources?

> [!more] The dictionary: every accounting and valuation word used in this series
> | Word | Meaning |
> |---|---|
> | Share, stock | A fraction of a company, with a claim on the same fraction of its profits |
> | Earnings, net income, profit | What is left of the sales after all costs and tax |
> | Earnings per share (EPS) | Profit divided by the number of shares |
> | P/E, the multiple | Price divided by yearly earnings per share: the years of today's profit a buyer pays for |
> | Forward P/E | The same with next year's forecast profit |
> | Earnings yield | The P/E upside down: profit as a percentage of the price |
> | CAPE, Shiller P/E | Price divided by the average profit of ten years, after inflation. It smooths out booms and recessions |
> | PEG | P/E divided by the yearly growth of profit in percent. At 1 the two are equal |
> | Dividend, dividend yield | Cash paid to owners; the same as a percentage of the price |
> | Buyback | A company buying its own shares, so that fewer share the profit |
> | Book value, equity | What the company owns minus what it owes |
> | Price-to-book | Price divided by book value per share |
> | Capital spending | Money spent on buildings and equipment |
> | Depreciation | The price of a building or machine, charged to profit bit by bit over its life |
> | Free cash flow | Cash from the business minus capital spending: what owners could take out |
> | EBITDA | Operating income with depreciation added back |
> | Return on equity (ROE) | Profit divided by the owners' money in the company |
> | Return on invested capital (ROIC) | After-tax operating profit divided by all money put in, by owners and lenders |
> | Cost of capital | The return that owners and lenders ask for |
> | Intrinsic value | An estimate of worth from the cash the business will produce |
> | Discount rate | The yearly return used to turn future money into today's money |
> | Discounted cash flow (DCF) | All future cash, each year turned into today's money, added up |
> | Margin of safety | The gap between the price paid and the estimated worth |
> | Compounding | Earning a return on past returns |
> | Float | Money an insurer holds between the day it is paid and the day it pays claims |
> | Moat | An advantage that keeps competitors away from a company's profit |
> | Value trap | A share that looks cheap and stays cheap, or gets cheaper, because the business is shrinking |
> | Net-net | A share priced below cash, stock and unpaid bills, minus every debt |
> | HML | "High minus low": the return of cheap shares minus dear ones, by book value |
> | 10-K | The yearly report a US listed company files with the regulator |

> [!more] Where the raw material is free, and eight books in a sensible order
> - [SEC EDGAR](https://www.sec.gov/edgar/search/): every company report since the 1990s. Start with one 10-K of a company whose shop you know.
> - [Shiller's data](https://shillerdata.com/) and [multpl](https://www.multpl.com/): market prices, profits, dividends and CAPE since 1871.
> - [Kenneth French's library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html): cheap against dear, and other groups, since 1926.
> - [Damodaran's pages](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html): yearly returns since 1928, margins and returns on capital by industry.
> - [FRED](https://fred.stlouisfed.org/series/DGS10): interest rates.
> - [SPIVA](https://www.spglobal.com/spdji/en/research-insights/spiva/): funds against their index.
>
> Books: (1) Graham, *The Intelligent Investor*, chapters 8 and 20. (2) Buffett's [letters](https://www.berkshirehathaway.com/letters/letters.html), free, from 1989 and 1992. (3) Buffett, "The Superinvestors of Graham-and-Doddsville" (1984). (4) Lynch, *One Up on Wall Street* (1989). (5) Bogle, *The Little Book of Common Sense Investing* (2007). (6) Fisher, *Common Stocks and Uncommon Profits* (1958). (7) Greenwald and others, *Value Investing: From Graham to Buffett and Beyond* (2001), the most technical. (8) Fama and French, "The Cross-Section of Expected Stock Returns" (1992).

> [!evidence] Sources, methods and limits
> **Computed for this note:** the 756 values and the backward sums; the rate at which the index rose in years of rising and falling profits (December averages, twelve-month profits); the returns after each starting CAPE; all results from French's files (built from the October 2026 database); the industry test, with 49 industries weighted by size, a minimum of five companies and returns from July of each year; the Costco ratios and its moves after eight reports; returns of Walmart, Costco and the S&P 500 from Yahoo Finance prices adjusted for dividends, 31 December 1999 to 24 December 2026.
>
> **Limits.** The value formula treats profit as cash to owners and lets every company grow 3% for ever, which no company does. Costco's profit for 1999 is $2.36 a share before the split, without a $118m accounting change and a $50m charge; with the charge the P/E is about 41 in place of 39. Interest on the $13.3bn paid out in December is still inside Costco's profit of the last four quarters, about 90 cents a share by estimate; without it the growth needed is 11.4% in place of 11.1%. With 2% or 4% for ever in place of 3%, it is 11.7% or 10.4%. Costco and Walmart were chosen because they teach well, and Costco because it survived and won.
>
> **Not opened again or not at the source.** The Costco 10-K and 8-K were read in November 2026; the totals were compared again with StockAnalysis in December. Costco's own press release refused access, so its figures come from StockAnalysis. The paper by Boudoukh and others was read in the publisher's summary only. Bogle's figures and the net-net study are second-hand. The study of fund money was read in its abstract, and the one on adding to losing shares in the university's own report. The cases of Chrysler, Ford and Bildner's, and the Berkshire meeting of 2000, are taken from the profiles of [Peter Lynch](/research/peter-lynch) and [Warren Buffett](/research/warren-buffett), where their sources stand.
>
> Costco and Walmart are worked examples, not views on their shares.

This is a study of a style of investing. It is not advice to buy or sell anything.
