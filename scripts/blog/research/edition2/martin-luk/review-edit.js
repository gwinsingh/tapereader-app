// Edits of the independent review, 28 Dec 2026. Run once from scripts/blog: node research/edition2/martin-luk/review-edit.js
const fs = require("fs"), f = "posts/2026-12-28-martin-luk.md"; let s = fs.readFileSync(f, "utf8"), n = 0;
const R = (a, b) => { if (!s.includes(a)) { console.log("NOT FOUND: " + a.slice(0, 70)); return; } s = s.replace(a, () => b); n++; };
// the gold short
R("That closeness is the design. He risks 1% of the account, and with the [stop](def:stop) so near, 1% buys a position larger than his whole account ([his telling](https://www.youtube.com/watch?v=-XRflzsd2H0&t=1136s)).",
  "That closeness is the design. By [his telling](https://www.youtube.com/watch?v=-XRflzsd2H0&t=1136s) in December he risked 1% of the account, and with the [stop](def:stop) so near the position was larger than his whole account. He named no figure. On these prices the arithmetic says about three times.");
R("He holds, because the volume was the highest of the whole rise.", "He holds, because of the volume: by the bars it was the highest of the whole rise.");
R("He covers that day, sooner than planned: silver,", "He covers that day, sooner than planned. Silver,");
R("the gold short made 13% in one session.", "the gold short had made 13% a day after the entry.");
// the method
R("That is usually 1 to 2.5% away.", "That is usually 1 to 2% away, and by his rule under 2.5%.");
R("Four more carry the story:", "Beside the gold short, four of them carry the story:");
R("eleven of them made money, and by his own count nearly four of five of his trades lose.", "eleven of them made money, and by his own count more than three in four of his trades lose.");
// the record
R("Asked on a stream in May 2026, he said that he now trades a [seven-figure account](https://www.youtube.com/watch?v=RA5jmPfRk8k&t=3048s). No statement is public.",
  "A viewer asked on a stream in May 2026 whether he now trades a [seven-figure account](https://www.youtube.com/watch?v=RA5jmPfRk8k&t=3048s). Yes, he said. That is his word, and no statement is public.");
R("and December took back 26.6%.\n", "and December took back 26.6%. For 2026 he puts his deepest fall at a little more than 25%. It happened inside a month, so the month-end figures do not show it.\n");
// the borrowing
R("Six days later the chip index fund opened almost 4% lower, and he put his fall at [20 to 25%](https://www.youtube.com/watch?v=72SNbrYCpuA&t=729s) from the peak. In December he counted it among the year's three mistakes and [advised against](https://www.youtube.com/watch?v=-XRflzsd2H0&t=8213s) such borrowing.",
  "Six days later, on 18 August, the chip index fund opened almost 4% lower. Asked on that day's stream, he said the account was down [around 8%](https://www.youtube.com/watch?v=DaHgSqj8AWA&t=172s) from the day before. Three days on he put the fall at [20 to 25%](https://www.youtube.com/watch?v=72SNbrYCpuA&t=729s) from the account's peak. In December he counted it among the year's three mistakes and said he [does not recommend](https://www.youtube.com/watch?v=-XRflzsd2H0&t=8213s) such borrowing to anyone without the experience.");
// the mental side
R("## He does not trust himself to stop, so he builds fences", "## A “boom and buster”, by his own word, builds fences");
R("He had cut his size all the way down. The number of trades did the damage.", "He had cut his size as the losses grew. The number of trades did the damage, he said.");
R("He does not expect the urge to leave, so every fix is a fence.", "He calls himself a [boom and buster](https://www.youtube.com/watch?v=-XRflzsd2H0&t=10649s) who makes more mistakes after a good run. His fixes are fences more than resolutions.");
// the hood
R("Borrowing, short selling and funds are allowed in the stock division; futures and bought options are not.", "In the stock division futures, contracts for difference and bought options are not allowed. The rules say nothing against borrowing, short selling or funds, all of which he uses.");
R("So the fill, the stop or the risk differed from our reading, and no account figure is derived from it.", "So the fill, the stop or the risk differed from our reading, and no account figure is derived from it. That the gold was covered on 30 January is the interviewer's summary, which he let stand; for the silver he said so himself on 5 February.");
R("and August 2026 cost 20 to 25% from the peak.", "and the days from 18 August 2026 took 20 to 25% from the account's peak, by his word. He was away from the screen at the open on two of them.");
R("This points the same way as his own count of about four losers in five. It is no measure of it: 63 trades are never mentioned again, and a stop can sit above the entry price.",
  "This points the same way as his own count of more than three losers in four. It is no measure of it: for 63 trades the software found no end, and a stop can sit above the entry price.");
R("Left out: 41 trades where the reader of the captions was unsure of the ticker or the day, 70 whose entry is never told,", "Left out: 41 trades where the reader of the captions was unsure of the ticker or the day, 12 that could not be drawn for want of prices, 70 whose entry is never told,");
R("He streamed on about four trading days in ten.", "He streamed on about four trading days in ten.\n\n**A check by hand.** We drew 25 of the 215 at random and read each in the captions at the linked second. Ticker, direction and day held in all 25, so the true share of wrong rows is probably under one in eight. In two the captions leave the instrument open (the Nasdaq fund or its three-times version; a ticker heard as “ACHL”), and in two the purchase is implied, not said. One ending was wrong: a silver short closed at break-even was joined to the next one, four sessions later. One stop-out rests on a garbled word. A trade marked “end not seen” may have an end the software missed: Marvell, bought on 31 March, is one, and its sale on 27 April is in the twelve above.");
R("Rows were not checked one by one by a person, so a ticker or a day can be wrong.", "Only a sample of 25 rows was checked by a person, so a ticker, a day or an ending can be wrong.");
fs.writeFileSync(f, s); console.log(n + " edits");
