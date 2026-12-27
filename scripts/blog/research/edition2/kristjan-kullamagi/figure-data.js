// Contributions of the 742 entries (ma10third, 0.5% at risk, at most 20% in one stock), in % of the account, for the figure and the cover.
const R=JSON.parse(require('fs').readFileSync(__dirname+'/rule-on-his-entries.json'));
const size=o=>Math.min(0.005/o.sd,0.20);
const c=R.map(o=>({s:o.s,d:o.d,t:o.t,v:100*size(o)*o.ma10third.ret,why:o.ma10third.why,days:o.ma10third.days}));
const chrono=[...c].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.t-b.t), sorted=[...c].sort((a,b)=>b.v-a.v);
const sum=a=>a.reduce((x,o)=>x+o.v,0);
console.log('n',c.length,'sum',sum(c).toFixed(2),'win',c.filter(o=>o.v>0).length,'loss',c.filter(o=>o.v<=0).length,'max',sorted[0].v,'min',sorted[741].v);
for(const k of [0,1,2,5,10,20,22,23,24,25,37,74])console.log('without best',k,sum(sorted.slice(k)).toFixed(2),'level',sorted[k].v.toFixed(2));
console.log(sorted.slice(0,25).map(o=>[o.s,o.d,o.v.toFixed(1)].join(' ')).join(' | '));
console.log('median',sorted[371].v.toFixed(2),'avg loser',(sum(c.filter(o=>o.v<=0))/c.filter(o=>o.v<=0).length).toFixed(3),'avg winner',(sum(c.filter(o=>o.v>0))/c.filter(o=>o.v>0).length).toFixed(3));
console.log('above 2:',c.filter(o=>o.v>2).length,'above 5:',c.filter(o=>o.v>5).length,'worst than -0.6:',c.filter(o=>o.v<-0.6).length, 'worse than -1', c.filter(o=>o.v<-1).length);
let run=0,best=0,at='';chrono.forEach(o=>{if(o.v<=0){run++;if(run>best){best=run;at=o.d}}else run=0});console.log('run',best,'ends',at);
console.log('months span',chrono[0].d,chrono[741].d,'nio',c.filter(o=>o.s=='NIO').map(o=>o.d+' '+o.v.toFixed(2)).join('; '));
const y={};chrono.forEach((o,i)=>{const k=o.d.slice(0,4);if(!(k in y))y[k]=i});console.log('year starts',JSON.stringify(y));
if(process.argv[2]=='chrono')console.log(JSON.stringify(chrono.map(o=>+o.v.toFixed(2)||(o.v>0?0.01:-0.01))));
if(process.argv[2]=='sorted')console.log(JSON.stringify(sorted.map(o=>+o.v.toFixed(3)||(o.v>0?0.001:-0.001))));
const r2=sorted.map(o=>+o.v.toFixed(2)).reduce((a,b)=>a+b,0);console.log('rounded sum',r2.toFixed(2));
