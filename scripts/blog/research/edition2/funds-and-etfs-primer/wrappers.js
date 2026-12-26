// One index, several funds: growth of $10,000 with distributions reinvested. node wrappers.js
const fs=require("fs"),L=s=>JSON.parse(fs.readFileSync(__dirname+"/data/"+s+".json")).rows,E="2026-12-24";
const at=(r,d)=>{let x=null;for(const q of r){if(q[0]<=d)x=q;else break}return x},yrs=(a,b)=>(new Date(b)-new Date(a))/864e5/365.25;
const F=["SP500TR","VFIAX","SPY","RYSPX","RYSYX","SSO","UPRO","SH","SDS","SPXU"];
for(const a of ["2006-07-13","2009-06-25","2016-12-23","2021-12-31","2025-12-31"]){console.log(a,"to",E,yrs(a,E).toFixed(2));for(const s of F){const r=L(s);if(r[0][0]>a)continue;const k=at(r,E)[2]/at(r,a)[2],p=at(r,a);let hi=0,dd=0;for(const q of r)if(q[0]>=a){if(q[2]>hi)hi=q[2];dd=Math.min(dd,q[2]/hi-1)}
console.log("  "+s.padEnd(8),p[0],"$"+(1e4*k).toFixed(k<.01?2:0).padStart(9),((Math.pow(k,1/yrs(a,E))-1)*100).toFixed(2)+"%/y","worst",(dd*100).toFixed(1))}}
// yearly returns: check of the adjusted series against the index
for(const s of ["VFINX","VFIAX","RYSYX","RYSPX"]){const r=L(s),x=L("SP500TR");let o=s;for(let y=2007;y<=2026;y++){const b=y==2026?E:y+"-12-31",a=(y-1)+"-12-31";o+=" "+(((at(r,b)[2]/at(r,a)[2])/(at(x,b)[2]/at(x,a)[2])-1)*100).toFixed(2)}console.log(o)}
