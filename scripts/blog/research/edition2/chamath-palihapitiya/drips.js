// The cover's data: for each of the ten vehicles the time spent at each price (log scale, weekly closes since the listing), and the weekly path.
const fs=require("fs");const S=process.argv[2];const B=JSON.parse(fs.readFileSync(S+"/bars.json"));
const LO=Math.log(0.04),HI=Math.log(66),N=90;const post={IPOA:"SPCE",IPOB:"OPEN",IPOC:"CLOV",IPOE:"SOFI",DNAC:"PROK",DNAA:"AKLI"};const buyers=JSON.parse(fs.readFileSync(__dirname+"/buyers.json"));
const order=["IPOA","IPOD","IPOB","DNAB","IPOC","IPOE","IPOF","DNAC","DNAD","DNAA"];
const out=order.map(id=>{const v=buyers.find(x=>x.id===id);let d=B[id].filter(r=>(!v.C||r[0]<v.C.d)&&r[0]<"2023-07-05").map(r=>[r[0],r[4]]);if(v.C)d=d.concat(B[post[id]].filter(r=>r[0]>=v.C.d).map(r=>[r[0],id==="IPOA"&&r[0]>="2024-06-17"?r[4]/20:r[4]]));
 const h=new Array(N).fill(0);for(const r of d){const x=(Math.log(r[1])-LO)/(HI-LO)*N;for(let i=0;i<N;i++){const z=(i+.5-x)/1.5;h[i]+=Math.exp(-z*z/2)}}
 const wk=d.filter((r,i)=>!i||i===d.length-1||Math.floor((+r[0].slice(5,7)-1)/3)!==Math.floor((+d[i+1][0].slice(5,7)-1)/3)).map(r=>[r[0],r[1]]); // quarter-ends only, two digits: a path for the moving dot
 return{id,co:v.co,end:+v.end.p.toPrecision(4),n:d.length,h:h.map(x=>+(Math.sqrt(x/d.length)).toFixed(3)),w:wk}});
const t0=Date.parse("2017-09-13"),t1=Date.parse("2026-12-24");for(const o of out)o.w=o.w.map(r=>[+((Date.parse(r[0])-t0)/(t1-t0)).toFixed(3),+r[1].toPrecision(2)]);
fs.writeFileSync(__dirname+"/drips.json",JSON.stringify(out));console.log(JSON.stringify(out).length,out.map(o=>o.co+" "+o.end+" max h "+Math.max(...o.h)).join(" | "));
