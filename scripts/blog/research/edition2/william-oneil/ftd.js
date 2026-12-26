// The follow-through day on every fall of 10% or more. Rule set (one reading of O'Neil's published rule, fixed before looking at results):
//  market is "in correction" once the close is >= FALL below the highest close since the last good signal (or since the start);
//  attempt: day 1 = first close above the previous close after the lowest low; an intraday low under the attempt's low starts the search again;
//  signal: day 4 or later, close up >= TH % on more volume than the day before; bought at that close;
//  held = closes WIN % above the signal close before an intraday low under the attempt's low; failed = the other way round.
const fs=require("fs"),path=require("path");
const load=s=>JSON.parse(fs.readFileSync(path.join(__dirname,"data",s+".json")));
function run(b,o){o=Object.assign({fall:10,th:1.25,win:10,day:4,volume:true,from:"1950-01-04"},o);
 let i=b.findIndex(x=>x[0]>=o.from&&x[5]>0);const out=[];let peak=i;
 while(i<b.length){ if(b[i][4]>=b[peak][4])peak=i;
  if(b[i][4]>b[peak][4]*(1-o.fall/100)){i++;continue;}
  const ep={peak,start:i,signals:[],controls:[],low:null,end:null};let lo=peak;for(let k=peak+1;k<=i;k++)if(b[k][3]<=b[lo][3])lo=k;
  let day=0,j=lo+1,done=false;
  for(;j<b.length;j++){
   if(b[j][3]<b[lo][3]){lo=j;day=b[j][4]>b[j-1][4]?1:0;continue;}
   if(day===0){if(b[j][4]>b[j-1][4])day=1;}else day++;
   if(j<i)continue; // the correction has not been declared yet
   const g=(b[j][4]/b[j-1][4]-1)*100;
   if(day>=o.day&&g>=o.th&&(!o.volume||b[j][5]>b[j-1][5])){
    const s={i:j,day,g,lo,risk:(1-b[lo][3]/b[j][4])*100,res:"open"};let k=j+1,hi=j;
    for(;k<b.length;k++){ if(b[k][3]<b[lo][3]){s.res="failed";break;} if(b[k][4]>=b[j][4]*(1+o.win/100)){s.res="held";break;} }
    s.end=Math.min(k,b.length-1);s.up=(b[j][4]/b[lo][3]-1)*100;ep.signals.push(s);
    if(s.res==="failed"){lo=k;day=b[k][4]>b[k-1][4]?1:0;j=k;continue;}
    ep.low=lo;ep.end=s.end;done=true;break;}
   // no signal, but the index is back at the old peak: the correction ended without one
   if(b[j][4]>=b[peak][4]){ep.low=lo;ep.end=j;ep.missed=true;done=true;break;}
  }
  if(!done){ep.low=lo;ep.end=b.length-1;ep.open=true;}
  out.push(ep); i=ep.end; peak=i; if(ep.open)break;
 }
 return out;}
module.exports={run,load};
if(require.main===module){
 const pc=(a,n)=>n?(100*a/n).toFixed(0)+"%":"-";
 for(const s of ["GSPC","IXIC"]){const b=load(s);
  for(const fall of [10,8])for(const th of [1,1.25,1.7,2]){for(const [f,t] of [["1950-01-04","2027"],["1950-01-04","1988-12-31"],["1989-01-01","2027"]]){
   const e=run(b,{fall,th}).filter(x=>b[x.start][0]>=f&&b[x.start][0]<=t);const sg=[].concat(...e.map(x=>x.signals)),h=sg.filter(x=>x.res==="held"),x=sg.filter(x=>x.res==="failed");
   const med=a=>{a=a.slice().sort((p,q)=>p-q);return a.length?a[Math.floor(a.length/2)].toFixed(1):"-"};
   const rw=sg.reduce((a,q)=>a+q.risk/(q.risk+10),0)/sg.length;
   console.log(s,"fall",fall,"th",th,f.slice(0,4)+"-"+t.slice(0,4),"corrections",e.length,"no signal",e.filter(q=>q.missed).length,"signals",sg.length,"held",h.length,pc(h.length,h.length+x.length),"coin",(rw*100).toFixed(0)+"%","first held",pc(e.filter(q=>q.signals[0]&&q.signals[0].res==="held").length,e.filter(q=>q.signals.length).length),"med risk",med(sg.map(q=>q.risk)),"med up from low",med(h.map(q=>q.up)),"day",med(h.map(q=>q.day)));}}
 }}
