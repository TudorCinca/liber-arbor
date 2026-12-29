import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { hebrewLetters, paths, getTarotForPath } from '../data';

export default function LettersPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'madre' | 'doppia' | 'semplice'>('all');
  const selected = hebrewLetters.find(l => l.id === id) || hebrewLetters[0];
  const list = hebrewLetters.filter(l => filter === 'all' || l.category === filter);
  const path = paths.find(p => p.hebrewLetterId === selected.id);
  const tarot = path ? getTarotForPath(path.id) : null;

  return (
    <div className="fade-up" style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Alefbet</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Le 22 Lettere Ebraiche</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 860 }}>
          Le lettere sono i mattoni simbolici del Sepher Yetzirah e, nella Qabalah ermetica, i canali dei 22 sentieri.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {(['all','madre','doppia','semplice'] as const).map(f => (
          <button key={f} className={`btn ${filter===f?'btn-primary':'btn-ghost'}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'Tutte (22)' : f === 'madre' ? 'Madri (3)' : f === 'doppia' ? 'Doppie (7)' : 'Semplici (12)'}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px minmax(0,1fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '0.5rem', alignSelf: 'start', maxHeight: 760, overflowY: 'auto' }}>
          {list.map(l => (
            <button key={l.id} onClick={() => navigate(`/letters/${l.id}`)}
              style={{ width: '100%', display: 'grid', gridTemplateColumns: '38px 1fr auto', gap: 10, alignItems: 'center', padding: '0.7rem 0.6rem', background: l.id === selected.id ? 'rgba(198,164,92,0.09)' : 'transparent', border: 'none', borderLeft: l.id === selected.id ? '2px solid var(--gold)' : '2px solid transparent', cursor: 'pointer', textAlign: 'left', color: 'inherit' }}>
              <span style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 24, color: '#e7d8a8' }}>{l.hebrew}</span>
              <span>
                <div style={{ fontSize: 13, color: 'var(--parchment)' }}>{l.name}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.meaning}</div>
              </span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.value}</span>
            </button>
          ))}
        </div>

        <div className="panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 16 }}>
            <div style={{ width: 100, height: 100, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 56, color: 'var(--gold-light)', background: 'rgba(0,0,0,0.15)' }}>{selected.hebrew}</div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>{selected.category}</div>
              <h2 style={{ margin: '0.2rem 0', fontSize: 34, color: 'var(--parchment)' }}>{selected.name}</h2>
              <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: 'var(--text-muted)', fontStyle: 'italic' }}>{selected.transliteration} — {selected.meaning}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            <span className="tag tag-gold">Valore {selected.value}</span>
            {selected.finalValue && <span className="tag">Finale {selected.finalValue}</span>}
            <span className="tag">Pronuncia: {selected.pronunciation}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16 }} className="detail-grid">
            <Block title="Significato tradizionale">{selected.meaning}</Block>
            <Block title="Categoria">{selected.category === 'madre' ? 'Madre (3) — elemento primario' : selected.category === 'doppia' ? 'Doppia (7) — opposti / pianeti' : 'Semplice (12) — zodiaco / qualità'}</Block>
            <Block title="Sepher Yetzirah">{selected.sepherYetzirah}</Block>
            <Block title="Attribuzione ermetica (GD/Thoth)">{selected.hermeticAttribution}</Block>
            <Block title="Note">{selected.notes}</Block>
            <Block title="Collegamenti">
              {path && <div><Link to={`/paths/${path.id}`}>Sentiero {path.number}</Link></div>}
              {tarot && <div style={{ marginTop: 4 }}><Link to={`/tarot/${tarot.id}`}>{tarot.roman} — {tarot.name}</Link></div>}
              {!path && <span>Nessun sentiero mappato.</span>}
            </Block>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .two-col{ grid-template-columns: 1fr !important; } .detail-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.8 }}>{children}</div>
    </div>
  );
}
