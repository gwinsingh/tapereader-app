// What the page's own leverage simulation shows for a steady and a bumpy edge of the same average size.
const S=require("../../../lib/kinds/_sim-models.js"),M=S.MODELS.leverage;
for(const [n,drift,vol] of [["steady",12,5],["bumpy",12,30],["steady small",8,5]])for(const lever of [1,2,3,4,5,6]){const P={};Object.keys(M.params).forEach(k=>P[k]=Object.assign({},M.params[k]));P.lever={value:lever,min:1,max:6};P.drift={value:drift,min:0,max:20};P.vol={value:vol,min:3,max:60};P.margin.value=15;
const p={lever,drift,vol,years:20,margin:15,borrow:5},r=M.run(p,S.draws("leverage",P,M.seed));console.log(n,lever,M.stats(r,p).map(s=>s.v).join(" | "))}
