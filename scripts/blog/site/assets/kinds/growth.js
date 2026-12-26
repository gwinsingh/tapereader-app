// growth: every line is worth the same at the start handle, so moving it shows how much the answer depends on the year picked.
(function () {
  "use strict";
  var D = document, F = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function comma(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  TR.kind("growth", function (el, spec, api) {
    var y0 = spec.y0, y1 = spec.y1, n = y1 - y0 + 1, S = spec.series, A = spec.amount, lg = spec.log, a = spec.from, z = spec.to;
    var pic = el.querySelector(".gr-pic"), cv = pic.querySelector("canvas"), g = cv.getContext("2d"), rail = el.querySelector(".gr-rail"), bar = el.querySelector(".gr-bar"), miss = el.querySelector("[data-miss]"), gap = el.querySelector("[data-gap]"), cells = [].slice.call(el.querySelectorAll(".gr-nums > .gr-n:not(.gr-gap)"));
    var H = { from: el.querySelector('[data-h="from"]'), to: el.querySelector('[data-h="to"]') }, pres = [].slice.call(el.querySelectorAll("[data-preset]"));
    var w = 0, h = 0, L = 52, R = 12, T = 14, Bt = 12, th = api.theme(), small = false, raf = 0, last = 0, sayT = 0, shown = false, rev = 1, cur = null, goal = null, roll = null, warn = "";
    // each run of years without a gap is a piece of its own: [first point, last point, log of the money at each point]. Point i = end of year y0 - 1 + i
    var parts = S.map(function (r) { var o = [], p = null; r.values.forEach(function (x, i) { if (x == null) { p = null; return; } if (!p) { p = [i, i, [0]]; o.push(p); } p[1] = i + 1; p[2].push(p[2][p[2].length - 1] + Math.log(Math.max(1e-6, 1 + x / 100))); }); return o; });
    function piece(j, i) { return parts[j].filter(function (p) { return i >= p[0] && i < p[1]; })[0]; }
    function lev(p, i) { return p[2][i - p[0]]; }
    function money(v) { return v >= 1e12 ? "$" + (v / 1e12).toFixed(1) + "tn" : v >= 1e9 ? "$" + (v / 1e9).toFixed(v >= 1e10 ? 0 : 1) + "bn" : v >= 1e6 ? "$" + (v / 1e6).toFixed(v >= 1e8 ? 0 : v >= 1e7 ? 1 : 2) + "m" : "$" + comma(v); }
    function three(v) { if (v >= 1e6 || v < 1) return money(v); var e = Math.pow(10, Math.floor(Math.log10(v)) - 2); return "$" + comma(Math.round(v / e) * e); }
    function short(v) { return v >= 1e9 ? "$" + +(v / 1e9).toFixed(1) + "bn" : v >= 1e6 ? "$" + +(v / 1e6).toFixed(1) + "m" : v >= 1e4 ? "$" + +(v / 1e3).toFixed(0) + "k" : "$" + comma(v); }
    function X(i) { return L + i / n * (w - L - R); }
    function year(x) { return (x - L) / (w - L - R) * n; }

    function solve() { // what the chosen years mean: the scale, the end value of each line, the years without a figure
      var i0 = a - y0, i1 = z - y0 + 1, lo = 0, hi = 0, o = { i0: i0, i1: i1, num: [], gone: [] };
      S.forEach(function (r, j) {
        var p = piece(j, i0), i, m = [];
        if (p) for (i = i0; i <= Math.min(i1, p[1]); i++) { var v = lev(p, i) - lev(p, i0); lo = Math.min(lo, v); hi = Math.max(hi, v); }
        o.num.push(p && p[1] >= i1 ? lev(p, i1) - lev(p, i0) : null);
        for (i = i0; i < i1; i++) if (r.values[i] == null) m.push(y0 + i); if (m.length) o.gone.push([r.name, m]);
      });
      var s = Math.max(hi - lo, Math.log(2)); if (lg) { o.lo = lo - s * 0.09; o.hi = hi + s * 0.09; } else { o.lo = 0; o.hi = Math.exp(hi) * 1.08; }
      return o;
    }
    function common() { // the longest stretch inside the chosen years (or anywhere) for which every line has a figure
      function find(q, e) { var best = null, s = -1; for (var y = q; y <= e + 1; y++) { var ok = y <= e && S.every(function (r) { return r.values[y - y0] != null; }); if (ok && s < 0) s = y; if (!ok && s >= 0) { if (!best || y - 1 - s > best[1] - best[0]) best = [s, y - 1]; s = -1; } } return best; }
      return find(a, z) || find(y0, y1); }
    function list(m) { var o = [], s = m[0], p = s; for (var i = 1; i <= m.length; i++) { if (m[i] === p + 1) { p = m[i]; continue; } o.push(s === p ? String(s) : s + "–" + p); s = p = m[i]; } return o.length > 1 ? o.slice(0, -1).join(", ") + " and " + o[o.length - 1] : o[0]; }

    function Y(v) { return h - Bt - ((lg ? v : Math.exp(v)) - cur.lo) / (cur.hi - cur.lo) * (h - Bt - T); }
    function text(s, x, y, c, al, b, sz) { g.font = (b ? "650 " : "400 ") + (sz || 12.5) + "px " + F; g.textAlign = al || "left"; g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = th.surface; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); }
    function grid() {
      var top = A * (lg ? Math.exp(cur.hi) : cur.hi), bot = lg ? A * Math.exp(cur.lo) : 0, ticks = [], prev = 1e9, v;
      if (lg) { var dec = Math.log10(top / bot), e0 = Math.floor(Math.log10(bot)), sk = dec > 6.5 ? 2 : 1; for (var e = e0; e <= Math.log10(top); e++) { if (sk === 2 && Math.abs(e) % 2) continue; (dec > 3.4 ? [1] : dec > 1.8 ? [1, 3] : dec > 0.75 ? [1, 2, 5] : [1, 1.5, 2, 3, 4, 5, 6, 8]).forEach(function (k) { ticks.push(k * Math.pow(10, e)); }); } }
      else { var m = Math.pow(10, Math.floor(Math.log10(top / 4))), f = top / 4 / m, st = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * m; for (v = 0; v <= top; v += st) ticks.push(v); }
      ticks.forEach(function (v) { if (v > top || v < bot) return; var y = Y(Math.log(Math.max(v, 1e-9) / A)); if (prev - y < 24) return; prev = y; g.fillStyle = th.line; g.fillRect(L, Math.round(y), w - L - R, 1); g.font = "400 12px " + F; g.textAlign = "right"; g.fillStyle = th.muted; g.fillText(short(v), L - 9, y + 4); });
    }
    function draw() {
      g.clearRect(0, 0, w, h); var c = [th.blue, th.orange, th.green], x0 = X(cur.i0), x1 = X(cur.i1), P = S.map(function (_, j) { return piece(j, cur.i0); });
      g.fillStyle = th.dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)"; g.fillRect(x0, 0, x1 - x0, h); grid();
      for (var pass = 0; pass < 2; pass++) for (var j = S.length - 1; j >= 0; j--) {
        var p = P[j]; if (!p) continue; var b = lev(p, cur.i0);
        g.save(); g.beginPath(); if (pass) g.rect(x0 - 3, 0, (x1 - x0) * rev + 6, h); else { g.rect(L, 0, x0 - L, h); g.rect(x1, 0, w - x1, h); } g.clip();
        g.beginPath(); for (var i = p[0]; i <= p[1]; i++) { var y = clamp(Y(lev(p, i) - b), -4000, 4000); i === p[0] ? g.moveTo(X(i), y) : g.lineTo(X(i), y); }
        g.lineJoin = "round"; g.lineCap = "round"; if (pass) { g.lineWidth = 6; g.strokeStyle = th.surface; g.stroke(); } g.globalAlpha = pass ? 1 : 0.32; g.lineWidth = pass ? 3 : 1.6; g.strokeStyle = c[j]; g.stroke(); g.restore();
      }
      [x0, x1].forEach(function (x) { g.fillStyle = th.accent; g.fillRect(x - 0.75, 0, 1.5, h); });
      function spot(x, y, r, k) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = k; g.fill(); g.lineWidth = 2; g.strokeStyle = th.surface; g.stroke(); }
      if (rev >= 1) P.forEach(function (p, j) { if (!p) return; var i = Math.min(cur.i1, p[1]); spot(X(i), Y(lev(p, i) - lev(p, cur.i0)), 5.5, c[j]); });
      var yy = Y(0), right = x0 < w - (small ? 120 : 170); spot(x0, yy, 6, th.accent);
      text(money(A) + (small ? "" : " goes in"), x0 + (right ? 11 : -11), clamp(yy + 22, 20, h - 7), th.ink, right ? "left" : "right", 1, 13);
    }
    function frame(now) {
      raf = 0; if (!w || !goal) return; var dt = last ? Math.min(60, now - last) : 16; last = now; var k = api.still() ? 1 : 1 - Math.exp(-dt / 75), more = false;
      if (!cur) cur = { lo: goal.lo, hi: goal.hi };
      cur.i0 = goal.i0; cur.i1 = goal.i1; // the lines stay pinned to the handle; only the scale and the numbers glide
      ["lo", "hi"].forEach(function (q) { var d = goal[q] - cur[q]; if (Math.abs(d) > 0.002 * (goal.hi - goal.lo)) { cur[q] += d * k; more = more || k < 1; } else cur[q] = goal[q]; });
      if (!roll) roll = goal.num.slice(); goal.num.forEach(function (v, j) { if (v == null || roll[j] == null) roll[j] = v; else { var d = v - roll[j]; if (Math.abs(d) > 5e-4) { roll[j] += d * k; more = more || k < 1; } else roll[j] = v; } });
      if (rev < 1) { rev = Math.min(1, rev + dt / 1200); more = true; }
      numbers(); draw(); if (more) wake(); else last = 0;
    }
    function wake() { if (api.still()) frame(0); else if (!raf) raf = requestAnimationFrame(frame); }
    function rate(v) { return Math.exp(v / (z - a + 1)) - 1; }
    function pc(v, sign) { var s = Math.abs(v * 100).toFixed(1); return (+s ? (v < 0 ? "−" : sign ? "+" : "") : "") + s; }
    function set(e, s) { if (e.textContent !== s) e.textContent = s; }
    function numbers() {
      cells.forEach(function (c, j) { var v = roll[j]; c.classList.toggle("none", v == null); set(c.children[1], v == null ? "No full record" : three(A * Math.exp(v))); set(c.children[2], v == null ? "for these years" : pc(rate(v)) + "% a year"); });
      if (S.length < 2) { gap.style.display = "none"; return; }
      var p = roll[0], q = roll[1], no = p == null || q == null; gap.classList.toggle("none", no); set(gap.children[1], no ? "–" : pc(rate(p) - rate(q), 1) + " points a year");
      if (no) return set(gap.children[2], ""); var x = Math.exp(p - q), wins = 0, N = z - a + 1; for (var y = a; y <= z; y++) if (S[0].values[y - y0] > S[1].values[y - y0]) wins++;
      set(gap.children[2], (x >= 1.05 ? (x >= 10 ? comma(x) : x.toFixed(1)) + " times the money" : Math.round(x * 100) + "% of the money") + (N > 1 ? ", ahead in " + wins + " of " + N + " years" : ""));
    }
    function update() {
      goal = solve(); var xa = X(a - y0), xz = X(z - y0 + 1), near = Math.max(0, 46 - (xz - xa)) / 2;
      [["from", a, xa, -near, "start of "], ["to", z, xz, near, "end of "]].forEach(function (q) { var e = H[q[0]], s = e.lastChild; e.style.left = q[2] + "px"; e.setAttribute("aria-valuenow", q[1]); e.setAttribute("aria-valuetext", q[4] + q[1]); s.style.marginLeft = clamp(q[3], 18 - q[2], w - 20 - q[2]) + "px"; set(s, String(q[1])); });
      bar.style.left = xa + "px"; bar.style.width = xz - xa + "px"; rail.style.setProperty("--l", L + "px"); rail.style.setProperty("--r", R + "px");
      pres.forEach(function (b, i) { b.setAttribute("aria-pressed", spec.presets[i][1] === a && spec.presets[i][2] === z ? "true" : "false"); });
      var key = goal.gone.length ? a + "-" + z : "";
      if (key !== warn) { warn = key; miss.hidden = !key; miss.textContent = ""; if (key) { miss.appendChild(D.createTextNode(goal.gone.map(function (q) { return q[0] + " has no figure for " + list(q[1]) + "."; }).join(" ") + " ")); var c = common(); if (c) { var b = D.createElement("button"); b.type = "button"; b.textContent = (S.length > 1 ? "Compare " : "Show ") + c[0] + " to " + c[1]; b.addEventListener("click", function () { a = c[0]; z = c[1]; update(); H.from.focus({ preventScroll: true }); }); miss.appendChild(b); } } }
      clearTimeout(sayT); sayT = setTimeout(function () { var s = "From the start of " + a + " to the end of " + z + ": " + S.map(function (r, j) { return r.name + " " + (goal.num[j] == null ? "has no full record" : three(A * Math.exp(goal.num[j])) + ", " + pc(rate(goal.num[j])) + "% a year"); }).join("; "); if (pic.getAttribute("aria-label") !== s) { pic.setAttribute("aria-label", s); if (moved) api.say(s); } }, 600);
      if (shown) wake();
    }
    var moved = false;
    function move(k, y) { var q = k === "from" ? clamp(y, y0, z) : clamp(y, a, y1); if (q === (k === "from" ? a : z)) return; moved = true; if (k === "from") a = q; else z = q; update(); }
    // the picture itself takes the nearer handle; a mostly vertical swipe still scrolls the page
    function grab(t, which) {
      var k = null, off = 0, sx = 0, sy = 0, on = false;
      function at(e) { var i = Math.round(year(e.clientX - pic.getBoundingClientRect().left - off)); move(k, k === "from" ? y0 + i : y0 + i - 1); }
      function begin(e) { on = true; rev = 1; try { t.setPointerCapture(e.pointerId); } catch (_) {} H[k].classList.add("act"); }
      t.addEventListener("pointerdown", function (e) { if (e.button) return; var x = e.clientX - pic.getBoundingClientRect().left; k = which(x); sx = e.clientX; sy = e.clientY; off = t === cv ? 0 : x - (k === "from" ? X(a - y0) : X(z - y0 + 1)); if (t !== cv) { begin(e); H[k].focus({ preventScroll: true }); e.preventDefault(); } else if (e.pointerType === "mouse") { begin(e); at(e); } });
      t.addEventListener("pointermove", function (e) { if (!k) return; if (!on) { if (Math.abs(e.clientX - sx) < 7) return; begin(e); } at(e); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (v) { t.addEventListener(v, function () { if (k) H[k].classList.remove("act"); k = null; on = false; }); });
    }
    ["from", "to"].forEach(function (k) {
      H[k].addEventListener("keydown", function (v) { var s = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -5, PageUp: 5 }[v.key]; rev = 1; if (v.key === "Home") move(k, y0); else if (v.key === "End") move(k, y1); else if (s) move(k, (k === "from" ? a : z) + s); else return; v.preventDefault(); });
      grab(H[k], function () { return k; });
    });
    cv.style.touchAction = "pan-y"; grab(cv, function (x) { return Math.abs(x - X(a - y0)) <= Math.abs(x - X(z - y0 + 1)) ? "from" : "to"; });
    pres.forEach(function (b, i) { b.addEventListener("click", function () { a = spec.presets[i][1]; z = spec.presets[i][2]; rev = 1; moved = true; update(); }); });
    api.onTheme(function () { th = api.theme(); if (shown) wake(); });
    new ResizeObserver(function () { var q = pic.clientWidth, v = pic.clientHeight; if (q === w && v === h) return; w = q; h = v; small = w < 520; L = small ? 46 : 56; R = 23; var r = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); update(); }).observe(pic);
    if (api.still()) shown = true; else new IntersectionObserver(function (e, o) { if (!e[e.length - 1].isIntersecting) return; o.disconnect(); shown = true; rev = 0; wake(); }, { rootMargin: "0px 0px -12% 0px" }).observe(pic);
  });
})();
