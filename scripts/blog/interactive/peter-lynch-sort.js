// Six boxes, seven companies: sort each one from what was known then, before its name and its future are shown.
// Facts and answers: chapter notes on One Up on Wall Street; five-year results: Yahoo Finance (research/edition2/peter-lynch/facts.md).
TR.custom("peter-lynch-sort", function (el, data, api) {
  var K = data.kinds, C = data.cards, i = 0, got = [], body = el.querySelector(".fbody") || el, box = document.createElement("div"); box.className = "pls"; body.appendChild(box);
  function esc(s) { return String(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function dots() { return '<ol class="pls-dots" aria-hidden="true">' + C.map(function (c, j) { return '<li class="' + (got[j] == null ? j === i ? "pls-now" : "" : got[j] === c.a ? "pls-hit" : "pls-miss") + '"></li>'; }).join("") + "</ol>"; }
  function show(focus) {
    if (i >= C.length) return finish(focus);
    var c = C[i], p = got[i], open = p != null;
    box.innerHTML = '<div class="pls-head"><span>Company ' + (i + 1) + " of " + C.length + "</span>" + dots() + '</div><div class="pls-card"><p class="pls-when">' + c.when + "</p><p class=\"pls-what\">" + (open ? c.name : c.what) + "</p><ul>" + c.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="pls-kinds" role="group" aria-label="Which kind is it?">' + K.map(function (k, j) { return '<button type="button" data-k="' + j + '"' + (open ? " disabled" : "") + ' class="' + (open ? j === c.a ? "pls-yes" : j === p ? "pls-no" : "pls-off" : "") + '"><b>' + k[0] + "</b><span>" + k[1] + "</span></button>"; }).join("") + "</div>" +
      (open ? '<div class="pls-after"><p><b>' + (p === c.a ? "Yes: " : c.own ? "The box here: " : "His box: ") + K[c.a][0].toLowerCase() + ".</b> " + esc(c.why) + '</p><p class="pls-res"><b>' + c.res + "</b><span>" + esc(c.after) + '</span></p></div><div class="pls-go"><button type="button" class="ibtn main" data-a="next">' + (i + 1 < C.length ? "Next company" : "See them together") + "</button></div>" : "");
    if (focus) { var n = box.querySelector(open ? "[data-a]" : ".pls-kinds button"); if (n) n.focus({ preventScroll: true }); }
  }
  function finish(focus) {
    var hit = got.filter(function (p, j) { return p === C[j].a; }).length;
    box.innerHTML = '<div class="pls-head"><span>' + hit + " of " + C.length + " in the same box</span>" + dots() + '</div><div class="pls-table">' + K.map(function (k, j) { return '<div><p><b>' + k[0] + "</b> " + k[2] + '</p><p class="pls-sell">' + k[3] + "</p>" + C.filter(function (c) { return c.a === j; }).map(function (c) { return '<p class="pls-line"><span>' + c.short + "</span><b>" + c.res + "</b></p>"; }).join("") + "</div>"; }).join("") + '</div><div class="pls-go"><button type="button" class="ibtn" data-a="again">Start again</button></div>';
    api.say(hit + " of " + C.length); if (focus) box.querySelector("[data-a]").focus({ preventScroll: true });
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var a = b.getAttribute("data-a");
    if (a === "next") { i++; show(true); } else if (a === "again") { i = 0; got = []; show(true); }
    else { got[i] = +b.getAttribute("data-k"); show(true); api.say((got[i] === C[i].a ? "Yes. " : C[i].own ? "The box here: " : "His box: ") + K[C[i].a][0] + ". " + C[i].res); }
  });
  show(false);
});
