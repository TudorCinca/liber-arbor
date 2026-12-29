import type { Tradition } from '../types';

export const traditions: Tradition[] = [
  { id: 'kabbalah_ebraica', name: 'Kabbalah ebraica', short: 'Kabbalah', description: 'Tradizione mistica ebraica: Torah, Zohar, commentari rabbinici. Radice storica delle dottrine delle Sephiroth e dei mondi.', color: '#8fb3ff' },
  { id: 'sepher_yetzirah', name: 'Sepher Yetzirah', short: 'Sepher Yetzirah', description: 'Testo fondativo della cosmologia delle lettere: 10 Sephiroth belimah, 22 lettere, 32 vie della sapienza. Esistono recensioni differenti.', color: '#d6c28a' },
  { id: 'golden_dawn', name: 'Golden Dawn', short: 'Golden Dawn', description: 'Ordine ermetico (fine XIX sec.) che sistematizzò corrispondenze tra Qabalah, Tarot, astrologia e rituale.', color: '#f0c36a' },
  { id: 'qabalah_ermetica', name: 'Qabalah ermetica', short: 'Qabalah ermetica', description: 'Rielaborazione occidentale della Kabbalah in chiave ermetica, alchemica e simbolica. Distinta dalla tradizione ebraica.', color: '#e7cb83' },
  { id: 'crowley_thelema', name: 'Crowley / Thelema', short: 'Thelema', description: 'Sistema di Aleister Crowley (Thelema, Magick, Aeon di Horus) che rilegge la Qabalah attraverso Liber AL e il Tarot di Thoth.', color: '#d48a9a' },
  { id: 'tarot_thoth', name: 'Tarot di Thoth', short: 'Thoth', description: 'Mazzo di Aleister Crowley e Frieda Harris (1938-43), con nomenclatura e simbolismo propri, legato al Book of Thoth.', color: '#c4b0dd' },
];
