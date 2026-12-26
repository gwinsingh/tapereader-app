// Interactive figure kinds, one module per file in this folder. A module exports:
//   kind      the name used in a post's figure block
//   render    (spec, H) → HTML that already makes sense without JavaScript
//   md        (spec, H) → the plain-text version for the vault
//   uses      (optional) names of other kinds whose script the page needs as well
// The browser half is site/assets/kinds/<kind>.js (and .css); build.js adds them only to pages that use the kind.
const fs = require("fs"), path = require("path");
const all = {};
fs.readdirSync(__dirname).filter((f) => /\.js$/.test(f) && f !== "index.js" && f[0] !== "_").forEach((f) => {
  const m = require("./" + f);
  if (!m.kind || !m.render || !m.md) throw new Error(`lib/kinds/${f}: export kind, render and md`);
  all[m.kind] = m;
});
module.exports = all;
