// One cheque of $500,000 on 108.6 million Facebook shares (this note's estimate from the listing document), offered for sale at ten moments. The reader holds or sells.
// data: shares (millions), stages [[date label, price, headline, fact]], last (price now)
TR.custom("peter-thiel-cheque", function (el, data, api) {
  var th = api.theme(), S = data.stages, i = data.start || 0, sold = -1, n = data.shares, F = '"Segoe UI", system-ui, sans-serif';
  el.innerHTML = '<div class="ptc-read" aria-live="polite"><span class="ptc-d"></span><b></b><em></em><p></p></div><div class="ptc-pic"><canvas aria-hidden="true"></canvas></div><div class="ptc-b"><button type="button" class="ibtn" data-a="hold"></button><button type="button" class="ibtn" data-a="sell"></button></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".ptc-pic"), cv = $("canvas"), g = cv.getContext("2d");
  function mon(v) { return v >= 1e9 ? "$" + (v / 1e9).toFixed(v < 9.95e9 ? 2 : 1).replace(/0$/, "").replace(/\.0?$/, "") + "bn" : v >= 1e6 ? "$" + (v / 1e6).toFixed(v < 9.95e6 ? 1 : 0) + "m" : "$" + Math.round(v / 1000) * 1000 / 1000 + ",000"; }
  function val(k) { return k ? n * 1e6 * S[k][1] : 5e5; }
  function x10(v) { return v >= 9950 ? Math.round(v / 1000).toString().replace(/\B(?=(\d{3})+$)/g, ",") + ",000" : v >= 1000 ? Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g, ",") : v >= 100 ? String(Math.round(v)) : v.toFixed(1).replace(/\.0$/, ""); }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var s = w < 520, x0 = s ? 54 : 60, x1 = w - 16, y0 = 14, y1 = h - 26, lo = Math.log10(3e5), hi = Math.log10(1.6e11), X = function (k) { return x0 + (x1 - x0) * k / (S.length - 1); }, Y = function (v) { return y1 - (y1 - y0) * (Math.log10(v) - lo) / (hi - lo); };
    g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.textBaseline = "middle"; g.textAlign = "right"; [[1e6, "$1m"], [1e7, "$10m"], [1e8, "$100m"], [1e9, "$1bn"], [1e10, "$10bn"], [1e11, "$100bn"]].forEach(function (q) { g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Y(q[0])); g.lineTo(x1, Y(q[0])); g.stroke(); g.fillStyle = th.muted; g.fillText(q[1], x0 - 7, Y(q[0])); });
    var end = sold >= 0 ? S.length - 1 : i, k; g.lineJoin = g.lineCap = "round";
    g.strokeStyle = th.accent; g.lineWidth = 3.2; g.beginPath(); for (k = 0; k <= (sold >= 0 ? sold : i); k++) k ? g.lineTo(X(k), Y(val(k))) : g.moveTo(X(k), Y(val(k))); g.stroke();
    if (sold >= 0) { g.setLineDash([3, 6]); g.lineWidth = 2.4; g.beginPath(); for (k = sold; k <= end; k++) k > sold ? g.lineTo(X(k), Y(val(k))) : g.moveTo(X(k), Y(val(k))); g.stroke(); g.setLineDash([]); g.strokeStyle = th.ink; g.globalAlpha = 0.5; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(sold), Y(val(sold))); g.lineTo(X(end), Y(val(sold))); g.stroke(); g.globalAlpha = 1; }
    for (k = 0; k <= end; k++) { var on = sold >= 0 ? k === sold : k === i; g.fillStyle = th.page; g.beginPath(); g.arc(X(k), Y(val(k)), on ? 9 : 5.4, 0, 7); g.fill(); g.fillStyle = on && sold >= 0 ? th.ink : th.accent; g.beginPath(); g.arc(X(k), Y(val(k)), on ? 6.6 : 3.6, 0, 7); g.fill(); }
    g.textBaseline = "alphabetic"; g.fillStyle = th.muted; [0, 3, 6, S.length - 1].forEach(function (k, j, a) { g.textAlign = j === 0 ? "left" : j === a.length - 1 ? "right" : "center"; g.fillText(S[k][0].replace(/^.* /, ""), X(k), h - 6); });
  }
  function show() {
    var L = S.length - 1, v = val(i), q = S[i], h = $('[data-a="hold"]'), z = $('[data-a="sell"]');
    if (sold >= 0) { var a = val(sold), e = val(L); $(".ptc-d").textContent = "Sold, " + S[sold][0]; $(".ptc-read b").textContent = mon(a); $(".ptc-read em").textContent = x10(a / 5e5) + " times the cheque"; $(".ptc-read p").textContent = sold === L ? "" : "By " + S[L][0] + " the same shares were worth " + mon(e) + ". You kept " + (100 * a / e >= 1 ? (100 * a / e).toFixed(0) + "%" : "less than 1%") + " of it. When you sold, nobody could know that. " + (q[3] ? " " + q[3] : ""); h.textContent = "Start again"; z.hidden = true; }
    else { $(".ptc-d").textContent = q[0]; $(".ptc-read b").textContent = mon(v); var c = i ? v / val(i - 1) - 1 : 0; $(".ptc-read em").textContent = i ? (c < 0 ? "down " + Math.round(-100 * c) + "%" : c < 1.5 ? "up " + Math.round(100 * c) + "%" : x10(1 + c) + " times") + " since " + S[i - 1][0] + (i === L ? "" : "") : "108.6 million shares, 10.2% of the company"; $(".ptc-read p").textContent = q[2]; h.textContent = i === L ? "Start again" : "Hold"; z.hidden = i === L || i === 0; z.textContent = "Sell for " + mon(v); }
    el.setAttribute("data-step", i); paint();
  }
  $('[data-a="hold"]').onclick = function () { if (sold >= 0 || i === S.length - 1) { i = data.start || 0; sold = -1; } else i++; show(); };
  $('[data-a="sell"]').onclick = function () { sold = i; show(); $('[data-a="hold"]').focus({ preventScroll: true }); };
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
