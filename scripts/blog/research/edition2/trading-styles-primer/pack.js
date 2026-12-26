// node pack.js -> puts the bars (Yahoo five-minute and daily) and the 150 results (oneday.js) into interactive/trading-styles-primer-trade.js and -cover.js
const fs = require("fs"), B = __dirname + "/../../../"; const rows = JSON.parse(fs.readFileSync(__dirname + "/data/msft-5m-yahoo.json")).filter(r => r[0] < "2026-11-06"), one = JSON.parse(fs.readFileSync(__dirname + "/data/oneday.json"));
if (rows.length !== 156) throw rows.length; const five = rows.map(r => [r[1], r[2], r[3], r[4]]);
let day = JSON.parse(fs.readFileSync(B + "bars/MSFT_1d_2026-08-17_2026-11-27.json")).bars; const di = day.findIndex(b => b[0] === "2026-11-03"); day = day.slice(di - 54, di + 1).map(b => b.slice(1, 5));
// a plan: [r, fills], fill = [bar index in the two days, minute after 09:30 (or -1), price, quantity, why]
const W = { entry: 0, stop: 1, target: 2, add: 3, vwap: 4, close: 5, gap: 6 };
const plans = one.plans.map(p => { let fl = p.F.map(f => { let b = f[1] == null ? null : (f[0] ? 78 : 0) + Math.floor((f[1] - 570) / 5); if (b == null) { b = 78 + five.slice(78).findIndex(x => x[2] <= f[2]); } return [b, f[1] == null ? -1 : f[1] - 570, f[2], f[3], W[f[4]]]; }); return [p.r, fl]; });
const uniq = new Set(one.plans.map(p => JSON.stringify(p.F))); const rs = one.plans.map(p => p.r).sort((a, b) => a - b); const c = f => rs.filter(f).length;
console.log("plans", rs.length, "distinct", uniq.size, "worst", rs[0], "best", rs[149], "loss", c(r => r < -0.001), "zero", c(r => Math.abs(r) <= 0.001), "gain", c(r => r > 0.001), "median", rs[74], rs[75], "above 2R", c(r => r > 2));
const kept = one.plans.filter(p => p.o === 1 && p.r != null), sold = one.plans.filter(p => p.o === 0); const alive = kept.filter(p => p.F[p.F.length - 1][0] === 1); console.log("kept overnight", alive.length, "best of them", Math.max(...alive.map(p => p.r)), "| gains when kept", alive.filter(p => p.r > 0).length);
console.log("tight stop after breakout or at once", one.plans.filter(p => p.s === 1 && p.t < 2).every(p => p.r === -1));
const cnt = {}; rs.forEach(r => cnt[r.toFixed(2)] = (cnt[r.toFixed(2)] || 0) + 1); console.log(JSON.stringify(cnt));
const J = JSON.stringify; for (const m of ["trade", "cover"]) { const src = fs.readFileSync(__dirname + "/" + m + ".src.js", "utf8"); fs.writeFileSync(B + "interactive/trading-styles-primer-" + m + ".js", src.replace("/*FIVE*/", J(five)).replace("/*DAY*/", J(day)).replace("/*PLANS*/", J(plans)).replace("/*AVG*/", J(JSON.parse(fs.readFileSync(__dirname + "/data/many-summary.json")).avg.map(x => x.slice(0, 2))))); }
