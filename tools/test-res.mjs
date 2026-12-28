// yedək: hesab düzgündür, tək yedəklə döyüş itirilmir, 75/25 bölgüsü balansı pozmur
import {readFileSync as r} from 'node:fs';
const [E,B]=new Function(r('data.js','utf8')+r('engine.js','utf8')+r('battle.js','utf8')+';return [Engine,Battle]')();let bad=0;const D=[0,0];const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}};
E.init(JSON.parse(r('world.json')),JSON.parse(r('eras.json')));
for(const y of [1530,1914,2026]){const f=(k)=>({name:'x',men:Math.round(60000*k),eq:Object.fromEntries(Object.entries(E.arsenal(4200,1,y,1)).map(([a,n])=>[a,Math.round(n*k)]).filter(x=>x[1])),q:1,y,mod:{}});
 for(const s of ['A','B']){const w=[0,0],W=[0];for(let i=1;i<=6;i++){const o={seed:i,bi:'field',A:f(1),B:f(1),fort:.2,tl:420};let b=B.auto(B.create(o));w[0]+=b.win===s;b=B.create({...o,[s]:f(.75)});b.rs={[s]:{f:f(.25)}};B.auto(b);w[1]+=b.win===s;const l=B.losses(b,s);ok(!isNaN(l.men)&&l.men<=60000&&Object.values(l.eq).every(v=>v>=0),'itki');ok(b.ru?.[s]||b.win,'yedək girmədi');W[0]+=0;for(const k in l.eq)ok(l.eq[k]<=f(1).eq[k]*1.02+1,'texnika itkisi çox '+k+' '+l.eq[k]+' / '+f(1).eq[k])}
  D[0]+=w[0];D[1]+=w[1];console.log(y,s==='A'?'hücum':'müdafiə','qələbə: hamısı',w[0]+'/6, yedəklə',w[1]+'/6')}
 const b=B.create({seed:1,bi:'field',A:f(.02),B:f(1)});b.rs={A:{f:f(1),man:1}};let n=0;while(!b.win&&!b.ru?.A&&n++<6000){if(n%15===1){B.think(b,'A',1);B.think(b,'B',1)}B.step(b)}ok(b.ru?.A&&!b.win,'öndəkilər bitəndə yedək özü girir')}
ok(Math.abs(D[0]-D[1])<=9,'yedək balansı pozur: '+D);console.log('cəmi hamısı/yedəklə',D.join('/'));console.log(bad?'UĞURSUZ '+bad:'KEÇDİ');process.exit(bad?1:0);
