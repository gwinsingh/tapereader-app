// Question: a share you hold opens 8% or more lower on news. Sell at that open (his IBM rule), or wait? node gaps.js <dir>
const SPY = JSON.parse(require('fs').readFileSync(process.argv[3])).chart.result[0], SO = {}, SC = {}; SPY.timestamp.forEach((t, i) => { const d = new Date(t * 1000).toISOString().slice(0, 10), q = SPY.indicators.quote[0]; SO[d] = q.open[i]; SC[d] = q.close[i]; });
const L = require("./lib"), D = L.open(process.argv[2]), ev = [];
for (const it of D.idx) { const s = D.get(it); for (let k = 21; k < s.n - 1; k++) {
  const g = s.o[k] / s.c[k - 1] - 1; if (Math.abs(g) < 0.08) continue; if (s.raw[k - 1] < 5 || s.d[k] - s.d[k - 20] > 22) continue;
  const av = s.v.slice(k - 20, k).sort((a, b) => a - b)[10]; if (av < 20e6) continue; // the middle day of the last twenty: a one-day spike does not make a share liquid
  const end = h => { let e = Math.min(s.n - 1, k + h); for (let j = k + 1; j <= e; j++) if (s.d[j] - s.d[j - 1] > 10) { e = j - 1; break; } return e; };
  if (D.dates.length - 1 - s.d[k] < 60) continue;
  ev.push({ y: D.dates[s.d[k]], sym: s.sym, g, vx: s.v[k] / av, day: s.c[k] / s.o[k] - 1, r5: s.c[end(5)] / s.o[k] - 1, r20: s.c[end(20)] / s.o[k] - 1, r60: s.c[end(60)] / s.o[k] - 1, c20: s.c[end(20)] / s.c[k] - 1, x20: s.c[end(20)] / s.o[k] - SC[D.dates[s.d[end(20)]]] / SO[D.dates[s.d[k]]], back: s.c.slice(k, end(20) + 1).some(c => c >= s.c[k - 1]) });
} }
// Company news: a day on which fewer than 15 liquid shares made such a gap. This is known at the open, unlike the volume of the day.
const perU = {}; ev.forEach(e => { if (e.g > 0) perU[e.y] = (perU[e.y] || 0) + 1; });
const per = {}; ev.forEach(e => { if (e.g < 0) per[e.y] = (per[e.y] || 0) + 1; });
function show(name, a) { if (!a.length) return; const out = [name, "n=" + a.length]; for (const f of ["day", "r5", "r20", "r60", "c20", "x20"]) { const v = a.map(e => e[f]).sort((x, y) => x - y), P = p => (100 * L.pct(v, p)).toFixed(1); out.push(`${f}: mean ${(100 * L.mean(v)).toFixed(2)} med ${P(50)} below0 ${(100 * v.filter(x => x < 0).length / v.length).toFixed(1)}% p5 ${P(5)} p1 ${P(1)} p95 ${P(95)} worst ${P(0)}`); } out.push("back above old close within 20: " + (100 * a.filter(e => e.back).length / a.length).toFixed(1) + "%"); console.log(out.join("\n   ")); }
const dn = ev.filter(e => e.g < 0), up = ev.filter(e => e.g > 0); console.log("splits adjusted", D.splits());
show("DOWN all", dn); show("DOWN 8-12", dn.filter(e => e.g > -0.12)); show("DOWN >20", dn.filter(e => e.g < -0.2)); show("DOWN volume >=3x (news)", dn.filter(e => e.vx >= 3)); show("DOWN news, without Feb-Jun 2020", dn.filter(e => e.vx >= 3 && !(e.y >= "2020-02-20" && e.y < "2020-07-01")));
show("DOWN news 2016-20", dn.filter(e => e.vx >= 3 && e.y < "2021")); show("DOWN news 2021-26", dn.filter(e => e.vx >= 3 && e.y >= "2021")); show("UP news", up.filter(e => e.vx >= 3));
show("DOWN own news (<15 that day)", dn.filter(e => per[e.y] < 15)); show("DOWN own news 2016-20", dn.filter(e => per[e.y] < 15 && e.y < "2021")); show("DOWN own news 2021-26", dn.filter(e => per[e.y] < 15 && e.y >= "2021")); show("DOWN own <25", dn.filter(e => per[e.y] < 25)); show("DOWN own news and volume", dn.filter(e => per[e.y] < 15 && e.vx >= 3)); show("DOWN market days", dn.filter(e => per[e.y] >= 15));
const n = dn.filter(e => e.vx >= 3); for (const [q, f] of [["own", e => per[e.y] < 15], ["market", e => per[e.y] >= 15]]) console.log(q, "days:", new Set(dn.filter(f).map(e => e.y)).size, "shares:", new Set(dn.filter(f).map(e => e.sym)).size);
console.log("distinct days", new Set(n.map(e => e.y)).size, "symbols", new Set(n.map(e => e.sym)).size, "biggest falls", n.sort((a, b) => a.r20 - b.r20).slice(0, 8).map(e => [e.sym, e.y, (e.g * 100).toFixed(0), (e.r20 * 100).toFixed(0)].join(" ")).join("; "));
