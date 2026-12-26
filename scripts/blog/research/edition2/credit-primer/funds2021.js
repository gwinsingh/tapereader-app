// EDHEC distressed index to May 2021, read from the R data file of the PerformanceAnalytics package; beside VWEHX and SPY. Run inside this folder.
const fs=require("fs"),b=require("zlib").gunzipSync(fs.readFileSync("data/edhec.rda"));
let best=null;for(let o=20;o<200;o++){const f=b.readInt32BE(o);if((f&255)===14){const n=b.readInt32BE(o+4);if(n>1000&&n<6000&&n%13===0){best=[o,n];break}}}
const [o,n]=best,R=n/13,v=[];for(let i=0;i<n;i++)v.push(b.readDoubleBE(o+8+8*i));
const mon=i=>(1997+Math.floor(i/12))+"-"+String(i%12+1).padStart(2,"0");const D=v.slice(2*R,3*R);
console.log("rows",R,mon(0),mon(R-1),D.slice(0,4),D.slice(-3));
const old=fs.readFileSync("data/edhec.csv","utf8").trim().split("\n").slice(1).map(l=>+l.split(",")[3]);let diff=0;old.forEach((x,i)=>{if(Math.abs(x-D[i])>1e-4)diff++});console.log("old rows",old.length,"differ",diff);
const last=f=>{const e={};JSON.parse(fs.readFileSync("data/"+f)).forEach(r=>e[r[0].slice(0,7)]=r[2]);return e};const V=last("VWEHX.json"),S=last("SPY.json");
const per=(a,b)=>{let d=1,k=0;for(let i=0;i<R;i++)if(mon(i)>=a&&mon(i)<=b){d*=1+D[i];k++}const p=mon(((+a.slice(0,4)-1997)*12+ +a.slice(5)-2+0));const pm=a.slice(5)==="01"?(+a.slice(0,4)-1)+"-12":a.slice(0,4)+"-"+String(+a.slice(5)-1).padStart(2,"0");const y=k/12,an=x=>((x**(1/y)-1)*100).toFixed(1);return `${a}..${b} dist ${an(d)} junk ${an(V[b]/V[pm])} spy ${an(S[b]/S[pm])} total ${((d-1)*100).toFixed(1)}`};
console.log([per("1997-01","2008-12"),per("2009-01","2020-12"),per("2010-01","2020-12"),per("1997-01","2020-12"),per("1997-01",mon(R-1)),per("2008-01","2008-12"),per("2020-01","2020-03"),per("2009-01","2009-12")].join("\n"));
let hi=1,c=1,hd,dds=[];D.forEach((r,i)=>{c*=1+r;if(c>hi){hi=c;hd=mon(i)}dds.push([c/hi-1,hd,mon(i)])});dds.sort((a,b)=>a[0]-b[0]);console.log(dds[0],dds.filter(x=>x[1]>"2009")[0]);
for(let y=2009;y<=2020;y++)console.log(per(y+"-01",y+"-12"));
