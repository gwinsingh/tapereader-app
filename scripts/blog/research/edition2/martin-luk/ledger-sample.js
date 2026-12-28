// A fixed sample of the stream book for checking by hand: 25 of the 215 trades, seed 20261228 (mulberry32, Fisher-Yates).
// node research/edition2/martin-luk/ledger-sample.js [n=25] > research/edition2/martin-luk/ledger-sample.txt   (from scripts/blog)
// With --captions it also prints the caption blocks of each linked second (40 s before, 70 s after) from C:/TradingMedia/ML/work.
const fs = require("fs"), path = require("path");
const T = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "..", "books", "martin-luk-stream-trades.json"), "utf8")).trades;
const n = +(process.argv.slice(2).find((x) => /^\d+$/.test(x)) || 25), CAP = process.argv.includes("--captions"), W = "C:/TradingMedia/ML/work";
let a = 20261228; const rnd = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const idx = T.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
const sec = (s) => s.split(":").reduce((m, x) => m * 60 + +x, 0), files = CAP ? fs.readdirSync(W).filter((f) => f.endsWith(".txt")) : [];
idx.slice(0, n).forEach((i, k) => {
  const t = T[i], links = [...t.replay.source.matchAll(/\[([^\]]+)\]\(https:\/\/www\.youtube\.com\/watch\?v=([\w-]+)&t=(\d+)s\)/g)].map((m) => ({ label: m[1], id: m[2], t: +m[3] }));
  console.log(`\n### ${k + 1}. ${t.id} | ${t.ticker} | ${t.side} | ${t.date} | ${t.tags.join(", ")} | ${t.result}`);
  t.replay.steps.forEach((s) => { if (s.act) console.log(`   step ${s.at} ${s.act}: ${s.say}`); });
  links.forEach((l) => { console.log(`   link ${l.label} -> ${l.id} @ ${l.t}s`);
    if (!CAP) return; const f = files.find((x) => x.includes(l.id)); if (!f) return console.log("      (no caption file)");
    fs.readFileSync(W + "/" + f, "utf8").split(/\r?\n/).forEach((ln) => { const m = /^\[(\d+:\d+:\d+)\]/.exec(ln); if (m) { const s = sec(m[1]); if (s >= l.t - 40 && s <= l.t + 70) console.log("      " + f.slice(0, 8) + " " + ln.slice(0, 700)); } }); });
});
