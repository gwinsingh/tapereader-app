// The same sum as winners.js (3.), started from every quarter end from June 2020 to June 2023 (before Arm's listing), $bn. Written by the reviewer.
// Pay-outs of a part year are taken in proportion; Arm's loan before the listing is taken as $8bn from March 2022.
const D=require("./nav.js");
const nav=i=>(D.v[i]-D.l[i])*1000/D.fx[i], end=nav(25);
// buybacks per fiscal year $bn (FY20 after June, FY21, FY22, FY24, FY25), dividends FY20..FY26H1, as in winners.js
const buy=[(2226.229-484)/106.2,602.361/112.9,1055.436/135,0,237.058/152.6,93.215/148,0],div=[(86.76-43)/106.2,75.847/112.9,70.241/135,64.356/144.4,64/152.6,63/150.7,31/160.3];
for(let i=0;i<=12;i++){const q=i+1; // quarter index within FY20: Jun=1
 const fy=Math.floor(q/4), part=(q%4)/4; let p=0; for(let k=fy;k<7;k++){const w=k===fy?(k===0?(4-q)/3:1-part):1;p+=w*(buy[k]+div[k]);}
 const loan=i<7?0:8;
 const A=D.arm[i]*1000/D.fx[i]+loan, g=0.923*289.66-A+(i<13?5.12-16.1:0)+(i<7?1.25:0);
 const o=A2=>end-nav(i)+p-A2; console.log(D.Q[i],'NAV',nav(i).toFixed(0),'paid out',p.toFixed(1),'Arm',g.toFixed(0),'all but Arm',o(g).toFixed(0));}
