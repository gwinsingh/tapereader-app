// His example of October 2017 on real years: 97% in the S&P 500 with dividends, 3% spent each year on insurance. The insurance returns "back" times its cost in a year in which
// the index loses 15% or more and nothing in any other year. The line is the insured account divided by the plain index. data.r: yearly returns in % from data.from.
TR.custom("mark-spitznagel-ledger", function (el, data, api) {
  var Y0 = data.from, r = data.r, A = Y0, B = Y0 + r.length - 1, back = 10, th = api.theme(), PRE = data.presets, pre = 0, hover = null, lab = [];
  el.innerHTML = '<div class="msl-pre" role="group" aria-label="Which years"></div><label class="msl-dial"><span>In a crash year each $1 of insurance pays back <b></b></span><input type="range" min="0" max="30" step="0.5" value="10"></label><div class="msl-read" aria-live="polite"></div><div class="msl-pic" aria-hidden="true"></div>';
  var $ = function (s) { return el.querySelector(s); }, pic = $(".msl-pic"), cv = document.createElement("canvas"), g = cv.getContext("2d"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; pic.appendChild(cv);
  PRE.forEach(function (p, k) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { pre = k; A = p[1]; B = p[2]; show(); }; $(".msl-pre").appendChild(b); });
  function run(m) { var q = 0, i = 0, line = [0]; for (var y = A; y <= B; y++) { var x = 1 + r[y - Y0] / 100, hit = r[y - Y0] <= -15; q += Math.log((0.97 * x + (hit ? 0.03 * m : 0)) / x); i += Math.log(x); line.push(q); } var n = B - A + 1; return { q: q, line: line, ins: (Math.exp((q + i) / n) - 1) * 100, idx: (Math.exp(i / n) - 1) * 100 }; }
  function even() { var a = 0, b = 400; for (var i = 0; i < 60; i++) { var m = (a + b) / 2; run(m).q < 0 ? a = m : b = m; } return b; }
  function f1(v) { return v.toFixed(1) + "%"; }
  function show() {
    var o = run(back), e = even(), d = Math.exp(o.q) - 1, ahead = o.q >= 0; $(".msl-dial b").textContent = "$" + back;
    var n = 0; for (var y = A; y <= B; y++) if (r[y - Y0] <= -15) n++;
    $(".msl-read").innerHTML = '<p class="msl-big' + (ahead ? "" : " msl-lo") + '">' + (Math.abs(d) < 0.02 ? "About level with the plain index" : "The insured account ends " + Math.round(Math.abs(d) * 100) + "% " + (ahead ? "ahead" : "behind")) + "</p><p>It grows <b>" + f1(o.ins) + "</b> a year, the index <b>" + f1(o.idx) + "</b>. Crash years: <b>" + n + "</b> of " + (B - A + 1) + ". To draw level here, each $1 must pay back <b>$" + e.toFixed(1) + "</b>.</p>";
    [].forEach.call($(".msl-pre").children, function (b, k) { b.setAttribute("aria-pressed", String(k === pre)); }); draw();
  }
  function draw() {
    var w = pic.clientWidth, h = pic.clientHeight, z = Math.min(2, window.devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * z) || cv.height !== Math.round(h * z)) { cv.width = Math.round(w * z); cv.height = Math.round(h * z); } g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, w, h);
    var o = run(back).line, n = o.length - 1, l = 52, R = w - 10, tp = 34, b = h - 28, lo = Math.min(Math.log(0.5), Math.min.apply(null, o)) - 0.08, hi = Math.max(Math.log(1.6), Math.max.apply(null, o)) + 0.08, X = function (i) { return l + i / n * (R - l); }, Y = function (v) { return b - (v - lo) / (hi - lo) * (b - tp); }, F = 'px "Segoe UI", system-ui, sans-serif', i, small = w < 560;
    g.font = "500 13" + F; g.textBaseline = "middle"; var tk = [0.05, 0.1, 0.25, 0.5, 1, 2, 4, 8, 20], lastY = 1e9; tk.forEach(function (v) { var y = Y(Math.log(v)); if (y < tp - 4 || y > b + 2 || lastY - y < 20) return; lastY = y; g.strokeStyle = v === 1 ? th.ink2 : th.line; g.lineWidth = v === 1 ? 1.4 : 1; g.beginPath(); g.moveTo(l, y); g.lineTo(R, y); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText(v === 1 ? "level" : v + "×", l - 8, y); });
    // crash years: a band, and its year where there is room
    var lx = -99; for (i = 1; i <= n; i++) if (r[A + i - 1 - Y0] <= -15) { g.fillStyle = th.orange; g.globalAlpha = 0.22; g.fillRect(X(i - 1), tp - 6, Math.max(3, X(i) - X(i - 1)), b - tp + 6); g.globalAlpha = 1; var cx = (X(i - 1) + X(i)) / 2; if (cx - lx > 36) { g.fillStyle = th.orange; g.textAlign = "center"; g.font = "650 13" + F; g.fillText(A + i - 1, Math.max(l + 14, Math.min(R - 16, cx)), tp - 18); lx = cx; } }
    g.lineJoin = "round"; [[th.surface, 7], [th.accent, 3.2]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = s[1]; g.beginPath(); o.forEach(function (v, i) { i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v)); }); g.stroke(); });
    g.fillStyle = th.accent; g.beginPath(); g.arc(X(n), Y(o[n]), 5, 0, 7); g.fill();
    g.fillStyle = th.ink2; g.font = "500 13" + F; g.textAlign = "center"; var st = n > 60 ? (small ? 20 : 10) : n > 25 ? (small ? 10 : 5) : small ? 4 : 2; for (i = A; i <= B; i++) if (i % st === 0 && X(i - A + 1) < R - 8 && X(i - A + 1) > l + 8) g.fillText(i, X(i - A + 1), h - 11);
  }
  $("input").oninput = function () { back = +this.value; show(); };
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
