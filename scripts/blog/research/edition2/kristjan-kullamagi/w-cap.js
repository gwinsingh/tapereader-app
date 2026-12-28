// caption passages: node w-cap.js <videoId|date> <regex | @h:mm:ss-h:mm:ss> [chars around match]
const fs=require('fs');const S='C:/TradingMedia/Qulla/streams/';const [id,q,n='260']=process.argv.slice(2);
const dirs=fs.readdirSync(S).filter(d=>d.includes(id));
const sec=t=>t.split(':').reduce((a,x)=>a*60+ +x,0);
for(const dir of dirs){let txt;try{txt=fs.readFileSync(S+dir+'/captions.txt','utf8')}catch{console.log(dir,'no captions.txt',fs.readdirSync(S+dir).join(' '));continue}
 console.log('##',dir);const L=txt.split('\n').map(l=>{const m=l.match(/^\[(\d+:\d\d:\d\d)\] (.*)$/);return m?{t:m[1],s:sec(m[1]),x:m[2]}:null}).filter(Boolean);
 if(q[0]=='@'){const [a,b]=q.slice(1).split('-').map(sec);for(const l of L)if(l.s>=a-45&&l.s<=b)console.log('['+l.t+'='+l.s+'s]',l.x)}
 else{const re=new RegExp(q,'ig');for(const l of L){let m,last=-1e9;re.lastIndex=0;while((m=re.exec(l.x))){if(m.index-last<+n){continue}last=m.index;console.log('['+l.t+'='+l.s+'s]','…'+l.x.slice(Math.max(0,m.index- +n),m.index+ +n)+'…')}}}}
