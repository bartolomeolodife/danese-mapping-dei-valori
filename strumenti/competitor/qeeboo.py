# Qeeboo (aggiunto il 9/12/2026, richiesta del prof. Datti tramite Ale): famiglie, voti e prezzi.
# Fonte (rifatta il 9/12/2026 sera, verifica chiesta da Ale): negozio ufficiale qeeboo.com, cioè il negozio Shopify
# qeeboo.myshopify.com/products.json (344 articoli pubblicati, prezzi in euro, gli stessi di qeeboo.com per l'Italia;
# controllo: Rabbit Chair 269 e Cat Cave 249 come su shop.mohd.it). Tolti gift card e kit di ricambio.
# qeeboo_negozio.json = una riga per famiglia: [nome, handle dell'articolo più economico, categoria Danese, designer,
# voti UPCL, prezzo d'ingresso, foto (percorso sul CDN Shopify del negozio), articolo più economico, n. articoli].
# Famiglia = stessa linea + stesso tipo di oggetto (metodo Danese); tappeti, cuscini e pouf di una stessa serie d'autore
# contano una volta (come Toiletpaper Rug per Seletti). Voti UPCL: nostra lettura, prima versione.
# Prezzo = articolo più economico della famiglia (IVA inclusa). K Chair, Loop e Bacana si vendono solo in coppia.
# qeeboo_mohd.tsv: descrizioni brevi da shop.mohd.it (prima fonte, 123 articoli), usate dove la famiglia coincide.
# Scrive: data.json (azienda "qeeboo") e qeeboo_prezzi.json (letto da build.py).
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
DES={}
for l in open(os.path.join(H,'qeeboo_mohd.tsv'),encoding='utf-8'):
    h,img,d=l.rstrip('\n').split('\t');DES[h]=d
MD={'rabbit-chair-sedia':'Rabbit Chair','kong-xs-floor-lamp':'Kong','teddy-girl-lampada-da-tavolo-a-led':'Teddy Boy / Girl','golden-brothers-bob-lampada-da-tavolo':'Golden Brothers','sweet-brothers-bob-rechargeable-table-lamp':'Sweet Brothers','bigger-brothers-lampada-da-tavolo-ricaricabile':'Bigger Brother','scottie-lampada-da-tavolo-ricaricabile':'Scottie','turtle-carry-libreria':'Turtle Carry libreria','turtle-carry-lamp':'Turtle Carry lampada','saguaro-appendiabiti':'Saguaro appendiabiti','saguaro-lampada-da-terra-outdoor':'Saguaro lampada','giraffe-in-love-xs-lampadario':'Giraffe in Love','killer-portaombrelli-qeeboo':'Killer','sedia-ribbon':'Ribbon sedia','ribbon-poltroncina':'Ribbon poltroncina','ribbon-specchio':'Ribbon specchio','mexico-sgabello-e-tavolino':'Mexico sgabello','mexico-planter-and-champagne-cooler-fioriera-e-refrigeratore':'Mexico Planter and Champagne Cooler','filicudi-poltrona':'Filicudi sedia','filicudi-sgabello-outdoor':'Filicudi sgabello','oggian-otis-tavolino':'Tavolini di Marco Oggian','oggian-giuggiolo-vaso':'Vasi di Marco Oggian','oggian-sit-here-white-l-pouf':'Pouf di Marco Oggian','ondo-portacandela':'Portacandele di Marco Oggian','mr-wally-orologio-da-parete':'Orologi di Marco Oggian','cherry-lampada-a-sospensione-queeboo':'Cherry','koibuchi-libreria':'Koibuchi libreria','cobble-tavolo-190-cm':'Cobble tavolo','cobble-sedia':'Cobble sedia','paris-m-lampada-da-tavolo':'Paris','hungry-frog-lamp-lampada-da-tavoloparete':'Hungry Frog','cat-cave-cuccia-per-gatti':'Cat Cave','flash-lampada-da-tavolo':None,'bacana-sedia-da-interni-set-di-2':'Bacana','helpyourself-tavolino':'Helpyourself tavolino','helpyourself-tavolo':'Helpyourself tavolo','kritters-spike-vaso':'Kritters vasi','dont-fk-with-the-mouse-poltroncina':'Don’t F**k With The Mouse','loop-sedia-set-da-2':'Loop','primitive-poltroncina':'Primitive poltrona','nami-poltrona-outdoor':'Nami poltrona','nami-divano-outdoor':'Nami divano','nami-fioriera-outdoor':'Nami fioriera','nami-tavolo-basso-outdoor':'Nami tavolo basso','sherwood-lampada-da-terra-da-outdoor':'Sherwood','fallen-chandelier-lampada-da-terra-ricaricabile-m':'Fallen Chandelier','mabelle-suspension-lamp-m':'Mabelle','abyss-lampada-da-tavolo':'Abyss','bonos-panca':'Bonos','ghoda-chair-sedia-outdoor':'Ghoda Chair','pupa-poltrona':'Pupa','tata-sedia':'Tata','toto-tavolo-piano-in-vetro-integrato':'Toto tavolo','totino-3-tavolino':'Totino','pako-tavolino':'Pako','walking-tavolino':'Walking','kaya-poltrona':'Kaya poltrona','kaya-cuscino-outdoor':'Kaya cuscino','rabbit-tree-tavolo':'Rabbit Tree','rabbit-xs-fermaporta-rosa-brillante':'Rabbit XS','rabbit-small-led-lampada-da-tavolo-portatile-per-esterni':'Rabbit lampada','turtle-carry-vaso':None}
DN={v:DES[k] for k,v in MD.items() if v}
F=json.load(open(os.path.join(H,'qeeboo_negozio.json'),encoding='utf-8'))
COPPIA={'K Chair','Loop','Bacana'}
items=[];prezzi=[]
for n,h,cat,des,v,pz,img,rep,k in F:
    it=dict(n=n,v=v,u='https://qeeboo.com/en/products/'+h,i='Qeeboo · '+des,g={'designer':[d.strip() for d in des.split(',')],'categoria':[cat]},p='https://cdn.shopify.com/s/files/1/2283/1973/'+img+'&width=800')
    if n in DN: it['d']=DN[n]
    items.append(it)
    nota='articolo più economico: '+rep+(f' (su {k} articoli)' if k>1 else '')+('; si vende solo in coppia' if n in COPPIA else '')
    prezzi.append(dict(n=n,prezzo=float(pz),fonte='qeeboo.com',nota=nota))
D=json.load(open(os.path.join(R,'data.json')))
rec=dict(id='qeeboo',name='Qeeboo',site='qeeboo.com',col='#d0428a',note=f'{len(items)} famiglie dal negozio ufficiale qeeboo.com (344 articoli), 9/12/2026; voti in prima versione, da verificare',groups=['categoria','designer'],items=items)
D=[b for b in D if b['id']!='qeeboo']+[rec]
json.dump(D,open(os.path.join(R,'data.json'),'w'),ensure_ascii=False)
json.dump({'qeeboo':prezzi},open(os.path.join(H,'qeeboo_prezzi.json'),'w'),ensure_ascii=False,indent=0)
print(len(items),'famiglie')
