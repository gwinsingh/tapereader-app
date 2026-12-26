// Step 2: which overnight jumps are share splits? Archive files first, then Yahoo's split list, then (delisted names only) a cautious rule.
const fs = require("fs"), https = require("https"), D = process.argv[2], BASE = "D:/workspace/historical-data/alpaca";
const { days, idx } = JSON.parse(fs.readFileSync(D + "/bars.json")), fd = fs.openSync(D + "/bars.bin", "r");
const NICE = [2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30, 40, 50, 1.5, 1.25, 4 / 3];
const cand = {}; let nU = 0;
for (const s in idx) { const [off, n] = idx[s], b = Buffer.alloc(n * 22); fs.readSync(fd, b, 0, b.length, off); const x = (i, k) => b.readFloatLE(n * 2 + (i * 5 + k) * 4), d = (i) => b.readUInt16LE(i * 2);
  let q = 0, sum = 0; const w = []; for (let i = 0; i < n; i++) { const v = x(i, 3) * x(i, 4); w.push(v); sum += v; if (i >= 50) sum -= w[i - 50]; if (i >= 49 && x(i, 3) >= 10 && sum / 50 >= 1e7) { q = 1; break; } }
  if (!q) continue; nU++;
  for (let i = 1; i < n; i++) { const r = x(i, 0) / x(i - 1, 3); if (!(r < 0.83 || r > 1.45) || d(i) - d(i - 1) > 10) continue; let m = 0; for (let k = Math.max(0, i - 20); k < i; k++) m += w[k] || x(k, 3) * x(k, 4); m /= Math.min(20, i);
    const nice = NICE.map((a) => (r < 1 ? a : 1 / a)).sort((a, b) => Math.abs(Math.log(a * r)) - Math.abs(Math.log(b * r)))[0];
    (cand[s] = cand[s] || []).push({ i, day: days[d(i)], r: +r.toFixed(4), nice, err: +Math.abs(Math.log(nice * r)).toFixed(3), rv: +((x(i, 3) * x(i, 4)) / m).toFixed(2) }); } }
console.log("names that ever qualify:", nU, "with a jump:", Object.keys(cand).length);
const get = (u) => new Promise((ok) => { const q = https.get(u, { headers: { "user-agent": "Mozilla/5.0" }, timeout: 15000 }, (r) => { let t = ""; r.on("data", (c) => (t += c)); r.on("end", () => ok([r.statusCode, t])); }); q.on("error", () => ok([0, ""])); q.on("timeout", () => { q.destroy(); }); });
(async () => {
  const out = {}, src = { file: 0, yahoo: 0, rule: 0 }; let web = 0; const list = Object.keys(cand);
  let at = 0, done = 0; const work = async () => { while (at < list.length) { const s = list[at++], c = cand[s], f = `${BASE}/splits/${s}.json`; let sp = null, how;
    if (fs.existsSync(f)) { sp = JSON.parse(fs.readFileSync(f)).map((x) => [x.ex_date, x.new_rate / x.old_rate]); how = "file"; }
    else if (c.some((x) => x.err < 0.13)) { web++; const [code, t] = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${s.replace(".", "-")}?period1=1448928000&period2=1798200000&interval=1mo&events=split`);
      if (code === 200) { try { const j = JSON.parse(t).chart.result[0], first = j.timestamp ? j.timestamp[0] * 1000 : Infinity, ev = (j.events && j.events.splits) || {}; if (c.every((x) => Date.parse(x.day) > first)) { sp = Object.values(ev).map((e) => [new Date(e.date * 1000).toISOString().slice(0, 10), e.numerator / e.denominator]); how = "yahoo"; } } catch (e) {} }
      await new Promise((r) => setTimeout(r, 60)); }
    if (++done % 250 === 0) console.log(done);
    for (const x of c) { let hit = null; if (sp) { const m = sp.find(([d, k]) => Math.abs(Date.parse(d) - Date.parse(x.day)) < 4 * 864e5 && Math.abs(Math.log(k * x.r)) < 0.35); if (m) hit = m[1]; }
      else if (x.err < 0.035 && x.rv < 2.5 && (x.nice >= 1.45 || x.nice < 0.7)) { hit = x.nice; how = "rule"; }
      if (hit) { (out[s] = out[s] || []).push([x.day, +hit.toFixed(6)]); src[how]++; } } } };
  await Promise.all(Array.from({ length: 6 }, work));
  fs.writeFileSync(D + "/splits.json", JSON.stringify(out)); console.log("splits found", src, "web calls", web);
})();
