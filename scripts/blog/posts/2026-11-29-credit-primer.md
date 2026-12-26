---
title: "Credit and distressed debt: a primer on bonds, bankruptcy and who gets paid first"
date: 2026-11-29
order: 14
tags: [research, primer, investor-styles, credit]
series: investor-styles
short: Credit and distressed debt primer
summary: A company's lenders are paid before its owners, and distressed investors earn their returns by buying those lenders' claims cheaply and working out in bankruptcy court what each claim will receive; for share traders the useful part is that the debt market prices trouble in the open, although the record shows it led the stock market in 2000 and 2007 and not in 2020, 2022 or 2025.
vault: Studies/30 Investor Styles/10 Primers/Credit and Distressed Debt — Primer
---

Credit is the business of lending to companies. A lender's gain is capped at the interest and the return of the loan, and the loss can be everything, so the craft lies in judging whether the money comes back and what is left if it does not. Distressed investors work at the far end of that craft: they buy the bonds and loans of companies in trouble for a fraction of the amount owed, and take part in the bankruptcy that decides who gets what. The one thing worth taking from the style: in every company the lenders stand in a queue ahead of the owners, and the price of the debt shows how far down the queue the money is expected to reach.

This primer is the background for the profile of [David Tepper](/research/david-tepper). It is a study, not advice.

## A bond is a loan that trades

A **bond** is a loan cut into pieces that investors can buy and sell. Four terms describe it ([SEC investor bulletin on corporate bonds](https://www.sec.gov/files/ib_corporatebonds.pdf)):

- **Face value** (also "par"): the amount repaid at the end, usually $1,000 per bond.
- **Coupon:** the interest, as a percent of face value. A 6% coupon pays $60 a year.
- **Maturity:** the date the face value is repaid.
- **Yield to maturity:** the yearly return a buyer earns at today's price if every payment is made.

Bond prices are quoted as a percent of face value. A bond "at 60", or "60 cents on the dollar", costs $600 for $1,000 of face value.

Price and yield move in opposite directions. The [global macro primer](/research/global-macro-primer) showed this for government bonds. A company's bond works the same way, with one more risk added.

**A worked example.** A company sells a 10-year bond with a 6% coupon for $1,000. The buyer receives $60 a year and $1,000 at the end. Later, buyers of similar bonds demand 8%. Nobody will pay $1,000 for payments that return 6%. The price falls until the same payments return 8%. That price is $865.80, a loss of 13.4%. If buyers accept 4%, the price rises to $1,162.22 (calculated here).

```figure
{
 "kind": "bar",
 "title": "One bond, seven prices",
 "sub": "Price of a 10-year bond with a 6% coupon and $1,000 face value, by the yield that buyers demand",
 "unit": "$",
 "x": ["4%", "5%", "6%", "7%", "8%", "10%", "12%"],
 "xName": "Yield demanded by buyers",
 "series": [
  {"name": "Price", "values": [1162.22, 1077.22, 1000, 929.76, 865.8, 754.22, 660.99]}
 ],
 "labels": "all",
 "note": "Calculated here with yearly coupons. The payments never change: $60 a year and $1,000 at the end. Only the price changes. A shorter bond moves less: at a yield of 8% a 2-year bond with the same coupon is worth $964.33 and a 30-year bond $774.84."
}
```

Two things change the yield that buyers demand. The first is the general level of interest rates. The second is doubt about this borrower. Credit investing is about the second.

**The same bond in trouble.** Five years later the company is losing money and the bond trades at 60. The $60 coupon is now 10% of the price. A buyer who is paid in full also gains $400 at maturity, for a yield to maturity of 19.1% (calculated here). A yield that high is a statement of doubt: the market does not expect every payment to be made.

### How large the markets are

The Federal Reserve counts four markets for company debt in the United States ([Financial Stability Report, 13 Nov 2026](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf), table 1.1, amounts at mid-2026):

- **Investment-grade corporate bonds:** $8,615 billion.
- **High-yield and unrated corporate bonds:** $1,699 billion.
- **Leveraged loans:** $1,568 billion. A leveraged loan is a loan to a company that already carries a lot of debt. Banks arrange it and sell it on to funds. Its interest rate floats with short-term rates, and it is usually secured (backed by a claim on the company's assets).
- **Private credit:** $1,504 billion. These are loans made directly by investment funds, without a bank, and not traded afterwards.

```figure
{
 "kind": "hbar",
 "title": "US company debt beside the stock and government bond markets",
 "sub": "Amount outstanding in mid-2026, trillions of dollars",
 "unit": "$tn",
 "dp": 1,
 "highlight": ["High-yield and unrated bonds", "Leveraged loans", "Private credit"],
 "rows": [
  ["Public shares", 93.6, "market value"],
  ["Treasury securities", 30.9],
  ["Investment-grade corporate bonds", 8.6],
  ["High-yield and unrated bonds", 1.7],
  ["Leveraged loans", 1.6, "loans sold to funds"],
  ["Private credit", 1.5, "loans made by funds"]
 ],
 "note": "The three highlighted markets lend to riskier companies. Together they hold $4.8 trillion, and each is now about the same size. Private credit grew 13.8% in the year to mid-2026, the other two 5% to 6.5%. Shares are at market value; debt is at the amount owed.",
 "source": "Federal Reserve, Financial Stability Report, November 2026, table 1.1",
 "sourceUrl": "https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf"
}
```

Corporate bonds total $10.3 trillion, of which the high-yield and unrated part is 16.5% (calculated here).

### Ratings: investment grade and high yield

A **credit rating** is an agency's opinion of how likely a borrower is to pay. Three agencies, S&P, Moody's and Fitch, had issued 94.4% of all ratings outstanding at the end of 2021 ([SEC staff report, Feb 2023](https://www.sec.gov/files/2023-ocr-staff-report.pdf)). In most cases the borrower pays for its own rating.

One line on the scale matters more than the rest. Bonds rated BBB− or higher by S&P (Baa3 or higher by Moody's) are **investment grade**. Everything below is **high yield**, also called speculative grade or "junk".

```figure
{
 "kind": "compare",
 "title": "The rating ladder",
 "cols": [
  {
   "title": "Investment grade",
   "tag": "BBB− / Baa3 and above",
   "items": [
    "AAA (Moody's: Aaa): the strongest borrowers",
    "AA and A: strong",
    "BBB (Baa): adequate; the lowest rung",
    "Default within five years: 0.3% to 1.4% of issuers"
   ]
  },
  {
   "title": "High yield",
   "tag": "BB+ / Ba1 and below",
   "items": [
    "BB (Ba): the top of high yield",
    "B: weak, dependent on good conditions",
    "CCC (Caa) and lower: default is a real possibility",
    "Default within five years: 6% (BB), 16% (B), 47% (CCC and lower)"
   ]
  },
  {
   "title": "Distressed and defaulted",
   "tag": "No longer a rating question",
   "items": [
    "Distressed: a yield at least 10 percentage points above Treasuries",
    "Default: a missed payment, a bankruptcy filing or a forced swap",
    "Priced on what holders will recover, not on the coupon"
   ]
  }
 ],
 "note": "Each letter grade has three steps (for example BBB+, BBB, BBB−). Default percentages are S&P's averages for 1981 to 2024, shown in the next figure. The 10-point definition of distressed is Edward Altman's.",
 "source": "S&P Global Ratings default study, March 2025; Altman and Benhenni, 2019",
 "sourceUrl": "https://maalot.co.il/Publications/FTS20250331162126.pdf"
}
```

The line matters because of who may buy. Many insurers, pension funds and bond funds are limited to investment grade. A company downgraded across the line (a "fallen angel") loses those buyers at once, and distressed investors buy from holders who are not allowed to keep what they own.

Ratings have ranked risk well on average. S&P's record for 1981 to 2024:

```figure
{
 "kind": "bar",
 "title": "How often each rating defaulted",
 "sub": "Percent of issuers that defaulted within one year and within five years of holding the rating, world, average 1981–2024",
 "unit": "%",
 "x": ["AAA", "AA", "A", "BBB", "BB", "B", "CCC and lower"],
 "xName": "Rating",
 "series": [
  {"name": "Within one year", "values": [0.0, 0.02, 0.05, 0.14, 0.56, 2.93, 26.12]},
  {"name": "Within five years", "values": [0.34, 0.28, 0.39, 1.36, 5.75, 15.6, 46.53]}
 ],
 "labels": "all",
 "note": "The step from BBB to BB multiplies the five-year default rate by four. For all investment-grade issuers together the five-year rate was 0.77%; for all high-yield issuers, 13.64%.",
 "source": "S&P Global Ratings, 2024 Annual Global Corporate Default and Rating Transition Study, table 24",
 "sourceUrl": "https://maalot.co.il/Publications/FTS20250331162126.pdf"
}
```

## Credit spreads

### What a spread pays for

A **credit spread** is the gap between a company bond's yield and the yield of a Treasury bond of the same maturity. It is quoted in percentage points or in **basis points** (hundredths of a point: 3.77 points is 377 basis points).

The spread pays the lender for losses from default. Rough arithmetic with long-run averages:

- High-yield issuers defaulted at an average rate of 3.88% a year from 1981 to 2024 (calculated here from [S&P's table](https://maalot.co.il/Publications/FTS20250331162126.pdf)).
- Holders of senior unsecured bonds recovered 49 cents on the dollar on average (see below).
- Expected loss: 3.88% × 51% = about 2.0% a year.

On 26 November 2026 the spread of the main US high-yield index was 3.77 points ([ICE BofA index on FRED](https://fred.stlouisfed.org/series/BAMLH0A0HYM2)). That leaves under 2 points a year for bearing the risk in an average period. In a year like 2009, when 9.89% of high-yield issuers defaulted, the same arithmetic gives a loss of 5.0%.

### Spreads through time

FRED, the St. Louis Fed's database, now shows only three years of the ICE high-yield spread. The long history below uses the Federal Reserve's own measure, the Gilchrist-Zakrajšek (GZ) spread: the average gap to Treasuries for bonds of US non-financial companies, investment grade and high yield together, monthly since 1973 ([Federal Reserve data file](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv); [note describing it](https://www.federalreserve.gov/econres/notes/feds-notes/updating-the-recession-risk-and-the-excess-bond-premium-20161006.html)).

```figure
{
 "kind": "line",
 "title": "The Federal Reserve's corporate credit spread, 1996–2026",
 "sub": "Gilchrist-Zakrajšek spread, percentage points over Treasuries: the average of each year and the highest month of each year",
 "unit": "pts",
 "x": ["1996", "1997", "1998", "1999", "2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
 "xName": "Year",
 "series": [
  {"name": "Highest month", "values": [1.35, 1.29, 2.23, 2.09, 3.76, 3.52, 4.35, 3.56, 1.92, 2.12, 1.82, 2.85, 7.84, 6.39, 2.72, 3.12, 2.81, 2.18, 2.18, 2.72, 3.13, 1.64, 2.08, 1.83, 3.82, 1.45, 1.94, 1.58, 1.11, 1.27, 1.03], "dash": true},
  {"name": "Average of the year", "values": [1.24, 1.2, 1.6, 1.83, 2.93, 3.16, 3.44, 2.63, 1.76, 1.86, 1.72, 1.98, 4.6, 4.28, 2.45, 2.43, 2.52, 2.05, 1.8, 2.33, 2.35, 1.55, 1.56, 1.69, 2.19, 1.28, 1.63, 1.4, 1.04, 0.99, 0.91]}
 ],
 "marks": [["2002", "Oct 2002: 4.35"], ["2008", "Nov 2008: 7.84"], ["2020", "Mar 2020: 3.82"]],
 "note": "Calculated here from the monthly file; 2026 runs to October. The average since 1973 is 1.73 points and since 1997 it is 2.11. The reading for October 2026 was 1.00, lower than 85% of all months since 1973.",
 "source": "Federal Reserve Board, excess bond premium data file",
 "sourceUrl": "https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv"
}
```

The three peaks fall inside the three largest stock market declines of the period: 4.35 points in October 2002, a record 7.84 in November 2008 and 3.82 in March 2020. A spread for mid-grade companies alone shows the same shape: 6.16 points in December 2008 and 4.31 in March 2020 ([Moody's Baa spread on FRED](https://fred.stlouisfed.org/series/BAA10Y), as cited in the macro primer).

For high-yield bonds alone, the three years FRED still shows run from a low of 2.59 points on 22 January 2025 to a high of 4.61 on 7 April 2025. The 3.77 of 26 November 2026 is the highest reading of 2026 ([FRED](https://fred.stlouisfed.org/data/BAMLH0A0HYM2.txt)). The older peaks of this index are usually quoted as about 22 points in December 2008 and about 11 points in October 2002 and March 2020 (not verified: the history is no longer public).

The Federal Reserve's own reading in November 2026 was that corporate spreads stood "at the low end of their historical range" ([Financial Stability Report](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf)).

> [!warn] A narrow spread is not a forecast
> The GZ spread was 1.47 points in May 2007. Since 1998 only one month had been lower, December 2004 at 1.46. The record of 7.84 came eighteen months later. A narrow spread says that lenders are confident. It does not say that they are right.

### Defaults by year

```figure
{
 "kind": "bar",
 "title": "Share of high-yield issuers that defaulted, by year",
 "sub": "Percent of speculative-grade companies rated by S&P that defaulted in each year, world, 1981–2024",
 "unit": "%",
 "x": ["1981", "1982", "1983", "1984", "1985", "1986", "1987", "1988", "1989", "1990", "1991", "1992", "1993", "1994", "1995", "1996", "1997", "1998", "1999", "2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"],
 "xName": "Year",
 "series": [
  {"name": "Default rate", "values": [0.63, 4.46, 2.96, 3.29, 4.34, 5.73, 2.82, 3.88, 4.7, 8.1, 11.02, 6.1, 2.5, 2.12, 3.54, 1.81, 2.01, 3.75, 5.63, 6.21, 9.7, 9.35, 4.97, 2.02, 1.5, 1.18, 0.91, 3.71, 9.89, 3.02, 1.85, 2.59, 2.23, 1.44, 2.77, 4.23, 2.47, 2.07, 2.55, 5.54, 1.68, 1.94, 3.71, 3.94]}
 ],
 "note": "The average is 3.88% and the middle year 3.16% (calculated here). Defaults come in clusters: above 8% in 1990, 1991, 2001, 2002 and 2009, and below 2% in nine of the 44 years. Investment-grade issuers defaulted at 0.42% in the worst year, 2008.",
 "source": "S&P Global Ratings, 2024 Annual Global Corporate Default and Rating Transition Study, table 1",
 "sourceUrl": "https://maalot.co.il/Publications/FTS20250331162126.pdf"
}
```

S&P counted 145 defaults in 2024, and nearly 60% of them were **distressed exchanges**: the company swaps its bonds for new ones worth less, out of court, and the agency counts the swap as a default (same study). S&P has said that the default rate fell again in 2025; the study for that year was not read for this primer (not verified).

### What lenders get back

**Recovery** is what a lender ends up with after a default, as a percent of the amount owed. It depends on the place in the queue.

```figure
{
 "kind": "hbar",
 "title": "Average recovery after default, by type of debt",
 "sub": "Percent of the amount owed that holders finally received, defaults over about 30 years to 2016",
 "unit": "%",
 "highlight": ["Senior unsecured bond"],
 "rows": [
  ["Revolving credit line", 83, "bank loan, drawn as needed"],
  ["First-lien term loan", 75, "first claim on the assets"],
  ["Senior secured bond", 64],
  ["Second-lien loan", 52, "second claim on the same assets"],
  ["Senior unsecured bond", 49, "the ordinary company bond"],
  ["Subordinated bond", 32],
  ["Junior subordinated bond", 18]
 ],
 "note": "Nearly 5,000 defaulted loans and bonds of 985 companies. Recovery is measured when the case ends, and discounted for the time spent waiting. All loans averaged 75% and all bonds 45%. These are averages: single cases run from nothing to payment in full.",
 "source": "S&P Global Market Intelligence (LCD), Recoveries via LossStats, April 2017",
 "sourceUrl": "https://www.spglobal.com/content/dam/spglobal/mi/en/documents/general/From-Drexel-To-The-Credit-Crunch-Recoveries-Via-LossStats.pdf"
}
```

The same study found that what sits underneath matters as much as the label. Debt with more than three quarters of the company's debt ranking below it recovered 90% on average. Debt with a quarter or less below it recovered 46%. The speed of the case matters too: bankruptcies lasting one to three years returned 48% on average.

## The queue: who is paid first

A company's **capital structure** is the list of everyone who has put money in, in the order they are paid if the company fails:

1. **Secured debt.** Loans and bonds with a **lien** (a legal claim on named assets). "First lien" ranks ahead of "second lien" on the same assets.
2. **Senior unsecured debt.** Ordinary bonds, with a general claim on whatever is not pledged.
3. **Subordinated debt.** Bonds that have agreed to be paid after the senior ones.
4. **Preferred shares.** Shares with a fixed dividend, paid before common shareholders.
5. **Common shares.** The owners. They get what is left, which in a failure is usually nothing.

An invented company shows how the queue works. It owes $900 million: a $300 million first-lien loan, $400 million of senior unsecured bonds and $200 million of subordinated bonds. It fails. Reorganised, the business is judged to be worth $600 million.

```figure
{
 "kind": "stack",
 "title": "Who gets paid when $600 million must cover $900 million of debt",
 "sub": "Millions of dollars, an invented company",
 "unit": "$m",
 "bars": [
  {"name": "What the company owes", "parts": [["First-lien loan", 300], ["Senior unsecured bonds", 400], ["Subordinated bonds", 200]]},
  {"name": "What each class receives", "parts": [["First-lien loan", 300], ["Senior unsecured bonds", 300]]}
 ],
 "note": "Calculated here. Value is handed out from the top. The loan is paid in full. The senior bonds get the remaining $300 million, 75 cents on the dollar. The subordinated bonds and the shareholders get nothing. If the business were worth $800 million, the senior bonds would be paid in full and the subordinated bonds would get 50 cents. At $250 million even the loan would get only 83 cents."
}
```

> [!define] Fulcrum security
> The layer of debt where the value runs out: the highest-ranking class that cannot be paid in full. Here it is the senior unsecured bonds. Because there is not enough cash to pay this class, it is usually paid in shares of the reorganised company. The holders of the fulcrum security become the new owners.

Everything turns on the valuation, and nobody knows it for certain. Senior creditors argue that the company is worth little, so that the shares come to them. Junior creditors argue that it is worth a lot. The court decides.

## Chapter 11, step by step

US bankruptcy law has two main routes for a company. **Chapter 7** closes the business and sells the assets. **Chapter 11** keeps it running while the debts are rewritten ([US Courts, Chapter 11 basics](https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics)).

```figure
{
 "kind": "flow",
 "title": "A Chapter 11 case",
 "steps": [
  ["Petition", "The company files with the bankruptcy court. From that moment an automatic stay stops lawsuits, foreclosures and collection of old debts."],
  ["The company keeps operating", "Management usually stays in charge as debtor in possession. The court must approve anything outside ordinary business."],
  ["New money", "A debtor-in-possession (DIP) loan pays for the stay in bankruptcy. The court can rank it ahead of older debts."],
  ["A committee forms", "Usually the seven largest unsecured creditors. It investigates the company and negotiates the plan."],
  ["The plan", "The company has 120 days in which only it may propose a plan, extendable to 18 months. The plan sorts creditors into classes and says what each class receives."],
  ["The vote", "After the court approves a disclosure statement, each class votes. A class accepts with two thirds of its claims by amount and more than half by number."],
  ["Confirmation", "The court confirms the plan if it is feasible and each creditor gets at least what a liquidation would pay. Old debts are cancelled; new debt and shares are issued."]
 ],
 "note": "A general description of the US process. The numbers are from the US Courts guide and the Bankruptcy Code, sections 1121, 1126 and 1129.",
 "source": "United States Courts, Chapter 11 Bankruptcy Basics",
 "sourceUrl": "https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics"
}
```

The terms that appear in every account of a distressed trade:

- **Debtor-in-possession (DIP) loan.** Money lent after the filing. The court may give it "superpriority" over other claims, and even a lien ranking ahead of existing liens if no one will lend otherwise ([Bankruptcy Code, section 364](https://www.law.cornell.edu/uscode/text/11/364)). Its rank makes it one of the best-protected loans in the case, and its terms give the lender a say in how the case is run.
- **Blocking position.** A class needs two thirds by amount to accept. A holder of just over one third of a class can therefore stop that class from accepting.
- **Absolute priority rule.** A class that objects must be paid in full before any class below it receives anything ([section 1129(b)](https://www.law.cornell.edu/uscode/text/11/1129)).
- **Cram-down.** The court may confirm a plan over the objection of a class, if at least one class that is losing money has accepted, the plan does not discriminate unfairly and the absolute priority rule is respected (same section).
- **Section 363 sale.** The company sells assets, or the whole business, during the case. A secured lender may bid with its claim in place of cash, a "credit bid" ([section 363](https://www.law.cornell.edu/uscode/text/11/363)).
- **Loan-to-own.** Buying or making a loan with the aim of ending up with the company, through the fulcrum security, a DIP loan that converts into shares, or a credit bid.
- **Prepackaged plan.** The company and most creditors sign a deal (a restructuring support agreement) before filing, so the court case is short.

## What distressed investors do

### The trade in outline

A distressed investor works in five steps:

1. **Find forced sellers.** Funds that may not hold defaulted or low-rated debt sell at whatever price is offered. Bond prices fell 38.5% on average in the six months before a default, and 16.8% in the last month ([Altman and Benhenni, 2019](https://blogs.law.ox.ac.uk/business-law-blog/blog/2019/01/anatomy-distressed-debt-markets)).
2. **Value the business** as it will be after its debts are cut, not as it is.
3. **Find the fulcrum.** Run the value down the queue and see where it stops.
4. **Buy that class**, in a size that gives a seat at the table, often a blocking position.
5. **Work the case:** sit on the committee, negotiate the plan, sometimes provide the DIP loan, then hold or sell the new shares.

In the invented company above, suppose the senior unsecured bonds trade at 30 cents. The table shows what a buyer makes at different final valuations (calculated here).

| Value of the reorganised business | Senior bonds receive | Result on a 30-cent purchase |
|---|---|---|
| $350 million | 12.5 cents | loses 58% |
| $450 million | 37.5 cents | gains 25% |
| $600 million | 75 cents | gains 150% |
| $700 million or more | 100 cents | gains 233% |

A change of $100 million in a valuation of $350 million to $450 million turns a large loss into a gain. The trade is an argument about value, settled in court.

### A real case: Frontier Communications, 2020–2021

Frontier was a US telephone and internet company with $17.5 billion of debt. On 31 March 2020 the market valued all of that debt at $10.1 billion, 58 cents on the dollar, down from 69 cents three months earlier ([Frontier 10-Q, first quarter 2020](https://www.sec.gov/Archives/edgar/data/20520/000156276220000173/c520-20200331x10q.htm)).

The debt was in two layers. About $6.6 billion ranked first: secured loans and notes, and the debts of subsidiaries. Below it sat $10.9 billion of senior unsecured notes. The company reported one market value for all its debt, not a price for each bond. If the first layer is taken at face value, $3.6 billion of that value is left for the senior notes: about 32 cents on the dollar (36 cents if the first layer traded at 95). This figure is worked out here. It is not a quoted bond price, and no quote for the notes was found.

Frontier filed for Chapter 11 on 14 April 2020 with a deal already signed by holders of more than 75% of the notes. The plan ([disclosure statement](https://www.sec.gov/Archives/edgar/data/20520/000114036120011774/ex99_2.htm)) did what the queue predicts:

- The first layer and the trade creditors were paid in full or left in place.
- The senior notes were the fulcrum. They received all the new shares, $750 million of new notes and the company's spare cash.
- The old shareholders received nothing.

The plan took effect on 30 April 2021. The company's books show what the noteholders got for $10,949 million of notes: $1,313 million in cash, $750 million in new notes and 244.4 million shares valued at $4,108 million ([10-Q, second quarter 2021](https://www.sec.gov/Archives/edgar/data/20520/000156276221000309/fybr-20210630x10q.htm)). Frontier's debt fell by about $10 billion.

```figure
{
 "kind": "stack",
 "title": "Frontier's senior notes: cost and what came back",
 "sub": "Dollars per $1,000 of face value",
 "unit": "$",
 "bars": [
  {"name": "Implied price, 31 March 2020 (an estimate)", "parts": [["Implied price", 325]]},
  {"name": "Received 30 April 2021, at the plan's values", "parts": [["Cash", 119.9], ["New notes", 68.5], ["22.3 new shares", 375.2]]},
  {"name": "The same package on 30 June 2021", "parts": [["Cash", 119.9], ["New notes", 68.5], ["22.3 new shares", 589.1]]},
  {"name": "The same package at Verizon's price, January 2026", "parts": [["Cash", 119.9], ["New notes", 68.5], ["22.3 new shares", 859.4]]}
 ],
 "note": "Calculated here from company filings. The plan valued the shares at $16.81 each. The market valued them at about $26.39 on 30 June 2021 ($6.45 billion for the company). Verizon paid $38.50 a share in cash on 20 January 2026. The totals are $564, $778 and $1,048: 1.7, 2.4 and 3.2 times an estimated cost of $325. Interest on the new notes is not counted. The first bar is not a quoted bond price: it is the market value of all Frontier's debt in its filing for March 2020, less the debt that ranked ahead of the notes at face value.",
 "source": "Frontier Communications filings with the SEC (10-Q for June 2021, 10-K for 2021, 8-K of 20 January 2026)",
 "sourceUrl": "https://www.sec.gov/Archives/edgar/data/20520/000156276221000309/fybr-20210630x10q.htm"
}
```

Read as a trade: a buyer at the implied price of about 32 cents held a package worth 56 cents at the plan's values thirteen months later, and 78 cents once the new shares had traded for two months ([10-K for 2021](https://www.sec.gov/Archives/edgar/data/20520/000002052022000004/fybr-20211231x10k.htm)). The shares were the larger part of the return. Verizon later bought the company for $38.50 a share ([8-K, 20 Jan 2026](https://www.sec.gov/Archives/edgar/data/20520/000114036126001612/ef20063382_8k.htm)).

> [!warn] One good outcome, chosen because the documents are public
> Frontier was a clean case: a deal signed before filing, and a stock market that rose from April 2020 through 2021. The averages are far lower. Defaulted bonds bought at default and held to the end of the case returned 11.1% a year from 1987 to 2016. Senior unsecured bonds returned 17.4% a year, subordinated bonds lost 2.4% a year, and defaulted loans returned 2.8% a year ([Altman and Benhenni, 2019](https://blogs.law.ox.ac.uk/business-law-blog/blog/2019/01/anatomy-distressed-debt-markets)).

### Why it is hard

- **The value is an opinion.** The plan put Frontier's worth at $10.5 billion to $12.5 billion. That gap of $2 billion is more than half of what the market had been paying for all the senior notes in March 2020, about $3.6 billion on the estimate above.
- **Time.** Frontier took a year with a signed deal. The recovery study above has a separate group for cases that last more than three years.
- **The position cannot be sold easily.** A holder on the creditors' committee sees private information and can be barred from trading.
- **Legal cost and scale.** Influence needs a large share of one class: a third of Frontier's senior notes was $3.6 billion of face value.

## Event-driven investing in brief

Distressed debt is one branch of **event-driven** investing: buying a security because a known corporate event will change its value.

**Merger arbitrage.** A buyer offers $50 in cash for a company. The shares jump to $48, not $50, because the deal may fail. An arbitrageur buys at $48. If the deal closes in six months, the gain is $2, or 4.2%, about 8.5% a year. If it fails and the shares return to $38, the loss is $10 (calculated here).

```figure
{
 "kind": "bar",
 "title": "Merger arbitrage: many small gains, a few large losses",
 "sub": "Dollars per share, for a $50 cash offer bought at $48 that falls to $38 if the deal fails",
 "unit": "$",
 "sign": true,
 "x": ["One deal closes", "One deal fails", "Ten deals, nine close", "Ten deals, eight close"],
 "series": [
  {"name": "Gain or loss", "values": [2, -10, 8, -4]}
 ],
 "labels": "all",
 "note": "An invented example, calculated here. The price of $48 implies that the market puts the chance of completion at 83%. The arbitrageur is paid only for judging that chance better than the market does."
}
```

A study of 4,750 mergers from 1963 to 1998 found that the strategy earned about 4% a year above what its risk explains. It also found the weak point: the returns ignore the stock market in normal times and fall with it in sharp declines, like the returns from selling insurance against a crash ([Mitchell and Pulvino, 2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2135-2175.html)). HFR's index of merger arbitrage funds had no losing year from 2013 to 2023 and returned 4.7% a year. It lost 9.6% in March 2020 alone ([HFR, Sep 2024](https://mondovisione.com/_assets/files/HFR-Media-Reference-Guide-2024.09.09.pdf); average calculated here).

**Spin-offs** (a division made into a separate listed company) are covered in the [hedge fund primer](/research/hedge-fund-equity-primer), with the activists who cause them.

**Bailouts.** When a government rescues a company, it decides who in the queue is saved. The rescue of the US banks in 2008 and 2009 is the case that matters for this series.

## Banks and the rescue of 2008–2009

### A bank's queue

A bank's capital structure has more layers than an ordinary company's:

1. **Deposits**, insured up to a limit.
2. **Senior bonds.**
3. **Subordinated bonds.**
4. **Preferred shares** and similar instruments such as trust preferred securities.
5. **Common shares.**

Regulators require a minimum of **capital**, the bottom layers that absorb losses first, measured against the bank's assets. The Federal Reserve wrote in 2009 that common equity is the first part of the structure to take losses, protecting everything above it ([stress test results, 7 May 2009](https://www.federalreserve.gov/newsevents/pressreleases/files/bcreg20090507a1.pdf)).

A bank in trouble can be dealt with in two ways. New capital can be added at the bottom, which dilutes (shrinks the share of) the existing shareholders. Or the authorities can take the bank over, and the queue then decides: the shareholders at the bottom are normally left with nothing. In early 2009 nobody knew which it would be.

### What the government did

- **TARP.** The Troubled Asset Relief Program began on 3 October 2008 with $700 billion authorised by Congress, cut to $475 billion in 2010 ([US Treasury, figures to 30 Sep 2023](https://home.treasury.gov/data/troubled-asset-relief-program)).
- **Preferred shares.** Under the Capital Purchase Program the Treasury bought about $205 billion of preferred shares in 707 banks. Most paid a 5% dividend for five years and 9% after that, and came with **warrants** (rights to buy common shares at a fixed price) ([US Treasury](https://home.treasury.gov/data/troubled-assets-relief-program/bank-investment-programs/cap/overview)). The government entered the queue at layer four, above the common shareholders.
- **Citigroup and Bank of America** were rescued a second time. Citigroup received $25 billion on 28 October 2008 and a further $20 billion a month later, with a government guarantee on about $306 billion of its assets ([joint statement, 23 Nov 2008](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20081123a.htm)). Bank of America received a further $20 billion and a guarantee on about $118 billion of assets ([joint statement, 16 Jan 2009](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20090116a.htm)).
- **The terms of 25 February 2009.** The Treasury published how it would add capital after the stress tests: a preferred share paying 9%, which the bank could convert into common shares at 10% below the share price before 9 February, and which converted by itself after seven years ([US Treasury, 25 Feb 2009](https://home.treasury.gov/news/press-releases/tg40)). The government had named, in public, a price at which it was willing to become an ordinary shareholder.
- **The Citigroup exchange.** On 27 February 2009 Citigroup offered to swap preferred shares for common shares at $3.25 a share. The Treasury agreed to match what private holders swapped, up to $25 billion of its own preferred shares, at the same price. On the largest possible swap the government would own about 36% of the common shares ([Citigroup release, 27 Feb 2009](https://www.sec.gov/Archives/edgar/data/831001/000095010309000421/dp12698_ex9901.htm); [US Treasury, 27 Feb 2009](https://home.treasury.gov/news/press-releases/tg41)). The swap was agreed on that date and carried out later in 2009.
- **The stress tests.** On 7 May 2009 regulators published what 19 banks with more than $100 billion of assets would lose in a recession worse than expected: $599 billion over 2009 and 2010. Ten of the 19 needed more capital, $74.6 billion in all (stress test results, linked above).

```figure
{
 "kind": "hbar",
 "title": "The 2009 stress tests: extra capital required",
 "sub": "Billions of dollars, the ten banks of 19 that fell short, published 7 May 2009",
 "unit": "$bn",
 "dp": 1,
 "rows": [
  ["Bank of America", 33.9],
  ["Wells Fargo", 13.7],
  ["GMAC", 11.5],
  ["Citigroup", 5.5],
  ["Regions", 2.5],
  ["SunTrust", 2.2],
  ["Morgan Stanley", 1.8],
  ["KeyCorp", 1.8],
  ["Fifth Third", 1.1],
  ["PNC", 0.6]
 ],
 "note": "The total is $74.6 billion. Nine banks, among them JPMorgan Chase and Goldman Sachs, needed nothing. The estimated two-year loss rate on loans was 9.1%. The test replaced a fear of unknown size with a number, and the number could be raised from private investors.",
 "source": "Federal Reserve, Supervisory Capital Assessment Program: Overview of Results, 7 May 2009",
 "sourceUrl": "https://www.federalreserve.gov/newsevents/pressreleases/files/bcreg20090507a1.pdf"
}
```

### Why this was a distressed trade

By early March 2009 the shares of the weakest large banks were priced for failure. Bank of America closed at $3.14 on 6 March 2009, down 91% from 12 September 2008. Citigroup closed at $1.02 on 5 March, down 94% (Yahoo Finance daily closes; Citigroup before its later 1-for-10 share consolidation; percentages calculated here).

A buyer of bank shares, preferred shares or subordinated bonds at those prices was making the bet a distressed investor makes on any company: that the value reaches further down the queue than the price says. Here the open question was political: whether the government would take the banks over, or add capital and leave the layers in place. The terms of 25 February, the Citigroup exchange and the stress tests answered it. By the day of the results Bank of America had risen to $13.51, more than four times its low, and Citigroup to $3.81.

```figure
{
 "kind": "timeline",
 "title": "The bank rescue, 2008–2010, and the final count",
 "events": [
  ["3 Oct 2008", "TARP becomes law", "$700 billion authorised; reduced to $475 billion in 2010."],
  ["10 Oct 2008", "Lehman's bonds are priced", "The auction that settles insurance contracts on Lehman Brothers' debt sets its value at 8.625 cents on the dollar."],
  ["28 Oct 2008", "First purchases", "The Treasury buys preferred shares in the largest banks, $25 billion of them in Citigroup."],
  ["23 Nov 2008", "Citigroup's second rescue", "A further $20 billion and a government guarantee on about $306 billion of assets."],
  ["25 Feb 2009", "The Treasury names its terms", "New government capital will be preferred shares that convert into common shares at 10% below the price before 9 February."],
  ["27 Feb 2009", "Preferred to become common", "The Treasury agrees to swap up to $25 billion of its Citigroup preferred shares for common shares at $3.25, alongside private holders: a stake of about 36%."],
  ["5–6 Mar 2009", "The lows", "Citigroup closes at $1.02, Bank of America at $3.14."],
  ["7 May 2009", "Stress test results", "Ten of 19 banks must raise $74.6 billion."],
  ["2010", "Citigroup stake sold", "The Treasury sells its Citigroup common shares for $31.9 billion, $6.9 billion more than the $25 billion they cost."],
  ["30 Sep 2023", "The final count", "The Treasury reports $443.5 billion paid out under TARP and $443.1 billion collected, counting the sale of other AIG shares it held."]
 ],
 "note": "Share prices are daily closes from Yahoo Finance. The other entries are from the official documents linked in the text.",
 "source": "US Treasury, Troubled Asset Relief Program",
 "sourceUrl": "https://home.treasury.gov/data/troubled-asset-relief-program"
}
```

The [Tepper profile](/research/david-tepper) covers the best-known trade made on this ground.

### Credit default swaps in one paragraph

A **credit default swap (CDS)** is insurance on a bond: the buyer pays a yearly premium, and the seller pays the bond's lost value if the borrower defaults. The [hedge fund primer](/research/hedge-fund-equity-primer) explains it with a worked example. Two points matter here. The premium is a credit spread under another name, so CDS prices show the same fear that bond prices show. And after a default an auction sets what the bonds are worth, which fixes the payout. For Lehman Brothers the auction of 10 October 2008 produced 8.625 cents on the dollar ([New York Fed staff report, May 2009](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr372.pdf)), so sellers of protection paid 91.375 cents (calculated here).

## How distressed funds have done as a group

The data firm HFR publishes an index of hedge funds that specialise in distressed and restructuring situations. The chart sets its yearly returns, after fees, beside a high-yield bond fund and an S&P 500 fund.

```figure
{
 "kind": "bar",
 "title": "Distressed debt funds against high-yield bonds and shares, 2013–2023",
 "sub": "Return per calendar year, percent. HFRI ED: Distressed/Restructuring Index (after fees), the high-yield bond fund HYG and the S&P 500 fund SPY, both with income reinvested.",
 "unit": "%",
 "x": ["2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023"],
 "xName": "Year",
 "series": [
  {"name": "Distressed funds", "values": [14.05, -1.39, -8.06, 15.15, 6.25, -1.7, 2.94, 11.82, 15.61, -4.27, 7.86]},
  {"name": "High-yield bond fund", "values": [5.75, 1.89, -5.02, 13.41, 6.07, -2.02, 14.09, 4.47, 3.76, -10.98, 11.54]},
  {"name": "S&P 500 fund", "values": [32.31, 13.46, 1.23, 12.0, 21.71, -4.57, 31.22, 18.33, 28.73, -18.18, 26.18]}
 ],
 "note": "Over the eleven years the distressed index returned 5.0% a year, the bond fund 3.6% and the share fund 13.6% (calculated here). The index beat the bond fund in seven years and the share fund in three: 2016, 2018 and 2022. Fund returns are calculated here from Yahoo Finance prices.",
 "source": "HFR Media Reference Guide, 9 September 2024; Yahoo Finance",
 "sourceUrl": "https://mondovisione.com/_assets/files/HFR-Media-Reference-Guide-2024.09.09.pdf"
}
```

What the record shows:

- **The bad years came when troubled debt kept getting cheaper, and in the first weeks of a panic.** The index lost 1.4% in 2014 and 8.1% in 2015, after the fall in the oil price from mid-2014 spread from energy borrowers to the rest of the distressed market ([Cambridge Associates, Feb 2016](https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2016/02/Tough-Sailing-for-Event-Driven-Strategies.pdf)). It lost 11.1% in the single month of March 2020. It still ended 2020 up 11.8%.
- **The good years followed a wave of defaults:** 2016, and 2020 to 2021.
- **2008 and 2009 are missing.** The guide's tables start in 2013. The index's returns for the financial crisis, the largest default wave since 1991, were not found, so the chart leaves out the years that would test the strategy hardest.
- **Later years.** The index gained 6.1% from January to August 2024. Full-year figures for 2024 to 2026 were not found. HFR's wider event-driven index returned 11.0% in 2025 and 7.0% a year over the ten years to 2025 ([UBS bulletin, Dec 2025](https://www.ubs.com/global/en/assetmanagement/insights/asset-class-perspectives/hedge-funds/articles/uga-hf-bulletin-dec-2025.html)).

> [!warn] Confidence: C
> The index averages returns that funds choose to report, and funds that fail stop reporting. Eleven years with one mild default wave is a short test of a strategy that depends on default waves. The famous distressed records are exceptions to this average.

## Private credit

**Private credit** is lending by funds instead of banks, in loans that are not traded. The main containers are private debt funds for institutions and **business development companies** (BDCs), a type of fund created by a law of 21 October 1980 that must keep at least 70% of its assets in private or thinly traded US companies and similar holdings ([Investment Company Act, section 55](https://www.law.cornell.edu/uscode/text/15/80a-54)).

**Growth.** The assets of private credit funds grew from about $350 billion in 2012 to more than $2.6 trillion in 2025, which is 7.4 times, or about 17% a year (calculated here). They held about $1.5 trillion of loans to US businesses, about 6% of the debt of non-financial businesses, up from about 1% in 2012. The Federal Reserve added the sector to its national accounts for the first time in September 2026 ([Financial Stability Report, Nov 2026](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf)).
**The debates.**

- **Valuation.** The loans rarely trade, so funds value them with models, often once a quarter. The International Monetary Fund noted that private credit showed smaller markdowns in stress than traded loans to stronger companies ([IMF, 8 Apr 2024](https://www.imf.org/en/Blogs/Articles/2024/04/08/fast-growing-USD2-trillion-private-credit-market-warrants-closer-watch)). A price that does not move is not proof of low risk.
- **Borrowers under strain.** The IMF estimated in 2024 that more than a third of borrowers had interest costs above their current earnings. The Federal Reserve reported in November 2026 that the default rate on private credit loans had risen to the upper end of its short history, with elevated use of **payment-in-kind** (interest added to the loan instead of paid in cash).
- **Withdrawals.** Funds sold to individuals promise limited withdrawals from loans that cannot be sold. In April 2026 a Barings fund limited withdrawals to 5% after investors asked for 11.3% of its shares, and Moody's changed its outlook for US business development companies from stable to negative ([Bloomberg, 6 Apr 2026](https://www.bloomberg.com/news/articles/2026-04-06/barings-private-credit-fund-caps-redemptions-after-11-requested); [Bloomberg, 7 Apr 2026](https://www.bloomberg.com/news/articles/2026-04-07/private-credit-exodus-turns-moody-s-outlook-on-bdcs-to-negative)). The Federal Reserve wrote in November that requests at non-traded BDCs were trending lower but still elevated, with money flowing out on balance.
- **Lending that was hard to see.** The car-parts maker First Brands filed for bankruptcy in September 2025. US prosecutors allege that invoices were inflated, the same assets were pledged to more than one lender and liabilities were hidden. The founder and his brother were indicted in January 2026 and have pleaded not guilty ([US Attorney's release, 29 Jan 2026](https://www.irs.gov/compliance/criminal-investigation/first-brands-executives-charged-with-multibillion-dollar-fraud); [Nelson Mullins, 3 Sep 2026](https://www.nelsonmullins.com/insights/blogs/red-zone/bankruptcy-litigation/first-brands-after-conversion-what-the-collapse-actually-teaches-lenders-and-trade-creditors)).
- **The official view** is watchful and not alarmed. The IMF wrote in 2024 that immediate risks "appear to be limited".

```figure
{
 "kind": "timeline",
 "title": "Private credit under scrutiny, 2024–2026",
 "events": [
  ["8 Apr 2024", "IMF asks for closer watch", "A $2.1 trillion market worldwide, three quarters of it in the United States, with loans valued by model."],
  ["Sep 2025", "First Brands and Tricolor fail", "A car-parts maker and a car lender go bankrupt in the same month. US prosecutors later put First Brands' liabilities at more than $9 billion."],
  ["29 Jan 2026", "Charges at First Brands", "The founder and his brother are indicted on fraud and money laundering conspiracy charges. Both plead not guilty. A third man had pleaded guilty three days earlier."],
  ["Apr 2026", "A cap and a negative outlook", "A Barings fund limits withdrawals to 5% after requests for 11.3%. Moody's changes its outlook for US business development companies to negative."],
  ["1 Sep 2026", "First Brands is liquidated", "The court rejects the company's plan and converts the Chapter 11 cases to Chapter 7."],
  ["13 Nov 2026", "Fed report", "Private credit default rate at the upper end of its short history; withdrawal requests lower but elevated."]
 ],
 "note": "The indictments are charges, not convictions. Both defendants have pleaded not guilty, and no trial outcome was found. The April 2026 entries rest on the headlines and summaries of two Bloomberg reports.",
 "source": "IMF; US Attorney's Office, Southern District of New York; Bloomberg; Federal Reserve",
 "sourceUrl": "https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf"
}
```

One more item from the same Fed report: debt issued to pay for artificial intelligence computing passed $680 billion in the first ten months of 2026, against $130 billion in all of 2023. Part of it is in private credit, where it is harder to count.

## What an individual can and cannot reach

**Within reach: funds.** US mutual funds that specialise in high-yield bonds hold about $290 billion ([Financial Stability Report, Nov 2026](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf)). Two of the best-known exchange-traded funds (ETFs) in the area are HYG and JNK.

| | HYG | JNK |
|---|---|---|
| Manager | iShares | State Street |
| Assets, late Nov 2026 | $17.2 billion | $6.1 billion |
| Yearly fee | 0.49% | 0.40% |
| Bonds held | 1,331 | 1,168 |
| Quoted yield of the bonds | 8.25% | 8.66% |
| Duration | 3.15 years | 3.33 years |

Sources: [iShares](https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf) and [State Street](https://www.ssga.com/us/en/intermediary/etfs/spdr-bloomberg-high-yield-bond-etf-jnk), 25 to 27 November 2026. The two managers define the quoted yield slightly differently. Duration (the sensitivity of the price to interest rates) is explained in the macro primer. HYG held 60% in BB, 32% in B and 7% in CCC bonds.

In a falling stock market a high-yield fund has behaved like a milder share fund, not like cash.

```figure
{
 "kind": "bar",
 "title": "High-yield bond funds in three stock market falls",
 "sub": "Largest fall from a high to a low, percent, on daily closing prices with income reinvested",
 "unit": "%",
 "x": ["2007–09", "2020", "2022"],
 "series": [
  {"name": "HYG", "values": [-34.2, -22.0, -15.8]},
  {"name": "JNK", "values": [-38.5, -22.9, -16.7]},
  {"name": "S&P 500 fund (SPY)", "values": [-55.2, -33.7, -24.5]}
 ],
 "labels": "all",
 "note": "Calculated here. In each fall the bond funds lost about two thirds of what shares lost. HYG took from September 2007 to December 2009 to return to its old high; in 2020 it took until November; after 2022 it took until March 2024. On price alone, without the interest, HYG fell 41.9% in 2007–09. A fund of investment-grade bonds (LQD) fell 21.5% in 2008 and 25.0% from September 2021 to October 2022, when interest rates rose.",
 "source": "Yahoo Finance, adjusted daily closes",
 "sourceUrl": "https://finance.yahoo.com/quote/HYG/history/"
}
```

Over the eighteen calendar years 2008 to 2025 HYG returned 5.1% a year and the S&P 500 fund 11.0% a year. HYG lost money in four of those years: 17.6% in 2008, 5.0% in 2015, 2.0% in 2018 and 11.0% in 2022 (calculated here from Yahoo Finance prices). A fund's quoted yield is what the bonds pay if none defaults. The return is what is left after the ones that do.

The SEC adds a warning: if many investors sell a bond fund at once, the fund may have to sell bonds at a loss ([SEC bulletin](https://www.sec.gov/files/ib_high-yield.pdf)).

```figure
{
 "kind": "compare",
 "title": "Credit: what an individual can and cannot buy",
 "cols": [
  {
   "title": "Within reach",
   "tag": "A brokerage account",
   "items": [
    "High-yield and investment-grade bond ETFs and mutual funds",
    "Listed business development companies, which hold private loans",
    "Single bonds of healthy companies, at a dealer's mark-up",
    "Shares of companies after they leave bankruptcy",
    "Free data: spreads, default studies, court filings, bond trade prices"
   ]
  },
  {
   "title": "Out of reach",
   "tag": "Institutions only",
   "items": [
    "Most distressed bonds: sold under a rule for buyers with $100 million of securities",
    "Leveraged loans and debtor-in-possession loans",
    "Bankruptcy claims bought from suppliers",
    "A seat on a creditors' committee, or a blocking position",
    "Credit default swaps"
   ]
  }
 ],
 "note": "Rule 144A lets unregistered securities be resold only to qualified institutional buyers: institutions that own and invest at least $100 million of securities. Corporate bonds trade between dealers, not on an exchange, and FINRA publishes the trade prices.",
 "source": "SEC Rule 144A; FINRA",
 "sourceUrl": "https://www.law.cornell.edu/cfr/text/17/230.144A"
}
```

A bankruptcy claim is bought privately from a supplier or lender, in large pieces, and so is most distressed debt. What an individual could buy in the Frontier case was the new shares, from May 2021, after the debts had been cut.

## What share traders can take from credit

### Spreads as a gauge for the whole market

A common claim is that credit "leads" shares: that spreads widen before the stock market falls. The table tests it on four falls, using the Fed's monthly GZ spread and daily closes of the S&P 500 (calculated here; S&P 500 from Yahoo Finance).

| Fall in shares | Spread low before | S&P 500 high | Spread peak | S&P 500 low | Which turned first |
|---|---|---|---|---|---|
| 2000–02 (−49%) | Apr 1999, 1.61 | 24 Mar 2000 | Oct 2002, 4.35 | 9 Oct 2002 | Credit at the top, by about a year. Together at the low. |
| 2007–09 (−57%) | May 2007, 1.47 | 9 Oct 2007 | Nov 2008, 7.84 | 9 Mar 2009 | Credit: by five months at the top, by four at the low. |
| 2020 (−34%) | Dec 2019, 1.49 | 19 Feb 2020 | Mar 2020, 3.82 | 23 Mar 2020 | Neither. Both turned in the same weeks. |
| 2022 (−25%) | Jun 2021, 1.18 | 3 Jan 2022 | Jun 2022, 1.94 | 12 Oct 2022 | Together at the top. Credit by four months at the low. |

The detail behind each row:

- **2000.** The spread had risen from 1.61 to 2.47 points by March 2000, while the S&P 500 was still climbing to its high.
- **2007.** The spread jumped from 1.47 in May to 2.14 in July. The S&P 500 made its high on 9 October.
- **2020.** The spread was 1.49 in December 2019 and 1.66 in January. Nothing in it warned of February.
- **2022.** The spread was 1.25 in December 2021, close to its low. Investment-grade bonds then fell as far as shares (the LQD fund lost 25%), which points to rising interest rates and not to fear of default.

```figure
{
 "kind": "line",
 "title": "2007–2009: credit turned first, both ways",
 "sub": "Gilchrist-Zakrajšek credit spread, percentage points, monthly",
 "unit": "pts",
 "x": ["Jan 07", "Feb 07", "Mar 07", "Apr 07", "May 07", "Jun 07", "Jul 07", "Aug 07", "Sep 07", "Oct 07", "Nov 07", "Dec 07", "Jan 08", "Feb 08", "Mar 08", "Apr 08", "May 08", "Jun 08", "Jul 08", "Aug 08", "Sep 08", "Oct 08", "Nov 08", "Dec 08", "Jan 09", "Feb 09", "Mar 09", "Apr 09", "May 09", "Jun 09", "Jul 09", "Aug 09", "Sep 09", "Oct 09", "Nov 09", "Dec 09"],
 "series": [
  {"name": "Credit spread", "values": [1.5, 1.53, 1.59, 1.56, 1.47, 1.63, 2.14, 2.29, 2.25, 2.19, 2.76, 2.85, 3.27, 3.54, 3.77, 3.27, 3.11, 3.44, 3.67, 3.78, 4.78, 7.14, 7.84, 7.66, 6.39, 6.2, 6.32, 5.42, 4.81, 4.17, 3.56, 3.34, 2.98, 2.86, 2.86, 2.42]}
 ],
 "marks": [["Oct 07", "S&P 500 high, 9 Oct"], ["Mar 09", "S&P 500 low, 9 Mar"]],
 "note": "The spread left its low five months before the S&P 500's high. It peaked in November 2008 and had fallen from 7.84 to 6.32 by the month of the S&P 500's low. The high-yield fund HYG shows the same on daily prices: its low was 20 November 2008, and on 9 March 2009 it closed slightly above that low while the S&P 500 fund was 9% below its own November close.",
 "source": "Federal Reserve Board, excess bond premium data file; Yahoo Finance",
 "sourceUrl": "https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv"
}
```

Daily prices of the high-yield funds give the same split for the recent falls (calculated here from Yahoo Finance):

- **2020:** HYG's high was 13 February and the S&P 500 fund's 19 February. Both made their low on 23 March.
- **2022:** highs on 27 December 2021 and 3 January 2022; lows on 27 September and 12 October.
- **2025:** the S&P 500 fund peaked on 19 February, HYG on 28 February, after shares. Both made their low on 8 April. The high-yield spread was 2.68 points at the S&P 500's high and reached 4.61 on 7 April ([FRED](https://fred.stlouisfed.org/data/BAMLH0A0HYM2.txt)).
- **Autumn 2026:** HYG's high was 25 August. The spread rose from 2.60 points on 28 August to 3.12 on 30 September. The S&P 500 made its high on 6 October and was 11.6% lower by 20 November. Here credit turned about six weeks first.

> [!take] What the evidence supports
> - Credit led shares in 2000 and 2007. Both falls began with borrowers: 5.6% of high-yield issuers had already defaulted in 1999, and the mortgage crisis began in 2007. Credit also gave weeks of notice in autumn 2026.
> - It gave no notice in 2020 (the pandemic), in 2022 (rising interest rates) or in 2025 (a sudden shock, with spreads near a three-year low four weeks before the high in shares).
> - At the lows, credit stopped getting worse before shares did in 2008–09 and in 2022.
> - Six episodes is a small sample. Widening spreads have been a reason to look harder. Quiet spreads have not been an all-clear.

The research agrees with the modest version. Gilchrist and Zakrajšek found that the part of the spread not explained by expected defaults is followed by weaker economic activity and lower asset prices ([American Economic Review, 2012](https://ideas.repec.org/a/aea/aecrev/v102y2012i4p1692-1720.html)).

### A company's own bonds

The same question for one company has a mixed answer.

- A study of hourly high-yield bond prices found that shares "do not lead bonds", and that both take in earnings news quickly ([Hotchkiss and Ronen, 2002](https://ideas.repec.org/a/oup/rfinst/v15y2002i5p1325-1354.html)).
- A study of 2000 to 2002 found the opposite order: share returns led changes in CDS and bond spreads ([Norden and Weber, 2009](https://ideas.repec.org/a/bla/eufman/v15y2009i3p529-562.html)).
- CDS prices moved before shares in one case: ahead of bad news, at companies with many lending banks. The authors read it as lenders hedging on private information ([Acharya and Johnson, 2007](https://ideas.repec.org/a/eee/jfinec/v84y2007i1p110-141.html)).

So the bonds are no faster on ordinary news. Their use is different. The price of a company's debt states, in public, how much the lenders expect to get back, and the shares rank below every lender. Frontier's debt was valued at 69 cents on the dollar at the end of 2019 and 58 cents three months later. Unsecured bonds far below face value say that the layer above the shares is not expected to be paid in full. Frontier's shares were removed from Nasdaq ten days after the filing, to trade over the counter instead ([8-K, 17 Apr 2020](https://www.sec.gov/Archives/edgar/data/20520/000114036120009130/brhc10011071-8k.htm)). In the plan they received nothing.

Corporate bond trades are reported to FINRA (the brokers' regulator), which publishes them ([FINRA](https://www.finra.org/investors/investing/investment-products/bonds)).

## What carries over

### Investing (years)

- **A bond fund is not a place to hide.** High-yield funds lost a third in 2007–09 and more than a fifth in under six weeks in 2020. An investment-grade fund lost a quarter in 2021–22. For an investor adding to index funds on a schedule, the risk in a credit fund is smaller than in shares and of the same kind.
- **Yield is not return.** The gap is defaults and falling prices. HYG's 5.1% a year over eighteen years is the measured result of holding bonds whose promised yield was higher.
- **Wide spreads have marked the months near lows.** The three spread peaks since 1996 fell in October 2002, November 2008 and March 2020. Each was within four months of the low in shares. A scheduled buyer who kept buying through those months bought near the bottom. Three cases is a small sample.

### Swing trading (days to weeks)

- **A market-wide filter that is free and daily.** The high-yield spread and the price of HYG against SPY are public. In 2007 and in autumn 2026 they weakened while share indexes still made highs. A swing trader who buys pullbacks in leading shares could test whether results differ when credit is weakening.
- **A check on single names.** For a heavily indebted company, the bond price is a second opinion on a chart setup. Unsecured bonds at 60 cents mean the lenders ahead of the shareholders do not expect to be repaid in full.
- **Event risk has a shape.** A share trading just under a cash bid has $2 of upside and $10 of downside, and the one large move left is the gap if the deal breaks. The same shape applies to any position held into a court ruling or a vote.

> [!test] Two hypotheses to check
> - In a swing trade history, breakout and pullback entries taken when HYG was below its 50-day average had a lower win rate and a lower average R (profit as a multiple of the amount risked) than entries taken when it was above.
> - Among shares that gapped down more than 10% on earnings, companies with high-yield ratings kept falling over the next ten days more often than investment-grade companies.

### Day trading (minutes to hours)

- **Credit moves slowly and says little intraday.** Spreads are daily numbers. Their use to a day trader is as a setting for the day, not as a signal inside it. When spreads were jumping, the S&P 500 fund's average daily range was 6.5% of its price (9 to 23 March 2020) and 6.1% (3 to 10 April 2025), against 0.8% and 1.0% in the Januaries before (calculated here from Yahoo Finance). With a stop placed in proportion to the range, a fixed risk unit (1R) buys about a sixth to an eighth as many shares.
- **Shares of bankrupt companies are a different instrument.** They can keep trading during a Chapter 11 case, as Frontier's did. The queue says what they are: a claim that ranks below every lender, in a process whose plan may cancel them. A 5-minute opening range breakout in such a share is a trade in an option on the court's valuation.

> [!test] Two hypotheses to check
> - In a day trade history, results in R on days when HYG closed down more than 0.5% the day before differ from results on other days, after allowing for the wider ranges.
> - Opening range breakouts in shares priced under $5 with unsecured bonds below 50 cents had larger slippage on stops, in R, than breakouts in other shares at the same price.

## What to check before trusting a claim in this area

1. **The spread used.** Investment grade, high yield and the Fed's blended measure differ by several points. A chart of "credit spreads" that does not name its index cannot be checked.
2. **The history behind a "record".** FRED now shows three years of the ICE indexes. A record needs a source that holds the full series.
3. **How recovery is measured.** The trading price a month after default and the final recovery years later are different numbers, and averages hide a range from nothing to payment in full.
4. **What the default rate counts.** Rates by number of issuers and by dollars differ. S&P counts distressed exchanges as defaults, and they were nearly 60% of the 2024 total.
5. **Whether the price is a traded price.** Private credit and many distressed positions are valued by model. A smooth return line can mean that nothing was marked down.
6. **Whose return it is.** A distressed fund index is an average of funds that chose to report. A famous trade is one position. Neither is the return of the strategy.
7. **Yield against return.** A quoted yield assumes every payment is made.
8. **The lead-and-lag record.** Credit led shares in 2000 and 2007 and did not in 2020, 2022 and 2025. A chart that shows only the first two leaves out half the record.
9. **The legal status.** An allegation, an indictment, a plea and a conviction are different things, and a plan proposed is not a plan confirmed.
10. **The rank of the claim.** For any troubled company the two facts that matter are what is owed ahead of the security and what the business is worth.

## Sources

Sources are linked after each claim.

- **Primary:** the Federal Reserve's Financial Stability Report of November 2026, its excess bond premium data file and its 2009 stress test results; S&P Global Ratings' default study for 2024 and S&P's LossStats recovery study; Frontier Communications' filings with the SEC; the Bankruptcy Code and the US Courts guide; the US Treasury's pages on TARP and its releases of 25 and 27 February 2009; Citigroup's release of 27 February 2009; the US Attorney's release of 29 January 2026 on First Brands; SEC investor bulletins and Rule 144A; the fund pages of iShares and State Street; HFR's Media Reference Guide of September 2024; the academic papers named in the text.
- **Secondary:** the IMF's 2024 article on private credit; Altman and Benhenni's summary of their research; the UBS hedge fund bulletin; two Bloomberg reports of April 2026; a law firm's account of the First Brands conversion; a New York Fed staff report on credit default swap auctions.
- **Calculated for this primer:** bond prices and yields; the expected-loss, capital structure and merger examples; the Frontier figures per $1,000; fund returns and drawdowns from Yahoo Finance prices; the averages of the default and spread series; the lead-and-lag dates.
- **Limits of this research.** Web search stopped after eight queries, so most of the work rests on documents fetched directly. The ICE high-yield spread before late 2023 is no longer public on FRED; its older peaks are marked as not verified. The distressed fund index was found only for 2013 to August 2024; its returns for 2008 and 2009 are missing. In the text of HFR's 2022 table the row labels are shifted against the numbers; the figures used here were assigned by checking that each row's months compound to its yearly and quarterly totals. Frontier's bond price in 2020 is not a quote: it is worked out from the company's disclosure of the market value of all its debt. S&P's recovery study could not be opened a second time, so its figures stand as first read. Of the private credit events of 2025 and 2026, the April 2026 entries rest on Bloomberg's headlines and summaries; reports of fund withdrawals in late 2025 and of record fundraising in 2026 could not be read at the source and were left out. The lead-and-lag evidence covers six episodes.

This is a study of a style of investing. It is not advice to buy or sell anything.
