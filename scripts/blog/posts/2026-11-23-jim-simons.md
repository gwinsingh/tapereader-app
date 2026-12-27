---
title: "Jim Simons: a tiny edge, millions of trades, low costs"
date: 2026-11-23
updated: 2026-12-27
edition: 2
order: 9
short: Jim Simons
tags: [research, profile, investor-styles, quant]
series: investor-styles
summary: A computer model that was right little more than half the time, on a huge number of trades. What made that enough, and what a private trader can use.
hook: A fund reported to have made $104.5bn was right "only slightly more often than not". The rest was a great many trades, low costs and borrowed money.
fit: Shares and futures · mostly under three months · computer models · systematic and day traders, fund managers
proof: Yearly returns from a biography; Senate papers and government notices confirm parts of them. No audit is public.
accent: "#4a3f9f"
accentDark: "#ada2f2"
cover: jim-simons-cover
coverAlt: Ten thousand small squares, one for each trade of a model that is right 50.75% of the time. Winning and losing squares look evenly mixed. Below them a thin strip of 150 squares is all that remains when every loss has been paid for with a win.
vault: Studies/30 Investor Styles/20 Profiles/Jim Simons
---

> [!short]
> - **How he made money:** a computer model made small, short forecasts for thousands of shares and futures. It was right a little more than half the time, traded cheaply and used borrowed money.
> - **What he achieved:** his Medallion fund is reported to have made 39% a year after fees from 1988 to 2018, with one losing year.
> - **What to copy:** four habits of bookkeeping. Count the trades before believing in an edge, subtract the costs, write down an end date, change one thing at a time.
> - **What to handle with care:** the loans. They suited a fund whose bets cancelled out most of the market's swings. Five shares in a private account do not.

## Wrong almost half the time

Jim Simons, who died in 2024, was a mathematician and former code breaker. He founded Renaissance Technologies, the firm behind the Medallion fund. By his biographer's table Medallion made $104.5bn before fees from 1988 to 2018.

In 2014 the firm told the US Senate how good its predictions were. They made money "only slightly more often than not" ([written statement](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/STMT%20-%20Renaissance%20%28July%2022%202014%29.pdf)).

How can so little be enough? Part of the answer goes back to June 1989. Medallion was fifteen months old, held about $20m and had been losing all year. In April it was about 30% below its peak ([Bloomberg, 2007](https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1114/renaissance.html)). Simons told his staff to stop trading.

They took about six months to rebuild the system. Elwyn Berlekamp, a Berkeley mathematician who had bought the largest share of the trading company, moved it to much shorter trades with his colleagues. In 1990 the fund made 55% after fees ([his account](https://math.berkeley.edu/~berlek/bus.html)).

A short trade makes room for the next one, and a small edge needs a great many tries.

## Thousands of small bets, each with an end date

Picture one day trader's setup traded on a thousand different shares at once, about half of them bought and half [sold short](def:short). If the whole market drops, the two halves roughly cancel out. What is left is the small average advantage.

Simons looked for small, brief mistakes in prices. In 2008 he told Congress that his models tended to buy what had recently fallen out of favour and to sell what had been in favour. The exact signals have never been published.

Being wrong is cheap, because each forecast is small and runs out after a fixed time. Some trades lasted seconds. From 2007 to early 2009 about three quarters of Medallion's positions were closed within two months. Trading had to be cheap too: in 2000 the firm employed 20 traders whose job was to carry out the model's orders at the lowest cost.

Simons refused two kinds of trade: one that rests on somebody's hunch, and one where prices "must" come together but nobody can say by when.

> [!card] A map of the machine
> | Station | What happens there |
> |---|---|
> | Data | Prices, news, company filings, even weather reports, collected and cleaned |
> | A pattern | Kept only if chance is an unlikely cause and it holds in different periods |
> | The forecast | Small, with a fixed and short life |
> | The cost | Estimated before the trade, the order's own push included |
> | The size | Set by the model, from the forecast, the risk and the cost |
> | The people | Improve the model, one or two small changes a week |
> | An emergency | Managers may make everything smaller |
> | The profits | Mostly paid out, so the fund stays small enough to trade |
>
> From a magazine profile of 2000 and the firm's Senate evidence of 2014. The order is ours. [More on the model](#how-does-the-model-work-as-far-as-anyone-has-said)

## Right 51 times in 100, on a $50,000 account

Take a day trader who puts the whole $50,000 into every trade: 1,000 shares at $50. The target is 50 cents away and so is the [stop](def:stop), and each is filled exactly. A winner brings $500, a loser costs $500, and 51 trades in 100 win. The cost per share covers buying and selling together.

| 100 trades | No costs | One cent a share | Two cents a share |
|---|---|---|---|
| 51 winners | $25,500 | $25,500 | $25,500 |
| 49 losers | −$24,500 | −$24,500 | −$24,500 |
| Costs | $0 | −$1,000 | −$2,000 |
| **Left** | $1,000 | $0 | −$1,000 |

The edge is worth $10 a trade, or one cent a share. Buying at the seller's price and selling at the buyer's costs exactly that when the two are a cent apart.

Luck hides it. Even without costs, this trader is behind after 100 trades about 38 times in 100.

The figure uses 50.75%, a number Simons's colleague Robert Mercer is said to have told a friend, never confirmed.

```figure
{
 "kind": "custom",
 "module": "jim-simons-coin",
 "title": "Find the edge",
 "sub": "Every trade wins or loses 1% of its size. Add trades and watch for the moment the line leaves the grey band. Then add a cost.",
 "height": 600,
 "alt": "A line of running profit inside a widening grey band that shows what luck alone would do. After 100 trades at a 50.75% win rate the line is lost in the band. After a million it is far above it. A cost of 0.015% per trade removes the edge altogether.",
 "data": {},
 "table": {
  "head": ["Cost per trade, in and out", "Left per $10,000 trade", "Trades needed to stand clear of luck"],
  "rows": [["nothing", "$1.50", "about 17,800"], ["0.005%", "$1.00", "40,000"], ["0.010%", "$0.50", "160,000"], ["0.015%", "$0", "never"]]
 },
 "note": "A simulation with invented trades. Clear of luck means two standard deviations from zero. An edge of exactly this size passes that line only about half the time at the number shown, so the true need is higher. Real trades also lean on each other, which raises it again.",
 "source": "Calculated for this note; the 50.75% is a reported remark"
}
```

At 50.75%, without costs, the edge needs about 17,800 trades to show. Two trades a day would need 36 years. Through two banks alone, Renaissance sent more than 100,000 a day ([Senate hearing](https://www.govinfo.gov/content/pkg/CHRG-113shrg89882/html/CHRG-113shrg89882.htm)).

## Four habits that need no computer

**Count first, believe later.** A larger edge shows sooner. A log with 45% winners, each bringing twice what a loser costs, needs about 75 trades, after costs, to stand clear of luck. With 48% winners that bring 1.2 times a loser, it is about 1,500. Those are low counts: a real edge of that size still fails the test about half the time. [Counts for five kinds of log](#how-many-trades-does-a-log-need)

**Take the costs off before admiring the result.** The simplest public version of his idea bets every evening against each share's move that day. On 1.37 million such bets since 2016 it was right 50.52% of the time and made 73 cents per $10,000. A cost of $1 turns that into a loss, and even the 73 cents could be luck. This tests a public rule, not the firm's own signals. [The test](#does-a-simple-contrarian-rule-pay)

**Write an end date beside the trade.** The firm gave every forecast one. If a breakout is supposed to work within five days, a swing trader can write down day five next to the stop. **Not tested here.** A deadline will sometimes close a trade the day before it runs.

**Change one thing at a time.** Renaissance altered its program in one or two small steps a week. Someone who moves the stop, the target and the entry hour together cannot tell which one helped.

### One to handle with care: borrowed money

The firm said in 2011 that Medallion's stock positions were generally four to five times its capital. That worked because the whole moved so little.

In a simulation, a bumpy method that averages 12% a year turns $50,000 into about $195,000 in 20 years, in the middle case. With positions of twice the account the middle case ends near $20,000, and the lender sells out most runs. [Steady and bumpy, side by side](#what-does-a-loan-do-to-a-thin-edge)

Some of the borrowing ran through bank contracts that also lowered the tax bill. The US tax authority objected. In September 2021 Simons and other insiders settled, agreeing to pay up to about $7bn in tax, interest and penalties. The case never went to trial. [The settlement](#how-did-the-tax-dispute-end)

## The week he overruled the computer

In the second week of August 2007 funds of this kind were losing money together, and nobody at Renaissance could say why. By Wednesday the firm had to post more collateral for one basket of shares.

Peter Brown, who had helped to build the stock system, wanted to hold or even buy. Another senior colleague said to trust the models. Simons ordered the positions cut. "Our job is to survive," he said ([excerpt of the biography](https://www.institutionalinvestor.com/article/2bswabr234orjmebrnbb4/culture/bitter-lawsuits-epic-meltdowns-vicious-arguments-jim-simons-renaissance-made-him-billions-but-it-came-at-a-price)).

```figure
{
 "kind": "custom",
 "module": "jim-simons-thursday",
 "title": "Wednesday evening, 8 August 2007",
 "sub": "A public contrarian rule stands in for the fund. $100 on 31 July 2007, with borrowed money.",
 "height": 560,
 "alt": "A line falls from 100 dollars on 31 July to about 86 on 8 August 2007 at 12 dollars of positions per dollar of capital. Three choices, to halve, keep or double the positions, each lead to two endings: one more loss and then the rebound that came, or three losses in a row.",
 "data": {},
 "table": {
  "head": ["Choice on Wednesday, at 12 to 1", "By Monday, as it happened", "Had Thursday's loss come three times"],
  "rows": [["Cut by half", "$100", "$77"], ["Keep", "$114", "$69"], ["Double", "$140", "$54"]]
 },
 "note": "The stand-in lost money on other days than Medallion did, so its path is not the fund's, and how much Simons sold is not public. The second ending is invented: it repeats Thursday's loss three times. Trading costs and forced sales by lenders are left out, and both would make doubling worse. At 24 to 1 a loss of 4.2% on the positions takes everything.",
 "source": "Computed from Kenneth French's daily short-term reversal factor",
 "sourceUrl": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
}
```

The selling began on Thursday and pushed prices lower. By the end of the week Medallion had lost over $1bn, about 20%. A senior researcher wrote to Simons that he was wrong. On Friday prices steadied and he stopped selling.

In the figure, holding on ends at $114 and cutting by half at $100. Caution had a price, and Simons said he would do the same again. On Wednesday nobody could know that the losses had one day left. The fund ended the year up about 74% after fees.

In the autumn of 2008 the firm again ran its models at reduced size.

## The record shows one losing year in 31, and no outsider can audit it

```figure
{
 "kind": "bar",
 "title": "Medallion after fees, 1988 to 2018",
 "sub": "Reported return per calendar year, percent",
 "unit": "%",
 "sign": true,
 "x": ["88","89","90","91","92","93","94","95","96","97","98","99","00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18"],
 "xName": "Year",
 "series": [{"name": "After fees", "values": [8.8,-4.1,55.9,39.4,34.0,39.1,71.0,38.3,31.5,21.2,41.7,24.5,98.5,33.0,25.8,21.9,24.9,29.5,44.3,73.7,82.4,39.0,29.4,37.0,29.0,46.9,39.2,36.0,35.6,45.0,40.0]}],
 "note": "Two of the three best years, 2000 and 2008, were terrible for the stock market. The figures for 1988 to 1994, 2000, 2006 and 2008 are as published. The others are computed from the fund's reported size and profit and its fee: 5% of assets, then 20% of profits to 2000, 36% in 2001 and 44% from 2002.",
 "source": "Zuckerman (2019), Appendix 1, as reproduced by Guo and Liu; Institutional Investor, 2000; Bloomberg, 2007",
 "sourceUrl": "https://arxiv.org/pdf/2405.10917v2"
}
```

The figures come from Gregory Zuckerman's biography. The best evidence is elsewhere: bank records obtained by the Senate show $34.2bn of profit on one kind of contract alone between 2000 and 2013.

Outsiders had left the fund by 2005. The firm's other funds, open to institutions, hold their positions longer and did not repeat it. In 2020 Medallion was reported up about 76%, and the largest of the others lost 19.4%. Anyone offered a famous manager's fund can ask first: is this the same strategy? [How far to trust the table](#how-far-can-the-record-be-trusted)

## Was he lucky that morning?

In his first years as a trader Simons used no models. He made money, and later put it down to plain luck. In an interview published in May 2015 he remembered feeling like a genius one morning and a fool the next. He called it "a very gut-wrenching business" ([transcript](https://hedgefundalpha.com/?p=2045687)).

He moved to models step by step, but they did not end the bad nights. When technology shares turned in March 2000, a protection the model relied on failed. Brown told the Senate that he had not slept for days and offered to resign. His boss refused: he was worth more now, because he knew never to trust a model completely.

In the spring of 2000 Simons told possible investors that he did not ask in the morning whether he was smart. He asked, "Am I lucky today?" ([Institutional Investor, 2000](https://people.duke.edu/~charvey/Teaching/BA453_2005/II_On_Jim_.pdf)).

> [!test] Try this for the next 50 trades
> Mark every trade in which a written rule was overruled, and write down what the rule would have earned, in dollars. Keep two lists: overrides that made the position smaller, and all the others, such as a skipped signal, a moved stop or an early exit. After 50 trades, add up each list. That proves little yet, but it puts a price on each habit.

**Read next.** [Ken Griffin](/research/ken-griffin) shows a small edge in the hands of people. [Ed Thorp](/research/ed-thorp) asks how much to bet once an edge is real. The [quant primer](/research/quant-primer) shows how a rule that shone on old prices died on new ones.

## Under the hood

Tested here: the simplest public contrarian rule, on daily prices since 2016 and monthly ones since 1926, and the arithmetic of small edges and loans. Not tested: Medallion's own signals, which are unpublished, and its record, which can only be compared with other sources.

### How does the model work, as far as anyone has said?

No signal has ever been published. The firm and its founder have described the workshop, and Senate papers show how much it traded and how long it held.

> [!evidence] How the model was built, as far as anyone has said
> No signal has ever been published. What the firm and its founder have said on the record:
>
> - **Data first.** Collect and clean prices, news, company filings, crop and weather reports. Look for patterns without a theory. Ask why a pattern exists only after it has passed the tests.
> - **Two tests.** It must be unlikely to be chance, and it must hold across different periods. These are the standard defences against [overfitting](/research/quant-primer), finding patterns that are only noise.
> - **One model.** Each new signal is checked for whether it is really new, given a weight and added. By 2014 the program had over a million lines of code and about a thousand years of people's work in it. Researchers made one or two small changes a week.
> - **A deadline.** Every forecast has a fixed, short life. Simons's objection to bets on prices that "must" come together was that they have no date.
> - **Costs inside the decision.** The system estimates how far its own order will move the price before it trades. In 2000 the firm had 20 traders among 140 staff, whose job was cheap execution. Brown and Mercer later applied for a [patent](https://patents.google.com/patent/US20160035027A1/en) on splitting an order so that its pieces arrive at several exchanges at the same instant.
> - **Sizes.** Set by the model. A sister fund in 2000 held about 1,000 stocks, none above 5% of the fund.
>
> **How long it held.** Popular accounts say hours or days, and the Senate report says that some trades lasted only seconds. A chart the firm gave the Securities and Exchange Commission, printed in the Senate report, covers January 2007 to March 2009. About three quarters of Medallion's positions were closed within two months and 87% within three. One in eight lasted longer.
>
> **How much it traded.** In the year to March 2009 the firm placed about 129 million orders in nearly 10,000 instruments across 18 countries.
>
> **Moving into stocks.** The biography dates the breakthrough in stocks to 1995. A separate stock fund had three middling years and was folded into Medallion in 1997 (Institutional Investor, 2000).
>
> Two people link the firm to the [Kelly formula](def:kelly) for bet size. The academic William Ziemba [writes](https://eprints.lse.ac.uk/119002/1/dp_52.pdf) that he taught it to Simons in 1992, and Berlekamp had worked under John Kelly. The firm has confirmed neither.
>
> Sources: Institutional Investor 2000; Renaissance statement, hearing record and [staff report](https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/REPORT-Abuse%20of%20Structured%20Financial%20Products%20%28Basket%20Options%29%20%287-22-14,%20updated%209-30-14%29.pdf) of the Senate's Permanent Subcommittee on Investigations, 22 July 2014.

### Does a simple contrarian rule pay?

In November 2008 Simons testified under oath that the firm's models tended to be "contrarian buying stocks recently out of favor and selling those recently in favor" ([hearing record](https://www.govinfo.gov/content/pkg/CHRG-110hhrg56582/html/CHRG-110hhrg56582.htm)). The simplest form was tested on the 500 most traded US stocks. Bet each evening that each will do the opposite of what it did today, against the average of the 500, and close the bet the next evening.

It was right 50.52% of the time on 1,369,733 bets. The average win was 1.453% and the average loss 1.468%, and that small difference ate the small advantage. The 73 cents per $10,000 lie well within chance: the range runs from a loss of about 90 cents to a gain of $2.30. A hit rate says little until the sizes of wins and losses stand beside it.

Those bets were made at the same closing price that gives the signal, which nobody can quite do. Waiting for the next morning's opening price made $1.47, and a cost of 0.015% would still take all of it. The bets also lean on each other: counted by days, they carry about as much evidence as 96,000 separate ones.

```figure
{
 "kind": "bar",
 "title": "The simple contrarian trade paid for decades, on paper",
 "sub": "Buy last month's losers, sell short last month's winners. Average profit per month before costs, percent",
 "unit": "%",
 "x": ["1940s","1950s","1960s","1970s","1980s","1990s","2000s","2010s","2020s"],
 "xName": "Decade",
 "series": [
  {"name": "Small companies", "values": [1.34,0.97,0.77,1.71,0.70,0.25,0.28,0.35,-0.18]},
  {"name": "Large companies", "values": [0.76,0.46,0.50,0.47,0.38,-0.02,0.43,0.27,-0.53]}
 ],
 "note": "The 2020s run to October 2026. From 1990 on, none of these averages can be told from zero. From 1926 to 1939, not shown, the result was 2.80% for small companies and −0.21% for large ones.",
 "source": "Computed from Kenneth French's data library (CRSP; includes companies that later disappeared)",
 "sourceUrl": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
}
```

It paid while trading was dear. From 1940 to 1989 the small-company version broke even at a cost of about 0.4% for each dollar bought or sold. Trading even the largest stocks cost at least 1% from 1953 to 1975 ([Jones, 2002](https://business.columbia.edu/sites/default/files-efs/pubfiles/4048/A%20century%20of%20Market%20Liquidity%20and%20Trading%20Costs.pdf)). Some of the old profit was never there to take: a month's last price is sometimes the buyer's and sometimes the seller's, and that flicker looks like a reversal. By the time trading was cheap, the simple version had no clear profit left. A firm that traded far more cheaply than the public, with many finer signals, had room to work in between. That is an inference.

> [!evidence] The two tests in detail, and what they cannot say
> **Daily rule.** Prices are daily closes and opens from Alpaca, 2016 to 24 December 2026, with companies that were later delisted. The 500 stocks are chosen each evening by average dollar volume over the previous 20 days. Splits are undone; dividends are ignored. The main test trades at the same closing price that creates the signal. It charges nothing for borrowing shares.
>
> | Version | Bets | Right | Per $10,000 bet, before costs |
> |---|---|---|---|
> | 500 stocks, equal bets | 1,369,733 | 50.52% | $0.73 |
> | 200 largest, equal bets | 547,930 | 50.46% | $0.68 |
> | 1,000 stocks, equal bets | 2,739,075 | 50.42% | $0.63 |
> | 500 stocks, bigger bets on bigger moves | 1,369,733 | 50.52% | −$0.31 |
>
> None of the four profits can be told from zero. The version that enters at the next open and leaves at that day's close made $1.47, just outside the range of chance (2.1 standard errors). It was one of several versions tried, so it is weak evidence. The hit rate can: counted by days it is about 3.2 standard errors above half. By year it ran from 49.69% in 2022 to 51.01% in 2021.
>
> **Monthly rule.** Kenneth French's portfolios split all US stocks by size and by last month's return, weighted by company value. The profit shown is the lowest 30% minus the highest 30%. The break-even cost assumes that 71% of the positions change each month, the rate measured on actively traded US stocks from 2016 to 2026. [Novy-Marx and Velikov](https://www.nber.org/papers/w20721) measured a sharper version, the lowest tenth against the highest, from 1963 to 2013: 0.37% a month before costs, 90.9% of positions replaced monthly, 1.65% of costs, so a loss of 1.28%.
>
> **Limits.** These are the crudest public forms of the idea, run by themselves. They say nothing about how good Medallion's signals were. They do show how weak a contrarian rule is without better signals, cheaper trading or both.

### How many trades does a log need?

[R](def:r) is the amount risked on one trade. Losers are 1R each and costs are already taken out. "Needed" means that the average result stands two standard deviations above zero.

| A log that shows | Average per trade | Trades needed |
|---|---|---|
| 45% wins, winners 2R | 0.35R | about 75 |
| 40% wins, winners 2R | 0.20R | about 220 |
| 45% wins, winners 1.5R | 0.13R | about 400 |
| 48% wins, winners 1.2R | 0.06R | about 1,500 |
| 50% wins, winners 1.1R | 0.05R | about 1,800 |

A true edge of that size passes the line only about half the time at the count shown. For the 50.75% example, passing it four times in five takes about 35,000 trades instead of 17,800. If Renaissance's 100,000 daily trades were independent, 17,800 would pass in about 70 minutes.

> [!test] Is there an edge left after the cost of trading?
> Take the last 200 trades of one setup. Work out the average result in R, first at the intended prices, then at the prices actually filled and with fees. Compare the two. The expectation is that setups with the closest targets lose the largest share.

### How far can the record be trusted?

The yearly figures are those of Zuckerman's biography, reproduced in [an academic note](https://arxiv.org/pdf/2405.10917v2), with published after-fee figures where they exist. In 2014 the firm told the US Labor Department that returns before fees had averaged 71.9% over twenty years; the table gives 71.2% ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2014-08-14/pdf/2014-19212.pdf)). Over all 31 years the table averages 66% before fees.

After 2018 there are only scraps: about 76% in 2020, from one investor, and about 30% in 2024, from a post by the biographer. Neither report says whether fees were taken out. For 2019, 2021, 2023 and 2025 nothing was found.

> [!evidence] Four checks on the table, the one that fails, and the compounding error
> | Check | The table | The other source |
> |---|---|---|
> | Yearly return after fees, 1990–2006 | 38.4% to 38.6% | 38.5% (Bloomberg, 2007) |
> | Total gain after fees, 1989–1999 | 2,460% to 2,510% | 2,478.6% (offshore-fund database, quoted in 2000) |
> | Average before fees, 1994–2013 | 71.2% | 71.88% (the firm, to the Labor Department, 2014) |
> | Profit 2000–2013 | $65.8bn in all | $34.2bn on bank contracts held over a year (Senate) |
>
> **The one that fails.** In 2012 the firm told the same department that returns before fees had averaged 76.91% "over the past twenty years" ([Federal Register, 20 Jan 2012](https://www.govinfo.gov/content/pkg/FR-2012-01-20/pdf/2012-932.pdf)). That is about 8 points above the table for any such period. The reason is not known. A second mismatch: one report gives about 25% for 2016 after fees, the table 35.6% ([Morningstar, 2017](https://www.morningstar.com/columns/rekenthaler-report/medallion-fund-is-like-no-other)).
>
> **Nobody compounded at 66%.** Guo and Liu point out that profits were paid out, not left in the fund. On the money actually in it, they compute 31.8% a year before fees: 51.8% a year to 2001, and 19.1% from 2002, when the size was held flat. The popular sum that turns $100 into $400m describes something that did not happen.
>
> **How rough was the ride?** Between January 1993 and April 2005, the only stretch with published monthly figures, 17 of 148 months lost money ([Wikipedia, citing Ziemba and Ziemba, 2007](https://en.wikipedia.org/wiki/Renaissance_Technologies)). The yearly returns after fees vary by about 20 points around their average. For the 1990s the fund's Sharpe ratio, its return above cash divided by its variability, was reported as 1.89 (Institutional Investor, 2000).
>
> **Against the index.** The fund trailed the S&P 500 in four of the 31 years: 1988, 1989, 1997 and 2003.

> [!more] Fees that would normally be a scandal
> | When | Yearly fee on assets | Share of profits | Source |
> |---|---|---|---|
> | 1990 | 5% | 20% | Berlekamp |
> | 2000 | 5% | 20% | Institutional Investor |
> | 2001, 2002 | 5% | 36%, then 44% | Zuckerman, as retold by [Acquired](https://www.acquired.fm/episodes/renaissance-technologies) |
> | 2011 | 5% | 20% to 44% by investor, 36% overall | Federal Register, 2012 |
> | 2025 | 4% | 36% to 44% | [Institutional Investor, Nov 2025](https://www.institutionalinvestor.com/article/renaissance-suffers-huge-losses-october) |
>
> The staff own the fund, so they pay these fees to their own firm. Simons told Congress in 2008 that the effect was to move income from the largest owners, like himself, to the other employees. The range by investor also explains why 2008 is reported as 82% in one place and about 98% in another.

### What does a loan do to a thin edge?

Without borrowed money, the firm told the Senate, the model's advice would return very little. Inside special bank contracts its positions averaged about 12 times the cash put up in 2005 and 2006. An ordinary customer of a US broker is limited to 2. [Leverage](def:leverage) multiplies the average and the bumps alike, so it helps only when the bumps are small.

```figure
{
 "kind": "sim",
 "model": "leverage",
 "title": "The same average return, steady or bumpy, with a loan",
 "sub": "Both methods average 12% a year. Only the bumps differ.",
 "params": {
  "lever": {"value": 4, "min": 1, "max": 4, "step": 0.5, "label": "Invested for each $1 of the investor's own"},
  "vol": {"value": 5, "min": 5, "max": 45, "step": 5, "label": "Size of the bumps (volatility in a year)"},
  "drift": {"value": 12, "min": 0, "max": 20, "step": 1, "fixed": true},
  "years": {"value": 20, "min": 1, "max": 40, "step": 1, "fixed": true},
  "margin": {"value": 15, "min": 0, "max": 50, "step": 5, "fixed": true},
  "borrow": {"value": 5, "min": 0, "max": 15, "step": 0.5, "fixed": true}
 },
 "presets": [["Steady, 4 to 1", {"lever": 4, "vol": 5}], ["Bumpy, 2 to 1", {"lever": 2, "vol": 30}], ["Bumpy, no loan", {"lever": 1, "vol": 30}]],
 "say": "Start with the steady method. Then keep the loan and raise the bumps.",
 "source": "Simulation with invented returns; these are not Medallion's figures"
}
```

In the simulation the steady method turns $10,000 into about $2.2m at 4 to 1, against $94,000 without a loan. The bumpy one has the same average return. At only 2 to 1 most of its runs are sold out by the lender, and the middle result falls from $39,000 to about $4,000.

### Were there other weeks like August 2007?

The stand-in used in the figure lost most on Friday the 3rd and Thursday the 9th. On Friday the 10th it gained 4.6%, its best day in more than five years. No market crash explains the week: the S&P 500 rose on each of the first three days. Medallion finished August up 3.9%.

Management stepped in "from time to time", Brown told a bank in November 2008 (Senate report). Both cases described in public, 2007 and 2008, made the fund smaller. A magazine had reported the same in 2000: people did not override the models, and at most cut back by hand in extreme markets.

> [!evidence] The other bad week: March 2000
> Brown told the Senate under oath that his wake-up call came on 13 March 2000, days after the technology bubble peaked. The fund took very large losses in a very short time. Staff worked for days without sleep to find the cause.
>
> The model owned Nasdaq stocks and believed that bets against stocks on the New York Stock Exchange protected them. The two markets came apart faster than anything in its history. Brown offered to resign. His boss, whom the testimony does not name, refused: he was now more valuable, because he knew never to put full faith in a model.
>
> The dollar losses usually quoted, close to $300m, could not be checked outside the biography. The year still ended up 98.5% after fees. Six months later the fund bought its first bank contract that capped a loss.
>
> **A lender's fear.** A Barclays risk officer told the Senate that his one real concern was duplication: other funds holding the same positions. August 2007 was that risk arriving.

### Why did the public funds not repeat it?

Every order moves the price a little against the buyer, and a large fund sends large orders. In 2000 a reporter asked Simons how much he could manage. Perhaps twice what he had, he said, so $7bn or $8bn. For $70bn he had no idea how.

```figure
{
 "kind": "story",
 "title": "A fund that stood still and paid out its profits",
 "graphic": {
  "kind": "line",
  "title": "Medallion's size and yearly profit",
  "sub": "Billions of dollars, 1988–2018. Size at the start of the year; profit before fees",
  "unit": "$bn",
  "x": ["1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018"],
  "xName": "Year",
  "series": [
   {"name": "Fund size", "values": [0.02,0.02,0.03,0.042,0.074,0.122,0.276,0.462,0.637,0.829,1.1,1.54,1.9,3.8,5.24,5.09,5.2,5.2,5.2,5.2,5.2,5.2,10,10,10,10,9.5,9.5,9.5,10,10]},
   {"name": "Profit in the year", "values": [0.003,0,0.023,0.023,0.035,0.066,0.258,0.244,0.283,0.261,0.628,0.549,2.434,2.149,2.676,2.245,2.572,2.999,4.374,7.104,7.911,3.881,5.75,7.107,5.679,8.875,7.125,6.582,6.514,8.536,7.643]}
  ],
  "source": "Zuckerman (2019), Appendix 1, as reproduced by Guo and Liu",
  "sourceUrl": "https://arxiv.org/pdf/2405.10917v2"
 },
 "steps": [
  {"say": "For twelve years the fund is too small to see here. All its profits from 1988 to 1999 come to **$2.4bn**, 2% of the total.", "focus": {"from": "1988", "to": "1999"}},
  {"say": "In 1993, at about $270m, it takes no more new investors. Stocks then give it room to grow.", "focus": {"from": "1993", "to": "2001"}},
  {"say": "From 2002 the size is flat near **$5bn**. Each year's profit is paid out to the owners.", "focus": {"from": "2002", "to": "2009"}},
  {"say": "In 2007 and 2008, the years of the quant losses and the banking crisis, one year's profit is larger than the fund itself.", "focus": {"from": "2007", "to": "2008"}},
  {"say": "In 2010 the limit doubles to about $10bn. Average profit rises from $4.2bn a year to **$7.1bn**. That is less than double, on twice the money.", "focus": {"from": "2010", "to": "2018"}}
 ]
}
```

In 2005 the firm opened the Renaissance Institutional Equities Fund, or RIEF. It was built to hold stocks for months and to take up to $100bn, by Simons's own estimate at launch.

```figure
{
 "kind": "hbar",
 "title": "One firm, one year, two outcomes",
 "sub": "Reported return in 2020, percent",
 "unit": "%",
 "sign": true,
 "rows": [
  ["Medallion", 76, "staff only; reported by one investor"],
  ["S&P 500 with dividends", 18, "the index"],
  ["RIEF", -19.4, "open to institutions; stocks"],
  ["RIDA", -31.6, "open to institutions; many markets"]
 ],
 "note": "None of the three fund figures comes from a public filing. All were reported by the trade press, which does not say whether fees are taken out of Medallion's 76%.",
 "source": "Institutional Investor, 13 January 2021 and 14 November 2024",
 "sourceUrl": "https://www.institutionalinvestor.com/article/2e0uykr3vn5booz0smrcw/hedge-funds/renaissances-2024-rebirth"
}
```

An investor in Medallion explained the gap at the time. The slower funds relied on how stocks had related to each other over long periods, and the pandemic broke those relations. RIEF held nearly $36bn at the start of 2020 and under $20bn by late 2024.

From its launch to the end of 2020 RIEF returned 8.05% a year and the index 9.6% ([Institutional Investor, 2021](https://www.institutionalinvestor.com/article/b1q3fndg77d0tg/Renaissance-s-Medallion-Fund-Surged-76-in-2020-But-Funds-Open-to-Outsiders-Tanked)). In fairness, it aims to swing much less than the market, and in 2008 it lost 16% while the index lost 37%. It has recovered since: up 22.7% in 2024, and 12.3% in 2026 to the end of October ([Hedgeweek, Nov 2026](https://hedgeweek.com/news/renaissance-technologies-gains-6-in-october-as-hedge-fund-peers-suffer-losses)).

A saver looking at a famous manager's public fund can ask two more things: how much money is already in it, and what did investors in this fund keep after fees?

> [!evidence] RIEF and the index, year by year, as far as reported
> | Year | RIEF | S&P 500 |
> |---|---|---|
> | 2008 | −16.0% | −36.6% |
> | 2009 | −6.2% | 25.9% |
> | 2011 | 34% | 2.1% |
> | 2013 | 17.6% | 32.4% |
> | 2016 | 20.6% | 11.8% |
> | 2018 | 8.5% | −4.2% |
> | 2020 | −19.4% | 18.0% |
> | 2021 | 20.5% | 28.5% |
> | 2024 | 22.7% | 24.9% |
>
> No complete public list was found, so years are missing. It fell 35.7% from May 2007 to April 2009. In October 2025 it lost 14.4% in one month and gained 12.65% the next. Another data set puts its loss in 2020 at 22.6% to 25 December. Sources: Institutional Investor, [2017](https://www.institutionalinvestor.com/article/b18bk2mvthrj0q/renaissance-bucks-trend-with-a-surge-in-assets), 2020, 2021, 2024 and [2025](https://www.institutionalinvestor.com/article/premium/renaissances-public-funds-stage-double-digit-comeback-november); index from [NYU Stern](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html).
>
> **What the firm owns in public.** Its report for 30 September 2026 lists 3,151 US holdings worth $73bn. The largest is 2.2% of the total, and half of them are below about $4m ([13f.info](https://13f.info/13f/000103738926000062-renaissance-technologies-llc-q3-2026)). Bets against stocks do not appear in such reports.
>
> **One exception to the size limit.** After the US election of November 2016 the firm let staff raise their stakes, and Medallion took in at least $2.1bn in January 2017 ([Bloomberg](https://www.wealthmanagement.com/alternative-investments/renaissance-s-medallion-made-stunning-shift-after-trump-election)).

### How did the tax dispute end?

The Senate called the contract a basket option. It did three jobs at once: it supplied the loan, it capped the loss, and it turned very short trades into a long-term gain on paper.

```figure
{
 "kind": "machine",
 "title": "One contract, three jobs",
 "sub": "A basket option of $100m, simplified",
 "nodes": [
  {"id": "fund", "x": 10, "y": 30, "title": "Medallion", "text": "chooses every trade"},
  {"id": "bank", "x": 48, "y": 30, "title": "The bank", "text": "holds the account"},
  {"id": "stocks", "x": 88, "y": 30, "title": "The basket", "text": "stocks, long and short"},
  {"id": "irs", "x": 10, "y": 82, "title": "Tax authority", "text": "the IRS"}
 ],
 "links": [
  {"from": "fund", "to": "bank", "label": "premium", "size": 2, "tone": "in"},
  {"from": "bank", "to": "stocks", "label": "fund's cash and loan", "size": 5, "tone": "in"},
  {"from": "stocks", "to": "bank", "label": "result", "size": 3, "tone": "out"},
  {"from": "bank", "to": "fund", "label": "profit, after a year", "size": 3, "tone": "in"},
  {"from": "fund", "to": "irs", "label": "tax", "size": 2, "tone": "out"}
 ],
 "scenes": [
  {"name": "Set it up", "say": "The fund pays **$10m**. The bank adds **$90m** and buys what the model asks for. An ordinary customer could have borrowed $10m.", "on": [[0, 2], [1, 5]], "values": {"fund": "pays $10m", "bank": "lends $90m", "stocks": "$100m"}, "hot": ["bank"]},
  {"name": "A good year", "say": "The model trades all day. After more than a year the fund collects the profit and reports one long-term gain, taxed at **15%** where short-term gains paid **35%**.", "on": [[2, 3], [3, 3], [4, 1]], "values": {"fund": "one long gain", "irs": "15%"}, "hot": ["irs"]},
  {"name": "A crash", "say": "If the basket lost about $10m, the bank could sell everything. The fund would lose its premium and no more. In 60 contracts this **never happened**.", "on": [[2, 5]], "values": {"stocks": "−$10m", "fund": "loses $10m at most"}, "hot": ["stocks"]},
  {"name": "The bill", "say": "The tax authority rejected the long-term treatment. In September 2021 insiders agreed to pay up to about **$7bn** in tax, interest and penalties.", "on": [[4, 5]], "values": {"irs": "up to about $7bn"}, "hot": ["irs"]}
 ],
 "note": "The $10m and $90m are the Senate's own type of example. Financing fees are left out.",
 "source": "US Senate Permanent Subcommittee on Investigations, 22 July 2014; Reuters, 3 September 2021",
 "sourceUrl": "https://www.govinfo.gov/content/pkg/CHRG-113shrg89882/html/CHRG-113shrg89882.htm"
}
```

The Senate staff estimated that the contracts cut the tax bill by $6.8bn. The firm answered that it bought them for the loan and the loss limit, and that its models ignored tax.

The dispute ended in a settlement, after several years in the tax authority's appeals process. The seven people on the board from 2005 to 2015, and their spouses, agreed to pay tax, interest and penalties. Simons agreed to an additional $670m. Other investors owed tax and interest without penalties. The report names people as the payers and mentions no payment by the firm itself. It does not say whether Simons's $670m is part of the $7bn ([Reuters via CNBC](https://www.cnbc.com/2021/09/03/renaissance-executives-agree-to-pay-7-billion-to-settle-tax-dispute.html)). The case never went to trial, so no court has ruled on Renaissance's contracts.

> [!evidence] A court has since ruled on similar contracts, held by another fund
> In April 2025 the US Tax Court decided a case about ten contracts of the same type, sold by Deutsche Bank to a fund of George Weiss Associates. It held that they were not options for tax purposes, because the fund in substance owned the stocks and the bank bore almost no risk ([GWA, LLC v. Commissioner, T.C. Memo. 2025-34](https://kpmg.com/kpmg-us/content/dam/kpmg/taxnewsflash/pdf/2025/04/T.C.%20Memo.%202025-34.pdf)). Renaissance was not a party.
>
> The fund appealed to the federal appeals court in New York on 30 December 2025 ([Tax Court list](https://ustaxcourt.gov/files/documents/Cases_Commenced_In_the_Courts_of_Appeals_December_2025.pdf)). No decision on the appeal was found for this note.
>
> **The Senate's figures.** 60 contracts held for more than a year between 2000 and 2013; $34.2bn of profit; borrowing of up to 20 to 1 allowed; about $570m of fee income for Deutsche Bank and $655m for Barclays. The report was a staff investigation, not a court judgment.

### Who was he before the fund, and what do critics say?

His start had been easy. In 1973 he gave some money to a mathematician who traded commodities, and in eight months it grew tenfold. Building a model that worked took a decade. His first partner in the search, the code breaker Leonard Baum, built a currency model, then preferred his own judgement, and left in 1984 after steep losses. The second, James Ax, ran the models that were failing in 1989 and left after a dispute.

> [!more] The decade nobody mentions, 1978 to 1988
> - **The vehicle.** Simons traded through a firm called Monemetrics, in a strip mall on Long Island, and a fund called Limroy. In 1982 the firm became Renaissance Technologies.
> - **The method.** At first he tried to predict interest rates and what the US central bank would do. Limroy also bought stakes in young private companies.
> - **The result.** Limroy multiplied its money 25 times in ten years, by its founder's account in 2000. How much came from trading and how much from the private stakes is not published, so this decade says nothing about the models.
> - **What Baum's exit taught.** The biography says a bond position cost his portfolio 40%. That figure could not be checked outside the book.
> - **A useful comparison.** Someone reading only the later record would call these years preparation. In 1989 they looked like eleven years of trying, a fund in trouble and two departed partners.
>
> Sources: Institutional Investor 2000; Bloomberg 2007; timeline in the [publisher's sample](https://cdn.penguin.co.uk/dam-assets/books/9780241309735/9780241309735-sample.pdf) of Gregory Zuckerman's biography, *The Man Who Solved the Market* (2019).

> [!more] His life in twelve dates
> - **1938:** born near Boston.
> - **1961:** doctorate at Berkeley, aged 23.
> - **1964:** code breaker at the Institute for Defense Analyses.
> - **1968:** dismissed after speaking against the Vietnam War; heads mathematics at Stony Brook.
> - **1974 and 1976:** the paper behind Chern–Simons theory, later used in physics; the Veblen Prize.
> - **1978:** leaves the university to trade.
> - **March 1988:** launches Medallion.
> - **1993:** closes it to new investors. Hires Peter Brown and Robert Mercer from IBM's speech-recognition group to make the method work in stocks.
> - **2005:** the last outside money leaves Medallion. A fund for institutions, RIEF, opens.
> - **2010:** retires as chief executive; stays chairman until 1 January 2021.
> - **September 2021:** agrees to a tax settlement with other insiders.
> - **10 May 2024:** dies in New York, aged 86.
>
> Peter Brown and David Lippe run the firm today as joint chief executives. Sources: [Simons Foundation](https://www.simonsfoundation.org/2024/05/10/simons-foundation-co-founder-mathematician-and-investor-jim-simons-dies-at-86); [Fortune, 10 May 2024](https://fortune.com/2024/05/10/jim-simons-obituary-renaissance-technologies-quant-king/); the firm's registration form of July 2026.

> [!more] What he said he was good at
> He never claimed the models. His contribution, he said, was hiring good people and letting them work together.
>
> - He hired scientists and almost nobody from finance. In 2000 two of 140 staff had worked on Wall Street, and such experience counted against an applicant.
> - Ideas were shared inside the firm at once and never outside.
> - Bonuses followed the result of the whole fund, not of a person's own signal.
> - His advice to students at MIT was to work with the smartest people available, not to give up easily, and to be guided by beauty ([MIT Sloan, 2019](https://mitsloan.mit.edu/ideas-made-to-matter/quant-pioneer-james-simons-math-money-and-philanthropy)).
>
> With his wife Marilyn he started the Simons Foundation in 1994, for mathematics and basic science. He gave away over $4bn, including $500m from the foundation to Stony Brook in 2023. Two of his five children died young, Paul in 1996 and Nicholas in 2003 ([Wikipedia](https://en.wikipedia.org/wiki/Jim_Simons); Fortune, 2024).

> [!more] His method on one card, and what cannot be copied
> | Question | What the record shows |
> |---|---|
> | How big is a position? | The model decides, from the strength of the forecast, the risk and the cost |
> | After a run of losses? | 1989: stop and rebuild. 2000: find the faulty protection and remove it. 2007 and 2008: shrink the whole book |
> | How are gains kept? | Each trade ends on a clock. The fund pays its profits out |
> | Is there a market filter? | None for direction. Turmoil helped the fund |
> | Are horizons kept apart? | Yes. Fast trades in Medallion, slow ones in RIEF |
> | What records are kept? | Decades of cleaned prices, and every signal tested |
>
> **Out of reach for an individual:** loans of 12 to 1 with the loss capped by contract; an execution desk; decades of private data; some 300 staff, 90 of them with doctorates; and the right to refuse money. A fund that lives on outsiders' fees can hardly afford that last one.

> [!more] The strongest criticisms, and who makes them
> - **The edge is partly plumbing.** Zuckerman says cheap borrowing plays a key part. Campbell Harvey of Duke University adds low trading costs and discipline about size ([Institutional Investor, 2020](https://www.institutionalinvestor.com/article/b1k2fymby99nj0/Famed-Medallion-Fund-Stretches-Explanation-to-the-Limit-Professor-Claims)).
> - **Nobody can explain it.** In the same article the finance professor Bradford Cornell finds no adequate explanation in a rational market.
> - **It adds little to the world.** The investment writer William Bernstein calls it a transfer from less skilled traders. He doubts the claim that such funds make markets easier to trade in, since they step back when it matters ([CFA Institute, 2020](https://rpc.cfainstitute.org/blogs/enterprising-investor/2020/book-review-the-man-who-solved-the-market)).
> - **It is a survivor's story.** Many funds tried similar methods. This is the one that lasted, and Simons was the first to say that luck had a part. In 1990 the fund happened to own oil futures when Iraq invaded Kuwait.
> - **Politics.** Robert Mercer became a leading funder of right-wing causes and of the site Breitbart. In November 2017 he said he would step down as joint chief executive ([Fortune](https://fortune.com/2017/11/02/robert-mercer-renaissance-technologies-breitbart-news-steve-bannon/)). Bloomberg reported that Simons had urged it, over morale and hiring ([CNBC](https://www.cnbc.com/2017/11/07/mercer-reportedly-pushed-out-of-renaissance-by-simons.html)). Simons gave over $109m to Democratic candidates and committees.
> - **Secrecy.** Staff sign long confidentiality agreements. Two researchers left for a rival and were sued; the rival paid $20m in 2007 to settle.

> [!evidence] What could not be verified
> - **The 50.75%.** One reported remark to a friend. The firm's own wording is "only slightly more often than not".
> - **Any single year after 2018.** The 76% for 2020 and the 30% for 2024 rest on one report each. A figure of 18% for 2022 circulates without a source. Nothing was found for 2019, 2021, 2023 or 2025.
> - **The signals.** Simons's sentence about contrarian trading is a general description from 2008. What the fund trades now is not known.
> - **A full list of RIEF's yearly returns.** None is public.
> - **The biography's private details,** such as Baum's 40% loss and the dollar losses of March 2000. They were read in excerpts and retellings, not checked against documents.
