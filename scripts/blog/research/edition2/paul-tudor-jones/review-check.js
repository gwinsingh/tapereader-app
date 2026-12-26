// Reviewer: second program for the look-alikes, the 200-day rule (also at older costs) and the arithmetic. node review-check.js <folder with gspc.csv> <../warren-buffett/data> <abs path of fund.js>
const fs=require("fs"),P=process.argv[2];const L=fs.readFileSync(P+"/gspc.csv","utf8").trim().split("\n").map(x=>x.split(",")),d=L.map(x=>x[0]),c=L.map(x=>+x[1]);
const cor=(a,b)=>{const n=a.length,x=a.reduce((p,q)=>p+q)/n,y=b.reduce((p,q)=>p+q)/n;let s=0,u=0,v=0;for(let i=0;i<n;i++){s+=(a[i]-x)*(b[i]-y);u+=(a[i]-x)**2;v+=(b[i]-y)**2}return s/Math.sqrt(u*v)};
const lev=e=>c.slice(e-249,e+1),chg=e=>{const o=[];for(let i=e-248;i<=e;i++)o.push(c[i]/c[i-1]-1);return o};const T=d.indexOf("1987-08-25"),A=d.indexOf("1929-09-16");
console.log("levels",cor(lev(A),lev(T)).toFixed(4),"daily",cor(chg(A),chg(T)).toFixed(3));
// 1929 peak series: what is around Sept 1929
console.log(L.slice(A-10,A+3).map(x=>x[0]+" "+x[1]).join(" | "));
// windows at least as good excluding overlap with the 1929 year itself
let hit=0,hx=0,n=0,ep=[],last=-1e9;const r=cor(lev(A),lev(T));const H=[];for(let e=250;d[e]<"1986-09";e++){n++;const k=cor(lev(e),lev(T));if(k>=r-1e-12){hit++;if(Math.abs(e-A)>250){hx++}H.push(e);if(e-last>125)ep.push([d[e]]);last=e;ep[ep.length-1][1]=d[e]}}
console.log(n,hit,(hit/n).toFixed(3),"without the 1929 year",hx,(hx/n).toFixed(3),"episodes",ep.length,ep.map(x=>x.join("..")).join(" | "));
const fwd=(a,z)=>a.filter(e=>z(c[e+60]/c[e]-1,Math.min(...c.slice(e+1,e+61))/c[e]-1)).length/a.length;const Hx=H.filter(e=>Math.abs(e-A)>250);console.log("fell10% after look-alikes",fwd(H,(x,m)=>m<=-.1),"ex29",fwd(Hx,(x,m)=>m<=-.1),"20%",fwd(Hx,(x,m)=>m<=-.2),"up ex29",fwd(Hx,x=>x>0));
// episodes with a 10% fall
console.log(ep.map(x=>{const es=H.filter(e=>d[e]>=x[0]&&d[e]<=x[1]);return x[0].slice(0,4)+":"+Math.min(...es.map(e=>Math.min(...c.slice(e+1,e+61))/c[e]-1)).toFixed(2)}).join(" "));
// independent 200-day rule with era costs
const rd=(f,g)=>{const o={};fs.readFileSync(f,"utf8").trim().split("\n").slice(1).forEach(l=>g(o,l.split(",")));return o};const D=process.argv[3];
const dy=rd(D+"/shiller.csv",(o,a)=>{if(+a[2]>0)o[a[0].slice(0,7)]=a[2]/a[1]}),tb=rd(D+"/TB3MS.csv",(o,a)=>o[a[0].slice(0,7)]=+a[1]);const ey={1928:3.08,1929:3.16,1930:4.55,1931:2.31,1932:1.07,1933:.96};
function sim(cost,from="1928-12-31"){let i0=d.indexOf(from),R=1,H=1,pr=1,ph=1,dr=0,dh=0,ly=0,lt=0,sum=0;const avg=i=>{let s=0;for(let k=i-199;k<=i;k++)s+=c[k];return s/200};const sg=[];for(let i=0;i<i0;i++){const m=d[i].slice(0,7);if(dy[m])ly=dy[m];if(tb[m]!=null)lt=tb[m]}
 let st=c[i0-1]>=avg(i0-1)?1:0,sw=0;for(let i=i0+1;i<c.length;i++){const m=d[i].slice(0,7);if(dy[m])ly=dy[m];if(tb[m]!=null)lt=tb[m];else if(ey[d[i].slice(0,4)])lt=ey[d[i].slice(0,4)];const t=(Date.parse(d[i])-Date.parse(d[i-1]))/864e5/365.25,h=c[i]/c[i-1]*1+ly*t;H*=h;R*=st?h:(1+lt/100)**t;const a=avg(i-1);const w=c[i-1]>a?1:c[i-1]<a?0:st;if(w!==st){R*=1-cost(d[i]);st=w;sw++}pr=Math.max(pr,R);ph=Math.max(ph,H);dr=Math.min(dr,R/pr-1);dh=Math.min(dh,H/ph-1)}
 const y=(Date.parse(d[d.length-1])-Date.parse(from))/864e5/365.25;return [((R**(1/y)-1)*100).toFixed(2),((H**(1/y)-1)*100).toFixed(2),R.toFixed(1),H.toFixed(1),(dr*100).toFixed(1),(dh*100).toFixed(1),sw].join(" ")}
console.log("0.1%",sim(()=>.001));console.log("era .5/.25/.1",sim(x=>x<"1975-05"?.005:x<"2001-04"?.0025:.001));console.log("era 1/.4/.1",sim(x=>x<"1975-05"?.01:x<"2001-04"?.004:.001));console.log("2014 0",sim(()=>0,"2014-11-18"),"| .02%",sim(()=>.0002,"2014-11-18"),"| .1%",sim(()=>.001,"2014-11-18"));console.log("1950 .1",sim(()=>.001,"1949-12-30"));
// losing runs
const run=(p,k,n)=>{let s=Array(k).fill(0);s[0]=1;let hit=0;for(let i=0;i<n;i++){const t=Array(k).fill(0);for(let j=0;j<k;j++){t[0]+=s[j]*p;if(j+1===k)hit+=s[j]*(1-p);else t[j+1]+=s[j]*(1-p)}s=t}return hit};console.log("run",run(.2,10,100),run(.2,15,100),run(.4,10,100),"5R 200",run(.2,10,200));
// twelve month spells
const {Y}=require(process.argv[4]);const v=[];for(const y in Y)Y[y].forEach(x=>x!=null&&v.push(x));let g=0,t=0,mn=9;for(let i=0;i+12<=v.length;i++){let a=1;for(let k=i;k<i+12;k++)a*=1+v[k]/100;t++;if(a>1)g++;mn=Math.min(mn,a)}console.log("12m",t,g,mn);
// index days since 2000, by share
