// Smaller sums for the text. node more.js gspc.csv shiller.csv TB3MS.csv
const m=require("./ma.js"),{Y}=require("./fund.js"),{d,c}=m,ix=x=>{let i=d.findIndex(z=>z>x);return(i<0?d.length:i)-1};
const b=m.run();console.log("1987 trips",b.tr.filter(t=>t.out>"1986"&&t.out<"1989").map(t=>[t.out,t.p0,t.back,t.p1,(t.ch*100).toFixed(1)].join(" ")).join(" | "));console.log("same close",m.run({lag:0}).tr.filter(t=>t.out>"1986"&&t.out<"1989").map(t=>[t.out,t.p0,t.back,t.p1,(t.ch*100).toFixed(1)].join(" ")).join(" | "));
const z=m.run({a:"1990-06-29",b:"2004-05-28"}).sum;console.log("S&P with dividends Jul 1990-May 2004",z.hold,"x",z.H,"dd",z.ddH,"rule",z.rule,z.R,"dd",z.ddR);
let g=1;for(const y in Y)Y[y].forEach(r=>{if(r!=null)g*=1+r/100});console.log("fund x",g.toFixed(2),(g**(12/167)-1)*100);
const s=m.sma(200);for(const q of["1986-06-30","1986-11-18","1987-08-25","1987-10-14","1987-10-15","1987-10-16","1987-10-19"])console.log(q,c[ix(q)],s[ix(q)].toFixed(2));console.log("short from 30 Jun 1986 to the top",((c[ix("1987-08-25")]/c[ix("1986-06-30")]-1)*100).toFixed(1),"to 19 Oct",((c[ix("1987-10-19")]/c[ix("1986-06-30")]-1)*100).toFixed(1));
// the rule since he recommended it in print (18 Nov 2014), $10,000
const q=m.run({a:"2014-11-18"}).sum;console.log(q);
// daily moves above and below the line, by period; average absolute day
for(const[a,e]of[["1928","1950"],["1950","1980"],["1980","2000"],["2000","2100"]]){let A=[0,0],B=[0,0];for(let i=200;i<c.length;i++){if(d[i]<a||d[i]>=e)continue;const x=Math.abs(c[i]/c[i-1]-1),k=c[i-1]>=s[i-1]?A:B;k[0]++;k[1]+=x}console.log(a,"avg |day| above",(100*A[1]/A[0]).toFixed(2),"below",(100*B[1]/B[0]).toFixed(2))}
// path for the story figure: year ends, $1
const E=b.E,ye=[E[0]];for(let i=1;i<E.length;i++)if(i===E.length-1||E[i][0].slice(0,4)!==E[i+1][0].slice(0,4))ye.push(E[i]);console.log(JSON.stringify({x:ye.map(e=>e[0].slice(0,4)),rule:ye.map(e=>+e[1].toPrecision(3)),hold:ye.map(e=>+e[2].toPrecision(3))}));
// yearly: how many years did the rule beat holding
let win=0,by=[];for(let i=1;i<ye.length;i++){const r=ye[i][1]/ye[i-1][1]-1,h=ye[i][2]/ye[i-1][2]-1;if(r>h)win++;by.push([ye[i][0].slice(0,4),+((r-h)*100).toFixed(1)])}console.log("years ahead",win,"of",ye.length-1,"best",by.slice().sort((p,q)=>q[1]-p[1]).slice(0,10).join(" "),"worst",by.slice().sort((p,q)=>p[1]-q[1]).slice(0,6).join(" "));
const r=m.run({a:"1949-12-30"});let hd=1;console.log("since 1950 worst falls of the rule",r.sum.ddR,r.sum.rdw);
// bear markets since 1950 (index fell 20%+ on closes): worst fall for the holder and for the rule between the index's high and its low
for(const[n,h,l]of[["1929-32","1929-09-16","1932-06-01"],["1937-38","1937-03-10","1938-03-31"],["1968-70","1968-11-29","1970-05-26"],["1973-74","1973-01-11","1974-10-03"],["1980-82","1980-11-28","1982-08-12"],["1987","1987-08-25","1987-12-04"],["2000-02","2000-03-24","2002-10-09"],["2007-09","2007-10-09","2009-03-09"],["2020","2020-02-19","2020-03-23"],["2022","2022-01-03","2022-10-12"],["2025","2025-02-19","2025-04-08"]]){const i=E.findIndex(e=>e[0]>=h),j=E.findIndex(e=>e[0]>=l);console.log(n,"hold",((E[j][2]/E[i][2]-1)*100).toFixed(1),"rule",((E[j][1]/E[i][1]-1)*100).toFixed(1))}
