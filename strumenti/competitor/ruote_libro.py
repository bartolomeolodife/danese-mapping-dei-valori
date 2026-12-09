# Ruote dei prezzi per il libro (PDF vettoriali 318,9 × 318,9 pt, come in BOOK CONTENUTI/07 Concorrenti/ruote).
# Rifatto il 9/12/2026 leggendo i PDF del 3/12 (il generatore di allora è andato perso): stessa geometria, stessi spessori,
# stessi colori. Le scritte (N°, mediana, scala) NON sono nel PDF: le mette lo script InDesign.
#   python3 ruote_libro.py <cartella di uscita> [id ...]     es.: python3 ruote_libro.py out qeeboo generale
import json, math, os, sys, statistics as st
import cairo

R = os.path.dirname(os.path.abspath(__file__)) + '/../../'
SIZE = 318.9; CX, CY = 159.449, 165.449; R0, R1 = 112.5, 46.5
COL = {'danese': '#000000', 'alessi': '#7B5EA7', 'seletti': '#d7261e', 'fornasetti': '#7F1D2D', 'qeeboo': '#d0428a',
       'dhs': '#1f4fa3', 'artek': '#8B5A2B', 'vitra': '#E0B000', 'ird': '#2f9a5c'}
CAT = [('Accessori per la tavola', '#f0b400'), ('Accessori vari', '#1f4fa3'), ('Scrivania e oggetti personali', '#2e8b57'),
       ('Ingresso e spazi comuni', '#d7261e'), ('Sedute e tavoli', '#8B5A2B'), ('Librerie e carrelli', '#e8772e'),
       ('Lampade', '#7B5EA7'), ('Edizioni d’arte', '#000000')]
AREE = [('Ludica', '#d7261e'), ('Utopica', '#1f4fa3'), ('Pratica', '#7B5EA7'), ('Critica', '#0e8fa8'), ('Missione', '#E8426A'),
        ('Progetto', '#c99700'), ('Informazione', '#e8772e'), ('Euforia', '#2e8b57'), ('Centro', '#777777')]
ORDINE = ['alessi', 'seletti', 'fornasetti', 'qeeboo', 'dhs', 'artek', 'vitra', 'ird']
NOMI = {'alessi': 'Alessi', 'seletti': 'Seletti', 'fornasetti': 'Fornasetti', 'qeeboo': 'Qeeboo', 'dhs': 'Design House Stockholm',
        'artek': 'Artek', 'vitra': 'Vitra', 'ird': 'Italian Radical Design'}
SCALA = {'generale': 35000, 'alessi': 3000, 'seletti': 8000, 'fornasetti': 8000, 'qeeboo': 4000, 'dhs': 3000, 'artek': 7000,
         'vitra': 12000, 'ird': 35000}


def rgb(h): return tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
def mix(c, t): return tuple(v + (1 - v) * t for v in c)          # t = quanto bianco
def area(x, y):
    if abs(x) <= 1 and abs(y) <= 1: return 'Centro'
    if abs(x) <= 1: return 'Utopica' if y >= 2 else 'Pratica'
    if abs(y) <= 1: return 'Ludica' if x >= 2 else 'Critica'
    return {(1, 1): 'Progetto', (-1, 1): 'Missione', (1, -1): 'Euforia', (-1, -1): 'Informazione'}[(1 if x > 0 else -1, 1 if y > 0 else -1)]


def dati():
    P = json.load(open(R + 'prezzi.json'))
    dan = [(p['prezzo'], p['categoria'], area(p['x'], p['y'])) for p in P['prodotti'] if p.get('prezzo')]
    C = json.load(open(R + 'competitor_prezzi.json'))
    comp = {}
    for a in C['aziende']:
        comp[a['id']] = [(i['prezzo'], i['cd'], area(i['x'], i['y'])) for i in a['items'] if i.get('prezzo')]
    return dan, comp


def pt(a, r):  # a in gradi da in alto, in senso orario
    t = math.radians(a - 90); return CX + r * math.cos(t), CY + r * math.sin(t)


def arco(ctx, r, a0, a1):
    ctx.new_sub_path(); ctx.arc(CX, CY, r, math.radians(a0 - 90), math.radians(a1 - 90))


def ruota(path, anelli, M, filo=True):
    """anelli: lista di (prezzi, colore, prezzi Danese o None)"""
    s = cairo.PDFSurface(path, SIZE, SIZE); c = cairo.Context(s)
    n = len(anelli); step = (R0 - R1) / max(1, n - 1)
    # guide e tacche della scala
    c.set_source_rgb(0, 0, 0); c.set_line_width(0.1875)
    for k in range(n): arco(c, R0 - k * step, 0, 270); c.stroke()
    for a, ra, rb in ((0, R1, 120), (270, R1, 117.1), (270, 116.2, 120), (90, 114.2, 118), (180, 114.2, 118)):
        x0, y0 = pt(a, ra); x1, y1 = pt(a, rb); c.move_to(x0, y0); c.line_to(x1, y1); c.stroke()
    ang = lambda p: min(p, M) / M * 270
    for k, (pr, col, dp) in enumerate(anelli):
        r = R0 - k * step; base = rgb(col)
        if pr:
            A = sorted(ang(p) for p in pr); a0, a1 = A[0], A[-1]
            sig = 3.0
            dens = lambda a: sum(math.exp(-0.5 * ((a - x) / sig) ** 2) for x in A)
            grid = [a0 + i * 2 for i in range(int((a1 - a0) / 2) + 1)] + [a1]
            dmax = max(dens(a) for a in [a0 + i * 0.5 for i in range(int((a1 - a0) / 0.5) + 1)] + [a1])
            colr = lambda a: mix(base, 0.9 - 0.84 * (dens(a) / dmax) ** 0.8)
            c.set_line_width(3.9); c.set_line_cap(cairo.LINE_CAP_BUTT)
            for i in range(len(grid) - 1):
                g0, g1 = grid[i], grid[i + 1]
                if g1 <= g0: continue
                c.set_source_rgb(*colr((g0 + g1) / 2)); arco(c, r, g0, min(a1, g1 + 0.1)); c.stroke()
            for a in (a0, a1):                                    # estremi tondi
                x, y = pt(a, r); c.set_source_rgb(*colr(a)); c.arc(x, y, 1.95, 0, 2 * math.pi); c.fill()
            m = ang(st.median(pr)); x, y = pt(m, r)               # mediana: cerchio bianco
            c.arc(x, y, 1.55, 0, 2 * math.pi); c.set_source_rgb(1, 1, 1); c.fill_preserve()
            c.set_source_rgb(0, 0, 0); c.set_line_width(0.45); c.stroke()
        if filo and dp:                                           # filo nero: Danese, stessa categoria o area
            D = sorted(ang(p) for p in dp); rf = r + 3.6
            c.set_source_rgb(0, 0, 0); c.set_line_width(0.68); c.set_line_cap(cairo.LINE_CAP_BUTT)
            if D[-1] > D[0]: arco(c, rf, D[0], D[-1]); c.stroke()
            x, y = pt(ang(st.median(dp)), rf); c.arc(x, y, 1.0, 0, 2 * math.pi); c.fill()
    s.finish()


def quadrato(path, items):
    """items: (x, y, categoria). Pallini colorati per categoria, impilati al centro di ogni casella, come i quadrati del 2/12."""
    s = cairo.PDFSurface(path, SIZE, SIZE); c = cairo.Context(s); C0, U = 159.45, 36.9
    c.set_source_rgb(0, 0, 0); c.set_line_width(0.56)
    c.move_to(15.75, C0); c.line_to(303.15, C0); c.stroke(); c.move_to(C0, 15.75); c.line_to(C0, 303.15); c.stroke()
    ordine = {k: i for i, (k, _) in enumerate(CAT)}; col = dict(CAT)
    celle = {}
    for x, y, k in items: celle.setdefault((x, y), []).append(k)
    for (x, y), L in celle.items():
        L.sort(key=lambda k: ordine[k]); n = len(L)
        cols = 1 if n == 1 else math.ceil(math.sqrt(n * 1.15))
        p = min(5.25, 30.5 / (cols - 0.5)) if cols > 1 else 5.25; d = min(4.05, p * 0.86); py = p * 0.868
        rows = math.ceil(n / cols); cx, cy = C0 + x * U, C0 - y * U
        for i, k in enumerate(L):
            r, j = divmod(i, cols); inrow = min(cols, n - r * cols)
            px = cx + (j - (inrow - 1) / 2) * p; pyy = cy + (r - (rows - 1) / 2) * py
            c.set_source_rgb(*rgb(col[k])); c.arc(px, pyy, d / 2, 0, 2 * math.pi); c.fill()
    s.finish()


def tabella(nome, anelli_nomi, anelli, M):
    """righe per lo script InDesign: nome, N, mediana"""
    out = []
    for nm, (pr, col, dp) in zip(anelli_nomi, anelli):
        out.append([nm, len(pr), fmt(st.median(pr)) if pr else '—'])
    return out


def fmt(v):
    v = round(v); s = f'{v:,}'.replace(',', '.'); return s + ' €'


def main():
    out = sys.argv[1]; ids = sys.argv[2:] or ORDINE + ['generale']
    os.makedirs(out, exist_ok=True)
    dan, comp = dati(); tab = {}
    for id in ids:
        if id == 'generale':
            an = [([p for p, _, _ in dan], '#000000', None)] + [([p for p, _, _ in comp[i]], COL[i], None) for i in ORDINE]
            nm = ['Danese Milano'] + [NOMI[i] for i in ORDINE]
            ruota(f'{out}/generale.pdf', an, SCALA['generale'], filo=False); tab['generale'] = tabella(id, nm, an, SCALA['generale']); continue
        if id.endswith('-quadrato'):
            C = json.load(open(R + 'competitor_prezzi.json')); q = [a for a in C['aziende'] if a['id'] == id[:-9]][0]
            quadrato(f'{out}/{id}.pdf', [(i['x'], i['y'], i['cd']) for i in q['items']]); continue
        it = comp[id]; M = SCALA[id]
        an = [([p for p, _, _ in it], COL[id], [p for p, _, _ in dan])]
        an += [([p for p, cc, _ in it if cc == k], col, [p for p, cc, _ in dan if cc == k]) for k, col in CAT]
        ruota(f'{out}/{id}-categorie.pdf', an, M); tab[id + '-categorie'] = tabella(id, ['Tutto il catalogo'] + [k for k, _ in CAT], an, M)
        an = [([p for p, _, _ in it], COL[id], [p for p, _, _ in dan])]
        an += [([p for p, _, a in it if a == k], col, [p for p, _, a in dan if a == k]) for k, col in AREE]
        ruota(f'{out}/{id}-valori.pdf', an, M); tab[id + '-valori'] = tabella(id, ['Tutto il catalogo'] + [k for k, _ in AREE], an, M)
    json.dump(tab, open(f'{out}/tabelle.json', 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
