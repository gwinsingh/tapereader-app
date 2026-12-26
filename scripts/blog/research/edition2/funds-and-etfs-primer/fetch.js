// Daily closes (split-adjusted) and dividend-adjusted closes from the Yahoo chart endpoint. node fetch.js SYM ...
const { execFileSync } = require("child_process"), fs = require("fs"), path = require("path"), D = path.join(__dirname, "data");
for (const s of process.argv.slice(2)) {
  const u = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?period1=0&period2=1798243200&interval=1d&events=div%2Csplits`;
  try {
    const j = JSON.parse(execFileSync("curl", ["-s", "--max-time", "25", "-A", "research-notes helper", u], { maxBuffer: 1 << 28 }));
    const r = j.chart.result[0], q = r.indicators.quote[0], a = r.indicators.adjclose[0].adjclose, out = [];
    r.timestamp.forEach((t, i) => { if (q.close[i] != null) out.push([new Date((t + (r.meta.gmtoffset || 0)) * 1000).toISOString().slice(0, 10), +q.close[i].toFixed(4), +a[i].toFixed(4)]); });
    const ev = r.events || {};
    fs.writeFileSync(path.join(D, s.replace(/[^A-Za-z0-9]/g, "") + ".json"), JSON.stringify({ sym: s, splits: Object.values(ev.splits || {}).map((x) => [new Date(x.date * 1000).toISOString().slice(0, 10), x.splitRatio]), divs: Object.values(ev.dividends || {}).map((x) => [new Date(x.date * 1000).toISOString().slice(0, 10), x.amount]), rows: out }));
    console.log(s, out.length, out[0].join(" "), "…", out[out.length - 1].join(" "));
  } catch (e) { console.log(s, "FAILED", String(e.message).slice(0, 120)); }
}
