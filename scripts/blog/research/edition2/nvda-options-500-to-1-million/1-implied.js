// What does a share's option market charge, given how much the share has just moved? Cboe's 30-day volatility indexes of five shares (files of ../options-primer/data)
// against trailing close-to-close volatility of 5, 20 and 250 days, 2016 to 2026. Then the same formula against the volatilities solved from the post's own NVDA fills.
const L=require("./lib"),P=require("../options-primer/lib"),D=process.argv[2],A=L.load(D);
const map={VXAPL:"AAPL",VXAZN:"AMZN",VXGOG:"GOOG",VXGS:"GS",VXIBM:"IBM"};
const vol=(q,i,n)=>{let s=0;for(let k=i-n+1;k<=i;k++){const r=Math.log(q.x[k*5+3]/q.x[(k-1)*5+3]);s+=r*r}return Math.sqrt(s/n*252)*100};
const X=[],Y=[];
for(const f in map){const m=P.csv(f+".csv",4).size>100?P.csv(f+".csv",4):P.csv(f+".csv",1);const k=A.I.findIndex(e=>e[0].split(">").includes(map[f]));if(k<0){console.log("no",f);continue}const q=A.get(k);let n=0;for(let i=251;i<q.N;i+=5){const v=m.get(A.days[q.d[i]]);if(!v)continue;X.push([1,vol(q,i,5),vol(q,i,20),vol(q,i,250)]);Y.push(v);n++}console.log(f,q.s,n)}
function ols(X,Y){const p=X[0].length,M=[...Array(p)].map(()=>Array(p+1).fill(0));X.forEach((x,i)=>{for(let a=0;a<p;a++){for(let b=0;b<p;b++)M[a][b]+=x[a]*x[b];M[a][p]+=x[a]*Y[i]}});for(let a=0;a<p;a++){const z=M[a][a];for(let b=a;b<=p;b++)M[a][b]/=z;for(let c=0;c<p;c++)if(c!==a){const f=M[c][a];for(let b=a;b<=p;b++)M[c][b]-=f*M[a][b]}}return M.map(r=>r[p])}
const b=ols(X,Y);const e=X.map((x,i)=>Y[i]-x.reduce((s,v,k)=>s+v*b[k],0));const my=P.mean(Y);
console.log("n",Y.length,"iv =",b.map(v=>v.toFixed(3)).join(" , "),"(const, rv5, rv20, rv250)  R2",(1-e.reduce((s,v)=>s+v*v,0)/Y.reduce((s,v)=>s+(v-my)**2,0)).toFixed(2));
const nv=A.get(A.I.findIndex(e=>e[0]==="NVDA")),at=(d)=>[...nv.d].findIndex(i=>A.days[i]===d);
const f=(i)=>b[0]+b[1]*vol(nv,i,5)+b[2]*vol(nv,i,20)+b[3]*vol(nv,i,250);
for(const [d,t,S,K,days,p] of [["2026-11-11","put",173.73,160,2,0.25],["2026-11-18","call",150.96,157.5,2,1.47],["2026-11-19","put",152.5,150,4.2,1.19],["2026-11-20","call",128.7,145,5.04,0.955],["2026-11-20","call",125.79,145,5,1.04],["2026-11-23","put",165,145,4.25,0.86],["2026-11-23","put",165.05,145,4,0.75],["2026-11-24","put",155,145,3.25,1.54],["2026-11-24","put",151.8,135,3.19,0.718],["2026-11-24","put",155.38,135,3,0.37]]){const i=at(d),v=L.iv(t,p,S,K,days/365,0.04,0);console.log(d,t,K,"S",S,(100*(K/S-1)).toFixed(1)+"%","paid iv",(v*100).toFixed(0),"delta",L.bs(t,S,K,days/365,v,0.04).delta.toFixed(3),"| rv5",vol(nv,i,5).toFixed(0),"rv20",vol(nv,i,20).toFixed(0),"rv250",vol(nv,i,250).toFixed(0),"formula",f(i).toFixed(0))}
