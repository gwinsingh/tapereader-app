// Thorp's Table 1 (PNAS 47, 1961) turned into one straight-line rule: edge = full deck + sum of c(rank) x (share of the rank now - share in a full deck).
// Least squares on the ten altered decks of the table that take four cards out. node edge-fit.js
const T = [[1, -2.72], [2, 1.42], [3, 1.89], [4, 2.36], [5, 3.29], [6, 1.87], [7, 1.25], [8, .05], [9, -.91], [10, -2.15]], E0 = -.21, p0 = i => i === 10 ? 16 / 52 : 4 / 52;
const share = (n) => { const s = n.reduce((a, b) => a + b, 0); return n.map(x => x / s); }, full = [4, 4, 4, 4, 4, 4, 4, 4, 4, 16];
let c = new Array(10).fill(0); const X = T.map(([i]) => { const n = full.slice(); n[i - 1] -= 4; return share(n).map((p, j) => p - full[j] / 52); });
for (let it = 0; it < 400000; it++) { const g = new Array(10).fill(0); X.forEach((x, k) => { const e = x.reduce((s, v, j) => s + v * c[j], 0) - (T[k][1] - E0); x.forEach((v, j) => g[j] += e * v); }); c = c.map((v, j) => v - 20 * g[j]); }
const E = n => E0 + share(n).reduce((s, p, j) => s + c[j] * (p - full[j] / 52), 0); console.log("c =", JSON.stringify(c.map(x => +x.toFixed(2)))); T.forEach(([i, e]) => { const n = full.slice(); n[i - 1] -= 4; console.log("without four of rank", i, "paper", e, "rule", E(n).toFixed(2)); });
for (const q of [20, 24]) { const n = full.slice(); n[9] = q; console.log("tens", q, "paper", q === 20 ? 1.89 : 3.94, "rule", E(n).toFixed(2)); }
