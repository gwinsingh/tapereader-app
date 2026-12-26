// A public contrarian rule over a century: buy last month's losers, sell short last month's winners, rebalance monthly.
// Data: Kenneth French's library (CRSP, survivorship-free): 6 value-weighted portfolios formed on size and prior 1-month return; daily short-term reversal factor.
// Usage: node reversal-century.js <dir with the unzipped csv files, one folder per zip>
// Costs: one-way cost per dollar traded. Large stocks: Jones (2002), Dow stocks half-spread plus commission: at least 1.00% in every year 1953-75, 0.84% average 1925-2000, below 0.50% from 1991.
// Turnover: French sorts 30/40/30, so 71% of each side changes a month (review-check.js, liquid US stocks 2016-26; pure chance gives 70%). 1 dollar long + 1 short trades 2 sides x 0.71 x 2 (sell the old, buy the new) = 2.84 dollars a month.
// Novy-Marx & Velikov's 90.9% belongs to a sort into tenths and was used here by mistake at first.
const fs=require("fs"),dir=process.argv[2];
const load=d=>{const p=dir+"/"+d+"/";return fs.readFileSync(p+fs.readdirSync(p).find(x=>/csv$/i.test(x)),"utf8").split(/\r?\n/)};
const block=(L,re)=>{const o=[];let on=false;for(const l of L){if(re.test(l))on=true;else if(on)break;else continue;const a=l.split(",").map(s=>s.trim());o.push([a[0],...a.slice(1).filter(x=>x!=="").map(Number)])}return o};
const M=block(load("6_Portfolios_ME_Prior_1_0_CSV.zip"),/^\s*\d{6},/);
const st=a=>{const n=a.length,m=a.reduce((x,y)=>x+y,0)/n,sd=Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(n-1));return{n,m,sd,t:m/sd*Math.sqrt(n),w:a.filter(x=>x>0).length/n*100}};
const E=[["1926-39",1926,1939],["1940-49",1940,1949],["1950-59",1950,1959],["1960-69",1960,1969],["1970-79",1970,1979],["1980-89",1980,1989],["1990-99",1990,1999],["2000-09",2000,2009],["2010-19",2010,2019],["2020-26",2020,2026],["1940-89",1940,1989],["1990-26",1990,2026],["1963-2013",1963.5,2013]];
console.log("period      n   LARGE %/mo   t   months won | SMALL %/mo   t  won | break-even one-way cost %, large, small");
for(const [k,a,b] of E){const r=M.filter(x=>{const y=+x[0].slice(0,4)+(+x[0].slice(4)-1)/12;return y>=a&&y<b+1}),L=st(r.map(x=>x[4]-x[6])),S=st(r.map(x=>x[1]-x[3]));
 console.log(k.padEnd(10),String(L.n).padStart(4),L.m.toFixed(2).padStart(8),L.t.toFixed(1).padStart(6),L.w.toFixed(0).padStart(5),"|",S.m.toFixed(2).padStart(8),S.t.toFixed(1).padStart(6),S.w.toFixed(0).padStart(5),"|",(L.m/2.84).toFixed(2),(S.m/2.84).toFixed(2))}
const R=block(load("F-F_ST_Reversal_Factor_daily_CSV.zip"),/^\s*\d{8},/);const rank=[...R].sort((x,y)=>y[1]-x[1]);
console.log("days",R.length,R[0][0],R[R.length-1][0],"rank of 10 Aug 2007:",rank.findIndex(x=>x[0]==="20070810")+1,"best days:",rank.slice(0,12).map(x=>x.join(" ")).join("; "));
console.log("bigger days between 1940 and 2007-08-09:",R.filter(x=>x[0]>="19400101"&&x[0]<"20070810"&&x[1]>=4.58).map(x=>x.join(" ")).join("; ")||"none");
console.log("August 2007:",R.filter(x=>x[0]>="20070725"&&x[0]<="20070831").map(x=>x.join(":")).join(" "));
const s=(a,b)=>R.filter(x=>x[0]>=a&&x[0]<=b).reduce((p,x)=>p*(1+x[1]/100),1)*100-100;
console.log("1-9 Aug",s("20070801","20070809").toFixed(2),"6-9 Aug",s("20070806","20070809").toFixed(2),"10-13 Aug",s("20070810","20070813").toFixed(2),"1-31 Aug",s("20070801","20070831").toFixed(2));
