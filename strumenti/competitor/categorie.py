# Riposiziona ogni famiglia dei competitor in una delle 8 categorie Danese (le tavole tipologiche).
# Prima le regole sul nome (valgono per tutti), poi la categoria del sito del marchio. Chiesto da Ale il 30/11/2026.
import re
ED,TAV,ING,VAR,SCR,LAM,SED,LIB='Edizioni d’arte','Accessori per la tavola','Ingresso e spazi comuni','Accessori vari','Scrivania e oggetti personali','Lampade','Sedute e tavoli','Librerie e carrelli'
ORDINE=[ED,TAV,ING,VAR,SCR,LAM,SED,LIB]
FURN=re.compile(r'chair|sedi|stool|sgabell|table|tavol|sofa|divan|poltron|armchair|lounge|bench|panca|panche|pouf|bed\b|letto|day ?bed|ottoman|rocking|chaise|seduta|deck ?chair|consolle|desk\b|scrivani',re.I)
STOR=re.compile(r'cabinet|chest|drawer|cassett|nightstand|comodin|bookcase|librer|shelf|shelves|mensol|rack|storage|contenitor|wardrobe|armadi|trolley|carrell|credenz|madia|locker|rayonnage|corniches|screen|paravent|pannell|step ?ladder|vetrin',re.I)
RULES=[  # (regex sul nome, categoria)
 (r'\blamp|lampad|lampshade|chandelier|paralum|pendant light|floor light|wall light|ceiling light|luminaire|light sculpture|\bakari\b',LAM),
 (r'poster|postcard|cartolin|\blibr[oi]\b|libri vitra|\bbook',ED),
 (r'mirror|specchi',ING),
 (r'umbrella|portaombrell|coat (stand|tree)|clothes tree|appendiabit|\bhooks?\b|hang it all|\bdots\b|dustbin|\bbin\b|cestin|gettacart|ashtray|posacenere|doormat',ING),
 (r'\bvases?\b|\bvas[oi]\b|centrotavola|fruit bowl',TAV),
 (r'\brugs?\b|tappet|cushion|cuscin|pillow|\bthrow\b|plaid|fabric|curtain|tessil',VAR),
 (r'clock|orolog|calendar|ruler|tape measure|\blevel\b|architect|accessori da scrivania|portamatit|portaoggetti|fermalibri|portarivist|key ?ring|backpack|tote|\bbags?\b|beauty|\bcases?\b|pouch|jewel|occhiali|facemask|scarf|coin collector|toolbox|s-tidy',SCR),
 (r'miniatur|guframini',ED),
 (r'\bhangers?\b|wall hanger',ING),
 (r'notebook|thermal bottle|travel kit|soap bite',SCR),
 (r'ashtray|posacenere|holy smokes|social smoker',ING),
]
SITE={  # categoria del sito -> categoria Danese (se il nome non decide)
 'alessi':{'Tavola':TAV,'Cucina':TAV,'Tè e caffè':TAV,'Bar & Wines':TAV,'Home':VAR,'People & Lifestyle':SCR,'senza categoria sul sito':VAR},
 'seletti':{'Lighting':LAM,'Furniture':'FURN','Tableware':TAV,'Objects':VAR,'Collectibles':ED,'Outdoor':'FURN?','Senza categoria sul sito':VAR},
 'dhs':{'Lighting':LAM,'Furniture':'FURN','Tableware & kitchen':TAV,'Decor':VAR,'Indoor gardening':VAR,'Rugs':VAR,'Throws & cushions':VAR,'Clothing & bags':SCR,'Elsa beskow':VAR,'Astrid lindgren':VAR},
 'artek':{'Lampade':LAM,'Tavoli e carrelli':'FURN','Sedie':SED,'Sgabelli':SED,'Poltrone e divani':SED,'Panche':SED,'Arredi per bambini':SED,'Contenitori e mensole':LIB,'Accessori':VAR,'Tessili':VAR,'Poster e cartoline':ED},
 'vitra':{'Lampade':LAM,'Poltrone e divani':SED,'Sedie':SED,'Tavoli':SED,'Panche e sgabelli':SED,'Sedie da ufficio':SED,'Scrivanie':SED,'Contenitori':LIB,'Accessori':VAR,'Oggetti decorativi':VAR,'Libri':ED,'Poster':ED,'Tessili':VAR,'Orologi':SCR},
 'ird':{'Tavola, vasi, vetri, ceramiche':TAV,'Sedute e divani':SED,'Tavoli e tavolini':SED,'Letti':SED,'Lampade':LAM,'Librerie e contenitori':LIB,'Tessili e tappeti':VAR,'Edizioni, sculture, miniature':ED,'Specchi':ING,'Ingresso':ING,'Accessori vari':VAR},
}
PRI={'seletti':['Lighting','Furniture','Tableware','Objects','Collectibles','Outdoor','Senza categoria sul sito'],
     'alessi':['Tavola','Tè e caffè','Bar & Wines','Cucina','Home','People & Lifestyle','senza categoria sul sito']}
FORN={'Orologi':SCR,'Svuotatasche e vassoietti in porcellana':SCR,'Portaombrelli':ING,'Fermalibri':SCR,'Vassoi in metallo':TAV,'Portariviste':ING,'Specchi':ING,'Posacenere':ING,
 'Vasi':TAV,'Portaoggetti e portamatite':SCR,'Cestini gettacarte':ING,'Mobili contenitori (litografie su legno)':LIB,'Pannelli e paraventi':LIB,'Consolle':SED,'Tavoli e tavolini':SED,
 'Sedie e sgabelli':SED,'Portavassoio':SED,'Tazze e mug':TAV,'Piatti da tavola':TAV,'Secchielli per ghiaccio':TAV,'Bicchieri':TAV,'Servizio da tè e caffè':TAV,
 'Piatti calendario':ED,'Piatti da parete (Tema e Variazioni e altri)':ED,'Oggetti scultura in porcellana':ED,'Scatole, vasetti e centrotavola in porcellana':TAV,
 'Cuscini e plaid':VAR,'Tappeti':VAR,'Candele e profumi per ambiente':VAR,'Panettone':TAV,'Lampade e paralumi':LAM,'Altro':VAR,'Libri':ED,'Carta da parati':VAR}
# casi singoli, scritti a mano dopo aver guardato il risultato
MANO={('vitra','Uten.Silo'):SCR,('vitra','Vassoi'):TAV,('vitra','Coffee Mug'):TAV,('vitra','Vasi Bouroullec'):TAV,('vitra','Miniatures Collection'):ED,('vitra','Panton Living Tower & Cubes'):SED,
 ('artek','Siena Tray'):TAV,('artek','Rivi Tray'):TAV,('artek','Midsummer Dream Vase'):TAV,('artek','Kaari Wall Console'):LIB,('artek','Kaari Wall Shelf with Desk'):LIB,
 ('dhs','Elsa Beskow Mug'):TAV,('dhs','Elsa Beskow Bowl'):TAV,('dhs','Elsa Beskow Tray'):TAV,('dhs','Astrid Lindgren Mug'):TAV,('dhs',"Gardener's Sofa"):SED,('dhs','Step Stepladder'):LIB,
 ('dhs','Air'):LIB,('dhs','Frame'):LIB,('dhs','Layer'):LIB,('dhs','Atelier'):ING,('dhs','Yoga'):ED,('dhs','Birds 1967'):ED,
 ('alessi','Barklamp'):LAM,
 ('seletti','Double Sense'):ING,('seletti','Love Banana'):ING,('seletti','Sending (sagome di animali)'):VAR,('seletti','Burnt Carpet'):VAR,('seletti','Dondi copripiumino'):VAR,
 ('seletti','Dondi federe'):VAR,('seletti','Dondi lenzuola'):VAR,('seletti','Dondi pareo'):VAR,('seletti','Aquart Shower'):VAR,('seletti','SUPERCLOSET'):LIB,('seletti','Toiletpaper Sofa Tray'):TAV,
 ('seletti','Toiletpaper divano modulare'):SED,('seletti','Space Rocks Shelf'):LIB,('seletti','Surplus Storage System'):LIB,('seletti','Memorabilia Mvsevm'):ED,('seletti','Wunderkammer'):ED,('seletti','KINTSUGI HEAD'):ED}
def cat_danese(b,it):
    n=it['n'];sc=it['cat'] or ['']
    if (b,n) in MANO: return MANO[(b,n)]
    if b=='qeeboo': return sc[0]  # Qeeboo: categoria Danese già scelta a mano in qeeboo.py
    if b=='fornasetti': return FORN.get(n,VAR)
    for rx,c in RULES:
        if re.search(rx,n,re.I): return c
    if b in PRI: sc=sorted(sc,key=lambda c:PRI[b].index(c) if c in PRI[b] else 99)
    for c in sc:
        t=SITE.get(b,{}).get(c)
        if t=='FURN': return LIB if STOR.search(n) else SED
        if t=='FURN?':
            if FURN.search(n): return SED
            continue
        if t: return t
    if STOR.search(n): return LIB
    if FURN.search(n): return SED
    return VAR
