import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Compass, Eye, GitBranch, NotebookPen, Sparkles, Star } from 'lucide-react';
import TreeOfLife from '../components/TreeOfLife';
import { sephiroth, paths, tarotCards, studyPaths, getTarotForPath, letterMap } from '../data';
import { useStore } from '../hooks/useStore';

function pickDaily() {
  const day = Math.floor(Date.now() / 86400000);
  const pool = [
    ...sephiroth.map(s => ({ kind: 'Sephirah', title: s.name, sub: s.meaning, route: `/sephiroth/${s.id}`, hebrew: s.hebrew, note: s.reflection })),
    ...tarotCards.map(t => ({ kind: 'Arcano', title: t.name, sub: t.nameIt, route: `/tarot/${t.id}`, hebrew: letterMap[t.hebrewLetterId]?.hebrew || t.roman, note: t.keywords.join(' · ') })),
  ];
  return pool[day % pool.length];
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { history, favorites, journal, studyProgress } = useStore();
  const daily = pickDaily();
  const recent = history.slice(0, 5);
  const lastJournal = journal[0];
  const progress = studyPaths.map(sp => {
    const done = (studyProgress[sp.id] || []).length;
    return { ...sp, done, total: sp.lessons.length, pct: sp.lessons.length ? Math.round((done / sp.lessons.length) * 100) : 0 };
  });

  return (
    <div className="fade-up" style={{ maxWidth: 1500, margin: '0 auto' }}>
      {/* Hero */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: 20, alignItems: 'stretch', marginBottom: 22 }}>
        <div className="panel" style={{ padding: '2rem 2rem 1.5rem', position: 'relative', overflow: 'hidden', minHeight: 360 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 85% 40%, rgba(198,164,92,0.10), transparent 70%)', pointerEvents: 'none' }} />
          <div className="section-kicker">The Esoteric Knowledge Engine</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.6rem)', margin: '0 0 0.5rem', color: 'var(--gold-light)', letterSpacing: '0.08em' }}>LIBER ARBOR</h1>
          <p style={{ fontFamily: 'EB Garamond, serif', fontSize: '1.25rem', color: '#d8ccb0', margin: '0 0 1.25rem', maxWidth: 640, fontStyle: 'italic' }}>
            Explore the Tree. Understand the Paths. Unveil the Symbols.
          </p>
          <p style={{ maxWidth: 640, color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
            Un ambiente di studio per esplorare Kabbalah ebraica, Sepher Yetzirah, Qabalah ermetica, Thelema e Tarot di Thoth come sistemi interconnessi — con fonti, tradizioni e corrispondenze distinte.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/tree" className="btn btn-primary"><GitBranch size={14} /> Esplora l'Albero</Link>
            <Link to="/reading" className="btn"><Sparkles size={14} /> Pescata 12 carte</Link>
            <Link to="/study" className="btn"><BookOpen size={14} /> Percorsi di studio</Link>
            <Link to="/oracle" className="btn"><Sparkles size={14} /> Chiedi a Oracle</Link>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: '1.75rem', flexWrap: 'wrap' }}>
            {[
              { n: sephiroth.length, l: 'Sephiroth' },
              { n: paths.length, l: 'Sentieri' },
              { n: tarotCards.length, l: 'Arcani Maggiori' },
              { n: '32', l: 'Vie della Sapienza' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 22, color: 'var(--gold)' }}>{s.n}</div>
                <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', minHeight: 360 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, padding: '0 0.5rem' }}>
            <div className="section-kicker" style={{ margin: 0 }}>Albero della Vita</div>
            <Link to="/tree" className="btn btn-ghost" style={{ padding: '0.3rem 0.5rem', fontSize: 10 }}>Apri <ArrowRight size={12} /></Link>
          </div>
          <div style={{ flex: 1, minHeight: 300, cursor: 'pointer' }} onClick={() => navigate('/tree')}>
            <TreeOfLife compact showDaath onSelectSephirah={(id) => navigate(`/sephiroth/${id}`)} onSelectPath={(id) => navigate(`/paths/${id}`)} />
          </div>
        </div>
      </div>

      {/* Second row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, marginBottom: 22 }} className="dash-grid-4">
        <div className="panel card-hover" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Contemplazione del giorno</div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginTop: 10 }}>
            <div style={{ width: 54, height: 54, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 26, color: 'var(--gold-light)', flexShrink: 0 }}>
              {daily.hebrew}
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{daily.kind}</div>
              <Link to={daily.route} style={{ fontFamily: 'Cinzel, serif', fontSize: 18, color: 'var(--parchment)', display: 'block', margin: '2px 0' }}>{daily.title}</Link>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{daily.sub}</div>
            </div>
          </div>
          <p style={{ marginTop: 12, fontSize: 13, color: '#cfc6aa', fontFamily: 'EB Garamond, serif', fontStyle: 'italic', lineHeight: 1.7 }}>
            {daily.note}
          </p>
          <Link to={daily.route} className="btn btn-ghost" style={{ paddingLeft: 0, marginTop: 4 }}>Apri scheda <ArrowRight size={12} /></Link>
        </div>

        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Ultime sezioni</div>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {recent.length === 0 && <div style={{ color: 'var(--text-muted)', fontSize: 13, fontStyle: 'italic', padding: '0.5rem 0' }}>Nessuna sezione visitata. Inizia dall'Albero.</div>}
            {recent.map((h, i) => (
              <Link key={i} to={h.route} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '0.45rem 0', borderBottom: '1px solid rgba(198,164,92,0.08)', color: 'var(--parchment)', fontSize: 13 }}>
                <Clock size={13} color="var(--gold)" /> <span style={{ flex: 1 }}>{h.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Diario</div>
          {lastJournal ? (
            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(lastJournal.date).toLocaleDateString('it-IT')}</div>
              <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--parchment)', margin: '4px 0' }}>{lastJournal.title || 'Nota senza titolo'}</div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
                {lastJournal.body.slice(0, 120)}{lastJournal.body.length > 120 ? '…' : ''}
              </p>
            </div>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.7 }}>Il tuo diario è vuoto. Annota intuizioni, simboli e domande di studio.</p>
          )}
          <Link to="/journal" className="btn btn-ghost" style={{ paddingLeft: 0, marginTop: 10 }}><NotebookPen size={13} /> Apri diario</Link>
        </div>

        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Percorsi</div>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {progress.slice(0, 3).map(p => (
              <Link key={p.id} to={`/study/${p.id}`} style={{ display: 'block', color: 'inherit' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--parchment)' }}>{p.title}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{p.pct}%</span>
                </div>
                <div style={{ height: 3, background: 'rgba(198,164,92,0.12)' }}>
                  <div style={{ height: '100%', width: `${p.pct}%`, background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} />
                </div>
              </Link>
            ))}
          </div>
          <Link to="/study" className="btn btn-ghost" style={{ paddingLeft: 0, marginTop: 12 }}>Tutti i percorsi <ArrowRight size={12} /></Link>
        </div>
      </div>

      {/* Arcana quick access */}
      <div className="panel" style={{ padding: '1.25rem 1.25rem 1rem', marginBottom: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div className="section-kicker" style={{ marginBottom: 4 }}>I 22 Arcani Maggiori</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Accesso rapido al Tarot di Thoth — nomenclatura originale.</div>
          </div>
          <Link to="/tarot" className="btn btn-ghost">Vedi tutti <ArrowRight size={12} /></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, minmax(0, 1fr))', gap: 8 }} className="arcana-grid">
          {tarotCards.map(card => (
            <Link key={card.id} to={`/tarot/${card.id}`} className="card-hover"
              title={`${card.roman} — ${card.name}`}
              style={{ border: '1px solid var(--border)', padding: '0.7rem 0.25rem', textAlign: 'center', background: 'rgba(0,0,0,0.15)', minWidth: 0 }}>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: 14, color: 'var(--gold)' }}>{card.roman}</div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', padding: '0 2px' }}>{card.name}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Favorites / entry points */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }} className="dash-grid-3">
        <Link to="/correspondences" className="panel card-hover" style={{ padding: '1.25rem', display: 'block' }}>
          <div style={{ color: 'var(--gold)', marginBottom: 10 }}><Compass size={22} strokeWidth={1.2} /></div>
          <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>Corrispondenze</h3>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>Confronta tradizioni: Golden Dawn, Sepher Yetzirah, Thelema, Kabbalah ebraica.</p>
        </Link>
        <Link to="/graph" className="panel card-hover" style={{ padding: '1.25rem', display: 'block' }}>
          <div style={{ color: 'var(--gold)', marginBottom: 10 }}><Star size={22} strokeWidth={1.2} /></div>
          <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>Knowledge Graph</h3>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>Visualizza le connessioni tra Sephiroth, sentieri, lettere, arcani e pianeti.</p>
        </Link>
        <Link to="/gematria" className="panel card-hover" style={{ padding: '1.25rem', display: 'block' }}>
          <div style={{ color: 'var(--gold)', marginBottom: 10 }}><span style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 22 }}>ג</span></div>
          <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>Gematria</h3>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>Calcola valori numerici, scomponi lettere e conserva la cronologia locale.</p>
        </Link>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .dash-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .arcana-grid { grid-template-columns: repeat(6, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 700px) {
          .dash-grid-4, .dash-grid-3 { grid-template-columns: 1fr !important; }
          .arcana-grid { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
        }
      `}</style>
    </div>
  );
}
