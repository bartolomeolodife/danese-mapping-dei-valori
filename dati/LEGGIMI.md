# Dati del progetto «mapping dei valori» · Fare book Danese, ISIA Roma

Tutto quello che abbiamo raccolto, in file leggibili da persone e da altre AI, così nessuno deve rifare la ricerca.
R = rilevato da una fonte; L = nostra lettura. Una cosa senza fonte non esiste.

## File
- `../data.json` — tutte le aziende e tutti i prodotti della mappa. Per azienda: id, name, site, col (colore), note (da dove vengono i dati e quando), groups, items. Per prodotto: n nome, v voti U P C L (es. "0321"), u link alla scheda, i informazioni brevi, g gruppi (categoria, designer, materiale, epoca, chi lo usa), p foto, d descrizione dalla scheda, src fonte se diversa dal sito.
- `../aziende.json` — per ogni azienda: perché è sulla mappa, storia, mission e valori, fonti con link.
- `danese_fuori_catalogo.csv` — le 139 famiglie del catalogo Danese 2015–2016 che non sono nel catalogo di oggi: designer, anno, categoria, tipo, voti, posizione, pagina archiviata, foto, testo originale.
- `danese_sito_2015_2016_pagine_prodotto.csv` — le 403 pagine prodotto del vecchio sito danesemilano.com archiviate su web.archive.org nel 2015–2016, con il link alla copia archiviata e lo stato oggi (nel catalogo / non più nel catalogo).
- `../tipologiche/fonti-quadrato.csv` — per i 180 prodotti Danese di oggi: categoria, voti, posizione sulla mappa, frase della scheda da cui viene il voto, link e data di consultazione.
- `../tipologiche/*.svg` e `legenda.pdf` — le tavole tipologiche.
- `danese_rivenditori.csv` — tutti i 391 contatti di vendita elencati su danesemilano.com/it/contacts (37 paesi; Italia divisa per regione e provincia): nome, tipo (rivenditore, rete Artemide, agente/distributore senza indirizzo, contatto commerciale Danese), indirizzo, telefono, email, città e coordinate (precisione: città; per l'Italia il capoluogo di provincia indicato dal sito). Vendita diretta: showroom Piazza S. Nazaro in Brolo 15, Milano, e onlinestore.danesemilano.com.
- `danese_classifiche_vendita.csv` — per ogni famiglia Danese: posizione nelle classifiche «più venduti» di onlinestore.danesemilano.com, connox.com e designrepublic.com, indice di vendita 0–100 (media delle posizioni normalizzate: 100 = primo), quadrante e voti; in fondo le famiglie del catalogo che non compaiono in nessuna classifica.
- `piu_venduti_top50.csv` — i primi 50 prodotti diversi (per famiglia) ordinati per «più venduti» sui negozi Shopify di Seletti, Design House Stockholm, Alessi e Danese, abbinati alla famiglia della mappa.
- `piu_venduti_confronto.csv` — per le stesse aziende: quote dei quadranti e baricentro del catalogo e dei primi 50; per Danese anche primi 20 per indice, coda e famiglie fuori classifica.
- `danese_prezzi.csv` — per ogni famiglia del catalogo Danese 2026: prezzo d'ingresso (la versione più economica, IVA inclusa, euro), fonte (negozio ufficiale, shop.mohd.it, agati.it, designrepublic.com, ambientedirect.com, lights.ie), tipo di prezzo (listino o prezzo del rivenditore), nota, voti e posizione; 45 famiglie senza prezzo pubblico. Rilevato il 30/11/2026. Gli stessi dati in `../prezzi.json` per la parte «prezzi» della pagina economia.html.
- `competitor_prezzi.csv` — per ogni famiglia della mappa di Alessi, Seletti, Fornasetti (tipi di oggetto), Design House Stockholm, Artek, Vitra, Gufram, Memphis Milano e Meritalia (questi tre insieme come «Italian Radical Design» nella pagina): categoria Danese (una delle 8 delle tavole, assegnata da noi con `strumenti/competitor/categorie.py`), categoria sul sito del marchio, prezzo d'ingresso (versione più economica, IVA inclusa, euro), fonte, nota su come è stato trovato, voti e posizione. Fonti: alessi.com, seletti.it, fornasetti.com, designhousestockholm.com (UE), finnishdesignshop.it (Artek), nordicnew.nl (Vitra, IVA olandese), shop.mohd.it (Gufram, Memphis Milano, Meritalia). Rilevato il 30/11/2026. Gli stessi dati in `../competitor_prezzi.json` per la pagina competitor.html; script e listini grezzi in `../strumenti/competitor/`.
- `bilanci.csv` — fatturato e risultato (utile o perdita) per anno dai bilanci depositati: Artemide S.p.A. 2019–2024 (Danese è una sua divisione e non ha bilancio proprio), gruppo Artemide 2014, 2023, 2024; Alessi, Seletti, Fornasetti (Immaginazione srl e Fornasettiana srl), Design House Stockholm (SEK), Artek, Gufram; Vitra un solo dato (2017). Una riga per società e anno, con fonte, link e data di lettura (3/12/2026). Usato in economia.html (05) e competitor.html (04).
- `../mercato.json` — tutti i dati della parte «domanda» e «rete di vendita» della pagina economia.html in un solo file. `../mercato-geo.json` — confini dei paesi (Natural Earth via world-atlas) già proiettati.

## Metodo dei voti
Floch (valori pratici, utopici, critici, ludici), valore critico allargato da Petitimbert (2022), quadranti di Semprini (missione, progetto, informazione, euforia). Voti 0–3 su U P C L; x = L − C, y = U − P. I voti si basano su foto, prodotto in sé, prezzo, costruzione e descrizione. Regole fisse: ironia = ludica; un mobile davvero usato ha almeno P2; U3 è raro. Dettagli in `../metodo.html`.

## Come sono stati raccolti
- Danese oggi: schede di danesemilano.com (26/11/2026).
- Danese 2015–2016: indice dell'archivio web (CDX) per danesemilano.com/spaces, /lights, /newproducts, 2013–2017; testi e foto dalle copie archiviate del 2016 (o 2015/2014/2017 se mancanti), letti il 28/11/2026.
- Rivenditori Danese: pagina contatti di danesemilano.com e le sue chiamate /it/contacts/country/<id> e /it/contacts/region/<id>, 28/11/2026.
- Più venduti: /collections/all?sort_by=best-selling (Shopify) di seletti.it, designhousestockholm.com, alessi.com, onlinestore.danesemilano.com; /collections/danese-milano?sort_by=best-selling di connox.com; /en/collections/vendors?q=Danese&sort_by=best-selling di designrepublic.com; 28/11/2026. Limiti: periodo non dichiarato, ogni negozio vede solo i suoi clienti, ordine e non quantità. Danese non pubblica vendite per prodotto e non ha un bilancio separato da Artemide.
- Direzione artistica Danese: Ron Gilad 2017–2018, Giulio Iacchetti dal 2019 (danesemilano.com/en/manifesto).
- Altre aziende: siti ufficiali (Shopify/WordPress/schede), 27/11/2026; Vitra dal rivenditore nordicnew.nl.

- 30/11/2026: corretti i voti di 256 famiglie Seletti e 14 Design House Stockholm (verifica di Ale del 27/11 con il metodo; per Seletti taratura sulla pratica di Danese: lampade-figura e vasi P1, oggetti tavola/arredo P2, veri attrezzi P3). Ricalcolati piu_venduti_*.csv e mercato.json.

- `book/` — testi originali del Fare book usati nelle pagine storia e mission e vision: 1. Storia, 2. Chi è Danese, 3. Proprietà e partnership, 3 bis. La svolta del 2017, 10. Vision e mission (versione del 24/11; la vision finale è quella del 26/11, nella pagina mission.html). La pagina storia è una copia della history di danesemilano.com (foto in `../storia/img/`, disposizione in `../strumenti/storia/history_desktop.json`).
