// Shared helpers for the calculations in this folder: data loading, Black-Scholes, dates. Node 16, no packages.
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "data");
const iso = (t) => new Date(t * 1000).toISOString().slice(0, 10);
exports.D = D;
exports.csv = (f, col = 1) => { const m = new Map(); fs.readFileSync(path.join(D, f), "utf8").split(/\r?\n/).slice(1).forEach((l) => { const c = l.split(","); if (c.length < 2) return; const d = c[0].includes("/") ? c[0].slice(6) + "-" + c[0].slice(0, 2) + "-" + c[0].slice(3, 5) : c[0]; const v = parseFloat(c[col]); if (v > 0) m.set(d, v); }); return m; };
exports.yahoo = (f) => { const r = JSON.parse(fs.readFileSync(path.join(D, f), "utf8")).chart.result[0], q = r.indicators.quote[0]; return r.timestamp.map((t, i) => ({ d: iso(t), o: q.open[i], h: q.high[i], l: q.low[i], c: q.close[i] })).filter((b) => b.c); };
const N = exports.N = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804014327 * Math.exp(-x * x / 2); const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - p : p; };
exports.bs = (type, S, K, T, v, r = 0, q = 0) => { if (T <= 0) return { p: Math.max(0, type === "put" ? K - S : S - K), delta: type === "put" ? (S < K ? -1 : 0) : S > K ? 1 : 0 }; const s = v * Math.sqrt(T), a = (Math.log(S / K) + (r - q + v * v / 2) * T) / s, b = a - s, F = Math.exp(-q * T), G = Math.exp(-r * T); return type === "put" ? { p: K * G * N(-b) - S * F * N(-a), delta: -F * N(-a) } : { p: S * F * N(a) - K * G * N(b), delta: F * N(a) }; };
exports.iv = (type, P, S, K, T, r, q) => { let a = 0.01, b = 3; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; exports.bs(type, S, K, T, m, r, q).p > P ? (b = m) : (a = m); } return (a + b) / 2; };
exports.days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
exports.add = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
exports.q = (a, p) => { const s = a.slice().sort((x, y) => x - y), i = (s.length - 1) * p, l = Math.floor(i); return s[l] + (s[Math.min(l + 1, s.length - 1)] - s[l]) * (i - l); };
exports.mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
exports.fri3 = (y, m) => { const d = new Date(Date.UTC(y, m, 1)); const f = 1 + ((5 - d.getUTCDay() + 7) % 7) + 14; return new Date(Date.UTC(y, m, f)).toISOString().slice(0, 10); };
// last value on or before a date
exports.asof = (m) => { const k = [...m.keys()].sort(); return (d) => { let a = 0, b = k.length - 1; if (d < k[0]) return null; while (a < b) { const c = (a + b + 1) >> 1; k[c] <= d ? (a = c) : (b = c - 1); } return m.get(k[a]); }; };
