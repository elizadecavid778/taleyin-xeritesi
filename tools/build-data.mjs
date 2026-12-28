// Dünya Bankı API -> countries.json (real göstəricilər). İşə sal: node build-data.mjs
import {writeFileSync} from 'node:fs';
const B='https://api.worldbank.org/v2/country/';
const j=async u=>{for(let i=0;i<4;i++){try{const r=await fetch(u);return (await r.json())[1]}catch(e){if(i==3)throw e}}};
const meta=(await j(B+'all?format=json&per_page=400')).filter(c=>c.region.id!=='NA');
const ind=async i=>Object.fromEntries((await j(B+`all/indicator/${i}?format=json&mrnev=1&per_page=400`)).map(r=>[r.countryiso3code||r.country.id,[r.value,+r.date]]));
const [pop,gdp,mil,sp,ar]=await Promise.all(['SP.POP.TOTL','NY.GDP.MKTP.CD','MS.MIL.TOTL.P1','MS.MIL.XPND.CD','AG.LND.TOTL.K2'].map(ind));
const dn=new Intl.DisplayNames(['az'],{type:'region'});
const out=[],est=[];
for(const c of meta){const k=c.id,p=pop[k],g=gdp[k];if(!p){console.log('no pop',k);continue}
 let e='';let G=g?.[0];if(!G){G=p[0]*1500;e+='g'}
 let m=mil[k]?.[0];if(m==null){m=Math.round(p[0]*.002);e+='m'}
 let s=sp[k]?.[0];if(!s||sp[k][1]<2012){s=G*.012;e+='s'}
 out.push([c.iso2Code,k,dn.of(c.iso2Code),Math.round(p[0]),Math.round(G/1e6),m,Math.round(s/1e6),+c.longitude,+c.latitude,Math.round(ar[k]?.[0]||0),e,mil[k]?.[1]||0,sp[k]?.[1]||0]);if(e)est.push(k+':'+e)}
writeFileSync(new URL('countries.json',import.meta.url),'[\n'+out.map(r=>JSON.stringify(r)).join(',\n')+'\n]');
console.log(out.length,'est',est.join(' '));
