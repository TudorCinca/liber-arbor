import { traditions } from './traditions';
import { sephiroth } from './sephiroth';
import { hebrewLetters } from './letters';
import { paths } from './paths';
import { tarotCards } from './tarot';
import { books } from './books';
import { studyPaths } from './studyPaths';
import type { Correspondence, TraditionId } from '../types';

export { traditions, sephiroth, hebrewLetters, paths, tarotCards, books, studyPaths };

export const traditionMap = Object.fromEntries(traditions.map(t => [t.id, t]));
export const sephirahMap = Object.fromEntries(sephiroth.map(s => [s.id, s]));
export const letterMap = Object.fromEntries(hebrewLetters.map(l => [l.id, l]));
export const pathMap = Object.fromEntries(paths.map(p => [p.id, p]));
export const tarotMap = Object.fromEntries(tarotCards.map(t => [t.id, t]));
export const bookMap = Object.fromEntries(books.map(b => [b.id, b]));

export function getPathById(id: number) { return paths.find(p => p.id === id); }
export function getLetterById(id: string) { return hebrewLetters.find(l => l.id === id); }
export function getSephirahById(id: string) { return sephiroth.find(s => s.id === id); }
export function getTarotById(id: string) { return tarotCards.find(t => t.id === id); }
export function getPathsForSephirah(sephirahId: string) { return paths.filter(p => p.connects.includes(sephirahId)); }
export function getTarotForPath(pathId: number) { return tarotCards.find(t => t.pathId === pathId); }
export function getPathForLetter(letterId: string) { return paths.find(p => p.hebrewLetterId === letterId); }

export const veils = [
  { name: 'Ain', hebrew: 'אין', meaning: 'Nulla', description: 'Il "Nulla": assenza di cosa, oltre ogni predicato. Non è il vuoto fisico, ma l\'indicibile prima della manifestazione.' },
  { name: 'Ain Soph', hebrew: 'אין סוף', meaning: 'Senza Limite', description: 'L\'Infinito: espansione senza confine, la pienezza illimitata che precede la forma.' },
  { name: 'Ain Soph Aur', hebrew: 'אין סוף אור', meaning: 'Luce Senza Limite', description: 'Luce infinita: la radianza senza confine da cui, nella simbologia, promana Kether.' },
];

export const fourWorlds = [
  { name: 'Atziluth', hebrew: 'אצילות', meaning: 'Emanazione', description: 'Mondo dell\'emanazione: puro divino, archetipi. Associato a Kether e alla punta Yod del Nome.', element: 'Fuoco' },
  { name: 'Briah', hebrew: 'בריאה', meaning: 'Creazione', description: 'Mondo della creazione: arcangeli, troni, modelli. Associato a Chokmah/Binah.', element: 'Acqua' },
  { name: 'Yetzirah', hebrew: 'יצירה', meaning: 'Formazione', description: 'Mondo della formazione: angeli, forme psichiche. Associato alle Sephiroth mediane.', element: 'Aria' },
  { name: 'Assiah', hebrew: 'עשייה', meaning: 'Azione / Materia', description: 'Mondo dell\'azione: manifestazione materiale, il regno concreto. Associato a Malkuth.', element: 'Terra' },
];

export const pillars = [
  { name: 'Pilastro della Misericordia', side: 'destra', hebrew: 'עמוד החסד', description: 'Forza di espansione, grazia, maschile. Sephiroth: Chokmah, Chesed, Netzach.', color: '#8fb3ff' },
  { name: 'Pilastro della Severità', side: 'sinistra', hebrew: 'עמוד הדין', description: 'Forza di forma, limite, rigore. Sephiroth: Binah, Geburah, Hod.', color: '#d48a9a' },
  { name: 'Pilastro dell\'Equilibrio', side: 'centro', hebrew: 'עמוד התווך', description: 'Colonna di armonia e coscienza. Sephiroth: Kether, Tiphereth, Yesod, Malkuth (e Da\'at come passaggio).', color: '#e7cb83' },
];

export const daathNote = {
  name: "Da'at",
  hebrew: 'דעת',
  meaning: 'Conoscenza',
  description: "Da'at non è una Sephirah tra le dieci in modo universalmente riconosciuto. È un 'luogo' misterioso/ponte tra la superna triade e il resto dell'Albero, spesso associato alla conoscenza e all'abisso. Alcune rappresentazioni lo mostrano, altre no: qui è trattato come concetto distinto e controverso.",
};

// Build curated correspondences
function c(
  fromType: string, fromId: string, fromLabel: string,
  toType: string, toId: string, toLabel: string,
  relation: string, tradition: TraditionId, confidence: Correspondence['confidence'], note: string, source: string
): Correspondence {
  return { id: `${fromType}:${fromId}->${toType}:${toId}:${relation}:${tradition}`, fromType, fromId, fromLabel, toType, toId, toLabel, relation, tradition, confidence, note, source };
}

export const correspondences: Correspondence[] = [
  // structural path-letter-tarot-sephiroth
  ...paths.flatMap(p => {
    const letter = letterMap[p.hebrewLetterId];
    const tarot = tarotMap[p.tarotId];
    const from = sephirahMap[p.connects[0]];
    const to = sephirahMap[p.connects[1]];
    return [
      c('path', String(p.id), `Sentiero ${p.number} (${letter?.name})`, 'letter', p.hebrewLetterId, letter?.name || '', 'associato a', 'golden_dawn', 'tradizionale', 'Attribuzione sentiero-lettera nel profilo GD/Thoth.', 'Golden Dawn / 777'),
      c('path', String(p.id), `Sentiero ${p.number}`, 'tarot', p.tarotId, tarot?.name || '', 'arcano corrispondente', 'tarot_thoth', 'tradizionale', 'Corrispondenza sentiero-arcano maggiore nel profilo GD/Thoth.', 'Book of Thoth / 777'),
      c('path', String(p.id), `Sentiero ${p.number}`, 'sephirah', p.connects[0], from?.name || '', 'connette', 'qabalah_ermetica', 'tradizionale', 'Connessione geometrica sull\'Albero.', 'Schema GD'),
      c('path', String(p.id), `Sentiero ${p.number}`, 'sephirah', p.connects[1], to?.name || '', 'connette', 'qabalah_ermetica', 'tradizionale', 'Connessione geometrica sull\'Albero.', 'Schema GD'),
      c('letter', p.hebrewLetterId, letter?.name || '', 'attribution', p.attribution, p.attribution, 'attribuzione', 'golden_dawn', 'tradizionale', 'Attribuzione principale (elemento/pianeta/zodiaco) nel profilo GD/Thoth.', '777'),
    ];
  }),
  // sephiroth planets
  ...sephiroth.map(s => c('sephirah', s.id, s.name, 'planet', s.planet, s.planet, 'corrispondenza planetaria', 'qabalah_ermetica', 'tradizionale', 'Corrispondenza planetaria classica nella Qabalah ermetica.', '777 / Golden Dawn')),
  // a few explicit tradition contrasts
  c('tarot', 'adjustment', 'Adjustment', 'tarot_rws', 'justice', 'Justice (RWS)', 'nome diverso / stessa sede', 'tarot_thoth', 'alta', 'Thoth rinomina Justice in Adjustment per enfatizzare calibrazione.', 'Book of Thoth'),
  c('tarot', 'lust', 'Lust', 'tarot_rws', 'strength', 'Strength (RWS)', 'nome diverso / stessa sede', 'tarot_thoth', 'alta', 'Thoth rinomina Strength in Lust; cambia anche tono simbolico.', 'Book of Thoth'),
  c('tarot', 'art', 'Art', 'tarot_rws', 'temperance', 'Temperance (RWS)', 'nome diverso / stessa sede', 'tarot_thoth', 'alta', 'Thoth rinomina Temperance in Art (opera alchemica).', 'Book of Thoth'),
  c('tarot', 'aeon', 'The Aeon', 'tarot_rws', 'judgement', 'Judgement (RWS)', 'nome e teologia diversi', 'tarot_thoth', 'alta', 'Thoth sostituisce Judgement con The Aeon (Eone di Horus).', 'Book of Thoth / Liber AL'),
  c('tarot', 'universe', 'The Universe', 'tarot_rws', 'world', 'The World (RWS)', 'nome diverso', 'tarot_thoth', 'alta', 'Thoth rinomina World in Universe.', 'Book of Thoth'),
  c('concept', 'daath', "Da'at", 'sephirah', 'binah', 'Binah', 'ponte controverso', 'kabbalah_ebraica', 'controversa', "Da'at è trattato diversamente nelle varie fonti: non è una Sephirah semplice.", 'Fonti cabalistiche varie'),
  c('letter', 'tav', 'Tav', 'attribution', 'saturn', 'Saturno', 'attribuzione principale GD/Thoth', 'golden_dawn', 'tradizionale', 'Profilo principale: Tav = Saturno = Universe. Alcune tabelle discutono la Terra; la divergenza va dichiarata.', '777 / Golden Dawn'),
  c('letter', 'shin', 'Shin', 'attribution', 'fire', 'Fuoco / Spirito', 'madre', 'sepher_yetzirah', 'tradizionale', 'Madre del Fuoco nel Sepher Yetzirah; nel Thoth associata all\'Aeon.', 'Sepher Yetzirah / Book of Thoth'),
];

export function getCorrespondencesFor(entityType: string, entityId: string, activeTraditions?: TraditionId[]) {
  return correspondences.filter(cor => {
    const match = (cor.fromType === entityType && cor.fromId === entityId) || (cor.toType === entityType && cor.toId === entityId);
    if (!match) return false;
    if (activeTraditions && activeTraditions.length > 0) return activeTraditions.includes(cor.tradition);
    return true;
  });
}

export function searchAll(query: string) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results: { type: string; id: string; label: string; sub: string; route: string }[] = [];
  for (const s of sephiroth) {
    const hay = `${s.name} ${s.hebrew} ${s.transliteration} ${s.meaning} ${s.description} ${s.planet}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Sephirah', id: s.id, label: s.name, sub: s.meaning, route: `/sephiroth/${s.id}` });
  }
  for (const p of paths) {
    const letter = letterMap[p.hebrewLetterId];
    const tarot = tarotMap[p.tarotId];
    const hay = `${p.number} ${letter?.name} ${letter?.hebrew} ${letter?.meaning} ${p.attribution} ${tarot?.name} ${p.meaning}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Sentiero', id: String(p.id), label: `Sentiero ${p.number} — ${letter?.name}`, sub: `${p.connects[0]} → ${p.connects[1]} · ${tarot?.name}`, route: `/paths/${p.id}` });
  }
  for (const t of tarotCards) {
    const hay = `${t.name} ${t.nameIt} ${t.keywords.join(' ')} ${t.attribution} ${t.thothSymbolism}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Tarot', id: t.id, label: `${t.roman} — ${t.name}`, sub: t.nameIt, route: `/tarot/${t.id}` });
  }
  for (const l of hebrewLetters) {
    const hay = `${l.name} ${l.hebrew} ${l.meaning} ${l.category} ${l.transliteration}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Lettera', id: l.id, label: `${l.hebrew} ${l.name}`, sub: l.meaning, route: `/letters/${l.id}` });
  }
  for (const b of books) {
    const hay = `${b.title} ${b.author} ${b.description} ${b.topics.join(' ')}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Libro', id: b.id, label: b.title, sub: b.author, route: `/library?book=${b.id}` });
  }
  for (const sp of studyPaths) {
    const hay = `${sp.title} ${sp.description} ${sp.lessons.map(l=>l.title+' '+l.content).join(' ')}`.toLowerCase();
    if (hay.includes(q)) results.push({ type: 'Percorso', id: sp.id, label: sp.title, sub: sp.level, route: `/study/${sp.id}` });
  }
  return results.slice(0, 30);
}
