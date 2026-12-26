// draw: take the point, draw what came next, then see it. SVG in real pixels; the colours come from the page.
TR.kind("draw", function (el, S, api) {
  "use strict";
  const N = S.x.length, K = S.k, V = S.v, A = K - 1, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, k) => a + (b - a) * k, NS = "http://www.w3.org/2000/svg";
  const tr = S.log ? Math.log : (v) => v, inv = S.log ? Math.exp : (v) => v;
  const val = (v) => api.fmt(v, S.u, { dp: S.dp });
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const sv = (tag, cls, p) => { const e = document.createElementNS(NS, tag); if (cls) e.setAttribute("class", cls); (p || svg).appendChild(e); return e; };

  // ---------- the scale: room for the truth, and as much room on the side it did not take, so that the axis tells nothing
  const all = V, anchor = tr(V[A]); let lo = tr(Math.min.apply(null, all)), hi = tr(Math.max.apply(null, all));
  const up = hi - anchor, dn = anchor - lo, most = Math.max(up, dn); hi = Math.max(hi, anchor + most * 0.62); lo = Math.min(lo, anchor - most * 0.62);
  if (!S.log && Math.min.apply(null, all) >= 0) lo = Math.max(0, lo);
  const pad = (hi - lo) * 0.07; hi += pad; lo = !S.log && lo === 0 ? 0 : lo - pad; if (S.min != null) lo = tr(S.min); if (S.max != null) hi = tr(S.max);
  function ticks(want) {
    const a = inv(lo), b = inv(hi), out = [];
    if (S.log && b / a > 6) { for (let e = Math.floor(Math.log10(a)); e <= Math.log10(b); e++) (b / a > 300 ? [1] : b / a > 40 ? [1, 3] : [1, 2, 5]).forEach((m) => { const v = m * Math.pow(10, e); if (v >= a && v <= b) out.push(v); }); return out; }
    const raw = (b - a) / want, m = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / m, s = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * m; for (let t = Math.ceil(a / s - 1e-9) * s; t <= b + 1e-9; t += s) out.push(+t.toFixed(8)); return out;
  }

  // ---------- the parts
  const root = mk("div", "dw-live"), stage = mk("div", "dw-stage"), svg = document.createElementNS(NS, "svg"); svg.setAttribute("aria-hidden", "true");
  const uid = "dw" + Math.random().toString(36).slice(2, 8), defs = sv("defs"), clip = sv("clipPath", "", defs), crect = sv("rect", "", clip); clip.id = uid;
  const gGrid = sv("g", "dw-g"), zone = sv("rect", "dw-zone"), gap = sv("path", "dw-gap"), line = sv("path", "dw-known"), truth = sv("path", "dw-truth"), guessP = sv("path", "dw-guess"), gMark = sv("g", "dw-m"), gLab = sv("g", "dw-l"), head = sv("circle", "dw-head");
  [gap, truth].forEach((e) => e.setAttribute("clip-path", `url(#${uid})`)); head.setAttribute("r", 5);
  const pad2 = mk("div", "dw-pad"), grab = mk("div", "dw-grab", "<i></i>"), hint = mk("div", "dw-hint", "Drag me"), bub = mk("div", "dw-bub");
  pad2.tabIndex = 0; pad2.setAttribute("role", "slider"); pad2.setAttribute("aria-label", "Your guess for the rest of the line. Right arrow draws on, up and down change the level, left arrow goes back, Enter shows what happened."); pad2.setAttribute("aria-valuemin", K); pad2.setAttribute("aria-valuemax", N);
  stage.append(svg, pad2, grab, hint, bub);
  const foot = mk("div", "dw-foot"), say = mk("div", "dw-say"), pP = mk("p", "isay", S.p), pR = mk("p", "isay"), row = mk("div", "dw-row"), show = mk("button", "ibtn", "Skip"), again = mk("button", "ibtn", "Draw again"); show.type = again.type = "button";
  pR.innerHTML = S.r; say.append(pP, pR); row.append(show, again); foot.append(say, row); root.append(stage, foot); el.appendChild(root);

  // guess[i] for i ≥ K; `reach` = last column drawn; the tip may stand between two columns while the hand moves
  let W = 0, H = 0, L = {}, phase = "wait", guess = [], reach = A, tip = null, cur = A, rv = 0, raf = 0, last = 0, t0 = 0, skipped = false, lastC = null;
  const X = (i) => L.x + (i / (N - 1)) * L.w, Y = (v) => L.y + L.h - ((tr(v) - lo) / (hi - lo)) * L.h;
  const at = (i) => (i <= A ? V[i] : guess[i]), P = (i, y) => X(i).toFixed(1) + " " + y.toFixed(1);

  function layout() {
    W = stage.clientWidth; H = stage.clientHeight; if (!W) return; const n = W < 560; root.classList.toggle("nar", W < 720);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); const tk = ticks(n ? 4 : 5), probe = sv("text", "dw-t", gGrid); let wide = 0; tk.forEach((v) => { probe.textContent = val(v); wide = Math.max(wide, probe.getBBox().width); }); probe.remove();
    L = { n, x: wide + 12, y: 14 }; L.w = W - L.x - (n ? 16 : 22); L.h = H - 14 - 28;
    gGrid.textContent = ""; tk.forEach((v) => { const y = Y(v), l = sv("line", v === 0 ? "z" : "", gGrid), t = sv("text", "dw-t", gGrid); l.setAttribute("x1", L.x); l.setAttribute("x2", L.x + L.w); l.setAttribute("y1", y); l.setAttribute("y2", y); t.setAttribute("x", L.x - 8); t.setAttribute("y", y + 4); t.setAttribute("text-anchor", "end"); t.textContent = S.log || Math.abs(v) >= 1e4 ? api.fmt(v, S.u, { short: 1 }) : api.fmt(v, S.u); });
    // x labels: the last known point and the end always, others where there is room
    const put = [], add = (i, must) => { const t = sv("text", "dw-t" + (i === A ? " on" : ""), gGrid); t.textContent = S.x[i]; const w = t.getBBox().width; let c = clamp(X(i), L.x + w / 2 - 6, W - w / 2 - 2); if (put.some((p) => Math.abs(p[0] - c) < (p[1] + w) / 2 + (must ? 6 : 14))) return t.remove(); t.setAttribute("x", c); t.setAttribute("y", H - 7); t.setAttribute("text-anchor", "middle"); put.push([c, w]); };
    add(A, 1); add(N - 1, 1); add(0, 1); const st = Math.max(1, Math.round(N / (n ? 5 : 9))); for (let i = N - 1 - st; i > 0; i -= st) add(i);
    zone.setAttribute("x", X(A)); zone.setAttribute("y", L.y - 6); zone.setAttribute("width", Math.max(0, X(N - 1) - X(A))); zone.setAttribute("height", L.h + 6);
    line.setAttribute("d", V.slice(0, K).map((v, i) => (i ? "L" : "M") + P(i, Y(v))).join("")); truth.setAttribute("d", V.slice(A).map((v, j) => (j ? "L" : "M") + P(A + j, Y(v))).join(""));
    pad2.style.left = X(A) - 6 + "px"; crect.setAttribute("x", 0); crect.setAttribute("y", -20); crect.setAttribute("height", H + 40); marks(); draw();
  }
  // where the truth stands at a fractional column
  const truthAt = (f) => { const i = Math.min(N - 2, Math.floor(f)); return lerp(Y(V[i]), Y(V[i + 1]), f - i); };
  function guessPath() { let d = "M" + P(A, Y(V[A])); for (let i = K; i <= reach; i++) d += "L" + P(i, Y(guess[i])); if (tip && tip.f > reach) d += "L" + (L.x + (tip.f / (N - 1)) * L.w).toFixed(1) + " " + Y(tip.v).toFixed(1); return d; }
  function draw() {
    if (!W) return; const full = reach === N - 1, rev = phase === "rev" || phase === "done", f = rev ? lerp(A, N - 1, rv) : A;
    root.className = root.className.replace(/ ?is-\w+/g, "") + " is-" + phase + (full ? " is-full" : "");
    guessP.setAttribute("d", reach > A || tip ? guessPath() : "");
    crect.setAttribute("width", rev ? Math.max(0, X(f)) + (rv >= 1 ? 4 : 0) : 0);
    if (rev && full && !skipped) { let d = "M" + P(A, Y(V[A])); for (let i = K; i < N; i++) d += "L" + P(i, Y(guess[i])); for (let i = N - 1; i >= A; i--) d += "L" + P(i, Y(V[i])); gap.setAttribute("d", d + "Z"); } else gap.setAttribute("d", "");
    head.setAttribute("cx", X(f)); head.setAttribute("cy", truthAt(f));
    // the handle sits at the end of the drawn line, or where the hand is correcting it
    const h = tip ? [X(tip.f), Y(tip.v)] : cur > A ? [X(cur), Y(at(cur))] : [X(A), Y(V[A])]; grab.style.transform = `translate(${h[0].toFixed(1)}px,${h[1].toFixed(1)}px)`;
    const low = h[1] > L.y + L.h * 0.7; hint.style.transform = `translate(${(X(A) + 20).toFixed(0)}px,${(Y(V[A]) + (low ? -40 : 16)).toFixed(0)}px)`;
    if (phase === "draw") { const v = tip ? tip.v : at(cur); bub.textContent = val(v); const bw = bub.offsetWidth, bx = clamp(h[0] - bw / 2, L.x, W - bw - 2), by = h[1] < 62 ? h[1] + 26 : h[1] - 52; bub.style.transform = `translate(${bx.toFixed(0)}px,${by.toFixed(0)}px)`; }
    marksOn(f); labels();
  }
  // values at the right end, once the line has arrived
  let lab = [];
  function labels() {
    const on = rv >= 1 && phase !== "wait" && phase !== "draw"; if (!on) { if (lab.length) { gLab.textContent = ""; lab = []; } return; } if (lab.length) return;
    const yT = Y(V[N - 1]), rows = [["Real: " + val(V[N - 1]), yT, "t"]]; if (!skipped) rows.push(["Yours: " + val(guess[N - 1]), Y(guess[N - 1]), "g"]);
    // above or below its own point: whichever keeps the words off both lines and off each other
    const wide = 8.2, hit = (y, w) => { let bad = y < 12 || y > L.y + L.h + 4 ? 40 : 0; const lines = skipped ? [V] : [V, V.slice(0, K).concat(guess.slice(K))]; lines.forEach((l) => { for (let i = A; i < N - 1; i++) for (let s = 0; s < 6; s++) { const px = X(i + s / 6), py = lerp(Y(l[i]), Y(l[i + 1]), s / 6); if (px > W - w - 6 && py > y - 14 && py < y + 5) bad += 1; } }); pins.forEach((p) => { if (p.r[2] > W - w - 6 && p.r[1] < y + 5 && p.r[3] > y - 14) bad += 9; }); return bad; };
    let best = null; const opt = (r) => [r[1] - 13, r[1] + 22, r[1] - 26, r[1] + 34]; opt(rows[0]).forEach((y0, i) => (rows[1] ? opt(rows[1]) : [null]).forEach((y1, j) => { let c = hit(y0, rows[0][0].length * wide) + (i > 1 ? 1.5 : 0); if (y1 != null) c += hit(y1, rows[1][0].length * wide) + (j > 1 ? 1.5 : 0) + (Math.abs(y0 - y1) < 17 ? 60 : 0) + ((y0 - y1) * (yT - rows[1][1]) < 0 ? 8 : 0); if (!best || c < best.c) best = { c, y: [y0, y1] }; })); const ys = best.y;
    rows.forEach((r, i) => { const t = sv("text", "dw-end " + r[2], gLab); t.textContent = r[0]; t.setAttribute("x", W - 2); t.setAttribute("y", ys[i]); t.setAttribute("text-anchor", "end"); lab.push(t); });
  }
  let pins = [];
  function marks() {
    gMark.textContent = ""; lab = []; gLab.textContent = ""; const boxes = [[W - 76, Y(V[N - 1]) - 24, W, Y(V[N - 1]) + 8]]; pins = S.mk.map((m) => {
      const g = sv("g", "dw-pin", gMark), c = sv("circle", "", g), x = X(m[0]), y = Y(V[m[0]]); c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 4);
      const words = m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").split(" "), max = L.n ? 118 : 170, t = sv("text", "dw-pt", g); let rows = [""]; words.forEach((w) => { const a = rows[rows.length - 1], b = a ? a + " " + w : w; t.textContent = b; if (a && t.getComputedTextLength() > max) rows.push(w); else rows[rows.length - 1] = b; });
      t.textContent = ""; rows.forEach((r, i) => { const s = sv("tspan", "", t); s.textContent = r; s.setAttribute("x", 0); s.setAttribute("dy", i ? 15 : 0); }); const w = t.getBBox().width, h = rows.length * 15;
      // four places around the point; the first that is inside the picture, off the line and off the other words
      let best = null; [[0, -1], [0, 1], [1, 0], [-1, 0], [0, -2.4], [0, 2.4]].forEach((d) => { let bx = d[0] ? (d[0] > 0 ? x + 12 : x - 12 - w) : clamp(x - w / 2, L.x + 2, W - w - 4), by = d[0] ? y - h / 2 : d[1] < 0 ? y - 12 * -d[1] - h : y + 12 * d[1]; const r = [bx, by, bx + w, by + h]; let bad = r[0] < L.x || r[2] > W || r[1] < 2 || r[3] > L.y + L.h ? 50 : 0; boxes.forEach((q) => { if (r[0] < q[2] + 6 && r[2] > q[0] - 6 && r[1] < q[3] + 4 && r[3] > q[1] - 4) bad += 20; }); for (let i = 0; i < N - 1; i++) for (let s = 0; s < 4; s++) { const px = X(i + s / 4), py = lerp(Y(V[i]), Y(V[i + 1]), s / 4); if (px > r[0] - 3 && px < r[2] + 3 && py > r[1] - 3 && py < r[3] + 3) bad += 1; } if (!best || bad < best.bad) best = { bad, r }; });
      boxes.push(best.r); [].forEach.call(t.children, (s) => s.setAttribute("x", best.r[0])); t.setAttribute("y", best.r[1] + 12); return { g, i: m[0], r: best.r };
    });
  }
  function marksOn(f) { const rev = phase === "rev" || phase === "done"; pins.forEach((p) => p.g.classList.toggle("on", rev && f >= p.i - 0.01)); }

  // ---------- the hand
  function begin() { if (phase === "rev" || phase === "done") return false; if (phase === "wait") { phase = "draw"; buttons(); } return true; }
  function put(px, py) {
    const r = stage.getBoundingClientRect(), f0 = ((px - r.left - L.x) / L.w) * (N - 1), v = inv(clamp(lo + ((L.y + L.h - (py - r.top)) / L.h) * (hi - lo), lo, hi)), snap = 12 / (L.w / (N - 1)); let f = clamp(f0, A, N - 1); if (N - 1 - f < Math.min(0.5, snap)) f = N - 1;
    if (f <= A + 0.02 && reach === A) { tip = { f: A, v: V[A] }; draw(); return; }
    f = Math.max(f, A + 0.02);
    // from the last place of the hand, or from the end of the line, to here: every column passed takes a value
    const s = lastC && lastC.f <= reach + 1 ? lastC : { f: reach, v: at(reach) }, a = f > reach && s.f < reach && !lastC ? { f: reach, v: at(reach) } : s, from = Math.min(a.f, f), to = Math.max(a.f, f), y0 = tr(a.v), y1 = tr(v);
    for (let i = Math.max(K, Math.ceil(from - 1e-6)); i <= Math.min(N - 1, Math.floor(to + 1e-6)); i++) guess[i] = inv(Math.abs(f - a.f) < 1e-6 ? y1 : lerp(y0, y1, (i - a.f) / (f - a.f)));
    if (Math.floor(f + 1e-6) > reach) reach = Math.floor(f + 1e-6);
    const near = Math.round(f); if (f <= reach && near >= K && near <= reach) guess[near] = v;
    tip = { f, v }; cur = clamp(near, K, Math.max(K, reach)); if (reach < K) cur = A; lastC = { f, v }; aria(); buttons(); draw();
  }
  let id = null, ask = null;
  function start(e, t) { if (!begin()) return; id = e.pointerId; root.classList.add("held"); try { t.setPointerCapture(id); } catch (_) {} }
  function down(e) { if (e.button || id != null) return; if (e.currentTarget === pad2 && e.pointerType === "touch") { ask = { x: e.clientX, y: e.clientY, id: e.pointerId }; return; } start(e, e.currentTarget); lastC = null; if (e.currentTarget === pad2) put(e.clientX, e.clientY); else e.preventDefault(); }
  function move(e) {
    if (ask && e.pointerId === ask.id) { const dx = Math.abs(e.clientX - ask.x), dy = Math.abs(e.clientY - ask.y); if (dy > 10 && dy >= dx) { ask = null; return; } if (dx < 7) return; const a = ask; ask = null; start(e, pad2); lastC = null; put(a.x, a.y); }
    if (e.pointerId !== id || phase !== "draw") return; const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (ev.length) ev.forEach((q) => put(q.clientX, q.clientY)); else put(e.clientX, e.clientY);
  }
  function release(e) {
    if (ask && ask.id === e.pointerId) { const a = ask; ask = null; if (e.type === "pointerup" && begin()) { lastC = null; put(a.x, a.y); settle(); } return; }
    if (e.pointerId !== id) return; id = null; root.classList.remove("held"); settle();
  }
  // letting go between two columns: the line ends on the last one it has reached
  function settle() { if (tip && tip.f > reach && tip.f - reach > 0.5 && reach < N - 1) { reach++; guess[reach] = tip.v; } tip = null; lastC = null; cur = clamp(cur, A, reach); if (reach > A && cur === A) cur = reach; aria(); buttons(); draw(); }
  [pad2, grab].forEach((t) => { t.addEventListener("pointerdown", down); t.addEventListener("pointermove", move); t.addEventListener("pointerup", release); t.addEventListener("pointercancel", release); });
  pad2.addEventListener("keydown", (e) => {
    const k = e.key; if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Enter"].indexOf(k) < 0) return; e.preventDefault(); if (k === "Enter") { if (reach === N - 1) reveal(); return; } if (!begin()) return;
    const hop = Math.max(1, Math.round((N - K) / 20)); if (k === "ArrowRight") { if (cur < reach) cur = Math.min(reach, cur + hop); else { const v = at(reach); for (let j = 0; j < hop && reach < N - 1; j++) guess[++reach] = v; cur = reach; } }
    else if (k === "ArrowLeft") cur = Math.max(reach > A ? K : A, cur - hop); else { if (cur === A) { guess[++reach] = V[A]; cur = reach; } const d = ((hi - lo) / 40) * (k === "ArrowUp" ? 1 : -1); for (let j = 0; j < hop && cur - j >= K; j++) guess[cur - j] = inv(clamp(tr(guess[cur - j]) + d * (1 - j / hop), lo, hi)); }
    aria(); buttons(); draw();
  });
  function aria() { pad2.setAttribute("aria-valuenow", cur + 1); pad2.setAttribute("aria-valuetext", `${S.x[cur]}: ${val(at(cur))}`); }

  // ---------- the answer
  function buttons() {
    const full = reach === N - 1, over = phase === "rev" || phase === "done"; show.textContent = full ? "Show what happened" : "Skip"; show.className = "ibtn" + (full ? " main" : " dw-skip"); show.hidden = over; again.hidden = !over; again.style.visibility = phase === "done" ? "" : "hidden"; again.textContent = skipped ? "Draw it yourself" : "Draw again";
  }
  function reveal() {
    if (phase === "rev" || phase === "done") return; skipped = reach < N - 1; tip = null; if (skipped) reach = A;
    if (skipped) pR.innerHTML = S.r0; else { let g = K; for (let i = K; i < N; i++) if (guess[i] < guess[g]) g = i; const m = { guess: val(guess[N - 1]), gap: api.fmt(Math.abs(+guess[N - 1].toFixed(S.dp) - +V[N - 1].toFixed(S.dp)), S.u === "%" ? "points" : S.u, { dp: S.dp }), glow: val(guess[g]), glowx: S.x[g] }; pR.innerHTML = S.r.replace(/\{(guess|gap|glow|glowx)\}/g, (_, k) => `<b>${m[k]}</b>`); }
    phase = "rev"; rv = 0; t0 = 0; buttons(); root.classList.remove("told"); if (api.still()) { rv = 1; done(); } else { last = 0; raf = requestAnimationFrame(frame); }
  }
  function done() { phase = "done"; root.classList.add("told"); draw(); buttons(); api.say(pR.textContent); }
  const DUR = clamp(1.1 + (N - K) * 0.03, 1.5, 2.8), ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  function frame(now) { const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; t0 += dt; const k = clamp((t0 - 0.25) / DUR, 0, 1); rv = ease(k); draw(); if (k < 1) raf = requestAnimationFrame(frame); else done(); }
  show.addEventListener("click", reveal);
  again.addEventListener("click", () => { cancelAnimationFrame(raf); phase = "wait"; guess = []; reach = cur = A; tip = lastC = null; rv = 0; skipped = false; root.classList.remove("told"); buttons(); draw(); aria(); pad2.focus({ preventScroll: true }); });
  if (S.h) stage.style.height = S.h + "px"; aria(); buttons(); layout();
  new ResizeObserver(() => { if (Math.abs(stage.clientWidth - W) > 0.5 || Math.abs(stage.clientHeight - H) > 0.5) layout(); }).observe(stage);
});
