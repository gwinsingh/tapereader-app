// machine: boxes in HTML, channels in SVG, dots on a canvas between the two. Places the boxes, routes the channels and finds a
// free spot for every label by trying a few sizes and keeping the first arrangement in which nothing touches.
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", N = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] }, uid = 0;
  function mk(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function hit(a, b, pad) { var w = Math.min(a.r, b.r) - Math.max(a.l, b.l) + pad, h = Math.min(a.b, b.b) - Math.max(a.t, b.t) + pad; return w > 0 && h > 0 ? w * h : 0; }
  function rect(cx, cy, w, h) { return { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2, cx: cx, cy: cy, w: w, h: h }; }
  function bez(p, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]]; }

  // a path of level and upright pieces with round corners, as a list of cubics
  function ortho(P, r) {
    var out = [], at = P[0]; function line(a, b) { out.push([a[0], a[1], a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3, b[0] + (a[0] - b[0]) / 3, b[1] + (a[1] - b[1]) / 3, b[0], b[1]]); }
    for (var i = 1; i < P.length; i++) {
      var p = P[i], q = P[i + 1]; if (!q) { line(at, p); break; }
      var d1 = Math.hypot(p[0] - at[0], p[1] - at[1]), d2 = Math.hypot(q[0] - p[0], q[1] - p[1]), c = Math.min(r, d1, d2 / 2); if (!d1) continue;
      var a = [p[0] - ((p[0] - at[0]) / d1) * c, p[1] - ((p[1] - at[1]) / d1) * c], b = [p[0] + ((q[0] - p[0]) / d2) * c, p[1] + ((q[1] - p[1]) / d2) * c];
      line(at, a); out.push([a[0], a[1], a[0] + (p[0] - a[0]) * 0.55, a[1] + (p[1] - a[1]) * 0.55, b[0] + (p[0] - b[0]) * 0.55, b[1] + (p[1] - b[1]) * 0.55, b[0], b[1]]); at = b;
    }
    return out;
  }

  TR.kind("machine", function (el, S, api) {
    var id = "mc" + ++uid, nodes = S.n, links = S.l, scenes = S.s, cur = -1, W = 0, H = 0, still = false, force = {};
    function thick(z) { return 5 + z * (W < 640 ? 3 : 4); }
    var idx = {}; nodes.forEach(function (n, i) { idx[n.id] = i; }); links.forEach(function (l) { l.i = idx[l.a]; l.j = idx[l.b]; l.lev = 0; l.zz = l.z; });

    // ---- the parts
    var tabs = mk("div", "mc-tabs"); tabs.setAttribute("role", "tablist");
    var btn = scenes.map(function (c, k) { var b = mk("button", "mc-tab", c.t); b.type = "button"; b.id = id + "t" + k; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", id + "p"); b.addEventListener("click", function () { go(k); }); tabs.appendChild(b); return b; });
    tabs.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], k = d ? (cur + d + scenes.length) % scenes.length : e.key === "Home" ? 0 : e.key === "End" ? scenes.length - 1 : -1; if (k < 0) return; e.preventDefault(); go(k); btn[k].focus(); });
    var panel = mk("div", "mc-panel"); panel.id = id + "p"; panel.setAttribute("role", "tabpanel");
    var saybox = mk("div", "mc-say"), says = scenes.map(function (c) { return saybox.appendChild(mk("p", "", c.say)); });
    var stage = mk("div", "mc-stage"), svg = document.createElementNS(NS, "svg"), cv = mk("canvas"), g = cv.getContext("2d"); svg.setAttribute("aria-hidden", "true"); cv.setAttribute("aria-hidden", "true");
    stage.appendChild(svg); stage.appendChild(cv);
    nodes.forEach(function (n) {
      n.el = mk("div", "mc-node", "<b>" + n.t + "</b>" + (n.s ? "<span>" + n.s + "</span>" : ""));
      if (scenes.some(function (c) { return c.v[n.id]; })) { var v = mk("div", "mc-val"); n.v = scenes.map(function (c) { return v.appendChild(mk("em", /^\s*(\u2212|-)\s?\$?\d/.test(c.v[n.id] || "") ? "neg" : "", c.v[n.id] || "")); }); n.el.appendChild(v); }
      stage.appendChild(n.el);
    });
    links.forEach(function (l) {
      l.p = document.createElementNS(NS, "path"); l.p.setAttribute("class", "mc-ch " + (l.c ? "tn-" + l.c : "")); l.q = document.createElementNS(NS, "path"); l.q.setAttribute("class", "mc-ar " + (l.c ? "tn-" + l.c : ""));
      svg.appendChild(l.p); svg.appendChild(l.q); if (l.t) stage.appendChild((l.el = mk("div", "mc-lab " + (l.c ? "tn-" + l.c : ""), l.t)));
      var r = api.rng(links.indexOf(l) * 977 + 11); l.dots = []; for (var k = 0; k < 190; k++) l.dots.push([r(), r() * 2 - 1, r()]);
    });
    var used = {}; links.forEach(function (l) { if (l.c) used[l.c] = 1; });
    var names = { "in": "money coming in", out: "money going out", risk: "loss or risk" }, key = mk("div", "mc-key", ["in", "out", "risk"].filter(function (c) { return used[c]; }).map(function (c) { return '<span class="tn-' + c + '"><i></i>' + names[c] + "</span>"; }).join(""));
    if (scenes.length > 1) el.appendChild(tabs);
    panel.appendChild(saybox); panel.appendChild(stage); if (key.innerHTML) panel.appendChild(key); el.appendChild(panel);

    // ---- where the boxes go
    function span(k) { var a = nodes.map(function (n) { return n[k]; }), lo = Math.min.apply(null, a), d = Math.max.apply(null, a) - lo; return function (v) { return d < 25 ? v : ((v - lo) / d) * 100; }; } // the drawing uses the whole width and height
    var fx = span("x"), fy = span("y");
    function wide(bw, h) { return nodes.map(function (n) { n.el.style.width = bw + "px"; return n; }).map(function (n, i, a) { if (!i) { a.m = Math.max.apply(null, nodes.map(function (q) { return (q.mh = q.el.offsetHeight); })); a.h = a.m; } return rect(bw / 2 + 2 + (fx(n.x) / 100) * (W - bw - 4), a.m / 2 + 4 + (fy(n.y) / 100) * (h - a.m - 8), bw, n.mh); }); }
    function rows() { // the wide picture turned on its side when it runs left to right; at most two boxes in a row
      var xs = nodes.map(function (n) { return n.x; }), ys = nodes.map(function (n) { return n.y; }), sp = function (a) { return Math.max.apply(null, a) - Math.min.apply(null, a); };
      var turn = sp(xs) >= sp(ys) * 0.8, list = nodes.map(function (n, i) { return { i: i, p: turn ? n.x : n.y, s: turn ? n.y : n.x }; }).sort(function (a, b) { return a.p - b.p || a.s - b.s; }), out = [];
      list.forEach(function (q) { var r = out[out.length - 1]; if (!r || q.p - r[0].p > 14) out.push([q]); else r.push(q); });
      var cut = []; out.forEach(function (r) { r.sort(function (a, b) { return a.s - b.s; }); cut.push(r); }); return cut;
    }
    // On a phone a link that skips a level, or that found no clear way, runs in a lane beside the boxes. Which side, which lane, how much room:
    function sides(R, at, pos) {
      R.forEach(function (r, k) { r.forEach(function (q, i) { at[q.i] = k; pos[q.i] = r.length > 2 ? k + (i / r.length) * 0.9 : k; q.k = i; }); });
      function outer(i, s) { var r = R[at[i]]; return r.length !== 2 || r[s < 0 ? 0 : 1].i === i; }
      var list = [], load = { "-1": 0, "1": 0 }, res = { l: 0, r: 0, list: list };
      links.forEach(function (l, n) {
        var a = at[l.i], b = at[l.j], d = Math.abs(a - b), stack = R[a].length > 2 || R[b].length > 2, own = stack && d === 1 && (R[a].length === 1 || R[b].length === 1);
        if (own || !(d > 1 || stack || force[n])) return;
        list.push({ n: n, l: l, lo: Math.min(pos[l.i], pos[l.j]), hi: Math.max(pos[l.i], pos[l.j]), cost: function (s) { return (outer(l.i, s) ? 0 : 1) + (outer(l.j, s) ? 0 : 1); } });
      });
      list.sort(function (a, b) { return a.hi - a.lo - (b.hi - b.lo) || a.n - b.n; });
      list.forEach(function (q) {
        var mate = list.filter(function (o) { return o.s && o.l.i === q.l.j && o.l.j === q.l.i; })[0], cl = q.cost(-1), cr = q.cost(1);
        q.s = mate ? mate.s : cl < cr ? -1 : cr < cl ? 1 : load["1"] && load["1"] < 40 ? 1 : load["-1"] && load["-1"] < 40 ? -1 : load["1"] <= load["-1"] ? 1 : -1; load[q.s] += thick(q.l.zm);
        q.lane = 0; while (list.some(function (o) { return o !== q && o.s === q.s && o.lane === q.lane && o.lo < q.hi && q.lo < o.hi; })) q.lane++;
        q.oi = outer(q.l.i, q.s); q.oj = outer(q.l.j, q.s);
      });
      [-1, 1].forEach(function (s) {
        var m = list.filter(function (q) { return q.s === s; }), run = 13; if (!m.length) return;
        for (var k = 0; k <= Math.max.apply(null, m.map(function (q) { return q.lane; })); k++) { var set = m.filter(function (q) { return q.lane === k; }), t = Math.max.apply(null, set.map(function (q) { return thick(q.l.zm); })); set.forEach(function (q) { q.off = run + t / 2; }); run += t + 7; }
        res[s < 0 ? "l" : "r"] = run - 4;
      });
      return res;
    }
    function detour(R, B, at, out, gap) {
      var port = {};
      out.list.forEach(function (q) { [[q.l.i, q.l.j, q.oi, "yi"], [q.l.j, q.l.i, q.oj, "yj"]].forEach(function (e) { if (e[2]) { var K = e[0] + "/" + q.s; (port[K] = port[K] || []).push({ q: q, f: e[3], b: B[e[0]], down: B[e[1]].cy > B[e[0]].cy }); } }); });
      // on one side of a box: what goes up leaves above what goes down, and no two lanes cross on the way out
      Object.keys(port).forEach(function (K) { var a = port[K].sort(function (x, y) { return x.down - y.down || (x.down ? y.q.off - x.q.off : x.q.off - y.q.off); }), step = Math.min(26, (a[0].b.h - 22) / a.length); a.forEach(function (p, i) { p.q[p.f] = p.b.cy + (i - (a.length - 1) / 2) * step; }); });
      out.list.forEach(function (q) {
        var A = B[q.l.i], C = B[q.l.j], s = q.s, x = s < 0 ? out.l - q.off : W - out.r + q.off, dir = at[q.l.j] >= at[q.l.i] ? 1 : -1;
        function leave(b, ok, y, d) { if (ok) return [[s < 0 ? b.l : b.r, y], [x, y]]; var px = b.cx + (s * b.w) / 4, r = R[at[b === A ? q.l.i : q.l.j]], e = Math[d > 0 ? "max" : "min"].apply(null, r.map(function (z) { return d > 0 ? B[z.i].b : B[z.i].t; })), gy = e + d * gap * 0.42; return [[px, d > 0 ? b.b : b.t], [px, gy], [x, gy]]; }
        var P = leave(A, q.oi, q.yi, dir).concat(leave(C, q.oj, q.yj, -dir).reverse());
        B.lane[q.n] = { p: ortho(P, 15), end: q.oj ? (s < 0 ? "l" : "r") : dir > 0 ? "t" : "b", side: s, edge: s < 0 ? out.l : W - out.r, x: x };
      });
    }
    function tall(gap) {
      var R = rows(), res = [], y = 4, at = {}, pos = {}, out = sides(R, at, pos), X0 = out.l, Z = W - out.l - out.r, two = Math.min(200, (Z - (Z < W ? 22 : 30)) / 2);
      function big(k) { return R[k] && R[k].length > 2; } function one(k) { return R[k] && R[k].length === 1; }
      // three or more boxes at one depth stand in a column; what feeds them runs down a lane on the left, what leaves them down one on the right
      R.forEach(function (r, k) {
        var a = 0, b = 0; if (big(k)) links.forEach(function (l) { var i = at[l.i], j = at[l.j], o = i === k ? j : j === k ? i : -1; if (o === k - 1 && one(o)) a += thick(l.zm) + 6; else if (o > k) b += thick(l.zm) + 4; });
        r.L = a ? Math.min(110, a + 26) : 0; r.R = b ? Math.min(92, b + 14) : 0;
        r.forEach(function (q) { nodes[q.i].el.style.width = (big(k) ? Z - r.L - r.R : r.length > 1 ? two : Math.min(230, Math.max(two, Z * (big(k + 1) || big(k - 1) ? 0.7 : 0.56)))) + "px"; });
      });
      R.forEach(function (r, z) {
        if (big(z)) { r.forEach(function (q) { var h = nodes[q.i].el.offsetHeight, w = nodes[q.i].el.offsetWidth; res[q.i] = rect(X0 + r.L + w / 2, y + h / 2, w, h); y += h + 16; }); y += gap - 16; return; }
        var hs = r.map(function (q) { return nodes[q.i].el.offsetHeight; }), m = Math.max.apply(null, hs);
        r.forEach(function (q, k) { var w = nodes[q.i].el.offsetWidth, s = r.length > 1 ? k * 100 : big(z + 1) ? 0 : big(z - 1) ? 100 : 50 + (q.s - 50) * 0.75; res[q.i] = rect(X0 + w / 2 + (s / 100) * (Z - w), y + m / 2, w, hs[k]); });
        y += m + gap;
      });
      res.H = y - gap + 6; res.lane = {}; detour(R, res, at, out, gap);
      R.forEach(function (r, k) {
        if (!big(k)) return;
        [[k - 1, -1], [k + 1, 1]].forEach(function (e) {
          if (!one(e[0])) return; var o = R[e[0]][0].i, L = links.map(function (l, n) { return { n: n, m: l.i === o ? l.j : l.j === o ? l.i : -1, out: l.i === o }; }).filter(function (q) { return q.m >= 0 && at[q.m] === k; });
          L.sort(function (a, b) { return (res[a.m].cy - res[b.m].cy) * -e[1] || a.n - b.n; }); // the nearest box takes the lane next to the column
          var need = L.reduce(function (s, q) { return s + thick(links[q.n].zm); }, 0), first = e[1] < 0 ? 24 : 12, air = Math.min(9, ((e[1] < 0 ? r.L : r.R) - first - need) / Math.max(1, L.length)), run = first;
          L.forEach(function (q, i) {
            var B = res[q.m], A = res[o], t = thick(links[q.n].zm), x = e[1] < 0 ? B.l - run - t / 2 : B.r + run + t / 2; run += t + air; var twin = L.filter(function (z) { return z.m === q.m; }), dy = (twin.indexOf(q) - (twin.length - 1) / 2) * 22, y0 = e[1] < 0 ? A.b : A.t, y1 = B.cy + dy, bx = e[1] < 0 ? B.l : B.r, c = 14;
            var a = [x, y0, x, y0 + (y1 - y0) / 3, x, y1 + e[1] * c + (y0 - y1) / 3, x, y1 + e[1] * c], b = [x, y1 + e[1] * c, x, y1 + e[1] * c * 0.4, x - e[1] * c * 0.4, y1, x - e[1] * c, y1], d = [x - e[1] * c, y1, x - e[1] * c, y1, bx, y1, bx, y1];
            var S0 = [a, b, d]; if (!q.out) S0 = S0.reverse().map(function (s) { return [s[6], s[7], s[4], s[5], s[2], s[3], s[0], s[1]]; });
            res.lane[q.n] = { p: S0, end: q.out ? (e[1] < 0 ? "l" : "r") : e[1] < 0 ? "b" : "t" };
          });
        });
      });
      return res;
    }

    // ---- where the channels go
    function curve(A, B, sa, sb, oa, ob, bend) {
      var a = N[sa], b = N[sb], x0 = A.cx + (a[0] * A.w) / 2 + (a[0] ? 0 : oa), y0 = A.cy + (a[1] * A.h) / 2 + (a[1] ? 0 : oa), x1 = B.cx + (b[0] * B.w) / 2 + (b[0] ? 0 : ob), y1 = B.cy + (b[1] * B.h) / 2 + (b[1] ? 0 : ob);
      var d = Math.hypot(x1 - x0, y1 - y0), k = Math.max(18, d * bend), k1 = k, k2 = k, flat = a[0] && b[0];
      // neighbours that bend together: move the steep middle part as well, so that they keep their distance
      if (flat || (a[1] && b[1])) { var g1 = flat ? y1 - y0 : x1 - x0, turn = -Math.sign(g1) * Math.min(1, Math.abs(g1) / 90) * 1.35; k1 = Math.max(14, k + oa * turn); k2 = Math.max(14, k - ob * turn); }
      return [x0, y0, x0 + a[0] * k1, y0 + a[1] * k1, x1 + b[0] * k2, y1 + b[1] * k2, x1, y1];
    }
    function sample(p, n) { var o = [], m; if (typeof p[0] !== "number") { m = p.map(function (s) { return Math.hypot(s[6] - s[0], s[7] - s[1]) + 4; }); var T = m.reduce(function (s, v) { return s + v; }, 0); for (var z = 0; z <= n; z++) { var u = (z / n) * T, k = 0; while (k < m.length - 1 && u >= m[k]) u -= m[k++]; o.push(bez(p[k], Math.min(1, u / m[k]))); } return o; } for (var i = 0; i <= n; i++) o.push(bez(p, i / n)); return o; }
    function route(B, h) {
      var order = links.slice().sort(function (a, b) { return Math.hypot(B[a.i].cx - B[a.j].cx, B[a.i].cy - B[a.j].cy) - Math.hypot(B[b.i].cx - B[b.j].cx, B[b.i].cy - B[b.j].cy); }), done = [], ports = {}, bad = 0, lane = B.lane || {};
      links.forEach(function (l, n) { l.lane = lane[n]; if (l.lane) { l.c0 = l.lane.p; l.pts = sample(l.c0, 40); done.push({ i: l.i, j: l.j, pts: sample(l.c0, 22) });; } });
      order = order.filter(function (l) { return !l.lane; });
      order.forEach(function (l) {
        var A = B[l.i], C = B[l.j], best = null, dx = C.cx - A.cx, dy = C.cy - A.cy, D = Math.hypot(dx, dy) || 1;
        "lrtb".split("").forEach(function (sa) { "lrtb".split("").forEach(function (sb) { [0.42, 0.75].forEach(function (bend) {
          var p = curve(A, C, sa, sb, 0, 0, bend), pts = sample(p, 22), s = 0, in0 = 0;
          for (var i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          if (l.el && s < (N[sa][0] && N[sb][0] ? l.lw : l.lh) + 12) s += 300; // no room for the name on it
          s += Math.max(0, -(N[sa][0] * dx + N[sa][1] * dy) / D) * 160 + Math.max(0, (N[sb][0] * dx + N[sb][1] * dy) / D) * 160 + (bend > 0.5 ? 12 : 0);
          pts.forEach(function (q, k) {
            if (q[0] < 8 || q[0] > W - 8 || q[1] < 6 || q[1] > h - 6) s += 90;
            B.forEach(function (b, m) { var pad = m === l.i || m === l.j ? -3 : 10; if ((m === l.i && k < 2) || (m === l.j && k > 20)) return; if (q[0] > b.l - pad && q[0] < b.r + pad && q[1] > b.t - pad && q[1] < b.b + pad) { s += 140; in0++; } });
            if (k > 2 && k < 20) done.forEach(function (o) { if (o.i === l.j && o.j === l.i && o.sa === sb && o.sb === sa) return; for (var z = 3; z < 20; z += 1) if (Math.abs(o.pts[z][0] - q[0]) < 11 && Math.abs(o.pts[z][1] - q[1]) < 11) { s += o.i === l.i || o.i === l.j ? 5 : 11; break; } });
          });
          if (done.some(function (o) { return o.i === l.j && o.j === l.i && o.sa === sb && o.sb === sa; })) s -= 44; // there and back side by side
          s += 26 * ((ports[l.i + sa] || 0) + (ports[l.j + sb] || 0));
          if (!best || s < best.s) best = { s: s, sa: sa, sb: sb, bend: bend, pts: pts, bad: in0 };
        }); }); });
        l.r = best; bad += best.bad; done.push({ i: l.i, j: l.j, sa: best.sa, sb: best.sb, pts: best.pts }); ports[l.i + best.sa] = (ports[l.i + best.sa] || 0) + 1; ports[l.j + best.sb] = (ports[l.j + best.sb] || 0) + 1;
      });
      // several channels on one side of a box: spread them, in the order of the boxes they come from
      var side = {};
      // two channels between the same boxes keep their order around a corner or a U-turn, so that they never cross
      order.forEach(function (l) { var n = links.indexOf(l), turn = l.r.sa === l.r.sb || /^(rt|tr|lb|bl)$/.test(l.r.sa + l.r.sb); [[l.i, l.r.sa, l.j, "oa"], [l.j, l.r.sb, l.i, "ob"]].forEach(function (e) { var K = e[0] + e[1], k = turn && e[0] > e[2] ? -n : n; (side[K] = side[K] || []).push({ l: l, f: e[3], along: N[e[1]][0] ? B[e[2]].cy : B[e[2]].cx, k: k, len: N[e[1]][0] ? B[e[0]].h : B[e[0]].w }); }); });
      Object.keys(side).forEach(function (K) { var a = side[K].sort(function (x, y) { return x.along - y.along || x.k - y.k; }), step = Math.min(38, (a[0].len - 20) / a.length); a.forEach(function (e, i) { e.l.r[e.f] = (i - (a.length - 1) / 2) * step; }); });
      order.forEach(function (l) { l.c0 = curve(B[l.i], B[l.j], l.r.sa, l.r.sb, l.r.oa, l.r.ob, l.r.bend); l.pts = sample(l.c0, 40); });
      return bad;
    }
    function labels(B, h) {
      var put = [], bad = 0; function far(l) { var a = l.pts[0], b = l.pts[40]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }
      links.filter(function (l) { return l.el; }).sort(function (a, b) { return far(a) - far(b); }).forEach(function (l) {
        var w = l.lw, k = l.lh, best = null, half = thick(l.zm) / 2 + 4;
        // beside a side lane the name stands in the gap between two rows, clear of every lane on that side; its arrow tells there from back
        if (l.lane && l.lane.side) { var ln = l.lane, ys = l.pts.filter(function (p) { return Math.abs(p[0] - ln.x) < 1; }).map(function (p) { return p[1]; }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), own = l.pts;
          for (var yy = y0; yy <= y1; yy += 4) { var rr = rect(ln.side < 0 ? ln.edge + 2 + w / 2 : ln.edge - 2 - w / 2, yy, w, k), sc = Math.abs(yy - (y0 + y1) / 2) * 0.02, cc = 0; B.forEach(function (b) { cc += hit(rr, b, 5); }); put.forEach(function (b) { cc += hit(rr, b, 4); }); links.forEach(function (m) { if (m === l) return; m.pts.forEach(function (z) { if (z[0] > rr.l - 5 && z[0] < rr.r + 5 && z[1] > rr.t - 4 && z[1] < rr.b + 4) sc += 6; }); }); sc += cc * 4; if (!best || sc < best.s) best = { s: sc, c: cc, r: rr }; }
        } else [20, 17, 23, 14, 26, 11, 29, 8, 32, 5, 35].forEach(function (i) {
          var p = l.pts[i], q = l.pts[i + 1], tx = q[0] - p[0], ty = q[1] - p[1], d = Math.hypot(tx, ty) || 1, nx = Math.abs(ty / d), ny = Math.abs(tx / d), away = nx * w / 2 + ny * k / 2 + half - (nx > 0.3 && ny > 0.3 ? 4 : 0), sx = -ty / d, sy = tx / d;
          [0, -1, 1].forEach(function (o) {
            var r = rect(p[0] + o * sx * away, p[1] + o * sy * away, w, k), s = Math.abs(i - 20) * 0.9 + (o ? 6 : 0), c = 0;
            B.forEach(function (b) { c += hit(r, b, 6); }); put.forEach(function (b) { c += hit(r, b, 5); }); if (r.l < 0 || r.r > W || r.t < 0 || r.b > h) c += 200;
            // a name that sits next to someone else's channel misleads
            links.forEach(function (m) { var own = m === l, cost = own && !o ? 1.3 : 7; m.pts.forEach(function (z) { var gx = Math.max(r.l - z[0], z[0] - r.r, 0), gy = Math.max(r.t - z[1], z[1] - r.b, 0); if (gx < 5 && gy < 4) s += cost; else if (!own && gx < 20 && gy < 15) s += 2.2; }); });
            s += c * 4; if (!best || s < best.s) best = { s: s, c: c, r: r };
          });
        });
        if (best.c) bad++; else if (best.s > 22) bad += Math.min(0.8, (best.s - 22) / 50); put.push(best.r); l.at = best.r;
      });
      return bad;
    }

    function layout(again) {
      W = stage.clientWidth; if (!W) return; if (!again) force = {}; var best = null, tries = [], thin = W < 640, k;
      links.forEach(function (l) { l.zm = Math.max.apply(null, [l.z].concat(scenes.map(function (c) { var o = c.on.filter(function (q) { return links[q[0]] === l; })[0]; return (o && o[1]) || 0; }))); if (l.el) l.el.removeAttribute("data-dir"); });
      if (thin) { var at = {}; sides(rows(), at, {}).list.forEach(function (q) { if (q.l.el) q.l.el.setAttribute("data-dir", at[q.l.j] >= at[q.l.i] ? "↓" : "↑"); }); }
      links.forEach(function (l) { var ar = l.el && l.el.hasAttribute("data-dir") ? 15 : 0; if (l.el) { l.el.style.maxWidth = (thin ? 118 : 128) + ar + "px"; l.el.style.width = ""; var R = document.createRange(); R.selectNodeContents(l.el); l.el.style.width = Math.ceil(R.getBoundingClientRect().width) + 14 + ar + "px"; l.lw = l.el.offsetWidth; l.lh = l.el.offsetHeight; } });
      if (thin) for (k = 46; k <= 130; k += 14) tries.push([1, k]);
      else [188, 168, 150, 134].forEach(function (bw) { for (k = 330; k <= 610; k += 56) tries.push([0, k, bw]); });
      if (!thin) tries.sort(function (a, b) { return a[1] - a[2] * 1.6 - (b[1] - b[2] * 1.6); });
      function run(t) {
        var B = t[0] ? tall(t[1]) : wide(t[2], t[1]), h = t[0] ? B.H : t[1], c = 0;
        for (var i = 0; i < B.length; i++) for (var j = i + 1; j < B.length; j++) if (hit(B[i], B[j], t[0] ? 0 : 26)) c += 6;
        if (c < (best ? best.c : 1e9)) { c += route(B, h) * 1.5; c += labels(B, h) * 2; }
        return { c: c, B: B, h: h, t: t };
      }
      for (k = 0; k < tries.length; k++) { var r = run(tries[k]); if (!best || r.c < best.c) best = r; if (!best.c) break; }
      if (thin && (again || 0) < 3) { var more = 0, lev = {}, B1 = run(best.t).B; route(B1, B1.H); sides(rows(), lev, {}); links.forEach(function (l, n) { if (!l.lane && l.r.bad > 1 && !force[n] && lev[l.i] !== lev[l.j]) more = force[n] = 1; }); if (more) return layout((again || 0) + 1); }
      var B = run(best.t).B; H = thin ? B.H : best.h; route(B, H); labels(B, H);
      if (!thin) H = Math.max.apply(null, B.map(function (b) { return b.b; }).concat(links.map(function (l) { return Math.max(l.at ? l.at.b : 0, Math.max.apply(null, l.pts.map(function (p) { return p[1]; })) + thick(l.zm) / 2); }))) + 6;
      stage.style.height = H + "px"; svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      nodes.forEach(function (n, i) { n.el.style.left = B[i].l + "px"; n.el.style.top = B[i].t + "px"; });
      links.forEach(function (l) {
        var p = l.c0, seg = l.lane ? p : [p]; l.tip = [seg[seg.length - 1][6], seg[seg.length - 1][7]]; l.p.setAttribute("d", "M" + seg[0][0] + " " + seg[0][1] + seg.map(function (s) { return "C" + s.slice(2).join(" "); }).join(""));
        if (l.el) { l.el.style.left = l.at.l + "px"; l.el.style.top = l.at.t + "px"; }
        // even steps along the curve, with the normal, for the dots
        var P = sample(p, 160), L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); l.len = L[160]; l.tab = []; var m = 0, n = Math.max(2, Math.round(l.len / 3));
        for (i = 0; i <= n; i++) { var want = (i / n) * l.len; while (m < 159 && L[m + 1] < want) m++; var f = (want - L[m]) / (L[m + 1] - L[m] || 1), dx = P[m + 1][0] - P[m][0], dy = P[m + 1][1] - P[m][1], d = Math.hypot(dx, dy) || 1; l.tab.push([P[m][0] + dx * f, P[m][1] + dy * f, -dy / d, dx / d]); }
      });
      var r2 = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * r2); cv.height = Math.round(H * r2); g.setTransform(r2, 0, 0, r2, 0, 0); arrows(); links.forEach(function (l) { if (l.on) l.p.style.strokeWidth = thick(l.zz); });
    }
    function arrows() { links.forEach(function (l) { if (!l.tab) return; var b = N[l.lane ? l.lane.end : l.r.sb], s = 5 + l.zz * 1.1, x = l.tip[0] + b[0] * 1.5, y = l.tip[1] + b[1] * 1.5; l.q.setAttribute("d", "M" + x + " " + y + "l" + (b[0] * s * 1.25 - b[1] * s) + " " + (b[1] * s * 1.25 + b[0] * s) + "l" + 2 * b[1] * s + " " + -2 * b[0] * s + "z"); }); }

    // ---- scenes
    function go(k) {
      if (k === cur) return; var first = cur < 0; cur = k; var c = scenes[k], live = {};
      btn.forEach(function (b, i) { b.setAttribute("aria-selected", i === k); b.tabIndex = i === k ? 0 : -1; }); panel.setAttribute("aria-labelledby", id + "t" + k);
      says.forEach(function (p, i) { p.classList.toggle("on", i === k); p.setAttribute("aria-hidden", i !== k); });
      links.forEach(function (l, i) { var o = c.on.filter(function (q) { return q[0] === i; })[0]; l.on = !!o; if (o) { l.zz = Math.min(5, o[1] || l.z); live[l.a] = live[l.b] = 1; } l.p.style.strokeWidth = o ? thick(l.zz) : ""; [l.p, l.q, l.el].forEach(function (e) { if (e) e.classList.toggle("on", !!o); }); });
      nodes.forEach(function (n) { var h = c.h.indexOf(n.id) >= 0; n.el.classList.toggle("hot", h); n.el.classList.toggle("idle", !h && !live[n.id] && !c.v[n.id]); if (n.v) n.v.forEach(function (e, i) { e.classList.toggle("on", i === k); e.setAttribute("aria-hidden", i !== k); }); });
      arrows(); if (!first) api.say(says[k].textContent); if (still) draw(api.t, 0);
    }
    var col = {}; function tint(t) { col = { "": t.accent, "in": t.green, out: t.blue, risk: t.neg }; if (still) draw(api.t, 0); } api.onTheme(tint);
    var phase = 0;
    function draw(t, dt) {
      if (!W) return; g.clearRect(0, 0, W, H); var sp = (scenes[cur] || {}).sp || 1; phase += dt * sp; var T = still ? t : phase;
      links.forEach(function (l) {
        l.lev = still ? (l.on ? 1 : 0) : l.lev + ((l.on ? 1 : 0) - l.lev) * Math.min(1, dt * 4); if (l.lev < 0.02 || !l.tab) return;
        var gap = [0, 22, 14, 9.5, 7, 5.2][Math.round(l.zz)], n = Math.min(190, Math.max(2, Math.round(l.len / gap))), wob = thick(l.zz) / 2 - 3.6, run = 44 / l.len; g.fillStyle = col[l.c];
        for (var i = 0; i < n; i++) {
          var d = l.dots[i], u = (i / n + d[0] * 0.55 / n + T * run) % 1, q = l.tab[Math.floor(u * (l.tab.length - 1))], o = d[1] * wob, r = 1.9 + d[2] * 1.1, x = q[0] + q[2] * o, y = q[1] + q[3] * o;
          g.globalAlpha = l.lev * (0.6 + 0.4 * d[2]); g.beginPath(); if (l.c === "risk") { r *= 1.35; g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); } else g.arc(x, y, r, 0, 6.3); g.fill();
        }
      }); g.globalAlpha = 1;
    }
    // tabs that nearly fit go on one row; when they need two, the rows are evened out and filled
    function lines() { var y = {}; btn.forEach(function (b) { (y[b.offsetTop] = y[b.offsetTop] || []).push(b); }); return Object.keys(y).map(function (k) { return y[k].length; }); }
    function trim() {
      tabs.className = "mc-tabs"; tabs.style.maxWidth = ""; var n = lines().length; if (n < 2) return;
      tabs.classList.add("tight"); var t = lines(); if (t.length < 2) return; if (t.length === n) tabs.classList.remove("tight");
      t = lines(); var w = tabs.offsetWidth, best = Math.max.apply(null, t) - Math.min.apply(null, t), at = 0;
      for (var x = w; x > w * 0.5 && best; x -= 6) { tabs.style.maxWidth = x + "px"; var q = lines(), d = Math.max.apply(null, q) - Math.min.apply(null, q); if (q.length > t.length) break; if (d < best) { best = d; at = x; } }
      tabs.style.maxWidth = ""; if (at) { tabs.style.maxWidth = at + "px"; var top = btn.map(function (b) { return b.offsetTop; }); tabs.style.maxWidth = ""; var brk = top.map(function (v, i) { return i && v !== top[i - 1]; }); [].slice.call(tabs.querySelectorAll("i")).forEach(function (i) { i.remove(); }); brk.forEach(function (v, i) { if (v) tabs.insertBefore(mk("i"), btn[i]); }); tabs.classList.add("cut"); }
      tabs.classList.add("fill");
    }
    var w0 = 0; function fit() { var w = stage.clientWidth; if (!w || Math.abs(w - w0) < 2) return; w0 = w; [].slice.call(tabs.querySelectorAll("i")).forEach(function (i) { i.remove(); }); trim(); layout(); if (still) draw(api.t, 0); }
    still = api.still(); tint(api.theme()); fit(); go(0); new ResizeObserver(fit).observe(stage);
    api.loop(draw); if (!still) requestAnimationFrame(function () { el.classList.add("live"); });
  });
})();
