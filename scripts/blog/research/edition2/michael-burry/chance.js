// Is it luck? The pattern of the 14 finished calls (same gaps) slid along Aug 2019 to Dec 2025, and 14 dates drawn at random. node chance.js
const {S,ix,fwd,pct,C}=require('./calls.js');const i0=ix('2019-08-28'),P=[];for(let i=i0;;i++){const e=i<S.length?fwd(i,12):null;if(e==null)break;const p=[];for(let k=i;k<=e;k++)p.push(pct(i,k));P.push(p)}
const G=[];for(let s=3;s<=20;s++)for(let t=3;t<=20;t++)G.push([s,t]);const R=P.map(p=>G.map(([s,t])=>{for(let k=1;k<p.length;k++){if(p[k]>=s)return -p[k]/s;if(p[k]<=-t)return -p[k]/s}return -p[p.length-1]/s}));
const off=C.map(c=>ix(c[0])-i0).filter(o=>o<P.length);const sc=o=>{let pos=0,m=0;for(let g=0;g<G.length;g++){let a=0;for(const i of o)a+=R[i][g];a/=o.length;if(a>0)pos++;m+=a}return[pos,m/G.length]};
const h=sc(off);let a=0,b=0;for(let k=0;k<P.length;k++){const x=sc(off.map(o=>(o+k)%P.length));if(x[0]>=h[0])a++;if(x[1]>=h[1])b++}
let q=7;const rnd=()=>{q=(q*16807)%2147483647;return q/2147483647};let c=0,d=0,n=3000;for(let k=0;k<n;k++){const x=sc(off.map(()=>Math.floor(rnd()*P.length)));if(x[0]>=h[0])c++;if(x[1]>=h[1])d++}
console.log('calls',off.length,'settings in profit',h[0],'of',G.length,'mean R',h[1].toFixed(3));console.log('slid pattern as good:',(a/P.length*100).toFixed(1)+'%',(b/P.length*100).toFixed(1)+'%','| random dates as good:',(c/n*100).toFixed(1)+'%',(d/n*100).toFixed(1)+'%');
