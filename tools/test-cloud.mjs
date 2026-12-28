// saxta bulud: iki cihaz bir-birinin kampaniyasını itirməməlidir, keş cavabı heç nə yazmamalıdır
import {readFileSync as r} from 'node:fs';
const src=r('ui.js','utf8'),a=src.indexOf('let ct = 0, cbusy'),b=src.indexOf('function save(cloud)'),c=src.indexOf('async function cloudLoad'),d=src.indexOf('function open(id)');
let doc=null,cache=false,writes=0;const netsrc=r('net.js','utf8');
const dev=async slots=>{const window={claude:{use:async n=>n==='db'?{doc:()=>({get:async()=>({exists:!!doc,metadata:{fromCache:cache},data:()=>doc}),set:async v=>{writes++;doc=v}})}:n==='user'?{id:async()=>'u1'}:null}};
 const Net=new Function('window','location','addEventListener',netsrc+';return Net')(window,{hostname:'x'},()=>{});await Net.init();await new Promise(r=>setTimeout(r,20));
 return new Function('Net','slots','S','render','toast','setTimeout','let store={slots,cur:null,xp:0,wins:0,del:{},nick:""};const persist=c=>{if(c&&Net.cloud())return cloudSave()};'+src.slice(a,b)+src.slice(c,d)+';return {store,cloudLoad,cloudSave:()=>{ct=0;return cloudSave()}}')(Net,slots,null,()=>{},()=>{},()=>{})};
const w=()=>new Promise(r=>setTimeout(r,30)),s=(id,at)=>({v:2,id,at});
doc={j:JSON.stringify({slots:[s('köhnə',1)],del:{}})};cache=true;const x=await dev([]);await x.cloudLoad();await x.cloudSave();console.log('keş: yazı',writes,'(0 olmalı)');
cache=false;await x.cloudLoad();await w();const A=await dev([s('A',5)]),B=await dev([s('B',6)]);await A.cloudLoad();await w();await B.cloudLoad();await w();await A.cloudSave();await w();
console.log('birləşmə',JSON.parse(doc.j).slots.map(q=>q.id).sort().join(','),'(A,B,köhnə olmalı)');
A.store.slots=A.store.slots.filter(q=>q.id!=='B');A.store.del.B=1;await A.cloudSave();await w();await B.cloudSave();await w();console.log('silmə',JSON.parse(doc.j).slots.map(q=>q.id).sort().join(','),'(A,köhnə olmalı)');
