const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["Twelve of those trades follow, each checked against prices and, where one exists, against his live stream of the same days. Three things to watch:", "Ten of those trades follow, with two from 2025, each checked against prices and, where one exists, against his live stream of the same days. Watch three things:"],
  ["He stays up for the close in Hong Kong and is", "He stays up for the close and is"],
  [" Overtrading has been on his own lists since 2022, so counting has not cured it. It shows him where the money went.", " Overtrading has been on his own lists since 2022, so counting has not cured it."],
  ["None of these was tested mechanically here. The twelve trades show the habits at work and test nothing, least of all his judgement.", "None of these was tested mechanically here, and his judgement cannot be."],
  ["## Three habits to take, one to handle with care", "## Three habits that travel, and the borrowing that does not"],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
