// Daily clock: junk bonds (HYG) against Treasuries of similar length (half SHY, half IEF), total return. Weak credit = that ratio under its 50-day average. Shares strong = SPY above its 50-day average (total return closes).
const fs=require("fs"),p=__dirname+"/data/";const R=f=>new Map(JSON.parse(fs.readFileSync(p+f+".json")).map(r=>[r[0],r[2]]));
const H=R("HYG"),I=R("IEF"),S=R("SHY"),P=R("SPY");const d=[...H.keys()].filter(x=>I.has(x)&&S.has(x)&&P.has(x));let t=1;const T=d.map((x,i)=>{if(i)t*=1+.5*(I.get(x)/I.get(d[i-1])-1)+.5*(S.get(x)/S.get(d[i-1])-1);return t});
const c=d.map((x,i)=>H.get(x)/T[i]),s=d.map(x=>P.get(x)),ma=(a,i,n)=>{let z=0;for(let k=i-n+1;k<=i;k++)z+=a[k];return z/n};
const G={};for(let i=50;i+20<d.length;i++){const k=(s[i]>ma(s,i,50)?"shares strong":"shares weak")+", "+(c[i]>ma(c,i,50)?"credit strong":"credit weak");let mn=1e9;for(let j=i+1;j<=i+20;j++)mn=Math.min(mn,s[j]);(G[k]=G[k]||[]).push([i,(s[i+20]/s[i]-1)*100,(mn/s[i]-1)*100])}
console.log(d[50],d[d.length-1]);
for(const k in G){const a=G[k],m=a.reduce((x,y)=>x+y[1],0)/a.length;let ep=0,l=-99;a.forEach(x=>{if(x[0]>l+20)ep++;if(x[0]!==l+1||1)l=x[0]});
// block standard error: 20-day non-overlapping starts
const nb=a.length/20,sd=Math.sqrt(a.reduce((x,y)=>x+(y[1]-m)**2,0)/a.length);console.log(k,"days",a.length,"next 20 days mean",m.toFixed(2)+"%","rough se",(sd/Math.sqrt(nb)).toFixed(2),"higher",(a.filter(x=>x[1]>0).length/a.length*100).toFixed(0)+"%","fell 5%+ at some point",(a.filter(x=>x[2]<=-5).length/a.length*100).toFixed(1)+"%")}
