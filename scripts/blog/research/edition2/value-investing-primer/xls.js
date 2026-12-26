// node xls.js <ie_data.xls> <out.csv> : reads the "Data" sheet of Shiller's Excel 97 file (numbers only; formulas by their stored result)
const fs=require("fs"),b=fs.readFileSync(process.argv[2]),ss=1<<b.readUInt16LE(30);
const fat=[],difat=[];for(let i=0;i<109;i++)difat.push(b.readInt32LE(76+4*i));
let dn=b.readInt32LE(68);while(dn>=0){const o=(dn+1)*ss;for(let i=0;i<ss/4-1;i++)difat.push(b.readInt32LE(o+4*i));dn=b.readInt32LE(o+ss-4)}
difat.filter(s=>s>=0).forEach(s=>{const o=(s+1)*ss;for(let i=0;i<ss/4;i++)fat.push(b.readInt32LE(o+4*i))});
const chain=s=>{const p=[];while(s>=0){p.push(b.slice((s+1)*ss,(s+2)*ss));s=fat[s]}return Buffer.concat(p)};
const dir=chain(b.readInt32LE(48));let wb;for(let o=0;o<dir.length;o+=128){const n=dir.slice(o,o+dir.readUInt16LE(o+64)-2).toString("utf16le");if(/^(Workbook|Book)$/i.test(n))wb=chain(dir.readInt32LE(o+116)).slice(0,dir.readUInt32LE(o+120))}
const rk=v=>{let x;if(v&2)x=v>>2;else{const t=Buffer.alloc(8);t.writeInt32LE(v&~3,4);x=t.readDoubleLE(0)}return v&1?x/100:x};
let off,sheets=[];for(let o=0;o+4<=wb.length;){const id=wb.readUInt16LE(o),l=wb.readUInt16LE(o+2);if(id===0x85)sheets.push([wb.readUInt32LE(o+4),wb.slice(o+12,o+12+wb[o+10]).toString("latin1")]);if(id===10)break;o+=4+l}
console.log(sheets);off=(sheets.find(s=>/^Data/i.test(s[1]))||sheets[0])[0];
const C={},put=(r,c,v)=>{(C[r]=C[r]||[])[c]=v};let depth=0;
for(let o=off;o+4<=wb.length;){const id=wb.readUInt16LE(o),l=wb.readUInt16LE(o+2),p=o+4;
 if(id===0x809)depth++;if(id===10&&--depth===0)break;
 if(depth===1){if(id===0x203)put(wb.readUInt16LE(p),wb.readUInt16LE(p+2),wb.readDoubleLE(p+6));
 if(id===0x27e)put(wb.readUInt16LE(p),wb.readUInt16LE(p+2),rk(wb.readInt32LE(p+6)));
 if(id===0xbd){const r=wb.readUInt16LE(p),c=wb.readUInt16LE(p+2),n=(l-6)/6;for(let i=0;i<n;i++)put(r,c+i,rk(wb.readInt32LE(p+4+6*i+2)))}
 if(id===6&&wb.readUInt16LE(p+12)!==0xffff)put(wb.readUInt16LE(p),wb.readUInt16LE(p+2),wb.readDoubleLE(p+6))}
 o+=4+l}
const rows=Object.keys(C).map(Number).sort((a,b)=>a-b).map(r=>C[r]).filter(r=>r[0]>1870&&r[0]<2100);
fs.writeFileSync(process.argv[3],rows.map(r=>Array.from({length:22},(_,i)=>r[i]==null||isNaN(r[i])?"":+r[i].toPrecision(9)).join(",")).join("\n"));console.log(rows.length);
