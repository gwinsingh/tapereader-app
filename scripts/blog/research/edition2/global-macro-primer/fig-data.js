const fs=require("fs"),P=__dirname+"/data/",J=f=>JSON.parse(fs.readFileSync(P+f)),C=J("case-1m.json"),F=J("funds-1d.json");
const px=(b,h)=>{let c=null;for(const x of b){if(x[0]>h)break;c=x[4]}return c};
const T=[];for(let m=9*60+30;m<=16*60;m+=5)T.push(m);const lab=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"),hh=m=>Math.floor(m/60)*100+m%60;
const D="2024-12-18",out={x:T.map(lab)};
for(const s of ["SPY","IEF","UUP","GLD"]){const a=F[s].map(x=>[x.t.slice(0,10),x.c]),r=a.find(x=>x[0]===D)[1]/a.find(x=>x[0]==="2024-12-17")[1],b=C[D][s].filter(x=>x[0]<1600),close=C[D][s].filter(x=>x[0]<=1600).pop()[4],base=close/r;
 out[s]=T.map(m=>m===570?+(10000*b[0][1]/base).toFixed(0):m===960?Math.round(10000*r):Math.round(10000*px(b,hh(m-1))/base));}
out.two=["2024-12-18","2026-12-09"].map(d=>{const b=C[d].SPY.filter(x=>x[0]<1600),p=px(b,1359);return T.filter(m=>m>=13*60).map(m=>+(100*(px(b,hh(m-1))/p-1)).toFixed(2))});out.x2=T.filter(m=>m>=780).map(lab);
module.exports=out;if(require.main===module)console.log(JSON.stringify(out));
