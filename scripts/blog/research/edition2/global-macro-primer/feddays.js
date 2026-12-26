// What four markets did on the days of Fed decisions, February 1994 to December 2026.
const L=require("./load.js"),fs=require("fs"),{st}=L;const f=(x,d=2)=>(x>=0?"+":"")+x.toFixed(d);
const meet=JSON.parse(fs.readFileSync(__dirname+"/data/fomc-meetings.json")).filter(m=>m.kind==="meeting"&&m.date<"2026-12-25").map(m=>m.date);
// target changes on the decision day (single target to 15 Dec 2008, then the upper limit; FRED stamps later ones a day after)
const ch=new Map();{const S=new Set(meet);let p=null;for(const s of ["DFEDTAR","DFEDTARU"])for(const x of L.fred(s)){if(p!==null&&x.c!==p){const prev=new Date(new Date(x.d)-864e5).toISOString().slice(0,10);const first=x.d==="2008-12-16";const d=first||S.has(x.d)||s==="DFEDTAR"?x.d:prev;ch.set(d,Math.round((x.c-p)*100))}p=x.c}ch.set("2026-12-09",25)}
const spx=L.yahoo("GSPC"),dxy=L.yahoo("DXY"),gld=L.yahoo("GLD"),t=L.tsy(),vix=L.vix();
const ret=a=>{const m=new Map();for(let i=1;i<a.length;i++)m.set(a[i].d,100*(a[i].c/a[i-1].c-1));return m},dif=(a,k)=>{const m=new Map();for(let i=1;i<a.length;i++)if(a[i][k]&&a[i-1][k])m.set(a[i].d,Math.round(100*(a[i][k]-a[i-1][k])));return m};
const A={spx:ret(spx),y10:dif(t,"y10"),y2:dif(t,"y2"),dxy:ret(dxy),gld:ret(gld),rng:new Map(spx.map((x,i)=>[x.d,i?100*(Math.max(x.h,spx[i-1].c)-Math.min(x.l,spx[i-1].c))/spx[i-1].c:NaN]))};
const kind=d=>{const c=ch.get(d)||0;return c>0?"hike":c<0?"cut":"hold"};
const ev=meet.map(d=>({d,k:kind(d),bps:ch.get(d)||0,...Object.fromEntries(Object.keys(A).map(k=>[k,A[k].get(d)]))}));
module.exports={ev,ch,meet,A,spx,dxy,gld,t,vix};
if(require.main===module){
console.log("changes since 1994, not on a scheduled day:",[...ch].filter(([d])=>d>="1994"&&!meet.includes(d)).map(x=>x.join(" ")).join(", "));
const c={};ev.forEach(e=>c[e.k]=(c[e.k]||0)+1);console.log("scheduled decision days",ev.length,ev[0].d,ev[ev.length-1].d,c);console.log("missing",Object.keys(A).map(k=>k+" "+ev.filter(e=>e[k]==null).length+"/"+(ev.find(e=>e[k]!=null)||{}).d).join(", "));
const M=new Set(meet),T0=(k)=>k==="gld"?"2004-11-19":"1994-02-04";
for(const k in A){const other=[...A[k]].filter(([d])=>d>=T0(k)&&!M.has(d)).map(x=>x[1]),fd=ev.map(e=>e[k]).filter(x=>x!=null);const abs=a=>st(a.map(Math.abs));
 console.log("\n"+k,"mean |move| Fed",abs(fd).m.toFixed(3),"±"+(1.96*abs(fd).se).toFixed(3),"other",abs(other).m.toFixed(3),"ratio",(abs(fd).m/abs(other).m).toFixed(2),"| median |move|",abs(fd).med.toFixed(2),abs(other).med.toFixed(2),"| mean fed",f(st(fd).m,3),"±"+(1.96*st(fd).se).toFixed(3),"other",f(st(other).m,3));
 for(const g of ["hike","cut","hold"]){const s=st(ev.filter(e=>e.k===g&&e[k]!=null).map(e=>e[k]));console.log("  ",g.padEnd(5),"n",s.n,"mean",f(s.m),"±"+(1.96*s.se).toFixed(2),"median",f(s.med),"10-90%",f(s.p10),f(s.p90),"min/max",f(s.min),f(s.max),"up",s.up)}}
console.log("\nS&P by what the 2-year yield did that day (bp)");for(const [n,q] of [["fell 5+",e=>e.y2<=-5],["within 5",e=>Math.abs(e.y2)<5],["rose 5+",e=>e.y2>=5]]){const e=ev.filter(q);for(const k of ["spx","y10","dxy","gld"]){const s=st(e.map(x=>x[k]).filter(x=>x!=null));console.log(" ",n.padEnd(9),k,"n",s.n,"mean",f(s.m),"±"+(1.96*s.se).toFixed(2),"med",f(s.med),"p10/90",f(s.p10),f(s.p90),"up",s.up)}const kk={};e.forEach(x=>kk[x.k]=(kk[x.k]||0)+1);console.log("   ",kk)}
const cor=(x,y)=>{const a=st(x),b=st(y);return x.reduce((s,v,i)=>s+(v-a.m)*(y[i]-b.m),0)/(x.length-1)/a.sd/b.sd};
{const e=ev.filter(x=>x.y2!=null);for(const k of ["spx","y10","dxy","gld"]){const g=e.filter(x=>x[k]!=null);console.log("corr with 2y change",k,cor(g.map(x=>x.y2),g.map(x=>x[k])).toFixed(2),g.length)}console.log("corr with size of the target change, S&P",cor(e.map(x=>x.bps),e.map(x=>x.spx)).toFixed(2));for(const [a,b] of [["1994","2007-12"],["2008","2021"],["2022","2027"]]){const g=e.filter(x=>x.d>=a&&x.d<b);console.log("  2y~S&P",a,b,cor(g.map(x=>x.y2),g.map(x=>x.spx)).toFixed(2),g.length)}}
// does the day's direction last?
{const ix=new Map(spx.map((x,i)=>[x.d,i]));for(const h of [1,5,20]){const r=[],a=[];ev.forEach(e=>{const i=ix.get(e.d);if(i+h<spx.length){r.push(100*(spx[i+h].c/spx[i].c-1));a.push(e.spx)}});const same=r.filter((x,i)=>x*a[i]>0).length;const big=a.map((x,i)=>[x,r[i]]).filter(x=>Math.abs(x[0])>=1),bs=big.filter(x=>x[0]*x[1]>0).length;console.log("next",h,"days: corr",cor(a,r).toFixed(2),"same direction",same,"of",r.length,"| after moves of 1%+:",bs,"of",big.length,"| mean after up day",f(st(r.filter((x,i)=>a[i]>0)).m),"after down day",f(st(r.filter((x,i)=>a[i]<0)).m))}
 const pre=ev.map(e=>{const i=ix.get(e.d);return 100*(spx[i-1].c/spx[i-2].c-1)});console.log("day before",f(st(pre).m,3),"±",(1.96*st(pre).se).toFixed(3))}
for(const [a,b] of [["1994","2011-04"],["2011-04","2020"],["2020","2027"],["2016","2027"]]){const g=ev.filter(x=>x.d>=a&&x.d<b).map(x=>x.spx),s=st(g);console.log("S&P on decision day",a,b,"n",s.n,f(s.m,3),"±"+(1.96*s.se).toFixed(3))}
console.log("biggest S&P days",ev.slice().sort((a,b)=>Math.abs(b.spx)-Math.abs(a.spx)).slice(0,10).map(e=>e.d+" "+e.k+e.bps+" "+f(e.spx)+" 2y "+f(e.y2,0)).join(" | "));console.log("last",ev.slice(-8).map(e=>`${e.d} ${e.k} spx ${f(e.spx)} 10y ${f(e.y10,0)} 2y ${f(e.y2,0)} dxy ${f(e.dxy)} gld ${f(e.gld)}`).join("\n"));
}
