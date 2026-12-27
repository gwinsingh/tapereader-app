// The nineteen profiles, grouped by who stands behind the main record. data.g: [[title, note, [[name, slug, claim, who]]]]
TR.custom("investor-styles-method-board", function (el, data, api) {
  var G = data.g, cur = data.first || [0, 0];
  el.innerHTML = G.map(function (g, i) { return '<section class="ismb-g ismb-' + i + '"><h4><b>' + g[2].length + "</b> " + g[0] + '</h4><div class="ismb-c" role="group" aria-label="' + g[0] + '">' + g[2].map(function (p, j) { return '<button type="button" data-g="' + i + '" data-p="' + j + '">' + p[0] + "</button>"; }).join("") + "</div></section>"; }).join("") + '<div class="ismb-card" aria-live="polite"></div>';
  var card = el.querySelector(".ismb-card");
  function show() {
    var p = G[cur[0]][2][cur[1]]; card.className = "ismb-card ismb-" + cur[0];
    card.innerHTML = "<b>" + p[0] + "</b><p>" + p[2] + "</p><p><i>Who stands behind it</i> " + p[3] + '</p><a href="/research/' + p[1] + '">Read the note</a>';
    [].forEach.call(el.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.g === cur[0] && +b.dataset.p === cur[1])); });
  }
  el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; cur = [+b.dataset.g, +b.dataset.p]; show(); var r = card.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) card.scrollIntoView({ block: "nearest", behavior: api.reduced ? "auto" : "smooth" }); });
  show();
});
