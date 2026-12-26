// node calc3.js : cost of float against government bonds; the index with his borrowing, by era; the five best years; series for the figures
const fs=require("fs"),{cost}=require("./float.js"),{B,S}=require("./table.js"),D=JSON.parse(fs.readFileSync(__dirname+"/data/monthly.json")),f=(x,d=1)=>+x.toFixed(d);
const g10={};fs.readFileSync(__dirname+"/data/GS10.csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");g10[p[0].slice(0,7)]=+p[1]});
const tb={};fs.readFileSync(__dirname+"/data/TB3MS.csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");tb[p[0].slice(0,7)]=+p[1]});
const Y=Object.keys(cost).map(Number),avg=y=>[...Array(12).keys()].reduce((s,m)=>s+tb[y+"-"+String(m+1).padStart(2,"0")],0)/12;
console.log("years",Y.length,"cost zero or less",Y.filter(y=>cost[y]===0).length,"above 10y yield",Y.filter(y=>cost[y]>g10[y+"-12"]).join(" "),"above bills",Y.filter(y=>cost[y]>avg(y)).join(" "),"average",f(Y.reduce((s,y)=>s+cost[y],0)/Y.length,2),"avg bills",f(Y.reduce((s,y)=>s+avg(y),0)/Y.length,2),"avg 10y",f(Y.reduce((s,y)=>s+g10[y+"-12"],0)/Y.length,2));
console.log("GS10",JSON.stringify(Y.map(y=>f(g10[y+"-12"],2))));console.log("cost",JSON.stringify(Y.map(y=>cost[y])));
const cg=(y0,y1,r)=>{let w=1;for(let y=y0;y<=y1;y++)w*=1+r(y)/100;return f((Math.pow(w,1/(y1-y0+1))-1)*100)};
for(const [a,b] of [[1967,2025],[1977,1998],[1999,2025],[1977,2025]]){console.log(a+"-"+b,"Berkshire",cg(a,b,y=>B[y-1965]),"index",cg(a,b,y=>S[y-1965]),...[1.4,1.7].map(L=>"| x"+L+" at the cost of float "+cg(a,b,y=>L*S[y-1965]-(L-1)*cost[y])+"  at bills+1.5 "+cg(a,b,y=>L*S[y-1965]-(L-1)*(avg(y)+1.5))))}
const lead=B.map((b,i)=>[1965+i,(1+b/100)/(1+S[i]/100)]).sort((a,b)=>b[1]-a[1]),top=lead.slice(0,5).map(x=>x[0]);console.log("best five",top,"with the index's return in those years",cg(1965,2025,y=>top.includes(y)?S[y-1965]:B[y-1965]),"all",cg(1965,2025,y=>B[y-1965]),"worst five also replaced",lead.slice(-5).map(x=>x[0]),cg(1965,2025,y=>top.concat(lead.slice(-5).map(x=>x[0])).includes(y)?S[y-1965]:B[y-1965]));
let r=1;console.log("ratio",JSON.stringify([1].concat(B.map((b,i)=>f(r*=(1+b/100)/(1+S[i]/100),1)))));
const q=[];for(let y=1988;y<=2026;y++)q.push(y+"-06");console.log("KO x since Jun 1998, June each year");const k=(s,m)=>D[s][m]&&D[s]["1998-06"]?f(D[s][m][1]/D[s]["1998-06"][1],2):null;const yrs=["1988-12"].concat(Array.from({length:38},(_,i)=>(1989+i)+"-12"));console.log(JSON.stringify(yrs.map(m=>m.slice(0,4))));for(const s of ["KO","TR"])console.log(s,JSON.stringify(yrs.map(m=>f(D[s][m][1]/D[s]["1988-12"][1],2))));
const p=(a,b)=>[f(D.BRK[b][0]/D.BRK[a][0],2),f(D.TR[b][0]/D.TR[a][0],2)];console.log("Aug 2020 to Dec 2025 (Berkshire, index)",p("2020-08","2025-12"));
let lo=0;for(let i=1;i<D.length;i++);
console.log("two and twenty etc: see calc.js");
