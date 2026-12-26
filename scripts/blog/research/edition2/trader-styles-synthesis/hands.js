// Ten ways of handling the same 9,566 breakouts: seven after the printed rules of traders in this series, three without a name.
//   node hands.js <dir with d1/, yh.json, gspc.json, base.json> [--ratr 2] [--exit ma50|trail] [--from Y-M-D] [--to Y-M-D] [--cost 0.001] [--json out.json]
// The sample, the entry and the split factors are those of ../jesse-livermore/pyramid.js (base run): new one-year high after at least 60 sessions without one,
// share >= $10, >= $20m a day, 4 Jan 2017 to 24 Dec 2026, delisted shares included. Nothing is chosen here.
//
// RULES, written before the first run (26 Dec 2026). Every plan may own at most one full position. 1R = the full position losing 2 x ATR(20) of price.
// Cost 0.1% of every purchase and sale. A stop is filled at its price, or at the open if the share opens beyond it. In one daily bar the stop counts first, then sales, then adds.
// "50" = the first close under the average of 50 days. Everything still open after 252 sessions is sold. A share that stops trading is sold at its last price.
// These are stand-ins for printed rules, applied by a computer to every case. They are not the traders' trades. Market filters, selection and changes of size are left out for all.
//  plain       all at once; stop -1R; out at 50                                                       (the yardstick)
//  livermore   a fifth at the breakout, a fifth more at +0.5, +1, +1.5, +2R; stop -1R for all; out at 50
//  oneil       half, 32.5% at +0.3R, 17.5% at +0.6R (his $10,000 / 6,500 / 3,500); stop -1R; all sold at +2.5R (20% against 8%);
//              if +2.5R comes within 15 sessions: held to session 40, then sold
//  minervini   all at once; stop -1R; half sold at +2R; from +3R on the stop is the entry price; rest out at 50
//  jones       half; the other half at +1R and then the stop for all is the entry price; out at the close of session 5 if not ahead; three quarters sold at +5R; rest out at 50
//  raschke     all at once; stop -1R; out at the close of session 3 if not ahead; half sold at +1R; all out after 10 sessions
//  cohen       all at once; half sold at -0.5R, a quarter at -0.75R, the last quarter at -1R; all out after 20 sessions
//  soros       half; the other half at +1R; no stop at a price; out at 50
//  hedged      (no name) all at once, and the same dollars of the S&P 500 sold short (cost of that side 0.01%); no stop; closed after 10 sessions
//  quick       (no name) all at once; all sold at +0.5R; no stop; otherwise kept up to 252 sessions
// Review, 26 Dec 2026: Thorp, Spitznagel and Bruton have no row. They dealt in hedged pairs, insurance for a whole portfolio and sold index options; buying one share at a
// breakout is none of these. Two of the shapes first run under their names stay as nameless plans; the plan with a model-priced put is gone.
const fs = require("fs"), path = require("path"), DIR = process.argv[2], A = process.argv.slice(3), opt = (n, d) => { const i = A.indexOf("--" + n); return i >= 0 ? A[i + 1] : d; };
const RATR = +opt("ratr", 2), EXIT = opt("exit", "ma50"), FROM = opt("from", "0"), TO = opt("to", "9"), COST = +opt("cost", 0.001), J = opt("json", null), PICK = opt("pick", null) ? new Set(opt("pick").split(",").map((x) => x.replace("_", " "))) : null;
const ARCH = "D:/workspace/historical-data/alpaca", days = JSON.parse(fs.readFileSync(DIR + "/d1/days.json")), N = days.length, YH = JSON.parse(fs.readFileSync(DIR + "/yh.json"));
const base = JSON.parse(fs.readFileSync(DIR + "/base.json")).trades, want = new Map(); base.forEach((t) => { if (t[1] < FROM || t[1] > TO) return; if (!want.has(t[0])) want.set(t[0], []); want.get(t[0]).push(t); });
// Found by listing every overnight jump of more than 40% up or 30% down while a plan held (JUMPS=1) and checking it against the raw price and volume:
// one split belonging to a later owner of the letters (GOLD), one missed 1-for-5 reverse split (VER), three spin-offs or mergers with a spin-off (sold at the last price before).
const DROP = { GOLD: "2022-06-07" }, ADD = { VER: ["2020-12-18", 0.2] }, CUT = { RNA: "2026-03-02", LBTYK: "2024-11-13", SEM: "2024-11-26" };
const gs = {}; { const r = JSON.parse(fs.readFileSync(DIR + "/gspc.json")).chart.result[0], q = r.indicators.quote[0]; r.timestamp.forEach((t, i) => { if (q.close[i]) gs[new Date(t * 1000).toISOString().slice(0, 10)] = [q.open[i], q.close[i]]; }); }
const G = []; days.forEach((d, i) => { G[i] = gs[d] || (i ? [G[i - 1][1], G[i - 1][1]] : null); });
const RAT = [2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 1.5];
function factors(sym, o, c, asBase) { const f = new Float64Array(N).fill(1), p = `${ARCH}/splits/${sym}.json`; let ev = []; // the same as in pyramid.js
  if (fs.existsSync(p)) { try { ev = JSON.parse(fs.readFileSync(p)).filter((x) => x.new_rate && x.old_rate).map((x) => [x.ex_date, x.new_rate / x.old_rate]); } catch (e) {} }
  const near = (d, L) => L.some((x) => Math.abs(Date.parse(x) - Date.parse(d)) < 5 * 864e5), yh = YH[sym]; if (yh) yh.forEach(([d, r]) => { if (!near(d, ev.map((e) => e[0]))) ev.push([d, r]); });
  let last = -1; const known = ev.map((e) => e[0]);
  for (let i = 0; i < N; i++) { if (!c[i]) continue; if (last >= 0 && i - last < 30) { const r = c[last] / o[i]; if ((r > 1.45 || r < 0.6) && !near(days[i], known)) { const R = r > 1 ? r : 1 / r, k = RAT.find((x) => Math.abs(R / x - 1) < 0.035); if (k && yh === null && k >= 2 && Math.abs(R / k - 1) < 0.025) ev.push([days[i], r > 1 ? k : 1 / k]); } } last = i; }
  if (!asBase && DROP[sym]) ev = ev.filter((x) => Math.abs(Date.parse(x[0]) - Date.parse(DROP[sym])) > 10 * 864e5); if (!asBase && ADD[sym]) ev.push(ADD[sym]);
  for (const [d, r] of ev) for (let i = 0; i < N && days[i] < d; i++) f[i] *= r; return f; }
const PLANS = { plain: { b: [1], stop: 1 },
  livermore: { b: [0.2, 0.2, 0.2, 0.2, 0.2], at: [0, 0.5, 1, 1.5, 2], stop: 1 },
  oneil: { b: [0.5, 0.325, 0.175], at: [0, 0.3, 0.6], stop: 1, sell: [[2.5, 1]], fast: 15, hold: 40 },
  minervini: { b: [1], stop: 1, sell: [[2, 0.5]], even: 3 },
  jones: { b: [0.5, 0.5], at: [0, 1], stop: 1, evenAdd: true, prove: 5, sell: [[5, 0.75]] },
  raschke: { b: [1], stop: 1, prove: 3, sell: [[1, 0.5]], time: 10 },
  cohen: { b: [1], cut: [[0.5, 0.5], [0.75, 0.25], [1, 0.25]], time: 20 },
  soros: { b: [0.5, 0.5], at: [0, 1] },
  hedged: { b: [1], time: 10, hedge: true },
  quick: { b: [1], sell: [[0.5, 1]], time: 252 } };
if (A.includes("--variants")) { PLANS["cohen, 50-day exit"] = { b: [1], cut: [[0.5, 0.5], [0.75, 0.25], [1, 0.25]] }; PLANS["plain, 20 sessions"] = { b: [1], stop: 1, time: 20 }; PLANS["plain, 10 sessions"] = { b: [1], stop: 1, time: 10 }; PLANS["raschke, no loser overnight"] = { b: [1], stop: 1, prove: 1, sell: [[1, 0.5]], time: 10 }; PLANS["raschke, rest to 50"] = { b: [1], stop: 1, prove: 3, sell: [[1, 0.5]] }; PLANS["jones, no time stop"] = { b: [0.5, 0.5], at: [0, 1], stop: 1, evenAdd: true, sell: [[5, 0.75]] }; PLANS["hedged, no hedge"] = { b: [1], time: 10 }; PLANS["soros, all at once"] = { b: [1] }; PLANS["oneil, no 8-week rule"] = { b: [0.5, 0.325, 0.175], at: [0, 0.3, 0.6], stop: 1, sell: [[2.5, 1]] }; PLANS["quick, 60 sessions"] = { b: [1], sell: [[0.5, 1]], time: 60 }; }
const names = Object.keys(PLANS), T = [], drawn = {};
for (const bf of fs.readdirSync(DIR + "/d1").filter((f) => /^b\d+\.bin$/.test(f)).sort()) {
  const syms = JSON.parse(fs.readFileSync(DIR + "/d1/" + bf.replace(".bin", ".json"))), buf = fs.readFileSync(DIR + "/d1/" + bf), all = new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4);
  syms.forEach((sym, si) => { const W = want.get(sym); if (!W) return; const at = (d, k) => all[(si * N + d) * 5 + k], O = new Float64Array(N), C = new Float64Array(N); for (let d = 0; d < N; d++) { O[d] = at(d, 0); C[d] = at(d, 3); }
    const f = factors(sym, O, C), fb = DROP[sym] || ADD[sym] ? factors(sym, O, C, true) : null, ix = []; for (let d = 0; d < N; d++) if (C[d] > 0) ix.push(d); const n = ix.length, o = [], h = [], l = [], c = [], raw = []; ix.forEach((d, i) => { o[i] = O[d] / f[d]; h[i] = at(d, 1) / f[d]; l[i] = at(d, 2) / f[d]; c[i] = C[d] / f[d]; raw[i] = C[d]; });
    W.forEach((t) => { const i0 = ix.indexOf(days.indexOf(t[1])), D0 = ix[i0], e = t[8] * (fb ? fb[D0] / f[D0] : 1), R = t[9] * e * RATR / 2, r = { s: sym, d: t[1], Rp: R / e }; if (Math.abs(e / Math.max(o[i0], 1e-9) - 1) > 0.6) console.error("check", sym, t[1], e, o[i0]);
      names.forEach((p) => { r[p] = walk(PLANS[p], i0, e, R, { o, h, l, c, n, ix, sym, raw, rec: PICK && PICK.has(sym + " " + t[1]) }); }); T.push(r);
      if (PICK && PICK.has(sym + " " + t[1])) { const z = Math.min(n - 1, i0 + 70); drawn[sym + " " + t[1]] = { e, raw: raw[i0], R, i0: 30, dates: ix.slice(i0 - 30, z + 1).map((d) => days[d]), b: Array.from({ length: z - i0 + 31 }, (_, k) => [o, h, l, c].map((a) => +((a[i0 - 30 + k] - e) / R).toFixed(3))), h: Object.fromEntries(names.map((p) => [p, r[p]])) }; }
    }); }); console.error(bf, T.length); }
function walk(P, i0, e, R, b) { // returns result in R, sessions, exposure, index over the same exposure, the size on each evening
  const { o, h, l, c, n, ix } = b, U = (x) => (x - e) / R; let q = 0, pnl = 0, cost = 0, k, stop = P.stop ? -P.stop : -Infinity, nb = 0, ns = 0, nc = 0, orig = 0, idx = 0, expo = 0, own = 0, peak = -9, hc = -9, low = 0, holdTo = null; const size = [], ev = [], mt = [];
  const buy = (u, w) => { q += w; orig += w; pnl -= w * u; cost += COST * w * (e + u * R) / R; ev.push([k - i0, +w.toFixed(3), +u.toFixed(2)]); }, sell = (u, w) => { w = Math.min(w, q); q -= w; if (q < 1e-9) q = 0; pnl += w * u; cost += COST * w * (e + u * R) / R; ev.push([k - i0, -w.toFixed(3), +u.toFixed(2)]); };
  k = i0; buy(0, P.b[0]); nb = 1; const g0 = G[ix[i0] - 1][1], e0 = e; let lastK = i0;
  for (k = i0; k < n && q > 0; k++) {
    if (k > i0 && process.env.JUMPS) { const x = o[k] / c[k - 1]; if (x > 1.4 || x < 0.7) (global.JP = global.JP || new Set()).add([b.sym, days[ix[k]], x.toFixed(3), b.raw[k - 1], (b.raw[k] / b.raw[k - 1]).toFixed(2)].join(" ")); } const uo = U(o[k]), uh = U(h[k]), ul = U(l[k]), uc = U(c[k]), first = k === i0; lastK = k;
    if (!first && (ix[k] - ix[k - 1] > 5 || CUT[b.sym] === days[ix[k]])) { k--; lastK = k; sell(U(c[k]), q); break; }
    const hit = first ? ul <= stop && (uc <= stop || uo >= 0) : ul <= stop; // the entry day as in pyramid.js
    if (hit) { sell(!first && uo <= stop ? uo : stop, q); }
    if (q && P.cut) while (nc < P.cut.length && (first ? ul <= -P.cut[nc][0] && (uc <= -P.cut[nc][0] || uo >= 0) : ul <= -P.cut[nc][0])) { const x = -P.cut[nc][0]; sell(!first ? Math.min(uo, x) : x, P.cut[nc][1]); nc++; }
    if (q && !first && P.sell) while (ns < P.sell.length && uh >= P.sell[ns][0]) { if (P.fast && k - i0 <= P.fast) { holdTo = i0 + P.hold; ns++; break; } sell(Math.max(uo, P.sell[ns][0]), P.sell[ns][1] * q); ns++; }
    if (q && !first && P.at && nc === 0) while (nb < P.b.length && uh >= P.at[nb]) { const u = Math.max(uo, P.at[nb]); buy(u, P.b[nb]); nb++; if (P.evenAdd) stop = Math.max(stop, 0); }
    if (P.even && uh >= P.even && !first) stop = Math.max(stop, 0);
    low = Math.min(low, pnl + q * uc);
    if (q) { const s = k - i0; if (P.prove && s === P.prove && uc <= 0) sell(uc, q); else if (holdTo != null) { if (k >= holdTo) sell(uc, q); } else if (P.time ? s >= P.time : (EXIT === "ma50" ? under(c, k) : false)) sell(uc, q); else if (s >= 252 || k === n - 1) sell(uc, q); }
    if (!P.time && EXIT === "trail" && q) { hc = Math.max(hc, uc); stop = Math.max(stop, P.stop ? hc - 1.5 : -Infinity); if (!P.stop && uc < hc - 1.5) sell(uc, q); }
    if (b.rec) { let x = pnl - cost + q * uc, g1 = G[ix[k]][1], g0 = G[ix[i0]][0]; if (P.hedge) x -= (g1 / g0 - 1) * e / R + 0.0002 * e / R; mt.push(Math.round(x * 100)); }
    size.push(+q.toFixed(3)); const w = q; if (w) { expo += w; if (k + 1 < n && ix[k + 1] - ix[k] <= 5) idx += w * (G[ix[k + 1]][1] / G[ix[k]][1] - 1) * c[k] / R; }
  }
  let res = pnl - cost, extra = null; const x1 = ix[lastK];
  if (P.hedge) { const g = -(G[x1][1] / G[ix[i0]][0] - 1) * e / R; res += g - 2 * 0.0001 * e / R; cost += 2 * 0.0001 * e / R; extra = +g.toFixed(3); } // the index sold at that day's open
  return { r: res, n: lastK - i0, ex: expo, ix: idx, lo: low, size, ev, mt, extra, full: orig, c: cost }; }
function under(c, k) { let s = 0; for (let j = k - 49; j <= k; j++) s += c[j]; return c[k] < s / 50; }
// ---- results
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, mo = [...new Set(T.map((t) => t.d.slice(0, 7)))].sort(), mi = new Map(mo.map((m, i) => [m, i])), cnt = new Float64Array(mo.length); T.forEach((t) => cnt[mi.get(t.d.slice(0, 7))]++);
const boots = Array.from({ length: 2000 }, () => { const a = new Uint16Array(mo.length); for (let i = 0; i < mo.length; i++) a[i] = Math.floor(rnd() * mo.length); return a; });
function range(f) { const s = new Float64Array(mo.length); T.forEach((t) => (s[mi.get(t.d.slice(0, 7))] += f(t))); const v = boots.map((a) => { let x = 0, y = 0; for (const i of a) { x += s[i]; y += cnt[i]; } return x / y; }).sort((a, b) => a - b); return [+v[49].toFixed(3), +v[1950].toFixed(3)]; }
const wk = (d) => Math.floor((Date.parse(d) / 864e5 + 3) / 7), out = {};
for (const p of names) { const v = T.map((t) => t[p].r), s = [...v].sort((a, b) => a - b), n = v.length, m = v.reduce((a, b) => a + b, 0) / n, w = v.filter((x) => x > 0), L = v.filter((x) => x <= 0), sum = (a) => a.reduce((x, y) => x + y, 0), sd = Math.sqrt(sum(v.map((x) => (x - m) ** 2)) / n), k5 = Math.round(n * 0.05);
  const W = new Map(); T.forEach((t) => { const y = wk(t.d); if (!W.has(y)) W.set(y, []); W.get(y).push(t[p].r); }); let eq = 0, pk = 0, dd = 0, d0 = 0; [...W.keys()].sort((a, b) => a - b).forEach((y) => { const a = W.get(y); eq += sum(a) / a.length; if (eq > pk) pk = eq; dd = Math.max(dd, pk - eq); });
  let run = 0, mx = 0; [...T].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0).forEach((t) => { run = t[p].r <= 0 ? run + 1 : 0; mx = Math.max(mx, run); });
  const got = T.filter((t) => t[p].size.length && Math.max(...[0]) === 0);
  out[p] = { n, mean: +m.toFixed(4), range: range((t) => t[p].r), vsPlain: p === "plain" ? null : +(m - out.plain.mean).toFixed(4), vsRange: p === "plain" ? null : range((t) => t[p].r - t.plain.r), win: +(100 * w.length / n).toFixed(1), avgW: +(sum(w) / w.length).toFixed(2), avgL: +(sum(L) / L.length).toFixed(2), sd: +sd.toFixed(3), perSwing: +(m / sd).toFixed(4), med: +s[n >> 1].toFixed(2), p1: +s[Math.floor(n * 0.01)].toFixed(2), worst: +s[0].toFixed(1), best: +s[n - 1].toFixed(1), over: +(100 * v.filter((x) => x < -1.15).length / n).toFixed(1), top5: +(sum(s.slice(-k5)) / n).toFixed(3), without5: +(sum(s.slice(0, n - k5)) / (n - k5)).toFixed(3), days: +(sum(T.map((t) => t[p].n)) / n).toFixed(1), expo: +(sum(T.map((t) => t[p].ex)) / n).toFixed(1), index: +(sum(T.map((t) => t[p].ix)) / n).toFixed(3), overIndex: +(m - sum(T.map((t) => t[p].ix)) / n).toFixed(3), overIndexRange: range((t) => t[p].r - t[p].ix), gross: +(m + sum(T.map((t) => t[p].c)) / n).toFixed(3), overIndexGross: +(m + sum(T.map((t) => t[p].c - t[p].ix)) / n).toFixed(3), overIndexGrossRange: range((t) => t[p].r + t[p].c - t[p].ix), total: +eq.toFixed(1), stretch: +dd.toFixed(1), losers: mx, avgFull: +(sum(T.map((t) => t[p].full)) / n).toFixed(2) }; }
console.log(`${T.length} trades, R = ${RATR} ATR, exit ${EXIT}, cost ${COST}, median R ${(100 * T.map((t) => t.Rp).sort((a, b) => a - b)[T.length >> 1]).toFixed(1)}% of price, ${T.reduce((m, t) => t.d < m ? t.d : m, "9")} to ${T.reduce((m, t) => t.d > m ? t.d : m, "0")}`);
const cols = ["mean", "range", "vsPlain", "vsRange", "win", "avgW", "avgL", "sd", "perSwing", "p1", "worst", "best", "over", "without5", "days", "expo", "index", "overIndex", "overIndexRange", "gross", "overIndexGross", "overIndexGrossRange", "total", "stretch", "losers", "avgFull"]; console.log(["plan"].concat(cols).join("\t")); names.forEach((p) => console.log([p].concat(cols.map((c) => Array.isArray(out[p][c]) ? out[p][c].join("..") : out[p][c])).join("\t")));
{ const ks = names.filter((p) => p in { plain: 1, livermore: 1, oneil: 1, minervini: 1, jones: 1, raschke: 1, cohen: 1, soros: 1, hedged: 1, quick: 1 }); let spread = 0, best = {}, both = 0, some = 0; T.forEach((t) => { const r = ks.map((p) => t[p].r); const mx = Math.max(...r); best[ks[r.indexOf(mx)]] = (best[ks[r.indexOf(mx)]] || 0) + 1; spread += mx - Math.min(...r); const g = r.filter((x) => x > 0).length; if (g > 0 && g < 10) some++; }); console.log("same trade, gap best to worst", (spread / T.length).toFixed(2) + "R; ten disagree about win or loss in", (100 * some / T.length).toFixed(1) + "%; best plan of the trade", JSON.stringify(best)); }
const years = [...new Set(T.map((t) => t.d.slice(0, 4)))].sort(); console.log("year\tn\t" + names.join("\t")); years.forEach((y) => { const a = T.filter((t) => t.d.startsWith(y)); console.log(y + "\t" + a.length + "\t" + names.map((p) => (a.reduce((s, t) => s + t[p].r, 0) / a.length).toFixed(3)).join("\t")); });
if (J) fs.writeFileSync(J, JSON.stringify({ out, drawn, trades: T.map((t) => [t.s, t.d].concat(names.map((p) => +t[p].r.toFixed(2)))) }));
if (global.JP) console.log([...global.JP].sort().join("\n"));
