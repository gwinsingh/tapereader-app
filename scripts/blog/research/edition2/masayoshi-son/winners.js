// Where SoftBank's value came from, $bn. Flows from SoftBank Group's consolidated financial reports, values from nav.js.
const D = require("./nav.js"), f = x => x.toFixed(1), i1 = 25;
// 1. Alibaba: all the cash raised (sales and prepaid forwards), net of cash paid back
const baba = [["FY2016: sale to Alibaba, two Singapore funds and Alibaba partners, June-July 2016", 3.4], ["FY2016: forward with a trust, June 2016", 5.4], ["FY2019: forward, Nov 2019", 1.65], ["FY2020: forwards, Apr-Aug 2020", 15.4], ["FY2021: forwards, net of $2.9bn bought back and rollovers", 13.17], ["FY2022: forwards", 35.46], ["FY2023: forwards, Apr-Jun 2023", 4.39]];
const cashAll = baba.reduce((s, x) => s + x[1], 0), adr = 797.742980;
console.log("Alibaba cash", f(cashAll), "per ADS on 797.7m", f(cashAll * 1000 / adr), "| at 317.14:", f(adr * 317.14 / 1000), "| at 85.29 (24 Dec 2026):", f(adr * 85.29 / 1000), "| after Sep 2021:", f((35.46 + 4.39) / cashAll * 100), "% in FY2022-23");
// 2. Arm
const armShares = 0.923, P = { "30 Sep 2026": 289.66, "9 Nov 2026": 186.30, "24 Dec 2026": 184.79 };
const armLife = p => armShares * p + 5.12 + 1.25 - 31.0 + 8.2 - 16.1; // bought for 31.0 in 2016; 8.2 of it counted as paid into Vision Fund 1 in Arm shares; bought back for 16.1 in 2023; 10% sold in the listing for 5.12; 1.25 deposit kept from Nvidia
for (const k in P) console.log("Arm lifetime gain", k, f(armLife(P[k])));
// 3. since 30 June 2020
const nav = i => (D.v[i] - D.l[i]) * 1000 / D.fx[i], a = nav(0), b = nav(i1);
const buy = [[2226.229 - 484.0, 106.2], [602.361, 112.9], [1055.436, 135.0], [237.058, 152.6], [93.215, 148.0]].reduce((s, x) => s + x[0] / x[1], 0);
const div = [[86.760 - 22.684 * 0 - 43, 106.2], [75.847, 112.9], [70.241, 135.0], [64.356, 144.4], [64, 152.6], [63, 150.7], [31, 160.3]].reduce((s, x) => s + x[0] / x[1], 0);
const total = b - a + buy + div, armG = armShares * 289.66 + 5.12 + 1.25 - 16.1 - D.arm[0] * 1000 / D.fx[0], babaG = (15.4 - 13.7) + 13.17 + 35.46 + 4.39 - D.baba[0] * 1000 / D.fx[0], oai = 99.6 - 54.6;
console.log("NAV", f(a), "->", f(b), "| buy-backs", f(buy), "dividends", f(div), "| created", f(total));
console.log("Arm", f(armG), "Alibaba", f(babaG), "OpenAI", oai, "rest", f(total - armG - babaG - oai), "| all but Arm", f(total - armG));
const drop = armShares * (289.66 - 184.79); console.log("At Arm's price of 24 Dec 2026 (nothing else changed): NAV", f(b - drop), "created", f(total - drop), "Arm", f(armG - drop), "all but Arm", f(total - armG));
// other starting points
[[3, 15.4 - 15.4], [7, 0]].forEach(([i, _]) => { const n0 = nav(i), A = D.arm[i] * 1000 / D.fx[i] + (i >= 7 ? 0.96 * 1000 / D.fx[i] : 0); const bb = i === 3 ? buy - (2226.229 - 484.0) / 106.2 : buy - (2226.229 - 484.0) / 106.2 - 602.361 / 112.9; const g = armShares * 289.66 + 5.12 - 16.1 - A + (i === 3 ? 1.25 : 0), tot = b - n0 + bb + div * (i === 3 ? 0.85 : 0.65); console.log("from", D.Q[i], "NAV", f(n0), "created", f(tot), "Arm", f(g), "all but Arm", f(tot - g)); });
// 4. loan to value
const V = D.v[i1], L = D.l[i1], G = 42.06, O = 0.21 * V; const ltv = (x, y, extra) => { const e = extra ? 1.5735 : 0; return 100 * (L + e) / (V + e - G * x - (O + e) * y); };
const sec = (x, y) => 100 * (L + 6.59) / (V + 6.59 - G * x - O * y);
for (const x of [0, 0.3, 0.5, 0.7]) console.log("fall", x, "Arm only", f(ltv(x, 0)), "with 1 Oct payment", f(ltv(x, 0, 1)), "Arm+OpenAI", f(ltv(x, x)), "with", f(ltv(x, x, 1)), "| secured added", f(sec(x, 0)), f(sec(x, x)));
console.log("Arm price at 25%:", f(289.66 * (1 - (V - L / 0.25) / G)), "with 1 Oct payment", f(289.66 * (1 - (V + 1.5735 - (L + 1.5735) / 0.25) / G)), "| 35%:", f(289.66 * (1 - (V + 1.5735 - (L + 1.5735) / 0.35) / G)));
for (const p of [186.30, 151.90, 184.79]) console.log("Arm at", p, f(ltv(1 - p / 289.66, 0)), "with 1 Oct", f(ltv(1 - p / 289.66, 0, 1)));
console.log("Arm loan $25bn on 769m pledged shares:", [289.66, 184.79, 151.9].map(p => f(100 * 25 / (0.769029 * p))));
