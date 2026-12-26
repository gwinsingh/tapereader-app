// Win rate against payoff. The curve is break-even; costs move it. Traders are marked with the numbers they or their documents give.
// data: { who: [[name, kind, x, y, x2, y2, text]], start: [win, payoff] }  kind: "both" a dot, "win" only a win rate, "pay" only a payoff, "none"; x in %, y as a ratio; x2, y2 widen a mark into a band
TR.custom("trading-styles-primer-map", function (el, data, api) {
  var W = data.who, sel = data.sel || 0, me = data.start.slice(), cost = 0, th = api.theme(), LO = Math.log(0.03), HI = Math.log(12), geo;
  el.innerHTML = '<div class="tsm-pic"><canvas aria-hidden="true"></canvas></div><div class="tsm-say" aria-live="polite"></div><div class="tsm-who" role="group" aria-label="Traders">' + W.map(function (p, i) { return '<button type="button" class="ibtn" data-i="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><div class="tsm-sl"><label><span>Trades won <b data-o="w"></b></span><input type="range" min="5" max="99" step="1" data-k="0"></label><label><span>Average win against average loss <b data-o="p"></b></span><input type="range" min="0" max="100" step="0.5" data-k="1"></label></div>' +
    '<div class="tsm-cost" role="group" aria-label="Cost of a trade"><span>Cost of a trade</span>' + [0, 0.1, 0.5].map(function (c) { return '<button type="button" class="ibtn" data-c="' + c + '">' + (c ? c + "R" : "none") + "</button>"; }).join("") + '</div><p class="tsm-ev"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".tsm-pic"), cv = $("canvas"), g = cv.getContext("2d"), IN = el.querySelectorAll("input"); function toP(v) { return Math.exp(LO + (HI - LO) * v / 100); } function fromP(p) { return (Math.log(p) - LO) / (HI - LO) * 100; }
  function be(w) { return (1 - w + cost) / w; } function pt(p) { return p >= 10 ? p.toFixed(0) : p >= 1 ? p.toFixed(1) : p.toFixed(2); }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, q = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = Math.round(w * q); cv.height = Math.round(h * q); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
    var s = w < 520, L = s ? 38 : 48, R = 10, T = 12, B = 42, X = function (v) { return L + (w - L - R) * v / 100; }, Y = function (p) { return T + (h - T - B) * (1 - (Math.log(p) - LO) / (HI - LO)); }, i, v; geo = { L: L, R: R, T: T, B: B, w: w, h: h };
    g.save(); g.beginPath(); g.rect(L, T, w - L - R, h - T - B); g.clip(); g.fillStyle = th.accent; g.globalAlpha = 0.1; g.beginPath(); g.moveTo(X(100), Y(12)); for (v = 100; v >= 4; v -= 0.5) g.lineTo(X(v), Y(Math.max(0.03, Math.min(12, be(v / 100))))); g.lineTo(X(4), Y(12)); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = th.accent; g.lineWidth = 2; g.beginPath(); var on = false; for (v = 4; v <= 100; v += 0.5) { var b = be(v / 100); if (b > 13) continue; g[on ? "lineTo" : "moveTo"](X(v), Y(Math.max(0.02, b))); on = true; } g.stroke(); g.restore();
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.lineWidth = 1; [0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10].forEach(function (p) { g.strokeStyle = th.line; g.beginPath(); g.moveTo(L, Y(p)); g.lineTo(w - R, Y(p)); g.stroke(); g.fillStyle = th.muted; g.textAlign = "right"; g.fillText(p, L - 6, Y(p)); });
    g.textAlign = "center"; [0, 25, 50, 75, 100].forEach(function (v) { g.fillStyle = th.muted; g.fillText(v + "%", Math.max(L + 10, Math.min(w - R - 16, X(v))), h - B + 15); }); g.fillStyle = th.ink2; g.fillText("trades won", (L + w - R) / 2, h - 9);
    g.font = '600 14px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.accent; g.textAlign = "right"; g.fillText("makes money", w - R - 10, Y(6.5)); g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText("loses money", L + 12, Y(0.07));
    W.forEach(function (p, k) { mark(p, k === sel, X, Y, w, h); });
    var mx = X(me[0]), my = Y(me[1]); g.save(); g.translate(mx, my); g.rotate(Math.PI / 4); g.fillStyle = th.page; g.fillRect(-11, -11, 22, 22); g.fillStyle = th.blue; g.fillRect(-8, -8, 16, 16); g.restore(); g.font = '600 13px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.blue; g.textAlign = me[0] > 34 ? "right" : "left"; g.fillText("your method", mx + (me[0] > 34 ? -17 : 17), my);
  }
  function mark(p, on, X, Y, w, h) {
    var c = on ? th.ink : th.muted, a = on ? 1 : 0.55; if (p[1] === "none") return; g.globalAlpha = a; g.fillStyle = c; g.strokeStyle = c; g.lineWidth = on ? 3 : 1.5;
    if (p[1] === "both") { g.beginPath(); g.arc(X(p[2]), Y(p[3]), on ? 8 : 5, 0, 7); g.fill(); }
    else if (p[1] === "up") { g.beginPath(); g.moveTo(X(p[2]), Y(p[3])); g.lineTo(X(p[2]), Y(p[5])); g.stroke(); g.beginPath(); g.arc(X(p[2]), Y(p[3]), on ? 6 : 4, 0, 7); g.fill(); }
    else if (!on) { g.globalAlpha = 0; }
    else if (p[1] === "win") { if (p[4]) { g.globalAlpha = 0.18; g.fillRect(X(p[2]), geo.T, X(p[4]) - X(p[2]), geo.h - geo.T - geo.B); } else { g.setLineDash([6, 5]); g.beginPath(); g.moveTo(X(p[2]), geo.T); g.lineTo(X(p[2]), geo.h - geo.B); g.stroke(); g.setLineDash([]); } }
    else if (p[1] === "pay") { if (p[5]) { g.globalAlpha = 0.18; g.fillRect(geo.L, Y(p[5]), geo.w - geo.L - geo.R, Y(p[3]) - Y(p[5])); } else { g.setLineDash([6, 5]); g.beginPath(); g.moveTo(geo.L, Y(p[3])); g.lineTo(geo.w - geo.R, Y(p[3])); g.stroke(); g.setLineDash([]); } }
    g.globalAlpha = 1; if (on && (p[1] === "both" || p[1] === "up")) { g.font = '600 14px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink; var r = p[2] > 62; g.textAlign = r ? "right" : "left"; g.fillText(p[0], X(p[2]) + (r ? -13 : 13), Y(p[3]) - 13); }
  }
  function show() {
    var w = me[0] / 100, ev = w * me[1] - (1 - w) - cost; $('[data-o="w"]').textContent = me[0] + "%"; $('[data-o="p"]').textContent = pt(me[1]) + " to 1"; IN[0].value = me[0]; IN[1].value = fromP(me[1]);
    $(".tsm-say").innerHTML = "<b>" + W[sel][0] + "</b> " + W[sel][6]; [].forEach.call(el.querySelectorAll(".tsm-who button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === sel)); }); [].forEach.call(el.querySelectorAll(".tsm-cost button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.c === cost)); });
    var need = (1 + cost) / (1 + me[1]) * 100; $(".tsm-ev").innerHTML = "Your method: <b>" + (ev < -0.005 ? "−" : ev > 0.005 ? "+" : "") + Math.abs(ev).toFixed(2) + "R</b> a trade" + (cost ? " after costs" : "") + ". " + (need > 100 ? "At this payoff and cost no win rate is high enough." : "At this payoff it needs " + Math.ceil(need - 1e-9) + "% winners to break even."); paint();
  }
  [].forEach.call(el.querySelectorAll(".tsm-who button"), function (b) { b.onclick = function () { sel = +b.dataset.i; show(); }; }); [].forEach.call(el.querySelectorAll(".tsm-cost button"), function (b) { b.onclick = function () { cost = +b.dataset.c; show(); }; });
  IN[0].oninput = function () { me[0] = +IN[0].value; show(); }; IN[1].oninput = function () { me[1] = toP(+IN[1].value); show(); };
  function mv(x, y) { if (!geo) return; me[0] = Math.round(Math.max(5, Math.min(99, (x - geo.L) / (geo.w - geo.L - geo.R) * 100))); me[1] = Math.exp(LO + (HI - LO) * Math.max(0.01, Math.min(1, 1 - (y - geo.T) / (geo.h - geo.T - geo.B)))); show(); }
  api.drag(pic, { start: mv, move: mv, near: function (x, y) { if (!geo) return false; var mx = geo.L + (geo.w - geo.L - geo.R) * me[0] / 100, my = geo.T + (geo.h - geo.T - geo.B) * (1 - (Math.log(me[1]) - LO) / (HI - LO)); return Math.abs(x - mx) < 30 && Math.abs(y - my) < 30; } });
  api.onTheme(function (t) { th = t; paint(); }); api.size(paint); show();
});
