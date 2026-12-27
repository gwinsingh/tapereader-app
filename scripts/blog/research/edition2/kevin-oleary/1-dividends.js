// The dividend rule on 99 years of US shares. Data: Kenneth French library, "Portfolios formed on D/P" with and without dividends, CRSP 202610 (raw files not kept here).
// node 1-dividends.js <folder with the three unzipped CSV files>
const fs = require("fs"), path = require("path"), D = process.argv[2];
function blocks(f) { const o = {}; let k = null; for (const l of fs.readFileSync(path.join(D, f), "utf8").split(/\r?\n/)) { const m = /^ {1,3}([A-Z][A-Za-z -]+?)\s*$/.exec(l); if (m) { k = m[1].trim(); o[k] = o[k] || {}; continue; } const r = /^\s*(\d{6})\s*,(.*)$/.exec(l); if (r && k) o[k][r[1]] = r[2].split(",").map(Number); } return o; }
const T = blocks("Portfolios_Formed_on_D-P.csv"), P = blocks("Portfolios_Formed_on_D-P_Wout_Div.csv"), VW = "Value Weight Returns -- Monthly".trim();
const key = Object.keys(T).find((k) => /^Value Weight.*Monthly/.test(k)), kn = Object.keys(T).find((k) => /^Number/.test(k)), ks = Object.keys(T).find((k) => /^Average Firm/.test(k));
const F = {}; for (const l of fs.readFileSync(path.join(D, "F-F_Research_Data_Factors.csv"), "utf8").split(/\r?\n/)) { const r = /^(\d{6}),(.*)$/.exec(l); if (r) F[r[1]] = r[2].split(",").map(Number); }
const M = Object.keys(T[key]).sort(), S = {}, add = (n, f) => (S[n] = M.map(f));
const w = (m, i) => Math.max(0, T[kn][m][i]) * Math.max(0, T[ks][m][i]), avg = (X, m, idx) => { let a = 0, b = 0; for (const i of idx) { const x = X[key][m][i], v = w(m, i); if (x > -99 && v > 0) { a += x * v; b += v; } } return a / b / 100; };
// columns: 0 none, 1 low 30, 2 mid 40, 3 high 30, 4..8 fifths
for (const [n, idx] of [["none", [0]], ["low", [1]], ["mid", [2]], ["high", [3]], ["payers", [1, 2, 3]], ["all", [0, 1, 2, 3]]]) { add(n, (m) => avg(T, m, idx)); add(n + "P", (m) => avg(P, m, idx)); }
add("mkt", (m) => (F[m][0] + F[m][3]) / 100); add("rf", (m) => F[m][3] / 100);
module.exports = { M, S, F };
if (require.main !== module) return;
const ix = (a) => { const i = M.findIndex((m) => m >= a); return i; }, range = (a, b) => [ix(a), M.filter((m) => m <= b).length];
const cagr = (r) => (Math.pow(r.reduce((p, x) => p * (1 + x), 1), 12 / r.length) - 1) * 100, sd = (r) => { const m = r.reduce((a, b) => a + b, 0) / r.length; return Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / (r.length - 1)); };
const mdd = (r) => { let v = 1, p = 1, d = 0; for (const x of r) { v *= 1 + x; p = Math.max(p, v); d = Math.min(d, v / p - 1); } return d * 100; };
console.log("months", M[0], M[M.length - 1], M.length, "check all vs market CAGR", cagr(S.all).toFixed(2), cagr(S.mkt).toFixed(2));
const share = (m) => { const a = [0, 1, 2, 3].map((i) => w(m, i)), t = a.reduce((x, y) => x + y); return [T[kn][m][0] / [0, 1, 2, 3].reduce((x, i) => x + T[kn][m][i], 0) * 100, a[0] / t * 100].map((x) => x.toFixed(0)); };
for (const m of ["192801", "195001", "197501", "200001", "201507", "202610"]) console.log("non-payers, % of firms and % of value", m, share(m).join(" "));
const per = [["192801", "202610"], ["192801", "196306"], ["196307", "202610"], ["192801", "194912"], ["195001", "197412"], ["197501", "199912"], ["200001", "202610"], ["200001", "200912"], ["201001", "202610"], ["201508", "202610"]];
for (const [a, b] of per) { const [i, j] = range(a, b); console.log("\n" + a, b); for (const n of ["none", "payers", "low", "mid", "high", "mkt"]) { const r = S[n].slice(i, j); console.log(n.padEnd(8), "cagr", cagr(r).toFixed(1).padStart(6), " vol", (sd(r) * Math.sqrt(12) * 100).toFixed(0).padStart(4), " worst fall", mdd(r).toFixed(0)); } }
// difference with a range: moving blocks of 24 months, 4000 draws, difference of CAGRs
let s = 7; const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
function boot(a, b, i, j) { const n = j - i, L = 24, out = []; for (let k = 0; k < 4000; k++) { let x = 0, y = 0, c = 0; while (c < n) { let p = i + Math.floor(rnd() * n); for (let q = 0; q < L && c < n; q++, c++) { const z = i + ((p - i + q) % n); x += Math.log1p(S[a][z]); y += Math.log1p(S[b][z]); } } out.push((Math.exp(x * 12 / n) - Math.exp(y * 12 / n)) * 100); } out.sort((p, q) => p - q); return [out[100], out[3899]].map((v) => v.toFixed(1)); }
console.log("\ndifferences in CAGR, points a year, 95% range from 24-month blocks");
for (const [a, b] of [["payers", "none"], ["payers", "mkt"], ["high", "mkt"], ["high", "low"], ["high", "none"]]) for (const [u, v] of [per[0], per[2], per[6], per[9]]) { const [i, j] = range(u, v); console.log(a, "-", b, u, v, (cagr(S[a].slice(i, j)) - cagr(S[b].slice(i, j))).toFixed(1), boot(a, b, i, j).join(" to ")); }
// regressions on the market: beta and yearly alpha with a simple standard error
for (const n of ["none", "payers", "low", "high"]) for (const [u, v] of [per[0], per[2], per[6]]) { const [i, j] = range(u, v), y = S[n].slice(i, j).map((x, k) => x - S.rf[i + k]), x = S.mkt.slice(i, j).map((q, k) => q - S.rf[i + k]), mx = x.reduce((a, b) => a + b) / x.length, my = y.reduce((a, b) => a + b) / y.length; let sxy = 0, sxx = 0; x.forEach((q, k) => { sxy += (q - mx) * (y[k] - my); sxx += (q - mx) ** 2; }); const b = sxy / sxx, al = my - b * mx, e = y.map((q, k) => q - al - b * x[k]), se = Math.sqrt(e.reduce((a, q) => a + q * q, 0) / (x.length - 2) * (1 / x.length + mx * mx / sxx)); console.log("beta", n, u, b.toFixed(2), "alpha/yr", (al * 1200).toFixed(1), "t", (al / se).toFixed(1)); }
// all ten-year windows starting each January
let w1 = 0, w2 = 0, w3 = 0, n = 0; for (let i = ix("192801"); i + 120 <= M.length; i++) { if (M[i].slice(4) !== "01") continue; n++; const c = (k) => cagr(S[k].slice(i, i + 120)); if (c("payers") > c("none")) w1++; if (c("payers") > c("mkt")) w2++; if (c("high") > c("mkt")) w3++; } console.log("\nten-year windows from January:", n, "payers beat non-payers", w1, "payers beat market", w2, "high yield beat market", w3);
// years when the market fell / rose more than 15%
const Y = {}; M.forEach((m, i) => { const y = m.slice(0, 4); (Y[y] = Y[y] || []).push(i); }); let d = { down: [0, 0, 0], up: [0, 0, 0], mid: [0, 0, 0] }, hy = { down: [], up: [], mid: [] }; for (const y in Y) if (Y[y].length === 12) { const c = (k) => Y[y].reduce((p, i) => p * (1 + S[k][i]), 1) - 1, m = c("mkt"), q = m < 0 ? "down" : m > 0.15 ? "up" : "mid"; d[q][0]++; if (c("payers") > m) d[q][1]++; if (c("high") > m) d[q][2]++; hy[q].push((c("high") - m) * 100); } console.log("years [count, payers ahead of the market, high yield ahead]", JSON.stringify(d), "average lead of high yield", Object.keys(hy).map((k) => k + " " + (hy[k].reduce((a, b) => a + b, 0) / hy[k].length).toFixed(1)).join(", "));
