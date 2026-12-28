// A book of trades: a picker of trade cards above one replay. One trade is on the page from the start; every other one is a small
// JSON file under site/assets/books/<book>/ that the browser fetches when its card is chosen, so a book can hold hundreds of trades.
// { "kind": "trades", "title": "…", "sub": "…", "book": "kristjan-kullamagi-winners", "open": "<id>", "filters": ["side", "setup", "year", "month", "outcome", "tag"], "tagName": "Kind" (the name of the tag filter), "sort": "date" }
// The book is scripts/blog/books/<book>.json: { "trades": [ { "id", "ticker", "name", "date" (entry, YYYY-MM-DD), "side": "long"/"short",
//   "setup", "held", "result" (words), "short" (the same in a few characters for the card, e.g. "+54%"), "pct" (a number, for sorting), "sign": 1 / -1 / 0 (won, lost, flat or unknown), "lesson", "tags": [], "replay": { …a replay figure spec… } } ] }
// Browser half: site/assets/kinds/trades.js. Without JavaScript the open trade is a still chart and the list is a table.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const replay = require("./replay");
const ROOT = path.join(__dirname, "..", "..");
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const when = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : d || ""; };

// inline text with markdown links (the shared inline helper makes none)
const link = (text, H) => String(text).split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map((p) => { const m = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(p); return m ? `<a href="${H.esc(m[2])}" target="_blank" rel="noopener">${H.inl(m[1])}</a>` : H.inl(p); }).join("");

function load(s) {
  if (!/^[a-z0-9-]+$/.test(s.book || "")) throw new Error('trades: give "book" (letters, digits, hyphens): the file books/<book>.json');
  const file = path.join(ROOT, "books", s.book + ".json");
  if (!fs.existsSync(file)) throw new Error(`trades: books/${s.book}.json does not exist`);
  const list = JSON.parse(fs.readFileSync(file, "utf8")).trades || [];
  if (list.length < 2) throw new Error(`trades "${s.book}": a book needs at least two trades`);
  const seen = {};
  list.forEach((t, k) => {
    ["id", "ticker", "date", "side", "result", "replay"].forEach((f) => { if (t[f] == null) throw new Error(`trades "${s.book}": trade ${k + 1} (${t.id || t.ticker || "?"}) has no "${f}"`); });
    if (!/^[a-z0-9-]+$/.test(t.id)) throw new Error(`trades "${s.book}": id "${t.id}" may hold only small letters, digits and hyphens`);
    if (seen[t.id]) throw new Error(`trades "${s.book}": id "${t.id}" is used twice`); seen[t.id] = 1;
  });
  return list;
}

// a small picture of the trade for its card: closes from two bars before the entry to the exit (or the end), 0..1
function spark(d) {
  const close = (i) => (d.c ? d.c[i][3] : d.px[i]), tr = d.tr, a = Math.max(0, (tr ? tr.i : d.start) - 2), b = tr && tr.x != null ? tr.x : d.x.length - 1;
  let v = []; for (let i = a; i <= b; i++) v.push(close(i));
  if (v.length > 28) { const out = []; for (let k = 0; k < 28; k++) out.push(v[Math.round((k / 27) * (v.length - 1))]); v = out; }
  const lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
  return v.map((x) => Math.round(((x - lo) / (hi - lo || 1)) * 100) / 100);
}

function build(s, H) {
  const list = load(s), open = s.open && list.some((t) => t.id === s.open) ? s.open : list[0].id;
  const dir = path.join(ROOT, "site", "assets", "books", s.book); fs.mkdirSync(dir, { recursive: true });
  const keep = {}, hash = crypto.createHash("md5");
  let first = null;
  const cards = list.map((t) => {
    let p;
    try { p = replay.pack(Object.assign({ name: t.name || t.ticker }, t.replay), H); } catch (e) { throw new Error(`trades "${s.book}", ${t.id}: ${e.message}`); }
    const src = t.replay.source ? link(t.replay.source, H) : "", json = JSON.stringify(p.data);
    if (t.id === open) first = { t, html: replay.render(Object.assign({ name: t.name || t.ticker }, t.replay), H) };
    const f = path.join(dir, t.id + ".json"); keep[t.id + ".json"] = 1; hash.update(json);
    if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== json) fs.writeFileSync(f, json);
    const o = { id: t.id, tk: t.ticker, nm: t.name || "", d: t.date, w: when(t.date), sd: t.side === "short" ? -1 : 1, su: t.setup || "", hd: t.held || "", rs: t.short || t.result, rl: t.short && t.short !== t.result ? t.result : "", pc: t.pct == null ? null : t.pct, sg: t.sign == null ? 0 : t.sign, ls: t.lesson ? H.inl(t.lesson) : "", tt: H.inl(t.replay.title || ""), sb: t.replay.sub ? H.inl(t.replay.sub) : "", src, sp: spark(p.data) };
    if (t.tags && t.tags.length) o.tg = t.tags;
    if (t.star) o.st = 1;
    return o;
  });
  // files of trades that left the book
  fs.readdirSync(dir).forEach((f) => { if (/\.json$/.test(f) && !keep[f]) fs.unlinkSync(path.join(dir, f)); });
  return { list, cards, open, first, v: hash.digest("hex").slice(0, 8) };
}

module.exports = {
  kind: "trades",
  uses: ["replay"],
  render(s, H) {
    const b = build(s, H), n = b.cards.length;
    const data = { book: s.book, v: b.v, open: b.open, cards: b.cards, filters: s.filters || (n > 14 ? ["side", "outcome", "year"] : []), sort: s.sort || "date", tagName: s.tagName || "", rail: n <= (s.railMax || 14) };
    const head = ["Trade", "Entry", "Side", "Setup", "Held", "Result", "What it shows"];
    const rows = b.list.map((t) => [`${t.ticker}${t.name ? " (" + t.name + ")" : ""}`, when(t.date), t.side, t.setup || "", t.held || "", t.result, (t.lesson || "").replace(/\*\*/g, "")]);
    const c0 = b.cards.filter((c) => c.id === b.open)[0];
    return `<div class="bk" data-kind="trades" data-spec="${H.esc(JSON.stringify(data))}"><div class="bk-pick"></div><div class="bk-head"><p class="bk-t"><b>${H.esc(c0.tk)}</b> ${c0.tt}</p></div><div class="bk-view">${b.first.html}</div></div>${H.dataTable(head, rows).replace("Show the numbers", `All ${n} trades as a table`)}`;
  },
  md(s, H) {
    const list = load(s);
    return `${list.length} trades, each replayed bar by bar in the published note.\n\n` + H.mdTable(["Trade", "Entry", "Side", "Setup", "Held", "Result", "What it shows"], list.map((t) => [t.ticker, when(t.date), t.side, t.setup || "", t.held || "", t.result, (t.lesson || "").replace(/\*\*/g, "")]));
  },
};
