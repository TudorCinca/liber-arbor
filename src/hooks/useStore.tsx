import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { JournalEntry, TraditionId, UserSettings } from '../types';
import { traditions } from '../data';

type HistoryItem = { route: string; label: string; at: string };
type Favorite = { route: string; label: string; type: string };

interface Store {
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
  history: HistoryItem[];
  pushHistory: (item: { route: string; label: string }) => void;
  favorites: Favorite[];
  toggleFavorite: (fav: Favorite) => void;
  isFavorite: (route: string) => boolean;
  journal: JournalEntry[];
  saveJournal: (entry: JournalEntry) => void;
  deleteJournal: (id: string) => void;
  studyProgress: Record<string, string[]>; // pathId -> completed lesson ids
  toggleLesson: (pathId: string, lessonId: string) => void;
  gematriaHistory: { text: string; value: number; mode: string; at: string }[];
  addGematriaHistory: (item: { text: string; value: number; mode: string }) => void;
}

const defaultSettings: UserSettings = {
  theme: 'dark',
  activeTraditions: traditions.map(t => t.id) as TraditionId[],
  oracleProvider: 'local',
  oracleEndpoint: '',
  oracleModel: '',
  oracleApiKey: '',
  showDaath: true,
  reduceMotion: false,
};

function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback; } catch { return fallback; }
}
function save(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(() => ({ ...defaultSettings, ...load('la_settings', {}) }));
  const [history, setHistory] = useState<HistoryItem[]>(() => load('la_history', []));
  const [favorites, setFavorites] = useState<Favorite[]>(() => load('la_favorites', []));
  const [journal, setJournal] = useState<JournalEntry[]>(() => load('la_journal', []));
  const [studyProgress, setStudyProgress] = useState<Record<string, string[]>>(() => load('la_study', {}));
  const [gematriaHistory, setGematriaHistory] = useState<Store['gematriaHistory']>(() => load('la_gematria', []));

  useEffect(() => { save('la_settings', settings); }, [settings]);
  useEffect(() => { save('la_history', history); }, [history]);
  useEffect(() => { save('la_favorites', favorites); }, [favorites]);
  useEffect(() => { save('la_journal', journal); }, [journal]);
  useEffect(() => { save('la_study', studyProgress); }, [studyProgress]);
  useEffect(() => { save('la_gematria', gematriaHistory); }, [gematriaHistory]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme === 'parchment' ? 'parchment' : 'dark');
  }, [settings.theme]);

  const value = useMemo<Store>(() => ({
    settings,
    updateSettings: (patch) => setSettings(s => ({ ...s, ...patch })),
    history,
    pushHistory: (item) => setHistory(h => {
      const filtered = h.filter(x => x.route !== item.route);
      return [{ ...item, at: new Date().toISOString() }, ...filtered].slice(0, 20);
    }),
    favorites,
    toggleFavorite: (fav) => setFavorites(f => f.some(x => x.route === fav.route) ? f.filter(x => x.route !== fav.route) : [fav, ...f]),
    isFavorite: (route) => favorites.some(f => f.route === route),
    journal,
    saveJournal: (entry) => setJournal(j => {
      const idx = j.findIndex(x => x.id === entry.id);
      if (idx >= 0) { const copy = [...j]; copy[idx] = entry; return copy; }
      return [entry, ...j];
    }),
    deleteJournal: (id) => setJournal(j => j.filter(x => x.id !== id)),
    studyProgress,
    toggleLesson: (pathId, lessonId) => setStudyProgress(p => {
      const cur = p[pathId] || [];
      const next = cur.includes(lessonId) ? cur.filter(x => x !== lessonId) : [...cur, lessonId];
      return { ...p, [pathId]: next };
    }),
    gematriaHistory,
    addGematriaHistory: (item) => setGematriaHistory(h => [{ ...item, at: new Date().toISOString() }, ...h].slice(0, 30)),
  }), [settings, history, favorites, journal, studyProgress, gematriaHistory]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
