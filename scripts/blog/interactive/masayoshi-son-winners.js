// SoftBank's net asset value as squares of one billion dollars; take a winner's gain away and see what is left. Numbers: research/edition2/masayoshi-son/winners.js
// data: when: [[label, total $bn, { key: gain }]], gains: [[key, button, note]]
TR.custom("masayoshi-son-winners", function (el, data, api) {
  var th = api.theme(), wi = 0, off = {}, cur = [], F = '"Segoe UI", system-ui, sans-serif';
  el.innerHTML = '<div class="msw-read" aria-live="polite"><span></span><b></b><em></em></div><div class="msw-pic"><canvas aria-hidden="true"></canvas></div><div class="msw-set" data-g></div><div class="msw-set" data-w></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".msw-pic"), cv = $("canvas"), g = cv.getContext("2d"), run = 0;
  function col(k) { return k === "arm" ? th.accent : k === "baba" ? th.orange : k === "oai" ? th.green : th.muted; }
  function cells() { var W = data.when[wi], out = [], rest = W[1]; data.gains.forEach(function (q) { rest -= W[2][q[0]]; }); var i; for (i = 0; i < Math.round(rest); i++) out.push("rest"); data.gains.slice().reverse().forEach(function (q) { for (i = 0; i < Math.round(W[2][q[0]]); i++) out.push(q[0]); }); return out; }
  function left() { var W = data.when[wi], v = W[1]; for (var k in off) if (off[k]) v -= W[2][k]; return v; }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), C = cells(), more = false; if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var max = 380, s = Math.sqrt(w * h / max), cols = Math.floor(w / s); while (Math.ceil(max / cols) * (w / cols) > h) cols++; s = w / cols; var gap = Math.max(1.5, s * 0.14);
    for (var i = 0; i < max; i++) { var on = i < C.length && !off[C[i]] ? 1 : 0; if (cur[i] == null) cur[i] = on; var d = on - cur[i]; if (Math.abs(d) > 0.02 && !api.still()) { cur[i] += d * 0.16; more = true; } else cur[i] = on; var x = (i % cols) * s, y = Math.floor(i / cols) * s, z = s - gap; if (i < C.length) { g.globalAlpha = 0.45; g.strokeStyle = col(C[i]); g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, z - 1, z - 1); g.globalAlpha = cur[i] * (C[i] === "rest" ? 0.55 : 0.9); g.fillStyle = col(C[i]); g.fillRect(x, y, z, z); } }
    g.globalAlpha = 1; run = more ? requestAnimationFrame(paint) : 0;
  }
  function show() {
    var W = data.when[wi], n = data.gains.filter(function (q) { return off[q[0]]; }), v = left(); $(".msw-read span").textContent = "What SoftBank owned, less its debts, " + W[3] + (n.length ? ", without " + n.map(function (q) { return q[1]; }).join(" and ") : ""); $(".msw-read b").textContent = "$" + Math.round(v) + "bn";
    $(".msw-read em").textContent = n.length ? Math.round(100 * v / W[1]) + "% of the total is left." : "Each square is one billion dollars. Take a winner away."; [].forEach.call(el.querySelectorAll("[data-g] button"), function (q) { q.setAttribute("aria-pressed", String(!!off[q.dataset.k])); q.lastChild.textContent = (off[q.dataset.k] ? " Put " : " Take ") + q.dataset.n + (off[q.dataset.k] ? " back" : " away"); }); [].forEach.call(el.querySelectorAll("[data-w] button"), function (q, i) { q.setAttribute("aria-pressed", String(i === wi)); }); if (run) cancelAnimationFrame(run); paint();
  }
  data.gains.forEach(function (q) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.dataset.k = q[0]; b.dataset.n = q[1]; b.innerHTML = '<i class="msw-dot msw-' + q[0] + '"></i>'; b.appendChild(document.createTextNode("")); b.onclick = function () { off[q[0]] = !off[q[0]]; show(); }; $("[data-g]").appendChild(b); });
  data.when.forEach(function (q, i) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = q[0]; b.onclick = function () { wi = i; show(); }; $("[data-w]").appendChild(b); });
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
