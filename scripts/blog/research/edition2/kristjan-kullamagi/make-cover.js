const fs=require('fs'),[,,tpl,c,s,cov,dat]=process.argv;const V=JSON.parse(fs.readFileSync(c,'utf8')).map(v=>+v.toFixed(1)||(v>0?0.1:-0.1));
const R=JSON.parse(fs.readFileSync('research/edition2/kristjan-kullamagi/rule-on-his-entries.json')).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.t-b.t);
const TOP=V.map((v,i)=>[i,R[i].d]).sort((a,b)=>V[b[0]]-V[a[0]]).slice(0,6);
console.log(TOP.map(t=>t+' '+V[t[0]]+' '+R[t[0]].s).join(' | '),'gains',V.filter(v=>v>0).length);
fs.writeFileSync(cov,fs.readFileSync(tpl,'utf8').replace('/*DATA*/',JSON.stringify(V)).replace('/*TOP*/',JSON.stringify(TOP)));
