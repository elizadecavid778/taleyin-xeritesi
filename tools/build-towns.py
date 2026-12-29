# Hər vilayət üçün 5 real qəsəbə -> towns.json. Mənbə: GeoNames cities500 (CC BY 4.0)
# python tools/build-towns.py <cities500.zip>
import sys,json,zipfile,math,unicodedata,re
from collections import defaultdict
w=json.load(open('world.json',encoding='utf8'));t=w['topo'];sx,sy=t['transform']['scale'];tx,ty=t['transform']['translate'];AR=[]
for a in t['arcs']:
    x=y=0;r=[]
    for d in a: x+=d[0];y+=d[1];r.append((x*sx+tx,y*sy+ty))
    AR.append(r)
G=t['objects']['p']['geometries'];PR=w['prov'];P=[];grid=defaultdict(list)
for i,g in enumerate(G):
    ps=[] if not g.get('type') else [g['arcs']] if g['type']=='Polygon' else g['arcs'];rs=[]
    for poly in ps:
        for ring in poly:
            r=[]
            for a in ring: r+=AR[a] if a>=0 else AR[~a][::-1]
            rs.append(r)
    P.append(rs)
    if rs:
        xs=[q[0] for r in rs for q in r];ys=[q[1] for r in rs for q in r];b=(min(xs),min(ys),max(xs),max(ys))
        for gx in range(int(b[0]//2),int(b[2]//2)+1):
            for gy in range(int(b[1]//2),int(b[3]//2)+1): grid[gx,gy].append((i,b))
def ins(rs,x,y):
    c=False
    for r in rs:
        j=r[-1]
        for a in r:
            if (a[1]>y)!=(j[1]>y) and x<(j[0]-a[0])*(y-a[1])/(j[1]-a[1])+a[0]: c=not c
            j=a
    return c
C=defaultdict(list);ISO={r[0]:r[1] for r in json.loads(re.search(r'const DATA=(\[[\s\S]*?\n\]);',open('data.js',encoding='utf8').read()).group(1).replace(',\n]','\n]'))}
for l in zipfile.ZipFile(sys.argv[1]).read('cities500.txt').decode('utf8').split('\n'):
    a=l.split('\t')
    if len(a)<15 or a[6]!='P' or a[7] in('PPLH','PPLQ','PPLW','PPLCH') or not a[1] or len(a[1])>26: continue
    y,x=float(a[4]),float(a[5]);C[int(x//2),int(y//2)].append((a[1],a[2],x,y,int(a[14] or 0),a[8]))
got=defaultdict(list)
for k,L in C.items():
    for c in L:
        for i,b in grid.get(k,()):
            if b[0]<=c[2]<=b[2] and b[1]<=c[3]<=b[3] and ins(P[i],c[2],c[3]): got[i].append(c);break
# nöqtə kimi göstərilən kiçik ölkələr
for i,g in enumerate(G):
    if not P[i]:
        for L in C.values(): pass
        got[i]=[c for L in C.values() for c in L if ISO.get(c[5])==PR[i][1]]
f=lambda s:re.sub(r'[^a-z]','',unicodedata.normalize('NFD',s.lower().replace('ə','e').replace('ı','i')).encode('ascii','ignore').decode())
HAND={'Bakı':'Sabunçu,Binəqədi,Lökbatan,Mərdəkan,Buzovna','Quba':'Qırmızı Qəsəbə,Qonaqkənd,Xınalıq,Rustov,Zərdabi','Şəki':'Kiş,Baş Göynük,Oxud,Böyük Dəhnə,Baş Küngüt','Lənkəran':'Liman,Haftoni,Gərmətük,Aşağı Nüvədi,Vel','Naxçıvan':'Babək,Cəhri,Nehrəm,Şıxmahmud,Qaraçuq','Tovuz':'Qovlar,Aşağı Quşçu,Düz Qırıqlı,Bozalqanlı,Əsrik Cırdaxan','Cəlilabad':'Göytəpə,Uzuntəpə,Privolnoye,Alar,Üçtəpə'}
AZN=dict(x.split('=') for x in 'Pushkino=Puşkin|Bīleh Savār=Biləsuvar|Shusha=Şuşa|Khojaly=Xocalı|Khojavend=Xocavənd|Khankendi=Xankəndi|Yevlakh=Yevlax|Mingachevir=Mingəçevir|Tartar=Tərtər|Gizilhajili=Qızılhacılı|Shamkhir=Şəmkir|Gadabay=Gədəbəy|Zayam=Zəyəm|Kyurdarmir=Kürdəmir|Alvand=Ələvənd|Zangilan=Zəngilan|Gobustan=Qobustan|Mughan=Muğan|Ismayilli=İsmayıllı|Basgal=Basqal|Ganja=Gəncə|Dashkasan=Daşkəsən|Ashaghi Aghjakand=Aşağı Ağcakənd|Goygol=Göygöl|Sumgayit=Sumqayıt|Gilazi=Giləzi|Altiaghaj=Altıağac|Haji Zeynalabdin=Hacı Zeynalabdin|Ashaghi Guzdak=Aşağı Güzdək|Aghjabadi=Ağcabədi|Fuzuli=Füzuli|Hindarkh=Hindarx|Jabrayil=Cəbrayıl|Shamakhi=Şamaxı|Siyazan=Siyəzən|Aghsu=Ağsu|Divichibazar=Şabran|Imishli=İmişli|Beylagan=Beyləqan|Bahramtepe=Bəhramtəpə|Orjonikidze=Mil|Barda=Bərdə|Aghdam=Ağdam|Kalbajar=Kəlbəcər|Vank=Vəng|Guzanli=Quzanlı|Samukh=Samux|Belokany=Balakən|Kornidzor=Laçın yolu|Khnatsakh=Mincivan|Syunik=Bartaz'.split('|'))
AZN.pop('Kornidzor');AZN.pop('Khnatsakh');AZN.pop('Syunik');SKIP={'Kornidzor','Khnatsakh','Syunik'} # Ermənistan kəndləridir, sərhəd sadələşdirildiyi üçün düşüb
MORE={'Zəngilan':['Mincivan','Ağbənd','Bartaz'],'Biləsuvar':['Salyan'],'Şirvan':['Qarasu']}
clean=lambda s:''.join(c for c in unicodedata.normalize('NFD',s) if c not in '\u0304\u0323\u0331\u032e\u0324').replace('‘','').replace('’','').replace('ʼ','').replace('ʻ','') if any(c in unicodedata.normalize('NFD',s) for c in '\u0304\u0323\u0331\u032e\u0324‘’ʼʻ') else s
clean=(lambda g:lambda s:unicodedata.normalize('NFC',g(s)))(clean)
out=[];few=0
for i,p in enumerate(PR):
    L=sorted(got[i],key=lambda c:-c[4]);sel=[];same=[c for c in L if ISO.get(c[5])==p[1]];L=same if len(same)>=3 or p[1]=='AZE' else L
    if p[1]=='AZE' and p[0] in HAND:
        byn={f(c[0]):c for c in L}|{f(c[1]):c for c in L}
        for n in HAND[p[0]].split(','):
            c=byn.get(f(n));sel.append([n,round(c[2],2),round(c[3],2),c[4]] if c else [n]) 
        out.append(sel);continue
    main=f(p[0]);x0=[c[2] for c in L];y0=[c[3] for c in L];D=max(max(x0)-min(x0),max(y0)-min(y0)) if L else 0;names=set();S=[]
    for own in (0,1):
        for k in (.22,.1,.03,0):
            for c in L:
                if len(S)>=5: break
                nm=f(c[1]) or c[0]
                if (not own and nm==main) or nm in names or any(math.hypot((c[2]-s[2])*math.cos(math.radians(c[3])),c[3]-s[3])<k*D for s in S): continue
                S.append(c);names.add(nm)
    if len(S)<5: few+=1
    S=[[AZN.get(c[0],c[0]) if p[1]=='AZE' else clean(c[0]),round(c[2],2),round(c[3],2),c[4]] for c in S]
    if p[1]=='AZE': S=(S+[[n] for n in MORE.get(p[0],[])])[:5]
    out.append(S)
json.dump(out,open('towns.json','w',encoding='utf8',newline='\n'),ensure_ascii=False,separators=(',',':'))
print('vilayət',len(out),'5-dən az',few,'boş',sum(not x for x in out),'cəmi',sum(map(len,out)))
for i,p in enumerate(PR):
    if p[1]=='AZE' or p[0] in('Istanbul','Tehran','Texas','Kerman','Paris','Bavaria'): print(p[0],out[i])
