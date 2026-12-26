// Each large fall: index (with dividends from 1988, price before), the put-protected index PPUT, and two versions of a trend filter, peak to trough. Then nights.
const spx=require("./data/spx.json"),tr=Object.fromEntries(require("./data/sptr.json")),pp=Object.fromEntries(require("./data/pput.json")),vx=Object.fromEntries(require("./data/vxth.json"));
const {T}=require("./traded.js");const iX=Object.fromEntries(spx.map((r,i)=>[r[0],i]));
const near=(o,d)=>{let k=0;while(!(d in o)&&k++<9)d=new Date(Date.parse(d)-864e5).toISOString().slice(0,10);return o[d]};
// daily 200-day filter: position on day t = close(t-1) above its 200-day average of t-1 (trade at that close); cost 0.1% a switch
const pos=[];let s=0;for(let i=0;i<spx.length;i++){s+=spx[i][1];if(i>=200)s-=spx[i-200][1];pos[i]=i>=199?(spx[i][1]>s/200?1:0):1}
const f200=(a,b)=>{let v=1;for(let i=iX[a]+1;i<=iX[b];i++){if(pos[i-1])v*=spx[i][1]/spx[i-1][1];if(i>1&&pos[i-1]!==pos[i-2])v*=.999}return(v-1)*100};
const f10=(a,b)=>{let v=1;for(let i=iX[a]+1;i<=iX[b];i++)if(T[spx[i][0].slice(0,7)][1])v*=spx[i][1]/spx[i-1][1];return(v-1)*100};
const E=[["1987-08-25","1987-12-04"],["1990-07-16","1990-10-11"],["1998-07-17","1998-08-31"],["2000-03-24","2002-10-09"],["2007-10-09","2009-03-09"],["2011-04-29","2011-10-03"],["2018-09-20","2018-12-24"],["2020-02-19","2020-03-23"],["2022-01-03","2022-10-12"],["2025-02-19","2025-04-08"],["2026-10-06","2026-12-15"]];
for(const [a,b] of E){const ix=(near(tr,b)&&tr[a]?tr[b]/tr[a]:spx[iX[b]][1]/spx[iX[a]][1])-1;const px=spx[iX[b]][1]/spx[iX[a]][1]-1;console.log(a,b,"days",iX[b]-iX[a],"price",(px*100).toFixed(1),"tr",(ix*100).toFixed(1),"PPUT",((near(pp,b)/near(pp,a)-1)*100).toFixed(1),"VXTH",a>"2006-04"?((near(vx,b)/near(vx,a)-1)*100).toFixed(1):"-","10m",f10(a,b).toFixed(1),"200d",f200(a,b).toFixed(1))}
// how far down was the index when the 200-day filter left, for the fast falls
for(const [a,b] of E){for(let i=iX[a];i<=iX[b];i++)if(!pos[i]){console.log(a,"first close under the 200-day",spx[i][0],((spx[i][1]/spx[iX[a]][1]-1)*100).toFixed(1),"then to trough",((spx[iX[b]][1]/spx[i][1]-1)*100).toFixed(1));break}}
// nights of SPY since 1993: open against the previous close
const y=require("./data/spy.json");let n=0,c={},rows=[];for(let i=1;i<y.length;i++){const g=(y[i][3]/y[i-1][1]-1)*100;n++;rows.push([y[i][0],g,(y[i][1]/y[i][3]-1)*100])}
let sma=[],q=0;for(let i=0;i<y.length;i++){q+=y[i][2];if(i>=200)q-=y[i-200][2];sma[i]=i>=199?q/200:null}
for(const L of [1,2,3,5]){const h=rows.map((r,i)=>[r,i+1]).filter(z=>z[0][1]<=-L);const k=h.filter(z=>sma[z[1]-1]);console.log("nights down",L+"%+:",h.length,"of",n,"; index above its 200-day the evening before:",k.filter(z=>y[z[1]-1][2]>sma[z[1]-1]).length,"of",k.length,"years with one",new Set(h.map(z=>z[0][0].slice(0,4))).size)}
console.log("worst nights",rows.slice().sort((a,b)=>a[1]-b[1]).slice(0,8).map(r=>r[0]+" "+r[1].toFixed(1)).join(" | "));
