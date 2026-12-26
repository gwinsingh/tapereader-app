// "Five to one" on a 5-minute opening range breakout: how far does price run before the stop? node orb5r.js <archive root> <out.json>
// Rules fixed before the first run (26 Dec 2026); universe and trigger are the ones already fixed for research/edition2/jesse-livermore/orb.js.
//  Universe  each morning's 25 pre-market movers by pre-market money (no funds), 2016-2026; gap +3% to +60%, last pre-market price >= $5, pre-market dollar volume >= $5m. Long only.
//  Trigger   first trade above the high of 09:30-09:34, between 09:35 and 10:59; filled one cent above, or at the minute's open if higher.  R = entry minus low of the opening range (skipped under 0.5% of price).
//  Record    run = highest price in R before the stop is touched (inside a minute the stop is assumed to come first); end = result at the stop or at 15:55; t = result at each later 5-minute mark if not stopped.
//  Cost      0.1% of the price on the way in and on the way out.
const fs=require("fs"),zlib=require("zlib"),[,,ROOT,OUT]=process.argv,T=[];let miss=0;
for(let y=2016;y<=2026;y++){const dir=`${ROOT}/derived/premarket/${y}`;if(!fs.existsSync(dir))continue;
 for(const f of fs.readdirSync(dir).sort()){let j;try{j=JSON.parse(fs.readFileSync(dir+"/"+f))}catch(e){continue}
  for(const r of j.rows||[]){if(!(r.gapPct>=3&&r.gapPct<=60&&r.last>=5&&r.pmDollarVol>=5e6))continue;const p=`${ROOT}/alpaca/1m/${y}/${j.date}/${r.sym}.csv.gz`;if(!fs.existsSync(p)){miss++;continue}
   const B=zlib.gunzipSync(fs.readFileSync(p)).toString().split("\n").slice(1).map(l=>l.split(",").map(Number)).filter(b=>b[0]>=570&&b[0]<=955);const or=B.filter(b=>b[0]<575);if(or.length<3)continue;
   const H=Math.max(...or.map(b=>b[2])),L=Math.min(...or.map(b=>b[3])),i0=B.findIndex(b=>b[0]>=575&&b[0]<660&&b[2]>H);if(i0<0)continue;const e=Math.max(B[i0][1],H+.01),R=e-L;if(!(R/e>=.005))continue;
   let run=0,x=null,xt=0,m={};for(let k=i0;k<B.length;k++){const b=B[k];if(k>i0){if(b[1]<=L){x=b[1];xt=b[0];break}if(b[3]<=L){x=L;xt=b[0];break}run=Math.max(run,(b[2]-e)/R)}else if(b[3]<=L&&b[4]<=L){x=L;xt=b[0];break}else run=Math.max(run,(b[4]-e)/R);
     for(const q of[15,30,60])if(m[q]==null&&b[0]>=B[i0][0]+q)m[q]=+((b[4]-e)/R).toFixed(3);if(k===B.length-1||b[0]>=955){x=b[4];xt=b[0];break}}
   T.push([j.date,r.sym,B[i0][0],+(R/e).toFixed(5),+run.toFixed(3),+((x-e)/R).toFixed(3),xt,m[15]==null?null:m[15],m[30]==null?null:m[30],m[60]==null?null:m[60]])}}
 console.error(y,T.length,miss)}
fs.writeFileSync(OUT,JSON.stringify(T));
