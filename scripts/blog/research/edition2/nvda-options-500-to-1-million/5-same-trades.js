// The post's own trades again with other sizes, and with shares. Fills from the screenshots (first edition).
const T=[["1",499,22199,2636],["2a",21975,34500,30846],["2b",23850,52600,43371],["gap",37655,0,77655],["3",19100,396000,38963],["4a",85850,184000,415863],["4b",307307,374000,514013],["4c",388849,449400,580706],["4d,e",390150,427200,641257],["5",358901,740000,647400]];
for(const s of [1,.5,.1]){let v=2636,o=[];for(const [n,c,p,a] of T){const f=c/a*s,m=p/c;v*=1+f*(m-1);o.push(n+" f"+(100*f).toFixed(0)+"% x"+m.toFixed(2)+" $"+v.toFixed(0))}console.log("stakes x",s,o.join(" | "))}
let v=2636;for(const s of [1]){let w=2636;for(const [n,c,p,a] of T){if(n==="gap")continue;w*=1+c/a*(p/c-1)}console.log("shown trades only",w.toFixed(0))}
const g=[173.73/1,0];const o=[[173.73,151.01,-1],[125.53,167.04,1],[165.05,159.10,-1],[155.38,144.06,-1]];for(const lev of [1,2,4]){let v=2636;for(const [a,b,d] of o)v*=1+lev*d*(b/a-1);console.log("whole account in shares x"+lev+", right side of the four gaps:",v.toFixed(0))}
let u=2636;[.19,.48,.21,.54].forEach((f,i)=>{const [a,b,d]=o[i];u*=1+f*d*(b/a-1)});console.log("the same stakes in shares:",u.toFixed(0));
// without one of the winners
for(const k of ["1","3","4a","5"]){let v=2636;for(const [n,c,p,a] of T){const m=n===k?0:p/c;v*=1+c/a*(m-1)}console.log("if bet",k,"had expired worthless, the rest the same shares of the account:",v.toFixed(0))}
console.log("average growth needed per bet, seven bets:",Math.pow(1e6/2636,1/7).toFixed(2),"doublings",Math.log2(1e6/2636).toFixed(1));
