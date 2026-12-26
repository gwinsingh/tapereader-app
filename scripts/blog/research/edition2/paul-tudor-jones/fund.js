// Tudor Fund For Employees L.P. (SEC file 033-33982, CIK 861895): monthly returns after fees, July 1990 to May 2004, as printed in its prospectuses.
// 1990-1998 columns: 424B3 of 14 Jun 2002 (SAI-1); 1999-2004: 424B3 of 18 Jun 2004. Checks every year against the printed annual figure. node fund.js
const Y={1990:[null,null,null,null,null,null,-9.62,13.44,2.46,17.19,-1.87,3.83],1991:[3.96,-8.01,.47,5.96,-.75,7.95,-4.41,.10,1.55,5.78,9.07,-1.76],
1992:[9.61,6.07,8.13,3.02,-4.03,-6.88,-4.30,1.11,13.23,10.13,-3.10,-.98],1993:[-2.80,-.83,-1.45,-1.39,-2.99,.98,1.59,.05,1.23,2.57,1.02,4.12],
1994:[4.61,-2.24,-.23,-1.28,-1.64,5.62,-4.37,1.04,8.29,-3.58,2.04,-.79],1995:[4.12,3.59,12.14,.53,-3.96,-3.19,.18,5.50,1.49,4.73,.50,2.08],
1996:[9.92,.69,1.70,7.93,-2.50,-1.42,.54,-.99,-3.67,-.34,-2.26,.42],1997:[2.69,8.65,4.96,.48,1.65,-.40,3.49,3.94,-5.13,-1.55,4.33,1.74],
1998:[-.35,1.27,4.23,-4.32,-.74,1.07,2.72,11.29,12.82,-.20,-2.15,5.46],1999:[-4.05,6.31,-6.03,-2.46,-.94,-1.46,3.39,2.05,.07,4.52,4.49,2.01],
2000:[-.85,5.10,-7.98,-.43,5.69,-3.87,-.95,1.81,6.54,-1.92,8.34,11.70],2001:[-.64,2.38,8.21,-4.11,1.26,3.20,4.45,5.87,4.07,2.05,-4.19,1.40],
2002:[1.55,.64,1.24,2.71,4.88,5.76,-2.26,-1.12,1.57,-.54,4.08,1.31],2003:[-1.05,-2.71,-1.55,1.89,.59,3.38,-2.15,2.56,8.30,-3.88,.66,3.57],2004:[-.14,.58,7.67,.39,-1.34]};
const P={1990:25.44,1991:20.13,1992:34.01,1993:1.88,1994:6.87,1995:30.26,1996:9.52,1997:27.05,1998:34.11,1999:7.35,2000:23.69,2001:25.83,2002:21.34,2003:9.38,2004:7.11};
module.exports={Y,P};if(require.main!==module)return;
const fs=require("fs"),path=process.argv[2];let M=[];for(const y in Y){let g=1;Y[y].forEach((r,i)=>{if(r!=null){g*=1+r/100;M.push([y+"-"+String(i+1).padStart(2,"0"),r])}});const a=(g-1)*100;console.log(y,a.toFixed(2),P[y],Math.abs(a-P[y])>.03?"<<<":"")}
const v=M.map(m=>m[1]),n=v.length,w=v.filter(x=>x>0),l=v.filter(x=>x<=0),s=a=>a.reduce((x,y)=>x+y,0);let g=1,pk=1,dd=0,when,p0;M.forEach(([d,r])=>{g*=1+r/100;if(g>pk){pk=g;p0=d}if(g/pk-1<dd){dd=g/pk-1;when=[p0,d]}});
const m=s(v)/n,sd=Math.sqrt(s(v.map(x=>(x-m)**2))/(n-1));console.log({n,total:g,cagr:g**(12/n)-1,win:w.length,lose:l.length,avgW:s(w)/w.length,avgL:s(l)/l.length,ratio:(s(w)/w.length)/-(s(l)/l.length),best:Math.max(...v),worst:Math.min(...v),under5:v.filter(x=>x<=-5).length,over5:v.filter(x=>x>=5).length,over10:v.filter(x=>x>=10).length,dd,when,volY:sd*Math.sqrt(12),skew:s(v.map(x=>((x-m)/sd)**3))/n});
// after a losing month / after two
const A=(f)=>{const q=[];for(let i=2;i<n;i++)if(f(i))q.push(v[i]);const mm=s(q)/q.length;return{n:q.length,mean:+mm.toFixed(2),sd:+Math.sqrt(s(q.map(x=>(x-mm)**2))/q.length).toFixed(2),win:+(100*q.filter(x=>x>0).length/q.length).toFixed(0),worst:Math.min(...q)}};
console.log("after win",A(i=>v[i-1]>0),"after loss",A(i=>v[i-1]<=0),"after two losses",A(i=>v[i-1]<=0&&v[i-2]<=0));
// contribution: drop the best k months
for(const k of[5,10,17]){const o=v.slice().sort((a,b)=>b-a).slice(k);let h=1;o.forEach(r=>h*=1+r/100);console.log("without best",k,(h**(12/n)-1)*100)}
// against the S&P 500 (price, month ends)
if(path){const C=fs.readFileSync(path,"utf8").trim().split("\n").map(x=>x.split(",")),E={};C.forEach(([d,c])=>E[d.slice(0,7)]=+c);const ks=Object.keys(E).sort(),R={};ks.forEach((k,i)=>{if(i)R[k]=(E[k]/E[ks[i-1]]-1)*100});const a=M.map(([d,r])=>[d,r,R[d]]);const my=s(a.map(x=>x[2]))/n;console.log("corr S&P",s(a.map(x=>(x[1]-m)*(x[2]-my)))/Math.sqrt(s(a.map(x=>(x[1]-m)**2))*s(a.map(x=>(x[2]-my)**2))));
console.log("S&P's ten worst months");const t=a.slice().sort((p,q)=>p[2]-q[2]).slice(0,15);t.forEach(x=>console.log(x[0],x[2].toFixed(1),x[1]));console.log("avg10",s(t.slice(0,10).map(x=>x[1]))/10,s(t.slice(0,10).map(x=>x[2]))/10);
let b=1,bp=1,bd=0;a.forEach(x=>{b*=1+x[2]/100;bp=Math.max(bp,b);bd=Math.min(bd,b/bp-1)});console.log("S&P price total",b,"dd",bd,"losing months",a.filter(x=>x[2]<=0).length,"months <= -5",a.filter(x=>x[2]<=-5).length)}
