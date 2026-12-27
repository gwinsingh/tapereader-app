// Ten large technology shares: how many separate bets (QQQ, an index fund, was in the first list by mistake) ; money swing for $10,000 in each
const {stat,wk,corr}=require("./bets.js");const T=["AAPL","MSFT","NVDA","AMZN","META","GOOGL","AVGO","TSLA","AMD","NFLX"];
const W=[["all","2008-01-04","2026-12-24"],["2013-2019","2013-01-01","2019-12-31"],["2017","2017-01-01","2017-12-31"],["2019","2019-01-01","2019-12-31"],["2020","2020-01-01","2020-12-31"],["2022","2022-01-01","2022-12-31"],["2024","2024-01-01","2024-12-31"],["2025","2025-01-01","2025-12-31"],["2026","2026-01-01","2026-12-24"]];
const L={ten:T,nine:T.slice(0,9),"with QQQ (old)":T.slice(0,9).concat("QQQ"),"ORCL CRM ADBE for TSLA AMD NFLX":T.slice(0,7).concat(["ORCL","CRM","ADBE"])};
for(const k in L){console.log(k);for(const w of W)console.log("  "+w[0].padEnd(10),JSON.stringify(stat(L[k],w[1],w[2])))}
// worst week for the ten together, share of the ten that fell in the S&P 500's worst tenth of weeks
const P=T.map(wk),S=wk("SPY"),ks=Object.keys(S).filter(k=>P.every(p=>p[k])).sort(),R=[];for(let i=1;i<ks.length;i++)R.push([ks[i],S[ks[i]]/S[ks[i-1]]-1,P.map(p=>p[ks[i]]/p[ks[i-1]]-1)]);
console.log(ks[0],ks[ks.length-1],R.length);const srt=[...R].sort((a,b)=>a[1]-b[1]),n=Math.round(R.length/10),f=a=>a.map(r=>r[2].filter(x=>x<0).length),m=a=>a.reduce((x,y)=>x+y)/a.length;
console.log("worst tenth",n,"mean number falling",m(f(srt.slice(0,n))).toFixed(1),"others",m(f(srt.slice(n))).toFixed(1),"8+ fall",f(srt.slice(0,n)).filter(x=>x>=8).length,"of",n,"others",f(srt.slice(n)).filter(x=>x>=8).length,"of",R.length-n);
// daily, monthly
console.log("vol each",P.map((p,j)=>{const a=R.map(r=>r[2][j]),mm=m(a);return (100*Math.sqrt(52*m(a.map(x=>(x-mm)**2)))).toFixed(0)}).join(" "));
// likely range: block bootstrap of 13 weeks
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,o=[];for(let b=0;b<400;b++){const x=[];while(x.length<R.length){const i=Math.floor(rnd()*(R.length-13));for(let q=0;q<13;q++)x.push(R[i+q])}let c=0,q=0;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){c+=corr(x.map(r=>r[2][i]),x.map(r=>r[2][j]));q++}o.push(10/(1+9*c/q))}o.sort((a,b)=>a-b);console.log("range",o[10].toFixed(2),o[389].toFixed(2));
