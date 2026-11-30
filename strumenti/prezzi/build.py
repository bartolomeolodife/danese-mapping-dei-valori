# Prezzi Danese: costruisce prezzi.json e dati/danese_prezzi.csv (pagina prezzi.html).
# Legge: data.json (famiglie e categorie Danese) e store_danese.tsv (negozio ufficiale onlinestore.danesemilano.com,
#   titolo / prezzo minimo / prezzo massimo, letto da /products.json il 30/11/2026).
# I prezzi presi da altri negozi sono scritti a mano nel dizionario M (prezzo, fonte, tipo, nota).
# Uso: python3 strumenti/prezzi/build.py   (dalla radice del repository o da qualunque cartella)
import json,re,unicodedata,csv,os,statistics as S
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
H=os.path.dirname(os.path.abspath(__file__))
def norm(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    s=re.sub(r'\(.*?\)','',s);return re.sub(r'[^a-z0-9/]+',' ',s).strip()
OS='onlinestore.danesemilano.com'
SRC={OS:'https://onlinestore.danesemilano.com/products/',
 'shop.mohd.it':'https://shop.mohd.it/it/','agati.it':'https://www.agati.it/products/',
 'designrepublic.com':'https://designrepublic.com/en/products/','ambientedirect.com':'https://www.ambientedirect.com/en/brands/danese',
 'lights.ie':'https://www.lights.ie/p/artemide-itka-table-lamp-glass-lampshade-o-20-cm-1060506.html'}
st={}
for l in open(os.path.join(H,'store_danese.tsv')):
    t,a,b=l.rstrip('\n').split('\t');st[t]=(int(a),int(b))
# prezzo d'ingresso: (prezzo, fonte, tipo di prezzo, nota)
M={
 'Tiki':(310,OS,'listino','appendiabiti da terra (variante «Coat hanger»)'),
 'Tiki 3 ganci':(200,OS,'listino','variante «Hanger 3 hooks»'),
 'Tiki 5 ganci':(290,OS,'listino','variante «Hanger 5 hooks»'),
 'Knook Hook, Knob':(80,OS,'listino','Knob in ceramica'),
 'Guastalla 23, 30':(665,OS,'listino','H23'),
 'Falkland':(270,OS,'listino','sospensione 53'),
 '16 Animali':(410,OS,'listino','variante «16 Animali»'),
 '16 Pesci':(430,OS,'listino','variante «16 Pesci»'),
 'Le porte':(275,OS,'listino','variante «Le Porte»'),
 'Le stanze':(305,OS,'listino','variante «Le Stanze»'),
 'Uno, la mela':(305,OS,'listino',''),'Due, la pera':(305,OS,'listino',''),
 'Tre, la mela e la pera':(250,OS,'listino',''),'Quattro, la pantera':(210,OS,'listino',''),'Otto, l’oca':(260,OS,'listino',''),
 'Uno, la mela 50×70':(160,OS,'listino',''),'Due, la pera 50×70':(160,OS,'listino',''),
 'Tre, la mela e la pera 50×70':(200,OS,'listino',''),'Quattro, la pantera 50×70':(180,OS,'listino',''),'Otto, l’oca 50×70':(245,OS,'listino',''),
 'Ovio':(80,'shop.mohd.it','listino','prezzo «invece di», da 80 €'),
 'Gondola':(2845,'shop.mohd.it','listino','prezzo «invece di»'),
 'Paros H':(2960,'shop.mohd.it','listino','prezzo «invece di»; edizione limitata in marmo'),
 'Amàmi':(235,'shop.mohd.it','listino','prezzo pieno'),
 'Itka Suspension':(390,'agati.it','listino','prezzo di listino (Ø 20), anche su shop.mohd.it'),
 'Itka Wall / Ceiling':(300,'agati.it','listino','prezzo di listino (Ø 20)'),
 'Two Flags Wall':(405,'agati.it','listino','prezzo di listino (bianco)'),
 'Falkland Floor':(645,'agati.it','listino','prezzo di listino'),
 'Itka Table':(264,'lights.ie','listino','prezzo consigliato (RRP) in Irlanda, Ø 20; nessuna fonte italiana trovata'),
 'Humphrey Basic':(348,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Humphrey Basic Portaombrelli':(498,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Bincan Appendiabiti':(590,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Ponza':(400,'designrepublic.com','negozio','prezzo del rivenditore'),
 'X&Y':(556,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Farallon Side Table':(440,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Floreana':(990,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Smith':(562,'designrepublic.com','negozio','prezzo del rivenditore'),
 'Bincan Cestino':(105,'ambientedirect.com','listino','prezzo consigliato (RRP) indicato dal negozio'),
 'Bincan Portaombrelli':(479,'ambientedirect.com','negozio','prezzo del rivenditore'),
 'Bincan Tables':(629,'ambientedirect.com','negozio','Bincan Side Table S, prezzo del rivenditore'),
 'Farallon Lounge Chair':(702,'ambientedirect.com','negozio','prezzo del rivenditore'),
 'Farallon Side Chair':(589,'ambientedirect.com','negozio','prezzo del rivenditore'),
 'Gran Livorno':(1629,'ambientedirect.com','negozio','prezzo del rivenditore'),
 'Gran Livorno Self-Standing':(1814,'ambientedirect.com','negozio','libreria 1.629 € + kit self standing 185 €'),
 'Sarmiento':(1859,'ambientedirect.com','negozio','prezzo del rivenditore'),
 'Sarmiento Mensola':(269,'ambientedirect.com','negozio','prezzo del rivenditore, da 269 €'),
}
d={b['id']:b for b in json.load(open(os.path.join(R,'data.json')))}
rows=[]
for it in d['danese']['items']:
    n=it['n'];cat=it['g']['categoria'][0]
    rec=None
    if n in M: rec=M[n]
    else:
        nn=norm(n).replace('la presenza','presenza')
        for t,(a,b) in st.items():
            if norm(t)==nn or nn in [p.strip() for p in norm(t).split('/')]: rec=(a,OS,'listino','');break
    U,P,C,L=map(int,it['v'])
    rows.append(dict(famiglia=n,categoria=cat,prezzo=rec[0] if rec else None,fonte=rec[1] if rec else '',tipo=rec[2] if rec else '',nota=rec[3] if rec else 'nessun prezzo pubblico trovato',
                     designer=', '.join(it['g'].get('designer',[])),voti=it['v'],x=L-C,y=U-P,link=it.get('u') or '',foto=it.get('p','')))
ORD=['Edizioni d’arte','Accessori per la tavola','Ingresso e spazi comuni','Accessori vari','Scrivania e oggetti personali','Lampade','Sedute e tavoli','Librerie e carrelli']
def q(a,p):
    s=sorted(a);i=(len(s)-1)*p;lo=int(i);hi=min(lo+1,len(s)-1);return s[lo]+(s[hi]-s[lo])*(i-lo)
cats=[]
for c in ORD:
    r=[x for x in rows if x['categoria']==c];pr=[x['prezzo'] for x in r if x['prezzo']]
    cats.append(dict(categoria=c,n=len(r),con_prezzo=len(pr),min=min(pr),max=max(pr),mediana=S.median(pr),q1=round(q(pr,.25)),q3=round(q(pr,.75)),
      piu_economico=min((x for x in r if x['prezzo']),key=lambda x:x['prezzo'])['famiglia'],piu_caro=max((x for x in r if x['prezzo']),key=lambda x:x['prezzo'])['famiglia']))
for c in cats: print(f"{c['categoria']:32} {c['con_prezzo']:3}/{c['n']:3}  {c['min']:5}–{c['max']:5}  mediana {c['mediana']:7}  q {c['q1']}–{c['q3']}  ({c['piu_economico']} / {c['piu_caro']})")
tot=sum(c['con_prezzo'] for c in cats);print('totale con prezzo',tot,'/',len(rows))
from collections import Counter;print(Counter(x['fonte'] for x in rows))
json.dump(dict(rilevato='2026-11-30',regola="prezzo d'ingresso: la versione più economica di ogni famiglia, IVA inclusa, in euro",categorie=cats,prodotti=rows),open(os.path.join(R,'prezzi.json'),'w'),ensure_ascii=False)
with open(os.path.join(R,'dati','danese_prezzi.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(['categoria','famiglia','prezzo_ingresso_eur','fonte','tipo_prezzo','nota','designer','voti_UPCL','x','y','link_scheda','consultato'])
    for c in ORD:
        for x in sorted([x for x in rows if x['categoria']==c],key=lambda x:(x['prezzo'] is None,x['prezzo'] or 0)):
            w.writerow([c,x['famiglia'],x['prezzo'] or '',x['fonte'],x['tipo'],x['nota'],x['designer'],"'"+x['voti'],x['x'],x['y'],x['link'],'2026-11-30'])
