// Writes books/martin-luk-key-trades.json (the book of the `trades` figure in the note) from key-trades.json.
// Order: the ten trades of 2026 by entry date, then Serve Robotics (February 2025) and TQQQ (April 2025). Each lesson ends with a full stop.
// node key-trades-make.js   then   node key-trades-book.js   then   node key-trades-validate.js --quiet
const fs = require("fs"), path = require("path");
const T = require("./key-trades.json");
const ORDER = ["gld-2026-01", "dell-2026-03", "mrvl-2026-03", "glw-2026-04", "arm-2026-04", "arm-2026-05", "soxl-2026-07", "skhy-2026-07", "sndk-2026-10", "soxl-2026-11", "serv-2025-02", "tqqq-2025-04"];
if (T.length !== ORDER.length) throw new Error("key-trades.json has " + T.length + " trades, the order names " + ORDER.length);
const trades = ORDER.map((id) => { const t = T.find((x) => x.id === id); if (!t) throw new Error("not in key-trades.json: " + id); return Object.assign({}, t, { lesson: /[.!?]$/.test(t.lesson) ? t.lesson : t.lesson + "." }); });
const d26 = trades.filter((t) => t.year === 2026).map((t) => t.date); if (d26.join() !== d26.slice().sort().join()) throw new Error("the 2026 trades are not in order of date");
const out = { note: "Made from research/edition2/martin-luk/key-trades.json (key-trades-make.js, then key-trades-book.js). 2026 in order of date, then two earlier trades.", trades };
fs.writeFileSync(path.join(__dirname, "../../../books/martin-luk-key-trades.json"), JSON.stringify(out, null, 1) + "\n");
console.log("book:", trades.map((t) => t.id + " " + t.short + " sign " + t.sign + (t.star ? " *" : "")).join(" | "));
