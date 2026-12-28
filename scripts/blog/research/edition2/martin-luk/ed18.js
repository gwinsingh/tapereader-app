const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const i = s.indexOf("Four more carry the story."), j = s.indexOf("{{FIG:trades}}"); if (i < 0 || j < 0) throw new Error("markers");
s = s.slice(0, i) + `Four more carry the story:

- **Dell**, March 2026. The first buy was stopped and the second came about forty minutes later. When Dell closed under its 9-day average he broke his rule and held. He sold seven weeks after the entry, about 52% higher: 36 times his risk, by his count.
- **ARM**, May 2026. Sold the morning after he bought it, although the stop was never touched. His rule would have kept it for 66%.
- **SanDisk**, October 2026. He shorted the market's favourite on a day the Nasdaq fund closed at its high of the year. The stock came within ten dollars of his stop before it fell by a quarter.
- **Serve Robotics**, February 2025. It opened 36% lower the morning after he bought it, and cost 8 to 9% of the account, by his word.

` + s.slice(j);
const R = [
  ["Twelve chosen trades describe a practice and prove nothing: eleven of them made money,", "Twelve chosen trades prove nothing: eleven of them made money,"],
  ["and buys the breakout from a quiet base, the entry Luk now uses least.", "and buys the breakout, the entry Luk now uses least."],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log("ok");
