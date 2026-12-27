---
title: "Ken Griffin: a fund that nearly died, a firm that fills orders"
date: 2026-11-23
updated: 2026-12-27
edition: 2
order: 10
short: Ken Griffin
tags: [research, profile, investor-styles, quant]
series: investor-styles
summary: Many small trading teams on tight loss limits, and a second firm that fills other people's orders. What lenders did to him in 2008, and what a fill costs a day trader.
hook: In 2008 borrowed money nearly ended his hedge fund. His other firm handles about one in four US share trades. A trader can learn from both.
fit: Shares, bonds, commodities · intraday to months · hedged teams, borrowed money · day traders and fund managers
proof: Returns reported by the press from investors and their letters, never audited in public. Fill costs computed from two brokers' official files.
accent: "#00617f"
accentDark: "#67c3e8"
cover: ken-griffin-cover
coverAlt: Five hundred and three grey lines, one for each company in the S&P 500, fan out from left to right as the gap between bid and offer grows. Two rows of dots inside the fan show where market orders were filled on average in October 2026, well inside the quoted gap. Heights are on a square-root scale.
vault: Studies/30 Investor Styles/20 Profiles/Ken Griffin
---

> [!short]
> - Griffin runs **Citadel**, a hedge fund of many small teams, each hedged and each on a loss limit. A separate company of his, **Citadel Securities**, fills other people's orders and lives on the gap between buying and selling prices.
> - The main fund lost about **55%** in 2008 and has not had a losing year since. By the reported figures it is ahead of the index even with that year counted.
> - Worth copying: a loss limit for every idea, a fast and unsentimental exit, and a count of what fills cost. At Robinhood in October 2026 a stop order in a large share cost **50 cents per $1,000**.
> - Handle with care: loans. His positions were hedged that autumn. The money behind them could be called back.

## The phone call that told him to speak

On Friday 24 October 2008 the head of capital markets at Citigroup rang Ken Griffin, who had started the hedge fund Citadel at 22 and had just turned 40. Wall Street was saying that Citadel was finished. The banker thought its cash was sound, and told Griffin to say so in public ([Fortune, December 2008](https://web.archive.org/web/20100314111249/http://money.cnn.com/2008/12/08/news/companies/citadel_vickers.boyd.fortune/index.htm)).

His top managers disagreed. The firm had always kept quiet. But lenders who think that a fund is dying ask for their money, and that can kill it.

He spoke that afternoon. More than 1,000 people dialled in and the lines failed. The call lasted 12 minutes. The funds were down about 35%. But 30% of the capital was in cash, he and his chief operating officer said, and a credit line of $8bn was available.

The rumours faded within days. The losses went on. Seven weeks later the two main funds stopped paying investors out.

```figure
{ "kind": "story", "title": "Fifteen weeks that nearly ended Citadel", "sub": "Value of $100 in the hedge fund's two main funds during 2008, at the dates for which a figure was reported",
  "graphic": { "kind": "line", "x": ["1 Jan", "30 Sep", "24 Oct", "18 Nov", "5 Dec", "31 Dec"], "xName": "2008", "unit": "$", "points": true, "series": [ { "name": "Main funds", "values": [100, 80, 65, 60, 50.5, 45] } ] },
  "steps": [
    { "say": "On 15 September Lehman Brothers fails. Griffin later said that the day itself felt manageable. About a week later, banks almost stop lending against bonds. They also ask for more cash on loans already made.", "focus": { "from": "1 Jan", "to": "30 Sep" } },
    { "say": "On 19 September the SEC bans short sales in about 800 financial shares. Citadel's convertible bonds were hedged with short sales. By the end of the month the funds are down **20%**.", "focus": { "from": "1 Jan", "to": "30 Sep" } },
    { "say": "In the week of 20 October a rumour says the Federal Reserve is arranging a rescue. Insurance against a Citadel default costs more than Lehman's did on its last Friday. The funds are down about **35%**.", "focus": { "from": "30 Sep", "to": "24 Oct" } },
    { "say": "On 18 November the rating agency S&P cuts the credit ratings of both funds. A weaker rating makes the next loan harder to get. The loss is around **40%**.", "focus": { "from": "24 Oct", "to": "18 Nov" } },
    { "say": "By 5 December the loss is **49.5%**. Investors have asked for $1.2bn back, about 12% of the money. On 12 December Citadel suspends withdrawals from both funds.", "focus": { "from": "18 Nov", "to": "5 Dec" } },
    { "say": "The year ends at about **−55%**. The firm survives, and the investors are still in it.", "focus": { "from": "5 Dec", "to": "31 Dec" } }
  ],
  "note": "The dates are not evenly spaced. The figure for November is an approximate one; the others are reported from investors or letters.",
  "source": "Fortune, 9 Dec 2008; Bloomberg via Business Standard, 14 Dec 2008; D. Manuel citing S&P and Reuters, 18 Nov 2008; Institutional Investor, 26 Aug 2009",
  "sourceUrl": "https://www.business-standard.com/amp/article/markets/citadel-stops-withdrawals-from-two-hedge-funds-108121401044_1.html" }
```

Citadel had prepared for a crash like 1987 or 1998. It had not prepared for weeks in which almost nobody would lend.

## Right 54 times in 100, on thousands of positions

Citadel is a multi-strategy fund: many small teams under one roof, trading shares, bonds, currencies, commodities and credit. Griffin says that his best stock pickers are right about 54% of the time, measured against the market ([Stanford, July 2025](https://www.gsb.stanford.edu/insights/ken-griffin-investing-winning-why-hes-focused-future)). One such bet is close to a coin toss. Thousands of them can add up.

Split $1m among ten teams, and let each lose at most $5,000 before its capital is cut. (Our numbers: Citadel does not publish its limits.) If four teams fail in one month, the fund is down 2% and six teams carry on. Now borrow until every position is five times as large. The same month costs 10%, and the lender is watching.

A stock team may not bet on the whole market: what it buys and what it [sells short](def:short) have to balance ([Risk.net, 2023](https://www.risk.net/awards/7955800/hedge-fund-of-the-year-citadel)).

> [!card] Two firms, one founder
> | Moment | Citadel | Citadel Securities |
> |---|---|---|
> |  | **Citadel**, hedge fund | **Citadel Securities**, market maker |
> | Run by | Griffin | Peng Zhao. Griffin founded it and owns most of it |
> | Whose money | Investors' money, and loans | Its own |
> | Earns from | Many small, hedged bets | The gap between buying and selling prices |
> | How often right | Best stock pickers: about 54% | About 52% of trades |
> | What hurts it | Lenders who want cash back | An order from someone who knows more |
> | What to copy | A loss limit per idea | Counting what a trade costs |
>
> From the fund's [brochure of March 2026](https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1038247), Bloomberg (March 2026) and his Stanford talk of 2025. The order is ours.

```figure
{ "kind": "machine", "title": "Citadel, the hedge fund, in five situations", "sub": "How capital, loans and losses move through the firm",
  "nodes": [
    { "id": "inv", "x": 8, "y": 24, "title": "Investors", "text": "locked in" },
    { "id": "bank", "x": 8, "y": 76, "title": "Lenders", "text": "can step back" },
    { "id": "mid", "x": 42, "y": 50, "title": "The centre", "text": "limits, loans, cuts" },
    { "id": "t1", "x": 78, "y": 14, "title": "Stock teams", "text": "long and short" },
    { "id": "t2", "x": 78, "y": 50, "title": "Bonds and currencies" },
    { "id": "t3", "x": 78, "y": 86, "title": "Commodities, credit, computers" }
  ],
  "links": [
    { "from": "inv", "to": "mid", "label": "capital", "size": 2, "tone": "in" },
    { "from": "bank", "to": "mid", "label": "loans", "size": 4, "tone": "in" },
    { "from": "mid", "to": "t1", "size": 3, "tone": "in" },
    { "from": "mid", "to": "t2", "size": 4, "tone": "in" },
    { "from": "mid", "to": "t3", "size": 3, "tone": "in" },
    { "from": "mid", "to": "inv", "label": "gains, after costs", "size": 2, "tone": "out" },
    { "from": "mid", "to": "bank", "label": "cash demanded", "size": 4, "tone": "risk" },
    { "from": "t1", "to": "mid", "label": "sales", "size": 3, "tone": "risk" },
    { "from": "t2", "to": "mid", "label": "sales", "size": 3, "tone": "risk" },
    { "from": "t3", "to": "mid", "label": "sales", "size": 3, "tone": "risk" }
  ],
  "scenes": [
    { "name": "A normal year", "say": "At the end of 2025 investors had **$65bn** in the funds. The gross balance sheet, positions bought with loans included, was reported at **$570.6bn**. Each team hedges its own book, and the centre caps what the teams have in common.", "on": [0, 1, 2, 3, 4, 5], "values": { "inv": "$65bn", "mid": "$570.6bn gross" } },
    { "name": "One team loses", "say": "In February 2016, after early losses, more than a dozen people were cut from one stock unit and its head was replaced. The other teams went on. The loss limit exists; its size is not public.", "on": [0, 1, 3, 4, [7, 2]], "values": { "t1": "cut" }, "hot": ["t1"] },
    { "name": "Autumn 2008", "say": "The teams were separate. The loans behind them were not. When the banks wanted cash, every team had to sell in the same weeks, into the same falling market.", "on": [[6, 5], 7, 8, 9], "values": { "bank": "want cash", "mid": "the worst month so far" }, "hot": ["bank", "mid"], "speed": 1.6 },
    { "name": "The closed gate", "say": "On 12 December 2008 the other exit was shut. Investors had asked for **$1.2bn**. Money that cannot leave does not have to be raised by selling at the low.", "on": [[6, 2], [0, 1]], "values": { "inv": "may not leave" }, "hot": ["inv"] },
    { "name": "Someone else's 2008", "say": "On the night of 29 July 2026 a fund with large loans on AI shares had to sell. Citadel bought most of its book at more than 10% below market. By the end of September the risk was closed out, at a profit.", "on": [0, [1, 5], [2, 5], [5, 3]], "values": { "t1": "most of a $16bn book", "mid": "+5.9% in July" }, "hot": ["t1"] }
  ],
  "note": "A simplified drawing. The five strategies are stocks, fixed income and macro, commodities, credit and quantitative.",
  "source": "SEC Form ADV of 11 June 2026 and brochure of 31 March 2026; Fortune, 18 Feb 2016 and 9 Dec 2008; Risk.net, 24 Nov 2026; The Daily Upside, 6 Aug 2026", "sourceUrl": "https://www.risk.net/awards/7964526/hedge-fund-of-the-year-citadel" }
```

In 2008 the teams were separate and the loans behind them were not, so all had to sell in the same weeks. In July 2026 the AI fund Situational Awareness was the one with large loans that had to sell, and Citadel was the buyer.

## The other firm likes small orders

When a private trader presses "buy", the shares seldom come from an exchange. The broker usually passes the order to a wholesaler such as Citadel Securities, a separate company from the fund, which takes the other side itself. It likes small orders, because the person behind them rarely knows what will move the price in the next minute.

The cost to the customer is the distance between the fill and the middle of the best buying and selling prices.

```figure
{ "kind": "custom", "module": "ken-griffin-order", "title": "Follow one market order", "sub": "Average costs in October 2026. Choose the kind of share, the broker and the size of the order.", "height": 600,
  "alt": "An order for $1,000 of an S&P 500 share at Robinhood. Half the quoted gap is 29.1 cents. The customer gets 20.3 cents back and pays 8.8 cents. Of that, 7.2 cents go to the broker, 1.2 cents are lost as the price moves, and 0.4 cents are left for the wholesaler.",
  "data": { "groups": ["S&P 500", "Mid-size", "Small", "Outside the indices", "ETFs"], "b": [
    { "name": "Robinhood", "d": [[29.1, 8.8, 1.2, 7.2], [80.7, 28.0, 9.6, 19.9], [121.6, 45.7, 12.3, 30.0], [87.8, 50.2, 22.7, 21.7], [45.0, 20.0, 4.4, 11.1]] },
    { "name": "Schwab", "d": [[32.0, 1.3, 1.7, 0.6], [57.2, 13.6, 13.4, 5.8], [111.3, 27.5, 19.6, 7.4], [76.2, 29.6, 26.6, 9.7], [22.9, 10.7, 7.3, 3.2]] } ] },
  "table": { "head": ["Cents per $1,000", "Half the gap", "Customer paid", "Price moved", "To the broker", "Left"], "rows": [
    ["Robinhood, S&P 500", 29.1, 8.8, 1.2, 7.2, 0.4], ["Robinhood, mid-size", 80.7, 28.0, 9.6, 19.9, -1.5], ["Robinhood, small", 121.6, 45.7, 12.3, 30.0, 3.4], ["Robinhood, outside the indices", 87.8, 50.2, 22.7, 21.7, 5.8], ["Robinhood, ETFs", 45.0, 20.0, 4.4, 11.1, 4.5],
    ["Schwab, S&P 500", 32.0, 1.3, 1.7, 0.6, -1.0], ["Schwab, mid-size", 57.2, 13.6, 13.4, 5.8, -5.6], ["Schwab, small", 111.3, 27.5, 19.6, 7.4, 0.5], ["Schwab, outside the indices", 76.2, 29.6, 26.6, 9.7, -6.7], ["Schwab, ETFs", 22.9, 10.7, 7.3, 3.2, 0.2]] },
  "note": "The payment to the broker is computed from the rate each broker states for the third quarter of 2026. Mid-size and small are the S&P 400 and S&P 600. Orders of $200,000 and more are left out.",
  "source": "Rule 605 reports of Robinhood Securities and Charles Schwab, October 2026; Rule 606 reports, third quarter 2026", "sourceUrl": "https://public.s3.com/rule605/hood/" }
```

In a large US share, Robinhood's customers paid about 9 cents per $1,000 in October 2026. By the rate that Robinhood states, about 7 of the 9 went to the broker, and almost nothing was left for the wholesaler after a minute. These are averages over all wholesalers; Citadel Securities' own report could not be read here. [How it was counted](#what-does-a-market-order-really-cost)

One case touches this directly, and it was against Citadel Securities, not against Griffin or the hedge fund. In January 2017 the firm paid $22.6m to settle SEC findings: from late 2007 to January 2010 two of its programs had not given small orders the best price it saw, although it had told brokers that they would. It neither admitted nor denied the findings. [All the settlements](#what-did-the-firms-settle-and-what-is-still-open)

### What ten trades a day hand over

Take ten trades a day, each with 1,000 shares of an S&P 500 company at $50. All start with a market order. Five fail and leave by a [stop](def:stop) order, five reach a limit order at the target, assumed to cost nothing. The costs are the averages of one month, October 2026, from the two brokers' own public files.

| Cost of the fills | Robinhood | Schwab |
|---|---|---|
| Ten market orders in | $44 | $7 |
| Five stop orders out | $124 | $75 |
| One day | $168 | $81 |
| A month of 21 days | $3,500 | $1,700 |

Stops are the expensive part, because they trade when the price is already running: 50 cents per $1,000 at Robinhood and 30 at Schwab. A few very busy shares make that difference. In the middle company of the index a stop cost about 65 cents at both, or $160 for the five. [Why stops cost more](#why-is-a-stop-order-so-expensive)

So the table does not rank brokers. It is one month, without the time of day, and Robinhood says that each broker's orders carry a different risk for whoever fills them.

On a $50,000 account the Robinhood column is a third of a percent a day. Set the stop 12 cents away, and the fills of a losing trade take about a quarter of the amount risked. With a stop $2 away, as in a swing trade, they take less than 2%.

## For months nobody could take money out

By 5 December 2008 investors had asked for $1.2bn, about 12% of the money. A week later Citadel closed the exit from its two main funds. It no longer had to sell at the low to pay them, and they had to wait with half their money gone.

$100 in the main fund at the end of 2007 was worth $45 a year later, passed $100 again in January 2012, and stood at about $960 at the end of 2025, against $650 in the S&P 500 with dividends.

The fund beat the index in only 8 of those 18 years. A few large years put it ahead, among them 62% in 2009 and 38% in 2022, when the index lost 18%. No audit is public: the press had the returns from investors. [Year by year](#how-sure-is-the-record)

Every fund manager can ask before the bad year comes: who can demand money, how fast, and what would have to be sold that day?

## What fits into a private account

**Give every idea its own loss limit.** In February 2016, after early losses, Citadel cut more than a dozen people from one stock unit and replaced its head, while the other teams went on.

In a $50,000 account with three setups, each could have $500 a month to lose. One that uses it up stops until the next month. **Not tested here.** A limit cannot make a weak setup good.

**Cut first, and add slowly.** In September 2008 Griffin told his managers to sell the weak positions and keep the best. It did not rescue the year, but the order suits any account in trouble: risk comes down first.

Adding needs patience. A setup that is truly right 54% of the time can show anything from about 11 to 21 winners in its first 30 trades. **Not tested here.**

**With care: buying when others have to sell.** Citadel has done it since the crisis of 1998, and not always well. After the bank Bear Stearns fell in March 2008 it bought financial assets that looked cheap. They seemed fine until mid-September, and then they did not. Such a bargain needs cash that nobody can call.

## One morning in the elevator

In a talk at Stanford in May 2026 he described a day in 2008. He was in the elevator on his way to work, hoping that there would still be a firm by the evening ([transcript](https://singjupost.com/?p=61476)).

In November he sat before Congress, under oath, and was asked how the fund with most of his own money had done. "Regretfully, it has done the worst" ([House hearing](https://www.govinfo.gov/content/pkg/CHRG-110hhrg56582/html/CHRG-110hhrg56582.htm)).

He does not claim to be cool about losses. He gets emotional, he said in 2025, and then partners walk in and tell him that he is "married to this position" and wrong. They are often right, he added. Someone who trades alone can give a friend that job.

The great investors, in his view, drop a wrong idea without tears and look on wins and losses alike as a tuition bill. He has paid a lot of it.

> [!test] Try this with the next 20 stop orders
> Write down the middle price at the moment each stop was set off, the price of the fill, and the number of shares. Turn the difference into dollars and divide it by the amount the trade was meant to risk. If the average is above a tenth, look at the three dearest: which share, what time of day, how far away was the stop?

**Read next.** [Jim Simons](/research/jim-simons) also lived on a small edge repeated very often, and left the decisions to a computer. [Stan Druckenmiller](/research/stan-druckenmiller) is the opposite: a few large bets on one person's judgement. The [quant primer](/research/quant-primer) explains the words.

## Under the hood

Measured here: what 85 million market orders at two brokers cost in October 2026, what their stop orders cost, and what $100 in the fund became. Not tested: Citadel's loss limits, its choice of trades and Griffin's judgement, because nothing about them is public in numbers.

### Why did hedged positions lose so much in 2008?

The hedges failed for the same reason as the loans. A corporate bond and the insurance on it should move together. When nobody could borrow, bonds had to be sold for cash, the insurance did not, and the gap between them widened. Convertible bonds, which can be swapped for shares and which Citadel had bought all summer, made up only about a quarter of the losses.

In his opening statement to Congress, three weeks after the call, he named the firm's steady attention to risk as one reason why it was getting through. Under questioning he was plainer. The usual measures of risk had not shown such weeks as a realistic possibility, and the firms that did well had come in with solid loans. Several billion dollars of his own were in the two main funds.

> [!evidence] What the lenders could do, how large the debt was, and what the closed gate meant
> **The lenders' power.** A hedge fund borrows against its positions from banks. When the value falls, the bank asks for more cash (a margin call). It can also raise the deposit it demands, or decline to renew a loan. Fortune reports that banks asked Citadel for more collateral and that the calls were met. Griffin said the Federal Reserve did ask Citadel's trading partners about their exposure, as it did for all large hedge funds.
>
> **How much was borrowed.** Three figures circulate: 13 times capital (a rumour on a blog in October 2008), 4 times (the firm, in Fortune) and 7 times (a later magazine profile, cited by [Wikipedia](https://en.wikipedia.org/wiki/Citadel_LLC) and not opened here). They may count different things.
>
> **The gate.** Withdrawals were suspended on 12 December 2008 and could resume from 31 March 2009 at the earliest, according to the letter to clients. Later accounts put the closure at about ten months. Investors already had long lock-ups and paid 5% to 9% to leave in a busy quarter, or up to 16% by Fortune's account. The firm said it would absorb "a substantial portion" of the funds' costs for the year.
>
> **His own summary, in 2026.** He called it "a near-death experience". Before 2008, he said, trading firms borrowed in the same markets as banks and assumed that in a crisis credit would become dearer. It stopped. Banks could go to the central bank. Others could not. To Fortune he had compared the Monday when Lehman Brothers failed with a giant wave passing under a boat; the trouble at Citadel began at least a week later ([Stanford Leadership Forum, 5 May 2026](https://singjupost.com/?p=61476)).
>
> **What changed.** Citadel closed a $1bn business that invested in other funds and left reinsurance. About 20 people in trading were let go, with more cuts expected (Fortune 2008).
>
> **Not confirmed.** The often-repeated detail that television vans waited outside the office could not be traced to a source.

### How sure is the record?

Fairly sure from 2008 on, though never audited in public. A loss of 55% needs a gain of 122% to repair. Main-fund investors made 62% in 2009, 11% in 2010 and 20% in 2011 ([Institutional Investor, January 2012](https://inv.institutionalinvestor.com/article/2bsvor8h66t2whd1jskxs/portfolio/citadel-way-ahead-of-the-2011-pack)). Draw what came next.

```figure
{ "kind": "draw", "title": "$100 in Citadel's main fund from the end of 2007", "sub": "Value at each year end, after costs and fees, from reported yearly returns. Log scale.",
  "x": ["2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
  "values": [100, 45, 72.9, 81, 97.5, 121.9, 145.4, 171.5, 196, 206, 232.8, 254, 303.3, 377.5, 476.7, 658.3, 759, 873.6, 962.7],
  "known": 2, "unit": "$", "log": true, "min": 20, "max": 2000,
  "prompt": "At the end of 2008 the $100 is worth $45 and may not be withdrawn. Draw the next seventeen years.",
  "reveal": "You drew {guess}. The reported returns give **{truth}** at the end of 2025. The S&P 500 with dividends made $650 from the same start.",
  "marks": [["2011", "Old peak passed in January 2012"], ["2022", "Best year in dollars"]],
  "note": "A private fund publishes no audited returns. Each figure was reported by journalists from investors or their letters; the fold below names them.",
  "source": "Institutional Investor, City AM, CNBC, Bloomberg, Risk.net; NYU Stern for the index" }
```

From 2009 on, the yearly results of the fund and the index are practically unrelated. To the end of November 2026 the fund had gained 15.3% for the year. In November itself, when crowded AI trades fell apart, it made 0.1% ([Hedgeweek, December 2026](https://hedgeweek.com/news/point72-millennium-and-citadel-post-gains-amid-november-market-selloff)).

The recovery went to those who stayed, some of them because the gate gave them no choice.

> [!evidence] Every year since 2008, who reported it, and how far to trust it
> ```figure
> { "kind": "bar", "title": "Citadel's main fund against the S&P 500, 2008–2025", "sub": "Return per calendar year in percent. Fund after costs; index with dividends.", "unit": "%", "xName": "Year",
>   "x": ["08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25"],
>   "series": [{ "name": "Wellington", "values": [-55, 62, 11.1, 20.4, 25, 19.3, 18, 14.3, 5.1, 13, 9.1, 19.4, 24.5, 26.3, 38.1, 15.3, 15.1, 10.2] }, { "name": "S&P 500", "values": [-36.6, 25.9, 14.8, 2.1, 15.9, 32.2, 13.5, 1.4, 11.8, 21.6, -4.2, 31.2, 18.0, 28.5, -18.0, 26.1, 24.9, 17.8] }],
>   "source": "As listed below; NYU Stern for the index" }
> ```
>
> | Years | Fund | Reported by |
> |---|---|---|
> | 2008 | −55% (sister fund Kensington −54.95%) | [Institutional Investor, Aug 2009](https://www.institutionalinvestor.com/article/2btg43xi8sjmcrtft7uo0/premium/citadels-kensington-is-still-below-mark-despite-rebound) |
> | 2009, 2012 | 62%, 25% | [City AM, Jan 2013](https://www.cityam.com/?p=622347); Kensington 61.84% in [2009](https://www.davemanuel.com/2010/01/14/citadel-sac-capital-help-lead-resurgent-hedge-fund-industry-higher-in-2009/) |
> | 2010, 2011 | 11.11%, 20.4% | Institutional Investor, Jan 2012 (above) |
> | 2013 | 19.25% | [Institutional Investor, Jan 2014](https://www.institutionalinvestor.com/article/2bsujaev5dmeh6j2ayr5s/portfolio/the-morning-brief-citadels-flagship-funds-add-19-percent-in-2013) |
> | 2014–2016 | almost 18%, 14.3%, 5.1% | [CNBC, Jan 2015](https://www.cnbc.com/2015/01/12/citadel-beats-markets-with-big-year.html); [Institutional Investor, Jan 2017](https://www.institutionalinvestor.com/article/b18bk2145hpk69/citadel-posts-smallest-gain-in-years-in-tough-year-for-multistrats) (2015 and 2016 seen in extracts) |
> | 2017–2019 | about 13%, 9.1%, 19.4% | [Bloomberg, Jan 2019](https://www.bloomberg.com/news/articles/2019-01-08/citadel-hedge-fund-said-to-gain-9-in-strong-multi-strategy-year) and [Jan 2020](https://www.bloomberg.com/news/articles/2020-01-08/griffin-s-citadel-beats-cohen-s-point72-with-19-gain-in-2019) (extracts) |
> | 2020, 2021 | 24.47%, 26.26% | [Institutional Investor, Jan 2022](https://www.institutionalinvestor.com/article/2bstnox9764n3iw2d9w5c/premium/citadel-led-the-multistrategy-crowd-in-2021) |
> | 2022, 2023 | about 38%, 15.3% | Risk.net 2023; [Bloomberg, Jan 2024](https://www.bloomberg.com/news/articles/2024-01-03/hedge-funds-millennium-eisler-close-out-2023-with-10-gains) |
> | 2024, 2025 | 15.1%, 10.2% | [CNBC, Jan 2025](https://nbcchicago.com/news/business/money-report/ken-griffins-flagship-hedge-fund-at-citadel-climbs-15-1-in-2024/3636500); [Bloomberg, Jan 2026](https://www.bloomberg.com/news/articles/2026-01-02/citadel-s-flagship-hedge-fund-wellington-climbed-10-2-last-year) |
>
> **Yearly rates, computed.** From the end of 2007: 13.4% against 11.0% for the index. From the end of 2008: 19.7% against 14.7%. For 2017 and 2014 the inputs are rounded.
>
> **Earlier years.** 43% in 1991, 40% in 1992, −4.3% in 1994, 30.5% in 1998, 45.2% in 1999, 52.6% in 2000. Single figures for 1993, 1995 to 1997 and 2001 to 2003 were not found. The money was small: about $200m in 1994.
>
> **The headline number.** 19.5% a year after costs from 1990 to 2024, from the bond prospectus as reported. LCH Investments, a firm that invests in funds, estimates $90.4bn of gains for investors since the start, the most of any hedge fund ([Institutional Investor, January 2026](https://www.institutionalinvestor.com/article/chris-hohns-tci-tops-hedge-fund-gains-2025)). It is an estimate, and favours large and old firms.
>
> **Grade.** B for 1998 to 2000 and from 2008 on: several reliable outlets, investor documents, two cross-checks. C for the single years before. Nothing is A, because nothing is audited in public.

### What does the machine cost its investors?

A lot, and they pay in poor years too. The funds repay the firm's actual costs, pay of all staff included, and then share the profit. From 2021 to September 2024 the three largest funds earned $56.8bn from trading and passed about **$30bn** to investors ([Hedgeweek, on a bond prospectus](https://www.hedgeweek.com/citadel-prospectus-reveals-57bn-in-gains-from-largest-funds/)). Costs and fees took 43%.

The gross figure in the map, $570.6bn, measures the size of the balance sheet and not the risk: more than half sits in one fund that trades bonds, where large offsetting positions are normal.

> [!more] The bill: where $56.8bn of trading gains went
> ```figure
> { "kind": "hbar", "title": "From trading gains to investors, January 2021 to September 2024", "sub": "Citadel's three largest funds, billions of US dollars", "unit": "$bn",
>   "rows": [["Gross trading gains", 56.8, "on $23.6bn at the start of 2021"], ["Pass-through costs", 17.0, "mostly pay"], ["Management and performance fees", 7.5], ["Left for investors", 30.0, "as reported"]],
>   "highlight": ["Left for investors"], "note": "The parts do not add exactly to the total; the figures are as reported.", "source": "Bond prospectus of February 2025 as reported by Hedgeweek, 7 Feb 2025", "sourceUrl": "https://www.hedgeweek.com/citadel-prospectus-reveals-57bn-in-gains-from-largest-funds/" }
> ```
>
> **In Congress in 2008** he was asked whether costs came to more than 1% a year, and he agreed that they did. Press figures: above 3% of assets in 2001, 8.75% in 2005.
>
> **Payouts.** Citadel returns profits it cannot use: about $33bn from 2017 to 2025, and about $3.5bn more is planned for 2026 ([Hedgeweek, November 2026](https://hedgeweek.com/news/citadel-to-return-3-5bn-to-investors-after-flagship-gains-15-3)). When the payout for 2024 was optional, investors took only about $300m and left the rest in ([Hedgeweek, January 2025](https://www.hedgeweek.com/majority-of-citadel-investors-decline-offer-to-redeem-profits/)).
>
> **Staff.** Non-compete terms run from 12 months for analysts to two years for the better paid ([Hedgeweek, August 2026](https://www.hedgeweek.com/citadel-tightens-staff-restrictions-with-non-competes-of-up-to-two-years/)). For the 2026 summer programme the two firms had more than 115,900 applications and took about 350 interns ([Fortune, June 2026](https://fortune.com/2026/06/11/115k-young-people-applied-citadel-internships-350-made-cut-acceptance-rate-0-36/)).

> [!evidence] The rules of the centre: what each team may do, and what is not public
> A central risk group of more than 50 people sets the limits. A committee gives each portfolio manager a yearly budget for how much the book may swing ([Risk.net, January 2023](https://www.risk.net/awards/7955800/hedge-fund-of-the-year-citadel)).
>
> - Stock books must be neutral to the market, so that a general rise or fall has little effect.
> - A minimum share of each book's risk must come from single companies, not from broad themes.
> - Limits apply to concentration, funding, and how fast a book could be sold. Managers are steered away from the shares that other hedge funds own most ([Risk.net, November 2024](https://www.risk.net/awards/7960368/hedge-fund-of-the-year-citadel)).
> - Stress tests ask what a book would lose if a past crisis came back tomorrow.
>
> **Not public.** How far a book may fall before its money is cut. Risk.net confirms that such limits exist and gives no numbers. The figures that circulate online describe a rival firm, in a post without a source.
>
> **Size.** 3,284 employees, 1,314 of them in investment roles ([Form ADV, June 2026](https://reports.adviserinfo.sec.gov/reports/ADV/148826/PDF/148826.pdf)). The brochure says that the funds "generally invest on a highly leveraged basis" and states no ceiling ([SEC brochure, March 2026](https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1038247)).

### What does a market order really cost?

At Robinhood 8.8 cents per $1,000 in S&P 500 shares, at Schwab 1.3. Since August 2026 US brokers with more than 100,000 customers have had to publish, every month and share by share, how well orders were filled. The numbers were computed from those files: 38 million market orders at Robinhood and 47 million at Schwab. The average Robinhood order in a large share was $4,434 and cost 39 cents.

The sum of ten trades a day uses these averages of all order sizes. With only the orders of $50,000 to $200,000 it comes to $180 at Robinhood and $80 at Schwab, instead of $168 and $81. The average share in these files cost about $180 to $200, so a share at $50 may differ.

So the picture of a market maker taking a fat slice from each small order does not fit large US shares. At Robinhood more is left for the wholesalers in small companies, in companies outside the indices and in ETFs. At Schwab they end the minute close to zero or behind. Running costs are left out, and so is whatever they earn by holding on for longer.

> [!evidence] How the cents were computed, and what the method cannot see
> **The files.** Since the change to Rule 605 took effect on 1 August 2026, each large broker and market maker reports every share, order size and order type ([FINRA notice](https://www.finra.org/rules-guidance/notices/information-notice-20260617)). Used here: Robinhood Securities, Schwab, Virtu, G1 and Jane Street for October 2026. Shares were sorted with the holdings of three index funds (S&P 500, 400, 600) and Nasdaq's symbol list. "Outside the indices" means other listed companies, without foreign depositary shares, warrants, units and preferred shares.
>
> **The measure.** The effective spread is twice the distance between the fill and the middle of the best bid and offer when the order arrived. One order pays half of it. Averages are weighted by dollars. The price after one minute comes from the same reports. The rule covers ordinary orders. Orders sent straight to an exchange may cost something else. Orders with special instructions are left out, and so are "not held" orders, where the broker may choose the time and the price. A trader who chooses the exchange or works with limit orders may pay something else.
>
> **The payment.** Robinhood states 12.35% of the quoted spread in regular hours, the same for every wholesaler. Schwab received about 0.13 cents a share for market orders in S&P 500 shares and 0.11 cents in others. The rates are for the third quarter; the fills are from October. Robinhood also reports what it received per share in that quarter. That rate would make the payment about 8.5 cents per $1,000 instead of 7.2, and leave the wholesalers about one cent behind after a minute. Either way they are close to zero.
>
> **Citadel Securities' own file is missing.** Its site refuses automated reading, so its report was not opened. Anyone can download it by hand from the [link FINRA lists](https://www.finra.org/filing-reporting/regulation-nms/sec-rule-605-reports/cdrg-citadel-securities-llc). Three rivals that publish theirs openly paid out, in S&P 500 shares, fills costing the customer 4.1 (G1), 5.4 (Virtu) and 7.3 cents (Jane Street) per $1,000.
>
> **Not visible.** The time of day, whether the share was already running, and the identity of the wholesaler behind each fill at a broker.

### Is one broker cheaper than another?

In that month, for large shares, yes. For the same company, order size and kind of lot, Robinhood's customers paid **8.8 cents** and Schwab's **1.5 cents**, and Schwab was cheaper in 498 of 503 companies. In ETFs the two were nearly level.

```figure
{ "kind": "hbar", "title": "What a market order in an S&P 500 share cost, by broker", "sub": "Average distance from the middle price, cents per $1,000, October 2026. Below zero means better than the middle.", "unit": "¢", "dp": 1,
  "rows": [["SoFi", 16.2], ["Webull", 11.6], ["Robinhood", 8.7], ["Morgan Stanley", 6.3], ["Schwab", 1.3], ["Vanguard", 0.5], ["Fidelity", -0.8]],
  "highlight": ["Robinhood", "Schwab"], "note": "From each broker's own summary, orders under $200,000. Customers, order sizes and hours differ, so this is not a clean ranking. In September Robinhood stood at 8.3 and Schwab at 0.8.", "source": "Rule 605 summary reports, October 2026", "sourceUrl": "https://public.s3.com/rule605/" }
```

Robinhood answers that each broker's orders carry a different risk for whoever fills them ([policy brief, September 2026](https://robinhood.com/us/en/policy/blog/rule-605-and-the-limits-of-efficacy/)). The files show no sign of that in the first five minutes: prices had moved against the wholesalers by 1.5 cents at Robinhood and 1.8 at Schwab. A longer horizon might show something else, and the time of day is not in the files.

Payment from wholesalers is the tempting explanation. But five academics sent 85,000 identical orders through several brokers at once. Prices differed widely, and such payments did not explain why ([Journal of Finance, 2025](https://ideas.repec.org/a/bla/jfinan/v80y2025i5p2507-2541.html)). On a $10,000 purchase the gap is about 70 cents.

> [!evidence] Three more checks: smaller companies, sampling error, and a broker that changed its mind
> **Smaller companies, matched in the same way.** Paid per $1,000 at Robinhood and at Schwab: mid-size 30 against 13 cents, small 46 against 26, outside the indices 43 against 29, ETFs 15.8 against 14.8.
>
> **Chance.** With the companies resampled 1,000 times, the gap in S&P 500 shares is 7.3 cents with a range of 5.8 to 9.3. For ETFs it is 1.0 with a range from zero to 2.0: no clear difference. One month, two brokers.
>
> **Fidelity** refused payment for share orders for years. Its [report for the second quarter of 2026](https://cdn.finra.org/606/2026/7784_606_NMS_2026_Q2_V1.pdf) shows that it now takes up to 0.08 cents a share. Its average fill in October was still slightly better than the middle price. [Vanguard](https://cdn.finra.org/606/2026/7452_606_NMS_2026_Q3_VGRD_V1.pdf) says that it takes none.

### Why is a stop order so expensive?

Because it trades while the price is running. In S&P 500 shares it cost 50 cents per $1,000 at Robinhood and 30 at Schwab; outside the indices $1.32 and $1.08. About half of the shares traded beyond the best quote that stood when the stop was set off. Five minutes later the middle price of the large companies was within 3 cents of the fill, so little of the cost stays with the firm that fills the order.

A few very busy shares, such as NVIDIA, Micron, Intel and Tesla, carry these averages. In the middle company of the index a stop cost about **65 cents** at both brokers. A jump past the stop level, overnight or on news, comes on top. A breakout trader who enters with a buy stop pays the cost twice when the trade fails. Stop-limit orders are not included, and the files do not separate stops that sell from stops that buy.

```figure
{ "kind": "custom", "module": "ken-griffin-stop", "title": "What the fills take from a trade", "sub": "Choose the way in. A stop order takes the trade out if it fails, a limit order at the target if it works. Average costs in October 2026.", "height": 460,
  "alt": "With a stop 1% away and a target of 2R in S&P 500 shares at Robinhood, a losing trade costs 1.06R and a winning trade brings 1.99R. The trader needs 34.7% winners to break even instead of 33.3%.",
  "data": { "groups": ["S&P 500", "Mid-size", "Small", "Outside the indices", "ETFs"], "b": [
    { "name": "Robinhood", "d": [[0.0088, 0.0497], [0.0280, 0.1131], [0.0457, 0.1504], [0.0502, 0.1317], [0.0200, 0.0387]] },
    { "name": "Schwab", "d": [[0.0013, 0.0299], [0.0136, 0.1222], [0.0275, 0.1850], [0.0296, 0.1084], [0.0107, 0.0293]] } ] },
  "table": { "head": ["Cost in percent of the order", "Market order in", "Stop order out"], "rows": [["Robinhood, S&P 500", "0.009", "0.050"], ["Robinhood, mid-size", "0.028", "0.113"], ["Robinhood, small", "0.046", "0.150"], ["Robinhood, outside the indices", "0.050", "0.132"], ["Robinhood, ETFs", "0.020", "0.039"], ["Schwab, S&P 500", "0.001", "0.030"], ["Schwab, mid-size", "0.014", "0.122"], ["Schwab, small", "0.028", "0.185"], ["Schwab, outside the indices", "0.030", "0.108"], ["Schwab, ETFs", "0.011", "0.029"]] },
  "note": "A calculator on average costs, not a record of trades. It assumes that the middle price stands at the stop level when the stop is set off. The averages cover the whole day; fills in the first minutes after the open are likely to be worse. The winning trade is assumed to be filled at its target without cost.",
  "source": "Rule 605 reports of Robinhood Securities and Charles Schwab, October 2026", "sourceUrl": "https://public.s3.com/rule605/chas/" }
```

With a stop 1% away in a large company, fills take about 0.06[R](def:r) from a losing trade at Robinhood. With a stop half a percent away in a share outside the indices they take 0.36R, and a trader aiming at 2R needs 42 winners in 100 instead of 33.

> [!evidence] What the stop figures include, and how sure they are
> The SEC's release says that the effective spread of a stop market order is counted from the moment the stop is set off ([Federal Register, April 2024](https://www.federalregister.gov/documents/2024/04/15/2024-05556/disclosure-of-order-execution-information)). Half of it is the cost of one order. It holds half the quoted gap and any further movement until the fill, and it is measured from the middle price, never from the stop level itself. Only stops set off in regular hours count, and orders of $200,000 and more are left out.
>
> **Chance.** With the companies resampled 1,000 times, the S&P 500 figure lies between 43 and 59 cents at Robinhood and between 23 and 43 at Schwab. The fill against the middle price five minutes later: from 7 cents better to 9 cents worse at Robinhood, from 9 better to 4 worse at Schwab.
>
> **The middle company.** Half of the companies in the index cost less than 66 cents at Robinhood and 64 at Schwab, half cost more. A quarter cost more than $1.13 at either broker. So the gap between the two averages, 50 against 30, comes from the busiest shares and says little about a typical one.
> The number of orders is large: about 206,000 at Robinhood and 372,000 at Schwab in S&P 500 shares alone. Both brokers were also compared on the same shares and sizes. In S&P 500 stops, Schwab was 15 cents cheaper per $1,000; in ETFs it was 11 cents dearer; in small companies the difference is within chance.
>
> Virtu's report shows stop costs several times higher than all others, with 98% of shares beyond the quote. It appears to be measured from another moment and was left out.
>
> **Not answered here.** Whether a wholesaler can see waiting stop orders, and what stops cost in the first five minutes. The files do not show it.

### How large is the market maker, and is it good for small investors?

Citadel Securities, founded in 2002, got between a quarter and a third of the share orders that Robinhood and Schwab passed on in the third quarter of 2026, and about 40% of Robinhood's options orders. It paid the two brokers about $409m for them ([Robinhood](https://cdn.robinhood.com/assets/robinhood/legal/RHS%20SEC%20Rule%20606%20and%20607%20Disclosure.pdf) and [Schwab](https://content.schwab.com/drupal_dependencies/psr/606/2026-Q3-Schwab-Quarterly-Report.pdf) routing reports). Whether small investors would do better without such firms is disputed: two estimates stand in the fold.

```figure
{ "kind": "compare", "title": "Two firms that share a name and an owner", "cols": [
  { "title": "Citadel", "tag": "the hedge fund", "items": ["Invests **other people's money**: pension funds, endowments, family offices, its own staff.", "$65bn of capital at the end of 2025; about $78bn in November 2026.", "Paid from trading profits, after costs.", "Holds positions for days to months, or less in some strategies.", "Griffin is chief executive and co-chief investment officer."] },
  { "title": "Citadel Securities", "tag": "the market maker", "items": ["Trades with **its own capital**. No outside investors in a fund.", "Net trading revenue of $12.2bn in 2025, as reported from private accounts.", "Paid from the gap between buying and selling prices.", "Griffin founded it and owns most of it. Peng Zhao runs it."] } ],
  "note": "The hedge fund's own filing lists the common ownership as a conflict of interest. It says the two keep information barriers and do not coordinate trading.",
  "source": "Form ADV brochure, 31 March 2026; Bloomberg, 24 March 2026; Hedgeweek, November 2026; House testimony, 18 Feb 2021", "sourceUrl": "https://news.bgov.com/international-trade/citadel-securities-nets-record-12-billion-trading-haul-1" }
```

```figure
{ "kind": "check", "title": "Who fills it, what is improved, where the money is", "items": [
  { "q": "A small investor buys 100 shares of a large US company at the market price, through a retail broker. Where is the order usually filled?", "options": ["On an exchange such as the NYSE or Nasdaq", "Inside a wholesaler such as Citadel Securities", "Against another customer of the same broker"], "answer": 1, "why": "Wholesalers filled more than 90% of the dollar value of such orders themselves in early 2022, in the SEC's own analysis of the orders brokers sent them." },
  { "q": "The best quoted prices are $100.00 to sell and $100.06 to buy. The buyer gets $100.05. What happened?", "options": ["The order gained one cent and cost nothing", "It was one cent better than the quote and two cents worse than the middle", "The buyer was cheated of five cents"], "answer": 1, "why": "Price improvement is measured from the quoted price, here $100.06. The cost is measured from the middle, $100.03. Both numbers are true, and brokers prefer to print the first." },
  { "q": "Citadel Securities paid Robinhood about $235m in the third quarter of 2026. How much of it was for options orders?", "min": 0, "max": 100, "step": 5, "unit": "%", "answer": 80, "why": "About $188m came from options and $47m from shares. The payment most people argue about is the smaller one." }
 ], "source": "SEC release 34-96495, December 2022; Robinhood Rule 606 report, third quarter 2026", "sourceUrl": "https://cdn.robinhood.com/assets/robinhood/legal/RHS%20SEC%20Rule%20606%20and%20607%20Disclosure.pdf" }
```

> [!more] How large the market maker has become
> Fortune describes the firm as handling one in four share trades in the US, and as the leader in small investors' orders ([March 2026](https://fortune.com/2026/03/31/ken-griffin-citadel-securities-hedge-fund-miami-wall-street-trump-republican-politics/)). In 2008 Griffin told Congress that Citadel accounted for nearly 10% of the daily volume in US shares and about 30% of the trades in share options.
>
> **Revenue.** Net trading revenue was reported at $6.7bn for 2020, $9.7bn for 2024 and $12.2bn for 2025. The company is private and publishes no accounts ([Bloomberg, January 2021](https://www.bloomberg.com/news/articles/2021-01-22/citadel-securities-reaps-record-6-7-billion-year-on-volatility); [Hedgeweek, March 2025](https://hedgeweek.com/news/griffins-citadel-securities-reports-record-9-7bn-trading-revenue)). In January 2022 two outside investors, Sequoia and Paradigm, bought a stake for $1.15bn ([Wikipedia](https://en.wikipedia.org/wiki/Citadel_Securities)).

> [!evidence] Would small investors do better without the wholesalers? Two estimates that disagree
> **The SEC, December 2022.** Order-by-order auctions would have saved small investors about 1.08 cents per $100, or $1.5bn a year, on data from early 2022. About half the shares that wholesalers filled themselves were filled at a price worse than the middle. The [proposal](https://www.sec.gov/files/rules/proposed/2022/34-96495.pdf) was withdrawn with 13 others on 12 June 2025 ([LexBlog](https://www.lexblog.com/2025/06/16/sec-formally-withdraws-various-proposed-rules/)).
>
> **Three academics, the same year.** Compared with exchanges, wholesalers save small investors close to $1bn a month, because the improvement on the quote outweighs the exchanges' lower charge for immediacy ([Dyhrberg, Shkilko and Werner](https://ideas.repec.org/p/ecl/ohidic/2022-14.html)).
>
> The two answer different questions: the first compares wholesalers with an auction that did not exist, the second with exchanges as they are.
>
> **The critic with the best title.** Gary Gensler, then chair of the SEC, said in June 2021 that concentration "can deter healthy competition and limit innovation" ([speech](https://www.sec.gov/news/speech/gensler-global-exchange-fintech-2021-06-09)). Griffin's answer is that the practice is old, disclosed and regulated, and a main reason why small investors trade without commission ([testimony, February 2021](https://democrats-financialservices.house.gov/uploadedfiles/hhrg-117-ba00-wstate-griffink-20210218.pdf)).

### What did the firms settle, and what is still open?

**Settled.** From late 2007 to January 2010 Citadel Securities told brokers that small orders would get the best price it saw. Two of its programs did not do that. It paid **$22.6m** in January 2017 and neither admitted nor denied the findings ([SEC](https://www.sec.gov/news/pressrelease/2017-11.html)). No other case touches the subject of this page so closely.

**Claimed, and not established.** On 28 January 2021 Robinhood and other brokers stopped customers from buying GameStop. The belief spread that Griffin had ordered it: three days earlier his hedge fund had put money into a fund that was losing on GameStop, and his market maker was Robinhood's largest payer. The SEC's staff reported that brokers explained the halt with sudden cash demands from the clearing house, $6.9bn across the industry in one day ([staff report, October 2021](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf)). The report describes; it does not formally clear anyone. Griffin denied any role before Congress. A federal court dismissed the investors' claim of a conspiracy before any trial, because the facts they alleged did not support it. An appeals court upheld that in 2024 ([Eleventh Circuit](https://media.ca11.uscourts.gov/opinions/pub/files/202211873.pdf)).

**Open.** On 18 December 2026 the SEC decided to abolish the rule that, with exceptions, forbids filling an order at a price worse than one displayed on another exchange. The rule stays in force until 21 June 2027 ([Federal Register](https://www.federalregister.gov/documents/2026/12/23/2026-26206/the-trade-through-rule-and-locked-and-crossed-markets-provisions-of-regulation-nms)). Brokers will still owe their customers the best reasonable execution. Citadel Securities called the move a "reckless action". On 23 December it asked a federal appeals court to review the decision ([Bloomberg](https://news.bgov.com/securities-law/citadel-securities-challenges-sec-over-trade-through-rule-repeal)). No ruling has been made.

Readers of the forums may be surprised to find the firm on that side.

> [!evidence] The settlements, the GameStop facts, and the score against the SEC in court
> **Settlements of Citadel Securities**, the market maker. Smaller settlements with stock exchanges are left out, and the list may not be complete. The hedge fund's own brochure reports no disciplinary history.
>
> | Date | Regulator | Amount | Finding |
> |---|---|---|---|
> | 13 Jan 2017 | SEC | $22.6m | Retail orders did not always get the promised price, 2007 to 2010 |
> | 10 Dec 2018 | SEC | $3.5m | Wrong data on almost 80 million trades sent to the regulator, mostly through coding errors ([SEC](https://www.sec.gov/newsroom/press-releases/2018-275)) |
> | 20 Jan 2020 | China's securities regulator | 670m yuan, about $97m | Trading by an affiliate during the fall of 2015 ([Bloomberg](https://www.bloomberg.com/news/articles/2020-01-20/citadel-securities-agrees-to-97-million-settlement-in-china)) |
> | 16 Jul 2020 | FINRA | $700,000 | Traded for its own account while holding back customers' orders in unlisted shares, 2012 to 2014 ([Bloomberg](https://www.bloomberg.com/news/articles/2020-07-21/citadel-securities-fined-by-finra-for-trading-ahead-of-clients)) |
> | March 2021 | FINRA | $275,000 | Misreported trades in government bonds |
> | 22 Sep 2023 | SEC | $7m | A coding error labelled millions of orders wrongly as long or short ([SEC](https://www.sec.gov/news/press-release/2023-192)) |
> | October 2024 | FINRA | $1m | Late or wrong reports to the national audit trail of trades, 2020 to 2024 ([FX News Group](https://fxnewsgroup.com/forex-news/institutional/citadel-securities-to-pay-1m-fine-for-alleged-finra-rule-violations/)) |
>
> In 2018 the firm admitted the findings. In the SEC cases of 2017 and 2023 it neither admitted nor denied them.
>
> **A fine that is still fought over.** In January 2023 South Korea's regulator imposed 11.88bn won, about $9.7m, for disturbing the market with fast automatic trading. The firm rejected the finding and won in a lower court. The regulator has appealed ([Korea Times, April 2026](https://www.koreatimes.co.kr/economy/policy/20260429/financial-regulators-sanctions-tested-by-mounting-wave-of-courtroom-battles)).
>
> **GameStop, from the staff report.** The shares closed at a high of $347.51 on 27 January 2021 and touched $483 the next day. Buying by short sellers was a small part of the volume. Citadel Securities handled nearly half of the GameStop volume that wholesalers filled in January; on 27 January alone $4.2bn, against less than $37m on a normal day in December. The judge in Florida described the evidence of a conspiracy as "a few vague and ambiguous emails" ([Reuters, November 2021](https://www.amny.com/police-fire/courts/robinhood-others-win-dismissal-of-meme-stock-short-squeeze-lawsuit/)).
>
> **Against the SEC in court.** Lost in July 2022 over an order type of the exchange IEX ([D.C. Circuit](https://law.justia.com/cases/federal/appellate-courts/cadc/20-1424/20-1424-2022-07-29.html)). Won in July 2025, with a trade association, over who pays for the national audit trail of trades ([Eleventh Circuit](https://media.ca11.uscourts.gov/opinions/pub/files/202313396.pdf)). Lost in May 2026 over the options exchange of IEX ([Eleventh Circuit](https://media.ca11.uscourts.gov/opinions/pub/files/202513631.pdf)). Pending: the petition of December 2026.
>
> **He was a victim once.** A contractor of the tax authority leaked his tax records. He sued, and in June 2024 the case ended with a public apology from the agency ([CBS](https://www.cbsnews.com/news/irs-ken-griffin-apology-tax-return-leak)).

> [!more] The case against the model: crowded funds, high costs, hard culture
> **Risk to others.** Many funds like Citadel hold similar positions with borrowed money. The International Monetary Fund wrote in October 2026 that hedge funds hold about 9% of US government bonds and that margin calls can turn them into amplifiers of stress ([IMF](https://www.imf.org/en/blogs/articles/2026/10/06/hedge-funds-improve-market-functioning-but-can-also-amplify-stress)). In early 2025 several cut positions at once and Citadel's main fund fell 1.7% in February, its worst month since 2021 ([Hedgeweek](https://www.hedgeweek.com/multi-strats-troubled-by-trump-trade-war/)).
>
> **His reply.** When the SEC raised the trade in government bonds in 2023, he said it was "searching for a problem", that the trade makes government borrowing cheaper, and that regulators should look at the banks that lend ([Fortune](https://fortune.com/2023/11/08/ken-griffin-gary-gensler-citadel-hedge-fund-treasury-basis-trade-sec-chairman/)). His own 2008 is good evidence for the critics.
>
> **Costs.** Investors carry the pay bill in poor years too. No direct reply from him on this was found.
>
> **Culture.** A rival called the firm a "gulag" in a 2005 email. Fortune counted at least 15 senior departures in the five years to 2007.

### How did he start, and what did he buy from sellers in a hurry?

With convertible bonds, in a room at Harvard, and with his grandmother's money among the first $265,000. In 1998, 2006, 2007 and 2026 somebody else had to sell, and Citadel had the cash and the staff to price the book in hours.

> [!more] How he started: a dish on a dormitory, $4.6m, and the first lock-up
> Griffin entered Harvard in 1986 and traded convertible bonds from his room. He bought bonds that a computer program called cheap and sold the companies' shares short against them. His first partnership held $265,000, his grandmother's money included. He was short going into the crash of 19 October 1987 and made money ([Institutional Investor, September 2001](https://www.institutionalinvestor.com/article/2btfmc4i914x7pya9zwg0/home/boy-wonder)).
>
> **The satellite dish.** The best-known story, a dish fixed to his dormitory for live prices, was first printed 14 years later in that same profile. It has a named witness, a former tutor of the house.
>
> **The firm** began on 1 November 1990 with $4.6m ([Bloomberg Markets, April 2005](https://jaginvest.blogspot.com/2005/05/americas-first-listed-hedgefund.html)), after the Chicago investor Frank Meyer had given him $1m to trade.
>
> **1994** was the first losing year, −4.3%, and a third of the capital left. From 1 August 1998 investors had to accept long lock-ups or leave. Weeks later Russia defaulted, other funds were forced to sell, and Citadel could buy. It made 30.5% that year.

> [!more] Six times he bought from a seller in a hurry, and three deals that went less well
> ```figure
> { "kind": "timeline", "title": "Buying when others must sell, 1998–2026", "events": [
>   ["1998", "Long-Term Capital Management", "Buys bonds that other funds are dumping. The main fund makes 30.5%."],
>   ["December 2001", "Enron", "Hires the failed company's energy traders. An energy team of 70 by 2005, with four meteorologists."],
>   ["September 2006", "Amaranth", "Takes half of a natural gas book that had lost $4.6bn in a week. JPMorgan takes the rest."],
>   ["July 2007", "Sowood", "Buys the credit portfolio of a $3bn fund that had fallen by half."],
>   ["November 2007", "E*Trade", "Puts $2.55bn into an online broker hit by mortgage losses."],
>   ["July 2026", "Situational Awareness", "Buys most of an AI fund's shares at a discount of more than 10%."] ],
>   "source": "Fortune, April 2007 and December 2008; Institutional Investor, September 2001; Risk.net, 24 Nov 2026" }
> ```
>
> **E*Trade** is the mixed one. Citadel bought the broker's mortgage securities for about $800m, took notes paying 12.5% and just under 20% of the shares. The shares then fell for years. The last were sold in March 2013 ([Fox Business](https://www.foxbusiness.com/markets/etrades-shares-fall-as-citadel-sells-all-27-4m-of-its-shares)). Press reports say the whole investment made money; that could not be confirmed.
>
> **An investment bank**, begun in 2008, was given up in August 2011, when about 25 bankers moved to Wells Fargo.
>
> **Melvin Capital.** On 25 January 2021 the hedge fund and its partners put $2bn into a fund that had sold GameStop short ([press release](https://prnewswire.com/news-releases/melvin-announces-2-75-billion-investment-from-citadel-and-point72--301214477.html)). Melvin closed in 2022. What Citadel finally got back is not public.
>
> **2022** was the best year in dollars. Commodities earned about $8bn, roughly half the profit, during the energy crisis in Europe ([Hedgeweek, December 2025](https://www.hedgeweek.com/citadel-set-for-lowest-annual-return-since-2018-amid-fall-in-gas-profits/)).

### What else can a trader or an investor count?

A US broker must tell a customer, on request, where individual orders were sent in the past six months and when they were filled. That is the quickest way to learn who was on the other side.

> [!more] Tests for a day trader's and a swing trader's log
> **Day trading.**
> - The cost in cents per $1,000 is the distance between fill and middle, divided by the middle price, times 100,000. The October averages at Robinhood, for comparison: 9 for market orders in S&P 500 shares and 50 outside the indices; 50 and 132 for stops. In a typical S&P 500 share a stop cost about 65.
> - Write the distance from the stop level to the middle price in a second column. That is the jump, which the public reports leave out. Add both up in R.
> - Separate the entries of the first five minutes from those after the first fifteen. If the early ones lose more to the fill, part of the opening strategy's result is cost and not signal.
>
> **Swing trading.** Citadel's stock teams are paid for the part of a move that the market does not explain. A swing trader who buys leading shares takes the market's part too, which is a fair choice if it is known.
>
> - Subtract the index's move from each trade over the same days. If little is left, the results were mostly the market. Then count the worst days: if several positions fell together, a limit on total open risk matters more than any single stop.

An investor in the plain index lost 36.6% in 2008, less than the hedged fund, and could wait without asking anyone.

> [!more] Seven questions asked of every name in this series
> | Question | What the record shows |
> |---|---|
> | Sizing | A yearly risk budget for each manager, set by the centre. Adding to single trades on strength or weakness: not found |
> | After losses | Loss limits for every book; the thresholds are not public. In September 2008 the order was to sell the weak positions and keep the best |
> | Keeping gains | Books are hedged, and profits are paid out in most years |
> | Market filter | None for direction. The filters are liquidity and funding |
> | Separate books by horizon | Yes, by team and by company. E*Trade, held from 2007 to 2013, is the nearest case of a rescue that became a long holding |
> | Record-keeping | Every book's exposure and stress loss live on a wall of screens. A personal journal was not found |
> | Preparation against execution | No ratio found. 1,314 of 3,284 staff are in investment roles |

> [!more] What cannot be copied, and what he says about being wrong
> **Out of reach.** The balance sheet of almost nine times the capital, investors who cannot leave, costs paid by others, 1,314 investment staff, and the phone call: funds in trouble and their banks ring Citadel early, because few others can price a book of billions overnight.
>
> **On losses.** About 25 minutes into a talk he joked that he had been wrong some three million times since sitting down, counting the trades of his market maker. He calls losses the price of learning. He relies on partners who challenge him when he is attached to a position. As a young founder who could not get Wall Street's veterans, he hired bright students, paid them more than Wall Street did and promised them responsibility. People study what went wrong too much, he thinks, and what went right too little (Stanford, July 2025).
>
> **On hindsight.** Asked in 2008 what he would have done differently: "With hindsight, of course, I would have been all in cash!" (Fortune).
>
> **Giving.** He pledged $3bn to Carnegie Mellon University in September 2026 ([Carnegie Mellon](https://www.cmu.edu/news/stories/archives/2026/september/griffins-landmark-gift-will-shape-the-future-of-higher-education)).

> [!evidence] Sources, and what was not opened
> **Primary.** Rule 605 reports for October 2026: [Robinhood](https://public.s3.com/rule605/hood/), [Schwab](https://public.s3.com/rule605/chas/), [G1](https://public.s3.com/rule605/etmm/), [Virtu](https://www.virtu.com/about/transparency/rule-605-and-606-reporting/), [Jane Street](https://www.janestreet.com/execution-quality-reports/). Rule 606 reports of Robinhood, Schwab, Fidelity and Vanguard. The House hearing of 13 November 2008. Citadel Advisors' Form ADV and brochure. Three opinions of the Eleventh Circuit. The SEC's proposal of 2022, its staff report of 2021, its release on Rule 605 of 2024 and its release of 18 December 2026.
>
> **Secondary.** Fortune (2007 and 2008, through the Internet Archive because the pages are gone), Institutional Investor, Risk.net, Bloomberg, Hedgeweek, City AM.
>
> **Not opened.** Citadel Securities' own execution report and both firms' websites, which refuse automated reading. The petition of 23 December 2026, known here through Bloomberg. The bond prospectus, known through the press. For 2015 to 2019 and 2023 some yearly returns were seen only in extracts.

This is a study of how one person built two firms. It is not advice.
