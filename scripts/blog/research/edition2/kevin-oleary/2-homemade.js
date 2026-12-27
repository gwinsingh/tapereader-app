// Two owners, the same cash. A holds the high-yield third of dividend payers and spends every dividend, never a share.
// B holds the whole market, reinvests, and each month sells just enough to spend the same dollars. No tax, no cost.
// node 2-homemade.js <folder with the French CSVs> [cpi.csv]
const fs = require("fs"), { M, S } = require("./1-dividends.js"), N = M.length;
const cpi = {}; if (process.argv[3] && fs.existsSync(process.argv[3])) for (const l of fs.readFileSync(process.argv[3], "utf8").split("\n")) { const m = /^(\d{4})-(\d\d)-\d\d,([\d.]+)/.exec(l); if (m) cpi[m[1] + m[2]] = +m[3]; }
const CP = (m) => { if (cpi[m]) return cpi[m]; const p = M[M.indexOf(m) - 1]; return p ? CP(p) : null; };
function run(i, j, a, b) { let A = 100, B = 100, cash = 0, dA = [], minB = 1, dead = null, y1 = 0, yl = 0; const pa = [], pb = [], cs = []; for (let k = i; k < j; k++) { const d = A * (S[a][k] - S[a + "P"][k]); A *= 1 + S[a + "P"][k]; B = B * (1 + S[b][k]) - d; if (B <= 0 && !dead) { dead = M[k]; B = 0; } cash += d; if (k < i + 12) y1 += d; if (k >= j - 12) yl += d; pa.push(A); pb.push(B); cs.push(d); } return { A, B, cash, y1, yl, dead, pa, pb, cs }; }
module.exports = { run, M, S, CP };
if (require.main !== module) return;
const ix = (m) => M.indexOf(m), f = (x) => x.toFixed(0);
for (const a of ["high", "payers"]) { console.log("\nA =", a);
  for (const s of ["192801", "192909", "195001", "196501", "196801", "197501", "198001", "199001", "200001", "200701", "200901", "201001", "201508", "201601"]) { const i = ix(s), r = run(i, N, a, "mkt"), c = CP(M[N - 1]) / CP(s); console.log(s, "A", f(r.A), "B", f(r.B), r.dead || "", "cash", f(r.cash), "first yr", r.y1.toFixed(1), "last yr", r.yl.toFixed(1), "| prices x", c.toFixed(1), "A real", f(r.A / c), "last cash real", (r.yl / c).toFixed(1)); }
  for (const L of [10, 20, 30]) { let n = 0, bw = 0, q = [], realCap = 0, realInc = 0, dead = 0; for (let i = 6; i + L * 12 <= N; i++) { const r = run(i, i + L * 12, a, "mkt"), c = CP(M[i + L * 12 - 1]) / CP(M[i]); n++; if (r.B > r.A) bw++; if (r.dead) dead++; q.push(r.B / r.A); if (r.A / c < 100) realCap++; if (r.yl / c < r.y1) realInc++; } q.sort((x, y) => x - y); console.log(L + " years, starts", n, "seller ends with more:", bw, (bw / n * 100).toFixed(0) + "%", "B/A 5%, median, 95%:", [0.05, 0.5, 0.95].map((p) => q[Math.floor(p * n)].toFixed(2)).join(" "), "| A's capital below start after inflation", (realCap / n * 100).toFixed(0) + "%", "| last year's cash buys less than first", (realInc / n * 100).toFixed(0) + "%", "ran out", dead); } }
// by start era, 20 years, A = high
for (const [u, v] of [["192801", "194912"], ["195001", "196912"], ["197001", "198912"], ["199001", "200611"]]) { let n = 0, b = 0; for (let i = ix(u); i <= ix(v) && i + 240 <= N; i++) { const r = run(i, i + 240, "high", "mkt"); n++; if (r.B > r.A) b++; } console.log("20 years, starts", u, v, n, "seller ahead", b, (b / n * 100).toFixed(0) + "%"); }
// control: B holds the very same shares, reinvested, and sells for the same cash: must tie
const S2 = S; { let i = 6, A = 100, B = 100; for (let k = i; k < N; k++) { const d = A * (S.high[k] - S.highP[k]); A *= 1 + S.highP[k]; B = B * (1 + S.high[k]) - d; } console.log("control, same shares:", A.toFixed(2), B.toFixed(2)); }
