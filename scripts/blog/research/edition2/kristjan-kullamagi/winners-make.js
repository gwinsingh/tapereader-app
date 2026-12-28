// Writes winners.json: nine of his larger winning trades as replay specs (schema of the NIO block in the post).
// Sources and checks: winners.md. Numbers in the texts come from the stored Yahoo bars (w-rules.js) or from his words at the linked second.
// node winners-make.js   then   node winners-validate.js
const fs = require("fs");
const SUB = "Daily bars. Averages: black 10 days, blue 20, grey 50. The read-out follows one share, from his entry to his last sale";
const R = (symbol, name, from, to, start, entry, stopDay, title, steps, source, extra) => Object.assign({
  kind: "replay", title, sub: SUB, symbol, name, from, to, start, ma: ["sma10", "sma20", "sma50"], volume: false, log: false,
  trade: { side: "long", entry, stop: "l@" + stopDay }, steps, source: "Yahoo Finance daily bars; his streams of " + source }, extra || {});
const three = ["Sell it all", "Sell a part", "Keep it all"];

const T = [];

// ---------------------------------------------------------------- XPEV
T.push({ id: "xpev-2020", ticker: "XPEV", name: "XPeng, a Chinese electric-car maker", year: 2020, date: "2020-11-04", side: "long", sign: 1,
  setup: "Breakout from a young stock's range", held: "3 sessions", result: "+54% on the last shares; about half a million dollars, his word",
  lesson: "A perfect entry, and only the first leg", tags: ["breakout", "sold early"],
  replay: R("XPEV", "XPeng", "2020-09-28", "2020-12-18", "2020-11-03", 24.09, "2020-11-04", "Ride XPeng with him", [
    { at: "2020-11-03", ring: "c", say: "XPeng came to the market in August. Since late September it has moved between 18 and 23. Chinese electric-car stocks are the strongest group in the market. Close **{c}**." },
    { at: "2020-11-04", act: "buy", ring: 24.09, say: "At 9:49 he buys 50,000 shares, average **$24.09**. The base is sloppy, he says, but the stop is only about 60 cents away. Low of the day {l}, close {c}." },
    { at: "2020-11-05", act: "sell", say: "It opens at {o}, a quarter above his entry. He sells 10,000 shares and keeps 40,000. He wishes he had bought 100,000. Close {c}.",
      ask: { q: "Up 49% after two sessions. What now?", options: three, best: null, after: "He had sold a fifth and kept the rest. The next morning the stock opened higher again." } },
    { at: "2020-11-06", ring: "o", say: "At the open he sells some more. He will not wait for the 10-day line, he says: after almost 60% in a few days a fall back is likely.",
      ask: { q: "The 10-day line is far below, near 24. Sell now or wait for it?", options: ["Sell the rest", "Wait for the line"], best: null, after: "He sold the rest sixteen minutes after the open." } },
    { at: "2020-11-06", act: "sell", ring: 37, say: "At 9:46 he sells the rest at about $37, up **54%**. About half a million dollars in a few days, he says. The stock closes at {c}." },
    { at: "2020-11-12", ring: "c", say: "After its earnings report the stock closes {chg} on the day. He tries a quarter-size position in the morning and is stopped out within minutes." },
    { at: "2020-11-23", ring: "c", say: "The highest close: {c}, three times his entry. He caught the first leg of these stocks, he says, and missed the rest." },
    { at: "2020-12-01", ring: "c", say: "The first close under the 10-day line: {c}. His rule for a fast stock sells here, up **117%**." },
    { at: "2020-12-04", ring: "c", say: "The first close under the 20-day line: {c}, up **105%**. His last shares made 54%. Either line paid about twice as much, and gave back about 30% from the top on the way out." }
  ], "4, 5, 6, 9, 12 and 23 November 2020") });

// ---------------------------------------------------------------- FSLY
T.push({ id: "fsly-2020", ticker: "FSLY", name: "Fastly, a company that speeds up websites", year: 2020, date: "2020-05-07", side: "long", sign: 1,
  setup: "Earnings gap after a flat year", held: "33 sessions", result: "+165% on the last shares, his word; dollars not stated",
  lesson: "Sold in pieces, he matched the slow line", tags: ["earnings gap", "held to the average"],
  replay: R("FSLY", "Fastly", "2020-04-01", "2020-07-31", "2020-05-06", 29.15, "2020-05-07", "Hold Fastly through the gap", [
    { at: "2020-05-06", ring: "c", say: "Fastly has gone nowhere since its listing a year ago. It reports earnings tonight. Close **{c}**." },
    { at: "2020-05-07", act: "buy", ring: 29.15, say: "A big beat. The stock opens at {o}, dips to {l} and turns. From 9:44 he buys about 20,000 shares, average **$29.15**. Stop: the low of the day. Close {c}." },
    { at: "2020-05-15", act: "sell", ring: "c", say: "He has sold about 4,000 shares on the way and holds 16,000. From now on the 20-day line is his final stop, he says. Close {c}.",
      ask: { q: "Up 36% in seven sessions. What now?", options: ["Sell it all", "Sell a part", "Follow the 20-day line"], best: null, after: "He followed the slower line. Six sessions later the faster one broke." } },
    { at: "2020-05-26", ring: "c", say: "The first close under the 10-day line: {c}. The fast rule sells here, up **35%**. He has sold about a third by now and keeps the rest.",
      ask: { q: "The black line is broken, the blue one is far below. What now?", options: ["Sell", "Hold to the blue line"], best: null, after: "He held. Four sessions later the stock closed at a new high." } },
    { at: "2020-06-03", ring: "c", say: "Up 65% in under four weeks. He trails the 20-day line and sells small pieces into strength. Close {c}." },
    { at: "2020-06-22", act: "sell", ring: "c", say: "Up 151%. He sells a piece every 5 to 7 percent and has a third of his shares left. He wonders aloud whether he is selling too many too quickly.",
      ask: { q: "Close {c}, far above both lines. What now?", options: ["Sell the rest", "Keep selling pieces", "Hold for the 20-day line"], best: null, after: "He sold the rest before the next open." } },
    { at: "2020-06-23", act: "sell", ring: 77, say: "Before the open he sells his last shares at about $77, up **165%** in six and a half weeks. Then he shorts the stock and is stopped out more than once the same morning." },
    { at: "2020-07-09", ring: "c", say: "The highest close: {c}, 3.5 times his entry. He is long again by now and calls it one of the two best stocks in the market." },
    { at: "2020-07-16", ring: "c", say: "The first close under the 20-day line: {c}, up **168%**. His last shares made 165%; the 10-day line made 35%. Selling by hand matched the slow line. The fast line gave most of it away." }
  ], "7, 13, 15, 20 and 27 May, 3, 18, 22 and 23 June and 9 July 2020") });

// ---------------------------------------------------------------- TLRY January
T.push({ id: "tlry-2021-jan", ticker: "TLRY", name: "Tilray, a Canadian cannabis grower", year: 2021, date: "2021-01-04", side: "long", sign: 1,
  setup: "Range break on the weekly chart", held: "10 sessions", result: "About +142% at the opening price of his last sale (our arithmetic); he said 150%",
  lesson: "Sold near +142%, against his own sell rules", tags: ["breakout", "sold early"],
  replay: R("TLRY", "Tilray", "2020-11-27", "2021-03-05", "2020-12-31", 8.9, "2021-01-04", "Hold Tilray in January", [
    { at: "2020-12-31", ring: "c", say: "Tilray has gone nowhere for five weeks: its closes have stayed between about 7.40 and 9.30. Close **{c}**." },
    { at: "2021-01-04", act: "buy", ring: 8.9, say: "Cannabis stocks are strong. Shortly before 10:00 he looks at the weekly chart, likes it and buys 150,000 shares at about **$8.90**. Low of the day {l}, close {c}." },
    { at: "2021-01-06", ring: "c", say: "The stock gaps up and closes at {c}, {chg} on the day.",
      ask: { q: "Up 21% in three sessions. What now?", options: ["Sell a part", "Keep it all"], best: null, after: "The streams show no sale that day. Later he says he sold some on the way up. Six sessions on, the stock had doubled." } },
    { at: "2021-01-14", ring: "c", say: "Before the open he says he will trail the cannabis stocks with the 10-day line. Close {c}, {chg} on the day and 109% above his entry.",
      ask: { q: "More than doubled in nine sessions, far above the 10-day line. What now?", options: ["Sell it all", "Sell a part", "Follow the line"], best: null, after: "The next morning the stock was set to open another 16% higher." } },
    { at: "2021-01-15", act: "sell", ring: "o", say: "Before the open he says it is up 150% and that he has sold most of his shares. The rest go minutes after the open. At the opening price, {o}, that is **+142%**. He cannot hold extended stocks, he says." },
    { at: "2021-01-29", ring: "c", say: "The first close under the 10-day line: {c}, up **103%**. The fast rule sells here, two weeks after he did, and lower." },
    { at: "2021-02-02", ring: 20.5, say: "The stock leaves a tight two-week range. He buys it back at about $20.50, more than twice his first price." },
    { at: "2021-02-10", ring: "c", say: "Close {c}, seven times the January entry. That morning he sells the second position near $66." },
    { at: "2021-02-22", ring: "c", say: "The first close under the 20-day line: {c}, up **195%** from the January entry, after a peak above 600%. He made 142% in ten sessions, the 10-day line 103%. Selling early left him free to buy again." }
  ], "4, 5, 14 and 15 January and 2 and 10 February 2021") });

// ---------------------------------------------------------------- TLRY February
T.push({ id: "tlry-2021-feb", ticker: "TLRY", name: "Tilray, a Canadian cannabis grower", year: 2021, date: "2021-02-02", side: "long", sign: 1,
  setup: "Second range break, bought back higher", held: "7 sessions", result: "+224% on the last shares; over $5 million on Tilray in all, his word",
  lesson: "Sold into the rush, a day before it halved", tags: ["re-entry", "sold into strength"],
  replay: R("TLRY", "Tilray", "2020-12-28", "2021-03-12", "2021-02-01", 20.5, "2021-02-02", "Buy Tilray back with him", [
    { at: "2021-02-01", ring: "c", say: "Tilray has more than doubled since the new year. He sold his first position on 15 January. For two weeks its closes have stayed between 17 and just over 20. Close **{c}**." },
    { at: "2021-02-02", act: "buy", ring: 20.5, say: "At about 9:50 he buys it again, near **$20.50**. Ten minutes later he says he chased it a little and should have bought more, lower. Low {l}, close {c}." },
    { at: "2021-02-03", act: "sell", say: "It opens at {o}. He sells a part before the open. Close {c}.",
      ask: { q: "Up 28% after two sessions. What now?", options: three, best: null, after: "He had sold a part. For two sessions the stock went sideways." } },
    { at: "2021-02-09", act: "sell", ring: "o", say: "It opens at {o} and he sells some more. This is day two of the third leg up, he says, and he is unsure which line to follow. Close {c}, {chg}.",
      ask: { q: "Up 107% in six sessions. He thinks it may be a short tomorrow. What now?", options: ["Sell the rest", "Sell a part", "Follow the 10-day line"], best: null, after: "The next morning the stock was set to open 55% higher." } },
    { at: "2021-02-10", act: "sell", ring: 66.5, say: "Before the open he sells half of what is left, then all of it, at about **$66.50**: up 224%. The 10-day line is too far below, he says; the odds no longer favour the long side." },
    { at: "2021-02-10", ring: "c", say: "He calls Tilray his biggest long trade ever: more than five million dollars, earlier sales included. He does not know the exact sum, he adds. After the open he shorts it. Close {c}." },
    { at: "2021-02-11", ring: "c", say: "{chg} in one session. His short had been stopped out before the fall came." },
    { at: "2021-02-12", ring: "c", say: "The first close under the 10-day line: {c}. The fast rule sells here, up **41%**." },
    { at: "2021-02-22", ring: "c", say: "The first close under the 20-day line: {c}, up **28%**. His last shares made 224%. In a stock going straight up, both lines were the slow way out." }
  ], "2, 3, 9, 10 and 11 February 2021") });

// ---------------------------------------------------------------- MARA
T.push({ id: "mara-2020", ticker: "MARA", name: "Marathon, a small bitcoin miner", year: 2020, date: "2020-07-27", side: "long", sign: 1,
  setup: "Gap up as bitcoin broke out", held: "10 sessions", result: "+191% on the last shares; about half a million dollars, his word",
  lesson: "Company news, not a line, ended the trade", tags: ["sector move", "news exit"],
  replay: R("MARA", "Marathon", "2020-06-18", "2020-08-31", "2020-07-24", 1.46, "2020-07-27", "Hold Marathon with him", [
    { at: "2020-07-24", ring: "c", say: "Marathon is a small bitcoin miner. For a month its share has closed between 0.88 and 1.05. Close **{c}**." },
    { at: "2020-07-27", act: "buy", ring: 1.46, say: "Bitcoin moves and the stock gaps up. At 9:55 he buys 100,000 shares at about **$1.46**. Half an hour later he says it is not working. Around midday he adds 50,000. Close {c}." },
    { at: "2020-07-28", ring: "c", say: "He holds 150,000 shares. Both miners he owns had their heaviest volume ever, he says, and he means to sell slowly. Close {c}.",
      ask: { q: "Up 17% after two sessions. What now?", options: ["Sell a part", "Keep it all"], best: null, after: "He kept all of it through the week." } },
    { at: "2020-08-03", act: "sell", ring: "o", say: "It opens at {o}, more than twice his price. Before the open he sells 50,000 shares and keeps 100,000: he thinks it can double again. Close {c}, {chg}.",
      ask: { q: "Up 162% in six sessions. What now?", options: ["Sell it all", "Sell a part", "Follow the 10-day line"], best: null, after: "He kept two thirds. Three sessions later the stock closed 33% higher." } },
    { at: "2020-08-06", act: "sell", ring: "c", say: "The highest close: {c}. He sells some more. The earnings report due soon does not matter, he says: this stock follows bitcoin." },
    { at: "2020-08-07", act: "sell", ring: 4.25, say: "The company files to sell up to $100 million of new shares, three times its market value by his count. At 10:06 he sells his last 80,000 at about **$4.25**, up 191%." },
    { at: "2020-08-12", ring: "c", say: "The first close under the 10-day line: {c}, up **145%**." },
    { at: "2020-08-21", ring: "c", say: "The first close under the 20-day line: {c}, up **86%**. His last shares made 191%: about half a million dollars in two weeks, he says. News ended this trade, and ended it higher than either line." }
  ], "27 and 28 July and 3, 6 and 7 August 2020") });

// ---------------------------------------------------------------- JD
T.push({ id: "jd-2020", ticker: "JD", name: "JD.com, a Chinese online retailer", year: 2020, date: "2020-08-17", side: "long", sign: 1,
  setup: "Earnings breakout, bought twice", held: "19 sessions", result: "+13% on the last shares; about $800,000 at the high, his word",
  lesson: "Stopped for $83,000, he bought it back twelve minutes later", tags: ["earnings gap", "re-entry", "held to the average"],
  replay: R("JD", "JD.com", "2020-07-10", "2020-10-02", "2020-08-14", 64.9, "2020-08-17", "Buy JD.com twice", [
    { at: "2020-08-14", ring: "c", say: "JD.com has closed between 60.50 and 65.60 for five weeks. It reports earnings on Monday before the open. Close **{c}**." },
    { at: "2020-08-17", ring: "o", say: "Before the open he buys 40,000 shares on the report. Nine minutes into the session the stock breaks down and he is stopped out: a loss of $83,000.",
      ask: { q: "Stopped out. Twelve minutes later the stock is back near its opening price. What now?", options: ["Leave it alone", "Buy it again"], best: 1, after: "He bought it again, and more of it. His rule: when a stock sets up again, he buys again." } },
    { at: "2020-08-17", act: "buy", ring: 64.9, say: "At 9:51 he buys 50,000 shares at about **$64.90**. Stop: the low of the day, {l}. A second stop would bring the loss to about $200,000, he says. Close {c}." },
    { at: "2020-08-19", act: "sell", ring: "c", say: "He sells a tiny bit and raises the stop. JD is a slower stock, he says, so he will trail it with the 20-day line. Close {c}.",
      ask: { q: "Up 12% on day three. He tells viewers to sell a part between day three and five. What now?", options: ["Sell a part", "Keep it all"], best: 0, after: "He sold a tiny bit, less than the rule he teaches, and said so." } },
    { at: "2020-09-02", act: "sell", ring: "o", say: "It opens at {o}, 32% above his entry. He sells a part before the open and more after it. About $800,000 on the trade so far, he says. Close {c}." },
    { at: "2020-09-03", ring: "c", say: "The first close under the 10-day line: {c}, {chg} on the day. The fast rule sells here, up **22%**.",
      ask: { q: "The black line is broken, the blue one is not. What now?", options: ["Sell", "Hold to the blue line"], best: null, after: "He held. Four sessions later the blue line broke as well, 6% lower." } },
    { at: "2020-09-10", ring: "c", say: "The first close under the 20-day line: {c}, up **15%**. The next morning he sets his stop at this day's low, {l}." },
    { at: "2020-09-11", act: "sell", ring: 73.5, say: "The stock trades under that low and his last shares are stopped at about $73.50, up **13%**. The lines made 22% and 15%. The profit came from the part sold near 85, and from buying again." }
  ], "17 and 19 August and 2, 11 and 15 September 2020") });

// ---------------------------------------------------------------- DKNG
T.push({ id: "dkng-2020", ticker: "DKNG", name: "DraftKings, a sports-betting company", year: 2020, date: "2020-09-09", side: "long", sign: 1,
  setup: "Range break in a weak market", held: "22 sessions", result: "About +32% on the last shares; up about $1 million at the high, his word",
  lesson: "Waiting for the line cost 18% from the top", tags: ["breakout", "held to the average"],
  replay: R("DKNG", "DraftKings", "2020-08-03", "2020-10-30", "2020-09-08", 39.7, "2020-09-09", "Hold DraftKings to the line", [
    { at: "2020-09-08", ring: "c", say: "DraftKings has closed between 34.70 and 39.90 for three weeks. Close **{c}**." },
    { at: "2020-09-09", act: "buy", ring: 39.7, say: "On his stream he notes that it is trying to break out. Around midday he buys. He gives no price; at noon the stock is near **$39.70**. Low {l}, close {c}." },
    { at: "2020-09-14", act: "sell", ring: "c", say: "News at midday: {chg} on the day, on heavy volume. He sells some and keeps most. Close to half a million dollars, he says the next morning.",
      ask: { q: "Up 22% in four sessions. What now?", options: three, best: null, after: "He had sold some and kept most of it." } },
    { at: "2020-09-24", ring: "c", say: "For a week the stock has swung between 47 and 56. He holds. One of the trades that worked in a hard month, he says. Close {c}." },
    { at: "2020-10-01", ring: "c", say: "Close {c}, 56% above his entry. If the market fell, he says, most of his positions would end near break-even; this one would still be a big profit.",
      ask: { q: "Up 56% in seventeen sessions, above both lines. What now?", options: ["Sell it all", "Sell a part", "Follow a line"], best: null, after: "He held. The next day brought the highest close. Then the stock fell for five sessions." } },
    { at: "2020-10-06", ring: "c", say: "The first close under the 10-day line, by five cents: {c}. The fast rule sells here, up **43%**." },
    { at: "2020-10-07", act: "sell", ring: 53, say: "It opens at {o}. He sells half near $53 and will sell the rest on a close under the 20-day line. Close {c}: four cents under that line, up **34%**." },
    { at: "2020-10-08", act: "sell", ring: 52.3, say: "At 9:54 his stop takes the last shares at about $52.30, up **32%**. At the top he was up about a million dollars, he says." },
    { at: "2020-10-09", ring: "c", say: "Three ways out: 43% by the 10-day line, 34% by the 20-day line, 32% for him. From the highest close, {c@2020-10-02}, each gave back between 11% and 18%. That is the cost of waiting for a line." }
  ], "9, 11, 15 and 24 September and 1, 7 and 8 October 2020") });

// ---------------------------------------------------------------- SE
T.push({ id: "se-2020", ticker: "SE", name: "Sea Limited, a Singapore games and online-shopping group", year: 2020, date: "2020-05-05", side: "long", sign: 1,
  setup: "Breakout from a three-week range", held: "49 sessions", result: "+86% on the last shares; about $350,000 by 26 May, his word",
  lesson: "Ten weeks in one stock, sold in pieces", tags: ["breakout", "held to the average", "through earnings"],
  replay: R("SE", "Sea Limited", "2020-03-30", "2020-08-07", "2020-05-04", 57.4, "2020-05-05", "Sit in Sea for ten weeks", [
    { at: "2020-05-04", ring: "c", say: "For three weeks Sea has closed between about 50 and 56. Close **{c}**." },
    { at: "2020-05-05", act: "buy", ring: 57.4, say: "It leaves the range. At about 9:50 he buys close to a full position near **$57.40**. Low of the day {l}: 2.5% of risk. Later he says he should have bought more. Close {c}." },
    { at: "2020-05-15", ring: "c", say: "The company reports on Monday. He holds through a report only with a cushion of profit. He is up 8%. Close {c}.",
      ask: { q: "Up 8%, with the report one session away. What now?", options: ["Sell before the report", "Sell a part", "Hold through it"], best: null, after: "He held. The stock rose 12% on the day of the report." } },
    { at: "2020-05-26", ring: "c", say: "Up 45% in three weeks. One of his bigger trades of the year, he says: about $350,000 so far. He sells a tiny piece before the open. Close {c}." },
    { at: "2020-05-27", act: "sell", ring: 81, say: "The stock falls from {o} to {l} within the day. He sells some in the low 80s, before any line is touched: it was far above its 10-day line. Close {c}.",
      ask: { q: "Down 5% on the day after a 45% run, still above both lines. What now?", options: three, best: null, after: "He had sold a part. Four sessions later the stock closed at a new high." } },
    { at: "2020-06-24", act: "sell", ring: "c", say: "The stock breaks the low of the day before and he sells more. About a fifth of his first position is left, 3,000 shares or fewer. Close {c}, {chg}." },
    { at: "2020-06-25", ring: "c", say: "The first close under the 10-day line, by five cents: {c}, up **82%**. He keeps his small rest for the 20-day line." },
    { at: "2020-07-14", act: "sell", ring: 107, say: "The leading stocks fall hard in the first half hour. At 9:53 his last shares are stopped at about $107, up **86%** after ten weeks." },
    { at: "2020-07-16", ring: "c", say: "The first close under the 20-day line: {c}, up **90%**. Three exits within eight percentage points of each other. The gain came from ten weeks of holding, and most of his shares were sold on the way up." }
  ], "5, 11, 26 and 27 May, 24 June and 14 July 2020") });

// ---------------------------------------------------------------- JMIA
T.push({ id: "jmia-2020", ticker: "JMIA", name: "Jumia, an African online retailer", year: 2020, date: "2020-07-20", side: "long", sign: 1,
  setup: "Breakout from a short tight range", held: "12 sessions", result: "About +160% on the last shares (our arithmetic); dollars not stated",
  lesson: "Here the early sale beat both lines", tags: ["breakout", "sold into strength"],
  replay: R("JMIA", "Jumia", "2020-06-12", "2020-08-31", "2020-07-17", 8, "2020-07-20", "Hold Jumia with him", [
    { at: "2020-07-17", ring: "c", say: "Jumia jumped from under 6 to about 8 on 8 and 9 July. Since then it has closed between 7.40 and 7.80. Close **{c}**." },
    { at: "2020-07-20", act: "buy", ring: 8, say: "At 10:20 he buys about 35,000 shares at about **$8.00** as the stock leaves the range. Low of the day {l}. It closes at {c}, {chg}." },
    { at: "2020-07-23", ring: "c", say: "{chg} in one session, back to {c}. The low of the entry day is not touched and the 10-day line holds.",
      ask: { q: "A 14% fall in a day. Neither the stop nor the line is broken. What now?", options: ["Sell", "Hold"], best: 1, after: "He held. Six sessions later the stock closed 74% higher." } },
    { at: "2020-07-30", ring: "c", say: "He has not sold any for a while, he says, and will sell a tiny piece in the mid-12s. Close {c}, 58% above his entry." },
    { at: "2020-08-03", act: "sell", ring: "c", say: "Another gap up. He sells a little before the open. Close {c}, {chg} on the day.",
      ask: { q: "Up 163% in eleven sessions, far above the 10-day line. What now?", options: ["Sell it all", "Sell a part", "Follow the line"], best: null, after: "The next morning he sold all of it in the first minutes." } },
    { at: "2020-08-04", act: "sell", ring: 21, say: "At about 9:32 he sells everything near **$21**, up about 160%: it looks extended, he says. The stock runs on to {h} and he expects more. Then it turns and closes at {c}, {chg}." },
    { at: "2020-08-11", ring: "c", say: "The first close under the 10-day line: {c}, up **105%**." },
    { at: "2020-08-14", ring: "c", say: "The first close under the 20-day line: {c}, up **68%**. He made about 160% by selling a stock that looked stretched to him. This time the early sale was the best of the three." }
  ], "20 and 30 July and 3 and 4 August 2020") });

fs.writeFileSync(__dirname + "/winners.json", JSON.stringify(T, null, 1) + "\n");
console.log("winners.json:", T.length, "trades;", T.map((t) => t.id + " " + t.replay.steps.length).join(", "));
