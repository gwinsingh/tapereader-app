#!/usr/bin/env node
// Share cards (1200x630 PNG) for X, LinkedIn and messaging previews: og:image / twitter:image.
//   node scripts/blog/cards/make.js            writes every card in cards.json to site/img/og-<id>.png
//   node scripts/blog/cards/make.js buffett    one card
// Drawn as HTML and photographed by headless Chrome (Edge as a fallback; it sometimes exits without writing) (Windows paths below; set BROWSER to override).
// A post uses its card with "image: /blog/img/og-<id>.png" in the front matter; site.json "image" is the default.
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const cards = JSON.parse(fs.readFileSync(path.join(__dirname, "cards.json"), "utf8"));
const OUT = path.join(__dirname, "..", "site", "img");
const browsers = [process.env.BROWSER, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/chromium", "/opt/pw-browsers/chromium"].filter(Boolean);
const browser = browsers.find((b) => fs.existsSync(b));
if (!browser) { console.error("No Edge or Chrome found; set BROWSER to a Chromium binary."); process.exit(1); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// a row of candles in the trading-screen look: white up bars, black down bars
function candles(seed) {
  let p = 50, s = seed, out = "";
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const bars = [];
  for (let i = 0; i < 30; i++) {
    const o = p, c = p + (rnd() - 0.4) * 6, h = Math.max(o, c) + rnd() * 2, l = Math.min(o, c) - rnd() * 2;
    bars.push([o, h, l, c]); p = c;
  }
  const lo = Math.min.apply(null, bars.map((b) => b[2])), hi = Math.max.apply(null, bars.map((b) => b[1]));
  const y = (v) => 190 - ((v - lo) / (hi - lo)) * 180;
  bars.forEach((b, i) => {
    const x = i * 15, top = y(Math.max(b[0], b[3])), bot = y(Math.min(b[0], b[3]));
    out += `<line x1="${x + 5.5}" x2="${x + 5.5}" y1="${y(b[1])}" y2="${y(b[2])}" stroke="#171716" stroke-width="1.6"/>`;
    out += `<rect x="${x + 1}" y="${top}" width="9" height="${Math.max(2, bot - top)}" fill="${b[3] >= b[0] ? "#fff" : "#171716"}" stroke="#171716" stroke-width="1.6"/>`;
  });
  return `<svg width="450" height="200" viewBox="0 0 450 200">${out}</svg>`;
}

function html(c) {
  const stats = (c.stats || []).map((s) => `<div class="st"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f9f9f7;font-family:"Segoe UI",system-ui,sans-serif;color:#171716;position:relative;overflow:hidden}
.bar{position:absolute;left:0;top:0;bottom:0;width:18px;background:#171716}
.in{position:absolute;left:84px;right:84px;top:64px;bottom:56px;display:flex;flex-direction:column}
.brand{font:700 26px/1 "Segoe UI",sans-serif;letter-spacing:-.01em}.brand span{font-weight:400;color:#7d7b75;margin-left:10px}
.k{margin-top:46px;font:600 21px/1 "Segoe UI",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7d7b75}
h1{margin-top:18px;font:700 ${c.size || 76}px/1.04 "Segoe UI",sans-serif;letter-spacing:-.03em;max-width:${c.stats ? 1032 : 760}px}
p{margin-top:20px;font:30px/1.35 Georgia,Cambria,serif;color:#52514e;max-width:${c.stats ? 1000 : 640}px}
.stats{margin-top:auto;display:flex;gap:56px;border-top:2px solid #171716;padding-top:20px}
.st b{display:block;font:700 40px/1 "Segoe UI",sans-serif;letter-spacing:-.02em}.st span{display:block;margin-top:8px;font:19px/1.3 "Segoe UI",sans-serif;color:#52514e;max-width:300px}
.url{position:absolute;right:84px;top:66px;font:22px/1 Consolas,monospace;color:#7d7b75}
.cd{position:absolute;right:70px;bottom:70px;opacity:.95}
</style></head><body><div class="bar"></div>
<div class="url">${esc(c.url || "tapereader.us/research")}</div>
<div class="in"><div class="brand"><svg width="34" height="34" style="vertical-align:-7px;margin-right:11px" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27H17A11 11 0 1 0 6 16" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="17" cy="16" r="4" fill="#eb6834"/></svg>TapeReader<span>Research</span></div>
${c.kicker ? `<div class="k">${esc(c.kicker)}</div>` : ""}<h1>${esc(c.title)}</h1>${c.text ? `<p>${esc(c.text)}</p>` : ""}
${stats ? `<div class="stats">${stats}</div>` : ""}</div>
${c.candles ? `<div class="cd">${candles(c.candles)}</div>` : ""}
</body></html>`;
}

const only = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cards-"));
cards.filter((c) => !only || c.id === only).forEach((c) => {
  const src = path.join(tmp, c.id + ".html"), png = path.join(OUT, "og-" + c.id + ".png");
  fs.writeFileSync(src, html(c));
  execFileSync(browser, ["--headless=new", "--user-data-dir=" + path.join(tmp, "profile-" + c.id), "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--screenshot=" + png, "file:///" + src.split(path.sep).join("/")], { stdio: "pipe", timeout: 60000 });
  console.log("wrote", path.relative(process.cwd(), png), fs.statSync(png).size, "bytes");
});
