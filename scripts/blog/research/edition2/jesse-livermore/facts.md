# Jesse Livermore, edition 2: fact sheet

26 December 2026. Adds to `research/trader-styles/jesse-livermore.facts.md` (edition 1), which stays the source for everything not repeated here.
Newspaper and book texts were found through archive.org's full-text search and read as OCR text (`ID_djvu.txt`), so a digit could be misread; every figure used was read in its sentence.

## New primary sources

| Claim | Source | How checked |
|---|---|---|
| 12 Nov 1907: "at least $3,000,000" taken from Wall Street in six weeks by J. L. Livermore, "28"; not half a dozen of the best informed knew into whose pockets it went; lines of 30,000 to 40,000 shares sold short; dealt through E. F. Hutton and B. R. Williston; three well-informed operators asked by the reporter had not heard of him, one said a gain that size could not stay unknown; he says he prefers to enjoy his gains quietly | St. Louis Post-Dispatch, 12 Nov 1907, wire from the paper's New York bureau. https://archive.org/details/per_st-louis-post-dispatch_1907-11-12_60_83 | OCR read in full (columns broken by advertisements). A week earlier than, and the source of, the Wausau item in edition 1 |
| 29 Sep 1921, "a friend" to Barron: Livermore sold Mexican Petroleum short from 163 to 190 and covered between 84 and 93 | They Told Barron (Harper, 1930), p. 44. https://archive.org/details/theytoldbarronco0000clar | OCR |
| 19 Oct 1921, Livermore himself to Clarence Barron (owner of Dow Jones): sold it from 160 to 180, covered at an average of 92; "might or might not have made $15,000,000"; did not dare to sell more than 7,000 shares because so few were outstanding; bought Stutz at 58, sold at 55, and it went to 700 | same, pp. 45-47 | OCR |
| 28 Mar 1922, D. J. MacMillan to Barron: hears he is worth about $8,000,000, less after taxes | same, p. 249 | OCR; hearsay |
| 15 Apr 1924, George Whelan to Barron: he could not become a permanent bull, "it is in his blood to be just a trader" | same, p. 231 | OCR |
| 18 Mar 1929: TIME gives the career story of Reminiscences as his biography ($3.12, $10,000 at 20, $50,000 made and lost) | https://archive.org/details/sim_time_1929-03-18_13_11 | OCR |
| 21 Oct 1929, International News Service: "reported to have made millions"; reputed "richest bear"; his denial of the bear pool: he does only "what little business I do" as an individual | New Castle News, 21 Oct 1929. https://archive.org/details/new-castle-news-1929-10-21 | OCR |
| 22 Oct 1929: "Reported to Have Made Millions in Stock Mart Drop"; whether he heads a pool or acts alone "is a matter of speculation" | Circleville Herald. https://archive.org/details/circleville-herald-1929-10-22 | OCR |
| 4 Nov 1929: TIME: a month-long duel with Cutten "was not a matter of public knowledge" | https://archive.org/details/sim_time_1929-11-04_14_19 | OCR |
| 13 Nov 1929: "To my mind this situation should go no further" | Angly, Oh Yeah? (Viking, 1931), p. 13. https://archive.org/details/c-95-9-an-44-oh-yeah | OCR of a 1931 collection of public statements; the newspaper it came from was not found |
| 23 Nov 1929: picture caption: said to have cleaned up many millions since early September; "according to Wall Street reports" returned $1,500,000 to each of several friends who had put $100,000 into his bear pool; five armed guards | Victoria Daily Times (British Columbia). https://archive.org/details/victoriadailytimes19291123 | OCR, partly garbled; the figures are clear |
| March 1930: "no one even thought of blaming Jesse Livermore" | North American Review. https://archive.org/details/sim_north-american-review_1930-03_229_3 | OCR. Contradicts the papers of October |
| 29 Oct 1930: the Treasury department itself repeated, on 24 Oct 1929, the rumour that he had been buying all morning | The New Republic. https://archive.org/details/sim_new-republic_1930-10-29_64_830 | OCR |
| No Livermore in the Senate hearings on stock exchange practices, 1932-34 | FRASER, 28 parts, full text searched for "Livermore": one hit, the firm "Morgan, Livermore & Co." The site cuts each part at about 1 MB and two parts came incomplete | https://fraser.stlouisfed.org/title/stock-exchange-practices-87 |

Searches of 1929 to 1945 for a printed "$100,000,000" beside his name returned errors or nothing; the search inside the later biographies shows the figure in Smitten (2001) and in a promotional text, never with a source.

## Original calculation 1: the ladder on every breakout (`prep.js`, `pyramid.js`, `splits.js`, `grid.sh` → `results.json`)

- Data: Alpaca SIP daily bars, all US-listed shares including delisted ones, 2016 to 24 Dec 2026. Funds left out. Splits from the archive, checked against Yahoo's split events. Six trades left out by hand because the "fall" was a company being divided (named in the code).
- Rules of the main test fixed before the first run; they are at the top of `pyramid.js`. Added after seeing results: the six exclusions, the closing of a trade when a share stops trading, the split check, the doubling plan and the eight other versions. None changed the order of the two main plans in the tests as run. 9,566 breakouts in 2,469 shares, entries from 4 Jan 2017.
- Results in R, one R = the full position losing its first stop distance (2 average daily ranges). After 0.1% cost a side.

**Corrected in review (26 Dec 2026).** Shares bought at the open of the breakout day whose low then touched the stop had been left running when they closed above it (84 trades). They are now stopped. All figures below and in the post are the corrected ones; `pyramid.js`, `results.json` and the interactive were run again.

| Plan | Average | s.e. by month | Winners | Average winner | Average loser | Total |
|---|---|---|---|---|---|---|
| All at once | +0.027 | 0.047 | 33.3% | 1.90 | -0.91 | +262 |
| Ladder of five | +0.001 | 0.031 | 19.9% | 1.80 | -0.44 | +11 |
| Half the size, at once | +0.014 | 0.023 | 33.3% | 0.95 | -0.45 | +131 |
| Half sold at +2R | +0.025 | 0.039 | 34.3% | 1.82 | -0.91 | +242 |
| Out after 3 sessions without a profit | +0.001 | 0.033 | 24.6% | 1.91 | -0.62 | +7 |
| Averaging down inside the same stop | +0.030 | 0.019 | 35.9% | 0.75 | -0.37 | +285 |
| Doubling down, no stop | +0.177 | (0.046, simple) | 99.0% | 0.34 | -15.9 | worst -308 |

- The simple standard errors (0.018, 0.013) treated clustered breakouts as independent and were about 2.5 times too small.
- The ladder's average is below the lump sum's in all nine versions. Against a lump sum scaled to the same average loss: behind in six, level in one, ahead in two, always under two standard errors.
- 4,313 trades closed one R above the breakout: 27.4% lost at once, 57.2% as ladders. A ladder is then only 0.3R ahead itself. Ladders that were themselves 1R ahead: 2,438, of which 26.0% lost.
- Exits (2, 3, 5 daily ranges, 50-day average), all at once: +0.002, +0.027, +0.096, +0.106. Ladder: -0.010, +0.001, +0.062, +0.073. Best 478 trades +2,669R; the other 9,088 -2,407R.
- Second session: in profit +0.49, not in profit -0.28; selling the second group then: -0.34.
- Longest run of losing ladders by date: 73 to 78, depending on the order inside a day.
- **First day.** 741 further trades touched the stop level on the entry day, closed above it and were bought after the open: daily bars cannot tell which came first. One-minute bars (`entryday.js`) exist for 129: 24 stopped after the purchase. If all 741 were stops: all at once -0.050, ladder -0.013, and the scaled lump sum falls behind the ladder. No ranking of the two is safe.
- **The index over the same days** (S&P 500, price only, measured from the close before and from the close of the entry day): +0.12 to +0.16R with the main exit, +0.18 to +0.22R with the 50-day exit. The breakouts made less with every exit.
- **Other ways to add** (`review.js --strict 1` → `review-results.txt`, an independent program): half first, a pullback add, strong index, strongest fifth of shares: ties with a smaller lump sum. A stop for everything 1R under the newest lot: worse by 2 to 3 standard errors with two of three exits. Each added lot as its own trade: -0.012R with the main exit, +0.137R with the 50-day exit.
- Limits: daily bars; breakouts cluster; one decade with a strong market; no market impact, financing or dividends; mechanical entries in every liquid share. Left out by rule: first risk under 0.5% of the price (5 trades), openings more than 50% over the old high (10).

## Original calculation 2: the opening range (`orb.js` → `orb.json`)
Data: one-minute bars (Alpaca) of each morning's 25 most active pre-market movers, 2016 to 2026; 17,245 candidates, 9,920 triggers, median risk 3.0% of the price. Rules at the top of `orb.js`, fixed before the first run.

| Plan (rest sold 15:55) | Average | s.e. | Winners | Average loser |
|---|---|---|---|---|
| All at once | -0.080 | 0.015 | 36.1% | -0.94 |
| Ladder | -0.044 | 0.011 | 27.2% | -0.43 |
| Half sold at +2R | -0.080 | 0.013 | 39.2% | -0.94 |
| Out after 30 minutes without a profit | -0.078 | 0.014 | 28.3% | -0.74 |

3,907 trades closed a minute at +1R or better: 27.9% ended as losses at once, 43.9% as ladders. Not in profit after 30 minutes (3,370): sold then -0.395, held -0.392. In profit (4,196): sold then +0.706, held +0.736. Trailing 1R: -0.092 and -0.050; 6.2% and 52.2%. Limits: bare trigger, no selection, no spread data, long only.

## Original calculation 3: his swing rule on the whole market (`key.js`)

Kenneth French daily factors (CRSP market with dividends, T-bills when out), 1 Jul 1926 to 30 Oct 2026. Rule in percent for swing sizes 3 to 20%, dealt a day late, 0.1% a switch. Holding: 10.2% a year, worst fall 84.1%. The rule: 8.1, 9.7, 9.9, 9.6, 9.4, 8.8, 10.6, 10.1% a year (3, 4, 6, 8, 10, 12, 15, 20%); worst falls 45 to 78%. One of eight beat holding.

## Checked again for the cover, the short version and the interactives
- 1934 petition $2,259,212.48 / $184,900: TIME, 19 Mar 1934 (search index; the page itself did not load on 26 Dec). The Library of Congress site was down all day: the filings of 1915 and 1934 and the will of 1940 rest on edition 1's reading.
- S&P composite closes: 13 Nov 1929 17.66 (lowest close of 1929), 24 Oct 25.75, 10 Apr 1930 25.92, 1 Jun 1932 4.40 (Yahoo).
- Apple marks: bars stored in `bars/`.

## Changed
- "No document of 1929 was found under the figure" understated the press. Papers of 21 and 22 October and 23 November 1929 did say that he had made millions. All of them report rumour. None gives a total or $100 million.
- The first printed source of the 1907 sum is a New York wire story of 12 November 1907 with an interview, not the syndicated item of 19 November.
- He is on record as bullish twice in the crash, on 24 October and on 13 November, the day of the year's lowest close.
- The three hypotheses of edition 1 were tested instead of left to the reader: profit in two days, adds on strength, first touch.
- "A pyramid multiplies whatever the exit rule produces" was wrong: it halves the average loss, lowers the win rate and takes about one R off every winner.
- New: one trade told by two people at the time (Mexican Petroleum, 1921).

## Still open
- The 1929 newspaper that first printed the remark of 13 November.
- Who first printed $100 million.
- The court file of 1934 (National Archives, New York), which would list his creditors and brokers.
- The origin of the 10% rule.


## Glossary suggestions (not used as def: links in the post, explained in passing)
- ladder: Buying a position in several parts, each at a higher price than the last. Also called a pyramid.
- atr: Average true range: how far a price typically travels in one day, gaps included.
