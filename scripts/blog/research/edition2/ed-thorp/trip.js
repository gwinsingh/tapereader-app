// Thorp's 1961 trip, played again by many perfect ten-counters. 20 hours at $50 to $500 with a $10,000 bankroll; the bet is full Kelly for the current count
// (bankroll × edge ÷ variance of a round: "a little less than the percentage expectation"), never under $50 or over $500 (Thorp 2003).
// Option lucky: the same sums, but following the count of another table, with the average gain of a round (0.9%) taken off: a player without an edge.
// Unknown and therefore varied: rounds per hour, how deep the deck is dealt, how well the count is kept.   node trip.js [trips]
const B = require("./blackjack.js"), fs = require("fs"), TR = +process.argv[2] || 10000;
function edges(cut) { const T = B.makeTable(cut, B.rng(7)), n = new Float64Array(41), s = new Float64Array(41); for (let i = 0; i < 12e6; i++) { T.need(); const k = Math.min(40, Math.round(T.t / 0.025)); n[k]++; s[k] += T.hand(); }
  // weighted straight line through the bins between 20% and 55% tens, for the rare ends
  let a = 0, b = 0, c = 0, d = 0, w = 0; for (let i = 8; i <= 22; i++) { const x = i * .025, y = s[i] / n[i], q = n[i]; w += q; a += q * x; b += q * y; c += q * x * x; d += q * x * y; } const m = (w * d - a * b) / (w * c - a * a), k = (b - m * a) / w; const line = t => m * t + k, raw = Array.from(n, (q, i) => (i >= 7 && i <= 19 && q > 20000 ? s[i] / q : line(i * .025)));
  return t => { const x = Math.min(39.99, t / .025), i = Math.floor(x); return raw[i] + (raw[i + 1] - raw[i]) * (x - i); }; } // measured edge by bin, straight between bins, the line where a bin is rare
const pc = (a, p) => a[Math.round(p * (a.length - 1))], rows = [];
function trips(o) { const T = B.makeTable(o.cut, B.rng(o.seed || 11)), OT = o.lucky ? B.makeTable(o.cut, B.rng(99)) : null, e = edges(o.cut), R = [], P = []; let old = 0.3, bets = 0, act = 0, big = 0, ruin = 0, low = 0;
  for (let i = 0; i < TR; i++) { let v = 10000, mn = 10000; const path = [0]; T.shuffle(); const n = (o.hours || 20) * o.hour; for (let h = 0; h < n; h++) { T.need(); const a = e(o.lucky ? old : T.t); old = OT ? (OT.need(), OT.hand(), OT.need(), OT.t) : 0; let bet = Math.min(500, Math.max(50, v * a / 1.286)); if (v < 50) { break; } bet = Math.min(bet, v); if (o.flat) bet = 50; bets++; act += bet; if (bet > 50) big++; { const r = T.hand(); v += bet * (o.lucky ? r - 0.009 : r); } if (v < mn) mn = v; if (o.paths && i < o.paths && (h + 1) % Math.round(n / 80) === 0) path.push(Math.round(v - 10000)); } R.push(v - 10000); if (v < 50) ruin++; if (mn <= 5000) low++; if (o.paths && i < o.paths) P.push(path); }
  const S = R.slice().sort((a, b) => a - b), m = S.reduce((a, b) => a + b, 0) / TR, sd = Math.sqrt(S.reduce((a, b) => a + (b - m) ** 2, 0) / TR);
  const r = { ...o, mean: Math.round(m), sd: Math.round(sd), p5: Math.round(pc(S, .05)), p50: Math.round(pc(S, .5)), p95: Math.round(pc(S, .95)), lose: +(100 * S.filter(x => x < 0).length / TR).toFixed(1), below11: +(100 * S.filter(x => x <= 11000).length / TR).toFixed(1), broke: +(100 * ruin / TR).toFixed(1), half: +(100 * low / TR).toFixed(1), avgBet: Math.round(act / bets), above50: +(100 * big / bets).toFixed(1) }; delete r.paths; console.log(JSON.stringify(r)); r.P = P; r.R = R; return r; }
if (require.main === module) {
  for (const hour of [60, 80, 100, 150]) for (const cut of [10, 18, 26]) trips({ hour, cut });
}
module.exports = { trips, edges };
