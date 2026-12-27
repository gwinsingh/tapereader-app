const fs=require("fs"),f="../../../posts/2026-11-29-chamath-palihapitiya.md";let t=fs.readFileSync(f,"utf8").replace(/\r/g,"");
function R(a,b){const n=t.split(a).length-1;if(n!==1)throw new Error(n+"x: "+a.slice(0,60));t=t.replace(a,()=>b)}
function P(start,b){const i=t.indexOf("\n"+start);if(i<0||t.indexOf("\n"+start,i+1)>=0)throw new Error("P "+start);const j=t.indexOf("\n",i+1);t=t.slice(0,i+1)+b+t.slice(j)}
R(`Earlier, at Facebook from 2007 to 2011, he led the growth team while users went from about 50 million to [about 700 million](https://fortune.com/2015/05/18/is-socialcapitals-chamath-palihapitiya-the-future-of-venture-capital/). The team's part in that cannot be measured from outside.

`,"");
R("> **2018.** By the middle","> **At Facebook,** while he led the growth team, users went from about 50 million to [about 700 million](https://fortune.com/2015/05/18/is-socialcapitals-chamath-palihapitiya-the-future-of-venture-capital/). The team's part in that cannot be measured from outside.\n>\n> **2018.** By the middle");
P("Scaled down,","One good sale proves no rule, and he did worse elsewhere. [His other sales](#what-did-he-sell-and-where-does-the-trail-stop)");
R("> **SoFi.** A sale by several","> **Virgin Galactic, scaled down.** A buyer of 100 shares at $10 sells 38 at $25.74 and gets $978 back. The other 62 go at $34.32 for $2,128. Kept until Christmas 2026, those 62 would be worth less than $4.\n>\n> **SoFi.** A sale by several");
R(" A trader can work the same way: one odd sentence in a call, followed to its source.","");
R(" Its 3.6 times is cash paid out, which no later fall in prices can take back, though the figure is the firm's own."," Its 3.6 times is cash already paid out, by the firm's own figures.");
P("His letter of April 2026","His letter of April 2026 tells of another loss, a write-down of $400 million in 2024. It stung but did not last, he says: he had seen it coming and had worked out his mistake.");
R("The words rest on that one report, and it does not say which deals he meant by all.","The words rest on that report, which does not say what he meant by all.");
R(" Both sales were on file within days, for anyone who looked."," Both sales were on file within days.");
R("> For the next five shells that announce a merger, divide what the sponsor's side paid by all its shares, the free ones included. Beside that price write the share price and the last day to hand shares in. Compare after six months.","> For the next five shells that announce a merger, divide what the sponsor's side paid by all its shares, free ones included. Note the share price and the last day to hand shares in. Compare after six months.");
R(" has a large public voice too, and is paid through funds that wait about ten years."," is paid through funds that wait about ten years.");
R(" was an early backer of this firm, and sold on a plan set in advance."," sold on a plan set in advance.");
R("The kindest count, his first six listings, gives $780. ","The kindest count gives $780. ");
R("Other SPACs of those years did about as badly in their first year, so six deals cannot show that his were worse.","Other SPACs of those years did about as badly in their first year.");
R(" His yearly market calls are no safer to follow. **No clear"," **No clear");
R("Three of the nine that can be scored came right","Of his nine yearly market calls that can be scored, three came right");
R(" At Christmas 2026 the price was $3.96. The buyer's $1,000 was $396, and the sponsor's side, had it sold nothing, was 4% ahead."," At Christmas 2026, at $3.96, the buyer's $1,000 was $396. The sponsor's side, had it sold nothing, was 4% ahead.");
R(" At the end of 2025 Nvidia licensed the technology for $20 billion, says [his letter]"," Late in 2025 Nvidia licensed the technology for $20 billion, says [his letter]");
R("\n>\n> From the prospectuses of [2020]","\n>\n> From the prospectuses of [2020]");
fs.writeFileSync(f,t);
