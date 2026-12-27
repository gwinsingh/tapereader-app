// What the two known A-Grade cheques imply, and what they became if held (nobody outside knows whether they were). Prices per share after all splits.
const fs=require("fs"),p=require("path");const D=JSON.parse(fs.readFileSync(p.join(__dirname,"../venture-primer/data/scan.json"))),T=D.days;const f=(x,d=2)=>x.toLocaleString("en-US",{maximumFractionDigits:d});
const U={seed:0.0090625,A:0.07303,B:0.354475,C:3.5635,D:62.05/4,G:48.77};
const sh=60e6/U.G;console.log("Uber shares implied by $60m at 48.77:",f(sh,0),"average price paid",(5e5/sh).toFixed(3),"= B price x",(5e5/sh/U.B).toFixed(2));
console.log("all at seed:",f(5e5/U.seed*U.G/1e6,0),"$m; all at A",f(5e5/U.A*U.G/1e6,0),"$m; all at B",f(5e5/U.B*U.G/1e6,1),"$m; all at C",f(5e5/U.C*U.G/1e6,1));
console.log("multiples to 48.77: seed",f(U.G/U.seed,0),"A",f(U.G/U.A,0),"B",f(U.G/U.B,1),"C",f(U.G/U.C,1));
for(const q of ["A","B","C"]){const s=(sh-5e5/U[q])/(1/U.seed-1/U[q]);console.log("if the rest was bought at",q,"the seed part was $",f(s,0));}
function hold(sym,mark,val,dmark){const n=val/mark,b=D.bars[sym].map(r=>[T[r[0]],r[2]]);let pk=mark,worst=0,w=null,pd=dmark,first=null,below=0,lowAfter=[9e9];for(const [d,c] of b){if(c>pk){pk=c;pd=d;}const dd=c/pk-1;if(dd<worst){worst=dd;w=[pd,pk,d,c];}if(!first&&c>mark)first=d;if(c<lowAfter[0])lowAfter=[c,d];}
 const L=b[b.length-1];console.log(sym,"shares",f(n,0),"first close",b[0],f(n*b[0][1]/1e6,1),"$m | first close above mark",first,"| low",lowAfter,f(n*lowAfter[0]/1e6,1),"$m | peak",pd,pk,f(n*pk/1e6,1),"| worst fall",(100*worst).toFixed(0)+"%",w,"| last",L,f(n*L[1]/1e6,1),"$m");
 let pk2=b[0][1],w2=0,wd;for(const [d,c] of b){pk2=Math.max(pk2,c);if(c/pk2-1<w2){w2=c/pk2-1;wd=[pk2,d,c];}}console.log("   first-close buyer: now x",(L[1]/b[0][1]).toFixed(2),"worst from peak",(100*w2).toFixed(0)+"%",wd,"lowest against purchase",(100*(lowAfter[0]/b[0][1]-1)).toFixed(0)+"%");return b;}
const ub=hold("UBER",48.77,60e6,"2016-03-23");
module.exports={U,hold,D,T};
if(process.argv[2])hold("ABNB",+process.argv[2],90e6,"2016-03-23");
// share of the climb (in doublings) before the listing
const e=5e5/sh;console.log("Uber: doublings from avg entry to first close",Math.log2(41.57/e).toFixed(1),"after",Math.log2(61.67/41.57).toFixed(2));
