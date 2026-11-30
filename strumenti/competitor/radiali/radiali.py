# Grafici radiali dei prezzi d'ingresso (Danese + competitor) per categoria Danese e per area del quadrato.
# Uno per categoria (8) e uno per area (9). SVG -> PNG con Chromium. Dati: competitor_prezzi.json, prezzi.json (30/11/2026).
import json,math,os,statistics as S,asyncio
# font: lanciare `npm pack @fontsource/archivo && tar xzf fontsource-archivo-*.tgz` nella cartella corrente; gli svg vanno in ./svg
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')+'/'
J=json.load(open(R+'competitor_prezzi.json'));P=json.load(open(R+'prezzi.json'))
OUT=R+'competitor/radiali';os.makedirs(OUT,exist_ok=True);os.makedirs('svg',exist_ok=True)
CATS=[c['categoria'] for c in P['categorie']]
PAL=['#000000','#f0b400','#d7261e','#1f4fa3','#2e8b57','#7B5EA7','#8B5A2B','#e8772e']
CCOL={c['categoria']:PAL[i] for i,c in enumerate(sorted(P['categorie'],key=lambda c:(-c['n'],c['categoria'])))}
ZONE=[('utopica','prevale l’utopica',(0,1)),('progetto','utopica + ludica',(1,1)),('ludica','prevale la ludica',(1,0)),('euforia','ludica + pratica',(1,-1)),
 ('pratica','prevale la pratica',(0,-1)),('informazione','pratica + critica',(-1,-1)),('critica','prevale la critica',(-1,0)),('missione','utopica + critica',(-1,1)),('centro','nessun valore prevale',(0,0))]
ZCOL={'utopica':'#1f4fa3','progetto':'#c99700','ludica':'#d7261e','euforia':'#2e8b57','pratica':'#7B5EA7','informazione':'#e8772e','critica':'#0e8fa8','missione':'#E8426A','centro':'#777777'}
band=lambda v:1 if v>=2 else -1 if v<=-2 else 0
zona=lambda x,y:next(z[0] for z in ZONE if z[2]==(band(x),band(y)))
# righe: Danese + competitor
ROWS=[dict(id='danese',name='Danese Milano',col='#000000',items=[dict(prezzo=p['prezzo'],cd=p['categoria'],x=p['x'],y=p['y']) for p in P['prodotti']])]
for a in J['aziende']: ROWS.append(dict(id=a['id'],name=a['name'],col=a['col'],items=[dict(prezzo=i['prezzo'],cd=i['cd'],x=i['x'],y=i['y']) for i in a['items']]))
def th(v):return f"{round(v):,}".replace(',','.')
def esc(s):return s.replace('&','&amp;').replace('<','&lt;')
W,H=1600,1640;cx,cy=880,840;RO=600;GAP=52;SWEEP=270
def pt(r,t):a=math.radians(t);return cx+r*math.sin(a),cy-r*math.cos(a)
def arc(r,t0,t1):
    x0,y0=pt(r,t0);x1,y1=pt(r,t1);return f'M{x0:.2f},{y0:.2f} A{r},{r} 0 {1 if t1-t0>180 else 0} 1 {x1:.2f},{y1:.2f}'
def glyph(x,y,d,col,S=120):
    u=S/7;Rr=[(0,2),(2,5),(5,7)];cxr=Rr[d[0]+1];cyr=Rr[1-d[1]]
    return (f'<g transform="translate({x-S/2},{y-S/2})"><rect width="{S}" height="{S}" fill="#fff" stroke="#000" stroke-width="2"/>'
      f'<line x1="{S/2}" y1="0" x2="{S/2}" y2="{S}" stroke="#bbb" stroke-width="1.5"/><line x1="0" y1="{S/2}" x2="{S}" y2="{S/2}" stroke="#bbb" stroke-width="1.5"/>'
      f'<rect fill="{col}" x="{cxr[0]*u}" y="{cyr[0]*u}" width="{(cxr[1]-cxr[0])*u}" height="{(cyr[1]-cyr[0])*u}"/></g>')
def chart(title,kicker,sub,groups,centre):
    mx=max([max(g) for g in groups if g] or [0])
    step=next(s for s in [10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000] if math.ceil(mx/s)<=16)
    M=math.ceil(mx/step)*step or step
    T=lambda v:v/M*SWEEP
    s=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Archivo">',f'<rect width="{W}" height="{H}" fill="#fff"/>']
    # titolo
    s.append(f'<text x="70" y="92" font-size="20" font-weight="700" fill="#464646" letter-spacing="1.5">{esc(kicker.upper())}</text>')
    s.append(f'<text x="68" y="150" font-size="58" font-weight="700">{esc(title)}</text>')
    if sub:s.append(f'<text x="70" y="188" font-size="22" fill="#464646">{esc(sub)}</text>')
    rr=[RO-i*GAP for i in range(len(ROWS))];rin=rr[-1]
    # anelli di base, assi 0° e 270°
    for r in rr: s.append(f'<path d="{arc(r,0,SWEEP)}" fill="none" stroke="#000" stroke-width="1.2"/>')
    s.append(f'<line x1="{cx}" y1="{cy-RO-34}" x2="{cx}" y2="{cy-rin}" stroke="#000" stroke-width="1.2"/>')
    s.append(f'<line x1="{cx-RO-18}" y1="{cy}" x2="{cx-rin}" y2="{cy}" stroke="#000" stroke-width="1.2"/>')
    # tacche della scala, fuori dall'anello esterno
    v=0
    while v<=M+1e-6:
        t=T(v);a,b=pt(RO+16,t);c,d=pt(RO+34,t);lx,ly=pt(RO+62,t);rot=t if t<=90 else t-180
        if v>0: s.append(f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}" stroke="#000" stroke-width="1.4"/>')
        lab=th(v)+' €'
        if v==0: s.append(f'<text x="{cx+8}" y="{cy-RO-46}" font-size="20">0 €</text>')
        else: s.append(f'<text x="{lx:.1f}" y="{ly:.1f}" font-size="20" text-anchor="middle" dominant-baseline="middle" transform="rotate({rot:.2f} {lx:.1f} {ly:.1f})"{" font-weight=\"700\"" if v>=M-1e-6 else ""}>{lab}</text>')
        v+=step
    # intestazione della legenda
    xn,xc,xm=cx-206,cx-160,cx-26
    s.append(f'<text x="{xc}" y="{cy-RO-46}" font-size="18" fill="#464646" text-anchor="middle">N°</text><text x="{xm}" y="{cy-RO-46}" font-size="18" fill="#464646" text-anchor="end">mediana</text>')
    for i,(row,g) in enumerate(zip(ROWS,groups)):
        r=rr[i];y=cy-r;col=row['col'] if g else '#a0a0a0'
        fw='700' if row['id']=='danese' else '400'
        s.append(f'<text x="{xn}" y="{y+8}" font-size="25" font-weight="{fw}" text-anchor="end" fill="{"#000" if g else "#a0a0a0"}">{esc(row["name"])}</text>')
        s.append(f'<text x="{xc}" y="{y+8}" font-size="24" font-weight="700" text-anchor="middle" fill="{col}">{len(g)}</text>')
        s.append(f'<text x="{xm}" y="{y+7}" font-size="19" text-anchor="end" fill="#464646">{th(S.median(g))+" €" if g else "—"}</text>')
        if not g: continue
        # un trattino per famiglia, dentro l'anello
        for p in g:
            a,b=pt(r-11,T(p));c,d=pt(r-23,T(p));s.append(f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}" stroke="{col}" stroke-width="1.6" stroke-opacity=".6"/>')
        t0,t1=T(min(g)),T(max(g))
        if t1-t0<0.35:
            x,y2=pt(r,t0);s.append(f'<circle cx="{x:.1f}" cy="{y2:.1f}" r="7.5" fill="{col}"/>')
        else: s.append(f'<path d="{arc(r,t0,t1)}" fill="none" stroke="{col}" stroke-width="14" stroke-linecap="round"/>')
        x,y2=pt(r,T(S.median(g)));s.append(f'<circle cx="{x:.1f}" cy="{y2:.1f}" r="6.5" fill="#fff" stroke="#000" stroke-width="2.6"/>')
    s.append(centre)
    # legenda dei segni e fonti
    ly=H-118
    s.append(f'<g font-size="17" fill="#464646"><line x1="70" y1="{ly}" x2="118" y2="{ly}" stroke="#000" stroke-width="14" stroke-linecap="round"/>'
             f'<text x="134" y="{ly+6}">dalla famiglia più economica alla più cara</text>'
             f'<circle cx="530" cy="{ly}" r="6.5" fill="#fff" stroke="#000" stroke-width="2.6"/><text x="546" y="{ly+6}">mediana</text>'
             f'<line x1="660" y1="{ly-8}" x2="660" y2="{ly+8}" stroke="#000" stroke-width="1.6"/><line x1="668" y1="{ly-8}" x2="668" y2="{ly+8}" stroke="#000" stroke-width="1.6"/><text x="682" y="{ly+6}">una famiglia ciascuno</text>'
             f'<text x="930" y="{ly+6}">N° = famiglie con un prezzo · scala lineare da 0 a {th(M)} €</text></g>')
    s.append(f'<g font-size="15" fill="#464646"><text x="70" y="{H-72}">Prezzo d’ingresso: la versione più economica di ogni famiglia, IVA inclusa, in euro. Rilevato il 30/11/2026. Ogni azienda nel suo colore della pagina mappe.</text>'
             f'<text x="70" y="{H-50}">Fonti: Danese onlinestore.danesemilano.com e rivenditori; alessi.com, seletti.it, fornasetti.com, designhousestockholm.com, finnishdesignshop.it (Artek), nordicnew.nl (Vitra), shop.mohd.it (Gufram, Memphis, Meritalia).</text>'
             f'<text x="70" y="{H-28}">I prodotti dei competitor sono rimessi da noi nelle 8 categorie Danese. Mapping dei valori, Fare book Danese, ISIA Roma 2026.</text></g>')
    s.append('</svg>');return '\n'.join(s)
jobs=[]
for k,c in enumerate(CATS,1):
    gs=[sorted(i['prezzo'] for i in row['items'] if i['prezzo'] and i['cd']==c) for row in ROWS]
    sq=f'<rect x="{cx-34}" y="{cy-34}" width="68" height="68" fill="{CCOL[c]}"/>'
    SL={'Edizioni d’arte':'edizioni-arte','Accessori per la tavola':'tavola','Ingresso e spazi comuni':'ingresso','Accessori vari':'accessori-vari','Scrivania e oggetti personali':'scrivania','Lampade':'lampade','Sedute e tavoli':'sedute-tavoli','Librerie e carrelli':'librerie-carrelli'}
    jobs.append((f'categoria_{k}_{SL[c]}',chart(c,f'Prezzi per categoria · {k} di 8','Danese Milano e i competitor, prezzo d’ingresso per famiglia',gs,sq)))
for k,(z,desc,d) in enumerate(ZONE,1):
    gs=[sorted(i['prezzo'] for i in row['items'] if i['prezzo'] and zona(i['x'],i['y'])==z) for row in ROWS]
    jobs.append((f'valori_{k}_{z}',chart(z,f'Prezzi per valori del quadrato · {k} di 9',desc+' · Danese Milano e i competitor',gs,glyph(cx,cy,d,ZCOL[z]))))
FONT=open('package/files/archivo-latin-400-normal.woff2','rb').read();FONT7=open('package/files/archivo-latin-700-normal.woff2','rb').read()
import base64
css=("@font-face{font-family:Archivo;font-weight:400;src:url(data:font/woff2;base64,"+base64.b64encode(FONT).decode()+")}"
     "@font-face{font-family:Archivo;font-weight:700;src:url(data:font/woff2;base64,"+base64.b64encode(FONT7).decode()+")}body{margin:0}")
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':W,'height':H},device_scale_factor=2)
        for name,svg in jobs:
            open(f'svg/{name}.svg','w').write(svg)
            await pg.set_content(f'<html><head><style>{css}</style></head><body>{svg}</body></html>');await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(150)
            await pg.screenshot(path=f'{OUT}/{name}.png',clip={'x':0,'y':0,'width':W,'height':H})
        await b.close()
asyncio.run(main());print(len(jobs),'grafici')
