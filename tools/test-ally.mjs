// qonşuların hücumu, müttəfiq köməyi və düzgün texnikanın təsiri
import {readFileSync as r} from 'node:fs';
const [E,B]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle]')();E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));
const part=process.argv[2];
if(part==='ev')for(const [y,n] of [[1530,'Səfəvilər'],[2026,'Azərbaycan'],[1914,'Osmanlı imperiyası']]){const sc=E.scenario(y),me=sc.pol.findIndex(q=>q.name===n);if(me<0){console.log('yoxdur',n);continue}E.start(y,me);const S=E.S;let ev=0,wars=0,first=0,seen=new Set,joint=0;
 for(let i=0;i<300&&!S.over;i++){E.tick();for(const w of E.myWars()){if(!seen.has(w)){seen.add(w);wars++;first||=S.week}}if(S.ev){ev++;const v=S.ev,G=E.force(v.e,v.f),D=E.defPool(v.p);E.settle({p:v.p,foe:v.e,att:0,win:1,lossMe:{men:D.men*.03,eq:{}},lossFoe:{men:G.men*.4,eq:{}}})}for(const w of E.myWars())if(w.w>30)E.peace(w.a===S.me?w.d:w.a)}
 joint=S.news.filter(x=>/birgə/.test(x[1])).length;console.log(y,n,'300 həftə: müharibə',wars,'hücum',ev,'ilk həftə',first,'müttəfiq tutdu',joint,'NaN',isNaN(E.power(me)))}
else{const y=+part,win=(A,b)=>{let w=0;for(let s=1;s<=8;s++)w+=B.auto(B.create({seed:s*37,bi:['field','mount'][s%2],A,B:b,fort:.06})).win==='A';return w+'/8'};
 const f=(k,eq)=>({name:'x',men:3e4*k,eq:eq||E.arsenal(3e4*k*.07,1,y,1),q:1,y,mod:{}});const foe=f(1),me=f(.85);console.log(y,'tək ×.85',win(me,foe),' müttəfiqlə',win(E.join(me,[f(.3)]),foe));
 const T=E.types(y).filter(k=>!['sea'].includes(({}).x)),price=k=>E.arsenal(1e6,1,y,1)[k];
 if(y>1960){const arm=f(1,{tk3:200,ifv:300});const add=(k,p)=>{const e={...f(.8).eq};e[k]=(e[k]||0)+Math.round(700/p);return f(.8,e)};console.log('  zirehli düşmən: əlavəsiz',win(f(.8),arm),' tank əleyhinə',win(add('atg',2),arm),' eyni pula pulemyot',win(add('mg',1),arm));const air=f(1,{jet:20,uav:120,hel:20});console.log('  hava düşməni: əlavəsiz',win(f(.8),air),' HHM',win(add('sam',60),air),' eyni pula haubitsa',win(add('how',5),air))}}
