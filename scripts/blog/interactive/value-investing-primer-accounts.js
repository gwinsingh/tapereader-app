// Three real statements and the questions they answer. data.s: [[title, note, [[id, name, amount, total?]]]]; data.q: [[question, answer, sentence, [ids]]]
TR.custom("value-investing-primer-accounts", function (el, data, api) {
  el.innerHTML = '<div class="vpa-q"></div><div class="vpa-a" aria-live="polite"><b></b><span></span></div><div class="vpa-s"></div>';
  var Q = el.querySelector(".vpa-q"), S = el.querySelector(".vpa-s"), R = {};
  data.s.forEach(function (s) { var d = document.createElement("div"); d.className = "vpa-p"; d.innerHTML = "<h4>" + s[0] + "</h4><small>" + s[1] + "</small>"; s[2].forEach(function (r) { var q = document.createElement("div"); q.className = "vpa-r" + (r[3] ? " vpa-t" : ""); q.innerHTML = "<span>" + r[1] + "</span><i>" + (r[2] < 0 ? "−" : "") + Math.abs(r[2]).toLocaleString("en-US") + "</i>"; R[r[0]] = q; d.appendChild(q); }); S.appendChild(d); });
  function pick(i) { var q = data.q[i]; el.querySelector(".vpa-a b").textContent = q[1]; el.querySelector(".vpa-a span").textContent = q[2]; Object.keys(R).forEach(function (k) { R[k].classList.toggle("vpa-on", q[3].indexOf(k) >= 0); }); [].forEach.call(S.children, function (d) { d.classList.toggle("vpa-off", !d.querySelector(".vpa-on")); }); [].forEach.call(Q.children, function (b, j) { b.setAttribute("aria-pressed", String(j === i)); }); }
  data.q.forEach(function (q, i) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = q[0]; b.onclick = function () { pick(i); }; Q.appendChild(b); }); pick(0);
});
