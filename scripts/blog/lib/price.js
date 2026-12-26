// Price charts for posts: the figure kind "price".
// A post holds a small spec (symbol, dates, marks by date); the bars themselves live in scripts/blog/bars/, fetched once
// from the Yahoo chart endpoint by research/trader-styles/chart.js, so the build needs no network and a reviewer can
// check every mark against the stored bars. resolve() turns the spec into a "tape" figure in the "das" look
// (white up bars, black down bars, grey moving averages, volume underneath).
// A spec with "drawn" makes an invented series instead; its title must say "Illustration, not real prices".
const fs = require("fs");
const path = require("path");

const BARS = path.join(__dirname, "..", "bars");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const INTRADAY = { "1m": 1, "2m": 2, "5m": 5, "15m": 15, "30m": 30, "60m": 60 };
const IVNAME = { "1d": "daily bars", "1wk": "weekly bars", "1mo": "monthly bars", "1m": "1-minute bars", "2m": "2-minute bars", "5m": "5-minute bars", "15m": "15-minute bars", "30m": "30-minute bars", "60m": "60-minute bars" };

const clean = (sym) => String(sym).replace(/[^A-Za-z0-9]/g, "");
function fileFor(s) {
  return path.join(BARS, `${clean(s.symbol)}_${s.interval || "1d"}_${s.from}_${s.to}${s.compare ? "_vs" + clean(s.compare) : ""}.json`);
}

// ---------- moving averages over warm-up closes + window closes; returns values for the window only
function ema(warm, closes, n) {
  const k = 2 / (n + 1);
  let e = null;
  const all = warm.concat(closes), out = [];
  all.forEach((v, i) => {
    if (v == null) { if (i >= warm.length) out.push(null); return; }
    e = e == null ? v : v * k + e * (1 - k);
    if (i >= warm.length) out.push(i + 1 >= n ? e : null);
  });
  return out;
}
function sma(warm, closes, n) {
  const all = warm.concat(closes), out = [];
  let sum = 0;
  all.forEach((v, i) => {
    sum += v;
    if (i >= n) sum -= all[i - n];
    if (i >= warm.length) out.push(i + 1 >= n ? sum / n : null);
  });
  return out;
}

// ---------- an invented series that looks like a market: closes follow a drawn path with correlated noise
function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function draw(s) {
  const d = s.drawn, n = d.bars || 120, rnd = rng(d.seed || 1);
  const gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return (u - 3) / 0.7071; };
  const pts = d.path.slice().sort((a, b) => a[0] - b[0]);
  if (!pts.length) throw new Error('price: "drawn" needs a "path" of [bar number, price] points');
  const at = (list, i) => {
    if (i <= list[0][0]) return list[0][1];
    for (let k = 1; k < list.length; k++) if (i <= list[k][0]) { const a = list[k - 1], b = list[k], f = (i - a[0]) / (b[0] - a[0]); return a[1] * Math.pow(b[1] / a[1], f); }
    return list[list.length - 1][1];
  };
  const noise = d.noise == null ? 0.012 : d.noise;
  // warm-up: a slow drift into the first price, so the averages exist from bar 1
  const WARM = 260, warm = [];
  const lead = d.lead == null ? 0.82 : d.lead; // price 260 bars before the chart, as a share of the first price
  let e = 0;
  for (let i = 0; i < WARM; i++) { e = 0.8 * e + noise * 0.9 * gauss(); warm.push([pts[0][1] * Math.pow(lead, 1 - i / WARM) * Math.exp(e), 1]); }
  const vp = (d.volPath || [[1, 1]]).slice().sort((a, b) => a[0] - b[0]);
  const bars = [];
  let prev = warm[WARM - 1][0];
  for (let i = 1; i <= n; i++) {
    e = 0.72 * e + noise * 0.75 * gauss();
    const c = at(pts, i) * Math.exp(e);
    const o = prev * Math.exp(noise * 0.35 * gauss());
    const hi = Math.max(o, c) * (1 + Math.abs(gauss()) * noise * 0.55), lo = Math.min(o, c) * (1 - Math.abs(gauss()) * noise * 0.55);
    const v = (d.volume || 1e6) * at(vp, i) * Math.exp(0.28 * gauss()) * (1 + 14 * Math.abs(c / prev - 1));
    bars.push([String(i), +o.toFixed(2), +hi.toFixed(2), +lo.toFixed(2), +c.toFixed(2), Math.round(v)]);
    prev = c;
  }
  const wv = (d.volume || 1e6) * at(vp, 1);
  return { symbol: "", interval: s.interval || "1d", bars, warm: warm.map((w) => [+w[0].toFixed(2), Math.round(wv * Math.exp(0.28 * gauss()))]), factor: 1, drawn: true };
}

function load(s) {
  ["symbol", "from", "to"].forEach((k) => { if (!s[k]) throw new Error(`price: "${k}" is missing`); });
  const f = fileFor(s);
  if (!fs.existsSync(f)) throw new Error(`price: no stored bars for ${s.symbol} ${s.interval || "1d"} ${s.from} to ${s.to}. Fetch them first: node scripts/blog/research/trader-styles/chart.js --fetch <the post file>`);
  const D = JSON.parse(fs.readFileSync(f, "utf8"));
  // "dateShift": ["1985-10-28", 1] moves every daily bar dated before that day by one day: for a source that stamps a
  // stretch of old closes a day early. The chart, its marks and the helper's listings then use the true dates.
  if (s.dateShift) {
    const before = s.dateShift[0], days = +s.dateShift[1];
    D.bars.forEach((b) => { if (b[0] < before) b[0] = new Date(Date.parse(b[0] + "T00:00:00Z") + days * 864e5).toISOString().slice(0, 10); });
    D.dateShift = s.dateShift;
  }
  return D;
}

// ---------- formatting
const group = (t) => { const p = t.split("."); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ","); return p.join("."); };
function fmtVol(v) {
  if (v == null) return "n/a";
  if (v >= 1e9) return (v / 1e9).toFixed(2).replace(/\.?0+$/, "") + " billion";
  if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e8 ? 0 : 1).replace(/\.0$/, "") + " million";
  if (v >= 1e3) return group(String(Math.round(v)));
  return String(v);
}
const pct = (f) => (f < 0 ? "−" : "+") + Math.abs(f * 100).toFixed(1) + "%";

function keyLabel(key, iv) {
  if (INTRADAY[iv]) {
    const d = new Date(key.slice(0, 10) + "T12:00:00Z");
    return `${DOW[d.getUTCDay()]} ${+key.slice(8, 10)} ${MON[+key.slice(5, 7) - 1]} ${+key.slice(11, 13)}:${key.slice(14, 16)}`;
  }
  const day = `${+key.slice(8, 10)} ${MON[+key.slice(5, 7) - 1]} ${key.slice(0, 4)}`;
  return iv === "1wk" ? "week of " + day : iv === "1mo" ? `${MON[+key.slice(5, 7) - 1]} ${key.slice(0, 4)}` : day;
}

// ---------- spec → tape figure
function resolve(s) {
  const iv = s.interval || "1d", intraday = !!INTRADAY[iv];
  if (!IVNAME[iv]) throw new Error(`price: unknown interval "${iv}" (use ${Object.keys(IVNAME).join(", ")})`);
  const drawn = !!s.drawn;
  if (drawn && !/Illustration, not real prices/.test(s.title || "")) throw new Error('price: a drawn chart must carry "Illustration, not real prices" in its title');
  const D = drawn ? draw(s) : load(s);
  const B = D.bars, n = B.length;
  if (n < 5) throw new Error(`price: only ${n} bars for ${s.symbol} ${s.from} to ${s.to}`);
  const keys = B.map((b) => b[0]);
  const O = B.map((b) => b[1]), H = B.map((b) => b[2]), L = B.map((b) => b[3]), C = B.map((b) => b[4]), V = B.map((b) => b[5]);
  const warmC = D.warm.map((w) => w[0]), warmV = D.warm.map((w) => w[1]);
  const unit = s.unit != null ? s.unit : drawn || /^\^/.test(s.symbol) ? "" : "$";
  const dp = s.dp != null ? s.dp : Math.max.apply(null, H) < 2 ? 4 : 2;
  const money = (v) => (unit === "$" ? "$" : "") + group(v.toFixed(Math.abs(v) >= 10000 ? 0 : dp)) + (unit && unit !== "$" ? unit : "");

  // a date (or bar number on a drawn chart) → bar index
  const idx = (ref, what) => {
    if (drawn) {
      const k = +ref;
      if (!(k >= 1 && k <= n)) throw new Error(`price: ${what} "${ref}" is not a bar number between 1 and ${n}`);
      return k - 1;
    }
    ref = String(ref);
    let i = keys.indexOf(ref);
    if (i < 0 && intraday && ref.length === 10) i = keys.findIndex((k) => k.slice(0, 10) === ref);
    if (i < 0 && iv === "1wk") { for (let k = n - 1; k >= 0; k--) if (keys[k] <= ref) { const gap = (Date.parse(ref) - Date.parse(keys[k])) / 864e5; i = gap < 7 ? k : -1; break; } }
    if (i < 0 && iv === "1mo") i = keys.findIndex((k) => k.slice(0, 7) === ref.slice(0, 7));
    if (i < 0) {
      const before = keys.filter((k) => k < ref).slice(-1)[0], after = keys.filter((k) => k > ref)[0];
      throw new Error(`price: ${what} "${ref}" is not a bar of ${s.symbol} ${iv} ${s.from} to ${s.to} (nearest bars: ${[before, after].filter(Boolean).join(" and ") || "none"})`);
    }
    return i;
  };
  const prevClose = (i) => (i > 0 ? C[i - 1] : warmC.length ? warmC[warmC.length - 1] : null);
  const volAvg = sma(warmV, V, 50);
  const field = (f, i) => {
    if (f === "o") return money(O[i]);
    if (f === "h") return money(H[i]);
    if (f === "l") return money(L[i]);
    if (f === "c") return money(C[i]);
    if (f === "chg") { const p = prevClose(i); if (p == null) throw new Error("price: {chg} needs a bar before the first one"); return pct(C[i] / p - 1); }
    if (f === "v") return fmtVol(V[i]);
    if (f === "vx") { if (intraday) throw new Error("price: {vx} is not available on an intraday chart (the opening bars always dwarf a 50-bar average); use {v}"); if (!volAvg[i]) throw new Error("price: {vx} needs 50 bars of volume before the bar"); return (V[i] / volAvg[i]).toFixed(1) + " times"; }
    if (f === "date") return keyLabel(keys[i], iv);
    throw new Error(`price: unknown field {${f}}`);
  };
  // text with {c} {chg} … (the mark's own bar), {c@DATE}, {move:D1,D2}, {hi:D1,D2}, {lo:D1,D2}, {bars:D1,D2}
  const fill = (text, i) => String(text == null ? "" : text).replace(/\{([^{}]+)\}/g, (m, body) => {
    if (body[0] === "=") return money(value(body.slice(1).trim(), "expression " + m));
    const two = body.match(/^(move|size|hi|lo|bars):([^,]+),(.+)$/);
    if (two) {
      const a = idx(two[2].trim(), "date in " + m), b = idx(two[3].trim(), "date in " + m);
      if (two[1] === "move") return pct(C[b] / C[a] - 1);
      if (two[1] === "size") return Math.abs((C[b] / C[a] - 1) * 100).toFixed(1) + "%";
      if (two[1] === "bars") return String(Math.abs(b - a));
      const lo = Math.min(a, b), hi = Math.max(a, b);
      return money(two[1] === "hi" ? Math.max.apply(null, H.slice(lo, hi + 1)) : Math.min.apply(null, L.slice(lo, hi + 1)));
    }
    const at = body.match(/^(\w+)@(.+)$/);
    if (at) return field(at[1], idx(at[2].trim(), "date in " + m));
    if (i == null) throw new Error(`price: ${m} has no bar here; write it as {${body}@DATE}`);
    return field(body, i);
  });
  // a price: a number, o@DATE / h@DATE / l@DATE / c@DATE, or arithmetic on those ("h@D + 2 * (h@D - l@D)" for a 2R target)
  const value = (v, what) => {
    if (typeof v === "number") return v;
    const expr = String(v).replace(/([ohlc])@(\d{4}-\d{2}-\d{2}(?: \d{1,2}:\d{2})?|\d+)/g, (m, f, ref) => String({ o: O, h: H, l: L, c: C }[f][idx(ref, what)]));
    if (!/^[\d\s.+\-*/()]+$/.test(expr)) throw new Error(`price: ${what} "${v}" must be a number, o@DATE, h@DATE, l@DATE, c@DATE, or arithmetic on those`);
    let out;
    try { out = Function('"use strict"; return (' + expr + ");")(); } catch (e) { throw new Error(`price: ${what} "${v}" cannot be worked out`); }
    if (!isFinite(out)) throw new Error(`price: ${what} "${v}" is not a number`);
    return +out.toFixed(dp);
  };

  // moving averages
  const maList = s.ma || (intraday ? ["ema9", "ema20", "vwap"] : ["ema9", "ema20", "sma50", "sma200"]);
  const parsed = maList.map((m) => { const q = String(m).match(/^(ema|sma)(\d+)$/); if (!q && m !== "vwap") throw new Error(`price: moving average "${m}" (use ema9, sma50, vwap …)`); return q ? { k: q[1], n: +q[2] } : { k: "vwap" }; });
  const ranked = parsed.filter((m) => m.k !== "vwap").slice().sort((a, b) => a.n - b.n);
  const palette = ranked.length >= 3 ? ["ma1", "ma2", "ma3", "ma4"] : ranked.length === 2 ? ["ma2", "ma3"] : ["ma2"];
  const lines = parsed.map((m) => {
    if (m.k === "vwap") {
      if (!intraday) throw new Error("price: vwap needs an intraday interval");
      let pv = 0, vv = 0, day = "";
      return { name: "VWAP", c: "vwap", values: B.map((b) => { if (b[0].slice(0, 10) !== day) { day = b[0].slice(0, 10); pv = 0; vv = 0; } pv += ((b[2] + b[3] + b[4]) / 3) * b[5]; vv += b[5]; return vv ? +(pv / vv).toFixed(dp) : null; }) };
    }
    const vals = (m.k === "ema" ? ema : sma)(warmC, C, m.n).map((v) => (v == null ? null : +v.toFixed(dp)));
    const c = intraday && m.k === "ema" && [9, 20, 50, 200].indexOf(m.n) >= 0 ? "i" + m.n : palette[Math.min(ranked.indexOf(m), palette.length - 1)] + ` w${m.n}`; // w200: second editions colour an average by its length
    return { name: `${m.k.toUpperCase()} ${m.n}`, c, values: vals };
  }).filter((l) => l.values.some((v) => v != null));

  // x labels, ticks, sessions
  const x = drawn ? keys.map((k) => `${iv === "1wk" ? "Week" : intraday ? "Bar" : "Day"} ${k}`) : keys.map((k) => keyLabel(k, iv));
  let ticks = [];
  const sessions = [];
  if (drawn) {
    const step = n <= 60 ? 10 : n <= 140 ? 20 : 40;
    for (let i = step; i <= n; i += step) ticks.push([i - 1, String(i)]);
    ticks.unshift([0, (iv === "1wk" ? "Week" : intraday ? "Bar" : "Day") + " 1"]);
  } else if (intraday) {
    keys.forEach((k, i) => { if (i === 0 || k.slice(0, 10) !== keys[i - 1].slice(0, 10)) { const d = new Date(k.slice(0, 10) + "T12:00:00Z"); sessions.push([i, `${DOW[d.getUTCDay()]} ${+k.slice(8, 10)} ${MON[+k.slice(5, 7) - 1]}`]); } });
    const hours = [];
    keys.forEach((k, i) => { if (k.slice(14, 16) === "00" && (i === 0 || keys[i - 1].slice(0, 13) !== k.slice(0, 13))) hours.push([i, `${+k.slice(11, 13)}:00`]); });
    const step = Math.max(1, Math.ceil(hours.length / 9));
    ticks = hours.filter((h, k) => k % step === 0);
  } else {
    const starts = [];
    keys.forEach((k, i) => {
      const cur = iv === "1mo" ? k.slice(0, 4) : k.slice(0, 7), prev = i ? (iv === "1mo" ? keys[i - 1].slice(0, 4) : keys[i - 1].slice(0, 7)) : null;
      if (i && cur !== prev) starts.push([i, k]);
    });
    const years = iv === "1mo" || starts.length > 30;
    let list = years ? starts.filter((q) => iv === "1mo" || q[1].slice(5, 7) === "01") : starts;
    const step = Math.max(1, Math.ceil(list.length / 9));
    list = list.filter((q, k) => (years ? (+q[1].slice(0, 4)) % step === 0 : (+q[1].slice(5, 7) - 1) % step === 0 || step === 1));
    // the first bar gets a tick too when the next one is far enough away
    if (!years && (!list.length || list[0][0] > n * 0.07)) list.unshift([0, keys[0]]);
    let first = true;
    ticks = list.map((q) => {
      const m = MON[+q[1].slice(5, 7) - 1], y = q[1].slice(0, 4);
      const lab = years ? y : first || q[1].slice(5, 7) === "01" || (step > 1 && +q[1].slice(5, 7) - 1 < step) ? `${m} ${y.slice(2)}` : m;
      first = false;
      return [q[0], lab];
    });
  }

  // panels
  const closeOnly = !!D.closeOnly;
  const levels = (s.levels || []).map((l) => {
    const out = [value(l[0], "level"), fill(l[1], null)];
    if (l[2] != null) out.push(idx(l[2], "level start"), l[3] != null ? idx(l[3], "level end") : n - 1);
    return out;
  });
  const log = s.log != null ? !!s.log : Math.max.apply(null, H) / Math.min.apply(null, L) >= 2.5;
  const main = { name: s.name || s.symbol || "Price", short: s.short || s.name || s.symbol || "Price", desc: s.desc || (drawn ? "an invented series, bar number on the axis" : IVNAME[iv] + (closeOnly ? ", closing prices only" : "")) + (log ? ", log scale" : ""), unit, dp, height: s.height || 300, levels, tight: true, log, fit: s.fit, ticks: 6 };
  if (closeOnly) main.lines = [{ name: "Close", c: "px", values: C }].concat(lines);
  else { main.candles = B.map((b) => [b[1], b[2], b[3], b[4]]); main.lines = lines; }
  const panels = [main];
  if (s.compare && D.cmp) {
    const base = C[0] / D.cmp.bars[0];
    panels.push({ name: `Strength against ${s.compareName || { "^GSPC": "the S&P 500", "^IXIC": "the Nasdaq Composite", "^DJI": "the Dow Jones" }[s.compare] || s.compare}`, short: "Relative strength", desc: "price divided by the index; the first bar is 100", unit: "", dp: 1, height: 90, ticks: 3, tight: true,
      lines: [{ name: "Relative strength", c: "px", values: C.map((c, i) => (D.cmp.bars[i] ? +((c / D.cmp.bars[i] / base) * 100).toFixed(1) : null)) }] });
  }
  const vmax = Math.max.apply(null, V);
  if (s.volume !== false && vmax > 0) {
    const sc = vmax >= 2e9 ? [1e9, "B"] : vmax >= 2e6 ? [1e6, "M"] : vmax >= 2e3 ? [1e3, "K"] : [1, ""];
    const p = { name: "Volume", short: "Volume", desc: drawn ? "invented" : sc[1] ? `${{ B: "billions", M: "millions", K: "thousands" }[sc[1]]} of shares` : "shares", unit: sc[1], dp: vmax / sc[0] >= 100 ? 0 : 1, height: 78, ticks: 2, min: 0, bars: V.map((v) => +(v / sc[0]).toFixed(2)) };
    if (!intraday && volAvg.some((v) => v != null)) p.lines = [{ name: "50-bar average", c: "va", values: volAvg.map((v) => (v == null ? null : +(v / sc[0]).toFixed(2))) }];
    panels.push(p);
  }

  const marks = (s.marks || []).map((m) => {
    const i = idx(m[0], "mark");
    const out = [i, m[1] || "note", fill(m[2], i), x[i]];
    if (m[3] != null) out.push(typeof m[3] === "number" ? m[3] : { o: O, h: H, l: L, c: C }[m[3]][i]);
    return out;
  });
  const spans = (s.spans || []).map((q) => [idx(q[0], "span start"), idx(q[1], "span end"), fill(q[2], null)]);

  const notes = [fill(s.note, null)];
  if (!drawn && D.factor && D.factor !== 1) notes.push("Prices are shown as they traded at the time, before later share splits.");
  if (!drawn && D.splitsInside && D.splitsInside.length) notes.push(`Prices before the split of ${D.splitsInside.join(", ")} are adjusted to it.`);
  if (closeOnly) notes.push("Only closing prices exist for this period, so the chart is a line.");
  const names = { "^GSPC": "the S&P 500 index", "^DJI": "the Dow Jones Industrial Average", "^IXIC": "the Nasdaq Composite", "^VIX": "the VIX index", "^RUT": "the Russell 2000 index" };
  return {
    kind: "tape", look: "das", drawn, title: fill(s.title, null), sub: fill(s.sub, null) || undefined, note: notes.filter(Boolean).join(" ") || undefined,
    source: drawn ? "an illustration drawn for this note, not market data" : s.source || `Yahoo Finance, ${IVNAME[iv]} for ${names[s.symbol] || s.symbol}`,
    sourceUrl: drawn ? undefined : s.sourceUrl || `https://finance.yahoo.com/quote/${encodeURIComponent(s.symbol)}/history`,
    x, ticks, sessions: sessions.length > 1 ? sessions : undefined, panels, marks, spans, badgeGap: s.badgeGap,
  };
}

module.exports = { resolve, load, fileFor, BARS, INTRADAY, IVNAME, keyLabel, ema, sma };
