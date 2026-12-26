// node dials.js : what one Costco share is worth for every setting of three dials, and what the price assumes
const val=(e,g,n,r,tail=3)=>{g/=100;r/=100;const t=tail/100;let v=0,c=e,d=1;for(let k=1;k<=n;k++){c*=1+g;d*=1+r;v+=c/d}return v+c*(1+t)/(r-t)/d};
module.exports=val;if(require.main!==module)return;
const E=21.19,P=1051.81;// last four quarters: 20.76 - 4.50 + 5.66 = 21.92; without 0.73 of one-time gains 21.19
console.log("P/E",(P/21.92).toFixed(1),(P/E).toFixed(1));
const all=[];for(let g=2;g<=15;g+=1)for(let n=5;n<=30;n+=5)for(let r=7;r<=11;r+=0.5)all.push([Math.round(val(E,g,n,r)),g,n,r]);all.sort((a,b)=>a[0]-b[0]);const N=all.length,at=p=>all[Math.floor((N-1)*p)];
console.log("settings",N,"lowest",at(0),"10%",at(.1),"quarter",at(.25),"middle",at(.5),"3/4",at(.75),"90%",at(.9),"highest",at(1),"above price",all.filter(a=>a[0]>P).length);
console.log("base 11% 10y 9%",val(E,11,10,9).toFixed(0),"one point: g12",val(E,12,10,9).toFixed(0),"g10",val(E,10,10,9).toFixed(0),"n15",val(E,11,15,9).toFixed(0),"n5",val(E,11,5,9).toFixed(0),"r8",val(E,11,10,8).toFixed(0),"r10",val(E,11,10,10).toFixed(0));
console.log("no growth beyond 3%, 9%",val(E,3,10,9).toFixed(0));
const need=(n,r,e=E,p=P)=>{let a=0,b=60;for(let i=0;i<60;i++){const m=(a+b)/2;val(e,m,n,r)<p?a=m:b=m}return a};
for(const r of [7,8,9,10])console.log("needed growth at",r+"%:",[10,15,20,25,30].map(n=>n+"y "+need(n,r).toFixed(1)).join(", "));
const wants=(g,n,e=E,p=P)=>{let a=3.05,b=40;for(let i=0;i<60;i++){const m=(a+b)/2;val(e,g,n,m)>p?a=m:b=m}return a};
console.log("return if growth 11.2% lasts n years:",[10,15,20,27,30].map(n=>n+"y "+wants(11.2,n).toFixed(1)).join(", "));
console.log("Costco EPS 1999-2026 a year",((Math.pow(20.76/1.18,1/27)-1)*100).toFixed(1),"sales size after 20y at 11%: x",(1.11**20).toFixed(1));
// December 1999: Walmart 69.125, profit 1.25 a share; Costco 91.25 (45.63 after the split), 2.36 (1.18)
for(const [nm,e,p] of [["Walmart 1999",1.25,69.125],["Costco 1999",1.18,45.63]])console.log(nm,"P/E",(p/e).toFixed(1),"needed growth at 9%:",[10,15,20,25,30].map(n=>n+"y "+need(n,9,e,p).toFixed(1)).join(", "),"at 10%:",[10,15,20].map(n=>n+"y "+need(n,10,e,p).toFixed(1)).join(", "));
console.log("Walmart EPS 1.25 to 4.52, 12 years",((Math.pow(4.52/1.25,1/12)-1)*100).toFixed(1));
