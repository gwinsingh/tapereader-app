// The named setups as exact rules on daily bars, index funds from their first bar, shares from 1963, to 24 Dec 2026.   node daily.js <folder with fetch.js output> <out.json>
// RULES, written down before the first run (26 Dec 2026). Every setup long and, mirrored, short. One position per market and setup at a time.
//  SOUP (Turtle Soup Plus One, rules as the co-author's firm printed them in 2006): day 1 trades under the lowest low of the 20 sessions before it, that old low is >= 3
//    sessions old, day 1 closes at or under it. Day 2 only: buy stop at the old low (filled there, or at the open if the open is higher). Stop one cent under the lower of the two
//    lows. Exit: close of the 6th session after entry (the printed range is two to six bars); also reported for 2.
//  GRAIL (Holy Grail, her rule box of 1997): ADX(14, Wilder) of the day before > 30 with +DI > -DI, five sessions entirely above the 20-day EMA, then a day whose low touches it.
//    Buy stop one cent above the high of the previous bar, moved each day, good for 5 sessions. Stop one cent under the lowest low since the touch. Objective: the highest high of the
//    20 sessions to the touch; else the close of the 10th session.
//    Control, added after the first run: the same trade when the ADX reading is 20 to 30 (G2030) or under 20 (GU20).
//  8020 (80-20): yesterday opened in the top fifth and closed in the bottom fifth of its range; today opens at or above yesterday's low, trades under it, and a buy stop waits at yesterday's low.
//    Exit at the close. Daily bars cannot show whether price came back before the close: counted as filled if the day closes above the level, or (worst case) also when it does not.
//  Order inside a day is unknown on daily bars. WORST: a stop touched on the entry day counts as hit. BEST: on the entry day it is hit only if the day closes under it. Later days: stop before objective in both.
//  "One cent" is 0.02% of the price (one cent on a $50 share): the source divides old prices by later splits, so a real cent would be far too large in the 1960s. (Corrected after the first run.)
//  Many opening prices before 1980 are only the previous close repeated (70% of days for KO, IBM, GE, MCD). Entries are therefore never better than the day's low, and results are also shown without the trades entered on such days ("realopen").
//  Costs per round trip: 0.04% index funds, 0.10% shares. R = entry minus stop. Benchmark: the average return of the same fund or share over the same number of sessions, all days (sign turned for shorts).
//  Trades whose stop is closer than 0.1% of the price are skipped. Standard errors cluster by calendar month (all shares together).
const fs=require("fs"),[,,D,OUT]=process.argv;const load=s=>JSON.parse(fs.readFileSync(`${D}/${s}.json`)).bars.filter(b=>b[1]>0&&b[2]>=b[3]&&b[3]>0);
const IDX=["SPY","QQQ","DIA","IWM"],DOW="AA HON AXP BA CAT CVX DD DIS GE GM GT IBM IP JPM KO MCD MMM MO MRK PG S T TX UK RTX WX XOM Z".split(" ").filter(s=>fs.existsSync(`${D}/${s}.json`)&&!["GM","S","TX","UK","WX","Z"].includes(s));
function adx(b,n=14){const N=b.length,A=Array(N).fill(null),P=Array(N).fill(null),M=Array(N).fill(null);let tr=0,p=0,m=0,dx=[],a=null;
 for(let i=1;i<N;i++){const u=b[i][2]-b[i-1][2],d=b[i-1][3]-b[i][3],pd=u>d&&u>0?u:0,md=d>u&&d>0?d:0,t=Math.max(b[i][2]-b[i][3],Math.abs(b[i][2]-b[i-1][4]),Math.abs(b[i][3]-b[i-1][4]));
  if(i<=n){tr+=t;p+=pd;m+=md}else{tr=tr-tr/n+t;p=p-p/n+pd;m=m-m/n+md}if(i>=n&&tr>0){const pi=100*p/tr,mi=100*m/tr,x=pi+mi?100*Math.abs(pi-mi)/(pi+mi):0;P[i]=pi;M[i]=mi;if(a==null){dx.push(x);if(dx.length===n)a=dx.reduce((s,v)=>s+v)/n}else a=(a*(n-1)+x)/n;A[i]=a}}return{A,P,M}}
const ema=(b,n)=>{const k=2/(n+1);let e=b[0][4];return b.map((x,i)=>e=i?x[4]*k+e*(1-k):x[4])};
const flip=b=>{const K=1e6;return b.map(x=>[x[0],-x[1],-x[3],-x[2],-x[4],x[5],x[6]])}; // a short is a long on negated prices
function run(sym,b0,cost,from){const res=[];const N=b0.length,ret={};const fwd=h=>{if(ret[h]==null){let s=0,c=0;for(let i=0;i+h<N;i++)if(b0[i][0]>=from){s+=b0[i+h][4]/b0[i][4]-1;c++}ret[h]=s/c}return ret[h]};
 for(const dir of[1,-1]){const b=dir>0?b0:flip(b0),{A,P,M}=adx(b0),pd=dir>0?P:M,md=dir>0?M:P,E=ema(b,20),TK=0.0002;
  const sim=(setup,i,e,stop0,obj,maxH,signal,mode,extra)=>{ // enters on bar i at e
   const R=e-stop0;if(!(R/Math.abs(e)>=0.001))return;let x=null,j=i,why="time";
   for(;j<N;j++){const q=b[j];if(j>i){if(q[1]<=stop0||q[2]<=stop0){x=Math.min(q[1],q[2]);why="gap";break}if(q[3]<=stop0){x=stop0;why="stop";break}if(obj!=null&&q[2]>=obj){x=Math.max(q[1],obj);why="obj";break}}
     else{if(mode==="worst"?q[3]<=stop0:q[4]<=stop0){x=stop0;why="stop0";break}if(obj!=null&&(mode==="best"?q[2]>=obj:q[4]>=obj)){x=obj;why="obj";break}}
     if(j-i>=maxH||j===N-1){x=q[4];break}}
   const g=(x-e)/Math.abs(e),h=Math.max(1,j-i);res.push({sym,setup,dir,mode,fo:i>0&&Math.abs(b[i][1]-b[i-1][4])<1e-9,d:b[i][0],sd:signal,e:Math.abs(e),R:R/Math.abs(e),r:(x-e)/R-cost*Math.abs(e)/R,g:g-cost,gross:g,bench:dir*fwd(h),why,h,...extra});return j};
  for(const mode of["worst","best"]){let free=0,free2=0,FG=[0,0,0];
   for(let i=60;i<N-1;i++){if(b0[i][0]<from)continue;
    let lo=Infinity,at=0;for(let k=i-20;k<i;k++)if(b[k][3]<=lo){lo=b[k][3];at=k}
    if(b[i][3]<lo&&i-at>=3&&b[i][4]<=lo){const n=b[i+1];if(n[2]>=lo){const e=Math.max(n[1],lo,n[3]);const tk=TK*Math.abs(lo),s1=b[i][3]-tk,s=Math.min(b[i][3],n[3])-tk;
      // stop: day one's low until day two's close; worst: hit if day two trades under it; best: then the stop sits under the lower low
      const st=mode==="worst"?s1:s;if(i>=free)free=(sim("SOUP6",i+1,e,st,null,6,b[i][0],mode)||i)+0;if(i>=free2)free2=(sim("SOUP2",i+1,e,st,null,2,b[i][0],mode)||i)+0}}
    const gk=A[i-1]>30?0:A[i-1]>=20?1:2;if(i>=FG[gk]&&A[i-1]!=null&&pd[i-1]>md[i-1]&&b[i][3]<=E[i]&&[1,2,3,4,5].every(k=>b[i-k][3]>E[i-k])){let hh=-Infinity;for(let k=i-20;k<=i;k++)hh=Math.max(hh,b[k][2]);let ll=b[i][3];const tk=TK*Math.abs(ll);
      for(let j=i+1;j<=i+5&&j<N;j++){const trig=b[j-1][2]+tk;if(trig>=hh)break;if(b[j][2]>=trig){const e=Math.max(b[j][1],trig,b[j][3]);if(e<hh){const st=(mode==="worst"?ll:Math.min(ll,b[j][3]))-tk;FG[gk]=sim(["GRAIL","G2030","GU20"][gk],j,e,st,hh,10,b[i][0],mode,{rr:(hh-e)/(e-st)})||j}break}ll=Math.min(ll,b[j][3])}}
    const y=b[i-1],t=b[i],rg=y[2]-y[3];if(rg>0&&(y[1]-y[3])/rg>=0.8&&(y[4]-y[3])/rg<=0.2&&t[1]>=y[3]&&t[3]<y[3]){const e=y[3],back=t[4]>e;if(back||mode==="worst"){const g=(t[4]-e)/Math.abs(e);res.push({sym,setup:"8020",dir,mode,d:t[0],e:Math.abs(e),R:null,g:g-cost,gross:g,bench:0,why:"close",h:0,r:0})}}
   }}}return res}
const T=[];for(const s of IDX)T.push(...run(s,load(s),0.0004,"1990-01-01").map(t=>({...t,grp:"index"})));for(const s of DOW)T.push(...run(s,load(s),0.001,"1963-01-01").map(t=>({...t,grp:"dow"})));
const ERAS=[["1963","1979"],["1980","1995"],["1996","2010"],["2011","2026"],["1963","1995"],["1996","2026"]];
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
function stat(v){if(!v.length)return null;const w=v.filter(t=>t.g>0),l=v.filter(t=>t.g<=0),by={},mu=avg(v.map(t=>t.g-t.bench));v.forEach(t=>{const k=t.d.slice(0,7);by[k]=(by[k]||0)+(t.g-t.bench-mu)});const se=Math.sqrt(Object.values(by).reduce((s,x)=>s+x*x,0))/v.length;
 const out={};v.forEach(t=>out[t.why]=(out[t.why]||0)+1);return{n:v.length,win:+(100*w.length/v.length).toFixed(1),R:+avg(v.map(t=>t.r)).toFixed(3),net:+(100*avg(v.map(t=>t.g))).toFixed(3),gross:+(100*avg(v.map(t=>t.gross))).toFixed(3),bench:+(100*avg(v.map(t=>t.bench))).toFixed(3),excess:+(100*mu).toFixed(3),t:+(mu/se).toFixed(2),pf:+(w.reduce((s,t)=>s+t.g,0)/-l.reduce((s,t)=>s+t.g,0)).toFixed(2),medRisk:+(100*v.map(t=>t.R||0).sort((a,b)=>a-b)[v.length>>1]).toFixed(2),why:out}}
const out={dow:DOW,missing:"BS EK GM(old) S TX UK WX Z".split(" "),stats:{}};
for(const set of["SOUP6","SOUP2","GRAIL","G2030","GU20","8020"])for(const grp of["index","dow"])for(const mode of["worst","best"]){const v=T.filter(t=>t.setup===set&&t.grp===grp&&t.mode===mode);const k=[set,grp,mode].join(" ");out.stats[k]={all:stat(v),long:stat(v.filter(t=>t.dir>0)),short:stat(v.filter(t=>t.dir<0)),realopen6395:stat(v.filter(t=>!t.fo&&t.d<"1996")),realopen8095:stat(v.filter(t=>!t.fo&&t.d<"1996"&&t.d>="1980")),realopen9626:stat(v.filter(t=>!t.fo&&t.d>="1996")),...Object.fromEntries(ERAS.map(([a,z])=>[a+"-"+z,stat(v.filter(t=>t.d>=a&&t.d<=z+"~"))]))};
 console.log(k);for(const q in out.stats[k]){const s=out.stats[k][q];if(s)console.log("   ",q.padEnd(6),"n",s.n,"win",s.win,"R",s.R,"net%",s.net,"gross%",s.gross,"bench",s.bench,"exc",s.excess,"t",s.t,"pf",s.pf,"risk",s.medRisk,JSON.stringify(s.why))}}
const spy=T.filter(t=>t.sym==="SPY");for(const s of["SOUP6","SOUP2","GRAIL","8020"])for(const m of["worst","best"]){const q=stat(spy.filter(t=>t.setup===s&&t.mode===m));out.stats["SPY "+s+" "+m]=q;console.log("SPY",s,m,JSON.stringify(q))}
fs.writeFileSync(OUT,JSON.stringify({...out,trades:T}));
