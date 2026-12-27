// Puts the computed numbers into the modules: *.src.js + data -> interactive/*.js. Run after money.js and ten.js: PX=<folder> node pack.js
const fs=require("fs"),p=require("path"),rd=require("./px.js"),OUT=p.join(__dirname,"../../../interactive");
const M=rd("META").filter(x=>x[0]<="2026-12-24"),mm={};M.forEach(x=>mm[x[0].slice(0,7)]=x);const c=Object.values(mm).map(x=>[x[0],+x[1].toFixed(1)]);
const T=JSON.parse(fs.readFileSync(__dirname+"/data/ten.json"));let sd=20;const rnd=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^(sd>>>15),1|sd);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
const K=48;const S=T.map(q=>{const a=q.p.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return [q.d,+q.s.toFixed(2),a.slice(0,K).map(x=>[x[0],+x[1].toFixed(2),+x[2].toFixed(2)])];});
const put=(src,out,o)=>{let s=fs.readFileSync(p.join(__dirname,src),"utf8");for(const k in o)s=s.replace("/*"+k+"*/null",JSON.stringify(o[k]));fs.writeFileSync(p.join(OUT,out),s);console.log(out,s.length);};
// how the sample behaves against the full pool
let h=0,d=0,x=0,n=0,b=0,hs=0,ds=0;for(let r=0;r<56000;r++){const q=S[r%28],s=new Set();while(s.size<10)s.add(Math.floor(rnd()*q[2].length));const a=[...s].map(i=>q[2][i]),H=a.reduce((u,v)=>u+v[1],0)/10,DD=a.reduce((u,v)=>u+v[2],0)/10;h+=H;d+=DD;x+=q[1];n++;if(H>DD)b++;if(H>q[1])hs++;if(DD>q[1])ds++;}
console.log("sample",S.reduce((u,q)=>u+q[2].length,0),"cases; hold",(h/n).toFixed(2),"double",(d/n).toFixed(2),"index",(x/n).toFixed(2),"hold better",(100*b/n).toFixed(0)+"%","hold beats index",(100*hs/n).toFixed(0)+"%","double beats index",(100*ds/n).toFixed(0)+"%");
put("cover.src.js","peter-thiel-cover.js",{META:c});if(fs.existsSync(__dirname+"/ten.src.js"))put("ten.src.js","peter-thiel-ten.js",{TEN:S});if(fs.existsSync(__dirname+"/months.src.js"))put("months.src.js","peter-thiel-months.js",{PLTR:JSON.parse(fs.readFileSync(__dirname+"/data/pltr.json"))});
