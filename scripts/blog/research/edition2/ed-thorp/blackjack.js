// Blackjack with one deck under the rules of Thorp's 1961 paper (Baldwin's rules): dealer stands on every 17, double on any two cards, split a pair once
// (split aces get one card each, no doubling after a split), blackjack pays 3 to 2, insurance allowed, dealer checks for blackjack.
// The player follows Thorp's TEN COUNT: every decision depends only on the share t of ten-valued cards among the unseen cards.
// 1. For each t the best play is worked out exactly for cards drawn with replacement at that share. 2. Those plays are then dealt from a real 52-card deck.
// exports: strategy(t), makeTable(cut) → { shuffle, t, hand }.   node blackjack.js [million hands] [reshuffle at n cards]
const BINS = 81, lo = 0, step = 0.0125; // t from 0 to 1
function solve(t) {
  const p = new Float64Array(11); for (let i = 1; i <= 9; i++) p[i] = (1 - t) / 9; p[10] = t;
  // dealer: distribution of final totals for each up card, given that a blackjack has been ruled out
  const memo = new Map();
  function dealer(total, soft) { const k = total * 2 + (soft ? 1 : 0); if (memo.has(k)) return memo.get(k); let r; if (total >= 17) { r = new Float64Array(6); r[total > 21 ? 5 : total - 17] = 1; } else { r = new Float64Array(6); for (let c = 1; c <= 10; c++) { let T = total + c, S = soft; if (c === 1 && T + 10 <= 21) { T += 10; S = true; } if (T > 21 && S) { T -= 10; S = false; } const q = dealer(T, S); for (let i = 0; i < 6; i++) r[i] += p[c] * q[i]; } } memo.set(k, r); return r; }
  const D = []; for (let u = 1; u <= 10; u++) { const r = new Float64Array(6); let w = 0; for (let c = 1; c <= 10; c++) { if ((u === 1 && c === 10) || (u === 10 && c === 1)) continue; let T = u + c, S = false; if (u === 1 || c === 1) { if (T + 10 <= 21) { T += 10; S = true; } } const q = dealer(T, S); w += p[c]; for (let i = 0; i < 6; i++) r[i] += p[c] * q[i]; } for (let i = 0; i < 6; i++) r[i] = w ? r[i] / w : 0; D[u] = r; }
  const out = { act: new Uint8Array(11 * 22 * 2), dbl: new Uint8Array(11 * 22 * 2), split: new Uint8Array(11 * 11), ins: t > 1 / 3 };
  for (let u = 1; u <= 10; u++) { const d = D[u], st = (T) => { let e = d[5]; for (let i = 0; i < 5; i++) e += (T > 17 + i ? 1 : T < 17 + i ? -1 : 0) * d[i]; return e; };
    const H = new Map(); function add(T, S, c) { T += c; if (c === 1 && T + 10 <= 21) { T += 10; S = true; } if (T > 21 && S) { T -= 10; S = false; } return [T, S]; }
    function best(T, S) { if (T > 21) return -1; const k = T * 2 + (S ? 1 : 0); if (H.has(k)) return H.get(k); const s = st(T); let h = 0; if (T === 21) { H.set(k, s); return s; } for (let c = 1; c <= 10; c++) { const [a, b] = add(T, S, c); h += p[c] * best(a, b); } const i = (u * 22 + T) * 2 + (S ? 1 : 0); out.act[i] = h > s ? 1 : 0; const v = Math.max(h, s); H.set(k, v); return v; }
    for (let T = 21; T >= 2; T--) { best(T, false); if (T >= 11) best(T, true); }
    const dbl = (T, S) => { let e = 0; for (let c = 1; c <= 10; c++) { const [a] = add(T, S, c); e += p[c] * (a > 21 ? -1 : st(a)); } return 2 * e; };
    for (let T = 4; T <= 20; T++) out.dbl[(u * 22 + T) * 2] = dbl(T, false) > best(T, false) ? 1 : 0; for (let T = 12; T <= 20; T++) out.dbl[(u * 22 + T) * 2 + 1] = dbl(T, true) > best(T, true) ? 1 : 0;
    for (let x = 1; x <= 10; x++) { let e = 0; for (let c = 1; c <= 10; c++) { let T = x + c, S = false; if ((x === 1 || c === 1) && T + 10 <= 21) { T += 10; S = true; } e += p[c] * (x === 1 ? st(T) : best(T, S)); } const now = x === 1 ? Math.max(best(12, true), dbl(12, true)) : Math.max(best(2 * x, false), dbl(2 * x, false)); out.split[u * 11 + x] = 2 * e > now ? 1 : 0; } }
  return out;
}
const TAB = []; function strategy(t) { const i = Math.min(BINS - 1, Math.max(0, Math.round((t - lo) / step))); return TAB[i] || (TAB[i] = solve(Math.min(0.999, Math.max(0.001, lo + i * step)))); }
exports.strategy = strategy;
exports.makeTable = function (cut, rnd) {
  const deck = new Uint8Array(52); let n = 0; for (let v = 1; v <= 9; v++) for (let k = 0; k < 4; k++) deck[n++] = v; for (let k = 0; k < 16; k++) deck[n++] = 10;
  let pos = 52, tens = 16; const T = { shuffle() { pos = 0; tens = 16; }, get left() { return 52 - pos; }, get t() { return tens / (52 - pos); }, need() { if (52 - pos < cut) T.shuffle(); }, hand };
  function draw() { if (pos >= 52) { T.shuffle(); T.forced = (T.forced || 0) + 1; } const j = pos + Math.floor(rnd() * (52 - pos)), c = deck[j]; deck[j] = deck[pos]; deck[pos++] = c; if (c === 10) tens--; return c; }
  function dealerPlay(u, h) { let t = u + h, s = false; if ((u === 1 || h === 1) && t + 10 <= 21) { t += 10; s = true; } while (t < 17) { const c = draw(); t += c; if (c === 1 && t + 10 <= 21) { t += 10; s = true; } if (t > 21 && s) { t -= 10; s = false; } } return t > 21 ? 0 : t; }
  let tot = 0, soft = false; function start(a, b) { tot = a + b; soft = false; if ((a === 1 || b === 1) && tot + 10 <= 21) { tot += 10; soft = true; } } function take(c) { tot += c; if (c === 1 && tot + 10 <= 21) { tot += 10; soft = true; } if (tot > 21 && soft) { tot -= 10; soft = false; } }
  // one round, a bet of 1: returns the result (−2 … +2, insurance included). S is chosen from the unseen cards after the visible ones are out.
  function hand() {
    const a = draw(), b = draw(), u = draw(), hole = draw(); let r = 0; const holeTen = hole === 10 ? 1 : 0, left = 52 - pos + 1, t = (tens + holeTen) / left, S = strategy(t);
    const bj = (a === 1 && b === 10) || (a === 10 && b === 1), dbj = (u === 1 && hole === 10) || (u === 10 && hole === 1);
    if (u === 1 && t > 1 / 3) r += dbj ? 1 : -0.5;
    if (dbj) return r + (bj ? 0 : -1); if (bj) return r + 1.5;
    if (a === b && S.split[u * 11 + a]) { const R = [0, 0]; for (let q = 0; q < 2; q++) { start(a, draw()); if (a !== 1) while (tot < 21 && strategy((tens + holeTen) / Math.max(1, 52 - pos + 1)).act[(u * 22 + tot) * 2 + (soft ? 1 : 0)]) take(draw()); R[q] = tot; } const need = R[0] <= 21 || R[1] <= 21, d = need ? dealerPlay(u, hole) : 0; for (const x of R) r += x > 21 ? -1 : x > d ? 1 : x < d ? -1 : 0; return r; }
    start(a, b); let m = 1; if (S.dbl[(u * 22 + tot) * 2 + (soft ? 1 : 0)]) { m = 2; take(draw()); } else while (tot < 21 && strategy((tens + holeTen) / Math.max(1, 52 - pos + 1)).act[(u * 22 + tot) * 2 + (soft ? 1 : 0)]) take(draw());
    if (tot > 21) return r - m; const x = tot, d = dealerPlay(u, hole); return r + (x > d ? m : x < d ? -m : 0);
  }
  T.shuffle(); return T;
};
exports.rng = function (s) { return function () { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
if (require.main === module) {
  const M = (+process.argv[2] || 20) * 1e6, cut = +process.argv[3] || 14, T = exports.makeTable(cut, exports.rng(1961)), n = new Float64Array(41), s = new Float64Array(41), q = new Float64Array(41); let n0 = 0, s0 = 0, t0 = Date.now(), N = 0, sum = 0, sq = 0;
  while (N < M) { T.need(); const t = T.t, full = T.left === 52, r = T.hand(), i = Math.min(40, Math.round(t / 0.025)); n[i]++; s[i] += r; q[i] += r * r; N++; sum += r; sq += r * r; if (full) { n0++; s0 += r; } }
  const sd = Math.sqrt(sq / N); console.log(`${N} rounds, reshuffle under ${cut} cards, ${(Date.now() - t0) / 1000 | 0}s; flat bet ${(100 * sum / N).toFixed(3)}% ± ${(100 * sd / Math.sqrt(N)).toFixed(3)}, spread of one round ${sd.toFixed(3)}; first round of a fresh deck ${(100 * s0 / n0).toFixed(3)}% ± ${(100 * sd / Math.sqrt(n0)).toFixed(3)} (Thorp 1961: −0.21%); reshuffles inside a round ${T.forced || 0}`);
  let pos = 0, big = 0; for (let i = 0; i <= 40; i++) { if (!n[i]) continue; const e = s[i] / n[i]; if (e > 0) pos += n[i]; if (e > 0.04) big += n[i]; if (n[i] / N > 0.0005) console.log(`tens ${(i * 2.5).toFixed(1)}%  share of rounds ${(100 * n[i] / N).toFixed(2)}%  edge ${(100 * e).toFixed(2)}%  ± ${(100 * Math.sqrt(q[i] / n[i]) / Math.sqrt(n[i])).toFixed(2)}  spread ${Math.sqrt(q[i] / n[i]).toFixed(2)}`); }
  console.log(`edge above zero in ${(100 * pos / N).toFixed(1)}% of rounds, above 4% in ${(100 * big / N).toFixed(1)}% (Thorp 1961: "almost half", "about a tenth")`);
}
