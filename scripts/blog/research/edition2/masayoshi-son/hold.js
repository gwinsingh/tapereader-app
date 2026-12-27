// Buy SoftBank Group at any month-end since January 2000, hold to 25 December 2026; the same money in the S&P 500 with dividends. Usage: node hold.js <folder with the Yahoo files> [write]
// Closes adjusted for splits and dividends (Yahoo); yen per dollar: last close on or before the day; no costs, no tax. Own multiples only are written out.
const fs = require("fs"), path = require("path"), dir = process.argv[2];
function L(f) { const r = JSON.parse(fs.readFileSync(path.join(dir, f + "_max.json"))).chart.result[0], q = r.indicators.quote[0], a = r.indicators.adjclose && r.indicators.adjclose[0].adjclose, o = []; r.timestamp.forEach((t, i) => { if (q.close[i] != null) o.push({ d: new Date((t + r.meta.gmtoffset) * 1000).toISOString().slice(0, 10), c: q.close[i], a: a && a[i] != null ? a[i] : q.close[i] }); }); return o; }
const S = L("9984.T"), T = L("SP500TR"), F = L("JPYX"); let k = 0; S.forEach(z => { while (k + 1 < F.length && F[k + 1].d <= z.d) k++; z.f = F[k].c; z.u = z.a / z.f; });
let j = 0; S.forEach(z => { while (j + 1 < T.length && T[j + 1].d <= z.d) j++; z.t = T[j].c; });
const last = {}; S.forEach((z, i) => { last[z.d.slice(0, 7)] = i; }); const M = Object.keys(last).slice(0, -1), E = S[S.length - 1], ym = s => (+s.slice(0, 4) - 2000) * 12 + +s.slice(5, 7) - 1;
const out = { m0: 0, end: E.d, n: M.length, y: [], d: [], s: [], sy: [], wy: [], wd: [], ly: [], ld: [] };
M.forEach((m, i) => { if (ym(m) !== i) throw m; const b = S[last[m]]; let wy = 1, wd = 1, ly = -1, ld = -1; for (let q = last[m] + 1; q < S.length; q++) { const z = S[q]; wy = Math.min(wy, z.a / b.a); wd = Math.min(wd, z.u / b.u); if (z.a < b.a) ly = ym(z.d); if (z.u < b.u) ld = ym(z.d); }
  const r = x => +x.toPrecision(4); out.y.push(r(E.a / b.a)); out.d.push(r(E.u / b.u)); out.s.push(r(E.t / b.t)); out.sy.push(r(E.t * E.f / (b.t * b.f))); out.wy.push(Math.round(100 * (wy - 1))); out.wd.push(Math.round(100 * (wd - 1))); out.ly.push(ly); out.ld.push(ld); });
const beat = (a, b) => { let n = 0; for (let i = a; i <= b; i++) if (out.d[i] > out.s[i]) n++; return n + " of " + (b - a + 1); }, I = (y, m) => (y - 2000) * 12 + m - 1;
console.log("end", E, "months", M.length, "beat S&P in dollars", beat(0, M.length - 1), "| 2000", beat(0, 11), "| 2001-2012", beat(I(2001, 1), I(2012, 12)), "| 2013-2020", beat(I(2013, 1), I(2020, 12)), "| 2021-24", beat(I(2021, 1), I(2024, 12)), "| 2025-26", beat(I(2025, 1), M.length - 1));
console.log("lost half or more at some point, dollars:", out.wd.filter(x => x <= -50).length, "yen:", out.wy.filter(x => x <= -50).length, "| lost money to date, dollars:", out.d.filter(x => x < 1).length, "| fell a third or more $:", out.wd.filter(x => x <= -33).length);
["2000-02", "2002-10", "2003-10", "2005-12", "2008-10", "2013-12", "2020-03", "2021-02", "2025-10", "2026-05"].forEach(m => { const i = ym(m); console.log(m, "yen", out.y[i], "usd", out.d[i], "S&P", out.s[i], "worst$", out.wd[i], "worst¥", out.wy[i], "last below $", out.ld[i] / 12 + 2000); });
// the cover: closing price as a share of the high close of 18 Feb 2000 (dividends left out), month ends plus each month's extreme when it is the low or high of the era
const top = Math.max(...S.filter(z => z.d < "2001").map(z => z.c)), pts = []; const by = {}; S.forEach(z => (by[z.d.slice(0, 7)] = by[z.d.slice(0, 7)] || []).push(z));
const keep = { "2000-02": "max", "2002-11": "min", "2008-10": "min", "2020-03": "min", "2021-03": "max", "2026-06": "max", "2026-11": "min" };
for (const m in by) { const c = by[m].map(z => z.c); pts.push(+(100 * (keep[m] === "max" ? Math.max(...c) : keep[m] === "min" ? Math.min(...c) : c[c.length - 1]) / top).toPrecision(3)); }
console.log("top", top, "first back above", S.find(z => z.d > "2001" && z.c > top).d, "days below since then", S.filter(z => z.d > "2021-02-16" && z.c < top).length, "points", pts.length);
const under = S.filter(z => z.d > "2000-02-18"); console.log("sessions below the 2000 high", under.filter(z => z.c < top).length, "of", under.length);
if (process.argv[3]) { fs.writeFileSync(path.join(__dirname, "data", "hold.json"), JSON.stringify(out)); fs.writeFileSync(path.join(__dirname, "data", "cover.json"), JSON.stringify(pts)); }
