// Shared by every interactive figure and cover scene. No dependencies.
//   TR.kind(name, fn)      fn(el, spec, api) runs once for each block [data-kind="name"] (spec from its data-spec)
//   TR.custom(name, fn)    the same for one-off modules: figures [data-custom="name"] and covers [data-cover="name"]
// api: { reduced, t, theme(), onTheme(fn), loop(fn), size(fn), canvas(), drag(el, handlers), fmt, rng(seed), say(text) }
//   ?t=6 in the address freezes every loop at six seconds: use it for screenshots.
(function () {
  "use strict";
  var W = window, D = document, root = D.documentElement, kinds = {}, customs = {}, ready = false, themeFns = [];
  var q = /[?&]t=([\d.]+)/.exec(location.search), FT = q ? +q[1] : null;
  var mq = W.matchMedia("(prefers-reduced-motion: reduce)");
  function css(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function theme() {
    var dark = (root.getAttribute("data-theme") || (W.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    return { dark: dark, page: css("--page"), surface: css("--surface"), ink: css("--ink"), ink2: css("--ink2"), muted: css("--muted"), line: css("--line"), axis: css("--axis"),
      accent: css("--note") || css("--accent"), blue: css("--s1"), orange: css("--s2"), green: css("--s3"), neg: css("--neg"), good: css("--good"), up: "#ffffff", down: "#131722" };
  }
  function changed() { themeFns.forEach(function (f) { try { f(theme()); } catch (e) { console.error(e); } }); }
  new MutationObserver(changed).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  W.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", changed);
  function rng(seed) { var s = seed | 0; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function group(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function fmt(v, unit, o) { // fmt(1234.5,"$") → $1,235   fmt(-3.2,"%",{sign:1}) → −3.2%
    o = o || {}; if (v == null || isNaN(v)) return "n/a"; unit = unit || "";
    var a = Math.abs(v), d = o.dp != null ? o.dp : a >= 100 ? 0 : a >= 1 ? 1 : 2, pre = /^[$£€]/.test(unit) ? unit[0] : "", post = pre ? unit.slice(1) : unit, k = "";
    if (o.short) { if (a >= 1e9) { a /= 1e9; k = "bn"; } else if (a >= 1e6) { a /= 1e6; k = "m"; } if (k) d = a >= 100 ? 0 : a >= 10 ? 1 : 2; }
    var s = a.toFixed(d).split("."); s[0] = group(s[0]); s = s.join("."); if (o.trim !== false && s.indexOf(".") > 0) s = s.replace(/\.?0+$/, "");
    return (v < 0 && +a.toFixed(d) !== 0 ? "−" : o.sign && v > 0 ? "+" : "") + pre + s + k + (post.length > 2 ? " " + post : post);
  }
  var live; function say(text) { if (!live) { live = D.createElement("div"); live.className = "sr"; live.setAttribute("aria-live", "polite"); D.body.appendChild(live); } live.textContent = text; }
  function makeApi(el) {
    var vis = false, fns = [], raf = 0, clock = 0, last = 0, sizers = [];
    function tick(now) { raf = 0; if (!vis || D.hidden) { last = 0; return; } var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; clock += dt; api.t = clock; fns.forEach(function (f) { f(clock, dt); }); raf = requestAnimationFrame(tick); }
    function wake() { if (!raf && fns.length && FT === null && !mq.matches) { last = 0; raf = requestAnimationFrame(tick); } }
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis) wake(); }, { rootMargin: "80px" }).observe(el);
    D.addEventListener("visibilitychange", wake);
    var api = {
      t: FT || 0, frozen: FT, theme: theme, fmt: fmt, rng: rng, say: say,
      get reduced() { return mq.matches; },
      onTheme: function (f) { themeFns.push(f); },
      // f(t, dt) every frame while the block is on screen; once, at a rest moment (default 4 s), when motion is off or ?t= is set
      loop: function (f, rest) { fns.push(f); if (FT !== null || mq.matches) { api.t = FT !== null ? FT : rest == null ? 4 : rest; f(api.t, 0); } else wake(); },
      still: function () { return FT !== null || mq.matches; },
      size: function (f) { sizers.push(f); var w0 = -1, h0 = -1; new ResizeObserver(function () { var w = el.clientWidth, h = el.clientHeight; if (Math.abs(w - w0) < 1 && Math.abs(h - h0) < 1) return; w0 = w; h0 = h; f(w, h); if (FT !== null || mq.matches) fns.forEach(function (g) { g(api.t, 0); }); }).observe(el); },
      canvas: function () { // a canvas that fills the block; c.g is ready in CSS pixels after every api.size call
        var c = D.createElement("canvas"); c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; el.insertBefore(c, el.firstChild); if (getComputedStyle(el).position === "static") el.style.position = "relative";
        c.g = c.getContext("2d"); api.size(function (w, h) { var r = Math.min(2, W.devicePixelRatio || 1); c.width = Math.round(w * r); c.height = Math.round(h * r); c.g.setTransform(r, 0, 0, r, 0, 0); }); return c; },
      // drag(el, {start,move,end,near}) with x, y in pixels inside el; a mostly vertical swipe scrolls the page unless near(x, y) says the grab is on the handle
      drag: function (t, h) {
        var id = null, sx, sy, on = false; t.style.touchAction = "pan-y";
        function at(e) { var r = t.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
        t.addEventListener("pointerdown", function (e) { if (e.button) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; on = e.pointerType === "mouse"; var p = at(e); if (h.near && !h.near(p[0], p[1]) && h.only) { id = null; return; } if (on) { t.setPointerCapture(id); h.start && h.start(p[0], p[1], e); } });
        t.addEventListener("pointermove", function (e) { if (e.pointerId !== id) return; var p = at(e); if (!on) { var dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy); if (dx < 6 && dy < 6) return; if (dy > dx && !(h.near && h.near(p[0], p[1]))) { id = null; return; } on = true; try { t.setPointerCapture(id); } catch (_) {} h.start && h.start(p[0], p[1], e); } h.move && h.move(p[0], p[1], e); });
        ["pointerup", "pointercancel"].forEach(function (n) { t.addEventListener(n, function (e) { if (e.pointerId !== id) return; var p = at(e); if (on || n === "pointerup") h.end && h.end(p[0], p[1], e, !on); id = null; on = false; }); });
      },
    };
    return api;
  }
  function mount(el, fn) { if (el.__tr) return; el.__tr = 1; var spec = {}; try { spec = JSON.parse(el.getAttribute("data-spec") || "{}"); } catch (e) { console.error(e); } el.classList.add("on"); try { fn(el, spec, makeApi(el)); } catch (e) { el.classList.remove("on"); console.error(e); } }
  function scan() {
    D.querySelectorAll("[data-kind]").forEach(function (el) { var f = kinds[el.getAttribute("data-kind")]; if (f) mount(el, f); });
    D.querySelectorAll("[data-custom],[data-cover]").forEach(function (el) { var f = customs[el.getAttribute("data-custom") || el.getAttribute("data-cover")]; if (f) mount(el, f); });
  }
  W.TR = { kind: function (n, f) { kinds[n] = f; if (ready) scan(); }, custom: function (n, f) { customs[n] = f; if (ready) scan(); }, fmt: fmt, rng: rng, theme: theme, scan: function () { if (ready) scan(); } };
  function go() { ready = true; scan(); }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", go); else go();
})();
