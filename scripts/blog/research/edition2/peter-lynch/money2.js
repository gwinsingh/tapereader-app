// Same estimate carried to the end of 1990 (the span the press estimate of 13.4% seems to use), with no net money after May 1990.
const {nav}=require('./nav.js');const M=require('./data/money.json');const at=d=>{let v;for(const x of nav){if(x[0]>d)break;v=x[1]}return v};
const r=at('1990-12-31')/at('1990-05-31');console.log('June-Dec 1990',((r-1)*100).toFixed(1));const N=M.ks.length-1+7;const end=M.assets['1990-05']*r;
const npv=x=>M.ks.reduce((s,k,i)=>s+M.flow[k]*Math.pow(1+x,(N-i)/12),0)-end;let lo=-.5,hi=1;for(let i=0;i<80;i++){const m=(lo+hi)/2;npv(m)>0?hi=m:lo=m}
console.log('average dollar to Dec 1990',(lo*100).toFixed(1),'fund',((Math.pow(at('1990-12-31')/at('1981-06-30'),12/N)-1)*100).toFixed(1));
// the same money in the index, to the end of 1990
{const fs=require('fs'),p=require('path');const g=JSON.parse(fs.readFileSync(p.join(__dirname,'data/gspc_d.json'))).chart.result[0];const gp={};g.timestamp.forEach((t,i)=>gp[new Date(t*1e3).toISOString().slice(0,7)]=g.indicators.quote[0].close[i]);
const SP={1981:-4.70,1982:20.42,1983:22.34,1984:6.15,1985:31.24,1986:18.49,1987:5.81,1988:16.54,1989:31.48,1990:-3.06};let v=1;const si={};let prev=gp['1980-12'];for(let y=1981;y<=1990;y++){const ks=[...Array(12)].map((_,i)=>y+'-'+String(i+1).padStart(2,'0'));const f=Math.pow((1+SP[y]/100)/(gp[y+'-12']/gp[(y-1)+'-12']),1/12);ks.forEach((k,i)=>{v*=gp[k]/(i?gp[ks[i-1]]:gp[(y-1)+'-12'])*f;si[k]=v})}
const E=M.ks.reduce((s,k)=>s+M.flow[k]*si['1990-12']/si[k],0);let a=-.5,b=1;for(let i=0;i<80;i++){const m=(a+b)/2;M.ks.reduce((s,k,i)=>s+M.flow[k]*Math.pow(1+m,(N-i)/12),0)>E?b=m:a=m}console.log('same money in the index to Dec 1990',(a*100).toFixed(1))}
