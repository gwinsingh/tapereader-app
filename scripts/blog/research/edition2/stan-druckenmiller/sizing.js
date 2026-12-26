// Simulation: does sizing by a feeling pay? 40 of 100 trades win 2R, the rest lose 1R. One trade in four carries a "strong" feeling.
// Three plans carry the SAME average risk (1% of capital a trade): equal sizes, and k times more on strong trades. node sizing.js
function rng(s){return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
const P=0.4,Q=0.25,PAY=2,RISK=0.01,N=200;
function run(ps,k,runs,seed){const r=rng(seed),pw=(P-Q*ps)/(1-Q),lo=1/(Q*k+1-Q),hi=k*lo;const E=[],S=[],fE=[],fS=[];let better=0,worse=0;
 for(let j=0;j<runs;j++){let a=1,b=1,pa=1,pb=1,da=0,db=0;for(let i=0;i<N;i++){const st=r()<Q,w=r()<(st?ps:pw),R=w?PAY:-1;a*=1+RISK*R;b*=1+RISK*(st?hi:lo)*R;pa=Math.max(pa,a);pb=Math.max(pb,b);da=Math.max(da,1-a/pa);db=Math.max(db,1-b/pb)}E.push(a);S.push(b);fE.push(da);fS.push(db);if(b>a)better++;if(db>da)worse++}
 const m=x=>x.slice().sort((p,q)=>p-q)[Math.floor(x.length/2)];const avg=(Q*hi*(3*ps-1)+(1-Q)*lo*(3*pw-1));return{ps,pw:+pw.toFixed(3),k,hi:+hi.toFixed(2),lo:+lo.toFixed(2),avgR:+avg.toFixed(3),medE:+(100*(m(E)-1)).toFixed(1),medS:+(100*(m(S)-1)).toFixed(1),fallE:+(100*m(fE)).toFixed(1),fallS:+(100*m(fS)).toFixed(1),better:+(100*better/runs).toFixed(0),deeper:+(100*worse/runs).toFixed(0)}}
if(require.main===module){for(const k of [2,3,5])for(const ps of [0.25,0.3,0.35,0.4,0.42,0.45,0.5,0.55,0.6])console.log(JSON.stringify(run(ps,k,20000,11)));
// How many trades until the difference shows? two groups, 2R/-1R, 80% chance to see it at two standard errors
for(const [ps] of [[.45],[.5],[.55],[.6]]){const pw=(P-Q*ps)/(1-Q),v=p=>9*p*(1-p),d=3*(ps-pw);const n=(2+.84)**2*(v(ps)+v(pw)/3)/d**2;console.log("strong",ps,"rest",pw.toFixed(3),"gap R",d.toFixed(2),"strong trades needed",Math.ceil(n),"all",Math.ceil(4*n))}}
