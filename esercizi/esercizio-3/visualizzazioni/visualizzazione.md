# Cinque visualizzazioni della collezione «La guerra tra parole e immagini»

Dati: `../dati/dati.js` (8 record: 5 opere, 3 testi).
Pagina: `index.html`, che legge `dati.js` e disegna mappa e linea del tempo; il grafico RAWGraphs è il file `tipologie.svg`, la rete è `rete.svg` (con i dati in `rete.gexf`, il formato di Gephi). Per Palladio la pagina prepara la tabella da caricare.

## 1. Mappa (Leaflet)

- **Domanda**: dove nascono le opere e i testi della collezione?
- **Che cosa mostra**: la collezione si distribuisce su 8 città europee distinte, mettendo a confronto i centri italiani tra Quattrocento e Ottocento (Firenze, Ferrara, Recanati, Milano) e le città europee legate alle grandi guerre moderne e contemporanee (Nancy, Madrid, Parigi, Londra).
- **Che cosa nasconde**: il campo `luogo` registra il luogo di creazione o di prima pubblicazione dell'opera, non la sede museale attuale (ad esempio l'incisione di Callot realizzata a Nancy è conservata al Metropolitan Museum di New York).
- **Fonte delle coordinate**: Wikidata, proprietà P625 (Firenze Q2044, Nancy Q40898, Madrid Q2807, Parigi Q90, Londra Q84, Ferrara Q13362, Recanati Q83362, Milano Q490).

## 2. Beeswarm (RAWGraphs)

- **Domanda**: come si distribuiscono nel tempo le tipologie?
- **Mappatura**: X = `anno`, gruppi = `tipologia`, colore = `tipo`.
- **Che cosa mostra**: il dipinto attraversa l'intero arco cronologico dal 1438 al 1919, mentre tra il 1814 e il 1830 si concentra un nucleo denso di dipinti e generi letterari (lirica e tragedia) legati alle guerre napoleoniche e alla Restaurazione.
- **Che cosa nasconde**: con 8 record ripartiti in 5 tipologie, quattro corsie contengono un solo punto; le datazioni approssimate («1438 circa») vengono ridotte a un anno preciso (`1438`).

## 3. Linea del tempo (TimelineJS)

- **Domanda**: che storia racconta la collezione in ordine di data?
- **Che cosa mostra**: il passaggio dalla visione epico-cavalleresca del Rinascimento (Paolo Uccello 1438, Tasso 1581) alla denuncia delle violenze sui civili e sui soldati (Callot 1633, Goya 1814, Manzoni 1822, Sargent 1919), suddiviso nei due gruppi `Testi` e `Opere`.
- **Che cosa nasconde**: ogni evento possiede una sola data di inizio e la distanza lineare lungo i secoli tende ad avvicinare visivamente le quattro opere comprese tra il 1814 e il 1830.

## 4. Rete (Gephi)

- **Domanda**: quali record sono legati tra loro, e attraverso che cosa?
- **Nodi e archi**: nodi = 8 record (5 opere in cremisi, 3 testi in blu acciaio) e 23 soggetti (in bronzo); archi = 24 legami record–soggetto e 5 collegamenti motivati (4 `motivo`, 1 `contesto`).
- **Che cosa mostra**: la rete si organizza in tre componenti connesse: il polo epico-rinascimentale (Tasso–Paolo Uccello), il polo risorgimentale e post-napoleonico (Leopardi legato a Goya e Delacroix, uniti anche dal soggetto condiviso «patria») e il polo dedicato ai popoli e ai soldati colpiti dalla guerra (Manzoni legato a Callot e Sargent).
- **Che cosa nasconde**: poiché i soggetti non provengono da un vocabolario controllato unico, solo «patria» collega direttamente due record tramite parola chiave; inoltre la posizione geometrica dei nodi dipende dall'algoritmo di layout e non misura distanze storiche.

## 5. Viste collegate (Palladio)

- **Domanda**: che cosa cambia nei luoghi e nelle relazioni se guardo un solo periodo?
- **Dati**: una tabella con una riga per record; coordinate «latitudine,longitudine» in una colonna; soggetti separati da punto e virgola.
- **Che cosa mostra**: filtrando l'intervallo 1814–1830 emergono quattro città (Madrid, Recanati, Milano, Parigi) e le relazioni tra Goya, Leopardi, Manzoni e Delacroix; selezionando il Novecento rimane isolata Londra con il dipinto di Sargent sulla Prima guerra mondiale.
- **Che cosa nasconde**: la tabella piatta conserva nella colonna `collegato_a` soltanto i titoli collegati, senza il tipo di relazione, il verso citato e la motivazione; il progetto si salva sul computer e si documenta con schermate.

## Confronto tra gli strumenti

| Strumento | Che cosa fa bene | Dove vive il risultato |
| --- | --- | --- |
| Leaflet | mappe interattive dentro il proprio sito | nella pagina, scritto in JavaScript |
| RAWGraphs | grafici non convenzionali da una tabella | un file SVG da salvare nel sito |
| TimelineJS | racconti in ordine di tempo, con immagini | nella pagina via libreria JS (o su Knight Lab con Google Sheets) |
| Gephi | analisi e disegno di reti | un file GEXF e un'immagine esportata |
| Palladio | più viste collegate e filtri su una sola tabella | sul proprio computer: si documenta con schermate |
