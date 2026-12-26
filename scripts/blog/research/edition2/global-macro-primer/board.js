// Five free gauges and one price rule, on the S&P 500, 1990 to 2026. A reading is used at the close of its own day (NFCI: five days after its Friday, its day of publication); one and two days of extra delay are tested in review-check.js.
const L=require("./load.js"),fs=require("fs");const f=(x,d=1)=>x==null||isNaN(x)?"-":(x>=0?"+":"")+x.toFixed(d);
const all=L.yahoo("GSPC"),spx=all.filter(x=>x.d>="1988-06-01"),C=spx.map(x=>x.c),D=spx.map(x=>x.d);
const ser=(a,lag=0)=>{let j=-1,o=[];const add=(d,n)=>new Date(new Date(d).getTime()+n*864e5).toISOString().slice(0,10);const b=a.map(x=>[lag?add(x.d,lag):x.d,x.c]);for(const d of D){while(j+1<b.length&&b[j+1][0]<=d)j++;const age=j<0?1e9:(new Date(d)-new Date(b[j][0]))/864e5;o.push(age>12?null:b[j][1])}return o};
const t=L.tsy(),y2=new Map(L.fred("DGS2").map(x=>[x.d,x.c])),y10=new Map(L.fred("DGS10").map(x=>[x.d,x.c]));t.forEach(x=>{if(x.y2)y2.set(x.d,x.y2);if(x.y10)y10.set(x.d,x.y10)});
const curve=ser([...y10].filter(([d])=>y2.has(d)).sort((a,b)=>a[0]<b[0]?-1:1).map(([d,v])=>({d,c:v-y2.get(d)})));
const baaF=L.fred("BAA10Y"),baa=ser(baaF),nfci=ser(L.fred("NFCI"),5),vix=ser(L.vix());
const avg=(a,n)=>{const o=[];let s=0,q=[];a.forEach((v,i)=>{q.push(v);s+=v||0;if(q.length>n)s-=q.shift()||0;o.push(q.length===n&&q[0]!=null?s/n:null)});return o};
// breadth: share of the 49 industry portfolios (Kenneth French) above their own 200-day average
const breadth=fs.readFileSync(__dirname+"/data/breadth.csv","utf8").trim().split("\n").slice(1).map(l=>l.split(",")).map(x=>({d:x[0],c:+x[1]})); // made by breadth.js
const br=ser(breadth),ma=avg(C,200),bavg=avg(baa,252);
const S={curve:curve.map(v=>v==null?null:v<0),spread:baa.map((v,i)=>v==null||bavg[i]==null?null:v>bavg[i]),nfci:nfci.map(v=>v==null?null:v>0),breadth:br.map(v=>v==null?null:v<50),vix:vix.map(v=>v==null?null:v>25),trend:C.map((v,i)=>ma[i]==null?null:v<ma[i])};
const V={curve,spread:baa,nfci,breadth:br,vix,trend:C.map((v,i)=>ma[i]?100*(v/ma[i]-1):null)};
const i0=D.findIndex(d=>d>="1990-01-02");
// falls of 15% or more from a record close
const falls=[];{let pk=i0;for(let i=D.findIndex(d=>d>="1989-10-01");i<C.length;i++){if(C[i]>=C[pk]||i===D.findIndex(d=>d>="1989-10-01")){pk=i}else{let lo=i,j=i;while(j<C.length&&C[j]<C[pk]){if(C[j]<C[lo])lo=j;j++}const dd=100*(C[lo]/C[pk]-1);if(dd<=-10)falls.push({pk,lo,end:j,dd});i=j-1}}}
const h=21;const fut=i=>{if(i+h>=C.length)return null;let lo=0,r=[];for(let j=1;j<=h;j++){r.push(Math.log(C[i+j]/C[i+j-1]));lo=Math.min(lo,C[i+j]/C[i]-1)}const m=r.reduce((a,b)=>a+b)/h;return{ret:100*(C[i+h]/C[i]-1),vol:100*Math.sqrt(252*r.reduce((s,x)=>s+x*x,0)/h),lo:100*lo}};
const F=C.map((_,i)=>fut(i));
module.exports={D,C,S,V,falls,F,i0,breadth,h,L};
if(require.main===module){
console.log("falls of 10%+ since 1990:");for(const x of falls)console.log(D[x.pk],"→",D[x.lo],f(x.dd),x.end<C.length?"recovered "+D[x.end]:"open"," | at the peak:",Object.keys(S).map(k=>k+" "+(V[k][x.pk]==null?"-":V[k][x.pk].toFixed(2))+(S[k][x.pk]?" ON":"")).join(", "));
const big=falls.filter(x=>x.dd<=-18.5);console.log("\n18.5%+ falls:",big.length,"; how far down when the gauge came on (or on at the peak)");for(const k in S){console.log(k.padEnd(8),big.map(x=>{if(S[k][x.pk])return D[x.pk].slice(0,4)+": on";for(let i=x.pk;i<=x.lo;i++)if(S[k][i])return D[x.pk].slice(0,4)+": "+f(100*(C[i]/C[x.pk]-1))+" ("+(i-x.pk)+"d)";return D[x.pk].slice(0,4)+": never"}).join("  "))}
console.log("\nnext",h,"trading days, gauge on / off");for(const k in S){const on=[],off=[];for(let i=i0;i<C.length;i++)if(F[i]&&S[k][i]!=null)(S[k][i]?on:off).push(F[i]);const q=a=>{const m=n=>a.reduce((s,x)=>s+x[n],0)/a.length;return`ret ${f(m("ret"),2)} vol ${m("vol").toFixed(1)} P(5% lower) ${(100*a.filter(x=>x.lo<=-5).length/a.length).toFixed(0)}% P(up) ${(100*a.filter(x=>x.ret>0).length/a.length).toFixed(0)}%`};console.log(k.padEnd(8),"share on",(100*on.length/(on.length+off.length)).toFixed(0)+"%","ON",q(on),"| OFF",q(off))}
// alarms: gauge comes on after 63 quiet days; what followed in the next 252 days
console.log("\nalarms: comes on after at least 63 days off; worst close within the next 252 days");for(const k in S){const A=[];let q=1e9;for(let i=i0-300>0?i0-300:0;i<C.length;i++){if(S[k][i]){if(q>=63&&i>=i0){let lo=0;for(let j=i;j<Math.min(C.length,i+253);j++)lo=Math.min(lo,C[j]/C[i]-1);A.push([D[i],100*lo,i+252<C.length])}q=0}else if(S[k][i]===false)q++}console.log(k.padEnd(8),"n",A.length,"followed by a further 10%+:",A.filter(x=>x[1]<=-10).length,"20%+:",A.filter(x=>x[1]<=-20).length,"|",A.map(x=>x[0].slice(0,7)+" "+x[1].toFixed(0)+(x[2]?"":"*")).join(", "))}
// number of gauges on
const G=["spread","nfci","breadth","vix"];console.log("\nby number on (credit, conditions, breadth, VIX)");for(let n=0;n<=4;n++){const a=[];for(let i=i0;i<C.length;i++){if(!F[i]||G.some(k=>S[k][i]==null))continue;if(G.filter(k=>S[k][i]).length===n)a.push(F[i])}if(!a.length)continue;const m=k=>a.reduce((s,x)=>s+x[k],0)/a.length;console.log(n,"days",a.length,"ret",f(m("ret"),2),"vol",m("vol").toFixed(1),"P(5% lower)",(100*a.filter(x=>x.lo<=-5).length/a.length).toFixed(0)+"%")}
console.log("\nVIX bucket");for(const [a,b] of [[0,15],[15,20],[20,25],[25,30],[30,99]]){const r=[];for(let i=i0;i<C.length;i++)if(F[i]&&V.vix[i]>=a&&V.vix[i]<b)r.push(F[i]);const m=k=>r.reduce((s,x)=>s+x[k],0)/r.length;console.log(a,b,r.length,"ret",f(m("ret"),2),"vol",m("vol").toFixed(1),"abs day",(m("vol")/Math.sqrt(252)).toFixed(2),"P5",(100*r.filter(x=>x.lo<=-5).length/r.length).toFixed(0))}
const e=C.length-1;console.log("\nlast",D[e],Object.keys(V).map(k=>{let i=e;while(V[k][i]==null)i--;return k+" "+V[k][i].toFixed(2)+" @"+D[i]+(S[k][i]?" ON":"")}).join(" | "),"baa avg",bavg.filter(x=>x).pop());
}
