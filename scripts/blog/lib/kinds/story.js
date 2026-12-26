// One picture explained in steps while the page scrolls. The picture is any line, bar, hbar, scatter, price or tape figure.
// { "kind": "story", "title": "…", "graphic": { "kind": "line", … }, "steps": [{ "say": "…", "focus": { "from": "1998", "to": "2003" } }] }
// focus: { from, to } on the x axis · { series: [names] } · { rows: [labels] } (hbar rows, bar columns, scatter dots by label) · null (everything).
//   from/to may be combined with series. On a price chart from/to are dates (a day without a bar moves inward to the next one) and
//   `say` takes the price placeholders ({c@DATE}, {move:D1,D2}, {=…}). On a tape chart `series` also takes a panel's name.
// The positions are worked out here, so the browser half only moves two veils and dims elements.
const KIND = { line: 1, bar: 1, hbar: 1, scatter: 1, price: 1, tape: 1 };
const list = (v) => (v == null ? [] : [].concat(v));

function prepare(s, H) {
  const g0 = s.graphic;
  if (!g0 || !KIND[g0.kind]) throw new Error("story: graphic must be a figure of kind line, bar, hbar, scatter, price or tape");
  if (!Array.isArray(s.steps) || s.steps.length < 2 || s.steps.length > 8) throw new Error("story: give 3 to 7 steps");
  s.steps.forEach((p, i) => { if (!p.say) throw new Error(`story: step ${i + 1} has no "say"`); });
  let g = Object.assign({}, g0, { title: g0.title || s.title }), says = s.steps.map((p) => p.say), lookup = null;
  if (g0.drawn && !/Illustration, not real prices/.test(s.title || "")) throw new Error('story: a drawn chart needs "Illustration, not real prices" in the title of the story');
  if (g0.kind === "price") {
    const iv = g0.interval || "1d", drawn = !!g0.drawn, keys = drawn ? null : H.price.load(g0).bars.map((b) => b[0]);
    const coarse = iv === "1wk" || iv === "1mo";
    lookup = (ref, end) => {
      if (drawn) return +ref - 1;
      ref = String(ref); let k = -1;
      if (end || coarse) { for (let i = keys.length - 1; i >= 0; i--) if (keys[i].slice(0, ref.length) <= ref) { k = i; break; } if (k < 0) k = end ? -1 : 0; }
      else k = keys.findIndex((x) => x.slice(0, ref.length) >= ref);
      if (k < 0) throw new Error(`story: "${ref}" lies outside the chart (${keys[0]} to ${keys[keys.length - 1]})`);
      return k;
    };
    // the text of each step passes through the price chart's own placeholder filler, as the label of a throw-away span
    const at = drawn ? 1 : keys[0], own = (g0.spans || []).length;
    const t = H.price.resolve(Object.assign({}, g, { spans: (g0.spans || []).concat(says.map((x) => [at, at, x])) }));
    says = t.spans.slice(own).map((q) => q[2]); t.spans = t.spans.slice(0, own); g = t;
  }
  return { g, says, focus: s.steps.map((p, i) => focus(p.focus, g, lookup, H, i + 1)) };
}

function focus(f, g, lookup, H, no) {
  if (!f) return null;
  const out = {}, dim = [], names = list(f.series), rows = list(f.rows).map(String), k = g.kind;
  const miss = (what, name, have) => { throw new Error(`story: step ${no}: ${what} "${name}" is not in the graphic (it has: ${have.slice(0, 40).join(", ")})`); };
  const pick = (what, wanted, have) => wanted.map((w) => { const i = have.map(String).indexOf(String(w)); if (i < 0) miss(what, w, have); return i; });
  if (f.from != null || f.to != null) {
    const ends = [f.from == null ? f.to : f.from, f.to == null ? f.from : f.to];
    if (k === "scatter") {
      const xs = g.points.map((p) => p[0]), sx = H.nice(Math.min.apply(null, xs), Math.max.apply(null, xs), g.xTicks || 6);
      const px = ends.map((v) => { const q = ((+v - sx.lo) / (sx.hi - sx.lo)) * 100; return g.reverseX ? 100 - q : q; });
      out.l = Math.min(px[0], px[1]); out.r = Math.max(px[0], px[1]);
    } else if (k === "hbar") {
      const q = pick("row", ends, g.rows.map((r) => r[0])); for (let i = q[0]; i <= q[1]; i++) rows.push(String(g.rows[i][0]));
    } else {
      const n = g.x.length, q = lookup ? [lookup(ends[0]), lookup(ends[1], true)] : pick("x label", ends, g.x);
      if (q[1] < q[0]) throw new Error(`story: step ${no}: "to" comes before "from"`);
      if (k === "line") { out.l = ((q[0] - (q[0] === q[1] ? 0.5 : 0.12)) / (n - 1)) * 100; out.r = ((q[1] + (q[0] === q[1] ? 0.5 : 0.12)) / (n - 1)) * 100; }
      else { out.l = (q[0] / n) * 100; out.r = ((q[1] + 1) / n) * 100; }
    }
    if (out.l != null) { out.l = Math.max(0, +out.l.toFixed(2)); out.r = Math.min(100, +out.r.toFixed(2)); }
  }
  if (names.length) {
    if (k === "line" || k === "bar") {
      const have = (g.series || [{ name: g.title }]).map((r) => r.name || ""), i = pick("series", names, have);
      dim.push({ q: ".legend>span", i });
      if (k === "line") dim.push({ q: "path.ln,.dot", c: i.map((j) => "s" + (j + 1)) }); else dim.push({ q: ".slot .b", m: have.length, i });
    } else if (k === "scatter") {
      const i = pick("group", names, g.groups || [""]); dim.push({ q: ".legend>span", i }, { q: ".pt", c: i.map((j) => "s" + (j + 1)) });
    } else if (k === "tape") {
      const panels = g.panels.map((p) => p.name), lines = [], key = [], wantP = [], wantL = [], wantK = [];
      let at = 0;
      g.panels.forEach((p) => { if (p.candles) at += 2; (p.lines || []).forEach((l) => { lines.push(l.name); key.push(at++); }); });
      names.forEach((w) => { const a = panels.indexOf(w), b = lines.indexOf(w); if (a < 0 && b < 0) miss("line or panel", w, panels.concat(lines)); if (a >= 0) wantP.push(a); if (b >= 0) { wantL.push(b); wantK.push(key[b]); } });
      if (wantP.length) dim.push({ q: ".tp", i: wantP });
      if (wantL.length) dim.push({ q: "path.ln", i: wantL }, { q: ".tpn em>span", i: wantK });
    } else throw new Error(`story: step ${no}: an hbar has no series; use rows`);
  }
  if (rows.length) {
    if (k === "hbar") dim.push({ q: ".hrow", i: pick("row", rows, g.rows.map((r) => r[0])) });
    else if (k === "bar") dim.push({ q: ".slot", i: pick("column", rows, g.x) });
    else if (k === "scatter") { const have = g.points.map((p) => p[3] || ""); pick("dot", rows, have); dim.push({ q: ".pt", i: have.map((h, i) => (rows.indexOf(h) >= 0 ? i : -1)).filter((i) => i >= 0) }); }
    else throw new Error(`story: step ${no}: rows work on hbar, bar and scatter; use from and to`);
  }
  if (dim.length) out.dim = dim;
  return out.l == null && !out.dim ? null : out;
}

module.exports = {
  kind: "story",
  render(s, H) {
    const { g, says, focus } = prepare(s, H);
    let html = H.render(g), tail = "";
    // the letter key and the number table belong under the story, not in the pinned picture
    html = html.replace(/<ol class="tkey">[\s\S]*?<\/ol>|<details class="fig-data">[\s\S]*?<\/details>/g, (m) => { tail += m; return ""; });
    const src = !s.source && g.source ? `Source: ${g.sourceUrl ? `<a href="${H.esc(g.sourceUrl)}" target="_blank" rel="noopener">${H.inl(g.source)}</a>` : H.inl(g.source)}` : "";
    const foot = [g.note ? H.inl(g.note) : "", src ? `<span class="fsrc">${src}</span>` : ""].filter(Boolean).join(" ");
    return `<div class="story" data-kind="story" data-spec="${H.esc(JSON.stringify({ f: focus }))}"><div class="st-pic"><div class="st-in">${html}</div></div><ol class="st-steps">${says.map((t) => `<li><p>${H.inl(t)}</p></li>`).join("")}</ol></div>${tail}${foot ? `<p class="fnote">${foot}</p>` : ""}`;
  },
  md(s, H) {
    const { says } = prepare(s, H);
    const g = Object.assign({}, s.graphic, { title: s.graphic.title || s.title }), t = require("../figures").toMarkdown(g, "");
    return says.map((x, i) => `${i + 1}. ${x}`).join("\n") + "\n\n" + t.slice(t.indexOf("\n\n") + 2);
  },
};
