// Checks the arithmetic of interactive/martin-luk-stop.js: takes calc() out of the module, compares it with the arithmetic written out here,
// and prints the rows used in the note (the $50,000 example, the three presets, the table under the figure).
// node stop-check.js
const fs = require("fs"), src = fs.readFileSync(__dirname + "/../../../interactive/martin-luk-stop.js", "utf8");
const m = /function calc\(stop, risk\) \{[^\n]*?\}\s*\}/.exec(src) || /function calc\(stop, risk\) \{.*?return \{.*?\}; \}/.exec(src);
if (!m) throw new Error("calc() not found in the module");
const calc = eval("(" + m[0] + ")");
let bad = 0;
const near = (a, b) => Math.abs(a - b) < 1e-9;
for (let stop = 0.3; stop <= 5.0001; stop += 0.1) {
  for (let risk = 0.3; risk <= 1.0001; risk += 0.1) {
    const c = calc(stop, risk), acct = 100000, riskMoney = (acct * risk) / 100, price = 100, perShare = (price * stop) / 100, shares = riskMoney / perShare, posMoney = shares * price;
    const pos = (posMoney / acct) * 100, win = shares * price * 0.25, gap = shares * price * 0.2;
    if (!near(c.pos, pos) || !near(c.r25, win / riskMoney) || !near(c.pay25, (win / acct) * 100) || !near(c.gap20, (gap / acct) * 100) || !near(c.gapR, gap / riskMoney)) { bad++; console.log("MISMATCH at", stop, risk); }
  }
}
console.log(bad ? bad + " mismatches" : "calc() agrees with shares x price arithmetic on every slider position");
const row = (name, stop, risk) => {
  const c = calc(stop, risk);
  console.log(name + ": stop " + stop + "%, risk " + risk + "% -> position " + c.pos.toFixed(1) + "% | 25% move = " + c.r25.toFixed(1) + "R = " + c.pay25.toFixed(2) + "% of account | 20% opening = -" + c.gap20.toFixed(2) + "% = " + c.gapR.toFixed(1) + " planned losses | 3% opening = -" + (c.pos * 0.03).toFixed(2) + "%");
};
row("gold short, his December figures", 0.5, 1);
row("gold short, our reading of the stop", 0.33, 1);
row("gold short, risk as said live (above 0.5%)", 0.5, 0.6);
row("normal 2025", 1.8, 0.5);
row("late 2026", 1.4, 0.3);
row("text example A", 1.5, 0.3);
row("text example B", 3, 0.3);
// the $50,000 example of the text
const A = 50000, r = A * 0.003;
[[100, 98.5], [100, 97]].forEach(([p, s]) => {
  const sh = Math.floor(r / (p - s));
  console.log("$50,000, 0.3% = $" + r + ": entry " + p + ", stop " + s + " -> " + sh + " shares, $" + sh * p + " (" + ((sh * p) / A * 100).toFixed(0) + "% of the account); +25% = $" + sh * p * 0.25 + " = " + ((sh * p * 0.25) / r).toFixed(1) + "R; opening at 80 = -$" + sh * (p - 80) + " = " + ((sh * (p - 80)) / A * 100).toFixed(1) + "% = " + ((sh * (p - 80)) / r).toFixed(1) + " planned losses");
});
console.log("his arithmetic (Jan 2026 interview, 31:13): 25/1.5 - 25/3 = " + (25 / 1.5 - 25 / 3).toFixed(2));
console.log("Serve Robotics: loss 8.5% of account at -37.9% on the position -> position " + (8.5 / 0.379).toFixed(0) + "% of the account");
// contrast of the note's colour on the page colours
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
console.log("contrast: #a8430f on #f9f9f7 " + cr("#a8430f", "#f9f9f7") + " | #f09a68 on #0d0d0d " + cr("#f09a68", "#0d0d0d"));
