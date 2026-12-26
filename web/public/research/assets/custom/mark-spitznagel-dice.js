// The dice of "Safe Haven", as an illustration: a one costs half the stake, two to five pay 5%, a six pays 50%. The same 100 rolls are played in three ways by 401 players.
// Everything on every roll; 40% on the die and the rest kept; 91% on the die and 9% on a side bet that returns six times its cost on a one and nothing otherwise.
TR.custom("mark-spitznagel-dice", function (el, data, api) {
  var FACE = [-0.5, 0.05, 0.05, 0.05, 0.05, 0.5], N = 401, T = 100, WAY = [["Stake everything", 1, 0], ["Stake 40%, keep 60%", 0.4, 0], ["Stake 91%, insure with 9%", 0.91, 1]], SAY = data.say, way = 0, seed = 7, rolls, th = api.theme(), R, shown = 1, raf = 0;
  el.innerHTML = '<div class="msd-btn" role="group" aria-label="How to play"></div><p class="msd-cap">What each face does to the whole account</p><div class="msd-faces" aria-hidden="true"></div><div class="msd-read" aria-live="polite"></div><div class="msd-pic" aria-hidden="true"></div><div class="msd-go"><button type="button" class="ibtn">Roll another 100</button><p class="msd-say"></p></div>';
  var $ = function (s) { return el.querySelector(s); }, pic = $(".msd-pic"), cv = document.createElement("canvas"), g = cv.getContext("2d"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; pic.appendChild(cv);
  function mult(i, w) { var d = FACE[i], s = w[1]; return s * (1 + d) + (1 - s) * (w[2] ? (i ? 0 : 6) : 1); }
  WAY.forEach(function (w, k) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = w[0]; b.onclick = function () { way = k; calc(); go(); }; $(".msd-btn").appendChild(b); });
  function deal() { var r = api.rng(seed), i; rolls = new Uint8Array(N * T); for (i = 0; i < N * T; i++) rolls[i] = Math.floor(r() * 6); }
  function calc() {
    var w = WAY[way], lg = FACE.map(function (_, i) { return Math.log10(mult(i, w)); }), p, t, end = []; R = { path: new Float32Array(N * (T + 1)) };
    for (p = 0; p < N; p++) { var v = 2; R.path[p * (T + 1)] = v; for (t = 0; t < T; t++) { v += lg[rolls[p * T + t]]; R.path[p * (T + 1) + t + 1] = v; } end.push(v); }
    R.mid = []; for (t = 0; t <= T; t++) { var a = []; for (p = 0; p < N; p++) a.push(R.path[p * (T + 1) + t]); a.sort(function (x, y) { return x - y; }); R.mid.push(a[(N - 1) / 2]); }
    R.lost = end.filter(function (v) { return v < 2; }).length / N; R.mean = FACE.reduce(function (s, _, i) { return s + mult(i, w); }, 0) / 6 - 1;
    function usd(x) { return "$" + (x >= 10 ? api.fmt(Math.round(x), "") : x.toFixed(2)); }
    $(".msd-faces").innerHTML = FACE.map(function (_, i) { var c = (mult(i, w) - 1) * 100; return '<div class="' + (c < 0 ? "msd-bad" : "") + '"><span>' + "⚀⚁⚂⚃⚄⚅"[i] + "</span>" + (c < 0 ? "−" : "+") + (+Math.abs(c).toFixed(1)) + "%</div>"; }).join("");
    $(".msd-read").innerHTML = "<p><b>+" + (R.mean * 100).toFixed(1) + "%</b>is the average result of one roll</p><p class=\"msd-hot\"><b>" + usd(Math.pow(10, R.mid[T])) + "</b>is what $100 becomes for the middle player</p><p><b>" + Math.round(R.lost * 100) + "%</b>of 401 players end with less than they had</p>";
    $(".msd-say").textContent = SAY[way]; [].forEach.call($(".msd-btn").children, function (b, k) { b.setAttribute("aria-pressed", String(k === way)); });
  }
  function draw() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), p, t; if (!w) return; if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var l = 62, R0 = w - 8, tp = 10, b = h - 26, lo = -1, hi = 5, X = function (t) { return l + t / T * (R0 - l); }, Y = function (v) { return b - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (b - tp); }, last = Math.round(T * shown);
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; [[0, "$1"], [1, "$10"], [2, "$100"], [3, "$1,000"], [4, "$10,000"]].forEach(function (a) { g.strokeStyle = a[0] === 2 ? th.axis : th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(l, Y(a[0])); g.lineTo(R0, Y(a[0])); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText(a[1], l - 8, Y(a[0])); });
    g.textAlign = "center"; [0, 25, 50, 75, 100].forEach(function (t) { g.fillText(t ? t : "0", Math.min(X(t), R0 - 10), h - 9); });
    for (p = 0; p < 60; p++) { var e = R.path[p * (T + 1) + last]; g.strokeStyle = e < 2 ? th.orange : th.accent; g.globalAlpha = 0.26; g.lineWidth = 1; g.beginPath(); for (t = 0; t <= last; t++) { var y = Y(R.path[p * (T + 1) + t]); t ? g.lineTo(X(t), y) : g.moveTo(X(t), y); } g.stroke(); }
    g.globalAlpha = 1; [[th.surface, 7], [th.ink, 3]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = s[1]; g.lineJoin = "round"; g.beginPath(); for (t = 0; t <= last; t++) t ? g.lineTo(X(t), Y(R.mid[t])) : g.moveTo(X(t), Y(R.mid[t])); g.stroke(); });
    if (last === T) { var ym = Y(R.mid[T]), up = way !== 0; g.textAlign = "right"; g.font = '650 14px "Segoe UI", system-ui, sans-serif'; g.lineWidth = 5; g.strokeStyle = th.surface; g.fillStyle = th.ink; g.strokeText("the middle player", R0 - 4, ym + (up ? 20 : -16)); g.fillText("the middle player", R0 - 4, ym + (up ? 20 : -16)); }
  }
  function go() { if (api.still()) { shown = 1; draw(); return; } cancelAnimationFrame(raf); var t0 = 0; (function f(now) { if (!t0 && now) t0 = now; shown = now ? Math.min(1, (now - t0) / 1100) : 0; if (now) draw(); if (shown < 1) raf = requestAnimationFrame(f); })(); }
  $(".msd-go .ibtn").onclick = function () { seed++; deal(); calc(); go(); };
  api.onTheme(function (t) { th = t; draw(); }); deal(); calc(); api.size(draw); draw();
});
