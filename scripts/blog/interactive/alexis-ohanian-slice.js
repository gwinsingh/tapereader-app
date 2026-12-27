// Sell a company in 2005 to 2008, keep a slice, put the rest into the S&P 500 until the day of the later price. $100 in each of eighteen companies.
// data: rows [[name, later price as a multiple of the sale price, S&P 500 with dividends over the same time]]. Built by research/edition2/alexis-ohanian/pack.js.
TR.custom("alexis-ohanian-slice", function (el, data, api) {
  var th = api.theme(), A = data.rows, keep = data.keep, cut = 0, F = '"Segoe UI", system-ui, sans-serif', OUT = [[], ["Reddit"], ["Reddit", "StubHub"]], NAME = ["All eighteen", "Without Reddit", "Without Reddit and StubHub"];
  el.innerHTML = '<div class="aos-set">' + NAME.map(function (n, i) { return '<button type="button" class="ibtn" data-c="' + i + '">' + n + '</button>'; }).join("") + '</div><label class="aos-r"><span>Slice kept <b></b></span><input type="range" min="0" max="100" step="5"></label><div class="aos-out"><div><span class="aos-n"></span><b class="aos-all"></b></div><div><span>The middle company, per $100</span><b class="aos-mid"></b></div></div><div class="aos-pic"><canvas aria-hidden="true"></canvas></div><p class="aos-say" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".aos-pic"), cv = $("canvas"), g = cv.getContext("2d"), inp = $("input");
  function val(r, k) { return 100 * ((1 - k) * r[2] + k * r[1]); }
  function mid(v) { v = v.slice().sort(function (a, b) { return a - b; }); var n = v.length >> 1; return v.length % 2 ? v[n] : (v[n - 1] + v[n]) / 2; }
  function sum(v) { return v.reduce(function (a, b) { return a + b; }, 0); }
  function usd(v) { return "$" + (v < 9.5 ? (Math.round(v * 10) / 10).toString() : Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g, ",")); }
  function rows() { return A.filter(function (r) { return OUT[cut].indexOf(r[0]) < 0; }); }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    var x0 = w < 500 ? 118 : 138, x1 = w - 58, top = 24, rh = (h - top - 4) / A.length, lo = Math.log(0.1), hi = Math.log(16000), X = function (v) { return x0 + (x1 - x0) * (Math.log(Math.max(0.1, v)) - lo) / (hi - lo); };
    g.textBaseline = "middle"; g.font = "500 13px " + F; g.fillStyle = th.muted; g.textAlign = "center"; g.fillText("$100", X(100), 10); if (w > 420) { g.fillText("$1", X(1), 10); } g.fillText(w > 420 ? "$10,000" : "$10k", X(10000), 10);
    g.strokeStyle = th.line; g.lineWidth = 1; [1, 10000].forEach(function (v) { g.beginPath(); g.moveTo(X(v), top - 4); g.lineTo(X(v), h); g.stroke(); }); g.strokeStyle = th.axis; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(100), top - 4); g.lineTo(X(100), h); g.stroke(); g.setLineDash([]);
    A.forEach(function (r, i) { var y = top + rh * (i + 0.5), off = OUT[cut].indexOf(r[0]) >= 0, v = val(r, keep), a = X(100), b = X(v); g.globalAlpha = off ? 0.22 : 1; g.textAlign = "right"; g.font = "500 14px " + F; g.fillStyle = th.ink; g.fillText(r[0], x0 - 10, y);
      g.fillStyle = v >= 100 ? th.accent : th.ink2; g.fillRect(Math.min(a, b), y - rh * 0.3, Math.max(2, Math.abs(b - a)), rh * 0.6); g.strokeStyle = th.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(X(100 * r[2]), y - rh * 0.42); g.lineTo(X(100 * r[2]), y + rh * 0.42); g.stroke();
      if (!off) { g.font = "600 13.5px " + F; g.fillStyle = th.ink; g.textAlign = "left"; var end = Math.max(a, b, X(100 * r[2])); g.fillText(usd(v), end + 7, y); } g.globalAlpha = 1; });
  }
  function show() {
    var R = rows(), v = R.map(function (r) { return val(r, keep); }), z = R.map(function (r) { return val(r, 0); }), t = sum(v), t0 = sum(z), m = mid(v), m0 = mid(z), p = Math.round(keep * 100);
    $(".aos-n").textContent = R.length + " companies, $" + (R.length * 100).toLocaleString("en-US") + " in all"; $(".aos-all").textContent = usd(t); $(".aos-mid").textContent = usd(m); $(".aos-r b").textContent = p + "%"; inp.value = p; inp.setAttribute("aria-valuetext", p + " percent kept");
    [].forEach.call(el.querySelectorAll("[data-c]"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.c === cut)); });
    var dt = t - t0, dm = Math.round(m) - Math.round(m0);
    $(".aos-say").textContent = p === 0 ? "Everything sold and moved into the index: " + usd(t0) + " in all, " + usd(m0) + " for the middle company." : "Against selling everything, " + (p === 100 ? "keeping it all" : "keeping " + p + "%") + (Math.abs(dt) < 0.02 * t0 ? " hardly changes the total" : dt > 0 ? " adds " + usd(dt) + " to the total" : " takes " + usd(-dt) + " from the total") + (Math.abs(dm) < 3 ? " and hardly touches the middle company." : dm < 0 ? " and costs the middle company " + usd(-dm) + "." : " and gives the middle company " + usd(dm) + " more."); paint();
  }
  inp.addEventListener("input", function () { keep = +inp.value / 100; show(); }); el.addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) { cut = +b.dataset.c; show(); } }); api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
