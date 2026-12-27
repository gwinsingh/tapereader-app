// Rebuild by the reviewer, own code, only clean.bin shared. node 8-review.js <folder> <night share of a day> <fit|rv20|rv250> <every nth start> [g = gap count with a range by month blocks]
const fs=require("fs"),D=process.argv[2],j=JSON.parse(fs.readFileSync(D+"/clean.json")),buf=fs.readFileSync(D+"/clean.bin"),days=j.days;
const cuts={};for(const [k,d] of JSON.parse(fs.readFileSync(__dirname+"/../mark-minervini/data/false-jumps.json")).cuts)(cuts[k]=cuts[k]||[]).push(d);
const ND=days.length,lists=Array.from({length:ND},()=>[]);
const U=[];
for(let k=0;k<j.I.length;k++){const [s,off,N]=j.I[k];if(cuts[k]||N<300)continue; // series with false jumps dropped wholly
 const d=[],o=new Float64Array(N),h=new Float64Array(N),l=new Float64Array(N),c=new Float64Array(N),v=new Float64Array(N),raw=new Float64Array(N);
 for(let i=0;i<N;i++){d.push(buf.readUInt16LE(off+i*2));const p=off+N*2+i*20;o[i]=buf.readFloatLE(p);h[i]=buf.readFloatLE(p+4);l[i]=buf.readFloatLE(p+8);c[i]=buf.readFloatLE(p+12);v[i]=buf.readFloatLE(p+16);raw[i]=buf.readFloatLE(off+N*22+i*4)}
 let s50=0,any=false;const dv=new Float64Array(N);for(let i=0;i<N;i++){s50+=c[i]*v[i];if(i>=50)s50-=c[i-50]*v[i-50];if(i>=251&&raw[i]>=12&&s50/50>3e7){dv[i]=s50/50;any=true}}
 if(!any)continue;const u={s,d,o,h,l,c,dv};U.push(u);for(let i=0;i<N;i++)if(dv[i])lists[d[i]].push(dv[i])}
const thr=lists.map(a=>{a.sort((x,y)=>y-x);return a.length?a[Math.min(299,a.length-1)]:1e99});
function erf(x){const s=x<0?-1:1;x=Math.abs(x);let sum=x,t=x;if(x>5)return s;for(let n=1;n<120;n++){t*=-x*x/n;const a=t/(2*n+1);sum+=a;if(Math.abs(a)<1e-15)break}return s*2/Math.sqrt(Math.PI)*sum}
const Pcache=new Float64Array(16001);for(let i=0;i<=16000;i++)Pcache[i]=.5*(1+erf((i/1000-8)/Math.SQRT2));
const N=(x)=>x<=-8?0:x>=8?1:(()=>{const z=(x+8)*1000,i=Math.floor(z);return Pcache[i]+(Pcache[Math.min(16000,i+1)]-Pcache[i])*(z-i)})();
const inv=(p)=>{let a=-8,b=8;for(let i=0;i<50;i++){const m=(a+b)/2;N(m)<p?a=m:b=m}return a};
const C=(S,K,s)=>{if(s<1e-9)return Math.max(0,S-K);const x=Math.log(S/K)/s+s/2;return S*N(x)-K*N(x-s)};
const NIGHT=+(process.argv[3]||.5);
const B=[[1,2,.06,.19,0],[1,2,.26,.71,5],[0,2.5,.32,.55,6],[1,3,.14,.48,7],[1,3,.10,.21,8],[0,2.5,.20,.61,9],[1,2,.10,.54,9]].map(b=>({n:b[0],T:b[0]?b[1]:Math.floor(b[1])+1-NIGHT,z:-inv(b[2]),f:b[3],o:b[4]}));
const VF=process.argv[4]||"fit";
function mul(b,v,S0,S1){const s=v*Math.sqrt(b.T/252),t=b.n?NIGHT:1-NIGHT,s1=v*Math.sqrt((b.T-t)/252),Kc=S0*Math.exp(b.z*s+s*s/2),Kp=S0*Math.exp(-b.z*s+s*s/2);return[C(S1,Kc,s1)/C(S0,Kc,s),(C(S1,Kp,s1)-S1+Kp)/(C(S0,Kp,s)-S0+Kp)]}
// inputs per start
const step=+(process.argv[5]||1),st=[];let cnt=0;
for(const u of U){const n=u.c.length,r2=new Float64Array(n+1);for(let i=1;i<n;i++)r2[i+1]=r2[i]+Math.log(u.c[i]/u.c[i-1])**2;const rv=(i,m)=>Math.sqrt((r2[i+1]-r2[i+1-m])/m*252)*100;
 const vol=(i)=>VF==="fit"?(8.868+.147*rv(i,5)+.217*rv(i,20)+.414*rv(i,250))/100:VF==="rv20"?(5+rv(i,20))/100:(5+rv(i,250))/100;
 for(let i=252;i+11<n;i++){if(!(u.dv[i]>=thr[u.d[i]]))continue;if(u.d[i+11]-u.d[i]!==11)continue;cnt++;if(cnt%step)continue;
  st.push({s:u.s,d:u.d[i],p:B.map(b=>{const q=i+b.o;return b.n?[vol(q),u.c[q],u.o[q+1]]:[vol(q-1),u.o[q],u.c[q]]})})}}
console.log("series",U.length,"starts",cnt,"used",st.length,"night",NIGHT,VF);
const F=B.map((b,j)=>{let lo=.2,hi=5;for(let it=0;it<16;it++){const m=(lo+hi)/2;let s=0;for(let r=0;r<st.length;r+=it<8?4:1){const p=st[r].p[j],y=mul(b,p[0]*m,p[1],p[2]);s+=(y[0]+y[1])/2}s/=Math.ceil(st.length/(it<8?4:1));s>1?lo=m:hi=m}return(lo+hi)/2});
console.log("factors",F.map(x=>x.toFixed(2)).join(" "));
let mil=0,mil20=0,n20=0,right=0,gone=0,up=0,hist=new Float64Array(5000),yrs={};const wk={};
for(const x of st){const g=x.p.map((p,j)=>mul(B[j],p[0]*F[j],p[1],p[2]).map(m=>1-B[j].f+B[j].f*m));let h=0,Vr=2636,tr=0;for(const a of g){Vr*=Math.max(...a);tr=Math.max(tr,Vr)}if(tr>=1e6)right++;
 for(let m=0;m<128;m++){let v=2636,t=0;for(let q=0;q<7;q++){v*=g[q][m>>q&1];if(v>t)t=v}if(t>=1e6)h++;if(v<500)gone++;if(v>2636)up++;hist[Math.min(4999,Math.floor(Math.log10(Math.max(1,v))*600))]++}
 const y=days[x.d].slice(0,4);mil+=h/128;if(y!=="2020"){mil20+=h/128;n20++}const w=Math.floor(x.d/21);wk[w]=wk[w]||[0,0];wk[w][0]+=h/128;wk[w][1]++}
const T=st.length*128;let a=0,i=0;while(a<T/2)a+=hist[i++];
console.log("million 1 in",Math.round(st.length/mil),"without 2020 1 in",Math.round(n20/mil20),"under500",(100*gone/T).toFixed(1),"ahead",(100*up/T).toFixed(1),"median",Math.pow(10,i/600).toFixed(0),"right per 1000",(1000*right/st.length).toFixed(2));
const W=Object.values(wk),bs=[];for(let b=0;b<2000;b++){let p=0,q=0;for(let k=0;k<W.length;k++){const z=W[Math.floor(Math.random()*W.length)];p+=z[0];q+=z[1]}bs.push(p/q)}bs.sort((a,b)=>a-b);console.log("month-block bootstrap 90%: 1 in",Math.round(1/bs[1900]),"to 1 in",Math.round(1/bs[100]));
if(process.argv[6]){let G=[],e={};for(const u of U)for(let i=252;i+1<u.c.length;i++){if(!(u.dv[i]>=thr[u.d[i]])||u.d[i+1]!==u.d[i]+1)continue;const g=u.o[i+1]/u.c[i]-1;if(Math.abs(g)<.07)continue;const hit=g*(u.c[i]/u.c[i-1]-1)>0;const k=Math.floor(u.d[i]/21);(e[k]=e[k]||[0,0])[1]++;if(hit)e[k][0]++}
 const E=Object.values(e),h=E.reduce((s,x)=>s+x[0],0),t=E.reduce((s,x)=>s+x[1],0),z=[];for(let b=0;b<4000;b++){let p=0,q=0;for(let k=0;k<E.length;k++){const y=E[Math.floor(Math.random()*E.length)];p+=y[0];q+=y[1]}z.push(p/q)}z.sort((a,b)=>a-b);console.log("gaps",t,"same way",(100*h/t).toFixed(1),"95% by month blocks",(100*z[100]).toFixed(1),(100*z[3900]).toFixed(1))}
