# Costruisce ../../competitor_prezzi.json (pagina competitor.html) e ../../dati/competitor_prezzi.csv
# da prices_comp.json (match.py), ird_prezzi.json (ird_match.py) e data.json.
# Uso: python3 match.py && python3 ird_match.py && python3 build.py
import json,os,csv
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..')
D={b['id']:b for b in json.load(open(os.path.join(R,'data.json')))}
A=json.load(open(os.path.join(R,'aziende.json')))
P=json.load(open(os.path.join(H,'prices_comp.json')))
P.update(json.load(open(os.path.join(H,'ird_prezzi.json'))))
FONTE={'gufram':('shop.mohd.it','rivenditore; prezzo pieno, anche se il negozio mostra uno sconto'),'memphis':('shop.mohd.it','rivenditore; prezzo pieno'),'meritalia':('shop.mohd.it','rivenditore; prezzo pieno'),
 'alessi':('alessi.com','negozio ufficiale, prezzi di listino in Italia'),
 'seletti':('seletti.it','negozio ufficiale, prezzi di listino in Italia'),
 'fornasetti':('fornasetti.com','negozio ufficiale; un pallino è un tipo di oggetto, prezzo = il più economico del tipo'),
 'dhs':('designhousestockholm.com','negozio ufficiale, mercato UE in euro'),
 'artek':('finnishdesignshop.it','rivenditore (Artek non vende online); prezzo pieno indicato dal negozio'),
 'vitra':('nordicnew.nl','rivenditore olandese da cui vengono anche le famiglie Vitra della mappa; IVA olandese 21%')}
# categoria Danese equivalente (solo dove è la stessa categoria)
EQ={'alessi':{'Tavola':['Accessori per la tavola']},
 'seletti':{'Tableware':['Accessori per la tavola'],'Lighting':['Lampade'],'Furniture':['Sedute e tavoli','Librerie e carrelli'],'Objects':['Accessori vari']},
 'fornasetti':{'Tavola':['Accessori per la tavola'],'Lampade':['Lampade'],'Arredi':['Sedute e tavoli','Librerie e carrelli'],'Accessori':['Accessori vari']},
 'dhs':{'Tableware & kitchen':['Accessori per la tavola'],'Lighting':['Lampade'],'Furniture':['Sedute e tavoli','Librerie e carrelli'],'Decor':['Accessori vari']},
 'artek':{'Sgabelli':['Sedute e tavoli'],'Sedie':['Sedute e tavoli'],'Poltrone e divani':['Sedute e tavoli'],'Panche':['Sedute e tavoli'],'Tavoli e carrelli':['Sedute e tavoli'],
          'Contenitori e mensole':['Librerie e carrelli'],'Lampade':['Lampade'],'Accessori':['Accessori vari'],'Poster e cartoline':['Edizioni d’arte']},
 'vitra':{'Poltrone e divani':['Sedute e tavoli'],'Sedie':['Sedute e tavoli'],'Tavoli':['Sedute e tavoli'],'Panche e sgabelli':['Sedute e tavoli'],'Sedie da ufficio':['Sedute e tavoli'],
          'Contenitori':['Librerie e carrelli'],'Lampade':['Lampade'],'Accessori':['Accessori vari'],'Oggetti decorativi':['Accessori vari'],'Poster':['Edizioni d’arte']}}
# una riga per azienda, dai testi di aziende.json (pagina archivio)
DESC={'alessi':'Omegna, 1921. Nata come laboratorio di ottone e alpacca, oggi «fabbrica del design italiano» per la tavola e la casa, con molti autori.',
 'seletti':'Cicognara (Mantova), 1964. Da importatore di oggetti per la casa a marchio di design: oggetti ironici, «democratici», spesso ready-made.',
 'fornasetti':'Milano, anni ’40. Atelier di arti decorative di Piero Fornasetti: la variazione su un tema, decorazione a mano su porcellana, legno, tessuto.',
 'dhs':'Stoccolma, 1992. Si definisce «publisher of design»: un editore di design scandinavo più che un produttore.',
 'artek':'Helsinki, 1935. Fondata da Alvar e Aino Aalto, Maire Gullichsen e Nils-Gustav Hahl per «una cultura moderna dell’abitare».',
 'vitra':'Basilea e Weil am Rhein, dal 1950. Mobili per casa, ufficio e spazi pubblici; produce su licenza Eames e Nelson, ha un campus e un museo.'}
ORD=['alessi','seletti','fornasetti','dhs','artek','vitra']
out={'rilevato':'2026-11-30','regola':"prezzo d'ingresso per famiglia, IVA inclusa, euro",'aziende':[]}
rows=[]
for b in ORD:
    its=D[b]['items'];pp={x['n']:x for x in P[b]}
    items=[]
    for it in its:
        x=pp.get(it['n'],{});U,Pp,C,L=map(int,it['v'])
        items.append(dict(n=it['n'],cat=it['g'].get('categoria',[]),prezzo=x.get('prezzo'),nota=x.get('nota',''),voti=it['v'],x=L-C,y=U-Pp,u=it.get('u',''),p=it.get('p','')))
        rows.append([D[b]['name'],it['n'],'; '.join(it['g'].get('categoria',[])),x.get('prezzo') or '',FONTE[b][0],x.get('nota',''),"'"+it['v'],L-C,U-Pp,it.get('u','')])
    out['aziende'].append(dict(id=b,name=D[b]['name'],col=D[b]['col'],site=D[b]['site'],fonte=FONTE[b][0],fonte_nota=FONTE[b][1],perche=A.get(b,{}).get('perche',''),desc=DESC[b],eq=EQ[b],items=items))
# Italian Radical Design: Gufram + Memphis Milano + Meritalia in un solo gruppo, come nel menu delle mappe
IR=['gufram','memphis','meritalia'];items=[]
for b in IR:
    pp={x['n']:x for x in P[b]}
    for it in D[b]['items']:
        x=pp.get(it['n'],{});U,Pp,C,L=map(int,it['v'])
        items.append(dict(n=it['n'],marchio=D[b]['name'],cat=it['g'].get('categoria',[]),prezzo=x.get('prezzo'),nota=x.get('nota',''),voti=it['v'],x=L-C,y=U-Pp,u=it.get('u',''),p=it.get('p','')))
        rows.append([D[b]['name'],it['n'],'; '.join(it['g'].get('categoria',[])),x.get('prezzo') or '',FONTE[b][0],x.get('nota',''),"'"+it['v'],L-C,U-Pp,it.get('u','')])
out['aziende'].append(dict(id='ird',name='Italian Radical Design',col='#2f9a5c',site='gufram.it · memphis.it · meritalia.it',fonte='shop.mohd.it',
  fonte_nota='rivenditore italiano, l’unico che vende online tutti e tre i marchi; prezzo pieno, anche se il negozio mostra uno sconto. Gufram, Memphis Milano e Meritalia sono contati insieme',
  perche='Concorrente per valori e posizionamento.',
  desc='Tre marchi contati insieme: Gufram (Torino, 1966, mobili pop in poliuretano), Memphis Milano (Milano, 1980, il gruppo di Ettore Sottsass), Meritalia (1987, divani e oggetti di Gaetano Pesce e altri).',
  eq={'Sedute e divani':['Sedute e tavoli'],'Tavoli e tavolini':['Sedute e tavoli'],'Librerie e contenitori':['Librerie e carrelli'],'Lampade':['Lampade'],
      'Tavola, vasi, vetri, ceramiche':['Accessori per la tavola'],'Edizioni, sculture, miniature':['Edizioni d’arte'],'Ingresso':['Ingresso e spazi comuni'],'Accessori vari':['Accessori vari']},items=items))
json.dump(out,open(os.path.join(R,'competitor_prezzi.json'),'w'),ensure_ascii=False)
with open(os.path.join(R,'dati','competitor_prezzi.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(['azienda','famiglia','categoria sul sito','prezzo_ingresso_eur','fonte','nota','voti_UPCL','x','y','link','consultato'])
    for r in rows: w.writerow(r+['2026-11-30'])
for b in IR: print(D[b]['name'],sum(1 for i in items if i['marchio']==D[b]['name'] and i['prezzo']),'/',len(D[b]['items']))
for a in out['aziende']: print(a['name'],sum(1 for i in a['items'] if i['prezzo']),'/',len(a['items']))
