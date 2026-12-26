// cost = part of the price paid at the purchase and again on what the sale brings in (1 + 1 + return).
// The 295 real monthly calls of 2-calls.js again: a fixed share of the account goes into the call every month, the rest waits in bills (3-month Treasury rate). Compared with the shares themselves.
const L=require("./lib"),T=JSON.parse(require("fs").readFileSync(L.D+"/calls.json")),rf=L.asof(L.csv("DTB3.csv")),f=(x,d=1)=>x.toFixed(d);
const yrs=T.length/12;const run=(w,cost=0)=>{let e=1,p=1,dd=0;T.forEach(x=>{const r=(1-w)*(rf(x[0]+"-15")||0)/1200+w*(x[4]/100-cost*(2+x[4]/100));e*=Math.max(0,1+r);p=Math.max(p,e);dd=Math.min(dd,e/p-1)});return[e,(Math.pow(e,1/yrs)-1)*100,dd*100]};
let e=1,p=1,dd=0;T.forEach(x=>{e*=1+x[3]/100;p=Math.max(p,e);dd=Math.min(dd,e/p-1)});console.log("shares",f(e,2),f((Math.pow(e,1/yrs)-1)*100),"% a year, fall",f(dd*100));
for(const w of [.01,.02,.03,.05,.08,.1,.15,.2,.25,.3,.5,1])console.log(w,...run(w).map(x=>f(x,2)),"| with 1% of price per side",...run(w,.01).map(x=>f(x,2)),"| 5%",...run(w,.05).map(x=>f(x,2)));
let s=0,m=0;T.forEach(x=>{if(x[4]<-95){s++;m=Math.max(m,s)}else s=0});let q=0,mq=0;T.forEach(x=>{if(x[4]<0){q++;mq=Math.max(mq,q)}else q=0});console.log("longest run of total losses",m,"of losses",mq);
const bins=[[-101,-95],[-95,-50],[-50,0],[0,50],[50,100],[100,200],[200,999]];console.log("calls",bins.map(b=>T.filter(x=>x[4]>=b[0]&&x[4]<b[1]).length).join(" "),"shares",bins.map(b=>T.filter(x=>x[3]>=b[0]&&x[3]<b[1]).length).join(" "));
const srt=T.slice().sort((a,b)=>b[4]-a[4]);console.log("best",srt.slice(0,5).join(" | "));const m0=L.mean(T.map(x=>x[4]));console.log("mean",f(m0),"without best 15 (5%)",f(L.mean(srt.slice(15).map(x=>x[4]))));
