// Short interest of every US-listed share, twice a month, from FINRA's public files (June 2021 on). Keeps symbol, shares short, average daily volume, days to cover.
// node si-fetch.js <scratch folder>
const fs=require('fs'),{execFileSync}=require('child_process');const OUT=process.argv[2]+'/si/';
const days=require('fs').readdirSync('D:/workspace/historical-data/alpaca/1d').filter(y=>y>='2021').flatMap(y=>fs.readdirSync('D:/workspace/historical-data/alpaca/1d/'+y)).filter(f=>/^\d{4}-\d\d-\d\d\.csv\.gz$/.test(f)).map(f=>f.slice(0,10));
const want=[];for(let y=2021;y<=2026;y++)for(let m=1;m<=12;m++){const k=y+'-'+String(m).padStart(2,'0');const d=days.filter(x=>x.startsWith(k));if(!d.length)continue;const a=d.filter(x=>+x.slice(8)<=15);want.push(a[a.length-1],d[d.length-1])}
const list=want.filter(d=>d>='2021-06-10'&&d<='2026-12-01');let n=0;
for(const d of list){const f=OUT+d+'.csv';if(fs.existsSync(f)){n++;continue}
 let t='';try{t=execFileSync('curl',['-s','-f','--max-time','60','-A','research-notes helper','https://cdn.finra.org/equity/otcmarket/biweekly/shrt'+d.replace(/-/g,'')+'.csv'],{maxBuffer:3e7}).toString()}catch(e){console.log('missing',d);continue}
 const L=t.split('\n').map(l=>l.replace(/"/g,'').split('|'));const h=L[0],i=k=>h.indexOf(k),o=[];
 for(const c of L.slice(1)){if(c.length<10||/OTC/i.test(c[i('marketClassCode')]))continue;o.push([c[i('symbolCode')],c[i('currentShortPositionQuantity')],c[i('averageDailyVolumeQuantity')],c[i('daysToCoverQuantity')],c[i('stockSplitFlag')]].join(','))}
 fs.writeFileSync(f,o.join('\n'));n++;Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,1500)}
console.log('have',n,'of',list.length);
