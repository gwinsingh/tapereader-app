---
title: "Credit primer: who is paid when a company fails, and what bonds know first"
date: 2026-11-29
updated: 2026-12-26
edition: 2
order: 14
tags: [research, primer, investor-styles, credit]
series: investor-styles
short: Credit and distressed debt primer
summary: One phone company from loan to bankruptcy to new shares, told as a queue of people waiting for money. Then the question of a share trader, tested on 53 years of data; when does the bond market know something that the share price does not?
hook: In April 2020 a company owed $17.5 billion and its shares stood at 37 cents. A year later its lenders owned it, and the shares were cancelled.
accent: "#0f5f6b"
accentDark: "#63c3d1"
cover: credit-primer-cover
coverAlt: The extra yield on American company bonds, every month from 1973 to November 2026, drawn as a mountain ridge with its peak in November 2008. Pale red bands mark the big falls in shares. Small lamps mark the months in which the yield gap had jumped. Most lamps stand inside the bands or far from them; two stand just before one.
vault: Studies/30 Investor Styles/10 Primers/Credit and Distressed Debt — Primer
---

> [!short]
> - When a company fails, its money is handed out along a queue. **Lenders with collateral come first, other lenders next, shareholders last.** The place where the money runs out decides who owns the company afterwards.
> - Frontier Communications went through this in 2020 and 2021. Its best-placed lenders kept everything they were owed. Those behind them got about 56 cents on the dollar, mostly in new shares. The old shareholders got nothing.
> - In March 2020 a press report, read here only in a search extract, put Frontier's bonds at 38 cents on the dollar. On paper that is a yield of 39% a year. Few buyers count on it. **The price is an estimate of what will be left.**
> - As a warning for the whole share market, bonds have a poor record. A simple alarm on the [credit spread](def:credit-spread), tried on old data, was lit at the top of **2 of 14 big falls since 1974**. They were the two deepest.
> - For one troubled company it is different. Studies of 1998 to 2015 found that its loans and bonds sometimes moved first, and its shares followed over the next month or two.
> - What carries over: look up the price of the bonds before buying a cheap share. If the lenders do not expect to be repaid, the shareholders stand behind them.

## In March 2020 a phone company stopped paying, and a queue formed

Frontier Communications sold phone lines and internet access in 29 American states. In 2016 it had bought Verizon's landline business in California, Texas and Florida for $10.54 billion, mostly with borrowed money. Customers left. By January 2020 it had lost 1.3 million of its 5.4 million, and it owed $17.5 billion.

About $315 million of interest was due on 15 March 2020. Frontier had the cash and chose to keep it. On 14 April it filed for bankruptcy. These figures come from a [sworn statement by one of its executives](https://docs.cpuc.ca.gov/PublishedDocs/Efile/G000/M338/K276/338276941.PDF), attached to a filing with California's utility regulator.

Everybody who had put money in now stood in line. Follow it through four moments.

```figure
{
 "kind": "machine",
 "title": "One company, four groups waiting for money",
 "sub": "Frontier Communications. The queue runs from top to bottom.",
 "nodes": [
  {"id": "biz", "x": 10, "y": 2, "title": "Frontier", "text": "phone and internet"},
  {"id": "sec", "x": 84, "y": 3, "title": "Front lenders", "text": "owed $6.6bn"},
  {"id": "sup", "x": 84, "y": 34, "title": "Suppliers", "text": "unpaid bills"},
  {"id": "not", "x": 84, "y": 66, "title": "Note holders", "text": "owed $10.95bn"},
  {"id": "sha", "x": 84, "y": 97, "title": "Shareholders", "text": "owed nothing"}
 ],
 "links": [
  {"from": "biz", "to": "sec", "label": "interest", "size": 2, "tone": "in"},
  {"from": "biz", "to": "sup", "label": "bills", "size": 2, "tone": "in"},
  {"from": "biz", "to": "not", "label": "interest", "size": 3, "tone": "in"},
  {"from": "biz", "to": "sha", "label": "dividend", "size": 1, "tone": "in"}
 ],
 "scenes": [
  {"name": "Healthy, 2017", "say": "Interest goes out to every lender, about $1.5 billion a year. Shareholders at the end of the line still get a dividend. It stops in February 2018.", "on": [0, 1, 2, 3], "values": {"sha": "a dividend"}},
  {"name": "Late, March 2020", "say": "Frontier skips $315 million due on its senior notes. The front lenders are still paid. Most of them hold collateral and could have reached for it.", "on": [0, 1], "hot": ["not"], "values": {"not": "interest skipped", "sha": "no dividend since 2018"}},
  {"name": "Bankrupt, April 2020", "say": "The court stops everybody from collecting old debts. The business runs on. Interest continues for the front of the queue, and the note holders negotiate over the company itself.", "on": [0, 1], "hot": ["not"], "values": {"biz": "protected by the court", "not": "waiting", "sha": "waiting"}},
  {"name": "Reborn, April 2021", "say": "The front is paid in full or keeps its loans. The note holders give up $10.95 billion and receive cash, new notes and all the new shares. The old shares are cancelled.", "on": [0, 1, [2, 5]], "hot": ["not"], "values": {"biz": "$10bn less debt", "sec": "paid in full", "sup": "paid in full", "not": "own the company", "sha": "cancelled"}}
 ],
 "note": "Front lenders: the bank loans and the first-lien and second-lien notes, $5.7 billion with collateral, and $0.9 billion lent to subsidiaries. Note holders: the unsecured senior notes. The arrows show who was paid, not exact amounts.",
 "source": "Statement of Carlin Adrianopoli, 15 April 2020, and draft plan, filed with the California Public Utilities Commission; company reports",
 "sourceUrl": "https://docs.cpuc.ca.gov/PublishedDocs/Efile/G000/M338/K276/338276941.PDF"
}
```

The order of the queue is the **capital structure**. A lender with a **lien** has a claim on named assets, as a mortgage bank has on a house. A **senior unsecured** lender has only the company's promise. Shareholders own what is left after all promises are kept.

Now guess what the court approved.

```figure
{
 "kind": "check",
 "title": "Who got what?",
 "items": [
  {"q": "The second-lien notes, $1.6 billion, had collateral but stood behind other secured loans. What did their holders get?", "options": ["Payment in full", "About half", "New shares"], "answer": 0, "why": "They also received interest while they waited. The value of the business reached well past them. In March a press report had put their notes at about 93 cents on the dollar."},
  {"q": "Suppliers with unpaid bills had no collateral. In law, those owed by the parent company stood level with the senior notes. What happened to their bills?", "options": ["The same as the notes", "Paid in full", "Cancelled"], "answer": 1, "why": "A company that wants to live needs its suppliers. The note holders agreed to it. They were about to own the company."},
  {"q": "The senior notes, $10.95 billion. For each $100 owed, how many dollars' worth of cash, new notes and new shares did they get, by the plan's own values?", "min": 0, "max": 100, "step": 1, "unit": "$", "answer": 56, "why": "That was $12 in cash, $7 in new notes and $37 in new shares."},
  {"q": "The share still changed hands at 22 cents in the week after the filing. What did its owners get in the end?", "options": ["Nothing", "One new share for every hundred", "Rights to buy new shares"], "answer": 0, "why": "The agreement with the lenders was public on the day of the filing, and it said so."}
 ],
 "source": "Draft plan and term sheet in the California filing; Frontier's report for June 2021; Westfair Business Journal, April 2020",
 "sourceUrl": "https://docs.cpuc.ca.gov/PublishedDocs/Efile/G000/M338/K276/338276941.PDF"
}
```

The senior notes were the **fulcrum security**: the class where the money runs out. There is too little cash to repay it, so it is paid with the company. Most of what [distressed investors](/research/david-tepper) do is to work out in advance which class that will be, and to buy it.

In January 2026 Verizon [bought all of Frontier](https://www.sec.gov/Archives/edgar/data/20520/000114036126001612/ef20063382_8k.htm), including the lines it had sold ten years earlier.

> [!evidence] Chapter 11 step by step, and the words that appear in every such story
> US law has two main routes. **Chapter 7** closes the business and sells what is there. **Chapter 11** keeps it running while the debts are rewritten ([US Courts](https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics)).
>
> ```figure
> {
>  "kind": "flow",
>  "title": "A Chapter 11 case",
>  "steps": [
>   ["Petition", "The company files. From that moment an automatic stay stops lawsuits, seizures and the collection of old debts."],
>   ["The business runs on", "Management usually stays in charge. The court must approve anything outside ordinary business."],
>   ["New money", "A loan made during the case pays the bills. The court can rank it ahead of older debts."],
>   ["A committee", "Usually the seven largest unsecured creditors. It investigates and negotiates."],
>   ["The plan", "For 120 days, extendable to 18 months, only the company may propose one. It sorts creditors into classes and says what each receives."],
>   ["The vote", "A class accepts with two thirds of its claims by amount and more than half by number."],
>   ["Confirmation", "The court checks that the plan can work and that everybody gets at least what a liquidation would bring. Old debts are cancelled, new shares issued."]
>  ],
>  "source": "United States Courts, Chapter 11 Bankruptcy Basics",
>  "sourceUrl": "https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics"
> }
> ```
>
> - **Subordinated debt:** bonds that have agreed to be paid after the senior ones.
> - **Preferred shares:** shares with a fixed dividend, ahead of ordinary shares and behind all debt.
> - **Debtor-in-possession (DIP) loan:** the new money. Its rank makes it one of the safest loans in the case, and its terms give the lender a say ([Bankruptcy Code, section 364](https://www.law.cornell.edu/uscode/text/11/364)).
> - **Blocking position:** a little more than one third of a class. It is enough to stop that class from accepting.
> - **Absolute priority rule:** a class that objects must be paid in full before any class below it receives anything ([section 1129(b)](https://www.law.cornell.edu/uscode/text/11/1129)).
> - **Cram-down:** the court confirms the plan over the objection of a class. At least one class that is losing money must have accepted, and absolute priority must hold.
> - **Section 363 sale:** assets, or the whole business, are sold during the case. A secured lender may bid with its claim instead of cash, a **credit bid** ([section 363](https://www.law.cornell.edu/uscode/text/11/363)).
> - **Loan-to-own:** buying or making a loan with the aim of ending up with the company.
> - **Prepackaged or pre-arranged plan:** the main creditors sign before the filing. Holders of more than 75% of Frontier's notes had done so.
> - **Distressed exchange:** the company swaps its bonds for new ones worth less, without a court. Rating agencies count it as a default.

## Near 38 cents a bond is no longer a promise, it is an estimate

A bond is a loan cut into pieces that trade. In September 2015 Frontier sold $3.6 billion of notes at 100 cents on the dollar to help pay Verizon. Each $1,000 piece paid 11%, or $110 a year, until September 2025, when the $1,000 would come back.

The payments are fixed, so only the price can move. When it falls, the same $110 costs less and returns more. That return is the [yield](def:yield). In March 2020 a news summary gave their last trade as [38 cents](https://dev.abi.org/node/285185), almost ten points lower than a month before. Its page refuses automated readers, so the price was read here only in a search extract.

```figure
{
 "kind": "custom",
 "module": "credit-primer-bond",
 "title": "Move the price of a real bond",
 "sub": "Frontier 11% notes due 15 September 2025, $1,000, seen from the middle of March 2020",
 "height": 540,
 "alt": "A curve of the yield against the price of the bond. At 100 cents the yield is 11%, at 80 it is 17%, at 60 it is 25%, at 38 it is 39% and at 20 it is 67%.",
 "table": {"head": ["Price, cents on the dollar", "Yield if every payment is made"], "rows": [["100", "11%"], ["80", "17%"], ["60", "25%"], ["38", "39%"], ["20", "67%"]]},
 "data": {},
 "note": "Eleven half-yearly payments and the $1,000 were left. The 100 is the issue price and the 38 a press report, read in a search extract. The others show how the arithmetic runs.",
 "source": "Terms from Frontier's release of September 2015; price from the American Bankruptcy Institute's news summary, March 2020; yields calculated here",
 "sourceUrl": "https://www.sec.gov/Archives/edgar/data/0000020520/000119312515318934/d96982dex991.htm"
}
```

A yield of 39% is a statement of doubt. The same report put the second-lien notes at 93 cents. One company, two prices, and between them the place in the queue where lenders thought the money would end.

The brokers' regulator later published [what each of these notes received](https://www.finra.org/sites/default/files/2023-08/UPC-32-2023-FTRCQ.pdf). So the whole trade can be added up.

```figure
{
 "kind": "hbar",
 "title": "What $380 in the 11% notes turned into",
 "sub": "Dollars, for one $1,000 note bought at 38 cents in March 2020",
 "unit": "$",
 "dp": 0,
 "highlight": ["S&P 500 fund instead, January 2026"],
 "rows": [
  ["Price paid, March 2020", 380],
  ["Received in April 2021, at the plan's values", 581, "$136 cash, $69 notes, $376 shares"],
  ["With the shares at the market, June 2021", 795, "shares now $591"],
  ["With the shares at Verizon's price, January 2026", 1066, "shares now $862"],
  ["S&P 500 fund instead, January 2026", 1043, "same $380, same start"]
 ],
 "note": "The 38 cents is one press report of the last trade, read in a search extract. Each note received 22.4 new shares, valued at $16.81 in the plan, about $26.39 on 30 June 2021 and $38.50 from Verizon on 20 January 2026. Nothing is added for what the cash and the new notes earned after 2021, so the later bars are a little low. No trading costs. The index fund includes dividends.",
 "source": "FINRA notice of 7 August 2023; Frontier's reports for June 2021 and for 2021; Yahoo Finance; calculated here",
 "sourceUrl": "https://www.finra.org/sites/default/files/2023-08/UPC-32-2023-FTRCQ.pdf"
}
```

By June 2021 the buyer had made 2.1 times the money, against 1.6 times in the index. By January 2026 it was about 2.8 times each. If the buyer also paid for interest already built up, it was nearer 2.5. So the debt of a failing company, bought cheaply in a case that went well, did no better than an index fund bought in the same panic. The case was chosen for its documents, and it says nothing about the average.

> [!evidence] How far these prices can be trusted, and the filings behind them
> - **38 and 93 cents** come from a news summary of the American Bankruptcy Institute. It gives a Friday for the first price and a Monday for the second. The missed payment makes 13 and 16 March 2020 the likely dates. It names the bonds only as the $3.6 billion due in 2025, which fits the 11% notes. Its page refuses automated readers, so it was read here only as a search extract. If a buyer also paid for the interest already built up, the cost was about $434 and the later multiples are about an eighth lower.
> - **A cross-check.** Frontier gave the market value of all its debt on 31 March 2020 as $10.1 billion, against $17.5 billion owed ([quarterly report](https://www.sec.gov/Archives/edgar/data/20520/000156276220000173/c520-20200331x10q.htm)). If the debt ahead was worth its full amount, 32 cents are left for the senior notes. At the end of 2019 all the debt together was valued at 69 cents, three months later at 58.
> - **Lower still.** On 5 May 2020 the cheapest of the notes that could be used to settle insurance on Frontier stood near 25 cents ([Creditflux](https://www.creditflux.com/Funds/2020-05-05/Frontier-CDS-auction-final-list-points-to-75-cent-payout), summary).
> - **What all senior notes got:** $1,313 million in cash, $750 million in new notes and 244.4 million shares put at $4,108 million, for $10,949 million of notes ([report for June 2021](https://www.sec.gov/Archives/edgar/data/20520/000156276221000309/fybr-20210630x10q.htm)). That is 56 cents. The 11% notes got slightly more, 58 cents, because more interest had built up on them.
> - **The share price of June 2021** is worked out from the company's own statement that shares held by outsiders were worth $6.45 billion ([annual report for 2021](https://www.sec.gov/Archives/edgar/data/20520/000002052022000004/fybr-20211231x10k.htm)). It is a lower limit.
> - **The share before the filing** stood at 37 cents, against a peak of $125.70 in February 2015, both adjusted for a later share consolidation (sworn statement, above). The price of 22 cents is from the [Westfair Business Journal](https://westfaironline.com/?p=123749).
> - The plan put the value of the business at $10.5 to $12.5 billion. That gap of $2 billion is about half of what all the senior notes were worth at 38 cents.

> [!more] How distressed investors work, and what they have earned
> 1. **Find sellers who have no choice.** Many insurers and funds may not hold defaulted or low-rated debt. Bond prices fell 38.5% on average in the six months before a default ([Altman and Benhenni, 2019](https://blogs.law.ox.ac.uk/business-law-blog/blog/2019/01/anatomy-distressed-debt-markets)).
> 2. **Value the business** as it will be with less debt.
> 3. **Find the fulcrum.** Run that value down the queue and see where it stops.
> 4. **Buy that class**, often enough of it to block a bad plan. A third of Frontier's senior notes was $3.6 billion of face value.
> 5. **Work the case**, then hold or sell the new shares.
>
> The valuation is everything. Take an invented company with a $300 million secured loan and $400 million of senior bonds, bought at 30 cents. If the business proves to be worth $350 million, the bonds receive 12.5 cents and the buyer loses 58%. At $450 million they receive 37.5 cents and the buyer gains 25%. At $600 million the gain is 150%.
>
> **The averages.** Defaulted bonds held from default to the end of the case returned 11.1% a year from 1987 to 2016. Senior unsecured bonds returned 17.4%, subordinated bonds lost 2.4% a year, and defaulted loans returned 2.8% (Altman and Benhenni).
>
> **The funds.** An academic index of distressed-debt hedge funds, kept by the business school EDHEC, returned 8.9% a year from 1997 to 2008, against 2.9% for an old junk-bond fund and 3.3% for an S&P 500 fund. From 2009 to 2020 the order turned round: 7.0% for the distressed funds, 9.3% for the junk-bond fund and 14.9% for the S&P 500 fund. In 2008 the index lost 21%, the same as the junk-bond fund. Its worst fall was 23%, from October 2007 to February 2009 (calculated here from the copy in an [open-source package](https://github.com/braverock/PerformanceAnalytics/blob/master/man/edhec.Rd), used there with EDHEC's permission, which ends in May 2021). Funds choose to report to such an index, and those that fail stop reporting, so the real average was lower.
>
> **Why it is hard.** The value is an opinion until a court settles it. Cases take a year or several. Holders who sit on the committee see private information and may be barred from trading. The famous records are the exceptions.

## The rating says how often, the queue says how much

Agencies such as S&P and Moody's grade borrowers. Grades down to BBB− are called **investment grade**. Everything below is **high yield**, or junk. Many big investors may only hold the first kind, so a company that slips across the line loses many of its lenders at once.

The grades have sorted companies well on average.

```figure
{
 "kind": "bar",
 "title": "One step down the ladder, five times the failures",
 "sub": "Percent of borrowers rated by Fitch that defaulted within three years, worldwide, rated between July 2001 and January 2021",
 "unit": "%",
 "x": ["A", "BBB", "BB", "B", "CCC to C"],
 "xName": "Rating",
 "series": [{"name": "Defaulted within three years", "values": [0.21, 0.46, 2.39, 8.19, 38.7]}],
 "labels": "all",
 "note": "Average of 40 half-yearly groups. Each borrower counts once in a group, whatever its size, and half if its rating was withdrawn. The scale also covers banks, insurers and governments. Fitch's own definition of default. AAA and AA are left out: the supervisors found too few of them. The last bar is calculated here from their counts. Junk starts at BB.",
 "source": "European supervisory authorities (EBA, ESMA, EIOPA), draft mapping report on Fitch, November 2023, figures 10 to 12",
 "sourceUrl": "https://www.eba.europa.eu/sites/default/files/2023-11/2131cdd7-9076-4580-99dd-04c9d83d62d7/amended_draft_mapping_report_-_fitch.pdf"
}
```

How often is half the question. How much comes back depends on the place in the queue.

```figure
{
 "kind": "hbar",
 "title": "What lenders got back after a default",
 "sub": "Percent of the amount owed, average of 1,449 defaulted loans and bonds of US companies, 1987 to 2009",
 "unit": "%",
 "highlight": ["Senior unsecured bond"],
 "rows": [
  ["Bank credit line", 82],
  ["Term loan", 70],
  ["Senior secured bond", 59, "a claim on named assets"],
  ["Senior unsecured bond", 53, "Frontier's notes"],
  ["Senior subordinated bond", 29],
  ["Subordinated bond", 26],
  ["Junior bond", 18, "only 17 cases"]
 ],
 "note": "Final recovery at the end of the case, discounted for the time spent waiting. Each loan or bond counts once, whatever its size. Only companies with more than $50 million of debt and enough public data. Single cases run from nothing to payment in full.",
 "source": "Qi and Zhao, Office of the Comptroller of the Currency, Working Paper 2011-2, table 1, from Moody's recovery database",
 "sourceUrl": "https://www.occ.gov/publications-and-resources/publications/economics/working-papers-archived/pub-econ-working-paper-2011-2.pdf"
}
```

Put the two together and a lender knows what to charge. Edward Altman of New York University put the average default rate of junk bonds since 1971 at [3.4% of the dollars outstanding a year](https://rpc.cfainstitute.org/blogs/enterprising-investor/2016/edward-altman-the-benign-credit-cycle-is-in-extra-innings/), in a talk of 2016. If about half the money is lost each time, that costs 1.7 points a year. The extra yield over government bonds, the **credit spread**, has to cover it. By his count it had averaged 5.4 points since 1981. The rest pays for bad years, for bonds that are hard to sell, and for fear. In November 2026 the Federal Reserve called the spread of junk bonds [low by past standards](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf).

> [!evidence] Defaults come in waves
> - Of the borrowers that Fitch rated as junk in January 2005, 0.7% defaulted within three years. Of those rated in July 2008 it was 12.5%, the highest of the 40 groups. Over all groups it was 7.0%, or a little over 2% a year (calculated here from the counts in the [supervisors' report](https://www.eba.europa.eu/sites/default/files/2023-11/2131cdd7-9076-4580-99dd-04c9d83d62d7/amended_draft_mapping_report_-_fitch.pdf)).
> - Among borrowers rated BBB or better the worst group was that of July 2007, with 1.3%.
> - Many defaults never reach a court. A swap of old bonds for new ones worth less counts too.
> - Rates by number of companies and by dollars differ, and so do recoveries measured a month after default and at the end of the case. Altman's average price just after default was 46 cents. The 53 cents for senior unsecured bonds in the figure is the value at the end of the case.
> - In the [recovery study](https://www.occ.gov/publications-and-resources/publications/economics/working-papers-archived/pub-econ-working-paper-2011-2.pdf) the place in the queue mattered most. Its authors gave each debt a score: the share of the company's debt that ranked below it, plus half of what stood level with it. The 327 debts with a score above 71% got back 91% on average, the other 1,122 got 46%.
> - The recovery figures end in 2009. No newer table by rank was found that may be reproduced.

> [!more] The size of these markets, and the bonds an individual can buy
> In mid-2026 American companies owed $8.6 trillion in investment-grade bonds, $1.7 trillion in junk and unrated bonds, $1.6 trillion in **leveraged loans** (loans to companies with much debt, sold on by banks to funds) and $1.5 trillion in private credit. Public shares were worth $93.6 trillion ([Federal Reserve, November 2026](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf), table 1.1).
>
> **Within reach:** bond funds, bonds of healthy companies at a dealer's mark-up, listed funds that hold private loans, and the new shares of a company after its bankruptcy. **Out of reach:** most distressed bonds, which are sold under [a rule for institutions with $100 million of securities](https://www.law.cornell.edu/cfr/text/17/230.144A), leveraged loans, committee seats and credit default swaps.
>
> The two best-known junk-bond funds are [HYG](https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf) ($17.2 billion, yearly fee 0.49%) and [JNK](https://www.ssga.com/us/en/intermediary/etfs/spdr-bloomberg-high-yield-bond-etf-jnk) ($6.1 billion, 0.40%), both in late November 2026. HYG's bonds then yielded 8.25%. From 2008 to 2025 the fund returned 5.1% a year, against 11.0% for an S&P 500 fund. A quoted yield counts every promised payment. The return is what is left after the ones that failed.

## Insurance on a bond is the same doubt, sold by itself

A [credit default swap](def:cds) lets one side insure a bond and the other side collect a yearly premium. The buyer need not own the bond. The premium is close to a credit spread under another name. When a company defaults, an auction usually decides what its bonds are still worth, and the insurer pays the rest.

```figure
{
 "kind": "stack",
 "title": "The bond and its insurance always add up to 100",
 "sub": "Cents per dollar of face value",
 "unit": "¢",
 "bars": [
  {"name": "Lehman Brothers, auction of 10 October 2008", "parts": [["The bond is still worth", 8.6], ["The insurer pays", 91.4]]},
  {"name": "Frontier, estimate of 5 May 2020", "parts": [["The bond is still worth", 25.5], ["The insurer pays", 74.5]]}
 ],
 "note": "For Frontier this is the payout suggested by the cheapest eligible notes a week before its auction. The auction then paid slightly less; the exact figure was not found. A year later holders of the notes had received 56 cents by the plan's values.",
 "source": "Federal Reserve Bank of New York, Staff Report 372; Creditflux, May 2020",
 "sourceUrl": "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr372.pdf"
}
```

[Michael Burry](/research/michael-burry) and [Bill Ackman](/research/bill-ackman) made their best-known profits with insurance of this family, bought while it was cheap. Ackman's covered hundreds of companies, and he sold it when the premium jumped, before any payout. Burry's covered slices of mortgage bonds, where payments follow the losses as they come and no auction is needed.

## The alarm was on at the top of two of the last fourteen big falls

"Credit leads shares" is an old saying, and it can be tested. The Federal Reserve publishes a [monthly spread](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv) for the bonds of American companies since January 1973. Give it a light. It comes on when the spread stands half a point above its lowest month of the past year. Then look at every fall of 15% or more in the S&P 500.

```figure
{
 "kind": "custom",
 "module": "credit-primer-alarm",
 "title": "Set the alarm yourself",
 "sub": "Credit spread, percentage points, January 1973 to November 2026. Red bands: falls of the S&P 500 of 15% or more.",
 "height": 640,
 "alt": "The credit spread since 1973 with fifteen big falls of the share market. With the light set at half a point it came on 16 times. Three of those were followed by a further fall of 15% within a year. It was on at the top of two of fourteen falls, 2000 and 2007, and never came on in five.",
 "table": {"head": ["Rise that lights it", "Times it came on", "Further fall of 15% within a year", "On at the top, of 14", "Never on, of 14"], "rows": [["0.30 points", "16", "4", "4", "3"], ["0.40", "17", "5", "4", "4"], ["0.50", "16", "3", "2", "5"], ["0.75", "11", "3", "1", "7"], ["1.00", "9", "3", "0", "10"]]},
 "data": {},
 "note": "A rule run on old data, in a file that is revised every month. A new alarm needs six dark months before it. A fall ends when the index has closed 25% above its low. The fall of 1973 began before the light could be tested. Prices without dividends.",
 "source": "Federal Reserve Board, excess bond premium file, read 26 December 2026; Yahoo Finance; calculated here",
 "sourceUrl": "https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv"
}
```

The light came on 16 times. Three times shares fell another 15% within a year. That is 19%, and for a month picked at random it is also 19%.

Turn the dial and the count moves. Half a point was not fixed in advance: several settings were tried on the same history, and this one gives fewer hits than its neighbours. At 0.45 points it is 5 of 16. Counting every lit month, 30% were followed by such a fall, against 16% of the dark ones, but they come in long blocks from the same few crises. So few cases cannot tell a weak signal from none. This is history, and no signal to trade on.

It was on at the top in 2000 and 2007. It had come on about a month before the first and ten weeks before the second, and those became the two deepest falls of the fourteen. In 1987, 1990 and 2010 the spread was at its lowest in a year in the very month shares peaked. In 2020 and 2022 the light came on when most of the fall was over. In 2025 it never came on.

Nine of the 16 alarms rang when shares were already at least 10% down. A year after an alarm shares were higher in 12 of 16 cases, by 16% on average, give or take 4.5. The average for any month was 10%, so that is no proof of anything. Nothing in it supports selling because of the light.

What the light does describe is the weather. In lit months the S&P 500 moved a median of 4.8% over the following month, up or down. In dark months it was 2.4%.

And today? In May 2026 the spread was 0.83 points, the lowest since 1984. By November it had risen to 1.08. That is half the way to an alarm. By 15 December the S&P 500 had fallen 11.8% from its October high, and the light, on the last reading, was dark. By 24 December shares had won back more than half of that.

> [!evidence] The limits of this test, the misses one by one, and what research says
> - **The file is kinder than life.** It is revised every month and appears with a delay. It was first published in 2016. Nobody could have used it in 1974 or 2000 in this form. Acting one month later, to allow for the delay, leaves 3 of 16 alarms and 2 of 14 tops.
> - **The rule was chosen for this note, and so were its numbers, after looking at the data.** With 0.30 to 1.00 points there are 9 to 17 alarms, 3 to 5 are followed by a further fall of 15%, and the light is on at 0 to 4 of the 14 tops. One year is also a short window. The alarm of February 2000 counts as a miss, although shares stood 43% lower in October 2002. One of the extra tops, February 2020, counts a month-end reading taken after the fall had begun.
> - **The sample is small.** Fourteen falls and 16 alarms cannot separate a weak signal from none. The 125 lit months, at 30%, are not 125 separate cases.
> - **Why the misses.** The light was dark at the top in 1976, two falls of 1980, 1987, 1990, 1998, 2010, 2011, 2018, 2020, 2022 and 2025. A crash inside the share market (1987), a pandemic (2020), rising interest rates (2022) and a tariff shock (2025) did not begin with borrowers. Before the falls of 2000 and 2007 lenders were already worried: the spread rose from 1.35 points in July 1998 to 2.12 in February 2000, and the mortgage crisis was under way by the summer of 2007.
> - **At the bottom credit was sometimes earlier.** The spread peaked in November 2008, four months before shares made their low, and in June 2022, four months before the last low.
> - **A quicker clock gives no clear answer either.** From June 2007 to December 2026 there were 558 days on which the S&P 500 fund was above its 50-day average while junk bonds were weak against Treasuries of similar length. Over the next 20 trading days shares lost 0.2% on average, give or take 0.9. On days when both were strong they gained 0.9%, give or take 0.3. The difference points the way the saying does and is within chance.
> - **The published case for spreads is about the economy.** Gilchrist and Zakrajšek found that the part of the spread not explained by expected defaults is followed by weaker activity and lower asset prices ([2012](https://ideas.repec.org/a/aea/aecrev/v102y2012i4p1692-1720.html)).
> - **Any claim about "record" spreads needs its index named.** The free history of the best-known junk index now covers three years. Its older peaks could not be checked here.

> [!more] What a junk-bond fund did in the big falls
> High-yield funds behaved like milder share funds. With income included, HYG fell 34% in 2007 to 2009, 22% in 2020, 16% in 2022 and 5% in 2025. The S&P 500 fund fell 55%, 34%, 24% and 19%. In the first three the bond fund lost about two thirds as much. A fund of investment-grade bonds (LQD) lost 25% from 2021 to 2022, when interest rates rose (Yahoo Finance prices, calculated here). In autumn 2026 HYG made its high on 25 August, six weeks before the S&P 500, and has fallen only 3% since at worst.

## For one troubled company, the lenders have sometimes known first

So the share market as a whole gets little warning. One company is another matter, because its lenders see things its shareholders do not. A bank in a loan syndicate receives private monthly figures.

Two finance professors compared the prices of such loans with the shares of the same companies from 1998 to 2015. Shares of companies whose loans had just risen went on to beat those whose loans had just fallen, [by about 2% in the next month](https://aeaweb.org/conference/2018/preliminary/paper/n8QS3R8a), before trading costs. The loan prices were printed every week in the Wall Street Journal, and it made no difference. The effect vanished in shares held by funds that also traded loans ([published version](https://ideas.repec.org/a/oup/rfinst/v33y2020i8p3766-3803..html)).

A second study looked at company results. After an earnings report, the reaction of the bonds told something about the share over the [following 60 days](https://www.fa-mag.com/news/bond-investors-smarter-than-stock-pickers--study-finds-33945.html). The effect came from [junk-rated companies](https://ideas.repec.org/a/eee/jaecon/v64y2017i1p167-182.html), and it was stronger where the bonds trade often.

On ordinary news the bonds are no faster. One study of junk bonds found neither market ahead, and [another found shares ahead](https://ideas.repec.org/a/bla/eufman/v15y2009i3p529-562.html). All of this rests on data that end in 2015 or before. No test of the years since was found.

There is a simpler use that needs no speed. The price of the debt says in public where lenders expect the money to end. A share can only be worth something if everyone ahead of it is paid. At 38 cents on the bonds, a buyer of the share is betting that the lenders are wrong by more than $6 billion.

**They can be wrong.** Hertz filed for bankruptcy in May 2020. Some of its bonds had averaged [under 10 cents](https://www.bloomberg.com/opinion/articles/2021-04-22/how-left-for-dead-hertz-bonds-returned-1-000) early that month. Its shares went from $0.40 on 26 May to [$5.53 two weeks later](https://lawreview.uchicago.edu/online-archive/hertz-maneuver-and-limits-bankruptcy-law), which many commentators called irrational. Then people travelled again, and rival investors bid for the company. The winning plan paid the bonds in full and gave shareholders [about $8 a share](https://www.businesslive.co.za/bd/companies/2021-06-30-hertz-set-to-soar-as-it-leaves-bankruptcy-behind/) in cash, new stock and rights.

The queue still held. Shareholders were paid because everyone before them had been. When it turned out that the bond holders were owed more interest, the courts made Hertz pay [over $320 million more](https://www.ttnews.com/articles/hertz-supreme-court-bid-loss), a ruling the Supreme Court left standing in January 2026.

> [!evidence] The studies side by side, and where to find a bond's price
> | Study | Data | Who moved first |
> |---|---|---|
> | [Hotchkiss and Ronen, 2002](https://ideas.repec.org/a/oup/rfinst/v15y2002i5p1325-1354.html) | hourly prices of junk bonds | Neither. Both took in earnings news quickly |
> | [Norden and Weber, 2009](https://ideas.repec.org/a/bla/eufman/v15y2009i3p529-562.html) | shares, bonds and default swaps, 2000 to 2002 | Shares |
> | [Acharya and Johnson, 2007](https://ideas.repec.org/a/eee/jfinec/v84y2007i1p110-141.html) | default swaps and shares | Swaps, before bad news, at companies with many bank lenders |
> | [Even-Tov, 2017](https://ideas.repec.org/a/eee/jaecon/v64y2017i1p167-182.html) | bonds and shares after earnings, 2005 to 2014 | Bonds, for junk-rated companies with liquid bonds |
> | [Addoum and Murfin, 2020](https://ideas.repec.org/a/oup/rfinst/v33y2020i8p3766-3803..html) | syndicated loans and shares, 1998 to 2015 | Loans, by about a month |
>
> The figure of 2% a month for the loan study is from a 2017 draft: 2.1% to 2.3% with every share counted equally, 1.4% to 1.6% weighted by size, and above 1% in the weaker second half of the sample. The portfolio changed 81% of its shares each month. A round trip that costs 0.44% is enough to blur the size-weighted result.
>
> **Prices.** Trades in American corporate bonds are reported to FINRA, the brokers' regulator, which [shows them free of charge](https://www.finra.org/investors/investing/investment-products/bonds). Loan prices are sold by data firms. A bond trades rarely, so check the date of the last trade and its size. Compare bonds of the same rank.
>
> **Other shareholders who were paid.** American Airlines, General Growth Properties and PG&E are the usual examples (University of Chicago Law Review, above). They are remembered because they are rare.

> [!more] Banks have a queue too, and in 2009 the government joined it
> A bank is financed in more layers: deposits, senior bonds, subordinated bonds, preferred shares, ordinary shares. Regulators ask for a minimum of **capital**, the layers at the bottom that take losses first.
>
> - In October 2008 Congress authorised $700 billion for a rescue, the Troubled Asset Relief Program, later cut to $475 billion ([US Treasury](https://home.treasury.gov/data/troubled-asset-relief-program)). About $205 billion went into preferred shares of 707 banks. The government now stood ahead of the ordinary shareholders. A rescue tends to protect the queue from the top down. Shareholders may be wiped out, or **diluted**: so many new shares are issued that the old ones are a smaller part of the bank.
> - Citigroup was rescued a second time in [November 2008](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20081123a.htm), Bank of America in [January 2009](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20090116a.htm).
> - On [25 February 2009](https://home.treasury.gov/news/press-releases/tg40) the Treasury named its terms for new capital: preferred shares that a bank could turn into ordinary shares at 10% below the price before 9 February. Two days later it agreed to turn up to $25 billion of its Citigroup preferred shares into ordinary ones [at $3.25](https://home.treasury.gov/news/press-releases/tg41).
> - Citigroup closed at $1.02 on 5 March and Bank of America at $3.14 on 6 March 2009. The market was pricing the end of the queue at almost nothing.
> - On 7 May the [stress tests](https://www.federalreserve.gov/newsevents/pressreleases/files/bcreg20090507a1.pdf) put a number on the hole: 10 of 19 banks needed $74.6 billion, $33.9 billion of it at Bank of America. That day its share closed at $13.51.
> - By September 2023 the Treasury counted $443.5 billion paid out and $443.1 billion collected.
>
> For a buyer the question was the usual one, how far down the queue the value reaches. The answer was political. The trade made on this ground is told in the note on [David Tepper](/research/david-tepper).

> [!more] The cousin of the distressed trade: betting that a takeover closes
> A buyer offers $50 in cash. The share jumps to $48, because the deal may fail. Someone who buys at $48 makes $2 if it closes and loses $10 if it breaks and the share returns to $38. Nine deals that close and one that fails leave $8. Eight and two lose $4 (an invented example). The price of $48 puts the chance of success at 83%.
>
> A study of 4,750 mergers from 1963 to 1998 found about 4% a year above what the risk explains, and a weak point: the strategy ignores the market in normal times and falls with it in sharp declines, like selling insurance against a crash ([Mitchell and Pulvino, 2001](https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2135-2175.html)). **Merger arbitrage** and distressed debt are both called **event-driven** investing. Spin-offs and activists are in the [hedge fund primer](/research/hedge-fund-equity-primer).

## Private credit is a loan with no price to watch

Everything so far relies on a price that strangers can see. A growing share of lending has none. **Private credit** is money lent by funds directly to companies and then held. American businesses owed such lenders [about $1.5 trillion at the end of 2025](https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf), 6% of the debt of non-financial businesses. In 2012 it was 1%.

The lender values the loan itself, mostly with a model. Some of these funds are listed as **business development companies**, so there the two opinions can be compared.

```figure
{
 "kind": "tiles",
 "title": "Two opinions about the same loans",
 "tiles": [
  ["96%", "of cost", "where the funds valued their investments in autumn 2026, against 98% a year before"],
  ["26 of 45", "listed funds", "traded below 70% of the value they reported, at the start of December 2026. At the start of 2025 it was 3."],
  ["5.8%", "default rate", "Fitch's count for US private credit over the year to November 2026, down from 6.2% a month before"],
  ["84%", "of those defaults", "were interest postponed or paid with more debt (44%) and loans extended under stress (40%)"]
 ],
 "note": "A discount in the share price can reflect fees, borrowed money and fear as well as doubt about the loans.",
 "source": "Reuters round-up of 24 December 2026, citing Morningstar DBRS and Fitch",
 "sourceUrl": "https://srnnews.com/private-credit-roundup-as-2026-closes-redemptions-ease-and-loan-stress-rises/"
}
```

**Known.** Strain is rising among borrowers. In the third quarter of 2026 loans of $2.7 billion were restructured in private, more than twice the sum of the quarter before, and lenders were expected to recover 51%. Investors have asked for money back faster than funds allow. At one large Apollo fund the requests came to 13.3% of the shares in the fourth quarter, and it pays out 5%. Across four large managers new requests have since fallen for two quarters.

**Not known.** Whether the 96% is right. The shares do not settle it, because most of these funds borrow: where a fund owes as much as its shareholders own, a share at 70% of reported value means a doubt of about 15% on the loans. How these loans behave in a deep recession, because the market was small in the last one. How much the same borrower owes elsewhere. The Federal Reserve added the sector to its national accounts only in September 2026, and calls its record of defaults short.

> [!evidence] First Brands, the withdrawals of 2026 and what officials say
> - **First Brands**, a maker of car parts, filed for bankruptcy in September 2025. US prosecutors allege that invoices were inflated and the same assets pledged to more than one lender, and put its liabilities above $9 billion. The founder and his brother were indicted in January 2026 and have pleaded not guilty. A third man pleaded guilty ([US Attorney's release](https://www.irs.gov/compliance/criminal-investigation/first-brands-executives-charged-with-multibillion-dollar-fraud)). On 1 September 2026 the case was converted to a liquidation ([Nelson Mullins](https://www.nelsonmullins.com/insights/blogs/red-zone/bankruptcy-litigation/first-brands-after-conversion-what-the-collapse-actually-teaches-lenders-and-trade-creditors)). No trial result was found.
> - **Withdrawals.** In April 2026 a Barings fund limited them to 5% after requests for 11.3% ([Bloomberg](https://www.bloomberg.com/news/articles/2026-04-06/barings-private-credit-fund-caps-redemptions-after-11-requested), headline), and Moody's lowered its outlook for American business development companies to negative. The bank TD Cowen estimates that new requests at four big managers fell 63% in the third quarter and 10% in the fourth.
> - **Interest paid with more debt.** This is called **payment-in-kind**. The data firm Octus counted 50 borrowers with $2.9 billion in loans that switched to it in the third quarter of 2026, against 32 with $1.3 billion in the first.
> - **The official view.** The Federal Reserve's November report says the limits on withdrawals have kept the process orderly. The [IMF](https://www.imf.org/en/Blogs/Articles/2024/04/08/fast-growing-USD2-trillion-private-credit-market-warrants-closer-watch) noted in 2024 that private loans showed smaller markdowns in bad times than traded loans to stronger companies. A price that does not move is no evidence of safety.
> - **The market's verdict in one number.** A fund of listed business development companies (BIZD) fell 27% in price from the start of 2025 to 24 December 2026. With its large dividends counted it lost 11% (Yahoo Finance, calculated here).

## What carries over: look at the debt behind the share

**Day trading.** Credit says little inside a day. It says something about the size of the swings. When spreads were jumping, the S&P 500 fund's average daily range was 6.5% of its price (9 to 23 March 2020) and 6.1% (3 to 10 April 2025), against 0.8% and 1.0% in the Januaries before. With a stop in proportion to the range, the same money at risk buys about a sixth to an eighth as many shares. A share can go on trading during its company's bankruptcy, as Frontier's and Hertz's did. A court document can end it on any day.

**Swing trading.** A cheap share in a company with heavy debt has a second chart, and it is free to look up. Senior unsecured bonds far below 100 say that the class ahead of the shareholders expects a loss. After an earnings report from a junk-rated company, a bond that falls while the share holds is worth a note in the log. As a filter for the whole market, credit has so far shown no clear advantage.

**Investing.** A junk-bond fund is a milder share fund and no shelter from one. Yield is what is promised, and the return is what arrives. For someone who buys an index on a schedule, the three highest peaks of the spread since 1996 came in October 2002, November 2008 and March 2020, all within four months of the low in shares. Three cases prove nothing, but the light was a poor reason to stop buying.

> [!test] Four things to measure
> - **The second chart.** For each swing trade in a junk-rated company, note the price of its senior unsecured bonds on the day of entry. Compare the average R of trades with bonds above 90 and below 70. No published number exists to beat.
> - **After earnings.** Among junk-rated companies, sort by the bond's move in the two days after the report, and follow the share for 60 trading days. The claim to test is Even-Tov's; the data since 2015 are the interesting part.
> - **The market filter.** Do breakouts taken while HYG is under its 50-day average do worse? For the index itself the gap was 1.1 points over 20 days, within chance. A filter needs to beat that in R, after costs.
> - **The weather.** Are losses beyond the planned 1R larger in lit months? The index moved twice as much in them, so position size should already have shrunk by half.

> [!evidence] Seven questions for any claim about credit
> 1. **Which spread?** Investment grade, junk and the Federal Reserve's blend differ by several points.
> 2. **What was known on the day?** Many series are revised or published late.
> 3. **Which recovery?** The price a month after default, or the final payment years later?
> 4. **What counts as a default?** Are swaps agreed out of court included?
> 5. **Is the price a trade or a model?**
> 6. **How much stands ahead of this security, and what is the business worth?** For a troubled company these two numbers are most of the answer.
> 7. **Is it an allegation, a charge, a plea or a conviction?** And is the plan proposed or confirmed?

> [!evidence] Sources, methods and limits
> - **New in this edition:** the draft plan and sworn statement in Frontier's filing with the California regulator; FINRA's table of what each Frontier note received (its columns run together, and the row for the 11% notes was matched by their two unregistered copies, which show the same cash); a quoted price for the notes; the test of the spread as an alarm; the daily test; default rates from the European supervisors and recoveries from the US bank regulator; the loan and earnings studies; Hertz; the figures on private credit up to 24 December 2026.
> - **The Frontier plan** quoted here is the draft of May 2020. The court confirmed the final version in August 2020 and it took effect on 30 April 2021. The amounts paid are from the later reports.
> - **Not opened:** pages that refuse automated readers. The price of 38 cents, Creditflux on the insurance auction, and Bloomberg on Hertz and Barings were read as search extracts or summaries.
> - **Distressed funds after May 2021:** no yearly returns that may be shown in public were found.
> - **Not in the test:** costs, taxes, dividends, and any judgment by a person. The rules ran by themselves.
>
> This is a study of a style of investing. It is not advice to buy or sell anything.
