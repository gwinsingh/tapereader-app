// Writes the small data sets inside interactive/cathie-wood-cover.js, -river.js and -targets.js (between the DATA marks) and prints series for still figures.
const {L,at,yrs}=require('./base.js'),fs=require('fs'),path=require('path');const M=JSON.parse(fs.readFileSync(__dirname+'/data/money.json')),T=JSON.parse(fs.readFileSync(__dirname+'/data/targets.json'));
const A=L('ARKK'),S=L('SP500TR'),I=path.join(__dirname,'..','..','..','interactive'),Z=new Date('2014-10-31'),day=d=>Math.round((new Date(d)-Z)/864e5);
const wk=A.filter((r,i)=>i%5===0||i===A.length-1||r[0]==='2021-02-12'||r[0]==='2022-12-28').map(r=>[day(r[0]),+r[1].toFixed(1)]);
const F=M.F.map(([a,b,f])=>{const q=A.filter(r=>r[0]>a&&r[0]<=b);return [day(a),day(b),+f.toFixed(3),+(q.reduce((s,r)=>s+r[1],0)/q.length).toFixed(1)]});
const E='2026-12-24';const R=M.res.map(r=>[day(r[0]),+at(A,r[0])[1].toFixed(2),r[1],r[2]]);
// growing results as time passes: monthly total-return levels let the reader sell at any later month too
function put(f,o){const p=path.join(I,f);if(!fs.existsSync(p))return console.log('no',f);const s=fs.readFileSync(p,'utf8').replace(/\/\*DATA\*\/[\s\S]*?\/\*END\*\//,'/*DATA*/'+JSON.stringify(o)+'/*END*/');fs.writeFileSync(p,s);console.log(f,s.length)}
put('cathie-wood-cover.js',{w:wk,f:F});put('cathie-wood-river.js',{m:R,f:F});put('cathie-wood-targets.js',T);
if(process.argv[2]==='print'){const TT=L('TSLA');const qs=['2014-10-31'];for(let y=2014;y<=2026;y++)for(const m of ['03-31','06-30','09-30','12-31']){const d=`${y}-${m}`;if(d>'2014-10-31'&&d<='2026-12-31')qs.push(d)}
 const lab=d=>d==='2014-10-31'?'Oct 14':(d.slice(5,7)/3)+'Q'+d.slice(2,4);console.log(JSON.stringify(qs.map(lab)));console.log('price',JSON.stringify(qs.map(d=>+at(A,d)[1].toFixed(1))));
 const me=M.res.map(r=>r[0]).concat([E]);let a=100,r=100,s=100;const y={'2014-10-31':[100,100,100]};for(let i=1;i<me.length;i++){const ra=at(A,me[i])[2]/at(A,me[i-1])[2]-1,rt=at(TT,me[i])[2]/at(TT,me[i-1])[2]-1;a*=1+ra;r*=1+(ra-.1*rt)/.9;s=100*at(S,me[i])[2]/at(S,me[0])[2];if(/-(12|06)-/.test(me[i])||me[i]===E)y[me[i]]=[a,r,s].map(x=>+x.toFixed(0))}console.log(JSON.stringify(Object.keys(y)));for(const k of [0,1,2])console.log(JSON.stringify(Object.values(y).map(v=>v[k])))}
