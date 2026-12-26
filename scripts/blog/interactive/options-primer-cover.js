// Cover: one Micron share and one call on it, 25 November to 24 December 2026. Upper line: the share against the strike of $800. Columns: the last trade of the call each day,
// dark where it would pay at once, pale where it is time and hope. The marker walks through the days; the pale part drifts off. Real prices, from 3-micron.js. Built by pack.js: edit cover.src.js.
TR.custom("options-primer-cover", function (el, data, api) {
  var R = [["25 Nov",601.25,10.65,0],["27 Nov",646.95,15,0],["30 Nov",690.46,20.6,0],["1 Dec",731.58,30.83,0],["2 Dec",719.51,26.7,0],["3 Dec",761.1,43.14,0],["4 Dec",727.08,31.3,0],["7 Dec",678.12,16.4,0],["8 Dec",665.15,13.25,0],["9 Dec",739.08,32.07,0],["10 Dec",709.77,22.93,0],["11 Dec",756.75,35,0],["14 Dec",739.65,25.28,0],["15 Dec",743.26,22.48,0],["16 Dec",801.79,45,1.79],["17 Dec",859.81,78.45,59.81],["18 Dec",806.37,27.16,6.37],["21 Dec",800,17.9,0],["22 Dec",773.92,5.2,0],["23 Dec",771.03,1.05,0],["24 Dec",760.19,0.03,0]], N = R.length, c = api.canvas(), th = api.theme(), K = 800, P = 15, rnd = api.rng(7), E = [], i;
  api.onTheme(function (t) { th = t; }); for (i = 0; i < 46; i++) E.push([rnd(), rnd(), rnd(), rnd()]);
  function usd(v) { return "$" + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!w || !g) return; var m = w < 761, L = m ? 18 : w * 0.5, RR = w - (m ? 58 : 96), A0 = h * (m ? 0.12 : 0.17), A1 = h * (m ? 0.43 : 0.45), B0 = h * (m ? 0.55 : 0.55), B1 = h * (m ? 0.9 : 0.86), st = (RR - L) / N, bw = st * 0.7, fs = m ? 13 : 15, F = function (b) { return b + " " + fs + 'px "Segoe UI", system-ui, sans-serif'; };
    function X(i) { return L + st * (i + 0.5); } function Y(v) { return A1 - (v - 590) / (870 - 590) * (A1 - A0); } function Z(v) { return B1 - v / 80 * (B1 - B0); }
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round"; g.textBaseline = "alphabetic";
    var u = (P + t / 1.5) % (N + 1.5), k = Math.min(N - 1, Math.floor(u)), i, j;
    g.setLineDash([5, 6]); g.strokeStyle = th.accent; g.globalAlpha = 0.75; g.lineWidth = 1.4; g.beginPath(); g.moveTo(L, Y(K)); g.lineTo(RR + 4, Y(K)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.strokeStyle = th.ink; g.lineWidth = m ? 2.4 : 3; g.beginPath(); for (i = 0; i < N; i++) i ? g.lineTo(X(i), Y(R[i][1])) : g.moveTo(X(i), Y(R[i][1])); g.stroke();
    for (i = 0; i < N; i++) { var v = R[i][2], x = Math.min(R[i][3], v), on = i === k; g.fillStyle = th.accent; g.globalAlpha = on ? 0.62 : 0.34; g.fillRect(X(i) - bw / 2, Z(v), bw, Math.max(2, B1 - Z(v))); if (x > 0) { g.globalAlpha = on ? 1 : 0.85; g.fillRect(X(i) - bw / 2, Z(x), bw, B1 - Z(x)); } }
    var tv = R[k][2] - R[k][3], n = Math.min(E.length, Math.round(tv * 1.5)); g.fillStyle = th.accent; for (j = 0; j < n; j++) { var e = E[j], q = (e[0] + t * (0.1 + e[1] * 0.12)) % 1, r = (m ? 1.5 : 2) * (0.6 + e[2]); g.globalAlpha = 0.6 * (1 - q) * Math.min(1, q * 6); g.beginPath(); g.arc(X(k) + (e[3] - 0.5) * bw + Math.sin(t * 0.8 + e[0] * 9) * 3, Z(R[k][2]) - fs - 12 - q * h * 0.09, r, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B1 + 0.5); g.lineTo(RR + 4, B1 + 0.5); g.stroke();
    g.strokeStyle = th.ink2; g.globalAlpha = 0.5; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(X(k), Y(R[k][1]) + 8); g.lineTo(X(k), Z(R[k][2]) - 26); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.fillStyle = th.page; g.beginPath(); g.arc(X(k), Y(R[k][1]), 7, 0, 7); g.fill(); g.fillStyle = th.ink; g.beginPath(); g.arc(X(k), Y(R[k][1]), 4.8, 0, 7); g.fill();
    g.font = F(600); g.fillStyle = th.ink; g.textAlign = "left"; g.fillText("The share", L, A0 - (m ? 4 : 10)); g.fillText("+26%", RR + 8, Y(R[N - 1][1]) + 5); g.fillStyle = th.accent; g.fillText(m ? "The call on it" : "The right to buy it at $800", L, B0 - (m ? 4 : 14)); g.fillText("$3", RR + 8, B1 - 2);
    var tx = usd(R[k][2] * 100), half = g.measureText(tx).width / 2; g.textAlign = "center"; g.lineWidth = 5; g.strokeStyle = th.page; g.strokeText(tx, X(k), Z(R[k][2]) - 8); g.fillText(tx, Math.max(L + half, X(k)), Z(R[k][2]) - 8);
    g.font = F(500); g.fillStyle = th.ink2; g.fillText(R[k][0], Math.min(RR - 10, Math.max(L + 20, X(k))), B1 + fs + 7);
  }, 0);
});
