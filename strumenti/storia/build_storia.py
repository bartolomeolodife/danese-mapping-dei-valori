# Rigenera storia.html: copia della pagina history di danesemilano.com (testi, foto e disposizione
# delle caselle del sito desktop, rilevate il 1/12/2026 in history_desktop.json). Lanciare dalla radice del repo.
import json,re,html,os
V=json.load(open('strumenti/storia/history_desktop.json'))
TIT={'/it/history':('Intro','Introduzione'),'/it/history_1957_1969':('1957|1969','1957—1969'),'/it/history_1970_1979':('1970|1979','1970—1979'),'/it/history_1980_1989':('1980|1989','1980—1989'),'/it/history_1990_1999':('1990|1999','1990—1999'),'/it/history_2000_2009':('2000|2009','2000—2009'),'/it/history_2010_2016':('2010|2016','2010—2016'),'/it/history_2017':('2017|...','2017—...')}
def clean(h):
    h=re.sub(r'<(?!/?sup)[^>]+>','',h);return h.strip()
P=[]
for pg in V:
    tick,title=TIT[pg['u']]
    cells=[]
    intro=None
    for c in pg['cells']:
        if c['k']=='txt' and 'zeroPaddingLeft' in c.get('cls',''): intro=clean(c['html']);continue
        if c['k']=='img':
            n=os.path.basename(c['src'])[:-4].lstrip('_')
            cells.append({'k':'img','f':f'storia/img/h{n}.jpg','x':c['x'],'y':c['y'],'w':c['w'],'h':c['h']})
        else:
            cl=c.get('cls','');al='end' if 'bottom' in cl else 'center' if 'center' in cl else 'start'
            cells.append({'k':'txt','tx':clean(c['html']),'x':c['x'],'y':c['y'],'w':c['w'],'h':c['h'],'al':al})
    lines=[{'x':b['x'],'y':b['y'],'w':b['w'],'h':b['h'],'r':b['br']=='1px','b':b['bb']=='1px'} for b in pg['boxes'] if b['br']=='1px' or b['bb']=='1px']
    P.append({'u':'https://www.danesemilano.com'+pg['u'],'tick':tick,'title':title,'intro':intro,'W':pg['W'],'cells':cells,'lines':lines})
tpl=open('strumenti/storia/storia_tpl.html').read()
open('storia.html','w').write(tpl.replace('%%DATA%%',json.dumps(P,ensure_ascii=False)))
print('ok',len(P))
