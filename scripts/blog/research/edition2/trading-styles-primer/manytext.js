// node manytext.js -> many-text.json: the paragraphs and the figure about the 408 days (numbers from data/read-output.txt and data/many-summary.json)
const fs = require("fs"), s = JSON.parse(fs.readFileSync(__dirname + "/data/many-summary.json")), o = JSON.parse(fs.readFileSync(__dirname + "/data/oneday.json")).plans;
const e = s.avg.map(x => x[1]); console.log("range of the margins", Math.min(...e), Math.max(...e), "n", Math.min(...s.avg.map(x => x[2])), Math.max(...s.avg.map(x => x[2])), "above zero", s.avg.filter(x => x[0] > 0).length);
const pts = o.map((p, i) => [+p.r.toFixed(2), s.avg[i][0], p.s]);
const fig = { kind: "scatter", title: "What a plan did on 4 November says nothing about what it does on average", sub: "Each dot is one of the 150 plans, in R. Across: its result in Microsoft on that day, before costs. Upward: its average on 408 random days, after costs of 0.05% each way", points: pts, groups: ["Stop under the opening range", "Stop halfway"], xName: "Result on 4 November 2026", yName: "Average result, 2016 to 2026", xUnit: "R", yUnit: "R", notes: [[9.84, -0.13, "first that day", "l"], [-2.25, 0.015, "last that day"]], note: "Each average is known only to within 0.05 to 0.48R. The rules ran by themselves, on every gap morning drawn, without a trader who might have skipped some.", source: "Computed for this note from one-minute bars (Alpaca) and Yahoo Finance prices" };
const MANY = `## On 408 random days no plan stood out, and the winners of 4 November lost

One morning can show what the words mean. It cannot say which plan is good, because when 150 plans meet one morning, one of them has to come first. So the same 150 plans were run on 408 trading days drawn at random from 2016 to 2026, on the shares that had jumped at least 3% on heavy trading by nine o'clock, half an hour before the open. That gave 2,400 cases, and 1,566 of them broke out of their opening range. Each purchase and each sale paid 0.05%.

\`\`\`figure
${JSON.stringify(fig)}
\`\`\`

Three plans shared first place on 4 November with 9.8R. On average they lose 0.09, 0.12 and 0.17R a trade. The highest average of all belongs to a plan that came last that day. It is +0.015R, which is nothing. Two others are above zero by less than a thousandth of an R. None of the 150 beats zero by more than chance allows. With so many tries that says something: if all of them were worth nothing, about four would still be expected to look clearly good by luck. (The plans resemble each other, so that number is rough.) A small real edge could still hide here, because even the plain breakout is known only to within a tenth of an R.

The choices that traders argue about most hardly moved the average. Selling half at 1R changed it by 0.01R, raising the stop to the entry by 0.01R, adding by −0.02R, each give or take 0.03. They changed how trading *feels*. With nothing sold early, 35% of the trades won. With everything sold at 1R it was 48%. With the stop raised to the entry it was 28%.

Waiting for the dip gave a better price and missed the 215 breakouts that never looked back. Those made 1.0R on average. The dip buyer finds out only afterwards which ones they were.

**What was not tested is the trader.** The rules bought every breakout on the list. They did not read the news, watch the flow of orders, look at the longer chart or pass on a weak one. They never sold short. Opening ranges of one and of fifteen minutes were checked only for the plain breakout. After costs neither was clearly above zero, and for the one-minute range the data are too coarse to settle it. The result says that the bare pattern paid nothing reliable. What a person adds by choosing is a separate question, and that person's own log can answer it. The tests at the end of this page say how.

> [!more] Two sums behind the exit and the add
> **Holding on from 1R to 2R** with the stop left in place risks 2R, the open gain and the first stake, to make 1R more. It pays only if more than two in three of those trades get there. With the stop raised to the entry, one in two is enough, and more trades are thrown out by an ordinary dip. Selling half always lands midway between the two plans.
>
> **Adding to a winner:** 100 shares at $50 with a stop at $48 risk $200. At $54, 50 more are bought and the stop for all goes to $51. Stopped there, the trade loses $50. Sold at $60 it makes $1,300 in place of $1,000.
>
> **Adding to a loser:** the same 100 shares, and 100 more at $48 where the stop should have worked. Back at $50 that makes $200. At $46 it has lost $600, three times the plan, and there is no stop left.
>
> **The same rule sixteen days later.** On 20 November 2026 Microsoft broke out of its opening range again, was ahead by 2.7R within half an hour, and fell back through the stop before noon. A plan that sold at 2R made 2R. A plan that waited for more lost 1R.

> [!evidence] How the 150 plans were built and tested, with the table
> **The menu.** Three triggers, two stops, three choices at +1R, three rules for the stop afterwards, adding or not, and sold at the close or a day later. Selling everything at 1R ends the later choices, which leaves 150. Size does not matter when results are counted in R. The menu is this note's own, so "82 of 150 lost" describes the menu as well as the day.
>
> **The cases.** Every morning's list, as it stood at 09:00, of the 25 rising or falling shares with the most money traded before the open, shares that were later delisted included. Nothing from after 09:00 enters the choice. A share was kept when the gap was +3% to +60%, the price at least $5 and that money at least $5m. Microsoft on 4 November had passed the same filter. The days were shuffled once, before any result was seen, and worked through for a fixed time. That covered 448 of 2,761 days, and 408 of them had a case. The rules were written down before the first run.
>
> | Plan | Average after costs | Won | Change against the plain breakout, same trades |
> |---|---|---|---|
> | Plain breakout: stop under the range, all kept, sold at the close | −0.09R ± 0.10 | 35% | |
> | Half sold at 1R | −0.08R ± 0.07 | 39% | +0.01R ± 0.03 |
> | All sold at 1R | −0.07R ± 0.06 | 48% | +0.02R ± 0.06 |
> | Stop raised to the entry at 1R | −0.08R ± 0.09 | 28% | +0.01R ± 0.03 |
> | Out under VWAP after 1R | −0.07R ± 0.08 | 41% | +0.02R ± 0.04 |
> | Half as much again at 1.5R | −0.11R ± 0.12 | 34% | −0.02R ± 0.03 |
> | Kept one more day | −0.06R ± 0.18 | 29% | +0.03R ± 0.12 |
> | Stop halfway | −0.05R ± 0.14 | 25% | +0.04R ± 0.07 |
> | First dip to VWAP | −0.16R ± 0.12 | 31% | other trades |
> | Bought at once, breakout or not | −0.25R ± 0.12 | 22% | other trades |
>
> The margins cover 95% and treat each day as one observation. Without costs the plain breakout averages −0.04R, and at 0.1% each way −0.14R. A larger run of the same breakout for the [Jesse Livermore](/research/jesse-livermore) note, on 9,920 cases with costs of 0.1%, gave −0.08R ± 0.03. With the index above its 200-day average the plain breakout made −0.08R, below it −0.12R, no clear difference.
>
> **What could be wrong.** The cost is a flat rate, not measured fills. It is small here because the opening range of these shares is wide: the typical stop was 3% away, so 0.05% each way took about 0.03R. With a stop 0.5% away the same rate takes 0.2R. One-minute bars do not show the order of prices inside a minute. In the entry minute the stop counted only if the minute closed below it. Counted against the trade, the tight stop averages −0.14R instead of −0.05R, and the plain breakout does not change. Purchases that needed a stop closer than 0.25% of the price were skipped. Short sales were not tested.
>
> **One assumption changed.** A second program, written separately, repeated the plain breakout on the same cases and gave the same averages. It then changed the length of the opening range. Results after costs of 0.05% each way:
>
> | Opening range | Trades | Sold at the close | Sold at 2R or the close |
> |---|---|---|---|
> | 1 minute | 1,929 | +0.01R ± 0.14 | +0.04R ± 0.08 |
> | 1 minute, doubtful entry minutes counted as losses | 1,929 | −0.11R ± 0.13 | −0.07R ± 0.07 |
> | 5 minutes | 1,566 | −0.09R ± 0.10 | −0.08R ± 0.08 |
> | 15 minutes | 1,176 | −0.02R ± 0.09 | −0.02R ± 0.08 |
>
> For the one-minute range, one-minute bars are too coarse: often the same bar touches the entry and the stop. Without costs the kind reading of the 2R exit is +0.12R ± 0.08, the strict one +0.02R ± 0.07.`;
fs.writeFileSync(__dirname + "/many-text.json", JSON.stringify({ MANY, SHORT: "The same 150 plans, run on 408 random days of the past eleven years, had no winner. **After small costs three averages were above zero, none by more than chance.** The best plans of 4 November were not among them.", TEST: "- **Choosing.** Log every setup that met the written rule, the ones passed on as well, and work out what those would have made. Compare the trades taken with all of them. The number to beat is the average of everything; for the blind rule above it was −0.09R, give or take 0.10.\n> - **How long to wait.** Single results of the plain breakout scatter by 1.4R around their average. An edge of 0.2R a trade needs about 190 trades to show clearly, one of 0.1R about 750. Before that, judge the choosing and the costs.\n> - **The first minute.** For breakouts of a one-minute range, note whether the stop was touched within a minute of the purchase. In the test above that detail alone moved the average by 0.1R, and only real fills can settle it.\n> - **Exits.** For each trade, write down what it would have made with half sold at 1R and with nothing sold. The number to beat is the mechanical one: a difference of 0.01R, give or take 0.03." }, null, 1));
