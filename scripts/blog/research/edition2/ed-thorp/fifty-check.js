// independent: step-by-step multiplication in random orders, binomial tail by exact recursion, module run in a stub DOM
const S=[.01,.0875,.175,.35];
for(const w of[40,45]){console.log(w,S.map(f=>{const out=new Set();for(let k=0;k<200;k++){let a=[...Array(w).fill(1),...Array(100-w).fill(0)];a.sort(()=>Math.random()-.5);let e=50000;for(const x of a)e+=x?2*f*e:-f*e;out.add(e.toFixed(2))}return [...out].join('/')}))}
let p=[1];for(let i=0;i<100;i++){const q=Array(p.length+1).fill(0);p.forEach((v,j)=>{q[j]+=v*.55;q[j+1]+=v*.45});p=q}console.log('P(<=40)',p.slice(0,41).reduce((a,b)=>a+b),'P(<=39)',p.slice(0,40).reduce((a,b)=>a+b));
const fs=require('fs');function el(){const e={style:{},classList:{add(){}},setAttribute(k,v){e[k]=v},appendChild(){},clientWidth:276,clientHeight:270,getContext:()=>new Proxy({},{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>(t[k]=v,true)})};return e}
const bs=[el(),el(),el()],pic=el(),key=el(),say=el(),root=el();root.querySelectorAll=()=>bs;root.querySelector=s=>s==='.edt-pic'?pic:s==='.edf-key'?key:say;
global.window={devicePixelRatio:1};global.document={createElement:el};
const rng=seed=>{let s=seed|0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
global.TR={custom(n,f){f(root,{},{rng,theme:()=>({}),onTheme(){},size(){}})}};
eval(fs.readFileSync(__dirname+'/../../../interactive/ed-thorp-fifty.js','utf8'));
const show=l=>console.log(l,key.innerHTML.replace(/<i.*?<\/i>/g,'').replace(/<\/div>/g,' | ').replace(/<[^>]+>/g,' '),'::',say.textContent);
// falls for one seed, own code
const fall=(w,seed)=>{const r=rng(seed),a=[];for(let i=0;i<100;i++)a.push(i<w);for(let i=99;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return S.map(f=>{const c=[1];a.forEach(x=>c.push(c[c.length-1]*(x?1+2*f:1-f)));let d=0;c.forEach((v,i)=>c.slice(i).forEach(u=>d=Math.max(d,1-u/v)));return(100*d).toFixed(2)})};
show('open');console.log('own falls',fall(40,1961));bs[1].onclick();show('45');console.log(fall(45,1961));for(let i=0;i<3;i++)bs[2].onclick();show('45 +3 shuffles');console.log(fall(45,1964));bs[0].onclick();show('40');console.log(fall(40,1964));
const ends=new Set();let mn=[9e9,9e9,9e9,9e9];for(let i=0;i<500;i++){bs[2].onclick();ends.add([...key.innerHTML.matchAll(/<b>(.*?)<\/b>/g)].map(x=>x[1]).join())}console.log('ends over 500 shuffles',[...ends]);
