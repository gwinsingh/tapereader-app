// Copy of ../steve-cohen/load.js with one more argument, the first letters to load, so that it fits in little memory.
// Builds one compact table of daily bars for liquid US-listed operating companies, Dec 2015 to Dec 2026, delisted names included.
// Source: the local daily archive of the whole US market (Alpaca consolidated tape). Output goes to a scratch folder, never into the repo.
// node load.js <archive> <outdir>
const fs = require("fs"), zlib = require("zlib"), path = require("path");
const [,, ROOT, OUT] = process.argv, D = path.join(ROOT, "1d");
const etf = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, "meta/etf.json"))).symbols);
const files = []; for (const y of fs.readdirSync(D).sort()) for (const f of fs.readdirSync(path.join(D, y)).sort()) if (/^\d{4}-\d\d-\d\d\.csv\.gz$/.test(f)) files.push([f.slice(0, 10), path.join(D, y, f)]);
const dates = files.map(f => f[0]), cols = new Map(); let t0 = Date.now();
files.forEach(([d, f], i) => {
  const s = zlib.gunzipSync(fs.readFileSync(f)).toString("latin1"); let p = s.indexOf("\n") + 1;
  while (p < s.length) { let e = s.indexOf("\n", p); if (e < 0) e = s.length; const a = s.slice(p, e).split(","); p = e + 1;
    const sym = a[0]; if (etf.has(sym) || !new RegExp("^["+process.argv[4]+"][A-Z]{0,4}$").test(sym)) continue; const c = +a[4], v = +a[5]; if (c * v < 5e6 && !cols.has(sym)) continue;
    let r = cols.get(sym); if (!r) cols.set(sym, r = []); r.push(i, +a[1], +a[2], +a[3], c, c * v); }
  if (i % 300 === 0) console.log(d, cols.size, ((Date.now() - t0) / 1000 | 0) + "s", (process.memoryUsage().rss / 1e6 | 0) + "MB");
});
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, "dates.json"), JSON.stringify(dates));
const fd = fs.openSync(path.join(OUT, "bars.bin"), "w"), idx = []; let off = 0;
for (const [sym, r] of cols) { if (r.length < 6 * 80) continue; const b = Buffer.from(new Float32Array(r).buffer); fs.writeSync(fd, b); idx.push([sym, off, r.length / 6]); off += b.length; }
fs.closeSync(fd); fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(idx)); console.log(idx.length, "symbols", (off / 1e6 | 0) + "MB");
