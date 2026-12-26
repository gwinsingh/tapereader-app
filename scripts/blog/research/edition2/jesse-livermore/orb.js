// The same question on a 5-minute opening range breakout. node orb.js <archive root> <out.json>   (reads one file per share and day; about 10 minutes)
// Rules, fixed before the first run (26 Dec 2026):
//  Universe  every morning's saved 09:00 list of the 25 pre-market movers with the most pre-market money (no funds), 2016-2026; kept when the gap is
//            +3% to +60%, the last pre-market price >= $5 and pre-market dollar volume >= $5m. Long only.
//  Trigger   first trade above the high of 09:30-09:34, between 09:35 and 10:59. Filled one cent above it, or at the minute's open if higher.
//  R         entry minus the low of the opening range. Skipped when R is under 0.5% of the price.
//  Exits     "sit": the first stop stays, the rest is sold at 15:55.  "trail": the stop also follows 1R under the highest one-minute close.
//  Plans     all (5 units at once), ladder (1 unit, one more at +0.5, +1, +1.5, +2R), half (all, half sold at +2R), time (all, sold 30 minutes after the entry if there is no profit)
//  Inside a minute the stop is assumed to come first. Cost 0.1% of every purchase and sale. One R = the full position losing 1R of price.
const fs=require("fs"),zlib=require("zlib");const ROOT=process.argv[2],OUT=process.argv[3],COST=0.001;const T=[];let miss=0,cand=0,trig=0;
for(let y=2016;y<=2026;y++){const dir=`${ROOT}/derived/premarket/${y}`;if(!fs.existsSync(dir))continue;
 for(const f of fs.readdirSync(dir).sort()){let j;try{j=JSON.parse(fs.readFileSync(dir+"/"+f))}catch(e){continue}
  for(const r of j.rows||[]){if(!(r.gapPct>=3&&r.gapPct<=60&&r.last>=5&&r.pmDollarVol>=5e6))continue;cand++;
   const p=`${ROOT}/alpaca/1m/${y}/${j.date}/${r.sym}.csv.gz`;if(!fs.existsSync(p)){miss++;continue}
   const B=zlib.gunzipSync(fs.readFileSync(p)).toString().split("\n").slice(1).map(l=>l.split(",").map(Number)).filter(b=>b[0]>=570&&b[0]<=955);
   const or=B.filter(b=>b[0]<575);if(or.length<3)continue;const H=Math.max(...or.map(b=>b[2])),L=Math.min(...or.map(b=>b[3]));
   const i0=B.findIndex(b=>b[0]>=575&&b[0]<660&&b[2]>H);if(i0<0)continue;const e=Math.max(B[i0][1],H+0.01),R=e-L;if(!(R/e>=0.005))continue;trig++;
   const res={};for(const ex of["sit","trail"]){let stop=L,up=[e],t2=null,hc=0,x=null,t30=null,pkA=0,k;
    for(k=i0;k<B.length;k++){const b=B[k];if(k>i0){if(b[1]<=stop){x=b[1];break}if(b[3]<=stop){x=stop;break}
      while(up.length<5&&b[2]>=e+0.5*up.length*R)up.push(Math.max(b[1],e+0.5*up.length*R));if(t2==null&&b[2]>=e+2*R)t2=Math.max(b[1],e+2*R)}
     else if(b[3]<=stop&&b[4]<=stop){x=stop;break}
     if(t30==null&&b[0]>=B[i0][0]+30)t30=b[4];hc=Math.max(hc,b[4]);pkA=Math.max(pkA,(b[4]-e)/R);if(ex==="trail")stop=Math.max(stop,hc-R);if(k===B.length-1||b[0]>=955){x=b[4];break}}
    const all=(x-e)/R-COST*(e+x)/R,lad=up.reduce((s,q)=>s+(x-q)-COST*(q+x),0)/R/5,half=t2==null?all:((t2-e)+(x-e))/2/R-COST*(e+(t2+x)/2)/R,time=t30!=null&&t30<=e?(t30-e)/R-COST*(e+t30)/R:all;
    res[ex]={all,lad,half,time,t30:t30==null?null:(t30-e)/R-COST*(e+t30)/R,pkA,u:up.length}}
   T.push([j.date,r.sym,+(R/e).toFixed(4),res])}}
 console.error(y,cand,trig,miss)}
const S=(v)=>{const n=v.length,w=v.filter(x=>x>0),l=v.filter(x=>x<=0),a=q=>q.reduce((s,x)=>s+x,0),m=a(v)/n,sd=Math.sqrt(a(v.map(x=>(x-m)**2))/n);return{n,win:+(100*w.length/n).toFixed(1),mean:+m.toFixed(4),se:+(sd/Math.sqrt(n)).toFixed(4),pf:+(a(w)/-a(l)).toFixed(3),avgW:+(a(w)/w.length).toFixed(2),avgL:+(a(l)/l.length).toFixed(2)}};
const out={cand,trig,miss,medianR:+T.map(t=>t[2]).sort((a,b)=>a-b)[T.length>>1].toFixed(4)};
for(const ex of["sit","trail"]){const o=out[ex]={};for(const k of["all","lad","half","time"])o[k]=S(T.map(t=>t[3][ex][k]));const g=T.filter(t=>t[3][ex].pkA>=1);o.reached1R=g.length;o.endAllLoss=+(100*g.filter(t=>t[3][ex].all<=0).length/g.length).toFixed(1);o.endLadLoss=+(100*g.filter(t=>t[3][ex].lad<=0).length/g.length).toFixed(1);
 const nu=T.filter(t=>t[3][ex].t30!=null&&t[3][ex].t30<=0),yu=T.filter(t=>t[3][ex].t30>0);o.at30={notUp:{n:nu.length,sell:S(nu.map(t=>t[3][ex].t30)).mean,hold:S(nu.map(t=>t[3][ex].all)).mean},up:{n:yu.length,sell:S(yu.map(t=>t[3][ex].t30)).mean,hold:S(yu.map(t=>t[3][ex].all)).mean}};
 o.units=[1,2,3,4,5].map(u=>T.filter(t=>t[3][ex].u===u).length)}
const Y={};T.forEach(t=>{(Y[t[0].slice(0,4)]=Y[t[0].slice(0,4)]||[]).push(t)});out.years=Object.keys(Y).map(y=>[y,Y[y].length,S(Y[y].map(t=>t[3].sit.all)).mean,S(Y[y].map(t=>t[3].sit.lad)).mean]);
fs.writeFileSync(OUT,JSON.stringify(out,null,1));console.log(JSON.stringify(out));
