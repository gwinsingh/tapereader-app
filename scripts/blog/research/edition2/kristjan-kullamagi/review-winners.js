// Independent recheck of winners.json against the stored daily bars (review of 28 Dec 2026).
// node review-winners.js [id]   -> every bar with simple 10/20 averages of closes, change, % from entry, session count
const P = require("../../../lib/price"), T = require("./winners.json");
const only = process.argv[2];
const sma = (arr, i, n) => i + 1 < n ? null : arr.slice(i + 1 - n, i + 1).reduce((a, b) => a + b, 0) / n;
for (const t of T) {
  if (only && t.id !== only) continue;
  const s = t.replay, D = P.load(s), w = D.warm.map((x) => x[0]), all = w.concat(D.bars.map((b) => b[4])), off = w.length;
  const ei = D.bars.findIndex((b) => b[0] === t.date), ep = s.trade.entry;
  console.log(`\n== ${t.id} entry ${t.date} @ ${ep} (warm ${off})`);
  let f10 = null, f20 = null, hi = ei;
  D.bars.forEach((b, j) => {
    const a10 = sma(all, off + j, 10), a20 = sma(all, off + j, 20), c = b[4], pc = j ? D.bars[j - 1][4] : w[off - 1];
    const u10 = a10 != null && c < a10, u20 = a20 != null && c < a20;
    if (j > ei && u10 && !f10) f10 = [b[0], c, a10]; if (j > ei && u20 && !f20) f20 = [b[0], c, a20]; if (j >= ei && c > D.bars[hi][4]) hi = j;
    console.log(b[0], "o", b[1].toFixed(2), "h", b[2].toFixed(2), "l", b[3].toFixed(2), "c", c.toFixed(2), "chg", ((c / pc - 1) * 100).toFixed(1), "s10", a10 ? a10.toFixed(2) : "-", "s20", a20 ? a20.toFixed(2) : "-", u10 ? "<10" : "", u20 ? "<20" : "",
      j >= ei ? `n${j - ei + 1} c${((c / ep - 1) * 100).toFixed(1)}% o${((b[1] / ep - 1) * 100).toFixed(1)}%` : "");
  });
  const p = (x) => x ? `${x[0]} c ${x[1].toFixed(2)} (avg ${x[2].toFixed(2)}) ${((x[1] / ep - 1) * 100).toFixed(1)}%` : "none";
  console.log("RULES 10:", p(f10), "| 20:", p(f20), "| hi close", D.bars[hi][0], D.bars[hi][4], ((D.bars[hi][4] / ep - 1) * 100).toFixed(1) + "%");
}
