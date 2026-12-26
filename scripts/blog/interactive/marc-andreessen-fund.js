// What a venture fund must own to give its investors three times their money. The gain above the fund is grossed up for the firm's share of the profit, then divided by the average stake.
// data: carry, multiple, marks [[label, $bn, short label]], pick [[label, $bn]]
TR.custom("marc-andreessen-fund", function (el, data, api) {
  var th = api.theme(), size = data.start || 15, stake = 8, lo = Math.log(1), hi = Math.log(6000), F = '"Segoe UI", system-ui, sans-serif';
  el.innerHTML = '<div class="maf-read" aria-live="polite"><span>The companies it owns a part of must be worth</span><b></b><em></em></div><div class="maf-pic"><canvas aria-hidden="true"></canvas></div><label class="maf-d"><span>Size of the fund <b data-o="s"></b></span><input data-i="s" type="range" min="0" max="1000" step="1"></label><label class="maf-d"><span>Average stake when sold <b data-o="k"></b></span><input data-i="k" type="range" min="1" max="25" step="1"></label><div class="maf-set">' + data.pick.map(function (p) { return '<button type="button" class="ibtn" data-p="' + p[1] + '">' + p[0] + "</button>"; }).join("") + "</div>";
  var $ = function (q) { return el.querySelector(q); }, pic = $(".maf-pic"), cv = $("canvas"), g = cv.getContext("2d"), a = Math.log(0.1), b = Math.log(20);
  function mon(v) { return v >= 999.5 ? "$" + (v / 1000).toFixed(v < 9995 ? 1 : 0).replace(/\.0$/, "") + " trillion" : v >= 0.9995 ? "$" + (v < 9.95 ? v.toFixed(1).replace(/\.0$/, "") : Math.round(v)) + "bn" : "$" + Math.round(v * 1000) + "m"; }
  function gross() { return size * (1 + (data.multiple - 1) / (1 - data.carry)); }
  function paint(v) {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); v = gross() / (stake / 100);
    var X = function (q) { return 10 + (w - 20) * (Math.log(Math.max(1, Math.min(6000, q))) - lo) / (hi - lo); }, y = h - 34, s = w < 520; g.fillStyle = th.line; g.fillRect(10, y - 7, w - 20, 14); g.fillStyle = th.accent; g.fillRect(10, y - 7, X(v) - 10, 14);
    g.font = "500 13px " + F; g.textBaseline = "alphabetic"; g.textAlign = "center"; g.fillStyle = th.muted; [[1, "$1bn"], [10, "$10bn"], [100, "$100bn"], [1000, "$1tn"]].forEach(function (q, i) { g.textAlign = i ? "center" : "left"; g.fillText(q[1], X(q[0]), h - 6); });
    data.marks.forEach(function (m, i) { var x = X(m[1]), t = 16 + (data.marks.length - 1 - i) * 20, lab = (s ? m[2] : m[0]); g.strokeStyle = th.ink; g.globalAlpha = 0.5; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, t + 5); g.lineTo(x, y + 7); g.stroke(); g.globalAlpha = 1; g.fillStyle = v >= m[1] ? th.ink : th.ink2; g.font = (v >= m[1] ? 600 : 400) + " " + (s ? 13 : 14) + "px " + F; g.textAlign = "right"; g.fillText(lab, x + 4, t); });
    var x = X(v); g.fillStyle = th.page; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill();
  }
  function show(keep) {
    var G = gross(), v = G / (stake / 100), D = data.marks[data.marks.length - 2][1]; $(".maf-read b").textContent = mon(v); $(".maf-read em").textContent = v / D < 0.15 ? "One good company is enough." : v / D < 0.95 ? "That is " + Math.round(100 * v / D) + "% of Databricks at its value of December 2026." : "That is " + (v / D).toFixed(1).replace(/\.0$/, "") + " companies the size of Databricks in December 2026.";
    $('[data-o="s"]').textContent = mon(size); $('[data-o="k"]').textContent = stake + "%"; if (!keep) $('[data-i="s"]').value = Math.round(1000 * (Math.log(size) - a) / (b - a)); $('[data-i="k"]').value = stake; $('[data-i="s"]').setAttribute("aria-valuetext", mon(size)); [].forEach.call(el.querySelectorAll(".maf-set button"), function (q) { q.setAttribute("aria-pressed", String(Math.abs(+q.dataset.p - size) < 1e-6)); }); paint();
  }
  $('[data-i="s"]').oninput = function () { var q = Math.exp(a + (b - a) * this.value / 1000); size = q >= 1 ? Math.round(q * 10) / 10 : Math.round(q * 100) / 100; show(true); }; $('[data-i="k"]').oninput = function () { stake = +this.value; show(true); };
  [].forEach.call(el.querySelectorAll(".maf-set button"), function (q) { q.onclick = function () { size = +q.dataset.p; show(); }; }); api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
