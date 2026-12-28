// başqa ölkələr öz aralarında vuruşur, ittifaq qurur, bəziləri sizə ittifaq təklif edir; dünya dağılmır
import {readFileSync as r} from 'node:fs';
const E=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return Engine')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0,JJ=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
const A=process.argv.slice(2),R=[[1530,'Səfəvilər'],[1914,'Osmanlı imperiyası'],[2026,'Azərbaycan']].filter(x=>!A.length||A.includes(String(x[0])));
for(const [y,n] of R){const me=E.scenario(y).pol.findIndex(q=>q.name===n);let W=0,J=0,P=0,O=0,Op=0,br=0,al=0,pr=0,ca=0;const N=4;
 for(let z=0;z<N;z++){const S=E.start(y,me);E.log=t=>{if(/müharibə başladı/.test(t)&&!t.includes(E.nm(me)))W++;if(/müharibəyə qoşuldu/.test(t))J++;if(/ittifaq bağladı/.test(t))P++;if(/ittifaqı pozdu/.test(t))br++;if(/sizə ittifaq təklif edir|ittifaq istəyir/.test(t))O++};const a0=S.p.filter(t=>t.alive).length,own=S.own.slice();
  for(let i=0;i<104;i++){S.ev=S.dm=null;S.wars=S.wars.filter(w=>w.a!==me&&w.d!==me);S.m.cash=Math.max(S.m.cash,1);if(S.of&&S.of.k==='pact'){const o=S.of.o,c=S.m.cash,g=S.of.g||0;if(E.ofYes()===''){Op++;ok(E.allied(o,me),'qəbul işləmədi');ok(Math.abs(S.m.cash-c-g)<1e-6*Math.max(1,c),'hədiyyə')}}ok(S.wars.every(w=>w.a!==w.d&&S.p[w.a].alive&&S.p[w.d].alive),'ölü ölkə müharibədə');E.tick()}
  al+=S.p.filter(t=>t.alive).length/a0;ca+=S.own.filter((o,i)=>o!==own[i]).length;ok(S.wars.every(w=>!E.allied(w.a,w.d)),'müttəfiqlər vuruşur')}
 console.log(y,'2 ildə: müharibə',W/N,'qoşulan',J/N,'ittifaq',P/N,'pozulan',br/N,'mənə təklif',O/N,'qəbul',Op/N,'sağ ölkə',(al/N*100).toFixed(0)+'%','əl dəyişən yer',ca/N);if(process.env.MIN!=='0'){ok(W/N>=6,'az müharibə');ok(P/N>=4,'az ittifaq');ok(O/N>=3&&O/N<=16,'təklif sayı');ok(al/N>.8,'dünya dağılır');JJ+=J}}
if(R.length===3&&process.env.MIN!=='0')ok(JJ>0,'müttəfiqinə qoşulan yoxdur');console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
