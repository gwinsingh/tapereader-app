// Puts research/edition2/martin-luk/top.md in place of the top half of the post (front matter and "Under the hood" stay as they are).
// The figure blocks are taken from the post unchanged: {{FIG:<module or kind>}} in top.md names each one.
// node splice-top.js
const fs = require("fs"), f = __dirname + "/../../../posts/2026-12-28-martin-luk.md";
const s = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"), top = fs.readFileSync(__dirname + "/top.md", "utf8").replace(/\r\n/g, "\n");
const fmEnd = s.indexOf("\n---\n", 4) + 5, hood = s.indexOf("\n## Under the hood");
if (fmEnd < 5 || hood < 0) throw new Error("front matter or hood not found");
const figs = s.slice(fmEnd, hood).match(/```figure[\s\S]*?```/g) || [];
const key = (b) => (/"module":\s*"([^"]+)"/.exec(b) || /"kind":\s*"([^"]+)"/.exec(b))[1];
let out = top.trim() + "\n", used = 0;
out = out.replace(/\{\{FIG:([a-z-]+)\}\}/g, (m, k) => { const b = figs.find((x) => key(x) === k); if (!b) throw new Error("no figure " + k); used++; return b; });
if (used !== figs.length) throw new Error("figures in the post: " + figs.length + ", placed: " + used);
fs.writeFileSync(f, s.slice(0, fmEnd) + "\n" + out + s.slice(hood));
console.log("top half replaced, " + used + " figures kept");
