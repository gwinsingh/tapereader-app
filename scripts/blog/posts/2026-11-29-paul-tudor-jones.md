---
title: "Paul Tudor Jones: decide the loss first"
date: 2026-11-29
updated: 2026-12-27
edition: 2
short: Paul Tudor Jones
tags: [research, profile, trader-styles, global-macro, technical]
summary: Trades futures on shares, bonds, currencies and commodities. Starts small, adds only to winners and caps the month. His rules on one card, and which of them held up.
hook: He is famous for the crash of 1987. The habit worth copying is duller. He decides what a trade, and a whole month, may cost him before either begins.
fit: Futures · days, sometimes longer · trends and turning points · swing and day traders
proof: 167 monthly results of one small staff fund, on file with the SEC. The famous figures of the 1980s are press and interview reports.
accent: "#1d4e89"
accentDark: "#8ab8ee"
cover: paul-tudor-jones-cover
coverAlt: A skyline over water, drawn from 167 monthly results of the small fund Paul Tudor Jones ran for his staff. Gains stand above the waterline, losses hang below it, and none reaches the dashed floor at minus 10%. The worst months of the S&P 500 in the same years are marked beside them, and the deepest go through the floor.
series: trader-styles
vault: Studies/35 Trader Styles/20 Profiles/Paul Tudor Jones
---

> [!short]
> - **How he makes money:** he forms a view on a market, waits until the price begins to agree, and buys a small first piece. He adds only when that piece is winning. Most trades last a few days.
> - **What he achieved:** a reported gain of 62% in October 1987, the month of the crash. The better evidence is quieter. A small fund for his own staff filed 167 monthly results, and none was a loss of 10%.
> - **What to copy:** the order of his decisions, with the loss first.
> - **What to handle with care:** his "five to one". A distant target does not make a good trade.

## One cotton trade taught him to start with the loss

In 1979 Paul Tudor Jones was a young broker holding about 400 contracts of July cotton for his clients. The price broke down and bounced. He bid for 100 more. He was showing off to the floor, he later told the writer Jack Schwager ([*Market Wizards*, 1989](https://archive.org/details/marketwizardsint00schw)).

A broker for the firm that owned most of the deliverable cotton sold them to him at once. Within a minute the price had fallen by the most it was allowed to fall in a day. The next morning it fell again before he could sell everything. His clients' accounts lost 60% to 70%, and he nearly quit. The error, he decided, was size.

Nine years later Schwager met him in a bad month. Jones was down about 6.5%, and the end was already decided. Another 3.5% and he would be out of every market until the month was over.

## He starts small and lets the market promote the trade

An opinion alone does not get his money. Jones once disliked crude oil during a rally, but the best oil trader he knew was still bullish. So he waited, and sold [short](def:short) only when the rally stalled and that trader got out.

He told Schwager that his best money came where markets turn. He tries for a turn several times, risking little each time, until the price proves him right or he changes his mind.

The first purchase is normally small enough that being wrong costs about 1% of the fund, and the exit is chosen with the entry. If the trade works, he may buy more, and the [stop](def:stop) for the whole position moves to the price of the first purchase. If it fails, he is out. If nothing happens in time, he is out as well, even without a loss.

He never adds to a loser. He also avoids large risk just before a scheduled report, which he calls gambling.

> [!card] His rules on one card
> | Moment | What he does |
> |---|---|
> | Before the trade | Waits until the price moves the way he expects |
> | First purchase | One unit: about 1% of the fund lost if it goes badly |
> | It goes wrong | Out at the stop, and smaller while he trades badly |
> | Nothing happens | Out. Trades usually last one to five days |
> | It goes right | Adds, and moves every stop to the first entry price |
> | Target reached | Sells most of it and lets the rest follow the trend |
> | Every morning | Asks whether he would want each position today |
> | A bad month | Out of everything before the loss reaches 10% |
>
> From his staff fund's [prospectus of 1996](https://www.sec.gov/Archives/edgar/data/861895/0000950130-96-002523.txt) and the interview of 1988. The order is ours.

## In October 1987 there was one day to act

In 1988 Jones gave credit to a chart of 1929. In 2014 he gave a simpler reason. His measure for everything is the average price of the last 200 days, and the market had already gone under it. Here are those days with the future hidden.

```figure
{
 "kind": "replay",
 "title": "October 1987 with the future hidden",
 "sub": "S&P 500, daily bars. The green line is the 200-day average",
 "symbol": "^GSPC", "name": "S&P 500", "from": "1987-07-01", "to": "1987-12-31", "start": "1987-08-25", "ma": ["sma200"], "fit": "all",
 "steps": [
  {"at": "1987-08-25", "ring": "c", "say": "The record: **{c}**. The index has gained 39% since New Year. The 200-day average is far below, at 285.63."},
  {"at": "1987-10-14", "say": "Wednesday, 14 October: {chg}, on a bad trade report and a plan in Congress to tax takeovers. Close {c}. The average is at 298.32, so the rule still holds shares."},
  {"at": "1987-10-15", "ring": "c", "say": "Thursday closes at **{c}**. The average is 298.60. For the first time in eleven months the index is under it, by half a point.", "ask": {"q": "Half a point under the line, after two bad days. What now?", "options": ["Sell tomorrow", "Wait for proof", "Buy the dip"], "best": null, "after": "Whoever waited for Friday's close sold at {c@1987-10-16}, already 5% lower. It was the last exit before Monday."}},
  {"at": "1987-10-16", "act": "sell", "ring": "c", "say": "Friday: **{chg}** on {vx} the usual volume. Funds with automatic selling programs should have sold $12bn of shares by now. They have sold less than $4bn."},
  {"at": "1987-10-19", "ring": "c", "say": "Monday: **{chg}**, close {c}. By his own account Jones buys back his short position at this close and buys more bonds than ever before."},
  {"at": "1987-12-04", "ring": "c", "say": "The lowest close, {c}. The rule stays out until June 1988 and buys back 6% under its selling price. What it gained was the one Monday it missed."}
 ],
 "source": "Yahoo Finance daily bars; Brady Report (1988) for the selling programs"
}
```

The warning came on Thursday evening, and on Monday the market fell 20.5%. By his account Jones bought more bonds than ever before in the last half hour of that day, expecting the central bank to supply money. When Jones had first sold short, and with what stop, has never been published.

**Held up, at a price.** Since 1950, holding the S&P 500 only above the line cut the worst fall from 55% to 22%, for about a point a year at today's dealing costs. Since 2014 it has cost more than five points a year. [What the rule cost](#what-did-the-200-day-rule-cost)

The tests in this note run a rule by itself. His judgement was not tested.

The line can also set the size of an index position. Since 2000 a normal day has been about twice as large under it, so half the usual size carries about the usual risk.

## The best proof is a small fund for his own staff

The legend rests on the 1980s, and no audited table of those years is public. In 1990 his firm opened a fund for its employees, and its filings had to print the result of every month.

```figure
{
 "kind": "bar",
 "title": "When the index had its worst months, his staff fund usually made money",
 "sub": "The ten worst months of the S&P 500 between July 1990 and May 2004, and the fund's result in the same month, percent",
 "unit": "%", "dp": 1,
 "x": ["8/98", "9/02", "8/90", "2/01", "9/01", "11/00", "7/02", "6/02", "3/01", "8/01"],
 "xName": "Month",
 "series": [
  {"name": "Tudor Fund For Employees", "values": [11.3, 1.6, 13.4, 2.4, 4.1, 8.3, -2.3, 5.8, 8.2, 5.9]},
  {"name": "S&P 500", "values": [-14.6, -11.0, -9.4, -9.2, -8.2, -8.0, -7.9, -7.2, -6.4, -6.4]}
 ],
 "note": "Index without dividends, month end to month end. The fund's figures are after its fees, which were about half of what other clients paid.",
 "source": "Tudor Fund For Employees L.P., prospectuses of June 2002 and June 2004; Yahoo Finance",
 "sourceUrl": "https://www.sec.gov/Archives/edgar/data/861895/000095013002004383/d424b3.txt"
}
```

From July 1990 to May 2004 one dollar became $12.70, against $4.19 in the S&P 500 with dividends. The deepest fall was 14.5%, against 47% for the index. He lost in 38 months of every 100. The average gain was 4.1% and the average loss 2.5%.

The later record is plainer. His main fund was reported to average about 26% a year from 1987 to 2007, and about 5% from 2008 to 2015 ([Morningstar India, quoting Bloomberg](https://www.morningstar.in/posts/38127/1/dont-focus-on-making-money,-but-protecting-what-you-have.aspx)). In 2008 it lost only 4.9%. But more than a quarter of it sat in loans and bonds that nobody would buy, and clients were stopped from taking their money out.

In 1996 his firm settled an SEC case over short sales made in 1994, without admitting or denying the findings. The order was lifted in 2007. [The exact status](#what-is-on-file-with-courts-and-regulators)

## Four habits to take, and one to handle with care

**Set the limits before the open.** One for the trade, one for the day, one for the month. By Schwager's account a fall of 1% to 2% in the whole account in one day could make Jones close everything. On an account of $50,000 his numbers would be about $500 for a trade, $500 to $1,000 for a day and less than $5,000 for a month.

**Held up.** The monthly limit was kept: in 167 filed months his staff fund never lost 10%, and the worst was −9.6%. [How far to trust the file](#how-good-is-the-record-of-the-staff-fund)

**Let the first purchase pay for the second.** Say a share is bought at 100 with a stop at 97. The risk is 3. A second lot at 104, with both stops at 100, risks 4. So the second lot can be about three quarters of the first, and the loss stays where it was. A gap overnight can still jump the stop.

**No clear difference.** On 9,566 breakouts [Jesse Livermore's similar ladder](/research/jesse-livermore) did no better than half the position bought at once. It still keeps a trade that fails at once small.

**Get smaller when trading badly.** After a losing month his staff fund's next month moved 2.7% on average, up or down. After a winning month it moved 4.0%.

**No clear difference.** Opening breakouts taken after three or more straight losses did about as badly as the rest. [Both tests](#does-it-pay-to-trade-smaller-after-losses)

In a simulation smaller size helped when the edge itself came and went, and cost profit when the losses were plain bad luck. From inside a losing run the two look the same.

**Treat every position as if it had been bought last night.** The only question each morning is whether he would want the position today, whatever he paid for it.

**Not tested here.** The box further down shows how to check it in a trade log.

**With care: aim for five to one.** Jones tells students to take only trades that can make five times what they risk. One win in six then breaks even before costs. But a price that only wanders also gets there, before the stop, about one time in six.

**Did not hold up as a bare rule.** Of 9,920 opening breakouts since 2016, one in 39 made five times its risk that day, and no other target did better. [The count](#does-five-to-one-work)

Even with an edge it is hard to sit through. At one win in five, ten losses in a row are close to certain somewhere in a hundred trades.

## He is most afraid after a good run

Jones told Schwager that his worst losses came after his best stretches, when he had begun to think that he knew something. To do well, he said, he has to be frightened. So every day he assumes that each of his positions is wrong, and he knows beforehand at which price he will be out.

**After a loss** the temptation is to win the money back with a bigger trade. When a losing position makes him uneasy, he gets out, because he can always buy it again.

How to carry a loss he learned from his first teacher, Eli Tullis. Rain ended a drought while Tullis held a huge position in cotton, and the price fell by its daily limit. Tullis came to lunch smiling. In 2026 Jones still called this the main thing Tullis taught him ([podcast](https://podscripts.co/podcasts/invest-like-the-best-with-patrick-oshaughnessy/paul-tudor-jones-lessons-from-50-years-in-markets-invest-like-the-best-ep470)).

**When the market disagrees** he turns, even in public. After the crash of 1987 he was sure that a depression would follow. In 2026 he called that "maybe the worst macro call in my life". When Schwager first met him, in 1988, he was short about 2,000 S&P futures. Two weeks later he was bullish, because the market had not fallen when it should have.

> [!test] Try this for ten evenings
> Beside every open position write one word: would it be bought at tonight's close, yes or no? Where the answer is no, write the exit price next to it. Day traders can ask at a fixed hour instead, such as 11:00.
>
> After ten evenings, compare what the "no" positions earned from then on with the rest.

**Read next.** [Stan Druckenmiller](/research/stan-druckenmiller) makes larger bets and turns as fast. [Linda Raschke](/research/linda-raschke) takes shorter trades, planned the evening before. [Jesse Livermore](/research/jesse-livermore) also added to winners, with rules for each trade and none for the whole account.

## Under the hood

Tested: the 200-day rule on 98 years of the S&P 500, five to one on 9,920 opening breakouts, smaller size after losses in a simulation, and the 1929 chart against the rest of the market's early history. Not tested: his judgement, his choice of markets, and any trade of his own, because no trade log of his is public.

### How good is the record of the staff fund?

Good for what it is. Tudor Fund For Employees filed 167 monthly results after fees, from July 1990 to May 2004. The worst is the first, −9.62% in July 1990. After that no month lost more than 8.01%. It made 20% a year, at about half the firm's usual fee rates. Of all 156 spells of twelve months in a row, 150 ended with a gain.

In the ten worst months of the S&P 500 the index lost 8.8% on average and the fund gained 5.9%. Much of the total came in few months: without its ten best, 20% a year becomes 10.6%. This is a small side fund, and his main fund has no such table in public.

> [!evidence] How far to trust these numbers
> **What they are.** Monthly rates of return after fees, printed in the fund's prospectuses: July 1990 to 1998 in the [prospectus of June 2002](https://www.sec.gov/Archives/edgar/data/861895/000095013002004383/d424b3.txt), 1999 to May 2004 in [that of June 2004](https://www.sec.gov/Archives/edgar/data/861895/000119312504105259/d424b3.htm). The [1996 prospectus](https://www.sec.gov/Archives/edgar/data/861895/0000950130-96-002523.txt) says that the table itself is not audited; the fund's yearly accounts were. All 15 yearly figures were recomputed from the months, and each agrees to within 0.03 points.
>
> **What they hide.** They run from month end to month end. A deeper fall inside a month would not show.
>
> **Whose trading.** The 2004 prospectus calls Jones "the sole manager of the Partnership's assets since its inception". The one of 1996 allows that other traders of the firm may trade a portion.
>
> **Why the flagship is a different story.** This fund was small, $11.7m in 1996 and $69.5m in 2004. It paid 2% of assets and 12% of profits, about half the firm's normal rates, so outside clients earned less from the same trades. In 2000 it made 23.7%; the flagship, Tudor BVI Global, was reported at 11.6%. The two are related and are not the same.
>
> **Where it stops.** The firm ended the fund's duty to report in [March 2005](https://www.sec.gov/Archives/edgar/data/861895/000094787105000626/f15-15d_031105.txt). Nothing here says how it did in 2008.
>
> **The index.** Month-end closes of the S&P 500. The correlation of the monthly results with the index is −0.34. Jones said in 2026 that the flagship's figure over 40 years is −0.12 ([podcast transcript](https://podscripts.co/podcasts/invest-like-the-best-with-patrick-oshaughnessy/paul-tudor-jones-lessons-from-50-years-in-markets-invest-like-the-best-ep470)).

### What happened to the main fund after the famous years?

The triple-digit years ended decades ago. Schwager wrote that $1,000 put into the Tudor Futures Fund in September 1984 was worth $17,482 by October 1988. The fund started with $1.5m. For the flagship, only some years were ever reported.

```figure
{
 "kind": "hbar",
 "title": "The flagship's years that were reported",
 "sub": "Tudor BVI Global, percent a year as printed in the press. Years without a bar were not found",
 "unit": "%", "dp": 1, "sign": true,
 "rows": [
  ["1987", 125.9, "after fees; fund not named"],
  ["1990", 87.4, "as Japan's market fell"],
  ["2000", 11.6, "the worst year until then"],
  ["2007", 7.0, "after fees"],
  ["2008", -4.9, "withdrawals frozen in December"],
  ["2013", 14.3, "investors' figure"],
  ["2014", 3.5, ""],
  ["2015", 1.4, ""],
  ["2025", 4.6, ""]
 ],
 "highlight": ["2008"],
 "note": "That the first two bars belong to this fund is an inference: the New York Times calls it his main hedge fund.",
 "source": "New York Times (2014); Forbes (2006); Institutional Investor (2008, 2026); CNBC (2016)",
 "sourceUrl": "https://web.archive.org/web/20140706204621/http://dealbook.nytimes.com/2014/03/05/after-a-dazzling-early-career-a-star-trader-settles-down/"
}
```

In 2008 the loss was small and the failure was large. About 29% of the flagship sat in corporate bonds and emerging-market loans that nobody would buy, and in December the firm stopped withdrawals ([Bloomberg report, reproduced by Market Folly](https://www.marketfolly.com/2008/12/tudor-investment-corp-halts-withdrawals.html)). Tullis had taught him to leave while the market allows it.

The firm's money peaked at $20.8bn, fell to $7.2bn by 2018, and is put at about $17bn today ([Forbes](https://www.forbes.com/profile/paul-tudor-jones-ii/)). He is 72 and still its chief investment officer.

> [!evidence] The long record, source by source
> **The 1980s.** Schwager gives 99.2% for 1986 and 62% for October 1987, and writes of five triple-digit years in a row, with 1986 just short.
>
> **1987 has two figures.** About 200% is the older Tudor Futures Fund (Borish in 2017; [Forbes, 2006](https://web.archive.org/web/20070401100959/http://www.forbes.com/lists/2006/10/L6IH.html)). The 125.9% after fees in the [New York Times of 2014](https://web.archive.org/web/20140706204621/http://dealbook.nytimes.com/2014/03/05/after-a-dazzling-early-career-a-star-trader-settles-down/) comes from material for investors in the flagship.
>
> **The average, as it was reported.** 24.2% a year since 1986 in [December 2007](https://www.investmentnews.com/alternatives/tudor-clients-take-bite-out-of-raptor/12926), close to 19.5% by late 2013, 18% by [August 2016](https://fortune.com/2016/08/17/this-billionaires-hedge-fund-is-said-to-be-laying-off-15-of-staff/). None of these reports says whether the average is compounded. The New York Times calls 2008 its only losing year up to 2013.
>
> **2024 and 2025.** Institutional Investor gives 6.5% for [2024](https://inv.institutionalinvestor.com/article/2ekchq8rll8mbbn2glq80/hedge-funds/the-rich-list-the-24th-annual-ranking-of-the-highest-earning-hedge-fund-managers), without naming the fund, and 4.6% for the flagship in [2025](https://www.institutionalinvestor.com/article/hedge-funds/rich-list-institutional-investors-25th-annual-ranking-highest-earning-hedge), when the firm's own capital made 10%.
>
> **The employees' fund by year, after its reduced fees**, beside the S&P 500 with dividends:
>
> | Year | Fund | S&P 500 |
> |---|---|---|
> | 1990, from July | 25.4% | |
> | 1991 | 20.1% | 30.5% |
> | 1992 | 34.0% | 7.6% |
> | 1993 | 1.9% | 10.1% |
> | 1994 | 6.9% | 1.3% |
> | 1995 | 30.3% | 37.6% |
> | 1996 | 9.5% | 23.0% |
> | 1997 | 27.1% | 33.4% |
> | 1998 | 34.1% | 28.6% |
> | 1999 | 7.4% | 21.0% |
> | 2000 | 23.7% | −9.1% |
> | 2001 | 25.8% | −11.9% |
> | 2002 | 21.3% | −22.1% |
> | 2003 | 9.4% | 28.7% |
> | 2004, to May | 7.1% | |
>
> In seven of the 13 full years the index did better. The fund won by not losing: it had no down year.
>
> **Grade B.** The employees' fund is documented month by month in filings. The flagship's figures come from good newspapers quoting investor documents, and most of its years are missing.

> [!more] Clients, fees and the man against the firm
> The oldest share class paid 4% of assets and 23% of profits. In 2016 clients withdrew about $2bn, the main class was cut from 2.75% and 27% to [2.25% and 25%](https://www.fa-mag.com/news/tudor-cuts-fees-on-biggest-hedge-fund-to-keep-investors-27103.html), and about 15% of the staff left. Jones wrote to clients that he would direct more than half of the flagship himself ([Institutional Investor](https://www.institutionalinvestor.com/article/2bsxx414u16x5rqls6eps/portfolio/the-morning-brief-paul-tudor-jones-on-how-to-get-back-on-track)). Two years before, investors had told the New York Times that he accounted for about a fifth of its positions, among 35 portfolio managers. The flagship is the record of a firm.
>
> The firm employs 483 people ([Form ADV, November 2026](https://reports.adviserinfo.sec.gov/reports/ADV/159792/PDF/159792.pdf)). That form shows $106.8bn, a gross figure that counts borrowed money.

### What did the 200-day rule cost?

The rule that Jones gives to people who do not trade is one sentence: get out of anything that closes under its 200-day average. The version tested holds the S&P 500 above the line and Treasury bills under it, from the end of 1928.

```figure
{
 "kind": "story",
 "title": "One dollar with the rule and without it",
 "sub": "S&P 500 with dividends, year ends 1928 to 2026, log scale",
 "source": "Computed from Yahoo Finance daily closes, Shiller's dividends and Federal Reserve bill rates",
 "graphic": {
  "kind": "line", "unit": "$", "log": true, "xName": "Year",
  "x": ["1928","1929","1930","1931","1932","1933","1934","1935","1936","1937","1938","1939","1940","1941","1942","1943","1944","1945","1946","1947","1948","1949","1950","1951","1952","1953","1954","1955","1956","1957","1958","1959","1960","1961","1962","1963","1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025","2026"],
  "series": [
   {"name": "200-day rule", "values": [1,1.09,1.13,1.16,0.914,0.923,0.964,1.51,2.01,1.82,2.17,1.87,1.71,1.66,1.85,2.23,2.46,3.35,3.34,3.27,3.3,3.8,4.56,5.68,6.37,6.3,9.61,12.6,12.3,12.6,16.6,17.2,16.6,21.1,21.3,26.2,30.4,33.4,33.1,38.3,42.2,41.7,48.4,50.4,59.5,55.9,60.3,65,76.1,74.4,78.5,83.4,108,107,141,169,183,230,261,315,334,439,402,506,527,580,549,755,888,1180,1430,1570,1330,1370,1350,1720,1790,1840,1990,1860,1890,2170,2250,2160,2400,3180,3510,3090,3330,4050,4060,4610,5250,6750,5660,6160,7690,8460,8510]},
   {"name": "Always invested", "values": [1,0.913,0.685,0.388,0.364,0.554,0.553,0.816,1.08,0.701,0.928,0.921,0.831,0.732,0.887,1.12,1.34,1.82,1.67,1.76,1.85,2.19,2.85,3.55,4.2,4.16,6.34,8.34,8.89,7.92,11.4,12.7,12.8,16.2,14.8,18.1,21.1,23.7,21.3,26.4,29.3,26.8,27.9,31.9,37.9,32.3,23.7,32.6,40.3,37.3,39.6,46.9,62.1,58.9,71.6,87.7,93.1,123,145,153,178,234,226,295,318,350,354,487,598,797,1020,1240,1130,994,774,995,1100,1160,1340,1410,888,1130,1300,1320,1530,2020,2300,2330,2600,3170,3030,3980,4710,6070,4960,6270,7830,9230,10100]}
  ]
 },
 "steps": [
  {"say": "Ninety-eight years, one dollar. The rule ends with **$8,500** and holding with **$10,100**. That is 9.7% and 9.9% a year, after 0.1% for each of 591 switches.", "focus": null},
  {"say": "The crash of 1929 to 1932 made the rule's name. The holder lost **84%**. The rule lost 13% on the same way down.", "focus": {"from": "1928", "to": "1932"}},
  {"say": "The bill came in the recovery. In 1933 the rule sold in March and bought back a month later, **26% higher**. By that April it was down 52% itself.", "focus": {"from": "1932", "to": "1934"}},
  {"say": "From 2000 to 2009 shares went nowhere, twice. The rule made **38%** and holding lost 9%.", "focus": {"from": "1999", "to": "2009"}},
  {"say": "Since then falls have been short and rebounds fast, the worst weather for it. Money in the index grew **ninefold**, with the rule fourfold.", "focus": {"from": "2009", "to": "2026"}}
 ]
}
```

Over the whole period it cut the worst fall from 84% to 52%. At today's dealing costs it gave up 0.2 points a year; with a rough charge for the higher costs of earlier decades, 1.6. Since his advice was printed in November 2014, $10,000 has become $24,400 with the rule and $44,300 without.

Of its 295 exits, 215 were bought back at a higher price. Ten saved more than 10%, and those ten made the rule. For investing, it suits someone who would otherwise sell at the bottom. For someone who can sit still, history paid more for sitting. Checking the line once a month did as well as checking it every day.

> [!more] Why the rule adds so little: the wild days live under the line
> Jones's own claim is modest: the rule keeps an investor from losing everything. It beat holding in 33 of 98 calendar years.
>
> A normal day moves the index by 0.6% either way when it is above the average, and by twice as much when it is below (since 2000; in earlier decades the gap was a third to a half). Seventeen of the 20 worst days since 1950 came from under the line. So did all 20 of the best. The rule misses the best days and the worst ones together.
>
> **The older costs.** The figures above charge 0.1% a move to every year since 1928. Dealing used to cost many times more. Assume 0.5% a move until 1975 and 0.25% until 2001, and the rule makes 8.3% a year against 9.9% for holding, with a worst fall of 56%.

> [!evidence] How the rule was run, and what changes the result
> After a close under the average of the last 200 closes, the money moves to three-month Treasury bills at the next day's close; after a close above it, back again. Dividends are spread over the year. Each move costs 0.1%. Tax is left out, and it would hurt the rule: it sells often.
>
> | Version, 1929 to 24 December 2026 | A year | Worst fall | Exits | Bought back higher |
> |---|---|---|---|---|
> | Always invested | 9.87% | −84% | | |
> | The rule | 9.67% | −52% | 295 | 215 |
> | Without costs | 10.34% | −52% | 295 | 215 |
> | Cost of 0.25% a move | 8.69% | −54% | 295 | 215 |
> | Cost of 0.5% to 1975, 0.25% to 2001, then 0.1% | 8.31% | −56% | 295 | 215 |
> | Sell only when 1% under the line | 9.86% | −50% | 174 | 132 |
> | Look only at month ends | 9.90% | −48% | 72 | 54 |
> | 150 days | 9.43% | −38% | 386 | 263 |
> | 250 days | 9.07% | −43% | 249 | 193 |
> | Cash earns nothing | 8.47% | −53% | 295 | 215 |
>
> | Period | The rule, a year | Always invested | Worst fall, rule | Worst fall, index |
> |---|---|---|---|---|
> | 1929–1949 | 6.6% | 3.8% | −52% | −84% |
> | Since 1950 | 10.5% | 11.6% | −22% | −55% |
> | 1970s | 7.2% | 5.8% | −17% | −45% |
> | 1990s | 13.4% | 18.0% | −13% | −19% |
> | 2000s | 3.3% | −1.0% | −22% | −55% |
> | 2010s | 7.8% | 13.5% | −18% | −19% |
> | 2020 to 2026 | 9.2% | 14.3% | −22% | −34% |
>
> **A question from the first edition of this note, answered.** Waiting for a close 1% under the line removes four exits in ten and leaves the protection as it was. Looking only once a month does as well with a quarter of the trades. The differences are small enough to be luck; that both work is a sign that daily precision adds nothing.
>
> **Limits.** The earlier costs in the table are assumptions, not measured. Prices before 1957 are those of a 90-share index. No index fund existed before the 1970s. Bill rates before 1934 are yearly figures from [Aswath Damodaran](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html).

> [!more] 2022, when one exit mattered and nine cost money
> Between January 2022 and March 2023 the index crossed the line so often that the rule sold ten times. Trading at the close of the signal day, nine of the ten were bought back between 0.0% and 3.0% higher, and together they cost 11.0%. The tenth, on 8 April 2022 at 4,488.28, was bought back on 30 November at 4,080.11, 9.1% lower. The lowest close between them was 3,577.03.
>
> From the end of September 2021 to the end of June 2023 the rule made 1.1% and holding 3.3%, with worst falls of 19.7% and 25.4% (prices only, no costs). With each trade one day later, the rule lost 3.2%. A slow decline that keeps coming back to the line is the worst case for it.

### Did the 1929 chart predict the crash?

It was a poor guide. Before the crash his research director, Peter Borish, laid the 1980s market over the 1920s, and a film for public television, "Trader", shows Jones with the chart. Here the old year can be moved. Slide it, and see how often history looks like 1987.

```figure
{
 "kind": "custom",
 "module": "paul-tudor-jones-overlay",
 "title": "Slide any year of history under 1987",
 "sub": "Blue: the old year. The other line: the S&P 500 in the year to its record of August 1987, and the crash. Record = 100",
 "height": 716,
 "alt": "Two lines on one chart. The S&P 500 in the year to August 1987 is compared with an older year that the reader can slide from 1928 to 1986. The year to the peak of 1929 fits with a correlation of about 0.9. Many other years fit as well or better, and most of them were not followed by a crash.",
 "data": {},
 "table": {
  "head": ["The year that ended in", "Fit of the levels", "S&P 500, next 60 sessions"],
  "rows": [["June 1955", "0.97", "+11.9%"], ["May 1983", "0.96", "−3.1%"], ["December 1954", "0.96", "+6.8%"], ["February 1936", "0.96", "−4.0%"], ["August 1964", "0.94", "+4.6%"], ["September 1929", "0.91", "crash"]]
 },
 "note": "Built for this note; Borish's own chart is not public. The figure uses every fifth close, the text every close, so the two can differ by a hundredth or two.",
 "source": "Computed from Yahoo Finance daily closes of the S&P 500 and its predecessor",
 "sourceUrl": "https://finance.yahoo.com/quote/%5EGSPC/history"
}
```

The year to the peak of 1929 matches with a [correlation](def:correlation) of 0.91, where 1 is a perfect match. But about one stretch in nine of the market's earlier history fits at least as well, and after most of them nothing special happened. Any two lines that rise steadily look alike. Compare the daily moves, and the 0.91 becomes 0.11.

> [!more] The count behind "one in nine", and what the chart did to Jones
> Leave out 1929 itself, and 14,028 other stretches of 250 sessions ended before September 1986. Of these, 1,616 fit as well or better, in 14 separate episodes. The best match ended in June 1955, and the market then rose 12% in sixty sessions. After 6% of the look-alikes the index fell 10% or more within sixty sessions. After all stretches the figure is 15%.
>
> Sebastian Mallaby, a historian of hedge funds, reports that Borish admitted adjusting the data to make the lines fit, and that his chart put the crash in the spring of 1988 ([*More Money Than God*, 2010](https://www.penguinrandomhouse.com/books/301223/more-money-than-god-by-sebastian-mallaby/)). A trader who obeyed it would have been caught by October.
>
> Then the chart fooled Jones too: it was behind his forecast of a depression. The index was at a new high within two years. Expecting mass poverty, he had called some friends and started a charity to fight it. The Robin Hood Foundation is still at work in New York. A wrong forecast built it.

> [!evidence] The test: does the closest look-alike in history predict anything?
> For the last session of each month from January 1950 to 2026, 921 in all, a script found the earlier stretch of 250 sessions with the highest correlation, and took what followed it as the forecast for the next 60 sessions.
>
> - A close look-alike is nearly always there: the median best fit is 0.92.
> - The forecast had the direction right in **58.0%** of cases. Always saying "up" was right in **65.5%**.
> - The correlation between forecast and result is 0.07.
> - When the look-alike said "down", the market fell in 40% of cases; when it said "up", in 31%. A faint signal may be there. The periods overlap, so it is weaker than it looks.
>
> After the 1,616 stretches that fit 1987 at least as well as 1929 does, the index was higher 60 sessions later in 67% of cases, against 59% for all stretches. The stretches overlap, so these are 14 episodes and not 1,616 separate cases.
>
> **If 1929 is given its best alignment**, ending on 20 August with a fit of 0.93, there are still 610 other stretches, in 11 episodes, that fit as well: one in 23.
>
> **Limits.** One method of matching, on closing levels. For 1929 the series has no Saturday sessions and puts the highest close on 16 September; other sources may differ. Statisticians call the trap spurious regression ([Granger and Newbold, 1974](https://ideas.repec.org/a/eee/econom/v2y1974i2p111-120.html)).
>
> **What an overlay is good for.** It helps a trader imagine a sequence and prepare for it. Jones stopped trusting this one in 1988, when the market failed to follow, and he bought. He still likes the tool: his letter of May 2020 compares bitcoin with gold in the 1970s.

### What could be known on the Friday before the crash?

A great deal, by traders who watched other people's selling. Large funds had bought "portfolio insurance", computer programs that sold futures as prices fell. By Friday evening they were at least $8bn behind their own schedule. The official inquiry says that a small number of aggressive traders could see this and sold first ([Brady Report, January 1988](https://pages.nes.ru/aobizhaeva/BradyReport_1988_on_market_crash.pdf)). It names none of them.

Jones has given this reason as well. In 2010 he said the danger from the insurers had been obvious to him a month before ([speech](https://aletteraday.substack.com/p/letter-60-paul-tudor-jones-2010)). In 2026 he put the crash down to portfolio insurance entirely.

> [!evidence] Four explanations in 38 years, and what each one is worth
> | When | What he, or his firm, said | What the record shows |
> |---|---|---|
> | 1988, to Schwager | A collapse expected since mid-1986; the 1929 comparison; record volume on Friday; a weekend threat to let the dollar fall | From mid-1986 the index first rose 34%. A short seller who acted on the first view had to survive that |
> | 2010, in a speech | Portfolio insurance made it "an accident waiting to happen", and he had written so a month before | Fits the Brady Report. The text he mentions was not found |
> | 2014, to Tony Robbins | The market was under the 200-day average; at the top he held nothing | True from Thursday's close, by half a point |
> | 2017, his research director Peter Borish | 1987 looked almost identical to the 1920s; the firm expected Monday | Said 30 years later ([Bloomberg](https://www.bloomberg.com/news/features/2017-10-16/black-monday-at-30-wall-street-remembers-the-1987-stock-market-crash)) |
>
> They do not exclude each other. The date of his first short sale, its size and its stop have never been published, so nobody can say how early he was.
>
> **Much of the gain was bonds.** He bought them in the last half hour of Monday, reasoning that the Federal Reserve would have to supply money. It said so [the next morning](https://www.federalreserve.gov/pubs/feds/2007/200713/200713pap.pdf). Borish said the bonds earned more in total than the index futures.
>
> **The Robbins interview** was read in two published excerpts that agree ([one](https://trendfollowing.com/paul-tudor-jones), [two](https://stansberryresearch.com/dailywealth/why-you-dont-need-to-predict-the-exact-peak-in-stocks)), and not in the book.

### Does five to one work?

Not by itself. The count uses a common setup, the [breakout](def:breakout) from the first five minutes of trading. It must end the same day, which gives a distant target less time.

```figure
{
 "kind": "hbar",
 "title": "One opening breakout in 39 ran to five times its risk",
 "sub": "9,920 breakouts from the first five minutes, January 2016 to December 2026. Percent that reached each distance before the stop or 15:55",
 "unit": "%", "dp": 1,
 "rows": [
  ["1R", 42.1, "one times the risk"],
  ["2R", 19.0, ""],
  ["3R", 9.0, ""],
  ["4R", 4.6, ""],
  ["5R", 2.6, "253 trades"],
  ["10R", 0.4, ""]
 ],
 "highlight": ["5R"],
 "note": "Bought one cent above the high of the first five minutes, in the morning's busiest gapping stocks. Stop at the low of those five minutes. Every breakout is counted, with no selection.",
 "source": "Computed from one-minute bars (Alpaca)"
}
```

Selling at one, two, three or five times the risk, or only at the end of the day, gave the same average result: zero before costs, and a loss of 0.08[R](def:r) a trade after them. This bare breakout had no edge, and no target could give it one. His time stop was tried on the same trades. Selling those that were not ahead after 30 minutes saved nothing.

With a real edge the target is still hard to live with. The first two buttons below earn the same on average, 0.2R a trade.

```figure
{
 "kind": "sim",
 "model": "trades",
 "title": "A thousand accounts that trade five to one",
 "sub": "Each line is one account taking the same kind of trade again and again",
 "say": "Start at one win in five. Then compare it with two to one, and with a win rate of 17%.",
 "params": {
  "win": {"value": 20, "min": 10, "max": 60, "step": 1},
  "payoff": {"value": 5, "min": 1, "max": 8, "step": 0.5},
  "risk": {"value": 1, "min": 0.25, "max": 5, "step": 0.25},
  "n": {"value": 200, "min": 50, "max": 500, "step": 50}
 },
 "presets": [
  ["Five to one, 20% wins", {"win": 20, "payoff": 5, "risk": 1}],
  ["Two to one, 40% wins", {"win": 40, "payoff": 2, "risk": 1}],
  ["Five to one, 17% wins", {"win": 17, "payoff": 5, "risk": 1}],
  ["Five to one, 5% risked", {"win": 20, "payoff": 5, "risk": 5}]
 ]
}
```

At one win in five, ten losses in a row come up somewhere in a hundred trades with a chance of 93%. At two to one, with 40% winners, the chance is about one in five.

> [!more] Why so few got there, and what a losing run looks like
> Half of these trades were stopped out. Almost all the rest ran out of day, on average 0.8R ahead. The stop was typically 3% below the entry, so 5R asked the stock for another 15% before the close. The loss of 0.08R is after 0.1% on the way in and out, give or take 0.04R. A trader who picks among such stocks may do better or worse, and only a log can say.
>
> "Five to one means I'm risking one dollar to make five," Jones told Robbins ([excerpt](https://trendfollowing.com/paul-tudor-jones)). At that ratio he can be wrong four times out of five and still gain a little. With 20% winners, even fifteen losses in a row somewhere in a hundred trades are an even bet.
>
> If prices only wandered, a target five times as far away as the stop would be reached first in one try out of six, which is exactly the break-even rate. The edge is the part above one in six.

> [!evidence] The breakout count: rules, results by target, and two more of his rules
> **Rules, fixed before the first run.** Each morning's 25 stocks with the most money traded before the open, without funds. Of these, stocks up 3% to 60% on the day before, at $5 or more, with at least $5m traded before the open. Buy the first trade above the high of 9:30 to 9:35, until 11:00. Stop at the low of the same five minutes. Out at 15:55. Trades with a stop closer than 0.5% are skipped. If one minute touches both stop and target, the stop counts.
>
> | Sell at | Reached | Average before costs | After costs |
> |---|---|---|---|
> | 1R | 42.1% | 0.00R | −0.08R |
> | 2R | 19.0% | 0.00R | −0.08R |
> | 3R | 9.0% | 0.00R | −0.08R |
> | 5R | 2.6% | 0.00R | −0.08R |
> | No target | | 0.00R | −0.08R |
>
> The error on each average is 0.01R to 0.02R, counting each day as one draw. At half the cost the 5R plan lost 0.04R.
>
> **His time stop, tried on the same trades.** After 30 minutes 3,027 open trades were not ahead. Selling them then lost 0.36R on average, and so did holding them. The 4,539 that were ahead stood at +0.73R and ended at +0.77R, which is no clear difference.
>
> **Smaller after losses, tried on the same trades.** On the first trade of each day, after three or more losses in a row (593 cases), the average was −0.11R. For all 2,325 first trades it was −0.09R. The error on the first figure is 0.06R, so these losses carried no visible news.
>
> **Limits.** Long trades only, and one simple trigger. Shares that were later delisted are included. A stop is filled at its price, or at the next minute's open if the stock has jumped past it; real fills in fast stocks are worse. Before 2020 the sample is thin, 1,253 trades. Twenty-two trades were read again from the raw bars with a second program, and all agreed.

### Does it pay to trade smaller after losses?

It depends on something nobody can see from inside a losing run. If the method is as good as ever, cutting size costs money, because the next winner arrives at the smallest size. If the edge itself comes and goes, the losses are news, and cutting size listens to them.

```figure
{
 "kind": "bar",
 "title": "Cutting size pays only when losses carry news",
 "sub": "Simulation: 200 trades, wins of 5R, 20% winners overall, 1% risked at first. Percent of the account",
 "unit": "%", "dp": 0, "labels": "all",
 "x": ["Steady edge: gain", "Steady edge: worst fall", "Edge comes and goes: gain", "Edge comes and goes: worst fall"],
 "series": [
  {"name": "Always 1%", "values": [41.0, 21.5, 41.0, 27.6]},
  {"name": "Halved after every 3 straight losses", "values": [24.8, 16.1, 36.1, 17.8]},
  {"name": "Always smaller, same average size", "values": [27.4, 14.9, 26.5, 18.8]}
 ],
 "note": "The middle one of 20,000 simulated accounts. In the changing case the win rate moves between 28% and 12%, in spells of about 40 trades. No costs. The rule returns to full size after a win."
}
```

On real prices there was no sign of news. The first opening breakout of a day after three or more straight losses (593 of them) lost 0.11R on average, against 0.09R for all 2,325 first trades. The gap is well within chance.

In the simulation, with a steady edge, the rule is worse than simply trading smaller all the time. When the edge comes and goes it keeps most of the gain and removes a third of the fall. The staff fund's months look like a trader who does this. Shuffle the 167 months at random, and a gap that wide between months after a loss and months after a gain appears about three times in a thousand.

> [!evidence] The simulation and the shuffle test, in numbers
> **Simulation.** 20,000 accounts of 200 trades. Losses cost 1R and wins pay 5R. The rule halves the risk after each third straight loss, to no less than an eighth, and returns to 1% after a win. Its average risk came out at 0.67% in the steady case and 0.65% in the changing one, and the third account always risked that amount.
>
> | Result after 200 trades | Middle gain | Bad case (1 in 10) | Middle worst fall |
> |---|---|---|---|
> | Steady edge, always 1% | 41.0% | −6.6% | 21.5% |
> | Steady edge, halving | 24.8% | −8.8% | 16.1% |
> | Steady edge, always 0.67% | 27.4% | −3.5% | 14.9% |
> | Changing edge, always 1% | 41.0% | −26.2% | 27.6% |
> | Changing edge, halving | 36.1% | −12.9% | 17.8% |
> | Changing edge, always 0.65% | 26.5% | −17.1% | 18.8% |
>
> With wins of 2R at a 40% win rate the same pattern appears and is much smaller.
>
> **The fund.** 104 months followed a gain and 62 followed a loss. Their average size was 3.99% and 2.67%, their standard deviation 4.8 and 3.6 points. In 20,000 shuffles of the 167 results a ratio this low came up in 0.3% of cases for the average size and 1.9% for the standard deviation. This fits the rule. It does not prove it: calm and wild markets also come in spells, and his best months tended to follow each other.

### What does his own fund say about the method?

The prospectus of 1996 describes it in more detail than any interview, with numbers. He was cautious about loss and bold about size: in 1987 up to 90% of customers' portfolios was in just three things, currencies, US Treasury bonds and the S&P 500.

```figure
{
 "kind": "flow",
 "title": "One idea, from the first try to the exit",
 "steps": [
  ["Wait until price agrees with the view", "Against the trend, a large position only where a clear stop exists and the chart shows strong signs of turning."],
  ["Buy one risk unit, with the exit already chosen", "One unit loses 1% of the fund in an average worst case for that market. Normally that is the limit for one market in a day; the range is 0.25% to 6%, and more in extreme markets."],
  ["Wrong: out, and smaller next time", "He told Schwager that he trades smallest when he trades worst."],
  ["Nothing happens: out", "Trades usually last one to five days. One that does not move in time is closed, even without a loss."],
  ["Right: add, and move every stop to the first entry", "A second position is normally added only when the first is in profit. The first can then lose only through a gap; the second risks the distance between the two."],
  ["Target reached: sell most of it", "The rest stays open and follows the trend."],
  ["Bad month: shrink everything", "The month has its own stop, before the loss reaches 10%."]
 ],
 "note": "The order is this note's arrangement of his rules.",
 "source": "Tudor Fund For Employees, prospectus of July 1996; Schwager (1989)",
 "sourceUrl": "https://www.sec.gov/Archives/edgar/data/861895/0000950130-96-002523.txt"
}
```

> [!more] The method as a card
> | Step | Rule | Where it comes from |
> |---|---|---|
> | Setup | A possible turn, or a trend that agrees with a view of the fundamentals | Interview, 1988; prospectus, 1996 |
> | Entry | Normally only when price already moves the expected way | Prospectus |
> | Stop | Fixed at the entry; plus a time limit | Both |
> | Size | A unit that loses 1% in an average worst case; normally one unit a market; less after losses | Prospectus; interview |
> | Add | Only to a winner; the stop for all moves to the first entry | Prospectus |
> | Exit | Most at a set target, the rest with the trend; half before an obvious level | Both |
> | Limit | No month down 10%; everything may go after a 1% to 2% loss in a day | Interview |
> | Review | Every morning, as if bought at last night's close | Interview |
>
> His summary in 1988: "The most important rule of trading is to play great defense, not great offense." No trade journal or model book of his is on record.

> [!more] Where he learned it, and the four ways out of a trade
> **The teacher.** Jones finished the University of Virginia in 1976. A relative in the cotton business, William Dunavant, sent him to Eli Tullis, a cotton speculator in New Orleans. Tullis traded so much that he could not leave when he wanted; he left when the market let him. In 2026 Jones still told the story of a weekend when rain ruined a huge position, and Tullis came to lunch smiling and flirted with his wife's friends ([podcast](https://podscripts.co/podcasts/invest-like-the-best-with-patrick-oshaughnessy/paul-tudor-jones-lessons-from-50-years-in-markets-invest-like-the-best-ep470)).
>
> **The floor.** From the autumn of 1980 he traded for himself in the cotton pit, with one losing month in three and a half years by Schwager's account. No public record confirms it. There he could see where other traders' stop orders lay. That edge went when the pits closed.
>
> **Selling before the obvious price.** If an old high is known to have stop orders just above it, he sells half below that price and half beyond it. He never tries to close a large position at the level itself.
>
> **Four exits.** The stop; the time limit; the stop on the whole account for the day or month; and the change of mind. By Schwager's summary a fall of 1% to 2% in total equity in one day could make him close everything. At their first meeting Jones was short about 2,000 S&P futures. Two weeks later he was bullish, because the market had not fallen when it should have.
>
> **What he avoids.** Adding to a loser, and large risk just before a scheduled report, which he calls gambling. He told Schwager that he is most afraid after a good run, because his worst losses came then.
>
> **Waiting for price.** He was bearish on crude oil during a rally, but the best oil trader he knew was bullish, so he waited. When the rally stalled and that trader closed his position, Jones sold short.
>
> **What changed by 2004.** The [later prospectus](https://www.sec.gov/Archives/edgar/data/861895/000119312504105259/d424b3.htm) no longer defines the risk unit or prints the 1% limit. The rules on adding, the stop at the first entry and the one to five days are still there.

> [!more] What cannot be copied
> - **The floor of 1980**, where a trader could see the stops of others.
> - **The network.** By his account he spoke almost every day with the best trader he knew in each market.
> - **The means.** Futures in every time zone, a staff of hundreds, commissions that once came to about 5% of clients' assets a year.
> - **The era.** Large trends in interest rates and currencies, and few funds to share them with.
> - **The temper.** Few people reverse a public position within two weeks. It has a limit of its own: in 2026 he said that sitting through a fall of 50% in Warren Buffett's place in 2008 would have been very hard for him, and that he does not think he has Buffett's calm and patience ([podcast](https://podscripts.co/podcasts/invest-like-the-best-with-patrick-oshaughnessy/paul-tudor-jones-lessons-from-50-years-in-markets-invest-like-the-best-ep470)).

> [!more] Four tests for a trade log and for prices
> - **How far do trades run?** Record the furthest point of each trade in R before its stop or the last possible exit. Then score each trade twice, with the exit used and with a sale at 5R. The target earns its place only if the second total is higher. In the count above one trade in 39 got there.
> - **Do losses carry news?** Compare the average result of the first trade after three straight losses with the average of all. If it is no worse, cutting size only costs. If it is clearly worse, it pays. In the count above it was no clearly worse: −0.11R against −0.09R.
> - **Does time carry news?** Take the trades that were not ahead after 30 minutes, or after three days for a swing. Compare the result of selling them then with the result of holding on. In the count above both lost 0.36R, so the time stop saved nothing.
> - **Would it be bought today?** Mark every evening on which an open position would not be bought again. Compare what those positions earned from then on with the rest.

### What does he expect now?

On 13 October 2026 he said on CNBC that 2027 would be very hard for shares, because so many new ones will be sold, and that he expects to "be short the whole year" ([CEOWORLD](https://ceoworld.biz/2026/10/24/billionaire-paul-tudor-jones-warns-a-flood-of-new-shares-could-hit-stocks-in-2027/)). From that day's close to 24 December the S&P 500 fell 4.8%. In 1988 he expected a deep recession and was bullish within two weeks of being heavily short.

> [!more] Bitcoin in 2020: a loud call with a small, stated size
> In a letter of [May 2020](https://www.lopp.net/pdf/BVI-Macro-Outlook.pdf) Jones argued that $3.9 trillion of new money in three months would lift some asset sharply. He ranked nine candidates by recent strength, each measured in units of its own daily range. Bitcoin came fourth, and he still bet on it: "If I am forced to forecast, my bet is it will be Bitcoin." The flagship could hold a low single-digit percentage in bitcoin futures.
>
> | From 7 May 2020 to 27 November 2026 | Multiple | Worst fall on the way |
> |---|---|---|
> | Bitcoin | 6.0 | 77% |
> | Nasdaq 100 | 2.9 | 36% |
> | S&P 500 | 2.5 | 25% |
> | Gold | 2.2 | 34% |
>
> US prices rose [9.1%](https://www.bls.gov/opub/ted/2022/consumer-prices-up-9-1-percent-over-the-year-ended-june-2022-largest-increase-in-40-years.htm) in the year to June 2022, so the inflation he feared came. What the fund earned is unknown: the futures position was never published. Its shares in a bitcoin fund were cut in every quarter of 2025 and stood at $64.6m in September 2026 ([Form 13F](https://www.sec.gov/Archives/edgar/data/923093/000090266426004567/)). In April 2026 he called bitcoin the best inflation hedge, and his 2020 trade in it a "knockout".
>
> **Options.** The same filing lists $76.6bn, of which puts and calls make up 70%. It counts an option at the value of the shares behind it and leaves out options sold, so it shows heavy use and no direction.

### What is on file with courts and regulators?

- **May 1990.** Jones pleaded guilty to a misdemeanour under the Clean Water Act for negligently filling wetlands on his Maryland estate. He paid a $1m fine and $1m in restitution. His project manager was convicted by a jury of five felony counts and went to prison ([Baltimore Sun](https://baltimoresun.com/news/bs-xpm-1991-04-16-1991106198-story.html), [UPI](https://www.upi.com/Archives/1992/11/30/Convicted-wetlands-destroyer-enters-prison/3932723099600/)).
- **September 1996, settled. Order lifted in 2007.** The SEC found that the firm had broken the short sale rule on 15 and 16 March 1994, when four of its funds sold more than 1.7m shares of 27 Dow stocks short. The firm consented without admitting or denying the findings, and to a court judgment with a civil penalty of $800,000 ([order](https://www.sec.gov/litigation/admin/3437669.txt)). The order is against the firm alone. It describes sales directed by the firm's chairman, whom it does not name, after a broker's salesman had told him wrongly that the plan was allowed; Jones was the chairman. In November 2007, after the rule itself had been repealed, the SEC granted the firm's unopposed request and [vacated the cease-and-desist order](https://www.sec.gov/file/34-56782pdf).
- **September 2023.** The firm paid $35,000 to a futures exchange over a wrong account code, without admitting or denying a violation (Form ADV).

### Where does all this come from?

> [!more] Sources, and what was not opened
> **Primary:** the filings of [Tudor Fund For Employees L.P.](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000861895) at the SEC, 1996 to 2005, with prospectuses of 1996, 1997, 1998, 2000, 2002 and 2004; the Brady Report of 1988; the firm's Form ADV and Form 13F of November 2026; the SEC orders of 12 September 1996 and 13 November 2007; the letter of May 2020; Jones's speech of 2010 and podcast of 28 April 2026, both in transcripts made by others.
>
> **Interviews and books:** Schwager, *Market Wizards* (1989), the chapter on Jones, read in full; Robbins, *Money: Master the Game* (2014), two excerpts; Mallaby, *More Money Than God* (2010), the introduction only. The [New York Times of 2007](https://web.archive.org/web/20150605045629/http://www.nytimes.com/2007/10/13/business/13speculate.html) describes the film "Trader" and says that Jones asked for it to be withdrawn. The film was not viewed. Jones's words on fear, ego and a fresh start were compared with two published excerpts of the chapter ([one](https://acquirersmultiple.com/2021/03/paul-tudor-jones-the-second-you-feel-youre-good-youre-dead/), [two](https://the7circles.uk/?p=8551)).
>
> **Background:** the [trading styles primer](/research/trading-styles-primer) for the words and the [global macro primer](/research/global-macro-primer) for how such a fund is built.

This is a study of how one person traded. It is not advice.
