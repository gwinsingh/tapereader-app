// Cover: eighteen web companies sold whole within 18 months of Reddit's sale. Each line joins two prices on a log scale: the sale price (1) and the highest later price found.
// Reddit's line then follows its real weekly closes from the listing to Christmas 2026. Built by research/edition2/alexis-ohanian/pack.js.
TR.custom("alexis-ohanian-cover", function (el, data, api) {
  var S = /*SOLD*/[], W = /*WEEK*/[], N = 41.618682 / 10, T0 = 2005.3, T1 = 2027, LO = Math.log(0.0011), HI = Math.log(1500), th = api.theme(), cv = api.canvas(), g = cv.g, w = 0, h = 0;
  function yr(d) { var p = d.split("-"); return +p[0] + (p[1] - 1) / 12 + p[2] / 365; }
  function rgba(c, a) { c = c.replace("#", ""); if (c.length === 3) c = c.replace(/./g, "$&$&"); return "rgba(" + parseInt(c.slice(0, 2), 16) + "," + parseInt(c.slice(2, 4), 16) + "," + parseInt(c.slice(4, 6), 16) + "," + a + ")"; }
  function draw(t) {
    if (!w) return; var ph = el.clientWidth < 761, x0 = ph ? 16 : w * 0.48, x1 = w - (ph ? 16 : 48), y0 = ph ? 20 : h * 0.12, y1 = h - (ph ? 34 : 58), fs = ph ? 13 : 15, F = "px Inter, system-ui, sans-serif";
    function X(v) { return x0 + (x1 - x0) * (v - T0) / (T1 - T0); } function Y(m) { return y1 - (y1 - y0) * (Math.log(m) - LO) / (HI - LO); }
    g.clearRect(0, 0, w, h); g.lineJoin = g.lineCap = "round"; g.textBaseline = "alphabetic";
    var one = Y(1), gr = g.createLinearGradient(0, one, 0, y1); gr.addColorStop(0, rgba(th.ink, 0.02)); gr.addColorStop(1, rgba(th.ink, th.dark ? 0.1 : 0.065)); g.fillStyle = gr; g.fillRect(x0, one, x1 - x0, y1 - one);
    g.strokeStyle = rgba(th.ink, 0.55); g.lineWidth = 1.2; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(x0, one); g.lineTo(x1, one); g.stroke(); g.setLineDash([]);
    var now = T0 + ((t * 1.5) % 26), end = {};
    S.forEach(function (s) { var a = yr(s[1]), b = yr(s[2]), m = s[3], me = s[0] === "Reddit"; end[s[0]] = [X(b), Y(m)];
      g.strokeStyle = me ? th.accent : rgba(th.ink, m > 1 ? 0.5 : 0.36); g.lineWidth = me ? (ph ? 3.2 : 4.4) : (ph ? 1.5 : 2); g.beginPath(); g.moveTo(X(a), one); g.lineTo(X(b), Y(m)); g.stroke();
      g.fillStyle = me ? th.accent : rgba(th.ink, 0.5); g.beginPath(); g.arc(X(a), one, ph ? 2.4 : 3, 0, 7); g.fill(); if (!me) { g.beginPath(); g.arc(X(b), Y(m), ph ? 3.6 : 5, 0, 7); g.fill(); } });
    var r0 = yr("2024-03-21"), rs = (yr("2026-12-24") - r0) / (W.length - 1); g.strokeStyle = th.accent; g.lineWidth = ph ? 2.2 : 3; g.beginPath(); g.moveTo(end.Reddit[0], end.Reddit[1]); W.forEach(function (p, i) { g.lineTo(X(r0 + i * rs), Y(p * N)); }); g.stroke();
    g.fillStyle = th.accent; g.beginPath(); g.arc(X(yr("2026-12-24")), Y(W[W.length - 1] * N), ph ? 4.5 : 6, 0, 7); g.fill();
    S.forEach(function (s) { var a = yr(s[1]), b = yr(s[2]), me = s[0] === "Reddit", y; if (now < a) return; if (now <= b) y = Math.log(s[3]) * (now - a) / (b - a); else if (me && now <= r0 + rs * (W.length - 1)) y = Math.log(W[Math.max(0, Math.min(W.length - 1, Math.round((now - r0) / rs)))] * N); else return;
      g.fillStyle = me ? th.accent : th.ink; g.beginPath(); g.arc(X(now), Y(Math.exp(y)), me ? (ph ? 5.5 : 7.5) : (ph ? 3 : 4), 0, 7); g.fill(); g.strokeStyle = th.page; g.lineWidth = 1.5; g.stroke(); });
    g.font = "650 " + (fs + 1) + F; g.fillStyle = th.accent; g.textAlign = "right"; g.fillText("Reddit", X(2017.6), Y(38)); g.font = "500 " + fs + F; g.fillStyle = th.ink2;
    g.textAlign = "right"; g.fillText("the price it was sold for", x1, one - 8); g.textAlign = "left"; g.fillText("StubHub", end.StubHub[0] + 9, end.StubHub[1] + 5); g.fillText("Bebo", end.Bebo[0] + 9, end.Bebo[1] + 5); g.textAlign = "right"; g.fillText("Delicious", end.Delicious[0] - 14, end.Delicious[1] + 3);
    g.fillStyle = th.muted; g.textAlign = "left"; g.fillText("2005", x0, y1 + (ph ? 21 : 26)); g.textAlign = "right"; g.fillText("2026", x1, y1 + (ph ? 21 : 26));
  }
  api.size(function (a, b) { w = a; h = b; draw(api.t || 6); }); api.onTheme(function (t) { th = t; draw(api.t || 6); }); api.loop(function (t) { draw(t + 6); }, 0);
});
