// Arithmetic for the hand test and the stopping number in the reader-first version. node hand-test.js
// Rule A wins 40% of trades at 2R and loses 1R otherwise (+0.2R). Rule Z wins a third at 2R (worth nothing).
const C=(n,p)=>{const a=[];let v=Math.pow(1-p,n);for(let k=0;k<=n;k++){a.push(v);v=v*(n-k)/(k+1)*p/(1-p)}return a},lo=(n,p,k)=>C(n,p).slice(0,k+1).reduce((s,x)=>s+x,0);
for(const [n,p,t] of [[50,.4,"A"],[50,1/3,"Z"],[100,.4,"A"],[100,1/3,"Z"],[200,.4,"A"],[200,1/3,"Z"]]){console.log(t,n);for(let k=Math.floor(n*.2);k<=n*.5;k++){const P=lo(n,p,k);if(P>.01&&P<.99)console.log("  wins",k,"sum",3*k-n,"at most",(P*100).toFixed(1),"at least",((1-lo(n,p,k-1))*100).toFixed(1))}}
const z=1-lo(50,1/3,19);console.log("nothing, 50 trades, 20+ wins",z,"best of 5",1-(1-z)**5,"best of 10",1-(1-z)**10);
let s=7;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
for(const n of [50,100,200]){const L=[],D=[];for(let i=0;i<20000;i++){let l=0,m=0,e=0,pk=0,d=0;for(let j=0;j<n;j++){if(r()<.4){e+=2;l=0}else{e-=1;l++}m=Math.max(m,l);pk=Math.max(pk,e);d=Math.max(d,pk-e)}L.push(m);D.push(d)}L.sort((a,b)=>a-b);D.sort((a,b)=>a-b);console.log(n,"trades: longest losing run median",L[1e4],"95%",L[19000],"deepest fall R median",D[1e4],"95%",D[19000])}
