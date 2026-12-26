// Step 4: (a) how many stocks pass the template each day, (b) what passers did next, (c) every breakout from a base, contracting or not, with controls.
const fs = require("fs"), L = require("./lib.js"), { days, I } = L, ND = days.length;
const RS = days.map(() => []), store = [];
let t0 = Date.now(); const gone = I.filter(([s, , n], k) => { const q = L.load(k); return q.d[n - 1] < ND - 6; }).length; console.log("companies", I.length, "of which no longer traded at the end", gone);
for (let k = 0; k < I.length; k++) { const q = L.load(k), f = L.feats(q); store.push([f.F, f.rs]); for (let i = 252; i < q.n; i++) if (f.F[i] & 256 && isFinite(f.rs[i])) RS[q.d[i]].push(f.rs[i]); }
RS.forEach((a, i) => (RS[i] = Float32Array.from(a).sort())); console.log("pass 1", (Date.now() - t0) / 1000);
const rank = (day, v) => { const a = RS[day]; let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < v) lo = m + 1; else hi = m; } return (100 * lo) / a.length; };
const cnt = days.map(() => new Float64Array(10)); // universe, cond1..7, rs, all
const H = [21, 63, 126], fw = {}; // forward returns by month-end
const monthEnd = days.map((d, i) => i + 1 < ND && d.slice(0, 7) !== days[i + 1].slice(0, 7));
const T = [], TB = [], C = [], W = []; // W: month-end samples: day, passes, above a rising 200-day line, change in 126 sessions, best and worst point on the way
let seed = 7; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
for (let k = 0; k < I.length; k++) { const q = L.load(k), [F, rs] = store[k], { n, d, o, h, l, c, v } = q, v50 = L.sma(v, 50), pass = new Uint8Array(n);
  for (let i = 252; i < n; i++) { if (!(F[i] & 256)) continue; const r = rank(d[i], rs[i]), a = cnt[d[i]]; a[0]++; for (let b = 0; b < 7; b++) if (F[i] & (1 << b)) a[b + 1]++; if (r >= 70) a[8]++; const ok = (F[i] & 127) === 127 && r >= 70; if (ok) { a[9]++; pass[i] = 1; }
    if (monthEnd[d[i]]) { const m = (fw[d[i]] = fw[d[i]] || { p: [[], [], []], r: [[], [], []], hi: [[], [], []] }); H.forEach((x, j) => { if (d[i] + x >= ND) return; let e = i; while (e + 1 < n && d[e + 1] <= d[i] + x) e++; const ret = c[e] / c[i] - 1; m[ok ? "p" : "r"][j].push(ret); if (!ok && r >= 70) m.hi[j].push(ret); });
      if (d[i] + 126 < ND) { let e = i, top = 0, low = 0; while (e + 1 < n && d[e + 1] <= d[i] + 126) { e++; top = Math.max(top, h[e] / c[i] - 1); low = Math.min(low, l[e] / c[i] - 1); } W.push([d[i], ok ? 1 : 0, (F[i] & 5) === 5 ? 1 : 0, +(c[e] / c[i] - 1).toFixed(3), +top.toFixed(3), +low.toFixed(3)]); } } }
  for (let i = 253; i < n; i++) { const e = i - 1; if (!(F[e] & 256) || d[i] - d[e] > 3) continue;
    if (rnd() < (pass[e] ? 0.02 : 0.004)) { const p = o[i] * 1.001, r = L.bracket(q, i, p, p * 0.95, p * 1.1, 120); C.push([pass[e], d[i], r[0], r[1], r[2]]); }
    if (!pass[e]) continue; const b = L.base(q, e); if (!b || h[i] <= b.pivot || c[e] > b.pivot) continue; if (o[i] > b.pivot * 1.05) { TB.push(d[i]); continue; }
    const p = Math.max(o[i], b.pivot) * 1.001, r = L.bracket(q, i, p, p * 0.95, p * 1.1, 120), v5 = v50[e];
    T.push({ k, i, d: d[i], p: +p.toFixed(4), n: b.n, dep: +b.dep.toFixed(4), ratio: +b.ratio.toFixed(3), deep: +b.deepest.toFixed(4), len: b.len, dry: +(b.v10 / v5).toFixed(3), low: +b.low.toFixed(4), bv: +(v[i] / v5).toFixed(2), cl: +(c[i] / p - 1).toFixed(4), gapped: o[i] > b.pivot ? 1 : 0, rs: +rank(d[e], rs[e]).toFixed(0), R: +r[0].toFixed(3), hold: r[1], why: r[2] }); } }
fs.writeFileSync(L.D + "/trades.json", JSON.stringify(T)); fs.writeFileSync(L.D + "/winners.json", JSON.stringify(W)); fs.writeFileSync(L.D + "/controls.json", JSON.stringify(C)); fs.writeFileSync(L.D + "/breadth.json", JSON.stringify({ days, cnt: cnt.map((a) => Array.from(a)) }));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1]; const out = {}; for (const m in fw) { out[days[m]] = ["p", "r", "hi"].map((g) => fw[m][g].map((a) => (a.length ? [a.length, mean(a), med(a)] : null))); } fs.writeFileSync(L.D + "/forward.json", JSON.stringify(out));
console.log("breakouts", T.length, "skipped as chased", TB.length, "controls", C.length, (Date.now() - t0) / 1000 + "s");
