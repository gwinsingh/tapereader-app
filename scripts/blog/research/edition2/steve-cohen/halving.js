// The halving rule on real breakouts. node halving.js <dir> [atr multiple] [hold] [random] 
const L = require("./lib"), D = L.open(process.argv[2]), M = +process.argv[3] || 2, H = +process.argv[4] || 20, RND = process.argv[5] === "random", COST = 0.0005; // 5 basis points each way
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, T = [];
for (const it of D.idx) { const s = D.get(it); let free = 0; for (let k = 61; k < s.n - 1; k++) {
  if (k < free || s.raw[k] < 5 || s.d[k] - s.d[k - 60] > 62) continue; if (D.dates.length - 1 - s.d[k] < H + 1) break;
  if (RND ? rnd() > 0.02 : !(s.c[k] > Math.max(...s.c.slice(k - 60, k)))) continue;
  let av = 0; for (let j = k - 19; j <= k; j++) av += s.v[j]; if (av / 20 < 20e6) continue; let atr = 0; for (let j = k - 13; j <= k; j++) atr += Math.max(s.h[j], s.c[j - 1]) - Math.min(s.l[j], s.c[j - 1]); atr /= 14;
  const e = k + 1, E = s.o[e], R = M * atr; if (!(R > 0) || E - R <= 0 || atr / E < 0.007) continue; // under 0.7% a day: a share pinned by a takeover offer
  
  const plans = { full: [[1, 1]], half: [[0.5, 0.5], [0.75, 0.25], [1, 0.25]], tight: [[0.5, 1]], none: [] }, res = {}, last = Math.min(s.n - 1, e + H - 1), path = [];
  let stop = last; for (let j = e + 1; j <= last; j++) if (s.d[j] - s.d[j - 1] > 10) { stop = j - 1; break; }
  for (const p in plans) { let left = 1, pnl = 0, q = plans[p].slice(); for (let j = e; j <= stop && left > 1e-9; j++) { while (q.length && s.l[j] <= E - q[0][0] * R) { const [lv, sz] = q.shift(), fill = Math.min(s.o[j], E - lv * R); pnl += sz * (fill - E); left -= sz; } if (p === "half" || p === "full") (path[p] = path[p] || []).push((pnl + left * (s.c[j] - E)) / R); } pnl += left * (s.c[stop] - E); res[p] = pnl / R - 2 * COST * E / R; }
  // The largest outcomes were looked up by hand. These were spin-offs or a share consolidation that the split rule missed, not trading results.
  if (["NVS 2019-03", "FOX 2019-03", "FOXA 2019-03", "MDU 2024-10", "KLXI 2018-08", "SNX 2020-11", "VER 2020-12"].includes(s.sym + " " + D.dates[s.d[e]].slice(0, 7))) { free = stop + 1; continue; }
  res.y = D.dates[s.d[e]]; res.sym = s.sym; res.mae = Math.min(...s.l.slice(e, stop + 1).map(x => (x - E) / R)); res.path = path; T.push(res); free = stop + 1;
} }
const N = T.length; console.log(`${RND ? "random days" : "60-day closing highs"}, R = ${M} ATR, ${H} sessions: ${N} trades, ${new Set(T.map(t => t.sym)).size} shares, ${T.map(t => t.y).sort()[0]} to ${T.map(t => t.y).sort()[N - 1]}`);
for (const p of ["full", "half", "tight", "none"]) { const v = T.map(t => t[p]).sort((a, b) => a - b), m = L.mean(v), sd = Math.sqrt(L.mean(v.map(x => (x - m) ** 2))), sum = m * N, w = v.filter(x => x > 0), l = v.filter(x => x <= 0), top = q => v.slice(-Math.round(N * q)).reduce((a, b) => a + b, 0) / sum;
  let kk = 0, rest = sum; for (let i = N - 1; i >= 0 && rest > 0; i--) { rest -= v[i]; kk++; }
  console.log(p.padEnd(6), `mean ${m.toFixed(4)}R sd ${sd.toFixed(3)} mean/sd ${(m / sd).toFixed(4)} win ${(100 * w.length / N).toFixed(1)}% avgW ${L.mean(w).toFixed(2)} avgL ${L.mean(l).toFixed(2)} payoff ${(-L.mean(w) / L.mean(l)).toFixed(2)} p1 ${L.pct(v, 1).toFixed(2)} worst ${v[0].toFixed(1)} below-1.05R ${(100 * v.filter(x => x < -1.05).length / N).toFixed(1)}% best ${v[N - 1].toFixed(1)} best 5% = ${(100 * v.slice(-Math.round(N * 0.05)).reduce((a, b) => a + b, 0) / w.reduce((a, b) => a + b, 0)).toFixed(1)}% of all winnings; mean without them ${(v.slice(0, N - Math.round(N * 0.05)).reduce((a, b) => a + b, 0) / (N - Math.round(N * 0.05))).toFixed(3)}`); }
const reached = T.filter(t => t.mae <= -0.5); console.log("reached -0.5R:", (100 * reached.length / N).toFixed(1) + "%", "of these, hold-to-stop beat halving:", (100 * reached.filter(t => t.full > t.half).length / reached.length).toFixed(1) + "%", "mean full", L.mean(reached.map(t => t.full)).toFixed(3), "half", L.mean(reached.map(t => t.half)).toFixed(3), "ended > 0 if held:", (100 * reached.filter(t => t.full > 0).length / reached.length).toFixed(1) + "%");
for (const y of [...new Set(T.map(t => t.y.slice(0, 4)))].sort()) { const a = T.filter(t => t.y.startsWith(y)); console.log(y, a.length, ["full", "half", "none"].map(p => L.mean(a.map(t => t[p])).toFixed(3)).join("  ")); }
if (process.argv[6]) require("fs").writeFileSync(process.argv[6], JSON.stringify(T.map(t => ({ s: t.sym, y: t.y, f: +t.full.toFixed(3), t: +t.tight.toFixed(3), h: +t.half.toFixed(3), n: +t.none.toFixed(3), p: t.path.half.map(x => +x.toFixed(2)), q: t.path.full.map(x => +x.toFixed(2)) }))));
