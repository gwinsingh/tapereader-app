// Daily bars with the 9-, 21- and 50-day EXPONENTIAL averages he uses, through chart.js --bars (Yahoo, the repo's own client).
// node kt-day.js SYM FROM TO   → date o h l c chg% | ema9 ema21 ema50 | close vs ema9 (A above / B below) | vol in millions
const { execFileSync } = require("child_process"), path = require("path");
const [sym, from, to] = process.argv.slice(2);
function load(sym, from, to) {
  const start = new Date(Date.parse(from) - 330 * 864e5).toISOString().slice(0, 10);
  const out = execFileSync(process.execPath, ["--max-old-space-size=700", path.join(__dirname, "..", "..", "trader-styles", "chart.js"), "--bars", sym, start, to], { encoding: "utf8", maxBuffer: 32e6 });
  const rows = out.split("\n").filter((l) => /^\d{4}-\d\d-\d\d/.test(l)).map((l) => { const p = l.trim().split(/\s+/); return { d: p[0], o: +p[1], h: +p[2], l: +p[3], c: +p[4], v: +p[6] }; });
  const e = (n) => { const k = 2 / (n + 1); let x = null; return rows.map((r) => (x = x == null ? r.c : r.c * k + x * (1 - k))); };
  const e9 = e(9), e21 = e(21), e50 = e(50);
  rows.forEach((r, i) => { r.e9 = e9[i]; r.e21 = e21[i]; r.e50 = e50[i]; r.pc = i ? rows[i - 1].c : null; });
  return rows;
}
module.exports = { load };
if (require.main === module) {
  const rows = load(sym, from, to);
  for (const r of rows) if (r.d >= from) console.log(r.d, r.o.toFixed(2), r.h.toFixed(2), r.l.toFixed(2), r.c.toFixed(2), ((r.c / r.pc - 1) * 100).toFixed(1).padStart(5), "|", r.e9.toFixed(2), r.e21.toFixed(2), r.e50.toFixed(2), "|", r.c >= r.e9 ? "A" : "B", r.l <= r.e9 ? "t9" : "  ", r.l <= r.e21 ? "t21" : "   ", (r.v / 1e6).toFixed(1));
}
