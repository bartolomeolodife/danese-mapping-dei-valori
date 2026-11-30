# Italian Radical Design (Gufram, Memphis Milano, Meritalia): verifica e correzione dei voti di Barto (27/11/2026).
# Legge ird_barto.json; scrive ird_corretto.json (296 famiglie) e ird_log.json (cosa è cambiato e perché).
# I voti corretti sono già in data.json.
import json, collections
B = json.load(open('ird_barto.json'))  # [n, name, U, P, C, L]
brand = lambda n: 'Gufram' if n <= 62 else ('Memphis Milano' if n <= 260 else 'Meritalia')
rows = [dict(n=n, name=nm, U=U, P=P, C=C, L=L, b=brand(n), note='') for n, nm, U, P, C, L in B]
by = {r['name']: r for r in rows}
log = []
def setv(name, why, **kw):
    r = by[name]; old = f"U{r['U']} P{r['P']} C{r['C']} L{r['L']}"
    r.update(kw); new = f"U{r['U']} P{r['P']} C{r['C']} L{r['L']}"
    if old != new: log.append((r['b'], name, old, new, why))
def merge(keep, others, newname, why, **kw):
    r = by[keep]
    for o in others:
        rows.remove(by[o]); log.append((by[o]['b'], o, '', '→ ' + newname, why))
    r['name'] = newname; r['merged'] = [keep] + others
    setv(newname if newname in by else keep, why, **kw) if False else None
    by[newname] = r
    old = f"U{r['U']} P{r['P']} C{r['C']} L{r['L']}"; r.update(kw); new = f"U{r['U']} P{r['P']} C{r['C']} L{r['L']}"
    if old != new: log.append((r['b'], newname, old, new, why))
# --- Gufram: edizioni dello stesso modello contate una volta (regola scritta nella loro nota) ---
E = 'edizioni dello stesso modello contate una volta, come dice la nota della tavola'
merge('Another Green Cactus', ['Fiore di Cactus', "Andy's Cactus", 'Another White Cactus', 'Boring Cactus', 'Nerocactus'], 'Cactus® (e sue edizioni)', E + '; Cactus: appendiabiti-icona del design radicale (U1)', U=1, P=1, C=0, L=3)
merge('Bocca (Lips)', ['Pink Lady', 'Dark Lady', 'Boccadoro', 'Bocca Unlimited'], 'Bocca® (e sue edizioni)', E + '; divano dal ritratto di Mae West di Dalí (U1)', U=1, P=2, C=0, L=3)
merge('Pratone', ['Pratone Infinito', 'Nordic Pratone'], 'Pratone® (e sue edizioni)', E, U=2, P=1, C=0, L=3)
merge('Summertime', ['Autumntime'], 'Summertime / Autumntime', E + ' (stesso divano, due colorazioni)')
gm = [r['name'] for r in rows if r['name'].startswith('Guframini') and r['name'] != 'Guframini Bocca']
merge('Guframini Bocca', gm, 'Guframini (miniature 1:8)', 'stessa linea e stesso tipo di oggetto (miniatura): una famiglia, come nelle altre mappe')
# --- Gufram: critica usata come "critica/provocazione" invece che come valore critico (economia, ingegno) ---
setv('Massolo', 'finto masso, lavorazione lunga: nessuna economia di mezzi', C=0)
setv('Poltrona Carrara', 'finto marmo artigianale: ironia (L), non critica', C=0)
for n in ['Capitello', 'Attica', 'Attica TL']:
    setv(n, 'colonna greca "decostruita": riferimento classico (U1); finto marmo è ironia, non critica', U=1, C=0)
setv('Soap', 'saponetta-scultura: provocazione (L), nessun valore critico', C=0)
setv('The End', 'lapide-sgabello: ironia (L); si usa come sgabello (P1)', C=0)
setv('Punch a Wall', 'è un sacco da boxe vero (P2); la provocazione è ironia, non critica', P=2, C=0)
setv('Detecma', 'seduta progettata con precisione matematica: ingegno (1), non 2', C=1)
setv('Torneraj', 'blocco unico che diventa poltrona sotto il peso: ingegno, come Mozza', C=1)
setv('Globe', 'mobile contenitore (P2), "scrigno personale di memorie" (U2)', U=2, P=2)
# --- Memphis: mobili, letti, sedute e tavoli sono arredi usabili (P2), come le sedie e i tavoli Danese ---
for r in rows:
    if r['b'] == 'Memphis Milano' and (63 <= r['n'] <= 65 or 90 <= r['n'] <= 116 or 162 <= r['n'] <= 176 or 180 <= r['n'] <= 213) and r['P'] < 2:
        setv(r['name'], 'arredo usabile (letto, contenitore, seduta, tavolo): P2 come gli arredi Danese; la scheda spesso lo dice ("funzionale")', P=2)
setv('Lodge', 'consolle: la scheda non parla di un progetto di vita (U2, non U3)', U=2)
setv('Horizon', 'letto "ergonomico ed espressivo": tema (U2), non progetto di vita (U3)', U=2)
setv('Magnolia', 'libreria in metallo e vetro: nessuna economia di mezzi', C=0)
for n in ['Carlton', 'Castilian', 'Le Palme']:
    setv(n, 'libreria e parete divisoria insieme: doppio uso (C1)', C=1)
setv('Manhattan', 'carrello e divisorio insieme: doppio uso (C1)', C=1)
setv('First', 'pensata per essere assemblata e replicata facilmente: ingegno (C1)', C=1)
# --- Meritalia ---
setv('Insieme', 'divano (P2); "celebrazione degli affetti" è un tema (U2), non un progetto di vita', U=2, P=2)
setv('Us&Them', 'divano per due (P2); la coppia è un tema (U2)', U=2, P=2)
setv('Alda', 'edizione senza scheda propria: niente giustifica U3, allineata a Love ed Elephant (U2)', U=2)
setv('Montanara', 'divano modulare: si usa (P2)', P=2)
setv('Sofa Michetta', 'divano (P2); stessa linea Michetta (U1)', U=1, P=2)
setv('La Michetta Letto', 'stessa linea Michetta (U1)', U=1)
setv('La Pagnotta', 'richiama la tradizione del pane (U1); struttura in carbonio: ingegno (C1, come Pagnottina)', U=1, C=1)
setv('La Pagnottina', 'stessa linea della Pagnotta (U1)', U=1)
setv('Tavolone', 'colata di resina: sperimentazione (C1), non economia di mezzi (C2)', C=1)
setv('Senzafine', 'seduta (P2)', P=2)
setv('La Sfogliata', 'poltrona (P2); richiama un dolce della tradizione (U1)', U=1, P=2)
setv('La Fiorita', 'divano (P2)', P=2)
setv('La Smorfia', 'seduta (P2)', P=2)
for i, r in enumerate(rows): r['k'] = i + 1; r['x'] = r['L'] - r['C']; r['y'] = r['U'] - r['P']
json.dump(rows, open('ird_corretto.json', 'w'), ensure_ascii=False, indent=0)
json.dump(log, open('ird_log.json', 'w'), ensure_ascii=False, indent=0)
q = lambda r: 'assi' if r['x'] == 0 or r['y'] == 0 else ('Progetto' if r['y'] > 0 and r['x'] > 0 else 'Missione' if r['y'] > 0 else 'Euforia' if r['x'] > 0 else 'Informazione')
for b in ['Gufram', 'Memphis Milano', 'Meritalia']:
    rs = [r for r in rows if r['b'] == b]
    print(b, len(rs), 'x', round(sum(r['x'] for r in rs) / len(rs), 2), 'y', round(sum(r['y'] for r in rs) / len(rs), 2), dict(collections.Counter(q(r) for r in rs)))
print('totale', len(rows), 'modifiche', len(log))
print(sorted(collections.Counter((r['x'], r['y']) for r in rows).items(), key=lambda e: -e[1])[:12])
