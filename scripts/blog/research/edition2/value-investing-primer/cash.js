// node cash.js : $100 put into US shares each month, by the CAPE of that month, and left for ten years, against Treasury bills (FRED TB3MS, from 1934)
const M=require("./horizon.js"),fs=require("fs"),tb={};fs.readFileSync(__dirname+"/../warren-buffett/data/TB3MS.csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");tb[p[0].slice(0,7)]=+p[1]});
const i0=M.findIndex(x=>x.t==="1934-01");let b=1;const B=[];let lt=0;for(let i=i0;i<M.length;i++){B[i]=b;lt=tb[M[i].t]||lt;b*=1+lt/1200}
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]};
for(const h of [10,20])for(const [lo,hi] of [[0,15],[15,20],[0,20],[20,25],[25,30],[30,99]]){const S=[];for(let i=i0;M[i+12*h];i++)if(M[i].c>=lo&&M[i].c<hi){const s=Math.pow(M[i+12*h].tr*M[i+12*h].cpi/M[i].tr/M[i].cpi,1/h)-1,c=Math.pow(B[i+12*h]/B[i],1/h)-1;S.push([s*100,c*100,s>c])}if(S.length)console.log(h+"y CAPE",lo,hi,"months",S.length,"shares median",med(S.map(x=>x[0])).toFixed(1),"bills",med(S.map(x=>x[1])).toFixed(1),"shares ahead",(S.filter(x=>x[2]).length/S.length*100).toFixed(0)+"%")}
const v=require("./dials.js");for(const a of [[8,10,10],[11,10,9],[13,20,8],[11,20,9],[9,15,9]])console.log(a.join("/"),v(21.19,...a).toFixed(0));
console.log("months with a higher CAPE than now",M.filter(x=>x.c>M[M.length-1].c).length,"of",M.filter(x=>x.c!=null).length);
