// Exact binomial: chance of at least one hit and of being ahead after n tries. node tries.js
const lf=[0];for(let i=1;i<=3000;i++)lf.push(lf[i-1]+Math.log(i));
function win(p,pr,co,n){let s=0;for(let k=Math.floor(n*co/pr+1e-9)+1;k<=n;k++)s+=Math.exp(lf[n]-lf[k]-lf[n-k]+k*Math.log(p)+(n-k)*Math.log(1-p));return s}
for(const [name,p,pr,co] of [["cheap long shot",.02,1000,5],["dear long shot",.02,1000,30],["lottery number",.001,500,1],["small edge",.52,200,100],["same after costs",.52,200,105],["fair coin",.5,200,100]])
 console.log(name,"worth",p*pr,"cost",co,[1,10,50,100,200,500,2000].map(n=>n+": hit "+(100*(1-(1-p)**n)).toFixed(1)+" ahead "+(100*win(p,pr,co,n)).toFixed(1)).join(" | "));
