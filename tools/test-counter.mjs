// eyni pula hansı silah zirehli düşmənə qarşı daha yaxşıdır; dh əmsalı arqumentlə yoxlanır
import {readFileSync as r} from 'node:fs';
const [E,B,T]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle,TYPES]')();if(process.argv[2])T.atg.dh=+process.argv[2];if(process.argv[3])T.atg.r=+process.argv[3];
const f=(k,eq)=>({name:'x',men:3e4*k,eq:eq||E.arsenal(3e4*k*.07,1,2026,1),q:1,y:2026,mod:{}}),arm=f(1,{tk3:200,ifv:300}),win=(A,b,sd)=>{let w=0;for(let s=1;s<=8;s++)w+=B.auto(B.create({seed:s*37,bi:['field','mount'][s%2],A:sd?b:A,B:sd?A:b,fort:sd?.42:.06})).win===(sd?'B':'A');return w};
for(const [k,p] of [['atg',2],['mg',1],['uav',5]]){const o=[];for(const v of [900,1400]){const e={...f(.8).eq};e[k]=(e[k]||0)+v/p;o.push('hücum +'+v+'mln '+win(f(.8,e),arm)+'/8','müdafiə (.6) '+win(f(.6,{...f(.6).eq,[k]:(f(.6).eq[k]||0)+v/p*.5}),arm,1)+'/8')}console.log(process.argv.slice(2).join(' ')||'indiki',k,o.join('  '))}
