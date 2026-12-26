// Distressed-debt hedge funds as a group: EDHEC composite index "Distressed Securities" (monthly, as shipped with the open-source PerformanceAnalytics package), beside a junk-bond fund (VWEHX) and the S&P 500 with dividends (SPY).
const fs=require("fs"),p=__dirname+"/data/";const L=fs.readFileSync(p+"edhec.csv","utf8").trim().split("\n").map(l=>l.split(",").map(x=>x.replace(/"/g,"")));const k=L[0].indexOf("Distressed Securities"),ma=L[0].indexOf("Merger Arbitrage");
const yr={},mm=[];L.slice(1).forEach(r=>{const y=r[0].slice(0,4);yr[y]=yr[y]||{d:1,m:1,n:0};yr[y].d*=1+ +r[k];yr[y].m*=1+ +r[ma];yr[y].n++;mm.push([r[0],+r[k],+r[ma]])});
const ann=f=>{const a=JSON.parse(fs.readFileSync(p+f));const e={};a.forEach(r=>e[r[0].slice(0,4)]=r[2]);return e};const v=ann("VWEHX.json"),s=ann("SPY.json");
const Y=Object.keys(yr).filter(y=>yr[y].n===12);const acc={d:1,v:1,s:1,m:1};
Y.forEach(y=>{const d=(yr[y].d-1)*100,m=(yr[y].m-1)*100,V=(v[y]/v[y-1]-1)*100,S=(s[y]/s[y-1]-1)*100;acc.d*=1+d/100;acc.v*=1+V/100;acc.s*=1+S/100;acc.m*=1+m/100;console.log(y,"distressed",d.toFixed(1),"junk fund",V.toFixed(1),"S&P",S.toFixed(1),"merger arb",m.toFixed(1))});
console.log(Y.length,"years",Y[0],Y[Y.length-1],"a year:",Object.entries(acc).map(([a,b])=>a+" "+((b**(1/Y.length)-1)*100).toFixed(1)).join(" "));
let hi=1,c=1,dd=0,hd,md,ld;mm.forEach(r=>{c*=1+r[1];if(c>hi){hi=c;hd=r[0]}if(c/hi-1<dd){dd=c/hi-1;md=hd;ld=r[0]}});console.log("worst fall",(dd*100).toFixed(1),md,ld);console.log("last month",mm[mm.length-1][0],"Mar 2020",mm.filter(r=>r[0]>="2020-02"&&r[0]<"2020-05"));
