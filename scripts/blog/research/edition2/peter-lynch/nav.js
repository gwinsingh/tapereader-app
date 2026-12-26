// Magellan's own daily prices 1980-1990 (Yahoo, FMAGX). Yahoo lacks the capital-gain part of the payouts of 1980-86: on those days the price drops while the
// index does not. The missing part is put back on the ex-date, sized from that day's own drop (index move removed), WITHOUT using the published yearly returns.
// The rebuilt calendar years are then compared with the published ones: an independent check of the table for 1980-1985.
const fs=require('fs'),p=require('path');const L=f=>{const r=JSON.parse(fs.readFileSync(p.join(__dirname,'data',f))).chart.result[0];return r.timestamp.map((t,i)=>[new Date(t*1e3).toISOString().slice(0,10),r.indicators.quote[0].close[i],r.indicators.adjclose[0].adjclose[i]]).filter(x=>x[1])};
const m=L('fmagx_d.json'),s=L('gspc_d.json'),S=new Map(s.map(x=>[x[0],x[1]]));const EX=['1981-04-27','1982-05-03','1983-05-09','1984-05-07','1985-05-10','1986-05-12'];
let f=1;const nav=[];for(let i=0;i<m.length;i++){if(EX.includes(m[i][0])){const own=m[i][2]/m[i-1][2],ix=S.get(m[i][0])/S.get(m[i-1][0]);f*=ix/own}nav.push([m[i][0],m[i][2]*f,m[i][1]])}
module.exports={nav,spx:s};
if(require.main===module){const P={1980:69.94,1981:16.45,1982:48.06,1983:38.59,1984:2.03,1985:43.11,1986:23.74,1987:1.0,1988:22.76,1989:34.58};const e={};for(const x of nav)e[x[0].slice(0,4)]=x[1];
 for(let y=1981;y<=1989;y++)console.log(y,'rebuilt',((e[y]/e[y-1]-1)*100).toFixed(2),'published',P[y]);console.log('1980 from first price',((e[1980]/nav[0][1]-1)*100).toFixed(1),nav[0][0]);
 const dds=(a,k,n)=>{let pk=a[0],tr=a[0],o=[];const push=(x)=>{if(tr[k]/pk[k]<.88)o.push(pk[0]+' to '+tr[0]+' '+((tr[k]/pk[k]-1)*100).toFixed(1)+' back '+x)};for(const x of a){if(x[0]>'1990-05-31')break;if(x[k]>=pk[k]){push(x[0]);pk=x;tr=x}else if(x[k]<tr[k])tr=x}push('open');console.log(n,o)};dds(nav,1,'fund');dds(s,1,'index price');
 // share of 12-month holding periods that lost money, buying any day from 1 Jul 1981 to 31 May 1989
 const at=d=>{let lo=0,hi=nav.length-1;while(lo<hi){const q=(lo+hi+1)>>1;nav[q][0]<=d?lo=q:hi=q-1}return nav[lo][1]};for(const [n,yrs] of [['1 year',1],['3 years',3],['5 years',5]]){let c=0,l=0,w=9,wd;for(const x of nav){if(x[0]<'1981-07-01')continue;const d=(+x[0].slice(0,4)+yrs)+x[0].slice(4);if(d>'1990-05-31')break;c++;const g=at(d)/x[1]-1;if(g<0)l++;if(g<w){w=g;wd=x[0]}}console.log(n,'periods',c,'losing',(l/c*100).toFixed(1)+'%','worst',(w*100).toFixed(1),wd)}
 const end=at('1990-05-31');let all=nav.filter(x=>x[0]>='1981-07-01'&&x[0]<='1990-04-30'),lose=all.filter(x=>x[1]>end);console.log('bought any day Jul 1981-Apr 1990 and held to 31 May 1990: losing days',lose.length,'of',all.length);
 const g=(a,b)=>((at(b)/at(a)-1)*100).toFixed(1);console.log('Jul 1981-May 1990 a year',((Math.pow(end/at('1981-06-30'),12/107)-1)*100).toFixed(1));}
