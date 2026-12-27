#!/bin/bash
# Daily history from the Yahoo Finance chart endpoint into a folder outside the repository (raw rows are not kept here). Usage: fetch.sh <folder>
cd "$1" || exit 1
for s in 9984.T ARM BABA JPY=X %5ESP500TR %5EN225; do f=$(echo "$s" | sed 's/%5E//;s/=//'); curl -s -A "research-notes helper" --max-time 40 -o "${f}_max.json" "https://query1.finance.yahoo.com/v8/finance/chart/$s?period1=0&period2=1798243200&interval=1d&events=div%2Csplit"; done
