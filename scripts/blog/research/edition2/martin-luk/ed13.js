const fs = require("fs"), f = __dirname + "/../../../interactive/martin-luk-months.js"; let s = fs.readFileSync(f, "utf8");
const R = [
  ['var m = MQ.matches, W = m ? 360 : 720, H = m ? 330 : 380,', 'var m = MQ.matches, W = m ? 360 : BIG.matches ? 940 : 720, H = m ? 330 : BIG.matches ? 410 : 380,'],
  ['var r = pic.getBoundingClientRect(), m = MQ.matches, W = m ? 360 : 720,', 'var r = pic.getBoundingClientRect(), m = MQ.matches, W = m ? 360 : BIG.matches ? 940 : 720,'],
  ['var MQ = window.matchMedia("(max-width: 700px)"),', 'var MQ = window.matchMedia("(max-width: 700px)"), BIG = window.matchMedia("(min-width: 1100px)"),'],
  ['if (MQ.addEventListener) MQ.addEventListener("change", show); show();', 'if (MQ.addEventListener) { MQ.addEventListener("change", show); BIG.addEventListener("change", show); } show();'],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 60)); s = s.replace(a, b); });
fs.writeFileSync(f, s);
const p = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let t = fs.readFileSync(p, "utf8");
const a = ' "sub": "Move the two dials, or choose one of his trades. The third number is the one no stop controls",\n "height": 520,';
if (!t.includes(a)) throw new Error("height"); fs.writeFileSync(p, t.replace(a, a.replace("520", "430"))); console.log("ok");
