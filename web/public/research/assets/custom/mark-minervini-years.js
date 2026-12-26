// 44 years of trading, one square each, coloured by who stands behind the result. data.k: [[from, to, class, text]], in order.
TR.custom("mark-minervini-years", function (el, data, api) {
  var K = data.k, CL = data.classes, Y = [], sel = data.start; K.forEach(function (r) { for (var y = r[0]; y <= r[1]; y++) Y.push([y, r[2], r[3], r[4] || ""]); });
  el.innerHTML = '<div class="mmy-grid" role="group" aria-label="Years 1983 to 2026"></div><div class="mmy-read" aria-live="polite"></div><ul class="mmy-key"></ul>'; var g = el.querySelector(".mmy-grid"), out = el.querySelector(".mmy-read");
  Y.forEach(function (r) { var b = document.createElement("button"); b.type = "button"; b.className = "mmy-c-" + r[1]; b.innerHTML = "<span>" + r[0] + "</span>" + (r[3] ? "<b>" + r[3] + "</b>" : ""); b.setAttribute("aria-label", r[0] + ": " + CL[r[1]]); b.onclick = function () { show(r[0]); }; b.onfocus = b.onmouseenter = function () { show(r[0]); }; g.appendChild(b); });
  Object.keys(CL).forEach(function (c) { var n = Y.filter(function (r) { return r[1] === c; }).length, li = document.createElement("li"); li.innerHTML = '<i class="mmy-c-' + c + '"></i>' + CL[c] + " <b>" + n + "</b>"; el.querySelector(".mmy-key").appendChild(li); });
  function show(y) { sel = y; var i = y - Y[0][0], r = Y[i]; out.innerHTML = "<b>" + y + "</b> " + r[2]; [].forEach.call(g.children, function (b, k) { b.setAttribute("aria-pressed", String(k === i)); }); }
  show(sel);
});
