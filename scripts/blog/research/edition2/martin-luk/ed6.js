const fs = require("fs"), f = __dirname + "/shot.js"; let s = fs.readFileSync(f, "utf8");
const i = s.indexOf("srv.listen(0"); if (i < 0) throw new Error("x");
s = s.slice(0, i) + `srv.listen(0, "127.0.0.1", () => {
  const u = \`http://127.0.0.1:\${srv.address().port}/frame\`, exe = "C:/Program Files/Google/Chrome/Application/chrome.exe";
  (function go(k) { // a profile just freed by the last picture can still be locked for a moment: try up to four times
    ch = spawn(exe, ["--headless=new", "--disable-gpu", "--no-first-run", "--disable-extensions", "--hide-scrollbars", "--user-data-dir=" + path.join(os.tmpdir(), "martin-luk-shot-profile"), \`--window-size=\${Math.max(W, 520)},\${HH}\`, "--virtual-time-budget=6000", "--screenshot=" + out, u], { stdio: "ignore" });
    let n = 0, size = -1, over = false; const id = setInterval(() => { n++; let z = -1; try { z = fs.statSync(out).size; } catch (_) {} if (z > 0 && z === size) { over = true; clearInterval(id); done("saved " + out); } size = z; if (n > 80) { over = true; clearInterval(id); done("no picture after 40 s"); } }, 500);
    ch.on("exit", () => { if (over || fs.existsSync(out)) return; clearInterval(id); if (k < 3) setTimeout(() => go(k + 1), 2500); else done("chrome left without a picture"); });
  })(0);
});
`;
fs.writeFileSync(f, s); console.log("ok");
