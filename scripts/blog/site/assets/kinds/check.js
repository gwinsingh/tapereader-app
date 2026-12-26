// check: one question at a time. The reader commits, then the true answer is set beside the guess.
(function () {
  "use strict";
  var uid = 0;
  function mk(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function dp(v) { return (String(+(+v).toFixed(6)).split(".")[1] || "").length; }
  TR.kind("check", function (el, S, api) {
    var L = S.i, cards = [], pips = [], id = "ck" + ++uid;
    var head = mk("div", "ck-pips"); if (L.length > 1) { head.setAttribute("aria-label", "Questions"); head.setAttribute("role", "group"); el.appendChild(head); }
    L.forEach(function (it, k) {
      var p = mk("button", "ck-pip", String(k + 1)); p.type = "button"; p.disabled = k > 0; p.setAttribute("aria-label", "Question " + (k + 1)); p.addEventListener("click", function () { go(k); }); head.appendChild(p); pips.push(p);
      var c = mk("div", "ck-card"), q = mk("p", "ck-q", it.q); q.id = id + "q" + k; q.tabIndex = -1; c.appendChild(q); c.hidden = true; el.appendChild(c); cards.push(c); (it.o ? choose : slide)(it, c, k, q.id);
    });
    function go(k, focus) { cards.forEach(function (c, i) { c.hidden = i !== k; }); pips.forEach(function (p, i) { if (i === k) p.setAttribute("aria-current", "true"); else p.removeAttribute("aria-current"); }); if (focus) cards[k].querySelector(".ck-q").focus({ preventScroll: true }); }
    function finish(it, c, k, line) { // the reason, and the way on
      var w = mk("div", "ck-why", "<p>" + it.w + "</p>"); c.appendChild(w); c.classList.add("done"); pips[k].classList.add("done");
      if (k < L.length - 1) { pips[k + 1].disabled = false; var r = mk("div", "irow"), b = mk("button", "ibtn main", "Next question"); b.type = "button"; b.addEventListener("click", function () { go(k + 1, true); var t = el.getBoundingClientRect().top; if (t < 0) window.scrollBy({ top: t - 20, behavior: api.reduced ? "auto" : "smooth" }); }); r.appendChild(b); c.appendChild(r); }
      api.say(line + " " + w.textContent);
    }
    function choose(it, c, k, lab) {
      var box = mk("div", "ck-opts"), bs = it.o.map(function (o, i) {
        var b = mk("button", "ck-opt", "<span>" + o + "</span><em></em>"); b.type = "button"; b.addEventListener("click", function () {
          if (c.classList.contains("done")) return; var right = i === it.a;
          bs.forEach(function (x, j) { x.setAttribute("aria-disabled", "true"); x.classList.add(j === it.a ? "true" : j === i ? "mine" : "rest"); var e = x.querySelector("em"); e.textContent = j === it.a ? (right ? "your guess, and the answer" : "the answer") : j === i ? "your guess" : ""; });
          finish(it, c, k, right ? "Your guess is the answer." : "The answer: " + bs[it.a].querySelector("span").textContent + ".");
        }); box.appendChild(b); return b;
      });
      box.setAttribute("role", "group"); box.setAttribute("aria-labelledby", lab); c.appendChild(box);
    }
    function slide(it, c, k, lab) {
      var d = Math.max(dp(it.st), dp(it.min)), f = function (v, a) { return api.fmt(v, it.u, { dp: a ? Math.max(d, dp(v)) : d, trim: false }); }, mid = it.min + Math.round((it.max - it.min) / 2 / it.st) * it.st;
      var big = mk("div", "ck-big", '<output>?</output><small>your guess</small>'), out = big.querySelector("output"), wrap = mk("div", "ck-track"), inp = mk("input");
      inp.type = "range"; inp.min = it.min; inp.max = it.max; inp.step = it.st; inp.value = mid; inp.setAttribute("aria-labelledby", lab);
      var bar = mk("div", "ck-bar", '<i class="gap"></i><i class="truth"></i><i class="mine"></i>'); wrap.appendChild(bar); wrap.appendChild(inp);
      var ends = mk("div", "ck-ends", "<span>" + f(it.min) + "</span><span>" + f(it.max) + "</span>"), row = mk("div", "irow"), b = mk("button", "ibtn main", "Show the answer"); b.type = "button"; b.disabled = true; row.appendChild(b);
      [big, wrap, ends, row].forEach(function (x) { c.appendChild(x); });
      function pct(v) { return ((v - it.min) / (it.max - it.min)) * 100; }
      function touch() { out.textContent = f(+inp.value); inp.setAttribute("aria-valuetext", f(+inp.value)); bar.style.setProperty("--g", pct(+inp.value) / 100); wrap.classList.add("set"); b.disabled = false; }
      bar.style.setProperty("--g", 0.5); inp.addEventListener("input", touch); inp.addEventListener("pointerup", touch); inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !b.disabled) b.click(); else if (e.key === " ") touch(); });
      b.addEventListener("click", function () {
        var v = +inp.value, same = Math.abs(v - it.a) <= it.st / 2; inp.disabled = true; row.remove();
        big.innerHTML = "<div><output>" + f(v) + "</output><small>your guess</small></div><div class=\"tr\"><output>" + f(it.a, true) + "</output><small>the answer</small></div>"; c.classList.add("num");
        bar.style.setProperty("--a", pct(v) / 100); bar.getBoundingClientRect(); wrap.classList.add("open"); bar.style.setProperty("--a", pct(it.a) / 100); bar.style.setProperty("--l", Math.min(pct(v), pct(it.a)) / 100); bar.style.setProperty("--w", Math.abs(pct(v) - pct(it.a)) / 100);
        finish(it, c, k, (same ? "Your guess is right. " : "Your guess: " + f(v) + ". ") + "The answer: " + f(it.a, true) + ".");
      });
    }
    go(0);
  });
})();
