#!/usr/bin/env node
// Builds the blog: scripts/blog/posts/*.md → static pages in web/public/research/ (served at tapereader.us/research).
//   node scripts/blog/build.js            build (drafts left out)
//   node scripts/blog/build.js --drafts   include posts marked draft: true (for local preview only)
// Plain Node, no install step: the Markdown parser is vendored in vendor/marked.min.js.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { marked } = require("./vendor/marked.min.js");
const fig = require("./lib/figures");
const { ROOT, loadSite, loadPosts, seriesOrder, fmtDate, collectionId, shortTitle } = require("./lib/posts");

const OUT = path.join(ROOT, "..", "..", "web", "public", "research");
const args = process.argv.slice(2);
const site = loadSite();
const BASE = site.base;
const esc = fig.esc;
const problems = [];

//   node scripts/blog/build.js --check --only <slug>   validate one post (draft or not) against the published ones; writes nothing
const CHECK = args.indexOf("--check") >= 0;
const ONLY = args.indexOf("--only") >= 0 ? args[args.indexOf("--only") + 1] : "";
// --only <slug> --out <folder>: write just that page (and the assets) into a scratch folder; used by research/edition2/page.js
const TO = args.indexOf("--out") >= 0 ? args[args.indexOf("--out") + 1] : "";
const notes = [];
// Two switches in site.json keep finished work in the repository but off the public site:
//   "hidden": [slugs] (or "hidden: true" in a post's front matter): the post is not built; links to it become plain text.
//   "showPlanned": false: series maps show only what is published (no progress bars, no "planned" names), and text
//   between <!-- planned --> and <!-- /planned --> in a post is left out.
// --hidden (with --drafts, for local preview) builds hidden posts and planned text as well.
const SHOW_HIDDEN = args.indexOf("--hidden") >= 0;
const SHOW_PLANNED = site.showPlanned !== false || SHOW_HIDDEN;
const hiddenList = [].concat(site.hidden || []);
const hidden = {};
// "onlyExpanded": true shows only the notes that have had their second edition (edition: 2 in the front matter)
const posts = loadPosts({ drafts: args.indexOf("--drafts") >= 0, only: ONLY }).filter((p) => {
  const h = p.hidden === true || hiddenList.indexOf(p.slug) >= 0 || (site.onlyExpanded === true && p.edition !== "2" && !p.link);
  if (h && !SHOW_HIDDEN && p.slug !== ONLY) { hidden[p.slug] = 1; return false; }
  return true;
});
const bySlug = {};
posts.forEach((p) => { if (bySlug[p.slug]) problems.push(`two posts share the slug "${p.slug}"`); bySlug[p.slug] = p; });
const planned = {};
Object.keys(site.series).forEach((id) => seriesOrder(site.series[id]).forEach((slug) => { planned[slug] = 1; }));
if (bySlug.archive) problems.push('a post has the slug "archive", which is the address of the list of all notes');

// collections (the shelf on the home page): every published post sits in exactly one
const colById = {};
site.collections.forEach((c) => { colById[c.id] = c; c.posts = []; });
posts.forEach((p) => {
  const id = collectionId(site, p);
  p.col = colById[id] || null;
  if (id && !p.col) problems.push(`${p.file}: collection "${id}" is not listed in site.json (under "collections")`);
  else if (!p.col && !p.draft) problems.push(`${p.file}: no collection (add "collection: <id>" to the front matter; the ids are in site.json)`);
  if (p.col) p.col.posts.push(p);
});
const shelf = site.collections.filter((c) => c.posts.length);

// ---------------------------------------------------------------- Markdown
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let ctx = null;
const CALLOUT = { take: "What to take from it", warn: "Limits", define: "In plain words", test: "A test worth running", note: "Note", memo: "In memory", short: "The one-minute version", card: "The rules on one card" };
// folds: closed until the reader opens them. "> [!more] Title" for detail, "> [!evidence] Title" for proof and method
const FOLD = { more: "More on this", evidence: "The evidence" };
const glossary = JSON.parse(fs.readFileSync(path.join(ROOT, "glossary.json"), "utf8"));

marked.use({
  renderer: {
    heading(text, level, raw) {
      let id = slugify(raw) || "section";
      while (ctx.ids[id]) id += "-2";
      ctx.ids[id] = 1;
      if (level === 2) ctx.toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
      return `<h${level} id="${id}">${text}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${level}>\n`;
    },
    code(code, lang) {
      if (lang !== "figure") return false;
      let spec;
      try { spec = JSON.parse(code); } catch (e) { problems.push(`${ctx.file}: figure ${ctx.figs + 1} is not valid JSON (${e.message})`); return ""; }
      ctx.figs += 1;
      if (fig.extra[spec.kind]) { [spec.kind].concat(fig.extra[spec.kind].uses || []).forEach((k) => { ctx.kinds[k] = 1; }); if (spec.kind === "custom") ctx.customs[spec.module] = 1; }
      try { return fig.render(spec, ctx.figs) + "\n"; } catch (e) { problems.push(`${ctx.file}: figure ${ctx.figs}: ${e.message}`); return ""; }
    },
    blockquote(quote) {
      const m = /^\s*<p>\[!(\w+)\][ \t]*([^\n<]*)(\n|<\/p>)/.exec(quote);
      if (!m) return false;
      const type = CALLOUT[m[1]] ? m[1] : "note";
      if (FOLD[m[1]]) {
        const inner = quote.slice(m[0].length);
        return `<details class="fold ${m[1]}"><summary>${m[2].trim() || FOLD[m[1]]}</summary><div>${m[3] === "\n" ? "<p>" + inner : inner}</div></details>\n`;
      }
      const rest = quote.slice(m[0].length);
      const body = m[3] === "\n" ? "<p>" + rest : rest;
      return `<aside class="callout ${type}"><div class="ct">${m[2].trim() || CALLOUT[type]}</div>${body}</aside>\n`;
    },
    link(href, title, text) {
      // [stop](def:stop): a word with its meaning one tap away (glossary.json)
      if (/^def:/.test(href)) {
        const g = glossary[href.slice(4)];
        if (!g) { problems.push(`${ctx.file}: "${href}" is not in glossary.json`); return text; }
        return `<button type="button" class="def" data-def="${esc(g)}">${text}</button>`;
      }
      const ext = /^https?:\/\//.test(href);
      if (!ext && href.indexOf(BASE + "/") === 0) {
        // a link to a part of a series that is planned but not published yet is shown as plain text; it turns into a
        // link by itself on the first build after that part is published
        const target = href.slice(BASE.length + 1).split("#")[0].replace(/\/$/, "");
        if (!bySlug[target] && (planned[target] || hidden[target])) { if (CHECK) notes.push(`${ctx.file}: link to ${href} is plain text until that post is published`); return text; }
        ctx.links.push(href);
      }
      return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ""}${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
    },
    table(header, body) {
      return `<div class="scroll"><table class="t"><thead>${header}</thead><tbody>${body}</tbody></table></div>\n`;
    },
  },
});

function renderBody(p) {
  ctx = { file: p.file, toc: [], ids: {}, figs: 0, links: [], kinds: {}, customs: {} };
  if (p.cover) ctx.customs[p.cover] = 1;
  const src = SHOW_PLANNED ? p.body : p.body.replace(/<!--\s*planned\s*-->[\s\S]*?<!--\s*\/planned\s*-->\s*/g, "");
  let html = marked.parse(src, { gfm: true, smartypants: true, headerIds: false, mangle: false });
  if (/<!--\s*FIGURE/.test(html)) problems.push(`${p.file}: a FIGURE placeholder is left in the text (turn it into a \`\`\`figure block)`);
  // a quote mark or apostrophe straight after a link, italics or a glossary word closes; the text pass sees only its own piece and opens it
  html = html.replace(/(<\/(?:a|em|strong|button|code)>)\u201c(?=[\s.,;:!?)<\u2014\u2013-]|$)/g, "$1\u201d").replace(/(<\/(?:a|em|strong|button|code)>)\u2018(?=[\s.,;:!?)<a-z]|$)/g, "$1\u2019");
  // a comma or full stop after a glossary word stays on its line
  html = html.replace(/(<button type="button" class="def"[^>]*>[^<]*<\/button>)([,.;:)]+)/g, '<span class="nb">$1$2</span>');
  // numeric table cells right-aligned: a cell holding only a number, percent or money amount
  html = html.replace(/<td>(\s*[+−-]?[$£€]?\d[\d,.]*\s?(?:%|x|bn|m|k|pp)?\s*)<\/td>/g, '<td class="num">$1</td>');
  const out = { html, toc: ctx.toc, figs: ctx.figs, links: ctx.links, kinds: Object.keys(ctx.kinds).filter((k) => k !== "custom"), customs: Object.keys(ctx.customs) };
  ctx = null;
  return out;
}

// ---------------------------------------------------------------- shell
const assetHash = crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, "site/assets/blog.css"))).update(fs.readFileSync(path.join(ROOT, "site/assets/blog.js"))).digest("hex").slice(0, 8);
// a file of the interactive figures: site/assets/kinds/x.js is served as assets/kinds/x.js, interactive/x.js as assets/custom/x.js
const assetFile = (f) => (f.indexOf("custom/") === 0 ? path.join(ROOT, "interactive", f.slice(7)) : path.join(ROOT, "site/assets", f));
const fileHash = (f) => crypto.createHash("md5").update(fs.readFileSync(assetFile(f))).digest("hex").slice(0, 8);
const assetsFor = (r, ext) => {
  const list = r.kinds.map((k) => `kinds/${k}.${ext}`).concat(r.customs.map((m) => `custom/${m}.${ext}`)).filter((f) => fs.existsSync(assetFile(f)));
  return ext === "js" && list.length ? ["kinds/_core.js"].concat(list) : list;
};
const url = (p) => BASE + (p ? "/" + p : "");
// the mark: a strip of tape running in and wrapping round a point (a reel, an eye, an orbit)
const MARK = '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27H17A11 11 0 1 0 6 16" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="17" cy="16" r="4" fill="#eb6834"/></svg>';
const tagLink = (t) => `<a class="tag" href="${url("tags/" + t)}">${esc(t)}</a>`;

function page(o) {
  const canonical = site.url + o.path;
  o.image = o.image || site.image;
  const nav = [["Collections", url("") + "#collections", "home"], ["All notes", url("archive"), "archive"], ["Tags", url("tags"), "tags"]]
    .map((n) => `<a href="${n[1]}"${o.nav === n[2] ? ' aria-current="page"' : ""}>${n[0]}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}${o.path === BASE ? "" : " · " + esc(site.title)}</title>
<meta name="description" content="${esc(o.description || site.description)}">
${site.index ? "" : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description || site.description)}">
<meta property="og:type" content="${o.article ? "article" : "website"}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${esc(site.title)}">
${o.image ? `<meta property="og:image" content="${esc(site.url + o.image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(o.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(site.url + o.image)}">` : '<meta name="twitter:card" content="summary">'}
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.description || site.description)}">${o.article && o.date ? `
<meta property="article:published_time" content="${o.date}">` : ""}${o.jsonld ? `
<script type="application/ld+json">${JSON.stringify(o.jsonld).replace(/</g, "\\u003c")}</script>` : ""}
<link rel="alternate" type="application/rss+xml" title="${esc(site.title)}" href="${url("feed.xml")}">
<link rel="icon" href="${url("assets/icon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${url("assets/icon-180.png")}">
<script>(function(){try{var t=localStorage.getItem("blog-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()</script>
<link rel="stylesheet" href="${url("assets/blog.css")}?v=${assetHash}">${(o.css || []).map((f) => `
<link rel="stylesheet" href="${url("assets/" + f)}?v=${fileHash(f)}">`).join("")}${o.style ? `
<style>${o.style}</style>` : ""}
</head>
<body class="${o.cls || ""}">
<a class="skip" href="#main">Skip to the text</a>
<header class="top"><div class="wrap">
  <div class="brand"><a href="/" aria-label="${esc(site.wordmark)} home page">${MARK}<b>${esc(site.wordmark)}</b></a><a class="sec" href="${url("")}">${esc(site.section)}</a></div>
  <nav aria-label="Sections">${nav}</nav>
  <button class="theme" type="button" aria-label="Switch between light and dark" title="Light / dark"><span></span></button>
</div></header>
<main id="main">
${o.body}
</main>
<footer class="foot"><div class="wrap">
  <p>${esc(site.disclaimer)}</p>
  <p><a href="/">Home</a> · <a href="${url("")}">Collections</a> · <a href="${url("archive")}">All notes</a> · <a href="${url("tags")}">Tags</a> · <a href="${url("feed.xml")}">RSS</a></p>
</div></footer>
<div id="tip" role="tooltip" hidden></div>
<script src="${url("assets/blog.js")}?v=${assetHash}" defer></script>${(o.js || []).map((f) => `
<script src="${url("assets/" + f)}?v=${fileHash(f)}" defer></script>`).join("")}
</body>
</html>
`;
}

// ---------------------------------------------------------------- pieces
const colUrl = (c) => (c.series ? url("series/" + c.series) : url("collections/" + c.id));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;

function postRow(p, inCollection) {
  const c = inCollection ? null : p.col;
  return `<article class="row" data-tags="${esc(p.tags.join(" "))}">
  <time datetime="${p.date}">${p.dateText}</time>
  <div>
    <h3><a href="${url(p.slug)}">${esc(p.title)}</a>${p.edition === "2" ? '<span class="badge new">Interactive</span>' : ""}${p.link ? `<span class="badge">${esc(p.linkBadge || "Full study")}</span>` : ""}</h3>
    <p>${esc(p.summary)}</p>
    <div class="meta">${p.tags.map(tagLink).join("")}<span>${p.link ? esc(p.linkKind || "multi-page study") : p.minutes + " min read"}</span>${c ? `<span>In: <a href="${colUrl(c)}">${esc(c.title)}</a></span>` : ""}</div>
  </div>
</article>`;
}

function rowsByYear(list) {
  let out = "", year = "";
  list.forEach((p) => {
    const y = p.date.slice(0, 4);
    if (y !== year) { out += `${year ? "</section>" : ""}<section class="year"><h2>${y}</h2>`; year = y; }
    out += postRow(p);
  });
  return out + (year ? "</section>" : "");
}

function seriesStats(s) {
  const order = seriesOrder(s);
  const done = order.filter((slug) => bySlug[slug]);
  const members = [].concat.apply([], s.groups.map((g) => g.members));
  return { order, done, total: order.length, members: members.length, membersDone: members.filter((m) => bySlug[m.post]).length };
}

// What each name of a series is known for, in a few words ("line" in the series file)
const lineOf = {};
Object.keys(site.series).forEach((id) => site.series[id].groups.forEach((g) => g.members.forEach((m) => { if (m.line) lineOf[m.post] = m.line; })));
const lastTouched = (c) => fmtDate(c.posts.map((p) => p.updated || p.date).sort().pop());
// the three notes a card shows: the chosen ones ("picks" of the collection in site.json), or the newest
const picks = (c) => (c.picks || []).map((s) => bySlug[s]).filter(Boolean).concat(c.posts.filter((p) => (c.picks || []).indexOf(p.slug) < 0)).slice(0, 3);

// One card of the shelf: what the collection is, how much of it exists, and three of its notes.
function shelfCard(c) {
  const s = c.series && site.series[c.series];
  let prog = "";
  if (s && !SHOW_PLANNED) {
        prog = `<p class="cmeta">${plural(c.posts.length, "note")} · updated ${lastTouched(c)}</p>`;
  } else if (s) {
    const st = seriesStats(s);
    prog = `<div class="prog" role="img" aria-label="${st.done.length} of ${st.total} parts published"><i style="width:${Math.max(2, (st.done.length / st.total) * 100).toFixed(1)}%"></i></div>
  <p class="cmeta">${st.done.length} of ${st.total} parts published · ${st.membersDone} of ${st.members} profiles · updated ${lastTouched(c)}</p>`;
  } else prog = `<p class="cmeta">${plural(c.posts.length, "note")} · updated ${lastTouched(c)}</p>`;
  return `<article class="ccard">
  <p class="kicker">${s ? "Series" : "Collection"}</p>
  <h3><a href="${colUrl(c)}">${esc(c.title)}</a></h3>
  <p class="csum">${esc(c.summary)}</p>
  ${prog}
  <ul class="clist">${picks(c).map((p) => `<li><a href="${url(p.slug)}">${esc(shortTitle(p))}</a>${lineOf[p.slug] ? `<span>${esc(lineOf[p.slug])}</span>` : `<time datetime="${p.date}">${p.dateText.replace(/ \d{4}$/, "")}</time>`}</li>`).join("")}</ul>
  <a class="call" href="${colUrl(c)}">${c.posts.length > 3 ? "See all " + c.posts.length : "Open the collection"}<span>→</span></a>
</article>`;
}

// The front of the home page (site.json "front"): one lead story with a picture across the page, and a quieter second one.
// Either is left out when its post is not published. A post that introduces a study leads straight to the study.
const front = site.front || {};
const target = (p) => p.link || url(p.slug);
function leadStory() {
  const f = front.lead, p = f && bySlug[f.slug];
  if (!p) return "";
  return `<section class="lead" data-href="${esc(target(p))}"${f.image ? ` style="background-image:url('${esc(f.image)}')"` : ""}><div class="wrap">
  <p class="when">${esc(f.kicker || (p.col ? p.col.title : ""))}<time datetime="${p.date}">${p.dateText}</time></p>
  <h2><a href="${esc(target(p))}">${esc(f.title || p.title)}</a></h2>
  <p class="say">${esc(f.text || p.summary)}</p>
  <span class="go" aria-hidden="true">${esc(f.cta || "Read it")}<i>→</i></span>
</div>${f.credit ? `<small>${esc(f.credit)}</small>` : ""}</section>
<script>try{var l=document.querySelector(".lead");if(localStorage.getItem("blog-seen")===l.dataset.href)l.classList.add("seen")}catch(e){}</script>`;
}
function secondStory() {
  const f = front.second, p = f && bySlug[f.slug];
  if (!p) return "";
  return `<section class="second"><div class="wrap">${f.aside ? `<p class="aside">${esc(f.aside)}</p>` : ""}<div>
  <h2><a href="${esc(target(p))}">${esc(f.title || p.title)}</a></h2>
  <p>${esc(f.text || p.summary)}</p>
  <span class="call" aria-hidden="true">${esc(f.cta || "Read it")}<span>→</span></span>
</div></div></section>`;
}

// The newest work, one line per collection and day, so a batch of series parts does not fill the page.
function latestLines(max, skip) {
  const groups = [], byKey = {};
  posts.filter((p) => p !== skip).forEach((p) => {
    const k = p.date + "|" + (p.col ? p.col.id : p.slug);
    if (!byKey[k]) { byKey[k] = { date: p.date, dateText: p.dateText, col: p.col, posts: [] }; groups.push(byKey[k]); }
    byKey[k].posts.push(p);
  });
  return groups.slice(0, max).map((g) => {
    const links = g.posts.map((p) => `<a href="${url(p.slug)}">${esc(g.posts.length > 1 ? shortTitle(p) : p.title)}</a>`);
    const more = links.length > 6 ? links.length - 5 : 0;
    if (more) links.splice(5);
    const list = more ? links.join(", ") + ` and <a href="${colUrl(g.col)}">${more} more</a>` : links.length > 1 ? links.slice(0, -1).join(", ") + " and " + links[links.length - 1] : links[0];
    const lead = g.posts.length > 1 ? `<span>${g.posts.length} new ${g.col && g.col.series ? "parts" : "notes"}:</span> ` : "";
    return `<li><time datetime="${g.date}">${g.dateText}</time><div>${g.col ? `<a class="lc" href="${colUrl(g.col)}">${esc(g.col.title)}</a>` : ""}<p>${lead}${list}</p></div></li>`;
  }).join("");
}

// ---------------------------------------------------------------- pages
const out = {};
const rendered = {};
posts.forEach((p) => { rendered[p.slug] = renderBody(p); });

// index
(function () {
  const counts = {};
  posts.forEach((p) => p.tags.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  const chips = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  const lead = front.lead && bySlug[front.lead.slug];
  // a collection whose only note is the lead story is not repeated on the shelf; it joins once it has a second one
  const cards = shelf.filter((c) => !(c.posts.length === 1 && c.posts[0] === lead));
  const body = `<h1 class="sr">${esc(site.title)}</h1>
${leadStory()}
${secondStory()}
<section class="library" id="collections"><div class="wrap">
  <header><div><h2>${esc(site.shelf.title)}</h2><p>${esc(site.shelf.text)}</p></div>
  <form class="find" action="${url("archive")}" role="search"><label><span>Search the notes</span><input name="q" type="search" placeholder="Search" autocomplete="off"></label><button type="submit">Search</button></form></header>
  <div class="shelf">${cards.map(shelfCard).join("")}</div>
</div></section>
<div class="wrap">
${site.status ? `<p class="status"><b>Note</b>${esc(site.status)}</p>` : ""}
<h2 class="sect">Recent notes</h2>
<ol class="lat">${latestLines(6, lead)}</ol>
<p class="allnotes"><a href="${url("archive")}">All ${posts.length} notes by date<span>→</span></a></p>
</div>`;
  out["index.html"] = page({ title: site.title, path: BASE, body, nav: "front", cls: "home" + (lead ? " has-lead" : ""), image: lead && lead.image,
    jsonld: { "@context": "https://schema.org", "@type": "WebSite", name: site.title, url: site.url + BASE, description: site.description } });
  out["archive.html"] = page({
    title: "All notes", path: url("archive"), nav: "archive", description: "Every note on the site, newest first.",
    body: `<div class="wrap">
<section class="hero small"><h1>All notes</h1><p class="lede">Every note, newest first. Search by name or subject, or narrow the list with a tag; the <a href="${url("")}">collections</a> group the same notes by project.</p></section>
<section class="list">
  <label class="find"><span>Search the notes</span><input id="q" type="search" placeholder="Search: a name, a style, a subject" autocomplete="off"></label>
  <div class="filter" role="group" aria-label="Filter by tag"><button type="button" class="chip on" data-tag="">All <i>${posts.length}</i></button>${chips.map((t) => `<button type="button" class="chip" data-tag="${esc(t)}" title="${esc(site.tags[t] || "")}">${esc(t)} <i>${counts[t]}</i></button>`).join("")}</div>
  ${rowsByYear(posts)}
  <p class="empty" hidden>No notes match.</p>
</section>
</div>`,
  });
})();

// tags
(function () {
  const map = {};
  posts.forEach((p) => p.tags.forEach((t) => { (map[t] = map[t] || []).push(p); }));
  const tags = Object.keys(map).sort();
  tags.forEach((t) => { if (!site.tags[t]) problems.push(`tag "${t}" is not described in site.json (add it under "tags")`); });
  out["tags.html"] = page({
    title: "Tags", path: url("tags"), nav: "tags",
    body: `<div class="wrap narrow"><section class="hero small"><h1>Tags</h1><p class="lede">Every note carries tags for the kind of work it is and the subject it covers.</p></section><ul class="taglist">${tags.map((t) => `<li><a class="tag big" href="${url("tags/" + t)}">${esc(t)}</a><span>${esc(site.tags[t] || "")}</span><i>${map[t].length}</i></li>`).join("")}</ul></div>`,
  });
  tags.forEach((t) => {
    out[`tags/${t}.html`] = page({
      title: `Notes tagged ${t}`, path: url("tags/" + t), nav: "tags", description: site.tags[t],
      body: `<div class="wrap"><section class="hero small"><p class="kicker"><a href="${url("tags")}">Tags</a></p><h1>${esc(t)}</h1><p class="lede">${esc(site.tags[t] || "")}</p></section><section class="list">${rowsByYear(map[t])}</section></div>`,
    });
  });
})();

// collections that are not a series: one page listing their notes
shelf.filter((c) => !c.series).forEach((c) => {
  out[`collections/${c.id}.html`] = page({
    title: c.title, path: url("collections/" + c.id), nav: "home", description: c.summary,
    body: `<div class="wrap"><section class="hero small"><p class="kicker"><a href="${url("")}">Collections</a></p><h1>${esc(c.title)}</h1><p class="lede">${esc(c.summary)}</p><p class="progtext">${plural(c.posts.length, "note")} · updated ${lastTouched(c)}</p></section><section class="list">${c.posts.map((p) => postRow(p, true)).join("")}</section></div>`,
  });
});

// series
Object.keys(site.series).forEach((id) => {
  const s = site.series[id], st = seriesStats(s);
  const groups = s.groups.map((g) => {
    const primer = bySlug[g.primer], background = bySlug[g.background];
    const shown = SHOW_PLANNED ? g.members : g.members.filter((m) => bySlug[m.post]);
    if (!SHOW_PLANNED && !shown.length) return "";
    const members = shown.map((m) => {
      const p = bySlug[m.post];
      return `<li class="${p ? "done" : "todo"}">${p ? `<a href="${url(p.slug)}">${esc(m.name)}</a>` : `<span>${esc(m.name)}</span>`}${p ? (m.line ? `<em>${esc(m.line)}</em>` : "") : `<small>${m.depth === "full" ? "planned · full profile" : "planned · short profile"}</small>`}</li>`;
    }).join("");
    return `<section class="group" id="${g.id}">
  <h3>${esc(g.title)}</h3>
  <p>${esc(g.blurb)}</p>
  ${g.primer && (primer || SHOW_PLANNED) ? `<div class="primer ${primer ? "done" : "todo"}">${primer ? `<a href="${url(primer.slug)}">Primer: ${esc(primer.title)}</a>` : "<span>Primer: planned</span>"}</div>` : background ? `<div class="primer done"><a href="${url(background.slug)}">Background: ${esc(background.title)}</a></div>` : ""}
  <ul>${members}</ul>
</section>`;
  }).join("");
  const published = st.order.filter((slug) => bySlug[slug]).map((slug) => bySlug[slug]).concat(posts.filter((p) => p.series === id && st.order.indexOf(p.slug) < 0));
  const body = `<div class="wrap">
<section class="hero small">
  <p class="kicker"><a href="${url("")}">Collections</a> <span>›</span> Series</p>
  <h1>${esc(s.title)}</h1>
  ${(SHOW_PLANNED && s.introPlanned ? s.introPlanned : s.intro).map((t, i) => `<p class="${i ? "" : "lede"}">${esc(t)}</p>`).join("")}
  ${SHOW_PLANNED ? `<div class="prog wide" role="img" aria-label="${st.done.length} of ${st.total} parts published"><i style="width:${Math.max(1, (st.done.length / st.total) * 100).toFixed(1)}%"></i></div>
  <p class="progtext">${st.done.length} of ${st.total} parts published: ${st.membersDone} of ${st.members} profiles and ${st.done.length - st.membersDone} of ${st.total - st.members} primers.${s.method && bySlug[s.method] ? ` <a href="${url(s.method)}">How each profile is researched</a>.` : ""}</p>` : `<p class="progtext">${plural(st.membersDone, "profile")}${s.start ? " and a guide" : ` and ${plural(st.done.length - st.membersDone, "primer")}`}.${s.method && bySlug[s.method] ? ` <a href="${url(s.method)}">How each profile is researched</a>.` : ""}</p>`}
</section>
${s.start ? `<h2 class="sect">Start here</h2>
<div class="start">${s.start.filter((x) => bySlug[x]).map((x) => `<a href="${url(x)}"><b>${esc(bySlug[x].title)}</b><span>${esc(bySlug[x].summary)}</span></a>`).join("")}</div>` : ""}
<h2 class="sect">The map: ${SHOW_PLANNED ? st.members : st.membersDone} names by style</h2>
<div class="groups">${groups}</div>
${s.also ? `<p class="also">${esc(s.also.text)} ${s.also.posts.filter((x) => bySlug[x]).map((x) => `<a href="${url(x)}">${esc(shortTitle(bySlug[x]))}</a>${lineOf[x] ? ` (${esc(lineOf[x])})` : ""}`).join(", ")}.</p>` : ""}
<h2 class="sect">${SHOW_PLANNED ? "Published so far, in reading order" : "Every part, in reading order"}</h2>
<section class="list">${published.map((p) => postRow(p, true)).join("")}</section>
</div>`;
  out[`series/${id}.html`] = page({ title: s.title, path: url("series/" + id), nav: "home", description: s.summary, body });
});

// posts
posts.forEach((p) => {
  const r = rendered[p.slug];
  const s = p.series && site.series[p.series];
  let seriesNav = "", kicker = "";
  if (s) {
    const order = seriesOrder(s).filter((slug) => bySlug[slug]);
    const i = order.indexOf(p.slug);
    const group = (s.start || []).indexOf(p.slug) >= 0 ? null : s.groups.filter((g) => g.primer === p.slug || g.members.some((m) => m.post === p.slug))[0];
    kicker = `<a href="${url("series/" + s.id)}">${esc(s.title)}</a>${group ? ` <span>›</span> <a href="${url("series/" + s.id)}#${group.id}">${esc(group.title)}</a>` : ""}`;
    const prev = i > 0 ? bySlug[order[i - 1]] : null, next = i >= 0 && i < order.length - 1 ? bySlug[order[i + 1]] : null;
    seriesNav = `<nav class="pn" aria-label="In this series">${prev ? `<a class="prev" href="${url(prev.slug)}"><small>Previous in the series</small><b>${esc(prev.title)}</b></a>` : "<span></span>"}${next ? `<a class="next" href="${url(next.slug)}"><small>Next in the series</small><b>${esc(next.title)}</b></a>` : `<a class="next" href="${url("series/" + s.id)}"><small>The whole series</small><b>${esc(s.title)}: the map</b></a>`}</nav>`;
  }
  if (!s && p.col) {
    const c = p.col, i = c.posts.indexOf(p);
    kicker = `<a href="${colUrl(c)}">${esc(c.title)}</a>`;
    const near = [c.posts[i - 1], c.posts[i + 1]].filter(Boolean);
    const cell = (q, cls) => `<a class="${cls}" href="${url(q.slug)}"><small>Also in ${esc(c.title)}</small><b>${esc(q.title)}</b></a>`;
    const whole = (cls) => `<a class="${cls}" href="${colUrl(c)}"><small>The whole collection</small><b>${esc(c.title)}: ${plural(c.posts.length, "note")}</b></a>`;
    const all = `<a class="next" href="${url("")}"><small>Everything else</small><b>All collections</b></a>`;
    seriesNav = `<nav class="pn" aria-label="In this collection">${near.length === 2 ? cell(near[0], "prev") + cell(near[1], "next") : near.length === 1 ? cell(near[0], "prev") + whole("next") : whole("prev") + all}</nav>`;
  }
  const toc = r.toc.length >= 3 ? `<nav class="toc" aria-label="On this page"><details open><summary>On this page</summary><ol>${r.toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join("")}</ol></details></nav>` : "";
  const linkBox = p.link ? `<p class="cta"><a href="${esc(p.link)}">${esc(p.linkText || "Open the full study")}<span>→</span></a></p>` : "";
  const e2 = p.edition === "2";
  if (e2) ["hook", "accent", "accentDark", "cover", "coverAlt", "updated"].forEach((k) => { if (!p[k]) problems.push(`${p.file}: edition 2 needs "${k}" in the front matter`); });
  if (p.cover && !fs.existsSync(assetFile(`custom/${p.cover}.js`))) problems.push(`${p.file}: cover scene interactive/${p.cover}.js does not exist`);
  const cover = !e2 ? "" : `<header class="cover"><div class="scene" data-cover="${esc(p.cover)}" role="img" aria-label="${esc(p.coverAlt)}"></div><div class="wrap"><div class="ctext">
  ${kicker ? `<p class="kicker">${kicker}</p>` : ""}
  <h1>${esc(p.title)}</h1>
  <p class="hook">${esc(p.hook)}</p>
  ${p.fit ? `<p class="fit">${String(p.fit).split(/\s*·\s*/).map((x) => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
  <p class="cmeta2"><span>${p.minutes} min read${p.hood ? ", " + (p.then || "then the tests") : ""}</span><span>Updated ${p.updatedText}</span></p>
</div></div></header>
`;
  const body = `${cover}<div class="wrap post${toc ? " has-toc" : ""}">
${e2 ? "" : `<header class="phead">
  ${kicker ? `<p class="kicker">${kicker}</p>` : ""}
  <h1>${esc(p.title)}</h1>
  <p class="standfirst">${esc(p.summary)}</p>
  <div class="meta"><time datetime="${p.date}">${p.dateText}</time>${p.updatedText ? `<span>updated ${p.updatedText}</span>` : ""}<span>${p.link ? esc(p.linkKind || "multi-page study") : p.minutes + " min read"}</span>${p.tags.map(tagLink).join("")}</div>
  ${linkBox}
</header>`}
${toc}
<article class="prose">
${r.html}
${p.link ? linkBox : ""}
</article>
<footer class="pfoot">
  ${e2 ? `<p class="meta">First published ${p.dateText}. ${p.tags.map(tagLink).join("")}</p>` : ""}
  ${seriesNav}
  <p class="disc">${esc(site.disclaimer)} Figures and facts are dated; check the sources before relying on them.</p>
</footer>
</div>`;
  out[`${p.slug}.html`] = page({ title: p.title, path: url(p.slug), description: p.summary, article: true, body, cls: "article" + (e2 ? " e2" : ""), js: assetsFor(r, "js"), css: assetsFor(r, "css"), style: e2 ? `:root{--note:${p.accent}}:root[data-theme="dark"]{--note:${p.accentDark}}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--note:${p.accentDark}}}` : "", image: p.image, date: p.date,
    jsonld: { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.summary, datePublished: p.date, dateModified: p.updated || p.date,
      url: site.url + url(p.slug), image: site.url + (p.image || site.image), publisher: { "@type": "Organization", name: site.title, url: site.url + BASE, logo: site.url + url("assets/icon-180.png") } } });
  r.links.forEach((href) => {
    const target = href.slice(BASE.length + 1).split("#")[0].replace(/\/$/, "");
    if (target && !out[target + ".html"] && !bySlug[target] && !/^(tags|series|collections)(\/|$)/.test(target)) {
      // while checking one draft, a link to a planned part of a series is only noted: it may be published in the same round
      const planned = CHECK && Object.keys(site.series).some((id) => seriesOrder(site.series[id]).indexOf(target) >= 0);
      (planned ? notes : problems).push(`${p.file}: link to ${href} has no page${planned ? " yet (fine only if that post is published in the same round)" : ""}`);
    }
  });
});

// feed
(function () {
  const items = posts.slice(0, 30).map((p) => `<item><title>${esc(p.title)}</title><link>${site.url}${url(p.slug)}</link><guid>${site.url}${url(p.slug)}</guid><pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate><description>${esc(p.summary)}</description>${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}</item>`).join("\n");
  out["feed.xml"] = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.title)}</title><link>${site.url}${BASE}</link><description>${esc(site.description)}</description><language>en</language>\n${items}\n</channel></rss>\n`;
})();

// sitemap (search engines; robots.txt at the site root points to it)
(function () {
  const pages = Object.keys(out).filter((rel) => /\.html$/.test(rel)).map((rel) => {
    const slug = rel.replace(/\.html$/, ""), p = bySlug[slug];
    const loc = site.url + (slug === "index" ? BASE : url(slug));
    return `<url><loc>${loc}</loc>${p ? `<lastmod>${p.updated || p.date}</lastmod>` : ""}</url>`;
  }).concat(posts.filter((p) => p.link && p.link[0] === "/").map((p) => `<url><loc>${site.url}${p.link}</loc><lastmod>${p.updated || p.date}</lastmod></url>`));
  out["sitemap.xml"] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pages.join("\n") + "\n</urlset>\n";
})();

// ---------------------------------------------------------------- write
if (TO) {
  const mine = problems.filter((m) => m.indexOf(ONLY + ".md") >= 0);
  if (mine.length) console.error("Problems to fix:\n- " + mine.join("\n- "));
  if (!out[ONLY + ".html"]) process.exit(1);
  fs.mkdirSync(TO, { recursive: true });
  fs.writeFileSync(path.join(TO, ONLY + ".html"), out[ONLY + ".html"]);
  copyDir(path.join(ROOT, "site", "assets"), path.join(TO, "assets"));
  copyDir(path.join(ROOT, "interactive"), path.join(TO, "assets", "custom"));
  const p = bySlug[ONLY];
  console.log(`${p.words} words open, ${p.minutes} min, ${rendered[ONLY].figs} figures, interactive: ${rendered[ONLY].kinds.concat(rendered[ONLY].customs).join(", ") || "none"}`);
  process.exit(0);
}
if (CHECK) {
  const mine = (list) => (ONLY ? list.filter((m) => m.indexOf(ONLY + ".md") >= 0) : list);
  const p = ONLY && bySlug[ONLY];
  if (ONLY && !p) { console.error(`No post with the slug "${ONLY}" in posts/`); process.exit(1); }
  if (p) console.log(`${p.file}: ${p.words} words, ${rendered[p.slug].figs} figures, ${p.minutes} min read`);
  if (mine(notes).length) console.log("Notes:\n- " + mine(notes).join("\n- "));
  if (mine(problems).length) { console.error("Problems to fix:\n- " + mine(problems).join("\n- ")); process.exit(1); }
  console.log("Check passed. Nothing was written.");
  process.exit(0);
}
if (problems.length && args.indexOf("--loose") >= 0) {
  // preview only: never publish a loose build
  console.warn("Built anyway (--loose). Still to fix before publishing:\n- " + problems.join("\n- "));
} else if (problems.length) {
  console.error("Not built. Fix these first (or preview anyway with --loose):\n- " + problems.join("\n- "));
  process.exit(1);
}
fs.rmSync(OUT, { recursive: true, force: true });
Object.keys(out).forEach((rel) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, out[rel]);
});
function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from, { withFileTypes: true }).forEach((e) => {
    if (e.isDirectory()) copyDir(path.join(from, e.name), path.join(to, e.name));
    else fs.copyFileSync(path.join(from, e.name), path.join(to, e.name));
  });
}
copyDir(path.join(ROOT, "site", "assets"), path.join(OUT, "assets"));
copyDir(path.join(ROOT, "site", "img"), path.join(OUT, "img"));
copyDir(path.join(ROOT, "interactive"), path.join(OUT, "assets", "custom"));
// the home page of the Next app shows the latest notes from this file
const published = posts.filter((p) => !p.draft);
fs.writeFileSync(path.join(ROOT, "..", "..", "web", "lib", "blog-latest.json"), JSON.stringify({
  count: published.length,
  posts: published.slice(0, 6).map((p) => ({ title: p.title, slug: p.slug, date: p.date, dateText: p.dateText, summary: p.summary, tags: p.tags })),
  // the shelf, for the collection cards on the home page of the Next app (web/components/BlogSection.tsx)
  collections: shelf.map((c) => {
    const s = c.series && site.series[c.series], st = s && seriesStats(s);
    const own = c.posts.filter((p) => !p.draft);
    return {
      id: c.id, title: c.title, summary: c.summary, href: colUrl(c), series: !!s, count: own.length, updated: own[0] ? own[0].dateText : "",
      progress: st ? { done: st.done.length, total: st.total } : null,
      latest: own.slice(0, 3).map((p) => ({ title: shortTitle(p), slug: p.slug, dateText: p.dateText.replace(/ \d{4}$/, "") })),
    };
  }).filter((c) => c.count),
}, null, 2) + "\n");
const figs = posts.reduce((a, p) => a + rendered[p.slug].figs, 0);
console.log(`Built ${posts.length} posts (${figs} figures), ${Object.keys(out).length} files → ${path.relative(process.cwd(), OUT)}`);
posts.forEach((p) => console.log(`  ${p.date}  ${BASE}/${p.slug}  ${p.words} words, ${rendered[p.slug].figs} figures`));
void fmtDate;
