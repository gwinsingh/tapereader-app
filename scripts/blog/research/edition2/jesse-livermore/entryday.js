// Reviewer's check of one assumption of the ladder test: on the day of the breakout, did the price come back to the first stop after the purchase?
// Daily bars cannot tell; one-minute bars can. node entryday.js <dir with d1, yh.json, gspc.json, base.json>  → entryday.json {key: 1 stopped after the purchase, 0 not}
const fs=require("fs"),zlib=require("zlib"),J=process.argv[2],M="D:/workspace/historical-data/alpaca/1m";
const list=JSON.parse(fs.readFileSync(J+"/amb.json")),out={};let have=0,opened=0;
for(const t of list){const[sym,d]=t.key.split(" "),p=`${M}/${d.slice(0,4)}/${d}/${sym}.csv.gz`;if(t.o<=t.stop)opened++;if(!fs.existsSync(p))continue;
 const B=zlib.gunzipSync(fs.readFileSync(p)).toString().split("\n").slice(1).filter(Boolean).map(l=>l.split(",").map(Number)).filter(b=>b[0]>=570&&b[0]<960);if(!B.length)continue;
 const hi=Math.max(...B.map(b=>b[2])),k=hi/t.hRaw;if(Math.abs(k-1)>0.02)continue;const i=B.findIndex(b=>b[2]>=t.eRaw);if(i<0)continue;have++;out[t.key]=B.slice(i+1).some(b=>b[3]<=t.stopRaw)?1:0}
console.log("unclear on daily bars",list.length,"| opened under the stop level already",opened,"| with minute bars",have,"| stopped after the purchase",Object.values(out).filter(x=>x).length);
fs.writeFileSync(__dirname+"/entryday.json",JSON.stringify(out));
