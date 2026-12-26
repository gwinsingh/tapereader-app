// story: the picture stays, the steps scroll. Two veils and a band mark a stretch of the x axis; everything else is dimmed by class.
(function () {
  "use strict";
  TR.kind("story", function (el, spec, api) {
    var pic = el.querySelector(".st-pic"), inner = el.querySelector(".st-in"), list = el.querySelector(".st-steps"), steps = [].slice.call(list.children), F = spec.f, now = -1, seenW = 0, seenH = 0, side = false, picH = 0;
    var veils = [].map.call(inner.querySelectorAll(".plot"), function (p) {
      function add(c) { var d = document.createElement("div"); d.className = c; d.setAttribute("aria-hidden", "true"); p.appendChild(d); return d; }
      return { a: add("st-veil l"), b: add("st-veil r"), band: add("st-band") };
    });
    var levels = [].slice.call(inner.querySelectorAll(".lv")), pins = [].slice.call(inner.querySelectorAll(".mk,.tm,.tr,.snote,.line .dot")), lastL = 0, lastR = 100;
    // every element that some step dims, with the steps that keep it
    var groups = {};
    F.forEach(function (f) { ((f && f.dim) || []).forEach(function (d) { if (!groups[d.q]) groups[d.q] = [].slice.call(inner.querySelectorAll(d.q)); }); });
    Object.keys(groups).forEach(function (q) { groups[q].forEach(function (e) { e.classList.add("st-part"); }); });
    pins.forEach(function (e) { e.classList.add("st-part"); });
    function kept(d, e, i) { return d.c ? d.c.some(function (c) { return e.classList.contains(c); }) : d.i.indexOf(d.m ? i % d.m : i) >= 0; }
    function show(k) {
      if (k === now) return; now = k;
      steps.forEach(function (li, i) { li.classList.toggle("now", i === k); li.classList.toggle("was", i < k); });
      var f = F[k] || {}, on = f.l != null;
      if (on) { lastL = f.l; lastR = f.r; }
      veils.forEach(function (v) {
        v.a.style.width = on ? f.l + "%" : "0%"; v.b.style.width = on ? 100 - f.r + "%" : "0%";
        v.band.style.left = lastL + "%"; v.band.style.width = lastR - lastL + "%"; v.band.style.opacity = on ? 1 : 0;
      });
      pins.forEach(function (e) { var x = parseFloat(e.style.left); e.classList.toggle("st-dim", on && (x < f.l - 0.3 || x > f.r + 0.3)); });
      // a price level that runs through the lit stretch keeps its name readable above the veil
      levels.forEach(function (e) { var a = parseFloat(e.style.left) || 0, b = 100 - (parseFloat(e.style.right) || 0); e.classList.toggle("st-up", on && b > f.l && a < f.r); });
      Object.keys(groups).forEach(function (q) { var d = (f.dim || []).filter(function (g) { return g.q === q; })[0]; groups[q].forEach(function (e, i) { e.classList.toggle("st-dim", !!d && !kept(d, e, i)); }); });
    }
    function layout(force) {
      var w = el.clientWidth, vh = window.innerHeight; if (!w) return;
      if (!force && Math.abs(w - seenW) < 2 && Math.abs(vh - seenH) < 140) return; // a phone's address bar must not move the text
      seenW = w; seenH = vh; side = w >= 720;
      el.classList.toggle("st-side", side); el.classList.toggle("st-top", !side);
      inner.style.zoom = ""; picH = pic.offsetHeight;
      var most = side ? vh - 24 : vh * 0.6;
      if (picH > most) { inner.style.zoom = Math.max(0.7, most / picH).toFixed(3); picH = pic.offsetHeight; }
      var free = side ? vh : vh - picH;
      el.style.setProperty("--st-top", (side ? Math.max(12, Math.round((vh - picH) / 2)) : 0) + "px");
      el.style.setProperty("--st-step", Math.round(side ? Math.max(230, vh * 0.52) : Math.max(170, free * 0.64)) + "px");
      el.style.setProperty("--st-end", Math.round(side ? picH : free * 0.55) + "px");
      track();
    }
    function track() {
      var r = el.getBoundingClientRect(), vh = window.innerHeight; if (r.bottom < -200 || r.top > vh + 200) { if (now < 0) show(0); return; }
      var line = side ? vh * 0.5 : picH + (vh - picH) * 0.72, k = 0;
      steps.forEach(function (li, i) { var b = li.getBoundingClientRect(); if (b.top + (side ? Math.min(40, b.height * 0.15) : 0) < line) k = i; });
      show(k);
    }
    var raf = 0; function soon() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; track(); }); }
    window.addEventListener("scroll", soon, { passive: true });
    steps.forEach(function (li) { new IntersectionObserver(track, { threshold: [0, 0.5, 1] }).observe(li); }); // also when the page jumps without a frame
    window.addEventListener("resize", function () { layout(false); });
    new ResizeObserver(function () { if (Math.abs(pic.offsetHeight - picH) > 3) layout(true); else layout(false); }).observe(pic);
    layout(true);
    if (!api.still()) requestAnimationFrame(function () { el.classList.add("live"); }); // transitions only after the first state is in place
  });
})();
