// Step 3: one clean table: growth of $1 in each of the 504 members from 31 Dec 2015, at every month end to 24 Dec 2026.
const fs=require('fs'),zlib=require('zlib');const SCR=process.argv[2],D='D:/workspace/historical-data/alpaca/1d/';
const yh=JSON.parse(fs.readFileSync(SCR+'/yh2.json'));const spy=JSON.parse(fs.readFileSync(SCR+'/y_SPY_1mo.json')).chart.result[0];
const S={};spy.timestamp.forEach((t,i)=>S[new Date((t+18000)*1e3).toISOString().slice(0,7)]=spy.indicators.adjclose[0].adjclose[i]);
const mon=[];for(let y=2015,m=12;y<2026||m<=12;m++){if(m>12){y++;m=1;if(y>2026)break}mon.push(y+'-'+String(m).padStart(2,'0'))}
const CUT={ADT:'2016-04',CA:'2018-10',DNB:'2019-01',EMC:'2016-08',FOX:'2019-02',FOXA:'2019-02',LLL:'2019-06',MON:'2018-05',SE:'2017-01',SNDK:'2016-04',STI:'2019-11',TE:'2016-06',XL:'2018-08',DD:'2017-08'};
const FAC={ESV:['2019-04',.25],FTR:['2017-07',1/15],TGNA:['2017-06',1.576]};
const ZERO={DO:'2020-04',ESV:'2019-07',MNK:'2020-09',CHK:'2020-06',ENDP:'2022-07',FTR:'2020-03',BBBY:'2023-04'}; // shares cancelled in bankruptcy
const day=f=>{const m={};zlib.gunzipSync(fs.readFileSync(D+f.slice(0,4)+'/'+f)).toString().split('\n').slice(1).forEach(l=>{const c=l.split(',');m[c[0]]=+c[4]});return m};
// Two names have no 2015-20 prices in either source. CHK (bankruptcy 28 June 2020, shares cancelled): 1.0 until May 2020, then 0.
// COG: 1.0 until Sept 2021, then Coterra (CTRA) prices against 17.69, its close of 31 Dec 2015. Effect on any result here: under 0.1 point.
yh.CHK={ok:3,ser:mon.filter(k=>k<='2020-06').map(k=>[k,1])};
{const ser=[];for(const k of mon){if(k<'2021-10'){ser.push([k,17.69]);continue}const f=fs.readdirSync(D+k.slice(0,4)).filter(x=>x.startsWith(k)&&x.endsWith('.gz')).pop();const v=day(f).CTRA;if(v==null)break;ser.push([k,v])}yh.COG={ok:3,ser}}
const out={},end={};
for(const s in yh){const r=yh[s];const g=[];
 if(r.ok===1||r.ok===2){const b=r.m['2015-12'];let last=0;mon.forEach((k,i)=>{const v=r.m[k];if(v!=null){g.push(v/b);last=i}else{end[s]=end[s]||mon[last];g.push(g[last]*S[k]/S[mon[last]])}})}
 else{let ser=r.ser;if(CUT[s])ser=ser.filter(x=>x[0].slice(0,7)<=CUT[s]);if(ZERO[s])ser=ser.filter(x=>x[0].slice(0,7)<=ZERO[s]);const m={};ser.forEach(x=>{const k=x[0].slice(0,7);m[k]=x[1]*(FAC[s]&&k>=FAC[s][0]?FAC[s][1]:1)});const b=m['2015-12'];let last=0,dead=false;
  mon.forEach((k,i)=>{if(m[k]!=null&&!dead){g.push(m[k]/b);last=i}else{end[s]=end[s]||mon[last];g.push(ZERO[s]?0:g[last]*S[k]/S[mon[last]])}})}
 out[s]=g.map(v=>+v.toFixed(5))}
fs.writeFileSync(__dirname+'/data/members.json',JSON.stringify({mon,spy:mon.map(k=>+(S[k]/S['2015-12']).toFixed(5)),g:out,end}));
const N=Object.keys(out).length,fin=Object.entries(out).map(([s,g])=>[s,g[g.length-1]]).sort((a,b)=>b[1]-a[1]);console.log('n',N,'NaN',fin.filter(x=>!(x[1]>=0)).map(x=>x[0]).join());console.log('top',fin.slice(0,14).map(x=>x[0]+' '+x[1].toFixed(1)).join(', '));console.log('bottom',fin.slice(-16).map(x=>x[0]+' '+x[1].toFixed(2)).join(', '));
const sp=out.AAPL&&S['2026-12']/S['2015-12'],mean=fin.reduce((a,x)=>a+x[1],0)/N;console.log('mean',mean.toFixed(3),'median',fin[N>>1][1].toFixed(3),'SPY',sp.toFixed(3),'beat SPY',fin.filter(x=>x[1]>sp).length,'beat mean',fin.filter(x=>x[1]>mean).length,'lost money',fin.filter(x=>x[1]<1).length,'left the list',Object.keys(end).length);
