// Michael Burry's 14 market-wide warnings with a full year behind them, each treated as a short sale of the S&P 500 at that day's close. The reader sets the stop and the target.
// Paths: change of the index in tenths of a percent, daily closes, 12 months. win/stop/avg: the same rule on every trading day from August 2019 to December 2025. From research/edition2/michael-burry/make.js.
TR.custom("michael-burry-calls", function (el, data, api) {
  var D = /*D*/, LO = 3, HI = 20, st = 10, tg = 10, th = api.theme(), M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var PRE = [["Stop 10, target 10", 10, 10], ["Tight stop, big target", 3, 15], ["Room to be early", 20, 5], ["Hope for a crash", 10, 20]];
  el.innerHTML = '<div class="mbc-pre" role="group" aria-label="Rules to try">' + PRE.map(function (p, i) { return '<button type="button" class="ibtn" data-i="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><div class="mbc-dials"><label>Give up when the index has risen <b class="mbc-s"></b><input type="range" min="3" max="20" step="1" class="mbc-si"></label><label>Take the profit when it has fallen <b class="mbc-t"></b><input type="range" min="3" max="20" step="1" class="mbc-ti"></label></div><div class="mbc-read" aria-live="polite"></div><div class="mbc-grid"></div>';
  var $ = function (s) { return el.querySelector(s); }, grid = $(".mbc-grid"), cells = D.calls.map(function (c) { var d = document.createElement("div"); d.className = "mbc-cell"; d.innerHTML = '<canvas aria-hidden="true"></canvas><p><b>' + M[+c.d.slice(5, 7) - 1] + " " + c.d.slice(0, 4) + "</b><span>" + c.t + '</span></p><p class="mbc-out"></p>'; grid.appendChild(d); return d; });
  function run(p) { for (var k = 1; k < p.length; k++) { if (p[k] >= st * 10) return [-1, k, -p[k] / 10 / st]; if (p[k] <= -tg * 10) return [1, k, -p[k] / 10 / st]; } return [0, p.length - 1, -p[p.length - 1] / 10 / st]; }
  function r1(x) { return (x < 0 ? "−" : "+") + Math.abs(x).toFixed(2) + " R"; }
  function draw() {
    var W = 0, L = 0, N = 0, R = 0;
    D.calls.forEach(function (c, i) {
      var o = run(c.p), cell = cells[i], cv = cell.firstChild, w = cell.clientWidth, h = 58, q = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext("2d"); if (o[0] > 0) W++; else if (o[0] < 0) L++; else N++; R += o[2];
      cell.className = "mbc-cell " + (o[0] > 0 ? "mbc-w" : o[0] < 0 ? "mbc-l" : "mbc-n"); cell.lastChild.textContent = o[0] > 0 ? "paid, day " + o[1] : o[0] < 0 ? "stopped, day " + o[1] : "neither: " + r1(o[2]);
      if (!w) return; cv.width = w * q; cv.height = h * q; cv.style.width = w + "px"; cv.style.height = h + "px"; g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
      var mx = 24, mn = -24, X = function (k) { return 3 + k / 252 * (w - 8); }, Y = function (v) { return 3 + (mx - Math.max(mn, Math.min(mx, v))) / (mx - mn) * (h - 6); }, k;
      g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(w, Y(0)); g.stroke(); g.setLineDash([2, 3]); g.strokeStyle = th.orange; g.beginPath(); g.moveTo(0, Y(st)); g.lineTo(w, Y(st)); g.stroke(); g.strokeStyle = th.accent; g.beginPath(); g.moveTo(0, Y(-tg)); g.lineTo(w, Y(-tg)); g.stroke(); g.setLineDash([]);
      g.lineJoin = "round"; g.strokeStyle = th.muted; g.globalAlpha = 0.45; g.lineWidth = 1.2; g.beginPath(); for (k = o[1]; k < c.p.length; k++) k === o[1] ? g.moveTo(X(k), Y(c.p[k] / 10)) : g.lineTo(X(k), Y(c.p[k] / 10)); g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = th.ink; g.lineWidth = 1.7; g.beginPath(); for (k = 0; k <= o[1]; k++) k ? g.lineTo(X(k), Y(c.p[k] / 10)) : g.moveTo(X(k), Y(0)); g.stroke(); g.fillStyle = o[0] > 0 ? th.accent : o[0] < 0 ? th.orange : th.ink2; g.beginPath(); g.arc(X(o[1]), Y(c.p[o[1]] / 10), 3.6, 0, 7); g.fill();
    });
    var n = D.calls.length, z = (st - LO) * (HI - LO + 1) + tg - LO; $(".mbc-s").textContent = st + "%"; $(".mbc-t").textContent = tg + "%"; $(".mbc-si").value = st; $(".mbc-ti").value = tg;
    $(".mbc-read").innerHTML = '<p class="mbc-hot"><b>' + W + " of " + n + "</b>reached the target first</p><p><b>" + L + " of " + n + "</b>hit the stop first" + (N ? "; " + N + " did neither in a year" : "") + "</p><p><b>" + r1(R / n) + "</b>average result per warning, in units of the amount risked</p><p class=\"mbc-any\">The same rule on every ordinary trading day: target first on " + D.win[z] + "% of days, stop first on " + D.stop[z] + "%, average " + r1(D.avg[z]) + ".</p>";
    [].forEach.call(el.querySelectorAll(".mbc-pre button"), function (b, i) { b.setAttribute("aria-pressed", String(PRE[i][1] === st && PRE[i][2] === tg)); });
  }
  $(".mbc-pre").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var p = PRE[+b.getAttribute("data-i")]; st = p[1]; tg = p[2]; draw(); });
  $(".mbc-si").addEventListener("input", function () { st = +this.value; draw(); }); $(".mbc-ti").addEventListener("input", function () { tg = +this.value; draw(); });
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); draw();
});
