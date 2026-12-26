// The ladder against the lump sum, on every breakout of a liquid US share, 2016-2026.
//   node prep.js <archive> <dir>      first (builds <dir>/b*.bin)
//   node pyramid.js <dir> [--json out.json]
//
// Rules, fixed before the first run (26 Dec 2026):
//  Universe  US shares, no funds, delisted ones included. On the signal day: previous close >= $10, 20-day average dollar volume >= $20m.
//  Signal    the high passes the highest high of the last 252 sessions, and that old high is at least 60 sessions old (a new high out of a long range).
//  Entry     at the old high, or at the open if it opens above it. One position per share at a time.
//  R         2 x ATR(20) of the day before. First stop: entry - 1R.
//  Exit      the same for every plan: the stop trails 1.5R under the highest close and never goes down; filled at the stop, or at the open if it opens below.
//            Still open after 252 sessions: sold at the close.
//  Plans     (5 units = the full position)
//    all     5 units at the breakout
//    ladder  1 unit at the breakout, one more at +0.5R, +1R, +1.5R and +2R (his 1940 schedule: 100 shares at a time out of 500, each higher). Adds from the next session on.
//    probe   1 unit, never added to
//    down    1 unit at the breakout, one more at -0.25R, -0.5R, -0.75R (averaging down inside the same stop); a fifth never
//    double  1 unit at the breakout and no stop; at every further 1R down it buys as much as it already holds (his own example of ruin, 1940 book ch. IV), at most six times;
//            sold when the whole position is 0.5R of price above its average cost, or at the close of session 252
//    half    5 units at the breakout, half sold at +2R
//  Entry day a share bought at its open is stopped by any touch of the stop; one bought later only when it also closes under it (corrected in review, 26 Dec 2026: 84 trades).
//  Cost      0.1% of the value of every purchase and every sale. Prices raw from the archive, split-adjusted.
//  Results in R where one R = the full position (5 units) losing 1R of price, so "all" loses about 1 when stopped at once and the probe 0.2.
const fs = require("fs"), path = require("path");
const DIR = process.argv[2], ARCH = "D:/workspace/historical-data/alpaca", args = process.argv.slice(3), J = args.indexOf("--json") >= 0 ? args[args.indexOf("--json") + 1] : null;
const days = JSON.parse(fs.readFileSync(DIR + "/days.json")), N = days.length, COST = 0.001;
const opt = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? +args[i + 1] : d; };
const RATR = opt("ratr", 2), TRAIL = opt("trail", 1.5), STEP = opt("step", 0.5), RANGE = opt("range", 60);
const EXIT = args.indexOf("--exit") >= 0 ? args[args.indexOf("--exit") + 1] : "trail";
const YH = args.indexOf("--yahoo") >= 0 ? JSON.parse(fs.readFileSync(args[args.indexOf("--yahoo") + 1])) : {};
const MK = args.indexOf("--market") >= 0 ? market(args[args.indexOf("--market") + 1]) : null;
function market(f) { const r = JSON.parse(fs.readFileSync(f)).chart.result[0], q = r.indicators.quote[0].close, m = {}, w = []; let sum = 0; r.timestamp.forEach((t, i) => { if (q[i] == null) return; w.push(q[i]); sum += q[i]; if (w.length > 200) sum -= w[w.length - 201]; m[new Date(t * 1000).toISOString().slice(0, 10)] = w.length >= 200 ? q[i] > sum / 200 : null; }); return m; }
// Overnight "falls" that were a company being split in two or a share class being replaced, not a loss: left out by hand (checked one by one).
const CORP = new Set(["BHVN 2022-09-23", "AAN 2020-11-23", "IAC 2020-06-01", "FOX 2019-02-14", "FOXA 2019-02-15", "NVS 2019-03-14"]);
const trades = [], susp = [], falls = [];
let split = {};
// a jump that is an exact split ratio in a share with no split file: treated as a split, and counted
const RAT = [2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 40, 50, 1.5];
function factors(sym, o, c) { // f[i]: divide raw prices by f to get prices on today's share count
  const f = new Float64Array(N).fill(1), p = `${ARCH}/splits/${sym}.json`; let ev = [];
  if (fs.existsSync(p)) { try { ev = JSON.parse(fs.readFileSync(p)).filter((x) => x.new_rate && x.old_rate).map((x) => [x.ex_date, x.new_rate / x.old_rate]); } catch (e) {} }
  const near = (d, L) => L.some((x) => Math.abs(Date.parse(x) - Date.parse(d)) < 5 * 864e5), have = ev.map((e) => e[0]), yh = YH[sym];
  if (yh) yh.forEach(([d, r]) => { if (!near(d, ev.map((e) => e[0]))) ev.push([d, r]); });
  let last = -1; const known = ev.map((e) => e[0]);
  for (let i = 0; i < N; i++) { if (!c[i]) continue; if (last >= 0 && i - last < 30) { const r = c[last] / o[i]; if ((r > 1.45 || r < 0.6) && !near(days[i], known)) { const R = r > 1 ? r : 1 / r, k = RAT.find((x) => Math.abs(R / x - 1) < 0.035); if (k) { susp.push([sym, days[i], +r.toFixed(3), k]); if (yh === null && k >= 2 && Math.abs(R / k - 1) < 0.025) ev.push([days[i], r > 1 ? k : 1 / k]); } } } last = i; }
  for (const [d, r] of ev) for (let i = 0; i < N && days[i] < d; i++) f[i] *= r;
  return f;
}
const PICK = args.indexOf("--pick") >= 0 ? new Set(JSON.parse(fs.readFileSync(args[args.indexOf("--pick") + 1]))) : null, picked = [];
const batches = fs.readdirSync(DIR).filter((f) => /^b\d+\.bin$/.test(f)).sort();
for (const bf of batches) {
  const syms = JSON.parse(fs.readFileSync(DIR + "/" + bf.replace(".bin", ".json"))), buf = fs.readFileSync(DIR + "/" + bf), all = new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4);
  syms.forEach((sym, si) => {
    const at = (d, k) => all[(si * N + d) * 5 + k], O = new Float64Array(N), C = new Float64Array(N); for (let d = 0; d < N; d++) { O[d] = at(d, 0); C[d] = at(d, 3); }
    const f = factors(sym, O, C), ix = []; for (let d = 0; d < N; d++) if (C[d] > 0) ix.push(d);
    const n = ix.length; if (n < 300) return;
    const o = new Float64Array(n), h = new Float64Array(n), l = new Float64Array(n), c = new Float64Array(n), dv = new Float64Array(n), raw = new Float64Array(n);
    ix.forEach((d, i) => { o[i] = O[d] / f[d]; h[i] = at(d, 1) / f[d]; l[i] = at(d, 2) / f[d]; c[i] = C[d] / f[d]; dv[i] = C[d] * at(d, 4); raw[i] = C[d]; });
    let atr = 0, dvs = 0; const A = new Float64Array(n), DV = new Float64Array(n); const tr = (i) => i ? Math.max(h[i] - l[i], Math.abs(h[i] - c[i - 1]), Math.abs(l[i] - c[i - 1])) : h[i] - l[i];
    for (let i = 0; i < n; i++) { atr += tr(i); dvs += dv[i]; if (i >= 20) { atr -= tr(i - 20); dvs -= dv[i - 20]; } A[i] = atr / 20; DV[i] = dvs / 20; }
    let busy = 0;
    for (let i = 253; i < n; i++) {
      if (i <= busy) continue; if (raw[i - 1] < 10 || DV[i - 1] < 2e7) continue;
      if (ix[i] - ix[i - 252] > 260) continue; // a hole in the history: another company under the same letters
      let mh = 0, mi = 0; for (let k = i - 252; k < i; k++) if (h[k] >= mh) { mh = h[k]; mi = k; }
      if (h[i] <= mh || i - mi < RANGE) continue;
      const e = Math.max(o[i], mh * 1.0001), R = RATR * A[i - 1]; if (!(R > 0) || R / e < 0.005 || e / mh > 1.5) continue;
      const T = run(sym, i, e, R, { o, h, l, c, n, ix }); busy = T.xi; if (!CORP.has(sym + " " + T.d)) trades.push(T);
      if (PICK && PICK.has(sym + " " + T.d)) { const a = i - 45, z = Math.min(n - 1, T.xi + 6), g = (v) => Math.round((v - e) / R * 100); picked.push({ s: sym, d: T.d, x: T.x, i: 45, xi: T.xi - a, e: +raw[i].toFixed(2), Rp: +(100 * R / e).toFixed(1), u: T.units, all: +T.all.toFixed(2), lad: +T.ladder.toFixed(2), lv: g(mh), b: Array.from({ length: z - a + 1 }, (_, k) => [g(o[a + k]), g(h[a + k]), g(l[a + k]), g(c[a + k])]) }); }
    }
  });
  console.error(bf, trades.length);
}
function run(sym, i0, e, R, b) {
  const { o, h, l, c, n, ix } = b; let stop = e - R, hc = 0, x = null, xi, k, peak = 0, t2 = null, hi = e;
  const up = [e], dn = [e]; let open3 = null, pk = { all: 0, ladder: 0 }; const cl = [];
  const val = (L, p) => L.reduce((s, q) => s + (p - q), 0) / R / 5;
  for (k = i0; k < n; k++) {
    if (k > i0) {
      if (ix[k] - ix[k - 1] > 5) { x = c[k - 1]; k--; break; } // trading stopped (taken over, delisted): out at the last price
      if (o[k] < c[k - 1] * 0.6) falls.push([sym, days[ix[k]], +(o[k] / c[k - 1] - 1).toFixed(2)]);
      if (o[k] <= stop) { x = o[k]; break; }
      // order inside the day is unknown: the stop is assumed to come first
      if (l[k] <= stop) { x = stop; break; }
      while (dn.length < 4 && l[k] <= e - 0.25 * dn.length * R) dn.push(Math.min(o[k], e - 0.25 * dn.length * R));
      while (up.length < 5 && h[k] >= e + STEP * up.length * R) up.push(Math.max(o[k], e + STEP * up.length * R));
      if (t2 == null && h[k] >= e + 2 * R) t2 = Math.max(o[k], e + 2 * R);
    } else if (l[k] <= stop && (c[k] <= stop || o[k] >= e)) { x = stop; break; } // the entry day: bought at the open, any touch of the stop counts; bought later, only a close under it (order unknown, see entryday.js)
    hc = Math.max(hc, c[k]); hi = Math.max(hi, h[k]); cl.push((c[k] - e) / R);
    pk.all = Math.max(pk.all, (c[k] - e) / R); pk.ladder = Math.max(pk.ladder, val(up, c[k]));
    if (EXIT === "trail") stop = Math.max(stop, hc - TRAIL * R); else if (c[k] < sma(c, k, 50) && c[k] > stop) { x = c[k]; break; }
    if (k - i0 >= 252 || k === n - 1) { x = c[k]; break; }
  }
  xi = Math.min(k, n - 1);
  const cost = (L, q) => COST * (L.reduce((s, p) => s + p, 0) + q * x) / R / 5;
  const all = (x - e) / R - cost([e, e, e, e, e], 5), ladder = val(up, x) - cost(up, up.length), probe = (x - e) / R / 5 - cost([e], 1), down = val(dn, x) - cost(dn, dn.length);
  const half = t2 == null ? all : ((t2 - e) / R + (x - e) / R) / 2 - COST * (e + (t2 + x) / 2) / R;
  // doubling down without a stop, on its own clock
  let q = 1, paid = e, nd = 0, dx = null, big = 1; for (let j = i0 + 1; j < n; j++) { if (ix[j] - ix[j - 1] > 5) { dx = c[j - 1]; break; } while (nd < 6 && l[j] <= e - (nd + 1) * R) { const p = Math.min(o[j], e - (nd + 1) * R); if (p <= 0) break; paid += p * q; q *= 2; nd++; } const av = paid / q; if (h[j] >= av + 0.5 * R && !(nd && l[j] <= e - nd * R && c[j] < av + 0.5 * R)) { dx = Math.max(o[j], av + 0.5 * R); break; } if (j - i0 >= 252 || j === n - 1) { dx = c[j]; break; } } if (dx == null) dx = c[n - 1];
  const dbl = (q * dx - paid - COST * (q * dx + paid)) / R / 5;
  // the time rule: out at the close of the third session if that close shows no profit
  const time = cl.length > 3 || (cl.length === 3 && xi > i0 + 2) ? (cl[2] <= 0 ? cl[2] - 2 * COST * e / R : all) : all;
  return { sym, d: days[ix[i0]], x: days[ix[xi]], xi, n: xi - i0, e: +e.toFixed(3), R: +(R / e).toFixed(4), units: up.length, dn: dn.length, all, ladder, probe, down, half, time, dbl, dq: q, c2: cl.length > 1 && xi > i0 + 1 ? cl[1] : null, c2x: cl.length > 1 && xi > i0 + 1 ? cl[1] - 2 * COST * e / R : null, pkAll: pk.all, pkL: pk.ladder, x2: t2 != null };
}
function sma(c, k, m) { let s = 0; for (let j = k - m + 1; j <= k; j++) s += c[j]; return s / m; }
const S = (key, T = trades) => { const v = T.map((t) => t[key]), w = v.filter((x) => x > 0), L = v.filter((x) => x <= 0), sum = (a) => a.reduce((s, x) => s + x, 0); const m = sum(v) / v.length, sd = Math.sqrt(sum(v.map((x) => (x - m) ** 2)) / v.length); const srt = [...v].sort((a, b) => a - b);
  return { n: v.length, win: +(100 * w.length / v.length).toFixed(1), mean: +m.toFixed(4), se: +(sd / Math.sqrt(v.length)).toFixed(4), pf: +(sum(w) / -sum(L)).toFixed(3), avgW: +(sum(w) / w.length).toFixed(3), avgL: +(sum(L) / L.length).toFixed(3), med: +srt[srt.length >> 1].toFixed(3), p1: +srt[Math.floor(srt.length * 0.01)].toFixed(2), worst: +srt[0].toFixed(2), best: +srt[srt.length - 1].toFixed(1) }; };
const out = { rules: { RATR, TRAIL, STEP, RANGE, COST }, period: [trades.reduce((m, t) => t.d < m ? t.d : m, "9"), trades.reduce((m, t) => t.x > m ? t.x : m, "0")], shares: new Set(trades.map((t) => t.sym)).size, suspSplits: susp.length };
for (const k of ["all", "ladder", "probe", "down", "half", "time", "dbl"]) out[k] = S(k);
out.units = [1, 2, 3, 4, 5].map((u) => { const T = trades.filter((t) => t.units === u); return T.length ? { u, n: T.length, share: +(100 * T.length / trades.length).toFixed(1), all: S("all", T).mean, ladder: S("ladder", T).mean, winL: S("ladder", T).win, winA: S("all", T).win } : { u, n: 0 }; });
out.seMonth = {}; for (const k of ["all", "ladder", "half", "time", "down"]) { const m = {}, a = out[k].mean; trades.forEach((t) => { const y = t.d.slice(0, 7); m[y] = (m[y] || 0) + t[k] - a; }); out.seMonth[k] = +(Math.sqrt(Object.values(m).reduce((s, x) => s + x * x, 0)) / trades.length).toFixed(4); } // breakouts come in clusters: errors by month of entry
const own = trades.filter((t) => t.pkL >= 1); out.ownLadder1R = { n: own.length, loss: +(100 * own.filter((t) => t.ladder <= 0).length / own.length).toFixed(1) };
const g = trades.filter((t) => t.pkAll >= 1); out.gave = { reached1R: g.length, endAllLoss: +(100 * g.filter((t) => t.all <= 0).length / g.length).toFixed(1), endLadderLoss: +(100 * g.filter((t) => t.ladder <= 0).length / g.length).toFixed(1) };
out.second = { up: S("all", trades.filter((t) => t.c2 != null && t.c2 > 0)), notUp: S("all", trades.filter((t) => t.c2 != null && t.c2 <= 0)) };
// from the close of the second session on: selling there against holding by the rule
const f2 = (T) => ({ n: T.length, sellNow: S("c2x", T).mean, holdOn: S("all", T).mean }); out.forward = { up: f2(trades.filter((t) => t.c2 != null && t.c2 > 0)), notUp: f2(trades.filter((t) => t.c2 != null && t.c2 <= 0)) };
if (MK) { const T = trades.map((t) => [t, MK[days[days.indexOf(t.d) - 1]]]); out.market = { above: { all: S("all", T.filter((x) => x[1]).map((x) => x[0])), ladder: S("ladder", T.filter((x) => x[1]).map((x) => x[0])) }, below: { all: S("all", T.filter((x) => x[1] === false).map((x) => x[0])), ladder: S("ladder", T.filter((x) => x[1] === false).map((x) => x[0])) } }; }
{ // paired: half a lump sum (same average loss as the ladder) against the ladder, errors clustered by month of entry
  const k = out.ladder.avgL / out.all.avgL, m = {}; trades.forEach((t) => { const y = t.d.slice(0, 7); (m[y] = m[y] || []).push(k * t.all - t.ladder); }); const tot = trades.reduce((s, t) => s + k * t.all - t.ladder, 0) / trades.length; const v = Object.values(m).map((a) => a.reduce((s, x) => s + x - tot, 0)); out.paired = { scale: +k.toFixed(3), lumpScaled: +(k * out.all.mean).toFixed(4), ladder: out.ladder.mean, diff: +tot.toFixed(4), se: +(Math.sqrt(v.reduce((s, x) => s + x * x, 0)) / trades.length).toFixed(4) }; out.doubles = { max: Math.max(...trades.map((t) => t.dq)), six: trades.filter((t) => t.dq === 64).length }; }
const yr = {}; trades.forEach((t) => { const y = t.d.slice(0, 4); (yr[y] = yr[y] || []).push(t); }); out.years = Object.keys(yr).sort().map((y) => [y, yr[y].length, S("all", yr[y]).mean, S("ladder", yr[y]).mean, S("half", yr[y]).mean, S("time", yr[y]).mean]);
const bySum = [...trades].sort((a, b) => b.all - a.all); out.top5pct = { all: +(bySum.slice(0, Math.round(trades.length * 0.05)).reduce((s, t) => s + t.all, 0) / trades.reduce((s, t) => s + t.all, 0)).toFixed(2) };
out.hold = +(trades.reduce((s, t) => s + t.n, 0) / trades.length).toFixed(1);
console.log(JSON.stringify(out, null, 1).replace(/\n\s{3,}/g, " "));
console.log("largest:", bySum.slice(0, 12).map((t) => `${t.sym} ${t.d} ${t.x} ${t.all.toFixed(1)}/${t.ladder.toFixed(1)}`).join("; "));
console.log("worst:", bySum.slice(-8).map((t) => `${t.sym} ${t.d} ${t.x} ${t.all.toFixed(1)}/${t.ladder.toFixed(1)}`).join("; "));
if (PICK) fs.writeFileSync(args[args.indexOf("--pick") + 2], JSON.stringify(picked));
if (J) fs.writeFileSync(J, JSON.stringify({ out, trades: trades.map((t) => [t.sym, t.d, t.x, +t.all.toFixed(3), +t.ladder.toFixed(3), +t.down.toFixed(3), +t.half.toFixed(3), t.units, t.e, t.R, +t.dbl.toFixed(3)]) }));
if (args.indexOf("--susp") >= 0) fs.writeFileSync(args[args.indexOf("--susp") + 1], JSON.stringify(susp));
console.log("overnight falls of more than 40% while held:", falls.map((x) => x.join(" ")).join("; "));
