# Esercizio 3: La guerra tra parole e immagini

Il kit di Scrinium adattato a una piccola collezione: cinque opere d'arte e tre testi della letteratura italiana sul tema della guerra, con cinque collegamenti motivati.

Indirizzo del sito: https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/esercizi/esercizio-3/

## Che cosa è stato fatto, punto per punto

| Passo dell'esercizio | Dove si vede |
| --- | --- |
| Almeno 5 record nuovi, da cataloghi esistenti | `dati/dati.js`: 5 opere e 3 testi |
| 2 collegamenti motivati | `dati/dati.js`, `COLLEGAMENTI`: 5 collegamenti, quattro «motivo» e un «contesto» |
| CATALOGO compilato | titolo, sottotitolo, curatore, licenza, indirizzo del sito e del repository |
| Un'immagine con alt e crediti | `immagini/goya-3-maggio-1808.jpg`, nel record `OGG-0003` (*Il 3 maggio 1808* di Francisco Goya) |
| Edizione XML/TEI collegata | `tei/gerusalemme-liberata-1.xml` e `tei/gerusalemme-liberata-1.css`, campi `tei` e `teiStile` del record `TXT-0001` |
| Palette, caratteri e impaginazione cambiati | `stile/stile.css`: palette pietra/ferro/cremisi, intestazione con marchio a sinistra e menu a destra, apertura a due colonne; il `<link>` di `index.html` carica Lora, Crimson Pro e Inter |
| Presentazione | il testo della pagina di apertura in `index.html` |
| Visualizzazioni (lezione 12) | `visualizzazioni/`: mappa Leaflet, beeswarm RAWGraphs, linea del tempo TimelineJS, rete Gephi, viste collegate Palladio, con il commento in `visualizzazione.md`; leggono lo stesso `dati/dati.js`. Voce «Visualizzazioni» nel menu |

`js/app.js` mantiene la modifica del kit nella tabella della pagina Dati (`annoLeggibile()`).

## Fonti

- [Paolo Uccello, *Battaglia di San Romano (Disarcionamento di Bernardino della Ciarda)*: Gallerie degli Uffizi, Firenze (inv. 1890 n. 479)](https://www.uffizi.it/opere/battaglia-di-san-romano#descrizione)
- [Jacques Callot, *L'impiccagione (La Pendaison)*, da *Les Grandes Misères de la guerre*: The Metropolitan Museum of Art, New York](https://www.metmuseum.org/art/collection/search/420819)
- [Francisco Goya, *Il 3 maggio 1808 (El tres de mayo de 1808 en Madrid)*: Museo Nacional del Prado, Madrid (cat. P000749)](https://www.museodelprado.es/en/the-collection/art-work/the-3rd-of-may-1808-in-madrid-or-the-executions/7665596f-fa9a-4349-a8dc-b5cd9aaeaeda); [riproduzione fotografica da Wikimedia Commons, Pubblico dominio](https://commons.wikimedia.org/wiki/File:El_Tres_de_Mayo,_by_Francisco_de_Goya,_from_Prado_thin_black_margin.jpg)
- [Eugène Delacroix, *La Libertà che guida il popolo*: Musée du Louvre, Parigi (inv. RF 129)](https://collections.louvre.fr/en/ark:/53355/cl010065872)
- [John Singer Sargent, *Gassed*: Imperial War Museums, Londra (cat. Art.IWM ART 1460)](https://memorials.iwm.org.uk/memorial/82025)
- I testi di Torquato Tasso ([*Gerusalemme liberata*](https://it.wikisource.org/wiki/Gerusalemme_liberata/Canto_primo), 1581), Giacomo Leopardi ([*All'Italia*](https://it.wikisource.org/wiki/Canti_(Leopardi_-_Donati)/I._All%27Italia), 1818) e Alessandro Manzoni ([*Adelchi*](https://it.wikisource.org/wiki/Coro_(Adelchi,_atto_III)_(Lucas)), 1822) sono di pubblico dominio (Wikisource)
