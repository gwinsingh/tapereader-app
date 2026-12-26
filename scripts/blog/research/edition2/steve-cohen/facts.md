# Steve Cohen, second edition: facts

Researched 26 December 2026. First-edition facts stay in `research/trader-styles/steve-cohen.facts.md`. Legal wording there still holds; additions below.
"Extract" = read only in a search result's extract, because the page refuses automated readers. Such claims are marked in the note.

## New primary sources

| Claim | Number | Source | How checked |
|---|---|---|---|
| Fees at SAC | "approximately three percent" of assets, "up to 50 percent" of returns | Indictment, 25 Jul 2013, para 3, https://www.justice.gov/sites/default/files/usao-sdny/legacy/2015/03/25/SAC%20Indictment%20%28Stamped%29.pdf | read in full (Wayback copy, scanned text) |
| Number of books | "up to approximately 100 internal portfolios"; managers could hold positions contrary to each other, paid on their own book | same, paras 9-10 | read |
| Elan and Wyeth | largest equity position, over $700m; about $260m shorted; about $276m (ALLEGATION; the SEC order gives the figures used in the note) | same, para 31 | read. The indictment also describes Dell, Aug 2008 (about $12.5m sold by the owner's portfolio); left out: the related charges against Steinberg and Horvath were dropped and the SEC did not pursue it |
| "relentless pursuit" of an edge | allegation; companies pleaded guilty; no admissions about individuals | same, para 7 | read |
| Point72 fees | 1.50% to 2.85% of net assets; performance share (percentage not stated); pass-through of all related expenses, no limit | Form ADV Part 2A, 31 Mar 2026, https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1037764, Item 5 | read |
| Netting | managers may hold offsetting positions in one fund, each may be paid; costs "without accomplishing any net investment result" | same, Item 8 | read |
| Regulatory assets | $274,097,700,000 at 31 Dec 2025, unaudited | same, Item 4 | read. 274.1 / 45.7 = 6.0. Regulatory assets are gross |
| Steinberg, Horvath | court entered orders of nolle prosequi; SEC did not pursue the Sigma part "after his conviction was overturned" | same, Item 9 | read; closes the first edition's open point except for the exact date |
| CFTC order | 16 Aug 2016; no activity needing registration until at least 31 Dec 2017 | https://www.cftc.gov/PressRoom/PressReleases/7428-16 | read |
| Shareholder suits | RICO claims dismissed 28 Apr 2015; Wyeth settlement approved 30 Sep 2016; Elan 12 May 2017, $135m; Elan plaintiffs dismissed claims against Cohen separately | Form ADV; https://news.bloomberglaw.com/securities-law/sac-capitals-135-million-insider-settlement-approved | read. Wyeth sum of $10m: extracts (NBC, Fortune), left out |
| Fairfax | filed 2006, about $6bn; dismissed 2011; reversed Apr 2017; dismissed 2018 (no personal jurisdiction); affirmed 12 Jan 2023; NJ Supreme Court denied review 14 Nov 2023 | Form ADV, Item 9 | read |
| Supreme Court, Martoma | docket says 3 June 2019; the Form ADV says 5 June | docket kept | |
| Sentences | Longueuil 30 months (FBI, 29 Jul 2011, extract); Freeman no prison, Feb 2015 (Compliance Week, read); Wang two years' probation (US Attorney, extract) | links in the note | C.B. Lee: not found |
| Cohen on cutting losses, 2016 | prefers "flexibility"; "get rolled over by markets" | https://fortune.com/2016/10/21/billionaire-steve-cohen-point72-interview/ | read |
| January 2021 | Point72 -9% for the month; about $1bn already in Melvin | Bloomberg 2 Feb 2021 (extract); Fox Business/Reuters citing NYT (read) | rest of the year: 1.0922/0.91 = +20.0% |
| Point72 leaves Melvin | redeeming the $750m, 12 Mar 2022 | Bloomberg (extract, three carriers) | |
| Point72 returns | 2019 about 16% (Bloomberg, extract); 2021 9.22% (CNBC via NBC Chicago, read); 2023 10.6% (Business Insider, read in a mirror copy, https://yibucacukefe.pages.dev/..., not linked); 2024 19% (Institutional Investor, read); 2025 17.5% (Bloomberg, read); 2026 to Nov 11.2% (Hedgeweek, 3 Dec 2026, read) | | 2023 is supported by "fourth double-digit year in a row" in 2025 |
| Withdrawals | 8.33% a quarter from January 2027, three years to leave | Bloomberg, 25 Sep 2026, news.bgov.com | read |
| Investors kept 41 cents of each dollar in 2023 (54 in 2021) | BNP Paribas survey | Bloomberg via FA Magazine | read. A Bloomberg graphic was summarised the other way round (59 and 46 cents: the managers' share) |
| Drawdown rules for managers | Man Group, "You're Fired!", https://www.man.com/insights/youre-fired | simulation; SSRN 3583864 | page read through a summary tool |
| 2008 | -19% for SAC Capital International, mostly credit (Bloomberg Markets 2010, extract); -27.56% for the onshore fund (MarketsWiki, extract) | | probable reason why 18/19% and "nearly 28%" both circulate |

## Original calculations

Data: daily bars of all US-listed companies (Alpaca consolidated tape), 3 Dec 2015 to 24 Dec 2026, delisted names included, funds left out. Raw prices, splits from records for about 1,400
symbols and by rule otherwise (`splitcheck.js`: on liquid shares the rule finds 34 of 37 recorded splits and adds 15 false ones). Scripts: `load.js`, `lib.js`, `halving.js`, `gaps.js`, `export.js`.
Run: `node load.js <archive> <dir>`, then `SPLITS=<archive>/splits node halving.js <dir> 2 20 x trades.json`, `node export.js trades.json out.json`, `node gaps.js <dir> spy.json`.

1. **The halving rule (halving.js).** 72,947 breakouts, 4,580 shares. Plain stop 0.000R (spread 1.47, 7.0% lost more than 1.05R, worst in a hundred -1.76R). Halving -0.013R (1.22, 1.8%, -1.34R).
   All out at -0.5R: -0.021R. No stop +0.021R (1.88, -4.63R). 73.9% reached -0.5R; 21.3% of these ended with a profit if held to the stop. Same direction with stops of 1 and 3 ranges, 10 and 40
   sessions, random entries. Seven spin-off/consolidation artefacts removed by hand (listed in the script). Limits: daily bars, overlapping trades, levels are this note's reading.
2. **Gap at the open (gaps.js).** 11,473 opens at least 8% lower in liquid shares. Fewer than 15 such gaps that day (6,619 cases, 2,047 days): 20 sessions after the open mean -0.25%, median -1.1%, 53.0% lower,
   5th percentile -32.2%, 29.8% back above the old close; less SPY -1.35%. 15 or more (4,854 cases, 82 days): mean +7.9%, less SPY +0.16%. From the close of the day (own news): mean -0.02%, 52.1% lower.
   The first edition's hypothesis is not supported.
3. **55% and 5% together (export.js).** With winners and losers shaped as in the halving test, 55% winners give 0.45R a trade and the best 15% of trades equal the net profit. It becomes 5% when the average is 0.12R.
4. **Below the start at 55%, even payoff:** 13.5% after 100 trades, 0.07% after 1,000 (binomial).
5. **Fees.** 29% after 3 and 50 = 61% before (fee on the opening sum). In the `fees` model, which takes the fee on the closing sum, 22.3% gross gives 9.3%. S&P 500 with dividends, end 1992 to end 2013: 9.26% a year (^SP500TR).
6. **Point72 2019-2025:** 2.50x, 14.0% a year; S&P 500 with dividends 3.05x, 17.3%.

## Corrections by the independent reviewer (26 December 2026; where they differ from the lines above, these hold)

- "Lost more than planned" was counted after costs. Costs alone push a stopped trade in a quiet share below -1.05R. Before costs: plain stop 6.0%, halving 1.7%, all out halfway 1.3%, no stop 24.3%; one-range stop 7.8% and 2.7% (not 26.8% and 3.0%).
- Halving less plain stop: -0.013R, standard error by month 0.009R, ahead in 58 of 128 months. Not distinguishable from zero. Better in 2018, 2021 and 2022, worse in the other eight years. Script: `review-check.js`.
- A plain stop on a position 0.83 times as large has the same spread as halving; 2.75% of its trades pass -1.05R. Checked at the close and sold at the next open: 13.8% (plain stop 31.2%).
- Gaps (`gaps-check.js`): own news -0.25%, standard error by month 0.77; less SPY -1.35%, 0.60. Market-wide days: 2,614 of 4,854 cases in March 2020; without February to June 2020 the mean is +5.9%.
- Read in full in archived BloombergQuint copies: 8 Jan 2020 (2019, about 16%), 9 Jul 2021 (about $500m lost, $200m grown to about $1bn, new money down about 3%), 12 Mar 2022 ($750m out in portions, older stake untouched). January 2021, "nearly 9%": Reuters, au.finance.yahoo.com.
- 2019: Institutional Investor gives 14.9% net. 2018: less than 1% (Bloomberg, archived). Profit share in 2020: 10% to 30% above a benchmark (Institutional Investor).
- Longueuil: US Attorney's release of 29 Jul 2011 read. Wang: US Attorney's release read in the Wayback copy. MarketsWiki 27.56%: read in the Wayback copy. Bloomberg Markets 2010: still an extract.
- Loss-driven cuts of a manager's capital: not documented for SAC or Point72. Documented: separate books and allocation (indictment, para 9), "down and out" (Fortune 2016).

## Changed

- Fairfax was "later dismissed" in the first edition: it was dismissed, revived in 2017 and dismissed again; final only in November 2023.
- "No published test of drawdown limits was found": there is one by Man Group (simulation).
- Point72 "down 10% to 15%" was a figure of 27 January 2021; the month ended at -9%.
- 2008: the range 18% to 28% now has a probable explanation.
- Missing before: CFTC order, shareholder settlements, three sentences, Point72's fee terms, netting, regulatory assets, returns for 2019, 2021, 2023, 2024 and 2026.
- Dropped as weak: the invented 100-trade distribution (replaced by real trades), the S&P 500 chart of 2008, the career timeline as a figure.

## Still open

- Loss limits at SAC and Point72; Point72's performance share; any audited return; what it recovered from Melvin.
- The plea agreement itself; C.B. Lee's sentence; the date of the court's nolle prosequi orders for Steinberg and Horvath.
- The Gruntal stories (Businessweek 2003); the IBM date is an inference.
- The Bloomberg Markets profile of 2010 (2008 loss, credit) was read only in an extract.
