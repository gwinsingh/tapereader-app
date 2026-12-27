// one-time and DONE: the post was edited by hand afterwards. Do not run again.
process.exit(0);
const fs=require("fs"),P=__dirname+"/",old=fs.readFileSync(P+"before-reader-first.md","utf8").replace(/\r\n/g,"\n");
const figs=old.match(/```figure[\s\S]*?```/g),folds=old.match(/^> \[!\w+\] [^\n]*\n(?:>[^\n]*(?:\n|$))*/gm);
const used=new Set();
const fig=t=>{const x=figs.filter(f=>f.includes('"title": "'+t+'"'));if(x.length!==1)throw t;used.add(t);return x[0]};
const fold=t=>{const x=folds.filter(f=>f.split("\n")[0].endsWith("] "+t));if(x.length!==1)throw t;used.add(t);return x[0].trimEnd()};
let b=fs.readFileSync(P+"reader-first.tmpl.md","utf8").replace(/\r\n/g,"\n").replace(/\{\{FIG:(.*?)\}\}/g,(m,t)=>fig(t)).replace(/\{\{FOLD:(.*?)\}\}/g,(m,t)=>fold(t)).replace("{{TESTS}}",()=>fold("Four tests for a trade log, with the number to beat").split("\n").slice(1).join("\n"));
b=b.replace("> \"Being wrong is acceptable, but staying wrong is totally unacceptable\" (Schwager, p. 177). He is against","> He is against");
console.log(figs.length,folds.length,used.size);
let fm=old.match(/^---\n[\s\S]*?\n---\n/)[0];
const set=(k,v)=>fm=fm.replace(new RegExp("^"+k+": .*$","m"),()=>k+": "+v);
set("title",'"Mark Minervini: strong stocks, quiet charts, small losses"');set("updated","2026-12-27");
set("summary","Waits for a strong stock to go quiet, buys as it wakes, and plans to be out at a loss of about 5%. His rules, his best year, and what selling half really costs.");
set("hook","He says he is right only about half the time. In 2021 he won a trading contest with a gain of 334.8%. His rules for the losers are the part to copy.\nfit: US growth stocks · days to weeks, sometimes longer · breakouts from quiet charts · swing traders\nproof: The organiser of the US Investing Championship published +334.8% for 2021 and confirms first place in 1997. All other figures are his own.");
fs.writeFileSync(P+"../../../posts/2026-11-29-mark-minervini.md",fm+"\n"+b.trimStart());
