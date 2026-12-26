// US steps only: S&P 500 beside an old junk-bond fund (VWEHX, income included), same days
const {out,low,avg,H,L,fw,IDX}=require('./backstop.js');const HY=L('VWEHX');const A=out.filter(o=>o.r3&&o.a==='US');const f=x=>x.toFixed(1);
const lowb=(d)=>{const i=HY.findIndex(r=>r[0]>=d);let m=0;for(let k=i+1;k<=i+63;k++)m=Math.min(m,(HY[k][2]/HY[i][2]-1)*100);return m};
console.log(A.length,'shares',H.map((h,k)=>f(avg(A.map(o=>o.f[k])))).join(' '),'low',f(avg(A.map(o=>o.low))),'| bonds',H.map((h,k)=>f(avg(A.map(o=>o.b[k])))).join(' '),'low',f(avg(A.map(o=>lowb(o.d)))),'| 12m negative: shares',A.filter(o=>o.f[2]<0).length,'bonds',A.filter(o=>o.b[2]<0).length,'worst 12m',f(Math.min(...A.map(o=>o.f[2]))),f(Math.min(...A.map(o=>o.b[2]))));
const X=A.filter(o=>o.x);console.log('financials',X.length,H.map((h,k)=>f(avg(X.map(o=>o.x[k])))).join(' '),'low',f(avg(X.map(o=>o.xlow))));
