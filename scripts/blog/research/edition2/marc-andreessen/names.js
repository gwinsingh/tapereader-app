// The essay of 20 August 2011: every company it names, bought. Rule written before the first run (facts.md, "The rule").
// Usage: node names.js <folder with y/*.json (Yahoo daily) and ps/full*.csv (pystock-data, Yahoo closes 2011 to March 2015)>
const fs = require("fs"), z = require("zlib"), B = process.argv[2], R = "D:/workspace/historical-data/alpaca/1d", D0 = "2011-08-22", D1 = "2026-12-24";
const day = t => new Date((t - 5 * 3600) * 1000).toISOString().slice(0, 10), Y = {};
function yh(s) { if (Y[s]) return Y[s]; const r = JSON.parse(fs.readFileSync(B + "/y/" + s + ".json")).chart.result[0], a = r.indicators.adjclose[0].adjclose, c = r.indicators.quote[0].close, m = new Map(); r.timestamp.forEach((t, i) => { if (a[i]) m.set(day(t), a[i]); }); return Y[s] = m; }
const ps = {}; ["full2", "full3"].forEach(f => fs.readFileSync(B + "/ps/" + f + ".csv", "utf8").split("\n").forEach(l => { const c = l.split(","); if (c.length > 7) (ps[c[0]] = ps[c[0]] || new Map()).set(c[1], +c[7]); }));
const spy = yh("SPY"), days = [...spy.keys()].filter(d => d >= D0 && d <= D1);
function alp(sym) { const m = new Map(); return m; }
// month ends for the paths; Alpaca only at those days and at the last day of a sold company
const me = days.filter((d, i) => i === 0 || i === days.length - 1 || d.slice(0, 7) !== days[i + 1].slice(0, 7)), cache = {};
function raw(d, s) { if (!cache[d]) { const f = R + "/" + d.slice(0, 4) + "/" + d + ".csv.gz", o = {}; if (fs.existsSync(f)) z.gunzipSync(fs.readFileSync(f)).toString().split("\n").forEach(l => { const c = l.split(","); if (/^(LNKD|P|SFLY|TWX|ZNGA|TWTR|EA)$/.test(c[0])) o[c[0]] = +c[4]; }); cache[d] = o; } return cache[d][s]; }
// [name, Yahoo symbol or null, own symbol, first day, last day, last price]
const W = [["Apple", "AAPL"], ["Amazon", "AMZN"], ["Netflix", "NFLX"], ["Google", "GOOGL"], ["Salesforce", "CRM"], ["Walmart", "WMT"], ["FedEx", "FDX"], ["eBay", "EBAY"], ["LinkedIn", null, "LNKD", D0, "2016-12-07", 195.96], ["Pandora", null, "P", D0, "2019-01-31", 8.38], ["Shutterfly", null, "SFLY", D0, "2019-09-24", 50.97],
  ["Groupon", "GRPN", 0, "2011-11-04"], ["Zynga", null, "ZNGA", "2011-12-16", "2022-05-20", 8.18], ["Facebook", "META", 0, "2012-05-18"], ["Twitter", null, "TWTR", "2013-11-07", "2022-10-27", 53.70], ["Square", "XYZ", 0, "2015-11-19"], ["Spotify", "SPOT", 0, "2018-04-03"]];
const L = [["Microsoft", "MSFT"], ["Oracle", "ORCL"], ["Comcast", "CMCSA"], ["Time Warner", null, "TWX", D0, "2018-06-14", 98.77], ["Electronic Arts", null, "EA", D0, "2026-08-04", 209.70], ["Nintendo", "NTDOY"], ["CenturyLink", "LUMN"], ["Kodak", null, "EK", D0, "2012-01-19", 0]];
const EA0 = 19.60, TWX = 24.49;
function path(x) { // value of $1 set aside on D0: waits in SPY until the first close, back into SPY after a sale
  const [n, y, s, a = D0, e, last] = x, S = d => spy.get(d), out = []; let p0;
  for (const d of me.concat(e ? [e] : [], a > D0 ? [a] : []).filter((v, i, q) => q.indexOf(v) === i).sort()) {
    let v; if (d <= a && d !== a) v = S(d) / S(D0);
    else { const base = S(a) / S(D0); let own; if (e && d >= e) { own = last / p0; if (s === "EK") own = 0; v = base * own * S(d) / S(e); } else { let p = y ? yh(y).get(d) : s === "EK" ? 1 : ps[s] && ps[s].get(d) || raw(d, s) || (s === "EA" && d === D0 ? EA0 : null); if (d === a) p0 = s === "EK" ? 1 : p; own = p / p0; v = p ? base * own : null; } if (!e || d <= e) x.own = own; x.p0 = p0; }
    out.push([d, v]); }
  x.v = out[out.length - 1][1]; x.path = out.filter(o => me.includes(o[0])); x.spy = S(D1) / S(D0); const to = e || D1; x.idx = S(to) / S(a); return x; }
[W, L].forEach((G, gi) => { G.forEach(path); console.log(gi ? "\nNAMED AS UNDER THREAT" : "NAMED AS WINNERS"); G.slice().sort((a, b) => b.v - a.v).forEach(x => console.log(x[0].padEnd(16), "first", x[3] || D0, "price", (x.p0 || 0).toFixed(2), "own x" + x.own.toFixed(2), "index same days x" + x.idx.toFixed(2), " $1,000 on D0 -> $" + Math.round(1000 * x.v), x.own > x.idx ? "BEAT" : ""));
  const m = G.reduce((a, x) => a + x.v, 0) / G.length, s = G.map(x => x.v).sort((a, b) => b - a), med = (s[(G.length - 1) >> 1] + s[G.length >> 1]) / 2; console.log("n", G.length, "mean x" + m.toFixed(2), "median x" + med.toFixed(2), "SPY x" + G[0].spy.toFixed(2), "beat", G.filter(x => x.own > x.idx).length); for (let k = 1; k <= 4; k++) console.log(" without best", k, "x" + (s.slice(k).reduce((a, b) => a + b, 0) / (G.length - k)).toFixed(2)); });
["QQQ", "IGV", "RSP", "IWO"].forEach(s => console.log(s, "x" + (yh(s).get(D1) / yh(s).get(D0)).toFixed(2)));
const yrs = (Date.parse(D1) - Date.parse(D0)) / 31557600000; console.log("years", yrs.toFixed(2));
const O = W.filter(x => !x[3] || x[3] === D0), mm = O.reduce((a, x) => a + x.v, 0) / O.length; console.log("only the 11 already listed: mean x" + mm.toFixed(2));
// ten years on, his own deadline, and yearly table
for (const d of ["2016-08-31", "2021-08-31", "2022-12-30", D1]) { const f = G => G.reduce((a, x) => a + x.path.find(p => p[0] === d)[1], 0) / G.length; const beat = W.filter(x => x.path.find(p => p[0] === d)[1] > spy.get(d) / spy.get(D0)).length; console.log(d, "winners x" + f(W).toFixed(2), "threatened x" + f(L).toFixed(2), "SPY x" + (spy.get(d) / spy.get(D0)).toFixed(2), "QQQ x" + (yh("QQQ").get(d) / yh("QQQ").get(D0)).toFixed(2), "IGV x" + (yh("IGV").get(d) / yh("IGV").get(D0)).toFixed(2), "winners ahead of SPY", beat); }
W.concat(L).forEach(x => x.path.forEach(p => { if (p[1] == null) console.log("gap", x[0], p[0]); }));
fs.writeFileSync(__dirname + "/data/names.json", JSON.stringify({ me, spy: me.map(d => +(spy.get(d) / spy.get(D0)).toFixed(3)), W: W.map(x => ({ n: x[0], a: x[3] || D0, e: x[4] || null, own: +x.own.toFixed(3), idx: +x.idx.toFixed(3), v: +x.v.toFixed(3), p: x.path.map(p => p[1] == null ? null : +p[1].toFixed(3)) })), L: L.map(x => ({ n: x[0], own: +x.own.toFixed(3), v: +x.v.toFixed(3), p: x.path.map(p => p[1] == null ? null : +p[1].toFixed(3)) })) }));
const noWF = W.filter(x => !/Walmart|FedEx/.test(x[0])); { const s = noWF.map(x => x.v).sort((a, b) => b - a), m = q => q.reduce((a, b) => a + b, 0) / q.length; console.log("variant without Walmart and FedEx: n", s.length, "mean x" + m(s).toFixed(2), "without best 3 x" + m(s.slice(3)).toFixed(2)); }
{ const own = ["Facebook", "Groupon", "Twitter", "Zynga", "LinkedIn"]; console.log("listed companies he disclosed as holdings:", W.filter(x => own.includes(x[0])).map(x => x[0] + " x" + x.own.toFixed(2) + " (index x" + x.idx.toFixed(2) + ")").join(", ")); }
{ const y = 15.34; [["17", 12.23], ["SPY", 8.6], ["QQQ", 15.48], ["IGV", 11.10], ["8", 7.77]].forEach(([n, v]) => console.log(n, (100 * (Math.pow(v, 1 / y) - 1)).toFixed(1) + "% a year")); }
