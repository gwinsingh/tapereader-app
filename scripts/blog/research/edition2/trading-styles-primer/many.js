// node --max-old-space-size=700 many.js <out folder> [minutes=18]  -> the same 150 plans on a random sample of gap mornings, 2016-2026
// The days are shuffled once (seed 1126) and worked through until the time is up, so the sample is random days, chosen before any result was seen.
// Universe, fixed before the run: every morning's saved 09:00 list of the 25 pre-market movers with the most pre-market money (no funds); kept when the gap is
// +3% to +60%, the last price >= $5 and pre-market dollar volume >= $5m. MSFT on 4 Nov 2026 (+3.1% at 09:00) is one of them.
const fs = require("fs"), z = require("zlib"), E = require("./engine"); const A = "D:/workspace/historical-data/", OUT = process.argv[2], LIMIT = +(process.argv[3] || 18) * 6e4, T0 = Date.now();
const days = []; for (let y = 2016; y <= 2026; y++) for (const f of fs.readdirSync(A + "alpaca/1d/" + y).sort()) days.push(f.slice(0, 10)); const nx = {}; days.forEach((d, i) => nx[d] = days[i + 1]);
const cache = {}; function daily(d) { if (!cache[d]) { const m = {}; z.gunzipSync(fs.readFileSync(`${A}alpaca/1d/${d.slice(0, 4)}/${d}.csv.gz`)).toString().split("\n").forEach(l => { const c = l.split(","); m[c[0]] = c; }); for (const k in cache) delete cache[k]; cache[d] = m; } return cache[d]; }
const spl = {}; function split(sym, d) { if (!(sym in spl)) { const f = `${A}alpaca/splits/${sym}.json`; try { spl[sym] = JSON.parse(fs.readFileSync(f)); } catch (e) { spl[sym] = []; } } const s = spl[sym].find(x => x.ex_date === d); return s ? s.new_rate / s.old_rate : 1; }
const N = E.PLANS.length, meta = [], chunks = []; let cand = 0, miss = 0, odd = 0;
let list = []; for (let y = 2016; y <= 2026; y++) for (const f of fs.readdirSync(A + "derived/premarket/" + y)) if (/^\d{4}-\d\d-\d\d\.json$/.test(f)) list.push([y, f]); list.sort((p, q) => p[1] < q[1] ? -1 : 1);
let sd = 1126; const rnd = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ (sd >>> 15), 1 | sd); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; for (let i = list.length - 1; i > 0; i--) { const k = Math.floor(rnd() * (i + 1)); [list[i], list[k]] = [list[k], list[i]]; }
let done = 0; for (const [y, f] of list) { if (Date.now() - T0 > LIMIT) break; done++;
    { let j; try { j = JSON.parse(fs.readFileSync(A + "derived/premarket/" + y + "/" + f)); } catch (e) { continue; } const d = j.date, d2 = nx[d]; if (!d2) continue;
    for (const r of j.rows || []) { if (!(r.gapPct >= 3 && r.gapPct <= 60 && r.last >= 5 && r.pmDollarVol >= 5e6)) continue; cand++;
      const p = `${A}alpaca/1m/${d.slice(0, 4)}/${d}/${r.sym}.csv.gz`; let B; try { B = z.gunzipSync(fs.readFileSync(p)).toString().split("\n").slice(1).filter(Boolean).map(l => l.split(",").map(Number)); } catch (e) { miss++; continue; }
      const P = E.prep(B); if (!P) { odd++; continue; } const c = daily(d2)[r.sym], k = split(r.sym, d2); let next = c ? { o: +c[1] * k, h: +c[2] * k, l: +c[3] * k, c: +c[4] * k } : null; const lc = P.B[P.B.length - 1][4]; if (next && (next.o / lc > 2.2 || next.o / lc < 0.35)) next = null;
      const a = new Float32Array(N * 3).fill(NaN); let any = 0; E.PLANS.forEach((pl, i) => { const x = E.run(P, pl, next); if (x) { a[i] = x.r; a[N + i] = x.cost; any = 1; const w = E.run(P, pl, next, { worst: 1 }); a[2 * N + i] = w.r; } });
      if (any) { meta.push([d, r.sym, +((P.H - P.L) / P.H * 100).toFixed(3), +P.H.toFixed(2), r.pmRvol, r.gapPct]); chunks.push(Buffer.from(a.buffer)); } } }
  if (done % 50 === 0) console.error(done, "of", list.length, "days", Math.round((Date.now() - T0) / 1000) + "s", "candidates", cand, "used", meta.length, "missing", miss, "short days", odd); }
fs.writeFileSync(OUT + "/many.bin", Buffer.concat(chunks)); fs.writeFileSync(OUT + "/many.meta.json", JSON.stringify({ days: done, of: list.length, cand, miss, odd, meta }));
