// 72,947 real breakouts under four ways of cutting a loss, as a histogram of results in R. A dial takes the best trades away.
// data.plans: [{ name, bins (per 1,000 trades; below -3, then quarters of R up to +6, then above), cut (average result without the best 0..10%), win, p1, over }]
TR.custom("steve-cohen-cuts", function (el, data, api) {
  var P = data.plans, sel = 1, q = 0, i, B = P[0].bins.length, SAY = data.say;
  el.innerHTML = '<div class="sco-btn" role="group" aria-label="What to do with a losing trade"></div><div class="sco-read" aria-live="polite"></div><div class="sco-pic" aria-hidden="true"><div class="sco-bars"></div><div class="sco-ax"></div></div>' +
    '<label class="sco-dial"><span>Take away the best <b></b> of the trades</span><input type="range" min="0" max="10" step="1" value="0"></label><p class="sco-say"></p>';
  var $ = function (s) { return el.querySelector(s); }, bars = $(".sco-bars"), btn = $(".sco-btn");
  P.forEach(function (p, k) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p.name; b.onclick = function () { sel = k; show(); }; btn.appendChild(b); });
  for (i = 0; i < B; i++) { var d = document.createElement("i"); d.innerHTML = "<s></s>"; bars.appendChild(d); }
  [[-3, "−3R"], [-1, "−1R"], [0, "0"], [2, "+2R"], [5, "+5R"]].forEach(function (a) { var s = document.createElement("span"); s.textContent = a[1]; s.style.left = (1 + (a[0] + 3) / 0.25) / B * 100 + "%"; $(".sco-ax").appendChild(s); });
  function num(v, dp) { return (v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v).toFixed(dp) + "R"; }
  function show() {
    var p = P[sel], TOPV = 120, left = q * 10, k; // the tallest bars are cut off at 120 per 1,000 and say so
    var take = p.bins.map(function () { return 0; }); for (k = B - 1; k >= 0 && left > 0; k--) { take[k] = Math.min(left, p.bins[k]); left -= take[k]; }
    [].forEach.call(bars.children, function (d, k) { var v = p.bins[k], h = Math.min(100, v / TOPV * 100), s = d.firstChild; d.className = (k < 13 ? "sco-lo" : "") + (v > TOPV ? " sco-tall" : ""); s.style.height = h + "%"; s.setAttribute("data-v", v > TOPV ? Math.round(v / 10) + "%" : ""); s.style.setProperty("--cut", v ? Math.round(take[k] / v * 100) + "%" : "0%"); });
    var a = p.cut[q];
    $(".sco-read").innerHTML = '<p class="sco-big' + (a < 0 ? " sco-lo" : "") + '">' + num(a, 2) + '<span> average result of a trade</span></p><p>Winners: <b>' + Math.round(p.win) + "%</b>. Lost more than planned: <b>" + p.over + "%</b>. One trade in a hundred lost at least <b>" + Math.abs(p.p1).toFixed(1) + "R</b>.</p>";
    $(".sco-dial b").textContent = q + "%"; $(".sco-say").textContent = q ? SAY[4] : SAY[sel];
    [].forEach.call(btn.children, function (b, k) { b.setAttribute("aria-pressed", String(k === sel)); });
  }
  $("input").oninput = function () { q = +this.value; show(); };
  show();
});
