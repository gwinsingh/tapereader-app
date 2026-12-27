// puts the computed numbers into the modules: node pack.js
const fs = require("fs"), path = require("path"), B = path.join(__dirname, "..", "..", "..", "interactive"), rd = f => fs.readFileSync(path.join(__dirname, "data", f), "utf8").trim();
const put = { "/*COVER*/[]": rd("cover.json"), "/*HOLD*/{}": rd("hold.json") };
fs.readdirSync(path.join(__dirname, "src")).forEach(f => { let s = fs.readFileSync(path.join(__dirname, "src", f), "utf8"); for (const k in put) s = s.split(k).join(put[k]); fs.writeFileSync(path.join(B, f), s); console.log(f, s.length); });
