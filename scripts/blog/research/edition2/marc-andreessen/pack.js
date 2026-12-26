// Data for the cover and the names figure, from data/names.json. Missing month ends (sold companies, March to December 2015) are filled on a straight log line.
const fs = require("fs"), J = JSON.parse(fs.readFileSync(__dirname + "/data/names.json")), I = __dirname + "/../../../interactive/";
const keep = J.me.map((d, i) => i).filter(i => i === 0 || i === J.me.length - 1 || i % 3 === 1);
function fill(p) { p = p.slice(); for (let i = 0; i < p.length; i++) if (p[i] == null) { let j = i; while (p[j] == null) j++; const a = p[i - 1], b = p[j]; for (let k = i; k < j; k++) p[k] = a * Math.pow(b / a, (k - i + 1) / (j - i + 1)); } return p; }
const r = v => v >= 10 ? +v.toFixed(1) : +v.toFixed(2);
const C = { d: keep.map(i => J.me[i]), s: keep.map(i => r(J.spy[i])), w: J.W.map(x => { const p = fill(x.p); return [x.n, keep.map(i => r(p[i]))]; }) };
const src = fs.readFileSync(__dirname + "/cover.src.js", "utf8").replace("/*DATA*/", JSON.stringify(C)); fs.writeFileSync(I + "marc-andreessen-cover.js", src);
console.log("points", keep.length, C.d.slice(0, 3), "bytes", src.length);
const f = G => G.map(x => [x.n, +x.v.toFixed(2)]).sort((a, b) => b[1] - a[1]); console.log(JSON.stringify({ spy: +(J.spy[J.spy.length - 1]).toFixed(2), w: f(J.W), l: f(J.L) }));
