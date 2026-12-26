// Ten years of a real fund, unnamed until the end. $1,000 arrives each January. Written by research/edition2/funds-and-etfs-primer/pack.js
TR.custom("funds-and-etfs-primer-game", function (el, data, api) {
  var D = /*DATA*/null, R = D.r, C = D.c, N = R.length, W = window, th = api.theme(), y, inn, cash, hist, done;
  el.innerHTML = '<div class="feg-top"><p class="feg-h" aria-live="polite"></p><p class="feg-m"></p></div><div class="feg-pic"><canvas aria-hidden="true"></canvas></div><div class="feg-b"><button type="button" class="ibtn main" data-a="in">Put all my cash in</button><button type="button" class="ibtn" data-a="wait">Keep this year\'s $1,000 in cash</button><button type="button" class="ibtn" data-a="out">Sell everything</button></div><div class="feg-end" hidden></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".feg-pic"), cv = $("canvas"), g = cv.getContext("2d"), F = '"Segoe UI", system-ui, sans-serif';
  function pc(v) { return api.fmt(v, "%", { sign: 1, dp: 0, trim: false }); } function usd(v) { return "$" + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function irr(end) { var a = -0.9, b = 2, k, m, s, j; for (k = 0; k < 70; k++) { m = (a + b) / 2; s = 0; for (j = 0; j < N; j++) s += 1000 * Math.pow(1 + m, N - j); s > end ? b = m : a = m; } return a * 100; }
  function rate(v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1) + "%"; }
  function steady() { var f = 0; R.forEach(function (r) { f = (f + 1000) * (1 + r / 100); }); return f; }
  function chase() { var f = 0, c = 0; R.forEach(function (r, i) { c += 1000; var p = i ? R[i - 1] : D.p[1]; if (p > 0) { f += c; c = 0; } else { c += f; f = 0; } f *= 1 + r / 100; c *= 1 + C[i] / 100; }); return f + c; }
  function late() { var f = 0, c = 0; R.forEach(function (r, i) { c += 1000; if (i >= 5) { f += c; c = 0; } f *= 1 + r / 100; c *= 1 + C[i] / 100; }); return f + c; }
  function start() { y = 0; inn = 0; cash = 1000; hist = []; done = false; $(".feg-end").hidden = true; $(".feg-b").hidden = false; show(); }
  function act(a) { if (done) return; if (a === "in") { inn += cash; cash = 0; } if (a === "out") { cash += inn; inn = 0; } var before = inn; inn *= 1 + R[y] / 100; cash *= 1 + C[y] / 100; hist.push([before, inn, cash]); y++; if (y < N) cash += 1000; else done = true; show(); }
  function show() {
    if (!done) { var l = y ? R[y - 1] : D.p[1]; $(".feg-h").innerHTML = "Year " + (y + 1) + " of " + N + ". Last year the fund " + (l < 0 ? "lost" : "made") + " <b" + (l < 0 ? ' class="feg-bad"' : "") + ">" + Math.abs(l).toFixed(0) + "%</b>."; $(".feg-m").innerHTML = "In the fund: <b>" + usd(inn) + "</b>. In cash: <b>" + usd(cash) + "</b>, with this year's $1,000."; $('[data-a="wait"]').textContent = "Keep this year's $1,000 in cash"; $('[data-a="out"]').disabled = inn <= 0; }
    else {
      var me = inn + cash, st = steady(), ch = chase(); $(".feg-h").innerHTML = "The fund made <b>" + rate(D.twr) + "</b> a year. Your money made <b" + (irr(me) < D.twr ? ' class="feg-bad"' : "") + ">" + rate(irr(me)) + "</b> a year."; $(".feg-m").textContent = "It was " + D.name + ", " + D.y0 + " to " + (D.y0 + N - 1) + ". Both numbers are correct.";
      var row = function (n, v, b) { return "<tr" + (b ? ' class="feg-me"' : "") + "><td>" + n + "</td><td>" + usd(v) + "</td><td>" + rate(irr(v)) + "</td></tr>"; }, e = $(".feg-end"); $(".feg-b").hidden = true; e.hidden = false;
      e.innerHTML = '<table><thead><tr><th>$1,000 a year, ten times</th><th>At the end</th><th>A year</th></tr></thead><tbody>' + row("Your choices", me, 1) + row("In every January, whatever happened", st) + row("Nothing for five good years, then everything", late()) + row("In after a good year, out after a bad one", ch) + '</tbody></table><button type="button" class="ibtn">Play again</button>'; e.querySelector("button").onclick = start; api.say($(".feg-h").textContent);
    } paint();
  }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, W.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var l = 6, t = 24, b = 44, bw = (w - l * 2) / N, m = 4000, i; hist.forEach(function (q) { m = Math.max(m, q[0] + q[2], q[1] + q[2]); }); if (!done) m = Math.max(m, inn + cash); var H = h - t - b, Y = function (v) { return h - b - v / m * H; };
    g.textAlign = "center"; g.textBaseline = "middle"; g.strokeStyle = th.axis; g.beginPath(); g.moveTo(l, h - b + .5); g.lineTo(w - l, h - b + .5); g.stroke();
    for (i = 0; i < N; i++) { var x = l + i * bw + bw * 0.14, ww = bw * 0.72, q = hist[i] || (i === y && !done ? [inn, inn, cash] : null); g.font = "500 12.5px " + F; g.fillStyle = i === y && !done ? th.ink : th.muted; g.fillText(done ? (w < 520 ? "’" + String(D.y0 + i).slice(2) : String(D.y0 + i)) : i + 1, x + ww / 2, h - b + 14); if (!q) continue; g.globalAlpha = hist[i] ? 1 : 0.4; g.fillStyle = th.accent; g.fillRect(x, Y(q[1]), ww, h - b - Y(q[1])); g.fillStyle = th.axis; g.fillRect(x, Y(q[1] + q[2]), ww, Math.max(0, Y(q[1]) - Y(q[1] + q[2]))); g.globalAlpha = 1; if (hist[i]) { g.font = "600 " + (w < 520 ? 11 : 13) + "px " + F; g.fillStyle = R[i] < 0 ? th.neg : th.ink2; g.fillText(w < 520 ? pc(R[i]).replace("%", "") : pc(R[i]), x + ww / 2, h - b + 31); } }
    g.textAlign = "left"; g.font = "500 13px " + F; g.fillStyle = th.accent; g.fillRect(l, 4, 11, 11); g.fillStyle = th.ink2; g.fillText("in the fund at the year's end", l + 16, 10); var z = l + 16 + g.measureText("in the fund at the year's end").width + 14; g.fillStyle = th.axis; g.fillRect(z, 4, 11, 11); g.fillStyle = th.ink2; g.fillText("in cash", z + 16, 10);
  }
  [].forEach.call(el.querySelectorAll(".feg-b button"), function (b) { b.onclick = function () { act(b.dataset.a); }; }); api.onTheme(function (t) { th = t; paint(); }); api.size(paint); start();
});
