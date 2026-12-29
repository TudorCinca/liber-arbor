import type { StudyPath } from '../types';

export const studyPaths: StudyPath[] = [
  {
    id: 'intro-kabbalah', title: 'Introduzione alla Kabbalah', level: 'introduttivo',
    description: 'Distingui tradizione ebraica, Qabalah ermetica e uso thelemico. Impara la mappa di base.',
    lessons: [
      { id: 'k1', title: 'Cos\'è la Kabbalah?', summary: 'Origini, significato del termine, confini storici.', content: 'La Kabbalah è una tradizione mistica ebraica con sviluppi storici complessi (Sefer Yetzirah, Bahir, Zohar, Lurianesimo). La Qabalah ermetica occidentale ne eredita simboli e strutture, ma li rilegge in contesti diversi. Studiare bene significa distinguere fonti, lingue, epoche e obiettivi.' },
      { id: 'k2', title: 'L\'Albero della Vita', summary: 'La mappa: 10 Sephiroth e 22 sentieri.', content: 'L\'Albero della Vita è un diagramma di relazioni. Le 10 Sephiroth sono emanazioni/qualità; i 22 sentieri le collegano e sono associati alle 22 lettere ebraiche. Non è un "gioco" simbolico: è un modello meditativo e interpretativo, usato in modi diversi dalle varie scuole.' },
      { id: 'k3', title: 'Tradizioni e fonti', summary: 'Come leggere le fonti senza confonderle.', content: 'Prima regola: attribuire. Una corrispondenza in 777 non è la stessa cosa di un passaggio dello Zohar. Usa il profilo di tradizione per capire da dove viene un\'idea.' },
    ],
  },
  {
    id: 'sephiroth-base', title: 'Le dieci Sephiroth', level: 'introduttivo',
    description: 'Studio progressivo delle dieci emanazioni, dal Regno alla Corona.',
    lessons: [
      { id: 's1', title: 'Malkuth e Yesod', summary: 'Dal mondo fisico al fondamento immaginale.', content: 'Malkuth è il Regno, la manifestazione. Yesod è il Fondamento, il livello di immagini, sogni e mediazione psichica. Insieme descrivono come il mondo appare e come viene preparato.' , refs:[{type:'sephirah',id:'malkuth',label:'Malkuth'},{type:'sephirah',id:'yesod',label:'Yesod'}]},
      { id: 's2', title: 'Hod e Netzach', summary: 'Mente e desiderio, forma e forza.', content: 'Hod (Mercurio) struttura, nomina, analizza. Netzach (Venere) desidera, attrae, immagina emotivamente. Il loro equilibrio è essenziale per una pratica sana.', refs:[{type:'sephirah',id:'hod',label:'Hod'},{type:'sephirah',id:'netzach',label:'Netzach'}]},
      { id: 's3', title: 'Tiphereth, il cuore', summary: 'Centro armonico e identità superiore.', content: 'Tiphereth integra gli opposti e coordina l\'Albero. È associata al Sole. Molte scuole occidentali la trattano come luogo di integrazione; distingui sempre le letture religiose dalle letture simboliche.', refs:[{type:'sephirah',id:'tiphereth',label:'Tiphereth'}]},
      { id: 's4', title: 'La triade superiore', summary: 'Chesed, Geburah e la tensione etica.', content: 'Chesed espande, Geburah limita. La misericordia senza limite si dissolve; la severità senza misericordia distrugge.', refs:[{type:'sephirah',id:'chesed',label:'Chesed'},{type:'sephirah',id:'geburah',label:'Geburah'}]},
      { id: 's5', title: 'Le superne', summary: 'Binah, Chokmah, Kether.', content: 'Binah dà forma, Chokmah spinge, Kether unifica. Sono spesso trattate come principi "oltre" la persona ordinaria: approcciale con cautela concettuale.', refs:[{type:'sephirah',id:'binah',label:'Binah'},{type:'sephirah',id:'chokmah',label:'Chokmah'},{type:'sephirah',id:'kether',label:'Kether'}]},
    ],
  },
  {
    id: 'paths-letters', title: 'Le 22 lettere ebraiche', level: 'introduttivo',
    description: 'Alfabeto, categorie e funzione simbolica delle lettere nel Sepher Yetzirah.',
    lessons: [
      { id: 'l1', title: 'Le tre Madri', summary: 'Aleph, Mem, Shin.', content: 'Le Madri rappresentano principi cosmici: Aria, Acqua, Fuoco (secondo la tradizione dello Sepher Yetzirah). Sono assi di equilibrio.', refs:[{type:'letter',id:'aleph',label:'Aleph'},{type:'letter',id:'mem',label:'Mem'},{type:'letter',id:'shin',label:'Shin'}]},
      { id: 'l2', title: 'Le sette Doppie', summary: 'Pianeti e polarità.', content: 'Le doppie sono associate a coppie di opposti e, nelle tradizioni, ai pianeti. Le attribuzioni possono variare per recensione: controlla sempre la fonte.' },
      { id: 'l3', title: 'Le dodici Semplici', summary: 'Zodiaco e direzioni.', content: 'Le semplici sono spesso collegate ai segni zodiacali e a qualità umane. Nella Qabalah ermetica diventano anche chiave dei sentieri e dei Tarocchi.' },
    ],
  },
  {
    id: 'sepher-yetzirah', title: 'Il Sepher Yetzirah', level: 'intermedio',
    description: 'Struttura, 32 vie, lettere e varianti testuali.',
    lessons: [
      { id: 'sy1', title: 'Struttura del testo', summary: 'Capitoli, temi, recensioni.', content: 'Il Sepher Yetzirah è breve ma denso. Presenta cosmologia numerica e linguistica. Le versioni differiscono: non dare per scontata un\'unica forma.' },
      { id: 'sy2', title: 'Le 32 vie', summary: '10 Sephiroth + 22 lettere.', content: 'Le "32 vie della sapienza" sono una categoria tradizionale: 10 numerazioni (Sephiroth) e 22 lettere. Evita di confondere questa struttura con singole mappe moderne dei sentieri.' },
      { id: 'sy3', title: 'Lettere come strumenti', summary: 'Creazione attraverso il linguaggio.', content: 'Il testo descrive la creazione come combinazione di lettere e numeri. È un modello simbolico-linguistico, non una teoria fisica moderna.' },
    ],
  },
  {
    id: 'tarot-thoth', title: 'I 22 Arcani di Thoth', level: 'intermedio',
    description: 'Il mazzo Thoth, le rinominazioni e la lettura simbolica.',
    lessons: [
      { id: 't1', title: 'Thoth vs RWS', summary: 'Perché i nomi cambiano.', content: 'Il Thoth rinomina alcune carte (Adjustment, Lust, Art, Aeon, Universe) per ragioni filosofiche e simboliche. Non è un errore: è una scelta di sistema.', refs:[{type:'tarot',id:'adjustment',label:'Adjustment'},{type:'tarot',id:'lust',label:'Lust'},{type:'tarot',id:'aeon',label:'The Aeon'}]},
      { id: 't2', title: 'Leggere una carta', summary: 'Attribuzione, simbolo, contesto.', content: 'Una carta Thoth si legge su più livelli: lettera ebraica, attribuzione astrologica, posizione sull\'Albero, simbolismo pittorico e testo di Crowley. Mai isolare un solo livello.' },
      { id: 't3', title: 'I percorsi dell\'anima', summary: 'I Trionfi come sentieri.', content: 'Nel sistema GD/Thoth i 22 Trionfi corrispondono ai 22 sentieri che collegano le Sephiroth: un viaggio tra stati di coscienza.' },
    ],
  },
  {
    id: 'intro-hermetic-qabalah', title: 'Introduzione alla Qabalah ermetica', level: 'introduttivo',
    description: 'La sintesi occidentale: Golden Dawn, corrispondenze, Tarot.',
    lessons: [
      { id: 'hq1', title: 'Da Kabbalah a Qabalah', summary: 'Traslitterazione e cambiamento di contesto.', content: 'Il passaggio dalla tradizione ebraica all\'ermetismo occidentale comporta adattamenti, sincretismi e nuovi obiettivi. È legittimo studiarlo, ma va dichiarato.' },
      { id: 'hq2', title: 'Le corrispondenze', summary: 'Perché tutto sembra collegato a tutto.', content: 'La Golden Dawn costruì tabelle di corrispondenze per unificare simboli. Sono strumenti di lavoro, non prove storiche di identità tra tradizioni.' },
      { id: 'hq3', title: 'Uso pratico dello studio', summary: 'Conoscenza, non confusione.', content: 'Un buon studioso tiene insieme rigore e immaginazione: usa le mappe, ma non le scambia per il territorio.' },
    ],
  },
  {
    id: 'crowley-thelema', title: 'Crowley e Thelema', level: 'intermedio',
    description: 'Contesto, Thelema, Magick e testi principali.',
    lessons: [
      { id: 'c1', title: 'Crowley nel contesto', summary: 'Figura storica controversa.', content: 'Aleister Crowley (1875-1947) fu scrittore, occultista e fondatore/propagatore di Thelema. Il suo lavoro va studiato criticamente, distinguendo contributi, miti personali e controversie.' },
      { id: 'c2', title: 'The Book of the Law', summary: 'Nuit, Hadit, Ra-Hoor-Khuit.', content: 'Liber AL vel Legis (1904) è il testo centrale thelemico. Introduce formule come True Will e l\'Aeon di Horus. L\'interpretazione appartiene a tradizioni specifiche: non universalizzarla.' },
      { id: 'c3', title: 'Magick', summary: 'Volontà e cambiamento.', content: 'Per Crowley, Magick è lo studio e l\'arte di produrre cambiamento in accordo con la Volontà. Non va confusa con prestidigitazione né ridotta a superstizione.' },
    ],
  },
  {
    id: 'liber-777', title: 'Liber 777', level: 'avanzato',
    description: 'Come leggere le tabelle di corrispondenza senza feticizzarle.',
    lessons: [
      { id: 's777-1', title: 'Che cos\'è 777', summary: 'Una tavola di corrispondenze.', content: '777 raccoglie corrispondenze tra colonne simboliche. È potentissimo come indice comparativo, ma va usato con metodo: ogni riga ha storia e fonte diverse.' },
      { id: 's777-2', title: 'Limiti e uso', summary: 'Mappa, non dogma.', content: 'Una tabella può nascondere differenze. Confronta sempre con le tradizioni sorgente e con il contesto rituale/filologico.' },
    ],
  },
  {
    id: 'gematria-path', title: 'Gematria', level: 'intermedio',
    description: 'Valori numerici, metodi e limiti interpretativi.',
    lessons: [
      { id: 'g1', title: 'Cos\'è la Gematria', summary: 'Numeri e lettere ebraiche.', content: 'La gematria associa valori numerici alle lettere ebraiche. È usata in esegesi e tradizioni mistiche. Metodi diversi producono risultati diversi.' },
      { id: 'g2', title: 'Metodi principali', summary: 'Hechrechi, Gadol, Siduri, Katan.', content: 'Mispar Hechrechi è il valore standard; Gadol usa valori diversi per le finali; Siduri usa la posizione 1-22; Katan riduce alla cifra. Scegli il metodo e dichiaralo.' },
      { id: 'g3', title: 'Limiti', summary: 'Nessuna prova automatica.', content: 'Una coincidenza numerica non dimostra un nesso storico o metafisico. Usala come spunto di contemplazione, non come prova.' },
    ],
  },
  {
    id: 'astrology-corr', title: 'Le corrispondenze astrologiche', level: 'intermedio',
    description: 'Pianeti, zodiaco, elementi e loro collocazione nell\'Albero.',
    lessons: [
      { id: 'a1', title: 'Pianeti e Sephiroth', summary: 'Dalle sfere classiche al Regno.', content: 'Nella Qabalah ermetica le Sephiroth 3-9 sono associate ai pianeti classici; Kether al Primo Mobile, Chokmah allo Zodiaco, Malkuth alla Terra.' , refs:[{type:'sephirah',id:'binah',label:'Binah'},{type:'sephirah',id:'chesed',label:'Chesed'}]},
      { id: 'a2', title: 'Zodiaco, elementi e sentieri', summary: 'Le 22 attribuzioni dei sentieri.', content: 'I 22 sentieri sono attribuiti a 3 elementi, 7 pianeti e 12 segni zodiacali (profilo GD/Thoth). Questa struttura permette di collegare Tarot, lettere e astrologia.' },
    ],
  },
];
