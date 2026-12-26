---
title: "Funds, ETFs and stock pickers: a primer on fees, flows and the gap between a fund's return and its investors' return"
date: 2026-11-29
order: 23
tags: [research, primer, investor-styles, funds]
series: investor-styles
short: Funds and ETFs primer
summary: A fund's published return is not what its investors earned and a list of stock picks is not a portfolio, and the record shows that fees, the timing of investors' money and small samples explain most of the distance between the claims made for funds and pickers and the result of a cheap index fund.
vault: Studies/30 Investor Styles/10 Primers/Funds and ETFs — Primer
---

A fund pools the money of many investors and buys one portfolio for all of them. A mutual fund is priced once a day. An exchange-traded fund (ETF) trades all day like a share. Managers such as [Cathie Wood](/research/cathie-wood) run funds built around a theme, and stock pickers on television and social media publish picks without running a fund at all. The one thing worth taking: the return printed for a fund is not what its investors earned, and the return of a list of picks is not what a follower could have earned, so both must be checked before either is compared with a cheap index fund.

This primer is the background for the profiles of thematic fund managers and of media personalities. It is a study, not advice.

## What a fund is

### A mutual fund

A **mutual fund** is a company whose only business is owning securities. Investors buy its shares from the fund and sell them back to the fund. Once a day the fund adds up what it owns, subtracts what it owes and divides by the number of shares. The result is the **net asset value (NAV)**.

US funds must price their shares every business day, and normally do so after the stock exchanges close. An order placed at 11:00 gets that evening's price, which nobody knows yet. A fund must pay a seller within seven days ([SEC guide to mutual funds and ETFs](https://www.sec.gov/investor/pubs/sec-guide-to-mutual-funds.pdf)).

The first US mutual funds opened in Boston in 1924. The law that still governs them, the Investment Company Act, dates from 1940 ([ICI Fact Book 2026, appendix B](https://www.icifactbook.org/pdf/2026-factbook.pdf)). [Peter Lynch](/research/peter-lynch) ran one.

### An index fund

An **index** is a published list of securities, such as the S&P 500 (500 large US companies). An **index fund** buys everything on the list in the list's proportions. Nobody picks stocks, so it costs little to run. An **actively managed** fund pays a manager to choose. The first index fund for the public was offered in 1976 (same source).

### An ETF

An **exchange-traded fund (ETF)** is a fund whose shares are listed on a stock exchange. An investor buys them from another investor through a broker, at whatever price the market sets at that moment. The first US ETF, a fund tracking the S&P 500, began trading in 1993. The first actively managed ETF followed on 25 March 2008 ([SEC staff paper, Feb 2026](https://www.sec.gov/files/dera-fast-growing-mrkt-2602.pdf)).

```figure
{
 "kind": "compare",
 "title": "Three kinds of fund open to the public",
 "cols": [
  {
   "title": "Mutual fund",
   "tag": "Priced once a day",
   "items": [
    "Bought from and sold back to the fund itself",
    "Every order gets the same price: the next NAV",
    "The fund sells holdings to pay investors who leave",
    "Holdings published every quarter, with a delay"
   ]
  },
  {
   "title": "ETF",
   "tag": "Traded all day",
   "items": [
    "Bought and sold on an exchange, between investors",
    "The price moves all day and can differ from the NAV",
    "Large dealers swap baskets of shares for ETF shares",
    "Most publish every holding every day"
   ]
  },
  {
   "title": "Closed-end fund",
   "tag": "Fixed number of shares",
   "items": [
    "A fixed pool of money, listed on an exchange",
    "Nobody can hand shares back to the fund",
    "The manager is never forced to sell holdings",
    "The price often sits below the NAV: a discount"
   ]
  }
 ],
 "note": "General descriptions of US funds. Sources are in the text of this section."
}
```

### Why an ETF's price stays close to its holdings

Only a few large dealers, called **authorised participants**, deal with the ETF itself. They trade in big blocks called creation units, 50,000 ETF shares for example. To create new ETF shares, the dealer delivers the basket of shares the fund holds and receives ETF shares in exchange. To redeem, it hands ETF shares back and receives the basket ([SEC investor bulletin](https://www.sec.gov/investor/alerts/etfs.pdf)).

This swap is what ties the price to the holdings. If the ETF trades above the value of its basket, a dealer can buy the basket, swap it for ETF shares and sell those at the higher price. If the ETF trades below, the dealer does the reverse. The trade is called **arbitrage** (buying one thing and selling its equivalent to pocket a price gap).

```figure
{
 "kind": "flow",
 "title": "How new ETF shares are created",
 "dir": "h",
 "steps": [
  ["The ETF is too dear", "Buyers push the ETF to $50.40. The shares it holds are worth $50.00."],
  ["A dealer buys the basket", "The holdings behind 50,000 ETF shares cost $2.50 million."],
  ["Basket in, ETF shares out", "The fund takes the basket and issues 50,000 new ETF shares."],
  ["The dealer sells them", "At $50.40 they bring $2.52 million: $20,000 before costs."],
  ["The gap closes", "The selling pushes the ETF down. When the ETF is too cheap the trade runs in reverse."]
 ],
 "note": "An invented example, calculated here. The premium is 0.8%. Ordinary investors never take part in this: they trade ETF shares with each other on the exchange."
}
```

In 2024, 57 firms had agreements to act as authorised participants and 40 used them. The five largest had agreements with 95% of the 3,640 ETFs ([ICI, Sept 2025](https://www.ici.org/system/files/2025-09/per31-07.pdf)). Most trading never touches the fund: 88% of ETF activity in 2025 was investors trading with each other ([ICI Fact Book 2026, chapter 4](https://www.icifactbook.org/pdf/2026-factbook.pdf)).

### When the price does not stay close

The link depends on dealers being able to price and trade the basket. Twice it visibly failed.

- **24 August 2015.** On a day of heavy selling, 19.2% of exchange-traded products fell 20% or more at some point, against 4.7% of company shares. One of the largest S&P 500 funds fell more than 20% below its previous close just after the open. It traded far below the value of the shares it held until about 9:43, 13 minutes into the session. Trading was paused 1,058 times in 327 products ([SEC staff note, Dec 2015](https://www.sec.gov/marketstructure/research/equity_market_volatility.pdf)).
- **March 2020.** ETFs holding investment-grade bonds (bonds of borrowers rated as safer) closed about 3.65% below their NAV on 12 and 19 March, on average weighted by size. Around the same dates ETFs holding high-yield bonds (bonds of weaker borrowers) were about 2.2% below. The industry's reading is that the ETF price was the fresher one: many bonds had not traded, so the NAV rested on estimates ([ICI, Oct 2020](https://www.ici.org/system/files/attachments/pdf/20_rpt_covid2.pdf)).

In both cases a seller using a market order (an order to sell at once at whatever price is on offer) received less than the holdings were said to be worth.

### Tax, in two sentences

A US mutual fund that sells holdings at a profit must pay the net gain out to its investors, who owe tax on it in a taxable account even if they sold nothing: funds paid out $740 billion of such gains in 2025 ([ICI Fact Book 2026, appendix A](https://www.icifactbook.org/pdf/2026-factbook.pdf)). An ETF mostly avoids this because it hands shares, not cash, to the dealers who redeem: 7% of ETFs paid a capital gain in 2025, against 52% of mutual funds ([State Street, 18 Feb 2026](https://www.ssga.com/us/en/intermediary/insights/tax-efficiency-is-structural-etfs-continue-to-issue-fewer-capital-gains-than-mutual-funds)).

### Closed-end funds

A **closed-end fund** raises a fixed sum once and lists its shares. An investor who wants out sells to another investor, and nobody can swap shares for the holdings, so nothing pulls the price to the NAV. At the end of 2025 the average US closed-end share fund traded 5.6% below its NAV, and the average bond fund 4.9% below. There were 364 such funds with $257 billion, down from 493 funds in 2018 ([ICI Fact Book 2026, chapter 5](https://www.icifactbook.org/pdf/2026-factbook.pdf)). The [Bill Ackman profile](/research/bill-ackman) follows one fund whose discount has been far wider, and the [hedge fund primer](/research/hedge-fund-equity-primer) gives the long history of discounts.

## How big the industry is

At the end of 2025 US mutual funds held $31.4 trillion and US ETFs $13.4 trillion. There were 6,768 mutual funds, not counting funds that only hold other funds, and 4,495 ETFs ([ICI data tables 1, 11 and 12](https://www.icifactbook.org/26-fb-data-tables.html)). About 72.7 million US households owned mutual funds and 19.8 million owned ETFs ([ICI Fact Book 2026](https://www.icifactbook.org/pdf/2026-factbook.pdf)).

```figure
{
 "kind": "bar",
 "title": "US mutual funds and ETFs: assets at each year end",
 "sub": "Trillions of dollars",
 "unit": "$tn",
 "dp": 1,
 "x": ["2000", "2005", "2010", "2015", "2020", "2021", "2022", "2023", "2024", "2025"],
 "xName": "Year end",
 "series": [
  {"name": "Mutual funds", "values": [7.0, 8.9, 11.8, 15.6, 23.8, 26.9, 22.1, 25.5, 28.6, 31.4]},
  {"name": "ETFs", "values": [0.07, 0.3, 0.99, 2.1, 5.45, 7.19, 6.48, 8.09, 10.31, 13.37]}
 ],
 "note": "The first five bars are five years apart, the rest one year. From 2015 to 2025 ETF assets grew 6.4 times and mutual fund assets 2.0 times. ETFs were 0.9% of the two together in 2000 and 29.9% in 2025 (calculated here). Mutual fund figures include money market funds ($7.7 trillion in 2025).",
 "source": "Investment Company Institute, 2026 Fact Book, data tables 1 and 11",
 "sourceUrl": "https://www.icifactbook.org/26-fb-data-tables.html"
}
```

The money has moved in two directions at once: from mutual funds to ETFs, and from active funds to index funds. From 2016 to 2025 index funds and ETFs holding US shares took in $2.9 trillion, and actively managed mutual funds holding US shares lost $3.4 trillion. In 2025 investors withdrew $1.2 trillion from long-term mutual funds and put a record $1.5 trillion into ETFs ([ICI Fact Book 2026, chapters 3 and 4](https://www.icifactbook.org/pdf/2026-factbook.pdf)).

```figure
{
 "kind": "line",
 "title": "Index funds as a share of US fund assets",
 "sub": "Index mutual funds and index ETFs, percent of the assets of all long-term mutual funds and ETFs, year end",
 "unit": "%",
 "x": ["2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
 "xName": "Year end",
 "series": [
  {"name": "Index share", "values": [19.2, 20.6, 21.8, 23.9, 26.3, 28.4, 31.6, 34.7, 36.6, 38.8, 40.2, 43.1, 45.9, 48.3, 50.8, 52.5]}
 ],
 "marks": [["2024", "Index funds pass half"]],
 "note": "Calculated here from the institute's tables; its own chart gives 19%, 28%, 40% and 52% for 2010, 2015, 2020 and 2025. Money market funds and commodity ETFs are left out. The share was 8.7% in 2000. Index funds still own a minority of the market itself: 19% of US shares at the end of 2025, against 11% for active funds and 69% for everyone else.",
 "source": "Investment Company Institute, 2026 Fact Book, data tables 11 and 42, and figure 2.6",
 "sourceUrl": "https://www.icifactbook.org/26-fb-data-tables.html"
}
```

Funds also disappear. In 2025, 461 mutual funds were merged or closed and 134 opened; 224 ETFs closed and 1,099 opened (same Fact Book). The closures matter for every performance table that follows.

## Fees then and now

A fund's **expense ratio** is its yearly running cost as a percent of assets. It is taken out of the fund a little each day, so no bill is ever sent.

```figure
{
 "kind": "bar",
 "title": "What investors in US share mutual funds paid",
 "sub": "Average expense ratio, percent of assets a year, weighted by fund size",
 "unit": "%",
 "dp": 2,
 "x": ["1996", "2000", "2010", "2020", "2025"],
 "xName": "Year",
 "series": [
  {"name": "Actively managed share funds", "values": [1.08, 1.06, 0.96, 0.71, 0.64]},
  {"name": "All share mutual funds", "values": [1.04, 0.99, 0.83, 0.5, 0.4]}
 ],
 "labels": "all",
 "note": "The average fell 62% from 1996 to 2025 (calculated here), partly because fees were cut and partly because money moved to cheap funds. Index share mutual funds charged 0.27% in 1996 and 0.05% in 2025. Among ETFs in 2025, index share funds charged 0.14% and actively managed share funds 0.44%. The simple average over all share mutual funds on offer was 1.09%: most money sits in the cheap ones.",
 "source": "Investment Company Institute: Trends in the Expenses and Fees of Funds, 2025 (March 2026), and 2026 Fact Book, chapter 6",
 "sourceUrl": "https://www.ici.org/system/files/2026-03/per32-01.pdf"
}
```

### What 0.75% costs over 20 years

Take $10,000 that earns 7% a year before fees for 20 years. The fee is taken from the fund each year.

| Fee a year | Value after 20 years | Lost to the fee |
|---|---|---|
| None | $38,697 | |
| 0.05% (index mutual fund) | $38,312 | $385 |
| 0.40% (average share mutual fund) | $35,716 | $2,981 |
| 0.75% | $33,288 | $5,409 |
| 1.50% | $28,602 | $10,095 |

At 0.75% the fund deducts $3,015 over the 20 years. The other $2,394 is the growth those dollars would have earned. The fee takes 14% of the final value and 19% of the gain. To end level with the 0.05% fund, the 0.75% fund must earn 7.75% a year before fees instead of 7.00% (all calculated here).

```figure
{
 "kind": "line",
 "title": "$10,000 at 7% a year before fees, under four fee levels",
 "sub": "Value in dollars, every two years",
 "unit": "$",
 "zero": false,
 "x": ["0", "2", "4", "6", "8", "10", "12", "14", "16", "18", "20"],
 "xName": "Years",
 "series": [
  {"name": "No fee", "values": [10000, 11449, 13108, 15007, 17182, 19672, 22522, 25785, 29522, 33799, 38697], "dash": true},
  {"name": "0.05% a year", "values": [10000, 11438, 13082, 14962, 17113, 19573, 22387, 25605, 29286, 33496, 38312]},
  {"name": "0.75% a year", "values": [10000, 11278, 12719, 14345, 16178, 18245, 20577, 23206, 26172, 29516, 33288]},
  {"name": "1.50% a year", "values": [10000, 11108, 12339, 13706, 15225, 16912, 18786, 20868, 23180, 25749, 28602]}
 ],
 "note": "Calculated here. After 20 years the 0.75% fund is $5,024 behind the 0.05% fund, 13% less. After 40 years the two stand at $110,808 and $146,779. A steady 7% is an assumption, not a forecast; the point is the distance between the lines."
}
```

William Sharpe put the general point in two sentences in 1991. Before costs, the average actively managed dollar must earn the market's return, because active investors together are the market once index funds are set aside. After costs it must earn less ([Sharpe, 1991](https://web.stanford.edu/~wfsharpe/art/active/active.htm)).

## How many active funds beat their index

S&P's SPIVA scorecard compares actively managed funds with the index for their kind of share. It counts a fund that closed or merged as having lagged. The figures in this section are from the U.S. Year-End 2025 edition, which has data to 31 December 2025 and was published in March 2026, unless another edition is named.

```figure
{
 "kind": "bar",
 "title": "Share of active US share funds that lagged their index",
 "sub": "Percent of funds, periods ending 31 December 2025",
 "unit": "%",
 "x": ["1 year", "3 years", "5 years", "10 years", "15 years", "20 years"],
 "xName": "Period",
 "series": [
  {"name": "Large-company funds against the S&P 500", "values": [78.78, 66.84, 88.96, 85.59, 89.93, 92.89]},
  {"name": "All US share funds against the S&P 1500", "values": [79.83, 80.4, 91.47, 90.43, 93.15, 95.01]}
 ],
 "note": "The longer the period, the fewer funds stay ahead: about 1 in 14 large-company funds and 1 in 20 of all US share funds over 20 years. The S&P 1500 is a list of 1,500 large, medium-sized and small US companies.",
 "source": "S&P Dow Jones Indices, SPIVA U.S. Year-End 2025 scorecard, report 1a",
 "sourceUrl": "https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/"
}
```

One year tells little. The single year 2025 by category, from the same edition ([SPIVA U.S. Year-End 2025](https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/); reported by [InvestmentNews, 4 Mar 2026](https://investmentnews.com/equities/active-managers-stumble-again-in-2025-as-large-caps-dominate/265541)):

| Category | Funds that lagged in 2025 |
|---|---|
| Large US companies | 79% |
| Medium-sized US companies | 55% |
| Small US companies | 41% |
| International shares | 63% |
| Investment-grade bonds | 82% |
| High-yield bonds | 76% |

Small-company managers looked good in 2025 because the S&P 500 rose 18% and the small-company index 6%, so any large shares they held helped. The long record is no kinder to them than to large-company managers: over the 20 years to December 2025, 90.3% of small-company funds and 89.7% of funds for medium-sized companies lagged their indexes (same edition, report 1a). In the first half of 2026 the order flipped and 69% of small-company funds lagged (SPIVA U.S. Mid-Year 2026 edition, as summarised by [The Idea Farm, Sept 2026](https://theideafarm.com/portfolio-management/spiva-u-s-mid-year-2026/); S&P's own document was not opened).

**Survivorship.** Of the 760 large-company funds that existed 20 years before December 2025, 34.6% still existed at the end ([SPIVA U.S. Year-End 2025](https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/)). The rest closed or were merged away, usually after poor results. A table that shows only the funds alive today leaves out two thirds of the starters. This is **survivorship bias** (judging a group by its survivors).

Two studies explain the pattern. Eugene Fama and Kenneth French found that active US share funds as a group hold something close to the whole market, and that costs then pull investors' returns below it ([Fama and French, 2010](https://ideas.repec.org/a/bla/jfinan/v65y2010i5p1915-1947.html)). Another study estimated that 75% of funds had no edge after costs, and that funds with real skill were a meaningful share before 1996 and almost none by 2006 ([Barras, Scaillet and Wermers, 2010](https://ideas.repec.org/a/bla/jfinan/v65y2010i1p179-216.html)).

### Does a good record continue?

S&P's Persistence Scorecard follows the winners. Its U.S. Year-End 2025 edition, with data to 31 December 2025, took the 334 large-company funds that were in the better half of their group in 2021 and asked how many stayed there every year after.

```figure
{
 "kind": "bar",
 "title": "Large-company funds in the better half in 2021: how many stayed there",
 "sub": "Percent of the 334 funds still above the middle in every year so far, against what coin tosses would give",
 "unit": "%",
 "x": ["2022", "2023", "2024", "2025"],
 "xName": "Through",
 "series": [
  {"name": "Funds still in the better half every year", "values": [58.7, 6.9, 5.1, 4.5]},
  {"name": "Expected by chance", "values": [50, 25, 12.5, 6.25]}
 ],
 "labels": "all",
 "note": "After four more years 4.5% remained, fewer than the 6.25% that chance alone would leave. Of 164 funds in the best quarter in 2021, 20.1% were still there in 2022 and none in 2023, 2024 or 2025. The scorecard ranks funds against each other, not against an index.",
 "source": "S&P Dow Jones Indices, U.S. Persistence Scorecard Year-End 2025, report 2",
 "sourceUrl": "https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-year-end-2025.pdf"
}
```

Over a shorter span the same edition found more staying power than chance: of the 338 large-company funds in the better half in 2023, 49.4% were still there in both 2024 and 2025, against 25% expected by chance (report 1). It did not last to the fifth year.

What does persist is failure. Of the 459 US share funds in the worst quarter over the five years to December 2020, 23.1% had been merged or closed five years later, against 9.8% of the 458 in the best quarter (same edition, report 5; a newsletter, [Genuine Impact, 4 Aug 2026](https://genuineimpact.substack.com/p/what-persists-is-failure), walks through the same tables). Mark Carhart found the same in 1997: the apparent "hot hands" of winning funds came mostly from momentum (the tendency of shares that have risen to keep rising for some months) in the shares they happened to hold, and the only lasting pattern was that the worst funds stayed bad ([Carhart, 1997](https://ideas.repec.org/a/bla/jfinan/v52y1997i1p57-82.html)).

> [!take] What to take from it
> - Over 20 years, 93% of large-company funds and 95% of all US share funds trailed their index.
> - Only about a third of funds lasted the 20 years.
> - A place in the better half says almost nothing about the next four years.

## The fund's return and the investor's return

### Two ways to measure one fund

A fund's published return is a **time-weighted return**. It answers: what happened to one dollar that was in the fund from the first day to the last? It ignores how much money was in the fund at each moment, which is right for judging the manager.

A **money-weighted return** (also called dollar-weighted, or the internal rate of return) answers a different question: what did the money actually in the fund earn? Dollars that arrive late count only for the period they were there.

A worked example. A fund gains 30%, gains 30% again, then loses 25%. Its three-year return is 1.30 × 1.30 × 0.75 = 1.2675, a gain of 26.75%, or 8.2% a year. An investor puts in $2,000 at the start. After two good years it has grown to $3,380. Impressed, the investor adds $8,000. In year three the $11,380 falls 25% to $8,535.

```figure
{
 "kind": "bar",
 "title": "One fund, one investor: money in the fund at the start of each year",
 "sub": "Dollars. The fund's return for the year is in the label.",
 "unit": "$",
 "x": ["Year 1 (+30%)", "Year 2 (+30%)", "Year 3 (−25%)"],
 "series": [
  {"name": "Money in the fund", "values": [2000, 2600, 11380]}
 ],
 "labels": "all",
 "note": "Calculated here. The two good years earned $1,380 on a small stake. The bad year lost $2,845 on a large one. The investor paid in $10,000 and has $8,535. The fund reports +8.2% a year for the three years. The investor's money-weighted return is −11.0% a year. $10,000 put in on the first day and left alone would be $12,675."
}
```

Neither number is wrong. The fund did return 8.2% a year. Nearly all the money missed the years that produced it.

### How large the gap is

Morningstar's yearly study, Mind the Gap, makes this comparison for nearly 23,000 US funds and ETFs. Over the ten years to December 2025 the funds returned 9.9% a year and the average dollar in them earned 8.7%. The gap of 1.2 points a year is about 12% of the return ([Morningstar, Mind the Gap 2026, Aug 2026](https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf)). On $10,000 that is $25,703 against $23,030 after ten years (calculated here).

```figure
{
 "kind": "hbar",
 "title": "The gap between funds' returns and their investors' returns",
 "sub": "Percentage points a year, ten years to 31 December 2025, by kind of fund",
 "unit": "pts",
 "dp": 1,
 "highlight": ["All funds and ETFs"],
 "rows": [
  ["Broad US share funds", 0.4, "investors 12.8%, funds 13.3%"],
  ["Mixed share and bond funds", 0.7, "investors 7.8%, funds 8.4%"],
  ["Taxable bond funds", 1.0, "investors 1.9%, funds 3.0%"],
  ["International share funds", 1.1, "investors 7.8%, funds 8.9%"],
  ["Municipal bond funds", 1.1, "investors 1.1%, funds 2.2%"],
  ["Sector share funds", 1.2, "investors 9.4%, funds 10.6%"],
  ["All funds and ETFs", 1.2, "investors 8.7%, funds 9.9%"],
  ["Alternative funds", 1.6, "investors 2.6%, funds 4.1%"]
 ],
 "note": "Gaps are Morningstar's and may differ from the difference of the rounded returns. The gap was nil in the largest category, funds that hold large US companies of all kinds (14.0% and 14.0%); Morningstar links this to the central place such funds have in long-term plans. A sector fund holds one industry, such as technology or energy.",
 "source": "Morningstar, Mind the Gap 2026, exhibits 4 and 6",
 "sourceUrl": "https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf"
}
```

The same study found more:

- **Volatile funds have the widest gaps.** The calmest fifth of funds had a gap of 0.4 points a year. The most volatile fifth had 2.1 points: funds 8.0%, investors 5.8%.
- **ETFs had a wider gap than mutual funds:** 1.6 points against 1.2. Being able to trade all day did not help.
- **New products, worse timing.** From their launch in January 2024 to June 2026 the first US funds holding bitcoin returned 8.5% a year, and the average dollar in them lost about 5.8% a year.
- **Leveraged single-stock ETFs.** In the ten such funds Morningstar examined, over the three years to December 2025, the average dollar earned 1 point a year less than the plain shares the funds track.

Morningstar adds a caution. A gap is not proof of foolishness: saving a part of every pay cheque also puts more money in late, and opens a gap in a rising market.

Sector funds deserve their own chart, because the gap depends on which ten years are measured.

```figure
{
 "kind": "bar",
 "title": "The gap in sector funds shrinks as the 2020–21 boom leaves the window",
 "sub": "Percentage points a year by which investors trailed their funds, for the ten years ending in each year",
 "unit": "pts",
 "dp": 1,
 "x": ["2021", "2022", "2023", "2024", "2025"],
 "xName": "Ten years ending",
 "series": [
  {"name": "Sector share funds", "values": [4.3, 4.4, 2.6, 1.5, 1.2]},
  {"name": "All funds and ETFs", "values": [1.7, 1.7, 1.1, 1.2, 1.2]},
  {"name": "Broad US share funds", "values": [1.2, 0.8, 0.8, 0.6, 0.4]}
 ],
 "labels": "all",
 "note": "For the ten years to 2021 and to 2022, investors in sector funds gave up more than 4 points a year, about two and a half times the average. Morningstar publishes no separate figure for thematic funds as a group; sector funds are the nearest category.",
 "source": "Morningstar, Mind the Gap 2026, exhibit 5",
 "sourceUrl": "https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf"
}
```

### Money follows past returns

The gap exists because money arrives after good results.

- A study of US growth funds from 1982 to 1992 measured how strongly new money responds to last year's return, and showed that this gives managers a reason to change their risk late in the year ([Chevalier and Ellison, 1997](https://www.nber.org/papers/w5234)).
- Shares held by funds with heavy inflows went on to do poorly. By moving between funds, individual investors reduced their wealth over time ([Frazzini and Lamont, 2008](https://ideas.repec.org/a/eee/jfinec/v88y2008i2p299-322.html)).
- The same holds for whole stock markets: in nearly all major markets, investors' money-weighted returns were below the market's published return ([Dichev, 2007](https://ideas.repec.org/a/aea/aecrev/v97y2007i1p386-401.html)).

The best-known story of this kind is that the average investor in Lynch's Magellan Fund lost money. No source for it has been found, and Fidelity said in 1996 that it had made no such study. The one estimate with a method gives the typical investor 13.4% a year from 1981 to 1990, against 21.8% for the fund and 16.2% for the index (see the [Lynch profile](/research/peter-lynch)). That is a gap of about 8 points a year in a fund that had no losing calendar year from 1978 to 1989.

## Thematic funds and ETFs

A **thematic fund** buys companies tied to one idea, such as artificial intelligence, clean energy or robots, wherever they sit in the usual industry lists. The idea is old: a fund for television shares opened in Chicago in 1948 ([Morningstar, Oct 2024](https://assets.contentstack.io/v3/assets/blt4eb669caa7dc65b2/bltdcc1650217a6ca47/6716663877dcca724419a5b0/Morningstar_Global_Thematic_Funds_Landscape_2024.pdf)).

```figure
{
 "kind": "bar",
 "title": "Money in thematic funds worldwide",
 "sub": "Billions of dollars at five dates",
 "unit": "$bn",
 "x": ["Jun 2019", "Dec 2021", "Sep 2022", "Jun 2024", "Sep 2025"],
 "series": [
  {"name": "Assets", "values": [269, 892, 588, 562, 779]}
 ],
 "labels": "all",
 "note": "Assets more than tripled from early 2020 to the end of 2021, helped by $360 billion of new money, then fell by a third in nine months. The number of funds went from 1,201 in June 2019 to 2,776 in June 2024 and a record 3,198 in September 2025. In the United States there were 332 thematic funds with $180 billion in September 2025; the US peak was $200 billion in mid-2021.",
 "source": "Morningstar, Global Thematic Funds Landscape 2024 and Global Thematic Fund Landscape 2025",
 "sourceUrl": "https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/bltc6f6a4f03788229c/69256facfe773b49d907d5c5/Global_Thematic_Fund_Landscape_2025_Update_Nov24.pdf"
}
```

In the United States most thematic money is in ETFs, and 73% of it was in index-tracking funds in September 2025. Actively managed thematic ETFs, led by the ARK funds, reached a market share of roughly one third in 2021 and stood at about 20% in 2025 (Morningstar, 2025 edition; its wording leaves open whether the share is of ARK alone or of all active thematic ETFs). The [Cathie Wood profile](/research/cathie-wood) covers those funds.

### What happens after a thematic ETF is launched

The main study is by Itzhak Ben-David, Francesco Franzoni, Byungwook Kim and Rabih Moussawi. It covers nearly every US share ETF from 1993 to 2019 and splits them into broad funds and **specialised** funds, meaning sector and thematic ETFs ([NBER working paper 28369](https://www.nber.org/papers/w28369); published in the Review of Financial Studies, 2023).

```figure
{
 "kind": "tiles",
 "title": "Specialised ETFs in the Ben-David study, 1993–2019",
 "tiles": [
  ["−6% a year", "Return of newly launched specialised ETFs in their first five years", "after adjusting for risk; about −30% in all"],
  ["−3.1% a year", "Return of all specialised ETFs taken together", "after fees and risk adjustment"],
  ["About zero", "Same measure for broad ETFs", "slightly negative, within the margin of error"],
  ["18% and 36%", "Specialised ETFs' share of ETF assets and of ETF fee income", "December 2019"]
 ],
 "note": "Risk adjustment means the return left after allowing for the market, company size, cheapness and momentum. The shortfall was the same when measured on the indexes the funds track, so fees and trading costs do not explain it.",
 "source": "Ben-David, Franzoni, Kim and Moussawi, Competition for Attention in the ETF Space, NBER working paper 28369",
 "sourceUrl": "https://www.nber.org/papers/w28369"
}
```

The authors' explanation is timing. An ETF can reach the market in as little as 75 days, so providers launch what investors already want. The shares in newly launched specialised ETFs had recently risen, had been covered favourably in the media, were expensive against their book value (the accounting value of what a company owns less what it owes) and were heavily sold short (sold by traders betting on a fall). Media coverage turned less favourable right after the launch, and analysts cut their growth forecasts. Money going into these funds ignored fees and followed past performance. In the authors' words the funds hold "attention-grabbing" themes whose shares are overvalued at launch.

### How many thematic funds last, and how many win

Morningstar counts a thematic fund as a success only if it both survived and beat a world share index. The success rates below are from its 2024 edition, published in October 2024 with returns to 30 June 2024. The 2025 edition, with data to September 2025, shows its rates only in a chart and says in words that the odds over longer periods have been less than 10%.

```figure
{
 "kind": "bar",
 "title": "Thematic funds worldwide that survived and beat a world share index",
 "sub": "Percent of the funds that existed at the start of each period, periods ending 30 June 2024",
 "unit": "%",
 "x": ["1 year", "3 years", "5 years", "10 years", "15 years"],
 "xName": "Period",
 "series": [
  {"name": "Survived and outperformed", "values": [18, 5, 16, 16, 9]}
 ],
 "labels": "all",
 "note": "Of the thematic funds on sale 15 years earlier, 60% had closed and 9% had survived and beaten the index. Morningstar gives about 16% for the five and ten-year periods together and about one in 20 for three years. For US funds alone: 22% over one year, 9% over three, 15% to 18% over longer periods, with 51% closed within 15 years.",
 "source": "Morningstar, Global Thematic Funds Landscape 2024 (October 2024)",
 "sourceUrl": "https://assets.contentstack.io/v3/assets/blt4eb669caa7dc65b2/bltdcc1650217a6ca47/6716663877dcca724419a5b0/Morningstar_Global_Thematic_Funds_Landscape_2024.pdf"
}
```

> [!warn] Three things stack up
> A thematic fund is usually launched after its theme has risen. It charges more than a broad fund. And its investors arrive later still, as the sector-fund gap shows. Each of the three can be measured separately, and all three point the same way.

## Concentration, liquidity and capacity

A fund that grows large while buying small companies ends up owning a large part of each one. That is easy on the way in. The question is what happens when investors leave.

**The arithmetic.** A fund owns 12% of a company with 100 million shares: 12 million shares. The share trades 1 million a day. If the fund can sell 20% of a day's volume without moving the price much, selling the whole position takes 60 trading days. Meeting withdrawals of a tenth of the fund takes 6 days in this one share, and the fund holds dozens like it (calculated here).

**What a mutual fund does.** It must pay leavers in cash within seven days, so it sells. If it sells what is easiest to sell first, the remaining investors are left with the hardest part. US rules stop a fund from buying more illiquid assets once they pass 15% of the fund. Illiquid means it could not be sold within seven days without moving the price ([SEC, 13 Oct 2016](https://www.sec.gov/newsroom/press-releases/2016-215)). A fund registered as diversified may not, for three quarters of its assets, own more than 10% of any one company's voting shares ([Investment Company Act, section 5](https://www.law.cornell.edu/uscode/text/15/80a-5)).

**What an ETF does.** It hands the shares themselves to the dealer who redeems. The fund never has to find a buyer. The dealer does, so the selling still reaches the market, and the ETF's own price falls with its holdings.

The evidence:

- **Size hurts.** Fund returns fall as the fund grows, before and after fees, and most of all for funds that buy small, thinly traded shares ([Chen, Hong, Huang and Kubik, 2004](https://ideas.repec.org/a/aea/aecrev/v94y2004i5p1276-1302.html)).
- **Forced sales move prices, and others trade ahead of them.** Funds with large outflows cut positions and push down the shares they hold in common. Because such selling is predictable, other traders sell first ([Coval and Stafford, 2007](https://ideas.repec.org/a/eee/jfinec/v86y2007i2p479-512.html)).
- **A US example of the worry.** In February 2021 ARK's funds, with $58 billion, owned 10% or more of at least 24 companies. Asked about it, Cathie Wood said the companies could scale quickly and that new listings would add choices ([Bloomberg, 16 Feb 2021, reprint](https://www.wealthmanagement.com/etfs/cathie-wood-risks-having-too-much-money-and-not-enough-stocks)). Her [profile](/research/cathie-wood) covers what followed.
- **A UK example of the outcome.** The Woodford Equity Income Fund stopped paying out in June 2019. Its value had fallen from more than £10.1 billion in May 2017 to £3.6 billion. According to the UK regulator, the Financial Conduct Authority (FCA), from July 2018 to June 2019 the fund sold mostly its easier-to-sell holdings and bought harder-to-sell ones, and at the suspension only 8% of its holdings could be sold within seven days. On 5 August 2025 the FCA published its decision to fine the manager, Neil Woodford, £5,888,800 and to ban him from senior management roles and from managing funds for retail investors, and to fine his firm £40 million. Woodford and the firm have referred the decision to the Upper Tribunal, which hears challenges to the regulator's decisions, where each will present a case. The FCA states that its findings are therefore provisional ([FCA, 5 Aug 2025](https://www.fca.org.uk/news/press-releases/fca-fines-over-woodford-equity-income-fund)). No tribunal decision in the case had been published by 28 November 2026, so the fines and the ban are not final.

## Leveraged and inverse ETFs

A **leveraged ETF** aims to return two or three times an index's move **for one day**. An **inverse ETF** aims to return the opposite of the day's move. Each resets every evening. Over more than one day the result is not two or three times the index, because each day's gain or loss is applied to a different amount.

**Two days.** An index rises 10%, then falls 9.09%, and is back at 100.

| | Start | After day 1 | After day 2 |
|---|---|---|---|
| Index | 100 | 110 | 100.00 |
| 2x fund | 100 | 120 | 98.18 |
| 3x fund | 100 | 130 | 94.55 |
| −1x fund | 100 | 90 | 98.18 |
| −3x fund | 100 | 70 | 89.09 |

The index went nowhere. Every leveraged and inverse fund lost money, the bull funds and the bear funds alike (calculated here).

```figure
{
 "kind": "line",
 "title": "Twenty choppy days: the index ends where it began",
 "sub": "Value of 100. The index alternates between +5% and −4.76%.",
 "zero": false,
 "x": ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"],
 "xName": "Trading day",
 "series": [
  {"name": "Index", "values": [100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100, 105, 100], "dash": true},
  {"name": "2x fund", "values": [100, 110, 99.5, 109.5, 99, 109, 98.6, 108.4, 98.1, 107.9, 97.6, 107.4, 97.2, 106.9, 96.7, 106.4, 96.3, 105.9, 95.8, 105.4, 95.3]},
  {"name": "3x fund", "values": [100, 115, 98.6, 113.4, 97.2, 111.7, 95.8, 110.1, 94.4, 108.6, 93.1, 107, 91.7, 105.5, 90.4, 104, 89.1, 102.5, 87.9, 101, 86.6]},
  {"name": "−3x fund", "values": [100, 85, 97.1, 82.6, 94.4, 80.2, 91.7, 77.9, 89.1, 75.7, 86.5, 73.5, 84, 71.4, 81.6, 69.4, 79.3, 67.4, 77, 65.5, 74.8]}
 ],
 "note": "Calculated here, before fees. With the index unchanged, the 2x fund is down 4.7%, the 3x fund 13.4% and the −3x fund 25.2%. The effect reverses in a steady trend: 20 days of +1% lift the index 22.0% and the 3x fund 80.6%. The funds are bets on direction and on smoothness at once."
}
```

**A real case.** From the end of 2021 to the end of 2023 the Nasdaq-100 (an index of 100 large companies listed on the Nasdaq exchange, mostly in technology) fell hard and recovered.

```figure
{
 "kind": "hbar",
 "title": "Two years, one index: an index fund and its two triple-leveraged relatives",
 "sub": "Total return, percent, 31 December 2021 to 31 December 2023",
 "unit": "%",
 "sign": true,
 "dp": 1,
 "rows": [
  ["Nasdaq-100 fund (QQQ)", 4.4, "2022: −32.6%; 2023: +54.9%"],
  ["3x daily fund (TQQQ)", -37.7, "2022: −79.1%; 2023: +198.1%"],
  ["−3x daily fund (SQQQ)", -51.9, "2022: +82.4%; 2023: −73.6%"]
 ],
 "note": "Calculated here from month-end prices adjusted for distributions. The index fund ended slightly up. The fund built to gain three times its daily rise lost more than a third, and the fund built to gain from its falls lost more than half. Over the whole of 2017 to 2025, a long rise, the 3x fund gained far more than three times the index fund.",
 "source": "Yahoo Finance, monthly adjusted closing prices",
 "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
}
```

The brokers' regulator gave earlier cases. From 1 December 2008 to 30 April 2009 an index of financial shares gained about 8%, the 3x fund on it fell 53% and the −3x fund fell 90%. Its notice says such funds are usually not suitable for retail investors who mean to hold them for more than one trading session ([FINRA Regulatory Notice 09-31](https://www.finra.org/rules-guidance/notices/09-31)).

Since 2020 an SEC rule has in effect capped new leveraged funds at twice the daily move of their index ([SEC, 28 Oct 2020](https://www.sec.gov/newsroom/press-releases/2020-269)). ETFs that double the daily move of a single share have multiplied since. In February 2026 there were 355 leveraged single-stock ETFs listed in the United States, and all but 80 of them had been launched since January 2025 ([Reuters, 24 Feb 2026, citing Morningstar data](https://www.zawya.com/en/capital-markets/equities/us-retail-investors-fuel-surge-in-leveraged-etf-trading-study-shows-xgh0fpth)). On 2 December 2025 the SEC posted nine near-identical letters telling providers that it would not go on reviewing applications for funds seeking more than twice the daily move, among them 3x and 5x funds on single shares. No 3x or 5x single-share ETF was listed in the United States at that date ([Bloomberg, 3 Dec 2025, reprint](https://www.wealthmanagement.com/etfs/sec-halts-high-leveraged-etf-plans-in-warning-over-risks)).

## Active ETFs and daily disclosure

Actively managed ETFs are the fastest-growing part of the industry. At the end of 2025 there were 2,385 of them against 1,985 index ETFs, so active ETFs are now the majority by number. By assets they are small: $1.4 trillion of $13.4 trillion, about 11% ([ICI data tables 11 and 12](https://www.icifactbook.org/26-fb-data-tables.html)). From 2021 to 2025, 191 mutual funds turned themselves into ETFs, and in 2025 the SEC began to let one fund offer both mutual fund and ETF share classes ([ICI Fact Book 2026](https://www.icifactbook.org/pdf/2026-factbook.pdf)).

The rule that lets most ETFs launch without individual permission has a condition: the fund must publish its full portfolio on its website every day ([SEC, 26 Sep 2019](https://www.sec.gov/newsroom/press-releases/2019-190)). A mutual fund publishes holdings quarterly, with a delay.

For an index ETF daily disclosure costs nothing, since the index is public anyway. For an active manager it means every trade is visible the next morning. A trade that takes several days to complete can then be seen half-finished, and other traders can buy or sell ahead of the rest. This is **front-running** in the loose sense: trading ahead of a buyer or seller whose intentions are known. The more a fund owns of a small company and the longer its trades take, the more this matters.

The SEC approved "semi-transparent" structures in 2019 that let an active ETF keep part of its portfolio private. Most active ETFs still publish everything daily ([SEC staff paper, Feb 2026](https://www.sec.gov/files/dera-fast-growing-mrkt-2602.pdf)).

## How to check a stock picker's record

A fund has a daily NAV, an auditor and a regulator. A stock picker on television, in a newsletter or on social media usually has none of the three. US law treats a publication that gives the same impersonal advice to everyone as publishing, not as investment advice: the Supreme Court held in 1985 that such newsletters need not register as advisers ([Lowe v. SEC](https://www.law.cornell.edu/supremecourt/text/472/181)). The rules that bind registered advisers, such as showing returns after fees and not showing a selected part of a portfolio without the whole ([SEC, 22 Dec 2020](https://www.sec.gov/newsroom/press-releases/2020-334)), do not apply to a commentator. Laws against fraud still do.

The incentives differ too. A fund firm is paid a percent of assets, so its income rises with the money it gathers, whatever the result against an index. A broadcaster or account is paid for attention: viewers, subscribers, clicks. Neither is paid directly for being right.

```figure
{
 "kind": "flow",
 "title": "Six questions for any claimed record",
 "steps": [
  ["Is it a portfolio or a list of picks?", "A portfolio has sizes, cash, selling dates and costs. A list of picks has none of them."],
  ["Against what, and with dividends?", "The benchmark must hold the same kind of shares, include dividends and cover the same dates."],
  ["Time-weighted or money-weighted?", "Time-weighted judges the picker. Money-weighted shows what followers' money earned."],
  ["What was left out?", "Closed funds, deleted posts, a start date chosen after the fact, the best calls shown and the rest not."],
  ["How many years, how many picks?", "A few years or a few dozen picks cannot separate skill from luck."],
  ["Who paid for it, and how is the picker paid?", "Fees on assets, subscriptions and advertising reward audience size."]
 ],
 "note": "A general checklist. Each step is explained below."
}
```

### A fair benchmark

A picker of fast-growing technology shares who is compared with the S&P 500 in a technology boom looks skilled. Compared with the Nasdaq-100 the same picker may not. The benchmark should be a fund the follower could have bought instead, holding the same kind of share, with dividends counted. Dividends alone added about 2 points a year to the S&P 500's return in the study described below (calculated here from its totals).

### Time-weighted for the picker, money-weighted for the follower

A model portfolio's return should be stated the way a fund's is: time-weighted, after costs, for stated dates. That measures the picker. It does not measure the audience. Followers of a public picker arrive the way fund investors do, after the calls that made the name, so their own result is the money-weighted one. The gap in sector funds, more than 4 points a year in the boom, is the nearest measured case.

### Picks announced and a portfolio held

A pick is a sentence. A portfolio is a set of decisions: how much, when to sell, what to do with cash. Four things separate them.

- **The price.** The record usually counts from the price when the pick was made. A follower buys later, often at the next open, after others have reacted.
- **The size.** A list treats every pick as equal. Followers do not buy every pick in equal amounts.
- **The exit.** Buy calls are announced. Sell calls are rarer, and a pick that is quietly dropped has no closing price.
- **Costs and taxes.** A list pays none.

One study could compare the two directly. Two Wharton researchers examined the Action Alerts PLUS portfolio, which Jim Cramer co-managed and which held many of the shares recommended on his television programme. From August 2001 to March 2016 it returned 64.5% in total. The S&P 500 returned 126.1% with dividends reinvested and 70.0% without. The portfolio gave its dividends to charity from 2005, so the second comparison is the closer one for most of the period. The authors traced most of the shortfall to the portfolio carrying less market exposure than the index, and noted that earlier studies of shorter periods before 2008 had found outperformance ([Hartley and Olson, 2016](https://molson2.github.io/assets/cramer.pdf)).

### Survivorship and selection

The fund industry closes its failures: two thirds of large-company funds did not last 20 years. A commentator's failures vanish more easily. An account can be deleted, a newsletter renamed, a record restarted from a better date. A firm can run several funds or accounts and advertise the one that worked. The test is whether the complete list of calls, with dates, was fixed in public before the results were known.

### Sample size and luck

**Streaks.** Suppose a picker has no skill and a 50% chance of beating the market in any year. The chance of beating it five years running is 0.5 to the power of 5, which is 3.1%. Among 1,000 such pickers, 31 are expected to have a five-year streak and about 1 a ten-year streak. Among 10,000 social media accounts the figures are 313 and 10. The chance that at least one of 1,000 skill-less pickers shows ten winning years in a row is 62% (calculated here).

**Years needed.** How far a portfolio strays from its benchmark from year to year is its **tracking error**. Average outperformance divided by tracking error is the **information ratio**. The t-statistic, the usual test of whether a result is more than luck (explained in the [quant primer](/research/quant-primer)), is the information ratio times the square root of the number of years. Reaching the usual pass mark of 2 therefore takes (2 ÷ information ratio) squared years.

```figure
{
 "kind": "bar",
 "title": "Years of record needed before skill can be told from luck",
 "sub": "Years for a t-statistic of 2, by information ratio (yearly outperformance divided by its year-to-year variation)",
 "x": ["0.2", "0.25", "0.33", "0.5", "0.75", "1.0"],
 "xName": "Information ratio",
 "series": [
  {"name": "Years needed", "values": [100, 64, 36, 16, 7.1, 4]}
 ],
 "labels": "all",
 "note": "Calculated here as (2 ÷ ratio) squared. A picker who truly beats the market by 2 points a year, with results that vary by 6 points around the benchmark, has a ratio of 0.33 and needs 36 years. One who beats it by 3 points needs 16 years. A ratio of 1.0 sustained for years is rare among professionals. The test assumes one picker examined once; choosing the best of many raises the bar, as the streak arithmetic shows."
}
```

Turned around: a picker with no skill and a tracking error of 6 points will still be 2 points a year or more ahead of the index after five years with a probability of 23%, and after ten years with 15% (calculated here). A five-year record of that size is what about one skill-less picker in four produces.

**Picks.** The same holds for a count of winning picks. To tell a true hit rate of 55% from a coin's 50% takes about 400 picks. For 60% it takes about 100 (calculated here).

### What the published studies found

| Who was studied | Finding | Source |
|---|---|---|
| Brokerage analysts' new recommendations | After buy calls shares drifted up a further 2.4%, briefly. After sell calls they drifted down 9.1% over six months. | [Womack, 1996](https://ideas.repec.org/a/bla/jfinan/v51y1996i1p137-67.html) |
| Analysts' consensus ratings | Buying the best-rated and shorting the worst-rated shares, rebalanced daily, earned more than 4% a year before costs and nothing reliable after them. | [Barber and co-authors, 2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i2p531-563.html) |
| 153 investment newsletters | No significant evidence of stock-picking skill, and no hot hands. | [Metrick, 1999](https://ideas.repec.org/a/bla/jfinan/v54y1999i5p1743-1775.html) |
| Buy recommendations on the television programme Mad Money | A large rise overnight, which reversed over the following months. Strongest in small shares. Sell calls had little effect. | [Engelberg, Sasseville and Williams, 2012](https://ideas.repec.org/a/inm/ormnsc/v58y2012i2p351-364.html) |
| Shares that catch individual investors' attention | Individuals are net buyers of shares in the news, with unusual volume or with an extreme one-day move. | [Barber and Odean, 2008](https://ideas.repec.org/a/oup/rfinst/v21y2008i2p785-818.html) |
| The shares most bought each day by users of the Robinhood app | An average return of −4.7% against the market over the next 20 days. | [Barber, Huang, Odean and Schwarz, 2022](https://ideas.repec.org/a/bla/jfinan/v77y2022i6p3141-3190.html) |
| Accounts giving share tips on a social network | 28% showed skill, 16% none and 56% negative skill. The last group had the most followers. | [Kakhbod and co-authors, 2023, working paper](https://ideas.repec.org/p/chf/rpseri/rp2330.html) |

Some detail on the television study. The authors' final version, dated October 2010, whose summary matches the published article, starts from 1,149 first-time buy recommendations made from 28 July 2005 to 9 February 2009 and measures the 826 for which all the data existed. Overnight the recommended shares rose 2.4% more than comparable shares on average. That extra return fell to less than 1% within 100 trading days. For the fifth of the picks that jumped most, a rise of more than 7% shrank to about 2% over the same 100 days. First-time sell recommendations moved prices by only 0.29% overnight ([Engelberg, Sasseville and Williams, authors' copy, Oct 2010](https://joeyengelberg.com/papers/cramer.pdf)). The larger figures often quoted, more than 3% overall and 6.7% for the smallest fifth of companies, come from a January 2009 draft that covered 331 picks from November 2005 to June 2006 ([draft, Jan 2009](https://doi.org/10.17615/che1-3655)). The paper's own summary credits the "retail attention hypothesis" of Barber and Odean: viewers buy what they have just heard about, and the price gives the gain back.

On the social media study: negative skill means that doing the opposite of the advice made money, 1.2% a month in the authors' test. It is one working paper on one network.

Market forecasts fare no better than stock picks. One long-running tally graded 6,582 public forecasts by 68 commentators and found 47.4% correct (see the [hedge fund primer](/research/hedge-fund-equity-primer)).

> [!warn] What the studies do and do not say
> They do not say that nobody on television or online can pick shares. They say that the average public pick has not beaten the market after costs, that the price reaction to a popular pick has tended to reverse, and that popularity has not been a sign of skill.

## What carries over

### Investing (years)

- **Cost is the one number known in advance.** A difference of 0.70 points a year took 13% of the final value over 20 years in the example.
- **The gap is smallest where the buying is automatic.** In broad US share funds investors kept 12.8 of 13.3 points a year, and in the largest category all of it. In the most volatile fifth of funds they kept 5.8 of 8.0. For an investor who adds to broad index funds on a schedule, this is evidence that the schedule itself does the work. Extra purchases after a strong run are the pattern that produced the loss in the worked example.
- **A record cannot be judged in a few years.** At ordinary levels of outperformance it takes 16 to 36 years to separate skill from luck. A decision to sit through a pullback in an index fund does not depend on that judgement. A decision to switch to last year's best fund does.

> [!test] Two hypotheses to check
> - For a personal account, the money-weighted return over the last five or ten years is below the time-weighted return of the funds held by more than the 0.4 points that Morningstar found for broad US share funds. If so, the timing of additions and withdrawals cost more than average.
> - Purchases made outside the regular schedule were made, on average, after the fund had risen more over the previous twelve months than before scheduled purchases, and earned less over the following twelve.

### Swing trading (days to weeks)

- **Thematic launches as a late-stage marker.** New specialised ETFs held shares that had already run up, and trailed by about 6 points a year for five years. A cluster of new funds in one theme is therefore a candidate sign that the theme's leading shares are late in their move. Launch dates are public in SEC filings and on fund websites, so the idea can be tested.
- **Crowded holdings are visible.** When one transparent fund owns more than 10% of several small companies, its daily holdings and its flows show when it is selling. Forced selling of this kind moves prices and is traded ahead of.
- **Leveraged funds held for days are bets on smoothness.** In 20 choppy days the 3x fund lost 13.4% with the index flat. In 20 steady days it made 80.6% against 22.0%. A multi-day position in such a fund needs the trend to continue without large reversals, which is a narrower claim than "the index will rise".

> [!test] Two hypotheses to check
> - In the six and twelve months after three or more ETFs on the same theme were launched within a quarter, the ten largest shares of the theme trailed the market, and did so more often than after quarters with no launches. The number of themes is small, so the result needs the caution of the sample-size section.
> - Shares in which a single daily-disclosing fund held more than 10% pulled back further, during weeks in which that fund had net withdrawals, than comparable leading shares without such a holder.

### Day trading (minutes to hours)

- **A gap caused by attention is a different gap.** The television study found a large overnight rise after a buy recommendation and a reversal afterwards. The buyers at the next open were the audience, and the app study found the most-bought shares down 4.7% against the market 20 days later. This fits 5-minute opening range breakout strategies as a filter question: whether the reason for the gap is new information about the company, such as earnings, or only a mention.
- **Leveraged funds trade with the day's move near the close.** A 3x fund with $100 of assets holds $300 of exposure. If the index rises 5%, exposure becomes $315 and assets $115, and the fund needs $345: it must buy $30 more before the next day (calculated here). After a fall it must sell. The trades are mechanical and their direction is known in advance.
- **ETF prices can leave their value at the open.** On 24 August 2015 a large S&P 500 fund traded more than 20% below its previous close. A stop order that becomes a market order fills at whatever price is there.
- **The sample-size arithmetic applies to a trader's own record.** Telling a 55% win rate from 50% takes about 400 trades. The table of required trades in the [quant primer](/research/quant-primer) gives the figures for other win rates and pay-offs in R (multiples of the amount risked on a trade).

> [!test] Two hypotheses to check
> - Among shares that gap up more than 3% at the open, 5-minute opening range breakouts to the upside reach a fixed target in R less often when the only identifiable cause is a media or social media mention than when the cause is an earnings report.
> - On days when a major index is up or down more than 2% by 15:30 New York time, the last 30 minutes continue in the same direction more often than on ordinary days.

## What to check before trusting a claim in this area

- **Fund against index.** Is the index the right one for the fund's kind of share, and does it include dividends?
- **After fees?** A return "before fees" is not a return anyone received.
- **Which funds are in the table?** If closed and merged funds are missing, the average is too high.
- **Fund return or investor return?** A fund's published figure is time-weighted. Ask what the average dollar earned, especially for a fund that grew quickly after its best years.
- **How long?** One to five years says little.
- **For a thematic fund:** when was it launched against the run of its theme, what does it charge against a broad fund, and how much of each small company does it own?
- **For a leveraged or inverse fund:** is the claim about one day or about a holding period? Only the first is what the fund promises.
- **For a stock picker:** is there a complete, dated list of every call, fixed before the results were known? Is the entry price one a follower could have had? Is there a portfolio or only picks?
- **For any streak:** how many others started, and how many of them would show the same streak by chance?
- **Incentive.** How is the person paid, and does that payment depend on being right?

## Sources

Sources are linked after each claim.

- **Primary:** the Investment Company Institute's 2026 Fact Book, its data tables, its fee report of March 2026 and its reports on ETFs; S&P Dow Jones Indices' SPIVA U.S. Scorecard and U.S. Persistence Scorecard, both the Year-End 2025 editions; SEC rules, press releases, investor guides and staff papers; FINRA Regulatory Notice 09-31; the Financial Conduct Authority's press release of 5 August 2025; Morningstar's Mind the Gap 2026 and its thematic fund reports of 2024 and 2025; the Supreme Court's opinion in Lowe v. SEC; the academic papers named in the text, read in the abstract or in the authors' working-paper version; Yahoo Finance prices.
- **Secondary:** InvestmentNews, The Idea Farm and a newsletter (Genuine Impact) on S&P's scorecards; State Street for capital gains distributions; reprints of Bloomberg reports on ARK and on the SEC's letters; a Reuters report for the count of leveraged single-stock ETFs.
- **Calculated for this primer:** the fee table and chart; the index share by year; the creation, capacity and time-weighted examples; the dollar values of the gap; all leveraged-fund examples and the returns of the three Nasdaq-100 funds; the streak, years-needed and picks-needed arithmetic.
- **Limits of this research.** S&P's website refused automated access, so its two Year-End 2025 scorecards were read in copies of the documents posted by an advisory firm; the links point to S&P's own pages. The Mid-Year 2026 figure is second-hand. The same headline figures appear in the [value investing primer](/research/value-investing-primer). The success rates for thematic funds are from Morningstar's 2024 edition, because the 2025 edition gives them only in a chart. The television study was read in the authors' final working-paper version of October 2010, not in the journal's typeset article. The social media study is a working paper that has not been through a journal's review. The count of leveraged single-stock ETFs is from a press report of Morningstar's data, as of February 2026. In the Woodford matter no hearing date and no ruling were found: a search of the tribunal decisions published on gov.uk on 28 November 2026 returned nothing, and the regulator's page had no update after August 2025. The year index funds passed half of fund assets, 2024, is on the institute's definition; other data providers draw the total differently.

This is a study of how funds and public stock picks work. It is not advice to buy or sell anything.
