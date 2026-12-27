// Builds data.json for the page from the kit data and the notes (read only).
const fs=require("fs"),path=require("path");
const KIT=path.join(__dirname,"../../kit/data/"),BLOG=path.join(__dirname,"../../../blog/");
const J=(p)=>JSON.parse(fs.readFileSync(p,"utf8")),r2=(v)=>+v.toFixed(2);
// The four lines below were read from figures of the first edition of the notes; those figures are gone. The numbers were checked
// against the second edition on 27 Dec 2026 (options/FACTS-2026-12-27.md), so they are kept here as they stand.
const figs=(slug)=>{const f=fs.readdirSync(BLOG+"posts").find(x=>x.slice(11)===slug+".md"),s=fs.readFileSync(BLOG+"posts/"+f,"utf8"),o=[];const re=/```figure\r?\n([\s\S]*?)```/g;let m;while(m=re.exec(s)){try{o.push(JSON.parse(m[1]))}catch(e){}}return o};
const fig=(slug,t)=>figs(slug).find(x=>x.title.startsWith(t));
const D={};
// 1. weekly S&P 1928-1932
const w=J(KIT+"spx-weekly.json").rows.filter(x=>x[0]>="1928-01-01"&&x[0]<="1932-12-31");
D.crash={d:w.map(x=>x[0]),y:w.map(x=>x[1])};
// 2026 fall
D.fall26=J(KIT+"falls.json").falls.find(x=>x.id==="2026").pct;
// ARK, Thorp, account, SoftBank
D.ark=[0.13,0.29,2.19,5.09,-7.81,-6.93,-7.79,-4.72,-4.9]; // $bn, end of July 2018 to 2026
D.kelly=Array.from({length:21},(_,i)=>r2(100*(Math.exp(.4*Math.log(1+2.5*i/50)+.6*Math.log(1-i/50))-1))); // 40% wins at 2.5 to 1, 0% to 40% at risk
D.acct=[2636,24337,30846,77655,40000,415863,647000,473514,1021075];
D.soft=[100,11.6,6.2,3.9,9.6,14.5,43.5,20.2,20.2,14,19,24.6,19.8,27.4,80.4,63,53.6,67.9,77.9,63.8,83.1,140.8,95,98.6,110,160.5,307.6,208.6]; // January 2000 = 100, then year ends
// Buffett: value of $1 in Berkshire divided by value of $1 in the index
D.buffett=fig("warren-buffett","How far ahead").values;
// MSFT 5 minute
const m=J(BLOG+"bars/MSFT_5m_2026-11-20_2026-11-20.json");D._m=Object.keys(m);
D.msft=(m.bars||m.rows).slice(0,30).map(x=>x.slice(0,5));
// notes
D.notes=fs.readdirSync(BLOG+"posts").filter(f=>!/^draft: true/m.test(fs.readFileSync(BLOG+"posts/"+f,"utf8"))).map(f=>{const s=fs.readFileSync(BLOG+"posts/"+f,"utf8").replace(/\r/g,""),h=s.split("\n---")[0],g=(k)=>{const q=h.match(new RegExp("^"+k+": *(.*)$","m"));return q?q[1].replace(/^"|"$/g,""):""};
 const slug=f.slice(11,-3);return{s:slug,t:g("title"),n:g("short"),x:g("summary"),g:g("tags").replace(/[\[\]]/g,""),c:g("series")||g("collection"),l:g("link")}});
fs.writeFileSync(path.join(__dirname,"data.json"),JSON.stringify(D));
if(require.main===module){console.log(D._m,D.msft.length,JSON.stringify(D.msft.slice(0,8)),JSON.stringify(D.msft.slice(22,26)));
const pk=Math.max(...D.crash.y);D.crash.d.forEach((d,i)=>{if((d>"1929-08-28"&&d<"1929-12-10")||(d>"1930-04-01"&&d<"1930-04-20")||(d>"1932-05-20"&&d<"1932-07-20")||i>258)console.log(i,d,D.crash.y[i],((D.crash.y[i]/31.86-1)*100).toFixed(1))});
console.log("f26",D.fall26.slice(-12),"buf",D.buffett.map((v,i)=>1964+i+":"+v).join(" "));console.log(D.notes.map(n=>n.s+" | "+n.n+" | "+n.c+" | "+n.l).join("\n"))}
