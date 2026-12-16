# Scheda del dataset: La guerra tra parole e immagini

## 1. Informazioni generali

| Voce | Valore |
| --- | --- |
| Titolo | La guerra tra parole e immagini |
| Curatore | Anastasiia Hadetska |
| Data | 2026 |
| Record | 5 oggetti, 3 testi, 5 collegamenti |
| Copertura temporale | 1438 – 1919 |
| Copertura geografica | Firenze, Nancy, Madrid, Parigi, Londra, Ferrara, Recanati, Milano |
| Licenza dei dati | CC BY 4.0 |
| Immagini | 1 record con immagine (`OGG-0003`); riproduzione fotografica dal Museo Nacional del Prado via Wikimedia Commons, Pubblico dominio |
| Formato | JavaScript (dati/dati.js); i record sono oggetti con campi e valori |
| Indirizzo | https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/esercizi/esercizio-3/ |

## 2. I campi

| Campo | Tipo | Obbligatorio | Si applica a | Vocabolario o regola |
| --- | --- | --- | --- | --- |
| id | testo | sì | tutti | `OGG-0001`–`OGG-0005` per gli oggetti, `TXT-0001`–`TXT-0003` per i testi |
| tipo | vocabolario | sì | tutti | `oggetto`, `testo` |
| titolo | testo | sì | tutti | titolo proprio per i testi; titolo attribuito o catalografico per gli oggetti |
| autore | testo | no | tutti | forma «Nome Cognome» |
| anno | numero | sì | tutti | anno di riferimento (numero intero; negativo per le date a.C.) |
| datazione | testo | no | tutti | espressione cronologica leggibile (es. «1438 circa», «1814») |
| luogo | testo | no | tutti | luogo di creazione o di prima pubblicazione dell'opera |
| tipologia | vocabolario | sì | tutti | oggetti: `Dipinto`, `Incisione`; testi: `Poema`, `Lirica`, `Tragedia` |
| materia | testo | no | oggetti | tecnica e supporto (es. «Tempera su tavola», «Olio su tela») |
| forma | testo | no | testi | forma metrica (`Ottave di endecasillabi`, `Canzone`, `Strofe di dodecasillabi`) |
| soggetti | lista | no | tutti | 3 parole chiave in minuscolo |
| descrizione | testo | sì | tutti | testo libero in una o due frasi, con indicazione dell'istituzione e del numero di catalogo/inventario |
| licenza | vocabolario | sì | tutti | `Pubblico dominio` |
| testo | testo lungo | sì | testi | trascrizione dall'edizione di riferimento in pubblico dominio |
| tei | testo | no | testi | percorso del file XML/TEI nella cartella `tei/` (`tei/gerusalemme-liberata-1.xml`) |
| teiStile | testo | no | testi | percorso del foglio di stile CSS dell'edizione TEI (`tei/gerusalemme-liberata-1.css`) |
| immagine | testo | no | tutti | percorso del file nella cartella `immagini/` (`immagini/goya-3-maggio-1808.jpg`) |
| alt | testo | sì, se c'è l'immagine | tutti | descrizione sintetica del contenuto visivo dell'immagine in una frase |
| crediti | testo | sì, se c'è l'immagine | tutti | autore, fonte dell'immagine e licenza |

## 3. I collegamenti

| Tipo | Significato | Quanti |
| --- | --- | --- |
| evoca | il testo nomina o descrive l'oggetto | 0 |
| illustra | l'oggetto raffigura un tema o un passo del testo | 0 |
| motivo | testo e oggetto condividono un motivo | 4 |
| contesto | testo e oggetto condividono un contesto storico o culturale | 1 |

## 4. Fonti e criteri

Le schede delle cinque opere d'arte sono state redatte a partire dai cataloghi online ufficiali dei musei che le conservano: Gallerie degli Uffizi (Firenze), The Metropolitan Museum of Art (New York), Museo Nacional del Prado (Madrid), Musée du Louvre (Parigi) e Imperial War Museums (Londra). I tre testi letterari provengono da edizioni in pubblico dominio su Wikisource. L'unica immagine riprodotta (`OGG-0003`) è tratta da Wikimedia Commons con licenza di pubblico dominio.
