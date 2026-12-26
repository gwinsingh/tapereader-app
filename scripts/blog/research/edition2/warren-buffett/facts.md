# Warren Buffett, second edition: facts

Researched 26 December 2026. First-edition facts stay in `research/investor-styles/buffett.facts.md`. Scripts here: `table.js` (yearly table),
`calc.js`, `calc2.js`, `calc3.js`, `calc4.js` (calculations), `float.js` (cost of float), `fetch.js` (slims Yahoo downloads into `data/`).

## New primary sources

| Claim | Number | Source | How checked |
|---|---|---|---|
| Death, 1 Dec 2026, aged 96; tribute by Abel | | https://www.berkshirehathaway.com/news/dec0126.pdf | read in full; gives no place of death |
| Estate: children appointed Personal Corepresentatives 14 Dec, must act jointly | 182,140 A and 1,162 B shares; 38.4% of A; 29.6% of votes; 12.9% of economic interest | Schedule 13D/A, 21 Dec 2026, accession 0001193125-26-505717; Form 3, 0001193125-26-505727 | read the XML |
| Berkshire above 10% of Delta Air Lines | 65,791,238 shares on Form 3 (event 16 Dec); 69,607,000 after purchases 16-18 Dec at about $79-82; bought 3,815,762 | Forms 3 and 4, 0001193125-26-503583 and -503585 | sum of six purchases checked; "over 10%" follows from the Form 3 duty and is reported by TIKR |
| Will | wife $100m and the house, children $20m each, nothing for Abel, shares to the Buffett Family Foundation, given away by end 2034; last updated July 2024 | AP, 14 Dec 2026, https://www.alaskasnewssource.com/2026/12/14/billionaire-warren-buffetts-will-sets-aside-money-all-longtime-employees-his-hq/ | read; court file not opened |
| The 1964 tender | letter 6 May 1964, $11.375 against $11.50 agreed; "monumentally stupid decision"; mill closed 1985 | 2014 letter, "Berkshire: Past, Present and Future" | read |
| Cost of float 1967-1997, year by year | table | 1997 letter, https://www.berkshirehathaway.com/letters/1997.html | copied into float.js |
| Later years | 1999 5.8%, 2000 6%, 2001 12.8% (loss $4,054m), 2002 1.1%, 2003-16 profit, 2017 3.0% (loss $3.2bn), 2018-21 profit, 2022 nominal (loss $98m), 2023-25 profit ($7.26bn after tax in 2025) | letters 1999-2001; annual reports 2003, 2017, 2020, 2022; 2024 letter; release of 28 Feb 2026 | read; 1998 = GEICO 269, reinsurance -21, other small, so a profit |
| Report card | "about a dozen truly good decisions", "no better than so-so" | 2022 letter | read |
| Not selling in the bubble | "I made a big mistake in not selling" | 2003 letter | read |
| Grade D for 1999 | worst absolute and relative year | 1999 letter | read |
| Journal version of "Buffett's Alpha" | Oct 1976 to Mar 2017; 18.6% above bills; volatility 23.5%; Sharpe 0.79; beta 0.69; leverage 1.7 (1.4 narrower); float 35% of liabilities, cost 1.72% | https://rpc.cfainstitute.org/sites/default/files/docs/research-reports/buffett-s-alpha.pdf | read; closes the first edition's open point |
| Book value against price 1965-2018 | 18.7% and 20.5% a year | 2018 letter | read |
| Four falls | -59.1, -37.1, -48.9, -50.7 | 2017 letter | read |
| Nasdaq closing high | 5,048.6 on 10 Mar 2000, the day Berkshire closed at $41,300 | Yahoo ^IXIC, BRK-A | bars |
| Prices | BRK-A $327,560 (31 Aug 2020), $754,800 (end 2025), $859,800 (1 Dec 2026), $882,000 (24 Dec 2026) | Yahoo | bars |

## Original calculations

1. **Lead over the index (calc.js).** Berkshire / index, 1964 = 1: 113.5 at end 1998, 75.1 end 1999, 179.7 end 2008 (peak), 133.9 end 2025. Five best years (1976, 1979,
   1968, 1977, 1971) replaced with the index return: 19.8% becomes 14.9%. (Taking out the five worst as well: 17.8%.)
2. **Every holding period (calc.js).** 1,891 pairs of year-ends. Held 10+ years, bought 1964-1997: 1,207 of 1,207 ahead. Bought 1998-2015: 104 of 171. Check on month ends
   (calc2.js): 34,617 of 34,620; from Dec 1998 64%; from Jan 2003 46.9%. Limits: rounded yearly figures (compound to 19.8% and 10.6%, not 19.7 and 10.5), 1965-67 not calendar
   years, no tax or cost, overlapping periods.
3. **The index with his borrowing (calc3.js).** 1977-2025: index 11.8%, with 1.7x at the yearly cost of float 16.7% (1.4x: 14.8%), Berkshire 20.1%. 1999-2025: 11.3% (1.4x: 10.4%)
   against 9.2%. At bills + 1.5 points: 14.2%. Limit: treats all borrowing as float; yearly rebalancing; riskier than Berkshire.
4. **Cost of float (calc3.js).** 39 of 59 years at or under zero; simple average 2.26%; ten-year Treasury (December averages) 5.86%; bills 4.49%. Above the bond in 8 years.
5. **Coca-Cola (calc2.js).** End June 1998 to 24 Dec 2026 with dividends 5.6% a year, index 8.8%. End 1988 to June 1998: 35.3% against 19.2%.
6. **Waiting for a fall (calc2.js, calc4.js).** $100 a month since 1950. 20% rule, ten years: lower in 67% of 803 windows, median -11.2%; twenty years 76% of 683. Starts 1965-1980: 48%, median
   +2.4%. Starts from 1970: 75%. Five-year high: 67%. Data: Shiller monthly averages (datasets/s-and-p-500 on GitHub), FRED TB3MS; dividends after the data set's last value carried forward.
7. **Monthly saver (calc2.js).** $100 a month end 2006 to Nov 2026 ($24,000): Berkshire $103,745, index $109,933. From end 1996: $262,051 and $237,326.
8. **Fees (calc.js).** $1,000 from end 1964: $60.9m; under 2% and 20% with a yearly high-water mark $3.8m; under his partnership terms $9.4m.

## Changed

- "Nearly all of the lead was built before 1999" is now measured, not only stated by era.
- Leverage 1.6 and Sharpe ratio 0.76 were from the 2013 working paper; the journal gives 1.7 and 0.79.
- First edition said that he "bought most in his worst drawdowns"; true for three of the four large falls, not for 1998-2000 or 2020.
- The first edition's hypothesis on waiting for a 20% fall is now tested, with the period in which it fails.
- "Float cost below zero" (last 20 years) is completed by the bad years: up to 19% in 1984, 12.8% in 2001.
- Approximate 2020 row of the drawdown chart dropped.

## Still open

- Partnership result for 1969 (+6.8%): not in the letters.
- IBM and General Electric results: secondary estimates only.
- Text of the will not opened; whether the trust for his wife holds the 90/10 split is reported by one outlet (IBTimes) and not confirmed by AP.
- 2025 annual report PDF did not download intact; 2025 underwriting is from the results release.
- Statista figure for market value against the economy: not checked against the data.

## Corrected in review (26 Dec 2026, details in review.md)

- The jump of 13-17 March 2000 did have news behind it: the 1999 letter, posted on Saturday 11 March, said buybacks had been considered below $45,000 (letter; Motley Fool, 13 March 2000).
- Held 10+ years, bought end 1998-2000: 51 of 51 ahead; end 2001-2015: 53 of 120 (review-check.js). Printed totals of the 2025 letter give a lead of 132, the rounded years 134.
- Waiting test: the high is counted from 1950, not over a full 50 years; with the older highs the losing shares are unchanged, the ten-year median for 20% is -10.7%, the twenty-year one -8.1%.
- Cost of the Apple shares held at end 2023: $31bn, not $36bn (that was the cost at end 2018).
- Precision Castparts: the letter itself ties the timing of the write-down to the aerospace slump of 2020.
