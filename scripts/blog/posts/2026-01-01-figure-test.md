---
title: "Figure test"
date: 2026-01-01
tags: [method]
summary: Every figure kind, for checking the look.
draft: true
---

Test page.

```figure
{ "kind": "bar", "title": "Fund against index, by year", "sub": "Net return, percent", "unit": "%",
  "x": ["1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000"],
  "series": [ {"name": "Fund", "values": [31.6, 29.6, 53.4, 68.6, 63.2, 3.9, 39.0, -1.5, 17.1, 12.4, 34.7, -15.5]}, {"name": "S&P 500", "values": [31.7, -3.1, 30.5, 7.6, 10.1, 1.3, 37.6, 23.0, 33.4, 28.6, 21.0, -9.1]} ],
  "note": "Test data." }
```

```figure
{ "kind": "bar", "title": "One series with sign colours", "unit": "%", "sign": true,
  "x": ["2018","2019","2020","2021","2022","2023","2024","2025"],
  "series": [ {"name": "Fund", "values": [14.6, 0.5, -12.6, 8.0, 9.5, -7.6, 11.3, 33.0]} ] }
```

```figure
{ "kind": "line", "title": "Policy rate", "sub": "Percent, year end", "unit": "%",
  "x": ["2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024","2025"],
  "series": [ {"name": "Fed funds", "values": [4.25,5.25,4.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.75,1.5,2.5,1.75,0.25,0.25,4.5,5.5,4.5,3.75]}, {"name": "10-year yield", "values": [4.4,4.7,4.0,2.2,3.8,3.3,1.9,1.8,3.0,2.2,2.3,2.4,2.4,2.7,1.9,0.9,1.5,3.9,3.9,4.6,4.1]} ],
  "marks": [["2008","Lehman"],["2020","Pandemic"]] }
```

```figure
{ "kind": "stack", "title": "Two portfolios", "bars": [ {"name": "60/40", "parts": [["Stocks",60],["Bonds",40]]}, {"name": "All-weather style", "parts": [["Stocks",30],["Long bonds",40],["Mid bonds",15],["Gold",7.5],["Commodities",7.5]]} ] }
```

```figure
{ "kind": "timeline", "title": "One day", "events": [["07:30","Bank buys sterling","About £300m, no effect."],["11:00","Rate raised to 12%"],["14:15","Rate raised to 15%","Announced for the next day."],["19:40","Exit announced"]] }
```

```figure
{ "kind": "flow", "title": "Horizontal flow", "dir": "h", "steps": [["Liquidity","What central banks are doing"],["Thesis","What changes in 18 months"],["Chart","Is price confirming"],["Size","Small, then large"]] }
```

```figure
{ "kind": "quadrant", "title": "Four environments", "xAxis": ["Inflation falling","Inflation rising"], "yAxis": ["Growth rising","Growth falling"],
  "cells": [["Stocks, corporate bonds","Best for equities"],["Commodities, inflation-linked bonds","Real assets lead"],["Government bonds","Rates fall"],["Gold, inflation-linked bonds","Stagflation"]] }
```

```figure
{ "kind": "hbar", "title": "Signed bars", "unit": "%", "sign": true, "rows": [["Stocks",-18.1],["Bonds",-13.0],["60/40",-16.1],["Macro index",9.0]] }
```

## Price charts (kind "price", the trading-screen look)

```figure
{ "kind": "price", "title": "The S&P 500 through the crash of October 1987", "sub": "Daily bars with the 9- and 20-day exponential and the 50- and 200-day simple moving averages.",
  "symbol": "^GSPC", "name": "S&P 500", "from": "1987-06-01", "to": "1987-12-31",
  "marks": [["1987-08-25", "note", "Record close at {c}.", "c"], ["1987-10-14", "note", "First close under the 50-day average for the week: {chg}."], ["1987-10-16", "sell", "Friday: {chg} on {vx} the average volume; the close is under the 200-day average."], ["1987-10-19", "sell", "Black Monday: {chg} in one session, close {c}.", "c"], ["1987-12-04", "note", "The closing low of the retest, {c}: {move:1987-08-25,1987-12-04} from the record."]],
  "levels": [["l@1987-10-20", "Low of 20 October, {l@1987-10-20}", "1987-10-20", "1987-12-31"]],
  "spans": [["1987-10-14", "1987-10-19", "4 sessions"]],
  "note": "From the record close to the close of 19 October the index lost {size:1987-08-25,1987-10-19}." }
```

```figure
{ "kind": "price", "title": "The S&P 500 in 1929", "sub": "Daily closes, June to December 1929.",
  "symbol": "^GSPC", "name": "S&P 500", "from": "1929-06-03", "to": "1929-12-31",
  "marks": [["1929-09-16", "note", "The closing high, {c}."], ["1929-10-28", "sell", "{chg} in one day."], ["1929-10-29", "sell", "{chg} again; close {c}."], ["1929-11-13", "note", "The low of the year, {c}: {move:1929-09-16,1929-11-13} in two months."]] }
```

```figure
{ "kind": "price", "title": "A base, a breakout and the line of strength", "sub": "Apple, March to December 2004.",
  "symbol": "AAPL", "name": "Apple", "from": "2004-03-01", "to": "2004-12-31", "compare": "^GSPC", "compareName": "the S&P 500",
  "marks": [["2004-08-26", "buy", "Breakout: {chg} on {vx} the average volume, close {c}.", "c"], ["2004-10-14", "buy", "Earnings gap: {chg}, volume {v}."]],
  "levels": [["h@2004-06-29", "Top of the base, {h@2004-06-29}", "2004-06-29", "2004-08-26"]],
  "spans": [["2004-06-29", "2004-08-25", "8-week base"]] }
```

```figure
{ "kind": "price", "title": "A pullback to the 20-day average. Illustration, not real prices", "sub": "An invented series to show the shape.",
  "drawn": { "bars": 90, "seed": 11, "path": [[1, 40], [28, 52], [40, 47.5], [47, 49], [62, 58], [72, 55], [90, 63]], "volPath": [[1, 1], [20, 1.5], [34, 0.6], [44, 1.6], [60, 1.2], [70, 0.6], [90, 1.1]] },
  "marks": [[28, "note", "The first leg ends."], [40, "buy", "Price reaches the rising 20-day average on low volume.", "l"], [62, "sell", "Second leg: a partial sale into strength."]] }
```

```figure
{ "kind": "price", "title": "Two sessions on a 5-minute chart", "sub": "Nvidia, 23 and 24 November 2026.",
  "symbol": "NVDA", "name": "Nvidia", "from": "2026-11-23", "to": "2026-11-24", "interval": "5m",
  "marks": [["2026-11-24 09:30", "note", "Opening range bar: high {h}, low {l}."], ["2026-11-24 09:35", "sell", "Break of the opening range low.", "c"]],
  "levels": [["h@2026-11-24 09:30", "Opening range high", "2026-11-24 09:30", "2026-11-24 15:55"], ["l@2026-11-24 09:30", "Opening range low", "2026-11-24 09:30", "2026-11-24 15:55"]] }
```
