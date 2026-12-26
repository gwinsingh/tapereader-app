// Default rates from the European supervisors' mapping report on Fitch (EBA site, Nov 2023; reuse allowed with source): counts of figures 10 and 11, three-year horizon, 40 half-yearly pools.
const fs=require("fs"),t=fs.readFileSync(__dirname+"/data/eba-fitch.txt","utf8").split("\n");
const a=t.findIndex(l=>/Figure 10: Number of rated/.test(l)),b=t.findIndex(l=>/Figure 11: Number of def/.test(l)),c=t.findIndex(l=>/Figure 12: Short-run/.test(l));
const num=l=>(l.replace(/^\s*\d\d [A-Z][a-z]{2} \d{4}/,"").match(/[\d,]+(\.\d+)?/g)||[]).map(x=>+x.replace(/,/g,""));
const N=[],D=[],dt=[];for(let i=a+1;i<b;i++){const x=num(t[i]);if(x.length===7)N.push(x)}for(let i=b+1;i<c;i++){const m=t[i].match(/^\s*(\d\d [A-Z][a-z]{2} \d{4})/);const x=num(t[i]);if(m&&x.length===7){D.push(x);dt.push(m[1])}}
console.log(N.length,D.length);const K=["AAA","AA","A","BBB","BB","B","CCC-C"];
const s=(M,k)=>M.reduce((q,r)=>q+r[k],0);K.forEach((n,k)=>console.log(n,s(D,k),s(N,k),(s(D,k)/s(N,k)*100).toFixed(2)+"%"));
const J=(M,i)=>M[i][4]+M[i][5]+M[i][6];let d=0,n=0;D.forEach((r,i)=>{d+=J(D,i);n+=J(N,i);console.log(dt[i],"junk",J(D,i),J(N,i),(J(D,i)/J(N,i)*100).toFixed(1),"BBB+",((D[i][0]+D[i][1]+D[i][2]+D[i][3])/(N[i][0]+N[i][1]+N[i][2]+N[i][3])*100).toFixed(2))});console.log("junk all",(d/n*100).toFixed(2));
