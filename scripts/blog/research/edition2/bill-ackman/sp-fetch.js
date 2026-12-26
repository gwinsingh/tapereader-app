// Real list: the S&P 500 members in force on 2015-12-31 (fja05680/sp500), and what each share returned to 24 Dec 2026.
// Step 1: Yahoo monthly closes with dividends for survivors, checked against the raw close of 29 Jan 2016 in the local Alpaca archive.
const fs=require('fs'),https=require('https'),zlib=require('zlib'),path=require('path');
const SCR=process.argv[2],H='D:/workspace/historical-data/alpaca/';
const line=fs.readFileSync(SCR+'/sp.csv','utf8').split('\n').filter(l=>l.length>100&&l.slice(0,10)<='2015-12-31').pop();
const list=line.slice(line.indexOf('"')+1,line.lastIndexOf('"')).split(',');console.log(line.slice(0,10),list.length);
const day=d=>{const m={};zlib.gunzipSync(fs.readFileSync(`${H}1d/${d.slice(0,4)}/${d}.csv.gz`)).toString().split('\n').slice(1).forEach(l=>{const c=l.split(',');m[c[0]]=+c[4]});return m};
const jan=day('2016-01-29');
const P=JSON.parse(fs.readFileSync(H+'meta/polygon-tickers.json')).records;const byCik={},cik={};
for(const r of P){if(r.type!=='CS'&&r.type!=='ADRC')continue;if(r.cik){(byCik[r.cik]=byCik[r.cik]||[]).push(r);(cik[r.sym]=cik[r.sym]||[]).push(r.cik)}}
const get=s=>new Promise(ok=>{https.get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?period1=1448928000&period2=1798243200&interval=1mo&events=div,splits`,{headers:{'User-Agent':'Mozilla/5.0'}},r=>{let b='';r.on('data',d=>b+=d).on('end',()=>{try{ok(JSON.parse(b).chart.result[0])}catch(e){ok(null)}})}).on('error',()=>ok(null))});
const parse=c=>{if(!c||!c.timestamp)return null;const q=c.indicators.quote[0].close,a=(c.indicators.adjclose||[{}])[0].adjclose;if(!a)return null;const m={};c.timestamp.forEach((t,i)=>{const k=new Date((t+18000)*1e3).toISOString().slice(0,7);if(q[i]!=null)m[k]=[q[i],a[i]]});let f=1;const sp=(c.events&&c.events.splits)||{};for(const k in sp)if(sp[k].date>1454284800)f*=sp[k].numerator/sp[k].denominator;return{m,f}};
(async()=>{const out=JSON.parse(fs.existsSync(SCR+'/yh.json')?fs.readFileSync(SCR+'/yh.json'):'{}');
for(const s of list){if(out[s]&&out[s].ok)continue;const y=s.replace('.','-');const cands=[y];for(const c of cik[s]||[])for(const r of byCik[c]||[])if(r.active&&!cands.includes(r.sym))cands.push(r.sym.replace('.','-'));
 let done=false;for(const k of cands){const p=parse(await get(k));await new Promise(r=>setTimeout(r,60));if(!p||!p.m['2016-01']||!p.m['2015-12'])continue;const raw=p.m['2016-01'][0]*p.f,ref=jan[s];const e=ref?raw/ref-1:null;if(ref&&Math.abs(e)<0.02){out[s]={ok:1,y:k,m:Object.fromEntries(Object.entries(p.m).map(([a,b])=>[a,+b[1].toFixed(4)]))};done=true;break}else out[s]={ok:0,y:k,raw,ref,f:p.f}}
 if(!done&&!out[s])out[s]={ok:0,ref:jan[s]};
 if(Object.keys(out).length%50==0)fs.writeFileSync(SCR+'/yh.json',JSON.stringify(out))}
fs.writeFileSync(SCR+'/yh.json',JSON.stringify(out));
const bad=list.filter(s=>!out[s].ok);console.log('ok',list.length-bad.length,'bad',bad.length);console.log(bad.map(s=>s+':'+(out[s].ref||'-')+(out[s].raw?'/'+out[s].raw.toFixed(2):'')).join(' '))})();
