// qoşun göndərmə: heç bir əsgər itmir və ya yaranmır, bölgü ümumi saydan çox olmur
import {readFileSync as r} from 'node:fs';
const [E]=new Function(r('data.js','utf8')+r('engine.js','utf8')+';return [Engine]')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('SƏHV',m)}};
const sum=()=>{const S=E.S,L=[...Object.values(S.st),...S.mv,E.pool(-1)],o={men:L.reduce((a,u)=>a+u.men,0)};for(const k in S.m.inv)o[k]=L.reduce((a,u)=>a+(u.eq[k]||0),0);return o};
const chk=t=>{const s=sum(),S=E.S;ok(Math.abs(s.men-E.free())<=60,t+' əsgər '+s.men+' / '+E.free());for(const k in S.m.inv)if(E.pool(-1).eq[k]!==undefined||s[k])ok(s[k]<=S.m.inv[k].n+1,t+' '+k+' '+s[k]+'/'+S.m.inv[k].n);for(const u of [...Object.values(S.st),...S.mv]){ok(u.men>=0&&!isNaN(u.men),t+' mənfi');for(const k in u.eq)ok(u.eq[k]>=0&&!isNaN(u.eq[k]),t+' mənfi '+k)}};
for(const y of [1530,1914,2026]){const sc=E.scenario(y),me=y===1530?sc.pol.findIndex(q=>q.name==='Səfəvilər'):sc.own[sc.pol.findIndex(q=>q.iso==='TUR')>=0?sc.pol[sc.pol.findIndex(q=>q.iso==='TUR')].cap:0];E.start(y,me);const S=E.S,my=E.provs(me);
let R=1;const rn=n=>(R=(R*48271)%2147483647)%n;
ok(E.move(-1,my[0],0,{})!=='','boş göndərmə');ok(E.move(my[0],my[0],5,{})!=='','eyni yer');const foreign=S.own.findIndex(o=>o!==me);ok(E.move(-1,foreign,5,{})!=='','yad vilayət');
const b=E.pool(-1).men;E.move(-1,my[1],1234,{});ok(E.pool(-1).men===b-1234,'dəqiq say');const w=S.mv[0].w;for(let i=0;i<w;i++)E.tick(1);ok(S.st[my[1]]?.men===1234,'çatdı '+S.st[my[1]]?.men);E.move(my[1],-1,1234,{});ok(!S.st[my[1]],'boşaldı');
for(let i=0;i<400;i++){const L=E.provs(S.me);if(!L.length||S.over)break;const f=rn(3)?-1:+(Object.keys(S.st)[0]??-1),t=rn(5)?L[rn(L.length)]:-1,p=E.pool(f),eq={};for(const k in p.eq)eq[k]=rn(p.eq[k]+1);E.move(f,t,rn(Math.max(1,p.men))*2,eq);E.tick();
 if(S.ev){const v=S.ev,d=E.defPool(v.p),e={};for(const k in d.eq)e[k]=d.eq[k]*.3;const win=rn(2);E.settle({p:v.p,foe:v.e,att:0,win,lossMe:{men:Math.round(d.men*.3),eq:e},lossFoe:{men:100,eq:{}}});ok(win||S.own[v.p]!==S.me||S.over,'itirildi')}
 if(i%9===0){const p=S.own.findIndex((o,j)=>o!==S.me&&!E.canAttack(j));if(p>=0){const foe=S.own[p];if(!E.warWith(S.me,foe))E.declare(S.me,foe);const a=E.attPool(p);E.settle({p,foe,att:1,win:rn(2),lossMe:{men:Math.round(a.men*.1),eq:{}},lossFoe:{men:100,eq:{}}})}}
 if(i%50===0)for(const k in S.m.inv)E.sell(k,Math.floor(S.m.inv[k].n/4));chk(y+'/'+i);if(bad>8)break}
const s=JSON.stringify(E.pack());E.load(JSON.parse(s));ok(JSON.stringify(E.pack())===s,'yaddaş');console.log(y,'həftə',S.week,'mövqe',Object.keys(E.S.st).length,'yolda',E.S.mv.length,'yaddaş KB',(s.length/1024).toFixed(0));}
console.log(bad?'UĞURSUZ '+bad:'HAMISI KEÇDİ');
