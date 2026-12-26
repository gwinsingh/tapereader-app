// Does the follow-through day add anything? Same corrections, same stop (low of the attempt), same goal (+10%), other triggers. Then forward returns.
const {run,load}=require("./ftd.js");
const med=a=>{a=a.slice().sort((p,q)=>p-q);return a[Math.floor(a.length/2)]},avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
for(const s of ["GSPC","IXIC"]){const b=load(s),from=s==="GSPC"?"1950-01-04":"1984-10-12";
 const T=[["FTD 1.25 + volume",{th:1.25}],["FTD 1.7 + volume",{th:1.7}],["1.25 no volume rule",{th:1.25,volume:false}],["any up day, day 4+",{th:0.0001,volume:false}],["any day, day 4+",{th:-99,volume:false}],["any up day from day 1",{th:0.0001,volume:false,day:1}],["any up day, day 8+",{th:0.0001,volume:false,day:8}],["day 1-3 big, volume",{th:1.25,day:1}]];
 for(const [n,o] of T){const e=run(b,Object.assign({from},o)),sg=[].concat(...e.map(x=>x.signals)).filter(x=>x.res!=="open"),h=sg.filter(x=>x.res==="held");
  const rets=sg.map(x=>x.res==="held"?(b[x.end][4]/b[x.i][4]-1)*100:-x.risk);
  const fw=n=>avg(sg.filter(x=>x.i+n<b.length).map(x=>(b[x.i+n][4]/b[x.i][4]-1)*100));
  console.log(s,n.padEnd(24),"corr",e.length,"sig",sg.length,"held",(100*h.length/sg.length).toFixed(0)+"%","coin",(100*avg(sg.map(q=>q.risk/(q.risk+10)))).toFixed(0)+"%","avg result",avg(rets).toFixed(1),"per corr false",((sg.length-h.length)/e.length).toFixed(2),"fwd 21/63/126/252",[21,63,126,252].map(n=>fw(n).toFixed(1)).join(" "));}
 const st=b.findIndex(x=>x[0]>=from),f=n=>{const a=[];for(let i=st;i+n<b.length;i++)a.push((b[i+n][4]/b[i][4]-1)*100);return avg(a).toFixed(1)};
 console.log(s,"every day: fwd",[21,63,126,252].map(f).join(" "));
}
// list of corrections with the 1.25% bar
const b=load("GSPC");for(const e of run(b,{th:1.25,from:"1950-01-04"}))console.log(b[e.peak][0],"low",b[e.low][0],((b[e.low][4]/b[e.peak][4]-1)*100).toFixed(1),e.signals.map(x=>b[x.i][0]+" d"+x.day+" +"+x.g.toFixed(1)+" "+x.res+(x.res==="held"?" up"+x.up.toFixed(0):"")).join(" | "),e.missed?"MISSED":"");
