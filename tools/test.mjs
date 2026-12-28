import {readFileSync as r} from 'node:fs';
const E=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return Engine')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));
for(const y of [-323,1200,1530,1783,1914,1919,1941,1994,2026]){const s=E.scenario(y),t=s.pol.map((q,i)=>[q.name,E.scPower(s,i)]).sort((a,b)=>b[1]-a[1]);const az=s.own[E.S?0:0];console.log(y,'src',s.src,'n',s.pol.length,t.slice(0,6).map(x=>x[0]+' '+x[1].toFixed(0)).join(', '),'nan',t.filter(x=>!(x[1]>0)).length)}
const s=E.scenario(2026),id=c=>s.pol.findIndex(q=>q.iso===c),me=id('AZE');for(const c of['AZE','IRN','ARM','TUR','USA'])console.log(c,E.scPower(s,id(c)).toFixed(0),'Q',s.pol[id(c)].q.toFixed(2),'pr',s.pol[id(c)].pr.length);
E.start(2026,me);console.log(JSON.stringify(E.S.m.inv),E.budget(),E.recruitInfo({a0:18,a1:35,reg:-1,vol:0,wk:8}).pool);
const ip=E.neighbors(me).map(E.nm);console.log(ip);const tb=E.provs(id('IRN')).filter(p=>!E.canAttack(p));console.log('İran sərhəd',tb.map(p=>E.P(p)[0]),JSON.stringify(E.garrisonOf(tb[0])));
E.S.m.auto={men:300,tk3:1,uav:1};const t0=Date.now();const rep=E.offline(20*36e5);console.log(rep,Date.now()-t0,'ms');for(let i=0;i<520;i++)E.tick();console.log('10 il',Date.now()-t0,'ms cash',E.S.m.cash|0,'men',E.S.m.men|0,'güc',E.power(me)|0,E.S.over,E.S.news.slice(0,5).map(x=>x[1]),'sağ',E.S.p.filter(x=>x.alive).length+'/'+E.S.p.length,'ev',E.S.ev);
const d=JSON.stringify(E.pack());const pw=E.power(me);E.load(JSON.parse(d));console.log('save',d.length>>10,'KB',Math.abs(E.power(me)-pw)<1);
