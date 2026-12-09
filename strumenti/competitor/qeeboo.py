# Qeeboo (aggiunto il 9/12/2026, richiesta del prof. Datti tramite Ale): famiglie, voti e prezzi.
# Fonte: shop.mohd.it, elenco del marchio (/it/brands/qeeboo.html?p=1..4, 123 articoli letti il 9/12/2026)
# e schede prodotto (descrizione, designer, foto). Qeeboo.com non ha un negozio con elenco leggibile.
# Famiglia = stessa linea + stesso tipo di oggetto (metodo Danese). Voti UPCL: nostra lettura, prima versione.
# Prezzo = il più economico della famiglia sull'elenco MOHD (prezzo mostrato, IVA inclusa).
# Scrive: data.json (azienda "qeeboo") e qeeboo_prezzi.json (letto da build.py).
# qeeboo_mohd.tsv: handle, foto (percorso sul CDN di MOHD), descrizione breve dalla scheda.
import json,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
# famiglie Qeeboo: nome, handle rappresentativo, categoria Danese, designer, voti UPCL, prezzo d'ingresso, nota prezzo
F=[
('Rabbit Chair','rabbit-chair-sedia','Sedute e tavoli','Stefano Giovannoni','1213',149,'Rabbit Chair Baby'),
('Rabbit lampada','rabbit-small-led-lampada-da-tavolo-portatile-per-esterni','Lampade','Stefano Giovannoni','0103',249,''),
('Rabbit XS','rabbit-xs-fermaporta-rosa-brillante','Accessori vari','Stefano Giovannoni','0103',79,'fermaporta'),
('Rabbit Tree','rabbit-tree-tavolo','Sedute e tavoli','Stefano Giovannoni','0203',449,''),
('Kong','kong-xs-floor-lamp','Lampade','Stefano Giovannoni','1103',299,'Kong XS'),
('Teddy Boy / Girl','teddy-girl-lampada-da-tavolo-a-led','Lampade','Stefano Giovannoni','1103',199,''),
('Golden Brothers','golden-brothers-bob-lampada-da-tavolo','Lampade','Stefano Giovannoni','0103',199,''),
('Sweet Brothers','sweet-brothers-bob-rechargeable-table-lamp','Lampade','Stefano Giovannoni','0103',199,''),
('Bigger Brother','bigger-brothers-lampada-da-tavolo-ricaricabile','Lampade','Stefano Giovannoni','0103',299,''),
('Scottie','scottie-lampada-da-tavolo-ricaricabile','Lampade','Stefano Giovannoni','0103',199,''),
('Turtle Carry libreria','turtle-carry-libreria','Librerie e carrelli','Marcantonio','0203',449,''),
('Turtle Carry vaso','turtle-carry-vaso','Accessori vari','Marcantonio','0103',399,''),
('Turtle Carry lampada','turtle-carry-lamp','Lampade','Marcantonio','0103',499,''),
('Saguaro appendiabiti','saguaro-appendiabiti','Ingresso e spazi comuni','Stefano Giovannoni','0203',890,''),
('Saguaro lampada','saguaro-lampada-da-terra-outdoor','Lampade','Stefano Giovannoni','0103',1400,''),
('Giraffe in Love','giraffe-in-love-xs-lampadario','Lampade','Marcantonio','0103',490,'XS'),
('Killer','killer-portaombrelli-qeeboo','Ingresso e spazi comuni','Studio Job','0203',249,''),
('Ribbon sedia','sedia-ribbon','Sedute e tavoli','Nika Zupanc','0212',219,''),
('Ribbon poltroncina','ribbon-poltroncina','Sedute e tavoli','Nika Zupanc','0203',2950,''),
('Ribbon specchio','ribbon-specchio','Ingresso e spazi comuni','Nika Zupanc','0202',199,''),
('Mexico sgabello','mexico-sgabello-e-tavolino','Sedute e tavoli','Studio Job','1203',249,''),
('Mexico Planter and Champagne Cooler','mexico-planter-and-champagne-cooler-fioriera-e-refrigeratore','Accessori per la tavola','Studio Job','1203',249,''),
('Filicudi sedia','filicudi-poltrona','Sedute e tavoli','Marcantonio','0202',649,'poltrona; la sedia è venduta in coppia a 699'),
('Filicudi sgabello','filicudi-sgabello-outdoor','Sedute e tavoli','Marcantonio','0202',490,''),
('Oggian tavolini','oggian-otis-tavolino','Sedute e tavoli','Marco Oggian','0203',890,''),
('Oggian vasi','oggian-giuggiolo-vaso','Accessori vari','Marco Oggian','0103',249,''),
('Oggian Sit Here','oggian-sit-here-white-l-pouf','Sedute e tavoli','Marco Oggian','0203',690,''),
('Oggian portacandele','ondo-portacandela','Accessori per la tavola','Marco Oggian','0103',49,''),
('Oggian orologi','mr-wally-orologio-da-parete','Accessori vari','Marco Oggian','0203',49,''),
('Cherry','cherry-lampada-a-sospensione-queeboo','Lampade','Nika Zupanc','0203',590,''),
('Koibuchi','koibuchi-libreria','Librerie e carrelli','Stefano Giovannoni','0203',1900,''),
('Cobble tavolo','cobble-tavolo-190-cm','Sedute e tavoli','Elisa Giovannoni','0202',2450,'190 cm'),
('Cobble sedia','cobble-sedia','Sedute e tavoli','Elisa Giovannoni','0202',350,''),
('Paris','paris-m-lampada-da-tavolo','Lampade','Studio Job','1103',449,'M'),
('Hungry Frog','hungry-frog-lamp-lampada-da-tavoloparete','Lampade','Marcantonio','0103',149,''),
('Cat Cave','cat-cave-cuccia-per-gatti','Accessori vari','Stefano Giovannoni','0302',249,''),
('Flash','flash-lampada-da-tavolo','Lampade','Studio Job','0103',149,''),
('Bacana','bacana-sedia-da-interni-set-di-2','Sedute e tavoli','non indicato','0212',599,'coppia di sedie'),
('Helpyourself tavolino','helpyourself-tavolino','Sedute e tavoli','Philippe Starck','0202',249,''),
('Helpyourself tavolo','helpyourself-tavolo','Sedute e tavoli','Philippe Starck','0202',2000,''),
('Kritters','kritters-spike-vaso','Accessori vari','Kris Ruhs','0103',149,''),
('Don’t F**k With The Mouse','dont-fk-with-the-mouse-poltroncina','Sedute e tavoli','Ron Arad','1203',490,''),
('Loop','loop-sedia-set-da-2','Sedute e tavoli','Front','0221',399,'coppia di sedie'),
('Primitive','primitive-poltroncina','Sedute e tavoli','Studio Nucleo','1203',2490,''),
('Nami poltrona','nami-poltrona-outdoor','Sedute e tavoli','Stefano Giovannoni','0211',690,''),
('Nami divano','nami-divano-outdoor','Sedute e tavoli','Stefano Giovannoni','0211',1390,''),
('Nami fioriera','nami-fioriera-outdoor','Ingresso e spazi comuni','Stefano Giovannoni','0211',490,''),
('Nami tavolo basso','nami-tavolo-basso-outdoor','Sedute e tavoli','Stefano Giovannoni','0211',650,''),
('Sherwood','sherwood-lampada-da-terra-da-outdoor','Lampade','Marcantonio','0103',3900,''),
('Fallen Chandelier','fallen-chandelier-lampada-da-terra-ricaricabile-m','Lampade','Studio Job','1103',890,'M'),
('Mabelle','mabelle-suspension-lamp-m','Lampade','Marcel Wanders Studio','0203',359,'M'),
('Abyss','abyss-lampada-da-tavolo','Lampade','Dai Sugasawa','0103',219,''),
('Bonos','bonos-panca','Sedute e tavoli','Dai Sugasawa','0203',899,''),
('Ghoda Chair','ghoda-chair-sedia-outdoor','Sedute e tavoli','Satyendra Pakhalé','1212',299,''),
('Pupa','pupa-poltrona','Sedute e tavoli','Andrea Branzi','1202',990,''),
('Tata','tata-sedia','Sedute e tavoli','Stefano Giovannoni','0202',290,''),
('Toto','toto-tavolo-piano-in-vetro-integrato','Sedute e tavoli','Stefano Giovannoni','0201',490,''),
('Totino','totino-3-tavolino','Sedute e tavoli','Stefano Giovannoni','0202',190,''),
('Pako','pako-tavolino','Sedute e tavoli','Stefano Giovannoni','0203',249,''),
('Walking','walking-tavolino','Sedute e tavoli','Maum Studio','0203',149,''),
('Kaya poltrona','kaya-poltrona','Sedute e tavoli','Paola Navone','0202',490,''),
('Kaya cuscino','kaya-cuscino-outdoor','Accessori vari','Paola Navone','0202',149,''),
]

IMG={};DES={}
for l in open(os.path.join(H,'qeeboo_mohd.tsv'),encoding='utf-8'):
    h,img,d=l.rstrip('\n').split('\t');IMG[h]='https://cdn.mohd.it/cache/image/width=1000,format=webp/media/catalog/product/'+img;DES[h]=d
items=[];prezzi=[]
for n,h,cat,des,v,pz,nota in F:
    items.append(dict(n=n,v=v,u='https://shop.mohd.it/it/'+h+'.html',i='Qeeboo · '+des,g={'designer':[des],'categoria':[cat]},p=IMG[h],d=DES[h],src='shop.mohd.it'))
    prezzi.append(dict(n=n,prezzo=float(pz),fonte='shop.mohd.it',nota=('prezzo più basso della famiglia'+('; '+nota if nota else ''))))
D=json.load(open(os.path.join(R,'data.json')))
rec=dict(id='qeeboo',name='Qeeboo',site='qeeboo.com',col='#d0428a',note=f'{len(items)} famiglie da shop.mohd.it (123 articoli), 9/12/2026; voti in prima versione, da verificare',groups=['categoria','designer'],items=items)
D=[b for b in D if b['id']!='qeeboo']+[rec]
json.dump(D,open(os.path.join(R,'data.json'),'w'),ensure_ascii=False)
json.dump({'qeeboo':prezzi},open(os.path.join(H,'qeeboo_prezzi.json'),'w'),ensure_ascii=False,indent=0)
print(len(items),'famiglie')
