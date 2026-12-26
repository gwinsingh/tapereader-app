// How often did credit insurance go from cheap to dear in a month? Moody's Baa yield minus 10-year Treasury (FRED BAA10Y), daily since 1986.
const fs=require('fs');const L=fs.readFileSync(__dirname+'/data/BAA10Y.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(',')).filter(r=>r[1]&&r[1]!='.').map(r=>[r[0],+r[1]]);
console.log('days',L.length,L[0][0],L[L.length-1]);const H=20;
const ch=L.map((r,i)=>i>=H?r[1]/L[i-H][1]-1:null);
for(const x of [.2,.25,.3,.4,.5,.75,1]){const ep=[];let last=-999;ch.forEach((c,i)=>{if(c!=null&&c>=x){if(i-last>120)ep.push([L[i-H][0],L[i-H][1],i]);last=i}});console.log('+'+x*100+'% in 20 trading days: share of days',(ch.filter(c=>c!=null&&c>=x).length/(L.length-H)*100).toFixed(2)+'%','episodes',ep.length,ep.map(e=>e[0]).join(' '))}
// max 20-day change and by year
const yr={};ch.forEach((c,i)=>{if(c==null)return;const y=L[i][0].slice(0,4);if(!yr[y]||c>yr[y][0])yr[y]=[c,L[i-H],L[i]]});console.log(Object.entries(yr).map(([y,v])=>y+' '+(v[0]*100).toFixed(0)+'%').join('  '));
const rank=(i,n)=>{let c=0,t=0;for(let k=Math.max(0,i-n);k<i;k++){t++;if(L[k][1]<L[i][1])c++}return c/t};
const i0=L.findIndex(r=>r[0]=='2020-02-24');console.log('24 Feb 2020',L[i0],'share of prior 10y lower',rank(i0,2500).toFixed(2),'since 1986',rank(i0,99999).toFixed(2));
// buy whenever cheap: lowest quarter of prior ten years; what happened within next 20 days
let cheap=0,hits=0,h25=0,tight=0;for(let i=2500;i<L.length-H;i++){if(rank(i,2500)<=.25){cheap++;const m=Math.max(...L.slice(i+1,i+H+1).map(r=>r[1]))/L[i][1]-1;if(m>=.5)hits++;if(m>=.25)h25++;if(L[i+H][1]<=L[i][1])tight++}}
console.log('cheap days',cheap,'of',L.length-2500-H,'next 20d +25%:',h25,'+50%:',hits,'ended lower or flat',tight,(tight/cheap).toFixed(2));
