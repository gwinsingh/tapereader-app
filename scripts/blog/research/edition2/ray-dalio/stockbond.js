// monthly correlation of US shares (VFINX) and long Treasuries (VUSTX)
const {F,months}=require("./recipe.js"),{corr}=require("./bets.js");for(const [a,b] of [["1986-05","1999-12"],["1999-12","2020-12"],["2020-12","2026-12"],["1986-05","2026-12"]]){const m=months(a,b),r=s=>m.slice(1).map((k,i)=>F[s][k]/F[s][m[i]]-1);console.log(a,b,corr(r("VFINX"),r("VUSTX")).toFixed(2))}
