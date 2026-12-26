const fs=require("fs"),path=require("path");const {S}=require("./analyse.js");
const cu=S.filter(x=>x.k==="cup"&&x.vx>=1.4&&x.rs>=60&&x.path&&x.path.length>=60&&x.d<"2026-10-01").sort((a,b)=>a.d<b.d?-1:1);const K=96,pick=[];for(let i=0;i<K;i++)pick.push(cu[Math.floor((i+0.5)*cu.length/K)]);
// order: shuffle with a fixed step so that neighbours in time are not shown one after another
const ord=[];for(let i=0;i<K;i++)ord.push(pick[(i*37)%K]);
const P=ord.map(x=>{const n=x.pre.length,A=36,a=[];for(let k=0;k<A;k++){const z=k/(A-1)*(n-1),f=Math.floor(z);a.push(Math.round((x.pre[f]+(x.pre[Math.min(n-1,f+1)]-x.pre[f])*(z-f))*2)/2);}
 const [r,d,how]=x.r[8];const res=how==="goal"&&d<=60?1:how==="stop"&&d<=60?0:2;const b=x.path.slice(0,res===2?60:d).map(v=>Math.round(v*2)/2);if(res!==2)b[b.length-1]=Math.round(r*200)/2;return {a,b,r:res,n:x.s,y:+x.d.slice(0,4)};});
console.log("cups",cu.length,"shown",K,"goal",P.filter(p=>p.r===1).length,"stop",P.filter(p=>p.r===0).length,"neither in 60",P.filter(p=>p.r===2).length);
fs.writeFileSync(path.join(__dirname,"../../../interactive/william-oneil-cover.js"),fs.readFileSync(path.join(__dirname,"cover.src.js"),"utf8").replace("/*DATA*/null",()=>JSON.stringify(P).replace(/"([abrny])":/g,"$1:")));
