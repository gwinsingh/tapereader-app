// Step 1: every daily bar of every US-listed common stock (delisted ones included), 2015-12 to 2026-12, packed into one binary file.
// Source: local archive of raw (as traded) daily bars, consolidated tape, from Alpaca. Read only. Output goes to the folder given as argument.
const fs = require("fs"), path = require("path"), z = require("zlib");
const BASE = "D:/workspace/historical-data/alpaca", OUT = process.argv[2];
const names = JSON.parse(fs.readFileSync(BASE + "/meta/names.json")), etf = new Set(JSON.parse(fs.readFileSync(BASE + "/meta/etf.json")).symbols);
const OK = new Set(["CS", "ADRC", "OS", "GDR", "NYRS"]);
// FB is kept by hand: the symbol belongs to a fund today. Records without a type (old delistings) count when they look like a plain share.
function keep(s) { if (s === "FB") return true; const r = names[s]; if (!r) return !etf.has(s) && /^[A-Z]{1,4}$/.test(s);
  return r.some((x) => OK.has(x.type)) || (r.every((x) => !x.type) && /^[A-Z]{1,4}$/.test(s) && !etf.has(s) && r.some((x) => (!x.delisted || x.delisted > "2016") && !/ETF|FUND|TRUST UNIT|ETN|WARRANT|PFD|NOTES/i.test(x.name || ""))); }
const cache = {}, S = {}, days = [];
for (const y of fs.readdirSync(BASE + "/1d")) for (const f of fs.readdirSync(path.join(BASE, "1d", y)).filter((x) => /csv\.gz$/.test(x))) days.push([f.slice(0, 10), path.join(BASE, "1d", y, f)]);
days.sort((a, b) => (a[0] < b[0] ? -1 : 1));
const grow = (T, a) => { const b = new T(a.length * 2); b.set(a); return b; };
let rows = 0;
days.forEach(([d, f], di) => {
  const t = z.gunzipSync(fs.readFileSync(f)).toString("latin1"); let i = t.indexOf("\n") + 1;
  while (i < t.length) { let e = t.indexOf("\n", i); if (e < 0) e = t.length; const p = t.slice(i, e).split(","); i = e + 1; const s = p[0]; if (!s) continue;
    if (cache[s] === undefined) cache[s] = keep(s); if (!cache[s]) continue;
    let q = S[s]; if (!q) q = S[s] = { n: 0, d: new Uint16Array(64), x: new Float32Array(64 * 5) };
    if (q.n === q.d.length) { q.d = grow(Uint16Array, q.d); q.x = grow(Float32Array, q.x); }
    const k = q.n * 5; q.d[q.n++] = di; q.x[k] = +p[1]; q.x[k + 1] = +p[2]; q.x[k + 2] = +p[3]; q.x[k + 3] = +p[4]; q.x[k + 4] = +p[5]; rows++; }
  if (di % 250 === 0) console.log(d, Object.keys(S).length, rows, Math.round(process.memoryUsage().rss / 1e6) + "MB");
});
const fd = fs.openSync(path.join(OUT, "bars.bin"), "w"), idx = {}; let off = 0;
for (const s in S) { const q = S[s]; let mx = 0; for (let i = 0; i < q.n; i++) mx = Math.max(mx, q.x[i * 5 + 3] * q.x[i * 5 + 4]); if (q.n < 30 || mx < 5e6) continue; // never traded $5m in a day
  const a = Buffer.from(q.d.buffer, 0, q.n * 2), b = Buffer.from(q.x.buffer, 0, q.n * 20); fs.writeSync(fd, a); fs.writeSync(fd, b); idx[s] = [off, q.n]; off += q.n * 22; }
fs.closeSync(fd); fs.writeFileSync(path.join(OUT, "bars.json"), JSON.stringify({ days: days.map((x) => x[0]), idx }));
console.log("symbols", Object.keys(idx).length, "bytes", off);
