// Single numbers used in the text. node extra.js
const {days,M,win}=require("./wait.js"),fs=require("fs"),R=s=>JSON.parse(fs.readFileSync(__dirname+"/data/"+s+".json")).rows;const at=(r,d)=>{let x;for(const q of r){if(q[0]<=d)x=q;else break}return x};
const f=m=>M.find(x=>x.m===m);console.log("index, first close of Dec 1988",f("1988-12").px,"12 Mar 2001",days.find(d=>d[0]==="2001-03-12").slice(0,2),"with dividends x",(days.find(d=>d[0]==="2001-03-12")[2]/f("1988-12").tr).toFixed(2));
const i=M.findIndex(x=>x.m==="1988-12"),w=win(i,240,"b20");console.log("start Dec 1988: schedule",w.s.toFixed(0),"wait",w.w.toFixed(0));let c=0;for(let j=i;j<M.length&&M[j].b20==null;j++)c++;console.log("months waited",c);
for(const s of ["2000-01","1991-02","1965-01","1964-07"]){const k=M.findIndex(x=>x.m===s);console.log(s,["b10","b20"].map(b=>{const z=win(k,240,b);return b+" "+z.s.toFixed(0)+" / "+z.w.toFixed(0)+" "+(100*(z.w/z.s-1)).toFixed(1)+"%"}).join("  "))}
// starts since 1980
for(const b of ["b10","b20"]){let n=0,l=0,s=0;for(let k=0;k+240<M.length;k++)if(M[k].m>="1980-01"){const z=win(k,240,b);n++;if(z.w<z.s)l++;s+=z.w/z.s-1}console.log("since 1980",b,n,"behind",l,"mean",(100*s/n).toFixed(1))}
// real 3x fund: when did it trail, 2022
const U=R("UPRO"),X=R("SP500TR"),S=R("SSO"),P=R("SPXU"),H=R("SH");const g=(r,a,b)=>(100*(at(r,b)[2]/at(r,a)[2]-1)).toFixed(1);for(const [a,b] of [["2021-12-31","2026-12-24"],["2022-01-03","2022-10-12"],["2021-12-31","2023-12-29"],["2020-02-19","2020-08-18"],["2020-02-19","2020-03-23"],["2009-06-25","2026-12-24"]])console.log(a,b,"index",g(X,a,b),"3x",g(U,a,b),"2x",g(S,a,b),"-3x",g(P,a,b),"-1x",g(H,a,b));
// index moves of a third in a day
let mn=[0],mx=[0];for(let k=1;k<days.length;k++){const r=days[k][1]/days[k-1][1]-1;if(r<mn[0])mn=[r,days[k][0]];if(r>mx[0])mx=[r,days[k][0]]}console.log("worst day",mn,"best",mx);
// fees
const pw=Math.pow;console.log("1% for 40y takes",(100*(1-pw(.99,40))).toFixed(1),"20y",(100*(1-pw(.99,20))).toFixed(1),"0.4% 40y",(100*(1-pw(.996,40))).toFixed(1),"0.04% 40y",(100*(1-pw(.9996,40))).toFixed(1));const fv=(g,fee)=>{let v=0;for(let k=0;k<40;k++)v=(v+1)*(1+g)*(1-fee);return v};console.log("saver, 7%, 40y: 1% takes",(100*(1-fv(.07,.01)/fv(.07,0))).toFixed(1),"; 2.36% v .04%",(100*(1-fv(.07,.0236)/fv(.07,.0004))).toFixed(1));
console.log("pair since June 2009",g(R("VFIAX"),"2009-06-25","2026-12-24"),g(R("RYSYX"),"2009-06-25","2026-12-24"),"dearer keeps",(at(R("RYSYX"),"2026-12-24")[2]/at(R("RYSYX"),"2009-06-25")[2]/(at(R("VFIAX"),"2026-12-24")[2]/at(R("VFIAX"),"2009-06-25")[2])).toFixed(3));
