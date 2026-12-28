const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["the first buy was stopped and the second came forty minutes later.", "the first buy was stopped and the second came about forty minutes later."],
  ["Within a week chip stocks opened sharply lower, and he put his fall at", "Six days later the chip index fund opened almost 4% lower, and he put his fall at"],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s);
const p = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let h = fs.readFileSync(p, "utf8");
const a = "- **Market events as he tells them,** such as SanDisk's eightyfold rise in a year. Only the bars of the twelve trades were checked.", b = "- **Market events as he tells them,** such as SanDisk's eightyfold rise in a year. Checked on bars: the twelve trades, the Nasdaq fund's close of 5 October 2026 and the chip index fund's opening of 18 August 2026 (3.9% lower; the day closed 5.0% down).";
if (!h.includes(a)) throw new Error("hood"); fs.writeFileSync(p, h.replace(a, b)); console.log("ok");
