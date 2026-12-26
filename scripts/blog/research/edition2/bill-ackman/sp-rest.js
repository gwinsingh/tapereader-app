// Step 2: names that Yahoo no longer serves under their 2015 ticker. (a) renames, tested by price; (b) the rest followed in the local archive to their last day.
const fs=require('fs'),https=require('https'),zlib=require('zlib');const SCR=process.argv[2],D='D:/workspace/historical-data/alpaca/1d/';
const yh=JSON.parse(fs.readFileSync(SCR+'/yh.json'));
const day=f=>{const m={};zlib.gunzipSync(fs.readFileSync(D+f.slice(0,4)+'/'+f)).toString().split('\n').slice(1).forEach(l=>{const c=l.split(',');m[c[0]]=+c[4]});return m};
const REN={ABC:'COR',ACE:'CB',ADS:'BFH',ANTM:'ELV',BLL:'BALL',CBG:'CBRE',CCE:'CCEP',COG:'CTRA',GPS:'GAP',HCN:'WELL',PKI:'RVTY',FB:'META',PCLN:'BKNG',HCP:'DOC',HRS:'LHX',IR:'TT',PX:'LIN',SYMC:'GEN',BBT:'TFC',DLPH:'APTV',DISCA:'WBD',DISCK:'WBD',LB:'BBWI',JCI:'JCI',DOW:'DD',IP:'IP',CBS:'PSKY',HES:'HES',DFS:'DFS',NFX:'NFX'};
const get=s=>new Promise(ok=>{https.get(`https://query1.finance.yahoo.com/v8/finance/chart/${s}?period1=1448928000&period2=1798243200&interval=1mo&events=div,splits`,{headers:{'User-Agent':'Mozilla/5.0'}},r=>{let b='';r.on('data',d=>b+=d).on('end',()=>{try{ok(JSON.parse(b).chart.result[0])}catch(e){ok(null)}})}).on('error',()=>ok(null))});
(async()=>{const bad=Object.keys(yh).filter(s=>!yh[s].ok);const left=[];
for(const s of bad){if(!REN[s]){left.push(s);continue}const c=await get(REN[s]);if(!c||!c.timestamp){left.push(s);continue}const q=c.indicators.quote[0].close,a=c.indicators.adjclose[0].adjclose,m={};c.timestamp.forEach((t,i)=>{if(q[i]!=null)m[new Date((t+18000)*1e3).toISOString().slice(0,7)]=+a[i].toFixed(4)});let f=1;const sp=(c.events&&c.events.splits)||{};for(const k in sp)if(sp[k].date>1454284800)f*=sp[k].numerator/sp[k].denominator;const i=c.timestamp.findIndex(t=>new Date((t+18000)*1e3).toISOString().slice(0,7)=='2016-01');
 if(i<0||!m['2015-12']){left.push(s);console.log('no 2016',s,REN[s]);continue}
 console.log('rename',s,REN[s],'raw',(q[i]*f).toFixed(2),'archive',yh[s].ref);yh[s]={ok:2,y:REN[s],m}}
const files=[];for(let y=2016;y<=2026;y++)files.push(...fs.readdirSync(D+y).filter(f=>f.endsWith('.gz')));
const me=files.filter((f,i)=>!files[i+1]||files[i+1].slice(0,7)!=f.slice(0,7));const first=day(files[0]);const M=me.map(f=>[f.slice(0,7),day(f)]);
for(const s of left){const ser=[['2015-12',first[s]]];for(const[k,m]of M){if(m[s]==null)break;ser.push([k,m[s]])}
 let last=ser[ser.length-1];// daily to the last trade
 if(last[0]!='2026-12'){for(const f of files.filter(f=>f.slice(0,7)>last[0]).slice(0,23)){const p=day(f)[s];if(p==null)break;last=[f.slice(0,10),p]}ser.push(last)}
 const odd=[];for(let i=1;i<ser.length;i++){const r=ser[i][1]/ser[i-1][1];if(r<.62||r>1.5)odd.push(ser[i][0]+' '+ser[i-1][1]+'>'+ser[i][1])}
 console.log(s,ser[0][1],'last',last.join(' '),odd.join('; '));yh[s]={ok:3,ser}}
fs.writeFileSync(SCR+'/yh2.json',JSON.stringify(yh))})();
