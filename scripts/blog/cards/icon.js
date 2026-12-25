#!/usr/bin/env node
// The home-screen icon: photographs site/assets/icon.svg with headless Chrome into site/assets/icon-180.png.
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const dir = path.join(__dirname, "..", "site", "assets"), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "icon-")), page = path.join(tmp, "i.html"), out = path.join(dir, "icon-180.png");
const chrome = [process.env.BROWSER, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].filter(Boolean).find((b) => fs.existsSync(b));
fs.writeFileSync(page, '<style>*{margin:0}body{background:#0b0c0e}svg{display:block;width:180px;height:180px}</style>' + fs.readFileSync(path.join(dir, "icon.svg"), "utf8"));
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=" + path.join(tmp, "p"), "--window-size=180,180", "--screenshot=" + out, "file:///" + page.split(path.sep).join("/")], { stdio: "ignore", timeout: 40000 });
console.log(out, fs.statSync(out).size);
