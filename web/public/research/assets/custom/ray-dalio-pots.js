// 557 weeks, sorted by the index's result from worst to best; the same order for the swing rule and the day rule. 1 = the pot lost that week (research/edition2/ray-dalio/pots.js).
TR.custom("ray-dalio-pots", function (el, data, api) {
  var P = data.pots, N = P[0].lost.length, k = 10, th = api.theme();
  el.innerHTML = '<label class="rdp-dial"><span>The worst <b></b> of weeks for the index</span><input type="range" min="5" max="50" step="5" value="10"></label><div class="rdp-rows"></div><p class="rdp-say" aria-live="polite"></p><p class="rdp-key"><i class="rdp-a"></i>lost that week <i class="rdp-b"></i>gained</p>';
  var inp = el.querySelector("input"), R = P.map(function (p) { var d = document.createElement("div"); d.className = "rdp-row"; d.innerHTML = "<p><strong></strong><span></span></p><canvas aria-hidden=\"true\"></canvas>"; d.querySelector("strong").textContent = p.name; el.querySelector(".rdp-rows").appendChild(d); return { p: p, s: d.querySelector("span"), c: d.querySelector("canvas") }; });
  function share(p, a, b) { var n = 0; for (var i = a; i < b; i++) n += +p.lost[i]; return Math.round(100 * n / (b - a)); }
  function hex(h) { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function show() {
    var cut = Math.round(N * k / 100), W = Math.max(260, el.clientWidth), H = 58, A = hex(th.orange), B = hex(th.blue), r = Math.min(2, window.devicePixelRatio || 1);
    el.querySelector(".rdp-dial b").textContent = k + "%";
    R.forEach(function (q) {
      var a = share(q.p, 0, cut), b = share(q.p, cut, N); q.s.textContent = "lost in " + a + "% of these weeks, in " + b + "% of the others";
      var c = q.c, g = c.getContext("2d"), n = Math.floor(W / 3), i, j; c.width = W * r; c.height = H * r; c.style.height = H + "px"; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
      for (i = 0; i < n; i++) { var f = Math.floor(i * N / n), t = Math.max(f + 1, Math.floor((i + 1) * N / n)), s = 0; for (j = f; j < t; j++) s += +q.p.lost[j]; s /= t - f; g.fillStyle = "rgb(" + [0, 1, 2].map(function (z) { return Math.round(A[z] * s + B[z] * (1 - s)); }).join(",") + ")"; g.globalAlpha = f < cut ? 1 : 0.42; g.fillRect(i * W / n, 6, W / n - 0.7, H - 12); }
      g.globalAlpha = 1; g.fillStyle = th.ink; g.fillRect(W * cut / N - 1, 0, 2, H);
    });
    var s1 = share(P[1], 0, cut), d1 = share(P[2], 0, cut), d2 = share(P[2], cut, N);
    el.querySelector(".rdp-say").textContent = "When the index had its worst " + cut + " weeks, the swing rule lost with it in " + s1 + "%. The day rule lost in " + d1 + "%, against " + d2 + "% in all other weeks.";
  }
  inp.oninput = function () { k = +this.value; show(); }; api.onTheme(function (t) { th = t; show(); }); api.size(show); show();
});
