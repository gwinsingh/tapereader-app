// one-off: builds the reader-first version from turn.tpl.md and the untouched blocks of before-reader-first.md. Run once; afterwards the post is the source.
const fs=require("fs"),old=fs.readFileSync(__dirname+"/before-reader-first.md","utf8").replace(/\r\n/g,"\n");let t=fs.readFileSync(__dirname+"/turn.tpl.md","utf8").replace(/\r\n/g,"\n");
const need=(x,n)=>{if(!x)throw Error("missing "+n);return x};
const figs=old.match(/```figure[\s\S]*?```/g),fig=n=>need(figs.find(f=>f.includes('"title": "'+n+'"')),n);
const fold=n=>{const i=old.indexOf("] "+n+"\n");need(i>0,n);const s=old.lastIndexOf("\n",i)+1;return old.slice(s).match(/^(?:>[^\n]*\n)+/)[0].trimEnd()};
const between=(a,b)=>{const i=old.indexOf(a);need(i>=0,a);return old.slice(i,old.indexOf(b,i)).trimEnd()};
let r=fig("Own Berkshire from June 1998");const sw=(a,b)=>{need(r.includes(a),a);r=r.replace(a,()=>b)};
sw('"q": "The index is at a record and this holding has lost a year and a half. What now?", "options": ["Sell and buy the index", "Hold", "Buy more"]','"q": "The index is at a record. This share is 31% below its price of June 1998. Leave, or stay?", "options": ["Leave, and buy the index", "Stay", "Buy more"]');
sw('about half the 1998 high."','about half the 1998 high. He stayed as he was: no technology shares, and a D for his own work."');
t=t.replace("{{COVER}}",()=>between("accent:","vault:")+"\n"+old.match(/^vault:.*$/m)[0]).replace("{{MEMO}}",()=>between("> [!memo]","\n\n> [!short]")).replace("{{REPLAY}}",()=>r).replace("{{MISTAKES}}",()=>between("| What he bought | Paid","\n\nDexter")).replace("{{ESTATE}}",()=>between("On 21 December 2026 his three","\n\n> [!more] The portfolio"));
t=t.replace(/\{\{FIG:(.*?)\}\}/g,(m,n)=>fig(n)).replace(/\{\{FOLD:(.*?)\}\}/g,(m,n)=>fold(n));
fs.writeFileSync(__dirname+"/../../../posts/2026-11-23-warren-buffett.md",t);
