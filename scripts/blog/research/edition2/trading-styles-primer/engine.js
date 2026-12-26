// One idea, 150 trades. The rules of every plan, fixed before the first run on many days (26 Dec 2026).
// Input: one-minute bars [minute, open, high, low, close, volume], regular session, and the next session's daily bar {o,h,l,c}.
//  Range     high H and low L of 09:30-09:34. Long only.
//  Trigger   0 "wait": first trade above H, 09:35-10:59, filled one cent above H or at the minute's open if that is higher
//            1 "now": the first price at 09:35
//            2 "dip": after the breakout, the first return to VWAP before 12:00 (VWAP of the session up to the minute before), filled at VWAP or at the open if lower
//  Stop      0 the low of the range   1 halfway between the entry and that low.   R = entry - stop
//  At +1R    0 keep all   1 sell half   2 sell all
//  Stop then 0 leave it   1 raise it to the entry price   2 leave it, and sell at the first five-minute close under VWAP
//  Add       0 no   1 buy half the first size again at +1.5R, same stop for all
//  Close     0 sell at the last price of the day   1 keep it one more session with the stop in the market (gap: filled at the open), sold at that close
//  Inside a minute the stop comes first. In the entry minute a touch of the stop counts only if the minute also closes there (option worst: always).
"use strict";
const PLANS = [];
for (const t of [0, 1, 2]) for (const s of [0, 1]) { for (const p of [0, 1]) for (const m of [0, 1, 2]) for (const a of [0, 1]) for (const o of [0, 1]) PLANS.push({ t, s, p, m, a, o }); PLANS.push({ t, s, p: 2, m: 0, a: 0, o: 0 }); }
function prep(B) {
  B = B.filter(b => b[0] >= 570 && b[0] <= 959); const or = B.filter(b => b[0] < 575); if (or.length < 3) return null;
  const H = Math.max(...or.map(b => b[2])), L = Math.min(...or.map(b => b[3])); let pv = 0, v = 0; const vw = B.map(b => { pv += (b[2] + b[3] + b[4]) / 3 * b[5]; v += b[5]; return v ? pv / v : b[4]; });
  const last = B[B.length - 1]; if (last[0] < 955) return null; // half days and halts at the close are left out
  return { B, H, L, vw };
}
function entry(P, t) {
  const { B, H, vw } = P, i0 = B.findIndex(b => b[0] >= 575 && b[0] < 660 && b[2] > H);
  if (t === 1) { const i = B.findIndex(b => b[0] >= 575); return i < 0 || B[i][0] > 577 ? null : { i, px: B[i][1] }; }
  if (i0 < 0) return null; if (t === 0) return { i: i0, px: Math.max(B[i0][1], H + 0.01) };
  for (let i = i0 + 1; i < B.length && B[i][0] < 720; i++) if (B[i][3] <= vw[i - 1]) return { i, px: Math.min(B[i][1], vw[i - 1]) }; return null;
}
function run(P, pl, next, opt) { // result in R of the first position, before costs; cost = traded value / R (multiply by the cost rate)
  opt = opt || {}; const { B, L, vw } = P, en = entry(P, pl.t); if (!en) return null; const e = en.px; let st = pl.s ? (e + L) / 2 : L; const R = e - st; if (!(R > 0) || R / e < (opt.minR || 0.0025)) return null;
  const F = [{ m: B[en.i][0], px: e, q: 1, why: "entry" }]; let q = 1, hit1 = false, added = false; const out = (m, px, k, why, d) => { F.push({ m, px, q: -k, why, d: d || 0 }); q -= k; };
  for (let i = en.i; i < B.length && q > 1e-9; i++) { const b = B[i], first = i === en.i;
    if (first) { if (pl.t === 1 ? b[3] <= st : b[3] <= st && (b[4] <= st || opt.worst)) { out(b[0], st, q, "stop"); break; } if (pl.t === 2) continue; }
    else { if (b[1] <= st) { out(b[0], b[1], q, "stop"); break; } if (b[3] <= st) { out(b[0], st, q, "stop"); break; } }
    if (!hit1 && b[2] >= e + R) { hit1 = true; const x = first ? e + R : Math.max(b[1], e + R); if (pl.p === 2) { out(b[0], x, q, "target"); break; } if (pl.p === 1) out(b[0], x, 0.5, "target"); if (pl.m === 1) st = e; }
    if (hit1 && pl.a && !added && b[2] >= e + 1.5 * R) { added = true; F.push({ m: b[0], px: first ? e + 1.5 * R : Math.max(b[1], e + 1.5 * R), q: 0.5, why: "add" }); q += 0.5; }
    if (hit1 && pl.m === 2 && b[0] % 5 === 4 && b[4] < vw[i]) { out(b[0], b[4], q, "vwap"); break; }
  }
  if (q > 1e-9) { const l = B[B.length - 1]; if (!pl.o) out(l[0], l[4], q, "close"); else { if (!next) return null; if (next.o <= st) out(570, next.o, q, "gap", 1); else if (next.l <= st) out(null, st, q, "stop", 1); else out(959, next.c, q, "close", 1); } }
  let g = 0, val = 0; for (const f of F) { g -= f.q * f.px; val += Math.abs(f.q) * f.px; } return { r: g / R, cost: val / R, e, st0: e - R, R, F };
}
module.exports = { PLANS, prep, entry, run };
