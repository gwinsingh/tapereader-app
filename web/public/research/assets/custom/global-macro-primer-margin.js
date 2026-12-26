// How much deposit would one futures contract have needed? Real daily closes, one contract, no interest or fees (research/edition2/global-macro-primer/pack.js).
// data: { t: [{ name, idea, size: value of one contract, init, maint, span: how many extra deposits the slider reaches, d: [labels], pl: [profit or loss in $ at each close], after }] }
TR.custom("global-macro-primer-margin", function (el, data, api) {
  var k = 0, th = api.theme(), dep = data.t.map(function (t) { return t.init; });
  el.innerHTML = '<div class="gmm-pick" role="group" aria-label="Trade"></div><p class="gmm-idea"></p><label class="gmm-sl">Money put down for one contract: <b></b><input type="range" step="1" min="0" max="60"></label><div class="gmm-pic"><canvas aria-hidden="true"></canvas></div><p class="gmm-out" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".gmm-pic"), cv = $("canvas"), g = cv.getContext("2d"), sl = $("input");
  function usd(v) { return (v < 0 ? "−" : "") + "$" + Math.abs(Math.round(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  data.t.forEach(function (t, i) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = t.name; b.onclick = function () { k = i; show(); }; $(".gmm-pick").appendChild(b); });
  function call() { var t = data.t[k]; for (var i = 1; i < t.pl.length; i++) if (dep[k] + t.pl[i] < t.maint) return i; return -1; }
  function show() {
    var t = data.t[k], c = call(), lev = t.size / dep[k], worst = Math.min.apply(null, t.pl), wi = t.pl.indexOf(worst), safe = t.maint - worst;
    [].forEach.call(el.querySelectorAll(".gmm-pick button"), function (b, i) { b.setAttribute("aria-pressed", String(i === k)); });
    $(".gmm-idea").textContent = t.idea; sl.value = Math.round((dep[k] / t.init - 1) * 60 / t.span); $(".gmm-sl b").textContent = usd(dep[k]) + ", so the contract is " + lev.toFixed(1) + " times the money"; sl.setAttribute("aria-valuetext", $(".gmm-sl b").textContent);
    $(".gmm-out").innerHTML = c > 0 ? "<b>Margin call after " + c + (c === 1 ? " trading day" : " trading days") + "</b>, at the close of " + t.d[c] + ": " + usd(-t.pl[c]) + " is gone and " + usd(dep[k] + t.pl[c]) + " is left. " + t.after : "<b>No call.</b> The worst close, on " + t.d[wi] + ", cost " + usd(-worst) + " and left " + usd(dep[k] + worst) + ". It took at least " + usd(safe) + " to sit through, at which the contract is " + (t.size / safe).toFixed(1) + " times the money. " + t.after;
    paint();
  }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), t = data.t[k], c = call(), n = t.pl.length - 1, i; if (!w) return; cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var E = t.pl.map(function (v) { return dep[k] + v; }), hi = Math.max.apply(null, E) * 1.06, lo = Math.min(0, Math.min.apply(null, E) * 1.1), L = w < 520 ? 48 : 58, R = 10, T = 12, B = 26, X = function (j) { return L + (w - L - R) * j / n; }, Y = function (v) { return T + (h - T - B) * (hi - v) / (hi - lo); };
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; var st = hi > 90000 ? 40000 : hi > 45000 ? 20000 : hi > 22000 ? 10000 : hi > 9000 ? 4000 : hi > 4500 ? 2000 : 1000;
    for (var v = Math.ceil(lo / st) * st; v <= hi; v += st) { g.strokeStyle = v ? th.line : th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w - R, Y(v)); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText((v < 0 ? "−" : "") + "$" + (v ? Math.abs(v / 1000) + "k" : "0"), L - 7, Y(v)); }
    g.fillStyle = th.neg; g.globalAlpha = 0.09; g.fillRect(L, Y(t.maint), w - L - R, Y(lo) - Y(t.maint)); g.globalAlpha = 1; g.strokeStyle = th.neg; g.setLineDash([5, 4]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(L, Y(t.maint)); g.lineTo(w - R, Y(t.maint)); g.stroke(); g.setLineDash([]);
    var e = c > 0 ? c : n; g.lineJoin = "round"; if (c > 0) { g.strokeStyle = th.muted; g.lineWidth = 1.8; g.setLineDash([2, 4]); g.beginPath(); for (i = c; i <= n; i++) g[i === c ? "moveTo" : "lineTo"](X(i), Y(E[i])); g.stroke(); g.setLineDash([]); }
    g.strokeStyle = th.accent; g.lineWidth = 3; g.beginPath(); for (i = 0; i <= e; i++) g[i ? "lineTo" : "moveTo"](X(i), Y(E[i])); g.stroke(); g.fillStyle = c > 0 ? th.neg : th.accent; g.beginPath(); g.arc(X(e), Y(E[e]), 6, 0, 7); g.fill();
    function lab(s, x, y, a, col) { g.textAlign = a; g.lineWidth = 5; g.strokeStyle = th.surface; g.lineJoin = "round"; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
    lab((w < 520 ? "call line " : "below this line the broker calls: ") + usd(t.maint), w - R - 2, c > 0 ? Math.max(T + 8, Y(t.maint) - 13) : Y(t.maint) + 14, "right", th.neg); if (c > 0) lab("margin call", X(c) + 10, Math.min(h - B - 10, Y(E[c]) + 15), "left", th.ink);
    g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText(t.d[0], L, h - 9); g.textAlign = "right"; g.fillText(t.d[n], w - R, h - 9);
  }
  sl.oninput = function () { var t = data.t[k]; dep[k] = Math.round(t.init * (1 + sl.value / 60 * t.span)); show(); }; api.onTheme(function (t) { th = t; paint(); }); api.size(paint); show();
});
