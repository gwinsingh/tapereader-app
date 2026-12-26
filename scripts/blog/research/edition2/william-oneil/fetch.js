// Slims the raw Yahoo daily downloads of the indexes into data/*.json: [date, open, high, low, close, volume]
// curl "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?period1=-1400000000&period2=1798400000&interval=1d" -o %TEMP%/GSPC.raw.json (same for IXIC)
const fs=require("fs"),os=require("os"),path=require("path");
fs.mkdirSync(path.join(__dirname,"data"),{recursive:true});
for(const s of ["GSPC","IXIC"]){const f=path.join(os.tmpdir(),s+".raw.json");const r=JSON.parse(fs.readFileSync(f)).chart.result[0],q=r.indicators.quote[0],out=[];
r.timestamp.forEach((t,i)=>{if(q.close[i]==null)return;const d=new Date((t+(r.meta.gmtoffset||0))*1000).toISOString().slice(0,10);const R=x=>x==null?null:+x.toFixed(2);if(out.length&&out[out.length-1][0]===d)out.pop();out.push([d,R(q.open[i]),R(q.high[i]),R(q.low[i]),R(q.close[i]),q.volume[i]||0]);});
fs.writeFileSync(path.join(__dirname,"data",s+".json"),JSON.stringify(out));
const v=out.find(b=>b[5]>0);console.log(s,out.length,JSON.stringify(out[0]),JSON.stringify(out[out.length-1]),"first volume",v&&v[0],"zero-volume days since:",out.filter(b=>v&&b[0]>v[0]&&!b[5]).length);}
