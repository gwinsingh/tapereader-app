// One-off: the text corrections of the review of 28 Dec 2026, applied to winners-make.js (each must match exactly once).
const fs = require("fs"), f = __dirname + "/winners-make.js"; let s = fs.readFileSync(f, "utf8");
const R = [
 // XPEV
 ["About half a million dollars in three days, he says.", "About half a million dollars in a few days, he says."],
 // FSLY
 ['held: "32 sessions"', 'held: "33 sessions"'],
 ["Up 36% in six sessions. What now?", "Up 36% in seven sessions. What now?"],
 // TLRY January
 ['held: "9 sessions", result: "About +142% on 150,000 shares (our arithmetic from his entry and the opening price)"', 'held: "10 sessions", result: "About +142% at the opening price of his last sale (our arithmetic); he said 150%"'],
 ['lesson: "He sold at +150% and said he would regret it"', 'lesson: "Sold near +142%, against his own sell rules"'],
 ["its closes have stayed between 7.40 and 9.30.", "its closes have stayed between about 7.40 and 9.30."],
 ["Up 21% in two sessions. What now?", "Up 21% in three sessions. What now?"],
 ["As far as the streams show, he kept it all. Six sessions later it had doubled.", "The streams show no sale that day. Later he says he sold some on the way up. Six sessions on, the stock had doubled."],
 ["More than doubled in eight sessions, far above the 10-day line.", "More than doubled in nine sessions, far above the 10-day line."],
 ["Before the open he says it is up 150% and sells most of his shares; the rest go at 9:34. At the opening price, {o}, that is **+142%**. He cannot hold extended stocks, he says.", "Before the open he says it is up 150% and that he has sold most of his shares. The rest go minutes after the open. At the opening price, {o}, that is **+142%**. He cannot hold extended stocks, he says."],
 ["He made 142% in nine sessions, the 10-day line 103%.", "He made 142% in ten sessions, the 10-day line 103%."],
 // TLRY February
 ['held: "6 sessions", result: "+224% on the last shares; with January over $5 million, his word"', 'held: "7 sessions", result: "+224% on the last shares; over $5 million on Tilray in all, his word"'],
 ["For two weeks its closes have stayed between 17 and 20.", "For two weeks its closes have stayed between 17 and just over 20."],
 ["He sells a part before the open and wishes the position were larger. Close {c}.", "He sells a part before the open. Close {c}."],
 ["Up 107% in five sessions. He thinks it may be a short tomorrow.", "Up 107% in six sessions. He thinks it may be a short tomorrow."],
 ["He calls Tilray his biggest long trade ever: more than five million dollars, the January position included. After the open he shorts it. Close {c}.", "He calls Tilray his biggest long trade ever: more than five million dollars, earlier sales included. He does not know the exact sum, he adds. After the open he shorts it. Close {c}."],
 // MARA
 ['held: "9 sessions", result: "+191%', 'held: "10 sessions", result: "+191%'],
 ["Up 17% in a day. What now?", "Up 17% after two sessions. What now?"],
 ["Up 162% in five sessions. What now?", "Up 162% in six sessions. What now?"],
 // JD
 ['lesson: "Stopped for $83,000, he bought it back higher"', 'lesson: "Stopped for $83,000, he bought it back twelve minutes later"'],
 ["Twelve minutes later the stock is back above its opening price. What now?", "Twelve minutes later the stock is back near its opening price. What now?"],
 ["He bought it again, and more of it. His rule: when it sets up again, buy again, even higher.", "He bought it again, and more of it. His rule: when a stock sets up again, he buys again."],
 ["He sets his stop at the low of this day, {l}.", "The next morning he sets his stop at this day's low, {l}."],
 // DKNG
 ['held: "21 sessions"', 'held: "22 sessions"'],
 ['lesson: "Held to the 20-day line, he gave a third back"', 'lesson: "Waiting for the line cost 18% from the top"'],
 ["Up 22% in three sessions. What now?", "Up 22% in four sessions. What now?"],
 ["Up 56% in sixteen sessions, above both lines.", "Up 56% in seventeen sessions, above both lines."],
 ["Then the stock fell for three sessions.", "Then the stock fell for five sessions."],
 // SE
 ['held: "48 sessions", result: "+86% on the last shares; about $350,000 by day 14, his word"', 'held: "49 sessions", result: "+86% on the last shares; about $350,000 by 26 May, his word"'],
 ["For three weeks Sea has closed between 50 and 56.", "For three weeks Sea has closed between about 50 and 56."],
 ["about $350,000 so far. Close {c}.", "about $350,000 so far. He sells a tiny piece before the open. Close {c}."],
 ["Three exits within eight points of each other.", "Three exits within eight percentage points of each other."],
 // JMIA
 ['held: "11 sessions"', 'held: "12 sessions"'],
 ['lesson: "For once the early sale beat both lines"', 'lesson: "Here the early sale beat both lines"'],
 ["Up 163% in ten sessions, far above the 10-day line.", "Up 163% in eleven sessions, far above the 10-day line."],
 ["The stock runs on to {h} and he complains. Then it turns", "The stock runs on to {h} and he expects more. Then it turns"],
];
let bad = 0;
for (const [a, b] of R) { const n = s.split(a).length - 1; if (n !== 1) { console.log("MATCHES", n, ":", a.slice(0, 70)); bad++; continue; } s = s.replace(a, () => b); }
if (bad) { console.log(bad, "not applied; nothing written"); process.exit(1); }
fs.writeFileSync(f, s); console.log(R.length, "corrections applied");
