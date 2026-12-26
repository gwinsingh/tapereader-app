// The case nearest to Thorp's own forecast (midpoint $10,000), with paths for the cover. node trip-run.js <out.json>
const { trips, edges } = require("./trip.js"), fs = require("fs");
const e = edges(10); console.log("edge line, deck dealt to 10 cards: t=20% " + (100 * e(.2)).toFixed(2) + "  25% " + (100 * e(.25)).toFixed(2) + "  30.8% " + (100 * e(16 / 52)).toFixed(2) + "  35% " + (100 * e(.35)).toFixed(2) + "  40% " + (100 * e(.4)).toFixed(2));
for (const hour of [110, 125, 140]) { const r = trips({ hour, cut: 10, paths: hour === 125 ? 400 : 0 }); if (hour === 125) { const h = {}; r.R.forEach(x => { const k = Math.floor(x / 2500) * 2500; h[k] = (h[k] || 0) + 1; }); console.log(Object.keys(h).map(Number).sort((a, b) => a - b).map(k => k + ":" + h[k]).join(" ")); console.log("won 11,000 or more:", (100 * r.R.filter(x => x >= 11000).length / r.R.length).toFixed(1) + "%", " lost half or more at the end:", (100 * r.R.filter(x => x <= -5000).length / r.R.length).toFixed(1) + "%"); fs.writeFileSync(process.argv[2], JSON.stringify(r.P)); } }
// and the control: the same 20 hours at $50 a hand without counting the bet
trips({ hour: 125, cut: 10, flat: 1 });
