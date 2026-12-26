const fs=require('fs');const files=['d892712dex992','d68063dex995','d106380dex997','d132982dex998','d196271dex9912','d309515dex9913','d361454dex9915'];
const seen={};let cash=0,rows=[];
for(const f of files){const s=fs.readFileSync('v/'+f+'.htm','utf8');const trs=s.split(/<tr/i).slice(1);let n=0;
 for(const t of trs){const c=t.split(/<td/i).slice(1).map(x=>('<td'+x).replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&#146;/g,"'").replace(/\s+/g,' ').trim()).filter(x=>x&&x!='$');
  const k=c.findIndex(x=>/^(January|February|March|April|May|June|July|August|September|October|November|December) \d+, 20\d\d$/.test(x));if(k<1)continue;
  const act=c[k+1],q=+c[k+2].replace(/,/g,''),px=+(c[k+3]||'').replace(/[$,]/g,''),st=c[k+4],amt=+(c[k+5]||'').replace(/[$,()]/g,'');const sec=c[k+6],exp=c[k+7];n++;rows.push({f,name:c[0],d:c[k],act,q,px,st,amt,sec,exp})}
 console.log(f,n)}
fs.writeFileSync('led.json',JSON.stringify(rows));
const by={};for(const r of rows){const k=[r.f.slice(-5),r.d,r.act,r.sec,r.st,r.exp,r.px].join('|');by[k]=by[k]||[0,0];by[k][0]+=r.q;by[k][1]+=r.amt}
for(const k in by)console.log(k,by[k][0],Math.round(by[k][1]));
