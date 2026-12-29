import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen, Brain, Calculator, Compass, GitBranch, Home, Library, Moon, NotebookPen,
  Search, Settings, Sparkles, Sun, Menu, X, ScrollText, Languages, Network, Eye
} from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { searchAll } from '../data';

const nav = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/tree', label: 'Albero della Vita', icon: GitBranch },
  { to: '/sephiroth', label: 'Sephiroth', icon: Sparkles },
  { to: '/paths', label: 'I 22 Sentieri', icon: Compass },
  { to: '/tarot', label: 'Tarot di Thoth', icon: Eye },
  { to: '/sepher-yetzirah', label: 'Sepher Yetzirah', icon: ScrollText },
  { to: '/letters', label: 'Lettere Ebraiche', icon: Languages },
  { to: '/crowley-thelema', label: 'Crowley & Thelema', icon: Moon },
  { to: '/correspondences', label: 'Corrispondenze', icon: Network },
  { to: '/gematria', label: 'Gematria', icon: Calculator },
  { to: '/graph', label: 'Knowledge Graph', icon: Brain },
  { to: '/library', label: 'Biblioteca', icon: Library },
  { to: '/study', label: 'Percorsi di Studio', icon: BookOpen },
  { to: '/journal', label: 'Diario Magico', icon: NotebookPen },
  { to: '/oracle', label: 'Oracle', icon: Sparkles },
  { to: '/reading', label: 'Lettura / Pescata', icon: BookOpen },
  { to: '/settings', label: 'Impostazioni', icon: Settings },
];

const titleMap: Record<string, string> = {
  '/': 'LIBER ARBOR — Albero della Vita e Qabalah Interattiva',
  '/tree': 'Albero della Vita Interattivo | LIBER ARBOR',
  '/sephiroth': 'Le 10 Sephiroth dell\'Albero della Vita | LIBER ARBOR',
  '/paths': 'I 22 Sentieri dell\'Albero della Vita | LIBER ARBOR',
  '/tarot': 'Tarot di Thoth — 22 Arcani Maggiori | LIBER ARBOR',
  '/sepher-yetzirah': 'Sepher Yetzirah — 32 Vie della Sapienza | LIBER ARBOR',
  '/letters': 'Le 22 Lettere Ebraiche | LIBER ARBOR',
  '/crowley-thelema': 'Aleister Crowley e Thelema | LIBER ARBOR',
  '/correspondences': 'Corrispondenze Esoteriche | LIBER ARBOR',
  '/gematria': 'Calcolatore Gematria Ebraica | LIBER ARBOR',
  '/graph': 'Knowledge Graph Esoterico | LIBER ARBOR',
  '/library': 'Biblioteca Esoterica | LIBER ARBOR',
  '/study': 'Percorsi di Studio | LIBER ARBOR',
  '/journal': 'Diario Magico | LIBER ARBOR',
  '/oracle': 'Oracle — Assistente di Studio | LIBER ARBOR',
  '/reading': 'Lettura Tarocchi 12 Carte — Studio di Sé | LIBER ARBOR',
  '/settings': 'Impostazioni | LIBER ARBOR',
};

export default function Layout() {
  const { settings, updateSettings, pushHistory } = useStore();
  const [q, setQ] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => { setMobileOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    // push history for meaningful routes
    const match = nav.find(n => n.to === location.pathname);
    if (match && location.pathname !== '/') pushHistory({ route: location.pathname + location.search, label: match.label });
  }, [location.pathname, location.search]); // eslint-disable-line

  useEffect(() => {
    const base = titleMap[location.pathname];
    if (base) { document.title = base; return; }
    const prefix = Object.keys(titleMap).find(k => k !== '/' && location.pathname.startsWith(k + '/'));
    if (prefix) {
      const seg = location.pathname.split('/').pop() || '';
      const label = seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      document.title = `${label} — ${titleMap[prefix].replace(' | LIBER ARBOR', '')} | LIBER ARBOR`;
    } else {
      document.title = 'LIBER ARBOR — The Esoteric Knowledge Engine';
    }
  }, [location.pathname]);

  const results = useMemo(() => q.trim().length >= 2 ? searchAll(q) : [], [q]);

  const onSelectResult = (route: string) => {
    setQ('');
    navigate(route);
  };

  return (
    <div className={`app-shell ${mobileOpen ? 'sidebar-open' : ''}`}>
      <aside className="sidebar panel-solid" style={{ gridArea: 'sidebar', flexDirection: 'column', borderRight: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.25rem 1rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', color: 'var(--gold)', transform: 'rotate(45deg)' }}>
              <span style={{ transform: 'rotate(-45deg)', fontFamily: 'Cinzel, serif', fontSize: 18 }}>א</span>
            </div>
            <div>
              <div style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.18em', fontSize: 16, color: 'var(--gold-light)' }}>LIBER ARBOR</div>
              <div style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: 2 }}>The Esoteric Knowledge Engine</div>
            </div>
          </div>
        </div>
        <nav style={{ padding: '0.75rem 0.6rem', overflowY: 'auto', flex: 1 }}>
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 0.75rem',
                margin: '2px 0',
                color: isActive ? 'var(--gold-light)' : 'var(--text-muted)',
                background: isActive ? 'rgba(198,164,92,0.08)' : 'transparent',
                borderLeft: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                fontSize: 13, textDecoration: 'none', transition: 'all 180ms',
              })}>
              <Icon size={16} strokeWidth={1.5} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--border)', fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.7 }}>
          <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 13, color: '#cfc6aa', fontStyle: 'italic', marginBottom: 6 }}>
            "Explore the Tree. Understand the Paths. Unveil the Symbols."
          </div>
          <span style={{ color: 'var(--gold)' }}>●</span> Studio locale · offline
        </div>
      </aside>

      <header className="panel-solid" style={{ gridArea: 'topbar', display: 'flex', alignItems: 'center', gap: 12, padding: '0 1rem', borderBottom: '1px solid var(--border)', position: 'relative', zIndex: 30 }}>
        <button className="btn btn-ghost" onClick={() => setMobileOpen(v => !v)} aria-label="Menu" style={{ padding: '0.5rem', display: 'none' }} id="mobile-menu-btn">
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <button className="btn btn-ghost mobile-only" onClick={() => setMobileOpen(v => !v)} aria-label="Menu" style={{ padding: '0.5rem' }}>
          <Menu size={18} />
        </button>
        <div style={{ position: 'relative', flex: 1, maxWidth: 620 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            style={{ paddingLeft: 38, paddingRight: 36, height: 40, background: 'rgba(0,0,0,0.2)' }}
            placeholder="Cerca Sephiroth, sentieri, arcani, lettere, libri..."
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape') setQ(''); if (e.key === 'Enter' && results[0]) onSelectResult(results[0].route); }}
          />
          {q && <button className="btn btn-ghost" onClick={() => setQ('')} style={{ position: 'absolute', right: 4, top: 4, padding: '0.3rem' }}><X size={14} /></button>}
          {results.length > 0 && (
            <div className="panel-solid" style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, maxHeight: 420, overflowY: 'auto', zIndex: 100, boxShadow: '0 20px 50px rgba(0,0,0,0.45)' }}>
              {results.map((r, i) => (
                <button key={i} onClick={() => onSelectResult(r.route)}
                  style={{ display: 'flex', width: '100%', textAlign: 'left', gap: 12, padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer' }}
                  onMouseOver={e => (e.currentTarget.style.background = 'rgba(198,164,92,0.07)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'transparent')}>
                  <span className="tag tag-gold" style={{ minWidth: 70, justifyContent: 'center' }}>{r.type}</span>
                  <span style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: 'var(--parchment)' }}>{r.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.sub}</div>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <button className="btn btn-ghost" onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'parchment' : 'dark' })}
            title={settings.theme === 'dark' ? 'Modalità pergamena' : 'Modalità notte'} aria-label="Cambia tema" style={{ padding: '0.55rem' }}>
            {settings.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <NavLink to="/settings" className="btn btn-ghost" style={{ padding: '0.55rem' }} aria-label="Impostazioni"><Settings size={17} /></NavLink>
        </div>
      </header>

      <main style={{ gridArea: 'main', overflowY: 'auto', overflowX: 'hidden', padding: '1.5rem 1.5rem 3rem', position: 'relative' }}>
        <Outlet />
      </main>

      <style>{`
        .mobile-only { display: none; }
        @media (max-width: 980px) { .mobile-only { display: inline-flex !important; } }
        .nav-item:hover { background: rgba(198,164,92,0.05) !important; color: var(--gold) !important; }
      `}</style>
    </div>
  );
}
