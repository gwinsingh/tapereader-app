# Review log, 26 December 2026

## Checked at the source or by rerunning
- `pyramid.js`: rerun, same output. Then written again as a separate program (`review.js`): every one of the 9,566 pairs agrees to 0.0005R. Universe: filters use only the 20 days before the signal, delisted shares are in, no funds (9,088 trades in common shares, 475 in depositary receipts).
- 1907: Post-Dispatch text read: $3,000,000, three operators, 30,000 to 40,000 shares, the hair, the chuckle. Correct.
- 1929: New Castle News 21 October, TIME 4 November, New Republic 29 October 1930, Victoria Daily Times 23 November, Angly 1931: read, correct.
- Barron 19 October 1921 (15 million, 160 to 180, 92, 7,000 shares): correct. "It was always my sitting", nine tenths, "over one million", $50,000: correct. 1940 book: 500 shares in hundreds, half the profit, Anaconda 302¾: correct.
- Doubling schedule 12,800 shares and $38,100; longest losing run: recomputed.

## Errors fixed
1. **The test had a mistake on the first day.** 84 shares bought at the open touched the stop the same day and were left running if they closed above it. Fixed; all versions, the interactive and every number run again: +0.035 / +0.003 became +0.027 / +0.001. The two plans keep their order.
2. **The errors were too small.** Breakouts cluster. By month they are 0.047 and 0.031 (were 0.018 and 0.013).
3. **"The sitting earned the money."** The S&P 500 over the same days made 0.12 to 0.16R (normal exit) and 0.18 to 0.22R (50-day exit), more than the breakouts with every exit. Heading, summary, short version and section rewritten.
4. **27% against 57%** was described as trades "one R ahead". The price was; the ladder itself was 0.3R ahead. Ladders really 1R ahead lost in 26%. "A ladder that had been one R ahead lost more often than it won" was false. Reworded everywhere, chart title included.
5. "The room mattered more than the entry": entries were never varied. Cut.
6. Apple "after more than two years below" 100: it was the first cross since the 2005 split. The replay marked one reading of his rule as the right answer; both are his.
7. Cover: the first painted frame was an empty band with a stub of line. It now opens on the finished ladder, and the next chart is drawn over a pale print of itself.

## Made clearer
- What was tested and what was not, in the open text: mechanical adds in every liquid share. New fold with half first, an add after a pullback, a rising index, the strongest fifth of shares: all tie with a smaller single purchase. Pulling the whole stop up under each new lot was clearly worse. Adds chosen by judgment: untested.
- Each add as a trade of its own: -0.01R with the normal exit, +0.14R with the 50-day exit.
- The first-day limit: 741 trades where daily bars cannot tell. If all were stops the order of the two plans turns round. Said in the fold.
- His death and the estate now stand in the open text, in three plain sentences. Back from the first edition: the discharge of June 1934 ($2.9 million), his losing short sales of the late 1920s, the banker of 1907.

## Not re-verified
- The Library of Congress and TIME refused automated reading today: the filings of 1915 and 1934, the 24 October remark, the obituaries and the will rest on the first edition's reading.
- `key.js` was not rerun.
- `orb.js` (opening range): the rules were read and look sound (list saved at 09:00, delisted shares in, stop first inside a minute). The rerun was stopped after 2016 to 2019 because the disk was too slow: 1,253 breakouts in those years, the same as in `orb.json`. The averages were not recomputed and no assumption was changed.
