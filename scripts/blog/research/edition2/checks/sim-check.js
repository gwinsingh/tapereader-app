#!/usr/bin/env node
// Compares every model of the `sim` figure, and the arithmetic of `growth`, with a closed form or an independent calculation.
// Run from tapereader-app: node scripts/blog/research/edition2/checks/sim-check.js
// The page simulates 1,000 cases with one seed. Here each model runs with 30 seeds (30,000 cases) and must meet the exact answer within
// four standard errors (or the tolerance shown); the last column is what the page itself shows with its own seed.
const path = require("path"), fs = require("fs"), BLOG = path.join(__dirname, "..", "..", "..");
const S = require(path.join(BLOG, "lib/kinds/_sim-models.js")), growth = require(path.join(BLOG, "lib/kinds/growth.js"));
const M = S.MODELS, SEEDS = 30, CASES = SEEDS * S.N; let bad = 0;
function row(name, got, want, tol, page) { const ok = Math.abs(got - want) <= tol; if (!ok) bad++; console.log(`${ok ? "ok  " : "FAIL"} ${name.padEnd(62)} model ${got.toFixed(4).padStart(10)}   exact ${want.toFixed(4).padStart(10)}   tolerance ${tol.toFixed(4)}${page == null ? "" : "   page " + page.toFixed(4)}`); }
const se = (p) => 4 * Math.sqrt(Math.max(p * (1 - p), 1e-4) / CASES);
const P = (m, o) => Object.assign(S.values(M[m].params), o);
function many(m, p) { const T = {}; Object.keys(M[m].params).forEach((k) => { T[k] = { value: p[k], min: p[k], max: p[k] }; }); const out = []; for (let s = 1; s <= SEEDS; s++) out.push(M[m].run(p, S.draws(m, T, s * 1013))); return out; }
const page = (m, p) => M[m].run(p, S.draws(m, M[m].params, M[m].seed));
const avg = (l, f) => l.reduce((a, r) => a + f(r), 0) / l.length;
function binom(n, p) { const o = [], l = [0]; for (let i = 1; i <= n; i++) l[i] = l[i - 1] + Math.log(i); for (let k = 0; k <= n; k++) o.push(Math.exp(l[n] - l[k] - l[n - k] + (k ? k * Math.log(p) : 0) + (n - k ? (n - k) * Math.log(1 - p) : 0))); return o; }
const median = (vals, probs) => { const z = vals.map((v, i) => [v, probs[i]]).sort((a, b) => a[0] - b[0]); let c = 0; for (const [v, q] of z) { c += q; if (c >= 0.5) return v; } };

console.log("trades: number of wins is binomial; longest losing run by a Markov chain; worst fall by a separate simulation");
[{}, { risk: 10 }, { win: 55, payoff: 1, risk: 5, n: 100 }].forEach((o) => {
  const p = P("trades", o), w = p.win / 100, a = Math.log(1 + p.risk / 100 * p.payoff), b = Math.log(1 - p.risk / 100), pr = binom(p.n, w), end = pr.map((_, k) => k * a + (p.n - k) * b), r = many("trades", p), g = page("trades", p), tag = `win ${p.win} payoff ${p.payoff} risk ${p.risk} n ${p.n}: `;
  const below = pr.reduce((c, q, k) => c + (end[k] < -1e-9 ? q : 0), 0);
  row(tag + "share below the start", avg(r, (x) => x.below), below, se(below), g.below);
  row(tag + "log of the middle result", avg(r, (x) => x.end), median(end, pr), (a - b) * 0.6, g.end); // half a step of the lattice
  let q; for (let L = 1; ; L++) { let st = new Array(L + 1).fill(0); st[0] = 1; for (let t = 0; t < p.n; t++) { const s2 = new Array(L + 1).fill(0); s2[L] = st[L]; for (let j = 0; j < L; j++) { s2[0] += st[j] * w; s2[j + 1] += st[j] * (1 - w); } st = s2; } if (st[L] < 0.5) { q = L - 1; break; } }
  row(tag + "median longest losing run", avg(r, (x) => x.losing), q, 0.5, g.losing);
  const dd = []; for (let i = 0; i < 20000; i++) { let e = 1, pk = 1, d = 0; for (let t = 0; t < p.n; t++) { e *= Math.random() < w ? 1 + p.risk / 100 * p.payoff : 1 - p.risk / 100; pk = Math.max(pk, e); d = Math.max(d, 1 - e / pk); } dd.push(d); } dd.sort((x, y) => x - y);
  row(tag + "typical worst fall", avg(r, (x) => x.fall), dd[10000], 0.012, g.fall);
});
{ // halving: separate simulation written differently
  const p = P("trades", { risk: 10, halve: 3 }), r = many("trades", p), e = []; for (let i = 0; i < 40000; i++) { let v = 1, l = 0; for (let t = 0; t < p.n; t++) { const k = l >= 3 ? 0.05 : 0.1; if (Math.random() < 0.4) { v += v * k * 2; l = 0; } else { v -= v * k; l++; } } e.push(Math.log(v)); } e.sort((x, y) => x - y);
  row("risk 10, half size after 3 losses: log of the middle result", avg(r, (x) => x.end), e[20000], 0.08, page("trades", p).end); }

console.log("\nkelly: f* = p - q/b; growth from the definition; chance of losing half by exact recursion over wins and losses");
[{}, { fraction: 20 }, { win: 40, payoff: 2, fraction: 15 }].forEach((o) => {
  const p = P("kelly", o), w = p.win / 100, f = p.fraction / 100, b = p.payoff, r = many("kelly", p), g = page("kelly", p), tag = `win ${p.win} payoff ${b} size ${p.fraction}: `;
  let best = 0, top = -1; for (let x = 0; x < 0.999; x += 0.0001) { const v = w * Math.log(1 + x * b) + (1 - w) * Math.log(1 - x); if (v > top) { top = v; best = x; } }
  row(tag + "best size, by search", g.best, best, 0.0002);
  let st = { "0": 1 }, hit = 0; for (let t = 1; t <= p.bets; t++) { const n = {}; Object.keys(st).forEach((k) => { [[+k + 1, w], [+k, 1 - w]].forEach(([wins, q]) => { const v = wins * Math.log(1 + f * b) + (t - wins) * Math.log(1 - f); if (v <= Math.log(0.5) + 1e-9) hit += st[k] * q; else n[wins] = (n[wins] || 0) + st[k] * q; }); }); st = n; }
  row(tag + "chance of losing half in 100 bets", avg(r, (x) => x.halved), hit, se(hit), g.halved);
  const pr = binom(p.bets, w), end = pr.map((_, k) => k * Math.log(1 + f * b) + (p.bets - k) * Math.log(1 - f));
  row(tag + "log of the typical result against the binomial median", g.end, median(end, pr), Math.log((1 + f * b) / (1 - f)) * 0.6);
});

console.log("\nleverage: without a loan the middle is ln(1+m) - v2/2 a year; with one, a separate simulation in money");
{ const p = P("leverage", {}), s = p.vol / 100, r = many("leverage", p), g = page("leverage", p), ex = (Math.log(1.1) - s * s / 2) * p.years;
  row("own money: log of the middle result", avg(r, (x) => x.end1), ex, 4 * 1.2533 * s * Math.sqrt(p.years) / Math.sqrt(CASES), g.end1);
  const no = many("leverage", P("leverage", { lever: 1 })); row("leverage 1 equals own money, no margin call", avg(no, (x) => x.end + x.calls), ex, 0.02);
  [{}, { lever: 3 }].forEach((o) => { const q = P("leverage", o); let calls = 0; const e = [], N = 20000, nz = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
    for (let i = 0; i < N; i++) { let own = 10000, out = false; for (let y = 0; y < q.years && !out; y++) { let stock = own * q.lever, debt = stock - own; for (let m = 0; m < 12; m++) { stock *= Math.pow(1.1, 1 / 12) * Math.exp(-s * s / 24 + s * nz() / Math.sqrt(12)); debt *= Math.pow(1.05, 1 / 12); if ((stock - debt) / stock < 0.25) { out = true; calls++; break; } } own = Math.max(1, stock - debt); } e.push(Math.log(own / 10000)); } e.sort((x, y) => x - y);
    const rr = many("leverage", q), gg = page("leverage", q); row(`leverage ${q.lever}: share with a margin call`, avg(rr, (x) => x.calls), calls / N, se(calls / N) * 1.6, gg.calls); row(`leverage ${q.lever}: log of the middle result`, avg(rr, (x) => x.end), e[N / 2], 0.06, gg.end); }); }

console.log("\nfees: closed form (1+g)(1-m), less the share of the profit; the two piles add up to the fund without fees");
{ const p = P("fees", {}), r = M.fees.run(p), x = 1.12 * 0.98, net = x - 0.2 * (x - 1); row("investor after 40 years, times the start", r.inv[40], Math.pow(net, 40), 1e-6); row("both piles", r.all[40], Math.pow(1.12, 40), 1e-6);
  const h = M.fees.run(P("fees", { gross: 20, mgmt: 0, perf: 25, hurdle: 6, years: 10 })); row("no fee, 25% of what is above 6%", h.inv[10], Math.pow(1.2 - 0.25 * 0.14, 10), 1e-9); }

console.log("\nportfolio: expected multiple; chance of a losing fund from the exact mix of outcomes");
[{}, { n: 20 }].forEach((o) => { const p = P("portfolio", o), r = many("portfolio", p), a = p.lose / 100, b = p.big / 100;
  // sum of k uniforms on [0.5, 2.5] on a fine grid, mixed over the number of big and modest companies
  const st = 0.05, n = p.n, size = Math.round(n / st) + 1; let d = new Float64Array(size); d[0] = 1; const u = []; for (let v = 0.5; v < 2.5 - 1e-9; v += st) u.push(Math.round((v + st / 2) / st - 0.5));
  for (let t = 0; t < n; t++) { const e = new Float64Array(size); for (let i = 0; i < size; i++) { if (!d[i]) continue; e[i] += d[i] * a; const q = d[i] * (1 - a - b) / u.length; for (const k of u) if (i + k < size) e[i + k] += q; const big = i + Math.round(p.mult / st); if (big < size) e[big] += d[i] * b; } d = e; }
  let lost = 0; const shift = (st / 2) * n * (1 - a - b); for (let i = 0; i < size; i++) if (i * st + shift < n) lost += d[i];
  row(`${n} companies: share of funds that lose`, avg(r, (x) => x.lost), lost, se(lost) + 0.006, page("portfolio", p).lost);
  row(`${n} companies: average multiple of the drawn funds`, avg(r, (x) => x.fund), 1.5 * (1 - a - b) + b * p.mult, 4 * Math.sqrt(b * p.mult * p.mult / n / SEEDS)); });

console.log("\npremium: crash months are binomial");
[{}, { size: 2 }].forEach((o) => { const p = P("premium", o), r = many("premium", p), g = page("premium", p), n = 96, pr = binom(n, 0.02), up = Math.log(1 + p.premium * p.size / 100), dn = Math.log(Math.max(1e-300, 1 - p.loss * p.size / 100)), below = pr.reduce((c, q, k) => c + ((n - k) * up + k * dn < -1e-9 ? q : 0), 0);
  row(`size ${p.size}: sellers without a crash`, avg(r, (x) => x.calm), Math.pow(0.98, n), se(0.144), g.calm); row(`size ${p.size}: sellers below the start`, avg(r, (x) => x.below), below, se(below), g.below); if (isFinite(g.back)) row(`size ${p.size}: months to repair a crash`, g.back, Math.ceil(-dn / up), 0); });

console.log("\nhedge: growth from the definition; share of histories in which the insured end richer is binomial");
[{}, { payoff: 4 }, { spend: 10 }].forEach((o) => { const p = P("hedge", o), r = many("hedge", p), s = p.spend / 100, c = p.crash / 100, hu = (1 - s) * 1.12, hd = (1 - s) * 0.6 + s * p.payoff, tag = `spend ${p.spend} pays ${p.payoff}: `;
  row(tag + "typical growth, insured", r[0].ga, Math.pow(hu, 1 - c) * Math.pow(hd, c) - 1, 1e-9); row(tag + "typical growth, not insured", r[0].gb, Math.pow(1.12, 0.9) * Math.pow(0.6, 0.1) - 1, 1e-9);
  row(tag + "average log result of the drawn histories, per year", avg(r, (x) => x.a[30] / 30), Math.log(1 + r[0].ga), 4 * Math.abs(Math.log(hu / hd)) * Math.sqrt(c * (1 - c) / 30 / SEEDS));
  const pr = binom(30, c), win = pr.reduce((q, x, k) => q + (k * Math.log(hd / 0.6) + (30 - k) * Math.log(1 - s) > 1e-9 ? x : 0), 0); row(tag + "histories in which the insured end richer", avg(r, (x) => x.wins), win, se(win)); });

console.log("\nbets: against the full covariance matrix, and a normal distribution integrated by hand");
[[15, 30], [15, 0], [8, 60]].forEach(([n, c]) => { const r = M.bets.run(P("bets", { n, corr: c })); let v = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) v += (i === j ? 1 : c / 100) * 400 / n / n; row(`${n} bets, correlation ${c}: risk`, r.vol, Math.sqrt(v), 1e-9);
  let q = 0; const z = -8 / Math.sqrt(v); for (let x = -9; x < z; x += 0.0001) q += Math.exp(-(x + 0.00005) * (x + 0.00005) / 2) * 0.0001 / Math.sqrt(2 * Math.PI); row(`${n} bets, correlation ${c}: chance of a losing year`, r.lose, q, 2e-4); });

console.log("\ndca: the stored closes against the weekly file; shares counted one month at a time; the yearly rate by discounting");
{ const w = JSON.parse(fs.readFileSync(path.join(BLOG, "../home/kit/data/spx-weekly.json"), "utf8")).rows, last = {}; w.forEach(([d, c]) => { last[d.slice(0, 7)] = c; }); const all = S.spx(1928, 2026); let worst = 0; all.c.forEach((c, i) => { const k = `${1928 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`; worst = Math.max(worst, Math.abs(c / last[k] - 1)); }); row("largest rounding error in the stored closes (share of price)", worst, 0, 0.0015);
  [[2000, 2025], [1966, 1982], [1929, 1949]].forEach(([a, z]) => { const r = M.dca.run(P("dca", { from: a, to: z }), null, all); let sh = 0, n = 0, end; for (let y = a; y <= z; y++) for (let m = 1; m <= 12; m++) { end = last[`${y}-${String(m).padStart(2, "0")}`]; sh += 500 / end; n++; } row(`${a}-${z}: end value`, r.val[r.T - 1], sh * end, sh * end * 0.002);
    let pv = 0; const q = Math.pow(1 + r.rate, 1 / 12); for (let i = 0; i < n; i++) pv += 500 * Math.pow(q, n - 1 - i); row(`${a}-${z}: payments grown at ${(r.rate * 100).toFixed(2)}% a year reach the end value`, pv / r.val[r.T - 1], 1, 1e-6); }); }

console.log("\ngrowth: products of yearly returns");
{ const post = fs.readFileSync(path.join(BLOG, "posts/2026-01-04-kinds-sim-growth.md"), "utf8"), line = post.split("\n").find((l) => /"kind":"growth"/.test(l) && /Berkshire/.test(l)), s = JSON.parse(line);
  s.series.forEach((q) => { const g = growth.span(q.values, 1965, 1965, 2025); let m = 1; q.values.forEach((v) => { m *= 1 + v / 100; }); row(`${q.name}: 1965-2025, times the money (log)`, Math.log(g.m), Math.log(m), 1e-9); });
  row("Berkshire against the letter's own total of 6,099,294% (log)", Math.log(growth.span(s.series[0].values, 1965, 1965, 2025).m), Math.log(60993.94 + 1), 0.01); row("S&P 500 against the letter's own total of 46,061% (log)", Math.log(growth.span(s.series[1].values, 1965, 1965, 2025).m), Math.log(461.61), 0.02); }
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed"); process.exit(bad ? 1 : 0);
