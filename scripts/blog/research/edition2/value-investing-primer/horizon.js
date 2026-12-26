// node horizon.js : Shiller's file (data/shiller.csv, December 2026 edition). Starting CAPE against the real total return a year over the next 1, 5, 10, 20 years.
// column 9 = real total return price (month averages, dividends reinvested), 12 = CAPE, 3 = earnings, 1 = price, 4 = CPI
const fs=require("fs"),R=fs.readFileSync(__dirname+"/data/shiller.csv","utf8").trim().split("\n").map(l=>l.split(",").map(x=>x===""?null:+x));
const M=R.map(r=>({y:Math.floor(r[0]),m:Math.round((r[0]%1)*100),p:r[1],d:r[2],e:r[3],cpi:r[4],tr:r[9],c:r[12],g:r[6]}));
M.forEach(x=>{if(x.m===0)x.m=10;x.t=x.y+"-"+String(x.m).padStart(2,"0")});
// the last months have no dividend yet: real total return carried on with the latest dividend
let last=M.filter(x=>x.tr!=null).pop();
for(let i=0;i<M.length;i++)if(M[i].tr==null){const a=M[i-1],b=M[i];b.d=b.d==null?a.d:b.d;const ra=a.p/a.cpi,rb=b.p/b.cpi;b.tr=a.tr*(rb+b.d/12/b.cpi)/ra}
module.exports=M;if(require.main!==module)return;
const q=(a,p)=>{a=[...a].sort((x,y)=>x-y);const k=(a.length-1)*p,i=Math.floor(k);return a[i]+(a[Math.min(i+1,a.length-1)]-a[i])*(k-i)},f=x=>x==null||isNaN(x)?"--":x.toFixed(1);
const corr=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let a=0,b=0,c=0;X.forEach((x,i)=>{a+=(x-mx)*(Y[i]-my);b+=(x-mx)**2;c+=(Y[i]-my)**2});return a/Math.sqrt(b*c)};
console.log("months",M[0].t,M[M.length-1].t,"CAPE from",M.find(x=>x.c!=null).t,"now",M[M.length-1].c,"dividends to",last.t);
for(const h of [1,3,5,10,20]){const P=[];M.forEach((x,i)=>{if(x.c!=null&&M[i+12*h])P.push([x.c,(Math.pow(M[i+12*h].tr/x.tr,1/h)-1)*100,x.t])});
 const r=corr(P.map(a=>Math.log(a[0])),P.map(a=>a[1]));console.log(`\n${h}y: ${P.length} starts ${P[0][2]}..${P[P.length-1][2]}, about ${(P.length/12/h).toFixed(1)} separate windows, corr(log CAPE) ${r.toFixed(2)} R2 ${(r*r).toFixed(2)}; since 1950 ${(corr(...[P.filter(a=>a[2]>="1950")].flatMap(a=>[a.map(b=>Math.log(b[0])),a.map(b=>b[1])]))**2).toFixed(2)}`);
 for(const [lo,hi] of [[0,10],[10,15],[15,20],[20,25],[25,30],[30,99]]){const S=P.filter(a=>a[0]>=lo&&a[0]<hi),v=S.map(a=>a[1]);if(v.length)console.log(`  CAPE ${lo}-${hi}: n ${v.length} years ${new Set(S.map(a=>a[2].slice(0,4))).size} min ${f(q(v,0))} 10% ${f(q(v,.1))} median ${f(q(v,.5))} 90% ${f(q(v,.9))} max ${f(q(v,1))} below zero ${(v.filter(x=>x<0).length/v.length*100).toFixed(0)}%`)}
 // non-overlapping: January starts every h years, all phases
 if(h>=5){const rs=[];for(let ph=0;ph<h*12;ph+=6){const S=P.filter((_,i)=>i%(12*h)===ph);if(S.length>4)rs.push(corr(S.map(a=>Math.log(a[0])),S.map(a=>a[1])))}console.log("  non-overlapping samples: corr from",f(100*q(rs,0)),"median",f(100*q(rs,.5)),"to",f(100*q(rs,1)),"(x100)")}}
// starts above 30 with completed windows
for(const h of [10,20]){const S=[];M.forEach((x,i)=>{if(x.c>=30&&M[i+12*h])S.push(x.t+":"+f((Math.pow(M[i+12*h].tr/x.tr,1/h)-1)*100))});console.log(h,"above 30:",S.length,S.filter((_,i)=>i%6===0).join(" "))}
// share of months since 1992 above the average known at the time; the cost of obeying it
let s=0,n=0,above=0,tot=0;const first92=M.findIndex(x=>x.t==="1990-01");M.forEach((x,i)=>{if(x.c==null)return;s+=x.c;n++;if(i>=first92){tot++;if(x.c>s/n)above++}});console.log("since 1990 above the average of all earlier months:",above,"of",tot,"average now",f(s/n));
