// sadə düymələr yetərlidirmi: tək əmrlə oynayan insan kompüterə qarşı
import {readFileSync as r} from 'node:fs';
const [E,B]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle]')();
const f=(k,y=2026)=>({name:'x',men:6e4*k,eq:E.arsenal(6e4*k*.07,1,y,1),q:1,y,mod:{}});
const run=(side,st,k,tr,y)=>{let w=0;for(let s=1;s<=6;s++){const b=B.create({seed:s,bi:['field','mount','snow'][s%3],A:f(side==='A'?k:1,y),B:f(side==='B'?k:1,y),fort:side==='B'?+process.argv[4]:.06});if(tr){b.tr=[];for(const u of b.u.filter(u=>u.side==='B'&&u.k==='inf').slice(0,tr))b.tr.push({x:u.x,y:u.y,s:'B'})}if(st)B.cmd(b,new Set(b.u.filter(u=>u.side===side).map(u=>u.id)),{st});let n=0;while(!b.win&&n++<6000){if(n%15===1)B.think(b,side==='A'?'B':'A',side==='B');B.step(b)}w+=b.win===side}return w+'/6'};
const y=+process.argv[2]||2026,part=process.argv[3];if(part!=='def')for(const st of['att','fl'])console.log(y,'hücum',st,[.8,1,1.2,1.5].map(k=>'×'+k+' '+run('A',st,k,0,y)).join('  '));
if(part!=='att')for(const tr of(process.argv[5]?[+process.argv[5]]:[0,3,6]))console.log(y,'müdafiə səngər',tr,[.5,.7,.85,1,1.2].map(k=>'×'+k+' '+run('B','def',k,tr,y)).join('  '));
