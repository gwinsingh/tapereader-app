// SoftBank Group's own quarterly table "NAV and LTV" (data sheets for fiscal 2021 to 2025 and for the quarter to 30 Sep 2026), trillions of yen, quarter ends June 2020 to September 2026.
// v equity value of holdings (after loans secured on them), l net debt, share price and NAV per share as printed; from the quarter to Dec 2025 in post-split shares.
const Q = ["2020-06","2020-09","2020-12","2021-03","2021-06","2021-09","2021-12","2022-03","2022-06","2022-09","2022-12","2023-03","2023-06","2023-09","2023-12","2024-03","2024-06","2024-09","2024-12","2025-03","2025-06","2025-09","2025-12","2026-03","2026-06","2026-09"];
const v = [24.84,31.53,28.09,30.40,32.11,25.70,24.66,23.18,21.66,19.68,16.93,15.87,16.90,18.35,21.72,30.35,38.26,33.14,33.66,31.38,39.05,39.87,38.98,48.26,83.11,71.14];
const l = [2.17,3.64,4.02,3.71,5.12,4.81,5.32,4.72,3.15,2.96,3.08,1.75,1.35,1.94,2.49,2.55,2.98,4.13,4.33,5.66,6.64,6.56,8.05,8.21,10.81,11.30];
const baba = [12.63,18.55,13.13,12.75,12.38,7.27,5.97,5.23,4.48,3.03,2.05,0.71,0.02,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0,0,0,0,0];
const arm = [2.65,2.60,2.55,2.72,2.72,2.75,2.83,2.71,2.96,3.13,2.63,2.87,3.66,4.33,6.93,14.36,21.02,16.50,15.42,12.90,19.83,18.18,12.69,19.15,49.91,38.16];
const svf1 = [2.74,2.85,4.23,6.20,6.19,5.12,5.19,3.99,3.41,3.27,2.79,2.80,3.03,3.29,3.25,3.44,3.88,3.65,3.95,3.68,3.80,3.96,3.79,3.38,3.60,3.45];
const svf2 = [0.22,0.82,0.96,1.31,2.85,4.04,4.83,4.96,4.50,4.19,3.71,3.52,4.04,3.89,4.14,4.42,4.34,4.04,4.52,4.77,5.86,8.26,13.17,17.19,19.29,20.07];
const navps = [11647,14837,13362,15353,15756,12193,11364,11206,11640,10791,9472,9656,10616,11196,13119,18961,24068,20049,20355,17892,22748,23379,5427*4,7029*4,12686*4,10499*4].map(x => x / 4);
const px = [5450,6469,8058,9330,7775,6480,5434,5559,5235,4900,5644,5182,6773,6335,6293,8962,10390,8427,9185,7479,10515,18685,4400*4,3555*4,5963*4,6430*4].map(x => x / 4);
const fx = [107.56,105.80,103.50,110.71,110.58,111.92,115.02,122.39,136.68,144.81,132.70,133.53,144.99,149.58,141.83,151.41,161.07,142.73,158.18,149.52,144.81,148.88,156.56,159.88,162.39,157.35];
module.exports = { Q, v, l, baba, arm, svf1, svf2, navps, px, fx };
if (require.main === module) {
  const disc = px.map((p, i) => 100 * (1 - p / navps[i])), f = (x, d = 1) => x.toFixed(d);
  console.log("quarter  NAVtn  disc%  LTV%  sharesCheck"); Q.forEach((q, i) => console.log(q, f(v[i] - l[i], 2), f(disc[i]), f(100 * l[i] / v[i]), "others", f(v[i]-baba[i]-arm[i]-svf1[i]-svf2[i],2)));
  const s = disc.slice().sort((a, b) => a - b); console.log("discount min/median/max", f(s[0]), f((s[12] + s[13]) / 2), f(s[25]));
  // next four quarters after each discount
  const r = Q.slice(0, 22).map((q, i) => [disc[i], 100 * (px[i + 4] / px[i] - 1), 100 * (navps[i + 4] / navps[i] - 1), q]).sort((a, b) => b[0] - a[0]);
  const avg = (a, k) => a.reduce((t, z) => t + z[k], 0) / a.length; console.log("next year: widest 11 discounts", f(avg(r.slice(0, 11), 1)), "narrowest 11", f(avg(r.slice(11), 1))); console.log(r.map(z => z[3] + " d" + f(z[0], 0) + " next " + f(z[1], 0)).join("; "));
  // quarterly moves: share against NAV per share
  let up = [], dn = []; for (let i = 1; i < 26; i++) { const a = 100 * (navps[i] / navps[i - 1] - 1), b = 100 * (px[i] / px[i - 1] - 1); (a > 0 ? up : dn).push([a, b, Q[i]]); }
  console.log("quarters NAV up", up.length, f(avg(up, 0)), f(avg(up, 1)), "down", dn.length, f(avg(dn, 0)), f(avg(dn, 1)));
  const y = 6.25; console.log("NAV/share x", f(navps[25] / navps[0], 2), f(100 * (Math.pow(navps[25] / navps[0], 1 / y) - 1)), "%/y; price x", f(px[25] / px[0], 2), f(100 * (Math.pow(px[25] / px[0], 1 / y) - 1)), "; in $ NAV/share", f(100 * (Math.pow(navps[25] / navps[0] * fx[0] / fx[25], 1 / y) - 1)));
}
