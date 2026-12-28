const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["and he sells the gold fund GLD [short](def:short). He names no price. The bars put it near $508.", "and he sells the gold fund GLD [short](def:short), near $508 by the bars."],
  ["No entry more than about 3% above the day's low. No stop further away than half the stock's usual daily range. No trade", "No entry more than about 3% above the day's low. No trade"],
  ["> | The list | Only fast, heavily traded stocks in the theme money is flowing into |\n", ""],
  ["Short sales mirror rows three to five. The order is ours.", "Short sales mirror rows two to four. The order is ours."],
  ["For most of those trades a live stream of his from the same days exists. Twelve follow, each checked against the streams and against prices. Three things to watch:", "Twelve of those trades follow, each checked against prices and, where one exists, against his live stream of the same days. Three things to watch:"],
  ["When Dell closed under its 9-day average he broke his rule and held. Seven weeks after the entry he sold about 52% higher: 36 times his risk, by his count.", "When Dell closed under its 9-day average he broke his rule, held, and sold seven weeks after the entry about 52% higher: 36 times his risk, by his count."],
  ["Twelve chosen trades describe a practice. They prove nothing: eleven of them made money,", "Twelve chosen trades describe a practice and prove nothing: eleven of them made money,"],
  ["The best evidence is the order of events. The account is named before the result is known, and more than a hundred of his trading sessions since November 2025 are public recordings.", "The best evidence is the order of events: the account is named before the result, and more than a hundred of his sessions since November 2025 are public recordings."],
  ["None of these was run as a mechanical test here. The twelve trades show the habits at work; they do not test them, or his judgement.", "None of these was tested mechanically here. The twelve trades show the habits at work and test nothing, least of all his judgement."],
  ["He graded all 74 trades of December 2025: a fifth good, a third fair, 46% that he could not explain. Overtrading", "He graded all 74 trades of December 2025 and could not explain 46% of them. Overtrading"],
  ["26% lost in December, on 74 trades with nine winners. He names the cause. He cared", "26% lost in December, on 74 trades with nine winners. He cared"],
  [" Both are true. In October he said he may simply be [the one who survived](https://www.youtube.com/watch?v=9pHwI23h-aI&t=3741s).", " Both are true."],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s);
const p = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let h = fs.readFileSync(p, "utf8");
const a = "He may be a survivor, and says so: 712 entrants, one name at the top.", b = "He may be a survivor, and [says so](https://www.youtube.com/watch?v=9pHwI23h-aI&t=3741s): 712 entrants, one name at the top.";
if (h.includes(a)) { h = h.replace(a, b); fs.writeFileSync(p, h); }
console.log(R.length + " edits");
