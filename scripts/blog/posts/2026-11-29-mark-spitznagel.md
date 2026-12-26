---
title: "Mark Spitznagel: crash insurance must pay back about twelve times its cost"
date: 2026-11-29
updated: 2026-12-26
edition: 2
short: Mark Spitznagel
tags: [research, profile, trader-styles, options]
series: trader-styles
summary: Mark Spitznagel's firm buys options that pay when the stock market crashes, and says a few percent spent this way makes a share portfolio grow faster. This note runs his own published example on 98 real years, works out what the famous 3,612% was earned on, and compares his insurance with two cheaper defences.
hook: "His firm reported +3,612% for one month. Its example portfolio gained 0.4%, and that was the better number."
accent: "#0f5e66"
accentDark: "#6cc5cc"
cover: mark-spitznagel-cover
coverAlt: Every large fall of the S&P 500 since 1927 drawn as a pit below a line, and above the line the gain needed to climb out. The pit of 1932 is 86% deep and its hill is 624% high.
vault: Studies/35 Trader Styles/20 Profiles/Mark Spitznagel
---

> [!short]
> - In March 2020 Mark Spitznagel's firm reported a gain of **3,612%**. By this note's estimate it was earned on about a third of 1% of the portfolio being protected. The firm's example portfolio as a whole gained **0.4%** while the S&P 500 lost 12.4%.
> - His argument is arithmetic. A loss of 50% needs a gain of 100% to repair, so insurance can lose money by itself and still make the whole account grow faster.
> - His own published example spends 3% a year on insurance that pays back **ten times** its cost in a crash year. Run on every calendar year since 1928, it ended behind the plain index. It needed about **twelve times** to draw level, a figure that rests on seven bad years.
> - Puts bought by a fixed monthly rule, at market prices, would have turned the index's 11% a year since 1986 into **7.9%**. Holding 60% in the index and the rest in Treasury bills grew as fast and fell less.
> - His own results may be much better than that rule's. Nobody outside can check them: they come from the firm's letters and from unnamed people.
> - What carries over is his measuring stick. Judge any defence by the growth of the whole account with it and without it.

## In 2019 a pension fund dropped its crash insurance, months before the crash

On 18 March 2020 the board of CalPERS, the pension fund of California's public employees, met by telephone. Share prices had fallen by a quarter in four weeks. A board member, Margaret Brown, asked the chief investment officer how the fund's "left-tail investments" were doing, meaning the ones built to pay in a crash.

They should do well in a market like this, Ben Meng answered, and most were "performing as anticipated" ([board transcript](https://www.calpers.ca.gov/docs/board-agendas/202003/full/transcript-boa_a.pdf)). He did not say that the best known of them was gone. The fund had given notice to Universa, Mark Spitznagel's firm, in October. By January the position was closed. Kept, it would have paid more than $1bn, according to people with knowledge of the decision ([Bloomberg in the Los Angeles Times](https://www.latimes.com/business/story/2020-04-09/calpers-forfeited-a-1-billion-payday-by-scrapping-market-hedge)).

The next figure goes back to the start of the contract.

```figure
{
 "kind": "replay",
 "title": "Two and a half years of paying for a crash",
 "sub": "S&P 500, weekly bars, from the month CalPERS hired Universa",
 "symbol": "^GSPC", "name": "S&P 500", "interval": "1wk", "from": "2017-06-01", "to": "2020-04-30", "start": "2017-08-28",
 "ma": ["sma40"], "volume": false,
 "steps": [
  { "at": "2017-08-28", "act": "note", "say": "August 2017. CalPERS adds options that pay in a crash, as an experiment. The index stands at {c}. In time the Universa part covers about $5bn of shares." },
  { "at": "2018-02-05", "act": "note", "say": "February 2018. The index falls {size:2018-01-22,2018-02-05} in two weeks. By one account the hedge passes its first test and is enlarged." },
  { "at": "2018-12-24", "act": "note", "say": "Christmas 2018. The index has lost almost a fifth since September, then turns. In January Ben Meng takes over as investment chief. A review of risks and costs follows." },
  { "at": "2019-10-14", "act": "note", "say": "October 2019. The index is at {c}, close to a record. The new chief reckons with a cost of 3% to 5% of the protected amount, every year.", "ask": { "q": "The review is on the table. What now?", "options": ["Keep paying", "Stop, and use bonds and calmer shares instead"], "best": null, "after": "CalPERS stopped. The index rose for four more months, and the decision looked right." } },
  { "at": "2020-02-18", "act": "note", "say": "February 2020. A record on the 19th. The Universa position has been gone since January." },
  { "at": "2020-03-16", "act": "sell", "say": "Week of 16 March 2020. The index closes at {c}. On the Wednesday the board asks its question.", "ring": "c" },
  { "at": "2020-03-23", "act": "note", "say": "The low is {l}, on Monday 23 March. By Friday the index has moved {chg} in the week. The time to collect was short." }
 ],
 "source": "Yahoo Finance; CalPERS transcripts of March and April 2020; Institutional Investor, 14 April 2020; Bloomberg, 9 April 2020",
 "sourceUrl": "https://www.calpers.ca.gov/docs/board-agendas/202004/invest/transcript-ic_a.pdf"
}
```

In April Meng defended the decision at length. Such options were expected to cost 3% to 5% of the protected amount a year, he said, more than half of what the shares themselves were expected to earn. Bonds and lower-risk shares had saved the fund $11bn in the fall. Even knowing that a crash was coming, he said, he would have ended the programme and sold shares short instead ([committee transcript, 20 April 2020](https://www.calpers.ca.gov/docs/board-agendas/202004/invest/transcript-ic_a.pdf)).

The true cost is less clear. For the year to June 2019 the press reported 0.04% of the whole fund, about $140m, for Universa and a second manager together. Meng told the committee 0.07%. This note could not reconcile the two.

Now put cost and payout side by side. On the $5bn of shares that Universa covered, 3% to 5% is $150m to $250m a year. A payout of $1bn is worth four to seven such years. Whether the insurance was a good purchase depends on how often a crash like that comes. This is the question of the whole note.

> [!evidence] What CalPERS paid, in three versions, and what each side said afterwards
> **The cost.** The 0.07% is from Meng's statement of 20 April 2020 and covers the option strategies as a whole. The 0.04% is from Bloomberg and covers the two outside managers, with $22.5m in fees to Universa and $3.2m to the second one, LongTail Alpha. CalPERS also ran a small programme of its own, which may explain part of the gap. LongTail's hedge was kept until 31 March 2020 and made several hundred million dollars by Bloomberg's account.
>
> **The board's question.** In April Meng told the committee that he had understood it as a question about the fund's whole plan against losses. He had said "most" because one part, long Treasury bonds, was not working as expected. He said that he had answered truthfully.
>
> **The replies.** Meng warned against "resulting bias", judging a decision by how it turned out ([Los Angeles Times](https://www.latimes.com/business/story/2020-04-09/calpers-forfeited-a-1-billion-payday-by-scrapping-market-hedge)). Nassim Taleb, who advises Universa, estimated on the back of an envelope that the fund's other defences would have lost about $30bn in the year before ([Institutional Investor](https://www.institutionalinvestor.com/article/b1nhg4w9k5hjp0/Nassim-Taleb-and-Universa-Versus-the-World)). Neither the $11bn nor the $30bn has been checked by an outsider. The early test and the growth of the programme are from the [same magazine's reconstruction](https://www.institutionalinvestor.com/article/2bsxabrnayd009kkvsd1c/portfolio/the-inside-story-of-calpers-untimely-tail-hedge-unwind).

> [!more] Who he is: a corn trader's pupil, in eleven dates
> ```figure
> {"kind":"timeline","title":"From a corn trader's clerk to $21bn of protection","events":[["1980s","Clerk for Everett Klipp's traders","Chicago Board of Trade, during school and college holidays."],["Early 1990s","Enters the bond pit at 22","Trades his own account under Klipp's one-tick rule."],["1994","Bond market fall","The first test of the small-loss rule."],["1999","Empirica Capital with Nassim Taleb","Partner and head trader. Closed about six years later."],["January 2007","Founds Universa Investments","With Taleb as adviser. Later moved from California to Miami."],["2008","About +115% for investors, as reported","On capital; from a person familiar with the results."],["6 May 2010","Flash crash","Puts bought near $2 are sold above $60, as reported."],["2013","The Dao of Capital"],["2017","CalPERS hires Universa","The pension fund gives notice in October 2019."],["March 2020","+3,612% on capital reported for the month"],["2021","Safe Haven"]]}
> ```
>
> Spitznagel learned from one man, Everett Klipp, a corn trader at the Chicago Board of Trade. He clerked for Klipp's traders in his holidays and entered the bond pit at 22, backed by his grandmother. Klipp had one rule for losses: when a trade turns, close it at once for one tick, $31.25 on a bond contract. He warned what it would feel like: "looking like a jerk, feeling like a jerk" ([The Dao of Capital, publisher's sample](https://catalogimages.wiley.com/images/db/pdf/9781118347034.excerpt.pdf)). An option bought for a small fixed price is the same idea in another form.
>
> With Taleb he ran Empirica Capital from 1999. It closed after about six years, by one account after several lacklustre ones ([Wall Street Journal, 2007](https://www.wsj.com/articles/SB118429436433665637)), by another because Taleb wanted to write and for reasons of health ([Bloomberg Markets, 2011](https://www.investmentnews.com/black-swan-manager-returning-23-anticipating-bear-market-39390)). Universa opened in January 2007. It differs in one way that matters: the hedge is sold as a small slice of a share portfolio, so the client has the shares to live on while waiting.

## He starts from one piece of arithmetic: lose half, and it takes double

Gains and losses do not add up. They multiply. After a fall of 10% a gain of 11% repairs the damage. After 50% it takes 100%. After the 86% that the S&P 500 lost from 1929 to 1932 it took 624%, and until 1954.

So an average can lie. A year of −50% followed by +100% averages 25% a year, and the investor has made nothing. Spitznagel calls the difference the [volatility tax](https://web.archive.org/web/20180209063006/https://www.universa.net/UniversaResearch_SafeHavenPart4_VolatilityTax.pdf). His book *Safe Haven* teaches it with dice. The game below is built on that model.

```figure
{
 "kind": "custom", "module": "mark-spitznagel-dice", "height": 535,
 "title": "A game with a good average that ruins most players",
 "sub": "Start with $100 and roll a die 100 times. A one halves the stake, a six adds half, every other number adds 5%.",
 "data": { "say": [
  "The average roll gains 3.3%, and the middle player goes nearly broke. One bad roll undoes fourteen ordinary ones.",
  "Betting less makes the average roll worse and the middle player richer. The rest simply sits in cash.",
  "The insurance earns nothing by itself: it costs 9 and pays back 54 once in six rolls. The middle player does best with it."
 ] },
 "alt": "A dice game played 100 times. Staking everything has an average gain of 3.3% a roll, yet $100 typically shrinks to about $21. Staking 40% typically turns it into about $190. Staking 91% and paying 9% for insurance that returns six times its cost on a one typically turns it into about $790.",
 "table": { "head": ["Way of playing", "Average roll", "Growth a roll over many rolls", "$100 after 100 typical rolls"], "rows": [["Stake everything", "+3.3%", "−1.5%", "$21"], ["Stake 40%, keep 60%", "+1.3%", "+0.6%", "$190"], ["Stake 91%, insure with 9%", "+3.0%", "+2.1%", "$791"]] },
 "note": "All three ways of playing get the same rolls. Simulated dice. The payoffs are this note's illustration; the later chapters of the book were not opened, so whether it uses the same ones was not checked."
}
```

The insurance has no profit of its own in this game, and it still beats sitting in cash. That is the heart of his case, and as arithmetic it is right. A hedge should be judged by what it does to the whole account.

The catch is in the price. Here the insurance is sold at a fair one. In a market somebody sets it, and wants to be paid.

## The tool is an option that almost always dies worthless

Universa mostly buys [puts](def:put) on the S&P 500: rights to sell the index at a set price until a set date. It picks prices far below the market. Such a put is cheap, because the index has to fall a long way before it is worth anything on its last day.

One trade is on record with prices. In April 2010 the firm paid about $2 each for puts that gave the right to sell at 1,100, with the index near 1,200. On 6 May 2010 the index broke down within minutes, in what is now called the flash crash, and touched 1,066. The firm sold above $60, thirty times the cost ([Fortune, quoting Bloomberg Markets](https://fortune.com/2013/09/25/waiting-for-the-next-stock-market-crash/)).

Two things lift such a put in a crash. The index comes closer to the set price, and frightened buyers pay more for every option. The figure below lets both be moved by hand.

```figure
{"kind":"explorer","title":"One far put through the crash of 2020","sub":"A put on the S&P 500 at 2,435, a quarter below the market. The buttons jump to days of 2020.","type":"put","strike":2435,"contracts":3,"cost":10.08,"underlying":"S&P 500","rate":0.01,"price":{"min":2100,"max":3500,"value":3249,"step":1},"days":{"max":122,"value":122,"step":1},"iv":{"min":10,"max":100,"value":30.5,"step":0.5},"presets":[["3 Feb: bought",3249,122,30.5],["19 Feb: index record",3386,106,28.5],["28 Feb",2954,97,49],["16 Mar: peak value",2386,80,82.5],["1 Apr",2471,64,58],["30 Apr",2912,35,42.5]],"ymax":450,"note":"A model, with the volatility on each button assumed by this note: real far puts are priced differently, and this is not the firm's position. Three contracts cover about $1m of shares. Move the volatility slider alone to see how much of the gain was fear.","source":"Computed: Black-Scholes, 1% interest, no dividends; index and VIX from Yahoo Finance"}
```

On the button for 19 February the put has lost most of its price. Less than four weeks later it is worth almost forty times what it cost. Six weeks after that nearly all of the gain is gone, because the market recovered.

The sale decides the result. Far puts hardly ever pay to those who hold them to the end. Take one 25% below the market with three months to run, bought every month since 1928. On its last day it would have been worth something in 1.1% of cases, and the average payout was 0.3% of the index a year. Almost all of the value has to come from selling to someone who is afraid. Universa's letter of April 2020 said it had cashed in many positions ([Bloomberg](https://www.bloomberg.com/news/articles/2020-04-08/taleb-advised-universa-tail-risk-fund-returned-3-600-in-march)). It gave no rule.

> [!evidence] The same put day by day, and how a fixed selling date ruins it
> ```figure
> {"kind":"line","title":"Lost three quarters, gained forty times, died worthless","sub":"Model value in index points of one put on the S&P 500 at 2,435, bought on 3 February 2020, last day 4 June. Not traded prices, not the firm's position.","unit":" pts","x":["3 Feb","4 Feb","5 Feb","6 Feb","7 Feb","10 Feb","11 Feb","12 Feb","13 Feb","14 Feb","18 Feb","19 Feb","20 Feb","21 Feb","24 Feb","25 Feb","26 Feb","27 Feb","28 Feb","2 Mar","3 Mar","4 Mar","5 Mar","6 Mar","9 Mar","10 Mar","11 Mar","12 Mar","13 Mar","16 Mar","17 Mar","18 Mar","19 Mar","20 Mar","23 Mar","24 Mar","25 Mar","26 Mar","27 Mar","30 Mar","31 Mar","1 Apr","2 Apr","3 Apr","6 Apr","7 Apr","8 Apr","9 Apr","13 Apr","14 Apr","15 Apr","16 Apr","17 Apr","20 Apr","21 Apr","22 Apr","23 Apr","24 Apr","27 Apr","28 Apr","29 Apr","30 Apr","1 May","4 May","5 May","6 May","7 May","8 May","11 May","12 May","13 May","14 May","15 May","18 May","19 May","20 May","21 May","22 May","26 May","27 May","28 May","29 May","1 Jun","2 Jun","3 Jun","4 Jun"],"series":[{"name":"Model value of the put","values":[10.1,6.3,4.7,4.3,4.9,3.9,3.8,2.5,2.7,2.3,2.8,2.3,3.1,4.5,18,28.7,28.1,78.2,84.1,43.7,62.1,35.3,68.1,81.7,169.1,111.2,164.6,331.9,185.8,391.7,308.4,354.7,328.1,350.4,363.3,258.3,256.5,196.1,238.4,173.3,168.5,216.6,171.5,165.8,106.6,111.3,79.6,66.2,63.9,41.5,56.8,51.2,36,52.3,68.7,48.1,45.4,27.7,16.9,17.5,9.5,13.6,23.1,17.1,11.5,12.5,7.4,3.1,2,6,9.4,5.1,3.8,0.7,0.9,0.2,0.3,0.2,0,0,0,0,0,0,0,0]}],"marks":[["19 Feb","Index at its record: the put has lost three quarters of its cost"],["16 Mar","Peak: 391.7 points"],["1 Apr","216.6"],["4 Jun","Expires worthless"]],"source":"Computed for this note: Black-Scholes, 1% interest, no dividends, index and VIX closes from Yahoo Finance, plus the allowance for far strikes described in the text"}
> ```
>
> **What the model assumes.** Black-Scholes, 1% interest, no dividends. The volatility input is the VIX plus half a point for every 1% that the set price lies below the index. That allowance is an assumption. With a quarter of a point the put costs 2.7 index points and not 10.1; with three quarters it costs 23.1. The 391.7 points at the peak are the same in every case. So a multiple such as "39 times" says more about the assumed price than about the money made.
>
> **The date of sale.** Sold by the calendar on 1 April, the put brings 216.6 points. The next one then costs 117.0, because everybody is afraid, and is worth 0.8 on 1 June. Together the two still end 90 points ahead. Start the same calendar rule one month earlier, in January, and the first put is sold on 2 March, before the worst of the fall. That pair ends 6.5 points ahead.
>
> **The far puts since 1928.** Month-end closes of the S&P 500, a new put each month, value on the last day only. Since 1950 the 25% put paid 0.05% of the index a year, since 1986 0.08%.

## The 3,612% was earned on about a third of 1% of the portfolio

The number that made the firm famous is in its letter of 7 April 2020: 3,612% for March, and 4,144% for the year to date, "net return on capital". The capital meant is what the positions required at the start of the year ([Yahoo Finance](https://finance.yahoo.com/news/universa-investments-march-performance-164113528.html)). The same letter showed what it meant for a client. A portfolio with 96.67% in the S&P 500 and 3.33% in the hedge gained 0.4% in March. The index lost 12.4% ([Institutional Investor](https://institutionalinvestor.com/article/b1l3mc0vs25szy/If-You-Used-This-Hedging-Strategy-You-d-Be-Sleeping-at-Night-Right-Now)).

These two statements give away the sum behind the percentage. To lift a loss of 12% to a gain of 0.4%, the hedge had to add about 12.4 points. A return of 3,612% makes 12.4 points out of 0.34.

```figure
{
 "kind": "flow", "dir": "h",
 "title": "One million dollars in March 2020",
 "sub": "The firm's example portfolio, worked backwards from its two published figures",
 "steps": [
  ["$966,700 in the index", "It loses 12.35% in the month: −$119,400"],
  ["About $3,400 at work in puts", "The sum on which 3,612% is counted"],
  ["The puts gain $123,400", "3,612% of $3,400"],
  ["The whole gains $4,000", "+0.4%, in a month when the index lost an eighth"]
 ],
 "note": "An estimate by this note. It uses the weights of the example as they stood at the start of the month. If they had drifted since January, the sum at work is about $3,100.",
 "source": "Computed from the letter of 7 April 2020 as reported by Yahoo Finance and Institutional Investor"
}
```

If the letter is right, both numbers describe the same month, and the small one is the impressive one. The columnist Aaron Brown reached the same place by another road. He put the gain at about 12.8% of the client's whole portfolio, roughly five years of premium ([Bloomberg Opinion](https://www.wealthmanagement.com/alternative-investments/those-astronomical-returns-aren-t-what-they-seem)).

The firm has also said what its payout should look like. If the index drops 10% in a month, the letter of January 2023 expected a return of 402% on the capital. If it drops 30%, 10,251% ([Bloomberg in Fortune](https://fortune.com/2023/01/30/black-swan-investment-manager-mark-spitznagel-debt-time-bomb-great-depression/)). The report does not say how much capital that is for a given portfolio.

Counted on the same third of 1%, the first is worth about 1.4 points of the portfolio and the second about 35. On that reading a 10% drop is mostly the client's own problem, and a 30% drop is more than covered: insurance with a large excess, the first part of the damage that the client bears alone. On a larger base both payouts grow in proportion.

> [!evidence] Why managers quarrel about this percentage, and how the firm defends it
> **The objection.** In 2023 Boaz Weinstein of Saba Capital and Derek Kaufman, formerly of Citadel, objected on Twitter to the way the returns are stated. Bloomberg asked eight managers of such funds. Seven report in the ordinary way, and six said that a return on required capital is not a standard measure. The report added that the firm's numbers are not technically wrong ([Bloomberg, 3 Apr 2023](https://www.bloomberg.com/news/articles/2023-04-03/black-swans-angry-hedge-funds-and-how-to-make-a-3-612-return)).
>
> **The defence.** Ordinary fund accounting misleads here, the firm says. Its example: $5m hedges $1bn. A gain of 4,000% in March leaves $205m. The client takes out $200m, and the remaining $5m is lost in the recovery. The year's profit is $195m, yet compounding the months would show a total loss.
>
> **Its size.** The firm's regulatory filing gives $21.3bn for the end of 2025, across 45 funds. The filing explains that this is mostly "protection size", the share-market risk that clients want covered. Some funds pay their fees on that amount. The money actually put up is far smaller ([Form ADV](https://reports.adviserinfo.sec.gov/reports/ADV/146052/PDF/146052.pdf)).
>
> **The estimate above** gives a base of 0.31% to 0.34% of the portfolio for March 2020, against 3.33% set aside. Brown wrote that the percentage was computed on a tenth of the 3.33%, which is the same size. In his column the 4,144% belongs to March; the outlets that quoted the letter give it for the year to date.

## On 98 real years, his own example had to pay back twelve times its cost

In October 2017 Spitznagel published a simple test. Put 97% in the S&P 500 and 3% in insurance, and refill it every year. In a year when the index loses 15% or more, the insurance makes a profit of 900%: ten dollars back for each one spent. In every other year it loses everything. Over the 20 years to 2016 this portfolio beat the index by 0.67 points a year ([Safe Haven Investing, Part One](https://web.archive.org/web/20190511134515/https://www.universa.net/UniversaResearch_SafeHavenPart1_RiskMitigation.pdf)).

He called it a cartoon and invited readers to check it in a spreadsheet. The check works: with public data this note gets 0.65. Then it can be run on other years.

```figure
{
 "kind": "custom", "module": "mark-spitznagel-ledger", "height": 490,
 "title": "His insurance, on the years that really happened",
 "sub": "The insured account divided by the plain index. Move the payout, then change the years.",
 "data": { "from": 1928, "r": [43.81,-8.3,-25.12,-43.84,-8.64,49.98,-1.19,46.74,31.94,-35.34,29.28,-1.1,-10.67,-12.77,19.17,25.06,19.03,35.82,-8.43,5.2,5.7,18.3,30.81,23.68,18.15,-1.21,52.56,32.6,7.44,-10.46,43.72,12.06,0.34,26.64,-8.81,22.61,16.42,12.4,-9.97,23.8,10.81,-8.24,3.56,14.22,18.76,-14.31,-25.9,37,23.83,-6.98,6.51,18.52,31.74,-4.7,20.42,22.34,6.15,31.24,18.49,5.81,16.54,31.48,-3.06,30.23,7.49,9.97,1.33,37.2,22.68,33.1,28.34,20.89,-9.03,-11.85,-21.97,28.36,10.74,4.83,15.61,5.48,-36.55,25.94,14.82,2.1,15.89,32.15,13.52,1.38,11.77,21.61,-4.23,31.21,18.02,28.47,-18.04,26.06,24.88,17.78], "presets": [["1928 to 2025", 1928, 2025], ["1950 to 2025", 1950, 2025], ["His 20 years: 1997 to 2016", 1997, 2016], ["2008 to 2025", 2008, 2025]] },
 "alt": "The insured portfolio divided by the plain S&P 500, year by year. With ten dollars back for each dollar it ends 2025 about a third behind the index when started in 1928. It draws level at about twelve dollars. Started in 1950 it needs nearly nineteen, started in 1997 and stopped in 2016 about eight.",
 "table": { "head": ["Years", "Crash years", "Index a year", "Insured, $10 back", "Needed to draw level"], "rows": [["1928–2025", "7 of 98", "10.0%", "9.6%", "$12.0"], ["1950–2025", "4 of 76", "11.6%", "10.3%", "$18.7"], ["1997–2016", "2 of 20", "7.6%", "8.3%", "$8.1"], ["2008–2025", "2 of 18", "11.0%", "12.0%", "$7.3"]] },
 "note": "Orange: calendar years in which the index with dividends lost 15% or more. 3% is spent at the start of each year. No taxes or trading costs. The insurance is his illustration; no such contract was for sale in these years.",
 "source": "Computed from the yearly S&P 500 returns of Aswath Damodaran, NYU Stern", "sourceUrl": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html"
}
```

Over all 98 years the insured account ends a third behind the plain index. It needed about $12 back for each dollar to draw level. Start the insurance year in another month and the answer moves between $9.50 and $13.60. The whole answer hangs on seven years: 1930, 1931, 1937, 1974, 2002, 2008 and 2022. Leave out any one of them and the need rises to about $14 or $15. Add a second 1931 and it falls to $10.

Twelve dollars once in fourteen years is 86 cents back for each dollar spent. So insurance that loses money by itself can still draw level, and this is the strongest thing in his favour. It asks for patience: between the third and the fourth of those years lie 36 years of paying. Anyone who began in 1950 and stopped at the end of 1973 never collected once.

His own follow-up paper is consistent with this. It says that over a hundred years to 2016 the profit had to be about eight times the stake, nine dollars back ([Part Three](https://web.archive.org/web/20190511142119/https://www.universa.net/UniversaResearch_SafeHavenPart3_Tenbaggers.pdf)). His century begins in 1917 and so includes two more crash years, 1917 and 1920.

A second problem hides in the calendar. The test pays in years that end badly. The index finished 1987 up almost 6% and 2020 up 18%, dividends included, so the test pays nothing for either crash. It pays in full for 2022, a slow decline, about which Spitznagel wrote that it was not much of a favourable year for the firm. The cartoon and the real thing collect in different years.

The last ingredient is luck. At the real frequency, 7 crash years in 98, an investor has about one chance in nine of seeing none in 30 years.

```figure
{
 "kind": "sim", "model": "hedge",
 "title": "Thirty years with the insurance, and without",
 "sub": "Crash frequency and returns as in 1928 to 2025. Each run draws new years.",
 "params": {
  "payoff": { "value": 10, "min": 0, "max": 30, "step": 1 },
  "crash": { "value": 7, "min": 0, "max": 20, "step": 1 },
  "spend": { "value": 3, "min": 0, "max": 10, "step": 0.5 },
  "rest": { "value": 14, "fixed": true }, "fall": { "value": 30, "fixed": true }, "years": { "value": 30, "fixed": true }
 },
 "presets": [["His example: $10 back", { "payoff": 10, "crash": 7, "spend": 3 }], ["$12 back", { "payoff": 12, "crash": 7, "spend": 3 }], ["$20 back", { "payoff": 20, "crash": 7, "spend": 3 }]],
 "say": "Raise the payout until the insured line grows faster. Then look at the typical worst fall: that is what the money buys.",
 "note": "A simulation. Every crash year loses 30% here, and crash years come at random; in history they came in clusters. The other 91 years are given one average return of 14%."
}
```

> [!evidence] How the 98 years were counted, and what would change the answer
> **Data.** Yearly returns of the S&P 500 with dividends, 1928 to 2025, from Aswath Damodaran of NYU. Script and data are kept with this note.
>
> **The payout needed**, in dollars back per dollar spent, by share of the portfolio: $10.4 at 1%, $11.1 at 2%, $12.0 at 3%, $13.9 at 5%. By trigger: if the insurance paid from a yearly loss of 10%, which happened in 12 years, $7.0 would do. At 20%, six years, $14.1.
>
> **The starting month.** With month-end prices and Shiller's dividends, insurance years starting in January to December need between $9.5 (September) and $13.6 (March). The middle value is $11.2. Six to nine of the 97 or 98 years are crash years.
>
> **His century.** With Shiller's yearly data for 1917 to 2016, this note finds nine crash years (his monthly average prices also make 1973 one) and a need of $9.4, in line with his "about an eightbagger", which is $9 back. For a profit of ten times he reports a lead of 1.01 points a year, averaged over five-year periods. This note finds 0.48 for the whole century.
>
> **Real holding periods.** Of the 69 periods of 30 calendar years since 1928, the insured account with $10 back ended ahead in 7, with $12 in 8, and with $15 in 24. The periods overlap, so these are not independent tests.
>
> **The limits.** This is a test of the example, and says nothing about the firm's trades. The real hedge can pay within a year, can be sold at a peak and can be refilled at other times. Seven events are few. Draw 98 years at random from these 98, two thousand times, and nine out of ten draws need between $6 and $39. The middle one needs $12.

## Bought by rule at real prices, the insurance cost three points a year

There is a public record of what plain puts would have cost. The options exchange Cboe publishes an index, called PPUT, that holds the S&P 500 and buys a put 5% below the market every month. It was launched in 2015 and calculated back to June 1986 from the option prices of those years ([Cboe](https://www.cboe.com/insights/posts/benchmark-indices-series-hedging-downside-exposure-with-pput-cll-and-cllz-indices)).

```figure
{
 "kind": "scatter",
 "title": "What each defence cost, and what it saved",
 "sub": "Growth a year against the worst fall, July 1986 to November 2026, dividends included. Up is richer, left is calmer.",
 "xName": "Worst fall, month-end, %", "yName": "Growth a year, %", "xUnit": "%", "yUnit": "%",
 "groups": ["S&P 500", "Puts every month", "Less in shares", "Trend filter"],
 "points": [[50.9, 11.05, 0, "S&P 500"], [38.9, 7.86, 1, "Puts every month"], [42.8, 9.61, 2, "80% shares"], [33.6, 8.09, 2, "60% shares"], [24.0, 8.82, 3, "Trend filter"]],
 "notes": [[50.9, 11.7, "plain index", "l"], [42.8, 10.25, "80% shares", "l"], [33.6, 7.15, "60% shares", "l"], [38.9, 7.05, "monthly puts"], [24.0, 9.6, "trend filter"]],
 "note": "Less in shares: the rest in Treasury bills, restored monthly. Trend filter: in the index when the last month-end close is above the average of ten month-ends, else in bills, with 0.5% a switch before 2001 and 0.1% after. No taxes, which would weigh on the filter most. Averages of six to twelve months give the filter 7.7% to 9.8%. Cboe's index before August 2015 is its own back-calculation. No fund fees anywhere.",
 "source": "Computed from Cboe (PPUT), Yahoo Finance, Robert Shiller and Federal Reserve data"
}
```

The index grew 11.0% a year. With the monthly puts it was 7.9%. $10,000 became about $690,000 without them and $213,000 with them. A portfolio with 60% in shares and the rest in Treasury bills grew 8.1% and had the smaller worst fall. Whoever wanted less risk got it cheaper by owning less. The same holds from 1988, from 1990 and from 2000. In the long rise since April 2009 it takes 80% in shares to beat the puts on both counts.

Researchers have found the same. At AQR, a fund manager that sells competing strategies, four authors tested such a put from 1985 to March 2020. It gained in all ten fast falls, and the years between cost more ([Ilmanen and others](https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Journal-of-Systematic-Investing-Vol-1-Issue-1--Tail-Risk-Hedging-AQR.pdf?sc_lang=en)). A study co-written by Campbell Harvey of Duke puts the loss from always holding one-month puts, struck at the market's own level, at 7.4% a year from 1985 to 2018 ([2019](https://people.duke.edu/~charvey/Research/Published_Papers/P140_The_best_of.pdf)).

Spitznagel would not be surprised. A naive copy of his idea would very likely fall short, he warned in 2017 ([Part Three](https://web.archive.org/web/20190511142119/https://www.universa.net/UniversaResearch_SafeHavenPart3_Tenbaggers.pdf)). His puts are much further from the market, and he sells in the storm instead of waiting for the last day. In January 2015 the firm did print a simple rule of its own: each month, buy puts 30% to 35% below the market with about three months to run. By its account this beat the index by roughly 7 points a year from 2004 to mid-2014, a period with the crash of 2008 inside ([archived paper](https://web.archive.org/web/20150906054951/http://www.universa.net:80/Universa_SpitznagelResearch_201501.pdf)).

So the public tests show that the easy version loses. They do not show that his does. None of these tests, on either side, is a look at the firm's own trades.

> [!evidence] The best evidence on his side, and why this note could not settle it
> **An outside test with real option prices.** Michael Edesess bought Cboe option data for 2006 to 2020 and tested a strategy meant to resemble Universa's, with 3.33% a year in very distant puts. From the firm's start in March 2008 to spring 2020 he got 11.0% a year, against the firm's 11.5% and 7.9% for the index. He noted that such options trade thinly. (Advisor Perspectives, 13 July 2020; the article could not be opened and is given here from search extracts.)
>
> **The rule of 2015, after 2015.** Testing it forward needs the real prices of puts a third below the market, which are not free. This note tried it with model prices. The result swung from ahead of the index to far behind it when the assumed price of the puts was changed a little. No verdict is drawn from that.
>
> **What insurance of this kind is said to cost a year:**
>
> ```figure
> {
>  "kind": "hbar", "title": "The price of protection, by who was asked", "sub": "Percent of the protected portfolio a year without a crash", "unit": "%", "dp": 1,
>  "rows": [["A risk consultant", 0.5, "$5m for each $1bn"], ["Universa, as heard at a presentation", 1.7], ["Aaron Brown's estimate", 2.6, "0.22% a month"], ["CalPERS, low end", 3], ["CalPERS, high end", 5]],
>  "note": "Different products and definitions, so this is a range of claims and not a ranking.",
>  "source": "Los Angeles Times, 9 April 2020; Bloomberg, 3 April 2023; Bloomberg Opinion, 29 May 2020; CalPERS transcript, 20 April 2020"
> }
> ```
>
> **A close cousin did better.** Cboe also runs an index that keeps the S&P 500 and spends up to 1% a month on options on the VIX, the market's fear gauge. From April 2006 to November 2026 it grew 9.5% a year, against 10.8% for the index and 9.2% for a portfolio with 80% in shares.
>
> **A fund anyone could buy.** The Cambria Tail Risk ETF, which holds Treasury bonds and buys puts on the index, lost 7.1% a year from May 2017 to November 2026, dividends included.

> [!more] What the critics said, and where they agree with him
> **AQR and Taleb, May 2020.** After AQR's papers Taleb wrote that a firm criticising this kind of insurance should have done better with its own. AQR's founder Cliff Asness replied that he was comparing unlike things. The exchange became personal ([Bloomberg, reprint](https://www.fa-mag.com/news/black-swan-author-spars-with-quant-legend-over-tail-risk-hedges-55887.html)). The report quotes nothing from Spitznagel.
>
> **Aaron Brown** has known Taleb for 35 years and worked for Asness for ten. He thinks that their published views overlap more than the insults suggest, and that one difference remains: AQR's data can be downloaded, Universa's cannot. Until it publishes, he regards the claim as unproven ([Bloomberg Opinion, reprint](https://uk.finance.yahoo.com/news/taleb-asness-black-swan-spat-131503756.html)).
>
> **What AQR's paper concedes.** Skilled managers may beat the simple rule and some have. Cash in a crash has a value of its own. A hedge may be worth holding even if its own expected return is slightly negative.
>
> **What Universa says about the trend followers.** Its own paper of November 2022 finds that adding trend-following funds to the S&P 500 from 2000 to 2022 changed the growth by almost nothing, and cost up to 2.5 points a year in the 2010s ([Universa](https://www.universa.net/UniversaResearch_CTAs_202211.pdf)). It concedes that they raised growth and reduced the falls in the 2000s.

## Puts did best in sudden falls, a trend filter in long ones

The averages hide something useful. Bear markets come in more than one kind, and each defence has its own. Nine falls are few, so read the next figure as a pattern and not as a law.

```figure
{
 "kind": "bar",
 "title": "How much of each fall was avoided",
 "sub": "Percentage points saved from peak to low, against the index. Each fall is named by the year it began.",
 "unit": "", "dp": 1,
 "x": ["1987", "1998", "2000", "2007", "2018", "2020", "2022", "2025", "2026"],
 "series": [{ "name": "Puts every month", "values": [12.7, 6.8, 10.4, 13.7, 5.1, 22.0, 2.8, 8.0, 0.9] }, { "name": "Trend filter", "values": [8.5, 0.0, 41.3, 51.6, -1.6, 21.0, 8.5, 10.2, 5.8] }],
 "note": "The falls, with dividends: 33%, 19%, 47% (to 2002), 55% (to 2009), 19%, 34%, 25%, 19%, and 12% from 6 October to 15 December 2026. Same rules as in the figure above, on daily closes.",
 "source": "Computed from Cboe, Yahoo Finance and Federal Reserve data"
}
```

In the two long declines after 2000 and 2007 the simple trend filter saved about four times as much as the puts. It was out of the market for most of the way down. In a long fall each new put starts from a lower market.

In the sudden falls of 1987, 1998 and 2018 the puts did better. The filter looks once a month, and a crash does not wait for it. In 2020 the two were level, partly by luck: the filter's month ended on 28 February. A version that looks at the 200-day average every evening sold on 27 February 2020 with the index already 12% down. In spring 2025 the filter was slightly ahead.

The price of the filter is paid in the good years. It grew 8.8% a year against 11.0%. Over the full periods none of the defences tried here beat the plain index. Each bought calm with growth, and they differ in how much.

> [!evidence] The same defences since 1928, with the trading costs of the time
> From November 1928 to November 2026 the index grew 10.0% a year and lost 83% at its worst. The trend filter grew 8.8% and lost 48%. Holding 80% in shares grew 8.9% and lost 75%. The filter is charged 1% for each switch before 1975, 0.5% to 2000 and 0.1% since; it switched 146 times and was invested 68% of the time. Without costs it would have grown 9.9%. Taxes on its sales are left out and would lower it.
>
> From 2000 on the filter was level with the index, 8.2% against 8.1%, with a worst fall of 22% against 51%. From 1950 to 1999 it trailed by 2.6 points a year. One index and one rule: the ten-month average was popular before this test, but it was also chosen because it had worked.
>
> Two smaller falls are not in the figure. In 1990 the puts saved 2.2 points and the filter 7.7. In 2011 it was 7.7 and 8.6.

## Since 2020 the firm claims a lead, and shows no yearly figures

No result of the firm for any full year since 2020 was found in public. There are hints.

In January 2023 Spitznagel wrote to clients that even 2022 "wasn't much of a favorable year", and that other years had more than made up for it. With 2% in the hedge, a portfolio would have grown 10.4% a year over five years ([Bloomberg in Fortune](https://fortune.com/2023/01/30/black-swan-investment-manager-mark-spitznagel-debt-time-bomb-great-depression/)). The S&P 500 with dividends made 9.4% from 2018 to 2022.

How much rests on single months can be worked out from the older figures. To March 2020 the example portfolio had grown 11.5% a year and the index 7.9%. That is 49% more money after twelve years. A third of the lead, measured in growth, came in the last month. Without it the gap was 2.2 points a year.

For April 2025, when tariffs shook the markets, one investor told Reuters that the firm had made about 100% on its capital. Spitznagel would not confirm it ([Hedgeweek](https://hedgeweek.com/news/black-swan-hedge-fund-universa-up-100-amid-april-volatility-says-allocator)). On a base of 2% that is two points of a portfolio. On a base like that of March 2020 it is a third of a point.

This autumn was the kind of fall that such a hedge is not built for. The S&P 500 lost 11.8% between its record on 6 October 2026 and 15 December, in ten weeks. By 24 December more than half of that was back. The monthly puts of PPUT saved less than one point. No figure from Universa for these months was found up to 26 December.

```figure
{
 "kind": "price",
 "title": "Autumn 2026: ten weeks down, then most of it back",
 "sub": "S&P 500, daily bars",
 "symbol": "^GSPC", "name": "S&P 500", "from": "2026-08-17", "to": "2026-12-24", "volume": false, "ma": ["sma50", "sma200"],
 "marks": [
  ["2026-10-06", "note", "Record close, {c}.", "c"],
  ["2026-11-05", "sell", "{chg} in a day."],
  ["2026-11-20", "sell", "{chg}, close {c}. The VIX ends at 35.9, its highest close of the autumn."],
  ["2026-12-15", "note", "The low close: {c}, {move:2026-10-06,2026-12-15} from the record.", "c"],
  ["2026-12-24", "note", "{c}. Still {size:2026-10-06,2026-12-24} below the record."]
 ],
 "note": "A 25% put bought at the record would have been struck at {=c@2026-10-06 * 0.75}. The index never came near it. The green line is the average of 200 days."
}
```

> [!more] He has warned of a historic crash since 2011. The index is six times higher
> | Date | What he said | S&P 500 then | On 24 December 2026 |
> |---|---|---|---|
> | 6 Oct 2011 | Could not be more bearish on shares ([Bloomberg Markets](https://www.investmentnews.com/black-swan-manager-returning-23-anticipating-bear-market-39390)) | 1,164.97 | 6.4 times |
> | 25 Sep 2013 | Losses could pass 40% ([Fortune](https://fortune.com/2013/09/25/waiting-for-the-next-stock-market-crash/)) | 1,692.77 | 4.4 times |
> | 8 Apr 2020 | The largest financial bubble ever (client letter) | 2,749.98 | 2.7 times |
> | 1 Apr 2025 | A last high, then a fall of about 80% ([Fortune](https://fortune.com/2025/04/01/black-swan-investor-mark-spitznagel-stock-market-outlook-euphoric-high-largest-bubble-bursting-crash/)) | 5,633.07 | +32% |
> | 24 Sep 2025 | Above 8,000 first, then a crash like 1929 ([Hedgeweek](https://hedgeweek.com/news/universa-flags-20-us-stock-surge-followed-by-historic-crash)) | 6,637.97 | High of 7,844.52 on 6 October 2026 |
>
> In fairness, he has been positive about the near term since 2022, and the rally he expected in 2025 largely came. He [repeated](https://dnyuz.com/2026/09/07/black-swan-investor-mark-spitznagel-says-the-crash-of-a-lifetime-is-coming-after-one-more-euphoric-rally/) the call in September 2026. The method does not need the forecasts. An investor who is always insured does not have to choose the day. The largest closing falls since 2011 were 34% in 2020 and 25% in 2022.

> [!evidence] Every return the firm is reported to have made, and who said so
> | Period | Reported | Measured on | Source |
> |---|---|---|---|
> | 2008 | about 115% | capital | one unnamed person ([Bloomberg Markets, 2011](https://www.investmentnews.com/black-swan-manager-returning-23-anticipating-bear-market-39390)) |
> | 2009 and 2010 | about −4% each | not stated | the same unnamed person |
> | January to August 2011 | +20% to +25% | not stated | Bloomberg Markets, 2011 |
> | August 2015 | about $1bn in a week | dollars | one unnamed person ([Wall Street Journal](https://www.wsj.com/articles/nassim-talebs-black-swan-fund-made-1-billion-this-week-1440793953)) |
> | 2008 to 2019 | 105.2% a year on average | invested capital | an audited statement shown to a magazine, not public ([Institutional Investor](https://www.institutionalinvestor.com/article/b1nhg4w9k5hjp0/Nassim-Taleb-and-Universa-Versus-the-World)) |
> | March 2020 | 3,612% | required capital | client letter, seen by [Yahoo Finance](https://finance.yahoo.com/news/universa-investments-march-performance-164113528.html) |
> | March 2008 to March 2020 | 11.5% a year, index 7.9% | example portfolio, 3.33% hedge | client letter, seen by Institutional Investor |
> | March 2008 to 2022 | 11.8% a year, index 9.6% | example portfolio, 2% hedge | client letter, seen by Bloomberg ([2023](https://www.bloomberg.com/news/articles/2023-04-03/black-swans-angry-hedge-funds-and-how-to-make-a-3-612-return)) |
> | April 2025 | about 100% | capital | one unnamed investor |
>
> The index figures in these letters are right: this note gets 7.9% and 9.6%. The hedge figures cannot be recomputed. Whether the 105.2% is a plain average or a compound rate is not stated.
>
> **Record grade: C.** The numbers are many and printed by good outlets, and all of them start with the firm or with unnamed people. No legal or regulatory action against him or the firm was found; the search was limited. On 21 May 2026 the firm gave notice of three new funds, each with nothing sold yet ([SEC filing](https://www.sec.gov/Archives/edgar/data/2136238/000093583626000296/0000935836-26-000296-index.htm)).

## What carries over is his measure: the growth of the whole account

**Day trading.** Everett Klipp, the corn trader who taught Spitznagel, closed a losing trade at once, one price step against him. The loss was known before the entry. That habit fits anyone who makes many trades. A position closed by the evening carries no overnight risk, so crash insurance has nothing to do there.

**Swing trading.** Overnight is where a [stop](def:stop) fails, because the market opens beyond it. How often that happens can be counted. In 8,534 nights since 1993 the oldest S&P 500 fund, SPY, opened at least 2% lower 84 times. On 22 of those evenings it had closed above its 200-day average, so the market gave no warning.

The seven nights that cost 5% or more all began below that average. Seven cases are few, and single shares gap far more often, on their own news. The hint is still worth testing. Holding less overnight in a market under its 200-day average costs no premium, though it will also miss some of the best mornings.

> [!test] Three checks for a trade log
> - **The worst months.** Compute the average monthly result and the compound one. Halve the worst month and compute again. If that helps the compound figure more than adding the same amount to the best month, limiting losses is where the growth is.
> - **The gap, counted in risk.** For every trade held overnight, note the opening gap against the position in multiples of the planned loss. If more than one night in a hundred costs over twice the plan, the gap is the real risk unit and the stop is not.
> - **The defence on trial.** Take any defence in use: a filter, a smaller size, a put. Rebuild the account without it over the whole record. Keep it if the account compounded faster with it, or if the smaller worst fall was worth the stated difference in growth.

**Investing.** For the long-term owner of an index fund, the choice is what to do about a fall of half. The records above rank the plain answers. Owning less was cheaper than buying simple puts. Doing nothing grew fastest, for those who could sit still through −51%, and in the 1930s −83%.

Spitznagel's answer is a third one: stay fully in shares and pay a specialist for the disaster. By his numbers it wins. By the arithmetic it can win, if each dollar comes back about twelvefold in the bad years. An individual cannot buy it from him, and cannot see the record that would show whether it does.

> [!more] The method as rules, and what is missing from them
> ```figure
> {
>  "kind": "compare", "title": "His rules, as far as they are public", "sub": "Stated by him or his firm unless marked",
>  "cols": [
>   { "title": "Putting it on", "items": ["Always in force. No signal and no forecast", "Puts on the S&P 500 far below the market. Reported lives run from a month to a year", "The premium is the whole risk", "2% to 3.33% of the portfolio set aside, the rest in shares", "The published simple version: each month, about three months to run, 30% to 35% below, as many as make a month of −20% break even"] },
>   { "title": "Running it", "items": ["Sell into the storm and keep some protection. No rule is given", "Restore the split every quarter, so that gains buy shares after a fall", "Roll before the last day (inferred)", "Judge by the growth of the whole portfolio, never by the hedge alone"] },
>   { "title": "Not public", "items": ["Which options, at what price", "When they are sold", "What is sold against them", "Any yearly return"] }
>  ]
> }
> ```
> **Method grades.** M1 for the simple version: independent tests exist and it cost money. M3 for the firm's printed rule of 2015: stated exactly, tested only by its author. M4 for what the firm really does: too little is public to test it.
>
> **What cannot be copied.** The prices an institution gets. The margin terms that let $5m cover $1bn. The clients: the method needs a buyer who goes on paying through ten calm years, and CalPERS, with a professional staff, stopped after two.

> [!more] Four things often said that the sources do not support
> - **"The fund made 3,612%."** That was one month, on the capital needed for the options.
> - **"He manages $21bn."** That is the value of the shares being protected.
> - **"He is a bear."** The hedge gains in a crash. The client who holds it stays 97% or 98% in shares.
> - **"The rules are secret, so nothing can be tested."** The firm has published both an example and a simple rule. The first is tested above.

> [!more] Sources, and what was not opened
> **New in this edition, primary.** CalPERS transcripts of [18 March](https://www.calpers.ca.gov/docs/board-agendas/202003/full/transcript-boa_a.pdf) and [20 April 2020](https://www.calpers.ca.gov/docs/board-agendas/202004/invest/transcript-ic_a.pdf). Universa papers from its website, most of them read in the Internet Archive: January 2015, the four parts of *Safe Haven Investing* (2017 and 2018), November 2022 and [August 2025](https://web.archive.org/web/20250815213635/https://www.universa.net/UniversaResearch_TotalPortfolioApproach_202508.pdf). The firm's letters to its clients are used only as far as the press reported them. The [methodology](https://www.cboe.com/insights/posts/benchmark-indices-series-hedging-downside-exposure-with-pput-cll-and-cllz-indices) of Cboe's PPUT index.
>
> **Kept from the first edition.** The [Form ADV](https://reports.adviserinfo.sec.gov/reports/ADV/146052/PDF/146052.pdf) of 31 March 2026; the publisher's samples of [The Dao of Capital](https://catalogimages.wiley.com/images/db/pdf/9781118347034.excerpt.pdf) and [Safe Haven](https://catalogimages.wiley.com/images/db/pdf/9781119401797.excerpt.pdf); the press reports linked in the text; the [Universa note](https://www.universa.net/UniversaResearch_SafeHaven_AmorFati.pdf) of January 2019.
>
> **Data.** Damodaran (yearly returns since 1928); Yahoo Finance (S&P 500 daily since 1927, with dividends since 1988, VIX, SPY); Cboe (PPUT and the VIX tail index); Shiller (dividends); Federal Reserve (bill rates). All to November or 24 December 2026.
>
> **Not opened.** The letters of 2020 and 2023 themselves; the later chapters of *Safe Haven*; the Wall Street Journal beyond its first paragraphs; Edesess's article; Brown's column of April 2023. The Bloomberg report of 8 April 2020 was read in a reprint for the first edition and could not be opened again. The yearly results that circulate for Empirica could not be traced to a source.
>
> Related: [Ed Thorp](/research/ed-thorp) on betting less than everything, [Karen Bruton](/research/karen-bruton) on the seller's side of the same options, [Michael Burry](/research/michael-burry) on paying for years before a payoff, and the [options primer](/research/options-primer).
