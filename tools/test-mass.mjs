// eyni pula tək növ silah yığmaq nə qədər sərfəlidir (qüvvələr tam bərabərləşdirilir). arqumentlər: il, topun dözümü, topun yaxın döyüş zərəri
import {readFileSync as r} from 'node:fs';
const [E,B,T]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle,TYPES]')();
const y=+process.argv[2],M=+process.argv[3]||1;for(const k of['cat','can','how','mlr']){T[k].ds*=M;T[k].dh*=M}
const base=E.arsenal(6e4*.07,1,y,1);delete base.gal;delete base.sai;delete base.des;delete base.iro;delete base.lst;const val=o=>Object.entries(o).reduce((s,[k,n])=>s+n*T[k].price,0),V=val(base);
const f=(k,eq)=>({name:'x',men:6e4*k,eq:Object.fromEntries(Object.entries(eq).map(([a,n])=>[a,n*k])),q:1,y,mod:{}}),out=[];
for(const k of (y<1800?['can','cav','arc']:y<1950?['how','mg','aca']:['mlr','how','tk3','uav'])){const o=[];for(const c of [.85,1]){const eq={};for(const a in base)eq[a]=base[a]*.4;eq[k]=(eq[k]||0)+V*.6/T[k].price;let w=0;for(let s=1;s<=6;s++)w+=B.auto(B.create({seed:s,bi:['field','mount','snow'][s%3],A:f(c,eq),B:f(1,base),duel:1})).win==='A';o.push('×'+c+' '+w+'/6')}out.push(T[k].name+' '+o.join(' '))}
console.log(y,'zərbə×'+M,out.join(' | '));
