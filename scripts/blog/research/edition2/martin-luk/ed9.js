const fs = require("fs"), f = __dirname + "/../../../interactive/martin-luk-months.js"; let s = fs.readFileSync(f, "utf8");
const R = [
  ['var W = Math.max(280, el.clientWidth), m = W < 600, H = m ? 330 : 380,', 'var m = MQ.matches, W = m ? 360 : 720, H = m ? 330 : 380,'],
  [`pic.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img"`, `pic.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img"`],
  [`pic.addEventListener("click", function (e) { var r = pic.getBoundingClientRect(), W = Math.max(280, el.clientWidth), m = W < 600, L = m ? 52 : 64, R = W - (m ? 12 : 20), k = Math.round((e.clientX - r.left - L) / (R - L) * 12);`, `pic.addEventListener("click", function (e) { var r = pic.getBoundingClientRect(), m = MQ.matches, W = m ? 360 : 720, L = m ? 52 : 64, R = W - (m ? 12 : 20), k = Math.round(((e.clientX - r.left) / r.width * W - L) / (R - L) * 12);`],
  ['  api.size(show); show();', '  if (MQ.addEventListener) MQ.addEventListener("change", show); show(); // the drawing has two fixed layouts and scales with the column: nothing is measured'],
  ['var MON = ["January"', 'var MQ = window.matchMedia("(max-width: 700px)"), MON = ["January"'],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 60)); s = s.replace(a, b); });
fs.writeFileSync(f, s);
const c = __dirname + "/../../../interactive/martin-luk-months.css"; let t = fs.readFileSync(c, "utf8");
const a = ".mlm-pic svg { display: block; overflow: visible; }"; if (!t.includes(a)) throw new Error("css");
fs.writeFileSync(c, t.replace(a, ".mlm-pic svg { display: block; overflow: visible; width: 100%; height: auto; }")); console.log("months: fixed layouts");
