// Reviewer's variations on the follow-through day: bar, definition of failure, closes only, conditional baseline, chance range.
const {run,load}=require("./ftd.js");
const wil=(h,n,z=1.645)=>{const p=h/n,d=1+z*z/n,c=(p+z*z/2/n)/d,w=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/d;return (100*(c-w)).toFixed(0)+"-"+(100*(c+w)).toFixed(0);};
for(const [s,from] of [["GSPC","1950-01-04"],["IXIC","1984-10-12"]]){const b=load(s),st=b.findIndex(x=>x[0]>=from);
 // race: from close i, does price reach +win% (close) before breaking R% below (mode low: intraday, close: closing price)
 const race=(i,R,win,m)=>{const e=b[i][4];for(let j=i+1;j<b.length;j++){if((m==="close"?b[j][4]:b[j][3])<e*(1-R/100))return 0;if(b[j][4]>=e*(1+win/100))return 1;}return null;};
 const memo={};const any=(R,win,m,from2=st)=>{R=Math.round(R*2)/2;const k=[R,win,m,from2].join();if(memo[k])return memo[k];let w=0,n=0;for(let i=from2;i<b.length;i+=3){const r=race(i,R,win,m);if(r!=null){n++;w+=r;}}return memo[k]=w/n;};
 for(const th of [1,1.25,1.7,2]){const sg=[].concat(...run(b,{th,from}).map(x=>x.signals));
  const show=(lab,stop,win,m)=>{const z=sg.map(x=>{const R=(1-stop(x)/b[x.i][4])*100;return R>0?[race(x.i,R,win,m),any(R,win,m)]:null}).filter(x=>x&&x[0]!=null);const h=z.reduce((a,x)=>a+x[0],0),n=z.length,a=z.reduce((q,x)=>q+x[1],0)/n;console.log(s,th,lab.padEnd(44),h+"/"+n,(100*h/n).toFixed(0)+"%","90%:",wil(h,n),"any day",(100*a).toFixed(0)+"%");};
  show("low of attempt, intraday (author)",x=>b[x.lo][3],10,"low");show("low of attempt, closes only",x=>Math.min(b[x.lo][4],b[x.lo][3]*1.0),10,"close");
  show("low of the signal day, intraday",x=>b[x.i][3],10,"low");show("low of the signal day, close under it",x=>b[x.i][3],10,"close");show("fixed 5% loss",x=>b[x.i][4]*.95,10,"low");show("fixed 8% loss, +20%",x=>b[x.i][4]*.92,20,"low");}
 // forward returns with a permutation range
 const sg=[].concat(...run(b,{th:1.25,from}).map(x=>x.signals));for(const n of [21,63,126]){const f=i=>(b[i+n][4]/b[i][4]-1)*100;const a=sg.filter(x=>x.i+n<b.length).map(x=>f(x.i));const m=a.reduce((x,y)=>x+y,0)/a.length,sd=Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/a.length);let t=0,c=0;for(let i=st;i+n<b.length;i++){t+=f(i);c++;}console.log(s,"fwd",n,m.toFixed(1),"±",(1.645*sd/Math.sqrt(a.length)).toFixed(1),"every day",(t/c).toFixed(1));}
}
