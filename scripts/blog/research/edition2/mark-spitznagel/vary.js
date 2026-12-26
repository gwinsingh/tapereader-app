// Review of 26 Dec 2026: how far the two main results move when assumptions change (events left out or added, random draws of years, later starts, filter length, trade one day late)
const D=__dirname+"/";
const A=require(D+"data/annual.json");
const g=(yrs,sh,m,lim=15)=>{let s=0;yrs.forEach(([y,r])=>{const x=1+r/100;s+=Math.log(((1-sh)*x+(r<=-lim?sh*m:0))/x)});return s};
const need=(y,sh=.03)=>{let a=0,b=500;for(let i=0;i<60;i++){const m=(a+b)/2;g(y,sh,m)<0?a=m:b=m}return b.toFixed(2)};
console.log("all",need(A),"without 1931",need(A.filter(r=>r[0]!=1931)),"without 1930-31",need(A.filter(r=>r[0]>1931)),"extra 1931",need([...A,[0,-43.84]]),"extra 2022",need([...A,[0,-18.04]]),"without 2022",need(A.filter(r=>r[0]!=2022)));
console.log("without each",A.filter(r=>r[1]<=-15).map(c=>c[0]+":"+need(A.filter(r=>r!==c))).join(" "));
// premium paid out of cash bills: 3% only half spent; insurance cost priced fair => cost borne: pay in crash proportional to loss
for(const k of [30,35,40,45]){let s=0;A.forEach(([y,r])=>{const x=1+r/100;s+=Math.log((.97*x+(r<=-15?.03*k*-r/100:0))/x)});console.log("payout = k x loss",k,(Math.exp(s)).toFixed(2))}
// real terms irrelevant; bootstrap of need
let sd=12345;const rnd=()=>(sd=(sd*1103515245+12345)%2147483648)/2147483648;const B=[];for(let i=0;i<2000;i++){const y=[];for(let j=0;j<98;j++)y.push(A[Math.floor(rnd()*98)]);B.push(+need(y))}B.sort((a,b)=>a-b);console.log("bootstrap 5/50/95",B[100],B[1000],B[1900]);
// 1986 comparison: other starts, filter lengths, trade a day late
const T=require(D+"traded.js"),{R,rf,PP,mix,st,M,me,K}=T;const cost=k=>+k.slice(0,4)<2001?.005:.001;
const tf=n=>{const o={};let p=1;for(let i=n;i<K.length;i++){let a=0;for(let j=i-n;j<i;j++)a+=me[K[j]];const w=me[K[i-1]]>a/n?1:0;o[K[i]]=(w?R[K[i]]:rf(K[i]))*(w!==p?1-cost(K[i]):1);p=w}return k=>o[k]};
for(const [a,b] of [["1986-07","2026-11"],["1988-01","2026-11"],["1990-01","2026-11"],["2000-01","2026-11"],["2009-04","2026-11"],["1986-07","2020-03"]]){const f=(n,x)=>{const s=st(x,a,b);return n+" "+s.g.toFixed(2)+"/"+s.dd.toFixed(1)};console.log(a,b,f("idx",R),f("PPUT",PP),f("60",mix(.6)),f("80",mix(.8)),[6,8,10,12].map(n=>f("f"+n,tf(n))).join(" "))}
// filter with execution at next close
const spx=require(D+"data/spx.json"),tr=Object.fromEntries(require(D+"data/sptr.json"));
{let pos=1,W=1,n=0,pend=null;const ends={};spx.forEach((r,i)=>ends[r[0].slice(0,7)]=i);let peak=1,dd=0;const s0=spx.findIndex(r=>r[0]>="1988-01-05");for(let i=s0;i<spx.length&&spx[i][0]<"2026-12";i++){const d=spx[i][0],e=spx[i-1][0];W*=pos?tr[d]/tr[e]:Math.pow(rf(d.slice(0,7)),1/21);if(pend!==null){if(pend!==pos)W*=1-cost(d);pos=pend;pend=null}if(ends[d.slice(0,7)]===i){const ks=K.filter(k=>k<=d.slice(0,7)).slice(-10);const a=ks.reduce((s,k)=>s+me[k],0)/10;pend=me[d.slice(0,7)]>a?1:0;}peak=Math.max(peak,W);dd=Math.min(dd,W/peak-1);n++}console.log("filter next-day close 1988-2026",((Math.pow(W,252/n)-1)*100).toFixed(2),"daily dd",(dd*100).toFixed(1))}
