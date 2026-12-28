const fs = require("fs"), f = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["a teacher he [never paid](https://www.youtube.com/watch?v=-Qr4LJcup84&t=897s).", "whom he calls his [mentor](https://www.youtube.com/watch?v=-Qr4LJcup84&t=1145s), though Kullamägi sold him nothing."],
  ["the first buy was stopped within minutes and the second came about forty minutes later.", "the first buy was stopped, and the second came about forty minutes later."],
  ["In December the same trade was his best: both are true.", "In December the same trade was his outlier, at 36 times the risk. Both are true."],
  ["He started in October 2020 with a government cash payment, tripled it in four months, bought GameStop near its peak, and then lost about half over the following months.", "He started in October 2020 with a government cash payment and tripled it in four months. In January 2021 he bought GameStop near its peak, and from February he lost about half of the account over five or six losing months."],
  ["He began with about $1,300, added $5,000 in 2023 and has withdrawn living costs since.", "He began with about $1,300, [added $5,000](https://www.youtube.com/watch?v=VKNEJA5r8zw&t=607s) in 2023 and has withdrawn living costs since."],
  ["- **A winner sold without a rule, early 2024:** he puts the cost at more than 40 times his risk.", "- **A winner sold without a rule, early 2024:** he puts the cost at [more than 40 times](https://www.youtube.com/watch?v=lS9zbnLi1Gg&t=2890s) his risk."],
  ["- **Risk raised in a losing streak, 2024:** he found it in his own records and names it as what deepened that summer's fall.", "- **Risk raised in a losing streak, 2024:** to win losses back faster, he says, and names it as what [deepened](https://www.youtube.com/watch?v=p59drmcumy4&t=6573s) that summer's fall."],
  ["The interview of 20 December 2026 was read end to end, and for ten of the twelve trades his own streams of those days were read at the passages that matter.", "The interview of 20 December 2026 was read end to end, and for the ten trades of 2026 his own streams of those weeks were read at the passages that matter."],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
