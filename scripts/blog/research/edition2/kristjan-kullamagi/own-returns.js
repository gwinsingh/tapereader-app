// The seven yearly returns he read from his own journal on stream (1 Nov 2019; 9 Jun 2020).
const r=[352,646,107,217,414,89,52];const mean=r.reduce((a,b)=>a+b)/7;const g=r.reduce((a,b)=>a*(1+b/100),1);console.log('arithmetic mean',mean.toFixed(1),'growth multiple',g.toFixed(0),'compound per year %',(100*(g**(1/7)-1)).toFixed(1));
const t=r.reduce((a,b)=>a*(1+0.7*b/100),1);console.log('with 30% tax on each year\'s gain: multiple',t.toFixed(0),'compound',(100*(t**(1/7)-1)).toFixed(1));
console.log('account path: 9,100 (May 2013) to 3.7m (Jan 2020) = x',(3.7e6/9100).toFixed(0),'; to 105m (Nov 2021) = x',(105e6/9100).toFixed(0));
console.log('268% a year for seven years would be x',(3.68**7).toFixed(0));
