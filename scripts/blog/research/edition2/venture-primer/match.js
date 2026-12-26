// Pass 2: match the list to the bars, follow ticker changes, find split jumps. Output: data/match.json plus a report.
const fs=require("fs"),p=require("path");const D=JSON.parse(fs.readFileSync(p.join(__dirname,"data/scan.json"))),days=D.days,N=days.length;
const ix={};days.forEach((d,i)=>ix[d]=i);const list=JSON.parse(fs.readFileSync(p.join(__dirname,"data/ipoage.json"))).slice(1).filter(x=>x.A>="20160101"&&x.A<"20270101"&&x.F==="1"&&x.E!=="2");
const firsts={};for(const s in D.seen){const e=D.seen[s];(firsts[e[0]]=firsts[e[0]]||[]).push([s,e[1],e[2]]);for(const g of e[6]||[])(firsts[g[2]]=firsts[g[2]]||[]).push([s,g[3],0,"gap"]);}
const out=[];let nob=[],late=[],ends=[];
for(const x of list){const d=x.A.slice(0,4)+"-"+x.A.slice(4,6)+"-"+x.A.slice(6);const s=(x.C||"").trim().replace(/[ \/]/g,".");let b=D.bars[s];let i0=days.findIndex(q=>q>=d);if(i0<0)continue;
 if(!b){nob.push(d+" "+x.B+" "+s);continue;}
 const k=b.findIndex(r=>r[0]>=i0);if(k<0||b[k][0]-i0>5){late.push(d+" "+x.B+" "+s+" first "+(k<0?"none; last "+days[b[b.length-1][0]]:days[b[k][0]]));continue;}
 let r=b.slice(k);const cut=r.findIndex((q,i)=>i&&q[0]-r[i-1][0]>25);if(cut>0)r=r.slice(0,cut);const last=r[r.length-1];const o={d,n:x.B,s,i:r[0][0],sh:+x.H||0,end:last[0]};
 if(last[0]<N-3){const c=[];for(let j=1;j<=4;j++)for(const f of firsts[last[0]+j]||[])if(Math.abs(f[1]/last[2]-1)<0.12&&f[0]!==s)c.push(f[0]+"@"+f[1]+(f[3]||""));ends.push([d,x.B,s,days[last[0]],last[2],last[0]-r[0][0],c.join(" ")]);}
 out.push(o);}
fs.writeFileSync(p.join(__dirname,"data/match.json"),JSON.stringify({out,nob,late,ends}));
console.log("list",list.length,"matched",out.length,"no bars",nob.length,"late",late.length,"ended",ends.length);console.log(nob.join("\n"));console.log("--late");console.log(late.join("\n"));
