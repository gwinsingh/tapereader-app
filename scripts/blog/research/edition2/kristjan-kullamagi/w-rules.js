// Daily bars (Yahoo, stored in scripts/blog/bars) with SMA10/SMA20 and the two close rules from an entry.
// node w-rules.js SYM FROM TO ENTRYDATE ENTRYPRICE [show]   -> first close under the 10-day and the 20-day average after the entry day
const P=require('../../../lib/price');
function rules(sym,from,to,ed,ep){const D=P.load({symbol:sym,from,to});const wc=D.warm.map(w=>w[0]),C=D.bars.map(b=>b[4]);const s10=P.sma(wc,C,10),s20=P.sma(wc,C,20);const i=D.bars.findIndex(b=>b[0]==ed);const out={bars:D.bars,s10,s20,i};
 for(const [k,s] of [['r10',s10],['r20',s20]]){out[k]=null;for(let j=i+1;j<D.bars.length;j++)if(s[j]!=null&&C[j]<s[j]){out[k]={date:D.bars[j][0],close:C[j],ret:C[j]/ep-1,sessions:j-i};break}}
 let hi=i;for(let j=i;j<D.bars.length;j++)if(C[j]>C[hi])hi=j;out.hi={date:D.bars[hi][0],close:C[hi],ret:C[hi]/ep-1};return out}
module.exports={rules};
if(require.main===module){const [sym,from,to,ed,ep,show]=process.argv.slice(2);const r=rules(sym,from,to,ed,+ep);const f=x=>x==null?'   n/a':x.toFixed(2).padStart(7);
 if(show)r.bars.forEach((b,j)=>{if(j>=r.i-3)console.log(b[0],f(b[1]),f(b[2]),f(b[3]),f(b[4]),'chg',((b[4]/(j?r.bars[j-1][4]:b[4])-1)*100).toFixed(1).padStart(6),'s10',f(r.s10[j]),'s20',f(r.s20[j]),b[4]<r.s10[j]?'<10':'',b[4]<r.s20[j]?'<20':'','from entry',((b[4]/ep-1)*100).toFixed(0)+'%')});
 const p=x=>x?`${x.date} close ${x.close.toFixed(2)} ${(x.ret*100).toFixed(1)}% ${x.sessions||''}`:'not inside the window';console.log(sym,'entry',ed,ep,'| 10-day:',p(r.r10),'| 20-day:',p(r.r20),'| highest close:',p(r.hi))}
