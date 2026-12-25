#!/usr/bin/env node
// Share card (1200x630) for the year page: writes scripts/blog/site/img/og-year-2026.png with headless Chrome.
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const root = path.join(__dirname, "..", ".."), out = path.join(root, "scripts", "blog", "site", "img", "og-year-2026.png");
const pic = fs.readFileSync(path.join(root, "web", "public", "studies", "year-2026", "img", "earthset.webp")).toString("base64");
const chrome = [process.env.BROWSER, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].filter(Boolean).find((b) => fs.existsSync(b));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "yearcard-")), page = path.join(tmp, "card.html");
fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;color:#fff;font-family:"Segoe UI",sans-serif;background:#000 url(data:image/webp;base64,${pic}) no-repeat 50% calc(100% + 250px)/1200px auto}
.b{position:absolute;left:64px;top:48px;font:700 26px/1 "Segoe UI"}.b span{font-weight:400;color:#b9b9b4;margin-left:10px}h1{position:absolute;left:62px;top:112px;font:700 100px/.98 "Segoe UI";letter-spacing:-.045em}p{position:absolute;left:66px;top:326px;font:28px/1.3 Georgia,serif;color:#dcdcd6}</style>
<div class="b"><svg width="34" height="34" style="vertical-align:-7px;margin-right:11px" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27H17A11 11 0 1 0 6 16" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="17" cy="16" r="4" fill="#eb6834"/></svg>TapeReader<span>Research</span></div><h1>2026, seen<br>from a distance</h1><p>The whole year in one minute, and how<br>the biggest stories turned out.</p>`);
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + path.join(tmp, "profile"), "--window-size=1200,630", "--screenshot=" + out, "file:///" + page.replace(/\\/g, "/")], { stdio: "ignore", timeout: 40000 });
console.log(out, fs.statSync(out).size);
