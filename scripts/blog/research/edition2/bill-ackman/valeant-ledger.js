const rows=JSON.parse(require('fs').readFileSync(__dirname+'/data/valeant-transactions.json'));
let out=0,inn=0,sh=0,shBuy=0,shCost=0,opt=0,optIn=0;const daily={};
const seen=new Set();
for(const r of rows){let act=r.act,amt=r.amt;
 const buy=/buy/i.test(act)&&!/sell/i.test(act);
 const stock=!/option/i.test(JSON.stringify([r.st,r.sec,r.amt,r.exp]));
 if(stock&&/^October 1,/.test(r.d))continue; // rebalance between own funds
 if(stock){ if(buy){out+=amt;sh+=r.q;shBuy+=r.q;shCost+=amt}else{inn+=amt;sh-=r.q}}
 else {if(buy)opt+=amt;else optIn+=amt}
 daily[r.d]=daily[r.d]||[0,0];daily[r.d][0]+=(stock?(buy?r.q:-r.q):0);daily[r.d][1]+=buy?-amt:amt;
}
console.log('stock bought',shBuy,'for',out,'avg',out/shBuy,'sold for',inn,'left',sh);
console.log('options paid',opt,'received',optIn,'net',optIn-opt);
console.log('TOTAL P&L',inn-out+optIn-opt);
let c=0,s=0;for(const d in daily){c+=daily[d][1];s+=daily[d][0];console.log(d,daily[d][0],Math.round(daily[d][1]/1e6*10)/10,'cum',Math.round(c/1e6),'shares',s)}
