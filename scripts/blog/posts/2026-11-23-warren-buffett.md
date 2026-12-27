---
title: "Warren Buffett: a few big decisions, and money that could wait"
date: 2026-11-23
updated: 2026-12-27
edition: 2
image: /research/img/og-warren-buffett.png
short: Warren Buffett
order: 6
tags: [research, profile, investor-styles, value-investing]
series: investor-styles
summary: Bought good businesses at sensible prices, in size, with money nobody could withdraw. What fund managers and ordinary investors can take from him, and what was his alone.
hook: By his own count about a dozen decisions in 58 years made his record. The money behind them could not be called back, and few fund managers can say that.
fit: Whole companies and shares · years to decades · few, large positions · fund managers and patient investors
proof: A listed share, with a table of yearly results published by the company. Anyone can check it.
accent: "#1f5f4a"
accentDark: "#7cc4a4"
cover: warren-buffett-cover
coverAlt: The cross-section of a tree with 61 rings, one for each year from 1965 to 2025. The area inside each ring is the value of $1,000 put into Berkshire Hathaway at the end of 1964. The solid heart, everything up to 1998, is less than a tenth of the trunk.
vault: Studies/30 Investor Styles/20 Profiles/Warren Buffett
---

> [!memo] Warren Buffett, 1930–2026
> Warren Buffett died on 1 December 2026, aged 96 ([Berkshire Hathaway](https://www.berkshirehathaway.com/news/dec0126.pdf)). He had run Berkshire from 1965 until the start of 2026. Two weeks before his death he had published a last short message, about kindness: "it compounds, and at a better rate than anything Charlie and I ever bought" ([16 November 2026](https://www.berkshirehathaway.com/news/nov1626.pdf)).
>
> His letters reported mistakes as plainly as successes. This note does the same.

> [!short]
> - He bought businesses he understood at prices he thought sensible, put a lot of money into a few of them, and mostly sat still.
> - Much of that money belonged to other people: premiums held by his insurers, at an average cost of about **2% a year**. Nobody could call it in during a panic.
> - Berkshire Hathaway's shares gained **19.7% a year for 61 years**, against 10.5% for the S&P 500 with dividends. Nearly all of the lead over the index was won by 1998.
> - Worth copying: a separate book for each kind of position, no loan that can be called, errors named in public. Handle with care: his pile of cash.

## It began with a quarrel over an eighth of a dollar

On 6 May 1964 a failing textile company in New England offered to buy back its own shares at $11.375. Warren Buffett, 33, had bought his first ones at $7.50, waiting for just such an offer, and had agreed $11.50 with the chief executive. The missing eighth of a dollar offended him. He refused, and bought more. A year later he controlled the company ([2014 letter](https://www.berkshirehathaway.com/letters/2014ltr.pdf)).

It was Berkshire Hathaway. He later called the refusal "a monumentally stupid decision": more than a quarter of his partners' money now sat in a dying business.

Many traders have made this mistake in small: a short trade with a planned exit becomes a long holding, because of a feeling. In 1967 he had the company buy an insurer, and with it came other people's money to invest.

## The price was the last of his four questions

Is this a business he can understand? Will it still be doing well in many years? Are the people honest and able? Only then: is the price attractive? He printed the list in that order in his [letter for 1977](https://www.berkshirehathaway.com/letters/1977.html). He used no charts and hardly ever forecast the market.

See's Candies shows the method in one purchase. In 1972 the sellers wanted $30m. Buffett would not go above $25m, and nearly lost it over the difference. By 2014 See's had earned $1.9bn before tax and had needed only about $40m of new money. It taught him, he wrote, what a powerful brand is worth.

When he was sure, he was large. In 1951 he put 65% of his own money into one insurer. In the 1960s about 40% of his partnership went into American Express, after a fraud at a customer had hit the shares. At the end of 2023 Apple was 49% of Berkshire's stock portfolio.

> [!card] How he decided, on one card
> | Moment | What he did |
> |---|---|
> | A new idea | Looked for a business he could explain, with something that keeps rivals out |
> | What it is worth | Worked out what an owner could take out each year without weakening it |
> | How much to buy | A great deal when certain. Most of the time nothing |
> | The price falls | Bought more, if the business was intact |
> | A quiet year | Left things alone. In 1990 he did not touch five of his six large holdings |
> | When to sell | The reason broke, or the price passed the value. He sold more often than people say: two thirds of the Apple shares in 2024 |
> | Who can force a sale | At Berkshire almost nobody: no loans against its shares, no clients who can withdraw |
>
> From his [letters](https://www.berkshirehathaway.com/letters/letters.html), 1977 to 2024. The order is ours.

## Nobody could ask for the money back

A fund manager with good ideas and nervous clients has half a method. This was the other half.

An insurer is paid today and pays claims later. In between it invests the money, which is called [float](def:float). Berkshire had $19m of it in 1967 and $178.5bn in September 2026 ([third-quarter release](https://www.berkshirehathaway.com/news/nov0726.pdf)).

```figure
{
 "kind": "machine",
 "title": "Two ways to invest money that is not one's own",
 "sub": "Berkshire's float beside an ordinary loan from a broker",
 "nodes": [
  {"id": "cust", "x": 8, "y": 22, "title": "Insurance customers", "text": "pay first"},
  {"id": "ins", "x": 40, "y": 22, "title": "Berkshire's insurers", "text": "hold the float"},
  {"id": "claims", "x": 40, "y": 78, "title": "Claims", "text": "paid later"},
  {"id": "inv", "x": 74, "y": 22, "title": "Shares and companies"},
  {"id": "own", "x": 92, "y": 60, "title": "Shareholders", "text": "keep the profit"},
  {"id": "loan", "x": 8, "y": 78, "title": "A broker's loan", "text": "what others use"}
 ],
 "links": [
  {"from": "cust", "to": "ins", "label": "premiums", "size": 4, "tone": "in"},
  {"from": "ins", "to": "claims", "label": "claims", "size": 3, "tone": "out"},
  {"from": "ins", "to": "inv", "label": "float invested", "size": 4, "tone": "in"},
  {"from": "inv", "to": "own", "label": "gains", "size": 3, "tone": "in"},
  {"from": "loan", "to": "inv", "label": "loan, with interest", "size": 3, "tone": "in"},
  {"from": "inv", "to": "loan", "label": "margin call", "size": 4, "tone": "risk"}
 ],
 "scenes": [
  {"name": "A good year", "say": "In 2024 premiums covered all claims and costs with **$9.0bn** left after tax. The insurers were paid to hold $171bn of other people's money, and earned another $13.7bn on their investments.", "on": [[0, 4], [1, 2], [2, 4], [3, 4]], "values": {"ins": "float $171bn", "own": "+$22.7bn"}, "hot": ["own"]},
  {"name": "A disaster", "say": "In 2001, the year of the September attacks, claims and costs exceeded premiums by **$4.1bn**. The float cost **12.8%** that year. The loss was large, and still nobody could demand the float back at once.", "on": [[0, 3], [1, 5], [2, 2]], "values": {"ins": "cost 12.8%", "claims": "−$4.1bn"}, "hot": ["claims"]},
  {"name": "Shares halve", "say": "Berkshire's shares fell 51% to March 2009. Insurance customers do not ask for their money because a share price fell. Berkshire was a buyer: it put **$14.5bn** into Wrigley, Goldman Sachs and General Electric.", "on": [[0, 3], [1, 2], [2, 5]], "values": {"inv": "prices halve", "ins": "keep buying"}, "hot": ["inv"]},
  {"name": "Shares halve, with a loan", "say": "A broker's loan works the other way. When the shares fall, the lender asks for money at the worst moment, and sells the shares if it does not come. The recovery then belongs to someone else.", "on": [[4, 1], [5, 5]], "values": {"inv": "sold at the low", "loan": "pay today"}, "hot": ["loan"]}
 ],
 "source": "Berkshire Hathaway letters 2001, 2008, 2017 and 2024; annual report 2003",
 "sourceUrl": "https://www.berkshirehathaway.com/letters/2024ltr.pdf"
}
```

In 39 of the 59 years to 2025 the insurance itself made a profit, so the money cost less than nothing. And a shareholder who lost patience could only sell to someone else.

By a rough sum, such borrowing explains between a third and more than half of his lead since 1977, and his choices the rest. [The sum](#how-much-did-the-borrowed-money-add)

Few managers can buy an insurer. All of them can settle, before the first bad year, on what terms clients may leave.

## Most of his lead over the index is old

Before Berkshire he ran a private partnership. From 1957 to 1968 it had no losing year, and his partners kept 25.3% a year while the Dow Jones index made 9.1%. Those are his own figures; Berkshire's are public.

| Gain per year | Berkshire | S&P 500 with dividends |
|---|---|---|
| 1965 to 1998 | 28.9% | 12.2% |
| 1999 to 2025 | 9.2% | 8.5% |

Give two investors the same sum in 1964. By the end of 1998 the one with Buffett had 113 times as much as the one in the index; by the end of 2025, 134 times. He had warned of this, and gave size as the reason. A career average can look splendid long after the lead has slowed. [Year by year](#when-was-the-lead-won)

## The hall laughed, and he still bought no internet shares

In June 1998 Berkshire stood at a record. Then internet shares took off, and he owned none. The chart shows how an owner lived it.

```figure
{
 "kind": "replay",
 "title": "Own Berkshire from June 1998",
 "sub": "Berkshire Hathaway Class A, weekly bars, with its price against the S&P 500 underneath",
 "symbol": "BRK-A", "name": "Berkshire Hathaway A", "from": "1997-09-02", "to": "2001-12-31", "interval": "1wk", "start": "1998-06-15",
 "ma": ["sma40"], "volume": false, "compare": "^GSPC",
 "steps": [
  {"at": "1998-06-15", "ring": "c", "say": "June 1998. The week closes at **{c}**, a record. The share has gained more than 50% in a year, and Berkshire is about to pay for the reinsurer General Re with its own shares."},
  {"at": "1998-12-28", "say": "The year ends at {c}. Internet shares are doubling. He owns none of them, and says he cannot tell which ones will last."},
  {"at": "1999-12-27", "ring": "c", "say": "The last week of 1999: **{c}**. In that calendar year Berkshire fell 19.9% while the index gained 21.0%. He grades his own year's work with a D.", "ask": {"q": "The index is at a record. This share is 31% below its price of June 1998. Leave, or stay?", "options": ["Leave, and buy the index", "Stay", "Buy more"], "best": null, "after": "It got worse first. In ten more weeks the share fell to {c@2000-03-06}, about half the 1998 high. He stayed as he was: no technology shares, and a D for his own work."}},
  {"at": "2000-03-06", "act": "note", "ring": "c", "say": "Friday, 10 March 2000: **{c}**, the low. On the same day the Nasdaq index made its highest close of the whole bubble."},
  {"at": "2000-03-13", "say": "One week later: {c}, {chg}. On the Saturday between, Berkshire's letter for 1999 said that it had considered buying back shares below $45,000. Technology shares had begun to fall."},
  {"at": "2001-12-31", "say": "The first days of 2002: {c}. From the end of 1999 to the end of 2002 Berkshire gained 30%. The index with dividends lost 38%. This share came back; many that halve never do, and the chart at the low did not say which kind it was."}
 ],
 "note": "The line on the price is the average of 40 weeks."
}
```

The low came on 10 March 2000, at about half the record price. Seven weeks later, at the annual meeting, a shareholder said that his technology funds had won back all he had lost on Berkshire in 1999. The transcript notes laughter and applause. Could Buffett not put 10% of their money there?

"We will never buy anything we don't think we understand," he answered, and jokingly offered the man a booth in the exhibition hall ([annual meeting, 29 April 2000](https://buffett.cnbc.com/video/2000/04/29/morning-session---2000-berkshire-hathaway-annual-meeting.html)).

He did not defend the year itself. His [letter for 1999](https://www.berkshirehathaway.com/letters/1999htm.html) called it his worst at Berkshire and gave his own work a D. Having no insight into technology, it added, did not distress him.

He had stood there before. In October 1967, with quick profits being made all around him, he told his partners that he was out of step, and would still not take up a method he did not understand ([partnership letters](https://www.chudov.com/tmp/BuffettPartnershipLetters.pdf)).

Sitting still had its price as well. Not selling several large holdings at bubble prices was "a big mistake", he wrote four years later ([2003 letter](https://www.berkshirehathaway.com/letters/2003ltr.pdf)).

## Habits worth taking from him

**Let size follow knowledge.** He put his results down to about a dozen good decisions in 58 years. Most of the others were "no better than so-so" ([2022 letter](https://www.berkshirehathaway.com/letters/2022ltr.pdf)). Such a record rests on very little: had he only matched the index in his five best years against it, about 20% a year would have been 15%.

```figure
{
 "kind": "hbar",
 "title": "What one dollar became",
 "sub": "Value or profit at the date shown, as a multiple of the price paid. Dividends are left out.",
 "unit": "x",
 "dp": 1,
 "rows": [
  ["Washington Post", 79, "$10.6m in 1973; $841m in 1997"],
  ["See's Candies", 76, "$25m in 1972; pre-tax profit to 2014"],
  ["GEICO, first half", 50, "$45.7m to 1980; half valued at $2.3bn in 1995"],
  ["American Express", 35.5, "$1.3bn to 1995; $46.1bn in Sept 2026"],
  ["BYD", 33, "$232m in 2008; $7.7bn in 2021"],
  ["Coca-Cola", 26.5, "$1.3bn to 1994; $34.4bn in Sept 2026"],
  ["PetroChina", 8.2, "$488m to 2003; sold for $4bn in 2007"],
  ["Japanese trading houses", 2.3, "$15.4bn from 2019; $35.4bn in 2025"],
  ["Kraft Heinz", 0.8, "$9.8bn in 2015; $7.4bn in Sept 2026"],
  ["Dexter Shoe", 0, "$433m of Berkshire shares in 1993"]
 ],
 "highlight": ["Dexter Shoe", "Kraft Heinz"],
 "note": "The periods differ, so this is not a ranking. A large multiple on $10.6m matters less than a small one on $31bn: that was the cost of the Apple shares worth $174bn at the end of 2023.",
 "source": "Berkshire Hathaway letters 1985–2025; Form 13F for 30 September 2026",
 "sourceUrl": "https://www.sec.gov/Archives/edgar/data/1067983/000119312526463399/xslForm13F_X02/60471.xml"
}
```

**Owe nothing that can be called back.** Berkshire's shares fell by 59%, 37%, 49% and 51% in four stretches. He printed the list as an argument against buying shares with borrowed money ([2017 letter](https://www.berkshirehathaway.com/letters/2017ltr.pdf)). In three of the four he had cash, and he bought. Berkshire borrowed too, about 70 cents for each dollar of its own by one study, but nobody could call that money in at the low.

**Keep each kind of position in its own book.** In the partnership he reported three separately: cheap shares, deals with a date, and companies he controlled. In 1966 one small group of shares made 74% and the controlled companies 9%, a difference the total did not show. Berkshire itself slipped from the first book into the third.

**Not tested here.** Any trade log can show whether positions that change their label do worse.

**Name the mistake and its cost.** In his letters for 2019 to 2023 he used the words "mistake" or "error" 16 times. Of Dexter Shoe, bought in 1993 for $433m and soon worth nothing, he wrote that he had paid too much, and that paying in Berkshire shares had made it far worse ([2000 letter](https://www.berkshirehathaway.com/2000ar/2000letter.html)). Naming it did not prevent the next one: about $11bn of Precision Castparts, bought in 2016, was written off in 2020.

**With care: keep cash for the crash.** Berkshire held $352bn in cash and Treasury bills in September 2026. But new money arrived every week, and most of Berkshire was invested all the time.

**No clear difference.** Since 1950, saving monthly but waiting for a 20% fall left a saver behind in half to two thirds of ten-year periods, depending on the prices used. When it went wrong it cost far more than it ever won: 59% less at worst, 23% more at best. That tests the rule alone, not his judgement. [The test](#does-it-pay-to-wait-for-a-crash)

## His advice to an ordinary investor was an index fund

He told ordinary people to do what he did not do himself. For his wife's money he asked for 90% in a very cheap S&P 500 index fund, 10% in short-term government bonds ([2013 letter](https://www.berkshirehathaway.com/letters/2013ltr.pdf)).

He also bet on it. From 2008 to 2017 such a fund gained 125.8%. The best of five funds of hedge funds chosen by a professional gained 87.7%. He blamed the fees ([2017 letter](https://www.berkshirehathaway.com/letters/2017ltr.pdf)).

His habits are easier to copy than his results: low costs, no loans, few moves. $100 a month from the end of 2006 became about $104,000 in Berkshire and $110,000 in the index. [More for a saver](#what-would-an-ordinary-saver-have-earned)

> [!test] Try this at the next review
> Write beside each holding which book it belongs to, and the one fact that would move it to another. Count the labels that changed while the position was below cost. After ten such cases, compare their results with ten positions closed as planned.

**Read next.** [Peter Lynch](/research/peter-lynch) owned more than a thousand shares at once, where Buffett wanted a few. [Bill Ackman](/research/bill-ackman) holds about a dozen, and also moved to money that cannot leave.

## Under the hood

What was measured: every holding period of Berkshire since 1964, the yearly cost of the insurers' money, an index fund run with his borrowing, and waiting for a crash against buying every month. His choice of businesses was not tested, and no calculation can do it.

### When was the lead won?

Early. On his 90th birthday in August 2020 one Class A share cost about $327,000. On the day he died it closed at $859,800, so more than 60% of the price had arrived in six years. That is what [compounding](/research/value-investing-primer) looks like from the end, and the index more than doubled in the same years. His own contribution is the lead over the index, and it has a very different shape.

```figure
{
 "kind": "draw",
 "title": "How far ahead was he?",
 "sub": "Berkshire's growth since 1964 divided by the growth of the S&P 500 with dividends. At 10, a dollar with him is worth ten times a dollar in the index. Log scale.",
 "x": ["1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025"],
 "values": [1,1.4,1.5,1.3,2.1,2.7,2.5,3.9,3.5,4,2.8,2.1,3.9,6.2,6.7,11.4,11.5,15.9,18.1,25,22.9,33.8,32.5,32.4,44.2,62,49.2,51.1,61.7,77.8,96,109.8,94.8,95.9,113.5,75.1,104.6,126.5,156.2,140.5,132.1,127,136.1,166,179.7,145.9,153.9,143.6,144.6,145,161.9,139.7,153.9,154.1,165.7,139.8,120.9,121.8,154.7,141.8,142.4,133.9],
 "known": 35, "log": true, "min": 1, "max": 10000, "unit": "x", "yName": "Times ahead of the index", "xName": "Year end",
 "prompt": "By the end of 1998 he was 113 times ahead of the index. Take the point and draw the next 27 years.",
 "reveal": "Your line ends at {guess}; the real one ends at **{truth}**. The first 34 years multiplied the lead by 113. The next 27 multiplied it by 1.2. It peaked at 180 at the end of 2008 and has shrunk since.",
 "marks": [["1998", "He is 68"], ["2008", "The peak: 180"]],
 "source": "Computed from Berkshire Hathaway, 2025 annual letter",
 "sourceUrl": "https://www.berkshirehathaway.com/letters/2025ltr.pdf"
}
```

A flat line is no disgrace: it means he kept pace with the index, with a company that had grown to more than a trillion dollars ([letter of November 2025](https://www.berkshirehathaway.com/news/nov1025.pdf)). In dollars the gap went on widening, because both sums kept growing.

What matters to an investor is the date of entry. The next figure holds every possible holding period: 1,891 pairs of a year bought and a year sold.

```figure
{
 "kind": "custom",
 "module": "warren-buffett-triangle",
 "title": "Every buyer of Berkshire since 1964",
 "sub": "Each square is one purchase and one sale. Left to right: the year bought. Upward: the years held. Above the dashed line: ten years or more. Touch any square, or use the dials.",
 "height": 700,
 "alt": "A triangle of 1,891 squares, one for every pair of year-ends from 1964 to 2025. Nearly all squares on the left are green: anyone who bought at a year-end before 1998 and held for ten years or more beat the index. On the right, from the end of 1998 on, green and orange are mixed, and the leads are small.",
 "data": {
  "y0": 1964,
  "b": [49.5,-3.4,13.3,77.8,19.4,-4.6,80.5,8.1,-2.5,-48.7,2.5,129.3,46.8,14.5,102.5,32.8,31.8,38.4,69.0,-2.7,93.7,14.2,4.6,59.3,84.6,-23.1,35.6,29.8,38.9,25.0,57.4,6.2,34.9,52.2,-19.9,26.6,6.5,-3.8,15.8,4.3,0.8,24.1,28.7,-31.8,2.7,21.4,-4.7,16.8,32.7,27.0,-12.5,23.4,21.9,2.8,11.0,2.4,29.6,4.0,15.8,25.5,10.9],
  "s": [10.0,-11.7,30.9,11.0,-8.4,3.9,14.6,18.9,-14.8,-26.4,37.2,23.6,-7.4,6.4,18.2,32.3,-5.0,21.4,22.4,6.1,31.6,18.6,5.1,16.6,31.7,-3.1,30.5,7.6,10.1,1.3,37.6,23.0,33.4,28.6,21.0,-9.1,-11.9,-22.1,28.7,10.9,4.9,15.8,5.5,-37.0,26.5,15.1,2.1,16.0,32.4,13.7,1.4,12.0,21.8,-4.4,31.5,18.4,28.7,-18.1,26.3,25.0,17.9],
  "presets": [["1998 to 2025", 1998, 27], ["Ten years from 1974", 1974, 10], ["Ten years from 1988", 1988, 10], ["The last ten years", 2015, 10], ["2008 to 2025", 2008, 17]]
 },
 "table": {
  "head": ["Bought at the year-ends of", "Average lead after 10 years", "Buyers ahead of the index"],
  "rows": [["1964–1968", "11.4 points a year", "5 of 5"], ["1969–1978", "22.7", "10 of 10"], ["1979–1988", "15.3", "10 of 10"], ["1989–1998", "5.9", "10 of 10"], ["1999–2008", "1.4", "7 of 10"], ["2009–2015", "−0.9", "1 of 7"]]
 },
 "note": "Prices only: no tax and no trading cost, for Berkshire or for the index.",
 "source": "Computed from the yearly table in Berkshire Hathaway's 2025 annual letter",
 "sourceUrl": "https://www.berkshirehathaway.com/letters/2025ltr.pdf"
}
```

Bought at a year-end before 1998 and held for ten years or more: 1,207 cases, and every one beat the index. Bought at the end of 1998 or later: 104 of 171, about six in ten. Purchases at the ends of 1998, 1999 and 2000 still won every time, because Berkshire rose while the technology bubble burst. For the ends of 2001 to 2015 the count is 53 of 120. Of the seven who bought at the ends of 2009 to 2015, one is ahead after ten years, by less than a point.

The lead was also lumpy. His five best years against the index were 1968, 1971, 1976, 1977 and 1979.

> [!evidence] The yearly record, by era, and how the triangle was tested
> | Period | Berkshire, % a year | S&P 500, % a year |
> |---|---|---|
> | 1965–79 | 24.2 | 5.6 |
> | 1980–89 | 39.1 | 17.4 |
> | 1990–99 | 20.5 | 18.2 |
> | 2000–09 | 5.9 | −0.9 |
> | 2010–19 | 13.1 | 13.6 |
> | 2020–25 | 14.3 | 15.1 |
> | Last 10 years | 14.3 | 14.8 |
> | Last 20 years | 11.3 | 11.0 |
> | All 61 years, as printed in the report | 19.7 | 10.5 |
>
> Berkshire trailed the index in 21 of 61 years and fell in 11. Since 2000 it has done best against the index in bad markets: 2000 to 2002, 2008 and 2022. It lagged in strong ones: 2009, 2019, 2020 and 2023. Before that a bad market was no shelter: in 1974 and 1990 it fell much further than the index.
>
> **Method.** The [table in the 2025 letter](https://www.berkshirehathaway.com/letters/2025ltr.pdf) gives the change in the share price and in the index with dividends for each year. The rounded yearly figures compound to 19.8% and 10.6%, a tenth of a point more than the printed figures. The printed totals put the lead at the end of 2025 at 132 times, not 134. The first two years end on 30 September and 1967 covers 15 months.
>
> **A second test** used month-end prices from January 1988 (Yahoo Finance, S&P 500 Total Return index). Bought from 1988 to 1997 and held for ten years or more: ahead in 34,617 of 34,620 cases. Bought from December 1998: 64%. Bought from January 2003: 47%. If the index fund is charged 0.2 points a year, the yearly count for purchases from the end of 1998 rises from 104 to 116 of 171.
>
> **2026.** To 24 December Berkshire's shares had gained 16.9% and the index 9.8%. With 2026 added up to that day, the counts are 1,241 of 1,241 and 113 of 190, so the pattern stays.
>
> **Price against value.** Part of the early gain came from the market paying more for each dollar of Berkshire's net worth. From 1965 to 2018 book value per share grew 18.7% a year and the share price 20.5% ([2018 letter](https://www.berkshirehathaway.com/letters/2018ltr.pdf)).
>
> **How far to trust it.** The Berkshire record is the best documented in investing: a listed share, a table published every year. The partnership's figures are his own letters. His personal account was never published.

### How much did the borrowed money add?

His letters and annual reports show what the float cost, year by year. In the bad years it cost up to 19%. The simple average is 2.3% a year, with the profitable years counted as zero. The US government paid 5.9% on ten-year bonds over the same period.

```figure
{
 "kind": "line",
 "title": "In most years he borrowed more cheaply than the government",
 "sub": "Cost of Berkshire's float against the yield of ten-year US government bonds, percent, 1967–2025. Years with an insurance profit are shown as zero.",
 "unit": "%",
 "x": ["1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025"],
 "xName": "Year",
 "series": [
  {"name": "Cost of the float", "values": [0,0,0,1.14,0,0,0,9.3,12.96,0,0,0,0,0,0,9.77,14.64,18.98,11.34,7,4.38,0.74,1.58,1.63,6.31,4.76,0,0,0,0,0,0,5.8,6,12.8,1.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0.06,0,0,0]},
  {"name": "Ten-year government bond", "values": [5.7,6.03,7.65,6.39,5.93,6.36,6.74,7.43,8,6.87,7.69,9.01,10.39,12.84,13.72,10.54,11.83,11.5,9.26,7.11,8.99,9.11,7.84,8.08,7.09,6.77,5.77,7.81,5.71,6.3,5.81,4.65,6.28,5.24,5.09,4.03,4.27,4.23,4.47,4.56,4.1,2.42,3.59,3.29,1.98,1.72,2.9,2.21,2.24,2.49,2.4,2.83,1.86,0.93,1.47,3.62,4.02,4.39,4.14]}
 ],
 "note": "The float was dearer than the bond in eight years: 1974, 1975, 1983 to 1985, 2000, 2001 and 2017.",
 "source": "Berkshire Hathaway 1997 letter and annual reports to 2025; Federal Reserve (FRED), December averages",
 "sourceUrl": "https://www.berkshirehathaway.com/letters/1997.html"
}
```

Suppose an index fund had been run with his borrowing: $1.70 invested for every $1 of its own, at the cost of his float. From 1977 to 2025 it would have made 16.7% a year. The plain index made 11.8% and Berkshire 20.1%. On this rough measure his financing explains more than half of the gap. If his borrowing is counted more narrowly, at 1.4 to 1, it explains about a third. The same sum for 1999 to 2025 is less kind: 11.3% for the index with his borrowing, 9.2% for Berkshire.

> [!evidence] How the borrowing was measured, and what the researchers found
> The figure of 1.7 to 1 comes from ["Buffett's Alpha"](https://rpc.cfainstitute.org/sites/default/files/docs/research-reports/buffett-s-alpha.pdf) by Frazzini, Kabiller and Pedersen (Financial Analysts Journal, 2018), who studied Berkshire from October 1976 to March 2017. They found:
>
> - a return of 18.6% a year above Treasury bills, with [volatility](def:volatility) of 23.5% and a [Sharpe ratio](def:sharpe) of 0.79, the best of any US stock with a 40-year history;
> - [leverage](def:leverage) of 1.7 to 1 from the balance sheet, or 1.4 to 1 by a narrower measure;
> - float at 35% of liabilities, with an average cost of 1.72%;
> - no significant unexplained return ([alpha](def:alpha)) once the tilt to cheap, safe, high-quality shares is counted.
>
> Their reading is that he found the right kind of share decades before researchers named it, applied cheap borrowing and never had to stop. They also note that the market with 1.7 times leverage would still have earned much less than Berkshire, at more risk.
>
> **The calculation here** uses calendar years, the yearly cost of float shown in the chart, and yearly rebalancing. With leverage of 1.4 the index makes 14.8% a year. Only part of his borrowing was float; tax he had not yet paid and bonds made up much of the rest, and bonds cost more. In the other direction, years with an insurance profit are counted as zero, although the insurers then earned money on the float: $32bn after tax in the 20 years to 2024 ([2024 letter](https://www.berkshirehathaway.com/letters/2024ltr.pdf)). The leveraged index would also have been far rougher: about −63% in 2008, against −32% for Berkshire's shares. It is a yardstick, not a fund that anyone could have run.
>
> With a loan at 1.5 points above Treasury bills, closer to what an individual pays, the leveraged index makes 14.2% from 1977 to 2025, with the same falls and a lender who can call.

> [!more] Three other advantages that no individual has
> - **Capital that cannot leave.** Fund investors withdraw after a bad year. A Berkshire shareholder who wants to leave sells the shares to someone else, and the company keeps the money. It paid one cash dividend in 60 years.
> - **Private terms in a crisis.** Goldman Sachs gave him preferred shares paying 10%, plus rights to buy its stock, for $5bn in September 2008. The gain was about $3.7bn ([Bloomberg, 2011](https://www.bloomberg.com/news/articles/2011-03-18/buffett-generates-3-7-billion-from-goldman-investment-made-during-crisis)). General Electric paid similar terms. Bank of America sold him $5bn of preferred shares in 2011, with rights that had become stock worth $20.7bn by the end of 2017 ([2017 letter](https://www.berkshirehathaway.com/letters/2017ltr.pdf)).
> - **Tax that waits.** At the end of 2018 Berkshire owed $50.5bn of tax that was not yet due. He described it as an interest-free loan ([2018 letter](https://www.berkshirehathaway.com/letters/2018ltr.pdf)).

### How did the early partnership make its money?

With small sums and very cheap shares. The method came from Benjamin Graham: buy a poor business so cheaply that one last puff of profit is free. Buffett called such shares cigar butts, and there are never enough of them for a large sum. His partner Charlie Munger pushed him toward better businesses, and See's was the test.

```figure
{
 "kind": "bar",
 "title": "Twelve years without a loss",
 "sub": "Return per year in percent, 1957–1968. Partners' results are after Buffett's share of the gains.",
 "unit": "%",
 "x": ["1957", "1958", "1959", "1960", "1961", "1962", "1963", "1964", "1965", "1966", "1967", "1968"],
 "xName": "Year",
 "series": [
  {"name": "Partners", "values": [9.3, 32.2, 20.9, 18.6, 35.9, 11.9, 30.5, 22.3, 36.9, 16.8, 28.4, 45.6]},
  {"name": "Dow Jones with dividends", "values": [-8.4, 38.5, 20.0, -6.2, 22.4, -7.6, 20.6, 18.7, 14.2, -15.6, 19.0, 7.7]}
 ],
 "note": "These are his own figures, reported to partners at the time, not a public filing.",
 "source": "Buffett Partnership letter of January 1969",
 "sourceUrl": "https://www.chudov.com/tmp/BuffettPartnershipLetters.pdf"
}
```

His fee was unusual. He took nothing for simply managing the money, and a quarter of any gain above 6% a year. In a year when partners made 6% or less, he earned no fee.

> [!more] The three books he kept apart, and which one earned the money
> From 1962 he told partners that their money sat in three categories, and he reported each one separately.
>
> - **Generals:** cheap shares with no timetable. They moved with the market.
> - **Workouts:** shares whose result depended on a dated event, such as a merger or a liquidation. He borrowed against these, up to a limit of 25% of the partnership's net worth.
> - **Controls:** companies in which the partnership owned enough to change policy.
>
> | 1966, a year when the Dow fell 15.6% | Average invested | Gain | Return (computed) |
> |---|---|---|---|
> | Controls | $17.3m | $1.57m | 9% |
> | Generals, compared with a private buyer's price | $1.4m | $1.00m | 74% |
> | Generals, cheap against similar shares | $21.8m | $5.12m | 23% |
> | Workouts | $7.7m | $1.71m | 22% |
>
> Berkshire itself began as a general and became a control. In May 1969 he told partners he would stop, because bargains had almost gone: "The only way to slow down is to stop." For that last year the letters expect roughly break-even. The gain of 6.8% that is often quoted does not appear in them.
>
> Source: [partnership letters](https://www.chudov.com/tmp/BuffettPartnershipLetters.pdf) of January 1962, January 1967 and 29 May 1969.

### What did holding on cost?

He bought Coca-Cola from 1988 to 1994 and paid $1.3bn. In 2025 the dividend alone was $816m, 63 cents for every dollar he had paid ([2025 letter](https://www.berkshirehathaway.com/letters/2025ltr.pdf)). It is the standard proof that great companies should never be sold. Market prices tell the rest. Someone who bought at the end of June 1998, close to the peak, has since made 5.6% a year with dividends. The index made 8.8%.

```figure
{
 "kind": "line",
 "title": "Coca-Cola led for ten years, then gave most of the lead back",
 "sub": "Growth of $1 in Coca-Cola divided by growth of $1 in the S&P 500, both with dividends, since the end of 1988. Year ends; 2026 to 24 December.",
 "unit": "x",
 "x": ["1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025","2026"],
 "xName": "Year",
 "series": [{"name": "Coca-Cola against the index", "values": [1,1.34,1.7,2.29,2.25,2.21,2.57,2.73,3.18,3.05,2.4,1.74,2.03,1.82,2.21,2.03,1.54,1.45,1.55,1.91,2.3,2.37,2.45,2.63,2.42,2.14,1.98,2.05,1.83,1.72,1.92,1.76,1.52,1.32,1.78,1.35,1.17,1.15,1.44]}],
 "marks": [["1996", "3.2 times ahead"], ["2025", "Nearly level"]],
 "note": "When the line rises Coca-Cola is winning, when it falls the index is. Both statements are true: he made about 26 times his money, and the same money in the index from 1998 would have done better.",
 "source": "Computed from Yahoo Finance month-end prices adjusted for dividends"
}
```

Selling would have meant tax on the whole gain, which is part of the reason to hold. It does not explain all of it.

> [!evidence] What he looked for, how large he bet, and when he sold
> **What he looked for.** A business he could understand, a lasting advantage that keeps competitors away (he called it a moat), honest managers and a sensible price. He read IBM's annual report for 50 years before buying a share. His measure of profit was what an owner could take out each year without weakening the business ([1986](https://www.berkshirehathaway.com/letters/1986.html), [1996](https://www.berkshirehathaway.com/letters/1996.html) and [2007](https://www.berkshirehathaway.com/letters/2007ltr.pdf) letters). He used no charts and hardly ever forecast the market. He stayed inside what he called his circle of competence, and thought its size mattered less than knowing its edge.
>
> **How large.**
>
> | When | Position | Share of capital |
> |---|---|---|
> | 1951 | GEICO | 65% of his own net worth |
> | 1964–66 | American Express, after a fraud at a customer hit the shares | About 40% of the partnership ($13m) |
> | End of 1989 | Coca-Cola | 35% of Berkshire's listed holdings |
> | End of 2023 | Apple | 49% of the stock portfolio |
>
> He added when prices fell, provided the business was intact. The Washington Post was down 25% at the end of the year after he bought it. This is the opposite of [Stan Druckenmiller](/research/stan-druckenmiller), who adds only after the price confirms the idea.
>
> **When he sold.** He wrote that his favourite holding period was "forever" ([1988 letter](https://www.berkshirehathaway.com/letters/1988.html)). The list of sales is long all the same.
>
> | Sold | What happened |
> |---|---|
> | McDonald's, 1998 | "A very big mistake" ([1998 letter](https://www.berkshirehathaway.com/letters/1998htm.html)) |
> | Freddie Mac and Fannie Mae, 2000 | Nearly all sold; both were placed under government control in 2008 |
> | PetroChina, 2007 | Sold when the market value reached his estimate |
> | IBM, 2017–18 | A $10.9bn position closed about flat before dividends (secondary estimates) |
> | Wells Fargo, 2017–22 | A stake of about 10%, sold in steps after the fake-accounts scandal |
> | Airlines, April 2020 | $7bn to $8bn invested, sold near the low |
> | Apple, 2024 | 906m shares cut to 300m. Month-end prices during the sales were $170 to $233; on 24 December 2026 the share closed at $345.67 |

### Which mistakes cost the most?

He blamed most of them on the price he had paid, or on waiting too long to sell. He also pointed out that many large companies never use the word "mistake" at all ([2024 letter](https://www.berkshirehathaway.com/letters/2024ltr.pdf)). The first one was the largest: by his own estimate, putting a good insurer inside the textile company cost his partners about $100bn. He kept the mill open until 1985.

| What he bought | Paid | What happened |
|---|---|---|
| Dexter Shoe, 1993 | $433m, in Berkshire shares | Soon worth nothing. The shares he gave away were worth $5.7bn by 2014 |
| Tesco, to 2013 | $2.3bn for shares | He lost faith in the managers, sold slowly and lost $444m after tax |
| Kraft Heinz, 2015 | $9.8bn for 27% | Written down by $3bn and then by $5bn; worth $7.4bn in September 2026. His successor calls the return "well short of adequate" |
| Precision Castparts, 2016 | $37.2bn with debt | About $11bn written off in 2020 |
| Airlines, 2016 | $7bn to $8bn | All sold in April 2020, near the low |

Dexter shows a cost that is easy to miss. The shoe company went to zero, which is the most a cash buyer can lose. He had paid with shares of Berkshire, and those went on rising. At Precision Castparts the pandemic of 2020 "laid bare" a mistake made in 2016 ([2020 letter](https://www.berkshirehathaway.com/letters/2020ltr.pdf)). Technology belongs on another list, of things he did not buy: "I blew it", he said of Google in 2017 ([CNBC](https://www.cnbc.com/amp/2017/05/06/warren-buffett-admits-he-made-a-mistake-on-google.html)).

### Did he buy at the bottom?

Never precisely. He bought in three of the four large falls: in 1973 the Washington Post, after October 1987 Coca-Cola, in 2008 preferred shares. He still wished he had bought more: "reach for a bucket, not a thimble" ([2009 letter](https://www.berkshirehathaway.com/letters/2009ltr.pdf)). On 17 October 2008 he wrote in the New York Times that he was buying American shares. The S&P 500 then fell another 20% in five weeks, and reached its low the following March ([CNBC, 2009](https://www.cnbc.com/2009/02/17/has-warren-buffett-been-buying-american-for-berkshire-hathaway-we-find-out-today.html)). In 2020, when the fall lasted weeks, he sold.

### What do his critics say?

That he sat on too much cash, and that what he called moats is market power. ProPublica also reported in 2023, from leaked tax data, that he had at least three times sold shares in his own account in or just before quarters when Berkshire traded them. No action by a regulator against him was found.

> [!evidence] The case against him, from critics and from the record
> - **Cash.** David Rolfe of Wedgewood Partners, a long-time holder, sold in 2019 and blamed idle cash, Kraft Heinz, IBM and missed winners ([Fox Business](https://www.foxbusiness.com/money/berkshire-hathaway-investor-bails-buffett)). Cash and Treasury bills reached $373.5bn in March 2026, about 30% of all assets.
> - **Market power.** The journalist David Dayen argued that his moats are market power behind a folksy image ([The Nation, 2018](https://www.thenation.com/article/archive/special-investigation-the-dirty-secret-behind-warren-buffetts-billions/)).
> - **Personal trading.** ProPublica reported in 2023, from leaked tax data, that he had at least three times sold shares in his own account in or just before quarters when Berkshire traded them ([ProPublica](https://www.propublica.org/article/warren-buffett-privately-traded-stocks-berkshire-hathaway-ethics-irs)). No action by a regulator against him was found.
> - **Tax.** ProPublica also put his income tax at 0.1% of the growth of his wealth from 2014 to 2018, a comparison that tax experts dispute ([ProPublica, 2021](https://www.propublica.org/article/the-secret-irs-files-trove-of-never-before-seen-records-reveal-how-the-wealthiest-avoid-income-tax)). Berkshire itself paid $26.8bn of US income tax in 2024. He argued in public for higher taxes on the rich.
> - **The Sokol affair.** In January 2011 his manager David Sokol bought 96,060 shares of Lubrizol and then proposed that Berkshire buy the company. Buffett's [first statement](https://www.berkshirehathaway.com/news/mar3011.pdf) said neither man thought the purchases unlawful. Berkshire's audit committee later found a breach of company policy, and critics called the first response too mild ([Fortune](https://fortune.com/2011/04/27/berkshire-finally-scolds-sokol/)).
> - **Near misses.** Salomon, 1987: $700m of preferred shares in a bank that a Treasury-auction scandal almost ended in 1991. USAir, 1989: $358m, written down by three quarters in 1994 after what he called "sloppy analysis". Both ended in profit. He credited luck (2022 letter).
> - **2008.** Oil shares bought near the peak cost several billion dollars, and two Irish banks fell 89% ([2008 letter](https://www.berkshirehathaway.com/letters/2008ltr.pdf)).

> [!more] Six things usually said of him, against the sources
> - **"He never used borrowed money."** He took no loans against shares. The partnership borrowed up to 25% of its net worth, and Berkshire ran at about 1.7 to 1.
> - **"He held forever."** Coca-Cola and American Express, yes. He sold McDonald's, PetroChina, IBM, Wells Fargo and two thirds of his Apple shares.
> - **"He ignored the market."** He made no forecasts. He also closed the partnership in 1969, argued in [1999](https://fortune.com/1999/11/22/warren-buffett-on-stock-market/) that shares might return about 6% a year for the next 17 years, and called the value of all shares against the size of the economy "probably the best single measure" of price in [2001](https://fortune.com/2001/12/10/warren-buffett-stock-market/). That ratio was reported at a record near 232% in May 2026 ([Statista](https://www.statista.com/chart/21972/market-capitalization-to-gdp-ratio/), not checked against the raw data).
> - **"Berkshire was the foundation of his fortune."** He called buying it a mistake.
> - **"He beat the market."** By 9 points a year over 61 years. Since the end of 2008 the index is ahead, 14.8% to 12.9%.
> - **"Anyone can do it."** His advice to individuals was to buy the index.

### Does it pay to wait for a crash?

Not reliably, and the risk is lopsided. On monthly average prices, waiting for a 20% fall ended with less money in two out of three ten-year periods. On daily closing prices it was about half of them, with almost no gap in the middle case. Both results are within what chance can do, because the periods overlap and few of them are really separate. The [primer on funds](/research/funds-and-etfs-primer) runs the daily version from 1928.

```figure
{
 "kind": "bar",
 "title": "How often waiting for the crash left a saver behind",
 "sub": "Share of periods since 1950 in which waiting for a fall ended with less than investing $100 every month, percent, on monthly average prices",
 "unit": "%",
 "x": ["Wait for a 10% fall", "Wait for a 20% fall", "Wait for a 30% fall"],
 "xName": "Rule",
 "series": [
  {"name": "Over 10 years", "values": [59.7, 67.2, 70.9]},
  {"name": "Over 20 years", "values": [78.2, 76.0, 71.4]}
 ],
 "note": "The waiting investor earns Treasury-bill interest, buys with everything saved once the index is that far below its high, and then saves again. Waiting for 20% ended a median 11% poorer over ten years. At its best it ended 23% richer, at its worst 59% poorer.",
 "source": "Computed from Shiller's monthly S&P 500 data and Federal Reserve bill rates, 1950 to November 2026"
}
```

> [!evidence] How the waiting test was done, and what would change it
> All 803 ten-year and 683 twenty-year periods starting in each month from January 1950, with $100 saved a month. Index levels are monthly averages, so the shortest falls are blurred. Dividends are reinvested; for the latest years, where the data set has no dividend yet, the last known rate is used. "High" means the highest month since 1950, up to 50 years back. Counting the high of 1929 as well leaves the share of losing periods as it is. No tax and no costs. The periods overlap, so they are far from independent. In 9% of the ten-year periods a 20% fall never came.
>
> **What moves the result.** The prices, first of all: on daily closes the share of losing ten-year periods falls from about two thirds to 51%, and the middle result from 11% behind to 0.4% behind. Measuring from the high of the last five years changes nothing (67%). For periods that start from 1970 the figure is 75%. For those that start between 1965 and 1980, when shares went nowhere for years and bills paid well, waiting was as good as buying: it ended lower in 48%.
>
> The monthly comparison with Berkshire uses month-end prices and the S&P 500 Total Return index. Over the 30 years from the end of 1996 the order is reversed: about $262,000 in Berkshire, $237,000 in the index, for $36,000 paid in.

### What would an ordinary saver have earned?

About the same as in the index, for twenty years. $100 a month from the end of 2006 is $24,000 paid in. By 24 December 2026 it was worth about $104,000 in Berkshire and $110,000 in the index, before any fund cost. In the letter for 2023 he told shareholders not to expect more: Berkshire had "no possibility of eye-popping performance" ([2023 letter](https://www.berkshirehathaway.com/letters/2023ltr.pdf)).

Fees are where an ordinary investor can beat a famous one. $1,000 in Berkshire at the end of 1964 became about $61m by 2025. Had he charged the usual hedge fund fee, 2% a year and a fifth of the profits, the same investments would have left the investor $3.8m (computed).

> [!more] The ten-year bet, year by year
> | Year | Index fund | Average of the five funds of funds (computed) |
> |---|---|---|
> | 2008 | −37.0% | −23.9% |
> | 2009 | 26.6% | 16.1% |
> | 2010 | 15.1% | 8.6% |
> | 2011 | 2.1% | −2.2% |
> | 2012 | 16.0% | 6.8% |
> | 2013 | 32.3% | 12.6% |
> | 2014 | 13.6% | 5.2% |
> | 2015 | 1.4% | 1.2% |
> | 2016 | 11.9% | 0.8% |
> | 2017 | 21.8% | 14.1% |
>
> The bet was against Protégé Partners. Four funds were left in 2017. The hedge funds lost less in 2008 and trailed in each of the nine years after it. Buffett put the fixed fees of the two layers at about 2.5% of assets a year ([2017 letter](https://www.berkshirehathaway.com/letters/2017ltr.pdf)).

### What is left for a shorter-term trader?

Nothing in his method applies to minutes and hours. One idea does: Munger reported that Buffett told students to imagine a ticket with room for only 20 investments in a lifetime ([Munger, 1994](https://fs.blog/great-talks/a-lesson-on-worldly-wisdom/)). A fixed number of trades a day is the same idea on a small scale. The separate books carry over as well: tag each trade with one setup type and report each type alone.

Buying more as the price falls does not carry over. He had an estimate of value that did not depend on price. In a momentum strategy the price is the evidence, and a falling price is evidence against the trade.

### Who votes his shares now, and what does Berkshire own?

On 21 December 2026 his three children reported that they now control his shares together, as executors: 182,140 Class A shares with 29.6% of the votes ([SEC filing](https://www.sec.gov/Archives/edgar/data/1067983/000119312526505717/xslSCHEDULE_13D_X02/primary_doc.xml)). The shares go to a family foundation, to be given away by the end of 2034. The will leaves his wife $100m and nothing to his successor ([AP, 14 Dec 2026](https://www.alaskasnewssource.com/2026/12/14/billionaire-warren-buffetts-will-sets-aside-money-all-longtime-employees-his-hq/)).

The share price barely moved on the news of his death. The portfolio is moving. Buffett had sold all of Berkshire's airline shares in 2020, and in his letter for 2007 airlines were his example of the worst sort of business. Between 16 and 18 December 2026 Berkshire bought another 3.8m shares of Delta Air Lines. It now owns 69.6m, more than a tenth of the company ([SEC filing](https://www.sec.gov/Archives/edgar/data/1067983/000119312526503585/xslF345X06/ownership.xml)).

> [!more] The portfolio and the cash he left behind, September 2026
> Berkshire's US-listed shares were worth $304.2bn at 30 September 2026. Five names made up 72% of the filing: Apple $75.9bn, American Express $46.1bn, Alphabet $36.4bn, Coca-Cola $34.4bn and Bank of America $24.8bn. Then came Chevron $17.2bn, Occidental Petroleum $14.7bn, Moody's $11.2bn and Chubb $11.1bn ([Form 13F](https://www.sec.gov/Archives/edgar/data/1067983/000119312526463399/xslForm13F_X02/60471.xml)). Alphabet is the parent of Google, the company he said he had missed. The filing does not say who made the purchase.
>
> Apple had been 6% of the stock portfolio at the end of 2016 and 49% at the end of 2023. It was 23% in September 2026.
>
> Cash and Treasury bills were $125bn at the end of 2019, $163bn in 2023, $318bn in 2024, $369bn in 2025 and $352bn in September 2026, about 27% of all assets ([third-quarter report](https://www.berkshirehathaway.com/qtrly/3rdqtr26.pdf)). In nine months of 2026 Abel spent $9.4bn on the chemicals maker OxyChem, $6.8bn on the homebuilder Taylor Morrison and $14.4bn on Berkshire's own shares.

> [!more] His life in twelve dates
> - **1930:** born in Omaha, Nebraska.
> - **1951:** studies under Benjamin Graham at Columbia; puts 65% of his $9,800 into the insurer GEICO.
> - **1956:** starts his first partnerships, after two years at Graham's firm.
> - **1959:** meets Charlie Munger, his partner in every sense for the next 64 years.
> - **1965:** takes control of Berkshire Hathaway.
> - **1967:** buys National Indemnity, and with it $19.4m of other people's money to invest.
> - **1969:** closes the partnership. There were too few bargains left for $100m.
> - **1972 and 1988:** buys See's Candies, then Coca-Cola shares.
> - **1991:** runs the bank Salomon for some months after a Treasury-auction scandal.
> - **2008:** puts $8bn into preferred shares of Goldman Sachs and General Electric in the crisis.
> - **2026:** hands the chief executive's job to Greg Abel on 1 January, as announced in May 2025, and the chairman's seat to his son Howard on 18 September.
> - **1 December 2026:** dies at 96.
>
> Sources: Berkshire's [letters](https://www.berkshirehathaway.com/letters/letters.html) and [news releases](https://www.berkshirehathaway.com/news/2026news.html).

### Where does all this come from?

Mostly from his own letters, Berkshire's reports and filings, and market prices.

> [!more] Seven questions asked of every name in this series
> | Question | What the record shows |
> |---|---|
> | Sizing | Large at the start when certain, 40% and more in one name. Adds as prices fall |
> | After losses | No rule. Size follows the opportunity |
> | Keeping gains | No targets and no trailing exits. Sells on price against value, on a broken reason, or for tax |
> | Market filter | Denies timing. In practice cash rises when bargains are scarce: 1969, 1999, 2024 to 2026 |
> | Separate books | Yes in the partnership. The famous exception is Berkshire itself |
> | Records | A public letter every year, with mistakes named |
> | Preparation against execution | Hours of reading a day, a handful of decisions a year. In 1990 he traded one of his six large holdings |
>
> Compare [Ray Dalio](/research/ray-dalio), who wrote his rules into computers and spread the risk, and [Peter Lynch](/research/peter-lynch), who owned more than a thousand shares at once. The [value investing primer](/research/value-investing-primer) explains the terms.

> [!more] Sources, and what was not opened
> **Primary:** Berkshire Hathaway [letters](https://www.berkshirehathaway.com/letters/letters.html), [reports](https://www.berkshirehathaway.com/reports.html) and [releases](https://www.berkshirehathaway.com/news/2026news.html); the [partnership letters](https://www.chudov.com/tmp/BuffettPartnershipLetters.pdf) (a compilation); filings on [SEC EDGAR](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001067983&type=13F-HR), among them those of the estate and on Delta, December 2026; the [transcript](https://buffett.cnbc.com/video/2000/04/29/morning-session---2000-berkshire-hathaway-annual-meeting.html) of the annual meeting of April 2000 (CNBC).
>
> **Data:** the yearly table in the 2025 letter; month-end prices from Yahoo Finance; Treasury yields from FRED; Shiller's monthly S&P 500 series.
>
> **Not opened:** Roger Lowenstein's *Buffett* (1995), Alice Schroeder's *The Snowball* (2008) and the New York Times article of October 2008. The will was read through press reports, not in the court file.

This is a study of how one person invested. It is not advice.
