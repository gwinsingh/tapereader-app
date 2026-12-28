// Prints caption blocks of a stream around a time. node cap.js <videoId or yyyymmdd> <h:mm:ss> [seconds before] [seconds after]
const fs = require("fs"), dir = "C:/TradingMedia/ML/work";
const [, , id, at, b = 40, a = 90] = process.argv;
const f = fs.readdirSync(dir).find((x) => x.endsWith(".txt") && x.includes(id)); if (!f) { console.log("no file for " + id); process.exit(1); }
const sec = (s) => s.split(":").reduce((n, x) => n * 60 + +x, 0), t = sec(at);
console.log("== " + f + " @ " + at);
fs.readFileSync(dir + "/" + f, "utf8").split(/\r?\n/).forEach((l) => { const m = /^\[(\d+:\d+:\d+)\]/.exec(l); if (m) { const s = sec(m[1]); if (s >= t - b && s <= t + +a) console.log(l); } });
