// Reviewer: 22 trades of orb5r.js read again from raw bars; errors by day; splits. node review-orb.js orb.json
// independent re-reading of single trades from the raw one-minute bars
const fs=require("fs"),z=require("zlib"),T=JSON.parse(fs.readFileSync(process.argv[2])),R="D:/workspace/historical-data";
let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const five=T.filter(t=>t[4]>=5),pick=[];for(let i=0;i<14;i++)pick.push(T[Math.floor(rnd()*T.length)]);for(let i=0;i<8;i++)pick.push(five[Math.floor(rnd()*five.length)]);
let ok=0;for(const t of pick){const y=t[0].slice(0,4),L=z.gunzipSync(fs.readFileSync(`${R}/alpaca/1m/${y}/${t[0]}/${t[1]}.csv.gz`)).toString().trim().split("\n");const B=L.slice(1).map(l=>{const a=l.split(",").map(Number);return{m:a[0],o:a[1],h:a[2],l:a[3],c:a[4]}}).filter(b=>b.m>=570&&b.m<956);
 const o5=B.filter(b=>b.m<575);let hi=-1,lo=1e9;o5.forEach(b=>{hi=Math.max(hi,b.h);lo=Math.min(lo,b.l)});const k=B.findIndex(b=>b.m>=575&&b.h>hi);const e=Math.max(hi+.01,B[k].o),r=e-lo;let mx=(B[k].c-e)/r,res=null;if(B[k].l<=lo&&B[k].c<=lo)res=-1;for(let i=k+1;res===null&&i<B.length;i++){if(B[i].l<=lo){res=(Math.min(B[i].o,lo)-e)/r;break}mx=Math.max(mx,(B[i].h-e)/r)}if(res===null)res=(B[B.length-1].c-e)/r;mx=Math.max(0,mx);
 const good=B[k].m===t[2]&&Math.abs(mx-t[4])<.002&&Math.abs(res-t[5])<.002&&Math.abs(r/e-t[3])<1e-4;ok+=good;console.log(good?"ok ":"BAD",t.slice(0,6).join(" "),"| mine",B[k].m,(r/e).toFixed(5),mx.toFixed(3),res.toFixed(3))}
console.log(ok,"of",pick.length);
const a=v=>v.reduce((x,y)=>x+y,0)/v.length,C=.001,plan=(t,k)=>(t[4]>=k?k:t[5]);
// clustered error: by day
const cl=(f)=>{const by={};T.forEach(t=>(by[t[0]]=by[t[0]]||[]).push(f(t)));const m=a(T.map(f)),n=T.length;let v=0;for(const d in by){const q=by[d].reduce((x,y)=>x+y-m,0);v+=q*q}return[m.toFixed(3),(Math.sqrt(v)/n).toFixed(3)]};
for(const k of[1,2,3,5,99])console.log("target",k,"before cost",cl(t=>plan(t,k)),"after",cl(t=>plan(t,k)-2*C/t[3]));
console.log("cost half",cl(t=>plan(t,5)-C/t[3]));
// where trades end, with a 5R target
const hit=T.filter(t=>t[4]>=5).length,st=T.filter(t=>t[4]<5&&t[5]<=-.999).length;console.log("5R",hit,(100*hit/T.length).toFixed(2),"1 in",T.length/hit,"stopped",(100*st/T.length).toFixed(1),"at the close",(100*(T.length-hit-st)/T.length).toFixed(1));const cls=T.filter(t=>t[4]<5&&t[5]>-.999);console.log("at close avg",a(cls.map(t=>t[5])).toFixed(3),"share up",(cls.filter(t=>t[5]>0).length/cls.length).toFixed(3));console.log("max R quantiles",[.5,.75,.9,.95,.99].map(q=>T.map(t=>t[4]).sort((x,y)=>x-y)[Math.floor(q*T.length)]));
// by size of the risk and time of entry
for(const[l,h]of[[0,.015],[.015,.03],[.03,.05],[.05,1]]){const s=T.filter(t=>t[3]>=l&&t[3]<h);console.log("risk",l,h,s.length,"5R",(100*s.filter(t=>t[4]>=5).length/s.length).toFixed(1),"before",a(s.map(t=>plan(t,5))).toFixed(3),"after",a(s.map(t=>plan(t,5)-2*C/t[3])).toFixed(3))}
for(const[l,h]of[[575,580],[580,600],[600,660]]){const s=T.filter(t=>t[2]>=l&&t[2]<h);console.log("entry",l,h,s.length,"5R",(100*s.filter(t=>t[4]>=5).length/s.length).toFixed(1),"after",a(s.map(t=>plan(t,5)-2*C/t[3])).toFixed(3))}
// ahead / behind after 30 minutes: paired difference held minus sold
const p=T.filter(t=>t[8]!=null),d=(x)=>{const v=x.map(t=>t[5]-t[8]),m=a(v);return[x.length,m.toFixed(3),(Math.sqrt(a(v.map(q=>(q-m)**2))/v.length)).toFixed(3)]};console.log("held minus sold at 30 min: behind",d(p.filter(t=>t[8]<=0)),"ahead",d(p.filter(t=>t[8]>0)),"1R by 30?",(100*p.length/T.length).toFixed(1));
