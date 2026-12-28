const fs = require("fs");
const c = __dirname + "/../../../interactive/martin-luk-stop.css"; let t = fs.readFileSync(c, "utf8");
const a = "white-space: nowrap; background: var(--page); padding: 0 4px 0 0; }"; if (!t.includes(a)) throw new Error("css");
t = t.replace(a, "white-space: nowrap; background: var(--surface); padding: 0 4px 0 0; }"); fs.writeFileSync(c, t);
const f = __dirname + "/../../../interactive/martin-luk-months.js"; let s = fs.readFileSync(f, "utf8");
const x = `s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(2.05).toFixed(1) + '" text-anchor="end">2025: +969.8%, after −26.6% in December</text>';`;
const y = `if (m) s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(1.62).toFixed(1) + '" text-anchor="end">2025: +969.8%</text><text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + (Yv(1.62) + 16).toFixed(1) + '" text-anchor="end">December: −26.6%</text>';
    else s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(1.6).toFixed(1) + '" text-anchor="end">2025: +969.8%, after −26.6% in December</text>';`;
if (!s.includes(x)) throw new Error("js"); fs.writeFileSync(f, s.replace(x, y)); console.log("ok");
