// Every pair of year-ends 1964 to 2025: bought at the end of one, sold at the end of another. Colour = Berkshire's return a year minus the index's.
// data: { b: [yearly % Berkshire], s: [yearly % S&P 500 with dividends], y0: 1964 }
TR.custom("warren-buffett-triangle", function (el, data, api) {
  var B = data.b, S = data.s, Y0 = data.y0, N = B.length, wb = [1], ws = [1], i, th = api.theme(), sel = { i: 34, h: 27 };
  for (i = 0; i < N; i++) { wb.push(wb[i] * (1 + B[i] / 100)); ws.push(ws[i] * (1 + S[i] / 100)); }
  function rate(w, a, h) { return (Math.pow(w[a + h] / w[a], 1 / h) - 1) * 100; }
  function lead(a, h) { return rate(wb, a, h) - rate(ws, a, h); }
  el.innerHTML = '<div class="wbt-read" aria-live="polite"></div><div class="wbt-pic"><canvas aria-hidden="true"></canvas></div><div class="wbt-key"><i></i><span>index ahead</span><b></b><span>Berkshire ahead, up to 20 points a year or more</span></div>' +
    '<div class="wbt-dials"><label><span>Bought at the end of <b class="wbt-y"></b></span><input class="wbt-i" type="range" min="0" max="' + (N - 1) + '" step="1"></label><label><span>Held for <b class="wbt-h"></b></span><input class="wbt-j" type="range" min="1" max="' + N + '" step="1"></label></div><div class="wbt-pre"></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".wbt-pic"), cv = $("canvas"), g = cv.getContext("2d"), geo;
  function mix(a, b, f) { return [0, 1, 2].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * f); }); }
  function rgb(s) { var m = /^#(..)(..)(..)$/.exec(s); return m ? [1, 2, 3].map(function (k) { return parseInt(m[k], 16); }) : [31, 95, 74]; }
  function colour(d) {
    var pg = th.dark ? [30, 30, 29] : [238, 238, 233], ac = rgb(th.accent), or = th.dark ? [214, 120, 70] : [196, 92, 40];
    var c = d < 0 ? mix(pg, or, 0.42 + 0.5 * Math.min(1, -d / 8)) : mix(pg, ac, 0.16 + 0.84 * Math.pow(Math.min(1, d / 20), 0.7));
    return "rgb(" + c.join(",") + ")";
  }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), L = w < 520 ? 34 : 46, b = 30, T = 8; if (!w) return;
    cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var cw = (w - L - 6) / N, ch = (h - b - T) / N, base = h - b, a, k; geo = { L: L, cw: cw, ch: ch, base: base };
    for (a = 0; a < N; a++) for (k = 1; k + a <= N; k++) { g.fillStyle = colour(lead(a, k)); g.fillRect(L + a * cw, base - k * ch, cw + 0.4, ch + 0.4); }
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink2; g.strokeStyle = th.ink; g.textBaseline = "middle"; g.textAlign = "right";
    [10, 20, 30, 40, 50, 60].forEach(function (q) { g.fillText(q === 60 && w >= 520 ? "60 yrs" : q, L - 6, base - q * ch + ch / 2); });
    g.globalAlpha = 0.6; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(L, base - 9 * ch); g.lineTo(L + (N - 9) * cw, base - 9 * ch); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.textAlign = "center"; g.fillStyle = th.ink2; (w < 520 ? [1970, 1985, 2000, 2015] : [1970, 1980, 1990, 2000, 2010, 2020]).forEach(function (q) { g.fillText(q, L + (q - Y0 + 0.5) * cw, base + 16); });
    var X = L + sel.i * cw, Y = base - sel.h * ch; // the chosen cell and its two guides
    g.strokeStyle = th.ink; g.globalAlpha = 0.55; g.beginPath(); g.moveTo(X + cw / 2, base); g.lineTo(X + cw / 2, Y + ch); g.moveTo(L, Y + ch / 2); g.lineTo(X, Y + ch / 2); g.stroke(); g.globalAlpha = 1;
    g.lineWidth = 2.5; g.strokeStyle = th.page; g.strokeRect(X - 4.5, Y - 4.5, cw + 9, ch + 9); g.lineWidth = 2; g.strokeStyle = th.ink; g.strokeRect(X - 3, Y - 3, cw + 6, ch + 6);
  }
  function usd(v) { v *= 10000; return v >= 1e6 ? "$" + (v / 1e6).toFixed(v >= 1e8 ? 0 : 1) + "m" : "$" + (Math.round(v / 100) * 100).toLocaleString("en-US"); }
  function pc(v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1) + "%"; }
  function say() {
    var a = sel.i, k = sel.h, d = lead(a, k), z = Math.abs(d).toFixed(1), unit = k > 1 ? " a year" : "";
    $(".wbt-read").innerHTML = '<p class="wbt-l">' + (z === "0.0" ? "Level with the index" : z + (z === "1.0" ? " point" : " points") + unit + (d > 0 ? " ahead" : " behind")) + '</p><p>Bought at the end of ' + (Y0 + a) + ", sold at the end of " + (Y0 + a + k) + ". Berkshire: <b>" + pc(rate(wb, a, k)) + "</b>" + unit + ", $10,000 became " + usd(wb[a + k] / wb[a]) + ". Index: <b>" + pc(rate(ws, a, k)) + "</b>, " + usd(ws[a + k] / ws[a]) + ".</p>";
    $(".wbt-y").textContent = Y0 + a; $(".wbt-h").textContent = k + (k === 1 ? " year" : " years"); $(".wbt-i").value = a; $(".wbt-j").value = k; $(".wbt-read").classList.toggle("neg", d < 0 && z !== "0.0");
    [].forEach.call(el.querySelectorAll(".wbt-pre button"), function (q) { q.setAttribute("aria-pressed", String(+q.dataset.i === a && +q.dataset.h === k)); });
  }
  function set(a, k) { a = Math.max(0, Math.min(N - 1, a)); sel = { i: a, h: Math.max(1, Math.min(N - a, k)) }; paint(); say(); }
  (data.presets || []).forEach(function (q) { var b = document.createElement("button"); b.className = "ibtn"; b.type = "button"; b.textContent = q[0]; b.dataset.i = q[1] - Y0; b.dataset.h = q[2]; b.onclick = function () { set(q[1] - Y0, q[2]); }; $(".wbt-pre").appendChild(b); });
  $(".wbt-i").oninput = function () { set(+this.value, sel.h); }; $(".wbt-j").oninput = function () { set(sel.i, +this.value); };
  function pick(x, y) { set(Math.floor((x - geo.L) / geo.cw), Math.ceil((geo.base - y) / geo.ch)); }
  api.drag(pic, { start: pick, move: pick, end: function (x, y, e, tap) { if (tap) pick(x, y); } });
  api.onTheme(function (t) { th = t; paint(); }); api.size(paint); say();
});
