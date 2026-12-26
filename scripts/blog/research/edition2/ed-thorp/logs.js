// What a trade log can tell. 72,947 real breakouts (steve-cohen/halving.js: 60-day closing highs in US shares, Dec 2015 to Dec 2026, stop two ranges away, out after
// 20 sessions, 5 basis points of cost each way). The method as a whole made 0.000R a trade. We hand out LOGS of 100 trades, compute Kelly from each log as a trader
// would, and look at the next 100. node logs.js <trades.json>
const fs = require("fs"), { rng } = require("./blackjack.js"); const A = JSON.parse(fs.readFileSync(process.argv[2])).map(t => ({ y: t.y, r: t.f })).sort((a, b) => a.y < b.y ? -1 : 1);
const N = A.length, mean = a => a.reduce((x, y) => x + y, 0) / a.length, m = mean(A.map(t => t.r)), sd = Math.sqrt(mean(A.map(t => (t.r - m) ** 2))), W = A.filter(t => t.r > 0), Lz = A.filter(t => t.r <= 0), pc = (a, p) => a.slice().sort((x, y) => x - y)[Math.round(p * (a.length - 1))];
console.log(`${N} trades: mean ${m.toFixed(4)}R, spread ${sd.toFixed(2)}R, winners ${(100 * W.length / N).toFixed(1)}%, average win ${mean(W.map(t => t.r)).toFixed(2)}, average loss ${mean(Lz.map(t => t.r)).toFixed(2)}`);
function kelly(a) { const w = a.filter(x => x > 0), l = a.filter(x => x <= 0); if (!w.length || !l.length) return 0; const p = w.length / a.length, W = mean(w), L = -mean(l), b = W / L; return Math.max(0, (p - (1 - p) / b)); } // share of capital lost on an average loser
const lossOf = a => { const l = a.filter(x => x <= 0); return l.length ? -mean(l) : 1; };
const DAYS = new Map(); A.forEach(t => { if (!DAYS.has(t.y)) DAYS.set(t.y, []); DAYS.get(t.y).push(t.r); }); const D = [...DAYS.values()], rnd = rng(1956);
function test(name, pick, runs, n) {
  const K = [], O = [], M1 = [], M2 = [], G = { full: [], half: [], one: [] };
  for (let i = 0; i < runs; i++) { const [a, b] = pick(n), k = kelly(a), f = k / lossOf(a); K.push(k); M1.push(mean(a)); M2.push(mean(b)); for (const [key, x] of [["full", f], ["half", f / 2], ["one", 0.01]]) { let v = 1; for (const r of b) v *= Math.max(0, 1 + x * r); G[key].push(v); } }
  const pos = K.filter(k => k > 0).length / runs; let hit = 0, all = 0; for (let i = 0; i < runs; i++) if (M1[i] > 0) { all++; if (M2[i] > 0) hit++; }
  let cov = 0, a1 = mean(M1), a2 = mean(M2), v1 = 0, v2 = 0; for (let i = 0; i < runs; i++) { cov += (M1[i] - a1) * (M2[i] - a2); v1 += (M1[i] - a1) ** 2; v2 += (M2[i] - a2) ** 2; }
  console.log(`\n${name}, logs of ${n}: a positive average in ${(100 * pos).toFixed(0)}% of logs; average result of a log: 5% ${pc(M1, .05).toFixed(2)}R, middle ${pc(M1, .5).toFixed(2)}, 95% ${pc(M1, .95).toFixed(2)}R; at least +0.20R in ${(100 * M1.filter(x => x >= .2).length / runs).toFixed(0)}%`);
  const pk = K.filter(k => k > 0); console.log(`  Kelly from the log when positive: middle ${(100 * pc(pk, .5)).toFixed(0)}% of capital, top tenth of all logs above ${(100 * pc(K, .9)).toFixed(0)}%; after a positive log the next ${n} were positive in ${(100 * hit / all).toFixed(0)}% (all: ${(100 * M2.filter(x => x > 0).length / runs).toFixed(0)}%); correlation log/next ${(cov / Math.sqrt(v1 * v2)).toFixed(2)}`);
  const ix = K.map((k, i) => i).filter(i => K[i] > 0); for (const key in G) { const g = ix.map(i => G[key][i]); console.log(`  next ${n} at ${key}: middle x${pc(g, .5).toFixed(2)}, below start ${(100 * g.filter(x => x < 1).length / g.length).toFixed(0)}%, lost half or more ${(100 * g.filter(x => x <= .5).length / g.length).toFixed(0)}%`); }
}
const any = n => { const f = () => Array.from({ length: n }, () => A[Math.floor(rnd() * N)].r); return [f(), f()]; };
const seq = n => { const s = Math.floor(rnd() * (D.length - 2 * n)), g = i => { const d = D[s + i]; return d[Math.floor(rnd() * d.length)]; }; return [Array.from({ length: n }, (_, i) => g(i)), Array.from({ length: n }, (_, i) => g(n + i))]; };
for (const n of [30, 100, 250, 500]) test("drawn at random", any, 20000, n); for (const n of [100, 250]) test("one trade a day, days in order", seq, 20000, n);
// the best of several methods that are all the same
for (const k of [1, 3, 5, 10]) { const B = []; for (let i = 0; i < 20000; i++) { let b = -9; for (let j = 0; j < k; j++) b = Math.max(b, mean(any(100)[0])); B.push(b); } console.log(`best of ${k} logs of 100: middle ${pc(B, .5).toFixed(2)}R, positive ${(100 * B.filter(x => x > 0).length / B.length).toFixed(0)}%`); }
// the same for the coin with 40% and 2.5 to 1: how far the best win rate overstates
for (const k of [1, 3, 5, 10]) { let s = 0; for (let i = 0; i < 20000; i++) { let b = 0; for (let j = 0; j < k; j++) { let w = 0; for (let q = 0; q < 100; q++) if (rnd() < .4) w++; b = Math.max(b, w); } s += b; } console.log(`best win rate of ${k} methods that all win 40%, 100 trades each: ${(s / 20000).toFixed(1)}%`); }
