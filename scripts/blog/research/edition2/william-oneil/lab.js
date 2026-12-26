// Data for interactive/william-oneil-bell.js: closes of both indexes around every fall of 10%, and the signals at four thresholds.
const fs=require("fs"),path=require("path");const {run,load}=require("./ftd.js");
const out={};
for(const [s,from] of [["GSPC","1950-01-04"],["IXIC","1984-10-12"]]){const b=load(s);const T={};let need=new Uint8Array(b.length);
 for(const th of [1,1.25,1.7,2]){T[th]=run(b,{th,from}).map(e=>{const last=e.end;let lo=e.peak;for(let k=e.peak;k<=last;k++)if(b[k][4]<b[lo][4])lo=k;const a=Math.max(0,e.peak-12),z=Math.min(b.length-1,last+12);for(let k=a;k<=z;k++)need[k]=1;
  return [e.peak,e.end,lo,e.signals.map(x=>[x.i,x.day,+x.g.toFixed(1),x.res==="held"?1:x.res==="failed"?0:2,+x.risk.toFixed(1),x.end]),e.missed?1:0];});}
 // keep only the needed bars, renumbered
 const map=new Int32Array(b.length).fill(-1),keep=[];for(let i=0;i<b.length;i++)if(need[i]){map[i]=keep.length;keep.push(i);}
 for(const th in T)T[th]=T[th].map(e=>[map[e[0]],map[e[1]],map[e[2]],e[3].map(x=>[map[x[0]],x[1],x[2],x[3],x[4],map[x[5]]]),e[4]]);
 // closes as 3-significant steps: store log price in 1/1000 as differences, base 36 pairs
 const L=keep.map(i=>Math.round(Math.log(b[i][4])*500));let str="";let p=0;for(const v of L){let d=v-p;p=v;if(d>=-44&&d<=45)str+=String.fromCharCode(d+44+35).replace("\\","~");else str+="!"+(d+5000).toString(36).padStart(4,"0");}
 const D=keep.map(i=>Math.round(Date.parse(b[i][0])/864e5));const runs=[];for(let k=0;k<keep.length;k++)if(!k||keep[k]!==keep[k-1]+1)runs.push(k);
 // dates: gaps to the previous bar, one digit each (weekend 3), first bars of a run in full
 let ds="";const st=[];for(let k=0;k<D.length;k++){const g=k?D[k]-D[k-1]:0;if(k&&g<10)ds+=g;else{ds+="0";st.push([k,D[k]]);}}
 out[s]={c:str,d:ds,st,T};console.log(s,"bars",keep.length,"bytes",str.length+ds.length,"T",JSON.stringify(T).length);
}
fs.writeFileSync(path.join(__dirname,"data","lab.json"),JSON.stringify(out));
