import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { sephiroth, getPathsForSephirah, letterMap, getTarotForPath, sephirahMap } from '../data';
import { useStore } from '../hooks/useStore';

export default function SephirothPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useStore();
  const selected = sephiroth.find(s => s.id === id) || sephiroth[0];
  const paths = getPathsForSephirah(selected.id);
  const favRoute = `/sephiroth/${selected.id}`;

  return (
    <div className="fade-up" style={{ maxWidth: 1500, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Le dieci emanazioni</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Sephiroth</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 800 }}>
          Le dieci Sephiroth sono i nodi dell'Albero della Vita. Ogni scheda distingue descrizione tradizionale, lettura ermetica e letture thelemiche.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px minmax(0,1fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '0.75rem', alignSelf: 'start' }}>
          {sephiroth.map(s => (
            <button key={s.id} onClick={() => navigate(`/sephiroth/${s.id}`)}
              style={{ width: '100%', display: 'flex', gap: 12, alignItems: 'center', padding: '0.75rem 0.75rem', background: s.id === selected.id ? 'rgba(198,164,92,0.09)' : 'transparent', border: 'none', borderLeft: s.id === selected.id ? '2px solid var(--gold)' : '2px solid transparent', cursor: 'pointer', textAlign: 'left', color: 'inherit' }}>
              <span style={{ width: 28, fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 12 }}>{s.number}</span>
              <span style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 20, color: '#e7d8a8', width: 34, textAlign: 'center' }}>{s.hebrew}</span>
              <span style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 13, color: 'var(--parchment)' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.meaning}</div>
              </span>
            </button>
          ))}
        </div>

        <div className="panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 84, height: 84, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 40, color: 'var(--gold-light)' }}>{selected.hebrew}</div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>Sephirah {selected.number} · Pilastro {selected.pillar}</div>
                <h2 style={{ margin: '0.2rem 0', fontSize: 34, color: 'var(--parchment)' }}>{selected.name}</h2>
                <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: 'var(--text-muted)', fontStyle: 'italic' }}>{selected.transliteration} — {selected.meaning}</div>
              </div>
            </div>
            <button className="btn" onClick={() => toggleFavorite({ route: favRoute, label: selected.name, type: 'Sephirah' })}>
              {isFavorite(favRoute) ? '★ Salvata' : '☆ Salva'}
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '1rem 0' }}>
            <span className="tag tag-gold">{selected.planet}</span>
            <span className="tag">Colore: {selected.color}</span>
            <span className="tag">Corpo: {selected.body}</span>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.9, color: '#d9d3c3', marginTop: 0 }}>{selected.description}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16, margin: '1.25rem 0' }} className="detail-grid">
            <InfoBlock title="Posizione" body={selected.position} />
            <InfoBlock title="Virtù / Vizio" body={`${selected.virtue} · Ombra: ${selected.vice}`} />
            <InfoBlock title="Simboli" body={selected.symbols.join(', ')} />
            <InfoBlock title="Titoli / mondo Assiah" body={selected.worldAssiah} />
          </div>

          <hr className="gold-rule" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16 }} className="detail-grid">
            <InfoBlock title="Lettura ermetica (Qabalah occidentale)" body={selected.hermetic} />
            <InfoBlock title="Lettura thelemica (Crowley/Thelema)" body={selected.thelemic} />
          </div>

          <hr className="gold-rule" />
          <div className="section-kicker">I quattro mondi</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 10 }} className="worlds-grid">
            {[['Atziluth', selected.worldAtziluth], ['Briah', selected.worldBriah], ['Yetzirah', selected.worldYetzirah], ['Assiah', selected.worldAssiah]].map(([w, v]) => (
              <div key={w} style={{ padding: '0.8rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
                <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{w}</div>
                <div style={{ fontSize: 13, color: 'var(--parchment)', marginTop: 6, lineHeight: 1.6 }}>{v}</div>
              </div>
            ))}
          </div>

          <hr className="gold-rule" />
          <div className="section-kicker">Sentieri collegati</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10 }} className="detail-grid">
            {paths.map(p => {
              const l = letterMap[p.hebrewLetterId]; const t = getTarotForPath(p.id); const other = sephirahMap[p.connects[0] === selected.id ? p.connects[1] : p.connects[0]];
              return (
                <Link key={p.id} to={`/paths/${p.id}`} className="card-hover" style={{ display: 'flex', gap: 12, padding: '0.85rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
                  <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 24, color: 'var(--gold)', width: 30, textAlign: 'center' }}>{l?.hebrew}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, color: 'var(--parchment)', fontFamily: 'Cinzel, serif' }}>{t?.roman} {t?.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>Sentiero {p.number} · verso {other?.name} · {p.attribution}</div>
                  </div>
                  <ArrowRight size={14} color="var(--gold)" style={{ alignSelf: 'center' }} />
                </Link>
              );
            })}
          </div>

          <hr className="gold-rule" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16 }} className="detail-grid">
            <InfoBlock title="Fonti / riferimenti" body={selected.texts.map(t => `${t.work}${t.author ? ` — ${t.author}` : ''}${t.year ? ` (${t.year})` : ''}${t.note ? `: ${t.note}` : ''}`).join('\n')} />
            <InfoBlock title="Domanda di riflessione" body={selected.reflection} italic />
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .two-col{ grid-template-columns: 1fr !important; } .detail-grid,.worlds-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function InfoBlock({ title, body, italic }: { title: string; body: string; italic?: boolean }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>{title}</div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.8, margin: 0, whiteSpace: 'pre-line', fontStyle: italic ? 'italic' : 'normal', fontFamily: italic ? 'EB Garamond, serif' : undefined }}>{body}</p>
    </div>
  );
}
