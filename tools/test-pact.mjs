// ittifaq çox torpaq tutandan sonra da, pulsuz da mümkündür
import {readFileSync as r} from 'node:fs';
const E=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return Engine')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
for(const [y,n] of [[1530,'Səfəvilər'],[1914,'Osmanlı imperiyası'],[2026,'Azərbaycan']]){const me=E.scenario(y).pol.findIndex(q=>q.name===n);let S=E.start(y,me);S.agg=100;S.p.forEach(t=>t.rel=-100);
 const C=E.neighbors(me).filter(o=>!E.allied(o,me));ok(C.every(o=>!E.pactInfo(o).no),'imtina: '+C.map(o=>E.pactInfo(o).no).filter(x=>x)[0]);console.log(y,'ən pis halda qiymət/kassa',C.map(o=>(E.pactInfo(o).cost/S.m.cash*100).toFixed(0)+'%').join(' '),'elçi həftə',E.pactInfo(C[0]).w);
 const f=C.at(-1),h=C.slice(0,3).filter(o=>o!==f);E.declare(me,f);S.m.cash=0;for(const o of h)ok(E.envoy(o)==='','elçi');ok(E.envoy(h[0])!=='','iki dəfə');S=E.load(JSON.parse(JSON.stringify(E.pack())));ok(Object.keys(S.env).length===h.length,'yaddaş');
 for(let i=0;i<11;i++){S.ev=null;E.tick()}const got=h.filter(o=>S.pacts.includes(o)).length;console.log('  elçi ilə pulsuz',got,'/',h.length,'kömək edən',E.aides(f).length);ok(got>=1&&!Object.keys(S.env).length,'elçi nəticəsi');ok(E.pactInfo(f).no.startsWith('Onunla'),'düşmənlə');
 const d=JSON.parse(JSON.stringify(E.pack()));delete d.env;ok(E.load(d).env,'köhnə yaddaş')}
console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
