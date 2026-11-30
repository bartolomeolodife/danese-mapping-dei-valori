# Prezzi dei competitor (Alessi, Seletti, Fornasetti, DHS, Artek, Vitra) per famiglia della mappa. Rilevati il 30/11/2026.
# Legge data.json e i listini grezzi in questa cartella (handle, prezzo di listino, prezzo di vendita, tipo, titolo):
#   alessi.tsv, seletti.tsv  -> /products.json dei negozi ufficiali (EUR, Italia), prezzo di listino = max(prezzo, prezzo barrato)
#   dhs.tsv                  -> designhousestockholm.com/en-eu/products/<handle>.js (EUR, mercato UE)
#   vitra.tsv                -> nordicnew.nl, elenco del marchio Vitra (rivenditore olandese, EUR, IVA NL)
#   artek.tsv                -> finnishdesignshop.it, pagine del marchio Artek (rivenditore, EUR, Italia; elenco online incompleto)
#   Fornasetti               -> «da € X» già in data.json (raccolta del 27/11), con due correzioni scritte sotto
# Scrive prices_comp.json; poi build.py costruisce competitor_prezzi.json e dati/competitor_prezzi.csv.
import json,re,unicodedata,collections,csv
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/'
os.chdir(os.path.dirname(os.path.abspath(__file__)))
D={b['id']:b for b in json.load(open(R+'data.json'))}
def load(name):
    rows=[l.rstrip('\n').split('\t') for l in open(name+'.tsv').read().split('\n')[1:] if l.strip()]
    return [dict(h=r[0],lp=float(r[1]),sp=float(r[2]),t=r[4] if len(r)>4 else '') for r in rows]
def norm(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn');return re.sub(r'[^a-z0-9]+',' ',s).strip()
out={}
# --- Shopify: Seletti, Alessi (handle della scheda) ---
for b,src,url in [('seletti','seletti.it','https://www.seletti.it/products/'),('alessi','alessi.com','https://alessi.com/products/')]:
    P={p['h']:p for p in load(b)};res=[]
    for it in D[b]['items']:
        h=(it.get('u') or '').split('/products/')[-1].split('?')[0] if '/products/' in (it.get('u') or '') else ''
        p=P.get(h)
        if not p and not h:  # link di ricerca: cerca per titolo
            n=norm(it['n']);c=[q for q in P.values() if norm(q['t'])==n or norm(q['t']).startswith(n+' ')]
            p=min(c,key=lambda q:q['lp']) if c else None
        pr=p['lp'] if p and p['lp']>0 else None
        if re.search(r'engraving|incisione|gift card|service',it['n'],re.I): pr=None
        res.append((it,pr,src,'prezzo di listino della scheda' if pr else 'non in vendita online'))
    out[b]=res
# --- DHS: stesso titolo della scheda, senza ricambi e set ---
P=load('dhs');byh={p['h']:p for p in P}
bad=re.compile(r'bulb|electrical|lightkit|glass-tube|metalcap|hook-for|legs|extra-plast|lotus-glass|ironing-cover|-us-|us-cable|set-of|-pack|pcs|curated-set|collectors-set|table-glass|leather-cushion|lid-white|-set$|-set-|spare',re.I)
res=[]
for it in D['dhs']['items']:
    h=(it.get('u') or '').split('/products/')[-1]
    t=byh.get(h,{}).get('t') or it['n']
    c=[p for p in P if norm(p['t'])==norm(t) and not bad.search(p['h'])]
    if not c: c=[p for p in P if norm(p['t']).startswith(norm(it['n'])) and not bad.search(p['h'])]
    pr=min(p['lp'] for p in c) if c else None
    res.append((it,pr,'designhousestockholm.com (EU)','versione più economica con lo stesso nome' if pr else 'non trovato'))
out['dhs']=res
# --- Vitra: titoli del rivenditore che contengono il nome della famiglia ---
P=load('vitra');res=[]
vbad=re.compile(r'cushion|kussen|seat pad|glides|spare|replacement|onderdeel|set of|wall bracket|felt|sample|voucher',re.I)
for it in D['vitra']['items']:
    n=norm(it['n'])
    c=[p for p in P if re.search(r'(^| )'+re.escape(n)+r'( |$)',norm(p['t'])) and not vbad.search(p['t'])]
    if it['n']!='Miniatures Collection': c=[p for p in c if 'miniatures' not in p['t'].lower()]
    c=[p for p in c if not re.search(r'nametag|name tag',p['t'],re.I)]
    if it['n']=='Lounge Chair & Ottoman': c=[p for p in c if 'eames' in p['t'].lower()]
    if it['n']=='Chap': c=[p for p in c if 'stool' in p['t'].lower()]
    h=(it.get('u') or '').split('/')[-1];rep=[p for p in P if p['h']==h]
    if c: pr,nota=min(p['lp'] for p in c+rep),'versione più economica tra '+str(len(set(p['h'] for p in c+rep)))+' articoli con lo stesso nome'
    elif rep: pr,nota=rep[0]['lp'],'prezzo della scheda usata sulla mappa'
    else: pr,nota=None,'non trovato'
    res.append((it,pr,'nordicnew.nl (rivenditore, IVA NL)',nota))
out['vitra']=res
# --- Fornasetti: «da € X» dalla raccolta del 27/11, con correzioni ---
res=[]
for it in D['fornasetti']['items']:
    m=re.search(r'da € ?([\d.]+)',it.get('i') or '');pr=float(m.group(1)) if m else None;nota='prezzo minimo del tipo di oggetto su fornasetti.com'
    if it['n'].startswith('Oggetti scultura'): pr,nota=None,'il minimo raccolto (3 €) è un gancio per piatti: escluso, prezzo da verificare'
    if it['n'].startswith('Pannelli e paraventi'): pr,nota=1300.0,'il minimo raccolto (18 €) era un catalogo: corretto con Panel Portachiavi, 1.300 €'
    res.append((it,pr,'fornasetti.com',nota))
out['fornasetti']=res
# --- Artek: chiave (numero di modello o nome) cercata nei titoli di Finnish Design Shop Italia ---
P=load('artek')
abad=re.compile(r'ricambio|cinghia|spare|vite|feltrin|piedini',re.I)
def akey(n):
    special={'Aalto Table rectangular':None,'Aalto Table square':None,'Aalto Table round':None,'Aalto Table half-round':None,'Aalto Table extendable':None,
             'Aalto Table Foldable':r'\bdl81c\b','Table 90D':r'\b90d\b','Table 90d Seireeni':r'90d.*seireeni','Stool 60 Kivet':r'\b60\b.*kivet','Stool 60 Seireeni':r'\b60\b.*seireeni',
             'Bench 153b Kivet':r'153b.*kivet','Bench 153b Seireeni':r'153b.*seireeni','Stool 60 Villi':r'\b60\b.*villi','Stool 60 Lokki':r'\b60\b.*lokki','Stool 60 Aizome':r'\b60\b.*aizome',
             'Stool 60 Celebration':r'\b60\b.*celebration','Stool 60 ColoRing':r'\b60\b.*coloring','Bench 153B ColoRing':r'153b.*coloring','Tea Trolley 901 ColoRing':r'901.*coloring',
             'Cabinet 250 Celebration':r'250.*celebration','Stool 60':r'(sgabello aalto 60|aalto sgabello 60)(?!.*(kivet|seireeni|villi|lokki|aizome|celebration|coloring))',
             'Bench 153A':r'\b153a\b','Bench 153b':r'\b153b\b(?!.*(kivet|seireeni|coloring))','Children\'s Stool NE60':r'\bne60\b','Stool E60':r'\be60\b',
             'High Chair K65':r'\bk65\b','Children\'s Chair N65':r'\bn65\b','Chair 65':r'\bsedia aalto 65\b','Chair 66':r'\b66\b','Chair 68':r'\b68\b','Chair 69':r'\b69\b','Chair 611':r'\b611\b',
             'Bar Stool 64':r'\b64\b','Armchair 41 “Paimio“':r'\b41\b.*paimio|paimio','Armchair 42':r'\b42\b','Lounge Chair 43':r'\b43\b','Armchair 45':r'\b45\b',
             'Armchair 400 “Tank“':r'\b400\b','Armchair 401':r'\b401\b','Armchair 402':r'\b402\b','Armchair 406':r'\b406\b','Day Bed 710':r'\b710\b',
             'Tea Trolley 900':r'\b900\b','Tea Trolley 901':r'\b901\b(?!.*coloring)','Cabinet 250':r'\b250\b(?!.*celebration)','Side Table 915':r'\b915\b','Side Table 606':r'\b606\b',
             'Screen 100':r'paravento.*100|screen 100','Umbrella Stand 115':r'\b115\b','Wall Shelf 112':r'\b112\b','Clothes Tree 160':r'\b160\b','Stool X602':r'x602',
             'Bench 167':r'\b167\b','Bench 168b':r'\b168b?\b','Kaari Wall Shelf round':r'kaari.*rotond|kaari.*round','Kaari Wall Shelf':r'mensola.*kaari|kaari.*mensola(?!.*rotond)',
             'Kaari Wall Shelf with Desk':r'kaari.*(scrivania|piano di lavoro)','Kaari Table square':r'kaari.*quadrat','Kaari Table rectangular':r'kaari.*rettangol','Kaari Table round':r'kaari.*rotond(?!.*mensola)',
             'Kaari Desk':r'scrivania kaari|kaari desk','Kaari Wall Console':r'kaari.*console','Kaari Wall Hook':r'kaari.*gancio|gancio.*kaari',
             'Rocket Bar Stool':r'rocket','Atelier Bar Stool':r'sgabello da bar atelier','Atelier Chair':r'sedia atelier|atelier chair',
             'Kori Pendant Light':r'kori(?!.*(cupola|dune|disc|disco))','Kori Pendant Light With Dune Shade':r'kori.*dune','Kori Pendant Light With Disc Shade':r'kori.*(disc|disco)',
             'Kori Table Light':r'lampada da tavolo kori','Kori Floor Light':r'lampada da terra kori',
             'Riihitie Plant Pot A':r'riihitie.*a\b','Riihitie Plant Pot B':r'riihitie.*b\b','Rivi Fabric':r'tessuto.*rivi','Siena Fabric':r'tessuto.*siena','Kirsikankukka Fabric':r'kirsikankukka',
             'Rivi Cushion Cover':r'fodera.*rivi','Siena Cushion Cover':r'fodera.*siena','Zebra Cushion Cover':r'fodera.*zebra','Zebra Seat Cushion':r'cuscino.*zebra',
             'Siena Tray':r'vassoio.*siena','Rivi Tray':r'vassoio.*rivi','Siena Canvas Bag':r'borsa.*siena','Rivi Canvas Bag':r'borsa.*rivi','Zebra Tote Bag':r'zebra tote',
             'Siena Pouch':r'pochette.*siena|astuccio.*siena','Rivi Pouch':r'pochette.*rivi|astuccio.*rivi','Zebra Pouch':r'pochette.*zebra|astuccio.*zebra',
             'Aalto Chronology Poster':r'chronology','Stool 60 Poster, Greige':r'poster stool 60','Beehive Poster, Greige':r'poster beehive','Paimio Poster, Greige':r'poster paimio',
             'Easter Witch Vase':r'easter witch','Easter Dog Vase':r'easter dog','Midsummer Dream Vase':r'midsummer','Lucia Candleholder':r'lucia','Lucius Candleholder':r'lucius','Pauper Coin Collector':r'pauper',
             'Karuselli Lounge Chair':r'poltrona karuselli','Karuselli Ottoman':r'poggiapiedi karuselli','Domus Lounge Chair':r'poltrona domus','Domus Chair':r'domus chair|sedia domus',
             'Kiki Bench':r'panca kiki','Kiki Lounge Chair':r'poltrona kiki','Kiki Sofa':r'divano kiki','Kiki Low Table':r'tavolino kiki','Lounge Chair 43':r'(poltrona|chaise longue|lounge)\b.*\b43\b',
             "Aalto Children‘s Table square":None,"Aalto Children's Table round":None,"Aalto Children's Table rectangular":None,
             'Artek 75 Anniversary Poster, Kustaa Saksi':r'poster.*\b75\b','Outline Poster Tea Trolley 901, Tsto':r'outline','Artek 85 Anniversary Poster, Karoliina Hellberg':r'poster.*\b85\b','Artek 90 Anniversary Poster':r'poster.*\b90\b',
             'Kanto Magazine-/Firewood Rack PN001':r'kanto','Mademoiselle Rocking Chair':r'mademoiselle.*dondol|dondolo.*mademoiselle','Mademoiselle Lounge Chair':r'poltrona mademoiselle',
             'Pendant Light A330S “Golden Bell“':r'a330s(?!.*parete)','Wall Light A330S "Golden Bell"':r'a330s.*parete|parete.*a330s'}
    if n in special: return special[n]
    m=re.search(r'\b([A-Z]{0,3}\d{2,3}[A-Z]?)\b',n)
    if m: return r'\b'+m.group(1).lower()+r'\b'
    w=[x for x in norm(n).split() if x not in('chair','lounge','table','light','pendant','floor','wall','stool','bench','sofa','low','ottoman','rocking','magazine','firewood','rack','coat','stand','hook','shelf')]
    return r'\b'+w[0]+r'\b' if w else None
res=[]
for it in D['artek']['items']:
    k=akey(it['n']);c=[p for p in P if k and re.search(k,norm(p['t'])) and not abad.search(p['t'])] if k else []
    pr=min(p['lp'] for p in c) if c else None
    res.append((it,pr,'finnishdesignshop.it (rivenditore)','prezzo pieno più basso tra '+str(len(c))+' articoli' if pr else 'non trovato'))
out['artek']=res
for b,res in out.items():
    n=len(res);k=sum(1 for r in res if r[1]);print(f'{b:10} {k}/{n}')
json.dump({b:[dict(n=r[0]['n'],prezzo=r[1],fonte=r[2],nota=r[3]) for r in res] for b,res in out.items()},open('prices_comp.json','w'),ensure_ascii=False)
