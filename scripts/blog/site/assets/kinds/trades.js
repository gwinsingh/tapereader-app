// trades: a book of trades. Cards (or a filtered list) on top, one replay below; a trade's bars are fetched when it is chosen.
TR.kind("trades", function (el, S, api) {
  "use strict";
  const here = (document.querySelector('script[src*="kinds/trades.js"]') || {}).src || "", base = here.replace(/kinds\/trades\.js.*$/, "books/" + S.book + "/");
  const C = S.cards, byId = {}; C.forEach((c, k) => { c.k = k; byId[c.id] = c; });
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pick = el.querySelector(".bk-pick"), head = el.querySelector(".bk-head"), view = el.querySelector(".bk-view");
  const cache = {}; let cur = S.open, shown = C.slice(), filt = {}, order = S.sort || "date", token = 0;

  // ---------- a card's small picture
  function spark(c, w, h) {
    const v = c.sp, n = v.length; if (n < 2) return "";
    const pts = v.map((y, i) => `${((i / (n - 1)) * (w - 4) + 2).toFixed(1)},${((1 - y) * (h - 6) + 3).toFixed(1)}`).join(" ");
    const x0 = (Math.min(2, n - 1) / (n - 1)) * (w - 4) + 2, y0 = (1 - v[Math.min(2, n - 1)]) * (h - 6) + 3;
    return `<svg class="bk-sp" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x0.toFixed(1)}" cy="${y0.toFixed(1)}" r="2.4" fill="currentColor"/></svg>`;
  }
  const cls = (c) => (c.sg > 0 ? " won" : c.sg < 0 ? " lost" : "");
  const side = (c) => (c.sd < 0 ? "Short" : "Long");

  // ---------- the picker
  const rail = S.rail, box = mk("div", rail ? "bk-rail" : "bk-list"), bar = mk("div", "bk-bar"), count = mk("span", "bk-n");
  box.setAttribute("role", "listbox"); box.setAttribute("aria-label", "Trades"); box.tabIndex = -1;
  const items = C.map((c) => {
    const b = mk("button", (rail ? "bk-card" : "bk-row") + cls(c));
    b.type = "button"; b.setAttribute("role", "option"); b.dataset.id = c.id;
    b.innerHTML = rail
      ? `<span class="bk-top"><b>${esc(c.tk)}${c.st ? '<span class="bk-star" title="A good one to start with">★</span>' : ""}</b><i>${side(c)}</i></span>${spark(c, 132, 38)}<span class="bk-res">${esc(c.rs)}</span><span class="bk-meta">${esc(c.w)}${c.su ? " · " + esc(c.su) : ""}</span>`
      : `<b>${esc(c.tk)}</b><span class="bk-m"><span class="bk-d">${esc(c.w)}</span><i>${side(c)}</i><span class="bk-su">${esc(c.su)}</span></span>${spark(c, 64, 22)}<span class="bk-res">${esc(c.rs)}</span>`;
    b.addEventListener("click", () => choose(c.id, true));
    box.appendChild(b); return b;
  });
  // filters: only those with more than one value
  const FIL = {
    side: { name: "Side", of: (c) => side(c) },
    outcome: { name: "Outcome", of: (c) => (c.sg > 0 ? "Won" : c.sg < 0 ? "Lost" : "Flat or open") },
    year: { name: "Year", of: (c) => c.d.slice(0, 4) },
    month: { name: "Month", of: (c) => c.w.replace(/^\d+ /, "") },
    setup: { name: "Setup", of: (c) => c.su || "Other" },
    tag: { name: S.tagName || "Kind", of: (c) => c.tg || [] },
  };
  (S.filters || []).forEach((key) => {
    const F = FIL[key]; if (!F) return; const seen = {}, vals = [];
    C.forEach((c) => [].concat(F.of(c)).forEach((v) => { if (!seen[v]) { seen[v] = 0; vals.push(v); } seen[v]++; }));
    if (vals.length < 2) return;
    const g = mk("div", "bk-fil"); g.setAttribute("role", "group"); g.setAttribute("aria-label", F.name); g.appendChild(mk("span", "bk-fl", F.name));
    vals.forEach((v) => { const b = mk("button", "chip", `${esc(v)}<i>${seen[v]}</i>`); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.addEventListener("click", () => { filt[key] = filt[key] === v ? null : v; g.querySelectorAll(".chip").forEach((x) => { const on = x === b && filt[key] === v; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); apply(); }); g.appendChild(b); });
    bar.appendChild(g);
  });
  if (!rail) {
    const g = mk("div", "bk-fil"); g.appendChild(mk("span", "bk-fl", "Order"));
    [["date", "By date"], ["best", "Best first"], ["worst", "Worst first"]].forEach((o) => { const b = mk("button", "chip" + (order === o[0] ? " on" : ""), o[1]); b.type = "button"; b.addEventListener("click", () => { order = o[0]; g.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b)); apply(); }); g.appendChild(b); });
    if (C.filter((c) => c.pc != null).length * 2 >= C.length) bar.appendChild(g);
  }
  function apply() {
    shown = C.filter((c) => Object.keys(filt).every((k) => filt[k] == null || [].concat(FIL[k].of(c)).indexOf(filt[k]) >= 0));
    if (order !== "date") shown.sort((a, b) => ((b.pc == null ? -1e9 : b.pc) - (a.pc == null ? -1e9 : a.pc)) * (order === "best" ? 1 : -1));
    else shown.sort((a, b) => a.k - b.k);
    const on = {}; shown.forEach((c, i) => { on[c.id] = i; });
    items.forEach((b) => { const i = on[b.dataset.id]; b.hidden = i == null; b.style.order = i == null ? "" : i; });
    nav();
  }
  if (bar.children.length) pick.appendChild(bar);
  pick.appendChild(box);

  // ---------- the head of the open trade, with the way to its neighbours
  const title = mk("p", "bk-t"), sub = mk("p", "bk-s"), les = mk("p", "bk-l"), row = mk("div", "bk-nav");
  const bPrev = mk("button", "ibtn bk-pn", "‹"), bNext = mk("button", "ibtn bk-pn", "›"); bPrev.type = bNext.type = "button"; bPrev.setAttribute("aria-label", "Trade before"); bNext.setAttribute("aria-label", "Next trade");
  row.append(bPrev, count, bNext); head.textContent = ""; const txt = mk("div", "bk-tx"); txt.append(title, sub, les); head.append(txt, row);
  const src = mk("p", "fnote bk-src"); el.appendChild(src);
  const place = () => shown.findIndex((c) => c.id === cur);
  function nav() { const i = place(); count.textContent = i < 0 ? `${shown.length} of ${C.length} shown` : `${i + 1} of ${shown.length}`; bPrev.disabled = i <= 0 && shown.length > 0 && i !== -1; bNext.disabled = i === shown.length - 1; if (i < 0) { bPrev.disabled = true; bNext.disabled = !shown.length; } }
  bPrev.addEventListener("click", () => { const i = place(); if (i > 0) choose(shown[i - 1].id, false, true); });
  bNext.addEventListener("click", () => { const i = place(); if (i < shown.length - 1) choose(shown[i + 1].id, false, true); });

  function label() {
    const c = byId[cur];
    title.innerHTML = `<b>${esc(c.tk)}</b>${c.nm && c.nm !== c.tk ? ` <span>${esc(c.nm)}</span>` : ""} <i class="bk-pill${cls(c)}">${esc(c.rs)}</i>`;
    sub.innerHTML = [side(c), c.w, c.su, c.hd].filter(Boolean).map(esc).join(" · ");
    les.innerHTML = [c.ls, c.rl ? `<span class="bk-rl">${esc(c.rl)}.</span>` : ""].filter(Boolean).join(" "); les.hidden = !c.ls && !c.rl;
    src.innerHTML = c.src ? `<span class="fsrc">Source: ${c.src}</span>` : ""; src.hidden = !c.src;
    items.forEach((b) => { const on = b.dataset.id === cur; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    nav();
  }
  function mount(data) { view.textContent = ""; const d = mk("div", "rp"); d.setAttribute("data-kind", "replay"); d.setAttribute("data-spec", JSON.stringify(data)); view.appendChild(d); TR.scan(); view.classList.remove("load"); }
  function choose(id, fromList, keepScroll) {
    if (id === cur && view.firstChild) return; cur = id; label(); const my = ++token, c = byId[id];
    const b = items[c.k]; if (b && b.scrollIntoView && !fromList) { const r = box.getBoundingClientRect(), q = b.getBoundingClientRect(); if (rail) box.scrollBy({ left: q.left - r.left - (r.width - q.width) / 2, behavior: api.reduced ? "auto" : "smooth" }); else box.scrollBy({ top: q.top - r.top - (r.height - q.height) / 2, behavior: api.reduced ? "auto" : "smooth" }); }
    if (fromList && !rail && !keepScroll) { const y = head.getBoundingClientRect().top; if (y < 0 || y > innerHeight * 0.55) head.scrollIntoView({ behavior: api.reduced ? "auto" : "smooth", block: "start" }); }
    if (cache[id]) return mount(cache[id]);
    view.classList.add("load");
    fetch(base + id + ".json?v=" + S.v).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => { cache[id] = d; if (my === token) mount(d); })
      .catch(() => { if (my !== token) return; view.classList.remove("load"); view.innerHTML = '<p class="fnote bk-err">This trade could not be loaded. Check the connection and choose it again.</p>'; });
    api.say(`${c.tk}, ${c.w}, ${c.rs}`);
  }
  box.addEventListener("keydown", (e) => { const k = e.key, fwd = k === "ArrowRight" || k === "ArrowDown", back = k === "ArrowLeft" || k === "ArrowUp"; if (!fwd && !back) return; const i = place(), t = shown[i + (fwd ? 1 : -1)]; if (t) { choose(t.id, false, true); items[t.k].focus({ preventScroll: true }); } e.preventDefault(); });
  // the first replay is already on the page: keep its data for coming back to it
  const d0 = view.querySelector('[data-kind="replay"]'); if (d0) { try { cache[S.open] = JSON.parse(d0.getAttribute("data-spec")); } catch (e) {} }
  apply(); label();
  const b0 = items[byId[cur].k]; if (b0 && rail) requestAnimationFrame(() => { box.scrollLeft = Math.max(0, b0.offsetLeft - 12); });
});
