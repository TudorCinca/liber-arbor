export type TraditionId =
  | 'kabbalah_ebraica'
  | 'sepher_yetzirah'
  | 'golden_dawn'
  | 'qabalah_ermetica'
  | 'crowley_thelema'
  | 'tarot_thoth';

export interface Tradition {
  id: TraditionId;
  name: string;
  short: string;
  description: string;
  color: string;
}

export interface SourceRef {
  work: string;
  author?: string;
  year?: string;
  note?: string;
}

export interface Sephirah {
  id: string;
  number: number;
  name: string;
  hebrew: string;
  transliteration: string;
  meaning: string;
  position: string;
  pillar: 'sinistra' | 'destra' | 'centro';
  worldAtziluth: string;
  worldBriah: string;
  worldYetzirah: string;
  worldAssiah: string;
  planet: string;
  color: string;
  body: string;
  virtue: string;
  vice: string;
  symbols: string[];
  description: string;
  hermetic: string;
  thelemic: string;
  texts: SourceRef[];
  reflection: string;
}

export type PathCategory = 'madre' | 'doppia' | 'semplice';

export interface HebrewLetter {
  id: string;
  hebrew: string;
  name: string;
  transliteration: string;
  value: number;
  finalValue?: number;
  category: PathCategory;
  meaning: string;
  pronunciation: string;
  sepherYetzirah: string;
  hermeticAttribution: string;
  notes: string;
}

export interface Path {
  id: number;
  number: number; // 11-32
  hebrewLetterId: string;
  connects: [string, string]; // sephirah ids
  tarotId: string;
  attributionType: 'elemento' | 'pianeta' | 'zodiaco';
  attribution: string;
  attributionSymbol: string;
  goldenDawn: string;
  crowley: string;
  sepherYetzirah: string;
  meaning: string;
  intelligence: string;
}

export interface TarotCard {
  id: string;
  number: number; // 0-21
  roman: string;
  name: string;
  nameIt: string;
  hebrewLetterId: string;
  pathId: number;
  attribution: string;
  attributionSymbol: string;
  keywords: string[];
  thothSymbolism: string;
  thelemic: string;
  polarity: string;
  bookOfThothNote: string;
  riderWaiteDiff: string;
  image?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  year: string;
  tradition: TraditionId;
  description: string;
  topics: string[];
  links: { label: string; url: string }[];
}

export interface Correspondence {
  id: string;
  fromType: string;
  fromId: string;
  fromLabel: string;
  toType: string;
  toId: string;
  toLabel: string;
  relation: string;
  tradition: TraditionId;
  confidence: 'alta' | 'media' | 'tradizionale' | 'controversa';
  note: string;
  source: string;
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  content: string;
  refs?: { type: string; id: string; label: string }[];
}

export interface StudyPath {
  id: string;
  title: string;
  description: string;
  level: 'introduttivo' | 'intermedio' | 'avanzato';
  lessons: Lesson[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  body: string;
  tags: string[];
  linkedType?: string;
  linkedId?: string;
  linkedLabel?: string;
}

export interface UserSettings {
  theme: 'dark' | 'parchment';
  activeTraditions: TraditionId[];
  oracleProvider: 'local' | 'openai-compatible';
  oracleEndpoint: string;
  oracleModel: string;
  oracleApiKey: string; // stored locally only, user-provided
  showDaath: boolean;
  reduceMotion: boolean;
}
