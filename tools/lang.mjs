// ingilis versiyası üçün mətnlərin çıxarılması və yerinə qoyulması. node --expose-internals tools/lang.mjs list|build
import {createRequire} from 'node:module';import {readFileSync as rd,writeFileSync as wr,mkdirSync,existsSync} from 'node:fs';
const req=createRequire(import.meta.url),acorn=req('internal/deps/acorn/acorn/dist/acorn');
export const FILES=['data.js','engine.js','sound.js','battle.js','net.js','ui.js','fight.js','city.js','live.js','app.js'];
const AZ=/[əğışçöüƏĞİŞÇÖÜ]/;
function walk(n,f,p){if(!n||typeof n.type!=='string')return;f(n,p);for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>x&&walk(x,f,n));else if(v&&typeof v.type==='string')walk(v,f,n)}}
// mətnin hissələri: teqlər və atributlar ayrılır, ${} yerinə {0},{1} qalır
export function runs(s){const o=[];const re=/<[^>]*>/g;let i=0,m;const add=(a,b)=>{const t=s.slice(a,b),l=t.length-t.trimStart().length,r=t.trimEnd().length;if(r>l)o.push([a+l,a+r])};while(m=re.exec(s)){add(i,m.index);const A=/(aria-label|placeholder|title|data-why|alt)="([^"]*)"/g;let q;while(q=A.exec(m[0])){const st=m.index+q.index+q[1].length+2;o.push([st,st+q[2].length])}i=re.lastIndex}add(i,s.length);return o}
export const norm=t=>{const ids=[];const k=t.replace(/\u0001(\d+)\u0002/g,(_,d)=>{ids.push(+d);return `{${ids.length-1}}`});return [k,ids]};
const words=k=>/\p{L}/u.test(k.replace(/\{\d+\}/g,'').replace(/&\w+;/g,''));
export function units(src){const ast=acorn.parse(src,{ecmaVersion:'latest',locations:false}),U=[];walk(ast,(n,p)=>{
  if(n.type==='Literal'&&n.regex){if(AZ.test(n.regex.pattern))U.push({t:'re',n,s:n.raw});return}
  if(n.type==='Literal'&&typeof n.value==='string'){U.push({t:'s',n,s:n.value,key:p&&p.type==='Property'&&p.key===n,cmp:p&&(p.type==='BinaryExpression'||p.type==='SwitchCase')})}
  if(n.type==='Property'&&!n.computed&&n.key.type==='Identifier'&&AZ.test(n.key.name))U.push({t:'k',n:n.key,s:n.key.name});
  if(n.type==='TemplateLiteral'){let s='';n.quasis.forEach((q,i)=>{s+=q.value.cooked;if(i<n.expressions.length)s+='\u0001'+i+'\u0002'});U.push({t:'t',n,s})}});return U}
if(process.argv[2]==='list'){const seen=new Map(),amb=new Map();for(const f of FILES){for(const u of units(rd(f,'utf8'))){if(u.t==='re'){seen.set('RE '+u.s,f);continue}if(u.t==='k'){seen.set('KEY '+u.s,f);continue}for(const [a,b] of runs(u.s)){const [k]=norm(u.s.slice(a,b));if(!words(k))continue;const sure=AZ.test(k)||(u.t==='t'&&/\p{L}{3}/u.test(k.replace(/\{\d+\}/g,'')))||/ \p{L}/u.test(k)||/^\p{Lu}\p{Ll}/u.test(k);(sure?seen:amb).set(k,f)}}}
 wr(process.argv[3]+'/az-list.json',JSON.stringify([...seen].map(([k,f])=>[f,k]),null,0));const B={};let c=0;for(const [k,f] of seen){B[f]=(B[f]||0)+1;c+=k.length}console.log('mətn',seen.size,'hərf',c,JSON.stringify(B),'şübhəli',amb.size);wr(process.argv[3]+'/az-amb.txt',[...amb.keys()].join(' | '))}
if(process.argv[2]==='build'){
 const D=JSON.parse(rd('tools/en.json','utf8')),{text:M,names:N,prov:P,prov2:P2}=D,miss=new Set();
 const WK='weeks|provinces|allies|ships|types|members|players|units|messages|settlements|missions|campaigns|deals|minutes|hours|seconds|strikes|attacks|sites|countries|envoys|capitals|times|troops|soldiers|rebels|mercenaries|recruits|levels|warheads';
 const look=k=>k in M?M[k]:k in N?N[k]:k in P?P[k]:undefined;
 // "Rayon=Az ad" cütləri: ingiliscə özü qalır
 const pairs=s=>/^[^=|]+=[^=|]+(\|[^=|]+=[^=|]+)*$/.test(s)&&/[A-Z]/.test(s[0]);
 const tr=(s,tpl,f)=>{
  if(pairs(s))return s.split('|').map(x=>{const a=x.split('=')[0];return a+'='+(P2[a]||a.replace(/'/g,''))}).join('|');
  if(!tpl){const t=s.trim();if(t==='min'&&s!==t)return s.replace('min','K');const w=look(t);if(w!==undefined&&t)return s.replace(t,()=>w)}
  let o='',i=0;for(const [a,b] of runs(s)){const [k,ids]=norm(s.slice(a,b)),v=look(k);let r=s.slice(a,b);if(v!==undefined)r=v.replace(/\{(\d+)\}/g,(_,d)=>`\u0001${ids[d]}\u0002`);else if(AZ.test(k))miss.add(f+': '+k);o+=s.slice(i,a)+r;i=b}return o+s.slice(i)};
 const q=s=>"'"+s.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n').replace(/\r/g,'\\r')+"'",tq=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
 let out="/* tools/lang.mjs ilə qurulub, əl ilə dəyişməyin */\n";
 const enFix=`const PL = (x, w) => x + ' ' + (String(x) === '1' ? w.replace(/ies$/, 'y').replace(/s$/, '') : w);
const enFix = (w, e) => { const P = ${JSON.stringify(P)}, N = ${JSON.stringify({...N,...Object.fromEntries(Object.entries(M).filter(([k])=>k.length<40&&!(k in N)&&JSON.parse(rd('eras.json','utf8')).eras.some(x=>x.l.some(l=>l[0]===k||l[0]==='Tayfalar: '+k))))})}; for (const p of w.prov) if (p[1] === 'AZE' && P[p[0]]) p[0] = P[p[0]]; for (const x of e.eras) for (const l of x.l) l[0] = l[0].startsWith('Tayfalar: ') ? 'Tribes: ' + (N[l[0].slice(10)] || l[0].slice(10)) : N[l[0]] || l[0]; };
{ document.documentElement.lang = 'en'; document.title = 'Map of Fate'; const A = ${JSON.stringify({'Dünya xəritəsi':'World map','Adi sürət':'Normal speed','Sürətli':'Fast','Yaxınlaşdır':'Zoom in','Uzaqlaşdır':'Zoom out','Ölkəmə qayıt':'Back to my country','Səsi aç və ya bağla':'Sound on or off','Bələdçi':'Guide','Döyüş meydanı':'Battlefield'})}; for (const x of document.querySelectorAll('[aria-label]')) { const t = A[x.getAttribute('aria-label')]; if (t) x.setAttribute('aria-label', t); } const h = document.querySelector('#top h1'), l = document.getElementById('load'); if (h) h.textContent = 'Map of Fate'; if (l) l.textContent = 'Loading the map…'; }
`;
 for(const f of FILES.filter(f=>f!=='app.js')){const src=rd(f,'utf8'),U=units(src).sort((a,b)=>a.n.start-b.n.start||b.n.end-a.n.end);
  const render=(a,b)=>{let o='',i=a;for(const u of U){if(u.n.start<i||u.n.start>=b||u.n.end>b)continue;o+=src.slice(i,u.n.start);i=u.n.end;
    if(u.t==='re'){const e=M['RE '+u.s];o+=e?e.slice(3).replace(/\/$/,'/'):u.s}
    else if(u.t==='s'){const t=tr(u.s,0,f);o+=t===u.s?src.slice(u.n.start,u.n.end):q(t)}
    else if(u.t==='k')o+=q(look(u.s)??u.s);
    else{const t=tr(u.s,1,f),E=u.n.expressions;if(t===u.s&&!/\d\u0002 (weeks)/.test(t)){o+='`'+u.n.quasis.map((x,j)=>x.value.raw+(E[j]?'${'+render(E[j].start,E[j].end)+'}':'')).join('')+'`'}
      else{let z='',p=0;const R=new RegExp('\\u0001(\\d+)\\u0002(?: ('+WK+')\\b)?','g');let m;while(m=R.exec(t)){z+=tq(t.slice(p,m.index));const e=E[+m[1]],x=render(e.start,e.end);z+=m[2]?'${PL('+x+", '"+m[2]+"')}":'${'+x+'}';p=R.lastIndex}o+='`'+z+tq(t.slice(p))+'`'}}
  }return o+src.slice(i,b)};out+=`\n/* ${f} */\n`+render(0,src.length)+'\n'+(f==='data.js'?enFix:'')}
 wr('en.js',out);console.log('en.js',out.length,'tərcüməsiz',miss.size);for(const m of miss)console.log('  '+m)}
