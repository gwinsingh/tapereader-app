// Step 3: apply splits, join renamed companies (same SEC number, no gap in time or price), cut series at long gaps, keep names that ever qualify.
const fs = require("fs"), D = process.argv[2], names = JSON.parse(fs.readFileSync("D:/workspace/historical-data/alpaca/meta/names.json"));
const { days, idx } = JSON.parse(fs.readFileSync(D + "/bars.json")), splits = JSON.parse(fs.readFileSync(D + "/splits.json")), fd = fs.openSync(D + "/bars.bin", "r");
const pos = {}; days.forEach((d, i) => (pos[d] = i));
function load(s) { const [off, n] = idx[s], b = Buffer.alloc(n * 22); fs.readSync(fd, b, 0, b.length, off); const d = new Uint16Array(n), x = new Float32Array(n * 5); for (let i = 0; i < n; i++) d[i] = b.readUInt16LE(i * 2); for (let i = 0; i < n * 5; i++) x[i] = b.readFloatLE(n * 2 + i * 4); return { s: [s], n, d, x }; }
const ends = {}; // segments per symbol: [first day, last day, first open, last close]
const segs = {}; for (const s in idx) { const q = load(s), a = []; let st = 0; for (let i = 1; i <= q.n; i++) if (i === q.n || q.d[i] - q.d[i - 1] > 10) { a.push({ s, a: st, b: i, d0: q.d[st], d1: q.d[i - 1], o: q.x[st * 5], c: q.x[(i - 1) * 5 + 3] }); st = i; } segs[s] = a; }
const cik = (s) => (s === "FB" ? "0001326801" : ((names[s] || []).find((r) => r.cik) || {}).cik);
const byCik = {}; for (const s in segs) { const c = cik(s); if (c) (byCik[c] = byCik[c] || []).push(...segs[s]); }
let joined = 0; for (const c in byCik) { const L = byCik[c].sort((x, y) => x.d0 - y.d0); for (const e of L) { if (e.d1 >= days.length - 6) continue; const m = L.find((y) => y !== e && y.s !== e.s && !y.prev && y.d0 > e.d1 && y.d0 - e.d1 <= 4 && y.o / e.c > 0.7 && y.o / e.c < 1.4); if (m) { e.next = m; m.prev = e; joined++; } } }
const out = fs.openSync(D + "/clean.bin", "w"), I = []; let off = 0, cache = {};
for (const s in segs) for (const e of segs[s]) { if (e.prev) continue; const parts = []; let k = e; while (k) { parts.push(k); k = k.next; } const N = parts.reduce((a, p) => a + p.b - p.a, 0); if (N < 30) continue;
  const d = new Uint16Array(N), x = new Float32Array(N * 5); let j = 0; const sp = [];
  for (const p of parts) { const q = load(p.s); d.set(q.d.subarray(p.a, p.b), j); x.set(q.x.subarray(p.a * 5, p.b * 5), j * 5); j += p.b - p.a; for (const [day, f] of splits[p.s] || []) if (pos[day] > p.d0 && pos[day] <= p.d1) sp.push([pos[day], f]); }
  const raw = new Float32Array(N); for (let i = 0; i < N; i++) raw[i] = x[i * 5 + 3];
  for (const [day, f] of sp) for (let i = 0; i < N && d[i] < day; i++) { for (let k = 0; k < 4; k++) x[i * 5 + k] /= f; x[i * 5 + 4] *= f; }
  let q = 0, sum = 0; for (let i = 0; i < N; i++) { sum += x[i * 5 + 3] * x[i * 5 + 4]; if (i >= 50) sum -= x[(i - 50) * 5 + 3] * x[(i - 50) * 5 + 4]; if (i >= 251 && raw[i] >= 12 && sum / 50 >= 2e7) { q = 1; break; } }
  if (!q) continue; // never in the universe
  for (const [A, B] of [[d, N * 2], [x, N * 20], [raw, N * 4]]) fs.writeSync(out, Buffer.from(A.buffer, 0, B)); I.push([parts.map((p) => p.s).join(">"), off, N]); off += N * 26; }
fs.writeFileSync(D + "/clean.json", JSON.stringify({ days, I })); console.log("companies", I.length, "joined renames", joined, "bytes", off, "delisted before the end:", I.length);
