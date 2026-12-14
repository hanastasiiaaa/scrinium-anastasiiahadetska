# Scrinium: letteratura e arte russa

Catalogo digitale dedicato al dialogo tra parola e immagine nella cultura russa tra Settecento e primo Novecento. Raccoglie dodici schede — divise equamente tra poesia e arti figurative — messe in relazione per affinità tematiche, visive e storico-culturali.

Indirizzo del sito: https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/

## Che cosa contiene

- 6 opere d'arte (cinque dipinti ad olio e un'incisione acquerellata) e 6 liriche russe con traduzione italiana a fronte (di cui una, *La vela* di Lermontov, codificata anche in XML/TEI)
- 6 collegamenti tra testi e oggetti, ciascuno corredato dal passo di riferimento e da una nota critica
- una sezione Dati per consultare l'intero dataset, leggere la documentazione (`dati/dataset.md`) ed esportare i record in JSON, CSV e Turtle, affiancata dalla vista Collegamenti con le triple RDF

## Come aprirlo

Apri `index.html` in un browser, oppure visita l'indirizzo GitHub Pages indicato qui sopra.
La pagina di presentazione è scritta in `index.html`. Le altre parti stanno ciascuna nella sua cartella:

- `stile/`: il foglio di stile, `stile.css`
- `dati/`: i dati del catalogo, `dati.js`, e la scheda del dataset, `dataset.md`
- `js/`: il codice, `app.js`
- `immagini/`: le immagini dei record
- `tei/`: l'edizione bilingue XML/TEI di *La vela* (`la-vela.xml`) con il relativo foglio di stile (`la-vela.css`)

La pagina Dati mostra tutti i record, il link alla scheda del dataset e l'esportazione in JSON, CSV e Turtle; la pagina Collegamenti mostra i collegamenti anche in RDF. Il testo con edizione XML/TEI è segnalato nel catalogo da un'etichetta e la sua scheda permette di leggerlo nel browser o scaricarlo. Gli esercizi sono nella cartella `esercizi/` del repository, fuori dal sito.


## Fonti

- **Opere figurative**: riproduzioni in Pubblico dominio tratte da Wikimedia Commons; dati storici, tecnici e conservativi ricavati dai cataloghi del Museo Russo e dell'Ermitage (San Pietroburgo), della Galleria Tret'jakov (Mosca) e dello Stedelijk Museum (Amsterdam).
- **Testi poetici**: versioni originali in lingua russa trascritti da Wikisource (`ru.wikisource.org`), affiancate da traduzioni italiane inedite curate dall'autrice del progetto.

## Scelte e limiti

- **Abbinamenti tematici**: i record sono organizzati in sei coppie (un testo e un'opera visiva) collegate tramite i predicati `motivo`, `evoca` e `contesto`.
- **Bilinguismo e gestione dei diritti**: poiché molte traduzioni editoriali italiane sono ancora protette da copyright, ogni scheda testuale affianca all'originale russo una traduzione inedita rilasciata in CC BY 4.0, da cui sono tratti anche i passi citati nelle relazioni.
- **Adattamento dello schema**: nel vocabolario controllato di `tipologia` è stata introdotta la voce `Pittura`. Per la veduta settecentesca di San Pietroburgo (`OGG-0005`), il campo `autore` indica il disegnatore (Michail Machaev), mentre la descrizione specifica l'incisore (Grigorij Kačalov) e `materia` adotta la dicitura tecnica ICCD «Acquaforte e bulino acquerellati su carta».
- **Limiti**: le cronologie pluriennali sono ricondotte al solo anno di conclusione per consentire l'ordinamento numerico (ad esempio `1881–1898` diventa `1898`); i luoghi non dispongono di coordinate geografiche e le due versioni linguistiche dei testi condividono lo stesso campo.

## Uso dell'intelligenza artificiale

Un assistente di intelligenza artificiale è stato impiegato come supporto per:
- individuare sei coppie coerenti tra liriche russe e opere d'arte in pubblico dominio;
- elaborare una prima stesura delle traduzioni italiane dei sei componimenti;
- verificare la sintassi di `dati/dati.js` e strutturare `dati/dataset.md` e `README.md`.

Tutti i contenuti sono stati controllati manualmente dall'autrice verificando i testi su Wikisource, le schede museali e le licenze su Wikimedia Commons, la resa delle traduzioni e il funzionamento dell'applicazione nel browser.

## Licenza

Metadati: CC0 1.0. Traduzioni italiane: CC BY 4.0. Testi originali e immagini: Pubblico dominio. Codice: kit di Scrinium, adattato da Anastasiia Hadetska.

## Autore

Anastasiia Hadetska, corso di Informatica umanistica, a.a. 2026/2027.
