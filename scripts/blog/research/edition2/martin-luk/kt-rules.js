// For each trade: his own trailing rule from the bars (first close on the wrong side of the 9-day EMA after the entry day), the extreme reached, and R.
// node kt-rules.js
const { load } = require("./kt-day");
const T = [
  ["GLD", "short", "2026-01-29", 508.0, 509.70, "2026-01-30", 442, "2026-03-31"],
  ["SLV", "short", "2026-01-29", 108.9, 109.83, "2026-01-30", 84, "2026-03-31"],
  ["DELL", "long", "2026-03-10", 142.2, 140.06, "2026-04-27", 217, "2026-07-31"],
  ["MRVL", "long", "2026-03-31", 94.5, 93.05, "2026-04-27", 160, "2026-07-31"],
  ["GLW", "long", "2026-04-02", 140.5, 136.20, "2026-04-27", 170, "2026-07-10"],
  ["ARM", "long", "2026-04-13", 148.5, 147.50, "2026-04-27", 216, "2026-07-10"],
  ["ARM", "long", "2026-05-18", 206.7, 203.00, "2026-05-19", 212, "2026-07-10"],
  ["SOXL", "short", "2026-07-09", 201.0, 204.55, "2026-07-17", 130, "2026-08-21"],
  ["SKHY", "short", "2026-07-23", 175.0, 177.93, "2026-07-28", 132, "2026-08-21"],
  ["SNDK", "short", "2026-10-05", 1718, 1743.24, "2026-10-15", 1300, "2026-11-13"],
  ["SOXL", "long", "2026-11-25", 25.3, 24.61, "2026-11-30", 39.5, "2026-12-18"],
  ["SERV", "long", "2025-02-13", 20.5, 19.42, "2025-02-14", 12.74, "2025-03-14"],
  ["TQQQ", "long", "2025-04-07", 36.9, 36.16, "2025-04-07", 46.5, "2025-05-16"],
];
for (const [sym, side, ed, entry, stop, xd, xp, to] of T) {
  const r = load(sym, ed, to), s = side === "long" ? 1 : -1, risk = Math.abs(entry - stop);
  const i0 = r.findIndex((b) => b.d === ed), after = r.slice(i0 + 1);
  const rule = after.find((b) => (s > 0 ? b.c < b.e9 : b.c > b.e9));
  const ext = after.concat([r[i0]]).reduce((a, b) => (s > 0 ? (b.h > a.v ? { v: b.h, d: b.d } : a) : (b.l < a.v ? { v: b.l, d: b.d } : a)), { v: s > 0 ? -1e9 : 1e9 });
  const pct = (p) => (((p - entry) / entry) * 100 * s).toFixed(1) + "%", R = (p) => (((p - entry) * s) / risk).toFixed(1) + "R";
  const held = r.filter((b) => b.d > ed && b.d <= xd).length;
  console.log(`${sym} ${side} ${ed} entry ${entry} stop ${stop} (${((risk / entry) * 100).toFixed(2)}%) | entry day lo ${r[i0].l} hi ${r[i0].h} c ${r[i0].c} entry vs low ${(((entry - r[i0].l) / r[i0].l) * 100).toFixed(1)}% vs high ${(((r[i0].h - entry) / r[i0].h) * 100).toFixed(1)}% | his exit ${xd} ~${xp}: ${pct(xp)} ${R(xp)} held ${held} | rule: ${rule ? rule.d + " c " + rule.c + " " + pct(rule.c) + " " + R(rule.c) : "none in window"} | extreme ${ext.v} on ${ext.d} ${pct(ext.v)} ${R(ext.v)}`);
}
