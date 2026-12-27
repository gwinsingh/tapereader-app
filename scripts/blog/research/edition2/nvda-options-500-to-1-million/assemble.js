// post.tpl.md + the minute charts of the first edition → the post. Run after 7-pack.js.
const fs=require("fs"),path=require("path"),T=fs.readFileSync(__dirname+"/first-edition.md","utf8"),figs=[...T.matchAll(/```figure\n([\s\S]*?)\n```/g)].map(m=>JSON.parse(m[1]));
const by=(t)=>{const f=figs.find(x=>x.title.startsWith(t));if(!f)throw new Error("no figure "+t);return JSON.parse(JSON.stringify(f))};
const das=(f)=>{f.look="das";f.panels.forEach((p,i)=>p.lines.forEach(l=>l.c=i?2:1));return f};
const V={TAPE_FRI:das(by("Friday's trend day")),TAPE_WED:das(by("The last bet: 5,000 puts")),TAPE_TUE:das(by("Tuesday morning, minute")),EXPLORER:by("Drive the last bet")};
V.TAPE_FRI.title="Friday's fall, the weekend, and the $145 call";V.TAPE_FRI.sub="Five-minute bars with VWAP on top, the call underneath, on the same clock. On Friday the call cost about $1 and hardly shows at this scale.";
V.TAPE_TUE.title="Tuesday 24 November, minute by minute";
V.TAPE_TUE.sub="The $145 put and the share, 9:30 to noon.";
let t=fs.readFileSync(__dirname+"/post.tpl.md","utf8");t=t.replace(/^\{\{(\w+)\}\}$/gm,(a,k)=>{if(!V[k])throw new Error(k);return (k==="TAPE_FRI"?"":"> ")+JSON.stringify(V[k])});
fs.writeFileSync(path.join(__dirname,"../../../posts/2026-11-27-nvda-options-500-to-1-million.md"),t);console.log("written",t.length);
