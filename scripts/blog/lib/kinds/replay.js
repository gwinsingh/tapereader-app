// A trade or an episode lived bar by bar, the future hidden. Bars, averages, levels and placeholders come from lib/price.js,
// so a spec that works as a `price` figure works here; the browser half is site/assets/kinds/replay.js.
// Fields: see research/edition2/KINDS.md. Without JavaScript the whole chart is shown with its marks as a list.
const REF = /[ohlc]@(\d{4}-\d{2}-\d{2}(?: \d{1,2}:\d{2})?|\d+)/g;
const TYPE = { buy: "buy", add: "buy", cover: "buy", sell: "sell", short: "sell", note: "note" };
const refs = (expr) => { const out = []; String(expr).replace(REF, (m, d) => out.push(d)); return out; };

function solve(s, H) {
  const name = `replay "${s.title || s.symbol}"`, bad = (t) => { throw new Error(`${name}: ${t}`); };
  if (!Array.isArray(s.steps) || s.steps.length < 2) bad('give at least two "steps"');
  ["title", "sub", "note"].forEach((k) => { if (/\{[^}]+\}/.test(s[k] || "")) bad(`placeholders do not work in "${k}"; write the number or move it into a step`); });
  s.steps.forEach((q, k) => {
    if (!q.at || !q.say) bad(`step ${k + 1} needs "at" and "say"`);
    if (q.act && !TYPE[q.act]) bad(`step ${k + 1}: "act" is one of ${Object.keys(TYPE).join(", ")}`);
    if (q.ask && (!q.ask.q || !Array.isArray(q.ask.options) || q.ask.options.length < 2 || !q.ask.after)) bad(`step ${k + 1}: "ask" needs "q", two or more "options" and "after"`);
    if (q.ask && q.ask.best != null && !q.ask.options[q.ask.best]) bad(`step ${k + 1}: "best" is not the index of an option`);
  });
  const tr = s.trade, steps = s.steps, own = s.marks || [], levels = s.levels || [];
  if (tr && (tr.entry == null || tr.stop == null || !/^(long|short)$/.test(tr.side || ""))) bad('"trade" needs "side" (long or short), "entry" and "stop"');
  // everything that needs a date or a price goes through price.resolve as a mark or a level, and is read back by position
  const marks = [], at = (d, text) => marks.push([d, "note", text || ""]) - 1;
  const stepM = steps.map((q) => marks.push([q.at, TYPE[q.act] || "note", q.say].concat(q.ring != null ? [q.ring] : [])) - 1);
  const ownM = own.map((m) => marks.push(m) - 1);
  const askM = steps.map((q) => (q.ask ? { q: at(q.at, q.ask.q), after: at(q.at, q.ask.after) } : null));
  const startM = at(s.start || steps[0].at);
  const lvM = levels.map((l) => refs(l[0]).map((d) => at(d)));
  let trM = null, isIn, isOut, inStep, outStep, inRef, outRef;
  if (tr) {
    isIn = (q) => (tr.side === "long" ? q.act === "buy" : q.act === "short"); isOut = (q) => (tr.side === "long" ? q.act === "sell" : q.act === "cover");
    // the trade opens on the later of the two: the date inside the entry (often the bar whose high is the trigger) and the first step that opens it
    inRef = [refs(tr.entry)[0], (steps.filter(isIn)[0] || {}).at].filter(Boolean).sort().pop();
    if (!inRef) bad(`"trade.entry" has no date and no step has "act": "${tr.side === "long" ? "buy" : "short"}"`);
    outStep = steps.filter(isOut).pop(); outRef = outStep && outStep.at;
    trM = { in: at(inRef), out: outRef ? at(outRef) : null };
  }
  const extra = tr ? [[tr.entry, "Entry"], [tr.stop, "Stop"]].concat(tr.target != null ? [[tr.target, "Target"]] : []) : [];
  const T = H.price.resolve(Object.assign({}, s, { kind: "price", marks, spans: s.spans, levels: levels.concat(extra) }));
  const M = T.marks, main = T.panels[0], n = T.x.length, idx = (k) => M[k][0];
  const start = idx(startM);
  if (start < 2) bad('"start" must leave at least three bars visible');
  stepM.forEach((k, j) => {
    if (idx(k) < start) bad(`step ${j + 1} (${steps[j].at}) lies before "start"`);
    if (j && idx(k) < idx(stepM[j - 1])) bad(`step ${j + 1} (${steps[j].at}) lies before the step in front of it`);
  });
  // beats: what one press of Next brings. A question is followed by its answer, told when the bars have reached the next step
  const beats = [];
  if (idx(stepM[0]) > start) beats.push({ i: start, say: `**${T.x[start]}.** Everything to the right of this bar is still unknown.` });
  steps.forEach((q, j) => {
    const i = idx(stepM[j]), last = j === steps.length - 1, b = { i, say: M[stepM[j]][2], act: q.act || "note", step: j };
    beats.push(b);
    if (q.ask) {
      b.q = M[askM[j].q][2]; b.o = q.ask.options;
      beats.push({ i: last ? n - 1 : idx(stepM[j + 1]), say: M[askM[j].after][2], after: true, best: q.ask.best == null ? null : q.ask.best });
    }
  });
  beats[beats.length - 1].end = n - 1;
  // letters follow the dates, on the live chart and in the list alike
  const list = stepM.map((k, j) => ({ m: M[k], j, act: steps[j].act || "note" })).concat(ownM.map((k) => ({ m: M[k], j: null, act: M[k][1] })));
  list.sort((a, b) => a.m[0] - b.m[0]);
  const mk = list.map((q, k) => ({ i: q.m[0], t: TYPE[q.act] || "note", a: q.act, l: String.fromCharCode(97 + k), p: q.m[4] == null ? null : q.m[4], text: q.m[2], when: T.x[q.m[0]], b: q.j == null ? null : beats.findIndex((b) => b.step === q.j) }));
  const lv = main.levels.slice(0, levels.length).map((l, k) => [l[0], l[1], Math.max.apply(null, [l[2] || 0].concat(lvM[k].map(idx))), l[3] == null ? null : l[3], levels[k][2] != null || lvM[k].length ? 1 : 0]);
  let trade = null;
  if (tr) {
    const v = main.levels.slice(levels.length).map((l) => l[0]), e = v[0], st = v[1], i = idx(trM.in), side = tr.side === "long" ? 1 : -1;
    if ((e - st) * side <= 0) bad(`the stop (${st}) is on the wrong side of the entry (${e}) for a ${tr.side} trade`);
    trade = { side, e, s: st, t: v[2] == null ? null : v[2], i, b: (mk.filter((q) => q.i === i && q.b != null)[0] || {}).b, x: null };
    if (outStep) { const q = mk.filter((z) => z.b != null && beats[z.b].step === steps.indexOf(outStep))[0]; trade.x = q.i; trade.xb = q.b; trade.xp = q.p != null ? q.p : (main.candles ? main.candles[q.i][3] : main.lines[0].values[q.i]); }
  }
  return { T, main, n, start, beats, mk, lv, trade, levels, tr, inRef, outRef };
}

// the same episode as a still chart
function still(s, r, H) {
  const tape = Object.assign({}, r.T), n = r.n;
  const lv = r.lv.map((l) => [l[0], l[1]].concat(l[2] || l[3] != null ? [l[2], l[3] == null ? n - 1 : l[3]] : []));
  if (r.trade) {
    const t = r.trade, to = t.x == null || t.x - t.i < n * 0.12 ? n - 1 : t.x; // a very short trade keeps its lines to the edge, so that their names can be read
    [[t.e, "Entry"], [t.s, "Stop"]].concat(t.t == null ? [] : [[t.t, "Target"]]).forEach((q) => lv.push([q[0], q[1], t.i, Math.max(to, t.i)]));
  }
  tape.panels = [Object.assign({}, r.main, { levels: lv })].concat(r.T.panels.slice(1));
  tape.marks = r.mk.map((m) => [m.i, m.t, (/^(add|short|cover)$/.test(m.a) ? `**${{ add: "Add", short: "Sold short", cover: "Covered" }[m.a]}.** ` : "") + m.text, m.when].concat(m.p != null ? [m.p] : []));
  return H.tape(tape);
}

// what the browser half needs, as plain data (also used by the "trades" kind, which loads replays on demand)
function pack(s, H) {
  const r = solve(s, H), T = r.T, main = r.main;
  const vol = T.panels.filter((p) => p.bars)[0], cmp = T.panels.filter((p, k) => k && !p.bars)[0];
  const line = (l) => ({ n: l.name, k: l.c, v: l.values });
  const data = {
    name: main.name, x: T.x, ticks: T.ticks, ses: T.sessions || [], u: main.unit, dp: main.dp, log: !!main.log, start: r.start,
    c: main.candles || null, px: main.candles ? null : main.lines[0].values, ln: (main.candles ? main.lines : main.lines.slice(1)).map(line),
    v: vol ? vol.bars : null, vu: vol ? vol.unit : "", vl: vol && vol.lines ? vol.lines[0].values : null, cmp: cmp ? { n: cmp.name, v: cmp.lines[0].values } : null,
    lv: r.lv, sp: T.spans || [], mk: r.mk.map((m) => ({ i: m.i, t: m.t, l: m.l, p: m.p, b: m.b, tip: `${m.when}: ${m.text.replace(/\*\*/g, "")}` })), tr: r.trade,
    beats: r.beats.map((b) => { const o = { i: b.i, s: H.inl(b.say), a: b.act }; if (b.o) { o.q = H.inl(b.q); o.o = b.o.map(H.inl); } if (b.after) { o.after = 1; o.best = b.best; } if (b.end != null) o.end = b.end; return o; }),
  };
  return { r, T, data };
}

module.exports = {
  kind: "replay",
  pack,
  render(s, H) {
    const p = pack(s, H), r = p.r, T = p.T, data = p.data;
    const html = still(s, r, H), cut = html.indexOf('<details class="fig-data">');
    // the price figure adds its own source line and data notes; do the same when the author gave none
    const auto = (T.note ? H.inl(s.note ? T.note.replace(s.note, "").trim() : T.note) + " " : "") + (s.source ? "" : `<span class="fsrc">Source: ${T.sourceUrl ? `<a href="${H.esc(T.sourceUrl)}" target="_blank" rel="noopener">${H.inl(T.source)}</a>` : H.inl(T.source)}</span>`);
    return `<div class="rp" data-kind="replay" data-spec="${H.esc(JSON.stringify(data))}"><div class="rp-still">${cut < 0 ? html : html.slice(0, cut)}</div></div>${cut < 0 ? "" : html.slice(cut)}${auto.trim() ? `<p class="fnote">${auto}</p>` : ""}`;
  },
  md(s, H) {
    const r = solve(s, H);
    const rows = r.beats.map((b, k) => {
      const act = b.act && b.act !== "note" ? ` (${b.act})` : "";
      return `${k + 1}. ${b.after ? "*What happened:*" : b.step == null ? "" : `**${r.T.x[b.i]}**${act}:`} ${b.say}${b.o ? ` *${b.q}* ${b.o.join(" / ")}` : ""}`.replace(/  +/g, " ");
    });
    const m = r.main, money = (v) => H.fmt(v, m.unit, false, m.dp), t = r.trade;
    return rows.join("\n") + (t ? `\n\nEntry ${money(t.e)}, stop ${money(t.s)}${t.t == null ? "" : `, target ${money(t.t)}`}${t.x == null ? "" : `, exit ${money(t.xp)} (${H.fmt(((t.xp - t.e) * t.side) / Math.abs(t.e - t.s), "", true, 1)}R)`}.` : "") + "\n\n(Bar-by-bar replay: see the published note.)";
  },
};
