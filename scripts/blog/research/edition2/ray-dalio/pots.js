// Are an index holding, swing trades and day trades three different bets?   node pots.js <swing trades.json of ../steve-cohen/halving.js> <orb trades of ../paul-tudor-jones/orb5r.js as [date, share, minute, result in R after cost]>
//  Index  SPY, dividends in, 1x.
//  Swing  every 60-day closing high in liquid US shares, bought at the next open, stop 2 ATR, sold after 20 sessions, 0.05% each way (72,947 trades, 2016-2026). Average result per open position per day, in R.
//  Day    every 5-minute opening range breakout, long only, in that morning's pre-market gappers (+3% to +60%), stop under the range, sold 15:55, 0.1% each way. Average of the day's trades, in R.
//  Weekly sums. Also "one person's account": 5 swing positions and 2 day trades a day, drawn at random from the same lists, 500 times.
const fs=require("fs");const {corr}=require("./bets.js");const SPY=JSON.parse(fs.readFileSync(__dirname+"/data/SPY.json")),QQQ=JSON.parse(fs.readFileSync(__dirname+"/data/QQQ.json"));
const T=JSON.parse(fs.readFileSync(process.argv[2])),O=JSON.parse(fs.readFileSync(process.argv[3]));
const D=SPY.map(r=>r[0]).filter(d=>d>="2016-01-04"),ix=new Map(D.map((d,i)=>[d,i]));const wk=d=>{const x=new Date(d+"T00:00Z");return new Date(+x+((5-x.getUTCDay()+7)%7)*864e5).toISOString().slice(0,10)};
const spy=new Array(D.length).fill(0),night=[...spy],intra=[...spy];{const m=new Map(SPY.map((r,i)=>[r[0],i]));D.forEach((d,i)=>{const k=m.get(d),a=SPY[k],b=SPY[k-1];spy[i]=a[3]/b[3]-1;intra[i]=a[2]/a[1]-1;night[i]=(1+spy[i])/(1+intra[i])-1})}
const s=new Array(D.length).fill(0),n=new Array(D.length).fill(0);const inc=[];T.forEach(t=>{const e=ix.get(t.y);if(e==null)return;const q=t.q;for(let k=0;k<q.length&&e+k<D.length;k++){s[e+k]+=q[k]-(k?q[k-1]:0);n[e+k]++}inc.push([e,q])});
const swing=s.map((x,i)=>n[i]?x/n[i]:0);const od={};O.forEach(t=>(od[t[0]]=od[t[0]]||[]).push(t[3]));const day=D.map(d=>od[d]?od[d].reduce((a,b)=>a+b)/od[d].length:null);
const lastO=O[O.length-1][0],lastT=T.map(t=>t.y).sort().pop();console.log("swing trades",T.length,"last entry",lastT,"| day trades",O.length,"last",lastO,"days with a day trade",day.filter(x=>x!=null).length,"of",D.length);
const END=[lastO,lastT,"2026-11-30"].sort()[0];
const W={};D.forEach((d,i)=>{if(d>END)return;const w=wk(d);W[w]=W[w]||{spy:1,intra:1,night:1,swing:0,day:0,nd:0};const o=W[w];o.spy*=1+spy[i];o.intra*=1+intra[i];o.night*=1+night[i];o.swing+=swing[i];if(day[i]!=null){o.day+=day[i];o.nd++}});
let w=Object.keys(W).sort().slice(12);const col=k=>w.map(x=>["spy","intra","night"].includes(k)?W[x][k]-1:W[x][k]);const C={index:col("spy"),swing:col("swing"),day:col("day"),intra:col("intra"),night:col("night")};
const c=(a,b)=>corr(C[a],C[b]).toFixed(2);const eff=(r12,r13,r23)=>{const m=(+r12+ +r13+ +r23)/3;return(3/(1+2*m)).toFixed(2)};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;console.log("weeks",w.length,w[0],w[w.length-1]);console.log("index-swing",c("index","swing"),"index-day",c("index","day"),"swing-day",c("swing","day"),"effective bets at equal risk",eff(c("index","swing"),c("index","day"),c("swing","day")));
console.log("day trades vs SPY open-to-close",c("day","intra"),"vs SPY overnight",c("day","night"));
// bootstrap range of the correlations (blocks of 8 weeks)
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;for(const [a,b] of [["index","swing"],["index","day"],["swing","day"]]){const o=[];for(let q=0;q<2000;q++){const x=[],y=[];while(x.length<w.length){const p=Math.floor(rnd()*(w.length-8));for(let k=0;k<8;k++){x.push(C[a][p+k]);y.push(C[b][p+k])}}o.push(corr(x,y))}o.sort((p,q)=>p-q);console.log(a,b,"95% range",o[50].toFixed(2),o[1949].toFixed(2))}
// years
for(let y=2016;y<=2026;y++){const I=w.map((x,i)=>x.startsWith(y+"")?i:-1).filter(i=>i>=0);const z=k=>I.map(i=>C[k][i]);console.log(y,I.length,"idx-sw",corr(z("index"),z("swing")).toFixed(2),"idx-day",corr(z("index"),z("day")).toFixed(2),"sw-day",corr(z("swing"),z("day")).toFixed(2))}
// the worst tenth of index weeks
const ord=w.map((x,i)=>i).sort((a,b)=>C.index[a]-C.index[b]),bad=ord.slice(0,Math.round(w.length/10)),rest=ord.slice(bad.length);const sd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};
for(const k of ["index","swing","day"]){const p=bad.map(i=>C[k][i]);console.log("worst index weeks n",bad.length,k,"avg",mean(p).toFixed(4),"share losing",(100*p.filter(x=>x<0).length/p.length).toFixed(0)+"%","| other weeks avg",mean(rest.map(i=>C[k][i])).toFixed(4),"losing",(100*rest.filter(i=>C[k][i]<0).length/rest.length).toFixed(0)+"%","| weekly sd",sd(C[k]).toFixed(4))}
console.log("all three lose: worst weeks",(100*bad.filter(i=>C.index[i]<0&&C.swing[i]<0&&C.day[i]<0).length/bad.length).toFixed(0)+"%","other",(100*rest.filter(i=>C.index[i]<0&&C.swing[i]<0&&C.day[i]<0).length/rest.length).toFixed(0)+"%");
// index above/below its 200-day average: swing results
// one person's account
{const byE=D.map(()=>[]);inc.forEach(x=>byE[x[0]].push(x));const R={is:[],id:[],sd:[]};const wi=new Map(w.map((x,i)=>[x,i]));for(let q=0;q<500;q++){const S=new Array(w.length).fill(0),Y=new Array(w.length).fill(0);let open=[];D.forEach((d,i)=>{const j=wi.get(wk(d));open=open.filter(o=>i-o[0]<o[1].length);while(open.length<5&&byE[i].length){const x=byE[i][Math.floor(rnd()*byE[i].length)];if(open.includes(x))break;open.push(x)}if(j==null||d>END)return;open.forEach(o=>{const k=i-o[0];S[j]+=o[1][k]-(k?o[1][k-1]:0)});const l=od[d];if(l){for(let k=0;k<2;k++)Y[j]+=l[Math.floor(rnd()*l.length)]}});R.is.push(corr(C.index,S));R.id.push(corr(C.index,Y));R.sd.push(corr(S,Y))}for(const k in R){R[k].sort((a,b)=>a-b);console.log("one account",k,"median",R[k][250].toFixed(2),"range",R[k][12].toFixed(2),R[k][487].toFixed(2))}}
fs.writeFileSync(__dirname+"/data/pots.json",JSON.stringify({w,index:C.index.map(x=>+x.toFixed(5)),swing:C.swing.map(x=>+x.toFixed(4)),day:C.day.map(x=>+x.toFixed(4))}));
