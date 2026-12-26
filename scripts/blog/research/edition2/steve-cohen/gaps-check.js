// Written by the independent reviewer: the cases of gaps.js again, with error bars. node gaps-check.js <dir> <spy.json>
const SPY = JSON.parse(require('fs').readFileSync(process.argv[3])).chart.result[0], SO = {}, SC = {}; SPY.timestamp.forEach((t, i) => { const d = new Date(t * 1000).toISOString().slice(0, 10), q = SPY.indicators.quote[0]; SO[d] = q.open[i]; SC[d] = q.close[i]; });
const L = require("./lib"), D = L.open(process.argv[2]), ev = [];
for (const it of D.idx) { const s = D.get(it); for (let k = 21; k < s.n - 1; k++) {
  const g = s.o[k] / s.c[k - 1] - 1; if (Math.abs(g) < 0.08) continue; if (s.raw[k - 1] < 5 || s.d[k] - s.d[k - 20] > 22) continue;
  const av = s.v.slice(k - 20, k).sort((a, b) => a - b)[10]; if (av < 20e6) continue; // the middle day of the last twenty: a one-day spike does not make a share liquid
  const end = h => { let e = Math.min(s.n - 1, k + h); for (let j = k + 1; j <= e; j++) if (s.d[j] - s.d[j - 1] > 10) { e = j - 1; break; } return e; };
  if (D.dates.length - 1 - s.d[k] < 60) continue;
  ev.push({ y: D.dates[s.d[k]], sym: s.sym, g, vx: s.v[k] / av, day: s.c[k] / s.o[k] - 1, r5: s.c[end(5)] / s.o[k] - 1, r20: s.c[end(20)] / s.o[k] - 1, r60: s.c[end(60)] / s.o[k] - 1, c20: s.c[end(20)] / s.c[k] - 1, x20: s.c[end(20)] / s.o[k] - SC[D.dates[s.d[end(20)]]] / SO[D.dates[s.d[k]]], back: s.c.slice(k, end(20) + 1).some(c => c >= s.c[k - 1]) });
} }
// Reviewer's addition: how sure are the averages, when cases of one calendar month count as one group, and which months hold the market-wide days.
const per = {}; ev.forEach(e => { if (e.g < 0) per[e.y] = (per[e.y] || 0) + 1; }); const dn = ev.filter(e => e.g < 0);
for (const [name, a] of [["own", dn.filter(e => per[e.y] < 15)], ["market", dn.filter(e => per[e.y] >= 15)]]) { for (const f of ["r20", "x20"]) { const m = L.mean(a.map(e => e[f])), G = {}; a.forEach(e => { G[e.y.slice(0, 7)] = (G[e.y.slice(0, 7)] || 0) + e[f] - m; }); console.log(name, f, a.length, "mean", (100 * m).toFixed(2), "standard error by month", (100 * Math.sqrt(Object.values(G).reduce((x, y) => x + y * y, 0)) / a.length).toFixed(2), "months", Object.keys(G).length); }
  const c = {}; a.forEach(e => { c[e.y.slice(0, 7)] = (c[e.y.slice(0, 7)] || 0) + 1; }); console.log("  largest months", Object.entries(c).sort((x, y) => y[1] - x[1]).slice(0, 6).map(x => x.join(" ")).join(", ")); }
{ const a = dn.filter(e => per[e.y] >= 15), b = a.filter(e => e.y < "2020-02" || e.y > "2020-06-30"); console.log("market-wide without Feb to Jun 2020:", b.length, "mean", (100 * L.mean(b.map(e => e.r20))).toFixed(1), "less S&P", (100 * L.mean(b.map(e => e.x20))).toFixed(1), "days", new Set(b.map(e => e.y)).size); }
