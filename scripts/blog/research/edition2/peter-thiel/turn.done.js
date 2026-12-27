const fs=require("fs"),path=require("path"),B=path.join(__dirname,"..","..","..");
const old=fs.readFileSync(__dirname+"/before-reader-first.md","utf8").replace(/\r\n/g,"\n");
const figs=old.match(/```figure[\s\S]*?```/g),folds=old.match(/^> \[!(more|evidence)\][^\n]*\n(?:>[^\n]*\n?)*/gm).map(x=>x.trimEnd());
const used=new Set();
const fig=t=>{const r=figs.filter(x=>x.includes('"title": "'+t));if(r.length!==1)throw t;used.add(r[0]);return r[0];};
const fold=(t,extra)=>{const r=folds.filter(x=>x.split("\n")[0].includes(t));if(r.length!==1)throw t;used.add(r[0]);if(!extra)return r[0];const l=r[0].split("\n");return l[0]+"\n"+extra.trim().split("\n").map(x=>("> "+x).trimEnd()).join("\n")+"\n>\n"+l.slice(1).join("\n");};
const table=old.match(/^\| Date \| What he said[\s\S]*?\n\n/m)[0].trim();
let front=old.match(/^---[\s\S]*?\n---\n/)[0];
front=front.replace(/^updated:.*$/m,"updated: 2026-12-27").replace(/^summary:.*$/m,"summary: Backs companies he expects to own their market. His hedge fund saw the housing bust coming and still lost 65% from its peak. How to be early and survive it.")
.replace(/^hook:.*$/m,m=>m+"\nfit: Private companies, once macro · years to decades · unpopular views · investors, and traders who are often early\nproof: Sales of Facebook and Palantir shares are on file. Clarium's returns come from the press. Founders Fund's figures are the firm's own, before fees.");
const text=fs.readFileSync(__dirname+"/turn.txt","utf8").replace(/\r\n/g,"\n").replace(/^@@fig (.*)$/gm,(_,t)=>fig(t)).replace(/^@@table$/m,()=>table).replace(/^@@fold ([^\n]*)\n(?:<<\n([\s\S]*?)\n>>\n)?/gm,(_,t,e)=>fold(t,e)+"\n");
[...figs,...folds].filter(x=>!used.has(x)).forEach(x=>console.log("UNUSED",x.slice(0,120)));
fs.writeFileSync(B+"/posts/2026-11-29-peter-thiel.md",front+"\n"+text.trim()+"\n");
