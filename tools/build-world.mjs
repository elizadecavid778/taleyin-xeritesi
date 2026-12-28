// Natural Earth vilayətləri + historical-basemaps sərhədləri + OWID əhali/ordu -> world.json, eras.json
// işə sal: node tools/build-world.mjs <node_modules qovluğu>
import {readFileSync,writeFileSync} from 'node:fs';import {createRequire} from 'node:module';
const rq=createRequire(process.argv[2]+'/x.js'),{topology}=rq('topojson-server'),tc=rq('topojson-client'),ts=rq('topojson-simplify');
const RAW='https://raw.githubusercontent.com/',NE=RAW+'nvkelso/natural-earth-vector/master/geojson/';
const get=async u=>{for(let i=0;;i++)try{const r=await fetch(u);if(!r.ok)throw r.status;return r}catch(e){if(i>3)throw u+e}};
const {existsSync}=await import('node:fs');const js=async u=>{const f=process.argv[2]+'/c_'+u.split('/').pop();if(!existsSync(f))writeFileSync(f,await (await get(u)).text());return JSON.parse(readFileSync(f,'utf8'))};
const DATA=new Function(readFileSync('data.js','utf8')+';return DATA')();const ISO=new Set(DATA.map(r=>r[1]));
const FIX={KOS:'XKX',SDS:'SSD',PSX:'PSE',SOL:'SOM',CYN:'CYP',ESB:'CYP',WSB:'CYP',CNM:'CYP',GRL:'DNK',FRO:'DNK',ALD:'FIN',HKG:'CHN',MAC:'CHN',PRI:'USA',NCL:'FRA',SAH:'ESH',KAB:'KAZ',KAS:'IND',USG:'CUB',FLK:'GBR'};
const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const k=Math.cos((r[i][1]+r[j][1])/2*Math.PI/180);s+=(r[j][0]*r[i][1]-r[i][0]*r[j][1])*k}return Math.abs(s)/2*12364};
const polys=g=>!g?[]:g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
const inR=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const inP=(p,x,y)=>inR(p[0],x,y)&&!p.slice(1).some(h=>inR(h,x,y));
const a1=await js(NE+'ne_10m_admin_1_states_provinces.geojson'),pl=await js(NE+'ne_10m_populated_places_simple.geojson');
const NM={Stepanakert:'Xankəndi',Yevlakh:'Yevlax',Shirvan:'Şirvan',Hajigabul:'Hacıqabul',Lankaran:'Lənkəran',Shusha:'Şuşa'};let F=[];
for(const f of a1.features){const p=f.properties;let c=FIX[p.adm0_a3]||p.adm0_a3;if(p.name==='Crimea'||p.name==='Sevastopol')c='UKR';if(!ISO.has(c)&&c!=='ESH')continue;
 const ps=polys(f.geometry),A=ps.reduce((s,q)=>s+area(q[0]),0);if(!A||f.geometry.coordinates.flat(3)[1]<-58)continue;F.push({c,n:NM[p.name]||p.name||p.name_en||p.gn_name||'',A,ps,pop:0,city:null,cp:0})}
for(const q of pl.features){const [x,y]=q.geometry.coordinates,p=q.properties;let f=F.find(f=>f.ps.some(P=>inP(P,x,y)));if(!f)continue;const n=p.pop_max>0?p.pop_max:1000;f.pop+=n;const sc=n*(p.adm0cap?3:1);if(sc>f.cp){f.cp=sc;f.city=[p.name,x,y]}if(p.adm0cap&&p.adm0_a3===(f.c))f.cap=1}
// birləşdirmə
let topo=topology({p:{type:'GeometryCollection',geometries:F.map((f,i)=>({type:'MultiPolygon',coordinates:f.ps,id:i}))}},2e4);
const nb=tc.neighbors(topo.objects.p.geometries),grp=F.map((_,i)=>i),mem=F.map((_,i)=>[i]),G=F.map((f,i)=>({c:f.c,A:f.A,pop:f.pop,city:f.city,cp:f.cp,n:f.n,cap:f.cap,nA:f.pop*50+f.A,nb:new Set(nb[i])}));
const byC={};F.forEach((f,i)=>(byC[f.c]??=[]).push(i));
const OVR={AZE:22,USA:50,TUR:30,GEO:11,ARM:10};
const cen=i=>G[i].city?[G[i].city[1],G[i].city[2]]:F[mem[i][0]].ps[0][0][0];
for(const c in byC){let L=byC[c].slice();const tot=L.reduce((s,i)=>s+F[i].A,0),T=OVR[c]||Math.max(1,Math.min(70,Math.round(5+Math.sqrt(tot)/48)));
 while(L.length>T){L.sort((a,b)=>(G[a].A*(G[a].cap?1.6:1))-(G[b].A*(G[b].cap?1.6:1)));const a=L[0];let N=L.filter(b=>b!==a&&G[a].nb.has(b));if(!N.length){const [x,y]=cen(a);N=[L.slice(1).sort((p,q)=>Math.hypot(cen(p)[0]-x,cen(p)[1]-y)-Math.hypot(cen(q)[0]-x,cen(q)[1]-y))[0]]}
  const b=N.sort((p,q)=>G[p].A-G[q].A)[0],A=G[a],B=G[b];if(A.nA>B.nA){B.n=A.n;B.nA=A.nA}if(A.cp>B.cp){B.city=A.city;B.cp=A.cp}B.A+=A.A;B.pop+=A.pop;B.cap||=A.cap;for(const k of A.nb){G[k].nb.delete(a);if(k!==b){B.nb.add(k);G[k].nb.add(b)}}mem[b].push(...mem[a]);L=L.slice(1)}
 byC[c]=L}
const keep=Object.values(byC).flat();
const merged={type:'GeometryCollection',geometries:keep.map((i,k)=>({...tc.mergeArcs(topo,mem[i].map(m=>topo.objects.p.geometries[m])),id:k}))};
topo.objects={p:merged};
// əvvəl istifadəsiz qövsləri at, sonra xırda adaları və əyriləri sadələşdir
topo=ts.filter(topo);topo=ts.presimplify(topo,ts.sphericalTriangleArea);
const pn=t=>t.arcs.reduce((s,a)=>s+a.length,0);console.log('qövs',topo.arcs.length,'nöqtə',pn(topo));
topo=ts.simplify(topo,2.2e-6);topo=ts.filter(topo,ts.filterWeight(topo,3e-6,ts.sphericalRingArea));topo=tc.quantize(topo,3e4);console.log('sonra',topo.arcs.length,pn(topo));
// xırda ada vilayətləri filtrdən düşə bilər: sıra pozulmasın deyə id ilə yerinə qaytar
{const m=new Map(topo.objects.p.geometries.map(g=>[g.id,g]));topo.objects.p.geometries=keep.map((_,k)=>m.get(k)||{type:null,id:k});console.log('nöqtə kimi',keep.length-m.size)}
const NB=tc.neighbors(topo.objects.p.geometries);
// sahil: yalnız bir vilayətə aid qövslər
const cnt={};topo.objects.p.geometries.forEach((g,i)=>(g.arcs||[]).flat(2).forEach(a=>{const k=a<0?~a:a;(cnt[k]??=new Set()).add(i)}));const coast=new Set();for(const k in cnt)if(cnt[k].size===1)coast.add([...cnt[k]][0]);
const pt=i=>{const g=G[i];if(g.city)return[g.city[1],g.city[2]];let b=null;for(const m of mem[i])for(const p of F[m].ps){const a=area(p[0]);if(!b||a>b.a)b={a,p}}const r=b.p[0],ys=r.map(q=>q[1]),y=(Math.min(...ys)+Math.max(...ys))/2,xs=[];for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y))xs.push((r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0]);xs.sort((a,b)=>a-b);return[(xs[0]+xs[1])/2,y]};
const P=keep.map(pt),wt=keep.map(i=>{const L=byC[G[i].c],A=L.reduce((s,k)=>s+G[k].A,0),Q=L.reduce((s,k)=>s+G[k].pop,0);return .4*G[i].A/A+.6*(Q?G[i].pop/Q:G[i].A/A)});
const PR=keep.map((i,k)=>[G[i].n,G[i].c,+P[k][0].toFixed(2),+P[k][1].toFixed(2),Math.round(G[i].A),+wt[k].toFixed(4),coast.has(k)||!topo.objects.p.geometries[k].type?1:0,G[i].cap?1:0,NB[k]]);
topo.objects.p.geometries.forEach(g=>{delete g.id});
writeFileSync('world.json',JSON.stringify({topo,prov:PR}));
console.log('vilayət',PR.length,'KB',JSON.stringify(topo).length/1024|0,JSON.stringify(PR).length/1024|0);
console.log(PR.filter(p=>p[1]=='AZE').map(p=>p[0]+(p[7]?'*':'')).join(', '));console.log('IRN',PR.filter(p=>p[1]=='IRN').length,'paytaxtsız',Object.keys(byC).filter(c=>!PR.some(p=>p[1]==c&&p[7])).join());
