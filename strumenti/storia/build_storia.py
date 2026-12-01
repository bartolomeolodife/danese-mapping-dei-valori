import json,re,html,markdown
R=''
B=R+'dati/book/'
esc=html.escape
def md(s): 
    h=markdown.markdown(s,extensions=['tables'])
    return re.sub(r'<a href="([^"]+)">',r'<a href="\1" target="_blank" rel="noopener">',h)
def inline(s):
    h=markdown.markdown(s);h=re.sub(r'^<p>|</p>$','',h.strip())
    return re.sub(r'<a href="([^"]+)">',r'<a href="\1" target="_blank" rel="noopener">',h)
t1=open(B+'1. Storia.txt').read()
lines=t1.split('\n')
lead=lines[2].strip()
rows=[]
for l in lines:
    if l.startswith('| ') and not l.startswith('| Anno') and not l.startswith('| ---'):
        c=[x.strip() for x in l.strip().strip('|').split(' | ')]
        while len(c)<3:c.append('')
        rows.append(c)
disacc=[l for l in lines if l.startswith('**Fonti in disaccordo')][0]
lettura=[l for l in lines if l.startswith('**L.**')][0]
# periods
P=[('intro','intro',''),('1948','1948','1956'),('1957','1957','1969'),('1970','1970','1979'),('1980','1980','1989'),('1990','1990','1999'),('2000','2000','2016'),('2017','2017','oggi')]
def per(y):
    m=re.search(r'(\d{4})',y);n=int(m.group(1))
    return '1948' if n<1957 else '1957' if n<1970 else '1970' if n<1980 else '1980' if n<1990 else '1990' if n<2000 else '2000' if n<2017 else '2017'
byP={}
for r in rows: byP.setdefault(per(r[0]),[]).append(r)
mob=json.load(open('strumenti/storia/mobile.json'))
site={}
for pg in mob:
    k={'/it/history':'intro','/it/history_1957_1969':'1957','/it/history_1970_1979':'1970','/it/history_1980_1989':'1980','/it/history_1990_1999':'1990','/it/history_2000_2009':'2000a','/it/history_2010_2016':'2000b','/it/history_2017':'2017'}[pg['u']]
    intro=pg['boxes'][0]['t']; intro=re.sub(r'^(Introduzione|\d{4}—(\d{4}|\.\.\.))\s*','',intro)
    caps=[];seen=set()
    for b in pg['boxes'][1:]:
        if b['t'] and b['t'] not in seen: seen.add(b['t']);caps.append(b['t'])
    site[k]={'u':'https://www.danesemilano.com'+pg['u'],'intro':intro,'caps':caps}
# image -> caption (checked visually against danesemilano.com)
IMG={'intro':[(1,'Sin dagli esordi il packaging dell’azienda è pensato per valorizzare l’essenzialità e la cura dei progetti.'),(2,'Cubo, Bruno Munari, 1957. Posacenere.'),(4,'Cubo, Bruno Munari, 1957. Posacenere.'),(3,'Bilancia, Enzo Mari, 1959. Calendario perpetuo da muro.'),(5,'Camicia, Enzo Mari, 1961. Vaso.'),(6,'16 animali, Enzo Mari, 1957. Puzzle.')],
 '1957':[(7,'Falkland, Bruno Munari, 1964. Lampada a sospensione e da terra.'),(8,'Lampada esagonale, Bruno Munari, 1959. Lampada a sospensione.'),(9,'Lampada esagonale, Bruno Munari, 1959.'),(11,'Bambù, Enzo Mari, 1968–1969. Vasi. Rieditati nel 2015.'),(12,'Lampedusa, Enzo Mari, 1967. Portamatite. Rieditato nel 2015.'),(13,'Timor, Enzo Mari. Calendario perpetuo (il sito Danese scrive 1976).'),(14,'Ireland, Bruno Munari, 1970. Cornice.'),(15,'Formosa, Enzo Mari, 1963. Calendario perpetuo da muro.'),(16,'Barbados, Angelo Mangiarotti, 1964. Posacenere.'),(17,'Barbados, Angelo Mangiarotti, 1964.')],
 '1970':[(19,None),(20,None),(21,None),(22,None),(23,None),(24,None),(25,None),(26,None),(30,None),(31,'Tra il 1973 e il 1974 la rete dei monomarca arriva in Giappone: a Nagoya un edificio con il logo di Meneguzzo in facciata.')],
 '1980':[(34,'Brochure per l’MSA Trade Show, 1984: il mercato nordamericano diventa strategico.'),(35,None),(36,None),(37,'1981, personale di Enzo Mari all’Istituto Italiano di Cultura di Kyoto.'),(38,'1981, Kyoto: la produzione ceramica di Danese firmata da Mari.'),(39,None),(40,None)],
 '1990':[(42,None),(43,None),(44,None)],
 '2000':[(45,'Carlotta de Bevilacqua con la lampada Ina; dietro, i «Simboli Sinsemantici» di Enzo Mari.'),(46,'Dagli anni 2000 il piano −1 della sede è un laboratorio di prototipazione.'),(47,'Enzo Mari e Carlotta de Bevilacqua.'),(48,'Sami Rintala con Carlotta de Bevilacqua a Villa Danese.'),(49,'Francisco Gomez Paz.'),(50,'Le produzioni di Matali Crasset caratterizzano il catalogo di questi anni.'),(51,'Naoto Fukasawa a Villa Danese.'),(52,'Elliott Erwitt e «Cane», bastone con luce e segnalatore acustico.'),(53,'Elliott Erwitt; per Danese realizza una campagna di comunicazione.'),(54,'Ross Lovegrove con Carlotta de Bevilacqua.'),(55,'Il giardino di Villa Danese, via Canova, durante il Salone del Mobile.'),(56,'Carlotta de Bevilacqua con Matali Crasset e Ross Lovegrove.')],
 '2017':[(57,None),(58,None),(59,None),(60,None),(61,None),(62,None),(63,None),(64,None),(65,None)]}
import os
def imgs(k):
    out=[]
    for n,c in IMG.get(k,[]):
        if os.path.exists(R+f'storia/img/h{n}.jpg'): out.append((n,c))
    return out
SITEK={'intro':['intro'],'1957':['1957'],'1970':['1970'],'1980':['1980'],'1990':['1990'],'2000':['2000a','2000b'],'2017':['2017']}
panels=[]
for key,a,b in P:
    h=f'<section class="per" id="p{key}" data-k="{key}"><h2 class="ph">{"Introduzione" if key=="intro" else a+"—"+b}</h2>'
    if key=='intro':
        h+=f'<p class="big">{esc(lead)}</p>'
        h+=f'<p class="lett"><span class="rl">L</span>{inline(lettura.replace("**L.**","").strip())}</p>'
        h+=f'<p class="dis">{inline(disacc)}</p>'
    else:
        h+='<table class="tl"><tr><th>anno</th><th>Danese</th><th>nel frattempo</th></tr>'+''.join(f'<tr><td class="y">{esc(r[0])}</td><td>{inline(r[1])}</td><td class="g">{inline(r[2])}</td></tr>' for r in byP.get(key,[]))+'</table>'
    for sk in SITEK.get(key,[]):
        s=site[sk];lab={'2000a':'2000—2009','2000b':'2010—2016'}.get(sk,'')
        h+=f'<div class="dal"><p class="dlab"><span class="rl">R</span>Così lo racconta Danese{(" ("+lab+")") if lab else ""}: <a href="{s["u"]}" target="_blank" rel="noopener">{s["u"].replace("https://www.","")}</a></p><blockquote>{esc(s["intro"])}</blockquote>'
        im=[x for x in imgs(key) if (sk!='2000a' or x[0]<50) and (sk!='2000b' or x[0]>=50)]
        named=[x for x in im if x[1]];unnamed=[x for x in im if not x[1]]
        for n,c in named:
            h+=f'<div class="row"><p class="cap">{esc(c)}</p><figure><img src="storia/img/h{n}.jpg" alt="{esc(c)}" loading="lazy"></figure></div>'
        if unnamed:
            usedcaps={c for _,c in named}
            caps=[c for c in s['caps'] if not any(c[:25] in (u or '') for u in usedcaps)]
            h+='<div class="row grp"><div class="cap">'+''.join(f'<p>{esc(c)}</p>' for c in caps)+'</div><div class="gal">'+''.join(f'<figure><img src="storia/img/h{n}.jpg" alt="foto dal sito Danese, {a}–{b}" loading="lazy"></figure>' for n,_ in unnamed)+'</div></div>'
        h+='</div>'
    h+='</section>'
    panels.append(h)
ticks=''.join(f'<button class="tk" data-k="{k}"><span class="a">{a if k!="intro" else "intro"}</span><i></i><span class="b">{b}</span></button>' for k,a,b in P)
# other sections
def sec(fn,num):
    t=open(B+fn).read();t=re.sub(r'^## [^\n]+\n','',t)
    t=t.replace('**L.**','<span class="rl">L</span>')
    t=re.sub(r'\(L\)','<span class="rl">L</span>',t)
    return md(t)
s2=sec('2. Chi è Danese persone e modello.txt',2)
s3=sec('3. Proprietà e partnership.txt',3)
s3b=sec('3 bis. La svolta del 2017 come Ron Gilad ha cambiato il catalogo.txt','3bis')
icons=json.load(open('strumenti/storia/icone.json'))
ic=''.join(f'''<article class="ic"><figure><img src="storia/img/{x["img"]}.jpg" alt="{esc(x["n"])}" loading="lazy"></figure><h3>{esc(x["n"])}</h3><p class="m">{esc(x["meta"])}</p><p class="mat">{esc(x["mat"])}</p><dl><dt>contesto</dt><dd>{esc(x["contesto"])}</dd><dt>innovazione</dt><dd>{esc(x["innov"])}</dd><dt>musei</dt><dd>{esc(x["musei"])}</dd><dt>oggi</dt><dd>{esc(x["oggi"])}</dd></dl><p class="src">{esc(x["fonti"])}</p></article>''' for x in icons['items'])
tpl=open('strumenti/storia/storia_tpl.html').read()
out=tpl.replace('%%TICKS%%',ticks).replace('%%PANELS%%','\n'.join(panels)).replace('%%S2%%',s2).replace('%%S3%%',s3).replace('%%S3B%%',s3b).replace('%%ICONE%%',ic).replace('%%ICLEAD%%',icons['lead']).replace('%%ICL%%',icons['lettura']).replace('%%ICSRC%%',esc(icons['fonti']))
open(R+'storia.html','w').write(out)
print('ok',len(out))
