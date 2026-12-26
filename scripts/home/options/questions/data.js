// Builds data.json for the page from the kit data and the notes (read only).
const fs=require("fs"),path=require("path");
const KIT=path.join(__dirname,"../../kit/data/"),BLOG=path.join(__dirname,"../../../blog/");
const J=(p)=>JSON.parse(fs.readFileSync(p,"utf8")),r2=(v)=>+v.toFixed(2);
const figs=(slug)=>{const f=fs.readdirSync(BLOG+"posts").find(x=>x.slice(11)===slug+".md"),s=fs.readFileSync(BLOG+"posts/"+f,"utf8"),o=[];const re=/```figure\r?\n([\s\S]*?)```/g;let m;while(m=re.exec(s)){try{o.push(JSON.parse(m[1]))}catch(e){}}return o};
const fig=(slug,t)=>figs(slug).find(x=>x.title.startsWith(t));
const D={};
// 1. weekly S&P 1928-1932
const w=J(KIT+"spx-weekly.json").rows.filter(x=>x[0]>="1928-01-01"&&x[0]<="1932-12-31");
D.crash={d:w.map(x=>x[0]),y:w.map(x=>x[1])};
// 2026 fall
D.fall26=J(KIT+"falls.json").falls.find(x=>x.id==="2026").pct;
// ARK, Thorp, account, SoftBank
D.ark=fig("cathie-wood","Cumulative dollars").series[0].values;
D.kelly=fig("ed-thorp","Growth per trade").series[0].values;
D.acct=fig("nvda-options-500-to-1-million","Account value").series[0].values;
D.soft=fig("masayoshi-son","SoftBank Group against").series[0].values;
// Buffett: value of $1 in Berkshire divided by value of $1 in the index
const a=fig("warren-buffett","Berkshire Hathaway against the S&P 500, 1965"),b=fig("warren-buffett","Berkshire Hathaway against the S&P 500, 1995");
let v=1,B=1,S=1;D.buffett=[1];const all=(k)=>a.series[k].values.concat(b.series[k].values);
all(0).forEach((x,i)=>{B*=1+x/100;S*=1+all(1)[i]/100;D.buffett.push(+(B/S).toPrecision(4))});
// MSFT 5 minute
const m=J(BLOG+"bars/MSFT_5m_2026-11-20_2026-11-20.json");D._m=Object.keys(m);
D.msft=(m.bars||m.rows).slice(0,30).map(x=>x.slice(0,5));
// notes
D.notes=fs.readdirSync(BLOG+"posts").filter(f=>!f.includes("figure-test")).map(f=>{const s=fs.readFileSync(BLOG+"posts/"+f,"utf8").replace(/\r/g,""),h=s.split("\n---")[0],g=(k)=>{const q=h.match(new RegExp("^"+k+": *(.*)$","m"));return q?q[1].replace(/^"|"$/g,""):""};
 const slug=f.slice(11,-3);return{s:slug,t:g("title"),n:g("short"),x:g("summary"),g:g("tags").replace(/[\[\]]/g,""),c:g("series")||g("collection"),l:g("link")}});
fs.writeFileSync(path.join(__dirname,"data.json"),JSON.stringify(D));
if(require.main===module){console.log(D._m,D.msft.length,JSON.stringify(D.msft.slice(0,8)),JSON.stringify(D.msft.slice(22,26)));
const pk=Math.max(...D.crash.y);D.crash.d.forEach((d,i)=>{if((d>"1929-08-28"&&d<"1929-12-10")||(d>"1930-04-01"&&d<"1930-04-20")||(d>"1932-05-20"&&d<"1932-07-20")||i>258)console.log(i,d,D.crash.y[i],((D.crash.y[i]/31.86-1)*100).toFixed(1))});
console.log("f26",D.fall26.slice(-12),"buf",D.buffett.map((v,i)=>1964+i+":"+v).join(" "));console.log(D.notes.map(n=>n.s+" | "+n.n+" | "+n.c+" | "+n.l).join("\n"))}
