// A sheet to print. data: { title, lead?, rows: [[line, how or support, [[slug, link text]]?]], split?: { at, text }, foot }
// "Print this sheet" puts a copy of the sheet alone on the paper; the rest of the page stays off it.
TR.custom("trader-styles-synthesis-card", function (el, d, api) {
  function body(links) {
    var h = "<ol>"; d.rows.forEach(function (r, i) {
      if (d.split && d.split.at === i) h += '</ol><p class="tsc-l">' + d.split.text + '</p><ol start="' + (i + 1) + '">';
      h += "<li><b>" + r[0] + "</b> <span>" + r[1] + (links && r[2] ? " " + r[2].map(function (x) { return '<a href="/research/' + x[0] + '">' + x[1] + "</a>"; }).join(", ") : "") + "</span></li>"; });
    return (d.lead ? '<p class="tsc-l">' + d.lead + "</p>" : "") + h + '</ol><p class="tsc-f">' + d.foot + "</p>";
  }
  el.innerHTML = '<div class="tsc-c">' + body(true) + '</div><button type="button" class="ibtn tsc-p">Print this sheet</button>';
  el.querySelector(".tsc-p").onclick = function () {
    var root = document.documentElement, p = document.createElement("div"); p.className = "tsc-paper"; p.innerHTML = "<h1>" + d.title + "</h1>" + body(false) + "<p class=tsc-f>tapereader.us/research/trader-styles-synthesis. A study of trading methods, not advice.</p>";
    document.body.appendChild(p); root.classList.add("tsc-on");
    function off() { root.classList.remove("tsc-on"); if (p.parentNode) p.parentNode.removeChild(p); window.removeEventListener("afterprint", off); }
    window.addEventListener("afterprint", off); window.print();
  };
});
