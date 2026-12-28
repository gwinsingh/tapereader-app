// one-minute bars around a time (as traded; TimeMachine store): node w-min.js SYM DATE HH:MM [minutes each side]
const fs=require('fs');const [s,d,t,n='3']=process.argv.slice(2);let m;try{m=JSON.parse(fs.readFileSync('C:/TradingMedia/TimeMachine/bars/1m/'+s+'/'+d+'.json'))}catch(e){console.log('no minutes',s,d);process.exit()}
const mod=x=>{const y=new Date(x*1000);return y.getUTCHours()*60+y.getUTCMinutes()};const T=+t.slice(0,2)*60+ +t.slice(3);const f=x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');
const r=m.map(x=>[mod(x[0]),...x.slice(1)]);const reg=r.filter(x=>x[0]>=570&&x[0]<960);const pre=reg.filter(x=>x[0]<=T);
console.log(s,d,'open',reg[0]&&reg[0][1],'session low to',t,pre.length?Math.min(...pre.map(x=>x[3])):'-','high',pre.length?Math.max(...pre.map(x=>x[2])):'-','day lo/hi',Math.min(...reg.map(x=>x[3])),Math.max(...reg.map(x=>x[2])),'close',reg.length&&reg[reg.length-1][4]);
for(const x of r)if(Math.abs(x[0]-T)<=+n)console.log(' ',f(x[0]),'o',x[1],'h',x[2],'l',x[3],'c',x[4]);
