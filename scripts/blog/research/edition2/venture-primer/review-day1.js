// Review: same list, separate count, one assumption changed at a time
const fs=require("fs"),p=require("path");const R=JSON.parse(fs.readFileSync(p.join(__dirname,"data/listings.json")));const L=R.filter(r=>r.y3!=null);
const pc=(a,f)=>a.filter(f).length+" of "+a.length+" = "+(100*a.filter(f).length/a.length).toFixed(1)+"%";
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[(a.length-1)>>1]};const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
console.log("last listing",L.map(r=>r.d).sort().pop(),"n",L.length);
console.log("beat SPY, 3y from first close",pc(L,r=>r.y3>r.s3),"mean s3",mean(L.map(r=>r.s3)),"mean",mean(L.map(r=>r.y3)),"med",med(L.map(r=>r.y3)));
console.log("from first trade",pc(L,r=>r.y3o>r.s3));
console.log("idle money in cash after takeover",pc(L,r=>r.y3c>r.s3));
console.log("small growth fund",pc(L,r=>r.y3>r.g3));
console.log("one year",pc(L,r=>r.y1>r.s1));
console.log("by half a point margin",pc(L,r=>r.y3>r.s3*1.05));
for(const t of [10,15])console.log("first trade at least $"+t,pc(L.filter(r=>r.o0>=t),r=>r.y3>r.s3));
console.log("2020-21",pc(L.filter(r=>/^202[01]/.test(r.d)),r=>r.y3>r.s3),"others",pc(L.filter(r=>!/^202[01]/.test(r.d)),r=>r.y3>r.s3));
console.log("close<open",pc(L,r=>r.c0<r.o0),"equal",pc(L,r=>r.c0===r.o0),"close<open by >1%",pc(L,r=>r.c0/r.o0<.99),"above by >1%",pc(L,r=>r.c0/r.o0>1.01));
