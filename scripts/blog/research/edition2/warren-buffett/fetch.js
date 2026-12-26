// node fetch.js <folder with the raw Yahoo files> : slims the downloads to data/monthly.json (month-end close, adjusted close)
const fs=require("fs"),dir=process.argv[2],out={};
for(const [k,f] of [["BRK","BRK-A"],["TR","%5ESP500TR"],["KO","KO"],["AAPL","AAPL"]]){const r=JSON.parse(fs.readFileSync(dir+"/"+f+".json")).chart.result[0],q=r.indicators.quote[0].close,a=(r.indicators.adjclose||[{}])[0].adjclose||q,m={};r.timestamp.forEach((t,i)=>{if(q[i]!=null)m[new Date(t*1e3).toISOString().slice(0,7)]=[+q[i].toFixed(4),+a[i].toFixed(4)]});out[k]=m;}
fs.writeFileSync(__dirname+"/data/monthly.json",JSON.stringify(out));for(const k in out){const y=Object.keys(out[k]);console.log(k,y[0],out[k][y[0]],y[y.length-1],out[k][y[y.length-1]])}
