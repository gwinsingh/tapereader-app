// Puts the data into the three modules. Run after names.js: node pack.js
const fs=require("fs"),p=require("path");const I=p.join(__dirname,"../../../interactive");const N=JSON.parse(fs.readFileSync(p.join(__dirname,"data/names.json"))).filter(o=>o.core);
const r3=x=>+(+x).toPrecision(3);const rows=N.map(o=>[o.n,o.d,o.c0,o.y1?[r3(o.y1),r3(o.sy1)]:0,o.y3?[r3(o.y3),r3(o.sy3)]:0,[r3(o.now),r3(o.snow)],o.gone||0]);
const D=JSON.parse(fs.readFileSync(p.join(__dirname,"../venture-primer/data/scan.json"))),T=D.days;
function weekly(s){const b=D.bars[s],o=[];let wk=null;b.forEach((r,i)=>{const d=new Date(T[r[0]]+"T00:00:00Z"),w=Math.floor((d/864e5+3)/7);if(w!==wk){o.push([T[r[0]],r[2]]);wk=w;}else if(i)o[o.length-1]=[T[r[0]],r[2]];});if(o[0][0]!==T[b[0][0]])o.unshift([T[b[0][0]],b[0][2]]);return o;}
// keep the true extremes of the daily closes in the weekly line
function keep(s,days){const w=weekly(s),b=D.bars[s];for(const d of days){const q=b.find(r=>T[r[0]]===d);if(q&&!w.find(x=>x[0]===d))w.push([d,q[2]]);}return w.sort((a,c)=>a[0]<c[0]?-1:1).map(x=>[Math.round((Date.parse(x[0])-Date.UTC(2010,0,1))/864e5),+x[1].toFixed(2)]);}
const U=keep("UBER",["2020-03-18","2025-10-06","2020-11-16"]),A=keep("ABNB",["2021-02-11","2022-12-28"]);
for(const n of ["names","stake","cover"]){const f=p.join(__dirname,n+".src.js");if(!fs.existsSync(f))continue;let t=fs.readFileSync(f,"utf8").replace("__NAMES__",JSON.stringify(rows)).replace("__UBER__",JSON.stringify(U)).replace("__ABNB__",JSON.stringify(A));fs.writeFileSync(p.join(I,"ashton-kutcher-"+n+".js"),t);console.log(n,t.length);}
