// How many separate bets are really in a basket? Equal-risk positions in N assets; portfolio risk as % of the average single risk; "effective bets" = (single / portfolio)^2
// Weekly returns (Friday closes, dividends reinvested). Risk of each asset = its own volatility inside the window (so the only thing measured is togetherness).
const fs=require("fs"),J=f=>JSON.parse(fs.readFileSync(__dirname+"/data/"+f+".json"));
function wk(s){const o={};J(s).forEach(r=>{const d=new Date(r[0]+"T00:00Z"),k=new Date(d.getTime()+((5-d.getUTCDay()+7)%7)*864e5).toISOString().slice(0,10);o[k]=r[3]});return o}
const SETS={
 "15 kinds of asset":["SPY","EFA","EEM","IWM","VNQ","HYG","LQD","TLT","TIP","GLD","DBC","FXE","FXY","EMB","SHY"],
 "14 kinds":["SPY","EFA","EEM","IWM","VNQ","HYG","LQD","TLT","TIP","GLD","DBC","FXE","FXY","EMB"],
 "9 US sectors":["XLE","XLF","XLK","XLV","XLP","XLU","XLI","XLY","XLB"],
 "10 large tech":["AAPL","MSFT","NVDA","AMZN","META","GOOGL","AVGO","TSLA","AMD","QQQ"],
 "recipe five":["SPY","TLT","IEF","GLD","DBC"], "stocks+long bonds":["SPY","TLT"]};
function corr(a,b){const n=a.length,ma=a.reduce((x,y)=>x+y)/n,mb=b.reduce((x,y)=>x+y)/n;let s=0,p=0,q=0;for(let i=0;i<n;i++){s+=(a[i]-ma)*(b[i]-mb);p+=(a[i]-ma)**2;q+=(b[i]-mb)**2}return s/Math.sqrt(p*q)}
exports.wk=wk;exports.corr=corr;
function stat(set,a,b){const P=set.map(wk);const ks=Object.keys(P[0]).filter(k=>P.every(p=>p[k])).sort();const R=set.map(()=>[]);let n=0;for(let i=1;i<ks.length;i++){if(ks[i]>=a&&ks[i]<=b){n++;P.forEach((p,j)=>R[j].push(p[ks[i]]/p[ks[i-1]]-1))}}
 let s=0,c=0;const N=set.length;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){s+=corr(R[i],R[j]);c++}const m=s/c;return{weeks:n,avg:+m.toFixed(2),risk:+(100*Math.sqrt(1/N+(1-1/N)*m)).toFixed(0),bets:+(1/(1/N+(1-1/N)*m)).toFixed(1)}}
exports.stat=stat;exports.SETS=SETS;
if(require.main===module){
 const W=[["all","2008-01-04","2026-12-24"],["2005-07/pre","2007-12-28","2008-08-29"],["Sep-Dec 2008","2008-09-05","2008-12-31"],["2008","2008-01-04","2008-12-31"],["2013-2019","2013-01-01","2019-12-31"],["2017","2017-01-01","2017-12-31"],["2019","2019-01-01","2019-12-31"],["Feb-Apr 2020","2020-02-21","2020-04-30"],["2020","2020-01-01","2020-12-31"],["2022","2022-01-01","2022-12-31"],["2023","2023-01-01","2023-12-31"],["2024","2024-01-01","2024-12-31"],["2025","2025-01-01","2025-12-31"],["2026","2026-01-01","2026-12-24"]];
 for(const s in SETS){console.log("\n"+s);for(const w of W){try{const r=stat(SETS[s],w[1],w[2]);console.log("  "+w[0].padEnd(14),JSON.stringify(r))}catch(e){console.log(w[0],"-",e.message.slice(0,40))}}}
 // each asset in the three crises: result over the fall
 const E=[["2007-10-09","2009-03-09"],["2020-02-19","2020-03-23"],["2022-01-03","2022-10-14"]];
 console.log("\nresult in each fall, %");for(const s of SETS["15 kinds of asset"].concat(["UUP","IEF"])){const d=J(s);const at=x=>{const r=d.filter(q=>q[0]<=x).pop();return r?r[3]:null};console.log(s.padEnd(5),E.map(e=>{const a=at(e[0]),b=at(e[1]);return a&&b?((b/a-1)*100).toFixed(1):"n/a"}).join("  "))}
}
