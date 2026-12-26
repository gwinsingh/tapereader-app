// node calc2.js : checks on month-end prices, the index with his borrowing, Coca-Cola, Apple, waiting for a fall
const fs=require("fs"),D=JSON.parse(fs.readFileSync(__dirname+"/data/monthly.json")),{B,S}=require("./table.js"),f=(x,d=1)=>x.toFixed(d);
const csv=(n)=>{const o={};fs.readFileSync(__dirname+"/data/"+n+".csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");o[p[0].slice(0,7)]=p.slice(1).map(Number)});return o};
const tb=csv("TB3MS"),g10=csv("GS10"),sh=csv("shiller");
// 1. every pair of month ends since January 1988
{const M=Object.keys(D.TR).filter(m=>D.BRK[m]&&m<="2026-12"),r=M.map(m=>D.BRK[m][0]/D.TR[m][0]);
 for(const [a,b,name] of [["1988-01","1997-12","bought Jan 1988 to Dec 1997"],["1998-12","2026-12","bought Dec 1998 or later"],["2003-01","2026-12","bought Jan 2003 or later"]]){let n=0,w=0;M.forEach((m,i)=>{if(m<a||m>b)return;for(let j=i+120;j<M.length;j++){n++;if(r[j]>r[i])w++}});console.log("month ends, held 10+ years,",name,w+"/"+n,f(100*w/n)+"%")}
 const q=(a,b)=>{const y=(M.indexOf(b)-M.indexOf(a))/12;return [100*(Math.pow(D.BRK[b][0]/D.BRK[a][0],1/y)-1),100*(Math.pow(D.TR[b][0]/D.TR[a][0],1/y)-1)].map(x=>f(x)).join(" / ")};
 console.log("Dec 1998 to Dec 2026",q("1998-12","2026-12")," Dec 2006 to Dec 2026",q("2006-12","2026-12")," Dec 2025 to 24 Dec 2026",q("2025-12","2026-12"));
 // monthly saver
 for(const s of ["1988-01","1996-12","2006-12","2016-12"]){let a=0,b=0,k=0;M.forEach(m=>{if(m<s||m==="2026-12")return;a+=100/D.BRK[m][0];b+=100/D.TR[m][0];k++});console.log("100 a month from",s,"paid",k*100,"Berkshire",f(a*D.BRK["2026-12"][0],0),"index",f(b*D.TR["2026-12"][0],0))}}
// 2. the index with his borrowing
{const c=(y)=>{const m=Object.keys(tb).filter(k=>k.startsWith(y));return m.reduce((s,k)=>s+tb[k][0],0)/m.length};
 const run=(y0,y1,L,cost)=>{let w=1;for(let y=y0;y<=y1;y++){const r=S[y-1965];w*=1+(L*r-(L-1)*cost(y))/100}return (Math.pow(w,1/(y1-y0+1))-1)*100},bk=(y0,y1)=>{let w=1;for(let y=y0;y<=y1;y++)w*=1+B[y-1965]/100;return (Math.pow(w,1/(y1-y0+1))-1)*100};
 for(const [a,b] of [[1977,2011],[1977,1998],[1999,2025],[1977,2025]]){console.log(a+"-"+b,"Berkshire",f(bk(a,b)),"index",f(run(a,b,1,()=>0)),...[1.4,1.6,1.8].map(L=>"| x"+L+" at float cost (bills-3, floor 0) "+f(run(a,b,L,y=>Math.max(0,c(y)-3)))+" at bills+1.5 "+f(run(a,b,L,y=>c(y)+1.5))))}
 let w=1,lo=1,p=1;for(let y=2000;y<=2002;y++)w*=1+1.6*S[y-1965]/100;console.log("x1.6 index 2000-02",f((w-1)*100),"2008",f(1.6*-37))}
// 3. Coca-Cola and the index
{const M=D.KO,T=D.TR;const q=(a,b)=>{const y=(+b.slice(0,4)-+a.slice(0,4))+(+b.slice(5)-+a.slice(5))/12;const A=M[b][1]/M[a][1],I=T[b][0]/T[a][0];return a+" to "+b+" KO x"+f(A,2)+" "+f(100*(Math.pow(A,1/y)-1))+"%  index x"+f(I,2)+" "+f(100*(Math.pow(I,1/y)-1))+"%"};
 ["1988-12","1994-08","1998-06","1998-12"].forEach(a=>console.log(q(a,"2026-12"))); console.log(q("1988-12","1998-06"));console.log("KO price",M["1998-06"][0],M["2026-12"][0])}
// 4. Apple month ends
console.log("AAPL",["2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2025-12","2026-09","2026-12"].map(m=>m+" "+f(D.AAPL[m][0])).join(", "));
// 5. an investor who saves in Treasury bills until the index is 20% under its high (month averages, Shiller), then buys with everything
{const M=Object.keys(sh).filter(m=>m>="1950-01"&&m<="2026-11"); let ld=0; const tr=[1]; for(let i=1;i<M.length;i++){const d=sh[M[i]][1]||null; if(d)ld=d/sh[M[i]][0]; tr.push(tr[i-1]*(sh[M[i]][0]/sh[M[i-1]][0]+ (d?d/12/sh[M[i-1]][0]:ld/12)))}
 for(const yrs of [10,20])for(const X of [10,20,30]){let n=0,lose=0,s=[],never=0;for(let i=0;i+yrs*12<M.length;i++){let u=0,cash=0,v=0,bought=0;for(let k=0;k<yrs*12;k++){const j=i+k;cash=cash*(1+(tb[M[j]]?tb[M[j]][0]:4)/1200)+100;u+=100/tr[j];let hi=0;for(let z=Math.max(0,j-600);z<=j;z++)hi=Math.max(hi,sh[M[z]][0]);if(sh[M[j]][0]<=hi*(1-X/100)){v+=cash/tr[j];cash=0;bought=1}}
  const e=i+yrs*12,A=u*tr[e],W=v*tr[e]+cash;n++;if(W<A)lose++;if(!bought)never++;s.push(W/A)}s.sort((a,b)=>a-b);console.log(yrs+" years, wait for a "+X+"% fall: windows",n,"waiting ended lower",f(100*lose/n)+"%","median",f(100*(s[s.length>>1]-1))+"%","worst",f(100*(s[0]-1))+"%","best",f(100*(s[s.length-1]-1))+"%","never bought",f(100*never/n)+"%")}}
