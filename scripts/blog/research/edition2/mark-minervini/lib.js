// Shared: read the cleaned bars, compute the template, walk a trade.
const fs = require("fs"), D = process.env.MMDATA;
const { days, I } = JSON.parse(fs.readFileSync(D + "/clean.json")), fd = fs.openSync(D + "/clean.bin", "r");
// False jumps in the file (a ticker used again by another company, reverse splits that the split list lacks), found by mark-cuban/0-jumps.js.
// With MM_FIX=1 such a series is cut at the jumps and only its longest clean stretch is returned.
const CUT = {}; if (process.env.MM_FIX) for (const [k, day] of JSON.parse(fs.readFileSync(__dirname + "/data/false-jumps.json")).cuts) (CUT[k] = CUT[k] || []).push(day);
function load(k) { const q = load0(k); if (!CUT[k]) return q; let best = [0, 0], st = 0; for (let i = 1; i <= q.n; i++) if (i === q.n || CUT[k].some((z) => q.d[i] >= z && q.d[i - 1] < z)) { if (i - st > best[1] - best[0]) best = [st, i]; st = i; }
  const r = { ...q, n: best[1] - best[0] }; for (const f of ["d", "o", "h", "l", "c", "v", "raw"]) r[f] = q[f].slice(best[0], best[1]); return r; }
function load0(k) { const [s, off, n] = I[k], b = Buffer.alloc(n * 26); fs.readSync(fd, b, 0, b.length, off); const ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length);
  const d = new Uint16Array(ab.slice(0, n * 2)), x = new Float32Array(ab.slice(n * 2, n * 22)), raw = new Float32Array(ab.slice(n * 22)); const o = new Float32Array(n), h = new Float32Array(n), l = new Float32Array(n), c = new Float32Array(n), v = new Float32Array(n);
  for (let i = 0; i < n; i++) { o[i] = x[i * 5]; h[i] = x[i * 5 + 1]; l[i] = x[i * 5 + 2]; c[i] = x[i * 5 + 3]; v[i] = x[i * 5 + 4]; } return { k, s, n, d, o, h, l, c, v, raw }; }
function sma(a, w) { const n = a.length, r = new Float32Array(n).fill(NaN); let s = 0; for (let i = 0; i < n; i++) { s += a[i]; if (i >= w) s -= a[i - w]; if (i >= w - 1) r[i] = s / w; } return r; }
function ext(a, w, sign) { const n = a.length, r = new Float32Array(n), q = []; let h = 0; for (let i = 0; i < n; i++) { while (q.length > h && sign * a[q[q.length - 1]] <= sign * a[i]) q.pop(); q.push(i); if (q[h] <= i - w) h++; r[i] = a[q[h]]; if (h > 5000) { q.splice(0, h); h = 0; } } return r; }
// bits: 0..6 = price conditions 1-7 in the order of the 2013 book; bit 8 = in the universe
function feats(q) { const { n, c, h, l, v, raw } = q, m50 = sma(c, 50), m150 = sma(c, 150), m200 = sma(c, 200), hi = ext(h, 252, 1), lo = ext(l, 252, -1), dv = new Float32Array(n), F = new Uint16Array(n), rs = new Float32Array(n).fill(NaN);
  for (let i = 0; i < n; i++) dv[i] = c[i] * v[i]; const dv50 = sma(dv, 50);
  for (let i = 252; i < n; i++) { let f = 0; if (c[i] > m150[i] && c[i] > m200[i]) f |= 1; if (m150[i] > m200[i]) f |= 2; if (m200[i] > m200[i - 22]) f |= 4; if (m50[i] > m150[i] && m50[i] > m200[i]) f |= 8; if (c[i] > m50[i]) f |= 16; if (c[i] >= 1.3 * lo[i]) f |= 32; if (c[i] >= 0.75 * hi[i]) f |= 64;
    if (raw[i] >= 12 && dv50[i] >= 2e7) f |= 256; F[i] = f; rs[i] = (2 * c[i]) / c[i - 63] + c[i] / c[i - 126] + c[i] / c[i - 189] + c[i] / c[i - 252]; }
  return { F, rs, m50, m200, m20: sma(c, 20), v50: sma(v, 50) }; }
// the base as seen on the evening of bar e (no later data)
function base(q, e) { const { h, l, v } = q, W = 130; let p = e - W + 1; for (let i = p; i <= e; i++) if (h[i] >= h[p]) p = i; if (e - p < 15) return null; const P = []; let H = p;
  for (;;) { let L = H; for (let i = H; i <= e; i++) if (l[i] <= l[L]) L = i; const dep = 1 - l[L] / h[H]; if (L > H && dep >= 0.03 && e - H >= 2) P.push([H, L, dep]); if (L >= e) break; let G = L + 1; for (let i = L + 1; i <= e; i++) if (h[i] >= h[G]) G = i; if (G >= e || G <= H) break; H = G; }
  if (!P.length) return null; const last = P[P.length - 1], prev = P[P.length - 2]; let a = 0; for (let i = e - 9; i <= e; i++) a += v[i]; return { P, pivot: h[last[0]], low: l[last[1]], n: P.length, dep: last[2], ratio: prev ? last[2] / prev[2] : 1, deepest: P[0][2], len: e - p, v10: a / 10 }; }
// stop first, target second, both by percentage from the entry; returns [R, bars held, reason]
function bracket(q, i0, entry, stop, target, max) { const { o, h, l, c, n } = q, R = entry - stop; for (let i = i0; i < Math.min(n, i0 + max); i++) { const first = i === i0; if (!first && o[i] <= stop) return [(o[i] - entry) / R, i - i0, "gap"]; if (l[i] <= stop) return [-1, i - i0, "stop"]; if (!first && o[i] >= target) return [(o[i] - entry) / R, i - i0, "target"]; if (h[i] >= target) return [(target - entry) / R, i - i0, "target"]; }
  const j = Math.min(n, i0 + max) - 1; return [(c[j] - entry) / R, j - i0, n <= i0 + max ? "end" : "time"]; }
module.exports = { days, I, load, sma, ext, feats, base, bracket, D };
