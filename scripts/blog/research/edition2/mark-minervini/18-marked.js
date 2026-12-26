// Step 18 (reviewer): Netflix 2009 through the base reader of the test; the five-slot account marked at every close.
const fs=require("fs"),P=__dirname+"/../../../",L=require("./lib.js"),{days,I}=L;
const con=t=>t.n>=2&&t.ratio<=0.5&&t.dry<1,mean=a=>a.reduce((x,y)=>x+y,0)/a.length,med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
// Netflix through the same base reader
const j=JSON.parse(fs.readFileSync(P+"bars/NFLX_1d_2009-04-01_2010-04-30.json")),all=j.warm.map(w=>[null,w[0],w[0],w[0],w[0],w[1]]).concat(j.bars),q0={h:all.map(b=>b[2]),l:all.map(b=>b[3]),v:all.map(b=>b[5])};const e=all.findIndex(b=>b[0]==="2009-10-14");const b0=L.base(q0,e);let v50=0;for(let i=e-49;i<=e;i++)v50+=all[i][5]/50;
console.log("NFLX base",b0.P.map(p=>[all[p[0]][0],all[p[1]][0],(100*p[2]).toFixed(1)]),"pivot",b0.pivot,"ratio",b0.ratio.toFixed(2),"dry",(b0.v10/v50).toFixed(2));
const B=j.bars,ix=d=>B.findIndex(b=>b[0]===d);console.log("min low 23 Oct-22 Jan",Math.min(...B.slice(ix("2009-10-23"),ix("2010-01-25")).map(b=>b[3])),"max close 2009",Math.max(...B.filter(b=>b[0]<"2010").map(b=>b[4])),"min low 26 Jan on",Math.min(...B.slice(ix("2010-01-26")).map(b=>b[3])));
let T=JSON.parse(fs.readFileSync(L.D+"/trades.json")).filter(t=>con(t)&&t.d<days.length-252).sort((a,b)=>a.k-b.k||a.i-b.i);
// path walk: daily marks
const V={hold:{},half2:{g:2,fr:.5},third3:{g:3,fr:1/3},be1:{be:1},be3:{be:3},all2:{g:2,fr:1}};let last=-1,q,m;
for(const t of T){if(t.k!==last){q=L.load(t.k);m=L.sma(q.c,50);last=t.k}t.v={};const p=t.p,R=.05*p,r=x=>(x*.999-p)/R;
 for(const n in V){const {be=0,g=2,fr=0}=V[n];let S=p-R,left=1,res=0,arm=0,mk=[],done=0,hit=0,pk=0;
  for(let i=t.i;i<Math.min(q.n,t.i+252)&&!done;i++){const f=i===t.i;if(arm)S=Math.max(S,p);if(!f&&q.o[i]<=S){res+=left*r(q.o[i]);done=1}else if(q.l[i]<=S){res+=left*r(S);done=1}else{pk=Math.max(pk,(q.h[i]-p)/R);if(q.h[i]>=p+2*R)hit=1;if(fr&&left===1&&q.h[i]>=p+g*R){res+=fr*r(!f&&q.o[i]>p+g*R?q.o[i]:p+g*R);left-=fr;if(left<1e-9)done=1}if(be&&q.h[i]>=p+be*R)arm=1;if(!done&&i>t.i&&0);if(!done&&q.c[i]<m[i]&&i+1<q.n){t.nx=1;mk.push([q.d[i],res+left*r(q.c[i])]);res+=left*r(q.o[i+1]);mk.push([q.d[i+1],res]);done=2;break}}
   if(done!==2)mk.push([q.d[i],done?res:res+left*r(q.c[i])]);}
  t.v[n]={mk,R:mk[mk.length-1][1],hit,pk};}}
const H=T.filter(t=>t.v.hold.hit);console.log("reached 2R",H.length,"of",T.length);
const d=H.map(t=>t.v.half2.R-t.v.hold.R);console.log("half better in",(100*d.filter(x=>x>0).length/d.length).toFixed(1)+"%","mean diff",mean(d).toFixed(3),"when better",mean(d.filter(x=>x>0)).toFixed(2),"when worse",mean(d.filter(x=>x<=0)).toFixed(2));
console.log("of 2R trades: hold mean",mean(H.map(t=>t.v.hold.R)).toFixed(2),"med",med(H.map(t=>t.v.hold.R)).toFixed(2),"half mean",mean(H.map(t=>t.v.half2.R)).toFixed(2),"med",med(H.map(t=>t.v.half2.R)).toFixed(2),"give-back hold",mean(H.map(t=>t.v.hold.pk-t.v.hold.R)).toFixed(2),"half",mean(H.map(t=>t.v.hold.pk-t.v.half2.R)).toFixed(2));
// account, five slots, marked daily
const by={};T.forEach(t=>(by[t.d]=by[t.d]||[]).push(t));let seed=101;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
for(const [n,risk] of [["hold",.01],["half2",.01],["third3",.01],["be1",.01],["be3",.01],["all2",.01],["hold",.005],["half2",.005]]){const out=[];for(let z=0;z<200;z++){let cash=1,open=[],pk=1,dd=0;for(let day=T.reduce((a,t)=>Math.min(a,t.d),1e9);day<days.length;day++){
  for(const o of open){while(o.j<o.mk.length&&o.mk[o.j][0]<=day)o.cur=o.mk[o.j++][1];}
  open=open.filter(o=>{if(o.j>=o.mk.length&&o.d<day){cash+=o.cur*o.a;return 0}return 1});
  const A=(by[day]||[]).slice();const eq0=cash+open.reduce((s,o)=>s+o.cur*o.a,0);while(A.length&&open.length<5){const t=A.splice(Math.floor(rnd()*A.length),1)[0];if(open.some(o=>o.k===t.k))continue;const mk=t.v[n].mk;const o={k:t.k,a:eq0*risk,mk,j:0,cur:0,d:day};while(o.j<mk.length&&mk[o.j][0]<=day)o.cur=mk[o.j++][1];open.push(o)}
  const eq=cash+open.reduce((s,o)=>s+o.cur*o.a,0);pk=Math.max(pk,eq);dd=Math.max(dd,1-eq/pk);}
  out.push([Math.pow(cash,252/(days.length-250))-1,dd]);}console.log(n,risk,"a year",(100*med(out.map(x=>x[0]))).toFixed(1),"worst fall, marked daily",(100*med(out.map(x=>x[1]))).toFixed(1));}
