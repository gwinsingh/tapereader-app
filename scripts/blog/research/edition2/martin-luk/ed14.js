const fs = require("fs"), f = __dirname + "/top.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ["By 10:36 the fund is down almost 8%. Then it climbs back", "By 10:36 the fund is almost 8% under his entry. Then it climbs back"],
  ["On Friday gold opens 6% lower and keeps falling. He covers both metals that day, sooner than planned: silver fell so fast, he said a week later, that he [could not help himself](https://www.youtube.com/watch?v=4i0leXxP5zk&t=1564s). At the 21-day average, a target he names, the gold short made 13% in one session.",
   "On Friday gold opens 6% lower and keeps falling. He covers that day, sooner than planned: silver, shorted beside the gold, fell so fast that he [could not help himself](https://www.youtube.com/watch?v=4i0leXxP5zk&t=1564s), he said a week later. His price is not on record. At the 21-day average, a target he names, the gold short made 13% in one session."],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
