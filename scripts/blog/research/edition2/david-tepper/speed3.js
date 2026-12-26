// How long do the big listed positions last? node speed3.js (needs the 52 quarterly lists, copies of Form 13F from 13f.info)
const Q=require('./speed.js');const SPL={AMZN:[['2022Q2',20]],GOOG:[['2014Q2',2],['2022Q3',20]],GOOGL:[['2022Q3',20]],NVDA:[['2024Q2',10]],AVGO:[['2024Q3',10]],LRCX:[['2024Q4',10]],AAPL:[['2014Q2',7],['2020Q3',4]],TSLA:[['2022Q3',3]]};
const mult=(t,q)=>(SPL[t]||[]).reduce((m,[d,r])=>q<d?m*r:m,1);
const keys=new Set();Q.forEach(q=>Object.entries(q.m).forEach(([k,z])=>{if(!z.o)keys.add(k)}));const eps=[];
for(const k of keys){const t=Q.map(q=>q.m[k]).find(Boolean).t;const a=Q.map(q=>{const z=q.m[k];return z&&!z.o?{s:z.s*mult(t,q.q),w:z.v/q.tot*100,p:z.v*1000/z.s/mult(t,q.q)}:{s:0,w:0,p:null}});
 let i=0;while(i<a.length){if(a[i].s>0){let e=i;while(e<a.length&&a[e].s>0)e++;let mw=0,pk=i;for(let x=i;x<e;x++){mw=Math.max(mw,a[x].w);if(a[x].s>a[pk].s)pk=x}
  if(mw>=5){let h=pk;while(h<a.length&&a[h].s>a[pk].s/2)h++;eps.push({t,from:Q[i].q,peak:Q[pk].q,max:+mw.toFixed(1),half:h<a.length?h-pk:null,held:e-i,open:e===a.length,first:i===0,pk:a[pk].p&&+a[pk].p.toFixed(1),ph:h<a.length&&a[h].p?+a[h].p.toFixed(1):null})}i=e}else i++}}
eps.sort((x,y)=>y.max-x.max);console.table(eps);const H=eps.filter(e=>e.half!=null).map(e=>e.half).sort((a,b)=>a-b);
console.log('lists',Q.length,Q[0].q,Q[Q.length-1].q,'positions of 5%+',eps.length,'halved',H.length,'median quarters',H[H.length>>1],'1q',H.filter(x=>x===1).length,'<=2',H.filter(x=>x<=2).length,'<=4',H.filter(x=>x<=4).length);
console.log('whole list, $m, shares only: '+Q.map(q=>{let v=0;Object.values(q.m).forEach(z=>{if(!z.o)v+=z.v});return q.q+' '+Math.round(v/1000)}).join(', '));
