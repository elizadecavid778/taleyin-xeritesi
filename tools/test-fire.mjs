// saxta Firebase: giriş, hesab yaddaşı, otaq, çıxış
import {readFileSync as r} from 'node:fs';
let bad=0;const ok=(c,t)=>{if(!c){bad++;console.log('SƏHV',t)}},w=(t=15)=>new Promise(r=>setTimeout(r,t));
const DB={},L=[];const get=p=>DB[p]??null,put=(p,v)=>{const had=p in DB;if(v===null)delete DB[p];else DB[p]=JSON.parse(JSON.stringify(v));const [d,k]=[p.slice(0,p.lastIndexOf('/')),p.slice(p.lastIndexOf('/')+1)];for(const l of [...L])if(l.p===d&&l.e===(v===null?'child_removed':had?'child_changed':'child_added'))l.f({key:k,val:()=>v})};let n=0;
function dev(id){let st=null,cur=null;const ref=p=>({key:p.split('/').pop(),push:()=>ref(p+'/k'+(++n)),set:async v=>put(p,v),remove:async()=>put(p,null),get:async()=>({exists:()=>get(p)!==null,val:()=>get(p)}),onDisconnect:()=>({remove(){}}),on(e,f){const l={p,e,f,id};L.push(l);if(e==='value')f({val:()=>true});if(e==='child_added')for(const k in DB)if(k.startsWith(p+'/'))f({key:k.slice(p.length+1),val:()=>DB[k]})},off(e,f){for(let i=L.length;i--;)if(L[i].p===p&&L[i].id===id&&(!f||L[i].f===f))L.splice(i,1)}});
 const auth={onAuthStateChanged(f){st=f;f(cur)},signInWithPopup:async()=>{cur={uid:id,displayName:'Ad '+id,email:'x@example.com'};await st(cur)},signOut:async()=>{cur=null;await st(null)}};
 const firebase={initializeApp(){},auth:Object.assign(()=>auth,{GoogleAuthProvider:class{setCustomParameters(){}}}),database:Object.assign(()=>({ref}),{ServerValue:{TIMESTAMP:1}})};
 const document={createElement:()=>({}),head:{append:s=>setTimeout(()=>s.onload(),1)}};
 return new Function('window','location','addEventListener','document','firebase',r('net.js','utf8')+';return Net')({TX_FIREBASE:{}},{hostname:'x.github.io'},()=>{},document,firebase)}
const A=dev('a'),B=dev('b');const ev=[];A.on(e=>ev.push(e));await A.init();await B.init();await w();ok(A.state==='login'&&!A.cloud()&&ev.includes('out'),'girişdən əvvəl');
ok(await A.login()==='','giriş');ok(await B.login()==='','giriş B');await w();ok(A.state==='on'&&A.cloud()&&A.user().name==='Ad a'&&ev.includes('cloud'),'hesab');
ok(await A.read()===null,'boş');await A.write({slots:[1]});ok((await A.read()).slots[0]===1&&await B.read()===null,'hesablar ayrı');
await A.set({pl:{n:'Əli'}});await B.set({pl:{n:'Vəli'}});await w();ok(A.peers().length===1&&A.peers()[0].presence.pl.n==='Vəli'&&B.peers()[0].peer===A.me(),'lobbi');await A.set({ch:{to:B.me()}});await w();ok(B.peers()[0].presence.ch.to===B.me(),'dəvət');await A.set({ch:null});await w();ok(!B.peers()[0].presence.ch,'dəvət silindi');
const ra=await A.join('b1'),rb=await B.join('b1');let got=0;rb.onPeers(()=>got++);await ra.presence({x:1});await w();ok(got>1&&rb.peers().find(p=>!p.sameTab).presence.x===1,'döyüş otağı');await ra.leave();await w();ok(rb.peers().length===1,'çıxış');
await A.logout();await w();ok(A.state==='login'&&!A.cloud()&&B.peers().length===0,'hesabdan çıxış');console.log(bad?'UĞURSUZ':'KEÇDİ');process.exit(0);
