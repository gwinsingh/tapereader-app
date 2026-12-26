---
title: "Stan Druckenmiller: a big bet pays only when it is a better bet"
date: 2026-11-23
updated: 2026-12-26
edition: 2
short: Stan Druckenmiller
order: 3
tags: [research, profile, investor-styles, global-macro]
series: investor-styles
summary: Stan Druckenmiller is famous for betting big. This note measures when extra size pays and when it only deepens the falls, follows his three technology trades of 1999 and 2000, scores 33 of his public calls, and shows who stands behind the famous 30% a year.
hook: He bought $6 billion of technology shares about an hour before the top. His most famous bet was far larger, and could hardly lose.
accent: "#2c5282"
accentDark: "#90b8e8"
cover: stan-druckenmiller-cover
coverAlt: Every close of the Nasdaq from January 1999 to October 2000 as a row of thin upright bars. The bars are coloured while he held technology shares, by his own account. The colour stops in January 2000, leaves a pale gap, and starts again at the highest bar, on 10 March.
vault: Studies/30 Investor Styles/20 Profiles/Stan Druckenmiller
---

> [!short]
> - In January 2000 Stan Druckenmiller sold his technology shares in good time. On 10 March he bought $6bn of them back, **about an hour before the peak**, and lost $3bn in six weeks.
> - That bet was a little over half of his fund, by our estimate. His bet against the pound in 1992 was larger than the whole fund, and by his own account **risked 1 to make 40**. Size and risk are different things.
> - In a simulation with equal total risk, betting three times more on the trades that feel strongest lifts the middle result **only if those trades really win more often**. If the feeling is a mood, the falls get deeper and nothing is gained.
> - We scored 33 of his dated public calls from 2013 to 2024: **12 right, 15 wrong, 6 neither**, about what a coin would do. His real positions are not public.
> - "30% a year with no losing year" is his own firm's number, reported by the press without saying whether fees are taken off. He credits the second half to "the luck of the calendar".
> - What carries over is the order of things: first the evidence that some trades are better, then the extra size.

## He sold in time, then bought it all back at the top

On Friday, 10 March 2000 the Nasdaq closed at 5,049, its highest close of the technology bubble. Stan Druckenmiller, then 46, was running George Soros's Quantum Fund. By his own estimate he had bought $6bn of technology shares about an hour before the peak ([speech, January 2015](https://gist.github.com/timhwang21/e6a2b24e064182dd9099ad00e4f4f9a6)).

He had owned such shares before. He had sold them all in January, because he thought the prices absurd. It was the third time in fourteen months that he took a side on the same subject.

```figure
{
 "kind": "replay",
 "title": "Three trades on one bubble",
 "sub": "Nasdaq Composite, weekly bars. The index stands in for the shares he held, which moved far more",
 "symbol": "^IXIC", "name": "Nasdaq Composite", "from": "1998-10-01", "to": "2000-08-31", "interval": "1wk", "start": "1999-02-01",
 "ma": ["sma10", "sma40"], "volume": false,
 "steps": [
  {"at": "1999-02-01", "act": "short", "ring": "c", "say": "**First trade.** Around February 1999 he sells short $200m of internet shares that he considers poor companies."},
  {"at": "1999-03-15", "act": "cover", "ring": "c", "say": "By mid-March he has lost $600m, three times the size of the bet. The fund is about 15% down. The Nasdaq as a whole has hardly moved: {move:1999-02-01,1999-03-15}."},
  {"at": "1999-12-27", "act": "note", "ring": "c", "say": "**Second trade.** He hires two young managers who buy technology. In early November the fund is still behind. It ends 1999 up 35%, and the index closes at {c}."},
  {"at": "2000-01-24", "act": "sell", "ring": "c", "say": "In January he sells every technology share. The two young managers keep theirs. He says they were making 3% a day.", "ask": {"q": "He is out, he is ahead for the year, and the next room gets richer daily. What now?", "options": ["Stay out", "Buy back a little", "Buy back everything"], "best": null, "after": "He held out for about six weeks. Then he bought back everything, and more."}},
  {"at": "2000-03-06", "act": "buy", "ring": "h", "say": "**Third trade.** Friday, 10 March: $6bn. The index touches {h} that day and does not see it again for fifteen years."},
  {"at": "2000-03-13", "act": "note", "ring": "l", "say": "On Wednesday the 15th the fund is 2% ahead for the year. Five trading days later it is 11% behind."},
  {"at": "2000-04-10", "act": "note", "ring": "c", "say": "Friday, 14 April: {c}. The Nasdaq has lost 34% since the peak. By his account the $6bn bought at the top loses $3bn within six weeks."},
  {"at": "2000-04-24", "act": "sell", "ring": "c", "say": "28 April: he leaves the firm, with the fund 22% down. The index closes at {c}, almost exactly where it stood when he sold in January."}
 ],
 "note": "Dates before 10 March 2000 are to the month, as he told them. The two lines are averages of 10 and 40 weeks.",
 "source": "Bars: Yahoo Finance. Story: his speech of January 2015; Wall Street Journal, 22 May 2000; Bloomberg, 28 April 2000"
}
```

Read the last step again. An investor who sold in January and went fishing until the end of April missed nothing. In between the Nasdaq rose 28% and gave it all back. The price of not being able to watch was $3bn.

Technology had paid him first. By his own account it made the fund about $5bn in the last two months of 1999. Bloomberg later put his gain on such bets over the two years together at $3bn ([2010](https://www.investmentnews.com/alternatives/stanley-druckenmiller-closing-up-shop/30897)).

Asked what he learned, he said in 2015 that he had learned nothing: he already knew not to do it. In November 2026 he told the story again and called it the worst fear of missing out ([TomorrowX transcript](https://singjupost.com/transcript-stan-druckenmiller-interview-with-iliana-bouzali-at-tomorrowx-summit/)). He had recognised the bubble in early 1999, a year too soon, and again in January 2000. Seeing it did not help him hold still.

There is a second surprise. Between 15 and 22 March the fund lost 13 points while the Nasdaq **rose** 6%. The Wall Street Journal reported that the firm was also [short](def:short) "Old Economy" shares ([excerpt, May 2000](https://technically--speaking.blogspot.com/2011/04/george-soros-maybe-i-dont-understand.html)). The S&P 500 gained 8% in those five days, so the short sales may have hurt him that week too. The index may also flatter the shares he really held.

> [!evidence] One story told three times, with three sets of numbers
> | | Press in 2000 | His talk of 2009 | His speech of 2015 |
> |---|---|---|---|
> | Loss on the 1999 short | | about $800m in 13 days | $600m |
> | The fund in spring 1999 | | −18% in May | −15% by mid-March |
> | All of 1999 | +35% (Quantum) | about +42% after fees | about +35% |
> | January 2000 | | +13%, then flat | sells everything |
> | After buying back | −22% by 28 April | −18% in about six weeks | $3bn lost in six weeks |
>
> Sources: [Bloomberg, 28 April 2000](https://webhome.auburn.edu/~pughwi1/soros.html); [talk with Citi's Jeff Feig, 2009](https://aletteraday.substack.com/p/letter-300-stan-druckenmiller-and); the 2015 speech. He ran two funds at the time, Quantum and his own Duquesne, and does not always say which he means. That may explain part of the difference.
>
> The $3bn can be checked roughly. Quantum had $8.2bn at the end of April, 22% down, so it began the year with about $10.5bn if nobody added or withdrew money. From +2% on 15 March to −22% is $2.5bn. From +13% in January it is $3.7bn. His figure lies between them.
>
> He also said that the Nasdaq rose 400% in 1999. It rose 86%.
>
> The Wall Street Journal's insiders remembered a hesitant man. In early March, they said, he told a Monday meeting that he disliked the market and that the firm should reduce its bets. His own accounts have him buying $6bn on the 10th. We could not reconcile the two.

## The bet that hurt him was smaller than the bet that made him

Six billion dollars sounds like the reckless number in this story. Measured against the fund it was a little over half. The bet against the pound in September 1992 reached about $10bn, on a fund he puts at $7bn (Bloomberg, 2010).

The pound was held inside a narrow band by a government promise. If the promise held, a seller lost very little. If it broke, he made perhaps 20%. Druckenmiller called it "a 40-1 one-way risk-reward bet" ([CNBC, 2022](https://www.cnbc.com/2022/09/28/cnbc-transcript-duquesne-family-office-chairman-ceo-stanley-druckenmiller-speaks-with-cnbcs-joe-kernen-live-during-the-cnbc-delivering-alpha-conference-today.html)). How that week went, and who did what, is told in the note on [George Soros](/research/george-soros).

```figure
{
 "kind": "hbar",
 "title": "His smallest bet of the three was the dangerous one",
 "sub": "What each bet lost, or could have lost, in percent of the fund. The size of the bet stands beside it",
 "unit": "%",
 "rows": [
  ["Pound, 1992", 1.6, "bet: about 143% of the fund"],
  ["US notes, late 2000", 11, "bet: 300%, in ten-year equivalents"],
  ["Technology, March 2000", 28, "bet: about 56%"]
 ],
 "highlight": ["Technology, March 2000"],
 "note": "Estimates. Pound: a return to the rate of 14 September 1992. Notes: yields half a point higher. Technology: the $3bn he says he lost, on a fund of about $10.7bn.",
 "source": "His speech of 2015 and talk of 2009; Bloomberg, 2000 and 2010; Bank of England; calculated"
}
```

The third bet followed the disaster. He took four months off and avoided the financial press. Back at work, he saw oil, the dollar and interest rates all rising and telephoned about 50 owners of small businesses. They told him that trade was terrible ([interview notes, 2018](https://hedgefundalpha.com/strategies/my-notes-on-the-druckenmiller-real-vision-interview/)). He put three times his fund, measured in ten-year bonds, into US government notes of two and five years.

The two-year yield fell from about 6.0% in late September to 5.1% at the end of December. On a bet of that size this is worth roughly 20% of the fund, before the cost of borrowing. He recalls ending the year 15 to 20% ahead after being 9% behind in late summer, which fits.

A share can halve while everyone sleeps. A government note cannot. The useful measure of a bet is the damage it does when it is wrong, and by that measure the pound was his small bet and technology his large one.

> [!evidence] How he builds a position, in his own numbers
> - He starts with about a third of the size he has in mind and adds when the price agrees. A mechanical version of adding at higher prices, tested in the [Jesse Livermore note](/research/jesse-livermore), did no better than one smaller purchase. In 2014 he began selling the euro near $1.40 and became bold only near $1.35 (interview notes, 2018).
> - In 2026 he described a variant: buy on about 15% of the information, "a big enough bet to really hurt if I'm wrong", let the analysts work for two or three weeks, then add or leave (TomorrowX transcript).
> - In younger years: 150 to 200% of the fund in one currency, 300% in ten-year equivalents of bonds. In shares he was rarely more than 100% net long or 50% net short, and total [leverage](def:leverage) was rarely above four to one.
> - He limits size by the exit. No position may be so large that leaving it would cost the fund 1 to 2% (all from the talk of 2009).
> - He has never used a stop-loss order. He leaves when the price stops behaving as the idea says it should.
> - He does not use valuation to choose the moment. It only tells him how far a move can go once it has begun (chapter summary, below).
> - He credits the lesson on size to Soros: the number of winners matters less than what is made on them and lost on the others ([summary of Schwager's chapter, 1992](https://acquirersmultiple.com/2017/11/stanley-druckenmiller-the-greatest-lesson-i-ever-learned-from-george-soros/)). He says that he had the better hit rate and Soros the better result.

## Extra size pays only if the feeling knows something

Druckenmiller told students and investors to wait for the one or two ideas a year that truly excite them, and then to put all their eggs in one basket (speech, 2015). That advice contains an assumption: that excitement is a good judge.

The assumption can be tried out. The figure simulates 200 trades that win twice the risk 40 times in 100. One trade in four comes with a strong feeling. Both plans risk the same total amount. One treats every trade alike, the other bets more when the feeling is strong.

```figure
{
 "kind": "custom",
 "module": "stan-druckenmiller-size",
 "title": "What is the feeling worth?",
 "sub": "Simulation: 200 trades, 1% of capital at risk on average in both plans. Choose what a strong feeling means",
 "height": 600,
 "alt": "Two lines of growing capital. When strong trades win 50 times in 100, sizing by feeling ends far above equal sizes. When they win 40 in 100 like all others, the lines nearly meet and the falls are deeper. When they win 30 in 100, sizing by feeling ends far below.",
 "data": {},
 "table": {"head": ["Strong trades that win", "Three times the size: middle result", "Its worst fall", "Equal sizes: middle result", "Its worst fall"], "rows": [["50 in 100", "+76%", "12%", "+46%", "12%"], ["40 in 100", "+45%", "14%", "+46%", "12%"], ["30 in 100", "+18%", "17%", "+46%", "12%"]]},
 "note": "All trades together always win 40 in 100. The shaded area holds eight of ten runs of the sized plan. No trading costs. Real trades lose together more often than these do.",
 "source": "Simulation, 800 runs; 20,000 runs agree within a point"
}
```

If strong trades win 50 times in 100, sizing turns +46% into about +76%, with falls of the same depth. If they win 40 in 100 like all the others, the profit stays where it was and the worst fall deepens from 12% to 14%. At 30 in 100, more than half of the profit is gone.

So the sizing adds no skill. It multiplies whatever knowledge the feeling contains, including none.

How long until a trader knows? Suppose strong trades do win 50 in 100 and the rest 37. To have four chances in five of seeing that gap clearly takes about 150 strong trades, and so about 600 trades in all. With a smaller gap, 45 against 38, it takes about 2,400. Until then nobody can tell knowledge from mood. A fixed unit gives up some profit if the feeling is good, and protects if it is not.

He also changes size by streak: small when cold, large when hot. We ran that habit by itself on 72,947 real breakouts of US shares since 2016, after costs, each with the same stop and an exit after 20 days at the latest. Such breakouts earned nothing on average. After a run of good results the next ones were no better; if anything they were slightly worse.

In simulated small accounts that picked from these trades, half size after three losses in a row reduced the typical worst fall from 46% to 41%. Average size had dropped by 14%, which explains the whole difference. Double size after three wins deepened the fall to 51% and earned nothing extra. A streak in a mechanical signal carries no news. A streak in a person may, because tired and angry people trade worse, and only that person's own log can show it.

> [!evidence] How the streaks were tested
> A breakout is the first close above the highest close of 60 days, in shares above $5 with at least $20m traded a day, delisted companies included. Purchase at the next opening, stop two average daily ranges below, out after 20 sessions, 0.05% cost each way. April 2016 to November 2026.
>
> "Hot" means that the last 200 finished breakouts in the whole market had a positive average. The next ones then made 0.10 of the risk less than after cold stretches (range 0.21 less to nothing, from resampling months). With the last 20 or 50 the difference is within chance. With the last 1,000 it is 0.15 less.
>
> The accounts: 400 random ones, at most five positions, 1% risk, about 960 trades each. All sizing plans took the same trades. The rule is run by itself; it says nothing about his judgement of when he is seeing the market well.

## His compass worked when he learned to read it

Before size comes direction. His mentor at a Pittsburgh bank, Speros Drelles, taught him in the late 1970s that company earnings do not move the whole market. The Federal Reserve does. "It's liquidity that moves markets", he said in 2015: whether central banks are adding money or draining it.

That can be tested in public data. We took the crudest version: is the Fed's rate no higher than a year ago, or is it higher?

```figure
{
 "kind": "bar",
 "title": "The Fed's direction used to tell a lot about shares",
 "sub": "S&P 500 with dividends, percent a year, in months after the policy rate was level or lower than a year before, and after it was higher",
 "unit": "%",
 "x": ["1960 to 1989", "1990 to 2026"],
 "xName": "Period",
 "series": [{"name": "Rate level or lower", "values": [21.1, 9.3]}, {"name": "Rate higher", "values": [2.8, 13.1]}],
 "note": "357 months before 1990, 443 after. The gap before 1990 is 18 points, give or take 9. After 1990 it is −4, give or take 8: no clear difference.",
 "source": "Calculated from FRED (FEDFUNDS) and Shiller's monthly S&P 500 data"
}
```

For thirty years the difference was enormous. A rule that owned shares only while the rate was level or lower would have made 13.2% a year, against 10.4% for holding, and its worst fall was 9% instead of 39%. After 1990 the same rule made 5.8% against 10.8%, and it sat through the whole fall of 2008. Both figures charge 0.1% for each switch, too little for the early decades.

He learned the compass in the years in which it pointed most clearly. This is the crudest rule run by itself, and he adds judgement, charts and telephone calls. Still, it fits his own complaint that his work was harder in the 2010s, when rates stayed near zero. In 2018 he said that bonds and currencies had earned about 70% of his money before that.

> [!evidence] The test, a second version, and what he watches today
> **Method.** Each month's return is assigned by the policy rate of the month before, compared with twelve months earlier. Prices are monthly averages, bills pay the three-month Treasury rate. Comparing with 3, 6 or 18 months earlier, or splitting the period at 1980, 1985 or 1995, gives the same picture: a large gap before, none that can be told from chance after. So does a delay of two months, or setting apart the months in which the rate had moved by less than a quarter point.
>
> **His own sentence, tested.** In 2009 he said that shares generally go up when the money supply grows a lot faster than industrial production. We compared the yearly growth of M2 with that of industrial production, two months late as the data are published. Since 1960 shares made 10.5% a year when money grew faster and 12.4% when it did not. Before 1990 the rule pointed the right way, 12.2% against 2.9%, but that gap is within chance. The figures used are today's revised ones, which nobody had at the time.
>
> **The same gauges in November 2026.** Money +6.2% over a year, industrial production +1.8%. The Fed's rate was 3.88%, the same as a year before, after falling to 3.63% and rising again from September. The ten-year yield was 5.02% on 22 December.
>
> **What else he watches.** The inside of the stock market, which he called the best economic predictor in [June 2019](https://www.domainmondo.com/2019/06/druckenmiller-on-macro-analysis-of.html). In November 2026 he named four signs: the advance-decline line peaked on 14 August although the index peaked in October; defensive shares had begun to lead; copper had turned; the extra yield on risky company debt was widening.

> [!more] The boy without a business degree who was promoted over his boss
> He studied English and economics at Bowdoin College, left a doctorate in economics after about a semester and a half, and joined Pittsburgh National Bank as a trainee in 1976. Drelles made him head of research at about 25, over older analysts. By Druckenmiller's account the reason was that he was too young and inexperienced to know that he should not charge.
>
> He founded Duquesne Capital in February 1981 with $800,000 and two clients ([Pittsburgh Quarterly, 2025](https://pittsburghquarterly.com/articles/what-do-i-know-stanley-druckenmiller/)). Two early mistakes made two rules. In 1981 he was pessimistic, went only half to cash and lost 12% in a quarter. After that he went all the way. In 1982 a borrowed bet on Treasury-bill futures wiped out the firm's own capital in four days, and his view then proved right. He sold a quarter of the firm for $150,000 to survive ([chapter summary](https://the7circles.uk/?p=15746)).
>
> From 1985 he also worked for Dreyfus, and in 1988 Soros hired him. He kept Duquesne throughout.

## In public he did no better than a coin

Druckenmiller speaks in public several times a year, and his warnings travel far. We took the dated calls on a market or the economy, 2013 to 2024, from the interviews and reports we could open. The list is not complete.

One rule scores them all. What did the price do by the date he named, or after twelve months if he named none? A move of 3% his way is right, 3% against him is wrong (0.15 point for bond yields). Neither means less than that, a level he named that was not reached, or a move of 10% his way that was lost again.

```figure
{
 "kind": "custom",
 "module": "stan-druckenmiller-calls",
 "title": "Thirty-three calls and what followed",
 "sub": "Each small line is the price or figure he spoke about, from the day of the call. ▲ he expected a rise, ▼ a fall. Touch one",
 "height": 610,
 "alt": "A board of 33 small charts, one for each public call from 2013 to 2024. Twelve are marked right, fifteen wrong and six neither.",
 "data": {},
 "table": {"head":["When","About","He said","What followed","Score"],"rows":[["11 September 2013","US stocks","The market is topping.","It rose 18.3% in a year.","Wrong"],["18 January 2015","Euro","One euro will cost less than a dollar within a year or two.","The euro fell 8% in two years and never reached one dollar. Right about the way, wrong about the place.","Neither"],["April 2015","Chinese shares","A boom in China within 6 to 12 months is very likely.","He spoke of the economy, and called the shares cheap. The Hong Kong index of Chinese companies fell 36% in a year.","Wrong"],["April 2015","US stocks","US shares will keep climbing.","The index fell 1.2% in a year.","Neither"],["April 2015","Japanese shares","Japanese shares will keep climbing.","The Nikkei index fell 15% in a year.","Wrong"],["April 2015","Euro","Bets that the dollar keeps rising against the euro.","The euro rose 6.6% in a year.","Wrong"],["April 2015","Fed rate","No confidence that the Fed will raise rates in 2015.","The Fed raised its rate on 16 December 2015.","Wrong"],["April 2015","Oil","The price will rise by next year.","US crude was 28% cheaper a year later.","Wrong"],["November 2015","US stocks","Works on the assumption that a bear market began in July.","The index fell 13% to February, then came back: −1% after a year.","Neither"],["November 2015","Euro","Still betting against the euro.","It rose 1.4% in a year.","Neither"],["November 2015","Amazon","Praises the company, which he had just bought.","It rose 22.7% in a year.","Right"],["4 May 2016","US stocks","Get out of the stock market.","It rose 16.5% in a year.","Wrong"],["4 May 2016","Gold","His largest currency holding.","It fell 3.7% in a year.","Wrong"],["10 November 2016","US stocks","A large bet on economic growth.","It rose 19.1% in a year.","Right"],["10 November 2016","US bond yields","Bets that bonds fall and yields rise.","The ten-year yield rose from 2.15% to 2.40%.","Right"],["10 November 2016","Gold","Sold it all on election night.","Gold fell 11% in five weeks. A year later it was back where he had sold. By then he had bought again.","Neither"],["10 November 2016","Euro","Likes the dollar, above all against the euro.","The euro fell to $1.04 in December, then rose: +7% after a year.","Wrong"],["18 December 2018","US bond yields","Even at these yields he likes Treasuries.","The ten-year yield fell from 2.82% to 1.92% in a year.","Right"],["3 June 2019","Bonds against stocks","Has sold his stocks and bought Treasuries.","Long Treasury bonds returned 23% in a year, the index 16%. For the first six months the index had led, and he called himself wrong.","Right"],["12 May 2020","US stocks","Risk and reward may be the worst of his career.","It rose 41.6% in a year.","Wrong"],["8 June 2020","US stocks","The breadth of the rally could carry shares higher.","It rose 30.8% in a year. Four weeks earlier he had warned against shares.","Right"],["9 September 2020","US stocks","The next three to five years will be very, very challenging.","The index was 31% higher after three years and 92% higher after five.","Wrong"],["9 September 2020","US inflation","Could reach 5% to 10% in four or five years.","It peaked at 9.0% in June 2022. By 2025 it was near 3%.","Right"],["3 February 2021","Dollar","Has a very, very short dollar position.","The dollar index rose 4.7% in a year.","Wrong"],["3 February 2021","US bond yields","Is short long-term Treasuries.","The ten-year yield rose from 1.15% to 1.82% in a year.","Right"],["3 February 2021","Commodities","Holds commodities against inflation (scored on US crude).","US crude, our stand-in, rose 62% in a year.","Right"],["11 May 2021","US stocks","Would be surprised to own any at the end of the year.","It was 15% higher at the end of the year he named, then fell: −5% a year after the call.","Right"],["9 June 2022","US stocks","The bear market has a ways to run.","The index fell another 11% to October, then turned: +7% after a year.","Neither"],["28 September 2022","US economy","A hard landing by the end of 2023.","He later defined it as unemployment above 5%. It was 3.8% in December 2023.","Wrong"],["25 April 2023","Dollar","His one trade with high conviction: the dollar falls.","It rose 4.4% in a year.","Wrong"],["7 June 2023","Nvidia","Could own it for two or three more years.","The share price more than tripled in a year. He sold early.","Right"],["October 2023","Short against long bonds","Buys two-year notes, sells 30-year bonds.","The 30-year yield went from level with the two-year to 0.4 point above it.","Right"],["7 May 2024","Nvidia","AI may be a little overhyped now, but underhyped in the long term. He has cut his shares.","It rose 29.3% in a year.","Wrong"]]},
 "note": "His words are shortened. This scores what he said in public. It says nothing about what he owned, how much, or for how long.",
 "source": "Calls: press reports and transcripts, listed below. Prices: Yahoo Finance and FRED"
}
```

Twelve right, fifteen wrong, six neither. A coin would do about as well, and so few calls prove neither skill nor the lack of it. Measured after six months or after two years the balance is much the same.

Seven of the calls were warnings about US shares. A year later the index was higher after five of them, by 15.6% on average over all seven. An ordinary twelve months in those years brought 12.6%. A gap of that size is chance: seven days picked at random do as well one time in four. The warnings carried no news either way.

None of this measures his money. In May 2020 he called the risk in shares perhaps the worst of his career, changed his mind within four weeks, and later said that his family office had ended the year up 42% ([CNBC, 2021](https://www.cnbc.com/2021/05/11/stanley-druckenmiller-is-riding-the-raging-mania-in-stocks.html)). In June 2019 he said that he had gone from 93% invested to nothing after one tweet about tariffs in May ([CNBC](https://www.cnbc.com/2019/06/04/stan-druckenmiller-bought-treasurys-after-trumps-may-china-tweet.html)). Six months later he said he could not have been more wrong, and that his return for the year had just reached double digits ([CNBC](https://www.cnbc.com/2019/12/18/stanley-druckenmiller-says-he-couldnt-have-been-more-wrong-this-year.html)). A listener who stopped at June had half of the story.

> [!evidence] Every call with its source, and five that are still open
> | When | Call | Score |
> |---|---|---|
> | 11 September 2013 | [US stocks](https://thefelderreport.com/2013/09/12/stan-druckenmiller-i-believe-the-market-is-topping/): The market is topping | Wrong |
> | 18 January 2015 | [Euro](https://gist.github.com/timhwang21/e6a2b24e064182dd9099ad00e4f4f9a6): One euro will cost less than a dollar within a year or two | Neither |
> | April 2015 | [Chinese shares](https://www.marketfolly.com/2015/04/stan-druckenmiller-on-oil-china.html): A boom in China within 6 to 12 months is very likely | Wrong |
> | April 2015 | [US stocks](https://www.investmentnews.com/ria-news/3-surprises-billionaire-stan-druckenmiller-expects/61963): US shares will keep climbing | Neither |
> | April 2015 | [Japanese shares](https://www.investmentnews.com/ria-news/3-surprises-billionaire-stan-druckenmiller-expects/61963): Japanese shares will keep climbing | Wrong |
> | April 2015 | [Euro](https://www.investmentnews.com/ria-news/3-surprises-billionaire-stan-druckenmiller-expects/61963): Bets that the dollar keeps rising against the euro | Wrong |
> | April 2015 | [Fed rate](https://www.investmentnews.com/ria-news/3-surprises-billionaire-stan-druckenmiller-expects/61963): No confidence that the Fed will raise rates in 2015 | Wrong |
> | April 2015 | [Oil](https://www.investmentnews.com/ria-news/3-surprises-billionaire-stan-druckenmiller-expects/61963): The price will rise by next year | Wrong |
> | November 2015 | [US stocks](https://www.marketfolly.com/2015/11/stan-druckenmillers-dealbook-conference.html): Works on the assumption that a bear market began in July | Neither |
> | November 2015 | [Euro](https://www.wealthprofessional.ca/news/industry-news/one-of-the-worlds-best-investors-shares-his-insights/199039): Still betting against the euro | Neither |
> | November 2015 | [Amazon](https://www.marketfolly.com/2015/11/stan-druckenmillers-dealbook-conference.html): Praises the company, which he had just bought | Right |
> | 4 May 2016 | [US stocks](https://awealthofcommonsense.com/2016/11/you-are-not-stanley-druckenmiller/): Get out of the stock market | Wrong |
> | 4 May 2016 | [Gold](https://awealthofcommonsense.com/2016/11/you-are-not-stanley-druckenmiller/): His largest currency holding | Wrong |
> | 10 November 2016 | [US stocks](https://www.cnbc.com/2016/11/10/druckenmiller-making-large-bet-on-economic-growth-on-trump-win-sells-gold.html): A large bet on economic growth | Right |
> | 10 November 2016 | [US bond yields](https://www.marketfolly.com/2016/11/stan-druckenmiller-i-basically-have.html): Bets that bonds fall and yields rise | Right |
> | 10 November 2016 | [Gold](https://www.cnbc.com/2016/11/10/stanley-druckenmiller-says-all-the-reason-hes-owned-gold-are-ending.html): Sold it all on election night | Neither |
> | 10 November 2016 | [Euro](https://www.marketfolly.com/2016/11/stan-druckenmiller-i-basically-have.html): Likes the dollar, above all against the euro | Wrong |
> | 18 December 2018 | [US bond yields](https://www.bnnbloomberg.ca/investing/video/druckenmiller-says-even-at-these-yields-i-like-treasuries~1567565/): Even at these yields he likes Treasuries | Right |
> | 3 June 2019 | [Bonds against stocks](https://www.cnbc.com/2019/06/04/stan-druckenmiller-bought-treasurys-after-trumps-may-china-tweet.html): Has sold his stocks and bought Treasuries | Right |
> | 12 May 2020 | [US stocks](https://www.cnbc.com/2020/06/08/stanley-druckenmiller-said-hes-been-humbled-by-market-comeback-underestimated-the-fed.html): Risk and reward may be the worst of his career | Wrong |
> | 8 June 2020 | [US stocks](https://www.cnbc.com/2020/06/08/stanley-druckenmiller-said-hes-been-humbled-by-market-comeback-underestimated-the-fed.html): The breadth of the rally could carry shares higher | Right |
> | 9 September 2020 | [US stocks](https://www.cnbc.com/2020/09/09/stanley-druckenmiller-says-were-in-a-raging-mania-and-the-next-3-to-5-years-will-be-challenging.html): The next three to five years will be very, very challenging | Wrong |
> | 9 September 2020 | [US inflation](https://www.cnbc.com/2020/09/09/druckenmiller-is-worried-about-inflation-says-it-could-hit-as-high-as-10percent-in-coming-years.html): Could reach 5% to 10% in four or five years | Right |
> | 3 February 2021 | [Dollar](http://www.international-economy.com/TIE_W21_Druckenmiller.pdf): Has a very, very short dollar position | Wrong |
> | 3 February 2021 | [US bond yields](http://www.international-economy.com/TIE_W21_Druckenmiller.pdf): Is short long-term Treasuries | Right |
> | 3 February 2021 | [Commodities](http://www.international-economy.com/TIE_W21_Druckenmiller.pdf): Holds commodities against inflation (scored on US crude) | Right |
> | 11 May 2021 | [US stocks](https://www.cnbc.com/2021/05/11/stanley-druckenmiller-is-riding-the-raging-mania-in-stocks.html): Would be surprised to own any at the end of the year | Right |
> | 9 June 2022 | [US stocks](https://www.bnnbloomberg.ca/druckenmiller-warns-bear-market-has-a-ways-to-run-as-fed-hikes-rates-1.1776859): The bear market has a ways to run | Neither |
> | 28 September 2022 | [US economy](https://www.cnbc.com/2022/09/28/cnbc-transcript-duquesne-family-office-chairman-ceo-stanley-druckenmiller-speaks-with-cnbcs-joe-kernen-live-during-the-cnbc-delivering-alpha-conference-today.html): A hard landing by the end of 2023 | Wrong |
> | 25 April 2023 | [Dollar](https://ii.co.uk/analysis-commentary/hedge-fund-icons-steadfast-stance-us-dollar-ii527792): His one trade with high conviction: the dollar falls | Wrong |
> | 7 June 2023 | [Nvidia](https://www.bloomberg.com/news/videos/2023-06-07/druckenmiller-sees-owning-nvidia-for-two-to-three-years-video): Could own it for two or three more years | Right |
> | October 2023 | [Short against long bonds](https://fortune.com/2023/11/01/stanley-druckenmiller-nervous-economy-asset-bet/): Buys two-year notes, sells 30-year bonds | Right |
> | 7 May 2024 | [Nvidia](https://www.nbcconnecticut.com/news/business/money-report/stanley-druckenmiller-cut-his-nvidia-stake-in-late-march-says-ai-may-be-a-bit-overhyped-short-term/3284318/): AI may be a little overhyped now, but underhyped in the long term. He has cut his shares | Wrong |
>
> **Still open.** The Dow will not be much higher in ten years (28 September 2022): it stood 70% higher on 24 December 2026, with six years to go. The dollar loses its place as the main reserve currency within 15 years (May 2021). Bonds fall, in "six months or six years" ([October 2024](https://www.fool.com/investing/2024/10/20/does-stanley-druckenmiller-know-something-wall-str)): the ten-year yield was 4.0% then and 5.0% now. The dollar falls (Morgan Stanley interview of early 2026): the dollar index has gained about 9% since the end of January. In the same talk he was short US bonds as a hedge, and there the ten-year yield has risen from 4.3% to 5.0%.
>
> **How firm is the score?** With a threshold of 5% it is 12 right, 12 wrong, 9 neither. The 26 calls on a single price give 8 right and 11 wrong after six months, 9 and 13 after twelve, 11 and 12 after twenty-four.
>
> **Limits.** Reporters choose striking remarks, some calls overlap, and other calls surely exist. These need a caution:
>
> - **Euro, January 2015.** Said in a private club; the transcript spread later. Dated from the April interview it would also be neither.
> - **China, 2015.** He spoke of the economy. The share index is our stand-in, as US crude is for commodities in 2021.
> - **Hints.** Gold in May 2016, the bear market of November 2015 and shares in June 2020 were less than firm forecasts.
> - **June 2019.** He said he bought the bonds to stay out of the market, without trying to make money.
> - **May 2021.** He expected to be out of shares by the end of the year. Counted to that day the call is wrong, since the index was 15% higher.
> - **Early 2021.** The talk was recorded on 21 January and released on 3 February.

## The reversal is his method, and listeners often miss it

The columnist Ben Carlson made the case against following him in 2016: the public hears the call and misses the change of mind ([A Wealth of Common Sense](https://awealthofcommonsense.com/2016/11/you-are-not-stanley-druckenmiller/)). Druckenmiller jokes that he changes his mind every three weeks. In the five cases we could date it took him between three days and ten months.

```figure
{
 "kind": "hbar",
 "title": "How long until he was on the other side",
 "sub": "Calendar days between two opposite positions, as he or the press dated them",
 "unit": "days",
 "dp": 0,
 "rows": [
  ["Shares, October 1987", 3, "130% long on Friday, short on Monday"],
  ["A trade planned for three years", 5, "his own example, 2026"],
  ["Technology, 2000", 45, "sold late January, bought 10 March"],
  ["Gold, 2016", 50, "sold on election night, bought again from late December"],
  ["Copper, 2026", 291, "long on 30 January, short on 17 November"]
 ],
 "note": "January 2000 and December 2016 are known only to the part of the month, so those two are estimates. Copper: the two days on which he spoke; he may have turned earlier.",
 "source": "Schwager 1992 (summary); Morgan Stanley 2026; speech of 2015; Bloomberg, February 2017; TomorrowX 2026"
}
```

October 1987 shows why the habit is worth more than the forecast. He was short and ahead, thought the fall was over, and bought on the Friday afternoon. The plan was to leave on Monday morning if the market did not bounce. Monday brought the largest one-day fall in the history of the US market. He sold into the first small recovery, went short, and by his account ended the month with a gain (Schwager summary).

The same speed has a price. He bought Nvidia in late 2022 and said in June 2023 that he might own it for two or three more years ([Bloomberg](https://www.bloomberg.com/news/videos/2023-06-07/druckenmiller-sees-owning-nvidia-for-two-to-three-years-video)). His filings show the rest.

```figure
{
 "kind": "line",
 "title": "A plan of years, over in fifteen months",
 "sub": "Nvidia shares held by his family office at the end of each quarter, in millions, adjusted for the 10-for-1 split of June 2024",
 "unit": "m",
 "points": true,
 "x": ["Sep 22", "Dec 22", "Mar 23", "Jun 23", "Sep 23", "Dec 23", "Mar 24", "Jun 24", "Sep 24"],
 "series": [{"name": "Nvidia shares", "values": [0, 5.83, 7.91, 9.5, 8.75, 6.17, 1.76, 0.21, 0]}],
 "marks": [["Jun 23", "says two or three more years"], ["Mar 24", "sold at $80 to $95"]],
 "note": "Call options, which he also held at the end of 2023, are left out.",
 "source": "SEC, Forms 13F of Duquesne Family Office",
 "sourceUrl": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001536411&type=13F-HR&dateb=&owner=include&count=40"
}
```

He sold because the price had tripled in a year and looked expensive. In October 2024, with the share at $136, he called it "a big mistake" ([NBC](https://www.nbcchicago.com/news/business/money-report/stanley-druckenmiller-says-hes-licking-my-wounds-from-selling-nvidia-too-soon/3576080)). His own rule is to sell when the reason has gone. The reason was still there.

He can also hold. His filings show Natera, a maker of genetic tests, from late 2022 to today. At the end of September 2026 it was 29% of the shares he reported.

> [!more] The family office in September 2026, and what such a filing hides
> A Form 13F lists the US-listed shares and options a large manager owns at the end of a quarter, up to 45 days late. It leaves out short sales, bonds, currencies, futures and most foreign shares. For this investor that is much of the book.
>
> The filing for 30 September 2026 lists 65 rows worth $4.47bn, down from 95 rows and $5.21bn in June. The largest were Natera (29.2%), Seagate (7.1%), Amazon (4.3%), Fox (4.3%) and YPF (4.0%) ([SEC](https://www.sec.gov/Archives/edgar/data/1536411/000153641126000011/xslForm13F_X02/form13f_20260930.xml)).
>
> - Natera: 643,530 shares at the end of 2022, about 3.6m in September 2024, between 2.5m and 3.6m since.
> - Teva: 1.4m shares in September 2024, 16.6m a year later, none by September 2026, after the price had about doubled.
> - Coupang: 22.9m shares cut to 2.7m.
> - Taiwan Semiconductor: 589,680 shares cut to 32,700 in the latest quarter. Alphabet: sold.
>
> He said in 2021 that he holds 15 to 20 names ([The Hustle](https://thehustle.co/stanley-druckenmiller-q-and-a-trung-phan)). The filings of 2023 to 2026 list 41 to 95 rows. A few are large and the rest are small.

## The 30% a year is his own firm's number

When he announced the end of Duquesne on 18 August 2010, Bloomberg wrote that its returns had averaged 30% a year since 1986 and that it had never had a losing year. The later versions we found repeat that figure. It starts in 1986 because that is when he set up a formal fund, with fees of 1% a year and 20% of the profit. The report cites no audited table, and does not say whether the figure is before or after fees. No list of the yearly returns is public.

| Claim | Who says so | What stands behind it |
|---|---|---|
| 30% a year on average | Bloomberg, 2010 | "Since 1986". No table, no auditor named |
| No losing year at Duquesne | Bloomberg, 2010; he himself, often | Calendar years only. Down about 15% during 2000 |
| The year 1987: +99% | He himself, 2025 | Nothing published |
| The year 2008 | Bloomberg: +11%. Institutional Investor: +3% | The second figure is "according to an investor" |
| 42% a year, 1981 to 1985 | He himself, 2025 | Small sums |
| No losing year since 2010 | He himself, 2022 and 2026 | His own money, nothing published |

In November 2026 he took some of the shine off himself. He had large falls within the years, he said. He "was just never down from December 31st to December 31st", and that was "the luck of the calendar" (TomorrowX transcript).

A little arithmetic supports him. Take a fund that really earns 30% a year on average, with yearly results spread by about 20 points around it. It gets through 29 years without a loss in roughly one case in five, if the years do not depend on each other. With a spread of 25 points it is one in twenty. An average of 30% makes the clean sheet possible, and luck does the rest.

The Quantum Fund, which he led from 1989 to April 2000, is better documented, because its results were printed at the time.

```figure
{
 "kind": "bar",
 "title": "Quantum was brilliant, then ordinary",
 "sub": "Return per calendar year, percent. The index includes dividends",
 "unit": "%",
 "x": ["1993", "1994", "1995", "1996", "1997", "1998", "1999", "2000"],
 "xName": "Year",
 "series": [
  {"name": "Quantum Fund", "values": [61.5, 3.5, 39.0, -1.5, 17.0, 12.4, 35.0, -22.0]},
  {"name": "S&P 500", "values": [10.0, 1.3, 37.2, 22.7, 33.1, 28.3, 20.9, -9.0]}
 ],
 "note": "The bar for the fund in 2000 ends in late April, when he left. The index bar is the whole year.",
 "source": "International Directory of Company Histories (1993-98); Bloomberg, 28 April 2000; NYU Stern (index)"
}
```

From 1989 to 1993 it made about 40% a year ([company history](https://www.encyclopedia.com/books/politics-and-business-magazines/soros-fund-management-llc)). From 1993 to 1999 it made 22.2% a year and the index 21.3%. It carried different risks, so the comparison is rough. The years that made the legend were the early ones.

> [!more] Why he stopped, and what critics say
> **2010.** He closed Duquesne with about $12bn. His letter spoke of the toll of each fall and of three years below his own standard. More than $10bn was harder to manage, and ten other managers already ran about half of the money (Bloomberg, 2010).
>
> **Other large losses at Quantum.** About $600m in one day on the yen, 14 February 1994; other reports range from $350m to $800m ([Los Angeles Times](https://www.latimes.com/archives/la-xpm-1994-03-07-fi-31188-story.html)). About $2bn in Russia in 1998, by a press report we did not open. In 2009 he called the Indonesian rupiah his worst memory, a loss of well over $1bn.
>
> **Forecasts.** The Irish Times listed his reversals in [2023](https://www.irishtimes.com/business/2023/05/16/druckenmiller-sees-lost-decade-ahead-for-stocks) as a warning to followers. He has described his own bearish bias.
>
> **Debt.** He has warned of US public debt and pension promises since at least 2013. Critics answered that the framing blames pensions for problems caused by low wages ([Demos, 2013](https://www.demos.org/blog/how-baby-boomers-stole-trillions-dollars-millennials)).
>
> **An article written with AI.** In August 2026 he criticised the bond purchases of Treasury Secretary Scott Bessent, once his colleague at Soros. The text had been written with an AI tool, which he confirmed and defended ([NOTUS](https://www.notus.org/media/stanley-druckenmillers-wsj-op-ed-bessent-ai)). Another former partner, Kevin Warsh, has chaired the Federal Reserve since May 2026 ([CBS](https://www.cbsnews.com/news/kevin-warsh-sworn-in-federal-reserve-chair/)).
>
> We found no regulatory or legal action against him.

## In November 2026 he is betting small, on purpose

At a conference in Austin on 17 November 2026 he said that he could not remember having less clarity about the next twelve months. His shares, long and short, roughly cancel out. He is short copper, which he had owned in January ([report](https://pro.edgex.exchange/en-US/news/article/druckenmiller-goes-neutral-on-stocks)).

Asked whether this was one of his cold streaks, he said no: his results had been excellent for three or four years. What he lacked was a clear view. In both cases he bets small. "When I'm cold, I try and make little bunts", he said, a term from baseball for a soft tap that only tries to reach first base (TomorrowX transcript). The man known for the largest bets describes most of his years as quiet ones of 5 to 8%, with a run of three or four strong years in between.

That is the part of the legend that seldom gets quoted. The large bet is rare, and what surrounds it is small and patient.

## What carries over is the order: evidence first, size second

**Day trading.** A fixed unit is the right default until a log shows that one kind of trade is better than the others. The label has to be written down before the entry, because after the result every winner felt strong. If the labelled trades do better over some 150 cases, a larger unit has a reason, and half as much again is a gentler start than three times. His other habit needs no proof: decide before the entry what will end the trade, as he did on the Friday before the crash.

**Swing trading.** Size and risk are different numbers. A position of 30% of an account with a stop 3% away puts 0.9% at risk, if the stop holds. A share can open far below it, and a company report is the usual occasion. The pound's narrow band spared him that. Technology shares did not. The second lesson is January 2000: a good exit still has to be survived. A rule such as "no return without a new entry signal" is dull and would have saved $3bn.

> [!test] Three tests for a trade log
> - Before each entry write A or B, where A means "I would like to bet more". After 150 A trades compare the average result, in multiples of the amount risked. With 150 A trades a gap below about 0.3 can still be chance.
> - Compare trades entered right after three losses in a row with all others. In the mechanical breakouts above the difference was 0.02 of the amount risked, too small to matter. A clearly larger gap points to the trader.
> - List every trade re-entered within a few weeks of a planned exit, without a new signal. Compare it with first entries.

**Investing.** For someone who buys an index fund every month, his public record is an argument for staying with the schedule. A year after his warnings the index was usually higher. In the spring of 2020 he had made 3% while the market rose 40% from its low, and said that it had humbled him ([CNBC](https://www.cnbc.com/2020/06/08/stanley-druckenmiller-said-hes-been-humbled-by-market-comeback-underestimated-the-fed.html)). He could correct the mistake within weeks because the markets are his whole day. A listener would have had to hear the second call as well.

> [!more] What cannot be copied
> - **Deep markets.** Bets of several billion need currencies and government bonds, and the credit lines of a large fund.
> - **People.** Soros as a second opinion on size, a team of analysts, and business owners who take his call.
> - **The era.** Long US government bonds yielded about 14% when he began. Their long fall paid for much of his early record.
> - **Terms.** Client money with a yearly share of the profit then, several billion dollars of his own and nobody to answer to now.

> [!more] Seven questions asked of every name in this series
> | Question | What the record shows |
> |---|---|
> | Sizing | About a third first, more when the price agrees, very large only in deep markets with a small loss if wrong |
> | After losses | Small bets until results return. One break of four months, in 2000 |
> | Keeping gains | No targets. Sells when the reason has gone. Nvidia is the exception he regrets |
> | Market filter | Central banks first, then the inside of the stock market, then price against news |
> | Separate books | Not found for himself. At Duquesne ten managers ran about half of the money |
> | Records | No journal found. He retells his worst trades in public, with varying numbers |
> | Preparation against execution | 15% of the information, then the bet, then the research. He says his edge is pulling the trigger |
>
> [Ray Dalio](/research/ray-dalio) took the opposite road, with many small unrelated bets run by written rules. The [global macro primer](/research/global-macro-primer) explains the terms. The note on [Ed Thorp](/research/ed-thorp) shows how to work out a ceiling for size.

> [!more] Sources, and what was not opened
> **His own words:** talk with Jeff Feig for Citi, 2009 (transcript); speech at the Lost Tree Club, January 2015 (transcript with garbled passages); CNBC transcript, September 2022; Morgan Stanley, [early 2026](https://www.morganstanley.com/insights/videos/hard-lessons/duquesne-stan-druckenmiller-iliana-bouzali); TomorrowX, November 2026 (transcript). Transcripts made by third parties can contain errors.
>
> **Data:** Yahoo Finance, FRED, Shiller's monthly S&P 500 series, Forms 13F.
>
> **Read only in summary or excerpt:** Schwager's *The New Market Wizards* (1992); the Wall Street Journal of 22 May 2000; the 2018 Real Vision interview. **Not opened:** Sebastian Mallaby's *More Money Than God* (2010). A line about earnings and the Federal Reserve is often dated to a Barron's interview of 1988. The wording that circulates is from the 2015 speech, where he credits Drelles.
>
> **Not done:** a count of how much of his share portfolio changes each quarter. The figures from filings in this note were read for its first edition in November 2026 and not downloaded again.

This is a study of how one person invests. It is not advice.
