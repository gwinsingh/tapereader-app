// 2026, seen from a distance: topic filter, scroll-drawn market chart, changing map, share-price chart. No libraries.
{
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const D = JSON.parse($("#data").textContent), root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const col = (v) => getComputedStyle(root).getPropertyValue(v).trim();
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const nice = (d) => MON[+d.slice(5, 7) - 1] + " " + +d.slice(8);
  const redraw = [];

  /* the home page shows its lead story smaller to someone who has already been here */
  try { localStorage.setItem("blog-seen", location.pathname.replace(/\/$/, "")); } catch (e) {}

  /* theme and reading bar */
  const th = $(".theme");
  if (th) th.addEventListener("click", () => {
    const now = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), to = now === "dark" ? "light" : "dark";
    root.dataset.theme = to;
    try { localStorage.setItem("blog-theme", to); } catch (e) {}
  });
  const mu = new MutationObserver(() => redraw.forEach((f) => f()));
  mu.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => redraw.forEach((f) => f()));
  const bar = $("#bar");
  addEventListener("scroll", () => { bar.style.transform = "scaleX(" + Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)) + ")"; }, { passive: true });

  /* months: open from the address, filter by topic */
  const ms = $$(".month"), all = $("#all"), chips = $$(".chips [data-t]");
  const allOpen = () => ms.every((m) => m.open || m.hidden);
  const label = () => { all.textContent = allOpen() ? "Close all months" : "Open all months"; };
  const filter = (t) => {
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.t === t)));
    ms.forEach((m) => {
      let k = 0;
      $$("li", m).forEach((li) => { li.hidden = !!t && li.dataset.t !== t; if (!li.hidden) k++; });
      $(".n", m).textContent = k; m.hidden = !k; m.open = !!t;
    });
    label();
  };
  const openMonth = (id) => { const m = ms.find((x) => x.id === id); if (m) { if (m.hidden) filter(""); m.open = true; } };
  chips.forEach((c) => c.addEventListener("click", () => filter(c.dataset.t)));
  ms.forEach((m) => m.addEventListener("toggle", label));
  all.addEventListener("click", () => { const o = !allOpen(); ms.forEach((m) => { m.open = o; }); });
  addEventListener("hashchange", () => openMonth(location.hash.slice(1)));
  openMonth(location.hash.slice(1));

  /* small svg helpers */
  const el = (n, a, t) => { const e = document.createElementNS("http://www.w3.org/2000/svg", n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };
  const path = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
  const tip = $("#tip");
  const showTip = (x, y, t) => {
    tip.textContent = t; tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, x - tip.offsetWidth / 2)) + "px";
    tip.style.top = Math.max(8, y - tip.offsetHeight - 16) + "px";
  };
  const hover = (svg, n, xAt, text) => {
    const cross = el("line", { stroke: col("--ink2"), "stroke-width": 1, visibility: "hidden", y1: 0, y2: svg.clientHeight - 22 });
    svg.append(cross);
    svg.onpointermove = (e) => {
      const b = svg.getBoundingClientRect(), px = e.clientX - b.left;
      let best = 0;
      for (let i = 1; i < n; i++) if (Math.abs(xAt(i) - px) < Math.abs(xAt(best) - px)) best = i;
      cross.setAttribute("x1", xAt(best)); cross.setAttribute("x2", xAt(best)); cross.setAttribute("visibility", "visible");
      showTip(b.left + xAt(best), Math.max(b.top + 40, e.clientY), text(best));
    };
    svg.onpointerleave = () => { cross.setAttribute("visibility", "hidden"); tip.hidden = true; };
  };

  /* the market: two panels on one clock, drawn as far as the current stop */
  const svg = $("#line"), days = D.days, steps = $$(".steps li");
  const at = steps.map((s) => days.findIndex((d) => d[0] === s.dataset.d));
  let cur = 0, goal = calm ? days.length - 1 : at[0], shown = calm ? goal : 0, raf = 0, G = null;
  const paint = () => {
    const n = Math.round(shown) + 1, i = at[cur];
    G.a.setAttribute("d", path(G.p1.slice(0, n))); G.b.setAttribute("d", path(G.p2.slice(0, n)));
    G.dots.forEach((c, k) => { c.setAttribute("visibility", at[k] < n ? "visible" : "hidden"); c.setAttribute("r", k === cur ? 6.5 : 4); c.setAttribute("fill", col(k === cur ? "--s1" : "--ink")); });
    const right = G.x(i) > G.W * 0.7, low = cur === 2 || cur === 6;
    G.val.textContent = Math.round(days[i][1]).toLocaleString("en-US");
    G.val.setAttribute("x", G.x(i) + (right ? -11 : 11)); G.val.setAttribute("text-anchor", right ? "end" : "start");
    G.val.setAttribute("y", G.p1[i][1] + (low ? 18 : -10)); G.val.setAttribute("visibility", i < n ? "visible" : "hidden");
  };
  const drawLine = () => {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W) return;
    const small = W < 520, L = 4, R = small ? 50 : 60, bot = 22, h1 = (H - bot) * 0.62, t2 = h1 + (small ? 18 : 32), h2 = H - bot - t2;
    const x = (i) => L + (i / (days.length - 1)) * (W - L - R);
    const pan = (t, h, lo, hi) => (v) => t + 22 + (1 - (v - lo) / (hi - lo)) * (h - 28);
    const y1 = pan(0, h1, 6200, 7900), y2 = pan(t2, h2, 50, 125);
    svg.replaceChildren();
    const grid = (y, t) => svg.append(el("line", { x1: L, x2: W - R, y1: y, y2: y, stroke: col("--line") }), el("text", { x: W - R + 8, y: y + 4 }, t));
    [6500, 7000, 7500].forEach((v) => grid(y1(v), v.toLocaleString("en-US")));
    [60, 90, 120].forEach((v) => grid(y2(v), "$" + v));
    svg.append(el("text", { x: L, y: 14, class: "b" }, "S&P 500"), el("text", { x: L, y: t2 + 14, class: "b" }, "Brent crude oil"));
    MON.forEach((m, i) => { if (small && i % 3) return; const k = days.findIndex((d) => d[0] > "2026" && +d[0].slice(5, 7) === i + 1); svg.append(el("text", { x: x(k), y: H - 4 }, m)); });
    const p1 = days.map((d, i) => [x(i), y1(d[1])]), p2 = days.map((d, i) => [x(i), y2(d[2])]);
    const add = (p, c) => {
      const e = el("path", { fill: "none", stroke: c, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" });
      svg.append(el("path", { d: path(p), fill: "none", stroke: col("--line"), "stroke-width": 1.5 }), e);
      return e;
    };
    G = { x, W, p1, p2, a: add(p1, col("--s1")), b: add(p2, col("--s2")) };
    G.dots = at.map((i) => el("circle", { cx: x(i), cy: p1[i][1], r: 4, stroke: col("--page"), "stroke-width": 2 }));
    G.val = el("text", { class: "b", style: "font-size:15px" });
    svg.append(...G.dots, G.val);
    hover(svg, days.length, x, (i) => `${nice(days[i][0])}: S&P 500 ${Math.round(days[i][1]).toLocaleString("en-US")}, Brent $${days[i][2].toFixed(2)}`);
    paint();
  };
  let was = 0;
  const tick = (now) => {
    const d = goal - shown, dt = Math.min(200, now - was || 16);
    was = now; shown = Math.abs(d) < 0.6 ? goal : shown + d * (1 - Math.exp(-dt / 140));
    if (G) paint();
    raf = shown === goal ? 0 : requestAnimationFrame(tick);
  };
  const goTo = (k) => {
    cur = k; steps.forEach((s, i) => s.classList.toggle("on", i === k));
    if (calm) { if (G) paint(); return; }
    goal = at[k]; if (!raf) { was = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const phone = matchMedia("(max-width:820px)").matches;
  const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) goTo(steps.indexOf(e.target)); }), { rootMargin: phone ? "-72% 0px -26% 0px" : "-49% 0px -49% 0px" });
  steps.forEach((s) => so.observe(s));
  steps[0].classList.add("on");
  const ro1 = new ResizeObserver(drawLine);
  ro1.observe(svg); redraw.push(drawLine);

  /* SpaceX */
  const sx = $("#spcx"), P = D.spcx;
  const drawSx = () => {
    const W = sx.clientWidth, H = sx.clientHeight;
    if (!W) return;
    const R = 52, x = (i) => 4 + (i / (P.length - 1)) * (W - 4 - R), y = (v) => 18 + (1 - (v - 90) / 135) * (H - 44);
    sx.replaceChildren();
    [100, 150, 200].forEach((v) => sx.append(el("line", { x1: 4, x2: W - R, y1: y(v), y2: y(v), stroke: col("--line") }), el("text", { x: W - R + 8, y: y(v) + 4 }, "$" + v)));
    MON.forEach((m, i) => { const k = P.findIndex((d) => +d[0].slice(5, 7) === i + 1); if (k > 0) sx.append(el("text", { x: x(k), y: H - 4 }, m)); });
    sx.append(el("line", { x1: 4, x2: W - R, y1: y(135), y2: y(135), stroke: col("--ink2"), "stroke-width": 1.5, "stroke-dasharray": "6 4" }));
    sx.append(el("path", { d: path(P.map((p, i) => [x(i), y(p[1])])), fill: "none", stroke: col("--s1"), "stroke-width": 2, "stroke-linejoin": "round" }));
    sx.append(el("text", { x: W - R + 8, y: y(135) + 5, class: "b" }, "$135"));
    const mark = (d, dy, an) => {
      const i = P.findIndex((p) => p[0] === d), v = P[i][1];
      sx.append(el("circle", { cx: x(i), cy: y(v), r: 5, fill: col("--s1"), stroke: col("--tint"), "stroke-width": 2 }), el("text", { x: x(i) + (an ? 0 : 11), y: y(v) + dy, "text-anchor": an || "start", class: "b" }, "$" + v.toFixed(2)));
    };
    mark("2026-06-16", 5); mark("2026-08-05", 18); mark(P[P.length - 1][0], -12, "end");
    hover(sx, P.length, x, (i) => `${nice(P[i][0])}: $${P[i][1].toFixed(2)}`);
  };
  const ro2 = new ResizeObserver(drawSx);
  ro2.observe(sx); redraw.push(drawSx);

  /* the map, between two projections (Mercator and Equal Earth, both scaled to the same width) */
  const cv = $("#map"), rad = Math.PI / 180, btn = $$(".seg2 button");
  let mt = calm ? 1 : 0, mg = mt, mraf = 0, hot = [], touched = calm;
  const merc = (lo, la) => { const a = Math.max(-60, Math.min(84, la)) * rad; return [(lo * rad) / Math.PI, Math.log(Math.tan(Math.PI / 4 + a / 2)) / Math.PI]; };
  const equal = (lo, la) => {
    const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(la * rad)), t2 = t * t, t6 = t2 * t2 * t2;
    return [(2 * Math.sqrt(3) * lo * rad * Math.cos(t)) / (3 * (9 * 0.003796 * t6 * t2 + 7 * 0.000893 * t6 - 3 * 0.081106 * t2 + 1.340264)) / 2.70663, (t * (0.003796 * t6 * t2 + 0.000893 * t6 - 0.081106 * t2 + 1.340264)) / 2.70663];
  };
  const pre = (rings) => rings.filter((r) => Math.max(...r.map((p) => p[1])) > -60).map((r) => r.map(([lo, la]) => [merc(lo, la), equal(lo, la)]));
  const M = { land: pre(D.map.land), hi: pre(D.map.africa.concat(D.map.greenland)), q: D.map.quakes.map((q) => [merc(q[1], q[2]), equal(q[1], q[2]), q]) };
  const TOP = merc(0, 84)[1], BOT = merc(0, -60)[1];
  const drawMap = () => {
    const W = cv.clientWidth;
    if (!W) return;
    const H = Math.round((W * (TOP - BOT)) / 2), dpr = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + "px"; }
    const g = cv.getContext("2d"), e = mt * mt * (3 - 2 * mt), mid = ((TOP + BOT) / 2) * (1 - e) + 0.03 * e, k = W * 0.495;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const pt = (p) => [W / 2 + (p[0][0] + (p[1][0] - p[0][0]) * e) * k, H / 2 - (p[0][1] + (p[1][1] - p[0][1]) * e - mid) * k];
    const fill = (rs, c) => {
      g.beginPath();
      rs.forEach((r) => { r.forEach((p, i) => { const q = pt(p); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); });
      g.fillStyle = c; g.strokeStyle = c; g.lineWidth = 0.6; g.fill(); g.stroke();
    };
    fill(M.land, col("--land")); fill(M.hi, col("--s1"));
    const base = W < 520 ? 3.5 : 5, grow = W < 520 ? 3 : 5;
    hot = M.q.map((q) => {
      const p = pt(q);
      g.beginPath(); g.arc(p[0], p[1], base + (q[2][3] - 7) * grow, 0, 7);
      g.fillStyle = col("--s2"); g.fill(); g.lineWidth = 2; g.strokeStyle = col("--tint"); g.stroke();
      return [p, q[2]];
    });
  };
  let mwas = 0;
  const mtick = (now) => {
    const d = mg - mt, step = Math.min(200, now - mwas) / 1100;
    mwas = now; mt = Math.abs(d) <= step ? mg : mt + Math.sign(d) * step;
    drawMap(); mraf = mt === mg ? 0 : requestAnimationFrame(mtick);
  };
  const setMap = (t) => {
    mg = t; btn.forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.p === t)));
    if (calm) { mt = t; drawMap(); } else if (!mraf) { mwas = performance.now(); mraf = requestAnimationFrame(mtick); }
  };
  btn.forEach((b) => b.addEventListener("click", () => { touched = true; setMap(+b.dataset.p); }));
  if (calm) setMap(1);
  const mo = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    mo.disconnect(); setTimeout(() => { if (!touched) setMap(1); }, 1400);
  }, { threshold: 0.7 });
  mo.observe(cv);
  cv.addEventListener("pointermove", (e) => {
    const b = cv.getBoundingClientRect();
    const h = hot.map((q) => [Math.hypot(q[0][0] - e.clientX + b.left, q[0][1] - e.clientY + b.top), q]).sort((a, c) => a[0] - c[0])[0];
    if (h[0] < 18) showTip(b.left + h[1][0][0], b.top + h[1][0][1], `${nice(h[1][1][0])}: magnitude ${h[1][1][3].toFixed(1)}, ${h[1][1][4].split(", ").pop()}`); else tip.hidden = true;
  });
  cv.addEventListener("pointerleave", () => { tip.hidden = true; });
  const ro3 = new ResizeObserver(drawMap);
  ro3.observe(cv); redraw.push(drawMap);
}
