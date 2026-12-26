---
title: "Hedge fund primer: the short sale, the activist and the 64-cent fee"
date: 2026-11-24
updated: 2026-12-26
edition: 2
order: 11
tags: [research, primer, investor-styles, activist, short-selling]
series: investor-styles
short: Hedge fund primer
summary: A hedge fund may borrow, sell short and put most of its money into a few shares. This primer walks through one real short sale day by day, tests what the public short interest list told a trader on 330,000 cases, follows what activists do, and adds up what the investors kept.
hook: At $39 a short seller wrote that GameStop was going back to $20. A month later it stood at $40.59. In between it had closed at $347.51.
accent: "#8c2f4f"
accentDark: "#e790aa"
cover: hedge-fund-equity-primer-cover
coverAlt: GameStop's closing price in January and February 2021 as one line, from $17 to $347.51 and back. A thin green band under $39 shows all that a short seller could win from 19 January on, and the tall red area above it what the same short sale had lost on paper.
vault: Studies/30 Investor Styles/10 Primers/Hedge Funds, Activism and Short Selling — Primer
---

> [!short]
> - Someone who sold GameStop short at the close on 19 January 2021 could win at most $39.36 a share. Eight days later the loss was **$308 a share**. A month after the start the price was back at $40.59.
> - A short sale that goes wrong grows while the account shrinks. Sold for half of an account, it is **twice as large as all that is left** once the price has doubled. When the price has tripled, nothing is left.
> - The public list of the most shorted shares told a trader very little from 2021 to 2026. In 330,000 cases, there was no clear difference between heavily and lightly shorted shares over the next 20 sessions. Selling them all short blindly, with a stop, earned about nothing before borrowing fees.
> - Of every dollar that nearly 6,000 hedge funds earned above cash from 1995 to 2016, the managers kept **64 cents**.
> - The average fund gained a little from 2000 to 2002, when the index fund lost more than a third, and fell far less in 2008 and in 2022. From any start since 2003, and for any stretch of ten years or more, it trailed a plain mix of 60% shares and 40% bonds.
> - What carries over: before a short sale, write down what a jump past the stop would cost, and what waiting costs each month.

## On 19 January 2021 a short seller said GameStop would fall back to $20

A [short](def:short) sale runs backwards. The seller borrows shares, sells them, and owes the shares. If the price falls, buying them back costs less than the sale brought in. If it rises, it costs more.

GameStop, a chain of shops for video games, had almost doubled in a week. The research firm Citron wrote that Tuesday that people buying at this price were “suckers” and that the stock would be back at $20 fast ([TheStreet](https://www.thestreet.com/investing/gamestop-climbs-as-citron-says-stock-will-go-back-to-20)). It had sold the shares short itself, at around $40 by press accounts ([Reuters](https://whtc.com/2021/01/29/citron-to-stop-publishing-short-selling-research-says-left/)). Do the same: borrow 100 shares and sell them at that day's close.

```figure
{ "kind": "replay", "title": "One hundred shares of GameStop, sold short", "sub": "Daily bars, December 2020 to February 2021, prices as traded then. The future is hidden.",
 "symbol": "GME", "name": "GameStop", "interval": "1d", "from": "2020-12-14", "to": "2021-02-26", "start": "2021-01-15", "ma": [],
 "trade": { "side": "short", "entry": "c@2021-01-19", "stop": "c@2021-01-19 * 1.2" },
 "steps": [
  { "at": "2021-01-19", "act": "short", "say": "Borrow 100 shares, sell them at the close: {c}. **$3,936** comes in, and 100 shares are owed. If the price goes to zero, all of it is profit. More than that cannot be won." },
  { "at": "2021-01-22", "act": "note", "say": "Friday: {chg}, close {c}. The trade has lost $2,565. The argument against the company is the same as on Tuesday.", "ask": { "q": "The price is 65% above the sale. What now?", "options": ["Buy back and take the loss", "Wait, nothing has changed", "Sell more, the price is better"], "best": 0, "after": "On Monday the shares opened at {o@2021-01-25}, 49% above Friday's close. In between there was only the thin trading outside regular hours. Another 100 shares sold on Friday would have added a loss of $3,172 by that open." } },
  { "at": "2021-01-25", "act": "note", "say": "Monday: a high of {h}, a low of {l}, a close at {c}. All in one day." },
  { "at": "2021-01-27", "act": "note", "say": "Close {c}. The loss is **$30,815** on a sale of $3,936. Citron says it has bought back most of its shares in the $90s, a loss of 100%. The hedge fund Melvin Capital is out too." },
  { "at": "2021-01-28", "act": "note", "say": "During the day the price touches {h}. Several brokers stop their customers from opening new positions. Close {c}." },
  { "at": "2021-02-19", "act": "note", "say": "A month after the start: {c}. Whoever could still hold has lost $123.", "ask": { "q": "The price is back where the trade began. Is it over?", "options": ["Yes, now it goes to $20", "Nobody can know"], "best": 1, "after": "Three sessions later it more than doubled again, to {c@2021-02-24}." } },
  { "at": "2021-02-24", "act": "note", "say": "{chg} in a day. Counted in the shares of that time, GameStop has never closed under $39.12 since the call. By Christmas 2026 the $20 had not come." }
 ],
 "note": "The stop, 20% above the sale, is added for comparison. It would have ended the trade on 22 January at about −1R. Borrowing fees are left out.",
 "source": "Yahoo Finance; TheStreet, 19 January 2021; Newsweek, 27 January 2021; SEC staff report, October 2021" }
```

Citron covered in the $90s, with a loss of about 100% ([Newsweek](https://www.newsweek.com/gamestop-stock-update-price-surge-reddit-wallstreetbets-citron-melvin-capital-close-1565074)). Three weeks later the price was less than half of that. Being right for a day in February helped nobody who had been forced out in January.

Melvin Capital was a **hedge fund**: a private partnership for wealthy investors and institutions, which may do what ordinary funds mostly may not. It may borrow, sell short, and put much of its money into a few positions. It lost 53% in that month and closed the next year ([overview](https://en.wikipedia.org/wiki/Melvin_Capital)).

The famous story says that the short sellers' own buying drove the price. The regulator's staff looked at the orders and disagreed. Buying by short sellers was a small part of all buying. It was “positive sentiment, not the buying-to-cover”, that kept the price up for weeks ([SEC staff report](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf)). Six academics and practitioners answered that the staff's method missed part of the short sellers' buying. How much, they could not say without the regulator's data ([Columbia Law School blog](https://clsbluesky.law.columbia.edu/2022/02/22/an-academic-critique-of-the-secs-gamestop-report/)).

> [!more] How more shares can be sold short than exist, and a squeeze that was real: Volkswagen, 2008
> **Short interest** is the number of shares sold short and not yet bought back. In GameStop it reached 122.97% of the float, the shares free to trade (SEC staff report). A borrowed share is sold, its new owner's broker lends it again, and each loan counts.
>
> A **short squeeze** is a rise that forces short sellers to buy, which lifts the price and forces more of them. Volkswagen is the textbook case. On Sunday, 26 October 2008, Porsche disclosed that it held 42.6% of the ordinary shares and options on another 31.5%. The state of Lower Saxony held 20.3%. At most 5.6% were left to buy, and about 12.8% had been sold short. The price went from €211 on Friday to more than €1,005 on Tuesday. The losses are estimated at more than €20bn ([Allen, Haas, Nowak and Tengulov](https://feeds.usi.ch/documents/attachment/2670/market-efficiency-and-limits-to-arbitrage.pdf)).
>
> The case is told here and not replayed, because the free daily prices for those days are wrong: they miss the peak.

## A short that goes wrong grows while the account shrinks

A buyer whose share falls owns a smaller and smaller problem. A short seller whose share rises owns a bigger one, with less money behind it.

```figure
{ "kind": "custom", "module": "hedge-fund-equity-primer-box", "title": "The same sum, bought and sold short", "sub": "An account of $10,000. The outline is what is left of the account, the filled box is the position now, the dotted one the position at the start.",
 "height": 640,
 "alt": "Two pictures side by side for a price that doubles, with half of the account in the position. The buyer has gained $5,000 and the position is 67% of the account. The short seller has lost $5,000, the position is now twice as large as all that is left, and at 131% the broker would ask for money.",
 "data": {},
 "table": { "head": ["Price moves by", "Bought: result, position as share of the account", "Sold short: result, position as share of the account"], "rows": [["−50%", "−$2,500, 33%", "+$2,500, 20%"], ["+25%", "+$1,250, 56%", "−$1,250, 71%"], ["+100%", "+$5,000, 67%", "−$5,000, 200%"], ["+276%", "+$13,800, 79%", "−$13,800, account gone, $3,800 owed"]] },
 "note": "Arithmetic, without fees. Table: position of $5,000 at the start. GameStop rose 276% from the close of 19 January 2021 to that of 26 January. Margin call: when the account falls below 30% of the value of the shares sold short. Many brokers ask earlier.",
 "source": "FINRA Rule 4210 for the margin levels", "sourceUrl": "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210" }
```

A [margin](def:margin) call is the broker's demand for more money. If it does not come, the broker buys the shares back at whatever they cost at that moment.

A share that falls 90% has made the short seller 90% of the sale. A share that rises 90% has cost the same sum and is still there, almost twice the size, ready for the next day.

> [!evidence] The steps, the fees and the rules a short seller meets in the United States
> 1. **Locate.** Before the sale the broker needs reasonable grounds to believe that the shares can be borrowed ([SEC, Regulation SHO](https://www.sec.gov/investor/pubs/regsho.htm)).
> 2. **Deposit.** The account must hold 150% of the sale at the start: the proceeds and half as much again ([Regulation T](https://www.law.cornell.edu/cfr/text/12/220.12)). With only that minimum, the margin call comes after a rise of 15.4%. For shares under $5 the later minimum is $2.50 a share or the full market value, whichever is more, so cheap shares tie up much more ([FINRA Rule 4210](https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210)).
> 3. **Pay.** A borrowing fee runs every day, and a dividend is owed to the lender.
> 4. **Return.** The lender may ask for the shares back at any time. If no other lender is found, the seller has to buy.
>
> **After a fall of 10%.** Once a share is down 10% from the last close, short sales are allowed only above the best bid, for the rest of that day and all of the next ([SEC, 2010](https://www.sec.gov/news/press/2010/2010-26.htm)). The order then waits for buyers to come up to it.
>
> **Who must report.** Brokers report short interest twice a month. A rule of 2023 would have made large managers report their short positions each month, and another would have made loans of shares public. A court sent both back in 2025. On 11 December 2026 the SEC proposed lighter versions ([release](https://mondovisione.com/media-and-resources/news/sec-proposes-amendments-to-reduce-burdens-and-streamline-reporting-of-securities-20261212/)). Comments are open until 16 February 2027 ([Federal Register](https://www.federalregister.gov/documents/2026/12/16/2026-25606/reporting-of-securities-loans)).

## Short sellers are well informed, and a fund of nothing but shorts lost 93%

Studies agree that short sellers know something. On the New York Stock Exchange from 2000 to 2004, shares with heavy short selling trailed those with little by 1.16% over the next 20 sessions ([Boehmer, Jones and Zhang](https://ideas.repec.org/a/bla/jfinan/v63y2008i2p491-527.html)). That was measured on the exchange's own record of orders, not on a public list. Even private investors looked good: a portfolio that copied their weekly short sales earned 9% a year after adjusting for risk, in data from 2003 to 2007 ([Kelley and Tetlock](https://business.columbia.edu/sites/default/files-efs/pubfiles/6123/Kelley_Tetlock_Retail_Short_Selling.pdf)).

Knowing something and earning something are two matters. One US fund has done nothing but pick shares to sell short since January 2011, in public, with daily prices.

```figure
{ "kind": "line", "title": "Sixteen years of picking shares to sell short", "sub": "What $10,000 became from the end of January 2011 to the end of November 2026, log scale",
 "unit": "$", "log": true,
 "x": ["Jan 2011", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "Nov 2026"], "xName": "Year end",
 "series": [
  { "name": "S&P 500 index fund", "values": [10000,9961,11537,15249,17310,17523,19596,23841,22757,29887,35326,45403,37120,46814,58444,68797,74482] },
  { "name": "Fund that shorts the whole S&P 500", "values": [10000,9437,7947,5892,5086,4874,4267,3526,3700,2882,2159,1636,1947,1659,1434,1271,1223] },
  { "name": "Fund that picks its shorts", "values": [10000,9984,7306,5092,4561,4294,3691,3128,3364,2144,1212,986,1150,840,772,784,723] }
 ],
 "note": "After all fund costs, dividends included. The picker is the AdvisorShares fund with the ticker HDGE, now called Active Bear; its yearly expenses are 3.41%, which includes what its short sales cost to hold. The index short is the ProShares fund SH, which aims at the opposite of each day's move, so its result over years depends on the path.",
 "source": "Computed from Yahoo Finance month-end prices; expenses from AdvisorShares", "sourceUrl": "https://advisorshares.com/etfs/hdge/" }
```

It lost 15.3% a year, and simply shorting the index lost 12.4%. This was one fund, in a period when shares rose 13.5% a year. Such a fund is meant to be held beside others, as a hedge. Even so, choosing the bad companies did not make up for a rising market and the costs.

Costs explain a good part of this. Across 162 published trading rules, in data from 2006 to 2020, the short side earned the profits, and borrowing fees took them. The average fell from 0.14% a month to −0.01% ([Muravyev, Pearson and Pollet, 2025](https://onlinelibrary.wiley.com/doi/10.1111/jofi.13501)). What short sellers know is largely in the fee already.

> [!evidence] What the studies measured, and what became of three famous short sellers
> - **1976 to 2002:** the 1% of shares with the highest short interest trailed by 0.53% a month when every share counts the same, and by 0.05% when large companies count more ([Asquith, Pathak and Ritter](https://www.nber.org/papers/w10434)). The effect lived in small companies.
> - **Published accusations:** targets of 17 short sellers who published reports from 2006 to 2011 fell 21.9% against the market in three months and 56.8% in twelve ([Ljungqvist and Qian](https://www.nber.org/papers/w19834)).
> - **Fees:** around 2000, 91% of lent shares cost about 0.17% a year to borrow, and the other 9% cost 4.3% on average ([D'Avolio](https://www.aqr.com/insights/research/journal-article/the-market-for-borrowing-stock)).
> - **Exits:** in detailed records of long/short funds, purchases were kept 126 sessions and short sales 77. The funds were good at opening trades and closed them too early, which cost about a third of the possible profit ([Federal Reserve working paper, 2021](https://www.federalreserve.gov/econres/feds/files/2021022pap.pdf)).
>
> | Short seller | What happened |
> |---|---|
> | Jim Chanos, founded his firm in 1985 | Closed his funds in November 2023. Assets had fallen from about $8bn in 2008 to under $200m ([Hedgeweek](https://hedgeweek.com/news/short-seller-chanos-to-close-hedge-funds-after-almost-40-years)). |
> | Hindenburg Research, founded in 2017 | Its report of January 2023 on the Adani group was followed by a fall of about $150bn in market value. The group denied the accusations, and in September 2025 India's market regulator dismissed those it had examined ([Al Jazeera](https://www.aljazeera.com/economy/2025/9/18/indian-regulators-dismiss-stock-manipulation-allegations-on-adani-group)). The firm announced its end on 15 January 2025 ([overview](https://en.wikipedia.org/wiki/Hindenburg_Research)). |
> | Andrew Left, founder of Citron | Charged in July 2024. On 1 June 2026 a jury convicted him of one count of a securities fraud scheme and 12 counts of securities fraud, and acquitted him of four ([Fortune](https://fortune.com/2026/06/03/andrew-left-citron-research-securities-fraud-conviction/)). The case was about trading against his own published calls. He said he would appeal. Sentencing was moved to 1 December 2026 ([Department of Justice](https://justice.gov/criminal/criminal-vns/case/united-states-v-andrew-left), page of 25 September 2026). On 26 December 2026 no report of a sentence could be found. |

## The list of most shorted shares said little about the next month

Twice a month [FINRA](https://www.finra.org/investors/insights/short-interest), the brokers' regulator, publishes the short interest of every US share, free. Traders read it as a map of trouble, and divide it by the average daily volume. The result is called **days to cover**: how many days of normal trading the short sellers would need to buy everything back.

What did it tell them? For this note all 130 lists from June 2021 to October 2026 were matched with prices, including those of companies that later disappeared. Each case begins nine sessions after the date of the list, when it has been public for two days, and lasts 20 sessions.

```figure
{ "kind": "custom", "module": "hedge-fund-equity-primer-crowd", "title": "After a long list of short sellers, and after a short one", "sub": "Change in the price over the next 20 sessions, 330,038 cases in US shares above $5 with at least $5m of trading a day",
 "height": 600,
 "alt": "Histograms of 20-session returns for four groups of shares by days to cover. All four look nearly alike. In the group with ten days or more the middle share lost 0.7%, 2.7% of the cases rose 30% or more, and the average short trade made 0.01 times its risk, give or take 0.10.",
 "data": {"groups":[{"name":"Under 2","n":57442,"bins":[98,22,40,57,72,101,157,255,374,608,864,1368,2245,4117,7422,10977,12110,7382,3986,1977,1131,647,423,276,191,114,83,61,44,39,26,32,143],"med":0,"mean":-0.26,"up":2.49,"down":3.11,"r":-0.014,"re":0.08,"bad":0.87},{"name":"2 to 5","n":163159,"bins":[9,10,16,34,43,94,167,296,572,977,1752,3196,6147,11985,22490,33440,33944,22156,11773,5987,3231,1814,971,645,402,273,214,111,81,80,45,30,174],"med":0,"mean":0.3,"up":1.85,"down":1.36,"r":-0.028,"re":0.08,"bad":0.89},{"name":"5 to 10","n":84556,"bins":[26,6,20,42,43,68,90,220,390,736,1177,2097,3726,6907,11637,16046,16008,10682,6172,3372,1944,1098,667,419,279,193,122,80,55,55,33,26,120],"med":-0.3,"mean":0.03,"up":2.42,"down":1.94,"r":-0.005,"re":0.09,"bad":1.13},{"name":"10 or more","n":24881,"bins":[12,6,7,9,15,32,38,85,121,214,396,740,1259,2191,3528,4468,4497,2870,1710,1034,600,384,228,134,71,69,37,24,17,25,17,10,33],"med":-0.7,"mean":-0.19,"up":2.67,"down":2.17,"r":0.014,"re":0.1,"bad":1.22}]},
 "table": {"head":["Days to cover","Middle share","Rose 30% or more","Fell 30% or more","Average short trade"],"rows":[["Under 2","0.0%","2.5%","3.1%","−0.01R ± 0.08"],["2 to 5","0.0%","1.9%","1.4%","−0.03R ± 0.08"],["5 to 10","−0.3%","2.4%","1.9%","−0.01R ± 0.09"],["10 or more","−0.7%","2.7%","2.2%","+0.01R ± 0.10"]]},
 "note": "The short trade: sold at the close, stop 10% above, otherwise bought back after 20 sessions. R is the amount risked. A price that jumps past the stop is filled at the open. Every trade is held overnight. No borrowing fees, dividends or costs, which would lower every short result. Neighbouring periods overlap; the ranges allow for that.",
 "source": "Computed from FINRA short interest files and Alpaca daily prices", "sourceUrl": "https://www.finra.org/finra-data/browse-catalog/equity-short-interest/files" }
```

Go through the four groups and the picture hardly moves. The most crowded shares did 0.1 points better than the least crowded over 20 sessions, give or take 0.9. In the first half of the period they did worse, in the second better, both within chance. No group of short trades made or lost a clear amount before fees.

This is a blind rule. It sells everything at the close, without a look at the chart or the news, and holds for up to 20 sessions. So it says **nothing about a short sale opened and closed on the same day**. For a short that is held, the borrowing fee comes on top, and so does the risk that the lender wants the shares back.

An older study found a gap of 1.2 points a month in favour of selling the shares with the most days to cover ([Hong and others, 2015](https://www.nber.org/papers/w21166)). It used earlier data and grouped the shares in another way. A gap that large lies just outside the range found here for the whole period, but it would still fit the first half. And a gap of half a point a month, worth having over a year, is too small for this test to see.

The feared big jumps were no more common either. Of the shares with ten days or more to cover, 2.7% stood at least 30% higher after 20 sessions. Of those with less than two days it was 2.5%.

One difference between buying and selling short did show, and it sits in the worst cases. A 10% stop was jumped badly about equally often on both sides, in 1.0% of short trades and 0.9% of purchases. The worst purchase lost 9R. The worst short sale lost **24.5R**: TOP Financial, a small broker from Hong Kong, sold at $20 on 27 April 2023, opened at $69 the next morning. The six shares that follow it on the list of worst shorts all belong to drug companies.

So the list is worth a look for one reason: size. It names shares that many people may have to buy, and it does not say when, or whether.

> [!evidence] How the test was built, and what changes when the rules change
> **Rules, written before the first run.** Common shares and receipts for foreign shares on US exchanges, at $5 or more on the day of the sale, and with at least $5m of average daily trading at the price on the date of the list. Four groups by days to cover: under 2, 2 to 5, 5 to 10, 10 and more. FINRA publishes on the seventh business day after the date of the list. The test waits nine.
>
> **Prices.** Closing prices of the whole market, companies since delisted included. After a takeover or a delisting the case ends at the last price, which happened 1,349 times; what a share did afterwards outside the exchanges is not counted. Splits were taken from FINRA's own flag and from jumps that match both a split ratio and the change in the number of shares short; five break-ups of companies end the case the day before. Two mistakes were found and corrected. A first run counted finished takeovers as losses. A later one let in a few very small shares just after a reverse split, and one of them supplied a false record loss of 48R.
>
> | Days to cover | Cases | Average change | Short trade, stop 10% |
> |---|---|---|---|
> | Under 2 | 57,442 | −0.26% ± 1.16 | −0.01R ± 0.08 |
> | 2 to 5 | 163,159 | +0.30% ± 1.06 | −0.03R ± 0.08 |
> | 5 to 10 | 84,556 | +0.03% ± 1.21 | −0.01R ± 0.09 |
> | 10 or more | 24,881 | −0.19% ± 1.33 | +0.01R ± 0.10 |
>
> The ± is two standard errors, taken over the 130 lists.
>
> **Other settings.** Starting on the seventh session gives a gap of 0.14 points, give or take 0.85, between the most and the least crowded. Holding ten sessions gives −0.15, give or take 0.51. Using only every second list, so that the periods hardly overlap, gives 0.06, give or take 0.89. Only shares with $50m of trading a day: −0.29, give or take 0.91. A stop of 5% leaves the four groups between −0.06R and −0.01R, a stop of 20% between −0.02R and +0.01R, all within chance of zero.
>
> **Limits.** Five and a half years are one market. Days to cover is only one of the yardsticks: the share of the float needs a count that the free file does not hold. Borrowing fees are not in the file, and they are highest where the short sellers are most convinced.

## Being early costs money every month, and some bets fix the bill in advance

A short sale has an open bill. Two other instruments bet on a fall with a closed one.

A [put](def:put) option gives the right to sell at a fixed price until a fixed day. Its buyer pays a [premium](def:premium) and can lose no more than that. A real one, from the morning of 24 November 2026: the largest S&P 500 fund cost $718.73. The right to sell it at $650 until 19 March 2027 cost $14.68 a share ([quote](https://optioncharts.io/options/SPY/option-chain?option_type=put&expiration_dates=2027-03-19:m&view=list&strike_range=all)). The fund must fall 11.6% by that day before the buyer sees a cent of profit. A fall of 9% loses everything, just like no fall at all.

A [credit default swap](def:cds) is insurance on a bond. The buyer pays every year, and collects if the borrower fails. A position that costs money while it is held has **negative carry**, and that is the price of being early in a form that can be planned. [Michael Burry](/research/michael-burry) paid it for two years before his bet on American mortgages came in, while his investors asked for their money back.

His investors were the second problem. In 1997 two economists described the trap. Those who correct a wrong price mostly use other people's money. When the price gets more wrong, the fund shows a loss, the owners of the money leave, and the bet is closed when it is most attractive ([Shleifer and Vishny](https://ideas.repec.org/a/bla/jfinan/v52y1997i1p35-55.html)).

Puts also explain a kind of headline that returns every quarter. Large managers must list their US shares on a public form, the **13F**. A put is entered there at the value of the shares it covers.

```figure
{ "kind": "hbar", "title": "One bet, two numbers", "sub": "20,000 contracts of the put above, in millions of dollars",
 "unit": "$m", "highlight": ["Paid for it, and all that can be lost"],
 "rows": [["Value shown on Form 13F", 1437, "2 million shares × $718.73"], ["Paid for it, and all that can be lost", 29.4, "2 million × $14.68"]],
 "note": "An invented position at real prices. The form shows 49 times the money at risk.",
 "source": "Computed from quotes of 24 November 2026; valuation rule from the instructions to Form 13F", "sourceUrl": "https://www.sec.gov/files/form13f.pdf" }
```

> [!more] A bond insured for three years: the arithmetic of waiting
> An invented fund with $500m insures bonds worth $1,000m at 2% a year. That costs $20m a year, or 4% of the fund.
>
> - After three years without a failure it has paid $60m and is down 12% from this position alone.
> - If the bonds then fail and are worth 40 cents on the dollar, the insurance pays $600m, more than the whole fund.
> - If the market only grows afraid, the price of insurance rises and the contract can be sold at a profit.
>
> In year three its investors cannot tell whether the manager is early or wrong.

> [!evidence] What a 13F leaves out, and whether copying it pays
> It is due 45 days after the end of a quarter from managers with $100m or more in listed US securities ([SEC](https://www.sec.gov/rules-regulations/staff-guidance/division-investment-management-frequently-asked-questions/frequently-asked-questions-about-form-13f)). It holds no short sales, no shares listed only abroad, no cash, no ordinary bonds, no swaps and no options that the manager has sold. The put in the headline may protect shares worth far more.
>
> **Copying.** Holdings that funds were allowed to keep secret for a while did better than the market for up to a year ([Agarwal and others, 2013](https://business.columbia.edu/sites/default/files-efs/pubfiles/6037/Hedge_fund_skill.pdf)). The public list is what remains. Two US funds that copy such lists returned 14.7% and 11.3% a year from November 2016 to November 2026, a plain S&P 500 fund 14.9% ([totalrealreturns.com](https://totalrealreturns.com/n/SPY,VBINX,GVIP,GURU)).

> [!evidence] How often crash calls come true
> CXO Advisory graded 6,582 public forecasts of the US stock market by 68 commentators, collected from 2005 to 2012. The average forecaster was right 47.4% of the time ([CXO Advisory](https://www.cxoadvisory.com/gurus/)). A newer tally, from 2022 to 20 November 2026, has 1,206 forecasts and 41% right; saying “higher” every time would have scored 62%. These are one firm's grades by its own rules. The safer point is structural: shares rise in most periods, so a permanent pessimist is usually wrong and is remembered for the one crash.
>
> **Buying what the crowd has left** has better evidence, over years. Shares that had fallen most in three years beat the market over the next three in New York prices up to the 1980s ([De Bondt and Thaler](https://ideas.repec.org/a/bla/jfinan/v40y1985i3p793-805.html)), and shares cheap against their earnings beat dear ones ([Lakonishok, Shleifer and Vishny](https://www.nber.org/papers/w4360)). Over months the opposite has held: winners went on winning (see the [quant primer](/research/quant-primer)).

## Activists earned most for shareholders where the company was sold

The other famous kind of hedge fund buys and then makes noise. An **activist** takes a few percent of a company and presses it to change: new directors, a new chief executive, a **spin-off** (a division made into a company of its own), a sale. [Bill Ackman](/research/bill-ackman) became known this way.

```figure
{ "kind": "flow", "title": "A campaign, step by step",
 "steps": [
  ["Buy quietly", "Shares, options and swaps, up to a few percent of the company."],
  ["Cross 5% and say so", "A form called Schedule 13D is due within five business days. Until February 2024 it was ten."],
  ["Publish the case", "A letter or a long presentation: what is wrong, and what the shares could be worth."],
  ["Bargain", "Most stop here. The company offers a board seat or two, the activist promises peace."],
  ["Or fight", "Both sides ask the shareholders to vote. Since 2022 all candidates stand on one ballot."],
  ["Leave", "After the change, the sale, or a defeat."]
 ],
 "source": "SEC, 10 October 2023 (deadline) and 17 November 2021 (ballot)", "sourceUrl": "https://www.sec.gov/newsroom/press-releases/2023-219" }
```

On average the shares of a target rose about 7% more than the market around that filing, in a study of 2001 to 2006, and did not give it back in the following year ([Brav, Jiang, Partnoy and Thomas](https://ideas.repec.org/a/bla/jfinan/v63y2008i4p1729-1775.html)). An outsider who buys after the announcement gets less than the whole.

Where does the gain come from? Two researchers split the targets of 1993 to 2006 by what happened next. Where the company was later bought by somebody, returns were high. Where it stayed independent, they could not be told from zero ([Greenwood and Schor](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1003792)). Much of what activists are paid for is finding a buyer.

A third study adds that the long-run gains came from the smallest fifth of the targets, worth $22m on average. Counted by size, they vanish ([deHaan, Larcker and McClure](https://www.gsb.stanford.edu/faculty-research/publications/long-term-economic-consequences-hedge-fund-activist-interventions)). It found no lasting harm to the companies either.

> [!evidence] The dispute, the vote counts and the campaigns of 2026
> **For activists:** five years after about 2,000 campaigns from 1994 to 2007 there was no sign that the first gain had been bought with later harm ([Bebchuk, Brav and Jiang](https://www.nber.org/papers/w21227)). **Against:** the law professors John Coffee and Darius Palia argued that the long-run evidence is weak and that loose groups of activists push companies toward debt and away from investment ([Coffee and Palia, 2016](https://nowpublishers.com/article/Details/ACG-003); their summary only was read).
>
> **Votes.** In 76 contested US elections from 2018 to August 2025 activists won at least one seat in 39% of cases under separate ballots and 48% under the common one ([Sidley Austin](https://corpgov.law.harvard.edu/2025/09/09/how-three-years-of-the-secs-universal-proxy-card-have-changed-proxy-contests/)).
>
> **Counts.** Barclays counted 255 campaigns worldwide in 2025, a record, at companies worth more than $500m ([review of 2025](https://pcg.law.harvard.edu/wp-content/uploads/2026/01/Barclays-2025-Review-of-Shareholder-Activism_vF.pdf)). By the end of September 2026 it was 179, 7% fewer than a year earlier, and 58% of the demands in the third quarter were about mergers and sales ([review of the third quarter](https://corpgov.law.harvard.edu/2026/10/10/q3-2026-review-of-shareholder-activism/)).
>
> **Defences.** A **poison pill** lets everybody else buy new shares cheaply once one holder passes a set level, often 20% ([overview](https://en.wikipedia.org/wiki/Shareholder_rights_plan)). With a **staggered board** only a third of the directors stand for election each year.
>
> **Other forms.** Holders above 5% who want no influence file the shorter Schedule 13G. Purchases above $133.9m (2026) can need an antitrust filing first ([FTC](https://www.ftc.gov/enforcement/premerger-notification-program/current-thresholds)).

## Ten shares are enough to escape ruin, if none grows into the fund

Both kinds of fund hold few positions. How few is too few was tested on 504 real shares in the [note on Bill Ackman](/research/bill-ackman). With ten chosen at random and left alone for eleven years, 3% of portfolios ended with less than half of the index's money. With one share it was 36%. The odds of beating the index stayed near one in four, whether with one share or fifty.

Equal positions do not stay equal. The Sequoia Fund, a respected US mutual fund, let the drug maker Valeant rise to more than 30% of its assets. From August 2015 to March 2016 Valeant fell 87% and the fund 22% ([Fortune](https://fortune.com/2016/07/13/valeant-sequoia-fund/), [overview](https://en.wikipedia.org/wiki/Sequoia_Fund)). A position can become too large without a single purchase.

> [!evidence] For and against few positions
> - **For:** each US fund manager's strongest bet beat the market by 2.8 to 4.5 points a year, and most of their other holdings did not ([Antón, Cohen and Polk](https://personal.lse.ac.uk/polk/research/bestideas.pdf)). Warren Buffett wrote that someone able to judge businesses needs five to ten of them, and everybody else an index fund ([letter for 1993](https://www.berkshirehathaway.com/letters/1993.html)).
> - **Against:** since 1926 the best 4% of US companies made the whole gain of the market over Treasury bills ([Bessembinder](https://ideas.repec.org/a/eee/jfinec/v129y2018i3p440-457.html)). US mutual funds with few holdings did no better before costs and worse after them ([Sapp and Yan](https://ideas.repec.org/a/bla/finrev/v43y2008i1p27-49.html)). Funds concentrated in a few industries did better from 1984 to 1999 ([Kacperczyk, Sialm and Zheng](https://ideas.repec.org/a/bla/jfinan/v60y2005i4p1983-2011.html)).
> - **How the swings shrink:** in a study of 3,290 US shares, one share moved by about 49% in a typical year, ten by 24%, thirty by 21%, and all of them by 19% ([Elton and Gruber, 1977](https://en.wikipedia.org/wiki/Diversification_(finance))).

> [!more] Four funds that had no time left: Archegos, Melvin, Tiger Global, Sequoia
> - **Archegos, March 2021.** The firm that managed Bill Hwang's fortune held a few huge positions through **total return swaps**: a bank owns the shares and passes on gains and losses. No bank saw the positions at the others. On 26 March it could not meet its margin calls. The banks lost about $10bn, Credit Suisse alone $5.5bn. Hwang was convicted of fraud and in November 2024 sentenced to 18 years. In January 2026 he was free on bail during his appeal and had asked for a pardon ([Bloomberg](https://www.bloomberg.com/news/articles/2026-01-21/bill-hwang-seeks-pardon-for-fraud-that-cost-banks-10-billion), [overview](https://en.wikipedia.org/wiki/Archegos_Capital_Management)).
> - **Melvin Capital, January 2021.** Took $2.75bn from two other firms after the GameStop loss, ended the year 39% down and announced its end on 18 May 2022.
> - **Tiger Global, 2022.** Concentrated in fast-growing technology shares, down 52% by the end of May ([overview](https://en.wikipedia.org/wiki/Tiger_Global_Management)).
> - **Sequoia Fund, 2015 to 2016.** Two of five independent directors resigned and the long-time manager retired. Without Valeant the fund would have gained 2.3% in the first half of 2016. With it the result was −13.2%.
>
> Each was one position, or one crowded group, large enough to decide everything.

## “Two and twenty” turned into 64 cents of every dollar

The classic fee is 2% of the money each year and 20% of the profit. The average is lower now, 1.33% and 15.83% at the end of 2025 ([HFR, reported by The Full FX](https://thefullfx.com/hedge-fund-launches-highest-in-four-years-hfr/)). Small numbers, taken every year from a sum that would otherwise have grown.

```figure
{ "kind": "sim", "model": "fees", "title": "Who owns the pile after thirty years?", "sub": "$10,000 at the same return every year before fees, split between the investor and the manager",
 "params": { "gross": { "value": 10, "min": 2, "max": 20, "step": 0.5 }, "mgmt": { "value": 2, "min": 0, "max": 3, "step": 0.01 }, "perf": { "value": 20, "min": 0, "max": 30, "step": 1 }, "years": { "value": 30, "min": 5, "max": 40, "step": 1 } },
 "presets": [["2 and 20", { "mgmt": 2, "perf": 20 }], ["Today's average", { "mgmt": 1.33, "perf": 16 }], ["Index fund", { "mgmt": 0.05, "perf": 0 }]],
 "say": "Start with 2 and 20, then tap the index fund.",
 "note": "A simulation with a steady return, the kindest case for the investor. The manager's pile holds the fees and what they would have earned." }
```

At 10% a year before fees, 2 and 20 leaves the investor $61,500 after 30 years. An index fund at 0.05% leaves $172,000. The fund would have to be better by almost five points every year just to draw level.

Real returns are not steady, and that is where the 20% becomes much more. The manager takes a share of each good year and gives nothing back after a bad one. Three researchers added it up for nearly 6,000 funds from 1995 to 2016. The profit share came to about 50% of what was earned above cash. With the yearly fee, managers kept 64 cents of each dollar and investors 36 ([Ben-David, Birru and Rossi](https://corpgov.law.harvard.edu/2020/08/31/the-performance-of-hedge-fund-performance-fees)).

A rule called the **high-water mark** is supposed to prevent this. The manager earns the profit share only on gains above the old peak. It works as long as everybody stays. Investors leave after losses, funds close, and with them goes the claim to free gains on the way back up.

> [!evidence] A good year, a bad year: how a gain becomes a loss
> - Year 1: $100 grows 30% to $130. The fees are $2.00 and 20% of $28.00, which is $5.60. The investor has $122.40, the new high-water mark.
> - Year 2: a fall of 20% leaves $97.92. The 2% on $122.40 takes $2.45. The investor has $95.47.
>
> Before fees the two years made 4%. After fees the investor lost 4.5%. The fund must gain 28.2% before the next profit share is due.

> [!more] What a hedge fund is: the partnership, the locked door and the fund nobody can leave
> **The form.** Usually a **limited partnership**. The **general partner**, the manager, decides. The **limited partners** put in the money and can lose only that. A US investor generally needs an income above $200,000 or $1m besides the home ([SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors)). In return the fund escapes the limits of a mutual fund, which may borrow only up to a third of its assets ([Investment Company Act](https://www.law.cornell.edu/uscode/text/15/80a-18)).
>
> **The hedge.** Alfred Winslow Jones started the first one in 1949. He bought shares he liked, sold short shares he disliked, and kept 20% of the profit. **Gross exposure** is purchases plus short sales, **net exposure** purchases minus short sales. A fund with $100 that owns $130 and is short $70 has 200% gross and 60% net. If everything falls 10%, it loses 6%.
>
> **The door.** A fund with eight large positions cannot sell them overnight. So it sets a **lock-up**, often a year or more without withdrawals; notice periods; a **gate**, which caps how much may leave at one date; and at worst a stop to all withdrawals ([SEC bulletin](https://www.sec.gov/files/ib_hedgefunds.pdf)). A **side pocket** puts what cannot be sold into a separate account, and investors keep their part of it until it is.
>
> **The fund nobody can leave.** A listed **closed-end fund** raises money once. An investor who wants out sells the shares to someone else, often for less than the [net asset value](def:nav), the worth of the holdings. In Britain, where the count goes back to 1972, the average discount was 26% in the 1970s, 8% in the 2010s and 13% in the 2020s so far ([Association of Investment Companies](https://www.theaic.co.uk/aic/news/press-releases/aic-releases-53-years-of-investment-trust-discount-history)).

## The average fund softens a crash, and has trailed a plain mix since 2003

HFR, a data firm, averages the results that hedge funds report to it, after fees. Next to it stand two things anybody could buy: a fund of the 500 largest US companies, and a mix of 60% of that fund with 40% in a bond fund.

```figure
{ "kind": "growth", "title": "The average hedge fund, from any year to any year", "sub": "What $10,000 became, after the costs of each fund",
 "years": [1990, 2025],
 "series": [
  { "name": "Average hedge fund", "values": [5.81,32.19,21.22,30.88,4.1,21.5,21.1,16.79,2.62,31.29,4.98,4.62,-1.45,19.55,9.03,9.3,12.89,9.96,-19.03,19.98,10.25,-5.25,6.36,9.13,2.98,-1.12,5.44,8.59,-4.5,10.4,11.6,10.3,-4.2,7.5,10,12.6] },
  { "name": "S&P 500 index fund", "values": [-3.3,30.2,8.2,9.1,1.2,37.4,22.9,33.2,28.6,21.1,-9.1,-12,-22.2,28.5,10.7,4.8,15.6,5.4,-37,26.5,14.9,2,15.8,32.2,13.5,1.2,11.8,21.7,-4.5,31.3,18.2,28.5,-18.2,26.1,24.8,17.7] },
  { "name": "60% shares, 40% bonds", "values": [1.5,24.3,7.8,9.4,-0.3,29.8,15.2,23.7,20.6,12.4,-0.9,-3.9,-9.9,18.7,8.2,3.8,11.1,6,-20.2,18.3,11.5,4.2,11.1,18.4,10.4,0.9,8.1,14.4,-2.8,22.2,14,16.4,-16.2,17.9,15.4,13.3] }
 ],
 "from": 2003, "to": 2025,
 "presets": [["Since 2003", 2003, 2025], ["The bubble bursts", 2000, 2002], ["2008 and after", 2008, 2012], ["All 36 years", 1990, 2025]],
 "note": "The hedge fund line is an average of funds that chose to report, which flatters it, most of all in the early years. Nobody could buy it. The index funds are Vanguard's (VFINX, VBMFX), mixed afresh each January, dividends included.",
 "source": "HFR yearly figures: Mathematical Investor (1990 to 2017) and HFR's year-end releases as first published (2018 to 2025); funds: Yahoo Finance",
 "sourceUrl": "https://mathinvestor.org/2018/09/hedge-fund-performance-report-card/" }
```

It is a story in two halves. From 2000 to 2002, as technology shares collapsed, the average hedge fund gained 2.7% a year. The index fund lost 14.6% a year.

Then it faded. For starts from 2003 on, there are 105 stretches of ten years or more up to 2025. The hedge fund average trailed the simple 60/40 mix in **every one** of them. Those stretches share most of their years, so this is one long disappointment counted many ways.

It still falls less in a crash: 19% in 2008 against 37% for the index fund, 4% in 2022 against 18%. That softness can be bought more cheaply. From 2006 to 2025 a mix of 40% shares and 60% bonds swung about as much from year to year and made 6.6% a year. The average hedge fund made 5.3%.

The average hides a wide field. In 2025 the best tenth of the funds gained 62.7% and the worst tenth lost 12.8% ([Hedgeweek](https://hedgeweek.com/news/hedge-funds-post-strongest-annual-gains-since-2009-says-hfr)). That year was the industry's best since 2009, with 12.6%. In 2026 it stood at 4.3% at the end of November ([HedgeCo](https://hedgeco.net/news/12/2026/hedge-funds-post-a-third-straight-monthly-loss-as-hfri-composite-falls-an-estimated-0-97-in-november.html)).

> [!evidence] Why the true average is lower: funds that report late, and funds that fall silent
> Reporting to a database is voluntary. A new fund waits, and if its first years are good it joins and hands in the old results as well. A failing fund stops writing.
>
> One study put the returns handed in afterwards 7.3 points a year above those reported live, and funds still alive 8.4 points above dead ones (Malkiel and Saha, 2005, quoted by [Jorion and Schwarz](https://www.aeaweb.org/conference/2018/preliminary/paper/NKb6h4BS)). These are gaps between groups, so an index that holds both kinds is too high by less. Jorion and Schwarz add that the usual repair, cutting off the first months of each fund, removes only a quarter of the results filled in later.
>
> Between 1990 and 2025 the hedge fund index made 9.1% a year and the 60/40 mix 8.7%. A bias of half a point would already turn that around.

> [!evidence] Period by period, and Warren Buffett's bet
> | Return per year | Average hedge fund | S&P 500 fund | 60/40 mix |
> |---|---|---|---|
> | 1990 to 1999 | 18.3% | 18.1% | 14.0% |
> | 2000 to 2009 | 6.4% | −1.0% | 2.4% |
> | 2010 to 2019 | 4.1% | 13.4% | 9.6% |
> | 2020 to 2025 | 7.8% | 14.9% | 9.4% |
> | 2006 to 2025 | 5.3% | 10.9% | 8.1% |
>
> Funds that mainly pick shares did better than the average, 8.1% a year from 2016 to 2025, and funds that buy other hedge funds worse, 4.8% ([UBS](https://www.ubs.com/global/en/assetmanagement/insights/asset-class-perspectives/hedge-funds/articles/uga-hf-bulletin-dec-2025.html)).
>
> **The bet.** In December 2007 Buffett bet that an index fund would beat hedge funds over ten years. His opponent chose five funds of funds, with more than 200 hedge funds inside. The index fund gained 125.8%, the five 2.8% to 87.7%. All five were ahead after 2008 ([letter for 2017](https://www.berkshirehathaway.com/letters/2017ltr.pdf)).

## What carries over is a price for being wrong and a price for being early

**Day trading.** A short sale that ends by the close escapes the overnight jump. The test above cannot judge it, because all of its 330,000 cases were held overnight. A day trade still meets halts. When a share moves too far within five minutes, trading pauses for five, and it can reopen well past a stop ([limit up, limit down plan](https://www.luldplan.com/)). A stop is no promise at such a moment, and the size should leave room for a reopening beyond it. A log of stops against fills shows how much. Once a share has fallen 10%, short sales must wait above the bid for the rest of that day and the next, so a test on charts will look better than the fills.

**Swing trading.** Held overnight, both sides met a bad jump in about one case in a hundred, and only the short side had no floor. A trader without a proven edge on the short side starts from about zero before fees, by the test above. The borrowing fee, which the broker shows before the order, then sets the direction. At 30% a year, to take an example, a month costs 2.5% of the position, a quarter of 1R with a stop at 10%. A bought put or simply less exposure does part of the same job with a known bill. For shares already held, crowding is a weak reason to buy, since the squeezes were as rare there as elsewhere.

**Investing.** The softer ride of a hedge fund could be had with more bonds, for a few hundredths of a percent a year. The famous results in the profiles of this group are exceptions to the average, and no reliable way to choose them in advance was found for this note.

> [!test] Six things to check on a trade log or on price history
> - **The zero line.** Average result of all short trades in R, after fees. The number to beat is the blind one: −0.02R, give or take 0.08, before fees, for shorts held overnight for up to 20 sessions with a 10% stop. Day trades need a zero line of their own, for example the same entries at random times of the same day.
> - **Slippage by side.** For every stop that was hit, fill against stop in R, long and short apart. If shorts slip more, their size should be smaller by that factor.
> - **Beyond the stop.** Count losses larger than 1.5R. In the test it was 1.0% of shorts held up to 20 sessions. A higher share in a log points to the choice of shares or to news dates.
> - **Fee against edge.** Yearly borrowing fee, divided by 252, times the sessions held, divided by the distance to the stop. If that is above a quarter of the average win, the trade needs a better reason.
> - **Crowding.** Split past trades by days to cover on the day of entry, with a line at ten. In the test the gap was 0.1 points, give or take 0.9. A difference in a log needs several hundred trades before it means anything.
> - **Early or wrong.** For each trade against the trend, write down a date by which it should have worked. Compare trades closed on that date with those held on.

> [!more] The dictionary of this group of notes
> - **Short interest:** shares sold short and not yet bought back. **Days to cover:** short interest divided by average daily volume. **Float:** the shares free to trade.
> - **Borrowing fee:** the yearly rate for a borrowed share, charged daily. **Hard to borrow:** scarce, so dear. **Recall:** the lender wants the shares back.
> - **Cover:** to buy back shares sold short. **Squeeze:** buying that short sellers are forced into.
> - **Gross and net exposure:** purchases plus, and purchases minus, short sales, as a share of the fund's money.
> - **High-water mark:** the old peak a fund must pass before the manager earns a share of profit again. **Hurdle:** a minimum return before that share is due.
> - **Lock-up, gate, side pocket:** three ways to keep investors' money in.
> - **Discount to net asset value:** how far a listed fund's price lies under the worth of what it owns.
> - **13D, 13G, 13F:** the filing of a holder above 5% who wants influence, of one who does not, and the quarterly list of US shares held by large managers.
> - **Proxy fight:** a contested vote for the board. **Spin-off:** a division turned into a separate listed company.
> - **Total return swap:** a bank holds the shares and passes the gains and losses on. **Credit default swap:** insurance on a bond.
> - **Negative carry:** what a position costs while nothing happens.
>
> Borrowed money, market-neutral funds and the Sharpe ratio are in the [quant primer](/research/quant-primer), bonds in the [credit primer](/research/credit-primer), currencies and rates in the [global macro primer](/research/global-macro-primer).

> [!more] Five books on these trades
> - Michael Lewis, *The Big Short* (2010): the mortgage bets, with Burry among them.
> - Gregory Zuckerman, *The Greatest Trade Ever* (2009): the same trade in John Paulson's fund.
> - Christine Richard, *Confidence Game* (2010): Ackman against a bond insurer, for six years.
> - David Einhorn, *Fooling Some of the People All of the Time* (2008): one short sale and the cost of waiting.
> - Joel Greenblatt, *You Can Be a Stock Market Genius* (1997): spin-offs and other events that activists cause.

> [!evidence] Sources, methods and limits
> Sources are linked after each claim. Calculated for this note, from public data: the test of the short interest lists, the results of the two short funds, every yearly rate and stretch in the section on the average fund, the fee examples, the account in the box and the comparison of put and filing.
>
> **Limits.** The hedge fund figures are what funds chose to report. The figures for 1990 to 2017 are those that the [Mathematical Investor](https://mathinvestor.org/2018/09/hedge-fund-performance-report-card/) took from HFR's public web page in 2018. The later ones are first figures, which HFR revises by a few tenths: [2018](https://www.hfr.com/media/market-commentary/hedge-funds-top-us-global-equities-for-december-and-full-year-2018/), [2019](https://hfr-wp-s3.s3.amazonaws.com/wp-content/uploads/2023/10/18173005/2019.12_HFRI_Flash-1.pdf), [2020](https://www.wealthbriefing.com/html/article.php?id=189823), [2021](https://www.opalesque.com/industry-updates/6637/hfri-fund-weighted-composite-index-returned-in.html), [2022](https://www.hfr.com/media/performance-notes/hfri-indices-december-2022-performance-notes/), [2023](https://hfr-wp-s3.s3.amazonaws.com/wp-content/uploads/2024/04/04121703/2023.12_HFRI-Flash.pdf), [2024](https://thefullfx.com/hedge-funds-end-2024-on-a-mixed-note-hfr/), [2025](https://hedgeweek.com/news/hedge-funds-post-strongest-annual-gains-since-2009-says-hfr). The option prices are one morning's quotes. The researchers' working papers were read as abstracts where the full text was closed. The study by Brav and others says “approximately 7%” in its summary; the exact days it measured were not checked.
>
> **Missing.** Yearly returns of activist funds: no series that may be passed on was found. For short sellers one public fund with daily prices stands in, which is one fund and no average.

This is a study of a style of investing. It is not advice to buy or sell anything.
