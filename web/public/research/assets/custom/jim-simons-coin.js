// Flip an edge. Every trade wins or loses 1% of its size; the reader sets the win rate and the cost of a round trip, and adds trades.
// Blocks of trades are drawn from the normal approximation to the binomial (exact flips up to 200 at a time). Band: two standard deviations around zero.
TR.custom("jim-simons-coin", function (el, data, api) {
  var win = 50.75, cost = 0, path, n, wins, rnd = Math.random, th = api.theme();
  el.classList.add("jsc-mod");
  el.innerHTML = '<div class="jsc-read"><div><b></b><span>trades so far</span></div><div><b></b><span>of them right</span></div><div class="jsc-hot"><b></b><span>earned per $10,000 trade, after costs</span></div></div><div class="jsc-plot"></div><p class="jsc-say" aria-live="polite"></p>' +
    '<div class="jsc-btn"><button type="button" class="ibtn">1 trade</button><button type="button" class="ibtn">100</button><button type="button" class="ibtn main">10,000</button><button type="button" class="ibtn">1 million</button><button type="button" class="ibtn">Start again</button></div>' +
    '<label class="jsc-dial"><span>Right this often</span><b></b><input type="range" min="50" max="55" step="0.05" value="50.75"></label><label class="jsc-dial"><span>Cost of each trade, in and out</span><b></b><input type="range" min="0" max="0.03" step="0.001" value="0"></label>';
  var N = el.querySelectorAll(".jsc-read b"), box = el.querySelector(".jsc-plot"), say = el.querySelector(".jsc-say"), B = el.querySelectorAll(".ibtn"), I = el.querySelectorAll("input"), V = el.querySelectorAll(".jsc-dial b");
  var cv = document.createElement("canvas"), g = cv.getContext("2d"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
  function num(x) { return Math.round(x).toLocaleString("en-US"); }
  function gauss() { return Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); }
  function block(k) { var p = win / 100, w = 0, i; if (k <= 200) { for (i = 0; i < k; i++) if (rnd() < p) w++; } else w = Math.max(0, Math.min(k, Math.round(k * p + Math.sqrt(k * p * (1 - p)) * gauss()))); wins += w; n += k; path.push([n, (2 * wins - n) - n * cost]); } // in units of 1% of one trade
  function add(k) { var s = Math.min(k, 200), left = k; while (s--) { var b = Math.round(left / (s + 1)); block(b); left -= b; } if (path.length > 1600) path = path.filter(function (x, i) { return i % 2 === 0 || i === path.length - 1; }); show(); }
  function reset() { path = [[0, 0]]; n = 0; wins = 0; }
  function need() { var e = 2 * win / 100 - 1 - cost; return e > 1e-9 ? 4 / (e * e) : Infinity; }
  function show() {
    V[0].textContent = win.toFixed(2) + "%"; V[1].textContent = cost ? cost.toFixed(3) + "%" : "nothing";
    var y = path[path.length - 1][1], sd = 2 * Math.sqrt(n), q = need();
    N[0].textContent = num(n); N[1].textContent = n ? (100 * wins / n).toFixed(n < 1000 ? 1 : 2) + "%" : "–"; var d = n ? y / n * 100 : 0; N[2].textContent = n ? (d < 0 ? "−" : "") + "$" + Math.abs(d).toFixed(2) : "–";
    var t = q === Infinity ? "At this cost there is nothing left to find. More trades only make the loss more certain." : "This edge usually needs about " + num(q > 1e5 ? Math.round(q / 1e4) * 1e4 : q > 1e4 ? Math.round(q / 100) * 100 : Math.round(q / 10) * 10) + " trades to stand clear of luck. ";
    if (q !== Infinity) t += n && y > sd ? "Now it does: the line has left the grey band." : n && y < -sd ? "So far this looks like a losing method, and that is bad luck." : "So far a fair coin could have drawn this line.";
    say.textContent = t; draw();
  }
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var b = h - 26, t = 12, L = 2, rr = w - 2, X1 = Math.max(n, 100), hi = 2.4 * Math.sqrt(X1), lo = -hi, i; path.forEach(function (p) { hi = Math.max(hi, p[1] * 1.08); lo = Math.min(lo, p[1] * 1.08); });
    function X(v) { return L + (rr - L) * v / X1; } function Y(v) { return t + (b - t) * (hi - v) / (hi - lo); }
    g.beginPath(); for (i = 0; i <= 120; i++) g.lineTo(X(X1 * i / 120), Y(2 * Math.sqrt(X1 * i / 120))); for (i = 120; i >= 0; i--) g.lineTo(X(X1 * i / 120), Y(-2 * Math.sqrt(X1 * i / 120))); g.closePath(); g.globalAlpha = 0.13; g.fillStyle = th.ink2; g.fill(); g.globalAlpha = 1;
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(rr, Y(0)); g.stroke();
    g.beginPath(); path.forEach(function (p, k) { g[k ? "lineTo" : "moveTo"](X(p[0]), Y(p[1])); }); g.strokeStyle = th.accent; g.lineWidth = 2.6; g.lineJoin = "round"; g.stroke();
    var e = path[path.length - 1]; g.beginPath(); g.arc(Math.min(rr - 5, X(e[0])), Y(e[1]), 4.5, 0, 7); g.fillStyle = th.accent; g.fill();
    g.font = '500 14px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText("Grey: what luck alone does", L + 4, t + 6); g.fillText("0", L, h - 6); g.textAlign = "right"; g.fillText(num(X1) + " trades", rr, h - 6);
  }
  [1, 100, 10000, 1000000].forEach(function (k, i) { B[i].onclick = function () { add(k); }; }); B[4].onclick = function () { reset(); show(); };
  function dial() { win = +I[0].value; cost = +I[1].value; var k = n; reset(); if (k) add(k); else show(); } I[0].oninput = I[1].oninput = dial;
  api.onTheme(function (t) { th = t; draw(); }); new ResizeObserver(draw).observe(box);
  reset(); var seed = api.rng(50); rnd = seed; add(100); rnd = Math.random;
});
