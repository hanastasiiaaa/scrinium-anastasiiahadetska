/* =====================================================================
   DATI DELLA COLLEZIONE
   ---------------------------------------------------------------------
   Catalogo: letteratura e arte russa (6 oggetti e 6 testi collegati).
   ===================================================================== */

/* Informazioni sul catalogo: compaiono nell'intestazione e nel piè di pagina. */
const CATALOGO = {
  titolo: "Scrinium: letteratura e arte russa",
  sottotitolo: "Sei opere d'arte e sei poesie russe, collegate tra loro",
  curatore: "Anastasiia Hadetska",
  licenzaDati: "CC0 1.0",
  indirizzoBase: "https://hanastasiiaaa.github.io/scrinium-anastasiiahadetska/kit-scrinium/",
  repository: "https://github.com/hanastasiiaaa/scrinium-anastasiiahadetska",
  cartella: "kit-scrinium"
};

/* I record: oggetti e testi insieme. */
const RECORD = [
  {
    id: "OGG-0001",
    tipo: "oggetto",
    titolo: "La nona onda",
    autore: "Ivan Ajvazovskij",
    anno: 1850,
    datazione: "1850",
    luogo: "San Pietroburgo",
    tipologia: "Pittura",
    materia: "Olio su tela",
    soggetti: ["mare", "tempesta", "naufragio"],
    descrizione: "Gruppo di naufraghi aggrappati a un albero spezzato affronta l'onda più imponente illuminata dal sole nascente.",
    licenza: "Pubblico dominio",
    immagine: "immagini/ajvazovskij-nona-onda.jpg",
    alt: "Dipinto marino con onde altissime verde-azzurre, naufraghi aggrappati a un relitto in primo piano e luce dorata all'orizzonte.",
    crediti: "Museo Russo, San Pietroburgo – Wikimedia Commons, Pubblico dominio"
  },
  {
    id: "OGG-0002",
    tipo: "oggetto",
    titolo: "Autunno d'oro",
    autore: "Isaak Levitan",
    anno: 1895,
    datazione: "1895",
    luogo: "Mosca",
    tipologia: "Pittura",
    materia: "Olio su tela",
    soggetti: ["autunno", "paesaggio", "fiume"],
    descrizione: "Veduta di un fiume placido costeggiato da betulle dalle foglie dorate sotto un cielo terso d'inizio autunno.",
    licenza: "Pubblico dominio",
    immagine: "immagini/levitan-autunno-oro.jpg",
    alt: "Paesaggio autunnale con un corso d'acqua blu intenso che serpeggia tra prati e betulle dalle chiome giallo oro.",
    crediti: "Galleria Tret'jakov, Mosca – Wikimedia Commons, Pubblico dominio"
  },
  {
    id: "OGG-0003",
    tipo: "oggetto",
    titolo: "Inverno",
    autore: "Ivan Šiškin",
    anno: 1890,
    datazione: "1890",
    luogo: "San Pietroburgo",
    tipologia: "Pittura",
    materia: "Olio su tela",
    soggetti: ["inverno", "neve", "bosco"],
    descrizione: "Foresta di conifere immersa nel silenzio della neve alta, attraversata da lame di luce invernale tra i tronchi.",
    licenza: "Pubblico dominio",
    immagine: "immagini/siskin-inverno.jpeg",
    alt: "Interno di un bosco di abeti e pini ricoperti da uno strato spesso di neve bianca, illuminato da raggi di sole.",
    crediti: "Museo Russo, San Pietroburgo – Wikimedia Commons, Pubblico dominio"
  },
  {
    id: "OGG-0004",
    tipo: "oggetto",
    titolo: "Bogatyr'",
    autore: "Viktor Vasnecov",
    anno: 1898,
    datazione: "1881–1898 circa",
    luogo: "Mosca",
    tipologia: "Pittura",
    materia: "Olio su tela",
    soggetti: ["epica", "folclore", "Rus'"],
    descrizione: "I tre leggendari cavalieri delle byliny russe — Dobrynja Nikitič, Il'ja Muromec e Alëša Popovič — vigilano a cavallo sulla steppa.",
    licenza: "Pubblico dominio",
    immagine: "immagini/vasnecov-bogatyr.jpeg",
    alt: "Tre cavalieri medievali russi in armatura su cavalli da guerra affiancati davanti a una vasta steppa e a giovani abeti.",
    crediti: "Galleria Tret'jakov, Mosca – Wikimedia Commons, Pubblico dominio"
  },
    {
    id: "OGG-0005",
    tipo: "oggetto",
    titolo: "Veduta della Neva e dell'Ammiragliato",
    autore: "Michail Machaev",
    anno: 1753,
    datazione: "1753",
    luogo: "San Pietroburgo",
    tipologia: "Grafica",
    materia: "Acquaforte e bulino acquerellati su carta",
    soggetti: ["architettura", "San Pietroburgo", "veduta"],
    descrizione: "Prospettiva lungo il fiume Neva tra il Palazzo d'Inverno e l'Accademia delle Scienze, dominata dalla guglia dell'Ammiragliato; incisa da Grigorij Kačalov su disegno di Michail Machaev.",
    licenza: "Pubblico dominio",
    immagine: "immagini/machaev-ammiragliato.jpg",
    alt: "Incisione settecentesca acquerellata con imbarcazioni sul fiume Neva in primo piano e la guglia dell'Ammiragliato sullo sfondo.",
    crediti: "Museo dell'Ermitage, San Pietroburgo – Wikimedia Commons, Pubblico dominio"
  },
    {
    id: "OGG-0006",
    tipo: "oggetto",
    titolo: "Suprematismo",
    autore: "Kazimir Malevič",
    anno: 1915,
    datazione: "1915",
    luogo: "San Pietroburgo",
    tipologia: "Pittura",
    materia: "Olio su tela",
    soggetti: ["avanguardia", "geometria", "colore"],
    descrizione: "Composizione non oggettiva di rettangoli, barre e piani colorati sospesi dinamicamente su fondo bianco.",
    licenza: "Pubblico dominio",
    immagine: "immagini/malevic-suprematismo.jpg",
    alt: "Dipinto astratto con forme geometriche nere, rosse, gialle e blu disposte diagonalmente su sfondo bianco.",
    crediti: "Stedelijk Museum, Amsterdam – Wikimedia Commons, Pubblico dominio"
  },
  {
    id: "TXT-0001",
    tipo: "testo",
    titolo: "La vela (Парус)",
    autore: "Michail Lermontov",
    anno: 1832,
    datazione: "1832",
    luogo: "San Pietroburgo",
    tipologia: "Lirica",
    forma: "Quartine di giambi",
    soggetti: ["mare", "tempesta", "libertà"],
    descrizione: "Una vela solitaria solca il mare azzurro invocando la tempesta come unica condizione di quiete. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "Белеет парус одинокой\nВ тумане моря голубом!..\nЧто ищет он в стране далекой?\nЧто кинул он в краю родном?..\n\nИграют волны — ветер свищет,\nИ мачта гнется и скрыпит…\nУвы! он счастия не ищет\nИ не от счастия бежит!\n\nПод ним струя светлей лазури,\nНад ним луч солнца золотой…\nА он, мятежный, просит бури,\nКак будто в бурях есть покой!\n\n--- Traduzione italiana ---\n\nBiancheggia una vela solitaria\nnella nebbia azzurra del mare!..\nChe cosa cerca in una terra lontana?\nChe cosa ha lasciato nel paese natio?..\n\nGiocano le onde, il vento fischia,\ne l'albero si piega e scricchiola…\nAhimè! Non cerca la felicità\ne non fugge dalla felicità!\n\nSotto di lei una corrente più chiara dell'azzurro,\nsopra di lei un raggio d'oro del sole…\nMa lei, ribelle, chiede la tempesta,\ncome se nelle tempeste ci fosse la quiete!",
    immagine: "",
    alt: "",
    crediti: ""
  },
  {
    id: "TXT-0002",
    tipo: "testo",
    titolo: "C'è nell'autunno iniziale... (Есть в осени первоначальной...)",
    autore: "Fëdor Tjutčev",
    anno: 1857,
    datazione: "1857",
    luogo: "Ovstug",
    tipologia: "Lirica",
    forma: "Quartine di giambi",
    soggetti: ["autunno", "paesaggio", "quiete"],
    descrizione: "La breve stagione limpida dell'inizio d'autunno sospesa tra la mietitura e i primi rigori invernali. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "Есть в осени первоначальной\nКороткая, но дивная пора —\nВесь день стоит как бы хрустальный,\nИ лучезарны вечера...\n\nГде бодрый серп гулял и падал колос,\nТеперь уж пусто всё — простор везде, —\nЛишь паутины тонкий волос\nБлестит на праздной борозде.\n\nПустеет воздух, птиц не слышно боле,\nНо далеко еще до первых зимних бурь —\nИ льется чистая и теплая лазурь\nНа отдыхающее поле...\n\n--- Traduzione italiana ---\n\nC'è nell'autunno iniziale\nuna breve ma meravigliosa stagione:\ntutto il giorno sta come di cristallo,\ne sono luminose le sere...\n\nDove passò la falce vigorosa e cadde la spiga,\nora tutto è già vuoto, ovunque c'è spazio;\nsolo un sottile filo di ragnatela\nbrilla sul solco inoperoso.\n\nSi svuota l'aria, non si odono più gli uccelli,\nma sono ancora lontane le prime tempeste d'inverno,\ne si riversa un azzurro puro e tiepido\nsul campo che riposa...",
    immagine: "",
    alt: "",
    crediti: ""
  },
  {
    id: "TXT-0003",
    tipo: "testo",
    titolo: "Mattino d'inverno (Зимнее утро)",
    autore: "Aleksandr Puškin",
    anno: 1829,
    datazione: "1829",
    luogo: "Pavlovskoe",
    tipologia: "Lirica",
    forma: "Sestine di giambi",
    soggetti: ["inverno", "neve", "natura"],
    descrizione: "Il risveglio luminoso di una giornata gelida e soleggiata dopo una notte di bufera nella campagna russa. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "Мороз и солнце; день чудесный!\nЕще ты дремлешь, друг прелестный —\nПора, красавица, проснись:\nОткрой сомкнуты негой взоры\nНавстречу северной Авроры,\nЗвездою севера явись!\n\nВечор, ты помнишь, вьюга злилась,\nНа мутном небе мгла носилась;\nЛуна, как бледное пятно,\nСквозь тучи мрачные желтела,\nИ ты печальная сидела —\nА нынче... погляди в окно:\n\nПод голубыми небесами\nВеликолепными коврами,\nБлестя на солнце, снег лежит;\nПрозрачный лес один чернеет,\nИ ель сквозь иней зеленеет,\nИ речка подо льдом блестит.\n\nВся комната янтарным блеском\nОзарена. Веселым треском\nТрещит затопленная печь.\nПриятно думать у лежанки.\nНо знаешь: не велеть ли в санки\nКобылку бурую запречь?\n\nСкользя по утреннему снегу,\nДруг милый, предадимся бегу\nНетерпеливого коня\nИ навестим поля пустые,\nЛеса, недавно столь густые,\nИ берег, милый для меня.\n\n--- Traduzione italiana ---\n\nGelo e sole: giorno meraviglioso!\nAncora sonnecchi, amica incantevole;\nè ora, bellezza, svègliati:\napri gli occhi socchiusi dal languore\nincontro all'Aurora del nord,\nappari come stella del settentrione!\n\nIeri sera, ricordi, la bufera infuriava,\nsul cielo torbido vagava la foschia;\nla luna, come una macchia pallida,\ningialliva attraverso le nubi cupe,\ne tu sedevi triste...\nMa oggi... guarda alla finestra:\n\nSotto i cieli azzurri,\ncome splendidi tappeti,\nbrillando al sole giace la neve;\nsolo il bosco trasparente nereggia,\ne l'abete verdeggia attraverso la brina,\ne il fiume scintilla sotto il ghiaccio.\n\nTutta la stanza d'un bagliore d'ambra\nè illuminata. Con allegro crepitio\nscoppietta la stufa accesa.\nÈ piacevole pensare accanto al focolare.\nMa sai: non dovremmo far attaccare alla slitta\nla cavallina baia?\n\nScivolando sulla neve del mattino,\ncara amica, abbandoniamoci alla corsa\ndel cavallo impaziente\ne visitiamo i campi deserti,\ni boschi poco fa così folti,\ne la riva a me tanto cara.",
    immagine: "",
    alt: "",
    crediti: ""
  },
  {
    id: "TXT-0004",
    tipo: "testo",
    titolo: "Oh tu, Rus', mia terra natia... (Гой ты, Русь, моя родная...)",
    autore: "Sergej Esenin",
    anno: 1914,
    datazione: "1914",
    luogo: "Mosca",
    tipologia: "Lirica",
    forma: "Quartine di corei",
    soggetti: ["patria", "folclore", "campagna"],
    descrizione: "Canto d'amore per la Rus' contadina e tradizionale, preferita persino alla promessa del paradiso. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "Гой ты, Русь, моя родная,\nХаты — в ризах образа…\nНе видать конца и края —\nТолько синь сосет глаза.\n\nКак захожий богомолец,\nЯ смотрю твои поля.\nА у низеньких околиц\nЗвонно чахнут тополя.\n\nПахнет яблоком и медом\nПо церквам твой кроткий Спас.\nИ гудит за корогодом\nНа лугах веселый пляс.\n\nПобегу по мятой стежке\nНа приволь зеленых лех,\nМне навстречу, как сережки,\nПрозвенит девичий смех.\n\nЕсли крикнет рать святая:\n«Кинь ты Русь, живи в раю!»\nЯ скажу: «Не надо рая,\nДайте родину мою».\n\n--- Traduzione italiana ---\n\nOh tu, Rus', mia terra natia,\nle isbe con le icone nei paramenti…\nNon si vede né fine né confine,\nsolo l'azzurro attira gli occhi.\n\nCome un pellegrino di passaggio,\nosservo i tuoi campi.\nE presso i bassi recinti dei villaggi\nstormiscono sonori i pioppi.\n\nProfuma di mela e di miele\nnelle tue chiese il tuo mite Salvatore.\nE risuona dietro il girotondo\nsui prati una danza allegra.\n\nCorrerò lungo il sentiero battuto\nverso la distesa dei campi verdi;\nmi verrà incontro, come orecchini,\nil tintinnio d'una risata di ragazza.\n\nSe griderà una schiera santa:\n«Lascia la Rus', vivi in paradiso!»\nIo dirò: «Non voglio il paradiso,\ndatemi la mia patria».",
    immagine: "",
    alt: "",
    crediti: ""
  },
  {
    id: "TXT-0005",
    tipo: "testo",
    titolo: "L'Ammiragliato (Адмиралтейство)",
    autore: "Osip Mandel'štam",
    anno: 1913,
    datazione: "1913",
    luogo: "San Pietroburgo",
    tipologia: "Lirica",
    forma: "Quartine di giambi",
    soggetti: ["architettura", "San Pietroburgo", "proporzione"],
    descrizione: "Celebrazione acmeista del palazzo dell'Ammiragliato di San Pietroburgo come emblema di equilibrio costruttivo. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "В столице северной томится пыльный тополь,\nЗапутался в листве прозрачный циферблат,\nИ в темной зелени фрегат или акрополь\nСияет издали, воде и небу брат.\n\nЛадья воздушная и мачта-недотрога,\nСлужа линейкою преемникам Петра,\nОн учит: красота не прихоть полубога,\nА хищный глазомер простого столяра.\n\nНам четырех стихий приязненно господство;\nНо создал пятую свободный человек:\nНе отрицает ли пространства превосходство\nСей целомудренно построенный ковчег?\n\nСердито лепятся капризные Медузы,\nКак плуги брошены, ржавеют якоря;\nИ вот разорваны трех измерений узы\nИ открываются всемирные моря.\n\n--- Traduzione italiana ---\n\nNella capitale del nord languisce un pioppo polveroso,\nnel fogliame s'è impigliato un quadrante trasparente,\ne nel verde scuro una fregata o un'acropoli\nsplende da lontano, sorella all'acqua e al cielo.\n\nNavicella aerea e alberatura intangibile,\nfungendo da riga per i successori di Pietro,\ninsegna: la bellezza non è il capriccio d'un semidio,\nma il colpo d'occhio rapace d'un semplice falegname.\n\nA noi è amica la signoria dei quattro elementi;\nma un quinto ne ha creato l'uomo libero:\nnon smentisce forse il primato dello spazio\nquest'arca costruita con casta misura?\n\nAdirate si aggrappano le Meduse capricciose,\ncome aratri abbandonati arrugginiscono le ancore;\ned ecco spezzati i vincoli delle tre dimensioni\ne si dischiudono i mari del mondo.",
    immagine: "",
    alt: "",
    crediti: ""
  },
  {
    id: "TXT-0006",
    tipo: "testo",
    titolo: "E voi sapreste? (А вы могли бы?)",
    autore: "Vladimir Majakovskij",
    anno: 1913,
    datazione: "1913",
    luogo: "Mosca",
    tipologia: "Lirica",
    forma: "Versi liberi",
    soggetti: ["avanguardia", "città", "colore"],
    descrizione: "Manifesto poetico futurista che sovverte la realtà quotidiana attraverso macchie di colore e suoni urbani. Originale russo in pubblico dominio; traduzione italiana in CC BY 4.0.",
    licenza: "CC BY 4.0",
    testo: "Я сразу смазал карту будня,\nплеснувши краску из стакана;\nя показал на блюде студня\nкосые скулы океана.\nНа чешуе жестяной рыбы\nпрочел я зовы новых губ.\nА вы\nноктюрн сыграть\nмогли бы\nна флейте водосточных труб?\n\n--- Traduzione italiana ---\n\nHo subito cancellato la mappa del quotidiano,\ngettando colore da un bicchiere;\nho mostrato su un piatto di gelatina\ngli zigomi obliqui dell'oceano.\nSulle squame d'un pesce di latta\nho letto i richiami di nuove labbra.\nE voi\nun notturno suonare\nsapreste\nsul flauto delle grondaie?",
    immagine: "",
    alt: "",
    crediti: ""
  }
];

/* I collegamenti tra un testo e un oggetto.
   tipo: "evoca", "illustra", "motivo" oppure "contesto".
   passo: una frase copiata esattamente dalla traduzione italiana del testo.
   nota: la motivazione, sempre obbligatoria. */
const COLLEGAMENTI = [
  {
    testo: "TXT-0001",
    oggetto: "OGG-0001",
    tipo: "motivo",
    passo: "chiede la tempesta",
    nota: "La tempesta marina e il confronto tra l'individuo e gli elementi scatenati uniscono il lirismo romantico di Lermontov e il dramma marino di Ajvazovskij."
  },
  {
    testo: "TXT-0002",
    oggetto: "OGG-0002",
    tipo: "motivo",
    passo: "C'è nell'autunno iniziale",
    nota: "La luce cristallina e i colori dorati dell'inizio d'autunno descritti da Tjutčev trovano corrispondenza visiva nel paesaggio fluviale di Levitan."
  },
  {
    testo: "TXT-0003",
    oggetto: "OGG-0003",
    tipo: "motivo",
    passo: "brillando al sole giace la neve",
    nota: "Il silenzio della foresta invernale sotto la neve illuminata dal sole accomuna i versi di Puškin e la pittura di paesaggio di Šiškin."
  },
  {
    testo: "TXT-0004",
    oggetto: "OGG-0004",
    tipo: "evoca",
    passo: "Oh tu, Rus', mia terra natia",
    nota: "Il richiamo alla Rus' tradizionale e all'immaginario antico collega la poesia contadina di Esenin all'epopea cavalleresca dipinta da Vasnecov."
  },
  {
    testo: "TXT-0005",
    oggetto: "OGG-0005",
    tipo: "evoca",
    passo: "Navicella aerea e alberatura intangibile",
    nota: "L'architettura dell'Ammiragliato di San Pietroburgo celebrata da Mandel'štam come modello di proporzione è documentata nella veduta settecentesca di Machaev."
  },
  {
    testo: "TXT-0006",
    oggetto: "OGG-0006",
    tipo: "contesto",
    passo: "gettando colore da un bicchiere",
    nota: "Entrambe le opere nascono nel clima delle avanguardie russe degli anni Dieci del Novecento, accomunate dal rifiuto della mimesi tradizionale in favore di pure forme e macchie di colore."
  }
];
