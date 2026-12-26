// node oneday.js  -> the 150 plans on Microsoft, 4 November 2026
const fs = require("fs"), z = require("zlib"), E = require("./engine"); const A = "D:/workspace/historical-data/alpaca/";
const B = z.gunzipSync(fs.readFileSync(A + "1m/2026/2026-11-04/MSFT.csv.gz")).toString().trim().split("\n").slice(1).map(l => l.split(",").map(Number));
const d = z.gunzipSync(fs.readFileSync(A + "1d/2026/2026-11-05.csv.gz")).toString().split("\n").find(l => l.startsWith("MSFT,")).split(","); const next = { o: +d[1], h: +d[2], l: +d[3], c: +d[4] };
const P = E.prep(B); const R = E.PLANS.map(p => { const x = E.run(P, p, next); return x && { ...p, r: +x.r.toFixed(3), cost: +(x.cost * 0.0005).toFixed(3), e: +x.e.toFixed(2), st: +x.st0.toFixed(2), R: +x.R.toFixed(2), F: x.F.map(f => [f.d || 0, f.m, +f.px.toFixed(2), f.q, f.why]) }; });
fs.writeFileSync(__dirname + "/data/oneday.json", JSON.stringify({ H: P.H, L: P.L, next, plans: R })); console.log(P.H, P.L, next, R.filter(Boolean).length);
for (const x of R) console.log(x ? [x.t, x.s, x.p, x.m, x.a, x.o, x.r, x.cost, x.e, x.st, x.F.map(f => f[4] + "@" + (f[0] ? "d2 " : "") + (f[1] == null ? "" : (f[1] / 60 | 0) + ":" + String(f[1] % 60).padStart(2, 0)) + " " + f[2] + " x" + f[3]).join("; ")].join(" ") : "none");
