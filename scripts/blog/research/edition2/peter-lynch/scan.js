// One pass over the daily archive: first and last day of every symbol, and all closes of the shares that were later delisted.
const fs=require('fs'),zlib=require('zlib'),path=require('path');const A='D:/workspace/historical-data/alpaca/1d';
const U=JSON.parse(fs.readFileSync(path.join(__dirname,'data/universe.json')));const want=new Set();U.forEach(u=>{if(!u.active||!u.inEnd||u.how!=='same'){want.add(u.sym);want.add(u.end)}});
if(process.argv[3]){want.clear();JSON.parse(fs.readFileSync(process.argv[3])).filter(x=>/^(price|starts|no bars)/.test(x[1])).forEach(x=>want.add(x[0]))}const first={},last={},ser={};let n=0;
for(let y=2016;y<=2026;y++)for(const f of fs.readdirSync(`${A}/${y}`).sort()){const d=f.slice(0,10);let t;try{t=zlib.gunzipSync(fs.readFileSync(`${A}/${y}/${f}`)).toString()}catch(e){console.log('bad',f);continue}
 let i=t.indexOf('\n')+1;while(i<t.length){let j=t.indexOf('\n',i);if(j<0)j=t.length;const c=t.indexOf(',',i),s=t.slice(i,c);if(s){if(!first[s])first[s]=d;last[s]=d;if(want.has(s)){const p=t.slice(i,j).split(',');(ser[s]=ser[s]||[]).push([d,+p[1],+p[4],Math.round(+p[5])])}}i=j+1}
 if(++n%400===0)console.log(n,d)}
fs.mkdirSync(process.argv[2],{recursive:true});fs.writeFileSync(process.argv[2]+'/span.json',JSON.stringify({first,last}));
const w=fs.createWriteStream(process.argv[2]+'/series.ndjson');for(const s in ser)w.write(JSON.stringify([s,ser[s]])+'\n');w.end();console.log('done',n,Object.keys(ser).length)
