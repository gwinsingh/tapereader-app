# Credit and distressed debt primer: fact sheet

Started 28 November 2026 (post dated 29 November 2026). Every number below has a URL. `(computed)` = arithmetic done
here with a script from the cited inputs. `(not verified)` = could not be confirmed on a primary or reliable page in
this research round; all such items are repeated in the last section.

Data note: FRED now shows only three years of the ICE BofA spread series (notice on the series page: from April 2026
the series holds 3 years of observations; older data "go to the source"). Long-run spread history in this sheet
therefore comes from (a) the Federal Reserve's own Gilchrist-Zakrajsek spread file and (b) published secondary
sources that quote the ICE BofA peaks. No archived copy of the restricted series was used.

## 1. Market sizes (Federal Reserve, Financial Stability Report, 13 Nov 2026, https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf)

Table 1.1, amounts outstanding at 2026:Q2, nominal book value, $ billions (growth 2025:Q2–2026:Q2):
- Public equities 93,608 (+25.3%); Treasury securities 30,878 (+8.3%).
- **Investment-grade corporate bonds 8,615** (+7.8%).
- **High-yield and unrated corporate bonds 1,699** (+6.5%).
- **Leveraged loans 1,568** (+5.0%) (institutional leveraged loans; bank-held commitments mostly excluded; source PitchBook LCD).
- **Private credit 1,504** (+13.8%; average growth 20.1% a year since 2012:Q4).
- Corporate bonds in total = 8,615 + 1,699 = 10,314 `(computed)`. High-yield and unrated share = 16.5% `(computed)`.
- Table 2.1 (non-financial business only): leveraged loans 1,412; private credit to corporations 1,121 and to non-corporate business 231.
- Box 2.1: assets of private credit vehicles (US and foreign) grew from about $350bn in 2012 to more than $2.6tn in 2025; they held about $1.5tn of loans to US businesses at end-2025; private credit is about 6% of non-financial business debt, up from about 1% in 2012. Added to the Fed's Z.1 accounts for the first time on 11 Sept 2026.
- Text: corporate bond spreads "at the low end of their historical range"; high-yield spreads rose moderately over the six months; 12-month corporate bond default rate below the post-2008 median; private credit loan default rate "reaching the upper end of its short historical distribution"; elevated use of payment-in-kind (interest added to the loan instead of paid).
- Redemption requests at perpetual non-traded BDCs "trended lower through the third quarter of 2026, though they remained elevated"; funds limited redemptions; net flows negative as inflows slowed in 2026.
- Box 2.2: debt issued to finance AI computing infrastructure more than $680bn in Jan–Oct 2026 against $130bn in all of 2023; about 31% of non-financial investment-grade issuance in 2026 (under 6% in 2023); more than $1.1tn of such public debt outstanding in Oct 2026.
- Mutual funds held about $1.7tn of US corporate bonds, 13% of the total; high-yield bond mutual funds about $290bn.

## 2. ETF prices (Yahoo Finance chart endpoint, daily, adjusted close = price plus reinvested distributions; fetched 28 Nov 2026; all figures `(computed)` with scratch script etf.js)

Yearly total return %, HYG (iShares iBoxx $ High Yield Corporate Bond ETF, first trade 11 Apr 2007) / JNK (SPDR Bloomberg High Yield Bond ETF, first trade 4 Dec 2007) / SPY / LQD (investment grade):
2008 −17.55 / −24.72 / −36.79 / +2.42; 2009 28.52 / 37.47 / 26.35 / 8.45; 2010 11.91 / 14.24 / 15.06 / 9.32; 2011 6.75 / 5.10 / 1.90 / 9.74; 2012 11.06 / 12.84 / 15.99 / 10.24; 2013 5.75 / 5.86 / 32.31 / −2.00; 2014 1.89 / 0.77 / 13.46 / 8.21; 2015 −5.02 / −6.77 / 1.23 / −1.26; 2016 13.41 / 15.02 / 12.00 / 6.20; 2017 6.07 / 6.49 / 21.71 / 7.05; 2018 −2.02 / −3.28 / −4.57 / −3.79; 2019 14.09 / 14.88 / 31.22 / 17.37; 2020 4.47 / 4.95 / 18.33 / 10.97; 2021 3.76 / 4.00 / 28.73 / −1.84; 2022 −10.98 / −12.19 / −18.18 / −17.92; 2023 11.54 / 12.42 / 26.18 / 9.40; 2024 7.97 / 7.71 / 24.89 / 0.86; 2025 8.59 / 8.76 / 17.72 / 7.90.

Drawdowns, peak to trough on daily closes (total return, then price only):
- 2007–09: HYG −34.2% (19 Sep 2007 → 20 Nov 2008; back to the old high 2 Dec 2009), price only −41.9% (low 9 Mar 2009). JNK −38.5% (2 Jan 2008 → 9 Mar 2009; recovered 22 Oct 2009), price only −46.2%. SPY −55.2% (9 Oct 2007 → 9 Mar 2009; recovered 16 Aug 2012). LQD −21.5% (1 May → 29 Sep 2008).
- 2020: HYG −22.0% (13 Feb → 23 Mar 2020; recovered 4 Nov 2020). JNK −22.9% (20 Feb → 23 Mar; recovered 4 Nov 2020). SPY −33.7% (19 Feb → 23 Mar; recovered 10 Aug 2020). LQD −21.8% (6 Mar → 19 Mar). BKLN (senior loans) −24.2% (8 Jan → 23 Mar).
- 2022: HYG −15.8% (27 Dec 2021 → 27 Sep 2022; recovered 7 Mar 2024). JNK −16.7%. SPY −24.5% (3 Jan → 12 Oct 2022). LQD −25.0% (22 Sep 2021 → 20 Oct 2022). BKLN −7.3%.
- 2025: HYG −4.6% (28 Feb → 8 Apr 2025); SPY −18.8% (19 Feb → 8 Apr 2025).

## 3. Credit spreads: the Federal Reserve's own series (public file)

Gilchrist-Zakrajsek (GZ) credit spread and excess bond premium, monthly, Jan 1973 – Oct 2026, file published by the Federal Reserve Board with the FEDS Note "Updating the Recession Risk and the Excess Bond Premium" (https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv). The GZ spread is the average gap between the yields of bonds of US non-financial companies (investment grade and high yield together) and Treasury yields of the same maturity. All figures `(computed)` with scratch script gz.js; S&P 500 month-end closes from Yahoo Finance (^GSPC).

- Average 1973–Oct 2026: 1.73 percentage points; median 1.52. Since 1997: average 2.11, median 1.88.
- Latest (Oct 2026): 1.00; lower than 85% of all months since 1973. 2024 average 1.04; 2025 average 0.99; low 0.83 in May 2026.
- Peaks: Oct 2002 4.35; Nov 2008 7.84 (record); Mar 2020 3.82; Jun 2022 1.94; Feb 2016 3.13; Oct 1998 2.23.
- **2000–02:** spread low Apr 1999 (1.61). It was 2.47 in Mar 2000 (S&P daily closing high 24 Mar 2000) and 3.05 in Aug 2000 (S&P month-end high 1,518). Peak 4.35 in Oct 2002; S&P daily low 9 Oct 2002, month-end low Sep 2002 (815). Spread led the top by about a year; peaked with the low.
- **2007–09:** spread low May 2007 (1.47); 2.14 in Jul 2007, 2.29 in Aug 2007; S&P closing high 9 Oct 2007 (1,565.15), spread that month 2.19. Peak 7.84 in Nov 2008. S&P closing low 9 Mar 2009 (676.53); spread Feb 2009 6.20, Mar 2009 6.32. Spread led the top by 3 to 5 months and peaked about 3 to 4 months before the equity low.
- **2020:** spread low Dec 2019 (1.49); Jan 2020 1.66; Feb 1.99; Mar 3.82 (peak). S&P closing high 19 Feb 2020 (3,386.15), low 23 Mar 2020 (2,237.40). No lead: same weeks.
- **2022:** spread lows Jun and Oct 2021 (1.18); Dec 2021 1.25; S&P closing high 3 Jan 2022 (4,796.56). Peak 1.94 in Jun 2022; Sep 2022 1.88; Oct 2022 1.68. S&P closing low 12 Oct 2022 (3,577.03). No lead at the top; the spread did not make a new high at the equity low.
- Monthly path 2007–09 (spread, S&P month-end): Jan-07 1.50/1438; May-07 1.47/1531; Jul-07 2.14/1455; Oct-07 2.19/1549; Dec-07 2.85/1468; Mar-08 3.77/1323; May-08 3.11/1400; Aug-08 3.78/1283; Sep-08 4.78/1166; Oct-08 7.14/969; Nov-08 7.84/896; Dec-08 7.66/903; Feb-09 6.20/735; Mar-09 6.32/798; Jun-09 4.17/919; Dec-09 2.42/1115.
- Yearly averages 1996–2026 (to Oct): 1.24, 1.20, 1.60, 1.83, 2.93, 3.16, 3.44, 2.63, 1.76, 1.86, 1.72, 1.98, 4.60, 4.28, 2.45, 2.43, 2.52, 2.05, 1.80, 2.33, 2.35, 1.55, 1.56, 1.69, 2.19, 1.28, 1.63, 1.40, 1.04, 0.99, 0.91.

Same question with daily ETF prices (section 2 data): dates of the total-return high before the fall and of the low.
- 2020: HYG high 13 Feb, SPY high 19 Feb; both low 23 Mar 2020.
- 2022: HYG high 27 Dec 2021, SPY high 3 Jan 2022; HYG low 27 Sep 2022, SPY low 12 Oct 2022.
- 2025: SPY high 19 Feb, HYG high 28 Feb; both low 8 Apr 2025.
- 2007–09: HYG high 19 Sep 2007 (after an 8% fall, 1 Jun → 27 Jul 2007: 31.41 → 28.86 adjusted), SPY high 9 Oct 2007; HYG low 20 Nov 2008 (not lower on 9 Mar 2009: 21.24 against 21.45); SPY low 9 Mar 2009.

ICE BofA US High Yield Index option-adjusted spread (FRED series BAMLH0A0HYM2, https://fred.stlouisfed.org/series/BAMLH0A0HYM2): 3.77% on 25 and 26 Nov 2026, the highest of 2026 to date; 2025 high 4.61% on 7 Apr 2025; table starts 28 Nov 2023 (3.90%). FRED notice: from April 2026 the series holds three years only.

## 4. Defaults (S&P Global Ratings, "2024 Annual Global Corporate Default And Rating Transition Study", 27 Mar 2025; full PDF on S&P Maalot's site https://maalot.co.il/Publications/FTS20250331162126.pdf; S&P page https://www.spglobal.com/ratings/en/research/articles/250327-default-transition-and-recovery-2024-annual-global-corporate-default-and-rating-transition-study-13452126)

Table 1, global speculative-grade default rate, % of issuers per year (investment-grade rate in brackets for the worst years):
1981 0.63; 1982 4.46; 1983 2.96; 1984 3.29; 1985 4.34; 1986 5.73; 1987 2.82; 1988 3.88; 1989 4.70; 1990 8.10; 1991 11.02; 1992 6.10; 1993 2.50; 1994 2.12; 1995 3.54; 1996 1.81; 1997 2.01; 1998 3.75; 1999 5.63; 2000 6.21; 2001 9.70; 2002 9.35 (0.41); 2003 4.97; 2004 2.02; 2005 1.50; 2006 1.18; 2007 0.91; 2008 3.71 (0.42); 2009 9.89 (0.33); 2010 3.02; 2011 1.85; 2012 2.59; 2013 2.23; 2014 1.44; 2015 2.77; 2016 4.23; 2017 2.47; 2018 2.07; 2019 2.55; 2020 5.54; 2021 1.68; 2022 1.94; 2023 3.71; 2024 3.94.
- Defaults counted: 268 in 2009 (record), 230 in 2001, 226 in 2002, 225 in 2020, 153 in 2023, 145 in 2024. Debt of defaulters: $627.7bn in 2009.
- 2024: nearly 60% of defaults were distressed exchanges; 91.7% of defaulters rated at the start of the year were 'CCC+' or below.
- Table 24, average cumulative default rates 1981–2024, % (1 / 3 / 5 / 10 years): AAA 0.00 / 0.13 / 0.34 / 0.67; AA 0.02 / 0.11 / 0.28 / 0.65; A 0.05 / 0.19 / 0.39 / 1.03; BBB 0.14 / 0.67 / 1.36 / 2.86; BB 0.56 / 3.12 / 5.75 / 10.44; B 2.93 / 10.46 / 15.60 / 22.02; CCC/C 26.12 / 41.32 / 46.53 / 50.43; investment grade 0.08 / 0.37 / 0.77 / 1.69; speculative grade 3.54 / 9.55 / 13.64 / 19.15.
- The 2025 edition (published early 2026) was not read; an S&P summary says global default rates fell for a third year in 2025 (https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/02/navigating-uncertainties-with-the-early-warning-signals) `(not verified at the source; 2025 rate not found)`.

## 5. Recoveries (S&P Global Market Intelligence / LCD, "Recoveries, from Drexel through the Credit Crunch — via LossStats", April 2017, https://www.spglobal.com/content/dam/spglobal/mi/en/documents/general/From-Drexel-To-The-Credit-Crunch-Recoveries-Via-LossStats.pdf)

- Sample: nearly 5,000 defaulted instruments over 30 years; 985 issuers, 1,051 default events, 840 of them bankruptcies, the rest distressed restructurings. Measure: ultimate recovery (value received at emergence, settlement or sale), discounted for the time spent in default.
- Average discounted recovery: all bank loans 75%; all bonds 45%. Revolving credit lines 83%; term loans 73%; first-lien term loans 75%; second-lien loans 52%. Senior secured bonds 64%; senior unsecured bonds 49%; subordinated bonds 32%; junior subordinated 18%.
- Debt cushion (share of the company's debt ranking below the instrument), all instruments: more than 75% below → 90% recovery; 51–75% → about 80%; 26–50% → 67%; 25% or less → 46%. Bank loans alone with more than 75% below: 93%.
- Speed: distressed exchanges recover most; bankruptcies lasting 1 to 3 years average 48%.
- Older Moody's figures for comparison, 1987–2008, ultimate recovery: loans 80.7%, senior secured bonds 63.7%, senior unsecured bonds 48.9%, subordinated 28.7% (CFO.com citing Moody's, https://www.cfo.com/news/defaulted-bank-loans-face-lower-recovery-rate/671465/) `(secondary; not verified at Moody's; not used in the post)`.

## 6. The 2008–09 bank rescue

- TARP signed 3 Oct 2008; $700bn authorised, cut to $475bn in 2010; $443.5bn disbursed (CBO final report, April 2024); Treasury's count at the sale of its last Ally shares on 19 Dec 2014: $441.7bn back on $426.4bn invested, a $15.3bn surplus (https://en.wikipedia.org/wiki/Troubled_Asset_Relief_Program, citing CBO, WSJ and CNN Money).
- Capital Purchase Program: $250bn set aside; $204.9bn invested in 707 institutions in 48 states; first nine banks on 28 Oct 2008; $211.5bn received back by 31 Jan 2012 (https://home.treasury.gov/data/troubled-assets-relief-program/bank-investment-programs/cap; https://en.wikipedia.org/wiki/Capital_Purchase_Program citing GAO-12-301). Citigroup and Bank of America each received $45bn in preferred shares in total (CPP $25bn plus $20bn Targeted Investment Program). Treasury's Citigroup preferred was partly converted to common shares; the last were sold in Dec 2010 at a $12bn profit.
- Stress tests (SCAP), results 7 May 2009 (Federal Reserve, "The Supervisory Capital Assessment Program: Overview of Results", https://www.federalreserve.gov/newsevents/pressreleases/files/bcreg20090507a1.pdf): 19 bank holding companies with more than $100bn of assets; losses in 2009–10 under the "more adverse" scenario $599.2bn; two-year loss rate on loans 9.1%; target: Tier 1 capital of 6% and Tier 1 common of 4% of risk-weighted assets at end-2010; 10 of 19 needed a total of **$74.6bn**: Bank of America 33.9, Wells Fargo 13.7, GMAC 11.5, Citigroup 5.5, Regions 2.5, SunTrust 2.2, Morgan Stanley 1.8, KeyCorp 1.8, Fifth Third 1.1, PNC 0.6. Before counting capital actions and first-quarter earnings the gap was $185bn.
- Share prices (Yahoo Finance daily closes): Bank of America $33.74 on 12 Sep 2008 → $3.14 on 6 Mar 2009 (−90.7% `(computed)`) → $13.51 on 7 May 2009 → $15.06 at end-2009. Citigroup $17.96 on 12 Sep 2008 → $1.02 on 5 Mar 2009 (−94.3% `(computed)`) → $3.81 on 7 May 2009 → $3.31 at end-2009 (prices before the 1-for-10 reverse split of May 2011; Yahoo shows ten times these).

## 7. Worked case: Frontier Communications, 2020–21 (SEC filings, CIK 20520)

- 10-Q for 31 Mar 2020 (https://www.sec.gov/Archives/edgar/data/20520/000156276220000173/c520-20200331x10q.htm): total debt $17,511m carrying value; fair value at quoted market prices **$10,117m** on 31 Mar 2020 ($12,026m on 31 Dec 2019).
- Chapter 11 petition 14 Apr 2020 (S.D.N.Y.), with a restructuring support agreement signed by holders of more than 75% of the about $11bn of unsecured notes. Plan confirmed 27 Aug 2020; effective 30 Apr 2021.
- Plan (disclosure statement, https://www.sec.gov/Archives/edgar/data/20520/000114036120011774/ex99_2.htm): secured debt, subsidiary debt and trade creditors paid in full or reinstated (100%); senior notes (the impaired class that votes) receive 100% of the new common stock (before up to 6% for a management plan), $750m of new "takeback" notes and cash above $150m; old shareholders receive nothing.
- 10-Q for 30 Jun 2021 (https://www.sec.gov/Archives/edgar/data/20520/000156276221000309/fybr-20210630x10q.htm): unsecured senior notes converted $10,949m; liabilities subject to compromise $11,570m; settled with take-back debt $750m, cash to senior noteholders $1,313m, equity $4,108m (244,401,000 shares; $16.81 a share `(computed)`); total $6,171m; gain to the company $5,274m. Enterprise value used in the plan $10.5bn–$12.5bn; $12.5bn used at emergence.
- 10-K for 2021 (https://www.sec.gov/Archives/edgar/data/20520/000002052022000004/fybr-20211231x10k.htm): market value of shares held by non-affiliates on 30 Jun 2021 $6.45bn → at least $26.39 a share on 244.4m shares `(computed)`.
- Verizon bought Frontier; announced 5 Sep 2024, closed 20 Jan 2026 (https://en.wikipedia.org/wiki/Frontier_Communications); price per share: see section 8.
- `(computed)` per $1,000 face of senior notes: cash $119.92; takeback notes $68.50; 22.32 shares. Value at plan equity value $16.81: $563.6 (56.4 cents). At $26.39: $777.5 (77.8 cents).
- `(estimated here)` price of the senior notes on 31 Mar 2020: fair value of all debt $10,117m less the $6,562m of debt ranking ahead (17,511 − 10,949) taken at face = $3,555m, or 32.5 cents per dollar of face; if the debt ahead traded at 95 cents, 35.5 cents. Direct bond quotes for April 2020 were not found.
- Verizon: merger agreement of 4 Sep 2024, $38.50 a share in cash (8-K, https://www.sec.gov/Archives/edgar/data/20520/000114036124040148/ef20035469_8k.htm); completed 20 Jan 2026 (8-K, https://www.sec.gov/Archives/edgar/data/20520/000114036126001612/ef20063382_8k.htm). At $38.50: shares worth $859.4 per $1,000 face; with cash and takeback notes $1,047.8 `(computed; interest on the takeback notes not counted)`.
- Multiples on a cost of $325 `(computed)`: 1.73 at plan value; 2.39 at 30 Jun 2021 (15 months); 3.22 at the Verizon price (5.8 years).
- All debt: fair value 57.8% of face on 31 Mar 2020; 68.7% on 31 Dec 2019 `(computed)`.

## 8. Distressed and event-driven funds as a group

HFR Media Reference Guide, 9 Sep 2024 (https://mondovisione.com/_assets/files/HFR-Media-Reference-Guide-2024.09.09.pdf), calendar-year returns, %, after fees:
- **HFRI ED: Distressed/Restructuring Index:** 2013 14.05; 2014 −1.39; 2015 −8.06; 2016 15.15; 2017 6.25; 2018 −1.70; 2019 2.94; 2020 11.82 (March 2020 alone −11.05; first quarter −11.70); 2021 15.61; 2022 −4.27; 2023 7.86; Jan–Aug 2024 6.05.
- **HFRI ED: Merger Arbitrage Index:** 2013 4.74; 2014 1.69; 2015 3.32; 2016 3.63; 2017 4.31; 2018 3.29; 2019 6.81; 2020 5.20 (March 2020 −9.58); 2021 10.63; 2022 2.84; 2023 5.07.
- **HFRI Event-Driven (Total):** 2013 12.51; 2014 1.08; 2015 −3.55; 2016 10.57; 2017 7.59; 2018 −2.13; 2019 7.49; 2020 9.26; 2021 12.41; 2022 −4.83; 2023 10.42. 2025: 11.00; ten years to Dec 2025 7.02% a year (UBS bulletin, https://www.ubs.com/global/en/assetmanagement/insights/asset-class-perspectives/hedge-funds/articles/uga-hf-bulletin-dec-2025.html; Hedgeweek 9 Jan 2026, https://hedgeweek.com/news/hedge-funds-post-strongest-annual-gains-since-2009-says-hfr). Same bulletin: Bloomberg (Barclays) Global High Yield 12.06% in 2025 and 6.02% a year over ten years; MSCI World 12.17% a year.
- **Reading note for reviewers.** In the PDF's 2022 and 2024 pages the event-driven row labels are shifted against the numbers. Checked by compounding the twelve months of each 2022 row against its yearly total: the rows run in the printed label order (Total −4.83; asset-weighted −8.16; Activist −16.37; Credit Arbitrage −1.93; Distressed −4.27; Merger Arbitrage +2.84; Multi-Strategy −9.41; Special Situations −5.25). The published hedge fund primer shows −8.16 for the Activist index in 2022; by this check that number belongs to the asset-weighted event-driven index and the Activist figure is −16.37.
- `(computed)` 2013–2023, eleven years: Distressed index +70.9% in total, 4.99% a year; HYG +48.1%, 3.64% a year; SPY +307.9%, 13.63% a year. Distressed beat HYG in 7 of 11 years (2013, 2016, 2017, 2018, 2020, 2021, 2022) and SPY in 3 (2016, 2018, 2022). 2014–15 together: −9.34%.
- 2008 and 2009 for the distressed index, from memory of HFR's figures: −25.2% and +28.1% `(not verified; no source found in this round)`.
- Distressed index for full-year 2024, 2025 and 2026: NOT FOUND (HFR's site needs a login; searched the UBS bulletin and Hedgeweek).
- Altman and Benhenni, "The Anatomy of Distressed Debt Markets" (Oxford Business Law Blog, 18 Jan 2019, https://blogs.law.ox.ac.uk/business-law-blog/blog/2019/01/anatomy-distressed-debt-markets): "distressed" = yield at least 1,000 basis points (10 percentage points) above Treasuries. Defaulted bonds bought at default and held to emergence returned 11.08% a year on average, 1987–2016; senior unsecured 17.4%, subordinated −2.4%; defaulted loans 2.76% a year (1996–2016). Bond prices fell on average 38.52% in the six months before default and 16.81% in the last month.
- Wikipedia, Distressed securities (https://en.wikipedia.org/wiki/Distressed_securities), citing Altman: in 2012 more than 200 institutions invested $350–400bn in US distressed debt.
- Mitchell and Pulvino, "Characteristics of Risk and Return in Risk Arbitrage", Journal of Finance 56(6), 2001 (https://ideas.repec.org/a/bla/jfinan/v56y2001i6p2135-2175.html): 4,750 mergers 1963–1998; returns uncorrelated with the market in flat and rising markets, correlated in sharp falls; like selling uncovered index put options; excess return 4% a year after costs.

## 9. Credit spread now, ETFs now

- ICE BofA US High Yield OAS (FRED three-year table, https://fred.stlouisfed.org/data/BAMLH0A0HYM2.txt, read 28 Nov 2026): lowest 2.59% on 22 Jan 2025; highest 4.61% on 7 Apr 2025. 2.68% on 19 Feb 2025 (S&P high); 3.42% on 2 Apr 2025. 2026: 2.71% on 27 Jan; 3.46% on 30 Mar; 2.75% on 30 Jun; low 2.60% on 28 Aug; 3.12% on 30 Sep; 3.44% on 30 Oct; 3.43% on 17 Nov; 3.76% on 20 Nov; 3.77% on 26 Nov.
- 2026 so far (Yahoo, `(computed)`): S&P 500 closing high 7,818.93 on 6 Oct 2026; low since then 6,910.39 on 20 Nov (−11.6%); 7,297.49 on 27 Nov. HYG total-return high 25 Aug 2026; low 20 Nov (−3.0%). Year to 27 Nov: HYG −0.16%, JNK −0.04%, SPY +7.64%, LQD −3.04%.
- HYG (iShares, https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf): net assets $17.2bn (27 Nov 2026); fee 0.49%; 1,331 holdings; yield to maturity 8.25%; duration 3.15 years; BB 59.70%, B 31.71%, CCC 6.78% (25 Nov 2026); inception 4 Apr 2007.
- JNK (State Street, https://www.ssga.com/us/en/intermediary/etfs/spdr-bloomberg-high-yield-bond-etf-jnk): assets $6.05bn; fee 0.40%; 1,168 holdings; yield to worst 8.66%; duration 3.33 years (25 Nov 2026); inception 28 Nov 2007.
- 2008–2025 `(computed)`: HYG 5.08% a year, SPY 10.97% a year; HYG down in 4 of 18 calendar years (2008, 2015, 2018, 2022).

## 10. Private credit: events 2024–2026

- IMF blog, 8 Apr 2024 (https://www.imf.org/en/Blogs/Articles/2024/04/08/fast-growing-USD2-trillion-private-credit-market-warrants-closer-watch): about $2.1tn worldwide in 2023, three quarters in the US; loans rarely trade and are valued by model, often quarterly; smaller markdowns in stress than leveraged loans despite weaker borrowers; more than one third of borrowers had interest costs above current earnings; immediate stability risks "appear to be limited".
- Wikipedia, Private credit (https://en.wikipedia.org/wiki/Private_credit), with its cited sources: BDC = closed-end fund created by Congress in 1980, at least 70% of assets in non-public US companies; private debt funds supplied 77% of leveraged buyout debt in 2024 (S&P Global); First Brands and Tricolor filed for bankruptcy in Sept 2025; investors pulled $7bn from large funds afterwards (FT, Jan 2026); Barings capped withdrawals (Reuters, 6 Apr 2026); Powell: the Fed is watching, wider impact judged relatively minor (Reuters, 30 Mar 2026); Moody's outlook for US BDCs to negative (Reuters, 7 Apr 2026); direct-lending funds raised $129.15bn in Jan–Sep 2026, +35%, a Preqin record (Reuters, 15 Oct 2026).
- Wikipedia, First Brands Group (https://en.wikipedia.org/wiki/First_Brands_Group): auto-parts maker, Chapter 11 in Sept 2025, liabilities $10–50bn; off-balance-sheet invoice and inventory financing; US Justice Department investigation into double-pledged receivables (Oct 2025); founder Patrick James and his brother indicted 29 Jan 2026 on bank fraud, wire fraud and money laundering conspiracy charges (charges, not convictions; one other man pleaded guilty and is cooperating); case converted to Chapter 7 liquidation on 1 Sep 2026.
- Fed FSR Nov 2026: see section 1.

## 11. Law and rules

- US Courts, Chapter 11 – Bankruptcy Basics (https://www.uscourts.gov/court-programs/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics): automatic stay on filing; debtor in possession keeps running the business; committee usually of the seven largest unsecured creditors; debtor's exclusive right to file a plan 120 days, extendable to 18 months; a class accepts with two thirds in amount and more than half in number of voting claims; court-approved disclosure statement; DIP lenders can get "superpriority" or liens (section 364).
- 11 USC 1129 (https://www.law.cornell.edu/uscode/text/11/1129): (a)(7) each objecting holder gets at least what liquidation would pay; (a)(10) at least one impaired class accepts; (a)(11) feasibility; (b) cram-down: plan confirmed over a dissenting class if it does not discriminate unfairly and is fair and equitable; for unsecured claims, no junior class receives anything unless the class is paid in full (absolute priority rule).
- 11 USC 364 (https://www.law.cornell.edu/uscode/text/11/364): post-filing credit as administrative expense; superpriority; liens; a priming lien ranking ahead of existing liens if no other credit is available and existing lienholders are adequately protected.
- SEC Rule 144A (https://www.law.cornell.edu/cfr/text/17/230.144A): qualified institutional buyer = owns and invests at least $100m of securities ($10m for dealers).
- SEC investor bulletins: What Are Corporate Bonds? (https://www.sec.gov/files/ib_corporatebonds.pdf): face value usually $1,000; coupon; maturity; price and yield move inversely; secured, senior unsecured, subordinated; bondholders rank ahead of shareholders. What Are High-yield Corporate Bonds? (https://www.sec.gov/files/ib_high-yield.pdf): default, interest-rate, economic and liquidity risk; covenants and "covenant-lite"; payment-in-kind; funds may have to sell at a loss if many investors redeem.
- Wikipedia, High-yield debt (https://en.wikipedia.org/wiki/High-yield_debt): "fallen angels"; Drexel and Milken in the 1980s; distressed = 1,000 basis points over government bonds.
- Wikipedia, Credit default swap (https://en.wikipedia.org/wiki/Credit_default_swap): Lehman auction 10 Oct 2008, final price 8.625% of face; market $62.2tn notional at end-2007, about $8tn in June 2018.

## 12. Do bonds lead shares? Published studies

- Hotchkiss and Ronen, Review of Financial Studies 15(5), 2002 (https://ideas.repec.org/a/oup/rfinst/v15y2002i5p1325-1354.html): hourly and daily prices of high-yield bonds; stocks "do not lead bonds"; both absorb earnings news quickly.
- Norden and Weber, European Financial Management 15(3), 2009 (https://ideas.repec.org/a/bla/eufman/v15y2009i3p529-562.html): 2000–2002; stock returns lead changes in CDS and bond spreads.
- Acharya and Johnson, Journal of Financial Economics 84(1), 2007 (https://ideas.repec.org/a/eee/jfinec/v84y2007i1p110-141.html): CDS prices reveal information before shares, only for bad news, and more so for companies with many lending banks.
- Gilchrist and Zakrajsek, American Economic Review 102(4), 2012 (https://ideas.repec.org/a/aea/aecrev/v102y2012i4p1692-1720.html): the part of the credit spread not explained by default risk (excess bond premium) predicts weaker activity and lower asset prices. FEDS Note of 6 Oct 2016 (https://www.federalreserve.gov/econres/notes/feds-notes/updating-the-recession-risk-and-the-excess-bond-premium-20161006.html): built from prices of senior unsecured bonds of US non-financial firms; updated monthly; a staff research product.
- Kwan, Journal of Financial Economics 40(1), 1996 (https://ideas.repec.org/a/eee/jfinec/v40y1996i1p63-80.html): usually cited as finding that shares lead bonds; abstract not available `(not verified)`.
- Cusatis, Miles and Woolridge, "Restructuring through spinoffs", Journal of Financial Economics 33(3), 1993 (https://ideas.repec.org/a/eee/jfinec/v33y1993i3p293-311.html): the standard study of spin-off returns; abstract not available, numbers `(not verified)` and not used.

## 13. Calculations for the post (scratch script calc.js)

- Bond: $1,000 face, 6% coupon paid yearly, 10 years. Price at a market yield of 4% $1,162.22; 5% $1,077.22; 6% $1,000.00; 7% $929.76; 8% $865.80; 10% $754.22; 12% $660.99. Two-year bond at 8%: $964.33; 30-year at 8%: $774.84. Five years left, price $600: current yield 10.0%, yield to maturity 19.12%.
- S&P speculative-grade default rate 1981–2024: mean 3.88%, median 3.16%; above 8% in 1990, 1991, 2001, 2002, 2009; below 2% in 9 of 44 years. Expected yearly loss at the mean with 49% recovery: 1.98%. At 2009's 9.89%: 5.04%.
- Capital structure example: value $600m against a $300m first-lien loan, $400m senior unsecured bonds, $200m subordinated bonds: 100 / 75 / 0 cents. Value $800m: 100 / 100 / 50. Value $250m: 83.3 / 0 / 0. A buyer of the unsecured bonds at 30 cents: 2.5x at $600m; 1.25x at $450m (37.5 cents); 0.42x at $350m (12.5 cents).
- Merger arbitrage example: $50 cash bid, share at $48, falls to $38 if the deal fails: gain $2 (4.17%; 8.51% a year if it closes in six months); loss $10 (20.83%); break-even chance of closing 83.3%. Ten deals: nine close → +$8; eight close → −$4.
- Bank shares: Bank of America −90.7% (12 Sep 2008 → 6 Mar 2009), 4.3x from the low to 7 May 2009; Citigroup −94.3%, 3.7x.
- Private credit vehicles $350bn (2012) → $2.6tn (2025): 7.4x, 16.7% a year.
- After a 34.2% fall a gain of 52.0% is needed to get back.

## 14. Added while writing

- Ratings (https://en.wikipedia.org/wiki/Bond_credit_rating): investment grade = BBB− or higher (S&P, Fitch) or Baa3 or higher (Moody's); the three agencies hold about 95% of the business; issuers have paid for ratings since the early 1970s; the article lists this among the causes of the mortgage crisis that began in 2007.
- Capital Purchase Program terms (US Treasury, https://home.treasury.gov/data/troubled-assets-relief-program/bank-investment-programs/cap/overview): about $205bn in 707 institutions; most pay 5% for five years and 9% after; warrants received with each investment; commitment cut from $250bn to $218bn in March 2009.
- Citigroup (https://en.wikipedia.org/wiki/Citigroup): $25bn in Oct 2008; $20bn more in Nov 2008 with a guarantee on about $306bn of assets; on 27 Feb 2009 $25bn of the aid was converted into common stock, a 36% government stake; stake sold by Dec 2010 at a $12bn profit.
- Section 363 (https://www.law.cornell.edu/uscode/text/11/363): sales outside the ordinary course after notice and a hearing; (k) a secured creditor may bid at the sale of its collateral and set its claim against the price.
- Frontier 8-K of 17 Apr 2020 (https://www.sec.gov/Archives/edgar/data/20520/000114036120009130/brhc10011071-8k.htm): Nasdaq to suspend trading on 24 Apr 2020; shares expected to trade over the counter under FTRQ.
- Cambridge Associates, "Tough Sailing for Event Driven Strategies", 12 Feb 2016 (https://publishedresearch.cambridgeassociates.com/wp-content/uploads/2016/02/Tough-Sailing-for-Event-Driven-Strategies.pdf): the oil price fall from summer 2014 widened high-yield spreads, first in energy, then across distressed debt; an index of distressed bonds lost more than 50% from June 2014 to end-2015.
- FINRA (https://www.finra.org/investors/investing/investment-products/bonds): corporate bonds trade over the counter; a dealer acting as principal may mark up the price; TRACE collects the trades and FINRA publishes fixed income trade data.
- SPY average daily range (high minus low, as a percent of the close; Yahoo Finance; `(computed)`): January 2020 0.81%; 9–23 March 2020 6.54%; January 2025 1.01%; 3–10 April 2025 6.06%; 16–20 November 2026 2.48%.
- S&P 500 (Yahoo, ^GSPC): closing high 1,527.46 on 24 Mar 2000; closing low 776.76 on 9 Oct 2002 (−49.1%). 2007–09 −56.8%; 2020 −33.9%; 2022 −25.4% `(computed)`.
- HFRI Merger Arbitrage 2013–2023: 4.66% a year; Event-Driven (Total) 5.34% a year `(computed)`.
- Post as validated: 6,485 words, 18 figures (build check passed, 28 Nov 2026).

## Not verified

- **ICE BofA high-yield spread before November 2023.** The peaks usually quoted (about 21.8% in mid-December 2008, about 10.9% on 23 March 2020, about 11.2% in October 2002, record low about 2.4% in mid-2007) and the long-run average (roughly 5%) could not be checked: FRED now publishes three years only, and no secondary page was found within the search allowance. The post uses the Federal Reserve's GZ spread for history and marks the ICE figures as not verified.
- **HFRI Distressed/Restructuring Index for 2008 (−25.2%) and 2009 (+28.1%)**: from memory, no source found. Full-year 2024, 2025 and 2026 not found.
- **Frontier's bond prices in April 2020**: no direct quote found; the 32 to 36 cents is derived from the company's own fair-value disclosure.
- **Frontier's first-day share price** ($30.00 on Wikipedia) not checked; the post uses the 30 June 2021 market value from the 10-K.
- **The $3.25 conversion price for Citigroup's preferred shares** (February 2009): not on the pages read; left out.
- **Tricolor**: the SEC's December 2025 action is known only from the title of a citation on Wikipedia; who was charged was not checked.
- **Kwan (1996) and Cusatis, Miles and Woolridge (1993)**: abstracts not available; findings as commonly cited.
- **S&P's default study for 2025** not read; the 2025 default rate is missing.
- **Moody's recovery figures** (CFO.com) are secondary and were not used.
- **Private credit events of 2025–26** (redemption caps, Moody's outlook, fundraising record, the $7bn of withdrawals) are from Wikipedia's summaries of Reuters, the Financial Times and Bloomberg, not from the articles themselves.
- **Lehman net CDS payout of $7.2bn** is marked "citation needed" on Wikipedia; left out. The 8.625% auction price is in ISDA's table as reproduced there.
- Web search stopped working after 8 searches (the shared allowance ran out); everything after that came from direct fetches of known addresses.

