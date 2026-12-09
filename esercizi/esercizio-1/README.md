# Esercizio 1: due schede, un testo e un oggetto

Due pagine HTML con lo stesso foglio di stile esterno e lo stesso schema: la scheda di un testo (*Alla sera* di Ugo Foscolo) e quella di un oggetto con immagine (*Studio di figura maschile* di ambito carraccesco).

Indirizzo: (https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/esercizi/esercizio-1/)

| File | Che cosa contiene |
| --- | --- |
| `index.html` | la pagina iniziale, con i link alle due schede |
| `testo.html` | la scheda del testo: metadati, versi, link ai dati, nuvola di parole di Voyant in un `<iframe>` |
| `oggetto.html` | la scheda dell'oggetto: immagine con `alt` e crediti, metadati, link ai dati |
| `stile.css` | il foglio di stile esterno, comune alle tre pagine |
| `dati/schema.csv` | lo schema comune: i campi, con tipo, obbligatorietà, a che cosa si applicano e regola |
| `dati/testo.csv`, `dati/testo.json` | la scheda del testo in CSV e in JSON |
| `dati/oggetto.csv`, `dati/oggetto.json` | la scheda dell'oggetto in CSV e in JSON |
| `testo/alla-sera.txt` | il testo semplice, che Voyant legge dall'indirizzo pubblico |
| `immagini/studio-figura-maschile.jpg` | l'immagine dell'oggetto: riproduzione fotografica da Wikimedia Commons, Pubblico dominio |

L'`<iframe>` di Voyant usa l'indirizzo GitHub Pages di `alla-sera.txt`: finché il file non è pubblicato su GitHub, il riquadro di Voyant resta vuoto o segnala un errore; il resto della pagina funziona anche dal computer.

Per l'immagine dell'oggetto, trattandosi di una riproduzione fotografica tratta da Wikimedia Commons (`File:Carracci,_Annibale_-_Studio_di_nudo.jpg`) con fotografo non indicato, nei crediti sono riportati autore sconosciuto della riproduzione, fonte (Wikimedia Commons) e licenza (Pubblico dominio).
