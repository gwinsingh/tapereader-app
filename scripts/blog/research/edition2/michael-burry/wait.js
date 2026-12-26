// The price of the wait: premiums (own estimate), an investor's year-ends, the yearly record without 2007. node wait.js
const mon = []; for (let y = 2005, m = 5; y < 2007 || m <= 6;) { mon.push([y, m]); m++; if (m > 12) { m = 1; y++; } }
// months after May 2005 and $bn insured: Lewis (60m, 750m, 1bn), Burry 2011 (1.8bn, buying done by February 2006); straight lines between
const pts = [[0, 0.06], [2, 0.75], [5, 1.0], [9, 1.8], [99, 1.8]];
const N = (i) => { for (let k = 1; k < pts.length; k++) if (i <= pts[k][0]) { const [a, x] = pts[k - 1], [b, y] = pts[k]; return x + (y - x) * (i - a) / (b - a); } };
for (const r of [0.0085, 0.02, 0.0275]) {
  let c = 0; const out = [];
  mon.forEach(([y, m], i) => { c += N(i) * 1000 * r / 12; if ([2, 5, 7, 9, 13, 16, 19, 21, 24, 25].includes(i)) out.push(y + "-" + m + ": $" + c.toFixed(1) + "m"); });
  console.log("rate", r, out.join("  "), " a year at the peak $" + (1800 * r).toFixed(1) + "m");
}
const net = [["2000", 6.61, -7.45], ["2001", 44.67, -11.88], ["2002", 13.10, -22.10], ["2003", 40.81, 28.69], ["2004", 8.86, 10.88], ["2005", 6.49, 4.91], ["2006", -18.16, 15.79], ["2007", 138.27, 5.49], ["1Q08", 3.09, -9.45]];
const comp = (a, k) => a.reduce((v, r) => v * (1 + r[k] / 100), 1);
console.log("all", comp(net, 1), comp(net, 2));
const x = net.filter((r) => r[0] !== "2007");
console.log("without 2007", comp(x, 1), "a year over 6.42y", (Math.pow(comp(x, 1), 1 / 6.42) - 1) * 100, "index without 2007", comp(x, 2), (Math.pow(comp(x, 2), 1 / 6.42) - 1) * 100);
const t = net.slice(0, 5); console.log("to end 2004", comp(t, 1), (Math.pow(comp(t, 1), 1 / 4.17) - 1) * 100, comp(t, 2));
const f = (a, b, k) => comp(net.slice(a, b), k);
console.log("$1 from end 2004: end 2005", f(5, 6, 1), "2006", f(5, 7, 1), "2007", f(5, 8, 1), "index", f(5, 6, 2), f(5, 7, 2), f(5, 8, 2));
console.log("left end 2005, then index", f(5, 6, 1) * f(6, 8, 2), "left end 2006, then index", f(5, 7, 1) * f(7, 8, 2));
console.log("break-even years for the swap: full payout", 100 / 2, "; index price of 5 per cent:", 95 / 2);
