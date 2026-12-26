// "No losing calendar year": how likely with a 30% average year? Yearly returns lognormal, mean 30%, spread s; 29 years (1982-2010) in a row above zero. node norisk.js
const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x>=0?y:-y},Phi=z=>.5*(1+erf(z/Math.SQRT2));
for(const s of [.12,.15,.2,.25,.3]){const v=Math.log(1+(s/1.3)**2),m=Math.log(1.3)-v/2,p=Phi(-m/Math.sqrt(v));console.log("spread",s,"losing year",(100*p).toFixed(1)+"%","29 clean",(100*(1-p)**29).toFixed(0)+"%")}
