// gücü çatmayan düşmənlər qüvvəni birləşdirib birgə hücum edir
import {readFileSync as r} from 'node:fs';
const E=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return Engine')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
for(const [y,n] of [[1530,'Osmanlı imperiyası'],[1914,'Osmanlı imperiyası'],[2026,'Türkiyə']]){const me=E.scenario(y).pol.findIndex(q=>q.name===n);let g=0,J=0,solo=0,ev=0,mx=0,mp=0,lone=0;
 for(let z=0;z<4;z++){const S=E.start(y,me),C=E.neighbors(me).filter(o=>!E.SC.pol[o].tribe&&!E.vas(o)&&!E.allied(o,me)).sort((a,b)=>E.power(a)-E.power(b));if(!C.length)continue;const W=C.filter(o=>E.power(o)<E.power(me)),e=W.length?W[W.length-1]:C[0];E.declare(e,me);if(C[0]!==e)E.declare(C[0],me);
  for(let i=0;i<60;i++){S.dm=S.of=null;S.m.cash=Math.max(S.m.cash,1);const own=E.provs(me).length;if(S.gn){g++;J=Math.max(J,S.gn.h.length);if(!S.gn.h.length)solo++;ok(S.gn.h.every(j=>E.warWith(j,me)),'qoşulan müharibədə deyil');S.gn=null}
   if(S.ev){const v=S.ev,G=E.evForce(v);ev++;ok(G.men>0&&isFinite(G.q)&&Object.values(G.eq).every(isFinite),'qüvvə');if(v.h?.length){mx++;const s=E.force(v.e,v.f);ok(G.men>=s.men&&/müttəfiqləri/.test(G.name),'birgə ordu böyük deyil');const b=v.h.map(j=>S.p[j].men),b0=S.p[v.e].men;E.settle({p:v.p,foe:v.e,att:0,win:true,lossMe:{men:0,eq:{}},lossFoe:{men:G.men*.5,eq:{}}});ok(v.h.every((j,k)=>S.p[j].men<b[k]||S.p[j].men===50||b[k]<50)&&S.p[v.e].men<=b0,'itki bölünmür')}else E.settle({p:v.p,foe:v.e,att:0,win:true,lossMe:{men:0,eq:{}},lossFoe:{men:G.men*.1,eq:{}}});ok(S.ev===null,'hücum bitmədi');S.m.men=Math.max(S.m.men,E.SC.pol[me].mil)}
   E.tick()}const d=JSON.parse(JSON.stringify(E.pack()));E.load(d);E.tick()}
 console.log(y,n,'birləşmə',g,'(ən çox',J,'qoşulan, tək',solo+')','hücum',ev,'birgə',mx);ok(g>0,'heç vaxt birləşmir');ok(ev<160,'həddən çox hücum')}
console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
