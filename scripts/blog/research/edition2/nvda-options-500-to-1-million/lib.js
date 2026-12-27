// Shared by the scripts here: Black-Scholes, the packed daily archive (made by ../mark-minervini/1 to 3), quantiles. Node 16.
const fs=require("fs"),P=require("../options-primer/lib.js");
exports.bs=P.bs;exports.iv=P.iv;exports.R=0.04;
// strike for a given absolute delta
exports.strike=(type,S,T,v,d,r=0.04)=>{let a=S*0.2,b=S*4;for(let i=0;i<50;i++){const m=(a+b)/2,x=Math.abs(P.bs(type,S,m,T,v,r).delta);if(type==="call"?x>d:x<d)a=m;else b=m}return(a+b)/2};
// False jumps in the archive (a ticker used again by another company, reverse splits missing from the split list), found by ../mark-cuban/0-jumps.js:
// such a series is cut at the jumps and only its longest clean stretch is used, as in ../mark-minervini/lib.js.
const CUT={};for(const [k,day] of JSON.parse(fs.readFileSync(__dirname+"/../mark-minervini/data/false-jumps.json")).cuts)(CUT[k]=CUT[k]||[]).push(day);
// Nights on which a spin-off, a special dividend or a share exchange looks like a gap (checked with 0-actions.js). They are left out.
const ACT=new Set("AZN 2026-02-02,IAC 2020-07-01,IAC 2021-05-25,IR 2020-03-02,AABA 2019-09-24,MMM 2024-04-01,DHR 2023-10-02,DD 2019-06-03,DD 2021-02-01,K 2023-10-02,CMCSA 2026-01-05,KDP 2018-07-10,VMW 2021-11-02,HON 2025-10-30,LBRDK 2025-07-15,MET 2017-08-07,ARNC 2020-04-01,BIIB 2017-02-02,FTV 2020-10-09,NVS 2019-04-09,NVS 2023-10-04,APTV 2017-12-05,APTV 2026-04-01,CNX 2017-11-29,AMC 2022-08-22,TGNA 2017-06-01,TRIP 2019-11-19,IBM 2021-11-04,MRK 2021-06-03,RTX 2020-04-03".split(","));
exports.action=(s,day)=>s.split(">").some(x=>ACT.has(x+" "+day));
exports.load=(D)=>{const j=JSON.parse(fs.readFileSync(D+"/clean.json")),B=fs.readFileSync(D+"/clean.bin");const get=(k)=>{const [s,off,N]=j.I[k],b=B.slice(off,off+N*26),d=new Uint16Array(N),x=new Float32Array(N*5),raw=new Float32Array(N);for(let i=0;i<N;i++){d[i]=b.readUInt16LE(i*2);raw[i]=b.readFloatLE(N*22+i*4)}for(let i=0;i<N*5;i++)x[i]=b.readFloatLE(N*2+i*4);if(!CUT[k])return{s,N,d,x,raw};let best=[0,0],st=0;for(let i=1;i<=N;i++)if(i===N||CUT[k].some(z=>d[i]>=z&&d[i-1]<z)){if(i-st>best[1]-best[0])best=[st,i];st=i}const [a,e]=best;return{s,N:e-a,d:d.slice(a,e),x:x.slice(a*5,e*5),raw:raw.slice(a,e)}};return{days:j.days,I:j.I,get}};
exports.q=(a,p)=>{const i=(a.length-1)*p,l=Math.floor(i);return a[l]+(a[Math.min(l+1,a.length-1)]-a[l])*(i-l)};
