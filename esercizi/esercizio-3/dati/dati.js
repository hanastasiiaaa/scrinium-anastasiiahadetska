/* =====================================================================
   DATI DELLA COLLEZIONE — Esercizio 3: «La guerra tra parole e immagini»
   ===================================================================== */

const CATALOGO = {
  titolo: "La guerra tra parole e immagini",
  sottotitolo: "Cinque opere d'arte e tre testi letterari dal Rinascimento alla Grande Guerra",
  curatore: "Anastasiia Hadetska",
  licenzaDati: "CC BY 4.0",
  indirizzoBase: "https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/esercizi/esercizio-3/",
  repository: "https://github.com/hanastasiiaaa/scrinium-anastasiiahadetska",
  cartella: "esercizi/esercizio-3"
};

/* I record: prima le opere d'arte, poi i testi. */
const RECORD = [
  {
    id: "OGG-0001",
    tipo: "oggetto",
    titolo: "Battaglia di San Romano (Disarcionamento di Bernardino della Ciarda)",
    autore: "Paolo Uccello",
    anno: 1438,
    datazione: "1438 circa",
    luogo: "Firenze",
    tipologia: "Dipinto",
    materia: "Tempera su tavola",
    soggetti: ["battaglia", "cavalieri", "Rinascimento"],
    descrizione: "Scomparto centrale del trittico celebrativo dello scontro del 1432 tra fiorentini e senesi. Firenze, Gallerie degli Uffizi (inv. 1890 n. 479).",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-0002",
    tipo: "oggetto",
    titolo: "La Pendaison (L'impiccagione), da Les Misères et les Mal-Heures de la Guerre, tav. 11",
    autore: "Jacques Callot",
    anno: 1633,
    datazione: "1633",
    luogo: "Nancy",
    tipologia: "Incisione",
    materia: "Acquaforte su carta",
    soggetti: ["guerra dei Trent'anni", "violenze", "soldati"],
    descrizione: "Tavola 11 della serie dedicata alle devastazioni della guerra dei Trent'anni in Lorena, raffigurante una punizione militare collettiva. New York, The Metropolitan Museum of Art (scheda 420819).",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-0003",
    tipo: "oggetto",
    titolo: "Il 3 maggio 1808 (El tres de mayo de 1808 en Madrid)",
    autore: "Francisco Goya",
    anno: 1814,
    datazione: "1814",
    luogo: "Madrid",
    tipologia: "Dipinto",
    materia: "Olio su tela",
    soggetti: ["fucilazione", "guerre napoleoniche", "resistenza"],
    descrizione: "La rappresaglia dell'esercito francese contro i cittadini madrileni insorti il giorno precedente sulla montagna del Príncipe Pío. Madrid, Museo Nacional del Prado (cat. P000749).",
    licenza: "Pubblico dominio",
    immagine: "immagini/goya-3-maggio-1808.jpg",
    alt: "Dipinto raffigurante un plotone di soldati francesi di spalle che punta i fucili contro un gruppo di civili spagnoli illuminati da una lanterna nella notte, con al centro un uomo in camicia bianca con le braccia alzate",
    crediti: "Francisco Goya, riproduzione fotografica dal Museo Nacional del Prado via Wikimedia Commons, Pubblico dominio"
  },
  {
    id: "OGG-0004",
    tipo: "oggetto",
    titolo: "La Libertà che guida il popolo (La Liberté guidant le peuple)",
    autore: "Eugène Delacroix",
    anno: 1830,
    datazione: "1830",
    luogo: "Parigi",
    tipologia: "Dipinto",
    materia: "Olio su tela",
    soggetti: ["rivoluzione", "barricate", "patria"],
    descrizione: "Allegoria della Libertà che avanza sulle barricate parigine delle Trois Glorieuses impugnando il tricolore francese. Parigi, Musée du Louvre (inv. RF 129).",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "OGG-0005",
    tipo: "oggetto",
    titolo: "Gassed (Gasati)",
    autore: "John Singer Sargent",
    anno: 1919,
    datazione: "1919",
    luogo: "Londra",
    tipologia: "Dipinto",
    materia: "Olio su tela",
    soggetti: ["Prima guerra mondiale", "feriti", "fronte occidentale"],
    descrizione: "Una fila di soldati britannici accecati dall'iprite avanza guidata verso un posto di medicazione sul fronte occidentale nell'agosto 1918. Londra, Imperial War Museums (cat. Art.IWM ART 1460).",
    licenza: "Pubblico dominio",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "TXT-0001",
    tipo: "testo",
    titolo: "Gerusalemme liberata, Canto I, ottave 1–3",
    autore: "Torquato Tasso",
    anno: 1581,
    datazione: "1581",
    luogo: "Ferrara",
    tipologia: "Poema",
    forma: "Ottave di endecasillabi",
    soggetti: ["crociata", "armi", "poema epico"],
    descrizione: "Proemio del poema epico sulla conquista di Gerusalemme, con l'invocazione alla Musa celeste (Wikisource).",
    licenza: "Pubblico dominio",
    testo: `Canto l'arme pietose e 'l capitano
che 'l gran sepolcro liberò di Cristo.
Molto egli oprò co 'l senno e con la mano,
molto soffrì nel glorioso acquisto;
e in van l'Inferno vi s'oppose, e in vano
s'armò d'Asia e di Libia il popol misto.
Il Ciel gli diè favore, e sotto a i santi
segni ridusse i suoi compagni erranti.

O Musa, tu che di caduchi allori
non circondi la fronte in Elicona,
ma su nel cielo infra i beati cori
hai di stelle immortali aurea corona,
tu spira al petto mio celesti ardori,
tu rischiara il mio canto, e tu perdona
s'intesso fregi al ver, s'adorno in parte
d'altri diletti, che de' tuoi, le carte.

Sai che là corre il mondo ove più versi
di sue dolcezze il lusinghier Parnaso,
e che 'l vero, condito in molli versi,
i più schivi allettando ha persuaso.
Così a l'egro fanciul porgiamo aspersi
di soavi licor gli orli del vaso:
succhi amari ingannato intanto ei beve,
e da l'inganno suo vita riceve.`,
    tei: "tei/gerusalemme-liberata-1.xml",
    teiStile: "tei/gerusalemme-liberata-1.css",
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "TXT-0002",
    tipo: "testo",
    titolo: "All'Italia, vv. 1–20",
    autore: "Giacomo Leopardi",
    anno: 1818,
    datazione: "1818",
    luogo: "Recanati",
    tipologia: "Lirica",
    forma: "Canzone",
    soggetti: ["patria", "rovine", "servitù"],
    descrizione: "Prima strofa della canzone civile dedicata alla decadenza dell'Italia dopo le guerre napoleoniche e la Restaurazione (Canti, Firenze, Piatti, 1831).",
    licenza: "Pubblico dominio",
    testo: `O patria mia, vedo le mura e gli archi
e le colonne e i simulacri e l'erme
torri degli avi nostri,
ma la gloria non vedo,
non vedo il lauro e il ferro ond'eran carchi
i nostri padri antichi. Or fatta inerme,
nuda la fronte e nudo il petto mostri.
Oimè quante ferite,
che lividor, che sangue! oh qual ti veggio,
formosissima donna! Io chiedo al cielo
e al mondo: dite dite;
chi la ridusse a tale? E questo è peggio,
che di catene ha carche ambe le braccia;
sì che sparte le chiome e senza velo
siede in terra negletta e sconsolata,
nascondendo la faccia
tra le ginocchia, e piange.
Piangi, che ben hai donde, Italia mia,
le genti a vincer nata
e nella fausta sorte e nella ria.`,
    immagine: "", alt: "", crediti: ""
  },
  {
    id: "TXT-0003",
    tipo: "testo",
    titolo: "Adelchi, Atto III, Coro («Dagli atrii muscosi, dai Fori cadenti»), vv. 1–24",
    autore: "Alessandro Manzoni",
    anno: 1822,
    datazione: "1822",
    luogo: "Milano",
    tipologia: "Tragedia",
    forma: "Strofe di dodecasillabi",
    soggetti: ["invasione", "popoli", "sconfitta"],
    descrizione: "Prime quattro strofe del coro sull'illusione del volgo latino dinanzi allo scontro tra Longobardi e Franchi (Milano, Ferrario, 1822).",
    licenza: "Pubblico dominio",
    testo: `Dagli atrii muscosi, dai Fori cadenti,
dai boschi, dall'arse fucine stridenti,
dai solchi bagnati di servo sudor,
un volgo disperso repente si desta;
intende l'orecchio, solleva la testa
percosso da novo crescente romor.

Dai guardi dubbiosi, dai pavidi volti,
qual raggio di sole da nuvoli folti,
traluce de' padri la fiera virtù:
ne' guardi, ne' volti confuso ed incerto
si mesce e discorda lo spregio sofferto
col misero orgoglio d'un tempo che fu.

S'aduna voglioso, si sperde tremante,
per torti sentieri, con passo vagante,
fra tema e desire, s'avanza e ristà;
e adocchia e rimira scorata e confusa
de' crudi signori la turba diffusa,
che fugge dai brandi, che sosta non ha.

Ansanti li vede, quai trepide fere,
irsuti per tema le fulve criniere,
le note latebre del covo cercar;
e quivi, deposta l'usata minaccia,
le donne superbe, con pallida faccia,
i figli pensosi pensose guatar.`,
    immagine: "", alt: "", crediti: ""
  }
];

/* I collegamenti tra testi e oggetti: tipo, passo citato, motivazione. */
const COLLEGAMENTI = [
  {
    testo: "TXT-0001",
    oggetto: "OGG-0001",
    tipo: "motivo",
    passo: "Canto l'arme pietose e 'l capitano",
    nota: "Sia il proemio tassiano sia la tavola di Paolo Uccello celebrano l'epica delle armi e l'ideale cavalleresco rinascimentale."
  },
  {
    testo: "TXT-0002",
    oggetto: "OGG-0003",
    tipo: "contesto",
    passo: "Oimè quante ferite,",
    nota: "Entrambe le opere nascono nell'Europa post-napoleonica e denunciano le ferite lasciate dagli eserciti invasori sui popoli."
  },
  {
    testo: "TXT-0002",
    oggetto: "OGG-0004",
    tipo: "motivo",
    passo: "O patria mia, vedo le mura e gli archi",
    nota: "Come Delacroix personifica la Libertà che guida il popolo, Leopardi raffigura l'Italia come una figura femminile ferita e incatenata."
  },
  {
    testo: "TXT-0003",
    oggetto: "OGG-0002",
    tipo: "motivo",
    passo: "un volgo disperso repente si desta;",
    nota: "Sia Manzoni sia Callot spostano lo sguardo dai condottieri alle popolazioni inermi travolte dal passaggio degli eserciti."
  },
  {
    testo: "TXT-0003",
    oggetto: "OGG-0005",
    tipo: "motivo",
    passo: "de' crudi signori la turba diffusa,",
    nota: "La rotta dei guerrieri descritta nel coro dell'Adelchi risuona nella processione silenziosa dei soldati feriti dipinta da Sargent."
  }
];
