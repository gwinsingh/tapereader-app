# Trading styles primer: fact sheet

Post: `posts/2026-11-29-trading-styles-primer.md`. Written 29 November 2026.
Every calculated number below was produced by a script (block "Arithmetic"); every price is from the Yahoo Finance
chart endpoint through `chart.js --bars` or a direct download of the same endpoint. "Re-opened" = fetched again on
29 November 2026 for this primer and the number read there.

## 1. Vocabulary: definitions used in the post

- Trend: higher highs and higher lows (up), the reverse (down). Moving average: mean of the last N closes; simple
  (SMA) weights all equally, exponential (EMA) weights recent closes more. The series draws EMA 9, EMA 20, SMA 50,
  SMA 200 on daily charts; EMA 9, EMA 20 and VWAP on intraday charts (`lib/price.js`, README "Price charts").
- Uses (general practice, not a study): 9-day = pace of the current swing; 20-day = where pullbacks in a strong
  trend tend to stop; 50-day = the intermediate trend, the line institutions are said to defend; 200-day = the
  long-term trend and the common market filter. Labelled as convention in the post.
- R, R-multiple, expectancy, position sizing: Van Tharp's definitions. Re-opened:
  https://vantharp.com/tharp-think-trading-concepts/ (R = initial risk per unit set by the exit chosen at entry;
  example $50 stock, exit $40, 1R = $10; expectancy = mean R-multiple; his example +2R, -3R, +10R, -1R = 2R mean;
  sizing example: $100,000, 1% = $1,000, $23 stock with a stop at $17.25 risks $5.75 a share, 173 shares).
- Opening range breakout as tested by Zarattini, Barbon and Aziz (2024): 5-minute range, entry by stop order at the
  range high after a bullish first bar (low after a bearish one), no trade after a doji, stop at 10% of the 14-day
  average true range, exit at the close, 1% of capital at risk, leverage capped at 4x, commission $0.0035 a share.
  Re-opened (paper PDF): https://www.alexandria.unisg.ch/server/api/core/bitstreams/3c2989c4-688d-4d78-8a71-f02690990d51/content
- Options: two paragraphs only, pointing to /blog/options-primer.

## 2. Chart examples: numbers from the bars (Yahoo Finance)

All are pattern examples chosen for the primer, not recommendations and not any trader's trades.

**Microsoft 2021-22 (trend).** 16 Nov 2021 close 339.51, above EMA9 334.51 > EMA20 327.20 > SMA50 308.44 > SMA200
272.41. First close under EMA20 after that: 26 Nov 2021 (329.68 against 332.52). First close under SMA50: 16 Dec 2021
(324.90 against 325.10), regained 21 Dec; 4 Jan 2022 close 329.01 (-1.7%) under SMA50 332.72, and every close under
it until 18 Mar 2022 (checked on the stored bars).
First close under SMA200: 25 Jan 2022 (288.49 against 292.94). SMA50 under SMA200: 15 Mar 2022 (300.08 against 300.36).

**Nvidia 2023-24 (base, breakout, trailing exit).** Prices as traded before the 10-for-1 split of 10 June 2024.
Top of base 24 Aug 2023 high 502.66 (earnings day, close 471.63). Low of base 31 Oct 2023, 392.30: depth 22.0% from
502.66 (calculated). Pivot: 20 Nov 2023 high 505.48. Breakout 8 Jan 2024: +6.4%, close 522.53, low 494.79, volume
1.6 times its 50-day average. Example trade: entry 522.53, stop 494.79, R = 27.74 a share (5.3%).
High 8 Mar 2024, 974.00 (that day -5.5% on 2.2 times average volume). First close under EMA20 since entry: 4 Apr 2024,
859.05 = +12.1R. First close under SMA50: 19 Apr 2024, 762.00 (-10.0% that day) = +8.6R, 21.8% under the high
974.00. At the high the open profit was 16.3R. New closing high 23 May 2024, 1,037.99, after earnings.

**Apple 2019-20 (pullback).** Prices as traded before the 4-for-1 split of 31 Aug 2020. 3 Dec 2019: open 258.31,
high 259.53, low 256.29, close 259.45 (-1.8%), EMA20 260.74. 4 Dec: open 261.07 (above the prior high), close 261.74.
Example trade: entry 261.07, stop 256.29, R = 4.78 (1.8%). 27 Jan 2020 low 304.88 under EMA20 306.76, close 308.95
above. First close under EMA20 since entry: 31 Jan 2020, 309.51 (-4.4%) = +10.1R. High 29 Jan 2020, 327.85.

**Amazon 2021 (failed breakout).** Prices as traded before the 20-for-1 split of 6 June 2022. Pivot: 30 Apr 2021 high
3,554.00 (day after earnings). Base low 11 May 2021, 3,127.37 (12.0% deep; corrected in review, the sheet had 7 Jun
and 10.7%; not used in the post). Breakout 6 Jul 2021: +4.7%, close 3,675.74,
low 3,529.00, 1.9 times average volume. High 13 Jul, 3,773.08. Example trade: entry 3,675.74, stop 3,529.00,
R = 146.74 (4.0%). 19 Jul: open 3,532.58, low 3,499.16: stop hit, -1R, nine sessions after entry. 30 Jul (earnings):
-7.6%, close 3,327.59, 2.9 times average volume, under the pivot and the 50-day average (3,453.98).

**Meta 2023 (earnings gap).** 1 Feb 2023 close 153.12. 2 Feb: open 183.38, high 197.16, low 180.16, close 188.77,
+23.3%, 4.7 times average volume. Example: entry 188.77, stop 180.16, R = 8.61 (4.6%). 9 Feb low 177.27: stop hit
(-1R) on the fifth session after. Pullback low 24 Feb, 167.66. 26 Apr close 209.40 (+10.9% from 188.77); 27 Apr
+13.9% on the next report.

**Microsoft, 4 Nov 2026 (5-minute opening range breakout).** First bar 09:30: open 543.86, high 548.00, low 542.34,
close 546.67 (bullish). Range 5.66 = 1.03%. Entry 548.00 (crossed in the 09:35 bar, high 551.63), stop 542.34,
R = 5.66. 1R = 553.66, reached in the 09:55 bar (high 553.71). 2R = 559.32, never reached: high of the day 559.15
at 15:20, 17 cents short. Last 5-minute close 556.03 = +1.42R (daily close 555.80 = +1.38R).
Daily context: 3 Nov close 520.99; 4 Nov open 543.70, close 555.80, +6.7%, 2.2 times average volume, above the prior
high 551.15 (13 Oct). 5 Nov -3.6%. 20 Nov close 484.52, 12.8% under the 4 Nov close.

**Microsoft, 20 Nov 2026 (the same rule, round trip).** First bar: open 493.47, high 494.40, low 490.88, close 493.82.
R = 3.52. Entry 494.40 in the 09:35 bar (high 498.36, so 1R = 497.92 in the same bar). 2R = 501.44 reached 09:50
(high 501.99). High of day 503.80 at 10:00 = 2.67R; 3R = 504.96 not reached. 11:30 bar low 490.14: range low broken,
-1R if the stop was never moved. Last 5-minute close 485.01. Daily: -2.8%, 1.9 times volume; the 19 Nov close 498.30
was under the 9-, 20- and 50-day averages.

**S&P 500 and its 200-day average (calculated from daily closes, see Arithmetic).**
Bear market: last exit 27 Dec 2007 at 1,476.27; back above 1 Jun 2009 at 942.87: 36.1% lower. Lowest close in
between 54.2% under the exit. Before that exit the rule gave 8 exits from Aug to Dec 2007, each bought back higher
(+0.6% to +2.4%).
Whipsaw: 2015-16: 10 exits, 9 bought back higher (+0.5% to +2.1%), one lower (31 Dec 2015 at 2,043.94, back
11 Mar 2016 at 2,022.19, -1.1%; lowest close in between -10.5%). Over the two calendar years the index rose 4.3% a
year (price only) and the rule lost 1.2% a year. In total, from the last close of 2014 (2,058.90) to the last close
of 2016 (2,238.83): index +8.74%, rule -2.45% (recomputed in review; the post had 8.8% and 2.4%, which are the
figures from the first close of 2015).
17 Nov 2026: close 7,340.53 under the 200-day average (7,344.53), an exit still open on 27 Nov 2026.

## 3. Arithmetic (scripts `calc.js` and `sp200.js`, run 29 Nov 2026; kept in the session scratch folder)

**Position size** (account $100,000, risk 1% = $1,000): Nvidia example, risk 27.74 a share: 36 shares, $18,811,
18.8% of the account. Microsoft 5-minute example, risk 5.66: 176 shares, $96,448, 96.4% of the account; at 0.5%:
88 shares, $48,224.

**Pyramiding against averaging down** (100 shares at $50, stop $48, R = $200). Add 50 at $54, stop for all to $51:
average cost 51.33; stopped at 51 = -$50 = -0.25R; at $60 = +$1,300 = 6.5R against 5.0R without the add.
Average down, 100 more at $48: average cost 49; back at $50 = +$200 = +1R; at $46 = -$600 = -3R; at $44 = -5R.

**Partial exits** (100 trades; 40 stopped at -1R; 60 reach +1R; a share q of those reach +2R; stop never moved).
All out at 1R: +0.20R a trade whatever q. All out at 2R: q 50% -0.10R; q 67% +0.20R; q 80% +0.44R.
Half at 1R and half at 2R: q 50% +0.05R; 67% +0.20R; 80% +0.32R: always midway. Break-even q = 2/3 with the stop
unchanged; 1/2 if the stop goes to the entry price after 1R (and nothing else changes).
The two Microsoft days: all out at 2R: +1.42R and +2R; half at 1R, half at 2R: +1.21R and +1.5R; hold to the close
with the stop at the range low: +1.42R and -1R.

**Expectancy** E = win rate x average win - loss rate x average loss (in R). Table (payoff 0.5, 1, 1.5, 2, 3):
30%: -0.55 -0.40 -0.25 -0.10 +0.20; 40%: -0.40 -0.20 0.00 +0.20 +0.60; 50%: -0.25 0.00 +0.25 +0.50 +1.00;
60%: -0.10 +0.20 +0.50 +0.80 +1.40; 70%: +0.05 +0.40 +0.75 +1.10 +1.80. Break-even win rate 1/(1+payoff):
66.7%, 50%, 40%, 33.3%, 25%. 40% x 2.5R - 60% x 1R = +0.40R. 70% x 0.5R - 30% x 1.3R = -0.04R.

**Losing streaks.** Chance that the next N trades all lose = (1 - w)^N: w 40%: 5 = 7.8%, 8 = 1.68%, 10 = 0.60%;
w 50%: 3.1%, 0.39%, 0.10%; w 60%: 1.0%, 0.07%, 0.01%.
Chance of at least one run of 8 or more losses somewhere in 250 trades (exact, by recursion): w 30% 99.4%; 40% 82.5%;
50% 38.4%; 60% 9.2%; 70% 1.1%. Run of 10+ in 250: 40% 45.2%; 50% 11.2%; 60% 1.5%. Run of 5+ in 100: 40% 97.6%; 50%
81.0%; 60% 45.9%.

**Drawdown of N straight losses** (each a fixed share of what is left) and gain needed to recover:
0.5%: 10 = -4.9% (+5.1%), 20 = -9.5% (+10.5%). 1%: 10 = -9.6% (+10.6%), 20 = -18.2% (+22.3%).
2%: 10 = -18.3% (+22.4%), 20 = -33.2% (+49.8%). General: -10% needs +11.1%, -20% +25%, -30% +42.9%, -50% +100%.

**Costs in R.** Assumption: 2 cents a share each way for spread and slippage plus $0.0035 commission each way =
$0.047 a share round trip. Cost in R = 0.047 / risk per share. Risk $5.00 (a $100 stock, stop 5% away): 0.009R.
$1.00: 0.047R. $0.50: 0.094R. $0.20: 0.235R. $0.10 (a $20 stock, 10-cent stop): 0.47R. Break-even win rate at a
2-to-1 payoff = (1 + c)/3: 33.6%, 34.9%, 36.5%, 41.2%, 49.0%. A 45% win rate at 2R: 0.35R before costs; 0.34R,
0.30R, 0.26R, 0.12R, -0.12R after.

**Kelly** f = w - (1 - w)/payoff: 50% and 2-to-1 = 25%; 40% and 2.5-to-1 = 16%; 55% and 1-to-1 = 10%. Ten straight
losses at 25% of capital each = -94.4%.

**200-day rule on the S&P 500**, daily closes 3 Jan 1950 to 27 Nov 2026, price index, no dividends, cash earns
nothing, no costs, trades at the signal day's close: 226 completed exits; re-entry lower in 23, higher in 203;
median re-entry 1.08% above the exit. Price return 8.23% a year for holding, 7.53% for the rule; out of the market
28.1% of days; worst fall from a high (closes) -56.8% holding, -28.3% rule. 2000-03: 17 exits, 3 re-entered lower
(29 Sep 2000 to 4 Jan 2002: -18.4%; 2 Apr 2002 to 21 Mar 2003: -21.2%).

**Other.** PutWrite index +1,835% from 30 Jun 1986 to 31 Dec 2018 = 9.5% a year (calculated). Jordan and Diltz
116/324 = 35.8%, 208/324 = 64.2%.

## 4. Evidence (protocol section 5), with what was re-opened

**Momentum in stocks.** Jegadeesh and Titman 1993, J. Finance 48(1): US stocks 1965-1989; six-month winners held six
months: "compounded excess return of 12.01% per year". Re-opened: abstract https://ideas.repec.org/a/bla/jfinan/v48y1993i1p65-91.html
and the paper (copy at bauer.uh.edu) for the 12.01%. Part of the gain dissipates in the following two years. 2001
follow-up: profits continued in the 1990s (re-opened, https://ideas.repec.org/a/bla/jfinan/v56y2001i2p699-720.html).
George and Hwang 2004, J. Finance 59(5), 2145-2176: nearness to the 52-week high explains a large part of momentum
profits, forecasts better than past returns, and these returns do not reverse in the long run. Re-opened (abstract
through Crossref, DOI 10.1111/j.1540-6261.2004.00695.x). No magnitudes in the abstract.

**Trend following.** Moskowitz, Ooi, Pedersen 2012, JFE 104(2): 58 liquid futures and forwards; own past 1 to 12
months predicts; partial reversal later; best in extreme markets. Re-opened (abstract).
Hurst, Ooi, Pedersen 2017, JPM 44(1): 67 markets (29 commodities, 11 equity indexes, 15 bond markets, 12 currency
pairs), January 1880 to December 2016, 1-, 3- and 12-month signals, 10% volatility target; positive in each decade,
before and after simulated costs and a hypothetical 2-and-20 fee; warns of weak results in very fast falls such as
1987. Re-opened (paper PDF): https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/AQR-JPM-Fall-2017.pdf
Authors work for AQR, which sells the strategy. Exact decade returns are in a chart: not quoted.
Daniel and Moskowitz 2016, JFE 122(2): crashes in panic states, after market declines, with high volatility, as the
market rebounds; a risk-scaled version about doubles alpha and Sharpe ratio. Re-opened (abstract).

**Moving-average rules.** Brock, Lakonishok, LeBaron 1992, J. Finance 47(5): Dow Jones index 1897-1986, moving
average and trading-range break rules; buy signals followed by higher and less volatile returns than sell signals;
returns after sell signals negative. Re-opened (abstract). Before costs.
Sullivan, Timmermann, White 1999, J. Finance 54(5), 1647-1691: re-tests the same rules with a correction for
data snooping over 100 years of the Dow. Abstract re-opened (https://ideas.repec.org/a/bla/jfinan/v54y1999i5p1647-1691.html);
it states the method only. Out-of-sample result opened in review in the working-paper version (LSE Financial
Markets Group discussion paper 303, October 1998, https://researchonline.lse.ac.uk/id/eprint/119144/1/dp303.pdf):
the Brock results are robust to the data-snooping correction in all four subperiods of 1897-1986; the best rule as
of the end of 1986 (a five-day moving average) had a mean return of 2.8% with a p-value of 0.322 over 1987-1996;
no rule outperformed on S&P 500 futures in that period either. The journal text itself was not opened.
Szakmary, Shen and Sharma 2010, J. Banking and Finance 34(2), 409-426 (added in review; authors at the University
of Richmond, Alabama A&M and Southern Illinois, per OpenAlex): 28 commodity futures markets, 48 years, monthly data;
dual moving-average and channel rules had positive mean excess returns net of transaction costs in at least 22 of
28 markets. Abstract: https://ideas.repec.org/a/eee/jbfina/v34y2010i2p409-426.html
Moskowitz, Ooi and Pedersen: title page gives Ooi and Pedersen at AQR (opened in review,
https://pages.stern.nyu.edu/~lpederse/papers/TimeSeriesMomentum.pdf).
Own arithmetic on the S&P 500, section 3.

**Stops.** Kaminski and Lo 2014, J. Financial Markets 18: framework; daily index futures; at longer sampling
frequencies some stop policies raise expected return and cut volatility. Re-opened (abstract).
Han, Zhou, Zhu, "Taming Momentum Crashes", working paper 2014/2016, SSRN 2407199: 10% stop, worst month of
equal-weighted momentum from -49.79% to -11.34%, Sharpe ratio 0.165 to 0.369, 1926-2011. SSRN not reachable;
those numbers were seen only in secondary copies of an earlier abstract (Crossing Wall Street, CXO Advisory).
Opened in review: the abstract as registered with Crossref (https://api.crossref.org/works/10.2139/ssrn.2407199):
January 1926 to December 2013, maximum monthly loss of equal-weighted momentum from -49.79% to -11.36% and of
value-weighted momentum from -64.97% to -23.28%, Sharpe ratios more than doubled. The post now uses these.

**CAN SLIM.** AAII Journal, July 2023 (the page's publication date is 1 July 2023; the lists are as of 12 June
2023): its screen +19.2% a year (price gain) since 1998 against 5.7% for the S&P 500;
variants 12.2% and 15.4%; on 12 June 2023 no stock passed the original screen. Re-opened:
https://www.aaii.com/journal/article/68036-a-tribute-to-william-o-neil-revisiting-the-can-slim-strategy
Lutey and Rayome 2022, J. Accounting and Finance 22(2): live paper test July 2014 to February 2017, five stocks at a
time, beat the S&P 500 by 20% over the period. Re-opened (journal page): https://articlegateway.com/index.php/JAF/article/view/5134

**Opening range breakout.** Holmberg, Lönnbark, Lundström 2013, Finance Research Letters 10(1): returns
significantly above zero and success rate above a fair game; no numbers in the abstract. Re-opened (abstract).
Lundström 2013, Umeå Economic Studies 861: about 200 basis points a day between highest and lowest volatility state
for crude oil futures, about 150 for S&P 500 futures. Re-opened (abstract).
Zarattini and Aziz 2023 (SSRN 4416622): QQQ, 2016-2023; abstract (read through Semantic Scholar): annualised alpha
33% net of commissions; with the leveraged fund TQQQ 1,484% against 169% for holding QQQ.
Zarattini, Barbon, Aziz 2024 (Swiss Finance Institute 24-98; paper dated 16 Feb 2024): more than 7,000 US stocks,
1 Jan 2016 to 31 Dec 2023. All eligible stocks: +29% total, 3.2% a year, Sharpe 0.48, against 198% and 14.2% for the
S&P 500. Top 20 by relative volume in the first five minutes: +1,637%, 41.6% a year, volatility 14.8%, Sharpe 2.81,
hit ratio 48.4%, worst drawdown 12%. Average result -0.02R with relative volume under 100%, +0.08R above 100%,
+0.38R above 30 times. Commission $0.0035 a share; no slippage term found in the paper. Affiliations on the title
page: Zarattini, Concretum Research (Lugano); Barbon, University of St. Gallen and Swiss Finance Institute; Aziz,
Peak Capital Trading and Bear Bull Traders (Vancouver). Re-opened (paper).
Firms' own pages, opened in review on 29 Nov 2026: concretumgroup.com ("Data-Driven Quant Firm"; research
publications, software for traders, and "Trading: We exploit statistical edges in proprietary accounts");
peakcapitaltrading.com ("a proprietary trading firm based in Vancouver", formed in 2020, Andrew Aziz listed as
Managing Partner); bearbulltraders.com/about (day-trading education and community; "Our Founder: Meet Andrew Aziz").
The paper's own numbers were re-read in review: table gives ORB Base 29%, 3.2%, Sharpe 0.48, drawdown 13%; top 20
by relative volume 1,637%, 41.6%, volatility 14.8%, Sharpe 2.81, hit 48.4%, drawdown 12%; S&P 500 198%, 14.2%.
(41.6% a year is the paper's own figure; 1,637% over exactly eight years compounds to 42.9%.)
Zarattini, Aziz, Barbon 2024 (SPY intraday momentum): 1,985% net, 19.6% a year, Sharpe 1.33, 2007 to early 2024,
commission $0.0035 and slippage $0.001 a share. Re-opened (paper).
Crabel 1990: origin of the term; not opened.

**Day-trader base rates.** Barber, Lee, Liu, Odean 2014, J. Financial Markets 18: Taiwan 1992-2006; top 500 of one
year earn 37.9 basis points a day after fees the next year, bottom -28.9; under 1% predictably profitable net of
fees. Re-opened (abstract). Same authors 2009, RFS 22(2): individuals lose 3.8 percentage points a year = 2.2% of GDP;
nearly all from aggressive orders. Re-opened (abstract).
Chague, De-Losso, Giovannetti 2019, FGV EESP 525: Brazil, began 2013-2015, persisted 300+ days: 97% lost; 0.4% earned
more than a bank teller ($54 a day); best $310 a day with standard deviation $2,560; no learning. Re-opened (abstract).
Jordan and Diltz 2003, FAJ 59(6), 85-94: 324 day traders at seven branches of one US firm, February 1998 to October
1999: 35.8% net profit after commissions, 64.2% net loss; average gross profit above $8,000, average net about -$750;
19.4% made more than $5,000; profits moved with the Nasdaq. Re-opened: https://ideas.repec.org/a/taf/ufajxx/v59y2003i6p85-94.html
NASAA 1999: 4,093 trades in 26 accounts; 70% lost money with a "100% risk of ruin"; 3 accounts (11.5%) able to trade
short term at a profit. Re-opened (report PDF).
Barber and Odean 2000, J. Finance 55(2): 66,465 households 1991-1996; most active 11.4% a year, market 17.9%, average
household 16.4%. Re-opened (abstract).
SEC, "Day Trading: Your Dollars at Risk" (2005): day traders typically suffer severe losses in their first months.
Re-opened: https://www.sec.gov/investor/pubs/daytips.htm

**Option selling.** Coval and Shumway 2001, J. Finance 56(3): zero-beta at-the-money straddles lose about 3% a week.
Re-opened (abstract). Bondarenko 2019 for Cboe: 30 Jun 1986 to 31 Dec 2018; PUT +1,835%, volatility 9.95% against
14.93% for the S&P 500; put-protection index +708%; average VIX 19.3% against realised 15.1% for 1990-2018; PUT
skewness -2.09 against -0.81. Re-opened (Cboe summary of 29 May 2019):
https://www.cboe.com/insights/posts/white-paper-shows-volatility-risk-premium-facilitated-higher-risk-adjusted-returns-for-put-index
The 2016-edition figures (10.13% against 9.85%) not confirmed: left out. Whaley 2002: not re-opened: left out.

**Tail hedging.** Ilmanen, Thapar, Tummala, Villalon 2021, J. Systematic Investing 1(1): January 1985 to March 2020;
monthly 5% out-of-the-money one-month put: persistently negative; gains in sharp falls spent soon after; trend
positive; Cboe Eurekahedge tail risk index about -2% a year since 2008 and -8% a year in the 2010s. Authors at AQR.
Re-opened (paper).

**Earnings drift.** Bernard and Thomas 1989, J. Accounting Research 27 (supplement), 1-36: citation confirmed
(Crossref). Text and magnitudes not opened; the 60-day drift is given as the commonly reported finding, marked.
Size, from a review opened in review (Fink, "A Review of the Post-Earnings-Announcement Drift", University of Graz
working paper 2020-04, https://static.uni-graz.at/fileadmin/sowi/Working_Paper/2020-04_Fink.pdf): Bernard and
Thomas show a drift of about 2% up (down) over 60 trading days for the highest (lowest) surprise decile, about 4%
a quarter or 18% a year between them. The 1989 paper itself is still not opened.

**Sizing.** Kelly 1956, Bell System Technical Journal 35(4): maximum growth rate equals the information rate.
Re-opened (paper). Tharp: re-opened (concept page).

**Costs.** Frazzini, Israel, Moskowitz 2012 (AQR working paper): nearly $1 trillion of live trades, 19 developed
markets, 1998-2011; costs many times smaller than earlier estimates; size, value, momentum survive at very large
size; short-term reversal does not. Re-opened (AQR summary).
Novy-Marx and Velikov 2016, RFS 29(1): most anomalies with under 50% monthly turnover keep significant net spreads;
few faster ones do. Re-opened (abstract). Lesmond, Schill, Zhou 2004: no abstract reachable: left out.

## 5. Method grades proposed (protocol section 6)

As set in review against the definitions of protocol section 6 (the post's table uses these):

- Stock momentum and the 52-week high: M1 (two academic groups, later data, costs studied by others; portfolios,
  not chart setups).
- Trend following across markets: M1, resting on the independent commodity-futures test after costs (Szakmary and
  others); the 2012 journal study and the century simulation have authors at AQR.
- An index against its moving average: M1 that there is no reliable extra return (Sullivan, Timmermann and White out
  of sample); M2 for smaller falls, because the 200-day count is the primer's own arithmetic. Was "M1 for smaller
  falls, not for extra return".
- Stop-loss rules: M2 as the nearest grade (one journal framework on index futures; one working paper before costs).
- CAN SLIM screens: M2 (a membership organisation's screen without costs; one short live test).
- Chart patterns as drawn (cup with handle, volatility contraction, follow-through day): M3.
- Opening range breakout: M2 (one eight-year period, interested authors; older futures papers independent but thin).
- Day trading by individuals, as a population: M1 evidence that most lose.
- Selling index options, cash-backed: M1 that the premium exists (Coval and Shumway); M2 for the index return
  (published by the exchange, before costs); leveraged versions untested here.
- Tail hedging by monthly puts: M1 that the mechanical version costs money (Coval and Shumway are independent; the
  AQR study is by an interested firm); specialist versions M2.

## Charts

1. MSFT, 2021-10-01 to 2022-04-29, 1d: an uptrend with the four averages in order, then the order breaking. (b) pattern example.
2. NVDA, 2023-08-01 to 2024-02-09, 1d, compare ^GSPC: base, pivot, breakout on volume, relative strength. (b).
3. AAPL, 2019-10-01 to 2020-02-14, 1d: pullback to the 20-day average, entry, stop, exit on a close under it. (b).
4. AMZN, 2021-04-01 to 2021-09-10, 1d: breakout that fails and hits the stop (failure chart). (b).
5. META, 2022-12-15 to 2023-05-31, 1d: earnings gap, a stop under the gap day's low hit, then the drift. (b).
6. MSFT, 2026-11-04, 5m: opening range breakout with entry, stop, 1R and 2R levels; 2R missed. (b).
7. MSFT, 2026-08-17 to 2026-11-27, 1d: the same day on the daily chart; the daily breakout fails. (b).
8. MSFT, 2026-11-20, 5m: the same rule reaching 2.67R and returning to the stop (failure chart). (b).
9. NVDA, 2023-12-15 to 2024-06-07, 1d: trailing exits under the 20-day and the 50-day average. (b).
10. ^GSPC, 2007-06-01 to 2009-12-31, 1wk: the 200-day rule (40-week average) in a bear market. (b), index.
11. ^GSPC, 2015-06-01 to 2016-04-29, 1d: the 200-day rule whipsawing (failure chart). (b), index.

## Scorecard

Not applicable: the primer profiles no person.

## Not verified

- Sullivan, Timmermann and White (1999): the journal text. The out-of-sample result was confirmed in review from
  the 1998 working-paper version.
- Han, Zhou and Zhu: the paper itself. Its figures were confirmed in review from the abstract registered with
  Crossref (and differ slightly from the earlier secondary copies).
- Bernard and Thomas (1989): the paper itself. The size of the drift now rests on a 2020 review (Fink).
- Bondarenko's 2016-edition return figures; Whaley (2002); Lesmond, Schill and Zhou (2004); Crabel (1990): left out
  or named without numbers.
- George and Hwang: magnitudes (none in the abstract).
- The uses of the 9-, 20-, 50- and 200-day averages are trading convention, not a tested result.
- The cost assumption of 2 cents a share each way is an illustration, not a measured retail cost.
- No news cause is given for any chart example; none was researched. The marks "the day after earnings" (Nvidia
  24 Aug 2023 and 23 May 2024; Amazon 30 Apr and 30 Jul 2021; Meta 2 Feb and 27 Apr 2023) were confirmed in review
  from the companies' 8-K filings (item 2.02) on SEC EDGAR, each accepted after the 4 pm close: Nvidia 23 Aug 2023
  (0001045810-23-000171) and 22 May 2024 (0001045810-24-000113); Amazon 29 Apr 2021 (0001018724-21-000008) and
  29 Jul 2021 (0001018724-21-000018); Meta 1 Feb 2023 (0001326801-23-000008) and 26 Apr 2023 (0001326801-23-000063).
- The 5-minute bars of 4 and 20 November 2026 matched a fresh download on 29 Nov 2026. Yahoo keeps 5-minute bars
  for about 60 days, so they cannot be refetched after early January 2027 (4 Nov) and mid-January 2027 (20 Nov).
- The daily bar of 4 Nov 2026 has a low of 542.30; the first 5-minute bar has 542.34. The post uses the 5-minute
  figure for the range low. No later 5-minute bar trades at or under it.
- Relative strength of the Nvidia chart (first bar = 100): 106.1 on 24 Aug 2023, 95.7 on 31 Oct, 109.1 on 20 Nov,
  102.9 on 5 Jan 2024, 107.9 on the breakout day, new high on 9 Jan (computed from the stored bars).
- Searches used: 3 of 14 (Han, Zhou and Zhu; Bernard and Thomas; Jordan and Diltz).
