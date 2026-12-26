// Does a small test tell a day trader that this is a day for size?  node test-orb.js <archive root> <out.json>
// Fixed before the first run (26 Dec 2026):
//  Universe, trigger, R, stop, cost: the 5-minute opening range breakout of ../jesse-livermore/orb.js ("sit": first stop stays, rest sold at 15:55).
//  Test    every breakout of the day that triggered 09:35-09:59, valued at the last price before 10:00 (stopped trades at their loss), after cost.
//  Size    breakouts that trigger 10:00-10:59 the same morning. Question: is their result better when the average test was positive?
//  Day before: the same question with the average finished result of all of yesterday's breakouts.
const fs=require("fs"),zlib=require("zlib");const ROOT=process.argv[2],OUT=process.argv[3],COST=0.001,T=[];
for(let y=2016;y<=2026;y++){const dir=`${ROOT}/derived/premarket/${y}`;if(!fs.existsSync(dir))continue;for(const f of fs.readdirSync(dir).sort()){let j;try{j=JSON.parse(fs.readFileSync(dir+"/"+f))}catch(e){continue}
 for(const r of j.rows||[]){if(!(r.gapPct>=3&&r.gapPct<=60&&r.last>=5&&r.pmDollarVol>=5e6))continue;const p=`${ROOT}/alpaca/1m/${y}/${j.date}/${r.sym}.csv.gz`;if(!fs.existsSync(p))continue;
  const B=zlib.gunzipSync(fs.readFileSync(p)).toString().split("\n").slice(1).map(l=>l.split(",").map(Number)).filter(b=>b[0]>=570&&b[0]<=955);const or=B.filter(b=>b[0]<575);if(or.length<3)continue;
  const H=Math.max(...or.map(b=>b[2])),L=Math.min(...or.map(b=>b[3])),i0=B.findIndex(b=>b[0]>=575&&b[0]<660&&b[2]>H);if(i0<0)continue;const e=Math.max(B[i0][1],H+0.01),R=e-L;if(!(R/e>=0.005))continue;
  let x=null,t10=null;for(let k=i0;k<B.length;k++){const b=B[k];if(b[0]>=600&&t10==null&&B[i0][0]<600)t10=B[k-1]?B[k-1][4]:e;if(k>i0){if(b[1]<=L){x=b[1];break}if(b[3]<=L){x=L;break}}else if(b[3]<=L&&b[4]<=L){x=L;break}if(k===B.length-1||b[0]>=955){x=b[4];break}}
  if(B[i0][0]<600&&t10==null)t10=x;const n=v=>(v-e)/R-COST*(e+v)/R;T.push([j.date,r.sym,B[i0][0],+n(x).toFixed(4),t10==null?null:+n(t10).toFixed(4)]);}}console.error(y,T.length);}
fs.writeFileSync(OUT,JSON.stringify(T));
