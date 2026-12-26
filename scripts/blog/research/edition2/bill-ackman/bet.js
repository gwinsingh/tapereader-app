// The March 2020 hedge as arithmetic. Public inputs only: letter to investors of 26 March 2020 (bought at about 50 basis points a year, worth $2.75bn on 12 March
// when contracts stood at about 140) and the annual report 2019 ($27m of premiums and commissions). Size of the position is INFERRED from those.
// Standard flat-hazard arithmetic: recovery 40%, risk-free 1%, contracts ending 20 Dec 2024 (4.8 years). All contracts treated as investment grade.
const T=4.8,r=0.01,S0=50;const A=(s,t)=>{const h=s/1e4/0.6,k=r+h;return(1-Math.exp(-k*Math.max(0,t)))/k};
const unit=(s,w)=>(s-S0)/1e4*A(s,T-w/52)-S0/1e4*w/52; // per $1 of protection
const N=2.75e9/((140-S0)/1e4*A(140,T-2.5/52));const pl=(s,w)=>N*unit(s,w);
module.exports={pl,N};if(require.main!==module)return;
const f=x=>(x/1e6).toFixed(0)+'m';
console.log('size of position $bn',(N/1e9).toFixed(1),'times firm capital of 6.6bn:',(N/6.5979e9).toFixed(1));
console.log('carry: 1 month',f(-N*S0/1e4/12),'27m buys weeks:',(27e6/(N*S0/1e4)*52).toFixed(1));
for(const [s,w] of [[140,2.5],[150,4],[50,4],[50,13],[50,26],[50,52],[50,104],[50,249],[45,4],[40,4],[40,13],[40,52],[60,4],[75,4],[100,4],[200,4]])console.log('spread',s,'weeks',w,f(pl(s,w)));
for(const n of [40e9,55e9,85e9])console.log('if size were',n/1e9,'10bp tighter in a month:',f(n*unit(40,4)));
console.log('gain/loss: 140 against 40 after a month',(pl(140,2.5)/-pl(40,4)).toFixed(1));
