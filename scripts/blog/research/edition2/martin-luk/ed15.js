const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["Martin Luk has planned this morning for a week or two.", "Martin Luk has planned this for a week or two."],
  ["That is his word; no statement is public.", "No statement is public."],
  ["He often sells sooner, and says so.", "He often sells sooner."],
  ["No earnings reports and no valuations: the chart and the headline.", "No earnings reports or valuations: the chart and the headline."],
  ["costs [half an hour of typing](https://www.youtube.com/watch?v=9pHwI23h-aI&t=5210s) and some anger at himself.", "costs [half an hour of typing](https://www.youtube.com/watch?v=9pHwI23h-aI&t=5210s)."],
  ["Asked on a stream in May 2026, he said he now trades", "Asked on a stream in May 2026, he said that he now trades"],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
