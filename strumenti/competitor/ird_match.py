# Prezzi Italian Radical Design (Gufram, Memphis Milano, Meritalia) da shop.mohd.it, elenchi per marchio (30/11/2026).
# Prezzo = prezzo pieno («invece di» se il negozio mostra uno sconto), IVA inclusa; «Da X» = variante più economica.
# Legge mohd_ird.tsv e data.json, scrive ird_prezzi.json {brand:[{n,prezzo,fonte,nota}]} letto da build.py.
import json,re,os,unicodedata
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
D={b['id']:b for b in json.load(open(os.path.join(R,'data.json')))}
def norm(s):s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower();s=re.sub(r"[®™'’]",'',s);return re.sub(r'[^a-z0-9]+',' ',s).strip()
def num(s):return float(s.replace('.','').replace(',','.'))
P={}
for l in open(os.path.join(H,'mohd_ird.tsv')).read().strip().split('\n')[1:]:
    b,h,n,t=(l.split('\t')+['']*4)[:4]
    m=re.findall(r'([\d.]+,\d\d)',t)
    if not m:continue
    pr=num(m[-1]) if 'invece' in t else num(m[0])
    P.setdefault(b,[]).append(dict(h=h,t=n,pr=pr,da=t.startswith('Da')))
BAD=re.compile(r'cover|guframini|miniatura|miniature|cuscino|ricambio|campione|gift card|poster',re.I)
SPECIAL={}  # famiglia -> regex sul nome del negozio, quando il nome da solo non basta
out={}
for b in ['gufram','memphis','meritalia']:
    out[b]=[]
    for it in D[b]['items']:
        n=it['n'];key=SPECIAL.get((b,n))
        if key: c=[p for p in P.get(b,[]) if re.search(key,p['t'],re.I)]
        else:
            nn=norm(re.sub(r'\(.*?\)','',n))
            c=[p for p in P.get(b,[]) if re.match(re.escape(nn)+r'( |$)',norm(p['t']))]
            if not re.search(r'mini|guframini',n,re.I): c=[p for p in c if not BAD.search(p['t'])]
        if c:
            pr=min(p['pr'] for p in c)
            out[b].append(dict(n=n,prezzo=pr,fonte='shop.mohd.it',nota=('versione più economica tra %d articoli'%len(c)) if len(c)>1 else ''))
        else: out[b].append(dict(n=n,prezzo=None,fonte='',nota=''))
json.dump(out,open(os.path.join(H,'ird_prezzi.json'),'w'),ensure_ascii=False,indent=0)
if __name__=='__main__':
    for b in out:
        ok=[x for x in out[b] if x['prezzo']];print(b,len(ok),'/',len(out[b]))
