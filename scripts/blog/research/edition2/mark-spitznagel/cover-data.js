// Cover: deepest close below the last record in each of 330 equal slices of time, S&P 500 price closes, 30 Dec 1927 to 24 Dec 2026; and the low of each large fall
const s=require("./data/spx.json"),N=330,t0=Date.parse(s[0][0]),t1=Date.parse(s[s.length-1][0]);let p=0,o=Array(N).fill(0),low=[],cur=null;
s.forEach(([d,c])=>{if(c>=p){if(cur&&cur.v<=-.18)low.push(cur);p=c;cur={v:0}}const v=c/p-1;if(v<cur.v){cur.v=v;cur.d=d}const i=Math.min(N-1,Math.floor((Date.parse(d)-t0)/(t1-t0)*N));o[i]=Math.min(o[i],v)});
console.log("D=["+o.map(v=>Math.round(-v*1000)).join(",")+"]");console.log(low.map(l=>[l.d,(l.v*100).toFixed(1),"+"+((1/(1+l.v)-1)*100).toFixed(0)+"%",((Date.parse(l.d)-t0)/(t1-t0)).toFixed(4)].join(" ")).join("\n"));
