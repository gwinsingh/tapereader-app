// His liquidity sentence (Citi talk, 2009) as a rule run by itself: money (M2) growing faster than industrial production, year on year.
// Signal for month t uses data of month t-2 (publication delay). S&P 500 with dividends, monthly averages (Shiller); bills TB3MS. Latest revised data. node liquidity.js
const fs=require("fs");const F=n=>{const o={};fs.readFileSync("data/"+n+".csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const [d,v]=l.split(",");if(v&&v!=".")o[d.slice(0,7)]=+v});return o};
const M=F("M2SL"),I=F("INDPRO"),B=F("TB3MS"),FF=F("FEDFUNDS");const sh=fs.readFileSync("data/shiller.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));
let last=0;const P=sh.map(r=>{if(r[2])last=+r[2];return{m:r[0].slice(0,7),p:+r[1],d:r[2]?+r[2]:last}});const ix={};P.forEach((r,i)=>ix[r.m]=i);
const add=(m,k)=>{let y=+m.slice(0,4),n=+m.slice(5,7)-1+k;y+=Math.floor(n/12);n=((n%12)+12)%12;return y+"-"+String(n+1).padStart(2,"0")};
const yoy=(o,m)=>o[m]/o[add(m,-12)]-1;
const R=[];for(let i=ix["1960-04"];i<P.length;i++){const t=P[i].m,s=add(t,-2);if(!M[s]||!I[s])continue;const g=yoy(M,s)-yoy(I,s);const hist=R.map(r=>r.g).sort((a,b)=>a-b);const med=hist.length>=120?hist[Math.floor(hist.length/2)]:null;
 const r=P[i+1]?(P[i+1].p+P[i+1].d/12)/P[i].p-1:null;const b=(B[t]!=null?B[t]:B[add(t,-1)])/1200;const f=FF[add(t,-1)]-FF[add(t,-13)];
 let f12=null;if(P[i+12]){let w=1;for(let k=0;k<12;k++)w*=(P[i+k+1].p+P[i+k+1].d/12)/P[i+k].p;f12=w-1}R.push({t,g,med,r,b,f,f12})}
const av=a=>a.reduce((x,y)=>x+y,0)/a.length;const pc=x=>(100*x).toFixed(1)+"%";
function split(name,cond,from,to){const X=R.filter(r=>r.t>=from&&r.t<=to&&cond(r)!==null&&r.r!==null);const a=X.filter(r=>cond(r)),b=X.filter(r=>!cond(r));
 const f=(z)=>{const y=z.filter(r=>r.f12!=null);return `n ${z.length} mth ${(1200*av(z.map(r=>r.r))).toFixed(1)}%/yr; next 12m avg ${pc(av(y.map(r=>r.f12)))}, down ${pc(y.filter(r=>r.f12<0).length/y.length)}`};
 let wB=1,wH=1,pk=1,dd=0,pkH=1,ddH=0,sw=0,on=null;X.forEach(r=>{const c=cond(r);if(on!==null&&c!==on)sw++;const cost=on!==null&&c!==on?0.001:0;on=c;wB*=(1+(c?r.r:r.b))*(1-cost);wH*=1+r.r;pk=Math.max(pk,wB);dd=Math.min(dd,wB/pk-1);pkH=Math.max(pkH,wH);ddH=Math.min(ddH,wH/pkH-1)});const y=X.length/12;
 console.log(`${name} ${from}..${to}\n  on : ${f(a)}\n  off: ${f(b)}\n  rule ${pc(wB**(1/y)-1)} fall ${pc(dd)} switches ${sw} | hold ${pc(wH**(1/y)-1)} fall ${pc(ddH)}`)}
const E="2026-11";
for(const [a,b] of [["1960-04",E],["1960-04","1989-12"],["1990-01",E]])split("money growing faster than industry (gap > 0)",r=>r.g>0,a,b);
for(const [a,b] of [["1970-05",E],["1970-05","1989-12"],["1990-01",E]])split("gap above its own median so far",r=>r.med===null?null:r.g>r.med,a,b);
split("gap > 3 points",r=>r.g>0.03,"1960-04",E);
for(const [a,b] of [["1960-04",E],["1960-04","1989-12"],["1990-01",E]])split("policy rate not higher than a year ago",r=>r.f<=0,a,b);
console.log("last",R.slice(-3));
// random timing check for the main rule: shift the signal by a random number of months (keeps its clustering)
const X=R.filter(r=>r.r!==null);const diff=k=>{let a=[],b=[];X.forEach((r,i)=>{(X[(i+k)%X.length].g>0?a:b).push(r.r)});return 1200*(av(a)-av(b))};const d0=diff(0);let c=0,N=0;for(let k=24;k<X.length-24;k++){N++;if(diff(k)>=d0)c++}console.log("difference on-off %/yr",d0.toFixed(1),"share of shifted signals as good",(c/N).toFixed(2));
console.log("--- robustness: policy rate now against k months ago; split year");
for(const k of [3,6,12,18])for(const s of ["1980-01","1985-01","1990-01","1995-01"]){const g=(a,b)=>{const X=R.filter(r=>r.t>=a&&r.t<b&&r.r!==null);const on=[],off=[];X.forEach(r=>{(FF[add(r.t,-1)]<=FF[add(r.t,-1-k)]?on:off).push(r.r)});const sd=z=>{const m=av(z);return Math.sqrt(av(z.map(x=>(x-m)**2)))};return (1200*(av(on)-av(off))).toFixed(1)+" (se "+(1200*Math.sqrt(sd(on)**2/on.length+sd(off)**2/off.length)).toFixed(1)+")"};console.log(k,s,"before",g("1960-04",s),"after",g(s,"2027-01"))}
