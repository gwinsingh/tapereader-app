// How good is the split detection in lib.js? Compared with the archive's own split files. node splitcheck.js <dir> <archive>
const fs = require("fs"), L = require("./lib"), D = L.open(process.argv[2]); L.ruleOnly = true; let hit = 0, miss = 0, extra = 0, ms = [], ex = [];
for (const it of D.idx) { const f = process.argv[3] + "/splits/" + it[0] + ".json"; if (!fs.existsSync(f)) continue; const real = JSON.parse(fs.readFileSync(f)).filter(x => { const r = x.new_rate / x.old_rate; return r >= 1.25 || r <= 0.55; }), s = D.get(it), got = [];
  const liquid = new Set(); for (let k = 21; k < s.n; k++) { let av = 0; for (let j = k - 20; j < k; j++) av += s.v[j]; if (av / 20 > 2e7 && s.raw[k - 1] >= 5) liquid.add(D.dates[s.d[k]]); }
  for (let k = 1; k < s.n; k++) if (Math.abs(s.F[k - 1] / s.F[k] - 1) > 0.01) got.push(D.dates[s.d[k]]);
  for (const x of real) { if (x.ex_date <= D.dates[s.d[0]] || x.ex_date > D.dates[s.d[s.n - 1]] || !liquid.has(x.ex_date)) continue; if (got.includes(x.ex_date)) hit++; else { miss++; ms.push(it[0] + " " + x.ex_date + " " + x.old_rate + ":" + x.new_rate); } }
  for (const g of got) if (liquid.has(g) && !real.some(x => x.ex_date === g)) { extra++; ex.push(it[0] + " " + g); } }
console.log({ hit, miss, extra }, "\nmissed:", ms.slice(0, 15).join("; "), "\nextra:", ex.slice(0, 25).join("; "));
