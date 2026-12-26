// The year after every first rise and first cut since 1994 (a change of the target against the direction of the change before it)
const {ch,A,spx,dxy,gld,t}=require("./feddays.js"),L=require("./load.js"),fs=require("fs");const f=(x,d=1)=>x==null||isNaN(x)?"  -  ":(x>=0?"+":"")+x.toFixed(d);
const gc=L.yahoo("GC");const C=[...ch].sort((a,b)=>a[0]<b[0]?-1:1);let dir=0;const ev=[];for(const [d,b] of C){const s=Math.sign(b);if(dir&&s!==dir&&d>="1994-01")ev.push([d,s>0?"rise":"cut",b]);dir=s;if(d<"1993"&&0)console.log(d,b)}
if(!ev.find(e=>e[0]==="1994-02-04"))ev.unshift(["1994-02-04","rise",25]);
const at=(a,d)=>{let i=a.findIndex(x=>x.d>=d);return i};const N=252;
const path=(a,k,d,mode)=>{let i=at(a,d);if(i<1)return null;const b=a[i-1][k],o=[];for(let j=0;j<=N;j++){const x=a[i-1+j];if(!x)break;o.push(mode?100*(x[k]-b):100*(x[k]/b-1))}return o};
const rows=ev.map(([d,k,b])=>({d,k,b,spx:path(spx,"c",d),y10:path(t.filter(x=>x.y10),"y10",d,1),y2:path(t.filter(x=>x.y2),"y2",d,1),dxy:path(dxy,"c",d),gold:path(gc,"c",d)}));
module.exports={rows};
if(require.main===module){for(const k of ["rise","cut"]){console.log("\nFIRST",k.toUpperCase(),"      S&P 3m   12m  worst | 10y bp 3m 12m | dollar 3m 12m | gold 3m 12m | days");for(const r of rows.filter(r=>r.k===k)){const g=(p,i)=>p&&p[i]!=null?p[i]:NaN;console.log(r.d,String(r.b).padStart(4),"  ",f(g(r.spx,63)),f(g(r.spx,252)),f(Math.min(...r.spx)),"|",f(g(r.y10,63),0),f(g(r.y10,251),0),"|",f(g(r.dxy,63)),f(g(r.dxy,252)),"|",f(g(r.gold,63)),f(g(r.gold,252)),"|",r.spx.length-1)}}
// any 252-day stretch since 1994
const a=spx.filter(x=>x.d>="1994-02-03"),r=[];for(let i=0;i+252<a.length;i++)r.push(100*(a[i+252].c/a[i].c-1));const s=L.st(r);console.log("\nany 252 days: mean",f(s.m),"median",f(s.med),"p10/p90",f(s.p10),f(s.p90),"up",(100*s.up/s.n).toFixed(0)+"%");
fs.writeFileSync(__dirname+"/data/cycles.json",JSON.stringify(rows.map(r=>({d:r.d,k:r.k,spx:r.spx.map(x=>+x.toFixed(1)),y10:r.y10&&r.y10.map(x=>Math.round(x)),dxy:r.dxy.map(x=>+x.toFixed(1)),gold:r.gold&&r.gold.map(x=>+x.toFixed(1))}))));}
