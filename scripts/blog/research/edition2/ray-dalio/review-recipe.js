// reviewer: the recipe against 60/40 and 42/58 from each start year, and rebalancing / cost variants
const {run,st,months,F,REC}=require("./recipe.js");const map={stocks:"VFINX",long:"VUSTX",mid:"VFITX",gold:"GLD",com:"PCRIX",agg:"VBMFX"},RF=(k,p)=>{const o={};for(const a in map)o[a]=F[map[a]][k]/F[map[a]][p]-1;return o};
const W={rec:REC,m42:{stocks:.42,agg:.58},m60:{stocks:.6,agg:.4}};
for(let y=2004;y<=2023;y++){const m=months(y+"-12","2026-12");console.log("from end",y,Object.keys(W).map(k=>{const s=st(run(m,W[k],RF,.0005));return k+" "+s.cagr+" dd "+s.dd}).join(" | "))}
for(const [a,b] of [["2004-12","2014-12"],["2004-12","2011-12"],["2004-12","2021-12"],["2014-12","2026-12"]]){const m=months(a,b);console.log(a,b,Object.keys(W).map(k=>{const s=st(run(m,W[k],RF,.0005));return k+" "+s.cagr+" vol "+s.vol+" dd "+s.dd}).join(" | "))}
// monthly and never
const m=months("2004-12","2026-12");function run2(w,when,c){let v=1,h=Object.assign({},w),p=[[m[0],1]];for(let i=1;i<m.length;i++){const r=RF(m[i],m[i-1]);let t=0;for(const a in h){h[a]*=1+r[a];t+=h[a]}if(when(m[i])){let mv=0;for(const a in h){mv+=Math.abs(h[a]-w[a]*t);h[a]=w[a]*t}for(const a in h)h[a]*=1-c*mv/t;t-=c*mv}p.push([m[i],t])}return st(p)}
for(const [n,f] of [["monthly",()=>true],["quarterly",k=>+k.slice(5)%3===0],["yearly June",k=>k.slice(5)==="06"],["never",()=>false]])console.log(n,Object.keys(W).map(k=>{const s=run2(W[k],f,.0005);return k+" "+s.cagr+" dd "+s.dd}).join(" | "));
for(const c of [0,.0005,.002])console.log("cost",c,Object.keys(W).map(k=>k+" "+run2(W[k],k=>k.slice(5)==="12",c).cagr).join(" | "));
