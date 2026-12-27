// Buy SoftBank at any month-end since January 2000 and hold to 25 December 2026. Bars: the result divided by the same money in the S&P 500 with dividends, log scale. Numbers: hold.js
TR.custom("masayoshi-son-hold", function (el, data, api) {
  var D = /*HOLD*/{}, n = D.n, th = api.theme(), at = data.start || 1, usd = true, F = '"Segoe UI", system-ui, sans-serif', MO = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  el.innerHTML = '<div class="msh-read" aria-live="polite"><span></span><b></b><em></em></div><div class="msh-pic" role="slider" tabindex="0" aria-label="Month of purchase" aria-valuemin="0" aria-valuemax="' + (n - 1) + '"><canvas aria-hidden="true"></canvas></div><div class="msh-set"></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".msh-pic"), cv = $("canvas"), g = cv.getContext("2d"), set = $(".msh-set"), L = Math.log(9);
  function name(i) { return MO[i % 12] + " " + (2000 + Math.floor(i / 12)); }
  function mul() { return usd ? D.d : D.y; } function ref() { return usd ? D.s : D.sy; }
  function money(v) { v *= 1000; return "$" + (v >= 10000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10).toLocaleString("en-US"); }
  function yen(v) { v *= 100000; return "¥" + (v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 1 : 2) + "m" : (Math.round(v / 1000) * 1000).toLocaleString("en-US")); }
  function X(i, w) { return 8 + (w - 16) * (i + 0.5) / n; }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), i; if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var mid = 26 + (h - 54) * 0.5, half = (h - 54) * 0.5, a = mul(), b = ref(), bw = Math.max(1, (w - 16) / n * 0.78);
    g.font = "500 13px " + F; g.textBaseline = "alphabetic"; [[5, "5 times the index"], [0.2, "a fifth of it"]].forEach(function (q) { var y = mid - half * Math.log(q[0]) / L; g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(8, y); g.lineTo(w - 8, y); g.stroke(); g.fillStyle = th.muted; g.textAlign = "right"; g.fillText(q[1], w - 8, y - 5); });
    for (i = 0; i < n; i++) { var q = Math.max(-1, Math.min(1, Math.log(a[i] / b[i]) / L)), y = mid - half * q; g.fillStyle = q > 0 ? th.accent : th.orange; g.globalAlpha = i === at ? 1 : 0.62; g.fillRect(X(i, w) - bw / 2, Math.min(mid, y), bw, Math.max(1, Math.abs(y - mid))); }
    g.globalAlpha = 1; g.fillStyle = th.ink; g.fillRect(8, mid - 0.5, w - 16, 1); g.fillStyle = th.muted; for (i = 0; i <= 26; i += w < 560 ? 5 : 2) { g.textAlign = i ? "center" : "left"; g.fillText(2000 + i, i ? X(i * 12, w) : 8, h - 6); }
    var x = X(at, w); g.strokeStyle = th.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, 22); g.lineTo(x, h - 24); g.stroke(); g.fillStyle = th.page; g.beginPath(); g.arc(x, 14, 11, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(x, 14, 8.5, 0, 7); g.fill();
  }
  function show() {
    var a = mul()[at], b = ref()[at], W = (usd ? D.wd : D.wy)[at], l = (usd ? D.ld : D.ly)[at], f = usd ? money : yen;
    $(".msh-read span").textContent = (usd ? "$1,000" : "¥100,000") + " put into SoftBank at the end of " + name(at); $(".msh-read b").textContent = f(a);
    $(".msh-read em").innerHTML = "The S&amp;P 500 made it <strong>" + f(b) + "</strong>. " + (W < 0 ? "At its worst the buyer was down " + -W + "%" + (l > at + 1 ? ", and below the purchase price as late as " + name(l) + "." : ".") : "The buyer was never below the purchase price.");
    pic.setAttribute("aria-valuenow", at); pic.setAttribute("aria-valuetext", name(at) + ": " + f(a) + ", index " + f(b)); [].forEach.call(set.children, function (q) { q.setAttribute("aria-pressed", String(q.dataset.c ? (q.dataset.c === "u") === usd : +q.dataset.m === at)); }); paint();
  }
  data.pick.forEach(function (p) { var q = document.createElement("button"); q.type = "button"; q.className = "ibtn"; q.textContent = p[0]; q.dataset.m = p[1]; q.onclick = function () { at = p[1]; show(); }; set.appendChild(q); });
  [["Dollars", "u"], ["Yen", "y"]].forEach(function (p, i) { var q = document.createElement("button"); q.type = "button"; q.className = "ibtn" + (i ? "" : " msh-gap"); q.textContent = p[0]; q.dataset.c = p[1]; q.onclick = function () { usd = p[1] === "u"; show(); }; set.appendChild(q); });
  function to(x) { var w = pic.clientWidth; at = Math.max(0, Math.min(n - 1, Math.floor((x - 8) / (w - 16) * n))); show(); }
  api.drag(pic, { start: to, move: to, end: to });
  pic.addEventListener("keydown", function (e) { var k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 12, PageDown: -12 }[e.key]; if (!k) return; e.preventDefault(); at = Math.max(0, Math.min(n - 1, at + k)); show(); });
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
