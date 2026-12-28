// timeline of ledger actions for one ticker: node w-tl.js TICKER from to [side]
const A=require('C:/TradingMedia/Qulla/trades/actions.json');const [T,f='2000',t='2100',side]=process.argv.slice(2);
for(const a of A){if(a.ticker!=T||a.date<f||a.date>t||(side&&a.side!=side))continue;console.log([a.date,a.ny_time||'--:--',a.side,a.action,a.shares||'',a.price||'',a.stop?'st'+a.stop:'',a.pnl_usd?'$'+a.pnl_usd:'',a.video_time||'',a.stream.slice(9),(a.sources||[]).join('+')].join(' ')+' | '+(a.reason||'').slice(0,+process.env.W||160))}
