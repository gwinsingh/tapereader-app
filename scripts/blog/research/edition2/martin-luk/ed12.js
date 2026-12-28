const fs = require("fs"), f = __dirname + "/../../../interactive/martin-luk-months.js"; let s = fs.readFileSync(f, "utf8");
const R = [
  [`s += '<text class="mlm-m mlm-t0" x="' + (X(12) - 2).toFixed(1) + '" y="' + (Yv(mult(0, 11)) + 20).toFixed(1) + '" text-anchor="end">2025: +969.8%, after −26.6% in December</text>';`,
   `s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(2.05).toFixed(1) + '" text-anchor="end">2025: +969.8%, after −26.6% in December</text>';`],
  [`s += '<text class="mlm-m" x="' + (X(0) + 6).toFixed(1) + '" y="' + (Yv(1) + 17).toFixed(1) + '">Dashed: months not listed</text>';`,
   `s += '<text class="mlm-m" x="' + (X(0) + 6).toFixed(1) + '" y="' + (Yv(40) + 16).toFixed(1) + '">Dashed: not listed</text>';`],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 60)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log("labels moved");
