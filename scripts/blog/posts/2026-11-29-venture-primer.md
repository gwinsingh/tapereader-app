---
title: "Venture capital and angel investing: a primer on the power law, paper gains and what an individual can reach"
date: 2026-11-29
order: 25
tags: [research, primer, investor-styles, venture-capital]
series: investor-styles
short: Venture capital primer
summary: In venture capital about two thirds of investments lose money and a few percent pay for all the rest, the average fund has roughly matched public share indexes after fees, and most of what an individual can actually reach (angel deals, crowdfunding, SPACs, recent IPOs) has done worse than that.
vault: Studies/30 Investor Styles/10 Primers/Venture Capital — Primer
---

Venture capital is money invested in young private companies in exchange for shares. Most of those investments lose money. A few grow a hundredfold, and those few produce nearly all the profit. Investors such as [Peter Thiel](/research/peter-thiel) and [Marc Andreessen](/research/marc-andreessen) built their records on a handful of such companies. The one thing worth taking from the style: results are set by the size of the few winners, not by how often an investor is right, and almost every published venture record is a mix of cash received and unsold holdings valued by their owner.

This primer is the background for the venture, angel and television investors in the series. It is a study, not advice.

## How a venture fund works

### Partners, commitments and capital calls

A venture fund is a **limited partnership**, the same legal form as the hedge fund in the [hedge fund primer](/research/hedge-fund-equity-primer). The **general partner (GP)** is the venture firm, which picks the companies. The **limited partners (LPs)** are the investors: pension funds, university endowments, foundations and wealthy families.

Three things differ from a hedge fund:

- **The money is promised, not paid.** An LP signs a **commitment**, say $10 million. The GP then asks for it in pieces as it finds companies. Each request is a **capital call**. Most of the money is called during a five-year **investment period**.
- **The fund has a fixed life.** The standard is ten years, and many funds run longer. The Kauffman Foundation, a large US charity, held 23 venture funds that were more than ten years old in 2012 ([Kauffman Foundation, May 2012](https://www.kauffman.org/wp-content/uploads/2012/05/we_have_met_the_enemy_venture_capital_report_kauffman_foundation.pdf)).
- **There is no way out.** An LP cannot redeem. Cash comes back only when a company is sold or lists on a stock exchange. Such an event is an **exit**, and the payment to LPs is a **distribution**.

The same report lists the terms that had been standard for more than twenty years: a ten-year fund, a five-year investment period, a 2% yearly fee on committed capital, an 80/20 split of profits, a 1% contribution by the GP, and a new fund raised every 24 to 36 months.

### Fees: "2 and 20"

- The **management fee** is 2% a year of the money committed, not of the money invested. It usually steps down after the investment period.
- **Carried interest** ("carry") is the GP's 20% share of the fund's profit.

A study of 93 venture funds raised from 1993 to 2006 found that 90% charged 2% or more and 95% took 20% carry (Metrick and Yasuda, cited in the Kauffman report).

**A worked example.** A fund has $100 million of commitments. The fee is 2% a year for five years and 1% a year for the next five: $15 million in all. That leaves $85 million to invest. Carry is 20% of whatever comes back above the $100 million the LPs paid in.

```figure
{
 "kind": "stack",
 "title": "Where the money goes in a $100 million venture fund",
 "sub": "Millions of dollars over the fund's life, by how well the $85 million actually invested performs",
 "unit": "$m",
 "bars": [
  {"name": "Investments return 1.5x", "parts": [["LPs receive", 122], ["Carried interest", 5.5], ["Management fees", 15]]},
  {"name": "Investments return 2x", "parts": [["LPs receive", 156], ["Carried interest", 14], ["Management fees", 15]]},
  {"name": "Investments return 3x", "parts": [["LPs receive", 224], ["Carried interest", 31], ["Management fees", 15]]},
  {"name": "Investments return 5x", "parts": [["LPs receive", 360], ["Carried interest", 65], ["Management fees", 15]]}
 ],
 "note": "Calculated here. The LPs paid in $100 million in every case. A 3x result on the investments is 2.24x for the LPs: the managers received $46 million, 27% of the gross profit of $170 million. The investments must return 1.18x before the LPs have their own money back. A 2.24x result spread over ten years is 8.4% a year."
}
```

The fee does not depend on results. In the same study the median venture fund earned $14.61 in fees for every $100 it managed and $8.20 in carry, so nearly two thirds of the managers' income was fixed (Kauffman report, citing Metrick and Yasuda).

### Stages

A company raises money in **rounds**. Each round sells new shares at a higher price if things are going well.

| Stage | What the company usually has | Median round, 2026 | Median value before the round | Share sold (implied) |
|---|---|---|---|---|
| Pre-seed | Founders and an idea | Under $1m to $2.5m | $10m to $15m (SAFE cap, see below) | — |
| Seed | A first product | $3.0m | $18.3m | 14% |
| Series A | Early customers | $17.4m | $60.3m | 22% |
| Series B | Growing sales | $39.5m | $187.0m | 17% |
| Series C | A scaled business | $77.0m | $500.0m | 13% |
| Series D and later (late stage, growth) | Large revenue, often losses | $150.0m | $1,723.7m | 8% |

Seed to Series D: US medians for the first nine months of 2026, read from the charts in the [PitchBook-NVCA Venture Monitor, Q3 2026](https://nvca.org/wp-content/uploads/2026/10/Q3-2026-PitchBook-NVCA-Venture-Monitor.pdf). The figures are read from the labels on two charts. The seed valuation is the least certain: the chart labels $16.0 million and $18.3 million for 2025 and 2026, and the order is taken from where the labels sit. The last column is the round divided by the round plus the valuation (calculated here; the two medians do not come from the same deals, so it is rough). The pre-seed row is for 2025, from [Carta's pre-seed review](https://carta.com/data/state-of-pre-seed-2025/): the median SAFE cap was about $10 million for rounds of $250,000 to $1 million and about $15 million for rounds up to $2.5 million.

Funds differ as much as rounds. The median US venture fund closed in the first nine months of 2026 held $10 million and the average $165.4 million. Funds of $500 million or more were 6% of the funds and took 78.1% of the money (same Venture Monitor). A $10 million fund that spreads its money over 25 companies puts about $340,000 into each after fees (calculated here). Andreessen Horowitz closed $23.8 billion of funds in the first nine months of 2026, more than a fifth of all US venture money raised (same report). The [Andreessen profile](/research/marc-andreessen) covers what that scale changes.

## Valuation mechanics

### Pre-money and post-money

**Pre-money valuation** is what the company is agreed to be worth just before a round. **Post-money valuation** is that figure plus the new cash.

An investor puts $3 million into a company at $12 million pre-money. Post-money is $15 million. The investor owns 3 ÷ 15 = 20%. Nobody paid $15 million for the company. One buyer paid $3 million for a fifth of it, and the headline figure is that price applied to every share.

### Dilution

Every later round creates new shares, so each existing holder owns a smaller part of a larger company. That is **dilution**. Rounds usually also enlarge the **option pool** (shares set aside for employees), which dilutes further.

Take a seed fund that buys 10% of a company for $1.5 million at $15 million post-money. The company then sells 25% in new shares at Series A (investors plus option pool), 20% at B, 15% at C, 10% at D and 12% at its **initial public offering** (IPO, the first sale of shares to the public).

```figure
{
 "kind": "bar",
 "title": "What a 10% seed stake becomes by the IPO",
 "sub": "Percent of the company owned after each round, if the seed investor never buys again",
 "unit": "%",
 "dp": 1,
 "x": ["Seed", "Series A", "Series B", "Series C", "Series D", "IPO"],
 "series": [
  {"name": "Stake", "values": [10, 7.5, 6.0, 5.1, 4.6, 4.0]}
 ],
 "labels": "all",
 "note": "An invented company, calculated here. Post-money valuations: $15m, $75m, $250m, $667m, $1,875m and $4,000m at the IPO. The stake shrinks by 60% and its value grows from $1.5m to $161.6m, 108 times the cheque. Dilution is harmless when the price per share keeps rising. It is the price of the growth."
}
```

A **pro rata right** lets an early investor buy its share of each later round to slow the shrinking. In the example, a tenth of rounds A to D costs $1.5m + $4m + $8m + $15m = $28.5 million, 19 times the first cheque (calculated here). This is why funds hold back part of their money as **reserves** for follow-on rounds. An angel with no reserves is diluted every time.

Carta, a firm that keeps share registers for startups, put the median share of a company sold in one round in the first quarter of 2026 at about 19% at seed, 18% at Series A, 13% at Series B, 9.5% at Series C and 4.9% at Series D ([Carta, 29 May 2026](https://carta.com/data/state-of-private-markets-q1-2026-full-report/)). A company that raises all five rounds on those terms has sold about half of itself, 50% (calculated here).

### Preferred shares and liquidation preferences

Founders and employees hold **common shares**. Venture investors buy **preferred shares**, which carry extra rights. The most important is the **liquidation preference**: in a sale, preferred holders get their money back before common holders get anything. The usual form is "1x non-participating": the investor takes the greater of its money back or its percentage of the sale price (the terms are set out in the Gornall and Strebulaev paper cited below).

An example. Series A investors put in $10 million for 25%. Series B investors later put in $40 million for 20%, at a $200 million post-money valuation. After both rounds, A owns 20%, B owns 20%, and founders and employees own 60%. An employee holds 1% of the company. At the headline valuation that is $2 million.

```figure
{
 "kind": "stack",
 "title": "Who gets what when the company is sold",
 "sub": "Millions of dollars, by sale price. The last round valued the company at $200 million.",
 "unit": "$m",
 "bars": [
  {"name": "Sold for $50m", "parts": [["Series B investors", 40], ["Series A investors", 10], ["Founders and employees", 0]]},
  {"name": "Sold for $60m", "parts": [["Series B investors", 40], ["Series A investors", 10], ["Founders and employees", 10]]},
  {"name": "Sold for $100m", "parts": [["Series B investors", 40], ["Series A investors", 15], ["Founders and employees", 45]]},
  {"name": "Sold for $200m", "parts": [["Series B investors", 40], ["Series A investors", 40], ["Founders and employees", 120]]},
  {"name": "Sold for $400m", "parts": [["Series B investors", 80], ["Series A investors", 80], ["Founders and employees", 240]]}
 ],
 "note": "An invented company, calculated here with 1x non-participating preferences and Series B paid first. The employee's 1% is worth $2m in a $200m sale, $750,000 at $100m, $167,000 at $60m and nothing at $50m. In the $60m sale the common shareholders own 60% of the company and receive 17% of the price."
}
```

Harsher terms exist. **Participating preferred** takes its money back and then also shares in the rest. Such terms were uncommon in early 2026: participation appeared in 5.4% of new priced rounds on Carta in the first quarter, and a preference above 1x in 2.7%, both at or near the lowest rates in several years (Carta, 29 May 2026).

Researchers at the University of British Columbia and Stanford priced these terms for 135 US **unicorns** (private companies valued at $1 billion or more). The reported valuations were on average about 50% above fair value, and the common shares were about 58% overvalued, because the headline treats every share as if it had the rights of the newest preferred shares. After the adjustment, 65 of the 135 were no longer worth $1 billion ([Gornall and Strebulaev, 2017](https://www.nber.org/papers/w23895)).

### Down rounds

A **down round** is a round priced below the one before. It signals trouble, it dilutes more, and it usually triggers **anti-dilution** clauses that give earlier preferred holders extra shares at the expense of common holders. On Carta, 23% of new rounds in the first quarter of 2024 were down rounds, the highest rate in more than five years ([Carta, Q1 2024](https://carta.com/data/state-of-private-markets-q1-2024/)). Through most of 2023 and 2024 the rate held between 18% and 22%. By the first quarter of 2026 it had fallen to 11.4%, back in the 10% to 14% range of 2019 and 2020 (Carta, 29 May 2026).

> [!define] SAFEs and convertible notes
> - A **SAFE** (simple agreement for future equity) is a contract, not a share and not a loan. The investor pays now and receives preferred shares at the next priced round, at a price limited by a **valuation cap**. It has no interest and no repayment date ([Y Combinator](https://www.ycombinator.com/documents)).
> - A **convertible note** is a loan that turns into shares at the next round. It carries interest and a maturity date, so in principle it can fall due (same Y Combinator page).

> [!take] What to take from it
> - A valuation is the price of the newest, best-protected shares multiplied by all shares. It is not what the common shares would fetch.
> - An early stake shrinks by about half or more on the way to an IPO unless the holder keeps buying.

## The power law

### What the data show

Correlation Ventures, a US venture firm, studied the outcomes of more than 21,000 financings of US venture-backed companies from 2004 to 2013.

```figure
{
 "kind": "bar",
 "title": "Outcomes of US venture financings, 2004–2013",
 "sub": "Percent of more than 21,000 financings, by the multiple of the money invested that came back",
 "unit": "%",
 "x": ["Less than 1x", "1x to 5x", "5x to 10x", "10x or more"],
 "xName": "Money returned",
 "series": [
  {"name": "Share of financings", "values": [65, 25, 6, 4]}
 ],
 "labels": "all",
 "note": "About 65% of financings returned less than was invested and about 4% returned ten times or more. Rounded figures from a summary of the firm's data, which gives 65%, 10% for five times or more, and 4%; the two middle bars follow from those. The firm's own update in 2019 found almost the same split for companies that exited in the ten years before it.",
 "source": "Correlation Ventures data as reported by Seth Levine, 12 August 2014",
 "sourceUrl": "https://sethlevine.com/archives/2014/08/venture-outcomes-are-even-more-skewed-than-you-think.html"
}
```

The firm repeated the count in 2019 for companies that had exited in the ten years before. Almost two thirds of financings still lost money. Counted by dollars instead of by financings, about half of the money (51%) was in rounds that lost, and less than 4% of it was in rounds that returned 10x or more ([Correlation Ventures, 11 Sep 2019, archived copy](https://web.archive.org/web/20240125071128/https://medium.com/correlation-ventures/venture-capital-no-were-not-normal-32a26edea7c7); [Seth Levine, 20 Sep 2019](https://sethlevine.com/archives/2019/09/the-markets-are-great-but-venture-outcomes-havent-changed-much.html)).

Horsley Bridge, which invests in venture funds, shared figures on just over 7,000 investments made by those funds from 1985 to 2014. About half returned less than their cost. The 6% of deals that returned at least 10x produced about 60% of all returns ([Benedict Evans, 2016](https://www.ben-evans.com/benedictevans/2016/4/28/winning-and-losing)). The best funds did not lose less often. They lost money more often, and their winners were larger: about 20x on average in good funds and almost 70x in great funds ([Chris Dixon, Andreessen Horowitz, 8 Jun 2015](https://a16z.com/performance-data-and-the-babe-ruth-effect-in-venture-capital/)).

> [!define] Power law
> A distribution in which a few cases are enormously larger than the typical one, so the average is far above the median. City sizes and book sales follow it. In such a distribution the average result is produced by cases that most samples do not contain.

### What follows from it

**An illustration.** Take 100 investments of $1 each, split as in the chart. Assume the losers return $0.30 on average, the 1x–5x group $2.50, the 5x–10x group $7 and the top four $25 each. The $100 becomes $224. The top four deals supply $100 of it. Without them the other 96 return $124. The averages inside each group are assumptions made here; the proportions are the point.

Three consequences:

- **Many bets.** A small portfolio will often hold no winner at all.
- **Reserves.** Once a winner is visible, the fund wants to buy more of it, which needs money held back.
- **A missed winner costs more than a loser.** A failed deal costs 1x. A 25x winner that was turned down costs 25x. Venture investors therefore accept a high failure rate to avoid missing the outlier, the reverse of a lender's habit.

```figure
{
 "kind": "bar",
 "title": "Chance of holding no 10x winner",
 "sub": "Percent, by the number of investments, if each has a 4% chance of returning ten times or more",
 "unit": "%",
 "x": ["5", "10", "20", "30", "50", "100"],
 "xName": "Number of investments",
 "series": [
  {"name": "Chance of no 10x deal", "values": [81.5, 66.5, 44.2, 29.4, 13.0, 1.7]}
 ],
 "labels": "all",
 "note": "Calculated here as 0.96 to the power of the number of deals. It assumes deals are picked at random and are independent. An angel with ten investments has a two-in-three chance of owning none of the deals that make the returns."
}
```

AngelList, a platform for startup investing, found the same in its own data. Across 1,808 early-stage investments, a portfolio holding every deal would have beaten 74% of hypothetical managers who each picked ten of the same deals at random, with fees counted on both sides. The ten-company portfolios usually missed the outlier ([AngelList, 17 Jun 2020](https://www.angellist.com/blog/what-angellist-data-says-about-power-law-returns-in-venture-capital)). Public shares show a milder version of the pattern: see the study of lifetime share returns in the [hedge fund primer](/research/hedge-fund-equity-primer).

## How returns are measured, and why they are hard to check

### Four measures

| Measure | What it is | Weakness |
|---|---|---|
| **IRR** (internal rate of return) | The yearly rate that makes the fund's cash flows, in and out, net to zero | Sensitive to timing; early in a fund's life it rests on valuations, not cash |
| **TVPI** (total value to paid-in) | Cash returned plus the stated value of what is still held, divided by cash paid in | Includes unsold holdings at the manager's valuation |
| **DPI** (distributions to paid-in) | Cash returned divided by cash paid in | Says nothing until late in the fund's life |
| **PME** (public market equivalent) | The fund's result divided by what the same cash flows would have made in a share index. Above 1.0 beats the index | Depends on the index chosen |

TVPI is the "paper" number. DPI is the cash number. A multiple also needs a time: 3x in five years is 24.6% a year, and 3x in fifteen years is 7.6% a year (calculated here).

### The J-curve

Early in a fund's life the stated return is usually negative. Fees are charged from day one, and failures show up before successes: in a study of angel exits, losing investments ended after three years on average and the biggest winners took six ([Wiltbank and Boeker, 2007](https://www.angelcapitalassociation.org/data/Documents/Resources/AngelGroupResarch/1d%20-%20Resources%20-%20Research/6%20RSCH_-_ACEF_-_Returns_to_Angel_Investor_in_Groups.pdf)). The dip and recovery is called the **J-curve**.

```figure
{
 "kind": "line",
 "title": "One investor's $10 million commitment over twelve years",
 "sub": "Millions of dollars, cumulative: cash paid in, cash received, and cash received plus the stated value of what is still held",
 "unit": "$m",
 "x": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
 "xName": "Year of the fund",
 "series": [
  {"name": "Paid in", "values": [2.5, 5, 7, 8.5, 9.5, 10, 10, 10, 10, 10, 10, 10], "dash": true},
  {"name": "Cash received", "values": [0, 0, 0, 0.5, 1.5, 3.5, 7.5, 12.5, 16.5, 19.5, 21, 22]},
  {"name": "Cash received plus remaining value", "values": [2.1, 4.3, 6.6, 9.5, 13, 17, 20, 22, 22.1, 22.2, 22, 22]}
 ],
 "note": "An invented fund, calculated here. It ends at 2.2x. In year 3 its total value is below the cash paid in (TVPI 0.94) and its IRR is −5.4%. In year 6 TVPI is 1.70 and IRR 17.5%, yet only 35 cents per dollar has come back in cash (DPI 0.35). The investor has its own money back only in year 8. Until then the stated return rests mainly on valuations."
}
```

The Kauffman Foundation found the opposite shape in many of its funds after 1997: the typical fund reported its best IRR and multiple early, while it was still investing, and the firm raised its next fund around month 27, on the strength of those early valuations (Kauffman report).

### Vintage years and marks

A fund's **vintage year** is the year it started investing. Funds are compared only with others of the same vintage, because a 1996 fund and a 1999 fund met different markets.

A **mark** is the value a manager assigns to a holding that has not been sold, usually the price of the company's latest round. Marks can be stale and generous. Forge, a marketplace for private shares, reported that shares of companies that last raised money in 2021 were changing hands at a median 59% below that round's price in 2026, and those that last raised in 2023 at 45% below. Two companies once valued at $17.5 billion and $11.7 billion, Miro and Airtable, were bought or agreed to be bought for $1.4 billion and $1.3 billion ([Venture Monitor, Q3 2026](https://nvca.org/wp-content/uploads/2026/10/Q3-2026-PitchBook-NVCA-Venture-Monitor.pdf)).

### What a public record looks like

Some US public pension funds and public universities publish fund-by-fund results. These tables are the best free source on real funds. Five rows:

| Fund (first year) | Paid in | Cash back | Total value | Net IRR | TVPI | DPI |
|---|---|---|---|---|---|---|
| Insight Venture Partners IX (2015) | $105.7m | $287.8m | $419.3m | 22.6% | 4.0x | 2.72 |
| Khosla Ventures IV (2011) | $58.9m | $186.8m | $239.6m | 22.0% | 4.07x | 3.17 |
| TCV XI (2021) | $257.5m | $21.1m | $277.8m | 2.2% | 1.1x | 0.08 |
| Lightspeed XIV-A (2022) | $40.3m | $0 | $105.4m | 40.7% | 2.6x | 0 |
| Thrive Capital IX Growth (2024) | $288.6m | $0 | $550.0m | 106.7% | 1.9x | 0 |

Sources: [CalPERS, as of 31 Mar 2026](https://www.calpers.ca.gov/investments/about-investment-office/investment-organization/pep-fund-performance-print) (the California public employees' pension fund); the Khosla row is from the [University of California Regents, as of 30 Jun 2025](https://www.ucop.edu/investment-office/_files/updates/pe_irr_06-30-21.pdf). DPI calculated here.

The two youngest funds show the highest IRRs and have returned no cash. CalPERS itself notes that figures for funds started in 2021 or later are not meaningful yet.

### Why most claimed multiples cannot be checked

A venture firm reports to its LPs in private. An individual angel reports to no one. When a person says "I returned 20x", the figure may be gross of fees, may count only the winners, and may value unsold shares at the last round's price. No regulator collects it and no auditor has signed it.

```figure
{
 "kind": "compare",
 "title": "A grading guide for venture records",
 "cols": [
  {
   "title": "Checkable",
   "tag": "Grade A or B",
   "items": [
    "Fund results in a public pension or university report: cash in, cash out, net IRR",
    "A stake listed in a company's IPO prospectus, with the share count",
    "Fund documents quoted by several reliable outlets, with DPI stated",
    "Sales of shares after an IPO shown in regulatory filings"
   ]
  },
  {
   "title": "Partly checkable",
   "tag": "Grade C",
   "items": [
    "A firm's own statement of net IRR or TVPI for a named fund",
    "A single press report citing unnamed investors",
    "A list of well-known companies backed, without amounts or dates",
    "A multiple on a fund that is less than six years old"
   ]
  },
  {
   "title": "Not checkable",
   "tag": "Grade D",
   "items": [
    "An individual's multiple on personal angel investments",
    "A claim of being an \"early investor\" with no stake disclosed",
    "Net worth estimates built on private valuations",
    "Returns quoted gross of fees, or for selected deals only"
   ]
  }
 ],
 "note": "The grades are those of the series' method post. A record can be real and still ungraded: the grade measures what an outsider can verify."
}
```

The [method post](/research/investor-styles-method) explains the grades.

## Venture against public shares

### The index

Cambridge Associates, an investment consultant, pools the financial statements of about 2,800 US venture funds into one index, after fees and carry. It compares the result with what the same cash flows would have earned in a share index.

```figure
{
 "kind": "bar",
 "title": "US venture capital against public share indexes",
 "sub": "Percent a year to 31 December 2025. Venture funds after all fees; the indexes as public market equivalents with the same cash flows.",
 "unit": "%",
 "dp": 1,
 "x": ["5 years", "10 years", "15 years", "20 years", "25 years"],
 "series": [
  {"name": "US venture capital index", "values": [10.2, 14.9, 15.5, 12.9, 8.1]},
  {"name": "S&P 500", "values": [14.8, 15.0, 14.2, 11.3, 9.9]},
  {"name": "Nasdaq Composite", "values": [14.0, 17.8, 16.7, 13.7, 11.7]}
 ],
 "note": "Venture trailed the S&P 500 (500 large US companies) over 5 and 25 years, matched it over 10, and led by 1.3 and 1.6 points a year over 15 and 20. It trailed the Nasdaq Composite, an index heavy in technology shares, over every period shown. The 25-year period starts at the end of 2000, just after the dot-com bubble peaked. At the end of 2025 only about 6% of the venture index's value was in listed companies; the rest was managers' marks.",
 "source": "Cambridge Associates, US PE/VC Benchmark Commentary, calendar year 2025 (July 2026)",
 "sourceUrl": "https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2026/07/2026-07-US-PE-VC-Benchmark-Commentary-CY2025-Data.pdf"
}
```

Six months later the picture had moved with the valuations of artificial intelligence (AI) companies. For the year to 30 June 2026 the index returned 38.2%, and over ten years 17.6% a year against 19.8% for the Nasdaq equivalent ([Cambridge Associates, Q2 2026](https://www.cambridgeassociates.com/wp-content/uploads/2026/11/WEB-2026-Q2-USVC-Benchmark-Book.pdf)). Most of that gain is in valuations, not cash: see the distribution figures below.

The index is also not something anyone can buy. It weights funds by size, so the largest funds count most, and no investor holds all 2,800.

### One investor's twenty years

In 2012 the Kauffman Foundation published the results of its own investments in nearly 100 venture funds over twenty years.

```figure
{
 "kind": "tiles",
 "title": "The Kauffman Foundation's venture funds, 1989–2011",
 "tiles": [
  ["20 of 100", "beat the public market by more than 3 points a year", "Half of those started before 1995"],
  ["62 of 100", "did not beat the public market", "After fees and carry"],
  ["4 of 30", "funds above $400 million beat a small-company index", "Size worked against returns"],
  ["1.31x", "average multiple after fees", "99 funds; about 2.7% a year if spread over ten years"]
 ],
 "note": "The public-market comparison used the Russell 2000 index of small US companies. The yearly rate in the last tile is calculated here.",
 "source": "Kauffman Foundation, We Have Met the Enemy... and He Is Us, May 2012",
 "sourceUrl": "https://www.kauffman.org/wp-content/uploads/2012/05/we_have_met_the_enemy_venture_capital_report_kauffman_foundation.pdf"
}
```

### The academic record

- **The average fund is close to the index.** An early study of fund-by-fund data found average returns after fees roughly equal to the S&P 500, with very large differences between funds ([Kaplan and Schoar, 2005](https://www.nber.org/papers/w9807)).
- **The 1990s were the exception.** With better data from investors' own books, venture funds started from 1987 to 1998 beat the S&P 500, some by a wide margin. Funds started from 1999 to 2008 mostly did not ([Harris, Jenkinson and Kaplan, 2014](https://www.nber.org/papers/w17874)).
- **The spread between funds is wide.** Among 1,329 US venture funds started from 1984 to 2014, sorted into four quarters by result, the average multiples after fees were 4.53x, 2.00x, 1.31x and 0.70x, and the average PMEs were 2.60, 1.17, 0.76 and 0.41. The top quarter made more than twice what the second quarter made, and the lower half trailed the S&P 500 ([Harris, Jenkinson, Kaplan and Stucke, 2020](https://www.nber.org/papers/w28109)).
- **Winners repeat, more than in other kinds of fund.** A firm whose previous fund was in the top quarter saw its next fund in the top quarter 45% of the time and above the median 69% of the time. Judged only by what was known when the next fund was raised, the effect is weaker but still there (same paper).

The usual explanation: the best founders want the best-known firms on their share register, so those firms see the best deals first. It also means the top funds are full. They take money from long-standing LPs and turn others away. An investor new to venture is offered the funds that still have room.

### The 2021 boom, the reset and the AI wave

```figure
{
 "kind": "bar",
 "title": "US venture investment by year, and the part going to AI companies",
 "sub": "Billions of dollars invested in venture rounds. 2026 is the first nine months only.",
 "unit": "$bn",
 "x": ["2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
 "xName": "Year",
 "series": [
  {"name": "All venture deals", "values": [83.8, 93.9, 150.6, 156.2, 177.2, 357.9, 236.7, 166.0, 215.3, 319.7, 515.8]},
  {"name": "AI companies", "values": [12.8, 16.7, 30.9, 40.1, 52.1, 126.2, 88.3, 72.8, 118.3, 214.1, 426.7]}
 ],
 "note": "Investment fell 54% from 2021 to 2023. AI's share rose from 35% in 2021 to 44% in 2023, 55% in 2024, 67% in 2025 and 82.7% in the first nine months of 2026 (shares calculated here; the last is stated in the report). In 2026 a record 68% of the dollars went into the ten largest deals.",
 "source": "PitchBook-NVCA Venture Monitor, Q3 2026",
 "sourceUrl": "https://nvca.org/wp-content/uploads/2026/10/Q3-2026-PitchBook-NVCA-Venture-Monitor.pdf"
}
```

The cycle in four steps, all from the same Venture Monitor unless noted:

- **Boom.** In 2021, with interest rates near zero, $357.9 billion went into US startups and exits were worth $895.9 billion. There were 311 ordinary IPOs that year ([Jay Ritter, University of Florida](https://site.warrington.ufl.edu/ritter/files/IPOs-SPACs.pdf)).
- **Reset.** Rates rose in 2022. IPOs fell to 38 in 2022 and 54 in 2023 (Ritter). Exit value fell 87% from 2021 to 2023, to $117.0 billion. The share of down rounds rose to about one in five (Carta, above). Money raised by venture funds fell from $224.8 billion in 2022 to $78.3 billion in 2025.
- **AI wave.** Investment recovered on one theme. The first nine months of 2026 brought $515.8 billion, 44% more than all of 2021.
- **Paper against cash.** Exit value for the first nine months of 2026 is a record $2,291 billion, but one listing, SpaceX at a value of about $1.7 trillion in the second quarter, accounts for most of it. Exit value counts the whole company at its listing or sale price, not the cash paid to funds. Only 18 companies listed in the third quarter. There are 992 unicorns with a combined stated value of $5.7 trillion. In 2025 venture funds called $61 billion from their investors and returned $42 billion, and since 2021 they have called 1.6 times what they have paid out (Cambridge Associates, calendar year 2025).

> [!warn] Limits
> Every return figure in this section rests partly on marks. Funds started from 1999 to 2002, at the last peak, stood at 0.90 or less of what the S&P 500 would have paid, in data to 2011 (Harris, Jenkinson and Kaplan). The funds started from 2021 to 2024 have not yet been tested by exits.

## Angel investing by individuals

An **angel** invests personal money in a startup, usually before any venture fund. The Center for Venture Research at the University of New Hampshire estimated 363,460 active US angels investing $29.1 billion in 69,060 companies in 2021 ([Center for Venture Research, 2021 report](https://paulcollege.unh.edu/sites/default/files/resource/files/fy_2021_analysis_report_final.pdf)).

### The one large study

```figure
{
 "kind": "tiles",
 "title": "Returns to angel investors in groups, United States",
 "sub": "539 angels from 86 angel groups reporting 1,137 exits, most of them between 2004 and 2007",
 "tiles": [
  ["2.6x", "average return per exit", "In 3.5 years on average; about 27% a year"],
  ["52%", "of exits returned less than the money invested", "Losses arrived fastest: about 3 years"],
  ["7%", "of exits returned more than 10x", "They produced 75% of all dollars returned"],
  ["39%", "of the angels lost money overall", "The top tenth earned half of all returns"],
  ["13%", "of group members answered the survey", "Self-reported; exits only"],
  ["20 hours", "median time spent checking a deal", "Under 20 hours: 1.1x. Over 40 hours: 7.1x"]
 ],
 "source": "Wiltbank and Boeker, Returns to Angel Investors in Groups, November 2007",
 "sourceUrl": "https://www.angelcapitalassociation.org/data/Documents/Resources/AngelGroupResarch/1d%20-%20Resources%20-%20Research/6%20RSCH_-_ACEF_-_Returns_to_Angel_Investor_in_Groups.pdf"
}
```

The study's limits are large. The angels reported their own results. Of 276 angel groups contacted, 86 took part, and 87% of their members did not answer. A survey of this kind may over-represent those with good results; the authors compared groups with high and low response rates and found no significant difference. Only members of organised angel groups were asked. Only exits were counted, so investments still held, many of them probably failing slowly, are left out. Three quarters of the dollars returned came from 7% of the exits. Confidence: C.

### Who may invest, and how

- **Accredited investors.** Most private offerings in the United States are open only to accredited investors: net worth above $1 million without the home, or income above $200,000 ($300,000 with a spouse or partner) in each of the last two years, or certain securities licences ([SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors)). The thresholds have never been adjusted for inflation. About 1.8% of households qualified in 1983 and more than 18% in 2022 ([SEC staff review, 14 Dec 2023](https://www.sec.gov/files/review-definition-accredited-investor-2023.pdf)).
- **Syndicates.** A lead investor finds a deal and other investors join through a one-deal vehicle, paying the lead a carry. On AngelList the median such vehicle started below 1x because of fees, took about three years to get back to 1x and stayed near it. The 75th percentile reached about 2x after four years. Positive returns came from the top tenth ([AngelList, 24 Apr 2023](https://www.angellist.com/blog/what-happens-to-the-typical-angellist-spv-investment)).
- **Equity crowdfunding.** Under Regulation Crowdfunding a company may raise up to $5 million a year from the general public through a registered online portal ([SEC](https://www.sec.gov/resources-small-businesses/exempt-offerings/regulation-crowdfunding)). A person who is not accredited, with income or net worth under $124,000, may put in the greater of $2,500 or 5% of the larger figure per year; above that, 10%, up to $124,000 ([rule 227.100](https://www.law.cornell.edu/cfr/text/17/227.100)). An industry firm counted 17.76% of more than 6,800 funded companies as out of business by late 2023 ([Crowdfund Insider, 28 Dec 2023](https://www.crowdfundinsider.com/2023/12/219439-crowdfunded-firms-surpass-startup-survival-rate-report/)). Many of those companies were young, and failures take time to appear. No study of what the investors earned was found.

### Adverse selection

**Adverse selection** means that what is offered to an outsider is, on average, worse than what insiders keep. A round in a sought-after startup is filled by its existing investors and by well-known funds. It does not need a stranger's money. A deal that reaches a public portal or a wide email list has often been passed over by those who saw it first. This is an argument, not a measured result: no data set found for this primer compares deals offered to the public with deals that were not. The persistence figures above are consistent with it.

## Celebrity and television investing

On the US programme Shark Tank, founders pitch to a panel of investors and deals are agreed with a handshake. The handshake is not a contract. Afterwards the investor examines the company's books (**due diligence**), and either side may walk away or ask for new terms.

```figure
{
 "kind": "stack",
 "title": "What happened to Shark Tank deals after filming",
 "sub": "Percent of the on-air deals whose founders answered two Forbes surveys",
 "unit": "%",
 "bars": [
  {"name": "Seasons 1–7 (237 founders)", "parts": [["Closed as shown", 27], ["Closed on changed terms", 30], ["Never closed", 43]]},
  {"name": "Seasons 8–13 (112 founders)", "parts": [["Closed as shown", 35], ["Closed on changed terms", 15], ["Never closed", 50]]}
 ],
 "note": "Forbes reached 237 of the 319 businesses that accepted a deal in seasons 1 to 7, and 112 of roughly 300 in seasons 8 to 13. The second survey reports that roughly half never closed and another 15% changed. The 35% \"closed as shown\" is what is left, a subtraction made here, so that bar is approximate. Founders chose whether to answer.",
 "source": "Forbes, 21 October 2016 (first survey) and 10 January 2023 (second survey, linked)",
 "sourceUrl": "https://www.forbes.com/sites/jemimamcevoy/2023/01/10/inside-the-secretive-world-of-shark-tank-deals-who-the-real-winners-are/"
}
```

The first survey is [Forbes, 21 Oct 2016](https://www.forbes.com/sites/emilycanal/2016/10/21/about-72-of-deals-that-happen-on-shark-tank-dont-turn-out-as-seen-on-tv/).

What each side gets, in general terms. The founder is paid partly in attention: a national audience sees the product whether or not the deal closes. A well-known investor can also bring **distribution** (access to customers, retailers and press). The founder pays for that in equity. The investor gets a stream of deals and personal fame, both of which have value apart from any return on the deals themselves. No audited record of any panel member's television deals was found in this research. Such records are grade D until a stake appears in a filing.

The same caution applies to famous names in any private deal. The SEC warned in 2021 that a celebrity's involvement in an investment says nothing about its merits, and that sponsors' interests can differ from those of ordinary shareholders ([SEC investor alert, 10 Mar 2021](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/celebrity-involvement-spacs-investor-alert)). That alert was about SPACs.

## SPACs

### How a blank-cheque company works

A **SPAC** (special purpose acquisition company) is a listed shell with no business. It raises cash in an IPO, typically at $10 a share, and then has about two years to merge with a private company, which becomes listed as a result (same SEC alert). The parts:

- **Trust.** The IPO cash sits in a trust account until the merger ([SEC investor bulletin, 21 Aug 2024](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/what-you)).
- **Redemption.** Before the merger, each shareholder may hand the share back and take about $10 from the trust.
- **Warrants.** IPO buyers also receive **warrants** (rights to buy more shares later at a fixed price), which they keep even if they redeem.
- **The promote.** The **sponsor**, who sets up the SPAC, receives shares equal to 25% of the IPO shares, 20% of the total, for almost nothing.
- **PIPE.** New investors often buy shares privately at the merger to replace redeemed cash.

The sponsor gains from completing a merger on almost any terms. The SEC notes that this can set the sponsor's interests against those of ordinary shareholders (same alert).

### The boom in numbers

```figure
{
 "kind": "bar",
 "title": "SPAC listings against ordinary IPOs, United States",
 "sub": "Number per year",
 "x": ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
 "xName": "Year",
 "series": [
  {"name": "SPAC IPOs", "values": [34, 46, 59, 248, 613, 86, 31, 57, 144]},
  {"name": "Operating-company IPOs", "values": [106, 134, 113, 165, 311, 38, 54, 72, 90]}
 ],
 "labels": "all",
 "note": "In 2020 and 2021, 861 SPACs raised $219.9 billion (sum calculated here). SPACs were two of every three listings in 2021. The count fell 95% by 2023 and recovered to 144, raising $26.9 billion, in 2025.",
 "source": "Jay Ritter, University of Florida, SPAC IPO statistics, 5 October 2026",
 "sourceUrl": "https://site.warrington.ufl.edu/ritter/files/IPOs-SPACs.pdf"
}
```

### Where the $10 goes

Three researchers from the law schools of Stanford and New York University examined the 47 SPACs that merged between January 2019 and June 2020. Each share had been sold for $10.00. By the merger, the net cash behind each share was $4.10 on average and $5.70 at the median. The rest had gone to the sponsor's free shares, the warrants, the underwriters and other fees. On average 58% of shares were redeemed ([Klausner, Ohlrogge and Ruan, Yale Journal on Regulation, 2022](https://www.yalejreg.com/print/a-sober-look-at-spacs/); [authors' summary, 24 Jan 2022](https://corpgov.law.harvard.edu/2022/01/24/a-second-look-at-spacs-is-this-time-different/)).

**A worked example.** A SPAC sells 20 million shares at $10: $200 million in trust. The sponsor holds 5 million free shares. Underwriting and merger costs are $16 million and do not shrink when shareholders redeem (the fee level is an assumption made here). Warrants are ignored, which flatters the result.

```figure
{
 "kind": "stack",
 "title": "What stands behind each $10 SPAC share at the merger",
 "sub": "Dollars per share that stays in, by the share of public holders who redeem",
 "unit": "$",
 "bars": [
  {"name": "No redemptions", "parts": [["Net cash behind the share", 7.36], ["Given to the sponsor's free shares", 1.84], ["Fees", 0.80]]},
  {"name": "30% redeem", "parts": [["Net cash behind the share", 6.53], ["Given to the sponsor's free shares", 2.33], ["Fees", 1.14]]},
  {"name": "60% redeem", "parts": [["Net cash behind the share", 4.92], ["Given to the sponsor's free shares", 3.08], ["Fees", 2.00]]},
  {"name": "90% redeem", "parts": [["Net cash behind the share", 0.57], ["Given to the sponsor's free shares", 1.43], ["Fees", 8.00]]}
 ],
 "note": "Calculated here. Those who redeem take their $10 and leave the fixed costs and the sponsor's shares to be carried by those who stay. At 60% redemptions, close to the study's average, $4.92 of cash stands behind a share bought for $10. The merged company must create $5.08 of value per share for the holder to break even. The sponsor's 5 million shares are worth $50 million at $10 and $20 million at $4."
}
```

Redemption rates then rose. The average was 11% in the first quarter of 2021, at the height of the boom, 62% by the fourth quarter, 88% at the end of 2022 and above 90% in most quarters from 2023 to mid-2025. It then eased, to between 77% and 82% in the first three quarters of 2026 (Ritter, same file).

### Returns after the merger

```figure
{
 "kind": "bar",
 "title": "Average return on SPAC mergers, by year of merger",
 "sub": "Percent, for a buyer at the close of the first day as a merged company, held one year and three years",
 "unit": "%",
 "x": ["2019", "2020", "2021", "2022", "2023"],
 "xName": "Year the merger closed",
 "series": [
  {"name": "After 1 year", "values": [2.0, -3.0, -64.2, -63.8, -66.4]},
  {"name": "After 3 years", "values": [-25.0, -56.0, -72.6, -64.0, -74.9]}
 ],
 "labels": "all",
 "note": "Number of mergers: 25, 64, 198, 102 and 98. For all 552 mergers from 2012 to 2023 the average was −49.7% after one year and −57.7% after three, while the US share market gained 7.0% and 17.0% over the matching periods. Equal-weighted averages; the three-year figure for 2023 covers less than three years.",
 "source": "Jay Ritter, University of Florida, Table 15c, 5 October 2026",
 "sourceUrl": "https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf"
}
```

Two groups did well. Sponsors kept shares that cost them almost nothing. Investors who bought at the IPO and redeemed earned about 11.6% a year with almost no risk, because they kept the warrants ([Klausner, Ohlrogge and Ruan, first draft, 19 Nov 2020](https://corpgov.law.harvard.edu/2020/11/19/a-sober-look-at-spacs/)). The loss fell on shareholders who held through the merger. Rules the SEC adopted in January 2024 require clearer disclosure of sponsor pay, conflicts of interest and dilution ([SEC, 24 Jan 2024](https://www.sec.gov/newsroom/press-releases/2024-8)).

## What an individual can actually reach

### Shares after the IPO

The simplest route to a venture-backed company is to buy it once it lists. Jay Ritter of the University of Florida has tracked 9,253 US IPOs from 1980 to 2024.

- **The first-day gain goes to others.** The average IPO rose 18.9% on its first day. That gain belongs to those who were allocated shares at the offer price.
- **From the first close, the average IPO lagged.** Over three years it returned 19.1%, which was 20.5 points less than the market and 8.9 points less than a company of similar size and style ([Ritter, long-run statistics, 5 Oct 2026](https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf)).
- **Venture-backed IPOs lagged less:** 21.6% over three years, 13.6 points behind the market (same file).
- **Boom-year IPOs did worst.** The 311 IPOs of 2021 lost 49.1% on average over three years.

```figure
{
 "kind": "bar",
 "title": "Three years after the IPO: the spread of outcomes",
 "sub": "Percent of 9,195 US IPOs from 1975 to 2021, by total return over three years from the first day's closing price",
 "unit": "%",
 "dp": 1,
 "x": ["Lost over 50%", "Lost up to 50%", "Gained up to 50%", "Gained 50–100%", "Gained 100–200%", "Gained 200–500%", "Gained over 500%"],
 "series": [
  {"name": "Share of IPOs", "values": [38.5, 21.5, 14.5, 9.5, 8.3, 6.0, 1.8]}
 ],
 "labels": "all",
 "note": "60% of IPOs were below their first-day close three years later and 38.5% had lost more than half. The average was +21.2% and the median −25.7%: a power law again, in listed shares. The last bar combines four of the source's groups (sum calculated here).",
 "source": "Jay Ritter, University of Florida, Table 16e, 23 March 2026",
 "sourceUrl": "https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf"
}
```

```figure
{
 "kind": "bar",
 "title": "IPOs against established companies of the same size, by period after listing",
 "sub": "Average return in each period, percent, US IPOs from 1980 to 2024, starting from the first day's close",
 "unit": "%",
 "dp": 1,
 "x": ["Months 1–6", "Months 7–12", "Year 2", "Year 3", "Year 4", "Year 5"],
 "series": [
  {"name": "IPOs", "values": [4.9, 0.0, 5.8, 11.8, 20.5, 10.0]},
  {"name": "Same-size companies", "values": [5.5, 5.5, 13.7, 15.6, 16.3, 12.5]}
 ],
 "labels": "all",
 "note": "IPOs kept pace for six months, then lagged: by 5.5 points in months 7 to 12 and 7.9 points in year 2. Over five years they trailed same-size companies by 3.3 to 3.6 points a year, depending on the averaging. The first two bars cover half a year each.",
 "source": "Jay Ritter, University of Florida, Table 20, 7 July 2026",
 "sourceUrl": "https://site.warrington.ufl.edu/ritter/files/IPOs-long-run-returns-on-IPOs.pdf"
}
```

A separate 2026 measure points the same way: the median recent venture-backed IPO trailed an index of growth shares by 15% in its first 30 days and 38% in its first 120 (Venture Monitor, Q3 2026).

### Listed and semi-liquid venture funds

Several funds now hold private companies and sell their own shares to the public.

- **Listed closed-end funds.** Destiny Tech100 began trading in March 2024 at a reference price of $4.84 and closed its first day at $9.00. On 6 March 2026 it closed at $26.61, a 33% premium to the stated value of its holdings. Robinhood Ventures Fund I listed that day at $25, raised $658 million against a target of $1 billion, and closed at $21 ([TechCrunch, 6 Mar 2026](https://techcrunch.com/2026/03/06/robinhoods-startup-fund-stumbles-in-nyse-debut/)). It later touched $77.39 and fell back to the mid-$20s ([Wealth Management, 25 Aug 2026](https://www.wealthmanagement.com/investing-strategies/retail-venture-capital-funds-face-volatility)).
- **Interval funds** are not listed. They buy back a limited number of shares at set dates. One example has a $500 minimum and a 2.75% yearly fee (same article).

Two costs come with these. The buyer pays a market price that can sit far above or below the holdings' value, as with the listed funds in the [hedge fund primer](/research/hedge-fund-equity-primer). And the holdings' value is itself a mark. Yearly fees of 1.85% to 2.75% compare with a few hundredths of a percent for an index fund.

### Employee equity

For most people the only direct stake in a startup comes from working at one. Employee shares and options are common shares. They rank behind every preferred share, as the liquidation example showed, and they cannot be sold until an exit unless the company arranges a sale.

```figure
{
 "kind": "compare",
 "title": "What an individual can and cannot reach",
 "cols": [
  {
   "title": "Open to anyone",
   "tag": "Brokerage account",
   "items": [
    "Venture-backed companies after their IPO",
    "Companies that listed through a SPAC",
    "Listed funds holding private companies",
    "Shares in listed venture and private equity managers"
   ]
  },
  {
   "title": "Open with conditions",
   "tag": "Wealth, a job or small limits",
   "items": [
    "Angel deals and syndicates (accredited investors)",
    "Crowdfunding portals (small yearly limits)",
    "Interval funds (limited exits, high fees)",
    "Employee shares and options (common shares)"
   ]
  },
  {
   "title": "Closed",
   "tag": "Where the records were made",
   "items": [
    "The top-quarter venture funds, which are full",
    "Allocations in sought-after early rounds",
    "Preferred terms and pro rata rights",
    "IPO shares at the offer price, in most cases"
   ]
  }
 ],
 "note": "A general summary of this primer's sections. The left column is where the average results in the evidence above are weakest relative to the index."
}
```

## What carries over

### Investing (years)

- **The index fund already holds the winners.** Venture's survivors enter the S&P 500 and Nasdaq when they are large. Over 5, 10 and 25 years to 2025 the pooled venture index did not beat the S&P 500 after fees, and over every period shown it trailed the Nasdaq.
- **Paper gains are not cash.** A fund at 1.9x with nothing distributed is a forecast. The same applies to any account statement that includes private holdings.
- **Fees on committed money compound against the investor.** In the worked example a 3x gross result became 2.24x.

### Swing trading (days to weeks)

- **A trader's own results follow a power law.** An invented but typical ledger: 100 trades with 55 losses of 1R, 25 gains of 1R, 12 of 2R, 5 of 4R and 3 of 8R total +38R. (R is the amount risked on one trade.) The eight largest winners supply +44R. The other 92 trades lose 6R. If every winner had been sold at +2R the total would be +10R (calculated here). Venture funds hold reserves to add to winners for the same reason a swing trader might let a leading share run: the right tail is the whole result.
- **The base rate of failure bears on position size.** 60% of IPOs were below their first-day close after three years, 38.5% had lost more than half, and the average SPAC merger lost about half in a year. The venture answer to such odds is many small positions, with more money only for those that are working. A swing trader in speculative young companies could test the same sizing against a history of trades.
- **Recent IPOs as a hunting ground.** New listings are where many leading growth shares first appear, and Ritter's averages hide a 1.8% tail that gained more than 500%. They also show that the typical new listing fades after month six, and worst when IPOs are plentiful.

> [!test] Three hypotheses to check
> - In a trade history, the top 5% of trades by R account for more than the whole net profit, and capping every winner at the usual target would have cut the total by more than half.
> - US IPOs bought on a breakout from their first base in the first six months outperform the same breakouts in seasoned shares, and the edge disappears in months 7 to 12.
> - Breakouts in IPOs listed in a year with more than 200 IPOs fail more often than those from years with fewer than 100.

### Day trading (minutes to hours)

- **Day one is a different market.** An IPO's average first-day gain of 18.9% is measured from an offer price that a day trader does not receive. The first trade is set by an opening auction, there is no earlier price history, and ranges are wide. A fixed risk unit needs a smaller share count there.
- **Cash floors and cliffs.** Before its merger a SPAC share is backed by about $10 of cash and seldom trades far below it. After the merger that floor is gone, and the freely traded supply can be very small when redemptions were high, which can make for large moves.
- **A few days make the year.** The power law holds for days as well as trades. A daily loss limit protects against the left tail. A rule that stops trading after a fixed daily gain cuts the right tail, and the data above suggest testing that rule before trusting it.

> [!test] Two hypotheses to check
> - In an intraday trade history, the best 10% of days supply more than the whole year's net profit, and a "stop after +2R" rule would have removed more profit than it protected.
> - Opening range breakouts in shares listed for fewer than five days show larger slippage on stops, in R, than the same setup in seasoned shares.

## What to check before trusting a claim in this area

1. **Is it cash or paper?** Ask for DPI, not only TVPI or IRR. A multiple on unsold holdings is an opinion.
2. **Net or gross?** In the worked example, the investors' multiple (2.24x) was a quarter lower than the multiple earned on the investments before fees and carry (3x).
3. **One deal or the whole portfolio?** A 100x investment says nothing about the 30 others. Ask what share of all money invested came back.
4. **How old is the fund?** IRRs in the first five years rest on marks. Many funds peak on paper before they are sold.
5. **Who published it?** A pension fund's table, an IPO prospectus and a regulatory filing can be checked. A podcast, a biography and a net-worth list cannot.
6. **What was the stake?** "Early investor in" a famous company is compatible with a $25,000 cheque. Size and entry price decide the result.
7. **Which vintage?** Funds started in the mid-1990s beat the share market by a wide margin and funds started from 1999 to 2002 trailed it. A record needs its dates.
8. **Who is paid, and for what?** A sponsor with free shares, a syndicate lead with carry and a television investor paid in fame all gain from the deal being done.
9. **Does the offer reach strangers?** If a private deal is being advertised, the investors who saw it first have had their chance.

The terms the profiles in this group assume: limited and general partner, capital call, carried interest, pre-money and post-money, dilution, liquidation preference, SAFE, down round, power law, IRR, TVPI, DPI, public market equivalent, J-curve, vintage year, mark, unicorn, accredited investor, and the SPAC's promote, redemption and warrant.

## Sources

Sources are linked after each claim.

- **Primary:** Cambridge Associates' benchmark commentary for 2025 and benchmark book for June 2026; the PitchBook-NVCA Venture Monitor for the third quarter of 2026; Jay Ritter's IPO and SPAC tables (University of Florida, 2026 updates); the Kauffman Foundation's 2012 report; Wiltbank and Boeker (2007); the CalPERS and University of California fund tables; SEC pages, rules, investor bulletins and the staff review of the accredited-investor definition; the Center for Venture Research's 2021 angel market report; Carta's reports for the first quarters of 2024 and 2026 and its 2025 pre-seed review; Correlation Ventures' 2019 post; Y Combinator's SAFE page; the academic papers named in the text.
- **Secondary:** Seth Levine, Benedict Evans and Chris Dixon on the Correlation Ventures and Horsley Bridge data; AngelList's research posts; Forbes's two surveys of Shark Tank founders; TechCrunch and Wealth Management on listed venture funds; Crowdfund Insider.
- **Calculated for this primer:** the fund-fee, dilution, liquidation-preference, J-curve, power-law and SPAC examples; DPI in the pension table; AI's share of investment by year; implied stakes by round; the trader's ledger.
- **Limits of this research.** Correlation Ventures' 2014 study was read only through Seth Levine's summary, so only rounded figures are used; its 2019 post was read in an archived copy. Carta's pages, the two Forbes articles and the angel market report were also read in archived copies. Carta's figures cover only companies that keep their records on Carta. The Horsley Bridge figures come from two posts by partners of a venture firm, not from a published data set. The crowdfunding failure rate is from one industry firm. The medians by stage for 2026 are read from chart labels. Gornall and Strebulaev's figures are from the working paper. Prices of the listed venture funds after August 2026 were not checked.

This is a study of a style of investing. It is not advice to buy or sell anything.
