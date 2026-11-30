# Seletti: voti U P C L per famiglia (418 famiglie, seletti.it 27/11/2026), versione v2 con la pratica tarata su Danese.
# Legge fam2.json (famiglie raccolte dalle collezioni Shopify di seletti.it); scrive seletti.json.
# I voti finiti sono già in data.json: lo script serve per vedere e rifare le scelte (fusioni, voti per linea, eccezioni).
# Seletti: famiglie e voti U P C L (0-3), stessa lettura delle tavole Danese.
# famiglia = stessa linea (stessa descrizione sul sito) + stesso tipo di oggetto;
# motivi, colori, misure e set contati una volta.
import json, collections, re

F = {f['i']: dict(f) for f in json.load(open('fam2.json'))}

# ---------- 1. pulizia e fusioni ----------
DROP = {445}                      # Curtain Frames: ricambio
for i in DROP: F.pop(i)

MOVE = {119: 'Studio Job · Blow', 120: 'Studio Job · Blow', 233: 'Hybrid', 137: 'Marcantonio',
        129: 'Marcantonio', 27: 'Codalunga · Vascellari', 392: 'Altre collezioni',
        355: 'Alessandro Zambelli', 387: 'Alessandro Zambelli', 388: 'Alessandro Zambelli',
        389: 'Alessandro Zambelli', 391: 'Alessandro Zambelli'}
for i, c in MOVE.items(): F[i]['coll'] = c

MERGE = [  # (famiglia che resta, [famiglie fuse], nome)
    (2, [4], 'BIC Lamp'), (21, [22, 23], 'Rug ©GG x Seletti'), (171, [172], 'Snarkitecture decorazioni'),
    (341, [342], 'Love Is a Verb'), (18, [312], 'Canopie'), (35, [36], 'Candle holder'),
    (109, [110, 111], 'Smartravel bag'), (190, [120], 'Industry Collection armchair'),
    (192, [119], 'Industry Collection table'), (121, [122], 'Hotlight'), (167, [168, 170], 'TablËË posate in legno'),
    (197, [198, 199], 'Lighthink Box'), (153, [250], 'Glass from Sonny bicchieri'),
    (194, [195, 355, 387, 388, 389, 391], 'Linea LED'), (410, [482], '(R)evolution Led'),
    (392, [393], 'Teacup Tarin'), (454, [457], 'Meltdown set tè e caffè'), (231, [233], 'Hybrid Fruit Bowl'),
    (24, [306], 'The Monkey Lamp'), (92, [93], 'Vitamin candeliere'), (105, [519], 'Innerglow'),
    (299, [81], 'Love in Bloom vaso'), (311, [313], 'Jurassic Lamp'), (316, [317, 344, 354], 'Memorabilia Mvsevm'),
    (329, [337, 352, 425, 137], 'My Little (lampade-diorama)'), (382, [512], 'Moon Lamp'),
    (481, [483], 'Chameleon Lamp'), (328, [345], 'Hangers'), (13, [68], 'Magna Graecia decorazione da parete'),
    (14, [522], 'Magna Graecia sgabello'), (161, [15], 'Terracotta Vase'), (435, [521, 473], 'Magna Graecia statue'),
    (87, [308, 309, 359], 'Toiletpaper Cushion'),
    (489, [490, 491, 492, 493, 494, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510], 'Toiletpaper divano modulare'),
    (294, [295, 296], 'Toiletpaper Candle'), (356, [357, 358, 375], 'Toiletpaper Facemask'), (365, [366], 'Toiletpaper Pouch'),
    (180, [181, 182, 421, 422], 'Toiletpaper Beauty corpo'), (419, [420], 'Toiletpaper Travel Kit'),
    (460, [461], 'Toiletpaper Mat'), (40, [41], 'Toiletpaper Jewels'), (29, [30], 'Melt-D candle'),
    (71, [72, 73], 'Classics on Acid vaso'), (74, [75], 'Classics on Acid spezie e condimenti'),
    (157, [412], 'Cosmic Diner Meteorite glass'), (255, [326], 'Cosmic Diner Starman Vase'),
    (264, [265], 'Machine Collection piatti'), (266, [267], 'Machine Collection ciotole'),
    (274, [321], 'Wunderkammer'), (275, [276], 'Party Animal glass'), (300, [301, 302], 'Surplus Storage System'),
    (322, [323, 324], 'Metal Candle'), (107, [124], 'Street Lamp'), (134, [278, 327], 'Banana Lamp'),
    (288, [289, 292], 'Blow cuscini (cetriolo, pomodoro)'), (200, [201, 202, 205], 'Crystaled'),
    (160, [386, 478, 480], 'Daily Glow'), (476, [479, 429], 'Codalunga LED'), (394, [428], 'Codalunga Mirror'),
    (164, [7], 'Love Hurts You'), (77, [78], 'Hybrid spezie e condimenti'), (228, [398], 'Hybrid bicchieri'),
    (404, [156], "CUT 'N PASTE Pendant Lamp"), (89, [96], 'Brain Wash'),
]
for keep, others, name in MERGE:
    for o in others:
        F[keep]['n'] += F[o]['n']; F.pop(o)
    F[keep]['name'] = name

RENAME = {25: 'Seletti x Okkia occhiali', 175: 'Toiletpaper Glass Candle', 136: 'Metalvetica', 135: 'Vegaz',
          215: 'Memorabilia (Zambelli)', 409: 'Lvdis', 87: 'Toiletpaper Cushion', 1: 'Canopie addobbi',
          57: 'Dondi pareo', 58: 'Dondi grembiule', 59: 'Dondi set cucina', 60: 'Dondi strofinacci', 61: 'Dondi tovagliette',
          62: 'Dondi runner', 63: 'Dondi tovaglia', 64: 'Dondi cuscino', 65: 'Dondi lenzuola', 66: 'Dondi copripiumino',
          67: 'Dondi federe', 270: 'Sending (sagome di animali)', 405: 'Keys (Power, Passion, Freedom)',
          274: 'Wunderkammer', 358: 'Toiletpaper Facemask'}
for i, n in RENAME.items():
    if i in F: F[i]['name'] = n

# ---------- 2. tipo di oggetto -> pratica ----------
def objtype(f):
    t = (f['name'] + ' ' + f['titles']).lower(); n = f['noun']
    if re.search(r'candle holder|candlestick|candelab|candeliere', t): return 'portacandele'
    if re.search(r'\bcandle', t) and 'holder' not in t: return 'candela'
    if re.search(r'lamp|light|led|chandelier|holder ceiling|lampshade|hotlight|lighthink|crystaled|daily glow|innerglow|dreamlike|my little|vegaz|superlinea|cupolone|floralia|sagra|voyeur|desert sunrise|wonder|abatjour|starman|jobby|cappello|philo', t) or n in ('lighting',):
        return 'luce'
    if n in ('mirror',) or 'mirror' in t: return 'specchio'
    if n in ('vase',) or 'vase' in t or 'amphora' in t: return 'vaso'
    if n in ('cushion', 'pillow', 'rug', 'carpet', 'mat', 'bath mat', 'curtain', 'basket') or 'rug' in t: return 'tessile casa'
    if n in ('tablecloth', 'table runner', 'tablemat', 'placemat', 'apron', 'kitchen set', 'towel', 'pareo', 'bed', 'duvet') or 'pillowcase' in t: return 'tessile uso'
    if n in ('plate', 'dinner plate', 'soup plate', 'dessert plate', 'bread plate', 'fruit plate', 'bowl', 'salad bowl', 'fruit bowl', 'sugar bowl',
             'cup', 'coffee cup', 'tea cup', 'teacup', 'mug', 'glass', 'drinking glass', 'water glass', 'wine glass', 'cutlery', 'fork', 'knife', 'spoon',
             'chopstick', 'teapot', 'tea pot', 'tea set', 'jug', 'carafe', 'seasoning', 'spices', 'salt', 'tray', 'cake stand', 'bread basket',
             'tableware', 'container', 'can', 'can lid', 'jar') or re.search(r'cellar|stirrer|keytlery|multidish|i-wares|seikantai|monsters', t):
        return 'tavola'
    if n in ('bottle',) or 'thermal' in t: return 'tavola'
    if n in ('chair', 'folding chair', 'deck chair', 'deckchair', 'poolbed', 'armchair', 'sofa', 'stool', 'table', 'side table', 'shelf',
             'cabinet', 'nightstand', 'screen', 'pouf', 'furniture') or re.search(r'super(stool|lounge|side|coffee|table|square|shelf|cabinet|closet|screen|bench|bed|chair)|drawers|wardrobe|divano', t):
        return 'arredo'
    if n in ('bag', 'shopper', 'case', 'beauty case', 'notebook', 'gloves', 'soap', 'shampoo', 'shower gel', 'diffuser', 'hanger', 'umbrella', 'kennel', 'dustbin') \
       or re.search(r'facemask|sunglasses|okkia|travel kit|pouch|beauty|hot water|smartravel|cutter|vege-table|birdcage|twitable|shower|baby chair|boxe', t):
        return 'uso persona/casa'
    if re.search(r'statue|bust|head|mvsevm|memorabilia|wunderkammer|art toy|love hurts|burning love|plastic peace|blue bear|too much sauce|skull|horn|melted heart|keys|lucky temple|axe|love is a verb|crystalbootie|giant|sending', t) or n in ('statue', 'bust', 'head', 'collectibles'):
        return 'scultura'
    if n in ('ornament', 'decoration', 'earrings', 'necklace', 'piggy bank') or re.search(r'snarkitecture|jewels|nail|adesivi|bell|wall decoration|decorazione', t):
        return 'decoro'
    if n in ('ashtray',) or re.search(r'ashtray|smoker|holy smokes', t): return 'posacenere'
    if n in ('box', 'frame', 'photo frame', 'clock') or re.search(r'surplus|box|frame|clock|lvdis', t): return 'contenitore/varie'
    return 'oggetto'

PBASE = {'tavola': 3, 'tessile uso': 3, 'arredo': 3, 'uso persona/casa': 3, 'luce': 2, 'specchio': 2, 'vaso': 2,
         'tessile casa': 2, 'portacandele': 2, 'candela': 2, 'posacenere': 2, 'contenitore/varie': 2,
         'decoro': 1, 'scultura': 0, 'oggetto': 1}


SCULT_LAMP = r'(Monkey|Mouse Lamp|Bird Lamp|PARROT|Sparrow|Chameleon|Jurassic|Rio Lamp|Peacock|Robot Lamp|Heart Lamp|Vitamin|Banana Lamp|Jobby|Gummy|Bad Guy|liar|Grace Lamp|Discobolux|Cupid|Circus AbatJour|Wonder|Daily Glow|Love is a verb lamp|Las Vegas|Diver Lamp|Nuvola|BIC Lamp|With Me|My Secret Place|Moon Lamp|Moon Holder|Bugia|Sidonia|Street Lamp|Roswell|Blow Led|Led Lamp Tongue|Dreamlike|Innerglow|BOSCO|Cactus|Desert Sunrise|Leaf Light|Suite Window|Fingers Holder|Flashing Starman|Magna Graecia Lamp|Hotel Voyeur|HOTEL VOYEUR|Toiletpaper Table Lamp|Cupolone|Monkey Lampshade|Sparrow Chandelier|Monkey Chandelier)'
TOOL = r'(TablËË|Glass from Sonny|Industry Collection|Baby Chair|Smartravel|Toiletpaper Beauty corpo|Toiletpaper Facemask|Seletti x Okkia|Thermal Bottle|Kennel|Ceramic bowl PETS|UMBRELLA|Milo Umbrella|Aquart|Boxitalia|LUCKY GLOVES|Hot water bag|Philo|C-Holder|T - Holder|Dondi (grembiule|set cucina|strofinacci|tovagliette|runner|tovaglia|lenzuola|copripiumino|federe|pareo)|Notebook|Toiletpaper Travel Kit)'
def recal(f, ot, P):
    n = f['name']
    if re.search(TOOL, n): return 3 if P >= 2 else P
    if ot == 'luce' and re.search(SCULT_LAMP, n) and P == 2: return 1
    if ot == 'vaso' and not re.search(r'Terracotta Vase', n) and P == 2: return 1
    if ot in ('tavola', 'arredo', 'uso persona/casa', 'tessile uso') and P == 3: return 2
    return P

# ---------- 3. linea -> utopica, critica, ludica ----------
LINE = {  # coll: (U, C, L)
    'Toiletpaper': (1, 0, 3), 'Diesel Living': (1, 0, 3), 'Studio Job · Blow': (1, 0, 3), 'Marcantonio': (1, 0, 3),
    'Hybrid': (2, 0, 2), 'Kintsugi': (2, 0, 2), 'Estetico Quotidiano': (2, 2, 2), 'Antonio Aricò': (2, 1, 2),
    'Superfurniture': (1, 0, 2), 'Dondi': (0, 0, 2), 'Uto Balmoral': (1, 0, 3), 'Codalunga · Vascellari': (2, 0, 3),
    'Gianpiero · art toys': (1, 0, 3), 'Elena Cutolo': (1, 0, 3), 'Letters': (1, 0, 2), 'Alessandro Zambelli': (1, 0, 3),
    'Memorabilia': (2, 0, 3), 'Altre collezioni': (1, 0, 3), 'Fuori collezione': (1, 0, 2),
}

# eccezioni lette dalla scheda: regex sul nome -> dict di voti fissati
OVR = [
    # utopica 2: un tema di senso (relazione, identità, cura), non solo un riferimento
    (r'^With Me', dict(U=2)), (r'^Love in Bloom', dict(U=2)), (r'^Keys', dict(U=2)),
    (r'^Sending', dict(U=2, C=2, L=2, P=1)),                  # materiali di recupero, rapporto uomo-natura
    (r'^Burnt Carpet', dict(U=2, L=2)), (r'^Love Is a Verb', dict(U=2, L=2)), (r'^Plastic Peace', dict(U=2)),
    (r'^Brain Wash', dict(U=2)), (r'^Rug ©GG', dict(U=2, L=1)), (r'^Lighthink', dict(U=2, P=1)),
    (r'^Liberty Mirror', dict(U=2)),
    # utopica 0: nessun riferimento, solo oggetto
    (r'^(Linea LED|Crystaled|C-Holder|T - Holder|Philo|Cappello|Candle holder|UMBRELLA|Smartravel|TablËË|Glass from Sonny|Turn Table|Twist Lamp|La Palma|Superlinea|Supercurve|\(R\)evolution|Egg of Columbus|Party Animal|Frame It|Comfy|Botanical Diva|Twitable)', dict(U=0)),
    # critica
    (r'^On-Off', dict(C=3, L=2, U=1)),                           # carta riciclata tagliata e piegata
    (r'^Toiletpaper Mat', dict(C=2)),                            # 100% bottiglie di plastica riciclate
    (r'^(C-Holder|T - Holder|Philo)', dict(C=2, L=1)),          # semilavorati: portalampada, cavo
    (r'^TablËË', dict(C=2, L=1)), (r'^Linea LED', dict(C=1, L=2)), (r'^Cappello', dict(C=1, L=1)),
    (r'^Industry Collection', dict(C=1)), (r'^(Toiletpaper Facemask|Thermal Bottle)', dict(C=1)),
    (r'^(Social Smoker|Piece of me|Milk Stool)', dict(C=1)),     # doppio uso dichiarato
    (r"^CUT 'N PASTE", dict(C=1)), (r'^Aquart', dict(C=1, L=1)), (r'^Candle holder', dict(C=1, L=1)),
    # ludica più bassa
    (r'^(Smartravel|Twitable|UMBRELLA|Glass from Sonny|Turn Table|Baby Chair)', dict(L=1)),
    (r'^(Seletti x Okkia|Toiletpaper Beauty|Egg of Columbus|Twist Lamp|La Palma|Superlinea|Crystaled|Comfy|Botanical Diva|Multilamp|I-WARES|Multidish|Flirty Glow|Newlithic)', dict(L=2)),
    # pratica letta caso per caso
    (r'^(Hotlight|My Little|Codalunga LED|Flashing Starman|Vegaz|\(R\)evolution|Lighthink|Desert Sunrise|HOTEL VOYEUR|Wonder|Jobby)', dict(P=1)),
    (r'^(Metalvetica|Canopie addobbi|Snarkitecture|Toiletpaper Jewels|Magna Graecia decorazione)', dict(P=1)),
    (r'^(Canopie)$', dict(P=2)), (r'^Lvdis', dict(P=2)), (r'^Hangers', dict(P=3)), (r'^Kintsugi Piggy', dict(P=1)),
    (r'^(Love in Bloom Giant|Memorabilia|Wunderkammer|Love Hurts|Burning Love|Plastic Peace|Blue Bear|Too Much Sauce|Skull Kintsugi|Kintsugy Lucky|KINTSUGI HEAD|Lucky Temple|The Axe|Melted Heart|Magna Graecia statue|Magna Graecia Terracotta B|CRYSTALBOOTIE|Love Is a Verb)', dict(P=0)),
    (r'^Social Smoker', dict(P=2)), (r'^Vitamin', dict()),
    # tipi corretti a mano
    (r'^(Velaschino|Love in Bloom Kintsugi)', dict(P=2)), (r'^Palace Fontana', dict(P=2)),
    (r'^(Cosmic Diner Lunar Hard|Flower Attitude|Burlesque)', dict(P=2)), (r'^My Secret Place', dict(P=2)),
    (r'^Piece of me', dict(P=2)),
    # senza collezione ma ironici quanto il resto del catalogo
    (r'^(Hotlight|Meltdown|Keytlery|Vege-Table|Kennel PETS|Ceramic bowl PETS|The Axe|ELLE|HOTEL VOYEUR|Fingers|Velaschino|Nails|Burlesque|Desert Sunrise)', dict(L=3)),
    (r'^Vege-Table', dict(U=0)), (r'^(Baby Chair|Boxitalia)', dict(U=1)),
]

out = []
for i, f in sorted(F.items()):
    ot = objtype(f)
    U, C, L = LINE[f['coll']]; P = PBASE[ot]
    v = dict(U=U, P=P, C=C, L=L)
    for rx, d in OVR:
        if re.search(rx, f['name']): v.update(d)
    # --- taratura della pratica sulle tavole Danese (P3 = attrezzo, P2 = uso e forma insieme, P1 = uso nominale) ---
    v['P'] = recal(f, ot, v['P'])
    f.update(v); f['ot'] = ot
    f['x'] = v['L'] - v['C']; f['y'] = v['U'] - v['P']
    out.append(f)

MAIN = ['Toiletpaper', 'Diesel Living', 'Marcantonio', 'Studio Job · Blow', 'Hybrid', 'Kintsugi', 'Estetico Quotidiano',
        'Superfurniture', 'Antonio Aricò']
for f in out:
    f['g'] = f['coll'] if f['coll'] in MAIN else ('Senza collezione' if f['coll'] == 'Fuori collezione' else 'Altre collezioni')

json.dump(out, open('seletti.json', 'w'), ensure_ascii=False, indent=0)
q = lambda f: 'sugli assi' if f['x'] == 0 or f['y'] == 0 else ('progetto' if f['y'] > 0 and f['x'] > 0 else 'missione' if f['y'] > 0 else 'euforia' if f['x'] > 0 else 'informazione')
print('famiglie', len(out), 'schede', sum(f['n'] for f in out))
print(collections.Counter(q(f) for f in out))
print(collections.Counter(f['g'] for f in out).most_common())
print(sorted(collections.Counter((f['x'], f['y']) for f in out).items(), key=lambda e: -e[1]))
print(collections.Counter(f['ot'] for f in out))
