// Leveraged and inverse S&P 500 and Nasdaq-100 funds against a multiple of the index, by holding time and by roughness. node lev.js
const fs=require("fs"),L=s=>JSON.parse(fs.readFileSync(__dirname+"/data/"+s+".json")).rows,q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))]},f=(x,d=1)=>(x*100).toFixed(d);
const J=(fund,idx)=>{const m=new Map(L(idx).map(r=>[r[0],r[2]]));return L(fund).filter(r=>m.has(r[0])).map(r=>[r[0],r[2],m.get(r[0])])};
module.exports={J,q};if(require.main===module)
for(const [fund,idx,k] of [["SSO","SP500TR",2],["UPRO","SP500TR",3],["SH","SP500TR",-1],["SPXU","SP500TR",-3],["TQQQ","QQQ",3],["SQQQ","QQQ",-3]]){const r=J(fund,idx),ret=r.map((x,i)=>i?x[2]/r[i-1][2]-1:0);console.log("\n"+fund,k+"x",r[0][0],r[r.length-1][0],r.length);
for(const h of [1,5,21,63,126,252]){const G=[];for(let i=0;i+h<r.length;i++){const F=r[i+h][1]/r[i][1]-1,I=r[i+h][2]/r[i][2]-1;let s=0;for(let j=i+1;j<=i+h;j++)s+=ret[j]*ret[j];G.push([F-k*I,Math.sqrt(s/h*252),F,I])}
const g=G.map(x=>x[0]),v=G.map(x=>x[1]),t1=q(v,1/3),t2=q(v,2/3),T=[G.filter(x=>x[1]<=t1),G.filter(x=>x[1]>t1&&x[1]<=t2),G.filter(x=>x[1]>t2)];
const w=G.filter(x=>k>0&&x[3]>0),lost=w.filter(x=>x[2]<0).length;
console.log("h",h,"n",G.length,"gap p5/med/p95",f(q(g,.05)),f(q(g,.5),2),f(q(g,.95)),"below",(100*g.filter(x=>x<0).length/g.length).toFixed(0)+"%","| calm/mid/rough med gap",T.map(t=>f(q(t.map(x=>x[0]),.5))).join(" / "),"vol cut",f(t1,0),f(t2,0),k>0?"| index up, fund down: "+(100*lost/w.length).toFixed(1)+"% of ups":"| index down, fund down too: "+(100*G.filter(x=>x[3]<0&&x[2]<0).length/Math.max(1,G.filter(x=>x[3]<0).length)).toFixed(1)+"%")}}
