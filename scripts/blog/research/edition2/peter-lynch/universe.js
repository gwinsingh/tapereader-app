// Every US common share that traded on 29 January 2016, delisted ones included: list and fate. Reads the local price archive only.
const fs=require('fs'),zlib=require('zlib'),path=require('path');const A='D:/workspace/historical-data/alpaca';
const day=d=>{const f=`${A}/1d/${d.slice(0,4)}/${d}.csv.gz`;const m=new Map();for(const l of zlib.gunzipSync(fs.readFileSync(f)).toString().split('\n').slice(1)){const c=l.split(',');if(c[0])m.set(c[0],[+c[4],+c[5]*+c[6]])}return m};
const recs=JSON.parse(fs.readFileSync(A+'/meta/polygon-tickers.json')).records;const by=new Map();for(const r of recs){if(!by.has(r.sym))by.set(r.sym,[]);by.get(r.sym).push(r)}
const S='2016-01-29',E='2026-12-24',s=day(S),e=day(E);let out=[],no=0,types={};
for(const [sym,[px,dv]] of s){const R=(by.get(sym)||[]).filter(r=>r.active||(r.delisted||'')>=S);if(!R.length){no++;continue}
 R.sort((a,b)=>(a.delisted||'9999')<(b.delisted||'9999')?-1:1);const r=R[0];types[r.type]=(types[r.type]||0)+1;if(r.type!=='CS')continue;
 // a renamed company: a later record with the same share-class id, or (second best) the same company number
 let cur=r,chain=[sym],how='same';while(!cur.active){const n=recs.filter(x=>x!==cur&&x.type==='CS'&&(x.active||(x.delisted||'')>(cur.delisted||''))&&((cur.figi&&x.figi===cur.figi)));if(!n.length)break;n.sort((a,b)=>(a.delisted||'9999')<(b.delisted||'9999')?-1:1);cur=n[0];chain.push(cur.sym);how='renamed';if(chain.length>8)break}
 out.push({sym,name:r.name,px,dv:Math.round(dv),end:cur.sym,active:cur.active,delisted:cur.active?null:cur.delisted.slice(0,10),how,cik:cur.cik,ambiguous:R.length>1,inEnd:e.has(cur.sym)})}
console.log('traded',s.size,'no record',no,types);console.log('CS',out.length,'active',out.filter(x=>x.active).length,'renamed',out.filter(x=>x.how=='renamed').length,'active but no end bar',out.filter(x=>x.active&&!x.inEnd).length,'ambig',out.filter(x=>x.ambiguous).length,'>=1$',out.filter(x=>x.px>=1).length);
// delisted whose company number lives on under another ticker
const live=new Set(recs.filter(r=>r.active&&r.type==='CS'&&r.cik).map(r=>r.cik));console.log('delisted but same company still listed',out.filter(x=>!x.active&&live.has(x.cik)).length);
fs.writeFileSync(path.join(__dirname,'data/universe.json'),JSON.stringify(out));
