// replay: a trade lived bar by bar. One canvas for the chart, HTML for everything that is read or pressed.
// pos = index of the last finished bar; a fraction means that the next bar is forming. Nothing beyond pos is ever drawn,
// scaled for, or hinted at; the scale opens only as price needs the room.
TR.kind("replay", function (el, S, api) {
  "use strict";
  const N = S.x.length, B = S.beats, T = S.tr, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, k) => a + (b - a) * k;
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', DOWN = "#131722";
  const BY = { w9: "ma1", w10: "ma1", w20: "ma2", w21: "ma2", w50: "ma3", w150: "ma4", w200: "ma4" }, maOf = (k) => { const p = String(k).split(" "); return MA[p[0][0] === "m" && BY[p[1]] ? BY[p[1]] : p[0]] || MA.ma2; };
  const MA = { ma1: ["#111111", 1.2], ma2: ["#2962FF", 1.2], ma3: ["#6d6e76", 1.5], ma4: ["#4CAF50", 1.6], i9: ["#111111", 1.2], i20: ["#2962FF", 1.2], i50: ["#8a8b90", 1.8], i200: ["#8fa8f8", 1.8], vwap: ["#2962FF", 2.2] };
  const tr = S.log ? Math.log : (v) => v, inv = S.log ? Math.exp : (v) => v;
  const money = (v) => api.fmt(v, S.u, { dp: v >= 5000 ? 0 : S.dp, trim: false });
  const brk = {}; S.ses.forEach((q) => { brk[q[0]] = 1; });
  const close = (i) => (S.c ? S.c[i][3] : S.px[i]);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // ---------- the parts
  const root = mk("div", "rp-live"), stage = mk("div", "rp-stage"), side = mk("div", "rp-side");
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  stage.tabIndex = 0; stage.setAttribute("role", "group"); stage.setAttribute("aria-label", `${S.name}, replayed bar by bar. Right arrow: next. Left arrow: back.`);
  cv.setAttribute("aria-hidden", "true"); stage.appendChild(cv);
  const rail = mk("div", "rp-rail", B.map(() => "<i></i>").join("")); rail.setAttribute("aria-hidden", "true");
  const rbox = T ? mk("div", "rp-r", '<b></b><span></span>') : null;
  const says = mk("div", "rp-says");
  const btn = (cls, txt, label) => { const b = mk("button", cls, txt); b.type = "button"; if (label) b.setAttribute("aria-label", label); return b; };
  const bBack = btn("ibtn", "Back"), bNext = btn("ibtn main", "Next"), bPlay = btn("ibtn rp-play", "", "Play");
  const row = mk("div", "rp-ctl"); row.append(bBack, bPlay, bNext);
  const answers = {};
  const panes = B.map((b, k) => {
    const p = mk("div", "rp-say");
    if (b.after) p.appendChild(mk("p", "rp-you"));
    p.appendChild(mk("p", "rp-t", b.s));
    if (b.o) {
      const ask = mk("div", "rp-ask"); ask.appendChild(mk("p", "rp-q", b.q));
      const o = mk("div", "rp-opts");
      b.o.forEach((t, j) => { const x = btn("ibtn rp-opt", t); x.addEventListener("click", () => { answers[k] = j; if (resume) playing = true; resume = false; o.querySelectorAll("button").forEach((y, i) => y.setAttribute("aria-pressed", i === j)); go(k + 1); stage.focus({ preventScroll: true }); }); o.appendChild(x); });
      ask.appendChild(o); p.appendChild(ask);
    }
    says.appendChild(p); return p;
  });
  side.append(rail); if (rbox) side.append(rbox); side.append(says, row);
  root.append(stage, side); el.appendChild(root);
  const badges = S.mk.map((m) => { const b = mk("b", "tb rp-b " + m.t, m.l); b.setAttribute("data-tip", m.tip); b.tabIndex = -1; stage.appendChild(b); return b; });

  // ---------- where the picture stands after each beat: how many bars fit, so that the empty part never runs out
  let W = 0, H = 0, L = {}, views = [];
  function plan() {
    const cap = Math.max(60, L.w / 3.5); let v1 = Math.max(24, (S.start + 1) / 0.68);
    views = B.map((b) => { const e = b.end != null ? b.end : b.i; if (b.end != null) return [0, N]; if (e + 1 > v1 * 0.9) v1 = (e + 1) / 0.72; return [Math.max(0, v1 - cap), v1]; });
  }
  let bi = 0, pos = 0, view = [0, N], run = null, rng = null, raf = 0, last = 0, playing = false, resume = false, wait = 0, vis = false, hover = null, spoken = -1, fade = {}, vtop = 0, ctop = null;
  const endOf = (k) => (B[k].end != null ? B[k].end : B[k].i);

  // the forming bar: open, the nearer end of the day's range, the other end, close
  function bar(i, f) {
    if (!S.c) { const a = i ? S.px[i - 1] : S.px[i], v = lerp(a, S.px[i], f); return { o: v, h: v, l: v, c: v }; }
    const q = S.c[i], up = q[3] >= q[0]; if (f >= 1) return { o: q[0], h: q[1], l: q[2], c: q[3] };
    const path = up ? [q[0], q[2], q[1], q[3]] : [q[0], q[1], q[2], q[3]]; let len = 0; const seg = [1, 2, 3].map((k) => { const d = Math.abs(path[k] - path[k - 1]) + 1e-9; len += d; return d; });
    let d = f * len, k = 0; while (k < 2 && d > seg[k]) d -= seg[k++];
    const c = lerp(path[k], path[k + 1], Math.min(1, d / seg[k])), seen = path.slice(0, k + 1).concat(c);
    return { o: q[0], h: Math.max.apply(null, seen), l: Math.min.apply(null, seen), c };
  }
  const base = () => Math.floor(pos + 1e-6), frac = () => Math.max(0, pos - base());
  const live = () => { const i = base(), f = frac(); return f > 0.001 && i + 1 < N ? { i: i + 1, f, b: bar(i + 1, f) } : { i, f: 1, b: bar(i, 1) }; };
  const seenMark = (m) => pos >= m.i - 1e-6 && (m.b == null || m.b <= bi);
  const inTrade = () => T && pos >= T.i - 1e-6 && (T.b == null || T.b <= bi), closed = () => T && T.x != null && pos >= T.x - 1e-6 && T.xb <= bi;
  // running extremes of price and of the averages, bar by bar
  const ext = []; (function () { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (let i = 0; i < N; i++) { const q = bar(i, 1); a = Math.min(a, q.l); b = Math.max(b, q.h); S.ln.forEach((l) => { const x = l.v[i]; if (x != null) { c = Math.min(c, x); d = Math.max(d, x); } }); ext.push([a, b, c, d]); } })();
  function target() {
    const q = live(), e = ext[base()]; let lo = Math.min(e[0], q.b.l), hi = Math.max(e[1], q.b.h);
    const room = tr(hi) - tr(lo) || Math.abs(tr(hi)) * 0.02 || 1, reach = (v, k) => { if (tr(v) < tr(lo) && tr(lo) - tr(v) <= room * k) lo = v; else if (tr(v) > tr(hi) && tr(v) - tr(hi) <= room * k) hi = v; };
    S.lv.forEach((l) => { if (pos >= l[2]) reach(l[0], l[4] ? 1.2 : 0.6); });
    if (inTrade()) { reach(T.e, 9); reach(T.s, 9); if (T.t != null) reach(T.t, 1.2); }
    let a = tr(lo), b = tr(hi); const w = b - a; if (e[2] < Infinity) { const la = tr(Math.max(e[2], 1e-9)), lb = tr(e[3]); a = Math.max(Math.min(a, la), a - w * 0.25); b = Math.min(Math.max(b, lb), b + w * 0.25); }
    const p = (b - a) * 0.09 || 1; return [a - p, b + p];
  }
  function volMax() { const q = live(); let v = 0; for (let i = Math.max(0, Math.round(view[0])); i <= q.i; i++) v = Math.max(v, S.v ? S.v[i] * (i === q.i ? q.f : 1) : 0); return v || 1; }
  // ---------- layout
  function layout() {
    const narrow = el.clientWidth < 720; root.classList.toggle("nar", narrow); W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
    const r = Math.min(2.5, window.devicePixelRatio || 1); cv.width = Math.round(W * r); cv.height = Math.round(H * r); g.setTransform(r, 0, 0, r, 0, 0);
    const big = close(0) >= 5000, ax = narrow ? (big ? 64 : 50) : big ? 76 : 62, vh = S.v ? (narrow ? 44 : 70) : 0, ch = S.cmp ? (narrow ? 44 : 70) : 0, foot = 24, top = narrow ? 44 : 46;
    L = { n: narrow, x: 10, w: W - ax - 10, ax, y: top, h: H - top - foot - (vh ? vh + 8 : 0) - (ch ? ch + 8 : 0), cy: H - foot - (vh ? vh + 8 : 0) - ch, ch, vy: H - foot - vh, vh, by: H - foot };
    plan(); if (!run) view = views[bi].slice(); rng = target(); vtop = volMax(); draw();
  }
  const X = (i) => L.x + ((i + 0.5 - view[0]) / (view[1] - view[0])) * L.w;
  const Y = (v) => L.y + L.h - ((tr(v) - rng[0]) / (rng[1] - rng[0])) * L.h;
  function steps(lo, hi, want) { const raw = (hi - lo) / want, m = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / m, s = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * m, out = []; for (let t = Math.ceil(lo / s) * s; t <= hi; t += s) out.push(+t.toFixed(8)); return out; }
  const key = (name, on, dt) => { const a = fade[name] || 0, b = on ? 1 : 0; return (fade[name] = dt < 0 ? b : Math.abs(b - a) < 0.01 ? b : a + (b - a) * (1 - Math.exp(-dt / 0.12))); };

  // ---------- the picture
  let paper = "#ffffff", grid = "#efeeea", note = "#2a78d6";
  function colours() { const t = api.theme(); paper = t.dark ? "#f1f0ec" : "#ffffff"; grid = t.dark ? "#dfded8" : "#efeeea"; note = t.accent; }
  function text(s, x, y, o) {
    o = o || {}; g.font = `${o.w || 400} ${o.s || 11}px ${FONT}`; g.textAlign = o.a || "left"; g.textBaseline = o.b || "alphabetic";
    if (o.halo !== 0) { g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = paper; g.strokeText(s, x, y); } g.fillStyle = o.c || "#4a4944"; g.fillText(s, x, y); return g.measureText(s).width;
  }
  function tag(v, bg, fg, y) { const s = money(v), h = 18; g.font = `600 11px ${FONT}`; y = clamp(y == null ? Y(v) : y, L.y + h / 2, L.y + L.h - h / 2); g.fillStyle = bg; g.beginPath(); g.rect(W - L.ax + 3, y - h / 2, L.ax - 6, h); g.fill(); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, W - L.ax / 2, y + 0.5); return y; }
  function draw(dt) {
    dt = dt == null ? -1 : dt; if (!W || !rng) return;
    const q = live(), bw = L.w / (view[1] - view[0]), body = Math.max(1, Math.min(bw * 0.66, 17)), i0 = Math.max(0, Math.floor(view[0]) - 1), right = L.x + L.w, xe = X(q.i);
    const snap = (v) => Math.round(v) + 0.5, active = inTrade(), done = closed();
    g.clearRect(0, 0, W, H); g.fillStyle = paper; g.fillRect(0, 0, W, H);
    // grid and price axis
    g.lineWidth = 1; g.strokeStyle = grid; g.beginPath(); const yt = steps(inv(rng[0]), inv(rng[1]), L.n ? 4 : 6); yt.forEach((v) => { const y = snap(Y(v)); g.moveTo(0, y); g.lineTo(right, y); }); g.stroke();
    const inside = (v) => v != null && tr(v) >= rng[0] && tr(v) <= rng[1], tags = (active && !done ? [T.e, T.s, T.t].filter(inside) : []).concat(q.b.c).map(Y);
    yt.forEach((v) => { const y = Y(v); if (y > L.y + 6 && y < L.y + L.h - 4 && !tags.some((t) => Math.abs(t - y) < 15)) text(api.fmt(v, S.u, { dp: v % 1 ? S.dp : 0, trim: false }), W - L.ax / 2, y, { a: "center", b: "middle", c: "#6b6a64", halo: 0 }); });
    // dates, only as far as the replay has come
    S.ses.forEach((s) => { if (s[0] > pos || X(s[0] - 0.5) < L.x - 1) return; const x = snap(X(s[0] - 0.5)); if (s[0]) { g.lineWidth = 1; g.strokeStyle = "#c9c8c1"; g.beginPath(); g.moveTo(x, L.y); g.lineTo(x, L.by); g.stroke(); } text(s[1], Math.max(x, L.x) + 5, L.y + L.h - 7, { w: 600, c: "#4a4944" }); });
    let lx = -99; S.ticks.forEach((t) => { const x = X(t[0]); if (t[0] > pos || x < L.x + 8 || x > right - 4 || x - lx < 46) return; lx = x; g.fillStyle = "#c9c8c1"; g.fillRect(Math.round(x), L.by, 1, 4); text(t[1], x, H - 7, { a: "center", c: "#6b6a64", halo: 0 }); });
    g.lineWidth = 1; g.strokeStyle = "#dcdbd4"; g.beginPath(); g.moveTo(snap(right + 4), 0); g.lineTo(snap(right + 4), H); g.moveTo(0, snap(L.by)); g.lineTo(right + 4, snap(L.by)); g.stroke();
    // volume and relative strength
    if (S.v) { const m = vtop || 1; for (let i = i0; i <= q.i; i++) { const v = S.v[i] * (i === q.i ? q.f : 1), h = Math.max(1, (v / m) * (L.vh - 12)), up = S.c ? S.c[i][3] >= S.c[i][0] : !i || S.px[i] >= S.px[i - 1]; g.fillStyle = up ? "#ffffff" : DOWN; g.strokeStyle = DOWN; if (up && body > 2.4) { g.lineWidth = 1; g.fillRect(X(i) - body / 2, L.by - h, body, h); g.strokeRect(X(i) - body / 2 + 0.5, L.by - h + 0.5, body - 1, h); } else { g.fillStyle = up ? "#a5a4a0" : DOWN; g.fillRect(X(i) - body / 2, L.by - h, body, h); } }
      if (S.vl) { g.strokeStyle = "#808080"; g.lineWidth = 1.2; path((i) => (S.vl[i] == null ? null : L.by - (S.vl[i] / m) * (L.vh - 12)), i0, q); }
      text(`Volume ${api.fmt(S.v[hover != null ? hover : q.i], S.vu)}`, L.x, L.vy + 8, { c: "#6b6a64" }); }
    if (S.cmp && ctop) { const y = (v) => L.cy + L.ch - 6 - ((v - ctop[0]) / (ctop[1] - ctop[0] || 1)) * (L.ch - 20); g.strokeStyle = DOWN; g.lineWidth = 1.4; path((i) => (S.cmp.v[i] == null ? null : y(S.cmp.v[i])), i0, q); text(S.cmp.n, L.x, L.cy + 8, { c: "#6b6a64" }); }
    // the price panel
    g.save(); g.beginPath(); g.rect(0, L.y - 4, right + 4, L.h + 8); g.clip();
    S.sp.forEach((s, k) => { const a = key("sp" + k, pos >= s[1], dt); if (!a) return; const x0 = X(s[0] - 0.5), x1 = X(s[1] + 0.5); g.globalAlpha = a; g.fillStyle = "rgba(42,120,214,.09)"; g.fillRect(x0, L.y, x1 - x0, L.h); if (s[2]) text(s[2], x0 + 4, L.y + L.h - 22, { w: 600, c: "#1c4f8f" }); g.globalAlpha = 1; });
    if (T) xLab = X(T.i) - 20; const ta = T ? key("trade", active, dt) : 0, xt = T ? X(T.i) : 0, xo = done ? X(T.x) : Math.max(xe, xt);
    if (ta) { g.globalAlpha = ta; g.fillStyle = "rgba(200,60,50,.10)"; g.fillRect(xt, Math.min(Y(T.e), Y(T.s)), xo - xt, Math.abs(Y(T.e) - Y(T.s))); const w = done ? T.xp : q.b.c, gain = (w - T.e) * T.side > 0; if (gain) { g.fillStyle = "rgba(20,130,80,.10)"; g.fillRect(xt, Math.min(Y(T.e), Y(w)), xo - xt, Math.abs(Y(T.e) - Y(w))); } g.globalAlpha = 1; }
    S.lv.forEach((l, k) => { const a = key("lv" + k, pos >= l[2], dt); if (!a) return; const y = snap(Y(l[0])), x0 = l[2] ? X(l[2] - 0.5) : 0, x1 = l[3] == null || l[3] > pos ? right : X(l[3] + 0.5); g.globalAlpha = a; g.setLineDash([4, 3]); g.strokeStyle = "#8d8b84"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; });
    S.ln.forEach((l) => { const m = maOf(l.k); g.strokeStyle = m[0]; g.lineWidth = m[1]; path((i) => (l.v[i] == null ? null : Y(l.v[i])), i0, q); });
    if (S.c) {
      g.strokeStyle = DOWN; g.lineWidth = 1;
      for (let i = i0; i <= q.i; i++) {
        const b = i === q.i ? q.b : bar(i, 1), x = X(i), up = b.c >= b.o, y0 = Y(Math.max(b.o, b.c)), y1 = Y(Math.min(b.o, b.c)), h = Math.max(1, y1 - y0);
        if (body < 2.4) { g.fillStyle = DOWN; g.globalAlpha = 0.75; g.fillRect(x - 0.4, Y(b.h), 0.8, Math.max(1, Y(b.l) - Y(b.h))); g.globalAlpha = 1; g.fillStyle = up ? "#ffffff" : DOWN; g.fillRect(x - body / 2, y0, body, h); if (up) { g.lineWidth = 0.7; g.strokeRect(x - body / 2, y0, body, h); g.lineWidth = 1; } continue; }
        const xc = snap(x - 0.5), hw = Math.max(1, Math.round((body - 1) / 2)); g.beginPath(); g.moveTo(xc, Y(b.h)); g.lineTo(xc, Y(b.l)); g.stroke(); g.fillStyle = up ? "#ffffff" : DOWN; g.fillRect(xc - hw, y0, hw * 2, h); g.strokeRect(xc - hw, y0, hw * 2, h);
      }
    } else { g.strokeStyle = DOWN; g.lineWidth = 1.7; path((i) => Y(S.px[i]), i0, q); }
    S.mk.forEach((m, k) => { const a = key("mk" + k, seenMark(m), dt); if (!a || m.p == null) return; g.globalAlpha = a; g.strokeStyle = "#1e3fbf"; g.lineWidth = 2; g.beginPath(); g.arc(X(m.i), Y(m.p), 5 + (1 - a) * 10, 0, 7); g.stroke(); g.globalAlpha = 1; });
    if (ta) { const ln = (v, c) => { g.strokeStyle = c; g.globalAlpha = ta; g.lineWidth = 1.4; g.beginPath(); g.moveTo(xt, snap(Y(v))); g.lineTo(done ? xo : right, snap(Y(v))); g.stroke(); g.globalAlpha = 1; }; ln(T.e, "#1e3fbf"); ln(T.s, "#b3261e"); if (T.t != null) ln(T.t, "#146c43"); }
    if (hover != null && hover <= q.i) { g.strokeStyle = "rgba(74,73,68,.55)"; g.lineWidth = 1; g.beginPath(); g.moveTo(snap(X(hover) - 0.5), L.y); g.lineTo(snap(X(hover) - 0.5), L.y + L.h); g.stroke(); }
    // words on the lines: above the line, at its right end, in the empty part where there is one
    const used = [], place = (y, up) => { let p = up ? y - 5 : y + 12; for (let t = 0; t < 4 && used.some((u) => Math.abs(u - p) < 13); t++) p += up ? -13 : 13; used.push(p); return p; };
    if (ta) { const R1 = Math.abs(T.e - T.s), lab = (v, s, c, up) => { if (!inside(v)) return; if (done) used.push([Y(v) + 4]); g.globalAlpha = ta; text(s, done ? xt - 6 : right - 4, done ? Y(v) + 4 : place(Y(v), up), { a: "right", w: 600, c }); g.globalAlpha = 1; }; lab(T.e, "Entry", "#1e3fbf", T.side > 0); lab(T.s, "Stop", "#b3261e", T.side < 0); if (T.t != null) lab(T.t, `Target, +${api.fmt(Math.abs(T.t - T.e) / R1, "")}R`, "#146c43", T.side > 0); }
    S.lv.forEach((l, k) => { const a = fade["lv" + k]; if (!a) return; const x1 = l[3] == null || l[3] > pos ? right - 4 : Math.min(right - 4, X(l[3] + 0.5)); g.globalAlpha = a; g.font = `400 11px ${FONT}`; const words = l[1].replace(/\*\*/g, ""), w = g.measureText(words).width, free = [Y(l[0]) - 5, Y(l[0]) + 12].filter((p) => !used.some((u) => (u.length ? right - 4 - w < xt && Math.abs(u[0] - p) < 13 : Math.abs(u - p) < 13))); if (free.length) { const yl = free[0]; used.push(yl); text(words, Math.max(x1, Math.min(right - 4, 8 + w)), yl, { a: "right" }); } g.globalAlpha = 1; });
    g.restore();
    // the axis tags: trade lines first, the live price on top of them
    if (ta > 0.5 && !done) [[T.t, "#d8ebe0", "#0f5434"], [T.s, "#f7dedb", "#8f1c15"], [T.e, "#dfe4f7", "#1e3fbf"]].forEach((t) => { if (inside(t[0])) tag(t[0], t[1], t[2]); });
    const py = Y(q.b.c); g.lineWidth = 1; g.strokeStyle = DOWN; g.globalAlpha = 0.45; g.setLineDash([1, 3]); g.beginPath(); g.moveTo(xe + body, snap(py)); g.lineTo(right + 4, snap(py)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; tag(q.b.c, DOWN, "#ffffff");
    // the line of figures on top, as on a trading screen
    const hi = hover != null ? hover : q.i, hb = hi === q.i ? q.b : bar(hi, 1), pc = hi ? close(hi - 1) : null, chg = pc ? (hb.c / pc - 1) * 100 : null;
    let x = L.x + text(S.x[hi], L.x, 18, { w: 650, s: 12.5, c: "#111111", halo: 0 }) + 12;
    const cell = (a, b, c) => { x += text(a, x, 18, { s: 12, c: "#6b6a64", halo: 0 }) + 3; x += text(b, x, 18, { s: 12, w: 500, c: c || "#111111", halo: 0 }) + 10; };
    if (!L.n && S.c) { cell("O", money(hb.o)); cell("H", money(hb.h)); cell("L", money(hb.l)); } cell("C", money(hb.c)); if (chg != null) cell("", Math.abs(chg) < 0.05 ? "0.0%" : api.fmt(chg, "%", { dp: 1, sign: 1, trim: false }), chg <= -0.05 ? "#b3261e" : chg >= 0.05 ? "#146c43" : "#4a4944");
    x = L.x; S.ln.forEach((l) => { const m = maOf(l.k); g.strokeStyle = m[0]; g.lineWidth = Math.max(2, m[1]); g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 11, 32); g.stroke(); x += 15; x += text(l.n, x, 36, { s: 11, c: "#4a4944", halo: 0 }) + (L.n ? 9 : 13); });
    placeBadges(q); readout(q, active, done);
  }
  function path(y, i0, q) { let pen = false, px, py; g.beginPath(); for (let i = i0; i <= q.i; i++) { let v = y(i); if (v == null) { pen = false; continue; } if (brk[i]) pen = false; let x = X(i); if (i === q.i && q.f < 1 && pen) { x = lerp(px, x, q.f); v = lerp(py, v, q.f); } if (pen) g.lineTo(x, v); else g.moveTo(x, v); pen = true; px = x; py = v; } g.stroke(); }
  // letters sit under the bar for a buy, above it for a sell or a note, and step aside for each other
  let xLab = 0;
  function placeBadges(q) {
    const put = closed() ? [T.e, T.s].map((v) => [xLab, Y(v)]) : [];
    S.mk.forEach((m, k) => {
      const e = badges[k], a = fade["mk" + k] || 0, x = X(m.i); if (a < 0.02 || x < L.x) { e.style.visibility = "hidden"; return; }
      const b = bar(m.i, 1), free = (y) => y > L.y + 6 && y < L.y + L.h + 9 && !put.some((p) => Math.abs(p[0] - x) < 20 && Math.abs(p[1] - y) < 19), up = (t) => Math.min(Y(b.h) - 15, m.p != null ? Y(m.p) - 17 : 1e9) - t * 20, dn = (t) => Math.max(Y(b.l) + 15, m.p != null ? Y(m.p) + 17 : -1e9) + t * 20;
      const tries = m.t === "buy" ? [dn(0), dn(1), dn(2), up(0), up(1)] : m.t === "sell" ? [up(0), up(1), up(2), dn(0), dn(1)] : [up(0), dn(0), up(1), dn(1), up(2), dn(2)]; let y = tries.filter(free)[0]; if (y == null) y = clamp(tries[0], L.y + 8, L.y + L.h - 10);
      put.push([x, y]); e.style.visibility = "visible"; e.style.opacity = a; e.style.transform = `translate(${(x - 9).toFixed(1)}px,${(y - 9).toFixed(1)}px) scale(${(1 + (1 - a) * 0.9).toFixed(3)})`;
    });
  }
  let rtxt = "";
  function readout(q, active, done) {
    if (!T) return; const v = done ? T.xp : q.b.c, r = ((v - T.e) * T.side) / Math.abs(T.e - T.s), s = active ? (Math.abs(r) < 0.05 ? "0.0" : (r < 0 ? "−" : "+") + Math.abs(r).toFixed(1)) + "R" : "";
    const w = active ? (done ? "result at the exit" : "open trade") : "No trade yet", t = s + w; if (t === rtxt) return; rtxt = t; rbox.firstChild.textContent = s; rbox.lastChild.textContent = w; rbox.className = "rp-r" + (!active ? " off" : r <= -0.05 ? " neg" : r >= 0.05 ? " pos" : "");
  }

  // ---------- the panel
  function speak(k, quiet) {
    if (spoken === k) return; spoken = k; panes.forEach((p, i) => { const on = i === k; p.classList.toggle("now", on); p.inert = !on; p.setAttribute("aria-hidden", !on); });
    const b = B[k]; if (b.after) { const a = answers[k - 1], o = B[k - 1].o, y = panes[k].firstChild; y.innerHTML = [a == null ? "" : a === b.best ? `Your choice, and the best one here: <b>${o[a]}</b>.` : `Your choice: <b>${o[a]}</b>.`, b.best != null && a !== b.best ? `Best here: <b>${o[b.best]}</b>.` : ""].filter(Boolean).join(" "); y.hidden = !y.innerHTML; }
    if (!quiet) api.say(panes[k].textContent);
  }
  const PLAY = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" fill="currentColor"/></svg>';
  function buttons() {
    const end = bi === B.length - 1, ask = B[bi].o && answers[bi] == null;
    bBack.disabled = bi === 0; bNext.textContent = end && !run ? "Start again" : ask && !run ? "Skip" : "Next"; bNext.classList.toggle("main", !(ask && !run));
    bPlay.innerHTML = playing ? PAUSE : PLAY; bPlay.setAttribute("aria-label", playing ? "Pause" : "Play"); bPlay.disabled = end && !run && !playing;
    says.classList.toggle("wait", !!run && spoken !== bi); [].forEach.call(rail.children, (e, i) => { e.className = i <= bi ? "on" : ""; });
  }
  // ---------- moving
  function go(k) {
    k = clamp(k, 0, B.length - 1); if (run) finish(); clearTimeout(wait); if (k === bi && spoken === k) return buttons();
    const to = endOf(k), fwd = k > bi, n = Math.abs(to - pos), jump = api.still() || (!vis && !fwd); bi = k; hover = null;
    // a run of bars starts at once, flows, and slows down for the last ones, which are the ones the text is about
    run = { a: pos, b: to, va: view.slice(), vb: views[k], t: 0, T: fwd ? (n ? Math.min(5.2, 1.25 * Math.pow(n, 0.36)) : 0.25) : Math.min(0.7, 0.25 + n * 0.02), fwd };
    if (!fwd) speak(k); if (jump) finish(); else { buttons(); kick(); }
  }
  function finish() { if (!run) return; pos = run.b; view = run.vb.slice(); run = null; rng = target(); vtop = volMax(); scaleCmp(-1); speak(bi); draw(); buttons(); after(); }
  function after() { if (!playing) return; const b = B[bi]; if ((b.o && answers[bi] == null) || bi === B.length - 1) { playing = false; resume = !!b.o; return buttons(); } const words = panes[bi].textContent.split(/\s+/).length; wait = setTimeout(() => { if (playing && vis) go(bi + 1); else if (playing) { playing = false; buttons(); } }, Math.max(2200, 900 + words * 270)); }
  function scaleCmp(dt) { if (!S.cmp) return; let a = Infinity, b = -Infinity; for (let i = 0; i <= pos; i++) { const v = S.cmp.v[i]; if (v != null) { a = Math.min(a, v); b = Math.max(b, v); } } if (a === Infinity) return; const k = dt < 0 || !ctop ? 1 : 1 - Math.exp(-dt / 0.16); ctop = ctop ? [lerp(ctop[0], a, k), lerp(ctop[1], b, k)] : [a, b]; }
  const ease = (k) => { const a = 1 - Math.pow(1 - k, 2.1); return k < 0.12 ? a * (k / 0.12) * (2 - k / 0.12) : a; };
  function frame(now) {
    raf = 0; const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; let busy = false;
    if (run) { run.t += dt; const k = Math.min(1, run.t / run.T), e = run.fwd ? ease(k) : 1 - Math.pow(1 - k, 3); pos = lerp(run.a, run.b, e); view = [lerp(run.va[0], run.vb[0], e), lerp(run.va[1], run.vb[1], e)]; if (k >= 1) { pos = run.b; view = run.vb.slice(); run = null; } busy = true; if (spoken !== bi && pos >= B[bi].i - 1e-6) { speak(bi); buttons(); } if (!run) { buttons(); after(); } }
    // the scale: glides, and always keeps the bar that is forming inside the picture
    const t = target(), k = 1 - Math.exp(-dt / 0.15), q = live(), m = (t[1] - t[0]) * 0.035; rng = [lerp(rng[0], t[0], k), lerp(rng[1], t[1], k)]; rng[0] = Math.min(rng[0], tr(q.b.l) - m); rng[1] = Math.max(rng[1], tr(q.b.h) + m);
    if (S.v) { const v = volMax(); vtop = lerp(vtop, v, k); if (Math.abs(vtop - v) > v * 0.004) busy = true; } scaleCmp(dt);
    if (Math.abs(rng[0] - t[0]) + Math.abs(rng[1] - t[1]) > (t[1] - t[0]) * 0.002) busy = true;
    draw(dt); if (Object.keys(fade).some((n) => fade[n] > 0 && fade[n] < 1)) busy = true;
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  const next = () => { if (run) { finish(); return; } if (bi === B.length - 1) { Object.keys(answers).forEach((k) => delete answers[k]); el.querySelectorAll(".rp-opt").forEach((o) => o.removeAttribute("aria-pressed")); go(0); } else go(bi + 1); };
  const stop = () => { playing = resume = false; clearTimeout(wait); };
  bNext.addEventListener("click", () => { stop(); next(); buttons(); });
  bBack.addEventListener("click", () => { stop(); go(bi - 1); });
  bPlay.addEventListener("click", () => { if (playing) { stop(); buttons(); } else { playing = true; if (!run) { if (B[bi].o && answers[bi] == null) { playing = false; return buttons(); } go(bi + 1); } buttons(); } });
  el.addEventListener("keydown", (e) => { if (e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === "ArrowRight") { stop(); if (run || bi < B.length - 1) next(); buttons(); e.preventDefault(); } else if (e.key === "ArrowLeft") { stop(); if (bi) go(bi - 1); e.preventDefault(); } else if (e.key === " " && e.target === stage) { bPlay.click(); e.preventDefault(); } });
  stage.addEventListener("pointermove", (e) => { if (run) return; const r = stage.getBoundingClientRect(), i = Math.round(view[0] + ((e.clientX - r.left - L.x) / L.w) * (view[1] - view[0]) - 0.5), h = i >= 0 && i <= pos && e.clientX - r.left < L.x + L.w ? i : null; if (h !== hover) { hover = h; kick(); } });
  stage.addEventListener("pointerleave", () => { if (hover != null) { hover = null; kick(); } });
  new IntersectionObserver((e) => { vis = e[e.length - 1].isIntersecting; }).observe(stage);
  api.onTheme(() => { colours(); draw(); });
  colours(); pos = endOf(0); vtop = volMax(); scaleCmp(-1); speak(0, true); buttons();
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - W) > 0.5 || Math.abs(stage.clientHeight - H) > 0.5) layout(); }).observe(stage);
  layout();
});
