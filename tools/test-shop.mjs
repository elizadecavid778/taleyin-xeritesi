// raketlər və yeni/köhnə silahlar: öz zavodunda istehsal, xaricdən alış, köhnə silahın gücü, döyüşdə işləməsi
import {readFileSync as r} from 'node:fs';
const [E,B,T,age]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle,TYPES,age]')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
for(const [y,n] of [[-323,/./],[1220,/Monqol/],[1530,/Səfəvilər/],[1914,/Osmanlı/],[2026,/Azərbaycan/]]){const me=E.scenario(y).pol.findIndex(q=>n.test(q.name)&&!q.tribe&&q.pr.length>5),S=E.start(y,me);S.m.cash=1e9;const ks=E.known(y);
 for(const k of ks){const e=E.order(k,2);ok(!e,y+' istehsal '+k+' '+e)}for(const k of Object.keys(T).filter(k=>T[k].price&&!ks.includes(k)))ok(E.order(k,1),y+' gələcək silah '+k);
 const M=E.market(),sold=Object.keys(M).filter(k=>M[k].length);for(const k of sold){const x=M[k].at(-1),c=S.m.cash,e=E.importEq(k,1,x.o);ok(!e&&S.m.cash<c,y+' xaric '+k+' '+e)}
 for(let i=0;i<70;i++){S.ev=S.dm=S.of=null;S.calm=true;S.wars=[];E.tick()}for(const k of ks)ok(S.m.inv[k]?.n>=2,y+' gəlmədi '+k);ok(isFinite(E.power(me))&&isFinite(E.navy()),'güc');console.log(y,'istehsal',ks.length,'xaricdə satılan',sold.length)}
{const M=E.market();console.log('2026 satıcılar:',['bal','crm','hyp','stl','kam'].map(k=>T[k].name+': '+M[k].map(x=>E.nm(x.o)).join(', ')).join(' | '));ok(M.bal.length>2&&M.hyp.length<=2,'raket satıcıları')}
const f=(eq,k=1)=>({name:'x',men:3e4*k,eq,q:1,y:2026,mod:{}}),base=()=>E.arsenal(2100,1,2026,1),v=420,L=[];
for(const k of ['bal','crm','hyp','spg','mor','mpd','stl','kam','mlr','tk3','cav','cat']){let w=0;for(let s=1;s<=10;s++){const e=base();e[k]=(e[k]||0)+v/T[k].price/(age(k,2026));const b=B.auto(B.create({seed:s*31,bi:['field','mount'][s%2],A:f(e),B:f(base()),duel:1}));ok(b.win,'bitmədi '+k);w+=b.win==='A'}L.push(k+' '+w+'/10')}
console.log('eyni pula hansı silah kömək edir:',L.join('  '));console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
