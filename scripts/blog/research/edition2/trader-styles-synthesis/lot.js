// Draws the ten trades of the first figure by lot, seed 2026, from all 9,566 (alphabetical order). node lot.js <main.json> → list for hands.js --pick
const T = JSON.parse(require("fs").readFileSync(process.argv[2])).trades.map((t) => t[0] + "_" + t[1]).sort(); let s = 2026; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 20; i++) r();
const out = ["BA_2019-02-04"]; while (out.length < 11) { const x = T[Math.floor(r() * T.length)]; if (!out.includes(x)) out.push(x); } console.log(out.join(","));
