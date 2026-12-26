// Cover: Thorp's 20 hours at $50 to $500 in 1961, played again by 200 perfect card counters (simulation: research/edition2/ed-thorp/trip.js; the first 200 of 10,000,
// not selected). Red lines end below the start. The ring is his real result, $11,000 (Thorp 2003). Built by cover-build.js.
TR.custom("ed-thorp-cover", function (el, data, api) {
  var P = /*PATHS*/[], N = P.length, M = P[0].length - 1, c = api.canvas(), th = api.theme();
  api.onTheme(function (t) { th = t; });
  var ORDER = []; for (var i = 0; i < N; i++) ORDER.push((i * 73 + 155) % N);
  function money(v) { v = Math.round(v / 100) * 100; return (v < 0 ? "−$" : "+$") + Math.abs(v).toLocaleString("en-US"); }
  var GO = 4.2, STAY = 2.4, ROUND = GO + STAY;
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, f = '500 ' + (m ? 13.5 : 15) + 'px "Segoe UI", system-ui, sans-serif';
    var x0 = m ? 14 : w * 0.5, x1 = m ? w - 16 : w * 0.95, y0 = m ? 26 : h * 0.07, y1 = m ? h - 26 : h * 0.91, HI = 470, LO = -115;
    function X(k) { return x0 + (x1 - x0) * k / M; } function Y(v) { return y0 + (y1 - y0) * (HI - v) / (HI - LO); }
    function line(p, upto) { var k0 = Math.floor(upto), q = upto - k0; g.beginPath(); g.moveTo(X(0), Y(0)); for (var k = 1; k <= k0; k++) g.lineTo(X(k), Y(p[k])); if (q > 0 && k0 < M) g.lineTo(X(k0 + q), Y(p[k0] + (p[k0 + 1] - p[k0]) * q)); g.stroke(); return k0 < M ? p[k0] + (p[k0 + 1] - p[k0]) * q : p[M]; }
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineWidth = m ? 0.8 : 1;
    for (var pass = 0; pass < 2; pass++) for (i = 0; i < N; i++) { var lost = P[i][M] < 0; if ((pass === 1) !== lost) continue; g.strokeStyle = lost ? th.accent : th.ink; g.globalAlpha = lost ? (th.dark ? 0.5 : 0.46) : (th.dark ? 0.2 : 0.15); line(P[i], M); }
    // the start line
    g.globalAlpha = 0.75; g.strokeStyle = th.ink2; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(x0, Y(0)); g.lineTo(x1, Y(0)); g.stroke(); g.setLineDash([]);
    // one player at a time walks the 20 hours; the first, already home when the page opens, was $9,400 ahead and ends $5,400 behind
    var u = t + GO, r = Math.floor(u / ROUND), p = P[ORDER[r % N]], s = Math.min(1, (u % ROUND) / GO), v;
    g.globalAlpha = 1; g.lineWidth = m ? 2 : 2.4; g.strokeStyle = p[M] < 0 && s === 1 ? th.accent : th.ink; v = line(p, s * M);
    var px = X(s * M), py = Y(v / 1); g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(px, py, m ? 3.2 : 4, 0, 7); g.fill();
    // Thorp
    var ty = Y(110); g.globalAlpha = 1; g.lineWidth = 2.4; g.strokeStyle = th.ink; g.fillStyle = th.page; g.beginPath(); g.arc(x1, ty, m ? 5.5 : 7, 0, 7); g.fill(); g.stroke();
    g.font = f; g.textBaseline = "middle";
    function tag(s, x, y, al, col) { g.textAlign = al; g.lineWidth = 5; g.strokeStyle = th.page; g.globalAlpha = 0.85; g.strokeText(s, x, y); g.globalAlpha = 1; g.fillStyle = col; g.fillText(s, x, y); }
    tag("Thorp, 1961: +$11,000", x1 - (m ? 10 : 13), ty - (m ? 15 : 19), "right", th.ink);
    tag("200 simulated card counters, the same 20 hours", m ? x0 : x0 + 4, m ? 12 : Y(455), "left", th.ink2);
    tag("Red: ended with a loss", m ? x0 : x0 + 4, Y(LO) + (m ? 10 : 18), "left", th.accent);
    if (Math.abs(py - ty) > 46 || px < x1 - 190) tag(money(v * 100), Math.max(px - 10, x0 + 62), py + (v < 0 ? 16 : -16), "right", p[M] < 0 && s === 1 ? th.accent : th.ink);
  }, 0);
});
