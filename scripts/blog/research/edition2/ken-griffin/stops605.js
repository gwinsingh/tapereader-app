#!/usr/bin/env node
// Review check: stop market orders in S&P 500 shares, October 2026. Usage: node stops605.js <dir>  (same folder as exec605.js; needs its cover.json for the list of S&P 500 shares)
// Prints cost from the middle price when the stop was triggered, what the middle price did in the five minutes after the fill, the range when shares are resampled, and the middle share of the index.
const rl = require("readline"), fs = require("fs"), path = require("path"), { spawn } = require("child_process"), D = process.argv[2];
const S = new Set(JSON.parse(fs.readFileSync(path.join(D, "cover.json"))).map((x) => x[0])); let seed = 7; const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
async function run(f) {
  const r = rl.createInterface({ input: spawn("unzip", ["-p", path.join(D, "d605", f + "202610.zip").replace(/\\/g, "/")]).stdout }); let H; const by = {}, sz = {};
  for await (const l of r) {
    const p = l.split("|"); if (!H) { H = {}; p.forEach((h, i) => (H[h.trim()] = i)); continue; }
    if (p[H.OrderType] !== "MXXNY" || p[H.OrderSize] === "200000") continue; const s = p[H.Symbol].replace(/[ \/]/, "."); if (!S.has(s)) continue;
    const g = (k) => +p[H[k]] || 0, sh = g("CvrdOrderExctdQty") + g("CvrdOrderExctdAwayQty"), m = g("ExctdOrderMidPtAvg"); if (!sh || !m) continue;
    const e = sh * g("AvgEffctvSprd") / 2, q = by[s] || (by[s] = [0, 0, 0]), z = sz[p[H.OrderSize]] || (sz[p[H.OrderSize]] = [0, 0]); q[0] += sh * m; q[1] += e; q[2] += sh * g("AvgRealSprd5min") / 2; z[0] += sh * m; z[1] += e;
  }
  const L = Object.values(by), tot = L.reduce((a, q) => a + q[0], 0), est = (i, P) => { let w = 0, d = 0; for (const q of P) { w += q[0]; d += q[i]; } return d / w * 1e5; };
  for (const i of [1, 2]) { const B = []; for (let b = 0; b < 1000; b++) B.push(est(i, L.map(() => L[Math.floor(rnd() * L.length)]))); B.sort((a, b) => a - b); console.log(f, i === 1 ? "paid, cents per $1,000" : "fill against the middle price five minutes later", est(i, L).toFixed(1), "95%", B[25].toFixed(1), B[975].toFixed(1)); }
  const per = L.map((q) => q[1] / q[0] * 1e5).sort((a, b) => a - b); console.log(f, "shares", L.length, "middle share", per[L.length >> 1].toFixed(1), "quartiles", per[L.length >> 2].toFixed(1), per[Math.floor(L.length * 0.75)].toFixed(1));
  console.log(f, "largest", Object.entries(by).sort((a, b) => b[1][0] - a[1][0]).slice(0, 5).map(([s, q]) => s + " " + (100 * q[0] / tot).toFixed(0) + "% of dollars, cost " + (q[1] / q[0] * 1e5).toFixed(0)).join("; "), "| by order size", Object.entries(sz).map(([k, z]) => k + ": " + (z[1] / z[0] * 1e5).toFixed(0)).join(" "));
}
(async () => { await run("HOOD"); await run("CHAS"); })();
