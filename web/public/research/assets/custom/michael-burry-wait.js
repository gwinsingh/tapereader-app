// Two and a half years in Scion Capital, stop by stop: stay, or ask for the money back. Facts per stop from the sources named under the figure; the premium count is an estimate made by research/edition2/michael-burry/wait.js.
TR.custom("michael-burry-wait", function (el, data, api) {
  // monthly, January 2004 to December 2007: S&P 500 month-end close; national house price index; share of subprime adjustable loans 90 days late or in foreclosure, percent
  var SP = [1131.13, 1144.94, 1126.21, 1107.3, 1120.68, 1140.84, 1101.72, 1104.24, 1114.58, 1130.2, 1173.82, 1211.92, 1181.27, 1203.6, 1180.59, 1156.85, 1191.5, 1191.33, 1234.18, 1220.33, 1228.81, 1207.01, 1249.48, 1248.29, 1280.08, 1280.66, 1294.87, 1310.61, 1270.09, 1270.2, 1276.66, 1303.82, 1335.85, 1377.94, 1400.63, 1418.3, 1438.24, 1406.82, 1420.86, 1482.37, 1530.62, 1503.35, 1455.27, 1473.99, 1526.75, 1549.38, 1481.14, 1468.36];
  var HP = [140.706, 142.029, 144.08, 146.18, 148.335, 150.519, 152.338, 153.815, 155.108, 156.299, 157.496, 158.67, 160.13, 161.925, 164.578, 167.001, 169.546, 172.017, 174.099, 175.925, 177.613, 178.755, 179.677, 180.11, 180.829, 181.5, 182.749, 183.648, 184.38, 184.547, 184.608, 184.405, 184.198, 184.053, 183.63, 183.228, 182.716, 182.469, 182.191, 182.129, 181.883, 181.539, 180.992, 180.234, 179.121, 177.529, 175.161, 173.337];
  var DL = [7.5, 7.13, 6.89, 6.38, 6.34, 6.28, 6.16, 6.12, 6.07, 6.13, 6.2, 6.12, 6.26, 6.09, 5.73, 5.5, 5.5, 5.49, 5.63, 5.73, 5.91, 6.3, 6.79, 7.06, 7.38, 7.45, 7.12, 7.27, 7.38, 7.69, 8.16, 8.48, 8.98, 9.39, 9.98, 10.59, 10.97, 11.25, 11.26, 11.72, 12.3, 13.43, 14.63, 15.76, 17.5, 18.88, 20.65, 22.64];
  var STOPS = data.stops, B = 16, F = 0, i = 0, done = null, th = api.theme(), c, g;
  el.innerHTML = '<div class="mbw-top"><div class="mbw-text" aria-live="polite"></div><div class="mbw-nums"></div></div><div class="mbw-pic"></div><div class="mbw-go"></div>';
  var $ = function (s) { return el.querySelector(s); }, pic = $(".mbw-pic"); c = document.createElement("canvas"); c.setAttribute("aria-hidden", "true"); pic.appendChild(c); g = c.getContext("2d");
  function pc(a, m) { var v = (a[m] / a[B] - 1) * 100; if (Math.abs(v) < 0.05) return "0%"; return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1) + "%"; }
  function money(x) { return "$" + x.toFixed(2) + "m"; }
  function show() {
    var s = STOPS[i], end = done !== null;
    if (!end) {
      $(".mbw-text").innerHTML = "<p class=\"mbw-date\">" + s.when + "</p><p>" + s.say + "</p>";
      $(".mbw-nums").innerHTML = "<p><b>" + pc(SP, s.m) + "</b>S&amp;P 500 since the first swap</p><p><b>" + pc(HP, s.m) + "</b>US house prices</p><p class=\"mbw-hot\"><b>" + DL[s.m].toFixed(1) + "%</b>of these loans 90 days late</p><p><b>" + (s.paid ? "about $" + s.paid + "m" : "none yet") + "</b>premiums paid so far, estimate</p>";
      $(".mbw-go").innerHTML = '<button type="button" class="ibtn main" data-a="stay">Stay in the fund</button><button type="button" class="ibtn" data-a="out">Ask for the money back</button><span>' + (i + 1) + " of " + STOPS.length + "</span>";
    } else {
      var k = done, y = k < 0 ? 3 : STOPS[k].exit, rows = [["Stayed to the end", 2.08, y === 3], ["Left at the end of 2005, then held the index", 1.30, y === 1], ["Held the index all the way", 1.28, false], ["Left at the end of 2006, then held the index", 0.92, y === 2]];
      var head = k < 0 ? "You stayed. $1.00m at the end of 2004 became $2.08m at the end of 2007." : y === 1 ? "You asked in " + STOPS[k].when.replace(/^\d+ /, "") + ". Paid out at the end of 2005, you were ahead of the index and had no reason to regret anything for a year." : y === 2 ? "You asked in " + STOPS[k].when.replace(/^\d+ /, "") + ". Paid out at the end of 2006, you took the whole loss and missed the twelve months that paid for it." : "You asked in " + STOPS[k].when.replace(/^\d+ /, "") + ". Paid out at the end of 2007, you lost nothing by asking: the bet had already begun to pay.";
      $(".mbw-text").innerHTML = '<p class="mbw-date">31 December 2007</p><p>' + head + "</p><p class=\"mbw-small\">" + (y === 2 ? "In fact you could not have taken all of it. The mortgage swaps went into a separate account that investors had to stay in, so the real result was better than this sum." : "The fund made 138.27% after fees in 2007. Late payments on these loans had reached 22.6%.") + "</p>";
      $(".mbw-nums").innerHTML = '<div class="mbw-bars">' + rows.map(function (r) { return '<div class="' + (r[2] ? "mbw-you" : "") + '"><span>' + r[0] + (r[2] ? " (you)" : "") + '</span><i style="width:' + (r[1] / 2.08 * 100).toFixed(0) + '%"></i><b>' + money(r[1]) + "</b></div>"; }).join("") + "</div>";
      $(".mbw-go").innerHTML = '<button type="button" class="ibtn" data-a="again">Start again</button>';
    }
    draw();
  }
  function draw() {
    var w = pic.clientWidth, h = pic.clientHeight, q = Math.min(2, window.devicePixelRatio || 1), end = done !== null, m = end ? 47 : STOPS[i].m, n = 48, k; if (!w) return; c.width = w * q; c.height = h * q; c.style.width = w + "px"; c.style.height = h + "px"; g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
    var L = 6, R = w - (w < 560 ? 50 : 62), t1 = 14, b1 = h * 0.52, t2 = h * 0.62, b2 = h - 24, X = function (j) { return L + (j - F) / (n - 1) * (R - L); }, Y1 = function (v) { return b1 - (v - 82) / (132 - 82) * (b1 - t1); }, Y2 = function (v) { return b2 - v / 23 * (b2 - t2); };
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.lineWidth = 1; g.strokeStyle = th.line; [90, 100, 110, 120, 130].forEach(function (v) { g.beginPath(); g.moveTo(L, Y1(v)); g.lineTo(R, Y1(v)); g.stroke(); g.fillStyle = th.muted; g.textAlign = "left"; g.fillText(v, R + 8, Y1(v)); }); [0, 10, 20].forEach(function (v) { g.beginPath(); g.moveTo(L, Y2(v)); g.lineTo(R, Y2(v)); g.stroke(); g.fillText(v + "%", R + 8, Y2(v)); });
    g.textAlign = "center"; g.fillStyle = th.ink2; [[12, "2005"], [24, "2006"], [36, "2007"]].forEach(function (a) { g.strokeStyle = th.axis; g.beginPath(); g.moveTo(X(a[0] - 0.5), t1); g.lineTo(X(a[0] - 0.5), b2); g.stroke(); g.fillText(a[1], X(a[0] + 5.5), h - 9); }); g.fillText("2004", X(5.5), h - 9); g.strokeStyle = th.ink2; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(X(B), t1 + 14); g.lineTo(X(B), b2); g.stroke(); g.setLineDash([]);
    function line(a, Y, col, wd, base) { g.strokeStyle = col; g.lineWidth = wd; g.lineJoin = "round"; g.beginPath(); for (k = F; k <= m; k++) { var v = base ? a[k] / a[B] * 100 : a[k]; k === F ? g.moveTo(X(k), Y(v)) : g.lineTo(X(k), Y(v)); } g.stroke(); var e = base ? a[m] / a[B] * 100 : a[m]; g.fillStyle = col; g.beginPath(); g.arc(X(m), Y(e), 4.2, 0, 7); g.fill(); }
    g.fillStyle = th.accent; g.globalAlpha = 0.16; g.beginPath(); g.moveTo(X(F), Y2(0)); for (k = F; k <= m; k++) g.lineTo(X(k), Y2(DL[k])); g.lineTo(X(m), Y2(0)); g.fill(); g.globalAlpha = 1;
    line(HP, Y1, th.blue, 2, true); line(SP, Y1, th.ink, 2.4, true); line(DL, Y2, th.accent, 2.6, false);
    function lab(s, x, y, col) { g.textAlign = "left"; g.font = '600 13px "Segoe UI", system-ui, sans-serif'; g.lineWidth = 5; g.strokeStyle = th.surface; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
    lab("S&P 500", L + 2, Y1(127), th.ink); lab("House prices", L + (w < 560 ? 70 : 84), Y1(127), th.blue); lab("Loans 90 days late", L + 2, Y2(16), th.accent); lab("first swap", X(B) + 6, Y1(88), th.ink2);
  }
  $(".mbw-go").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var a = b.getAttribute("data-a"); if (a === "again") { done = null; i = 0; } else if (a === "out") done = i; else if (i === STOPS.length - 1) done = -1; else i++; show(); });
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
