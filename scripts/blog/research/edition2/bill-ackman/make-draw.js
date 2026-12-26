// writes the list of final multiples into interactive/bill-ackman-draw.js (between the marks)
const fs=require('fs'),p=__dirname+'/../../../interactive/bill-ackman-draw.js';const M=JSON.parse(fs.readFileSync(__dirname+'/data/members.json'));const T=M.mon.length-1;
const L=Object.entries(M.g).map(([s,g])=>[s,g[T]]).sort((a,b)=>b[1]-a[1]);const txt=L.map(x=>x[0]+' '+(x[1]>=10?x[1].toFixed(1):x[1].toFixed(2))).join(',');
let s=fs.readFileSync(p,'utf8');s=s.replace(/\/\*L\*\/"[^"]*"\/\*L\*\//,()=>'/*L*/"'+txt+'"/*L*/').replace(/SPY = [\d.]+/,'SPY = '+M.spy[T].toFixed(3));fs.writeFileSync(p,s);console.log(L.length,M.spy[T]);
