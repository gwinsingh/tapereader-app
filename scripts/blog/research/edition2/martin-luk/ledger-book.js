// The full record: every position whose entry he announced live on a stream and that could be priced to the minute → a book for the `trades` figure,
// plus the counts for the note (ledger-stats.json). Run from scripts/blog: node research/edition2/martin-luk/ledger-book.js
// Input (private, outside the repository): the ledger made by scripts/mlstudy/combine.js --price. Daily bars: Yahoo, one long file per ticker in ledger-bars/
// (fetched once with chart.js); each trade gets its own slice in bars/. Every sentence here is mechanical: day, minute, price. His reasons are not retold;
// the source line links the second of the stream where he speaks.
const fs = require("fs"), path = require("path");
const BLOG = path.join(__dirname, "..", "..", ".."), LB = path.join(__dirname, "ledger-bars"), BARS = path.join(BLOG, "bars");
const S = require(path.join(BLOG, "..", "histdata", "lib", "store"));
const P = JSON.parse(fs.readFileSync("C:/TradingMedia/ML/ledger/positions.json", "utf8"));
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dm = (d) => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]}`, dmy = (d) => `${dm(d)} ${d.slice(0, 4)}`;
const money = (v) => "$" + (v >= 100 ? v.toFixed(2).replace(/\.00$/, "") : v.toFixed(2));
const vsec = (t) => { const p = String(t).split(":").map(Number); return p[0] * 3600 + p[1] * 60 + p[2]; };
const link = (stream, t) => `https://www.youtube.com/watch?v=${stream.slice(9)}&t=${vsec(t)}s`;
const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

// a plain label for what the reader agents called the setup
function setup(p) {
  const s = (p.setup || "").toLowerCase(), long = p.side === "long";
  if (/parabolic|straight.up|climax/.test(s)) return long ? "Bounce after a washout" : "Short after a straight-up move";
  if (/mean.?reversion|washout|oversold|capitulat/.test(s)) return long ? "Bounce after a washout" : "Short after a straight-up move";
  if (/failed.?break/.test(s)) return long ? "Failed breakdown" : "Failed breakout";
  if (/bounce into|declining|falling|pullback short|into .*resistance/.test(s) && !long) return "Short on a bounce into falling averages";
  if (/pullback|rising|undercut|reclaim|retest/.test(s)) return long ? "Pullback to a rising average" : "Short on a bounce into falling averages";
  if (/opening.?range|breakout|orb|orh|high of day|break of/.test(s)) return long ? "Breakout" : "Breakdown";
  if (/gap/.test(s)) return long ? "Gap trade" : "Short into a gap up";
  return long ? "Other long" : "Other short";
}

const files = {}; fs.readdirSync(LB).forEach((f) => { files[f.split("_")[0]] = f; });
const cache = {}; const load = (t) => cache[t] || (cache[t] = JSON.parse(fs.readFileSync(path.join(LB, files[t]), "utf8")));
const rawClose = {}; function archiveClose(t, d) { const k = d; if (!rawClose[k]) { try { rawClose[k] = S.readGz(S.f.daily(d)); } catch (e) { rawClose[k] = []; } } const r = rawClose[k].filter((x) => x.sym === t)[0]; return r ? r.c : null; }

const trades = [], skipped = {}, skip = (why) => { skipped[why] = (skipped[why] || 0) + 1; };
const seen = {};
for (const p of P) {
  if (!p.entry) { skip("entry not seen on a stream"); continue; }
  if (p.confidence === "low") { skip("reader unsure"); continue; }
  if (!files[p.ticker]) { skip("no daily bars"); continue; }
  const e = p.actions.filter((a) => a.action === "entry")[0];
  const J = load(p.ticker), B = J.bars, i = B.findIndex((b) => b[0] === p.entry.day);
  if (i < 0) { skip("no daily bar on the entry day"); continue; }
  if (i < 3) { skip("too few bars before the entry"); continue; }
  // prices as they traded on the entry day (the long file is adjusted for splits that came later inside it)
  const raw = archiveClose(p.ticker, p.entry.day); let k = 1;
  if (J.splitsInside.length && raw) { const q = raw / B[i][4]; k = q > 1.5 ? Math.round(q) : q < 0.67 ? 1 / Math.round(1 / q) : 1; }
  const long = p.side === "long", sgn = long ? 1 : -1, Dl = B[i][3] * k, Dh = B[i][2] * k;
  // a live announcement in regular hours whose minute price lies inside the day's range; else the day only
  let px = e.live && e.px != null && e.session === "regular" && e.px >= Dl * 0.995 && e.px <= Dh * 1.005 ? e.px : null;
  if (e.live && e.px != null && px == null && e.session === "regular") { skip("minute price outside the day's range (ticker or day in doubt)"); continue; }
  const inDay = (a) => { const j = B.findIndex((b) => b[0] === a.day); return j >= 0 && a.px != null && a.session === "regular" && a.px >= B[j][3] * k * 0.995 && a.px <= B[j][2] * k * 1.005 ? a.px : null; };
  const later = p.actions.filter((a) => a !== e && /^(add|trim|exit|stop_out)$/.test(a.action) && B.findIndex((b) => b[0] === a.day) >= i);
  const last = later.filter((a) => a.action === "exit" || a.action === "stop_out").pop();
  const xi = last ? B.findIndex((b) => b[0] === last.day) : -1;
  if (xi - i > 120) { skip("held longer than a chart can show"); continue; }
  const endI = Math.min(B.length - 1, (xi >= 0 ? xi : i) + 12), a0 = Math.max(0, i - 45), from = B[a0][0], to = B[endI][0];
  const warmRows = B.slice(Math.max(0, a0 - 160), a0).map((b) => [+(b[4] * k).toFixed(4), Math.round(b[5] / k)]);
  const warm = (a0 < 160 ? J.warm.map((w) => [+(w[0] * k).toFixed(4), Math.round(w[1] / k)]).slice(-(160 - warmRows.length)) : []).concat(warmRows);
  const slice = { symbol: J.symbol, name: J.name, interval: "1d", from, to, fetched: J.fetched, source: J.source, factor: 1, splitsAfter: [], splitsInside: [], closeOnly: false, warm, bars: B.slice(a0, endI + 1).map((b) => [b[0], +(b[1] * k).toFixed(4), +(b[2] * k).toFixed(4), +(b[3] * k).toFixed(4), +(b[4] * k).toFixed(4), Math.round(b[5] / k)]) };
  fs.writeFileSync(path.join(BARS, `${J.symbol}_1d_${from}_${to}.json`), JSON.stringify(slice));
  const verb = long ? "bought" : "sold short", steps = [];
  steps.push({ at: B[i - 1][0], ring: "c", say: `The session before. ${p.ticker} closes at **{c}**.` });
  const en = { at: p.entry.day, act: long ? "buy" : "short" };
  if (px != null) { en.ring = +px.toFixed(2); en.say = `About ${clock(e.ny_m)} New York he says he has ${verb} ${p.ticker}. The price in that minute is about **${money(px)}**; he may have acted some minutes earlier. The day runs from {l} to {h} and closes at {c}.`; }
  else en.say = e.live ? `On this day's stream he says he has ${verb} ${p.ticker}. The minute is not known. The day runs from {l} to {h} and closes at {c}.` : `On a later stream he says he ${verb} ${p.ticker} on this day. The day runs from {l} to {h} and closes at {c}.`;
  steps.push(en);
  let result, pct = null, sign = 0, short, endTxt = p.end;
  later.forEach((a) => {
    const d = a.day, apx = inDay(a), same = d === p.entry.day;
    const what = a.action === "add" ? "added to the position" : a.action === "trim" ? (long ? "sold a part" : "covered a part") : a.action === "stop_out" ? "was stopped out" : long ? "sold the rest" : "covered the rest";
    const when = a.live && a.ny_m != null && a.session === "regular" ? `About ${clock(a.ny_m)}${same ? ", the same day," : ""} he says he ${what}.` : a.live ? `${same ? "The same day" : "On this day's stream"} he says he ${what}.` : `Later he says that he ${what} on this day.`;
    const st = { at: d, act: a.action === "add" ? "add" : long ? "sell" : "cover", say: when + (apx != null ? ` The price in that minute is about **${money(apx)}**.` : "") + (same ? "" : " Close {c}.") };
    if (apx != null) st.ring = +apx.toFixed(2);
    steps.push(st);
  });
  const xpx = last ? inDay(last) : null;
  if (p.end === "stopped") { sign = -1; short = xi === i ? "stopped same day" : "stopped"; result = xi === i ? "Stopped out on the day of entry" : xi > i ? `Stopped out after ${xi - i} session${xi - i === 1 ? "" : "s"}` : "Stopped out; the day was not said"; }
  else if (p.end === "closed" && px != null && xpx != null && xi > i) { pct = ((xpx / px - 1) * 100) * sgn; sign = pct > 1 ? 1 : pct < -1 ? -1 : 0; short = "about " + (pct >= 0 ? "+" : "−") + Math.abs(pct).toFixed(0) + "%"; result = `Closed after ${xi - i} session${xi - i === 1 ? "" : "s"}: ${short}, on prices read at the minutes he speaks`; }
  else if (p.end === "closed") { short = xi === i ? "closed same day" : "closed"; result = xi > i ? `Closed after ${xi - i} session${xi - i === 1 ? "" : "s"}; no price to compare` : xi === i ? "Closed on the day of entry; no price to compare" : "Closed; the day was not said"; }
  else { short = "end not seen"; result = "The end was not seen on a stream"; }
  const held = xi >= 0 ? (xi === i ? "same day" : `${xi - i} session${xi - i === 1 ? "" : "s"}`) : "";
  const fi = Math.min(B.length - 1, (xi >= 0 ? xi : i) + 10), ref = px != null ? px : B[i][4] * k;
  if (fi > (xi >= 0 ? xi : i) + 2) steps.push({ at: B[fi][0], ring: "c", say: `${fi - i} sessions after the entry day ${p.ticker} closes at {c}: ${((B[fi][4] * k) / ref - 1) * 100 >= 0 ? "+" : "−"}${Math.abs(((B[fi][4] * k) / ref - 1) * 100).toFixed(0)}% from ${px != null ? "the price at his announcement" : "the close of the entry day"}.` });
  if (steps.length < 3) { skip("too little after the entry"); continue; }
  let id = `${p.ticker.toLowerCase()}-${p.entry.day.replace(/-/g, "").slice(2)}`; if (seen[id]) id += String.fromCharCode(96 + ++seen[id]); else seen[id] = 1;
  const src = [e].concat(later).filter((a) => a.video_time).slice(0, 4).map((a) => `[${dm(a.stream.slice(0, 4) + "-" + a.stream.slice(4, 6) + "-" + a.stream.slice(6, 8))}, ${a.video_time}](${link(a.stream, a.video_time)})`).filter((x, n, l) => l.indexOf(x) === n).join(" · ");
  trades.push({ id, ticker: p.ticker, name: J.name.replace(/,? (Inc\.?|Corporation|Corp\.?|Holdings?|Ltd\.?|PLC|plc|N\.V\.|Incorporated|Technologies|Technology|Limited|Class A.*)$/g, "").trim(), date: p.entry.day, side: p.side, setup: setup(p), held, result, short, pct: pct == null ? null : +pct.toFixed(1), sign,
    lesson: "", tags: [p.end === "stopped" ? "Stopped" : p.end === "closed" ? "Closed by him" : "End not seen"], timed: px != null, live: !!e.live, entryMin: px != null ? e.ny_m : null, end: p.end, sameDay: xi === i, sessions: xi >= 0 ? xi - i : null,
    replay: { kind: "replay", title: `${p.ticker}, ${dmy(p.entry.day)}`, symbol: J.symbol, name: p.ticker, from, to, start: B[i - 1][0], ma: ["ema9", "ema21", "ema50"], volume: false, log: false, steps, source: `Yahoo Finance daily bars; minute prices from our archive; his streams: ${src}` } });
}
trades.sort((a, b) => b.date.localeCompare(a.date) || a.ticker.localeCompare(b.ticker));
const book = trades.map((t) => { const o = Object.assign({}, t); ["timed", "live", "entryMin", "end", "sameDay", "sessions"].forEach((k) => delete o[k]); return o; });
fs.writeFileSync(path.join(BLOG, "books", "martin-luk-stream-trades.json"), JSON.stringify({ note: "Made by research/edition2/martin-luk/ledger-book.js from the private stream ledger. Mechanical text only.", trades: book }));

// ---------- counts for the note
const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; };
const T = trades, timed = T.filter((t) => t.timed), ended = T.filter((t) => t.end !== "not seen");
const stats = {
  made: new Date().toISOString().slice(0, 10),
  streamsRead: JSON.parse(fs.readFileSync("C:/TradingMedia/ML/ledger/streams.json", "utf8")).length,
  positions: P.length, entriesSeen: P.filter((p) => p.entry).length, inBook: T.length, skipped,
  announcedLive: T.filter((t) => t.live).length, timed: timed.length,
  long: T.filter((t) => t.side === "long").length, short: T.filter((t) => t.side === "short").length,
  ends: { stopped: T.filter((t) => t.end === "stopped").length, closed: T.filter((t) => t.end === "closed").length, notSeen: T.filter((t) => t.end === "not seen").length },
  ofEnded: { n: ended.length, stopped: ended.filter((t) => t.end === "stopped").length, stoppedSameDay: ended.filter((t) => t.end === "stopped" && t.sameDay).length, closedSameDay: ended.filter((t) => t.end === "closed" && t.sameDay).length },
  sessionsHeld: { closedMedian: med(T.filter((t) => t.end === "closed" && t.sessions != null).map((t) => t.sessions)), stoppedMedian: med(T.filter((t) => t.end === "stopped" && t.sessions != null).map((t) => t.sessions)) },
  announcedMinutesAfterOpen: { n: timed.length, median: med(timed.map((t) => t.entryMin - 570)), first15: timed.filter((t) => t.entryMin < 585).length, first40: timed.filter((t) => t.entryMin < 610).length, firstHour: timed.filter((t) => t.entryMin < 630).length, afterNoon: timed.filter((t) => t.entryMin >= 720).length },
  closedWithPrices: (() => { const c = T.filter((t) => t.pct != null); return { n: c.length, up: c.filter((t) => t.pct > 1).length, down: c.filter((t) => t.pct < -1).length, median: med(c.map((t) => t.pct)), best: c.slice().sort((a, b) => b.pct - a.pct).slice(0, 6).map((t) => [t.id, t.pct]) }; })(),
  byMonth: (() => { const m = {}; T.forEach((t) => { const k = t.date.slice(0, 7); m[k] = m[k] || { long: 0, short: 0, stopped: 0 }; m[k][t.side]++; if (t.end === "stopped") m[k].stopped++; }); return m; })(),
  bySetup: (() => { const m = {}; T.forEach((t) => { m[t.setup] = (m[t.setup] || 0) + 1; }); return m; })(),
  tickers: (() => { const m = {}; T.forEach((t) => { m[t.ticker] = (m[t.ticker] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12); })(),
  repeats: (() => { let n = 0; T.forEach((t) => { if (T.some((u) => u !== t && u.ticker === t.ticker && u.side === t.side && u.end === "stopped" && u.date <= t.date && (Date.parse(t.date) - Date.parse(u.date)) / 864e5 <= 5 && u.id !== t.id && (u.date < t.date || u.id < t.id))) n++; }); return n; })(),
};
fs.writeFileSync(path.join(__dirname, "ledger-stats.json"), JSON.stringify(stats, null, 1));
console.log(JSON.stringify(stats));
