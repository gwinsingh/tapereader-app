---
title: "David Tepper: he bought banks on a rescue plan nobody ever used"
date: 2026-11-29
updated: 2026-12-26
edition: 2
order: 15
short: David Tepper
tags: [research, profile, investor-styles, credit]
series: investor-styles
summary: In February 2009 the US Treasury published the terms of a bank rescue, Bank of America fell another 39%, and David Tepper bought. His firm made about $7bn that year. This note replays the days, counts what followed 43 official rescues since 1998, and asks when a policy step is a floor and when it is only a headline.
hook: The government named a price for bank shares. The market fell to half of it. When is a rescue a floor, and when is it a headline?
accent: "#1f6b4a"
accentDark: "#7fcfa4"
cover: david-tepper-cover
coverAlt: Bank of America's share price through 2009 as one line. A second, level line at $6.24 starts on 25 February, the day the Treasury published its terms. The coloured area between them is the three weeks in which the share stood below the price in the paper.
vault: Studies/30 Investor Styles/20 Profiles/David Tepper
---

> [!short]
> - On 25 February 2009 the US Treasury published terms that worked out at **$6.24 a share** for Bank of America. The share closed at $5.16, and seven sessions later at **$3.14**. David Tepper was buying.
> - His hedge fund returned about **132%** that year, by press reports. The programme he relied on closed in November 2009 **without having paid out a dollar**.
> - His worst trade also had a published rescue behind it. The International Monetary Fund approved money for Russia in July 1998. Russia defaulted four weeks later.
> - This note lists 43 official rescues since 1998. After **27 of them** the share index closed more than 5% lower within three months. Buying a strong day with a rescue behind it did not clearly beat buying any other strong day after a fall.
> - His firm, Appaloosa, lost a quarter or more in three separate years. It had borrowed little, and it was still there for the year after.
> - What carries over is the question he asks of a rescue: **who is saved, with what money, at what price, and can I sit through being early?**

## The government put a price on paper, and the shares fell another 39%

In the last week of February 2009 the talk was of taking over America's largest banks. On the 23rd the economist Paul Krugman called for it in his newspaper column, and he could cite Alan Greenspan, the former head of the central bank, on his side ([Newser's summary, 23 Feb 2009](https://www.newser.com/story/51559/stop-stalling-and-nationalize-bailout-banks-krugman.html)). A takeover would normally leave the old shareholders with nothing.

Two days later the Treasury published the terms on which it would put new capital into the banks. It would receive preferred shares, which rank ahead of ordinary ones. The bank could turn them into ordinary shares "at a 10 percent discount to the price prevailing prior to February 9th" ([US Treasury, 25 Feb 2009](https://home.treasury.gov/news/press-releases/tg40)). The [term sheet](https://home.treasury.gov/system/files/136/archive-documents/tg40_captermsheet.pdf) gave the arithmetic: 90% of the average close over the 20 trading days to 9 February. For Bank of America that is $6.24.

David Tepper, a former junk-bond trader who had run his own fund since 1993, read this as a statement of intent. A government that plans to wipe out shareholders does not publish a price for their shares. Here are the days as they came.

```figure
{
 "kind": "replay",
 "title": "Bank of America from 10 February 2009",
 "sub": "Daily bars. The marked trade is the rule run by itself: buy on the day of the paper. His own fills are not public.",
 "symbol": "BAC", "name": "Bank of America", "from": "2009-01-15", "to": "2009-05-15", "interval": "1d", "start": "2009-02-10",
 "ma": ["ema9", "ema20"],
 "levels": [[6.24, "Price implied by the paper", "2009-02-25", "2009-05-15"]],
 "trade": {"side": "long", "entry": "c@2009-02-25", "stop": "l@2009-02-20"},
 "steps": [
  {"at": "2009-02-10", "act": "note", "say": "The new Treasury secretary presents a bank plan without details. The share closes at **{c}**, {chg}."},
  {"at": "2009-02-20", "act": "note", "ring": "l", "say": "A leading senator says some banks may have to be nationalised for a while. The White House denies it. The share trades at **{l}** and closes at {c}."},
  {"at": "2009-02-25", "act": "buy", "ring": "c", "say": "The terms are out: about $6.24 for this bank. The share closes at **{c}**. Under the low of 20 February, a stop is 51% away.", "ask": {"q": "The paper says $6.24, the market says $5.16. What now?", "options": ["Buy, with that stop", "Buy a little", "Wait for proof"], "best": null, "after": "Two days later the share lost a quarter of its price in one session. With so wide a stop, a trader who risks 1% of an account could own shares worth only 2% of it."}},
  {"at": "2009-02-27", "act": "note", "say": "The Treasury agrees to swap its Citigroup preferred shares for ordinary ones. Citigroup's owners could be left with 26%. Bank of America: {c}, **{chg}**. Investors complain that the rules keep changing."},
  {"at": "2009-03-06", "act": "note", "ring": "c", "say": "**{c}**, the lowest close, {move:2009-02-25,2009-03-06} since the paper. The document has not changed by a word.", "ask": {"q": "Half the price in the paper. Add, hold or sell?", "options": ["Add", "Hold", "Sell"], "best": null, "after": "By his own account he was buying at two and three dollars. Nothing on this chart said that the next close would be 19% higher."}},
  {"at": "2009-03-10", "act": "note", "say": "Citigroup says it made money in January and February. Bank of America: {c}, **{chg}**."},
  {"at": "2009-03-17", "act": "note", "ring": "c", "say": "{c}. The first close above the price in the paper, 14 sessions after it appeared."},
  {"at": "2009-05-07", "act": "sell", "ring": "c", "say": "The share closes at **{c}**. That evening the bank tests are published: ten of 19 banks must raise $74.6bn. The fear has become a number."}
 ],
 "note": "The black line is the 9-day average, the blue one the 20-day. A stop at the low of 20 February was never touched. That is known only now.",
 "source": "Yahoo Finance daily bars; US Treasury; TIME; Dow Jones Newswires, 27 Feb 2009",
 "sourceUrl": "https://home.treasury.gov/news/press-releases/tg40"
}
```

At the end of 2008 his firm had reported no Bank of America shares. On 31 March 2009 it reported 47.55 million ([SEC filing](https://www.sec.gov/Archives/edgar/data/1006438/000100643809000002/a13f09q1.txt)). By December the Wall Street Journal put the firm's profit for the year at about $7bn, citing people familiar with it ([23 Dec 2009](https://www.wsj.com/articles/SB126135805328299533)).

> [!evidence] What the paper promised, and what he remembered of it
> Tepper told the story on television in September 2010: "The government told you what they were going to do" ([CNBC, transcript](https://aletteraday.substack.com/p/letter-101-david-tepper-2010)). He dated the paper to March and said the government was coming in at six dollars.
>
> The document is a little different. The $6.24 was a conversion price, and the choice to convert belonged to **the bank**, with its regulator's approval. After seven years conversion was automatic. The Treasury did not offer to buy anyone's shares at that price. It said at what price its own money could become shares. How much money, and so how many new shares, stayed open until the bank tests of 7 May.
>
> - **23 February.** Five authorities said jointly that the plan strongly presumed that banks "should remain in private hands" ([Federal Reserve](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20090223a.htm)).
> - **26 February.** A Brookings paper still thought full nationalisation might be needed for one or two of the larger banks ([Douglas Elliott](https://www.brookings.edu/wp-content/uploads/2016/06/0225_bank_nationalization_elliott.pdf)).
> - **27 February.** The Citigroup exchange. "We all thought we had the game plan", said one manager of a bank fund ([Dow Jones, copy at Duke University](https://people.duke.edu/~charvey/Media/2009/CNNMoney_February_27_2009.pdf)).
> - **9 November.** The programme closed "with no investments having been made" ([US Treasury](https://home.treasury.gov/news/press-releases/tg359)). By then 18 of the 19 largest banks needed no more capital or had found it privately.
>
> He has said he bought the shares at two and three dollars. After the paper the share never traded below $3.00. It had touched $2.53 on 20 February, five days before.
>
> The $6.24 is worked out here from Yahoo Finance closes by the formula in the term sheet. Bloomberg Markets reported the same gap to the market price in 2010. Citigroup's figure by that formula was $3.46. If a bank's shareholders did not approve the new shares, the price would fall in steps, by up to 45%.

## He also bought the layer above the shares, which fell half as far

A bank is financed in layers. If it fails, depositors are paid first, then bondholders, then owners of preferred shares. Ordinary shareholders get what is left. The [credit primer](/research/credit-primer) works through an example.

Tepper said in 2010 that he had owned a lot of bank bonds and preferred shares, bought at 12 to 20 cents for each dollar of face value. The ordinary shares can only keep a value if the layers above them are paid. Two of the banks he owned still have preferred shares from that time on the exchange, so the choice can be measured.

```figure
{
 "kind": "bar",
 "title": "The safer layer fell half as far and earned nearly as much",
 "sub": "From the close on 25 February 2009, percent: to the lowest close that followed, and to the end of 2009 with dividends",
 "unit": "%",
 "x": ["BofA shares", "BofA preferred", "Wells shares", "Wells preferred", "Citi shares"],
 "series": [
  {"name": "Further fall", "values": [-39, -17, -40, -23, -60]},
  {"name": "To the end of 2009", "values": [193, 186, 102, 118, 31]}
 ],
 "note": "The two preferred issues are the convertible Series L of each bank. His firm's list of 31 March 2009 holds a Wells Fargo convertible preferred share worth $190m, beside the Bank of America shares. Five securities of banks that survived: in a bank that fails, both layers can go to nothing.",
 "source": "Computed from Yahoo Finance daily prices; Form 13F for 31 March 2009",
 "sourceUrl": "https://finance.yahoo.com/quote/BAC-PL/history/"
}
```

Citigroup shows why the layer matters. The bank survived. Its ordinary shares gained only 31% to the end of the year, because so many new ones were issued. Owners of its listed preferred shares could swap $100 of face value for about 29 ordinary shares, worth $93 at the end of July.

> [!evidence] How the Citigroup swap worked, and what a study found about the first bank rescue
> Most of the listed preferred shares were exchanged at 95% of face value, with the ordinary share counted at $3.25: 7.3 shares for each $25 ([Citigroup's exchange document](https://www.sec.gov/Archives/edgar/data/0000831001/000119312509150642/ds4a.htm), read in a search extract). The Treasury swapped $25bn on the same price and sold its last ordinary shares in December 2010 ([US Treasury](https://home.treasury.gov/news/press-releases/tg1000)).
>
> The pattern was visible earlier. Two economists measured the days around the October 2008 programme, which put $125bn into the nine largest banks and guaranteed their new bonds. The banks' securities gained about $130bn in value, at a cost to taxpayers of $21bn to $44bn. The big winners were the **bondholders** ([Veronesi and Zingales, "Paulson's Gift"](https://www.nber.org/papers/w15458)).
>
> The list of US-listed shares that his firm filed for 31 March 2009 came to only $848m. Bonds and most preferred shares do not appear on that form. Bloomberg Markets put the whole bank position at up to 30% of the firm's assets.

## A rescue saves some layers and gives up others

"Too big to fail" says nothing about who is paid. Four official steps drew the line in four different places.

```figure
{
 "kind": "machine",
 "title": "Who is inside the rescue?",
 "sub": "Four official steps and the owners they reached",
 "nodes": [
  {"id": "gov", "x": 8, "y": 50, "title": "The authority", "text": "money or a promise"},
  {"id": "bank", "x": 38, "y": 50, "title": "The institution", "text": "keeps running"},
  {"id": "dep", "x": 84, "y": 10, "title": "Depositors", "text": "first in the queue"},
  {"id": "bond", "x": 84, "y": 37, "title": "Bondholders"},
  {"id": "pref", "x": 84, "y": 64, "title": "Preferred, junior bonds"},
  {"id": "com", "x": 84, "y": 91, "title": "Ordinary shares", "text": "last in the queue"}
 ],
 "links": [
  {"from": "gov", "to": "bank", "label": "support", "size": 4, "tone": "in"},
  {"from": "bank", "to": "dep", "size": 4, "tone": "in"},
  {"from": "bank", "to": "bond", "size": 4, "tone": "in"},
  {"from": "bank", "to": "pref", "size": 3, "tone": "in"},
  {"from": "bank", "to": "com", "size": 3, "tone": "in"},
  {"from": "com", "to": "bank", "label": "loss", "size": 4, "tone": "risk"},
  {"from": "pref", "to": "bank", "label": "loss", "size": 4, "tone": "risk"}
 ],
 "scenes": [
  {"name": "Fannie Mae, 2008", "say": "On 7 September 2008 the Treasury stood behind the debt of the mortgage lender Fannie Mae and put its shareholders last. The share closed at $7.04 on the Friday and at **$0.73** on the Monday.", "on": [0, 2, 5, 6], "values": {"bond": "protected", "com": "−90% in a day", "pref": "absorb losses"}, "hot": ["com"]},
  {"name": "Bank of America, 2009", "say": "The terms of 25 February 2009 kept everyone in the queue. New money would come in beside the old preferred shares and could become ordinary ones. Old owners would be **diluted**, at a price now known and by an amount still open.", "on": [0, 1, 2, 3, 4], "values": {"com": "diluted, alive", "pref": "paid", "bond": "paid"}, "hot": ["pref", "com"]},
  {"name": "Credit Suisse, 2023", "say": "On 19 March 2023 junior bonds of about **16bn francs** were written to zero, while shareholders received shares of UBS. A Swiss court annulled that order in October 2025. The appeal was still open in the latest report found.", "on": [0, 1, 2, 6], "values": {"pref": "written to zero", "com": "a little, in UBS shares", "bond": "paid"}, "hot": ["pref"]},
  {"name": "Silicon Valley Bank, 2023", "say": "On 12 March 2023 all depositors were protected, above the insured limit too. The same statement said that shareholders and certain unsecured creditors **would not be**.", "on": [0, 1, 5, 6], "values": {"dep": "all protected", "bond": "not protected", "com": "not protected"}, "hot": ["dep"]}
 ],
 "note": "The queue is simplified. Fannie Mae took no deposits.",
 "source": "US Treasury, 7 Sept 2008; Federal Reserve, 12 March 2023; FINMA, 19 March 2023 and 15 Oct 2025",
 "sourceUrl": "https://home.treasury.gov/news/press-releases/hp1129"
}
```

A share price can fall 90% on the day of a rescue, because the rescue is for somebody else. The first thing to read in any announcement is the sentence that says who is not covered. The Treasury's statement on Fannie Mae contained it, and so did the one on Silicon Valley Bank ([joint statement](https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm)).

## His worst trade had a published rescue behind it too

It would be a tidy story if Tepper won when a government had promised and lost when it had not. The first edition of this note told it that way. It was wrong.

In the summer of 1998 he owned Russian government debt. On 20 July the International Monetary Fund approved $11.2bn for Russia, the core of a package of about $22.6bn ([RFE/RL, 21 July 1998](https://www.rferl.org/a/1089128.html)). His reasoning, as he gave it later, included that deal: Russia might let its currency fall, but it would not default. On 17 August it did both.

There were no buyers for the Russian debt, so he sold what he could: other emerging-market debt and junk bonds. By September he held cash, and then he bought more of the Russian debt far lower. The fund lost 29.2% in 1998 and gained 60.9% in 1999, as reported by [Bloomberg Markets](https://web.archive.org/web/20111004165025/http://www.opalesque.com/files/BloombergRichestHedgeFunds.pdf) in 2010.

One difference between the two promises could be seen in advance. In 2009 the rescuer was the American government, lending in its own currency to banks under its own law. In 1998 the money came from abroad, in instalments and on conditions, and the debtor decided for itself whether to pay.

## Of 43 official rescues, 16 were floors

Two cases prove nothing. So here is the longer list. First, five of its entries, with what was known that evening.

```figure
{
 "kind": "check",
 "title": "Floor or headline?",
 "sub": "It held if the home share index did not close more than 5% lower in the next three months.",
 "items": [
  {"q": "14 October 2008. The Treasury will buy bank shares for $250bn, and new bank debt is guaranteed. The money is law already. The day before, the S&P 500 rose 11.6%.", "options": ["It held", "It did not"], "answer": 1, "why": "The index closed 24.6% lower within three months. The programme did what it was built for: the large banks kept running. That was no promise about share prices."},
  {"q": "26 July 2012. The head of the European Central Bank says it will do whatever it takes to preserve the euro. There is no programme, no sum and no date.", "options": ["It held", "It did not"], "answer": 0, "why": "The euro-area index never closed below that day's level in the next three months. The purchase programme that followed in September has never been used."},
  {"q": "10 May 2010. Over a weekend Europe agrees a shield of €750bn, and the central bank starts to buy bonds. The euro-area index rises 10.3% in a day.", "options": ["It held", "It did not"], "answer": 1, "why": "The index closed up to 9.8% lower within three months. After a year the index was 6% above that day's close."},
  {"q": "23 March 2020. The Federal Reserve will buy bonds without limit, and company bonds for the first time. The S&P 500 falls 2.9% that day.", "options": ["It held", "It did not"], "answer": 0, "why": "It was the lowest close of the crash. It was also the Fed's fifth step on this list in twelve days."},
  {"q": "6 July 2015. China's brokers set up a fund to buy shares, and the central bank stands behind it. The Shanghai index rises 2.4%.", "options": ["It held", "It did not"], "answer": 1, "why": "The index closed up to 22.5% lower within three months. Tepper said that September that he had misread China and had left in early July."}
 ],
 "source": "Computed from Yahoo Finance daily closes; official statements of each date",
 "sourceUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm"
}
```

The list was drawn up by a rule before any price was looked up. It holds steps in the United States, the euro area and China with Hong Kong, since 1998, in which an authority promised new money, a guarantee or purchases to stop a market fall or a banking failure. The home index had to be 10% below its high shortly before. The purchase is at the close of the first session, so the first jump is paid for. The list is not complete. A second pass found 14 more steps that fit the rule, and they are counted below.

```figure
{
 "kind": "custom",
 "module": "david-tepper-floors",
 "title": "Forty-three rescues, and the three months after",
 "sub": "Each line runs down to the lowest close within three months. The dot is the result after the chosen time. Filled dots held. Touch one to see its year.",
 "height": 690,
 "alt": "A chart of 43 official rescues since 1998. For each, a line shows how far the share index fell within three months and a dot shows the result. Sixteen held, 27 did not. The autumn of 2008 is a long row of failures, the spring of 2020 a row of gains.",
 "data": {},
 "table": {
  "head": ["Group", "Steps", "Held", "Average after 1 month", "After 3 months", "After 1 year"],
  "rows": [
   ["All", "43", "16", "+0.9%", "+4.7%", "+19.5%"],
   ["Money ready", "34", "12", "+1.8%", "+6.1%", "+22.8%"],
   ["Plan only", "9", "4", "−2.8%", "−0.8%", "+7.2%"],
   ["United States", "25", "7", "+1.0%", "+1.8%", "+18.4%"],
   ["Euro area", "12", "5", "−0.7%", "+7.6%", "+16.1%"],
   ["China and Hong Kong", "6", "4", "+3.6%", "+10.7%", "+31.1%"]
  ]
 },
 "note": "Index prices without dividends or costs. Steps of one crisis overlap, so these are nearer to nine observations than to 43. The author knew the history when writing the rule; the list, the classes and the definition of holding were fixed before the prices were loaded.",
 "source": "Computed from Yahoo Finance daily closes; dates from the statements of the Federal Reserve, US Treasury, ECB and others"
}
```

Sixteen of 43 held. The average gain after three months was 4.7%, and most of that is the spring of 2020. Without it the average is −0.5%.

The fair comparison is with ordinary days after an equally deep fall. For the 35 steps that have enough of them, the rescue days made 5.4% in three months and the ordinary days 3.0%. The rescue days also fell further on the way: 11.9% against 7.8% on average. Add the 14 missing steps and the lead is gone: 2.1% against 2.4%. With so few crises, that is **no clear difference**.

In the American crisis of 2007 to 2009 the paper Tepper bought on was the 15th step on this list. Ten in a row before it, from July 2008 to January 2009, left the index lower after three months. A rescue is announced because things are getting worse, and often they go on getting worse.

Announcements with money ready held in 12 of 34 cases, bare plans in 4 of 9. The best-known floor in Europe was a sentence in a speech. So the published terms that Tepper likes were no guarantee of timing in this list. They told him what he would own if he was early.

> [!evidence] The rule, what was left out, what was missed, and the checks
> **Rule.** A cut in the ordinary interest rate alone does not count, nor do general spending programmes or bond buying to help growth. A plan counts on its first day, and again when its terms or its money arrive. "Held" means no close more than 5% below the entry in the next 63 sessions. One of the 16 made it by a hair (−4.998%, June 2012), so 15 is as fair a count.
>
> **Left out.** The rescue of the fund LTCM in September 1998 (private money, brokered by the New York Fed); Britain, Japan and Switzerland (outside the three areas); the ECB's terms of September 2012 (the market had already recovered); the Chinese leadership's statement of 26 September 2024 (no money named).
>
> **Steps the first list missed.** A second pass through the same three areas, made when the results were known, found 14 more steps that fit the rule. Among them are the housing act of July 2008, the guarantees of single European states that autumn, the second and third Greek programmes, and the European Central Bank's new purchase tool of July 2022. Only 4 of the 14 held, and their average after three months was −3.9%. All 57 together: 20 held, +2.6% after three months, +17.5% after a year.
>
> **The 5% line.** It is a choice. With a line at 3%, 11 of the 43 held; at 7%, 19; at 10%, 23.
>
> **More steps.** Enlargements of programmes already running are not on the list. With six of them added, five from the autumn of 2008, 17 of 49 held and the three-month average falls to +2.9%.
>
> **Waiting.** An afterthought, tried once the results were known: wait ten sessions and look whether the index stands above the first close. If it did, 13 of 22 then held, against 8 of 21. The average after three more months was about the same, near 4%.
>
> **Bonds.** For the 25 American steps an old fund of US junk bonds, with its interest, gained 17.3% in the year after, on average. The S&P 500 gained 18.4%. The bond fund's average worst fall in three months was 8.0%, the index's 14.8% and that of bank shares 24.9%. The layer above the shares did the same work here as in his own trade.
>
> **Dates.** One date was corrected after the first run: Hong Kong's statement of August 1998 came on a Friday afternoon, so the entry moved to the next session. The American dates were checked against the official releases. Not all the European ones could be opened at the source.

> [!more] Three famous promises that were hardly used
> - The bank programme of February 2009: no investments.
> - The Federal Reserve's support for company bonds of March 2020: up to $750bn announced, $14bn bought. The part that would have lent to companies directly never had a customer ([New York Fed](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr986.pdf)).
> - The European Central Bank's purchases of government bonds, terms of September 2012: no limit announced, none bought ([Mario Draghi, June 2019](https://www.bis.org/review/r190618c.pdf)).
>
> A promise that is believed does not have to be kept. That is no recipe, because the ones that were not believed look the same on their first day.

## The three bad years belong to the same method

Tepper started with $57m in 1993. Investors earned more than 25% a year after fees to the end of 2018, according to [Institutional Investor](https://institutionalinvestor.com/article/b1fjmvdjs7c2q1/David-Tepper-Will-Convert-Appaloosa-to-a-Family-Office-Eventually). The figure rests on the firm's letters to investors. **No audited record is public.** An exact number was found for 15 of the 32 calendar years since.

```figure
{
 "kind": "bar",
 "title": "The 15 years for which a figure was found",
 "sub": "Return in percent, as reported in the press and not audited, beside an S&P 500 fund with dividends. The other 17 years from 1994 to 2025 are missing.",
 "unit": "%",
 "x": ["95", "97", "98", "99", "02", "03", "08", "09", "11", "12", "13", "22", "23", "24", "25"],
 "xName": "Year",
 "series": [
  {"name": "Appaloosa, as reported", "values": [42, 29.5, -29.2, 60.9, -25, 148.8, -26.7, 132, -3.5, 30, 42, 12.5, 18.5, 8.25, 23.3]},
  {"name": "S&P 500 fund", "values": [38.0, 33.5, 28.7, 20.4, -21.6, 28.2, -36.8, 26.4, 1.9, 16.0, 32.3, -18.2, 26.2, 24.9, 17.7]}
 ],
 "note": "The years that reach the press are the dramatic ones, so the chart overstates how wild a usual year is. Which source gives which year is in the fold below.",
 "source": "Bloomberg Markets, New York magazine, Institutional Investor, CNBC, Bloomberg; Yahoo Finance for the index",
 "sourceUrl": "https://web.archive.org/web/20111004165025/http://www.opalesque.com/files/BloombergRichestHedgeFunds.pdf"
}
```

The bad years had different causes. **1998** was Russia. In **2002** he held the debt of bankrupt companies, among them Enron and WorldCom, while the junk-bond market sank; the same debt made the 148.8% of 2003. In **2008** he bet early on large companies and index futures, and lost money on the car-parts maker Delphi. He told Bloomberg Markets that the firm had been badly positioned and had traded badly.

A loss of 29.2% followed by a gain of 60.9% leaves 13.9% after two years, which is ordinary. The other two pairs left 87% and 70%. The long record rests on being invested after the loss.

He could be, for three reasons. Much of the money was his own. His investors had agreed to stay for three years. And he had borrowed little: about 1.4 times his capital in 1998, by his own account, and nothing in 2009 and 2010. What borrowing would have done to his two most famous years is simple arithmetic.

```figure
{
 "kind": "hbar",
 "title": "The same two years with borrowed money",
 "sub": "Result over 2008 and 2009 together, percent, if every gain and loss had been multiplied",
 "unit": "%",
 "sign": true,
 "dp": 0,
 "rows": [
  ["As reported", 70, "−27%, then +132%"],
  ["1.5 times", 79, "−40%, then +198%"],
  ["2 times", 70, "−53%, then +264%"],
  ["2.5 times", 43, "−67%, then +330%"],
  ["3 times", -1, "−80%, then +396%"],
  ["3.5 times", -63, "−93%, then +462%"],
  ["4 times", -100, "nothing left for 2009"]
 ],
 "highlight": ["As reported"],
 "note": "Own arithmetic from the reported years, with no interest charged, the borrowing reset once a year and a lender who never calls. Reality would be worse. At three times, a gain of 396% does not repair the year before it.",
 "source": "Bloomberg Markets, February 2010; Institutional Investor, 23 May 2019; own calculation"
}
```

> [!evidence] The record in detail: which figure comes from whom, and how good it is
> | As of | Figure | Source |
> |---|---|---|
> | 2004 | Above 30% a year after fees, 11 years | [Tepper magazine, Carnegie Mellon](https://web.archive.org/web/20060628201750/http://wpweb2.tepper.cmu.edu/magazine/pdfs/fall04.pdf) |
> | Sept 2009 | 30.7% a year after fees, about 38% before | Bloomberg Markets, February 2010 |
> | May 2014 | $1m from the start had become $181m: 28.3% a year | [Institutional Investor](https://inv.institutionalinvestor.com/article/2bsunjgzc86lyaiv9w3r4/portfolio/appaloosas-david-tepper-is-getting-nervous-about-the-market) |
> | End of 2018 | More than 25% a year after fees | Institutional Investor, May 2019 |
> | Jan 2024 | About 28% a year before fees | [Bloomberg](https://www.wealthmanagement.com/alternative-investments/tepper-s-2-billion-hedge-fund-payday-marred-by-nfl-meltdown) |
>
> The figures for 2014 and 2018 imply about 11% a year between them. The early years, on much less money, carry the average.
>
> **Single years.** 1995, 1997 to 1999, 2003 and 2008: Bloomberg Markets, main fund. 2002: [New York magazine](https://nymag.com/news/features/establishments/68513/). 2009: Institutional Investor. 2011 and 2012: [Institutional Investor](https://www.institutionalinvestor.com/index%2Ephp/article/2bsu0g9rnm44of6vcdatc/premium/david-teppers-appaloosa-rebounds-sharply-after-losing-2011). 2013: the same, 2014. 2022: Bloomberg. 2023: the middle of the 18% to 19% an investor gave [Institutional Investor](https://www.institutionalinvestor.com/index%2Ephp/article/2co6wewgebmswefl8nzls/premium/teppers-two-year-feat). 2024 and 2025: its pay rankings ([2025](https://institutionalinvestor.com/article/2ekchq8rll8mbbn2glq80/hedge-funds/the-rich-list-the-24th-annual-ranking-of-the-highest-earning-hedge-fund-managers), [2026](https://institutionalinvestor.com/article/hedge-funds/rich-list-institutional-investors-25th-annual-ranking-highest-earning-hedge)), which do not say whether fees are deducted.
>
> **Missing.** 1994, 1996, 2000, 2001, 2004 to 2007, 2010 and 2014 to 2021. For 2001 secondary accounts give 61% or 67%. The years 2004 to 2006 were each above 20%, and 2018 was a slight loss. Nothing was found for 2026.
>
> **In dollars.** LCH Investments estimated gains for investors of $37bn from 1993 to the end of 2024, after fees ([table, January 2025](https://www.private-banking-magazin.de/diese-hedgefonds-manager-verdienten-2024-am-meisten-fuer-ihre-investoren/)).
>
> **2009.** The Journal's $7bn was the firm's profit, and more than $2.5bn of it his own. New York magazine later wrote nearly $4bn. Why the two differ could not be established.
>
> **Grade B** in this series: several good outlets agree, but one unaudited source stands behind them all.

> [!evidence] Whose money it is, and what the public filings leave out
> In 2019 the firm said it would return outside money in time, and later that about 15 investors would stay ([Bloomberg via CNBC](https://www.cnbc.com/2019/10/05/david-tepper-to-keep-hedge-fund-alive-for-a-handful-of-investors.html)). Its [adviser form of 25 March 2026](https://reports.adviserinfo.sec.gov/reports/ADV/281909/PDF/281909.pdf) shows $20.4bn of gross assets in two vehicles. The larger, $15.7bn, belongs wholly to the firm and people tied to it. Outsiders hold about 27% of the smaller, $4.7bn. That makes roughly 94% insiders' money (own calculation, an upper limit for his own share). The firm has 21 employees.
>
> The quarterly list called Form 13F shows US-listed shares and options on the last day of the quarter, up to 45 days late. It leaves out bonds, loans, most preferred shares, foreign shares, futures, short sales and cash.

## He buys large, and half is often sold within three quarters

For years he kept to 10% or 15% of the fund in one theme. In September 2024 he said on air that this was probably no longer true. His own measure of risk was what let him sleep, and he had gone past his limit twice in a week ([CNBC, transcript](https://aletteraday.substack.com/p/letter-223-david-tepper-2024)).

The filings show the other half of the habit. From the end of 2013 to September 2026 there are 52 quarterly lists. Forty-nine positions reached 5% of a list, and 45 of them were later at least halved. The median time from the largest number of shares to half of it was **three quarters**. Thirty were halved within a year.

He also leaves markets as a whole.

```figure
{
 "kind": "line",
 "title": "The listed shares went from $10.4bn to $2.0bn in one year",
 "sub": "US-listed shares reported at each quarter end, billions of dollars, options left out",
 "unit": "$bn",
 "x": ["4Q13","1Q14","2Q14","3Q14","4Q14","1Q15","2Q15","3Q15","4Q15","1Q16","2Q16","3Q16","4Q16","1Q17","2Q17","3Q17","4Q17","1Q18","2Q18","3Q18","4Q18","1Q19","2Q19","3Q19","4Q19","1Q20","2Q20","3Q20","4Q20","1Q21","2Q21","3Q21","4Q21","1Q22","2Q22","3Q22","4Q22","1Q23","2Q23","3Q23","4Q23","1Q24","2Q24","3Q24","4Q24","1Q25","2Q25","3Q25","4Q25","1Q26","2Q26","3Q26"],
 "xName": "Quarter end",
 "series": [{"name": "Listed shares, $bn", "values": [7.97,7.50,7.15,6.79,4.05,4.22,4.04,2.82,4.40,4.99,3.80,3.86,5.42,5.73,6.74,6.91,10.38,9.63,8.65,5.61,1.99,3.40,2.34,3.38,3.94,3.27,5.76,5.66,6.69,6.96,4.83,4.20,3.89,2.50,1.59,1.36,1.35,1.85,5.39,5.07,5.66,6.69,6.18,6.73,6.46,5.57,6.45,7.38,6.85,5.93,7.47,7.56]}],
 "marks": [["4Q17", "$10.4bn"], ["4Q18", "$2.0bn"], ["2Q23", "Technology"]],
 "note": "In 2018 the S&P 500 lost 6.2%, so most of the drop is selling. This is the listed part of the firm only: bonds, futures and cash do not appear.",
 "source": "Form 13F filings of Appaloosa, copies at 13f.info; own calculation",
 "sourceUrl": "https://13f.info/manager/0001656456"
}
```

China shows both habits at once. On 26 September 2024, two days after Beijing announced loans for share purchases, he told CNBC he was buying everything Chinese. He owned much of it already.

```figure
{
 "kind": "price",
 "title": "Alibaba: he bought most of it before the rescue and sold most of it after",
 "sub": "Weekly bars. Share counts are from his quarterly filings, so the exact days are unknown.",
 "symbol": "BABA", "name": "Alibaba", "from": "2023-10-02", "to": "2026-12-24", "interval": "1wk",
 "ma": ["sma40"], "volume": false,
 "marks": [
  ["2024-03-25", "buy", "In the first quarter of 2024 he goes from 4.35m to 11.25m shares."],
  ["2024-09-23", "note", "26 September 2024: \"everything\". The share closes that day at $105.07."],
  ["2024-12-30", "buy", "11.84m shares, the most he reports."],
  ["2025-09-29", "sell", "6.45m left. The price has doubled in nine months."],
  ["2026-09-28", "sell", "1.85m left, 84% fewer than at the peak."]
 ],
 "note": "A listener who bought at the close on the day of the interview was 64% ahead a year later and 19% behind on 24 December 2026. A fund of Chinese internet shares lost 31% over the same time, the Shanghai index gained 19% and the S&P 500 gained 29%. Without dividends.",
 "source": "Yahoo Finance; Form 13F filings",
 "sourceUrl": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001656456&type=13F-HR&dateb=&owner=include&count=40"
}
```

He got into China early and sold over two years. A listener who bought Alibaba that day and held on has lost money. His list for 30 September, four days after the interview, had 5% fewer Alibaba shares than the one before it, though more of two other Chinese companies. In 2015 he had been less lucky: he said he had misread China and left in early July, around the time of that year's rescue ([Market Folly](https://www.marketfolly.com/2015/09/david-tepper-not-as-bullish-as-i-could.html)).

> [!more] What he owned in September 2026, and a quarrel over washing machines
> The latest list, filed on 16 November 2026, holds 24 positions worth $7.56bn. The largest: Micron 17.6%, Amazon 14.7%, Taiwan Semiconductor 9.5%, Space Exploration Technologies 7.4%, Uber 6.6% ([SEC filing](https://www.sec.gov/Archives/edgar/data/1656456/000165645626000004/xslForm13F_X02/primary_doc.xml)). Alibaba is down to 2.6%.
>
> Micron closed at $1,065 on 30 September and at $760 on 24 December, 29% lower. Whether he still held it is not known. He raised the stake from 0.5m to 1.67m shares while the price doubled, from September 2025 to March 2026. So he adds to winners as well as to losers.
>
> In early 2026 he attacked the board of the appliance maker Whirlpool in a public letter. A share issue, he wrote, had diluted owners needlessly, and management was protecting itself ([Schedule 13D, 3 March 2026](https://www.sec.gov/Archives/edgar/data/1656456/000149315226008749/primary_doc.xml)). The firm's shares had cost about $83 each. At the end of March the price was $54, and by September the position was gone. The company's answer was not found.
>
> In March 2025 his list showed put options, the right to sell, on S&P 500 fund shares worth $2.5bn. That is the value covered. What they cost is not public. The index fell 11.2% in the following week, and a quarter later the puts were gone.

> [!more] The older trades: steel, Enron, Delphi
> **Algoma Steel, 1993.** By his own account, what the company called preferred shares were really mortgage bonds secured on its plants. He bought at 20 cents on the dollar and sold within the year at 60 to 80. No independent record of the prices was found.
>
> **Enron, WorldCom, Conseco, 2002 to 2003.** Then the three largest bankruptcies in American history. Bought as debt, held through a year of loss, sold as the companies came out of court. Senior debt of the British telecoms maker Marconi, bought for less than the cash the company held, added more than five points to the 2003 result, he told Bloomberg Markets.
>
> **Delphi, 2006 to 2009.** Appaloosa led a group that agreed to put up to $2.55bn into the bankrupt parts maker. It ended the agreement on 4 April 2008 and said Delphi had broken the terms ([The Daily Record](https://thedailyrecord.com/2008/04/04/appaloosa-hedge-fund-terminates-255b-investment-agreement-with-auto-parts-supplier-delphi/)). Delphi sued, claiming breach of contract and fraud. The case was settled in October 2009, so nothing was decided; Reuters' sources spoke of a payment by the investors ([just-auto](https://www.just-auto.com/?p=30876)).

## On television he is a poor guide to the market, in both directions

His remarks can move prices on the day. In September 2010 he argued that shares would gain either way: the economy would mend, or the central bank would buy bonds. The S&P 500 rose 2.1%, and traders later named a rally after him. The figure takes every dated view on American shares that was found.

```figure
{
 "kind": "hbar",
 "title": "The S&P 500 a year after he spoke",
 "sub": "Percent change over 12 months, eight cautious views first, then eight hopeful ones",
 "unit": "%",
 "sign": true,
 "dp": 1,
 "rows": [
  ["May 2014: hold some cash", 12.3, "cautious"],
  ["Sep 2015: not a bull", 10.6, "cautious"],
  ["Oct 2016: pretty cautious", 20.4, "cautious"],
  ["Sep 2018: exposure cut", 3.6, "cautious; −19% on the way"],
  ["Dec 2018: cash is not so bad", 30.6, "cautious; buying four days later"],
  ["May 2020: overvalued", 45.8, "cautious"],
  ["Oct 2021: not a great investment", -16.4, "cautious, and right"],
  ["Dec 2022: leaning short", 24.4, "cautious"],
  ["Sep 2010: gains either way", 1.2, "hopeful"],
  ["May 2013: bullish", 14.4, "hopeful"],
  ["Nov 2016: longer than before", 21.5, "hopeful"],
  ["Feb 2017: still long", 15.8, "hopeful"],
  ["Jan 2018: not rich", -7.1, "hopeful"],
  ["Jan 2020: riding the horse", 14.1, "hopeful; −33% on the way"],
  ["Mar 2021: hard to be bearish", 9.1, "hopeful"],
  ["Sep 2025: how not to own it?", 15.4, "hopeful"]
 ],
 "note": "Average after the cautious views +16.4%, after the hopeful ones +10.6%, after any day since September 2010 +12.9%. Sixteen cases are too few to tell the groups apart. Prices without dividends.",
 "source": "CNBC, Fortune, Institutional Investor, Market Folly and NBC for the statements; Yahoo Finance; own calculation",
 "sourceUrl": "https://www.cnbc.com/2020/05/13/david-tepper-says-this-is-the-second-most-overvalued-stock-market-hes-ever-seen-behind-only-99.html"
}
```

The index was higher a year later after seven of eight cautious views, and after seven of eight hopeful ones. That is what the market did on most days of those years.

His words describe a day. Six months after "leaning short" in December 2022, his listed shares had quadrupled, led by Nvidia, Meta, Microsoft and Amazon. Anyone who followed the sentence and missed the filing had the wrong half.

> [!evidence] Where the 16 statements come from, and the best reply to the 2010 argument
> [24 Sep 2010](https://aletteraday.substack.com/p/letter-101-david-tepper-2010), [14 May 2013](https://www.cnbc.com/2013/05/14/its-a-my-cousin-vinny-market-bullish-tepper-says.html), [14 May 2014](https://inv.institutionalinvestor.com/article/2bsunjgzc86lyaiv9w3r4/portfolio/appaloosas-david-tepper-is-getting-nervous-about-the-market), [10 Sep 2015](https://www.marketfolly.com/2015/09/david-tepper-not-as-bullish-as-i-could.html), [17 Oct 2016](https://www.cnbc.com/2016/10/17/david-tepper-on-donald-trump-rate-hikes-and-the-stock-market.html), [7 Nov 2016](https://www.cnbc.com/2016/11/07/billionaire-david-tepper-im-longer-on-the-stock-market-than-last-month.html), [27 Feb 2017](https://www.cnbc.com/2017/02/27/investing-david-tepper-likes-stocks-doesnt-like-bonds.html), [4 Jan 2018](https://www.cnbc.com/2018/01/04/david-tepper-says-market-is-as-cheap-as-a-year-ago.html), [13 Sep 2018](https://www.marketfolly.com/2018/10/david-tepper-interview-has-been.html), [20 Dec 2018](https://www.cnbc.com/amp/2018/12/20/david-tepper-says-the-fed-put-is-dead-and-so-cash-is-not-so-bad-as-an-investment-now.html), [17 Jan 2020](https://www.cnbc.com/2020/01/17/david-tepper-and-stanley-druckenmiller-both-still-bullish-on-stocks.html), [13 May 2020](https://www.cnbc.com/2020/05/13/david-tepper-says-this-is-the-second-most-overvalued-stock-market-hes-ever-seen-behind-only-99.html), [8 Mar 2021](https://www.nbcdfw.com/news/business/money-report/david-tepper-is-getting-bullish-on-stocks-believes-rising-rates-are-set-to-stabilize/2573083/), [22 Oct 2021](https://www.nbcboston.com/news/business/money-report/david-tepper-doesnt-think-stocks-are-a-great-investment-here-but-says-it-all-depends-on-rates/2531916/), [22 Dec 2022](https://fortune.com/2022/12/22/billionaire-investor-david-tepper-stock-market-outlook-leaning-short-recession-inflation-interest-rates/), [18 Sep 2025](https://www.ibtimes.co.uk/david-tepper-inflation-stock-valuations-1779624).
>
> The list is what a search finds, and there will be others. Sorting a remark into cautious or hopeful is a judgement; the words "not rich" in January 2018 are the weakest case.
>
> **The reply of 2010.** The economist David Rosenberg answered that Tepper had left out a third case: the central bank buys bonds, and it does not work ([RealClearMarkets](https://www.realclearmarkets.com/2010/09/28/david_rosenberg_rebuts_david_tepper039s_uber-bullishness_106059.html)). The next six months went Tepper's way, +14.0%. As logic the objection stands, and autumn 2008 is its evidence.

> [!evidence] His dealings with regulators and courts, in their exact terms
> **SEC, 2010.** In November 2008 Appaloosa sold more than a million Wells Fargo shares short, then bought 125,000 in the bank's share offering days later. A rule forbids buying in an offering after such short sales, whatever the intent. The order notes that the firm learned of the offering only after its short sales. It settled "without admitting or denying the findings" and paid about $1.3m: $842,500 of profit, $40,773 of interest and a $421,250 penalty. The order also censured the firm and told it to cease and desist from such violations ([order of 2 July 2010](https://www.sec.gov/litigation/admin/2010/34-62447.pdf)).
>
> **Washington Mutual, 2011 to 2012.** In the bankruptcy of the failed bank's parent, a judge found on 13 September 2011 that shareholders had stated a "colorable" claim that four funds, Appaloosa among them, had traded with confidential knowledge of settlement talks ([Harvard Law School Forum](https://corpgov.law.harvard.edu/2011/10/06/bankruptcy-court-decision-may-impact-claims-trading-and-plan-negotiation/)). That is a low threshold and no finding of wrongdoing. The funds denied it. After a settlement the court vacated that part of its opinion on 23 February 2012 ([confirmation order](https://www.sec.gov/Archives/edgar/data/933136/000090951812000087/jg02-2712_8ke23.htm)). The claim was never tried.
>
> **Rock Hill, 2022 to 2024.** A training site for his football team was abandoned, and his property company GT Real Estate went into bankruptcy. The county sheriff's office announced in December 2022 that it was looking into the use of $21m of public road money. The company settled with York County that month and paid about $21m. In September 2024 the state attorney general's office found that criminal charges were not warranted and that there was no evidence of misuse ([WRHI](https://www.wrhi.com/2024/09/attorney-generals-office-rules-that-gt-real-estate-has-been-cleared-of-criminal-wrongdoing-in-road-tax-money-192081); [WSOC on the settlement](https://www.wsoctv.com/news/local/york-county-approves-21m-settlement-with-tepper-led-entity-over-failed-panthers-project/M3VAYWOYCFG7XOCNRUPVUPTWAM/?outputType=amp)).
>
> No criminal charge against him was found.

## What carries over is a set of questions for the evening of a rescue

**Day trading.** Days in the middle of a rescue can have a range of their own. Bank of America moved 19%, 21%, 26% and 28% in single sessions within a month. A 5-minute opening range breakout with a fixed target meets different conditions on such a day, and results from it belong in a separate column.

**Swing trading.** This is the reader for whom the list was made: the one who buys the first strong day after a fall. Take every session since 1998 that rose 3% or more, with the index at least 10% below its high shortly before. A rescue from the list stood behind 23 of them, on that day or the day before. Behind 450 there was none.

| Bought at the close of a strong day | After 1 month | After 3 months | After 1 year |
|---|---|---|---|
| With a rescue (23) | −1.9% | +2.2% | +18.9% |
| Without one (450) | +1.7% | +3.8% | +14.0% |

These are averages over the four indices, and the days come in clusters. Hong Kong and Shanghai weigh more in the second line. With the same mix of markets as the first, it reads +0.9%, +2.9% and +15.1%. Either way there is no clear difference. An announcement is a reason to read, and it gives no licence for a larger position. Five questions separate what can be known that evening from what cannot:

1. **Who is covered,** and is it what I am buying? The document says so.
2. **Whose money is it,** and does it exist already, or does a parliament still have to agree?
3. **What price or limit is named,** and where does the market stand against it?
4. **How far away is a stop that makes sense?** On 25 February 2009 it was 51%. That sets the size.
5. **How many rescues came before this one?** In that crisis it was the 15th.

> [!test] Three tests for a trade log or a price history
> - Tag long trades opened within ten sessions of an official rescue. The claim to test is that they do **no better** than other long trades taken after a 10% fall. For the indices the pair to compare with is +2.2% against +3.8% after three months.
> - After a rescue, compare the hardest-hit shares with a bond or preferred-share fund of the same sector. In the American cases here the junk-bond fund gave 17.3% in a year against 18.4% for the index, with about half the fall.
> - Mark every addition to a losing trade with its reason: a new outside fact, or only a lower price. Compare the two groups in multiples of the amount risked.

**Investing.** For someone who buys an index fund every month, a rescue asks for no action. It is a reason to keep the order running. After the 43 steps the index was higher a year later in 32 cases. That is about three in four, the same share as after ordinary days in an equally deep fall.

His record sets a price for the rest. More than 25% a year came with three years of losing a quarter, little borrowed money, and capital that could not leave. Whoever copies the purchase without those three has copied the smaller part.

> [!more] What cannot be copied
> - **The seat.** In a bankruptcy, large creditors negotiate the outcome. Appaloosa led such groups.
> - **The securities.** Bank bonds at 15 cents trade between institutions, in large pieces. The bank preferred shares were on the exchange, as he said himself in 2010.
> - **The capital.** About 94% is insiders' money, and nobody can call it back at the low.
> - **The era.** Since 1998 American authorities have met each crisis with support. A method that trusts them needs them to go on.

> [!more] His life in dates
> Born in 1957 in Pittsburgh, the son of an accountant and a teacher. Economics at the University of Pittsburgh, an MBA at Carnegie Mellon in 1982. Two years in the treasury of Republic Steel, a company always short of money; then an analyst of junk bonds in Boston.
>
> At Goldman Sachs from 1985 or 1986 he became head trader of the junk-bond desk. He was passed over for partner. He told his business school three times, in his view for his age, turf and politics; former colleagues told New York magazine that Jon Corzine, who decided, was not won over. No account comes from Goldman. He left in December 1992 and started Appaloosa in 1993 with Jack Walton.
>
> In 2010 a former colleague told New York magazine of things thrown on the desk. Tepper said he could be difficult and had been worse at Goldman. On his own desk stood a pair of brass testicles, a former employee's present after 2003.
>
> He bought the Carolina Panthers football team in 2018 for $2.275bn and owns the soccer club Charlotte FC. In 2026 he is 69 and still president of the firm, whose main office is in Short Hills, New Jersey. Forbes put his fortune at $28.5bn at the end of November 2026 ([Forbes](https://www.forbes.com/profile/david-tepper/)).

> [!more] Seven questions asked of every name in this series
> | Question | What the record shows |
> |---|---|
> | Sizing up when right, cutting when wrong | Starts large. Adds on weakness if the case stands (1998, 2009) and on strength (Micron). No stop-loss found |
> | After a string of losses | 1998: sold everything else for cash, then bought the same debt lower |
> | Keeping gains | Sells into the recovery: half within three quarters, at the median. Returned capital to investors in eight of the nine years to 2018 |
> | Market-wide filter | Yes: what governments and central banks say they will do |
> | Separate books by horizon | Not found |
> | Record-keeping | Not found |
> | Preparation against execution | He says doing nothing can be the hardest part (New York magazine, 2010) |
>
> [Stan Druckenmiller](/research/stan-druckenmiller) also starts from the central bank and uses currencies and interest rates. [Michael Burry](/research/michael-burry) is the opposite case: he was paid when nobody came to the rescue. How names are graded is in the [method post](/research/investor-styles-method).

> [!evidence] Sources, and what was not opened
> **Primary.** US Treasury releases of [25](https://home.treasury.gov/news/press-releases/tg40) and [27 February 2009](https://home.treasury.gov/news/press-releases/tg41), [9 November 2009](https://home.treasury.gov/news/press-releases/tg359) and [7 September 2008](https://home.treasury.gov/news/press-releases/hp1129); the joint statements of 23 February 2009 and 12 March 2023; 24 releases behind the American dates in the list; FINMA's notices of [2023](https://www.finma.ch/en/news/2023/03/20230319-mm-cs-ubs/) and [2025](https://www.finma.ch/en/news/2025/10/20251015-meldung-bvger-at1/); [Hong Kong's statement](https://www.info.gov.hk/gia/general/199808/14/0814196.htm) of 14 August 1998; the [ECB's terms](https://www.ecb.europa.eu/press/pr/date/2012/html/pr120906_1.en.html) of September 2012; his two CNBC interviews in transcript; the firm's quarterly lists, adviser form and Schedule 13D.
>
> **Features.** Richard Teitelbaum in Bloomberg Markets (February 2010, archived copy) and Jessica Pressler in New York magazine (September 2010), both based on interviews with him.
>
> **Not opened.** The IMF's release on Russia and Citigroup's exchange document were read only in search extracts, as were the BIS copy of Draghi's speech and the reports on the Swiss appeal. The Journal's article of December 2009 and several Institutional Investor pieces were read in their openings. Prices run to 24 December 2026.

This is a study of how one person invests. It is not advice.
