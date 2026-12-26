#!/usr/bin/env node
// Price charts from real bars, for posts. Works with the figure kind "price" (lib/price.js).
//
//   node scripts/blog/research/trader-styles/chart.js --bars SYMBOL FROM TO [INTERVAL]
//       Print the bars (date, open, high, low, close, change, volume, volume against its 50-bar average, the moving
//       averages), to find the dates and prices a chart or a sentence needs. Nothing is stored.
//       INTERVAL: 1d (default), 1wk, 1mo, 60m, 30m, 15m, 5m, 1m. Dates are YYYY-MM-DD. Index symbols: ^GSPC, ^IXIC, ^DJI, ^VIX.
//   node scripts/blog/research/trader-styles/chart.js --fetch posts/<file>.md [--force]
//       For every "price" figure in the post: download its bars into scripts/blog/bars/ (once), then print each chart's
//       marks with the bar they sit on. Run it after adding or changing a price figure, before the build check.
//   node scripts/blog/research/trader-styles/chart.js --check posts/<file>.md [--refetch]
//       The reviewer's view: every price figure with its marks, levels and spans resolved against the stored bars.
//       --refetch also downloads the bars again and reports any bar that differs from the stored copy.
//
// Data: the Yahoo Finance chart endpoint. Daily bars for listed companies and indexes (the S&P 500 from 1927, closing
// prices only before 1962); nothing for delisted companies. Intraday: 5m, 15m, 30m for the last 60 days, 60m for two
// years, 1m for the last 30 days. Stock prices are stored as they traded at the time: later share splits are undone.
const fs = require("fs");
const os = require("os");
const path = require("path");
const https = require("https");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const price = require("../../lib/price");

const CACHE = path.join(os.tmpdir(), "tr-blog-yahoo-cache");
const DAY = 86400;
const ts = (d) => Math.floor(Date.parse(d + "T00:00:00Z") / 1000);
const iso = (t) => new Date(t * 1000).toISOString().slice(0, 10);

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { "User-Agent": "Mozilla/5.0 (research-notes chart helper)", Accept: "application/json" }, timeout: 30000 }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (c) => (body += c));
      res.on("end", () => (res.statusCode === 200 ? resolve(body) : reject(new Error("HTTP " + res.statusCode + " " + body.slice(0, 160)))));
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}
async function getJson(url, fresh) {
  fs.mkdirSync(CACHE, { recursive: true });
  const f = path.join(CACHE, crypto.createHash("sha1").update(url).digest("hex") + ".json");
  if (!fresh && fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < 12 * 3600e3) return JSON.parse(fs.readFileSync(f, "utf8"));
  let body;
  try { body = await httpGet(url); } catch (e) {
    try { body = execFileSync("curl", ["-s", "--max-time", "30", "-A", "Mozilla/5.0", url], { encoding: "utf8", maxBuffer: 64e6 }); } catch (e2) { throw new Error(`download failed (${e.message}): ${url}`); }
  }
  const j = JSON.parse(body);
  if (!j.chart || j.chart.error || !j.chart.result) throw new Error(`Yahoo: ${j.chart && j.chart.error ? j.chart.error.description : "no result"} (${url})`);
  fs.writeFileSync(f, body);
  return j;
}
const yurl = (sym, p1, p2, iv, extra) => `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?period1=${p1}&period2=${p2}&interval=${iv}${extra || ""}`;

// rows {t (unix), o, h, l, c, v} with holes removed; a missing open takes the previous close
function rows(j) {
  const r = j.chart.result[0], q = r.indicators.quote[0], out = [];
  (r.timestamp || []).forEach((t, i) => {
    const c = q.close[i];
    if (c == null) return;
    const prev = out.length ? out[out.length - 1].c : c;
    const o = q.open[i] ? q.open[i] : prev, h = Math.max(q.high[i] || c, o, c), l = Math.min(q.low[i] || c, o, c);
    out.push({ t, o, h, l, c, v: q.volume[i] || 0 });
  });
  return { rows: out, off: r.meta.gmtoffset || 0, tz: r.meta.exchangeTimezoneName || "", name: r.meta.longName || r.meta.shortName || "" };
}

async function daily(sym, from, to, fresh) {
  const j = await getJson(yurl(sym, ts(from), ts(to) + DAY, "1d"), fresh);
  const R = rows(j);
  return { name: R.name, bars: R.rows.map((b) => ({ k: iso(b.t + R.off), o: b.o, h: b.h, l: b.l, c: b.c, v: b.v })).filter((b) => b.k >= from && b.k <= to) };
}
async function splitsAfter(sym, from) {
  const now = Math.floor(Date.now() / 1000);
  if (ts(from) >= now - DAY) return [];
  let j;
  try { j = await getJson(yurl(sym, ts(from), now, "3mo", "&events=split")); } catch (e) { return []; }
  const ev = (j.chart.result[0].events || {}).splits || {};
  return Object.keys(ev).map((k) => ({ d: iso(ev[k].date), f: ev[k].numerator / ev[k].denominator, r: ev[k].splitRatio })).filter((s) => s.d > from).sort((a, b) => (a.d < b.d ? -1 : 1));
}
function weekKey(k) { const d = new Date(k + "T00:00:00Z"); const m = new Date(d.getTime() - ((d.getUTCDay() + 6) % 7) * 864e5); return m.toISOString().slice(0, 10); }
function aggregate(bars, iv) {
  if (iv === "1d") return bars;
  const out = [];
  let cur = null, tag = "";
  bars.forEach((b) => {
    const g = iv === "1wk" ? weekKey(b.k) : b.k.slice(0, 7);
    if (g !== tag) { tag = g; cur = { k: b.k, o: b.o, h: b.h, l: b.l, c: b.c, v: 0 }; out.push(cur); }
    cur.h = Math.max(cur.h, b.h); cur.l = Math.min(cur.l, b.l); cur.c = b.c; cur.v += b.v;
  });
  return out;
}

// everything a chart needs: window bars and warm-up bars at the chart's interval, prices as traded at the time
async function gather(s, fresh) {
  const iv = s.interval || "1d", mins = price.INTRADAY[iv];
  let all, name = "";
  if (mins) {
    const warmDays = { "1m": 3, "2m": 4, "5m": 9, "15m": 20, "30m": 40, "60m": 80 }[iv];
    const j = await getJson(yurl(s.symbol, ts(s.from) - warmDays * DAY, ts(s.to) + DAY, iv), fresh);
    const R = rows(j);
    name = R.name;
    all = R.rows.map((b) => { const d = new Date((b.t + R.off) * 1000).toISOString(); return { k: d.slice(0, 10) + " " + d.slice(11, 16), o: b.o, h: b.h, l: b.l, c: b.c, v: b.v }; })
      .filter((b) => b.k.slice(11) >= "09:30" && b.k.slice(11) < "16:00");
  } else {
    const warmDays = iv === "1d" ? 480 : iv === "1wk" ? 1600 : 6200;
    const start = iso(Math.max(ts(s.from) - warmDays * DAY, ts("1927-12-30")));
    const d = await daily(s.symbol, start, s.to, fresh);
    name = d.name;
    all = aggregate(d.bars, iv);
  }
  const inWin = (k) => k.slice(0, 10) >= s.from && k.slice(0, 10) <= s.to;
  // a weekly or monthly bar belongs to the window by its first trading day, with the week or month of "from" included
  const first = mins || iv === "1d" ? s.from : iv === "1wk" ? weekKey(s.from) : s.from.slice(0, 7) + "-01";
  const win = all.filter((b) => b.k.slice(0, 10) >= first && b.k.slice(0, 10) <= s.to), warm = all.filter((b) => b.k.slice(0, 10) < first);
  if (!win.length) throw new Error(`no bars for ${s.symbol} ${iv} between ${s.from} and ${s.to}`);
  const sp = /^\^/.test(s.symbol) ? [] : await splitsAfter(s.symbol, mins ? s.from : first);
  const later = sp.filter((x) => x.d > s.to), inside = sp.filter((x) => x.d <= s.to);
  const factor = later.reduce((a, x) => a * x.f, 1);
  const dp = Math.max.apply(null, win.map((b) => b.h)) * factor < 2 ? 4 : 2;
  const P = (v) => +(v * factor).toFixed(dp), Vv = (v) => Math.round(v / factor);
  const flat = win.filter((b) => b.h === b.l).length / win.length;
  const out = {
    symbol: s.symbol, name, interval: iv, from: s.from, to: s.to, fetched: new Date().toISOString().slice(0, 10), source: "Yahoo Finance chart endpoint",
    factor, splitsAfter: later.map((x) => `${x.d} ${x.r}`), splitsInside: inside.map((x) => x.d), closeOnly: flat >= 0.9,
    warm: warm.map((b) => [P(b.c), Vv(b.v)]), bars: win.map((b) => [b.k, P(b.o), P(b.h), P(b.l), P(b.c), Vv(b.v)]),
  };
  if (s.compare) {
    const c = await gather({ symbol: s.compare, from: s.from, to: s.to, interval: iv }, fresh);
    const by = {};
    c.bars.forEach((b) => { by[b[0]] = b[4]; });
    out.cmp = { symbol: s.compare, bars: out.bars.map((b) => by[b[0]] || null) };
  }
  return out;
}

function specsIn(file) {
  // figures inside a fold carry "> " in front of every line
  const text = fs.readFileSync(file, "utf8").replace(/^> ?/gm, "");
  if (/\.json$/.test(file)) return [].concat(JSON.parse(text));
  const out = [];
  text.replace(/```figure\r?\n([\s\S]*?)```/g, (m, json) => { let s; try { s = JSON.parse(json); } catch (e) { out.push({ bad: e.message, n: out.length + 1 }); return ""; } s._n = out.length + 1; out.push(s); return ""; });
  return out;
}
const pad = (v, w) => String(v).padStart(w);
const fx = (v, dp) => (v == null ? "" : v.toFixed(dp));

function describe(s, file) {
  const D = price.load(s);
  if (D.dateShift) console.log(`  (dates before ${D.dateShift[0]} are shifted by ${D.dateShift[1]} day as the figure asks; the stored file keeps the source's stamps)`);
  const t = price.resolve(s);
  const idxOf = {}; t.x.forEach((lab, i) => { idxOf[lab] = i; });
  console.log(`\nFigure ${s._n || "?"}: ${t.title}`);
  console.log(`  ${s.symbol} ${D.interval}, ${D.bars[0][0]} to ${D.bars[D.bars.length - 1][0]}, ${D.bars.length} bars${D.closeOnly ? ", CLOSING PRICES ONLY (drawn as a line)" : ""}${D.factor !== 1 ? `, as traded (x${+D.factor.toFixed(4)} against today's adjusted prices; later splits: ${D.splitsAfter.join("; ")})` : ""}${D.splitsInside.length ? `, split inside the window on ${D.splitsInside.join(", ")}` : ""}`);
  if (D.bars.length > 260) console.log(`  NOTE: ${D.bars.length} bars is dense on a phone; consider weekly bars or a shorter window.`);
  if (t.sub) console.log(`  sub:  ${t.sub}`);
  const wc = D.warm.map((w) => w[0]), wv = D.warm.map((w) => w[1]), C = D.bars.map((b) => b[4]), V = D.bars.map((b) => b[5]);
  const intraday = !!price.INTRADAY[D.interval];
  const avgs = intraday ? [["ema9", price.ema(wc, C, 9)], ["ema20", price.ema(wc, C, 20)]] : [["ema9", price.ema(wc, C, 9)], ["ema20", price.ema(wc, C, 20)], ["sma50", price.sma(wc, C, 50)], ["sma200", price.sma(wc, C, 200)]];
  const va = price.sma(wv, V, 50);
  t.marks.forEach((m, k) => {
    const i = m[0], b = D.bars[i], prev = i ? C[i - 1] : wc[wc.length - 1];
    console.log(`  ${String.fromCharCode(97 + k)}  ${b[0]}  O ${b[1]}  H ${b[2]}  L ${b[3]}  C ${b[4]}  V ${b[5]}  [${m[1]}] ${m[2]}${m[4] != null ? `  (ring at ${m[4]})` : ""}`);
    console.log(`       on that bar: change ${prev ? ((b[4] / prev - 1) * 100).toFixed(1) + "%" : "n/a"}${!intraday && va[i] ? `, volume ${(b[5] / va[i]).toFixed(1)}x its 50-bar average` : ""}; ${avgs.map((q) => q[0] + " " + (q[1][i] == null ? "n/a" : q[1][i].toFixed(2) + (b[4] >= q[1][i] ? " (close above)" : " (close below)"))).join(", ")}`);
  });
  for (let k = 1; k < t.marks.length; k++) if (t.marks[k][0] < t.marks[k - 1][0]) console.log(`  NOTE: mark ${String.fromCharCode(97 + k)} is earlier than the mark before it; letters should run in time order.`);
  t.panels[0].levels.forEach((l) => console.log(`  level ${l[0]}  "${l[1]}"${l[2] != null ? `  from ${D.bars[l[2]][0]} to ${D.bars[l[3]][0]}` : ""}`));
  (t.spans || []).forEach((q) => console.log(`  span ${D.bars[q[0]][0]} to ${D.bars[q[1]][0]} (${q[1] - q[0] + 1} bars)  "${q[2]}"`));
  if (t.note) console.log(`  note: ${t.note}`);
}

async function main() {
  const a = process.argv.slice(2);
  if (a[0] === "--bars") {
    const s = { symbol: a[1], from: a[2], to: a[3], interval: a[4] || "1d" };
    if (!s.symbol || !s.from || !s.to) throw new Error("usage: --bars SYMBOL FROM TO [INTERVAL]");
    const D = await gather(s);
    const wc = D.warm.map((w) => w[0]), wv = D.warm.map((w) => w[1]), C = D.bars.map((b) => b[4]), V = D.bars.map((b) => b[5]);
    const intraday = !!price.INTRADAY[s.interval];
    const m = intraday ? [["ema9", price.ema(wc, C, 9)], ["ema20", price.ema(wc, C, 20)]] : [["ema9", price.ema(wc, C, 9)], ["ema20", price.ema(wc, C, 20)], ["sma50", price.sma(wc, C, 50)], ["sma200", price.sma(wc, C, 200)]];
    const va = price.sma(wv, V, 50);
    const dp = Math.max.apply(null, C) < 2 ? 4 : 2;
    console.log(`${D.symbol} ${D.name ? "(" + D.name + ") " : ""}${D.interval}  ${D.bars.length} bars${D.closeOnly ? "  CLOSING PRICES ONLY" : ""}${D.factor !== 1 ? `  prices as traded at the time (x${+D.factor.toFixed(4)}; later splits: ${D.splitsAfter.join("; ")})` : ""}${D.splitsInside.length ? `  split inside the window: ${D.splitsInside.join(", ")}` : ""}`);
    console.log(`${"date".padEnd(intraday ? 16 : 10)} ${pad("open", 9)} ${pad("high", 9)} ${pad("low", 9)} ${pad("close", 9)} ${pad("chg%", 7)} ${pad("volume", 12)} ${pad("v/avg", 5)} ${m.map((q) => pad(q[0], 9)).join(" ")}`);
    D.bars.forEach((b, i) => {
      const prev = i ? C[i - 1] : wc[wc.length - 1];
      console.log(`${b[0].padEnd(intraday ? 16 : 10)} ${pad(fx(b[1], dp), 9)} ${pad(fx(b[2], dp), 9)} ${pad(fx(b[3], dp), 9)} ${pad(fx(b[4], dp), 9)} ${pad(prev ? ((b[4] / prev - 1) * 100).toFixed(1) : "", 7)} ${pad(b[5], 12)} ${pad(!intraday && va[i] ? (b[5] / va[i]).toFixed(1) : "", 5)} ${m.map((q) => pad(fx(q[1][i], dp), 9)).join(" ")}`);
    });
    const hi = Math.max.apply(null, D.bars.map((b) => b[2])), lo = Math.min.apply(null, D.bars.map((b) => b[3]));
    console.log(`high of the window ${fx(hi, dp)} on ${D.bars.find((b) => b[2] === hi)[0]}; low ${fx(lo, dp)} on ${D.bars.find((b) => b[3] === lo)[0]}`);
    return;
  }
  if (a[0] === "--fetch" || a[0] === "--check") {
    const files = a.slice(1).filter((x) => x[0] !== "-"), force = a.indexOf("--force") >= 0, refetch = a.indexOf("--refetch") >= 0;
    if (!files.length) throw new Error(`usage: ${a[0]} posts/<file>.md`);
    let bad = 0, count = 0;
    for (const file of files) {
      for (let s of specsIn(file)) {
        // the same bars serve "replay" and the price chart inside a "story"
        if (s.kind === "replay") s = Object.assign({}, s, { kind: "price", marks: (s.steps || []).map((q) => [q.at, q.act === "buy" || q.act === "add" || q.act === "cover" ? "buy" : q.act === "sell" || q.act === "short" ? "sell" : "note", String(q.say || "")].concat(q.ring ? [q.ring] : [])) });
        else if (s.kind === "story" && s.graphic && s.graphic.kind === "price") s = Object.assign({}, s.graphic, { _n: s._n, title: s.graphic.title || s.title });
        if (s.bad) { console.log(`\nFigure ${s.n}: NOT VALID JSON (${s.bad})`); bad++; continue; }
        if (s.kind !== "price") continue;
        count++;
        try {
          if (s.drawn) { const t = price.resolve(s); console.log(`\nFigure ${s._n}: ${t.title}\n  drawn illustration, ${t.x.length} bars`); t.marks.forEach((m, k) => console.log(`  ${String.fromCharCode(97 + k)}  ${m[3]}  [${m[1]}] ${m[2]}`)); continue; }
          const f = price.fileFor(s);
          if (a[0] === "--fetch" && (force || !fs.existsSync(f))) {
            const D = await gather(s, force);
            fs.mkdirSync(price.BARS, { recursive: true });
            fs.writeFileSync(f, JSON.stringify(D));
          }
          describe(s, f);
          if (refetch) {
            const old = JSON.parse(fs.readFileSync(f, "utf8")), now = await gather(s, true);
            let diff = 0;
            old.bars.forEach((b, i) => { const q = now.bars[i]; if (!q || q[0] !== b[0] || [1, 2, 3, 4].some((k) => Math.abs(q[k] - b[k]) > Math.max(0.011, b[k] * 0.0005))) diff++; });
            console.log(diff || old.bars.length !== now.bars.length ? `  REFETCH: ${diff} of ${old.bars.length} bars differ from a fresh download (${now.bars.length} bars now)` : "  refetch: stored bars match a fresh download");
          }
        } catch (e) { bad++; console.log(`\nFigure ${s._n}: PROBLEM: ${e.message}`); }
      }
    }
    console.log(`\n${count} price figure(s), ${bad} problem(s).`);
    process.exitCode = bad ? 1 : 0;
    return;
  }
  console.log(fs.readFileSync(__filename, "utf8").split("\n").slice(1, 18).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
}
main().catch((e) => { console.error("chart.js: " + e.message); process.exit(1); });
