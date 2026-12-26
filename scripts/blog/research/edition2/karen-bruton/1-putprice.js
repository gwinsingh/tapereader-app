// What did a real far-off put cost, against the VIX? Backed out of Cboe's put-protection index (PPUT buys one-month puts 5% under the S&P 500 at every monthly expiry).
// Between two expiries the index is S + P; when the put dies worthless, P/S on the buying day = growth of S&P (with dividends) / growth of PPUT - 1.
const L = require("./lib"), pp = L.csv("PPUT.csv"), vix = L.csv("VIX.csv", 4), rf = L.asof(L.csv("DTB3.csv")), tr = new Map(L.yahoo("y%5ESP500TR.json").map((b) => [b.d, b.c])), px = L.yahoo("y%5EGSPC.json"), P = new Map(px.map((b) => [b.d, b])), ds = px.map((b) => b.d);
const onOrBefore = (d) => { while (!P.has(d)) d = L.add(d, -1); return d; }, prev = (d) => ds[ds.indexOf(d) - 1], out = [];
for (let y = 1990; y <= 2026; y++) for (let m = 0; m < 12; m++) {
  const a = onOrBefore(L.fri3(y, m)), e = L.fri3(m === 11 ? y + 1 : y, (m + 1) % 12); if (e > "2026-12-24") continue; const b = prev(onOrBefore(e)), S0 = P.get(a), S1 = P.get(b);
  if (!pp.get(a) || !pp.get(b) || !tr.get(a) || !tr.get(b) || !vix.get(a)) continue;
  const K = Math.floor(0.95 * S0.c / 5) * 5; if (S1.c < K * 1.03) continue; // the put must be close to worthless on the last evening
  const p = (tr.get(b) / tr.get(a)) / (pp.get(b) / pp.get(a)) - 1, T = L.days(a, e) / 365, r = rf(a) / 100; if (p <= 0) { out.push({ a, p, bad: 1 }); continue; }
  const v = L.iv("put", p * S0.c, S0.c, K, T, r, 0.018) * 100, otm = (1 - K / S0.c) * 100; out.push({ a, p: p * 100, v, x: vix.get(a), al: (v - vix.get(a)) / otm, sd: otm / 100 / (vix.get(a) / 100 * Math.sqrt(T)) });
}
const ok = out.filter((o) => !o.bad); console.log("months", out.length, "unusable", out.length - ok.length);
const rep = (n, s) => console.log(n.padEnd(12), "n", s.length, "premium % of index", L.q(s.map((o) => o.p), 0.5).toFixed(3), "| put vol", L.q(s.map((o) => o.v), 0.5).toFixed(1), "VIX", L.q(s.map((o) => o.x), 0.5).toFixed(1), "| allowance per 1% away: quartiles", [0.25, 0.5, 0.75].map((q) => L.q(s.map((o) => o.al), q).toFixed(2)).join(" "), "| distance in sd", L.q(s.map((o) => o.sd), 0.5).toFixed(2));
rep("all", ok); [[1990, 1999], [2000, 2009], [2010, 2019], [2020, 2026]].forEach(([a, b]) => rep(a + "-" + b, ok.filter((o) => +o.a.slice(0, 4) >= a && +o.a.slice(0, 4) <= b)));
[[0, 14], [14, 18], [18, 25], [25, 99]].forEach(([a, b]) => rep("VIX " + a + "-" + b, ok.filter((o) => o.x >= a && o.x < b)));
ok.filter((o) => o.a > "2014-01" && o.a < "2015-01").forEach((o) => console.log(o.a, o.p.toFixed(3), o.v.toFixed(1), o.x, o.al.toFixed(2)));
// put volatility as a multiple of the VIX, against the distance in standard deviations: the line used by the money test
const fit = (s) => { const mx = L.mean(s.map((o) => o.sd)), my = L.mean(s.map((o) => o.v / o.x)), b = s.reduce((t, o) => t + (o.sd - mx) * (o.v / o.x - my), 0) / s.reduce((t, o) => t + (o.sd - mx) ** 2, 0); return [my - b * mx, b]; };
const w = ok.filter((o) => o.sd > 0.5 && o.sd < 2), f = fit(w); console.log("fit ratio =", f.map((x) => x.toFixed(3)).join(" + "), "* sd, n", w.length);
[[0.4, 0.8], [0.8, 1], [1, 1.2], [1.2, 1.4], [1.4, 1.7], [1.7, 2.2]].forEach(([a, b]) => { const s = ok.filter((o) => o.sd >= a && o.sd < b); console.log(a, b, "n", s.length, "ratio quartiles", [0.25, 0.5, 0.75].map((q) => L.q(s.map((o) => o.v / o.x), q).toFixed(2)).join(" "), "line", (f[0] + f[1] * (a + b) / 2).toFixed(2)); });
[[1990, 1999], [2000, 2009], [2010, 2019], [2020, 2026]].forEach(([a, b]) => console.log(a, b, fit(w.filter((o) => +o.a.slice(0, 4) >= a && +o.a.slice(0, 4) <= b)).map((x) => x.toFixed(2)).join(" + ")));
