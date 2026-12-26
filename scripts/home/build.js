#!/usr/bin/env node
// The public home page: options/<dir>/index.html -> web/public/home/<id>.html, all six, with a quiet menu beside the
// name (top left) that changes the view. DEFAULT is served at tapereader.us/ ; the others at /home/<id>. A visitor's choice is
// remembered on that device. Run after scripts/blog/build.js (the number of notes comes from there).
//   node scripts/home/build.js
const fs = require("fs"), path = require("path");
const WEB = path.join(__dirname, "..", "..", "web"), OUT = path.join(WEB, "public", "home");
const DEFAULT = "longtape";
const VIEWS = [
  ["longtape", "longtape", "The Long Tape", "99 years on one line", "#92d8bf"],
  ["horizon", "horizon", "Horizon", "Market falls as mountains", "#41639a"],
  ["question", "questions", "The Question", "Guess, then see", "#f1f0eb"],
  ["prints", "prints", "Prints", "Falling dots", "#df9b79"],
  ["reader", "reader", "The Reader", "The logo, awake", "#171716"],
  ["day", "wild", "Read the Day", "A headline made of candles", "#ffffff"],
];
const count = JSON.parse(fs.readFileSync(path.join(WEB, "lib", "blog-latest.json"), "utf8")).count;
const href = (id) => (id === DEFAULT ? "/" : "/home/" + id);

const css = `<style>
.hv-w{display:inline-flex;align-items:center;position:relative;z-index:20;pointer-events:auto}
.top{z-index:30!important}.hero>nav.pad{position:relative;z-index:30}
.hv{position:static;font:500 15px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0}
.hv summary{list-style:none;width:44px;height:44px;margin-left:-4px;display:grid;place-items:center;cursor:pointer;opacity:.5;border-radius:8px;transition:opacity .2s}
.hv summary::-webkit-details-marker{display:none}
.hv summary:hover,.hv[open] summary,.hv summary:focus-visible{opacity:1}
.hv summary svg{width:12px;height:12px;transition:transform .2s}.hv[open] summary svg{transform:rotate(180deg)}
.hv ul{position:absolute;left:0;top:calc(100% + 4px);margin:0;padding:6px;width:268px;list-style:none;background:#fff;color:#171716;border:1px solid #d5d4cc;border-radius:12px;box-shadow:0 14px 40px rgba(10,10,10,.22);cursor:default;text-align:left}
.hv li{margin:0;padding:0;border:0;opacity:1;visibility:visible;position:static}
.hv li a{display:grid;grid-template-columns:20px minmax(0,1fr);gap:0 12px;align-items:center;padding:8px 10px;min-height:48px;border-radius:8px;color:#171716;text-decoration:none;font-weight:600}
.hv li a:hover{background:#f1f0eb}.hv li a:focus-visible{outline:3px solid #1c5cab;outline-offset:-2px}
.hv li i{width:20px;height:20px;border-radius:50%;border:1px solid rgba(23,23,22,.25);grid-row:span 2}
.hv li small{display:block;font-size:13px;font-weight:400;color:#5d5b55;grid-column:2}
.hv li a[aria-current]{background:#f1f0eb}.hv li a[aria-current] i{box-shadow:0 0 0 2px #fff,0 0 0 4px #eb6834}
@media(prefers-reduced-motion:reduce){.hv *{transition:none!important}}
</style>`;
const menu = (id) => `<details class="hv"><summary aria-label="Change how this page looks" title="Change the view"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></summary><ul>${VIEWS.map((v) =>
  `<li><a href="${href(v[0])}" data-view="${v[0]}"${v[0] === id ? ' aria-current="page"' : ""}><i style="background:${v[4]}"></i><span>${v[2]}</span><small>${v[3]}</small></a></li>`).join("")}</ul></details>`;
// before anything is painted: the default address opens the view chosen last time on this device
const recall = `<script>try{var v=localStorage.getItem("home-view");if(location.pathname==="/"&&!location.search&&/^(${VIEWS.map((v) => v[0]).filter((v) => v !== DEFAULT).join("|")})$/.test(v))location.replace("/home/"+v)}catch(e){}</script>`;
const wire = `<script>(function(){var d=document.querySelector(".hv");if(!d)return;
["pointerdown","pointerup","touchstart","keydown"].forEach(function(n){d.addEventListener(n,function(e){if(n==="keydown"&&e.key==="Escape"){d.open=false;d.firstElementChild.focus()}e.stopPropagation()})});
document.addEventListener("pointerdown",function(){d.open=false});
d.addEventListener("click",function(e){var a=e.target.closest("a[data-view]");if(a)try{localStorage.setItem("home-view",a.getAttribute("data-view"))}catch(_){}e.stopPropagation()})})()</script>`;

fs.mkdirSync(OUT, { recursive: true });
VIEWS.forEach(([id, dir]) => {
  let h = fs.readFileSync(path.join(__dirname, "options", dir, "index.html"), "utf8");
  const once = (re, to) => { if (!re.test(h)) throw new Error(`${dir}: ${re} not found`); h = h.replace(re, to); };
  // the number of notes, typed by hand in the options
  h = h.replace(/\b45(?= (?:long |research )*notes)/g, count).replace(/\b40(?= more where)/g, count - 5);
  const title = h.match(/<title>([^<]*)/)[1], desc = (h.match(/<meta name="description" content="([^"]*)/) || [])[1] || "";
  const meta = `<link rel="canonical" href="https://tapereader.us/">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://tapereader.us/"><meta property="og:site_name" content="TapeReader">
<meta property="og:image" content="https://tapereader.us/home/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="TapeReader Research" href="/research/feed.xml">
`;
  once(/<\/title>/, () => "</title>\n" + (id === DEFAULT ? recall : "") + meta);
  once(/<\/head>/, () => css + "\n</head>");
  once(/<a class="brand"[\s\S]*?<\/a>/, (m) => `<span class="hv-w">${m}${menu(id)}</span>`);
  const at = h.lastIndexOf("</body>");
  h = h.slice(0, at) + wire + "\n" + h.slice(at);
  fs.writeFileSync(path.join(OUT, id + ".html"), h);
  console.log(href(id).padEnd(16), Math.round(h.length / 1024) + " KB");
});
