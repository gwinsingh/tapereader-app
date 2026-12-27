// 742 purchases sorted from best to worst; the best ones are taken away and the total falls under zero. data.v: result of each, in % of the account, sorted.
TR.custom("kristjan-kullamagi-towers", function (el, data, api) {
  var V = data.v, N = V.length, k = 0, W = 0, H = 0, wins = V.filter(function (v) { return v > 0; }), nw = wins.length, sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); }, loss = -sum(V.slice(nw)), gain = sum(wins);
  el.innerHTML = '<div class="kkt-pic"><svg aria-hidden="true"></svg><div class="kkt-read" aria-live="polite"></div></div>' +
    '<div class="kkt-bal"><p><span>What the winners left in made</span><b class="kkt-g"></b></p><div><i class="kkt-win"></i></div><p><span>What the ' + (N - nw) + ' losers cost</span><b>' + loss.toFixed(0) + '</b></p><div><i class="kkt-los"></i></div></div>' +
    '<label class="kkt-dial"><span>Best trades taken away: <b></b></span><input type="range" min="0" max="60" step="1" value="0"></label><div class="kkt-btn"></div>';
  var svg = el.querySelector("svg"), read = el.querySelector(".kkt-read"), dial = el.querySelector("input"), lab = el.querySelector(".kkt-dial b"), btns = el.querySelector(".kkt-btn"), win = el.querySelector(".kkt-win");
  el.querySelector(".kkt-los").style.width = 100 * loss / gain + "%";
  [[0, "None"], [2, "Best 2"], [10, "Best 10"], [23, "Best 23"], [37, "Best 37"]].forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[1]; b.setAttribute("data-n", p[0]); b.onclick = function () { set(p[0]); }; btns.appendChild(b); });
  dial.oninput = function () { set(+dial.value); };
  function path(a, b) { var s = "", w = W / N, z = H - 26, u = (z - 8) / V[0]; for (var i = a; i < b; i++) { var y = V[i] * u; s += "M" + (i * w).toFixed(2) + " " + z + "h" + w.toFixed(2) + "v" + (-(y > 0 ? Math.max(0.6, y) : Math.min(-1.5, y))).toFixed(2) + "h" + (-w).toFixed(2) + "z"; } return s; }
  function draw() { if (!W) return; svg.setAttribute("viewBox", "0 0 " + W + " " + H); var z = H - 26; svg.innerHTML = '<path class="kkt-off" d="' + path(0, k) + '"/><path class="kkt-on" d="' + path(k, nw) + '"/><path class="kkt-lo" d="' + path(nw, N) + '"/><text x="0" y="' + (z + 21) + '">' + nw + ' gains</text><text x="' + W + '" y="' + (z + 21) + '" text-anchor="end">' + (N - nw) + ' losses, nearly all under 0.6</text>'; }
  function set(n) {
    k = n; var t = sum(V.slice(k)), g = sum(V.slice(k, nw)), neg = t < 0; dial.value = k; lab.textContent = k + " of " + N; win.style.width = 100 * g / gain + "%"; el.querySelector(".kkt-g").textContent = g.toFixed(0);
    read.innerHTML = '<p class="kkt-big' + (neg ? " kkt-neg" : "") + '">' + (neg ? "−" : "+") + (Math.abs(t) < 1 ? Math.abs(t).toFixed(1) : Math.abs(t).toFixed(0)) + '</p><p>' + (k ? (neg ? "Without " + k + " trades the other " + (N - k) + " lose money." : "The other " + (N - k) + " trades still make money.") : "All " + N + " trades together, in percent of the account") + '</p>';
    [].forEach.call(btns.children, function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-n") === k)); }); draw();
  }
  api.size(function () { W = svg.parentNode.clientWidth; H = svg.parentNode.clientHeight; draw(); });
  set(0);
});
