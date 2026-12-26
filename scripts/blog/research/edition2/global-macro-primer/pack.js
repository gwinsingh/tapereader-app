// Turns the calculations into the data of the figures and the cover, and fills post.tpl.md into the post. Run: node pack.js
const fs = require("fs"), path = require("path"), B = require("./board.js"), FD = require("./feddays.js"), L = require("./load.js"), BLOG = path.join(__dirname, "..", "..", "..");
const r2 = (x) => (x == null || isNaN(x) ? null : +x.toFixed(2)), out = {};
const { D, C, S, falls, F, i0 } = B;
// ---- Fed days
const K = { hike: 0, hold: 1, cut: 2 }, say = {}, col = (e, by) => (by ? (e.y2 <= -5 ? 0 : e.y2 >= 5 ? 2 : 1) : K[e.k]);
Object.assign(say, {
  "0|0": "On average the S&P 500 gained about the same whether the Fed raised, held or cut. It rose on fewer than half of the days with a rise in the rate, and on just over half of the days with a cut. Tap a dot for its date.",
  "0|1": "Shares did better when the two-year yield fell, and the gap of 0.59 points is a little more than chance would give. All of it comes from the years since 2010. The same surprise can mean cheaper money or a weaker economy, and shares answer to both.",
  "1|0": "The ten-year yield fell a little on average when the Fed raised its rate. The rate that the Fed sets and the rate on a ten-year loan are two different prices.",
  "1|1": "Here the sorting works. When the two-year yield fell, the ten-year yield went with it on 59 of 64 days.",
  "2|0": "The dollar slipped slightly on all three kinds of day. Knowing the decision gave no useful hint about the currency.",
  "2|1": "The dollar followed the surprise. It rose on only 13 of the 64 days when the two-year yield fell, and on 32 of the 45 when it rose.",
  "3|0": "Gold, from the end of 2004: no pattern worth a trade in what the Fed did.",
  "3|1": "Gold is the cleanest of the four. It rose on 31 of 39 days when the two-year yield fell and on 8 of 31 when it rose.",
});
out.fed = { d: FD.ev.map((e) => [+e.d.replace(/-/g, ""), K[e.k], Math.round(e.y2), r2(e.spx), Math.round(e.y10), r2(e.dxy), e.gld == null ? null : r2(e.gld)]), say };
const check = {}; ["spx", "y10", "dxy", "gld"].forEach((k, m) => [0, 1].forEach((by) => (check[m + "|" + by] = [0, 1, 2].map((c) => { const a = FD.ev.filter((e) => col(e, by) === c && e[k] != null).map((e) => e[k]), s = L.st(a); return `n ${s.n} mean ${s.m.toFixed(2)} ±${(1.96 * s.se).toFixed(2)} up ${s.up} down ${a.filter((x) => x < 0).length}`; }))));
console.log(check);
// ---- board
const wk = []; for (let i = i0; i < C.length; i++) { const d = new Date(D[i]), n = D[i + 1] ? new Date(D[i + 1]) : null; if (!n || n.getUTCDay() <= d.getUTCDay() || n - d > 6 * 864e5) wk.push(i); }
const G4 = ["spread", "nfci", "breadth", "vix"]; S.two = D.map((_, i) => (G4.some((k) => S[k][i] == null) ? null : G4.filter((k) => S[k][i]).length >= 2));
const big = falls.filter((x) => x.dd <= -18.5 && D[x.lo] > "1990-06"), NM = { two: "Two or more", vix: "Fear index", breadth: "Breadth", spread: "Credit", nfci: "Conditions", curve: "Yield curve" };
const T = JSON.parse(fs.readFileSync(path.join(__dirname, "board-texts.json"), "utf8"));
out.board = { p: wk.map((i) => Math.round(C[i])), y: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025].map((y) => [wk.findIndex((i) => D[i] >= y + "-01-01"), y]), f: big.map((x) => [D[x.pk].slice(0, 4), Math.round(x.dd)]),
  g: Object.keys(NM).map((k) => { const on = [], off = []; for (let i = i0; i < C.length; i++) if (F[i] && S[k][i] != null) (S[k][i] ? on : off).push(F[i]); const m = (a, q) => a.reduce((s, x) => s + q(x), 0) / a.length;
    const g = { name: NM[k], rule: T[k].rule, end: T[k].end, on: wk.map((i) => (S[k][i] == null ? "x" : S[k][i] ? "1" : "0")).join(""), vol: [on, off].map((a) => +m(a, (x) => x.vol).toFixed(1)), p5: [on, off].map((a) => Math.round(100 * m(a, (x) => x.lo <= -5))), ret: [on, off].map((a) => +m(a, (x) => x.ret).toFixed(1)),
      falls: big.map((x) => { if (S[k][x.pk]) return "on"; for (let i = x.pk; i <= x.lo; i++) if (S[k][i]) return "−" + Math.abs(100 * (C[i] / C[x.pk] - 1)).toFixed(0) + "%"; return "never"; }), say: T[k].say };
    let n = 0, hit = 0, q = 1e9; for (let i = i0 - 300; i < C.length; i++) { if (S[k][i]) { if (q >= 63 && i >= i0) { n++; let lo = 0; for (let j = i; j < Math.min(C.length, i + 253); j++) lo = Math.min(lo, C[j] / C[i] - 1); if (lo <= -0.1) hit++; } q = 0; } else if (S[k][i] === false) q++; }
    console.log(k, "share", (100 * on.length / (on.length + off.length)).toFixed(0) + "%", g.vol, g.p5, g.ret, g.falls.join(" | "), "alarms", n, "followed by -10%", hit); return g; }) };
const byN = [0, 1, 2, 3, 4].map((n) => { const a = []; for (let i = i0; i < C.length; i++) if (F[i] && !G4.some((k) => S[k][i] == null) && G4.filter((k) => S[k][i]).length === n) a.push(F[i]); return [a.length, +(100 * a.filter((x) => x.lo <= -5).length / a.length).toFixed(0), +(a.reduce((s, x) => s + x.vol, 0) / a.length).toFixed(1)]; }); console.log("by number", byN); out.byN = byN.map((x) => x[1]);
// ---- margin: closes, one contract
const fmtD = (d) => +d.slice(8) + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+d.slice(5, 7) - 1] + " " + d.slice(0, 4);
const tr = (a, from, to, mult, dir) => { const x = a.filter((q) => q.d >= from && q.d <= to); return { d: x.map((q) => fmtD(q.d)), pl: x.map((q) => Math.round(dir * mult * (q.c - x[0].c))), size: x[0].c * mult }; };
const a1 = tr(L.yahoo("GSPC"), "2026-11-16", "2026-12-24", 50, 1), a2 = tr(L.yahoo("6J"), "2024-07-10", "2024-08-30", 12500000, -1), a3 = tr(L.yahoo("ZN"), "2022-03-01", "2022-04-14", 1000, 1);
out.margin = { t: [
  { name: "Buy the S&P 500", idea: "One S&P 500 future, $50 times the index, bought at the close of 16 November 2026 because the fall looks overdone. Six weeks later the index was slightly higher.", init: 28629, maint: 26026, span: 3, ...a1, after: "Whoever could stay was " + (a1.pl[a1.pl.length - 1] >= 0 ? "up $" : "down $") + Math.abs(a1.pl[a1.pl.length - 1]).toLocaleString("en-US") + " on 24 December." },
  { name: "Sell the yen", idea: "One future on 12.5 million yen, sold on 10 July 2024: the lender's side of the carry trade. The dollar had risen against the yen for more than three years.", init: 4500, maint: 4090, span: 4, ...a2, after: "The interest earned in those seven weeks would have been about $600." },
  { name: "Buy safe bonds", idea: "One future on $100,000 of ten-year US bonds, bought on 1 March 2022, five days after Russia invaded Ukraine, because money looks for safety. Two weeks later the Fed began to raise its rate.", init: 3000, maint: 2730, span: 4, ...a3, after: "In 2022 the danger was inflation, and bonds were the wrong shelter." },
] };
out.margin.t.forEach((t) => { t.size = Math.round(t.size); const w = Math.min(...t.pl), c = t.pl.findIndex((v) => t.init + v < t.maint); console.log(t.name, "size", t.size, "lev", (t.size / t.init).toFixed(1), "call day", c, t.d[c], t.pl[c], "worst", w, t.d[t.pl.indexOf(w)], "end", t.pl[t.pl.length - 1], "needed", t.maint - w, "lev then", (t.size / (t.maint - w)).toFixed(1), "carry", Math.round(t.size * 0.0523 * t.pl.length / 252)); });
// ---- cover: level of the target after each decision and what the S&P 500 did that day
const lv = [], ch = [...FD.ch].filter(([d]) => d >= "1990").sort((a, b) => (a[0] < b[0] ? -1 : 1)); let level = 3; for (const e of FD.ev) { let v = 3; for (const [d, b] of ch) if (d >= "1994-01-01" && d <= e.d) v += b / 100; if (e.d >= "2008-12-16") v = v; lv.push(v); }
console.log("target after the last decision", lv[lv.length - 1], "Dec 2008", lv[FD.ev.findIndex((e) => e.d === "2008-12-16")], "Jul 2023", lv[FD.ev.findIndex((e) => e.d === "2023-07-26")]);
const cov = FD.ev.map((e, i) => [Math.round((+e.d.slice(0, 4) + (+e.d.slice(5, 7) - 1) / 12 + (+e.d.slice(8) - 1) / 365) * 100) / 100, Math.round(lv[i] * 100) / 100, Math.round(e.spx * 10) / 10, K[e.k]]);
{ const f = path.join(BLOG, "interactive", "global-macro-primer-cover.js"); if (fs.existsSync(f)) fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/var A = \[.*\];/, () => "var A = " + JSON.stringify(cov) + ";")); }
fs.writeFileSync(path.join(__dirname, "data", "pack.json"), JSON.stringify(out));
const tpl = path.join(__dirname, "post.tpl.md"); if (fs.existsSync(tpl)) { const t = fs.readFileSync(tpl, "utf8").replace(/@@(\w+)@@/g, (_, k) => { if (!out[k]) throw new Error("no data " + k); return JSON.stringify(out[k]); }); fs.writeFileSync(path.join(BLOG, "posts", "2026-11-23-global-macro-primer.md"), t); console.log("post written"); }
