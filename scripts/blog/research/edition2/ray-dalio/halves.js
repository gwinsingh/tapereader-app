// Pure Alpha II by year (press reports; 2009, 2014, 2016 unconfirmed, 2022 derived) against 60/40 and stocks (public funds). Annual rebalancing, no cost.
const {run,st,months,F,years}=require("./recipe.js"),{corr}=require("./bets.js");
const PA=[9.4,3,44.8,25,.8,5.25,3.6,4.7,2.4,1.2,14.6,-.5,-12.6,8,9.2,-7.6,11.3,33];const V=F.VFINX,B=F.VBMFX,RF=(k,p)=>({stocks:V[k]/V[p]-1,agg:B[k]/B[p]-1});const m=months("2007-12","2025-12");
const S=years(run(m,{stocks:1},RF,0)).map(x=>x[1]),X=years(run(m,{stocks:.6,agg:.4},RF,0)).map(x=>x[1]);
const g=(a,i,j)=>{let v=1,pk=1,dd=0;for(let k=i;k<=j;k++){v*=1+a[k]/100;pk=Math.max(pk,v);dd=Math.min(dd,v/pk-1)}return[((Math.pow(v,1/(j-i+1))-1)*100).toFixed(2)+"%/yr","worst year "+Math.min(...a.slice(i,j+1)),"yearly fall "+(dd*100).toFixed(1)].join(" ")};
const mix=X.map((x,i)=>x/2+PA[i]/2);for(const [n,a] of [["PA II",PA],["60/40",X],["stocks",S],["half PA, half 60/40",mix]])console.log(n.padEnd(20),"2008-25",g(a,0,17),"| 2008-11",g(a,0,3),"| 2012-24",g(a,4,16));
console.log("yearly correlation PA-stocks",corr(PA,S).toFixed(2),"PA-60/40",corr(PA,X).toFixed(2));
const sd=a=>{const q=a.reduce((x,y)=>x+y)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-q)**2,0)/(a.length-1))};console.log("sd",sd(PA).toFixed(1),sd(X).toFixed(1),sd(mix).toFixed(1));
