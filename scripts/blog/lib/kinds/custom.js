// A one-off interactive made for a single note: interactive/<module>.js (and .css) in the browser, mounted on this block.
// { "kind": "custom", "module": "livermore-ladder", "title": "…", "height": 420, "data": {…}, "alt": "what it shows, in one or two sentences", "table": { "head": […], "rows": [[…]] } }
const fs = require("fs"), path = require("path");
module.exports = {
  kind: "custom",
  render(s, H) {
    if (!/^[a-z0-9-]+$/.test(s.module || "")) throw new Error("custom: give a module name (letters, digits, hyphens)");
    if (!fs.existsSync(path.join(__dirname, "..", "..", "interactive", s.module + ".js"))) throw new Error(`custom: interactive/${s.module}.js does not exist`);
    if (!s.alt) throw new Error(`custom ${s.module}: "alt" is missing (what the figure shows, in words)`);
    return `<div class="cust" data-custom="${H.esc(s.module)}" data-spec="${H.esc(JSON.stringify(s.data || {}))}" style="min-height:${+s.height || 360}px" role="group" aria-label="${H.esc(s.alt)}"><noscript><p class="fnote">${H.inl(s.alt)}</p></noscript></div>${s.table ? H.dataTable(s.table.head, s.table.rows) : ""}`;
  },
  md: (s, H) => s.alt + (s.table ? "\n\n" + H.mdTable(s.table.head, s.table.rows) : ""),
};
