const fs = require("fs"), f = __dirname + "/../../../interactive/martin-luk-stop.js"; let s = fs.readFileSync(f, "utf8");
const i = s.indexOf("  function show() {"), j = s.indexOf("  api.size(show); show();");
if (i < 0 || j < 0) throw new Error("markers");
const show = `  function show() {
    var c = calc(stop, risk), MAX = 350, w = function (p) { return (Math.min(p, MAX) / MAX * 100).toFixed(2) + "%"; }, long = c.pos >= 190;
    is.value = stop; ir.value = risk; $(".mls-sv").textContent = n(stop, 1) + "%"; $(".mls-rv").textContent = n(risk, 1) + "%";
    [].forEach.call(btn.children, function (b, k) { b.setAttribute("aria-pressed", String(k === pre)); });
    $(".mls-out").innerHTML =
      '<div class="mls-tile"><b>' + n(c.pos) + '%</b><span>of the account in one position' + (c.pos > 100 ? ", so partly with borrowed money" : "") + "</span></div>" +
      '<div class="mls-tile"><b>' + n(c.r25) + ' ×</b><span>the risk, if the stock moves 25% his way: ' + n(c.pay25) + "% on the account</span></div>" +
      '<div class="mls-tile mls-bad"><b>−' + n(c.gap20) + '%</b><span>of the account, if it opens 20% against him: ' + n(c.gapR) + " times the planned loss. No stop controls this number</span></div>";
    // the picture: the account as one bar, the position as a bar on the same scale (the track is 350% of the account wide; no script measures anything)
    var lab = "The position" + (c.pos > 100 ? ": " + n(c.pos - 100) + "% borrowed" : "");
    $(".mls-pic").innerHTML = '<div class="mls-scale">' + [100, 200, 300].map(function (p) { return '<span style="left:' + w(p) + '">' + p + "%</span>"; }).join("") + "</div>" +
      '<div class="mls-track"><i class="mls-acc" style="width:' + w(100) + '"><em>The account</em></i></div>' +
      '<div class="mls-track"><i class="mls-pos" style="width:' + w(c.pos) + '">' + (c.pos > 100 ? '<u style="left:' + (100 / Math.min(c.pos, MAX) * 100).toFixed(2) + '%"></u>' : "") + (long ? "<em>" + lab + "</em>" : "") + "</i>" + (long ? "" : "<em>" + lab + "</em>") + "</div>";
    $(".mls-say").textContent = pre >= 0 ? PRE[pre][3] : c.pos > 100 ? "At this size a second such position cannot be opened without borrowing more." : c.gap20 >= 5 ? "The planned loss is " + n(risk, 1) + "%. One bad opening is " + n(c.gapR) + " planned losses at once." : "A wide stop makes a small position. The price is the pay: " + n(c.r25) + " times the risk on a 25% move.";
    api.say("Position " + n(c.pos) + " percent of the account. A 25 percent move pays " + n(c.r25) + " times the risk. An opening 20 percent against it costs " + n(c.gap20) + " percent of the account.");
  }
`;
s = s.slice(0, i) + show + "  show();\n});\n";
fs.writeFileSync(f, s);
const cssf = __dirname + "/../../../interactive/martin-luk-stop.css"; let c = fs.readFileSync(cssf, "utf8");
const a = c.split("\n").findIndex((l) => l.startsWith(".mls-pic svg")), b = c.split("\n").findIndex((l) => l.startsWith(".mls-acc"));
if (a < 0 || b < 0) throw new Error("css markers");
const L = c.split("\n");
L.splice(a, b - a + 1,
  ".mls-pic { position: relative; padding-top: 22px; background: linear-gradient(to right, transparent calc(28.571% - 1px), var(--axis) calc(28.571% - 1px), var(--axis) 28.571%, transparent 28.571%, transparent calc(57.143% - 1px), var(--axis) calc(57.143% - 1px), var(--axis) 57.143%, transparent 57.143%, transparent calc(85.714% - 1px), var(--axis) calc(85.714% - 1px), var(--axis) 85.714%, transparent 85.714%) 0 20px / 100% calc(100% - 20px) no-repeat; }",
  ".mls-scale { position: absolute; top: 0; left: 0; right: 0; height: 18px; } .mls-scale span { position: absolute; transform: translateX(-100%); padding-right: 4px; font: 500 13px/18px var(--sans); color: var(--ink2); }",
  ".mls-track { display: flex; align-items: center; gap: 7px; height: 20px; margin: 5px 0; } .mls-track i { position: relative; flex: none; height: 18px; min-width: 3px; border-radius: 3px; overflow: hidden; font-style: normal; } .mls-track em { font: 600 13px/18px var(--sans); font-style: normal; color: var(--ink2); white-space: nowrap; } .mls-track i em { position: absolute; left: 6px; top: 0; color: var(--page); }",
  ".mls-acc { background: var(--ink2); } .mls-pos { background: var(--note, var(--accent)); } .mls-pos u { position: absolute; top: 0; bottom: 0; right: 0; background: repeating-linear-gradient(135deg, transparent 0 4px, color-mix(in srgb, var(--page) 40%, transparent) 4px 7px); }");
fs.writeFileSync(cssf, L.join("\n")); console.log("stop module: picture in CSS, no size callback");
