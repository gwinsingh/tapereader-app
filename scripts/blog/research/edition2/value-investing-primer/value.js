// node value.js <folder with the unzipped French files> : cheap against dear US shares, 1927 to October 2026
const fs=require("fs"),D=process.argv[2];
function sec(f,head){const L=fs.readFileSync(`${D}/${f}_CSV/${f}.csv`,"utf8").split(/\r?\n/);let i=L.findIndex(l=>l.includes(head));if(i<0)throw f+head;while(!/^\s*,/.test(L[i]))i++;const h=L[i].split(",").map(s=>s.trim()),o=[];for(i++;/^\s*\d/.test(L[i]);i++){const p=L[i].split(",").map(s=>s.trim());o.push([p[0],...p.slice(1).map(Number)])}return{h,o}}
const f1=x=>(x>=0?"+":"")+x.toFixed(2);
// HML
const L=fs.readFileSync(`${D}/F-F_Research_Data_Factors_CSV/F-F_Research_Data_Factors.csv`,"utf8").split(/\r?\n/),mo=L.filter(l=>/^\d{6},/.test(l)).map(l=>l.split(",").map(Number));
const ann={};mo.forEach(r=>{const y=Math.floor(r[0]/100);ann[y]=ann[y]||[1,0];ann[y][0]*=1+r[3]/100;ann[y][1]++});
const an=L.slice(L.findIndex(l=>/Annual/.test(l))).filter(l=>/^\s*\d{4},/.test(l)).map(l=>l.split(",").map(Number));const A={};an.forEach(r=>A[r[0]]=r[3]);
console.log("HML monthly to",mo[mo.length-1][0],"annual years",an[0][0],an[an.length-1][0]);
const st=v=>{const m=v.reduce((a,b)=>a+b)/v.length,s=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length-1));return{m,se:s/Math.sqrt(v.length),n:v.length}};
const per=(a,b)=>{const v=mo.filter(r=>r[0]>=a*100+1&&r[0]<=b*100+12).map(r=>r[3]),s=st(v);return`${f1(s.m*12)} ±${(1.96*s.se*12).toFixed(1)} a year (monthly mean x12)`};
for(const [a,b] of [[1927,2006],[1927,1962],[1963,1991],[1992,2006],[2007,2020],[2021,2026],[2007,2026],[1927,2026]])console.log(a,b,per(a,b));
console.log("annual:",[1999,2000,2007,2016,2018,2019,2020,2021,2022,2023,2024,2025].map(y=>y+" "+A[y]).join(", "),"2026 to Oct",f1((ann[2026][0]-1)*100),ann[2026][1]);
console.log("2026 months",mo.filter(r=>r[0]>202600).map(r=>r[0]+" "+r[3]).join(", "));
// wealth ratio cheap 30% / dear 30% and by other yardsticks
const out={};for(const [f,nm] of [["Portfolios_Formed_on_BE-ME","B/M"],["Portfolios_Formed_on_E-P","E/P"],["Portfolios_Formed_on_CF-P","CF/P"]]){const s=sec(f,"Value Weight Returns -- Monthly"),hi=s.h.indexOf("Hi 30"),lo=s.h.indexOf("Lo 30");
 let H=1,Lw=1;const W=[];s.o.forEach(r=>{H*=1+r[hi]/100;Lw*=1+r[lo]/100;W.push([r[0],H,Lw])});out[nm]=W;
 const at=y=>W.filter(w=>w[0]<=y).pop();const rate=(a,b,k)=>{const x=at(a),y=at(b),n=(Math.floor(b/100)-Math.floor(a/100))+((b%100)-(a%100))/12;return(Math.pow((k?y[k]:y[1]/y[2])/(k?x[k]:x[1]/x[2]),1/n)-1)*100};
 console.log("\n"+nm,W[0][0],W[W.length-1][0]);
 for(const [a,b] of [[W[0][0]<"1950"?192612:196312,200612],[196312,200612],[200612,202010],[200612,202012],[202012,202610],[200612,202610]])console.log(" ",a,b,"cheap",rate(a,b,1).toFixed(1),"dear",rate(a,b,2).toFixed(1),"ratio a year",rate(a,b).toFixed(1),"ratio x",((at(b)[1]/at(b)[2])/(at(a)[1]/at(a)[2])).toFixed(2));
 let pk=0,pd,mn=[9e9];W.forEach(w=>{const x=w[1]/w[2];if(x>pk){pk=x;pd=w[0]}});W.filter(w=>w[0]>=pd).forEach(w=>{const x=w[1]/w[2]/pk;if(x<mn[0])mn=[x,w[0]]});console.log("  peak",pd,"low since",mn[1],(mn[0]*100).toFixed(0)+"% of the peak; now",(at(202610)[1]/at(202610)[2]/pk*100).toFixed(0)+"%");
 // longest wait from a high in the ratio before 2007
 let hiw=0,hd="",best=[0];W.filter(w=>w[0]<=200612).forEach((w,i)=>{const x=w[1]/w[2];if(x>=hiw){hiw=x;hd=i}else if(i-hd>best[0])best=[i-hd,W[hd][0],w[0]]});console.log("  longest wait for a new high before 2007:",(best[0]/12).toFixed(1),"years",best[1],best[2]);
 const roll=[];for(let i=120;i<W.length;i++)roll.push([W[i][0],W[i][1]/W[i][2]>W[i-120][1]/W[i-120][2]]);const pr=roll.filter(r=>r[0]<=200612),po=roll.filter(r=>r[0]>201612);console.log("  ten-year spans won by cheap: ended by 2006",pr.filter(r=>r[1]).length,"of",pr.length,"; ended after 2016",po.filter(r=>r[1]).length,"of",po.length)}
// year-end ratio for the figure, B/M, end 1926 = 1
const W=out["B/M"],Y=[["1926",1]];const b0=W.filter(w=>w[0]<="192612").pop(),r0=b0[1]/b0[2];for(let y=1927;y<=2026;y++){const w=W.filter(w=>w[0]<=y*100+12).pop();Y.push([String(y),+(w[1]/w[2]/r0).toFixed(3)])}
fs.writeFileSync(__dirname+"/data/ratio.json",JSON.stringify(Y));console.log(Y.filter((_,i)=>i%10===0||i>78).map(x=>x.join(" ")).join(", "));
// decades: cheap and dear, a year
const dec={};W.forEach(w=>{});for(let d=1930;d<=2020;d+=10){const a=W.filter(w=>w[0]<=(d-1)*100+12).pop(),b=W.filter(w=>w[0]<=(d+9)*100+12).pop(),n=d===2020?6+10/12:10;console.log(d,"cheap",((Math.pow(b[1]/a[1],1/n)-1)*100).toFixed(1),"dear",((Math.pow(b[2]/a[2],1/n)-1)*100).toFixed(1))}
