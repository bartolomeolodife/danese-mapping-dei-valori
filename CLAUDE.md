# analisi danese 2026 (ISIA Roma Design) · Fare book Danese — istruzioni per Claude

Titolo del sito dal 1/12: «analisi danese 2026», sottotitolo «ISIA Roma Design» (in `.brand` di ogni pagina).

Sito di studio di Alessandro dell'Aquila (Ale) e Bartolomeo Lodi-Fè per il Fare book su Danese Milano
(Design del Prodotto 3, prof. Datti, ISIA Roma, 2026). Pubblicato con GitHub Pages dal branch `main`:
https://bartolomeolodife.github.io/danese-mapping-dei-valori/ — ogni push su `main` va online in circa un minuto.
Da novembre 2026 lo gestisce Ale (collaboratore del repository). Si parla e si scrive in italiano.

## Pagine e dati

Sito statico: HTML + JS scritti a mano, nessun build. Ogni pagina ha il suo `<style>` e usa `style.css`.

| pagina | cosa fa | legge |
|---|---|---|
| `index.html` | pagina d'apertura = descrizione del progetto (1/12, richiesta di Ale, al posto della pagina progetto): in Helvetica su bianco, «Questo sito lo abbiamo fatto noi, Bartolomeo Lodi-Fè e Alessandro dell’Aquila, per la parte di ricerca del progetto di Design del Prodotto 3 del prof. Massimiliano Datti, all’ISIA di Roma.» + una frase su cosa abbiamo analizzato (con la vision chiara e diretta della frase di Barto) + link storia / nuova vision; logo Danese; se l'indirizzo ha un # rimanda a mappe.html con lo stesso # (vecchi link) | — |
| `mappe.html` (mappe, era index.html fino al 1/12) | quadrato dei valori interattivo: aziende selezionabili, viste pallini / macchie / baricentri, ricerca, scheda prodotto | `data.json`, `search.js`, `d3-contour.js` |
| `storia.html` | copia della pagina history di danesemilano.com (richiesta di Barto del 1/12: «identica, solo la loro pagina»): stessi testi, foto e disposizione delle caselle del sito desktop, striscia orizzontale con le frecce doppie del sito Danese (`storia/freccia-avanti.svg`, `freccia-indietro.svg`, dal font danese-icons), linea del tempo in basso (precedente / attuale / successivo). Generata da `strumenti/storia/build_storia.py` da `history_desktop.json` (posizioni rilevate il 1/12/2026) e `storia_tpl.html`; foto in `storia/img/` | `strumenti/storia/*` |
| `lavoro.html` (metodo e vision) | pagina di spiegazione chiesta da Ale il 1/12: poco testo, caratteri grandi (frase 30/36 bold, testo 20/28), sistema grafico di mission. Apertura (mappa valoriale → nuova vision); 01 l’esigenza (capire che valore hanno gli oggetti Danese) e il quadrato dei valori ripreso da Floch, non inventato da noi, con i quattro valori; 02 Greimas → Floch → Semprini (tre schemi) e i quattro quadranti spiegati con un esempio Danese ciascuno (Bambù, 16 Animali, Ponza, Ovio); in 01 il critico con Petitimbert (non solo prezzo, ingegno); 03 i voti (cinque cose che guardiamo; esempio con barre e punto, scelta tra 16 Animali, Cubo, Timor, Putrella, Bali); riga #scale «che cosa vuol dire 0, 1, 2, 3»: quattro colonne con domanda, scala e la regola fissa di quel valore (presi da metodo.html, sezioni 6 e 7); 04 i 180 prodotti Danese sul quadrato (32/49 calcolato); 05 Gilad: frase «tolto l’80% del catalogo, senza toccare le icone» (Artribune 2017); prima coppia prima di Gilad / dopo Gilad oggi (sotto: elenco calcolato meno famiglie, nessuna casella si svuota, il baricentro sale, le lampade vanno ad Artemide: 55 delle 139 tolte) (stesse mappe di mission.html, funzioni copiate come mframe/mblob/mbar/mmapOf: cerchi rossi = caselle di prima, mirino = baricentro, freccia; dal 1/12 solo UTOPICA PRATICA CRITICA LUDICA sugli assi, senza «senso, uso, gioco, critica», e in tutti i quadrati della pagina i quadranti missione, progetto, informazione, euforia negli angoli), avvertenza: Gilad 2017–2018, Iacchetti dal 2019, il confronto somma i due; frase «ha tolto soprattutto oggetti pratici» con i numeri sotto l’asse calcolati; seconda coppia tolte / aggiunte dal 2017 → Danese editore, verso il centro, tutti i valori. Poi parte «Vision e mission» (il processo, come la pagina di Barto ma più leggibile): 06 il manifesto e perché non basta (guarda indietro, non dice dove va, ha perso «editore») → serve una vision; 07 la prima metà viene dalla storia (quotidiano, racconta come viviamo; Gilad riparte da Mari e Munari: 43/49 = 88% contro 30/97 = 31%, Fare book 3 bis; mappe di Mari e Munari); nella 06 anche Iacchetti e le «aziende-museo» (Domus 2019); nella 10 Bambù di Mari, unico oggetto nella missione (calcolato); 08 la seconda metà viene dalla mappa (editore, tutti i valori); 09 vision e mission con l’origine di ogni parte della mission; 10 fase 2: frase d’apertura (un editore riempie la mappa, anche spostando lo stesso oggetto verso un altro valore) e opportunità dai quadrati (numeri calcolati). Nel testo i valori si chiamano sempre pratica, utopica, ludica, critica (mai uso, senso, gioco); in fondo un «più» con dettagli e fonti che rimanda a competitor, archivio e tipologiche | `data.json`, `d3-contour.js` |
| `mission.html` | dal 1/12 (scelta di Ale) non c’è più: rimanda a `lavoro.html#processo`, così i vecchi link funzionano. Il contenuto è passato in metodo e vision; la versione di Barto del 1/12 è nella cronologia git (commit prima di «Tolta la pagina mission e vision») | — |
| `metodo.html` | dal 1/12 (scelta di Ale) non c’è più: rimanda a `lavoro.html#voti`. Scale, regole e quadranti sono in metodo e vision; «perché queste aziende», Artemide e l’avvertenza su Vitra in competitor; la vecchia versione è nella cronologia git | — |
| `tipologiche.html` | le 8 tavole tipologiche Danese (SVG) per categoria (dal 1/12 senza la tavola 0 «Legenda» e senza spiegazione del quadrato nel testo d’apertura: lo spiega metodo e vision; legenda.pdf/png restano nella cartella); in fondo (1/12, idea di Ale) il passaggio «Le tipologiche non bastavano» → quadrato dei valori → link a metodo e vision (sezione `#poi`, stesso sistema grafico di lavoro.html) | `tipologiche/*.svg`, `fonti-quadrato.csv`, `legenda.pdf` |
| `archivio.html` | per azienda: storia, valori, fonti, analisi calcolata, elenco prodotti; sezione `#a-dati` con tutti i file scaricabili; sezione `#fonti` (1/12, da progetto.html): per ogni azienda numero di famiglie, nota da data.json, sito; poi «da dove vengono i dati», «i voti», «cosa manca» | `aziende.json`, `data.json` |
| `economia.html` (economia danese) | rifatta il 30/11 come competitor (richiesta di Ale). Ordine: 01 la ruota dei prezzi (anello esterno = tutto il catalogo, poi categorie o aree con «ordina per»; stesso codice `wheel` di competitor.html, colore per densità), 02 la rete di vendita (mappa + elenco per paese in un «più»), 03 i più venduti (classifica dei primi 20 con foto piccole, completa in un «più»), 04 elenco dei prezzi (elenco puntato senza quadratini colorati, ogni voce si apre sulle famiglie; funzione `plist`), 05 fonti e limiti (ultima, per scelta di Ale). Tolti: fasce di prezzo, offerta o domanda, meno venduti, tabella Danese/competitor per area. Ancore vecchie #tutto #fasce #valori #domanda #paesi ancora valide; `mercato.html` e `prezzi.html` rimandano qui Dal 1/12 (richiesta di Ale: «appena apri si veda subito la ruota») nessun testo d’apertura né descrizioni sotto i titoli: h1 nascosto (`.vh`), le spiegazioni (ruota, prezzo d’ingresso, rete, più venduti, R/L e date) stanno in 05 «Come leggere, fonti e limiti». | `prezzi.json`, `mercato.json`, `mercato-geo.json` |
| `competitor.html` | prezzi di Alessi, Seletti, Fornasetti, DHS, Artek, Vitra, Italian Radical Design (Gufram+Memphis+Meritalia insieme). 01 la ruota dei prezzi: UNA ruota sola (scelta di Ale del 30/11). Parte generale (un anello per azienda, Danese esterno); clic su anello/nome/riga → la stessa ruota diventa quella dell'azienda (link `#b-<id>`), «ordina per categorie / valori», filo nero di Danese fuori da ogni anello; «← torna alla ruota generale» (dal 1/12 in alto a sinistra, sotto il titolo 01, `.rback`). Il colore di ogni anello è più scuro dove ci sono più famiglie a quel prezzo (densità, funzione `mix`). PNG del libro in fondo. 02 tabella mediane per area (aziende in righe, in nero la più cara tra le celle con ≥5 prezzi). 03 i quadrati dei valori (1/12, richiesta di Ale): un quadrato per azienda (Italian Radical Design insieme), in ordine di caselle occupate, con missione/progetto/informazione/euforia negli angoli e CRITICA/LUDICA in verticale ai lati; frase calcolata «Danese occupa 32 caselle… con Vitra è l’unica in tutti e quattro i quadranti» (spostata qui da metodo e vision); legge `data.json` e `d3-contour.js`. Tolti il 30/11 su richiesta di Ale: fasce di tutti i cataloghi, fonti e limiti, parte 2 con le fasce per marchio; le fonti restano nel footer e in `dati/LEGGIMI.md` Dal 1/12 (richiesta di Ale) la pagina si apre direttamente sulla ruota: h1 nascosto, niente descrizioni sotto i titoli; tutte le spiegazioni (come si legge la ruota, prezzo d’ingresso, «perché queste aziende», regola del nero nelle aree, stato dei voti e Vitra, R/L e date, PNG del libro) stanno in fondo in 04 «Come leggere questa pagina». | `competitor_prezzi.json`, `prezzi.json`, `data.json` |
| `progetto.html` | dal 1/12 (scelta di Ale) non c’è più: rimanda ad `archivio.html#fonti`; la descrizione del progetto è in index.html | — |

Il menu `<nav class="menu">` è copiato in ogni pagina: una pagina nuova va aggiunta a mano in tutte. Ordine scelto da Barto il 1/12, poi cambiato da Ale («mission e vision» e «metodo analisi dei valori» tolte; tipologiche prima di metodo e vision, perché le tipologiche sono la ricerca che non bastava e da lì nasce il quadrato): storia, tipologiche, metodo e vision, mappe, economia danese, competitor, archivio (dal 1/12 «progetto e fonti» è unita ad archivio) (anche in `strumenti/storia/storia_tpl.html`).

### data.json
Array di aziende: `id, name, site, col` (colore), `note` (fonte e data, stato dei voti), `groups` (gruppi per «colora per»), `items`.
Ogni item: `n` nome famiglia, `v` voti U P C L come stringa ("0321" = U0 P3 C2 L1), `u` link alla scheda, `i` info breve,
`g` gruppi (`{"categoria":[...], "designer":[...], ...}`), `p` foto, `d` descrizione dalla scheda, `s:1` se il link è una ricerca, `src` se la fonte non è il sito del marchio.
Aziende: danese (180), danese_fc (139 fuori catalogo 2015–2016), dhs (71), seletti (418), alessi (480), fornasetti (34 tipi), artemide (133), artek (145), vitra (96), gufram (38), memphis (198), meritalia (60). gufram+memphis+meritalia = «Italian Radical Design» nel menu.
Posizione: x = L − C, y = U − P. Quadranti: missione (U+C, in alto a sinistra), progetto (U+L, in alto a destra), informazione (P+C, in basso a sinistra), euforia (P+L, in basso a destra); x o y = 0 → «sugli assi».

### Altri file
- `aziende.json`: per id → `perche`, `storia[]`, `valori[]`, `fonti[[titolo,url]]`.
- `mercato.json`: `dealers` (391 contatti), `punti` (per città), `diretto`, `bs` (catalogo vs primi 50 più venduti per seletti/dhs/alessi/danese), `rank` (classifiche Danese da 3 negozi).
- `prezzi.json`: `categorie[]` (n, con_prezzo, min, max, mediana, q1, q3) e `prodotti[]` (famiglia, categoria, prezzo, fonte, tipo, nota, voti, x, y, link, foto).
- `dati/`: CSV scaricabili, descritti in `dati/LEGGIMI.md`. Ogni nuovo file di dati va aggiunto lì e in `archivio.html#a-dati`.
- `strumenti/`: script e note di lavoro (vedi sotto).

## Regole di stile (da rispettare)

- Linee guida in testa a `style.css`: fondo bianco, nero pieno, grigio #464646 per il secondario, Archivo 400/700, filetti 1px, raggio 0, nessuna ombra, contenitore all'80%, menu e categorie in minuscolo, azioni scritte come parole («vedi tutte», «chiudi»), non bottoni colorati.
- Sezioni numerate `01 02 03` come in mercato/prezzi; `R` = dato rilevato da una fonte con link, `L` = nostra lettura. Ogni pagina dice la data della rilevazione.
- «Una cosa senza fonte non esiste»: ogni numero ha la sua fonte; se manca, si scrive che manca (mai inventare o stimare).
- Testi: italiano piano, frasi brevi, niente tono da presentazione commerciale; dire i limiti dei dati.
- Footer a quattro colonne (Progetto, Autori, Fonti/Lettura, Avvertenza): «Progetto di studio, non è un sito di Danese Milano né dei marchi citati».
- Le pagine devono funzionare a 375 px: controllare anche il telefono.

## Metodo dei voti (sintesi; per intero in `strumenti/metodo_voti.md`)

- Quattro voti 0–3 per famiglia: U utopica, P pratica, C critica, L ludica. Si basano su foto, prodotto, prezzo, costruzione, descrizione della scheda.
- P (tarata su Danese): 3 = attrezzo; 2 = uso e forma pesano uguale (lampade, sedie d'autore, specchi, tazze); 1 = uso nominale (vasi e lampade scultura, centrotavola, figure); 0 = nessun uso. Un mobile davvero usato non scende sotto P2.
- U: 0 nessuna; 1 riferimento culturale; 2 tema di senso (identità, cura, memoria, messaggio dichiarato); 3 un modo di vivere, raro: prima di darlo si scrive quale.
- C = economia di mezzi, ingegno, durata, semilavorato, flat pack, sostenibilità come calcolo. NON è provocazione o critica sociale: ironia e provocazione vanno in L (o U se portano un tema).
- L = forma, gioco, ironia, lusso.
- Famiglia = stessa linea + stesso tipo di oggetto; varianti, colori, misure ed edizioni contano una volta. Stessa linea e stesso tipo → stessi voti, salvo differenza scritta nella scheda.
- Quando cambiano dei voti vanno ricalcolati: baricentri (automatici in mappe/archivio), `mercato.json` → `bs` (dal 30/11 non è più mostrato in economia.html, resta nei CSV), `piu_venduti_confronto.csv`, e i numeri scritti a mano in `archivio.html#fonti` (metodo.html non c’è più; i numeri di lavoro.html e competitor.html sono calcolati).

## Stato dei voti (30/11/2026)

- Verificati con il metodo: Danese (8 tabelle), Seletti (v2, 256 voti corretti il 27/11), DHS (14 corretti), Gufram, Memphis, Meritalia.
- Prima versione, da verificare scheda per scheda: Alessi (voti per tipo di oggetto e autore: 480 famiglie in 11 caselle), Fornasetti (34 tipi), Artemide, Artek, Vitra (da rivenditore, senza ufficio/contract), Danese fuori catalogo.
- 30/11: Putrella da C3 a C2 (a 740 € il prezzo pesa contro l'economia di mezzi): ora sta al centro (0,0); aggiornati data.json, tavola 2, fonti-quadrato.csv, classifiche, mercato.json, metodo.
- Dubbio aperto su Alessi: i 41 pezzi di Marcello Jori stanno tutti a (3,2); gli addobbi natalizi dovrebbero essere P1 → (3,1).

## Prezzi Danese (economia.html, parte 1)

- Regola: prezzo d'ingresso = variante più economica della famiglia, IVA inclusa, euro. Ordine delle fonti: negozio ufficiale onlinestore.danesemilano.com → prezzo pieno «invece di» di shop.mohd.it (coincide col listino) → listino agati.it per le lampade Artemide → designrepublic.com (~2% sotto listino) e ambientedirect.com (~5% sopra), segnati come «prezzo del rivenditore».
- 135 famiglie su 180 hanno un prezzo; mancano soprattutto contract (Bincan, Familia) e novità 2025–2026. Per aggiornare: rileggere `/products.json` del negozio ufficiale, aggiornare `strumenti/prezzi/store_danese.tsv` e il dizionario `M` in `build.py`, poi `python3 strumenti/prezzi/build.py`.
- Fasce per valori: 9 aree sul quadrato 7×7, calcolate nella pagina da x e y (schema disegnato da Ale il 30/11): centro = |x|≤1 e |y|≤1 (3×3 caselle); valori = aree larghe tre caselle lungo i semiassi (utopica |x|≤1, y≥2; pratica |x|≤1, y≤−2; ludica |y|≤1, x≥2; critica |y|≤1, x≤−2); quadranti = angoli 2×2 (|x|≥2 e |y|≥2). Ogni prodotto sta in un'area sola, le righe vuote restano visibili. Scala: ogni riga da 0 a 3.000 € (scala compressa log(1+prezzo/20), così parte da zero): fascia grigia = tutto l'intervallo, fascia colorata = min–max della riga, segno nero = mediana. Colori: categorie = gli stessi della pagina mappe con «colora per categoria» (PAL in ordine di numero di famiglie); aree = ZCOL in economia.html (utopica blu, progetto ocra, ludica rosso, euforia verde, pratica viola, informazione arancio, critica azzurro, missione rosa, centro grigio), anche nello schema colorato delle nove aree. Scelte di Ale: una sola scala, categorie solo nell'ordine delle tavole, nessun pulsante per cambiare vista; edizioni d'arte contate come gli altri prodotti.

## Prezzi dei competitor (competitor.html)

- Script e listini grezzi in `strumenti/competitor/`: `ird_match.py` (Gufram, Memphis, Meritalia da `mohd_ird.tsv` → `ird_prezzi.json`), `match.py` (abbina i listini alle famiglie di data.json → `prices_comp.json`), `categorie.py` (rimette ogni famiglia in una delle 8 categorie Danese: regole sul nome, poi categoria del sito, poi casi a mano in `MANO`; Fornasetti nel dizionario `FORN`), `build.py` (→ `competitor_prezzi.json` e `dati/competitor_prezzi.csv`, con le descrizioni). Per rifare: `python3 match.py && python3 ird_match.py && python3 build.py` nella cartella.
- Fonti (30/11/2026): alessi.com e seletti.it `/products.json` (listino Italia); fornasetti «da € X» già in data.json (corretti a mano: Oggetti scultura senza prezzo, Pannelli e paraventi 1300); designhousestockholm.com `/en-eu/products/<handle>.js` (EUR, UE); Vitra da nordicnew.nl (IVA NL); Artek da finnishdesignshop.it, pagine del marchio (elenco incompleto: 66/145); Gufram, Memphis, Meritalia da shop.mohd.it, pagine `/it/brands/<marchio>.html?p=n` (prezzo pieno «invece di»).
- Copertura: Alessi 479/480, Seletti 401/418, Fornasetti 33/34, DHS 68/71, Artek 66/145, Vitra 96/96, Gufram 28/38, Memphis 82/198, Meritalia 20/60.
- Scala LINEARE (chiesto da Ale il 30/11, per vedere il distacco): panoramica da 0 al prezzo più alto rilevato (calcolato, ora 35.000 €, La Cova di Gufram); nella scheda di un marchio da 0 al più alto tra quel marchio e Danese. economia.html resta compressa 0–3.000 €.
- Disegno delle fasce (schizzo di Ale del 30/11, «sì / no»): ogni riga è una fascia alta incorniciata di nero; il tratto colorato riempie tutta l'altezza dal min al max; i pallini stanno DENTRO la fascia, impilati (se non ci stanno si sovrappongono), mai fuori; mediana = linea nera che sporge un poco. Danese = riga sottile vuota bordata di nero; competitor nel colore della pagina mappe; categorie colorate in ordine di numero di famiglie (oltre la 12ª grigio chiaro).
- Scelte di Ale: competitor = alessi, seletti, fornasetti, dhs, artek, vitra + gruppo Italian Radical Design; categorie = le 8 di Danese (dal 30/11, prima erano quelle dei loro siti), con i colori della pagina mappe; confronto «metodo 1» (riga sottile di Danese sotto ogni riga).

## Grafici radiali (libro e sito)

- `strumenti/competitor/radiali/radiali.py` genera i 17 PNG per il libro (3200×3280, Archivo da npm `@fontsource/archivo`, Chromium) in `competitor/radiali/` (categoria_N_slug.png, valori_N_area.png). Nel sito il disegno è rifatto in JS in competitor.html (funzioni `wheel`, `wheels`, `wheelInit`): la ruota del sito (richiesta di Ale del 30/11) parte dal generale (anelli = aziende) e scende a categorie/valori di una sola azienda; i PNG del libro invece hanno anelli = aziende per una categoria o area. Scelta di Ale del 30/11: come il suo esempio «freezer», anelli su 270° da 0 € in alto, scala lineare fino al prezzo più alto del grafico (nessun tetto «+»).

## strumenti/

- `metodo_voti.md` — il metodo completo.
- `prezzi/` — `build.py` + `store_danese.tsv`: rigenerano `prezzi.json` e `dati/danese_prezzi.csv`.
- `seletti/` — `score.py` + `fam2.json`: famiglie e voti Seletti v2.
- `verifica/` — `ird_fix.py` + `ird_barto.json` (correzione Italian Radical Design), `dhs_correzioni.md`, `verifica_27-11-2026.txt` (log completo della verifica di tutte le mappe).
- Gli script con cui Barto ha raccolto i dati di Alessi, Artemide, Artek, Vitra, Fornasetti, mercato, rivenditori e archivio web 2015–2016 non sono stati salvati (persi con la sua sessione): i dati finiti sono nei JSON/CSV. Per rifarli: Shopify `/products.json?limit=250&page=n` e `/collections/<handle>/products.json`; WordPress `/wp-json/wp/v2/...`; Memphis con richieste lente (limite di frequenza).

## Come lavorare

- Prima di cambiare una pagina leggerla tutta: molto codice è in una riga sola dentro `<script>`.
- Dopo ogni modifica: aprire la pagina in un browser headless (desktop 1440 px e telefono 390 px), controllare la console, guardare lo screenshot.
- Commit piccoli con messaggio in italiano che dice cosa cambia per chi guarda il sito. Poi push su `main` e controllare il sito online.
- Non sostituire file interi con versioni vecchie: Barto e Ale possono aver modificato nel frattempo. `git pull` prima di lavorare.
