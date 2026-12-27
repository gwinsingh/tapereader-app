---
title: "Jesse Livermore: rules for every trade, no limit for the account"
date: 2026-11-29
updated: 2026-12-27
edition: 2
short: Jesse Livermore
tags: [research, profile, trader-styles, momentum, technical]
summary: He tested an idea with a small purchase, added only at better prices, then sat. The rules, the moods that broke them, and the limit his book leaves out.
hook: Test small, add only as it works, then sit. Traders still copy his rules. He filed for bankruptcy in 1915 and again in 1934.
fit: Shares, cotton and grain · weeks to months · adding to winners · swing traders who build positions
proof: Two bankruptcy filings, 1915 and 1934, reported by the press. No account statement is public; the profits are his own word or newspaper talk.
accent: "#17694a"
accentDark: "#63c79a"
cover: jesse-livermore-cover
coverAlt: Meta's share price in spring 2023 with five purchases, each at a higher price than the last, and the average cost climbing like a staircase behind the price.
series: trader-styles
vault: Studies/35 Trader Styles/20 Profiles/Jesse Livermore
---

> [!short]
> - **How he made money:** he waited for a price that should start a big move, bought a small first piece, added only at better prices, and then tried to do nothing.
> - **What he achieved:** by his own account, over $3 million on wheat in 1924 and 1925. No statement of any profit is public. The 1934 bankruptcy is on file, with debts of $2.26 million.
> - **What to copy:** the small first test, and the honesty with which he wrote down his own mistakes.
> - **What to handle with care:** his rules protect one trade at a time. A trader who follows them still needs a limit for everything that is open at once.

## He sold too early, then bought back 25 cents higher

On 5 March 1934 Jesse Livermore, the speculator whom the papers had tied to the crash of 1929, filed for bankruptcy in New York. It was his second filing, and he owed $2.26 million ([Evening Star](https://www.loc.gov/resource/sn83045462/1934-03-06/ed-1/?sp=19)). Six years later came his short book of trading rules, which traders still quote.

The book tells how he nearly lost the best part of a trade. In the summer of 1924 wheat reached a price he had been waiting for, and he bought five million bushels. The market went quiet, held, and rose through the next price on his list. He bought five million more.

At a profit of 25 cents a bushel he sold everything. Within a few days wheat was 20 cents higher. On ten million bushels, that was $2 million he did not make.

He had been afraid, he wrote, of losing something he never really had. So he bought again, 25 cents above his own selling price. At first he had the courage for only half the size. This time he stayed until something looked wrong: in March 1925 wheat recovered from a sharp fall, and rye, which had led it all the way up, did not. He sold, went [short](def:short), and by his own count made over $3 million in all ([*How to Trade in Stocks*, 1940, ch. VII](https://www.trendfollowing.com/pdfs/Jesse_Livermore-How_To_Trade_In_Stocks_%281940_original%29-EN.pdf)).

## The first small purchase told him whether he was right

Livermore believed that a big move has force behind it. Bought at the right moment, it shows a profit almost at once. If it does not, the moment was wrong.

So he waited for a price at which the move should start: a new high after a long quiet stretch, or the first trade above a round number such as 100. He bought a small first piece. If the price fell back, he sold and lost little. If it rose, he bought the next piece higher.

Then he had to sit through ordinary dips. A sudden fall unlike any earlier in the move, then a failed recovery, was the signal to leave.

His rules forbade buying more of a loser, buying on a dip and trading every day. Four or five trades a year were enough, he wrote.

> [!card] His rules on one card
> | Moment | What he did |
> |---|---|
> | Before the trade | Named the price where the move should start, and waited for it |
> | First purchase | A small part, a fifth in his example, with the possible loss fixed in dollars |
> | It goes wrong | Out at the first small loss, and no second purchase |
> | Nothing happens | Out within two or three days |
> | It goes right | Added piece by piece, each at a higher price |
> | An ordinary dip | Held |
> | A sudden, unusual fall | Sold if the recovery failed |
> | After a big win | Moved half the profit out of the account |
>
> From his book of 1940. The two or three days come from Richard Wyckoff, who knew him and wrote in 1922. The order is ours.

[*Reminiscences of a Stock Operator*](https://www.gutenberg.org/ebooks/60979) (1923) is a novel by the journalist Edwin Lefèvre about an invented trader modelled on him. The line that the big money came from sitting belongs to the novel. Livermore's own book appeared in the spring of 1940. He died by suicide that November.

Here is the method on a modern share, with the future hidden.

```figure
{
 "kind": "replay",
 "title": "Build his ladder on Apple, one purchase at a time",
 "sub": "Apple, spring and summer 2007, daily bars at the prices of the time. The read-out counts the first lot only.",
 "symbol": "AAPL", "name": "Apple", "from": "2007-03-15", "to": "2007-08-31", "start": "2007-04-20",
 "trade": { "side": "long", "entry": "c@2007-05-07", "stop": 97 },
 "levels": [[100, "Pivotal point: 100", "2007-04-26", "2007-08-31"], ["l@2007-06-13", "Low of the June rest, {l@2007-06-13}", "2007-06-13", "2007-08-31"]],
 "steps": [
  { "at": "2007-04-26", "act": "note", "say": "The first trade above 100. The high is {h}, the close {c}.", "ask": { "q": "Does his first lot go in today?", "options": ["Buy the first touch", "Wait for three points through"], "best": null, "after": "Both are his. He bought as a stock crossed 100, and sold at once if it did not run. This one closed under 100 for four days. His price record asks for three points through, and this ladder waits for them." } },
  { "at": "2007-05-07", "act": "buy", "ring": "c", "say": "Close {c}, more than three points through. **Lot 1.** The stop is at 97, three points under the level. The risk is $6.92 a share: call it 1R." },
  { "at": "2007-05-18", "act": "add", "ring": "c", "say": "A new high after a two-day dip, close {c}. **Lot 2.** Average cost is now $106.97." },
  { "at": "2007-06-13", "act": "note", "say": "Four weeks of rest. The low is {l}. A ladder bought in a hurry would be sitting on a small gain by now.", "ask": { "q": "The price stands still. What would he do?", "options": ["Sell, it is stale", "Hold, nothing broke", "Buy the dip"], "best": 1, "after": "He called this a normal reaction. No rule was broken, so the position stays. Buying lower was forbidden." } },
  { "at": "2007-07-05", "act": "add", "ring": "c", "say": "A new high, close {c}. **Lot 3.** The average cost jumps to $115.56 and the stop goes to the June low, $115.40. Three times the shares, and almost nothing at risk." },
  { "at": "2007-07-27", "act": "sell", "ring": "c", "say": "A new high of {h} that does not hold. Read here as his danger signal and sold at {c}. The first lot alone made **5.8R**. All three made **12.3R**." },
  { "at": "2007-08-16", "act": "note", "say": "Nobody rings a bell on the 27th of July. Held to the stop, the first lot still made 1.7R. The ladder made **nothing**." }
 ],
 "note": "Results before costs. The three lots are 100 shares each. R is the $692 first risked."
}
```

Sold at the July warning, three lots of 100 shares made about $8,500 and the first lot alone $4,000. Held to the stop in August, the first lot still made $1,150 and the three together nothing, because the purchases had lifted the average cost from $104 to $116.

## He had the cotton ticker taken out of his office

**Five tries in six weeks.** He was sure that cotton would rise, planned to buy once it passed a certain price, and could not wait. He bought 20,000 bales early, sold at a loss and went back in. Each of five tries cost $25,000 to $30,000. Disgusted, he had the machine that printed cotton prices removed. Two days later the rise began without him, and he put the missed profit at $1 million. He names two faults: he had not waited, and he had got angry with a market (ch. VI).

**After a win.** In the late 1920s he saw that copper and motor shares had stopped rising, and his short sales there showed huge paper profits. So he decided that he could safely sell everything. Over the next six months he lost even more, looking for the top in utilities, which was still to come (ch. III).

He also admits to the wish for "an interest at all times", like a card player who wants to play every hand (ch. I). Against it he set a dull routine: writing prices down by hand until they said something.

## The debts are on file, the millions are talk

The best evidence for his skill is one trade told twice. In October 1921 he told Clarence Barron, the owner of Dow Jones, that he had sold Mexican Petroleum short from 160 to 180 and bought it back at an average of 92. A friend had given Barron nearly the same prices three weeks before ([*They Told Barron*, 1930](https://archive.org/details/theytoldbarronco0000clar)).

Modern biographies say he made $100 million in the crash of 1929. The papers of that autumn print rumours of millions and no total. On 24 October, the first day of panic, he told reporters that he had been buying all morning. Five days later the index was 21% lower.

```figure
{
 "kind": "story",
 "title": "Five weeks of Livermore in the newspapers",
 "graphic": {
  "kind": "price", "symbol": "^GSPC", "name": "S&P 500", "from": "1929-08-01", "to": "1929-12-31", "ma": [],
  "marks": [["1929-10-21", "note", "Rumour: he leads a bear pool and has made millions. He denies the pool."], ["1929-10-24", "note", "He says he has been buying all morning.", "c"], ["1929-11-13", "note", "He says it should go no further.", "c"], ["1929-11-22", "note", "The next day's paper prints talk of a huge payout."]]
 },
 "steps": [
  { "say": "The index closes at a record {c@1929-09-16} on 16 September and starts to slide.", "focus": { "from": "1929-09-03", "to": "1929-10-18" } },
  { "say": "**21 October.** A wire story says he has reportedly made millions on the way down and may lead a pool of bears. He denies the pool and says he trades only for himself.", "focus": { "from": "1929-10-21", "to": "1929-10-23" } },
  { "say": "**24 October**, the first day of panic. He tells reporters he has been buying heavily all morning. By a later account the Treasury repeats the rumour to calm the public. Three sessions of the chart later the index is {size:1929-10-24,1929-10-29} lower.", "focus": { "from": "1929-10-24", "to": "1929-10-29" } },
  { "say": "**13 November.** \"To my mind this situation should go no further\", he says, according to a collection of such remarks printed in 1931. It is the lowest close of the year, {c@1929-11-13}.", "focus": { "from": "1929-11-08", "to": "1929-11-14" } },
  { "say": "**23 November.** A Canadian paper prints Wall Street talk that he paid friends $1.5 million for every $100,000 put in his pool, and that five armed guards protect him.", "focus": { "from": "1929-11-18", "to": "1929-11-29" } }
 ],
 "note": "The index of that time held 90 shares. His own trades of 1929 are not on record.",
 "source": "Yahoo Finance; newspapers as listed under the figure"
}
```

The reports: [21 October](https://archive.org/details/new-castle-news-1929-10-21), [24 October](https://www.loc.gov/resource/sn83045462/1929-10-24/ed-1/?sp=1), [the Treasury's part](https://archive.org/details/sim_new-republic_1930-10-29_64_830), [13 November](https://archive.org/details/c-95-9-an-44-oh-yeah), [23 November](https://archive.org/details/victoriadailytimes19291123). Both agency obituaries of 1940 count 1929 among the years he lost a fortune. [Every sum beside its source](#what-is-on-file-about-his-money)

## What a swing trader can take from him

**Make the first purchase a test.** Say the plan is 500 shares at 100, with a [stop](def:stop) at 97. Bought at once, a failure costs $1,500. With 100 shares first and more only at 101.50, 103, 104.50 and 106, an early failure costs $300. The bill comes later. With all five in, the average cost is 103. A dip back to 103 leaves nothing, where 500 shares bought at 100 would still be $1,500 ahead.

**No clear difference.** On 9,566 breakouts, building up in fifths did no better than buying half the size at once. Its use is to keep an early failure small. [The test](#does-building-up-beat-buying-at-once)

The rule was tested by itself. His judgement was not.

**Never double up on a loser.** His example starts with 100 shares at 50 and doubles every three points down. At 29 the loss is $38,100. Getting out at the first step would have cost $300.

**Held up, at a price.** The price is the average: doubling down without a stop won 99 times in 100 and earned more per trade. Its worst loss was 308 times the normal risk, or $154,000 at $500 a trade, and few accounts survive to collect that average. Buying lower inside a stop that never moved did no harm. [What the count shows](#is-adding-to-a-loser-really-so-bad)

**Sit until something breaks.** In the test the best trade in twenty made all the profit, and the other nineteen together lost money. An exit that is too close misses some of the few.

**No clear difference.** Wider exits earned more per breakout, but the S&P 500 rose enough over the same days to explain it. [The four exits](#does-sitting-longer-pay)

**Take cash out after a good trade.** For years he drew $200,000 or $300,000 at a time and counted the notes. Money he had touched made him less inclined to take headstrong chances. His rule was half of the profit, and he regretted not having kept to it throughout. **Not tested here.**

**With care: buying because a price was passed.** Livermore left quickly when nothing followed.

**Did not hold up as a bare rule.** Bought every time, a one-year high ended in profit once in three and earned less than the S&P 500 over the same days. [Beside the index](#does-sitting-longer-pay)

## Nothing in the book adds up the whole account

His book says to risk a limited amount on any one trade, and gives no figure. It sets no limit for all positions together, for borrowed money, or for size after a run of losses. That gap cannot be called the cause of 1934, because no record of those trades was found. He also wrote that he had lost many millions outside the market, in Florida land, oil wells, aircraft and inventions (ch. IV).

On a $50,000 account, five losses of 10% each leave about $29,500, and it takes a gain of 69% to get back. Five losses of 1% leave about $47,500. Five trades with $500 at risk each are a single $2,500 bet on a morning when everything falls.

> [!test] Try this for ten evenings
> Add up what would be lost if every open position were stopped out tomorrow, as a percentage of the account. On the first evening, write a limit beside it. Do not raise it for ten evenings.
>
> Day traders can do it at each new entry: the loss of the day so far, plus everything still at risk.

**Read next.** [William O'Neil](/research/william-oneil) put a number on the loss. [Mark Minervini](/research/mark-minervini) works with a tight stop. [Paul Tudor Jones](/research/paul-tudor-jones) also adds to winners, and has the limit for the month that is missing here.

## Under the hood

Tested: building up a position, sitting, and doubling down on 9,566 daily [breakouts](def:breakout) in US shares from 2017 to 2026, and the ladder again on 9,920 opening breakouts. Not tested: his choice of shares, his danger signals, and any trade of his own, because no trade log exists in public.

### Does building up beat buying at once?

No clear winner. The test bought each time a liquid share made a new one-year high after at least three months without one. One plan bought the full position. The other bought a fifth, and a further fifth each time the price had risen by half the first risk. One R is what the full position loses at its first stop.

```figure
{
 "kind": "check",
 "title": "Two guesses before the test begins",
 "items": [
  { "q": "Buy 100 breakouts to a new one-year high, each with a sensible stop. How many end with a profit?", "min": 0, "max": 100, "step": 1, "unit": " of 100", "answer": 33, "why": "About one in three, in ten years of US shares after costs. The method lives on a few large winners." },
  { "q": "Now build each position his way, a fifth at a time and only at higher prices. How many end with a profit?", "min": 0, "max": 100, "step": 1, "unit": " of 100", "answer": 20, "why": "One in five. The later purchases raise the average cost, so an ordinary dip is enough to turn a gain into a loss. The size of that effect is what this note is about." }
 ]
}
```

```figure
{
 "kind": "custom",
 "module": "jesse-livermore-ladder",
 "title": "Deal the next breakout",
 "sub": "Real shares in a random order. Dashed red is the stop. Circles are purchases.",
 "height": 640,
 "data": { "full": { "lump": { "win": 33.3, "mean": 0.0274, "avgL": -0.909 }, "ladder": { "win": 19.9, "mean": 0.0012, "avgL": -0.444 } } },
 "alt": "9,566 breakouts of liquid US shares, 2017 to 2026, each traded twice. Bought all at once they returned +0.027R on average with 33% winners. Bought as a ladder of five they returned +0.001R with 20% winners. The ladder's average loss was half as large.",
 "table": { "head": ["Plan", "Average trade", "Winners", "Average loser", "Total"], "rows": [["All at once", "+0.027R", "33.3%", "−0.91R", "+262R"], ["His ladder", "+0.001R", "19.9%", "−0.44R", "+11R"], ["Half the size, at once", "+0.014R", "33.3%", "−0.45R", "+131R"]] },
 "note": "A simulation on past prices. The first 24 trades carry their charts; the rest are results only.",
 "source": "Calculated for this note from Alpaca daily bars, December 2026"
}
```

The ladder halved the average loss, because a third of all breakouts failed before the second purchase. The bill came with the winners: a full ladder starts one R behind. In 4,313 trades the price closed at least one R above the breakout. Bought at once, 27% of them still lost; as ladders, 57% did. At that point a ladder owns three small pieces and is only 0.3R ahead.

Half the shares, bought at once, had the same average loss and a result 0.012R better, which is within the range of luck. An add earns what the exit lets it earn: as a trade of its own it lost 0.01R with the normal exit and made 0.14R with an exit under the 50-day average. Adding by judgment, to a few chosen leaders, was not tested. That is what Livermore said he did.

> [!evidence] How the test was built, all nine versions, and what it cannot show
> **Rules, written down before the first run.** US-listed shares, no funds, delisted ones included. Price of at least $10 and $20 million traded a day over the last 20 days. Signal: a high above the highest high of 252 sessions, when that old high is at least 60 sessions old. Bought at the old high, or at the open if it opened above. R is twice the average daily range of the last 20 days, gaps between sessions included. The stop starts 1R under the purchase and follows 1.5R under the best close. Adds are possible from the second day. Cost 0.1% of every purchase and sale, no dividends. If the stop and an add fall on one day, the stop is assumed to come first.
>
> | Version | At once | Ladder | Reached +1R, then lost: at once | … ladder |
> |---|---|---|---|---|
> | Main test | +0.027 | +0.001 | 27% | 57% |
> | Tighter exit, 2 daily ranges | +0.002 | −0.010 | 6% | 54% |
> | Wider exit, 5 daily ranges | +0.096 | +0.062 | 41% | 58% |
> | Exit under the 50-day average | +0.106 | +0.073 | 37% | 58% |
> | Rungs every 0.25R | +0.027 | +0.005 | 27% | 47% |
> | Rungs every 1R | +0.027 | −0.005 | 27% | 64% |
> | First stop 1 daily range | +0.025 | +0.014 | 45% | 60% |
> | First stop 3 daily ranges | +0.034 | +0.001 | 5% | 55% |
> | Range of six months or more | +0.011 | +0.005 | 27% | 56% |
>
> The last two columns count the trades in which the price closed one R above the breakout. The ladder itself is then about 0.3R ahead. Ladders that were a full R ahead themselves ended as losses in 26% of cases.
>
> **How sure is it?** Breakouts come in clusters, so the errors were counted by month. They are 0.047 for the full position and 0.031 for the ladder, larger than either average, so neither differs from zero. The best year was 2017 (+0.38) and the worst 2022 (−0.46). Scaled to the same average loss, the lump sum was ahead of the ladder in six of nine versions, level in one and behind in two, always by less than two standard errors.
>
> **The first day.** Daily bars do not show whether a low came before or after the purchase. The test counts a stop on that day when the share was bought at its open or also closed under the stop. That leaves 741 unclear cases. If all of them were stops, the full position would average −0.05R and the ladder −0.01R, and the order would turn round. One-minute bars exist for 129 of the 741: 24 had been stopped.
>
> **What it cannot show.** These are mechanical entries in every liquid share. Livermore picked leaders and judged each case. The test has one decade, daily bars, no market impact and no interest. Six trades were removed by hand because the company was being divided and the price fall was no loss. The very largest losses of the doubling plan come from shares with a tiny first risk, so its worst case depends on a handful of odd charts. Prices: Alpaca, all US exchanges, 4 January 2017 to 24 December 2026.

> [!evidence] Other ways to add: half first, after a pullback, in strong markets, in strong shares
> Average result in R after costs. In brackets, a single purchase scaled to the same average loss, which is the fair rival.
>
> | Plan | Normal exit | Exit under the 50-day average | Sold after 60 sessions, first stop kept |
> |---|---|---|---|
> | All at once | +0.027 | +0.106 | +0.125 |
> | Ladder of five | +0.001 (0.013) | +0.074 (0.064) | +0.092 (0.082) |
> | Half first, half at +1R | +0.009 (0.019) | +0.086 (0.081) | +0.106 (0.102) |
> | Half first, half after a pullback | +0.009 (0.017) | +0.087 (0.078) | +0.106 (0.098) |
> | Ladder, whole stop 1R under the newest lot | −0.017 (0.008) | +0.005 (0.029) | +0.003 (0.031) |
>
> A pullback means a dip of at least 0.5R from the best close, after a gain of 0.5R. The second half is bought when the price passes the high of the day before.
>
> The first three ways of adding tie with their rivals. The last one falls behind by two to three standard errors with the first and third exits. Pulling the stop for everything up under each new lot kept losses small and threw out the winners.
>
> **Strong markets and strong shares.** With the S&P 500 above its 50-day average and that above the 200-day (7,193 trades), and in the fifth of shares with the best six months behind them (1,913 trades), the averages rise a little. The ladder stays within one and a quarter standard errors of its rival.
>
> These figures come from a second program, written separately as a check. It reproduces each of the 9,566 main results to within 0.001R.

> [!more] When the pivotal point fails: Apple at 200
> Eight months after the trade above, Apple met the next round number. On 26 December 2007 it traded above $200, and for five sessions in a row it traded above the level and closed below it. The high was $202.96, short of three points through. A buyer at 200 who sold on 2 January 2008 lost 2.6%. By 26 February the price was 43% under its high.
>
> Livermore tells the same story about Anaconda at 300. He bought as it crossed, saw it reach only 302¾, and sold 8,000 shares at once (1940 book, ch. V). A small first lot is cheap insurance against exactly this. The test above shows the premium.

### Does sitting longer pay?

It paid more than selling early, and no more than the market. The tightest exit sold when the price fell two average daily ranges under its best close. The loosest waited for a close under the 50-day average.

```figure
{
 "kind": "bar",
 "title": "The more room the exit left, the better the average trade",
 "sub": "Average result of about 9,500 breakouts in R, after costs, by exit rule",
 "unit": "R", "dp": 3, "labels": "all",
 "x": ["2 daily ranges", "3 ranges", "5 ranges", "50-day average"],
 "series": [
  { "name": "All at once", "values": [0.002, 0.027, 0.096, 0.106] },
  { "name": "His ladder", "values": [-0.010, 0.001, 0.062, 0.073] }
 ],
 "note": "The average holding time was 12, 19, 31 and 27 sessions. The best single results came from shares that rose for months.",
 "source": "Calculated for this note from Alpaca daily bars, 2017 to 2026"
}
```

The best 478 trades, one in twenty, made 2,669R. The other 9,088 lost 2,407R between them. But share prices rose in most of these years, and a longer trade spends longer in a rising market. The same money in the S&P 500 over the same days would have made 0.12R to 0.16R a trade with the normal exit, and 0.18R to 0.22R with the 50-day exit. The breakouts made less with every exit tried.

Livermore told Barron of a miss as well. He had bought the car maker Stutz at 58, sold it at 55, and watched it go to 700.

> [!evidence] Selling half at a target, and selling what does not work at once
> **Partial sales.** Livermore had no rule for them. In the main test, selling half at +2R left the average where it was (+0.025 against +0.027) and made the results less uneven. With the two wide exits it cost a quarter to a third of the average trade. A partial sale buys calm, and the price depends on how far the rest is allowed to run.
>
> **The two-day test.** Wyckoff says Livermore dropped any trade without a profit in two or three days. The observation behind it is right. Breakouts in profit at the close of the second session went on to average +0.49R. The others averaged −0.28R.
>
> The action did not help. Selling the second group at that close would have locked in −0.34R. Keeping them with the stop in place lost 0.28R. By the time a trade looks bad, the price has already taken the damage. With a deadline of three sessions the whole test fell from +0.027R to +0.001R.

### Is adding to a loser really so bad?

The danger is the doubling and the missing exit. A plan with no stop bought as much as it already held at every further R of loss, up to six times, and sold at the first small profit. It won 99.0% of the time and averaged +0.18R a trade, against +0.03R for a single purchase with a stop. The average loser was 47 times the average winner, and the worst lost 308R. That would ruin an account that risks 1% of itself per R three times over. The test had no such account: it could pay every loss, so its average is out of reach for anyone who can run out of money. A person who trades this way sees months of steady proof that it works.

```figure
{
 "kind": "sim",
 "model": "trades",
 "title": "Three ways to lose: often, very often, almost never",
 "sub": "Simulated accounts with the win rates and payoffs measured on the breakouts",
 "params": {
  "win": { "value": 33, "min": 15, "max": 99, "step": 1 },
  "payoff": { "value": 2.1, "min": 0.02, "max": 6, "step": 0.02 },
  "risk": { "value": 1, "min": 0.25, "max": 16, "step": 0.25 },
  "n": { "value": 200, "fixed": true }
 },
 "presets": [["All at once", { "win": 33, "payoff": 2.1, "risk": 1 }], ["His ladder", { "win": 20, "payoff": 4.04, "risk": 0.5 }], ["Doubling down", { "win": 99, "payoff": 0.02, "risk": 16 }]],
 "say": "Pick a preset, then look at the longest losing run. The ladder asks for the most patience of the three.",
 "note": "A simulation with independent trades. Risk is the size of an average loss when 1R is 1% of the account: 1%, 0.5% and 16%."
}
```

The ladder asks for patience of another kind. Four trades in five lose. On the real breakouts, in order of date, the longest run of losing ladders was more than 70.

> [!evidence] An uncomfortable result: buying lower inside the same stop did no harm
> A fourth plan bought one unit at the breakout and one more at a quarter, a half and three quarters of the way down to the stop. The stop itself never moved. It averaged +0.030R, about the same as the full position bought at once, with an average loss of 0.37R in place of 0.91R.
>
> So the harm in averaging down came from the missing stop and the doubling. A lower price inside an unchanged stop is a smaller risk per share. The plan also holds its largest size in the trades that hesitate, and it misses most of the size in the ones that run. The fills are optimistic: a resting buy order in a falling share is filled at once in this test.

### Does it work for day trading?

The bare version did not. The test bought the first trade above the high of the first five minutes, with the stop under the low, in 9,920 shares already up at least 3% before the open. It lost 0.08R a trade after costs, and an assumed cost of 0.2% for the round trip was 0.07R of that. The ladder lost half as much, as half the size would have.

```figure
{
 "kind": "bar",
 "title": "The price was one R up, and the trade still lost",
 "sub": "Of all trades whose price closed at least 1R above the first purchase, the share that ended below zero, percent",
 "unit": "%", "dp": 0, "labels": "all",
 "x": ["Daily breakouts", "5-minute opening range"],
 "series": [
  { "name": "All at once", "values": [27.4, 27.9] },
  { "name": "His ladder", "values": [57.2, 43.9] }
 ],
 "note": "At that price a ladder is itself only about 0.3R ahead. 4,313 daily and 3,907 intraday trades. Daily: trailing stop. Intraday: the first stop stays and the rest is sold at 15:55.",
 "source": "Calculated for this note from Alpaca bars, 2016 to 2026"
}
```

Selling half at 2R left the result at −0.08R and lifted the winners from 36% to 39%. Dropping a trade that showed no profit after 30 minutes was a tie: those trades lost 0.39R when sold at that moment, and 0.39R when kept.

> [!evidence] How the opening-range test was built
> Each morning's 25 most actively traded movers at 09:00 New York time, no funds, delisted shares included. Kept when the gap was 3% to 60%, the price at least $5 and the pre-market turnover at least $5 million. Long only. Entry between 09:35 and 10:59, one cent above the range or at the minute's open if higher. Inside one minute the stop is assumed to come first. Cost 0.1% on each side.
>
> | Plan | Average | Winners | Average loser |
> |---|---|---|---|
> | All at once | −0.080R | 36% | −0.94R |
> | Ladder of five, a rung every 0.5R | −0.044R | 27% | −0.43R |
> | Half the size, at once | −0.040R | 36% | −0.47R |
> | Half sold at +2R | −0.080R | 39% | −0.94R |
> | Out after 30 minutes without a profit | −0.078R | 28% | −0.74R |
>
> The standard error of the first line is 0.015. With a stop trailing 1R behind the best close the picture is nearly the same. This is a test of the bare trigger. It uses no chart reading, no market filter and no choice between the shares, so it says how the plans compare and nothing about a trader who selects.

### What does it mean for swing trades and investments?

An add needs a reason besides comfort. One that fits the numbers: the position is smaller than planned because the first stop was wide, and the add brings it to the planned risk. Another is a new entry with its own stop, judged as its own trade.

For investors, his rule against buying lower was about one share bought with borrowed money. In 1940 he listed once-safe railroads selling for cents. A broad index bought at regular intervals cannot go to zero with one company, and no lender can force a sale. His own timing record, run on a century of the US market, earned less than doing nothing in seven of eight versions.

```figure
{
 "kind": "compare",
 "title": "Livermore's method as rules, with what the test found",
 "cols": [
  { "title": "As he stated it",
    "items": [
     "Trade the leading stock of a leading group, in the direction of the market",
     "Buy as the price goes through a pivotal point: a round number, a new high out of a long range",
     "Fix the sum that may be lost before buying",
     "Start with a fifth. Add only at a higher price than the last purchase",
     "Never buy more of a loser",
     "Sit until a danger signal, then sell everything",
     "Take half of each large profit out of the account"
    ] },
  { "title": "What to do with it",
    "items": [
     "Untested here. Published studies support the direction for portfolios of many shares",
     "Bought everywhere without selection, breakouts earned about nothing after costs with a normal stop, and less than the index with any",
     "Keep it. Everything else is measured from this number",
     "A way of betting smaller. Half the size, bought at once, did the same job. Adds chosen by judgment are untested",
     "Never without a stop. The danger lies in the doubling and the missing exit",
     "Keep it, with an exit that can be measured. More room paid more, in a decade when the index rose",
     "Missing from his card: a limit on the total at risk, and a rule for the size after a run of losses"
    ] }
 ]
}
```

> [!more] The Market Key: a swing chart kept by hand, in six columns
> His second tool was a record of prices that ignores every small move. He said charts confused him and insisted that a trader write the numbers personally. On the first page of the trader's notebook he wanted a warning, in ink, against all inside information. A friend inside a company can say when to buy, he explained, and will not say when to sell (ch. VI).
>
> 1. Pick the two leaders of a group. His example is U.S. Steel and Bethlehem Steel.
> 2. Write a price down only when it is a new extreme. Most days leave no mark.
> 3. Change column after a move of about six points against the last extreme.
> 4. Underline the extreme of the trend and the extreme of the reaction. These two are the pivotal points.
> 5. Three points through one of them confirms the trend. A failure there, and three points the other way, ends it.
>
> The points were meant for active stocks above about $30 (1940 book, ch. VIII and IX). Turned into percent and run on the whole US market from July 1926 to October 2026, the rule was tried with eight swing sizes from 3% to 20%. Holding the market earned 10.2% a year. The rule earned between 8.1% and 10.6%, and only one size of the eight beat holding. Its worst fall was 45% to 78%, against 84% for holding. Method: dividends included, Treasury bills while out, 0.1% a switch, dealt one day late, on [Kenneth French's daily data](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html).

> [!evidence] What published research says about the parts of his method
> - **Buying strength.** Shares that have risen keep outperforming for some months, and nearness to the one-year high carries much of the effect. The studies use portfolios of many shares, mostly before costs. Numbers and limits are in the [trading styles primer](/research/trading-styles-primer).
> - **Leading groups.** Much of the momentum of single shares comes from their industries ([Moskowitz and Grinblatt, 1999](https://ideas.repec.org/a/bla/jfinan/v54y1999i4p1249-1290.html)).
> - **Cutting losers.** Private investors do the reverse. In 10,000 accounts at a discount broker, winners were sold more readily than losers, which later prices did not justify ([Odean, 1998](https://doi.org/10.1111/0022-1082.00072)).
> - **The ladder.** The best argument for it comes from the Turtles, the trend followers trained in the 1980s. Their [rules](https://www.turtletrader.com/average-up/) add a unit each time the price moves half an average daily range, up to four. The test here agrees that such a method needs room: with the two widest exits the ladder tied a smaller lump sum. A trader's [test on gold](https://www.mql5.com/en/blogs/post/785538) in December 2026, with 56,724 trades of a different kind, also found that adding lowered the win rate and created no edge where the single entry had none.
> - **The pivotal point and the Market Key.** No independent test was found. The calculations in this note are a first attempt.
> - **The danger signals.** Too much rests on judgment to test.

### Which rules are really his?

Most of the famous ones are in both books. The 10% loss limit is in neither.

> [!evidence] The rules as he wrote them, and which book each one comes from
> | Rule | Reminiscences (1923, Lefèvre) | How to Trade in Stocks (1940, his own) |
> |---|---|---|
> | Trade with the general trend | Yes, the "line of least resistance" (ch. 5, 10) | Yes (ch. V) |
> | Buy as a stock crosses 100, 200 or 300 | Yes, as an old habit (ch. 14) | Yes, named the pivotal point and widened to new highs and swing points (ch. V) |
> | Test small, add only at better prices | Yes, with sizes (ch. 7, 10) | Yes (ch. VI) |
> | Never average down | Shown by the cotton loss (ch. 12) | A flat rule, with arithmetic (ch. I, IV) |
> | Sit through the move | Yes, its best-known passage (ch. 5) | Yes (ch. I, V, VII) |
> | Four or five trades a year | No | Yes (ch. II) |
> | Two leaders in each leading group | In part (ch. 14) | Yes (ch. III) |
> | Take half of each large profit out in cash | In part (ch. 14) | Yes (ch. IV) |
> | A loss limit as a percentage | No | No. A sum fixed before the trade (ch. VI) |
>
> **His sizes.** 500 shares as 100 at a time (1940 book, ch. VI). 10,000 shares as 2,000 at 110, 2,000 at 111, 2,000 higher, and 4,000 after the first reaction (Reminiscences, ch. 7). Up to 50,000 bales of cotton as 10,000, then 10,000 after a gain of 10 points, then 20,000 after 20 (ch. 10).
>
> **The exit** is a danger signal: a fall of six points or more in one day in a stock that had shown only small ones, followed by a recovery that fails (1940 book, ch. II). Neither book has a price target or a partial sale.
>
> **The first stop** is a sum of money. A contemporary, the publisher Richard Wyckoff, wrote in 1922 that Livermore kept a mental stop a few points away and closed any trade that showed no profit within two or three days ([How I Trade and Invest in Stocks and Bonds, ch. VIII](https://archive.org/details/cu31924031269552)).

> [!evidence] The famous 10% rule is in neither of his books
> Livermore is widely quoted as limiting every loss to 10%. The 1940 first edition was read in full and searched for this note. It names no loss limit in percent. Reminiscences has none either, and neither has the passage on him in Wyckoff's book of 1922.
>
> The earliest place it was found is a later reissue of the 1940 book "with added material from Richard Smitten", a biographer, as quoted by a [market writer in 2023](https://www.kitco.com/news/article/2023-05-02/jesse-livermore-worlds-greatest-trader). Two former portfolio managers of William O'Neil's firm repeat it [without a source](https://catalogimages.wiley.com/images/db/pdf/9781118273029.excerpt.pdf). It is best treated as attributed to him. The magazine interviews he gave Wyckoff in 1921 and 1922 could not be opened and may hold the origin.

> [!more] Five failed probes, and the million he then missed
> He once planned to buy 100,000 bales of cotton when a certain price was passed. He could not wait. Over six weeks he bought 20,000 bales early, five times, and lost $25,000 to $30,000 each time. Then he had the cotton ticker taken out of his office. Two days later the move began without him. It would have been worth $1 million (1940 book, ch. VI).
>
> The gain he aimed at was 33 to 40 times one loss, so one hit in 34 would have paid for all the misses (calculated here; he puts the five losses at almost $200,000, which his own figures do not reach). A method of small tests produces runs of small losses by design. What to do after such a run has to be written down before it starts.

### What is on file about his money?

Two bankruptcy petitions and a will. In 1934 he listed debts of $2,259,212 and assets of $184,900, of which $150,000 was life insurance at its face value (Evening Star, 6 March 1934). His lawyer said that he had failed three times before. Tax arrears came to more than $560,000 ([TIME, 19 March 1934](https://time.com/archive/6894439/business-fourth-down)). The will of 1940 put his estate at less than $10,000 ([Wilmington Morning Star, 6 December 1940](https://www.loc.gov/resource/sn78002169/1940-12-06/ed-1/?sp=7)). Biographers mention trusts for his family, which could not be checked.

The earliest report of a fortune found for this note already has the shape of the later ones. On 12 November 1907 a St. Louis paper wrote that J. L. Livermore had taken at least $3 million out of Wall Street in the autumn panic. The reporter put the name to three of the best-informed operators in the market. None had heard of him. Livermore chuckled when he was told ([St. Louis Post-Dispatch](https://archive.org/details/per_st-louis-post-dispatch_1907-11-12_60_83)).

On Mexican Petroleum he was coy. He might or might not have made $15 million, he told Barron. He also said that he had not dared to be short more than 7,000 shares. That many shares over that fall comes to about $550,000.

> [!evidence] Every sum in the legend, beside the paper that supports it
> | The claim | Who says so | What the documents of the time show |
> |---|---|---|
> | $3 million from the 1907 panic | The press, 12 November 1907, after an interview. TIME repeated it in 1934 | The novel says its trader was worth "over one million" on the evening of the worst day. No account was shown |
> | $3 million on one day, 24 October 1907 | [Forbes, 1999](https://www.forbes.com/global/1999/1227/073_01.html) | No source of 1907 says it |
> | A great banker asked him to stop selling in 1907 | The novel, which gives no name | No report of 1907 found for this note says it |
> | About $15 million on Mexican Petroleum, 1921 | He told Barron he "might or might not" have | At most 7,000 shares short, by his own words in the same talk |
> | Worth about $8 million in 1922 | One man's hearsay in Barron's notes | Nothing |
> | $3 million in wheat, 1925 | His own book. A [wire obituary](https://www.loc.gov/resource/sn82014085/1940-11-29/ed-1/?sp=4) made it $20 million | He gives prices and dates, no statement |
> | $100 million in 1929 | Modern biographies | Reports of "millions" in October and November 1929, all as talk. Both wire obituaries of 1940 list 1929 among the years he lost a fortune |
> | Every creditor before 1934 repaid in full | His lawyer, March 1934 | Not contradicted by anything found |
>
> The Senate investigated short selling and stock pools from 1932 to 1934. Its printed hearings were searched for his name for this note, and he does not appear in the parts that could be read ([FRASER](https://fraser.stlouisfed.org/title/stock-exchange-practices-87)). Two parts loaded incomplete.
>
> His record is graded D on the [scale of this series](/research/investor-styles-method): claimed and unverifiable. No statement, audit or ledger is public.

> [!more] The book came last, and part of the income had another source
> He published his rules in the spring of 1940, six years after the last bankruptcy. They are conclusions, written by a man who had broken them. They do not describe a practice that was paying at the time.
>
> He was also hired to move prices. He ran pools, groups that traded a share together to push it, which was legal before the securities laws of 1934. TIME reported that he raised the shares of the grocery chain Piggly Wiggly by 52 points in one day for its owner. No criminal charge or order of a regulator against him was found.

### What happened after the crash of 1929?

What he held is unknown. On 24 October he told reporters that he was buying; a man accused of causing a crash had good reason to say so. TIME wrote on 4 November that his duel with the bulls was "not a matter of public knowledge" ([TIME, 1929](https://archive.org/details/sim_time_1929-11-04_14_19)). A survey of Wall Street on 30 October found no bear, Livermore included, who would admit a profit ([Bismarck Tribune](https://www.loc.gov/resource/sn85042243/1929-10-30/ed-1/?sp=9)). On 13 November he was quoted as saying that the fall should go no further. Draw what followed.

```figure
{
 "kind": "draw",
 "title": "“This situation should go no further.” Draw the next three years",
 "sub": "S&P 500, last close of each month, 1929 to 1932",
 "x": ["Jan 1929","Feb 1929","Mar 1929","Apr 1929","May 1929","Jun 1929","Jul 1929","Aug 1929","Sep 1929","Oct 1929","Nov 1929","Dec 1929","Jan 1930","Feb 1930","Mar 1930","Apr 1930","May 1930","Jun 1930","Jul 1930","Aug 1930","Sep 1930","Oct 1930","Nov 1930","Dec 1930","Jan 1931","Feb 1931","Mar 1931","Apr 1931","May 1931","Jun 1931","Jul 1931","Aug 1931","Sep 1931","Oct 1931","Nov 1931","Dec 1931","Jan 1932","Feb 1932","Mar 1932","Apr 1932","May 1932","Jun 1932","Jul 1932","Aug 1932"],
 "values": [25.74,25.59,25.53,25.94,24.83,27.41,28.88,31.71,30.16,24.15,20.92,21.45,22.79,23.28,24.15,24.9,24.49,20.46,21.21,21.37,18.59,16.94,16.38,15.34,16.19,18.03,16.69,15.09,13.02,14.83,13.73,13.86,9.71,10.43,9.5,8.12,7.94,8.29,7.31,5.83,4.47,4.43,6.03,8.39],
 "known": 11,
 "min": 0, "max": 34,
 "prompt": "Late November 1929. The fall has stopped and he has been proved right for two weeks. Draw the rest.",
 "reveal": "Your low is {glow} in {glowx}. The real one is **{low}** in {lowx}. He was right for five months. From the high of April 1930 the index then lost five sixths.",
 "marks": [["Apr 1930", "Up 47% from the low"], ["Jun 1932", "The bottom"]],
 "source": "Yahoo Finance, daily closes of the S&P composite"
}
```

Four rallies of 26% to 47% interrupted the fall. A trader who was short was right for 32 months and could be ruined four times. A buyer in November 1929 was right until April.

### What is known of his life?

The dates below separate the press, his own book and the novel. The best-known loss, nine tenths of his money on a cotton expert's advice, is told only in the novel (ch. 12): the trader sells his winning wheat, keeps the losing cotton, and adds to it until he holds 440,000 bales. The newspapers of 1908 confirm a huge position in cotton and large paper losses, and not the advice. George Whelan, who had worked with him, told Barron in 1924 that it was in his blood to be just a trader.

> [!more] Before 1907: the shops where he learned, and why the trick stopped working
> By both books he began as a boy chalking prices on a board in a Boston broker's office. His first trade was a half share in five railroad shares, and his part of the profit was $3.12.
>
> He then bet in bucket shops. A **bucket shop** looked like a broker's office and sent no order anywhere. The customer bet against the shop on the next prices printed by the ticker, the machine that printed every trade on a paper tape.
>
> | | Bucket shop | Stock exchange broker |
> |---|---|---|
> | Price of the trade | The last price on the tape, known before the bet | Whatever the floor pays when the order arrives |
> | Effect of a large order | None | Moves the price against the buyer |
> | Largest loss | The stake, about one point | Can run far past the plan |
> | Cost | A quarter of the stake | Commission plus the slip in price |
> | A steady winner | Is handicapped, then refused | Is welcome |
>
> A bet on a stock at 90 was written at 90⅛ and was wiped out under 89¼. Costs were 25% of the amount at risk, so a player aiming for one point had to win 57.1% of the time to break even (calculated here from chapter 1 of Reminiscences).
>
> The trader of the novel has $10,000 by the age of twenty. In New York the same skill fails him: the tape is minutes old when his orders reach the floor. He makes $50,000 and loses it in the panic of 9 May 1901 (Reminiscences, ch. 2 and 3). TIME told the same story in 1929 as Livermore's own life. None of these early sums has an outside record.

> [!more] His life in thirteen dates
> | When | What | How it is known |
> |---|---|---|
> | 1877 | Born in Massachusetts | Press, 1915 |
> | About 1892 | First trade, profit $3.12 | His account |
> | 9 May 1901 | Loses $50,000 in New York | The novel of 1923, repeated by TIME in 1929 |
> | October 1907 | Short through the panic | $3 million in the press; "over one million" in the novel |
> | Summer 1908 | The papers call him the Cotton King; he loses nine tenths of his money in cotton | Press for the title, the novel for the loss |
> | 17 February 1915 | First bankruptcy petition, debts of $102,474 | [Evening World](https://www.loc.gov/resource/sn83030193/1915-02-17/ed-1/?sp=3) |
> | April 1915 | Bethlehem Steel through 100 rebuilds his stake | The trade is in both books, the rebuilt stake in the novel |
> | 1921 | Short Mexican Petroleum from about 170 to 92 | Told to Clarence Barron at the time |
> | 1924 to 1925 | Wheat, long and then short, over $3 million | His account |
> | October 1929 | Reported to have made millions; denies leading a pool | Press |
> | 5 March 1934 | Second petition, debts of $2,259,212 | [Evening Star](https://www.loc.gov/resource/sn83045462/1934-03-06/ed-1/?sp=19) |
> | 27 June 1934 | Discharged by the court; that report puts the debts at $2.9 million | [Evening Star](https://www.loc.gov/resource/sn83045462/1934-06-28/ed-1/?sp=20) |
> | 5 December 1940 | His will is filed and values the estate at under $10,000 | [Wilmington Morning Star](https://www.loc.gov/resource/sn78002169/1940-12-06/ed-1/?sp=7) |

### What could a trade log show?

Whether the adds were worth it, first of all. The three checks below need only closed trades.

> [!more] Three checks for a trade log: the adds, the best twentieth, the deadline
> **Were the adds worth it?** Take every past trade with an add. Work out its result with the same first lot, no add and the same exit, and again with the full size bought at the start. Compare the three averages in R. In the daily test the add cost about 0.03R a trade against buying at once, and in 30 of every 100 trades whose price had been one R up, it turned a win into a loss. Adds that pass this check on real choices are worth keeping.
>
> **Which twentieth made the money?** Sort all closed trades by result in R. Add up the best 5% and the rest separately. If the rest is negative, as it was here, check how many of the best were cut by a target or a partial sale, and what the exit left behind.
>
> **Does the deadline help?** Split the trades into those in profit at a fixed time after the entry and those that were not. Then compare selling the second group at that moment with holding it to the stop. The first comparison will look convincing. Only the second one decides.

### Where does all this come from?

> [!more] Where to study this style further
> 1. *How to Trade in Stocks* (1940), chapters V to VII: the pivotal point, the cotton blunder and the wheat trade. Short, and his own.
> 2. *Reminiscences of a Stock Operator* (1923), chapters 5, 7, 10 and 12. Best read as a journalist's novel.
> 3. *They Told Barron* (1930), pages 43 to 48: an hour in the room with him in October 1921, written down by a man who did not believe everything he heard.
> 4. The profiles of [William O'Neil](/research/william-oneil) and [Mark Minervini](/research/mark-minervini), who turned the same ideas into rules with numbers. [Paul Tudor Jones](/research/paul-tudor-jones) wrote the foreword to the annotated Reminiscences of 2009.

> [!evidence] Sources, and what could not be checked
> **His words.** Livermore, *How to Trade in Stocks*, Duell, Sloan & Pearce, 1940. Lefèvre, *Reminiscences of a Stock Operator*, Doran, 1923. Wyckoff, *How I Trade and Invest in Stocks and Bonds*, 1922. Barron, *They Told Barron*, Harper, 1930. Angly, *Oh Yeah?*, Viking, 1931.
>
> **Newspapers and magazines, read as scanned text.** St. Louis Post-Dispatch, 12 November 1907. [Evening World, 12 August 1908](https://www.loc.gov/resource/sn83030193/1908-08-12/ed-1/?sp=14) and 17 February 1915. New Castle News, 21 October 1929. [Circleville Herald, 22 October 1929](https://archive.org/details/circleville-herald-1929-10-22). Evening Star, [22](https://www.loc.gov/resource/sn83045462/1929-10-22/ed-1/?sp=13) and 24 October 1929, 6 March and [28 June 1934](https://www.loc.gov/resource/sn83045462/1934-06-28/ed-1/?sp=20). Bismarck Tribune, 30 October 1929. Victoria Daily Times, 23 November 1929. Wilmington Morning Star, [29 November](https://www.loc.gov/resource/sn78002169/1940-11-29/ed-1/?sp=12) and 6 December 1940. TIME, [18 March](https://archive.org/details/sim_time_1929-03-18_13_11) and 4 November 1929, 19 March 1934.
>
> **Prices.** Alpaca daily and one-minute bars for the tests. Yahoo Finance for Apple and for the S&P 500, which before March 1957 is a composite of 90 shares with closing prices only ([Reuters, 2013](https://www.foxbusiness.com/markets/timeline-key-dates-and-milestones-in-the-sp-500s-history)).
>
> **Not settled.** Who first printed $100 million. Which paper carried the remark of 13 November 1929 first. The court file of 1934, which would name his brokers and creditors. The biographies by Sarnoff, Smitten and Rubython were not read in full; claims that rest on them alone are marked or left out.
