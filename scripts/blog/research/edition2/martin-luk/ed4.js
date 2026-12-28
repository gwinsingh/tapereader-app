const fs = require("fs"), f = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ['| Gold fund, short | 29 Jan 2026 | trigger, stop "less than 0.5%", 1% at risk, position larger than the account |', '| Gold fund, short | 29 Jan 2026 | trigger, stop under half a percent away, 1% at risk, position larger than the account |'],
  ['| Corning | 2 Apr 2026 | bought a gap down into an open gap, "a little late"; sold a failed breakout |', '| Corning | 2 Apr 2026 | bought a gap down into an open gap, a little late by his own judgement; sold a failed breakout |'],
  ['| 2026 | shown on a slide, not spoken | "haven\'t changed much" |', '| 2026 | shown on a slide, not spoken | little changed, he says |'],
  ['| 1 | Gold, risk | 1% on each of the two shorts | "more than 0.5%", said the next day |', '| 1 | Gold, risk | 1% on each of the two shorts | above half a percent, said the next day |'],
  ['- **Trades in 2025:** 940 in the January interview; "more than 1,000, around 1,100" on his stream three weeks earlier.', '- **Trades in 2025:** 940 in the January interview; about 1,100 on his [stream](https://www.youtube.com/watch?v=IgiOMLGVD_A&t=6230s) three weeks earlier.'],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
