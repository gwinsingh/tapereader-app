// Cover: the account in the post climbs from $2,636 to $1,021,075 (accent). The grey lines are 90 accounts that make the same seven bets on other fortnights of other shares, direction by coin.
// Real prices, option values from the pricing in 2-bets.js. Built by 7-pack.js: edit cover.src.js. Log scale. Sparks travel along the lines; most run downhill.
TR.custom("nvda-options-500-to-1-million-cover", function (el, data, api) {
  "use strict";
  var P = /*COV*/[], Q = [2636, 24337, 43371, 77655, 40000, 415863, 514000, 647000, 473514, 1021075].map(function (v) { return Math.log10(v); }), c = api.canvas(), th = api.theme(), rnd = api.rng(9), ph = P.map(function () { return [rnd(), rnd()]; }), LO = 1.9, HI = 6.12, S0 = Math.log10(2636);
  api.onTheme(function (t) { th = t; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!w || !g) return; var m = w < 761, L = m ? 18 : w * 0.49, R = w - (m ? 22 : 64), A = h * (m ? 0.13 : 0.17), B = h * (m ? 0.93 : 0.92), fs = m ? 13.5 : 15.5, i, j, p;
    function X(k, n) { return L + (R - L) * k / n; } function Y(v) { return B - (Math.max(LO, v) - LO) / (HI - LO) * (B - A); } function F(b) { return b + " " + fs + 'px "Segoe UI", system-ui, sans-serif'; }
    function at(p, u) { var n = p.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k; return [X(k + f, n), Y(p[k]) + (Y(p[k + 1]) - Y(p[k])) * f]; }
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
    g.strokeStyle = th.muted; g.lineWidth = m ? 0.9 : 1.1; g.globalAlpha = th.dark ? 0.34 : 0.36; for (i = 0; i < P.length; i++) { p = P[i]; g.beginPath(); for (j = 0; j < p.length; j++) j ? g.lineTo(X(j, 7), Y(p[j])) : g.moveTo(X(0, 7), Y(p[0])); g.stroke(); }
    for (i = 0; i < P.length; i++) { var u = (ph[i][0] + t * (0.035 + 0.03 * ph[i][1])) % 1, z = at(P[i], u); g.globalAlpha = 0.75 * Math.min(1, u * 8) * Math.min(1, (1 - u) * 5); g.fillStyle = th.ink2; g.beginPath(); g.arc(z[0], z[1], m ? 1.7 : 2.2, 0, 7); g.fill(); }
    g.globalAlpha = 0.6; g.strokeStyle = th.axis; g.setLineDash([3, 5]); g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(S0)); g.lineTo(R, Y(S0)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.strokeStyle = th.page; g.lineWidth = m ? 7 : 9; line(); g.strokeStyle = th.accent; g.lineWidth = m ? 3 : 4; line();
    function line() { g.beginPath(); for (j = 0; j < Q.length; j++) j ? g.lineTo(X(j, Q.length - 1), Y(Q[j])) : g.moveTo(X(0, 1), Y(Q[0])); g.stroke(); }
    var e = [X(1, 1), Y(Q[Q.length - 1])], q = at(Q, (0.62 + t * 0.07) % 1); g.fillStyle = th.accent; g.beginPath(); g.arc(e[0], e[1], m ? 5 : 6.5, 0, 7); g.fill(); g.globalAlpha = 0.25; g.beginPath(); g.arc(q[0], q[1], m ? 9 : 12, 0, 7); g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(q[0], q[1], m ? 4 : 5, 0, 7); g.fill();
    g.beginPath(); g.fillStyle = th.ink; g.arc(X(0, 1), Y(S0), m ? 4 : 5, 0, 7); g.fill();
    g.textBaseline = "alphabetic"; g.lineWidth = 6; g.strokeStyle = th.page; function T(s, x, y, a, col, b) { g.font = F(b || 600); g.textAlign = a; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
    T("The account in the post: $1,021,075", R + (m ? 0 : 8), e[1] - (m ? 13 : 17), "right", th.accent, 650); T(m ? "The same bets on 90 other fortnights" : "The same seven bets on 90 other fortnights", R, B + (m ? 14 : 24) - 4, "right", th.ink2); T("$2,636", L, Y(S0) + (m ? 24 : 30), "left", th.ink);
  }, 0);
});
