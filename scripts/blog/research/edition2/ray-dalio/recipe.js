// The 30/40/15/7.5/7.5 recipe against 60/40 and stocks.
//  A: on public funds, dividends reinvested, fund fees inside the prices, from 30 Nov 2004 (first month-end at which all five kinds of fund existed; GLD began 18 Nov 2004)
//  B: on index data from end-1971, no costs: S&P 500 daily closes + Shiller dividends; Treasuries repriced each month from constant-maturity yields; World Bank gold; World Bank commodity index + T-bills
// Rebalanced to target at each year-end; A pays 0.05% of the money moved.
const fs=require("fs"),D=__dirname+"/data/";const J=f=>JSON.parse(fs.readFileSync(D+f+".json"));
const csv=(f,i=1)=>fs.readFileSync(f,"utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(r=>r[i]&&r[i]!==".").map(r=>[r[0],+r[i]]);
function me(rows,k){const o={};rows.forEach(r=>o[r[0].slice(0,7)]=r[k]);return o} // last value of the month
const F={};["VFINX","VUSTX","VFITX","GLD","PCRIX","VBMFX","VGTSX","VIPSX","ALLW","RPAR","SPY"].forEach(s=>F[s]=me(J(s),3));
const spx=me(J("_GSPC"),2);const div={};csv(__dirname+"/../warren-buffett/data/shiller.csv",2).forEach(r=>div[r[0].slice(0,7)]=r[1]);
const y20=me(csv(D+"fred_DGS20.csv"),1),y30=me(csv(D+"fred_DGS30.csv"),1),y5=me(csv(D+"fred_DGS7.csv"),1),y10=me(csv(D+"fred_DGS10.csv"),1),tb=me(csv(D+"fred_TB3MS.csv"),1),cpi=me(csv(D+"fred_CPIAUCSL.csv"),1);
const g={},cm={};J("wb").forEach(r=>{g[r[0]]=r[1];cm[r[0]]=r[2]});
function months(a,b){const o=[];let[y,m]=a.split("-").map(Number);for(;;){const k=y+"-"+String(m).padStart(2,"0");o.push(k);if(k===b)break;if(++m>12){m=1;y++}}return o}
function bond(y0,y1,n){y0/=100;y1/=100;const N=2*n-1/6,c=y0/2;let p=0;const r=y1/2;// par bond bought at y0, a month later priced at y1
 p=c*(1-Math.pow(1+r,-2*n))/r+Math.pow(1+r,-2*n);p*=Math.pow(1+r,1/6);return p-1}
exports.bond=bond;
function ret(k,p){return{ // B: monthly returns
 stocks:spx[k]/spx[p]-1+(div[k]||div[Object.keys(div).pop()])/12/spx[p],
 long:bond((y20[p]&&y20[k])?y20[p]:y30[p],(y20[p]&&y20[k])?y20[k]:y30[k],20),mid:bond(y5[p],y5[k],7),ten:bond(y10[p],y10[k],10),gold:g[k]/g[p]-1,com:cm[k]/cm[p]-1+tb[p]/1200,bill:tb[p]/1200}}
function run(ms,w,R,cost,lev){let v=1,h={},path=[[ms[0],1]],yr={};Object.keys(w).forEach(a=>h[a]=w[a]);for(let i=1;i<ms.length;i++){const r=R(ms[i],ms[i-1]);let t=0;for(const a in h){h[a]*=1+r[a];t+=h[a]}
 if(lev){t-=lev(ms[i-1])} // running cost on the whole fund
 path.push([ms[i],t]);if(ms[i].slice(5)==="12"||lev){let mv=0;for(const a in h){mv+=Math.abs(h[a]-w[a]*t);h[a]=w[a]*t}if(cost){const c=mv*cost;for(const a in h)h[a]*=1-c/t;path[path.length-1][1]=t-c}}}return path}
function st(p,rf){const n=(p.length-1)/12,e=p[p.length-1][1]/p[0][1];let pk=0,dd=0,pd,lo,pt,out=0,cur=0;const m=[];p.forEach((x,i)=>{if(x[1]>=pk){pk=x[1];pt=x[0];cur=0}else{cur++;out=Math.max(out,cur)}const d=x[1]/pk-1;if(d<dd){dd=d;pd=pt;lo=x[0]}if(i)m.push(x[1]/p[i-1][1]-1)});const mu=m.reduce((a,b)=>a+b)/m.length,sd=Math.sqrt(m.reduce((a,b)=>a+(b-mu)**2,0)/(m.length-1))*Math.sqrt(12);const y={};p.forEach(x=>{if(x[0].slice(5)==="12")y[x[0].slice(0,4)]=x[1]});
 return{cagr:+((Math.pow(e,1/n)-1)*100).toFixed(2),end:+(e*1e4).toFixed(0),vol:+(sd*100).toFixed(1),dd:+(dd*100).toFixed(1),from:pd,to:lo,longestUnderMonths:out}}
function years(p){const y={};let last=p[0][1];const o=[];p.forEach((x,i)=>{if(i&&(x[0].slice(5)==="12"||i===p.length-1)){o.push([+x[0].slice(0,4),+((x[1]/last-1)*100).toFixed(1)]);last=x[1]}});return o}
const REC={stocks:.3,long:.4,mid:.15,gold:.075,com:.075};
exports.run=run;exports.st=st;exports.months=months;exports.ret=ret;exports.F=F;exports.years=years;exports.REC=REC;exports.tb=tb;exports.cpi=cpi;
if(require.main===module){
 const map={stocks:"VFINX",long:"VUSTX",mid:"VFITX",gold:"GLD",com:"PCRIX",agg:"VBMFX",intl:"VGTSX",tips:"VIPSX"};
 const RF=(k,p)=>{const o={};for(const a in map)o[a]=F[map[a]][k]/F[map[a]][p]-1;o.cash=-(tb[p]||4)/1200;return o};
 const ms=months("2004-11","2026-12"),C=.0005;
 const A={recipe:run(ms,REC,RF,C),"60/40":run(ms,{stocks:.6,agg:.4},RF,C),stocks:run(ms,{stocks:1},RF,0),"28/72 vol-matched":run(ms,{stocks:.42,agg:.58},RF,C)};
 console.log("A. public funds Nov 2004 to 24 Dec 2026");for(const k in A)console.log(k,JSON.stringify(st(A[k])));
 for(const k of ["recipe","60/40","stocks"])console.log(k,years(A[k]).map(x=>x.join(":")).join(" "));
 // shape of the real fund (20 Nov 2026 exposures) run backwards, financed at bills+0.3%, fee 0.85%, rebalanced monthly : hindsight weights
 const L={stocks:.21,intl:.2124,long:.38,mid:.3771,tips:.4363,gold:.16,com:.1629};const s=Object.values(L).reduce((a,b)=>a+b);
 const RL=(k,p)=>RF(k,p);const lw=Object.assign({},L);
 let v=1,path=[[ms[0],1]];for(let i=1;i<ms.length;i++){const r=RF(ms[i],ms[i-1]);let x=0;for(const a in L)x+=L[a]*r[a];x-=(s-1)*((tb[ms[i-1]]||4)/100+.003)/12+.0085/12;v*=1+x;path.push([ms[i],v])}
 console.log("levered shape, sum",s.toFixed(3),JSON.stringify(st(path)),years(path).map(x=>x.join(":")).join(" "));
 for(const s of [.3,.36,.42,.48,.54]){console.log("mix",s,JSON.stringify(st(run(ms,{stocks:s,agg:1-s},RF,C))),"index71",JSON.stringify(st(run(months("1971-12","2025-12"),{stocks:s,ten:1-s},ret,0))))}
 // sub-periods
 for(const [a,b] of [["2004-11","2014-12"],["2014-12","2026-12"],["2019-12","2026-12"],["2025-02","2026-12"]]){const m=months(a,b);console.log(a,b,"recipe",JSON.stringify(st(run(m,REC,RF,C))),"6040",st(run(m,{stocks:.6,agg:.4},RF,C)).cagr,st(run(m,{stocks:.6,agg:.4},RF,C)).dd,"stk",st(run(m,{stocks:1},RF,0)).cagr)}
 console.log("ALLW since 2025-03:",(F.ALLW["2026-12"]/J("ALLW")[0][3]-1)*100,"RPAR since 2019-12",(F.RPAR["2026-12"]/J("RPAR")[0][3]-1)*100);
 console.log("\nB. index data");const mb=months("1971-12","2025-12");
 const B={recipe:run(mb,REC,ret,0),"60/40":run(mb,{stocks:.6,ten:.4},ret,0),stocks:run(mb,{stocks:1},ret,0),bills:run(mb,{bill:1},ret,0),long:run(mb,{long:1},ret,0)};
 for(const k in B)console.log(k,JSON.stringify(st(B[k])));
 for(const [a,b] of [["1971-12","1981-12"],["1974-12","1981-12"],["1981-12","2004-11"],["1981-12","2020-07"],["2004-11","2025-12"],["2020-07","2025-12"]]){const m=months(a,b),n=(m.length-1)/12,inf=(Math.pow(cpi[b]/cpi[a],1/n)-1)*100;const f=w=>{const q=st(run(m,w,ret,0));return q.cagr+" (real "+(((1+q.cagr/100)/(1+inf/100)-1)*100).toFixed(1)+", dd "+q.dd+")"};console.log(a,b,"infl",inf.toFixed(1),"| recipe",f(REC),"| 60/40",f({stocks:.6,ten:.4}),"| stocks",f({stocks:1}),"| bills",f({bill:1}),"| long",f({long:1}))}
 console.log("B years recipe",years(B.recipe).map(x=>x.join(":")).join(" "));console.log("B years 60/40",years(B["60/40"]).map(x=>x.join(":")).join(" "));
 // check of the bond method against the real fund 1986-2004
 const mv=months("1986-05","2026-11");console.log("check long: method",st(run(mv,{long:1},ret2,0)),"VUSTX",st(mv.map(k=>[k,F.VUSTX[k]])));const mi=months("1991-10","2026-11");console.log("check mid",st(run(mi,{mid:1},ret2,0)).cagr,"VFITX",st(mi.map(k=>[k,F.VFITX[k]])).cagr);
 function ret2(k,p){const r=ret(k,p);return{long:r.long,mid:r.mid}}
}
