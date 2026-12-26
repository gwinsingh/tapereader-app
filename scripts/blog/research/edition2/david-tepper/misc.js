// Small numbers used in the text
const L=s=>JSON.parse(require('fs').readFileSync(__dirname+'/data/'+s+'.json'));const S=L('SPY'),G=L('GSPC'),C=L('C'),B=L('BAC');const at=(R,d)=>R.findIndex(r=>r[0]>=d),chg=(R,d)=>{const i=at(R,d);return R[i][0]+' '+((R[i][1]/R[i-1][1]-1)*100).toFixed(1)};
const ye=y=>{const r=S.filter(r=>r[0]<=y+'-12-31');return r[r.length-1][2]};console.log('SPY with dividends',[1995,1997,1998,1999,2002,2003,2008,2009,2011,2012,2013,2022,2023,2024,2025].map(y=>{const p=y===1995?S[0][2]:ye(y-1);return y+' '+((ye(y)/p-1)*100).toFixed(1)}).join(', '));
const py=y=>{const r=G.filter(r=>r[0]<=y+'-12-31');return r[r.length-1][1]};console.log('S&P price 2018',((py(2018)/py(2017)-1)*100).toFixed(1),'2022 H1..',((py(2022)/py(2021)-1)*100).toFixed(1));
for(const d of ['2008-10-13','2008-10-14','2010-09-24','2009-03-10','2009-02-20'])console.log('S&P',chg(G,d),'BAC',chg(B,d),'C',chg(C,d));
for(const d of ['2009-02-25','2009-07-29','2009-07-30','2009-07-31','2009-12-31'])console.log('Citi',d,(C[at(C,d)][1]/10).toFixed(2),'95/3.25 shares worth',(95/3.25*C[at(C,d)][1]/10).toFixed(1));
const i=at(B,'2009-02-09');const a=B.slice(i-19,i+1).reduce((s,r)=>s+r[1],0)/20;console.log('BAC 20-day avg to 9 Feb',a.toFixed(3),'less 10%',(a*.9).toFixed(3));const j=at(C,'2009-02-09');const c=C.slice(j-19,j+1).reduce((s,r)=>s+r[1],0)/200;console.log('C',(c*.9).toFixed(3));
console.log('first BAC close >6.24 after 25 Feb',B.find(r=>r[0]>'2009-02-25'&&r[1]>6.24),'sessions',B.findIndex(r=>r[0]>'2009-02-25'&&r[1]>6.24)-at(B,'2009-02-25'));
console.log('R',(5.16-2.53).toFixed(2),((5.16-2.53)/5.16*100).toFixed(0)+'%',((13.51-5.16)/2.63).toFixed(2));
for(const k of [1,1.5,2,2.5,3,3.5,4]){const x=1-.267*k,y=1+1.32*k;console.log(k+'x','2008',(x*100-100).toFixed(1),'two years',x<=0?'wiped out':((x*y-1)*100).toFixed(1))}
console.log('gains needed',(1/(1-.267)-1).toFixed(3),'2yr',.708*1.609,.75*2.488,.733*2.32, 'six',.708*1.609*.75*2.488*.733*2.32);
console.log('without each pair? 1998 at 1.0x',(-29.2/1.4).toFixed(1));
const g=(a,b)=>((G[at(G,b)][1]/G[at(G,a)][1]-1)*100).toFixed(1);console.log('S&P 31Dec17-31Dec18',g('2017-12-29','2018-12-31'),'31Dec21-31Dec22',g('2021-12-31','2022-12-30'));
