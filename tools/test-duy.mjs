// rəqib hücum yerini duyub ora qoşun yığır: yığandan əvvəl udulan yer sonra udulmur, başqa yerlər zəifləyir
import {readFileSync as r} from 'node:fs';
const [E,B]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle]')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
const st=(y,n)=>E.start(y,E.scenario(y).pol.findIndex(q=>q.name===n));
const win=(S,p)=>{const A=E.attPool(p),me=E.myForce(A.men,A.eq),G=E.garrisonOf(p);let w=0;for(let s=0;s<6;s++)w+=B.auto(B.create({seed:101+s*37,bi:E.biome(p),A:me,B:G,fort:.06})).win==='A';return w};
let was=0,now=0,oth=0,n=0,cap=0;
for(const [y,me,foe] of [[1530,'Səfəvilər','Osmanlı imperiyası'],[1914,'Osmanlı imperiyası','Rusiya imperiyası'],[2026,'Türkiyə','Yunanıstan'],[2026,'Azərbaycan','İran'],[2026,'İran','Pakistan'],[2026,'Azərbaycan','Ermənistan']]){
 const S=st(y,me),o=E.SC.pol.findIndex(q=>q.name===foe);if(o<0){console.log('yoxdur',foe);continue}S.pacts=[];S.brk={};if(E.treaty(o,S.me)){S.p[o].rel=0}E.declare(S.me,o);S.wars=S.wars.filter(w=>w.d===o);const L=E.provs(o).filter(p=>!E.canAttack(p));if(!L.length){console.log('çatmır',foe);continue}
 const S0=E.fstr((a=>E.myForce(a.men,a.eq))(E.attPool(L[0]))),R=L.map(p=>[p,E.fstr(E.garrisonOf(p))]).sort((a,b)=>a[1]-b[1]),p=R[0][0],q=R[1]?.[0];const a=win(S,p),sum0=E.provs(o).reduce((s,x)=>s+E.garrisonOf(x).men,0);
 E.look(p);for(let i=0;i<4;i++){S.week++;E.foresight()}const m=E.massed(p),b=win(S,p),c=q===undefined?-1:win(S,q),sum1=E.provs(o).reduce((s,x)=>s+E.garrisonOf(x).men,0),k=E.fstr(E.garrisonOf(p))/S0;
 console.log(y,me,'→',foe,E.P(p)[0],'əvvəl',a+'/6','sonra',b+'/6','nisbət',k.toFixed(2),'| başqa yer',c+'/6','| vilayət',L.length,'güc nisbəti',(E.power(S.me)/E.power(o)).toFixed(2),'cəm ×'+(sum1/sum0).toFixed(2));
 ok(m&&m.g>=.99&&m.w===0,'yığmadı');ok(S.news.some(x=>/hücum yerinizi duydu/.test(x[1])),'xəbər yox');ok(q===undefined||E.fstr(E.garrisonOf(q))<R[1][1],'başqa yer zəifləmir');n++;was+=a;now+=b;if(k>1.3)ok(b<=1,'yığılandan sonra udulur');else cap++;
 const d=JSON.parse(JSON.stringify(E.pack()));for(const k of ['fc','lk','lkn','city'])delete d[k];const Z=E.load(d);for(let i=0;i<6;i++){Z.ev=null;E.tick()}
 if(q!==undefined){const U=E.load(JSON.parse(JSON.stringify(E.pack())));if(E.warWith(o,U.me)&&U.own[p]===o){U.fc={};E.capture(U.me,p);ok(!U.fc[o]||U.fc[o].p!==p,'tutulan yer')}}}
console.log('udma əvvəl',was+'/'+n*6,'sonra',now+'/'+n*6,'ordusu çatmayan zəif ölkə',cap);ok(now<was*.5,'fərq azdır');
console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
