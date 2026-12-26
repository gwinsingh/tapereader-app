// What a far put paid at expiry since 1928, held to the end: buy one per unit of index every month, 3 or 12 months to run, strike 10/20/25% below. Average payout a year in % of index.
const s=require("./data/spx.json");const K={};s.forEach((r,i)=>K[r[0].slice(0,7)]=i);const M=Object.keys(K).filter(k=>k<="2026-11");
for(const T of [1,3,12])for(const d of [5,10,20,25]){const p=[];for(let j=0;j+T<M.length;j++){const a=s[K[M[j]]][1],b=s[K[M[j+T]]][1];p.push([M[j],Math.max(0,(1-d/100)-b/a)*100])}
 const y=(f)=>{const q=p.filter(f);return(q.reduce((x,v)=>x+v[1],0)/q.length*12/T).toFixed(2)};console.log(T+"m",d+"% below","payout a year",y(()=>1),"since 1950",y(r=>r[0]>="1950"),"since 1986",y(r=>r[0]>="1986"),"paid in",(p.filter(r=>r[1]>0).length/p.length*100).toFixed(1)+"%")}
