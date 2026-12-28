// Private check only: N-minute bars of one day from the local Alpaca archive (D:/workspace/historical-data). Prints; stores nothing.
// node kt-min.js SYM DATE [N=5] [from=09:30] [to=11:00]
const fs = require("fs"), zlib = require("zlib");
const [sym, date, n = "5", from = "09:30", to = "11:00"] = process.argv.slice(2);
const f = `D:/workspace/historical-data/alpaca/1m/${date.slice(0, 4)}/${date}/${sym}.csv.gz`;
if (!fs.existsSync(f)) { console.log("no minute file", sym, date); process.exit(); }
const rows = zlib.gunzipSync(fs.readFileSync(f)).toString().trim().split("\n").slice(1).map((l) => l.split(",").map(Number));
const hm = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), mm = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
const reg = rows.filter((r) => r[0] >= 570 && r[0] < 960);
const pre = rows.filter((r) => r[0] < 570);
console.log(sym, date, "pre-mkt hi/lo", pre.length ? Math.max(...pre.map((r) => r[2])) : "-", pre.length ? Math.min(...pre.map((r) => r[3])) : "-", "| open", reg[0][1], "hi", Math.max(...reg.map((r) => r[2])), "lo", Math.min(...reg.map((r) => r[3])), "close", reg[reg.length - 1][4],
  "| low at", hm(reg.reduce((a, r) => (r[3] < a[3] ? r : a))[0]), "high at", hm(reg.reduce((a, r) => (r[2] > a[2] ? r : a))[0]));
const N = +n, a = mm(from), b = mm(to), out = {};
let pv = 0, vv = 0; const vw = {};
for (const r of reg) { pv += ((r[2] + r[3] + r[4]) / 3) * r[5]; vv += r[5]; vw[r[0]] = pv / vv; }
for (const r of reg) { if (r[0] < a || r[0] >= b) continue; const k = 570 + Math.floor((r[0] - 570) / N) * N; const o = out[k] || (out[k] = { o: r[1], h: r[2], l: r[3], c: r[4], v: 0, m: r[0] }); o.h = Math.max(o.h, r[2]); o.l = Math.min(o.l, r[3]); o.c = r[4]; o.v += r[5]; o.m = r[0]; }
for (const k of Object.keys(out)) { const o = out[k]; console.log(" ", hm(+k), "o", o.o.toFixed(2), "h", o.h.toFixed(2), "l", o.l.toFixed(2), "c", o.c.toFixed(2), "v", Math.round(o.v / 1000) + "k", "vwap", (vw[o.m] || 0).toFixed(2)); }
