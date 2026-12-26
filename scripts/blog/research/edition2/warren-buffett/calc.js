// node calc.js : the original calculations of the second edition, all from table.js
const {B,S,Y0}=require("./table.js"), n=B.length;
const cum=(a)=>{const w=[1];a.forEach(r=>w.push(w[w.length-1]*(1+r/100)));return w}, wb=cum(B), ws=cum(S);
const g=(w,i,j)=>(Math.pow(w[j]/w[i],1/(j-i))-1)*100; // i,j = year-end index, 0 = end 1964
const E=(i)=>1964+i, f=(x,d=1)=>x.toFixed(d);
console.log("total", f(wb[n]), f(ws[n]), "cagr", f(g(wb,0,n)), f(g(ws,0,n)));
console.log("\nwealth of 1 at end of:"); [1974,1984,1994,1995,1998,2004,2008,2014,2015,2020,2025].forEach(y=>console.log(y, f(wb[y-1964],0), f(100*wb[y-1964]/wb[n],2)+"% of the final sum", "index", f(ws[y-1964],1), f(100*ws[y-1964]/ws[n],1)+"%"));
for (let i=n;i>=0;i--) if (wb[i]<wb[n]/2){console.log("half of the final sum was first held for good after", E(i));break}
console.log("\nratio Berkshire/index, 1964=1; peaks:"); let mx=0; for(let i=0;i<=n;i++){const r=wb[i]/ws[i]; if(r>mx){mx=r;console.log("  new high",E(i),f(r,1))}} console.log("ratio end",f(wb[n]/ws[n],1));
[10,20].forEach(h=>{console.log("\nhold",h); let dec={}; for(let i=0;i+h<=n;i++){const d=g(wb,i,i+h)-g(ws,i,i+h); const k=Math.floor((E(i)+1)/10)*10; (dec[k]=dec[k]||[]).push([E(i),d,g(wb,i,i+h),g(ws,i,i+h)]);} for(const k in dec){const a=dec[k];console.log(k+"s: buyers",a.length,"mean lead",f(a.reduce((s,x)=>s+x[1],0)/a.length),"ahead",a.filter(x=>x[1]>0).length,"min",f(Math.min(...a.map(x=>x[1]))),"max",f(Math.max(...a.map(x=>x[1]))))} });
console.log("\nbought at end of year, held to end 2025: Berkshire, index, lead"); let ah=[]; for(let i=30;i<n;i++){const d=g(wb,i,n)-g(ws,i,n); console.log(E(i),f(g(wb,i,n)),f(g(ws,i,n)),f(d,2)); ah.push([E(i),d])}
let pairs=0,win=0,late=0,latew=0,e=0,ew=0; for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++){pairs++;const a=wb[j]/wb[i]>ws[j]/ws[i];if(a)win++;if(E(i)>=1998){late++;if(a)latew++}if(E(i)<1998){e++;if(a)ew++}} console.log("\npairs",pairs,"ahead",win,f(100*win/pairs),"| bought end-1998 or later",late,latew,f(100*latew/late),"| before",e,ew,f(100*ew/e));
let p5=0,w5=0,p5l=0,w5l=0;for(let i=0;i<n;i++)for(let j=i+10;j<=n;j++){const a=wb[j]/wb[i]>ws[j]/ws[i];if(E(i)<1998){p5++;if(a)w5++}else{p5l++;if(a)w5l++}} console.log("held 10+ years: bought before end-1998",w5+"/"+p5," later",w5l+"/"+p5l);
// best years
const L=B.map((b,i)=>[Y0+i,Math.log((1+b/100)/(1+S[i]/100))]).sort((a,b)=>b[1]-a[1]); const tot=Math.log(wb[n]/ws[n]); let c=0; console.log("\nlead, best years (share of the total log lead, cumulative)"); L.slice(0,15).forEach(x=>{c+=x[1];console.log(x[0],f(100*x[1]/tot),f(100*c/tot))});
const era=(a,b)=>L.filter(x=>x[0]>=a&&x[0]<=b).reduce((s,x)=>s+x[1],0)/tot*100; console.log("share of log lead: 1965-79",f(era(1965,1979)),"1980-89",f(era(1980,1989)),"1990-98",f(era(1990,1998)),"1999-2025",f(era(1999,2025)),"2003-25",f(era(2003,2025)),"2009-25",f(era(2009,2025)));
// after a bad year relative
let lag=B.map((b,i)=>b<S[i]?Y0+i:0).filter(Boolean); console.log("lagged years",lag.length,lag.join(" ")); let run=0,best=0;
// fees: the same record under two contracts, yearly, high-water mark ignored where noted
const fee=(R,fn)=>{let w=1,hw=1;R.forEach(r=>{const o=fn(w,r/100,hw);w=o[0];hw=o[1]});return w};
const two=(w,r,h)=>{let v=w*(1+r);v-=0.02*w;let p=v>h?0.2*(v-h):0;v-=p;return[v,Math.max(h,v)]};
const bpl=(w,r,h)=>{let v=w*(1+r);let base=Math.max(h,w)*1.06;let p=v>base?0.25*(v-base):0;v-=p;return[v,Math.max(h,v)]};
[["none",(w,r)=>[w*(1+r),0]],["2 and 20",two],["his partnership terms",bpl]].forEach(([k,fn])=>{const w=fee(B,fn);console.log(k,"$1,000 becomes $"+Math.round(1000*w).toLocaleString(),f((Math.pow(w,1/n)-1)*100)+"%")});
