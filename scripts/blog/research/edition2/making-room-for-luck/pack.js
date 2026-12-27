// node pack.js <ny.csv>   builds interactive/making-room-for-luck-number.js from number.src.js and the draws.
// ny.csv: https://data.ny.gov/resource/hsys-3def.csv?$limit=60000&$order=draw_date (New York State Gaming Commission)
const fs = require("fs"), path = require("path");
const L = fs.readFileSync(process.argv[2], "utf8").trim().split("\n").slice(1).map(l => l.replace(/"/g, "").split(","));
const D = [], yr = {};
for (const r of L) { if (r[1] !== "") D.push(+r[1]); D.push(+r[3]); yr[r[0].slice(0, 4)] = D.length; }
const B = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"; let s = "";
for (let i = 0; i < D.length; i += 3) { let v = D[i] * 1048576 + (D[i + 1] || 0) * 1024 + (D[i + 2] || 0), t = ""; for (let j = 0; j < 5; j++) { t = B[v % 64] + t; v = Math.floor(v / 64); } s += t; }
const src = fs.readFileSync(path.join(__dirname, "number.src.js"), "utf8").replace("@@RAW@@", s).replace("@@N@@", D.length).replace("@@YR@@", Object.values(yr).join(","));
fs.writeFileSync(path.join(__dirname, "../../../interactive/making-room-for-luck-number.js"), src);
console.log(D.length, "draws", src.length, "bytes");
