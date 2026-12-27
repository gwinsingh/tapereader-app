// Loan to value of SoftBank Group, from its own figures of 30 September 2026 (trillions of yen). Two holdings fall, everything else and the exchange rate stand still.
// data: V holdings after secured loans, L net debt, arm (gross), oai, sec (secured loans and forwards), pay (payment of 1 October), pre [[label, arm fall, oai fall, payment, secured]]
TR.custom("masayoshi-son-ltv", function (el, data, api) {
  var th = api.theme(), a = 0, o = 0, pay = false, sec = false, F = '"Segoe UI", system-ui, sans-serif';
  el.innerHTML = '<div class="msl-read" aria-live="polite"><span></span><b></b><em></em></div><div class="msl-pic"><canvas aria-hidden="true"></canvas></div>' + ["arm|Arm falls by", "oai|OpenAI is marked down by"].map(function (q) { q = q.split("|"); return '<label class="msl-d"><span>' + q[1] + ' <b data-o="' + q[0] + '"></b></span><input data-i="' + q[0] + '" type="range" min="0" max="85" step="1" value="0"></label>'; }).join("") + '<div class="msl-set" data-p></div><div class="msl-set"><button type="button" class="ibtn" data-s="pay">Add the $10bn paid on 1 October</button><button type="button" class="ibtn" data-s="sec">Count the secured loans too</button></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".msl-pic"), cv = $("canvas"), g = cv.getContext("2d");
  function calc() { var e = pay ? data.pay : 0, s = sec ? data.sec : 0, V = data.V + e + s - data.arm * a / 100 - (data.oai + e) * o / 100, L = data.L + e + s; return { V: V, L: L, r: 100 * L / V }; }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), q = calc(); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var U = (w - 4) / 82, y1 = 6, bh = 36, y2 = 82; g.font = "500 13.5px " + F; g.textBaseline = "middle"; g.textAlign = "left";
    g.globalAlpha = 0.22; g.strokeStyle = th.ink; g.setLineDash([3, 3]); g.strokeRect(2, y1, (data.V + (pay ? data.pay : 0) + (sec ? data.sec : 0)) * U, bh); g.setLineDash([]); g.globalAlpha = 0.85; g.fillStyle = th.accent; g.fillRect(2, y1, q.V * U, bh); g.globalAlpha = 1; g.fillStyle = th.orange; g.fillRect(2, y1 + bh + 4, q.L * U, 16); g.fillStyle = th.ink2; g.fillText("Debt ¥" + q.L.toFixed(1) + "tn", 8 + q.L * U, y1 + bh + 13);
    var t = "Holdings ¥" + q.V.toFixed(1) + "tn", tw = g.measureText(t).width; if (tw + 16 < q.V * U) { g.fillStyle = th.page; g.fillText(t, 10, y1 + bh / 2 + 1); } else { g.fillStyle = th.ink2; g.fillText(t, q.V * U + 8, y1 + bh / 2 + 1); }
    var R = function (p) { return 2 + (w - 4) * Math.min(60, p) / 60; }; y2 = h - 44; g.fillStyle = th.line; g.fillRect(2, y2, w - 4, 14); g.fillStyle = q.r > 35 ? th.neg : q.r > 25 ? th.orange : th.accent; g.fillRect(2, y2, R(q.r) - 2, 14);
    [[25, "25%: its limit"], [35, w < 520 ? "35%" : "35%: emergencies"]].forEach(function (p) { g.fillStyle = th.ink; g.fillRect(R(p[0]) - 1, y2 - 6, 2, 26); g.textAlign = p[0] === 25 ? "right" : "left"; g.fillStyle = th.ink2; g.fillText(p[1], R(p[0]) + (p[0] === 25 ? 6 : -6), y2 + 32); });
  }
  function show() {
    var q = calc(); $(".msl-read span").textContent = sec ? "Debt as a share of holdings, secured loans counted" : "Debt as a share of holdings, the company's measure"; $(".msl-read b").textContent = q.r.toFixed(1) + "%"; $(".msl-read b").style.color = q.r > 35 ? "var(--neg)" : "";
    $(".msl-read em").textContent = a + o + (pay ? 1 : 0) + (sec ? 1 : 0) === 0 ? "As published for 30 September 2026." : q.r > 35 ? "Above the line it reserves for emergencies." : q.r > 25 ? "Above its ceiling for normal times." : "Within its own rule."; $('[data-o="arm"]').textContent = a + "%, to $" + Math.round(data.price * (1 - a / 100)); $('[data-o="oai"]').textContent = o + "%"; $('[data-i="arm"]').value = a; $('[data-i="oai"]').value = o; $('[data-s="pay"]').setAttribute("aria-pressed", String(pay)); $('[data-s="sec"]').setAttribute("aria-pressed", String(sec));
    [].forEach.call(el.querySelectorAll("[data-p] button"), function (b, i) { var p = data.pre[i]; b.setAttribute("aria-pressed", String(p[1] === a && p[2] === o && p[3] === pay)); }); paint();
  }
  data.pre.forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { a = p[1]; o = p[2]; pay = p[3]; show(); }; $("[data-p]").appendChild(b); });
  $('[data-i="arm"]').oninput = function () { a = +this.value; show(); }; $('[data-i="oai"]').oninput = function () { o = +this.value; show(); }; $('[data-s="pay"]').onclick = function () { pay = !pay; show(); }; $('[data-s="sec"]').onclick = function () { sec = !sec; show(); };
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
