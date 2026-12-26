// Written by the independent reviewer. Same entries and stop as halving.js; asks three things the first run did not:
// (1) how many trades lose more than planned BEFORE costs (costs alone push a stop on a quiet share below -1.05R); (2) other levels, other costs, and halving
// decided at the close and sold at the next open; (3) how sure the difference is, with trades grouped by calendar month because they overlap.
// SPLITS=<archive>/splits node review-check.js <dir> [atr multiple] [hold] [random]
const L = require("./lib"), D = L.open(process.argv[2]), M = +process.argv[3] || 2, H = +process.argv[4] || 20, RND = process.argv[5] === "random";
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, T = [], lastDay = D.dates.length - 1;
const BAD = ["NVS 2019-03", "FOX 2019-03", "FOXA 2019-03", "MDU 2024-10", "KLXI 2018-08", "SNX 2020-11", "VER 2020-12"];
const plans = { full: [[1, 1]], half: [[0.5, 0.5], [0.75, 0.25], [1, 0.25]], tight: [[0.5, 1]], none: [], thirds: [[1 / 3, 0.5], [2 / 3, 0.25], [1, 0.25]], late: [[0.75, 0.5], [1, 0.5]] };
for (const it of D.idx) { const s = D.get(it); let free = 0; for (let k = 61; k < s.n - 1; k++) {
  if (k < free || s.raw[k] < 5 || s.d[k] - s.d[k - 60] > 62) continue; if (lastDay - s.d[k] < H + 1) break;
  if (RND ? rnd() > 0.02 : !(s.c[k] > Math.max(...s.c.slice(k - 60, k)))) continue;
  let av = 0; for (let j = k - 19; j <= k; j++) av += s.v[j]; if (av / 20 < 20e6) continue; let atr = 0; for (let j = k - 13; j <= k; j++) atr += Math.max(s.h[j], s.c[j - 1]) - Math.min(s.l[j], s.c[j - 1]); atr /= 14;
  const e = k + 1, E = s.o[e], R = M * atr; if (!(R > 0) || E - R <= 0 || atr / E < 0.007) continue;
  let stop = Math.min(s.n - 1, e + H - 1); for (let j = e + 1; j <= stop; j++) if (s.d[j] - s.d[j - 1] > 10) { stop = j - 1; break; }
  const y = D.dates[s.d[e]]; if (BAD.includes(s.sym + " " + y.slice(0, 7))) { free = stop + 1; continue; }
  const t = { y, sym: s.sym, cost: E / R, dead: s.d[s.n - 1] < lastDay - 5, moc: 0 };
  for (const p in plans) { let left = 1, pnl = 0; const q = plans[p].slice(); for (let j = e; j <= stop && left > 1e-9; j++) while (q.length && s.l[j] <= E - q[0][0] * R) { const [lv, sz] = q.shift(); pnl += sz * (Math.min(s.o[j], E - lv * R) - E); left -= sz; } t[p] = (pnl + left * (s.c[stop] - E)) / R; }
  { let left = 1, pnl = 0, due = 0; for (let j = e; j <= stop; j++) { if (due) { pnl += due * (s.o[j] - E); left -= due; due = 0; } if (left < 1e-9) break; const x = (s.c[j] - E) / R; if (j < stop) due = x <= -1 ? left : x <= -0.75 && left > 0.3 ? left - 0.25 : x <= -0.5 && left > 0.6 ? 0.5 : 0; } t.close = (pnl + left * (s.c[stop] - E)) / R; }
  { let k = stop, out = null; for (let j = e; j < stop; j++) if (s.c[j] <= E - R) { out = s.o[j + 1]; break; } t.plainClose = ((out === null ? s.c[k] : out) - E) / R; }
  T.push(t); free = stop + 1; } }
const N = T.length, f = x => (x < 0 ? "" : "+") + x.toFixed(4), pc = (a, g) => (100 * a.filter(g).length / a.length).toFixed(2) + "%";
console.log(`${N} trades, ${new Set(T.map(t => t.sym)).size} shares; in shares that later stopped trading: ${T.filter(t => t.dead).length} trades, ${new Set(T.filter(t => t.dead).map(t => t.sym)).size} shares`);
for (const p of [...Object.keys(plans), "close", "plainClose"]) { const v = T.map(t => t[p]).sort((a, b) => a - b), net = b => L.mean(T.map(t => t[p] - 2 * b * t.cost));
  console.log(p.padEnd(7), "before costs", f(L.mean(v)), "| after 0.05%", f(net(0.0005)), "0.15%", f(net(0.0015)), "| worse than -1.05R before costs", pc(T, t => t[p] < -1.05), "after", pc(T, t => t[p] - 0.001 * t.cost < -1.05), "| worse than -1.25R", pc(T, t => t[p] < -1.25), "-2R", pc(T, t => t[p] < -2), "p1", L.pct(v, 1).toFixed(2)); }
{ const sd = a => { const m = L.mean(a); return Math.sqrt(L.mean(a.map(x => (x - m) ** 2))); }, k = sd(T.map(t => t.half)) / sd(T.map(t => t.full)); console.log(`a plain stop with a position ${k.toFixed(3)} times as large has the same spread as halving: average before costs ${f(k * L.mean(T.map(t => t.full)))}, after ${f(k * L.mean(T.map(t => t.full - 0.001 * t.cost)))}, worse than -1.05R ${pc(T, t => k * t.full < -1.05)}, worst in a hundred ${(k * L.pct(T.map(t => t.full).sort((a, b) => a - b), 1)).toFixed(2)}`); }
// difference halving less plain stop, standard error from month averages (sum of differences by month of entry)
const by = {}; T.forEach(t => { const b = by[t.y.slice(0, 7)] = by[t.y.slice(0, 7)] || { n: 0, d: 0, f: 0 }; b.n++; b.d += t.half - t.full; b.f += t.full - 0.001 * t.cost; });
for (const [k, name] of [["d", "halving less plain stop"], ["f", "plain stop itself"]]) { const G = Object.values(by), m = G.reduce((a, b) => a + b[k], 0) / N, se = Math.sqrt(G.reduce((a, b) => a + (b[k] - m * b.n) ** 2, 0)) / N; console.log(name, f(m), "standard error by month", se.toFixed(4), "months", G.length, "months in which it was positive", G.filter(b => b[k] > 0).length); }
if (process.argv[6]) require('fs').writeFileSync(process.argv[6], JSON.stringify(T.map(t => [t.sym, t.y, t.dead])));
if (!RND) for (const y of [...new Set(T.map(t => t.y.slice(0, 4)))].sort()) { const a = T.filter(t => t.y.startsWith(y)); console.log(y, a.length, "halving less plain stop", f(L.mean(a.map(t => t.half - t.full)))); }
