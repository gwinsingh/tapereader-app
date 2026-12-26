// The mortgage-trust arithmetic of The Alchemy of Finance (2003 edition, pages 64 to 68), one round at a time: a company earns the same 12% on every dollar and doubles its
// equity by selling new shares at a multiple of book value. New book per share = 2B / (1 + 1/m); at m = 2, $10 becomes $13.33, as in the book. Rounds repeated here are our extension.
TR.custom("george-soros-loop", function (el, data, api) {
  var M = 2, H = [[10, 2], [13.333, 2], [17.778, 2], [23.704, 2]], MAX = 8;
  el.innerHTML = '<label class="gsl-dial"><span>Buyers pay <b></b> for each $1 the company owns</span><input type="range" min="0.5" max="3" step="0.1" value="2"></label><div class="gsl-btn"><button type="button" class="ibtn gsl-go">Sell new shares</button><button type="button" class="ibtn gsl-re">Start again</button></div>' +
    '<div class="gsl-pic" aria-hidden="true"></div><div class="gsl-key"><span><i class="gsl-a"></i>What each share owns</span><span><i class="gsl-b"></i>What buyers pay for it</span></div><p class="gsl-say" aria-live="polite"></p>';
  var $ = function (s) { return el.querySelector(s); }, pic = $(".gsl-pic"), inp = $("input");
  function usd(v) { return "$" + v.toFixed(2); }
  function show() {
    var last = H[H.length - 1], top = Math.max(30, Math.max.apply(null, H.map(function (r, i) { return r[0] * (i === H.length - 1 ? Math.max(1, M) : Math.max(1, r[1])); })) * 1.08);
    pic.innerHTML = H.map(function (r, i) { var m = i === H.length - 1 ? M : r[1], p = r[0] * m; return '<div class="gsl-col"><div class="gsl-bars"><s class="gsl-b" style="height:' + p / top * 100 + '%"></s><s class="gsl-a" style="height:' + r[0] / top * 100 + '%"><em>' + usd(r[0]) + "</em></s></div><u>" + (i ? "Sale " + i : "Start") + "</u></div>"; }).join("");
    $(".gsl-dial b").textContent = "$" + M.toFixed(2);
    var g = last[0] / 10 - 1, up = last[0] >= 9.999, next = 2 * last[0] / (1 + 1 / M), t = "After " + (H.length - 1) + (H.length === 2 ? " sale" : " sales") + ", each share owns <b>" + usd(last[0]) + "</b> and earns <b>" + usd(last[0] * 0.12) + "</b> a year, " + (Math.abs(g) < 0.005 ? "the same as" : (Math.abs(g) * 100).toFixed(0) + "% " + (up ? "more than" : "less than")) + " at the start. The business still earns 12% on every dollar.";
    if (H.length === 1) t = "At the start each share owns <b>$10.00</b> and earns <b>$1.20</b> a year, 12% on every dollar.";
    t += " " + (M > 1.001 ? "Another sale at this price would lift the figure to <b>" + usd(next) + "</b>: the high price makes the good news." : M < 0.999 ? "Another sale at this price would cut it to <b>" + usd(next) + "</b>: the low price now makes the bad news." : "At this price another sale changes nothing.");
    $(".gsl-say").innerHTML = t; $(".gsl-go").disabled = H.length > MAX; H[H.length - 1][1] = M;
  }
  inp.oninput = function () { M = +this.value; show(); };
  $(".gsl-go").onclick = function () { H[H.length - 1][1] = M; H.push([2 * H[H.length - 1][0] / (1 + 1 / M), M]); show(); };
  $(".gsl-re").onclick = function () { H = [[10, M]]; show(); };
  show();
});
