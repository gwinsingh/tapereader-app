// The simple rule Universa printed in January 2015: at the start of each month buy third-month S&P 500 puts (11-12 weeks) with a delta of about one hundredth
// (30-35% below the index), as many as make the whole portfolio break even in a month of -20% with volatility as after the low of October 2002. Pay for them out of the portfolio.
// Option prices here are MODEL prices: Black-Scholes, volatility = VIX + a points per 1% the strike is below the index, bills rate as interest, 1.8% dividends.
const vix=require("./data/vix.json"),V=Object.fromEntries(vix),spx=require("./data/spx.json"),tr=Object.fromEntries(require("./data/sptr.json"));
const {rf}=require("./traded.js");const D=spx.filter(r=>r[0]>="1990-01-02"&&V[r[0]]&&tr[r[0]]),K={};D.forEach(r=>{const m=r[0].slice(0,7);if(!K[m])K[m]=r[0]});const M=Object.keys(K).sort(),P=Object.fromEntries(D);
const nc=x=>{const t=1/(1+.2316419*Math.abs(x)),d=.3989422804*Math.exp(-x*x/2),p=d*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>0?1-p:p};
const put=(S,k,T,s,r,q)=>{if(T<=0)return Math.max(0,k-S);const a=s*Math.sqrt(T),d1=(Math.log(S/k)+(r-q+s*s/2)*T)/a;return k*Math.exp(-r*T)*nc(a-d1)-S*Math.exp(-q*T)*nc(-d1)};
const iv=(v,S,k,a)=>(v+a*Math.max(0,(1-k/S)*100))/100;
const add=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10),yr=(a,b)=>(Date.parse(b)-Date.parse(a))/864e5/365;
function run(a,from,to,opt={}){const spread=opt.spread||0,mny=opt.mny||.675,stressV=opt.stressV||42;let W=1,B=1,book=[],prem=0,n=0,yrs=[],back=0;
 const ms=M.filter(m=>m>=from&&m<=to);let peak=1,dd=0;
 for(let i=0;i<ms.length-1;i++){const d0=K[ms[i]],d1=K[ms[i+1]],S0=P[d0],S1=P[d1],r=Math.log(rf(ms[i]))*12,q=.018;
  const k=mny*S0,ex=add(d0,80),T=80/365,pr=put(S0,k,T,iv(V[d0],S0,k,a),r,q);
  // units per 1 of portfolio so that a -20% month breaks even: value after the move at VIX stressV
  const S20=.8*S0,after=put(S20,k,T-1/12,iv(stressV,S20,k,a),r,q);const units=.2*W/(after-pr)*(opt.size||1);
  const cost=units*pr*(1+spread);prem+=cost/W;n++;book.push({k,ex,u:units,c:cost});
  let v0=0,v1=0;const keep=[];let carry=0;book.forEach(o=>{const t0=yr(d0,o.ex),t1=yr(d1,o.ex);const p0=put(S0,o.k,t0,iv(V[d0],S0,o.k,a),r,q);let p1;if(t1<=0){const e=D.filter(z=>z[0]<=o.ex).pop();p1=Math.max(0,o.k-e[1])}else{p1=put(S1,o.k,t1,iv(V[d1],S1,o.k,a),r,q);keep.push(o)}v0+=o.u*p0;v1+=o.u*p1*(t1<=0?1:1)});
  const eq=W-v0-cost+book[book.length-1].u*pr;const R=tr[d1]/tr[d0];W=eq*R+v1;B*=R;
  if(opt.monet){ } book=keep;peak=Math.max(peak,W);dd=Math.min(dd,W/peak-1);yrs.push([ms[i],W/B])}
 const Y=n/12;return{g:(W**(1/Y)-1)*100,b:(B**(1/Y)-1)*100,prem:prem/Y*100,dd:dd*100,path:yrs}}
module.exports={run,put,iv,V,P,K,M};
if(require.main===module)for(const a of [.4,.5,.6,.7,.8]){for(const [f,t] of [["2004-01","2014-07"],["2014-07","2026-12"],["1990-01","2003-12"],["1990-01","2026-12"]]){const x=run(a,f,t);console.log("allow",a,f,t,"hedged",x.g.toFixed(2),"index",x.b.toFixed(2),"diff",(x.g-x.b).toFixed(2),"premium/yr",x.prem.toFixed(2),"dd",x.dd.toFixed(0))}}
