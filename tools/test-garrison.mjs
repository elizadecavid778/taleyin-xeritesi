// əsgər sayları vilayət və ölkə üzrə fərqli, cəmi ordudan çox olmamalıdır
import {readFileSync as r} from 'node:fs';
const [E]=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return [Engine]')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0;
for(const [y,n,f] of [[1530,'Səfəvilər','Osmanlı imperiyası'],[2026,'Azərbaycan','İran'],[1914,'Osmanlı imperiyası','Rusiya imperiyası']]){const sc=E.scenario(y),me=sc.pol.findIndex(q=>q.name===n);let o=sc.pol.findIndex(q=>q.name===f);if(o<0)o=sc.pol.findIndex(q=>q.iso==='RUS');E.start(y,me);
const c={};sc.pol.forEach(q=>c[Math.round(q.mil)]=(c[Math.round(q.mil)]||0)+1);const L=E.provs(o),G=L.map(p=>[E.P(p)[0],E.garrisonOf(p)]).sort((a,b)=>a[1].men-b[1].men),men=E.army(o).men,h=G.reduce((s,g)=>s+g[1].here,0)/men,u=new Set(G.map(g=>g[1].men)).size;if(u<L.length*.9||h>.75||G.some(g=>isNaN(g[1].men)))bad++;
console.log(y,sc.pol[o].name,'vilayət',L.length,'fərqli say',u,'yerdə duran/ordu',h.toFixed(2),'az',G[0][0],G[0][1].men,'orta',G[L.length>>1][1].men,'çox',G.at(-1)[0],G.at(-1)[1].men,'| ən çox təkrar olan ölkə sayı',Math.max(...Object.values(c)));
E.declare(me,o);let k=0;const t0=performance.now();for(let i=0;i<30;i++)for(const p of E.provs(o))E.garrisonOf(p);console.log('  sürət ms',(performance.now()-t0)/30|0)}
console.log(bad?'UĞURSUZ':'KEÇDİ');
