// The average hedge fund (HFRI Fund Weighted Composite, after fees) against two index funds, 1990 to 2025, and what professional short sellers' public fund earned.
// HFRI: 1990-2017 from the table printed at mathinvestor.org (2018), 2018-2025 as first announced by HFR in press releases. Funds: Yahoo Finance month-end prices adjusted for dividends.
const fs=require('fs'),D=__dirname+'/data/';
const H={};[5.81,32.19,21.22,30.88,4.10,21.50,21.10,16.79,2.62,31.29,4.98,4.62,-1.45,19.55,9.03,9.30,12.89,9.96,-19.03,19.98,10.25,-5.25,6.36,9.13,2.98,-1.12,5.44,8.59,-4.5,10.4,11.6,10.3,-4.2,7.5,10,12.6].forEach((v,i)=>H[1990+i]=v);
const M=s=>{const r=JSON.parse(fs.readFileSync(D+s+'.json')).chart.result[0],a=r.indicators.adjclose[0].adjclose,m={};r.timestamp.forEach((t,i)=>{if(a[i])m[new Date((t+20000)*1e3).toISOString().slice(0,7)]=a[i]});return m};
const V=M('VFINX'),B=M('VBMFX'),X=M('VBINX');const yr=(m,y)=>(m[y+'-12']/m[(y-1)+'-12']-1)*100;
const S={},P={},Q={};for(let y=1990;y<=2025;y++){S[y]=yr(V,y);P[y]=.6*yr(V,y)+.4*yr(B,y);Q[y]=.4*yr(V,y)+.6*yr(B,y)}
const g=(o,a,b)=>{let c=1;for(let y=a;y<=b;y++)c*=1+o[y]/100;return c},r=(o,a,b)=>((g(o,a,b)**(1/(b-a+1))-1)*100).toFixed(1);
for(const [a,b] of [[1990,1999],[2000,2002],[2000,2009],[2010,2019],[2020,2025],[2006,2025],[2016,2025],[1994,2025],[1990,2025]])console.log(a,b,'HF',r(H,a,b),'S&P fund',r(S,a,b),'60/40',r(P,a,b),'40/60',r(Q,a,b),'| $10,000:',[H,S,P,Q].map(o=>Math.round(1e4*g(o,a,b))).join(' '));
const sd=(o,a,b)=>{const v=[];for(let y=a;y<=b;y++)v.push(o[y]);const m=v.reduce((x,y)=>x+y)/v.length;return Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/(v.length-1)).toFixed(1)};console.log('sd 2006-25',sd(H,2006,2025),sd(S,2006,2025),sd(P,2006,2025),sd(Q,2006,2025));
let win=0,wins=[];for(let y=1990;y<=2025;y++)if(H[y]>S[y]){win++;wins.push(y)}console.log('years HF ahead of S&P fund',win,wins.join(' '));wins=[];for(let y=1990;y<=2025;y++)if(H[y]>P[y])wins.push(y);console.log('ahead of 60/40',wins.length,wins.join(' '));
// every start and end, holding ten years or more
for(const [n,o] of [['S&P',S],['60/40',P]]){const by=[];for(let a=1990;a<=2016;a++){let k=0,w=0;for(let b=a+9;b<=2025;b++){k++;if(g(H,a,b)>g(o,a,b))w++}by.push(a+':'+w+'/'+k)}console.log(n,by.join(' '))}
console.log('3-year falls: 2000-02',r(H,2000,2002),r(S,2000,2002),'2008',H[2008],S[2008].toFixed(1),P[2008].toFixed(1),'2022',H[2022],S[2022].toFixed(1),P[2022].toFixed(1));
console.log('growth arrays\nHF',JSON.stringify(Object.values(H)),'\nSP',JSON.stringify(Object.values(S).map(x=>+x.toFixed(1))),'\n6040',JSON.stringify(Object.values(P).map(x=>+x.toFixed(1))));
// if the reported record is too high by x points a year
for(const b of [2,3])console.log('HF 1990-2025 less',b,'a year:',(+r(H,1990,2025)-b).toFixed(1));
// short sellers
const E=M('HDGE'),K=M('SH');const from='2011-01',to='2026-11';const n=(15*12+10)/12;console.log('HDGE Jan 2011 - Nov 2026: $10,000 ->',Math.round(1e4*E[to]/E[from]),'per year',(((E[to]/E[from])**(1/n)-1)*100).toFixed(1),'| VFINX',Math.round(1e4*V[to]/V[from]));
const k0='2011-02';console.log('SH has data from',Object.keys(K).slice(0,2),'HDGE vs SH from Feb/Mar 2011');for(const f of Object.keys(K).slice(0,1)){const nn=(2026-+f.slice(0,4))+(11-+f.slice(5))/12;console.log(f,'HDGE',Math.round(1e4*E[to]/E[f]),(((E[to]/E[f])**(1/nn)-1)*100).toFixed(1),'SH',Math.round(1e4*K[to]/K[f]),(((K[to]/K[f])**(1/nn)-1)*100).toFixed(1),'VFINX',Math.round(1e4*V[to]/V[f]))}
const ye=['2011-01'];for(let y=2011;y<=2025;y++)ye.push(y+'-12');ye.push(to);console.log(ye.join(' '),'\nHDGE',JSON.stringify(ye.map(k=>Math.round(1e4*E[k]/E[from]))),'\nSH',JSON.stringify(ye.map(k=>K[k]?Math.round(1e4*K[k]/K[Object.keys(K)[0]]):null)));
