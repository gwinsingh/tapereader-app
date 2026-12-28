// Writes books/kristjan-kullamagi-winners.json (the book of the `trades` figure in the note) from winners.json.
// Each entry = the winners.json entry plus `short` (the first signed percentage in `result`), `pct` (that number)
// and a full stop at the end of `lesson`. Order: the two Tilray trades, then by the dollars he named.
// node winners-make.js   then   node winners-book.js   then   node winners-validate.js
const fs = require("fs"), path = require("path");
const T = require("./winners.json");
const ORDER = ["tlry-2021-jan", "tlry-2021-feb", "xpev-2020", "jd-2020", "dkng-2020", "mara-2020", "fsly-2020", "se-2020", "jmia-2020"];
const trades = ORDER.map((id) => {
  const t = T.find((x) => x.id === id); if (!t) throw new Error("not in winners.json: " + id);
  const m = t.result.match(/([+\u2212-])(\d+(?:\.\d+)?)%/); if (!m) throw new Error("no signed percentage in result: " + id);
  return Object.assign({}, t, { lesson: /[.!?]$/.test(t.lesson) ? t.lesson : t.lesson + ".", short: m[0], pct: (m[1] === "+" ? 1 : -1) * +m[2] });
});
if (T.length !== ORDER.length) throw new Error("winners.json has " + T.length + " trades, the order names " + ORDER.length);
const out = { note: "Made from research/edition2/kristjan-kullamagi/winners.json (winners-make.js, then winners-book.js). Order: the two Tilray trades, then by the dollars he named.", trades };
const file = path.join(__dirname, "../../../books/kristjan-kullamagi-winners.json");
fs.writeFileSync(file, JSON.stringify(out, null, 1) + "\n");
console.log("book:", trades.map((t) => t.id + " " + t.short + " " + t.held).join(" | "));
