// The yearly returns printed in the finished notes, each beside the S&P 500 with dividends over the same calendar years
// (index: Berkshire's own table, 2025 letter; the year-end of the notes otherwise). Prints rate, lead, years, worst calendar year.
const T = require("../warren-buffett/table.js"), S = (a, b) => T.S.slice(a - 1965, b - 1964);
const rate = (r) => (Math.pow(r.reduce((p, x) => p * (1 + x / 100), 1), 1 / r.length) - 1) * 100;
const f = (x) => x.toFixed(2);
const lynch = [31.7,51.7,69.9,16.5,48.1,38.6,2.0,43.1,23.7,1.0,22.8,34.6];
const med = [8.8,-4.1,55.9,39.4,34.0,39.1,71.0,38.3,31.5,21.2,41.7,24.5,98.5,33.0,25.8,21.9,24.9,29.5,44.3,73.7,82.4,39.0,29.4,37.0,29.0,46.9,39.2,36.0,35.6,45.0,40.0];
const wel = [-55,62,11.1,20.4,25,19.3,18,14.3,5.1,13,9.1,19.4,24.5,26.3,38.1,15.3,15.1,10.2];
const psh = [42.6,39.9,22.5,22.0,-13.0,40.6,29.7,-1.1,13.3,9.6,40.4,-20.5,-13.5,-4.0,-0.7,58.1,70.2,26.9,-8.8,26.7,10.2,20.9];
const show = (n, own, idx, y, w) => console.log(n.padEnd(34), "own", f(own), "index", f(idx), "lead", f(own - idx), "years", y, "worst", w);
show("Buffett 1965-2025", rate(T.B), rate(T.S), 61, Math.min(...T.B));
show("Lynch 1978-1989", rate(lynch), rate(S(1978, 1989)), 12, Math.min(...lynch));
show("Simons 1988-2018 compounded", rate(med), rate(S(1988, 2018)), 31, Math.min(...med));
console.log("Simons simple average", f(med.reduce((a, b) => a + b) / 31), "index simple", f(S(1988, 2018).reduce((a, b) => a + b) / 31));
show("Druckenmiller 1986-2009 (30)", 30, rate(S(1986, 2009)), 24, "none, he says");
show("Tepper 1993-2018 (25+)", 25, rate(S(1993, 2018)), 26, -29.2); show("  1994-2018", 25, rate(S(1994, 2018)), 25, -29.2);
show("Griffin 1991-2024 (19.5)", 19.5, rate(S(1991, 2024)), 34, -55); show("Griffin 2008-2025", rate(wel), rate(S(2008, 2025)), 18, -55); show("Griffin 2009-2025", rate(wel.slice(1)), rate(S(2009, 2025)), 17, 5.1);
show("Dalio 2008-2025 (7.9)", 7.9, rate(S(2008, 2025)), 18, -12.6);
show("Ackman 2004-2025", rate(psh), rate(S(2004, 2025)), 22, Math.min(...psh)); show("Ackman 2013-2025", rate(psh.slice(9)), rate(S(2013, 2025)), 13, Math.min(...psh.slice(9)));
show("Burry Nov 2000-Jun 2008", (Math.pow(5.8934, 12 / 92) - 1) * 100, (Math.pow(1.0225, 12 / 92) - 1) * 100, 7.7, -18.16);
show("Wood Oct 2014-Dec 2026", 12.5, 13.3, 12.2, -67); show("O'Leary Jul 2015-Nov 2026", 10.8, 13.4, 11.4, -9.3);
// Lynch's own dates, 31 May 1977 to 31 May 1990: index from Shiller's monthly averages with dividends (about 0.1 point rough)
const L = require("fs").readFileSync(__dirname + "/../warren-buffett/data/shiller.csv", "utf8").trim().split("\n").slice(1).map((r) => r.split(","));
let v = 1; const i0 = L.findIndex((r) => r[0].startsWith("1977-06")), i1 = L.findIndex((r) => r[0].startsWith("1990-06"));
for (let i = i0 + 1; i <= i1; i++) v *= (+L[i][1] + L[i][2] / 12) / +L[i - 1][1];
show("Lynch May 1977-May 1990 (29.2)", 29.2, (Math.pow(v, 1 / 13) - 1) * 100, 13, 1);
// SoftBank: months of purchase ahead of the index on three days (counts from the note on Masayoshi Son)
[[292, 320], [77, 322], [188, 323]].forEach((a) => console.log(a.join(" of "), f(100 * a[0] / a[1])));
console.log("Vision Fund 1 per dollar: cash", f(14.8 / 27.7), "paper", f(20.8 / 27.7), " classes of 19:", [7, 7, 3, 2].map((n) => f(100 * n / 19)).join(" "));

// Does the order survive? Griffin only from the end of 2007 (13.4%, 18 years), Ackman only from 2013 (13.7%, 13 years). [return, years, worst]
const O = { Simons: [39, 31, -4], Druckenmiller: [30, 24, 0], Lynch: [29.2, 13, 1], Burry: [26, 8, -18], Tepper: [25, 26, -29], Buffett: [19.7, 61, -49], Griffin: [19.5, 34, -55], Ackman: [16.2, 22, -21], Wood: [12.5, 12, -67], Thiel: [10.9, 9, -25], "O'Leary": [10.8, 11, -9], Dalio: [7.9, 18, -13] };
const pl = (o, n, k) => 1 + Object.values(o).filter((v) => v[k] > o[n][k]).length, O2 = Object.assign({}, O, { Griffin: [13.4, 18, -55], Ackman: [13.7, 13, -21] });
[["as printed", O], ["later starts", O2]].forEach(([t, o]) => ["Buffett", "Griffin", "Simons"].forEach((n) => console.log(t, n, "return", pl(o, n, 0), "years", pl(o, n, 1), "worst", pl(o, n, 2))));
