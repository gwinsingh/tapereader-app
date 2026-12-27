const fs=require("fs"),f="../../../posts/2026-11-29-chamath-palihapitiya.md";let t=fs.readFileSync(f,"utf8").replace(/\r/g,"");
function R(a,b){const n=t.split(a).length-1;if(n!==1)throw new Error(n+"x: "+a.slice(0,60));t=t.replace(a,()=>b)}
function P(start,b){const i=t.indexOf("\n"+start);if(i<0||t.indexOf("\n"+start,i+1)>=0)throw new Error("P "+start);const j=t.indexOf("\n",i+1);t=t.slice(0,i+1)+b+t.slice(j)}
R(" He was once called the SPAC King.","");
R("| The share rises | Sold his Virgin Galactic shares in two blocks |\n> | The share falls | No rule for selling was found. Akili was held to a loss of 96% |","| After the merger | No rule for selling was found. Virgin Galactic was sold high, Akili held to a loss of 96% |");
R("His letter of April 2026 tells of another loss, a write-down of $400 million in 2024. It stung but did not last, he says: he had seen it coming and had worked out his mistake.\n\n","");
R("names a markdown of $400 million in 2024 on one company, without its name.","names a markdown of $400 million in 2024 on one company, without its name. It stung but did not last, he writes, because he had seen it coming and had worked out what he could have done differently.");
R("Its 3.6 times is cash already paid out, by the firm's own figures.","Its 3.6 times is money already paid out, by the firm's own figures.");
R("Buying at the first close after the merger lost money in all six by Christmas 2026: $1,000","Bought at the first close after the merger and held to Christmas 2026, all six lost money: $1,000");
R("most of it to come from insurers,","most of it paid or to be paid by insurers,");
fs.writeFileSync(f,t);
