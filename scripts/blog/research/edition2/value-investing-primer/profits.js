// node profits.js : did the index rise in the years when profits rose? Calendar years, December to December, Shiller (December = month average; profits of the last 12 months)
const M=require("./horizon.js"),D={};M.forEach(x=>{if(x.m===12)D[x.y]=x});const Y=Object.keys(D).map(Number).filter(y=>D[y-1]&&D[y+1]&&D[y].e&&D[y-1].e);
const c=(X,Z)=>{const n=X.length,a=X.reduce((p,q)=>p+q)/n,b=Z.reduce((p,q)=>p+q)/n;let s=0,u=0,v=0;X.forEach((x,i)=>{s+=(x-a)*(Z[i]-b);u+=(x-a)**2;v+=(Z[i]-b)**2});return s/Math.sqrt(u*v)};
for(const s of [1872,1950,1990]){const y=Y.filter(k=>k>=s&&D[k].e),pr=y.map(k=>D[k].p/D[k-1].p-1),e=y.map(k=>D[k].e/D[k-1].e-1),y2=y.filter(k=>D[k+1].e),n2=y2.map(k=>D[k+1].e/D[k].e-1),p2=y2.map(k=>D[k].p/D[k-1].p-1);
 const up=e.map((x,i)=>[x>0,pr[i]>0]);const lg=a=>a.map(x=>Math.log(1+x));
 console.log(s,y[y.length-1],"years",y.length,"corr same year",c(lg(e),lg(pr)).toFixed(2),"with NEXT year's profits",c(lg(n2),lg(p2)).toFixed(2),"| profits up:",up.filter(u=>u[0]).length,"index up",up.filter(u=>u[0]&&u[1]).length,"| profits down:",up.filter(u=>!u[0]).length,"index up",up.filter(u=>!u[0]&&u[1]).length);
 console.log("  profits down, years:",y.filter((k,i)=>e[i]<=0&&k>=1990).map(k=>k+" "+(100*(D[k].e/D[k-1].e-1)).toFixed(0)+"/"+(100*(D[k].p/D[k-1].p-1)).toFixed(0)).join(", "))}
const g=(a,b)=>{const x=M.find(z=>z.t===a),y=M.find(z=>z.t===b);return`${a}->${b} price ${(100*(y.p/x.p-1)).toFixed(1)} earnings ${(100*(y.e/x.e-1)).toFixed(1)} P/E ${(x.p/x.e).toFixed(1)} -> ${(y.p/y.e).toFixed(1)}`};console.log(g("2025-09","2026-09"),g("2024-12","2025-12"));
