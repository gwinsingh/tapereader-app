---
title: "Value investing primer: what a share's price already contains"
date: 2026-11-23
updated: 2026-12-26
edition: 2
order: 5
tags: [research, primer, investor-styles, value-investing]
series: investor-styles
short: Value investing primer
summary: A share's price already holds a forecast. This primer values one real company with three dials, shows what 145 years of market prices say about the next year and the next twenty, and measures how cheap shares did against dear ones, before and after 2007.
hook: Costco reported 26% more profit and its share fell the next day. The forecast was already in the price, and so are about twenty more good years.
accent: "#3d6b1f"
accentDark: "#a5cf7c"
cover: value-investing-primer-cover
coverAlt: A heap of 756 dots. Each dot is one answer to the question what a Costco share is worth, from $243 to $7,091, depending on growth, years and the return wanted. A vertical line marks the price of $1,052; about three quarters of the dots lie to its left.
vault: Studies/30 Investor Styles/10 Primers/Value Investing — Primer
---

> [!short]
> - A share's price already contains a forecast. On 10 December 2026 Costco reported **26% more profit a share than a year before. The next day the share fell 1.6%.** About half of the rise was one-time gains, and the rest had been forecast.
> - Value depends on three guesses: how fast profit grows, for how long, and what return the buyer wants. **A careful reader gets $451 for one Costco share, a hopeful one $1,784.** The price was $1,052.
> - A good business can be a poor purchase. Twelve years after 1999 Walmart earned 3.6 times as much a share, and **the share price stood 14% lower**.
> - What the whole market costs says almost nothing about next year. It has said more about the next twenty, but the evidence is thin: only about six separate spans of twenty years exist, and chance alone can draw a similar picture.
> - Cheap shares beat dear ones by 5.6 points a year from 1927 to 2006, then **trailed them for fourteen years**. Since the end of 2020 they lead again, by an amount that could be chance. All of this is before trading costs.
> - What carries over: before asking whether news is good, ask what the price had already assumed.

## Costco's profit rose 26%, and the share fell the next day

On the evening of Thursday, 10 December 2026, Costco published its results for the autumn. The warehouse chain had earned $5.66 a share, against $4.50 a year before. Here are the weeks around that evening.

```figure
{
 "kind": "replay",
 "title": "A record quarter arrives",
 "sub": "Costco shares, daily bars, autumn 2026",
 "symbol": "COST", "name": "Costco Wholesale", "from": "2026-08-03", "to": "2026-12-24", "interval": "1d", "start": "2026-11-10",
 "ma": ["sma50"], "volume": true,
 "steps": [
  {"at": "2026-11-10", "act": "note", "ring": "c", "say": "Close: {c}. Costco announces a special dividend of $30 a share, cash paid out to its owners."},
  {"at": "2026-11-24", "act": "note", "ring": "o", "say": "From today a buyer no longer gets the $30. The share opens at {o}, after a close of {c@2026-11-23}. The cash has moved from the price to the owners."},
  {"at": "2026-12-10", "act": "note", "ring": "c", "say": "A bad day for the market: the S&P 500 loses 2.9%, Costco {chg}. Close {c}. After the bell comes the news: $5.66 a share, 26% more than a year ago.", "ask": {"q": "Profit up 26%. What does the share do the next day?", "options": ["It jumps", "It falls a little", "It falls hard"], "best": 1, "after": "It closed at **{c@2026-12-11}**, {chg@2026-12-11}, on a day when the S&P 500 rose 0.3%."}},
  {"at": "2026-12-11", "act": "note", "ring": "c", "say": "The figure held 73 cents of one-time gains from taxes and refunded tariffs. Without them it was $4.93, and profit had grown 13.5%. Analysts had forecast $4.93."},
  {"at": "2026-12-24", "act": "note", "ring": "c", "say": "Two weeks later the share stands at {c}, close to where it was that Friday. The good quarter had been expected."}
 ],
 "note": "The grey line is the average of 50 days. One company and one evening: an example, not a rule.",
 "source": "Yahoo Finance daily bars; results and forecast from StockAnalysis, 10 December 2026",
 "sourceUrl": "https://stockanalysis.com/news/costco-q1-fy2027-earnings/"
}
```

A price is a forecast with money behind it. What moves it is the part of the news that nobody expected. Here the profit held no such part: $4.93 forecast, $4.93 delivered once the one-time gains are taken out. Measured that way profit grew 13.5%, about half of the headline ([StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)). Why the share then slipped by 1.6%, no report found for this note explains.

Even "better than expected" is expected. Over five years 78% of the large US companies have beaten the analysts' forecast ([FactSet, 20 Nov 2026](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf)). Those that beat it rose 0.9% on average in the days around the report. Those that missed fell 3.1% ([FactSet, 26 Nov 2026](https://insight.factset.com/market-is-punishing-negative-eps-surprises-less-than-average-for-sp-500-companies-for-q3)).

The market as a whole shows it too. Since 1950 the profits of the S&P 500 companies fell in 25 calendar years. In 17 of those years the index went up. When profits rose, it went up in 38 years of 51. The two rates, 68% and 75%, are too close to call different (computed from [Shiller's data](https://shillerdata.com/)).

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

## Three pages of accounts say what the buyer gets

To judge a price, start with what is being bought. Costco sells groceries and tyres in bulk from 939 warehouses to 84 million paying members. Its yearly report fills a book, and a private reader can get far with about twenty lines of it.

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

By these lines Costco is an excellent business. That says nothing yet about its share. In the last four quarters it earned $21.92 a share, or $21.19 without the one-time gains, and on 24 December 2026 one share cost $1,051.81. The buyer pays for almost fifty years of today's profit. This number, price divided by yearly profit, is the P/E. For the whole market its average since 1871 is about 16 ([multpl](https://www.multpl.com/s-p-500-pe-ratio)).

Nobody pays for fifty years of the same profit. The buyers expect it to grow.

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

## Three guesses turn the accounts into a value, and two fair readers end up fourfold apart

A business is worth the cash it will pay its owners, counted in today's money. A dollar in ten years is worth less than a dollar now, because today's dollar can earn something in between. For a buyer who wants 9% a year, $100 due in ten years is worth $42 today. That step is called [discounting](def:discounting).

So a value needs three guesses. How fast will profit grow? For how many years? And what yearly return does the buyer want? After the fast years, this figure lets profit grow 3% a year for ever.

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

The dials do not say who is right. A careful reader takes 8% growth for ten years, wants 10%, and gets $451. A hopeful one takes 13% for twenty years, wants 8%, and gets $1,784. Both have read the same accounts.

One point of growth or of return, or five more years, moves the answer by 8% to 26%. Turning all three over wide but arguable ranges gives 756 values for the same share. Half of them lie between $437 and $1,016. The heap at the top of this page is those 756 answers. It is a count of settings, and no measure of how likely each one is.

A valuation is therefore a range, and anyone who offers a single number has hidden the three guesses. A value investor lives with that by buying only when the price is well below even a careful answer. Graham called the gap the margin of safety. The sum has a second use: it can be run backwards.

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

## The price of Costco needs twenty more years like the last twenty-seven

Run the sum backwards and the question changes from "what is it worth?" to "what must happen?" That one can be checked against history.

At $1,052 a buyer who wants 9% a year needs Costco's profit a share to grow about **11% a year for 20 years**. By then it would be eight times today's, or some $76bn a year if the number of shares stays the same. From 1999 to 2026 it grew 11.2% a year, from a much smaller start. So the price calls for the last 27 years to go on until 2046, and it pays the buyer 9% a year if they do. If the growth lasts only ten more years, the same buyer gets about 7%.

This is an exercise with one formula and one price. It cannot say whether the growth will come, and it is no view on whether to buy the share.

There is a record of what such a bet can do. At the end of 1999 investors paid 55 times yearly profit for another great shopkeeper. To earn 9% they needed 12% growth for twenty years. Walmart very nearly delivered it for twelve.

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

Profit a share went from $1.25 to $4.52. The share went from $69 to $60. The buyers had bought a wonderful company, and the price had already been charged for the wonder. Over twelve years, dividends included, they made 2% in total.

The other half of the story matters as much. On the same day Costco cost 39 times its profit, also far above the usual. Whoever paid it made 14.2% a year to Christmas 2026, against 8.1% for the index. Its price had asked for less, about 9% growth a year for twenty years, and the company delivered 11% for 27. A high price is a demand, and some companies more than meet it. Which ones is easier to say today than it was in 1999.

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

## The market's price says little about next year and more about twenty years

What holds for one shop can be asked of all shops together. Robert Shiller of Yale divides the price of the S&P 500 by the average profit of the past ten years, after inflation. The result is called [CAPE](def:cape). In December 2026 it was 38.3, against an average of 17.8 since 1881. It was higher in only 38 of the 1,752 months since 1881.

Each dot below is one of those months: across, what the market cost; upward, what it returned afterwards, dividends in and inflation out. Start at one year, then pull the slider.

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

At one year the starting price explains 4% of the differences. After the dearest starts, a CAPE above 30, the next year brought a loss 34% of the time. After the cheapest, below 10, it was 26%. No one can trade on that.

At ten years the figure is 25%, at twenty years 38%. Starts below a CAPE of 10 were followed by 11% a year in the middle case, starts above 30 by −1.1%. The spread inside each group stayed wide. The 57 dear starts with ten finished years also come from only two episodes, 1929 and 1997 to 2002.

This is the strongest objection to the picture. The dots number more than a thousand, but the ten-year spans that do not overlap number about fourteen, and the twenty-year spans six. A test for this note shuffled the history so that the price knew nothing about later returns. Chance then explained 38% or more at twenty years in about one round out of eight. Jacob Boudoukh, Ronen Israel and Matthew Richardson argue that long-horizon studies of this kind have in truth very small samples, and that much of the claimed forecasting power fades when this is counted properly ([Financial Analysts Journal, 2019](https://rpc.cfainstitute.org/research/financial-analysts-journal/2018/0015198x-2018-1547056)).

Shiller's own case shows both sides. In early December 1996 he and John Campbell warned the Federal Reserve that shares were dear. The trend in their data pointed to prices about 4% lower after ten years, inflation taken out. They rose about 4% a year ([San Francisco Fed, 2018](https://www.frbsf.org/research-and-insights/publications/economic-letter/valuation-ratios-for-households-and-businesses)). With dividends the market returned 30% after inflation in the next year alone, and 5.8% a year over the ten.

Anyone who stayed out while CAPE was above its average so far would have been out of the market for 437 of the 444 months since January 1990. The seven others were November 2008 to May 2009. Over those 37 years shares returned 8% a year after inflation.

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

## Cheap shares won for eighty years, then lost for fourteen

Instead of judging one company, one can buy all the cheap ones. Kenneth French of Dartmouth sorts US shares every summer by book value against price. The figure divides the wealth of the cheapest 30% by that of the dearest 30%.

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

By the usual measure cheap shares led by 5.6 points a year from 1927 to 2006, give or take 2.7 (a 95% range). From 2007 to 2020 they trailed by 5.3, give or take 5.2. Since 2021 they lead by 9.0, give or take 11.3, which leaves room for luck. All of this is before costs, and trading cost many times more in the early decades.

Those dates were chosen after looking at the line, one cut near its peak and one near its low. That makes each stretch look cleaner than it was. A fairer cut is June 1992, when the famous paper on cheap shares appeared. Before it they led by 5.4 points a year, give or take 3.1. Since then it is 2.2, give or take 3.8, which cannot be told from zero.

What happened in the drought? The dear shares became dearer still. Robert Arnott and co-authors find that this re-pricing explains more than the whole shortfall ([Financial Analysts Journal, 2021](https://people.duke.edu/~charvey/Research/Published_Papers/P149_Reports_of_values.pdf); their firm sells funds based on value). [Book value](def:book-value) had also gone blind in one eye. Money spent on software or research is a cost in the accounts, so firms that build such things look dear by this test even when they are not.

The comeback depends on the ruler as well. Sorted by profit against price in place of book value, cheap shares gained only 4% on dear ones from the end of 2020 to October 2026.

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

## More than half of the cheap industries are still cheap five years later

A low price tends to have a reason. To see how long it lasts, take 49 US industries and rank them each summer since 1927 by book value against price. Then look at the cheapest fifth again five years later.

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

After one year 76% of the cheap industries were in the cheapest fifth again, after five years 57%, after ten years half. If places were handed out by lot, it would be about 20% each time. Steel and textiles each spent 52 of the 64 summers since 1963 there. Bought blindly, a cheap industry was close to a coin toss against the market. In the summers since 2007 it won 37% of the time, and the other industries 41%.

Single companies show the same shape. Joseph Piotroski studied the cheapest US shares by book value. As a group they beat the market by 5.9 points in the following year, yet more than half of them trailed it ([Chicago Booth Review](https://www.chicagobooth.edu/review/separating-winners-losers)). A few recoveries paid for many disappointments. His remedy was to read the accounts and keep the companies whose business was improving.

> [!more] Kodak and Sears: two value traps from the inside
> **Eastman Kodak.** Sales peaked near $16bn in 1996. A Kodak engineer had built the first hand-held digital camera in 1975, and digital pictures then removed the film business. Bankruptcy came on 19 January 2012 ([history](https://en.wikipedia.org/wiki/Kodak)).
>
> **Sears Holdings.** Formed in 2005 from Sears and Kmart and held by some investors for its property. Sales fell from about $53.0bn in 2007 to $16.7bn in 2018. Bankruptcy came on 15 October 2018 ([history](https://en.wikipedia.org/wiki/Sears_Holdings)).
>
> In both cases the buildings were real and the business inside them was leaving. A low multiple of a falling number protects nobody. A question that would have helped: is the profit in the P/E last year's or next year's?

## Over twenty years, nine in ten professional pickers lost to the index

If prices already hold most of what is known, choosing shares should be hard even for people who do it all day. It is.

```figure
{
 "kind": "bar",
 "title": "At every distance most professionals finish behind the index",
 "sub": "Share of actively managed funds of large US companies that returned less than the S&P 500, periods to 31 December 2025",
 "unit": "%",
 "x": ["1 year", "3 years", "5 years", "10 years", "15 years", "20 years"],
 "xName": "Period",
 "series": [ {"name": "Behind the index", "values": [78.78, 66.84, 88.96, 85.59, 89.93, 92.89]} ],
 "labels": "all",
 "note": "After fees. Funds that closed or merged count as behind. Of the 760 funds at the start of the twenty years, 34.6% still existed at the end. Scorecard of 3 March 2026, read in November 2026.",
 "source": "S&P Dow Jones Indices, SPIVA U.S. Year-End 2025",
 "sourceUrl": "https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/"
}
```

Funds that specialise in value did no better against a value index: 87% were behind after the same twenty years to December 2025.

One reason is arithmetic. Hendrik Bessembinder followed every US share since 1926. Most of them returned less over their life than Treasury bills. The best 4% of companies account for the whole gain of the stock market above bills up to 2016 ([Bessembinder, 2018](https://ideas.repec.org/a/eee/jfinec/v129y2018i3p440-457.html)). An index fund owns those few by construction. A picker has to find them.

Skill exists, and the profiles in this series describe some of it. The sensible starting guess for any stock picker, professional or not, is still a result below the index. More on fund fees and on investors who trail their own funds is in the [primer on funds](/research/funds-and-etfs-primer).

> [!more] Wrappers and float: why Lynch could be forced to sell and Buffett could not
> - **Mutual fund.** Anyone can take money out on any business day, and people tend to do so after bad years. The manager may have to sell at the low. Gains are passed on and taxed each year.
> - **Private partnership.** A few invited investors, withdrawals on set dates, usually a share of the profit for the manager.
> - **Holding company.** A listed company that owns businesses. Nobody can withdraw; an owner who wants out sells the share to someone else. Nothing has to be sold in a panic.
>
> A private investor cannot copy this part. Someone who may need the money can be forced to sell, and cheap money of the float kind takes an insurance company.
>
> **Float** is the money an insurer holds between the day it is paid and the day it pays claims. Suppose it collects $1,000 in January and pays $970 a year later. Meanwhile the $1,000 earns 5%. That makes $30 from insurance and $50 from other people's money. Even with claims of $1,020 it would have borrowed at 2%. How Berkshire used $176bn of it is in the [Buffett profile](/research/warren-buffett).

## What carries over is one question: what had the price assumed?

**Day trading.** Profit, margins and moats do not matter within an hour. Expectations do. The morning after a report is a different market from an ordinary one, because the forecast in the price has just been replaced. The headline number is rarely the number to compare. For Costco it was $5.66 in the headline and $4.93 against the forecast.

**Swing trading.** Valuation is a poor clock: at one year it explained 4%. A surprise is a better one. Shares have tended to drift for weeks in the direction of an earnings surprise. The effect was found in 1968 and later work finds it much weaker in single shares than in averages. The setup does not need a view on value. It needs the forecast, the result without one-time gains, and the company's own outlook.

**Investing.** For the owner of an index fund a high CAPE is a reason to expect less, and a poor reason to leave. It has been "too high" for nearly all of the past 37 years. For the owner of single shares the useful habit is the backward sum: write down the growth the price needs, and for how long, on the day of purchase. When news arrives, compare it with that line and not with last year.

> [!test] Four things to check in a log or on price history
> - **Earnings mornings.** Tag every trade taken on the session after a report. Compare its average result in R with the same setup on other days. For scale: over five years the average company that beat its forecast moved +0.9% in the days around the report, and one that missed −3.1%.
> - **The clean surprise.** For gaps on earnings, note the forecast, the headline and the figure without one-time items. Do gaps where the clean figure also beat hold their gain over 20 sessions more often than gaps where only the headline did?
> - **Growth behind the breakout.** Compare breakouts in companies whose latest quarterly profit rose more than 25% with the same setups where it was flat or falling.
> - **The backward sum.** For ten holdings, write down the growth needed for a 9% return over 20 years. Then look up what each achieved in the past 20. Costco: 11.1% needed, 11.2% achieved over 27 years.

> [!evidence] The drift after earnings: what was found, and how much is left
> Ball and Brown described it in 1968. Bernard and Thomas (1989) found the shares with the best surprises ahead of those with the worst in 41 of 48 quarters from 1974 to 1985 ([summary](https://en.wikipedia.org/wiki/Post%E2%80%93earnings-announcement_drift); the paper itself was not opened). Studies report 10% to 25% a year for buying the best and selling short the worst, before costs. Katz, McCubbins and McMullin (2018) found the pattern far weaker share by share than in the averages ([paper](https://jkatz.caltech.edu/documents/28622/peads.pdf)).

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
> **Computed for this note:** the 756 values and the backward sums; the rate at which the index rose in years of rising and falling profits (December averages, twelve-month profits); the returns after each starting CAPE; all results from French's files (built from the October 2026 database); the industry test, with 49 industries weighted by size, a minimum of five companies and returns from July of each year; the Costco ratios; returns of Walmart, Costco and the S&P 500 from Yahoo Finance prices adjusted for dividends, 31 December 1999 to 24 December 2026.
>
> **Limits.** The value formula treats profit as cash to owners and lets every company grow 3% for ever, which no company does. Costco's profit for 1999 is $2.36 a share before the split, without a $118m accounting change and a $50m charge; with the charge the P/E is about 41 in place of 39. Interest on the $13.3bn paid out in December is still inside Costco's profit of the last four quarters, about 90 cents a share by estimate; without it the growth needed is 11.4% in place of 11.1%. With 2% or 4% for ever in place of 3%, it is 11.7% or 10.4%. Costco and Walmart were chosen because they teach well, and Costco because it survived and won.
>
> **Not opened again or not at the source.** The Costco 10-K and 8-K were read in November 2026; the totals were compared again with StockAnalysis in December. Costco's own press release refused access, so its figures come from StockAnalysis. S&P's scorecard was read in November 2026 and its site refuses automated access, so the ten-, fifteen- and twenty-year figures were not checked again; S&P's own [video](https://www.spglobal.com/spdji/en/index-tv/article/spiva-by-the-numbers-a-global-perspective/) gives the same 79%, 67% and 89% for one, three and five years. The paper by Boudoukh and others was read in the publisher's summary only. Bogle's figures and the net-net study are second-hand.
>
> Costco and Walmart are worked examples, not views on their shares.

This is a study of a style of investing. It is not advice to buy or sell anything.
