#!/usr/bin/env node
// Look at one note while writing it, without touching the built site. Run from tapereader-app:
//   node scripts/blog/research/edition2/page.js <slug>                              build it, print problems and size
//   … --shot out.png [width=1280] [height=900] [y=0] [t] [--dark] [--do "js"]       photograph it from y pixels down; t freezes the motion; js runs first
//   … --live [width=1280] [--reduced]                                               run it, scroll through it, report errors, slow frames, overflow
//   … --text                                                                        the open text of the page, folds left out
// One browser at a time: calls queue.
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), { spawn, spawnSync } = require("child_process");
const A = process.argv.slice(2), has = (f) => A.indexOf(f) >= 0, slug = A[0], BLOG = path.join(__dirname, "..", "..", ".."), dir = path.join(os.tmpdir(), "edition2", slug), PUB = path.join(BLOG, "..", "..", "web", "public");
const b = spawnSync(process.execPath, [path.join(BLOG, "build.js"), "--only", slug, "--out", dir], { encoding: "utf8" });
process.stdout.write(b.stdout + b.stderr); if (b.status) process.exit(1);
const file = path.join(dir, slug + ".html");
if (has("--text")) { console.log(fs.readFileSync(file, "utf8").replace(/^[\s\S]*?<main/, "<main").replace(/<\/main>[\s\S]*/, "").replace(/<(script|style|svg|table)[\s\S]*?<\/\1>/g, " ").replace(/<details class="fold[\s\S]*?<summary>([\s\S]*?)<\/summary>[\s\S]*?<\/details>/g, "\n[fold: $1]\n").replace(/<\/(p|h\d|li|div|figcaption)>/g, "\n").replace(/<[^>]+>/g, "").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n")); process.exit(0); }
const shot = has("--shot"), live = has("--live"); if (!shot && !live) process.exit(0);
const val = (f) => A[A.indexOf(f) + 1], nums = A.slice(A.indexOf(shot ? "--shot" : "--live") + (shot ? 2 : 1)).filter((x, i, l) => /^[\d.]+$/.test(x) && l.slice(0, i).every((y) => /^[\d.]+$/.test(y))).map(Number);
const W = nums[0] || 1280, HH = shot ? nums[1] || 900 : W < 700 ? 844 : 900, Y = nums[2] || 0, T = nums[3];
const lock = path.join(os.tmpdir(), "home-shot.lock"), nap = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let i = 0; ; i++) { try { fs.mkdirSync(lock); break; } catch (e) { try { if (Date.now() - fs.statSync(lock).mtimeMs > 70000) { fs.rmdirSync(lock); continue; } } catch (_) {} if (i > 1200) { console.error("the browser queue is busy; try again"); process.exit(1); } nap(300); } }
process.on("exit", () => { try { fs.rmdirSync(lock); } catch (_) {} });
const probe = `<script>(function(){var E=[],n=0,s=0,L=[],R=requestAnimationFrame.bind(window),ce=console.error;window.__E=E;console.error=function(){E.push([].map.call(arguments,function(a){return a&&a.stack||String(a)}).join(" ").slice(0,300));ce.apply(console,arguments)};addEventListener("error",function(e){E.push((e.message||"load failed: "+(e.target&&(e.target.src||e.target.href)))+" "+(e.filename||"").split("/").pop()+":"+(e.lineno||""))},true);window.requestAnimationFrame=function(c){return R(function(t){var a=performance.now();c(t);var d=performance.now()-a;n++;s+=d;L.push(d)})};window.__stat=function(){L.sort(function(a,b){return a-b});return{frames:n,avgMs:+(s/n||0).toFixed(1),p95:+(L[Math.floor(L.length*.95)]||0).toFixed(1),max:+(L[L.length-1]||0).toFixed(1)}}})()</script>${has("--dark") ? '<script>document.documentElement.setAttribute("data-theme","dark")</script>' : ""}`;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
let ch; const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split("?")[0]);
  if (q.method === "POST") { let d = ""; q.on("data", (x) => (d += x)); q.on("end", () => { r.end(); done(d); }); return; }
  if (p === "/frame") { r.setHeader("content-type", types[".html"]); return r.end(`<!doctype html><style>body{margin:0;background:#888}iframe{border:0;display:block;background:#fff}</style><iframe id="f" width="${W}" height="${HH}" src="/research/${slug}${T != null ? "?t=" + T : ""}"></iframe><script>f.onload=function(){var w=f.contentWindow;setTimeout(function(){try{${has("--do") ? `w.eval(${JSON.stringify(val("--do")).replace(/</g, "\\u003c")})` : ""}}catch(e){w.document.title="DO "+e}w.document.documentElement.style.scrollBehavior="auto";w.scrollTo(0,${Y});${live ? `var y=0,H=w.document.documentElement.scrollHeight,k=0,id=setInterval(function(){k++;y+=H/45;w.scrollTo(0,y);if(k>=48){clearInterval(id);var o=w.__stat();o.errors=w.__E;var D=w.document;o.sideways=D.documentElement.scrollWidth-D.documentElement.clientWidth;o.wide=[].filter.call(D.querySelectorAll(".fig .fbody, .fig .fbody > *"),function(e){return e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX!=="auto"}).map(function(e){return(e.className||e.tagName)+" +"+(e.scrollWidth-e.clientWidth)}).slice(0,6);o.pageHeight=H;fetch("/done",{method:"POST",body:JSON.stringify(o)})}},230)` : ""}},700)}</script>`); }
  const c = [path.join(dir, p.replace(/^\/research\//, "")), path.join(dir, p.replace(/^\/research\//, "") + ".html"), path.join(PUB, p)].find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
  if (!c) { r.statusCode = 404; return r.end(); }
  r.setHeader("content-type", types[path.extname(c)] || "application/octet-stream"); let body = fs.readFileSync(c); if (/\.html$/.test(c)) body = body.toString().replace(/<head>/i, "<head>" + probe); r.end(body);
});
function done(m) { console.log(m); try { ch.kill(); } catch (_) {} srv.close(); setTimeout(() => process.exit(0), 250); }
srv.listen(0, "127.0.0.1", () => {
  const base = ["--headless=new", "--disable-gpu", "--no-first-run", "--disable-extensions", "--hide-scrollbars", "--user-data-dir=" + path.join(os.tmpdir(), (shot ? "review-shot-" : "review-live-") + process.pid), `--window-size=${Math.max(W, 520)},${HH}`]; if (has("--reduced")) base.push("--force-prefers-reduced-motion");
  const u = `http://127.0.0.1:${srv.address().port}/frame`, exe = "C:/Program Files/Google/Chrome/Application/chrome.exe";
  if (shot) { const o = path.resolve(val("--shot")); fs.mkdirSync(path.dirname(o), { recursive: true }); ch = spawn(exe, base.concat("--virtual-time-budget=6000", "--screenshot=" + o, u), { stdio: "ignore" }); ch.on("exit", () => done(fs.existsSync(o) ? "saved " + o : "no picture")); }
  else ch = spawn(exe, base.concat("--remote-debugging-port=0", u), { stdio: "ignore" });
  setTimeout(() => done("timeout"), 45000).unref();
});
