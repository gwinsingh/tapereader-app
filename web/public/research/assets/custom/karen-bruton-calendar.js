// Every month since January 1990 as a square: did the S&P 500 reach a strike that lay so many standard deviations away, as the VIX priced them, before the option ran out?
// data.s["60|2"]: one character per month, put * 3 + call; 0 not reached, 1 reached, 2 ended beyond. From research/edition2/karen-bruton/2-touch.js.
TR.custom("karen-bruton-calendar", function (el, data, api) {
  var H = 60, S = "2", side = "p", pick = -1, MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], th = api.theme(), W = 0;
  function set(name, label, list) { return '<div class="kbc-set" role="group" aria-label="' + label + '"><span>' + label + "</span>" + list.map(function (o) { return '<button type="button" class="ibtn" data-g="' + name + '" data-v="' + o[0] + '">' + o[1] + "</button>"; }).join("") + "</div>"; }
  el.innerHTML = '<div class="kbc-top">' + set("S", "Distance", [["1", "1 step"], ["1.5", "1½"], ["2", "2 steps"]]) + set("H", "Days", [[30, "30"], [45, "45"], [60, "60"]]) + set("side", "Option", [["p", "Put, below"], ["c", "Call, above"]]) + '</div><p class="kbc-big" aria-live="polite"></p><div class="kbc-pic"></div><p class="kbc-key"><span><i class="kbc-a"></i>not reached</span> <span><i class="kbc-b"></i>reached on the way</span> <span><i class="kbc-c"></i>ended beyond</span></p><p class="kbc-say"></p>';
  var pic = el.querySelector(".kbc-pic"), c = document.createElement("canvas"), g = c.getContext("2d"); c.setAttribute("role", "img"); pic.appendChild(c);
  function val(i) { var v = +data.s[H + "|" + S][i]; return side === "p" ? Math.floor(v / 3) : v % 3; }
  function geo() { var y = Math.ceil(data.s["30|1"].length / 12), l = 30, cw = (W - l) / y; return { y: y, l: l, cw: cw, ch: Math.max(cw, W < 560 ? 15 : 19) }; }
  function draw() {
    if (!W) return; var q = geo(), h = q.ch * 12 + 26, r = Math.min(2, window.devicePixelRatio || 1), n = data.s[H + "|" + S].length, i, gap = W < 560 ? 1.4 : 3; c.width = W * r; c.height = h * r; c.style.width = W + "px"; c.style.height = h + "px"; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, h);
    g.font = '400 13px system-ui, "Segoe UI", sans-serif'; g.fillStyle = th.muted; g.textAlign = "left"; [[0, "Jan"], [6, "Jul"], [11, "Dec"]].forEach(function (m) { g.fillText(m[1], 0, m[0] * q.ch + q.ch * 0.72); }); g.textAlign = "center"; [1990, 2000, 2010, 2020].forEach(function (y) { g.fillText(y, Math.max(q.l + 14, q.l + (y - 1990 + 0.5) * q.cw), h - 6); });
    for (i = 0; i < n; i++) { var v = val(i), x = q.l + Math.floor(i / 12) * q.cw, y = (i % 12) * q.ch; g.fillStyle = v ? th.accent : th.line; g.globalAlpha = v === 1 ? 0.5 : 1; g.fillRect(x + gap / 2, y + gap / 2, q.cw - gap, q.ch - gap); if (v === 2) { g.globalAlpha = 1; g.fillStyle = th.ink; g.fillRect(x + gap / 2, y + gap / 2, q.cw - gap, q.ch - gap); } g.globalAlpha = 1; if (i === pick) { g.strokeStyle = th.ink; g.lineWidth = 2; g.strokeRect(x, y, q.cw, q.ch); } }
  }
  function show() {
    var d = data.s[H + "|" + S], n = d.length, a = 0, b = 0, yr = {}, i; for (i = 0; i < n; i++) { var v = val(i); if (v) { a++; yr[Math.floor(i / 12)] = 1; } if (v === 2) b++; } var free = 37 - Object.keys(yr).length;
    [].forEach.call(el.querySelectorAll("[data-g]"), function (q) { var k = q.getAttribute("data-g"), v = q.getAttribute("data-v"); q.setAttribute("aria-pressed", String(k === "H" ? +v === H : k === "S" ? v === S : v === side)); });
    el.querySelector(".kbc-big").innerHTML = "Reached: <b>" + a + "</b> of " + n + " (" + (a / n * 100).toFixed(1) + "%). Ended beyond: <b>" + b + "</b> (" + (b / n * 100).toFixed(1) + "%).";
    c.setAttribute("aria-label", "Calendar of " + n + " months. Strike reached in " + a + ", ended beyond in " + b + ".");
    var t; if (pick >= 0 && pick < n) { v = val(pick); t = "Sold on the first trading day of " + MN[pick % 12] + " " + (1990 + Math.floor(pick / 12)) + ": " + (v === 2 ? "the index ended beyond the strike." : v ? "the index reached the strike and came back." : "the strike was not reached."); }
    else t = a ? free + " of the 37 years had no such month. " + (side === "p" ? data.say.p : data.say.c) : data.say.none; el.querySelector(".kbc-say").textContent = t; draw();
  }
  [].forEach.call(el.querySelectorAll("[data-g]"), function (q) { q.onclick = function () { var k = q.getAttribute("data-g"), v = q.getAttribute("data-v"); if (k === "H") H = +v; else if (k === "S") S = v; else side = v; pick = -1; show(); }; });
  c.addEventListener("click", function (e) { var b = c.getBoundingClientRect(), q = geo(), x = Math.floor((e.clientX - b.left - q.l) / q.cw), y = Math.floor((e.clientY - b.top) / q.ch), i = x * 12 + y; if (x < 0 || y < 0 || y > 11 || i >= data.s[H + "|" + S].length) return; pick = pick === i ? -1 : i; show(); });
  api.onTheme(function (t) { th = t; draw(); }); api.size(function (w) { requestAnimationFrame(function () { W = pic.clientWidth || w; draw(); }); }); show();
});
