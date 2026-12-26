// node prep.js <folder with raw downloads> : slims Damodaran's table, Yahoo daily bars and the Cboe index files into data/
const fs=require("fs"),d=process.argv[2],w=(n,o)=>fs.writeFileSync(__dirname+"/data/"+n,JSON.stringify(o));
const h=fs.readFileSync(d+"/damo.html","latin1"),rows=[...h.matchAll(/<tr[\s\S]*?<\/tr>/g)].map(m=>[...m[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(x=>x[1].replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").trim())).filter(r=>/^(19|20)\d\d$/.test(r[0])&&/%/.test(r[1]||"")).slice(0,98);
w("annual.json",rows.map(r=>[+r[0],parseFloat(r[1]),parseFloat(r[3])])); // year, S&P 500 with dividends %, 3-month bills %
const day=t=>new Date(t*1e3).toISOString().slice(0,10);
function y(f){const r=JSON.parse(fs.readFileSync(d+"/"+f)).chart.result[0],q=r.indicators.quote[0],a=(r.indicators.adjclose||[{}])[0].adjclose||q.close;const o=[];r.timestamp.forEach((t,i)=>{if(q.close[i]!=null){const g=r.meta.gmtoffset||0;o.push([day(t+g),+(+q.close[i]).toFixed(3),+(+a[i]).toFixed(4),+(+q.open[i]).toFixed(3),+(+q.low[i]).toFixed(3)])}});return o}
w("spx.json",y("y_%5EGSPC.json").map(r=>[r[0],r[1]]));w("sptr.json",y("y_%5ESP500TR.json").map(r=>[r[0],r[1]]));w("spy.json",y("y_SPY.json"));w("tail.json",y("y_TAIL.json").map(r=>[r[0],r[1],r[2]]));w("vix.json",y("y_%5EVIX.json").map(r=>[r[0],r[1]]));
for(const k of ["PPUT","PPUT3M","VXTH","CLLZ","PUT"]){const L=fs.readFileSync(d+"/c_"+k+".csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(r=>+r[1]>0).map(r=>{const m=r[0].split("/");return[m[2]+"-"+m[0]+"-"+m[1],+r[1]]});w(k.toLowerCase()+".json",L)}
for(const f of fs.readdirSync(__dirname+"/data")){const a=JSON.parse(fs.readFileSync(__dirname+"/data/"+f));console.log(f,a.length,JSON.stringify(a[0]),JSON.stringify(a[a.length-1]))}
