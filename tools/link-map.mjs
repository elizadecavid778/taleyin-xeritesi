// countries.json + world-atlas id-ləri -> data.js
import {readFileSync,writeFileSync} from 'node:fs';
const src=await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json/+esm')).text();
const topo=(await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))).default;
const geo=topo.objects.countries.geometries;
const en=new Intl.DisplayNames(['en'],{type:'region'});
const nz=s=>s.normalize('NFD').replace(/[^a-zA-Z ]/g,'').toLowerCase().replace(/\bst\b/,'saint').replace(/ and | the /g,' ').trim();
const fix={USA:840,COD:180,COG:178,CAF:140,SSD:728,DOM:214,BIH:70,MKD:807,GNQ:226,SWZ:748,SLB:90,MMR:104,CIV:384,TUR:792,CPV:132,STP:678,ATG:28,KNA:659,VCT:670,FSM:583,MHL:584,PSE:275,TLS:626,CZE:203,VAT:336,TTO:780};
const skip='TUV CHI ABW ASM BMU CUW CYM FRO GIB GRL GUM HKG IMN MAC MAF MNP NCL PRI PYF SXM TCA VGB VIR'.split(' ');
const by={};geo.forEach(g=>by[nz(g.properties.name)]=g.id===undefined?g.properties.name:+g.id);
let R=JSON.parse(readFileSync('countries.json','utf8')).filter(r=>!skip.includes(r[1]));
R.push(['TW','TWN','Tayvan',23300000,850000,169000,18000,121.56,25.04,35980,'gms',0,0]);
const names={US:'ABŞ',PS:'Fələstin',GB:'Böyük Britaniya',AE:'BƏƏ'};
R=R.map(r=>{let id=r[1]=='XKX'?'Kosovo':fix[r[1]]??by[nz(en.of(r[0]))];if(id===undefined||!geo.some(g=>(g.id===undefined?g.properties.name:+g.id)===id)){console.log('NOMAP',r[1],en.of(r[0]));id=0}
 if(names[r[0]])r[2]=names[r[0]];if(r[1]=='PSE'){r[7]=35.2;r[8]=31.9}if(r[1]=='XKX')r[9]=10887;return [r[0],r[1],id,...r.slice(2)]});
writeFileSync('data.js','// [iso2, iso3, xəritə id, ad, əhali, ÜDM mln$, hərbçi, hərbi xərc mln$, paytaxt uz., en, ərazi km², təxmini sahələr, il(hərbçi), il(xərc)]\nconst DATA=[\n'+R.map(r=>JSON.stringify(r)).join(',\n')+'\n];\n');
console.log(R.length,'noarea',R.filter(r=>!r[10]).map(r=>r[1]),'nocoord',R.filter(r=>!r[8]).map(r=>r[1]));
const {neighbors}=await import('data:text/javascript;base64,'+Buffer.from(await (await fetch('https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm')).text()).toString('base64'));
const key=g=>g.id===undefined?g.properties.name:+g.id,m2=Object.fromEntries(R.map(r=>[r[2],r[1]])),nb=neighbors(geo);
geo.forEach((g,i)=>{const r=R.find(r=>r[2]===key(g));if(r)r[14]=[...new Set(nb[i].map(j=>m2[key(geo[j])]).filter(Boolean))]});
writeFileSync('data.js','// [iso2, iso3, xəritə id, ad, əhali, ÜDM mln$, hərbçi, hərbi xərc mln$, paytaxt uz., en, ərazi km², təxmini sahələr, il(hərbçi), il(xərc), quru qonşuları]\nconst DATA=[\n'+R.map(r=>JSON.stringify(r)).join(',\n')+'\n];\n');
console.log('AZE nb',m2[31],R.find(r=>r[1]=='AZE')[14]);
const u=new Set(R.map(r=>r[2]));console.log('neutral',geo.filter(g=>!u.has(g.id===undefined?g.properties.name:+g.id)).map(g=>g.id+':'+g.properties.name).join(', '));
console.log(R.map(r=>r[0]+' '+r[3]).join('; '));
