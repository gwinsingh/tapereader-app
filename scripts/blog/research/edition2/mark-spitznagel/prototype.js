// His own cartoon (Safe Haven Investing, Part One, October 2017): 97% S&P 500, 3% in insurance that is lost every year except when the index
// (with dividends) ends the year down 15% or more, when it makes "payoff" times its cost. Rebalanced each year. Run on real years 1928-2025.
const A=require("./data/annual.json");
const g=(yrs,share,m,lim)=>{let s=0,b=0;yrs.forEach(([y,r])=>{const x=r/100,hit=r<=-lim;s+=Math.log((1-share)*(1+x)+(hit?share*(1+m):0));b+=Math.log(1+x)});return[(Math.exp(s/yrs.length)-1)*100,(Math.exp(b/yrs.length)-1)*100]};
const need=(yrs,share,lim)=>{let a=0,b=5000;for(let i=0;i<80;i++){const m=(a+b)/2,q=g(yrs,share,m,lim);q[0]<q[1]?a=m:b=m}return b>4999?null:(a+b)/2};
const P=(a,b)=>A.filter(r=>r[0]>=a&&r[0]<=b);
console.log("years down 15%+:",A.filter(r=>r[1]<=-15).map(r=>r.join(" ")).join(" | "));
for(const [a,b] of [[1928,2025],[1928,2016],[1997,2016],[2007,2016],[2017,2025],[1928,1949],[1950,1999],[1950,2025],[2000,2025],[1975,1999],[2008,2025]]){const y=P(a,b);console.log(a,b,"n",y.length,"crash",y.filter(r=>r[1]<=-15).length,"9x:",g(y,.03,9,15).map(v=>v.toFixed(2)).join(" vs "),"10x:",g(y,.03,10,15)[0].toFixed(2),"need@3%",(need(y,.03,15)||NaN).toFixed(2))}
console.log("share sensitivity 1928-2025 need:",[1,2,3,3.33,5].map(s=>s+"%:"+need(A,s/100,15).toFixed(2)).join(" "));
console.log("trigger sensitivity:",[10,12,14,15,18,20,25,30].map(l=>l+":"+A.filter(r=>r[1]<=-l).length+"y need "+need(A,.03,l).toFixed(2)).join(" | "));
// each crash year: what multiple makes the insured portfolio lose nothing / equal X
A.filter(r=>r[1]<=-15).forEach(([y,r])=>{const m0=(1-.97*(1+r/100))/.03-1;console.log(y,r,"profit multiple for a flat year",m0.toFixed(1),"with 9x:",((.97*(1+r/100)+.3-1)*100).toFixed(1))});
// running account: insured wealth relative to index at 9x and at 5x
for(const m of [5,7.5,9,12]){let q=1,best="";const o=[];A.forEach(([y,r])=>{const x=1+r/100;q*=(.97*x+(r<=-15?.03*(1+m):0))/x;o.push([y,q])});let run=0,long=0,lo=1e9;console.log("m",m,"rel at",[1931,1937,1973,1974,2001,2002,2007,2008,2021,2022,2025].map(y=>y+":"+o.find(z=>z[0]==y)[1].toFixed(2)).join(" "))}
let w=0,best=0;A.forEach(r=>{r[1]<=-15?w=0:w++;if(w>best){best=w;console.log("longest wait",r[0],w)}});
console.log("avg stand-alone 9x:",(A.reduce((s,r)=>s+(r[1]<=-15?900:-100),0)/A.length).toFixed(1),"%");
