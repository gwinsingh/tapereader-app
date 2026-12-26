// Reviewer's check of the board of calls. 1) the same 24 scored at other horizons and thresholds; 2) calls found in the note's own sources that the board leaves out, by the same rule;
// 3) the seven warnings on US shares at 6, 12, 24, 36 months against every other start day. node review-calls.js (Yahoo Finance, FRED; data/ from fetch.js)
const fs=require("fs");const Y=n=>JSON.parse(fs.readFileSync("data/y_"+n+".json")).map(r=>[r[0],r[1]]);const F=n=>fs.readFileSync("data/"+n+".csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(r=>r[1]&&r[1]!==".").map(r=>[r[0],+r[1]]);
const at=(a,d)=>a.filter(r=>r[0]<=d).pop(),plus=(d,m)=>{const t=new Date(d+"T00:00:00Z");t.setUTCMonth(t.getUTCMonth()+m);return t.toISOString().slice(0,10)};
const END="2026-12-24",S=Y("GSPC"),E=F("DEXUSEU"),X=Y("DXYNYB"),G=Y("GCF"),T=F("DGS10"),N=Y("NVDA"),HG=Y("HGF");
const C=JSON.parse(fs.readFileSync("data/calls.json"));
console.log("--- threshold 2, 3, 5 and 10%, same horizons; and no '10% his way' clause");
for(const lim of [2,3,5,10])for(const cl of [true,false]){const n={r:0,w:0,n:0};C.forEach(c=>{if(c.k==="lvl"||(c.m===24)){n[c.c]++;return}const v=c.dir*c.end,l=c.k==="pt"?lim/20:lim;n[v>=l?"r":v<=-l?(cl&&c.k==="%"&&c.best>=10?"n":"w"):"n"]++});console.log(lim+"%",cl?"with clause   ":"without clause",JSON.stringify(n))}
console.log("--- the price calls at 6, 12 and 24 months, 3%, no clause");
const ser={"US stocks":S,"Euro":E,"Chinese shares":Y("HSCE"),"Oil":F("DCOILWTICO"),"Amazon":Y("AMZN"),"Gold":G,"US bond yields":T,"Dollar":X,"Nvidia":N};
for(const m of [3,6,12,24]){const n={r:0,w:0,n:0};let k=0;C.forEach(c=>{const s=ser[c.asset];if(!s)return;const a=at(s,c.d),b=at(s,plus(c.d,m));const v=c.dir*(c.k==="pt"?(b[1]-a[1])*20:100*(b[1]/a[1]-1));n[v>=3?"r":v<=-3?"w":"n"]++;k++});console.log(m+" months, "+k+" calls",JSON.stringify(n))}
console.log("--- left out of the board, same rule");
const L=[["2015-04-15",S,1,"US shares keep climbing (InvestmentNews)"],["2015-04-15",E,-1,"dollar keeps rising against the euro (InvestmentNews)"],["2016-11-10",E,-1,"likes the dollar against the euro (CNBC)"],["2020-06-08",S,1,"US shares: breadth could carry them higher (CNBC)"],["2021-05-11",X,-1,"against the dollar (CNBC)"],["2021-05-11",T,1,"interest rates to rise (CNBC)"],["2021-05-11",HG,1,"commodities, copper as stand-in (CNBC)"],["2023-10-26",S,-1,"nothing to be excited about in shares (Fortune)"]];
for(const [d,s,dir,t] of L){const a=at(s,d),b=at(s,plus(d,12)),y=s===T,v=y?b[1]-a[1]:100*(b[1]/a[1]-1),W=s.filter(r=>r[0]>d&&r[0]<=plus(d,12)),best=y?0:Math.max(...W.map(r=>dir*100*(r[1]/a[1]-1)));console.log(d,t.padEnd(56),a[1],b[1],v.toFixed(2)+(y?"pt":"%"),"best",best.toFixed(1),dir*v>=(y?.15:3)?"RIGHT":dir*v<=-(y?.15:3)?(best>=10?"NEITHER":"WRONG"):"NEITHER")}
{const a=at(S,"2021-05-11"),b=at(S,"2021-12-31"),c=at(S,"2022-12-30");console.log("May 2021 call to the end of the year he named",(100*(b[1]/a[1]-1)).toFixed(1)+"%","the year after",(100*(c[1]/b[1]-1)).toFixed(1)+"%")}
console.log("--- seven warnings on US shares against every start day since 11 Sep 2013");
const W7=["2013-09-11","2015-11-03","2016-05-04","2020-05-12","2020-09-09","2021-05-11","2022-06-09"];
for(const m of [6,12,24,36]){const r=d=>{const e=plus(d,m);if(e>END)return null;return 100*(at(S,e)[1]/at(S,d)[1]-1)};const w=W7.map(r),D=S.filter(x=>x[0]>="2013-09-11"&&plus(x[0],m)<=END);let j=0;const all=D.map(x=>{const e=plus(x[0],m);while(j+1<S.length&&S[j+1][0]<=e)j++;return 100*(S[j][1]/x[1]-1)});const av=a=>a.reduce((x,y)=>x+y,0)/a.length;
 let ge=0;for(let q=0;q<20000;q++){let t=0;for(let k=0;k<7;k++)t+=all[Math.floor(Math.random()*all.length)];if(t/7>=av(w))ge++}
 console.log(m+" months:",w.map(x=>x.toFixed(1)).join(" "),"| mean",av(w).toFixed(1),"up",w.filter(x=>x>0).length,"| all days mean",av(all).toFixed(1),"up",(100*all.filter(x=>x>0).length/all.length).toFixed(0)+"%","| 7 random days do at least as well",(100*ge/20000).toFixed(0)+"%")}
