import { tarotCards } from './tarot';

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Rank = 'ace' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'page' | 'knight' | 'queen' | 'king';

export interface DeckCard {
  id: string;
  arcana: 'major' | 'minor';
  name: string;
  nameIt: string;
  suit?: Suit;
  rank?: Rank;
  number?: number;
  imageUrl?: string; // public domain RWS (Pamela Colman Smith, 1909) via sacred-texts
  keywords: string[];
  selfQuestion: string; // orientato a studio di sé
}

const RWS = 'https://www.sacred-texts.com/tarot/pkt/img';

const majorImageMap: Record<string, string> = {
  fool: `${RWS}/ar00.jpg`,
  magus: `${RWS}/ar01.jpg`,
  priestess: `${RWS}/ar02.jpg`,
  empress: `${RWS}/ar03.jpg`,
  emperor: `${RWS}/ar04.jpg`,
  hierophant: `${RWS}/ar05.jpg`,
  lovers: `${RWS}/ar06.jpg`,
  chariot: `${RWS}/ar07.jpg`,
  lust: `${RWS}/ar08.jpg`,       // Thoth Lust corresponds to RWS Strength (8)
  hermit: `${RWS}/ar09.jpg`,
  fortune: `${RWS}/ar10.jpg`,
  adjustment: `${RWS}/ar11.jpg`, // Thoth Adjustment corresponds to RWS Justice (11)
  'hanged-man': `${RWS}/ar12.jpg`,
  death: `${RWS}/ar13.jpg`,
  art: `${RWS}/ar14.jpg`,        // Temperance
  devil: `${RWS}/ar15.jpg`,
  tower: `${RWS}/ar16.jpg`,
  star: `${RWS}/ar17.jpg`,
  moon: `${RWS}/ar18.jpg`,
  sun: `${RWS}/ar19.jpg`,
  aeon: `${RWS}/ar20.jpg`,       // Judgement
  universe: `${RWS}/ar21.jpg`,   // World
};

const majorSelfQuestions: Record<string, string> = {
  fool: 'Dove sto trattenendo un salto per paura, e quale verità vuole nascere se mi fido?',
  magus: 'Quale risorsa ho già nelle mani e come posso usarla con intenzione chiara?',
  priestess: 'Cosa so già dentro di me ma non sto ancora ascoltando?',
  empress: 'Cosa ha bisogno di cura, nutrimento e spazio per crescere nella mia vita?',
  emperor: 'Dove devo mettere confini, struttura e responsabilità?',
  hierophant: 'Quale insegnamento o valore guida le mie scelte in questo momento?',
  lovers: 'Quale scelta mi chiede coerenza tra cuore, valori e azione?',
  chariot: 'Dove devo dirigere la mia volontà senza disperdermi?',
  adjustment: 'Cosa devo riequilibrare con onestà, senza autoinganni?',
  hermit: 'Quale risposta emerge solo nel silenzio e nella sincerità con me stesso?',
  fortune: 'Quale ciclo si sta muovendo e come posso rispondere invece di reagire?',
  lust: 'Qual è la mia energia vitale autentica e dove la sto reprimendo o sprecando?',
  'hanged-man': 'Cosa devo lasciar andare o vedere da un altro punto di vista?',
  death: 'Cosa è finito davvero e quale trasformazione sto evitando?',
  art: 'Quali parti di me chiedono integrazione invece di conflitto?',
  devil: 'A cosa mi sto legando per paura, abitudine o bisogno di controllo?',
  tower: 'Quale struttura falsa sta crollando per farmi vedere il vero?',
  star: 'Quale speranza realistica può guidarmi adesso?',
  moon: 'Quale paura o illusione sta deformando la mia percezione?',
  sun: 'Cosa diventa possibile quando mi permetto chiarezza e semplicità?',
  aeon: 'Quale chiamata al cambiamento non posso più ignorare?',
  universe: 'Quale ciclo sto completando e cosa ho imparato integrandolo?',
};

export const majorDeck: DeckCard[] = tarotCards.map(c => ({
  id: `maj-${c.id}`,
  arcana: 'major',
  name: c.name,
  nameIt: c.nameIt,
  number: c.number,
  imageUrl: majorImageMap[c.id],
  keywords: c.keywords,
  selfQuestion: majorSelfQuestions[c.id] || 'Cosa mi sta chiedendo questa carta adesso?',
}));

const suitMeta: Record<Suit, { it: string; element: string; focus: string; code: string }> = {
  wands: { it: 'Bastoni', element: 'Fuoco', focus: 'energia, azione, motivazione', code: 'wa' },
  cups: { it: 'Coppe', element: 'Acqua', focus: 'emozioni, relazioni, bisogni', code: 'cu' },
  swords: { it: 'Spade', element: 'Aria', focus: 'pensieri, conflitti, chiarezza mentale', code: 'sw' },
  pentacles: { it: 'Denari', element: 'Terra', focus: 'corpo, lavoro, risorse, concretezza', code: 'pe' },
};

const rankMeta: Record<Rank, { name: string; it: string; file: string; theme: string }> = {
  ace: { name: 'Ace', it: 'Asso', file: '01', theme: 'seme nuovo' },
  '2': { name: 'Two', it: 'Due', file: '02', theme: 'scelta e dualità' },
  '3': { name: 'Three', it: 'Tre', file: '03', theme: 'espansione' },
  '4': { name: 'Four', it: 'Quattro', file: '04', theme: 'stabilità' },
  '5': { name: 'Five', it: 'Cinque', file: '05', theme: 'attrito' },
  '6': { name: 'Six', it: 'Sei', file: '06', theme: 'armonia' },
  '7': { name: 'Seven', it: 'Sette', file: '07', theme: 'prova' },
  '8': { name: 'Eight', it: 'Otto', file: '08', theme: 'movimento' },
  '9': { name: 'Nine', it: 'Nove', file: '09', theme: 'maturazione' },
  '10': { name: 'Ten', it: 'Dieci', file: '10', theme: 'culmine' },
  page: { name: 'Page', it: 'Fante', file: 'pa', theme: 'apprendimento' },
  knight: { name: 'Knight', it: 'Cavaliere', file: 'kn', theme: 'slancio' },
  queen: { name: 'Queen', it: 'Regina', file: 'qu', theme: 'padronanza interiore' },
  king: { name: 'King', it: 'Re', file: 'ki', theme: 'padronanza esterna' },
};

const rankQuestions: Record<Rank, string> = {
  ace: 'Quale nuovo inizio sto sottovalutando?',
  '2': 'Quale scelta richiede equilibrio e verità?',
  '3': 'Dove posso collaborare o far crescere ciò che ho iniziato?',
  '4': 'Cosa mi dà stabilità e cosa mi sta irrigidendo?',
  '5': 'Quale conflitto mi sta insegnando qualcosa di utile?',
  '6': 'Cosa devo dare/ricevere in modo più sano?',
  '7': 'Dove serve strategia, pazienza o coraggio?',
  '8': 'Quale movimento o disciplina è necessario ora?',
  '9': 'Cosa sto maturando in solitudine o resilienza?',
  '10': 'Cosa è arrivato al culmine e va gestito con consapevolezza?',
  page: 'Cosa sto imparando e dove sono ancora principiante?',
  knight: 'Dove serve agire con più decisione (o meno impulsività)?',
  queen: 'Come posso incarnare questa qualità con maturità emotiva?',
  king: 'Come posso guidare questa situazione con responsabilità?',
};

const suitQuestions: Record<Suit, string> = {
  wands: 'nel mio lavoro, energia e creatività',
  cups: 'nelle mie emozioni e relazioni',
  swords: 'nel mio modo di pensare e comunicare',
  pentacles: 'nel mio corpo, denaro e vita concreta',
};

function makeMinor(suit: Suit, rank: Rank): DeckCard {
  const s = suitMeta[suit];
  const r = rankMeta[rank];
  const name = `${r.name} of ${suit.charAt(0).toUpperCase() + suit.slice(1)}`;
  const nameIt = `${r.it} di ${s.it}`;
  return {
    id: `min-${suit}-${rank}`,
    arcana: 'minor',
    name,
    nameIt,
    suit,
    rank,
    imageUrl: `${RWS}/${s.code}${r.file}.jpg`,
    keywords: [s.element, r.theme, s.focus],
    selfQuestion: `${rankQuestions[rank]} (Riflessione ${suitQuestions[suit]}.)`,
  };
}

export const minorDeck: DeckCard[] = (Object.keys(suitMeta) as Suit[]).flatMap(suit =>
  (Object.keys(rankMeta) as Rank[]).map(rank => makeMinor(suit, rank))
);

export const fullDeck: DeckCard[] = [...majorDeck, ...minorDeck];

export interface ReadingPosition {
  id: string;
  title: string;
  prompt: string;
  kind: 'major' | 'minor';
  area: string;
}

export const selfWorkSpread: ReadingPosition[] = [
  { id: 'p1', kind: 'major', area: 'Asse', title: 'Il Sé essenziale', prompt: 'Chi sono io sotto le maschere e le abitudini?' },
  { id: 'p2', kind: 'major', area: 'Asse', title: "L'Ombra attiva", prompt: 'Cosa sto evitando, proiettando o non riconoscendo di me?' },
  { id: 'p3', kind: 'major', area: 'Asse', title: 'La Direzione', prompt: 'Quale crescita interiore mi sta chiamando adesso?' },
  { id: 'p4', kind: 'minor', area: 'Fuoco', title: 'Motivazione', prompt: 'Cosa accende davvero la mia energia?' },
  { id: 'p5', kind: 'minor', area: 'Fuoco', title: 'Blocco operativo', prompt: 'Cosa disperde o blocca la mia azione?' },
  { id: 'p6', kind: 'minor', area: 'Acqua', title: 'Bisogno emotivo', prompt: 'Di cosa ha bisogno il mio mondo emotivo?' },
  { id: 'p7', kind: 'minor', area: 'Acqua', title: 'Relazione con me stesso', prompt: 'Come mi sto trattando interiormente?' },
  { id: 'p8', kind: 'minor', area: 'Aria', title: 'Narrazione mentale', prompt: 'Quale storia mi sto raccontando?' },
  { id: 'p9', kind: 'minor', area: 'Aria', title: 'Chiarezza', prompt: 'Quale verità razionale devo accettare?' },
  { id: 'p10', kind: 'minor', area: 'Terra', title: 'Corpo e radicamento', prompt: 'Cosa chiede il mio corpo/la mia vita concreta?' },
  { id: 'p11', kind: 'minor', area: 'Terra', title: 'Lavoro e disciplina', prompt: 'Quale azione concreta sostiene il mio cambiamento?' },
  { id: 'p12', kind: 'minor', area: 'Sintesi', title: 'Integrazione', prompt: 'Come posso integrare tutto questo nel quotidiano?' },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface DrawnCard {
  position: ReadingPosition;
  card: DeckCard;
  reversed: boolean;
}

export function drawSelfWorkReading(): DrawnCard[] {
  const majors = shuffle(majorDeck);
  const minors = shuffle(minorDeck);
  let mi = 0;
  let ni = 0;
  return selfWorkSpread.map(pos => {
    const card = pos.kind === 'major' ? majors[mi++] : minors[ni++];
    const reversed = Math.random() < 0.28; // opzionale, meno frequente
    return { position: pos, card, reversed };
  });
}
