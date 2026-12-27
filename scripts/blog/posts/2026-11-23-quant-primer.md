---
title: "Quant primer: why rules that look good stop working"
date: 2026-11-23
updated: 2026-12-27
edition: 2
order: 8
tags: [research, primer, investor-styles, quant]
series: investor-styles
short: Quant and multi-strategy primer
summary: What makes a trading rule pay, why the best of many tries always looks good, and what to ask of any back-test. Worked through on one day-trading rule.
hook: Risking $500 a trade, the best of 4,109 rules made $42,200 after costs on old prices. In the next four years it lost $23,200. There were signs.
fit: Back-tests and trade logs · day traders, swing traders, investors · judging a rule and stopping it
proof: One-minute share prices from Alpaca for 2016 to 2026, invented prices for the luck test, and published studies of patterns, forecasters and a test platform.
accent: "#a13a12"
accentDark: "#f2965e"
cover: quant-primer-cover
coverAlt: A hundred thin lines climb from 2016 to the end of 2022, the running profit of the 100 best of 4,109 trading filters. At a dashed line the new years begin, and most of the lines turn down.
vault: Studies/30 Investor Styles/10 Primers/Quant and Multi-Strategy — Primer
---

> [!short]
> After this page a reader can:
> - **Say what an edge is:** the average result of a trade after costs, over many trades. Winning often is not enough.
> - **Discount a search:** in a simulation with prices made by chance, the best of twenty rules made money on the old prices every time.
> - **Question any curve:** how many versions were tried, what the best day supplied, what costs do, and which years the rule has never seen.
> - **Stop a rule in time:** a number written down before the first trade decides. A bad week does not, and neither does hope.

## Mondays, big names, quiet mornings

The trade is a simple one. A scanner lists US shares that are up at least 3% before the open and among the most traded. Buy when a share passes the high of its first five minutes. Put the [stop](def:stop) under the low of those minutes, and sell before the close.

Running a rule over old prices is called a [back-test](def:back-test). This one found 9,920 trades from 2016 to 24 December 2026, and on average they lost a little. That is after costs, set at 0.1% of the price each way.

So a computer went looking for the ones worth keeping. It had 33 filters, such as the weekday, the size of the gap and the time of entry. It tried them alone, in pairs and in threes, and saw only the years up to 2022. The later years stayed locked.

Of 4,109 combinations this one came first: **buy on Mondays, in shares that trade over $1bn on a normal day, when volume before the open is less than twice the usual.** It won 53% of 116 trades. With $500 at risk on each, it made $42,200 on paper, after costs.

The figure holds all the trades and counts in [R](def:r), where 1R is the money risked on a trade. Look for something better, then open the locked years.

```figure
{ "kind": "custom", "module": "quant-primer-hunt", "title": "Find a filter that survives",
  "sub": "9,920 real opening range breakouts after costs, 2016 to 24 December 2026. Choose filters, then open the locked years.",
  "height": 660, "alt": "The reader combines twelve kinds of filter on 9,920 real trades, sees the result from 2016 to 2022, the result that luck alone would hand out after that many tries, and how much of the profit one day supplied. Then the years 2023 to 2026 can be opened. The best combination, Mondays with quiet pre-market volume in the most traded shares, goes from plus 0.73R to minus 0.20R a trade.",
  "table": { "head": ["Filter", "2016 to 2022", "2023 to 2026"], "rows": [["All trades", "−0.07R (4,905)", "−0.09R (5,015)"], ["Mondays", "+0.08R (906)", "−0.07R (1,049)"], ["Price over $100", "+0.06R (1,090)", "−0.14R (1,737)"], ["Entry after 10:00", "+0.04R (798)", "−0.13R (725)"], ["Mondays, quiet volume, over $1bn a day", "+0.73R (116)", "−0.20R (232)"]] },
  "data": {},
  "note": "Rules without a trader: nobody passed on a weak share. The luck figure treats all tries and all trades as independent, which is rough. The first letter of the ticker is there as a joke, and it appears in three of the ten best filters.",
  "source": "Computed from one-minute prices (Alpaca)" }
```

In the locked years the Monday rule took 232 trades and lost $23,200 after the same costs, most of it in 2026.

The signs had been there. On one Monday, 6 April 2020, the S&P 500 jumped 7%. Thirteen of the 116 trades were opened that day, with $6,500 at risk at once, and they brought $16,500. The year 2020 supplied $38,500 of the $42,200. Before 2020 the filter had found only seven trades. On the other four weekdays, taken together, it had lost money.

**Did not hold up as a bare rule.** The hundred best filters made 0.38R a trade in the search years and lost 0.13R afterwards. [The search](#how-was-the-search-done)

A rule did the buying here. No trader's judgement was tested, and one kind of trade cannot show that no filter ever works.

## An edge is an average, after costs

Take two traders who each risk $500 a trade. The first wins seven trades in ten, but takes $150 each time and loses the full $500 on the other three. After ten trades $450 is gone. The second wins only four in ten, makes $1,000 on each, and loses $500 six times. That leaves $1,000.

The second one has an **edge**: $100 a trade on average, or 0.2R. It shows only over many trades.

## The best of twenty always shines

Here the prices come from a random number generator. There is no trend and nothing to find. The computer tries twenty ordinary rules, such as buying a 20-day high or trading on Tuesdays only, and keeps the best.

```figure
{ "kind": "custom", "module": "quant-primer-noise", "title": "Find a winning rule where none exists",
  "sub": "Ten years of invented daily prices to search, five new years to check. The coloured line is the best rule so far, the grey ones are the others.",
  "height": 520, "alt": "Twenty trading rules are tried on ten years of random prices. The best one climbs steadily. When it is continued on five new years of random prices it goes nowhere. Averaged over many rounds the best rules earn about 5% a year on the old prices and nothing on the new ones.",
  "table": { "head": ["Rules tried", "Best rule on old prices, typical round", "Passes the usual test for skill", "Same rule on new prices, average"], "rows": [["1", "0.0% a year", "2% of rounds", "−0.1% a year"], ["20", "+4.6% a year", "20% of rounds", "0.0% a year"], ["200", "+6.7% a year", "45% of rounds", "−0.2% a year"]] },
  "data": {},
  "note": "A simulation: daily changes with an average of zero and a typical size of 1%. No costs. The first market was chosen because its winner is of ordinary size and then fails; all others are drawn by chance. The averages on new prices are within chance of zero. The usual test is a result two standard errors above zero.",
  "source": "Calculated for this note, 9,589 rounds of twenty rules" }
```

In 9,589 rounds of this simulation the best of twenty made money every time on the old prices, typically 4.6% a year. On new prices the average was zero.

Every rule was tested honestly. The error is to read the best as if it had been the only one. Shaping a rule until it fits the past is called [overfitting](def:overfitting). Leafing through 300 charts for a pattern does the same with the eye.

Finance professors search too. Of 209 patterns printed in their journals, the average one kept 45% of its return after publication, before costs. [The 209 patterns](#did-the-professors-patterns-last)

> [!card] What to ask of any back-test, and how a good answer sounds
> | Ask | A good answer |
> |---|---|
> | How many versions were tried? | A count, with the rejected ones and those judged by eye |
> | What did the best day and the best year supply? | A small part of the profit |
> | What do the neighbours do? | Tuesday pays as well as Monday, an 18-day high as well as a 20-day high |
> | Was every fact known at that minute? | No closing price, no full-day volume, no later correction |
> | Are the failures in the list? | Yes, shares that have since disappeared are included |
> | What if costs double? | Still a profit |
> | Which years has the rule never seen? | Several, and they were opened once |
> | What result would end it? | A number, written down before the first live trade |
>
> From the cases in this note. The order is ours.

The Monday rule fails on the second and the third question, before any locked year is opened.

## A closer stop makes every trade dearer

Suppose buying and selling a share at $100 costs 0.1% each way, 20 cents together. Each trade risks $500 and earns $100 on average before costs.

| Stop at | Shares | Cost of the trade | Left of $100 earned before costs |
|---|---|---|---|
| $98.00 | 250 | $50 | $50 |
| $99.00 | 500 | $100 | $0 |
| $99.50 | 1,000 | $200 | −$100 |

A back-test without costs flatters the closest stop most. Size costs as well, because a large order pushes the price. [How much money an edge can hold](#how-much-money-can-an-edge-hold)

## Fifty screenshots, done honestly

1. **Write the rule first,** so exactly that a stranger would take the same trades: entry, stop, exit, and the costs to deduct. Add the result that would end it. Being behind after fifty trades is a fair one for a first look.
2. **Let the calendar choose the charts.** Fix the dates first, spread over several years, and check that the charts go back that far. A rule for an index fund such as SPY can be tested on every date. A rule for the shares on a scanner needs the list as it stood that morning. If the scanner cannot show old lists, save today's first name every morning from now on. Today's favourites and charts saved for their good looks are winners of an earlier search.
3. **Cover the right side.** Uncover one bar at a time, and write the decision down before the next. If one bar touches both the stop and the target, count the stop.
4. **Log everything:** the result after costs, and also the setups passed on and the dates without a trade. Then go to the next date, until there are fifty trades.
5. **Count the versions.** A changed rule needs fifty new charts. The old ones have already been seen.

Say the target is twice as far away as the stop, and the fifty trades bring 20 winners of $1,000 and 30 losers of $500 after costs: $5,000 ahead. With that target one winner pays for two losers, so a worthless rule wins about one trade in three. By luck alone it still gets 20 winners or more about **one time in five**. After five different versions, the chance that at least one worthless rule looks this good is about two in three.

So fifty charts can expose a poor rule. They cannot prove a modest one. With 200 charts and the same share of winners, luck manages it about three times in a hundred.

```figure
{
 "kind": "bar",
 "title": "What luck alone hands to somebody who tries several versions",
 "sub": "Typical average result per trade of the best version, in R, when every version is worth exactly nothing",
 "unit": "R", "dp": 2,
 "x": ["30 trades each", "100 trades", "300 trades", "1,000 trades"],
 "series": [
  {"name": "Best of 5", "values": [0.30, 0.17, 0.10, 0.05]},
  {"name": "Best of 20", "values": [0.56, 0.29, 0.17, 0.09]},
  {"name": "Best of 100", "values": [0.82, 0.40, 0.23, 0.12]}
 ],
 "labels": "all",
 "note": "Results drawn at random from the 9,920 real breakouts after their average was set to zero; 2,000 repeats, middle value. It assumes that the versions are independent. Versions that resemble each other give luck fewer chances.",
 "source": "Calculated for this note"
}
```

## The number that ends it

A rule should be stopped by a number fixed beforehand. The Monday rule shows how to find one. Here it was worked out afterwards, with the outcome known.

1. **What was promised.** The search years made $364 a trade, so 50 trades should bring about $18,200.
2. **What bad luck can take away.** A spreadsheet's STDEV function shows how widely the single results are spread: here $1,106. For 50 trades, multiply it by 14.1. That gives about $15,600, a common allowance for bad luck.
3. **The number.** $18,200 less $15,600 is $2,600. The note would have read: *less than $2,600 after 50 trades, stop.*

The first 50 new trades took until 2025 and lost about $550. Stopping there would have avoided the other $22,600. [The arithmetic](#how-many-trades-separate-an-edge-from-luck)

For a modest rule the number is much looser. The trader with four winners in ten expects $5,000 from 50 trades, and is still behind after 50 about one time in six. The same allowance for luck puts the limit near a loss of $5,400, and most worthless rules would get past it. Hence small stakes, and a second look after 200 trades.

## Three ways to spoil a fair test

**Falling for the curve.** The makers of a website for testing trading rules compared 888 of them with what came later. According to [a summary of their paper](https://quantpedia.com/quantopians-academic-paper-about-in-vs-out-of-sample-performance-of-trading-alg/), the more back-tests an author had run on a rule, the further its new results fell short of the old. A running count beside the curve keeps that in view.

**Changing the rule after a loss.** In [more than 20,000 NBA games](https://behavioralscientist.org/blame-game-outcome-bias-fools-nba-coaches-bosses/), the authors report, coaches changed their starting players more often after a narrow loss than after a narrow win. Yet teams that lost by one point did almost as well as teams that won by one, in the five games before and after. The trader's version is a new filter against yesterday's loss. It can wait on a list until trade 50.

**Leaving in a normal bad stretch.** In [five experiments](https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/20-Dietvorst-Simmons-Massey-2015.pdf) people could bet on a computer model's forecasts or on a person's. The model was better. Those who had watched it make mistakes chose it less often, mostly even after seeing it beat the person. They were forecasting the success of business students and the number of air passengers from each state, so the step to trading is ours. A rule that wins four times in ten will typically lose seven in a row somewhere in 100 trades.

## A log, a chart book, a brochure

**Day trading.** Trades opened on the same morning win and lose together, so a log of 100 trades may hold only 30 separate days. Take out the best day, not the best trade. The setups passed on show whether the trader's own choosing adds anything.

**Swing trading.** At 25 trades a year, 50 trades take two years. Old charts have to do more of the work. Buying recent winners has a long record as a [factor](def:factor), a trait that went with higher returns. Since 2000 its result has been too uncertain to tell from zero. [The factors](#did-the-famous-factors-keep-paying)

**Investing.** A fund built on tested rules has two records: the years its makers searched, and the years since its launch. Only the second counts as new.

> [!test] The first letter of the ticker
> Take the last 100 trades of a log and write down the favourite filter, such as the time of day. Compare the average result with and without it. Then sort the same trades by something silly: tickers from A to M against N to Z, then odd against even dates.
>
> Is the favourite's gap clearly wider than the widest silly one? In the search above, the first letter of the ticker appeared in three of the ten best filters.
>
> With a short log, use charts chosen by the calendar.

**Read next.** [Jim Simons](/research/jim-simons) lived from very small edges, on a huge number of trades. [Ed Thorp](/research/ed-thorp) asks the next question, how much to bet once an edge is real, and has a calculator for a trade log. [Ken Griffin](/research/ken-griffin) shows rules applied to people: teams that lose too much are cut. Before any test comes the [trading styles primer](/research/trading-styles-primer).

## Under the hood

Tested: filters on one kind of day trade, rules on invented prices, 209 published patterns and five factors. Not tested: anyone's judgement, short selling, or rules that need a person's eye.

### How was the search done?

Each morning at 9:00 the scanner took the US shares that had moved at least 3% overnight, listed the 25 with the most money traded, and kept those up 3% to 60%. After costs of 0.1% on each side the trades lost 0.08R on average. The winner made 0.73R a trade in the search years. In the new ones it won 34% and lost 0.20R, give or take 0.21.

Of the hundred best filters, 86 lost money in the new years. That needs its yardstick: the trade itself loses, so 84% of all 4,109 combinations did too, with an average of −0.09R. **Being among the hundred best was worth nothing.** Over all combinations, the first years said nothing about the later ones (the correlation was −0.03).

Of the 84R that the winner earned, 33R came on 6 April 2020 and 77R in the year 2020. Before 2020 it had found seven trades. On the other four weekdays the same filter had lost 0.13R a trade, give or take 0.15. Almost three quarters of what the hundred best earned also came in 2020.

> [!evidence] How the search was done, and what happens when it is done differently
> The trades are the ones used in the note on [Jesse Livermore](/research/jesse-livermore): one-minute prices from Alpaca, shares that have since disappeared included, a last price of at least $5 and at least $5m traded before the open, entries up to 10:59, and trades with a stop closer than 0.5% left out. Inside a minute the stop is assumed to come first. Everything is mechanical: no trader read the news or passed on a weak share, so the result says nothing about anyone's judgement.
>
> | Search in | Test in | Best filter, search | Same filter, test | 100 best, search | 100 best, test |
> |---|---|---|---|---|---|
> | 2016–2022 | 2023–2026 | +0.73R | −0.20R | +0.38R | −0.13R |
> | 2016–2020 | 2021–2026 | +0.99R | −0.07R | +0.42R | −0.10R |
> | 2023–2026 | 2016–2022 | +0.37R | −0.02R | +0.18R | −0.10R |
> | odd years | even years | +0.33R | −0.12R | +0.18R | −0.05R |
> | even years | odd years | +0.59R | −0.30R | +0.27R | −0.12R |
> | 2016–2022, no costs | 2023–2026 | +0.82R | −0.11R | +0.50R | −0.03R |
> | 2016–2022, at least 200 trades | 2023–2026 | +0.45R | −0.10R | +0.20R | −0.08R |
>
> **Was it only luck?** The results were also dealt out again at random, whole days kept together, and the search repeated 300 times. A best filter as good as the real one turned up in about 1 deal in 100. So this winner would have passed a careful correction for the number of tries, and it failed all the same. Either it was the one case in a hundred, or something real about 2020 ended. The data cannot say which.
>
> The hundred best filters overlap heavily (48 of them contain Monday), so they are far fewer than a hundred separate failures. Without costs, 37 of the hundred stayed above zero in the new years.
>
> **What was known when.** Gap, price, volume and range are taken at 9:00, the index at the previous close, the stop and the time at the entry. The result of the bare trade over all eleven years was already known from an earlier note. The results of the filters were not.

### How many trades separate an edge from luck?

An edge of 0.2R, with four winners of 2R in ten, needs 216 trades to pass the usual test, and even then it passes only about half the time. After a search the bar is higher. In the random prices above, the best of twenty passed that test in one round out of five.

The search years are called **in-sample**. Years the rule has never seen are [out-of-sample](def:out-of-sample).

> [!evidence] The hand test and the stopping number: the arithmetic
> **Fifty charts.** A rule that aims for 2R and risks 1R breaks even with one winner in three, before costs. The chance that it wins 20 or more of 50 is 19.6%. For the best of five independent versions that makes 66%. For 80 or more winners in 200 the chance is 2.8%.
>
> **The stopping number** is the promised total minus twice the luck expected in it: trades × average − 2 × s × √trades, where s is the spread of single results (the standard deviation, STDEV in a spreadsheet). For 50 trades 2 × √50 is 14.1. It was worked out for this note after the new results were known.
>
> | Rule | Promised by 50 trades | Stop below | What came |
> |---|---|---|---|
> | Monday rule: 0.73R a trade, s 2.21R | +36.4R | +5.1R | −1.1R |
> | Four winners of 2R in ten: 0.2R, s 1.47R | +10R | −10.8R | an example |
>
> At $500 for each R these are the dollars in the text. After 20 and after 30 trades the Monday rule was still above its number (+1.8R against −5.2R, +2.1R against −2.4R). After 100 it was far below (−2.2R against +28.6R). The new trades came slowly at first: number 50 fell in 2025.
>
> A worthless rule with the second pattern gets past −10.8R after 50 trades in 83 of 100 cases. After 200 trades the limit is −1.6R, and about half get past. The rule with the real edge would be stopped by mistake in about 3 cases of 100 at either point.
>
> **Losing runs.** With 40% winners the longest run of losses in 100 trades is typically 7, and in one case out of twenty 12 or more. The deepest fall is typically 10R, in one case out of twenty 19R or more (20,000 simulated records).
>
> All of this treats trades as independent. Trades opened on the same morning are not, so real limits are wider.

> [!evidence] How many trades it takes to tell an edge from luck: the formula and the table
> The **t-statistic** is the average result divided by the luck expected in an average of that many trades. At 2, a result this good arises by chance about once in 44 tries if there is no edge. It is the usual pass mark for one rule tested once.
>
> - [Expectancy](def:expectancy) E = win rate × average win − loss rate × average loss.
> - s = the standard deviation of the single results.
> - t = E ÷ s × √(number of trades). Trades needed for a t of 2 = (2 × s ÷ E)².
>
> Example: 40% of trades win 2R and 60% lose 1R. E is +0.2R, s is 1.47R, and the trades needed are 216.
>
> | Win rate | Wins of 1R | 1.5R | 2R | 3R |
> |---|---|---|---|---|
> | 30% | – | – | – | 337 |
> | 35% | – | – | 3,277 | 92 |
> | 40% | – | – | 216 | 43 |
> | 45% | – | 396 | 73 | 25 |
> | 50% | – | 100 | 36 | 16 |
> | 55% | 396 | 44 | 22 | 11 |
> | 60% | 97 | 25 | 14 | 8 |
>
> Losses are 1R; a dash means no edge. Every win is taken to be the same size, which flatters real trading. An edge of exactly the assumed size reaches a t of 2 only about half the time at the number shown.
>
> **After a search the bar is higher.** To keep the chance of a false discovery at 5%, the t has to be about 2.6 for the best of 10 independent tries, 3.3 for 100 and 3.9 for 1,000. Bailey and López de Prado give [a worked example](https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf): a [Sharpe ratio](def:sharpe) of 2.5 on five years of daily data fails as the best of 100 trials and would have passed as the best of 46.
>
> A calculator that takes a trade log and the number of setups tried is in the note on [Ed Thorp](/research/ed-thorp).

> [!more] The dictionary: the words the profiles of this group lean on
> **Testing**
> - **Quant:** an investor who writes the rule down, tests it on old data and lets a computer apply it, without deciding trade by trade.
> - **Back-test:** running a rule over past prices to see what it would have earned.
> - **Overfitting:** shaping a rule until it fits the accidents of one period.
> - **Look-ahead error:** using something in the test that nobody knew at that moment, such as the day's close for a purchase in the morning.
> - **Survivorship error:** testing only shares or funds that still exist. The failures are missing, so the past looks kind.
>
> **Measuring**
> - **Edge** or **expected value:** the average result of a bet that is repeated many times. Winning $1 in 51% of cases and losing $1 in the rest is worth 2 cents a bet.
> - **Volatility:** how widely returns swing, as a yearly percentage.
> - **Sharpe ratio:** return above cash, divided by volatility. The US stock market has managed about 0.45 since 1926 (calculated from French's data).
> - **Correlation:** from 1, always together, through 0, unrelated, to −1, always opposite.
> - **Fundamental law of active management** (Richard Grinold, 1989): the quality of a strategy is roughly its skill per bet times the square root of the number of independent bets a year. A tiny skill of 0.05 gives 0.1 with 4 bets, 0.5 with 100 and 5 with 10,000.
> - **Drawdown:** the fall from a peak to the next low.
>
> **Running the money**
> - **Market-neutral:** as many dollars bought as sold short, so that a general rise or fall cancels out.
> - **Leverage:** positions divided by own capital. **Margin** is the deposit the lender demands; a **margin call** is the demand for more of it.
> - **Factor:** a trait shared by a group of shares, such as being cheap or having risen, that went with higher returns over long periods.
> - **Capacity:** the amount of money a rule can take before its own orders use up the edge.
> - **Crowding:** many funds holding the same positions.
> - **Pod:** a small team with its own capital and its own loss limit inside a **multi-manager** firm. **Pass-through fees** charge all of the firm's costs to its investors.

### Did the professors' patterns last?

Finance has tested itself in public. For fifty years its journals have printed traits that went with higher returns: cheap shares, small companies, last year's winners, firms that invest little. In 2016 David McLean and Jeffrey Pontiff [went back to 97 of them](https://ideas.repec.org/a/bla/jfinan/v71y2016i1p5-32.html). In data after the original study returns were 26% lower. After publication they were 58% lower.

Their data ended long ago, so the count was repeated here with [the public collection of Andrew Chen and Tom Zimmermann](https://www.openassetpricing.com/data/), which rebuilds 212 such patterns month by month to December 2025. For 209 of them there are at least three years after publication.

```figure
{"kind":"scatter","title":"209 published patterns, before and after they were published","sub":"Average return in percent a month, before costs. Each dot is one pattern: across, in the years its authors studied; upward, since publication.","xName":"In the original study","yName":"Since publication","xUnit":"%","yUnit":"%","groups":["Clearly above zero since then","Not clear since then"],"points":[[0.52,-0.1,1,"Abnormal Accruals (Xie, 2001)"],[0.69,0.09,1,"Accruals (Sloan, 1996)"],[1.48,0.72,0,"Book-to-market and accruals (Bartov and Kim, 2004)"],[0.63,0.45,1,"Total assets to market (Fama and French, 1992)"],[0.96,0.53,0,"EPS forecast revision (Hawkins, Chamberlin, Daniel, 1984)"],[1.14,0.8,0,"Earnings announcement return (Chan, Jegadeesh and Lakonishok, 1996)"],[1.51,0.49,1,"Asset growth (Cooper, Gulen and Schill, 2008)"],[0.32,0.02,1,"Pastor-Stambaugh liquidity beta (Pastor and Stambaugh, 2003)"],[0.46,0.38,1,"Tail risk beta (Kelly and Jiang, 2014)"],[1.08,0.1,1,"Systematic volatility (Ang et al., 2006)"],[1.16,0.67,0,"Book to market, original (Stattman 1980) (Stattman, 1980)"],[0.96,0.59,0,"Book to market using December ME (Fama and French, 1992)"],[0.25,0,1,"Book leverage (annual) (Fama and French, 1992)"],[0.22,0,1,"Leverage component of BM (Penman, Richardson and Tuna, 2007)"],[0.69,0.15,1,"Cash to assets (Palazzo, 2012)"],[0.53,0.16,1,"Cash Productivity (Chandrashekar and Rao, 2009)"],[0.48,0.54,1,"Cash-based operating profitability (Ball et al., 2016)"],[0.82,0.34,1,"Cash flow to market (Lakonishok, Shleifer, Vishny, 1994)"],[0.33,0.97,0,"Operating Cash flows to price (Desai, Rajgopal, Venkatachalam, 2004)"],[1.03,0.26,0,"Change in recommendation (Jegadeesh et al., 2004)"],[0.29,0.09,1,"Change in Asset Turnover (Soliman, 2008)"],[0.57,0.33,1,"Growth in book equity (Lockwood and Prombutr, 2010)"],[0.37,0.1,1,"Change in Forecast and Accrual (Barth and Hutton, 2004)"],[0.76,0.2,1,"Inventory Growth (Thomas and Zhang, 2002)"],[0.49,0.2,1,"Change in capital inv (ind adj) (Abarbanell and Bushee, 1998)"],[0.61,0.03,1,"Decline in Analyst Coverage (Scherbina, 2008)"],[0.36,-0.04,1,"Change in Net Noncurrent Op Assets (Soliman, 2008)"],[0.15,0.06,1,"Change in Net Working Capital (Soliman, 2008)"],[1.05,0.43,0,"Change in Taxes (Thomas and Zhang, 2011)"],[0.21,0.15,1,"Citations to RD expenses (Hirschleifer, Hsu and Li, 2013)"],[0.24,0.31,0,"Composite equity issuance (Daniel and Titman, 2006)"],[0.31,0.1,1,"Composite debt issuance (Lyandres, Sun and Zhang, 2008)"],[0.38,0.22,1,"Convertible debt indicator (Valta, 2016)"],[0.29,0.31,1,"Coskewness using daily returns (Ang, Chen and Xing, 2006)"],[0.98,0.47,0,"Call minus Put Vol (Bali and Hovakimian, 2009)"],[0.89,0.59,0,"Change in call vol (An, Ang, Bali, Cakici, 2014)"],[0.38,0.23,1,"Change in put vol (An, Ang, Bali, Cakici, 2014)"],[1.36,0.69,0,"Change in put vol minus change in call vol (An, Ang, Bali, Cakici, 2014)"],[0.51,0.28,1,"Credit Rating Downgrade (Dichev and Piotroski, 2001)"],[1.09,0.51,1,"Customer momentum (Cohen and Frazzini, 2008)"],[0.69,0.32,1,"Breadth of ownership (Chen, Hong and Stein, 2002)"],[0.53,0.07,1,"Change in current operating assets (Richardson et al., 2005)"],[0.35,0.07,1,"Change in current operating liabilities (Richardson et al., 2005)"],[0.48,0.25,1,"Change in equity to assets (Richardson et al., 2005)"],[0.71,0.17,1,"Change in financial liabilities (Richardson et al., 2005)"],[0.16,0.11,1,"Change in long-term investment (Richardson et al., 2005)"],[0.54,0.02,1,"Change in net financial assets (Richardson et al., 2005)"],[0.57,0.28,1,"Dividend Initiation (Michaely, Thaler and Womack, 1995)"],[0.52,0.86,0,"Dividend Omission (Michaely, Thaler and Womack, 1995)"],[0.33,0.07,1,"Dividend seasonality (Hartzmark and Salomon, 2013)"],[0.56,0.63,0,"Predicted div yield next month (Litzenberger and Ramaswamy, 1979)"],[1.06,0.14,1,"change in net operating assets (Hirshleifer, Hou, Teoh, Zhang, 2004)"],[0.78,0.38,1,"Past trading volume (Brennan, Chordia, Subra, 1998)"],[0.2,0.34,0,"Earnings consistency (Alwathainani, 2009)"],[0.66,0.21,1,"Long-vs-short EPS forecasts (Da and Warachka, 2011)"],[1.09,0.67,0,"Earnings surprise streak (Loh and Warachka, 2012)"],[1.16,0.41,0,"Earnings Surprise (Foster, Olsen and Shevlin, 1984)"],[0.35,0.35,1,"Earnings surprise of big firms (Hou, 2007)"],[0.3,0.21,1,"Enterprise component of BM (Penman, Richardson and Tuna, 2007)"],[0.85,0.24,1,"Enterprise Multiple (Loughran and Wellman, 2011)"],[0.37,0.22,1,"Earnings-to-Price Ratio (Basu, 1977)"],[0.6,-0.05,1,"Equity Duration (Dechow, Sloan and Soliman, 2004)"],[0.46,0.77,0,"Exchange Switch (Dharan and Ikenberry, 1995)"],[0.25,0.08,1,"Excluded Expenses (Doyle, Lundholm and Soliman, 2003)"],[1.48,0.54,1,"Analyst earnings per share (Cen, Wei, and Zhang, 2006)"],[0.84,-0.01,1,"Long-term EPS forecast (La Porta, 1996)"],[2.22,0.82,0,"Firm Age - Momentum (Zhang, 2006)"],[0.71,0.29,1,"EPS Forecast Dispersion (Diether, Malloy and Scherbina, 2002)"],[2.08,0.44,1,"Efficient frontier index (Nguyen and Swanson, 2009)"],[0.52,-0.54,1,"Governance Index (Gompers, Ishii and Metrick, 2003)"],[0.3,0.89,0,"gross profits / total assets (Novy-Marx, 2013)"],[0.4,0.02,1,"Growth in advertising expenses (Lou, 2014)"],[0.51,0.2,1,"Change in capex (two years) (Anderson and Garcia-Feijoo, 2006)"],[0.6,0.08,1,"Change in capex (three years) (Anderson and Garcia-Feijoo, 2006)"],[0.22,-0.13,1,"Industry concentration (sales) (Hou and Robinson, 2006)"],[0.22,-0.23,1,"Industry concentration (equity) (Hou and Robinson, 2006)"],[0.51,0.09,1,"Employment growth (Bazdresch, Belo and Lin, 2014)"],[0.95,0.24,1,"Idiosyncratic risk (3 factor) (Ang et al., 2006)"],[0.9,0.16,1,"Idiosyncratic risk (AHT) (Ali, Hwang, and Trombley, 2003)"],[0.39,0.05,1,"Amihud's illiquidity (Amihud, 2002)"],[0.64,0.47,0,"Initial Public Offerings (Ritter, 1991)"],[0.25,0.35,1,"Industry Momentum (Grinblatt and Moskowitz, 1999)"],[2.33,0.81,0,"Industry return of big firms (Hou, 2007)"],[0.39,0.08,1,"Intangible return using BM (Daniel and Titman, 2006)"],[0.51,0.16,1,"Intangible return using CFtoP (Daniel and Titman, 2006)"],[0.41,0.11,1,"Intangible return using EP (Daniel and Titman, 2006)"],[0.67,0.48,1,"Intangible return using Sale2P (Daniel and Titman, 2006)"],[1.26,0.58,1,"Intermediate Momentum (Novy-Marx, 2012)"],[0.24,0.17,1,"Investment to revenue (Titman, Wei and Xie, 2004)"],[0.8,0.19,1,"change in ppe and inv/assets (Lyandres, Sun and Zhang, 2008)"],[0.85,0.36,1,"Inventory Growth (Belo and Lin, 2012)"],[0.42,0.11,1,"Customers momentum (Menzly and Ozbas, 2010)"],[0.63,0.07,1,"Suppliers momentum (Menzly and Ozbas, 2010)"],[0.36,0.28,1,"Market leverage (Bhandari, 1988)"],[0.8,0.46,1,"Long-run reversal (De Bondt and Thaler, 1985)"],[0.85,0.1,1,"Maximum return over month (Bali, Cakici, and Whitelaw, 2011)"],[0.55,0.04,1,"Revenue Growth Rank (Lakonishok, Shleifer, Vishny, 1994)"],[1.28,0.9,1,"Momentum (12 month) (Jegadeesh and Titman, 1993)"],[1.29,0.94,1,"Momentum without the seasonal part (Heston and Sadka, 2008)"],[0.97,1.09,0,"Momentum (6 month) (Jegadeesh and Titman, 1993)"],[2.05,0.55,1,"Junk Stock Momentum (Avramov et al, 2007)"],[1.28,0.28,1,"Off season long-term reversal (Heston and Sadka, 2008)"],[0.61,0.32,1,"Off season reversal years 6 to 10 (Heston and Sadka, 2008)"],[0.29,0.2,1,"Off season reversal years 16 to 20 (Heston and Sadka, 2008)"],[1.17,0.03,1,"Momentum and LT Reversal (Chan and Ko, 2006)"],[0.82,-0.09,1,"Return seasonality years 2 to 5 (Heston and Sadka, 2008)"],[0.73,-0.04,1,"Return seasonality years 6 to 10 (Heston and Sadka, 2008)"],[0.73,0.01,1,"Return seasonality years 11 to 15 (Heston and Sadka, 2008)"],[0.61,0.36,1,"Return seasonality years 16 to 20 (Heston and Sadka, 2008)"],[1.35,0.11,1,"Return seasonality last year (Heston and Sadka, 2008)"],[1.63,1.29,0,"Momentum in high volume stocks (Lee and Swaminathan, 2000)"],[1.15,0.59,0,"Mohanram G-score (Mohanram, 2005)"],[0.73,0.41,0,"Net debt financing (Bradshaw, Richardson, Sloan, 2006)"],[0.52,0.23,1,"Net debt to price (Penman, Richardson and Tuna, 2007)"],[0.68,0.95,0,"Net equity financing (Bradshaw, Richardson, Sloan, 2006)"],[0.67,0.72,0,"Net Payout Yield (Boudoukh et al., 2007)"],[1.09,0.03,1,"Net Operating Assets (Hirshleifer et al., 2004)"],[0.36,-0.15,1,"Operating leverage (Novy-Marx, 2011)"],[0.75,-0.01,1,"Option to stock volume (Johnson and So, 2012)"],[0.5,-0.35,1,"Order backlog (Rajgopal, Shevlin, Venkatachalam, 2003)"],[0.36,0.64,0,"Change in order backlog (Baik and Ahn, 2007)"],[0.39,0.26,1,"Organizational capital (Eisfeldt and Papanikolaou, 2013)"],[1.03,0.98,0,"O Score (Dichev, 1998)"],[0.67,0.26,1,"Payout Yield (Boudoukh et al., 2007)"],[0.47,0.02,1,"Percent Operating Accruals (Hafzalla, Lundholm, Van Winkle, 2011)"],[0.51,0.31,0,"Percent Total Accruals (Hafzalla, Lundholm, Van Winkle, 2011)"],[1.47,0.35,1,"Price (Blume and Husic, 1973)"],[0.49,-0.23,1,"Price delay r square (Hou and Moskowitz, 2005)"],[1.05,0.56,1,"Piotroski F-score (Piotroski, 2000)"],[1.01,0.2,1,"R&D over market cap (Chan, Lakonishok and Sougiannis, 2001)"],[0.3,0.34,1,"R&D ability (Cohen, Diether and Malloy, 2013)"],[0.43,-0.19,1,"R&D capital-to-assets (Li, 2011)"],[0.85,0.83,0,"IPO and no R&D spending (Gou, Lev and Shi, 2006)"],[0.5,-0.1,1,"Real dirty surplus (Landsman et al., 2011)"],[0.84,-0.07,1,"Realized (Total) Volatility (Ang et al., 2006)"],[0.83,0.37,1,"Analyst Recommendations and Short-Interest (Drake, Rees and Swanson, 2011)"],[0.99,0.3,1,"Momentum based on FF3 residuals (Blitz, Huij and Martens, 2011)"],[1.36,0.49,1,"Conglomerate return (Cohen and Lou, 2012)"],[0.43,0.28,1,"Return skewness (Bali, Engle and Murray, 2015)"],[0.3,0.21,1,"Idiosyncratic skewness (3F model) (Bali, Engle and Murray, 2015)"],[1.13,0.54,0,"Earnings forecast revisions (Chan, Jegadeesh and Lakonishok, 1996)"],[0.73,0.37,0,"Revenue Surprise (Jegadeesh and Livnat, 2006)"],[0.6,0.32,1,"Inst Own and Forecast Dispersion (Nagel, 2005)"],[0.88,0.1,1,"Inst Own and Market to Book (Nagel, 2005)"],[0.65,0.23,1,"Inst Own and Turnover (Nagel, 2005)"],[1,0.76,0,"Inst Own and Idio Vol (Nagel, 2005)"],[1.05,0.16,1,"Realized minus Implied Vol (Bali and Hovakimian, 2009)"],[1.57,1.35,0,"Return on assets (qtrly) (Balakrishnan, Bartov and Faurel, 2010)"],[0.82,0.74,1,"Earnings Forecast to price (Elgers, Lo and Pfeiffer, 2001)"],[0.69,0.94,0,"Share issuance (1 year) (Pontiff and Woodgate, 2008)"],[0.51,0.87,0,"Share issuance (5 year) (Daniel and Titman, 2006)"],[0.76,0.08,1,"Share Volume (Datar, Naik and Radcliffe, 1998)"],[0.52,0.05,1,"Size (Banz, 1981)"],[1.82,0.85,0,"Put volatility minus call volatility (Yan, 2011)"],[0.8,-0.08,1,"Share turnover volatility (Chordia, Subra, Anshuman, 2001)"],[2.96,1.5,0,"Short term reversal (Jegadeesh, 1990)"],[0.29,-0.04,1,"Unexpected R&D increase (Eberhart, Maxwell and Siddique, 2004)"],[0.69,0.13,1,"Tangibility (Hahn and Lee, 2009)"],[0.43,0.31,0,"Taxable income to income (Lev and Nissim, 2004)"],[0.3,-0.04,1,"Total accruals (Richardson et al., 2005)"],[1.74,0.42,1,"Trend Factor (Han, Zhou, Zhu, 2016)"],[0.39,-0.02,1,"Volume Variance (Chordia, Subra, Anshuman, 2001)"],[1.07,1.23,0,"Net external financing (Bradshaw, Richardson, Sloan, 2006)"],[0.61,0.21,1,"Days with zero trades (Liu, 2006)"],[0.62,0.2,1,"Days with zero trades (Liu, 2006)"],[0.63,0.13,1,"Days with zero trades (Liu, 2006)"],[0.67,0.25,1,"Advertising Expense (Chan, Lakonishok and Sougiannis, 2001)"],[1.59,0.66,0,"IPO and age (Ritter, 1991)"],[0.22,0.33,1,"Analyst Value (Frankel and Lee, 1998)"],[0.35,0,1,"Analyst Optimism (Frankel and Lee, 1998)"],[0.68,0.28,1,"CAPM beta (Fama and MacBeth, 1973)"],[0.02,-0.12,1,"Frazzini-Pedersen Beta (Frazzini and Pedersen, 2014)"],[0.74,0.02,1,"Bid-ask spread (Amihud and Mendelson, 1986)"],[0.58,-0.67,1,"Brand capital investment (Belo, Lin and Vitorino, 2014)"],[0.54,0.07,1,"Consensus Recommendation (Barber et al., 2001)"],[0.27,0.33,0,"Coskewness (Harvey and Siddique, 2000)"],[0.16,0.1,1,"Debt Issuance (Spiess and Affleck-Graves, 1999)"],[0.71,0.26,1,"Deferred Revenue (Prakash and Sinha, 2013)"],[0.61,0.16,0,"Down forecast EPS (Barber et al., 2001)"],[-0.02,-0.14,1,"Firm age based on CRSP (Barry and Brown, 1984)"],[0.28,-0.41,1,"Pension Funding Status (Franzoni and Marin, 2006)"],[0.36,-0.07,1,"Growth in long term operating assets (Fairfield, Whisenant and Yohn, 2003)"],[0.3,-0.03,1,"Sales growth over inventory growth (Abarbanell and Bushee, 1998)"],[-0.03,-0.1,1,"Sales growth over overhead growth (Abarbanell and Bushee, 1998)"],[0.18,-0.3,1,"Industry concentration (assets) (Hou and Robinson, 2006)"],[0.42,0.25,1,"52 week high (George and Hwang, 2004)"],[0.21,0.32,1,"Off season reversal years 11 to 15 (Heston and Sadka, 2008)"],[0.4,0.28,1,"Medium-run reversal (De Bondt and Thaler, 1985)"],[0.5,0.3,0,"Earnings streak length (Loh and Warachka, 2012)"],[0.72,0.34,1,"operating profits / book equity (Fama and French, 2006)"],[0.34,0.73,1,"Operating profitability R&D adjusted (Ball et al., 2016)"],[0.57,-0.15,1,"Option volume to average (Johnson and So, 2012)"],[0.39,-0.02,1,"Predicted Analyst forecast error (Frankel and Lee, 1998)"],[0.15,-0.13,1,"Price delay coeff (Hou and Moskowitz, 2005)"],[0.15,-0.12,1,"Price delay SE adjusted (Hou and Moskowitz, 2005)"],[1.6,0.17,1,"Probability of Informed Trading (Easley, Hvidkjaer and O'Hara, 2002)"],[0.28,0.24,1,"Real estate holdings (Tuzel, 2010)"],[0.33,0.34,1,"net income / book equity (Haugen and Baker, 1996)"],[0.3,0.28,0,"Share repurchases (Ikenberry, Lakonishok, Vermaelen, 1995)"],[0.81,0.99,0,"Short Interest (Dechow et al., 2001)"],[0.25,0.13,1,"Sin Stock (selection criteria) (Hong and Kacperczyk, 2009)"],[0.63,0.18,1,"Volatility smirk near the money (Xing, Zhang and Zhao, 2010)"],[0.71,0.81,0,"Sales-to-price (Barbee, Mukherji and Raines, 1996)"],[0.39,0.04,1,"Spinoffs (Cusatis, Miles and Woolridge, 1993)"],[0.62,0.21,0,"Up Forecast (Barber et al., 2001)"],[-0.59,-0.05,1,"Cash-flow  to price variance (Haugen and Baker, 1996)"],[0.46,0.36,1,"Volume to market equity (Haugen and Baker, 1996)"],[0.55,0.65,0,"Volume Trend (Haugen and Baker, 1996)"]],"notes":[[2.96,1.5,"last month’s losers","l"],[1.28,0.9,"momentum"]],"note":"A pattern that had lost nothing would sit as far up as it sits across. Clearly above zero means more than two standard errors. One pattern in small, heavily shorted shares (2.2% before, 5.5% since) lies outside the picture and is counted in the text. Data to December 2025.","source":"Computed from Open Source Asset Pricing (Chen and Zimmermann), release of October 2026","sourceUrl":"https://www.openassetpricing.com/data/"}
```

In the years the authors studied, the average pattern earned 0.69% a month. Between the end of the study and publication it earned 0.44%, and since publication 0.31%, give or take 0.12. That is 45% of the original, close to McLean and Pontiff's figure. Of the 209, 52 are still clearly above zero on their own, and 35 have lost money.

So the published patterns were better than noise. As a group they still beat zero, before costs. The strongest case for the profession comes from Theis Jensen, Bryan Kelly and Lasse Pedersen, who judged [82% of 153 factors to be replicable](https://research-api.cbs.dk/ws/portalfiles/portal/95651880/theis_ingerslev_jensen_et_al_is_there_a_replication_crisis_in_finance_publishersversion.pdf) and found them at work in 93 countries. Kelly and Pedersen also work for AQR, which sells funds of this kind.

The trouble starts when somebody has to trade them. In July 2026 Chen and Ivo Welch [looked only at larger shares since 2006](https://arxiv.org/abs/2607.06502), the ones a fund can buy in size. The middle pattern earned 0.07% a month there, before costs.

> [!evidence] Why patterns fade, and a finding that should worry anyone with a good story
> Three things pull a published return down. Part of it was luck, picked out by the search. Part of it was real and other people traded it away. And the market itself became cheaper and faster to trade, which helps everyone who corrects a price. McLean and Pontiff read their 26% as the most that luck can explain, and the further 32 points as the effect of publication.
>
> **A good explanation did not help.** Chen, Alejandro Lopez-Lira and Zimmermann had a computer [mine 29,000 accounting ratios](https://arxiv.org/abs/2212.10317) for anything that had worked. The survivors kept about half of their return in later years, the same share as patterns that had passed peer review with a theory attached.
>
> **The bar was raised.** Campbell Harvey, Yan Liu and Heqing Zhu counted the hundreds of factors that had been tried, asked for a t-statistic above 3 in place of 2, and concluded that most claimed findings in the field were [likely false](https://www.nber.org/papers/w20592).
>
> **How the 209 were counted.** Long-short returns as built in the original papers, equal weight for each pattern, before costs. "Give or take" is 1.96 standard errors from the monthly average of all patterns, because they move together. The best fifth in the original studies went from 1.43% to 0.70% a month, the worst fifth from 0.22% to 0.12%, so a stronger result did mean something. 28 patterns did better after publication than before. Most original studies gave every share the same weight, which leans on tiny companies.

### Did the famous factors keep paying?

The best known of these patterns became products. Kenneth French publishes their returns free of charge, month by month. Mix five of them in equal parts: small companies, cheap ones, last year's winners, profitable firms and firms that invest little. Each buys the shares with the trait and sells short the shares without it, so the stock market's own rise is not in the figures.

```figure
{ "kind": "draw", "title": "What $100 in five mixed factors became", "sub": "Size, value, momentum, profitability and investment in equal parts, US shares, before all costs. Year ends; 2026 is to October.",
  "x": ["1963","1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025","2026"],
  "values": [100,103,112,115,124,135,133,139,140,143,152,166,168,183,202,216,231,239,254,282,300,323,333,350,350,366,378,380,386,422,462,471,486,508,538,521,498,630,706,837,835,859,892,920,908,1012,899,940,954,973,996,980,972,1013,977,963,932,862,953,1118,1014,1002,961,1001],
  "unit": "$", "known": 44, "log": true, "min": 90, "max": 4000,
  "prompt": "By the end of 2006 the mix had made 5.3% a year for 43 years, with only a few losing years. Draw the next twenty.",
  "reveal": "The real line ended at **{truth}**. Yours ended at {guess}. In twenty years the mix added less than half a percent a year, before any cost.",
  "marks": [["2006", "The quiet stops"], ["2020", "Three bad years for cheap shares"]],
  "note": "The cut at the end of 2006 was chosen with the outcome in view. Measured from 2000 instead, the mix made 2.6 points a year, give or take 2.1. From 2007 it made 0.5, give or take 1.9, which cannot be told from zero. Interest on a fund's cash is left out.",
  "source": "Computed from the Kenneth R. French data library, files to October 2026", "sourceUrl": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html" }
```

Ranges matter more here than averages. Momentum earned 7.3 points a year over the century, give or take 3.2, which is hard to call luck. Since 2000 it has earned 2.2, give or take 6.7. That is consistent with a dead factor, and also with one as healthy as ever. **A quarter of a century was not enough to tell.** A trade log of six months should be read with that in mind.

> [!more] Could anyone have seen this in 2006, and what came after
> Nobody saw exactly this line in 2006. Two of its five parts, investment and profitability, became famous through papers of 2008 and 2013, and the evidence in those papers includes years on this line. Part of its beauty was therefore selected afterwards. Size, value and momentum were known by then. A mix of those three alone made $1,410 of $100 by the end of 2006, and in October 2026 it stood at $1,318.
>
> The factors have since had good stretches. Value gained 22% in 2021 and 32% in 2022. Yet no single decade since 2000 has proved any of the five except one: from 2000 to 2009, investment earned 6.6 points a year, give or take 5.1.

> [!evidence] The factors decade by decade, with their ranges
> Points a year, 12 times the average month, before costs; the range is 1.96 standard errors. "Market" is US shares minus cash. Computed from French's files.
>
> | Years | Market | Size | Value | Momentum | Profitability | Investment |
> |---|---|---|---|---|---|---|
> | 1930s | 5.5 ±22.4 | 10.0 ±11.6 | 4.0 ±16.0 | −0.3 ±20.5 | – | – |
> | 1940s | 9.9 ±9.6 | 4.8 ±5.0 | 9.6 ±5.7 | 6.7 ±5.9 | – | – |
> | 1950s | 15.7 ±6.9 | −0.7 ±3.3 | 3.6 ±4.9 | 10.7 ±4.9 | – | – |
> | 1960s | 4.9 ±7.9 | 4.8 ±5.5 | 3.4 ±4.1 | 11.0 ±5.8 | 1.4 ±4.4 | −1.0 ±5.4 |
> | 1970s | 1.2 ±10.6 | 3.5 ±7.3 | 7.8 ±5.9 | 9.8 ±8.1 | −0.6 ±3.4 | 6.2 ±4.1 |
> | 1980s | 8.6 ±10.5 | −0.1 ±5.1 | 5.9 ±6.0 | 9.0 ±7.6 | 4.9 ±3.2 | 5.6 ±3.8 |
> | 1990s | 12.8 ±8.6 | −1.5 ±6.4 | 0.1 ±5.6 | 13.5 ±6.9 | 2.3 ±3.6 | 0.2 ±4.4 |
> | 2000s | −1.7 ±10.3 | 5.0 ±8.5 | 7.9 ±7.9 | 1.0 ±14.7 | 8.3 ±8.4 | 6.6 ±5.1 |
> | 2010s | 13.1 ±8.0 | −0.2 ±4.8 | −2.4 ±4.9 | 3.2 ±6.8 | 1.4 ±3.2 | 0.2 ±3.1 |
> | 2020 to Oct 2026 | 12.4 ±13.0 | −2.2 ±7.5 | 2.6 ±11.1 | 2.4 ±11.6 | 1.9 ±8.3 | 1.4 ±7.5 |
> | **All** | **8.3 ±3.6** | **2.0 ±2.1** | **4.3 ±2.4** | **7.3 ±3.2** | **2.9 ±2.0** | **3.0 ±1.8** |
>
> The 1960s of the last two begin in July 1963. All five earned less after the year of the paper that made them known than before it, and none of the five declines is larger than chance could produce.
>
> **Momentum has the worst accidents.** It lost 34% in April 2009 alone, when the most beaten-down shares jumped and the short side soared. In July 2026 it lost 12.3%, the worst month since January 2023.

### Why do firms want thousands of small bets?

Suppose the edge is real and small: an even bet that wins 51 times in 100. After 100 bets the chance of being ahead is 54%. After 10,000 it is 98%. That arithmetic is the whole business of a quant firm, and the note on [Jim Simons](/research/jim-simons) shows one firm living from it.

It rests on one word. The bets must be independent. If they all need the same thing to go right, there is one bet, made many times over. The yardstick for the difference is the [Sharpe ratio](def:sharpe): return above cash, divided by the size of the swings.

```figure
{
 "kind": "bar",
 "title": "A hundred poor bets make a superb fund, if they are strangers to each other",
 "sub": "Sharpe ratio of a portfolio of equal bets, each with a Sharpe ratio of 0.2",
 "unit": "", "dp": 2,
 "x": ["1 bet", "4 bets", "16 bets", "100 bets"],
 "series": [
  {"name": "Unrelated bets", "values": [0.20, 0.40, 0.80, 2.00]},
  {"name": "Correlation of 0.2", "values": [0.20, 0.32, 0.40, 0.44]}
 ],
 "labels": "all",
 "note": "The US stock market has managed about 0.45 since 1926. With a correlation of 0.2 no number of bets lifts the ratio above 0.45.",
 "source": "Calculated for this note"
}
```

With a [correlation](def:correlation) of only 0.2, a hundred bets are worth no more than owning the index. Such a link is easy to miss, because in quiet years it does not show. It shows when somebody has to sell.

### What happened to the quant funds in August 2007?

From Monday to Wednesday, 6 to 8 August 2007, the S&P 500 rose every day. Underneath, hedge funds that held hundreds of shares long and hundreds short began to lose money day after day. Amir Khandani and Andrew Lo [rebuilt the week](https://web.mit.edu/Alo/www/Papers/august07.pdf) with a simple rule of the same family: buy yesterday's losers, sell short yesterday's winners.

```figure
{
 "kind": "line",
 "title": "The day the crowd met at the door",
 "sub": "$100 in a simple rule that holds as much short as long, week of 6 August 2007",
 "unit": "$", "zero": false, "points": true,
 "x": ["Fri 3 Aug", "Mon 6", "Tue 7", "Wed 8", "Thu 9", "Fri 10 Aug"],
 "series": [
  {"name": "With $8 of positions per $1 of capital", "values": [100, 102.0, 97.3, 86.2, 76.4, 94.5]},
  {"name": "Without borrowing", "values": [100, 100.5, 99.3, 96.5, 93.8, 99.3]}
 ],
 "marks": [["Thu 9", "Funds forced to sell stop here"]],
 "note": "Before costs. Without borrowing, the three bad days cost about twelve times the usual daily swing. The dollar path and the borrowed Monday and Friday are calculated here from the paper's daily figures.",
 "source": "Khandani and Lo, What Happened to the Quants in August 2007?",
 "sourceUrl": "https://web.mit.edu/Alo/www/Papers/august07.pdf"
}
```

Their reading is that one large holder sold in a hurry, probably to raise cash for losses elsewhere. The sale pushed prices against everybody with similar positions. Loss limits made some of them sell too. On Friday the rule won most of it back, for those who still held it.

[Leverage](def:leverage) decided who that was. A fund with $5 of positions per dollar of its own, and a lender who allows no more, must sell 17% of everything when its positions lose 4%.

> [!more] Nine times it went wrong, from a rescued bond fund to July 2026
> - **September 1998, Long-Term Capital Management.** A bond fund with 25 to 30 times its capital in positions lost 44% in August after Russia stopped paying some debts. Fourteen banks and brokers put in [$3.625bn](https://www.federalreservehistory.org/essays/ltcm-near-failure), arranged by the New York Fed. It had earned about 20%, 43%, 41% and 17% in the four years before.
> - **August 2007, the quant quake.** Told above.
> - **March to May 2009, the momentum crash.** The momentum factor lost 49% in three months.
> - **6 May 2010, the flash crash.** The Dow fell about 9% and recovered most of it within about 36 minutes. A fund's program had sold 75,000 futures contracts in about 20 minutes, and fast traders sold alongside ([summary of the official report](https://en.wikipedia.org/wiki/2010_flash_crash)).
> - **1 August 2012, Knight Capital.** Faulty software sent more than 4 million orders in 45 minutes. The loss was [more than $460m](https://www.sec.gov/news/press-release/2013-222).
> - **2018 to 2020, the quant winter.** The value factor lost 10.4%, 8.2% and 30.6% in three successive years, its monthly returns compounded. French's yearly file, which subtracts one full-year return from another, shows a fall of 46.9% for 2020.
> - **March 2020.** Value lost 13.8% while the market lost 13.4%, so a book hedged against the market fell with it.
> - **June and July 2025.** Goldman Sachs estimated that quant share funds [lost 4.2%](https://www.msci.com/research-and-insights/blog-post/unraveling-summer-2025s-quant-fund-wobble) in eight weeks while US shares rose about 8%.
> - **July 2026.** As crowded chip shares turned, systematic funds gave back [a quarter of the year's gain](https://live.euronext.com/en/financial-news/ai-selloff-drives-quant-funds-worst-performance-august) in about two weeks.
>
> In most of these the idea was sound on paper. Borrowing set the size of the loss, and the crowd set the date.

### How much money can an edge hold?

A back-test buys at the price on the screen. A real order pushes that price away, and a larger one pushes further. The push grows roughly with [the square root of the order's share of the day's trading](https://arxiv.org/abs/1105.1694).

```figure
{
 "kind": "bar",
 "title": "The same edge in five sizes of order",
 "sub": "What is left of an edge of 0.30% a trade, in a share that trades $50m a day and moves 3% a day",
 "unit": "%", "dp": 2, "sign": true,
 "x": ["$10,000", "$50,000", "$200,000", "$500,000", "$1m"],
 "xName": "Size of the order",
 "series": [{"name": "Left after the push", "values": [0.26, 0.21, 0.11, 0, -0.12]}],
 "labels": "all",
 "note": "Illustration with round numbers: cost of the round trip = daily move × √(order ÷ day's trading). The formula is a rule of thumb, and the spread and commissions come on top.",
 "source": "Calculated for this note; the rule of thumb is from Tóth and others, 2011",
 "sourceUrl": "https://arxiv.org/abs/1105.1694"
}
```

At half a million dollars this edge is gone. That limit is called **capacity**, and it explains two things. The most famous quant fund [stays small on purpose](/research/jim-simons). And a private trader has one advantage that no large firm can buy: small orders.

The other cost, turnover, spares nobody. Researchers with access to AQR's own trades put the price push at [about 0.12% of an average trade](https://conference.nber.org/conf_papers/f68262/f68262.pdf) between 1998 and 2011. For the momentum factor, which is always changing its shares, that added up to 3.5% a year. Since 2000 the factor has earned 2.2% before costs.

> [!evidence] Costs: what the studies disagree about, and what the open costs
> **The studies disagree by a factor of ten.** The AQR paper (a 2012 draft marked preliminary, by authors two of whom work for the firm) found costs far below earlier estimates and room for $52bn in US momentum, assuming the long-run return. Chen and Mihail Velikov used ordinary bid-ask spreads on 120 patterns and found that after costs and after publication the average one earned [0.08% a month](https://www.federalreserve.gov/econres/feds/files/2020039pap.pdf) in their 2020 version. A patient institution and a hurried one do not pay the same price.
>
> **Spreads are widest at the open.** A study of New York Stock Exchange quotes found [a crude reverse J](https://digitalcommons.memphis.edu/facpubs/11507): highest at the open, lower at midday, higher again into the close. The data are from before 1992, and spreads are far narrower now.
>
> **What it means in R.** With a stop $0.25 away, a round trip that loses 2 cents to the spread costs 0.08R, and one that loses 6 cents costs 0.24R. An edge of 0.15R survives the first and not the second. The [primer on trading styles](/research/trading-styles-primer) has the measured figures for opening range breakouts.

> [!more] The families of strategy: what each one bets on, and what kills it
> | Family | How it makes money | Holds for | What kills it |
> |---|---|---|---|
> | Statistical arbitrage | Related shares drift apart and come back | Seconds to days | Crowding, real news |
> | Trend following | What has risen keeps rising for a while | Weeks to months | Markets that keep turning |
> | Factor investing | Shares with a certain trait earn more | Months to years | Droughts of ten years |
> | Convertible and merger arbitrage | A known price gap closes | Weeks to months | A credit panic, a broken deal |
> | High-frequency trading | Tiny differences, taken first | Milliseconds to minutes | Faster rivals, faulty software |
> | Market making | The gap between buying and selling price | Seconds to hours | Trading against people who know more |
>
> **Statistical arbitrage** grew out of the pairs trade. Two similar shares part without news; the trader sells the one that rose, buys the one that lagged, and is paid when half of the gap closes. The best-matched pairs earned [up to 12% a year](https://www.nber.org/papers/w7032) above cash from 1962 to 1997. The simple daily rule of Khandani and Lo shows the wear: 1.38% a day in 1995, before costs that nobody could have avoided, 0.44% in 2000 and 0.13% in 2007.
>
> **Trend following** in 58 futures markets worked because [the past twelve months said something about the next](https://www.aqr.com/Insights/Research/Journal-Article/Time-Series-Momentum), for about a year. The big funds of this kind gained [20.1% in 2022](https://www.hedgeweek.com/trend-followers-turn-leaders-ctas-deliver-record-returns-2022/), when shares and bonds fell together.
>
> **Convertible arbitrage** buys a bond that can be swapped for shares and sells the shares short. **Merger arbitrage** buys the target of a takeover a little under the offer price. Both earn small sums often and lose a large one when lenders retreat or a deal breaks.
>
> **High-frequency trading** holds for seconds and pays for speed: computers inside the exchange's building, microwave links between cities. An estimate put its US profits at about $5bn in 2009 and $1.25bn in 2012 ([overview](https://en.wikipedia.org/wiki/High-frequency_trading)).

> [!more] Market making: who is on the other side of a private trader's order
> A market maker offers to buy at $50.00 and to sell at $50.02, all day. If one customer sells and the next one buys, it has earned 2 cents a share and holds nothing. Its danger is **adverse selection**: the seller may know something, and then the price keeps falling after the purchase. Virtu, one of the largest, reported [one losing day in 1,238](https://www.sec.gov/Archives/edgar/data/1592386/000104746914002070/a2218589zs-1.htm) from 2009 to 2013.
>
> Orders from private people are small and rarely know anything about the next few seconds, so they are the safest to trade against. A **wholesaler** is a market maker that fills them away from the exchange. Many brokers are paid for sending them, which is called **payment for order flow**. In the first quarter of 2022, [the SEC found](https://www.sec.gov/files/rules/proposed/2022/34-96495.pdf):
> - more than 90% of individuals' orders to trade at once went to six wholesalers, two of which handled about 66% of that volume;
> - the six traded 23.9% of all US share volume;
> - payment for order flow in shares came to $235m in the quarter;
> - competition order by order might have saved individuals about $1.5bn a year. That is an estimate by the agency, which proposed such a rule.
>
> The largest of these firms, Citadel Securities, has its place in the note on [Ken Griffin](/research/ken-griffin).

### How does a multi-manager firm work?

If one hedged team has a small edge and strangers make the best portfolio, the next step is clear: hire two hundred teams, give each a slice, and borrow against the calm of the whole. That is a **multi-manager** firm. Its teams are called pods.

```figure
{ "kind": "machine", "title": "Two hundred teams, one risk desk", "sub": "A general picture. The loss limits are those reported for Millennium; firms do not publish theirs.",
  "nodes": [
    { "id": "inv", "x": 0, "y": 15, "title": "Investors", "text": "pay all the costs" },
    { "id": "bank", "x": 0, "y": 85, "title": "Banks", "text": "lend against the whole" },
    { "id": "mid", "x": 48, "y": 50, "title": "The centre", "text": "sets limits, moves money" },
    { "id": "a", "x": 100, "y": 0, "title": "Team A", "text": "hedged, one field" },
    { "id": "b", "x": 100, "y": 50, "title": "Team B", "text": "hedged, another field" },
    { "id": "c", "x": 100, "y": 100, "title": "Team C", "text": "and 200 more" }
  ],
  "links": [
    { "from": "inv", "to": "mid", "label": "capital", "size": 2, "tone": "in" },
    { "from": "bank", "to": "mid", "label": "loans", "size": 4, "tone": "in" },
    { "from": "mid", "to": "a", "label": "a slice", "size": 3 },
    { "from": "mid", "to": "b", "label": "a slice", "size": 3 },
    { "from": "mid", "to": "c", "label": "a slice", "size": 3 },
    { "from": "b", "to": "mid", "label": "cut", "size": 3, "tone": "risk" },
    { "from": "mid", "to": "bank", "label": "loans repaid", "size": 4, "tone": "risk" },
    { "from": "a", "to": "mid", "label": "cut", "size": 3, "tone": "risk" },
    { "from": "c", "to": "mid", "label": "cut", "size": 3, "tone": "risk" },
    { "from": "mid", "to": "inv", "label": "what is left", "size": 1, "tone": "out" }
  ],
  "scenes": [
    { "name": "An ordinary month", "say": "Some teams win, some lose. Their results have little to do with each other, so the whole barely moves, and the banks lend several dollars for each one invested.", "on": [0, 1, 2, 3, 4, 9], "values": { "mid": "steady" }, "hot": ["mid"] },
    { "name": "One team loses 5%", "say": "Reported rule: at a loss of about 5% the team's money is cut, often by half. At about 7.5% the team is usually gone. The other teams never notice.", "on": [0, 1, 2, [3, 1], 4, 5], "values": { "b": "cut by half" }, "hot": ["b"] },
    { "name": "All hold the same trade", "say": "Now the teams, and the firms next door, lose on the same shares. Every limit is hit on the same day and everybody sells to the same buyers. August 2007 looked much like this.", "on": [5, 7, 8, 6], "values": { "a": "selling", "b": "selling", "c": "selling", "mid": "over its limit" }, "hot": ["a", "b", "c"], "speed": 1.7 }
  ],
  "note": "The 5% step was found only in secondary reports.", "source": "eFinancialCareers, 30 September 2024, citing the Wall Street Journal", "sourceUrl": "https://www.efinancialcareers.com/news/millennium-hedge-fund-jobs" }
```

The loan is the part to watch. Large US-reporting funds that call themselves multi-strategy held [$3.7 trillion of gross assets on $894bn of investors' money](https://www.financialresearch.gov/hedge-fund-monitor/) at the end of September 2026, $4.2 for each dollar. In early 2013 it was $2.1. That group is wider than the pod firms, and gross assets leave out much of what is held through derivatives.

How such a firm looks from the inside, with its worst year included, is in the note on [Ken Griffin](/research/ken-griffin).

> [!more] The bill, the sizes and the results of the big multi-manager firms
> **Fees.** The classic hedge fund takes 2% of the assets and 20% of the profit. Pod firms pass on every cost, pay included, and then take their share of the profit. At multi-strategy funds that do this, investors kept [41 cents of each dollar of gross profit](https://www.bloomberg.com/news/articles/2024-02-12/some-multistrategy-hedge-funds-keep-over-half-their-profits-via-customer-fees) in 2023, down from 54 cents in 2021, by BNP Paribas figures.
>
> **People.** The same reports say that managers down more than 7.5% are almost certainly out, and that 15% to 20% of the staff leave each year. A manager with $1bn who loses 5% and is cut to $500m needs 10% to earn it back.
>
> | Firm | 2025, net | 2026 to November, net |
> |---|---|---|
> | Point72 | 17.5% | 11.2% |
> | Balyasny | 16.7% | −1.2% |
> | Schonfeld (main fund) | 12.5% | 5.2% |
> | Millennium | 10.5% | 6.6% |
> | Citadel Wellington | 10.2% | 15.3% |
> | *S&P 500 index fund* | *17.7%* | *see the next section* |
>
> These are press reports of figures sent to investors ([2025](https://finance.yahoo.com/news/2025-returns-hedge-funds-rolling-234728986.html); [2026](https://hedgeweek.com/news/point72-millennium-and-citadel-post-gains-amid-november-market-selloff)). The funds aim at steadiness and take little market risk, so trailing the index in a strong year is no failure by their own measure. None is open to the public.

### What did outsiders earn with quant funds?

The famous records belong to a few firms that are closed. What could an outsider buy? AQR, one of the largest quant houses, has offered a trend fund since 2010 and a market-neutral share fund since late 2014. Pick any years.

```figure
{"kind":"growth","title":"Two quant funds against an index fund","sub":"Total return after fund fees, by calendar year. AQR Managed Futures (trend), AQR Equity Market Neutral, and the SPDR S&P 500 fund.","years":[2010,2025],"series":[{"name":"S&P 500 fund","values":[15.06,1.89,15.99,32.31,13.46,1.23,12.00,21.71,-4.57,31.22,18.33,28.73,-18.18,26.18,24.89,17.72]},{"name":"Trend fund","values":[7.74,-6.03,2.99,10.53,15.10,4.05,-8.43,-0.97,-8.88,1.92,-0.43,-1.04,35.47,1.83,8.40,14.62]},{"name":"Market-neutral fund","values":[null,null,null,null,null,17.60,5.86,5.85,-11.73,-11.30,-19.62,17.64,27.27,17.17,25.26,26.54]}],"log":false,"from":2015,"to":2025,"presets":[["2015 to 2025",2015,2025],["The quant winter",2018,2020],["The five years after",2021,2025],["2022 alone",2022,2022]],"note":"In 2026 to 24 December the index fund is up 9.8%, the trend fund 10.2%, and the market-neutral fund is down 5.8%. Two funds of one firm stand in for a whole field.","source":"totalrealreturns.com","sourceUrl":"https://totalrealreturns.com/n/SPY,AQMIX,QMNIX"}
```

From 2015 to 2025 the index fund made 13.4% a year, the market-neutral fund 7.9% and the trend fund 3.6%. The path of the middle one is the lesson. It lost 37% in three years, and then made 22.7% a year for five. Investors who left at the bottom, after the kind of stretch that makes people leave, paid for the drought and missed the harvest.

What these funds do sell is a different calendar. In 2022, when shares and bonds fell together, the trend fund gained 35% and the market-neutral one 27%.

> [!more] Longer averages of trend funds and hedge funds
> The wider averages agree. Over ten years to December 2025 [HFR's index of trend funds](https://www.ubs.com/global/en/assetmanagement/insights/asset-class-perspectives/hedge-funds/articles/uga-hf-bulletin-dec-2025.html) made 2.1% a year, and world shares 12.2%. A study of 5,917 hedge funds of all kinds from 1995 to 2016 found that investors kept [36 cents of each dollar](https://www.nber.org/digest/oct20/bottom-line-hedge-fund-performance-fees) earned above cash.

> [!evidence] The cheap version: five factor funds since 2013
> Since July 2013 anyone can buy US shares tilted to one trait, with no short side. Total return a year after fees, 22 July 2013 to 24 December 2026 ([data](https://totalrealreturns.com/n/SPY,MTUM,VLUE,QUAL,USMV,SIZE)):
>
> | Fund | A year | $10,000 became | Gap to the index, a year |
> |---|---|---|---|
> | Momentum | 14.0% | $58,044 | +0.8 ±5.0 |
> | S&P 500 index fund | 13.5% | $54,773 | |
> | Quality | 13.3% | $53,372 | −0.3 ±1.6 |
> | Value | 12.2% | $46,835 | −0.7 ±4.6 |
> | Size | 11.3% | $41,884 | −1.9 ±2.8 |
> | Low volatility | 10.7% | $39,134 | −2.9 ±4.0 |
>
> The gaps are average months times twelve, computed here. None of the five can be told from zero, after thirteen years. All six funds fell between 33% and 39% in early 2020.

### What else can a trade log answer?

The bare breakout has no edge here. Of the 69 filters that looked clearly good in the search years, none was clearly good afterwards. Three more checks fit any log.

> [!more] Three more checks, and the reasons behind the card
> - **Lock first.** Before the next review of a log, set aside its last third. Pick the best setup on the rest, then open the third.
> - **The best day.** For each setup, recompute the average without its best day. The Monday rule fell from 0.73R to 0.50R, and to 0.23R without its best five days.
> - **Two real edges or one?** Correlate the weekly results of two setups. At 0.2 or more, running both adds far less than it seems.
>
> **Was there a reason before there was a result?** A reason found afterwards always fits.
>
> **Neighbours.** If Monday pays and Tuesday loses, or a 20-day high pays and an 18-day high does not, it is probably an accident.
>
> **Double the cost.** A result that does not survive it belongs to the spread.
>
> **Locked years** can be opened once. After a second look they are search years.
>
> **Buying leaders** is the momentum factor by hand. It earned well for seventy years and has been uncertain for 25, and its worst months come when many holders leave together.
>
> **The index fund** already holds hundreds of small bets at almost no cost. A tilt or a trend fund is a purchase of patience: a drought of ten years is normal and says little about whether the idea is dead.

> [!more] What to read next
> - Gregory Zuckerman, *The Man Who Solved the Market* (2019): the history of Renaissance.
> - Edward Thorp, *A Man for All Markets* (2017): an early quant in his own words.
> - Roger Lowenstein, *When Genius Failed* (2000): Long-Term Capital Management.
> - Scott Patterson, *The Quants* (2010): August 2007 through the people in it.
> - Andrew Lo, *Adaptive Markets* (2017): why edges appear, crowd and fade.
> - [Khandani and Lo](https://web.mit.edu/Alo/www/Papers/august07.pdf) on August 2007, readable, with every number shown.
> - Free data: [Kenneth French's library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html) and [Open Source Asset Pricing](https://www.openassetpricing.com/data/).

> [!evidence] Sources, methods and limits
> **Calculated for this note:** the search and its checks, the machine of random prices, the luck figure, the 209 patterns, the factor mix and the decades, the portfolio arithmetic, the order sizes, and the multi-year fund returns. The rules of the search and of the pattern count were fixed before the first run. The neighbours, the other splits and the repeat with whole days were added afterwards.
>
> **What the search cannot show.** It covers one kind of trade, long only, in shares chosen by a scanner. The number of trades a year grew sixfold over the period, so the search years lean on 2020 to 2022. A filter that needs a person's eye was not among the 33.
>
> **Second-hand items.** Robert Mercer of Renaissance is said to have told a friend that the firm was right 50.75% of the time. The remark comes from Zuckerman's book by way of that friend. The multi-manager loss limits and returns are press reports. The flash crash rests on a summary of the official report, and the fee shares of BNP Paribas on Bloomberg's account.
>
> **Margin for private accounts.** A US investor may borrow up to half the price of a share purchase and must keep [at least 25% of the position's value](https://www.sec.gov/investor/pubs/margin.htm) as own money. Hedged funds borrow many times that.

This is a study of a style of investing. It is not advice to buy or sell anything.
