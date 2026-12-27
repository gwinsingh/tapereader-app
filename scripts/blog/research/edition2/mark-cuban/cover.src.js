// Cover: Yahoo's share price, October 1999 to October 2002, and the same share inside the retold fence of $85 and $205. Weekly closes.
// Built by research/edition2/mark-cuban/pack.js from cover.src.js: edit the source, not this file.
TR.custom("mark-cuban-cover", function (el, data, api) {
  var P = /*WEEKLY*/[], F = 85, C = 205, MAX = 246, n = P.length, th = api.theme(), cv = api.canvas(), g = cv.g, W = 0, H = 0;
  function rgba(h, a) { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + a + ")"; }
  function draw(t) {
    if (!W) return; var ph = el.clientWidth < 761, x0 = ph ? 14 : W * 0.47, x1 = W - (ph ? 14 : 46), y0 = ph ? 22 : H * 0.13, y1 = H - (ph ? 30 : 58), fs = ph ? 13 : 15;
    function X(i) { return x0 + (x1 - x0) * i / (n - 1); } function Y(v) { return y1 - (y1 - y0) * v / MAX; } function K(v) { return Math.min(C, Math.max(F, v)); }
    function path(f, a, b) { g.beginPath(); for (var i = a; i <= b; i++) g[i === a ? "moveTo" : "lineTo"](X(i), Y(f(P[i]))); }
    g.clearRect(0, 0, W, H); g.font = "500 " + fs + "px Inter, system-ui, sans-serif"; g.lineJoin = g.lineCap = "round";
    g.fillStyle = rgba(th.accent, th.dark ? 0.13 : 0.09); g.fillRect(x0, Y(C), x1 - x0, Y(F) - Y(C));
    // what the fence saved: between the floor and the falling price
    g.beginPath(); for (var i = 0; i < n; i++) g[i ? "lineTo" : "moveTo"](X(i), Y(Math.min(F, P[i]))); g.lineTo(X(n - 1), Y(F)); g.lineTo(X(0), Y(F)); g.closePath(); var gr = g.createLinearGradient(0, Y(F), 0, y1); gr.addColorStop(0, rgba(th.accent, 0.05)); gr.addColorStop(1, rgba(th.accent, th.dark ? 0.34 : 0.26)); g.fillStyle = gr; g.fill();
    g.strokeStyle = rgba(th.accent, 0.75); g.lineWidth = 1.2; g.setLineDash([5, 5]); [F, C].forEach(function (v) { g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); }); g.setLineDash([]);
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x1, y1); g.stroke();
    path(function (v) { return v; }, 0, n - 1); g.strokeStyle = rgba(th.ink, 0.62); g.lineWidth = ph ? 1.6 : 2; g.stroke();
    path(K, 0, n - 1); g.strokeStyle = th.accent; g.lineWidth = ph ? 3.4 : 4.6; g.stroke();
    var u = ((t * 9) % (n + 24)), k = Math.min(n - 1, u), a = Math.floor(k), b = Math.min(n - 1, a + 1), v = P[a] + (P[b] - P[a]) * (k - a), gap = Y(v) - Y(K(v));
    if (Math.abs(gap) > 3) { g.strokeStyle = rgba(th.ink, 0.35); g.lineWidth = 1; g.beginPath(); g.moveTo(X(k), Y(v)); g.lineTo(X(k), Y(K(v))); g.stroke(); }
    g.fillStyle = th.ink; g.beginPath(); g.arc(X(k), Y(v), ph ? 4 : 5, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(X(k), Y(K(v)), ph ? 6 : 8, 0, 7); g.fill(); g.strokeStyle = th.page; g.lineWidth = 2; g.stroke();
    g.textBaseline = "alphabetic"; g.textAlign = "right"; g.fillStyle = th.accent; g.font = "650 " + fs + "px Inter, system-ui, sans-serif"; g.fillText("Inside the fence, as retold: $85", x1, Y(F) - 11); g.fillText("Ceiling $205", x1, Y(C) - 9);
    g.fillStyle = th.ink2; g.font = "500 " + fs + "px Inter, system-ui, sans-serif"; g.fillText("Yahoo itself: $9", x1, Y(ph ? 38 : 36)); g.textAlign = "left"; g.fillText("Oct 1999", x0, y1 + (ph ? 19 : 24)); g.textAlign = "right"; g.fillText("Oct 2002", x1, y1 + (ph ? 19 : 24));
  }
  api.size(function (w, h) { W = w; H = h; draw(api.t || 8); }); api.onTheme(function (t) { th = t; draw(api.t || 8); }); api.loop(function (t) { draw(t + 8); }, 0);
});
