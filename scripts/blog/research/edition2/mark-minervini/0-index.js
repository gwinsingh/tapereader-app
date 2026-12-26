// S&P 500 daily closes from Yahoo and whether each stood above its 200-day mean.
const { execSync } = require("child_process"), o = execSync('curl -s --max-time 30 -A Mozilla/5.0 "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?period1=1380000000&period2=1798200000&interval=1d"', { maxBuffer: 5e7 }).toString(), r = JSON.parse(o).chart.result[0], c = r.indicators.quote[0].close, t = r.timestamp, out = [];
for (let i = 200; i < t.length; i++) { let s = 0; for (let k = i - 199; k <= i; k++) s += c[k]; out.push([new Date(t[i] * 1000).toISOString().slice(0, 10), c[i] > s / 200 ? 1 : 0, +(+c[i]).toFixed(2)]); }
require("fs").writeFileSync(process.env.MMDATA + "/spy.json", JSON.stringify(out)); console.log(out.length, out[out.length - 1]);
