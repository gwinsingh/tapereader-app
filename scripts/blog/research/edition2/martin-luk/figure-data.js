// Month-end figures of the United States Investing Championship for Martin Luk (organiser's pages, read 28 Dec 2026; facts.md section 4).
// Prints: the month's change (our arithmetic), the multiple since the start of each year, and the chained multiple for the cover.
// null = not listed by the organiser. October 2026 is second hand (Complete Trader's Edge, 18 Nov 2026): flagged, never drawn as official.
// node figure-data.js
const Y25 = [null, 11.6, 46.2, 69.5, 178.4, 183.6, 245, 260.3, 581, 841.5, 1358.2, 969.8];
const Y26 = [null, null, 96.3, 218.1, 345.6, 421.2, 868.6, 844.5, 785.8, null, 3625.1, null];
const OCT26 = 2115.4; // second hand
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const mult = (a) => a.map((v) => (v == null ? null : +(1 + v / 100).toFixed(3)));
const chg = (a) => a.map((v, i) => (v == null || !i || a[i - 1] == null ? null : +(((1 + v / 100) / (1 + a[i - 1] / 100) - 1) * 100).toFixed(1)));
const m25 = mult(Y25), m26 = mult(Y26), c25 = chg(Y25), c26 = chg(Y26);
console.log("2025", MON.map((m, i) => `${m} ${Y25[i] == null ? "n/l" : "+" + Y25[i]} (x${m25[i] ?? "-"}, ${c25[i] ?? "-"}%)`).join(" | "));
console.log("2026", MON.map((m, i) => `${m} ${Y26[i] == null ? "n/l" : "+" + Y26[i]} (x${m26[i] ?? "-"}, ${c26[i] ?? "-"}%)`).join(" | "));
console.log("Oct 2026 second hand: x" + (1 + OCT26 / 100).toFixed(3), "Oct change", (((1 + OCT26 / 100) / m26[8] - 1) * 100).toFixed(1) + "%", "Nov change", ((m26[10] / (1 + OCT26 / 100) - 1) * 100).toFixed(1) + "%", "Sep to Nov x" + (m26[10] / m26[8]).toFixed(2));
console.log("worst month-end to month-end 2026:", ((m26[8] / m26[6] - 1) * 100).toFixed(1) + "% (Jul to Sep)");
console.log("2024 x 2025:", (3.831 * m25[11]).toFixed(1), " x 2026 to Nov:", (3.831 * m25[11] * m26[10]).toFixed(0));
// chained for the cover: 2025 from 1, 2026 continues from the end of 2025
const chain = m25.concat(m26.slice(0, 11).map((v) => (v == null ? null : +(v * m25[11]).toFixed(2))));
console.log("cover chain (Jan 2025 .. Nov 2026):", JSON.stringify(chain));
console.log("cover Oct 2026 second hand:", +((1 + OCT26 / 100) * m25[11]).toFixed(1));
console.log("figure data:", JSON.stringify({ y25: Y25, y26: Y26, oct26: OCT26 }));
