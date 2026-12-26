#!/usr/bin/env node
// What a market order and a stop order cost, October 2026, from the first public reports under the amended Rule 605.
// Usage: node exec605.js <dir>    <dir>/d605/{HOOD,CHAS,ETMM,NITE,JNST}202610.zip and <dir>/uni/{spy,spmd,spsm}/ (unzipped SPDR holdings), uni/nt.txt (Nasdaq symbol list)
// Sources: public.s3.com/rule605/{hood,chas,etmm}, virtu.com and janestreet.com Rule 605 pages; ssga.com holdings files; nasdaqtrader.com symbol directory.
// Definitions: effective spread = twice the distance between the fill and the midpoint of the best bid and offer when the order arrived. Half of it is the cost of one order.
// Every average is weighted by dollars (executed shares x average midpoint) unless it says share-weighted. Orders of $200,000 and more are left out, as in the reports' own totals.
const fs = require("fs"), path = require("path"), rl = require("readline"), { spawn } = require("child_process");
const D = process.argv[2];
function holdings(x) {
  const ss = fs.readFileSync(path.join(D, "uni", x, "xl", "sharedStrings.xml"), "utf8").split("<si").slice(1).map((s) => (s.match(/<t[^>]*>([^<]*)/g) || []).map((t) => t.replace(/<t[^>]*>/, "")).join(""));
  const wd = path.join(D, "uni", x, "xl", "worksheets"), sh = fs.readFileSync(path.join(wd, fs.readdirSync(wd).filter((f) => /xml$/.test(f))[0]), "utf8"), out = [];
  for (const r of sh.split("<row").slice(1)) { const b = r.match(/<c r="B\d+"[^>]*t="s"[^>]*><v>(\d+)</) ; if (b) { const t = ss[+b[1]]; if (/^[A-Z]{1,5}(\.[A-Z])?$/.test(t)) out.push(t); } }
  return out;
}
const group = {}, etf = {}, known = {};
for (const l of fs.readFileSync(path.join(D, "uni", "nt.txt"), "utf8").split(/\r?\n/).slice(1)) { const c = l.split("|"); if (c.length < 8) continue; known[c[1]] = c[2]; if (c[5] === "Y") etf[c[1]] = 1; }
const cnt = {}; for (const [x, g] of [["spsm", "S&P 600"], ["spmd", "S&P 400"], ["spy", "S&P 500"]]) { const h = holdings(x).filter((t) => known[t] && !etf[t]); cnt[g] = h.length; h.forEach((t) => (group[t] = g)); }
console.log("names in the holdings files", JSON.stringify(cnt));
const G = (s) => { const t = s.replace(/[ \/]/, "."); return group[t] || (etf[t] ? "ETF" : known[t] && !/warrant|right|unit|preferred|depositary shares|notes|debenture/i.test(known[t]) ? "Other companies" : "Rest"); };
const n = (x) => (x === "" || x == null ? NaN : +x), z = () => ({ usd: 0, sh: 0, ord: 0, eff: 0, quo: 0, pi: 0, out: 0, real: 0, rusd: 0, outsh: 0, pish: 0, eShare: 0, bad: 0 });
function read(firm) { return new Promise((ok) => {
  const f = path.join(D, "d605", firm + "202610.zip"), p = spawn("unzip", ["-p", f.replace(/\\/g, "/"), firm + "202610.txt"]), R = rl.createInterface({ input: p.stdout }), agg = {}, cell = {}; let H;
  R.on("line", (l) => {
    const c = l.split("|"); if (!H) { H = {}; c.forEach((h, i) => (H[h.trim()] = i)); return; }
    const g = (k) => n(c[H[k]]), type = c[H.OrderType], size = c[H.OrderSize], lot = c[H.LotSizeFlag], sym = c[H.Symbol];
    if ((type !== "MXXNN" && type !== "MXXNY") || size === "200000") return;
    const sh = (g("CvrdOrderExctdQty") || 0) + (g("CvrdOrderExctdAwayQty") || 0), mid = g("ExctdOrderMidPtAvg"), eff = g("AvgEffctvSprd"), quo = g("ExctdOrderAvgQuotSprd"); if (!(sh > 0) || !(mid > 0) || !isFinite(eff) || !isFinite(quo)) return;
    const usd = sh * mid, bad = Math.abs(eff) / mid > 0.5 || quo / mid > 0.5 || quo < 0; const gr = G(sym);
    for (const key of [[type, gr, "all"], [type, gr, size], [type, gr, "lot " + lot], [type, "All", "all"], [type, "All", "lot " + lot]].map((x) => x.join("|"))) {
      const a = agg[key] || (agg[key] = z()); if (bad) { a.bad += usd; continue; }
      a.usd += usd; a.sh += sh; a.ord += g("CvrdOrderCnt"); a.eff += sh * eff / 2; a.quo += sh * quo / 2; a.pi += (g("ExctdPIOrdersQty") || 0) * (g("ExctdPIOrdWghtdAvgAmtPerShare") || 0); a.pish += g("ExctdPIOrdersQty") || 0;
      a.outsh += g("ExctdOrderOutQuotQty") || 0; a.out += (g("ExctdOrderOutQuotQty") || 0) * (g("ExctdOutQuotOrdWghtdAvgAmt") || 0); a.eShare += sh * eff / mid;
      const r = g("AvgRealSprd1min"); if (isFinite(r)) { a.real += sh * r / 2; a.rusd += usd; }
    }
    if (!bad) { const k = type + "|" + sym + "|" + size + "|" + lot, q = cell[k] || (cell[k] = [0, 0, 0, gr]); q[0] += usd; q[1] += sh * eff / 2; q[2] += sh * quo / 2; }
  });
  R.on("close", () => ok({ agg, cell })); }); }
(async () => {
  const GR = ["S&P 500", "S&P 400", "S&P 600", "Other companies", "ETF", "Rest", "All"], out = {}, cells = {};
  for (const f of ["HOOD", "CHAS", "ETMM", "NITE", "JNST"]) {
    const { agg, cell } = await read(f); cells[f] = cell; out[f] = agg; console.log("\n=== " + f);
    console.log("type  group            size     $m        orders   avg$   c/$1000: half-quote  paid   improved  outside  realized1m  E/Q%   c/share paid  quoted   price  sh-w eff bp  %sh improved %sh outside badUSD%");
    for (const t of ["MXXNN", "MXXNY"]) for (const g of GR) for (const s of ["all", "0", "250", "1000", "5000", "10000", "20000", "50000", "lot FRACT", "lot ODD", "lot ROUND"]) {
      const a = agg[[t, g, s].join("|")]; if (!a || !a.usd || (g === "Rest" && s !== "all") || (g === "All" && /^\d/.test(s))) continue; if (t === "MXXNY" && /^\d/.test(s)) continue;
      const k = (x) => (x / a.usd * 1e5).toFixed(2).padStart(7); // cents per $1,000
      console.log(t === "MXXNN" ? "mkt " : "stop", g.padEnd(16), s.padEnd(9), (a.usd / 1e6).toFixed(0).padStart(7), String(a.ord).padStart(10), (a.usd / a.ord).toFixed(0).padStart(6), k(a.quo), k(a.eff), k(a.pi), k(a.out), (a.real / a.rusd * 1e5).toFixed(2).padStart(7), (100 * a.eff / a.quo).toFixed(0).padStart(5), (100 * a.eff / a.sh).toFixed(3).padStart(8), (100 * a.quo / a.sh).toFixed(3).padStart(8), (a.usd / a.sh).toFixed(2).padStart(8), (1e4 * a.eShare / a.sh).toFixed(2).padStart(7), (100 * a.pish / a.sh).toFixed(1).padStart(6), (100 * a.outsh / a.sh).toFixed(1).padStart(6), (100 * a.bad / (a.usd + a.bad)).toFixed(2)); }
  }
  // Same share, same order size, same lot type: two brokers, two wholesalers
  for (const [x, y] of [["HOOD", "CHAS"], ["NITE", "ETMM"], ["NITE", "JNST"]]) for (const t of ["MXXNN", "MXXNY"]) {
    const A = cells[x], B = cells[y], r = {};
    for (const k in A) { if (k.indexOf(t) !== 0 || !B[k]) continue; const a = A[k], b = B[k]; for (const [nm, w] of [["w=" + x, a[0]], ["w=" + y, b[0]], ["w=min", Math.min(a[0], b[0])]]) for (const g of [a[3], "All"]) { const q = r[g + "|" + nm] || (r[g + "|" + nm] = [0, 0, 0, 0, 0, 0]); q[0] += w; q[1] += w * a[1] / a[0]; q[2] += w * b[1] / b[0]; q[3] += w * a[2] / a[0]; q[4] += w * b[2] / b[0]; q[5]++; } }
    console.log("\nmatched " + t + " " + x + " against " + y + ": cents per $1,000, one way (paid x, paid y, half-quote x, half-quote y, cells, $m weight)");
    for (const k of Object.keys(r).sort()) { const q = r[k]; console.log(k.padEnd(28), [1, 2, 3, 4].map((i) => (q[i] / q[0] * 1e5).toFixed(2).padStart(7)).join(" "), String(q[5]).padStart(6), (q[0] / 1e6).toFixed(0)); }
  }
  // Share by share: in how many shares did the second broker fill cheaper, and how sure is the average gap (shares resampled 1,000 times)
  { const A = cells.HOOD, C = cells.CHAS; for (const t of ["MXXNN", "MXXNY"]) for (const g of ["S&P 500", "S&P 400", "S&P 600", "Other companies", "ETF"]) for (const nofr of [0, 1]) { const by = {};
    for (const k in A) { const p = k.split("|"); if (p[0] !== t || !C[k] || A[k][3] !== g || (nofr && p[3] === "FRACT")) continue; const w = Math.min(A[k][0], C[k][0]), q = by[p[1]] || (by[p[1]] = [0, 0, 0]); q[0] += w; q[1] += w * A[k][1] / A[k][0]; q[2] += w * C[k][1] / C[k][0]; }
    const L = Object.values(by), win = L.filter((q) => q[2] < q[1]).length; let s = 7; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647), B = []; for (let i = 0; i < 1000; i++) { let w = 0, d = 0; for (let j = 0; j < L.length; j++) { const q = L[Math.floor(rnd() * L.length)]; w += q[0]; d += q[1] - q[2]; } B.push(d / w * 1e5); } B.sort((a, b) => a - b); const w = L.reduce((a, q) => a + q[0], 0), d = L.reduce((a, q) => a + q[1] - q[2], 0) / w * 1e5;
    console.log("by share", t, g, nofr ? "without fractional" : "all lots", "shares", L.length, "cheaper at Schwab", win, "gap c per $1,000", d.toFixed(2), "95%", B[25].toFixed(2), B[975].toFixed(2)); } }
  // For the cover: every S&P 500 share at Robinhood, market orders: half the quoted spread and the price paid above the midpoint, in tenths of a basis point
  { const by = {}; for (const k in cells.HOOD) { const c = cells.HOOD[k], p = k.split("|"); if (p[0] !== "MXXNN" || c[3] !== "S&P 500") continue; const q = by[p[1]] || (by[p[1]] = [0, 0, 0]); q[0] += c[0]; q[1] += c[1]; q[2] += c[2]; }
    const L = Object.entries(by).map(([s, q]) => [s, Math.round(q[2] / q[0] * 1e5), Math.round(q[1] / q[0] * 1e5)]).sort((a, b) => a[1] - b[1]); fs.writeFileSync(path.join(D, "cover.json"), JSON.stringify(L)); console.log("cover", L.length, "narrowest", L[0], "middle", L[L.length >> 1], "widest", L[L.length - 1], "beyond the quote", L.filter((x) => x[2] > x[1]).length); }
  fs.writeFileSync(path.join(D, "exec605.json"), JSON.stringify(out));
})();
