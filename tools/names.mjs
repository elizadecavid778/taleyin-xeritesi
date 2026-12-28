import {readFileSync as r} from 'node:fs';
const w=JSON.parse(r('world.json'));for(const c of ['IRN','TUR','GEO','ARM','RUS','UZB','IND','ITA','GRC','EGY','IRQ'])console.log(c,w.prov.filter(p=>p[1]===c).map(p=>p[0]).join(', '));
const E=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return Engine')();E.init(w,JSON.parse(r('eras.json')));
for(const y of [-323,1400,1530,1650,1783,1914,1938,1994]){const s=E.scenario(y);console.log(y,s.pol.map((q,i)=>[q.name+'→'+w.prov[q.cap][0],E.scPower(s,i)]).sort((a,b)=>b[1]-a[1]).slice(0,12).map(x=>x[0]).join('; '))}
