// Stored Yahoo bars of one replay window with the exponential averages the chart draws: node kt-bars.js FILE-PREFIX [from] [to]
const fs = require("fs"), path = require("path"), P = require("../../../lib/price");
const dir = path.join(__dirname, "..", "..", "..", "bars"), [pre, a = "", b = "9999"] = process.argv.slice(2);
const f = fs.readdirSync(dir).find((x) => x.startsWith(pre)); const D = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
const W = D.warm.map((w) => w[0]), C = D.bars.map((x) => x[4]), e9 = P.ema(W, C, 9), e21 = P.ema(W, C, 21), e50 = P.ema(W, C, 50);
module.exports = { D, e9, e21, e50 };
if (require.main === module) D.bars.forEach((x, i) => { if (x[0] >= a && x[0] <= b) console.log(x[0], x[1], x[2], x[3], x[4], i ? ((x[4] / C[i - 1] - 1) * 100).toFixed(1) : "", "|", [e9[i], e21[i], e50[i]].map((v) => (v == null ? "-" : v.toFixed(2))).join(" "), x[4] >= e9[i] ? "A" : "B"); });
