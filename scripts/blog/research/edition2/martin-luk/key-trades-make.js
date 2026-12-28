// Writes key-trades.json: twelve of Martin Luk's trades as replay specs (same shape as kristjan-kullamagi/winners.json).
// Sources and checks: key-trades.md. Every number in a step comes from the stored Yahoo bars (placeholders), from his words at a
// second linked in key-trades.md, or is marked there as our reading of one-minute bars (private archive, not in the repository).
// node key-trades-make.js   then   node key-trades-validate.js
const fs = require("fs");
const SUB = "Daily bars with the 9-, 21- and 50-day exponential averages he uses. The read-out follows one share, from his entry to his exit";
const D26 = "TraderLion interview of 20 December 2026";
const R = (symbol, name, from, to, start, side, entry, stop, title, steps, source, extra) => Object.assign({
  kind: "replay", title, sub: SUB, symbol, name, from, to, start, ma: ["ema9", "ema21", "ema50"], volume: false, log: false,
  trade: { side, entry, stop }, steps, source: "Yahoo Finance daily bars; " + source }, extra || {});
const three = ["Sell it all", "Sell a part", "Keep it all"];
const cover3 = ["Cover it all", "Cover a part", "Hold it all"];

const T = [];

// ---------------------------------------------------------------- GLD, January 2026
T.push({ id: "gld-2026-01", ticker: "GLD", name: "SPDR Gold Shares, a fund that holds gold", year: 2026, date: "2026-01-29", side: "short", sign: 1, star: true,
  setup: "Short a straight-up move on one more gap up", held: "1 session", pct: 13,
  result: "About +13% in a day on a position larger than his account, his word; about 39R on one share (our reading of entry, stop and cover)", short: "about +39R",
  lesson: "A stop 0.3% away makes a slow fund a huge position", tags: ["short", "parabolic", "metals", "size"],
  replay: R("GLD", "Gold fund (GLD)", "2025-12-08", "2026-02-27", "2026-01-27", "short", 508, "h@2026-01-29", "Short gold with him", [
    { at: "2026-01-27", ring: "c", say: "Gold has risen for more than two years. Now it speeds up: in eight sessions this fund has moved {move:2026-01-14,2026-01-27}, with gaps. He has planned a short for a week or two. Close **{c}**." },
    { at: "2026-01-28", ring: "c", say: "Another gap up, the third session in a row that opens higher. Close {c}, {chg} on the day. Silver does the same.",
      ask: { q: "Gold is set to gap up again tomorrow. How would he short it?", options: ["Before the open", "At the open", "Only after the first minutes fail"], best: 2,
        after: "He wants a further gap up, then weakness after the open. Shorting a gap up beats shorting a gap down, he says: the buyers are spent and there is more room to fall." } },
    { at: "2026-01-29", act: "short", ring: 508, say: "It opens at {o}. At 9:34 a one-minute candle breaks the low of the one before and the average price since the open. He shorts near **$508**. Stop: the high of the day, {h}, about 0.3% away." },
    { at: "2026-01-29", ring: "c", say: "By 10:36 it has fallen to {l}. He takes a little off in silver and keeps the rest. Then gold climbs back and closes at {c}, in the upper half of the day's range.",
      ask: { q: "A strong close against him. He is not confident, he says. What now?", options: cover3, best: null,
        after: "He held. The day's volume was the highest of the whole rise, and the candle was not a bullish one, he says. The next morning the fund opened 6% lower." } },
    { at: "2026-01-30", act: "cover", ring: 442, say: "It opens at {o} and falls all day. He covers both shorts today, sooner than he had planned. His price is not on record; we mark the 21-day average, near **$442**. Low {l}, close {c}: {chg}." },
    { at: "2026-02-02", ring: "l", say: "It goes further than he expected: {l}, close to the 50-day average. For shorts he would rather cover into a fall than wait for the bounce, he says." },
    { at: "2026-02-06", ring: "c", say: "First close back above the 9-day average: {c}. A cover by that rule made about 10%. A cover at the 21-day average made 13% in one day: about 39 times the risk on one share." }
  ], D26 + "; his stream of 30 January 2026") });

// ---------------------------------------------------------------- DELL, March to April 2026
T.push({ id: "dell-2026-03", ticker: "DELL", name: "Dell Technologies, maker of servers and PCs", year: 2026, date: "2026-03-10", side: "long", sign: 1, star: true,
  setup: "Pullback to the rising 9-day average after an earnings gap", held: "33 sessions", pct: 52,
  result: "About +52%; 36 times his risk, his word", short: "+36R",
  lesson: "He broke his own exit rule, and it paid", tags: ["long", "pullback", "held through the rule", "sold early"],
  replay: R("DELL", "Dell", "2026-01-20", "2026-05-22", "2026-03-06", "long", 142.2, 140.06, "Hold Dell with him", [
    { at: "2026-03-06", ring: "c", say: "Dell went nowhere for a year and a half. On 27 February it jumped {chg@2026-02-27} on earnings. Since then it has held near $142 while the index chops under its 50-day average. Close **{c}**." },
    { at: "2026-03-10", act: "buy", ring: 142.2, say: "It opens at {o} and drops to {l}, under the 9-day average. His first buy, on a one-minute signal, is stopped. About 10:30 he buys again as it climbs back, near **$142.20**. Close {c}." },
    { at: "2026-03-12", ring: "c", say: "The better entry was $138 to $139 and he missed it, he says on his stream. Dell is his only long. He will hold it until the stop is hit. Close {c}." },
    { at: "2026-03-25", ring: "c", say: "Close {c}: {move:2026-03-10,2026-03-25} from the close of the entry day. The index is falling and sits under all its averages.",
      ask: { q: "A big gain in a weak market. What now?", options: three, best: null, after: "He kept it. Over the next three sessions Dell moved {move:2026-03-25,2026-03-30}." } },
    { at: "2026-03-30", ring: "c", say: "First close under the 9-day average: {c}. His rule sells here, up about 16%. A year earlier he would have sold, he says. The group is strong, and Dell rose while the market fell.",
      ask: { q: "The rule says sell. He has reasons to stay. What now?", options: ["Sell by the rule", "Hold, with a new stop"], best: null,
        after: "He held. The next day Dell fell to {l@2026-03-31} and closed almost unchanged. He put his stop under that low. It was never touched." } },
    { at: "2026-04-08", ring: "c", say: "The index gaps up 3%. Dell closes at {c}, a new high. He is about 250% long this month, he says: two and a half times the account, with borrowed money." },
    { at: "2026-04-27", act: "sell", ring: 217, say: "The index has not touched its 9-day average for a month. He sells everything he holds and goes to cash; Dell near **$217**. Up about 52%: 36 times his risk, his word." },
    { at: "2026-04-30", ring: "l", say: "Dell dips to {l}, 9% under the high of the day he sold. He was lucky to be out, he had said the day after selling. Then it turns up again without him." },
    { at: "2026-05-22", ring: "c", say: "Close {c}, {chg} on the day. The 9-day rule had sold on 30 March at +16%. Holding through it made 52%. He still calls the sale too early, and the trade an outlier." }
  ], D26 + "; his streams of 12 March and 27 and 28 April 2026") });

// ---------------------------------------------------------------- MRVL, March to April 2026
T.push({ id: "mrvl-2026-03", ticker: "MRVL", name: "Marvell Technology, a chip designer", year: 2026, date: "2026-03-31", side: "long", sign: 1,
  setup: "Pullback to the rising 9-day average, the day after the market low", held: "18 sessions", pct: 69,
  result: "About +69% (our arithmetic; his sale price is our reading of the day)", short: "about +69%",
  lesson: "Bought the day after the low, not the low", tags: ["long", "pullback", "market low", "sold into strength"],
  replay: R("MRVL", "Marvell", "2026-02-09", "2026-05-22", "2026-03-27", "long", 94.5, "l@2026-03-31", "Buy Marvell after the low", [
    { at: "2026-03-27", ring: "c", say: "Marvell jumped {chg@2026-03-06} on earnings on 6 March. While the index fell it made higher lows. He likes the long base behind it and the averages lying close together. Close **{c}**." },
    { at: "2026-03-30", ring: "c", say: "A hard day: {chg}, close {c}. The index makes its low of the correction. He expects a bounce and is looking for longs, not shorts.",
      ask: { q: "He expects the market to turn. How would he buy?", options: ["At today's close", "Tomorrow, on a dip that turns up"], best: 1,
        after: "His entries wait for the next session: a quick fall to support soon after the open, then a turn. The next day gave him both." } },
    { at: "2026-03-31", act: "buy", ring: 94.5, say: "It opens at {o}, near the previous day's high, and dips to {l}, onto the rising 9-day average. He buys the turn in the first minutes, near **$94.50**. Stop: the low of the day. Close {c}, {chg}." },
    { at: "2026-04-14", ring: "c", say: "Marvell is far above its 9-day average. He says he will sell about 15% today and keep the rest. Close {c}." },
    { at: "2026-04-23", ring: "c", say: "Close {c}: {move:2026-03-31,2026-04-23} from the close of the entry day, in seventeen sessions. The stock goes up almost in a straight line.",
      ask: { q: "A straight line up, far above every average. What now?", options: three, best: null, after: "He held two more sessions, then sold everything he owned on 27 April." } },
    { at: "2026-04-27", act: "sell", ring: 160, say: "He sells it with all his other positions: the index looks stretched to him. Marvell trades between {l} and {h} that day; we mark **$160**. Up about 69%." },
    { at: "2026-05-07", ring: "c", say: "First close under the 9-day average: {c}. His rule sells here, ten days later, at almost the same price he got. Selling early cost him nothing this time." },
    { at: "2026-05-22", ring: "c", say: "Close {c}. The day after he sold, he named Marvell as probably his biggest long of the year so far. In June he said he should have trailed it better." }
  ], D26 + "; his streams of 14, 15, 27 and 28 April 2026") });

// ---------------------------------------------------------------- GLW, April 2026
T.push({ id: "glw-2026-04", ticker: "GLW", name: "Corning, maker of glass and optical fibre", year: 2026, date: "2026-04-02", side: "long", sign: 1,
  setup: "Gap down into an unfilled gap and the 9-day average", held: "16 sessions", pct: 21,
  result: "About +21% (our arithmetic; entry and sale prices are our reading)", short: "about +21%",
  lesson: "A failed breakout was his signal to leave", tags: ["long", "pullback", "gap down", "failed breakout"],
  replay: R("GLW", "Corning", "2026-02-12", "2026-05-15", "2026-03-31", "long", 140.5, "l@2026-04-02", "Trade Corning's gap down", [
    { at: "2026-03-31", ring: "c", say: "Corning stayed above its 50-day average all through the market's fall. Its 9- and 21-day averages lie close together. Close **{c}**, {chg}." },
    { at: "2026-04-01", ring: "o", say: "It opens at {o}, above the previous day's high of {h@2026-03-31}: a gap is left open on the chart. Close {c}.",
      ask: { q: "A strong stock, a little stretched. Where would he want to buy it?", options: ["Now, before it runs", "On a new high", "On a gap down into the open gap"], best: 2,
        after: "For a pullback he likes a gap down into support: an earlier gap, a rising average. The next morning the whole market opened lower." } },
    { at: "2026-04-02", act: "buy", ring: 140.5, say: "It opens at {o}, 4% lower, inside the gap and on the 9-day average. It never trades lower than {l}. He buys the turn, a little late, he says: we mark **$140.50**. Close {c}." },
    { at: "2026-04-08", ring: "c", say: "The market gaps up. Corning closes at {c}, {chg} on the day. He was heavily long before this gap, he says: 2 and 7 April were his best days to buy." },
    { at: "2026-04-24", ring: "c", say: "After two weeks of sideways trading it breaks to a new high, {h}, and closes at {c}.",
      ask: { q: "A fresh breakout. The index has run for weeks without a rest. What now?", options: three, best: null, after: "He held over the weekend. On Monday the stock fell back under Friday's low." } },
    { at: "2026-04-27", act: "sell", ring: 170, say: "It falls under Friday's low of {l@2026-04-24}. A failed breakout, he says, and sells near **$170**. Close {c}, a few cents under the 9-day average: his rule sells the same day." },
    { at: "2026-04-29", ring: "l", say: "Two sessions later the low is {l}: 17% under Friday's high, at the 50-day average. Holding many borrowed positions through falls like this is too hard, he says." },
    { at: "2026-05-11", ring: "c", say: "Close {c}, a new high. The fall he avoided was real, and so was the rise he missed. He bought Corning again in June, on another pullback to the 9-day average." }
  ], D26 + "; his streams of 27 and 28 April 2026") });

// ---------------------------------------------------------------- ARM, April 2026: stopped, then back in
T.push({ id: "arm-2026-04", ticker: "ARM", name: "Arm Holdings, a chip designer", year: 2026, date: "2026-04-13", side: "long", sign: 1,
  setup: "Re-entry at the 9-day average after a stopped breakout", held: "10 sessions", pct: 45,
  result: "One stop on 10 April, then about +45% (our arithmetic; the sale price is our reading)", short: "−1R, then +45%",
  lesson: "The stop-out did not take the stock off his list", tags: ["long", "re-entry", "stopped out", "opening range"],
  replay: R("ARM", "Arm", "2026-02-20", "2026-05-15", "2026-04-08", "long", 148.5, "l@2026-04-13", "Buy Arm twice", [
    { at: "2026-04-08", ring: "c", say: "Arm held up while the market fell, then jumped in late March. Since then it has moved sideways around 150, close to its rising 9-day average. Close **{c}**." },
    { at: "2026-04-10", ring: "h", say: "He buys a breakout on the 15-minute chart. The stock reaches {h} in the first half hour, turns, and closes at {c}. He is stopped out late in the day.",
      ask: { q: "A loss. The stock closed above its 9-day average. What now?", options: ["Cross it off the list", "Watch it for another entry"], best: 1,
        after: "He tries again while a stock stays on the right side of its averages. He has no fixed limit on attempts, he says. On Monday Arm opened lower, at the 9-day average." } },
    { at: "2026-04-13", act: "buy", ring: 148.5, say: "It opens at {o}, on the 9-day average. In the second minute it passes the high of the first. He buys there, near **$148.50**. The low of the day is {l}, 0.7% below. Close {c}." },
    { at: "2026-04-14", ring: "c", say: "It worked, he says, pleased. He had not bought a one-minute opening signal for a long time. Close {c}. Breakouts give him too many false signals this year." },
    { at: "2026-04-24", ring: "c", say: "Close {c}, {chg} on the day and {move:2026-04-13,2026-04-24} from the close of the entry day. The price stands far above its 9-day average.",
      ask: { q: "Up by half in nine sessions. What now?", options: three, best: null, after: "What he sold on the way up is not on record. On Monday the stock opened 4% lower." } },
    { at: "2026-04-27", act: "sell", ring: 216, say: "He sells Arm early in his stream, with most of what he owns. It trades between {l} and {h} that day; we mark **$216**. By the evening he is all in cash." },
    { at: "2026-05-12", ring: "c", say: "First close under the 9-day average: {c}. His rule sells here, two weeks later and lower. The first try cost one stop. The second paid for it many times over." }
  ], D26 + "; his streams of 14, 27 and 28 April 2026") });

// ---------------------------------------------------------------- ARM, May 2026: the exit he calls his first mistake of the year
T.push({ id: "arm-2026-05", ticker: "ARM", name: "Arm Holdings, a chip designer", year: 2026, date: "2026-05-18", side: "long", sign: 0, star: true,
  setup: "Pullback to the 21-day average; sold the next day without a stop-out", held: "1 session", pct: 2.5,
  result: "About +2.5% kept (our reading); within a month the stock had doubled. First in his own list of the year's mistakes", short: "sold at +2.5%",
  lesson: "His stop was never hit. He sold anyway", tags: ["long", "pullback", "mistake", "sold early"],
  replay: R("ARM", "Arm", "2026-03-30", "2026-06-26", "2026-05-14", "long", 206.7, "l@2026-05-18", "Sell Arm too soon", [
    { at: "2026-05-14", ring: "c", say: "Arm has doubled since its March low. Close **{c}**, near its high. The whole chip group has run for six weeks with hardly a pause." },
    { at: "2026-05-15", ring: "c", say: "A sharp fall: {chg}, close {c}, under the 9-day average. The 21-day average is near $203.",
      ask: { q: "Where would he want to buy it?", options: ["At Monday's open, wherever it is", "On a fall to the 21-day average that turns up", "On a new high above 228"], best: 1,
        after: "On Monday it fell to {l@2026-05-18} in the first half hour, just under the 21-day average, and turned." } },
    { at: "2026-05-18", act: "buy", ring: 206.7, say: "He buys the turn after 10:00, near **$206.70**. Stop: the low of the day, {l}, under 2% away. Close {c}, near the high. A perfect entry, he says two days later." },
    { at: "2026-05-19", ring: "o", say: "The index is about to close under its 9-day average for the first time in this rise. Other positions of his are being stopped. About 10:00 Arm drops eight dollars in fifteen minutes.",
      ask: { q: "His stop at 203 has not been touched. The market looks weak. What now?", options: ["Sell now", "Sell half", "Hold: the stop decides"], best: 2,
        after: "He sold. He panicked, he said the next day. In December he listed it first among his mistakes of the year: he did not follow his stop." } },
    { at: "2026-05-19", act: "sell", ring: 212, say: "He sells as it falls; we mark **$212**, about 2.5% above his entry. The low of the day is {l}, above his stop. Arm closes at {c}, {chg} on the day." },
    { at: "2026-05-20", ring: "c", say: "Arm closes at {c}: {chg}. He opens eight new positions today and is stopped three times first. Too aggressive to recommend, he says." },
    { at: "2026-06-05", ring: "c", say: "First close under the 9-day average: {c}. His rule sells here, up about 66% from his entry: about 37 times the risk. He kept 2.5%." },
    { at: "2026-06-18", ring: "h", say: "The high: {h}, more than twice his entry price. The stop was right and the entry was right. The sale answered the market's mood, not the stock." }
  ], D26 + "; his stream of 20 May 2026") });

// ---------------------------------------------------------------- SOXL, July 2026: first bounce into falling averages
T.push({ id: "soxl-2026-07", ticker: "SOXL", name: "A fund built to move three times a chip-stock index each day", year: 2026, date: "2026-07-09", side: "short", sign: 1, star: true,
  setup: "Short the first bounce into falling averages, on a gap up", held: "6 sessions", pct: 35,
  result: "About +35% (our arithmetic: he says only that he covered most shorts on 17 July)", short: "about +35%",
  lesson: "He shorted the gap up into resistance, not the breakdown", tags: ["short", "bounce", "leveraged fund", "covered into weakness"],
  replay: R("SOXL", "3x chip fund (SOXL)", "2026-05-18", "2026-08-07", "2026-07-07", "short", 201, "h@2026-07-09", "Short the bounce in chips", [
    { at: "2026-07-07", ring: "c", say: "SOXL moves three times as far as an index of chip stocks each day. Since its close of 22 June: {move:2026-06-22,2026-07-07}. Earlier leaders broke first, he says. He has closed his chip longs. Close **{c}**." },
    { at: "2026-07-08", ring: "c", say: "A bounce: {chg}, close {c}. The 9-day average is falling and has crossed under the 21-day.",
      ask: { q: "Tomorrow it is set to open 14% higher, at those falling averages. What would he do?", options: ["Buy: the bounce is strong", "Short at the open", "Short if the first push fails"], best: 2,
        after: "For a bounce short he wants a gap up into resistance and then proof on the short-term chart. The index itself still looked fine that day." } },
    { at: "2026-07-09", act: "short", ring: 201, say: "It opens at {o}, at the 9-day average, and pushes to {h} in the first fifteen minutes. Then a five-minute candle breaks down. He shorts near **$201**. Stop: the high of the day. Close {c}." },
    { at: "2026-07-13", ring: "c", say: "Close {c}, {chg}. The high of 9 July was never tested. On his stream he says he started the chip shorts on Thursday at the open, after his own longs stopped working." },
    { at: "2026-07-15", ring: "c", say: "Close {c}. He plans to cover into the fall: more if it falls fast, less if it drifts. He watches the index, not this fund, for the level.",
      ask: { q: "Down 18% from his entry in four sessions. What now?", options: cover3, best: null, after: "He covered most of his shorts two sessions later, on Friday 17 July, when the Nasdaq fund reached its earlier low." } },
    { at: "2026-07-17", act: "cover", ring: 130, say: "It opens at {o} and touches {l}. He covers most of his shorts today. The day runs from 116 to 144; we mark **$130**: about 35% from his entry, about 20 times the risk." },
    { at: "2026-07-29", ring: "l", say: "It goes much further: {l}, less than half his entry price. He holds shorts for days, not weeks, and says he may need to study how to hold them longer." },
    { at: "2026-08-04", ring: "c", say: "First close above the 9-day average: {c}. A cover by that rule made about 30%. Covering into the fall made more, and left him free for the next bounce." }
  ], D26 + "; his streams of 13, 15 and 27 July 2026") });

// ---------------------------------------------------------------- SKHY, July 2026: a morning of stops, then the one that worked
T.push({ id: "skhy-2026-07", ticker: "SKHY", name: "SK Hynix, the Korean memory-chip maker (shares listed in the US in July 2026)", year: 2026, date: "2026-07-23", side: "short", sign: 1,
  setup: "Short at the first day's high while the chip index bounces into its falling 50-day average", held: "3 sessions", pct: 25,
  result: "Stopped at the open and several times more on 23 July; the last short made about 25% (our arithmetic)", short: "stops, then +25%",
  lesson: "A morning of stops came before the short that worked", tags: ["short", "several stops", "new listing", "covered before earnings"],
  replay: R("SKHY", "SK Hynix (US shares)", "2026-07-10", "2026-08-14", "2026-07-14", "short", 175, "h@2026-07-23", "Get stopped, short again", [
    { at: "2026-07-14", ring: "c", say: "These US shares of SK Hynix are three sessions old. Today: {chg}, close **{c}**. In Seoul the stock has already broken under its 50-day average, he says." },
    { at: "2026-07-15", ring: "h", say: "It opens lower and bounces to {h}. He shorts the bounce and covers a little the same day: the first bounce after a break is the one he likes best. Close {c}." },
    { at: "2026-07-17", ring: "l", say: "Two sessions later the low is {l}. He covers most of his shorts this Friday, he says later." },
    { at: "2026-07-22", ring: "c", say: "The stock is back near 170. At midday he closes all his longs and shorts SK Hynix again. Close {c}.",
      ask: { q: "The next morning it is set to open 3% higher, above his stop. What now?", options: ["Move the stop up", "Take the loss and stand aside", "Take the loss and look for a new short"], best: 2,
        after: "A gap through his stop is sold after the open, and he tries again while the stock stays under resistance. He was stopped at the open." } },
    { at: "2026-07-23", act: "short", ring: 175, say: "It opens at {o} and runs to {h}: the high of its first day. He is stopped several times this morning and calls it a day of losing trades. He shorts again; we mark **$175**. Close {c}." },
    { at: "2026-07-24", ring: "c", say: "Close {c}: {chg}. By his own count he opened six or seven shorts in one day. Very aggressive and a little dangerous, he says on his stream.",
      ask: { q: "A fast gain. The company reports earnings within days. What now?", options: cover3, best: null, after: "He held two more sessions and covered before the report, as he had planned a week earlier." } },
    { at: "2026-07-28", act: "cover", ring: 132, say: "Twenty minutes into his stream he covers. The stock trades between {l} and {h} today; we mark **$132**: about 25% in three sessions, about 15 times the risk." },
    { at: "2026-07-30", ring: "c", say: "Close {c}: {chg} in one session. He covers shorts into a fall because the bounce that follows is fast. This one took back half the move in a day." }
  ], D26 + "; his streams of 15, 23, 24, 27 and 28 July 2026", { ma: ["ema9", "ema21"], sub: "Daily bars with the 9- and 21-day exponential averages (these shares are too new for a 50-day line). The read-out follows one share, from his entry to his exit" }) });

// ---------------------------------------------------------------- SNDK, October 2026: the contrarian short and its add
T.push({ id: "sndk-2026-10", ticker: "SNDK", name: "SanDisk, maker of flash memory", year: 2026, date: "2026-10-05", side: "short", sign: 1, star: true,
  setup: "Short a failed breakout on its bounce to the falling 9-day average; added two sessions later", held: "8 sessions", pct: 24,
  result: "About +24% on the stock (our arithmetic); he held it through SNDQ, a fund that moves twice as far the other way", short: "about +24%",
  lesson: "He shorted the favourite while the index made a high", tags: ["short", "failed breakout", "add", "inverse fund"],
  replay: R("SNDK", "SanDisk", "2026-08-17", "2026-11-13", "2026-10-01", "short", 1718, "h@2026-10-05", "Short the market's favourite", [
    { at: "2026-10-01", ring: "c", say: "SanDisk rose about eightyfold in a year, by his count, fell hard in July and came back. Today it pushes toward its September high and closes at **{c}**. The mood around it is still bullish, he says." },
    { at: "2026-10-02", ring: "c", say: "No follow-through: {chg}, close {c}, under the 9-day average. He waited for this weak close. After a straight-up move he expects the next breakout to fail.",
      ask: { q: "The Nasdaq fund just closed at its high of the year. This stock closed weak. What would he do on Monday?", options: ["Buy the dip", "Nothing: the trend is up", "Short a bounce to the 9-day average"], best: null,
        after: "He shorted the bounce. He asked himself whether he was too aggressive, he says, and took it because the risk was small." } },
    { at: "2026-10-05", act: "short", ring: 1718, say: "A push to {h} in the first fifteen minutes, at the falling 9-day average, then it fails. He shorts near **$1,718**, through SNDQ, a fund that moves twice as far the other way. Stop: the day's high." },
    { at: "2026-10-07", act: "short", ring: 1715, say: "It opens at {o}, then rallies all day. His first add is stopped. Minutes later he adds again at the 9-day average. The high is {h}: ten dollars under his stop. Close {c}.",
      ask: { q: "Back at his entry, a few dollars from his stop. What now?", options: ["Cover: it is not working", "Hold: the stop decides", "Add to the short"], best: null,
        after: "He added, with more risk than usual. Aggressive, he says, and not something he recommends. The stop held by ten dollars." } },
    { at: "2026-10-12", ring: "c", say: "Close {c}, {chg}. Back from a trip, he covers part of his shorts after the open to bank some gain and free buying power. He is heavily short by now." },
    { at: "2026-10-15", act: "cover", ring: 1300, say: "He covers most of his shorts today, near the low of the day, he says. The low is {l}, in the first half hour; we mark **$1,300**: about 24% from his entry." },
    { at: "2026-10-28", ring: "c", say: "First close above the 9-day average: {c}. A cover by that rule made about 18%. He calls this one of his best trades of the year, though not his largest in multiples of risk." },
    { at: "2026-11-05", ring: "c", say: "Close {c}: {chg} in one session, less than half his entry price. He shorted it again on a later bounce. The first short took 24% of a fall that reached 53%." }
  ], D26 + "; his streams of 12, 13 and 19 October 2026") });

// ---------------------------------------------------------------- SOXL, November 2026: the bounce he sold too soon
T.push({ id: "soxl-2026-11", ticker: "SOXL", name: "A fund built to move three times a chip-stock index each day", year: 2026, date: "2026-11-25", side: "long", sign: 1,
  setup: "Buy a washed-out gap down for a bounce to the 21-day average", held: "2 sessions", pct: 56,
  result: "About +56% in two sessions (our arithmetic); sold before his own target", short: "about +56%",
  lesson: "A big winner that he still counts as a broken plan", tags: ["long", "mean reversion", "leveraged fund", "sold before target"],
  replay: R("SOXL", "3x chip fund (SOXL)", "2026-10-05", "2026-12-18", "2026-11-23", "long", 25.3, "l@2026-11-25", "Buy the washout in chips", [
    { at: "2026-11-23", ring: "c", say: "SOXL moves three times a chip index each day. From its October high it has lost three quarters. Today it bounces {chg} and closes at **{c}**. He has stopped shorting and waits for a washout to buy." },
    { at: "2026-11-24", ring: "c", say: "Down again: {chg}, close {c}. The index behind it is far under all its averages.",
      ask: { q: "Tomorrow it is set to open much lower again. He wants a bounce. With which fund?", options: ["The plain index fund, full size", "The 3x fund, a third of the size"], best: 1,
        after: "From a deep low the 3x fund gains a little more than three times the index on the way back, he says. A second gap down also costs three times as much." } },
    { at: "2026-11-25", act: "buy", ring: 25.3, say: "It opens at {o}, 17% lower. His first buy, in the first hour, is stopped. At 11:44 it makes a new low, {l}, and snaps back at once. He buys near **$25.30**. Close {c}." },
    { at: "2026-11-27", ring: "c", say: "Close {c}, {chg}. His plan from the start: a bounce to the 21-day average, the same target he used to cover gold in January." },
    { at: "2026-11-30", ring: "o", say: "It opens at {o}. The index opens above its falling 9-day average and closes a gap left a week before. A memory-chip fund is already at its 21-day average.",
      ask: { q: "Up more than half in two sessions. The plan says the 21-day average. What now?", options: ["Sell it all", "Sell a part", "Hold for the plan"], best: null,
        after: "He sold it all that day. A bounce against the trend he treats like a short, he says: sold into strength, without waiting." } },
    { at: "2026-11-30", act: "sell", ring: 39.5, say: "He sells near **$39.50**: about 56% in two sessions, about 20 times the risk. In December he says he did not follow his plan and sold too early." },
    { at: "2026-12-03", ring: "h", say: "The index reaches its 21-day average. SOXL touches {h}, about 23% above his sale." },
    { at: "2026-12-15", ring: "c", say: "Close {c}, far under his sale. The target was reached for one session, then the fall went on. He sold early by his plan and well by the result." }
  ], D26 + "; his stream of 30 November 2026") });

// ---------------------------------------------------------------- SERV, February 2025: the gap through the stop
T.push({ id: "serv-2025-02", ticker: "SERV", name: "Serve Robotics, a small maker of delivery robots", year: 2025, date: "2025-02-13", side: "long", sign: -1, star: true,
  setup: "Breakout in a small company; news overnight", held: "1 session", pct: -38,
  result: "About −38% on the position; 8 to 9% of the account in one morning, his word", short: "−8 to 9% of account",
  lesson: "A stop order does not work while the market is closed", tags: ["long", "breakout", "gap down", "loss", "small company"],
  replay: R("SERV", "Serve Robotics", "2024-12-23", "2025-03-14", "2025-02-11", "long", 20.5, "l@2025-02-13", "Wake up to a gap", [
    { at: "2025-02-11", ring: "c", say: "February 2025. He is climbing back from an 18% fall in January. Serve Robotics is a small, fast stock: from 16.70 to 21.10 in two sessions, then a fall back. Close **{c}**." },
    { at: "2025-02-13", act: "buy", ring: 20.5, say: "A breakout: the stock runs from {o} to {h} and closes at {c}, {chg}. He buys it the way he bought breakouts in 2024. His price is not on record; we mark **$20.50**.",
      ask: { q: "Up about 12% on the first day, with a stop order under the day's low. Is the risk under control?", options: ["Yes: the stop limits the loss", "Only while the market is open"], best: 1,
        after: "After the close came news about Nvidia, he says. The next morning the stock opened 36% lower." } },
    { at: "2025-02-14", ring: "o", say: "It opens at {o}, far below his stop. In the first minutes it bounces to {h}.",
      ask: { q: "The stop is useless now. What should he do?", options: ["Wait for a better bounce", "Sell if the first minutes' low breaks", "Hold: it has fallen too far"], best: 1,
        after: "That is what he says he should have done: sell when the low of the first minutes broke. He waited, hoping it would climb back toward the averages." } },
    { at: "2025-02-14", act: "sell", ring: 12.74, say: "He sells at **$12.74**. The low of the day is {l}. The loss is 8 to 9% of his account, several times what the stop was meant to allow. Not acceptable, he says of the exit." },
    { at: "2025-02-18", ring: "c", say: "The next session: {chg}, close {c}. Selling at the low still beat holding." },
    { at: "2025-03-07", ring: "c", say: "Three weeks later: {c}. He kept his account above its January low. Since then small companies get smaller positions, and in 2026 he avoids the thinly traded ones." }
  ], "TraderLion interview of 6 April 2025; organiser's interview of 10 February 2026. No stream covers it (his streams begin in November 2025)") });

// ---------------------------------------------------------------- TQQQ, April 2025: the first bounce trade
T.push({ id: "tqqq-2025-04", ticker: "TQQQ", name: "A fund built to move three times the Nasdaq 100 each day", year: 2025, date: "2025-04-07", side: "long", sign: 1,
  setup: "Buy a third gap down in a panic, on the first one-minute turn", held: "about half an hour", pct: 26,
  result: "About 13 times his risk in half an hour, his word; about +26% on our arithmetic", short: "+13R",
  lesson: "He waited for one more gap down, then for a turn", tags: ["long", "mean reversion", "leveraged fund", "origin"],
  replay: R("TQQQ", "3x Nasdaq fund (TQQQ)", "2025-02-18", "2025-05-02", "2025-04-02", "long", 36.9, 36.16, "Buy the third gap down", [
    { at: "2025-04-02", ring: "c", say: "April 2025. TQQQ moves three times as far as the Nasdaq 100 each day. Close **{c}**. After the close the United States announces new tariffs." },
    { at: "2025-04-03", ring: "c", say: "It opens far lower and falls: {chg}, close {c}." },
    { at: "2025-04-04", ring: "c", say: "A second gap down: {chg}, close {c}. Two sessions: {move:2025-04-02,2025-04-04}. The market is in a panic, he thinks, and a low is near.",
      ask: { q: "He wants to buy the panic. When?", options: ["Now, at the close", "On Monday, if it gaps down again and then turns"], best: 1,
        after: "He wanted one more gap down, and strength within the day before buying. On Monday the fund opened 11% lower." } },
    { at: "2025-04-07", act: "buy", ring: 36.9, say: "It opens at {o} and drops to {l}. He buys the first one-minute turn, with the stop under that candle, about 2% away. His price is not on record; his own figures put it near **$36.90**." },
    { at: "2025-04-07", ring: "h", say: "Within half an hour the fund is near Friday's high of {h@2025-04-04}. He had planned to sell at an hourly average and has passed it.",
      ask: { q: "Up about a quarter in half an hour. What now?", options: three, best: null, after: "He sold all of it. The move was fast and the swings were huge, he says, and he wanted the gain locked in." } },
    { at: "2025-04-07", act: "sell", ring: 46.5, say: "He sells near Friday's high; we mark **$46.50**: about 13 times his risk, his word. The high of the day is {h}. The close is {c}, far below his sale." },
    { at: "2025-04-09", ring: "c", say: "Two sessions later: {chg} in one day, close {c}. A chance like the one he took comes perhaps once in ten years, he says." },
    { at: "2025-05-02", ring: "c", say: "Close {c}, about where the fall began. He calls it the mirror of 2021, when he bought GameStop at its peak. The gold short of January 2026 is the same idea turned over." }
  ], "TraderLion interview of 31 January 2026; organiser's interview of 10 February 2026. No stream covers it (his streams begin in November 2025)") });

fs.writeFileSync(__dirname + "/key-trades.json", JSON.stringify(T, null, 1) + "\n");
console.log(T.length + " trades written; starred: " + T.filter((t) => t.star).map((t) => t.id).join(", "));
