# Scheda del dataset: Scrinium: letteratura e arte russa

## 1. Informazioni generali

| Voce | Valore |
| --- | --- |
| Titolo | Scrinium: letteratura e arte russa |
| Curatore | Anastasiia Hadetska |
| Data | dicembre 2026 |
| Record | 6 oggetti, 6 testi, 6 collegamenti |
| Copertura temporale | 1753 – 1915 |
| Copertura geografica | Russia: San Pietroburgo, Mosca, Ovstug, Pavlovskoe |
| Licenza dei dati | CC0 1.0 |
| Immagini | 6 record su 12 (tutti gli oggetti), provenienti da Wikimedia Commons in Pubblico dominio; i 6 testi mostrano un segnaposto |
| Formato | JavaScript (dati/dati.js); i record sono oggetti con campi e valori |
| Indirizzo | https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/ |

## 2. I campi

| Campo | Tipo | Obbligatorio | Si applica a | Vocabolario o regola |
| --- | --- | --- | --- | --- |
| id | testo | sì | tutti | OGG-0000 per gli oggetti, TXT-0000 per i testi |
| tipo | vocabolario | sì | tutti | oggetto, testo |
| titolo | testo | sì | tutti | titolo in italiano per gli oggetti; titolo italiano seguito dal titolo originale russo tra parentesi per i testi |
| autore | testo | no | tutti | «Nome Cognome» per artisti e poeti |
| anno | numero | sì | tutti | anno di riferimento; per le opere realizzate su più anni si indica l'anno di completamento (es. 1898 per il periodo 1881–1898) |
| datazione | testo | no | tutti | anno singolo o intervallo cronologico (es. «1881–1898») |
| luogo | testo | no | tutti | luogo di creazione o conservazione associato all'opera |
| tipologia | vocabolario | sì | tutti | oggetti: Arredo, Cartografia, Ceramica, Grafica, Oreficeria, Pittura, Strumento scientifico, Tessile; testi: Lirica, Poema |
| materia | testo | no | oggetti | materia e tecnica secondo il vocabolario ICCD (es. «Olio su tela», «Acquaforte e bulino acquerellati su carta») |
| forma | testo | no | testi | forma metrica: «Quartine di giambi», «Sestine di giambi», «Quartine di corei», «Versi liberi» |
| soggetti | lista | no | tutti | 3 parole chiave in minuscolo (fatta eccezione per i nomi propri come «San Pietroburgo» e «Rus'») |
| descrizione | testo | sì | tutti | testo libero in una o due frasi; per i testi specifica la doppia licenza (originale in pubblico dominio e traduzione italiana in CC BY 4.0) |
| licenza | vocabolario | sì | tutti | Pubblico dominio, CC BY 4.0, CC BY-SA 4.0 |
| testo | testo lungo | sì | testi | trascrizione dell'originale russo da Wikisource (pubblico dominio) seguita dalla traduzione italiana a cura del curatore (CC BY 4.0); un verso per riga, una riga vuota tra le strofe |
| immagine | testo | no | tutti | percorso del file nella cartella immagini/; compilato per tutti i 6 oggetti, vuoto per i 6 testi |
| alt | testo | sì, se c'è l'immagine | tutti | una frase che descrive che cosa si vede nell'immagine |
| crediti | testo | sì, se c'è l'immagine | tutti | museo conservatore, piattaforma di prelievo e licenza dell'immagine |

## 3. I collegamenti

| Tipo | Significato | Quanti |
| --- | --- | --- |
| evoca | il testo nomina o descrive l'oggetto | 2 |
| illustra | l'oggetto raffigura un tema o un passo del testo | 0 |
| motivo | testo e oggetto condividono un motivo | 3 |
| contesto | testo e oggetto condividono un contesto storico o culturale | 1 |

## 4. Fonti e criteri

La collezione raccoglie 6 opere d'arte figurative e 6 componimenti poetici della tradizione russa compresi tra il XVIII e l'inizio del XX secolo, selezionati per costruire sei coppie tematiche e culturali. Le opere visive sono dipinti e incisioni conservati presso il Museo Russo e l'Ermitage di San Pietroburgo, la Galleria Tret'jakov di Mosca e lo Stedelijk Museum di Amsterdam; le riproduzioni digitali sono state reperite su Wikimedia Commons in regime di pubblico dominio. I testi poetici originali sono trascritti dalle edizioni in pubblico dominio di Wikisource in lingua russa (ru.wikisource.org) e accompagnati da una traduzione italiana originale rilasciata con licenza CC BY 4.0 (a cura del curatore del repository); i passi citati nei collegamenti riprendono la versione italiana per facilitare la lettura nel catalogo. Nello schema è stata aggiunta la voce «Pittura» al vocabolario controllato della tipologia degli oggetti per descrivere correttamente i dipinti su tela. Limiti del dataset: i luoghi non dispongono di coordinate geografiche e le versioni bilingui dei testi sono raccolte all'interno di un unico campo testuale.
