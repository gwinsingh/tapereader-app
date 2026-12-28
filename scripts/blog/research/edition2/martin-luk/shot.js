// Photographs the note like page.js --shot, with two differences made for this machine on 28 Dec 2026: headless Chrome saved the picture
// but did not exit, and its helper kept the shared screenshot profile locked. So this script uses a profile of its own, waits for the file,
// and then stops the whole process tree it started. It takes the same lock as page.js, so only one browser runs at a time.
// From tapereader-app: node scripts/blog/research/edition2/martin-luk/shot.js <name> [width=390] [height=844] [y=0] [--dark] [--t 6] [--do "js"] [--nobuild]
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), { spawn, spawnSync } = require("child_process");
const A = process.argv.slice(2), has = (f) => A.indexOf(f) >= 0, val = (f) => A[A.indexOf(f) + 1], slug = has("--slug") ? val("--slug") : "martin-luk";
const BLOG = path.join(__dirname, "..", "..", ".."), dir = path.join(os.tmpdir(), "edition2", slug), PUB = path.join(BLOG, "..", "..", "web", "public");
const nums = A.slice(1).filter((x, i, l) => /^[\d.]+$/.test(x) && l.slice(0, i).every((y) => /^[\d.]+$/.test(y))).map(Number), W = nums[0] || 390, HH = nums[1] || 844, Y = nums[2] || 0, T = has("--t") ? +val("--t") : null;
const out = path.join(__dirname, "shots", A[0] + ".png"); fs.mkdirSync(path.dirname(out), { recursive: true }); try { fs.unlinkSync(out); } catch (_) {}
if (!has("--nobuild")) { const b = spawnSync(process.execPath, [path.join(BLOG, "build.js"), "--only", slug, "--out", dir], { encoding: "utf8" }); if (b.status) { process.stdout.write(b.stdout + b.stderr); process.exit(1); } }
const lock = path.join(os.tmpdir(), "home-shot.lock"), nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let i = 0; ; i++) { try { fs.mkdirSync(lock); break; } catch (e) { try { if (Date.now() - fs.statSync(lock).mtimeMs > 70000) { fs.rmdirSync(lock); continue; } } catch (_) {} if (i > 600) { console.error("the browser queue is busy"); process.exit(1); } nap(300); } }
process.on("exit", () => { try { fs.rmdirSync(lock); } catch (_) {} });
const dark = has("--dark") ? '<script>document.documentElement.setAttribute("data-theme","dark")</script>' : "";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
let ch;
// a new profile folder for every picture (a stopped Chrome keeps its old one locked for minutes); older ones are removed when they have come free
const rm = (p) => { try { (fs.rmSync || fs.rmdirSync)(p, { recursive: true, force: true }); } catch (_) {} };
fs.readdirSync(os.tmpdir()).filter((x) => /^martin-luk-shot-\d+$/.test(x)).forEach((x) => rm(path.join(os.tmpdir(), x)));
const prof = path.join(os.tmpdir(), "martin-luk-shot-" + Date.now());
const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split("?")[0]);
  if (p === "/frame") { r.setHeader("content-type", types[".html"]); return r.end(`<!doctype html><style>body{margin:0;background:#888}iframe{border:0;display:block;background:#fff}</style><iframe id="f" width="${W}" height="${HH}" src="/research/${slug}${T != null ? "?t=" + T : ""}"></iframe><script>f.onload=function(){var w=f.contentWindow;setTimeout(function(){try{${has("--do") ? `w.eval(${JSON.stringify(val("--do")).replace(/</g, "\\u003c")})` : ""}}catch(e){w.document.title="DO "+e}w.document.documentElement.style.scrollBehavior="auto";w.scrollTo(0,${Y});${has("--at") ? `var e=w.document.querySelector(${JSON.stringify(val("--at"))});if(e)w.scrollTo(0,e.getBoundingClientRect().top+w.scrollY-${Y||20});` : ""}},700)}</script>`); }
  const c = [path.join(dir, p.replace(/^\/research\//, "")), path.join(dir, p.replace(/^\/research\//, "") + ".html"), path.join(PUB, p)].find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
  if (!c) { r.statusCode = 404; return r.end(); }
  r.setHeader("content-type", types[path.extname(c)] || "application/octet-stream"); let body = fs.readFileSync(c); if (/\.html$/.test(c)) body = body.toString().replace(/<head>/i, "<head>" + dark); r.end(body);
});
function done(m) { console.log(m); if (ch && ch.pid) spawnSync("taskkill", ["/PID", String(ch.pid), "/T", "/F"], { stdio: "ignore" }); srv.close(); setTimeout(() => process.exit(0), 200); }
srv.listen(0, "127.0.0.1", () => {
  const u = `http://127.0.0.1:${srv.address().port}/frame`, exe = "C:/Program Files/Google/Chrome/Application/chrome.exe";
  (function go(k) { // a profile just freed by the last picture can still be locked for a moment: try up to four times
    ch = spawn(exe, ["--headless=new", "--disable-gpu", "--no-first-run", "--disable-extensions", "--hide-scrollbars", "--user-data-dir=" + prof, `--window-size=${Math.max(W, 520)},${HH}`, has("--real") ? "--timeout=9000" : "--virtual-time-budget=6000", "--screenshot=" + out, u], { stdio: "ignore" });
    let n = 0, size = -1, over = false; const id = setInterval(() => { n++; let z = -1; try { z = fs.statSync(out).size; } catch (_) {} if (z > 0 && z === size) { over = true; clearInterval(id); done("saved " + out); } size = z; if (n > 80) { over = true; clearInterval(id); done("no picture after 40 s"); } }, 500);
    ch.on("exit", () => { if (over || fs.existsSync(out)) return; clearInterval(id); if (k < 3) setTimeout(() => go(k + 1), 2500); else done("chrome left without a picture"); });
  })(0);
});
