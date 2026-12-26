// Small numbers used in the text: the calm years, chance of no crash in 30 years, dice stakes, March 2020 base, payoff schedule of the 2023 letter
const A=require("./data/annual.json"),c=A.filter(r=>r[1]<=-15),n=A.filter(r=>r[1]>-15);const gm=a=>(Math.exp(a.reduce((s,r)=>s+Math.log(1+r[1]/100),0)/a.length)-1)*100,am=a=>a.reduce((s,r)=>s+r[1],0)/a.length;
console.log("crash years",c.length,"mean",am(c).toFixed(1),"geo",gm(c).toFixed(1),"| other",n.length,"geo",gm(n).toFixed(2),"| all mean",am(A).toFixed(2),"geo",gm(A).toFixed(2));
console.log("no crash in 30y",(Math.pow(91/98,30)*100).toFixed(1)+"%","in 10y",(Math.pow(91/98,10)*100).toFixed(1)+"%");
// real 30-year windows: share with insured ahead at gross 10 and 12
for(const g of [10,12,15]){let w=0,k=0;for(let i=0;i+30<=A.length;i++){let q=0;for(let j=i;j<i+30;j++){const x=1+A[j][1]/100;q+=Math.log((.97*x+(A[j][1]<=-15?.03*g:0))/x)}k++;if(q>0)w++}console.log("30-year windows, pays back",g,":",w,"of",k,"ahead")}
// dice
const D=[-.5,.05,.05,.05,.05,.5];const f=(s,ins)=>D.map(d=>s*(1+d)+(1-s)*(ins?(d==-.5?6:0):1));const G=(s,i)=>(Math.exp(f(s,i).reduce((a,x)=>a+Math.log(x),0)/6)-1)*100,M=(s,i)=>(f(s,i).reduce((a,x)=>a+x,0)/6-1)*100;
for(const i of [0,1]){let b=[-9];for(let s=0;s<=100;s++){const g=G(s/100,i);if(g>b[0])b=[g,s]}console.log(i?"insurance":"cash","best stake",b[1],b[0].toFixed(2),"at 40/91:",G(i?.91:.4,i).toFixed(2),"mean",M(i?.91:.4,i).toFixed(2))}console.log("all in",G(1,0).toFixed(2),M(1,0).toFixed(2));
for(const g of [G(1,0),G(.4,0),G(.91,1)])console.log("100 rolls middle player $100 ->",(100*Math.pow(1+g/100,100)).toFixed(0));
// base of the 3,612%
const base=(.4+.9667*12.35)/36.12;console.log("base, weights as on 1 March",base.toFixed(3)+"% of portfolio");
let ix=.9667*(1-.0827),h0=.0333;for(const b of [.0034]){}let lo=0,hi=.02;for(let i=0;i<60;i++){const m=(lo+hi)/2,start=ix+h0+m*5.32,end=ix*(1-.1235)+h0+m*41.44;(end/start-1)<.004?lo=m:hi=m}console.log("base, weights drifted since 1 January",(hi*100).toFixed(3)+"%","hedge points in March",(hi*36.12*100/(ix+h0+hi*5.32)).toFixed(1));
for(const b of [.31,.345])console.log("schedule at base",b,"−10% month:",(4.02*b).toFixed(1),"points; −30%:",(102.51*b).toFixed(1));
console.log("$1m: index",966700,"loses",(966700*.1235).toFixed(0),"hedge gain",(4000+966700*.1235).toFixed(0),"capital",((4000+966700*.1235)/36.12).toFixed(0));
